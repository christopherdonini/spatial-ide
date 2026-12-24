READ: walkthrough rows AC12 and L6 on main at 83bf0bba0; AC12 sentences true 10 of 12, untrue 2, cannot be said 0; the 10,000 rows sentence on main no; L6's bracket untrue yes; other places untrue 2; pairs 6; posture (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/2026-12-24-the-walkthrough-rows-ac12-and-l6-against-main-reviewer-report.md

No verdict. What I read in code is a PREDICTION of what the app shows. I ran nothing; run facts come from reports on main and are named.

**In short**
- AC12's second cell is true on main. Its first step is the fault: waiting after the open need not bring the not-held line.
- L6's bracket is untrue. A person reaches the sentence by opening one existing file.

## 1. Row AC12

Twelve sentences: ten in the row, one in "Before AC1", one in the log.

| # | Sentence (paraphrase) | Reading |
|---|---|---|
| 1 | Title: Colour by on a new column while the line stands | True. The effect on `colourColumn` in App.tsx has these conditions. |
| 2 | Open the file, wait until the not-held line comes | **Untrue as an instruction**, see (d) |
| 3 | Pan to a different area | True, can be done |
| 4 | Style tab, choose a column, Apply | True. Only text columns are offered (`admitsMatchKeyType`). |
| 5 | Watch the map, read the status bar | True |
| 6 | Pan or zoom once | Can be done, but nothing is expected of it, see (e) |
| 7 | Map cleared, fills again after its first data load, view does not move | True, see (a), (b) |
| 8 | Not-held line still stands (item 51) | True and certain, see (c). Item 51 says the same. |
| 9 | Record what else the bar says, and whether the view moved | True |
| 10 | Felt | True |
| 11 | Before AC1: a file whose attribute data passes the limit; no fixture here reaches it | **Untrue as a test of which file to bring**, see (d). The clause on this document's fixtures is true. |
| 12 | Log line | True |

**(a) What clears, what fills.**
- `reissueUnrestricted` (candidateArmSession.ts) calls `clearAllTiles` and issues the untiled first look, up to 10,000 rows.
- Rows of that look that lie in view draw as they come. At its `Completed` end, `onTerminal` in `issueUntiledQuery` plans the shown view (`shownViewportBbox`, then `handleViewportChange`).
- So the fill is the first load plus a plan of the shown view. No pan or zoom is needed for more.
- Exceptions, none in the row's steps: the look is refused or fails, a Cancel, or the view is over the render budget (then it fills only partly).

**(b) Does the view stay, in every order?** Yes.
- `keepCamera` leaves `hasAutoFitRef` as it stands. It is already true, because the line needs an arrived batch, and `pushTileBatch` fits the camera at the first batch with an extent. No refill batch moves the camera.
- *Pan before the refill's first batch:* the tile frame is kept, so the pan plans after its debounce. The look's end then plans nothing more (`hasPlanned`, or `pendingViewportChange`). The view is the user's.
- *Pan after the first batch:* the same.
- *Cancel in between:* `relinquishFill` cancels the look and sets `relinquishClearPending`. The view stays, and nothing more loads until the next pan or zoom.
- The refit that item 51 names (map still waiting for its first features) cannot arise in this row.

**(c) The status bar at the end.**
- The not-held line is certain. `setAttributesNotHeld` is called in one place, with the open's dataset, and nothing clears it. Only another open ends it; nothing needs to set it again.
- Beside it can stand, by `residencyStatusText`:
  - the complete sentence;
  - "some areas were not loaded";
  - "part of this view failed to load";
  - the over-budget sentence, with or without a clause on pausing or finishing;
  - after a Cancel, "Filling stopped";
  - after a failed look with no row, "The map couldn’t load data for this view. Pan or zoom to try again."
- While the fill runs there is normally none of these. The row only asks to record, so it is true in every case.

**(d) Can the first steps be done as written?** Not in general.
- The limit counts what the map **holds** (`residentAttributeBytes`), not what the file has. An open loads the first look and the tiles of the fitted view only. The fit is to the first batch.
- Evidence: on `colour-refill-300k.parquet` the line came only after 5 zoom-out notches (state/consults/2026-11-24-colour-by-refill-keeps-the-view-e2e-series-2-tester-report.md, and two later series). Waiting there would not end.
- Render budget: 268,435,456 bytes over `MAX_RESIDENT_VERTICES` (2,000,000) is about 134 bytes a vertex. A file with heavier shapes per attribute byte meets the budget first, and the line may never come.

**(e) "Then pan or zoom once".**
- It is a leftover. At 95b6beb7b the second cell said that the map shows at most the first 10,000 rows "until your pan or zoom". 95d9621cb changed that cell and left the step.
- Today the step loads newly shown ground, or nothing. It also blurs "whether the view moved".

**(f) The 10,000 rows sentence.** Main's row holds none. Printed: `AC12 rows 1 | in the row: '10,000' 0 '10000' 0 'first 10' 0 | control 'pan or zoom once' 1`.

## 2. Row L6, last bracket

- **"String 5, the failure-partial wording" and the quote:** true. The quote equals `SETTLED_PARTIAL_FAILURE_TEXT`.
- **"NOT reachable on demand without fault injection":** **untrue**. A data file brings it, with no switch and no injector. The suite's one counted run printed that sentence as check (b), before any drag, 5/5 PASS (state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-build-worker-report.md).
- **"deliberately not staged here":** true of this row. Its reason has gone.
- **"ruled and unit-pinned":** true (residencyStatus.test.ts).
- **"If it appears naturally … judge it then":** an instruction, fine.

**By hand:**
1. Make `broken-last-row.parquet` with `generate_the_broken_last_row_fixture`.
2. Open it with Open GeoParquet. The suite's `openPath` runs the same `admitPath` as the button.
3. Wait until features stop appearing. Predicted: the sentence stands, with no pan.
4. Drag a little with the dense spot in view. Predicted: the sentence goes while the area loads, then comes back.

**A row for it needs only the file:** no dev switch, no console, no arm setting. Its text should say that the retry fails again by design, because the row stays unreadable (item 107).

## 3. The same two faults elsewhere

Searched by sentence in the five files, HTML comments left out.

**Untrue (2), both in the walkthrough.** Each says a pan or zoom is what makes features resident. The first load does that, and row A4 says so.
- **N6**, "pan or zoom once so features are actually resident". N8 points to it.
- **Q1**, "Pan or zoom once, so features are actually resident".

**True on main:**
- *Walkthrough:* Part L's fixture note and rows L1, L2 and L5 (their CHANGED notes); AK1; AL1, which lists the failure sentence as possible. U6 only asks to record. The Part logs are dated history.
- *KNOWN-LIMITATIONS.md:* items 39, 51, 56, 64, 107 and 113, and the item on a larger map (the paragraph beginning "In the cases item 39 names").
- *e2e/README.md:* the entries for open-fills-fit-view, colour-refill and broken-row. Its two uses of "unreachable" are about `.canvas-refusal`.
- *README.md, QUICKSTART.md:* no such place.

**Beside the question, no pair:** row J2 says any drag or scroll gives a fresh `viewport_query`. By `onCameraChange`, a pan over tiles already whole asks for nothing, as N8 says.

## 4. Words

Each OLD occurs exactly once in frontends/shell/MANUAL-WALKTHROUGH.md (script; its control span counted 0). None is a string of the app.

**P1, AC12 first cell.**
OLD
```
and wait until the status bar says that some features' attributes were not held. Then pan the map to a different area.
```
NEW
```
and wait until features stop appearing. If the status bar does not say yet that some features' attributes were not held, zoom out one wheel notch at a time, each time waiting until features stop appearing, until it does. If the whole file is in view, or the status bar says that parts of the view are not drawn, and that line has not come, record this and use another file. Then pan the map to a different area.
```
Check: zooming out plans more tiles, so more is held (`handleViewportChange`). The two stops are the file's end and the render budget.

**P2, "Before AC1".** It names the file that now exists.
OLD
```
For AC12 the file is one whose attribute data passes the map's limit of 268,435,456 bytes (KNOWN-LIMITATIONS item 51); no fixture of this document reaches it, so bring one, and record which.
```
NEW
```
For AC12 the file is one with which the attribute data the map holds passes the limit of 268,435,456 bytes (KNOWN-LIMITATIONS item 51) before the map reaches its render budget. `colour-refill-300k.parquet` does so once the map is zoomed out (300,000 features; choose `zone` in Colour by; regenerate with `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_colour_refill_fixture -- --ignored --nocapture`). Bring that file or another, and record which.
```
Check: the generator asserts more than the limit in text bytes and fewer than 2,000,000 vertices. The recorded runs show the line after zooming out.

**P3, AC12 first cell. Optional:** the step is idle, not untrue.
OLD
```
Watch the map, then read the status bar. Then pan or zoom once. |
```
NEW
```
Watch the map without a pan or zoom until features stop appearing, then read the status bar. |
```
Check: the plan at the look's end needs no input.

**P4, L6's bracket.**
OLD
```
is NOT reachable on demand without fault injection and is deliberately not staged here; it is ruled and unit-pinned.
```
NEW
```
is not staged in this row. A file with a row the map cannot read brings it, when that row's area is in view and within the render budget (KNOWN-LIMITATIONS item 107; `broken-last-row.parquet`, the file of `e2e/broken-row.mjs`). It is ruled and unit-pinned.
```
Check: item 107 says the same. `emitResidencyStatus` sends this sentence only within the budget.

**P5, row N6.**
OLD
```
Let its first view settle: pan or zoom once so features are actually resident (Part A's A4 shows what "settled" looks like).
```
NEW
```
Let its first view settle (Part A's A4 shows what "settled" looks like).
```

**P6, row Q1.**
OLD
```
Open the scratch copy and let its first view settle. Pan or zoom once, so features are actually resident (Part A's A4 shows what "settled" looks like).
```
NEW
```
Open the scratch copy and let its first view settle (Part A's A4 shows what "settled" looks like).
```
Check for P5 and P6: the first look's rows and the fitted view's tiles are resident with no input. N6's far pan still issues its query.

**If only some go in:** P1 and P4 repair what is untrue in the two rows asked about. P2 belongs with P1.

## 5. Posture, for P1 to P6

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, or capabilities/: changes nothing.

## Files read, in part or by search

- **Shell, frontends/shell/src:** App.tsx; residency/candidateArmSession.ts, residencyStatus.ts; streaming/tileViewportStreamManager.ts; canvas/WorkingCanvas.tsx, limits.ts; style/StylePanel.tsx; table/tableConstants.ts; admission/AdmissionPanel.tsx; layout/regionParts.tsx; tests by search.
- **Suites:** e2e/broken-row.mjs, e2e/colour-refill.mjs.
- **Rust and style:** kernel/tests/manual_walkthrough_fixtures.rs; engine/src/stream.rs and renderer/style-ts/src/style.ts by search.
- **Documents:** the five searched; docs/09; ADR-019 and ADR-020 by search only, so (b) rests on the pairs being words alone.
- **Records:** the form of the failed-tile piece and its worker reports; the colour-refill series report of 2026-11-24.
- **History:** git log and show for rows AC12 and L6.

## Departures

- One print was larger than the tool shows. I cut it and reran it; the saved copy was not opened.
- My folder holds strip.mjs, search.mjs, search.txt and pairs.mjs. The checkout is unchanged (porcelain count 0).

No call was refused.

---

*Filed by the custodian as it arrived, (12158 bytes, sha256 68b9b862c294cd127b3715bd2b8d48e4b681b89b2508fb98ca63c0d848cf7d5c). A read ordered by ADV-2026-12-24-47 item 7, with no verdict. The custodian's script finds each of the six old texts once in main's walkthrough. The words are proposals and wait for the advisor.*
