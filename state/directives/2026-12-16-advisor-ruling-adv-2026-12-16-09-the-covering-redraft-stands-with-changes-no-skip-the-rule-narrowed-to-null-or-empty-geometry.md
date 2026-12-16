Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-16. On lead-data's redraft of the full form for the covering-value fault, its six open points, and the architect's narrow read. None of this is the human's words.

Read by me: the redraft, whole, as filed under `state/drafts/`; the architect's narrow read, whole, as it stood in your working tree when I read it (if the filed bytes differ, tell me); the human's rider in ADR-034's record, by a search of its lines; my ADV-2026-12-16-03; item 4 of my ADV-2026-12-06-02. Not read: the engine's code; ADR-021 and ADR-023 themselves. Every fact of the code is by the redraft and by the read.

**The redraft stands, with the changes below. The form may be committed when they are entered. I do not need to see it again before the form gates, unless item 3's fallback is taken or item 8 finds what it names.**

1. **Open point 1: no skip.** `produce`, the decoders and item 31's "nothing is skipped" do not change in this piece. The human's rider in ADR-034 asks that a row of a type the engine does not read be refused by name or counted as unread and shown, and never silently dropped. A pass-over is neither, and I do not rule one.

2. **The rule of ADV-2026-12-16-03 item 3 is narrowed, by me, to this:** no query with an area that ends cleanly on main may stop after the change on a row whose geometry is null or empty.
   - A row whose box is of the first kind, and whose geometry is not empty and is refused by the decoder, is now read by every query with an area that the map makes, and stops it by name. That covers a type the open's encoding does not read, malformed bytes, flags, and a ring that is short or not closed.
   - By the architect's read that is the first treatment of ADR-034's decision 4, and what item 31 says of any unreadable geometry that a stream reads. It is a declared change: until now such a row was left out and nothing said so.
   - CV-12 pins it, red on main and green after. CV-11 leaves that fixture out and says why.
   - KNOWN-LIMITATIONS says it, in my words.

3. **The empty Point.** It is the one empty geometry that the length guard cannot keep out, and it is not damage. By my recollection, which is not established, the common libraries write an empty Point as a Point whose two coordinates are one fixed value that is not a number, and give its box four such values.
   - Lead-data says by reading, and P0-3 shows, whether the term can keep such a row out by comparing the blob with constant byte strings, one for each byte order, and with no function. If it can, the term takes them and §2.2 says so.
   - An empty Point written with other bits falls under item 2 and is declared.
   - **The fallback, ruled now so that nothing waits:** if no comparison without a function does it, a dataset whose encoding is Point keeps today's clause in this piece, through the same helper, which may then read the open's encoding. I do not count that as a second switch. The fault then stays for point files, KNOWN-LIMITATIONS says so, and one proposed node holds the rest. If the fallback is taken, tell me before the form gates.
   - **Open point 5: yes.** P0-2 gains a file E-P: a control point, an empty Point with a NULL struct, and an empty Point whose four members are not numbers. It records what the first look and each query with an area do on main.

4. **Open point 2: the enum,** as drafted and as the architect's read has it.

5. **Open point 3: the exemption as written,** for `octet_length` inside the last child alone. The architect's read says that P1 and P3 are kept. If item 3's constants give the serializer a node of a forbidden class, the build stops, as §5 already has it.

6. **Open point 4: R0 before code.** P0 gains a run of the term as text against today's clause over the S raster file, for the near-quarter query and the 1/64 query. It gives whichever of R6's two measures a run of the text alone can give, and says which it cannot.
   - Past either bound of ADV-2026-12-16-03 item 6, nothing is built and the numbers come to me.
   - R6 stays after the build. Lead-data sets R0's time bound in the form, under the machine's rules.

7. **The architect's five notes enter the redraft:**
   - the count oracle keeps today's four comparisons;
   - O-2 compares with the campaign's own restatement of the term, tied to the engine's text by O-1, and says so;
   - the campaign's module doc and `composed_sql`'s doc change with O-2;
   - P0-1 gains a row over the geometry column's types;
   - §2.3 names the `duplicatesDropped` count.

8. **Two things the cost section says, by reading, before the form gates.**
   - **A tile's limit.** The redraft says that every tile returns kept rows up to its limit. The form says what the session shows when a tile's result reaches its limit, and whether kept rows can then push out rows whose box meets the area with no word to the user. If they can, it comes to me before the build.
   - **C-3.** By read 1 the budget check counts a batch before its duplicates are dropped (ADV-2026-12-06-02 item 4). After this piece a kept row arrives in every tile, as a duplicate in all but the first. The form says what that does to the budget, or declares it as not established and names the node `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`. ADV-2026-12-16-10 places that node's reading first among the readings.

9. **A box with xmin above xmax.** §1 calls it unsound. By my recollection, which is not established, the format lets a box that crosses the antimeridian be written that way. The form declares that as not established. The term keeps such a row all the same, and no words of ours call such a box damaged.

10. **Open point 6: the words for main wait for P0.** The number is the next free one at the build's commit, and §11 stands as written. I rule the words on section 3 of the redraft when P0-2 and P0-3 have run, since two of its sentences turn on them.

11. **Posture.** The architect's read says that what `docs/09` covers changes nothing, and that this rests in part on a search. Each gate still gives the three sentences in so many words.

12. **The ceiling** of 740 lines over 4 files stands, with what items 2, 3 and 6 add, which lead-data enters before the commit.

Work this ruling orders: the changes of items 1 to 9 and 12 to the redraft, by lead-data, in the node `covering-value-fault-rows-left-out-of-a-query-with-an-area`; P0's added steps inside that node (file E-P, R0, the row over the geometry column's types); one proposed node for point files only if item 3's fallback is taken. No other node.
