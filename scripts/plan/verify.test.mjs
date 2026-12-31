import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadPlan } from './plan.mjs';
import { buildQueue, renderMarkdown } from './queue.mjs';
import {
  runVerify,
  verifyStatusAgreement,
  verifyNotDoneEvidenceNotMerged,
  adrStatusAccepted,
  verdictCiteExists,
  verifyEvidence,
  commitOnMain,
} from './verify.mjs';

// Every temporary folder this file makes is removed when its tests have ended, whatever their outcome
// (the same wrapper as in scripts/plan/verify-test-claims.test.mjs).
const realMkdtempSync = fs.mkdtempSync.bind(fs), madeTempDirs = [];
fs.mkdtempSync = (...args) => { const dir = realMkdtempSync(...args); madeTempDirs.push(dir); return dir; };
after(() => {
  for (const dir of madeTempDirs) try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); } catch { /* still held open: it stays, and no test turns red for it */ }
});

const here = path.dirname(fileURLToPath(import.meta.url));
const fixturesDir = path.join(here, 'fixtures');
const repoRoot = path.resolve(here, '..', '..');

function makeTempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

test('adrStatusAccepted finds a real Accepted ADR in this repository', () => {
  // ADR-010 is cited as Accepted by CLAUDE.md itself; a stable, real fixture to check against.
  const result = adrStatusAccepted(repoRoot, 'ADR-010');
  assert.equal(result.ok, true, result.reason);
});

test('adrStatusAccepted fails for a nonexistent ADR id', () => {
  const result = adrStatusAccepted(repoRoot, 'ADR-999');
  assert.equal(result.ok, false);
  assert.match(result.reason, /no file for ADR-999/);
});

function makeGitRepo() {
  const dir = makeTempDir('commit-on-main-');
  execFileSync('git', ['init', '-q'], { cwd: dir });
  execFileSync('git', ['config', 'user.email', 'test@example.com'], { cwd: dir });
  execFileSync('git', ['config', 'user.name', 'Test'], { cwd: dir });
  fs.writeFileSync(path.join(dir, 'a.txt'), 'x');
  execFileSync('git', ['add', '-A'], { cwd: dir });
  execFileSync('git', ['commit', '-q', '-m', 'init'], { cwd: dir });
  const sha = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: dir, encoding: 'utf8' }).trim();
  return { dir, sha };
}

test('commitOnMain falls back to a local "main" when origin/main is absent (finding 1)', () => {
  const { dir, sha } = makeGitRepo();
  execFileSync('git', ['branch', 'main'], { cwd: dir }); // no "origin" remote at all
  const result = commitOnMain(dir, sha);
  assert.deepEqual(result, { ok: true, reason: null });
});

test('commitOnMain names the shallow clone when neither origin/main nor main resolves', () => {
  const { dir, sha } = makeGitRepo();
  execFileSync('git', ['branch', '-m', 'totally-not-main'], { cwd: dir }); // neither ref exists
  const result = commitOnMain(dir, sha);
  assert.equal(result.ok, false);
  assert.match(result.reason, /shallow clone: run with fetch-depth 0/);
});

test('verdictCiteExists requires the "DECISIONS-PENDING.md " prefix', () => {
  const result = verdictCiteExists(repoRoot, 'somewhere else RULED 2026-09-13');
  assert.equal(result.ok, false);
  assert.match(result.reason, /does not start with/);
});

test('verdictCiteExists checks the cited text is actually present', () => {
  const dir = makeTempDir('verdict-cite-');
  execFileSync('git', ['init', '-q'], { cwd: dir }); // the ruling set is listed through git
  fs.mkdirSync(path.join(dir, 'governance'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'governance/DECISIONS-PENDING.md'), '## RULED 2026-09-13\n\nsome ruling text\n');
  const hit = verdictCiteExists(dir, 'DECISIONS-PENDING.md RULED 2026-09-13');
  assert.equal(hit.ok, true);
  const miss = verdictCiteExists(dir, 'DECISIONS-PENDING.md RULED 2099-01-01');
  assert.equal(miss.ok, false);
});

// A temporary git repository whose index holds `files` (no commit is needed: the ruling set is listed from the index).
function ledgerRepo(files) {
  const dir = makeTempDir('verdict-set-');
  execFileSync('git', ['init', '-q'], { cwd: dir });
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), text, 'utf8');
  }
  execFileSync('git', ['add', '--', ...Object.keys(files)], { cwd: dir });
  return dir;
}
const ARCHIVE = 'state/cut-archive/DECISIONS-PENDING-2026-01-01.md';

// RECORDED MUTATION (MT1a) at 8dd1e7af87cc, applied alone and reverted: verdictCiteExists reads the live file alone -> fails by name: `verify: a felt-verdict cite found only in an archived DECISIONS-PENDING file resolves` (and, incidentally, the other two).
test('verify: a felt-verdict cite found only in an archived DECISIONS-PENDING file resolves', () => {
  const dir = ledgerRepo({ 'governance/DECISIONS-PENDING.md': '# Decisions pending the human é\n', [ARCHIVE]: '**RULED 2026-09-13 (question set 1 →)** the ruling\n' });
  const hit = verdictCiteExists(dir, 'DECISIONS-PENDING.md RULED 2026-09-13 (question set 1 →)');
  assert.deepEqual(hit, { ok: true, reason: null });
});

// RECORDED MUTATION (MT2a) at 8dd1e7af87cc, applied alone and reverted: an archive's presence counted as a hit -> fails by name: `verify: a felt-verdict cite in no file of the ruling set still fails` (and, incidentally, the split-cite test).
test('verify: a felt-verdict cite in no file of the ruling set still fails', () => {
  const dir = ledgerRepo({ 'governance/DECISIONS-PENDING.md': 'live é\n', [ARCHIVE]: 'archived →\n' });
  const miss = verdictCiteExists(dir, 'DECISIONS-PENDING.md RULED 2099-01-01');
  assert.equal(miss.ok, false);
  assert.ok(miss.reason.includes(ARCHIVE) && miss.reason.includes('RULED 2099-01-01'), miss.reason);
});

// RECORDED MUTATION (MT3b) at 8dd1e7af87cc, applied alone and reverted: the set's texts joined with no separator before the search -> fails by name, and only this one: `verify: a cite split across the end of the live file and the start of an archive does not resolve`.
test('verify: a cite split across the end of the live file and the start of an archive does not resolve', () => {
  const dir = ledgerRepo({ 'governance/DECISIONS-PENDING.md': 'live é … RULED 2026-09-13 (question', [ARCHIVE]: ' set 1 →) the ruling\n' });
  assert.equal(verdictCiteExists(dir, 'DECISIONS-PENDING.md RULED 2026-09-13 (question set 1').ok, false);
  assert.equal(verdictCiteExists(dir, 'DECISIONS-PENDING.md RULED 2026-09-13 (question').ok, true, 'each half alone is found');
  assert.equal(verdictCiteExists(dir, 'DECISIONS-PENDING.md set 1 →)').ok, true);
});

test('verifyStatusAgreement flags a recorded status that disagrees with the derivation', () => {
  const plan = loadPlan(path.join(fixturesDir, 'valid-plan.yaml'));
  // n-ready-b is genuinely ready (no deps, needs_human none); force its recorded status wrong.
  const mutated = { ...plan, nodes: plan.nodes.map((n) => (n.id === 'n-ready-b' ? { ...n, status: 'blocked' } : n)) };
  const failures = verifyStatusAgreement(mutated, { repoRoot, offline: true, slug: null });
  assert.ok(failures.some((f) => f.includes('n-ready-b') && f.includes('does not agree')));
});

test('verifyStatusAgreement passes on the fixture plan as recorded (offline)', () => {
  const plan = loadPlan(path.join(fixturesDir, 'valid-plan.yaml'));
  const failures = verifyStatusAgreement(plan, { repoRoot, offline: true, slug: null });
  assert.deepEqual(failures, []);
});

test('runVerify PASS: a freshly generated queue+site agrees (offline)', () => {
  const dir = makeTempDir('verify-pass-');
  const planPath = path.join(dir, 'PLAN.yaml');
  fs.copyFileSync(path.join(fixturesDir, 'valid-plan.yaml'), planPath);

  // Generate the queue and site the same way the CLI scripts would, in-process.
  const plan = loadPlan(planPath);
  const queue = buildQueue(plan);
  fs.writeFileSync(path.join(dir, 'CUSTODIAN-QUEUE.md'), renderMarkdown(queue), 'utf8');
  fs.writeFileSync(path.join(dir, 'CUSTODIAN-QUEUE.json'), `${JSON.stringify(queue, null, 2)}\n`, 'utf8');

  const siteDir = path.join(dir, 'site');
  const result = runVerify({ planPath, repoRoot, siteDir, offline: true });
  // Site was never generated on disk, so its own drift check should fail naming missing files —
  // confirm the failure specifically names the site, not the queue.
  assert.equal(result.ok, false);
  assert.ok(result.failures.every((f) => f.startsWith('site drift:')));
});

test('runVerify FAIL: queue drift is reported when CUSTODIAN-QUEUE.md is stale', () => {
  const dir = makeTempDir('verify-drift-');
  const planPath = path.join(dir, 'PLAN.yaml');
  fs.copyFileSync(path.join(fixturesDir, 'valid-plan.yaml'), planPath);
  fs.writeFileSync(path.join(dir, 'CUSTODIAN-QUEUE.md'), 'stale content\n', 'utf8');
  fs.writeFileSync(path.join(dir, 'CUSTODIAN-QUEUE.json'), '{}', 'utf8');

  const result = runVerify({ planPath, repoRoot, siteDir: path.join(dir, 'site'), offline: true });
  assert.equal(result.ok, false);
  assert.ok(result.failures.some((f) => f.startsWith('queue drift:')));
});

test('verifyStatusAgreement fails by name when a ready node\'s gate names a path that is not tracked', () => {
  const plan = loadPlan(path.join(fixturesDir, 'valid-plan.yaml'));
  // n-ready-b is status "ready" in the fixture; point its gate at a file that does not exist.
  const mutated = {
    ...plan,
    nodes: plan.nodes.map((n) => (n.id === 'n-ready-b' ? { ...n, gate: 'scripts/plan/NO-SUCH-PREREGISTRATION.md' } : n)),
  };
  const failures = verifyStatusAgreement(mutated, { repoRoot, offline: true, slug: null });
  assert.ok(
    failures.some((f) => f.includes('n-ready-b') && f.includes('gate') && f.includes('NO-SUCH-PREREGISTRATION.md')),
    `expected a named gate failure, got: ${JSON.stringify(failures)}`,
  );
});

test('verifyStatusAgreement passes when a ready node\'s gate names a real tracked file', () => {
  const plan = loadPlan(path.join(fixturesDir, 'valid-plan.yaml'));
  // CLAUDE.md is a stable, always-tracked root file (unlike this piece's own preregistration,
  // which is specific to this branch) -- used the same way 'ADR-010' is used above.
  const mutated = {
    ...plan,
    nodes: plan.nodes.map((n) => (n.id === 'n-ready-b' ? { ...n, gate: 'CLAUDE.md' } : n)),
  };
  const failures = verifyStatusAgreement(mutated, { repoRoot, offline: true, slug: null });
  assert.ok(
    !failures.some((f) => f.includes('n-ready-b') && f.includes('gate')),
    `expected no gate failure for n-ready-b, got: ${JSON.stringify(failures)}`,
  );

  // Recorded mutation: break the path (misspell it) -- the check must fail it by name again.
  const broken = {
    ...plan,
    nodes: plan.nodes.map((n) => (n.id === 'n-ready-b' ? { ...n, gate: 'CLAUDE-EXITS.md' } : n)),
  };
  const brokenFailures = verifyStatusAgreement(broken, { repoRoot, offline: true, slug: null });
  assert.ok(
    brokenFailures.some((f) => f.includes('n-ready-b') && f.includes('gate') && f.includes('EXITS')),
    `mutation did not fail by name, got: ${JSON.stringify(brokenFailures)}`,
  );
});

test('verifyStatusAgreement fails by name when a ready node\'s gate names a directory, not a file', () => {
  const plan = loadPlan(path.join(fixturesDir, 'valid-plan.yaml'));
  const mutated = {
    ...plan,
    nodes: plan.nodes.map((n) => (n.id === 'n-ready-b' ? { ...n, gate: 'scripts/plan' } : n)),
  };
  const failures = verifyStatusAgreement(mutated, { repoRoot, offline: true, slug: null });
  assert.ok(
    failures.some((f) => f.includes('n-ready-b') && f.includes('gate') && f.includes('scripts/plan')),
    `expected a named gate failure for a directory gate, got: ${JSON.stringify(failures)}`,
  );

  // Recorded mutation: point the gate at a real file instead -- the failure must clear.
  const fixed = {
    ...plan,
    nodes: plan.nodes.map((n) => (n.id === 'n-ready-b' ? { ...n, gate: 'CLAUDE.md' } : n)),
  };
  const fixedFailures = verifyStatusAgreement(fixed, { repoRoot, offline: true, slug: null });
  assert.ok(!fixedFailures.some((f) => f.includes('n-ready-b') && f.includes('gate')));
});

test('verifyStatusAgreement fails by name when a ready node\'s gate is a glob pathspec, not a file', () => {
  const plan = loadPlan(path.join(fixturesDir, 'valid-plan.yaml'));
  const mutated = {
    ...plan,
    nodes: plan.nodes.map((n) => (n.id === 'n-ready-b' ? { ...n, gate: 'scripts/plan/*.mjs' } : n)),
  };
  const failures = verifyStatusAgreement(mutated, { repoRoot, offline: true, slug: null });
  assert.ok(
    failures.some((f) => f.includes('n-ready-b') && f.includes('gate') && f.includes('*.mjs')),
    `expected a named gate failure for a glob gate, got: ${JSON.stringify(failures)}`,
  );

  // Recorded mutation: point the gate at a real file instead -- the failure must clear.
  const fixed = {
    ...plan,
    nodes: plan.nodes.map((n) => (n.id === 'n-ready-b' ? { ...n, gate: 'CLAUDE.md' } : n)),
  };
  const fixedFailures = verifyStatusAgreement(fixed, { repoRoot, offline: true, slug: null });
  assert.ok(!fixedFailures.some((f) => f.includes('n-ready-b') && f.includes('gate')));
});

test('verifyStatusAgreement fails by name when an in-progress node\'s gate names an untracked path', () => {
  const plan = loadPlan(path.join(fixturesDir, 'valid-plan.yaml'));
  // n-inprogress is status "in-progress" in the fixture with gate: none; point it at a dangling path.
  const mutated = {
    ...plan,
    nodes: plan.nodes.map((n) =>
      n.id === 'n-inprogress' ? { ...n, gate: 'scripts/plan/NO-SUCH-PREREGISTRATION.md' } : n,
    ),
  };
  const failures = verifyStatusAgreement(mutated, { repoRoot, offline: true, slug: null });
  assert.ok(
    failures.some((f) => f.includes('n-inprogress') && f.includes('gate') && f.includes('NO-SUCH-PREREGISTRATION.md')),
    `expected a named gate failure for an in-progress node, got: ${JSON.stringify(failures)}`,
  );

  // Recorded mutation: restore gate: none -- the failure must clear.
  const fixedFailures = verifyStatusAgreement(plan, { repoRoot, offline: true, slug: null });
  assert.ok(!fixedFailures.some((f) => f.includes('n-inprogress') && f.includes('gate')));
});

test('runVerify: --offline note is present and PR/release evidence does not fail solely for being unchecked', () => {
  const dir = makeTempDir('verify-offline-note-pr-');
  const planPath = path.join(dir, 'PLAN.yaml');
  fs.copyFileSync(path.join(fixturesDir, 'valid-plan.yaml'), planPath); // has {pr: 1} and {pr: 2} done evidence
  const result = runVerify({ planPath, repoRoot, siteDir: path.join(dir, 'site'), offline: true });
  assert.ok(result.notes.some((n) => n.includes('--offline')), `notes runVerify returned: ${JSON.stringify(result.notes)}`);
  const evidenceFailure = (f) => /PR #\d|evidence \{pr: \d|\(gh release view\)/.test(f);
  assert.ok(!result.failures.some(evidenceFailure), `PR/release evidence failures: ${JSON.stringify(result.failures.filter(evidenceFailure))}`);
});

// Amendment 2 (B1): proof the check is wired into verify:plan, through verifyStatusAgreement (which
// runVerify calls), not verifyNotDoneEvidenceNotMerged directly; prResults is plain data, no lookup
// function. Its mutation drops the check's call site in verifyStatusAgreement -- applied, run,
// reverted. RECORDED MUTATION observed: "expected a named merged-PR failure..., got: []", isolated
// (19 of 20 pass), at 2607202 (Node v24.18.1).
test("verifyStatusAgreement fails by name when an in-progress node's evidence PR is reported merged", () => {
  const plan = loadPlan(path.join(fixturesDir, 'valid-plan.yaml'));
  const mutated = { ...plan, nodes: plan.nodes.map((n) => (n.id === 'n-inprogress' ? { ...n, evidence: { pr: 42 } } : n)) };
  const prResults = { 'n-inprogress': { ok: true, detail: 'state=closed merged=true' } };
  const failures = verifyStatusAgreement(mutated, { repoRoot, offline: true, slug: null, prResults });
  assert.ok(
    // S2: the PR's reported state, not just the word "merged" (which the fixed message text always
    // contains regardless of what GitHub actually reported).
    failures.some((f) => f.includes('n-inprogress') && f.includes('#42') && f.includes('state=closed')),
    `expected a named merged-PR failure with the reported state, got: ${JSON.stringify(failures)}`,
  );
});

// Amendment 2, re-observed on the data shape: mutation drops the final `return [...]` for an
// unconditional `return [];` -- applied, run, reverted. RECORDED MUTATION observed: "expected a named
// merged-PR failure, got: []"; not isolated (also fails the wiring test above), 18 of 20 pass, at
// 2607202 (Node v24.18.1).
test("verifyNotDoneEvidenceNotMerged fails by name when an in-progress node's evidence PR is reported merged", () => {
  const plan = loadPlan(path.join(fixturesDir, 'valid-plan.yaml'));
  const node = { ...plan.nodes.find((n) => n.id === 'n-inprogress'), evidence: { pr: 42 } };
  const prResults = { 'n-inprogress': { ok: true, detail: 'state=closed merged=true' } };
  const failures = verifyNotDoneEvidenceNotMerged(node, { prResults });
  assert.ok(
    failures.some((f) => f.includes('n-inprogress') && f.includes('#42') && f.includes('merged')),
    `expected a named merged-PR failure, got: ${JSON.stringify(failures)}`,
  );
});

// Amendment 2, re-observed on the data shape: mutation drops the `if (node.status === 'done')
// return [];` status condition -- applied, run, reverted. RECORDED MUTATION observed: actual a
// failure array naming n-inprogress, expected `[]`, isolated (19 of 20 pass), at 2607202 (Node
// v24.18.1).
test('verifyNotDoneEvidenceNotMerged passes when the same node is recorded done', () => {
  const plan = loadPlan(path.join(fixturesDir, 'valid-plan.yaml'));
  const node = { ...plan.nodes.find((n) => n.id === 'n-inprogress'), status: 'done', evidence: { pr: 42 } };
  const prResults = { 'n-inprogress': { ok: true, detail: 'state=closed merged=true' } };
  const failures = verifyNotDoneEvidenceNotMerged(node, { prResults });
  assert.deepEqual(failures, []);
});

// Amendment 2, re-observed on the data shape (S3: now covers open and closed-unmerged both):
// mutation narrows the guard `if (!result || !result.ok) return [];` to `if (!result) return [];`
// (the merged flag ignored) -- applied, run, reverted. RECORDED MUTATION observed: a failure array
// naming n-inprogress, expected `[]`, for the state=open case, isolated (19 of 20 pass), at 2607202
// (Node v24.18.1).
test("verifyNotDoneEvidenceNotMerged passes when an in-progress node's evidence PR is open or closed-unmerged", () => {
  const plan = loadPlan(path.join(fixturesDir, 'valid-plan.yaml'));
  const node = { ...plan.nodes.find((n) => n.id === 'n-inprogress'), evidence: { pr: 42 } };
  for (const detail of ['state=open merged=false', 'state=closed merged=false']) {
    const prResults = { 'n-inprogress': { ok: false, detail } };
    const failures = verifyNotDoneEvidenceNotMerged(node, { prResults });
    assert.deepEqual(failures, [], `expected no failure for ${detail}, got: ${JSON.stringify(failures)}`);
  }
});

// --- governance piece F: the move map (the form's sections 2.2, OPEN-6 and 4; test T13) ------------------------

// RECORDED MUTATION at e91bcf30807a (phase 1's commit, on the branch wip/governance-f-scripts; this branch carries the test from it by patch and does not contain the commit), applied alone and reverted: path.join(repoRoot, rel[1]) for the release record, and, separately, the evidence path used as written; each fails the test alone -> fails by name: `verify: a RELEASE verdict cite and an evidence path resolve through the move map`.
test('verify: a RELEASE verdict cite and an evidence path resolve through the move map', () => {
  const commit = 'a'.repeat(40);
  const dir = ledgerRepo({
    'governance/MOVED.tsv': `old\tnew\tcommit\nDECISIONS-PENDING.md\tgovernance/DECISIONS-PENDING.md\t${commit}\nRELEASE-0.1.md\tgovernance/RELEASE-0.1.md\t${commit}\n`,
    'governance/RELEASE-0.1.md': '## Amendment 3\n\nthe sitting results\n',
    'governance/DECISIONS-PENDING.md': '# Decisions pending\n',
  });
  assert.deepEqual(verdictCiteExists(dir, 'RELEASE-0.1.md Amendment 3'), { ok: true, reason: null });
  const missing = verdictCiteExists(dir, 'RELEASE-0.1.md Amendment 4');
  assert.equal(missing.ok, false);
  assert.match(missing.reason, /Amendment 4 not found in governance\/RELEASE-0\.1\.md/);
  const node = { id: 'n', evidence: { path: 'DECISIONS-PENDING.md#open' } };
  assert.deepEqual(verifyEvidence(node, { repoRoot: dir, offline: true }), []);
});

// A `gh` that answers list n from lists[n - 1] and a release from `releases`; an Error is a refusal.
function fakeGh(lists, releases = {}) {
  const calls = [];
  const gh = (_root, args) => {
    calls.push(args.join(' '));
    const answer = args[0] === 'api' ? lists[Number(/&page=(\d+)$/.exec(args[1])[1]) - 1] : releases[args[2]];
    if (answer instanceof Error) throw answer;
    return typeof answer === 'string' ? answer : JSON.stringify(answer);
  };
  return { gh, calls };
}
const refusal = (stderr) => Object.assign(new Error('Command failed'), { stderr });
const merged = (number) => ({ number, state: 'closed', merged_at: '2026-01-01T00:00:00Z' });
const hundred = (from) => Array.from({ length: 100 }, (_, i) => merged(from + i));

// The fixture plan with the evidence of its two done nodes and its in-progress node replaced; drift findings left out.
function checkWith([done, felt, open = '{branch: x}'], gh) {
  const planPath = path.join(makeTempDir('verify-lists-'), 'PLAN.yaml');
  const fixture = fs.readFileSync(path.join(fixturesDir, 'valid-plan.yaml'), 'utf8');
  fs.writeFileSync(planPath, fixture.replace('{pr: 1}', done).replace('{pr: 2}', felt).replace('{branch: "governance/tooling"}', open));
  const { failures } = runVerify({ planPath, repoRoot, siteDir: path.join(path.dirname(planPath), 'site'), offline: false, gh });
  return failures.filter((f) => !/^(queue|site) drift:/.test(f));
}
const inNoList = (id, n) => `node "${id}": PR #${n} is in no list of the repository's pull requests`;

test('verify: lists are read until one is short, and a merged pull request of the last one verifies a done node', () => {
  const { gh, calls } = fakeGh([hundred(1), hundred(101), [merged(201)]]);
  assert.deepEqual(checkWith(['{pr: 201}', '{pr: 1}'], gh), []);
  assert.deepEqual(calls.map((c) => c.split('?')[1]), [1, 2, 3].map((n) => `state=all&sort=created&direction=asc&per_page=100&page=${n}`));
});

test("verify: a refused or unreadable list is one finding with GitHub's message, and no pull request is called unmerged", () => {
  const rateLimit = refusal('gh: API rate limit exceeded (HTTP 403)');
  for (const answer of [rateLimit, '<html>', { message: 'x' }, [{ state: 'open', merged_at: null }], [{ number: 1, state: 'closed' }]]) {
    const failures = checkWith(['{pr: 1}', '{pr: 150}', '{pr: 2}'], fakeGh([hundred(1), answer]).gh);
    assert.equal(failures.length, 1, JSON.stringify(failures));
    assert.match(failures[0], /page=2" was refused or could not be read, so no pull request was checked: /);
    if (answer instanceof Error) assert.match(failures[0], /: gh: API rate limit exceeded \(HTTP 403\)$/);
  }
});

test('verify: a pull request that no list holds fails by node and number', () => {
  const failures = checkWith(['{pr: 1}', '{pr: 999}', '{pr: 998}'], fakeGh([[merged(1)]]).gh);
  assert.deepEqual(failures, [inNoList('n-felt-done', 999), inNoList('n-inprogress', 998)]);
});

test('verify: a done node on a pull request closed unmerged fails, and so does a node not done on a merged one', () => {
  assert.deepEqual(checkWith(['{pr: 1}', '{pr: 3}', '{pr: 1}'], fakeGh([[merged(1), { number: 3, state: 'closed', merged_at: null }]]).gh), [
    'node "n-felt-done": PR #3 is not merged (state=closed merged=false)',
    'node "n-inprogress": status is "in-progress" but PR #1 is reported merged (state=closed merged=true)',
  ]);
});

test('verify: a release is looked up once per name, and a refused lookup is not reported as not found', () => {
  const cases = { 'release not found': 'was not found \\(gh release view\\)', 'HTTP 403': 'was not checked: gh release view was refused: HTTP 403' };
  for (const [said, words] of Object.entries(cases)) {
    const { gh, calls } = fakeGh([[]], { v9: refusal(said) });
    const failures = checkWith(['{release: v9}', '{release: v9}'], gh);
    assert.deepEqual(calls.filter((c) => c.startsWith('release')), ['release view v9']);
    assert.equal(failures.length, 2, JSON.stringify(failures));
    for (const failure of failures) assert.match(failure, new RegExp(`release "v9" ${words}$`));
  }
});
