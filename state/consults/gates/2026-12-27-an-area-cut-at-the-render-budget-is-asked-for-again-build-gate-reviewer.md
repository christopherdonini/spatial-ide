VERDICT: PASS WITH NOTES — an area cut at the render budget at 1966876bf, reviewer: own bounds check OK; orders as the table 26 of 26; asked at rest, twice in a plan, falsely complete or left unasked 0; sentences shown where untrue 0 (beside the declared band), changes section 2.5 does not list 4, strings changed 0; budget line's endings untrue, C3 with stop 3 true; tests on the base as named yes; mutations 12 of 12 as named; whole suite exit 0; app tries valid 3 base, 3 head, steps as predicted 51 of 51 (6 more cannot be judged); stops met none; untrue clauses of the note 3; sights 8; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/an-area-cut-at-the-render-budget-is-asked-for-again @ 1966876bff4eadb3f5c9abea909d3c5218c93643`, base dc6e70c7d.

**First.** Correctness and Evidence are closed, and nothing in the code needs to change. Block-on-sight 8 is met: four showings of the status line are true but not listed in section 2.5. By ADV-2026-12-26-62 item 6 that stops the piece and goes to the advisor. It is a matter of words; I propose them under F1.

## 1. Bounds
`node r-01-bounds.cjs`, run once, exit 0, last line `BOUNDS OK`. My own logs, in D:/wt-data/cutarea-bgate-1227/r.

| File | Added + removed | Ceiling | Code | Ceiling |
|---|---|---|---|---|
| canvas/limits.ts | 13 | 24 | 1 | - |
| canvas/WorkingCanvas.tsx | 77 | 100 | 24 | 40 |
| residency/candidateArmSession.ts | 25 | 46 | 3 | 6 |
| diagnostics/renderTrace.ts | 7 | 24 | 3 | - |
| cutArea test | 507 | 560 | 424 | - |
| failedTile test | 35 | 100 | 24 | - |
| WorkingCanvas.test.ts | 26 | 45 | 17 | - |
| two older forms | 1 + 1 | 10 | - | - |
| all | 692 | 850 | | |

- Exactly these nine files. No lockfile, workflow, Cargo.toml, Rust or capabilities/ file.
- Manager, `tileResidentSet.ts` and `residencyStatus.ts` are unchanged. `hasHeadroom`'s return line is the same at BASE and HEAD.
- The fraction is declared once, 0.9, as before.
- No skip, todo, fails or only added. Of the existing tests only F7 and K4 are edited. New: F14, three unit tests, ten cut-area tests.
- Strings: the only one added in the four product files is the trace kind `tile-view-budget`; none removed. No shown string differs.
- Sight 13: the base run's record is commit d2cf9aeca (2026-12-27T01:45:35+01:00), an ancestor of main. The first product commit e5b04a92c is 01:56:06+01:00.
- Older forms: the text at BASE is a prefix of the text at HEAD in both. The two pinned hashes in the appended lines (f98dec19…, ed66593e…) recompute.

## 2. The code against section 2.1, and facts 1 to 10
- Equal to the form's text, block by block.
- The sum is taken over the set this plan protects. `applyTileViewportContext` sets `currentViewportTileKeysRef` from `protectionSetFor` and does its evictions before `protectedVertices` reads that ref.
- No difference from the old return where no tile is cut: with `anyPartialInViewNow` false, both give `!plan.overBudget`.
- The trace stands behind `isInstrumentedBuild()`.
- Facts 1 to 10 hold at HEAD. Fact 8 follows by arithmetic from `hasHeadroom` and `planTileEviction` with `incomingVertices: 0`.

## 3. Orders
**All 26 are as the table says in what is asked for and in what is true.** Orders 7 and 9 with a clean end meet the declared band. Order 20 can stand without either ending when tiles wait; the table's legend names only two endings (see F1).

My own orders ran the real session, manager and canvas with the new test file's harness, from outside the tree, at HEAD and on BASE's bytes (r-10, r-13, r-42, r-43; all exit 0).

| Order | HEAD | BASE |
|---|---|---|
| Out to a view at or above before T ends, no new tile | T asked once. Clean end: budget line, finished (the band); one small move gives complete | T not asked; the line stays |
| The same, wide view with tiles never asked for | 3 in flight, 74 wait, "paused"; T ends whole and "paused" stays, true | "finished" |
| Over, below, over, below, then two moves inside one wait | T asked once in all; complete at its end | never asked |
| Cancel while T loads again, then a small move | stopped sentence; T asked once more; complete | T not asked |
| Look leaves the view at the very plan (T3) | that plan asks for T | not asked |
| T cut three times, the shared row's owner changing | one ask per move; every delivered row of the view held whenever the line said complete | - |
| Move over a tile that the new fill let go | asked again; no line meanwhile | complete at once |

None of these is asked at rest, asked twice in one plan, falsely complete, or left unasked below the fraction. A mint refused while the flag is up gets no retry, as before.

## 4. The status sentences

**No longer shown**
- The budget line and its endings: after a plan below the fraction (T1, T3 to T8, T11; app step b2). As listed.
- Not listed: the complete sentence no longer shows at once where a tile that such a fill let go loads again.

**Shown newly**

| Sentence | Where | True there | By |
|---|---|---|---|
| paused ending | a tile cut again, others wait | yes | `fillActivity` |
| paused ending | **not listed:** another tile is cut for the first time in a new fill | yes, 85 waiting | r-10 first-cut |
| paused ending | **not listed:** order 9, no tile cut again, new tiles wait | yes, 74 waiting | r-42 order9-new |
| finished ending | a tile cut again, none waits | yes | `settledState`, T5 |
| budget line, **no ending** | **not listed:** tiles still load after a new cut or after a plan that raised the flag; also at rest, where tiles wait and all held tiles are below the fraction | yes | r-10 order9-queue, no-ending |
| no sentence | during the new fills | yes | `candidate-fill-progress` |
| no sentence | **not listed:** while a let-go tile loads again | yes | r-10 let-go |
| complete | the rest of those orders | yes | `isFillComplete` |
| part failed to load | order 17 | yes | F7 |
| some areas not loaded | orders 23, 25, the bounds on tiles, ground past the cover | yes | T11; app b2 |
| stopped | Cancel in a new fill | yes | r-10 cancel |

- Sentences shown where they are untrue: **0** beside the declared band (orders 7 and 9 clean; section 2.6 point 1).
- Changes section 2.5 does not list: **4**. They are: a first cut or order 9 under "paused"; the line without an ending; no line while a let-go tile loads again; and the complete sentence no longer at once there.
- Strings changed by a byte: **0**.

**The points raised**
- **(1)** Yes, it can be reached: a feature larger than the room is cut while other tiles wait and less than the fraction is held. In real figures that is a feature of more than about 200,000 vertices. The line is true there, but it gives no advice. BASE shows the same line on a first fill (r-43).
- **(2)** "The render budget is full" at 32 of 40 is true only in that the next feature does not fit. Same words and same cause on BASE. Not new.
- **(3)** "Until the next pan or zoom" promises more than happens while the view stays at or above the fraction (15 of 21 showings in the run). Same as BASE; ADV-2026-12-26-33 item 13 already has it on the human's list.

## 5. Two statements
- **(a) The two rows of section 2.5 on the endings: untrue at the head.** "True there" holds. The place named, "where a tile is cut again in a fill that did not run before", is not the only one: `fillActivity` also gives "paused" after a first cut, and in order 9 with no cut.
- **(b) Claim C3 with stop 3: true at the head.** Requests start only in `onCameraChange`, in `drainQueueIfRoom` with the flag down, and in the one retry of `mintAndStart`. The second plan skips tiles already tracked. Point (5) is right that the retry can now happen at more plans; C3 and stop 3 both except it.

## 6. The form gates' corrections
`node r-02-paper.cjs`: exit 0, `lines 17 bad 0`. Each fenced text of the eleven places stands exactly once in the committed form.
- R1 with A1, C5: stands. R2, orders 25 and 26: stands. R3 with A2, not-loaded row: stands. R4, step b: stands. A3, stopped row: stands.
- Places 1 to 11: 1 C5, 2 order 3, 3 orders 24 to 26, 4 not-loaded row, 5 stopped row, 6 section 2.6 point 5, 7 step b, 8 four comment rows, 9 the note, 10 C3 and stop 3, 11 the row of pull request 502. Each stands.
- The line on T8 and T10 stands.

## 7. Runs
One hold, `r-04-series.sh`, rc=0. Each anchor was counted once by `grep -c -F` before its change. After each run the file was restored from HEAD, porcelain was empty and the diff to HEAD exited 0.

**HEAD:** 73 of 73. **BASE's bytes of the four files:** 14 failed, 59 passed.
- Set apart: the three unit tests, "protectedVertices is not a function".
- Red as named, each by its own message: T1, T3, T4, T5, T6, T7, T8, T10, T11. F7 and K4 are red by their last sentence.
- Green as named: T2 and F14.
- T8 and T10 are red in their set-up, as the form says.

| Mutation, changed line | Red | As the form says |
|---|---|---|
| CA1 `return !plan.overBudget && !anyPartialInViewNow;` | T1, F7, K4; also T3 to T8, T10, T11 | yes |
| CA2 `return !plan.overBudget;` | T2; also T3, T10 | yes |
| CA3 sum over `coveringTileKeysRef.current` | T3, first half | yes |
| CA4 `canvas?.clearTile(tileKey)` before the second plan | T4; also T10 | yes |
| CA5 `handleViewportChange(plannedBox!)` after the ingest's cut | T5, "move 1: the budget line" | yes |
| CA6 `tileSet.totalResidentVertices >=` | T6; also all but T2 | yes |
| CA7 old return, `hasHeadroom` on the protected sum | T7 by the sentence; also all but T2 | yes |
| CA8 `evictTile` leaves an empty entry | T8 | yes |
| CA9 no `lostIds.add(id)` | T11, first sentence | yes |
| CA10 `protectedKeys` ignored | the three unit tests | yes |
| M8 failure status before the flag's | F14 | yes |
| KD `canvas?.markTileComplete(tileKey)` at a Cancel | T10 | yes |
| Own 1: after the ingest's cut, `if (plannedBox) debounced.call(plannedBox);` (asks at rest) | T5, "no further query at rest" | caught |
| Own 2: `if (false && plannedUnderFlag && fits)` | T1, T3, T4, T5, T7, T8, T10, T11 | caught |
| Extra: `>=` made `>` | none | see F6 |

- Each named test fails by an assertion of its own claim, no set-up line. The side reds T8 and T10 under CA1, CA6 and CA7 are set-up lines.
- Point (4) is right: CA1 alone turns T7 red with CA7's message. CA7's other half shows nothing more.

## 8. The whole suite, at HEAD
- `npx tsc --noEmit`: 04:06:39 to 04:06:56 UTC, exit 0, no output.
- `npx vitest run`: 04:06:56 to 04:08:50 UTC, exit 0, 158 files, 1960 tests, no failure. The notice tests passed.

## 9. The app runs, from the logs
`node r-03-app.cjs`, exit 0. The one driver file has sha256 1129aca8e1f2612216f99eda1e99c24b7d46d84289460d009cc34a92a642f86d, 33374 bytes, last written before the base run's log. So both runs used the same bytes.

**Tries.** Base mid, edge and few: valid. Head mid, edge and few: valid. In each, a was reached with a cut tile, every step ended by quiet (129 and 84 steps), the canvas stayed 668x712, and the window stayed to the end.

| Step | Base | Head |
|---|---|---|
| a | budget line, paused, 9 of 9 | the same, 9 of 9 |
| b | 54 steps, nothing asked, budget line; white at b6 in 5 of 9 | b1: nothing asked, 6 of 6. b2: the chosen tile asked once and whole, "some areas were not loaded", 6 of 6. b3 to b6: complete, 24 of 24. Never white |
| c1, c3 | nothing asked, 3 and 6 | skipped |
| c2 return | asked and whole; the budget line stays in 2 of 3 | skipped |
| d | complete, 3 | skipped |
| e | nothing asked, 9 | sum at or above; nothing asked in the step or in the 10 s after, 9 |
| f | void | 9:5 and 9:4 asked once each, complete, 3 |

**The trace.** 21 lines.
- 15 at 1,999,943 to 1,999,978: `fits=false`, nothing asked (b1 and e).
- 6 at 1,732,889 to 1,733,154: `fits=true`, the chosen tile asked for once in each.
- The flag equals the comparison with 1,800,000 in 21 of 21.

**Stops:** 1 not met, 2 not met, 3 not met, 4 not met, 5 not met, 6 not met, 7 not met.

**(8)** The tester is right. The next-notch test cannot judge b2, because the tile that lost the row lies outside the b3 view. Order 25 (the next plan that covers the tile) holds: 9:5 was asked for at f's pan back, 3 of 3.

## 10. Clause table for the note at ADR-028

| Clause of section 2.8 | Verdict |
|---|---|
| Context: the run on main | true, run of record |
| Amendment 3's first reopen condition is met | true, read as the note on a tile stopped by a Cancel reads it (leaving and returning did fill) |
| Decision | true: `applyTileViewportContext`, T1 to T3 |
| A cut at an ingest raises it as before | true: `ingestAndMaybeEstablishFrame` |
| Protection, cover, headroom rule, drain rule unchanged | true, bounds check |
| Three titles, "narrowed by it" | true; titles match the headings |
| The fourth title and what it leaves | true; title matches |
| The look never counts as a cut tile, its vertices count | true: T3, CA3 |
| "without headroom nothing new is asked for" holds only where the latch is up and stays up | true. Its neighbour, "with headroom at most three tiles are, and the rest waits", no longer holds for a plan either: headroom means the sum is below the fraction, so the latch falls. Name it |
| Up to three without headroom, then the latch is set | true: order9-new |
| A plan that lowers the latch asks without that test | true: T1 |
| The exits "hold again, within what is left" | **too wide**: only once the protected tiles hold less than the fraction (15 of 21 showings) |
| "By its consequence 5 a later comparison of arms declares this change" | **untrue as put**: consequence 5 speaks of the eviction-policy change, and none is made here. The later notes' sentence is true |
| Class 1; no wire change; no performance claim | true |
| Left: a plan that asks for the tile and raises the latch "in the same run" | **untrue for order 9**: one plan asks, a later one raises |
| Left, the rest | true |
| Reopen if | true |

The last dated note (a move made after a Cancel, no tile frame) says the latch is unchanged. That is true of its own piece, and ours goes after it. I found no other sentence of ADR-028 left untrue.

**The note as I would write it:**
> **Trigger.** A run on main showed a cut tile that a zoom in, a small pan, and a zoom out and in did not bring back. Amendment 3's first reopen condition is met. **Decision.** A tile cut at the budget, in view, raises the over-budget latch at a plan only while the tiles that plan protects (the view's own tiles, and the first look while its extent meets the view) hold at least the declared fraction of the ceiling (`HEADROOM_REFETCH_FRACTION`). A cut at an ingest raises it as before. Protection, the cover, the headroom rule and the drain rule are unchanged; what a plan asks for changes with the latch. **What it narrows.** In what each says the latch counts: "the 2026-09-09 exception is closed on both paths", "a row lost with its owner keeps a tile incomplete, and is not counted as the render budget" and "a tile whose stream failed stays incomplete until one ends clean, and stopping its new stream is not counted as the render budget". In "a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget": the latch still counts a cut tile through a Cancel, but no longer at each plan whose view holds it. Of its clauses, "without headroom nothing new is asked for" holds only where the latch is up when the plan begins and stays up, and "with headroom at most three tiles are, and the rest waits" no longer holds for a plan, since headroom means that the latch falls. The first look still never counts as a cut tile; its vertices count in the sum. A plan that begins with the latch down can ask for up to three tiles without headroom, queue the rest, and set the latch at its end; a plan that lowers the latch then asks without that test. **Consequences.** The exits that Amendment 3 names in consequence 1 bring a cut tile back once the protected tiles hold less than that fraction; until then the view stays as it is. ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **What is left.** The first look's protection; a feature larger than the room; a row lost because the tile that held it was let go during the new load (the note on a row lost with its owner says what follows); and a tile whose new load runs when a plan raises the latch, the plan that asked for it or a later one: if it ends clean, the budget sentence stands until the next plan. **Reopen if** a plan whose protected tiles hold less than the fraction leaves a cut tile of its view neither loading, waiting, asked for nor refused, though the bounds on tiles did not leave it out, or raises the latch for it; or if a run meets a budget sentence at rest over a view that is whole.

## 11. Other words
- **Comments of section 2.2:** all thirteen places are written, and each new sentence says what the code does. Two neighbours are left untrue (F3).
- **KNOWN-LIMITATIONS.md** items 7, 68, 107, 110 and 113: each true at HEAD. So is the paragraph on refused tiles.
- **Walkthrough:** AK1 true. L1 true. **K3 not wholly:** see F2.
- **Search:** `over-budget|overBudget|render budget|paused until|headroom|latch` over docs/, KNOWN-LIMITATIONS.md, QUICKSTART.md, README.md, governance/*.md, site/ and the shell's *.md. I read the hits in ADR-028, KNOWN-LIMITATIONS.md and QUICKSTART.md, and rows K1 to K3, L1 and AK1. I found no further sentence made untrue.
- **Older forms:** one appended line in each, nothing above it changed.

## 12. What is left (section 2.6)
1. The band: true. No run met it. My probes meet it in orders 7 and 9.
2. The look: true as a limit. **(7)** Its figure is an older one: this file's look holds 1,047,351, not about 900,000. All 15 plans at or above were so only because of the look's share (952,592 to 952,627 without it). By its own words the point is met at b1 and e, though stop 5 is not. To the advisor.
3. True. 4. True (T5). 5. True (T11; app b2). 6. True by reading.

**Gate line G.** The code sums every key that `currentViewportTileKeysRef` holds. The covering piece's amendment must therefore say:
- under which key its rows are held, and whether that key goes into `extraProtectedKeys` or the membership;
- if so, that they count in the sum: 1,047,351 for the look plus up to 1,000,000 is above 1,800,000 with no tile at all, so every view that meets both would stay cut;
- which of the three ways it takes: not counted, giving way, or declared with figures;
- a test like T3 with its key.

## 13. Claims and sights
- **Claims.** C1 may be said. C2 may be said; "at the fraction" exactly rests on reading (F6). C3 may be said. C4 may be said (T4, CA4). C5 may be said.
- **Sights.** 1 clear. 2 clear. 3 clear. 4 clear. 5 clear. 6 clear. 7 clear. **8 finding F1.** 9 clear. 10 clear. 11 clear. 12 clear. 13 clear. 14 clear.

## 14. The human's three rules
- Opening a tool must not move the map: not touched, no camera is written.
- Scrolling must not change a control that is not open: not touched, the wheel plans tiles as before.
- An operation names its records beside its button: not touched, there is no operation and no button.

## 15. Posture
Posture (a): changes nothing. No permission, credential or file path is involved.
Posture (b): changes nothing. The same form of request goes over the same channel, for tiles that before were not asked for.
Posture (c): changes nothing. No command is added or altered, and capabilities/ is not in the diff.

## Findings
No Correctness, Evidence or Architecture finding blocks. F1 to F5 are Documentation, must-fix before the merge. No sentence below is the human's wording.

**F1. Section 2.5 does not list four changes** (check 4). Does not block by `governance/AUTONOMY.md` section 22; sight 8 sends it to the advisor. Words for an amendment:
> Section 2.5 reads with this. The paused ending also stands in place of the finished one where a tile is cut for the first time in a fill that did not run before, and where a plan at or above the fraction raises the flag while such a fill runs and tiles wait behind it, though no tile is cut again (order 9). The budget line stands without an ending while tiles still load after such a cut or such a plan, unless tiles wait and the held tiles are at or above the fraction; and at rest where tiles wait and all held tiles together are below the fraction (order 20 with tiles waiting). While a tile that such a fill let go loads again, no sentence stands where the base showed the complete one at once; that load can end, fail or be stopped as any other. True in each.

Clauses, in order: first-cut; order9-new; order9-queue step 2, with the exception from order9-new step 2; no-ending step 3; let-go. All in r-10 and r-42, against r-13 and r-43.

**F2. Row K3 and section 2.8's word on it.** In the head run the text changed first to "some areas were not loaded" (6 of 6 b2 steps) and to the complete sentence one notch later (6 of 6 b3 steps). The driver opens K3's own file. Dated addition to K3:
> **Dated (date):** the first text to appear can be *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* Zoom in one more notch; the sentence above then comes.

**F3. Two comments in `canvas/WorkingCanvas.tsx`.** Both still say a truncated first look in the covering set would latch `fits` false at every view containing it. Now it would do so only where the view fills the budget.
- Interface doc of `applyTileViewportContext`, paragraph `extraProtectedKeys`: "would otherwise latch `fits` false at every view containing it" becomes "would otherwise count as a cut tile at every view containing it, and latch `fits` false where the view fills the budget".
- Comment above `anyPartialInViewNow`: "every fit view containing it would latch `fits` false" becomes "it would count as a cut tile at every view containing it, and latch `fits` false where the view fills the budget".

**F4. The note at ADR-028:** three clauses, words in check 10. (6) is right about consequence 5.

**F5. Section 2.6 point 2:** add to the amendment: "On this file the look holds 1,047,351 vertices; at b1 and at the small pans the sum was at or above the fraction only because of it."

**F6. Suggestion, not required.** No test fixes the comparison at exactly the fraction: `>=` made `>` passes all 29 tests of the two session files. A view over A, T and the look holding 36 of 40, with T cut, would show it.

## To the advisor, in one place
1. F1, by ADV-2026-12-26-62 item 6 and sight 8.
2. The note at ADR-028, with the words of check 10.
3. Section 2.6 point 2 was met at b1 and e by its own words (F5).
4. K3's dated words (F2), read with open point O5.
5. The points for gate line G.
6. Already on the human's list: "until the next pan or zoom" at or above the fraction.

## Files read
The form; rulings ADV-2026-12-26-33, -46 and -62; the joined paper; the architect's form gate, and the reviewer's form gate through R15; the three worker and tester reports; the first part of the run of record; the diff of all nine files; by symbol `WorkingCanvas.tsx`, `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `tileResidentSet.ts`, `tileIngest.ts`, `tileGridConstants.ts`, `residencyStatus.ts`, `debounce.ts`; ADR-028 from Amendment 3 on; the items and rows named above; both run logs, by script.

**Two slips of mine.** One early command began with a `cd` outside a hold line; it changed nothing. My two config-and-probe folders `r/probe` and `r/probe2` are not numbered.

**Floor and tree.** Start: rc=0. In both holds: `/c above floor`, `/d above floor`. End: the same two lines, rc=0. Final porcelain: empty; `diff --exit-code HEAD` rc=0; HEAD 1966876bff4eadb3f5c9abea909d3c5218c93643. Both holds released; nothing of mine runs. Largest log 6.5 MB.

REPORT PATH: state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-is-asked-for-again-build-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
