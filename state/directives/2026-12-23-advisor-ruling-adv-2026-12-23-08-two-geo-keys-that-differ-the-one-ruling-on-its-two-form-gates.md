Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-08, written 2026-12-23 at 03:38Z. The names group, two geo keys that differ: my one ruling on its two form gates. The piece is built to its first cut.

Read by me, on main at d1ea8d1b: the custodian's one joined list, whole; of the architect's form gate, its first line, its topics 2, 3, 4 and 8 and what it sends to the advisor and to the human; of the reviewer's form gate, its first line, its topics 6, 9 and 10, its texts for the strings, the note and the item, and what it sends to the advisor. Not read: the pairs of either gate, the draft form, the form with the cut.

1. To the cut. Both gates find that the engine, the reply and the row in the Source section end the silent choice. The notice at the open is not built: the one known writer of such a file puts the user's own key first, so the notice would sound at every open of a file that opened rightly. What would open it again: an ordinary writer found that leaves a stale key first. The pairs that apply only to the notice fall with it.

2. The note for ADR-015. A note is enough, by both gates: it says what "the file declares" means where a file declares twice, and by the record no sentence of Decisions 2, 3 or 6 is the human's own wording and none becomes untrue. I take the architect's draft, which also covers Decision 4 and says of the refusal what is so, with the reviewer's line on whose words they are. The text between the two lines of three backticks below, with no line break at its end, 1405 bytes, sha256 1dade653fc54a6ddf552ef0e0fa065a0885f1c9fa2e148f37e51a4b707fb1533:

```
## Note 2026-12-23 — a file whose footer holds more than one `geo` key

*The advisor's words under the human's delegation of 2026-11-13, ruled in ADV-2026-12-23-08; they are not the human's. Nothing above this heading is changed.*

A GeoParquet file describes its geometry in a footer key named `geo`. A file can hold more than one, and this ADR did not say what "the file declares" means then.

1. For such a file it means what the first `geo` key in the file's order declares: in the table and Decisions 1 to 4, and in Amendment 1.
2. That the first counts is this engine's own declared rule. It is no rule of the format, and no finding that the first key is right or that the keys agree.
3. The rule holds only with its record. Where another key differs in a fact the engine reads, or cannot be used, the open records it, `describe` carries it and the app shows it. A difference in something the engine does not read is not recorded.
4. Decision 6 stands. A first key that cannot be used is refused, and no other key is taken in its place.
5. So an assertion can be admitted, or the format's default applied, although another key declares a CRS; the record then names the CRS among the differences. A refusal under Decision 2 can say that the file declares none although another key does.

For a file with one `geo` key nothing changes. ADR-032 and ADR-034 Decision 3 read "declares" in the same way.
```

   It is appended in the piece's own pull request. Both build gates say of every clause true or not; a clause found untrue comes back to me before the merge. ADR-015 stays Accepted and nothing above the note changes.

3. The row in the Source section, six lines between the two lines of three backticks below, 336 bytes with the five line breaks between them, sha256 e128ba6c25ab8cf214f0d7e91f4309b2dc125c5ac2729de07e86268e75f7a11d. The words in braces are filled by the code.
   - line 1 is the row's label; line 2 is always shown;
   - line 3 where at least one name is listed;
   - line 4 where the geometry column is listed and a name stands after it; it is the reviewer's sentence and closes the limit L12;
   - line 5 where another key cannot be used;
   - line 6 where the CRS is listed and the CRS in use does not come from the file.

```
geo keys in the file
{n}; the app uses the first one.
At least one other key differs from it in: {names}.
The keys do not all name the same geometry column, so a difference listed after it can be one between two columns.
At least one other key cannot be used by the app.
The first key gives no CRS the app can use; another may give one.
```

   Lines 1, 2, 3, 5 and 6 are the architect's, line 4 the reviewer's. Their joining is mine, so the reviewer's narrow read of item 6 says of each line, and of each state in which several are shown together, true or not.

4. The names shown for the seven facts, the architect's, seven lines, the member before the colon and the name shown after it, 198 bytes with the six line breaks between them, sha256 da118fa39f29e69ad8699b4e7027ef3a3ef1b5022182bc13a6d4829477e27dd2:

```
version: format version
primary_column: geometry column
encoding: geometry encoding
geometry_types: geometry types
crs: CRS
covering: columns that hold each row's box
bbox: box around the whole file
```

5. The words in KNOWN-LIMITATIONS are not fenced yet. The architect's draft is the base: it changes the second sentence of the heading and the second paragraph of the item that names piece 2 adds, and it says of the refusal what is so. In the narrow read the reviewer gives it again, whole, with a clause table, calling the place where the row stands by the name the app shows for it, and without the notice. I fence it from that read. Until this piece merges, the item stands as ADV-2026-12-23-04 fenced it.

6. One narrow read of the reviewer before the form's one commit: the form with the cut, where the custodian's own words stand; the six lines of item 3 in every state; the item of 5.

7. The refusal that says the file declares no reference system while a later key names one. The architect is right that this refusal is the moment at which a user types a reference system, and that a wrong one typed there puts every row in the wrong place. I change my grade of ADV-2026-12-23-03 item 3 from S3 to S2, and the node says so in the architect's words. It is placed straight behind this piece. After such an open, line 6 of the row tells the user that another key may give a reference system.

8. Nothing goes to the human from this piece: both gates say of the three posture matters, in so many words, that it changes nothing, so the new member of the reply is mine and stands as the form has it.

9. The order stays: behind piece 3 and behind the covering fix.

Work this ruling orders: the reviewer's narrow read of item 6; the node of item 7, graded S2.
