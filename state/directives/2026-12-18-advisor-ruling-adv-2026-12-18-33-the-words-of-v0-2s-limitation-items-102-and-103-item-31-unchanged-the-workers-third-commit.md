Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-18. The words for items 102 and 103 of `KNOWN-LIMITATIONS.md` on `release/v0.2`, and my reading of the architect's verdict on item 31, as ADV-2026-12-18-31 item 6 has it. The items are my words, not the human's.

Read by me: the architect's draft of 2026-12-18 for items 102 and 103, whole, as filed on main (23575 bytes, sha256 e7662c7220211cb37c59c16091d221c9a21740ce07faf6feca065f7f6c245522); the report of the human's platform run 4, whole; `KNOWN-LIMITATIONS.md` at the piece's head a6f8a7adbe85b07281ec5cf146ae7c13322f8533, by my script; by my own search at that head, the two sentences of the status bar that item 102 quotes, each found once in the status module, the typographic apostrophe included. Not read: the code behind the draft's clauses, which the reviewer reads; the dependency's source that the draft cites for item 103's second clause.

1. **Items 102 and 103 are taken as drafted, item 102 with two sentences of mine at its end.** Each is a fence of two lines, entered at the file's end after item 101's comment, in this order, each with one empty line before it and the comment line of item 2 after it. The file then ends with item 103's comment and one newline.

   Item 102 (2 lines, 2718 bytes without a final newline, sha256 be4e27df1b283e76b35d5aca605fc3043556023576bbf34237a070eae891ac19):

````text
102. **A row whose geometry is an empty Polygon, a polygon whose rings are empty, or an empty MultiPolygon stops each of the map's requests that reads it, and rows that request read before it can be lost with it.**
    In a file read as polygons or under the MultiPolygon encoding (item 31), such a row does not stop the file from opening, since the open reads no geometry. Any request of the map that reads it stops at that row with the code `engine.wkb` and reads no row after it. The engine sends a request's rows in parts whose ends depend on the rows' size: the rows of parts already sent arrive, and the rows read since the last part was sent, up to the refused row, are not sent. If the request meets such a row before it has sent a part, none of its rows arrives. The map's first request after an open with no filter asks for up to 10,000 rows from anywhere in the file, whatever their stored bounding boxes, so in a file of at most 10,000 rows it always meets such a row, and opening the file again meets it again. If none of that request's rows arrived, the map draws nothing, a pan or a zoom loads nothing, and the status bar can say *"The map couldn’t load data from this file. Reopen the file to try again."* If some arrived, the map draws them, the status bar can say *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."*, and a pan or a zoom asks for the tiles of the view. A request for a tile reads the rows whose stored bounding box meets the tile, so it stops at such a row whose stored box meets the tile; a row whose stored box is missing, or has one of its four values missing, is read by no tile's request and stops none, and item 77 says what a stored value that is not a number does. A tile's request that reads no such row is not stopped. Once the requests for the tiles of a view have all ended, if one of them stopped, the status bar can say the same sentence on part of the view failing to load. The code `engine.wkb` and the refusal's text are written to the app's session log; they do not show on the map, in the strip above it or in the Console, where the entry for each of these requests reads `ok`. A filter that leaves out every such row keeps it from stopping the map's requests, since a row a filter leaves out is not read. A file written again without such rows is not refused this way. A row with a third dimension written in the EWKB form, in a file that declares only `Polygon`, stops a request in the same way; its refusal speaks of the EWKB flags and names no type. What this item says of the rows that are not sent, and of where the refusal shows and does not show, holds as well for each row that item 31 says stops a stream.
````

   Item 103 (2 lines, 847 bytes, sha256 604caff059aafa086d95fea3bca5f222c38a1154b924a95dad8dbaa7708968f2):

````text
103. **A file whose `geo` metadata holds a bare `NaN` or `Infinity` is refused when it is opened.**
    A GeoParquet file's `geo` metadata is read as JSON when the file is opened, and the parser the open uses reads no `NaN`, `Infinity` or `-Infinity`. A file whose `geo` metadata holds one of them written bare, for example as a value in the geometry column's `bbox` member, is refused at open with the code `engine.geo_metadata`, whose message says that `geo` is not JSON. The Layers region shows the refusal, and the Console lists the open as refused. A file written with `null` in those places of the `bbox` member instead is not refused for them: the open reads a `bbox` member that does not hold four or six numbers as if the member were absent. A file written again with numbers there, or with no `bbox` member, is not refused for it either.
````

2. **The comment line of each of the two items,** the same for both, with its four leading spaces (1 line, 492 bytes, sha256 b72785f73ce57a4dde511fbd6df8123be05561b7034296798f805117502122a2):

````text
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-18-33 item 1 on the architect's draft. Each clause was signed against release/v0.2 at a6f8a7ad by its code in the architect's draft (state/consults/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-items-102-and-103-architect-draft.md, on main). Where the advisor's words differ from the draft's, the reviewer of the piece that entered them read the clauses. -->
````

3. **The file that results.** By my own script, the head's file with items 1 and 2 entered is 654 lines, 313472 bytes, sha256 d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733, with no carriage return. The head's file is 646 lines, sha256 ac1472e11fbff368f7c0e4e9f407af7d51d27638c9eae567bac9e4e795b24f3a. As before, the scripts make the file from the fences as filed and compare bytes; these figures are a second check.

4. **My two sentences, which the reviewer reads as it reads the rest:**
   - "A row with a third dimension written in the EWKB form, in a file that declares only `Polygon`, stops a request in the same way; its refusal speaks of the EWKB flags and names no type." It rests on the draft's section 3, row P10.
   - "What this item says of the rows that are not sent, and of where the refusal shows and does not show, holds as well for each row that item 31 says stops a stream." It rests on the draft's section 6, second point. The reviewer says for which of the rows item 31 names it holds by the code, and a row for which it does not hold comes to me.

5. **Item 31, the human's wording, is not changed, and by its own words it holds.** The architect found one sentence untrue on the reading I gave in ADV-2026-12-18-31 item 5: that a Z row is "a row whose type that encoding does not read". That reading was mine and it was loose. The sentence speaks of a row of another type, and the refusal of such a row names the type met; that holds, for a Z row in the ISO form as well, whose type is its own number. A row in the EWKB form has a type the encoding reads, with a flag set, and is refused for the flag; the sentence does not speak of it. I withdraw my words "covers it in general words" for that form. What the file owes the reader for that case is the first sentence of item 4. The human is told of this in the day's digest and can reword their sentence whenever they wish.

6. **The number assertions for the new head,** in place of those of ADV-2026-12-18-30 item 7: (i) the head's item numbers in file order equal those of the branch's tip 7f366ca6 in the same order, followed by 91 to 103; (ii) the numbers before the middle heading ascend, and the numbers after it ascend.

7. **The worker** enters items 1 and 2 in one further commit on top of a6f8a7ad, by a new script from this ruling's fences as filed, nothing typed, with the assertions of ADV-2026-12-18-30 item 8 read for this ruling's fences and item 6 above. The commit changes `KNOWN-LIMITATIONS.md` alone.

8. **The form** gets a further amendment by the custodian: a third commit; items 102 and 103 by ADV-2026-12-18-31 and this ruling; the budget for `KNOWN-LIMITATIONS.md` over the piece's whole range becomes at most 110 lines added and 30 removed; item 6's assertions.

9. **The gate's second attempt** now starts at the new head, as ADV-2026-12-18-28 item 8, ADV-2026-12-18-30 item 5 and ADV-2026-12-18-32 item 3 have it, with item 4 above added. For item 103's clause on what the parser reads, the reviewer says how it knows; "cannot say" comes to me. The pull request's body also names ADV-2026-12-18-31 and this ruling.

10. **The draft's open points.**
   - The status bar's sentence that says to reopen the file is the human's string. In a file of at most 10,000 rows that holds such a row, reopening meets the row again, and item 102 says so. Nobody changes the string. It is a lead, S3, for the list of strings of the finishing pass, where the human reads their strings again.
   - Whether "pan or zoom to retry" can succeed after a stopped tile was not traced. A lead, S3, on the node `engine-decoders-hand-on-an-empty-geometry-as-a-row-with-no-shape`, for lead-data's reading after the tag.
   - Whether the plan's lead on metadata keys that are not valid JSON is item 103's case stays open on that lead.
   - The brief named main's item 90 for the branch's item 77. The draft cites 77, which is right for the branch.

11. **On the run's own summary.** The run's "no rows delivered" is what its files give, since their first such row came before the first part was sent. By the draft's reading the general case is item 102's: rows of parts already sent arrive. The filed report stays as it is; it is a lead.

Work this ruling orders: the worker's third commit, the form's amendment and the gate's second attempt, in the node `docs-only-piece-after-the-sitting-on-release-v0-2`; the two leads of item 10. No new node.
