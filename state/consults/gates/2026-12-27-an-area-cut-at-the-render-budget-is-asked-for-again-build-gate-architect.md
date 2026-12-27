VERDICT: PASS WITH NOTES — an area cut at the render budget at 1966876bf, architect: beyond the approved piece nothing; orders as the table 26 of 26; asked at rest, twice in a plan, falsely complete or left unasked 0; sentences shown where untrue 4, changes section 2.5 does not list 1; budget line's endings untrue, C3 with stop 3 true; claims that may be said 5 of 5; stops met none; a walkthrough row owed no; untrue clauses of the note 1; sights clear; blocking findings 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

`cut/an-area-cut-at-the-render-budget-is-asked-for-again @ 1966876bff4eadb3f5c9abea909d3c5218c93643`

The code is right and needs no change. The one blocking finding is words only: two cells of the form's section 2.5. My words are in answer 5. They are not the human's wording, so the worker applies them as an amendment with no re-gate (`governance/AUTONOMY.md` §31), and the PR body lists them. All four untrue showings exist on BASE too. I read and ran nothing; run results below come from the filed reports.

## 1. Beyond the approved piece
Nothing. The four product files carry section 2.1 and no more:
- The constant moved to `canvas/limits.ts`, same value. It is the only definition; the two product comparisons (`hasHeadroom`, `applyTileViewportContext`) both import it.
- `protectedVertices` and the new return stand in the canvas.
- `traceViewBudget` is gated by `isInstrumentedBuild()`.
- No string, command, field, permission, dependency, wire form or manager line changes. The total is 692 changed lines of 850, and no ceiling of section 7 is passed.

## 2. The rule of the piece
Kept whole. In `applyTileViewportContext` the order is: `protectionSetFor` sets the protected set; `planTileEviction` runs with 0 incoming; evictions; `anyPartialInView`; `protectedVertices` over that same set; the return. There is no await. `setOverBudget`, the drain of the queue and the second plan all come after the return. For a cut tile in view the flag is up only where the sum is at or above the fraction. `plan.overBudget` stays a separate cause, as before.

## 3. Orders
Orders 1 to 26 are as the table says, in what is asked and which sentence shows. The "True" column of orders 2 and 5 is right for the budget line itself, but not for its paused ending (answer 5).

| My own order | Result |
|---|---|
| A plan below the fraction while the cut tile's own load still runs | Not asked twice: `onCameraChange` skips a key in `tileState`. The flag goes down. |
| The same, at or above | The flag goes up. If the tile ends clean, the band. |
| Apply, or a Colour by whose column is not held, between cut and plan | `reissueUnrestricted` clears the flag, the marks and the waiting view. A new look starts. |
| The cut tile is the view's only tile | The grid's level is fixed, so a tile never splits. If that tile, with the look, holds the fraction, no zoom in brings its missing rows. Same on BASE. Neither section 2.6 nor the note names it. |
| A drag that crosses the fraction both ways | One ask a plan at most. The band is possible. |
| App hidden and shown | `viewportAfterResize` gives `none` for a size of 0 and `within` for the same size: no plan, no request. A larger size gives `query`: an ordinary plan. |

I found no order in which a tile is asked for at rest or twice in one plan, none that reads complete with a delivered row missing, and none that leaves a cut tile unasked below the fraction. The exceptions C1 and C3 name (bounds, refusal, the one retry) apart.

## 4. The status sentences
No sentence is shown newly outside section 2.5's list, so ADV-2026-12-26-62 item 6 does not stop the piece.

**One change the table does not list (point 1 of the brief).** It is reachable:
- After a plan below the fraction, a re-asked tile is cut by a feature larger than the room, while other tiles wait.
- More than a tenth of the budget stays free, so `hasHeadroom` is true and `fillActivity` is not `stalled`.
- Tiles wait, so `settledState` is `not-settled`, and the budget line stands with neither ending.

It needs a feature of more than about 200,000 vertices. The line itself is true there. It only omits that nothing loads until the next move, which does resume the fill. It is a dropped ending, not a new sentence.

**Shown where untrue: 4, all on BASE too:**
1. The band: the budget line over a view that is whole.
2. "Filling is paused until the next pan or zoom." where that move resumes nothing (point 3).
3. "the render budget is full" where one large feature leaves room: T5 stands at 32 of 40 (point 2).
4. "Zoom in to see more detail." where one tile, with the look, holds the fraction.

The strings are not touched here. The advisor has already told the human of the second (ADV-2026-12-26-33 item 13).

## 5. The two statements
**(a) The two rows of section 2.5 on the endings of the budget line: untrue at the head.**

The fault is in the words "True there":
- **Paused row.** Right after a cut everything held is protected (form, fact 7). With no headroom the sum is then at or above the fraction. The next small pan or first notch keeps the flag up, and `onCameraChange` skips every candidate. In the head run 15 of 21 showings followed by a move loaded nothing at it. The sentence is true in one half: nothing loads without a move.
- **Finished row.** True, except for a feature larger than the room.
- Both rows also miss the case with neither ending.

**The correction,** an amendment in the form's section 10:

> By the architect's build gate. In section 2.5 the last cell of the row on "Filling is paused until the next pan or zoom." reads: in place of the other ending, where a tile is cut again in a fill that did not run before. True there in that nothing loads until the map is moved; a move after which the protected tiles still hold the fraction or more loads nothing either, and the budget line stands on, as today. The last cell of the row on "Filling has finished for this view - the render budget is full; pan or zoom to see other areas." reads: the same, in place of the ending above. True there, but that one feature larger than the free room can leave part of the budget free, as today. Where such a feature leaves more than a tenth of the budget free while tiles wait, the budget line stands with neither ending until the next move, a Cancel or a new look, as today.

Clause check:

| Clause | Where the code does it |
|---|---|
| nothing loads until a move | `drainQueueIfRoom` returns while the flag is up |
| a move still at or above loads nothing | the total is never below the sum, so no headroom; `fits` is false, so no second plan |
| part of the budget free | the batch cut keeps a prefix up to the first feature that does not fit (`canvas/tileIngest.ts`) |
| neither ending | `fillActivity`, `settledState` |
| a Cancel or a new look ends it | `relinquishFill`, `reissueUnrestricted` |

An operator can see all of this in the shipped app.

**(b) Claim C3 with stop 3: true at the head.**
- `onCameraChange` skips a tracked tile.
- The second plan runs once, inside the same call, with the flag down.
- The cut in `ingestAndMaybeEstablishFrame` starts no plan.
- The retry in `mintAndStart` is C3's own exception.
- T5 and step e bear it out.

Point 5 of the brief is therefore no defect: a retry at more plans is what C3 allows, still once.

## 6. docs/01 and ADR-010
- **Declared, not discovered** (ADR-010 rule 6): one named constant with its reason.
- **Cancellable** (docs/01 principle 7): the new fills are ordinary tile fills, three streams at most, stopped by the same Cancel.
- **Canvas not blocked:** one more linear pass over the resident tiles at each plan. Its cost is not measured, and nothing is claimed.
- **Just below the fraction:** yes, a view can ask, cut and ask again, once a move and never at rest. The 120 ms debounce and the three streams bound it. No principle asks for more. It is named in section 2.6.
- ADR-006 class 1: derived view state, nothing to undo.

## 7. The proof
All five claims may be said as worded.

| Claim | Carried by |
|---|---|
| C1 | T1, T3, T7, K4, run step b |
| C2 | T2, T3, run b1 and e |
| C3 | T5, run e |
| C4 | T4 alone |
| C5 | T1, T6, T11, F14, F7, run f |

- **Tries:** three valid of three at the base, by its log and report; three of three at the head, by its report. The head run's own log lies outside my folders, so I could not check it.
- **Window:** it stayed to the end in all six. For the base I read `window stayed=yes` in each try's line of the log.
- **Driver:** both reports give the same bytes, 33374, and the same sha256, 1129aca8e1f2612216f99eda1e99c24b7d46d84289460d009cc34a92a642f86d. I did not recompute it.
- **Stops:** none of the seven was met.
- **Not seen in the app at the head:** c1 to c3 and d were skipped by rule. "Leave and come back" rests on T6 alone; the PR body must not say a run showed it.
- **Point 4, CA7:** right. CA1 alone gives the same red, so no result shows what the `hasHeadroom` half adds. The form declared the mutation as combined, and claim C1 does not rest on it. Evidence note, not blocking.
- **Point 8, the second notch:** by C5 and order 25 the right test is "the next plan that covers the tile", not "the next notch". b2 said that some areas were not loaded. b3 no longer covered them, asked nothing and read complete, which is right. In step f the tiles let go were asked for once each when the view covered them again. The closing amendment should say so.
- **Walkthrough row (O5):** not owed. K3 already zooms in until the complete sentence.

## 8. The clause table for the note at ADR-028
The last dated note on main is "a move made after a Cancel, while the first look runs and no tile frame exists, ends that Cancel". It says the latch is unchanged, which holds of its own piece. This note goes after it and does not narrow it.

| Clause of section 2.8 | Verdict |
|---|---|
| Context; the first reopen condition is met | true: run of record |
| Decision: the latch at a plan | true: `applyTileViewportContext` |
| A cut at an ingest raises it as before | true: `ingestAndMaybeEstablishFrame` |
| Protection, cover, headroom rule, drain rule unchanged | true: no such line in the diff |
| What a plan asks for changes with the latch | true: `plannedUnderFlag && fits` |
| The four titles | named rightly |
| Narrowing of the note of 2026-09-13 | right |
| Narrowing of the two notes of 2026-12-22 | incomplete: the note on a tile stopped by a Cancel already replaced their latch paragraphs. The rule now narrowed is that note's own sentence on what "the latch now counts" |
| Narrowing of the note on a tile stopped by a Cancel | right as far as it goes; it must also name that sentence |
| The look never counts as cut; its vertices count | true while the look is protected |
| "without headroom nothing new is asked for", and what it left out | true: `onCameraChange` tests headroom only under the flag |
| "the exits Amendment 3 names in consequence 1 hold again, within what is left" | **untrue as worded:** a small move at or above the fraction exits nothing, and the list of what is left does not name it |
| "By its consequence 5 a later comparison of arms declares this change" | true only by the file's custom (point 6). Consequence 5 speaks of the changed eviction policy, and this piece changes none. Reworded below |
| Class 1; no wire change; no performance claim | true |
| What is left | each item true; incomplete: a view at or above the fraction, and one tile that holds it |
| Reopen | true, both halves |

No other sentence of ADR-028 becomes untrue. **Amendment 3's first reopen condition** is answered below the fraction. At or above it, what remains is the declared partial view of that amendment's consequence 1, plus the one-tile case.

**The note as I would write it** (a proposal; the advisor fences it):

```
## Appended note, <date> (the advisor's ruling under the delegation of 2026-11-13): a tile cut at the render budget sets the latch at a plan only while the tiles that plan protects hold the declared part of the budget

**Trigger.** Amendment 3's first reopen condition is met: in a run of the app (`state/consults/2026-12-26-an-area-cut-at-the-render-budget-then-a-zoom-in-tester-report.md`) a zoom in, a small pan and a zoom out and in did not bring back a tile that the budget had cut. **What changes.** At a plan, a tile cut at the budget and covered by the view sets the over-budget latch only while the tiles that plan protects (the view's own tiles, and the first look while its extent meets the view) hold at least the declared part of the ceiling (`HEADROOM_REFETCH_FRACTION`). Below it, unless another cause sets it, the latch goes down and the cut tile is asked for as any incomplete tile is. A cut at an ingest sets the latch as before. **What it narrows and supersedes.** The note "a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget", in three things: its sentence on which resident tiles the latch now counts, which had itself replaced the latch paragraphs of the two notes of 2026-12-22, holds only at or above that part; a cut tile no longer makes each plan whose view holds it set the latch; and the first look still never counts as a cut tile, but while it is protected its vertices count in the sum. The note "the 2026-09-09 exception is closed on both paths", in what it says the latch reads: the round's membership still says which cut tiles are in view, and the sum is read beside it. **What that first note left out.** Its clause "without headroom nothing new is asked for" holds only where the latch is up when the plan begins and stays up. A plan that begins with the latch down can ask for up to three tiles without headroom and set the latch at its end; and a plan that lowers the latch then asks without that test. **What does not.** What is protected, the cover, the order in which tiles are let go, the headroom rule, the drain rule and the words of every sentence. **What is left.** A view whose protected tiles hold that part or more: a move that leaves it so asks for nothing, and the budget line stands, also where it says that filling is paused until the next pan or zoom. One tile that by itself, or with the first look, holds that much: no zoom in helps. The first look's protection. A feature larger than the room: its tile is asked for and cut once a move. A row lost because the tile that held it was let go during the new load; the note on a row lost with its owner says what follows. A plan that asks for the tile and sets the latch in the same run: the budget line can then stand over a view that is whole until the next move. **Consequences.** Below that part the exits that Amendment 3 names in its consequence 1 hold again. ADR-006 class 1; no wire change; no performance claim. This change is not one of eviction; a later comparison of arms across it declares it all the same, as Amendment 3's consequence 5 asks for its own. **Reopen.** If a plan whose protected tiles hold less than that part leaves a cut tile of its view neither loading, waiting, asked for nor refused, though the bounds on tiles did not leave it out, or sets the latch for it; or if a run meets a budget sentence at rest over a view that is whole.
```

## 9. The comments, the limitations and the walkthrough
**Section 2.2:** all 13 places are there, and the constant's comment is whole. Each new sentence is true but one, in `applyTileViewportContext` at the return. A view just below the fraction may need more, and be cut again.
- OLD (byte-copied): `And it counts them only while the protected tiles hold `HEADROOM_REFETCH_FRACTION` of the budget: below that, the view does not need it.`
- NEW: `And it counts them only while the protected tiles hold `HEADROOM_REFETCH_FRACTION` of the budget: below that there is room to ask for the cut tile again.`

**`KNOWN-LIMITATIONS.md`,** searched with `(?i)render budget|zoom in to see more|filling is paused`. The hits are items 7, 56, 64 and 107 and the paragraphs on a refused filter check. None becomes untrue. Their "within its render budget" is the manager's flag; more plans now have it down, and the sentences still hold.

**`MANUAL-WALKTHROUGH.md`,** same search: Part H's pointer, K2, L5, L6, M7, the preparation of AC1, AK1, and Part AL with AL1; I also read K3, K4, L1 to L4a. None becomes untrue. Optional, for the advisor: K3 says to zoom until the text changes. In the run b2 first said that some areas were not loaded, so a hand could stop there. One sentence would help: "If the line first says that some areas were not loaded, zoom in further; that is not a finding."

## 10. The pieces after this one
**Gate line G: what the covering form's amendment must say:**
1. Carry line G's own words and name this form. The second piece to merge does not merge without its settlement.
2. State the fact: its key joins the extra protected keys on every call (its section 2.5, canvas bullet, by its own section 2.3), up to 1,000,000 vertices. So `protectedVertices` would count it in every view.
3. Correct its section 2.7, which declares "the over-budget latch" unchanged. If its rows do not count, the latch's sum gains one exclusion; if they do, the latch acts otherwise in nearly every view.
4. Choose the settlement, with one test (a cut tile in view, the statement's rows held, the view's own tiles below the fraction: the tile is asked for) and a mutation of its own.
5. Read its section 2.4 and S7 again. `cut-by-budget` is asked for again while the flag is down, and the flag is now down at more plans. So the statement, which gives way to tiles by its Amendment 2, can run again more often.
6. Read again its gap that a tile in view may be cut while held rows outside the view stay.
7. It is a scope addition (class 9), declared before that code. The note at ADR-028 for that piece names this one.

**The settlement I would take: its rows do not count.** They still take room, so a cut tile may be asked for and cut once a move; the line is then true, and nothing already drawn is dropped. "Give way" would break its claim C2, that the rows stay. "Declared with figures" would bring this fault back almost whole on such files. The cost to declare: with 1,000,000 vertices held, a view of about that size asks and cuts at each move.

**The larger map.** Its ask must go through `handleViewportChange`, never straight to the manager, so that the flag is judged. It adds a request that no move of the user causes, so it must restate C3 for itself: one plan for one reported size, never from a plan's or a load's end, so that no loop can form. It reads orders 21 and 22 again. At or above the fraction it asks for nothing and the budget line stands; the form must say so rather than promise that the ground fills. It names the band, which its extra plan can meet by raising the flag over a load in flight. It says what the line reads where the bounds on tiles leave added ground out.

## 11. The sights and section 2.6
**Section 8:** sights 1 to 12 clear, by the diff. Sight 13 clear by the filed times: the base run was on main before the first product commit. Sight 14 clear: the range lies on this branch alone.

| Section 2.6 | At HEAD |
|---|---|
| 1, the band | true |
| 2, the look | two corrections. The run measured 1,047,351 vertices, not about 900,000. And "stays cut until the look is out of view" is untrue: at b2 the look was still protected whole and the area filled |
| 3, the covering piece | true |
| 4, one large feature | true |
| 5, a boundary feature | "the next move asks for the tile again" should read "the next plan that covers the tile asks for it again" |
| 6, just below the fraction | true |

Words for point 2: "A view whose tiles bring the sum to the fraction stays cut until the protected sum falls below it. In the head run the look held 1,047,351 vertices." Both corrections can join the amendment of answer 5.

**Did a run meet either?** The band: no. The look's protection (point 7): **yes in part; it goes to the advisor** (ADV-2026-12-26-62 item 4). At b1 in both kinds of try and at the nine small pans, 15 plans in all, the sum was at or above the fraction, and less the look about 952,600, below it. One notch more filled the area each time, so stop 5 was not met. The print does not say how many of the look's vertices lie in the view, so "only because of the look" is arithmetic, not proof that the view needed less.

## 12. The human's three rules
- **Opening a tool does not move the map:** not touched. Nothing here writes a camera or opens a tool.
- **Scrolling does not change a control that is not open:** not touched. The wheel plans tiles as before; only what is loaded and the status line can differ.
- **An operation says which records it uses:** not touched. No operation and no button.

## 13. Posture
Posture (a): changes nothing. No grant, socket, predicate, credential or log rule of docs/09 is met.
Posture (b): changes nothing. The same request goes over the same channel with the same ticket and origin rules, for tiles that were not asked for before. ADR-020 is Accepted; ADR-019 is still Proposed and binds nothing.
Posture (c): changes nothing. No command, no new call of the page, no file under `capabilities/`.

## Findings
1. **Correctness, blocking, words only.** Form, section 2.5, the two rows on the endings. Evidence: `applyTileViewportContext`, `onCameraChange`, `fillActivity`; head run 15 of 21. Correction: answer 5. No re-gate.
2. **Documentation, before the merge.** The comment at the return of `applyTileViewportContext`. Correction: answer 9.
3. **Documentation, before the merge.** Form, section 2.6, points 2 and 5. Correction: answer 11.
4. **Documentation, before the note is committed.** Section 2.8: one clause untrue, two incomplete. Correction: the note in answer 8.
5. **Evidence, not blocking.** CA7's `hasHeadroom` half is shown by no result. The closing amendment says so.
6. **Architecture, not blocking.** One tile that holds the fraction cannot be helped by a zoom in. The same on BASE; named in the note.

## What goes to the advisor
- The amendment of answer 5, with the case of neither ending.
- The look's protection, met at 15 plans, for a grade.
- The note, whole, and the two corrections of section 2.6.
- The 4 showings where a sentence is untrue, all on BASE. The one-tile case and "the render budget is full" with room left may not yet be on the human's list.
- Gate line G: the settlement "its rows do not count".
- Whether K3 gets its one sentence.

## Files read
**At HEAD,** under `D:/wt/read-cutarea-1966876b/frontends/shell/src/`: `residency/candidateArmSession.ts`, `residency/residencyStatus.ts`, `streaming/tileViewportStreamManager.ts`, `canvas/tileResidentSet.ts`, `canvas/tileIngest.ts`, `canvas/tileGridConstants.ts`; `canvas/WorkingCanvas.tsx` and `canvas/viewportBbox.ts` in part; `canvas/limits.ts`, `diagnostics/renderTrace.ts` and the tests through the diff.

**In MAIN,** `D:/wt/read-main-e5e05293/`:
- The form, whole. The covering form: sections and Amendments 1 and 3 whole; Amendment 2 whole.
- ADV-2026-12-26-33, -46 and -62; both form gates; the joined paper; the run of record; the clause signing for the release branch.
- docs/01, docs/09, ADR-006 and ADR-028 whole. ADR-010 rules 5 to 7. docs/08 by search. The status lines of ADR-019 and ADR-020.
- The lines of `KNOWN-LIMITATIONS.md` and `frontends/shell/MANUAL-WALKTHROUGH.md` named in answer 9.

**In `D:/wt-data/cutarea-bgate-1227/a`:** diff, counts, log, worker and head-run reports whole; the base-run report to its driver's diff. In `D:/wt-data/cutarea-build-1227/t`, the base run's try and window lines.

**Not read:** the head run's logs; the driver's own bytes; the end of the base-run report; the rest of docs/08, ADR-010, ADR-019 and ADR-020.

REPORT PATH: state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-is-asked-for-again-build-gate-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged.**
