AFTER A CANCEL AND A MOVE, architect's read: the cause on main found; the release branch at b4ce48ea4 holds the fault yes; the note for ADR-028: sentences untrue of today's code 1, new words given yes; the Cancel piece and this repair change the same code yes; posture (a) changes nothing (b) changes nothing (c) changes nothing

By reading alone, at main 80ba2677 and the branch b4ce48ea49fb838d2a75999988086c60863b69d7. I ran nothing. "The run" is the tester's third-start report.

**A correction of my own.** My form gate of 2026-12-24 (order 11) said that a further move repairs this. The run contradicts that for a small move. By the code, only a move after which no stopped tile is in view repairs it.

## 1. The cause on main

Files under `frontends/shell/src`: `residency/candidateArmSession.ts` (session), `streaming/tileViewportStreamManager.ts` (manager), `canvas/WorkingCanvas.tsx` and `canvas/tileResidentSet.ts` (canvas), `residency/residencyStatus.ts` (words).

| # | Step and symbol | State it leaves | The run |
|---|---|---|---|
| 1 | Press: `handleCancelScan` (`App.tsx`) calls `relinquishFill`, which calls the manager's `relinquishOutstanding` | streams stopped, queue empty, over-budget flag untouched (false) | confirms: stopped sentence, button gone |
| 2 | `relinquishFill` calls `markTilePartial` for each stopped tile. The mark holds only where the tile had brought rows | a lasting "cut short" mark on those tiles | not seen directly. Supported: in the first pass no real tile had rows at the press, and the view filled whole |
| 3 | Move: `handleViewportChange` calls the manager's `onCameraChange` | three tiles asked for in row order, the rest queued; `candidate-fill-progress` removes the stopped sentence | confirms: three requests, about 120 queued |
| 4 | `applyTileViewportContext` asks `anyPartialInView` with `isTileCutShort`. One marked tile in view makes `fits` false, whatever the vertex count | `setOverBudget(true)` | flag not read; seen through the line |
| 5 | `emitResidencyStatus` sends the over-budget line. `fillActivity` says "stalled" only without headroom; here there is headroom | the line, without the paused sentence | confirms the text |
| 6 | `syncScanLiveness`: tiles are tracked | Cancel button and Jobs row stand | confirms |
| 7 | The three tiles end. The manager's `drainQueueIfRoom` returns at once under the flag. The session's `onTerminal` never works the flag out again, and it sends a status only when nothing is tracked | queue frozen, nothing in flight | confirms the outcome |
| 8 | Next small move: queued tiles are not new candidates (`tileState.has`), the drain refuses, the marked tile is still in view | nothing changes | confirms (6 px: no request) |

**The deadlock in one sentence.** Only a clean reload clears a tile's mark, that reload waits in the queue, and the queue is held because of the mark.

That the marked tile itself sat in the queue is inferred: the feature count did not change after the three requests. The run does not show which tiles they were.

**What lets the queue move.** Two things only:
- `setOverBudget(false)`, called from a plan that finds no marked tile in view and the budget kept;
- the manager's `clearAll`, which empties the queue and the flag for a new load.

**Acts that bring the view back. Each is a PREDICTION.**
- **Zoom in:** yes, if no stopped tile stays in view; otherwise no.
- **Zoom out:** no. The stopped tile stays in view. At most three newly uncovered tiles load; the rest join the frozen queue.
- **Move of half the view or more:** yes, if every stopped tile leaves the view; no while one stays. After a "yes", moving back asks for that tile again, and the fault can return.
- **Apply again, filter unchanged:** yes. `applyFilter` has no check for an unchanged filter, and `reissueUnrestricted` clears everything. The camera is fitted again, so the view itself can change.
- **File opened again:** yes, a new session.

For the run's driver:
- After a "yes" by zoom or move, the over-budget line can stay up until the fill settles. That is the node's older fault. The queue count shows the repair sooner than the text.
- PREDICTION: a second Cancel and then a move loads up to three further tiles each time, because `relinquishOutstanding` drops the queue but keeps the flag and the marks.

**A second shape, not seen by the run. PREDICTION.** If at most three tiles are missing after the Cancel and the move, nothing queues. All end clean and the marks go, but the flag stays. `settledState` then says "settled-partial", and the line adds, verbatim: "Filling has finished for this view — the render budget is full; pan or zoom to see other areas." The view is whole and within the budget. Any next move corrects it. That sentence is the human's (see 4).

## 2. The release branch

**Yes, by reading.** Each step has the same code on the branch.

| Step | On the branch | Difference and effect |
|---|---|---|
| 1 | inline `onCancel` in `App.tsx` calls `relinquishFill`; same `relinquishOutstanding` | no `handleCancelScan`; no effect |
| 2 | same loop over `cancelledInFlight`, same exemption of failed tiles, same `markTilePartial` | none |
| 3 | same `onCameraChange`, same limit of three streams, same skip of tracked tiles | none here |
| 4 | same latch on `isTileCutShort` | none |
| 5 | same `fillActivity`, same headroom share, same line | none |
| 6 | same `syncScanLiveness` | **no Jobs row for the scan**: only the Filter section's Cancel button stands, with no text beside it |
| 7 | same drain guard, same `onTerminal` | none |
| 8 | same | none |

One more difference: the branch lacks main's second plan after the flag clears (`plannedUnderFlag`). It does not matter to this fault. With headroom, the plan that ends it queues its new tiles, and `setOverBudget(false)` starts them. Without headroom it is the branch's item 97, already declared.

**What a user of the release sees.** They press Cancel while areas load, then move the map a little. The line says parts of the view are not drawn, to stay within the render budget. A few areas load at most. The rest stays empty and Cancel stays up, until they move or zoom far enough, apply or clear a filter, or open the file again. The second shape of answer 1 holds there too.

**Sentences of the branch's documents.**
- `frontends/shell/MANUAL-WALKTHROUGH.md`, row L3, a pan after a Cancel, verbatim: "Filling resumes for the newly exposed area — Cancel relieved the backlog without disabling tiling". **Untrue** where a stopped tile had brought rows and stays in view. Main carries the same row.
- `KNOWN-LIMITATIONS.md`, item 97, verbatim: "The next pan or zoom asks for the tiles of its view that the map does not hold, as any pan or zoom within the budget does." **Untrue** in this state: a few are asked for, the rest are not.
- `KNOWN-LIMITATIONS.md` item 7 and `QUICKSTART.md`, the status bar paragraph (paraphrase): within the budget the bar says all is shown, past it the over-budget line. In this state the over-budget line shows within the budget. **Untrue as a rule.**
- I found no sentence in those files that declares this fault.

By item 5 of the ruling, the yes means the same steps once on a build of the branch, when a twin's run has one at hand.

## 3. The note for ADR-028

A8's words, against the run and the code. The form's text differs from A8 in one phrase and not in meaning.

| Sentence (paraphrase) | Grade |
|---|---|
| Trigger: the note of 2026-12-23 left one case | true today |
| Trigger: the piece is the answer | true only once the Cancel piece is built |
| A Cancel drops the waiting view; a later fit starts no plan | once built |
| The stopped sentence stands until a later change is planned or a new look begins | once built |
| Amendment 2 (a) is read as "the plans of later changes and of new looks" are unaffected | **untrue** today, and still untrue after the Cancel piece alone: the run shows a later plan that is affected |
| What does not change | once built (a statement about the piece) |
| A move while no tile frame exists | true today |
| After a stopped tile with rows, the next plan can read as over the budget | true, but it leaves out that the rest is not loaded |
| A view already whole | true today |
| Consequences | once built; the rule on comparisons stands |
| Reopen | a rule. The run's R1 shows today's code meets it, so it holds only once built |

**The whole note again.** Changed: the reading of Amendment 2 (a), and the stopped tile under "What is left". The rest is A8's.

> **Trigger.** The note of 2026-12-23 on the automatic fit left one case: a Cancel pressed while a view waited to be planned did not stop that plan, and filling started again by itself. The piece `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` is the answer. **What changes.** A Cancel now also drops the view that waits to be planned, a move's or a fitted view's, and a fit that comes after the Cancel starts no plan unless a later move was planned or waits. The stopped sentence then stands until a later change of the view is planned or a new first look begins. Amendment 2 (a) says that future planning is unaffected. This note reads that as saying which views are planned: a later change of the view and a new look still are, and only the plan of a view reported before the Cancel is dropped. It does not say that such a later plan fills its view; one case where it does not stands below. **What does not.** What a Cancel stops otherwise, the first look of an open that it does not stop, the latch, the protection, the cover, the fit and the sentences are unchanged. **What is left.** A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does; a move made after that look has ended is. After a Cancel stopped a tile that had delivered rows, a later plan whose view covers that tile, before it has been loaded whole, sets the over-budget latch, because the latch counts a tile stopped before its end. Some of that plan's tiles are asked for; the others stay queued and are not asked for while the latch stands, and the status line gives the render budget as the reason, also where the view lies within it. This stood before this change, which does not repair it. The run in `state/consults/2026-12-24-a-cancel-just-after-a-move-run-r1-and-the-over-budget-line-after-a-cancel-third-start-tester-report.md` shows the outcome; the cause is read from the code; the node `over-budget-sentence-stays-up-through-a-fill` holds it. Where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A tile request after a Cancel, with no later change of the view and no new look before it, reopens this as a defect.

**What changes once the repair is in:**
- from "After a Cancel stopped a tile that had delivered rows" to "holds it";
- the clause "one case where it does not stands below".

The repair's own dated note supersedes these; this note is not edited. If the repair changes what the latch counts, that note also supersedes the latch paragraph of the note of 2026-12-22.

## 4. For the form that follows

**Reopen conditions.**
- Amendment 2, first (paraphrase: a Cancel click leaves filling running with the status unchanged): not met. The Cancel stops and the status changes.
- Amendment 2, second (a completeness claim over a partial view): not met.
- Amendment 2, third (a contradicting felt verdict): no evidence.
- **Amendment 3, first**, verbatim: "Evidence of a stuck-partial state that a real pan or zoom cannot exit reopens this as a defect." The nearest. A real small pan did not exit it; by reading, a large enough one does. Met if one real pan is enough, not met if no pan at all may work. The run of item 4 gives the facts; the reading is the advisor's.
- The two notes of 2026-12-22 (the over-budget line raised by a lost row alone, or by a failure alone): not met. They declare today's latch rule, so a repair that changes it needs a note.

**Same code: yes, one file and one function in common.**
- The Cancel piece adds the first statement of `relinquishFill`. The fault begins in that function's `markTilePartial` loop.
- The other links are `handleViewportChange`, the session's `onTerminal`, `anyPartialInView` with `isTileCutShort`, and `drainQueueIfRoom`.
- A repair placed only in the canvas or the manager would share no line with the Cancel piece, but would still rest on what `relinquishFill` leaves. I see no reason to move the start in the ruling's item 3.

**Would a repair change when a human's sentence is shown? Yes, by reading.**
- The human's "render budget is full" sentence would no longer appear in the second shape of answer 1.
- The over-budget line would no longer appear after a Cancel and a move in a view within the budget. The line is empty until the fill settles, then the complete sentence shows. Both are the advisor's words, approved by the human.
- The stopped sentences: no change of time found.
- So item 7 applies: it comes to the advisor before the form is committed.

**Tests on main that state today's behaviour as right.** None states the whole fault (rows, Cancel, move, over-budget line). Four state a link:
- `candidateArmSession.test.ts`, "marks every relinquish-cancelled tile durably partial …": red if the repair drops the mark.
- `tileViewportStreamManager.test.ts`, "never mints a queued tile while overBudget is set …": red if the drain rule changes.
- the same file, "never touches overBudget …": red if the Cancel clears the flag in the manager.
- `WorkingCanvas.test.ts`, "past the bound, a resident partial tile …": red if `anyPartialInView` stops counting marked tiles.

Beside them, `candidateArmSession.failedTile.test.tsx` F12 already holds the opposite for a tile whose stream had failed: a Cancel does not lead to the over-budget line.

**One more fact.** The doc of `fillActivity` assumes that a queue is frozen only without headroom. This queue is frozen with headroom.

## 5. Title

After a Cancel and a move the view stays unfilled and the render-budget line is wrong; that line, and the failed-part line, can outlast their cause

(146 characters, counted by hand. It keeps the node's older two faults.)

## 6. Posture

Posture (a) docs/09: changes nothing
Posture (b) the data plane's admission of a consumer, ADR-019 and ADR-020: changes nothing
Posture (c) the page's calls, its commands and `capabilities/`: changes nothing

## For the advisor

1. The note in the words of answer 3, to fence.
2. Whether Amendment 3's first reopen condition is met by one small pan, or waits for the run of item 4.
3. A repair changes when one of the human's sentences is shown (answer 4).
4. The branch holds the fault by reading: the one run of item 5 is due. Three places in its documents are untrue in this state; what the release says is the human's.
5. Walkthrough row L3 on main is untrue in this state too. The ruling's item 8 speaks only of KNOWN-LIMITATIONS.
6. Two cases that could join the run of item 4: the second shape (at most three tiles missing), and a second Cancel followed by a move.

## Files read

- **Main, code, whole:** `candidateArmSession.ts`, `residencyStatus.ts`, `tileViewportStreamManager.ts`, `tileResidentSet.ts`.
- **Main, code, in part or by search:** `WorkingCanvas.tsx`, `App.tsx`, `FilterPanel.tsx`, `jobs/jobs.ts`; the session, manager and canvas tests; the end-to-end scripts.
- **Main, records:** ADR-028; the form of the Cancel piece with Amendment 1; my form gate; ADV-2026-12-24-67; the tester's report; the plan's node (title only); walkthrough row L3.
- **Branch, in part:** the same code files; `KNOWN-LIMITATIONS.md` items 7, 64, 97, 98 and a search for Cancel and the render budget; `QUICKSTART.md`, the status bar paragraph; the walkthrough, rows L1 to L7.
- The ruling ADV-2026-12-25-01, whole.

**Not read:** the run's logs and pictures; the node's `why` text (the tool left the long line out); the long lines of the branch's `KNOWN-LIMITATIONS.md` that the search left out; ADR-010 rule 7.

REPORT PATH: state/consults/2026-12-25-after-a-cancel-and-a-move-the-release-branch-and-the-note-for-adr-028-architect-read.md

No call was refused.

---

*Filed by the custodian as it arrived, (16419 bytes, sha256 57d6a4f2846aa0a7c6220874f4253c141870851f14c5f43d7c9a08c4f54ab35b). The two readings that ADV-2026-12-25-01 items 5 and 6 order. Its predictions of what brings the view back are not run yet; the tester's run of item 4 answers them and is not told of them.*
