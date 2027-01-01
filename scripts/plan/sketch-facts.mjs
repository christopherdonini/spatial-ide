#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
//
// scripts/plan/sketch-facts.mjs — what a throwaway sketch of a piece shows, for the author of its form.
//
//   node scripts/plan/sketch-facts.mjs <sketch.json> [--out <facts.md>]     run from any checkout
//
// The sketch is a rough change that works, committed on a detached HEAD in a linked worktree of its own.
// This script runs what a form otherwise predicts: each test at the sketch, each test with the product
// files as they are at the base, each test under each of its mutations, and the suites the change can
// touch. It reads the rest from the diff: files and sizes, texts that changed, where an old text or a
// changed name still stands, and new public names that no product code calls. The format of sketch.json is
// in .claude/skills/sketch-first/SKILL.md.
//
// It changes files of the sketch's worktree while it runs and puts every byte back. It refuses a main
// checkout, a branch, or a tree that is not clean, so it never touches work that counts. It never commits,
// publishes or fetches, and it measures no time: a figure of speed is predicted before any run, and this
// is a run.
//
// PROBLEM: something the form may not say as it stands. LOOK: a place for the author to read.
// Exit: 0 no problem, 1 problems, 2 refused. Node's standard library only.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export class Refusal extends Error {}
const refuse = (m) => { throw new Refusal(m); };
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const isTest = (p) => !/\.md$/.test(p) && /(^|\/)(tests?|e2e|fixtures)\/|\.test\.\w+$|_tests?\.rs$/.test(p);
const isSource = (p) => /\.(rs|ts|tsx|js|mjs|css)$/.test(p);
const firstLine = (s) => (String(s ?? '').replace(/\u001b\[[0-9;]*m/g, '').split('\n').map((l) => l.trim()).find(Boolean) ?? '').slice(0, 200);

/** Runs a command. `code` is null when it could not start or was stopped at the limit. */
function run(cmd, args, cwd, minutes) {
  const { NODE_TEST_CONTEXT: _, ...env } = process.env; // else a test runner started from a test would run nothing
  const r = spawnSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: minutes * 60000, env: { ...env, CI: '1', NO_COLOR: '1' } });
  return { code: r.error ? null : r.status, out: r.stdout ?? '', err: r.error ? `${r.error.code ?? r.error.message}` : r.stderr ?? '' };
}

/** What a failed Rust test says: its lines under its own heading, without the place and the hint on backtraces. */
function panic(out, name) {
  const own = (out.replace(/\r/g, '').match(new RegExp(`---- ${esc(name)} stdout ----\\n([\\s\\S]*?)(?:\\n\\n|$)`)) || [])[1] ?? '';
  return own.split('\n').map((l) => l.trim()).filter((l) => l && !/^thread '.*panicked at|^note: /.test(l)).join(' ').slice(0, 200);
}

/** Each kind runs a file, or its whole suite, and gives [{ name, ok, why }], or null when no test could run. */
export const KINDS = {
  vitest(cwd, { file, paths = [], name, minutes }) {
    const out = path.join(os.tmpdir(), `sketch-facts-${process.pid}-${crypto.randomUUID()}.json`);
    const only = file ? [path.relative(cwd, file).split(path.sep).join('/')] : paths;
    const r = run(process.execPath, [path.join(cwd, 'node_modules', 'vitest', 'vitest.mjs'), 'run', '--reporter=json', `--outputFile=${out}`, ...only, ...(name ? ['-t', esc(name)] : [])], cwd, minutes);
    let j;
    try { j = JSON.parse(fs.readFileSync(out, 'utf8')); } catch { return { tests: null, why: firstLine(r.err) || firstLine(r.out) || 'vitest wrote no report' }; } finally { fs.rmSync(out, { force: true }); }
    const broken = j.testResults.filter((f) => f.status === 'failed' && !f.assertionResults.some((a) => a.status === 'failed')).map((f) => ({ name: path.relative(cwd, f.name).split(path.sep).join('/'), why: firstLine(f.message) || 'it could not be loaded' }));
    if (broken.length === j.testResults.length) return { tests: null, why: broken[0]?.why ?? 'no test file was found' };
    return { broken, tests: j.testResults.flatMap((f) => f.assertionResults.filter((a) => a.status === 'passed' || a.status === 'failed').map((a) => ({ name: a.fullName, ok: a.status === 'passed', why: firstLine(a.failureMessages?.[0]) }))) };
  },
  node(cwd, { file, name, minutes }) {
    const r = run(process.execPath, ['--test', '--test-reporter=tap', ...(name ? ['--test-name-pattern', `^${esc(name)}$`] : []), ...(file ? [file] : [])], cwd, minutes);
    const tests = [...r.out.matchAll(/^(not )?ok \d+ - (.*?)( # (SKIP|TODO).*)?$/gm)].filter((m) => !m[3]).map((m) => ({ name: m[2], ok: !m[1], why: firstLine((r.out.slice(m.index).match(/error: (?:\|-\s*\n)?\s*'?(.+)/) || [])[1]) }));
    return tests.length && !(file && tests.every((x) => path.resolve(cwd, x.name) === path.resolve(file))) ? { tests } : { tests: null, why: firstLine(r.err) || firstLine((r.out.match(/error: (.+)/) || [])[1]) || 'no test ran' };
  },
  cargo(cwd, { args = [], name, minutes }) {
    const r = run('cargo', ['test', ...args, ...(name ? [name] : [])], cwd, minutes);
    const tests = [...r.out.matchAll(/^test (\S+)(?: - should panic)? \.\.\. (ok|FAILED)$/gm)].map((m) => ({ name: m[1], ok: m[2] === 'ok', why: panic(r.out, m[1]) }));
    if (!tests.length) return { tests: null, why: firstLine((r.err.match(/^error.*$/m) || [])[0]) || 'no test ran' };
    return { tests };
  },
};

/** One named test's state: green, red (it ran and failed), broken (nothing ran to a verdict) or absent. */
function state(result, name) {
  if (!result.tests) return { is: 'broken', why: result.why };
  const own = result.tests.filter((t) => t.name === name || t.name.endsWith(name) || t.name.includes(name));
  if (!own.length) return { is: 'absent', why: 'no test of this name ran' };
  const bad = own.find((t) => !t.ok);
  return bad ? { is: 'red', why: bad.why } : { is: 'green', why: '' };
}

const quoted = (l) => [...l.matchAll(/"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|`((?:\\.|[^`\\])*)`|>([^<>{}]+)</g)].map((m) => (m[1] ?? m[2] ?? m[3] ?? m[4]).trim()).filter((t) => t.split(/\s+/).length >= 3);
const COMMENT = /^\s*(\/\/|\/\*|\*|#(?!\[)|<!--|\{\/\*)/;

/** What the diff alone shows. `git(...)` reads the sketch's worktree. */
export function readDiff(git, base) {
  const files = git('diff', '--numstat', '--no-renames', base, 'HEAD').split('\n').filter(Boolean).map((l) => { const [a, d, p] = l.split('\t'); return { p, a: Number(a) || 0, d: Number(d) || 0, test: isTest(p) }; });
  const seen = { oldTexts: new Set(), newTexts: new Set(), names: new Set(), pub: new Map() };
  let p = null; let hunk = false;
  for (const l of git('diff', '--no-renames', '-U0', base, 'HEAD').split('\n')) {
    const m = l.match(/^diff --git a\/.+ b\/(.+)$/);
    if (m) { p = m[1]; hunk = false; continue; }
    if (l.startsWith('@@')) hunk = true;
    if (!hunk || isTest(p) || !isSource(p) || /\.css$/.test(p)) continue;
    if (/^[+-]/.test(l) && !COMMENT.test(l.slice(1))) {
      for (const t of quoted(l.slice(1))) (l[0] === '-' ? seen.oldTexts : seen.newTexts).add(t);
      const d = l.slice(1).match(/^\s*(export\s+)?(?:default\s+)?(pub(?:\([^)]*\))?\s+)?(?:async\s+|unsafe\s+|const\s+(?=fn))*(?:function\*?|const|let|class|interface|type|fn|struct|enum|trait|static)\s+([A-Za-z_]\w{3,})/);
      if (d) { if (l[0] === '-') seen.names.add(d[3]); if (l[0] === '+' && (d[1] || d[2])) seen.pub.set(d[3], p); }
    }
  }
  const grep = (...a) => { try { return git('grep', '-I', '-l', ...a).split('\n').filter(Boolean).map((x) => x.replace(/^HEAD:/, '')); } catch { return []; } };
  const live = (x) => !/^(state|site)\/|^governance\/(PLAN\.yaml|CUSTODIAN-QUEUE|forms\/)/.test(x);
  const stale = [...seen.oldTexts].filter((t) => !seen.newTexts.has(t)).map((t) => ({ t, at: grep('-F', '-e', t, 'HEAD').filter(live) })).filter((x) => x.at.length);
  const gone = [...seen.names].filter((n) => !seen.pub.has(n)).map((t) => ({ t, at: grep('-w', '-F', '-e', t, 'HEAD').filter((x) => live(x) && !files.some((f) => f.p === x)) })).filter((x) => x.at.length && x.at.length <= 25);
  const lonely = [...seen.pub].filter(([n, own]) => !grep('-w', '-F', '-e', n, 'HEAD', '--', '*.rs', '*.ts', '*.tsx', '*.mjs').some((x) => x !== own && !isTest(x)));
  const texts = [...seen.newTexts].filter((t) => !seen.oldTexts.has(t));
  return { files, texts, stale, gone, lonely };
}

/** Runs everything and gives { md, problems, looks }. `spec.dir` is the sketch's worktree. */
export function facts(spec, note = () => {}) {
  for (const k of ['node', 'dir', 'base', 'tests']) if (!spec[k]) refuse(`sketch.json needs "${k}"`);
  const dir = path.resolve(spec.dir); const minutes = spec.minutes ?? 15;
  const git = (...a) => execFileSync('git', a, { cwd: dir, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
  if (!fs.existsSync(path.join(dir, '.git'))) refuse(`${dir} is not the top of a worktree`);
  if (fs.statSync(path.join(dir, '.git')).isDirectory()) refuse(`${dir} is a main checkout; a sketch lives in a linked worktree of its own`);
  if (git('rev-parse', '--abbrev-ref', 'HEAD').trim() !== 'HEAD') refuse('the sketch is on a branch; it belongs on a detached HEAD, so that nothing can publish it');
  if (git('status', '--porcelain').trim()) refuse('the sketch has changes that are not committed in it');
  const base = git('rev-parse', spec.base).trim();
  try { git('merge-base', '--is-ancestor', base, 'HEAD'); } catch { refuse(`the base ${spec.base} is not below the sketch`); }
  const problems = []; const looks = [];
  const abs = (p) => path.join(dir, p);
  const d = readDiff(git, base);
  if (!d.files.length) refuse('the sketch changes nothing');

  const exec = (t) => { const r = spec.runners?.[t.runner] ?? { kind: t.runner, cwd: '.' }; if (!KINDS[r.kind]) refuse(`"${t.runner}" is no runner`); return KINDS[r.kind](abs(r.cwd ?? '.'), { args: r.args, paths: t.paths, file: t.file && abs(t.file), name: t.name, minutes }); };
  /** Writes other bytes into files, runs `act`, and puts the bytes back whatever happens. */
  const withFiles = (changes, act) => {
    const kept = [...changes.keys()].map((p) => [p, fs.existsSync(abs(p)) ? fs.readFileSync(abs(p)) : null]);
    const back = () => { for (const [p, b] of kept) if (b === null) fs.rmSync(abs(p), { force: true }); else fs.writeFileSync(abs(p), b); };
    const stop = () => { back(); process.exit(130); };
    process.once('SIGINT', stop); process.once('SIGTERM', stop);
    try {
      for (const [p, b] of changes) if (b === null) fs.rmSync(abs(p), { force: true }); else { fs.mkdirSync(path.dirname(abs(p)), { recursive: true }); fs.writeFileSync(abs(p), b); }
      return act();
    } finally {
      back(); process.off('SIGINT', stop); process.off('SIGTERM', stop);
      for (const [p, b] of kept) if (b && sha(fs.readFileSync(abs(p))) !== sha(b)) problems.push(`${p} was not put back as it was`);
    }
  };
  const product = new Map(d.files.filter((f) => !f.test && isSource(f.p)).map((f) => { let b = null; try { b = execFileSync('git', ['show', `${base}:${f.p}`], { cwd: dir, maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { /* new in the sketch */ } return [f.p, b]; }));

  for (const c of spec.setup ?? []) {
    note(`setup ${c.name}`);
    const r = run(c.cmd[0] === 'node' ? process.execPath : c.cmd[0], c.cmd.slice(1), abs(c.cwd ?? '.'), minutes);
    if (r.code !== 0) refuse(`setup ${c.name} ends with ${r.code ?? 'no result'}: ${firstLine(r.err) || firstLine(r.out)}`);
  }
  if (git('status', '--porcelain').trim()) refuse('the setup changes files of the sketch; let git ignore what it makes');

  const rows = [];
  for (const t of spec.tests) {
    for (const k of ['id', 'name', 'runner', 'holds']) if (!t[k]) refuse(`a test needs "${k}"`);
    note(`${t.id}: at the sketch`);
    const now = state(exec(t), t.name);
    if (now.is !== 'green') problems.push(`${t.id} is ${now.is} at the sketch: ${now.why}`);
    note(`${t.id}: with the product files of the base`);
    const inside = product.has(t.file);
    const before = inside ? { is: 'not shown', why: 'the test stands inside a product file' } : product.size ? withFiles(product, () => state(exec(t), t.name)) : { is: 'not run', why: 'no product file changes' };
    if (inside) looks.push(`${t.id} stands inside ${t.file}, so it cannot be tried on the base's files; the mutation that takes the change away has to show that it is needed`);
    if (before.is === 'green' && !t.pins) looks.push(`${t.id} is green at the base too: it does not show that the change is needed. If it holds what must stay, say so with "pins"`);
    const muts = [];
    for (const m of t.mutations ?? []) {
      for (const k of ['id', 'file', 'old', 'what']) if (!m[k]) refuse(`a mutation of ${t.id} needs "${k}"`);
      m.new ??= '';
      const src = fs.existsSync(abs(m.file)) ? fs.readFileSync(abs(m.file), 'utf8') : refuse(`${m.id}: ${m.file} does not exist`);
      const times = src.split(m.old).length - 1;
      if (times !== 1 || m.old === m.new) { problems.push(`${m.id} cannot be applied: its old text stands ${times} times in ${m.file}`); muts.push({ ...m, is: 'not applied', why: '' }); continue; }
      note(`${t.id}: under ${m.id}`);
      const s = now.is === 'green' ? withFiles(new Map([[m.file, src.replace(m.old, () => m.new)]]), () => state(exec(t), t.name)) : { is: 'not run', why: 'the test is not green at the sketch' };
      if (s.is === 'green') problems.push(`${t.id} stays green under ${m.id}: it does not hold what the row says`);
      if (s.is === 'broken' || s.is === 'absent') problems.push(`${m.id} breaks the run itself, so ${t.id} says nothing under it: ${s.why}`);
      muts.push({ ...m, ...s });
    }
    if (!muts.length) problems.push(`${t.id} has no mutation`);
    rows.push({ t, now, before, muts });
  }

  const suites = [];
  for (const s of spec.suites ?? []) {
    note(`suite ${s.name}`);
    const suite = { runner: s.runner, file: s.file, paths: s.paths };
    const r = exec(suite);
    const own = new Set(spec.tests.map((t) => t.name));
    const red = (r.tests ?? []).filter((x) => !x.ok && ![...own].some((n) => x.name.includes(n)));
    const lost = r.broken ?? [];
    let older = new Set();
    if (red.length || lost.length) { note(`suite ${s.name} at the base`); const b = withFiles(product, () => exec(suite)); older = new Set([...(b.tests ?? []).filter((x) => !x.ok), ...(b.broken ?? [])].map((x) => x.name)); }
    for (const x of lost) (older.has(x.name) ? looks : problems).push(`test file ${x.name} could not be loaded${older.has(x.name) ? ', at the base neither' : ''}: ${x.why}`);
    for (const x of red) if (older.has(x.name)) looks.push(`"${x.name}" is red at the base too`); else problems.push(`the change turns a standing test red: "${x.name}": ${x.why}`);
    if (!r.tests) problems.push(`suite ${s.name} did not run: ${r.why}`);
    suites.push({ s, n: r.tests?.length ?? 0, red: red.length });
  }
  const checks = (spec.checks ?? []).map((c) => { note(`check ${c.name}`); const r = run(c.cmd[0] === 'node' ? process.execPath : c.cmd[0], c.cmd.slice(1), abs(c.cwd ?? '.'), minutes); if (r.code !== 0) problems.push(`check ${c.name} ends with ${r.code ?? 'no result'}: ${firstLine(r.out) || firstLine(r.err)}`); return { c, code: r.code }; });
  if (git('status', '--porcelain').trim()) problems.push('the worktree is not as it was: read git status there');

  for (const x of d.stale) looks.push(`an old text still stands elsewhere: "${x.t.slice(0, 90)}" in ${x.at.slice(0, 6).join(', ')}`);
  for (const x of d.gone) looks.push(`the removed or changed declaration ${x.t} is named in ${x.at.length} other file(s): ${x.at.slice(0, 6).join(', ')}`);
  for (const [n, p] of d.lonely) looks.push(`no product code calls the new public name ${n} of ${p}`);
  const sum = (fs_) => fs_.reduce((n, f) => n + f.a + f.d, 0);
  const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const code = (s) => `\`${cell(s).replace(/`/g, "'").slice(0, 160)}\``;
  const md = [
    `# What the sketch of ${spec.node} shows`, '',
    `Written by scripts/plan/sketch-facts.mjs. Base ${base}. The sketch is ${d.files.length} files, diff sha256 ${sha(git('diff', '--no-renames', base, 'HEAD'))}. It is thrown away: these are facts of the sketch and not of the build. No time was measured.`, '',
    `## Tests (${rows.length})`, '', '| Test | File | What it holds | At the base | Mutation, and what it did |', '|---|---|---|---|---|',
    ...rows.map(({ t, before, muts }) => `| ${t.id} ${code(t.name)} | ${t.file ? code(t.file) : ''} | ${cell(t.holds)} | **${before.is}**${before.why ? `: ${code(before.why)}` : ''}${t.pins ? ', and stays' : ''} | ${muts.map((m) => `${m.id}, ${cell(m.what)}: **${m.is}**${m.why ? `, ${code(m.why)}` : ''}`).join('<br>') || 'NONE'} |`), '',
    ...(suites.length ? ['## Suites', '', ...suites.map(({ s, n, red }) => `- ${s.name}: ${n} tests, ${red} red`), ''] : []),
    ...(checks.length ? ['## Checks', '', ...checks.map(({ c, code: x }) => `- ${c.name}: exit ${x ?? 'none'}`), ''] : []),
    `## Files and size: ${sum(d.files)} lines, ${sum(d.files.filter((f) => !f.test))} of them outside tests`, '', '| File | Added | Removed |', '|---|---|---|', ...d.files.map((f) => `| \`${f.p}\` | ${f.a} | ${f.d} |`), '',
    `## New texts in product code (${d.texts.length})`, '', ...(d.texts.length ? d.texts.map((t) => `- ${code(t)}`) : ['None.']), '',
    '## The mutations, exactly', '', ...rows.flatMap(({ muts }) => muts).filter((m, i, all) => all.findIndex((x) => x.id === m.id) === i).flatMap((m) => [`${m.id}, in \`${m.file}\`:`, '', '````diff', ...m.old.split('\n').map((l) => `-${l}`), ...(m.new ? m.new.split('\n').map((l) => `+${l}`) : []), '````', '']),
    `## PROBLEMS: ${problems.length || 'none'}`, '', ...problems.map((p) => `- ${p}`), ...(problems.length ? [''] : []),
    `## To read: ${looks.length || 'nothing'}`, '', ...looks.map((p) => `- ${p}`), '',
  ].join('\n');
  // The sheet can be filed in public: no folder of this machine stands in it.
  const roots = [dir, fs.realpathSync(dir), os.homedir()].flatMap((x) => [x, x.split(path.sep).join('/'), x.replace(/\\/g, '\\\\')]);
  const clean = (x) => roots.reduce((y, root, i) => y.split(root).join(i < 6 ? '.' : '~'), x);
  return { md: clean(md), problems: problems.map(clean), looks: looks.map(clean), rows, files: d.files };
}

export function main(argv) {
  const at = argv.indexOf('--out');
  try {
    if (!argv[0] || argv[0].startsWith('--')) refuse('usage: sketch-facts.mjs <sketch.json> [--out <facts.md>]');
    const r = facts(JSON.parse(fs.readFileSync(argv[0], 'utf8')), (m) => process.stderr.write(`  ${m}\n`));
    if (at === -1) console.log(r.md); else { fs.writeFileSync(argv[at + 1], r.md); for (const p of r.problems) console.log(`PROBLEM  ${p}`); for (const l of r.looks) console.log(`LOOK     ${l}`); }
    console.log(`sketch-facts: ${r.problems.length} problem(s), ${r.looks.length} place(s) to read`);
    return r.problems.length ? 1 : 0;
  } catch (e) { console.error(`sketch-facts: refused: ${e.message.split('\n')[0]}`); return 2; }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv.slice(2));
