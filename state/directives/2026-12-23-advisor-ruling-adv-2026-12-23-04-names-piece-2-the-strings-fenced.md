Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-04, written 2026-12-23 at 01:15Z. The names group, piece 2, a member repeated in the geo metadata: its strings, and one sentence of ADV-2026-12-22-51 corrected.

Read by me, on main at 86247a5d: of the architect's one joined list, its part 5 whole, the proposed strings with their clause tables; of the reviewer's narrow read of that list, its first line, its topics 3, 4, 9, 10, 11, 12 and 13 and its points for the advisor; in the tree, that the engine puts "geo metadata: " and "internal inconsistency: " before the two messages and that the code is spelled `engine.geo_metadata`. Not read: the joined list's pairs, the narrow read's own twelve pairs, the form as committed.

1. ADV-2026-12-22-51 item 3 held one sentence that is not true: "the answer for a repeated member does not depend on the order of the members or of the keys". It does depend on the order of two keys, since only the key the open takes is walked: a repeat in the first is refused, a repeat only in the second is passed over. It also has the one small exception for the members that the narrow read names. The form says both in the joined list's and the narrow read's words, and those stand. The rest of that item stands.

2. Each text below is the text between its two lines of three backticks, with no line break at its end. The words in braces are filled by the code. Each is the architect's proposal; where the narrow read found a clause untrue or too wide, the reviewer's words stand in its place, and nothing else is changed.

3. The refusal for a repeated member, which the engine shows after "geo metadata: ". 316 bytes, sha256 a2194c7e3c9b6ef467a5745d0a1b7cb1b4bb41d7f50b972e1a8677a743179ace. Its last clause is the reviewer's.

```
the file's `geo` metadata, which describes its geometry, gives `{path}` more than once, with values that differ. The engine does not choose between them, and it cannot tell which one is right. To end the refusal for this entry, write the file again with it given once. The file can still be refused for another entry
```

4. The walk's own fault, which the engine shows after "internal inconsistency: ". 109 bytes, sha256 bbbe14c35e534c4da83906548eba7c3a87e1a41db2c05a9e37468a1ac10fa2d5. As proposed.

```
the JSON reader accepted the `geo` metadata, but the check for repeated members could not read it at byte {n}
```

5. The new KNOWN-LIMITATIONS item, at the next free number when the piece takes main in, the number put before its heading as the file does it. 2130 bytes, sha256 a63b464e04d47b15c9a67b0c89da3bc32e2735a3189a569e2ad39283a2bae9ea. Three sentences are the reviewer's: the end of the refusal, what the v0.2 branch did, and the line on how it was found.

```
**A file is refused when it is opened if its `geo` metadata gives an entry the app reads more than once, with values that differ. A file with two `geo` keys is read by one of them, and nothing says so.**
A GeoParquet file describes its geometry in a text stored under the key `geo`. These entries count: `version`, `primary_column` and `columns`; in `columns`, the entry of the column that `primary_column` names; in that entry, `encoding`, `geometry_types`, `crs`, `covering` and `bbox`; in `covering`, its `bbox` and the four edges `xmin`, `ymin`, `xmax` and `ymax` in it; and every entry inside `crs`. If one of them is given more than once with values that differ, the file is refused with the code `engine.geo_metadata`, and the message names the entry. The app cannot tell which value is right. The refusal for that entry ends when the file is written again with the entry given once; the message names one entry at a time. An entry given twice with equal values is no ground for the refusal. When an entry the app does not read is given twice, such as `edges`, `orientation` or `epoch`, nothing is said. A project saved over a file that is refused in this way is refused when it is opened. Before this change the engine on `main` said nothing of the repeat, and it took the last value wherever the run showed which one it took. The engine on the v0.2 branch opened both such files it was given.
A file can also hold two `geo` keys. In two runs of the engine on small files, the first of two keys that differ was taken at every read. Nothing is shown of the second, even where the two differ in the geometry column, the coordinate reference system or the covering. This change leaves that as it was. DuckDB 1.5.5 wrote such a file when a `COPY` to Parquet with a geometry column was given a `geo` key of the user's own in `KV_METADATA`: the user's key stood first, and DuckDB added its own after it. With the `COPY` option `GEOPARQUET_VERSION 'NONE'` it wrote the user's key only, and the engine opened that file.
*Found 2026-12-22 by runs of the engine on `main` and on the v0.2 branch. The app was not run on such a file.*
```

6. The item says nothing of what a saved project does once the file is written again. That is known by reading alone, and no test covers it.

7. Both build gates say of every clause of the three texts true or not, the clauses with no test among them. A clause found untrue comes back to me before the merge.

Work this ruling orders: nothing new. The texts wait in this ruling for piece 2's worker.
