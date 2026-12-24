NARROW READ: PASS WITH NOTES

REPORT PATH: state/consults/gates/2026-12-23-two-geo-keys-that-differ-the-app-says-so-narrow-read-reviewer.md

Reviewed: main @ d1ea8d1b (code and filed papers), and n2b-form-ruled.md (33722 bytes, sha256 e78969640f75b5971e98a6abea46067b96fb69d150f0879219f339dd40686d3b), which is on no branch yet. Every outcome of a test or a mutation named here is a PREDICTION. I ran only small scripts over the texts and a model of the row's rule.

## First: what is untrue in a state

**F1, line 3 of the row, with three keys. Correctness; the words are the advisor's.**
- The line says "At least one other key differs from it in: {names}."
- Fixture F7 has one key that differs in `crs` and another in `version`. The line then lists both names, but no single key differs in both. In its plain reading the line is untrue.
- With two keys it is true. The one known writer of such a file makes two.
- Smallest change, true for one name or several and for any number of keys: "What differs from it in at least one other key: {names}." (X1).

**F2, item 5 of the note for ADR-015. Correctness; the words are the advisor's.**
- It says of an assertion or the default applied "although another key declares a CRS" that "the record then names the CRS among the differences".
- That fails where the other key declares a `crs` and cannot be used, for example because its axis order cannot be read (row 14) or it repeats a member (row 16). The record then holds `some_unusable` and no `crs`.
- Smallest change: end the clause with ", or says that another key cannot be used." (X2). The reviewer's form-gate draft of the note had this case.
- The brief asked only for this note's bytes and hash. I report the clause because the form pins that hash.

**F3, the form's own L3 (from T12). Correctness.** It says without condition that line 6 speaks after an open that a typed CRS allowed. In F2's state only line 5 stands (N1). ADV-2026-12-23-08 item 7 says the same in its last sentence.

Lines 1, 2, 4, 5 and 6 are true in every state that is left.

## 1. Hashes, and T1 to T14

- All four input files have the sizes and hashes the brief gives, where it gives them.
- By script, each OLD stands once in n2b-form-cut.md. The 14 pairs applied give a text equal to n2b-form-ruled.md, byte for byte, so no other line differs.

## 2. The custodian's own words in the cut

| Place | Finding |
|---|---|
| 2.5, the row | Right. `App` puts `DescribeSummary` in the slot `section.source`, bound to the dataset on the map. |
| 2.5, no notice | Right, and the ruling's ground in other words. |
| 2.5, table of places | Right. A Recover onto the open already shown rests on the form gates; I did not trace it again. |
| Order of the row's sentences | Right. It does not say how they are joined: N4. |
| S-T3 | Two wrong builds would pass it: N2. |
| L6 | Right. |
| Section 7 | Adds up: 265 + 914 + 76 + 272 = 1,527 lines; 8 + 13 + 6 + 25 = 52 files. Four describe fixtures stand on main, as counted. The estimates of 45 and 70 lines are plausible for six lines, seven names and their tests. They are ceilings with a stop. |

**Leftovers of the notice: none that stands as a rule.** By search over the whole text:
- The notice is named only in the Authority line, in 2.5, in 2.6 (S-1 to S-5 fell), in L6, and in §0 as a term of the reuse lookup.
- 15 tests and 16 mutations are left. No fallen test, mutation or file is named, and neither the quiet rule, **N**, H3 nor "three commits" is left.
- The numbers S-T3, S-T10, M17 and M24 have gaps. That is harmless.

## 3. T1 to T14

| Pair | Finding |
|---|---|
| T1, T2, T3, T5, T6, T8, T10, T11, T13 | Right. T6 changes its size and hash if X1 is taken; T2 if X2 is taken. |
| T4 | Right, by ADV-2026-12-23-02 item 9 and ADV-2026-12-23-08 item 9. |
| T7 | Right, the fences byte for byte. N4 for the joining. |
| T9 | Too narrow: N2. |
| T12 | Untrue in one state: N1. |
| T14 | Right. The purpose under it still says "the summary names what differs", which misses a key that cannot be used: N5. |

## 4. The six lines in every state

The model crosses all 128 sets of names with `some_unusable`, the three CRS sources, and two or three keys: 1,536 states, of which 1,149 are left.

**Left out, 387**
- 6 with no name and no unusable key: the member is `null` and there is no row (form 2.4).
- 381 with two keys, names and an unusable key together. The one other key is either read or unusable. So S-T3's case "both" needs `keys` 3 or more.

"Not file" means the format's rule or the caller's assertion. Lines 1 and 2 always stand and are true: `keys` counts every `geo` key, and E1 holds the first.

| `differs_in` | Unusable | CRS source | Keys | Lines after 2 | True |
|---|---|---|---|---|---|
| empty | yes | any | 2, 3 | 5 | yes |
| one name, not the geometry column, not CRS | no | any | 2, 3 | 3 | yes |
| geometry column alone | no | any | 2, 3 | 3 | yes |
| `version` and geometry column | no | any | 2, 3 | 3 | 2 keys yes; 3 keys F1 |
| geometry column with later names, no CRS | no | any | 2, 3 | 3, 4 | same |
| geometry column with later names, CRS among them | no | file | 2, 3 | 3, 4 | same |
| the same | no | not file | 2, 3 | 3, 4, 6 | same |
| CRS alone | no | file | 2, 3 | 3 | yes |
| CRS alone | no | not file | 2, 3 | 3, 6 | yes |
| several without the geometry column, no CRS | no | any | 2, 3 | 3 | 2 keys yes; 3 keys F1 |
| CRS with others, no geometry column | no | file / not file | 2, 3 | 3 / 3, 6 | same |
| any names, no line 4 case | yes | file, or CRS not listed | 3 | 3, 5 | yes |
| geometry column with later names | yes | file, or CRS not listed | 3 | 3, 4, 5 | yes |
| CRS listed, no later-name case | yes | not file | 3 | 3, 5, 6 | yes |
| geometry column with later names, CRS among them | yes | not file | 3 | 3, 4, 5, 6 | yes |

- With three keys and one unusable, one readable key holds every name, so line 3 is true there. From four keys on, F1 can return beside line 5.
- **Together:** no state contradicts itself. Where lines 4 and 6 both stand, the CRS another key gives may belong to another column. Line 4 says so before line 6 does.

**a. "listed after it"**
- It holds for every name. By script, no name after the geometry column is anything but a fact of that column: `GeoMeta::parse` reads all five under `columns`, in the entry of `primary_column`.
- `version` stands before it and is never covered. With `version` and the geometry column alone, line 4 does not stand.
- `bbox` is no fact of the file in this engine. It is the column's own member, so line 4 is true of it.
- Its shown name, "box around the whole file", reads like a fact of the file. That is loose exactly where the columns differ. "box around the whole geometry column" would fit. This is an option for the advisor and does not block.

**b. Line 6**
- *Three keys:* true. `crs` is listed when any key that can be read differs in it, and "may" covers that the record does not say which key, or whether it gives one. If the first has no `crs` and the other has `null`, none in fact gives one. The words stay true, since they promise nothing.
- *A first `crs` the engine cannot use:* a text or a list counts as an explicit null (`GeoMeta::parse`), so the source is the caller's assertion and "no CRS the app can use" is true. A `crs` object without a readable axis order refuses the open, so there is no row.
- *The format's rule:* true. The key gives none, and the CRS row names the format's.
- *Silent, not untrue:* where the only key that gives a CRS cannot be used, line 6 does not stand (F2, F3).

**c. Letter case or order only**
- Line 3 is true of what the keys say, not always of what they mean. The engine reads `WKB` and `wkb` alike (`open_inner`), and geometry types (`kind_of`) and covering names (`case_matches`) in any case.
- The geometry column's name is matched byte for byte (`check_geometry_column`), so there a difference in case is a real one and line 4 holds.
- The table's rows 6 and 10 decide this, but no limit says it: N3, and one sentence in the item.

## 5. The item in KNOWN-LIMITATIONS, whole

**The name the app shows:** "Source", the label of the entry `source` in `LAYER_SECTIONS` (frontends/shell/src/layout/contributions.ts), on the Inspector's Layer tab. Item 18 already says "Inspector's Source section". The row's own name is line 1 of S-6.

2899 bytes, no final newline, sha256 3ccfd9bb41355e4cbc30293025992a7b63b9ac16f85d1836da959a7921853a9c

```
**A file is refused when it is opened if its `geo` metadata gives an entry the app reads more than once, with values that differ. A file with more than one `geo` key is read by the first, and the Source section says where another differs in something the app reads.**
A GeoParquet file describes its geometry in a text stored under the key `geo`. These entries count: `version`, `primary_column` and `columns`; in `columns`, the entry of the column that `primary_column` names; in that entry, `encoding`, `geometry_types`, `crs`, `covering` and `bbox`; in `covering`, its `bbox` and the four edges `xmin`, `ymin`, `xmax` and `ymax` in it; and every entry inside `crs`. If one of them is given more than once with values that differ, the file is refused with the code `engine.geo_metadata`, and the message names the entry. The app cannot tell which value is right. The refusal for that entry ends when the file is written again with the entry given once; the message names one entry at a time. An entry given twice with equal values is no ground for the refusal. When an entry the app does not read is given twice, such as `edges`, `orientation` or `epoch`, nothing is said. A project saved over a file that is refused in this way is refused when it is opened. Before this change the engine on `main` said nothing of the repeat, and it took the last value wherever the run showed which one it took. The engine on the v0.2 branch opened both such files it was given.
A file can also hold more than one `geo` key. The app uses the first one in the file; it does not know which key is right. Where another key differs from the first in something the app reads, or cannot be used, for example because it gives one of these entries more than once with values that differ, the row **geo keys in the file** in the Inspector's Source section says so once the file is open. Of what the app reads, a difference in letter case alone, or in the order of the geometry types, counts too. The row does not show what the other key says. Where another key differs only in something the app does not read, such as `edges`, `epoch` or the wording of a `crs` that is given as a text, nothing is said of it. When the first key gives no reference system the app can use, the file can be refused with the message that it declares none, although another key declares one. A published bundle goes by the first key and does not mention the others. DuckDB 1.5.5 wrote a file with two `geo` keys when a `COPY` to Parquet with a geometry column was given a `geo` key of the user's own in `KV_METADATA`: the user's key stood first, and DuckDB added its own after it. The app then uses the user's key. With the `COPY` option `GEOPARQUET_VERSION 'NONE'` DuckDB wrote the user's key only, and the engine opened that file.
*Found 2026-12-22 by runs of the engine on `main` and on the v0.2 branch. The app was not run on such a file.*
```

**Unchanged from the fence of ADV-2026-12-23-04, by script:** the heading's first sentence, the whole first paragraph and the last line. In the second paragraph the DuckDB sentence is unchanged but for "such a file", now "a file with two `geo` keys", because a sentence on bundles stands before it. The last DuckDB sentence is unchanged but for "it", now "DuckDB".

**Where it leaves the architect's draft, and why**
- Heading: "names what differs" is too wide. A difference in `edges` is not named.
- The example of a repeat in a later key is added. Without it the first paragraph reads as if such a file were refused.
- The sentence on letter case and order is added (4c). It can be struck without harm to the rest.
- The `crs` given as a text is added. Two different texts are something said under `crs`, and nothing is shown (row 13).
- "gives no reference system the app can use": a `crs` as a text leads to the same refusal.
- "goes by the first key": with a CRS the user gave, the bundle carries that one, so "carries what the first key says" is not exact.

| Clause | Held by | True once built |
|---|---|---|
| Heading, first sentence; first paragraph | piece 2's form and its gates | as fenced there; not read again |
| Heading, second sentence | `geo_from_kv`; form 2.3; E1, S-T3 | yes |
| more than one key is possible; the first is used | the run's D1; E1 | yes |
| does not know which is right | form §1 | yes |
| "differs … or cannot be used", "says so once the file is open" | rows 4 to 12, 14, 16; E2, E5, S-T3 | yes. Not covered, for the source comment: a malformed `bbox` against none, and a `crs` text against `null` (row 13) |
| the example of a repeat | row 16; E5 | yes, with piece 2's scan |
| letter case, order of types | rows 6 and 10; E4 for the types; the compare is on values as stored | yes; the encoding's case by reading |
| does not show what the other says | form 2.4; K1 | yes |
| `edges`, `epoch`, a `crs` text: nothing | row 13; E3; `GeoMeta::parse` | yes; the texts by reading, unless F3 holds one |
| "can be refused … declares none" | `format_semantics`, `crs::admit`, the text of `CrsUndeclared` | yes, until the node behind this piece changes it |
| the bundle | form 2.7; by search, `kernel/src/publish` reads no footer key | yes, by reading; no test |
| DuckDB, both sentences | the run's D1 and D5 as the form and the fence give them | yes, for 1.5.5 |
| "The app then uses the user's key" | D1 with E1 | yes, engine only |
| last line | the run | yes at the merge. Once the walkthrough row is run, its second sentence needs a word on that run |

## 6. S-6, S-7 and the note

- S-6: 336 bytes, equal to the ruling's fence byte for byte, hash equal.
- S-7: 198 bytes, equal byte for byte, hash equal.
- The note: the form gives 1405 bytes and the ruling's hash. The ruling's fence has that size and hash by my script. See F2 for its item 5.

## 7. What blocks the form's commit

N1 and N2, and the advisor's word on X1 and X2, since the form pins both fences. All are words or test inputs, with no redesign and no further gate.

## Corrections

Each OLD stands once in n2b-form-ruled.md, by script. After N1 to N5: 34182 bytes, sha256 7a024f6110498f09c03370667d2b96b25583f801fa7a5cae9c0cd0eaa8ff92c3.

**N1**, section 10, L3. BLOCKING
OLD
~~~
After an open that a CRS typed there allowed, line 6 of the row says that another key may give one.
~~~
NEW
~~~
After an open that a CRS typed there allowed, line 6 of the row says that another key may give one, where `crs` is listed. Where the key that gives one cannot be used, line 5 says only that.
~~~

**N2**, section 4, S-T3. BLOCKING, Evidence. A build that shows line 4 for any second name, or line 6 without looking whether `crs` is listed, would stay green.
OLD
~~~
and its absence where it is listed alone; and the sentence on the CRS for each of the two sources that are not the file, and its absence where the file gives it
~~~
NEW
~~~
and its absence where it is listed alone and where only `version` is listed with it; and the sentence on the CRS for each of the two sources that are not the file, and its absence where the file gives it and where `crs` is not listed
~~~

**N3**, section 10, a new limit. NOT BLOCKING
OLD
~~~
- L12. Closed by line 4 of the row (ADV-2026-12-23-08 item 3).
~~~
NEW
~~~
- L12. Closed by line 4 of the row (ADV-2026-12-23-08 item 3).
- L13. A difference in letter case alone, or in the order of the geometry types, is named like any other (rows 6 and 10), also where the engine reads both forms alike: the encoding, the geometry types and the column names in `covering`.
~~~

**N4**, section 2.6, the joining. NOT BLOCKING
OLD
~~~
The lines stand in this order, each a sentence of the row's text.
~~~
NEW
~~~
Lines 2 to 6 stand in this order in one text, parted by one space.
~~~

**N5**, section 10, the item's purposes. NOT BLOCKING
OLD
~~~
   - such a file opens on the first, and the summary names what differs;
~~~
NEW
~~~
   - such a file opens on the first, and the row names what differs in something the app reads, or says that a key cannot be used;
~~~

**Only if the advisor takes X1** (S-6 is then six lines, 341 bytes, sha256 b67f1aaa2fdf4d32d1202198f5a47d0fac2e5e00d6e0467d9e5ff33f4641ddf4), two pairs:
OLD
~~~
At least one other key differs from it in: {names}.
~~~
NEW
~~~
What differs from it in at least one other key: {names}.
~~~
OLD
~~~
six lines, 336 bytes, sha256 e128ba6c25ab8cf214f0d7e91f4309b2dc125c5ac2729de07e86268e75f7a11d, below
~~~
NEW
~~~
six lines, 341 bytes, sha256 b67f1aaa2fdf4d32d1202198f5a47d0fac2e5e00d6e0467d9e5ff33f4641ddf4, below
~~~

**Only if the advisor takes X2.** In the note's item 5, "the record then names the CRS among the differences." becomes "the record then names the CRS among the differences, or says that another key cannot be used." In the form:
OLD
~~~
1405 bytes, sha256 1dade653fc54a6ddf552ef0e0fa065a0885f1c9fa2e148f37e51a4b707fb1533
~~~
NEW
~~~
1446 bytes, sha256 483a3370748e5e148fec4f8c91233ef4bec34a0f6e52b97e82838293d332c3d6
~~~

With N1 to N5, X1 and X2 the form is 34187 bytes, sha256 d44630100c93dd471c402b10010ff84f0c5c69ab818ed2cce1174f3d83575463.

## What goes to the advisor

1. X1: line 3 with three keys.
2. X2: item 5 of the note, where the other key declares a CRS and cannot be used.
3. The fence of the item (S-8), from part 5. The sentence on letter case is the one that can be struck.
4. Optional: the shown name of `bbox` (4a).
5. Optional: whether line 6 should also stand where a key cannot be used and the CRS is not the file's. Its words would be true there too. That changes the rule, not the words.

Nothing goes to the human by my reading.

## Files read

- D:/wt-data/n2b-narrow-1223/: ruling-08.md, n2b-t-pairs.md and n2b-form-ruled.md whole; n2b-form-cut.md by script.
- In D:/wt/read-main-d1ea8d1b:
  - The one joined list whole; both form-gate reports in large part; ADV-2026-12-23-03 and -04 whole; ADV-2026-12-23-02 item 9; the two filed drafts by search.
  - Engine, in part: geoparquet.rs, dataset.rs, crs.rs, geoarrow.rs, error.rs. pool.rs by search.
  - Shell: DescribeSummary.tsx and describeSummaryText.ts whole; contributions.ts in large part; App.tsx, AdmissionPanel.tsx and types.ts by search.
  - `kernel/src` by search, the names of the describe fixtures, KNOWN-LIMITATIONS.md in part, PLAN.yaml by search.

## Not read

- The bundled DuckDB, the tester's report and piece 2's form. The form gates' findings on them are taken as given.
- `kernel/src/publish` line by line; the paths of a Recover; protocol/skp beyond the fixtures' names and a search.

## Departures from this brief

- Two early prints were longer than the tool shows. I cut and reran them in parts and did not open the saved copies.
- Three prints passed about 200 lines (parts of geoparquet.rs and of the two gate reports).
- The model covers two and three keys only; four and more are by reasoning.
- F2 goes beyond part 6, which asked only for bytes and hash.
- My scripts and texts are in D:/wt-data/n2b-narrow-1223/w: apply-t.mjs, states.mjs, final.mjs, pairs.txt, item.txt, item-final.txt. No script gave a FAIL, and none was edited after its run.

Refusals: none.

---

*Custodian's filing note (2026-12-23): the reviewer's one narrow read of the form on two geo keys that differ, by ADV-2026-12-23-08 item 6, as it arrived (19544 bytes, sha256 f4c81ff9ab9f3167a782a132c9343a4bb6d9a3e493353ec4ef5e7ae3c4e660c0). It was read on the custodian's text with the ruling in it. The form is not committed with this ledger: two of the ruling's fences, the row's third line and item 5 of the note for ADR-015, are found untrue in a state, and the words are the advisor's.*
