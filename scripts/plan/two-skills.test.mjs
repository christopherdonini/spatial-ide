// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
// More tests for records.mjs and light-batch.mjs, beside the two test files that came with them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { planBatch, findings, editNode, placeNode, main } from './records.mjs';
import { reader, after } from './light-batch.mjs';

const PLAN = `version: 1
priorities_approved: true

lanes:
  - {id: shell, title: "Shell", priority: 1}
phases:
  - {id: prototype, title: "P", cite: "docs/07_Roadmap.md ## P"}
nodes:
  - id: one
    title: "T one"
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
    felt_verdict: false
    entries: []
    dates: {opened: 2026-12-01, done: null}
    summary: "Words of one."
`;
const HEAD_OF_LEDGER = `## SESSION-CONTINUITY
flushed_at: 2026-12-01T00:00:00Z
tip: aaaa
branches: none
position: 2026-12-01T00:00Z. 1201a. Next.
half-made judgments: none
intended sequencing (next session): none
unreported findings: none
in-flight gate states: none

`;
const line = (day, words) => `- ${day}T00:00:00Z - **1201a: ${words}.** Words. ledger 1201a.\n`;

test('a new node is proposed and has no order', () => {
  const placed = placeNode(PLAN, { id: 'new', title: 'N', lane: 'shell', opened: '2026-12-02', summary: 'S' });
  const made = placed.slice(placed.indexOf('  - id: new'));
  assert.match(made, /^    status: proposed\n    order: null$/m);
});

test("the block's tip is the head that was given", () => {
  const tree = { 'governance/PLAN.yaml': PLAN, 'state/gate-log.json': '[]\n', 'state/CUT-STATE.md': HEAD_OF_LEDGER + line('2026-12-01', 'first') };
  const done = planBatch({ ledger: '1202a', heading: 'x', entry: 'Words.' }, {
    read: (p) => (p in tree ? Buffer.from(tree[p]) : null), readSource: () => null, now: new Date('2026-12-02T10:00:00Z'), head: 'bbbb',
  });
  assert.match(done.writes.get('state/CUT-STATE.md').toString('utf8'), /^tip: bbbb$/m);
});

test('done is written as the date that was given', () => {
  assert.match(editNode(PLAN, { id: 'one', done: '2026-12-02' }), /^    dates: \{opened: 2026-12-01, done: 2026-12-02\}$/m);
});

test('the check names a ledger id used before, in the ledger and in an archive', () => {
  const see = (old, archives) => findings({
    before: (p) => (p === 'state/CUT-STATE.md' ? old : null),
    after: (p) => (p === 'state/CUT-STATE.md' ? old + line('2026-12-02', 'again') : null),
    added: [], archives,
  });
  const used = ['R5  ledger id 1201a was used before'];
  assert.deepEqual(see(HEAD_OF_LEDGER + line('2026-12-01', 'first'), []), used, 'in the ledger');
  assert.deepEqual(see(HEAD_OF_LEDGER, [line('2026-12-01', 'first')]), used, 'in an archive');
});

function repo(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'two-skills-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 }));
  const git = (...a) => execFileSync('git', ['-c', 'user.name=T', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false', '-c', 'core.hooksPath=/dev/null', ...a], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const commit = (message) => { git('commit', '-q', '--allow-empty', '-m', message); return git('rev-parse', 'HEAD'); };
  git('init', '-q', '-b', 'main');
  commit('base');
  return { dir, git, commit };
}

test('after names a gated head that this head does not hold, also when nothing new stands after it', (t) => {
  const { dir, git, commit } = repo(t);
  git('checkout', '-q', '-b', 'batch');
  const [head, reviewed] = [commit('one'), commit('two')];
  assert.deepEqual(after(reader(dir), 'main', reviewed, head).bad, ['the reviewed commit is not in this head']);
});

test('check takes a commit that git knows and nothing else, and writes no file', (t) => {
  const { dir, commit } = repo(t);
  const full = commit('one');
  const kept = path.join(dir, 'kept.txt');
  fs.writeFileSync(kept, 'text\n');
  const call = (rev) => {
    const said = [];
    const keep = [console.log, console.error]; console.log = console.error = (m) => said.push(m);
    try { return { code: main(['check', '--rev', rev], dir), said: said.join('\n') }; } finally { [console.log, console.error] = keep; }
  };
  for (const rev of [`--output=${kept}`, `--output=${path.join(dir, 'new.txt')}`, '0123456789'.repeat(4), '']) {
    const r = call(rev);
    assert.equal(fs.readFileSync(kept, 'utf8'), 'text\n', 'the file is emptied');
    assert.deepEqual(fs.readdirSync(dir).sort(), ['.git', 'kept.txt'], 'a file is made');
    assert.equal(r.code, 2, rev);
    assert.match(r.said, /^records: could not read it: --rev takes a commit/);
  }
  for (const rev of [full, full.slice(0, 9)]) assert.deepEqual(call(rev), { code: 0, said: 'records: clean' });
});
