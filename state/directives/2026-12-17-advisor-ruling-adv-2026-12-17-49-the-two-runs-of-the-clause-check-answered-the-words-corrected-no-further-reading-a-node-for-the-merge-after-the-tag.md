Advisor's ruling under the delegation of 2026-11-13.

**ADV-2026-12-17-49. The architect's check of ADV-2026-12-17-36 Part A, both runs: my words corrected.** It changes items 1, 3, 4 and 8 of that ruling's Part A, adds one sentence under item 42, and changes two lines of ADV-2026-12-17-40 item 2. Nothing else of either ruling changes.

Read by me: run 1's report as filed on main (its first line; the rows of items 1, 3, 4, 6, 91, 92, 93 and 94; item 94's table; items 14 and 15; the sizing; the files read) and run 2's report as filed on main (its first line, section 1, the table whole, sections 3 to 5). On `release/v0.2` at 8a3f6cf1: the opening of `KNOWN-LIMITATIONS.md`, items 9 and 42 with their paragraphs, the first lines of item 31, the bold line of item 32, the middle heading; the row-scope sentence of the shell's publish module; the last-click lines of the Feature tab; the marked statements of the surface registry; the status contribution of the notice that the selection ended; walkthrough row N9. In the record: the audit of 2026-12-05, its Part 2 and its list of what it did not get to; ADV-2026-11-21-16 item 4; ADV-2026-12-06-06 items 3 to 7; the names of the filed answers of 2026-11-26. Not read: `RELEASE-0.1.md` (clause 1.2 rests on run 1's row); the split's table; what the Feature tab's id line prints.

1. **The title and the opening (Part A item 1) are replaced whole by:**

````text
# Known limitations — Spatial IDE v0.2.0

*What this release does not do, declared rather than discovered. This file is cut for v0.2.0 and has
two parts. The first part began as the list of v0.1.0, the release before this one. The artifact of
v0.1.0 is the installer that release carries, walked through by the operator on a clean
Windows account (`frontends/shell/MANUAL-WALKTHROUGH.md` Part M; the sittings are recorded verbatim
in `RELEASE-0.1.md` Amendments 15–18). Part M was run across two builds: the rows whose code paths
the final build changed (M1–M5, M7, M12 mode 3, M14, M15 and the hover row) were re-run on it; the
rows it did not touch (M6, M8, M9, M10, M11, M12 modes 1–2, M13) stand from the candidate build
`998be05`, with `git diff --stat 998be05 13471a9` as the proof that nothing under their paths
changed — the classification and that diff are Amendment 17's. Where a reading of v0.2.0's code
found that this release differs from a line of the first part, a paragraph under that line whose
first words name v0.2.0 says how, and that paragraph is what holds for this release; a line with no
such paragraph under it was not found to differ. The second part, under the heading "In v0.2.0,
since v0.1.0", holds items declared after v0.1.0, and with them the faults that v0.2.0 is known to
hold and does not fix. What the operator sat for v0.2.0 is in the result logs of
`frontends/shell/MANUAL-WALKTHROUGH.md`; their answers stand there and, word for word, under
`state/directives/` on `main`. Each line carries its source in an HTML comment so it can be
checked. No line here states a speed, a duration or a rate: this release makes no performance claim
at all (`docs/08_Testing.md`).*
````

   What changed, by run 1's clauses: 1.2, the installer is no longer said to be built from the tag; 1.4, the paragraphs are known by their first words and not by a bold label; 1.6, the second part is not called the whole of what was declared since v0.1.0; 1.7, nothing is said of the builds the operator sat on, which the filed answers do not record; 1.8, the answers are said to be on `main`. Clause 1.5 holds by run 2 once item 3 below and Part A item 5 are in the file.

2. **The two lines in italics under the middle heading (Part A item 3) are replaced by the two below.** The heading stays as ruled.

````text
*The lines below describe v0.2.0, not the v0.1.0 artifact the header above describes, unless a line
says so.*
````

   Run 1 could not say that every line below is true of v0.2.0, because the items of the second part have not all been read against the tip. The audit of 2026-12-05 read some of them and names those it did not. The human's approval of ADV-2026-12-17-05 has the piece correct each sentence that the audit or a reading since found untrue of the branch; it does not ask that every sentence be read again. I order no further reading. This is in my digest for the human to overturn.

3. **Item 9's paragraph (Part A item 4) is replaced by:**

````text
**In v0.2.0 (not in the v0.1.0 artifact above).** The app reads Polygon, MultiPolygon, Point, LineString and MultiLineString geometry, so the title's "Polygons only" and the first refusal quoted above hold of v0.1.0 alone. Item 31 says which files are still refused, and item 32 which files that open cannot be published.
````

   This answers run 2's rows 9.1 and 9.2 and its note (c).

4. **The paragraph under item 42 gets one sentence** (run 2's note (a)). Old, found once in the branch's file:

````text
 It can be chosen as soon as the map has drawn the file's data. The v0.1.0 build still behaves as described above.
````

   New:

````text
 It can be chosen as soon as the map has drawn the file's data. The approval dialog's Row scope line now names that area as "the map's extent when Export interactive map… was clicked", gives the four numbers, and ends "not the whole file". The v0.1.0 build still behaves as described above.
````

   The worker's script takes the two quoted spans from the string of the row-scope sentence at the piece's head and types neither.

5. **Item 14's paragraph (Part A item 6) stands.** The installer's name becomes true when the version piece has merged, and ADV-2026-12-17-40 item 6 has that piece's reviewer say the name as built. A name that differs comes to me.

6. **Item 93 (Part A item 8): its last sentence is replaced.** Old: `What the app does to announce the notice has not yet been read against this, and no other screen reader was tried.` New:

````text
Read in the code since: the app puts the part of the status bar that announces the notice on screen together with the notice's text, not before it. Whether that is why Narrator did not read it has not been tried, and no other screen reader was tried.
````

7. **Item 94 (Part A item 8) is replaced whole by:**

````text
94. **Some of the text the app shows begins with `[P6 placeholder]`.**
    The mark was put on a string whose wording the operator had still to see. In v0.2.0 many strings still carry it. Some of them the operator has since accepted or given other words for, and the piece that takes the mark off or enters those words is not in this release. Fourteen of them the operator has left marked: twelve statements about the window's regions, the tools, the selection and pinning the inspected feature, and two of the three lines of the Feature tab that begin "Last click", the two shown after a click on a feature.
````

   This answers clauses 94.2, 94.3 and 94.4: three marked lines begin "Last click", and the third is one of the twenty strings the human moved out of the set that keeps its marks, at block (v); one of the twelve is about pinning; and the item no longer says that the marked strings are of two kinds only.

8. **Items 91 and 92 stand,** and so do Part A items 2, 5 and 7. Clause 91.2 says that something is not known, and nothing in the record says otherwise. Run 2's row 14.3, the SHA-256 on the release page, is the human's act at the release; it goes into my note to them when the branch is ready.

9. **Walkthrough row N9 stays as it is on `release/v0.2`.** It names the old middle heading, and after this piece that heading has a new name. The walkthrough is not one of the three documents the human named for the piece, and I do not ask for it. On `main` the row's words follow the heading when the branch is merged into main after the tag; I rule them then. The eleven forms that quote the old heading or the old label quote history and stay.

10. **README, the paragraph on the evidence (ADV-2026-12-17-40 item 2).** Two lines of that fence are replaced, for the reason of clause 1.7. Old:

````text
written. The operator sat the walkthrough (`frontends/shell/MANUAL-WALKTHROUGH.md`) on a checkout
of that branch, in sittings up to 2026-12-16. Their answers are filed word for word under
````

   New:

````text
written. The operator sat rows of the walkthrough (`frontends/shell/MANUAL-WALKTHROUGH.md`) for
this release, in sittings up to 2026-12-16. Their answers are filed word for word under
````

   The section on main's README that pull request 437 merged says "on a checkout of that branch". It stays until the branch's README replaces it at the merge after the tag.

11. **What the docs-only piece's reviewer reads of this ruling, at the piece's head:**
   - item 1: that each paragraph the opening speaks of begins with words that name v0.2.0;
   - item 3: that the old refusal's words are in no source file of the engine, the kernel or the shell, and that item 32's bold line says what my last clause says of it;
   - item 4: the two quoted spans against the code;
   - item 6: the sentence against the status contribution of the notice;
   - item 7: the count of strings that carry the mark at that head, that the fourteen are among them, and that at least one other is a string the human accepted or gave other words for in their filed answers. A count that does not fit the item's words comes to me.

   The comment under each paragraph or item this ruling changes names this ruling beside ADV-2026-12-17-36, in the pattern of that ruling's item 9.

Work this ruling orders: no new piece and no new node. The docs-only piece takes these words with those of ADV-2026-12-17-36, -40, -41 and -48. Row N9's words on main belong to the one merge of `release/v0.2` into main after the tag. The custodian sees that the plan holds a node for that merge; if it holds none, it adds one, `v0-2-merged-into-main-after-the-tag`, proposed and waiting for the human's tag, whose record lists what I rule at it: the conflicts in `KNOWN-LIMITATIONS.md`, main's paragraphs under items 97 and 98 (ADV-2026-12-17-48 item 6), row N9's words, and main's README section.
