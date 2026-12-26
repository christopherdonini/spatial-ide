EMPTY GEOMETRY, READING: shapes refused 11 of 11, by 5 encodings; cells no limitation item speaks of 7 (12 if zero-length bytes are not "cut short"); the retry words true in some cases; the rider touched two readings; readers that take a null geometry today 2 of 2 (one by a written guard, one by not looking); only a run can tell 7 points

Everything below about run time is a READING of the code at b74c972024811d3a067c217944cf2de37c9f5279. Nothing was run or changed. I decide nothing here.

REPORT PATH: state/consults/2026-12-24-an-empty-geometry-that-stops-a-request-of-the-map-a-reading-lead-data.md

## 1. What each decoder does today

The open fixes one of five encodings (`encoding_for_declared_types`, engine/src/geoarrow.rs). An empty or absent `geometry_types` gives multipolygon. Rows are decoded in `produce` (engine/src/stream.rs) by the builders of engine/src/wkb.rs. Every refusal is `EngineError::Wkb`, wire code `engine.wkb`, and it ends the stream. No cell reads anything.

Messages are quoted without the `wkb: ` prefix. "Type" means the builder's refusal by WKB type, "WKB geometry type <n> met; this open's encoding, ... reads ...", with the `[P6 placeholder]` mark.

| Shape | polygon (`PolygonBuilder`) | multipolygon (`MultiPolygonBuilder`) | point (`PointBuilder`) | linestring (`LineStringBuilder`) | multilinestring (`MultiLineStringBuilder`) |
|---|---|---|---|---|---|
| NULL | A | A | A | A | A |
| empty Point, NaN, both byte orders | type | type | B | type | type |
| empty LineString | type | type | type | C | C |
| empty Polygon, no ring | D * | E, part 0 * | type | type | type |
| polygon with empty rings | F * | F * | type | type | type |
| empty MultiPolygon | type | G * | type | type | type |
| MultiPolygon, one empty part among full ones | type | E, part n * | type | type | type |
| empty MultiPoint | type | type | type | type | type |
| empty MultiLineString | type | type | type | type | H * |
| empty GeometryCollection | type | type | type | type | type |
| zero bytes | I ? | I ? | I ? | I ? | I ? |

- A: `binary_value`, before any decoder: "row {row} has a null geometry"
- B: "a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)"
- C: "LineString has 0 positions; a line needs at least 2"
- D: "polygon with zero rings"
- E: "MultiPolygon part {part} has zero rings". An empty Polygon is therefore told as a MultiPolygon part.
- F: "ring 0 has 0 positions; a closed ring needs at least 4"
- G: "MultiPolygon with zero parts"
- H: "MultiLineString with zero parts"
- I: `Reader::new`: "empty geometry"

**Which cells a limitation item speaks of**
- **Main's item 31** names NULL (all five), every "type" cell, B, and C.
- **The 7 starred cells:** no item of main names their shape. Item 107 describes the loss of earlier rows, but names only item 31's rows and "A row whose stored geometry is cut short".
- **The 5 cells marked "?":** they are covered only if zero bytes counts as "cut short".
- **Release item 102** names 5 of the 7: empty Polygon and empty rings under both polygonal encodings, and empty MultiPolygon. Named by no item on either branch:
  - a MultiPolygon with one empty part among full ones;
  - an empty MultiLineString.

**A "row with no shape"** does not exist in the engine today. A NULL geometry is refused like the others. The geometry field is declared non-nullable (`geometry_field`), and every `build_*_array` passes no null buffer.

**The other readers of the same bytes**

| Reader | Meets |
|---|---|
| Covering checks (`judge_covering`, `covering_statistics`, `sanity_check`, engine/src/dataset.rs) | No refusal. They read box columns and footers, never the geometry. The engine computes no box for a user's file. |
| Level-of-detail tiers (engine/src/lod.rs) | Another decoder, the `wkb` crate: "feature {id}: empty geometry", or "expected a Polygon, found ...". `read_wkb_column` does not test for null. What an empty Polygon gives, only a run can tell. ADR-034 records no product caller for `build_tiers`. |
| Feature read by identity | None exists. No engine entry reads one feature. The Feature tab shows the row captured at the click. |
| The Table (`TableSource`, frontends/shell/src/table/tableSource.ts) | The same refusal. It asks with no area, up to `TABLE_MAX_ROWS`. |
| Export and publish (`run_inner`, kernel/src/publish/mod.rs, through `stream_for_publish`) | The same refusal for polygon opens. Other encodings are refused earlier, in `preflight_pinless_parts`. |

## 2. Can "pan or zoom to retry" succeed?

**The path, by symbol**
1. `produce` returns the error. Batches already sent arrive; the pending rows are lost.
2. `onTerminal` in frontends/shell/src/residency/candidateArmSession.ts puts the tile in `failedCoveringTerminals` and `tilesEndedShort`.
3. A plan clears the first set, not the second. `isTileWhole` therefore stays false, and the tile is asked for again at every plan that covers it.
4. `mintAndStart` (frontends/shell/src/streaming/tileViewportStreamManager.ts) sends the same tile box and the same filter. `build_sql` makes the same four comparisons, so the same row is read.
5. The tile grid's level is fixed when the manager is built. **Zooming in never makes the tile smaller.**

**The words**
- P1: "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
- P2: "The map couldn’t load data for this view. Pan or zoom to try again."
- P3: "The map couldn’t load data from this file. Reopen the file to try again."
- P4: "Filling has finished for this view — some areas were not loaded; pan or zoom to load them."
- Complete: "Showing all features in view. ${n} features loaded, including any outside the view."

**A tile's request**

| Stored box | Pan that keeps the tile | Pan away and back | Zoom in | Zoom out |
|---|---|---|---|---|
| Present and right | Reads the row again and stops again. The batches sent before the stop stay drawn. P1 returns. | Away: the sentence goes, and that view can truly read complete. Back: stops again, P1. | While the view touches the tile: stops again, P1. Only a view that leaves the tile is clean. | Stops again, P1. |
| Missing, or one value missing | No tile reads the row, so none stops. The line can say complete, and the row is not mentioned (item 90). | Same | Same | Same |
| NaN in a smallest value, or all four | As missing, on main. The release branch differs: in the platform run, areas read such rows and stopped. | Same | Same | Same |
| NaN in a largest value only | That comparison passes, so the row can be read, even for an area it does not meet. Then it stops again, P1. | Same | Same | Same |
| No usable covering in the file | Every area request is refused (`NoCoveringBbox`) and the tile is dropped. No move loads anything. The words are of P4's kind. | Same | Same | Same |

Over the render budget, the over-budget sentence is told and the failure is not.

**The first request, with no area** (`issueUntiledQuery`, up to 10,000 rows)
- **Nothing arrived, no frame:** P3. A pan or zoom asks for nothing. Reopening meets the row again whenever the file has at most 10,000 rows. For larger files the order is not promised.
- **Some rows arrived:** P1. A move then asks for tiles, not this request again. It succeeds if no tile asked for reads the row.
- **After a filter change, no row arrived, but a frame exists:** P2, with the same outcome as the line above.

**The sentence:** the retry words are true in some cases, namely when only the first request stopped and no tile asked for afterwards reads the row. They are never true for a tile whose area meets the row's stored box, unless the filter or the file changes.

Two filed records agree with this:
- The form for asking a failed tile again (governance/forms/frontends/A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md) says the failure sentence returns.
- The plan node `covering-rider-a-row-counted-as-unread-and-shown` holds a lead that says "the retry advice meets the same row again".

## 3. What handing it on would touch

**ADR-034's rider, whole:** "All eight as recommended, and decision 4's wording sighted as proposed. Rider on decision 3: a column with an empty geometry_types admits under the MultiPolygon encoding, but any row of a type the engine does not read is refused by name or counted as unread and shown, never silently dropped. Decision 1's promotion of Polygon rows is declared as an encoding in describe (decision 6's declared_types), never presented as the file's own type."

The human's acceptance, item 5: "a row of a type the engine does not read is refused by name, as today. Counting it as unread stays open for a later cut."

| Shape | Under the rider |
|---|---|
| Empty MultiPoint, empty GeometryCollection, and any "type" cell | Plainly a row of a type the engine does not read. |
| Empty Point, LineString, Polygon, MultiPolygon, MultiLineString, empty rings, one empty part, each under an encoding that reads its type | Two readings, below. |
| NULL, zero bytes | They have no type, so the letter of the rider names neither. |

- **Reading 1: a type it reads, with nothing in it.** The rider's letter does not cover the row. It would allow handing the row on. Whether that must be told is then not settled by the rider.
- **Reading 2: a row it does not read.** The filed practice takes it so:
  - item 31 calls an empty Point "such a row";
  - the points and lines forms place the empty Point and the short line under acceptance item 5, and block on sight a build that drops or skips them.

  It would allow only two things: refuse by name, or count as unread and show the count. Decision 4 adds: "Under (b), no row count or extent may imply that every row is drawn". Counting is the arm the human left open.

**Limitation sentences that would become untrue**
- **Item 31:**
  - "An empty Point (WKB's NaN coordinates) is such a row, and so is a line with fewer than two positions ...: each stops the stream by name and is never drawn." (the empty part only; a line of one position stays);
  - "Nothing is skipped and no row is counted as unread: the stream ends at that row.";
  - if NULL is included, the sentence that begins "A row whose geometry is null stops".
- **Item 107:** none for cut-short or wrong-type rows. Its first sentence, "Item 31 names rows that stop a stream.", would point at fewer rows.
- **Release item 102:** the title and nearly every sentence, for its three shapes. Its EWKB sentence and its last sentence stay true for other rows.

**The counts the app shows**

| Count | Row counted? | Does the sentence stay true? |
|---|---|---|
| Rows received ("Filtering — ${state.rows} rows so far") | Yes | Yes |
| Features loaded (`totalResidentFeatures`, which counts ids) | Yes | "loaded" yes; "drawn" is not said |
| "Showing all features in view." | In n | Reading 1: arguable, since the row lies in no view. Reading 2: decision 4 forbids the implication. |
| Over budget, "Showing ${n} features ..." | In n | No for that row: it is counted as shown and nothing is drawn |
| A no-shape or placed-nowhere count | None exists on main | - |
| Rows with no box | No count on main | See pieces P-A and P-B |
| Table, "Showing all ${n} features." | Yes | Yes, and the Table would load where it now fails |
| `describe` row count (`verified_rows`) | Already counted | Unchanged |
| Bundle's Rows, and the viewer's drawn and outside counts | Yes; the viewer would count it as outside the view | Doubtful: it is outside every view |

The brief's "All N features in this view are shown" is not in the source. The "Complete" sentence above is.

**The wire**
- **Null:** no batch can carry one today, because the field is non-nullable and `TaggedBatch::assemble` builds against that schema. The builders, `geometry_field`, the envelope and their tests would be touched.
- **Empty list:** the storage type of four encodings can hold one. A point has no empty form, only null or NaN.
- **Shell, `decodeBatch`** (serves the map and the Table): takes a null in all five encodings. The id and attributes are kept, with no part and no vertex. `extentOfBatch`, `buildLayers` and `highlightLayers` walk parts and accept none.
  - An empty list in place of a null gives polygon and linestring one empty part, handed to deck.gl.
  - A NaN point would become a position. A batch of only such points gives an extent that is not null and has no finite edge.
- **Bundle viewer, `partition.ts`:** walks offsets and never looks at validity. A null with repeated offsets reads as no rings, with an infinite box that meets no view.
- **`verify-bundle`:** does not walk geometry values.
- **Protocol literal:** the batch's nullability is no field of SKP-V0, so handing on alone changes none by reading. Any new field, such as a count on `describe`, does. A count on the stream's end needs a carrier; P-A builds one.

**The app's functions, if handed on as a null**

| Function | With such a row |
|---|---|
| Selection | Cannot be picked on the map: it has no datum. A member needs bounds (`SelectionMember`), which this row lacks. The Table's grid holds no selecting click. `highlightLayers` would list such an id as drawn if it were ever selected. |
| Feature tab | Filled from a pick, so never for this row. |
| Filter | Works on attributes as today. A geometry reference is not admitted. |
| Colour by | `rowGroups` gives the row a group; nothing is drawn. |
| Map's first look | A file with only such rows would complete with no frame, so tiles are never planned. |
| Export and publish (polygon only) | Would succeed instead of failing. The manifest's bounds skip the row and its Rows count includes it. Item 90's box rules decide whether Current view carries it. |

**Pieces in work that meet the same places**
- **P-A** (`covering-rider-a-row-counted-as-unread-and-shown`): built, merges only with P-B. For rows whose stored box is missing or broken it counts a decoder's refusal and goes on. Every other stream still stops by name (its claim C8). Its guards leave out, uncounted, a NULL, any geometry under 21 bytes, and the two usual empty Points.
  - Left out uncounted: empty Polygon, LineString, MultiPolygon and MultiLineString; one or two empty rings; a single empty part.
  - Counted: three or more empty rings; an empty part among full ones.
- **P-B** (`covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown`): shows "1 row could not be read and is not drawn." and its plural. With only guarded rows the count is zero, and today's complete sentence can stand. Its F8 says a first look with an unreadable row still fails.
- **P-C** (`covering-value-fault-rows-left-out-of-a-query-with-an-area`): the tiles' clause. Its older form declares that a geometry of 21 bytes or more made only of empty parts, with a broken box, stops an area query.
- **Also:**
  - `status-line-pan-or-zoom-to-load-them-untrue-for-a-file-with-no-usable-covering`
  - `over-budget-sentence-stays-up-through-a-fill`
  - `limit-file-bad-geometry-bytes-in-the-last-row-of-100000`
  - `covering-value-export-rows-judged-by-decoded-geometry-bounds-read`

## 4. How often, and what is lost

**No filed record I found names a real writer's file holding such a row.**
- governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md says "Not established" of what GDAL, GeoPandas, DuckDB or the format's own text gives an empty geometry's covering. It also says no test under `engine/tests` writes an empty geometry with a covering.
- state/consults/2026-12-18-platform-run-unusual-geoparquet-files.md (a lead) used files made on purpose, 50 empty rows among 1,000. With no area, 0 of 950 ordinary rows arrived for each of three shapes. With an area and a NULL box, all 950 arrived and nothing was said of the other 50.
- state/consults/2026-12-18-platform-run-export-read-back.md says no source had null geometries.

**What the user loses today**

| Where | Lost | Does the app say so? |
|---|---|---|
| A tile | The row, sound rows collected since the last batch, and every row after it, unless a neighbour tile or the first look brought them | Yes, that part failed (P1). Not which rows, nor why. Over budget: no. |
| First look, small file | Possibly the whole map | Yes (P3), with advice that cannot help |
| The Table | A complete list | Yes: "The table could not be loaded.", with the refusal |
| Export, Whole dataset | The export | It ends in the refusal. I did not follow its text to the screen. |
| Box missing | Only the empty row | No (item 90) |

The one way out inside the app, by reading, is a filter on another column that leaves the row out.

## 5. What remains open

**The human's**
1. Is an empty geometry of a type the encoding reads "a row of a type the engine does not read"?
2. If it is, may it be counted as unread now, the arm acceptance item 5 left open?
3. If it is handed on, must a sentence tell the user, and in what words?
4. Do the human's sentences in item 31 change?

**The advisor's**
1. Is NULL in the same piece as the empty shapes?
2. Are zero bytes damaged or empty?
3. Is one empty part among full ones dropped from its feature, or is the whole row handed on with no shape?
4. Do empty MultiPoint and GeometryCollection stay refused by type?
5. Null or empty list on the wire, given that a point has no empty form?
6. Does a bundle carry such a row, and does its Rows count include it?
7. Does this wait for P-A and P-B, whose guards leave most empty shapes uncounted?
8. Is the untrue retry advice (P1, and P3's reopening) a piece of its own?
9. Do the 7 unnamed cells need an item on main now, and the 2 on the release branch?

**A run's: only a run can tell (7 points)**
1. Whether a repeated ask of one tile delivers the same rows before the stop (run: one tile asked repeatedly, ids compared).
2. Whether the first look reads the first 10,000 rows in file order, which P-B holds as a hypothesis (run: a file above 10,000 rows with one empty row late).
3. Whether zero bytes reach the engine's decoder, or DuckDB refuses first (run: a file with one such row).
4. Whether building a record batch refuses a null in the non-nullable field (run: an engine unit test).
5. Whether the bundle viewer reads a null row as no rings (run: a hand-made partition).
6. What deck.gl does with an empty polygon or path (run: the canvas with one such datum).
7. What the tier builder does with a NULL and with an empty Polygon (run: a tier build over such a file).

## Files read, under D:/wt/read-main-b74c9720 (whole or in the parts needed)

- **engine/src:** wkb.rs, stream.rs, geoarrow.rs, envelope.rs, lod.rs; dataset.rs by search
- **kernel:** src/skp.rs, src/publish/mod.rs and examples/verify-bundle.rs, by search
- **frontends/shell/src:** canvas (decodeBatch, extent, offsetFrame, buildLayers, highlightLayers, tileResidentSet, tileIngest, tileGrid, matchGroups, WorkingCanvas), residency (residencyStatus, candidateArmSession), streaming/tileViewportStreamManager, table (tableSource, TableTab, TableGrid), feature/FeatureTab, workspace/selection, App.tsx; several by search
- **renderer/bundle-viewer/src:** partition.ts; render.ts, main.ts and manifest.ts by search
- **Documents:** ADR-034 (decisions, riders, acceptance), protocol/skp/SKP-V0.md by search, KNOWN-LIMITATIONS.md items 9, 31, 90, 107 and others by search, the owner's indexes in engine/README.md and kernel/README.md
- **governance:** PLAN.yaml nodes; the P-A and P-B forms in part; the covering-value, points, lines and failed-tile forms by search
- **state:** the three rulings, the platform run, further consults by search
- Outside main: D:/wt-data/emptygeom-1224/a/release-v02-item-102.md

**Not read:**
- the release branch's code, and the branch of P-A;
- the sources of DuckDB, the arrow crate, Arrow JS and deck.gl;
- the shell's Rust side of the export;
- whole test suites;
- MANUAL-WALKTHROUGH.md.

**Departures from the brief**
- Four reads passed 250 lines: residencyStatus.ts, decodeBatch.ts, the platform run, and a stretch of candidateArmSession.ts. Some one-line plan summaries were also long.
- One plan read returned the neighbouring node on the failed tile as well.
- Searches of `state/consults`, and the points and lines forms, go beyond the named inputs. All are inside main.
- Main's item 77 is about Problems and has no bearing here. The release branch's item 77 matches main's item 90, which I used.
- One brace pattern and two paths I guessed did not exist and gave plain tool errors. I searched again with the right ones.
- I kept no clock, so I cannot confirm the 60-minute limit.

No call was refused.

---

**Filed by the custodian, whole, as it arrived (20681 bytes, sha256 6504f4b8a66d438679e663e506f97ffb5e6fb01b34564049ef146955b66c9214). A reading by lead-data on ADV-2026-12-24-11 part B: nothing was run, and it decides nothing.**
