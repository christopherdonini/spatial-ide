TYPES AND UNITS, TWO LIMITATION ITEMS, DRAFT: clauses signed by the run 16; clauses signed by a symbol only 16; clauses I could not sign 1; places read Feature tab, Table, `@` list of the command bar, filter panel and clause route, Colour by, export's column line, open summary; other items made doubtful none (one QUICKSTART line and one walkthrough question named in section 4)

REPORT PATH: state/consults/2026-12-24-a-duration-without-its-unit-and-dates-and-times-not-shown-two-limitation-items-architect-draft.md

One further clause (one hour as 3600 or 3600000) is arithmetic and is in none of the three counts. Both items belong in the section "On main since v0.1.0", after its last item.

## 1. The two items

```
<N1>. **A column of durations that a file stores as whole numbers is shown as those numbers, and the app does not say their unit.**
    A program can write a duration, such as a travel time, as a whole number. A 90000 can then stand for seconds, milliseconds, microseconds or nanoseconds. Where the Feature tab and the Table show such a column (item 58), they show the number alone. The field names offered after @ in /filter give the column's type as `Int64`, as for a plain whole number. The numbers are exactly those in the file; what is missing is the unit. Unless the column's name gives it, a reader can take milliseconds for seconds, and nothing in the app warns of that. A filter on the column compares the same whole numbers, so a limit has to be written in the file's own unit: one hour is 3600 in seconds and 3600000 in milliseconds.
    To find the unit, ask whoever made the file. A program can also leave a note in the file's footer that gives the type of each column, and for a duration its unit; a tool that reads the Arrow schema stored in a Parquet file can show it. The app does not show this note. Not every file carries one, and without it the file may not say the unit anywhere.
    *Confirmed 2026-12-24 by a run of the engine on `main`, on two small files written for the check by one program, with durations in each of the four units. What the Feature tab, the Table and /filter show is read from the code; the app was not run on such a file. Files from other programs, and durations stored in another way than as whole numbers, were not tried.*
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in <RULING> on the architect's draft (state/consults/2026-12-24-a-duration-without-its-unit-and-dates-and-times-not-shown-two-limitation-items-architect-draft.md). Evidence: state/consults/2026-12-24-column-types-and-units-the-made-file-and-the-engines-half-of-the-run-tester-report.md, main at b74c972024811d3a067c217944cf2de37c9f5279, file A with the footer key ARROW:schema and file B without it. Code, by symbol: probe_schema in engine/src/dataset.rs takes the column's type from DuckDB, which gives Int64; read_kv_metadata in the same file fetches every footer key, and no product code reads ARROW:schema; admit_attribute_type in engine/src/attributes.rs admits Int64; describe_dataset in kernel/src/skp.rs carries arrow_type and projectable and no unit; attributesSection in frontends/shell/src/feature/FeatureTab.tsx, displayValue in frontends/shell/src/attributes/values.ts, and TableTab.tsx and TableGrid.tsx in frontends/shell/src/table show name and number; fieldOptions in frontends/shell/src/command/fieldCompletion.ts gives arrow_type; duckdb_type_name in engine/src/predicate.rs binds the column as BIGINT. Rests on reading alone: what the Feature tab and the Table show, that nothing warns, and that the note is not shown. In the run the key's unit was the one the numbers were written in, for each of the four units, with the arrow-rs writer only; a program that rewrites a file could leave a note that no longer fits its numbers, which was not tried. Cases the item does not spell out: a row with no value, and so a column with none at all, shows "No value recorded"; a duration column that serves as the identity is shown as the feature's id, also without a unit; a duration inside a structure is not shown, since the structure is not (item <N2>); such a column cannot be chosen for Colour by, so a bundle exported from the app does not carry it (item 59); Parquet's own interval type was not run. -->
```

```
<N2>. **The values of a column of dates, times of day or timestamps are not shown, and a filter that names such a column is refused.**
    The app shows and filters columns of text, whole numbers, floating-point numbers and true-or-false values. A column whose type in the file is a date, a time of day or a timestamp, with or without a time zone, is none of these. For an inspected feature, the Feature tab names the column in the line that begins *"Fields not shown in this view:"*, and gives neither its type nor the reason. The Table leaves the column out and does not say so. Colour by does not offer it, so a bundle exported from the app does not carry it (item 59). The field names offered after @ in /filter do include it, with its type, for example `Date32`, `Time64(µs)` or `Timestamp(µs)`, but a filter that names it is refused. The refusal names the column and its type, and nothing of that filter is applied, also where its other conditions could be. The features are not touched: such a column does not keep the file from opening, and no feature is left out or drawn differently because of it. Columns of decimal numbers (item 104), of lists or structures, and of binary data other than the geometry are treated in the same way.
    What you can do today is have the file written again, as GeoParquet, with the date as text or as a whole number, and open the new file. The app then shows and filters that text or that number. What is lost is that it is a date. A whole number says neither its unit nor the day it counts from (item <N1>). A filter on text compares text, so earlier and later come out right only if every value is written in one form with the year first, as in `2026-12-24`. A file can hold its dates or times in this way already; the app then shows the text or the number and does not say that it is a date or a time.
    *Confirmed 2026-12-24 by a run of the engine on `main`, on two small files written for the check by one program, with a date, a time of day, a timestamp without a time zone and one with. What the app's window shows is read from the code; the app was not run on these files. A column of plain whole numbers was shown and filtered in the same run; a date rewritten as text was not part of it. Files from other programs were not tried.*
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in <RULING> on the architect's draft (state/consults/2026-12-24-a-duration-without-its-unit-and-dates-and-times-not-shown-two-limitation-items-architect-draft.md). The quoted words of the Feature tab are the human's and are not changed. Evidence: state/consults/2026-12-24-column-types-and-units-the-made-file-and-the-engines-half-of-the-run-tester-report.md, main at b74c972024811d3a067c217944cf2de37c9f5279: columns ts_ms, ts_paris, dt and tm, and dec, lst and fsb. Code, by symbol: admit_attribute_type in engine/src/attributes.rs is the one list of kinds for display and for filters; describe_dataset in kernel/src/skp.rs gives projectable false; projectionFor and projectionSummary in frontends/shell/src/attributes/projection.ts, and unprojectedLine in frontends/shell/src/feature/FeatureTab.tsx, which is drawn for an inspected feature only; TableTab in frontends/shell/src/table/TableTab.tsx is given the projected names and nothing on the others; colourColumns in frontends/shell/src/App.tsx with admitsMatchKeyType in renderer/style-ts/src/style.ts (text only); style_attributes in frontends/shell/src-tauri/src/publish.rs; fieldOptions in frontends/shell/src/command/fieldCompletion.ts leaves out the geometry column only; namespace_admit in engine/src/predicate.rs refuses the whole text at the first such column, as skp.filter_column_not_filterable; applyFilter and changeClauses in frontends/shell/src/App.tsx commit nothing on a refusal; build_sql in engine/src/stream.rs selects the identity, the geometry and the projected columns only. Pinned for a Date32 column by a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte in kernel/tests/skp_projection.rs. Rests on reading alone: every sentence on the window; that nothing of a refused filter is applied; structures; that no feature is drawn differently; the date as text. That text is ordered character by character is DuckDB's own rule and was not run. The type named after @ is the engine's, not the file's: a timestamp in milliseconds is named Timestamp(µs), and one written for Europe/Paris is named with "UTC". A writer may store some of these kinds as a plain whole number, with the kind only in the footer's note (a timestamp in seconds is a case to try); such a column is shown as that number, as the item's last sentence says. -->
```

## 2. What signs each clause

"Reading" means a symbol only. The log is run 1; its two files are headed FILE A and FILE B.

**Item <N1>**

| Clause | Signed by |
|---|---|
| A duration can be a whole number in any of four units | Run: footer table, FILE A, INT64 with no logical type; "unit question, file A" |
| Shown where item 58 allows | Reading: `projectionFor`, `ATTRIBUTE_PROJECTION_MAX` |
| Feature tab and Table show the number alone | Reading: `attributesSection`, `displayValue`, `TableTab`, `TableGrid` |
| `@` gives `Int64` | Run: describe row, dur_s to dur_ns; and `fieldOptions`, `CommandBar` |
| As for a plain whole number | Run: describe row, ctl |
| Numbers exactly the file's | Run: "column dur_s" to "column dur_ns", every row EQUAL; the display by `displayValue` |
| Nothing in the app warns | Reading: `describe_dataset` carries no unit; no hit for `ARROW:schema` in code files |
| A filter compares the whole numbers | Run: `= 90000` gives id 1; `> 0` gives ids 1, 4, 6; all four columns |
| One hour in each unit | Arithmetic |
| The note gives each column's type, and a duration's unit | Run: footer table, FILE A, type via the key |
| A tool that reads it can show it | Run: the probe's `parquet_to_arrow_schema` |
| The app does not show the note | Reading: `read_kv_metadata`, `describe_dataset` |
| Not every file carries one | Run: FILE B, only the key `geo` |
| Without it the file may not say the unit | Run: FILE B, the four columns are bare Int64 |

Run 9, reading 4, arithmetic 1.

**Item <N2>**

| Clause | Signed by |
|---|---|
| The kinds shown and filtered | Reading: `admit_attribute_type`, `duckdb_type_name` |
| The four kinds are none of these | Run: describe rows of dt, tm, ts_ms, ts_paris, and their refused projections |
| Feature tab names it, no type or reason | Reading: `projectionSummary`, `unprojectedLine`; App.attributes.test.tsx asserts the line for a Date32 column |
| Table leaves it out silently | Reading: `projectionFor`, `TableTab` |
| Colour by does not offer it | Reading: `colourColumns`, `admitsMatchKeyType` |
| An exported bundle does not carry it | Reading: `style_attributes`, `compose_published_columns` |
| `@` includes it, with those types | Run: describe rows; and `fieldOptions` |
| A filter naming it is refused | Run: `IS NOT NULL` and equality, both files; and the kernel test named in the comment |
| The refusal names column and type | Run: the refusals whole; shown as it came by `formatRefusal` |
| Nothing of that filter is applied | Reading: `namespace_admit`, `applyFilter`, `changeClauses`; no combined filter was run |
| The file opens | Run: "the open accepts the file", both files |
| No feature left out or drawn differently | Reading: `build_sql`; the run delivered all six ids beside these columns, but did not compare shapes |
| Decimals, lists, binary the same | Run: dec, lst, fsb |
| Structures the same | Reading: last arm of `admit_attribute_type` |
| A whole number is shown and filtered | Run: "column ctl" |
| Text is shown and filtered | Reading: `admit_attribute_type`, `displayValue`, `duckdb_type_name` |
| A whole number says neither unit nor first day | Reading: `describe_dataset`, `displayValue` |
| A filter on text compares text | Reading: `duckdb_type_name`, rule 1 of `is_admitted_comparison` |
| Order right only with the year first | **Not signed.** Character order is DuckDB's own rule; I found no collation set in engine/src and no test of it |
| Dates already held so are shown without being called dates | Reading: as the three rows above |

Run 7, reading 12, not signed 1.

## 3. Left out, and why

- **Binary, lists, structures, decimals: one sentence in <N2>.** They meet the same gate and the user meets the same silence; item 104 says it only of decimals.
- **The paper's stronger clause, that without the note nothing in the file says the unit.** A column name or another footer key could say it, so I wrote "may not say the unit anywhere".
- **The microsecond and "UTC" type names.** No value is shown, so nobody is misled; in the comment.
- **Null rows, identity, Colour by for a duration.** They do not make the item untrue; in the comment.
- **Hover.** Item 52 says it shows no attribute at all.
- **Half floats and all-null columns.** No fault; not in the brief.
- **A saved project, and files the app writes.** A reopen takes the same open. An exported bundle carries at most the Colour by column, which is text.
- **Releases, and any change to the app or to the Feature tab's sentence.** By the brief.

## 4. For the advisor

1. **The one unsigned clause.** Keep it as it stands, or cut the sentence to "A filter on text compares text, not dates." which is signed by reading.
2. **A case to try, HYPOTHESIS from my knowledge of the arrow-rs writer, not read or run:** a timestamp in seconds, and perhaps a 64-bit date, may be stored as a bare whole number, since Parquet has no seconds unit. Such a column would be shown as a number. The wording of <N2> stays true for it. It belongs in the dates paper's list of runs.
3. **The note can be stale.** The run shows it true for one writer. <N1> therefore says only that a tool "can show it", and the comment names the gap. Say if you want that caution in the user's text.
4. **Places beside the new items, nothing changed:**
   - QUICKSTART section 4 invites "a predicate over your file's columns", which is wider than what is admitted. The same paragraph says that a predicate that cannot be admitted is refused.
   - Walkthrough row AC2 asks whether it is clear why `d32` is left out. The app gives no reason, and <N2> now says so.
   - The refusal of a filter on a date speaks of publishing an attribute, and its list of types omits 32-bit floats, which can be filtered. A lead only.
5. **Before the docs piece:** the tester's report must be on main under the path both comments cite, or the cite check fails. <N1> and <N2> name each other, so both numbers are set together, after the item 109 of the names piece.

## 5. Read, not read, departures

**Whole:** the ruling; the tester's report; FeatureTab.tsx, projection.ts, fieldCompletion.ts, values.ts, TableTab.tsx.

**In part:**
- Log of run 1: FILE A whole, the unit lines of both files, and FILE B's footer table and first describe rows. For the rest of FILE B I rely on the tester's report.
- The probe and the paper: the probe by search; the paper's sections 1 to 7.
- KNOWN-LIMITATIONS.md: items 3 to 6, 44, 51, 52, 58, 59, 78 to 90, 104 to 108, and searches.
- QUICKSTART.md: sections 2 to 6. README.md: one search.
- MANUAL-WALKTHROUGH.md: rows AC0 to AC9 and searches.
- Engine and kernel: attributes.rs, predicate.rs, identity.rs, dataset.rs, stream.rs, skp.rs, skp_projection.rs.
- Shell and renderer: App.tsx, StylePanel.tsx, FilterPanel.tsx, CommandBar.tsx, TableGrid.tsx, formatRefusal.ts, DescribeSummary.tsx, publish.rs, style.ts.

**Not read:** the log of run 2; the arrow-rs and DuckDB sources; the bundle viewer's code; the reports of 2026-12-18; whether the e2e step on `d32` has a filed run.

**Departures:**
- The italic lines say "Confirmed", not "Found", because the duration was seen earlier in a run I did not read.
- One read was refused for size and was repeated in smaller parts. A few prints passed 200 lines.
- The filter bar's `@` list is the command bar's list in /filter; the filter panel itself has none.

No call was refused by a hook or a check.

---

*Filed whole by the custodian as it arrived, (16475 bytes, sha256 d60f4c76f3dc0874e1b845cde7a5ea27f292e0623c4ff80ed9e7eaeaa7efd3fb). A draft: the reviewer has read it, and the advisor fences the final words.*
