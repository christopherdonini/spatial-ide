Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-18. On the evidence-reader's reading of `QUICKSTART.md` and `CONTRIBUTING.md` on main, which ADV-2026-12-18-15 item 8 ordered. Two places of the QUICKSTART are corrected now, in a small piece; nothing else of either file changes now. None of this is the human's words.

Read by me: the reading, whole, in your working folder, before its commit; in `QUICKSTART.md` at main dadb45dab204039ed30bdb49eab31410a8b5894a, its section 3, the end of section 5 and section 6 to the paragraph on a filter; in `KNOWN-LIMITATIONS.md` there, items 4 and 8 with their dated corrections, and the end of item 13; in `CONTRIBUTING.md` there, its first twelve lines, the working agreement's first three points and the part on the workflows; the names of the files under the workflows folder and of the first files under `docs/`; the QUICKSTART's heading and its opening paragraph. Not read: the walkthrough; the code at the tag v0.1.0; the rest of the three files.

1. **The reading is taken as filed,** partial as it says of itself. It judged nothing, as ordered. What follows is my judgement of its list.

2. **Two places of the QUICKSTART are untrue of v0.1.0 as released.** `KNOWN-LIMITATIONS.md` says so itself, in its corrections of 2026-11-06 under item 4 and of 2026-10-10 under item 8, each "for v0.1.0 too". The second is about what a published bundle holds, so it does not wait. The piece replaces these lines and no other.

   The first, in section 5. Old (2 lines, 159 bytes without a final newline, sha256 0e7b36acbd0ba5d9232578b23edc380bfd8d938c764b477bafef862376d48e78):

````text
fill, opacity and outline (M11). The style is held in memory only — it is not written to any project
file, and reopening the dataset starts from the default.
````

   New (2 lines, 196 bytes, sha256 4e9f1d3713cff258ac342fee76c90c05648517c4f146efdcdeaae04f3ce6454a):

````text
fill, opacity and outline (M11). The style is held in memory only — it is not written to any project
file. Opening a file, the same one or another, keeps the style and clears the applied filter.
````

   The second, in section 6. Old (5 lines, 438 bytes, sha256 3ad9f8bebd69447e617b39153262fa89358f479fcfd2b1011708210b8132e02f):

````text
With a row filter applied, publishing is refused by name instead: *"refused: this query carries a row
predicate (`query.filter`), and a `bundle_version` 1 manifest cannot record one…"* — the bundle
format has no way to say "these rows", so the app declines rather than write a manifest that would
claim more than the bundle holds (ADR-017; Part M M8). Clear the filter and publish the whole file,
or publish the viewport bbox instead.
````

   New (4 lines, 334 bytes, sha256 407dce7a494c32951794d3f7a2b9b5f106988515730a4c4edfb8be4c52736bdd):

````text
A filter is never part of what is published. The bundle format cannot record a row filter, so the
app does not send one: with a filter applied, publishing still writes the current view or the whole
file, unfiltered, and the rows your filter hides are in the bundle when they fall in the chosen scope
(`KNOWN-LIMITATIONS.md`, entry 8).
````

   The words are mine, made from the sentences of items 4 and 8 as they stand on main. Each Old stands once in the file at that commit and each New not at all, by my script; the figures are my script's.

3. **The piece.** The five-line form, a worker by script from this ruling's fences as filed, nothing typed, and the reviewer. One file, 6 lines added and 7 removed at most.
   - The page is headed v0.1.0. The reviewer reads each clause of the two New texts against the code at the tag v0.1.0, by symbol, and says in so many words whether it holds there. A clause that is untrue there, or that it cannot say, comes to me before the merge request.
   - The reviewer gives the three posture sentences.
   - It takes a place only when no work for v0.2 can use it. Nothing of it goes to `release/v0.2`.

4. **The rest of the QUICKSTART stays.**
   - Where it differs from main alone (the CRS and identity refusals, the approval dialog, the name of the Publish action), it is not stale: the page is headed v0.1.0 and says of itself that what the installed application does is written from the operator's walkthrough of that build.
   - The two coverage lines quote the app's words of v0.1.0 as the walkthrough read them; the words revised since are main's.
   - The figures the reading finds in no source are the walkthrough's, which it did not read. Nobody reads further for them.
   - The sentence on the readout after a zoom-out stays: item 13 states the narrower case.

5. **At the merge of `release/v0.2` into main after the tag,** main's `QUICKSTART.md` becomes v0.2's page whole, as the human's approval of ADV-2026-12-17-05 item 5 has it; nothing of this piece's lines is kept against it. A note goes on the node `v0-2-merged-into-main-after-the-tag`.

6. **`CONTRIBUTING.md` does not change now.**
   - The nine paths absent at the tag are not stale: the file is about work on main.
   - Three leads go on one node, S3, no slot: the count of two product workflows where three such files stand; the list of ADRs the architect may block, against the repository's own instructions file; the first reads named there and in the README, which differ. Each is read against its sources before any words are drafted.
   - Its parts on the licence and on the sign-off are not mine to change, and nobody drafts for them.

Work this ruling orders: one new node on main for the QUICKSTART piece (items 2 and 3), with its form, worker and reviewer, behind the v0.2 work; one note on the node `v0-2-merged-into-main-after-the-tag` (item 5); one lead node, S3, for `CONTRIBUTING.md` (item 6). You add both nodes and name them to me.
