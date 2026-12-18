DRAFT 102-103: items 2 drafted; clauses signed 33; not settled 10; item 31 sentences true 17, untrue 1, cannot say 0

(Counts: item 102 has 25 clauses and item 103 has 8, all signed by code at the head. Not settled: 8 for item 102 and 2 for item 103. Item 31 has 18 sentences: the head line's 2 and the paragraph's 16.)

Piece checkout read: cut/docs-only-piece-after-the-sitting-on-release-v0-2 @ a6f8a7adbe85b07281ec5cf146ae7c13322f8533 (D:/wt/docsonly). I confirmed the head from the branch ref in the main checkout's git folder. I could not run git, so I did not check the worktree for uncommitted changes. Records were read at D:/wt/read-main-745fdc51 (main @ 745fdc5124bc5735351216b7834af383cca64015). This is a read-only draft for the advisor, not a gate verdict.

---

## 1. Item 102

````text
102. **A row whose geometry is an empty Polygon, a polygon whose rings are empty, or an empty MultiPolygon stops each of the map's requests that reads it, and rows that request read before it can be lost with it.**
    In a file read as polygons or under the MultiPolygon encoding (item 31), such a row does not stop the file from opening, since the open reads no geometry. Any request of the map that reads it stops at that row with the code `engine.wkb` and reads no row after it. The engine sends a request's rows in parts whose ends depend on the rows' size: the rows of parts already sent arrive, and the rows read since the last part was sent, up to the refused row, are not sent. If the request meets such a row before it has sent a part, none of its rows arrives. The map's first request after an open with no filter asks for up to 10,000 rows from anywhere in the file, whatever their stored bounding boxes, so in a file of at most 10,000 rows it always meets such a row, and opening the file again meets it again. If none of that request's rows arrived, the map draws nothing, a pan or a zoom loads nothing, and the status bar can say *"The map couldn’t load data from this file. Reopen the file to try again."* If some arrived, the map draws them, the status bar can say *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."*, and a pan or a zoom asks for the tiles of the view. A request for a tile reads the rows whose stored bounding box meets the tile, so it stops at such a row whose stored box meets the tile; a row whose stored box is missing, or has one of its four values missing, is read by no tile's request and stops none, and item 77 says what a stored value that is not a number does. A tile's request that reads no such row is not stopped. Once the requests for the tiles of a view have all ended, if one of them stopped, the status bar can say the same sentence on part of the view failing to load. The code `engine.wkb` and the refusal's text are written to the app's session log; they do not show on the map, in the strip above it or in the Console, where the entry for each of these requests reads `ok`. A filter that leaves out every such row keeps it from stopping the map's requests, since a row a filter leaves out is not read. A file written again without such rows is not refused this way.
````

| # | Clause | True / cannot say | File and symbol at a6f8a7ad |
|---|---|---|---|
| 1 | In the polygon or MultiPolygon encoding, an empty Polygon, a polygon whose rings are empty and an empty MultiPolygon are each refused with `engine.wkb` | true | engine/src/wkb.rs: `PolygonBuilder::push_wkb` refuses zero rings, `read_ring` refuses fewer than 4 positions (so an empty ring), and the type check refuses type 6 (an empty MultiPolygon in a Polygon-only file). `MultiPolygonBuilder::push_wkb` refuses zero parts, `push_part` refuses a part with zero rings (an empty Polygon row), and `read_ring` again. All of these are `EngineError::Wkb`. kernel/src/skp.rs `error_of` maps that to `("wkb", …)`, with `code: format!("engine.{name}")` |
| 2 | Such a row does not stop the file from opening; the open reads no geometry | true | engine/src/dataset.rs `Dataset::open` reads the footer keys, then `GeoMeta::parse` and `encoding_for_declared_types`. No product code outside `produce` (engine/src/stream.rs, through `GeometryBuilder::push_wkb`) calls a decoder's `push_wkb`. The other calls are in `#[cfg(test)]` modules (envelope.rs, geoarrow.rs, stream.rs), and a search outside engine/ finds no code caller |
| 3 | The request stops at that row and reads no row after it | true | stream.rs `produce`: `pending.builder.push_wkb(wkb)?` returns. The producer thread sends `tx.send(Err(e))`. `BatchStream::next_into` sets `finished` |
| 4 | Rows are sent in parts whose ends depend on size | true | `stream_with_cancel` and `stream_projected_with_cancel` both plan with `BatchSizePolicy::default()`, which is `BatchCutPolicy::SizeOnly`. The time-budgeted policy is reached only by `*_experimental` entry points ("No product path calls this"). The cuts come from `cut_reason` and `target_for` |
| 5 | Rows of parts already sent arrive | true | `flush` calls `tx.send(Ok(Item…))` before any `Err` on the same ordered channel, and `next_into` hands them out in order |
| 6 | Rows read since the last part, up to the refused row, are not sent | true | `produce`: the `?` at `push_wkb` returns with `pending` unflushed |
| 7 | If met before any part is sent, no row arrives | true | as clauses 5 and 6 |
| 8 | The first request after an open with no filter asks for up to 10,000 rows from anywhere, whatever their stored boxes | true | frontends/shell/src/App.tsx `[admitted]` effect calls `session.reissueUnrestricted(null, activeFilterRef.current)`. residency/candidateArmSession.ts `issueUntiledQuery` calls `viewportQuery(dataset, bbox=null, …, UNTILED_FIRST_LOOK_ROW_LIMIT, …)`. stream.rs `build_sql`'s no-bbox branch adds no covering comparison and adds `LIMIT` |
| 9 | In a file of at most 10,000 rows it always meets such a row | true | As clause 8: with no area and a limit no smaller than the row count, the query returns every row, and `produce` reads each one until a refusal |
| 10 | Opening again meets it again | true | A new open goes through the same `[admitted]` effect and the same `issueUntiledQuery` (clause 8) |
| 11 | If none arrived, the map draws nothing | true | Batches reach the canvas only through `ingestAndMaybeEstablishFrame` (`canvas.pushTileBatch`), and that runs only from `onBatch` |
| 12 | A pan or a zoom loads nothing | true | `establishFrameFromExtent` does nothing when the extent is null. `TileViewportStreamManager.onCameraChange` returns `{ kind: "no-frame" }`, and `handleViewportChange` returns |
| 13 | The status bar can say the no-frame sentence | true | The untiled `onTerminal`, when it is not `Completed` and nothing has been planned, emits `candidate-first-look-failed` with `frame: false`. residency/residencyStatus.ts `residencyStatusText` returns `FIRST_LOOK_FAILED_NO_FRAME_TEXT`, which App.tsx renders in the `"status.residency"` slot |
| 14 | If some arrived, the map draws them | true | `onBatch` calls `ingestAndMaybeEstablishFrame` |
| 15 | The status bar can say the partial-failure sentence | true | The untiled `onTerminal` branch `manager.gridFrame !== null && untiledRowsSeen > 0` emits `candidate-within-budget` with `settled: "partial-failure"`, which gives `SETTLED_PARTIAL_FAILURE_TEXT` |
| 16 | A pan or a zoom then asks for the tiles of the view | true | `handleViewportChange` calls `manager.onCameraChange` (a frame exists), which goes on to `mintAndStart` |
| 17 | A tile's request reads rows whose stored box meets the tile, so it stops at such a row whose box meets it | true | streaming/tileViewportStreamManager.ts `mintAndStart` calls `viewportQuery(dataset, wireBbox, null, null, filter, …)`, with no limit. `build_sql`'s bbox arm adds the four covering comparisons |
| 18 | A row whose stored box is missing, or has one of its four values missing, is read by no tile's request and stops none | true | the same four comparisons in `build_sql`: a comparison with NULL is never true. Item 77 and item 31's null-geometry sentence say the same |
| 19 | A tile's request that reads no such row is not stopped | true | `produce` (the refusal comes only from `push_wkb` on a row the query returned) |
| 20 | When all tile requests have ended and one stopped, the status bar can say the partial-failure sentence | true | candidateArmSession.ts: the manager's `onTerminal` calls `failedCoveringTerminals.set(...)` for any terminal that is not `Completed`, then `emitResidencyStatus()` once `trackedTileCount === 0`. `settledState` gives `settled-partial-failure`, which within budget gives `SETTLED_PARTIAL_FAILURE_TEXT`. Over budget the text differs, hence "can say" |
| 21 | The code and the text are written to the session log | true | kernel/src/skp.rs `terminal_detail_of` builds `"<code>: <display>"`. candidateArmSession.ts `logSessionEvent("candidate-untiled-terminal", …terminal.detail)` and `logSessionEvent("candidate-tile-terminal", …)` |
| 22 | Not on the map or in the strip above it | true | App.tsx `reportViewportOutcome` gets the mint's promise, which resolves (`{kind:"issued"}`). `setViewportRefusal(formatRefusal…)` runs only on a `SkpCallError`. A stream failure calls `setCanvasRefusal` only in the baseline arm's `onFailureTerminal`. residency/residencyArm.ts `DEFAULT_RESIDENCY_ARM = "candidate"`, and the switch is dev-gated |
| 23 | Not in the Console, where each request's entry reads `ok` | true | skp/client.ts `viewportQuery` → `call`, where `resolveOk` runs once the ticket returns. `consoleRecorder.record` is called only in `call` (console/soleCaptureSite.test.ts). streaming/adapterWs.ts hands a terminal only to the sink, and the only `recordNamed` call under streaming/ is in dataPlaneClient.ts, for the attach |
| 24 | A filter that leaves out every such row keeps it from stopping the requests | true | `build_sql` puts `filter_clause` in `WHERE`. `issueUntiledQuery(…, filter)` and `mintAndStart(…, filter)` carry the filter. `produce` decodes only rows the query returns |
| 25 | A file written again without such rows is not refused this way | true | the refusals in clause 1 are per row |

Not settled (not written):
- When the file has more than 10,000 rows: whether the first request reaches such a row, and which rows it reads. The map's plan is `RowOrdering::Unordered`, so the order is DuckDB's. Settling it would need a reading of DuckDB's scan order, or a run.
- Whether a pan or a zoom asks again for a tile whose request stopped, and so whether "pan or zoom to retry" can help. Settling it would need the re-plan of a resident but incomplete tile traced through `onCameraChange` and tileResidentSet.ts.
- Which status sentence stands after the first fit's own plan. A debounced camera change can plan tiles after the first request ends, so this is timing. It would need a run.
- Over the render budget, the status bar's wording for a stopped tile. Clause 20 says "can say" for this reason. Writing it would need the over-budget path traced with a failure (`emitResidencyStatus` gives `settled: "partial"`).
- What a stored value that is not a number does. The head's code does not settle it, because it is DuckDB's comparison. Item 77 already says what is known, and the item points there.
- The scan-liveness line and the Cancel control after such a stop. These were not traced (`syncScanLiveness`).
- Other loads that read geometry: the table, Colour by, export and publish, and `publish-bundle`. Not traced.
- Whether a user can write a filter that singles out such rows. This depends on the file's columns and on the filter grammar, which I did not read.

## 2. Item 103

````text
103. **A file whose `geo` metadata holds a bare `NaN` or `Infinity` is refused when it is opened.**
    A GeoParquet file's `geo` metadata is read as JSON when the file is opened, and the parser the open uses reads no `NaN`, `Infinity` or `-Infinity`. A file whose `geo` metadata holds one of them written bare, for example as a value in the geometry column's `bbox` member, is refused at open with the code `engine.geo_metadata`, whose message says that `geo` is not JSON. The Layers region shows the refusal, and the Console lists the open as refused. A file written with `null` in those places of the `bbox` member instead is not refused for them: the open reads a `bbox` member that does not hold four or six numbers as if the member were absent. A file written again with numbers there, or with no `bbox` member, is not refused for it either.
````

| # | Clause | True / cannot say | File and symbol at a6f8a7ad |
|---|---|---|---|
| 1 | `geo` is read as JSON at open | true | engine/src/dataset.rs `Dataset::open` → `geo_from_kv` → engine/src/geoparquet.rs `GeoMeta::parse` → `serde_json::from_str` |
| 2 | The parser reads no `NaN`, `Infinity` or `-Infinity` | true | Cargo.lock pins serde_json 1.0.151. In its src/de.rs (under <profile>\.cargo\registry), `Deserializer::deserialize_any` sends any byte other than `n t f - 0-9 " [ {` to `ErrorCode::ExpectedSomeValue`, and `parse_integer` gives `InvalidNumber` for a non-digit after `-` |
| 3 | Refused at open with `engine.geo_metadata` | true | `GeoMeta::parse` `map_err(… EngineError::GeoMetadata(…))`. kernel/src/skp.rs's open path `return Err(error_of(&e))`, and `error_of` gives `"geo_metadata"` |
| 4 | The message says `geo` is not JSON | true | geoparquet.rs: the detail is "`geo` is not JSON: {e}". engine/src/error.rs Display: `geo metadata: {d}`. The rest is serde_json's text |
| 5 | The Layers region shows the refusal | true | admission/AdmissionPanel.tsx `runAdmitPath` → `RefusalBlock` (code and message), in App.tsx's `"region.layers"` slot |
| 6 | The Console lists the open as refused | true | skp/client.ts `openDataset` → `call` → `entry.resolveRefused(e)` |
| 7 | `null` in the `bbox` member's places is not refused for them; the member is read as absent | true | geoparquet.rs `parse_bbox_member`: `as_f64` drops the nulls, the counts no longer match `(4,4)` or `(6,6)`, and it returns `None` |
| 8 | Written again with numbers there, or with no `bbox` member, it is not refused for it | true | `parse_bbox_member` `(4,4)`/`(6,6)`; `col.get("bbox")` gives `None` when the member is absent |

Not settled (not written):
- Which writers write such bare values. That is not a fact of the head's code.
- Whether the plan's lead on "two metadata keys that are not valid JSON" is this case. The lead names no file I could read against the code.

## 3. Item 31 (the human's wording): each sentence at a6f8a7ad

Cases: (Z) a Z row in a file that declares `["Polygon"]`, in ISO form (type 1003) and in EWKB form (the Z flag); (B) the rows before a refused row. Where a verdict reads "does not speak of either case", the rest of that sentence was not re-verified at the head.

| Sentence | Verdict | File and symbol |
|---|---|---|
| H1 "This build reads Polygon, MultiPolygon, Point, LineString and MultiLineString." | true | geoarrow.rs `encoding_for_declared_types`. It names the 2D types, and a Z row is not one of them |
| H2 "Any other declared geometry type is refused when the file is opened, and a row of a type the open's encoding does not read stops the stream by name." | true | (Z) `PolygonBuilder::push_wkb` refuses both forms with a named `EngineError::Wkb`, and the file opens (`encoding_for_declared_types(["Polygon"])` gives `Polygon`). (B) it says nothing of rows before the refused row |
| P1 (a type outside the set is refused at open) | true (does not speak of either case) | `encoding_for_declared_types` |
| P2 (covers MultiPoint, GeometryCollection, a Z or M name) | true | it is about declared names. A file that declares `Polygon` and holds Z rows opens, and the sentence does not say otherwise |
| P3 (the refusal lists declared and readable types) | true (does not speak of either case) | geoarrow.rs `encoding_for_declared_types`, `readable_set_phrase` |
| P4 (mixed kinds refused at open) | true (does not speak of either case) | `mixed_kinds_detail` (not read) |
| P5 "A file that declares only `Polygon` is read as polygons." | true | `encoding_for_declared_types` gives `GeometryEncoding::Polygon`. The Z rows are then refused by the stream |
| P6 to P9 (Point, LineString, MultiLineString, MultiPolygon/empty/absent) | true (does not speak of either case) | `encoding_for_declared_types` |
| P10 "A row whose type that encoding does not read, such as …, stops the stream at that row with an `engine.wkb` refusal naming the type met." | **untrue, for the EWKB form of a Z row** | (Z, ISO) true: the message names "WKB geometry type 1003 met". (Z, EWKB) `PolygonBuilder::push_wkb`'s first check gives "EWKB flags (SRID/Z/M) present; a geometry-embedded CRS or a third dimension is refused rather than dropped", which names the flags and no type. (B) "stops the stream at that row" is true (`produce`). This verdict rests on reading a Z row as "a row whose type that encoding does not read", which is how ADV-2026-12-18-31 item 5 reads it. If that reading is not taken, the sentence does not speak of EWKB Z rows and holds |
| P11 (an empty Point and a short line each stop the stream by name and are never drawn) | true | wkb.rs `PointBuilder`, `read_linestring_body`. (B) it says nothing of rows before |
| P12 "Nothing is skipped and no row is counted as unread: the stream ends at that row." | true | (Z) `produce`. (B) the stream does end at that row, and `StreamStats` counts produced rows only. It says nothing of the rows gathered toward the unsent part, which are not delivered (`produce`, the unflushed `pending`) |
| P13 (a null geometry stops any stream that reads it) | true (does not speak of either case) | stream.rs `binary_value` |
| P14 (an area stream reads rows whose `covering.bbox` meets the area; a null box is not read) | true | (Z) a tile request reads a Z row whose box meets the tile and stops (`build_sql`'s bbox arm) |
| P15 (the row number counts from the chunk) | true (does not speak of either case) | stream.rs `produce`: `binary_value(&geoms, row)`, where `row` is the chunk's own index. A Z refusal carries no row number |
| P16 (replaces item 9's polygon-only half) | true (does not speak of either case) | history, not re-verified |

Counted: 17 true (H1, H2, P1 to P9, P11 to P16) and 1 untrue (P10). By ADV-2026-12-18-31 item 6, the untrue sentence goes to the advisor, who brings it to the human. I propose no words.

## 4. (Covered above: the item 31 reading.)

## 5. Where the run's report and the code differ (leads)

- The report's generalisation (and the human's message) is that one empty geometry stops a whole query "with no rows delivered". At the head, rows in parts already sent are delivered (`flush` sends them before the `Err` in `produce`). The run's 0 rows fits this: its refused row, id 10, came before the first size-cut part (`FIRST_TARGET_BATCH_BYTES`) was sent.
- The run drained through `Dataset::stream`. The product calls `stream_with_cancel` or `stream_projected_with_cancel`, both of which use `BatchSizePolicy::default()`. I did not read `Dataset::stream`'s plan.
- The run read main at efa079a6. Its wkb.rs line cites (99, 129, 202) sit on the conditions; at a6f8a7ad the `Err` lines are 100, 130 to 132 and 203 to 205. The behaviour is the same.
- The report's area results on NaN-valued covering boxes rest on DuckDB's comparison of NaN, which the head's code does not settle (item 77).
- The report says item 31 "does not name the EWKB-flag refusal". At the head, that refusal's message names no type (P10 above).
- The report's `describe` row count (1000 where 0 were delivered) was not checked by me.

## 6. Open, for the advisor

- P10 of item 31 is untrue for an EWKB Z row, on the reading above (section 3).
- The loss of rows gathered toward the unsent part holds for every refused row that item 31 names (an empty Point, a short line, a type mismatch, a null geometry, a Z row), not only for item 102's three kinds. Item 31 is the human's wording, and it is silent on this (P12). Item 102 as drafted covers only the three empty polygon kinds.
- The app's string W1 ("Reopen the file to try again", `FIRST_LOOK_FAILED_NO_FRAME_TEXT`) does not help for a file of at most 10,000 rows that holds such a row, because the reopen meets the row again (clause 10). The string is the human's, under P6. This is reported only; I give no words.
- "pan or zoom to retry" (`SETTLED_PARTIAL_FAILURE_TEXT`): whether the retry can succeed was not traced.
- Item 90, named in the brief, does not exist on the branch. Main's item 90 is the branch's item 77, with the same head line, which item 102 cites.
- Whether the plan's JSON-keys lead is item 103's case.
- By ADV-2026-12-18-31 item 9, items 102 and 103 are read against main before main's file takes them.
- Two figures appear in the items: 10,000 (`UNTILED_FIRST_LOOK_ROW_LIMIT`) and 77 (an item number). The two app sentences were copied from the Read output of residencyStatus.ts lines 452 and 430. Line 452 holds a typographic apostrophe (U+2019) in "couldn’t". Both should be checked byte for byte by script before entry.

---

## Files read

Piece checkout D:/wt/docsonly at a6f8a7ad:
- KNOWN-LIMITATIONS.md: items 31 and 32 (lines 420 to 431), item 77 (595 to 598), items 97 to 101 and the file's end (628 to 647), and the head lines of items 59 to 101 (grep).
- engine/src/wkb.rs, lines 1 to 300 and a grep.
- engine/src/stream.rs: 380 to 459, 780 to 824, 919 to 1151 (grep with context), 1280 to 1389, 1424 to 2144, and greps.
- engine/src/geoparquet.rs: 355 to 486 and a grep.
- engine/src/dataset.rs: 320 to 379 and 1055 to 1089.
- engine/src/error.rs and engine/src/geoarrow.rs: `encoding_for_declared_types` (grep).
- Greps of the engine's tests and of the whole tree for `push_wkb`.
- kernel/src/skp.rs: 1195 to 1216, 2100 to 2297 (in parts), and greps.
- kernel/src/lib.rs: 265 to 289.
- Shell: residency/candidateArmSession.ts (990 to 1069, 1120 to 1588, and greps); residency/residencyStatus.ts (330 to 507); residency/residencyArm.ts (whole); streaming/tileViewportStreamManager.ts (1060 to 1118 and greps); streaming/dataPlaneClient.ts (whole); streaming/wire.ts (90 to 181, in part); skp/client.ts (50 to 130); App.tsx (640 to 670, 1597 to 1635, 1860 to 1899, and greps); admission/RefusalBlock.tsx (whole); admission/AdmissionPanel.tsx (grep).
- Cargo.lock and engine/Cargo.toml (grep for serde_json).

Outside the checkout:
- <profile>\.cargo\registry\src\…\serde_json-1.0.151\src\de.rs: 462 to 513, 930 to 969, 1390 to 1459. This is the pinned dependency behind item 103's clause 2.
- C:/dev/spatial-ide/.git/worktrees/docsonly/HEAD and the branch's ref file, to confirm the head. These are git metadata only; no code or document under C:/dev/spatial-ide was read.

Records checkout D:/wt/read-main-745fdc51:
- ADV-2026-12-18-31, ADV-2026-12-18-32, the human's message of 2026-12-18 (four platform runs), my draft of items 99 to 101, and ADV-2026-12-18-30, each whole.
- governance/PLAN.yaml: the node `engine-decoders-hand-on-an-empty-geometry-as-a-row-with-no-shape` (10530 to 10554) and the JSON-keys lead (grep).
- KNOWN-LIMITATIONS.md: item 90's head (grep).

The run's report: D:/wt-data/platform-1218/RUN-UNUSUAL-GEOPARQUET-FILES-2026-12-18.md, whole, used only as a lead. No clause rests on it.

Model: Opus 5.5 (claude-opus-5-5), from the harness note.

REPORT PATH: state/consults/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-items-102-and-103-architect-draft.md

No call was refused.
