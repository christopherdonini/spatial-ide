# G-Y4's twin on release/v0.2: Y4, the reason Current view cannot be chosen yet (preregistration, full form)

## Header
- **Authority.**
  - PLAN node `strings-g-y4-twin-on-release-v0-2`, proposed 2026-12-15, made under ADV-2026-12-06-40 item 5 and ADV-2026-12-14-14 item 9.
  - **The human's words and approvals:** as in G-Y4's Header, the same filed source (`state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`, the one line that begins `Y4: `).
  - Item 7 of ADV-2026-12-06-14 is the human's: the advisor's draft that the human approved in their message filed at `state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md`. Verbatim, the whole item, one line, copied by script from `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md` at cac0047a6351c7a2f5222729dfc47cca371d42e0 (sha256 of the line with its newline 1dc77cef14a98c69cfa5931a570048661d8a8e28b1c9e540baaeef0c557e4872):

````text
7. **They go into v0.2,** as my ruling of 2026-10-23 has it for the strings sighted at the sitting: each group as a piece of its own against `release/v0.2`, with its form and gates, changing those strings and what holds their words, and nothing else. AC10's 13 to 20 are the kernel's own refusal messages, so in v0.2 they change what the kernel sends as well as what the app shows. The advisor checks and merges each piece as ADV-2026-11-26-21 item 1 has it.
````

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
- Its test there is the_viewport_bbox_row_scope_sentence_is_the_humans_words_with_the_four_numbers (main's is `…_is_the_advisors_words_…`).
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
- `publish.rs`: the_viewport_bbox_row_scope_sentence_is_the_humans_words_with_the_four_numbers.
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

## Amendment 1 — 2026-12-15 — the custodian's, in the form's own commit, under ADV-2026-12-15-02: the draft taken; its eight open points answered; cut now from 072ca75f; the second to merge takes release/v0.2 in first; item 7 quoted; G-Y4's form named

*Made in the form's own commit, before any outcome. Everything above this amendment is the section of the architect's filed draft (`state/drafts/2026-12-15-the-current-view-reason-g-y4-twin-on-release-v0-2-architect-draft.md`) that begins at its title and ends before the separator above its list of files read, byte for byte, but for two changes: (a) ruled: in the Header, the bullet that paraphrased item 7 of ADV-2026-12-06-14 is replaced by that item, copied by script from the filed draft, and named as the human's (the ruling's item 9); (b) the custodian's, not ruled, made so that main's test-claims check reads no claim of a test on main: in §0.2 and §4.2, the name of S-24's test on release/v0.2, a test that main does not hold, is written without its backticks, its characters unchanged. Where the text above leaves a choice open, the answer below binds. The ruling is filed at `state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-02-g-y4s-twin-eight-open-points-as-recommended-cut-now-from-072ca75f-the-second-to-merge-takes-release-in-first.md`; each item below names the ruling's item, in paraphrase.*

1. **G-Y4's form.** Wherever this form says "as G-Y4's", "G-Y4's §" or "G-Y4's form", it names `governance/forms/frontends/G-Y4-CURRENT-VIEW-REASON-PREREGISTRATION.md` as it stands on main at d905f84be03a7b1315a132d8b7c724118d391747, with its Amendment 1. A later amendment to that form changes nothing of this one.
2. **Open point 1: (a)** (item 1). The doc comment is the fence of ADV-2026-12-14-14 item 5, byte for byte, as on main. The byte check has its step 4.
3. **Open point 2: (a)** (item 2). The worker's script copies the two sentences from the human's filed source, read from main at a main commit that its report names. The byte check has step 6 as well.
4. **Open point 3: (b)** (item 3). The twin is cut now, from 072ca75f, and does not wait for PR 413. Whichever of the twin and PR 413 merges second takes release/v0.2 in first, by one worker's merge commit of origin/release/v0.2 into its branch; then the custodian's script runs at the merged head, the reviewer gives the shared paths a narrow read, and CI is read at that head. Such a commit merges release/v0.2, not main: §5's new invalidator and §8's block-on-sight item 13 stay as written. A conflict that git does not settle by itself goes to the advisor before anyone resolves it.
5. **Open point 4: as recommended** (item 4). The worker runs `node scripts/plan/verify-cites.mjs` in the foreground, with its exit code, before the build gates. The custodian names the CI runs that start on the pull request.
6. **Open point 5: (a)** (item 5). At most 40 changed lines over at most 4 files.
7. **Open point 6: (a)** (item 6). No form gate. Both build gates are full, read the branch's own code, and each gives the three posture sentences in so many words.
8. **Open point 7: no action in the twin** (item 7). The advisor holds the rest of row G1 on the branch as a lead, for the walkthrough's next pass on that branch.
9. **Open point 8: declared as drafted** (item 8). Row G1's line differs between the branches outside the span, and that is settled at the final merge of release/v0.2 into main.
10. **The Authority quotes item 7** (item 9). Done in the Header above. Nothing else in this form is given as the human's words except the two sentences of the string.
11. **D-1 and D-2 at the build gates** (item 10). If a build gate reads D-1 or D-2 as an untrue clause that ordinary use reaches on this branch, it goes to the advisor unreworded, and the advisor brings it to the human.
12. **The rest of the draft stands** (item 10): the form on main; the span check for release/v0.2 at the form's commit, with the open pull requests into that branch; then the build worker. Nothing is merged from main into the branch, and the advisor checks and merges the twin (ADV-2026-11-26-21 item 1).
13. **Base.** At this commit release/v0.2 is at 072ca75f1bab3803836bd70606e070e129f25762 (git rev-parse, after a fetch). The span check of the Order's step 2 reads it, with the open pull requests into release/v0.2.

## Amendment 2 — 2026-12-15 — class 1, the closing amendment of the build

*References and hashes only. Nothing above is edited.*

1. **Head:** 092dbd630d9ca2c01118a895490520986ce9a984 on cut/strings-g-y4-twin-on-release-v0-2, draft PR 418 into release/v0.2, one commit whose only parent is 072ca75f. `git diff --numstat` from 072ca75f: `frontends/shell/MANUAL-WALKTHROUGH.md` +1/-1, `frontends/shell/src/App.selection.test.tsx` +1/-1, `frontends/shell/src/publish/PublishPanel.test.ts` +1/-1, `frontends/shell/src/publish/PublishPanel.tsx` +2/-2; 4 files, 10 lines against the ceiling of 40 (Amendment 1 item 6).
2. **The span check at the form's commit:** `state/consults/2026-12-15-g-y4-twin-span-check-release-v0-2-at-the-form-commit.md` (filed in d6556106, sha256 1067bea26cc18f5e0293220db12d52ebc49c009748368dbdf1759fe388faa9a6) (Amendment 1 item 12).
3. **Build:** the worker's report, `state/consults/gates/2026-12-15-strings-g-y4-twin-on-release-v0-2-build-worker-report.md` (filed in 8dab82e8, sha256 d307ce908823279db3498d81c35dbf091105a6fc0fbc8c80028c08e0c8437661).
4. **Gate, the architect's:** PASS WITH NOTES, gate-log row 1131, `state/consults/gates/2026-12-15-strings-g-y4-twin-on-release-v0-2-build-architect.md` (filed in this commit, sha256 a72f1c39db2fac660e9c862c0e7e694de78b3e56d95f1e79c12a3ba4aac92578).
5. **Gate, the reviewer's:** PASS WITH NOTES, gate-log row 1132, `state/consults/gates/2026-12-15-strings-g-y4-twin-on-release-v0-2-build-reviewer.md` (filed in this commit, sha256 c92d66b4a00eaad30618298801911e173ef180581fafc26d7c7e640ca93301eb).
6. **The two findings, words only, before the merge** (the architect's findings 1 and 2, the reviewer's finding 1; the filed worker's report stays as it is): the byte check's log, `w-06-bytecheck.log` in the worker's folder, holds 29 lines that begin `PASS` and 0 that begin `FAIL`, where the worker's report says 28; and the file that step 6 compared against, `pr416-net.diff`, equals `git diff d905f84be03a7b1315a132d8b7c724118d391747 9b111b28d59b1fa0ccf20d681f440420429a3c7f` byte for byte, 9b111b28 being PR 416's merge commit on main and d905f84b its first parent. The PR 418 body carries both.
7. **CI at the head:** 8 check runs, each completed with success, by `gh api` at 2026-12-15T03:20:29Z: every commit is signed off; no profile path in the range; ported-notices; tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing); typecheck · build · vitest · cargo test.
8. **Posture:** both gates give (a), (b) and (c) as changes nothing (section 9); neither reads D-1 or D-2 as untrue, so nothing goes to the advisor under Amendment 1 item 11.
