VERDICT: PASS WITH NOTES — v0.2 twin 5 at bad0096c2, architect: beyond the approved piece nothing; rows of 2.2 right 19 of 19; orders walked 18, complete said wrongly beyond comment (b) in 2; untrue clauses: the note 0, comment (b) 2, item 110 1; other items made untrue 0; the list of what differs from main lacks 7; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/v0-2-the-line-reads-the-view-shown @ bad0096c2fe36a06fbbfd59cecf48e741f650b39, whole range from 03ac70f5cbaffb59cf384c5bc53a38c67ea138ba.

I read only and ran nothing. Every run named below is the worker's or the tester's, by their reports. The two orders beyond comment (b) lie inside the same request window as (b). Ordinary use does not reach them, so AUTONOMY section 31 keeps them from blocking.

## 1. What the human approved

- ADV-2026-12-23-37 item 1 names five pieces; item 4 says nothing else of main goes in. The diff holds the fifth and nothing beyond it.
- Seven files: four product files (65 lines, added plus removed) and three test files. I compared them with the piece's diff.
  - `App.tsx` and `tileGrid.ts`: the changed lines are the piece's.
  - `residencyStatus.ts`: comments only, the piece's.
  - `candidateArmSession.ts`: the piece's lines but for section 2.1's two places. They are (a), the `outcome.overBudget` term with its end comment and the first sentence of the `lookRowsLetGo` doc comment, and (b), the five-line comment.
- Nothing of section 0.3 is carried. Main's look generation, `keepCamera`, the second plan, the count of rows not yet held and the first-look guard are all absent.

## 2. The repair on this branch, D1 to D19

All 19 rows are right, and the repair stands without the pieces of main it was built beside. D16 I take from the form and its amendment; the rest I read.

| Row | Read at the base | Holds |
|---|---|---|
| D1 | `shownViewportBbox` | yes |
| D2 | `onResize`, `viewportAfterResize`; an automatic fit clears `lastQueriedRef` | yes |
| D3 | `lastCoveringTileKeys`, `coveringIndexRanges` | yes |
| D4 | one wait, `pendingViewportChange`, `settledState` | yes |
| D5 | `issueUntiledQuery`; the recovery after a refused Apply asks for an area | yes |
| D6 | a cut look batch always raises the over-budget flag | yes, more cautious |
| D7 | `planTileEviction` also lists an entry with no row | needs line (a), which is there |
| D8 | the terminal's `wasCurrent` compares the handle alone | yes, with (b) |
| D9 | a refill calls `resetFitForNewGeneration` with no camera kept | yes; A3 rewritten |
| D10 | one plan per camera change | yes |
| D11 | rows already held are counted | yes; V18's cap is 8 |
| D12 | `isTileWhole` answers no for a tile that lost rows | yes |
| D13 | `failedCoveringTerminals` is read before the new clause | yes |
| D14 | twin 4's block on `outcome.cameraFitted` | yes, and needed |
| D15 | the order in `emitResidencyStatus` | yes |
| D16 | the engine has no NaN setting | yes, untouched |
| D17 | `KNOWN-LIMITATIONS.md` ends at item 107 | yes |
| D18 | ADR-028 ends with twin 4's note | yes |
| D19 | `App.colour.test.tsx` holds the helpers | yes |

**Seam, canvas to App to session:** `viewShown` has its product caller, `tellSession` in `App.tsx`. A1 to A4 run the real App, canvas and session. No interface is imagined.

## 3. The complete sentence

| # | Order | Result by the code |
|---|---|---|
| 1 | First load stopped | Not `wasCurrent`; `lookDeliveredAll` stays false; no exemption |
| 2 | Failed | Written false |
| 3 | At its row limit | False, and the entry is partial |
| 4 | Refused | The recovery look carries an area: false |
| 5 | A lost row | The entry is not complete: none |
| 6 | A cut batch | Line (a): none |
| 7 | Entry let go during the look | Check before the batch, or the evicted keys: none |
| 8 | Entry let go after it | Rows seen and no entry: none |
| 9 | A fit | Planned at the look's end, or by twin 4's wait |
| 10 | Change of size during a load | Nothing said until rest, then judged by the box shown |
| 11 | During a wait | `shownBox` outlives the plan of the smaller box: not loaded (V6) |
| 12 | During a move | A new query clears `shownBox`; inside the area it is judged |
| 13 | A refill | As an open |
| 14 | A Cancel | `hasPlanned` false: `viewShown` sends nothing |
| 15 | A second Apply | `reissueUnrestricted` clears both variables |
| 16 | The moment before the new stream (item 68) | **Can read complete wrongly** |
| 17 | A canvas of no size | Nothing told; the next size corrects it |
| 18 | Twin 4's order | See below |

**Is comment (b)'s case the only one?** The window is; the route is not. Two more orders exist inside it:

- **R-a.** The earlier look's Completed end, with no plan yet in the new generation, itself plans the shown view: the first-look block in `issueUntiledQuery`'s `onTerminal` calls `handleViewportChange`. If the new look then never starts, a larger map keeps the complete sentence. It needs no fitted view, no wait and no later move.
- **R-b.** Two reissues overlap, and the older look's stream is set up last. It overwrites `untiledStreamHandle`, so the newer look's own end is not `wasCurrent` and does not write the variable again.

**Can an ordinary user meet one?** Not in ordinary use. Each needs an end, or a late answer, inside the new look's own requests. In every other order the complete sentence is not said over a cell outside the last cover whose rows are not held.

**Can line (a) ever give the exemption?** No. It only sets `lookRowsLetGo` to true, and that variable only enters `lookDeliveredAll` negated.

**The order twin 4 left** (ADV-2026-12-26-05 item 10). A status sent between the fit's `onViewShown` inside `pushTileBatch` and twin 4's block in `ingestAndMaybeEstablishFrame` cannot say that all features are shown, and cannot say anything untrue, in any order.

- In a batch of the look, the guard in `onBatch` means `untiledStreamHandle` still names the running stream.
- In a tile's batch, that tile is still tracked, so `manager.trackedTileCount` is above zero.
- Either way `settledState` answers not settled, so neither the complete, the not-loaded nor the failed sentence is sent.
- What can go out is the over-budget sentence, when `manager.overBudget` already holds and the end of the same call would say it again; or `candidate-fill-progress`, which clears a standing sentence; or nothing.
- After a Cancel, and before the first plan, `hasPlanned` is false and nothing is sent.
- The block and the closing `emitResidencyStatus` follow in the same synchronous turn.

## 4. ADR-028's note

| Clause (paraphrase) | On the branch |
|---|---|
| Trigger: Amendment 2's reopen condition was met in two app runs | True, as a pointer to main's records |
| The named piece answers it | True |
| Complete also needs every shown cell in the last cover | True: `isFillComplete`, `shownViewIsPlanned`, `coverContains` |
| Not where the first look asked for no area, ended clean below its limit and is whole | True, with line (a); the declared case aside |
| Else the not-loaded or the failed-load sentence | True: `emitResidencyStatus` |
| Complete comes back when the view is inside the cover again | True: V1, V15 |
| No request added; latch, protection, cover, fit and order unchanged | True: none is in the diff |
| What is left: ground not asked for; the sentence past the data's edge or over held tiles | True |
| During a move the standing sentence stays, unless the size changes | True |
| Class 1, no wire change, no speed claim | True (ADR-006 class 1) |
| Reopen clause | True as a rule |

- **On the reopen clause,** I say what ADV-2026-12-24-48 item 4 says. The clause names the defect. The declared case, with R-a and R-b, is a known way to it inside one request round trip. A run that meets it is a finding with a piece of its own.
- **Contradictions:** none with the Decision, Amendments 1 to 4, or the notes of twins 1, 2 and 4.
- **After the later merge** main's text stands alone: it holds this note and three later ones after the same history.
- I sign the note clause by clause. I could not compute the two hashes or the blob.

## 5. The clause tables

**Comment (b)** (not the human's wording)

| Clause | Verdict |
|---|---|
| An earlier look that ends before the new look's ticket is read as current | True, but narrow: the handle changes only after the attach too |
| It can set this | True |
| The new look's own end writes it again | **Untrue in R-b** |
| A stopped look, or one that never starts, does not | True |
| Once a fitted view is then planned, by the wait or a later move | **Not whole: R-a** |
| A larger map can keep the complete sentence | True |
| It needs that end inside one round trip | True |

**Item 110** (the advisor's wording), read as form section 2.4 composes it

| Clause | Verdict |
|---|---|
| Title | True |
| In item 39's cases and a few others, nothing new until a pan or zoom | True: `viewportAfterResize`, `lastQueriedRef` null |
| Over ground outside the last area, the sentence can show | True |
| The app does not check whether features lie there | True: cells alone |
| It can show over loaded ground, after a filter or a refill and an early move | True: a fit replaced a wider plan and its tiles are held |
| It does not show for a whole first load under 10,000 | True only with the item 98 exception, which the form orders in |
| A small pan or zoom loads what is missing, and the line then speaks of the whole view | **Untrue near the budget** (items 97 and 98) |
| Back at the size it had, the earlier sentence returns | True: V1, R6 |
| How found, and "v0.2.0 does not say so there" | True once this is in what is tagged. A fresh open has no earlier look, so the declared case does not touch it |
| Source comment, the piece's with four changes | True. It should name R-a and R-b with (b) |

**The other items on the branch.** None is made untrue.

| Item | After this twin |
|---|---|
| 7 | True: it quotes sentences the line can say |
| 39 (the human's) | True: no request is added |
| 56 | True: over budget, failed and not loaded keep their order |
| 64 | True, and truer: the line now judges the view shown |
| 68 | True: `lastCoveringTruncated` still refuses complete, and the exemption does not lift it |
| 77 | True: the complete sentence can still show |
| 97 | True: tiles not asked for are not whole |
| 98 | True: its effect here is item 110's exception |
| 101 | True: refused tiles are not whole, whatever the exemption says |
| 102, 107 | True: the failed-load sentence is decided first |
| 103 | True: untouched |

**Walkthrough:** K2, K3, L1, L5, L6, M7, M15 and M16 judge the line after an open, a zoom or a pan. V2 to V4 follow a zoom and record the strip, not the line. V6 opens the file again and then resizes, but records only the strip. No row is made untrue.

## 6. What still differs from main after all five

I compared titles, openings of paragraphs and the items named here. I did not compare every paragraph to its end. The form's list is right as far as it goes. It lacks seven, all known to stand on the branch and to be otherwise on main:

1. **A Cancel pressed inside the short wait after a move or a fit does not hold.** On the branch `relinquishFill` leaves the wait running; on main it calls `cancelViewportDebounce` (pull request 492). No item on the branch's list has this in its own text; only item 64's source comment does.
2. **Why a load failed is not told on the map, in the strip or in the Console** (branch 102 and 56). Main shows a report (main 107 and 113).
3. **A second save can show nothing** (branch 99). Repaired on main.
4. **After a reload the project stays held** (branch 100). Repaired on main.
5. **A row whose stored box holds NaN can be left out of an area** (branch 77). Main changed this part (main 90).
6. **`publish-bundle --audit-show` refuses a whole log over one byte** (branch 91). Repaired on main.
7. **Dates are shown on main** (main 112). The branch does not have that piece.

- **Same item, other number:** branch 77 is main 90; branch 93 is close to main 114.
- **Cannot say:** branch 92, 94, 96, 101 and 103 have no item of that text on main. I did not establish whether main repaired them.
- **Also changed in words:** item 61, which follows from the Colour by difference already listed.

## 7. The amendment

Amendment 1's six rows are right and whole, in what I could check.

- The base is as named, the blobs match the diff's, and the twelve facts and D1 to D19 read as it says.
- Item 6 is answered in section 3.
- The hashes and sizes of R6's files I cannot check without a shell.
- Still owed in the closing amendment: the class 8 line for `App.viewShown.test.tsx`, 346 lines against 340 (ADV-2026-12-24-48 item 9).

## 8. Block on sight

| Sight | Result |
|---|---|
| 1 Another change of main | Clear |
| 2 A merge of main, another base | Clear: two commits on the named base |
| 3 The protocol's literal | Clear |
| 4 A shown string | Clear |
| 5 Dependency, workflow, Rust | Clear |
| 6 A product line that differs | Clear: only (a) and (b) |
| 7 A request, plan or camera write on a size change | Clear: `viewShown` only judges and emits |
| 8 The exemption decided elsewhere; an early loop | Clear |
| 9 No caller, or a stand-in | Clear |
| 10 A file outside section 7 | Clear |
| 11 A test line that differs unnamed | Clear: A3, V18, V21, D19 and the headers |
| 12 OBSERVED lines | Clear: they name 7a440509f |
| 13 Markers, drivers, logs | Clear |
| 14 Items 108, 109, item 39's sentence | Clear |
| 15 Words not ruled | Clear: none on the branch yet |
| 16 Tag message, release notes | Clear |
| 17 Words on v0.2.0's fault | Clear in the diff |
| 18 "Gone in every case", speed | Clear |

**Can the changed tests fail?** A3 fails under M4 and V21 under M22, each at its last sentence. V18 fails under M19b only at its set-up line. No mutation reddens V18's last sentence; form section 4.4 says so.

## 9. The PR body, the tag message, the release notes

**The body** is plain, and it tells the worker's runs as the reports have them. Before the merge it must change in these places:

- The bold draft line: the runs in the app exist now.
- "What was run" lacks R6 and R7. The tester reports the fault at steps 2 and 4 on the ground, the head's table held in 3 of 3 for each driver, no request sent by a change of size, five suites green, and the changed display scale not made.
- The first paragraph is too wide: a file whose whole first load stays below 10,000 rows keeps the complete sentence, rightly.
- **"After a Cancel and then a move" is under the wrong heading.** On main at 01dd4dee9 that node is still proposed, and main's ADR-028 note says the fault stood before its change. It stands on both branches.
- The list of differences omits section 6's seven and the form's items 85, 95, 104, 108 and 109.
- "Both build gates will say so" becomes what they said, once both are filed.
- Item 110 and the note are named once they are in, with nine files in all.

**The release notes,** ADV-2026-12-21-01, fence N. One sentence no longer fits with all five in, and it is the third twin that breaks it:

- Under "Since v0.1.0", verbatim: "A file with no `id` column now opens." A file with a column of its own named `file_row_number` and no `id` column is now refused (item 106).

Two more for the advisor, not untrue as they stand:

- The section "How it was checked" says the sittings ran to 2026-12-16. All five repairs came after, so no sitting saw them.
- "The other faults found while this release was walked through are in KNOWN-LIMITATIONS." By titles I found no item on the branch for the Cancel inside the wait, or for the Cancel followed by a move. Whether either was found at a sitting I did not establish.

**The tag message,** fence T: every sentence still fits.

## 10. The human's three rules of 2026-12-17

1. No operation, count or button changes: **kept.** Only when the line says which of its existing sentences changes.
2. Scrolling changes no control that is not open: **kept.** No control is touched.
3. Opening a tool never moves the map: **kept.** Opening a region changes the map's size; the session is told the box; `viewShown` reads it and writes no camera.

## 11. Posture

Judged from the diff, by the files and calls it touches. I did not open docs/09, ADR-019 or ADR-020 for this.

Posture (a), docs/09: changes nothing. No permission, path, network or audit code is touched.

Posture (b), the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. No mint, attach, ticket, origin or socket line is touched, and no request is added.

Posture (c), the page's calls, its commands and `capabilities/`: changes nothing. The diff holds no page command, no new call and no capability entry.

## Findings

| # | Class | Finding | Evidence | Blocks |
|---|---|---|---|---|
| F1 | Correctness, taken under AUTONOMY section 31 | Comment (b) names one route of three | The first-look block in `onTerminal`; `untiledStreamHandle` in `issueUntiledQuery` | No |
| F2 | Documentation | Item 110 needs the item 98 exception and a limit on the pan-or-zoom clause | `ingestAndMaybeEstablishFrame`, items 97 and 98 | No; words below |
| F3 | Documentation, must fix before the merge | The body's list: one entry misplaced, seven missing, the runs out of date | Section 9 | No |
| F4 | Documentation, must fix before the merge | Class 8 for the App test file goes into the closing amendment | `numstat.txt` | No |
| F5 | Evidence | V18's last sentence has no mutation behind it; disclosed in the form | Form section 4.4 | No |
| F6 | Evidence | The tester's build logs lack the `date -u` lines section 5 asks for; the R6 and suite logs have them | `tester-report.md` | No |

Architecture: none. The notices-test time limit was not met in the reports I read.

## Corrected words

**Comment (b),** in place of the five lines; not the human's wording. Under AUTONOMY section 31 the worker applies it with no re-gate.

```text
On release/v0.2 an earlier look that ends before the new look's stream is set up is read as the current one (KNOWN-LIMITATIONS item 68) and can set this. The new look's own end writes it again, but not when a Cancel stops that look, when it never starts, or when an older look's stream is set up after it and takes its place. A view that is then planned, by the earlier look's own end, by the wait already running or after a later move, can keep the complete sentence on a larger map. It needs an end or an answer inside the new look's own requests: declared, not repaired.
```

| Clause | Code |
|---|---|
| before the stream is set up | the handle is written after `viewportQuery` and `dataPlaneAttach` |
| an older look takes its place | that late write of `untiledStreamHandle`; then `wasCurrent` is false for the newer look |
| planned by the earlier look's own end | `handleViewportChange` in the first-look block |
| the wait, a later move | twin 4's block; `onViewportChanged` |

**Item 110's paragraph,** a proposal; the advisor's to rule.

```text
In the cases item 39 names, and in a few others, a larger map asks for nothing new until the next pan or zoom. When the larger map shows ground outside the area the app asked for last, the line can then say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The app does not check whether features lie on that ground, so the sentence also shows when the map was enlarged past the edge of the data. It can also show where the added ground is in fact loaded: after a filter was applied, cleared or changed, or a new Colour by column made the map load its features again, and the map was panned or zoomed before those features arrived, the map can still hold ground from before it fitted itself. The sentence does not show for this reason where the app's first load asked for the whole file, came to its end with fewer than 10,000 features that pass the filter, and the map still holds them all. Near the render budget it can show even then, because the map counts rows it already holds again and can take such a load for one that was cut short (item 98). A small pan or zoom loads what is missing, and the line then speaks of the whole view; near the render budget it can load less (items 97 and 98). Making the map smaller again, back to the size it had, brings the earlier sentence back.
```

The two added clauses stand on `outcome.overBudget` in line (a) with D11's count, and on D10's paused plan. The title and the line on how it was found stand as the form has them.

**For the body, "What still differs from main",** added entries. The entry on a Cancel and then a move goes under a line that says it stands on both branches.

```text
- A Cancel pressed just after a move, or just after the map fits itself, does not hold: the filling starts again by itself. Main repaired this.
- When a load fails, the app does not say why on the map, in the strip above it or in the Console (items 56 and 102). Main shows a report.
- A second save can show nothing (item 99), and after a reload the project stays held (item 100).
- A feature whose stored bounding box holds a value that is not a number can be left out of an area it lies in (item 77). Main changed how it reads these.
- A decimal column of precision above 38 can read wrong (item 104), and a folder named like a column can replace that column's values (item 85).
- After Open project, the Filter section can say "Applied:" over an empty map (item 95).
- Main says when a file's geo metadata repeats an entry or a key, gives a column's own name beside the shown one, and shows dates. This branch does none of these.
- `publish-bundle --audit-show` refuses a whole log over one bad byte (item 91).
```

## To the advisor, in one place

1. Comment (b): the wider words, or the comment as it stands with R-a and R-b recorded in item 110's source comment.
2. Item 110: the paragraph above; its comment names (b), R-a and R-b.
3. ADR-028's note: signed clause by clause; the branch can take it.
4. The release notes' sentence on a file with no `id` column, and the silence on sittings before the five repairs. The branch's README has the same sentence near its top.
5. Whether the Cancel inside the wait and the Cancel followed by a move need items on the branch.
6. The body's list, and branch items 92, 94, 96, 101 and 103, whose state on main I could not settle.

## Files read

- **Whole:** the diff, numstat, log, the worker's and tester's reports and the PR body in `D:/wt-data/twin5-bgate-1224/a`; the twin's form with its amendment; ADR-028 on the branch; ADV-2026-12-23-37 and its approval; ADV-2026-12-24-21 and -48; ADV-2026-12-21-01.
- **In part, on the branch without the twin:** `candidateArmSession.ts`, `WorkingCanvas.tsx`, `tileIngest.ts`, `tileResidentSet.ts`, `App.tsx`, `residencyStatus.ts`, `viewportBbox.ts`, `tileViewportStreamManager.ts`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`, `README.md`.
- **In part, on main:** the piece's diff, ADR-028's end, `KNOWN-LIMITATIONS.md`, `candidateArmSession.ts` and `PLAN.yaml` by search.
- **Folders listed:** `D:/wt-data/twin5-bgate-1224/a`; by name pattern, `state/directives`, `state/consults`, `state/consults/gates` and `governance/forms/frontends` on main, and one source folder on the branch.

## Not read

The two form gates (found, not opened); the reviewer's build gate; docs/09, ADR-019 and ADR-020; the twin's checkout itself, since the diff and the base were enough; most limitation paragraphs to their end.

## Departures from the brief

- I searched main's `PLAN.yaml`, some of main's shell sources and one directive outside the named list (ADV-2026-12-21-19), and the branch's `README.md`, to settle sections 6 and 9.
- Two searches printed more than the tool shows. I did not open the saved copies; I cut the searches and made them again. A few reads printed long lines of limitation comments.
- I kept no clock, so I cannot say whether the 75 minutes held.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged (24173 bytes, sha256 f1791ccf1e226ea97952bf18885cc3b2a558a6d27ceedde89c6fef58a6a098e0).*
