# G3, the export of a new local folder: the architect's final Amendment 1 to ADV-2026-12-07-14, stopped before any text (a map resized to a width or height of 0), not the form

*Filed by the custodian through a script from the final message of the architect (Opus), the agent of the revised draft resumed under ADV-2026-12-07-14 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-14-g3-way-a-by-one-wait-the-seam-taken-the-files-ceiling-the-marks-and-the-words-of-s-19-and-s-20.md`), so the facts below span both of its rounds. The advisor answered the stop in ADV-2026-12-07-15 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-15-g3-a-map-of-size-0-way-a-pr-397s-comment-words-and-pr-363-first.md`), way (A); by the facts script its first call was at 2026-12-07T04:59:13.956Z and its last at 2026-12-07T05:18:53.243Z, on claude-opus-5-5 alone, its calls Read 34, Grep 132, SubagentHandback 3. Received before 2026-12-07T05:21:34Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (6989 bytes, sha256 ecf1268e4d835a355897e0f358e6e1661424ab3ad71af885373a4f51d692d018). Nothing is changed.*

---

G3 AMENDMENT 1 FINAL: STOPPED — when the map is resized to a width or height of 0, what it shows changes but the view-box store does not, so the wait would never withdraw the shown summary.

Read basis: main @ 4d456ab4, in D:/wt/read-1207c (detached, read-only). I changed no file and wrote no amendment. ADV-2026-12-07-14 item 1 and the brief's step 1 both say a case like this goes back to the advisor before the commit.

## What I found

**The case.** The map's canvas is resized to a width or height of 0. This is in `frontends/shell/src/canvas/WorkingCanvas.tsx`, in the Deck's `onResize` handler, and in `frontends/shell/src/canvas/viewportBbox.ts`, `viewportAfterResize`.
- At a size of 0, `viewportAfterResize` returns `{ kind: "none" }` (its second guard).
- `onResize`'s third branch also needs `canvas.clientWidth > 0 && canvas.clientHeight > 0`.
- So nothing reaches `reportViewport`, `onViewportWithinLastQuery` or `onViewShown`. `App.tsx`'s `showBox` is not called, and the store from `createViewBoxStore` keeps the box from before.
- The map then shows no area. Under ruling item 1 the shown summary stays and the Export button stays enabled, because the store never changes. An export then sends an extent the map no longer shows. That is the outcome item 1 rejected way (b) for, reached without a pan.

**This is not new with this piece. It is declared today.** The prop doc of `PublishPanelProps.getViewBox` in `frontends/shell/src/publish/PublishPanel.tsx` reads, verbatim:

````text
   * **When the map has a width or a height of 0 this is not an area the map shows:** after a resize to 0 it is the box from before (the canvas reports nothing),
   * and after a fit at size 0 it is a box computed for 1 px. Current view sends it as it is, at both reads at the click. */
````

Today, prepare reads the same stale box at the click. The wait does not make this case worse; it fails to follow it, as the store does.

**Not established by my read:** whether ordinary use can bring the map to a width or height of 0 (a window or layout shrink). I did not read the layout's sizing rules.

**Every other way the view changes reaches the store, so the wait would see it.** Each item below names the code path and how it reaches the store.
- A pan or zoom tick, including a transition or a double-click zoom: `onViewStateChange` always ends in `reportViewport`, which calls `onViewportChanged`, then `showBox`.
- An origin recentre: the authoritative point stays the same, the tick still reports, and the view is unchanged.
- Zoom to layer and `fitToBounds`: `fitToExtent(…, true)` calls `reportViewport`.
- The auto-fit: `fitToExtent(residentExtentRef.current, false)`, at both of its call sites, calls `onViewShown`.
- A saved view at reopen: `applyView` calls `fitToExtent(…, false, view)`, which calls `onViewShown`.
- A fit at size 0: `fitToExtent` uses `clientWidth || 1`, so the store does change, to a box computed for 1 px. That is the declared case quoted above.
- A resize to a nonzero size, in three cases:
  - after a reported view, it becomes `query` (`reportViewport`) or `within` (`onViewportWithinLastQuery`);
  - after an unreported write, `onResize`'s third branch calls `onViewShown`;
  - with no camera yet there is no view, and the store stays `null`.
- `resetFitForNewGeneration`: it clears refs and moves no camera.
- The candidate arm: `residency/candidateArmSession.ts` writes no camera of its own. Its one fit is `fitToBounds` (its module doc), which reports.
- A new open: `App.tsx`'s `handleAdmitted` calls `viewBox.set(null)`, which is a store change.
- The DEV-only view-state seam (`setProps({ initialViewState })`) reports too. It is not in a release build.
- The camera is written in exactly three places (the doc of `cameraRef`: `fitToExtent`, `onViewStateChange` and the DEV seam), and each one reports.

## For the advisor: two ways to answer (I choose neither)

- **(A) Keep the declared limit.** Item 16 would add one sentence naming the case, citing the prop doc above: at a width or height of 0 the store keeps the box from before, so the summary is not withdrawn and Current view sends that box, as it does today. No code beyond ruling item 1.
- **(B) Follow the case.** The canvas would report a resize to 0 as "no view", for example by writing `null` to the store through a new canvas callback. This touches `WorkingCanvas.tsx` and `App.tsx`, and adds one file to the ceiling. Current view would then be disabled under `CURRENT_VIEW_DISABLED_REASON`, whose words are the human's. Their first clause, "the map has not drawn this file's data" (verbatim), would be untrue for a map that drew and then shrank. So (B) needs new words, or a separate reason.

## Ready once the advisor answers (no amendment text written)

- **Where the wait lives: `PublishPanel.tsx`.** It is the smaller change. The panel already takes `subscribeViewBox` and `getViewBox`.
  - The wait is one `debounce(…, VIEWPORT_QUERY_MIN_INTERVAL_MS)`. `debounce` is imported from `streaming/debounce.ts`, and `VIEWPORT_QUERY_MIN_INTERVAL_MS` (120) is exported from `streaming/viewportStreamManager.ts`.
  - It hangs on the panel's own `subscribeViewBox` listener. The same listener withdraws the summary at once, on the store's change.
  - The panel reads the settled value from `getViewBox()` when the wait ends.
  - It needs no new prop. `App.tsx` joins the files list through the seam item (ruling item 2), not through the wait, so it counts once.
- Items 2 to 6 of the brief are not affected by this case. I will write them as the brief gives them in the same pass as item 16.

## Files read this round (all under D:/wt/read-1207c)

- `frontends/shell/src/canvas/WorkingCanvas.tsx`:
  - Grep on the report sites, `notifyViewport`, the camera writes, `fitToExtent(`, `setProps({ initialViewState`, `applyView`, `resetFitForNewGeneration` and `projection`;
  - read: `fitToExtent`; the Deck's `onResize` and `onViewStateChange`.
- `frontends/shell/src/canvas/viewportBbox.ts`: `ResizeViewport` and `viewportAfterResize`, by Grep with context.
- `frontends/shell/src/residency/candidateArmSession.ts`: Grep for camera writes (one hit, in its module doc).
- `frontends/shell/src/App.tsx`: `handleAdmitted`'s opening lines.
- `frontends/shell/src` (no tests): Grep for size-0 handling. The only hit is the `PublishPanel.tsx` prop doc; the rest are CSS `min-width` hits.
- `frontends/shell/src`: Grep for `VIEWPORT_QUERY_MIN_INTERVAL_MS =` and `export function debounce`.
- From the earlier rounds and not re-read: `PublishPanel.tsx` (whole), `App.tsx` (the parts listed in my revised report), and `feature/FeaturePanel.tsx` `createViewBoxStore`.
- I did not open D:/wt-data/g3-am1/amendment-1-revised-draft-architect-1207.md this round. It is my own last hand-back, and the stop comes before any text from it is used.

REPORT PATH: state/drafts/2026-12-07-g3-export-of-a-new-local-folder-amendment-1-final-to-adv-2026-12-07-14-architect.md

No call was refused.
