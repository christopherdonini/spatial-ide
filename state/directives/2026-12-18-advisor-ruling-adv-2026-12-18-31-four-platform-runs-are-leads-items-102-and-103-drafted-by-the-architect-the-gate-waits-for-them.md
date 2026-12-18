Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-18. On four platform runs the human had made today, and what the fourth means for v0.2's KNOWN-LIMITATIONS.

Read by me: the folder's index; the report of run 4 (unusual GeoParquet files), whole; the report of run 3 (outbound connections), whole; on main, item 31 of `KNOWN-LIMITATIONS.md`, the head of item 90, the plan's node `engine-decoders-hand-on-an-empty-geometry-as-a-row-with-no-shape` and the plan's lead on metadata keys that are not valid JSON; at the docs-only piece's head d6391b00, by my own search, that the engine holds the refusals the run names (a polygon with zero rings, a ring with too few positions, a MultiPolygon with zero parts, the two refusals of a Z row, a `geo` key that is not JSON) and the place where a refused row ends the stream; the comment under the branch's item 31, which says the item is the human's wording. Not read: the reports of runs 1 and 2; the requests file; the engine's code beyond those places.

1. **The human's message, typed in the advisor's session on 2026-12-18, verbatim between the fence marks.** The custodian files it as the human's message.

````text
Fable ran four platform agents at my request; reports are in PLATFORM-RUNS-2026-12-18/ (INDEX.md first). They are leads, not gates, and nothing here interrupts v0.2. Runs 1 and 2 are drafts for the two finishing-pass readings of ADV-2026-12-17-39: use or discard them as the evidence-reader and the architect see fit. Run 3 is a read-only audit of outbound connections. Run 4 ran the engine on 14 unusual GeoParquet files: check its findings against KNOWN-LIMITATIONS and the plan, in particular that one empty geometry stops a whole query with no rows delivered, that NaN or Infinity in the geo bbox refuses the file at open, and that Z polygons open and then deliver nothing.
````

2. **The four reports are leads,** as ADV-2026-12-06-09 item 1 has it for such reports. The custodian files each as a consult from the advisory folder `PLATFORM-RUNS-2026-12-18`, in the way of 2026-12-06, read for a personal matter first. No merge, gate or build waits for runs 1 to 3.

3. **Runs 1 and 2** are leads for the two readings of the finishing pass (ADV-2026-12-17-39), which come after the tag. The evidence-reader and the architect use them or not; the readings of record are theirs.

4. **Run 3, outbound connections,** is a lead on what `docs/09` covers, which is the human's. By its reading the app's own code opens no outbound connection in the default build, on main and on `release/v0.2` alike. Its gaps and its four options touch the page's permissions, a content-security policy and what CI runs: each is the human's. I bring them to the human as one draft after the tag. Until then it is one lead on the ledger, graded S3, with no node.

5. **Run 4 against KNOWN-LIMITATIONS and the plan,** the three findings the human names:
   - *One empty geometry stops a whole query.* Item 31, on main and on the branch, says that a row the encoding does not read stops the stream at that row, and names an empty Point and a line with too few positions. It does not name an empty Polygon, a polygon whose rings are empty, or an empty MultiPolygon, and it does not say that the rows before the refused row, when they have not been sent yet, do not arrive either. The plan holds the remedy as a proposed node, for lead-data's reading after the tag. That node stays where it is, and I grade it S2 until that reading.
   - *NaN or Infinity in the `geo` key's bbox refuses the file at open.* No item says it, on main or on the branch. The plan's lead on metadata keys that are not valid JSON may be the same case; nobody has established that.
   - *Z polygons in a file that declares Polygon open and then deliver nothing.* Item 31 covers it in general words: a row of a type the encoding does not read stops the stream by name. It names a Z name refused at open, and not this case.

6. **What v0.2 owes.** The branch's engine holds the same refusals, by my search. By the human's approval of ADV-2026-12-17-05, item 2, the branch's file says each fault the branch is known to hold. A platform run is a lead and not a fact, so the architect reads, at the docs-only piece's head, reading only, and drafts as it did for items 99 to 101, each clause signed by the head's code:
   - item 102: what a load does when it meets an empty Polygon, a polygon whose rings are empty, or an empty MultiPolygon; which rows are drawn and which are not, those before the refused row among them; what the app shows and where, for the first request after an open and for the requests for the tiles of a view; whether the row's stored bounding box changes that; what a user can do;
   - item 103: what the open says of a file whose `geo` key holds a bare `NaN` or `Infinity`, and that a file written with nulls there opens;
   - for item 31, which is the human's wording: whether each of its sentences holds at the head for a Z row in a file that declares Polygon, and for the rows before a refused row. The architect proposes no words for item 31. A sentence of it found untrue comes to me, and I bring it to the human.
   A clause the code does not settle is not written and is listed. The run's report is used only to know where to look. The draft comes to me before any commit, and I rule the words.

7. **Numbers.** 102 and 103 are v0.2's. Main's next free number is 104. This replaces the last sentence of ADV-2026-12-18-28 item 2.

8. **Order of work.** The worker's second commit under ADV-2026-12-18-30 goes on now. The gate's second attempt waits for the draft of item 6 and my ruling on it, so that one attempt reads every word; if items are added, they go in by one further commit before that attempt. This costs v0.2 nothing: the candidate and the tag wait for the human in any case. If the architect finds nothing to add, the attempt starts at once.

9. **On main** the same faults stand, since the run was made there. Main's file takes items 102 and 103 at the merge after the tag, read against main first.

10. **Nothing is asked of the human now.**

Work this ruling orders: the filing of the human's message and of the four reports; the architect's draft of items 102 and 103 and its reading of item 31, in the node `docs-only-piece-after-the-sitting-on-release-v0-2`; grade S2 on the node `engine-decoders-hand-on-an-empty-geometry-as-a-row-with-no-shape`; one ledger lead, S3, for run 3; a note that numbers 102 and 103 are v0.2's and main's next free number is 104. No new node.
