ITEM 107, THE EMPTY SHAPES, A DRAFT: sentences added 12; clauses signed 32 of 32; hypotheses left in the block 0; title changed; shapes named 5; falls away if the first-look item is taken: 2 sentences; the zero-bytes sentence waits for its run

REPORT PATH: state/consults/2026-12-24-item-107-the-empty-shapes-that-stop-a-request-lead-data-draft.md

"Signed" means read in the code or in a test at main 714fcac7. I ran nothing.

## 1. Item 107, whole, as it would stand

```
107. **A row that cannot be read stops the load that reads it, on the map, in the Table or in an export, and rows that come before it can be missing from the map too.**
    Item 31 names rows that stop a stream. A row whose stored geometry is cut short stops it too. An empty geometry also stops it when its row is read, even one of a type the file is read as. In a file read as Polygon or as MultiPolygon (item 31), that is an empty Polygon, or a Polygon whose outline, or one of whose holes, is empty. In a file read as MultiPolygon it is also an empty MultiPolygon, and a MultiPolygon with an empty part among full ones, whose full parts are then not drawn either. In a file read as MultiLineString it is an empty MultiLineString. The rows of an area are sent in batches, and those collected for the next batch when such a row is met are not sent. So a feature that can be read can be missing because it lies in the same area as one that cannot. When loading comes to rest after such a stop, with that area in view and within the render budget, the status line says *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* A later pan or zoom over that area asks for it again. That sentence is not shown while the area loads, and it comes back when the same row stops it again. The map's first load after a file is opened is not for one area: it asks for up to 10,000 rows, from anywhere in the file, and such a row stops it too. If it stops before any row has reached the map, nothing is drawn, a pan or a zoom loads nothing, and the status line says *"The map couldn’t load data from this file. Reopen the file to try again."* With no filter, that load asks for every row of a file of at most 10,000 rows, so opening such a file again meets the same row again. The Table, with its scope on **Filtered**, asks for at most 1,000 rows (item 54); if it meets such a row, it stops and says that it could not be loaded, with a code and a message. An export with **Whole dataset** chosen asks for every row, so one such row stops it and no bundle is made; only a file read as Polygon can be exported (item 32). A filter on another column that leaves out every row whose geometry is empty or null keeps those rows from stopping the map and the Table. A filter that keeps one of them does not, and a filter cannot name the geometry column, so it cannot ask for empty geometries as such. An export does not use the filter (item 8), so a filter does not help there.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-22-37 (item 3) and ADV-2026-12-23-06 (items 2 and 3) for the form governance/forms/frontends/A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md. The new ask for the area can be put off when the queue of tiles to fetch is full, or while the view is over its render budget with no room left; the area is then asked for at a later plan. The title and the sentences on empty geometries, the first load, the Table, an export and a filter are the advisor's wording under the same delegation, ruled in ADV-2026-12-24-14 (item 6). -->
```

**The title.** Today's title speaks only of an area of the map. The item now also covers the first load, the Table and an export. By search, today's title stands nowhere else on main except in the two rulings that made it.

**The old text.** All eight sentences of today's paragraph are kept, in their order. Four new sentences stand after the second, and eight after the last.

## 2. What the additions say

- **The five shapes.** The sentences say under which reading each one stops:
  - The empty Polygon and the Polygon with empty rings stop under both polygonal readings.
  - The empty MultiPolygon, and the one with an empty part, are given for a file read as MultiPolygon. In a file read as Polygon they stop by their type, which item 31 already says.
  - The empty MultiLineString is given for a file read as MultiLineString. Elsewhere it also stops by type.
- **A null geometry.** Item 31 already says that it stops any stream that reads it, whatever the encoding. Item 107 reaches it through "Item 31 names rows that stop a stream." I added no sentence for it; the filter sentence names it.
- **"When its row is read".** This limit is needed. A load for an area does not read a row that has no stored box (items 31 and 90).
- **The first load.** The status line's own sentence advises reopening. The next sentence says why that does not help in a file of at most 10,000 rows. The block says nothing of a larger file, because the order of its rows is not promised.
- **The filter.** What does: any condition on attribute columns that leaves the row out, because the row then never reaches the engine's reader. What does not: a condition that keeps the row, or one that names the geometry column, which is refused. Checking a filter does not read the geometry.

**If the first-look item is taken:**
- Two sentences fall away: the one that begins "If it stops before any row has reached the map", and the one that begins "With no filter, that load asks".
- The filter sentence could shrink to the Table, because that item says the same of the map.
- The other nine stay.
- I found no contradiction. That item says reopening helps only when the cause has passed, and does not make an unreadable row readable.

## 3. A geometry of zero bytes (not in the block)

**The sentence:** "A row whose stored geometry holds no bytes at all stops it too."

**The place:** directly after "A row whose stored geometry is cut short stops it too."

**The run** (nothing committed, nothing installed):
1. In a throwaway worktree, write one scratch test file under engine/tests, never staged. Take `open` and `drain_to_refusal` from engine/tests/multipolygon_stream.rs.
2. File A: `write_geoparquet` with `GeometryMode::Rows` of ten `encode_polygon` squares, row 7 being `Vec::new()`, declared `["Polygon"]`, no covering.
3. File B: the same rows declared `[]`, so read as MultiPolygon.
4. Control: file A with a good square in row 7. It must deliver ids 0 to 9.
5. Before any stream, read A and B back with the parquet reader: row 7 is a value of length 0, not null. If it is null, the run is void.
6. Call 1: `Dataset::open`, then `stream` with `ViewportQuery::all()`, drained to its end.
7. Call 2: `AdmittedPredicate::admit("id <> 7")`, then `stream_with_cancel` with that filter. Expected: nine ids and a clean end.
8. Call 1 ends `EngineError::Wkb` with "empty geometry": the row reaches the engine's reader. The sentence is true and can be added.
9. Call 1 ends with another error, from DuckDB: do not add the sentence; the advisor gets the text.
10. Call 1 ends "row 7 has a null geometry": item 31 covers it; add nothing.
11. The open refuses the file, or call 1 ends cleanly: do not add the sentence; the advisor gets the outcome.
12. If call 2 does not end cleanly, the filter sentence must not be read as covering zero bytes.

## 4. The signature table

Paths: W = engine/src/wkb.rs, S = engine/src/stream.rs, P = engine/src/predicate.rs, K = kernel/src/publish/mod.rs, C = frontends/shell/src/residency/candidateArmSession.ts, FT = candidateArmSession.failedTile.test.tsx, RT = candidateArmSession.refusal.test.ts (both beside C).

| # | Clause | Symbol or test | |
|---|---|---|---|
| 1 | Title: an unreadable row stops the load that reads it (map, Table, export) | S `produce` (`push_wkb(wkb)?`), the one row loop behind all three | READ |
| 2 | Title: rows before it can be missing from the map | S `produce`, `flush`: rows gathered since the last batch are not flushed on the error | READ |
| 3 | Item 31 names rows that stop a stream | KNOWN-LIMITATIONS.md item 31; test `a_row_of_an_unread_type_stops_the_stream_at_that_row_by_name` | READ |
| 4 | A geometry cut short stops it | W `Reader::take`; tests `refusals_are_typed_and_specific`, e2e broken-row.mjs | READ |
| 5 | An area's rows are sent in batches | S `produce`, `flush` | READ |
| 6 | Those collected for the next batch are not sent | as row 2 | READ |
| 7 | A readable feature can be missing for that reason | follows from rows 5 and 6 | READ |
| 8 | At rest, area in view, within budget: the quoted sentence | residencyStatus.ts `SETTLED_PARTIAL_FAILURE_TEXT`; tests FT F1, F3; the budget limit: FT F7, RT SR-C | READ |
| 9 | A later pan or zoom asks again | test FT F1; e2e broken-row.mjs (c) | READ |
| 10 | Not shown while loading, and it comes back | test FT F3 | READ |
| 11 | An empty geometry stops it when its row is read, even of a type the file is read as | rows 12 to 17; the limit: S `build_sql` (box comparisons) | READ |
| 12 | Empty Polygon, both polygonal readings | W `PolygonBuilder::push_wkb` "polygon with zero rings"; W `MultiPolygonBuilder::push_part` | READ |
| 13 | Polygon with an empty outline or hole, both readings | W `read_ring` (under 4 positions), shared by both | READ |
| 14 | Empty MultiPolygon | W `MultiPolygonBuilder::push_wkb`; test `each_unreadable_multipolygon_row_is_a_typed_refusal_naming_what_was_met` | READ |
| 15 | MultiPolygon with an empty part among full ones | W `push_part`, called for each part; the same test, on a single empty part | READ |
| 16 | Its full parts are not drawn either | S `produce`: the row's error ends the stream, and no batch holds the row | READ |
| 17 | Empty MultiLineString | W `MultiLineStringBuilder::decode`; test `each_unreadable_multilinestring_row_is_a_typed_refusal_and_mixed_byte_orders_decode` | READ |
| 18 | The first load: not for one area, up to 10,000 rows, from anywhere in the file | C `issueUntiledQuery`; `UNTILED_FIRST_LOOK_ROW_LIMIT`; S `build_sql` (a limit, no order); item 90 | READ |
| 19 | Such a row stops it | as row 1 | READ |
| 20 | No row reached the map: nothing drawn, and the quoted sentence | C, `onTerminal` of the untiled query; `FIRST_LOOK_FAILED_NO_FRAME_TEXT`; test RT SR-B2-open | READ |
| 21 | A pan or a zoom then loads nothing | test RT SR-B2-open | READ |
| 22 | No filter, at most 10,000 rows: every row is asked for, so reopening meets the row again | rows 18 and 19: the limit is not below the row count | READ |
| 23 | The Table on Filtered asks for at most 1,000 rows | tableSource.ts `TableSource.start`, `TABLE_MAX_ROWS`; item 54 | READ |
| 24 | It stops and says it could not be loaded, with a code and a message | tableSource.ts `terminal`, `tableLine`; TableTab.test.tsx, "a refusal shows the shell's lead line and the kernel's code and message" | READ |
| 25 | An export of the whole dataset asks for every row, and one such row stops it | src-tauri/src/publish.rs `PublishScope::to_query`; K `run_inner` (`BatchPoll::Ready`, then `?`) | READ |
| 26 | No bundle is made | K `publish_prepared`: on an error the staging folder is removed; the final rename is never reached | READ |
| 27 | Only a file read as Polygon can be exported | K, the `GeometryEncodingNotPublishable` check; item 32 | READ |
| 28 | A filter that leaves out every empty or null row keeps them from stopping the map and the Table | S `build_sql` (the filter is in the WHERE); S `produce` sees only returned rows | READ |
| 29 | A filter that keeps one does not | as rows 1 and 28 | READ |
| 30 | A filter cannot name the geometry column, nor ask for empty geometries as such | P `namespace_admit`; test `the_adversarial_corpus_each_row_refused_with_its_specific_code` | READ |
| 31 | An export does not use the filter | src-tauri/src/publish.rs `to_query` (`filter: None`), `WHOLE_FILE_FILTER_SENTENCE`; item 8 | READ |
| 32 | Comment: the new ask can be put off (queue full, or over budget with no room) | tileViewportStreamManager.ts `availableQueueRoom`, `headroomDespiteOverBudget`; by search only | READ |

**Where no test stands behind the code:**
- I found no test for an empty Polygon or an empty ring in a file read as Polygon (rows 12 and 13), nor for an empty part among full ones (row 15).
- I found no test that streams any of the five shapes from a real file.
- What makes the reading firm: `enable_geoparquet_conversion=false` (engine/src/pool.rs) means DuckDB hands over the stored bytes unconverted.

## 5. The five lines for the short form

- **What changes:** the title, the paragraph and the comment of item 107 in KNOWN-LIMITATIONS.md, in the words the advisor fences.
- **Scope:** documents only, one file, KNOWN-LIMITATIONS.md, item 107 alone. Item 31 is not touched, and nothing goes to release/v0.2.
- **Claim:** every clause of item 107 is true of main at the commit the piece names, by the symbol or test in its signature table.
- **Falsifier:** a clause that its symbol or test contradicts, one of the eight old sentences changed, or a changed byte in any other item.
- **Proof:** the reviewer's narrow read, clause by clause against the table; verify-cites and verify-quotes; a diff that shows item 107 alone.

## What I doubt

1. **Colour by.** By item 65 it takes its categories through the Table's Filtered request, so it probably meets the row too. The ruling does not list it and I left it out. The advisor's decision.
2. **The filter and a row cut short.** The filter sentence speaks only of empty and null geometries. A plan node (`limit-file-bad-geometry-bytes-in-the-last-row-of-100000`) says DuckDB refuses some bad geometry bytes, and I did not read whether a filter comes first there. A run can tell; whether to add it to the zero-bytes run is the advisor's decision.
3. **The order of the two items.** If the first-look item enters first, two of my sentences should go before this one is fenced. If it enters second, its piece must also touch item 107. The advisor's decision.
4. **The length.** The paragraph grows from 8 sentences to 20. If that is too long, the first-load sentences are the ones to cut, as in point 3. The advisor's decision.

## Files read and departures

- **Inputs:** the ruling ADV-2026-12-24-14; the architect's first-look paper; my own reading; KNOWN-LIMITATIONS.md items 107, 31, 56, 77, 85 and 90 whole, with 8, 32 and 54, and 65 in part.
- **Engine:** wkb.rs, stream.rs, predicate.rs, fixture.rs and pool.rs in part or by search; the tests multipolygon_stream.rs, line_stream.rs, predicate_admission.rs and filter_type_admission.rs in part.
- **Kernel:** src/publish/mod.rs and tests/manual_walkthrough_fixtures.rs, in part.
- **Shell:** src-tauri/src/publish.rs, the table and residency folders with their tests, streaming/tileViewportStreamManager.ts, App.tsx and e2e/broken-row.mjs, in part or by search.
- **Plan:** one node of governance/PLAN.yaml, by search.

**Departures:** one read of a test file was 310 lines, above the limit of about 250. Three earlier searches failed as plain tool errors (a guessed path or a rejected pattern), and two outputs were too long; I narrowed those reads and did not open the saved copies. I wrote no file.

No call was refused.

---

*Filed by the custodian: lead-data's draft of the sentences that item 107 of KNOWN-LIMITATIONS.md gains (ADV-2026-12-24-14 item 6), whole, as it arrived (15368 bytes, sha256 4b3f3e5e1cf157cf03a09d66d07b47125a5d603f93f7c9f3c1e43b469511afdf). The reviewer reads it clause by clause; the advisor fences the words from the two.*
