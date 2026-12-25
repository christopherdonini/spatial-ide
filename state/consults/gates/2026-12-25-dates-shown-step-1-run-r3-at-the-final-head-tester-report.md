DATES SHOWN, STEP 1, RUN R3 at a05e8d5b2: A1 green; A2, the Feature tab 5 of 5 as predicted, the Table 9 of 9, Colour by leaves d out yes, @ lists d yes, d > 0 refused in today's words yes; the sentence in the Table's cell cut; warm-ups 0; tree held yes; processes stopped yes; floors held yes

Model: Sonnet 5.5 (as the system prompt states). No override, no context handoff. Run date: 2026-12-25.
Four failure classes for this harness:
- The harness uses the product's own interface. Both runs go through `attachOrLaunch` of e2e/lib.mjs and the real exe that opens the debugging port. Every value comes from page text, not a picture.
- Each result claim below points to a file in D:/wt-data/dates1-r3-1225/t, or to the first run's report.
- The operator-facing lines describe this run at a05e8d5b2 only.
- Each run reached its assertion. A1 printed PA-E1 and PA-E3 PASS. A2 printed all steps through "done".

A2 table (text verbatim from t/t-07-a2.log and t/a2-result.json). The Table has columns id, d, zone, 160 px each, and `cut` means scrollWidth > clientWidth.

| Stored day (id) | Feature tab | Table cell | Table measures |
|---|---|---|---|
| 19797 (15) | `2024-03-15` | `2024-03-15` | 160/160, not cut |
| -1 (6) | `1969-12-31` | `1969-12-31` | 160/160, not cut |
| missing (16) | `No value recorded` | `No value recorded` | 160/160, not cut |
| 2147483647 (14) | `Day 2147483647, outside the years 1 to 9999 (counted from 1970-01-01)` | same text | scroll 424 vs 160, cut |
| -2147483648 (1) | `Day -2147483648, outside the years 1 to 9999 (counted from 1970-01-01)` | same text | scroll 429 vs 160, cut |
| -719163 (4) | not read | `Day -719163, outside the years 1 to 9999 (counted from 1970-01-01)` | scroll 401 vs 160, cut |
| -719162 (5) | not read | `0001-01-01` | 160/160, not cut |
| 2932896 (10) | not read | `9999-12-31` | 160/160, not cut |
| 2932897 (11) | not read | `Day 2932897, outside the years 1 to 9999 (counted from 1970-01-01)` | scroll 403 vs 160, cut |

- **The sentence in the Table, in plain words:** the cell's text holds the whole sentence, but the page draws it cut with an ellipsis. The computed style is white-space nowrap with text-overflow ellipsis. The cell is 160 px wide and the sentence needs 401 to 429 px.
  - The cell height is 24 px, the same as a date's row (date row height 24), so it does not wrap.
  - No cell has a title (null for all nine).
  - The Table offers no column widening. The header's resize is `none` and there are 0 resizer elements. I dragged the date header's right edge 150 px and double-clicked it. The width stayed 160 and the cell stayed cut (scroll 424 vs 160) both times.
  - Pictures: t/a2-table.png and t/a2-feature-2147483647.png, plus t/a2-feature-19797.png, t/a2-at-list.png, t/a2-refusal.png and t/a2-page-open.png.
- **Feature tab:** names are `["d","zone"]`, and each feature's line on fields not shown reads `Fields not shown in this view: bbox.`
- **Colour by:** `[P6 placeholder] Choose a column` and `zone`. `d` is not listed.
- **`@` list:**
  - The entry for `d` reads text `dDate32`, name `d`, type `Date32`.
  - The list is id UInt64, d Date32, zone Utf8, and bbox with its Struct type. There is no "more" line and no note.
- **Refusal for `d > 0`**, applied in the Layer tab's Filter field:
  - The code is `skp.filter_column_not_filterable`.
  - The first line is "refused: `d` cannot be filtered on — refused: `d` cannot be published as an attribute — type is Date32, which is not in the admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, float64). Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids".
  - The fields are column `d` and reason with the same sentence.
  - The driver's byte-equality check against today's reason: `containsTodaysReason` true.
  - The full text is in t/a2-result.json and t/t-07-a2.log.
- **Comparison with the first run's report** (8fcd5c480, report in state/consults/gates): the Feature tab values, the Table cell texts and scroll widths (424, 429, 401, 403), the 24 px row, the null titles, the cut ellipsis and the no-widening result are the same as in that report. So are Colour by (`zone` only), the `@` list with `d`, and the refusal's code, fields and reason. One difference: I did not diff the refusal byte for byte against that report. I compared the driver's `includes` check and the report's description. I found no other difference.

A1:
- **Command:** `PREFIX timeout 2700 node D:/wt-data/dates1-r3-1225/t/attributes-a1.mjs` from D:/wt/dates1-build-1224/frontends/shell, in a hold with appfree.sh. Exit code 0 (t/t-06-a1.log).
- **Summary lines verbatim:** `[PA-E1] PASS (13648ms): 2 oracle ids (242 at notch 0, 240 at notch 0) reached by click showed the oracle's values in declared order, a NULL zone as the marker, in 12 hovers`; `[PA-E3] PASS (124102ms): ...`; `[attributes] fixtures hash-identical before and after: attributes-multitype.parquet afbd4b909a22, attributes-multitype.oracle.json d1e6b048ceb9, filter-zoned.parquet 92ed800ccbcc`; `[attributes] 2 PASS, 0 FAIL: PA-E1=PASS PA-E3=PASS`.
- **Printed tab lists:** id 240 names `["zone","area","f32","i64","flag","d32","text"]` and values `["agricultural","8594.46553037803","0.1","565880220661738065","true","2021-04-22","row-…(text)"]`. `d32` stands between `flag` and `text`, and equals the oracle's `"d32": "2021-04-22"` for id 240. Id 242 shows `2022-02-05` and a missing zone as "No value recorded".
- **The line on fields not shown**, whole: `Fields not shown in this view: bbox.` It names `bbox` and not `d32`.
- **Diff of the copy against the branch's e2e/attributes.mjs of today, in full:**
  - line 38: the import becomes `file:///D:/wt/dates1-build-1224/frontends/shell/e2e/lib.mjs`
  - line 40: FIXTURES points to `D:\wt\dates1-build-1224\target\fixtures\manual-walkthrough\`
  - line 43: FIXTURE_FILTER is the full path `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\filter-zoned.parquet` (the worktree has no such file)
  - after line 184: one added line, a `console.log` of `[A1-print]` with the tab's names, values and unprojected. This is a third kind of change beyond the two the brief names. I took it as the print the brief asks for. The first run's driver is byte-identical (same sha256, 0 places changed), so I ran it.
- **Fixtures:**

| File | Size (bytes) | sha256 |
|---|---|---|
| date-column.parquet | 6911 | 8cfdbf456e1b8dcf5bf1bdf9a3d157a9c3240c6106cfad1b5a648da95c543b0e |
| attributes-multitype.parquet | 610134 | afbd4b909a22a416f88002dcbd81edf3117a642141954724eac4cc41c459a1d2 |
| attributes-multitype.oracle.json | 6096 | d1e6b048ceb9359113ef0341fc7b0f8953bdd5b678a4899fe83fda8d994b48a7 |

  - The oracle holds `d32` for each of its five ids (count 5).
  - The multitype parquet's sha256 equals main's own copy in C:/dev/spatial-ide/target/fixtures/manual-walkthrough.
  - The hashes were re-checked at the end and are unchanged.
- **Drivers:**

| Driver | Size (bytes) | sha256 |
|---|---|---|
| t/a2.mjs | 17928 | d426b14b2b264a2f726cf4788308acde13c806e6f3affeb31684f5d2b2e6bf0b |
| t/attributes-a1.mjs | 22045 | 443a53b3a63ee550699200b6553bdf05e1ba3d53408c01ca28dfdd4567aae734 |

  I changed no line of either, and both hashes are the same at the end.

Builds and generators:
- `npm run build`: rc 0, t/t-02-npm-build.log.
- `generate_the_date_column_fixture`: ok, 1 passed.
- `generate_the_attributes_multitype_fixture`: ok, rc 0. No feature flag was needed. Both write to the worktree's own target/fixtures (read from the code first).
- `cargo build --no-default-features --locked --manifest-path src-tauri/Cargo.toml`: rc 0, 4m 29s. The log reads "Compiling spatial-ide-shell v0.1.0 (D:\wt\dates1-build-1224\frontends\shell\src-tauri)", so the shell crate came from the right folder.

Surprises and limits:
- Surprise: after A1 the suite left its app and tauri dev tree running (it was still there at the check). It would have blocked A2's appfree.sh. I stopped it as mine before A2 (see processes).
- Not shown: the Table and Feature tab were read from page text. The pictures are named but I did not view them. No speed is claimed.
- The app.log copies are 0 bytes (t/a1-out, t/a1-out-after, t/a2-out), so no app stderr or app.log content was captured by the harness. The e2e/out folder held only app.log and tauri.e2e.conf.json.

Holds (all shared, `-Project SpatialIDE`; notes in t/m-01 to m-05-hold.txt):
- m-01 npm build, m-02 generators, m-03 cargo build, m-04 A1, m-05 A2.
- Each: floor passed before and after (both "above floor"), and the hold was released.
- appfree.sh: "app free after 8 s" before A1, "after 0 s" before A2.
- m-01 and m-02 first waited behind other turns (MACHINE_WAITING lines).

Opening checks (t/t-01-before.txt):
- HEAD a05e8d5b2f645ae444e5ab1414c9718d1ffe9e26 on cut/dates-shown-step-1, porcelain empty, floor ok.
- No spatial-ide-shell.exe, nothing LISTENING on 5180 or 9223.
- The app log folder held 2473 entries, newest session-1798193890.log.

Closing checks:
- HEAD unchanged, porcelain empty.
- Fixture hashes unchanged.
- Floor ok.
- Log folder holds 2477 entries, newest session-1798201065.log; I cannot tell which of the 4 new ones are mine.
- No shell exe and no process naming dates1-build-1224 or dates1-r3-1225.
- Nothing LISTENING on 5180 or 9223.

Processes stopped:
- After A1: tree root cmd.exe 12620 (`npx tauri dev --config ...e2e\out\tauri.e2e.conf.json`), which held node, vite, esbuild and spatial-ide-shell.exe 59468. 19 processes ended.
- After A2: root cmd.exe 39496, same command line, which held spatial-ide-shell.exe 81664. 19 ended.
- I stopped them with `taskkill //T //F //PID` on the root. No bash.exe or powershell.exe was touched.

Choices:
- Combined the two generators in one hold.
- Copied e2e/out twice for A1 (right after the run, then after the stop).
- Found the app's log folder as %LOCALAPPDATA%/dev.spatialide.shell/logs by the identifier in tauri.conf.json.
- Used the first run's driver unchanged, including its added print line, as noted in the A1 diff.

Departures from the brief: none. The added print line in the A1 copy is the third kind of change named above; I judged it part of the printing the brief asks for.

REPORT PATH: state/consults/gates/2026-12-25-dates-shown-step-1-run-r3-at-the-final-head-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed whole as it arrived, (10426 bytes, sha256 ef7a1780f888c529b63c4912fc42b2f5ea4a2045de223b80e51511787fb909d3). The report leaves one comparison open; the custodian made it by script: the saved result of the second part is equal, byte for byte, to that of the first run in the app at 8fcd5c480. It is for the advisor, who fences the last words of the piece from it (ADV-2026-12-25-16 item 2).
