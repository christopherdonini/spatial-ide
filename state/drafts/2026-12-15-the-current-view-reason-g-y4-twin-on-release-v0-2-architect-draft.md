# Y4 on release/v0.2, the twin of G-Y4: the architect's draft at 072ca75f

*Filed by the custodian. The report of the architect (Opus), the draft of the form of G-Y4's twin (PLAN node strings-g-y4-twin-on-release-v0-2), made after PR 416 merged into main (ADV-2026-12-06-40 item 5; ADV-2026-12-14-14 item 9), read on a worktree of release/v0.2 at 072ca75f1bab3803836bd70606e070e129f25762 and one of main at 6e7c7e0329e39ef4db0d9f0798b5b283a842f5f7. By the facts script its first call was at 2026-12-15T01:26:53.907Z and its last at 2026-12-15T01:33:02.447Z, on claude-opus-5-5 alone, its calls Read 62, Grep 76, SubagentHandback 1, none of them into the main checkout. Received before 2026-12-15T01:34:44Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (31473 bytes, sha256 92f21c4db441e7206f22b1dd4218498d8a7101d2ac6b94d3e2c1fae1f3116aa2). A draft, not a gate verdict. It goes to the advisor once, before any form is committed (the advisor's message after the merge of PR 416, paraphrase).*

---

G-Y4 TWIN DRAFTED ON release/v0.2 072ca75f: places 4; untrue clauses 0; files 4; lines about 10; open points 8

Branch and commit I read: release/v0.2 @ 072ca75f1bab3803836bd70606e070e129f25762 (D:/wt/read-twin-gy4-rel-1215). Main @ 6e7c7e0329e39ef4db0d9f0798b5b283a842f5f7 (D:/wt/read-twin-gy4-main-1215). I ran no git command to confirm either commit; both are as the brief gives them.

**Summary.** The Old of Y4 is on the branch in the same four files as on main, one line each, and each line is the same as main's before G-Y4. In row G1 the Old span is the same, but the rest of that row differs from main's. Every clause of the New, of the doc comment and of row G1's New span is true against the branch's own code, and D-1 and D-2 hold there. The twin is the same 10-line change as PR 416. The added and removed lines of the three code and test files are byte-identical to PR 416's; row G1's line is the branch's own line with only the span replaced. No suite reads the string, so no e2e series runs. The most pressing open point is 3: open PR 413 changes two of the twin's four files.

---

# G-Y4's twin on release/v0.2: Y4, the reason Current view cannot be chosen yet (preregistration, full form)

## Header
- **Authority.**
  - PLAN node `strings-g-y4-twin-on-release-v0-2`, proposed 2026-12-15, made under ADV-2026-12-06-40 item 5 and ADV-2026-12-14-14 item 9.
  - **The human's words and approvals:** as in G-Y4's Header, the same filed source (`state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`, the one line that begins `Y4: `).
  - **Item 7 of ADV-2026-12-06-14** is the human's own, approved with that draft. It sends each group into v0.2 as a piece of its own, "changing those strings and what holds their words, and nothing else" (paraphrase around that span). I propose that the custodian copy the item by script, as the G-AD twin's Amendment 1 item 14 did. I have not reproduced it here.
  - **The other rulings** are as in G-Y4's Header: ADV-2026-12-14-14, -12-06-01 item 9, -12-12-08 and -12-06-40. None of them is the human's words.
  - **"G-Y4's form"** means `governance/forms/frontends/G-Y4-CURRENT-VIEW-REASON-PREREGISTRATION.md` on main at 9b111b28, with its Amendment 1. I read the custodian's copy in D:/wt-data/twin-gy4-1215/ref (sha256 bf52c6c6… by SIZES.txt).
- **Grounds:** as G-Y4's. On the branch, the piece changes what the user is told about whether the map has drawn the file's data.
- **Drafted by** the architect, from the reads listed at the end of this report.
- **Base.**
  - The twin's branch is cut from `origin/release/v0.2` at 072ca75f, or at its head when it is cut; the PR body names that head (see open point 3).
  - No merge of main, and no record path. The form and its amendments go on main; the branch carries no form.
  - The advisor checks and merges the twin (ADV-2026-11-26-21 item 1). The sitting folder is not touched (ADV-2026-12-06-40 item 5).
- **Order.**
  1. The form goes on main.
  2. The custodian runs the span check again for release/v0.2 at the form's commit, with the open PRs into release/v0.2.
  3. Then the build. There is no form gate (open point 6), and no code is written before steps 1 and 2 are done.
- **Append-only** and **Turn:** as G-Y4's.

## §0. Disclosure

### 0.1 The string
- **Place.** The constant `CURRENT_VIEW_DISABLED_REASON` in `frontends/shell/src/publish/PublishPanel.tsx`, rendered by `PublishControls` in `<p className="publish-scope-disabled-reason">`, inside the Row scope fieldset after both radio labels. Same as main.
- **Old.** The two-line declaration, verbatim from the branch at 072ca75f:
````text
export const CURRENT_VIEW_DISABLED_REASON =
  "Not available yet — the map has not drawn this file's data. Pan or zoom the map, or choose Whole dataset.";
````
  On my read it is byte-identical to G-Y4 §0.1's Old: the apostrophe is U+0027 and the dash U+2014. I ran no hash.
- **New.** Verbatim from G-Y4's form §0.1, its fence. Amendment 1 does not change it.
````text
The map hasn’t drawn this file’s data yet. Pan or zoom the map, or choose Whole dataset.
````
  - The two apostrophes are U+2019, as the human typed them (G-Y4 §0.1, "Apostrophes").
  - 88 code points and 92 bytes, by my hand count, which agrees with G-Y4 §5's prediction. The byte check's count governs.
  - No mark, and without the third sentence of the human's line (G-Y4 §0.1).
- **Whose words.** The human's (ADV-2026-12-06-14 items 4 and 7; ADV-2026-12-06-01 item 9).
- **The branch's Old against main's Old before G-Y4.**
  - The constant, its doc comment and the two test lines are the same, by my read against the removed lines of PR 416. Only their line positions differ.
  - Row G1's Old span is the same. The rest of the row differs from main's (§2.4).
- **Places of the string that are missing on the branch:** none. All four places exist.
- **One step of G-Y4's reasoning does not exist on the branch: the summary.** On the branch the Export section composes no summary. A click on Export interactive map… opens the native picker and then the approval dialog (row G1 says "no refusal/summary block is present"; G2 and G3 describe the picker and the dialog). §2.1 reads "or choose Whole dataset" without it.

### 0.2 The row-scope sentence stays
As G-Y4's §0.2, with the branch's own facts:
- On the branch, S-24 is `PublishScope::row_scope_sentence` in `frontends/shell/src-tauri/src/publish.rs`, shown in the approval dialog's Row scope line, with no `[P6 placeholder]` mark.
- Its test there is `the_viewport_bbox_row_scope_sentence_is_the_humans_words_with_the_four_numbers` (main's is `…_is_the_advisors_words_…`).
- The twin leaves both as they are.

### 0.3 The span check
- **What G-Y4 §0.3 and §9 said, checked on the branch.** They say the Old was found in the same four files on release/v0.2. I confirmed this by my own Grep at 072ca75f, on F1, on F2 and on the sentence both versions share, over the whole tree with `governance/` left out (`state/` too in a second pass). Each of these files holds the Old on one line:
  - `frontends/shell/src/publish/PublishPanel.tsx` (the constant's literal);
  - `frontends/shell/src/publish/PublishPanel.test.ts` (UPP1's `toBe`);
  - `frontends/shell/src/App.selection.test.tsx` (RCV3's text assertion);
  - `frontends/shell/MANUAL-WALKTHROUGH.md` (row G1).

  The custodian's rerun at G-Y4's form commit (`state/consults/2026-12-14-the-strings-piece-g-y4-the-span-check-again-at-the-forms-commit-79b17242-by-the-custodians-script.md`, its release/v0.2 section) records the same four places at 072ca75f.
- **No branch file holds the Old that main's did not.**
  - `styles.css` names only the class.
  - The other hits are records under `state/`.
- **The New is in no product file on the branch.**
- **Open PR 413** (G-N1's twin, head 44bbdd5c in that record) changes `MANUAL-WALKTHROUGH.md` and `PublishPanel.test.ts`, which are two of the twin's four files.
  - Its six hit lines in the record are the row-G1 difference between branch and main, not a change to Y4.
  - At 072ca75f, row G8 still holds the pre-N1 placeholder, so PR 413 is not merged on the branch.
  - See open point 3.

### 0.4 No other disclosure
- No test was run, and nothing was measured.
- docs/09, ADR-019, ADR-020 and `capabilities/` were not opened; the build gates read them for §9's posture lines.

## §1. What this preregistration may and may not claim
As G-Y4's §1, with these differences:
- "anything about `release/v0.2`" becomes "anything about main".
- **May not claim** (added): that the New was seen in the running app on the branch.
- "M-Y4-1 to M-Y4-3" means those mutations as §4.3 below applies them to the branch.

## §2. The change, stated before it is applied

### 2.1 Each clause of the New against the branch's code
**Re-read on the branch**, by symbol:
- `PublishPanel.tsx`: `currentViewOptionDisabled`, `CURRENT_VIEW_DISABLED_REASON`, `PublishControls` (the radios, the reason paragraph, the `publish-open` `disabled` expression `busy || (scope === "current" && currentDisabled) || state.kind === "dialog"`), `resolvePublishScope`, the panel's `scope` state (initial `"current"`), the `useSyncExternalStore` read `getViewBox() !== null`, and the doc of `PublishPanelProps.getViewBox`.
- `App.tsx`: `handleAdmitted` (`viewBox.set(null)`), `showBox`, and the `WorkingCanvas` element's `onViewShown`, `onViewportChanged` and `onViewportWithinLastQuery`.
- `canvas/WorkingCanvas.tsx`: `fitToExtent`, `reportViewport`, the one-shot auto-fit in `pushBatch` and `pushTileBatch` (`hasAutoFitRef`), `fitToBounds`, `applyView`, `onResize` and `onViewStateChange`.

**Where the view box is written.** By Grep over non-test files in `src`:
- `viewBox.set(` occurs twice: `handleAdmitted` (null) and `showBox` (non-null, guarded on `admittedDatasetRef`).
- `showBox` is reached from `onViewShown`, from `onViewportChanged` and from `onViewportWithinLastQuery`.
- The store is `createViewBoxStore` (`feature/FeaturePanel.tsx`).

The branch's code for this is the same as G-Y4 §2.1 describes on main.

| clause | on the branch | place |
|---|---|---|
| "The map hasn’t drawn this file’s data yet" | **True.** The box is null from `handleAdmitted` until a report. The auto-fit runs at the first batch with a non-null extent; `fitToExtent(…, false)` calls `render()`, then `onViewShown`. A batch with no features, or only null geometry, does not use up the auto-fit (the comment and the `residentExtentRef` test in `pushBatch`; `pushTileBatch` the same). The doc of `getViewBox` says that no data of this file is drawn while the box is null (paraphrase). | `WorkingCanvas.tsx` `pushBatch`, `pushTileBatch`, `fitToExtent`; `PublishPanelProps.getViewBox` doc |
| "yet" | **True.** D-1 holds on the branch (§5). | as above |
| "Pan or zoom the map" | **True.** `onViewStateChange` calls `reportViewport(computeAuthoritativeViewportBbox(…))` on every tick, which reaches `onViewportChanged` and then `showBox`, with no debounce. `scope` starts at `"current"`, so Current view is then already checked. | `WorkingCanvas.tsx` `onViewStateChange`, `reportViewport`; `App.tsx` `onViewportChanged`; `PublishPanel` `scope` |
| "or choose Whole dataset" | **True.** The other radio's label is `Whole dataset` and it is never disabled. `resolvePublishScope("whole", …)` returns `{ kind: "whole-file" }` with no box. The button's term `scope === "current" && currentDisabled` then fails, so Export interactive map… is enabled while the panel is neither busy nor in its dialog. On the branch no summary step is involved (§0.1). | `PublishControls`; `resolvePublishScope`; the `publish-open` `disabled` expression |

- **Untrue clauses: none.** Nothing goes to the advisor or the human.
- **D-1 holds on the branch.**
  - The empty or null-geometry file and the session that ends before the first draw: same code.
  - The baseline arm is reached only by the dev-gated `setResidencyArm` (`App.tsx`'s registration under `isInstrumentedBuild()`; `limits.ts`: `DEFAULT_RESIDENCY_ARM` is `"candidate"`).
- **D-2 holds on the branch.** `onZoomToLayer` calls `canvasRef.current?.fitToBounds()`, which returns false when `chooseFitTarget(fitAnchorRef.current)` is null, and nothing moves.
- **D-3 holds.** `applyView` calls `fitToExtent(…, false, view)`, which reports through `onViewShown` before any data.

### 2.2 The product file (`PublishPanel.tsx`)
- **The literal:** Old to New, keeping the two-line shape. The added and removed lines are byte-identical to PR 416's.
- **The doc comment.**
  - The branch's Old is the one line, byte-identical to G-Y4 §2.2's Old, by my read.
  - The New is open point 1. My recommendation is ADV-2026-12-14-14 item 5's fence byte for byte, as on main.
  - Its clauses checked on the branch:
    - "shown while the view box is null": `PublishControls` over `getViewBox() !== null`. True.
    - "which it is after an open until the map first reports the view it shows (`getViewBox`'s doc)": `handleAdmitted` and `showBox`. The branch's `getViewBox` doc says the box is null after each open until the canvas first reports the view it shows (paraphrase). True.
    - "the first two sentences of their answer at the sitting's row Y4 (block (iii), filed 2026-12-06)": true once the byte check passes.
    - "approved with ADV-2026-12-06-14 item 4": true. Item 7 sends the string to v0.2, and the comment does not say otherwise.
    - "in place of their words of 2026-10-14 (the form's Amendment 4, item 3)": true as history. The branch's Old comment gives the same, and `governance/forms/frontends/EXPORT-CURRENT-VIEW-AFTER-UNREPORTED-FIT-PREREGISTRATION.md` exists on the branch. I ran a Grep count only; I did not open it.
    - "copied by script from the filed source that the form of the strings piece G-Y4 names (`strings-g-y4-current-view-reason`)": true if the twin's worker copies from that same filed source (open point 2).

      That source, G-Y4's form and the node all live on main only; a Grep of `state/` on the branch for the `Y4: ` line finds nothing. The clause names them and is not made untrue by that. A gate that reads it otherwise reports a Documentation finding.

### 2.3 The test literals
- **`PublishPanel.test.ts`**, test `a disabled Current view shows the reason, and an available one shows none (UPP1)`: its `toBe` literal.
- **`App.selection.test.tsx`**, test `RCV3: Current view is available once the map has drawn the data, with no pan or zoom reported, and Export carries that box`: the literal of its `text(".publish-scope-disabled-reason")` assertion.
- Each Old line is byte-identical to G-Y4 §2.3's, by my read. Each added line equals PR 416's added line byte for byte.
- UPP1's other two assertions use the branch's helper `render(…)`, where main has `renderControls(…)`. They are not changed.

### 2.4 The walkthrough: row G1 on the branch
- **Row G1 on the branch** differs from main's outside the span. On my read, the branch's row G1 has no purpose line, no selection sentence, no summary, and no "button stays disabled until that summary is shown" or "choosing Whole dataset gets one". It says "Current view is enabled and no reason paragraph appears", and ends "no refusal/summary block is present".
- **Old span**, verbatim from the branch (byte-identical to G-Y4 §2.4's Old span by my read; it occurs once):
````text
While it is disabled, a reason paragraph below the two options reads, verbatim, *"Not available yet — the map has not drawn this file's data. Pan or zoom the map, or choose Whole dataset."* (`CURRENT_VIEW_DISABLED_REASON` in `frontends/shell/src/publish/PublishPanel.tsx`, the human's words; Part Y's Y4 is their sight).
````
- **New span**, verbatim from G-Y4's form §2.4 (the advisor's words, ADV-2026-12-14-14 item 6, with the human's two sentences inside, copied by script):
````text
While it is disabled, a reason paragraph below the two options reads, verbatim, *"The map hasn’t drawn this file’s data yet. Pan or zoom the map, or choose Whole dataset."* (`CURRENT_VIEW_DISABLED_REASON` in `frontends/shell/src/publish/PublishPanel.tsx`, the human's words, given at the sitting's row Y4).
````
- **Clause check on the branch.**
  - "a reason paragraph below the two options": the `<p>` after both labels, inside the fieldset. True.
  - "the human's words, given at the sitting's row Y4": the filed source. True. The sitting walked release/v0.2's walkthrough (ADV-2026-12-06-01, its "Read by me").
- **The rest of row G1, checked on the branch.**
  - "disabled only until the map draws the file's first data, or until a pan or zoom if one comes first": `handleAdmitted`, the auto-fit and `onViewStateChange`. True.
  - "Current view (checked by default)": `scope` starts at `"current"`. True.
  - "below them, one Export interactive map… button": true.
  - "no refusal/summary block is present": true.
  - Outside the span, the branch renders a purpose line and a selection sentence that row G1 does not mention. That makes nothing untrue, and it is not the twin's (open point 7).
- **The twin's row G1 line** is the base's line with the Old span replaced by the New span, and nothing else changed. It is not PR 416's added line.

### 2.5 Places that stay, each with its reason
As G-Y4's §2.5, at the branch's places:
- **Row Y4.** The branch's wording ends "and the Row scope sentence in the approval dialog". It describes the condition and stays true.
- **Row Y1:** true.
- **Part G's e2e table `OPEN` row** ("disabled reason text"): it quotes no words.
- **The disabled-reason history line in the walkthrough:** history.
- **Row N5** ("enabled once the map has drawn this file's data"): it describes the condition and stays true. Not named in G-Y4 §2.5.
- **KNOWN-LIMITATIONS item 42.** Its on-main paragraph's "It can be chosen as soon as the map has drawn the file's data." stays true. No line holds the Old.
- **`styles.css`:** the class only.
- **The RECORDED MUTATION comments** over UPP1's describe block, RCV2 and RCV3: they record observations and quote no old words.
- **S-24 and its test** (§0.2), and the records.

### 2.6 The suites and the e2e README
- No suite under the branch's `frontends/shell/e2e/` holds the Old, the class or the constant.
- `export-view.mjs` E-CV-OPEN asserts only the radio's `disabled`.
- The README's export-view paragraphs quote no reason words, and the New makes none of them untrue.
- If a gate finds a sentence made untrue, the procedure is G-Y4's §2.6.

## §3. Fixtures
None.

## §4. Tests and mutations

### 4.1 The two test literals that change
UPP1 and RCV3, by the names given in §2.3, which are the same on the branch as on main.

### 4.2 Tests that stay (names on the branch)
- `PublishPanel.test.ts`: describe `currentViewOptionDisabled (NEXT-CUT.md P3 item 3; UPP1)`, with `disabled while the map has no view box` and `enabled once it has one`.
- `App.selection.test.tsx`:
  - `RCV2: a reopen empties the view box: Current view is disabled again, and a prepare is refused with no call` (main's name says "a summary");
  - `RCV1: after an issued Apply and the fit it triggers, Current view sends the box the fit showed`;
  - `RCV4: a refused Apply's recovery re-issues the box of the last pan or zoom, not the box a fit showed since`.
- `publish.rs`: `the_viewport_bbox_row_scope_sentence_is_the_humans_words_with_the_four_numbers`.
- No test is added (ADV-2026-12-14-14 item 3).

### 4.3 The mutations, as on the branch
| id | mutation on the branch | must fail | stay green |
|---|---|---|---|
| M-Y4-1 | in the constant's literal only, each U+2019 becomes U+0027 | UPP1 at its `toBe`; RCV3 at its text assertion | RCV2 |
| M-Y4-2 | in `PublishControls`, `{currentDisabled && (` (once in the file) becomes `{true && (` | UPP1 at `not.toContain("publish-scope-disabled-reason")`; RCV3 at "no reason" | RCV2 |
| M-Y4-3 | in `App.tsx`, the `showBox(bbox);` line of the `onViewportChanged` callback is removed (not the one in `onViewportWithinLastQuery`) | RCV2 at "A has reported a box" | UPP1; RCV3 |

- Under M-Y4-3, I expect RB17 (`RB17: the split is shown only from a reported box, and the within-report counts as a report`) to fail too: it reads the split after `onViewportChanged` alone, as on main (G-Y4's Amendment 1 item 5). It is recorded by name and assertion, and it is not a falsification.
- `App.tsx` is not one of §7's files. M-Y4-3 is applied, observed and reverted, and never committed.
- How each is read: as G-Y4's §4.4 steps 1 to 4, at the twin's build commit.
  - A record names any test text on the unmerged branch by the build commit's id.
  - No record calls a `verify-mutation` run an observation of a mutation.

### 4.4 The byte check
As G-Y4's §4.5, with these differences:
- **Step 1.** The filed source is not on the branch. The script reads it from main by `git show <main commit>:state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`, at a main commit the worker's report names, and applies the same cut. Expected: 92 bytes, 88 code points, two U+2019.
- **Steps 2 and 3:** as G-Y4's, on the branch's files. Each anchor occurs once on the branch.
- **Step 4** (if open point 1 is (a)): the line above the declaration equals the line in ADV-2026-12-14-14 item 5's fence, read from main at the same named commit.
- **Step 5:** as G-Y4's, on the branch's row G1 line.
- **New step 6.**
  - In `PublishPanel.tsx`, `PublishPanel.test.ts` and `App.selection.test.tsx`, the twin's removed and added lines equal PR 416's (`git diff d905f84b 9b111b28`) byte for byte.
  - The twin's row G1 line equals the base's row G1 line with exactly one replacement, Old span to New span.

### 4.5 No e2e series
No suite on the branch holds the string (§2.6), as G-Y4's §4.6 decided for main. No environment variables are named because no suite runs.

## §5. Predictions, declared unchanged, invalidators, falsification, gaps
As G-Y4's §5, with these differences:
- **Predicted:**
  - the byte check passes all six steps;
  - the CI that starts on a PR into release/v0.2 is green.
- **Declared unchanged** (added): `PublishDialog.tsx`, `publish.rs` (S-24 among it), KNOWN-LIMITATIONS, the e2e suites and their README.
- **Invalidators.**
  - 1, 2, 4 and 6 as G-Y4's.
  - 3 is read on release/v0.2 and the open PRs into it.
  - 5: an Old at the twin's base differs from §0.1, §2.2, §2.3 or §2.4.
  - New: any commit that merges main; a conflict with release/v0.2's movement, PR 413 included (open point 3).
- **Falsification:** as G-Y4's.
- **Gaps.**
  - D-1, D-2 and D-3: as G-Y4's, each confirmed on the branch (§2.1).
  - D-4 is replaced: main has held the New since 9b111b28, and release/v0.2 holds the Old until the twin merges.

## §6. Instruments
As G-Y4's.

## §7. Declared values and ceilings
- **Ceiling:** at most 40 changed lines over at most 4 files, the form excepted (open point 5). An overrun is class 8, and this line is never edited to match. A fifth file enters only by an amendment (class 9) before any code of it.
- **Counted by** `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD`, read at a named commit.
- **The 4 files:**
  1. `frontends/shell/src/publish/PublishPanel.tsx`
  2. `frontends/shell/src/publish/PublishPanel.test.ts`
  3. `frontends/shell/src/App.selection.test.tsx`
  4. `frontends/shell/MANUAL-WALKTHROUGH.md`
- **Estimate:**

| file | in | out | lines |
|---|---|---|---|
| `PublishPanel.tsx` (literal 1/1, doc comment 1/1) | 2 | 2 | 4 |
| `PublishPanel.test.ts` | 1 | 1 | 2 |
| `App.selection.test.tsx` | 1 | 1 | 2 |
| `MANUAL-WALKTHROUGH.md` (row G1's line) | 1 | 1 | 2 |
| **total** | **5** | **5** | **10** |

## §8. Block-on-sight
- **G-Y4's items 3 to 7 and 10 to 12 stand.**
- **Changed items:**
  - Item 1: the form is the twin's, and the span check is release/v0.2's.
  - Item 2: any path outside §7's four files; `App.tsx` or `WorkingCanvas.tsx` changed.
  - Item 8: a walkthrough change beyond row G1's one span; any other word of row G1 changed; row Y4 changed.
  - Item 9: S-24 (`row_scope_sentence`) or its test changed.
- **New items:**
  - 13: any commit that merges main;
  - 14: `PublishDialog.tsx`, `publish.rs`, KNOWN-LIMITATIONS or any e2e file touched.

## §9. Gates
- **No form gate** (open point 6).
- **Build gates: architect and reviewer, both full.**
  - Each reads `origin/release/v0.2...HEAD` (three-dot), from the twin branch's merge base with origin/release/v0.2.
  - Each checks against the branch's code, case by case as §2.1:
    - each clause of the New, D-1 and D-2 in ordinary use;
    - the doc comment's clauses;
    - row G1's New span and the rest of row G1.
  - Each checks the byte check (six steps) and the mutations' record.
  - Each says whether the suites and the e2e README stay out.
  - The reviewer checks the ceiling.
- **Posture.** Each build gate states, in so many words, "changes nothing", "changes" with where, or "cannot say", for each of:
  - (a) what docs/09 covers. The piece changes one display literal, one comment, two test literals and one walkthrough span. It touches no command, no capability, and no approval or audit path; on the branch the approval dialog (`PublishDialog.tsx`) and `publish.rs` are not touched.
  - (b) how the data plane admits a consumer (ADR-019, ADR-020). No data-plane code is touched.
  - (c) what the page is allowed to call: the app's commands (`commands.rs`) and the files under `capabilities/`. Neither is touched.

  Any sentence other than "changes nothing" goes to the advisor before the merge request.
- **Checks:**
  - `npm ci` and `npm run verify` in `frontends/shell` on the branch (the `verify` script exists in the branch's `package.json`);
  - the CI that starts on a PR into release/v0.2;
  - M-Y4-1 to M-Y4-3 as in §4.3;
  - the byte check;
  - the worker's foreground `node scripts/plan/verify-cites.mjs` with its exit code (open point 4).
- **No e2e series.**
- **No merge of main.** The advisor merges.

## §10. Amendments
(Opens empty.)

## Open points
1. **The doc comment** (`PublishPanel.tsx`).
   - The choice:
     - (a) ADV-2026-12-14-14 item 5's fence byte for byte, as on main;
     - (b) the same line with a branch tail naming the twin's node;
     - (c) the branch's Old. Its "approved on 2026-10-14" becomes untrue as provenance once the literal changes.
   - Recommendation: **(a).** Every clause is true on the branch (§2.2), and the line is then the same at the final merge of release/v0.2 into main. These are the advisor's words, not the human's.
2. **The copy source.**
   - The choice:
     - (a) the worker's script copies the New from the filed source, read from main by `git show` at a named main commit, and the byte check's step 6 also compares with PR 416's lines;
     - (b) copy from PR 416's added lines.
   - Recommendation: **(a).** The doc comment's "copied by script from the filed source" is then true on the branch.
3. **Open PR 413 shares two of the twin's paths** (`PublishPanel.test.ts`, `MANUAL-WALKTHROUGH.md`).
   - It is G-N1's twin. At 072ca75f its row G8 change is not on the branch. Its hunks (row G8; a new test) are not the twin's lines, by its form, so I expect no textual conflict. I did not read its diff.
   - The choice:
     - (a) cut the twin after PR 413 merges into release/v0.2, from the head at that time;
     - (b) cut now at 072ca75f. Before the merge request, the custodian's script compares the two PRs' hunks in the shared files, and the reviewer gives the shared paths a narrow read (as ADV-2026-12-12-25 item 8 has it for main).
   - Recommendation: **(a)** if PR 413 merges before the twin's build starts; otherwise (b). The span-check rerun at the form's commit records which.
4. **The cite check.**
   - On the branch, Governance CI's `pull_request` path filter (`.github/workflows/governance-ci.yml`) takes none of the four files, and the twin touches the walkthrough.
   - Recommendation: the worker runs `verify-cites.mjs` in the foreground with its exit code before the build gates (ADV-2026-12-12-27 item 6), as in the G-N1 twin. The custodian names the CI runs that start on a PR into release/v0.2.
5. **The ceiling.**
   - The choice:
     - (a) 40 over 4, as G-Y4's (ADV-2026-12-14-14 item 8);
     - (b) 20 over 4.
   - Recommendation: **(a)**, the same class and the same ceiling. The estimate is 10.
6. **Form gates.**
   - The choice:
     - (a) none, as G-Y4 had and as the twin models had;
     - (b) both.
   - Recommendation: **(a).** No clause is carried unread, and both build gates are full.
7. **Information only, no action in the twin: the rest of row G1 on the branch.**
   - The branch renders a purpose line and a selection sentence in the Export section that row G1 does not mention. Nothing in the row is made untrue.
   - Changing it would go past "nothing else" (ADV-2026-12-06-14 item 7).
   - Recommendation: none in the twin. The advisor holds it as a lead if wanted.
8. **The final merge of release/v0.2 into main.**
   - After the twin, the three code and test lines and the doc comment are byte-identical on both branches, if open point 1 is (a).
   - Row G1's line still differs outside the span, as it did before the twin.
   - Recommendation: declare it, to be settled at that merge, as in the other twins.

---

**Files read**
- D:/wt-data/twin-gy4-1215/ref: gy4-form-at-9b111b28.md, pr416-net.diff, pr416-net-numstat.txt, merge-first-parent.txt, SIZES.txt.
- Main worktree, read whole:
  - state/directives: 2026-12-14 ADV-2026-12-14-14, 2026-12-06 ADV-2026-12-06-40, 2026-12-06 ADV-2026-12-06-01 and 2026-12-12 ADV-2026-12-12-08;
  - governance/forms/frontends/G-AD-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md;
  - state/consults/2026-12-14-the-strings-piece-g-y4-the-span-check-again-at-the-forms-commit-79b17242-by-the-custodians-script.md.
- Main worktree, by Grep only:
  - the `Y4: ` line of state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md;
  - the numbered items of state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-….md;
  - G-N1-TWIN and G-ST-TWIN (walkthrough, cite-check and PR 413 lines; G-N1-TWIN's §2.4 read in part);
  - the c1c0ddcf span-check record (its header and PR 413 lines);
  - the G-Y4 form's path by its title.
- Branch worktree, read in part:
  - frontends/shell/src/publish/PublishPanel.tsx;
  - PublishPanel.test.ts (UPP1 region);
  - App.selection.test.tsx (RB17 to RB-DRAWN);
  - App.tsx (`handleAdmitted`, the canvas element);
  - canvas/WorkingCanvas.tsx (`reportViewport`, `fitToExtent`, `pushBatch`, `fitToBounds` to `resetFitForNewGeneration`, `pushTileBatch`'s auto-fit, `onResize`, `onViewStateChange`);
  - MANUAL-WALKTHROUGH.md (Part G intro, rows G1 and G2, part of G3);
  - KNOWN-LIMITATIONS.md item 42 and its comment;
  - .github/workflows/governance-ci.yml (its `on:` block);
  - src-tauri/src/publish.rs (`row_scope_sentence`).
- Branch worktree, by Grep only:
  - the Old fragments, the New and the class across the tree;
  - e2e/ and its README;
  - walkthrough rows Y1, Y4, N5 and the history lines;
  - `viewBox.set(`, `setResidencyArm`, `fitToBounds()` in App.tsx;
  - package.json scripts;
  - the workflows' `paths:`;
  - verify-cites.mjs (existence);
  - the EXPORT-CURRENT-VIEW form (count);
  - `state/` for the `Y4: ` line;
  - reopenNotices.ts for G-AD's New;
  - the G8 placeholder.

**Paths needed and not given**
- G-Y4's form path on main. I found it by Grep for its title: `governance/forms/frontends/G-Y4-CURRENT-VIEW-REASON-PREREGISTRATION.md`.
- PR 413's current state and diff. Not readable here (open point 3).
- The branch's DCO, Exposure-scan, Ported-notices and Rust-fmt workflow filters. Not read; the custodian names the runs.

**Departures from the brief**
- Read on the branch beyond the listed set: `publish.rs` (S-24, for §0.2), `governance-ci.yml` and the workflows' `paths:` lines, `package.json`, a Grep for `verify-cites.mjs`, a Grep count in governance/forms, a Grep of `state/` for the `Y4: ` line, and a Grep of `reopenNotices.ts`.
- On main I read the span-check record at 79b17242 and grepped the c1c0ddcf one.
- The human's approval message and ADV-2026-11-18-02 were not opened. A Grep count over state/directives by file name also matched ADV-2026-12-15-01, which I did not open.
- I ran no hash; each "byte-identical" above is by my read.

REPORT PATH: state/drafts/2026-12-15-the-current-view-reason-g-y4-twin-on-release-v0-2-architect-draft.md

No call was refused.
