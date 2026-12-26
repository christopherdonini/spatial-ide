DATES SHOWN, STEP 1, THE APP at 8fcd5c480: A1 green; A2, the Feature tab 5 of 5 as predicted, the Table 9 of 9, Colour by leaves d out yes, @ lists d yes, d > 0 refused in today's words yes; the sentence in the Table's cell cut; warm-ups 0; tree held yes; processes stopped yes; floors held yes

Model: Sonnet 5.5 (from the harness note; no file opened). No override, no context handoff. Four failure classes for this harness: it used the product's own interface (the suites' attachOrLaunch of e2e/lib.mjs, real page clicks and typing, text read from the DOM); every result claim below points to a file in D:/wt-data/dates1-app-1224/t; the operator-facing lines describe what was measured at 8fcd5c480; each run reached its assertions or printed its measure (A1's PA-E1 and PA-E3 assertions ran; A2 printed every value and a match flag). No timing was measured or claimed.

WHAT THE TABLE SHOWS FOR A DAY OUTSIDE THE YEARS 1 TO 9999: the cell's text holds the whole sentence, e.g. `Day 2147483647, outside the years 1 to 9999 (counted from 1970-01-01)`, but the page draws it cut with an ellipsis (white-space nowrap, text-overflow ellipsis). The cell is 160 px wide; the sentence needs 401 to 429 px (scrollWidth). The row stays 24 px high, same as a date's row, so it does not wrap. The cell has no title. The Table offers no column widening: I dragged the date header's right edge 150 px and double-clicked it; width stayed 160 and the cell stayed cut. The sentence is whole only in the Feature tab.

A2 TABLE (date-column.parquet; text verbatim from the page, a2-result.json and t-07-a2.log; Table columns id, d, zone, 160 px each; cut = scrollWidth > clientWidth 160)
- 19797 (id 15): Feature `2024-03-15`; Table `2024-03-15`; scroll 160, whole.
- -1 (id 6): Feature `1969-12-31`; Table `1969-12-31`; whole.
- missing (id 16): Feature `No value recorded`; Table `No value recorded`; whole.
- 2147483647 (id 14): Feature `Day 2147483647, outside the years 1 to 9999 (counted from 1970-01-01)`; Table same text; scroll 424, cut.
- -2147483648 (id 1): Feature `Day -2147483648, outside the years 1 to 9999 (counted from 1970-01-01)`; Table same; scroll 429, cut.
- -719163 (id 4): Table `Day -719163, outside the years 1 to 9999 (counted from 1970-01-01)`; scroll 401, cut.
- -719162 (id 5): Table `0001-01-01`; whole.
- 2932896 (id 10): Table `9999-12-31`; whole.
- 2932897 (id 11): Table `Day 2932897, outside the years 1 to 9999 (counted from 1970-01-01)`; scroll 403, cut.
All nine matched the predictions. Every Table row measured 24 px, 19797's row included. The Feature tab showed names `d`, `zone` and the line "Fields not shown in this view: bbox." for each clicked feature.
Pictures (in D:/wt-data/dates1-app-1224/t): a2-table.png (ids 1 to 4, cut sentences visible), a2-feature-2147483647.png, a2-feature-19797.png, a2-at-list.png, a2-refusal.png, a2-page-open.png.
Colour by options: `[P6 placeholder] Choose a column` and `zone`. `d` is not offered.
`@` list (typed `/filter @` in the command bar): `id` UInt64; `d` Date32; `zone` Utf8; `bbox` Struct("xmin": Float64, "ymin": Float64, "xmax": Float64, "ymax": Float64).
`d > 0` applied in the Inspector's Filter field (Layer tab), refusal text content: code `skp.filter_column_not_filterable`; first line `refused: `d` cannot be filtered on — ` followed by the reason; fields `column` = `d`; `reason` = `refused: `d` cannot be published as an attribute — type is Date32, which is not in the admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, float64). Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids`.
Source of "today's words": the `reason` field is byte-equal (script `includes`, true) to the expected string of `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte` in kernel/tests/skp_projection.rs, which says it was copied byte for byte from main at d6d9862; I changed only the column name d32 to d. The wrapper line "refused: `d` cannot be filtered on — " is engine/src/predicate.rs at this head; I did not compare it with main.

A1
- Command: `PREFIX timeout 2700 node D:/wt-data/dates1-app-1224/t/attributes-a1.mjs` from D:/wt/dates1-build-1224/frontends/shell. Exit code 0 (t-06-a1.log).
- Summary lines verbatim:
  - `[PA-E1] PASS (13579ms): 2 oracle ids (242 at notch 0, 240 at notch 0) reached by click showed the oracle's values in declared order, a NULL zone as the marker, in 12 hovers`
  - `[PA-E3] PASS (124921ms): unfiltered clicks showed ["No value recorded","residential","industrial"]; ids ["158","20","22","247","335","337"] each read the same zone again under id = N; under zone = 'residential' 3 clicks all showed residential`
  - `[attributes] fixtures hash-identical before and after: attributes-multitype.parquet afbd4b909a22, attributes-multitype.oracle.json d1e6b048ceb9, filter-zoned.parquet 92ed800ccbcc`
  - `[attributes] 2 PASS, 0 FAIL: PA-E1=PASS PA-E3=PASS`
- Line on fields not shown, verbatim: `Fields not shown in this view: bbox.` It names bbox and not d32.
- One id's list (id 240): names `zone`, `area`, `f32`, `i64`, `flag`, `d32`, `text`; values `agricultural`, `8594.46553037803`, `0.1`, `565880220661738065`, `true`, `2021-04-22`, then a long `row-...` text. d32 sits between flag and text and equals the oracle's "2021-04-22". Id 242 (NULL zone) showed d32 `2022-02-05`.
- Diff of the copy (t/a1-copy.diff):
```
38c38
< } from "./lib.mjs";
---
> } from "file:///D:/wt/dates1-build-1224/frontends/shell/e2e/lib.mjs";
40c40
< const FIXTURES = "C:\\dev\\spatial-ide\\target\\fixtures\\manual-walkthrough\\";
---
> const FIXTURES = "D:\\wt\\dates1-build-1224\\target\\fixtures\\manual-walkthrough\\";
43c43
< const FIXTURE_FILTER = `${FIXTURES}filter-zoned.parquet`;
---
> const FIXTURE_FILTER = "C:\\dev\\spatial-ide\\target\\fixtures\\manual-walkthrough\\filter-zoned.parquet";
184a185
>         console.log(`[A1-print] id ${id} names ${JSON.stringify(tab.names)} values ${JSON.stringify(tab.values)} unprojected ${JSON.stringify(tab.unprojected)}`);
```
- The three files (in D:/wt/dates1-build-1224/target/fixtures/manual-walkthrough; hashes identical before and after the runs):
  - date-column.parquet, 6911 bytes, sha256 8cfdbf456e1b8dcf5bf1bdf9a3d157a9c3240c6106cfad1b5a648da95c543b0e
  - attributes-multitype.parquet, 610134 bytes, sha256 afbd4b909a22a416f88002dcbd81edf3117a642141954724eac4cc41c459a1d2 (equal to main's copy in C:/dev/spatial-ide/target/fixtures/manual-walkthrough)
  - attributes-multitype.oracle.json, 6096 bytes, sha256 d1e6b048ceb9359113ef0341fc7b0f8953bdd5b678a4899fe83fda8d994b48a7; holds d32 for all five ids (2021-04-22, 2022-02-05, 2023-10-17, 2027-12-15, 2028-03-10).
- a2.mjs: D:/wt-data/dates1-app-1224/t/a2.mjs, 17,929 bytes, sha256 54d60c3cfc4e4eda0107da8bd2e2d2208cd11f778e1e7e06071d8fad8473cb3b. Text not pasted (see departures).

SURPRISES AND LIMITS
- No surprises; every prediction matched. The Table's scope selector reads "Filtered" with no filter applied. The Inspector's Filter field has no `@` completion (from reading the code); the completion is the command bar's `/filter`, so the `@` run used that.
- The runs do not show: any timing; macOS/Linux; days other than the nine in the Table and five in the Feature tab; the dev launch (`tauri dev`) is not a packaged build. The pictures are supporting; every claim above is page text.
- Instrument faults: none; each run launched once, no warm-up, no mend.

BUILDS, HOLDS, CHECKS
- `npm run build`: exit 0, 7.47 s (t-02). Both generators: exit 0 (t-03, t-04). Shell cargo build: exit 0 in 13m 00s (t-05); its log shows `Compiling spatial-ide-shell v0.1.0 (D:\wt\dates1-build-1224\frontends\shell\src-tauri)`, started in frontends/shell so .cargo/config.toml applied.
- Hold lines (t/): m-01 npm build, m-03 both generators, m-05 cargo build, m-06 A1, m-07 A2. Each ran floor first and last; the A1 and A2 holds also ran appfree ("app free after 0 s" for A1). No exit 94 to 99, no floor stop.
- Before (t-01): HEAD 8fcd5c480080df3eedf08aefd1b15ecb15669922, empty porcelain, floors above, no spatial-ide-shell.exe, nothing listening on 5180 or 9223; app log folder 2469 files, newest session-1798174129.log.
- After: same HEAD, empty porcelain, fixture hashes unchanged, nothing on 5180 or 9223, floors above (floor.sh exit 0); log folder 2471 files, new: session-1798178836.log and session-1798179997.log.
- Processes stopped, by tree root with taskkill //T //F //PID: after A1 cmd.exe 44908 (`npx tauri dev --config D:\wt\dates1-build-1224\frontends\shell\e2e\out\tauri.e2e.conf.json`; its tree held node, vite, esbuild and spatial-ide-shell.exe 83092); after A2 cmd.exe 47836 (same command line; tree included spatial-ide-shell.exe 13796). A later listing showed none left; the only remaining matches for dates1-build-1224 were three bash.exe shells, not stopped.
- e2e/out files (app.log, 0 bytes, and tauri.e2e.conf.json) copied right after each run into t/a1-out and t/a2-out.

CHOICES AND DEPARTURES
- Choices: A1's `[A1-print]` line prints what the tab shows; A2 reached ids by hover-fit as attributes.mjs does; "cut or whole" is read from scrollWidth against clientWidth and the row's rect height; title read from the cell.
- Departures from the brief:
  - The two generators ran in one hold (m-03), not one each.
  - The A1 copy has a fourth change, the one added console.log; the brief asked for the printout but allowed only two kinds of change.
  - The filter-zoned.parquet path is a third small change, which the brief did name.
  - a2.mjs's text is given by name, size and sha256 only; pasting 18 KB by hand risked a transcription error. The file stays at the path above for the custodian.

REPORT PATH: state/consults/gates/2026-12-25-dates-shown-step-1-the-app-at-the-built-head-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as it arrived, (9912 bytes, sha256 5d84295cf83af7b9d4f0c8736b23d1db1949edf3d7ab0e34b3628f1ac8a1f664).
