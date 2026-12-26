Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-60. Repair A of the failed first load: five places of words after the two narrow reads, with new fences for item 113 and for ADR-028's note. In those two texts this ruling replaces the fences of ADV-2026-12-24-51 items 2 and 4, and nothing else of that ruling.

Read by me, on main at 590c2e3456048c8eeab77223882285c23678516b: the architect's narrow read of the note, whole; the reviewer's narrow read of the words in its first lines and its findings N1 to N3. By my script, the branch's head 01afe060e58bee6ba591b4a8e2011f816f011c13 holds item 113 and the note as ADV-2026-12-24-51 fenced them. Not read: the reviewer's sections 1 to 11.

Both reads ended PASS WITH NOTES with nothing blocking. The reviewer finds the texts as fenced, 4 of 4, no code line changed after the gates, and posture (a), (b) and (c): changes nothing.

1. Item 113, the reviewer's N1: yes, and in the visible text too, since a person can reach the case in a slow load. Both pairs are the reviewer's words.

   Old: If you pan or zoom before a later first load has ended,
   New: Once the map has loaded data, if you pan or zoom before a later first load has ended,

   Old: a pan or zoom during the first load after an open does not change what the status bar says of that load, because the map has no areas to ask for yet.
   New: a pan or zoom during the first load after an open, or during a later one while the map has loaded nothing since the open, does not change what the status bar says of that load, because the map has no areas to ask for yet.

   Item 113 with its comment is then 5020 bytes, sha256 491dfbf57948c8e3fb679fa015649c231a082af70587d0c251b8889ed45fe3ef; without the comment 3148 bytes, sha256 9f14a5a726e96400a61bd0e4330ee2391e3d9b2523e654547f0dd94220149c5d. The whole item:

```
113. **When the map's first load fails, the status bar does not say why, and what it advises does not always help.**
    The map's first load runs when a file or a project is opened, and again after an Apply, a Clear, a change to a filter card or a Recover that brings a filter back to an open project, and in the Colour by case that item 56 names. If it starts and then fails, the status bar in most cases says so, but it gives no cause, and neither the attention strip nor Problems (item 77) lists the failure. Only when the load fails because the file changed or can no longer be watched does the attention strip say so (items 23 and 57), and then the status bar does not. What the app knows of the cause is written to the session log, with a code when the engine gave one. The Table tab can show a code and a message, if its own reading fails too (item 107).
    - *"The map couldn’t load data from this file. Reopen the file to try again."* This is shown for a file opened directly, also after it was saved as a project. Opening the file again starts a new load. It helps when the cause has passed, such as a broken connection inside the app. It does not make a row readable that the app cannot read (items 31 and 107). A filter can keep such a row out, as item 107 says.
    - *"The map couldn’t load data from this file. To try again, open another file or project, then open this project again."* This is shown in a session opened from a project, because opening the same project again is refused while it is open. Following it starts a new load, with the same limits as above. Changes that were not saved are lost, and the app does not ask first; only after a crash can it offer them again (item 76). Clear in the Filter section also starts a new load and keeps the project open, but the session then has no filter, and the map moves to the features that arrive and not to the place saved with the project. The project file keeps both until you save.
    - Once the map has loaded data, if you pan or zoom before a later first load has ended, the status bar speaks only of the areas in view, and not of the first load. After a first load that failed with rows already on the map, the next pan or zoom does the same. Where the areas in view were all loaded, the status bar says *"Showing all features in view"*, and a first load that failed is then told only in the session log. The Console shows that a line was written to that log, and not what it says.
    - If you press Cancel during the first load after an open, the status bar says that filling stopped and that the rest of the view was not loaded, and not that the load failed.
    - If the app ends the session, because the file changed or can no longer be watched, the status bar shows no sentence on loading until the next file or project is opened. The attention strip says what happened and that the file must be opened again (items 23 and 57).
    *Read from the code on 2026-12-24. In runs of the app that day, on a file whose first row is cut short, the first two quoted sentences were seen, and the status bar's sentence on loading was seen to go when the file changed.*
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-24-33 on the architect's paper (state/consults/2026-12-24-a-failed-first-look-what-the-user-sees-and-can-do-an-architects-paper.md) and on the reviewer's clause-by-clause read of it (state/consults/2026-12-24-three-limitation-texts-a-failed-first-load-screen-readers-and-item-107-clause-by-clause-reviewer.md), made in the code of main at 096831fba, and changed in ADV-2026-12-24-51 for the piece of the form governance/forms/frontends/A-FAILED-FIRST-LOOK-THE-THREE-UNTRUE-SENTENCES-PREREGISTRATION.md, from the clause tables of its two build gates (state/consults/gates/2026-12-24-a-failed-first-look-the-three-untrue-sentences-build-gate-architect.md and state/consults/gates/2026-12-24-a-failed-first-look-the-three-untrue-sentences-build-gate-reviewer.md). The first quoted sentence is the human's. The second has the human's first sentence and the advisor's second, and is shown in this place by the human's approval ADV-2026-12-24-31. Neither is changed here. Narrow cases the text leaves out: the Cancel case also holds after an Apply or a Clear, if the map has loaded nothing since the open; once the app has ended the session, the same project can be opened again; if an export is cancelled on the way that the second quoted sentence names, the project can be opened again only once that export has ended; a pan or zoom during the first load after an open, or during a later one while the map has loaded nothing since the open, does not change what the status bar says of that load, because the map has no areas to ask for yet. A further sentence, "The map couldn’t load data for this view. Pan or zoom to try again.", shows after an Apply or a Clear when no row arrived and the map had loaded before; its advice does make a new request. -->
```

2. The note, the place on the status line: the architect's words, "this ADR's persistent status", which is the term of the ADR's own Amendments 3 and 4. The reviewer's optional words are not taken.

3. The note, the architect's pairs 2, 3 and 4: yes to each. With pair 3 the architect corrects its own build gate: the reopen clause as first fenced was wider than the code and than the note above it.

   Old: After an open has ended, the status line shows no sentence until the next open is admitted.
   New: After an open has ended, this ADR's persistent status shows no sentence until the next open is admitted.

   Old: **What changes.** Once a plan has run, a failure of the first look
   New: **What changes.** Each open, Apply or Clear begins a new first look, and a plan counts here only if it ran after that look began. Once a plan has run, a failure of the first look

   Old: The complete sentence at rest over a tile that failed or is not whole, or
   New: The complete sentence at rest over a tile of the last plan's cover that failed or is not whole, or

   Old: it means such a tile. The plan's tiles,
   New: it means such a tile; so does "failures" in Amendment 2 (c), once a plan has run. The plan's tiles,

   The heading is unchanged. Heading, empty line and paragraph together are then 2248 bytes, sha256 1c0f4be7f948bd822f74d7e2691fe709c272287ef5bfea8282e015194122435d:

```
## Appended note, 2026-12-24 (the advisor's ruling under the delegation of 2026-11-13): once a plan has run, a failed first look no longer gives the failed-load sentence

> **Trigger.** The failed-load sentence could stand over a view whose every tile was whole, because the first look had failed. This is not Amendment 2's reopen condition (2), which speaks of a completeness claim. The piece of the form `governance/forms/frontends/A-FAILED-FIRST-LOOK-THE-THREE-UNTRUE-SENTENCES-PREREGISTRATION.md` is the answer. **What changes.** Each open, Apply or Clear begins a new first look, and a plan counts here only if it ran after that look began. Once a plan has run, a failure of the first look is not counted among the failures of the covering tiles: the failed-load sentence then needs a tile of that plan that failed, and where the note above says "where a load failed", it means such a tile; so does "failures" in Amendment 2 (c), once a plan has run. The plan's tiles, its cover, the view shown and the render budget decide the sentence, as the notes above say. A look that fails before any plan has run keeps its own sentences; in an open that came from a project, the one shown where no tile frame exists says how that project can be opened again. After an open has ended, this ADR's persistent status shows no sentence until the next open is admitted. **What does not.** The latch, the protection, the order of the sentences, the accounting of the tiles and the log line of the look's end are unchanged. No rest is declared while the look still runs. **What is left.** Once a plan has run, or after a Cancel, a failed first look is told only in the session log; the Console shows that a line was written there, and not what it says. Rows that no request for an area finds can be missing under the complete sentence, as items 31 and 90 of `KNOWN-LIMITATIONS.md` say. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence at rest over a tile of the last plan's cover that failed or is not whole, or the failed-load sentence after a plan where only the first look failed, reopens this as a defect.
```

4. How it is committed. Two commits of words, the item's first and the note's as its own. The note stands on the branch alone and on no accepted line of main, so the commit that changes its lines there rewrites no history and leaves the file, against main, with an append and nothing else. The merge check compares the ADR at the head with main's file plus this fence.

5. No further read. Every pair is the reading gate's own, word for word, and the merge check compares each with the two reports.

6. The architect's two timing cases inside one request round trip are not this piece's, and no comment is changed for them now. They stay a lead under the piece's node.

7. The merge still waits for the macOS job's result at the new head and for the shell workflow's own green run there.

Work this ruling orders: the two commits of item 4 on repair A's branch; the closing amendment.
