A LARGER WINDOW, THE LINE READS THE VIEW SHOWN: THE POINTS OF BOTH FORM GATES AS ONE LIST, FOR THE ADVISOR'S ONE RULING (ADV-2026-12-23-38)

Both gates say PASS WITH NOTES. The architect has 9 pairs, 2 of them blocking; the reviewer 13, 3 blocking. All are words of the form; no pair changes what is built, and no string of the app changes. Draft 2 of the form holds all of them, with the custodian's joined words of section 1; it stands beside this list as `state/consults/2026-12-23-a-larger-window-the-line-reads-the-view-shown-draft-2-of-the-form-not-in-force.md` and is committed as the form only after the advisor's word. Draft 2 is 36646 bytes, sha256 5c114609431bc0fef364a13dab7aaa645e8e242378499125e62524b458ce7c87.

The gates:
- the architect: `state/consults/gates/2026-12-23-a-larger-window-the-line-reads-the-view-shown-form-gate-architect.md`
- the reviewer: `state/consults/gates/2026-12-23-a-larger-window-the-line-reads-the-view-shown-form-gate-reviewer.md`

What both found: no order of events leaves the complete sentence standing falsely at rest (the architect by reading; the reviewer by a model, which finds the fault itself on the unchanged code). Keeping the area last asked for across a refill is not sound, by the same counter-order in both, so there is no code for it. The human's three rules are kept, and the three posture lines read "changes nothing".

## 1. Two wordings for one place: the custodian's joined words, to be ruled

**J1, the note on ADR-028 (pairs A4 and R5, both blocking).** Taken: the architect's text, which names the failed-load sentence, says that every tile of the cover must be whole, and tells exactly what a change of size does during a move. Added from the reviewer: "or the next first look", since a new first look plans the shown view too. Without the mark at its head it is 2268 bytes, sha256 0eacccaf03cf8be89684ab15265c5a28c2f9bc538ca3f6b70d416677117b48f0.

```
**Trigger.** Amendment 2's reopen condition (2) is met: in two runs of the app (`state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-base-tester-report.md` and `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-release-branch-tester-report.md`), a window was enlarged after an automatic fit, and the complete sentence stood over ground that was never asked for. The piece `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence` is the answer. **What changes.** At rest and within the render budget, the complete sentence also needs every cell of the view shown to be in the cover of the last plan: the completeness check now reads the view shown beside the set that Amendment 3 names. It does not need this where the first look asked for no area, ended clean below its row limit, and its rows are whole. Where the need is not met, the "not loaded" sentence stands, or the failed-load sentence where a load failed. The complete sentence comes back when the view shown lies inside that cover again and every tile of the cover is whole. **What does not.** No request is added. The latch, the protection, the cover and the fit are unchanged, and so is the order of the sentences. **What is left.** The added ground is still not asked for until the next move or the next first look. The app does not know whether that ground holds features, so the "not loaded" sentence can stand past the edge of the data. It can also stand over tiles an earlier, wider plan still holds. During a move and the wait after it, the sentence that stood before stays, as before, unless the size of the map changes in that time and brings the view shown out of that cover or back into it: a sentence within the render budget can then be withdrawn, and nothing takes its place until the fill comes to rest or another status is sent. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence at rest over a view that needs a cell outside the last plan's cover, when no first look of that generation delivered every row that passes, reopens this as a defect.
```

Its heading, from pair A3: `## Appended note, <date> (the advisor's ruling under the delegation of 2026-11-13): the complete sentence also needs the view shown to lie inside the cover of the last plan`.

**J2, the known limitation (pairs A5 and R6, both blocking).** Taken: the architect's text, which tells the user the steps after which the sentence shows over ground that is loaded. Added from the reviewer: "back to the size it had", since a smaller step back need not be enough. Without the mark at its head it is 1130 bytes, sha256 76137b7fa8c39d25475a39c7df2c5080dbd16007bdd417b7419709c1618145b4.

```
In the cases item 39 names, and in a few others, such as after a new Colour by column has made the map load its features again, a larger map asks for nothing new until the next pan or zoom. When the larger map shows ground outside the area the app asked for last, the line can then say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The app does not check whether features lie on that ground, so the sentence also shows when the map was enlarged past the edge of the data. It can also show where the added ground is in fact loaded: after a filter was applied, cleared or changed and the map was panned or zoomed before the new features arrived, the map can still hold ground from before it fitted itself. The sentence does not show for this reason where the app's first load asked for the whole file, came to its end with fewer than 10,000 features that pass the filter, and the map still holds them all. A small pan or zoom loads what is missing, and the line then speaks of the whole view. Making the map smaller again, back to the size it had, brings the earlier sentence back.
```

**J3, the source comment of that item (pairs A6 and R7).** The architect's text, with the reviewer's five orders in it.

```
Its source comment names this form and the ruling, and gives the case behind the sentence on ground that is in fact loaded: an automatic fit replaced a wider planned view, some tiles of that view are still held, and every added cell is one of them. The orders: an Apply, a Clear, a card change or a refused Apply, then a pan or zoom to a view wider than the matches before the first row has come, then the fit, then a larger map; the same with a Cancel, a failed first look or a Colour-by refill between the filter and the move. After a Cancel, a failed look or a look that asked for an area any number of features will do; else at least 10,000 pass. It also names two cases the text leaves out: a first load that asked for one area, after a filter was refused, gives no exemption; and a map made smaller and then larger again inside an area reported but never planned asks for nothing. Items 39 and 64 need no pointer, and no word of the human's in them changes.
```

**J4, the third row of the word check (pairs A9 and R4).** The architect's, on the assumption that the second cost is accepted. If it is not, the reviewer's row stands, which says that it is not yet accepted.

```
| "some areas were not loaded" | at least one cell of the shown view was not in the last plan. It says areas, not features. Rows of the first look may be drawn there. Not true, and the next row with it, where an earlier, wider plan of the same generation still holds every added tile: the declared cost, said in the limitation (§2.9) |
```

**J5, the layout suite (pair R13) with one suite more, which the reviewer would add.**

```
  - `npm run e2e:layout`: it changes the map's size in the app and counts the requests;
  - `npm run e2e:export-view`: its step E-CV-RESIZE makes the map smaller after a refit, through a handler this piece edits;
```

## 2. Taken as the gates word them

- From the architect: A1 (claim C4: every tile of the cover), A2 (a box that is not finite), A3 (the note's heading), A7 (the other forms under way, the click's answer among them), A8 (the display scale is looked at after an open and its fit, with no move since).
- From the reviewer: R1 (ADV-2026-12-23-38 among the authority), R2 (fact 9: a Cancel before a tile frame exists leaves the first look running), R3 (the fourth clause of the exemption is taken by ruling), R8 (how the test rig lowers the limits and tells a look from a tile), R9, blocking (V5 and V17 need other sizes than the draft names), R10 (V8's row lies outside the planned cells), R11 (U2 has a case with a coordinate that is not a number), R12 (the driver's folders are set for this run, and the file's hash is compared with the suite's own constant).

## 3. What the advisor decides

1. **The second cost, not yet accepted by item 3 of ADV-2026-12-23-38.** The sentence can say that some areas were not loaded while every added part is in fact held.
   - **When:** with a file already open, a filter is applied, cleared or changed; before its first features arrive the user pans or zooms to a wide view; the map then fits itself to the narrower result; the user then makes the map larger, by so little that all the new ground is still held from the wide view. The same with a Cancel, a failed first look or a Colour-by refill in between, and after a refused filter. Never on a file's first open. The reviewer calls it five orders and the architect one family; they are the same.
   - **How a user leaves it:** any pan or zoom, however small. Nothing is requested, and the complete sentence is back after the wait. The old size also brings it back. It stands as long as the user does neither.
   - **What would make it true:** one pass over the shown tiles when the size is at rest. The architect puts it at 10 to 20 product lines and 45 to 80 test lines, with a second timer in the session; no principle stands against it.
   - **Recommendation:** the architect recommends to accept it, on the condition that the limitation's text says it, which J2 does. The reviewer leaves it to the advisor. The custodian recommends the same as the architect: it errs on the cautious side, and it is rare.
2. **The fences of J1 with its heading, of J2 and of J3.** The date in the heading is the day of the commit.
3. **Whether the suite `e2e:export-view` is run too** (J5). The custodian would take it.
4. **Item 39's sentence, for the advisor's draft to the human.** Both gates say that it is true, clause by clause, and both that it may not stand last: after the item's last words "the same" would point at the sentence on the number. Its place is directly after the sentence that begins "One exception" and ends "until the next pan or zoom.", before "Zoom to layer counts as a zoom". The architect gives other words in its topic 10 (d) should it have to stand last.
5. **One consequence to know before the build, true and in every case intended:** after an open of a large file the fitted view ends on the edge of a planned cell in its tighter direction, so almost any enlargement of the map, by one pixel even, brings the new sentence (the reviewer's topic 14, point 1). A user will see it often after an open, and a small move ends it.

## 4. Named, with no work proposed

- Two behaviours have no test: a map with no size at the moment of the fit, and a Cancel before a tile frame exists while the first look runs on. In both the line is cautious or silent, by reading.
- The test named RB18 says that a handler writes the box "and nothing else". It stays true for the arm it runs on; for the shipped arm its name says less than the whole. No existing test is edited by this piece.
- The first-look guard's second half: the architect confirms that it is no longer needed for the truth of the complete sentence, and adds that it also holds back queued tiles while there is no headroom, so that its removal, as a later piece, changes more than a sentence.
- The reviewer ran three model runs of about three quarters of a minute each with one process outside the machine's turn, and says so. That is a departure from the rule that a model longer than a few seconds goes into a hold.
