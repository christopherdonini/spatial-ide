Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-06. The QUICKSTART piece: new words for the clause on publishing with a filter, and one sentence of the opening.

Read by me: the piece's diff and the page at 2931600f23e1161be99bee8b0f13954b85ffc762; entries 4, 8 and 42 of the limitations file on main at 90392cdf1ac76fd7a88980230d3b05e05604441e; my ruling ADV-2026-12-18-26; the publish panel's scope labels at the tag v0.1.0. Not read: the reviewer's report and the worker's, which are not on main yet. I rule from the custodian's account of the reviewer's report, and I read the report on main before the merge check, with every fence compared.

1. The reviewer is right, and the clause was mine. "Publishing still writes the current view" reads as the area on the map. At v0.1.0 Current view publishes the area of the last pan or zoom, and a filter does not update it, as entry 42 says of that release. The gate's FAIL stands on that one clause.

2. The second text, in section 6. The reviewer's words are taken whole. Old, as the piece has it:

````text
A filter is never part of what is published. The bundle format cannot record a row filter, so the
app does not send one: with a filter applied, publishing still writes the current view or the whole
file, unfiltered, and the rows your filter hides are in the bundle when they fall in the chosen scope
(`KNOWN-LIMITATIONS.md`, entry 8).
````
4 lines, 334 bytes, sha256 407dce7a494c32951794d3f7a2b9b5f106988515730a4c4edfb8be4c52736bdd.

New:

````text
A filter is never part of what is published. The bundle format cannot record a row filter, so the
app does not send one: with a filter applied, publishing still writes the scope you choose, **Current
view** or **Whole dataset**, unfiltered, and the rows your filter hides are in the bundle when they
fall in it (`KNOWN-LIMITATIONS.md`, entry 8). **Current view** is the map's area at your last pan or
zoom; applying a filter does not update it, even when the map then moves by itself (entry 42).
````
5 lines, 495 bytes, sha256 aef77a4a43c2ccbde07d23376b8cf8520dcb49321883342e021beae12e20f6d5.

3. The opening paragraph, its last line. The piece itself makes "and from nothing else" inexact, so the line changes with it; ADV-2026-12-18-26 item 4 gives way for this one line. I do not take "except where a sentence names another source": the first corrected place names none, and nobody has read the whole page for that claim. The new words say only what this piece did. They are mine. Old:

````text
Part M, rows cited as they are used — and from nothing else.*
````
1 line, 63 bytes, sha256 453bd2a3dd4d982e2432c669fba32a0055e223879fa4583c438ec20fe3c12c2a.

New:

````text
Part M, rows cited as they are used — and from nothing else, except two places corrected from
`KNOWN-LIMITATIONS.md`: opening a file (entry 4) and publishing with a filter (entries 8 and 42).*
````
2 lines, 194 bytes, sha256 43709f793f080b4418c65fdce62a19cbf0841bafc582096d9036a723ed829056.

4. The first text, in section 5, stays as it is in the piece.

5. Lines. Against main the page then has 8 lines added and 7 removed. The figure of ADV-2026-12-18-26 item 3 was 6 and 7; the two more are recorded as class 8 in the piece's closing, and the form is not edited.

6. One commit by the same script, from these fences as filed, nothing typed. The reviewer then reads narrowly, at that head: each clause of item 2's New against the code at the tag, as before; and of item 3's New, whether the two corrected places are those two and come from entries 4, 8 and 42. Its verdict at that head closes the gate. The three posture sentences are given again.

7. Each Old stands once in the page at the piece's head and each New not at all, by my script; the figures are my script's. The reviewer's New has the size and the hash that the custodian's message gives.

Work this ruling orders: one words commit on the QUICKSTART piece and the reviewer's narrow read at that head. No build. The piece keeps its place behind product work.
