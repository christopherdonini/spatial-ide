#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// scripts/plan/verify-cites.mjs — AUTONOMY.md Appendix A3 (the human, 2026-09-14): "every path:line
// reference in docs and comments resolved against the tree in CI ... run as pre-gate self-checks so
// gates fail only on semantics."
//
// WHAT THIS SCRIPT DOES: it scans a set of tracked text files for `path:line` and `path:line-line`
// references (e.g. `engine/src/pool.rs:99`, `WorkingCanvas.tsx:805`, `foo.ts:158-167`) and resolves
// EACH against the working tree: the referenced file must exist AND the cited line (or, for a range,
// both endpoints) must be within that file, as the bound below defines it. Every reference that does NOT resolve is
// printed with the citing `file:line` and the bad target; the process exits 1 if any reference is
// unresolved, 0 if all resolve. A cite starting or ending at line 0 never resolves; where its reason
// would say a line exceeds a file, it names line 0 instead (lines count from 1). A range whose end is below
// its start, neither end at line 0, never resolves, in the tree or at a pin: once a tracked file matches its
// path, and wherever its pin is read (before the pinned commit is looked up), its reason says the range runs
// backwards (the move map's check below still comes first). A range with a line 0 in it keeps the line-0
// reason. Here and below, a file's
// line count is its true count (a final newline ends the last line and starts no new one, and an empty file
// has 0 lines); a line is within a file (and does not exceed it) when it is no higher than that count, in the
// tree and at a pin, and every reason that prints a line count prints it. LEGACY BOUND (node
// verify-cites-past-end-bound): a cite that scripts/plan/verify-cites-legacy-bound.json lists by its citing
// file and its token as written is also within a file when its line is no higher than the number of pieces
// the file's text splits into at newlines, one more than the line count for a file that ends in a newline or
// is empty, in the tree and at its pin. The list holds cites inside filed records, which are not edited. The
// scan fails when the list, at a commit on HEAD's first-parent history that changes it, holds an entry its
// first parent's list does not (an absent list holds none), the oldest such commit excepted, and it fails in
// a shallow clone, where that history cannot be read.
// SHORTENED TARGET (node verify-cites-shortened-target-list; the ruling is state/directives/2026-11-22-advisor-ruling-adv-2026-11-22-10-the-cancel-builds-stop-a-scripts-node-reads-listed-cites-at-a-commit-the-two-code-gates-now.md, item 2): an
// unpinned cite that does not resolve in the tree and that scripts/plan/verify-cites-shortened-target.json lists by
// {path, cite, commit} is read at the entry's commit by the pin's own check (the commit must be an ancestor of HEAD),
// and fails by name with a reason naming the list and the commit. An entry applies only if its path is under state/ or
// governance/forms/ and its commit is 40 hex digits; any other entry, one whose cite resolves in the tree, and one that
// matches no unpinned cite in its path fail by name under their own FAIL line (targetErrors). An entry's commit is the commit that filed the citing line, where the cite holds there; where it does not, it is the newest commit on HEAD's first-parent history at which the cite holds, the first parent of the first-parent commit that shortened the cited file below the cited line (the form's rule).
// PINNED FALLBACK: a cite
// that does not resolve in the tree but is directly followed by `@ <commit>` (7-40 hex digits) is read
// at that commit instead: the commit must exist, a path must be a file there, and the line must be
// within it. The paths tried, in order, are the files the tree resolves the path to (the exact set if
// any, else the suffix set), then the path as written; the cite passes at the first holding the line.
// MOVE MAP (governance piece F's form, section 2.3; movedMap.mjs): where governance/MOVED.tsv exists, an UNPINNED
// cite whose path names a moved file resolves to the new path, read at HEAD, before the exact and suffix tiers, in
// the tier the path as written has; a moved citing file reads its relative cites from its pre-move folder; and a
// mapped cite on a line written after the move (git blame) fails by name. A pinned cite's own path takes none of this (no map,
// no post-move check); a pinned cite in a moved citing file takes the candidates of its path from the folder the file had
// before its first move and from its folder now, for the tree resolution and for the pin's path list alike.
//
// DEFAULT FILE SET (override with `--files <glob>`):
//   - every tracked `*.md`               — the WHOLE file is scanned (prose citations count).
//   - every tracked `*.rs *.ts *.tsx *.mjs *.js`  — only text inside a COMMENT is scanned (a
//     `/* */` block or a `//` run), never a string literal or live code, so `foo.ts:158` written as
//     an actual object key or slice in code is not mistaken for a citation.
//
// THE RECOGNIZER (documented here, TESTED in verify-cites.test.mjs against tricky inputs):
//   A reference is a token matching  <path>:<digits>[-<digits>]  where <path> is "path-shaped":
//   it either contains a `/` OR ends in a known source/text extension (see KNOWN_EXTS). This is what
//   separates a real citation from the false positives the human named:
//     - a URL  `http://host:3000` / `https://h/x.rs:12`  — rejected: the path start is preceded by
//       `://` (a scheme), or the token begins `www.`.
//     - a time `12:30`            — rejected: `12` is neither `/`-bearing nor a known extension.
//     - a prose range `sections 3:5`, `line 4:6` — rejected for the same reason.
//     - a Windows drive `C:\dev`  — rejected: the `:` is not followed by a digit.
//   The `:` must be IMMEDIATELY followed by the first digit (no space), matching how every citation
//   in this tree is actually written; `pool.rs: 99` with a space is deliberately not recognized.
//
// TWO TIERS, so the GATE fails only on unambiguous in-tree defects and never on the tree's other,
// legitimate citation conventions (documented, TESTED):
//   - ROOTED (gated, exit 1): the path contains a `/` and its first segment is a real top-level
//     directory of this repo (`engine/`, `kernel/`, `frontends/`, `docs/`, `scripts/`, ...). Such a
//     path names ONE exact tracked file; it is a defect if it does not resolve, or if the cited line
//     exceeds that file's length. This is the class the human's directive is about — a stale cite to
//     `engine/src/pool.rs:99` after pool.rs shrank.
//   - LOOSE (advisory, printed but NOT gated unless `--strict`): a bare basename (`pool.rs:64`) or a
//     partial path (`src/main.ts:307`) or a first segment that is not a repo dir (a vendored crate,
//     `tauri-2.11.5/src/...`, `deck.gl/...`). These are resolved best-effort by suffix-matching the
//     tree; when such a guess lands on a real file whose length is SHORTER than the cited line, that
//     is printed as advice, but it does not fail the gate — the basename is ambiguous (our tree and a
//     vendored crate can both hold a `state.rs`), so failing on the guess would be a false positive.
//     A loose path that matches NOTHING in the tree is silently skipped (an external reference).
//   - An UNPINNED rooted cite into `state/CUT-STATE.md`, and an unpinned cite of the root file named
//     DECISIONS-PENDING.md, is advisory wherever it sits (both rotate, which moves their lines); a
//     pinned one stays gated at its pin.
//   - Excluded entirely: the repo's documented "cite docs by number" convention `docs/NN:section`
//     (CLAUDE.md) — `docs/02:91` is doc 02 section 91, not file `docs/02` line 91.
//
// WHAT THIS DOES NOT CATCH (disclosed): a cited line that moved but stayed in range (this checks
// existence and bounds, not that line N still says what the citation implies; at a shortened-target entry the scan checks that the cite holds at the entry's commit and that the commit is on HEAD's history, not that it is the commit the rule above names; the shortened-target list has no history check; an entry for a cite in an archived folder is accepted though that cite is advisory anyway; one entry covers every occurrence of its token in its citing file; a second entry for the same file and token replaces the first, unreported; and, under --files, an entry whose citing file is not among the files scanned (the glob excludes it, or it is not tracked) is not checked for a match); a citation with the
// right line count but the wrong file among same-basename siblings; a listed cite (the legacy bound above) to the line just past the end of a file that ends in a newline,
// or to line 1 of an empty file; a legacy-bound list entry no longer needed is not reported; a change to the legacy-bound list is
// checked against its history only once committed; and that history is read along first parents, so a commit
// reached only through a merge's second parent is checked as part of the merge, not alone; and, by the
// tiering above, a
// stale LOOSE reference (it is surfaced as advice, never gated). Of the pin: one after a closing
// backtick or after two spaces is not read; one on a cite that resolves in the tree is not checked; a
// hex word right after `@` is read as a pin; a pin is read only at the files the tree now resolves the
// path to, then at the path as written (the pin's own file list is never searched), so a file gone from
// the tree is read only if it is the path as written, and the cite can pass at another file the tree
// now matches (for a moved citing file, from its pre-move folder and from its folder now); a loose cite matching nothing is not
// read at its pin. Node's standard library only.
//
// RELATIONSHIP to frontends/shell/e2e/citationIntegrity.test.mjs (the human's item 2, "extend the
// citation-integrity scan to all files"): that e2e check is a DIFFERENT defect class — it proves a
// quoted SENTENCE attributed to a document verbatim appears in it (fabricated-quote detection), and
// its target resolution defaults to the shell's own RESIDENCY-PREREGISTRATION.md section numbering,
// so it is deliberately shell-scoped and is left intact here, not weakened or generalized (its
// RESIDENCY default would mis-resolve across the whole tree). verify-cites.mjs is the GENERAL,
// whole-tree half of "citation integrity": that a `path:line` reference points at a real place.
// The two are complementary; neither subsumes the other.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadMovedMap, resolveMoved, originPath, currentPath, postMoveChecker } from './movedMap.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(here, '..', '..');

export const KNOWN_EXTS = new Set([
  'rs', 'ts', 'tsx', 'js', 'jsx', 'mjs', 'cjs', 'md', 'json', 'jsonc',
  'yaml', 'yml', 'toml', 'css', 'scss', 'html', 'htm', 'sh', 'py', 'sql',
]);

// Extensions whose files are scanned COMMENTS-ONLY (source code); everything else in the set is
// scanned whole (markdown/config/text).
export const CODE_EXTS = new Set(['rs', 'ts', 'tsx', 'js', 'jsx', 'mjs', 'cjs']);

const ARCHIVED_PREFIXES = ['state/drafts/', 'state/consults/gates/'];

// The two rotating ledgers: an unpinned line cite into either that does not resolve is advisory, from any citing folder.
const ROTATING_LEDGERS = new Set(['state/CUT-STATE.md', 'DECISIONS-PENDING.md', 'governance/DECISIONS-PENDING.md']);
// ROTATING_LEDGERS compares the path after the move map: a ledger cited by its old or its new path is the same ledger.
const isRotatingLedger = (map, written) => [...ROTATING_LEDGERS].some((l) => currentPath(map, l) === currentPath(map, written));

// path:line[-line]. The path token starts with an identifier char (never `/` or `:`) so a match can
// never begin inside a `://` scheme; it may contain `/ . _ + -` thereafter. The `:` is immediately
// followed by the first digit.
const TOKEN_RE = /([A-Za-z0-9_][A-Za-z0-9_./+-]*):(\d+)(?:-(\d+))?/g;

// A `/* ... */` block, or a run of consecutive `//` lines — same shape citationIntegrity.test.mjs
// uses. Over-inclusive (a `//` inside a string literal reads as a comment) which only ever scans a
// LITTLE extra, never less; a citation is a citation wherever it sits.
const COMMENT_BLOCK_RE = /\/\*[\s\S]*?\*\/|(?:^[ \t]*\/\/[^\n]*\n?)+/gm;

function extOf(p) {
  const m = /\.([A-Za-z0-9]+)$/.exec(p);
  return m ? m[1].toLowerCase() : null;
}

export function isPathShaped(p) {
  if (p.includes('/')) return true;
  const ext = extOf(p);
  return ext !== null && KNOWN_EXTS.has(ext);
}

function commentRanges(text) {
  const ranges = [];
  let m;
  COMMENT_BLOCK_RE.lastIndex = 0;
  while ((m = COMMENT_BLOCK_RE.exec(text))) {
    ranges.push([m.index, m.index + m[0].length]);
  }
  return ranges;
}

function inRanges(idx, ranges) {
  return ranges.some(([a, b]) => idx >= a && idx < b);
}

function lineOf(text, idx) {
  let n = 1;
  for (let i = 0; i < idx; i++) if (text.charCodeAt(i) === 10) n++;
  return n;
}

/**
 * Extract every citation-shaped token from `text`. When `commentsOnly` is true, only tokens whose
 * position falls inside a comment block are kept. Returns [{ pathRaw, startL, endL, citeLine, raw, pin }];
 * `pin` is the commit hex of a directly following `@ <commit>` (7-40 hex digits), else null.
 */
export function extractCitations(text, { commentsOnly } = {}) {
  const ranges = commentsOnly ? commentRanges(text) : null;
  const out = [];
  let m;
  TOKEN_RE.lastIndex = 0;
  while ((m = TOKEN_RE.exec(text))) {
    const idx = m.index;
    if (commentsOnly && !inRanges(idx, ranges)) continue;
    const before = text.slice(Math.max(0, idx - 3), idx);
    if (before.endsWith('://')) continue; // URL scheme: https://host/x.rs:12
    const pathRaw = m[1];
    if (/^www\./.test(pathRaw)) continue; // schemeless URL
    if (!isPathShaped(pathRaw)) continue;
    const startL = parseInt(m[2], 10);
    const endL = m[3] !== undefined ? parseInt(m[3], 10) : startL;
    const pinned = /^ ?@ ?([0-9a-fA-F]{7,40})(?![0-9A-Za-z])/.exec(text.slice(idx + m[0].length, idx + m[0].length + 48));
    out.push({ pathRaw, startL, endL, citeLine: lineOf(text, idx), raw: m[0], pin: pinned ? pinned[1] : null });
  }
  return out;
}

export function buildTrackedIndex(repoRoot) {
  const out = execFileSync('git', ['ls-files'], { cwd: repoRoot, encoding: 'utf8' });
  const files = out.split('\n').filter(Boolean);
  const set = new Set(files);
  const byBase = new Map();
  for (const f of files) {
    const base = f.slice(f.lastIndexOf('/') + 1);
    if (!byBase.has(base)) byBase.set(base, []);
    byBase.get(base).push(f);
  }
  return { files, set, byBase };
}

const HAS_EXT_RE = /\.[A-Za-z0-9]+$/;

/**
 * Resolve a written path to tracked repo-relative files. Returns { exact, all } where `exact` are
 * confident resolutions (the exact repo-relative path, or relative to the citing file's own
 * directory, plus a `.md` fallback for an extension-less path such as `docs/README` -> the tree's
 * `docs/README.md`), and `all` also includes best-effort basename suffix matches (a bare `pool.rs`
 * or a partial `scripts/render.test.mjs` resolving to the tracked file whose path ends with it).
 */
export function resolveRef(pathRaw, citingRel, index) {
  const p = pathRaw.replace(/^\.\//, '');
  const exact = new Set();
  const tryExact = (cand) => { if (index.set.has(cand)) exact.add(cand); };
  const withMd = (s) => (HAS_EXT_RE.test(s) ? [s] : [s, s + '.md']);
  // A path CONTAINING a `/` names a specific location, so a repo-root-relative match is confident.
  // A bare basename (`README.md`, `pool.rs`) is inherently ambiguous even when it happens to equal a
  // repo-root file, so it is treated as loose (best-effort suffix), never as a confident match.
  if (p.includes('/')) for (const c of withMd(p)) tryExact(c);
  const slash = citingRel.lastIndexOf('/');
  const citingDir = slash >= 0 ? citingRel.slice(0, slash) : '';
  const rel = path.posix.normalize((citingDir ? citingDir + '/' : '') + p);
  for (const c of withMd(rel)) tryExact(c);

  const all = new Set(exact);
  const base = p.slice(p.lastIndexOf('/') + 1);
  const bases = HAS_EXT_RE.test(p) ? [base] : [base, base + '.md'];
  for (const b of bases) {
    const want = b === base ? p : p + '.md';
    for (const f of index.byBase.get(b) || []) {
      if (f === want || f.endsWith('/' + want)) all.add(f);
    }
  }
  return { exact: [...exact], all: [...all] };
}

/**
 * resolveRef through the move map (movedMap.mjs; the form's section 2.3): a path that names a moved file
 * resolves to its new path, before the exact and suffix tiers; any other path resolves as resolveRef does,
 * from the folder the citing file had before it moved. With an empty map this is resolveRef. The result
 * carries `mapped` (the movedMap hit) when the map resolved the path.
 */
export function resolveRefMapped(pathRaw, citingRel, index, map) {
  if (!map || map.rows.length === 0) return resolveRef(pathRaw, citingRel, index);
  const hit = resolveMoved(map, pathRaw, citingRel);
  if (hit && index.set.has(hit.path)) return { exact: hit.exact ? [hit.path] : [], all: [hit.path], mapped: hit };
  return resolveRef(pathRaw, originPath(map, citingRel), index);
}

export function topDirsOf(index) {
  const dirs = new Set();
  for (const f of index.files) {
    const i = f.indexOf('/');
    if (i > 0) dirs.add(f.slice(0, i));
  }
  return dirs;
}

/** 'doc-number' (the `docs/NN` cite-by-number convention), 'rooted' (in-tree, gated), or 'loose'. */
export function classifyPath(pathRaw, topDirs) {
  if (/^docs\/\d{2}$/.test(pathRaw)) return 'doc-number';
  const i = pathRaw.indexOf('/');
  if (i > 0 && topDirs.has(pathRaw.slice(0, i))) return 'rooted';
  return 'loose';
}

// `lines`, the true count, is the check's bound and the count every reason prints; `pieces`, the split's piece count, is the bound only for a cite on the legacy-bound list (see the header).
const LEGACY_LIST = 'scripts/plan/verify-cites-legacy-bound.json';
function legacyKeys(text) {
  const keys = new Set();
  for (const e of JSON.parse(text).entries) if (typeof e?.path === 'string' && typeof e.cite === 'string') keys.add(JSON.stringify([e.path, e.cite]));
  return keys;
}
const SHORT_LIST = 'scripts/plan/verify-cites-shortened-target.json';
function shortenedEntries(root) {
  const p = path.join(root, SHORT_LIST);
  const entries = new Map();
  const errors = [];
  if (!fs.existsSync(p)) return { entries, errors };
  for (const e of JSON.parse(fs.readFileSync(p, 'utf8')).entries) {
    const bad = typeof e?.path !== 'string' || typeof e.cite !== 'string' || typeof e.commit !== 'string' ? 'is not {path, cite, commit}'
      : !/^[0-9a-f]{40}$/.test(e.commit) ? 'commit is not 40 hex digits (not applied)'
      : !(e.path.startsWith('state/') || e.path.startsWith('governance/forms/')) ? 'path is not under state/ or governance/forms/ (not applied)' : null;
    if (bad) errors.push(`${JSON.stringify(e)}: ${bad}`);
    else entries.set(JSON.stringify([e.path, e.cite]), { e, matched: false, resolved: false });
  }
  return { entries, errors };
}
function countOf(text) {
  const pieces = text.split('\n').length;
  return { pieces, lines: pieces - (text === '' || text.endsWith('\n') ? 1 : 0) };
}
const lineCountCache = new Map();
function lineCount(repoRoot, relPath) {
  const key = repoRoot + '\0' + relPath;
  if (!lineCountCache.has(key)) lineCountCache.set(key, countOf(fs.readFileSync(path.join(repoRoot, relPath), 'utf8')));
  return lineCountCache.get(key);
}

/**
 * Classify one citation against the tree. Returns { status, reason? } where status is:
 *   'ok'         — resolves and the line is in range.
 *   'no-match'   — no tracked file matches the path at all.
 *   'oob-exact'  — an EXACT (confident) file resolves but the cited line exceeds it, or the range runs backwards (a real defect).
 *   'oob-suffix' — only a best-effort basename guess resolves and its line is out of range, or the range runs backwards (advice).
 */
export function checkCitation(cite, index, repoRoot, map) {
  const { exact, all, mapped } = resolveRefMapped(cite.pathRaw, cite.relPath, index, map);
  const res = checkResolved(cite, exact, all, repoRoot);
  return mapped ? { ...res, mapped } : res;
}

// A range whose end is below its start (neither end at line 0) names no span: a fault in the cite's text, whatever any file holds.
function backwardReason(cite) {
  if (!(cite.startL > cite.endL) || cite.endL === 0) return null;
  return `range ${cite.startL}-${cite.endL} of "${cite.pathRaw.replace(/^\.\//, '')}" runs backwards (its end is below its start)`;
}

function checkResolved(cite, exact, all, repoRoot) {
  if (all.length === 0) return { status: 'no-match' };
  const back = backwardReason(cite);
  if (back) return { status: exact.length ? 'oob-exact' : 'oob-suffix', reason: back };
  const maxL = Math.max(cite.startL, cite.endL);
  const zero = cite.startL === 0 || cite.endL === 0;
  const validStart = cite.startL >= 1 && cite.endL >= 1;
  const inRange = (cands) => validStart && cands.some((c) => { const n = lineCount(repoRoot, c); return maxL <= n.lines || (cite.oldBound === true && maxL <= n.pieces); });
  if (exact.length) {
    if (inRange(exact)) return { status: 'ok' };
    if (zero) return { status: 'oob-exact', reason: `line 0 does not exist in "${exact[0]}" (lines count from 1)` };
    const lc = Math.max(...exact.map((c) => lineCount(repoRoot, c).lines));
    return { status: 'oob-exact', reason: `line ${maxL} exceeds "${exact[0]}" (${lc} lines)` };
  }
  if (inRange(all)) return { status: 'ok' };
  const which = all.length === 1 ? all[0] : `${all.length} same-basename candidates`;
  if (zero) return { status: 'oob-suffix', reason: `line 0 does not exist in ${which} (lines count from 1)` };
  const lc = Math.max(...all.map((c) => lineCount(repoRoot, c).lines));
  return { status: 'oob-suffix', reason: `line ${maxL} exceeds ${which} (${lc} lines)` };
}

const pinnedReads = new Map();

/**
 * A citation that carries a pin (`path:line[-line] @ <commit>`) is read at that commit: the commit
 * must exist, a path of `paths` (the files to try, in order) must be a file there, and the line (or range
 * end) must be within it. A range whose end is below its start fails before the commit is read. Returns { ok: true } at the first path that holds the line, else the first failure
 * that is not a missing file, else { ok: false, reason, missingFile: true } naming the path as written.
 * Git only reads; a commit git cannot find is a failing pin.
 */
export function checkPinned(cite, repoRoot, paths) {
  // A read at a pin that is a commit hash is made once in a run: its answer, a failure included, cannot change.
  const git = (args) => {
    const key = `${repoRoot}\0${args.join('\0')}`;
    if (!pinnedReads.has(key)) {
      let out;
      try { out = { text: execFileSync('git', args, { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 28 }) }; } catch (error) { out = { error }; }
      if (!/^[0-9a-f]{7,64}$/.test(cite.pin)) { if (out.error) throw out.error; return out.text; }
      pinnedReads.set(key, out);
    }
    const kept = pinnedReads.get(key);
    if (kept.error) throw kept.error;
    return kept.text;
  };
  const back = backwardReason(cite);
  if (back) return { ok: false, reason: back };
  try { git(['cat-file', '-e', `${cite.pin}^{commit}`]); } catch { return { ok: false, reason: `pinned commit ${cite.pin} not found` }; }
  const maxL = Math.max(cite.startL, cite.endL);
  let failure = null;
  for (const p of paths) {
    let text;
    try { text = git(['cat-file', 'blob', `${cite.pin}:${p}`]); } catch {
      let kind = '';
      try { kind = git(['cat-file', '-t', `${cite.pin}:${p}`]).trim(); } catch { /* absent */ }
      if (kind === 'tree') failure ??= { ok: false, reason: `"${p}" is a directory at pinned commit ${cite.pin}` };
      continue;
    }
    const lc = countOf(text);
    if (cite.startL === 0 || cite.endL === 0) {
      failure ??= { ok: false, reason: `line 0 does not exist in "${p}" at pinned commit ${cite.pin} (lines count from 1)` };
    } else if (maxL > lc.lines && !(cite.oldBound === true && maxL <= lc.pieces)) {
      failure ??= { ok: false, reason: `line ${maxL} exceeds "${p}" at pinned commit ${cite.pin} (${lc.lines} lines)` };
    } else return { ok: true };
  }
  return failure ?? { ok: false, missingFile: true, reason: `"${cite.pathRaw.replace(/^\.\//, '')}" not found at pinned commit ${cite.pin}` };
}

function globToRegExp(glob) {
  // minimal: ** -> any, * -> non-slash, . escaped, everything else literal.
  let re = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '*') {
      if (glob[i + 1] === '*') { re += '.*'; i++; } else re += '[^/]*';
    } else if ('.+^${}()|[]\\'.includes(c)) re += '\\' + c;
    else re += c;
  }
  return new RegExp('^' + re + '$');
}

export function selectFiles(index, filesGlob) {
  if (filesGlob) {
    const re = globToRegExp(filesGlob);
    return index.files.filter((f) => re.test(f));
  }
  return index.files.filter((f) => {
    const ext = extOf(f);
    return ext === 'md' || CODE_EXTS.has(ext);
  });
}

/**
 * The legacy-bound list's history along HEAD's first parents: every commit after the oldest that changes it
 * must hold only entries its first parent's list holds (an absent list holds none); a shallow clone fails.
 */
export function legacyListErrors(root) {
  const git = (args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 28 });
  if (git(['rev-parse', '--is-shallow-repository']).trim() === 'true') return ["shallow clone: the legacy-bound list's history cannot be read"];
  const keysAt = (rev) => { try { return legacyKeys(git(['show', `${rev}:${LEGACY_LIST}`])); } catch (e) { if (e instanceof SyntaxError || e instanceof TypeError) throw e; return new Set(); } };
  const errors = [];
  for (const c of git(['log', '--first-parent', '--reverse', '--format=%H', '--', LEGACY_LIST]).split('\n').filter(Boolean).slice(1)) {
    const before = keysAt(`${c}^1`);
    for (const k of keysAt(c)) if (!before.has(k)) errors.push(`legacy-bound list gained an entry at ${c.slice(0, 12)}: ${k}`);
  }
  return errors;
}

// A pinned cite's candidates: resolveRef from the citing file's folder before its first move, then from its folder now. Returns [exact, all].
function pinnedRefs(pathRaw, citingRel, index, map) {
  const here = resolveRef(pathRaw, citingRel, index);
  const before = resolveRef(pathRaw, originPath(map, citingRel), index);
  return [[...new Set([...before.exact, ...here.exact])], [...new Set([...before.all, ...here.all])]];
}

/**
 * Runs the scan. Returns { gated, advisory, scanned, listErrors, targetErrors }. Each finding is
 * { relPath, citeLine, target, reason }. `gated` findings drive the exit code; `advisory` findings
 * are printed for information only (see the two-tier note at the top of this file).
 */
export function runVerifyCites({ repoRoot, filesGlob } = {}) {
  const root = repoRoot ?? REPO_ROOT;
  const index = buildTrackedIndex(root);
  const topDirs = topDirsOf(index);
  const files = selectFiles(index, filesGlob);
  const gated = [];
  const advisory = [];
  const listPath = path.join(root, LEGACY_LIST);
  const legacy = fs.existsSync(listPath) ? legacyKeys(fs.readFileSync(listPath, 'utf8')) : new Set();
  const gitR = (args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const short = shortenedEntries(root);
  const map = loadMovedMap(root);
  const post = map.rows.length ? postMoveChecker(root) : null;
  for (const relPath of files) {
    const ext = extOf(relPath);
    const text = fs.readFileSync(path.join(root, relPath), 'utf8');
    const cites = extractCitations(text, { commentsOnly: CODE_EXTS.has(ext) });
    // `state/drafts/` holds drafts and consults tracked as record, not policy (the human,
    // 2026-09-17, round 14, item 4): their cites were written against earlier trees and are
    // historical, so a broken one is reported as advisory, never gated. Files under
    // `state/consults/gates/` are filed gate reports (round 25, item 2 (b)), each naming the
    // commit it reviewed, so a broken cite there is advisory too.
    const archived = ARCHIVED_PREFIXES.some((prefix) => relPath.startsWith(prefix));
    const sink = archived ? advisory : gated;
    for (const cite of cites) {
      cite.relPath = relPath;
      cite.oldBound = legacy.has(JSON.stringify([relPath, cite.raw]));
      const cls = classifyPath(cite.pathRaw, topDirs);
      if (cls === 'doc-number') continue;
      const at = { relPath, citeLine: cite.citeLine, target: cite.raw };
      // A pinned cite's own path takes no map and no post-move check (the form's section 2.3); a moved citing file's
      // relative path is resolved from its pre-move folder and from its folder now (pinnedRefs).
      const res = cite.pin ? checkResolved(cite, ...pinnedRefs(cite.pathRaw, relPath, index, map), root) : checkCitation(cite, index, root, map);
      const st = cite.pin ? null : short.entries.get(JSON.stringify([relPath, cite.raw]));
      if (st) { st.matched = true; if (res.status === 'ok') st.resolved = true; }
      if (res.mapped && post.writtenAfter(res.mapped.row, relPath, cite.citeLine)) {
        const row = res.mapped.row;
        (res.mapped.exact ? sink : advisory).push({ ...at, reason: `old path "${row.old}" cited after the move at ${row.commit.slice(0, 12)}; cite "${res.mapped.path}"` });
        continue;
      }
      if (res.status === 'ok') continue;
      // OPEN-1 (B): the ledgers rotate, so an unpinned line cite into either is advisory wherever it sits;
      // a pinned one is not caught here and stays gated at its pin.
      if (!cite.pin && isRotatingLedger(map, cite.pathRaw.replace(/^\.\//, ''))) {
        advisory.push({ ...at, reason: res.reason ?? `no tracked file matches "${cite.pathRaw}"` });
        continue;
      }
      let pinReason = null;
      if (st && !st.resolved) {
        const [rx, ra] = pinnedRefs(cite.pathRaw, relPath, index, map);
        const where = `shortened-target list ${SHORT_LIST} at ${st.e.commit.slice(0, 12)}: `;
        let anc = true;
        try { gitR(['merge-base', '--is-ancestor', st.e.commit, 'HEAD']); } catch { anc = false; }
        const sr = anc ? checkPinned({ ...cite, pin: st.e.commit }, root, [...new Set([...(rx.length ? rx : ra), cite.pathRaw.replace(/^\.\//, '')])]) : { ok: false, reason: 'the commit is not an ancestor of HEAD' };
        if (sr.ok) continue;
        pinReason = where + sr.reason;
      }
      if (cite.pin && (res.status !== 'no-match' || cls === 'rooted')) {
        const [rx, ra] = pinnedRefs(cite.pathRaw, relPath, index, map);
        const pr = checkPinned(cite, root, [...new Set([...(rx.length ? rx : ra), cite.pathRaw.replace(/^\.\//, '')])]);
        if (pr.ok) continue;
        // A pin that only says "not found" does not replace a reason the tree already found a file for.
        if (!(pr.missingFile && res.status !== 'no-match')) pinReason = pr.reason;
      }
      if (res.status === 'no-match') {
        // A rooted path (first segment is a real top-level repo dir) that matches nothing is a
        // broken in-tree reference and is gated; a loose/external path that matches nothing is a
        // reference we cannot confirm is even meant to be in-tree, so it is skipped.
        if (cls === 'rooted') sink.push({ ...at, reason: pinReason ?? `no tracked file matches "${cite.pathRaw}"` });
      } else if (res.status === 'oob-exact') {
        sink.push({ ...at, reason: pinReason ?? res.reason });
      } else {
        advisory.push({ ...at, reason: pinReason ?? res.reason });
      }
    }
  }
  const targetErrors = [...short.errors];
  for (const { e, matched, resolved } of short.entries.values()) {
    if (!matched && (!filesGlob || files.includes(e.path))) targetErrors.push(`${JSON.stringify(e)}: matches no unpinned cite in its path`);
    else if (resolved) targetErrors.push(`${JSON.stringify(e)}: the cite resolves in the tree as written`);
  }
  return { gated, advisory, scanned: files.length, listErrors: legacyListErrors(root), targetErrors };
}

function parseArgs(argv) {
  const args = { files: null, quiet: false, strict: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--files') args.files = argv[++i];
    else if (a === '--quiet') args.quiet = true;
    else if (a === '--strict') args.strict = true;
    else throw new Error(`unknown argument: ${a}`);
  }
  return args;
}

function line(f) {
  return `  - ${f.relPath}:${f.citeLine} — cites "${f.target}" — ${f.reason}`;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const { gated, advisory, scanned, listErrors, targetErrors } = runVerifyCites({ repoRoot: REPO_ROOT, filesGlob: args.files });
  const failing = args.strict ? [...gated, ...advisory] : gated;

  if (!args.quiet && advisory.length && !args.strict) {
    console.error(`verify:cites — ${advisory.length} advisory (loose/ambiguous, not gated):`);
    for (const f of advisory) console.error(line(f));
  }
  if (listErrors.length) {
    console.error(`verify:cites FAIL — ${listErrors.length} legacy-bound list error(s):`);
    for (const e of listErrors) console.error(`  - ${e}`);
    process.exitCode = 1;
  }
  if (targetErrors.length) {
    console.error(`verify:cites FAIL — ${targetErrors.length} shortened-target list error(s):`);
    for (const e of targetErrors) console.error(`  - ${e}`);
    process.exitCode = 1;
  }
  if (failing.length === 0) {
    if (!listErrors.length && !targetErrors.length) console.log(
      `verify:cites PASS — every rooted (in-tree) path:line reference across ${scanned} file(s) resolves.` +
        (advisory.length ? ` (${advisory.length} loose reference(s) advised above.)` : ''),
    );
    return;
  }
  if (!args.quiet) {
    console.error(`verify:cites FAIL — ${failing.length} unresolved in-tree reference(s):`);
    for (const f of failing) console.error(line(f));
  } else {
    console.error(`verify:cites FAIL — ${failing.length} unresolved in-tree reference(s) across ${scanned} file(s).`);
  }
  process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main();
  } catch (e) {
    console.error(e.stack ?? e.message);
    process.exitCode = 1;
  }
}
