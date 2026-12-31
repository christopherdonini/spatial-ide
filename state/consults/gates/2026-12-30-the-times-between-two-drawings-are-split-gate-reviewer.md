VERDICT: FAIL — the times between two drawings at 68bc50e94 (cut/the-times-between-two-drawings-are-split @ 68bc50e942e28a346b1548d2b364cb7b0c60277f), reviewer: lines 122 of 150, files 3 of 3; the table built as written yes; orders of events that mislead 7; one clock yes; tests hold their claims 4 of 4; mutations red as named 4 of 4; short runs add up yes; blocking findings 1; posture (a) nothing (b) nothing (c) nothing

**In short:** the script does what the form's table says, but the table is wrong for P. A moving gap in which more than 120 ms pass after the last view line gets a plan's lines, so it is counted as `other`. `move` can then hardly hold a slow drawing. The form's section 4 would read "the drawing is not the cause" whether or not it is.

All counts below come from short runs. They are counts, not results, and I claim no cause.

## Answers

**1. Bounds.** Numstat is 43/0, 31/0 and 40/8, so 122 lines in three files, all in `frontends/shell/e2e`. No file of the app changes.

**2. The table against `kindOf`.** The result is the table's for every mix I tried.
- I tried all 512 subsets of nine line names: view-state, batch, tile-ingest, layers, viewport_query, stream-issued, candidate-residency-status, tile-view-budget, readout_confirmed.
- Each ran in the steps fit, zoom-to-layer, pan and zoom, in three orders. That is 6144 cases with 0 differences.
- The worker's reading of "no other line" changes nothing, because `arrival` is asked first.

**3. What lies in a gap.** By the code:
- **Drawing stamp:** `recordResidencyRenderTick` runs in deck's `onAfterRender`, after `renderLayers` has handed over the commands. It does not wait for the card.
- **`view-state`:** written in `onViewStateChange` and `fitToExtent`, before the drawing it causes. It lies in the right gap.
- **`tile-ingest`, then `batch`:** written in `pushTileBatch`. `render()` follows at the next animation frame, and deck takes up the new layers in its own next frame.
- **`layers`:** written only by `render()`, not at every drawing. A pure camera drawing has none, so it does not disturb `move` or `silent`.
- **A plan's lines:** `handleViewportChange` runs 120 ms after the last view line (`debounce`, `VIEWPORT_QUERY_MIN_INTERVAL_MS`). In a measure build a completed plan always ends in `emitResidencyStatus`, which writes `candidate-residency-status`. It may also write `tile-view-budget`, `viewport_query` and `stream-issued`.

Orders of events that mislead:

| | Order | Counted as | How often |
|---|---|---|---|
| A | The view moves and more than 120 ms pass between two view lines, so a plan runs in the gap | `other` | By the code, whenever the timer gets its turn. Short P: 51 of 100 moving gaps. **Blocking.** |
| B | A batch lands in a moving gap | `arrival` | Short P: 6 of 100; S: 0 |
| C | A batch lands after the previous batch's `render()` but before its drawing. Its own rebuilt drawing then falls in the next gap | `other` (`layers`, no batch) | Short P: 30 of 30 such gaps had a batch waiting from before; S: 13 of 13 |
| D | At rest, a gap ends with a batch's drawing. It may be a wait for the batch, or a slow drawing before or after it | `arrival`, both | Every arrival at rest |
| E | In `fit` and `zoom-to-layer`, the fill that follows is counted with the rebuild. The rebuild's own drawing is the step's first stamp, so it has no gap | `fit`, or nothing | S: 45 of 52 `fit` gaps hold a batch. P: no `fit` gap at all |
| F | The card's work for one drawing shows in a later gap, because the stamp is taken at hand-over (my inference) | the later gap's kind | Every drawing. In 9 of P's 10 drags the first three or more gaps are short |
| G | A late input event lengthens a moving gap | `move` or `other` | Cannot be told from a slow drawing by these lines |

- **Slow drawing of a moving map:** can be counted as `other` (A) or `arrival` (B). As `silent` I found no way, since a tick's line always precedes its drawing. `silent` occurred 0 times.
- **Wait for data counted as `move`:** no way found in this script. Such a wait ends with a batch line. Only a wait for input can (G).

**4. The clocks.** One clock, one page. All are `performance.now()`: `recordResidencyRenderTick`, the wrapper in `installRecorder`, and `begin`/`end` in `watchdog.ts`. No line shared a stamp's time.

**5. The figures.**
- Shares are of the summed time of all gaps. The percentiles use `percentileNearestRank`, as today's figures do.
- Two spans cannot overlap: `render()` begins and ends the phase in one synchronous call. In the files, 0 of 222 spans overlap and 0 lie across a stamp.
- A kind with no gap prints count 0, share 0.0% and "-" for the rest.
- In the "covered" lines the share is also of the whole time, not of the kind's time. The line does not say so.

**6. What is printed and kept.**
- **Opening line:** equal to the form's byte for byte, and to `RESULTS.md` once its line break is read as a space.
- **Figures of today:** unchanged in code (`value`, `frames`, `note`, `figures`).
- **Largest layer count:** covers every `layers` line since each open, warm-up included. Only a code comment hints at it; the printed line does not.
- **Ceiling of stamps:** printed only if a counted step hit it.
- **JSON file:** no path, no drive letter, no "parquet", no sample. It holds dataset handles, boxes and camera values, but no row. It is enough for another split by lines.
- **Not kept:** the `[stall-obs] metrics` lines, which carry deck's time for updating attributes. The architect's cause 3 names that time.
- **File name:** always `q4-gaps.json`, so P and BA need two `--out` folders.

**7. `NOT EQUAL`.** The counts cannot differ. `splitGaps` gives one gap for each stamp after the first, `frames` is made from the same stamps, and `kindOf` always returns one of the five kinds. The check proves only that no gap got a name outside `KINDS`. It says nothing on whether a kind is right. A printed line is enough if the run's reader looks for it.

**8. The tests.** One plain run: 4 pass, 0 fail. The mutations:

| Mutation | Changed line in `gapKinds.mjs` | Red |
|---|---|---|
| 1 | `events.includes("view-state") && ` removed from the `move` line | "view line alone is a move"; also "later end" |
| 2 | the `arrival` line moved below the `move` line | "batch line is an arrival" |
| 3 | `l.at <= end` to `l.at < end` | "later end" |
| 4 | total taken over `gaps.filter((g) => g.kind !== "silent")` | "shares add up" |
| My own | `events.length ? "other" : "silent"` to `events.length ? "move" : "silent"` | **none, 4 pass** |

Mine shows that no test holds the boundary between `move` and `other`, which is the one that is wrong.

**9. The two short runs.** Both cells ended and both counts add up (S 211, P 201).
- **Kinds that occur:** S has fit, arrival, move and other. P has arrival, move and other. Neither has `silent`.
- **Gaps I would call wrong by their own lines:** P's 51 `other` gaps that hold a view line, plan lines, no `batch`, no `layers` and no span. 50 of them are over 120 ms.
- **Same drags, sorted by length:** P's 43 `move` gaps are all at or under 120 ms. S's drags with the same input gave 100 `move` gaps out of 100, none over 120 ms.
- **Also questionable:** the `layers` gaps of order C (P 30, S 13).

**10. The run that follows.** With this script, no. On P, `move` is cut off near 120 ms by the debounce, so section 4's first answer ("about a quarter of a second") can hardly come out, and its second answer would be reached wrongly. BA's moving gaps would probably stay in `move`, so the two files would not be split alike.

After the correction below, its reader can tell a slow moving gap from a wait for data. Still open:
- late input against slow drawing (G);
- wait against drawing inside `arrival` (D). The kept times allow a split at the first batch line;
- the short first gaps of each drag (F), which pull the median down;
- the rebuild at a fit on P, which has no gap (E);
- disc area against point count, which needs the wide outline.

**11. Posture.**
- Posture (a): changes nothing. The app exposes nothing new; only a measuring script changes.
- Posture (b): changes nothing. No consumer is admitted differently.
- Posture (c): changes nothing. The script uses hooks that the page already has.

## Findings

**1. Correctness, blocking. The kind `move` excludes the slow moving gaps it is meant to find.**
Evidence: `kindOf` in `gapKinds.mjs`; `handleViewportChange`, `emitResidencyStatus` and `debounced` in `candidateArmSession.ts`; answers 3 and 9. The fault comes from the form's table, not from the worker.

Described change, in four parts:
- **`kindOf`, the `move` line.** From
  `if (events.includes("view-state") && events.every((e) => e === "view-state" || ARRIVAL.includes(e))) return "move";`
  to
  `if (events.includes("view-state") && !events.includes("layers")) return "move";`
  with a comment that a plan runs 120 ms after the last view line, and that `layers` is written whenever the canvas hands deck new layers.
- **The form's table, row `move`.** From "at least one line `view-state`, and no other line" to "at least one line `view-state`, and no line `layers`; a plan's lines may lie in it".
- **A fifth test.** A gap with `view-state`, `tile-view-budget` and `candidate-residency-status` is `move`; one with `view-state` and `layers` is `other`. Its mutations: the old condition, and my own mutation above.
- **One printed count.** How many `move` gaps also hold a plan's line.

A separate kind for "moving with a plan" would not do. The debounce sorts these gaps by length, so neither half's median would be the median of the moving gaps.

By the counts of the short run, P's `move` would go from 43 to 94 and `other` from 81 to 30. The kept JSON files can be split again without a new run.

**2. Evidence, not blocking alone; closed by the fifth test.** No test holds the kind `other`. The covered part, `spansOf` and the kind `fit` have no test either.

**3. Evidence, not blocking.** The equality check cannot fail (answer 7). The form's section 3 and its stop should not be cited as proof that the split is right.

**4. Documentation, before the merge.** The form's section 2 says the covered part "is the time spent building the layers". The span covers the canvas's own `render()`. Deck stores the new layers in `setProps` and builds their attributes in `updateLayers` in a later frame, outside the span. Replace with: "which is the time spent in the canvas's own `render()`; deck builds the attributes afterwards, outside it".

**5. Documentation, before the merge.** From `Q4 largest layer count of the run: ` to `Q4 largest layer count of the run, warm-up included: `.

**6. Documentation, before the merge.** From `of it covered by [stall-obs] spans` to `of it covered by [stall-obs] spans (share of the whole time)`.

**7. Documentation, before the merge.** The script's head comment names only the session log for `--out`. Add that Q4 also writes `q4-gaps.json` there.

**8. Architecture:** none.

## To the advisor, in one place
- The form's table, row `move` (finding 1). It changes an approved form and decides what the run can say.
- Section 4: whether its two answers should also ask for the figures per step, and without the first gaps of each drag (F).
- Whether the `[stall-obs] metrics` lines should be kept too. Without them a question on attribute time needs a new run.
- No run of section 4 before the correction.

## Files read
- **Whole:** the diff, the form, the worker's report (its hash is the one named), the architect's reading, ADV-2026-12-28-12, both short-run logs, `gapKinds.mjs`, `gapKinds.test.mjs`, `watchdog.ts`, `stallTrace.ts`, `coalesceOncePerFrame.ts`.
- **In part:** ADV-2026-12-28-19, `unplaced-rows-timing.mjs`, `residencyInstrument.ts`, `renderTrace.ts`, `debounce.ts`, `WorkingCanvas.tsx`, `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `residencyTrace.mjs`, `RESULTS.md`, deck.gl 9.3.9 `deck.js`, `layer-manager.js` and `controller.js`.
- **By script only:** both `q4-gaps.json`.
- **Not opened:** the two session logs.
- **My scripts,** in D:/wt-data/ft-build-1230/gate: `gaps.mjs`, `orders.mjs`, `places.mjs`, `mixes.mjs`, `mut.sh`.

**Final status of the checkout:** head 68bc50e94, `git status --porcelain` empty at 2026-12-30 16:51:05Z. Nothing of mine is running.

REPORT PATH: state/consults/gates/2026-12-30-the-times-between-two-drawings-are-split-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
