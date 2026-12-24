ITEM 107, THE EMPTY SHAPES, READ: FAIL; clauses true 32 of 33; untrue 1; cannot say 0; blocking findings 1; old sentences kept yes; the ruling's list complete yes

Reviewed: main @ 714fcac7bea1bac86d4b4c5044a6262ca11953dd (the read tree), and lead-data-draft.md, whose sha256 matched. I ran no product code or test; "true" means read in the code. The one blocking finding (F1, class Correctness) is about words only. Exact words are below, so no re-gate is needed once they are taken. The wording is not the human's.

W = engine/src/wkb.rs, S = engine/src/stream.rs, C = frontends/shell/src/residency/candidateArmSession.ts.

## 1. The clauses

| # | My word | What I read |
|---|---|---|
| 1 | TRUE | S `produce`: `push_wkb(wkb)?`, the one row loop. The map and Table reach it through `viewport_query`, an export through `stream_for_publish` |
| 2 | TRUE | S `produce`: the `?` returns before the end-of-stream `flush` |
| 3 | TRUE | Item 31; `a_row_of_an_unread_type_stops_the_stream_at_that_row_by_name` |
| 4 | TRUE | W `Reader::take`; `refusals_are_typed_and_specific` (truncated case) |
| 5, 6, 7 | TRUE | S `produce`, `flush` |
| 8 | TRUE | `SETTLED_PARTIAL_FAILURE_TEXT`; C `emitResidencyStatus`; tests F1, F3; budget limit F7, SR-C |
| 9 | TRUE | F1, F3; e2e/broken-row.mjs check (c) |
| 10 | TRUE | F3 |
| 11 | TRUE | Rows 12 to 17; "when its row is read" is the box comparisons in S `build_sql` |
| 12 | TRUE | `PolygonBuilder::push_wkb` and `MultiPolygonBuilder::push_part`, zero rings |
| 13 | TRUE | `read_ring`, under 4 positions, shared by both builders |
| 14 | TRUE | `MultiPolygonBuilder::push_wkb`, zero parts |
| 15 | TRUE | `push_part` runs for every part. The test covers only a single empty part |
| 16 | TRUE | See "full parts" below |
| 17 | **UNTRUE as the list it is** | F1: a second shape stops a stream under this reading |
| 18 | TRUE | C `issueUntiledQuery` with a null box; `UNTILED_FIRST_LOOK_ROW_LIMIT` is 10_000; `build_sql` adds a limit and no order |
| 19 | TRUE, reads too wide | N1 |
| 20 | TRUE | C, the untiled `onTerminal`; `FIRST_LOOK_FAILED_NO_FRAME_TEXT`; SR-B2-open. Exception: N6 |
| 21 | TRUE | `onCameraChange` returns `no-frame`; SR-B2-open |
| 22 | TRUE | The limit is not below the row count. `handleAdmitted` resets the filter on a direct open |
| 23 | TRUE | `TableSource.start`, `TABLE_MAX_ROWS` 1_000, null box |
| 24 | TRUE | `TableSource.terminal`, `tableLine`, `formatTerminalRefusal`; the TableTab refusal test |
| 25 | TRUE | `PublishScope::to_query`, `ViewportQuery::all()`; `run_inner` |
| 26 | TRUE | `publish_prepared` removes the staging folder; `finalize` is never reached |
| 27 | TRUE | The `GeometryEncodingNotPublishable` check; item 32 |
| 28 | TRUE | See "the filter" below |
| 29 | TRUE | Rows 1 and 28 |
| 30 | TRUE | `namespace_admit`, `ColumnNotFilterable`; the test tries `IS NOT NULL` on the geometry |
| 31 | TRUE | `to_query` sends `filter: None` in both scopes |
| 32 | TRUE | `availableQueueRoom`, `headroomDespiteOverBudget` |
| 33 (missed by the table) | TRUE | The comment's new last sentence. Item 6 orders these words; the number of the ruling that fences them is still to be added |

**Where the brief asked me to look hardest**
- **The shapes.**
  - The five named shapes each stop a stream under the reading given.
  - Left out: a MultiLineString with an empty part (F1).
  - An empty Point and an empty LineString row stop too. Item 31 names both, but this item does not say so.
  - A ring of one to three positions, or an unclosed ring, also stops (`read_ring`). That is damage, not emptiness, and no item I read names it. It is outside this ruling, so I only note it.
- **"Full parts not drawn either".** Earlier batches of the same tile hold other rows and stay drawn (F5). Another tile that reads the same row stops at it too. No stream can deliver that row.
- **Rows first in a small file.** This can happen.
  - The first batch is cut at 64 KiB (`FIRST_TARGET_BATCH_BYTES`), about 580 small squares with no attributes. The engine test with 3,000 rows and a bad row at 2,500 shows batches before the stop.
  - The user then keeps those rows and sees the "part of this view failed to load" sentence (SR-B3). A pan loads areas (F13).
  - The item's "If" leaves this case unsaid: N2.
- **Another file or an earlier filter.** The canvas is new for each open, and a direct open clears the filter. A project's open carries its saved filter, which "With no filter" covers.
- **The Table, with and without a filter.** The same request goes out, so the sentence holds. `Selected` and `Selected, ignoring filter` make no request.
- **The export.** **Current view** also stops when it reads such a row, and the item does not say so: N5.
- **The filter.**
  - It is the leftmost condition of the `WHERE`, and `produce` sees only returned rows, so the plan does not matter.
  - After a failed first load, Apply does start the map again: `applyFilter` calls `reissueUnrestricted`, which starts a new look that needs no frame. The way round is real. I found no test for an Apply after a first look that failed with no frame.
- **The title.** It promises nothing the paragraph does not hold.

## 2. The old sentences
Kept word for word and in order: yes, compared by script. The old comment is kept whole at the front of the new one. I count 7 sentences in today's paragraph, not 8, and 19 in the draft, not 20. Nothing is missing. The title is replaced, not kept.

## 3. The ruling's list
Everything item 6 asks for is there. Its "five kinds" is itself one short (F1).

**Colour by belongs beside the Table.** `waitForFirstScope` starts the Table's own request again after a refusal. On a second refusal the panel shows "[P6 placeholder] The values could not be read, so nothing was applied." Pair in N4.

## 4. Reading it as the user
- **Can go:** "A filter that keeps one of them does not, and" (N7). The sentence before it already says "every row".
- **Can also go:** "only a file read as Polygon can be exported (item 32)". Item 32 says it; I would keep it, because it tells the reader which shapes matter for an export.
- **Hard to follow:** "A filter on another column" comes after a sentence on exports, so "another" points at nothing (N3).
- Nothing else can go without losing a fact.

## 5. The two items side by side
**Said twice:**
- The quoted "Reopen the file to try again." sentence.
- That reopening does not make the row readable.
- That a filter which leaves the row out lets the map load.
- That the Table shows a code and a message.

**No contradiction,** with one exception to name. The first-look item says that after a Cancel during the first load, the bar says only that filling stopped. Item 107 says without exception that the "Reopen" sentence shows. N6 puts that in the comment.

**Do not simply drop the two sentences the draft offers.** The first-look item never says that a pan or zoom loads nothing after the "Reopen" sentence, nor that a file of at most 10,000 rows meets the row every time. The ruling asks for the second. If they go from item 107, the first-look item must gain both facts, and its pointer should name item 107 beside item 31.

## 6. The run of section 3
It decides its question for a file written with a plain binary geometry column. Missing endings:
- **The control does not deliver ids 0 to 9:** the run is void.
- **Files A and B end differently:** no sentence is added; the advisor gets both.

All ten rows fit one batch, so call 1 should deliver no ids before the stop. Write that down as expected.

**Files to add,** in this order:
1. A MultiLineString file with one row holding a full part and an empty part (F1's shape).
2. A Polygon file with a row cut short, streamed with and without a filter that leaves it out. This settles the draft's doubt 2: the filter sentence speaks only of empty and null.

## Findings

**F1. BLOCKING (Correctness).** Place: the MultiLineString sentence. A MultiLineString with an empty part among full ones also stops the stream: `MultiLineStringBuilder::push_part` calls `read_line`, which refuses fewer than 2 positions. The test `each_unreadable_multilinestring_row_is_a_typed_refusal_and_mixed_byte_orders_decode` asserts "part 0 has 0 positions" for a single empty part and "part 1 has 1 positions" beside a full one. The sentence before it names the empty part for MultiPolygon, so a reader takes the silence here as "this one is fine".

Old:
```
In a file read as MultiLineString it is an empty MultiLineString.
```
New:
```
In a file read as MultiLineString it is an empty MultiLineString, and a MultiLineString with an empty part among full ones, whose full parts are then not drawn either. Item 31 names the empty Point and the empty LineString.
```
Clause check: zero parts, `decode`; empty part, `read_line`; full parts not drawn, `push_wkb` truncates and the stream ends; the last sentence, item 31's own text.

**The rest do not block.** N1 to N6 I recommend; N7 is optional.

**N1.** In a file of more than 10,000 rows, a bad row outside the rows asked for does not stop the first load.

Old:
```
from anywhere in the file, and such a row stops it too.
```
New:
```
from anywhere in the file, and such a row among them stops it too.
```

**N2.** The rows-first case is unsaid (SR-B3, F13).

Old:
```
With no filter, that load asks for every row of a file of at most 10,000 rows,
```
New:
```
If rows have reached the map first, they stay on it, the status line says that part of this view failed to load, and a later pan or zoom asks for the areas in view. With no filter, that load asks for every row of a file of at most 10,000 rows,
```

**N3.** "Another" has nothing to refer to.

Old:
```
A filter on another column that leaves out every row
```
New:
```
A filter on a column other than the geometry that leaves out every row
```

**N4.** Colour by (`waitForFirstScope`, the `refused` phase).

Old:
```
it stops and says that it could not be loaded, with a code and a message.
```
New:
```
it stops and says that it could not be loaded, with a code and a message. Colour by takes its values from the same request (item 65), so it then applies nothing.
```

**N5.** **Current view** (`to_query` with a box, `run_inner`).

Old:
```
so one such row stops it and no bundle is made; only a file read as Polygon can be exported (item 32).
```
New:
```
so one such row stops it and no bundle is made. With **Current view** chosen, an export stops in the same way if it reads such a row. Only a file read as Polygon can be exported (item 32).
```

**N6.** The Cancel case, for the comment (`relinquishFill` with no frame, then `relinquishedReEmitted`).

Old:
```
The title and the sentences on empty geometries,
```
New:
```
If Cancel is pressed during the first load after an open and that load then fails, the status line says that filling stopped, not the sentence quoted. The title and the sentences on empty geometries,
```

**N7.** Optional cut.

Old:
```
A filter that keeps one of them does not, and a filter cannot name the geometry column,
```
New:
```
A filter cannot name the geometry column,
```

By script, each Old stands once in the draft. The pairs do not overlap.

## Not read
- The DuckDB source: that it passes stored bytes through unchanged rests on pool.rs's setting and comment, so a file whose geometry column has Parquet's own geometry type is not covered.
- The bodies of tests F8 to F11, and most of the first-look paper outside its proposed limitation text, its first runs and its notes to the advisor.
- The forms of P-A and P-B.

Scratch: two small scripts, cmp.mjs and pairs.mjs, in D:/wt-data/item107-1224/r. One output was too long; I narrowed it and did not open the saved copy.

REPORT PATH: state/consults/2026-12-24-item-107-the-empty-shapes-that-stop-a-request-reviewer-read.md

No call was refused.

---

*Filed by the custodian: the reviewer's narrow read of lead-data's draft for item 107 of KNOWN-LIMITATIONS.md (ADV-2026-12-24-14 item 6), whole, as it arrived (11822 bytes, sha256 701554a125a35d29ed9767fbcafaa1c0376b7b544a3053c18e5e1c31843297fc). The two go to the advisor, who fences the words.*
