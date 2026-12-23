Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-11, written 2026-12-23 at 04:47Z. The names group: the limitation item of piece 3; and for the piece on two geo keys that differ, two fences again and its limitation item. It replaces two fences of ADV-2026-12-23-08 and corrects one sentence of that ruling.

Read by me, on main at 82ef4dd7: of the reviewer's narrow read of piece 3, its first line, its parts 2, 4, 5 and 6 and what it sends to the advisor; of the reviewer's narrow read of the two-keys piece, its first line, what it finds untrue in a state, its parts 4 and 5 and what it sends to the advisor. Not read: the pairs of either read, the two forms.

A. Piece 3, the file's own name beside the shown one

1. The new limitation item, the reviewer's text as its part 4 gives it, every clause signed true once the piece is built as the form has it: the text between the two lines of three backticks below, with no line break at its end, 2302 bytes, sha256 6fbd9244b41a73767d469bf41137b972cd493a68108f92f5c5b229f77fd73322. It takes the next free number when the branch last takes main in.

```
**Some columns of a file are shown under a name that is not their own in the file.**
    The app reads a file's top-level columns under names that all differ, also when the case of the letters A to Z is ignored. So where two columns have the same name, where two names differ only in the case of those letters, or where a name is empty, the app reads one or more columns under another name. In a file with the columns `name`, `name` and `name_1`, the second is shown as `name_1` and the third as `name_1_1`. Beside such a shown name the app gives the column's own name in the file, or says that it is empty, in these places: a field's name in the Feature tab, the Table's column heads (a long head is cut, and its tooltip has the whole text), the `@` list of the command bar, the Colour by list, the list under Declare an identity column for a file that has opened by row position, and the Schema row of the Source section, which lists at most 20 such columns and says how many more there are. Other places give the shown name alone, or the name as it was typed. Among them are the Feature tab's line on fields not shown, the Identity row, the Coloured by line, the legend's name for a screen reader, the text of the style document, typed conditions and the filter cards, a message that refuses a condition or a field, the identity list shown when a file is refused, the line that repeats an identity declaration before the next attempt, the notice that a saved Colour by was not restored, and the Columns published line of an export. That line writes a column's name as it is (item 66), and the name it writes is the shown one. A published bundle carries the shown name too. Fields inside a struct can be renamed in the same way, and no place says so. A filter, a style, an identity declaration and a saved project go by the shown name. A condition that uses the file's own name can therefore be refused as naming a column the dataset does not carry, or can read another column that is shown under that name. If the file is rewritten with other columns or in another order, a name in a saved project can come to mean another column. For a file with a column `ID` before a column `id`, the Source section can say that the dataset has no admissible identity column, because the app reads `id` as `id_1`.
```

2. The item does not say which version it is true of, as its neighbours do not.

3. The line on fields not shown is the fourteenth place left out, not the thirteenth as ADV-2026-12-23-07 item 4 counted it. Nothing else in that item changes.

B. Two geo keys that differ

4. The row, again, in place of the fence of ADV-2026-12-23-08 item 3. Its third line was untrue with three keys, where no single key need differ in every name listed. It takes the reviewer's words. Six lines, 341 bytes, sha256 b67f1aaa2fdf4d32d1202198f5a47d0fac2e5e00d6e0467d9e5ff33f4641ddf4:

```
geo keys in the file
{n}; the app uses the first one.
What differs from it in at least one other key: {names}.
The keys do not all name the same geometry column, so a difference listed after it can be one between two columns.
At least one other key cannot be used by the app.
The first key gives no CRS the app can use; another may give one.
```

   The conditions under which each line stands are unchanged.

5. The note for ADR-015, again, in place of the fence of ADV-2026-12-23-08 item 2. Its item 5 was untrue where the other key declares a reference system and cannot be used: the record then says that a key cannot be used and does not name the reference system. It takes the reviewer's end of that sentence. 1446 bytes, sha256 483a3370748e5e148fec4f8c91233ef4bec34a0f6e52b97e82838293d332c3d6:

```
## Note 2026-12-23 — a file whose footer holds more than one `geo` key

*The advisor's words under the human's delegation of 2026-11-13, ruled in ADV-2026-12-23-08; they are not the human's. Nothing above this heading is changed.*

A GeoParquet file describes its geometry in a footer key named `geo`. A file can hold more than one, and this ADR did not say what "the file declares" means then.

1. For such a file it means what the first `geo` key in the file's order declares: in the table and Decisions 1 to 4, and in Amendment 1.
2. That the first counts is this engine's own declared rule. It is no rule of the format, and no finding that the first key is right or that the keys agree.
3. The rule holds only with its record. Where another key differs in a fact the engine reads, or cannot be used, the open records it, `describe` carries it and the app shows it. A difference in something the engine does not read is not recorded.
4. Decision 6 stands. A first key that cannot be used is refused, and no other key is taken in its place.
5. So an assertion can be admitted, or the format's default applied, although another key declares a CRS; the record then names the CRS among the differences, or says that another key cannot be used. A refusal under Decision 2 can say that the file declares none although another key does.

For a file with one `geo` key nothing changes. ADR-032 and ADR-034 Decision 3 read "declares" in the same way.
```

6. One sentence of ADV-2026-12-23-08 item 7 was too wide. Line 6 of the row tells the user that another key may give a reference system only where that key can be read; where it cannot be used, line 5 alone stands. The form's limit on this takes the reviewer's pair. The rule for line 6 is not widened, and the name shown for the box stays as fenced; both optional points stay as the read has them.

7. The limitation item, whole, as the reviewer's part 5 gives it, with its sentence on letter case kept: the text between the two lines of three backticks below, with no line break at its end, 2899 bytes, sha256 3ccfd9bb41355e4cbc30293025992a7b63b9ac16f85d1836da959a7921853a9c. At this piece's merge it takes the place of the item that names piece 2 adds, under that item's number, laid out as the file does it. Until then that item stands as ADV-2026-12-23-04 fenced it.

```
**A file is refused when it is opened if its `geo` metadata gives an entry the app reads more than once, with values that differ. A file with more than one `geo` key is read by the first, and the Source section says where another differs in something the app reads.**
A GeoParquet file describes its geometry in a text stored under the key `geo`. These entries count: `version`, `primary_column` and `columns`; in `columns`, the entry of the column that `primary_column` names; in that entry, `encoding`, `geometry_types`, `crs`, `covering` and `bbox`; in `covering`, its `bbox` and the four edges `xmin`, `ymin`, `xmax` and `ymax` in it; and every entry inside `crs`. If one of them is given more than once with values that differ, the file is refused with the code `engine.geo_metadata`, and the message names the entry. The app cannot tell which value is right. The refusal for that entry ends when the file is written again with the entry given once; the message names one entry at a time. An entry given twice with equal values is no ground for the refusal. When an entry the app does not read is given twice, such as `edges`, `orientation` or `epoch`, nothing is said. A project saved over a file that is refused in this way is refused when it is opened. Before this change the engine on `main` said nothing of the repeat, and it took the last value wherever the run showed which one it took. The engine on the v0.2 branch opened both such files it was given.
A file can also hold more than one `geo` key. The app uses the first one in the file; it does not know which key is right. Where another key differs from the first in something the app reads, or cannot be used, for example because it gives one of these entries more than once with values that differ, the row **geo keys in the file** in the Inspector's Source section says so once the file is open. Of what the app reads, a difference in letter case alone, or in the order of the geometry types, counts too. The row does not show what the other key says. Where another key differs only in something the app does not read, such as `edges`, `epoch` or the wording of a `crs` that is given as a text, nothing is said of it. When the first key gives no reference system the app can use, the file can be refused with the message that it declares none, although another key declares one. A published bundle goes by the first key and does not mention the others. DuckDB 1.5.5 wrote a file with two `geo` keys when a `COPY` to Parquet with a geometry column was given a `geo` key of the user's own in `KV_METADATA`: the user's key stood first, and DuckDB added its own after it. The app then uses the user's key. With the `COPY` option `GEOPARQUET_VERSION 'NONE'` DuckDB wrote the user's key only, and the engine opened that file.
*Found 2026-12-22 by runs of the engine on `main` and on the v0.2 branch. The app was not run on such a file.*
```

8. The form of the two-keys piece is committed once, with the reviewer's pairs for these fences.

9. For both pieces: both build gates say of every clause of these texts true or not, and a clause found untrue comes back to me before the merge.

Work this ruling orders: the one commit of the two-keys form.
