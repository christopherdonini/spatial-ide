# frontends/shell: the fourteen strings of `FeatureTab.tsx` and `ToolSwitch.tsx` lose their P6 mark (p6-marks-feature-tab-and-tool-switch) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any code, per the short-form discipline; append-only once committed. Drafted by the custodian at main 4316ca78968b9e69d9a73e261a447de81697c6c0. Everything below is paraphrase unless it is marked verbatim; each verbatim span is byte-copied by script from main at that commit. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: the human's block (v) answer, which moved the table's rows 165 to 167, 170 to 180 and 182 to 187 to set A, read by ADV-2026-12-06-06 item 3 as their yes to each string as it stands without its mark (named for the human to overturn); ADV-2026-12-06-06 item 4, the piece's shape; ADV-2026-12-06-10 item 1, the fourteen rows of these two files now, as listed.
Scope: `frontends/shell/src/feature/FeatureTab.tsx`, `frontends/shell/src/feature/ToolSwitch.tsx`, `frontends/shell/src/feature/FeatureTab.test.tsx` and `frontends/shell/src/App.selection.test.tsx`, 4 files; declared line budget 50, each a line changed in place: the fourteen source lines and the 9 test lines below.
Change: on each of the fourteen lines the mark `[P6 placeholder]` and the one space after it go, and no other character changes; on each of the 9 test lines the same mark goes from the expected string, and no other character changes.
Tests+mutation: the 9 test lines are the comparisons, changed with the strings. M-1: the mark is put back on row 170's line in `FeatureTab.tsx` alone; the two tests that compare that line (one in each test file) must fail; then it is reverted, with the file's sha256 equal to the head's. Seen before the commit.
Out-of-scope: no ADR, no security posture, no wire or MCP surface, no stated guarantee; no CRS, persistence or seam; no wording beyond the mark; the six rows of `StudioLayout.tsx` (a second piece behind a17db128, ADV-2026-12-06-10 item 2); rows 168, 169 and 181, which stay in set B (ADV-2026-12-06-06 item 3).

## The facts at the base

- **The fourteen lines and their New** are the rows 165 to 167 and 170 to 180 of the custodian's listing, filed on main: `state/consults/2026-12-06-the-twenty-strings-of-adv-2026-12-06-06-their-old-and-new-by-script-and-the-branches-custodian-listing.md` (10882 bytes, sha256 4127aa908235a7b1959ee41c37c535690f4ebeabb8abe4af532ac6ddc8d741cc at 4316ca78). Each New is its Old without the mark and the space after it. At main each row's line still holds the mark once, checked by script: 165 at FeatureTab:52, 166 at FeatureTab:53, 167 at FeatureTab:54, 170 at FeatureTab:101, 171 at FeatureTab:118, 172 at FeatureTab:122, 173 at FeatureTab:156, 174 at FeatureTab:158, 175 at FeatureTab:171, 176 at FeatureTab:174, 177 at FeatureTab:177, 178 at FeatureTab:192, 179 at ToolSwitch:46, 180 at ToolSwitch:65.
- **Marks per file at main,** by script: `FeatureTab.tsx` 18, `ToolSwitch.tsx` 3. After the piece: 6 and 1. The marks that stay are other strings, not in this piece.
- **The test lines that compare one of the fourteen with the mark,** found by script (a line holding the mark and one of the fourteen's words, not a comment): FeatureTab.test.tsx:134, FeatureTab.test.tsx:168, FeatureTab.test.tsx:169, FeatureTab.test.tsx:193, FeatureTab.test.tsx:206, FeatureTab.test.tsx:209, FeatureTab.test.tsx:212, FeatureTab.test.tsx:224, App.selection.test.tsx:622. Verbatim, each without its leading indentation:

```
expect(line({ kind: "nothing" })).toBe("[P6 placeholder] Last click: no feature there.");
expect(text(".feature-outside-view")).toBe("[P6 placeholder] Outside the view: 2");
expect(text(".feature-in-view-not-drawn")).toBe("[P6 placeholder] In the view, not drawn: 1");
expect(text(".feature-scope")).toBe("[P6 placeholder] Zoom to selection acts on: Selected, ignoring filter");
"[P6 placeholder] The selection ended: 5 selected features were dropped, because the source file changed."
"[P6 placeholder] The selection ended: 1 selected feature was dropped, because a dataset was opened."
"[P6 placeholder] The selection holds at most 10000 features: this one was not added."
"[P6 placeholder] The selection ended: 2 selected features were dropped, because the source watch lost coverage of the file."
expect(text(".feature-last-click")).toBe("[P6 placeholder] Last click: no feature there.");
```

- **Lines that compare without the mark** stay as they are: two `toContain` checks in `FeatureTab.test.tsx` (on `Drawn in the view` and `No feature is inspected`), which hold before and after.
- **Comments that quote an observed failure** with the mark (in `FeatureTab.test.tsx`, `App.lateResult.test.tsx` and `App.selection.test.tsx`) are records of past mutation runs; they stay as they are.
- **No document or suite** quotes one of the fourteen with the mark outside `state/` records, by `git grep` at main: no line in `frontends/shell/MANUAL-WALKTHROUGH.md`, the e2e suites or `scripts/`. No aria-label of the four is used as a query by a test or a suite.
- **Held branches:** by the custodian's script at main 4316ca78, no unmerged cut branch, local or remote (22 distinct tips), changes any of the four files. The held-branch rule of the human's message of 2026-11-23 is therefore not engaged.

## The checks, the class and the claims

- **The shell's own checks.** At the head, in a fresh worktree on D: whose build output stays on D:, run inside one shared hold with a bound of 30 minutes: `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`; then `npm run verify` in `frontends/shell`. Each step's exit code and its start and end by `date -u` are logged. At the bound, or on a non-zero exit, the work stops and goes to the advisor.
- **CI:** the pull request's `Product CI — shell` run is named by its run id in the merge request.
- **The class:** the five-line form and the reviewer alone (ADV-2026-12-06-06 item 4). Size: 46 changed lines (23 inserted, 23 deleted), against a declared budget of 50 and §21c's 150 lines and 8 files. Past 50 it is a class 6 amendment with the Scope not edited; past 150 the work stops and goes to the advisor.
- **Budget:** 30 minutes, the node's.
- **May claim:** that the fourteen strings show without the mark, each as the listing gives its New, and that the tests compare the new strings.
- **May not claim:** any change of wording beyond the mark; anything about the six rows of `StudioLayout.tsx` or the rows left in set B; any duration, rate or performance.
- **Posture** (ADV-2026-11-29-06 item 2). The posture is each gate's.
  - The custodian's reading of the paths: the piece touches no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, adds no command and admits nothing on the data plane.
  - The custodian did not read docs/09, ADR-019 or ADR-020 for this form.
  - The reviewer gives the three sentences. A "changes" or a "cannot say" brings the piece to the human.
- **The merge request** carries: the `Product CI — shell` run by its id, with its conclusion; the commit of main the branch was cut from; the fourteen new lines, byte-copied from the head and marked so; the reviewer's gate, by its path and gate-log row.

## Amendment 1, 2026-12-06: the gate finding D-1 applied (ADV-2026-12-06-12 item 1)

- **Cause:** the reviewer gate, attempt 1, at 80cab27c (`state/consults/gates/2026-12-06-p6-marks-feature-tab-and-tool-switch-gate-at-80cab27c-reviewer.md`, finding D-1). The last sentence of the Labels paragraph in the module doc comment of `frontends/shell/src/feature/FeatureTab.tsx` is untrue at the head, because twelve of the strings it covers no longer carry the mark.
- **The change:** a worker replaces that one comment line with the gate New, byte for byte as the gate report gives its Old and New. Nothing else changes.
- **The departure:** that line lies outside the Change line above, which allows no character beyond the mark, and outside the Out-of-scope line, which excludes wording beyond the mark. It is made under ADV-2026-12-06-12 item 1, with the gate finding as its cause.
- **The size:** 47 changed lines, 24 inserted and 24 deleted, against the budget of 50.
- **No narrow read** (ADV-2026-12-06-12 item 1): at the merge check the advisor compares the new commit with the gate New by script and checks that the diff from 80cab27c is that one line.
- **D-2:** the merge request cites the gate check 5 for the sha256 return, not the worker records.
- **The merge request** comes when the pull request runs at the new head are green.

## Amendment 2, 2026-12-06: the closing amendment

- **Head:** d848590f3e851542983bdd3c05487f2abbd2a862 on cut/p6-marks-feature-tab-and-tool-switch, PR 395, from main 02405a3bea7b0ac266b303768bc57cdf5d506d9c.
- **The size, corrected:** 48 changed lines, 24 inserted and 24 deleted, by git diff --numstat from 02405a3b to d848590f, within the budget of 50. Amendment 1 gave 47, copied from the gate report; the sum of its own two figures is 48.
- **The D-1 line:** one line of FeatureTab.tsx, 1 inserted and 1 deleted from 80cab27c; the worker report `state/consults/2026-12-06-p6-marks-d-1-worker-report.md`.
- **The gate:** `state/consults/gates/2026-12-06-p6-marks-feature-tab-and-tool-switch-gate-at-80cab27c-reviewer.md`, row 1022 of `state/gate-log.json` (reviewer, attempt 1, PASS WITH NOTES). D-2: the sha256 return rests on the gate check 5.
- **CI at d848590f,** every run success: DCO sign-off 47603247598; Exposure scan 47603247633; Ported notices 47603243933 and 47603247588; Product CI — shell 47603243998 and 47603247617.
