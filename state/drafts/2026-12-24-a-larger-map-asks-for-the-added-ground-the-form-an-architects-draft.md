A LARGER MAP ASKS FOR THE ADDED GROUND, THE FORM, A DRAFT: characters about 21,000 (an estimate, no counting tool); claims 6; orders of events walked 19, left untrue 0 at rest (one sentence can stand too long during the wait, order 17); tests 10 new, mutations 14, existing tests changed 18; product lines about 50; for the advisor 6, for the human 1

=== FORM ===
# frontends/shell: a map made larger asks for the added ground by itself — full form, class (a), all four gates

*Node: `a-larger-map-asks-for-the-added-ground-by-itself`. Drafted by the architect agent on the custodian's brief, by reading at main ed77f4345e8b6ab679507a99149c4203cd8e9182; nothing was run. Every outcome is a prediction. Committed before any code; append-only. §10 opens empty. Branch: `cut/a-larger-map-asks`.*

**Base:** main after the pieces of §9 have merged. Its full commit id, filled by a line of record before the first commit of code: ____. The facts of §0 are read again there. A fact that no longer holds stops the piece.

Shell paths are under `frontends/shell/src/`. "Session" is `residency/candidateArmSession.ts`, "canvas" is `canvas/WorkingCanvas.tsx`. "First look" is the session's untiled query. "Plan" is one run of `handleViewportChange`. "The wait" is the session's `debounced`, 120 ms, last box wins. The sentences: "complete" begins "Showing all features in view."; "not loaded" is `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`; "failed" is `SETTLED_PARTIAL_FAILURE_TEXT`; "stopped" is the one after Cancel.

## §0 Disclosure

**Authority.** ADV-2026-12-24-21 item 16; ADV-2026-12-24-01 items 2 and 9; the human's approval of ADV-2026-12-24-02 (`state/directives/2026-12-24-the-humans-message-adv-2026-12-24-02-approved.md`); docs/01 principles 7 and 8 and "Never block the canvas"; ADR-010 rule 5; ADR-006 class 1. **No code before the human's word on item 39 (§2.5) is filed.**

**What a user sees**

| Case, then the map is made larger | Today | After |
|---|---|---|
| A file was opened | the added ground stays empty; the line says some areas were not loaded | the ground fills by itself; the line is silent meanwhile, then speaks of the whole view |
| A filter Apply, Clear or card change | the same | the same as above |
| A new Colour by column | the same | the same as above |
| The map fitted itself to the data | the same | the same as above |
| The first load holds every feature | complete, nothing asked | unchanged |
| Cancel was pressed, or the first load failed | nothing asked | unchanged |

**Facts read in the code**
1. A fit that is not reported, and `resetFitForNewGeneration`, set the canvas's `lastQueriedRef` to null. With null, `onResize` calls only `onViewShown`. With a larger box inside the area last reported it calls only `onViewportWithinLastQuery`. `App.tsx` passes both to the session's `viewShown`.
2. `viewShown` stores the box and sends a status when the answer of `shownViewIsPlanned` changes. It asks for nothing.
3. `shownViewIsPlanned` compares cell ranges by arithmetic (`coverContains`). It is true while no plan or no tile frame exists, and where the first look held every row (the exemption).
4. `reissueUnrestricted` cancels the wait, sets `hasPlanned` false and `latestUnionedExtent` null. `relinquishFill` (Cancel) sets `hasPlanned` false and does not cancel the wait.
5. When a first look ends clean, `hasPlanned` is false and no change waits, the session plans the box the canvas shows then.
6. The manager keeps at most 3 tile streams in flight (`MAX_IN_FLIGHT_TILE_STREAMS`) and 512 queued. It does not ask again for a tile it holds whole or already tracks.
7. The automatic fit runs once, at the first batch that leaves an extent, while `hasAutoFitRef` is false. A saved view sets that flag. After any batch with an extent it is true until the next reissue. `latestUnionedExtent` is that same extent.
8. `lastViewportBboxRef` (`App.tsx`), which a refused Apply reloads, is not written by `onViewShown`.

**Why the exception exists, and what becomes of each reason**

| Reason (paraphrase) | Source | With this piece |
|---|---|---|
| A fit does not report, so that it does not race the load still delivering | session header; canvas | Kept. Nothing is asked before a plan exists; no second first look is ever sent |
| The first look stands; before the first reported view a change of size asks for nothing | OPEN-2 (A), the human's, in the form of `shell-map-refill-after-resize` | The first look still stands and is not stopped. **"Asks for nothing" ends once a plan exists.** That is why the human's words come first |
| No area is "last asked for" after a fit, or a size would be compared with the filter before | the same form, Amendment 3 item 3 | Kept. The comparison is with the last plan of the same load; a new load clears it |
| A fit could be undone, or a request could move the map | found while drafting, fact 7 | Kept by the condition on `latestUnionedExtent` (§2.1) |
| On the other arm a request stops the load that is running | `ViewportStreamManager` | Kept. That arm is not touched |

## §1 Claims

May be said when §4 and §5 hold:

- **C1.** In the four cases above, a larger map that needs a cell outside the last plan's cover gets one plan of the view it then shows, after the wait, with no pan or zoom. *False if* after the wait and the fill a row in the added ground is not on the map.
- **C2.** A run of sizes with no pause longer than the wait gives one plan, not one for each step. *False if* a plan runs inside the wait, or two run after it.
- **C3.** A map that shrinks, or grows inside the cover, asks for nothing. *False if* a plan runs.
- **C4.** The complete sentence never stands at rest over ground that was not asked for. *False if* any order of §2.3 ends so.
- **C5.** No request of this route moves the map. *False if* centre or zoom differ before and after the fill.
- **C6.** At most 3 tile streams are in flight. *False if* a fourth is started.

May not be said: anything about speed or smoothness (docs/08: no run measures it); macOS or Linux; the instrumented supersede-on-pan arm; that a larger map always asks (§2.4).

## §2 The change

### §2.1 Product code: `viewShown` in the session, and nothing else

```ts
viewShown: (bbox) => {
  if (stopped || sessionEnded) return;
  const before = shownViewIsPlanned();
  shownBox = bbox;
  const planned = shownViewIsPlanned();
  const asks = pendingViewportChange || (hasPlanned && !planned && latestUnionedExtent !== null);
  if (asks && (canvas?.shownViewportBbox?.() ?? null) !== null) {
    pendingViewportChange = true;
    debounced.call(bbox);
  }
  if (hasPlanned && planned !== before) emitResidencyStatus();
},
```

- **Which event asks:** the canvas's two existing calls, when the shown view needs a cell outside the last plan's cover.
- **`pendingViewportChange ||`:** a change already waits, so the newest box replaces it. This holds for a shrink too.
- **`hasPlanned`:** while the first look runs nothing is asked; fact 5 then plans the size of that moment.
- **`latestUnionedExtent !== null`:** a batch with an extent has come in this load, so the automatic fit is spent. Without this, after a refused filter whose reload found no feature, making the map larger would load a tile whose first batch moves the map.
- **`shownViewportBbox`:** a fit on a map with no size reports a box one pixel wide. It must not take the place of a waiting move.
- **The flag is set before the status is sent.** So a standing sentence is withdrawn once at the first step outside the cover, and the not-loaded sentence does not flash.

No change in the canvas, `viewportAfterResize`, the manager, `settledState`, the constants or any string. The canvas's comments say that the canvas asks nothing, which stays true; the file is not edited.

**Not chosen:** reporting the view from the canvas. It would stop the running load on the other arm, change the area that a refused Apply reloads, and with no box to compare it would ask on a shrink too.

**A plan of this route is an ordinary plan.** The covering statement gives way to it and is asked again at rest, as after a pan (Amendment 2 of COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL).

### §2.2 Comments that become untrue, changed in the same commit

- Session: the header paragraph "A third moment" gains a fourth; the doc of `pendingViewportChange` ("A second place sets it") gains a third place; the interface doc of `viewShown`.
- `residency/residencyStatus.ts`: "A third cause" gains the clause that this is now rare, with §2.4 as the source.
- `App.tsx`: the comments at `onViewShown` and `onViewportWithinLastQuery` that say "no query" say that the session may plan.

### §2.3 Every order of events

"Silent" means the line shows nothing.

| # | The map is made larger… | What is asked | What the line says; is it true |
|---|---|---|---|
| 1 | before the first batch | nothing; the look's end plans the size then shown | silent; true |
| 2 | after the fit, while the look still runs | the same | silent; true |
| 3 | between the plan and its tiles | one plan after the wait; tiles in both views run on | silent to the end; true |
| 4 | after the tiles, complete standing | one plan after the wait | withdrawn at the first step, silent, then the sentence of the larger view; true |
| 5 | inside the planned cells, or where every row is held | nothing | complete stands; true |
| 6 | after a shrink, back to the size it had | nothing, both ways | complete stands; true |
| 7 | and back again inside the wait | a plan of the smaller view, which sends no request where all is held | silent, then complete; true |
| 8 | by a splitter drag that goes on | nothing until a pause longer than the wait, then one plan; one more after the end | silent; true |
| 9 | after a Cancel, at rest or while filling | nothing | stopped; true |
| 10 | and Cancel comes inside the wait | the waiting plan still comes | stopped, then the plan withdraws it, as after a pan today; declared, not changed |
| 11 | and an Apply, Clear, card change or Colour by comes inside the wait | the wait is dropped; the new look's end plans the size then shown | silent; true |
| 12 | inside the wait of a fitted view or a pan | one plan, of the newest box | silent, or the sentence from before the pan as today; no new case |
| 13 | after a first look that failed or was refused, with no plan | nothing | the sentence of that failure; not this piece's |
| 14 | and the session is closed or its source changes inside the wait | nothing: the wait is cancelled, or the manager refuses the plan | the ended state; no sentence is added |
| 15 | with a failed tile, or over the render budget | one plan; the failed tile is tried again | failed is withdrawn; over budget stands without its "finished" part; then the plan's own result; true |
| 16 | after a refused filter whose reload found no feature in its area | nothing | not loaded; true, and a pan loads |
| 17 | again, while not loaded already stands and a batch has come since | one plan | not loaded stands during the wait, as during a pan's; then the plan's result. Never complete |
| 18 | where every row was held, and rows are let go later with no change of size | nothing until the next size, pan or zoom | not loaded; true |
| 19 | past 515 new tiles, or from a size of zero | the plan is cut as today and not asked again; from zero it is order 4 | not loaded when cut; true |

Fills do not feed themselves: a plan covers the size it was made for, and a map that then shrinks or returns to that size is inside the cover (orders 5 and 6). So a status line that changes the map's height by appearing cannot start a chain.

### §2.4 What is left

Orders 9, 13, 16 and 18. One rare order more, by reading: after a Colour by, before its first batch, a pan, a shrink inside the wait and then a growth back. The last growth is not asked for and the line does not say complete.

### §2.5 Words

- **Item 39** of KNOWN-LIMITATIONS.md: the human's words, brought by the advisor's draft (the report beside this form). Applied byte for byte, by script.
- **Item 110:** its main case goes. Its new text is the advisor's, fenced before the commit of words. The base for both is the text that stands on main after the docs piece of ADV-2026-12-24-21 item 13.
- **ADR-028:** a new appended note, the advisor's under the delegation. Nothing above it is edited. Two sentences of earlier notes stop being true and are named in it, verbatim: "A window enlarged after an automatic fit can show area that is not asked for until the next move." and "The added ground is still not asked for until the next move or the next first look." Proposed text:

> **Trigger.** The human approved on 2026-12-24 that this piece be prepared (ADV-2026-12-24-02), and approved item 39's words. The piece `a-larger-map-asks-for-the-added-ground-by-itself` is the answer to the remainder the notes of 2026-12-23 and 2026-12-24 name. **What changes.** When a change of size makes the view shown need a cell outside the cover of the last plan, and a batch with an extent has come in this generation, that view goes into the session's ordinary wait and is planned when the wait ends. **What does not.** The latch, the protection, the cover, the fit, the limits on requests and the sentences are unchanged. The first look is not stopped or sent again. **What is left.** After a Cancel, after a first look that failed, and after one that asked for an area and found nothing, a change of size alone asks for nothing. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A request of this route that moves the camera, or a chain of plans with no change of size, reopens this as a defect.

- **Walkthrough**, Part V row V6, which is this case already (open again; before any pan or zoom press Ctrl+B; record what the strip shows). The advisor's wording; proposed expected outcome: "**[CHANGED \<date\> by a-larger-map-asks-for-the-added-ground-by-itself, by reading; not sighted since.]** The strip fills with features by itself where the data reaches it, with no pan or zoom, and the map does not move. **Record** whether it does, and what the status line says when it has settled (`KNOWN-LIMITATIONS.md` item 39)."
- No string the app shows changes. "pan or zoom to load them" stays true wherever it still shows (orders 16 to 19).

### §2.6 The human's three rules (2026-12-17)

- "Opening a tool never moves the map." Closing or opening a panel changes the map's size. The map then asks for data; its centre and zoom are not written (C5, tests G1 and G8).
- "Scrolling never changes a control that is not open.": not touched.
- "An operation says which records it will use, and how many when that is known, beside its button.": there is no button and no operation on records; the map draws what it shows, as after a pan.

### §2.7 The load it adds

- One drag gives at most one plan for each pause longer than 120 ms, and one after its end.
- One plan asks for at most 515 tiles (3 started, 512 queued), and only for cells neither held nor on the way. A tile refused for want of a connection is retried once, as today.
- In flight: 3, unchanged.
- A cell is asked for twice only if a smaller plan in between dropped it, or it was let go to make room.
- A shrink alone adds none.
- The cells are those that a small pan after the enlargement asks for today. No claim of speed.

## §3 Fixtures

The rigs of `residency/candidateArmSession.viewShown.test.tsx` and `App.viewShown.test.tsx`, unchanged but for one constant: `MOST_TILES_IN_A_PLAN` goes from 160 to 400 in the session file, because the larger view of 800 by 600 is now itself planned (about 320 tiles, by reading). It stays under 515, so no plan is cut. `enlarge` puts row 99 in the added ground. App runs: `100k-happy-path.parquet`, the sha256 of `FIXTURE_SHA256` in `frontends/shell/e2e/open-fills-fit-view.mjs`.

**Portability (R3):** the canvas's layout size; no branch by system. macOS and Linux are not run.

## §4 Tests and mutations

### §4.1 New: session, in `candidateArmSession.viewShown.test.tsx`, a second `describe`, names begin "larger map asks,"

| Test | Asserts | Red by |
|---|---|---|
| G1: a run of sizes gives one plan of the last one, and the map does not move | sizes 500x375, 600x450, 800x600 in one turn; no plan and a silent line before the wait ends; then one plan whose box is the shown one; never more than 3 outstanding; row 99 held; complete; `currentView` equal before and after | L1, L2, L3 |
| G2: smaller, and back to the size it had, plans nothing | after G1's fill, 400x300 and 800x600 with a full wait each; no plan, no status | L5 |
| G3: while a second look runs nothing is planned, and its end plans the larger view once | reissue under F, its batch, enlarge, full wait: no plan; the look ends: one plan, of the larger view; no third look | L4 |
| G4: after a Cancel at rest nothing is planned | full wait; no plan; stopped stands | L4 |
| G5: a Cancel inside the wait does not stop the plan | one plan; stopped is withdrawn; complete after the fill | L10 |
| G6: an Apply inside the wait drops the waiting plan | full wait after the reissue; no plan | L11 |
| G7: a session that ended plans nothing | (i) ended, then enlarge, full wait: no plan call; (ii) ended inside the wait: no request, no status | L9 |
| G8: after a look for an area that found no feature, nothing is asked and the map does not move | scene emptied, `settled(F, true, [], AREA)`, enlarge, full wait, drain: no request; `currentView` unchanged; not loaded stands | L6, L12 |
| G9: a fit on a map of no size leaves the waiting move as it was | reissue under F, `moveTo`, size 0 by 0, the look's batch and end, full wait: the last plan's box is as wide as the moved view | L8 |

### §4.2 New: app, in `App.viewShown.test.tsx`

| Test | Asserts | Red by |
|---|---|---|
| A5: in the app, after an Apply and again after a Clear, a larger map asks and ends complete | through the `queryWithFilter` seam, each with its own look; tile requests rise after the wait; complete at the end | L13 |

### §4.3 Existing tests that change

Each keeps its number. Its title and the two recorded lines above it are rewritten for what it now proves, and the mutation is observed again at the head. The reason is the same in all: each expects no request, or the not-loaded sentence as the last word. "Ends filled" means: silent after `enlarge`; then wait, drain, row 99 held, complete.

| Test | New ending | Red by |
|---|---|---|
| V1 | silent, not "not loaded", inside the wait; ends filled; back to 400x300: complete, no request | L3 |
| V3, V4 | ends filled | L1 |
| V6 | the last plan covers the larger view; complete | L7 |
| V7, V8, V16, V19 | ends filled: the exemption is not granted, so the map asks | their recorded M7, M10, M8, M14 |
| V10 | failed is withdrawn; the plan asks for the failed tile again; ends filled | L1 |
| V13 | no status and no stopped tile while loading; the larger view is planned once; complete. Its second `enlarge` goes | L1 |
| V15 | `candidate-fill-progress`, then after the wait one complete; no request | L7 |
| V18 | after `resize`: wait, drain, and only then "not complete" | its recorded M19 |
| V20a, V20b (`endLetGoLookAndEnlarge`) | after the wait one plan covers the larger view (V20b runs under a lowered cap, so not "filled") | their recorded M20, M21 |
| A1, A2, A3 | silent; tile requests rise after the wait; complete | L13 |
| A4 | the same through the other call | L14 |

Not changed, and must stay green unedited: V2, V5, V9, V11, V12, V14, V17; `candidateArmSession.fitAfterMove.test.tsx`; `candidateArmSession.test.ts`; `canvas/WorkingCanvas.wiring.test.tsx`; `canvas/viewportBbox.test.ts`; every other shell suite. One that turns red is a stop, not an edit.

### §4.4 Mutations, exact

L1 to L9 but L9 are in the body of `viewShown`; all but L13 and L14 are in the session file.

- **L1:** delete `debounced.call(bbox);`
- **L2:** replace `debounced.call(bbox);` by `handleViewportChange(bbox);`
- **L3:** delete `pendingViewportChange = true;`
- **L4:** `(hasPlanned && !planned && …)` becomes `(!planned && …)`
- **L5:** delete `!planned && `
- **L6:** delete ` && latestUnionedExtent !== null`
- **L7:** delete `pendingViewportChange || `
- **L8:** `if (asks && (…) !== null)` becomes `if (asks)`
- **L9:** `if (stopped || sessionEnded) return;` becomes `if (stopped) return;`
- **L10:** in `relinquishFill`, before `hasPlanned = false;`, add `cancelViewportDebounce();`
- **L11:** in `reissueUnrestricted`, `cancelViewportDebounce();` becomes `pendingViewportChange = false;`
- **L12:** in `isFillComplete`, delete `if (!shownViewIsPlanned()) return false;`
- **L13:** `App.tsx`, `onViewShown`: delete `tellSession(bbox);`
- **L14:** `App.tsx`, `onViewportWithinLastQuery`: delete `tellSession(bbox);`

Each is made, run, seen red by an assertion (not by a time limit or a set-up line, M19 excepted), recorded with its message and the commit, and taken back. The report gives each changed line. A mutation that stays green stops the piece.

## §5 Runs, predictions, stops

The driver is the one of R6 of the merged piece (`drive.mjs`, sha256 c0d53f3257f4e6b3eef9bdd576ca5a7cb638fc497170c927008d6b72f3e11482), windows 900x700 and 1500x950. The figures come from the tester reports of 2026-12-23. The tester adds one Colour by step for B1 and H2 and records the new hash.

- **B1, before code, on the base, one try:** open, Colour by a new text column, no pan, enlarge. Predicted: 0 area requests, not loaded. This case was never run in the app. If it asks by itself, stop: a fact of §0 is false.
- **H1, at the head, three tries:** open; enlarge; back; enlarge. Predicted: small, 31,428 of 31,428 drawn. Larger: more than 0 area requests with no input (about 115, as the small pan gave), 72,593 of 72,593 drawn, complete at the end, centre and zoom unchanged. Back: 0 requests, complete. Larger again: 0 requests, complete.
- **H2, at the head, one try:** B1's steps. Predicted: the larger map as in H1.
- **H3, at the head, once each:** the suites `layout.mjs`, `open-fills-fit-view.mjs`, `export-view.mjs`. Predicted: pass, unedited.

**What cannot invalidate:** any duration. **Invalidators:** another fixture hash; a pointer or wheel event before the enlargement; a canvas size other than the recorded ones (408x612 and 888x862).
**Stops, to the advisor:** a try where the larger map is not filled, or complete stands with a feature in view undrawn; centre or zoom changed; more than one run of requests after one change of size; a suite of H3 that fails; any need to change the canvas, the manager or a string.

## §6 Instruments

None new. Requests and streams are read from the existing render trace, as the driver does. No dev-only hook is added.

## §7 Estimate and ceilings (added plus removed)

| File | Estimate | Ceiling |
|---|---|---|
| session | 42 | 62 |
| `App.tsx`, `residencyStatus.ts` (comments) | 8 | 13 |
| **Product** | **50** | **75** |
| `candidateArmSession.viewShown.test.tsx` | 390 | 560 |
| `App.viewShown.test.tsx` | 75 | 110 |
| **Tests** | **465** | **670** |

Five code files. Words (KNOWN-LIMITATIONS.md, ADR-028, walkthrough) apart. Over a ceiling: class 8, §7 not edited. **Stop** past 110 product or 900 test lines.

## §8 Block on sight

- Code committed before the human's word on item 39 is filed.
- A plan while `hasPlanned` is false by this route, or a call of `handleViewportChange` from `viewShown`.
- A second first look, or a stopped one, because of a change of size.
- A write to the camera, `lastQueriedRef` or `lastViewportBboxRef`.
- A new constant, timer, string, command or argument.
- A change of size that turns the line to complete before the plan has run.
- A claim of speed. An edit of an accepted ADR's standing text.

## §9 Order and gates

**Merged first:** pull request 479 (done); the docs piece for items 39 and 110 (ADV-2026-12-24-21 item 13); repair A of the first load that fails (ADV-2026-12-24-18 item 1), which changes the same functions and is a fault. **Not beside:** the session commit of the covering fix; the later of the two takes main in and gets a narrow read. **Not needed first:** repair B; the several-features piece (it names a change of size as outside its scope); `the-second-half-of-the-first-look-guard-kept-or-removed` (the guard stays; this piece neither removes nor relies on its removal). Nothing goes to `release/v0.2`.

**Commits:** (1) this form with the node's gate line; (2) code, comments and tests together; (3) words, from the advisor's fence and the human's text. **Gates:** architect and reviewer on this form; architect and reviewer on the build, each saying posture (a), (b) and (c) in so many words.

**Posture, after opening the texts**
- **(a) docs/09:** changes nothing. No network, socket, grant or telemetry. The queries are those a pan sends today, at one more moment.
- **(b) ADR-019 and ADR-020:** changes nothing. ADR-019 is Proposed and binds nothing; ADR-020 is Accepted. Same `viewport_query` and ticket, same origin and token path.
- **(c) What the page may call, `capabilities/`:** changes nothing. No new command or argument; `capabilities/default.json` is not touched.

## §10 Amendments
=== END OF FORM ===

**Item 39 as it would read (a draft for the advisor's draft to the human; not the human's words)**

```
39. **Retired by shell-map-refill-after-resize.** When the map grows, because a region is closed, a splitter is dragged or the window is enlarged, the shell asks for the part of the map that lies outside the area it last asked for, with no pan or zoom. The same is so after a file is opened, after a filter Apply or Clear or a change to the filter cards, after a new Colour by column, and after the map fits itself to the data. While the first load after one of these still runs, the map asks when that load ends, for the size it then has. When the map shrinks it asks for nothing, because what it shows is already inside that area. Where the app already holds every feature that passes the filter, a larger map can ask for nothing, because nothing is missing. After Cancel, after a first load that failed, and in the few cases item 110 names, a change of size can still ask for nothing until the next pan or zoom. Zoom to layer counts as a zoom when it has features to fit; when it has none, it does nothing. The number is kept so that references to it still resolve.
```

The human is asked: may the map, when it is made larger, load the added ground by itself in the cases where today it waits for a pan or zoom, and may item 39 then read as above?

Clause check, read at this head and not run:
- "The same is so after…": §2.1; orders 3 and 4.
- "asks when that load ends": orders 1, 2 and 11; the end of the first look plans the box shown then.
- "shrinks… nothing": orders 6 and 7.
- "already holds every feature": `shownViewIsPlanned`'s exemption, order 5. "Can", because after a pan the canvas's own route asks anyway.
- "After Cancel… failed": orders 9 and 13. "Can", because after a pan since the last fit the canvas's own route asks.
- The sentences on Zoom to layer and on the number are the approved ones, unchanged.

**Points for the advisor (6), each with my recommendation**

1. **Item 110.** Keep it, cut to what is left; item 39 above points at it. Proposed text:
   - Title: "In a few cases a map made larger still shows ground the app did not ask for, and the status line then says that some areas were not loaded."
   - Body: "A larger map asks for the added ground by itself (item 39). It can fail to do so in two cases: after a filter was refused, when the load that brings the map back finds no feature in the area it asks for; and when the first load held every feature that passes the filter and the map later let some of them go to make room. The line then says "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." The app does not check whether features lie on that ground. A small pan or zoom loads what is missing."
   - The rare order of §2.4 goes in the source comment.
   - If you retire item 110 instead, item 39 needs its two cases.
2. **After Cancel nothing is asked: keep it.** The user stopped the filling, and the stopped sentence stands and is true. A Cancel within 120 ms of the enlargement does not stop the plan, as after a pan today. Changing that belongs to a piece on Cancel.
3. **The ADR-028 note** in §2.5: fence it. It is an appended note; no standing text changes.
4. **Order:** repair A first, then this piece, and not beside covering's session commit.
5. **Walkthrough V6:** fence the words. No new row is needed, because V6 is already this case.
6. **The other two pieces' forms.** Covering's text on a camera change now includes a change of size; its Amendment 2 already handles any plan that asks for a tile, so I see no change to its code. Repair A's cases have no plan, so this piece asks nothing there. Each of those gates should confirm this for its own form.

**A finding, already in the design.** A plain version of this change would break the human's third rule. After a refused filter whose reload finds nothing, the automatic fit is armed again. Closing a panel would then load a tile, and its first batch would move the map. The condition on `latestUnionedExtent` prevents it; G8 proves it and L6 removes it.

**Read** (all under D:/wt/read-main-ed77f434)
- **Rulings and papers:** ADV-2026-12-24-21, -01 and -18; the human's approval message; the draft ADV-2026-12-24-02; the architect's paper and the three tester reports of 2026-12-23; the directive with the three rules.
- **Forms:** the merged form THE-LINE-READS-THE-VIEW-SHOWN; the covering form (headings and Amendment 2); the form of the refill after a resize and the several-features form, both by search only.
- **Code:** `candidateArmSession.ts`, `App.tsx` and `WorkingCanvas.tsx` in the parts that matter; `residencyStatus.ts` in parts; `tileViewportStreamManager.ts`, `viewportBbox.ts` and `debounce.ts`; `coverContains` in `tileGrid.ts`.
- **Tests:** both viewShown test files; `candidateArmSession.fitAfterMove.test.tsx` by search and its head; `e2e/layout.mjs` in parts; `e2e/export-view.mjs` by search.
- **Texts:** KNOWN-LIMITATIONS items 39, 42 and 107 to 110; walkthrough Part V to V6; the preregistration template; AUTONOMY §21 and §22; docs/01, docs/09 and the start of docs/08; ADR-019 whole; ADR-020 to its Consequences; the last two notes of ADR-028; `capabilities/default.json`.

**Not read**
- `candidateArmSession.test.ts` and the other session tests, beyond searches for the two calls.
- The draft forms of repairs A and B, if they exist.
- The docs piece that applies the approved item 39. I worked from the approved text, not from its merge.
- Anything on main after ed77f434.

**Departures**
- **Nothing was run.** The character count, line counts and tile counts (about 320) are estimates by reading.
- **Item 39's fence** is longer than the approved text, and it names item 110, which the approved text does not.
- **Part of the test work rests on reading alone:** that raising the rig's limit from 160 to 400 tiles is enough. The set-up assertion will show it.
- **One plain wording slip in §4.4's first line:** it should be read as "L1 to L8 are in the body of `viewShown`, and so is L9's first line". Please correct it when filing: "L1 to L9 are in the body of `viewShown`; L10 to L12 are elsewhere in the session file; L13 and L14 are in `App.tsx`."
- **The walkthrough date** is left as a blank for the worker.
- **Tool trouble:** some long lines were left out by the search tool and read by range instead. One search result was too large and was asked again more narrowly; the saved copy was not opened.

REPORT PATH: state/drafts/2026-12-24-a-larger-map-asks-for-the-added-ground-the-form-an-architects-draft.md

No call was refused.

---

*Filed whole by the custodian as it arrived, (32036 bytes, sha256 5242f79a2224f2e0696b480f3da808b52305665843172555f2f370607ce41fa5). A draft: no form of this piece is committed and no code written before the human has approved the new words for item 39, which the advisor brings (ADV-2026-12-24-02). The architect asks that the first line of section 4.4 be put right when the form is committed; this filing leaves it as it came.*
