// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { planBatch, findings, verdictOf, addRows, rowLine, editNode, placeNode, pathsNamed, main, Refusal } from './records.mjs';

const node = (id, extra = '') => `  - id: ${id}
    title: "T ${id}"
    kind: task
    lane: shell
    phase: prototype
    status: proposed
    order: null
    depends_on: []
    needs_human: {kind: none, minutes: 0}
    gate: none
    evidence: null
    budget_minutes: 0
    generation: 1
    felt_verdict: ${extra === 'felt' ? 'true' : 'false'}
    entries: []
    dates: {opened: 2026-12-01, done: null}
    summary: "OLD words of ${id}, long enough to be known again."
`;
const PLAN = `version: 1\npriorities_approved: true\n\nlanes:\n  - {id: shell, title: "Shell", priority: 1}\nphases:\n  - {id: prototype, title: "P", cite: "docs/07_Roadmap.md ## P"}\nnodes:\n${node('one')}${node('two', 'felt')}`;
const row = '{"node":"one","gate":"build-gate-reviewer","attempt":1,"verdict":"FAIL","date":"2026-12-01","note":"n"}';
const LEDGER = `## SESSION-CONTINUITY
flushed_at: 2026-12-01T00:00:00Z
tip: aaaa
branches: none
position: 2026-12-01T00:00Z. 1201a. Next.
half-made judgments: none
intended sequencing (next session): none
unreported findings: none
in-flight gate states: gate-log 1.

- 2026-12-01T00:00:00Z - **1201a: first.** Words. ledger 1201a.
`;
const R = 'state/consults/gates/2026-12-02-x-build-gate-reviewer.md';
const base = { 'governance/PLAN.yaml': PLAN, 'state/gate-log.json': `[\n${row}\n]\n`, 'state/CUT-STATE.md': LEDGER };
const batch = (over = {}) => ({
  ledger: '1202a', heading: 'the gate of x', entry: `PASS (\`${R}\`).`,
  files: [{ from: 'r.md', to: R }], gates: [{ node: 'one', gate: 'build-gate-reviewer', report: R, note: 'at abc.' }],
  nodes: [{ id: 'one', prepend: `GATED, 2026-12-02 (${R}).` }], ...over,
});
const run = (b, tree = base, source = { 'r.md': 'VERDICT: PASS WITH NOTES\n\ntext\r\n' }, archives = []) => planBatch(b, {
  archives,
  read: (p) => (p in tree ? Buffer.from(tree[p]) : null), readSource: (p) => (p in source ? Buffer.from(source[p]) : null),
  now: new Date('2026-12-02T10:00:00Z'), head: 'bbbb',
});
const after = (done, tree = base) => (p) => done.writes.get(p)?.toString('utf8') ?? tree[p] ?? null;
const check = (done, tree = base) => findings({ before: (p) => tree[p] ?? null, after: after(done, tree), added: [...done.writes.keys()].filter((p) => !(p in tree)) });

test('a whole batch writes the file as it is, the row, the summary, the ledger line and the block, and is clean', () => {
  const done = run(batch());
  const get = after(done);
  assert.equal(get(R), 'VERDICT: PASS WITH NOTES\n\ntext\r\n');
  const log = JSON.parse(get('state/gate-log.json'));
  assert.deepEqual(log[1], { node: 'one', gate: 'build-gate-reviewer', attempt: 2, verdict: 'PASS WITH NOTES', date: '2026-12-02', note: `at abc. ${R}` });
  assert.ok(get('state/gate-log.json').startsWith(`[\n${row},\n`));
  assert.ok(get('governance/PLAN.yaml').includes(`summary: "GATED, 2026-12-02 (${R}). OLD words of one`));
  assert.ok(get('state/CUT-STATE.md').endsWith('Gate log 2. ledger 1202a.\n'));
  assert.match(get('state/CUT-STATE.md'), /^position: .* 1202a\. Next\.$/m);
  assert.match(get('state/CUT-STATE.md'), /^in-flight gate states: gate-log 2\.$/m);
  assert.deepEqual(check(done), []);
});

test('each refusal is by name', () => {
  const no = (b, re, tree, source) => assert.throws(() => run(b, tree, source), (e) => e instanceof Refusal && re.test(e.message));
  no(batch(), /exists; a filed document is never written over/, { ...base, [R]: 'x' });
  no(batch({ files: [{ from: 'r.md', to: 'kernel/src/lib.rs' }] }), /not a place where a document is filed/);
  no(batch({ files: [{ from: 'r.md', to: 'state/consults/../../CLAUDE.md' }] }), /not a place where a document is filed/);
  no(batch({ ledger: '1201a' }), /1201a is used already/);
  no(batch({ gates: [{ node: 'three', gate: 'g', report: R, note: 'n' }] }), /the plan does not have: three/);
  no(batch({ gates: [{ node: 'one', gate: 'g', report: R, note: 'n', verdict: 'PASS' }] }), /says PASS WITH NOTES, the row says PASS/);
  no(batch(), /does not open with a verdict/, base, { 'r.md': 'a report\n' });
  no(batch({ nodes: [{ id: 'two', status: 'done' }] }), /only the human closes it/);
  no(batch({ nodes: [{ id: 'one', order: 3 }] }), /"order" is not changed/);
  no(batch({ nodes: [{ id: 'one', status: 'finished' }] }), /the plan would not be valid/);
  no(batch({ delete: ['x'] }), /unknown key "delete"/);
  no(batch({ flush: { mood: 'x' } }), /not a field of the continuity block/);
});

test('the check names a report without a row, a wrong verdict, a missing path, a wrong count and a missing ledger line', () => {
  const bad = (over) => check(run(batch(over)));
  assert.match(bad({ gates: [] }).join('\n'), /^R1 .*has no gate-log row/m);
  assert.match(bad({ entry: `See ${R} and state/consults/gone.md.` }).join('\n'), /^R3 .*gone\.md is named and does not exist/m);
  assert.match(bad({ flush: { 'in-flight gate states': 'gate-log 9.' } }).join('\n'), /^R4 .*counts 9 rows, the gate log has 2/m);
  assert.match(bad({ flush: { position: 'none' } }).join('\n'), /^R5 .*does not carry ledger id 1202a/m);
  const done = run(batch());
  const swap = (p, f) => { done.writes.set(p, Buffer.from(f(after(done)(p)))); };
  swap(R, (t) => t.replace('PASS WITH NOTES', 'FAIL'));
  assert.match(check(done).join('\n'), /^R2 .*says FAIL, its row says PASS WITH NOTES/m);
  swap('state/CUT-STATE.md', () => LEDGER);
  assert.match(check(done).join('\n'), /^R6 /m);
});

test('an unnamed document is a LOOK; one named by its ruling id or its folder is not', () => {
  const file = (to) => run(batch({ files: [{ from: 'r.md', to: R }, { from: 'r.md', to }] }));
  assert.match(check(file('state/consults/2026-12-02-lost.md')).join('\n'), /^LOOK .*lost\.md/m);
  const adv = 'state/directives/2026-12-02-advisor-ruling-adv-2026-12-02-07-x.md';
  const named = run(batch({ entry: `ADV-2026-12-02-07; the pages in state/consults/gates/x-captures. ${R}`, files: [{ from: 'r.md', to: R }, { from: 'r.md', to: adv }, { from: 'r.md', to: 'state/consults/gates/x-captures/CAPTURES.md' }] }));
  assert.deepEqual(check(named), []);
});

test('small readers and writers', () => {
  assert.equal(verdictOf('\n**VERDICT:** PASS WITH NOTES (WORDS-ONLY)\n'), 'PASS WITH NOTES (WORDS-ONLY)');
  assert.equal(verdictOf('Verdict later, PASS'), null);
  assert.deepEqual(pathsNamed('see state/a/b.md:12 and (governance/PLAN.yaml), xstate/c.md'), ['state/a/b.md', 'governance/PLAN.yaml']);
  assert.equal(addRows('[\r\n{"a":1}\r\n]\r\n', [{ node: 'n' }]), '[\r\n{"a":1},\r\n{"node":"n"}\r\n]\r\n');
  assert.ok(editNode(PLAN, { id: 'one', status: 'done', evidence: { pr: 7 }, done: '2026-12-02' }).includes('evidence: {pr: 7}'));
  const placed = placeNode(PLAN, { after: 'one', id: 'new', title: 'N', lane: 'shell', opened: '2026-12-02', summary: 'S "q"' });
  assert.ok(placed.indexOf('id: one') < placed.indexOf('id: new') && placed.indexOf('id: new') < placed.indexOf('id: two'));
  assert.ok(placed.includes('summary: "S \\"q\\""'));
  assert.throws(() => placeNode(PLAN, { id: 'one', title: 'N', lane: 'shell', opened: 'x', summary: 's' }), /already/);
});

test('no key is dropped in silence, and no date, count or evidence of the wrong shape is written', () => {
  const no = (over, re) => assert.throws(() => run(batch(over)), (e) => e instanceof Refusal && re.test(e.message), String(re));
  const gate = (over) => ({ gates: [{ node: 'one', gate: 'build-gate-reviewer', report: R, note: 'n', ...over }] });
  const fresh = (over) => ({ new_nodes: [{ id: 'new', title: 'N', lane: 'shell', opened: '2026-12-02', summary: 'S', ...over }] });
  no(gate({ mood: 1 }), /row of one has an unknown key "mood"/);
  no(gate({ record: 'yes' }), /"record" of the row of one is true/);
  no(gate({ taken_out: '2' }), /"taken_out" .* is a whole number/);
  no(gate({ attempt: 0 }), /"attempt" .* is a whole number from 1/);
  no(gate({ date: '31.12.2026' }), /"date" .* is a date/);
  no(fresh({ order: 1 }), /new node new has an unknown key "order"/);
  no(fresh({ felt_verdict: 'yes' }), /"felt_verdict" of node new is true or false/);
  no(fresh({ opened: '2026-02-30' }), /"opened" of node new is a date/);
  no({ nodes: [{ id: 'one', done: 'today' }] }, /"done" of node one is a date/);
  no({ nodes: [{ id: 'one', evidence: { pull: 7 } }] }, /evidence of node one is one of/);
  no({ nodes: [{ id: 'one', evidence: { pr: '7' } }] }, /pull request of node one is a whole number/);
  no({ nodes: [{ id: 'one', status: 'ready' }] }, /not placed yet; only the human places it/);
  no({ files: [{ from: 'r.md', to: R, mode: 1 }] }, /unknown key "mode"/);
  assert.equal(JSON.parse(after(run(batch(gate({ record: true, taken_out: 0 }))))('state/gate-log.json'))[1].record, true);
  assert.equal(rowLine({ node: 'n', gate: 'g', attempt: 1, verdict: 'PASS', record: true, date: 'd', note: 'x' }), '{"node":"n","gate":"g","attempt":1,"verdict":"PASS","record":true,"date":"d","note":"x"}');
  assert.match(after(run(batch(fresh({ felt_verdict: true, budget_minutes: 30 }))))('governance/PLAN.yaml'), /id: new\n[\s\S]*budget_minutes: 30\n[\s\S]*felt_verdict: true/);
  assert.ok(editNode(PLAN, { id: 'one', evidence: { path: 'a/b.md' } }).includes('evidence: {path: "a/b.md"}'));
});

test('a verdict is read bare, after a filing note and after a title; one that the report does not give is refused', () => {
  for (const [text, want] of [
    ['FAIL\n', 'FAIL'], ['*Filed by the custodian.*\n\n---\n\nVERDICT: BLOCK', 'BLOCK'], ['# FAIL, x', 'FAIL'],
    ['BUILD GATE, architect, at 0abc: PASS WITH NOTES; two', 'PASS WITH NOTES'], ['# Filed as: PASS\n\nGATE: FAIL on Evidence', 'FAIL'],
    ['# the gate: PASS\n\nwords', null], ['PASS/FAIL by row', null], ['One thing; another: PASS', null], ['VERDICT: PASSED', null],
  ]) assert.equal(verdictOf(text), want, text);
  const odd = { 'r.md': 'The gate finds as follows.\n\nMy verdict is FAIL here.\n' };
  const row = (verdict) => batch({ gates: [{ node: 'one', gate: 'build-gate-reviewer', report: R, note: 'n', verdict }] });
  assert.throws(() => run(row('PASS'), base, odd), /do not say PASS; a verdict is the gate's own word/);
  assert.throws(() => run(row('PASS'), base, { 'r.md': 'A report.\nIt is PASS WITH NOTES.\n' }), /do not say PASS;/);
  const done = run(row('FAIL'), base, odd);
  assert.match(check(done).join('\n'), /^LOOK .*does not open with a verdict; its row says FAIL/m);
  assert.match(check(run(batch({ gates: [] }), base, odd)).join('\n'), /^LOOK .*no row names it/m);
});

test('a profile path or a mail address is refused by its place and never printed', () => {
  const user = ['C:', 'Users', 'Somebody', 'x.txt'].join('/');
  const no = (b, re, source) => assert.throws(() => run(b, base, source), (e) => re.test(e.message) && !/Somebody|some\.body/.test(e.message));
  no(batch(), /r\.md holds a profile path \(line 2\)/, { 'r.md': `VERDICT: PASS\n${user}\n` });
  no(batch({ entry: `At ${user}.` }), /the ledger line holds a profile path/);
  no(batch({ nodes: [{ id: 'one', prepend: 'some.body@mail.org wrote.' }] }), /the words for one holds a mail address/);
  run(batch({ entry: `By t@example.invalid and noreply@anthropic.com. ${R}` }));
});

test('after a rotation an id of the archive is refused, and the block still finds the last id', () => {
  const rotated = { ...base, 'state/CUT-STATE.md': LEDGER.replace(/^- .*$/m, '') };
  const archive = [LEDGER];
  const text = after(run(batch(), rotated, undefined, archive), rotated)('state/CUT-STATE.md');
  assert.match(text, /^position: .* 1202a\. Next\.$/m);
  assert.throws(() => run(batch({ ledger: '1201a' }), rotated, undefined, archive), /1201a is used already, in an archive/);
  run(batch({ ledger: '1201a' }), rotated, undefined, [LEDGER.replaceAll('2026-12-01T', '2025-12-01T')].map((t) => `${t}- 2026-12-01T00:00:00Z - **1201b: x.**\n`));
});

test('the check names a wrong count beside a right one, and a row or a line that is changed or gone', () => {
  assert.throws(() => run(batch({ entry: `Gate log 9. ${R}` })), /gives a count of the gate log/);
  const done = run(batch());
  const now = (p) => after(done)(p);
  const see = (over) => findings({ before: (p) => base[p] ?? null, after: (p) => over[p] ?? now(p), added: [R] }).join('\n');
  assert.equal(see({}), '');
  assert.match(see({ 'state/CUT-STATE.md': now('state/CUT-STATE.md').replace('Gate log 2.', 'Gate log 9.') }), /^R4 .*ledger line counts 9 rows, the gate log has 2/m);
  assert.match(see({ 'state/gate-log.json': now('state/gate-log.json').replace('"verdict":"FAIL"', '"verdict":"PASS"') }), /^R7 .*row 1 \(one, build-gate-reviewer, attempt 1\) is changed, moved or gone/m);
  assert.match(see({ 'state/CUT-STATE.md': now('state/CUT-STATE.md').replace('first.** Words.', 'first.** Other words.') }), /^R7 .*1 ledger line\(s\) are changed or gone/m);
});

/** A small repository that `apply` can run in. `call(...argv)` gives the exit code and what was printed. */
function repo(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'records-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 }));
  const root = path.join(dir, 'repo');
  const put = (p, text) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), text); };
  const git = (...a) => execFileSync('git', ['-c', 'user.name=T', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false', '-c', 'core.hooksPath=/dev/null', '-c', 'core.autocrlf=false', ...a], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  for (const [p, text] of Object.entries(base)) put(p, text);
  put('site/index.html', 'old page\n');
  git('init', '-q'); git('add', '-A'); git('commit', '-q', '-m', 'base');
  fs.writeFileSync(path.join(dir, 'r.md'), 'VERDICT: PASS WITH NOTES\n\ntext\n');
  const call = (over, ...flags) => {
    const b = path.join(dir, 'batch.json');
    const made = batch(over);
    fs.writeFileSync(b, JSON.stringify({ ...made, files: made.files.map((f) => ({ ...f, from: path.join(dir, 'r.md') })) }));
    const said = [];
    const keep = [console.log, console.error];
    console.log = console.error = (m) => said.push(m);
    try { return { code: main(['apply', b, ...flags], root), said: said.join('\n') }; } finally { [console.log, console.error] = keep; }
  };
  return { root, put, call, status: () => git('status', '--porcelain', '-uall') };
}

test('apply writes a clean batch with its queue and its page, and the check agrees', (t) => {
  const { root, call, status } = repo(t);
  assert.equal(call({}, '--dry-run').code, 0);
  assert.equal(status(), '');
  const { code, said } = call({});
  assert.equal(code, 0, said);
  assert.match(said, /subject  docs: the gate of x; ledger 1202a[\s\S]*records: clean$/);
  for (const p of [R, 'governance/CUSTODIAN-QUEUE.md', 'governance/CUSTODIAN-QUEUE.json', 'site/data/plan.json']) assert.ok(fs.existsSync(path.join(root, p)), p);
  assert.match(fs.readFileSync(path.join(root, 'site/index.html'), 'utf8'), /<html/i);
});

test('apply writes nothing when the page refuses the plan, when a finding would stand, or when a flag is misspelt', (t) => {
  const { call, status } = repo(t);
  const none = (over, code, re, ...flags) => {
    const r = call(over, ...flags);
    assert.equal(r.code, code, r.said);
    assert.match(r.said, re);
    assert.equal(status(), '');
  };
  none({ nodes: [{ id: 'one', prepend: 'It took 12 ms.' }] }, 2, /refused, nothing written: site\.mjs: [\s\S]*"one"/);
  none({ gates: [] }, 1, /nothing is written[\s\S]*R1 /);
  none({ gates: [] }, 1, /R1 /, '--dry-run');
  none({}, 2, /usage/, '--dryrun');
  none({}, 2, /usage/, '--dry-run', 'more');
});

test('when a later step fails, every file is put back', (t) => {
  const { root, put, call, status } = repo(t);
  put('site/data', 'a file where the page needs a folder\n');
  const before = status();
  const { code, said } = call({});
  assert.equal(code, 2);
  assert.match(said, /every file is put back as it was/);
  assert.equal(status(), before);
  assert.equal(fs.readFileSync(path.join(root, 'site/index.html'), 'utf8'), 'old page\n');
  assert.ok(!fs.existsSync(path.join(root, 'state/consults')), 'a folder that the batch made stays');
});
