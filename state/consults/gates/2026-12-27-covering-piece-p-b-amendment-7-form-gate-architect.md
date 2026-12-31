VERDICT: FAIL: P-B AMENDMENT 7, FORM GATE, ARCHITECT; claims left without a cell 0; predictions touched and not named 2; cells that come to rest where they should not 0; sentences of the constitution contradicted 0; class right for 4 of 5 blocks; posture (a) changes nothing (b) changes nothing (c) changes nothing; points 6, blocking 4

Read: amendment-7.md (unfiled draft); code and docs in D:/wt/pa-build-1222, given as f646f76c1f2478cf2337d33b4fdb8550172d78ea (not checked by me). Nothing was run. Shell paths are under frontends/shell/. The four blocking points are words, given below. Taken unchanged, I need no second read. The size and sha256 in "How to read the blocks" must be made again.

## Answers

**1. What each cell shows**
- **Q2 on P, open.** Registered for the statement's cost to stable view. Now it shows only that the head reaches the budget sentence no later than the base. Z21 says so.
- **Q2b.** Takes over that question at a place that fits, once point 2 is mended.
- **Q3, none running.** Still the reference.
- **Q3, running.** Still asks whether giving way delays the first tile. It counts only opens where the statement outlived the wheel event and the plan's wait, so the slower ones. That is the right case, but not a typical pan.
- **Q5 on P.** Still asks whether the Apply's first look is refused.
- **Claims.** None of §1 or docs/08 loses its cell. C15 rests on S18, S19 and G1.
- **If a cell ends short.** For Q3 running, P5 may not be called held, nor P6 for those trials. For Q5, "twenty trials" in §5's gap may not be said. The amendment is not clear enough: it bars only a claim on a time, and Q5's question is a refusal (point 3).

**2. P2.** Plain, left as registered, no new prediction drawn. Two things are missing: P2's readings at the head and on S, and P6 (point 4). P5's figure is untouched. P3 is not touched: BA at the head never planned.

**3. Q2b.** The comparison is sound: the statement runs after the tiles, so its whole time is in the difference, and 600 ms is the registered figure. The last wheel event is the right start for a user. But nothing ensures that the statement falls after it (point 2).

**4. Rest.** No cell on S or BA rests wrongly. "Paused" needs a queue, the over-budget flag and no headroom (`fillActivity`). S shows the complete sentence. BA's cut by the statement leaves no queue and gives the other ending. An old "paused" sentence after a move is covered by the quiet time, which is longer than the plan's wait. The fault is the opposite one: Q5 on P would never rest (point 1).

**5. The pool**
- **The two refusals at the base** come from camera changes alone. A counted Q5 trial is little affected, because the statement is asked only when no tile is tracked. Q3 is affected: the script prints refusals of the whole trial, the way to the place included (point 4).
- **A failed first connection** does not spoil the next trial. The next open makes a new dataset with its own pool and closes the old one, which frees the lease (the reading, part 1).

**6. Constitution.** No sentence is changed or contradicted.
- docs/01: "Never block the canvas" keeps Q4 on P.
- ADR-018 item 3: the longest trial is printed for every timed cell, so for Q2b too.
- ADR-019 Decision 5: the untrue sweep sentence is older and has its own node.
- ADR-028 Amendment 3, consequence 1: it declares the paused state that Z21 now takes as rest.
- ADR-034 Decision 4 (b): untouched.

**7. Class.** Class 9 is right for Z18 to Z21. Z22 narrows what may be claimed: class 5. The P2 bullet is a class 2 record (point 6).

**8. Posture.** docs/09: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.

## Points

**1. BLOCKS (Correctness). Z21, the rest rule: Q5 on P cannot run past its first trial.**
- The Apply is pressed while three tickets are being minted. `clearAll` in `tileViewportStreamManager.ts` drops such tiles without `onTileSuperseded`. The session had already counted them (`countTileStreamIssuedOnce`), so `countTileStreamEndedOnce` never runs for them.
- The number is global to the page, and `disableResidencyInstrument` does nothing in a measure build. The next trial's "after rest" therefore never comes.
- The script's own comment in `applyAfterPlan` records the number staying at 3. Its last wait skips the number for that reason. Z21 drops that exception and adds a wait before it.
- Without that number, an end seen on the way could pass for the last one.

OLD
```
At the head the statement must also have ended, but not where the queue is stalled: it is not asked there (§5's gaps).
```
NEW
```
At the head, where the script waits for the statement's end, it is the end of the statement asked for last; not where the queue is stalled: it is not asked there (§5's gaps). In Q5 on P no wait reads the number in flight, as the wait after the Apply does not today: an Apply that drops tiles while their tickets are minted leaves that number above zero for as long as the app runs. The other conditions hold there.
```

**2. BLOCKS (Evidence). Z21, Q2b's start: the cell can miss the cost it was added for.**
- A statement answered between the drag and the last wheel event is not asked again (`isUnplacedRowsDue`, `answered`). The second probe saw this: asked after event 1, not after 2 or 3. The third probe does not say when it was asked.
- A trial can also rest on another sentence, for example after a tile is refused twice (§2.9).

OLD
```
In Q2b the time starts at the last wheel event.
```
NEW
```
In Q2b the time starts at the last wheel event. A trial of it counts only where it rests on the complete sentence and, at the head, the statement is asked for after that event; one that does not is printed with its sentence and made again within the same limit.
```

**3. BLOCKS (Evidence). Z22 leaves out what ADV-2026-12-27-67 items 4 and 5 rule.**
- Missing: that nothing is said of Q5's case beyond the counted trials, and what still goes to the advisor. Item 4 speaks of any cell, so Q2b belongs here too.
- §9 asks for "no stop met"; a short cell must not read as a stop kept.

OLD
```
no claim on a time is made for it. This holds for Q5 on P too.
```
NEW
```
no claim on a time is made for it, and its stop counts as neither met nor kept. This holds for Q2b and for Q5 on P too. Of Q5's own case nothing is said beyond what its counted trials show; a trial that did not count says nothing about it. A first look refused for want of a connection, in a trial counted or not, and a counted time over the cell's stop still go to the advisor at once.
```
And in the bullet on giving way, OLD
```
The limit stays as registered; block Z22 says what a cell gives that ends there.
```
NEW
```
The limit stays as registered; block Z22 says what a cell gives that ends there. If Q3 with a statement ends so, P5 is undecided, and P6 is undecided for those trials. If Q5 on P ends so, the results file does not speak of twenty trials.
```

**4. BLOCKS (Evidence). The P2 bullet: two predictions touched and not named.**
- The rest probe read the budget sentence at the head too, and P2 is about the head.
- The second probe's short trials of S at the head showed the complete sentence.
- P6 says that no tile is refused in Q3. The third probe saw two refused at the base on this very path, and the amendment does not mention them.

OLD
```
It stays as it was registered. For S it is still to be read.
```
NEW
```
It stays as it was registered. The probe read the same sentence at the head. On S the short trials at the head ended on the complete sentence; they are no result, and P2 is still to be read there.
- **P6 is touched, against it, and stays as registered.** On the way to the place or at the change, the third probe saw two tiles refused for want of a connection at the base, where there is no statement. So camera changes alone can cause such a refusal.
```
And in Z21, OLD
```
Q3 and Q5 make their change from there by one wheel event outwards.
```
NEW
```
Q3 and Q5 make their change from there by one wheel event outwards. A tile refused for want of a connection before that change is printed apart, goes to its own node and is not Q3's refusal; where the statement had given way before it in that trial, it goes to the advisor all the same.
```

**5. Does not block (Documentation; mend before filing). Z21, the failed first connection.** ADV-2026-12-27-67 item 5 sends each such trial to the advisor at once; the block names only the third.

OLD
```
A third occurrence in one cell stops that cell, and it goes to the advisor.
```
NEW
```
Each occurrence goes to the advisor at once; a third in one cell stops that cell.
```

**6. Does not block (Documentation; mend before filing). The heading's class.** Ground: docs/PREREGISTRATION-TEMPLATE.md, classes 2, 5 and 9.

OLD
```
before any timed run; the cells on the file P)
```
NEW
```
before any timed run; the cells on the file P; block Z22 is class 5, and the record on P2 is class 2)
```

**For the worker, no point.** The same count can stick in Q2b or Q3 if a later plan drops a tile while its ticket is minted (`onCameraChange`, the "issuing" branch). The probes read 0 at every rest, so it has not been seen. If it happens, the trial ends at the time bound with a number in flight and nothing running. That is the instrument, not the app.

## Read
- **Whole:** amendment-7.md; form-after.md; rulings 58, 63, 65, 67; stop-record.md; the three probe reports; failed-connection-reading.md; unplaced-rows-timing.mjs; tileViewportStreamManager.ts; residencyStatus.ts; docs/01.
- **In part:** form-before.md (§6, start of §7); candidateArmSession.ts (from the tile counters to the end); residencyInstrument.ts (the counter); unplacedRows.ts (`isUnplacedRowsDue`); docs/08 (budgets, matrix); ADR-018 (item 3); ADR-019 (Decision); ADR-028 (Amendment 3); the template (classes, Round 25).
- **By search only:** docs/09, ADR-034, App.tsx. ADR-020 was not opened: the amendment changes no product code.

REPORT PATH: state/consults/gates/2026-12-27-covering-piece-p-b-amendment-7-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged. It read the first draft of the amendment.*
