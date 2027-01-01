// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { reader, check, after, bodyOf, kindOf, neverEnters, commentLines, main } from './light-batch.mjs';

function repo(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'light-batch-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 }));
  const git = (...a) => execFileSync('git', ['-c', 'user.name=T', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false', '-c', 'core.hooksPath=/dev/null', ...a], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const put = (files, message) => {
    for (const [p, text] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(dir, p)), { recursive: true }); fs.writeFileSync(path.join(dir, p), text); }
    git('add', '-A'); git('commit', '-q', '--allow-empty', '-m', message);
    return git('rev-parse', 'HEAD');
  };
  git('init', '-q', '-b', 'main');
  put({ 'a.rs': '// old\nfn a() {}\n', 'n.md': 'one\n', 's.css': 'p{}\n', 'tests/t.rs': 'fn t() {}\n' }, 'base');
  git('checkout', '-q', '-b', 'batch');
  return { dir, git, put, r: reader(dir) };
}

test('a batch of comments, words and a declared test is clean, and its body lists every item', (t) => {
  const { put, r } = repo(t);
  put({}, 'test: declared: t_two');
  put({ 'a.rs': '// new\nfn a() {}\n' }, 'docs: a comment');
  put({ 'n.md': 'two\n' }, 'docs: a note');
  put({ 'tests/t.rs': 'fn t() {}\nfn t_two() {}\n' }, 'test: t_two');
  const c = check(r, 'main', 'HEAD');
  assert.deepEqual([c.bad, c.look], [[], []]);
  assert.deepEqual(c.b.items.map((i) => i.kind), ['Comment', 'Document', 'Test']);
  assert.equal(c.lines, 5);
  const body = bodyOf(r, 'main', 'HEAD');
  assert.match(body, /3 items, 5 lines, 3 files/);
  assert.match(body, /declared: t_two/);
});

test('each breach of the form is named', (t) => {
  const { put, r, git } = repo(t);
  const bad = () => { const out = check(r, 'main', 'HEAD').bad.join('\n'); git('reset', '-q', '--hard', 'main'); return out; };
  put({ 'a.rs': '// old\nfn a() { b() }\n' }, 'fix: a product line');
  assert.match(bad(), /of no kind a diff can show: product line in a\.rs/);
  put({ 'docs/adr/ADR-001.md': 'x\n' }, 'docs: an ADR');
  assert.match(bad(), /docs\/adr\/ADR-001\.md, which never enters \(2,/);
  put({ 'tests/t.rs': 'fn t2() {}\n' }, 'test: not declared');
  assert.match(bad(), /no empty first commit/);
  put({ 's.css': 'p{color:red}\n' }, 'style: a look'); put({ 'n.md': 'two\n' }, 'docs: a note');
  assert.match(bad(), /a look item stands beside other kinds/);
  put({ 'n.md': 'x\n'.repeat(160) }, 'docs: long');
  assert.match(bad(), /161 lines, one item at most 150/);
  const shots = Object.fromEntries([...Array(9)].map((_, i) => [`state/consults/gates/x/c${i}.png`, 'x']));
  put({ 'n.md': 'two\n', ...shots }, 'docs: a note and its captures');
  assert.equal(bad(), '');
  put(Object.fromEntries([...Array(9)].map((_, i) => [`m${i}.md`, 'x\n'])), 'docs: nine files');
  assert.match(bad(), /has 9 files, one item at most 8/);
  for (let i = 0; i < 9; i++) put({ [`n${i}.md`]: 'x\n' }, `docs: ${i}`);
  assert.match(bad(), /9 items, at most 8/);
  for (let i = 0; i < 3; i++) put({ [`n${i}.md`]: 'x\n'.repeat(101) }, `docs: ${i}`);
  assert.match(bad(), /^303 lines, at most 300$/);
  for (let i = 0; i < 3; i++) put(Object.fromEntries([...Array(5)].map((_, k) => [`n${i}${k}.md`, 'x\n'])), `docs: ${i}`);
  assert.match(bad(), /^15 files, at most 12$/);
});

test('after the review only a revert of a whole item, or main taken in, may stand', (t) => {
  const { put, r, git } = repo(t);
  const item = put({ 'a.rs': '// new\nfn a() {}\n' }, 'docs: a comment');
  const reviewed = put({ 'n.md': 'two\n' }, 'docs: a note');
  git('revert', '--no-edit', item);
  let a = after(r, 'main', reviewed, 'HEAD');
  assert.deepEqual([a.bad, a.out], [[], 1]);
  assert.equal(check(r, 'main', 'HEAD').kept.length, 1);
  put({ 'n.md': 'three\n' }, 'docs: one more word');
  a = after(r, 'main', reviewed, 'HEAD');
  assert.match(a.bad.join('\n'), /"docs: one more word" was added after the review/);
});

test('taken_out counts the reverts after the review and not one made before it', (t) => {
  const { put, r, git } = repo(t);
  const first = put({ 'a.rs': '// new\nfn a() {}\n' }, 'docs: a comment');
  git('revert', '--no-edit', first);
  const item = put({ 'n.md': 'two\n' }, 'docs: a note');
  const reviewed = put({ 'b.md': 'x\n' }, 'docs: another note');
  assert.equal(after(r, 'main', reviewed, 'HEAD').out, 0);
  git('revert', '--no-edit', item);
  assert.deepEqual([after(r, 'main', reviewed, 'HEAD').bad, after(r, 'main', reviewed, 'HEAD').out], [[], 1]);
});

test('another branch that changes the same file is a LOOK, at origin or here, however old; one inside this head is not', (t) => {
  const { put, r, git } = repo(t);
  put({ 'n.md': 'theirs\n' }, 'docs: theirs');
  git('update-ref', 'refs/remotes/origin/cut/other', 'HEAD');
  git('reset', '-q', '--hard', 'main');
  put({ 'n.md': 'local\n' }, 'docs: local');
  git('branch', 'cut/here');
  git('reset', '-q', '--hard', 'main');
  put({ 'n.md': 'ours\n' }, 'docs: ours');
  git('branch', 'cut/part-of-ours');
  put({ 'b.md': 'ours\n' }, 'docs: ours too');
  const c = check(r, 'main', 'HEAD');
  assert.deepEqual(c.bad, []);
  assert.match(c.look.join('\n'), /origin\/cut\/other \(\d{4}-\d\d-\d\d\) also changes n\.md/);
  assert.match(c.look.join('\n'), /cut\/here .* also changes n\.md/);
  assert.equal(c.look.length, 2);
});

test('a line of code that looks like a comment is no comment', (t) => {
  const { put, r, git } = repo(t);
  const kind = (p, old, text) => { put({ [p]: old }, 'old'); put({ [p]: text }, 'new'); const i = check(r, 'HEAD^', 'HEAD').b.items.at(-1); git('reset', '-q', '--hard', 'main'); return i.kind; };
  assert.equal(kind('x.rs', 'fn f(p: &mut u8) {\n    *p = 1;\n}\n', 'fn f(p: &mut u8) {\n    *p = 2;\n}\n'), null);
  assert.equal(kind('x.rs', '/*\n * one\n */\nfn f() {}\n', '/*\n * two\n */\nfn f() {}\n'), 'Comment');
  assert.equal(kind('x.ts', 'const a = `\n// one\n`;\nf(1);\n', 'const a = `\n// two\n`;\nf(1);\n'), null);
  assert.equal(kind('x.ts', '/* a */ f(1);\n', '/* a */ f(2);\n'), null);
  const at = (p, text) => commentLines(text, p).map(Number).join('');
  assert.equal(at('a.rs', "// a\nlet c = '\"'; // b\n/* x /* y */\n z */\nlet r = r#\"\n// no\n\"#;\n/// d"), '10110001');
  assert.equal(at('a.tsx', "const r = /[/*]/;\n// a\n<p>\n  {/* b */}\n  {/* c */ d}\n</p>\nconst t = `${`\n// no`}\n`;\n// e"), '0101000001');
  assert.equal(at('a.css', '#root {}\n/* a\n b */\n// p {}'), '0110');
  assert.equal(at('a.json', '// a'), '0');
  assert.equal(at('a.ts', '// a\n/* never closed\n'), '000');
});

test('a binary file, a file mode and an empty file are of no kind', (t) => {
  const { dir, put, r, git } = repo(t);
  const bad = () => { const out = check(r, 'main', 'HEAD').bad.join('\n'); git('reset', '-q', '--hard', 'main'); return out; };
  put({ 'icons/app.png': Buffer.from([0, 1, 2, 0]) }, 'style: an icon');
  assert.match(bad(), /no kind .*icons\/app\.png \(no text\)/);
  git('update-index', '--chmod=+x', 'a.rs'); git('commit', '-q', '-m', 'chore: a mode');
  assert.match(bad(), /no kind .*a\.rs \(its file mode\)/);
  put({ 'empty.rs': '' }, 'docs: nothing');
  assert.match(bad(), /no kind .*empty\.rs \(no line of it\)/);
  assert.ok(fs.existsSync(dir));
});

test('a name with an accent or a blank is read like any other', (t) => {
  const { put, r, git } = repo(t);
  put({ 'src/caf\u00e9 b.rs': 'fn y() {}\n' }, 'theirs');
  git('update-ref', 'refs/remotes/origin/cut/other', 'HEAD');
  git('reset', '-q', '--hard', 'main');
  put({ 'n.md': 'two\n', 'src/caf\u00e9 b.rs': 'fn x() {}\n' }, 'docs: a note');
  const c = check(r, 'main', 'HEAD');
  assert.deepEqual(c.paths.sort(), ['n.md', 'src/caf\u00e9 b.rs']);
  assert.match(c.bad.join('\n'), /product line in src\/caf\u00e9 b\.rs/);
  assert.match(c.look.join('\n'), /also changes src\/caf\u00e9 b\.rs/);
});

test('a merge of main alone passes; another line of work and a merge changed by hand do not', (t) => {
  const { put, r, git } = repo(t);
  const seen = () => { const c = check(r, 'main', 'HEAD'); return [c.bad.join('\n'), c.look.join('\n')]; };
  put({ 'n.md': 'ours\n' }, 'docs: ours');
  const ours = git('rev-parse', 'HEAD');
  git('checkout', '-q', 'main'); put({ 'm.rs': 'fn m() {}\n' }, 'main moves'); git('checkout', '-q', 'batch');
  git('merge', '-q', '--no-edit', 'main');
  assert.match(seen()[1], /takes main in/); assert.equal(seen()[0], '');
  assert.match(after(r, 'main', ours, 'HEAD').said.join('\n'), /takes main in/);
  put({ 'm.rs': 'fn m() { by_hand() }\n' }, 'x'); git('reset', '-q', '--soft', 'HEAD^'); git('commit', '-q', '--amend', '--no-edit');
  assert.match(seen()[0], /the merge .* is not the merge that git makes by itself \(never enters: 10\)/);
  assert.match(after(r, 'main', ours, 'HEAD').bad.join('\n'), /not the merge that git makes/);
  git('reset', '-q', '--hard', ours); git('checkout', '-q', '-b', 'side', 'main'); put({ 's.rs': 'fn s() {}\n' }, 'side'); git('checkout', '-q', 'batch');
  git('merge', '-q', '--no-edit', 'side');
  assert.match(seen()[0], /takes in [0-9a-f]{9}, which is not on main/);
});

test('an old test changed or skipped is a finding; a new one, an import and the test of a changed text are not', (t) => {
  const { put, r, git } = repo(t);
  const see = () => { const c = check(r, 'main', 'HEAD'); git('reset', '-q', '--hard', 'main'); return [c.bad.join('\n'), c.look.join('\n')]; };
  const declare = () => put({}, 'test: declared');
  declare(); put({ 'tests/t.rs': 'fn t() { other() }\n' }, 'test: changed');
  assert.match(see()[0], /changes or takes out lines of the old test file tests\/t\.rs \(never enters: 8\)/);
  declare(); put({ 'tests/t.rs': '#[ignore]\nfn t() {}\n' }, 'test: skipped');
  assert.match(see()[0], /skips or narrows a test in tests\/t\.rs/);
  declare(); put({ 'tests/new.rs': 'fn n() {}\n' }, 'test: new'); put({ 'tests/new.rs': 'fn n2() {}\n' }, 'test: new again');
  assert.deepEqual(see(), ['', '']);
  git('checkout', '-q', 'main'); put({ 'w.ts': 'say("old");\n', 'src/w.test.ts': 'import { a } from "x";\nexpect("old");\n' }, 'more'); git('checkout', '-q', '-B', 'batch');
  put({ 'w.ts': 'say("new");\n', 'src/w.test.ts': 'import { a } from "x";\nexpect("new");\n' }, 'fix: a text');
  const [bad, look] = see();
  assert.equal(bad, '');
  assert.match(look, /changes a text in the old test file src\/w\.test\.ts/);
  assert.match(look, /changes a text of the product/);
  assert.match(look, /holds Test and String of the app|holds String of the app .* and Test/);
  declare(); put({ 'src/w.test.ts': 'import { a, b } from "x";\nexpect("old");\nexpect(b);\n' }, 'test: one more');
  assert.deepEqual(see().map((x) => x.replace(/^\S+ /, '')), ['', 'changes an import of the old test file src/w.test.ts']);
});

test('a comment that a tool reads and a document that may set a rule are each a LOOK', (t) => {
  const { put, r } = repo(t);
  put({ 'a.rs': '// SPDX-License-Identifier: X\nfn a() {}\n' }, 'docs: a comment');
  put({ 'docs/03_UX.md': 'x\n' }, 'docs: words');
  assert.match(check(r, 'main', 'HEAD').look.join('\n'), /comment in a\.rs that a compiler, a linter or a test may read[\s\S]*docs\/03_UX\.md, a document that may set a rule/);
});

test('the body leaves out the names and addresses at a message\'s end, and a misspelt flag is refused', (t) => {
  const { dir, put, r, git } = repo(t);
  git('update-ref', 'refs/remotes/origin/main', 'main');
  put({}, 'test: declared: t_two\n\nIts mutation.\n\nSigned-off-by: Some Body <some@example.invalid>\nCo-Authored-By: X <x@example.invalid>');
  put({ 'n.md': 'two\n' }, 'docs: a note');
  const body = bodyOf(r, 'main', 'HEAD');
  assert.match(body, /Its mutation\.$/);
  assert.doesNotMatch(body, /@|Some Body/);
  const quiet = (...argv) => { const keep = [console.log, console.error]; console.log = console.error = () => {}; try { return main(argv, dir); } finally { [console.log, console.error] = keep; } };
  assert.equal(quiet('check', '--base', 'main'), 0);
  assert.equal(quiet('check'), 0);
  for (const argv of [['check', '--bas', 'main'], ['check', '--base'], ['after', '--base', 'main'], ['check', 'main'], ['check', '--reviewed', 'main'], []]) assert.equal(quiet(...argv), 2, argv.join(' '));
});

test('kinds and never-enter paths', () => {
  const f = (p, ...changed) => kindOf([{ p, changed, code: changed.filter((l) => !/^.\s*(\/\/|\*|$)/.test(l)), odd: null }]).kind;
  assert.equal(f('x.ts', '+  // a', '-   * b', '+'), 'Comment');
  assert.equal(f('x.rs', '+#[test]'), null);
  assert.equal(f('x.tsx', '-<p title="a">Old words</p>', '+<p title="b">New words</p>'), 'String of the app or text on the wire');
  assert.equal(f('x.ts', "-say('a', n)", "+say('b', n + 1)"), null);
  assert.equal(f('KNOWN-LIMITATIONS.md', '+x'), 'Limitation or walkthrough');
  assert.equal(f('data.json', '-"a": "x"', '+"a": "y"'), null);
  for (const p of ['docs/adr/x.md', 'CLAUDE.md', '.claude/agents/worker.md', 'Cargo.lock', 'frontends/shell/package.json', '.github/workflows/ci.yml', 'scripts/plan/x.mjs', 'renderer/bundle-viewer/a.ts', 'engine/tests/fixtures/a.csv', 'LICENSE', 'frontends/shell/src-tauri/tauri.conf.json', 'frontends/shell/src-tauri/capabilities/default.json', 'frontends/shell/e2e/checkDistClean.mjs', 'frontends/shell/scripts/x.mjs', 'frontends/shell/src-tauri/build.rs', '.gitattributes', 'docs/PREREGISTRATION-TEMPLATE.md']) assert.ok(neverEnters(p), p);
  for (const p of ['README.md', 'engine/README.md', 'kernel/src/lib.rs', 'docs/03_x.md']) assert.equal(neverEnters(p), null, p);
});
