VERDICT: PASS WITH NOTES — v0.2 twin 5, form gate, reviewer: blocking 3 (closed by six of the pairs); corrections 17; rows of 2.2 right 19 of 19, a place missed 1; orders that end in an untrue line 2 (both need one request round trip); wrong versions the tests let through 4; mutation sets right 21 of 22; clauses untrue 1; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-1.md (sha256 af6eba33e53cb99c76b9735307ad1598c94e907d952ce7886c53f6710d3f95cf) against release/v0.2 at 514f9e11 with twins 1, 2 and 4 (trial merge 07299010954; with the piece, tree 96ebf75d0)

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-5-the-line-reads-the-view-shown-form-gate-reviewer.md

**Every test or mutation outcome below is a PREDICTION by reading.** Nothing was built or run. Commit the form with the pairs; no redesign.

## What blocks

1. **Evidence: R6's named driver makes five of its six steps.** The driver e7acd483… (26,440 bytes) ends at the drag; its table has steps 1 to 5. The filter step of the piece's run was made by a second driver, `drive3b.mjs` (28,583 bytes, sha256 1f75efad…), in one try at the head. A hash check of e7acd483… alone would pass, and the last row of R6's table would have nothing to make it. Pairs R10, R11, R15.
2. **Evidence: A3 does not prove its new name.** In the piece's A3 the map never moves between the open's fit and the refill. A second fit then gives the same box, so "the map fitted itself to the refill's data" would pass with the camera kept. The map must be panned first. Pair R13.
3. **Correctness, words: a corrected sentence of main is carried uncorrected.** Pull request 480 took the Colour by example out of the first sentence of main's item 110; §0.3 answers "No code" and §2.4 keeps the old sentence. On this branch a refill fits the map again, which is a case item 39 already names, so the example is not one of the "few others". The behaviour it states is true. The words are the advisor's, not the human's. Pairs R2, R7. ADV-2026-12-24-21 item 15 keeps the fenced paragraph (paraphrase), so this also goes to the advisor.
   - Clause check: "in the cases item 39 names": true (D2). "in a few others": true; a filter that no row matches clears the last-asked area and no fit follows, and a map made smaller then larger inside an area reported but never planned asks for nothing. "until the next pan or zoom": true.

## 1. §0.1 to §0.3

- **The run's table** agrees with the tester report figure by figure: 38370, 31428, 55 of them 54, 72593, 38374, 34219, 0, 80518, 115; three equal tries at 514f9e11.
- **Commits:** all nine are placed. 08baf03d0 is not only main taken in: it also holds hand edits of two source comments and the number 110, which b0fc9cfe7 stands on (R1).
- **Later commits of main:** 466 corrects nothing of this piece. 480 does (above). 478 is not listed and touches only items 111 and 112 (in R2).

## 2. §2.1

- **Line (a) can happen.** Near the budget: the look's batch is cut whole and leaves an empty entry; a tile's batch lets it go; the look's next batch starts a whole entry. The condition catches it. It also catches a case the form does not name: a look whose only batch was cut whole and then let go, which would pass as a look with no row.
- **Over-caution.** A look that kept every row loses the exemption only where the plan said over budget and letting go then made room after all. That needs a move during a refilter's look near two million vertices. A small file alone does not reach it.
- **Comment (b)** is true but too narrow, and so is §1's bullet. Two orders:
  - A Cancel inside the 120 ms wait that already holds the fitted view: `relinquishFill` does not stop that wait, its plan runs, and no later move is needed.
  - No Cancel at all: the new load never starts, because its request and the retry fail.
  - Both need the old load's end inside one request round trip. By `governance/AUTONOMY.md` §31 they are named and do not block. R3, R5, R6.
- **The place missed:** the comments on `lookRowsLetGo` and at the end of the code line speak only of rows let go. With line (a) the variable also holds a cut. §8 item 6 and R5 would forbid correcting them. R4.

## 3. §2.2

| Rows | Result |
|---|---|
| D1 to D5, D9 to D19 | right |
| D6 | right; the canvas's budget check reads only the cover's cells, so a cut look does not hold the flag up once a plan fits |
| D7 | right; the second case above belongs with it |
| D8 | right; its declared case is wider (R3) |

- Nine rows differ, as the form counts.
- No twentieth row changes the product. D5: a refused Apply asks for the last reported box, which can still be none; it then asks for no area.

## 4. The sentence

- I found no order in ordinary use that ends in the complete sentence over ground not asked for, beyond what the form names. The two orders above are the only ones.
- None ends in the not-loaded sentence for good: any reported move clears the shown box and plans.

## 5. §4

- **V21** can be set up with the rig. Without line (a) the look's entry reads whole and the exemption stands, so it fails at its last line for the reason given.
- **V18** is right at cap 8 and not at 7: a tile's repeat of row 1 counts 4 and 4. The look's partial mark does not hold the budget flag up, since only cover cells are read.
- **Mutations.** All sets are right but one: V21 asserts that an over-budget event came, so M19b reddens V21 too (R14). M17 is right: "not outside" differs from the true form only for a value that is not a number.
- **R1:** 19 red and 9 green, 28 in all, is right.
- **§3 is wrong on V20a:** it does not lower the cap (R9). Three comment places in the session's test file name which tests raise the limit or lower the cap; V21 must join them, and §8 item 11 would block that as drafted (R12).
- **Wrong versions the tests let through.** All four are gaps of main's own tests, so no change is asked:
  1. `lookRowsLetGo` not cleared at a reissue (a later whole load loses its exemption; cautious only).
  2. `wasCurrent` left out of the line that sets `lookDeliveredAll`.
  3. App tells the session without its dataset guard.
  4. `viewShown` without its check for a stopped session.

## 6. §5

- **R6.** With the second driver all six steps are made. The table lines give the line, in view, drawn, not drawn, and requests since the step before, which is what §5 needs. Both drivers assert nothing and end with exit 0 whatever the line said (in R15). "Two of three tries is a failure" can be read as allowing one bad try (R16).
- **R7.** The five commands exist on the branch and take no required input from the environment. They read nine fixtures from the main checkout's folder, and all nine are there: `100k-happy-path`, `filter-zoned`, `no-crs-refused`, `no-id-column`, `string-id-refused`, `absent-crs-contradicted`, `multipolygon-f1`, `point-p1`, `line-l1`. None asserts the complete sentence after a change of size. For the brief: `selection` reads the audit log from its default place unless `SPATIAL_IDE_AUDIT_LOG` is set.
- **Stops:** each can be reached and decided, with R10 to R16 in.
- **Workflows this pull request starts:**

| Workflow | Jobs |
|---|---|
| product-ci-shell | typecheck, build and tests; the installer build. Both on Windows |
| governance-ci (by the ADR's path) | plan; cfg boundary |
| dco, exposure-scan, ported-notices | one job each |

  Not started: product-ci-rust (it holds the macOS job), product-ci-viewer, rust-fmt, the two spike workflows, pages, release-artifacts. The form's paragraph is right.

## 7. §2.3 and §2.4

- **The four hashes resolve,** by script: the heading's 147 bytes and the title's 164 and the paragraph's 1130 in ADV-2026-12-24-01; the note's 2339 in ADV-2026-12-24-10.

| The note's clauses (paraphrase) | On the branch |
|---|---|
| Trigger; the named piece; at rest needs the cover | true |
| Not needed after a whole first load | true with line (a), but for §2.1 (b) |
| Else not loaded or failed; comes back in the cover | true (`emitResidencyStatus`, `shownViewIsPlanned`) |
| No request; what is left; during a move; class 1 | true |
| Reopen | true as a rule; §2.1 (b) would meet it |

| Item 110's clauses (paraphrase) | On the branch |
|---|---|
| Colour by as one of a few others | **untrue as an example** (R7) |
| Not-loaded over ground not asked for; no check for features | true (`shownViewIsPlanned`) |
| Loaded ground after a filter or a refill and an early move | true (`resetFitForNewGeneration`, held tiles) |
| Not shown after a whole load the map still holds | true, but for a corner near the budget where held rows are counted again (item 98); R8 names it in the comment |
| A small pan loads; the earlier size brings the sentence back | true |
| Found line | true. It speaks of the run's own case, and does not say that v0.2.0 is tagged |

- **The number.** Written 110 after 107, it does not render as 110. The file's numbers run on inside one list; by my script it shows as 93 here and as 94 on main. The file already does this from item 64 on, and uses a comment line at column 0 where a number must hold (items 42, 44, 51, 54, 85, 104). So the two branches share the number in the source text only.
- **Other texts.** QUICKSTART section 3 and item 7 quote the sentences and stay true. Walkthrough rows K3 and M7 judge the line after an open or a zoom; U6, V3, V4 and Y3 change a size and judge no line. None becomes untrue.

## 8. What still differs from main

Main has these otherwise and §9 step 7 does not name them. I compared the texts, not each code path (R17):

| Topic | Items |
|---|---|
| How the Console keeps its rows | 67 |
| Session history and recovery | 70, 76 |
| The choice of row position at open | 3 |
| The export's dialog and row counts | 5, 8, 42, 66 |
| "Applied:" over an empty map | 85, 95 |
| Wide decimals, NaN in a filter | 104, 105 |
| A moved data file | 73 |
| Two `geo` keys; the file's own names | main's 108, 109 |

Items 91 to 103 stand on the branch alone.

## 9. §7 and the four questions

**§7:** the sums are right. The piece's figures are session 37 (41 with comment (b)), tileGrid 10, App 9, residencyStatus 4, App tests 329, session tests 684 and about 31 for V21, tileGrid tests 19, ADR 5, limitations 5. My pairs fit the ceilings.

1. **Line (a) with V21 and M22: yes.** Without it the note's clause on whole rows is untrue here.
2. **Declare §2.1 (b), no code: yes,** with the wider words. It needs one round trip, and item 68's repair is another piece.
3. **Number 110: yes,** with the corrected first sentence. The number is main's; only the source text shows it.
4. **V18 at cap 8: yes.** At 7 its own first open is not complete.

## 10 and 11

**The tag:** no word of the form says that v0.2.0 is tagged or released.

**Posture**
- (a) docs/09: changes nothing.
- (b) how the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) what the page may call, or `capabilities/`: changes nothing.

## Corrections

None changes a word of the human's.

**R1** — §0.2, the row of 08baf03d0 — NOT BLOCKING
OLD
```
| 08baf03d0 | main taken in | **no** |
```
NEW
```
| 08baf03d0 | main taken in, and by hand in the same commit: the two source comments split and reworded, and the item's number 110 | the merge, **no**; the two comments and the number, yes, as b0fc9cfe7 has them |
```
**R2** — §0.3, the row of pull request 480 — BLOCKING
OLD
```
| pull request 480, merge 214af36f9 (item 39's added sentence, and the first sentence of main's item 110) | No code. | **No.** Item 39's added sentence does not go to this branch (ADV-2026-12-24-21 item 15). |
```
NEW
```
| pull request 480, merge 214af36f9 (item 39's added sentence, and the first sentence of main's item 110) | No code. **It corrected one sentence of this piece:** the first sentence of the item's paragraph no longer gives the Colour by refill as an example. | **The corrected first sentence, yes** (§2.4). Item 39's added sentence does not go to this branch (ADV-2026-12-24-21 item 15). |
| pull request 478 (items 111 and 112, `KNOWN-LIMITATIONS.md` alone) | No. | No. |
```
**R3** — §1, not covered, the first bullet — NOT BLOCKING
OLD
```
- **a filter change made while the previous first load is just finishing, and then a Cancel** (item 68's moment, row D8). The earlier load's end can be taken for the new load's. If a Cancel then stops the new load, and the user moves, and the map fits itself to a tile's data, and the map is made larger, the complete sentence can stand over ground not asked for. It needs that end inside one request round trip. It is no worse than on the ground, and the source comment names it;
```
NEW
```
- **a filter change made while the previous first load is just finishing, and then a Cancel or a new load that never starts** (item 68's moment, row D8). The earlier load's end can be taken for the new load's. If the new load then never ends by itself, because a Cancel stopped it or because it could not be started, and a fitted view is planned, by the short wait already running or after a later move, and the map is made larger, the complete sentence can stand over ground not asked for. It needs that end inside one request round trip. It is no worse than on the ground, and the source comment names it;
```
**R4** — §2.1 (a), after the code line — NOT BLOCKING
OLD
```
Main's line has no `outcome.overBudget`. The added condition can only take the exemption away. It can never give it, so it can never bring a false complete sentence.
```
NEW
```
Main's line has no `outcome.overBudget`. The added condition can only take the exemption away. It can never give it, so it can never bring a false complete sentence. It takes the exemption from a look that kept every row only where the canvas called the budget passed and letting tiles go then made room after all; the line is then the over-budget one first, and one pan or zoom ends it.

The words that go with the line: its trailing comment reads "this batch made the map let the look's entry go, or cut a row of it"; and the comment on `lookRowsLetGo` begins "Rows of the running first look were let go, or on release/v0.2 had to be cut for want of room". They are part of place (a).
```
**R5** — §2.1 (b), the proposed comment — NOT BLOCKING
OLD
```
> On release/v0.2 an earlier look that ends before the new look's ticket is read as the current one (KNOWN-LIMITATIONS item 68) and can set this. The new look's own end writes it again; a Cancel that stops the new look does not. After such a Cancel, a later move and a fit, a larger map can then keep the complete sentence. It needs that end inside one request round trip: declared, not repaired.
```
NEW
```
> On release/v0.2 an earlier look that ends before the new look's ticket is read as the current one (KNOWN-LIMITATIONS item 68) and can set this. The new look's own end writes it again; a new look that a Cancel stops, or that never starts, does not. Once a fitted view is then planned, by the wait already running or after a later move, a larger map can keep the complete sentence. It needs that end inside one request round trip: declared, not repaired.
```
**R6** — §2.1 (b), the last clause row — NOT BLOCKING
OLD
```
| a later move and a fit | the fit stays armed until data comes; a tile's batch can bring it; twin 4 then plans the fitted view |
```
NEW
```
| a fitted view is then planned | the new look's first batch, or a tile's, brings the fit; twin 4 puts the fitted view in the wait, which `relinquishFill` does not stop; a later move does the same |
```
**R7** — §2.4, the paragraph on item 110 — BLOCKING
OLD
```
**A new item, number 110,** at the end of the file. Main has the same item under that number, so both branches then speak of one number; 108 and 109 stay free here. The title is the piece's fence: 164 bytes, sha256 4abba2f83382cb74ca52f803fe33a7977ca0910215513227f09318127e419468. The paragraph is the piece's fence (1130 bytes, sha256 76137b7fa8c39d25475a39c7df2c5080dbd16007bdd417b7419709c1618145b4) with one change, because a refill fits the map again on this branch. The clause that begins "after a filter was applied, cleared or changed and the map was panned or zoomed" gives way to:
```
NEW
```
**A new item, number 110,** at the end of the file. Main has the same item under that number, so both branches then speak of one number; 108 and 109 stay free here. The title is the piece's fence: 164 bytes, sha256 4abba2f83382cb74ca52f803fe33a7977ca0910215513227f09318127e419468. The paragraph is the piece's fence (1130 bytes, sha256 76137b7fa8c39d25475a39c7df2c5080dbd16007bdd417b7419709c1618145b4) with two changes. The first sentence is main's present one (main at 214af36f9), since on this branch a refill fits the map again and so is a case item 39 already names: "In the cases item 39 names, and in a few others, a larger map asks for nothing new until the next pan or zoom." And, for the same reason, the clause that begins "after a filter was applied, cleared or changed and the map was panned or zoomed" gives way to:
```
**R8** — §2.4, the item's source comment — NOT BLOCKING
OLD
```
Its source comment is the piece's, with three changes: it names this form beside the piece's; it gives the refill alone as one more order behind the sentence on loaded ground; and it names the case of §2.1 (b).
```
NEW
```
Its source comment is the piece's, with four changes: it names this form beside the piece's; it gives the refill alone as one more order behind the sentence on loaded ground; it names the case of §2.1 (b); and it says that near the render budget rows already held are counted again (item 98), so that a first load whose features the map still holds can read as cut and give no exemption.
```
**R9** — §3, the tests that lower the cap — NOT BLOCKING
OLD
```
- **In the test process:** as the piece's form, §3, and its Amendment 2. `MAX_RESIDENT_VERTICES` is lowered in V11, V18, V20a, V20b and V21 alone; `UNTILED_FIRST_LOOK_ROW_LIMIT` is 2, but 10 in V20a, V20b and V21. The branch has every helper the two new files import.
```
NEW
```
- **In the test process:** as the piece's form, §3, and its Amendment 2. `MAX_RESIDENT_VERTICES` is lowered in V11, V18, V20b and V21 alone; `UNTILED_FIRST_LOOK_ROW_LIMIT` is 2, but 10 in V20a, V20b and V21. The branch has every helper the two new files import.
```
**R10** — §3, the driver — BLOCKING
OLD
```
| the driver of the piece's run at its head, which has the added steps | e7acd48357f93ac973c88624882409b7a269e8765b47b60e6b049504b0d735db |
```
NEW
```
| the driver of the piece's run at its head, 26,440 bytes: the first five steps of R6 | e7acd48357f93ac973c88624882409b7a269e8765b47b60e6b049504b0d735db |
| its variant for the sixth step, the filter, 28,583 bytes (`drive3b.mjs`) | 1f75efad93f45b64ce8332984af5008f636aae9c536bb3985b43d87650abf285 |
```
**R11** — §3, the custodian's check — BLOCKING
OLD
```
The custodian confirms by command, before the base's amendment, that the file and the last driver are there with these hashes. If the driver is not, the steps of the piece's form, §5, are added to the first one, and the advisor is told before the run.
```
NEW
```
The custodian confirms by command, before the base's amendment, that the file and the last two drivers are there with these hashes. If one of the two is not, its steps are added to the first driver, and the advisor is told before the run.
```
**R12** — §4.1, what may differ in the test files — NOT BLOCKING
OLD
```
27 tests with the names, the order and the assertions of the piece's form, §4.1 to §4.3 and Amendment 2: A1 to A4 in `frontends/shell/src/App.viewShown.test.tsx`; V1 to V19, V20a and V20b in `frontends/shell/src/residency/candidateArmSession.viewShown.test.tsx`; U1 and U2 in `frontends/shell/src/canvas/tileGrid.test.ts`. The files are main's at b0fc9cfe7 but for the headers, which name this form beside the piece's; the OBSERVED lines, made new at the twin's own commit; and §4.2.
```
NEW
```
27 tests with the names, the order and the assertions of the piece's form, §4.1 to §4.3 and Amendment 2: A1 to A4 in `frontends/shell/src/App.viewShown.test.tsx`; V1 to V19, V20a and V20b in `frontends/shell/src/residency/candidateArmSession.viewShown.test.tsx`; U1 and U2 in `frontends/shell/src/canvas/tileGrid.test.ts`. The files are main's at b0fc9cfe7 but for the headers, which name this form beside the piece's; in the session's test file the words in the header and above the two mocks that name the tests which raise the row limit or lower the cap, which gain V21; the OBSERVED lines, made new at the twin's own commit; and §4.2.
```
**R13** — §4.2, A3 — BLOCKING
OLD
```
**A3.** On this branch the refill keeps no camera, so main's name for it would be untrue. Its name here, in plain type: view shown, A3: in the app, after a Colour by refill fitted the map again, a larger map gives the not-loaded sentence. Its set-up asserts that the map fitted itself to the refill's data and that the fitted view was asked for. Its last assertion is main's. In the same file, the two comments that name `App.colourRefill.test.tsx` name `App.colour.test.tsx`.
```
NEW
```
**A3.** On this branch the refill keeps no camera, so main's name for it would be untrue. Its name here, in plain type: view shown, A3: in the app, after a Colour by refill fitted the map again, a larger map gives the not-loaded sentence. After the settled open and before the refill, its set-up pans the map to another view and lets the wait and the tiles end, since a map that never moved shows the same box whether it was fitted again or not. After the refill's first batch it asserts that the shown box is that of the open's fit and not the panned one, and after the look's end that tiles were asked for since the refill. Its last assertion is main's. In the same file, the two comments that name `App.colourRefill.test.tsx` name `App.colour.test.tsx`.
```
**R14** — §4.4, M19b — NOT BLOCKING
OLD
```
| M19b, no over-budget flag for the look | V18, at its set-up line |
```
NEW
```
| M19b, no over-budget flag for the look | V18 and V21, each at its set-up line |
```
**R15** — §5, R6, the driver — BLOCKING
OLD
```
**R6, the app, on the branch's own build.** The debug build answers on the debug port only when it was made with the suites' window overlay: either `npm run e2e:selection` has built it so, or it is rebuilt with that overlay in `TAURI_CONFIG`. No app may listen on the port; a check of the ports stands before each launch, in the same hold. The report shows that the page the app ran was the checkout's. The driver is that of the piece's run, paths changed only; its new sha256 is recorded. The window's size is changed while the app runs. **One try on the ground,** the four product files at the base; **three at the head.**
```
NEW
```
**R6, the app, on the branch's own build.** The debug build answers on the debug port only when it was made with the suites' window overlay: either `npm run e2e:selection` has built it so, or it is rebuilt with that overlay in `TAURI_CONFIG`. No app may listen on the port; a check of the ports stands before each launch, in the same hold. The report shows that the page the app ran was the checkout's. The drivers are the two of the piece's run (§3), one for the first five steps and one for the sixth, paths changed only; their new sha256 are recorded. They assert nothing, so exit 0 is no pass: the result is read from their table lines. The window's size is changed while the app runs. For each of the two: **one try on the ground,** the four product files at the base; **three at the head.**
```
**R16** — §5, R6, what is a failure — NOT BLOCKING
OLD
```
- **What is a failure at the head:** the complete sentence with a feature in view not drawn, in any try; a request sent by a change of size; the not-loaded sentence at the first size or in the last row. Two of three tries is a failure.
```
NEW
```
- **What is a failure at the head:** the complete sentence with a feature in view not drawn, in any try; a request sent by a change of size; the not-loaded sentence at the first size or in the last row. A run that is right in two of its three tries is a failure.
```
**R17** — §9, step 7, the last bullet — NOT BLOCKING
OLD
```
     - what the branch's own `KNOWN-LIMITATIONS.md` lists and main has since repaired. The build gates compare the two files and name any item this list lacks.
```
NEW
```
     - what the branch's own `KNOWN-LIMITATIONS.md` lists and main has since repaired. The form gate's comparison named these for the build gates to check: items 3, 5, 8, 42, 66, 67, 70, 73, 76, 85, 95, 104 and 105 of the branch, whose texts main has changed or no longer has, and main's 108 and 109. The build gates compare the two files again and name any item this list lacks.
```

**The script's output** (each OLD stands once as whole lines, no line in two pairs):
```
R1 line [48] NOT BLOCKING OK
R2 line [56] BLOCKING OK
R3 line [68] NOT BLOCKING OK
R4 line [93] NOT BLOCKING OK
R5 line [97] NOT BLOCKING OK
R6 line [105] NOT BLOCKING OK
R7 line [171] BLOCKING OK
R8 line [189] NOT BLOCKING OK
R9 line [204] NOT BLOCKING OK
R10 line [211] BLOCKING OK
R11 line [213] BLOCKING OK
R12 line [218] NOT BLOCKING OK
R13 line [222] BLOCKING OK
R14 line [266] NOT BLOCKING OK
R15 line [293] BLOCKING OK
R16 line [305] NOT BLOCKING OK
R17 line [407] NOT BLOCKING OK
pairs 17 blocking 6 bad 0
```

## To the advisor
1. Item 110's first sentence: may the branch take main's present one, beside item 15 of ADV-2026-12-24-21?
2. The wider case of §2.1 (b): declared, not repaired. The ADR note's reopen condition would be met by it.
3. The corner near the budget where the exemption clause of item 110 does not hold: in the source comment (R8), or in the item?
4. Item 110 renders as another number: leave it as on main, or add the file's own column-0 comment line? One line more would pass §7's 6 for that file.

## Files read
- The form, the four questions and every file of `D:/wt-data/twin5-1224/a`, of the diffs the parts named here.
- The piece's form, the release-branch run report and the piece's app-run report.
- On the trial trees and b0fc9cfe7: the session, the canvas, tile ingest and resident set, `limits.ts`, `tileGridConstants.ts`, `viewportBbox.ts`, `residencyStatus.ts`, the tile stream manager, `App.tsx` at the places named, both new test files, and `App.colour.test.tsx` in part.
- Both limitation files, compared by script; QUICKSTART section 3; the walkthrough rows named above.
- The shell's `package.json`, the workflow triggers, and the five suites and `lib.mjs` by search.
- `drive.mjs` of both runs, the diff for `drive3b.mjs`, and the ends of two logs.

## Not read
- Twin 3; the suites line by line; the engine's code beyond a search for D16.
- docs/09, ADR-019 and ADR-020 in this run: the posture lines rest on the diff, which touches no Rust, no command, no capability and no request.
- The architect's gate of this form.

## Departures
- Two or three early Bash calls began with a `cd`, against the brief. No result depended on it.
- One early command printed more than the tool shows. I reran it in cuts and did not open a saved copy.
- My context was compacted once. The walks of §2 to §4 were made before it and the pairs after it.
- I changed one item number in my own pair builder after a passing check, and ran the check again. No script gave a FAIL.
- My scripts and copies are in `D:/wt-data/twin5-1224/r/w`. No repository or checkout was changed by me.

No call was refused.

---

*Filed by the custodian as it arrived, (27641 bytes, sha256 94a419138df43e9cfe8ceedebc65e73255dc6eba1b0130cd34982d8813b93c48). The custodian's script finds each of the seventeen pairs once in the draft; four places are changed by both gates. The custodian hashed the two drivers and the file of the app's run: each equals what this report and the draft give.*
