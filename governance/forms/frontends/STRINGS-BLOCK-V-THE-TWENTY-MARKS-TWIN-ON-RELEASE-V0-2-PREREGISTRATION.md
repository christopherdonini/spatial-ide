# strings-block-v-the-twenty-marks-twin-on-release-v0-2: the twenty strings of block (v) without their mark, on release/v0.2 (five-line form)

Drafted by the architect at release/v0.2 bb02c039 (`state/drafts/2026-12-18-strings-block-v-the-twenty-marks-twin-on-release-v0-2-architect-draft.md`) and committed as drafted under ADV-2026-12-18-03 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-03-the-block-v-twin-form-committed-as-drafted-the-words-test-on-the-branchs-interface-mains-header-line.md`), with the answers below. The reviewer alone gates it. None of this is the human's words.

## The five lines (the draft's section 4)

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

## Tests and the gate (the draft's section 5)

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

## The three rules (the draft's section 6)

## 6. The three rules (ADV-2026-12-17-39 item 4; the human's message, its lines 20 to 22)

- **Rule 1** (an operation names the records it will use beside its button): touched in words only. The scope line of Zoom to selection (`p.feature-scope`) and the counts lose only the mark. What they name, the `Selected, ignoring filter` count, and their place in `FeatureTab` do not change, so the twin keeps rule 1 exactly as far as the branch already does.
- **Rule 2** (scrolling never changes a control that is not open): not touched. No control, scroll or splitter handler changes; only the splitters' `label` text changes.
- **Rule 3** (opening a tool never moves the map): not touched. No tool, camera, fit or layout-size code changes (`effectiveSizes` and `cssVariables` in `StudioLayout` stay as they are). Visible texts get 17 characters shorter.

## Estimates (the draft's section 7)

## 7. Estimates

- About 104 lines in and 31 out (about 135) with open point 1 (a), or 103 and 30 (133) with (b).
- 7 files. Under §21c's 150 lines and 8 files.

## As ruled by ADV-2026-12-18-03 (the custodian's words, not the human's)

1. **The words test: (a).** It is written against the branch's own interface: the branch's three attention slots, no `attentionOthers`, and its own dated lines; every other byte is main's. The reviewer says in so many words that there is no other difference (item 2).
2. **The header sentence of `FeatureTab.tsx`: (a), main's line byte for byte.** This replaces ADV-2026-12-17-32 item 1 from this twin on. The reading the form names: ADV-2026-12-06-10 item 1 says yes to the twelve rows of that file, each New its Old without the mark; ADV-2026-12-06-06 item 3 reads block (v) as moving those rows; the twin unmarks the same twelve on the branch with the same words; so the two clauses the architect could not settle hold on the branch once the twin is in (item 3).
3. **The dated lines and the header path: as recommended.** The dated lines are observed at the twin's first commit and recorded in its second, with that commit's id in full. The test's header keeps main's bytes and names main's form, a file on main and not in the branch's tree (item 4).
4. **Rows 179 and 180: (a).** M-179 is a predicted survivor; the byte check proves the two rows. No test is added that main does not have (item 5).
5. **No e2e run: (a), the gap declared.** On main the selection suite passed E-STATUS-HEIGHT after PR 395 merged, in the tester's series at 4f1eb71a (`state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-e2e-series-at-4f1eb71a-tester-report.md`) and at cec23ae5 (`state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-e2e-series-at-cec23ae5-tester-report.md`). No run on the branch is claimed (item 6).
6. **Row 181** is not this twin's; the form does not say what it is (item 7).
7. **At the merge of release/v0.2 into main after the tag,** main keeps its own words test where the two differ; the note is on that node (item 8).

## Amendments

(Opens empty.)

### Amendment 1 — 2026-12-18 — class 3, words only, before any commit: ADV-2026-12-18-05 and -06 (the custodian's words, not the human's; the rulings are filed at `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-05-the-block-v-twin-step-4-declares-72-the-whole-slot-list-the-opening-line-a-dated-line-the-worker-resumes.md` and `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-06-the-block-v-twin-first-commits-opening-line-predicted-and-not-yet-observed-replaced-whole-in-the-second.md`)

1. **Step 4's declaration for the words test** (item 1). The byte check's step 4 declares 72 added lines and none removed for `frontends/shell/src/layout/StudioLayout.words.test.tsx`, in place of 73/0. The worker's stop report stays as filed; the custodian's count beside it is on the ledger (1218i).
2. **The first declared difference** (item 2). In place of the words "the branch's three attention slots" of ADV-2026-12-18-03 item 2, and of item 1 of this form's section "As ruled by ADV-2026-12-18-03": the test's slot list is the branch's whole slot list, as the branch's own `frontends/shell/src/layout/StudioLayout.test.tsx` has it, in that file's order. Of main's entries, `activity.problems`, `activity.jobs`, `attention.top` and `status.scale` are out, and `attention.sessionEnded`, `attention.canvasRefusal` and `attention.viewportRefusal` are in. The reviewer checks the twin's list against that file's, entry by entry, and says in so many words that the test differs from main's in the three declared ways and no other.
3. **The line that opens the dated lines counts among them; there are eight** (-05 item 3; -06). Main's line names main's base commit and is untrue on the branch. In the twin's first commit it reads as below (the advisor's words, byte-copied from the fence of ADV-2026-12-18-06 item 1, which replaces -05's sentence on the first commit):

```
// Each line below is predicted at this commit and not yet observed; the twin's second commit records what was observed, and at which commit.
```

   In the twin's second commit that line is replaced whole by the line below, its two slots filled: the date taken from the clock at the observations and the first commit's id in full (the advisor's words, byte-copied from the fence of ADV-2026-12-18-05 item 3):

```
// Each dated line below was observed <YYYY-MM-DD> at the twin's first commit <40-hex id> on the line of release/v0.2 (this second commit records them).
```

   The byte check counts eight dated lines. The count of added lines stays 72.
4. **The same worker resumes from step 4** on the tree as built, once this amendment is on main (item 4). The ceiling of 140 stands; the change is at 134.
