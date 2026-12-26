VERDICT: PASS WITH NOTES — a move after a Cancel during the first load at bb7f2c6e7, reviewer: own bounds check OK; nine lines of product code as the form yes; orders as the table 29 of 29; a request with no later move, a false complete sentence, or a lost move 0; sentences shown where untrue 0, changes section 2.5 does not list 0, strings changed 0; the fifteen corrections stand 15 of 15; tests on the base as named yes; mutations 7 of 7 as named; whole suite exit 0; R1 valid starts 2, as predicted 2; R2 valid starts 2, as predicted 2; windows that stayed 18 of 18; a walkthrough row owed yes; untrue clauses of the words 2; sights clear (9 waits for the note); blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/a-move-after-a-cancel-during-the-first-load-is-filled @ bb7f2c6e788e2e3c5b845b43b6862849559c9333, base 875eae48301cd4057a6c2ba728810f48991da146.

"Untrue clauses 2" are a comment in the range (D1) and the reopen condition as section 2.8 lists it (D2). The clauses of items 64 and 113 that section 2.8 already foresaw as untrue are apart, in check 9.

My files are in D:/wt-data/mc-bgate-1226/r.
| File | Bytes | sha256 |
|---|---|---|
| r-03-bounds.mjs | 10200 | f1f56246fca805b276b3b17840439249335009b77877a8db92f7a33f5f62c62b |
| r-05-applogs.mjs | 5260 | f59b6a8683c501567a3d782561eaeb1a5456c7f2cfea6e1756c25a8f30e1defd |
| r-07-mutate.sh | 1972 | 490b162ef4aae13bca7db34a3df38ad46a261f1014f098633f4f18e0f20b2e8c |
| r-09-runs.sh | 2185 | a48fed19ac062628c4ab408a7994ca1ff65abe3dccdbda60910377aae3b600b4 |
| r-13-runs.log | 37823 | cd9ab0db6f20ccd7b363f2f74c348527c9516401adc509f25f874c4287068140 |

## 1. Bounds
`node r-03-bounds.mjs`, run once, exit 0, last line `BOUNDS OK` (r-04-bounds.log).

| File | + | - | Sum | Ceiling | Code apart from comments |
|---|---|---|---|---|---|
| candidateArmSession.fitAfterMove.test.tsx | 177 | 3 | 180 | 240, stop 300 | tests |
| candidateArmSession.ts | 17 | 6 | 23 | 44 | 8 in, 1 out |
| residencyStatus.ts | 3 | 3 | 6 | 8 | 0 |

- **Code text:** the form's block of section 2.1 stands once at HEAD. BASE's code with the old line replaced by that block equals HEAD's code.
- **Tests:** 12 tests at BASE, none changed or gone; 9 new, each title whole in the form. No `skip`, `todo`, `fails` or `only` was added. The three removed test-file lines are lines of the rig.
- **Second commit:** the test file only, no line of code.
- **Forbidden files:** none (lockfile, workflow, Cargo, Rust, capabilities). `diff --check` is clean.
- **Strings:** the 88 literals of residencyStatus.ts are equal and in the same order. All 17 rendered cases (15 distinct sentences) are equal byte for byte. In the session only two event words changed in count: `"candidate-fill-progress"` 4 to 5, `"no-frame"` 0 to 1. Neither is shown.

## 2. The block and the facts
The block is as section 2.1. Facts 1 to 10 each hold at HEAD; fact 2's line is now the block.

**The guard is the right one.** `lastEmittedRelinquishedUntiled` is true only when the last stopped event said the look still runs, and the look's own end resets it. With the latch in its place (ND), a move after a failed look clears the stopped sentence, and N6 is red.

**Can the flag be true with no current look running?** In three cases, none harmful:
- After the session has ended or stopped. `onCameraChange` then answers `session-ended` or `stopped`, before `no-frame`.
- In an Apply's round trip, when the earlier look, whose handle was held at the press, ends. A move then clears both flags, and the new look's end plans.
- After a refused Apply whose recovery request fails too. A move then empties a sentence that would otherwise stand there stale.

## 3. Orders
All 29 rows hold, by symbol:
- **1, 2, 4, 5, 9, 13, 19 (reported), 20, 22, 23, 24, 28:** the new block clears both flags; the untiled sink's `onTerminal` then calls `handleViewportChange` with `shownViewportBbox`, once.
- **3:** term (viii) refuses at the look's end, and the wait's end plans.
- **6, 7, 8:** terms (iii) and (vii) refuse. In 8 `relinquishFill` also drops the wait.
- **10, 11, 12, 14:** `reissueUnrestricted` clears both flags and the wait.
- **15, 16:** the failure branches of `onTerminal` speak, because nothing is re-emitted.
- **17, 25, 27:** the look's end has reset the flag, so the move does nothing and the stopped sentence stays.
- **17a, 26:** a frame exists, so the move is planned.
- **18:** no frame, an empty line. **19 (right after a fit):** not reported. **21:** `session-ended`.

My own orders:
- **A press in the turn of the look's last batch:** the end re-emits "Filling stopped …"; nothing is asked for.
- **A move that ends exactly where the press was, twice:** `reportViewport` does not drop equal views. The first clears, the second does nothing more, one plan follows.
- **A press, a move, an Apply inside the wait:** the wait is dropped, and the new look's end plans.
- **A press during a Colour by with a grid, then a move:** the look is cancelled and the move plans; the new block is not reached.
- **Two presses around one move inside one wait:** the second press drops the wait; nothing is asked for.

**The answer: no such order, 0 of each kind.** A map still moving at the press reports later views; those count as later changes (section 2.6). The declared case of section 31 needs a direct call of the session (point 1 below).

## 4. The human's sentences, from the built code
| Sentence | No longer shown | Shown newly or sooner | True there, by |
|---|---|---|---|
| "Tile filling stopped …" | from the end of a later move's wait | nowhere | |
| "Filling stopped …" | at the look's end and after, where that wait was over | nowhere | |
| the empty line | nowhere | from that wait's end until rest, or a budget or failure sentence | `candidate-fill-progress` reduces to null; it claims nothing |
| "Showing all features in view …" | nowhere | at rest after the fill | `isFillComplete`, `settledState`: planned, nothing tracked, every covering tile whole |
| "… some areas were not loaded …" | nowhere | at rest, where the plan could not ask for all | the partial branch of `settledState` |
| "… part of this view failed to load …" | nowhere | order 16; a failed tile of the new plan | S1's block; `failedCoveringTerminals` |
| both forms of "The map couldn’t load data from this file. …" | nowhere | order 15, open or project | `candidate-first-look-failed` with no frame |
| the budget sentence, plain and with each of its two endings | nowhere | order 24, and at rest over the budget | the over-budget branch of `emitResidencyStatus`; the sticky refusal has gone |
| "… for this view. Pan or zoom to try again."; the budget line with a total; the ceiling line | no change | no change | |

**In so many words: no sentence is shown where it is untrue; no change is missing from section 2.5; no string changed by a byte.**

Two things for the advisor to know, neither counted:
- The budget sentence can also first come at a tile's batch during the new fill, before rest. The table's row on the empty line covers it.
- Outside the status bar, the Cancel button and the Jobs row now stay through the fill that follows. They are true there.

## 5. The fifteen corrections
Each stands in the committed form: R1, R3, R5, R18 to R23, A1 to A6. 15 of 15.

## 6. My runs
One hold (m-01-hold.txt), r-13-runs.log, exit 0. After each run: porcelain 0 lines, diff exit 0. I wrote the expected results into the script before the run.

| Run | Changed line | Red by name | As the form |
|---|---|---|---|
| base | whole session file at BASE | N1 N2 N4 N5 N8 (5 of 21) | yes |
| head | none | none (21 pass) | yes |
| NA | the inner `if` and its body out | N1 N2 N4 N5 N8 | yes |
| NB | terms (iii) and (vii) out | N3, H2 | yes |
| NC | the `candidate-fill-progress` line out | N1 N2 N4 N8 | yes |
| ND | `relinquishClearPending` in the condition | N6 | yes |
| NF | `if (relinquishClearPending) return;` in | N7; N1 N2 N4 N5 N8; P4 P8 H3 | yes |
| NE1 | `cancelViewportDebounce();` out of `reissueUnrestricted` | E2, first at "no plan while the look runs" | yes |
| NE2 | `debounced.cancel();` in its place | E2, first at "one plan from the look's end on" | yes |
| own 1 | `cancelViewportDebounce();` out of `relinquishFill` | P8 H1 H2 H4, at "no plan …" | a request after a press with no later move is caught, H2 with no frame |
| own 2 | `relinquishClearPending = false;` out of the new body | N1 N2 N4 | as I expected |

Every named test fails by an assertion that is no set-up line. Only P4, under NF, fails at a set-up line; the form does not name it.

## 7. The whole suite
- `npx vitest run`: 16:04:44Z to 16:06:44Z, exit 0, 156 files and 1,942 tests passed. No test under src/notices ran past its limit.
- `npx tsc --noEmit`: 16:06:44Z to 16:07:00Z, exit 0.

## 8. The runs in the app
`node r-05-applogs.mjs`, exit 0 (r-06-applogs.log). I derived validity again from the printed stamps.

| Start | Valid | Move to "Filling stopped" | Area requests | Result |
|---|---|---|---|---|
| R1 series 1, 12 starts (6 on each file) | void: no press; the button stood below the window | | | |
| R1 series 2, two starts | not counted: the canvas's size was never observed, though the driver printed VALID | 1649.9; 1836.6 | 0 | the same picture |
| R1 base-P-s03 | valid | 1637.8 | 0 | as predicted |
| R1 base-P-s04 | valid | 1813.6 | 0 | as predicted |
| R2 head-P-s01 | valid | none, no stopped sentence | 1, at +1910.6 | complete at +2076.9, as predicted |
| R2 head-P-s02 | valid | none, no stopped sentence | 1, at +2250.7 | complete at +2417.6, as predicted |

- **No stop:** no valid head start shows "Filling stopped …". The complete sentence comes after the area request and at the same stamp as the button's going, so not under a standing button.
- **Windows:** the window stayed in all 18 starts.
- **The driver:** sha256 w-05 8a01de32dcdaa6ee397208d321d5e26bf6eef63b324da984d1dfd5849aae12b3; w-14 880aa30476d8ffea3159fbd66d6c67deb8018966b4a14a6a5158db68826b096f; w-18 4cdd8b463264e0867726a8a61d398d08a72eda04d4e79fd1fffd21e2ac628acd. The driver it was made from is outside my folders. The worker's record gives it as 17af702f…fd28bd; I did not recompute that.
- **The driver's differences:** the press is tried again, a real wheel turns over the Inspector to reach the button, and a start with no observed size is void. The wheel over the Inspector sends nothing to the map.
- **Order:** the last R1 start began at 13:03:43Z; the product was committed at 13:16:21Z.

**The walkthrough.** On polygons-100k the first load ran 1.9 to 2.4 s after the press, and 2.8 to 3.1 s after the button came. H.parquet had no start with a press, so there is no figure for it. A hand needs about one second for the press and one for the move. That is tight, but it fits. No run shows a hand doing it. **By the ruling's word "can", a row is owed** (D3).

## The worker's three points
1. **The reopen condition.** The worker is right for the session called directly. In the app no button is drawn then, and the handler refuses: `handleCancelScan` returns unless the scan is in flight, and `syncScanLiveness` sets that in the turn in which the look's handle is set. Limit the condition to a Cancel pressed while a first look was running, and to a wait that ends before that look does. Words in check 9.
2. **Comments or section 2.2 item 4.** The code bears out the comments' narrower words: a move clears the stopped sentence only while its last form said that the load still runs. In order 17 it stays. Item 4 of the form says too much.
3. **R2 as a proof.** It proves that the view shown was asked for once and that its fill came to rest whole: the area asked for holds the view shown (I decoded the box in both starts), and `isFillComplete` needs every covering tile whole. It does not show that a feature not yet held arrived. N1 and N2 prove that, by row 3.

## 9. Clause tables
**(a) The note at ADR-028, section 2.8 item 1**

| Point | Judgement | By |
|---|---|---|
| the trigger | true | R1, N1 on the base |
| the move ends the Cancel; the view shown at the look's end is planned once | true, where the wait ends while the look runs | N1, N2; order 17 is the limit |
| the sentence can go before a plan; no completeness claimed | true | N4 |
| a Cancel with no later reported change, and one after such a change, hold | true | H2, N3 |
| what is left; class 1; no wire change; no performance claim; consequence 5 | true | section 2.6 |
| the reopen condition | too wide | point 1 above |

**The four passages are named rightly.** One more needs naming. The last dated note on main says (paraphrase) that which views are planned after a Cancel stays as the note of 2026-12-26 says. That pointer now leads to a narrowed note.

No other sentence of ADR-028 becomes untrue. That a fit coming after the Cancel starts no plan unless a later view was planned or waits stays true: the look's end plans, not the fit.

**The note as I would write it:**

> ## Appended note, 2026-12-26 (the advisor's ruling under the delegation of 2026-11-13): a move made after a Cancel, while the first look runs and no tile frame exists, ends that Cancel
>
> **Trigger.** A move made after a Cancel, while no tile frame existed, was not planned if its wait ended before the first look did: at that look's end the stopped sentence stood and nothing was asked for. The piece `a-move-made-after-a-cancel-before-the-first-load-has-ended-is-not-filled` is the answer. **What changes.** Where Cancel was pressed while a first look ran and no tile frame existed, a view that the map reports after it ends the Cancel when that view's wait is over, if the look still runs. The stopped sentence then goes. If that look ends clean and leaves a tile frame, and the map has a size, the view the map shows at that end is planned, once. If the look ends first, leaving a tile frame, the end of the wait plans the reported view, as before. The status line is empty from the end of that wait until the fill comes to rest or a sentence on the render budget or on a failed load comes. An empty line claims no completeness, and Amendment 2 (c) holds in that. **What does not.** A Cancel with no later change of the view that the map reports holds, and so does one pressed after such a change. A Cancel still does not stop a first look while no tile frame exists. The latch, the protection, the cover, the fit and the words of every sentence are unchanged; when some of them are shown changes. **What it narrows.** Amendment 2 (c), where it says that the variant on a running stream retires itself at that stream's own terminal: it can now go earlier, at the end of a later move's wait. The note of 2026-12-24 on a failed first look, where it says that after a Cancel such a failure is told only in the session log, which the note of 2026-12-25 already changed for the attention strip and Problems: after a Cancel and such a move, the status line tells it too. **What it supersedes.** In the note of 2026-12-23 on the automatic fit, the exception for a Cancel that came first: it now needs a Cancel after the last change of the view that the map reported. In the note of 2026-12-26 on a Cancel that drops the waiting view, the two sentences on a first look that still runs after the Cancel and on a move made while no tile frame exists; its clause on how long the stopped sentence stands gains this one more end. Where the note after that one points to it for which views are planned after a Cancel, it is read with this note. **What is left.** Where the look fails after rows, the view is not filled until the next move, as in an open with no Cancel, and the status line says that part of the view failed to load. Where the look ends clean with no geometry, or the map has no size, nothing is planned and the line stays empty. A map made larger right after an automatic fit reports no view, so it does not end the Cancel. A map still moving when Cancel is pressed reports further views, and these end it. Where the look had passed the render budget before the wait ends, the line does not say so until the look's next batch or its end. The count in the sentence on a running load is the count at the press. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** After the last Cancel pressed while a first look ran and no tile frame existed, the map, which has a size, reports a view whose wait ends before that look does, the look then ends clean and leaves a tile frame, and no plan asks for the view shown at that end: this reopens this as a defect.

**(b) Item 64.** The shown text is true and stays to the byte. In the source comment two clauses become untrue: that no plan runs until the next pan or zoom, and the bracket's last clause. In place of "a Cancel during the first look, after which …" up to "… and the Cancel's own status speaks":

> a Cancel during the first look with no pan or zoom after it, after which no plan runs until the next one, and the Cancel's own status speaks (a view that waits to be planned when Cancel is pressed is dropped with its wait; a pan or zoom made after the press, whose wait ends while that look still runs and no tile frame exists, ends the Cancel in handleViewportChange, and the look's clean end then plans the view shown, if it leaves a tile frame and the map has a size)

**(c) Item 113, the bullet.** Untrue after a move (orders 15 and 16). In its place:

> If you press Cancel during the first load after an open, and do not pan or zoom again before that load ends, the status bar says that filling stopped and that the rest of the view was not loaded, and not that the load failed. If you do pan or zoom after the press, and the map then rests for a moment before the load fails, the status bar says that the load failed, or that part of this view failed to load, as it does without a Cancel. If the load fails, the attention strip or Problems says so in both cases.

**Item 113, the source comment.** Two clauses need a change:
- After "if the map has loaded nothing since the open", add: ", with the same limit on a later pan or zoom".
- After "because the map has no areas to ask for yet", add: ", unless Cancel was pressed before it: that pan or zoom then ends the Cancel when its wait is over (handleViewportChange in candidateArmSession.ts), and the status bar tells a failure of that load".

**(d) Comments of section 2.2**

| Place | Does it say what the code does? |
|---|---|
| 1, `relinquishFill`'s doc | no: untrue in order 17 (D1) |
| 2, term (vii) | yes |
| 3, the two flags' docs | yes; the comment above `relinquishClearPending = true` is loose (D1) |
| 4, residencyStatus.ts, three places | yes |
| 5, the section 31 comment | yes; the case cannot be reached in the app |

**(e) Items and rows.** Items 7, 56, 68, 107 and 110: each true at HEAD. Rows L2, L3 and L4: each true; a move is now one way in which L4's sentence resolves.

**The search.** I ran `git grep -nIiE` at HEAD for relinquish, filling stopped, no-frame, frameless, next camera change, first data load and after a Cancel, outside forms, state and plan. I also read every sentence with "Cancel" in KNOWN-LIMITATIONS.md, docs and docs/adr, and the walkthrough rows that name it. Nothing else becomes untrue. RESIDENCY-DEBT-1B.md is a dated history.

## 10. What is left, and the larger map
Each point of section 2.6 is true at HEAD.

**For the larger map's form:** an enlargement that the map reports after a press with no grid ends the Cancel here and is planned at the first load's clean end, while one right after a fit is not reported and does nothing; so its ask must go through the session's one wait (`onViewportChanged`) and must not depend on `hasPlanned`, nor on a tile frame.

## 11. Claims and sights
**Claims:**
- C1: may be said (N1, N2, R2).
- C2: may be said (H2, own mutation 1).
- C3: may be said (N3).
- C4: may be said, with its exception.
- C5: may be said (N4).

**Sights:**
- 1 to 8: clear.
- 9: not to be judged yet; the note is not in the range.
- 10 to 12: clear.

## 12. The human's three rules
- **Opening a tool moves the map:** not touched. The change writes no camera; it only asks for the view already shown.
- **Scrolling changes a closed control:** not touched. No control and no scroll handler changed.
- **An operation names its records beside its button:** not touched. Cancel works on no records.

## 13. Posture
- Posture (a), docs/09: changes nothing.
- Posture (b), the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. One more plan goes over the same tickets.
- Posture (c), the page's calls, its commands and capabilities/: changes nothing.

## Findings
**Correctness, blocking:** none. **Evidence, blocking:** none. **Architecture:** none.

**Evidence, not blocking**
- **E1.** Section 5 allows at most six starts on each file. R1 made ten on polygons-100k: six void with no press, two not counted, two valid. The voids come from the driver and show nothing of the product, so the result stands. The closing amendment should state the count.

**Documentation, to fix before the merge.** None is the human's wording. The words of D1 and D4 can be applied with no re-gate.
- **D1.** candidateArmSession.ts, the doc of `relinquishFill`. "a move whose wait ends while no tile frame exists ends the Cancel" is untrue where the look has already ended with no frame (order 17, N6). Words: "a move whose wait ends while that look still runs and no tile frame exists ends the Cancel". Also, above `relinquishClearPending = true`, in place of `after a "still running" status`: `while the "still running" status is the last one sent`.
- **D2.** The reopen condition of section 2.8: use the words in check 9.
- **D3.** A walkthrough row is owed by a class 9 amendment. The form wanted it before the build gates, so it is late. A draft for Part L:
  - Step: "Ctrl+R, open `polygons-100k.parquet`. As soon as **Cancel** shows in the Filter section, click it, then at once wheel in one notch over the map. Then touch nothing until features stop appearing. The window is tight, and a miss is not a deviation."
  - Expected: "The status line says *Tile filling stopped …* and goes empty shortly after the wheel stops. When the first load ends, the view fills with no further act, and the line then speaks of the whole view. If the load had ended before the click or the wheel, record a miss."
- **D4.** The PR body gives "2 of 2 valid tries" before the change and not the others. Add: "Fourteen earlier tries before the change do not count: in twelve the script did not reach the button, and in two it did not observe the map's size."
- **D5.** The note should also name the pointer in the last note on main (check 9; it is in my text).

## To the advisor, in one place
1. The words of check 9: the note, item 64's comment, item 113's bullet and comment.
2. D3: whether the row joins, and its words.
3. E1: the count of starts.
4. The two remarks under check 4.

## Files read
- The form with Amendment 1; the rulings ADV-2026-12-24-67, ADV-2026-12-26-01 and ADV-2026-12-26-08; both form gates; the joined paper; the architect's reading.
- ADR-028, Amendment 2 and the notes from 2026-09-09 on; KNOWN-LIMITATIONS.md, the items named; MANUAL-WALKTHROUGH.md, the rows named; QUICKSTART.md, the lines around the status sentences.
- candidateArmSession.ts, residencyStatus.ts, tileViewportStreamManager.ts, App.tsx, FilterPanel.tsx, jobs.ts and WorkingCanvas.tsx, by symbol; the test file.
- The diff, the PR body draft, the worker's report, and the worker's logs and drivers.

**My departures:** one early grep began with `cd` outside a hold line. Four outputs were longer than the display; I cut and reran what I needed of three and did not rerun the fourth, a second print of R1's log; I opened no saved copy. The mutations ran from one script, each by one anchored edit that must match exactly once, in place of a separate `grep -c -F`. The bounds script runs the TypeScript package of the checkout; I read nothing there.

**Floor:** start exit 0, inside the hold exit 0, end exit 0 (16:07Z), both drives above. **Final porcelain:** 0 lines, `diff --exit-code HEAD` 0. Nothing of mine still runs.

REPORT PATH: state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-build-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. The custodian compared by command the hashes of its five named files, the count of red and green tests of each of its eleven runs of the one test file, and the whole suite's result in its log: each as the report says.**
