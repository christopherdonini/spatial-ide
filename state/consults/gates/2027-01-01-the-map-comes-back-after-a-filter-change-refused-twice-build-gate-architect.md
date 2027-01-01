VERDICT: PASS WITH NOTES - the map comes back after a refused filter change, at 117209188, architect: the session the one owner of the course yes; an ADR touched beyond the planned note none; a guard lost none; a clause of the proposed limitation untrue none; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed at commit 1172091880b467af7ab67173505a08a6092f0655. All by reading; I ran nothing. Session = `residency/candidateArmSession.ts`.

## The fourteen answers

**1. The cancel.** It stands where section 2.1 puts it in `reissueUnrestricted`: after the generation is raised, before the clear and before the new request. It is not awaited. No line of the diff says that it frees a connection at once.
- ADR-006: applied. A first look is a pure read; stopping it changes no data and needs no approval.
- ADR-018: applied. No bound or figure is claimed.
- ADR-014 (reserved, no file): neither amended nor answered by the back door. The header of `engine/src/pool.rs` already describes this shape, a cancel followed at once by a request that the pool refuses, and leaves the order of the two releases to ADR-014. The code relies on no order: a refusal is a handled outcome, not a prevented one.

**2. The mark `refusedLookStanding`.** Needed. `firstLookFailureStanding` is also true after a failed look, where a pan must not ask for a whole look. "No handle, no ticket, no plan" is also true after a clean empty look.
- Mark without `firstLookFailureStanding`: impossible. `endRefusedLook` sets both, and both clear together.
- Mark with `hasPlanned`: impossible at rest. It is set only under no plan, and `handleViewportChange` clears it in the call that plans.
- Mark with `lookDeliveredAll`: impossible. The reissue sets that false, and an issued ask clears the mark before that look can end.
- Mark with `lookMintingGeneration`: possible and meant; the ask is out.
- Mark with `untiledStreamHandle`: only between the issue and its `then`.
- A replaced look's `lookMintingGeneration`: overwritten by the new `issueUntiledQuery` in the same call. A late end returns before it touches the field.

**3. The one caller of `askRefusedLookAgain`.** `handleViewportChange` only. The docs/01 rule is kept: the request follows a move that the status line has asked for, and it is an ordinary recorded call. "Once for each settled move" is held partly by code: the guard on an outstanding ticket, and the mark cleared at issue. The tie to a move is held by today's caller and its debounce. The function knows no move, so a second caller would not be held to it. The other caller of `handleViewportChange`, a clean look's end, cannot meet the mark.

**4. The refused emission.** `frame` and `refused` are read by `nextResidencyStatus` and `residencyStatusText`; `residencyStatusLook` names the kind as a warning and has no default. No kind or member is left without a branch. One imprecision, finding D1.

**5. `onTileRequestIssued` for a look.** The seam is real: `App.tsx` subscribes, and the filter passed is the object that the not-applied mark compares. Its doc now states the second use. The name and the comments in `App.tsx` still say tile, so a later reader could misread it: finding D3.

**6. Table 2.3.** No row is untrue at HEAD. New kernel load: at most one more control-plane cancel for each change, and only while a look runs. It lowers the connections held. docs/08 is not put at risk, and the pool still refuses and never queues. Kernel, engine and protocol are not in the diff.

**7. Older mutations that now turn nothing red.** The reissue clears the handle as it raises the generation, so single terms became redundant. Each still keeps something out:
- Generation term of `wasCurrent`: an earlier look's end in the ticket window, should the cancel ever move or go.
- Generation term of `onBatch`: late rows of that look, in the same case.
- `wasCurrent` on the plan at the look's end: an orphan's plan. The self-cancel term now holds this too; by the worker's record, removing both turns U-FL2 (d) red.
- The generation term before `establishFrameFromExtent` is not redundant. Without a frame it is the only thing that stops a replaced look from freezing the grid; FE1 (a) tests it.
Keep all of them. No guard is lost.

**8. ADR note.** Material for ADR-028: "A change of the filter stops the first look it replaces, also before a tile frame exists; only the current generation's look may set the frame. A first look refused for want of a connection before any plan is named in the status line and asked for again at the next settled change of the view, never by itself." No other accepted ADR and no docs/ document needs a note.

**9. The proposed limitation.**

Item 126:
| Clause | Reading |
|---|---|
| Heading | true |
| A change stops the running loads and starts a new one | true |
| A connection comes back a moment later | true by the engine's text; not measured |
| Few loads at once, shared with Table and export | true |
| An Apply or a Clear can be refused | true |
| The status bar then says so | true with a limit: only if the second request is refused for that cause (D2, pair 1) |
| The app does not ask again by itself | true with a limit: the kept text says that it asks once more (D2, pair 2) |
| A pan or a zoom asks for the filter named as applied | true. Section 31 exception: a Clear pressed while an Apply's request is out |
| It can be refused too | true |
| No usable box column, moved before | true with a limit: a move at any time since the open counts (D2, pair 3) |
| Nothing drawn yet, moved before | true |
| Apply the change again | true as advice; it can be refused again |
| Last sentence, on R1, R2 and R4 | not shown; no run yet |

- 101: the added exception is true with a limit, and must keep its cause, a request refused for want of a connection. After another failure on such a file a pan brings nothing.
- 113: its text stays true. Its source comment needs the new cause.
- 68: its text stays true. Its source comment needs more than the form names (D4).
- The clause a user would misread: that the app does not ask again by itself.

**10. T11 and the node on a refused first load.** I found no way at HEAD to the whole-view sentence over missing rows. The reissue resets `lookDeliveredAll`, `standingWithinBudgetComplete` and `hasPlanned`; the sentence then needs a plan, whole tiles and a view inside that plan. T11 covers the node's course. M15 turns it red through an extra step by `viewShown`, a real input, which the worker declared. The node can close with this piece.

**11. Later pieces.**
- A larger map: not blocked, but its form must decide one point. If its request goes through `handleViewportChange` while the mark stands, it asks for a whole look, not the added ground.
- The complete-sentence node: not made harder.
- The session log lines: one more superseded line for each replaced look; no common line in the code.

**12. The human's three rules, as section 2.7 has them.**
- The app offers no more to do or press than before: kept; no control is added.
- Scrolling sets nothing off but the map's own zoom, which asks for data as it always did: kept.
- Nothing opens or moves by itself: kept. The first rows after a change fit the map as before.

**13. Section 8, sights 1 to 11.** All clear:
1. One caller, no timer; T2 and T4 wait long enough to show it.
2. No guard removed.
3. Order right, nothing awaited.
4. The refusal is told by its code, not its text.
5. The ask carries no area.
6. Only a refusal sets the mark.
7. No sentence changed.
8. No filter text in a log line.
9. I found nothing of this kind in the diff.
10. The app tests go through the real `applyFilter`.
11. States are reached through the session's own inputs.

**14. Posture.**
(a) docs/09: changes nothing. No new log field, no filter text.
(b) Data plane admission (ADR-019, ADR-020): changes nothing. Same mint, attach, redeem and cancel.
(c) What the page may call: changes nothing. Both commands are called today; the capabilities are untouched.

## Findings

Architecture: none. Correctness: none. Evidence: none. None of the following blocks.

**D1. Documentation, fix before the merge. `endRefusedLook`, session.** "Before any plan" is read from `hasPlanned`, which a Cancel sets back. If a move was planned while the look's ticket was being made, and Cancel was then pressed, a refusal that arrives after it replaces the stopped sentence, though tiles may have drawn rows. It needs a settled move and a press inside one request round trip, so section 31 applies. Add to the function's doc: "Not covered (AUTONOMY section 31), timing inside one request round trip: a Cancel pressed while this look's ticket is still being made, after a move was planned, sets `hasPlanned` back, so a refusal that comes then gives this sentence in place of the stopped one, though tiles may have drawn rows."

**D2. Documentation, fix when the text lands. Item 126 in `KNOWN-LIMITATIONS.md`.** Three pairs, each checked against the code:
1. `The status bar then says` becomes `If that second request is refused for want of a connection, the status bar says`. Code: `endRefusedLook` emits only for that code.
2. In that sentence on asking, `The app does not ask again` becomes `After that second request the app does not ask again`. Code: `applyFilter` sends the second; after it only a settled move asks.
3. `panned or zoomed before the change` becomes `panned or zoomed at any time since the file was opened`. Code: `lastViewportBboxRef` in `App.tsx` is reset only at an admission.
The form marks item 56, not this item, as the human's wording.

**D3. Documentation, for the next piece that opens `App.tsx`.** The comments at `notAppliedMark`, `endMarkIssued` and the wiring of `onTileRequestIssued` speak of tiles only. They should add a look that the session asked for again; a name such as `onMapRequestIssued` would be plainer. `App.tsx` is declared unchanged here, so not in this piece.

**D4. Documentation, fix when the text lands. Source comment of item 68.** Its last "Not covered" part has two statements that no longer hold.
- It says that an earlier look's end in the window can set the scan idle. Now the reissue does that itself: it holds no handle, `manager.clearAll` has ended the tiles, and its `syncScanLiveness` sends the reset.
- It says that a Cancel in that window stops the earlier look. None is held any more.
Replace both with: "between a reissue and its mint the session holds no look, so the scan reads as idle and Cancel is not offered, unless a move has planned tiles in that time; a Cancel pressed then stops those tiles and not the new look, which has no handle yet." Code: `hasOutstandingWork`, `relinquishFill`. The Table is not harmed: in `TableTab` the settled flag only makes it read the resident rows again. The matching comment in the session is already right.

## For the advisor

1. The three pairs for item 126 (D2), the replacement for the comment of item 68 (D4), and the added doc sentence (D1).
2. Item 126 speaks of a filter change only. By section 2.3 a Colour by refill, a Recover and a first load can give the same status sentence after one refusal, and their line on the attention strip stays after the map is back. Nothing in 126 is untrue for that; whether it is said there is the advisor's choice.
3. D3 as a line on a later piece that opens `App.tsx`.
4. One sentence for the form of the larger map (answer 11).
5. The node on a refused first load can close with T11.

## What I did not establish

- Any run: tests, mutations and the live runs R0 to R4 were not made or watched by me. That CI is green at HEAD, and every mutation result, is as the given files say.
- How long a stopped look keeps its connection. The engine's text says that the release comes after the cancel; no figure is claimed here.
- Whether two refusals in a row occur in practice. R1, R2 and R4 are to show it.
- The final texts of the limitations and of the ADR note: they are not in the branch yet, so I judged the form's proposals.
- The code inside the engine's producer thread that gives a connection back; I read the pool's header and `acquire`, and the kernel's `StreamRegistry`.

REPORT PATH: state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
