VERDICT: PASS WITH NOTES — v0.2 twin 5, form gate, architect: blocking 3; corrections 8; items of the ruling kept 8 of 9; rows of 2.2 right 19 of 19; note's clauses untrue on the branch 0; item 110's clauses untrue 0; sentences made untrue elsewhere 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-1.md against release/v0.2 at 514f9e11 with twins 1, 2 and 4

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-5-the-line-reads-the-view-shown-form-gate-architect.md

All of this is by reading. I ran nothing and recomputed no hash, blob or byte count. The three blocking findings are of class Evidence. Each is closed by its pair, with no redesign.

## What blocks

1. **The ADR table checks a sentence that is not in the note (§2.3, reopen row; pair A1).** The form's row speaks of no first look of that generation having delivered every row. The note on main reads: "when the rows of that generation's first look are not all held, or that look asked for an area, was stopped, failed or reached its row limit". That is wider. Rows let go after the look ended count, and so does a stopped look, and "was stopped" is the exact ground on which case (b) meets it. A red-line text has to be signed on its own words.
2. **A3's set-up assertion can pass when no fit happened (§4.2; pair A2).** The refill sends the same two rows as the open, so the fitted view is the same box as before. Main's opposite assertion, that the camera was kept, would be green here too. Row D9's claim that the map fits itself again rests on A3 alone. The map must be moved first.
3. **R6 does not say what a failure is at every step (§5; pair A3).** An absent line, or a wrong sentence after the drag, is in no failure clause. The item says a small pan loads what is missing, and only that step shows it in the app. "Two of three tries is a failure" can also be read two ways.

## 1. The rulings

- **ruling-21:**
  - Kept: items 5, 6, 7, 8, 9, 10, 11 and 12.
  - Item 15 is not kept to the letter. It says the paragraph stays as fenced; the form changes one clause and the "Found" line. The form asks for this openly (question 3), and I support it. The fenced clause is still true here, but it leaves out the refill.
  - Item 10: the form leaves out that the advisor brings new tag and release texts once the five are in (pair A8).
- **ruling-24-07 item 7:** done. The twin is made from b0fc9cfe7, and 08baf03d0 is left out.
- **ruling-27, ruling-34, ruling-36:** done. The form carries the narrow gates, the posture lines and the test past its time limit.
- **Beyond the fifth piece:** nothing else of main comes in. Line (a), comment (b), V21 and the item's words are a correction this twin owes. Without (a), claim C1 and one ADR clause would be untrue near the budget. The repair would then bring a false line of its own.

## 2. ADR-028

- **Place:** right, after the notes of twins 1, 2 and 4. Main has these headings in that order, and Amendments 2 and 3 are on the branch.
- **Truth:** every clause is true of the branch's code with line (a) in. The clause on whole rows holds but for case (b), as the form says.
- **Side by side:** the note's reopen clause and comment (b) may stand together. The note says what counts as a defect when it is met; the comment names one known way to it. The advisor should say so in one sentence, so that the declared case is not later read as an undeclared reopening.
- **The later merge into main:** if the file is equal on both sides, nothing arises. If main has appended since, git may show a conflict, and main's longer text stands. I did not try it.
- **The tests differ at that merge.** Three texts of this twin are wrong for main:
  - A3 here says the map fits again, and main keeps the camera.
  - V18's cap is made for this branch's count.
  - V21's set-up needs an over-budget event for a row cut outside the view, and main raises none there (row D6).

  Pair A8 says so.

## 3. Section 2.2

- **All nineteen rows read right.** For D2 I did not check the clause on the map's size in the run. D13, D14, D17 and D18 rest on the diffs. For twin 3 nothing was there to read.
- **Line (a) is at the right layer.** The session owns `lookDeliveredAll`, and the batch's outcome already tells it of the cut. The plainer repair is main's eviction list, which leaves out entries that hold no vertices of their own. That is another change of main, which approved-37 and ruling-21 item 7 keep out.
- **Line (a) also closes an arm the form does not name.** The look's only batch is cut whole and its entry is let go. No row then counts as seen and no entry stands, so the look would pass as one with no row at all. V21 tests the arm with a second batch (pair A4).
- **Two comments go stale with (a),** and the form allows no other differing line. They are the comment at the end of that line and the doc comment of `lookRowsLetGo`; both speak only of rows let go (pair A4).
- **Harm on this branch that main cannot have:** none found in D6, D7, D9 or D10. Each makes the line more cautious.
- **V21 can be set up.** `clearTile` always lets the named tile go, whatever the last plan protects. At cap 7 the plan asks. Row 1 lies outside the planned cells, and M22 reddens the last line. V18 at cap 8 cuts the second row, as the form says.

## 4. The declared case

Declaring it is right under AUTONOMY §31. It needs an end inside one request round trip, then a Cancel, a move, a fit and an enlargement. It is told only in source comments (the session's and the item's), and that is where §31 puts it. Item 68's shown text need not carry it. One clause of the form's table is not exact (pair A5).

## 5. Section 2.4

- **Number 110:** right, with 108 and 109 left free.
- **The item's text:** true and readable. The changed clause holds: a refill clears the map, an early move is planned, the fit replaces it, and the wider view's tiles are still held.
- **One observation for the advisor, not a fault.** On this branch a refill ends in a fit. After that fit, item 39's third sentence already covers the case through its words on the map fitting itself. The Colour by example in item 110's first sentence is then a case outside item 39 only before the refill's first data. The sentence stays true.
- **Item 39's third sentence:** still true, and it needs nothing more.
- **Item 68:** I checked whether this twin makes its title untrue. It would, but twin 4 already rewrites the title and that half of the paragraph. So twin 4's words must be in before this twin's build gates read the item.
- **Items 7, 61, 77, 97, 98, 101, 102 and 103,** and the README: not made untrue. In QUICKSTART a search for the sentence and for a change of size found nothing. The walkthrough I searched only for the two sentences.
- **Tag message and release notes:** no sentence is made untrue by this twin, or by twins 1, 2 and 4. Twin 3 touches the engine, and one sentence of the notes compares the release's engine code with a run. That sentence should be read again when the five are in.

## 6. Section 5

- **Tries:** one on the ground and three at the head are enough. The fault was seen in 3 of 3 tries on this branch, and R1 shows it red again.
- **Order:** R0 to R7 before the build gates is good, since the gates then read R6. What is missing is what happens when a gate changes a product line after R6 (pair A6).
- **macOS:** right. The filters in the file with the `cargo test` jobs are as the form names them, and this twin touches none. No macOS result is waited for, and nothing claims one.

## 7. Section 9

The order is right. The body's list is true and plain. Its last bullet leaves out items that can be named today (pair A7): on the branch, item 105 lets a filter return wrong rows with no message, item 70 says an earlier run's history is not offered back, and item 73 offers no re-link. Main's items 105 and 70 read otherwise. Main's item 73 no longer has the clause on no re-link.

## 8. The human's three rules

Kept, and the form says how for each. No operation, count or control changes. Scrolling touches no control. A region that opens changes only the map's size, and the camera is read and never written. The refill that moves the map stood before this twin and is no tool opening.

## 9. The four questions

1. **Yes, take line (a) with V21 and M22:** it can only remove an exemption, and without it a clause of the ADR is untrue.
2. **Yes, declare it and take the note as it stands:** it is a §31 timing case and no worse than on the ground.
3. **Yes, number 110 with the two changes:** the refill is a real way in here, and "This change" names no release in this file.
4. **Yes, keep V18 at cap 8 and call it weak:** it still checks that the over-budget sentence comes first.

## 10. v0.2.0

No word says it is tagged or released. The item's "before its tag" and "v0.2.0 does not say so there" are written for the file's own version and stay true after the tag.

## 11. Posture

- (a) docs/09: changes nothing.
- (b) how the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) what the page may call, or `capabilities/`: changes nothing.

## Pairs

**A1** — §2.3, the table's last row. BLOCKING

OLD
```
| Reopen: the complete sentence over a cell outside the cover, when no first look of that generation delivered every row | True as a rule. The case of §2.1 (b) would meet it. The advisor is asked (question 2). |
```
NEW
```
| Reopen: the complete sentence at rest over a view that needs a cell outside the last plan's cover, when the rows of that generation's first look are not all held, or that look asked for an area, was stopped, failed or reached its row limit | True as a rule. The case of §2.1 (b) would meet it, since its new look was stopped. The note says what counts as a defect when it is met; the comment names one known way to it. The advisor is asked (question 2). |
```

**A2** — §4.2, A3. BLOCKING

OLD
```
**A3.** On this branch the refill keeps no camera, so main's name for it would be untrue. Its name here, in plain type: view shown, A3: in the app, after a Colour by refill fitted the map again, a larger map gives the not-loaded sentence. Its set-up asserts that the map fitted itself to the refill's data and that the fitted view was asked for. Its last assertion is main's. In the same file, the two comments that name `App.colourRefill.test.tsx` name `App.colour.test.tsx`.
```
NEW
```
**A3.** On this branch the refill keeps no camera, so main's name for it would be untrue. Its name here, in plain type: view shown, A3: in the app, after a Colour by refill fitted the map again, a larger map gives the not-loaded sentence. The refill sends the same rows as the open, so the fitted view is the same box both times. So the test moves the map after the settled open, as A4 makes its moves, waits for that plan and ends its tiles, and only then chooses the column. Its set-up asserts three things: the moved view differs from the fitted one; after the refill's data the view shown is the fitted one again, and not the moved one; and tiles were asked for after the refill's look ended. Without a fit the second of these fails. The larger view is compared with the cover of the fitted one. Its last assertions are main's. In the same file, the two comments that name `App.colourRefill.test.tsx` name `App.colour.test.tsx`.
```

**A3** — §5, R6, what is a failure. BLOCKING

OLD
```
- **What is a failure at the head:** the complete sentence with a feature in view not drawn, in any try; a request sent by a change of size; the not-loaded sentence at the first size or in the last row. Two of three tries is a failure.
```
NEW
```
- **What is a failure at the head,** at any step of any try: a sentence other than the table's, or no sentence, its figures aside; the complete sentence with a feature in view not drawn; a request sent by a change of size; no request after the drag. All three tries must hold: a failure in one of them is a failure of R6.
```

**A4** — §2.1 (a), the paragraph after the code. NOT BLOCKING

OLD
```
Main's line has no `outcome.overBudget`. The added condition can only take the exemption away. It can never give it, so it can never bring a false complete sentence.
```
NEW
```
Main's line has no `outcome.overBudget`. The added condition can only take the exemption away. It can never give it, so it can never bring a false complete sentence. It also covers a look whose only batch was cut whole and whose entry was then let go: no row counts as seen and no entry stands, so without the line that look would pass as one with no row. V21 tests the order with a second batch; this one is by reading.

Two comments change with the line and belong to (a), since both speak only of rows let go. The comment at the end of the line becomes: "rows of this batch were cut for want of room, or it made the map let the look's entry go". The first sentence of the doc comment of `lookRowsLetGo` becomes: "Rows of the running first look were let go (Amendment 2 of the view-shown form) or cut for want of room (this branch's twin, section 2.1): its next batch can start an entry that would read whole."
```
Clause check: cut for want of room is `outcome.overBudget` in `ingestTileBatch`, which then admits a prefix; the entry let go is `evictedTileKeys` with `INITIAL_TILE_KEY`; a cut row is not counted, since `untiledRowsSeen` adds only admitted and duplicate rows; the arm with no entry is the last clause of `shownViewIsPlanned`. None of these words is the human's.

**A5** — §2.1 (b), the table's second row. NOT BLOCKING

OLD
```
| can set this | `reissueUnrestricted` has already cleared `lookDeliveredAll` and `untiledRowsSeen`, so the late end finds nought rows seen |
```
NEW
```
| can set this | `reissueUnrestricted` has already cleared `lookDeliveredAll` and `untiledRowsSeen`, so the late end counts only the rows that came after the reissue: none, or fewer than the limit |
```

**A6** — §9, step 3. NOT BLOCKING

OLD
```
3. **One worker builds.** Commits, in order: the product change and the tests; the OBSERVED lines; the note of ADR-028, once ruled. R0 to R5 come before the build gates.
```
NEW
```
3. **One worker builds.** Commits, in order: the product change and the tests; the OBSERVED lines; the note of ADR-028, once ruled. R0 to R5 come before the build gates. If a code line of a product file changes after R6, then R2, R4, R6's three tries at the head and R7 are made again at the new head, and so are the mutations of the lines that changed.
```

**A7** — §9, step 7, the last bullet of what still differs. NOT BLOCKING

OLD
```
     - what the branch's own `KNOWN-LIMITATIONS.md` lists and main has since repaired. The build gates compare the two files and name any item this list lacks.
```
NEW
```
     - a filter on a column that holds NaN can return the wrong rows with no message (item 105 of the branch); a session's history that an earlier run left is not offered back (item 70); a project whose data file has moved is refused with no offer to link it again (item 73);
     - what else the branch's own `KNOWN-LIMITATIONS.md` lists and main has since repaired. The build gates compare the two files by their text, since some numbers name different items on the two sides, and name any item this list lacks.
```

**A8** — §9, step 8. NOT BLOCKING

OLD
```
8. **The merge** is a merge commit into `release/v0.2`, on the advisor's check. It is the last of the five: the custodian tells the advisor that all five are in, and the tag is the human's.
```
NEW
```
8. **The merge** is a merge commit into `release/v0.2`, on the advisor's check. It is the last of the five: the custodian tells the advisor that all five are in. The advisor then brings the human new texts for the tag message and the release notes where the old ones no longer fit (ADV-2026-12-24-21 item 10), and the tag is the human's.
9. **For the later merge of `release/v0.2` into main,** which the human ordered once, after the tag: main's text stands for A3, V18, the headers and OBSERVED lines of the two new test files, item 110 and ADR-028. V21 does not go to main as it stands, since main raises no over-budget event for rows cut outside the view. Line (a) and comment (b) are read against main's code at that merge, and the advisor rules them.
```

## What goes to the advisor

1. The four questions, with my answers in topic 9.
2. One sentence that the ADR's reopen clause and the declared case may stand side by side.
3. That item 15 of ruling-21 gives way for the one clause and the "Found" line of item 110.
4. The later merge into main: whose text stands (pair A8, step 9).
5. When all five are in: the release notes' sentence that compares the release's engine code with a run, read again because of twin 3.
6. Size: main's `App.viewShown.test.tsx` is 329 lines and the form allows 340. Pair A2 adds a few lines, so the room is small. An overrun is class 8.

## Files read

- **Whole:** the form; the four questions; the rulings and the approval in folder a; the later commits' file; git's merge diff of this twin; the diff of twins 2 and 4; the piece's form on main; main's `App.viewShown.test.tsx`; the draft of ADV-2026-12-21-01, its approval and ADV-2026-12-21-02; the branch's README.
- **In part, on the branch:** `candidateArmSession.ts`, `tileIngest.ts` (whole), `tileResidentSet.ts`, `tileViewportStreamManager.ts`, `WorkingCanvas.tsx`, `App.tsx`, `KNOWN-LIMITATIONS.md` (items 1 to 8, 39, 61 to 68, 77, 96 to 103, and the titles from 40 on), the Rust workflow's triggers and jobs, the headings of ADR-028, the names of the package scripts.
- **In part, on main:** ADR-028 (headings and reopen sentences), `KNOWN-LIMITATIONS.md` (items 68, 90, 105 and 110, and titles), and searches in `tileIngest.ts` and `tileResidentSet.ts`.
- **In part, a draft:** twin 4's form.

## What I did not read

- Twin 3's form or code, the forms of twins 1 and 2 in full, and the drivers of R6.
- QUICKSTART and the walkthrough beyond a search, and the e2e suites beyond their script names.
- The text of ADV-2026-12-22-16's draft on main; I used ruling-22-16.md.
- The existing tests that §4.3 predicts green: I did not walk them.
- The reviewer's report: I did not look for it.

## Departures

- Two reads of `KNOWN-LIMITATIONS.md` ended in the read tool's own size limit. I read the file in smaller ranges instead. That was no refusal by a hook or a check.
- Quotation marks inside pairs hold proposed words, not quotes.

No call was refused.

---

*Filed by the custodian as it arrived, (18518 bytes, sha256 13e3b1b456321227c162c83681fbbb7e0a32a1bd22bcd32fe8e803ea9e2dad37). The custodian's script finds each of the eight pairs once in the draft; four places are changed by both gates. The draft is not committed as a form. The words of the comments and of item 110 are proposals and wait for the advisor.*
