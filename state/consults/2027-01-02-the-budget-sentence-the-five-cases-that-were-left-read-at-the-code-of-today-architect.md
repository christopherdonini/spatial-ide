main @ a958284c9

# The budget sentence: which of the five cases still stand, read at today's code (architect)

**Verdict of the read**

| Case | Today | Grade |
|---|---|---|
| 1, the fill after a plan made with the latch up | the recorded form no longer happens; a remainder is left and it is the tail of case 4 | closed; the remainder goes with 4 |
| 2, the failed-part line outlasts its cause | no longer happens | closed |
| 3, trimmed once, a later stream fails | happens in a narrower form | S3 |
| 4, case C | still happens | S3 |
| 5, the fifth moment | still happens; same lines as case 4 | S3, same piece |

- Everything here is by reading. I ran nothing.
- No change to the human's words is proposed.
- "Session" = `frontends/shell/src/residency/candidateArmSession.ts`; "canvas" = `frontends/shell/src/canvas/WorkingCanvas.tsx`; "the flag" = the manager's over-budget latch.

**Which words can be stale**
- While a look still runs, the view cannot read settled (session:820-832). So in cases 4 and 5 the ending "the render budget is full" cannot be what stands.
- What stands there is the first part, "Showing N features — parts of this view are not drawn, to stay within the render budget…", perhaps with "Filling is paused until the next pan or zoom."
- Only case 3 reaches the ending "the render budget is full".

---

## Case 1. The sentence stays up through a fill after a plan made while the latch was set

**1. Origin.** ADV-2026-12-06-13 item 5, with SR-A3 named in the node's record. It is case A of the E-1 fix form, §2.3. Sequence:
1. A cut batch raises the flag and the sentence shows.
2. The user moves. The plan runs with the flag up.
3. The new view fits, so the flag goes down and tiles are fetched.
4. Nothing withdraws the sentence, and it stands until the fill rests.

**2. Today: the recorded form no longer happens.**
- The plan notes that the flag was up (session:1892).
- If the view fits, it plans once more (2041-2055). With tiles tracked it sends the clearing event (2057-2060).
- Ended by E-1's fix, PR 435, merge 631693f7.
- Two tests hold it:
  - `candidateArmSession.test.ts:4310`, assertion at 4335-4338, with mutation M3 recorded at 4308-4309.
  - SR-A3, `candidateArmSession.refusal.test.ts:263`, assertion at 270.

**A remainder is left.**
- If case 4 or 5 has left the sentence up with the flag already down, the next move's plan did not run under the flag. Block 2057 is then skipped and the emission at 2069 is silent.
- The sentence stands through that whole fill too, even after the look ends, because the owed send waits for tracked tiles to reach zero (1757, 1761).

**The other reading.** If the plan ran with the flag up and the view does not fit, the sentence stays and is normally true. Case 3 gives the exception.

**3. What the user sees (remainder).** The budget line over a view that is filling and is within budget, until that fill comes to rest or the flag goes up again.

**4. KNOWN-LIMITATIONS.** No item says it. See case 4.

**5. Settling step.** Covered by the last step of case 4's test.

---

## Case 2. The line on a failed part outlasts its cause

**1. Origin.** ADV-2026-12-22-31 item 6, then ADV-2026-12-22-33 item 1. First read in `state/consults/gates/2026-12-22-leads-b-and-c-redraft-narrow-read-reviewer.md`, the line beginning "Outside the changed places". Sequence:
1. A tile's stream fails and the view settles on "part of this view failed to load".
2. The user moves and the tile is asked for again.
3. The sentence stays up through the new fill, and "Filling has finished" is untrue meanwhile.

**2. Today: no longer happens.**
- The failure sentence is recorded as standing (session:913).
- The next plan clears the failures (1926). The failed tile is not whole, so it is asked for again.
- The emission at 2069 then withdraws the sentence (970-974), also when only a look is running.
- The failure sentence of a first look goes at 1943-1946.
- A failed request for the unplaced rows is asked again by each plan that leaves the view at rest, and its sentence goes the same way.
- Ended by lead A's piece: form `A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md`.
- Tests in `candidateArmSession.failedTile.test.tsx`:
  - F1 (356) and F2 (359), with mutation M13 (352) making the sentence stay.
  - F3 (362), through three repeats.
  - F13 (517), for a first look.

**Not part of the case.** The sentence still stands during the gesture and the 120 ms wait before the plan.

**Second reading: the strip and Problems report.**
- It does outlast a later load that works. It is raised at `App.tsx:2046-2050` and cleared at the next `query-issued` (2042-2043).
- That is declared behaviour: item 113 says the report stays "also when a later load has worked".

**3. What the user sees.** Nothing stale on the status line once the plan has run.

**4. KNOWN-LIMITATIONS.** Item 107 says the sentence "is not shown while the area loads, and it comes back when the same row stops it again". True of today's code. Nothing is owed.

**5. Settling step.** None needed.

---

## Case 3. A tile that was trimmed once and whose later stream fails

**1. Origin.** Lead A's form draft, its points for the advisor, point 5. Left as today by ADV-2026-12-22-20 item 2, and kept on the node by ADV-2026-12-22-33 item 5. Also in the architect's gate `state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-form-gate-architect.md`, table row "T itself trimmed earlier, a later stream fails". Sequence as recorded:
1. Tile T is cut at the budget and keeps its cut mark.
2. T is asked for again and its stream fails.
3. The next plan sees the mark and raises the flag, whatever room there is.
4. The line names the budget, though the last cause was the failure.

**2. Today: happens in a narrower form.**
- *Where the view has room it is gone.* A cut tile counts only while the protected tiles hold at least `HEADROOM_REFETCH_FRACTION` of the budget (canvas:2005-2017).
  - Test F7, `candidateArmSession.failedTile.test.tsx:420`, holds it. Its mutation CA1 (419) brings the old line back.
  - The piece is the cut-area one, whose form is named at the head of `candidateArmSession.cutArea.test.tsx`.
- *Where the protected tiles are at or over that fraction it is left.* T's mark survives the failure, since only a clean, untrimmed end clears it (session:1151-1152). Walked through:
  1. T fails. With the flag down the line is right: "part of this view failed to load" (906-914).
  2. The user moves and the view nearly fills the budget. The plan runs first with the flag down and asks for T (1896). Then `fits` is false and the flag goes up (2018, 2033). The budget sentence shows while T streams.
  3. If T fails again, the failure is folded into the budget sentence with its ending "the render budget is full" (871-880).
  4. At the next move the plan runs under the flag. By the comment at 2034 it skips every new tile while there is no headroom, and `fits` is still false, so there is no second plan. T is not asked for again.

**Found on the same walk: a worse ending, and it needs no failure.**
- If in step 3 T ends clean instead, its mark clears but nothing takes the flag down. The session lowers it only at a plan or a reissue (2033, 2151).
- While the flag is up the fill never reads complete (781), so the line comes to rest on "the render budget is full" over a view whose areas are all loaded.
- The next pan or zoom puts it right.
- By reading, the same happens with no failure at all: a move from a view within budget back onto a tile cut earlier, where the protected tiles are over the fraction and T's remaining rows still fit.
- I found no test of either. T6 (`candidateArmSession.cutArea.test.tsx:415`) covers only the return with room.

**3. What the user sees.** The line gives the render budget as the reason when the last cause was a failed load, or when nothing is missing. In the first case it stands until a plan whose protected tiles hold less than the fraction, or that leaves T, or a reissue. In the second it stands until the next plan.

One doubt: in the failure form the sentence is arguably part true, because T was first cut for the budget and the view nearly fills it. In the clean-end form I see no reading in which it is true.

**4. KNOWN-LIMITATIONS.**
- Not written. Item 107 limits its own sentence to a view "within the render budget", so it is not untrue, but it does not say what shows otherwise.
- Item 7 presents the budget line as what a view past the budget reads. The clean-end form is an exception to that.
- If not repaired soon, a sentence is owed. It must say:
  - after an area was cut at the render budget, in a view that nearly fills the budget, the line can go on naming the budget when the area's later load failed, or when it has since loaded whole;
  - the strip or Problems gives the failure, once for each code;
  - a zoom in helps, or, where all is loaded, any pan or zoom.

**5. Settling step.** One page test on the cut-area harness:
- Cut T, zoom in, fail T part way, then show a view whose protected tiles pass the fraction. Read the line and the number of asks for T.
- Repeat with T ending clean. Expect the complete sentence with no further move.

---

## Case 4. Case C: nothing is tracked while the first look of a reissue still streams

**1. Origin.** E-1 fix form §2.3, case C. Kept by ADV-2026-12-16-31 item 2. Seen again in `state/consults/gates/2026-12-22-covering-piece-p-b-the-one-joined-list-narrow-read-reviewer.md`, point 4. Sequence:
1. An Apply, and its look starts streaming.
2. The user pans, and the tiles of that view A complete.
3. A batch is cut over the budget, so the flag goes up and the sentence shows.
4. The user moves back over A while the look still streams.
5. The flag goes down and there is nothing to fetch. Nothing is sent.

**2. Today: still happens.**
- At step 5 the plan ran under the flag and the view fits, but no tile is tracked and the unplaced-rows request cannot run while a look does (session:1757).
- So the other branch is taken: it only notes that a send is owed (2062).
- The emission at 2069 is silent. The view is not settled while the look runs (826), and the budget sentence was never recorded as standing (879).
- *Slightly wider than recorded:* line 2062 also counts a look whose ticket is still being made. That part is timing inside one request round trip.
- *Narrower at step 3 since row 34's choice 1:* a cut of the look outside the known shown view no longer raises the flag (1314). The flag now needs one of:
  - a tile's own cut;
  - a look's cut that meets the shown view;
  - a look's cut while the shown place is not known.
- The owed send does not shorten the case. It goes out only once tiles, look and wait are all at rest (1756-1761).
- I found no test that pins this state. "Case C" in `candidateArmSession.refusal.test.ts:322` is another case with the same letter.

**3. What the user sees.** After a filter change or a like reload, the line says parts of this view are not drawn because of the render budget, while every area in view is loaded. The stale line ends at the first of these:
- the look ends with no tile tracked;
- a later fill comes to rest;
- a later plan runs under a flag raised again and either clears the sentence or makes it true;
- a Cancel, or another reissue.

**4. KNOWN-LIMITATIONS.**
- No shown sentence says it. Item 7 gives the budget line as the reading past the budget, which is untrue for this stretch.
- Only a source comment touches it (line 210, "Not covered: …"). It speaks of the tile being asked for again. Since E-1's fix that is true only of the remainder of case 1, so that comment is due a correction.
- If the repair is not soon, a sentence is owed. It must say:
  - after a change that loads the map anew, while that first load still runs, the line can go on saying that parts of the view are not drawn for the render budget, although every area in view is loaded;
  - it goes when that load and any filling have ended.

**5. Settling step.** One page test: real session, real canvas, the look's stream held open.
- Reissue; fill view A; cut in view B; move back to A. Expect the line empty.
- Then move to ground with tiles to fetch, and expect it still empty. This covers case 1's remainder.

---

## Case 5. The fifth moment of row 34's choice 1

**1. Origin.** ADV-2026-12-23-36 items 1 and 2. Amendment 4 of `C-3-ROW-34-CHOICE-1-THE-FIRST-LOOK-JUDGES-PLACE-PREREGISTRATION.md`, "Moment (v) of §2.5". Sequence:
1. The flag is up while a look runs.
2. A plan takes the flag down and finds no tile to fetch. The sentence stays.
3. Before choice 1, a later cut of the look outside the view raised the flag again, and the next plan with tiles cleared the sentence.
4. Now that cut raises nothing, so the sentence stands longer.

**2. Today: still happens.** It is the same state and the same lines as case 4 (session:2057-2064, 2069). Line 1314 is what makes it last longer. It is not a separate fault; it is a longer end of case 4.

**Two readings of "the first look".**
- *A reissue's look:* that is case 4.
- *The first look after an open:* I read no path. No tile frame exists until that look ends, so no plan can run before then (1901-1914).

**3. What the user sees.** As case 4, until the look has ended and the fill is at rest, or until a later plan under a raised flag with tiles to fetch.

**4. KNOWN-LIMITATIONS.** As case 4. One sentence would serve both.

**5. Settling step.** Case 4's test, with one more look batch cut outside the view after the move back.

---

## One cause, one piece

- **Cases 4, 5 and the remainder of 1 are one cause.** The budget sentence is not recorded as standing, and its withdrawal is tied to tracked tiles or the unplaced-rows request at the one plan that lowers the flag.
  - They can be one small piece, in the block at session:2057-2064.
  - The direction to test first: withdraw the sentence at that plan whether or not anything is left to fetch. An empty line while a look runs is what the session already treats as honest (975).
  - It changes when a sentence of the human's shows, so the form should list the moments, as E-1's did.
- **Case 3 is its own piece.** The latch reads a cut mark that outlives the cut, and nothing lowers the flag when the last cut tile ends clean. The failed and the clean ending belong together there.
- **Not in either.** A tile's own cut outside the view raising the sentence is row 34's choice 2, on another node.

## The two comments

**`candidateArmSession.ts:2038-2040`**
- The gap it names is real, but the comment is incomplete.
- The clearing event is also sent when the unplaced-rows request runs, not only when tiles are tracked.
- The gap also covers a look whose ticket is being made, and the sentence then stands through later fills.
- It points to a finished node.

**`residencyStatus.ts:366`**
- The gap is still true, and so are its four examples as far as I read them.
- "Only when its plan leaves tiles tracked" is no longer whole, for the same reason.
- It does not say that the sentence also stands through the fill of a later move.
- It points to the finished node too.

Both should point to `the-over-budget-sentence-the-cases-that-are-left`. They are comment lines only, and can go with the piece for cases 4 and 5.

## Recommended order

1. **Cases 4 + 5 + the remainder of 1, one piece: S3.** A warning that stands too long but ends by itself, and is never a false "all features". The cause is known and the change is small.
2. **Case 3 with its clean ending: S3.** It names the wrong reason at rest, but the view must nearly fill the budget. It goes second because it touches the latch and needs its page test before any design.
3. **Case 2: closed.** Held by F1, F2, F3 and F13.
4. **Case 1 as recorded: closed.** Held by the E-1 test and SR-A3.

Case 3's page test is cheap and could run first. If its clean ending shows with no failure at all, as I read it, ordinary use reaches it, and the advisor may want it ahead of item 1.

## What I did not establish

- **The manager.** `frontends/shell/src/streaming/tileViewportStreamManager.ts` is outside the places named, so I did not open it. These points rest on comments and tests in the permitted files:
  - a plan under the flag skips new tiles when there is no headroom;
  - raising the flag leaves a running stream alone;
  - the manager's own clear lowers the flag.

  Case 3's steps 2 to 4 depend on the first two.
- **How long a reissue's look runs in the app,** and so how long cases 4 and 5 last in practice. I have no figure.
- **Whether anyone has seen cases 3, 4 or 5 in the app.** I found no run that says so.
- **Merge numbers** of lead A's piece and of the cut-area piece. I named their forms and tests, not their pull requests.
- **The cut-area form.** The old node texts do not name it, so I did not open it. It may already declare case 3's clean ending as a limit; please check before a node is made of it.
- **The release branch.** Not read.

**One disclosure.** My first search ran over all of `frontends/shell/src` in the named checkout, wider than the four places of the order. Only a short preview came back, with lines of `App.tsx` and `WorkingCanvas.tsx`, both permitted. I did not open the saved output, and nothing here rests on a file outside the order.

**Refusals:** none.

---

*Filed by the custodian as the architect gave it, unchanged.*
