DATES AND TIMES, RUN 6: kinds 18, values 129; get returns a whole safe number for Date32 (to about day 104,249 either side of 1970; its extremes are whole but not safe), Date64, Timestamp s and ms (ordinary and negative values), Time32 s and ms (all values, extremes too), and a bigint for Time64 us and ns (all values, extremes too); loses digits for Timestamp us (fractional ms double, not whole) and Timestamp ns (fractional ms double, and the last three digits are rounded away: 789 reads as ...4568); returns something that is no number for Date64 and Timestamp s, ms, us at the 64-bit extremes (get THROWS, it returns nothing), and the Date32 extremes return a whole number that is not safe; shown today in the Feature tab none, in the Table none, offered to the filter all 18 (every kind, by name and Arrow type text); typecheck 0; floors held yes

REPORT PATH: state/consults/2026-12-24-dates-and-times-run-6-the-shells-half-tester-report.md

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5), per the harness note. No model override. No context handoff. No usage figures at hand.

Four failure classes for this harness:
1. The interface the product exposes. Arrow tables go through `tableToIPC` and `tableFromIPC`, the library and calls the shell uses. The Feature tab is the real `FeatureTab`. The Table is the real `TableTab` with the real `TableSource` and `decodeBatch`; only the transport is mocked, as in the existing `TableTab.test.tsx`. The filter list is `fieldOptions`, the function `CommandBar` calls (`command/fieldCompletion.ts`). I did not render `CommandBar` itself. The describe schema is my input: the kernel was not run. The kernel's `projectable` value comes from `engine/src/attributes.rs`, whose test `projectable_is_the_per_column_admission` asserts a `Date32` column is not projectable. I read that, I did not run it. For the other kinds I assumed the same gate (`admit_attribute_type`) refuses them. The `arrow_type` strings are Arrow JS's `String(type)` (for example `Timestamp<SECOND, UTC>`), not the kernel's Rust text, which I did not run.
2. Every result claim points to a table or report that exists. The lines are in `D:/wt-data/dates-run6-1224/w/probe.out` (33,722 bytes). The vitest and typecheck logs are in the same folder.
3. Operator-facing lines describe what was measured at this commit (checkout detached at 096831fba1e7ea32e46438341dee129bf655de01). Nothing was committed.
4. Each measurement test reaches its assertion. Every value's storage after the IPC trip is asserted equal to what was sent (`expect(keptStorage)`). I also assert the kind count, the printed value-line count, `projectionFor` equal to `["name"]`, that the unprojected line is present, and the option count. The vitest result was 1 file passed, 4 tests passed.

**Runs and attempts**
- Hold 1: `npm ci` in `renderer/bundle-viewer` (rc 0) and `frontends/shell` (rc 0). `npm run build` ended rc 2, with one error from my own new file: `datesAndTimesProbe.test.tsx(356,9): error TS6133: 'leafTexts' is declared but its value is never read.` `npm run build` runs `tsc --noEmit` first, so that failure came from my file and not from the product. Output in `w/build.log`.
- Attempt 2 of my file: I removed the unused `leafTexts` helper (the earlier edits had already dropped two unused imports and two `void` lines). Hold 2 then ran `npm run build` (rc 0), the one test file (rc 0) and `npm run typecheck` (rc 0). Floor checks ran at the start and end of each hold and passed. Both holds were released. Hold 1 waited roughly 20 minutes behind another agent's turn, which is not a fault.
- No process of mine is left. The checkout `D:/wt/dates-run6-1224` stays, and `git status` shows only the new test file untracked.

**Table 1: what `get` returns**
All of these went through `tableToIPC` and `tableFromIPC`. Storage was identical to what was sent in all 129 rows. Types after the trip: `Date32<DAY>`, `Date64<MILLISECOND>`, `Timestamp<SECOND|MILLISECOND|MICROSECOND|NANOSECOND[, UTC|Europe/Paris]>`, `Time32<SECOND|MILLISECOND>`, `Time64<MICROSECOND|NANOSECOND>`. The zone survives as a type parameter only.

Zone does not change `get`. Of the 58 zoned timestamp lines (UTC and Europe/Paris), 0 differ from the same unit and value with no zone, checked by script on storage, `get` type, `get` text and verdict. So the table has one set of rows per unit and the zone is a separate matter.

`get` hands back one of three things. Date32, Date64 and all Timestamp kinds give a `number` in milliseconds (never a `Date` object). Time32 gives a `number` in its own unit. Time64 gives a `bigint` in its own unit.

| Kind | Value | Storage | `get` type and text | Agree |
|---|---|---|---|---|
| Date32 | 2024-03-15 | 19797 | number 1710460800000 (ms) | yes |
| Date32 | 1 day before 0 | -1 | number -86400000 | yes |
| Date32 | 0 | 0 | number 0 | yes |
| Date32 | null | null | null | yes |
| Date32 | storage max | 2147483647 | number 185542587100800000 | whole, NOT safe (above 2^53) |
| Date32 | storage min | -2147483648 | number -185542587187200000 | whole, NOT safe |
| Date64 | 2024-03-15 | 1710460800000 | number 1710460800000 | yes |
| Date64 | -1 day / -1 day -1 ms | -86400000 / -86400001 | number, same | yes |
| Date64 | 0 / null | 0 / null | number 0 / null | yes |
| Date64 | storage max | 9223372036854775807 | THREW: `9223372036854775807 is not safe to convert to a number.` | no |
| Date64 | storage min | -9223372036854775808 | THREW (same text, with the minus) | no |
| Timestamp s | 2024-03-15 12:34:56 | 1710506096 | number 1710506096000 (ms) | yes |
| Timestamp s | -1 / -86401 | -1 / -86401 | number -1000 / -86401000 | yes |
| Timestamp s | 0 / null | 0 / null | number 0 / null | yes |
| Timestamp s | max / min | i64 max / min | THREW (`9223372036854775807 is not safe to convert to a number.`) | no |
| Timestamp ms | 12:34:56.123 | 1710506096123 | number 1710506096123 | yes |
| Timestamp ms | -1 / -86400001 | same | number, same | yes |
| Timestamp ms | 0 / null | | number 0 / null | yes |
| Timestamp ms | max / min | i64 max / min | THREW (same text) | no |
| Timestamp us | 12:34:56.123456 | 1710506096123456 | number 1710506096123.456 | NO: not whole, not safe |
| Timestamp us | -1 | -1 | number -0.001 | NO: not whole |
| Timestamp us | -86400000001 | -86400000001 | number -86400000.001 | NO: not whole |
| Timestamp us | 0 / null | | number 0 / null | yes |
| Timestamp us | max / min | i64 max / min | THREW: `9223372036854775 is not safe to convert to a number.` (and `-9223372036854775 …`) | no |
| Timestamp ns | 12:34:56.123456000 | 1710506096123456000 | number 1710506096123.456 | NO: not whole |
| Timestamp ns | 12:34:56.123456789 | 1710506096123456789 | number 1710506096123.4568 | NO: digits 789 are gone (reads .4568) |
| Timestamp ns | -1 | -1 | number -0.000001 | NO |
| Timestamp ns | -86400000000001 | same | number -86400000.000001 | NO |
| Timestamp ns | 0 / null | | number 0 / null | yes |
| Timestamp ns | storage max | 9223372036854775807 | number 9223372036854.775 | NO: not whole, not safe |
| Timestamp ns | storage min | -9223372036854775808 | number -9223372036854.775 | NO |
| Time32 s | 12:34:56 | 45296 | number 45296 (s) | yes |
| Time32 s | -1 / -86401 / 0 / null | | number -1 / -86401 / 0 / null | yes |
| Time32 s | max / min | 2147483647 / -2147483648 | number, same | yes |
| Time32 ms | 12:34:56.123 | 45296123 | number 45296123 (ms) | yes |
| Time32 ms | -1 / -86400001 / 0 / null / max / min | | number, same | yes |
| Time64 us | 12:34:56.123456 | 45296123456 | bigint 45296123456n | yes |
| Time64 us | -1 / -86400000001 / 0 / null | | bigint, same | yes |
| Time64 us | max / min | i64 max / min | bigint 9223372036854775807n / -9223372036854775808n | yes |
| Time64 ns | 12:34:56.123456000 / .123456789 | 45296123456000 / 45296123456789 | bigint 45296123456000n / 45296123456789n | yes |
| Time64 ns | -1 / -86400000000001 / 0 / null | | bigint, same | yes |
| Time64 ns | max / min | i64 max / min | bigint, same | yes |

Notes on the table:
- "Agree" is my test's judgement. It compares `get` to the exact storage value in the unit I hypothesised `get` uses. The unit hypothesis held for every row that did not throw.
- Rows shown "max / min" or with several values stand for separate lines in `probe.out`, one per value per kind.
- Each zone variant (no zone, UTC, Europe/Paris) has its own full set of lines in `probe.out`.
- The Timestamp us lines of "digits lost" in `probe.out` are worded "digits below ms lost". More exactly, the sub-millisecond part is carried as a fraction of a millisecond in a double.
- The 12:34:56.123456 us value is within a double's 53 bits (1710506096123.456), so it displays correctly but is not a whole number and carries rounding error.
- The ns value with 789 loses the last digits in the double.
- The null slot is `null` in every kind, and the null slot's storage holds 0.

**Where the three places stand today (byte for byte from the printed lines)**

The guard is `projectionFor` in `attributes/projection.ts`. It reads only the schema's `projectable` flag. With all 18 date and time columns marked `projectable: false`, it returns `["name"]`. `projectionSummary.notProjected` then holds 19 names: my test schema's non-projectable `id` plus the 18 columns. That `id` is an artifact of my describe, because my identity source `native` names no column.

Feature tab, attributes section:
- Rows, name then value: `name | north`.
- The unprojected line, whole: `Fields not shown in this view: id, Date32_days, Date64_ms, Timestamp_s_no_zone, Timestamp_s_UTC, Timestamp_s_Europe_Paris, Timestamp_ms_no_zone, Timestamp_ms_UTC, Timestamp_ms_Europe_Paris, Timestamp_us_no_zone, Timestamp_us_UTC, Timestamp_us_Europe_Paris, Timestamp_ns_no_zone, Timestamp_ns_UTC, Timestamp_ns_Europe_Paris, Time32_s, Time32_ms, Time64_us, Time64_ns.`
- Whole tab text (`textContent`): `id 42PinnamenorthFields not shown in this view: id, Date32_days, … Time64_ns.Selected, ignoring filter: 0Zoom to selectionClear selectionZoom to selection acts on: Selected, ignoring filter`.
- The column names are my underscore forms of the kind labels. The value is never shown, only the name.

Table:
- Guarded open (projection from `projectionFor`): column heads `["id","name"]`, cells `["1","north"]`, line `[P6 placeholder] Showing all 1 features.`
- Whole text: `features[P6 placeholder] Scope FilteredSelectedSelected, ignoring filter[P6 placeholder] Showing all 1 features.idname1north`. A date column is not a column of the Table and is not mentioned in the Table at all.

Filter's `@` list (`fieldOptions(source, "")`): 20 options, hidden 0, and every date and time column is offered, not narrowed by type. The shell says it leaves narrowing to the kernel. Each option is `name | arrowType`:
- `id | UInt64`, `name | Utf8`
- `Date32_days | Date32<DAY>`, `Date64_ms | Date64<MILLISECOND>`
- `Timestamp_s_no_zone | Timestamp<SECOND>`, `Timestamp_s_UTC | Timestamp<SECOND, UTC>`, `Timestamp_s_Europe_Paris | Timestamp<SECOND, Europe/Paris>`
- the same three for `ms`, `us` and `ns`
- `Time32_s | Time32<SECOND>`, `Time32_ms | Time32<MILLISECOND>`, `Time64_us | Time64<MICROSECOND>`, `Time64_ns | Time64<NANOSECOND>`

**What happens with no guard (counterfactual, printed in the same test)**
- Putting any one of the 18 columns in a batch and in `decodeBatch`'s projection throws at `decodeBatch` (`canvas/decodeBatch.ts`, the loop that tests `isReadableAttributeType` on each field). Examples:
  - `Cannot read attribute field "Date32_days": the map does not support its type (Date32<DAY>).`
  - `Cannot read attribute field "Timestamp_ns_Europe_Paris": the map does not support its type (Timestamp<NANOSECOND, Europe/Paris>).`
- This is not the `readCell` text in `attributes/values.ts` (`Cannot read this attribute value: …`). `readCell` is never reached for these kinds, because `decodeBatch` throws first.
- Table, with every column forced into the projection: the heads render all 20 names, there are no cells, and the line is `[P6 placeholder] Loading features: 0 so far.` The error escapes from the stream's `onBatch` call, so the Table shows loading with 0 and no refusal text.

**Test file**
- Path: `D:/wt/dates-run6-1224/frontends/shell/src/attributes/datesAndTimesProbe.test.tsx`, 467 lines, 22,718 bytes, sha256 `cdc86138e53b7c0849e4aa758217fd0a38965b9f44b106873cb3a38b384dd8ce`.
- It is not embedded here, to keep the report readable. It stays in the checkout, which the form's author is to receive, and it was the file the 2 vitest-passing runs and the typecheck used. To rerun with the output file, set `PROBE_OUT` to a path and run `npx vitest run src/attributes/datesAndTimesProbe.test.tsx` in `frontends/shell`.
- Storage is built with `makeData` over raw bytes, then `tableToIPC` and `tableFromIPC`. The tables in part 2 are built with Arrow JS, in the engine-envelope shape that `attributeBatchIpc` writes.

**Departures**
- I wrote my own envelope builder, `envelopeIpc` in the test file. The existing `attributeBatchIpc` has no kind for these types. It copies the helper's shape (`id`, geometry, columns, and the `frame`, `geometry_encoding` and `attribute_columns` metadata).
- The describe schema, including the `projectable: false` values and the `arrow_type` text, is my input. The kernel and the engine were not run.
- Zone names are carried only as a type parameter. The Parquet-to-Arrow route, where the zone's name lives in the `ARROW:schema` key, is not in this run.
- Nothing was committed or published. No product file was changed. `D:/wt/dates-run6-1224` and `D:/wt-data/dates-run6-1224` stay for the form's author.

No call was refused.

---

The custodian's note, not the tester's words: filed whole as it arrived, (13690 bytes, sha256 ac1b30c27eb4af2d15d3763b8e7d49a37973c3af4dcaeadffeb8308315d19cac). The custodian compared the test file's hash with the report's. The test file is no file of the repository; it stays in the checkout of the run for the author of step 1's form.
