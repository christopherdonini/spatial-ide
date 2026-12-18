**A consult, not gate evidence:** the architect's one line on the second wide-decimal run, which ADV-2026-12-18-40 item 2 orders (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-40-one-more-run-at-v0-1-0-with-polygon-files-and-the-same-files-at-release-v0-2.md`), and its draft of item 105, which ADV-2026-12-18-37 item 6 orders (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md`), by reading alone. Both go to the advisor; no word of either enters a file by this filing.
*Custodian's filing note (2026-12-18): the architect's hand-back, whole, as it arrived (9586 bytes, sha256 15b82f3809ad4ca90944c8d914aacd24f086cffeaa330cc43f9ca1c8e0f8fedb); the architect a44b9c5f686ea1ab1, resumed, claude-opus-5-5 alone by the facts script over the whole of its work on the matter, with no call on the main checkout. It answers the second run (`state/consults/2026-12-18-wide-decimal-run-at-v0-1-0-with-polygon-files-tester-report.md`) against its assessment (`state/consults/2026-12-18-wide-decimal-above-precision-38-architect-assessment.md`). Its line numbers of run logs point into untracked logs of the runs. It says itself that it did not run the diff of main between its two readings, having no shell tool.*

---

RUN 2 AND ITEM 105: run 2 changes the assessment yes: section 7; v0.1.0 clause for 104 drafted; item 105 drafted, clauses signed 9, not signed 8; overlaps none; place after item 90
Read at: main @ 665a7b5d5392c54f402e4fb83d1bb4505edbde52 (code, D:/wt/widedec-main); records at main @ ec789aa1548ef678190bb6ac5f1741fcfca8a1ac (D:/wt/read-main-ec789aa1).

## Part 1 (ADV-2026-12-18-40 item 2)

Change: section 7's v0.1.0 line, and the unsigned clause "v0.1.0 the same", are now answered by the run. On the polygon files, the tag b391e436 gives the same results as the release/v0.2 tip on every line for `d`: the open's type, the gate, the delivered values and the filter ids. D38 is set aside, and D39, D57 and D76 are reported as Float64 and admitted. The report's comparison of the two runs on the same files (s-cmp-v02-vs-v010-poly.diff) shows this. The branch also gives the same results on the polygon files as on the point files. No other conclusion of the assessment moves.

104's clause for v0.1.0, which would sit as an italic line under the item, item 85's form: `*True of v0.1.0's engine too: built from source at the v0.1.0 tag, it read the same files the same way, with the same types, values and filter results. No installed v0.1.0 was run.*` What signs it: the second report's "At the tag (b391e436)" section, from p-21-run-v010-poly.log, and the comparison of the tag with the branch on the same files. The clause covers the engine only. The Feature tab, the Table and the field names after @ in 104's text were not run or read at the tag, so the clause must not be read as covering them. A consequence follows that is not a redraft. With that clause, 104 is true of v0.1.0, which contradicts what the heading "On main since v0.1.0 — not in any release yet" says of the items under it. 104 would then go before that heading, as item 85 does.

## Part 2: item 105 (ADV-2026-12-18-37 item 6)

````text
105. **A filter with "greater than" on a column of 64-bit floating-point numbers keeps the rows whose value is NaN.**
    A column of 64-bit floating-point numbers can hold NaN, a value that is not a number, which the Feature tab and the Table show as `NaN`. A filter such as `f > 0` on such a column is accepted, and it keeps every row whose value is NaN as well as the rows whose value is greater than 0, although by the usual rule for floating-point numbers NaN is not greater than any number. Wherever that filter is used, those rows are kept with the others, so your result holds rows the filter's words leave out. Seen in a run of the engine built from `release/v0.2`, on a file written for the check: `f > 0` kept the rows holding 1, 3 and NaN, and left out the rows holding -2 and an empty value. The app was not run on such a file.
    <!-- The architect's draft of 2026-12-18 under ADV-2026-12-18-37 item 6 (state/consults/2026-12-18-wide-decimal-run-2-one-line-and-item-105-draft-architect.md, on main), not the human's words; ruled in <ruling>. Where main's code does each clause at 665a7b5d5392c54f402e4fb83d1bb4505edbde52, by symbol: admit_attribute_type in engine/src/attributes.rs admits Float64, reached from namespace_admit through filterable_column_type and filter_surrogate in engine/src/predicate.rs (duckdb_type_name: Float64 is DOUBLE); walk_expr's COMPARISON arm in the same file admits every COMPARE_* type alike, and comparison_construct_name maps COMPARE_GREATERTHAN to ">"; Dataset::build_sql in engine/src/stream.rs puts the admitted filter's sql_text into the WHERE clause unchanged, for stream_with_cancel, stream_projected_with_cancel and stream_for_publish alike (each through stream_inner), so DuckDB decides which rows pass; displayValue's float64 arm in frontends/shell/src/attributes/values.ts, called in frontends/shell/src/feature/FeatureTab.tsx and frontends/shell/src/table/TableTab.tsx, shows String(value.number). Evidence: file x, column f, filter f > 0, in state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md, read at release/v0.2 7f366ca6c2423c1c96e935acf405cc5b39f17f74 only. Not covered: 32-bit and 16-bit floats; operators other than ">"; infinite values; whether a filter can leave NaN out; the map, the Table's Filtered scope and an export named as places, and whether anything in the window says so; v0.1.0; a run at main. -->
````

The comment line follows the form of 102/103 (ADV-2026-12-18-33 item 2) and of item 90. `<ruling>` is a placeholder for the advisor's ruling.

### Clause / signature

| # | Clause | Signed by |
|---|---|---|
| H | A ">" filter on a 64-bit float column keeps NaN rows | P3 and P4 together |
| P1 | Such a column can hold NaN | Run 1, file x: the written NaN is delivered with bits 0x7ff8000000000000, EQUAL (release/v0.2) |
| P2 | The Feature tab and the Table show it as `NaN` | Main code: the `displayValue` float64 arm is `String(value.number)`; the callers are FeatureTab.tsx:82 and TableTab.tsx:55/93 |
| P3 | `f > 0` is accepted | Run 1: "admission: Ok" (p-04 log line 466). Main code: `filterable_column_type`→`admit_attribute_type` (Float64); `filter_surrogate`/`duckdb_type_name` DOUBLE; the `walk_expr` COMPARISON arm |
| P4 | It keeps every NaN row plus the rows > 0 | Run 1: ids delivered {1, 2, 3}; id 2 is the NaN row (log line 467) |
| P5 | By the usual floating-point rule, NaN is not > any number | Run 1: "ids written that satisfy it: [1, 3]", compared by IEEE (log line 465) |
| P6 | Wherever that filter is used, those rows are kept with the others | Main code: `build_sql` `filter_clause` (`f.sql_text()` unchanged), reached through `stream_inner` from all three stream entry points (stream.rs:1222) |
| P7 | So the result holds rows the filter's words leave out | Follows from P4 and P5 |
| P8 | The values seen in the run, and that the app was not run | Run 1's X section; the report runs only the probe |

Signed: 9.

### Unsigned clauses (not written)

1. 32-bit and 16-bit floats behave the same. The code admits Float32 as REAL; platform run 5, finding 2, is a lead only.
2. Other operators: `>=` keeps NaN; `<`, `=` and the rest. Not run here.
3. A bound such as `> 1e200` still keeps NaN rows. This is from the lead only.
4. A filter cannot leave NaN out because function calls are refused. This is from the lead only, and the code was not read.
5. The map, the Table's Filtered scope and an export named as surfaces, and "nothing says so". The shell was not read, and the app was not run.
6. Positive or negative infinity. This is from the lead only.
7. v0.1.0. It was not run or read.
8. The same behaviour at main, by a run. Run 1's X section is at release/v0.2 only, and the main log has none.

## Overlap and place

Overlaps: none. Item 90 (line 629) speaks of a stored bounding-box value that is not a number, in the covering columns, not of a filter on an attribute column. Item 31's match at line 409 concerns geometry. Item 46 is field completion only.

Place: after item 90, under "## On main since v0.1.0 — not in any release yet". If 104 enters first and stays under that heading, 105 goes after 104. Whether 105 is true of v0.1.0 is unknown, so it does not go before the heading.

I did not run `git diff --stat 665a7b5d5…ec789aa1 -- engine kernel renderer frontends protocol`, because I have no Bash tool. The main-code signatures above are at 665a7b5d5 only.

## To the advisor (facts only, no wording)

- **Run and code disagreeing:** none found. There is a provenance point: run 1's file x was read at release/v0.2 7f366ca6c only (the WM log, p-06-run-main.log, has no X section). Every run-signed clause is therefore signed at release/v0.2, not at main.
- **Engine, not file:**
  - The file's NaN is a value the format allows (bits 0x7ff8000000000000).
  - `walk_expr`'s COMPARISON arm admits every COMPARE_* type alike, and `build_sql` hands the filter text to DuckDB unchanged.
  - The kept NaN rows therefore come from DuckDB's ordering of NaN above every number, which the engine passes through.
  - The same module refuses comparisons that round (`TypeRefusalReason::ConversionRounds`).
  - Item 105 states what the app does and does not attribute it to the file. Whether this is an engine fault item 105 would cover over is the advisor's to judge.

## Files read

D:/wt/read-main-ec789aa1:
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-40-one-more-run-at-v0-1-0-with-polygon-files-and-the-same-files-at-release-v0-2.md (whole)
- state/consults/2026-12-18-wide-decimal-run-at-v0-1-0-with-polygon-files-tester-report.md (whole)
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-33-the-words-of-v0-2s-limitation-items-102-and-103-item-31-unchanged-the-workers-third-commit.md (whole)
- KNOWN-LIMITATIONS.md (item headings by search; lines 617–633)
- state/consults/2026-12-18-platform-run-unusual-column-types.md (search for NaN and "greater" only)

D:/wt/widedec-main:
- KNOWN-LIMITATIONS.md (headings, lines 241–246, NaN search)
- engine/src/predicate.rs (search; lines 986–999 and 2355–2389)
- engine/src/stream.rs (search; lines 919–1028 and 1424–1469)
- kernel/src/lib.rs (search; lines 296–335)
- frontends/shell/src/attributes/values.ts (search; lines 100–137)
- frontends/shell/src (search for `displayValue(`)

From the earlier part of this task:
- state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md, in D:/wt/read-main-96c59237
- D:/wt-data/widedec-1218/p-04-run-v02.log (X lines 389–472)

REPORT PATH: state/consults/2026-12-18-wide-decimal-run-2-one-line-and-item-105-draft-architect.md

No call was refused.
