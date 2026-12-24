TYPES AND UNITS, TWO LIMITATION ITEMS, READ: clauses 38; true 34; untrue 3; cannot say 1; misleading 2; MUST 6; MAY 5; other places in conflict KNOWN-LIMITATIONS item 46 (its last sentence)

Read at main @ b74c972024811d3a067c217944cf2de37c9f5279. Item <N1> has no untrue clause. Item <N2> needs five sentences and one comment clause changed.

REPORT PATH: state/consults/2026-12-24-a-duration-without-its-unit-and-dates-and-times-not-shown-two-limitation-items-reviewer-read.md

## 1. Clauses

My first guesses, made before the architect's table, were 23 to 26, 29, 31, 34 and 37. Four of them held as untrue or unsettled (24, 26, 34, 37), and one as misleading (31).

"Log" is run 1. "Reading" means code only.

**Item <N1>**

| # | Clause | Word | Signed by |
|---|---|---|---|
| 1 | A duration can be stored as a whole number | TRUE | Log, FILE A footer: INT64, no logical type |
| 2 | 90000 can stand for four units | TRUE | Log, "unit question, file A" |
| 3 | Feature tab and Table show the number alone (item 58) | TRUE | `attributesSection`, `displayValue`, `TableTab`; item 58 is the cap of 32 columns, so the reference fits |
| 4 | @ gives `Int64` | TRUE | Log, describe rows; `fieldOptions`, `CommandBar` |
| 5 | As for a plain whole number | TRUE | Log, row ctl |
| 6 | Numbers exactly the file's | TRUE | Log, dur columns, all EQUAL; `displayValue` prints a bigint |
| 7 | Nothing in the app warns | TRUE | `describe_dataset` carries no unit |
| 8 | A filter compares the whole numbers | TRUE | Log, `= 90000` and `> 0`, four columns |
| 9 | One hour in each unit | TRUE | Arithmetic |
| 10 | A footer note gives the type, and a duration's unit | TRUE | Log, FILE A, type via the key |
| 11 | A tool that reads the stored Arrow schema can show it | TRUE | Log: the probe did it with `parquet_to_arrow_schema` |
| 12 | The app does not show the note | TRUE | No `ARROW:schema` in the .rs, .ts or .tsx files of engine, kernel, protocol, frontends, renderer |
| 13 | Not every file carries one | TRUE | Log, FILE B: key `geo` only |
| 14 | Without it the file may not say the unit | TRUE | Log, FILE B: bare Int64 |
| 15 | The italic line | TRUE | Tester's report; log |

**Item <N2>**

| # | Clause | Word | Signed by |
|---|---|---|---|
| 16 | The kinds shown and filtered | TRUE | `admit_attribute_type`, `duckdb_type_name` |
| 17 | The four kinds are none of these | TRUE | Log, dt, tm, ts_ms, ts_paris |
| 18 | Feature tab's line; no type, no reason | TRUE | `unprojectedLine`: the quoted words match exactly; drawn only when a feature is inspected |
| 19 | Table omits it silently | TRUE | `projectionFor`, `TableTab`, `TableGrid` |
| 20 | Colour by does not offer it | TRUE | `colourColumns`, then `admitsMatchKeyType` |
| 21 | An exported bundle does not carry it | TRUE | `style_attributes`: the match column, or none with one colour; a filter adds no column |
| 22 | @ includes it, with those types | TRUE | Log; the micro sign has the same bytes in log and draft. A zoned timestamp reads `Timestamp(µs, "UTC")` |
| 23 | A filter that names it is refused | TRUE | Log; `namespace_admit` |
| 24 | **The refusal names the column and its type** | **UNTRUE** | See R1 |
| 25 | Nothing of that filter is applied | TRUE | `applyFilter` commits on "issued" only; panel, cards (`changeClauses`) and command bar all use it |
| 26 | **Such a column does not keep the file from opening** | **UNTRUE** | See R2 |
| 27 | No feature left out or drawn differently | TRUE | Reading: `build_sql` selects identity, geometry and projected columns only |
| 28 | Decimals, lists, structures, binary the same | TRUE | Log for dec, lst, fsb; reading for structures, a covering's box column among them |
| 29 | Rewritten as text or a whole number, it is admitted | TRUE | DuckDB exports text as `Utf8` (engine/tests/large_utf8_and_utf8_view_admission.rs) |
| 30 | The app shows and filters that text or number | TRUE | `displayValue`; `duckdb_type_name`; rule 1 of `is_admitted_comparison` admits < and > on text |
| 31 | What is lost is that it is a date | TRUE, misleading | See R4 |
| 32 | A whole number says neither unit nor first day | TRUE | As 7 |
| 33 | A filter on text compares text | TRUE | The column binds as VARCHAR |
| 34 | **Order right only in one form, year first** | **CANNOT SAY**, misleading | See R3 |
| 35 | A file may hold dates so already, unsaid by the app | TRUE | Reading, as 30 and 32 |
| 36 | The run, its two files, the four kinds | TRUE | Log |
| 37 | **Whole numbers were "shown" in the same run** | **UNTRUE** | See R5 |
| 38 | What was not tried | TRUE | Tester's report |

## 2. Proposed words

None of these sentences is the human's wording.

**R1, MUST.** `AdmittedPredicate::admit` runs `structural_admit` before `namespace_admit`. `walk_expr` there refuses a CAST node and any function call by the name of the construct, not the column. engine/tests/admission_property_campaign.rs lists `DATE '2020-01-01' < d32` under its CAST heading. A date literal is the ordinary way to filter a date, so a user meets this first. The tester did not run that form; I sign it by reading.

Replaces:
```
The refusal names the column and its type, and nothing of that filter is applied, also where its other conditions could be.
```
With:
```
A filter that compares the column with plain text or a plain number, as in `d > '2024-01-01'`, is refused with the column's name and type. One that uses a date literal or a function, as in `d > DATE '2024-01-01'` or `year(d) = 2024`, is refused for that form, and the message does not name the column. Nothing of a refused filter is applied, also where its other conditions could be, and the filter applied before it stays.
```

**R2, MUST.** `admit_identity` takes a column named `id` and calls `admit_column_type`, which refuses every type but the eight integer ones. Item 3 on main says the same.

Replaces:
```
The features are not touched: such a column does not keep the file from opening, and no feature is left out or drawn differently because of it.
```
With:
```
The features are not touched: the file opens, and no feature is left out or drawn differently because of such a column. A column named `id` is an exception: the app takes a feature's identity from it, so a file whose `id` is of such a type is refused, and item 3 says what the app then offers.
```

**R3, MUST.** `2026-9-1` and `2026-10-1` are in one form with the year first, and still sort wrongly. The sentence also gives no rule for a time of day.

Replaces:
```
A filter on text compares text, so earlier and later come out right only if every value is written in one form with the year first, as in `2026-12-24`.
```
With:
```
A filter on text compares text, character by character, so earlier and later come out right only if every value is written in the same way, in one time zone, from the largest part to the smallest and with leading zeros, as in `2026-12-24` or `09:05:00`.
```

**R4, MUST.** The way round can lose more than it says. A tool that rewrites the file may leave out its `covering.bbox`. The file then opens, but every query for an area is refused (item 9; `NoCoveringBbox` in `build_sql`).

Replaces:
```
What you can do today is have the file written again, as GeoParquet, with the date as text or as a whole number, and open the new file.
```
With:
```
What you can do today is have the file written again, as GeoParquet, with the date or time as text or as a whole number and with everything else kept, its `covering.bbox` included (item 9), and open the new file.
```

**R5, MUST.** The app was not run, so nothing was shown.

Replaces:
```
A column of plain whole numbers was shown and filtered in the same run; a date rewritten as text was not part of it.
```
With:
```
A column of plain whole numbers was read and filtered by the engine in the same run; a date rewritten as text was not part of it.
```

**R6, MUST, comment of <N2>.** The same fault as R1.

Replaces:
```
namespace_admit in engine/src/predicate.rs refuses the whole text at the first such column, as skp.filter_column_not_filterable;
```
With:
```
namespace_admit in engine/src/predicate.rs refuses the whole text at the first such column, as skp.filter_column_not_filterable; structural_admit in the same file runs before it, and its walk_expr refuses a date literal (a CAST) or a function call by the name of the construct and not of the column, which was not run for a date; admit_identity in engine/src/dataset.rs, by admit_column_type in engine/src/identity.rs, refuses a file whose own id column is of such a type;
```

**R7, MAY, comment of <N2>.** What the item leaves out.

Replaces:
```
That text is ordered character by character is DuckDB's own rule and was not run.
```
With:
```
That text is ordered character by character is DuckDB's own rule and was not run; the engine sets no collation (CONFIGURE_SQL in engine/src/pool.rs), and a COLLATE in a filter is not admitted. Cases the item does not spell out: a file that names such a column as its geometry, or as an edge of its covering; and a column of Parquet's interval type.
```

**R8, MAY, comment of <N1>.** The probe rebuilt the describe row and did not call `describe_dataset`.

Replaces:
```
Rests on reading alone: what the Feature tab and the Table show, that nothing warns, and that the note is not shown.
```
With:
```
Rests on reading alone: what the Feature tab, the Table and /filter show, that describe_dataset gives the same row as the probe built from the same calls, that nothing warns, and that the note is not shown.
```

**R9, MAY, a cut in <N1>.**

Replaces:
```
A program can also leave a note in the file's footer that gives the type of each column, and for a duration its unit; a tool that reads the Arrow schema stored in a Parquet file can show it. The app does not show this note.
```
With:
```
The program that wrote it may also have stored an Arrow schema in the file's footer, which gives each column's type and a duration's unit. The app does not show it; a tool that reads it can.
```
The next sentence, "Not every file carries one, and without it the file may not say the unit anywhere.", still fits.

**R10, MAY, a cut in <N2>.**

Replaces:
```
A file can hold its dates or times in this way already; the app then shows the text or the number and does not say that it is a date or a time.
```
With:
```
A file may already hold its dates or times in this way; the app then does not say what they are.
```

**R11, MAY, a cut in <N1>.**

Replaces:
```
The numbers are exactly those in the file; what is missing is the unit. Unless the column's name gives it, a reader can take milliseconds for seconds, and nothing in the app warns of that.
```
With:
```
The numbers are exactly those in the file. Unless the column's name gives the unit, a reader can take milliseconds for seconds, and nothing in the app warns of that.
```

## 3. What a user would take from it

- <N1> reads well. It promises nothing, and its way round is honest.
- <N2>, as drafted, sends a user who types a date literal looking for a message they will not get (R1). It also sends them to rewrite a file in a way that can lose the map (R4).
- The first paragraph of <N2> is long, and R1 and R2 lengthen it. If it is split, the break belongs before "The features are not touched".

## 4. The comments

- Every symbol named stands in the file named. I checked each by search or by reading.
- The kernel test named pins the filter's reason for a Date32 column, and nothing of display.
- Better evidence for the Feature tab's line exists and could be named: App.attributes.test.tsx asserts it for `d32`, and step PA-E1 of frontends/shell/e2e/attributes.mjs drives it in the real window. I did not look for a filed run of that step.
- Two cited files are not on main at this commit: the tester's report and the architect's draft. The custodian files both first. `<RULING>`, `<N1>` and `<N2>` are still to be filled.
- "Rests on reading alone" is incomplete in <N1> (R8). In <N2> it is complete once R6 is in.

## 5. Fits

- **Item 46, in conflict.** Its last sentence says that a column the filter cannot use is "refused by name when the condition is applied". That fails for the same date-literal and function forms as R1. Its comment says the human approved the text, so I propose no change here.
- **Item 104.** On main it agrees with <N2>. On `release/v0.2` a decimal above precision 38 is shown as a number, so <N2>'s decimal clause is true only in the section for main, where the architect places it.
- **Items 3, 9, 58, 59.** They agree, with R2 and R4 in.
- **QUICKSTART section 4.** It is wide, but it says that a predicate that cannot be admitted is refused.
- **Walkthrough AC2 and the e2e README.** They agree with <N2>. AC2 asks whether the reason is clear, and the app gives none.
- **README.** My search found nothing on column types.

## 6. Length

The cuts are R9 to R11. I would cut nothing else: each remaining sentence carries a fact a user can act on.

## 7. For the advisor

1. **R1 and item 46.** Rule R1, and say whether item 46's sentence is corrected in the same piece or left. A run of `d > DATE '2024-01-01'` belongs in the dates paper's list.
2. **The architect's point 1, the unsigned clause.** Keep it, in R3's words. No collation is set and COLLATE is not admitted, so DuckDB's default applies. I found no test of text order.
3. **Points 2 and 3.** A timestamp in seconds stored as a bare number: I did not settle it, and clause 35 keeps the item true if it is so. The stale note: the comment is enough, since the item says only that a tool can show it.
4. **Point 4, the neighbouring places.** I agree on all three. I add item 46.
5. **Point 5, order of filing.** I agree. Both cited reports go to main before or with the docs piece, and both numbers are set together after 109. Main ends at 108 today.

## 8. Read, not read, departures

**Whole:** the ruling, the draft, the tester's report; the log, with long lines cut at 420 characters; FeatureTab.tsx, projection.ts, values.ts, fieldCompletion.ts, FilterPanel.tsx.

**In part:** attributes.rs, predicate.rs, dataset.rs, identity.rs, stream.rs, skp.rs, publish.rs, App.tsx, TableTab.tsx, TableGrid.tsx, StylePanel.tsx, CommandBar.tsx, formatRefusal.ts, style.ts; the engine and kernel tests named above; KNOWN-LIMITATIONS items 2, 3, 4, 9, 45 to 47, 58, 59, 65, 66, 76, 104 to 108; QUICKSTART section 4; walkthrough rows AC0 to AC12. The rest of the documents by search only.

**Not read:** the DuckDB and arrow-rs sources; the log of run 2; the probe beyond a search; the bundle viewer.

**Departures:**
- Several prints passed 200 lines.
- One print was over the tool's limit. I ran it again in parts and did not open the saved copy.
- I saw the draft's first line, with its counts, together with the two items.

No call was refused.

---

*Filed whole by the custodian as it arrived, (14824 bytes, sha256 0573d8093c7b026448de853af6a7fba2e03a927ce5ed183cf26c358b91877497). It reads the architect's draft filed beside it; the advisor fences the final words.*
