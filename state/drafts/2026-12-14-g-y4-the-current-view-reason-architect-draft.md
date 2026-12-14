# Y4, the reason Current view cannot be chosen yet (G-Y4): the architect's draft at c1c0ddcf

*Filed by the custodian. The report of the architect (Opus), the first draft of the strings piece G-Y4 (PLAN node strings-g-y4-current-view-reason), under ADV-2026-12-06-40 items 1 to 3, read on a worktree of main at c1c0ddcfa9b07a0024318ff3ff5d3c88619d7d0a. By the facts script its first call was at 2026-12-14T21:58:07.868Z and its last at 2026-12-14T22:04:11.285Z, on claude-opus-5-5 alone, its calls Read 76, Grep 46, SubagentHandback 1, none of them into the main checkout. Received before 2026-12-14T22:05:05Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (16959 bytes, sha256 812bace4e9e0b01d44c718047c462ce011d712fa82caf44943c76caf19ed0ff3). A draft, not a gate verdict. It goes to the advisor once, with the span check (`state/consults/2026-12-14-the-strings-piece-g-y4-the-span-check-at-c1c0ddcf-by-the-custodians-script.md`), before any form is committed (ADV-2026-12-12-08 item 1).*

---

G-Y4 DRAFT AT c1c0ddcf: strings 1; untrue clauses 0; places on main 5; open points 4; full form: yes

The head is the brief's commit, c1c0ddcfa9b07a0024318ff3ff5d3c88619d7d0a. I had no git tool, so I did not confirm it with git. Everything below that is not marked verbatim is paraphrase or my own words.

## 0. The string

**Old: as main has it.** File `frontends/shell/src/publish/PublishPanel.tsx`, symbol `CURRENT_VIEW_DISABLED_REASON`. The declaration spans two lines. Verbatim:
````text
export const CURRENT_VIEW_DISABLED_REASON =
  "Not available yet — the map has not drawn this file's data. Pan or zoom the map, or choose Whole dataset.";
````
- The apostrophe in "file's" is ASCII. The dash is the em dash as the Read tool shows it.
- `PublishControls` renders the string in `<p className="publish-scope-disabled-reason">`.
- Its doc comment (verbatim): `/** Why "Current view" is disabled (the form's section 2.4, OPEN-1 (a)). These words are the human's, approved on 2026-10-14 (the form's Amendment 4, item 3). */`

**New: the source.** The file is `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`, on the line that begins `Y4: `. The whole text after `Y4: `, verbatim:
````text
The map hasn’t drawn this file’s data yet. Pan or zoom the map, or choose Whole dataset. Not seen during my run; wording reviewed here.
````

**Which words are the string, and which are the remark: not settled by the filed sources. This is open point 1, and I choose nothing.**
- **What points to a split.** Row Y4 of the walkthrough on main asks in its expected outcome (verbatim): `Record the wording you approve or replace. If you did not see the reason in this run, say so.` The third sentence, "Not seen during my run; wording reviewed here.", reads as the answer to that second request.
- **What does not settle it.**
  - The approved ADV-2026-12-06-14, item 4, and ADV-2026-12-06-01, item 9, name "Y4" without saying which words it covers.
  - The evidence-reader's inventory, part 2, quotes the whole line as the answer.
- **The two candidates**, each verbatim from the source:
  - (a) the first two sentences only: `The map hasn’t drawn this file’s data yet. Pan or zoom the map, or choose Whole dataset.`
  - (b) all three sentences, as given above.

**The apostrophes.** In "hasn’t" and "file’s" the human's line has curved apostrophes, which the Read tool shows as U+2019. They stay as typed (ADV-2026-12-06-14, item 4; ADV-2026-12-06-01, item 9). I could not read the bytes, so the custodian's script confirms them. The New also drops the Old's "Not available yet — " prefix and its em dash.

**Span fragments** (main does not already hold the New):
- F1, verbatim: `the map has not drawn this file's data` (ASCII apostrophe). It is the fragment the inventory searched.
- F2, verbatim: `Not available yet`
- Neither fragment contains placeholder text.
- **Hits on main, outside `state/`:**
  - the four holders listed in §2;
  - two governance forms that are records: `EXPORT-CURRENT-VIEW-AFTER-UNREPORTED-FIT-PREREGISTRATION.md` and `WALKTHROUGH-CURRENT-VIEW-ROWS-G1-N5-PREREGISTRATION.md`, both under `governance/forms/frontends/`. These are known hits and they stay.
- Walkthrough row Y4 ("has not drawn the file's data") and KNOWN-LIMITATIONS item 42 ("has drawn the file's data") do not match F1.
- **Not a fragment:** "Pan or zoom the map, or choose Whole dataset." Both the Old and the New contain it.
- **An optional check for the New**, verbatim: `The map hasn’t drawn this file’s data yet`. No file outside `state/` holds it on main.

**The Row scope sentence.** The table says it is N1's. On main it is not:
- N1 is `FILTER_SCOPE_SENTENCE` (the summary's `filter_scope`). G-N1 has merged it in the human's words.
- The summary's row-scope sentence, which row Y4 names, is `PublishScope::row_scope_sentence` in `frontends/shell/src-tauri/src/publish.rs`. For a viewport box it is S-24: the advisor's words, marked `[P6 placeholder]`, pinned by the test `the_viewport_bbox_row_scope_sentence_is_the_advisors_words_with_the_four_numbers`.
- The human's Y4 line gives no words for it. So nothing of it is left for G-Y4, and S-24 stays marked. Open point 2 asks the advisor to confirm.

## 1. Each clause against main's code

**When the reason shows.**
- `PublishControls` renders the paragraph when `currentViewOptionDisabled(currentViewAvailable)` is true. `currentViewAvailable` is `viewBox !== null`, read through `useSyncExternalStore` on App's `viewBox` store.
- `handleAdmitted` in `App.tsx` sets the store to null at every open. No other code sets it to null.
- Only `showBox` in `App.tsx` sets it non-null, and only from the current dataset's canvas. Three callbacks reach `showBox`:
  - `onViewShown`: the auto-fit, a saved view's `applyView`, or a resize after a camera write;
  - `onViewportChanged`: a pan or zoom tick, Zoom to layer's fit, or the canvas growing;
  - `onViewportWithinLastQuery`.

| clause | verdict | behind it |
|---|---|---|
| "The map hasn’t drawn this file’s data yet" | **True.** While the box is null, the auto-fit has not run. The auto-fit runs at the first admitted batch with a non-null extent and renders before it reports. A batch with no features, or only null geometry, does not use it up. The prop doc says the same: "No data of this file is drawn while it is `null`". | `WorkingCanvas.tsx` `pushBatch` and `pushTileBatch` (`hasAutoFitRef`, `fitToExtent(…, false)` then `onViewShownRef`); `PublishPanelProps.getViewBox` doc |
| "yet" | True. The cases where the map draws nothing by itself are in D-1 below. The words stay literally true there. | as above |
| "Pan or zoom the map" | **True:** each pan or zoom makes Current view choosable. A pan or zoom tick (drag, wheel, double-click) runs `onViewStateChange`, which calls `reportViewport`, then `onViewportChanged`, then `showBox`. The option is enabled and the reason goes on that tick, with no debounce. Current view is the default choice, so it is already checked. | `WorkingCanvas.tsx` `onViewStateChange`, `reportViewport`; `App.tsx` `onViewportChanged`; `PublishPanel` `scope` initial `"current"` |
| "or choose Whole dataset" | **True.** The other radio's label on main is exactly `Whole dataset`. Choosing it needs no box (`resolvePublishScope("whole", …)`), the summary is asked for, and the button's disabled condition no longer holds. | `PublishControls` label; `resolvePublishScope`; the `publish-open` `disabled` expression |
| the remark (only if candidate (b) is taken) | Cannot say. It reports the human's run, not the app. | — |

Untrue clauses: none. One case to note for the advisor: if the user clicks Zoom to layer before any data has arrived, `fitToBounds` returns false and nothing moves, so the option stays disabled. I read "zoom the map" as a zoom of the map, not that button, so this is not an untrue clause (D-2).

## 2. The places G-Y4 changes, and the form's design

**Product.** `frontends/shell/src/publish/PublishPanel.tsx`:
- The literal of `CURRENT_VIEW_DISABLED_REASON` goes from Old to New, copied by script from the filed source. The two-line declaration shape is kept.
- Its doc comment changes. New, in my words (not a quotation; the worker applies them):
  `/** Why "Current view" is disabled (the form's section 2.4, OPEN-1 (a)): shown while the view box is null, which it is after an open until the map first reports the view it shows (`getViewBox`'s doc). These words are the human's, given at the sitting's row Y4 (block (iii), filed 2026-12-06) and approved with ADV-2026-12-06-14 item 4, in place of their words of 2026-10-14 (the form's Amendment 4, item 3); copied by script from the form of the strings piece G-Y4 (`strings-g-y4-current-view-reason`). */`
- Clause check of that doc comment:
  - "shown while … null": the `PublishControls` condition.
  - "after an open until … reports": `handleAdmitted` and `showBox`.
  - "in place of … 2026-10-14": main's own doc comment.

**Tests that pin the string now.** Both change their literal only:
- `frontends/shell/src/publish/PublishPanel.test.ts`, test `a disabled Current view shows the reason, and an available one shows none (UPP1)`: its `toBe` literal. Its `toContain` assertion reaches the string through the constant.
- `frontends/shell/src/App.selection.test.tsx`, test `RCV3: Current view is available once the map has drawn the data, with no pan or zoom reported, and Export carries that box`: the `text(".publish-scope-disabled-reason")` literal.
- Each literal becomes the New, copied by script.

**No suite holds the old words.** I searched `frontends/shell/e2e/*.mjs`. `export-view.mjs` E-CV-OPEN asserts only the radio's state, and the e2e README holds none of the old words.

**Walkthrough: `frontends/shell/MANUAL-WALKTHROUGH.md`, row G1, expected column.** One span changes.
- Old span, verbatim:
````text
While it is disabled, a reason paragraph below the two options reads, verbatim, *"Not available yet — the map has not drawn this file's data. Pan or zoom the map, or choose Whole dataset."* (`CURRENT_VIEW_DISABLED_REASON` in `frontends/shell/src/publish/PublishPanel.tsx`, the human's words; Part Y's Y4 is their sight).
````
- New span: my words, with the New inside copied by script. It is shown here for candidate (a); under (b) the quote takes all three sentences.
````text
While it is disabled, a reason paragraph below the two options reads, verbatim, *"The map hasn’t drawn this file’s data yet. Pan or zoom the map, or choose Whole dataset."* (`CURRENT_VIEW_DISABLED_REASON` in `frontends/shell/src/publish/PublishPanel.tsx`, the human's words, given at the sitting's row Y4).
````
- Clause check: "their sight" changes to "given at … Y4", because the human said the reason was "Not seen during my run". The rest of row G1 stays true: "disabled only until the map draws the file's first data, or until a pan or zoom if one comes first" matches `handleAdmitted`, the auto-fit and `onViewStateChange`.

**Places that stay, each with its reason:**
- Walkthrough row Y4: it describes the condition and stays true. The Part Y result log is not touched.
- Walkthrough row Y1, the `OPEN` row of the e2e table, and the 2026-08-22 history line on the disabled-reason line: none of them quotes the old words.
- KNOWN-LIMITATIONS: no line holds the Old. Item 42's on-main paragraph ("It can be chosen as soon as the map has drawn the file's data.") stays true.
- `styles.css` refers to the class only.
- The governance forms that hold the old words are records.

**Mutations.** Each is applied, the named tests run with vitest, the failure is recorded by test name and assertion at the build commit, then the change is reverted. No record calls a `verify-mutation` run an observation.

| id | mutation | must fail |
|---|---|---|
| M-Y4-1 | in `CURRENT_VIEW_DISABLED_REASON`, each U+2019 becomes U+0027 | UPP1 at its `toBe`; RCV3 at its text assertion |
| M-Y4-2 | `{currentDisabled && (` becomes always shown | UPP1 at `not.toContain("publish-scope-disabled-reason")`; RCV3 at "no reason" |
| M-Y4-3 | drop `showBox(bbox)` from `onViewportChanged` in `App.tsx` | `RCV2: a reopen empties the view box…` at "A has reported a box", and the open-point-3 test if it is added |

- M-Y4-1 proves the bytes are pinned only if each test literal was copied from the source and not typed. So a byte check also runs, as in G-AD §4.4: the constant's literal and both test literals are compared byte for byte with the filed New.
- **Tests added:** none, unless open point 3 rules one.

**Line count** (insertions plus deletions):
- `PublishPanel.tsx` about 4;
- `PublishPanel.test.ts` 2;
- `App.selection.test.tsx` 2;
- the walkthrough 2;
- total about 10 over 4 files, or about 24 with the open-point-3 test.
- Proposed ceiling: 40 lines over 4 files. An overrun is class 8.

**Full form: yes.** ADV-2026-12-06-40 item 2 and ADV-2026-12-06-01 item 9 make it one, because the string states the data's drawn state. The small size is no reason against it on main: the class follows what the string says, not how many lines change.

**Declared gaps for the form:**
- **D-1.** Cases where the map draws nothing by itself while the reason shows:
  - a file whose open gives no batch with geometry (no rows, or only null geometries), which I could not check against the engine;
  - a session that ends before the first draw, which leaves the box null;
  - the baseline arm's ceiling refusal of the first batch, which only the instrumented build reaches.
  In all three, "yet" stays literally true, and a pan or zoom still enables Current view.
- **D-2.** Zoom to layer before any data does nothing (§1).
- **D-3.** A reopened project with a saved view: `applyView` reports a box before any data, so the reason is not shown. The New makes no claim about that case.
- **D-4.** `release/v0.2` keeps its Old until the twin.

## 3. Security posture
- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page may call (the app's commands and the files under `capabilities/`): changes nothing.

The basis is the piece's scope: one TS literal and doc comment, two test literals and one walkthrough span. It touches no Rust file, no command, no capability and no protocol. I did not open docs/09, the two ADRs or `capabilities/` (they were not on the brief).

## 4. The twin
I expect `release/v0.2` to hold the same Old in `PublishPanel.tsx`'s constant and in the same two tests. Two sources point that way:
- the inventory's search with F1 found one hit each on V02 in `PublishPanel.tsx`, `PublishPanel.test.ts`, `App.selection.test.tsx` and `MANUAL-WALKTHROUGH.md`;
- ADV-2026-12-12-06 found Y4's line unchanged by G3.

I expect v0.2's row G1 to keep its pre-G3 wording. The code around the string is pre-G3 there, so the twin's form re-reads the clauses against v0.2's own code. The custodian's span check settles this. The twin is its own node after the merge (ADV-2026-12-06-40 item 5).

## 5. Open points
1. **Which words of the Y4 line are the string** (the walkthrough span in §2, the literal, both tests).
   - Choices: (a) the first two sentences, or (b) all three.
   - The evidence is in §0. I make no recommendation on the choice, as the brief directs. The advisor rules it, or asks the human in one line.
2. **The Row scope sentence that row Y4 names.**
   - Choices: (a) G-Y4 leaves S-24 (`row_scope_sentence`, marked) as it is; or (b) something more.
   - Recommendation: (a). The human gave no words for S-24, and N1 is already G-N1's and merged.
3. **Whether the piece adds one test for the remedy clause**, in `App.selection.test.tsx`: open a file, open the section, see the reason with the New, then `onViewportChanged(box)`; Current view is enabled and the reason is gone.
   - Choices: (a) add it, about 14 lines; or (b) none, so the clause rests on RCV2 and UPP1 together and on M-Y4-3.
   - Recommendation: (b), keeping the piece to strings, with M-Y4-3 recorded. Take (a) if the advisor wants the clause proven in one test.
4. **The e2e series.**
   - Choices: (a) no series, because no suite holds the string and the reason shows only before the first batch; or (b) run `export-view.mjs` once as a control.
   - Recommendation: (a).

## Files read
In D:/wt/read-gy4-1214:
- The seven named directives; for ADV-2026-12-12-07 the Read returned the whole file, and I relied on items 6 and 7 only.
- The approved ADV-2026-12-06-14 draft; the custodian's table; the inventory part 2, its G-Y4 part and its Unclear list.
- `governance/forms/frontends/G-AD-PART-AD-STRINGS-PREREGISTRATION.md`, the header and §0.1's opening, then §0.3 to the open points.
- Shell code:
  - `frontends/shell/src/publish/PublishPanel.tsx`;
  - parts of `PublishPanel.test.ts`, `App.selection.test.tsx`, `App.tsx`, `canvas/WorkingCanvas.tsx`, `styles.css`, `src-tauri/src/publish.rs` and `workspace/workspaceState.ts` (by grep);
  - the walkthrough's rows G1, Y and Z, and its 2026-08-22 history lines;
  - KNOWN-LIMITATIONS item 42.

## Paths I needed and was not given
- `governance/forms/frontends/EXPORT-CURRENT-VIEW-AFTER-UNREPORTED-FIT-PREREGISTRATION.md`: the "form" whose section 2.4 and Amendment 4 the doc comment cites; seen as grep lines only.
- `governance/forms/frontends/WALKTHROUGH-CURRENT-VIEW-ROWS-G1-N5-PREREGISTRATION.md`: grep lines only.
- The sitting script for block (iii).
- docs/09, ADR-019, ADR-020 and `frontends/shell/src-tauri/capabilities/`.
- The tree of `release/v0.2`.

## Departures from the brief
- The head was not confirmed by git.
- One Grep's output was too large, and the tool saved it to a file under `<profile>`. I did not open that file and searched again more narrowly.
- I saw a few lines of three governance forms that were not named, through Grep output only.

REPORT PATH: state/drafts/2026-12-14-g-y4-the-current-view-reason-architect-draft.md

No call was refused.
