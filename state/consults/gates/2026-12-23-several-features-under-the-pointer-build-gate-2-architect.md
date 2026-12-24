VERDICT SO FAR: PASS WITH NOTES — several features at 09bf4cf14; the human's request in part; constitution kept; ADR-028 kept; Amendment 5 8 of 8 decision clauses hold (of its consequences, 1 sentence untrue in one case, 1 cannot say until the cost run); strings 15 of 15 hold; sights clear; §2 holds (two notes, F2 and F3); limitations sentences 25 of 29 hold; a sentence of the human's changed none; the zoom-in node closes yes; posture (a) changes nothing (b) changes nothing (c) changes nothing; ADRs hold; new ADR none
Reviewed: cut/several-features-under-the-pointer @ 09bf4cf1470ebda8759ad1df485472cc9546189e, range b5c0c7c9dab386e415b81835494516b2bfee50f4...HEAD
REPORT PATH: state/consults/gates/2026-12-23-several-features-under-the-pointer-build-gate-2-architect.md

I read only. I ran nothing. Every run result below is one I read in a worker's or tester's report. Nothing blocks. Before the merge request:
- the words of part 7 are applied;
- F2's clause and F3's choice go to the advisor;
- one mutation is still owed (F5);
- the second cost run is open (F6).

## 1. The human's request, rows P2 and T2

| Clause (paraphrase of the answers of block (iv)) | Answer | What a user now sees |
|---|---|---|
| Naming only the topmost is not acceptable | met | One id shows only when the pick ended with one feature. |
| The hover says when several are there | met | "Several features are here." or "There may be several features here." |
| A click lets any of them be inspected | in part | Up to 20 can be chosen. Past 20 the list says that there are more. Points or lines below the 9 px rule with 21 or more objects there get a refusal and no list. |
| Zooming is not to be required | in part | It is not required, at any zoom, for up to 20. Past 20, zooming helps only where the features lie apart, and N3 says that. |
| Crossing lines thought through the same way | met | Same rule, 4 px radius; E-SF-CROSSING. |

Both "in part" rows are the declared limit of 20 and 21. Row AM7 asks the human whether 20 is enough.

**What a user sees, beside main (for the one draft, ADV-2026-12-23-10 item 2)**
1. Moving: main names what is on top at each move. Now no new answer appears until the pointer rests.
2. Moving over the same feature: its id stays, followed by " · confirming…".
3. Moving off it: the readout clears.
4. A "several" sentence stays, with the same marker, while anything lies under the pointer.
5. Resting: one feature gives its id. Several give a sentence with no id.
6. Resting on a polygon file zoomed far out: the old refusal, now at rest and not during the move. Over empty ground, nothing (one exception, F3).
7. Clicking one feature: as on main.
8. Clicking several: a list of up to 20. Main acted on the topmost.
9. After a click the readout is also refreshed at the clicked place. After a drag of the map it waits for the next move, as on main.
10. Points and lines are no longer refused for being small, only where 21 or more objects lie at one place.

## 2. The constitution

**docs/01**
- **Principle 7, never block the canvas.** Better than at the first gate. `onHover` makes no pick. One settle timer makes one look of depth 2, and at most one more of depth 21. `layerFilter` leaves out the batches that are not at the pointer. The look is still synchronous on the main thread, bounded by declared constants. Whether the cost keeps the rule is for the run (F6).
- **Principle 8.** Kept. Each answer that is not complete says so.
- **CRS is a type.** Kept. `placeAtPixel` works out a place only to leave batches out. No answer is made from it.
- **Principle 4 and the one semantic API.** Neither better nor worse. A choice is emitted as the same `feature` as a click.
- **Perf claims.** None is made in any text of the piece.

**docs/02.** The product change lies in `frontends/` and is view state only. `kernel/` gains ignored fixture generators in one test file. No control-plane or data-plane file is in the diff.

**ADR-006.** No operation class is touched, and nothing is called undoable.

**ADR-010**
- **Rule 1:** the pixel stays in `WorkingCanvas.tsx`.
- **Rule 2:** ordinal, part, row, id, through `resolvePick`. `placeAtPixel` only widens what is drawn and is never an authority.
- **Rule 5:** kept for moves deck reports. F2 is the one case where a bare id can stand while the pointer goes elsewhere. The camera and the data are then unchanged, and main does the same.
- **Rule 6:** 1, 2, 20 and 21 are declared.

**The seams**

| Seam | Interface on the other side | Product caller | Proof from the real shape |
|---|---|---|---|
| deck and canvas, the pick | `pickMultipleObjects({x, y, depth, radius?})` | `pickPassAt`, the only call | every E-SF step |
| deck and canvas, the filter (new) | `layerFilter({layer, isPicking})` | given once at construction | the first probe of stage C; E-SF-DRAWN |
| deck and canvas, what is on top | `PickingInfo.index` and `.layer` | `onTopOf` for `standingAfterMove` | E-SF-MOVE |
| canvas and App | `onClickPick`, `onHover` with the wider unions | `handleClickPick`; the map slot | the E-SF steps; `e2e:selection` |
| App and canvas | `choiceLine: string \| null` | from `choiceConsequence` | E-SF steps; SF19, SF20 |
| click and view | `clickEffect(view, click, endedBy)` | `handleClickPick` | the same |

- No seam is written to an imagined interface. The probe settled the filter seam before the rest of the code was written.
- `PICK_REACH_MARGIN_PX` is exported and used only in its own module and its test. It acts on nothing.
- `severalFeaturesCost` is registered in a development build only, and is the hook the form excepts.

## 3. ADR-028, clause by clause

| Text | At HEAD |
|---|---|
| Items 1, 2, 3 (tile residency, declared partial view, de-duplication by id) | kept, not touched |
| Item 4, a polygon open below the rule | kept in its answer. That the hover gives it at rest is in Amendment 5's fifth consequence |
| Item 4, a point or line open | changed by Amendment 5 |
| Item 5 (completeness at overview scales) | kept |
| Resolved inputs 24(a), 24(b) | kept |
| Resolved input 24(c) | narrowed for points and lines, in Amendment 5's first consequence |
| The clarifications of 2026-08-31, Amendments 1 to 4, the notes of 2026-09-09 and 2026-09-13 | kept, not touched |
| The two notes of 2026-12-22 on main | no contradiction: a pick speaks of what is drawn |
| The 9 px value and both averages | unchanged |

Nothing is changed without words.

## 4. Amendment 5, clause by clause

| Clause | Answer | Under it |
|---|---|---|
| 1 depth, limit, ended | holds | `pickPassAt` (the limit read before any object is dropped), `readPick`; SF6, SF7 |
| 2 an ended pick answers at any zoom | holds | `hoverAnswer`, `clickAnswer`; SF1, SF5, E-SF-COARSE |
| 3 two are several; the second look | holds | `readPick`; SF2, SF3 |
| 4 refused at the limit below the rule | holds | `clickAnswer`, `hoverAnswer`; SF5, SF21, E-SF-MORE |
| 5 every other unended case, no total | holds | `clickAnswer` (`complete`); SF6, SF7, SF12 |
| 6 one alone only when ended | holds | the same functions; SF3 |
| 7 polygons | holds | `readPick`, the settle; SF4, SF22, SF29, E-SF-POLYGONS |
| 8 depths, 20, and one object on a polygon below the rule | holds | the constants of `pickedHere.ts`; `readPick`; SF29 |
| Consequences 1 to 4 and 6 | hold | as in part 3; values unchanged; nothing opened for ADR-011 |
| Consequence 5, when a hover answers | holds | `onHover`, the release handler; SF26, SF30 |
| Consequence 5, "the answer given last may stand, marked as not confirmed" | **untrue in one case** | F2; to the advisor |
| Consequence 5, "are measured against limits declared beforehand" | **cannot say** | F6 |

- **Bytes.** The worker's script recomputed 4574 bytes and the sha256 beginning 7b2826ca. I did not recompute it. If the advisor changes a clause for F2, both values change, here and in part J of Amendment 3.
- **Order at the end of the file.** The append has no newline at the end of the file. Main now ends with two notes of 2026-12-22, and another piece appends one more. At the main-in keep every text whole, put a blank line between each, end with a newline, and check the amendment's bytes again.

## 5. The strings

All fifteen equal §2.9, and each is true where it shows.

- **N1, N2, N3 in the readout:** true at rest. The instant in which an object of a dropped batch counts toward N3 is in the source comment, as the form orders.
- **N4:** only when the pick ended. **N5, N6:** only when it did not, split at 21 distinct ids.
- **N7 to N12:** true for tool, mode and pin. With a full selection N9 and N11 are not what happens, and that is recorded beside the words.
- **N13, N14, N15:** true.

**Pairs that can stand together**
- A header with a line of N7 to N12: no contradiction.
- N1 or N2 in the readout with an open list: they agree, since both come from one rule table at one pixel.
- N1 in the readout with N3 as the last click (21 or more below the rule): both true.
- A marked answer of the last place with an open list: true, since the marker says it is not confirmed.

**The marker** stands after N1, N2 and N3 through `PickConfirming`. While the pointer moves it now stands after every kept answer. It never outlives a settle.

**Status lines known to the human that now carry a new fact**
- " · confirming…" (the human's wording). Main shows it after an id, between a camera change and its settle. It now also stands after N1, N2 and N3, and after any kept answer while the pointer moves over the map. It needs the human's word (form §9, ADV-2026-12-22-40 item 4).
- "Features here are below pick resolution — zoom in to inspect them." Now on a polygon open only, given when the pointer rests, after a click or after the camera settles, and cleared by the next move. What I read does not settle whose words these are, so name it in the draft.
- The two session-ended texts are unchanged and carry no new fact.

## 6. §2 as Amendment 3 changes it, and the sights

| Part A | By symbol | Result |
|---|---|---|
| 1 | `drawnReachPx`, `mayLieAt` | holds |
| 2 | `layerFilter`, `layerMayDrawAt`, `batchBoxRef` | holds |
| 3 | the passive `pointermove` listener, `lastMovePxRef` | holds |
| 4 | `onHover` | holds: it captures, keeps or clears, and arms |
| 5 | `standingAfterMove` | holds |
| 6 | `schedule(armedBy)`, `byCamera` | holds as written; F3 is a case its words do not settle |
| 7 | `readPick` | holds |
| 8 | the `pickObject` call is gone; the hook reports passes and layers | holds |
| 9 | the release handler, `pressBeganOnCanvasRef`, `pressSawCameraChangeRef` | holds |

§2.2 to §2.5 and §2.7 hold otherwise as at the first gate.

| Sight | Result |
|---|---|
| 1 bare id after an unended pick | clear |
| 2 deck's own info read | clear under part H: `onTopOf` only, to keep or clear |
| 3 a second way to pick | clear: the measuring call is gone |
| 4 a number after an unended pick | clear |
| 5 a pixel to App | clear |
| 6 consequence text in a canvas file | clear |
| 7 a list after a camera change, refill or open | clear |
| 8 a choice handled elsewhere | clear |
| 9 a polygon expectation changed | clear under part H |
| 10 a timer or per-frame pick | clear under part H: the one settle timer |
| 11 a speed claim | clear |
| 12 an export, prop or hook without a caller | clear (part 2) |
| 13 a string that differs | clear |
| 14 item 60 or other human wording | clear |

**The questions**
- An answer that names a feature after a pick that did not end: none found.
- A list that outlives its camera, filter or open: none. A dropped tile leaves it standing, which §2.5 states.
- A click that acts without a choice: only on the one feature of an ended pick.
- An answer without the marker while the pointer moves: yes, one case, F2.
- A batch drawn at the pointer that the filter leaves out: none found. No camera, no known pixel or no resident batch lets a layer through. The reach covers the point radius with its whole outline, the line's half width plus 4 px, and a 2 px margin. Outline and casing layers are not pickable. `cameraRef` holds a target and an origin of the same tick, so a recenter does not mislead it.
- A settle armed by one cause and judged by the rule of another: yes, one case, F3.

## 7. The documents

**Whose wording.** On main, items 36, 38 and 52 each carry a comment that calls the words a draft and not the human's own. So no sentence of the human's was changed, and nothing has to come out. Item 106 is the worker's draft.

**Item 60** is untouched. The piece makes its last sentence untrue: "Items 36 and 38 state the same rule for points and for lines." The replacement is in draft 28 and waits for the human. Its other sentences stay true.

**The changed or new sentences**

| Item | Sentences, heading included | Hold | Untrue |
|---|---|---|---|
| 36 | 8 | 7 | "This holds at any zoom, also when every point lies at one place." |
| 38 | 8 | 6 | "This holds at any zoom."; the first sentence of its second paragraph |
| 52 | 2 | 1 | the last sentence |
| 106 | 11 | 11 | none |

The four found untrue on 2026-12-22 stand unchanged at this head and are still untrue. That gate's words still fit the code. Part J leaves these texts to the advisor's fence after the gates. None is the human's wording.

**W1. Item 38, second paragraph, first sentence. Replace with:**
> At a coarse zoom, with the average line's on-screen extent (the larger side of its bounding box, over all its parts) under the 9 pixel threshold, a click that finds 21 or more lines or parts of lines is refused by name instead, in the words item 36 gives, and so is a hover over one line that has 21 or more parts there.

- Click clause: `clickAnswer`, below the rule and at the limit, gives `too-many`.
- Hover clause: `hoverAnswer` gives `too-many` there only with one id. With two it says several.
- "The words item 36 gives": N3, one constant.

**W2. Item 52, last sentence. Replace with:**
> The Feature tab shows a feature's attribute values, or says why it shows none, when, with the Navigate tool and no other feature pinned, you click the feature or choose it from the list that a click on several features opens.

- `clickEffect`: Select leaves the inspected feature alone, and a pin keeps the pinned one.
- In Navigate, unpinned, a choice is the same `feature` as a click (SF15, SF20).

**W3. "This holds at any zoom".** For item 36:
> This holds at any zoom, also when every point lies at one place, except where the next paragraph says that a click is refused.

For item 38:
> This holds at any zoom, except where the next paragraph says that a click or a hover is refused.

- One point is one object, so a hover at the limit over points holds two ids and is not refused. For lines, see W1.

**W4. For F2, to the advisor (ADR text, the walkthrough's Part AM introduction).** Amendment 5's sentence "While the pointer moves no look is made; the answer given last may stand, marked as not confirmed." becomes:
> While the pointer moves with no button held no look is made; the answer given last may stand, marked as not confirmed. While a button is held an answer already confirmed can stand unmarked.

- First sentence: `onHover` and `standingAfterMove`; SF26, SF27.
- Second: `onPointerDown` clears only a labelled answer (`clearStandingLabelledState`), and deck gives no `onHover` while a button is down.
- The introduction of Part AM takes the same two clauses.

**Documentation, must-fix before the merge**

- **D1. Item 36, second paragraph, first sentence.** Its hover case cannot happen for points:
  > At a coarse zoom, with the average on-screen spacing of the resident points under the 9 pixel threshold (the average does not look at each point's own neighbours), a click that finds 21 or more points is refused by name instead, while the hover still says that several are there.
- **D2. Item 106.** Write "A feature with several parts counts once for each part drawn there toward that limit". After its first sentence add: "A polygon file answers the same way where item 60 does not refuse."
- **D3. The new comments of items 36, 38 and 52.** The old sentences are not kept there. Write: "The words these replace were themselves a DRAFT wording for the human's sight, as the comments below say." In item 52's comment, "two sentences are added" becomes "one sentence is added and one is extended".
- **D4. `QUICKSTART.md`.** True, but narrower than the code. Write: "where several features are drawn under the pointer it reads *"Several features are here."* instead, and a click lists up to 20 of them." Its new last sentence holds.
- **D5. The walkthrough, Part AM.**
  - AM3: "in each of its four modes, open the list again, read the line under its first line, and choose one button."
  - AM4, step: "Do it once in a window low enough that the map is lower than the list, and once in a larger one." Outcome: "In the low window the list scrolls inside itself; in the larger one all its buttons show and nothing scrolls."
  - AM5: "about 10 pixels apart" in place of "a few pixels apart".
  - The dated note under P2: drop "or a hover whose second look finds one feature at the limit".
  - No row exercises what stage C changed. Add AM8. Step: "**Moving, resting, clicking, dragging.** Open `polygons-overlap.parquet`, zoom in, rest the pointer on the polygon that lies apart, then move it a little without leaving the polygon, then off it. Rest on it again and click. Then drag the map and hold the pointer still." Outcome: "At rest the readout shows one `id` line. During the small moves the same line stands with the confirming marker. Off the polygon it clears. After the click the line stands without the marker once the pointer is still. After the drag it shows no new answer until the pointer moves again." Add its result line, and put "AM1 to AM8" in the sitting estimate.
- **D6. `PICKING.md`.** One clause is untrue at this head: "the hover, the settle re-pick and a tap all call it, and none reads deck's own `info.index` or `info.layer`". Replace that sentence with:
  > `WorkingCanvas.tsx`'s one pick, `pickPassAt`, asks deck.gl for the objects at a pixel (`pickMultipleObjects`: 2 for the hover, or 1 on a polygon open below the pixel rule; 21 for a click and for the hover's second look) and `pickedHere.ts` takes the distinct features among them. The settle, which gives the hover its answer, and a tap both call it. `onHover` itself makes no pick: it reads deck's own `info.index` and `info.layer` only to keep, under the marker, or clear the answer that stands (`onTopOf`, `standingAfterMove`), never to make one.
- **D7. `e2e/README.md`.** It describes the suite before stage C. Replace the opening of its second paragraph with:
  > Eleven steps, twenty-two step runs: nine steps each at the window sizes 1280 x 801 and 1600 x 900 (`page.setViewportSize`), `E-SF-WHEEL` also at 1280 x 600, and `E-SF-DRAWN` at 1280 x 801 only, on `points-cost-1m.parquet`, which the plain suite therefore needs too.

  By count that is ten steps at two sizes, one of them at a third, and one step at one size. So write "ten steps" for "nine steps" in those words.
  - Add `E-SF-MOVE` and `E-SF-DRAWN` to the list of steps.
  - "declared 20 and 200" becomes "declared 10 and 100".
  - Name `--main`: it records main's half and checks no answer.
- **D8. Source comments that still tell the old order.** The comments on `createHoverRepickScheduler` are now right. Still stale:
  - `clickPick.ts`, head comment: `pickCandidateAt`, `pickObject`, the threshold that refuses by name.
  - `pickResolution.ts`: `averagePointSpacing` and `pickResolutionExtentFor` (a hover names the topmost; one refusal for all kinds), `LINE_PICK_RADIUS_PX` and `pickingRadiusFor` (`pickObject`), `reevaluateStandingHoverOnCameraChange` and `decideHoverReadoutAtSettle` (the threshold always first; true on a polygon open only).
  - `pick.ts`: the doc list of `HoverReadout` lacks the three new kinds.
  - `WorkingCanvas.tsx`: the docs of `lastPointerPxRef` and `captureHoverPointer`, and the comment above the button listeners, say that no release stores a pixel. A click's release does. The comment at the scheduler's construction says it takes the steps `onHover` takes, and `onHover` takes none.

**The earlier forms of §2.6.** `HOVER-REPICK-PREREGISTRATION.md` D6 and its Amendment 3, and `HOVER-CONFIRMING-MARKER-PREREGISTRATION.md`, are told truly in this form's §2.6 and in part H. A reader who starts from the code meets the stale comments of D8 first.

## 8. The tests

| Claim | Goes red if untrue |
|---|---|
| C1 | SF3, SF5 to SF7, SF14 |
| C2 | SF3; the steps that hover and click at one place |
| C3 | SF2, E-SF-POLYGONS |
| C4 | SF15, E-SF-SAME-PLACE, E-SF-ALL-SAME |
| C5 | SF6, SF12, E-SF-MORE |
| C6 | SF5, SF9, E-SF-COARSE |
| C7 | SF4, SF22, SF29, the older polygon tests |
| C8 | SF8, SF15, SF20 |
| C9 | SF16, E-SF-CLOSE |
| C10 | SF12, SF15, E-SF-WHEEL, E-SF-STILL |
| C11 | SF5, SF9, SF21, E-SF-ALL-SAME |
| C12a | the cost run only; **open** |
| C13 | SF23, SF25, E-SF-DRAWN; the cost option's comparison at each place |
| C14 | SF26, SF27, E-SF-MOVE, for the moves deck reports; not for F2 |

**Reported results**
- Unit: 1822 passed, 1 expected fail. Typecheck and build: exit 0.
- Suite: 22 of 22. Selection, regression, attributes, command-bar and wide-decimal passed. The table suite passed once its input was given.
- The short cost option gave the declared answer at 22 of 22 places, each the same with every layer drawn.
- `verify-mutation`: 40 of 40. It checks that a mutation is recorded. It is not an observation of one.

**What no test holds**
- F2 and F3. Neither the form nor item 106 says them.
- The list closing on the test camera, which exists in development builds only.
- A real tile eviction while a list stands (§2.5 states the behaviour).
- The keys on real WebView2 (the README says so) and the small drawing buffer (item 106 says so).
- Four suite mutations go red at "no list opened", before the assertion they aim at. Unit tests hold those points more closely.
- SF30's second mutation is red only on the count of trace lines. That still shows that a look was made.

**The registered mutation of E-SF-SAME-PLACE is not seen: F5.**

**The second cost run**
- What is to be timed is what parts C and F say: the aim at the pile, the whole-file camera, the 20 px stop, the 120 s wait for rows, the declared answers, the every-layer comparison only up to 255 batches, 200 moves, 10 and 100, the click taken from the end of its look, and the idle stop.
- The script judges the 50, 100 and 100 ms limits only for the declared series. It does not judge the moving pointer against main. The tester must set both p50 and both p95 side by side, within one hold, and say so.
- First and second looks are told apart by more than 2 passes. That fits part C.
- The click's window is fixed at 1,000 ms after the look. A block that starts in it still shows as a long gap. A renderer callback later than that would be missed.
- No text claims more than such a run can show. The results must keep three statements: a development build, files smaller than docs/08's scales, no docs/08 budget met.

**Left open for my second message:** C12a, consequence 5's "are measured", reopen condition 3, principle 7's cost, and the stops of part G items 3 to 6.

## 9. The pieces behind this one

- **Line width control.** `layerMayDrawAt` hands `drawnReachPx` the constant `LINE_WIDTH_PX`. A changeable width must reach that call, or a wide line's batch is left out and a hover over it says nothing. `LINE_PICK_RADIUS_PX`, `pickingRadiusFor` and deck's construction-time `pickingRadius` go with it.
- **P-B.** A list item keeps copied values when a tile goes. `batchBoxRef` is keyed by the batch object, so a replaced batch gets a new box. A piece that changes a batch in place would leave a stale box.
- **Leads A, B and C.** I see only collisions: the limitation's number and the end of ADR-028.
- **Row 34, choice 1.** Nothing here makes it harder.
- **Any new geometry kind** must answer `answersBelowPickResolution` and `drawnReachPx`.

## 10. The node `zoom-in-refusal-where-every-point-lies-at-the-same-coordinates`

| Condition of §9 | Seen |
|---|---|
| E-SF-ALL-SAME green at both sizes | seen, in the stage C report |
| SF5 green | seen, in the full unit run |
| SF21's wording without a bare instruction to zoom in | seen: N3 says zooming in "can help where they lie apart" |
| No path from a point or line open to `HOVER_BELOW_RESOLUTION_TEXT` | seen in the code: `readPick`, the settle and the camera change all ask `answersBelowPickResolution` |

It closes with the merge.

## 11. Posture and the form's statements

Posture (a): changes nothing. No network access, grant, credential, file access or listening socket of docs/09 is added or altered.

Posture (b): changes nothing. No data-plane, ticket, origin or stream file is in the diff (ADR-019, ADR-020).

Posture (c): changes nothing. The diff adds no command, no call to the host and no request, and touches no `capabilities/` file. The one new hook is on the page, in development builds only.

Posture (d): the change reaches one integration test binary, `kernel/tests/manual_walkthrough_fixtures.rs`, with ignored generators only.

ADRs: none needs a note, an amendment or a new ADR beyond Amendment 5.

Three rules:
- **An operation says which records it uses, and how many when known:** kept. SF12.
- **"Scrolling never changes a control that is not open.":** kept. E-SF-WHEEL.
- **"Opening a tool never moves the map.":** kept. No camera is written; SF15, E-SF-STILL.

## 12. The size, and `hoverRepickConstants.ts`

Insertions plus deletions, from numstat. The per-row figures are in part 13 (b).

| | Lines | §7 | Over §7 | Part I expected | Over part I |
|---|---|---|---|---|---|
| Product | 1,046 | 640 | 63 per cent | about 915 | 14 per cent |
| Tests | 2,683 | 1,530 | 75 per cent | about 2,140 | 25 per cent |

- **Is any line outside what the form describes? I found none.** Over part I, the excess is the rewritten cost option, E-SF-MOVE and E-SF-DRAWN, the mounted cases of SF23 to SF30, and comments with recorded mutations.
- The worker counts 2,661 test lines, 22 fewer than I do. Use one count, by the form's command, in the closing amendment.
- **`hoverRepickConstants.ts`: in scope.** Part A item 4 orders it: the comment "says that it now also bounds pointer moves". Eight lines, comment only, and the value is unchanged.

## 13. Amendment 2 and ADV-2026-12-22-43

**(a) The wheel step at three sizes: yes, at least as well as the registered row.** At 1280 x 600 the registered words run as written, and the step fails by name if the list does not scroll. The other two sizes add a wheel over a list with nothing to scroll, where a leak to the map is likeliest. Its mutation is recorded red at all three.

**(b) Lines over a row of §7: none is outside what the form describes.** Class 8 rows are owed for:

| File | Lines / row | File | Lines / row |
|---|---|---|---|
| `WorkingCanvas.tsx` | 440 / 130 | the suite, `package.json`, e2e README | 1,032 / 450 |
| `pickedHere.ts` | 128 / 120 | `WorkingCanvas.wiring.test.tsx` | 543 / 190 |
| `PickList.tsx` | 148 / 130 | `WorkingCanvas.test.ts` | 147 / 65 |
| `pickResolution.ts` | 49 / 45 | `pickedHere.test.ts` | 225 / 170 |
| `styles.css` | 55 / 40 | `pickResolution.test.ts` | 70 / 45 |
| `pick.ts` | 40 / 35 | `HoverReadoutView.test.tsx` | 41 / 40 |
| `clickPick.ts` | 46 / 35 | kernel fixtures | 266 / 140 |
| `pickReach.ts` | 61 / no row | `pickReach.test.ts` | 78 / no row |
| `hoverRepickConstants.ts` | 8 / no row | | |

Sums: product 1,046 / 640, tests 2,683 / 1,530.

**(c) `e2eSetViewState`: not a product fault.** It hands deck a view equal to the last one it was given, and deck ignores that. The hook exists in development builds only. The product's own camera writes go through `fitToExtent`, whose `nextFitCameraViewState` makes each view distinct.

## 14. Findings

None blocks this gate. F1, F4 and F7 are the words of part 7.

**F1. Correctness, words only. Not a block; must be applied.** `KNOWN-LIMITATIONS.md` items 36, 38 and 52: four sentences untrue. Words W1 to W3. None is the human's. They go to the advisor's fence with no re-gate, and the PR body lists them.

**F2. Correctness, one clause. Not a block; to the advisor.** Place: Amendment 5's fifth consequence; `onPointerDown` and `clearStandingLabelledState` in `WorkingCanvas.tsx`.
- Ordinary use reaches it. Rest on a feature until its id shows, press the right button (or a modifier and the left), and move away. By part A item 9 that drag does not move the map. The id stays without the marker until the release.
- Main does the same. No test covers it. This is by reading; I did not run it.
- The code need not change. I propose W4. The alternative is to mark the standing answer at the press. That changes behaviour, so it would need a test and the reviewer's narrow read.

**F3. Correctness, small. Not a block; the advisor's choice.** Place: `scheduleHoverRepick` and `createHoverRepickScheduler` in `WorkingCanvas.tsx`.
- With nothing standing, `hoverRepickActionForCameraChange` answers "schedule" and arms nothing. Yet the call `hoverRepick.schedule()` still marks the settle as the camera's.
- Prediction, from reading: on a polygon file below the rule, turn the wheel over empty ground, move at once, and rest on empty ground. The readout then says "Features here are below pick resolution — zoom in to inspect them." where main says nothing. The next move clears it.
- Part A item 6 says "If both armed it, the camera's rule holds." Here the camera armed nothing. SF28 tests only a case with a refusal standing.
- Either record it in the source comment, or pass `"camera"` only when the action is "arm" and add that case to SF28. The second is a code line, so it needs the narrow read.

**F4. Correctness, words only. Not a block; must be applied.** `PICKING.md`: a rule of the code is stated that the code no longer keeps. Words in D6. Not the human's.

**F5. Evidence. Not a block; to close before the merge.** Part E of Amendment 3 gives E-SF-SAME-PLACE a new mutation, "the settle gives the first feature its look read, in place of `hoverAnswer`", and orders "Each is seen red again."
- The suite's comment still records the old one, seen at 7523db8ae, on a hover that no longer picks. No stage C report names the new one. The reviewer's narrow read of Amendment 3 had marked this point blocking (its N1).
- The property itself is held: SF1 to SF3 hold the rule table, and SF14 reads "several" through the mounted settle. The step passes at both sizes. So I do not block on it.
- To do: apply the registered mutation, run `--only E-SF-SAME-PLACE`, and record what is seen with its commit. Red is a prediction.

**F6. Evidence, open.** The second cost run (part 8).

**F7. Documentation, must-fix.** D1 to D5, D7 and D8 of part 7.

**F8. Documentation, must-fix.** The end of ADR-028 (part 4). The new limitation's number: take the next free one at the main-in, and change it with its references in items 36 and 38, `PICKING.md` and the source comments.

**F9. Documentation, must-fix.** The class 8 rows, and one count of the test lines (parts 12 and 13).

**F10. Architecture, note only.** After a choice from the list the focus falls to the page body. The form asks for the focus back only after Escape. It is worth an item for keyboard use.

## Files read

**D:/wt-data/sf-gate-1223/a:** log.txt, numstat.txt and diff.txt whole; the three stage C worker reports whole. diff-c.txt was not read apart, since diff.txt holds the same lines.

**D:/wt/sf-build-1222:** `frontends/shell/src/canvas/extent.ts` whole; by search, `buildLayers.ts`, `decodeBatch.ts`, `tileIngest.ts`, `tileResidentSet.ts`; and the recorded-mutation lines of `frontends/shell/e2e/several-features.mjs`, a new file.

**D:/wt/read-main-f0210d33, whole:**
- the form; `docs/01`, `docs/02`, `docs/09`; `frontends/shell/src/canvas/clickPick.ts`
- the rulings of 2026-12-22 numbered 12, 27, 34, 43 and of 2026-12-23 numbered 05, 10, 12, 15; draft 28
- the architect's build gate report of 2026-12-22
- the human's answers of block (iv) and the message of 2026-12-17

**D:/wt/read-main-f0210d33, in part or by search:**
- ADR-028, ADR-010, ADR-020; ADR-019 only by its entry in docs/02
- `WorkingCanvas.tsx`, `pickResolution.ts`
- `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`
- the HOVER-REPICK and HOVER-CONFIRMING-MARKER forms
- the other several-features reports in `state/consults/gates/`, for E-SF-SAME-PLACE only

**Not opened:** docs/08 and ADR-006 (judged by CLAUDE.md, docs/01 and docs/02); the tester's first cost-run report and the paper on the pick (known through the form and the rulings); the logs under D:/wt-data/sf-build-1222.

No call was refused.

---

*Filed by the custodian: the first message of the architect's build gate of several features under the pointer, at 09bf4cf14, whole, as it arrived (32859 bytes, sha256 512d19640e6a9cce9a2e969e8655ad885bb775707a39688a7f6678becc3ef8c5). The architect gives its last word in a second message, when the second cost run is read. The custodian checked the points F2, F3 and F5 in the source before they went to the advisor.*
