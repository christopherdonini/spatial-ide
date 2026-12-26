VERDICT: PASS WITH NOTES — a larger map asks, item 39 as the human would read it, narrow read; clauses true 22 of 23, untrue 1, cannot be said 0; cases left that neither item names 1 (and 2 for the source comment only); pairs 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: item39.txt (sha256 8d826bf247321a899a6407925318cc22f1af787ae1d97afab6c4eea5f1f931b8) against form-joined-1.md (sha256 5d2e6f75a3627695c3270cacf83546249bd45ac6f5ab699b500c0b91513c30a8) and main at 9501f3c9 (9501f3c9cd28bdae269c42efbfcba06f66eb13b9).

REPORT PATH: state/consults/gates/2026-12-24-a-larger-map-asks-item-39-as-the-human-would-read-it-narrow-read-reviewer.md

**Everything here is by reading.** No test and no app was run. One script of mine checked the pair.

**What the verdict means.** The text should go to the human with pair P1 in it, not as it stands. P1 blocks (Correctness, a claim ordinary use can falsify): on a map over its render budget, a larger map asks for nothing. The text says without limit that it asks, and neither item names the case.

## 1. The clauses

"Order" is a row of the form's section 2.3.

| # | Clause (paraphrase) | Answer | Shown by |
|---|---|---|---|
| 1 | Retired by the earlier piece | true | the item on main |
| 2 | A region is closed | true | `onResize`: any growth of the map takes this route |
| 3 | A splitter is dragged | true | the same; order 8 |
| 4 | The window is enlarged | true | the same |
| 5 | The shell asks for the part outside the area last asked for, with no pan or zoom | **untrue as it stands** | True within the render budget: `viewShown`, `reportViewport`, orders 3 and 4. Over it with no room, the plan sends no request: `onCameraChange` skips every new tile |
| 6 | The same after a file is opened (also from a project with a saved view) | true | order 4; `applyView` reports nothing, and the load's end plans the view shown |
| 7 | After an Apply | true | order 4; a refused one: item 110 |
| 8 | After a Clear | true | the same code as an Apply |
| 9 | After a card change | true | `changeClauses` goes through the same function |
| 10 | After a new Colour by | true | order 4. Where it loads nothing again, the last plan still stands and the map asks |
| 11 | After the map fits itself | true | orders 2 to 4; the fit after a move is planned after the wait |
| 12 | While the first load runs, it asks at the latest when that load ends | true | orders 1, 2 and 21; topic 2 |
| 13 | For the size it then has | true | `shownViewportBbox` at the end, or the newest box of the wait |
| 14 | A shrink inside the area last asked for asks for nothing | true as a user sees it | orders 5 to 7; topic 2 |
| 15 | Where every feature is held it can ask for nothing | true | `lookDeliveredAll` in `shownViewIsPlanned`; order 5 |
| 16 | Because nothing is missing | true | the first load asked for no area, ended clean under its limit, and is still held whole |
| 17 | After Cancel, ground can stay unasked | true | `relinquishFill`; order 9 |
| 18 | After a first load that failed, the same | true | orders 13 and 20 |
| 19 | In the cases of item 110, the same | true | orders 16, 18 and 19 |
| 20 | Until the next pan or zoom | true, through "can" | With no tile grid (a first load that failed before any feature came) a pan asks for nothing either. The map is then empty, and the line says to reopen, or after repair A gives the project's way |
| 21 | Zoom to layer counts as a zoom when it has features to fit | true | `fitToBounds`, reported |
| 22 | When it has none, it does nothing | true | `fitToBounds` returns false; `onZoomToLayer` drops the answer |
| 23 | The number is kept | true | the record |

## 2. The six places

**"The same is so after ...": is there a moment where it does not ask and neither item says so?**
- **Yes, one, in ordinary use: the map is over its render budget.** By symbol:
  - `viewShown` starts the wait, and `handleViewportChange` calls `onCameraChange`.
  - With `overBudgetFlag` set and `hasHeadroom` false, every new tile is skipped.
  - `applyTileViewportContext` answers false while a tile cut short is still in view, so the flag stays and the second plan does not run.
  - The test "refuses to re-request once resident vertices reach the 0.9 margin, ..." pins the skip. V11 pins that a larger map leaves the over-budget sentence standing.
  - It can follow each of the moments named. A small pan or zoom asks for nothing there either.
  - Item 7 of the same file tells of the budget, but not of a larger map.
- **For the source comment only, two:**
  - The form's rare order after a Colour by: a pan, a shrink inside the 120 ms wait, then a growth back, all before the first features come. The line says that some areas were not loaded.
  - A map that had no size when the load ended.
- **The other moments are covered:**
  - A refused Apply whose reload finds nothing: item 110.
  - A refused Apply or a Colour by whose reload is itself refused: a first load that failed.
  - A growth after a pan: the canvas reports it, and it asks.
- After the source file has changed, the open has ended and the map is empty. Not counted.

**"the map asks at the latest when that load ends, for the size it then has", by ending**

| Ending | What happens |
|---|---|
| Clean | Plans the size then shown. If a change waits, that wait plans instead, up to 120 ms after the last change of size. If a plan already ran, a growth asks sooner |
| Stopped | Nothing is asked. The "After Cancel" sentence excepts it |
| Failed, no plan yet | Nothing is asked. Excepted by "after a first load that failed" |
| Failed, after a plan | A larger map asks, once features have come |
| Refused | Nothing is asked. A user reads it as a load that failed |
| No feature found, whole file asked | The view is planned if a tile grid exists; nothing is missing |
| No feature found, one area asked | The view is planned at the end; a later growth is not asked for: item 110 |
| Held every feature | The view is still planned once at the end; a later growth can ask for nothing |

Repair A changes none of this. It changes what the line says after a failure, not `hasPlanned`.

**"When the map shrinks inside the area it last asked for, it asks for nothing."**
- With no change waiting: true.
- While a change waits, the shrink replaces the waiting box and one plan of the smaller view runs.
- That lasts until 120 ms after the last change of size, so a drag without a pause prolongs it.
- The plan sends no request where everything is held. It asks again only for a tile that failed or was cut short.
- A user can see only that the line is silent for that time. This is timing, so it goes to the source comment, as the form's section 0 already says. No new words.

**"Where the app already holds every feature that passes the filter, ..."**
- True. "Can" is needed: after a pan the map asks although it holds everything.
- If features are let go later, item 110 names it.

**"in the few cases item 110 names": do the two lists agree?**
- What is left after the change: Cancel (39), a failed first load (39), a refused filter whose reload finds nothing (110), features let go later (110), the plan cut at its limit (110), and the render budget (**neither**).
- With P1 in item 39 the two lists are whole for ordinary use.

**"Zoom to layer counts as a zoom when it has features to fit; when it has none, it does nothing."**
- True and unchanged. It fits what has been loaded since the last open, filter change or Colour by reload.

## 3. What the text leaves out

1. On a map over its render budget a larger map can add nothing. **Needed before the human reads it** (P1).
2. The map does not move when the added ground fills. Not needed: the walkthrough's row V6 says it.
3. The status line is silent while the added ground loads and then speaks of the whole view. Not needed: item 110 tells of the case where it does not.

## 4. The human's OPEN-2 (A)

With this text, the rule that a change of size asks for nothing before the first reported view ends as soon as the first plan of a load has run, at the latest at that load's clean end; what stands is that a change of size asks for nothing before that plan, and that the first load is neither stopped nor sent again.

The question put to the human should say this in so many words. Item 39's text alone does not show that a ruling of theirs changes.

## 5. Posture

- (a) docs/09: changes nothing. The same area requests at one more moment; no network, grant or telemetry.
- (b) How the data plane admits a consumer (ADR-019, Proposed; ADR-020, Accepted): changes nothing. The same `viewport_query`, ticket and attach.
- (c) What the page may call, `capabilities/`: changes nothing. No new command, and `capabilities/default.json` names none that this touches.

## The pair

**P1**, item 39. Blocking. The words are the human's to approve.

OLD
```
because nothing is missing. After Cancel,
```
NEW
```
because nothing is missing. While the status line says that parts of the view are not drawn, to stay within the render budget (item 7), a larger map can also ask for nothing, and so can a small pan or zoom. After Cancel,
```

Its clauses against the code:

| Clause | Answer |
|---|---|
| The line says so in that state | true: the `candidate-over-budget` case of `residencyStatusText` |
| Item 7 is the one that quotes it | true |
| A larger map can ask for nothing | true: `onCameraChange` without headroom. "Can", because it asks when there is room again |
| So can a small pan or zoom | true: the same function, while a tile cut short stays in view |

My script finds OLD once in item39.txt and once in form-joined-1.md, which holds item39.txt whole. With P1 in, item39.txt is 1272 bytes, sha256 304ac26a747df952115585a96cf80bd656d9a5bac1342b36cdc7f5c86e628b07.

## Documentation findings on the form (none blocks this text)

- **Section 1, C1:** its "False if" is met on a map over its render budget. Add "within the render budget".
- **Section 2.3, order 15:** say that over the budget with no room the plan sends no request.
- **Section 0, the list for the source comment:** add the rare order after a Colour by, the map with no size at the load's end, and the plan that comes up to 120 ms after the load's end. The first two stand in section 2.4 but not in that list.

## Files read

- item39.txt and form-joined-1.md, whole.
- In the checkout at 9501f3c9, under `frontends/shell/src/`:
  - `residency/candidateArmSession.ts`, nearly whole; `canvas/viewportBbox.ts`, whole.
  - `canvas/WorkingCanvas.tsx`, `App.tsx`, `streaming/tileViewportStreamManager.ts`, `residency/residencyStatus.ts`, `canvas/tileGrid.ts`, `canvas/tileIngest.ts`, `canvas/limits.ts`, `streaming/debounce.ts`: the parts concerned.
  - Tests V11 and V12, and the headroom tests of `candidateArmSession.test.ts`.
- KNOWN-LIMITATIONS.md: items 7, 39, 107 and 110, and others by search.
- Repair A's form, to the end of its section 7. The `shell-map-refill-after-resize` form: section 2.4, section 2.5, OPEN-2 and its amendments, in part.
- The reviewer's form gate, to its topic 10; the architect's form gate, whole.
- `capabilities/default.json`; the status lines of ADR-019 and ADR-020; docs/09 by search.

## Not read

- ADV-2026-12-24-35 itself: my search of the directives folder did not show it. I used the text and what the brief and the form say of it.
- Repair A's build (off limits), the engine, the kernel, the e2e suites, the bodies of ADR-019 and ADR-020, and docs/09 in full.

## Departures

- The first sentence is counted as four clauses, three causes and what is asked, so the one gap is counted once.
- Several commands printed more than the tool shows. I reran them in smaller parts and opened no saved copy.
- One script was written, `D:/wt-data/ag-item39-1224/r/pair.mjs`. Nothing else was written.

No call was refused.

---

*Filed by the custodian as it arrived, (11863 bytes, sha256 701466aba683bddd3876037517869a90f59babba102ffd8176e106b37cac6d55). It reads a text the advisor may put to the human. No code exists and no form is committed. ADV-2026-12-24-35, which the reviewer did not find, was not yet on main at the commit it read.*
