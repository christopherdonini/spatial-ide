BLOCK V TWIN DRAFTED ON release/v0.2 bb02c039: strings found 20 of 20 (same as main 20, differ 0, missing 0); places 12; header clauses untrue 0; files 7; lines about 135; open points 5

Read at: release/v0.2 @ bb02c0390837c99e6bdeff5b9cbea300456832f0 (D:/wt/read-v02-blockv-1218) and main @ a781fc0607e059db731933b2853c2363da7669fc (D:/wt/read-main-1218a). This is the architect's draft, not the human's words. Everything here is paraphrase except the fenced code lines and text marked verbatim. I compared the fenced lines by reading, not by script. The custodian's span check must confirm them byte for byte.

**Correctness, found in the drafting.** The words test of PR 399 does not compile on the branch as main has it. The branch's `StudioLayoutProps` has no `attentionOthers` prop. The branch's `Slots` (`contributions.ts`, `SlotId`) holds `attention.sessionEnded`, `attention.canvasRefusal` and `attention.viewportRefusal`, not `attention.top`. The branch's `tsconfig.json` includes `src`, and `npm run verify` begins with `tsc --noEmit`. So main's bytes would fail the typecheck. The twin writes the test against the branch's actual interface (open point 2). By the human's seam rule, a test that encodes main's interface on this branch would be a gate failure.

---

## 1. The twenty strings

Row numbers are the custodian's listing's rows, as main's form p6-marks-feature-tab-and-tool-switch maps them in "The facts at the base". Each string below is shown without its code delimiters (quotes, backticks or JSX tags). "Same" means that main's '-' line in the diff and the branch's line carry the same string bytes. The New is the branch's Old with `[P6 placeholder] ` removed (17 bytes); the script computes the sizes.

**`frontends/shell/src/feature/FeatureTab.tsx`**, in this order: rows 165, 166 and 167 (`STATUS_TEXT`: `drawn`, `"outside-view"`, `"in-view-not-drawn"`); 170 (`lastClickLine`, case `"nothing"`); 171 (`noticeText`, the refused return); 172 (`noticeText`, the ended return); 173 (`FeatureTab`, the `aria-label` of `section.feature-inspected`); 174 (`p.feature-empty`); 175 (the `aria-label` of `section.feature-selection`); 176 (`p.feature-outside-view`); 177 (`p.feature-in-view-not-drawn`); 178 (`p.feature-scope`).

Branch Old, verbatim:
```
[P6 placeholder] Drawn in the view.
[P6 placeholder] Not drawn: outside the view.
[P6 placeholder] Not drawn: in the view.
[P6 placeholder] Last click: no feature there.
[P6 placeholder] The selection holds at most ${notice.refusal.max} features: this one was not added.
[P6 placeholder] The selection ended: ${dropped}, because ${because}.
[P6 placeholder] Inspected feature
[P6 placeholder] No feature is inspected.
[P6 placeholder] Selection
[P6 placeholder] Outside the view: ${counts.outsideView}
[P6 placeholder] In the view, not drawn: ${counts.inViewNotDrawn}
[P6 placeholder] ${zoom.label} acts on: ${zoom.scopeWords}
```
Main's Old before PR 395, from the '-' lines of pr395-net.diff, verbatim:
```
[P6 placeholder] Drawn in the view.
[P6 placeholder] Not drawn: outside the view.
[P6 placeholder] Not drawn: in the view.
[P6 placeholder] Last click: no feature there.
[P6 placeholder] The selection holds at most ${notice.refusal.max} features: this one was not added.
[P6 placeholder] The selection ended: ${dropped}, because ${because}.
[P6 placeholder] Inspected feature
[P6 placeholder] No feature is inspected.
[P6 placeholder] Selection
[P6 placeholder] Outside the view: ${counts.outsideView}
[P6 placeholder] In the view, not drawn: ${counts.inViewNotDrawn}
[P6 placeholder] ${zoom.label} acts on: ${zoom.scopeWords}
```
All twelve are the same, and the whole lines are the same, indentation included. New:
```
Drawn in the view.
Not drawn: outside the view.
Not drawn: in the view.
Last click: no feature there.
The selection holds at most ${notice.refusal.max} features: this one was not added.
The selection ended: ${dropped}, because ${because}.
Inspected feature
No feature is inspected.
Selection
Outside the view: ${counts.outsideView}
In the view, not drawn: ${counts.inViewNotDrawn}
${zoom.label} acts on: ${zoom.scopeWords}
```
One note on row 172. Its reason slot, `ENDED_BECAUSE["coverage-lost"]`, holds AC10 wording 12 on the branch (PR 442) and also on main. That slot is not part of this string, and the frame is the same.

**`frontends/shell/src/feature/ToolSwitch.tsx`**, `ToolSwitch`: row 179 (the `aria-label` of `div.tool-switch`) and row 180 (the `aria-label` of `div.tool-switch-modes`). Branch Old and main's Old (the diff's '-' lines) are the same, verbatim:
```
[P6 placeholder] Map tool
[P6 placeholder] Selection mode
```
New: `Map tool`, `Selection mode`. The whole lines are the same.

**`frontends/shell/src/layout/StudioLayout.tsx`**, `StudioLayout`: row 182 (`emptyInspectorText`, `p.inspector-empty`); 183 (the text of the `top-bar-toggle` button); 184, 186 and 187 (the `label` argument of `splitter("layers"…)`, `splitter("inspector"…)` and `splitter("activity"…)`); 185 (the `aria-label` of `section.attention-strip`). Branch Old, in order 182 to 187, verbatim:
```
[P6 placeholder] Nothing to show until a dataset is on the map.
[P6 placeholder] ${entry.label} (${shortcutLabel(entry.chord, platform)})
[P6 placeholder] Resize Layers
[P6 placeholder] Attention
[P6 placeholder] Resize Inspector
[P6 placeholder] Resize Activity
```
Main's Old, from the '-' lines of pr399-net.diff, is the same six strings, verbatim:
```
[P6 placeholder] Nothing to show until a dataset is on the map.
[P6 placeholder] ${entry.label} (${shortcutLabel(entry.chord, platform)})
[P6 placeholder] Resize Layers
[P6 placeholder] Attention
[P6 placeholder] Resize Inspector
[P6 placeholder] Resize Activity
```
New: the same six without the mark. Row 185's whole line differs outside the string: the branch has `hidden={!attentionHasItems}` where main had `hidden={!attentionHasItems && attentionOthers === 0}`. The branch's New line, verbatim:
```
      <section className="attention-strip" aria-label="Attention" hidden={!attentionHasItems}>
```
**Result: 20 found, 20 the same, 0 with other words, 0 missing. Nothing goes to the advisor under the "other words" rule.**

## 2. The places on the branch

**Test lines that change.** There are 9, as on main, and each loses the mark from its expected string only:
- `FeatureTab.test.tsx`, "the last-click line names the clicked feature, the pinned one it kept, and the two refusals in HoverReadoutView's own texts": the `{ kind: "nothing" }` expectation becomes `Last click: no feature there.`
- The same file, "shows Selected, ignoring filter always, and each split only when it is known, with no reason": two expectations, which become `Outside the view: 2` and `In the view, not drawn: 1`.
- "states Zoom to selection's scope in the plan's words": becomes `Zoom to selection acts on: Selected, ignoring filter`.
- "the notice names the count dropped and which of the two ended the selection, or the ceiling, and none when there is none": three literals (source-changed 5, reopened 1, ceiling 10000).
- "the notice and the last-click line name each end reason in their own words": the coverage-lost literal. On the branch its Old is `[P6 placeholder] The selection ended: 2 selected features were dropped, because the app could no longer monitor the source file.` PR 395's '-' line carried the earlier reason words ("the source watch lost coverage of the file"), so the test line differs but the string does not. The New equals main's current line, verified by Grep at a781fc06.
- `App.selection.test.tsx`, "RB13: a click on nothing leaves the selection unchanged in every Select mode, and in Navigate clears an unpinned inspection and keeps a pinned one": its last expectation.

**Comparisons that stay true** with or without the mark: the `toContain` checks in "with nothing inspected there is no id line and no Pin" and in "states whether the inspected feature is drawn…". The `toContain` checks on the notice in RB4 and in `App.lateResult.test.tsx` also stay true, and so does `.selection-ended` toBe `.feature-notice`.

**e2e.** `e2e/selection.mjs` reads the counts by their trailing digits and the notice by `includes`, so the mark does not matter to it. No suite quotes or queries any of the twenty by its words. `e2e/layout.mjs` and `e2e/table.mjs` select by class or by `aria-controls` only.

**PR 399's words test** (`StudioLayout.words.test.tsx`) is not on the branch. It does not apply as main has it (see the Correctness finding above):
- (i) `NO_SLOTS` must carry the branch's three attention slots, as the branch's own `StudioLayout.test.tsx` does;
- (ii) the render must drop `attentionOthers={0}`;
- (iii) main's dated OBSERVED lines name main's base d05e51dd and so are untrue on the branch;
- (iv) its header names `governance/forms/frontends/P6-MARKS-STUDIO-LAYOUT-PREREGISTRATION.md`, which is not in the branch's tree (open point 3).

The test's six assertions hold against the branch's code:
- the toggle entries in `actionRegistry.ts` have the same labels and chords as main's;
- `Splitter` in `regionParts.tsx` sets `aria-label={label}`;
- empty slots render three `.inspector-empty` elements, as the branch's `StudioLayout.test.tsx` asserts.

**Walkthrough row U10** (Part U, `MANUAL-WALKTHROUGH.md`). Its text on the branch equals main's text before PR 399. It describes the strings without quoting them. Old span, then New span, byte-copied as main's studio-layout form gives them in Amendment 1 item 3:
```text
Each starts with `[P6 placeholder]`: the three toggle labels in the top bar, the empty-Inspector text, the Export section's one-line purpose, the three splitter labels, the attention strip's landmark name, the watcher item in the status bar, and the statements of the seven new layout rows in the Console
```
```text
Each starts with `[P6 placeholder]`: the Export section's one-line purpose, the watcher item in the status bar, and the statements of the seven new layout rows in the Console
```
The New is true on the branch:
- the `publish-purpose` paragraph of `PublishPanel.tsx` carries the mark;
- the source-watch text of `statusItems.ts` (`watcherStatusText`) carries it;
- all seven `layout.*` statements in `surfaceRegistry.ts` carry it.

U10's result log on the branch is blank and stays blank.

**Rows 168, 169 and 181.** These are rows of the strings listing, not walkthrough rows; the walkthrough has no rows with those numbers.
- Rows 168 and 169 are the two `feature`-case template literals of `lastClickLine`. They **keep their mark**, and so do their expectations: two in `FeatureTab.test.tsx` and RB11's line in `App.selection.test.tsx`.
- Row 181 is not this twin's. By inference only, it is the tool switch's click lines (the `TOOLS[].click` texts of `ToolSwitch.tsx`), which carry the N3 replacement words with no mark (walkthrough row W11). The listing would confirm this, and I was not given it.

**Other branch files that hold one of the twenty with its mark** (found by Grep for the mark plus each string's words, over the whole branch). All of these stay:
- the RECORDED MUTATION comments in `FeatureTab.test.tsx` (3), `App.lateResult.test.tsx` (1) and `App.selection.test.tsx` (2);
- the walkthrough result-log answers W9 and Z1, which are the human's answers, byte-copied;
- eight records under `state/consults/`.

KNOWN-LIMITATIONS, the e2e suites and the e2e README hold none of the twenty.

## 3. The header sentence of `FeatureTab.tsx`

Main's sentence, verbatim (the end of the Labels paragraph):
```
Every string here still marked `[P6 placeholder]` is a P6 placeholder; the twelve unmarked under ADV-2026-12-06-10 item 1 are read as the human's yes to each as it stands (ADV-2026-12-06-06 item 3).
```
The branch's sentence, verbatim (ADV-2026-12-17-32 item 1, carried in by PR 442):
```
Every string here still marked `[P6 placeholder]` is a P6 placeholder.
```
Main's clauses, checked against the branch's code after the twin:
1. "Every string here still marked … is a P6 placeholder": **true**. The marked strings left would be rows 168 and 169 (`lastClickLine`, case `"feature"`), which stay in set B.
2. "the twelve unmarked": **true** in count. The twin unmarks exactly 12 strings of this file (rows 165–167 and 170–178). "under ADV-2026-12-06-10 item 1": **cannot say from code**. That item's yes is to these same pairs, which are byte-identical here, but the branch's unmarking is placed by ADV-2026-12-17-32 item 12.
3. "are read as the human's yes to each as it stands (ADV-2026-12-06-06 item 3)": **cannot say**. This is a record claim. I did not read ADV-2026-12-06-06; the forms' Authority lines report that reading. "As it stands" is true in code: each of the twelve keeps its words.

Untrue clauses: 0. Clauses I cannot settle: 2. This goes to the advisor as open point 1; I propose no new words.

## 4. The five lines

- **Authority:**
  - ADV-2026-12-17-32 item 12 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-32-the-two-twin-drafts-ruled-wording-5-first-the-shell-wordings-second-one-twin-for-the-block-v-marks.md`);
  - the human's approval of ADV-2026-12-06-14, items 4 and 7. The draft is `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md`; the approval is the path main's studio-layout form gives in Amendment 1 item 1;
  - ADV-2026-12-06-10 item 1 and ADV-2026-12-10-20 items 1 and 2 (the pairs on main);
  - ADV-2026-12-17-53 item 5 (cut from the tip of its moment, nothing merged in);
  - ADV-2026-11-26-21 item 1 (the advisor checks and merges);
  - ADV-2026-12-06-40 item 5, as wording 5's twin form cites it (I did not read it);
  - main's forms `governance/forms/frontends/P6-MARKS-FEATURE-TAB-AND-TOOL-SWITCH-PREREGISTRATION.md` (with Amendments 1 and 2) and `governance/forms/frontends/P6-MARKS-STUDIO-LAYOUT-PREREGISTRATION.md` (with Amendment 1);
  - this draft.
- **Scope:** main's two Scopes joined, on the branch, 7 files: `FeatureTab.tsx`, `ToolSwitch.tsx`, `StudioLayout.tsx`, `FeatureTab.test.tsx`, `App.selection.test.tsx`, the new `StudioLayout.words.test.tsx`, and `MANUAL-WALKTHROUGH.md`.
  - Ceiling: 140 changed lines over 7 files, counted by `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD` (the sum of main's budgets, 50 and 90).
  - An eighth file stops the piece. An overrun is class 8, and this line is never edited to match.
- **Change:** as main's two forms, read on the branch:
  - on each of the twenty lines and the 9 test lines, `[P6 placeholder]` and the one space after it go, and no other character changes;
  - U10's span becomes the New of section 2;
  - the header line follows open point 1;
  - the new test file is main's PR 399 file but for three declared differences: (i) `NO_SLOTS` has the branch's three attention slots in place of `attention.top`; (ii) no `attentionOthers={0}`; (iii) its own dated observation lines;
  - one branch, cut from origin/release/v0.2's tip; two commits (the change, then the dated lines naming the first commit in full).
- **Tests+mutation:** section 5.
- **Out-of-scope:**
  - main;
  - rows 168, 169 and 181, and their expectations;
  - every other marked string;
  - the RECORDED MUTATION comments and the `state/` records that quote Olds;
  - the walkthrough's result logs, W9 and Z1 among them;
  - the e2e suites and their README;
  - KNOWN-LIMITATIONS;
  - `ToolSwitch.test.tsx`;
  - any merge of main;
  - the sitting folder.
  - The line names no §21a category, as Round 25 requires.

## 5. Tests and the gate

- **Tests, as the branch names them:**
  - the six `FeatureTab.test.tsx` tests named in section 2;
  - RB13 in `App.selection.test.tsx`;
  - "the six approved strings of the frame show without the draft mark", in the new file.
- **Red first:** the new test against the base code fails at row 182 (`expected '[P6 placeholder] Nothing to show unti…' to be 'Nothing to show until a dataset is on…'`).
- **Mutations.** Each is observed at the twin's first commit and recorded with that commit's full id. No record calls a `verify-mutation` run an observation. Any test-text span on the unmerged branch is named with its commit id and never pinned by hash at a branch commit.
  - **M-170 (`FeatureTab.tsx`):** put the mark back on the `"nothing"` line of `lastClickLine`. Expected: the last-click test fails, `expected '[P6 placeholder] Last click: no fea…' to be 'Last click: no feature there.'`, and RB13 fails at its last expectation in the same form.
  - **M-179 (`ToolSwitch.tsx`):** put the mark back on the `tool-switch` aria-label. Predicted: **no test fails**, because no test on the branch (or on main) compares rows 179 and 180. The byte check is their proof (open point 4).
  - **M-182 to M-187 (`StudioLayout.tsx`):** as main's form's table. Each fails at its row's message (`row 182` … `row 187`).
  - Reverting each restores the file's sha256 to its pre-mutation value.
- **Byte check** (a script written to a file and run from it; sizes and hashes are printed by the script, never typed):
  1. `base = git merge-base origin/release/v0.2 HEAD`; print the base and head ids.
  2. For each of the 29 Olds (20 source lines, 9 test lines): at base the Old line occurs once and holds `[P6 placeholder] ` once. New is that line with the 17 bytes removed. At head the New occurs once and the Old does not, and the New's byte length equals the Old's minus 17.
  3. Pair the lines of `git diff -U0 base HEAD` in order. Each '+' line equals its '-' line minus the mark span, except two:
     - the U10 line, whose '+' must equal the '+' line of pr399-net.diff;
     - the header line, if open point 1 is (a), whose '+' must equal the header '+' line of pr395-net.diff.
  4. The numstat per file must equal the declaration: 12/12 (13/13 under open point 1 (a)), 2/2, 6/6, 8/8, 1/1, 1/1, 73/0.
  5. The marks per file, base then head: `FeatureTab.tsx` 15 then 3; `ToolSwitch.tsx` 2 then 0; `StudioLayout.tsx` 6 then 0; `FeatureTab.test.tsx` 13 then 5; `App.selection.test.tsx` 7 then 6; `MANUAL-WALKTHROUGH.md` unchanged.
  6. Rows 168 and 169's lines and their three expectations are present at head, unchanged, with the mark.
  7. The new file against main's PR 399 file (the '+' lines of pr399-net.diff): the only differences are (i) to (iii) of the Change line.
  8. For each file, print its size in bytes and its sha256 at base and at head. Exit non-zero on any mismatch. Commit only behind the script's OK line.
- **Checks at head**, each with its exit code:
  - `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`;
  - `npm run verify` in `frontends/shell` (typecheck, build, vitest; present on the branch);
  - `node scripts/plan/verify-cites.mjs` in the foreground with a 600000 ms limit, if the branch has it (the walkthrough changes);
  - the PR's `Product CI — shell` run.
- **Gate:** the reviewer alone. It reads `origin/release/v0.2...HEAD` from the merge base of the twin's branch with origin/release/v0.2. No merge of main, no record path. The advisor checks and merges.
- **Posture.** My reading of the paths; I did not read docs/09, ADR-019 or ADR-020, and the reviewer gives the sentences:
  - (a) docs/09: changes nothing. The twin changes display strings, aria-labels, test literals, one comment line and one walkthrough row, and no command, capability, approval or audit path.
  - (b) ADR-019 and ADR-020: change nothing. No admission code, wire schema, or kernel, engine or protocol file is touched.
  - (c) the page's calls: change nothing. `commands.rs` and `capabilities/` are not touched.
  - (d) integration binary: none reached. No Rust or Cargo file changes. The built page changes, and the app embeds it.

## 6. The three rules (ADV-2026-12-17-39 item 4; the human's message, its lines 20 to 22)

- **Rule 1** (an operation names the records it will use beside its button): touched in words only. The scope line of Zoom to selection (`p.feature-scope`) and the counts lose only the mark. What they name, the `Selected, ignoring filter` count, and their place in `FeatureTab` do not change, so the twin keeps rule 1 exactly as far as the branch already does.
- **Rule 2** (scrolling never changes a control that is not open): not touched. No control, scroll or splitter handler changes; only the splitters' `label` text changes.
- **Rule 3** (opening a tool never moves the map): not touched. No tool, camera, fit or layout-size code changes (`effectiveSizes` and `cssVariables` in `StudioLayout` stay as they are). Visible texts get 17 characters shorter.

## 7. Estimates

- About 104 lines in and 31 out (about 135) with open point 1 (a), or 103 and 30 (133) with (b).
- 7 files. Under §21c's 150 lines and 8 files.

## 8. Open points

1. **The header sentence of `FeatureTab.tsx`.**
   - (a) Carry main's line byte for byte. Clause 1 is true. Clauses 2 and 3 hold if the advisor reads the yes of ADV-2026-12-06-10 item 1 as the yes to these byte-identical pairs. The line then equals main's at the final merge.
   - (b) Keep the branch's sentence, which is true and says nothing of the unmarked strings.
   - **Recommend (a)**, with that reading named on the form. If the advisor does not so read, (b).
2. **The words test on the branch.**
   - (a) Write it against the branch's interface: `NO_SLOTS` as in the branch's `StudioLayout.test.tsx`, no `attentionOthers`, everything else main's bytes.
   - (b) Main's bytes, which fail `tsc --noEmit`.
   - **Recommend (a).** (b) is not viable.
3. **The test's dated lines and its header path.**
   - Dated lines: observed on the twin's first commit and recorded with that commit's id in the second commit, as wording 5's twin did; **recommended**. The alternative is main's lines labelled as main's.
   - The header names main's form, which is not in the branch's tree.
     - (a) Keep main's header byte for byte, with the gap declared until the branch reaches main, as ADV-2026-12-17-32 item 9 allowed for wording 5's twin; **recommended**.
     - (b) Name the twin's form, which is also not on the branch.
4. **No test compares rows 179 and 180**, neither on the branch nor on main.
   - (a) Declare M-179 a predicted survivor and let the byte check prove the two lines, as main's piece did.
   - (b) Add a test to `ToolSwitch.test.tsx`, which goes beyond main's shape and differs at the final merge.
   - **Recommend (a).**
5. **E-STATUS-HEIGHT (`e2e/selection.mjs`).** Its G1 requires the ended-selection notice to sit on the status bar's second line at 880 px. A notice 17 characters shorter could fit on the first line and turn the step INCONCLUSIVE. I cannot say without the status bar's CSS (not given) or a run. Main made the same change in PR 395.
   - (a) No e2e run, the gap declared. The advisor checks whether main's selection suite has passed E-STATUS-HEIGHT since PR 395.
   - (b) One selection-suite run at the twin's head.
   - **Recommend (a)**, and (b) only if main has no such record.

---

**Files read, and the part read:**
- D:/wt-data/twin-blockv-1218/ref: pr395-net.diff and pr399-net.diff (whole), both numstat files, merge-first-parent.txt, SIZES.txt.
- Main (D:/wt/read-main-1218a):
  - whole: both p6-marks forms; ADV-2026-12-17-32; ADV-2026-12-17-53; ADV-2026-12-06-10; ADV-2026-12-10-20; ADV-2026-12-17-39; both model twin forms;
  - by Grep only: items 4 and 7 of the ADV-2026-12-06-14 draft;
  - lines 20 to 22 of the human's design message.
- Branch (D:/wt/read-v02-blockv-1218):
  - `FeatureTab.tsx` and `ToolSwitch.tsx`, whole; `StudioLayout.tsx`, its first 450 lines plus Grep;
  - `FeatureTab.test.tsx`, whole; `App.selection.test.tsx`, lines 604 to 623 plus a Grep of its test names;
  - `MANUAL-WALKTHROUGH.md`: Part U (its rows, U10, its result log), the W9 and Z1 result entries (lines 2180–2229 and 2280–2324 by the read tool), and the W11 and Y4 rows;
  - `e2e/layout.mjs` and `e2e/selection.mjs` in parts.

**Departures from the brief:**
- Grep and narrow reads on the branch beyond the listed files: `contributions.ts`, `regionParts.tsx`, `actionRegistry.ts`, `StudioLayout.test.tsx`, `App.layout.test.tsx` and `App.workspace.test.tsx` (a few lines each); `package.json` and `tsconfig.json` (Grep); `PublishPanel.tsx`, `statusItems.ts`, `surfaceRegistry.ts` and the other test files (Grep for the mark).
- On main, Grep of `FeatureTab.tsx` (the header as main has it now), `FeatureTab.test.tsx` (one line) and `actionRegistry.ts`.
- Two Grep calls on paths that do not exist (the branch's copy of the studio-layout form, and the words test) returned "Path does not exist". These were existence checks, not refusals.
- Two Grep outputs were cut short and saved by the tool. I did not open the saved copies and ran narrower searches instead.

**Paths needed and not given:**
- `state/consults/2026-12-06-the-twenty-strings-of-adv-2026-12-06-06-their-old-and-new-by-script-and-the-branches-custodian-listing.md` (the identity of row 181);
- the filed ADV-2026-12-06-06 (clause 3);
- ADV-2026-12-06-40 (item 5);
- the status bar's CSS on the branch (open point 5);
- docs/09, ADR-019 and ADR-020 (posture);
- `governance/AUTONOMY.md` §21a.

REPORT PATH: state/drafts/2026-12-18-strings-block-v-the-twenty-marks-twin-on-release-v0-2-architect-draft.md

No call was refused.
