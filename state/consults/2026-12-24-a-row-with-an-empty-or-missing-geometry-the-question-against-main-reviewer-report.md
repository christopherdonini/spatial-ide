READ: the question on a row with no shape, against main at bd6b0ad15; clauses true 10, untrue 2, cannot be said 2; the three grounds of the third way hold 3 of 3; readers of a batch that fail on such a row 0; the limit and the ceiling as stated yes yes; pairs 5

REPORT PATH: state/consults/2026-12-24-a-row-with-an-empty-or-missing-geometry-the-question-against-main-reviewer-report.md

By reading alone: nothing was run, and there is no verdict. "Hold" in the first line means by reading. No reader throws on such a row, but part 4 names one path that leaves sound rows unloaded without a word.

## 1. The three paragraphs, clause by clause

**What stops a request today.** All four shapes end the stream with `EngineError::Wkb`, which the kernel codes as `wkb`:

| Shape | Refused by |
|---|---|
| missing | `binary_value`, before any decoder, under every encoding |
| empty point | `PointBuilder::push_wkb`, the NaN test |
| empty line | `read_line`, fewer than 2 positions |
| empty polygon | `PolygonBuilder::push_wkb` (zero rings) or `MultiPolygonBuilder::push_part` |

In a file read under another encoding, the empty shape still stops the stream, but as a type that is not read. I found no engine or kernel test that streams a null geometry, and RUN Z did not try one. "Missing" therefore rests on reading.

**What stops, by kind of request:**

| Request | What happens |
|---|---|
| First load | Up to 10,000 rows from anywhere in the file. It ends there. If no row arrived first, nothing is drawn and a pan or zoom loads nothing (`onCameraChange` answers `no-frame`). |
| An area's load | Ends only if the row's stored box meets the area. A row with a null box is not read: no stop, no word. |
| Table | At most 1,000 rows (`TABLE_MAX_ROWS`). The phase becomes `refused`; batches already received stay listed. Colour by uses the same request. |
| Click | Makes no request. `resolveClickPick` reads what is held. |
| Export | The error leaves the publish run through `?`. No bundle is made. |

| # | Clause (shortened) | Read |
|---|---|---|
| 1 | Files hold rows with a missing shape, or an empty point, line or polygon | True. Incomplete: empty multi-shapes stop too. |
| 2 | Nothing to draw for them | True. None of the four holds a position. |
| 3 | When the app meets one, it stops that request | True for every stream (`produce`). |
| 4 | Part of the map can stay blank | True, but too weak: the whole map can. Pair 1. |
| 5 | The Table can fail to load | True (`tableLine`, phase `refused`). |
| 6 | Although the other rows are sound | True. Sound rows waiting in `Pending` are lost with it. |
| 7 | Would be listed in the Table with its values | **Untrue as a flat promise.** The Table asks for at most 1,000 rows, in no declared order, and at most 32 columns. Pair 2. |
| 8 | Nothing would be drawn for it | True: no part, so no datum in `buildLayers`. |
| 9 | Status bar says how many of the loaded rows have no shape | **Cannot be said.** Nothing counts them today, though the code permits it. "Loaded" would mean held by the map, not listed in the Table. Pair 3. |
| 10 | Would not say how many in the whole file | True. |
| 11 | Nor where they belong | True. |
| 12 | Nor whether left out by mistake | True. |
| 13 | Damaged shapes treated as today | **Cannot be said.** On main they stop the stream, zero bytes included. The first half's statement counts most damaged shapes and leaves out, uncounted, those under 21 bytes. The paper's own section 1 would then count zero bytes. "Today" changes twice. Pair 4. |
| 14 | Publishing those rows would still be refused | **Untrue in two ways,** below. Pair 5. |

"May the app carry on instead?" asserts nothing and is not counted.

**On clause 14:**
- One such row stops the whole export. A user would understand that only those rows are held back.
- With Current view chosen, a row whose stored box is null is never read. The export then succeeds without it and says nothing (item 90 says so of any such box).

**Pairs**

1. Old: "part of the map can stay blank, and the Table can fail to load"
   New: "part of the map, or all of it, can stay blank, and the Table can fail to load"
   Check: a first look that fails before any row leaves no frame, so nothing is planned.
2. Old: "Such a row would be listed in the Table with its values"
   New: "Such a row could be listed in the Table like any other row, with its values"
   Check: the same `TABLE_MAX_ROWS` and projection apply to every row.
3. Old: "the status bar would say how many of the loaded rows have no shape."
   New: "the status bar would say how many of the rows loaded for the map have no shape."
   Check: `getResidentCounts` counts the map's rows; `TableSource` holds its own.
4. Old: "Damaged shapes would be treated as today"
   New: "A damaged shape would still not be drawn, and could still stop a request"
   Check: every builder refuses it; the first half's statement goes on past it but does not draw it.
5. Old: "and publishing those rows would still be refused."
   New: "and an export that reads such a row would still stop, with no bundle made."
   Check: `stream_for_publish` runs the same `produce`; the error returns before a bundle is completed.

## 2. What a reader would not learn

- A filter on another column that leaves such rows out already keeps them from stopping the map and the Table. That is what a "no" leaves them with.
- A filter does not help an export, and only a file read as Polygon can be exported at all. After a yes, a file can look sound in the map and Table and still not export whole.
- Nothing proposed marks the row in the Table, so a user sees its values and not that it has no shape.
- Such a row cannot be clicked, selected or shown in the Feature tab.
- Missing and empty would look the same (the paper's point 5).
- The way also draws a MultiPolygon with one empty part from its full parts (the paper's point 3). That is an exception to the engine's "**No repair.**", and the question does not mention it. If a yes is to cover it, the question must say so.
- Such rows would use up places in the 10,000 rows of the first load and the 1,000 of the Table.

## 3. The three grounds in the shell

**`decodeBatch`, null geometry: holds, whatever the encoding.**
- *Code:* all three branches (point, line, polygonal) test `geometry !== null`. The row keeps its id and its place in the attribute block, gets `parts[i] = []`, and adds nothing to `partToRow`, `partCount` or `totalVertices`.
- *Test today:* none. The null test there is for a null id.
- *A run must show:* a batch the engine wrote with a null between two sound rows, once per encoding. Arrow's `get` must return null for a list slot and for a fixed pair, and the row after the null must keep its own id and values. Arrow's source was not in the checkout.
- *Doc to change:* the comment on `ResidentBatch` says that for a Point batch `partToRow` is the identity and both counts equal the row count. That stops being true; the code does not rely on it.

**`extentOfBatch`: holds.**
- *Code:* a row with no part is skipped; a batch with only such rows gives `null`, and `unionBbox` accepts that.
- *Test today:* "returns null for a batch whose features all have null geometry". The mixed batch has no test on this function; `averageFeatureExtent` has one.
- *A run must show:* the mixed batch.

**`addBatch`, doubles by id: holds.**
- *Code:* it works on ids alone. A row with no part is kept once, counted in `features`, and adds no vertex. The attribute row map stays right.
- *Test today:* the SH-7 dedupe test and the cross-tile tests, all on rows with parts. None has a row without.
- *A run must show:* one such id delivered by the first look and by a tile, counted once, and the count falling when `evictTile` lets its owner go.

## 4. What section 3 does not name

**No reader throws. One path stands in the way:**
- **The first look** (`ingestAndMaybeEstablishFrame`, `establishFrameFromExtent`). Rows with no shape count toward `UNTILED_FIRST_LOOK_ROW_LIMIT`. If none of the up to 10,000 rows it gets has a shape, there is no extent and no frame.
  - Every later pan answers `no-frame`, and no status sentence is sent.
  - The paper names "a file with only such rows". The same happens in a file with sound rows whose first 10,000 delivered rows have none. Those sound rows are never asked for, and nothing says so.
  - Today the same file at least says that the map could not load.
  - The form needs an answer to this, not only a sentence.

**Three that count or keep such a row in a way the form should settle:**
- **Eviction** (`ingestTileBatch`). It offers `planTileEviction` only tiles whose net vertices are above 0, so a tile holding only such rows is never offered for eviction.
- **Colour by** (`buildCategoryCases`). It takes values from the Table's rows. A value found only on rows with no shape takes one of the 12 colours, with nothing on the map in it.
- **The highlight** (`scanBatch` in highlightLayers.ts). It reports a highlighted id as drawn before looking at its parts. Not reachable today: a selection starts from a click, and `resolveClickPick` answers "nothing" without bounds.

**Searched and clean:**
- *Pick and hover:* `resolvePick`, `resolveClickPick`, `averageFeatureExtent`, `averagePointSpacing`, `checkPickCeiling`.
- *Drawing:* `geometryForBatch`, `pointsForBatch`, `pathsForBatch`, `fillProps`, `rowGroups`. A batch with only such rows gives a layer with empty data; no test or run shows the drawing library taking it.
- *Budget:* `vertexCountOfRow`, `trimBatchToVertexBudget`, `addBatch`; also `ResidentSet` (dev only).
- *Status bar:* `totalResidentFeatures` counts such a row once, in "features loaded". Three of its sentences carry no figure: the two partial ones within budget and the failed first load.
- *Table:* `TableSource.add` and `rowAt` use ids and attributes only. "Showing all" stays true.
- *Feature tab:* it shows only what a click gave. This confirms the paper's point, which it took from an older reading.
- *Bundle viewer:* `decodePartition` reads offsets and never nulls. It is not reached if exports keep their stop.

## 5. The limit and the ceiling

**Limit, at the first half's head e9c8459b: yes, as stated.** `UNPLACED_ROWS_ROW_LIMIT` is 100,000. In `produce`, a row that `left_out_by_a_guard` drops goes on before `rows_to_decoder` is compared or raised. The constant's own comment says that it never counts rows a guard left out. That a handed-on row would use it up follows if the form counts it in the same place.

**Ceiling, on main: yes, as stated.** `addBatch` adds 0 vertices for such a row, so `MAX_RESIDENT_VERTICES` never sees it. ADR-010 rule 6 is headed "Capacity ceilings are declared, not discovered". Three additions:
- The first look brings at most 10,000 such rows, but an area's request has no row limit.
- The eviction point in part 4 means the vertex budget never frees them.
- `RESIDENT_ATTRIBUTE_MAX_BYTES` bounds their values, not the rows or ids.

## Files read

- **Records:** the paper and ruling 54, whole; items 9, 31, 90, 105, 107 and 113 of KNOWN-LIMITATIONS.md; ADR-034 (decision 4, acceptance item 5, headings); ADR-010 rule 6 in part; clause 3 of ADR-034's note of 2026-12-22, on the first half's branch.
- **Engine and kernel, main:** engine/src/wkb.rs (the builders); engine/src/stream.rs (`build_sql`, `produce`, `binary_value`); `geometry_field`; kernel/src/publish/mod.rs, kernel/src/publish/error.rs and kernel/src/skp.rs in part.
- **Shell, whole:** decodeBatch.ts, extent.ts, tileIngest.ts, limits.ts, matchGroups.ts, tableSource.ts, tableConstants.ts, TableTab.tsx.
- **Shell, in part:** tileResidentSet.ts, candidateArmSession.ts, residencyStatus.ts, buildLayers.ts, highlightLayers.ts, pick.ts, clickPick.ts, pickResolution.ts, WorkingCanvas.tsx, categoryCases.ts, FeatureTab.tsx, tileViewportStreamManager.ts, their tests, and the bundle viewer's partition.ts.
- **First half:** the statement's SQL, guard, limit and counted loop in engine/src/stream.rs.

## Departures

- Eight outputs passed what the tool shows. Each was cut and rerun; no saved copy was opened.
- No script was needed, so my folder is still empty.
- The searches for readers and for tests were by words over the source, not by reading every file.
- The second half of the covering piece is not on main and I did not open it. Whether its rows could give the map a frame is not answered here.

No call was refused.

---

*Filed by the custodian as it arrived, (12439 bytes, sha256 c31c3a1cf10a9e502f6fe57bfeefb71cacb09ed3e8a2328453aeb98f836e0a9b). It is the read that ADV-2026-12-24-54 item 4 orders: no verdict, so no line of the gate log. The question to the human stays with the advisor, whose words it will be; nothing is built before the human answers.*
