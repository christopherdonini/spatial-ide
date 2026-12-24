Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-33. Three limitation texts for main, fenced together as ADV-2026-12-24-18 item 5 has it: item 107 as it grows, a new item on a first load of the map that fails, and a new item on screen readers. They go in now, as one documents piece. Item 31 is not touched.

Read by me, on main at 03a8f45da337309c61ef694eb8328deab4a2867f: the reviewer's clause-by-clause read of the two new texts, whole; lead-data's draft of item 107, its sections 1 to 3 and the head of its table; the reviewer's read of that draft, its findings and pairs whole; items 31, 56 and 107 of KNOWN-LIMITATIONS with their comments; ADV-2026-12-17-21 item 3; that release/v0.2 holds an item 93 on Narrator and the commit 2e3cb4a0. Not read: the tester's report of run Z beyond what I read of it for ADV-2026-12-24-19; the code the clause tables cite. The texts stand on the reviewer's tables, which are by reading: no clause of the first-load item was seen in the running app, and the item says so.

1. The pairs. For item 107: the reviewer's F1 and N1 to N6 on lead-data's draft, then C-1 to C-5. N7, the optional cut, is not taken. For the first-load item: A-1 to A-14. For the screen-reader item: B-1 to B-3. For item 56: K-1. My script put each in, each Old found once. The reviewer's read of lead-data's draft ended FAIL on F1, words only, with its own words given; they are taken, and the reviewer's narrow check of this piece is its later verdict.

2. K-2 is not taken, and this replaces the words "with one pointer from item 31" of ADV-2026-12-24-18 item 5. Item 31 is the human's wording, and a sentence added inside it would be theirs to approve. The pointer is not needed: the new item names item 31, and item 107 begins with it.

3. Who keeps what is said twice: as the reviewer proposes in its section 4. The new item keeps the quoted sentence and the Cancel case; item 107 keeps the Table's message and the filter that leaves the row out.

4. Item 107, whole, in the place of the item as it stands on main (which is 1306 bytes, sha256 6c0a6b002802aac6259013ba8f36a2d0a2e3ab376adff7315519373b8df9f289, from its number to the end of its comment). 4259 bytes, sha256 94f64d416301247db6ebbe20da9d0e3221f1599aeb51354dcd2217111267fdad:

```
107. **A row that cannot be read stops the load that reads it, on the map, in the Table or in an export, and rows that come before it can be missing from the map too.**
    Item 31 names rows that stop a stream. A row whose stored geometry is cut short, or has no bytes at all, stops it too. An empty geometry also stops it when its row is read, even one of a type the file is read as. In a file read as Polygon or as MultiPolygon (item 31), that is an empty Polygon, or a Polygon whose outline, or one of whose holes, is empty. In a file read as MultiPolygon it is also an empty MultiPolygon, and a MultiPolygon with an empty part among full ones, whose full parts are then not drawn either. In a file read as MultiLineString it is an empty MultiLineString, and a MultiLineString with an empty part among full ones, whose full parts are then not drawn either. Item 31 names the empty Point and the empty LineString. The rows of an area are sent in batches, and those collected for the next batch when such a row is met are not sent. So a feature that can be read can be missing because it lies in the same area as one that cannot. When loading comes to rest after such a stop, with that area in view and within the render budget, the status line says *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* A later pan or zoom over that area asks for it again. That sentence is not shown while the area loads, and it comes back when the same row stops it again. The map's first load after a file is opened is not for one area: it asks for up to 10,000 rows, from anywhere in the file, and such a row among them stops it too. If it stops before any row has reached the map, nothing is drawn and a pan or a zoom loads nothing; item 113 gives what the status line says and what helps. If rows have reached the map first, they stay on it, the status line says that part of this view failed to load, and a later pan or zoom asks for the areas in view. With no filter, that load asks for every row of a file of at most 10,000 rows, so opening such a file again meets the same row again. The Table, with its scope on **Filtered**, asks for at most 1,000 rows (item 54); if it meets such a row, it stops and says that it could not be loaded, with a code and a message. Colour by takes its values from the same request (item 65), so it then applies nothing. An export with **Whole dataset** chosen asks for every row, so one such row stops it and no bundle is made. With **Current view** chosen, an export stops in the same way if it reads such a row. Only a file read as Polygon can be exported (item 32). A filter on a column other than the geometry that leaves out every such row keeps those rows from stopping the map and the Table. A filter that keeps one of them does not, and a filter cannot name the geometry column, so it cannot ask for empty geometries as such. An export does not use the filter (item 8), so a filter does not help there.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-22-37 (item 3) and ADV-2026-12-23-06 (items 2 and 3) for the form governance/forms/frontends/A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md. The new ask for the area can be put off when the queue of tiles to fetch is full, or while the view is over its render budget with no room left; the area is then asked for at a later plan. The title and the sentences on empty geometries, the first load, the Table, an export and a filter are the advisor's wording under the same delegation, ruled in ADV-2026-12-24-14 (item 6) and fenced whole in ADV-2026-12-24-33 with the reviewer's pairs (state/consults/2026-12-24-item-107-the-empty-shapes-that-stop-a-request-reviewer-read.md and state/consults/2026-12-24-three-limitation-texts-a-failed-first-load-screen-readers-and-item-107-clause-by-clause-reviewer.md). That a row of zero bytes stops the stream, and that a filter on another column keeps such a row out, a row cut short and one of zero bytes among them, rests on run Z of state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md: eleven small files, the engine and not the app. -->
```

My own words in it, beside the pairs: the number 113 in its pointer, and in the comment the clause that names this ruling and the two reads.

5. The new item on a first load that fails, 113. 4373 bytes, sha256 8ace52ffefea56c3d9731c9da43a9bfecd24a912373dc7eb96958a7a756ee9f0:

```
113. **When the map's first load fails, the status bar does not say why, and what it advises does not always help.**
    The map's first load runs when a file or a project is opened, and again after an Apply, a Clear or a change to a filter card, and in the Colour by case that item 56 names. If it starts and then fails, the status bar in most cases says so, but it gives no cause, and neither the attention strip nor Problems (item 77) lists the failure. Only when the load fails because the file changed or can no longer be watched does the attention strip say so (item 23), and then the status bar does not. What the app knows of the cause is written to the session log, with a code when the engine gave one. The Table tab can show a code and a message, if its own reading fails too (item 107).
    - *"The map couldn’t load data from this file. Reopen the file to try again."* Opening the file again starts a new load. It helps when the cause has passed, such as a broken connection inside the app. It does not make a row readable that the app cannot read (items 31 and 107). A filter can keep such a row out, as item 107 says.
    - In a session opened from a project, opening the same project again is refused, because it is already open. Clear in the Filter section starts a new load and keeps the project open, but the session then has no filter, and the map moves to the features that arrive and not to the place saved with the project. The project file keeps both until you save. Opening another file or project first, and then this project again, also starts a new load; changes that were not saved are lost.
    - If the filter is applied, changed or cleared, you pan or zoom before the new first load has ended, and that load then fails, the status bar can say *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* although every area in view was loaded. The next pan or zoom takes the sentence away.
    - In two cases the status bar does not say that the load failed. If you press Cancel during the first load after an open, it says that filling stopped and that the rest of the view was not loaded. If you pan or zoom before a later first load has ended, and the view is then over the render budget, it says that parts of the view are not drawn, to stay within that budget.
    - If the app ends the session, because the file changed or can no longer be watched, while one of these sentences stands, the sentence stays, and a pan or zoom then loads nothing. The attention strip says what happened and that the file must be opened again (item 23).
    *Read from the code of `main` on 2026-12-24; the app was not run for it.*
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-24-33 on the architect's paper (state/consults/2026-12-24-a-failed-first-look-what-the-user-sees-and-can-do-an-architects-paper.md) and on the reviewer's clause-by-clause read of it (state/consults/2026-12-24-three-limitation-texts-a-failed-first-load-screen-readers-and-item-107-clause-by-clause-reviewer.md), made in the code of main at 096831fba; no clause was seen in the running app. The first quoted sentence is the human's, and the second holds the human's phrase "part of this view failed to load"; neither is changed here. Narrow cases the text leaves out, from the same read: the Cancel case also holds after an Apply or a Clear, if the map has loaded nothing since the open; a Cancel pressed before the load's request is granted leaves the "Reopen the file" sentence standing; once the app has ended the session, the same project can be opened again; changes that were not saved stay in the kernel's record and would be offered only after a crash; a move too small to make a plan does not take the second quoted sentence away. A further sentence, "The map couldn’t load data for this view. Pan or zoom to try again.", shows after an Apply or a Clear when no row arrived and the map had loaded before; its advice does make a new request. By the same read, the sentence that begins "Showing all features in view" can also stay after the app has ended the session. The repair ordered in ADV-2026-12-24-18 (item 1) changes the points on a project, on a filter followed by a pan or zoom, and on the session's end; the piece that lands it replaces them. -->
```

6. The new item on screen readers, 114. 1787 bytes, sha256 613a0636f80a6db3d5b8e7b413dbbae109a55b7ffcc91454bd72d114a1e067a4:

```
114. **Whether a screen reader reads the app's messages aloud is not established, and one message was not read.**
    The app marks many of its messages, but not all, so that a screen reader can speak them when they appear. The mark does not make sure that a message is spoken. In the one recorded run in which Windows Narrator is known to have been on, with the build for version 0.2 that was tried on 2026-12-16, the file was opened again while features were selected, and Narrator did not read the status bar's line that the selection had ended. The cause is not known. Do not rely on hearing that the map failed to load, that an open was refused, or that a view is incomplete.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-24-33 on the architect's reading (state/consults/2026-12-24-narrator-did-not-read-the-status-bar-notice-and-what-t6c-shows-a-reading-architect.md) and on the reviewer's clause-by-clause read of it (state/consults/2026-12-24-three-limitation-texts-a-failed-first-load-screen-readers-and-item-107-clause-by-clause-reviewer.md). The build is release/v0.2 at 2e3cb4a0, at the human's sitting of 2026-12-16; item 93 of KNOWN-LIMITATIONS.md on release/v0.2 tells the same fact. The human's filed answer is that Narrator did not read the status; that this is the status bar's line on the ended selection is the advisor's reading (ADV-2026-12-17-21, item 3). At the sitting of 2026-12-06 the same row was answered with doubt whether Narrator was on. That no other run with a screen reader is on record rests on the custodian's search of the directives and of the walkthrough. By the reviewer's count at main 096831fba, 32 elements carry role="status" or role="alert" and none uses aria-live. -->
```

Both new items go at the end of the section for main, 113 first, with one empty line before each. The two with one empty line between them: 6162 bytes, sha256 448aeef625203a797125576d97212f2af7410efce27be4256b5403f7335bff45.

7. Item 56, two pairs. In its text, the reviewer's K-1 with the number put in. Old, 59 bytes, once in the file:

```
or that part of this view failed to load. The Table cancels
```

New, 95 bytes:

```
or that part of this view failed to load, except in the cases item 113 names. The Table cancels
```

At the end of its comment. Old, 76 bytes, once in the file:

```
sha256:04b183521365b3792a59520478cf39f39a2cc150bde96b32191b893b44da52c1. -->
```

New, 412 bytes:

```
sha256:04b183521365b3792a59520478cf39f39a2cc150bde96b32191b893b44da52c1. The words "except in the cases item 113 names", in the sentence on a first look whose stream fails, are the advisor's wording under the same delegation, ruled in ADV-2026-12-24-33 on the reviewer's pair K-1 (state/consults/2026-12-24-three-limitation-texts-a-failed-first-load-screen-readers-and-item-107-clause-by-clause-reviewer.md). -->
```

8. The two source comments of items 113 and 114, and the comment clause of item 56, are my words, built from the reviewer's notes. No gate has signed them as they stand. The narrow check of item 10 signs each of their clauses or says which it cannot.

9. The numbers. 113 and 114 are right if pull request 478 has merged and no other item has taken them. If another piece takes one first, a script puts in the next two free numbers, in the two items, in item 107's pointer and in both pairs of item 56, three digits each, so that no size changes; the narrow check reports the new hashes.

10. The piece. Documents only, on main, one file, the five-line form, cut after pull request 478 has merged. A script takes every text from this ruling at its size and hash; nothing is typed. The gate is the reviewer's alone, narrow, at the head: the texts equal the fences and every other line is main's; each clause of the three comments of item 8; the numbers and every cross-reference; whether pull request 466, merged today, makes a clause of item 113 untrue; the three posture sentences. A clause found untrue comes to me before the merge request.

11. The two leads of the reviewer's section 8 stand in item 113's comment and need no item of their own: the repair of ADV-2026-12-24-18 item 1 ends the second.

12. When that repair merges, three points of item 113 and one sentence of item 107 become untrue. Their replacing words are fenced with that piece's build gates, as ADV-2026-12-24-32 item 2 has it, and land in its pull request.

Work this ruling orders: the documents piece with its form, its script and the reviewer's narrow check; nothing in item 31.
