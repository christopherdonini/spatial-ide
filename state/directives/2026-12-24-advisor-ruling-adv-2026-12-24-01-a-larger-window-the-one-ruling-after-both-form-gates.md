Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-01. A larger window after the map fits itself: the one ruling after both form gates. The piece is `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence`.

Read by me, on main at 964a7617a2d341b55357dbe2ce58ffd87bce0a36: the joined list, whole; the architect's form gate, its verdict, its sections 1 to 13 and what it sends to me; the reviewer's form gate, its verdict, its sections 5, 6, 11, 13 and 14, its pairs R5 to R7 and its departures; of draft 2 of the form, the claims, sections 2.6, 2.8 and 2.9, the runs, the stops, the ceilings, the list of section 8 and the order. In the limitations file on main, item 39 and the layout of item 108; in ADR-028 on main, the note of 2026-12-23. Not read: the rest of draft 2, the tests one by one, and the code.

Each fence is the text between two lines of three backticks, with no line break at its end. The texts of items 3 and 4 are taken from the joined list and from draft 2 by script, and their sizes equal the list's.

1. The form is committed as draft 2 has it, with the joined words J1 to J5. Both form gates ended PASS WITH NOTES; both say of posture that the piece changes nothing in each of the three parts, and that the human's three rules are kept. No second read is made before the commit. The base is main at or after 89014c8ed1b296901b419a1114b75224e690ce84, the merge of the first-look piece.

2. The second cost is accepted, as a declared limit of this piece.
   - It is the human's sentence on areas not loaded, shown where every added part is in fact held. Both gates give the orders: a filter applied, cleared or changed on an open file, a move to a wider view before its first features come, the fit, then a slightly larger map. It does not come on a file's first open.
   - It says less than is there, and never more. Any pan or zoom ends it with no request, and so does the earlier size.
   - Making it true costs a second timer in the session and a second reading of what is whole, inside a repair of the first grade. I do not take that here.
   - The condition of the architect is met: the limitation's text says it, in item 4.
   - No string changes and no line is built differently. That the sentence now shows in these cases, and after almost any enlargement that follows the open of a large file, goes to the human as information with the draft of item 7.

3. The note on ADR-028. It is appended at the end of the file as the note of 2026-12-23 before it is: the heading, an empty line, then the text as one quoted paragraph. The heading is `## Appended note, ` then the day of the commit that adds it, then a space and this, 147 bytes, sha256 6ce321c403b8e8559e802c0f185d96da9da4750df312b8bb98c45c439c4d0b46:

```
(the advisor's ruling under the delegation of 2026-11-13): the complete sentence also needs the view shown to lie inside the cover of the last plan
```

   The text, 2268 bytes, sha256 0eacccaf03cf8be89684ab15265c5a28c2f9bc538ca3f6b70d416677117b48f0, the architect's with the reviewer's four words on the next first look:

```
**Trigger.** Amendment 2's reopen condition (2) is met: in two runs of the app (`state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-base-tester-report.md` and `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-release-branch-tester-report.md`), a window was enlarged after an automatic fit, and the complete sentence stood over ground that was never asked for. The piece `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence` is the answer. **What changes.** At rest and within the render budget, the complete sentence also needs every cell of the view shown to be in the cover of the last plan: the completeness check now reads the view shown beside the set that Amendment 3 names. It does not need this where the first look asked for no area, ended clean below its row limit, and its rows are whole. Where the need is not met, the "not loaded" sentence stands, or the failed-load sentence where a load failed. The complete sentence comes back when the view shown lies inside that cover again and every tile of the cover is whole. **What does not.** No request is added. The latch, the protection, the cover and the fit are unchanged, and so is the order of the sentences. **What is left.** The added ground is still not asked for until the next move or the next first look. The app does not know whether that ground holds features, so the "not loaded" sentence can stand past the edge of the data. It can also stand over tiles an earlier, wider plan still holds. During a move and the wait after it, the sentence that stood before stays, as before, unless the size of the map changes in that time and brings the view shown out of that cover or back into it: a sentence within the render budget can then be withdrawn, and nothing takes its place until the fill comes to rest or another status is sent. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence at rest over a view that needs a cell outside the last plan's cover, when no first look of that generation delivered every row that passes, reopens this as a defect.
```

4. The limitation. One new item, laid out as item 108 is: the number, which is the next one free on main when the branch last takes main in; the title in bold; the paragraph indented by four spaces; the line on how it was found, indented the same; then the source comment.
   The title, 164 bytes, sha256 4abba2f83382cb74ca52f803fe33a7977ca0910215513227f09318127e419468:

```
When the map is made larger after it has fitted itself to the data, the status line can say that some areas were not loaded although every feature in view is drawn.
```

   The paragraph, 1130 bytes, sha256 76137b7fa8c39d25475a39c7df2c5080dbd16007bdd417b7419709c1618145b4, the architect's with the reviewer's words on the size it had:

```
In the cases item 39 names, and in a few others, such as after a new Colour by column has made the map load its features again, a larger map asks for nothing new until the next pan or zoom. When the larger map shows ground outside the area the app asked for last, the line can then say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The app does not check whether features lie on that ground, so the sentence also shows when the map was enlarged past the edge of the data. It can also show where the added ground is in fact loaded: after a filter was applied, cleared or changed and the map was panned or zoomed before the new features arrived, the map can still hold ground from before it fitted itself. The sentence does not show for this reason where the app's first load asked for the whole file, came to its end with fewer than 10,000 features that pass the filter, and the map still holds them all. A small pan or zoom loads what is missing, and the line then speaks of the whole view. Making the map smaller again, back to the size it had, brings the earlier sentence back.
```

   The line on how it was found, 252 bytes, sha256 8d82017d074884a56316d9b337794bd3e4dedb45561109472e054148f1c5f0f3. These words are mine:

```
*Found 2026-12-23 in runs of the app on `main` and on the v0.2 branch: after an open, the line said that all features in view were shown over ground that a larger map had never asked for. This change takes that sentence away there; it adds no request.*
```

   The source comment is written as J3 says. It also says that the wording is the advisor's under the human's delegation of 2026-11-13, ruled here, and that the sentence it quotes is the human's and is unchanged.

5. Both build gates say of every clause of items 3 and 4 true or not at their head, and of the sentence in its four parts as section 2.7 has it. A clause found untrue comes to me.

6. The suites. `e2e:export-view` is run too, as J5 has it.

7. Item 39. Both gates find the proposed sentence true, and true only directly after the sentence that begins "One exception". Item 39 is the human's wording, so it goes to them in my draft ADV-2026-12-24-02, at that place. It is no part of this piece: the form's section 8 blocks on a word of the human's changed in item 39, and that stands. If the human approves it, it is made as its own commit of words, and the clause of item 4 that gives the Colour by column as a case item 39 does not name is then read again and I rule its words.

8. The display scale. No agent changes a setting of the whole machine. The observation is recorded as not made, and what a change of the display scale does stays among the things section 1 does not claim.

9. What a user will see, known before the build and intended: after the open of a large file almost any enlargement of the map brings the sentence on areas not loaded, and the added ground stays empty until a small move. That is true there. A piece that makes a larger map ask for the added ground by itself would take both away, and the second cost with them. It makes the exception of item 39 untrue, so it needs the human's word first; I ask for it in the same draft. Until then it is a proposed node with no form: `a-larger-map-asks-for-the-added-ground-by-itself`.

10. The second half of the first-look guard. By the architect's reading its removal would also change when queued tiles are held back. The node for that later piece says so.

11. Where this piece meets others. P-B's form also edits the app's main file by one member and adds its own note on ADR-028 and its own limitation; the click's answer edits the same file at one call. Whichever merges later takes main in, and its gates read the meeting places.

12. The reviewer's three model runs of about three quarters of a minute, one process, outside a hold: recorded in the ledger as they were. They were not heavy runs by the machine's rule, and nothing is run again.

Work this ruling orders: the commit of the form as draft 2; the build of the piece from main, when the machine is free; one proposed node (item 9) and one note on the node of item 10; my draft ADV-2026-12-24-02 for the human.
