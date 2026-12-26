VERDICT: PASS WITH NOTES — a move after a Cancel during the first load at bb7f2c6e7, architect: beyond the approved piece nothing; orders as the table 29 of 29; a request with no later move, a false complete sentence, or a lost move 0; sentences shown where untrue 0, changes section 2.5 does not list 0; claims that may be said 5 of 5; a walkthrough row owed yes; untrue clauses of the words 1; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/a-move-after-a-cancel-during-the-first-load-is-filled @ bb7f2c6e788e2e3c5b845b43b6862849559c9333, base 875eae48301cd4057a6c2ba728810f48991da146.

I ran no test and no command. The orders are judged by reading the code. Run results are the worker's logs and report. "Session" below is `frontends/shell/src/residency/candidateArmSession.ts` at HEAD.

## The worker's three points

**Point 1, the reopen condition.** The worker is right: by the session alone, the declared case meets the drafted condition. No Cancel button is drawn there.
- On a first open, before the look has its handle, nothing is outstanding. The scan is idle and `handleCancelScan` in App.tsx returns.
- After an Apply whose old look has ended, `reissueUnrestricted` clears the tiles and calls `syncScanLiveness`, which resets the scan.
- After an Apply whose old look still runs, the old handle is held until the new one comes. The press then sets `lastEmittedRelinquishedUntiled`, and a later move works.

The condition should say that the last Cancel was pressed while a first look was running. Words are in answer 7.

**Point 2, comments against §2.2 item 4.** The code bears out the comments. With no frame, a move clears only the still-running variant, because the guard reads `lastEmittedRelinquishedUntiled`. After a look that failed with no frame, "Filling stopped …" stays (orders 17, 25, 27; test N6). Three comments are still slightly too wide or incomplete (answer 9).

**Point 3, the count of 10000 in R2.** R2 remains a proof that the moved view was asked for and came to rest whole. It does not prove that new features came. By computation from `engine/src/fixture.rs` (`N_LO`, the 40 m cell, `parcel`):
- The file has 317 columns, filled row by row from northing 1,200,000. The first 10,000 features fill grid rows 0 to 30 and part of row 31, so the full rows reach northing 1,201,240.
- The tile asked for in R2 spans about 2,600,003 to 2,601,587 east and 1,199,056 to 1,200,640 north. That is grid rows 0 to 15, columns 0 to 39, about 640 features.
- The first look had already brought all of them. The count could not rise, and the complete sentence is true.

New rows are proven by N1, where row 3 is one the look leaves out. The closing amendment should say it this way: R2 proves the seam from button to request, N1 proves the new rows. On the base, "the rest of this view was not loaded" was therefore wrong on the careful side in R1. That is the case §2.6 already names.

## Answers

**1. Beyond the approved piece: nothing.** The one product block, in `handleViewportChange`, is the block of §2.1, 8 lines in and 1 out. No string, constant, command, field, permission, dependency or wire change. `residencyStatus.ts` changes in comments alone (3/3). The third file is the test file. All sizes are under their ceilings.

**2. The rule of §1 is kept whole** for every view the map reports, save the declared case of §2.2 item 5.
- The guard is right. It is true only while the still-running sentence is the session's standing word, and only with `no-frame`.
- The end of the wait is the right place. A press inside the wait must still drop the move (order 8). A look that ends inside the wait must leave the plan to it (order 3, N7). A fit that replaces the move restarts the wait.
- Acting on the report of the move would break order 8.

**3. The orders.** All 29 are as the table says.

| Orders | What carries them |
|---|---|
| 1, 2, 4, 5, 9, 22, 23, 28 | The new block clears both flags; the plan block at the look's end (`onTerminal`, terms (i)–(viii)) plans `shownViewportBbox()` once |
| 3, 26, 17a | `pendingViewportChange` (term viii) or an existing frame: `handleViewportChange` plans at the wait's end |
| 6, 7, 8 | `relinquishClearPending` (term vii); `cancelViewportDebounce` in `relinquishFill` |
| 10, 11, 12, 14 | `reissueUnrestricted` clears flags and wait; the new look's end plans. In 14, `applyFilter` re-issues over `getLastViewportBbox()` |
| 13 | No new look is asked for; as 2 |
| 15, 16 | The failure block in `onTerminal`, now not refused by a standing stopped status |
| 17, 25, 27 | No frame and the flag already reset at the look's end: the guard is false |
| 18 | No frame: the plan block needs one |
| 19, 20 | `onResize` in WorkingCanvas.tsx reports only when `lastQueriedRef` is set; the plan reads the size at the end |
| 21 | `stop()` or the session's end; callbacks are bound to the open's dataset |
| 24 | `emitResidencyStatus` over budget is no longer refused once the stopped status is cleared |

My own orders:
- **A wait that ends in the turn of the last batch.** Wait first: the flags clear and the look's end plans. Batch first: a fit restarts the wait, and if the look ends inside it, the wait plans. One plan either way.
- **A press between the end of the wait and the look's end, then no move.** This is order 7: no plan (N3).
- **A Colour by with the camera kept, pressed and moved.** With no frame, the reissue has cleared both flags, the press sets them again, the move clears them, and the new look's end plans.
- **A refused Apply while a move waits.** The wait is dropped and the re-issue is a new look, whose end plans. Item 68's recorded case is unchanged.
- **Two opens, a press in the first.** `stop()` drops the first session's wait. Its late events are refused by the dataset check.

By reading, there is no order with a request after a press and no later view change, none with a complete sentence over missing tiles, and none with a lost move that a user can reach.

**4. The sentences.** No string changed. Shown where untrue: 0. Changes §2.5 does not list: 0. Nothing here stops the piece under ADV-2026-12-26-08.
- **No longer:** "Tile filling stopped …" from the end of a later move's wait. "Filling stopped …" at the look's end where such a move came.
- **Newly:** the complete sentence, gated by `isFillComplete` (`shownViewIsPlanned`, `isTileWhole`). The "not loaded" and "part … failed" sentences. The two failed-load sentences. The budget sentences. Each is true where shown.
- **Sooner:** the empty line.

**5. The empty line** is what an open with no press shows in the same span. The Cancel button, the Jobs row and the scan text still stand; in R2 the button stayed until the fill ended. The one difference is a look already over the render budget: §2.6 names it and it is as built. docs/01 principle 7 asks for operations that are cancellable, streaming and progress-reporting. Principle 8 asks that every transform is explicit, logged and inspectable. Neither asks for more here: the load can be cancelled and is shown as running, and an empty line claims nothing.

**6. The proof.**
- **C1:** N1, N2, N7, R2. **C2:** H2, a unit test; no app start covers a press with no move. **C3:** N3. **C4:** N1 (`flaws.tiles`), `expectFilled`, and R2 as read in point 3. **C5:** N4, N7, R2. All five may be said as worded.
- **Starts.** R1: P-s03 and P-s04 valid on the base, "Filling stopped …" 1637.8 and 1813.6 ms after the move, no area request. R2: head-P-s01 and s02 valid, line empty at +783.6 and +613.2 ms from the press, one area request each, complete at +2076.9 and +2417.6 ms.
- **Voids.** The 12 starts of w-09 are void for "no press". The 2 of w-17, which the driver called valid, are rightly not counted, because the canvas size was never observed.
- **Stop condition.** No valid head start showed "Filling stopped …", so it was not met. The window stayed to the end in every start read (ADV-2026-12-25-21 item 3).
- **To state in the closing amendment:** ten base starts on the first file instead of six; the real wheel turn over the Inspector before the press; the second file not measured, although §5 asks for the figure on each file.
- **A walkthrough row is owed: yes.** The load ran about 1.9 to 2.3 s after the press. A hand can press and then move within that. By ADV-2026-12-26-08 item 4 this is a class 9 amendment and one line to the advisor. My words, for Part L after L4:

> | L4a | **Lightly scoped; a miss is not a deviation.** Reopen the fixture as in L4. Click **Cancel** (in the Filter section, or in the Jobs tab) while the very first data load is still running, then at once drag the map downward by about half its height. Touch nothing more. | After the click the status begins *"Tile filling stopped"*. After the drag that sentence goes and the line is empty. Then, with no further act, the map fills the view it now shows, the new ground at the top included, and the line ends with a sentence of a finished fill. It does not end with *"Filling stopped …"*. If you never see *"Tile filling stopped"*, the load had ended before your click: record a miss. **Judge:** does the map read as having taken your move up? |

The drag matters. By the same computation, the wheel notch of R2 shows no new feature on this file, while half a view downward crosses the top of the first 10,000.

**7. ADR-028: clause table and note.**

| Point of §2.8 item 1 | Reading |
|---|---|
| Trigger | True (R1; N1 red with the block deleted) |
| Ends the Cancel; planned once at the look's end | True. To add: if a further move still waits then, its own wait's end plans it (term viii) |
| Cleared before a plan; no completeness claimed | True (N4) |
| No later change, or a press after it: as before | True (H1, H2, N3) |
| What is left, class 1, no wire, no performance claim, consequence 5 | True |
| Reopen condition | **Untrue as drafted:** the declared case meets it (point 1) |

| Passage | Named rightly? |
|---|---|
| Amendment 2 (c), "retires itself at that stream's own terminal" | Yes, narrowed |
| Note of 2026-12-24 on a failed first look, "or after a Cancel, a failed first look is told only in the session log" | Yes, narrowed |
| Note of 2026-12-23, "unless a Cancel came first" | Yes, superseded |
| Note of 2026-12-26 on a Cancel that drops the waiting view: two sentences and the clause on how long the stopped sentence stands | Yes |
| **Not named:** the last note on main (2026-12-26, a tile stopped by a Cancel): "which views are planned after a Cancel stays as the note of 2026-12-26 says" | Must be read with the new note |

Two notes on main now bear the date 2026-12-26, so each must be named by its title. I found no other sentence of ADR-028 that becomes untrue. The sentence on "a fit that comes after the Cancel" holds to the letter: the fit starts no plan, the look's end does. That note's reopen condition also stands.

The whole note, not the human's words:

> ## Appended note, 2026-12-26 (the advisor's ruling under the delegation of 2026-11-13): a move made after a Cancel during the first load ends that Cancel, and the view is asked for when the load has ended
>
> **Trigger.** A move made after a Cancel, whose wait ended before the first look of an open did, was not planned: the look ended, the stopped sentence stood, and the view was not asked for until the next move. The piece `a-move-made-after-a-cancel-before-the-first-load-has-ended-is-not-filled` is the answer. **What changes.** When a view that the map reports after a Cancel has waited its ordinary wait, no tile frame exists and the first look that the Cancel left running still runs, that Cancel ends. If that look then ends clean and leaves a tile frame, the map has a size and no further Cancel came, the view shown at its end is planned once; if a further view is waiting at that moment, the end of its wait plans it instead. The stopped sentence is withdrawn when the Cancel ends, before any plan runs. That claims no completeness: Amendment 2 (c) holds, and the line is empty until a status of the fill, of the render budget or of a failed load is sent. **What it narrows and supersedes.** Amendment 2 (c) says that the stopped sentence of a look still running "retires itself at that stream's own terminal": it can now go earlier, as said here. The note of 2026-12-24 on a failed first look says that after a Cancel such a failure is told only in the session log; the note of 2026-12-25 changed that for the attention strip and Problems, and where a later view has ended the Cancel, the status line tells it too. In the note of 2026-12-23 on the automatic fit, "unless a Cancel came first" now needs a Cancel after the last reported view. In the note of 2026-12-26 on a Cancel that drops the waiting view, the sentences that a first look still running plans nothing at its end, and that a move made while no tile frame exists is not planned if its wait ends before that look does, hold only where no later view has ended the Cancel; and the stopped sentence has this one more end. The note of 2026-12-26 on a tile stopped by a Cancel leaves the question of which views are planned to that note: it is now read with this one. **What does not.** A Cancel with no later reported view, and one pressed after such a view, hold as before. The latch, the protection, the cover, the fit and the words of every sentence are unchanged. **What is left.** After a look that failed with rows on the map, the next move fills. After a look that ended with no geometry, or on a map with no size, nothing is planned and the line is empty. The count in the stopped sentence of a look still running is the count at the press. A Cancel with no later move over a view already whole still says that the rest was not loaded. A map still moving when Cancel is pressed reports further views, and they end the Cancel. Where the look had passed the render budget before the Cancel ended, the line does not say so until the look's next batch or its end. A map made larger right after an automatic fit reports no view, so it does not end a Cancel. A Cancel sent while no first look holds a stream is not ended by a move whose wait ends before the look does; the app draws no Cancel button at that moment. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** After the last Cancel, pressed while a first look was running, the map, which has a size, reports a view; that look, or one that replaced it, then ends clean and leaves a tile frame; and no plan asks for the view shown: this reopens this as a defect.

**8. KNOWN-LIMITATIONS.md.** None of these is the human's wording. Item 64's shown text stays to the byte.

*Item 64, source comment.* Two clauses become untrue: "after which no plan runs until the next pan or zoom", and "is not planned either, if its wait ends before the first look does". The whole span from "a Cancel during the first look" to "the Cancel's own status speaks;" becomes:

> a Cancel during the first look, after which no plan runs unless the map reports a later view (a view that waits to be planned when Cancel is pressed is dropped with its wait; a view reported after the press whose wait ends while that look still runs ends the Cancel, and the look's clean end, if it leaves a tile frame and the map has a size, plans the view then shown; one whose wait ends after the look has ended is planned then, if a tile frame exists), and until then the Cancel's own status speaks;

Checked: the drop (`relinquishFill`), the end of the Cancel (new block), the look's end (plan block), the last case (order 3).

*Item 113, bullet.* Untrue after a move: "and not that the load failed". The whole bullet becomes:

> - If you press Cancel during the first load after an open and do not move the map after that, the status bar says that filling stopped and that the rest of the view was not loaded, and not that the load failed. If you pan or zoom after the press while that load still runs, the status bar no longer says that filling stopped, and if the load then fails, it says that the load, or part of this view, failed. In both cases the attention strip or Problems tells of the failure too.

Checked: order 6, N4, N5, N8, and the note of 2026-12-25 for the strip.

*Item 113, source comment.* Two clauses. The one on the Cancel case after an Apply or a Clear becomes:

> the Cancel case, with the map moved after the press or not, also holds after an Apply or a Clear, if the map has loaded nothing since the open; a pan or zoom after the press whose wait of 120 ms is still open when the load ends does not change what the status bar then says;

The clause that ends "because the map has no areas to ask for yet." ends instead:

> because the map has no areas to ask for yet, unless Cancel was pressed before it: the pan or zoom then ends the Cancel, and the status bar says of that load what it says where nobody pressed Cancel (handleViewportChange in frontends/shell/src/residency/candidateArmSession.ts).

*Search for others.* On main:
- KNOWN-LIMITATIONS.md and the shell's MANUAL-WALKTHROUGH.md for Cancel, filling stopped, tile filling, first load, first data load, next pan or zoom, next move.
- QUICKSTART.md, README.md and the numbered docs for Cancel and filling stopped.
- docs/adr for relinquish, hasPlanned and Cancel during or pressed.
- The shell's product sources for a Cancel near a first look or load; `e2e/jobs.mjs` for the stopped sentence.

Nothing else becomes untrue. Items 7, 56, 68, 107 and 110 stay true. L4's "sticky until the state resolves" stays true. The J-E1 check in `e2e/jobs.mjs` makes no move after its Cancel. In `e2e/README.md` the search showed long lines only as omitted, and I did not open them.

**9. The comments of §2.2.** Places 1 to 5 are all there. The changed sentences are true except three, all Documentation (D1 to D3 below).

**10. The larger map and the covering piece.**

*The larger map.* Its ask must go through the one wait (`onViewportChanged`, `debounced`), so that the guard here sees it. It must say whether an enlargement right after a fit ends a Cancel; I advise yes, since the user changed the view, and that turns round the second half of order 19 and one line of the note above. An automatic fit must never count as such a change. It must not depend on `hasPlanned`: that is false after a press and through the whole first load.

*The covering piece.* It must take from here that a plan can now follow a press with no frame, at the look's end. It must not depend on `relinquishClearPending` standing from the press to the look's end, nor read an empty line as "nothing was cancelled". `hasPlanned` is false until that plan runs.

**11. `release/v0.2`.** Nothing in the form says that the branch owes a line; §9 says it was not read. A reader of the branch would look at four things in its session file and its limits: whether `handleViewportChange` returns early on every outcome but `planned`; whether the look's end has the plan block with terms (iii) and (vii); what `relinquishFill` drops and sets; and the branch's items 64 and 113. I propose no piece.

**12. §8, sights 1 to 12: clear, by reading.** Sight 6 I checked against the fixture (point 3). Sight 9 waits for the words, which are not in the range. For sight 12, the base run's log ends at 13:03:58Z and the fix commit is of 13:16:21Z by the worker's report. Every point of §2.6 is true at HEAD.

**13. The three rules of 2026-12-17.** None is touched.
- Opening a tool: no changed line writes the camera; the piece only reads the view shown.
- Scrolling: no control was added, and none now reacts to a scroll. A wheel turn over the map is a move of the map.
- Records named beside a button: Cancel works on no records and its button is unchanged.

**14. Posture.**

Posture (a): docs/09: changes nothing. No grant, socket, predicate or telemetry line is touched.

Posture (b): data-plane admission (ADR-019, which is Proposed and binds nothing; ADR-020, Accepted): changes nothing. The same kind of tile request is sent, one plan more after a press and a move.

Posture (c): the page's calls, commands and `capabilities/`: changes nothing. The range holds no command and no capability file.

## Findings

**Correctness:** none. **Evidence:** none. **Architecture:** none. Class 1 under ADR-006, client side only, no new seam. The one effect outward is the existing `candidate-fill-progress` event, which `nextResidencyStatus` already reduces.

**Documentation,** none blocking, all to be fixed before the merge. None is the human's wording, so the worker applies these words with no re-gate.

**D1.** Session, interface doc of `relinquishFill`. Too wide: after a look that failed with no frame, a move does not end the Cancel (order 17). Replace the sentence that begins "After a call that left the first look running" with:

> After a call that left the first look running, a move whose wait ends while that look still runs and no tile frame exists ends the Cancel (`handleViewportChange`): where the look then ends clean, leaving a frame, and the map has a size, the view shown is planned.

**D2.** Session, doc of `relinquishClearPending`. "Is the last one sent" is untrue where an over-budget event was sent later and refused by `nextResidencyStatus`. Replace the added sentence with:

> Also cleared, with no plan, by a move that finds no tile frame while the "still running" status stands (`handleViewportChange`).

**D3.** Session, comment in the new block. Its first sentence is too wide in order 17, its last is too wide where the look ends first, and it leaves out that no button is drawn, which §2.2 item 5 asks for. The whole comment:

> A move whose wait ends while no tile frame exists ends a Cancel that left the first look running: that look's clean end then plans the shown view. Declared (AUTONOMY section 31), inside the look's ticket round trip: a press while no look holds a handle sets `relinquishClearPending` and not `lastEmittedRelinquishedUntiled`, so a later move whose wait ends before the look does is still lost. The app draws no Cancel button there: the scan is idle (`syncScanLiveness`).

**D4.** The walkthrough row L4a (answer 6), by a class 9 amendment.

**D5.** The closing amendment: point 3's reading of R2 and the three departures of answer 6.

**D6.** The words of answers 7 and 8, once fenced: the reopen condition corrected, and the last note on main named by its title.

## To the advisor, in one place

1. Fence the ADR-028 note and the words of items 64 and 113 from answers 7 and 8. Two things differ from §2.8: the reopen condition, and one more passage to name.
2. A walkthrough row is owed: L4a, class 9. It uses a drag, not a wheel notch, so that new ground shows.
3. R2 does not show new features on this file; N1 does. No new run is asked for.
4. For the larger map's form: whether an enlargement right after a fit ends a Cancel. I advise yes.

## Files read

- **Whole:** the form; the diff; the worker's report; ADR-028; the three rulings; both form gates and the joined paper; my earlier reading; the logs w-21-r1.log and w-35-r2.log.
- **In part:** at HEAD, the session file, residencyStatus.ts, tileViewportStreamManager.ts, App.tsx, WorkingCanvas.tsx, engine/src/fixture.rs, engine/tests/common/mod.rs. On main, KNOWN-LIMITATIONS.md, the walkthrough's Part L, docs/01.
- **By search only:** w-09 and w-17; docs/09 (headings); ADR-006, ADR-019, ADR-020 (status lines); QUICKSTART.md; `e2e/jobs.mjs`; `e2e/README.md`.
- **Not read:** the release branch; the mutation outputs and the vitest, tsc and verify logs, which I take from the worker's report; `capabilities/` itself, since the range does not touch it.

REPORT PATH: state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-build-gate-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged.**
