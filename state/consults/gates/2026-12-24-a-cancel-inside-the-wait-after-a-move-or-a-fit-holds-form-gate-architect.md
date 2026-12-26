VERDICT: PASS WITH NOTES — a Cancel inside the wait holds, form gate, architect: blocking 8; corrections 13; the reading of Amendment 2 (a) a reading; orders honest 21 of 22; sentences made untrue by the piece 1; texts on main made untrue and not named 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-1.md against 5bbe124e3 and main at 6b11ca2c

I ran nothing. Every outcome named here is a PREDICTION from reading.

REPORT PATH: state/consults/gates/2026-12-24-a-cancel-inside-the-wait-after-a-move-or-a-fit-holds-form-gate-architect.md

## What blocks

The design is right and the one line stands. Eight sentences or steps of the form are wrong. Each has a pair; no redesign.

1. **"A fit after the press starts nothing" is false in ordinary use** (A1, A3, A5, A8). It holds only until the next move.
   - Form order 9 and test P4 show the opposite: Cancel, move, plan, then the first rows fit the map and the fitted view is planned.
   - On a first open, a move made after the press that still waits when the fit comes does the same.
   - The false sentence would stand in ADR-028, in a code comment, in C4 and in the table. Correctness.
2. **The user's sentence is false in one ordinary case** (A2). It says filling starts again when you move. In order 8 it does not, and that needs no timing: cancel during a file's first load, then pan before that load ends. It also leaves out the larger map, which the table under it says asks. Correctness.
3. **H2 cannot run as written** (A9). `expectFitSetup` reads the tile frame, and on a first open there is none before `lookEnd`. P5 calls it after `lookEnd`. Evidence.
4. **The proof condition of section 5 would void good tries** (A11).
   - The manager traces one `viewport_query` with an area per tile, when the tile is minted (`mintAndStart`). In case M about 120 tiles load three at a time, so such lines are expected between the move and the press.
   - Read as 120 ms after the press, the condition also catches the base's own waiting plan, the very thing R1 must show.
   - Too few valid tries is a stop, so the piece would stop on its instrument. Evidence.
5. **MC on P4 turns red at a set-up line** (A10). Section 4.3 does not count such a red, so the form would stop itself. Evidence.

## 1. What a Cancel means

**It is a reading, not a change.** No amendment of another kind is needed, and no word of the human's.

- Amendment 2 (a) gives "future planning is unaffected" as the last of the things the lever does not break: it never sets `stopped`, never clears residency, never resets the frame. The contrast is with the permanent kill. After this piece every later move still plans.
- docs/01 principle 7 says all operations are cancellable. A fill that starts again unasked is not cancelled. 01 outranks an ADR.
- Amendment 2 (c) keeps the stopped sentence until a genuine clearing transition. A plan of a view reported before the press is a weak one.
- The note of 2026-12-23 records today's behaviour under what is left, not as a rule.
- The two rulings the session's comments cite (32a; entry 35) concern scoped relief and the frame. As quoted there, neither promises the waiting plan. I did not open their source texts.

It is still narrower than the literal words, so the note must say openly that it reads them. A8 does. The advisor may append it under the grant of 2026-11-13, item 2, which names ADR notes.

## 2. What is lost

It is right that the user must move again. **Recommendation: drop always.**

The rule "drop only what lies inside what was asked" fails. After a pan the waiting view nearly always shows new ground, so filling would start again by itself in the very case the node names. It also needs a second code path. The cost of dropping is one small move, and the line says the rest was not loaded.

## 3. The other acts that start filling

| Act | Same rule? | Would a user find it so? |
|---|---|---|
| Zoom to selection, Zoom to layer | yes: both report the view | yes |
| A saved view applied | yes: it reports nothing, and its load asks | yes |
| Larger map after a pan or zoom, then a press | asks, as today, by item 39 | not surely: Cancel in Jobs, then closing Activity, enlarges the map and filling starts again |
| Larger map after a fit, then a press | nothing | yes |

The third and fourth rows differ for a reason no user can see. This piece does not make it and need not repair it. The larger map's form says at its order 9 that nothing is asked after a Cancel; that is untrue after a reported pan. One line there should settle it.

## 4. Order 22

**Acceptable; no test in its place.**

- The same untruth exists today with no wait open. After an Apply and a move, the moved view's tiles can all be whole while the first load runs; a press then says the rest was not loaded, and nothing corrects it until the next plan.
- The error is on the careful side: it never claims completeness.
- A test would be a second code line and a second rule for what a press does. Section 8 item 2 is right to block one.
- 120 ms is not literally inside one request round trip, so I do not lean on AUTONOMY section 31 (c) alone. The case must be recorded where the code is read: A4.

## 5. Orders left as today

| Order | Named for a reader of the limits? | My view |
|---|---|---|
| 8 | only item 64's source comment | ordinary use, no timing; the line is true. A node, S3 |
| 11 | no | a fault of its own; see below |
| 17 | item 68's source comment | enough. But the form's words are too mild: a round trip is needed to reach it, and the sentence then stays, with its old count, until the next act (A6) |
| 21 | the form only | enough: each step is a new view |
| 22 | the ADR note | add the code comment (A4) |

**Order 11: the author is right.** No timing is needed: cancel while a part has delivered rows and not ended, then pan with that part still in view.

- The plan sees the partial mark and sets the over-budget flag. At most three tiles run and the queue is held.
- The line gives the render budget as the reason, which is untrue. Nothing clears the flag until a further move, so filling stalls and the scan row can stay up.
- **Grade by reading: S2.** Rows are missing under a false reason in ordinary use, but nothing reads complete and a further move repairs it.
- The latch rule is ADR-028's note of 2026-12-22, so a repair needs its own note. This piece makes the fault rarer, not worse.

## 6. The place of the change

The place is right. Both buttons reach `relinquishFill`, and the helper keeps timer and flag together. All four refused alternatives are refused for true reasons.

- **Covering piece:** its `cancelUnplacedRows()` sits beside this line. No conflict of meaning.
- **Larger map:** its L10 adds this same line, and its G5 asserts the fault. The form states both correctly.
- **"Never beside another piece that changes the session file":** needed. The slot rule already asks for disjoint paths, and two of these pieces edit this one function.
- **Order:** right. This piece first; then G5, order 10 and L10 of the larger map are turned round before that form's commit.

## 7. The words of section 2.6

Clauses of ADR-028's proposed note, against the code with the line added:

| Clause | True? |
|---|---|
| a Cancel drops the view that waits, a move's or a fitted view's | yes: `cancelViewportDebounce` |
| a fit that comes after the Cancel starts no plan | **no**, once a later move was planned or waits; A8 |
| the stopped sentence stands until a later change is planned or a new look begins | yes: only `candidate-fill-progress` and `query-issued` clear it, and both within-budget and over-budget events are refused |
| the reading of "future planning is unaffected" | sound; A8 says it is a reading |
| what a Cancel stops otherwise is unchanged | yes |
| after the no-frame case "the next move is" planned | **no**, if that move also ends its wait before the load ends; A8 |
| over budget after a stopped tile with rows | yes |
| a view already whole | yes |
| class 1, no wire change, no performance claim | yes |
| Reopen | yes |

The note still lacks its heading line; the advisor fences both.

**Item 64's replacement clause:** true. The item speaks of an open's first load, where no frame exists.

**Other texts on main:** items 39, 68, 110 and 113, walkthrough L2 to L4 and AF4, and the comments at the Cancel handler in `App.tsx` stay as true as they are. Every verbatim span of section 2.6 matches its source by reading. I found no unnamed text that becomes untrue.

## 8. Proportion

**Must stay**
- The four gates: AUTONOMY section 21a names a cancellation guarantee.
- H1 to H4, P8 and the mutations.
- Case M at base and head. It is the only proof from the real button through `App.tsx` to the session.

**I would take out**
- **Case F in the app** (A12, A13). The fit hands its box to the same wait. P8, H2 and H4 press around it on the real session and canvas. It costs up to twelve starts and picks its line by inference.
- **`e2e:regression` and `e2e:open-fills-fit-view`.** By search, neither script presses Cancel. The new statement runs only from a Cancel, so neither can turn red from it. `e2e:jobs` does press it and stays.

## 9. The author's five points

1. **Order against the larger map:** agree, this first. The other form can then be written right once.
2. **Order 22:** agree, keep the words. The same untruth stands today without the wait.
3. **Over-budget line:** agree, a node of its own with one run first. I grade it S2 by reading.
4. **Order 8:** not "none". It is reachable with no timing, so it gets its own S3 node.
5. **Words to fence:** agree. Fence from A8, not from the form's text.

## 10. Posture

- (a) docs/09: changes nothing; no grant, socket or approval is touched.
- (b) ADR-019 and ADR-020: changes nothing; tickets are minted and redeemed as before, and no origin rule moves.
- (c) `capabilities/default.json`: changes nothing; the page may call what it called.

ADR-006: class 1, correct. Performance budget: no risk, fewer requests. Protocol: untouched. Test (i) of the seam rule: case M is the end-to-end proof from the real shape.

## Corrections

**A1** — section 1, C4. BLOCKING
```
OLD
- **C4.** On a first open the running load is not stopped, and the fit it brings starts nothing after the press. *False if* a plan follows the fit.
```
```
NEW
- **C4.** On a first open the running load is not stopped, and with no move made after the press the fit it brings starts nothing. *False if* a plan follows the fit with no such move.
```

**A2** — section 1, what a Cancel means for the user. BLOCKING
```
OLD
**What a Cancel means, for the user:** *Cancel stops filling the map for the view on the screen; filling starts again when you move or zoom the map, or when you apply or clear a filter, colour by another column, or open a file.* This is the rule of the piece, not a string of the app.
```
```
NEW
**What a Cancel means, for the user:** *Cancel stops filling the map for the view on the screen; filling starts again when you move or zoom the map, when you make the map larger after a move or a zoom, or when you apply or clear a filter, colour by another column, or open a file.* One exception, as today: while the first load of an opened file still runs, a move made after Cancel may not be filled; the next move after that load has ended is (order 8). This is the rule of the piece, not a string of the app.
```

**A3** — section 1, the table of what can start filling. BLOCKING
```
OLD
| a fit that comes after the press | starts nothing: both terms of fact 3 are false |
```
```
NEW
| a fit that comes after the press | with no move made after the press it starts nothing: both terms of fact 3 are false. Once a later move was planned or waits, the fitted view takes its place and is asked for, as today (orders 9 and 23) |
```

**A4** — section 2.2, item 1. NOT BLOCKING
```
OLD
1. The interface doc of `relinquishFill`, last paragraph (begins "It does not stop the plan of a fitted view that is waiting"): replaced by "It also drops a view that waits to be planned, a move's or a fitted view's (`cancelViewportDebounce`): the next change of the view, or a new look, plans. Known and left: a move made after this call, while no tile frame exists, is not planned if its wait ends before the look does."
```
```
NEW
1. The interface doc of `relinquishFill`, last paragraph (begins "It does not stop the plan of a fitted view that is waiting"): replaced by "It also drops a view that waits to be planned, a move's or a fitted view's (`cancelViewportDebounce`): the next change of the view, or a new look, plans. Known and left: a move made after this call, while no tile frame exists, is not planned if its wait ends before the look does; and where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan."
```

**A5** — section 2.2, item 2. BLOCKING
```
OLD
2. At the fit in `ingestAndMaybeEstablishFrame`, the sentence that begins "A Cancel (`relinquishFill`) inside that wait does not stop it": replaced by "A Cancel (`relinquishFill`) inside that wait drops it. After a Cancel both terms below are false, so a fit that comes later starts nothing."
```
```
NEW
2. At the fit in `ingestAndMaybeEstablishFrame`, the sentence that begins "A Cancel (`relinquishFill`) inside that wait does not stop it": replaced by "A Cancel (`relinquishFill`) inside that wait drops it. After a Cancel both terms below are false until the next move, so a fit that comes before one starts nothing."
```

**A6** — section 2.3, order 17. NOT BLOCKING
```
OLD
| 17 | press while an Apply's request is on its way, frame exists | that load is not stopped; no plan follows its end | "stopped" while that load still delivers: **untrue inside one round trip; as today**; AUTONOMY §31, named in the session's comment already |
```
```
NEW
| 17 | press while an Apply's request is on its way and an earlier load still runs, frame exists | that load is not stopped; no plan follows its end | "stopped" while that load still delivers, and the count of the press stays after it: **untrue until the next act; as today**. It takes a press inside one round trip to reach; AUTONOMY §31, named in the session's comment already |
```

**A7** — section 2.3, after order 22. NOT BLOCKING
```
OLD
| 22 | press inside the wait, and the moved view was already loaded whole | none | "the rest of this view was not loaded", though there is no rest: **untrue, on the careful side**; today the waiting plan corrects it, after this piece the next move does |
```
```
NEW
| 22 | press inside the wait, and the moved view was already loaded whole | none | "the rest of this view was not loaded", though there is no rest: **untrue, on the careful side**; today the waiting plan corrects it, after this piece the next move does |
| 23 | first open: press, then a move, and the fit comes inside that move's wait | the fitted view takes the move's place: one plan if a frame exists when the wait ends, else none (order 8) | stopped, load runs; stopped at the load's end; it goes when that plan runs; true |
```

**A8** — section 2.6, the proposed note for ADR-028. BLOCKING
```
OLD
> **Trigger.** The note of 2026-12-23 on the automatic fit left one case: a Cancel pressed while a view waited to be planned did not stop that plan, and filling started again by itself. The piece `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` is the answer. **What changes.** A Cancel now also drops the view that waits to be planned, a move's or a fitted view's, and a fit that comes after the Cancel starts no plan. The stopped sentence then stands until a later change of the view is planned or a new first look begins. Where Amendment 2 (a) says that future planning is unaffected, it means the plans of later changes of the view and of new looks. **What does not.** What a Cancel stops otherwise, the first look of an open that it does not stop, the latch, the protection, the cover, the fit and the sentences are unchanged. **What is left.** A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does; the next move is. After a Cancel stopped a tile that had delivered rows, the next plan can still read as over the render budget, because the latch counts such a tile. Where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A tile request after a Cancel, with no later change of the view and no new look before it, reopens this as a defect.
```
```
NEW
> **Trigger.** The note of 2026-12-23 on the automatic fit left one case: a Cancel pressed while a view waited to be planned did not stop that plan, and filling started again by itself. The piece `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` is the answer. **What changes.** A Cancel now also drops the view that waits to be planned, a move's or a fitted view's, and a fit that comes after the Cancel starts no plan unless a later move was planned or waits. The stopped sentence then stands until a later change of the view is planned or a new first look begins. Amendment 2 (a) says that future planning is unaffected; this note reads that as the plans of later changes of the view and of new looks, and not the plan of a view reported before the Cancel. **What does not.** What a Cancel stops otherwise, the first look of an open that it does not stop, the latch, the protection, the cover, the fit and the sentences are unchanged. **What is left.** A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does; a move made after that look has ended is. After a Cancel stopped a tile that had delivered rows, the next plan can still read as over the render budget, because the latch counts such a tile. Where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A tile request after a Cancel, with no later change of the view and no new look before it, reopens this as a defect.
```

**A9** — section 4.1, H2. BLOCKING
```
OLD
| `cancel in the wait, H2: on a first open, the fit that comes after the Cancel starts no plan` | as P5: `reissue(null, false)`; `moveTo(V)`; press; set-up: the event carries `untiledStreamStillRunning`; `lookBatch`; `expectFitSetup`; `lookEnd`; `afterWait` | no plan, no tile query; the words are "Filling stopped — showing 2 features …" | red | MA, MB, MD |
```
```
NEW
| `cancel in the wait, H2: on a first open, the fit that comes after the Cancel starts no plan` | as P5: `reissue(null, false)`; `moveTo(V)`; press; set-up: the event carries `untiledStreamStillRunning`; `lookBatch`; `lookEnd`; `expectFitSetup` (it needs the frame, which the look's end sets); `afterWait` | no plan, no tile query; the words are "Filling stopped — showing 2 features …" | red | MA, MB, MD |
```

**A10** — section 4.3, MC. BLOCKING
```
OLD
- **MC:** in `onViewportChanged`, first line, add `if (relinquishClearPending) return;`. Red: H3, P4, P8.
```
```
NEW
- **MC:** in `onViewportChanged`, first line, add `if (relinquishClearPending) return;`. Red: H3, P8. P4 turns red too, at a set-up line, and is not counted.
```

**A11** — section 5, the proof. BLOCKING
```
OLD
**Proof that the press fell inside the wait:** the button was there; the press is less than 120 ms after the last `view-state` line; no `viewport_query` with an area lies between that line and the press's 120 ms mark; the stopped sentence was seen.
```
```
NEW
**Proof that the press fell inside the wait:** the button was there; the press is less than 120 ms after the last `view-state` line, and the wait starts at or after that line; the stopped sentence was seen. A `viewport_query` with an area before the press voids nothing: it is the older plan's queue, which is traced tile by tile. The press drops that queue, so one after the press belongs to a new plan.
```

**A12** — section 5, case F. NOT BLOCKING
```
OLD
- **Case F (the automatic fit).** Open, Apply, one wheel notch 72 ms after the Apply (as try z1 of that run); wait for the first tile request; the press 40 ms after the next `view-state` line that no wheel event preceded within 120 ms. That line is the fit's.
```
```
NEW
- **The automatic fit is not run in the app.** It hands its box to the same wait; P8, H2 and H4 carry it on the real session and canvas.
```

**A13** — section 5, the table of runs (with A12). NOT BLOCKING
```
OLD
| R1 | at the base, before any product line | 2 of M, 2 of F | in the 3 s after the press at least one `viewport_query` with an area, no `view-state` line before it, and the stopped sentence goes |
| R2 | at the head | 3 of M, 3 of F | no such request; the stopped sentence stands for 3 s. Then one wheel notch: requests follow. The end sentence is recorded, not predicted (order 11) |
| R3 | at the head, once each | `e2e:open-fills-fit-view`, `e2e:jobs`, `e2e:regression`, as `e2e/README.md` gives them | pass, unedited |
```
```
NEW
| R1 | at the base, before any product line | 2 of M | in the 3 s after the press at least one `viewport_query` with an area, no `view-state` line before it, and the stopped sentence goes |
| R2 | at the head | 3 of M | no such request; the stopped sentence stands for 3 s. Then one wheel notch: requests follow. The end sentence is recorded, not predicted (order 11) |
| R3 | at the head, once | `e2e:jobs`, as `e2e/README.md` gives it: of the three suites considered, the one that presses this Cancel | pass, unedited |
```

## For the advisor

1. Confirm the reading of Amendment 2 (a), in A8's words.
2. Order: this piece before the larger map; that form's G5, order 10 and L10 turned round before its commit.
3. A new node for the over-budget line and the held queue after a Cancel: S2 by my reading, one run of the app first.
4. A new node for order 8: S3.
5. A line for the larger map's form: after a pan and a Cancel, a larger map asks; after a fit and a Cancel, it does not. One rule should hold.
6. Case F and two of the three suites taken out (A12, A13): your choice; the piece passes either way.

For the human: nothing.

## Files read

- `D:/wt-data/cancelwait-form-1224/form-1.md` and `points.md`: whole.
- In `D:/wt/firstlook-a-1224/frontends/shell`:
  - under `src/residency/`: `candidateArmSession.ts` (most of it), `candidateArmSession.fitAfterMove.test.tsx` (whole), `residencyStatus.ts` (parts); two other session test files by search only
  - under `src/streaming/`: `debounce.ts` (whole), `tileViewportStreamManager.ts` (part)
  - under `src/canvas/`: `WorkingCanvas.tsx` (parts), `viewportBbox.ts` (whole), `tileGrid.ts` (part)
  - `src/App.tsx` (the Cancel handler), `src/diagnostics/renderTrace.ts` (search), the end-to-end scripts (search), `src-tauri/capabilities/default.json`, deck's wheel handler
- In `D:/wt/read-main-6b11ca2c`:
  - ADR-028 Amendment 2 and its notes from 2026-12-22 on
  - docs/01 principles 7 and 8; docs/09; ADR-006, ADR-019 and ADR-020 (by search)
  - KNOWN-LIMITATIONS items 39, 64, 68, 110 and 113; walkthrough L1 to L5 and AF4
  - ADV-2026-12-23-16; the grant of 2026-11-13; AUTONOMY sections 21a to 21c and 31; the preregistration template; the run report of 2026-12-22; the covering form (search)
- `D:/wt-data/ag-1224/form-joined-2.md`: its facts, claims, change, orders, G5 and L10.

## Not read

The source texts of rulings 32a, 33b and entry 35; the form of the fit after a move as a document (its test file was read instead); the driver `drive.mjs`; the hashes the form names (I run nothing); the reviewer's report, not looked for.

## Departures

- Six places of the form say "22" or list the orders; A7 adds a 23rd and leaves those places as they are.
- The claim that no other session test presses Cancel with a wait open was checked by the order of calls in a search, not test by test.

No call was refused.

---

*Filed by the custodian as it arrived, (24353 bytes, sha256 53c0a582006c0aa4602f3bb90859c9c65ca24bc6d7885d5b62dfd955ab95c30e). Checked by script: each of its thirteen pairs stands once in the draft it read. Eight are blocking, all of them words or steps of the form; the one line of code stands.*
