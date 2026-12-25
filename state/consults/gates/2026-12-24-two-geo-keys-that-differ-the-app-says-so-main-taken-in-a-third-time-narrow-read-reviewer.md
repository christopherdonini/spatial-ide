VERDICT: PASS WITH NOTES — two geo keys that differ, main taken in a third time, narrow read at 2833e5c42, reviewer: the piece's change the same but for the letters yes; the Part's letters right in every place yes; meeting places agree 8 of 8; literal skp/0.21 in every place yes; size 1628 lines in 49 files; sentences of the body untrue 2; posture (a) docs/09 changes nothing (b) the data plane's admission changes nothing (c) what the page may call changes nothing
Reviewed: `cut/two-geo-keys-that-differ-the-app-says-so @ 2833e5c42b21167405a49075de74418a1149dce7`, against main at b847a1832b437dbdf5ae276483052c6df84df8ce.

REPORT PATH: state/consults/gates/2026-12-24-two-geo-keys-that-differ-the-app-says-so-main-taken-in-a-third-time-narrow-read-reviewer.md

**What blocks.** Nothing at this head, and no file of the branch needs a change. Before the merge:
- two sentences of the body need attention (check 6);
- the form's record needs a short amendment on main (D-1);
- the Rust jobs must finish: at my last look the Windows and Ubuntu jobs were running and the macOS job was queued.

# 1. The merge
From `check1.mjs`:

| Comparison | Result |
|---|---|
| Parents of H are G and M, in that order | true |
| Files of the piece's change, before and after | the same 49 |
| Files whose diff differs, `index ` lines and hunk numbers left out | 3 |
| Lines of H that stand in neither parent | 7, all with the Part's letters |

The three files that differ:
- **`kernel/tests/manual_walkthrough_fixtures.rs`:** the one comment line, AN to AO.
- **`frontends/shell/MANUAL-WALKTHROUGH.md`:**
  - six lines, AN to AO;
  - one blank line fewer before the Part (G had two, H has one, as main has before its Parts); the worker names it;
  - the context lines round the Part.
- **`KNOWN-LIMITATIONS.md`:** the changed lines are the same. One context line differs, in **item 107**, which main rewrote. The worker's report calls it item 31's text. The line only begins with the words "Item 31 names rows". A record that repeats the cause should say item 107.

Two lines of my script printed false, and I did not edit it:
- For the walkthrough, `changed lines same but for letters: false`. The cause is the blank line above.
- `no later heading in Part: false`. My expectation was wrong: the Part has its own "## Result log" heading, as every Part has.

# 2. The walkthrough
- **The file without the Part and the one blank line before it:** equal to M's file, byte for byte (437,862 bytes).
- **The Part, with AO put back to AN:** equal to G's Part. It is 2040 bytes, sha256 ca3328e979124b390e173ac48052024e72f2607e8fcbd1f5a58c373e596b931f, computed by me and the same as the worker's.
- **Letters:** 41 Part headings at H, 40 on M. AO is used once and AN once. The letter P heads two Parts, on M as at H; that is main's own and older than this merge.
- **Places that name the piece's Part:** the Part itself and the comment at line 1141 of the fixtures file. Both say AO.
- **Places that name main's Part AN:** its own lines, and one line of main's form for the failed first look. That line gives 4198 bytes, which is main's Part, so it is right.
- **One form line is now wrong:** the two-keys form's closing amendment, see D-1. PLAN.yaml, the queue and CUT-STATE.md on main name neither Part.

# 3. The meeting places
Both sides changed three files; the other rows are files that read one another.

| Place | Do they agree? |
|---|---|
| `KNOWN-LIMITATIONS.md` | Yes. Against M only item 108 differs, and it equals G's. Items 107 and 113 equal main's. 96 items, no number twice. Item 108 names item 44, which stands. The references to 43 and 93, which are no items of this list, are main's own. Main's new texts in items 56, 107 and 113 say nothing against item 108 |
| `frontends/shell/MANUAL-WALKTHROUGH.md` | Yes, check 2 |
| `kernel/tests/manual_walkthrough_fixtures.rs` | Yes. Main's new generator and the piece's stand apart. 31 functions, none named twice; no `.parquet` name written twice |
| The Inspector after a failed first load (`App.tsx`) | Yes. `section.source` still renders `DescribeSummary` from `admitted.describe`. Main's change hides only the status bar's sentence, once the session has ended. The row comes from the describe reply and not from the load, so it stays after a failed load, and what it says stays true |
| `residencyStatus.ts`, `candidateArmSession.ts` | Yes. Neither side's change there reads `describe.source`; main changed no line that does |
| `kernel/tests/project_reopen_skp.rs` | Yes. Main's new test uses `SKP_VERSION` and no written-out literal |
| `vitest.config.ts` | Yes. Main's second project takes every test under `src` but five notice files, so the piece's shell tests still run |
| ADR-028 (main) and ADR-015 (the piece) | Yes. Different files and different subjects |

# 4. The protocol's literal
- `skp/0.21` stands in:
  - the constant in `protocol/skp/src/v0/mod.rs`;
  - `frontends/shell/src/skp/types.ts`;
  - `SKP-V0.md`, in its entry in section 8 and in the six sentences on the literal compared today;
  - the three conformance files and their README;
  - the twelve request fixtures and the shell's tests.
- Main's constant is `skp/0.20`. Main names 0.21 only as the unsupported future version; at H that row names 0.22.
- What is left of `skp/0.20` at H is history: the `name_in_file` texts, the dated entries, and one mutation comment. No code or test that came with main writes the old literal.

# 5. The figures
`git diff --shortstat` of H against M: 49 files, 1480 insertions, 148 deletions. Together 1628, against 1,527 declared.

# 6. The pull request's body
Every sentence not named here is true at H by what I read. The kernel and protocol tests (709) rest on the worker's report. So does the shell's count of 1902, but the CI job for the shell is green at this head too.

**B-1. Not exact: "recorded as such in the form's closing amendment: 1628 lines added plus removed at `2833e5c42` against main".** The amendment records 1629, at `960f3f02c`. Replace the whole paragraph with:

> **Over its size:** 1628 lines added plus removed at `2833e5c42` against main, of 1527 declared; most of it is tests. The form's closing amendment records the overrun, with 1629 at `960f3f02c`.

Clause check:
- 1628: check 5.
- 1527 and 1629: the form's Amendment 2, its class 8 paragraph.
- Most of it is tests: the test files alone are over 900 of the 1628 lines.

**B-2. Not yet true: "The Rust suites, at the same head: green on Windows and Ubuntu."** At my last look those jobs were running at this head. The words can stay if both end green; the body should not be put up with them before that. If either fails, the sentence and this verdict's condition fall.

**For `<NARROW6>`,** words that are true if D-1 is done first:

> The reviewer's narrow read of that merge: PASS WITH NOTES. Its notes were on this text and on the form's record, and are in both.

Add this report's path, as the other rows do.

None of these sentences is the human's wording. They can be applied with no re-gate.

# 7. Posture
- (a) docs/09: changes nothing. Neither side touches that document, and main brought no change to engine or kernel product code.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No file of `protocol/data-plane/` and neither ADR is in either side's change.
- (c) What the page may call, and `capabilities/`: changes nothing. No file under `frontends/shell/src-tauri/` is in either side's change. Main's `package.json` gains one e2e script line only.

# Findings by class
- **Correctness:** none.
- **Evidence:** none in the branch. B-2 is a condition on jobs still running.
- **Documentation, to fix before the merge, none blocks:** B-1, B-2 and D-1.

**D-1. The form's closing amendment names the wrong Part once this merges.** Amendment 2 gives "**The walkthrough's Part:** AN" with the old hash, and ends "Part AN of the walkthrough is that step." On main, Part AN is now the failed first look's. The amendment also stops at the second taking-in of main. It should not be rewritten. A third amendment on main, references only, would carry:
- main taken in at b847a1832 by 2833e5c42;
- the Part AO, 2040 bytes, with the sha256 of check 2, in the place of Amendment 2's AN;
- 1480 added and 148 removed, 1628 together, in 49 files;
- the walkthrough's row, 21 lines and not 22;
- this report and the worker's.

# Departures
- I read the pull request's checks on GitHub twice, read-only, because B-2 cannot be judged without them. I also read the heads of the branch and of main on the remote; the branch's equals H.
- `check1.mjs` counted headings of single rows as Parts and so printed repeated letters. `check2.mjs` counts Part headings alone, and its answer is the one in check 2.
- No build, no test run and no hold. The checkout was clean at the end.

Scripts, in D:/wt-data/twokeys-narrow6-1224/r:
- `check1.mjs`, sha256 b5c3f8826b89aa804f0efb5785e58835cb30230bb2b93e6cb5e063227dc858e6
- `check2.mjs`, sha256 cc921b41fe39ee6e550318728fddcbf7cf37684496601283db9b51bb4008ca56
- `kl.mjs`, sha256 7611c8ebd57e23649eabd4b650aa0b4034e9d0ec7c9cc6d7ed69dbf53f4c7acb

No call was refused.

---

*Filed by the custodian as it arrived, (9179 bytes, sha256 97be4599727eff375312a9f5b25e6e7efd3a59dcbc925228b662a690caee62b2). Its two corrections to the pull request's body are taken word for word, and its D-1 is Amendment 3 of the form.*
