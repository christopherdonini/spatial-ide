PAPER: a row with an empty or missing geometry; kinds read 17; counted by P-A's guards 3, left out uncounted 14, a stop 0; places where the reading differs from the code 4; recommended way C; P-B's form must change now no; points only a run can tell still open 6 of 7; posture B (a) changes nothing (b) changes nothing (c) changes nothing, C (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/2026-12-24-a-row-with-an-empty-or-missing-geometry-an-architects-paper.md

This is a paper by reading: no form, no gate, no decision. Nothing was run or changed. "Statement" means P-A's statement on unplaced rows. "First kind" means a stored box that is missing, not finite or out of order. No speed is claimed.

## 1. What P-A's code does today

The statement selects only rows whose box is of the first kind (`build_unplaced_rows_sql`, engine/src/stream.rs). It makes no geometry test in SQL. A row with a sound box never reaches it. For a selected row, `left_out_by_a_guard` runs first, then the row limit, then the decoder. The guard has three tests: null; under `MIN_DECODABLE_WKB_BYTES` (21); equal to `EMPTY_POINT_WKB_LE` or `EMPTY_POINT_WKB_BE`.

| Kind | Bytes | In the statement | Decided by |
|---|---|---|---|
| null geometry | none | left out, uncounted | guard, null test |
| zero bytes | 0 | left out, uncounted | guard, size |
| empty Point, little-endian | 21 | left out, uncounted | guard, constant |
| empty Point, big-endian | 21 | left out, uncounted | guard, constant |
| empty Polygon | 9 | left out, uncounted | guard, size |
| Polygon, one empty ring | 13 | left out, uncounted | guard, size |
| Polygon, two empty rings | 17 | left out, uncounted | guard, size |
| Polygon, three or more empty rings | 21 and up | **counted** | `read_ring` (engine/src/wkb.rs) |
| empty LineString | 9 | left out, uncounted | guard, size |
| empty MultiPolygon | 9 | left out, uncounted | guard, size |
| MultiPolygon, one empty part alone | 18 | left out, uncounted | guard, size |
| MultiPolygon, an empty part among full ones | over 21 | **counted** | `MultiPolygonBuilder::push_part` |
| empty MultiLineString | 9 | left out, uncounted | guard, size |
| MultiLineString, one empty part alone | 18 | left out, uncounted | guard, size |
| MultiLineString, an empty part among full ones | over 21 | **counted** | `read_line` |
| empty MultiPoint | 9 | left out, uncounted | guard, size |
| empty GeometryCollection | 9 | left out, uncounted | guard, size |

**Every other stream** (tile, first look, Table, export, publish): every kind ends the stream with `EngineError::Wkb` (`engine.wkb`) if the row is read. The null is refused by `binary_value`, the rest by the builder's `push_wkb`. Rows waiting in the unfinished batch are lost with it. A tile does not read a row whose box is null, so it neither stops nor tells.

**Where the reading differs from the code:**
1. "One or two empty rings" left out holds only for a bare Polygon. A MultiPolygon of one part with one empty ring is 22 bytes and is counted.
2. Two or more empty parts and no full one (27 bytes) are counted. The reading names only an empty part among full ones.
3. Its list omits the empty MultiPoint and empty GeometryCollection. The statement leaves both out uncounted, although the ruling places them under the rider. ADR-034's note of 2026-12-22, clause 3, declares this by size.
4. A full outline with an empty hole is counted and is not named.

Zero bytes are "a stop" by the ruling, but the statement leaves them out uncounted. The new piece should count them there.

## 2. What the count would mean

P-B's sentence is "1 row could not be read and is not drawn."

| Kind | Is the sentence true? |
|---|---|
| null, empty Point, Polygon, LineString, MultiPolygon, MultiLineString; shapes made only of empty rings or parts | "is not drawn" yes; "could not be read" **no**: the row was read, and there is nothing to draw |
| an empty part among full ones | true of today's decoder, but it hides that the row has full parts |
| empty MultiPoint, empty GeometryCollection | true: a type the engine does not read |
| zero bytes | true: damaged |

A row with no shape is not "a row that could not be read". It needs its own sentence, in the advisor's or the human's words.

**If tiles, the first look and the statement each sent a count, adding them would be wrong:**
- **Counted twice:** a row whose sound box meets two tiles; a row met by the first look and by a tile; a row met by the first look and by the statement; a tile let go and asked for again after a pan.
- **Missed:** the 14 kinds the guard drops, unless the guard changes; any row in a tile never asked for.
- **After a filter:** a new generation starts, so old counts must be dropped, not added to.

**No mechanism in P-B's form carries this.** Its count comes only from the statement's completed end (§2.2, §2.4, `UnplacedRows`). It says the readers of the other ends do not change. The shell's only guard against doubles is `TileResidentSet.addBatch`, which works by row id. A bare count carries no ids.

## 3. Three ways

| | A: a stop, as today | B: counted, the request goes on | C: handed on with no shape |
|---|---|---|---|
| Streams | none change | tile, first look, Table, statement | the same four; publish keeps its stop |
| ADR-034 | none | uses the arm Acceptance item 5 left open; needs a note | Decision 5, "One wire row per feature, always.", is kept; needs a note |
| ADR-038 | none | must change: Decision 9 sends code 6 only for a request that asked for the statement, and Decision 2 has room for one count | none |
| Encoding | none | none | the geometry field becomes nullable (`geometry_field`, engine/src/geoarrow.rs); batch schema bytes change |
| SKP-V0.md | none | a request member or a rule for code 6 | no rule found that forbids it; §9.3 calls `id` non-null and does not say so of geometry; one line should state it |
| Table | fails if one of its rows is such a row | loads without the row; "Showing all" becomes untrue unless a count is shown | shows the row with its values |
| Click, Feature tab | nothing to click | the same | nothing to click on the map, so the Feature tab never shows it |
| Filter | one that leaves the row out helps | the count starts again | the row passes or fails like any other |
| Status bar | "part failed" | a sum that can count twice | "features loaded" includes it; a second figure counts held rows with no shape, once per id |
| Export, publish | stop | should stop | should stop (section 4) |
| Bundle Rows and bounds | not reached | not reached | not reached |
| Item 31 | stays | five sentences change | the same five change |

**What makes C work by reading:**
- `decodeBatch` (frontends/shell/src/canvas/decodeBatch.ts) already takes a null geometry. It keeps the id and attributes and makes no part.
- `extentOfBatch` skips such a row, so it does not move the view.
- `addBatch` removes doubles by id.

**What C must settle in its form:**
- **Limit.** A guarded row does not use up `UNPLACED_ROWS_ROW_LIMIT` (100,000) today. A row handed on would, so many null rows could crowd out rows that can be drawn. Give them a limit of their own, or read them last.
- **Ceiling.** Such a row costs no vertex, so `MAX_RESIDENT_VERTICES` does not bound it. ADR-010 rule 6 asks for a declared ceiling.
- **A file with only such rows.** The tile grid is fixed from an extent, and there is none, so no tile is planned. What the status bar then says must be stated.

**Sizes, estimates by reading only:**

| | Product lines | Test lines | Files |
|---|---|---|---|
| B | 450 to 650 | 900 to 1,400 | 20 to 25 |
| C | 350 to 500 | 900 to 1,300 | 16 to 22 |

- **B:** engine/src/stream.rs; the kernel's data-plane end and skp.rs; protocol types and SKP-V0.md; in the shell `tableSource.ts`, `candidateArmSession.ts`, the stream sinks, `residencyStatus.ts`; an ADR-038 amendment.
- **C:** engine/src/wkb.rs, geoarrow.rs, envelope.rs, stream.rs; in the shell `tileResidentSet.ts`, `candidateArmSession.ts`, `residencyStatus.ts`, `TableTab.tsx`; SKP-V0.md; KNOWN-LIMITATIONS.md; an ADR-034 note.

**Recommended: C.** It is the only way that shows the row itself, and the only one whose count can be right without a new wire fact.

## 4. The reading's points 3, 5 and 6

**Point 3, one empty part among full ones: drop the empty part and draw the row from its full parts.** Do not count the row as undrawn.
- *Reason:* an empty part holds no position, so nothing drawable is lost. Handing the whole row on with no shape would hide real ground.
- *Cost:* the header of engine/src/wkb.rs says "**No repair.**" This is a declared exception, to be written there and in KNOWN-LIMITATIONS.md.
- *Limits:* an empty outline with full holes, a full outline with an empty hole, and a line of one position stay a stop.
- *Would change my mind:* a consumer that writes MultiPolygons out or reports a part count. The part should then travel as an empty list.

**Point 5, null or an empty list: null, for all five encodings.**
- *Reason:* `point_storage_type` is a fixed pair with no empty form, and a pair of NaN would become a position on the map. One form for all is simpler, and the drawing library never receives an empty datum.
- *Cost:* null and "empty" look the same to the shell. If the human wants them told apart, that is a further fact.
- *Would change my mind:* a run showing a consumer cannot take a nullable field, or a ruling that ADR-034's "stream IPC bytes and published partition hashes are unchanged" binds later pieces. It was a proof set for MP-1.

**Point 6, a bundle: no. A version-1 bundle carries no such row, and its Rows count never includes one. Export and publish keep today's stop.**
- *Reason 1:* ADR-017 section 4 fixes the partition's geometry as non-null. `columns` (kernel/src/publish/mod.rs) writes `nullable: false`.
- *Reason 2:* a bundle with rows but no bounds makes the viewer say "it published no rows" (renderer/bundle-viewer/src/main.ts). That would be untrue.
- *Consequence:* the field must stay non-nullable on the publish path, so published bytes do not move.
- *Would change my mind:* bundle version 2, where a nullable geometry and a second count can be declared together.

## 5. The seven points only a run can tell

| Point | Answered since? | Smallest run | Needed before the question? |
|---|---|---|---|
| 1. A repeated ask of a tile gives the same rows before the stop | no | an engine test: one area over two batches with a late bad row, asked repeatedly, ids compared | no |
| 2. The first look reads the first 10,000 rows in file order | in part: the 2026-12-23 run on a larger window drew ids 0 to 9,999, but says the file order was not read | a file above 10,000 rows with ids out of order and one late empty row | no |
| 3. Zero bytes reach the engine's decoder | **yes, RUN Z**: `Wkb("empty geometry")` | none | no |
| 4. A record batch refuses a null in the non-nullable field | no | an engine unit test on `TaggedBatch::assemble` | no; it is the first test of C's build |
| 5. The bundle viewer reads a null row as no rings | no; by reading `decodePartition` never looks at nulls | one hand-made partition | no, if point 6 above holds |
| 6. What the drawing library does with an empty polygon or path | no | the canvas with one such datum | no; with null on the wire it never gets one |
| 7. What the tier builder does with a null and an empty Polygon | no | one tier build | no; ADR-034 records no product caller |

RUN Z used the engine alone. It did not test a null, an empty Point or an empty LineString. The 2026-12-16 run did see an empty Polygon and an empty Point stop the first look, with no row delivered.

## 6. The question for the human

> Some map files hold rows with no shape: the shape is missing, or it is an empty point, line or polygon. There is nothing to draw for them. Today, when the app meets one, it stops that request: part of the map can stay blank, and the Table can fail to load, although the other rows are sound.
>
> May the app carry on instead? Such a row would be listed in the Table with its values, nothing would be drawn for it, and the status bar would say how many of the loaded rows have no shape.
>
> The app would still not say how many there are in the whole file, where they belong, or whether the shape was left out by mistake. Damaged shapes would be treated as today, and publishing those rows would still be refused.
>
> Yes or no?

(About 140 words, counted by eye.)

**For the advisor alone. ADR-034, byte for byte from docs/adr/ADR-034-geometry-type-admission-and-geoarrow-encoding-selection.md:**
- Rider, section "The ruling": "any row of a type the engine does not read is refused by name or counted as unread and shown, never silently dropped". Under C these words stay. A note must say that a null or empty shape is not "of a type the engine does not read". Item 31 says today that an empty Point "is such a row".
- Section "Acceptance (2026-10-05)", item 5: "a row of a type the engine does not read is refused by name, as today. Counting it as unread stays open for a later cut." Under C it stays for unread types. Under B its second sentence is used up for these rows.
- Note 2026-12-22, clause 3, does change: "A NULL geometry, a geometry of fewer than 21 bytes, sound or damaged, and an empty Point in its usual form are left out by that statement and are not in the count." Clauses 2 and 7 need a further note.

**KNOWN-LIMITATIONS.md, item 31, sentences a yes changes:**
1. "An empty Point (WKB's NaN coordinates) is such a row, and so is a line with fewer than two positions (WKB's empty LineString, or a line of a single position): each stops the stream by name and is never drawn." (a line of a single position still stops)
2. "Nothing is skipped and no row is counted as unread: the stream ends at that row."
3. "A row whose geometry is null stops, in the same way and whatever the encoding, any stream that reads it: an `engine.wkb` refusal names a null geometry, and the row is never drawn."
4. "A stream for an area of the map reads only the rows whose `covering.bbox` values meet that area, so a null-geometry row whose bounding box is null as well is not read by such a stream: that stream does not stop for it, and the row is not drawn."
5. "The row number in that refusal counts from the start of the query-result chunk the engine was reading, not from the file's first row." ("that refusal" loses its null case)

Items 90, 107 and 113 speak of the same rows and need a pass.

**The missing decision, as a skeleton for an appended note to ADR-034 (a red-line text, the human's typed words):**
- *Context:* a null or empty shape stops every stream that reads it.
- *Decision:* such a row is one wire row with a null geometry; an empty part among full ones is dropped; damaged bytes and unread types are unchanged; version-1 bundles stay as they are.
- *Consequences:* the geometry field is nullable on live streams, and the client shows the count of held rows with no shape.

## 7. Order

- **P-A and P-B must be on main first.** The statement is what meets a null row whose box is null, and P-B is what asks it and holds its rows by id.
- **P-C is not needed first.** It changes the same row loop and guards in engine/src/stream.rs, so the two must not be built side by side. The later one takes the other in and re-reads its own guards. P-C's form is older than the other two and must be read against them in any case.
- **P-B's form closes no way B or C would need, and no change of it is needed now.** Its single `unread` figure and its rule that other readers do not change can both be added to later. With only guarded rows in the file, P-B's count is zero and today's complete sentence stands. Its §1 already forbids the claim that every unreadable geometry is counted.

## 8. Posture

- **B (a)** docs/09: changes nothing.
- **B (b)** admission of a data-plane consumer (ADR-019, ADR-020): changes nothing. Ticket, token and origin check are untouched.
- **B (c)** page calls and capabilities/: changes nothing. No new command, though `viewport_query` may gain a member.
- **C (a)** docs/09: changes nothing.
- **C (b)** ADR-019, ADR-020: changes nothing.
- **C (c)** page calls and capabilities/: changes nothing.

## Files read

- **P-A's tree:** engine/src/stream.rs, geoarrow.rs and envelope.rs in part; engine/src/wkb.rs product code; engine/tests/unplaced_rows_statement.rs; docs/adr ADR-034 and ADR-038; ADR-017 section 4; protocol/skp/SKP-V0.md in part; kernel/src/publish/mod.rs in part.
- **Main:** KNOWN-LIMITATIONS.md items 9, 31, 32, 90 and 105 to 114; docs/09; `decodeBatch.ts`, `tileIngest.ts`, `extent.ts`, `tableSource.ts`; bundle viewer `partition.ts`, `main.ts` in part; the ruling; the reading; RUN Z; the reports of 2026-12-16 (in part) and 2026-12-23; P-A's form; the PLAN nodes.
- **P-B's form,** whole. **P-C's form,** about its first two thirds.

## Not read

- The last third of P-C's form and the tail of the tests in engine/src/wkb.rs.
- ADR-019 beyond its headings and decision lines. ADR-020 was not opened: its posture rests on docs/09 and on neither way touching admission.
- `highlightLayers.ts`, `FeatureTab.tsx` and `TableTab.tsx`. What section 3 says of a click and the Feature tab rests on the reading, at an older main.
- `residencyStatus.ts`, `tileResidentSet.ts`, `buildLayers.ts`, engine/src/lod.rs and kernel/tests/wire_bytes_invariant.rs were searched, not read whole.
- The drawing library's and Arrow's own source.

## Departures

- "Kinds" counts the two empty Point spellings apart, and the Polygon with one, two, and three or more empty rings apart.
- The search for later runs covered tester reports under state/consults on main by words, not each report whole.
- Some tool output was shortened for length. No quote rests on a shortened line.

No call was refused.

---

*Filed by the custodian as it arrived, (17878 bytes, sha256 20d5bf1350133295704c9f0a505c60c4ea704a7edfe850bf55a98fbebf2f90d9). The paper ADV-2026-12-24-14 item 4 orders, by reading alone. It decides nothing: the question it words is for the one draft the advisor owes the human before the covering piece merges.*
