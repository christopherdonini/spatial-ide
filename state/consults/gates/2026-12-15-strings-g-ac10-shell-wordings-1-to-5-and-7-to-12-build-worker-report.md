G-AC10 SHELL BUILD: PUBLISHED 3aa61263de73e4f234ce77d5eaf34534cf14241b; +79/-35 over 13 files; byte check exit 0; mutations as predicted 10 of 10; verify exit 0; cites exit 0

Base 330e4fec179c872f1e9cf847801829e20ae16785 (origin/main at the start; worktree D:/wt/gac10s, branch cut/strings-g-ac10-shell-wordings-1-to-5-and-7-to-12). Model: by my agent definition (Sonnet 5.5); no override, no handoff. Logs are in D:/wt-data/gac10s-build-1215/w (w-NN names).

**Numstat (working tree against base, step 5, w-08-checks.log).** 114 changed lines over 13 files, within the 140/14 ceiling:
- e2e/attributes.mjs 1/1; App.attributes.test.tsx 1/1; App.lateResult.test.tsx 1/1; values.test.ts 14/0; values.ts 4/3
- HoverReadoutView.test.tsx 5/3; HoverReadoutView.tsx 7/5; decodeBatch.test.ts 19/1; decodeBatch.ts 6/5
- FeatureTab.test.tsx 8/5; FeatureTab.tsx 9/7; TableTab.test.tsx 1/1; attributeBatchIpc.ts 3/2
- Only §7's files changed. App.tsx and console/surfaceRegistry.ts are equal at base and in the working tree. The FeatureTab.tsx header line is at line 35, with a " *" line before it and " */" after.
- [P6 placeholder] marks, base to tree: values.ts 2 to 0 (strings 4, 10); HoverReadoutView.tsx 1 to 0 (11); decodeBatch.ts 3 to 1 (8, 9); FeatureTab.tsx 7 to 3 (1, 2, 3's join, 7).
- Tests: e2e 1 to 0 (4); App.attributes.test.tsx 1 to 0 (3a); FeatureTab.test.tsx 9 to 8 (3); TableTab.test.tsx 6 to 5 (4); App.lateResult.test.tsx unchanged at 1.
- Step 5's script printed "?" beside the test files because it only named product files; the strings are as stated here.

**Byte check (§4.4), w-06-bytecheck.log, exit 0, "BYTE CHECK: ALL PASS".** Every line printed OK:
- Part 1: strings 1, 2, 4, 7, 11, 12, plus the templates of 3a, 3b, the join, 8, 9 and 10 outside their slots.
- Part 2: 14 test and e2e literals, incl. the whole-message ones for 8 (three rendered lists), 9 and 10.
- Part 3: no [P6 placeholder] left in the ten places or the e2e line.
- The first byte-check run (w-05) stopped on my script's own anchor bug: the same assertion text appears twice in decodeBatch.test.ts. The corrected script is w-04b-bytecheck.mjs, and its log is w-06.

**Step 2 texts** (w/t/, by w-02-texts.mjs; every New from block iii equals the form's §0.2 New, checked in the script). Names, sizes in bytes, sha256:
- n01 47 79460c43978b8f28e4e835c091bedb6c7a0ea9d4a782747e2dbaca4bdfa8e753
- n02 109 61fbd019cfeaf3296f7d32de7c2f41701cf7964d7bc823ff1236866190ea47c5 (U+2019 twice)
- n03 161 30b1583b405fda1aee91d06e1b997c81461e563f01120f1b0571f2b4818ac1b2
- n03a 41 7c81409b6d6a1fb0cf6a790be0547d916215638e00111664000df2d72e819001
- n03b 86 837b7a5953c4966f844cf927c6a8bd9a42c8f694bb9c2e3c0e160a133686bd40
- n04 17 5c984aa56cbd798073e7ee37150805027d235b05fd7311a37ce0e7918dd24bbd
- n07 10 4b0ed88f7d99420fb3ba2c68e20992280f6dcac4afaf32da17bee89c656c2ccf
- n08 199 cc92158a22a722d3028ada2d1968535758cd482fb0781f545b8aefe0b24aa6cf (U+2026 three times)
- n09 79 4995349a66da3869adf2be55d3c383ae874713759009f5ea2f39bc63728ebfaa
- n10 71 8e852013434bc4a97d6e14102e82546ea1c97549cd6ce109cd4d646460c51600
- n11 147 ee6a80d16af24448409b42fd5f1f04568ce670657ec68cc713519e580d81e24e
- n12 47 02e17b7d8562ab406e9850a20c5b4b067acc960f26a1a5b363a6c23bd8fea67b
- Comment texts c01 to c08 and the Old comments are in w/t too; the full list with sizes and hashes is in w-02-texts.log. The fence-extracted Olds were used as the exact-once anchors for the comment replacements.
- The change script w-03-change.mjs found each Old exactly once or refused. Its first run stopped before writing anything, because my own special-character guard rejected New 3's backticks; I fixed the guard and reran.

**Hunks.** The full diff is D:/wt-data/gac10s-build-1215/w/w-16-diff.txt (358 lines); `git -C D:/wt/gac10s diff 330e4fec179c872f1e9cf847801829e20ae16785 HEAD` gives the same. Changed lines in summary (the file has them verbatim):
- FeatureTab.tsx: literals 1, 2, 7 and 12; the two `unprojectedLine` parts (3a `Fields not shown in this view: ${summary.notProjected.join(", ")}.`, 3b `Additional fields left out: ${summary.leftOut}. The map can show up to ${ATTRIBUTE_PROJECTION_MAX} attribute fields at a time.`) and the return `parts.join(" ")`; plus ` *` and the c01 header line before ` */`.
- values.ts: marker 4 and its doc; readCell comment plus the throw with `${String(type)}`.
- decodeBatch.ts: the doc's last two lines; message 8 as two template lines; message 9 with a "// The message:" comment above it.
- HoverReadoutView.tsx: literal 11, the doc line and the five-line branch comment.
- Tests: the §4.2 lines, the e2e literal, the §2.3 doc comment, and the "names the lost watch" messages now read "verbatim".

**Tests changed or added, by name:**
- Changed:
  - `the notice and the last-click line name each end reason in their own words`
  - `PA-R1: shows every projected column in declared order, the NULL marker, the not-projected line, and the not-held and no-column states` (plus an added aria-label assertion and an added part (b) alone assertion with leftOut 1)
  - `a session-ended readout names its reason: coverage-lost and source-changed each their own sentence, no id in either`
  - `a session ended by the real dataset_session_ended route for coverage-lost names coverage-lost in the hover readout, the notice, the status bar item and the last click`
  - `PA-R2: the pinned feature keeps its values after its batch is superseded`
  - `the rows come from the stream's decoded batches, NULLs show their marker, and the second and third scopes list the selection`
  - `PA-U3: reads the columns after geometry in declared order, co-indexed with ids, off a copy; a mismatch is refused by name` (try/catch, then `toBe` on the whole caught message)
- Added:
  - `PA-U3b: a projected column of a type the shell does not read is refused with its name and its type`
  - `readRow refuses a value of a type it does not read, naming the type`
  - Each has a RECORDED MUTATION comment (M-9 and M-10) with no commit id. The assertions added inside PA-R1 carry none, because its existing RECORDED MUTATION comment had to stay byte for byte.
- The Float16 column is built by a new `float16` kind in testUtils/attributeBatchIpc.ts. Its rendered type is `Float16`: PA-U3b's message is `Cannot read attribute field "h": the map does not support its type (Float16).` The values.test.ts test builds its block over the same kind.

**Mutations at head 3aa61263de73e4f234ce77d5eaf34534cf14241b.** Each was applied, the named test files run with vitest (exit 1 each), then restored. The sha256 before equals the sha256 after in every row, and the porcelain is empty after them. Failures by test name, at the assertion (the log's own line, text shortened by vitest):

| id | file mutated (sha before = after) | log | failing test and assertion |
|---|---|---|---|
| M-1 | FeatureTab.tsx 17c74a72… | w-12-M-1.log | `PA-R1: …`; expected '[P6 placeholder] No attribute column …' to be 'No attribute fields are shown for thi…' |
| M-2 | FeatureTab.tsx | w-12-M-2.log | `PA-R1: …`; expected '[P6 placeholder] Attributes are not h…' to be 'This feature’s attributes aren’t avai…' |
| M-3 | FeatureTab.tsx | w-12-M-3.log | `PA-R1: …`; "part (b) alone: expected null to be 'Additional fields left out: 1. The ma…'" |
| M-4 | values.ts 0b2baa1e… | w-12-M-4.log | `the rows come from the stream's decoded batches, NULLs show their marker, and the second and third scopes list the selection`; expected [ '1', 'north', '2', …(1) ] to deeply equal [ … ] |
| M-7 | FeatureTab.tsx | w-12-M-7.log | `PA-R1: …`; expected '[P6 placeholder] Attributes' to be 'Attributes' |
| M-8 | decodeBatch.ts 807ad43e… | w-14-M-8.log | `PA-U3: …`; "the whole message, verbatim: expected '[P6 placeholder] batch schema names a…' to be 'Cannot read this batch safely. Its at…'" |
| M-9 | decodeBatch.ts | w-12-M-9.log | `PA-U3b: …`; "the whole message, verbatim: expected '[P6 placeholder] attribute column \"h\"…' to be 'Cannot read attribute field \"h\": the …'" |
| M-10 | values.ts | w-12-M-10.log | `readRow refuses a value of a type it does not read, naming the type`; "the whole message, verbatim: expected '[P6 placeholder] attribute column of …' to be 'Cannot read this attribute value: the…'" |
| M-11 | HoverReadoutView.tsx 08902b2b… | w-12-M-11.log | `a session-ended readout names its reason: …` ("the coverage-lost readout verbatim"); `the notice and the last-click line name each end reason in their own words` ("the coverage-lost last-click line verbatim") |
| M-12 | FeatureTab.tsx | w-12-M-12.log | `the notice and the last-click line name each end reason in their own words` ("the coverage-lost notice"); the `App.lateResult.test.tsx` coverage-lost test ("the notice verbatim: expected … to contain 'the app could no longer monitor the s…'") |

- The full sha256 values are in w-13-mutations.log and w-15-m8.log. M-3's assertion is the part-(b)-alone line, as §4.3 asks.
- M-8 in the first pass (w-12-mutations.mjs) did not run: my script's base prefix matched two lines. I fixed the prefix and ran M-8 alone as w-14-mutation-m8.mjs; the hold and run are w-15-m8.log, with the restore check inside.
- No mutation was committed.

**Other heavy runs:**
- Steps 1 and 2: `npm ci` in renderer/bundle-viewer (w-01-ci-bv.log) and in frontends/shell (w-03-ci-shell.log), each rc=0, porcelain empty after.
- Step 1c: `npm run build` (w-04-build.log), rc=0.
- Step 6: `npm run verify` (w-09-verify.log), rc=0, 141 test files and 1767 tests passed. Porcelain showed only the 13 files before the commit.
- Mutation runs: w-13-mutations.log (rc=0, 9 runs plus the failed M-8 setup) and w-15-m8.log (rc=0).

**Cite check** (w-11-cites.log): the last line reads "verify:cites PASS — every rooted (in-tree) path:line reference across 5433 file(s) resolves. (307 loose reference(s) advised above.)", then rc=0.

**After the publish:** `git status --porcelain` is empty. `git ls-remote` prints `3aa61263de73e4f234ce77d5eaf34534cf14241b	refs/heads/cut/strings-g-ac10-shell-wordings-1-to-5-and-7-to-12`. No pull request was opened.

**df -m (D free / C free):** at the start 221947 / 42191; after step 1 221721 / 42184; at the end 220092 / 42143. All above the floors.

**Files read:**
- The form (whole).
- Block iii lines 56 to 80 (by script and by sed).
- The 12 changed files plus attributeBatchIpc.ts.
- HoverReadoutView.test.tsx, FeatureTab.test.tsx, App.attributes.test.tsx, App.lateResult.test.tsx and decodeBatch.test.ts, in parts.
- My own logs.

**Paths I needed and was not given:** none.

**Departures from the brief or form:**
- None in substance. The form's Amendment 1 item 4 (D-6) has no source comment, as asked.
- I pre-checked the working tree for CR bytes (the files are LF, per git ls-files --eol), and my change script refuses CR.
- The PA-R1 added assertions carry no RECORDED MUTATION comment of their own (the existing one stays untouched).
- I built the Float16 column through the new `float16` kind in attributeBatchIpc.ts, which §4.2 allows (file 13 of §7).
- Not run by me, by the brief's rule: the e2e suite of §4.5.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-ac10-shell-wordings-1-to-5-and-7-to-12-build-worker-report.md

No call was refused.
