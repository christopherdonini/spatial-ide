QUICKSTART BUILD GATE AT 2931600f2: FAIL; +5/-6, files 1; fences equal yes; clauses holding at v0.1.0 9 of 10; not holding 1; cannot say 0; posture changes nothing three times; cut/quickstart-two-places-of-v0-1-0 @ 2931600f23e1161be99bee8b0f13954b85ffc762

REPORT PATH: state/consults/gates/2026-12-24-quickstart-two-places-untrue-of-v0-1-0-build-gate-reviewer.md

The FAIL rests on the words of one sentence. The change itself is exactly what the ruling ordered. In the second text, "still writes the current view" is untrue in ordinary use straight after a filter is applied, which is the state the sentence describes. Finding 1 gives replacement words that fit the form's budget. All code findings are by reading at the tag (v0.1.0 = b391e43622056324c56d35cc33065305140a8415); nothing was run.

## 1. The change: as ruled
- **Size:** numstat gives 5 added, 6 removed, one file (`QUICKSTART.md`), one commit over the base. The form allows 6 and 7.
- **Fences:** my own script took the four fences from the filed ruling.

| Fence | Bytes | sha256 matches the ruling | In base | In head |
|---|---|---|---|---|
| Old 1 | 159 | yes, 0e7b36ac… | 1 | 0 |
| New 1 | 196 | yes, 4e9f1d37… | 0 | 1 |
| Old 2 | 438 | yes, 3ad9f8be… | 1 | 0 |
| New 2 | 334 | yes, 407dce7a… | 0 | 1 |

- **No other byte changed:** the base page with the two replacements equals the head page byte for byte (9861 bytes, sha256 8f2218b65090ce92453623d26ba420353c5f97f055f77de71b1231ee92319fa4, no CR). A control with one byte altered came out unequal.
- **Worktree:** porcelain was empty before and after my work.

## 2. First New text, at v0.1.0
1. **The style is held in memory only: HOLDS.**
   - `App` in `frontends/shell/src/App.tsx` holds it as `useState<StyleState>(DEFAULT_STYLE_STATE)`.
   - No localStorage, sessionStorage or indexedDB code exists in the shell or the bundle viewer; the only hits are comments saying there is none.
   - Publishing does copy the style into the bundle. The sentence before this one already says so.
2. **It is written to no project file: HOLDS.** The tag has no project-file code. The three hits for the term in the kernel, engine, protocol and shell sources are two comments and one line of `SKP-V0.md`.
3. **Opening a file, the same one or another, keeps the style: HOLDS.**
   - Every successful open goes through `runAdmitPath` (`AdmissionPanel.tsx`) to `handleAdmitted` and `admitAndResetStaleUiState` (`App.tsx`). No style setter is among its resets.
   - `setStyle` has one consumer, `StylePanel`'s `onChange`, which only the controls and Reset call. No effect calls it on mount.
   - `WorkingCanvas` remounts per dataset and starts `drawParamsRef` from the kept `style`.
   - The path does not test whether the file is the same one.
4. **It clears the applied filter: HOLDS.**
   - `admitAndResetStaleUiState` calls `setActiveFilter(null)`, bound to `commitActiveFilter`, which writes both the ref and the state. `App.test.ts` at the tag asserts that call.
   - A refused or cancelled open never reaches it, so the earlier dataset keeps its filter. That is not "opening a file".
   - One timing case, which does not block: an Apply that was throttled retries after `VIEWPORT_QUERY_MIN_INTERVAL_MS` through `issueQueryRef`. If an open completes inside that wait, the retry could reach the new dataset. Record it if a source comment is ever written for this sentence.

## 3. Second New text, at v0.1.0
5. **A filter is never part of what is published: HOLDS.** `PublishScope::to_query` (`frontends/shell/src-tauri/src/publish.rs`) is the only source of the published query, and both of its arms have `filter: None`. The whole-file arm is `ViewportQuery::all` (`engine/src/stream.rs`).
6. **The bundle format cannot record a row filter: HOLDS.**
   - `enum Filter` (`kernel/src/bundle/mod.rs`) has only `WholeFile` and `CoveringBboxIntersects`.
   - `preflight_pinless_parts` (`kernel/src/publish/mod.rs`) refuses a query that carries a predicate, with `RowFilterNotRecordable`.
7. **The app does not send one: HOLDS.** `publishPrepare` (`client.ts`) and `binding_publish_prepare` (`commands.rs`) carry the scope and a yes/no `filter_active`, never the predicate. That flag only adds `FILTER_SCOPE_SENTENCE` to the approval dialog. The refusal in clause 6 therefore cannot be reached from the app.
8. **With a filter applied, publishing writes the current view or the whole file, unfiltered: DOES NOT HOLD for "the current view" in its plain meaning.** "Unfiltered" and "the whole file" both hold. See finding 1.
9. **The rows the filter hides are in the bundle when they fall in the chosen scope: HOLDS.** `stream_for_publish` and `build_sql` (`engine/src/stream.rs`) select by the bounding-box test alone, or every row for the whole file.
10. **Entry 8 of `KNOWN-LIMITATIONS.md` says so: HOLDS for the file on this branch.** The tag's own copy of entry 8 says the opposite. Main's dated correction of 2026-10-10 explains that, so nothing is needed.

## 4. Sections 5 and 6 around the new texts
No other sentence of the two sections contradicts them. Outside those sections, the page's opening paragraph does; see finding 2.

## 5. Posture
- **docs/09:** changes nothing. One Markdown page changed, and no code.
- **How the data plane admits a consumer (ADR-019 and ADR-020):** changes nothing.
- **What the page may call (the commands and `capabilities/`):** changes nothing.

## Findings

**Finding 1. Correctness, blocking, wording only. New text 2, "still writes the current view".**
- **What happens at the tag:**
  - "Current view" publishes `lastViewportBboxRef.current`, read when Publish… is clicked (`getLastViewportBbox`, `runPrepare`).
  - `applyFilter` never writes that box. It calls `resetFitForNewGeneration`, and the next data batch moves the camera through `fitToExtent(…, false)`, in both `pushBatch` and `pushTileBatch`.
  - With `false`, `onViewportChanged` is not called, so the published box stays at the last pan or zoom.
- **What an operator meets:** open, pan, apply a filter, let the map move to the matches, then publish with the default scope. The bundle holds the earlier area, not the one on the map. No special timing is needed.
- **Already declared:** `KNOWN-LIMITATIONS.md` entry 42 states this and pins it at v0.1.0. The page does not point to it.
- **Whose words:** the advisor's, not the human's. A clause untrue at the tag goes to the advisor before the merge request (ADV-2026-12-18-26 item 3).

Proposed words, replacing the 4 lines of New text 2:

````text
A filter is never part of what is published. The bundle format cannot record a row filter, so the
app does not send one: with a filter applied, publishing still writes the scope you choose, **Current
view** or **Whole dataset**, unfiltered, and the rows your filter hides are in the bundle when they
fall in it (`KNOWN-LIMITATIONS.md`, entry 8). **Current view** is the map's area at your last pan or
zoom; applying a filter does not update it, even when the map then moves by itself (entry 42).
````

- **Figures:** 5 lines, 495 bytes without the final newline, sha256 aef77a4a43c2ccbde07d23376b8cf8520dcb49321883342e021beae12e20f6d5. The page would then be +6/-6 against the base, inside the form's limit.
- **Each clause of the proposed words, checked at the tag:**

| Clause | Evidence |
|---|---|
| The first sentence, the format, and not sending a filter | Clauses 5 to 7 above |
| The two scope names | The radio labels in `PublishControls` (`PublishPanel.tsx`) |
| Unfiltered; hidden rows included when in scope | Clauses 5 and 9 |
| "at your last pan or zoom" | In the shipped build the box is written only by `onViewportChanged`, called from `onViewStateChange` and from `fitToBounds` (Zoom to layer, a zoom). The only other write is the reset on open. Before any of these, Current view is disabled (`currentViewOptionDisabled`). |
| "applying a filter does not update it" | `applyFilter` only reads the box, and only to recover after a refusal |
| "even when the map then moves by itself" | The two `fitToExtent(…, false)` calls |

**Finding 2. Documentation, not blocking. The page's opening paragraph.**
- It says that what the installed application does is written from Part M of the walkthrough "and from nothing else" (verbatim).
- The two new texts come from `KNOWN-LIMITATIONS.md` and the code. Row M8 at the tag even suggests reapplying the filter if you want the bundle to carry it.
- The form and ADV-2026-12-18-26 item 4 keep this line out of scope, so it goes to the advisor together with finding 1.
- Proposed: for "and from nothing else" read "except where a sentence names another source". It adds one changed line, which with finding 1 makes +7/-7, one over the form's 6 added.

**Finding 3. Note, no action on the page. The worker's report.** The worker says it did not read the form or the ruling whole, and that it sent the commit and the push in one batch. My byte check covers the result.

## Commands
Each call ended without an error status. I printed an exit code only where shown; the inner commands of a compound call were not checked one by one.
- **Git reads on D:/wt/qs-1224:** `rev-parse`, `branch --show-current`, `status --porcelain` (twice), `diff --numstat`, `diff`, `diff --stat`, `log`, `ls-tree`, `ls-files`, `show v0.1.0:<path>`, `git grep … v0.1.0` and `git grep … HEAD`.
- **Text reads:** `cat`, `sed`, `grep`, `awk`, `head`, `tail`, `ls`, `wc`, `sha256sum`.
- **`node D:/wt-data/qs-1224/r/fences.mjs`:** exit 0.
- **`bash D:/wt-data/qs-1224/r/count.sh`:** exit 0. It counts the proposed words on copies in my folder, with `git diff --no-index`.
- **One rerun:** a command printed more than the tool shows, so I reran it in parts. I did not open the saved copy.
- **Written:** only in D:/wt-data/qs-1224/r: `fences.mjs`, `count.sh`, `proposed.txt`, `base.md`, `head.md`, `cand.md`.

## Files read
- **Whole, in the worktree:** `QUICKSTART.md`, the form, the rulings ADV-2026-12-18-26 and ADV-2026-12-19-36. Also whole: D:/wt-data/qs-1224/in-worker-report.md.
- **In part, in the worktree:** `KNOWN-LIMITATIONS.md` (heading, entries 4, 8, 10, and 42 with its comment cut short), `governance/RELEASE-0.1.md` (Amendments 21 and 22, long lines cut), `frontends/shell/MANUAL-WALKTHROUGH.md` (row M8), `governance/PLAN.yaml` (one line).
- **In part, at v0.1.0:**
  - under `frontends/shell/src`: `App.tsx`, `App.test.ts` (search only), `style/document.ts`, `style/StylePanel.tsx`, `canvas/WorkingCanvas.tsx`, `publish/PublishPanel.tsx`, `publish/PublishPanel.test.ts` (search only), `publish/PublishDialog.tsx`, `publish/client.ts`, `publish/types.ts`, `admission/AdmissionPanel.tsx`, `streaming/viewportStreamManager.ts`
  - under `frontends/shell/src-tauri`: `src/publish.rs`, `src/commands.rs`, `src/lib.rs`, `src/state.rs`, `capabilities/default.json`
  - `kernel/src/publish/mod.rs`, `kernel/src/publish/error.rs`, `kernel/src/bundle/mod.rs`, `engine/src/stream.rs`
  - `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `frontends/shell/package.json`, ADR-017 and ADR-024 (search only)

No call was refused.

---

*Filed by the custodian, whole, as it arrived (11125 bytes, sha256 82f760ac720526cc446356411555031e96ebcedf86bb398d92f24f1bfdd48c5f). The sha256 the report gives for its proposed words was computed again by the custodian from the reviewer's own file and is the same.*
