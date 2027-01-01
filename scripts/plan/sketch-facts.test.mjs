// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { facts, Refusal } from './sketch-facts.mjs';

const OLD = "export function add(a, b) { return a + b; }\nexport function label(n) { return 'there are ' + n; }\n";
const NEW = "export function add(a, b) { if (b === null) return a; return a + b; }\nexport function label(n) { return 'you now have ' + n; }\nexport function lonelyHelper() { return 1; }\n";
const T = (name, body) => `import { test } from 'node:test';\nimport assert from 'node:assert/strict';\nimport { add, label } from '../src/a.mjs';\ntest('${name}', () => { ${body} });\n`;

/** A main checkout with a base commit, and a linked worktree on a detached HEAD that holds the sketch. */
function sketch(t, files = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sketch-facts-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true, maxRetries: 5 }));
  const main = path.join(root, 'main'); const dir = path.join(root, 'sketch');
  const at = (cwd) => (...a) => execFileSync('git', ['-c', 'user.name=T', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false', '-c', 'core.hooksPath=/dev/null', '-c', 'core.autocrlf=false', ...a], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const put = (cwd, all, message) => { for (const [p, x] of Object.entries(all)) { fs.mkdirSync(path.dirname(path.join(cwd, p)), { recursive: true }); fs.writeFileSync(path.join(cwd, p), x); } at(cwd)('add', '-A'); at(cwd)('commit', '-q', '--allow-empty', '-m', message); };
  fs.mkdirSync(main); at(main)('init', '-q', '-b', 'main');
  put(main, { 'src/a.mjs': OLD, 'tests/standing.test.mjs': T('label_says_there_are', "assert.equal(label(2), 'there are 2')"), 'docs/x.md': 'The app says there are 2.\nIt says "there are" and a number.\n' }, 'base');
  const base = at(main)('rev-parse', 'HEAD');
  at(main)('worktree', 'add', '-q', '--detach', dir);
  put(dir, { 'src/a.mjs': NEW, 'tests/new.test.mjs': T('add_takes_null', 'assert.equal(add(2, null) + add(2, 1), 5)'), ...files }, 'sketch');
  const row = (over = {}) => ({ id: 'T-1', name: 'add_takes_null', runner: 'n', file: 'tests/new.test.mjs', holds: 'null adds nothing', mutations: [{ id: 'M-1', what: 'the check for null taken away', file: 'src/a.mjs', old: 'if (b === null) return a; ' }], ...over });
  return { main, dir, git: at(dir), put: (f, m) => put(dir, f, m), row, spec: (tests = [row()], more = {}) => ({ node: 'x', dir, base, runners: { n: { kind: 'node', cwd: '.' } }, tests, ...more }) };
}

test('a test that is green, and red at the base and under its mutation, gives a clean sheet and leaves every byte', (t) => {
  const s = sketch(t, { 'tests/new.test.mjs': T('add_takes_null', 'assert.equal(add(2, undefined ?? null), 2); assert.notEqual(add(null, null), 0)') });
  const r = facts(s.spec());
  assert.deepEqual(r.problems, []);
  assert.deepEqual([r.rows[0].now.is, r.rows[0].before.is, r.rows[0].muts[0].is], ['green', 'red', 'red']);
  assert.match(r.md, /T-1 `add_takes_null`.*\*\*red\*\*.*M-1, the check for null taken away: \*\*red\*\*/);
  assert.match(r.md, /- .*new public name lonelyHelper of src\/a\.mjs/);
  assert.equal(s.git('status', '--porcelain'), '');
  assert.equal(fs.readFileSync(path.join(s.dir, 'src/a.mjs'), 'utf8'), NEW);
});

test('each way in which a test or a mutation proves nothing is a problem by name', (t) => {
  const s = sketch(t, { 'tests/weak.test.mjs': T('weak', 'assert.ok(add(2, null) >= 0)') });
  const said = (tests) => facts(s.spec(tests)).problems.join('\n');
  assert.match(said([s.row({ name: 'weak', file: 'tests/weak.test.mjs' })]), /T-1 stays green under M-1/);
  assert.match(said([s.row({ mutations: [{ id: 'M-1', what: 'x', file: 'src/a.mjs', old: 'not there' }] })]), /M-1 cannot be applied: its old text stands 0 times/);
  assert.match(said([s.row({ mutations: [{ id: 'M-1', what: 'x', file: 'src/a.mjs', old: 'return a;', new: 'return (;' }] })]), /M-1 breaks the run itself/);
  assert.match(said([s.row({ mutations: [] })]), /T-1 has no mutation/);
  assert.match(said([s.row({ name: 'no_such_test' })]), /T-1 is (absent|broken) at the sketch/);
});

test('a standing test that the change turns red is a problem; a suite red at the base is not', (t) => {
  const s = sketch(t, { 'tests/always.test.mjs': T('always_red', 'assert.equal(1, 2)') });
  const r = facts(s.spec([s.row()], { suites: [{ name: 'standing', runner: 'n', file: 'tests/standing.test.mjs' }, { name: 'always', runner: 'n', file: 'tests/always.test.mjs' }], checks: [{ name: 'exit 3', cmd: ['node', '-e', 'process.exit(3)'] }] }));
  assert.match(r.problems.join('\n'), /the change turns a standing test red: "label_says_there_are"/);
  assert.match(r.problems.join('\n'), /check exit 3 ends with 3/);
  assert.match(r.looks.join('\n'), /"always_red" is red at the base too/);
});

test('an old text that still stands elsewhere, and a new text, are both listed', (t) => {
  const s = sketch(t, { 'src/a.mjs': NEW.replace("'you now have '", "'you now have exactly '"), 'src/b.mjs': "export const other = 'keep these four words';\n" });
  s.put({ 'src/b.mjs': "export const other = 'other four words now';\n", 'docs/y.md': 'It says: keep these four words.\n' }, 'more');
  const spec = { ...s.spec(), base: s.git('rev-parse', 'HEAD^') };
  const r = facts({ ...spec, tests: [s.row()] });
  assert.match(r.looks.join('\n'), /an old text still stands elsewhere: "keep these four words" in docs\/y\.md/);
  assert.match(r.md, /## New texts in product code \(1\)\n\n- `other four words now`/);
});

test('a test inside a product file is not tried on the base, and no folder of the machine stands in the sheet', (t) => {
  const s = sketch(t);
  s.put({ 'src/c.mjs': `import { test } from 'node:test';\nexport const seven = 7;\ntest('seven_is_seven', () => { if (seven !== 7) throw new Error('not seven in ' + import.meta.dirname); });\n` }, 'inside');
  const r = facts(s.spec([s.row({ name: 'seven_is_seven', file: 'src/c.mjs', mutations: [{ id: 'M-1', what: 'eight', file: 'src/c.mjs', old: 'seven = 7;', new: 'seven = 8;' }] })]));
  assert.equal(r.rows[0].before.is, 'not shown');
  assert.match(r.looks.join('\n'), /T-1 stands inside src\/c\.mjs/);
  assert.match(r.md, /\*\*red\*\*, `not seven in \.[\\/]{1,2}src/);
  assert.ok(!r.md.includes(s.dir) && !r.md.includes(os.homedir()));
});

test('it refuses a main checkout, a branch, uncommitted work and a base that is not below', (t) => {
  const s = sketch(t);
  const no = (spec, re) => assert.throws(() => facts(spec), (e) => e instanceof Refusal && re.test(e.message));
  no({ ...s.spec(), dir: s.main }, /main checkout/);
  s.git('checkout', '-q', '-b', 'cut/x');
  no(s.spec(), /on a branch/);
  s.git('checkout', '-q', '--detach');
  fs.writeFileSync(path.join(s.dir, 'left.txt'), 'x');
  no(s.spec(), /not committed/);
  fs.rmSync(path.join(s.dir, 'left.txt'));
  s.git('checkout', '-q', '--detach', 'main');
  const sibling = s.git('commit-tree', 'main^{tree}', '-m', 'other');
  no({ ...s.spec(), base: sibling }, /is not below the sketch/);
});
