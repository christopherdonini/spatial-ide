REPAIR A, THE WORDS: PUBLISHED 01afe060e58bee6ba591b4a8e2011f816f011c13; main d6792c344 taken in, conflicts 0; the piece's lines unchanged yes; item 113 4918 bytes, the Part AN 4198 bytes, the note 2038 bytes, each as fenced yes; code lines changed 0; typecheck 0; shell suite 1895 of 1895 (152 of 152 files); cites 0, quotes 1 (5 FAIL lines, identical on main, none mine), test-claims 0, verify-mutation 1 (one MISS, the expected ignored generator); size 904 lines (829 added, 75 removed) in 18 files; floors held yes

This replaces my earlier STOPPED report.

**Commits**
- f7cf3154c `chore: main taken in, d6792c344 (project-session-no-way-to-try-again-after-a-first-look-failed-before-any-batch)`
- e74883d7c `docs: a failed first load: item 113, the walkthrough's Part and four comments, in the words after both build gates (project-session-no-way-to-try-again-after-a-first-look-failed-before-any-batch)`
- 01afe060e `docs: ADR-028's note on a failed first look (project-session-no-way-to-try-again-after-a-first-look-failed-before-any-batch)`
- The pushed branch cut/a-failed-first-look is at 01afe060e58bee6ba591b4a8e2011f816f011c13, and `git ls-remote` gives the same hash as the local head. `git status --porcelain` is empty. No pull request was opened.

**Step 1 (merge, 0 conflicts)**
- The piece's `git diff -U0` lines (without `index `, `+++`, `---`, `@@`) are byte-identical from the old merge base 2b025fd5f8099ee463084bbc71ff5d0cdb8eaa27 to the old head and from main to the merged tree, 66407 bytes each. The file set is the same, 15 files.
- KNOWN-LIMITATIONS.md equalled main's at the merge, and no lockfile differs from main's.
- `git diff --cached --check d6792c344859c3e608575b2bc6ba1b339902fd0e` exits 0.

**Step 2 (script w-03-words.mjs, output in w-03-out.txt; sizes and sha256 are as the ruling gives them)**
- Item 113 is 4918 bytes, and 3118 without its comment. Main's item 113 with its comment measured 4256 bytes.
- The Part is 4198 bytes in 27 lines. No Part AN stood on main (the highest was AM), so the letters AN stand as given.
- Item 56's clause stood once, and its visible text is unchanged. The one changed line outside item 113 is item 56's comment line. Item 107 and every other item are untouched.
- The three source comments (D1, D2 twice) and RS-F2's four moved lines are in, with no word changed. Changed lines in the two source files that are not comments: 0. Each changed line begins with `//`, `*` or `/*`.

**Step 3**
- The ADR-028 note is appended after one empty line, 2038 bytes with its 169-byte heading. 2040 bytes were added and no line was removed. The old file is a prefix of the new one.
- `git diff --check d6792c344859c3e608575b2bc6ba1b339902fd0e HEAD` exits 0.

**Step 4** (logs in D:/wt-data/firstlook-a-words-1224/w)
- In one hold, with the floor script first and again last, `npm run build` exited 0, `npx tsc --noEmit` exited 0, and `npx vitest run` exited 0. The suite ran 152 files and 1895 tests, all passed. No `npm ci` was needed, since no lockfile changed. The noticeDeterminism test did not run past its limit. Logs: `w-07-build.log`, `w-07-tsc.log`, `w-07-vitest.log`, `w-07-rcs.txt`.
- Hold lines (`m-02-hold.txt`): MACHINE_HOLD shared ... affinity=FFFF, then `/c above floor`, `/d above floor`, twice. `floor-after rc=0`, then MACHINE_RELEASED.
- `verify-cites.mjs` exited 0 (`w-08-cites.log`). It printed "verify:cites PASS" and advised 329 loose references.
- `verify-quotes.mjs`, run on `residencyStatus.test.ts` and `candidateArmSession.ts` as absolute paths, exited 1 (`w-09-quotes.log`). It found 5 "quote not found" lines in `residencyStatus.test.ts`, at the line numbers 11, 75, 91 and 125, in lines before this piece's changes. A run of the same tool on the same two files on main's checkout, D:/wt/read-main-d6792c34, also found 5. I did not edit anything for it.
- `verify-test-claims.mjs` exited 0 (`w-10-claims.log`). All 1489 claimed tests across 427 files exist or are planned, superseded or withdrawn.
- `verify-mutation.mjs --base d6792c344859c3e608575b2bc6ba1b339902fd0e --head 01afe060e58bee6ba591b4a8e2011f816f011c13` exited 1 (`w-11-mut.log`). It reports 1 of 18 new tests with no recorded mutation naming them. That test is `generate_the_broken_first_row_fixture` at `kernel/tests/manual_walkthrough_fixtures.rs:1059`, the ignored generator, as expected. The tool at this head's commit checks that a mutation is recorded and runs none.

**Step 6, figures**
- d6792c344859c3e608575b2bc6ba1b339902fd0e...HEAD has 18 files changed, 829 insertions and 75 deletions, 904 lines in all.
- The two words commits alone (e74883d7c and 01afe060e) have 5 files, 47 added and 15 removed, 62 lines in all.
  - KNOWN-LIMITATIONS.md: 8 added, 8 removed.
  - docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md: 4 added.
  - frontends/shell/MANUAL-WALKTHROUGH.md: 28 added.
  - frontends/shell/src/residency/candidateArmSession.ts: 3 added, 3 removed.
  - frontends/shell/src/residency/residencyStatus.test.ts: 4 added, 4 removed.

**Departures**
- At step 1 the brief's check of the merged tree (`git diff --cached --check` with no base) exited 2 on main's own trailing whitespace in `state/consults/gates/2026-12-24-v0-2-twin-4-the-fit-after-a-move-is-planned-form-gate-reviewer.md`. I stopped; the coordinator ruled the check is against main, where it exits 0.
- The floor stop, in one line: the first hold ended at the floor script with exit 95, D: under its floor, and the retry after the custodian cleared space held.
- The brief's call form `verify-mutation.mjs <base> <head>` is refused by the tool at this head, which takes `--base` and `--head`, so I used those.
- One inference on the coordinator's placement for item 56: the words went in as "reads as FIRST_LOOK_FAILED_NO_FRAME_TEXT or, in an open that came from a project, as FIRST_LOOK_FAILED_NO_FRAME_PROJECT_TEXT without a grid frame".
- I kept the D3 lines' indent at 2 spaces, as the `it` line has.

REPORT PATH: state/consults/gates/2026-12-24-a-failed-first-look-the-three-untrue-sentences-words-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (6103 bytes, sha256 c96d86d28ebf7b6d2815bcdb5cdb08dd46e69e0e423ef851eea854ac209f849c). Two earlier hand-backs of the same worker, one at its first hold's floor stop and one before its last checks had ended, are replaced by this one, as it says. The stop at the whitespace check came from the custodian's brief, which named the wrong base for that check. The custodian counted the files and lines again at the published head and found the worker's figures.
