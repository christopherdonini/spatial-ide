Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-17. The third ruling of words for the docs-only piece of `release/v0.2`: `KNOWN-LIMITATIONS.md` on the branch. Part A is my words. Part B orders the architect's draft of four fault items, as ADV-2026-12-17-35 did for the QUICKSTART. Part C says what the clause check reads. None of this is the human's words. Nothing is written from it before the check.

Read by me: at the branch's tip 35552a3c, the file's title and opening, its middle heading, every visible line that names main, items 9, 12, 14, 56 and 68, the two unnumbered paragraphs, item 42's note and the file's last item; the audit of 2026-12-05, Part 2; the three parts of the architect's reading, whole; the tester's report of the run of 2026-11-23, its sections 1, 5 and 6; my ADV-2026-11-22-37; the human's filed answers for block (v) on steps 358 and 68, and for Z3; row Z3 of the walkthrough; the status module's sentences at the tip. By my script: the second fence under "Words" of the architect's second draft of 2026-11-22 on main, 867 bytes, sha256 41d53a78078ea37f1f90807b23e113dc8e8e00904377697fcdbb1baa462c52a8. Not read: the rest of the file; the branch's code beyond those sentences.

**Part A. My words.**

1. **The title and the opening paragraph are replaced whole,** from the file's first line to the end of the paragraph in italics, by:

````text
# Known limitations — Spatial IDE v0.2.0

*What this release does not do, declared rather than discovered. This file is cut for v0.2.0 and has
two parts. The first part began as the list of v0.1.0, the release before this one. The artifact of
v0.1.0 is the installer built from the v0.1.0 tag, walked through by the operator on a clean
Windows account (`frontends/shell/MANUAL-WALKTHROUGH.md` Part M; the sittings are recorded verbatim
in `RELEASE-0.1.md` Amendments 15–18). Part M was run across two builds: the rows whose code paths
the final build changed (M1–M5, M7, M12 mode 3, M14, M15 and the hover row) were re-run on it; the
rows it did not touch (M6, M8, M9, M10, M11, M12 modes 1–2, M13) stand from the candidate build
`998be05`, with `git diff --stat 998be05 13471a9` as the proof that nothing under their paths
changed — the classification and that diff are Amendment 17's. Where a reading of v0.2.0's code
found that this release differs from a line of the first part, a paragraph under that line that
begins **In v0.2.0** says how, and that paragraph is what holds for this release; a line with no
such paragraph under it was not found to differ. The second part, under the heading "In v0.2.0,
since v0.1.0", holds what has been declared since v0.1.0, and with it the faults that v0.2.0 is
known to hold and does not fix. What the operator sat for v0.2.0 was sat on builds of the release's
branch; their answers are in the result logs of `frontends/shell/MANUAL-WALKTHROUGH.md` and, word
for word, under `state/directives/`. Each line carries its source in an HTML comment so it can be
checked. No line here states a speed, a duration or a rate: this release makes no performance claim
at all (`docs/08_Testing.md`).*
````

2. **The labels that name main change, and nothing else of their paragraphs:**
   - Old ``**On `main` (not the v0.1.0 artifact above).**``, six times; New `**In v0.2.0 (not in the v0.1.0 artifact above).**`.
   - Old ``**Per-platform support levels on `main` (not the v0.1.0 artifact above).**``, once; New `**Per-platform support levels in v0.2.0 (not in the v0.1.0 artifact above).**`.
   - Old ``On `main` (not the v0.1.0 artifact above), the map's own load``, once; New `In v0.2.0 (not in the v0.1.0 artifact above), the map's own load`.
   - Old `On main, fixed by export-current-view-after-unreported-fit:`, once, in the visible text; New `In v0.2.0, fixed by export-current-view-after-unreported-fit:`.

   The comments keep their words. Where a paragraph's own text speaks of a project saved or a bundle exported on main before a fix, it stays: that is what it means.

3. **The middle heading and the two lines in italics under it are replaced by:**

````text
## In v0.2.0, since v0.1.0

*The lines below are true of v0.2.0, not of the v0.1.0 artifact the header above describes.*
````

4. **Item 9 gets a last paragraph,** after the item's last line, indented as the item is:

````text
**In v0.2.0 (not in the v0.1.0 artifact above).** The app reads Polygon, MultiPolygon, Point, LineString and MultiLineString geometry. Item 31 says which files are still refused.
````

5. **The paragraph that begins "Found 2026-11-16, true of v0.1.0" gets a paragraph after its comment,** with an empty line before it:

````text
*In v0.2.0 (not in the v0.1.0 artifact above): when such a request fails, the status line says so, in one of two sentences: "The map couldn’t load data from this file. Reopen the file to try again." or "The map couldn’t load data for this view. Pan or zoom to try again." Item 56 says when.*
````

   The two sentences are the status module's at the tip, each with its one curved apostrophe.

6. **Item 14 gets a last paragraph,** indented as the item is:

````text
**In v0.2.0 (not in the v0.1.0 artifact above).** The installer is `Spatial IDE_0.2.0_x64-setup.exe`. Nothing is signed for v0.2.0 either. The Authenticode reading above is of v0.1.0's file.
````

7. **Item 68 gets its sentences for v0.2,** after the sentence that ends its paragraph today, `it has not been seen in the running app.`, which occurs once in the file. In this order, with one space before each of the three:
   - the ten sentences that ADV-2026-11-22-37 approved, taken by script from the second fence under "Words" of the architect's second draft of 2026-11-22 as it is on main, with the size and hash I give above;
   - then:

````text
A pan or a zoom asks again for the tiles of the new view that are not loaded, unless the render budget is full; when there are more than the app can wait for at once, it keeps those nearest the centre of the view. So zooming in on the unfilled part, or panning it towards the middle of the map, loads it there, and a view as wide as before can leave its far part unfilled again.
````

   - then, in place of the closing sentence of ADV-2026-11-22-37 item 3, which is no longer true:

````text
This second effect was met once, on 2026-11-23, in 20 tries that a script made on a debug build of `main` from before the fix that main has since taken; that build is not v0.2.0's. After Zoom to layer a thin line of data showed at the top of the map with nothing above it, and the status line read *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."*; three notches of the wheel on that line then filled the band across the view. The script opened the file through a test hook and sent the keys itself, so how often a user meets this is not known. At the sittings for v0.2.0 the step that tries it was not tried.
````

   The two sentences on a pan or a zoom are the architect's, from the second part of its reading, where each clause is checked at the tip; I take them unchanged. The closing words are mine, from the tester's report of that run and from the human's answer "Step 358: no tries". Nothing else of item 68 changes, its bold line included. The fix of pull request 358 is not in v0.2, by the human's word.

8. **Four new items at the end of the file,** after item 77, each with an empty line before it, shaped as item 77 is: the bold line, then the paragraph indented by four spaces.

````text
91. **`publish-bundle --audit-show` refuses the whole audit log when one byte of it is not valid UTF-8.**
    The command reads the log as text before it prints any line. If the log holds a byte that is not valid UTF-8, anywhere, the command prints none of it and reports an error. Found by reading the code; how such a byte could get into the log is not known, and the command needs a development checkout (item 12).
````

````text
92. **A published bundle's page is `viewer/index.html`, and the address of the served folder itself shows no page.**
    When the bundle's folder is served over HTTP (item 12), the page to open is `viewer/index.html` under the served address. The folder holds no page at its top, so the served address alone shows none; the walkthrough's own server answers it with *not found*.
````

````text
93. **With Narrator on, the notice in the status bar was not read out.**
    At the sitting of 2026-12-16 the operator had Narrator on and opened the file again over a selection, which brings the notice that the selection ended. Narrator did not read the notice; in the operator's words, it said "spatial ide window, spatial ide webcontent or something similar". What the app does to announce the notice has not yet been read against this, and no other screen reader was tried.
````

````text
94. **Some of the text the app shows begins with `[P6 placeholder]`.**
    The mark was put on a string whose wording the operator had still to see. In v0.2.0 it still stands in two cases. It stands on strings the operator has since accepted or given other words for, where the piece that takes the mark off or enters those words is not in this release. And it stands on fourteen strings the operator has not accepted: twelve statements about the window's regions, the tools and the selection, and the two lines of the Feature tab that begin "Last click".
````

9. **Each new paragraph and item carries a comment,** on the line after it, in the worker's hand from this pattern: that the wording is the advisor's under the delegation of 2026-11-13 and not the human's words, ruled in this ruling by its id and item, and that each clause was checked against `release/v0.2` at the commit and in the file that the clause check names. For item 68 the comment that is there gets one sentence more, saying the same of the added sentences and naming ADV-2026-11-22-37 for the ten. For item 93 it names the human's filed answers of 2026-12-16 and row Z3.

10. **The numbers 91 to 98 are taken for v0.2's items.** Main's file does not use them until the branch has been merged into main after the tag.

**Part B. Four fault items, drafted by the architect at the branch's tip.**

11. For each, the architect reads the branch's code and drafts an item of the shape of item 8: a bold line that says in plain words what the user meets, then what happens, what the user can do, and what the words rest on: read in the code, a test, or a run. A clause it cannot say true is not written. No words are taken from main's file unless every clause is true of the branch.
    - **95: the filter panel says "Applied:" after a reopen whose saved filter is refused,** on the route the audit names: the data file was replaced by one that lacks the column the saved filter names. With it, one sentence for the paragraph under item 4 that says Open project "applies the filter and its cards as saved", which is untrue on that route.
    - **96: Enter pressed again right after a `/filter` condition was applied.** What the bar then does and shows, as far as the code says; what was not run is said as not run.
    - **97: after a view that the map paused for its render budget, the first pan or zoom to a view that fits.** What stays unfilled, what the status line says, and that the next pan or zoom loads it, if the branch's code says so. Main's fix is pull request 435; the branch does not have it.
    - **98: the render budget is counted on rows the map already holds.** What the user can meet because of it. Main's fix is in work; the branch does not have it.

    The draft gives the four items and that one sentence in fences, each clause with its symbol. I rule them then.

**Part C. What the clause check reads.**

12. Every clause of items 1 to 8, each as true, untrue or cannot say, with the symbol or the record. For item 1: that the two parts are as it says. For item 8's last item: that the twelve statements and the two lines are what the fourteen are, by the split's table and the code.

13. **The first part, line by line.** For each visible sentence of the first part that says what the app does, and has no paragraph under it that begins with the label: whether v0.2.0's code differs from it. Where it does, the check says so with the symbol and proposes no words; I give them. This makes item 1's sentence "was not found to differ" true or shows where it is not. The audit's list of items it checked may be used as a lead and is not evidence.

14. **The nine paragraphs whose label changes in item 2:** each as true of the branch or not, in so many words. The paragraph under item 4 is known untrue in one clause, which Part B corrects.

15. **Where else the old words stand.** A search of the branch's tree, outside this file and outside `state/`, for the old middle heading and for the old label: every script, test or page that reads or quotes them, listed with its path and symbol.

Work this ruling orders: the architect's clause check of Part A and its reading of Part C, and the architect's draft of Part B, in the node `docs-only-piece-after-the-sitting-on-release-v0-2`. No new node.
