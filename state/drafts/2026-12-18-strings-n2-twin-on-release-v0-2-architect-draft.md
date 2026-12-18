N2 TWIN DRAFTED ON release/v0.2 270ab47f: N2 strings found 1 of 1 (same as main 1, differ 0, missing 0); rare case on the branch yes; item number 88 after the branch's last 77; hunks applying 3 of 4; files 4; lines about 16; form five-line; open points 7

Branch and commit read: release/v0.2 @ 270ab47fa7e4cfcdcb601b8c129267860263a945 (D:/wt/read-v02-1218). Main read at a01862cbdb67ff89892576823afb68787ca00fc1 (D:/wt/read-main-1218r). Reference: pr443-net.diff, which is merge a781fc0607e059db731933b2853c2363da7669fc against its first parent 883e2ce6c968d06f865e9ff0dc965272580e76be. Its size and sha256 are taken from SIZES.txt (15508 bytes, 44ae233a5a150d8e5da7b299cd50b03096084a7da6bca7bb13920ea9ce768816); I did not compute them.

This is the architect's draft. None of it is the human's words. Text marked verbatim was copied from the Read tool's display. I did not copy it by script, so the twin's byte check is the proof of its bytes.

---

## 1. N2's words: one row per string the pull request changed

**Row 1: the ask's line (the one user-visible string pull request 443 changed).**
- **File and symbol on the branch:** `frontends/shell/src/feature/OpenDuringExportAsk.tsx`, `OpenDuringExportAsk`, the `<p className="open-during-export-text">`. It is the same position as main had before pull request 443: two source lines, 40 and 41 of the branch file.
- **Old on the branch** (verbatim):
````text
        [P6 placeholder] An export of the open dataset is still running. Keep exporting, and the new dataset is not opened. Cancel the export and go on, and the
        export is asked to stop and the new dataset is opened; the open dataset is closed once the export has ended.
````
- **Main's Old before pull request 443** (verbatim, the '-' lines of pr443-net.diff):
````text
        [P6 placeholder] An export of the open dataset is still running. Keep exporting, and the new dataset is not opened. Cancel the export and go on, and the
        export is asked to stop and the new dataset is opened; the open dataset is closed once the export has ended.
````
- **Same or differs:** the same, by my read, at the same line numbers.
- **New** (verbatim, the '+' lines of pr443-net.diff):
````text
        An export of the open dataset was running when this open was asked for. Keep exporting, and the new dataset is not opened. Cancel the export
        and go on, and an export still running is asked to stop and the new dataset is opened if its open is admitted; the dataset it replaces is
        closed once the export has ended.
````
  Joined, this is the fence of ADV-2026-12-15-09 item 1, which the human approved.

**Row 2: the header comment (not a string the user reads; it changed in the same hunk set).**
- `OpenDuringExportAsk.tsx`, the module doc comment, line 11 on the branch.
- **Old on the branch** (verbatim), the same as main's '-' line:
````text
 * The ask has two choices and no timer. Its explanatory line is a P6 placeholder; the two labels are the form's.
````
- **New** (verbatim, the '+' lines):
````text
 * The ask has two choices and no timer. Its explanatory line is the sitting script's replacement words, which the human said yes to at the sitting of
 * 2026-12-05 (N2; approved with ADV-2026-12-06-14 item 4); the two labels are the form's.
````
- **Clause check on the branch:** true once the byte check passes. The branch's own `state/drafts/sitting-script-2026-11-24.md` holds N2's replacement words, with the mark before them, on the line that starts "**Finding. Replacement words:**" under "**N2, the ask.**".

**Not changed by pull request 443, and staying on the branch:** the ask's `aria-label` "[P6 placeholder] Open while an export runs" and the two button labels.

**The New's clauses on the branch, outside the rare case:** each is true, as on main.
- `confirmOpen` asks only when `exportRunsRef` holds a run.
- After Keep exporting, the open is dropped: `runAdmitPath` awaits `confirmOpen` and ends with `open.dropped`.
- `answerOpenAsk(true)` calls each run's `cancel` and then `ask.answer(true)`.
- The replaced dataset keeps its export consumer until `ended` resolves (`handleExportRunning`).

**Missing or other words: none.** No open point arises from section 1.

## 2. The rare case on the branch: it exists

The code path is the branch's own, by symbol.

**The item's body**

| clause | branch | file, symbol |
|---|---|---|
| bold sentence: an open asked for before a cancelled export has ended asks again; with no export of the dataset on the map, the first sentence and last clause are untrue | true | `App.tsx` `confirmOpen`, `handleExportRunning` |
| a second dataset is opened after Cancel the export and go on | true | `answerOpenAsk`; `AdmissionPanel.tsx` `runAdmitPath` (awaits `deps.confirmOpen`) |
| "The export has been asked to stop" | true. For a prepare run still in its Save picker, the cancel finds no token (the doc of `binding_publish_prepare`, its MF1 paragraph), but the run is still asked. | `answerOpenAsk` → `run.cancel()` → `publishCancel` (`PublishPanel.tsx` `reportPrepareRun`, `executeInStagedScope`) |
| "the app treats it as running until it has ended" | true | `handleExportRunning`: `exportRunsRef.current.delete(id)` only inside `report.ended.then` |
| **"and it stays listed in Jobs until then"** | **UNTRUE on the branch.** The branch has no Jobs list. `App.tsx` has no `exportJobs`. A Grep for "Jobs" and "jobs" in `frontends/shell/src` finds only two code comments, in `WorkingCanvas.tsx` and `candidateArmSession.ts`. The block (v) twin's form records that `activity.jobs` is not in the branch's slot list. | `App.tsx` |
| a third open asks the same question | true. The question never compares a run's dataset with the one on the map. | `confirmOpen` (`exportRunsRef.current.size === 0` only) |
| its first sentence is then untrue: the export is of the first dataset, not of the second, which is on the map | true. A run is bound to `admittedDatasetRef.current` when it is reported. `handleAdmitted` writes that ref first. | `handleExportRunning`; `App.tsx` at the "N8 fix" assignment |
| after Cancel the export and go on, the second dataset is closed as soon as the third opens, not when the export has ended | true. `admit` moves the one view off the second dataset. The admitted effect's consumer is the view id. `selectClosable` returns the second dataset, and the close effect closes it. | `workspaceState.ts` `admit`, `selectClosable`; `App.tsx` close effect |
| after Keep exporting, the third is not opened, the second stays, and the stop request is not taken back | true. `answerOpenAsk(false)` calls no `cancel`, and nothing withdraws one. | `answerOpenAsk`; `runAdmitPath` |
| either way, the first dataset is closed when its export has ended | true | `consumer.released` in `ended.then`; close effect |
| "This is read from the code." | true of this draft | — |

**The item's comment**, as main has it in pr443-net.diff:
- **True on the branch:**
  - `OpenDuringExportAsk`;
  - `confirmOpen` never compares;
  - `handleExportRunning` binds the run to `admittedDatasetRef.current` and releases its consumer only on `ended`;
  - `answerOpenAsk(true)` and `answerOpenAsk(false)`;
  - `admit` and the close effect with `selectClosable`;
  - the "Not covered" sentences. The Save picker is in `binding_publish_prepare`, and the token exists only after the picker settles, by that function's doc.
- **UNTRUE on the branch** (open point 2):
  - "and from exportJobs (the Jobs row, item 81)": the branch has no `exportJobs`, and its list has no item 81.
  - "since run_exclusive in frontends/shell/src-tauri/src/publish.rs keys a run by its dataset": on the branch, `binding_publish_execute` calls `publish::run_exclusive(&running, &attempt_id, …)`, so an execute is keyed by its attempt id. A prepare registers through `with_registered_cancel` under `prepareCancelKey(datasetHandle)`.
- **Cannot say:**
  - Whether an export of the dataset on the map can run beside the ending one, which is the conclusion of the comment's `run_exclusive` clause. The host does not refuse it by my read, but I did not read whether the new dataset's Export section can start one while the old run stands.
  - Whether the records the comment names exist in the branch's tree: G-N2's form, the two gate reports, and the 2026-12-15 directive and consult. I did not look. Item 77's comment on the branch declares its main-only records in its last sentence; main's item 88 comment has no such sentence.

**The result:** the case exists on the branch. The item's body carries one untrue clause on the branch, and its comment carries two. Under the brief the twin does not carry them as they stand (open points 1 and 2). I propose no words.

## 3. The item's place

- **The branch's sections:**
  - the v0.1.0 section, lines 1 to 241, holds items 1 to 16, then 29, 42, 44 and 85;
  - "## On main since v0.1.0" starts at line 242 and ascends from 17 to 77.
- **The branch's last numbered item at 270ab47f is 77**, "A feature whose stored bounding box is missing…". It is main's item 90 under another number, with other words in its body. Its comment line is line 579. The Read tool shows a line 580, which I could not tell apart from a trailing newline: the worker's script prints the file's last bytes.
- **88 is free on the branch.** No line starts with "88.", and no item speaks of the case (Grep for "Cancel the export", "Keep exporting", "export of the open dataset", "openDuringExport" and "item 88"). Item 40 mentions "dropped with Keep exporting" only.
- **Under ADV-2026-12-17-53 item 6** the item is 88 and stands after item 77's comment line, set off by one empty line, at the end of the file. Numbers in the since-v0.1.0 section still ascend (77, then 88).
- **Byte for byte:** main's item does not apply as it stands. The bold line (ADV-2026-12-17-57 item 2's first line) is true on the branch. The body line holds the Jobs clause, and the comment holds two untrue spans (section 2).

## 4. The other places

- **The walkthrough** (`frontends/shell/MANUAL-WALKTHROUGH.md`, row W11):
  - On the branch, W11 is line 2149. Its Old is the same as pr443-net.diff's '-' line by my read.
  - The context also matches: W9, W10 and W10a above it, then an empty line, "## Result log" and an empty line.
  - The hunk applies at offset +263 (main's line 1886, the branch's 2149).
  - Clause check of the New on the branch: "The ask's line and the tool switch's two click lines carry the replacement words … (N2, N3), with no mark" is true after the twin. `ToolSwitch.tsx`'s `TOOLS` hold N3 unmarked on the branch.
  - No result log is given.
- **The test line** (`frontends/shell/src/App.selection.test.tsx`):
  - On the branch the context is in the test `RB12a: Keep exporting opens nothing, leaves the handle unchanged, closes nothing and queues nothing, and the export reaches its outcome`, lines 935 to 940.
  - Its Old, verbatim, the line after which the two lines go in:
````text
    expect(q(ASK), "the ask shows while the export runs").not.toBeNull();
````
  - The hunk applies at offset −10 (main's 945, the branch's 935). `shown` exists on the branch (`const shown`, beside `const text`).
- **`OpenDuringExportAsk.tsx`:** both hunks apply at offset 0. The branch's imports differ from main's (`ExportRunEnd`, `ExecuteOutcome`), but no hunk's context includes them. Main's way of restoring the file whole from 3dc446a6's blob therefore does not carry to the branch.
- **`KNOWN-LIMITATIONS.md`:** the hunk does **not** apply. Its context, main's item 87 comment and item 90, is not on the branch.
- **Other branch files quoting N2** (Grep over the branch for the Old and New fragments):
  - none in the product, the e2e suites, the README or the walkthrough;
  - `frontends/shell/src/styles.css` holds the class selector only;
  - records under `state/consults/` (five files) and the sitting script under `state/drafts/` quote them, and they stay.

## 5. The form: five-line, as main's

**Class:** five-line, the reviewer alone, as main's form applied it (its five lines and gate under ADV-2026-12-16-05 item 7, as main's form states). It is far under §21c: about 16 lines over 4 files.

- **Authority:** as main's form, plus:
  - main's form `governance/forms/frontends/STRINGS-N2-THE-ASK-WHILE-AN-EXPORT-RUNS-PREREGISTRATION.md` with its Amendment 1;
  - ADV-2026-12-15-09 items 1 and 3, approved (on main and in v0.2);
  - ADV-2026-12-17-57 item 5;
  - ADV-2026-12-17-53 items 5 and 6;
  - ADV-2026-12-18-11 item 11, and item 1 by extension if open point 3 is (c);
  - ADV-2026-11-26-21 item 1;
  - the PLAN node `strings-n2-twin-on-release-v0-2`;
  - this draft;
  - the advisor's ruling on its open points, named by its id once it is filed.
- **Scope:** the same four paths, on release/v0.2. What differs:
  - the two source files are not restored from 3dc446a6's blobs: their hunks go in (open point 3);
  - W11 becomes pr443-net.diff's '+' row;
  - item 88 and its comment go after item 77's comment line, set off by an empty line, at the end of the file;
  - Ceiling: 40 changed lines, as main's, with 0 deletions in `KNOWN-LIMITATIONS.md`, counted by `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD`. An overrun is class 8, and this line is never edited to match.
  - The piece stops at a fifth file, at 88 taken at the cut, or at an item numbered 88 or higher in the since-v0.1.0 section at the cut.
- **Change:** one commit by a worker, on a branch cut from origin/release/v0.2's tip of its moment (now 270ab47f). There is no merge of main and no record path. Before any change, the worker's script checks:
  - the three files' '-' lines still stand at base;
  - the list's last item is 77;
  - 88 is free.

  The rest is by open point 3. Recommended:
  - the three files by `git apply --check`, then `git apply`, of pr443-net.diff restricted to those three paths: exported once, its size and sha256 printed, no 3-way, no fuzz, no whitespace option, a stop on failure;
  - KNOWN-LIMITATIONS by script from the filed fences as the advisor rules them for the branch (open points 1 and 2). Nothing is typed.
- **Tests+mutation:** as main's, on the branch: the preparation (`npm ci` where missing in `frontends/shell` and `renderer/bundle-viewer`, then the shell's build), `npx vitest run src/App.selection.test.tsx`, M-N2, the numstat, and `node scripts/plan/verify-cites.mjs` with the 600000 ms limit. Also `node scripts/plan/verify-quotes.mjs`, if the branch has it; I did not check.
- **Out-of-scope:**
  - main, and any merge of main;
  - the ask's `aria-label` and its mark;
  - `styles.css`;
  - item 77 and every other item;
  - the docs-only piece's items 91 to 98;
  - the `state/` records that quote Olds;
  - the e2e suites and their README;
  - how often the case happens;
  - the sitting folder;
  - macOS, Linux and the packaged build.
  - The line names no §21a category (Round 25). Main's line named its four in a negation; see open point 7.
- **Budget:** 90 minutes for the worker's commit, as main's. The gate is timed apart.
- **Gate:** the reviewer alone. It reads `origin/release/v0.2...HEAD` from the merge base of the twin's branch with origin/release/v0.2. It checks:
  - the bytes;
  - each clause of the item and its comment against the branch's code at head, the advisor's branch words among them;
  - the posture sentences and the integration binary.

  The advisor checks and merges.

## 6. Tests and the gate

- **Tests, by their names on the branch:**
  - `RB12a: Keep exporting opens nothing, leaves the handle unchanged, closes nothing and queues nothing, and the export reaches its outcome`. It gains the assertion "the ask's line is the sitting script's words" and the M-N2 comment.
  - RB12b, RB12c and RB12d, as the branch names them, stay green.
- **Mutation, one for the one changed product file.** M-N2 in `OpenDuringExportAsk.tsx`: put the Old back in the `<p className="open-during-export-text">`.
  - Expected: RB12a fails at the assertion with the message "the ask's line is the sitting script's words", a `toBe` mismatch whose received value starts "[P6 placeholder] An export of the open dataset is still running".
  - RB12b to RB12d stay green.
  - It is observed at the twin's commit and recorded with that commit's full id. No record calls a `verify-mutation` run an observation of a mutation. Test text on the unmerged branch is named with its commit id and never pinned by hash at a branch commit.
  - After restoring, the file's sha256 equals its pre-mutation value.
- **Byte check:** a script written to a file and run from it. Sizes and hashes are printed by it, never typed.
  1. `base = git merge-base origin/release/v0.2 HEAD`; print the base and head ids.
  2. Read N2's fence from ADV-2026-12-15-09 item 1 by `git show <named main commit>:<the approved draft's path>`: the one line between that item's fences. Print its size and sha256.
  3. At head, take the text between the `<p className="open-during-export-text">` line and `</p>`, trim each line and join them with one space. It must equal the fence. At base the same join must equal "[P6 placeholder] " plus main's Old, printed.
  4. In the test file at head, the `toBe` literal of the assertion named "the ask's line is the sitting script's words" equals the fence and stands once.
  5. For the three files, the '-' and '+' lines of `git diff base HEAD` equal pr443-net.diff's for those paths, in order; only positions may differ.
  6. In KNOWN-LIMITATIONS:
     - the item's two lines and the comment line equal the fences as ruled for the branch, each once;
     - they follow item 77's comment line after one empty line;
     - the rest of the file equals base;
     - 0 deletions;
     - 88 stands once;
     - the since-v0.1.0 section's numbers ascend (open point 4).
  7. The numstat equals the declaration: `OpenDuringExportAsk.tsx` 5/3, `App.selection.test.tsx` 2/0, the walkthrough 1/1, KNOWN-LIMITATIONS 4/0.
  8. Print each file's size and sha256 at base and at head. Exit non-zero on any mismatch. The commit is made only behind the script's OK line.
- **Posture.** This is my reading of the paths. I did not open docs/09, ADR-019 or ADR-020, and the reviewer gives the sentences.
  - (a) docs/09: changes nothing. The twin changes one display text, one comment, test literals, one walkthrough row and one KNOWN-LIMITATIONS item. It touches no command, capability, approval or audit path.
  - (b) ADR-019 and ADR-020: change nothing. No admission code, wire schema, kernel, engine or protocol file is touched.
  - (c) the page's calls: change nothing. `commands.rs` and `capabilities/` are not touched.
  - (d) integration binary: no Rust or Cargo file changes. The built page changes through the ask's line, and the app embeds it.

## 7. The three rules (ADV-2026-12-17-39 item 4)

The rules are in lines 20 to 22 of the human's filed message of 2026-12-17. Main's form byte-copies them with their sha256; here they are paraphrased.

- **Rule 1** (an operation names the records it will use beside its button): not touched. Only the ask's line text changes, and no operation or button is added, removed or moved. The rule is kept as far as the branch keeps it.
- **Rule 2** (scrolling never changes a closed control): not touched. No handler, control or style changes.
- **Rule 3** (opening a tool never moves the map): not touched. No view, camera, fit or layout code changes. The ask stays in `region.layers` (the `asking &&` render in `App.tsx`).

## 8. Paths

The twin's four files are `frontends/shell/src/feature/OpenDuringExportAsk.tsx`, `frontends/shell/src/App.selection.test.tsx`, `frontends/shell/MANUAL-WALKTHROUGH.md` and `KNOWN-LIMITATIONS.md`.
- They share no path with the wire twin's 13 files (under `engine/`, `kernel/` and `protocol/`).
- They share no path with the strings 3 and 19 twin (`frontends/shell/src/project/reopenNotices.ts`).
- The docs-only piece, not in work, will meet item 88 (ADV-2026-12-17-53 item 6).

## 9. Estimates

About 12 lines in and 4 out, so about 16, over 4 files. Branch words for the Jobs clause or the comment would change words inside lines, not the line count.

## 10. Open points

1. **The Jobs clause of the item's body is untrue on the branch** (section 2).
   - The choices:
     - (a) the advisor rules branch words for that clause, or its removal, and the reviewer reads them clause by clause;
     - (b) the twin carries N2's line, test and W11 now, and the item waits for words;
     - (c) main's item as it stands, which carries an untrue claim of a limit and is not open to the twin.
   - Recommendation: (a). Every other clause of the body and the bold line holds on the branch by my read. These are the advisor's words, not the human's, so under §31 they go in with no re-gate.
2. **The comment's two untrue spans on the branch:** `exportJobs` with item 81, and the `run_exclusive` reason. With them goes its naming of records that are on main, with no declaration of the kind item 77's comment makes.
   - The choices:
     - (a) the advisor's branch words for those spans, plus the main-only declaration;
     - (b) main's comment byte for byte, which carries the untrue spans.
   - Recommendation: (a). The conclusion of the `run_exclusive` clause is "cannot say" from what I read, and the gate reads it.
3. **How the change reaches the branch.**
   - The choices:
     - (a) everything by script from the fences, as main did;
     - (b) pull request 443's whole net diff by `git apply`, as ADV-2026-12-18-11 item 1 rules for the wire twin;
     - (c) a mix of the two.
   - (a) cannot carry the source wrap, the test line or W11, which stand in no fence. (b) fails on KNOWN-LIMITATIONS, whose context is absent.
   - Recommendation: (c). The three files go in by `git apply` of pr443-net.diff restricted to them, under item 1's conditions; KNOWN-LIMITATIONS goes in by script from the ruled fences. Using item 1's way here extends a ruling made for the wire twin, so it is the advisor's to grant.
4. **The ascending assertion.** The branch's v0.1.0 section already holds 29, 42, 44 and 85 out of order.
   - Recommendation: assert ascent within "## On main since v0.1.0", as main's form scoped it ("the list on main since v0.1.0").
5. **Form and gate.** Five-line and the reviewer alone, as main's, still holds if open points 1 and 2 bring new words of the advisor's.
   - Recommendation: yes. The reviewer reads every clause of the new words against the branch's code.
6. **The final merge of release/v0.2 into main.** The item's number and neighbours differ: on the branch 88 follows 77, which is main's 90. Its words differ too if open points 1 and 2 give branch words.
   - Recommendation: declare it on the node `v0-2-merged-into-main-after-the-tag`, as the other twins did.
7. **Information, not the twin's.** Main's form's Out-of-scope line names §21a's four categories in a negation. Round 25 fails by name a five-line piece whose Out-of-scope line names a §21a category. The twin's line names none. Whether anything follows on main is the advisor's call.

---

## Files read, with the part read

- D:/wt-data/twin-n2-1218/ref: `pr443-net.diff`, `pr443-net.numstat`, `merge-first-parent.txt` and `SIZES.txt`, each whole.
- Main (D:/wt/read-main-1218r):
  - `governance/forms/frontends/STRINGS-N2-THE-ASK-WHILE-AN-EXPORT-RUNS-PREREGISTRATION.md`, whole;
  - `state/consults/2026-12-15-advisor-draft-adv-2026-12-15-09-…`, whole;
  - ADV-2026-12-17-53, whole;
  - ADV-2026-12-17-54, item 2 by Grep;
  - ADV-2026-12-17-57, whole;
  - ADV-2026-12-18-11, whole (items 10 and 11 were the ones needed);
  - ADV-2026-12-17-39, whole;
  - the human's message of 2026-12-17, lines 20 to 22 only;
  - the two model forms, whole.
- Branch (D:/wt/read-v02-1218):
  - `OpenDuringExportAsk.tsx`, whole;
  - `App.selection.test.tsx`, lines 880 to 999, and the definitions of `text` and `shown` by Grep;
  - `MANUAL-WALKTHROUGH.md`, lines 2146 to 2151;
  - `KNOWN-LIMITATIONS.md`: numbered heads and headings by Grep, lines 445 to 447, and 574 to 580;
  - `App.tsx`: lines 1240 to 1329 and 1636 to 1670, plus symbols by Grep;
  - `workspace/workspaceState.ts`, lines 120 to 228;
  - `admission/AdmissionPanel.tsx`, by Grep;
  - `publish/PublishPanel.tsx`: lines 390 to 419 and 505 to 534, plus Grep;
  - `src-tauri/src/commands.rs`, lines 330 to 579;
  - `src-tauri/src/publish.rs`, by Grep at `run_exclusive`;
  - `feature/ToolSwitch.tsx`, by Grep;
  - `state/drafts/sitting-script-2026-11-24.md`, by Grep;
  - `frontends/shell/e2e`, by Grep (no hits).

## Paths needed and not given

- ADV-2026-12-16-05's ruling file and lead-data's draft. I took the item's comment from pr443-net.diff and the form's class from main's form.
- docs/09, ADR-019 and ADR-020.
- Whether `scripts/plan/verify-quotes.mjs` exists on the branch.
- Whether the records named in the item's comment exist in the branch's tree.

## Departures from this brief

- I ran Grep over the whole branch worktree, not only `frontends/shell/e2e/`, to find every file quoting N2.
- I read `ToolSwitch.tsx` for W11's N3 clause, and the branch's sitting script by Grep for the header comment's clause.
- The comment's verbatim spans in my notes are copied from the Read display, not by script.

REPORT PATH: state/drafts/2026-12-18-strings-n2-twin-on-release-v0-2-architect-draft.md

No call was refused.
