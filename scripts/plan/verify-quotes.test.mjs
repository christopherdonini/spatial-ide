// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors
//
// Tests for verify-quotes.mjs -- the verbatim-quote check (VERIFY-QUOTES-PREREGISTRATION.md).
// Each new test's mutation is recorded in its own `// RECORDED MUTATION:` comment immediately above
// it, performed once against scripts/plan/verify-quotes.mjs and reverted (AUTONOMY.md §14).

import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { normalizeText, extractQuotePassages, extractHashRefs, runVerifyQuotes, listCiteContents, REPO_ROOT } from './verify-quotes.mjs';
import { movedRepo, commitFiles, removeAfter, X_OLD, X_NEW } from './movedFixture.mjs';

// Every temporary folder this file makes is removed when its tests have ended, whatever their outcome
// (the same wrapper as in scripts/plan/verify-test-claims.test.mjs).
const realMkdtempSync = fs.mkdtempSync.bind(fs), madeTempDirs = [];
fs.mkdtempSync = (...args) => { const dir = realMkdtempSync(...args); madeTempDirs.push(dir); return dir; };
after(() => {
  for (const dir of madeTempDirs) try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); } catch { /* still held open: it stays, and no test turns red for it */ }
});

function sha256(s) {
  return crypto.createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex');
}

function headOf(dir) {
  return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: dir, encoding: 'utf8' }).trim();
}

function gitTree(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'verify-quotes-'));
  for (const [rel, content] of Object.entries(files)) {
    const abs = path.join(dir, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content);
  }
  execFileSync('git', ['init', '-q'], { cwd: dir });
  execFileSync('git', ['config', 'user.email', 't@e.com'], { cwd: dir });
  execFileSync('git', ['config', 'user.name', 'T'], { cwd: dir });
  execFileSync('git', ['add', '-A'], { cwd: dir });
  execFileSync('git', ['commit', '-q', '-m', 'init'], { cwd: dir });
  return dir;
}

// These two tests carry no `// RECORDED MUTATION:` comment of their own (Amendment 3; disclosed at
// Amendment 5 point 11 as pure-function unit checks whose branches every test below already covers by
// name). Reviewer should-fix 5, said plainly: `verify-mutation.mjs` nonetheless prints `ok` for both --
// it matches "mutation" occurring anywhere in this FILE (this header comment's own line 5-6), not a
// mutation naming THIS test -- so `node scripts/plan/verify-mutation.mjs`'s confirmation does not
// actually reach these two; the disclosure above is the only proof either one has.
test('normalizeText strips blockquote prefixes, folds curly quotes/dashes, collapses whitespace', () => {
  assert.equal(normalizeText('> a  b\n> c“d”—e'), 'a b c"d"-e');
});

test('extractQuotePassages finds an 8+ word straight quote introduced by a trigger word', () => {
  const text = 'The record reads: "the quick brown fox jumps over the lazy dog daily" and more.';
  const passages = extractQuotePassages(text);
  assert.equal(passages.length, 1);
  assert.equal(passages[0].kind, 'straight');
});

// RECORDED MUTATION: removing 'verbatim' from TRIGGERS (scripts/plan/verify-quotes.mjs) makes
// a_true_straight_quote_verifies_against_the_tracked_tree FAIL: "AssertionError [ERR_ASSERTION]:
// Expected values to be strictly equal: 0 !== 1" on `checked` (the quote is no longer recognized as
// verbatim-introduced at all, so nothing is checked).
test('a_true_straight_quote_verifies_against_the_tracked_tree', () => {
  const dir = gitTree({
    'A.md': 'Verbatim: "the quick brown fox jumps over the lazy dog daily" end.\n',
    'B.md': 'Elsewhere: the quick brown fox jumps over the lazy dog daily.\n',
  });
  const { findings, checked } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(checked, 1);
  assert.equal(findings.length, 0, JSON.stringify(findings));
});

// RECORDED MUTATION: changing ATOMIC_BLOCKQUOTE_RE's `>` to `>>` (scripts/plan/verify-quotes.mjs) makes
// a_blockquote_wrapped_multiline_quote_verifies FAIL: "AssertionError [ERR_ASSERTION]: Expected
// values to be strictly equal: 0 !== 1" on `checked` (no ordinary `> ` line is recognized as a
// blockquote run any more).
test('a_blockquote_wrapped_multiline_quote_verifies', () => {
  const dir = gitTree({
    'A.md': 'The ruling reads:\n\n> the quick brown fox jumps over\n> the lazy dog again today\n',
    'B.md': 'Elsewhere: the quick brown fox jumps over the lazy dog again today.\n',
  });
  const { findings, checked } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(checked, 1);
  assert.equal(findings.length, 0, JSON.stringify(findings));
});

// RECORDED MUTATION: swapping CURLY_RE's opening marker from “ to ‘ (scripts/plan/verify-quotes.mjs)
// makes a_curly_quote_verifies FAIL: "AssertionError [ERR_ASSERTION]: Expected values to be strictly
// equal: 0 !== 1" on `checked` (a real curly double-quote span is no longer matched).
test('a_curly_quote_verifies', () => {
  const dir = gitTree({
    'A.md': 'It states: “the swift zebra runs across golden fields swiftly” done.\n',
    'B.md': 'Elsewhere: the swift zebra runs across golden fields swiftly.\n',
  });
  const { findings, checked } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(checked, 1);
  assert.equal(findings.length, 0, JSON.stringify(findings));
});

// RECORDED MUTATION: forcing the wide-search match in runVerifyQuotes to `true` unconditionally
// (scripts/plan/verify-quotes.mjs) makes a_one_word_misquote_fails FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" on `findings.length` (a misquote is
// wrongly reported as verified).
test('a_one_word_misquote_fails', () => {
  const dir = gitTree({
    'A.md': 'Verbatim: "the quick brown fox jumps over the sleepy dog daily" end.\n',
    'B.md': 'Elsewhere: the quick brown fox jumps over the lazy dog daily.\n',
  });
  const { findings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(findings.length, 1, JSON.stringify(findings));
  assert.match(findings[0].snippet, /sleepy/);
});

// RECORDED MUTATION (round 10, item finding 1): reintroducing the old "found elsewhere -> advisory"
// fallback inside the `named.length === 1` miss branch (scripts/plan/verify-quotes.mjs's
// runVerifyQuotes) makes a_path_introduced_quote_not_found_in_its_named_file_fails_even_when_found_elsewhere
// FAIL: "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" on
// `findings.length` (a path-cited quote missing from its own named file wrongly softens to advisory
// instead of failing, the human's round-10 fix-by-construction directive: "GATE it against that file
// (a miss in the named file is a FAIL, not an advisory)").
test('a_path_introduced_quote_not_found_in_its_named_file_fails_even_when_found_elsewhere', () => {
  const dir = gitTree({
    'A.md': 'As `other/file.md:1` reads: "some other passage with eight distinct words present here" end.\n',
    'other/file.md': 'nothing to do with the quote\n',
    'elsewhere.md': 'Found here: some other passage with eight distinct words present here.\n',
  });
  const { findings, advisories } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(advisories.length, 0, JSON.stringify(advisories));
  assert.equal(findings.length, 1, JSON.stringify(findings));
  assert.match(findings[0].reason, /other\/file\.md/);
});

// RECORDED MUTATION: flattening the ambiguous/unresolved ternary in runVerifyQuotes's advisory `reason`
// to always read the ambiguous message (scripts/plan/verify-quotes.mjs) makes
// a_path_cite_that_does_not_resolve_to_any_tracked_file_is_advisory_not_gated FAIL: "AssertionError
// [ERR_ASSERTION]" on `assert.match(advisories[0].reason, /does not resolve/)` (an unresolved cite is
// misreported as ambiguous).
test('a_path_cite_that_does_not_resolve_to_any_tracked_file_is_advisory_not_gated', () => {
  const dir = gitTree({
    'A.md': 'As `missing/nowhere.md:1` reads: "a passage that exists nowhere in this tiny fixture tree" end.\n',
  });
  const { findings, advisories } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(findings.length, 0, JSON.stringify(findings));
  assert.equal(advisories.length, 1, JSON.stringify(advisories));
  assert.match(advisories[0].reason, /does not resolve/);
});

// RECORDED MUTATION: changing the firstLine slice bound from 100 to 0 (scripts/plan/verify-quotes.mjs's
// listCiteContents) makes a_cite_listing_reports_the_first_cited_lines_text FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: + actual - expected + '' - 'the cited line
// text'" (the target line's text is blanked instead of reported).
test('a_cite_listing_reports_the_first_cited_lines_text', () => {
  const dir = gitTree({
    'A.md': 'See `other/data.rs:2` for the rule.\n',
    'other/data.rs': 'line one\nthe cited line text\nline three\n',
  });
  const cites = listCiteContents({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(cites.length, 1);
  assert.equal(cites[0].target, 'other/data.rs:2');
  assert.equal(cites[0].firstLine, 'the cited line text');
});

// RECORDED MUTATION (round 10, finding 6): reverting listCiteContents to `(exact.length ? exact :
// all)[0]` and reading its content unconditionally (scripts/plan/verify-quotes.mjs) makes
// a_cite_listing_reports_ambiguous_for_multiple_same_basename_candidates FAIL: "AssertionError
// [ERR_ASSERTION]" (the first same-basename candidate's own line 2 -- "two" or "dos" -- is printed
// instead of the ambiguity being disclosed).
test('a_cite_listing_reports_ambiguous_for_multiple_same_basename_candidates', () => {
  const dir = gitTree({
    'A.md': 'See `data.rs:2` for the rule.\n',
    'x/data.rs': 'one\ntwo\nthree\n',
    'y/data.rs': 'uno\ndos\ntres\n',
  });
  const cites = listCiteContents({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(cites.length, 1);
  assert.equal(cites[0].firstLine, 'ambiguous (2 candidates)', JSON.stringify(cites));
});

// RECORDED MUTATION (M3) at 0f6800fc0c86066f775c60b8bec113c9403e254f, applied alone and reverted: the out-of-range note prints the split's piece count (`lines.length`) again -> fails by name, with both tests below: a_cite_listing_reports_out_of_range_for_a_line_past_the_files_end, a_cite_listing_reports_the_line_just_past_a_newline_ended_files_end_as_out_of_range, a_cite_listing_reports_line_1_of_an_empty_file_as_out_of_range.
// RECORDED MUTATION (guard removed) at 0f6800fc0c86066f775c60b8bec113c9403e254f, applied alone and reverted: the out-of-range guard in listCiteContents made never true (`if (false)`) -> fails by name, with both tests below, the same three tests; this test got `(blank line)` where it expected `out of range (file has 3 lines)`.
test('a_cite_listing_reports_out_of_range_for_a_line_past_the_files_end', () => {
  const dir = gitTree({
    'A.md': 'See `other/data.rs:99` for the rule.\n',
    'other/data.rs': 'one\ntwo\nthree\n',
  });
  const cites = listCiteContents({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(cites.length, 1);
  assert.equal(cites[0].firstLine, 'out of range (file has 3 lines)', JSON.stringify(cites));
});

// RECORDED MUTATION (M1) at 0f6800fc0c86066f775c60b8bec113c9403e254f, applied alone and reverted: the range comparison reads the split's piece count again (`c.startL > lines.length`) -> fails by name, with a_cite_listing_reports_line_1_of_an_empty_file_as_out_of_range, and only these two.
test('a_cite_listing_reports_the_line_just_past_a_newline_ended_files_end_as_out_of_range', () => {
  const dir = gitTree({
    'A.md': 'See `other/data.rs:4` for the rule.\n',
    'other/data.rs': 'one\ntwo\nthree\n',
  });
  const cites = listCiteContents({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(cites.length, 1);
  assert.equal(cites[0].firstLine, 'out of range (file has 3 lines)', JSON.stringify(cites));
});

// RECORDED MUTATION (M2) at 0f6800fc0c86066f775c60b8bec113c9403e254f, applied alone and reverted: the count's empty-file term dropped (`candText === ''` removed) -> fails by name, and only this one.
test('a_cite_listing_reports_line_1_of_an_empty_file_as_out_of_range', () => {
  const dir = gitTree({
    'A.md': 'See `other/data.rs:1` for the rule.\n',
    'other/data.rs': '',
  });
  const cites = listCiteContents({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(cites.length, 1);
  assert.equal(cites[0].firstLine, 'out of range (file has 0 lines)', JSON.stringify(cites));
});

// RECORDED MUTATION (round 10, finding 6): reverting the blank-line branch to
// `firstLine = raw.slice(0, 100)` unconditionally (scripts/plan/verify-quotes.mjs) makes
// a_cite_listing_reports_a_genuinely_blank_target_line_as_such FAIL: "AssertionError [ERR_ASSERTION]:
// Expected values to be strictly equal: + actual - expected + '' - '(blank line)'" (a real, in-range
// blank target line prints an empty string indistinguishable from a classification miss).
test('a_cite_listing_reports_a_genuinely_blank_target_line_as_such', () => {
  const dir = gitTree({
    'A.md': 'See `other/data.rs:2` for the rule.\n',
    'other/data.rs': 'one\n\nthree\n',
  });
  const cites = listCiteContents({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(cites.length, 1);
  assert.equal(cites[0].firstLine, '(blank line)', JSON.stringify(cites));
});

// --- round-10 normalization extensions (first pass) ------------------------------------------------

// RECORDED MUTATION: removing the `//` alternative from LEADING_MARKER_RE (scripts/plan/verify-quotes.mjs)
// makes normalizeText_strips_comment_continuation_prefixes FAIL: "AssertionError [ERR_ASSERTION]:
// Expected values to be strictly equal: + actual - expected + 'doc one doc two bang line // plain
// line block start continued' - 'doc one doc two bang line plain line block start continued'" (the
// `//` line survives with its marker intact while `///`/`//!`/`/**`/`*/`/`*` still strip correctly).
test('normalizeText_strips_comment_continuation_prefixes', () => {
  const raw = '/// doc one\n/// doc two\n//! bang line\n// plain line\n/** block start\n * continued\n */';
  assert.equal(normalizeText(raw), 'doc one doc two bang line plain line block start continued');
});

// RECORDED MUTATION: changing stripEmphasisPairs to unconditionally `.replace(/\*/g, '')` and
// `.replace(/_/g, '')` (scripts/plan/verify-quotes.mjs) makes
// normalizeText_strips_emphasis_and_backticks_but_keeps_snake_case FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: + actual - expected + 'bold italic em code
// tilekey stays' - 'bold italic em code tile_key stays'" (the identifier's internal underscore is
// destroyed along with the real emphasis markers).
test('normalizeText_strips_emphasis_and_backticks_but_keeps_snake_case', () => {
  assert.equal(normalizeText('**bold** *italic* _em_ `code` tile_key stays'), 'bold italic em code tile_key stays');
});

// RECORDED MUTATION: dropping the `#{1,6}[ \t]+` alternative from LEADING_MARKER_RE
// (scripts/plan/verify-quotes.mjs) makes normalizeText_strips_leading_list_and_heading_markers FAIL:
// "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: + actual - expected +
// '### Heading item one item two' - 'Heading item one item two'" (the `###` survives).
test('normalizeText_strips_leading_list_and_heading_markers', () => {
  assert.equal(normalizeText('### Heading\n- item one\n+ item two'), 'Heading item one item two');
});

// RECORDED MUTATION: making mergedBlockquoteRuns return `atomic` unmerged (scripts/plan/verify-quotes.mjs)
// makes a_merged_blockquote_section_verifies_as_one_passage FAIL: "AssertionError [ERR_ASSERTION]:
// Expected values to be strictly equal: 0 !== 1" on `checked` (each 6-word paragraph alone misses the
// 8-word minimum; only the merged, 12-word passage clears it).
test('a_merged_blockquote_section_verifies_as_one_passage', () => {
  const dir = gitTree({
    'A.md': 'It reads:\n\n> a lion roams the savanna freely\n\n> and returns home every evening calmly\n',
    'B.md': 'Elsewhere: a lion roams the savanna freely and returns home every evening calmly.\n',
  });
  const { findings, checked } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(checked, 1);
  assert.equal(findings.length, 0, JSON.stringify(findings));
});

// RECORDED MUTATION: same mutation as above (mergedBlockquoteRuns returning `atomic` unmerged) makes
// a_trigger_word_inside_the_first_merged_paragraph_does_not_introduce_the_whole_section FAIL:
// "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 1 !== 0" on `checked` (the
// second, now-standalone paragraph's own 200-char window reaches back into the first paragraph's
// unrelated "verbatim" and is wrongly treated as introduced -- the ADR-017/ADR-020 false-trigger-bleed
// case the round-10 ruling names).
test('a_trigger_word_inside_the_first_merged_paragraph_does_not_introduce_the_whole_section', () => {
  const dir = gitTree({
    'A.md':
      'No trigger precedes this section at all.\n\n' +
      '> the desert stretches wide and reads verbatim like nothing else at all\n\n' +
      '> the mountains rise up tall and proud against the pale morning sky\n',
  });
  const { checked } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(checked, 0);
});

// RECORDED MUTATION: inverting the prefix check to `wordsNorm.startsWith(p.normalized)`
// (scripts/plan/verify-quotes.mjs's matchBaseline) makes
// a_baselined_offender_is_advisory_and_a_new_mismatch_still_fails FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" on `baselined.length` (a shorter
// recorded prefix can never contain a longer real passage, so the known offender is never matched and
// becomes a binding finding instead of a baselined one).
test('a_baselined_offender_is_advisory_and_a_new_mismatch_still_fails', () => {
  // The baseline's own "words" excerpt is a strict PREFIX of the passage (12 of its 13 words), so the
  // baseline JSON file (itself excluded from the haystack, round-10 finding 2) never supplies a literal
  // match for the full passage -- the fixture means to exercise the baseline lookup itself, not the
  // tree-wide search.
  const dir = gitTree({
    'A.md':
      'Verbatim: "a lonely wolf howls beneath the pale full moon under starlit skies tonight" end.\n' +
      'Verbatim: "a different wolf howls beneath the pale full moon under starlit skies tonight" end.\n',
    // Reviewer should-fix 4 (VERIFY-QUOTES-PREREGISTRATION.md Amendment 7): the shipped baseline file
    // is `{ $doc, entries }` (round 11's ratchet); this fixture uses that same shape, with the
    // disposition/ruling fields round 11 requires, so at least one matching test exercises the shape
    // the product actually has, not only the pre-round-11 bare array (still accepted, see loadBaseline).
    'scripts/plan/verify-quotes.baseline.json': JSON.stringify({
      $doc: 'entries leave when corrected; none is added except by a ruling; a new mismatch always fails.',
      entries: [
        {
          file: 'A.md',
          line: 1,
          words: 'a lonely wolf howls beneath the pale full moon under starlit skies',
          reason: 'known offender',
          disposition: 'unfindable-by-construction',
          ruling: 'round 11, 2026-09-17',
        },
      ],
    }),
  });
  const { findings, baselined, baselineErrors } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(baselineErrors.length, 0, JSON.stringify(baselineErrors));
  assert.equal(baselined.length, 1, JSON.stringify(baselined));
  assert.equal(baselined[0].line, 1);
  assert.equal(findings.length, 1, JSON.stringify(findings));
  assert.equal(findings[0].line, 2);
});

// --- round-10 normalization extensions (gate-fix round: self-verifying misquotes, baseline hygiene,
// triggers/nested-counting, and the *`_ pairing/ordinal fixes) ----------------------------------------

// RECORDED MUTATION (finding 1): removing the blankPassages() call from both the self-quote-free text
// and readNorm's per-file caching in runVerifyQuotes, so every file's full raw text (quotations
// included) re-enters the haystack unblanked (scripts/plan/verify-quotes.mjs) makes
// a_misquote_quoted_inside_a_correction_does_not_verify_against_that_correction FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 2" on `findings.length` (each of the two
// identically-worded quotations finds the OTHER's literal reproduction and wrongly "verifies" against
// it -- the cut/briefa-p3b ADMISSION-PREREGISTRATION.md:1425/:1446 self-verifying-misquote defect).
test('a_misquote_quoted_inside_a_correction_does_not_verify_against_that_correction', () => {
  const dir = gitTree({
    'A.md':
      'Amendment 6 says, verbatim: "the falcon reached the summit before the storm arrived this morning" and nothing more.\n' +
      'Amendment 7 corrects Amendment 6 by quoting: "the falcon reached the summit before the storm arrived this morning" -- that is wrong; the source says eagle, not falcon.\n',
  });
  const { findings, checked } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(checked, 2);
  assert.equal(findings.length, 2, JSON.stringify(findings));
});

// RECORDED MUTATION (finding 2): removing the `abs !== baselineAbs` guard from the haystack-building
// loop in runVerifyQuotes, so scripts/plan/verify-quotes.baseline.json rejoins its own haystack
// (scripts/plan/verify-quotes.mjs) makes
// a_baselined_offender_whose_words_covers_the_whole_passage_is_reported_baselined_not_silently_verified
// FAIL: "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" on
// `baselined.length` (the passage "verifies" against the baseline file's own recorded copy of itself
// and vanishes -- reported neither as baselined nor as a finding -- the reviewer's B3 demonstration).
test('a_baselined_offender_whose_words_covers_the_whole_passage_is_reported_baselined_not_silently_verified', () => {
  const dir = gitTree({
    'A.md': 'Verbatim: "the crimson banner waved steadily above the ancient stone tower" end.\n',
    // The shipped baseline shape is `{ $doc, entries }` (round 11's ratchet) -- the pre-round-11 bare
    // array is dropped, not carried as a fallback (round-12 fix round item (e)); every fixture here uses
    // the real shape, with the fields loadBaseline's own validation now requires.
    'scripts/plan/verify-quotes.baseline.json': JSON.stringify({
      $doc: 'entries leave when corrected; none is added except by a ruling; a new mismatch always fails.',
      entries: [
        {
          file: 'A.md',
          line: 1,
          words: 'the crimson banner waved steadily above the ancient stone tower',
          reason: 'known offender, source untracked',
          disposition: 'unfindable-by-construction',
          ruling: 'round 11, 2026-09-17',
        },
      ],
    }),
  });
  const { findings, baselined, checked } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(checked, 1);
  assert.equal(baselined.length, 1, JSON.stringify(baselined));
  assert.equal(findings.length, 0, JSON.stringify(findings));
});

// RECORDED MUTATION (finding 3): dropping the `e.line !== line` check from matchBaseline
// (scripts/plan/verify-quotes.mjs) makes
// a_baseline_entry_whose_line_has_shifted_does_not_waive_the_offender_and_is_reported_unmatched FAIL:
// "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" on `baselined.length`
// (an entry recorded at the wrong line now waives the real offender at its shifted line instead of
// being reported unmatched).
test('a_baseline_entry_whose_line_has_shifted_does_not_waive_the_offender_and_is_reported_unmatched', () => {
  const dir = gitTree({
    'A.md': '\nVerbatim: "the weary traveler crossed the frozen river before dawn broke" end.\n',
    'scripts/plan/verify-quotes.baseline.json': JSON.stringify({
      $doc: 'entries leave when corrected; none is added except by a ruling; a new mismatch always fails.',
      entries: [
        {
          file: 'A.md',
          line: 1,
          words: 'the weary traveler crossed the frozen river before dawn broke',
          reason: 'recorded before the file gained a leading blank line',
          disposition: 'unfindable-by-construction',
          ruling: 'round 11, 2026-09-17',
        },
      ],
    }),
  });
  const { findings, baselined, unmatchedBaseline } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(baselined.length, 0, JSON.stringify(baselined));
  assert.equal(findings.length, 1, JSON.stringify(findings));
  assert.equal(findings[0].line, 2);
  assert.equal(unmatchedBaseline.length, 1, JSON.stringify(unmatchedBaseline));
  assert.equal(unmatchedBaseline[0].line, 1);
});

// RECORDED MUTATION (finding 3): dropping the `.startsWith(wordsNorm)` check from matchBaseline so it
// matches on (file, line) alone (scripts/plan/verify-quotes.mjs) makes
// a_baseline_entry_does_not_waive_a_different_bad_quote_recorded_at_the_same_line FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" on `baselined.length` (a stale entry
// silently waives an unrelated new offender that happens to land on the same line).
test('a_baseline_entry_does_not_waive_a_different_bad_quote_recorded_at_the_same_line', () => {
  const dir = gitTree({
    'A.md': 'Verbatim: "the golden hawk circled twice above the quiet valley floor" end.\n',
    'scripts/plan/verify-quotes.baseline.json': JSON.stringify({
      $doc: 'entries leave when corrected; none is added except by a ruling; a new mismatch always fails.',
      entries: [
        {
          file: 'A.md',
          line: 1,
          words: 'a completely different sentence that was once the offender recorded',
          reason: 'a prior, now-corrected offender at this same line',
          disposition: 'unfindable-by-construction',
          ruling: 'round 11, 2026-09-17',
        },
      ],
    }),
  });
  const { findings, baselined, unmatchedBaseline } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(baselined.length, 0, JSON.stringify(baselined));
  assert.equal(findings.length, 1, JSON.stringify(findings));
  assert.equal(unmatchedBaseline.length, 1, JSON.stringify(unmatchedBaseline));
});

// RECORDED MUTATION (finding 7): reverting stripEmphasisPairs to unconditional `.replace(/\*/g, '')`
// (scripts/plan/verify-quotes.mjs) makes
// normalizeText_keeps_a_lone_asterisk_or_underscore_that_is_not_an_emphasis_pair FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: + actual - expected + '23=6, Vec<_>, and
// scripts/plan/.test.mjs all stay' - '2*3=6, Vec<_>, and scripts/plan/*.test.mjs all stay'" (a lone,
// unpaired `*` that is real content -- multiplication, a glob -- is destroyed).
test('normalizeText_keeps_a_lone_asterisk_or_underscore_that_is_not_an_emphasis_pair', () => {
  assert.equal(
    normalizeText('2*3=6, Vec<_>, and scripts/plan/*.test.mjs all stay'),
    '2*3=6, Vec<_>, and scripts/plan/*.test.mjs all stay',
  );
});

// RECORDED MUTATION (finding 7): re-adding `\d+\.[ \t]+` to LEADING_MARKER_RE
// (scripts/plan/verify-quotes.mjs) makes normalizeText_does_not_strip_a_leading_numbered_list_marker
// FAIL: "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: + actual - expected +
// 'the exact same conclusion reached here today' - '3. the exact same conclusion reached here today'"
// (the ordinal, which is content, is folded away).
test('normalizeText_does_not_strip_a_leading_numbered_list_marker', () => {
  assert.equal(normalizeText('3. the exact same conclusion reached here today'), '3. the exact same conclusion reached here today');
});

// RECORDED MUTATION (finding 7): same LEADING_MARKER_RE regression as above
// (scripts/plan/verify-quotes.mjs) makes a_renumbered_list_item_does_not_verify_against_its_earlier_self
// FAIL: "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 1 !== 0" on
// `findings.length` (with both ordinals folded away, the renumbered item's text collapses to the same
// string as the original and wrongly "verifies").
test('a_renumbered_list_item_does_not_verify_against_its_earlier_self', () => {
  const dir = gitTree({
    'A.md': 'Verbatim: "3. the committee reached the exact same conclusion after review" end.\n',
    'B.md': '5. the committee reached the exact same conclusion after review\n',
  });
  const { findings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(findings.length, 1, JSON.stringify(findings));
});

// RECORDED MUTATION (finding 7): adding `.replace(/…/g, '...')` to normalizeText's fold chain
// (scripts/plan/verify-quotes.mjs) makes
// normalizeText_does_not_fold_prime_ellipsis_or_unicode_hyphen_minus FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: + actual - expected + '5′ tall ... a‐b − c' -
// '5′ tall … a‐b − c'" (an ellipsis that is content is silently rewritten).
test('normalizeText_does_not_fold_prime_ellipsis_or_unicode_hyphen_minus', () => {
  assert.equal(normalizeText('5′ tall … a‐b − c'), '5′ tall … a‐b − c');
});

// RECORDED MUTATION (finding 10): removing the `\b` boundary construction from TRIGGER_RES (using the
// bare trigger word as the regex source instead) (scripts/plan/verify-quotes.mjs) makes
// trigger_words_are_anchored_at_word_boundaries_and_do_not_match_inside_a_longer_word FAIL:
// "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 1 !== 0" (misquoting's
// "quoting" substring, and threads,'s "reads," substring, wrongly count as triggers).
test('trigger_words_are_anchored_at_word_boundaries_and_do_not_match_inside_a_longer_word', () => {
  const misquotingText = 'This is misquoting nothing: "some passage with plenty of distinct words right here" end.';
  const threadsText = 'Many threads, "some other passage with plenty of distinct words right here" end.';
  assert.equal(extractQuotePassages(misquotingText).length, 0, 'misquoting must not trigger on "quoting"');
  assert.equal(extractQuotePassages(threadsText).length, 0, 'threads, must not trigger on "reads,"');
});

// RECORDED MUTATION (finding 10): removing the `hasTriggerAfter` check from backtick-passage extraction
// (checking only `hasTrigger` before) (scripts/plan/verify-quotes.mjs) makes
// a_backtick_quote_introduced_by_a_trailing_quoted_verbatim_phrase_is_recognized FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" (this tree's own trailing-trigger
// style -- `` `...`, quoted verbatim `` -- is never recognized as a quote at all, the exact shape
// VERIFY-QUOTES-PREREGISTRATION.md:54 itself uses).
test('a_backtick_quote_introduced_by_a_trailing_quoted_verbatim_phrase_is_recognized', () => {
  const text = 'The record (`the mission concluded successfully with no incidents reported at all`, quoted verbatim as received).';
  const passages = extractQuotePassages(text);
  assert.equal(passages.length, 1, JSON.stringify(passages));
  assert.equal(passages[0].kind, 'backtick');
});

// RECORDED MUTATION (finding 10): making dedupeNested a no-op (returning `list` unfiltered)
// (scripts/plan/verify-quotes.mjs) makes
// a_straight_quote_that_is_also_a_whole_blockquote_line_counts_once FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 2 !== 1" on `passages.length` (the same line's
// content is checked twice, once as a straight quote and once as a one-line blockquote run).
test('a_straight_quote_that_is_also_a_whole_blockquote_line_counts_once', () => {
  const text = 'It reads verbatim:\n\n> "the harbor lights flickered steadily through the misty night air"\n';
  const passages = extractQuotePassages(text);
  assert.equal(passages.length, 1, JSON.stringify(passages));
});

// --- round 11's ratchet (DECISIONS-PENDING.md, "RULED 2026-09-17, round 11"; see
// VERIFY-QUOTES-PREREGISTRATION.md Amendment 6): every baseline entry needs a valid `disposition` and
// a `ruling`, or the check fails by name ------------------------------------------------------------

// RECORDED MUTATION (round 11's ratchet, condition (a)): removing the
// `VALID_DISPOSITIONS.has(e.disposition)` check from validateBaselineEntries
// (scripts/plan/verify-quotes.mjs) makes
// a_baseline_entry_without_a_valid_disposition_fails_the_check_by_name FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" on `baselineErrors.length` (an entry
// with no `disposition` field, or an invalid one, is silently accepted instead of failing the check).
test('a_baseline_entry_without_a_valid_disposition_fails_the_check_by_name', () => {
  const dir = gitTree({
    'A.md': 'Verbatim: "a distant bell tolled twice across the quiet misty harbor tonight" end.\n',
    'scripts/plan/verify-quotes.baseline.json': JSON.stringify({
      $doc: 'entries leave when corrected; none is added except by a ruling; a new mismatch always fails.',
      entries: [
        {
          file: 'A.md',
          line: 1,
          words: 'a distant bell tolled twice across the quiet misty harbor',
          reason: 'known offender, source untracked',
          disposition: 'not-a-real-disposition',
          ruling: 'round 11, 2026-09-17',
        },
      ],
    }),
  });
  const { baselineErrors } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(baselineErrors.length, 1, JSON.stringify(baselineErrors));
  assert.match(baselineErrors[0].reason, /disposition/);
});

// RECORDED MUTATION (round 11's ratchet, condition (b)): removing the `!e.ruling.trim()` check from
// validateBaselineEntries (scripts/plan/verify-quotes.mjs) makes
// a_baseline_entry_without_a_ruling_fails_the_check_by_name FAIL: "AssertionError [ERR_ASSERTION]:
// Expected values to be strictly equal: 0 !== 1" on `baselineErrors.length` (an entry with no `ruling`
// field is silently accepted, so a baseline addition with no authorising ruling would never be caught).
test('a_baseline_entry_without_a_ruling_fails_the_check_by_name', () => {
  const dir = gitTree({
    'A.md': 'Verbatim: "a lantern swung gently beside the old wooden dock at dusk" end.\n',
    'scripts/plan/verify-quotes.baseline.json': JSON.stringify({
      $doc: 'entries leave when corrected; none is added except by a ruling; a new mismatch always fails.',
      entries: [
        {
          file: 'A.md',
          line: 1,
          words: 'a lantern swung gently beside the old wooden dock',
          reason: 'known offender, source untracked',
          disposition: 'unfindable-by-construction',
        },
      ],
    }),
  });
  const { baselineErrors } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(baselineErrors.length, 1, JSON.stringify(baselineErrors));
  assert.match(baselineErrors[0].reason, /ruling/);
});

// --- round 15, item 3 (state/gate-log.json records 66 and 68): a hash-finding baseline route, the
// sibling `hashEntries` key, for a hash reference sitting in immutable amendment text this piece's own
// authority does not own (engine/LOD-PREREGISTRATION.md:541,545, an already-landed, closed piece) -----

// RECORDED MUTATION: in recordHashResult (scripts/plan/verify-quotes.mjs), always pushing to
// `hashFindings` regardless of `matchHashBaseline`'s result (dropping the early `return` in the `known`
// branch) makes a_hash_finding_matching_a_baseline_entry_is_reported_baselined_not_gated FAIL:
// "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 1 !== 0" on
// `hashFindings.length` (a known, baselined hash defect gates the check again instead of being reported
// advisory).
test('a_hash_finding_matching_a_baseline_entry_is_reported_baselined_not_gated', () => {
  const hash = sha256('irrelevant to this test -- the reference never resolves, by construction');
  const dir = gitTree({
    'A.md': `A bare reference with no path cite anywhere near it: \`:1\` @ HEAD sha256:${hash}\n`,
    'scripts/plan/verify-quotes.baseline.json': JSON.stringify({
      $doc: 'entries leave when corrected; none is added except by a ruling; a new mismatch always fails.',
      entries: [],
      hashEntries: [
        {
          file: 'A.md',
          line: 1,
          reason: 'bare hash reference has no preceding path:line cite to bind to in the same paragraph',
          disposition: 'unfindable-by-construction',
          ruling: 'test ruling, for this fixture only',
        },
      ],
    }),
  });
  const { hashFindings, hashBaselined } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 0, JSON.stringify(hashFindings));
  assert.equal(hashBaselined.length, 1, JSON.stringify(hashBaselined));
});

// RECORDED MUTATION: removing the `hashBaselineErrors` variable's use of `validateBaselineEntries` in
// runVerifyQuotes (passing `[]` instead of `hashBaselineEntries`) (scripts/plan/verify-quotes.mjs) makes
// a_hashEntries_entry_without_a_valid_disposition_fails_the_check_by_name FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" on `hashBaselineErrors.length` (round
// 11's ratchet is wired for the quote baseline's `entries` but not for the sibling `hashEntries`).
test('a_hashEntries_entry_without_a_valid_disposition_fails_the_check_by_name', () => {
  const dir = gitTree({
    'A.md': 'Nothing relevant here.\n',
    'scripts/plan/verify-quotes.baseline.json': JSON.stringify({
      $doc: 'entries leave when corrected; none is added except by a ruling; a new mismatch always fails.',
      entries: [],
      hashEntries: [
        {
          file: 'A.md',
          line: 1,
          reason: 'known offender',
          disposition: 'not-a-real-disposition',
          ruling: 'test ruling',
        },
      ],
    }),
  });
  const { hashBaselineErrors } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashBaselineErrors.length, 1, JSON.stringify(hashBaselineErrors));
  assert.match(hashBaselineErrors[0].reason, /disposition/);
});

// --- round 12's hash check ("quote by reference", docs/PREREGISTRATION-TEMPLATE.md §10; the human,
// 2026-09-17, round 12 item 1): `path:a-b` @ <rev> sha256:<hex> recomputed against `git show
// <rev>:<path>`, and a `byte-copied from` marker's reproduction checked byte-exact --------------------

// RECORDED MUTATION: changing checkHashRef's `if (actual !== ref.hash)` to `if (actual === ref.hash)`
// (scripts/plan/verify-quotes.mjs) makes
// a_hash_checked_reference_with_an_explicit_rev_and_correct_hash_verifies FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 1 !== 0" on `hashFindings.length` (a genuinely
// correct hash is now reported as a mismatch).
test('a_hash_checked_reference_with_an_explicit_rev_and_correct_hash_verifies', () => {
  const dir = gitTree({
    'T.md': 'Line one of the target file.\nLine two of the target file.\nLine three of the target file.\n',
  });
  const rev = headOf(dir);
  const hash = sha256('Line one of the target file.\nLine two of the target file.\n');
  fs.writeFileSync(path.join(dir, 'A.md'), `A trusted figure: \`T.md:1-2\` @ ${rev} sha256:${hash}\n`);
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 0, JSON.stringify(hashFindings));
});

// RECORDED MUTATION: removing the `if (actual !== ref.hash)` block entirely (returning `{ ok: true, ... }`
// unconditionally) (scripts/plan/verify-quotes.mjs) makes
// a_hash_checked_reference_with_a_wrong_hash_fails_by_name FAIL: "AssertionError [ERR_ASSERTION]:
// Expected values to be strictly equal: 0 !== 1" on `hashFindings.length` (a wrong claimed hash is no
// longer caught).
test('a_hash_checked_reference_with_a_wrong_hash_fails_by_name', () => {
  const dir = gitTree({
    'T.md': 'Line one of the target file.\nLine two of the target file.\nLine three of the target file.\n',
  });
  const wrongHash = sha256('this is not the cited content at all, on purpose, for this test');
  fs.writeFileSync(path.join(dir, 'A.md'), `A trusted figure: \`T.md:1-2\` sha256:${wrongHash}\n`);
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 1, JSON.stringify(hashFindings));
  assert.match(hashFindings[0].reason, /sha256 mismatch/);
});

// RECORDED MUTATION: changing gitShowFile's `catch { return null; }` to `catch { return ''; }`
// (scripts/plan/verify-quotes.mjs) makes a_hash_checked_reference_to_an_unresolvable_rev_fails_by_name
// FAIL on the reason assertion: "AssertionError [ERR_ASSERTION]: The input did not match the regular
// expression /unresolvable rev/" -- the reported reason becomes "sha256 mismatch ... actual
// e3b0c442...852b855" (sha256 of the empty string an unresolvable `git show` now silently returns)
// instead of naming the rev itself as unresolvable, so an unavailable rev would be reported under the
// wrong name instead of failing by its own name (observed, not the range-based guess first written here).
test('a_hash_checked_reference_to_an_unresolvable_rev_fails_by_name', () => {
  const dir = gitTree({
    'T.md': 'Line one of the target file.\nLine two of the target file.\n',
  });
  const hash = sha256('Line one of the target file.\n');
  fs.writeFileSync(path.join(dir, 'A.md'), `A trusted figure: \`T.md:1\` @ 0123456789ab sha256:${hash}\n`);
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 1, JSON.stringify(hashFindings));
  assert.match(hashFindings[0].reason, /unresolvable rev/);
});

// RECORDED MUTATION: changing linesWithLF's out-of-range guard from `b > totalLines` to
// `b > totalLines + 100` (scripts/plan/verify-quotes.mjs) makes
// a_hash_checked_reference_to_an_out_of_range_line_span_fails_by_name FAIL on the reason assertion: the
// slice silently clamps to the file's actual end instead of being rejected, so the reported reason
// becomes a "sha256 mismatch" (the wrong lines were hashed) rather than naming the range as out of range.
test('a_hash_checked_reference_to_an_out_of_range_line_span_fails_by_name', () => {
  const dir = gitTree({
    'T.md': 'Only one line here.\n',
  });
  const hash = sha256('irrelevant, the range itself is the defect');
  fs.writeFileSync(path.join(dir, 'A.md'), `A trusted figure: \`T.md:5-6\` sha256:${hash}\n`);
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 1, JSON.stringify(hashFindings));
  assert.match(hashFindings[0].reason, /out of range/);
});

// RECORDED MUTATION: replacing reproducedTextNear's next-line `codeSpan` match-and-return with an
// unconditional `return null;` (scripts/plan/verify-quotes.mjs) makes
// a_byte_copied_marker_whose_reproduction_matches_verifies FAIL: "AssertionError [ERR_ASSERTION]:
// Expected values to be strictly equal: 1 !== 0" on `hashFindings.length`, reason `"\"byte-copied from\"
// marker has no reproduced blockquote, code span or quoted text near it"` (a genuine, byte-exact
// reproduction is no longer found, so the marker fails for lack of one).
test('a_byte_copied_marker_whose_reproduction_matches_verifies', () => {
  const dir = gitTree({
    'T.md': 'PrecisionWord appears here.\nA second line follows.\n',
  });
  const hash = sha256('PrecisionWord appears here.\n');
  fs.writeFileSync(
    path.join(dir, 'A.md'),
    `Evidence, byte-copied from \`T.md:1\` sha256:${hash}\n\`PrecisionWord appears here.\`\n`,
  );
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 0, JSON.stringify(hashFindings));
});

// RECORDED MUTATION: removing the `if (!slice.includes(repro))` block entirely (falling through to
// `return { ok: true, ... }` unconditionally once a reproduction is found)
// (scripts/plan/verify-quotes.mjs) makes
// a_byte_copied_marker_whose_reproduction_does_not_match_fails_by_name FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" on `hashFindings.length` (a reproduction
// that does not match the cited bytes is no longer caught -- exactly the defect this marker exists to
// close, since the sha256 above it only proves the CITED lines are correct, not that what a reader sees
// below the marker is what those lines actually say).
test('a_byte_copied_marker_whose_reproduction_does_not_match_fails_by_name', () => {
  const dir = gitTree({
    'T.md': 'PrecisionWord appears here.\nA second line follows.\n',
  });
  const hash = sha256('PrecisionWord appears here.\n');
  fs.writeFileSync(
    path.join(dir, 'A.md'),
    // The hash is correct for T.md:1, but the reproduced code span silently drifts from it.
    `Evidence, byte-copied from \`T.md:1\` sha256:${hash}\n\`PrecisionWord appears THERE.\`\n`,
  );
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 1, JSON.stringify(hashFindings));
  assert.match(hashFindings[0].reason, /not a byte-exact substring/);
});

// --- round 15, item 3 (state/gate-log.json records 66 and 68): reproducedTextNear also finds a
// reproduction on the marker's OWN line, not only on the line after it -- the shape the real round-12
// and round-14 adoption text uses (docs/PREREGISTRATION-TEMPLATE.md:132,140 and their siblings in
// AI_DEVELOPMENT.md and the three .claude/agents/*.md files). ------------------------------------------

// RECORDED MUTATION (observed directly, not guessed): replacing reproducedTextNear's shape-1 branch
// (`firstQuotedSpan` call and its early return) with an unconditional no-op (scripts/plan/verify-
// quotes.mjs) makes a_byte_copied_marker_with_a_same_line_quoted_reproduction_verifies FAIL:
// "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 1 !== 0" on
// `hashFindings.length`, reason `"reproduced text is not a byte-exact substring of \"T.md:1-1\" @
// HEAD"` -- with shape 1 disabled, shape 2 (the fixture's single line has nothing after its own
// trailing newline) finds nothing either, so shape 3 (same line, BEFORE the marker) fires instead,
// finding "Evidence, " -- which, checked in reverse, does not contain the cited line's own text.
test('a_byte_copied_marker_with_a_same_line_quoted_reproduction_verifies', () => {
  const dir = gitTree({
    'T.md': 'PrecisionWord appears here.\nA second line follows.\n',
  });
  const hash = sha256('PrecisionWord appears here.\n');
  fs.writeFileSync(
    path.join(dir, 'A.md'),
    // Shape 1: a SECOND hash reference (no "byte-copied from" of its own) sits between the marker and
    // its quoted reproduction, on the same line -- the real docs/PREREGISTRATION-TEMPLATE.md:140 shape
    // (`byte-copied from \`path:206\` @ rev sha256:hex and \`path:208\` @ rev sha256:hex: "..." "..."`).
    `Evidence, byte-copied from \`T.md:1\` sha256:${hash} and \`T.md:1\` sha256:${hash}: "PrecisionWord appears here."\n`,
  );
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 0, JSON.stringify(hashFindings));
});

// RECORDED MUTATION: dropping the `repro.reverse ? … :` ternary in checkHashRef (scripts/plan/verify-
// quotes.mjs), always using the forward `slice.includes(repro.text)` check, makes
// a_byte_copied_markers_reproduction_precedes_it_on_the_same_line_verifies FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 1 !== 0" on `hashFindings.length`, reason
// `"reproduced text is not a byte-exact substring of…"` -- the cited T.md line is short and does not
// contain the citing sentence's own trailing framing prose, only the other way around.
test('a_byte_copied_markers_reproduction_precedes_it_on_the_same_line_verifies', () => {
  const dir = gitTree({
    'T.md': 'PrecisionWord appears here.\nA second line follows.\n',
  });
  const hash = sha256('PrecisionWord appears here.\n');
  fs.writeFileSync(
    path.join(dir, 'A.md'),
    // Shape 3: no delimiting quote or code span around the reproduced prose at all -- the real
    // docs/PREREGISTRATION-TEMPLATE.md:132 shape (a class definition's own sentence, closed with
    // "(Adopted …, byte-copied from `path:line` @ rev sha256:hex.)").
    `PrecisionWord appears here. (Adopted for this test, byte-copied from \`T.md:1\` sha256:${hash}.)\n`,
  );
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 0, JSON.stringify(hashFindings));
});

// RECORDED MUTATION: in listCiteContents, changing `hashByKey.get(...) ?? null` to always `null`
// (scripts/plan/verify-quotes.mjs) makes a_hash_status_mark_appears_in_the_cite_listing FAIL:
// "AssertionError [ERR_ASSERTION]" on the `c.hashMark === 'hash: PASS'` assertion (the hash-checked
// reference's own status is silently dropped from --show-cites' output, leaving a reader no way to see
// it without re-running the gate separately). The mark is its own field, OUTSIDE the quoted `firstLine`
// (round-12 fix round item (e)) -- main() appends it after the closing quote, not asserted here.
test('a_hash_status_mark_appears_in_the_cite_listing', () => {
  const dir = gitTree({
    'T.md': 'Line one of the target file.\n',
  });
  const hash = sha256('Line one of the target file.\n');
  fs.writeFileSync(path.join(dir, 'A.md'), `A trusted figure: \`T.md:1\` sha256:${hash}\n`);
  const cites = listCiteContents({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  const c = cites.find((x) => x.target === 'T.md:1');
  assert.ok(c, JSON.stringify(cites));
  assert.equal(c.hashMark, 'hash: PASS');
  assert.equal(c.firstLine, 'Line one of the target file.');
});

// --- round-12 fix round: the grammar accepts every shape the real record corpus carries today
// (architect B1, reviewer B3) -- three end-to-end tests, each fixture line byte-copied BY SCRIPT (at
// test-run time, via `git show`, never pasted) from a real commit and line, run against THIS
// repository's own REPO_ROOT (not a throwaway gitTree()) so the named revs -- a955bee, 0db7e57,
// 60ece22, a3f5f2e -- are the real commits.
//
// ROUND 15, ITEM 3 (state/gate-log.json records 66 and 68: "the three end-to-end tests bind branch
// names, not revs, and assert only zero findings -- vacuous if a line moves, red when the branches are
// deleted"): rebound from `origin/cut/briefa-p3b` / `origin/engine/lod-tier-builder` (branch names that
// die once those branches merge and are deleted, per this same round) to `00b2e27` / `615d24e` -- the
// PR merge commits (PR #86, cut/briefa-p3b; PR #84, engine/lod-tier-builder) that carry these exact
// files into `main` itself, confirmed byte-identical to the pre-merge branch copies at these lines
// before this rebinding (`git show <branch>:<path> | sed -n '<line>p'` vs `git show <mergecommit>:<path>
// | sed -n '<line>p'`, diff empty, for all three fixtures). Each test also asserts a POSITIVE fact --
// the exact number of hash references `extractHashRefs` finds in the fixture -- so a regression that
// silently stops recognizing the reference shape (extracting zero, therefore checking zero, therefore
// finding zero problems) fails loudly instead of passing by accident on an empty set.

function byteCopiedLine(rev, relPath, lineNum) {
  const content = execFileSync('git', ['show', `${rev}:${relPath}`], { cwd: REPO_ROOT, encoding: 'utf8' });
  return content.split('\n')[lineNum - 1];
}

function byteCopiedLines(rev, relPath, startLine, endLine) {
  const content = execFileSync('git', ['show', `${rev}:${relPath}`], { cwd: REPO_ROOT, encoding: 'utf8' });
  return content.split('\n').slice(startLine - 1, endLine).join('\n');
}

function fixtureFile(content) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'verify-quotes-realref-'));
  const p = path.join(dir, 'FIXTURE.md');
  fs.writeFileSync(p, content.endsWith('\n') ? content : content + '\n');
  return p;
}

// RECORDED MUTATION (observed directly): reverting HASH_REF_RE's rev group back to `[0-9a-f]{12,40}`
// (its pre-round-12-fix shape) (scripts/plan/verify-quotes.mjs) makes
// a_shell_owner_invalidation_hash_reference_byte_copied_from_the_real_record_verifies FAIL:
// "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 2" on the positive
// `extractHashRefs(line).length` assertion above -- both references use a 7-character rev (a955bee,
// 0db7e57); with only 12-40 hex accepted, `:(\d+)` still matches but the `@ rev` clause cannot, so
// `\s*sha256:` never finds itself immediately after the digits (the literal "@ a955bee" sits in
// between) and the whole match fails at that position -- neither reference is extracted at all.
test('a_shell_owner_invalidation_hash_reference_byte_copied_from_the_real_record_verifies', () => {
  // Shape: `path:line @ <7-char rev> sha256:<hex>` all INSIDE one backtick span (twice on this real
  // line -- the second a BARE `:900`, bound to the first reference's own path in the same sentence).
  const line = byteCopiedLine('00b2e27', 'frontends/shell/OWNER-INVALIDATION-PREREGISTRATION.md', 1072);
  assert.equal(extractHashRefs(line).length, 2, line);
  const { hashFindings } = runVerifyQuotes({ repoRoot: REPO_ROOT, files: [fixtureFile(line)] });
  assert.equal(hashFindings.length, 0, JSON.stringify(hashFindings));
});

// RECORDED MUTATION (observed directly): reverting HASH_REF_RE's rev group back to `[0-9a-f]{12,40}`
// (its pre-round-12-fix shape) (scripts/plan/verify-quotes.mjs) makes
// an_engine_admission_hash_reference_byte_copied_from_the_real_record_verifies FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" on the positive
// `extractHashRefs(line).length` assertion above (rev `60ece22` is 7 characters; the whole match fails
// and the reference is never extracted at all).
test('an_engine_admission_hash_reference_byte_copied_from_the_real_record_verifies', () => {
  // Shape: `path:line @ <7-char rev> sha256:<hex>` all INSIDE one backtick span, with a path.
  const line = byteCopiedLine('00b2e27', 'engine/ADMISSION-PREREGISTRATION.md', 1540);
  assert.equal(extractHashRefs(line).length, 1, line);
  const { hashFindings } = runVerifyQuotes({ repoRoot: REPO_ROOT, files: [fixtureFile(line)] });
  assert.equal(hashFindings.length, 0, JSON.stringify(hashFindings));
});

// RECORDED MUTATION (observed directly, not guessed -- the path-resolution fallback this test used to
// depend on before `engine/tests/common/mod.rs` merged into `main` alongside this fixture no longer
// fires here; `resolveRef` now finds the path in THIS tree's own current index, `named.length === 1`,
// and the cited line ranges are byte-identical between a3f5f2e and HEAD for this file, so substituting
// `ref.rev` with `'HEAD'` in that branch does NOT fail this test -- tried directly, observed passing):
// changing nearestPathInParagraph's `start` from `paragraphStart(text, pos)` to `pos` (scripts/plan/
// verify-quotes.mjs) makes a_lod_tier_builder_hash_references_byte_copied_from_the_real_record_verify
// FAIL: "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 2 !== 0" on
// `hashFindings.length`, reason `"bare hash reference has no preceding path:line cite to bind to in the
// same paragraph"` (twice) -- this fixture's two BARE OUTSIDE-shape references, `:50-52` and `:54-62`,
// depend on this exact mechanism: the path they bind to, `engine/tests/common/mod.rs:50-62`, is cited
// earlier on the SAME line, before either bare reference's own position, not adjacent to it.
test('a_lod_tier_builder_hash_references_byte_copied_from_the_real_record_verify', () => {
  // Shape: `path:line` (plain citation) then, in the same paragraph, bare `:line` @ <7-char rev>
  // sha256:<hex> references OUTSIDE the backticks, bound to that path -- plus two more explicit-path
  // OUTSIDE-shape references on the following lines.
  const lines = byteCopiedLines('615d24e', 'engine/LOD-PREREGISTRATION.md', 531, 534);
  assert.equal(extractHashRefs(lines).length, 5, lines);
  const { hashFindings } = runVerifyQuotes({ repoRoot: REPO_ROOT, files: [fixtureFile(lines)] });
  assert.equal(hashFindings.length, 0, JSON.stringify(hashFindings));
});

// RECORDED MUTATION: changing checkHashRef's `if (actual !== ref.hash)` to `if (actual === ref.hash)`
// (scripts/plan/verify-quotes.mjs) makes a_seven_character_rev_with_a_wrong_hash_fails_by_name FAIL:
// "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" on
// `hashFindings.length` (a genuinely wrong hash against a real, resolvable 7-character rev is reported
// as verified).
test('a_seven_character_rev_with_a_wrong_hash_fails_by_name', () => {
  const dir = gitTree({
    'T.md': 'Line one of the target file.\nLine two of the target file.\n',
  });
  const rev7 = headOf(dir).slice(0, 7);
  const wrongHash = sha256('not the real content of T.md:1, deliberately wrong for this test');
  fs.writeFileSync(path.join(dir, 'A.md'), `A trusted figure: \`T.md:1\` @ ${rev7} sha256:${wrongHash}\n`);
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 1, JSON.stringify(hashFindings));
  assert.match(hashFindings[0].reason, /sha256 mismatch/);
});

// RECORDED MUTATION: adding an unconditional `continue;` as findUnboundHashTokens' first loop
// statement (scripts/plan/verify-quotes.mjs) makes
// an_unbound_hash_token_near_an_attempted_reference_fails_by_name FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1" on `hashFindings.length` (the
// malformed, unbound reference attempt is silently dropped instead of reported by name).
test('an_unbound_hash_token_near_an_attempted_reference_fails_by_name', () => {
  const dir = gitTree({
    'T.md': 'Line one of the target file.\n',
  });
  const hash = sha256('Line one of the target file.\n');
  // `T.md:1` is cited, but prose (not whitespace/backtick) sits between it and the hash token, so the
  // grammar cannot bind them into one reference -- an attempted, malformed reference, not an unrelated
  // checksum (the kernel/*-PREREGISTRATION.md fixture-hash tables this guard is disclosed to exclude).
  fs.writeFileSync(path.join(dir, 'A.md'), `See \`T.md:1\` and note its hash is sha256:${hash}\n`);
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 1, JSON.stringify(hashFindings));
  assert.match(hashFindings[0].reason, /unbound hash reference/);
});

// RECORDED MUTATION: removing the `COLON_DIGIT_NEARBY_RE.test(...)` guard from findUnboundHashTokens,
// making it flag every un-bound `sha256:<hex>` token unconditionally (scripts/plan/verify-quotes.mjs)
// makes an_unrelated_data_hash_with_no_nearby_line_reference_is_not_flagged_unbound FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 1 !== 0" on `hashFindings.length` (a fixture's
// own file-integrity checksum, recorded under a convention this mechanism does not own, is wrongly
// reported as a malformed governance reference).
test('an_unrelated_data_hash_with_no_nearby_line_reference_is_not_flagged_unbound', () => {
  const dir = gitTree({
    'A.md': `| fixture | bytes | recorded SHA-256 |\n| --- | --- | --- |\n| 5 GB | \`data/parcels.parquet\` | 5004376705 | \`sha256:${sha256('unrelated fixture content')}\` |\n`,
  });
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 0, JSON.stringify(hashFindings));
});

// --- round 15, item 3 (state/gate-log.json records 66 and 68): the `//` continuation grammar -- a
// reference rustfmt has wrapped across two physical `//`-commented lines (the real, already-committed
// case: engine/tests/lod_tier_builder.rs:190-191, recorded as owed in engine/LOD-PREREGISTRATION.md's
// Amendment 14, round 15 item 1 clause (d)) is still recognized as ONE reference. -------------------

// RECORDED MUTATION: changing GAP's definition from `'[ \\t]*(?:\\n[ \\t]*//[ \\t]?)?[ \\t]*'` to
// `'[ \\t]*'` (dropping the `//`-continuation alternative) (scripts/plan/verify-quotes.mjs) makes
// a_hash_reference_split_by_a_rustfmt_wrapped_comment_continuation_verifies FAIL: "AssertionError
// [ERR_ASSERTION]: Expected values to be strictly equal: 1 !== 0" on `hashFindings.length`, reason
// `"unbound hash reference -- a sha256:<hex> token not recognized as part of a \`path:line @ rev
// sha256:hex\` reference"` -- with the continuation unrecognized, the reference is never extracted at
// all (its `@ <rev>` sits on the line above), so the bare `sha256:<hex>` token on the second line is
// reported unbound instead of verified.
test('a_hash_reference_split_by_a_rustfmt_wrapped_comment_continuation_verifies', () => {
  const dir = gitTree({
    'T.md': 'Line one of the target file.\n',
  });
  const rev = headOf(dir);
  const hash = sha256('Line one of the target file.\n');
  fs.writeFileSync(
    path.join(dir, 'A.rs'),
    // The real shape: the rev sits at the end of one `//`-commented line, `sha256:<hex>` starts the
    // next -- rustfmt's own wrapping of a doc-comment line too long for one line, not a hand-authored
    // shape this grammar should have to guess at from scratch.
    `// A trusted figure: \`T.md:1\` @ ${rev}\n// sha256:${hash}\n`,
  );
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.rs')] });
  assert.equal(hashFindings.length, 0, JSON.stringify(hashFindings));
});

// The ruling set (rulingSet.mjs): the live DECISIONS-PENDING.md and its tracked archives are hash-scanned, and a passage introduced by a
// cite of the live file passes when one file of the set holds it. A line cite is assembled at run time, so no unpinned one is written here.
const RS_ARCHIVE = 'state/cut-archive/DECISIONS-PENDING-2026-01-01.md';
const RS_QUOTE = 'the quick brown fox jumps over the lazy dog daily';
const rsDoc = `Narrowed by \`${'DECISIONS-PENDING.md' + ':22'}\`, the human's answer verbatim: "${RS_QUOTE}" end.\n`;

// RECORDED MUTATION (MT4) at c3e70acb4914, applied alone and reverted: the archives left out of the hash-scan list -> fails by name, and only this one: `verify-quotes: an invalid hash reference in an archived DECISIONS-PENDING file still fails by name`.
test('verify-quotes: an invalid hash reference in an archived DECISIONS-PENDING file still fails by name', () => {
  const ref = `A trusted figure: \`T.md:1-2\` sha256:${sha256('not the cited content, on purpose, for this test')}\n`;
  const dir = gitTree({ 'T.md': 'Line one of the target file.\nLine two of the target file.\n', 'governance/DECISIONS-PENDING.md': `# Decisions pending the human\n\n${ref}`, [RS_ARCHIVE]: `# an archive é →\n\n${ref}` });
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir });
  assert.deepEqual(hashFindings.map((f) => f.relPath).sort(), ['governance/DECISIONS-PENDING.md', RS_ARCHIVE]);
  for (const f of hashFindings) assert.match(f.reason, /sha256 mismatch/);
});

// RECORDED MUTATION (MQ1) at c3e70acb4914, applied alone and reverted: the named-file search reads the live file alone -> fails by name, and only this one: `verify-quotes: a passage introduced by a DECISIONS-PENDING.md cite and found only in an archived file passes`.
test('verify-quotes: a passage introduced by a DECISIONS-PENDING.md cite and found only in an archived file passes', () => {
  const dir = gitTree({ 'A-PREREGISTRATION.md': rsDoc, 'governance/DECISIONS-PENDING.md': '# Decisions pending the human\n', [RS_ARCHIVE]: `# an archive é →\n\n${RS_QUOTE}\n` });
  const { findings, checked } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A-PREREGISTRATION.md')] });
  assert.equal(checked, 1);
  assert.equal(findings.length, 0, JSON.stringify(findings));
});

// RECORDED MUTATION (MQ2) at c3e70acb4914, applied alone and reverted: an archive's presence counted as found -> fails by name, and only this one: `verify-quotes: a passage introduced by a DECISIONS-PENDING.md cite and found in no file of the ruling set fails by name`.
test('verify-quotes: a passage introduced by a DECISIONS-PENDING.md cite and found in no file of the ruling set fails by name', () => {
  const dir = gitTree({ 'A-PREREGISTRATION.md': rsDoc, 'B.md': `Elsewhere: ${RS_QUOTE}.\n`, 'governance/DECISIONS-PENDING.md': '# Decisions pending the human\n', [RS_ARCHIVE]: '# an archive é →\n\nanother ruling entirely\n' });
  const { findings, checked } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A-PREREGISTRATION.md')] });
  assert.equal(checked, 1);
  assert.equal(findings.length, 1, JSON.stringify(findings));
  assert.match(findings[0].reason, /not found in named "DECISIONS-PENDING\.md"/);
});

// --- Round + item cites (VERIFY-QUOTES-ROUND-ITEM-CITES-PREREGISTRATION.md §3 and §4). Fixture header, item and bullet lines are copied by
// script from the real blocks of the archive at 40b04b46, found by their round, never by a line number. Each MQn names the mutation
// observed for the test beneath it (applied in the working tree on S1's commit, the named test run, reverted); the results are in the
// S1 report, which names the commit.
const RI_REV = '40b04b46';
const RI_ARCHIVE = 'state/cut-archive/DECISIONS-PENDING-2026-10-20.md';
const riArchiveLines = execFileSync('git', ['show', `${RI_REV}:${RI_ARCHIVE}`], { cwd: REPO_ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).split('\n');
// The header line of the real block whose header matches `headerRe`, then the block's lines (to the next `**`/`## ` line) matching `lineRe`.
function riBlock(headerRe, lineRe) {
  const i = riArchiveLines.findIndex((l) => headerRe.test(l));
  assert.ok(i >= 0, `no real block for ${headerRe}`);
  const lines = [];
  for (let j = i + 1; j < riArchiveLines.length && !/^(\*\*|## )/.test(riArchiveLines[j]); j++) if (lineRe.test(riArchiveLines[j])) lines.push(riArchiveLines[j]);
  assert.ok(lines.length > 0, `no matching lines in the real block for ${headerRe}`);
  return { header: riArchiveLines[i], lines };
}
const riHeaderRe = (round) => new RegExp(`^\\*\\*RULED \\d{4}-\\d{2}-\\d{2}[^—]*— question round ${round} `);
// Round 12, item 1's line (single asterisk), items 1 and 2; round 46, item 1's line (bold); the rounds 66 and 67 block's header and first bullet.
const riSingle = riBlock(riHeaderRe(12), /^- \*Item [12] —/);
const riBold = riBlock(riHeaderRe(46), /^- \*\*Item 1 —/);
const riPlural = riBlock(/^\*\*RULED \d{4}-\d{2}-\d{2} — question rounds 66 and 67,/, /^- /);
const riQuestionFile = (round) => execFileSync('git', ['show', `${RI_REV}:state/questions/round-${round}.md`], { cwd: REPO_ROOT, encoding: 'utf8' });
const RI_TOP = '# Decisions pending the human\n\n';
const riLive = (...blocks) => `${RI_TOP}${blocks.map((b) => `${b.header}\n\n${b.lines.slice(0, 1).join('\n')}`).join('\n\n')}\n`;
function riRun(files, text) {
  const dir = gitTree({ 'A-PREREGISTRATION.md': text, 'governance/DECISIONS-PENDING.md': RI_TOP, ...files });
  return runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A-PREREGISTRATION.md')] });
}

// MQ1: the item compared as M+1.
test("verify-quotes: a round and item cite resolves against its RULED block's item line", () => {
  const { citeFindings, citesChecked } = riRun({ 'governance/DECISIONS-PENDING.md': riLive(riSingle) }, 'The ruling is question round 12, item 1.\n');
  assert.equal(citesChecked, 1);
  assert.equal(citeFindings.length, 0, JSON.stringify(citeFindings));
});

// MQ2: a header match resolves without an item check.
test('verify-quotes: a cite naming an item its block lacks fails by name', () => {
  const { citeFindings } = riRun({ 'governance/DECISIONS-PENDING.md': riLive(riSingle) }, 'The ruling is round 12, item 5.\n');
  assert.equal(citeFindings.length, 1, JSON.stringify(citeFindings));
  assert.equal(citeFindings[0].cite, 'round 12, item 5');
  assert.equal(citeFindings[0].line, 1);
  assert.match(citeFindings[0].reason, /has no item 5/);
});

// MQ3: no header found returns ok.
test('verify-quotes: a cite of a round with no RULED block fails by name', () => {
  const { citeFindings } = riRun({ 'governance/DECISIONS-PENDING.md': riLive(riSingle) }, 'The ruling is round 99, item 1.\n');
  assert.equal(citeFindings.length, 1, JSON.stringify(citeFindings));
  assert.match(citeFindings[0].reason, /no RULED block for question round 99 in any file of the ruling set/);
});

// MQ4: the item pattern takes one asterisk only.
test('verify-quotes: a bold item line resolves', () => {
  const { citeFindings, citesChecked } = riRun({ 'governance/DECISIONS-PENDING.md': riLive(riBold) }, 'The ruling is question round 46, item 1.\n');
  assert.equal(citesChecked, 1);
  assert.equal(citeFindings.length, 0, JSON.stringify(citeFindings));
});

// MQ5: the plural header reads its first round only.
test("verify-quotes: a plural round header with no item lines resolves its item in the round's question file", () => {
  const files = { 'governance/DECISIONS-PENDING.md': riLive(riPlural), 'state/questions/round-67.md': riQuestionFile(67) };
  const { citeFindings, citesChecked } = riRun(files, 'The ruling is round 67, item 2.\n');
  assert.equal(citesChecked, 1);
  assert.equal(citeFindings.length, 0, JSON.stringify(citeFindings));
});

// MQ6: an itemless block resolves any item.
test("verify-quotes: an itemless block's cite fails by name when the question file lacks the item", () => {
  const files = { 'governance/DECISIONS-PENDING.md': riLive(riPlural), 'state/questions/round-66.md': riQuestionFile(66) };
  const { citeFindings } = riRun(files, 'The ruling is round 66, item 9.\nAnd round 66, item 2.\n');
  assert.equal(citeFindings.length, 1, JSON.stringify(citeFindings));
  assert.equal(citeFindings[0].line, 1);
  assert.match(citeFindings[0].reason, /has no item lines, and state\/questions\/round-66\.md has no item 9/);
});

// MQ7: the question file consulted for every block.
test('verify-quotes: a block with item lines is authoritative over the question file', () => {
  const files = { 'governance/DECISIONS-PENDING.md': riLive(riSingle), 'state/questions/round-12.md': 'Question round 12\n\n---\n\n7. An item the block does not carry\n' };
  const { citeFindings } = riRun(files, 'The ruling is round 12, item 7.\n');
  assert.equal(citeFindings.length, 1, JSON.stringify(citeFindings));
  assert.match(citeFindings[0].reason, /RULED block has no item 7/);
});

// MQ8: the live file read alone.
test('verify-quotes: a cite resolves when its block is only in an archived ruling file', () => {
  const files = { 'governance/DECISIONS-PENDING.md': RI_TOP, [RS_ARCHIVE]: riLive(riSingle) };
  const { citeFindings, citesChecked } = riRun(files, 'The ruling is round 12, item 1.\n');
  assert.equal(citesChecked, 1);
  assert.equal(citeFindings.length, 0, JSON.stringify(citeFindings));
});

// MQ9: the set's texts joined before resolving.
test('verify-quotes: a header in one ruling file and the item in another does not resolve', () => {
  const files = { 'governance/DECISIONS-PENDING.md': `${RI_TOP}${riSingle.header}\n`, [RS_ARCHIVE]: `${riSingle.lines[0]}\n\n${riBold.header}\n\n${riBold.lines[0]}\n` };
  const { citeFindings } = riRun(files, 'The ruling is round 12, item 1.\n');
  assert.equal(citeFindings.length, 1, JSON.stringify(citeFindings));
  assert.match(citeFindings[0].reason, /has no item lines, and state\/questions\/round-12\.md is not tracked/);
});

// MQ10: span stripping removed.
test('verify-quotes: a cite inside a backtick span or a quoted span is not read', () => {
  const text = 'A note: `round 99, item 1`, then "round 98, item 1", then “round 97, item 1”.\n> round 96, item 1 on a blockquote line\n';
  const { citeFindings, citesChecked } = riRun({}, text);
  assert.equal(citesChecked, 0);
  assert.equal(citeFindings.length, 0, JSON.stringify(citeFindings));
});

// MQ11: a list reads its first number only.
test('verify-quotes: list, range and no-comma forms resolve each named item', () => {
  const text = ['See question round 12 item 1.', 'See round 12, items 1 and 2.', 'See round 12, items 1 to 2.', 'See round 12, items 1 and 3.', 'A directive: round 12, item 2e.', ''].join('\n');
  const { citeFindings, citesChecked } = riRun({ 'governance/DECISIONS-PENDING.md': `${riSingle.header}\n\n${riSingle.lines.join('\n')}\n` }, text);
  assert.equal(citesChecked, 7);
  assert.equal(citeFindings.length, 1, JSON.stringify(citeFindings));
  assert.equal(citeFindings[0].line, 4);
  assert.equal(citeFindings[0].cite, 'round 12, item 3');
  assert.match(citeFindings[0].reason, /has no item 3/);
});

// MQ12: main() leaves citeFindings out of the exit condition.
test('verify-quotes: the CLI exits 1 and names an unresolvable ruling cite', () => {
  const file = fixtureFile('The ruling is cited as question round 19, item 9.\n');
  const r = spawnSync(process.execPath, [path.join(REPO_ROOT, 'scripts', 'plan', 'verify-quotes.mjs'), file], { cwd: REPO_ROOT, encoding: 'utf8' });
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stderr, /FAIL — ruling cite: .*FIXTURE\.md:1 — round 19, item 9 — question round 19's RULED block has no item 9/);
});

// MQ13: the question-file fallback removed.
test("verify-quotes: real record lines' round and item cites resolve against this repository's ruling set", () => {
  const lines = [
    ['frontends/shell/SHELL-MIGRATION-MILESTONE-3-PREREGISTRATION.md', 5, 1],
    ['tools/mods/GUARDIAN-V0-PREREGISTRATION.md', 553, 2],
    ['docs/adr/ADR-035-dataset-session-ended-control-plane-event.md', 5, 5],
    ['scripts/plan/VERIFY-QUOTES-PREREGISTRATION.md', 120, 4],
  ];
  for (const [rel, n, cites] of lines) {
    const { citeFindings, citesChecked } = runVerifyQuotes({ repoRoot: REPO_ROOT, files: [fixtureFile(byteCopiedLine(RI_REV, rel, n))] });
    assert.equal(citesChecked, cites, `${rel}:${n}`);
    assert.equal(citeFindings.length, 0, `${rel}:${n} ${JSON.stringify(citeFindings)}`);
  }
});

// MQ14: item lines read from the whole file, not the block.
test("verify-quotes: a real record line with an item past its round's last item fails by name", () => {
  const line = byteCopiedLine(RI_REV, 'docs/adr/ADR-035-dataset-session-ended-control-plane-event.md', 5);
  assert.ok(line.includes('question round 19, item 1'), line);
  const { citeFindings, citesChecked } = runVerifyQuotes({ repoRoot: REPO_ROOT, files: [fixtureFile(line.replace('question round 19, item 1', 'question round 19, item 9'))] });
  assert.equal(citesChecked, 5);
  assert.equal(citeFindings.length, 1, JSON.stringify(citeFindings));
  assert.equal(citeFindings[0].cite, 'round 19, item 9');
  assert.match(citeFindings[0].reason, /RULED block has no item 9/);
});

// --- governance piece F: the move map (the form's sections 2.3 and 4; tests T8 and T9) -----------------------

// RECORDED MUTATION at e91bcf30807a (phase 1's commit, on the branch wip/governance-f-scripts; this branch carries the test from it by patch and does not contain the commit), applied alone and reverted: the new path read at every rev (today's order: the current tree first) -> fails by name: `verify-quotes: a hash reference to an old path at a pre-move rev reads the old path at that rev`.
test('verify-quotes: a hash reference to an old path at a pre-move rev reads the old path at that rev', (t) => {
  const { dir, before, move } = movedRepo();
  removeAfter(t, dir);
  const hash = sha256('one\ntwo\n');
  commitFiles(
    dir,
    { 'rec.md': `At the pin: \`a/X-PREREGISTRATION.md:1-2\` @ ${before} sha256:${hash}\n\nAfter the move: \`a/X-PREREGISTRATION.md:1-2\` @ ${move} sha256:${hash}\n` },
    'a record written after the move',
    '2026-03-01T00:00:00Z',
  );
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'rec.md')] });
  assert.deepEqual(hashFindings, []);
});

// RECORDED MUTATION at e91bcf30807a (phase 1's commit, on the branch wip/governance-f-scripts; this branch carries the test from it by patch and does not contain the commit), applied alone and reverted: the baseline `file` compared raw in matchBaseline -> fails by name: `verify-quotes: a baseline entry keyed by an old path waives the same finding at the new path`.
test('verify-quotes: a baseline entry keyed by an old path waives the same finding at the new path', (t) => {
  const { dir } = movedRepo({}, 'Verbatim: "a lonely wolf howls beneath the pale full moon under starlit skies tonight" end.\n');
  removeAfter(t, dir);
  commitFiles(
    dir,
    {
      'scripts/plan/verify-quotes.baseline.json': JSON.stringify({
        $doc: 'entries leave when corrected; none is added except by a ruling; a new mismatch always fails.',
        entries: [
          {
            file: X_OLD,
            line: 1,
            words: 'a lonely wolf howls beneath the pale full moon under starlit skies',
            reason: 'known offender',
            disposition: 'unfindable-by-construction',
            ruling: 'round 11, 2026-09-17',
          },
        ],
      }),
    },
    'a baseline written before the move',
    '2026-03-01T00:00:00Z',
  );
  const { findings, baselined, unmatchedBaseline } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, X_NEW)] });
  assert.deepEqual(findings, []);
  assert.equal(baselined.length, 1, JSON.stringify(baselined));
  assert.equal(baselined[0].relPath, X_NEW);
  assert.deepEqual(unmatchedBaseline, []);
});

// RECORDED MUTATION at e46167d52fee, applied alone and reverted: `maxBuffer: 1 << 28` removed from the options of gitShowFile in scripts/plan/verify-quotes.mjs -> fails by name: `a_hash_checked_reference_into_a_file_over_one_mebibyte_verifies`.
test('a_hash_checked_reference_into_a_file_over_one_mebibyte_verifies', (t) => {
  const pinned = 'Line one of the target file.\nLine two of the target file.\n';
  const dir = gitTree({ 'T.md': pinned + ('x'.repeat(78) + '\n').repeat(14000) });
  removeAfter(t, dir);
  assert.ok(fs.statSync(path.join(dir, 'T.md')).size > 1024 * 1024);
  const rev = headOf(dir);
  fs.writeFileSync(path.join(dir, 'A.md'), `A trusted figure: \`T.md:1-2\` @ ${rev} sha256:${sha256(pinned)}\n`);
  const { hashFindings } = runVerifyQuotes({ repoRoot: dir, files: [path.join(dir, 'A.md')] });
  assert.equal(hashFindings.length, 0, JSON.stringify(hashFindings));
});
