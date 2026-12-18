Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-18. The words for items 99 to 101 of `KNOWN-LIMITATIONS.md` on `release/v0.2`, and for one sentence under item 9, as ADV-2026-12-18-28 item 4 has it. They are my words, not the human's.

Read by me: the architect's draft of 2026-12-18 for items 99 to 101, whole, as it stands in the custodian's records before filing, 22260 bytes, sha256 9ee0418c6777e9f52233bc6e0a7b2dc614f10c977b6b12d2840bc00a5e4b6154 (this ruling holds only if the draft is filed on main with those bytes; I check it); at the piece's head d6391b005213373f79e663491004fde634a715d9, item 9 with its paragraph and comment, items 94 and 95 with their comments, the head lines of items 91 to 98, and the file's end; the human's answers at rows AD1, AD2 and P5 in the result logs; by my own search at that head, the save line, the line of the refused open, the status bar's sentence, the kernel's message for a project that is open, and the constant 10,000, each found in the code as the items give it. By my own script: every figure below, and the file that results. Not read: the code behind the draft's other clauses, which the reviewer reads.

1. **Items 99, 100 and 101.** Each is a fence of two lines, entered at the file's end after item 98's comment, in this order, each with one empty line before it and the comment line of item 3 below after it. The file then ends with item 101's comment and one newline.

   Item 99 (2 lines, 1092 bytes without a final newline, sha256 5635829c1266d1d060d8eaf792111077e972f5b3ef07e7db086ceb712ff52e68):

````text
99. **A second save of a project can show nothing: the line above the map that announced the first save does not change.**
    At the sitting of 2026-11-26 the operator saved a project twice, saw the message after the first save only, and saw nothing happen at the second. The second save is made all the same. After the first save, every later Save project or `/save` opens no folder picker and writes `project.spatial` in the project's folder again, whole, with the filter, its cards, the style and the view as they are at that moment. When a save's lines are the same as the last save's, for example `The project was saved.` alone both times, the strip above the map does not change: it gives no sign of the save, and a screen reader is given nothing new to read out. A save that is refused, or whose lines differ from the last save's, does change the strip. A click made while a save is still running is dropped and saves nothing. To see that a save was made, open the Console: it lists each save as a `save_project` entry, whose outcome reads `ok` once the project file has been written.
````

   Item 100 (2 lines, 1452 bytes, sha256 c2651726d6ccea793c6c1e5cffb26d8d80a7c98ea37be228e2d39d82a7fb3de3):

````text
100. **After the window is reloaded, the project it held stays held, and opening it again in that window is refused.**
    At the sitting of 2026-11-26 the operator pressed Ctrl+R instead of closing and starting the app, and saw a line that the project was already open, or words like it. A reload starts the window afresh: it shows no data, and it no longer knows which file was open or which project it held. Nothing in the app closes the earlier open at a reload, so the app still holds the file that was open and, if the window had saved a project or opened one with Open project, that project too. Opening the same project again in the reloaded window is then refused: the Layers region shows a refusal with the code `skp.project_open_elsewhere`, whose message names the project and says it is already open, with the line `The project was not opened in this window. Close it where it is open, then try again.` The reloaded window cannot close what the earlier window opened. Closing the app frees the project; after the app is started again, Open project can open it. Whatever the window had not saved is gone after the reload: the changes made since the last save to the filter, the style and the view, and any selection, which a save never keeps; if nothing had been saved, all of it. The project file in the folder keeps what the last save wrote. Whether Ctrl+R, or any other key, reloads the window of the installed build has not been checked.
````

   Item 101 (2 lines, 1525 bytes, sha256 f40c0af6d6a2cd9c9bfe4535c599d0ef891920487c220a42ccfd1d2f32d762f8):

````text
101. **A file whose `geo` metadata declares no `covering.bbox` opens, the map draws at most 10,000 of its rows, and the refusal of the map's other requests shows in the Console, not on the map.**
    A GeoParquet file whose `geo` metadata declares no `covering.bbox` opens. So does a file that declares one the app cannot use, such as one naming a column the file does not contain. The map's first request after the open asks for rows from anywhere in the file and is not refused. It brings at most 10,000 rows, and the map draws no others. Every request the map then makes for the tiles of a view is refused with the code `engine.no_covering_bbox`. The refusal shows in the Console, with one entry for each tile asked for, and in the app's session log. It does not show on the map or in the strip above it. A pan or a zoom brings no more rows: it asks for the tiles of the new view, and each is refused the same way. Once the tiles of a view have all been refused, the status bar can say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."*, though a pan or a zoom loads nothing more. At the sitting of 2026-12-06 the operator opened such a file, saw a line drawn, and saw the error in the Console alone. Applying a filter or clearing it asks again for at most 10,000 rows from anywhere in the file, taken from the rows the filter matches; a filter that matches fewer than 10,000 rows brings all of them. A file written again with a usable `covering.bbox` is not refused this way.
````

2. **Item 9 gets one sentence.** The draft's reading is right: for a user, the sentence on a file with no `covering.bbox` leaves out where the refusal shows and that rows are drawn. The sentence below is added, after one space, at the end of the line of item 9 that begins with the label "In v0.2.0" and ends "and item 32 which files that open cannot be published." That ending is found once at the head. (1 line, 313 bytes, sha256 4099e840f9e4460a887d304d0668af98ea048833883fdf1977c01c61609279f4.)

````text
For a file whose `geo` metadata declares no `covering.bbox`, or whose `covering.bbox` names a column the file does not contain, what is refused is each request the map makes for the tiles of a view, and that refusal shows in the Console, not on the map; the map draws at most 10,000 of the file's rows (item 101).
````

   The comment line under that paragraph gets the text below, after one space, before its closing ` -->`. (1 line, 365 bytes, sha256 f8e67e62b82ff7d3df656ffff9cc6988fa31806aab4d9c8fd88bbb2de6b94506.)

````text
The paragraph's last sentence is the advisor's too, ruled in ADV-2026-12-18-30 item 2 on the architect's draft of 2026-12-18, which signs each clause against release/v0.2 at d6391b00 (state/consults/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-items-99-to-101-architect-draft.md, on main); the reviewer of the piece that entered it read its clauses.
````

3. **The comment line of each of the three items,** the same for all three, with its four leading spaces (1 line, 528 bytes, sha256 036a96131f064f610295c7a45123c60331b5d4070a6f7caac36bc879d7d37768):

````text
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-18-30 item 1 on the architect's draft. Each clause was signed against release/v0.2 at d6391b00, by the code or by the walkthrough's result logs, in the architect's draft (state/consults/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-items-99-to-101-architect-draft.md, on main). Where the advisor's words differ from the draft's, the reviewer of the piece that entered them read the clauses. -->
````

4. **The file that results.** By my own script, the head's file with items 1 to 3 entered is 646 lines, 308917 bytes, sha256 ac1472e11fbff368f7c0e4e9f407af7d51d27638c9eae567bac9e4e795b24f3a, with no carriage return. The head's file is 634 lines, sha256 e54c292207cbae2756c7842c01052b8446e3aaebc3ae0f6c8645f496b464af64. The worker's script and the reviewer's each make the file from the fences as filed and compare bytes; these figures are a second check and not the proof.

5. **Where my words differ from the draft's,** and why, so that the reviewer knows what to read:
   - The human's answers are given in my words and not in quotation marks. The reviewer says of each of the three sentences that begin "At the sitting of" whether it says what the answer in the result logs says, no more and no less.
   - Item 99: the draft's two sentences on the Console's heading and on a text editor are left out; "After an open's first save is confirmed" became "After the first save"; "the clauses" became "its cards".
   - Item 100: its first sentence says what the human did and saw, not that the key reloaded the window; its last sentence is new and says what the draft lists as not settled.
   - Item 101: the head line is shorter; "opening the file again" is left out of the sentence on a filter.
   - Item 9's sentence also names the file whose `covering.bbox` names a column the file does not contain, by the draft's own clause 2 of item 101 and its note.

6. **The human's sentence in item 9,** on a file whose `covering.bbox` names a missing column, is not changed. Read by its words it holds of the map's requests for the tiles of a view. What it leaves out for a user is said by my sentence in the paragraph under it.

7. **The number assertions for this head,** in place of those of ADV-2026-12-18-25: (i) the head's item numbers in file order equal those of the branch's tip 7f366ca6 in the same order, followed by 91 to 101; (ii) the numbers before the middle heading ascend, and the numbers after it ascend.

8. **The worker** enters items 1 to 3 in one further commit on top of d6391b00, by a new script from this ruling's fences as filed, nothing typed. The commit changes `KNOWN-LIMITATIONS.md` alone. The script asserts, each pass line printed from its comparison: each fence at this ruling's figures; each fence absent from the head's file before the change; the ending of item 2 found once; the file after the change equal byte for byte to the head's file with the fences entered as items 1 to 3 say; item 7's two assertions; `README.md` and `QUICKSTART.md` unchanged from d6391b00. It states no count of changed lines that it has not read from git, and it reports git's count.

9. **The form** gets an amendment by the custodian, appended: the piece has a second commit; the file takes items 99 to 101 and the sentence under item 9 by ADV-2026-12-18-28 and this ruling; the budget for `KNOWN-LIMITATIONS.md` over the piece's whole range becomes at most 100 lines added and 30 removed; item 7's assertions replace those of ADV-2026-12-18-25.

10. **The gate's second attempt** is as ADV-2026-12-18-28 item 8 has it, at the new head, with item 5's reading added. The pull request opens after it, if it ends PASS or PASS WITH NOTES with no finding open. Its body names the first report's FAIL, this ruling and ADV-2026-12-18-28, D1 and E4 as that ruling closed them, and says that the head changed after the first report.

11. **For the merge after the tag.** Main has fixed what items 99 and 100 say, so on main those two items would be untrue as they stand. At the merge of `release/v0.2` into main I rule how main's file carries them, and item 101 and the sentence under item 9 are read against main's code before they stand there. The custodian puts this on that merge's node.

Work this ruling orders: the worker's second commit, the form's amendment and the reviewer's second attempt, in the node `docs-only-piece-after-the-sitting-on-release-v0-2`; a note on the node `v0-2-merged-into-main-after-the-tag` with item 11. No new node.
