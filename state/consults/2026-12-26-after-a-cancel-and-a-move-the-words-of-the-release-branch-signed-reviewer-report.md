SIGNED: after a Cancel and a move, the words of release/v0.2, reviewer: clauses signed 36 of 39; not signed 5, 7, 14; clause 3 signed; the remedy signed; cases left out 10; further untrue sentences 1; posture changes nothing yes

release/v0.2 @ 18036c1ea63847358e701efe11908581c5249877, clean when read. Records: main @ a1e45eb17. I ran nothing of the app; "run" below is a tester's.

Verdict: the three clauses not signed are Correctness findings on words only (a limit or an effect stated wider than the code). No code changes. None of them is the human's wording. My words are in point 8; by the wording-blocks rule they need no re-gate.

## 1. The clauses

"S6a" = step-6a-driver.log, "S7" = the later log, t-07-driver.log. Both are runs ON THE BRANCH. CAS = candidateArmSession.ts, TVM = tileViewportStreamManager.ts. A star marks a proof of another kind than the draft's table.

| # | Verdict | My proof | Kind |
|---|---|---|---|
| 1 | true | S6a and S7: 6 starts at rest with 0 in flight, 120 to 122 queued | branch run |
| 2 | true | the same 6 starts, the line as printed | branch run |
| 3 | true | point 2 | branch run; the cause is by reading |
| 4 | true | CAS test "cancels every in-flight and queued tile, but never sets stopped, never resets the frame, and never clears residency wholesale" | reading, test |
| 5 | **untrue as worded** | the first load of a file just opened goes on: `relinquishFill` stops the untiled look only once a grid frame exists | reading, test |
| 6 | true | `markTilePartial` does nothing for a tile without rows; CAS test "marks every relinquish-cancelled tile durably partial …". "some" also covers an area that had brought all its rows but not ended | reading, test |
| 7 | **untrue as worded** | three is the bound of one plan, not of one move. A drag with a rest of 120 ms or more, or several wheel notches, is several plans, each with up to three new requests | reading; the zoom out in S6a asked for 3 more |
| 8 | true | queued 122, 122, 122, 120, 121 (S6a), 121 (S7); TVM test "never mints a queued tile while overBudget is set …" | branch run |
| 9 | true | `handleViewportChange` is the one plan for drag and zoom | reading |
| 10 | true | equals the printed line; stands once in item 98 (script) | branch run |
| 11 | true | the paused suffix needs a queue and no headroom; the finished suffix needs nothing waiting | reading |
| 12 | true | as 3 | branch run |
| 13 | true | control-s01: Cancel stands, 0 in flight, 90 s | branch run |
| 14 | **untrue in one ordinary case** | with at most three areas missing, all are asked for, and waiting does fill the view | reading |
| 15 | true | B2, 2 of 2: the line stays, 495 and 496 queued | branch run |
| 16 | true | main's B3, 2 of 2; the same plan code on the branch | main run, reading |
| 17 | true | B1, 2 of 2: complete sentence, 19426 and 19171 features | branch run |
| 18 | true | `anyPartialInView` over the new view's membership | reading |
| 19 | true | B1 reversed, 2 of 2: line back, 71 queued | branch run |
| 20 | true | S7 B4-s01: 141 requests, 25600 rows, complete sentence, queue 0 | **branch run*** |
| 21 | true | `predicateTextToFilter` gives null for an empty box. A box holding only spaces is not empty and goes to the kernel | reading |
| 22 | true | S7: line gone at about 51 ms, queue to 0, then a new load; `reissueUnrestricted` | **branch run*** |
| 23 | true | S7: the view centre after Apply differs from the dragged one; `resetFitForNewGeneration` | **branch run*** |
| 24 | true | the same change of centre | **branch run*** |
| 25 | true | S6a at rest before Apply: 400000 features, the same line with the paused suffix | **branch run for the line*;** "after that too" is reading |
| 26 | true as changed: 6 of 10 | point 3 | branch run |
| 27 | true as changed: the other four | point 3 | branch run |
| 28 | true | the driver waits for its condition, then presses | branch run |
| 29 | true | no run by hand in what I read | reading |
| 30, 31 | true | as 1, 2; the act was a drag | branch run |
| 32 | true | L3 stands in the logs twice, both 2026-09-06 (one void, one pass); the block of 2026-12-06 holds L1, L2, L5 | reading |
| 33 | true | 6 drags, and B2 for a zoom | branch run |
| 34, 35 | true | as 2, 3 | branch run |
| 36, 37 | true | as 2, 3 | branch run |
| 38 | true | the flag is set with the count far under the budget; no rule wants that | reading |
| 39 | true | clauses 20 to 24 | **branch run*** |

## 2. Clause 3: signed

It is shown that the budget is not the reason in those runs. What else could have kept the line up:

- **A budget really full.** Ruled out twice. (a) `fillActivity` adds "Filling is paused until the next pan or zoom." when tiles wait, the flag is set and what is held is nine tenths of the budget or more. In all 6 starts about 120 tiles waited and the line had no such sentence, so less than nine tenths was held. The same app showed that sentence just before, at 400000 features. (b) The same window went on to hold 19426 and 19171 (B1) and 25600 (B4-s01) with the complete sentence, against 10235 to 10737 when the line stood.
- **A tile cut to fit the budget.** It needs the count to pass the budget; ruled out by the same.
- **A flag or mark left from the unfiltered load before.** Ruled out: Apply clears tiles, marks, queue and flag, and 4 starts with the same history filled.
- **The cut first look.** Its key is not counted; CAS test 3 on "a truncated (partial) first look in view".
- **A line merely stale.** Ruled out: about 120 areas really waited and none was asked for in 90 s.
- **A failed or refused area.** It is recorded apart (`tilesEndedShort`) and has another sentence.

What remains is the mark of the stopped area. That it is the cause is by reading; no log prints the flag or the mark. The clause says only that the budget is not the reason, and that is shown. In a view that is also really near the budget it would be a part of the reason; "can" in the title and "need not" in clause 12 leave room for that.

## 3. The remedy: signed

**Is it what a user has to do, and all of it?** Yes with no filter or with the filter in the box. One valid start on the branch, filter in the box. With an empty box it is by reading.

**Cards.** An Apply replaces every card by one that holds the box's text (`filter.apply` in viewTransitions.ts; item 45 says it). The words cover this only for a user who already knows it: a user with cards who presses Apply with one condition in the box loses the others. I sign the clause, and I recommend this addition after "an empty box applies no filter": "Apply replaces the filter cards with one card for that filter (item 45)." It is true by the code, and also with an empty box if "with one card" is read with "that filter".

**The count,** by a script over both logs: 18 starts; 8 never reached a Cancel; 10 had a Cancel and a drag. State reached 6: control-s01, B1-s01, B1-s02, B2-s01, B2-s03, and B4-s01 of the later log. Filled 4: B2-s02, and B4-s02, -s03, -s04 of the later log. I sign: "in 6 of 10 tries of a script that pressed Cancel while the map loaded and then dragged it, with one test file and one filter; in the other four the view filled."

**The three void starts: had the stopped area brought features?** The log does not print it. It prints tiles with rows and a polled count at the press, not which stream was stopped or which tile had ended.

| Start | In flight | Queued | Tiles with rows |
|---|---|---|---|
| B4-s02 | 2 | 120 | 4:4, 4:5, 4:6 |
| B4-s03 | 0 | 118 | 4:5, 4:4 |
| B4-s04 | 1 | 119 | 4:4, 4:5 |

B4-s04 prints the same figures as the valid B4-s01, so the print does not tell the outcomes apart. By reading only: the view filled, so no stopped area with rows was in view at the plan. That agrees with the item's condition and does not test it.

**Sentences that tell a user what to do, and a run on the branch behind each:** press Apply with the filter in its box, yes, 1 of 1; empty box, no, reading; zoom in ("can"), yes, 2 of 2; move back after the fit, no act of its own, only the changed centre; QUICKSTART's reference, as Apply.

## 4. What the words leave out

Another result than the item says:
1. **The first load of a file just opened,** Cancel at once: that load goes on, the line says that Cancel does not stop it, and the next move fills normally. With no filter but with areas already loading, the fault does arise and Apply with an empty box is the remedy (reading). Clause 5 is corrected for this.
2. **At most three areas missing after the move** (a view zoomed in far, or a late Cancel): they load, Cancel goes away, and the line adds "Filling has finished for this view — the render budget is full; pan or zoom to see other areas." The view is whole; the next pan or zoom puts the line right. Clause 14 is corrected; clause 11 already covers the added sentence.
3. **Filter cards:** point 3.
4. **A larger map with no pan or zoom** (a region closed, the window enlarged) after a Cancel and a move is a plan too: up to three areas more, the rest waits.

Not said, and not against the item:
5. **Clear** loads from the start as Apply does, without filter and cards.
6. **Colour by** loads again only on a new column and only while the status bar says attributes were not held (item 56). Otherwise the state stands.
7. **A card switched, added or removed, or a command-bar condition,** loads from the start.
8. **Cancel pressed again, then a move:** does not help (main's B6, 2 of 2).
9. **An Apply that is refused:** the earlier filter's view is asked for again.

Timing only, for the source comment, not a finding:
10. **Cancel within 120 ms after a move,** or in the wait after an automatic fit: the waiting plan is not dropped, so the state can arise with no move after the Cancel (`cancelViewportDebounce` is not called by `relinquishFill`).

## 5. The pointers

All old texts were compared by script with the branch: each stands exactly once, as quoted.

- **L3:** signed. The verdicts are untouched.
- **Item 97:** signed where it is put.
- **Item 7:** signed, as a paragraph of its own; the human's text is untouched.
- **QUICKSTART:** signed.
- **Item 68:** its sentence stands as ADV-2026-12-26-06 quotes it. It does mislead: a user in this state sees the budget named and takes the exception "unless the render budget is full" to be met. The pointer is wanted and true directly after it. **Its place:** the next sentence begins "So zooming in on the unfilled part", and "So" would then hang on the pointer. I recommend the pointer after that next sentence, which is untrue in this state in the same way. This is the advisor's to say.

## 6. My own search

By patterns on asking, loading, filling, the budget and Cancel over the four files, not each file read whole.

- **Untrue, 1: item 39,** "the shell asks for the part of the map that lies outside the area it last asked for, with no pan or zoom." After a Cancel and a move it asks for a few areas of it only (reading). Words, as a sentence before "The number is kept": "After a Cancel and a pan or a zoom, it can ask for only a few areas of that part (item 115)."
- **Narrow, no pointer needed:** items 98, 102 and 107 say that a pan or a zoom asks again, each inside its own case; item 56's one retry is not made while the flag stands.
- **Another case, not this fault:** item 67 says that after the first load the map asks for tiles; not after a Cancel in the first load of a file just opened.
- README: none. QUICKSTART: none beyond the paragraph. Walkthrough: none beyond L3.

## 7. The source comment

Every symbol exists in the file named and does what is said, with two inexact sentences (Documentation, fix before the merge):
- "The mark goes only when that tile is loaded again to a clean end": it also goes when the tile is let go or everything is cleared, which is how Apply works. Words: "While the tile stays on the map, the mark goes only when it is loaded again to a clean end; Apply and Clear remove every tile and mark."
- "that load waits in the same queue": add "unless it is among the first three asked for".

Add cases 4 and 10 of point 4, and the bound of three per plan.

Paths: the draft, both records of 2026-12-25 and the fourth twin's app report exist on main. The report of Apply again on the branch is **not in the main tree I was given**; it must be on main before the comment names it.

**Read again after the fifth twin:** 3, 10, 11, 12, 14, 17, 20, 35, 37. I add 26 and 27, which rest on the complete sentence as well.

## 8. Least change for each clause not signed

- **5:** "what is drawn stays and those areas stop loading." *Checked:* drawn tiles are not cleared; every tile in flight is cancelled and the queue emptied. It says nothing of a first load.
- **7:** "the map asks for only a few areas of the new view and leaves any others waiting." *Checked:* up to three a plan; the rest queue; none is left when at most three are missing.
- **14:** "Waiting does not load the areas left waiting." *Checked:* `drainQueueIfRoom` returns while the flag stands, and only a plan or a new load clears it; control, 90 s, 0 requests.

The sentences whole: "If you press **Cancel** in the Filter section while areas of the map are loading, what is drawn stays and those areas stop loading. If an area stopped that way had already brought some of its features, and you then pan or zoom with that area still in view, the map asks for only a few areas of the new view and leaves any others waiting."

## 9. Posture

- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page may call, capabilities/: changes nothing.

## Departures

- One early command began with a change of directory to the root, against the rule; it changed nothing.
- A listing of the later run's folder showed names of files of a kind that is off limits; none was opened.
- Some outputs were longer than the tool shows; I cut and reran, and opened no saved copy.
- Four small read-only scripts were made in my folder (s1 to s4); none gave a FAIL. One command that also ran s4 ended with code 1: its last step, a compare of two copies of the fourth twin's app report, found that main's copy is longer than the working copy, which ends after byte 17097.

REPORT PATH: state/consults/2026-12-26-after-a-cancel-and-a-move-the-words-of-the-release-branch-signed-reviewer-report.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. The reviewer read the report of Apply again and ADV-2026-12-26-06 from copies, byte for byte, of the files that ledger 1226d puts on main. The "working copy" of the last departure is the custodian's copy of the app report without its filing note.**
