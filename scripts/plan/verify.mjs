#!/usr/bin/env node
// scripts/plan/verify.mjs — AUTONOMY.md §6, "the ADR-index pattern": plan statuses must agree
// with what the repo can verify, or CI fails. Exit 1 with every failure listed.
//
// 1. PLAN.yaml parses under the subset; ids unique; every depends_on/lane/phase exists; no
//    cycles (loadPlan's own validation, plan.mjs).
// 2. Status agreement: recorded ready/blocked equal the derivation; done has verifying evidence
//    (PR merged via `gh api`, ADR file Accepted, tag present, release present, commit on main,
//    tracked path present); felt_verdict done carries verdict.by "human" and a DECISIONS-PENDING
//    RULED cite that exists; the reverse also fails -- a node recorded as anything other than done
//    whose evidence already names a PR `gh api` reports merged (verifyNotDoneEvidenceNotMerged).
// 3. Generated files are current: regenerating CUSTODIAN-QUEUE.md/.json and site/ produces no
//    diff (the drift check queue.mjs/site.mjs already implement).
//
// --offline skips GitHub calls (PR merged-state, `gh release view`) and says so per finding.
// Node's standard library only.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadPlan, deriveStatusMap } from './plan.mjs';
import { checkQueueDrift } from './queue.mjs';
import { checkSiteDrift } from './site.mjs';
import { readRulingSet, LIVE_RULINGS } from './rulingSet.mjs';
import { loadMovedMap, currentPath } from './movedMap.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(here, '..', '..');

function tryGit(args, cwd) {
  try {
    return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return null;
  }
}

export function ghRepoSlug(repoRoot) {
  if (process.env.GITHUB_REPOSITORY) return process.env.GITHUB_REPOSITORY;
  const url = tryGit(['remote', 'get-url', 'origin'], repoRoot);
  if (!url) return null;
  const m = url.match(/[:/]([^/:]+\/[^/]+?)(\.git)?$/);
  return m ? m[1] : null;
}

const runGh = (repoRoot, args) =>
  execFileSync('gh', args, { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024 });
const ghSaid = (e) => String(e.stderr || e.message).trim();

// Every pull request, oldest first, in lists of a hundred until one is short. Throws if a list is refused or unreadable.
function listPulls(repoRoot, slug, gh) {
  const pulls = new Map();
  for (let page = 1; ; page++) {
    const call = `repos/${slug}/pulls?state=all&sort=created&direction=asc&per_page=100&page=${page}`;
    try {
      const list = JSON.parse(gh(repoRoot, ['api', call]));
      if (!Array.isArray(list)) throw new Error('the answer is not a list');
      for (const { number, state, merged_at: at } of list) {
        if (!Number.isInteger(number) || !(at === null || typeof at === 'string')) throw new Error('an entry has no number or no merged_at');
        pulls.set(String(number), { ok: at !== null, detail: `state=${state} merged=${at !== null}` });
      }
      if (list.length < 100) return pulls;
    } catch (e) {
      throw new Error(`gh api "${call}" was refused or could not be read, so no pull request was checked: ${ghSaid(e)}`);
    }
  }
}

// null if the release exists, else the words that follow its name in a finding.
function releaseFault(repoRoot, name, gh) {
  try {
    gh(repoRoot, ['release', 'view', name]);
    return null;
  } catch (e) {
    return /release not found/.test(ghSaid(e)) ? 'was not found (gh release view)' : `was not checked: gh release view was refused: ${ghSaid(e)}`;
  }
}

function gitTagExists(repoRoot, tag) {
  const out = tryGit(['tag', '--list', tag], repoRoot);
  return out === tag;
}

/**
 * "commit on main" (§6). Prefers `origin/main`; falls back to a local `main` when the remote ref
 * is absent (e.g. a checkout with no remote configured). When neither resolves, names the shallow
 * clone as the likely cause rather than reporting a false "not an ancestor" — actions/checkout@v4
 * defaults to a depth-1, tagless, branchless clone that has neither ref until `fetch-depth: 0` is
 * set (reviewer finding 1; CI run 34783672136 failed exactly this way).
 */
export function commitOnMain(repoRoot, commit) {
  const ref = ['origin/main', 'main'].find((candidate) => tryGit(['rev-parse', '--verify', candidate], repoRoot) !== null);
  if (!ref) {
    return {
      ok: false,
      reason: `neither origin/main nor main resolves (shallow clone: run with fetch-depth 0) — cannot check commit "${commit}"`,
    };
  }
  try {
    execFileSync('git', ['merge-base', '--is-ancestor', commit, ref], { cwd: repoRoot, stdio: 'ignore' });
    return { ok: true, reason: null };
  } catch {
    return { ok: false, reason: `commit "${commit}" is not an ancestor of ${ref}` };
  }
}

function trackedPathExists(repoRoot, filePath) {
  try {
    execFileSync('git', ['ls-files', '--error-unmatch', filePath], { cwd: repoRoot, stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

const PATHSPEC_MAGIC_RE = /[*?[\]]|^:\(/;

// A node "gate" (AUTONOMY.md:44) must name exactly one tracked path equal to the literal input.
// `git ls-files --error-unmatch` accepts a directory, ".", or a glob and still exits 0 (each
// returns every contained/matched path), so a directory or glob gate would otherwise pass. This
// rejects pathspec magic up front and then requires exactly one matched path equal to the literal
// input; it does not distinguish a regular file from a symlink or gitlink among tracked entries.
function trackedGateFileExists(repoRoot, filePath) {
  if (typeof filePath !== 'string' || filePath === '' || path.isAbsolute(filePath) || PATHSPEC_MAGIC_RE.test(filePath)) {
    return false;
  }
  try {
    // stdio: git's "pathspec did not match" goes to stderr on every failing gate (the common
    // case); silencing it here does not change the result, which still fails closed.
    const out = execFileSync('git', ['ls-files', '--error-unmatch', '--', filePath], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const matches = out.split('\n').filter(Boolean);
    return matches.length === 1 && matches[0] === filePath;
  } catch {
    return false;
  }
}

const ADR_STATUS_LINE_RE = /^(?:\*\*Status:\*\*|Status:)(.*)$/m;

export function adrStatusAccepted(repoRoot, adrId) {
  const dir = path.join(repoRoot, 'docs', 'adr');
  if (!fs.existsSync(dir)) return { ok: false, reason: 'docs/adr does not exist' };
  const file = fs.readdirSync(dir).find((f) => f === `${adrId}.md` || f.startsWith(`${adrId}-`));
  if (!file) return { ok: false, reason: `no file for ${adrId} in docs/adr` };
  const text = fs.readFileSync(path.join(dir, file), 'utf8');
  const m = text.match(ADR_STATUS_LINE_RE);
  if (!m) return { ok: false, reason: `${file} has no Status line` };
  const statusText = m[1].trim();
  const ok = /Accepted/.test(statusText);
  return { ok, reason: ok ? null : `${file}'s Status line does not read Accepted: "${statusText}"` };
}

export function verdictCiteExists(repoRoot, cite) {
  const prefix = 'DECISIONS-PENDING.md ';
  // A felt verdict is recorded verbatim either in a DECISIONS-PENDING RULED block or, for a
  // release's sitting results, in that release's record (`RELEASE-<version>.md Amendment N`,
  // where the human's walkthrough verdicts were quoted verbatim before the plan existed).
  const rel = typeof cite === 'string' ? /^(RELEASE-[0-9][^ ]*\.md) Amendment (\d+)\b/.exec(cite) : null;
  if (rel) {
    // The release record may have moved (governance/MOVED.tsv): the cite names it as written, the file is read where it is.
    const recordPath = currentPath(loadMovedMap(repoRoot), rel[1]);
    const rp = path.join(repoRoot, recordPath);
    if (!fs.existsSync(rp)) return { ok: false, reason: `verdict.cite "${cite}": ${recordPath} does not exist` };
    const text = fs.readFileSync(rp, 'utf8');
    const has = new RegExp('Amendment ' + rel[2] + '(?![0-9])').test(text);
    return has ? { ok: true, reason: null } : { ok: false, reason: `verdict.cite "${cite}": Amendment ${rel[2]} not found in ${recordPath}` };
  }
  if (typeof cite !== 'string' || !cite.startsWith(prefix)) {
    return { ok: false, reason: `verdict.cite "${cite}" does not start with "DECISIONS-PENDING.md " or "RELEASE-<version>.md Amendment N"` };
  }
  const needle = cite.slice(prefix.length);
  if (!fs.existsSync(path.join(repoRoot, LIVE_RULINGS))) return { ok: false, reason: 'governance/DECISIONS-PENDING.md does not exist' };
  // The ruling set (rulingSet.mjs): the cite is looked for inside one file at a time, never across two.
  const set = readRulingSet(repoRoot);
  const ok = set.some((f) => f.text.includes(needle));
  return { ok, reason: ok ? null : `no file of the ruling set (${set.map((f) => f.path).join(', ')}) contains "${needle}"` };
}

/** Verifies one node's evidence pointer. Returns an array of failure strings (empty = verified). */
export function verifyEvidence(node, { repoRoot, offline, slug, pulls = new Map(), releases = new Map(), gh = runGh }) {
  const evidence = node.evidence;
  const tag = `node "${node.id}"`;
  if (evidence === null || evidence === undefined) {
    return [`${tag}: status is done but evidence is missing`];
  }

  if (evidence.pr !== undefined) {
    if (offline) return []; // skipped, not failed -- the top-level --offline note covers this
    if (!slug) return [`${tag}: evidence {pr: ${evidence.pr}} could not be checked (no repo slug found)`];
    if (pulls === null) return []; // a list was refused: runVerify says so, once
    const result = pulls.get(String(evidence.pr));
    if (!result) return [`${tag}: PR #${evidence.pr} is in no list of the repository's pull requests`];
    return result.ok ? [] : [`${tag}: PR #${evidence.pr} is not merged (${result.detail})`];
  }
  if (evidence.adr !== undefined) {
    const result = adrStatusAccepted(repoRoot, evidence.adr);
    return result.ok ? [] : [`${tag}: ${result.reason}`];
  }
  if (evidence.tag !== undefined) {
    return gitTagExists(repoRoot, evidence.tag) ? [] : [`${tag}: git tag "${evidence.tag}" does not exist`];
  }
  if (evidence.release !== undefined) {
    if (offline) return []; // skipped, not failed -- the top-level --offline note covers this
    if (!releases.has(evidence.release)) releases.set(evidence.release, releaseFault(repoRoot, evidence.release, gh));
    const fault = releases.get(evidence.release);
    return fault === null ? [] : [`${tag}: release "${evidence.release}" ${fault}`];
  }
  if (evidence.commit !== undefined) {
    const result = commitOnMain(repoRoot, evidence.commit);
    return result.ok ? [] : [`${tag}: ${result.reason}`];
  }
  if (evidence.path !== undefined) {
    const filePath = currentPath(loadMovedMap(repoRoot), evidence.path.split('#')[0]);
    return trackedPathExists(repoRoot, filePath) ? [] : [`${tag}: path "${filePath}" is not a tracked file`];
  }
  if (evidence.log !== undefined) {
    // §1: "a pointer into an untracked directory does not verify" -- the log must be archived (§12).
    return trackedPathExists(repoRoot, evidence.log)
      ? []
      : [`${tag}: log "${evidence.log}" is not a tracked (archived, §12) path`];
  }
  if (evidence.branch !== undefined) {
    return [`${tag}: {branch: ...} is in-progress evidence, not a valid "done" evidence pointer`];
  }
  return [`${tag}: evidence has no recognized pointer shape (${JSON.stringify(evidence)})`];
}

/**
 * The reverse of `verifyEvidence`'s done-node PR check, beside it (TEST-CLAIMS-LANDEDNESS-
 * PREREGISTRATION.md's Change): a node recorded as anything other than `done` whose evidence
 * already names a PR that GitHub reports merged is stale and fails by name (node id, PR number,
 * and the PR's reported state). Takes the lookup's result as data (`prResults`, keyed by node id,
 * each entry `{ ok, detail }`, or `{ missing: true }`, which fails, for a PR in no list) rather than performing or
 * taking a lookup itself -- `runVerify`, the product caller, is the only place that calls `gh api`
 * (Amendment 2, B2). A missing entry (offline, no repo slug, or simply no such node looked up) is
 * read as "not checked", not as a failure: a refused list is reported once, by `runVerify`. Returns an
 * array of failure strings (empty = no drift).
 */
export function verifyNotDoneEvidenceNotMerged(node, { prResults = {} }) {
  if (node.status === 'done') return [];
  const pr = node.evidence?.pr;
  if (pr === undefined) return [];
  const result = prResults[node.id];
  if (result?.missing) return [`node "${node.id}": PR #${pr} is in no list of the repository's pull requests`];
  if (!result || !result.ok) return [];
  return [`node "${node.id}": status is "${node.status}" but PR #${pr} is reported merged (${result.detail})`];
}

/** Runs every §6 check against an already-loaded plan. Returns an array of failure strings. */
export function verifyStatusAgreement(plan, { repoRoot, offline, slug, prResults = {}, pulls, gh }) {
  const failures = [];
  const releases = new Map();
  const derived = deriveStatusMap(plan);

  for (const node of plan.nodes) {
    if (derived.has(node.id) && derived.get(node.id) !== node.status) {
      failures.push(
        `node "${node.id}": recorded status "${node.status}" does not agree with the derivation ("${derived.get(node.id)}")`,
      );
    }

    // The gate field (AUTONOMY.md:44) names a preregistration path, or "none" for docs nodes.
    // plan.mjs only checks the field is a non-empty string; a path that names a file only present
    // on the node's own branch (not on the tree being verified), or a directory/glob pathspec
    // rather than one file, must fail here, or a node can be set in-progress/ready against a
    // preregistration nobody can actually read (found by the record-round-count gate, 2026-09-18).
    if ((node.status === 'in-progress' || node.status === 'ready') && node.gate !== 'none') {
      if (!trackedGateFileExists(repoRoot, node.gate)) {
        failures.push(`node "${node.id}": gate "${node.gate}" is not a tracked file`);
      }
    }

    failures.push(...verifyNotDoneEvidenceNotMerged(node, { prResults }));

    if (node.status === 'done') {
      failures.push(...verifyEvidence(node, { repoRoot, offline, slug, pulls, releases, gh }));
      if (node.felt_verdict === true) {
        const verdict = node.verdict;
        if (!verdict || verdict.by !== 'human' || !verdict.cite) {
          failures.push(`node "${node.id}": felt_verdict done requires verdict.by "human" and a verdict.cite`);
        } else {
          const result = verdictCiteExists(repoRoot, verdict.cite);
          if (!result.ok) failures.push(`node "${node.id}": ${result.reason}`);
        }
      }
    }
  }

  return failures;
}

function parseArgs(argv) {
  const args = { plan: null, siteDir: null, offline: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--plan') args.plan = argv[++i];
    else if (a === '--site-dir') args.siteDir = argv[++i];
    else if (a === '--offline') args.offline = true;
    else throw new Error(`unknown argument: ${a}`);
  }
  return args;
}

export function runVerify({ planPath, repoRoot, siteDir, offline, gh = runGh }) {
  const failures = [];
  const notes = [];
  if (offline) notes.push('--offline: PR-merged and release-published checks were skipped.');

  let plan;
  try {
    plan = loadPlan(planPath);
  } catch (e) {
    return { ok: false, failures: [e.message], notes };
  }

  const slug = ghRepoSlug(repoRoot);

  // The reverse-PR-merged check (verifyNotDoneEvidenceNotMerged) takes its gh api result as data,
  // not a lookup of its own (Amendment 2, B2) -- looked up here, the one product caller of `gh api`,
  // for every non-done node naming a PR, and passed in by node id.
  let pulls = null;
  try {
    if (!offline && slug) pulls = listPulls(repoRoot, slug, gh);
  } catch (e) {
    failures.push(e.message);
  }
  const prResults = {};
  if (pulls) {
    for (const node of plan.nodes) {
      if (node.status !== 'done' && node.evidence?.pr !== undefined) {
        prResults[node.id] = pulls.get(String(node.evidence.pr)) ?? { missing: true };
      }
    }
  }
  failures.push(...verifyStatusAgreement(plan, { repoRoot, offline, slug, prResults, pulls, gh }));

  const queueDrift = checkQueueDrift({ planPath, outDir: path.dirname(planPath) });
  if (!queueDrift.ok) failures.push(...queueDrift.problems.map((p) => `queue drift: ${p}`));

  const resolvedSiteDir = siteDir ?? path.join(repoRoot, 'site');
  const siteDrift = checkSiteDrift({ planPath, outDir: resolvedSiteDir, repoSlug: slug ?? undefined });
  if (!siteDrift.ok) failures.push(...siteDrift.problems.map((p) => `site drift: ${p}`));

  return { ok: failures.length === 0, failures, notes };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const planPath = args.plan ?? path.join(REPO_ROOT, 'governance/PLAN.yaml');
  const repoRoot = REPO_ROOT;
  const { ok, failures, notes } = runVerify({ planPath, repoRoot, siteDir: args.siteDir, offline: args.offline });

  for (const n of notes) console.error(n);
  if (!ok) {
    console.error(`verify:plan FAIL — ${failures.length} issue(s):`);
    for (const f of failures) console.error(`  - ${f}`);
    process.exitCode = 1;
    return;
  }
  console.log(`verify:plan PASS — ${planPath} agrees with the repository.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main();
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}
