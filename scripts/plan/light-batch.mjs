#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
//
// scripts/plan/light-batch.mjs — the mechanical half of governance/forms/root/LIGHT-LANE-STANDING-FORM.md.
//
//   node scripts/plan/light-batch.mjs check [--base origin/main] [--head HEAD]   bounds, kinds, never-enter paths
//   node scripts/plan/light-batch.mjs body  [--base ...] [--head ...]            the list for the pull request's body
//   node scripts/plan/light-batch.mjs after --reviewed <commit> [--head HEAD]    what stands after the gated head
//
// The form is the rule; this reads a branch against it and changes nothing. It answers what a diff can
// show: how many items, lines and files, which kind each item looks like, whether a path never enters,
// whether an old test changed, whether a merge brings in main and nothing else, which other branches hold the
// same file, and whether after the reviewed head stand only reverts of whole items. A FINDING is a breach of
// the form. A LOOK is for the reader to settle. It cannot say whether a sentence is true, whether words equal
// their ruling, whether a commit holds one item or two of one kind, or whether a look hides something: those
// are the reviewer's.
//
// Exit: 0 clean, 1 findings, 2 it could not read. Node's standard library only.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const BOUNDS = { items: 8, lines: 300, files: 12, itemLines: 150, itemFiles: 8 };
const FORM = 'governance/forms/root/LIGHT-LANE-STANDING-FORM.md';

/** Paths that never enter, each with the number of its line in the form's "What never enters". */
const NEVER = [
  [/^docs\/adr\/|^docs\/01_|^docs\/08_/, '2, an ADR, docs/01 or a budget of docs/08'],
  [/^governance\/(AUTONOMY|AI_DEVELOPMENT|PRECEDENTS)\.md$|(^|\/)CLAUDE\.md$|^\.claude\/|^governance\/forms\/|^docs\/PREREGISTRATION-TEMPLATE\.md$/, '2, a standing rule, an agent or a form'],
  [/^docs\/09_|^SECURITY\.md$|(^|\/)(LICENSE|NOTICE|LICENSES)|^DEPENDENCY-LICENSES\.md$|(^|\/)capabilities\/|[Aa]llow-?[Ll]ist/, '3, security posture, a permission or a licence'],
  [/^governance\/RELEASE|RELEASE-NOTES/, '5, release text'],
  [/(^|\/)(Cargo\.(toml|lock)|package(-lock)?\.json|rust-toolchain(\.toml)?|tsconfig[\w.]*\.json|vite[\w.]*\.config\.\w+|vitest[\w.]*\.config\.\w+|tauri[\w.]*\.conf\.json|build\.rs|\.[\w-]+(rc|ignore|attributes|config)(\.\w+)?|[\w.-]+\.(toml|ya?ml)|(check|verify)[\w-]*\.(mjs|js|ts|ps1|sh))$|^\.(github|githooks|cargo)\/|(^|\/)scripts\/|^tools\/mods\/|(^|\/)fixtures\//, '7, a dependency, workflow, setting, hook, script or fixture'],
  [/^renderer\/bundle-viewer\//, '9, the published page'],
];
export const neverEnters = (p) => (NEVER.find(([re]) => re.test(p)) || [])[1] ?? null;
/** Documents that may set a rule: only words that set none enter, and a diff cannot tell. */
const MAY_RULE = /^docs\/(\d\d_|README)|^governance\/[^/]+\.md$|^CONTRIBUTING\.md$/;

const isTest = (p) => !/\.md$/.test(p) && /(^|\/)(tests?|e2e)\/|\.test\.\w+$|_tests?\.rs$/.test(p);
const isCapture = (p) => /^state\/.+\.(png|jpe?g|webp|gif)$/i.test(p);
/** Comments that a compiler, a linter or a test reads (kind 3 leaves them out). */
const READ_BY_TOOLS = /eslint|@ts-|@vitest|@vite|prettier|biome|istanbul|\bc8 |<reference|SPDX|clippy|rustfmt|sourceMappingURL|noqa/;
const SKIPS = /\b(it|test|describe|suite|t)\.(skip|only|todo|skipIf|runIf|fails)\b|\bskip:|#\[ignore/;
const IMPORT = /^(import\b|use |pub use |\} from |export .* from )/;

/** How the comments of a file are written, by the ending of its name. Any other file has none. */
const LANG = { rs: 'rust', ts: 'js', tsx: 'js', js: 'js', jsx: 'js', mjs: 'js', cjs: 'js', css: 'css', html: 'tags', svg: 'tags', xml: 'tags', yml: 'hash', yaml: 'hash', toml: 'hash', sh: 'hash', py: 'hash', ps1: 'hash' };
const langOf = (p) => LANG[(p.match(/\.(\w+)$/) || [])[1]?.toLowerCase()];

/**
 * For each line of a file, whether it holds nothing but a comment. A small reader of strings and comments:
 * no line counts as a comment by its look alone, since `*p = 1;` in Rust and `#root {}` in CSS are code.
 * A file that ends inside a comment or a text was read wrongly, and none of its lines counts as a comment.
 */
export function commentLines(text, p) {
  const lang = langOf(p);
  const lines = text.split(/\r?\n/);
  if (!lang) return lines.map(() => false);
  if (lang === 'hash') return lines.map((l) => /^\s*#/.test(l));
  const code = lines.map(() => false);
  const said = lines.map(() => false);
  const [open, close] = lang === 'tags' ? ['<!--', '-->'] : ['/*', '*/'];
  let state = 'code', depth = 0, end = '', before = ''; // `before`: the last sign of code, to tell a regex from a division
  const inTemplate = []; // the depth of braces at each `${`
  let braces = 0;
  for (const [n, l] of lines.entries()) {
    if (state === 'text') code[n] = true;
    for (let i = 0; i < l.length;) {
      const at = (s) => l.startsWith(s, i);
      if (state === 'comment') {
        said[n] = true;
        if (at(close)) { depth--; i += close.length; if (!depth) state = 'code'; } else if (lang === 'rust' && at(open)) { depth++; i += 2; } else i++;
        continue;
      }
      if (state === 'text') {
        code[n] = true;
        if (lang === 'js' && end === '`' && at('${')) { inTemplate.push(braces); braces = 0; state = 'code'; before = '{'; i += 2; } else if (l[i] === '\\' && !end.startsWith('"#') && end !== 'raw') i += 2;
        else if (at(end === 'raw' ? '"' : end)) { i += end === 'raw' ? 1 : end.length; state = 'code'; before = '"'; } else i++;
        continue;
      }
      if (/\s/.test(l[i])) { i++; continue; }
      if (at(open)) { state = 'comment'; depth = 1; said[n] = true; i += open.length; continue; }
      if ((lang === 'rust' || lang === 'js') && at('//')) { said[n] = true; break; }
      // The braces around a comment in JSX are part of the comment.
      if (lang === 'js' && at('{/*') && /^\{\/\*(?:(?!\*\/).)*(\*\/\s*\}\s*)?$/.test(l.slice(i))) { i++; continue; }
      if (lang === 'js' && l[i] === '}' && said[n] && !code[n] && l.slice(i).trim() === '}' && /\*\/\s*\}\s*$/.test(l)) break;
      code[n] = true;
      if (lang === 'tags') { i++; continue; }
      const raw = lang === 'rust' && l.slice(i).match(/^b?c?r(#*)"/);
      if (raw && !/\w/.test(l[i - 1] ?? '')) { state = 'text'; end = raw[1] ? `"${raw[1]}` : 'raw'; i += raw[0].length; continue; }
      if (lang === 'rust' && l[i] === "'") { const c = l.slice(i).match(/^'(\\(u\{[^}]*\}|x..|.)|[^\\'])'/u); i += c ? c[0].length : 1; continue; }
      if (l[i] === '"' || (l[i] === "'" && lang !== 'rust') || (l[i] === '`' && lang === 'js')) { state = 'text'; end = l[i]; i++; continue; }
      if (lang === 'js' && l[i] === '/' && (/[(,=:[!&|?{};+\-*%~^<>]/.test(before) || before === '' || /\b(return|typeof|case|in|of|do|else|void|delete|throw|new)\s*$/.test(l.slice(0, i)))) {
        const re = l.slice(i).match(/^\/(?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\[])+\/\w*/);
        if (re) { i += re[0].length; before = '"'; continue; }
      }
      if (lang === 'js' && l[i] === '{') braces++;
      if (lang === 'js' && l[i] === '}') { if (braces) braces--; else if (inTemplate.length) { braces = inTemplate.pop(); state = 'text'; end = '`'; i++; continue; } }
      before = l[i];
      i++;
    }
    // Outside Rust only a template goes on over a line's end, or a text whose line ends in a backslash.
    if (state === 'text' && lang !== 'rust' && end !== '`' && !l.endsWith('\\')) state = 'code';
  }
  if (state !== 'code') return lines.map(() => false);
  return lines.map((_, n) => said[n] && !code[n]);
}

const blankTexts = (l) => l.replace(/"(\\.|[^"\\])*"|'(\\.|[^'\\])*'|`(\\.|[^`\\])*`/g, '""').replace(/>[^<>{}]+</g, '><').trim();
/** True when the removed and the added lines of code are the same but for what stands in quotes or between tags. */
const onlyTexts = (code) => {
  const side = (s) => code.filter((l) => l[0] === s).map((l) => blankTexts(l.slice(1))).filter(Boolean).sort().join('\n');
  return side('-') === side('+');
};

/**
 * The kind an item looks like from its own diff: { kind, why, kinds }. `kind` is null when no kind fits. Of each
 * file: `changed`, its lines with their sign; `code`, those that hold more than a comment; `odd`, what is no text.
 */
export function kindOf(files) {
  const kinds = new Set();
  for (const f of files.filter((x) => !isCapture(x.p))) {
    if (f.odd) kinds.add(`product line in ${f.p} (${f.odd})`);
    else if (/^KNOWN-LIMITATIONS\.md$|WALKTHROUGH/.test(f.p)) kinds.add('Limitation or walkthrough');
    else if (/\.md$/.test(f.p)) kinds.add('Document');
    else if (!f.code.length) kinds.add('Comment');
    else if (isTest(f.p)) kinds.add('Test');
    else if (/\.css$/.test(f.p)) kinds.add('Look');
    else if (/\.(rs|[jt]sx?|mjs|html)$/.test(f.p) && onlyTexts(f.code)) kinds.add('String of the app or text on the wire');
    else kinds.add(`product line in ${f.p}`);
  }
  const product = [...kinds].filter((k) => k.startsWith('product line'));
  if (product.length) return { kind: null, kinds, why: `${product.join('; ')}: only a ruled text or a look may change one` };
  for (const k of ['String of the app or text on the wire', 'Look', 'Test', 'Limitation or walkthrough', 'Comment', 'Document']) if (kinds.has(k)) return { kind: k, kinds, why: [...kinds].join(' + ') };
  return { kind: null, kinds, why: 'it changes nothing' };
}

export function reader(cwd) {
  const git = (...a) => execFileSync('git', ['-c', 'core.quotePath=false', ...a], { cwd, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
  const patchId = (diff) => (diff.trim() ? execFileSync('git', ['patch-id', '--stable'], { cwd, input: diff, encoding: 'utf8' }).split(' ')[0] : null);
  return { cwd, git, patchId, list: (...a) => git(...a).split('\n').filter(Boolean) };
}

/** One commit's files, each with its changed lines, those of them that are code, and what is no text at all. */
function filesOf(r, sha) {
  const files = [];
  const raw = r.git('show', '--format=', '--no-renames', '--raw', '-z', sha).split('\0');
  for (let i = 0; i + 1 < raw.length; i += 2) {
    const [oldMode, newMode, , , how] = raw[i].trim().slice(1).split(' ');
    files.push({ p: raw[i + 1], changed: [], code: [], odd: how === 'M' && oldMode !== newMode ? 'its file mode' : [oldMode, newMode].some((m) => /^1[26]/.test(m)) ? 'a link or a module' : null });
  }
  const read = (rev, p) => { if (!langOf(p)) return []; try { return commentLines(r.git('show', `${rev}:${p}`), p); } catch { return []; } };
  let at = -1, f, inHunk = false, line = {}, only = {};
  for (const l of r.git('show', '--format=', '--no-renames', '--no-ext-diff', '-U0', sha).split('\n')) {
    const h = l.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)/);
    if (l.startsWith('diff --git ')) { f = files[++at]; inHunk = false; only = {}; } else if (h) { inHunk = true; line = { '-': Number(h[1]), '+': Number(h[2]) }; } else if (!inHunk && /^Binary files /.test(l)) f.odd = 'no text';
    else if (inHunk && /^[+-]/.test(l)) {
      const side = l[0];
      only[side] ??= read(side === '-' ? `${sha}^` : sha, f.p);
      f.changed.push(l);
      if (l.slice(1).trim() && !only[side][line[side] - 1]) f.code.push(l);
      line[side]++;
    }
  }
  if (at + 1 !== files.length) throw new Error(`the diff of ${sha.slice(0, 9)} could not be read whole`);
  for (const x of files) if (!x.odd && !x.changed.length) x.odd = 'no line of it';
  return files;
}

/** What a merge brings in: null when it is main and the merge is git's own, else what is wrong with it. */
function mergeFault(r, base, sha, parents) {
  if (parents.length > 2) return 'joins more than two lines of work';
  try { r.git('merge-base', '--is-ancestor', parents[1], base); } catch { return `takes in ${parents[1].slice(0, 9)}, which is not on ${base}`; }
  try { return r.git('merge-tree', '--write-tree', ...parents).split('\n')[0] === r.git('rev-parse', `${sha}^{tree}`).trim() ? null : 'is not the merge that git makes by itself'; } catch (e) { return e.status === 1 ? 'holds a conflict solved by hand' : 'could not be made again to compare it (git 2.38 or later is needed)'; }
}

/** The branch read as a batch: its declaration, items, reverts and merges, oldest first. */
export function readBatch(r, base, head) {
  const from = r.git('merge-base', base, head).trim();
  const batch = { from, head: r.git('rev-parse', head).trim(), declared: null, items: [], reverts: [], merges: [] };
  for (const line of r.list('log', '--reverse', '--first-parent', '--format=%H%x09%P%x09%s', `${from}..${head}`)) {
    const [sha, parents, ...s] = line.split('\t');
    const c = { sha, subject: s.join('\t') };
    if (parents.includes(' ')) { batch.merges.push({ ...c, fault: mergeFault(r, base, sha, parents.split(' ')) }); continue; }
    c.files = filesOf(r, sha);
    if (!c.files.length) { if (!batch.items.length && !batch.declared) batch.declared = { ...c, message: r.git('log', '-1', '--format=%B', sha) }; continue; }
    const names = (x) => x.files.map((f) => f.p).join('\0');
    const like = batch.items.filter((i) => !i.out && names(i) === names(c));
    const undo = like.length ? r.patchId(r.git('diff', '--no-renames', sha, `${sha}^`)) : null;
    const of = undo && like.find((i) => r.patchId(r.git('diff', '--no-renames', `${i.sha}^`, i.sha)) === undo);
    if (of) { of.out = sha; c.of = of; batch.reverts.push(c); continue; }
    c.lines = c.files.filter((f) => !isCapture(f.p)).reduce((n, f) => n + f.changed.length, 0);
    Object.assign(c, kindOf(c.files));
    batch.items.push(c);
  }
  return batch;
}

/** Other branches, here and at origin, that neither the base nor this head holds and that change one of `paths`. */
export function othersOn(r, base, head, paths) {
  const found = new Map();
  const mine = new Set(r.list('rev-list', `${base}..${head}`));
  for (const line of r.list('for-each-ref', '--sort=-committerdate', '--format=%(refname:short)%09%(objectname)%09%(committerdate:short)', '--no-merged', base, 'refs/remotes/origin', 'refs/heads')) {
    const [name, sha, date] = line.split('\t');
    if (name === 'origin' || name.endsWith('/HEAD') || mine.has(sha) || found.has(sha)) continue;
    let theirs;
    try { theirs = new Set(r.list('diff', '--name-only', '--no-renames', `${base}...${sha}`)); } catch { continue; }
    found.set(sha, { name, date, both: paths.filter((p) => theirs.has(p)) });
  }
  return [...found.values()].filter((o) => o.both.length);
}

/** When this clone last asked origin, or null. */
function lastFetch(r) {
  const times = ['--git-dir', '--git-common-dir'].map((d) => { try { return fs.statSync(path.join(path.resolve(r.cwd, r.git('rev-parse', d).trim()), 'FETCH_HEAD')).mtimeMs; } catch { return 0; } });
  return Math.max(...times) ? new Date(Math.max(...times)).toISOString().slice(0, 16) : null;
}

/** What an item does to a test file that stood before the batch: a breach, a place to look, or nothing. */
function oldTests(r, from, i) {
  const out = { bad: [], look: [] };
  for (const f of i.files.filter((x) => isTest(x.p))) {
    if (f.code.some((l) => l[0] === '+' && SKIPS.test(l))) out.bad.push(`skips or narrows a test in ${f.p} (never enters: 8)`);
    try { r.git('cat-file', '-e', `${from}:${f.p}`); } catch { continue; }
    const gone = f.code.filter((l) => l[0] === '-').map((l) => l.slice(1).trim());
    if (!gone.length) continue;
    if (i.kinds.has('String of the app or text on the wire') && onlyTexts(f.code)) out.look.push(`changes a text in the old test file ${f.p}: it must be the test of that very text`);
    else if (gone.every((l) => IMPORT.test(l))) out.look.push(`changes an import of the old test file ${f.p}`);
    else out.bad.push(`changes or takes out lines of the old test file ${f.p} (never enters: 8)`);
  }
  return out;
}

export function check(r, base, head) {
  const b = readBatch(r, base, head);
  const bad = [];
  const short = (c) => c.sha.slice(0, 9);
  const kept = b.items.filter((i) => !i.out);
  const paths = [...new Set(kept.flatMap((i) => i.files.map((f) => f.p)))].filter((p) => !isCapture(p));
  const lines = kept.reduce((n, i) => n + i.lines, 0);
  if (kept.length > BOUNDS.items) bad.push(`${kept.length} items, at most ${BOUNDS.items}`);
  if (lines > BOUNDS.lines) bad.push(`${lines} lines, at most ${BOUNDS.lines}`);
  if (paths.length > BOUNDS.files) bad.push(`${paths.length} files, at most ${BOUNDS.files}`);
  for (const i of kept) {
    if (i.lines > BOUNDS.itemLines) bad.push(`${short(i)} has ${i.lines} lines, one item at most ${BOUNDS.itemLines}`);
    const own = i.files.filter((f) => !isCapture(f.p)).length;
    if (own > BOUNDS.itemFiles) bad.push(`${short(i)} has ${own} files, one item at most ${BOUNDS.itemFiles}`);
    if (!i.kind) bad.push(`${short(i)} is of no kind a diff can show: ${i.why}`);
    for (const f of i.files) { const n = neverEnters(f.p); if (n) bad.push(`${short(i)} changes ${f.p}, which never enters (${n})`); }
  }
  if (kept.some((i) => i.kind === 'Look') && !kept.every((i) => i.kind === 'Look')) bad.push('a look item stands beside other kinds; looks travel in a batch of their own');
  if (kept.some((i) => i.kind === 'Test') && !b.declared) bad.push('it holds a test and has no empty first commit that declares it');
  const look = othersOn(r, base, head, paths).map((o) => `${o.name} (${o.date}) also changes ${o.both.join(', ')}: is that piece in work or waiting for its merge?`);
  for (const m of b.merges) if (m.fault) bad.push(`the merge ${short(m)} ${m.fault} (never enters: 10)`); else look.push(`${short(m)} takes main in: what is read again is the standing rules' to say`);
  for (const i of kept) {
    const t = oldTests(r, b.from, i);
    bad.push(...t.bad.map((x) => `${short(i)} ${x}`));
    look.push(...t.look.map((x) => `${short(i)} ${x}`));
    if (i.kind?.startsWith('String')) look.push(`${short(i)} changes a text of the product: its words, its place and its values must be as ruled, and a search for the old text goes with it`);
    if (i.kind && i.kinds.size > 1) look.push(`${short(i)} holds ${[...i.kinds].join(' and ')}: one item, or two in one commit?`);
    for (const f of i.files) {
      if (MAY_RULE.test(f.p) && !neverEnters(f.p)) look.push(`${short(i)} changes ${f.p}, a document that may set a rule: only words that set none enter`);
      if (!/\.md$/.test(f.p) && f.changed.some((l) => !f.code.includes(l) && (READ_BY_TOOLS.test(l) || (/\.rs$/.test(f.p) && /^.\s*\/\/[/!].*```/.test(l))))) look.push(`${short(i)} changes a comment in ${f.p} that a compiler, a linter or a test may read`);
    }
  }
  return { b, kept, paths, lines, bad, look };
}

/** What stands after the reviewed head: only reverts of whole items, or main taken in. */
export function after(r, base, reviewed, head) {
  const b = readBatch(r, base, head);
  const late = new Set(r.list('log', '--first-parent', '--format=%H', `${reviewed}..${head}`));
  const bad = [];
  if (r.git('merge-base', reviewed, head).trim() !== r.git('rev-parse', reviewed).trim()) bad.push('the reviewed commit is not in this head');
  for (const i of b.items) if (late.has(i.sha)) bad.push(`${i.sha.slice(0, 9)} "${i.subject}" was added after the review and is no revert of an item`);
  const said = b.reverts.filter((x) => late.has(x.sha)).map((x) => `${x.sha.slice(0, 9)} takes out ${x.of.sha.slice(0, 9)} "${x.of.subject}" whole`);
  for (const m of b.merges.filter((x) => late.has(x.sha))) (m.fault ? bad : said).push(`${m.sha.slice(0, 9)} ${m.fault ?? 'takes main in; the new head is read as the standing rules have it'}`);
  return { said, bad, out: b.reverts.filter((x) => late.has(x.sha)).length };
}

export function bodyOf(r, base, head) {
  const { b, kept, lines, paths } = check(r, base, head);
  const row = (i, n) => `| ${n + 1} | ${i.kind ?? 'NAME ITS KIND'} | ${i.files.map((f) => `\`${f.p}\``).join('<br>')} | ${i.sha.slice(0, 9)} | ${i.subject.replace(/\|/g, '\\|')} | RULING OR PLAN LINE | ${i.out ? `OUT, reverted by ${i.out.slice(0, 9)}` : 'IN or OUT'} |`;
  return [
    `A batch of the light lane, under \`${FORM}\`. ${kept.length} items, ${lines} lines, ${paths.length} files.`, '',
    '| Item | Kind | Files | Commit | What it is | Its words | The reviewer |', '|---|---|---|---|---|---|---|', ...b.items.map(row), '',
    ...(b.declared ? ['The tests, declared before the change:', '', b.declared.message.split('\n').filter((l) => !/^[a-z][\w-]*-by: .*@/i.test(l)).join('\n').trim()] : []),
  ].join('\n');
}

const FLAGS = { check: ['base', 'head'], body: ['base', 'head'], after: ['base', 'head', 'reviewed'] };

export function main(argv, cwd = process.cwd()) {
  const [verb, ...rest] = argv;
  const given = {};
  for (let i = 0; i < rest.length; i += 2) given[rest[i].replace(/^--/, '')] = rest[i + 1];
  const wrong = !FLAGS[verb] || rest.some((a, i) => (i % 2 ? a.startsWith('--') : !a.startsWith('--') || !FLAGS[verb].includes(a.slice(2)))) || rest.length % 2 || (verb === 'after' && !given.reviewed);
  if (wrong) { console.error('usage: light-batch.mjs check | body | after --reviewed <commit>, each with [--base origin/main] [--head HEAD]'); return 2; }
  const { base = 'origin/main', head = 'HEAD' } = given;
  try {
    const r = reader(cwd);
    if (verb === 'body') { console.log(bodyOf(r, base, head)); return 0; }
    if (verb === 'after') {
      const a = after(r, base, given.reviewed, head);
      for (const s of a.said) console.log(s);
      for (const s of a.bad) console.log(`NOT CLEAN  ${s}`);
      console.log(a.bad.length ? 'light-batch: the head is not the reviewed head less whole items' : `light-batch: the reviewed head less whole items; taken_out ${a.out}`);
      return a.bad.length ? 1 : 0;
    }
    const { b, kept, lines, paths, bad, look } = check(r, base, head);
    console.log(`base ${b.from.slice(0, 9)}, head ${b.head.slice(0, 9)}: ${kept.length} items, ${lines} lines, ${paths.length} files${b.reverts.length ? `, ${b.reverts.length} taken out` : ''}`);
    for (const [n, i] of b.items.entries()) console.log(`${n + 1}. ${i.sha.slice(0, 9)} ${i.kind ?? '?'} ${i.lines} lines, ${i.files.length} file(s)${i.out ? ', OUT' : ''}: ${i.subject}`);
    console.log(`note     other branches are read here and as origin stood at the last fetch (${lastFetch(r) ?? 'never'}Z)`);
    for (const x of look) console.log(`LOOK     ${x}`);
    for (const x of bad) console.log(`FINDING  ${x}`);
    console.log(bad.length ? `light-batch: ${bad.length} finding(s)` : 'light-batch: clean');
    return bad.length ? 1 : 0;
  } catch (e) { console.error(`light-batch: ${e.message.split('\n')[0]}`); return 2; }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv.slice(2));
