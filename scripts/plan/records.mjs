#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
//
// scripts/plan/records.mjs — files one batch of records in one step, and checks a batch.
//
//   node scripts/plan/records.mjs apply <batch.json> [--dry-run]   write the batch, then check it
//   node scripts/plan/records.mjs check [--rev <commit>]           check the working tree, or a past commit
//
// `apply` copies the named files byte for byte, adds the gate-log rows, edits the plan nodes, appends the
// ledger line, flushes the continuity block (flush.mjs's own writer and cap) and regenerates the queue and
// the site. Before it writes, it works everything out in memory, makes the queue and the site from the new
// plan in a temporary folder, and runs `check` on the result. With `--dry-run` it stops there. A refusal or a
// finding at that point writes nothing. If a write or a regeneration fails later, every file is put back.
// It never commits, publishes, fetches or overwrites a filed document. The batch's format is in
// .claude/skills/file-records/SKILL.md.
//
// `check` reads and changes nothing. Its findings, each by name:
//   R1  a filed gate report that opens with a verdict and that no new gate-log row answers
//   R2  a row whose verdict is not the one that its report opens with
//   R3  a path under state/ or governance/ named by the batch's new text that does not exist
//   R4  a count of gate-log rows, in the ledger line or the block, that is not the log's own
//   R5  a ledger id used before, or one that the block does not carry
//   R6  no new ledger line for new records
//   R7  a gate-log row or a ledger line that stood before and is gone or changed (both only grow)
// It also prints a LOOK for a filed document that the new text names by no path, folder or ruling id, and for
// a gate report whose verdict it cannot read.
// What it cannot say: whether a sentence is true, whether a row's note reports the gate well, or whether a
// text holds a person's name. It refuses a profile path and a mail address, and no more than that.
//
// Exit: 0 clean; 1 findings, with `apply` nothing written; 2 refused, nothing written or everything put back.
// Node's standard library only.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseYamlSubset } from './yamlSubset.mjs';
import { validatePlan } from './plan.mjs';
import { ROTATE_BYTES } from './rotate-cut-state.mjs';
import { updateBlockFields, blockSizes, SESSION_CONTINUITY_FIELDS } from '../hooks/flush.mjs';
import { scanText } from '../hooks/profile-path-scan.mjs';

export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const LEDGER = 'state/CUT-STATE.md';
const GATE_LOG = 'state/gate-log.json';
const PLAN = 'governance/PLAN.yaml';
const ARCHIVES = 'state/cut-archive';
/** What queue.mjs and site.mjs write: the script, its folder, its files. */
const GENERATED = [
  ['queue.mjs', 'governance', ['CUSTODIAN-QUEUE.md', 'CUSTODIAN-QUEUE.json']],
  ['site.mjs', 'site', ['index.html', 'data/plan.json', '.nojekyll']],
];
export const VERDICTS = ['PASS WITH NOTES (WORDS-ONLY)', 'PASS WITH NOTES', 'PASS', 'FAIL', 'BLOCK', 'VOID'];
const EVIDENCE = ['pr', 'adr', 'tag', 'release', 'commit', 'path', 'log', 'branch'];
const FILED_UNDER = /^(state\/(consults|directives|drafts)\/|governance\/forms\/).+\.md$/;
const ID_RE = /^\d{3,4}[a-z]{0,3}$/;

export class Refusal extends Error {}
const refuse = (m) => { throw new Refusal(m); };
const only = (what, o, keys) => { for (const k of Object.keys(o)) if (!keys.includes(k)) refuse(`${what} has an unknown key "${k}"`); };
const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && new Date(`${d}T00:00:00Z`).toJSON()?.startsWith(d);
const aDate = (what, d) => (isDate(String(d)) ? d : refuse(`${what} is a date such as 2026-12-31, not "${d}"`));
const aCount = (what, n, least) => (Number.isInteger(n) && n >= least ? n : refuse(`${what} is a whole number from ${least}, not ${JSON.stringify(n)}`));

/** Refuses a profile path or a mail address, without printing it. */
function clean(what, text) {
  const hits = scanText(text);
  if (hits.length) refuse(`${what} holds a profile path (line ${hits[0].line}); redact it first: node scripts/hooks/profile-path-scan.mjs --redact <file>`);
  const at = text.split('\n').findIndex((l) => /(?<![\w.+-])(?!noreply@)[\w.+-]+@(?!(?:[\w-]+\.)*(?:invalid|example)\b|example\.)[\w-]+(\.[\w-]+)*\.[a-z]{2,}\b/i.test(l));
  if (at !== -1) refuse(`${what} holds a mail address (line ${at + 1})`);
}

/**
 * The verdict a report opens with, or null. Read on its first line that is not blank, a rule, a filing note
 * (a whole line in italics) or a heading without a verdict. It stands bare, or right after `VERDICT:` or
 * another title and its colon, as in "BUILD GATE, architect: FAIL on Evidence". A heading's title is passed
 * over, since the one who files a report may have written it.
 */
export function verdictOf(text) {
  for (const l of text.split(/\r?\n/).map((x) => x.trim())) {
    const heading = l.startsWith('#');
    const said = l.replace(heading ? /^[#*\s]*(VERDICT:[*\s]*)?/ : /^[*\s]*([^;]*?:[*\s]*(?=(PASS|FAIL|BLOCK|VOID)(?![\w/-])))?/, '');
    const verdict = VERDICTS.find((v) => said.startsWith(v) && !/^[\w/-]/.test(said.slice(v.length)));
    if (verdict) return verdict;
    if (l && !heading && !/^(-{3,}|\*{3,}|_{3,})$/.test(l) && !/^([*_])(?!\1).+\1$/.test(l)) return null;
  }
  return null;
}

/** 'architect' or 'reviewer' from a report's file name, else null. */
export const roleOf = (p) => (p.match(/-(architect|reviewer)(-\d+)?\.md$/) || [])[1] ?? null;

/** Every repository path ending in .md, .json or .yaml that `text` names, without a line reference. */
export function pathsNamed(text) {
  return [...new Set([...text.matchAll(/(?<![\w./-])((?:state|governance)\/[A-Za-z0-9_./-]+?\.(?:md|json|yaml))(?![\w-])/g)].map((m) => m[1]))];
}

/** One gate-log row in the log's own key order and spacing. */
export function rowLine({ node, gate, attempt, verdict, record, date, note, taken_out: out }) {
  return JSON.stringify({ node, gate, attempt, verdict, ...(record === undefined ? {} : { record }), date, note, ...(out === undefined ? {} : { taken_out: out }) });
}

/** The gate log's text with `rows` added at its end; every byte before the last row's end is kept. */
export function addRows(text, rows) {
  if (!rows.length) return text;
  const m = text.match(/^([\s\S]*\})(\s*\]\s*)$/) || refuse(`${GATE_LOG} does not end in a row and a bracket`);
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  return m[1] + rows.map((r) => `,${eol}${rowLine(r)}`).join('') + m[2];
}

function nodeSpan(text, id) {
  const head = new RegExp(`^  - id: ${id}[ \\t]*\\r?$`, 'm').exec(text) || refuse(`the plan has no node ${id}`);
  const rest = text.slice(head.index + head[0].length);
  const next = rest.search(/^  (- id: |# )/m);
  return [head.index, next === -1 ? text.length : head.index + head[0].length + next];
}

/** An evidence pointer as the plan writes it: null, or one of the eight kinds of AUTONOMY section 1. */
function evidenceText(id, e) {
  if (e === null) return 'null';
  const [k, ...more] = typeof e === 'object' && !Array.isArray(e) ? Object.keys(e) : [];
  if (more.length || !EVIDENCE.includes(k)) refuse(`the evidence of node ${id} is one of {${EVIDENCE.join('}, {')}}, or null`);
  if (k === 'pr') return `{pr: ${aCount(`the pull request of node ${id}`, e.pr, 1)}}`;
  if (typeof e[k] !== 'string' || !e[k] || /["\\\r\n]/.test(e[k])) refuse(`the evidence "${k}" of node ${id} is one line of text without quotes`);
  return `{${k}: "${e[k]}"}`;
}

/** The plan's text with one node edited: `prepend` goes before its summary, `set` replaces whole values. */
export function editNode(text, { id, prepend, status, evidence, done, gate, depends_on: deps, ...rest }) {
  if (Object.keys(rest).length) refuse(`node ${id}: "${Object.keys(rest)[0]}" is not changed by a batch of records`);
  if (done !== undefined) aDate(`"done" of node ${id}`, done);
  const [a, b] = nodeSpan(text, id);
  let block = text.slice(a, b);
  const put = (key, value) => {
    const re = new RegExp(`^(    ${key}: ).*?(\\r?)$`, 'm');
    if (!re.test(block)) refuse(`node ${id} has no line "${key}:"`);
    block = block.replace(re, (_, k, cr) => `${k}${value}${cr}`);
  };
  if (status !== undefined) {
    if (status === 'done' && /^    felt_verdict: true/m.test(block)) refuse(`node ${id} waits for the human's felt verdict; only the human closes it`);
    if (['ready', 'blocked'].includes(status) && /^    status: (proposed|unscheduled)/m.test(block)) refuse(`node ${id} is not placed yet; only the human places it, by its order`);
    put('status', status);
  }
  if (evidence !== undefined) put('evidence', evidenceText(id, evidence));
  if (gate !== undefined) put('gate', gate);
  if (deps !== undefined) put('depends_on', `[${deps.join(', ')}]`);
  if (done !== undefined) {
    const re = /^(    dates: \{opened: [^,}]+, done: )[^}]+(\})/m;
    if (!re.test(block)) refuse(`node ${id} has no "dates: {opened: ..., done: ...}" line`);
    block = block.replace(re, (_, x, y) => `${x}${done}${y}`);
  }
  if (prepend) {
    const re = /^(    summary: ")/m;
    if (!re.test(block)) refuse(`node ${id} has no quoted summary`);
    block = block.replace(re, (k) => `${k}${JSON.stringify(prepend.trim()).slice(1, -1)} `);
  }
  return text.slice(0, a) + block + text.slice(b);
}

/** A new proposed node, with the plan's usual defaults. The human alone sets an order. */
export function newNode({ id, title, lane, phase = 'prototype', kind = 'task', depends_on: deps = [], gate = 'none', opened, summary, budget_minutes: budget = 0, felt_verdict: felt = false, ...rest }) {
  for (const [k, v] of Object.entries({ id, title, lane, opened, summary })) if (!v) refuse(`a new node needs "${k}"`);
  only(`the new node ${id}`, rest, []);
  aDate(`"opened" of node ${id}`, opened);
  aCount(`"budget_minutes" of node ${id}`, budget, 0);
  if (typeof felt !== 'boolean') refuse(`"felt_verdict" of node ${id} is true or false`);
  return [
    `  - id: ${id}`, `    title: ${JSON.stringify(title)}`, `    kind: ${kind}`, `    lane: ${lane}`, `    phase: ${phase}`,
    '    status: proposed', '    order: null', `    depends_on: [${deps.join(', ')}]`, '    needs_human: {kind: none, minutes: 0}',
    `    gate: ${gate}`, '    evidence: null', `    budget_minutes: ${budget}`, '    generation: 1', `    felt_verdict: ${felt}`, '    entries: []',
    `    dates: {opened: ${opened}, done: null}`, `    summary: ${JSON.stringify(summary.trim())}`, '',
  ].join('\n');
}

/** Puts a new node directly after the node `after`, or at the plan's end. */
export function placeNode(text, { after, ...node }) {
  if (new RegExp(`^  - id: ${node.id}[ \\t]*\\r?$`, 'm').test(text)) refuse(`the plan has a node ${node.id} already`);
  const at = after ? nodeSpan(text, after)[1] : text.length;
  return `${text.slice(0, at).replace(/\s*$/, '\n')}${newNode(node)}${text.slice(at)}`;
}

const ENTRY = /^- (\S+Z) - \*\*(\d{3,4}[a-z]{0,3}): /gm;
/** The last ledger id of the newest archive that holds one, or undefined: what stood before a rotation. */
const lastArchived = (archives) => archives.flatMap((t) => [...t.matchAll(ENTRY)]).sort((a, b) => (a[1] < b[1] ? -1 : 1)).at(-1)?.[2];
/** True when `id` was given in an archive within the last 300 days: an id is a month, a day and a letter. */
const inArchive = (archives, id, now) => archives.some((t) => [...t.matchAll(ENTRY)].some((m) => m[2] === id && Math.abs(now - Date.parse(m[1])) < 300 * 86400000));

/** Works out every file the batch writes. Reads through `read(path)` (null when absent); writes nothing. */
export function planBatch(batch, { read, readSource, now = new Date(), head, archives = [] }) {
  only('the batch', batch, ['ledger', 'heading', 'entry', 'files', 'gates', 'nodes', 'new_nodes', 'flush']);
  const { ledger: id, heading, entry, files = [], gates = [], nodes = [], new_nodes: added = [], flush = {} } = batch;
  if (!ID_RE.test(id ?? '')) refuse('"ledger" is the new ledger id, such as 1231l');
  for (const [k, v] of Object.entries({ heading, entry })) if (!v || /[\r\n]/.test(v)) refuse(`"${k}" is one line of text`);
  if (/\bGate log \d/.test(entry)) refuse('"entry" gives a count of the gate log; the script counts and adds it');
  for (const [what, v] of [['the ledger line', `${heading} ${entry}`], ...Object.entries(flush).map(([k, x]) => [`"${k}"`, String(x)]), ...gates.map((g) => [`the note on ${g.node}`, g.note ?? '']), ...nodes.map((n) => [`the words for ${n.id}`, n.prepend ?? '']), ...added.map((n) => [`the new node ${n.id}`, `${n.title} ${n.summary}`])]) clean(what, v);
  const out = new Map();
  const get = (p) => (out.has(p) ? out.get(p).toString('utf8') : read(p)?.toString('utf8')) ?? refuse(`${p} does not exist`);

  for (const { from, to, ...rest } of files) {
    only(`the file "${to}"`, rest, []);
    if (!to || !FILED_UNDER.test(to) || to.includes('..')) refuse(`"${to}" is not a place where a document is filed`);
    if (out.has(to) || read(to) !== null) refuse(`${to} exists; a filed document is never written over`);
    out.set(to, readSource(from) ?? refuse(`${from} does not exist`));
    clean(from, out.get(to).toString('utf8'));
  }

  let plan = get(PLAN);
  for (const n of nodes) plan = editNode(plan, n);
  for (const n of added) plan = placeNode(plan, n);
  const parsed = parseYamlSubset(plan, PLAN);
  const bad = validatePlan(parsed);
  if (bad?.length) refuse(`the plan would not be valid:\n  ${bad.join('\n  ')}`);
  out.set(PLAN, Buffer.from(plan));

  const logText = get(GATE_LOG);
  const log = JSON.parse(logText);
  const rows = [];
  for (const g of gates) {
    const { node, gate, report, note, record, taken_out: takenOut } = g;
    only(`the row of ${node}`, g, ['node', 'gate', 'report', 'note', 'verdict', 'attempt', 'date', 'record', 'taken_out']);
    if (record !== undefined && record !== true) refuse(`"record" of the row of ${node} is true, or is left out`);
    if (takenOut !== undefined) aCount(`"taken_out" of the row of ${node}`, takenOut, 0);
    if (!parsed.nodes.some((n) => n.id === node)) refuse(`the gate row names a node the plan does not have: ${node}`);
    if (!gate || !note || /[\r\n]/.test(note)) refuse(`the row of ${node} needs "gate" and a one-line "note"`);
    let { verdict } = g;
    if (report) {
      const text = get(report);
      const found = verdictOf(text);
      const opening = text.split(/\r?\n/).filter((l) => l.trim()).slice(0, 12).join('\n');
      if (!found && !verdict) refuse(`${report} does not open with a verdict; ask the gate, or give as "verdict" the words that stand in its opening`);
      if (!found && !new RegExp(`(?<![\\w-])${verdict.replace(/[()]/g, '\\$&')}(?![\\w-])(?! WITH NOTES)(?! \\(WORDS)`).test(opening)) refuse(`the first twelve lines of ${report} do not say ${verdict}; a verdict is the gate's own word`);
      if (found && verdict && found !== verdict) refuse(`${report} says ${found}, the row says ${verdict}`);
      verdict = found ?? verdict;
    }
    if (!VERDICTS.includes(verdict)) refuse(`the row of ${node} has no known verdict (${verdict})`);
    const before = [...log, ...rows].filter((r) => r.node === node && r.gate === gate).map((r) => r.attempt);
    const attempt = aCount(`"attempt" of the row of ${node}`, g.attempt ?? Math.max(0, ...before) + 1, 1);
    const full = report && !note.includes(report) ? `${note.trim()} ${report}` : note.trim();
    rows.push({ node, gate, attempt, verdict, record, date: aDate(`"date" of the row of ${node}`, g.date ?? now.toISOString().slice(0, 10)), note: full, taken_out: takenOut });
  }
  if (rows.length) out.set(GATE_LOG, Buffer.from(addRows(logText, rows)));
  const count = log.length + rows.length;

  let ledger = get(LEDGER);
  if (ledger.includes(`**${id}: `)) refuse(`ledger id ${id} is used already`);
  if (inArchive(archives, id, now)) refuse(`ledger id ${id} is used already, in an archive of the ledger`);
  const stamp = now.toISOString().replace(/\.\d+Z$/, 'Z');
  const tail = `${rows.length ? ` Gate log ${count}.` : ''} ledger ${id}.`;
  ledger = `${ledger.replace(/\s*$/, '\n')}- ${stamp} - **${id}: ${heading.replace(/\.$/, '')}.** ${entry.trim()}${tail}\n`;
  const field = (label) => (ledger.match(new RegExp(`^${label}: (.*?)\\r?$`, 'm')) || [])[1] ?? '';
  const last = [...ledger.matchAll(ENTRY)].at(-2)?.[2] ?? lastArchived(archives);
  const auto = {};
  if (flush.position === undefined && last && field('position').split(`${last}.`).length === 2) auto.position = field('position').replace(`${last}.`, `${id}.`);
  if (flush['in-flight gate states'] === undefined && /gate-log \d+/.test(field('in-flight gate states'))) auto['in-flight gate states'] = field('in-flight gate states').replace(/gate-log \d+/, `gate-log ${count}`);
  for (const k of Object.keys(flush)) if (!SESSION_CONTINUITY_FIELDS.includes(k)) refuse(`"${k}" is not a field of the continuity block`);
  ledger = updateBlockFields(ledger, { ...auto, ...flush, flushed_at: stamp, tip: head });
  out.set(LEDGER, Buffer.from(ledger));
  return { writes: out, rows, count, subject: `docs: ${heading.replace(/\.$/, '')}; ledger ${id}` };
}

/** The findings of one batch. `before(p)` and `after(p)` give a file's text or null; `added` are new paths. */
export function findings({ before, after, added, archives = [] }) {
  const list = [];
  const add = (rule, text) => list.push(`${rule}  ${text}`);
  const lines = (t) => (t ?? '').split(/\r?\n/);
  const old = new Set(lines(before(LEDGER)).filter((l) => l.startsWith('- ')));
  const entries = lines(after(LEDGER)).filter((l) => l.startsWith('- ') && !old.has(l));
  const parse = (t) => (t ? JSON.parse(t) : []);
  const log = parse(after(GATE_LOG));
  const logOld = parse(before(GATE_LOG));
  const seen = new Map();
  for (const r of logOld) seen.set(JSON.stringify(r), (seen.get(JSON.stringify(r)) ?? 0) + 1);
  const rows = log.filter((r) => { const k = JSON.stringify(r); const n = seen.get(k) ?? 0; if (n) seen.set(k, n - 1); return !n; });
  const planOld = new Set(lines(before(PLAN)));
  const planNew = lines(after(PLAN)).filter((l) => /^    summary: /.test(l) && !planOld.has(l));
  // Only the text this batch adds: a summary grows at its front, so the old text is cut from its end.
  const oldSummaries = [...planOld].filter((l) => /^    summary: "/.test(l)).map((l) => l.slice(14));
  const planText = planNew.map((l) => { const s = l.slice(14); const o = oldSummaries.find((x) => x.length > 40 && s.endsWith(x)); return o ? s.slice(0, s.length - o.length) : s; }).join('\n');
  const rowText = rows.map((r) => r.note ?? '').join('\n');
  const all = `${entries.join('\n')}\n${planText}\n${rowText}`;

  const moved = logOld.findIndex((r, i) => JSON.stringify(r) !== JSON.stringify(log[i]));
  if (moved !== -1) add('R7', `gate-log row ${moved + 1} (${logOld[moved].node}, ${logOld[moved].gate}, attempt ${logOld[moved].attempt}) is changed, moved or gone`);
  const kept = new Set([after(LEDGER), ...added.filter((p) => p.startsWith(`${ARCHIVES}/`)).map((p) => after(p))].flatMap(lines));
  const gone = [...old].filter((l) => !kept.has(l));
  if (gone.length) add('R7', `${gone.length} ledger line(s) are changed or gone, the first: ${gone[0].slice(0, 90)}`);

  const free = new Set(rows);
  const reports = added.filter((p) => p.startsWith('state/consults/gates/')).map((p) => ({ p, role: roleOf(p), verdict: verdictOf(after(p) ?? '') })).filter((r) => r.role);
  const claim = (r, test) => { for (const x of free) if (test(x)) { free.delete(x); r.row = x; return; } };
  for (const r of reports) claim(r, (x) => (x.note ?? '').includes(r.p));
  for (const r of reports) if (!r.row && r.verdict) claim(r, (x) => x.gate.endsWith(r.role) && x.verdict === r.verdict);
  for (const r of reports) {
    if (!r.verdict) { if (r.row || /gate|narrow-read|second-look/.test(path.posix.basename(r.p))) add('LOOK', `${r.p} does not open with a verdict; ${r.row ? `its row says ${r.row.verdict}` : 'no row names it'}: read it yourself`); } else if (!r.row) add('R1', `${r.p} (${r.verdict}) has no gate-log row`);
    else if (r.row.verdict !== r.verdict && !r.row.verdict.startsWith(`${r.verdict} (`)) add('R2', `${r.p} says ${r.verdict}, its row says ${r.row.verdict}`);
  }
  for (const p of pathsNamed(all)) if (after(p) === null) add('R3', `${p} is named and does not exist`);
  for (const p of added) {
    if (!FILED_UNDER.test(p)) continue;
    const folder = path.posix.dirname(p);
    const adv = (p.match(/adv-(\d{4}-\d{2}-\d{2}-\d+)/) || [])[1];
    const short = adv?.slice(4);
    const shared = !/^(state\/(consults|consults\/gates|directives|drafts)|governance\/forms\/\w+)$/.test(folder);
    const named = all.includes(path.posix.basename(p)) || (shared && all.includes(folder)) || (adv && (all.includes(`ADV-${adv}`) || all.includes(short)));
    if (!named) add('LOOK', `${p} is filed and the new text does not name it`);
  }
  // Of several new lines only the last can give the log's count as it stands now; each one before it gives less.
  const counts = entries.flatMap((e, i) => [...e.matchAll(/Gate log (\d+)/g)].map((m) => ['the ledger line', Number(m[1]), i === entries.length - 1]));
  const block = (after(LEDGER) ?? '').split(/\r?\n\r?\n/)[0];
  if (rows.length) for (const m of block.matchAll(/gate-log (\d+)/g)) counts.push(['the continuity block', Number(m[1]), true]);
  for (const [where, n, now] of counts) if (now ? n !== log.length : n > log.length) add('R4', `${where} counts ${n} rows, the gate log has ${log.length}`);
  for (const e of entries) {
    const id = (e.match(/\*\*(\d{3,4}[a-z]{0,3}): /) || [])[1];
    if (!id) continue;
    const at = Date.parse((e.match(/^- (\S+Z) - /) || [])[1]);
    if ([...old].some((l) => l.includes(`**${id}: `)) || inArchive(archives, id, at)) add('R5', `ledger id ${id} was used before`);
    else if (e === entries.at(-1) && !block.includes(id)) add('R5', `the continuity block does not carry ledger id ${id}`);
  }
  if (!entries.length && (rows.length || added.some((p) => FILED_UNDER.test(p)))) add('R6', 'records are filed and the ledger has no new line');
  return list;
}

const git = (root, ...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
const show = (root, rev, p) => { try { return git(root, 'show', `${rev}:${p}`); } catch { return null; } };
const disk = (root, p) => { try { return fs.readFileSync(path.join(root, p)); } catch { return null; } };

const isArchive = (n) => /^CUT-STATE-\d{4}-\d{2}-\d{2}.*\.md$/.test(n);
const archivesOnDisk = (root) => { try { return fs.readdirSync(path.join(root, ARCHIVES)).filter(isArchive).map((n) => disk(root, `${ARCHIVES}/${n}`).toString('utf8')); } catch { return []; } };

/** `pending` holds what a batch would write: the tree is then read as if it were written. */
export function checkTree(root, rev, pending = new Map()) {
  if (rev != null) {
    // git reads the value itself in one question only; every call after it gets the full id that git gave.
    if (rev.startsWith('-')) refuse('--rev takes a commit id or name, never a value that begins with a dash');
    let id;
    try { id = git(root, 'rev-parse', '--verify', '--quiet', '--end-of-options', `${rev}^{commit}`).trim(); } catch { refuse('--rev takes a commit that git knows'); }
    const added = git(root, 'diff', '--no-renames', '--diff-filter=A', '--name-only', `${id}^`, id).split('\n').filter(Boolean);
    const archives = git(root, 'ls-tree', '--name-only', `${id}^`, `${ARCHIVES}/`).split('\n').filter((p) => isArchive(path.posix.basename(p))).map((p) => show(root, `${id}^`, p));
    return findings({ before: (p) => show(root, `${id}^`, p), after: (p) => show(root, id, p), added, archives });
  }
  const added = [
    ...git(root, 'diff', '--no-renames', '--diff-filter=A', '--name-only', 'HEAD').split('\n'),
    ...git(root, 'ls-files', '--others', '--exclude-standard', '--', 'state', 'governance').split('\n'),
    ...[...pending.keys()].filter((p) => show(root, 'HEAD', p) === null),
  ].filter(Boolean);
  return findings({ before: (p) => show(root, 'HEAD', p), after: (p) => (pending.get(p) ?? disk(root, p))?.toString('utf8') ?? null, added: [...new Set(added)], archives: archivesOnDisk(root) });
}

/** Runs queue.mjs and site.mjs on `plan`, into `to(folder)`. Throws with the script's own words. */
function generate(plan, to) {
  for (const [script, folder] of GENERATED) {
    try { execFileSync(process.execPath, [path.join(REPO_ROOT, 'scripts', 'plan', script), '--plan', plan, '--out-dir', to(folder)], { cwd: REPO_ROOT, encoding: 'utf8', stdio: ['ignore', 'ignore', 'pipe'] }); } catch (e) { throw new Refusal(`${script}: ${(e.stderr || e.message).trim()}`); }
  }
}

/** The new plan through the queue and the site, in a temporary folder: what they refuse is refused here. */
function tryGenerated(plan) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'records-'));
  try {
    fs.writeFileSync(path.join(dir, 'PLAN.yaml'), plan);
    generate(path.join(dir, 'PLAN.yaml'), (folder) => path.join(dir, folder));
  } finally { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 }); }
}

/** Writes all of `writes` and regenerates, or puts every file back as it was and throws. */
function writeAll(root, writes) {
  const all = [...writes.keys(), ...GENERATED.flatMap(([, folder, names]) => names.map((n) => `${folder}/${n}`))];
  const old = new Map(all.map((p) => [p, disk(root, p)]));
  const made = [];
  try {
    for (const [p, bytes] of writes) {
      const first = fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true });
      if (first) made.push(first);
      fs.writeFileSync(path.join(root, p), bytes);
    }
    generate(path.join(root, PLAN), (folder) => path.join(root, folder));
  } catch (e) {
    const stuck = [];
    for (const [p, bytes] of old) try { if (bytes) fs.writeFileSync(path.join(root, p), bytes); else if (fs.existsSync(path.join(root, p))) fs.rmSync(path.join(root, p)); } catch { stuck.push(p); }
    for (const d of made.reverse()) try { fs.rmSync(d, { recursive: true, force: true }); } catch { stuck.push(path.relative(root, d)); }
    throw new Refusal(`${e.message}\n${stuck.length ? `NOT PUT BACK, by hand: ${stuck.join(', ')}` : 'every file is put back as it was'}`);
  }
}

function report(list, root) {
  const size = disk(root, LEDGER)?.length ?? 0;
  if (size > ROTATE_BYTES) console.log(`note  the ledger is ${size} bytes and rotates above ${ROTATE_BYTES}: run scripts/plan/rotate-cut-state.mjs at the next session start (AUTONOMY section 33)`);
  for (const l of list) console.log(l);
  const bad = list.filter((l) => !l.startsWith('LOOK')).length;
  console.log(bad ? `records: ${bad} finding(s)` : 'records: clean');
  return bad ? 1 : 0;
}

const USAGE = 'usage: records.mjs apply <batch.json> [--dry-run] | check [--rev <commit>]';

export function main(argv, root = REPO_ROOT) {
  const [verb, ...rest] = argv;
  if (verb === 'check' && (!rest.length || (rest.length === 2 && rest[0] === '--rev'))) {
    try { return report(checkTree(root, rest[1] ?? null), root); } catch (e) { console.error(`records: could not read it: ${e.message.split('\n')[0]}`); return 2; }
  }
  const dry = rest[1] === '--dry-run';
  if (verb !== 'apply' || !rest[0] || rest[0].startsWith('-') || rest.length !== (dry ? 2 : 1)) { console.error(USAGE); return 2; }
  try {
    const batch = JSON.parse(fs.readFileSync(rest[0], 'utf8'));
    const readSource = (p) => { try { return fs.readFileSync(p); } catch { return null; } };
    const done = planBatch(batch, { read: (p) => disk(root, p), readSource, head: git(root, 'rev-parse', 'HEAD').trim(), archives: archivesOnDisk(root) });
    tryGenerated(done.writes.get(PLAN));
    const list = checkTree(root, null, done.writes);
    const stop = list.some((l) => !l.startsWith('LOOK'));
    for (const p of done.writes.keys()) console.log(`${dry || stop ? 'would write' : 'write'}  ${p}`);
    for (const r of done.rows) console.log(`row      ${r.node} ${r.gate} attempt ${r.attempt}: ${r.verdict}`);
    if (stop) console.log('nothing is written: the batch would end with these findings');
    if (dry || stop) return report(list, root);
    writeAll(root, done.writes);
    console.log(`subject  ${done.subject}`);
    console.log(`block    ${blockSizes(done.writes.get(LEDGER).toString('utf8')).blockBytes} of 6144 bytes`);
    return report(checkTree(root, null), root);
  } catch (e) {
    console.error(`records: refused${/put back|PUT BACK/.test(e.message) ? '' : ', nothing written'}: ${e.message}`);
    return 2;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv.slice(2));
