*The evidence-reader's extraction, asked for ADV-2026-12-03-29 item 1 after PR 396's merge: the steps of the sitting's script (`state/drafts/sitting-script-2026-11-24.md`) that open a file, by block. Its dispatch is noted at 2026-12-06T08:40:37Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T08:42:50Z (date -u, the hold note), with the harness's two-space indent removed (11978 bytes, sha256 e1e9a81146d3279f559110969ed2ff5168d190de54ace0eb00e88c60c918b69b); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T08:40:31.183Z to 2026-12-06T08:41:46.279Z, the model claude-sonnet-5-5 only (10 records); tool_use items Grep 4, Read 8, SubagentHandback 1; the script lists 21 entries against the main checkout: 12 Read and Grep entries by the path of that one script, the one file its brief named, and the rest in its final message. No call refused. Its summary went to the advisor in a session message. It is an extraction, not a gate verdict.*

---

FILE-OPEN STEPS: 44 listed (i 5, ii 0, iii 16, iv 3, v 0, vi 20)

Status: complete. Source for every line number: C:/dev/spatial-ide/state/drafts/sitting-script-2026-11-24.md, cited as "line N". Rows are listed once per block that walks them, using the rows named in each block's section 3 "Rows" cell. Everything below is paraphrase unless marked verbatim.

Folder test: I grepped the whole file for a path folder of the form name=value, and there were no matches. So every "Folder name=value?" answer is No. I found none in the file as written.

Note on kinds: a row that has two kinds is listed once and counted under each kind.

BLOCK (i) Part AD (section 3 at line 69; Part text at lines 722 to 735)
- AD1, kind (a). File: `filter-zoned.parquet`. Folder name=value: No. Line 731. Opens it with Open GeoParquet…. The OneDrive folders it names are not given by path.
- AD2, kinds (a) and (b). File: a copy of `filter-zoned.parquet` in the second OneDrive folder. Folder name=value: No. Line 732. Opens the copy with Open GeoParquet…, then opens the saved project with Open project… (the picker, or `/open-project`). The project's data file is the online-only copy.
- AD3, kind (b). File: the same folder's project, with the copy of `filter-zoned.parquet`. Folder name=value: No. Line 733. Open project…, with Cancel clicked at once.
- AD4, kind (b). File: a File Explorer copy of AD1's project folder, holding `project.spatial`. Folder name=value: No. Line 734. Open project…, and then the copy is opened again.
- AD5, kinds (a) and (b). File: `filter-zoned.parquet`, and the project saved from it. Folder name=value: No. Line 735. Open `filter-zoned.parquet`, then Open project… in the second window, then Open GeoParquet… in the first window.

BLOCK (ii): none listed. Lines 133 to 199 have no Part (line 137 says "No walkthrough Part"). They point to rows of other Parts (G8, W8a, W11, AB11, AC10) and say N5 and N6 are read at the source. Those rows are listed under their own blocks, not here.

BLOCK (iii) (section 3 at line 203; rows walked at lines 209 to 215)
- Part A, A3, kind (a). File: `100k-happy-path.parquet`. Folder name=value: No. Line 748. No path is given in the Part. Line 223 says `100k-happy-path.parquet` (`:146`). A2 (line 747) opens only the file dialog and names no file, so I did not list it.
- Part L, L1, kind (a). File: `polygons-100k.parquet`. Folder name=value: No. Path given at line 224: "under `target/fixtures/slice-budgets/`". Line 811.
- Part L, L2, kind (a). File: "reopen the fixture" (`polygons-100k.parquet`). Folder name=value: No. Line 812.
- Part L, L5, kind (a). File: "reopen" (`polygons-100k.parquet`). Folder name=value: No. Line 815.
- Part G, G1, kind (a). File: `filter-zoned.parquet`. Folder name=value: No. Line 857.
- Part G, G7, kind (c). Opens a published bundle in a viewer. The script serves the bundle with `node scripts/serve-bundle.mjs "<G5's own destination>" 8732` and opens `http://127.0.0.1:8732/viewer/index.html`. The destination is one the human chose under `C:\dev\spatial-ide\target\` at G2. Folder name=value: No. Line 863.
- Part Y, Y1, kind (a). File: `filter-zoned.parquet`. Folder name=value: No. Line 920.
- Part AC, AC1, kind (a). File: `attributes-multitype.parquet`. Folder name=value: No. Line 939.
- Part AC, AC3, kind (a). File: `filter-zoned.parquet`. Folder name=value: No. Line 941.
- Part AC, AC5, kinds (c) and (d). Folder name=value: No. Line 943.
  - (c): serves the published bundle and opens it as G7 does. The destination is under `C:\dev\spatial-ide\target\`.
  - (d): "Colour `filter-zoned.parquet` by `zone` again as AC3 does". The words leave it open whether the file is opened again.
- Part AC, AC6, kind (a). File: `filter-zoned.parquet`. Folder name=value: No. Line 944.
- Part AC, AC7, kind (a). File: `100k-happy-path.parquet`. Folder name=value: No. Line 945.
- Part AC, AC8, kind (a). File: `slow-filter-scan.parquet`. Folder name=value: No. Line 946.
- Part AC, AC10, kind (d). The step reads, from "their committed error fixtures", `protocol/skp/tests/data/v0-error-projection_*.json`. It also reads source files. The words do not say whether the app opens anything. Folder name=value: No. Line 948.
- Part AC, AC11, kind (a). File: "a real parcel file with many columns", with no name or path. Folder name=value: No. Line 949.
- Part AC, AC12, kind (a). File: "the file you brought for AC12", with no name or path. Folder name=value: No. Line 950.
- Not listed in (iii): G2 to G6, G8 and G9, Y0 and Y2 to Y4, AC0, AC2, AC4 and AC9. They name no open. G6 reads the audit log in Notepad, which is not the app.
- The "W1, W2" in this block's count (line 220) are two status strings (lines 254 to 255), not Part W's W1 and W2 rows. Part W is walked in (vi).

BLOCK (iv) (section 3 at line 298; Part P, points, lines 957 to 990; Part T, lines 999 to 1026; rows P1, P2, T1, T2 and T4 per lines 301 and 302)
- Part P (points), P1, kind (a). File: `point-p1.parquet`. Folder name=value: No. Path given at line 970: `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\point-p1.parquet`. Line 980.
- Part P (points), P2, kind (a). File: `point-pile.parquet`, opened at P2(d). P2 also uses P-1, which is already open. Folder name=value: No. Path given at line 971: `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\point-pile.parquet`. Line 981.
- Part T, T1, kind (a). File: L-1, `line-l1.parquet`. Folder name=value: No. Path given at line 1009: `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\line-l1.parquet`. Line 1017.
- Not listed: T2 and T4 say "With L-1 open" and open nothing.

BLOCK (v): none listed. Lines 319 to 321 hold no steps. The block says another agent prepares the list.

BLOCK (vi) (section 3 at line 325; rows per lines 329 to 339)
- Part P (degrees), P1, kind (a). File: corpus file #8. Folder name=value: No. Path given at line 1050: `C:\dev\spatial-ide\target\fixtures\compat-corpus\gdal\ogr2ogr-epsg4326-default.parquet`. Line 1054.
- Part P (points), P5, kind (a). File: corpus file #5. Folder name=value: No. Path given at line 972: `C:\dev\spatial-ide\target\fixtures\compat-corpus\duckdb-spatial\duckdb-degreesrange-nokey.parquet`. Line 984.
- Part P (points), P6, kind (a). Files: corpus files #2 and #4. Folder name=value: No. Paths given at lines 973 and 974: `...\compat-corpus\geopandas\gp-nocrs-nokey.parquet` and `...\compat-corpus\duckdb-spatial\duckdb-lv95range-intkey.parquet`. Line 985.
- Part P (points), P7, kind (a). Files: the LineString-declared file and the Polygon-and-Point file, at P7(a) and (b). Folder name=value: No. Paths given at lines 975 and 976: `...\manual-walkthrough\declared-linestring.parquet` and `...\manual-walkthrough\declared-polygon-and-point.parquet`. Line 986. P7(c) and (d) read source files and the limitations file, not the app, so I did not list them.
- Part T, T3, kind (a). File: ML-1, `multilinestring-ml1.parquet`. Folder name=value: No. Path given at line 1010: `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\multilinestring-ml1.parquet`. Line 1019.
- Part T, T6, kind (a). Files, per T6(a) to (c): the GeometryCollection-declared file, the Polygon-and-LineString file and the LineString-declared file. Folder name=value: No. Paths given at lines 1011 to 1013, under `...\manual-walkthrough\` as `declared-geometrycollection.parquet`, `declared-polygon-and-linestring.parquet` and `declared-linestring.parquet`. Line 1022.
- Part W, W1, kind (a). File: `filter-zoned.parquet`. Folder name=value: No. No path is given. Line 1077.
- Part W, W8a, kind (a). Files: `100k-happy-path.parquet` (the export started) and `filter-zoned.parquet` (opened during the export). Folder name=value: No. No path is given. Line 1085.
- Part W, W9, kind (a). File: "Reopen the file", with no name in the row. Folder name=value: No. Line 1086.
- Part W, W10, kind (a). Files: `point-p1.parquet`, `line-l1.parquet` and `multipolygon-f1.parquet`. Folder name=value: No. No path is given in this row. Line 1087.
- Part W, W10a, kind (a). File: `point-p1.parquet`. Folder name=value: No. Line 1088.
- Part V, V1, kind (a). File: `100k-happy-path.parquet`. Folder name=value: No. No path is given. Line 1102.
- Part V, V6, kind (a). File: "Open the file again", the same file. Folder name=value: No. Line 1107.
- Part Z, Z1, kind (a). File: `filter-zoned.parquet`, and "Open the file again". Folder name=value: No. Line 1121.
- Part Z, Z3, kind (a). File: "open the file again". Folder name=value: No. Line 1123.
- Part Z, Z4, kind (a). File: "open the file again". Folder name=value: No. Line 1124.
- Part AA, AA1, kind (a). File: `filter-zoned.parquet`. Folder name=value: No. Line 1138.
- Part AA, AA4, kind (a). File: `filter-zoned.parquet`. Folder name=value: No. Line 1141.
- Part AB, AB1, kind (a). File: `filter-zoned.parquet`, opened by `/open` and the picker. Folder name=value: No. Line 1157.
- Part R, R1, kind (a). Files: `parcels-5gb.parquet` in step 1, and `100k-happy-path.parquet` in step 5. Folder name=value: No. Line 1188.
- Not listed in (vi): P3 and P4 (P-1 is already open), T5, W0, W2 to W8, W11, V2 to V5, Z0 and Z2, AA0 and AA2 to AA3, and AB0 and AB2 to AB11. Block (vi) line 367 says "open a file at the default style" for the Reset line. That is a how-to-reach note in the strings list, not a row, so I did not list it.

OUTSIDE THE SIX BLOCKS, not in the totals. Section 6 (heading at line 1200) holds Step 358 and Step 68. Line 1202 says Step 358 comes "after block (v) and before block (vi)". These are the only places that file is named in section 6.
- 358.2, kind (a). File: `slow-filter-scan.parquet`, opened with Open GeoParquet…. Folder name=value: No. Line 1222. The "Have ready" folder is given at line 1217 as "`target\fixtures\manual-walkthrough\`".
- 68a, kind (a). File: `slow-filter-scan.parquet`. Folder name=value: No. Line 1247. Step 68 is optional (lines 1237 and 1239).

COUNTS PER BLOCK (steps of each kind; a row with two kinds counts under both)
- (i): a 3 (AD1, AD2, AD5); b 4 (AD2, AD3, AD4, AD5); c 0; d 0. The block has 5 rows.
- (ii): a 0; b 0; c 0; d 0.
- (iii): a 13 (A3, L1, L2, L5, G1, Y1, AC1, AC3, AC6, AC7, AC8, AC11, AC12); b 0; c 2 (G7, AC5); d 2 (AC5, AC10). The block has 16 rows.
- (iv): a 3 (P1, P2, T1); b 0; c 0; d 0.
- (v): a 0; b 0; c 0; d 0.
- (vi): a 20; b 0; c 0; d 0.
- Section 6, outside the totals: a 2 (358.2, 68a).

PROMPT-LIKE TEXT IN THE FILE: none found that asks me to do anything.

COVERAGE (all in the one file)
- Read: lines 69 to 402 (blocks (i) to (vi) and tasks 2 and part of the lists after them).
- Read: lines 716 to 1261 (every section 5 Part, and section 6).
- Grepped: the whole file, for every `## ` heading and for a path folder of the form name=value.
- Not read: lines 1 to 68, lines 403 to 715 (tasks 2 to 5 and the rest of sections 1 to 4), and the file after line 1261. If the file runs past line 1261, I did not see that. I did not check whether lines 403 to 715 hold further open steps. Lines 403 to 715 are outside the blocks and section 5.
- Not covered: where the script names a Part's start and the app's behaviour, I did not trace source code. Each kind is as the script's own words read.

UNRESOLVED
- AC5, the first sentence of its row: whether "Colour `filter-zoned.parquet` by `zone` again as AC3 does" opens the file again. Listed under (d).
- AC10: whether reading the error fixtures in `protocol/skp/tests/data/` is done through the app. Listed under (d).
- W9, V6, Z1, Z3 and Z4 say "reopen" or "open the file again" and name no path. The file is taken from the nearest earlier open in the same Part.
- AC11 and AC12 name no file and no path. The human brings them.
- Whether Ctrl+R in Part L (lines 800 and 812) restarts the page and so is itself a reload that reads a file: not stated. I counted only the "reopen" and "open" actions.

REPORT PATH: state/consults/2026-12-06-sitting-script-steps-that-open-a-file-by-block-evidence-reader.md

No call was refused.
