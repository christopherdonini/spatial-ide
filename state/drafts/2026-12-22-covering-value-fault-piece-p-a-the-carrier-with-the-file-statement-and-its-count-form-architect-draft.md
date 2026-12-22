P-A FORM DRAFTED AT 3e6e5ffc: version B; the packet holds in the code no: §3 P-A names neither pump.rs nor wkb.rs, terminal code 5 is already taken in the shell, and SQL's own LIMIT cannot carry the limit (item 1); refusals counted 31, that stop 11; row limit 100000; files 63; product lines about 620; test lines about 1600; claims 9; tests 28; mutations 20; ADR-038 drafted Proposed; ADR-034 Note drafted yes; gates 4; gateable at its size yes; posture docs/09 nothing, admission nothing, page calls changes; goes to the human before code yes; open points 14

Everything here was read in D:/wt/read-main-3e6e5ffc. Nothing was run or changed. Line counts are my estimates.

# 1. The reading first

**Found otherwise than the packet's §2 (c), §3 P-A and its points say:**

1. **`pump.rs` must change, and the packet does not name it.**
   - In `pump::spawn`, a clean end is `None => break`, and the closed channel is the only sign of it. `adapter_ws.rs` `drive` turns that into `Terminal::Completed`.
   - A count needs a new `PumpItem`, sent on the permit already reserved.
   - `discard_queued` in `adapter_ws.rs` needs an arm too, so that a completion left in the queue after a cancel is never reported as completed.
2. **Terminal code 5 is not free.** `wire.rs` ends at code 4, but index 5 of the shell's `TERMINAL_KINDS` (frontends/shell/src/streaming/transport.ts) is the client-local `SinkPoisoned`. A new code 5 would be decoded as that kind. This draft takes 6 and reserves 5.
3. **Two builders do not roll back.**
   - `PolygonBuilder::push_wkb` and `MultiPolygonBuilder::push_wkb` (engine/src/wkb.rs) leave a refused row's coordinates and rings in place. `PolygonBuilder` pushes the row's geometry offset before its trailing-bytes check.
   - Today that is harmless, because the stream stops. Under counting, the leftovers would join the next row and be drawn wrong.
   - The point, linestring and multilinestring builders append nothing on a refusal.
4. **Attribute runs must be cut around a row that is counted or left out.** `produce` carries attributes as chunk slices (`Pending::push_attr_run`, `run_start`). A row skipped without a cut would shift every later attribute by one row.
5. **SQL's `LIMIT` cannot carry the declared limit.** The packet's §2 (e) says the statement takes the existing `limit` member, which `build_sql` appends as `LIMIT n`. For statement B that fails three ways:
   - it would count the rows the three guards leave out, and a row with a NULL geometry commonly has a NULL box;
   - at exactly n rows it cannot tell "the end" from "more rows exist";
   - the measured statement carried no `LIMIT`, so the trial says nothing about that plan.

   The draft keeps the member and enforces it in `produce`.
6. **The caller cannot work out that the limit was reached** from the rows delivered plus the count. The terminal therefore carries two facts: the count, and whether the limit was reached.
7. **"Optional member" is not a missing key.** By the house rule on `ViewportQueryRequest` (`deny_unknown_fields`, no serde default) the member is always on the wire. The shell's `viewportQuery` (skp/client.ts), `ViewportQueryRequest` (skp/types.ts) and every request fixture must therefore carry it in P-A's own version commit. Otherwise every shell query is refused.
8. **The new field breaks every Rust literal of `ViewportQueryRequest`.** There are 24 in 17 kernel test files, 2 in the tests of `kernel/src/skp.rs` and 4 in the tests of `commands.rs`. Each is a one-line edit. The packet does not name them.
9. **Two consequences the packet does not name.** `docs/README.md` changes, because its ADR index is generated. SKP-V0.md's usual sentence that the data plane has an empty diff is untrue for this version.
10. **Size.** The packet says 400 to 600 test lines. I count about 1,600, of which about 290 are mechanical edits and about 190 are the timed series.

**What holds:** the least control-plane change is one member; the count cannot ride the mint's response or `BatchMeta`; no command and no file under `capabilities/` changes; `EngineSource::next_into` is the place that supplies the count; exports go through `StreamPlan::for_publish` and are not touched.

**Merged since the packet:** the highest merge check filed is PR #465 (wording of engine, kernel and shell strings, and KNOWN-LIMITATIONS item 31). It changes no symbol P-A changes. I found nothing merged that changes P-A.

# 2. The refusals that are counted

**The rule of the draft:** a refusal is counted when `GeometryBuilder::push_wkb` returns `EngineError::Wkb` for a row that passed the three guards, in this statement only. Everything else stops the stream.

## Counted: 31

| # | Refusal | Symbol |
|---|---|---|
| 1 | byte-order byte neither 0 nor 1 | `Reader::new` |
| 2 | the same, on a part | `Reader::byte_order` |
| 3 | the bytes end early | `Reader::take` |
| 4–9 | EWKB flags; type not Polygon; zero rings; ring under 4 positions; ring not closed; trailing bytes | `PolygonBuilder::push_wkb`, `read_ring` |
| 10–16 | flags; type neither Polygon nor MultiPolygon; zero parts; part flags; part not a Polygon; part with zero rings; trailing bytes (its ring refusals are 7 and 8) | `MultiPolygonBuilder::push_wkb`, `push_part` |
| 17–20 | flags; type not Point; a NaN coordinate; trailing bytes | `PointBuilder::push_wkb` |
| 21–24 | flags; type not LineString; under 2 positions; trailing bytes | `LineStringBuilder::decode`, `read_line` |
| 25–31 | flags; type neither LineString nor MultiLineString; zero parts; part flags; part not a LineString; part under 2 positions; trailing bytes | `MultiLineStringBuilder::push_wkb` |

**Why counted:** each is a statement about one row's bytes, and the row after it is unaffected (once refusals 4 to 16 roll back).

**Named apart, counted but not about the row's own geometry: 5, 11, 18, 22, 26.** There the geometry may be sound. It is of a type that this open's encoding, fixed from the file's declared `geometry_types`, does not read. The draft counts them, because that is the "unread type" of ADR-034 Decision 4.

**Left out, not counted (the three guards):**
- a NULL geometry;
- a geometry under 21 bytes;
- the empty Point in either byte order.

A damaged geometry under 21 bytes is therefore left out without a count (open point 5). `Reader::new`'s refusal of an empty blob is never reached.

An empty Point whose NaN bits differ from the two constants is counted (19). A line or polygon with a NaN at an inner vertex decodes and is delivered.

## Stops the stream: 11

| # | What | Symbol | Why |
|---|---|---|---|
| 1 | refused before any stream: no usable box, no free connection, source changed, path not UTF-8, thread not started | `stream_inner`, `lease_for_stream` | nothing was read |
| 2 | the user's filter: the setting or the NaN check fails | `prepare_float_filter`, `check_nan` | every row is in doubt |
| 3 | prepare, execute or fetch fails | `classify`, `classify_fetch_panic` | not one row's fault |
| 4 | an id that is NULL, negative or of another type | `column_u64` | ADR-016 identity; not geometry |
| 5 | no geometry column in the result | `produce` | a whole chunk |
| 6 | the geometry column is not binary | `binary_value` | a whole chunk |
| 7 | an attribute is missing, of another type, or its dictionary fails | `produce`, `decode_dictionary_chunk_column` | not geometry |
| 8 | one feature over `MAX_BATCH_BYTES` | `flush`, `FeatureTooLarge` | it decoded; a declared ceiling, not a decoder (open point 6) |
| 9 | a batch over the ceiling, or Arrow assembly fails | `flush` | an engine fault |
| 10 | the source changed during the read | `post_check_source` | the count would describe another file |
| 11 | cancelled | `produce` | ADR-018 |

# 3. The form

Path: `governance/forms/engine/COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md`

---

# The rows a stored box cannot place: one statement for a whole generation, and a count of the rows it could not read — full preregistration (piece P-A)

- **File:** this file.
- **PLAN node:** `covering-rider-a-row-counted-as-unread-and-shown`.
- **Authority:** ADV-2026-12-17-09, ADV-2026-12-21-10 and ADV-2026-12-22-08, by item; ADR-034 Decision 4.
- **Drafted by:** the architect agent, by reading at main 3e6e5ffc.
- **Form:** full. Classes (AUTONOMY §21a): the wire, on both planes; an ADR; a stated guarantee.
- **Committed before any code,** as its own commit.
- **Order:** first of three. P-B (`covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown`) follows on the same branch and in the same pull request, under its own full form. P-C (`covering-value-fault-rows-left-out-of-a-query-with-an-area`) merges last.
- **Pins:** code is cited by symbol at main 3e6e5ffc. The trial is cited by its report, state/consults/2026-12-22-covering-value-fault-the-trial-run-steps-4-to-11-tester-report.md.
- **Why a new file:** ADV-2026-12-21-10 item 1. The earlier covering form stays unchanged. Its P0 and P0-D are used here by reference.
- **Out of scope:**
  - the tile's clause (P-C);
  - everything the shell shows or holds (P-B);
  - exports;
  - a stored box that is finite and in order but wrong;
  - a skip for sound files (ADV-2026-12-21-10 item 11).

## §0. Disclosure

**Facts read in the code:**
- F1. `build_sql`'s arm for an area makes four comparisons. A row whose box is NULL, or whose smallest value is NaN, fails them and is left out without a word.
- F2. `produce` ends the stream at the first row a decoder refuses.
- F3. `PolygonBuilder` and `MultiPolygonBuilder` keep a refused row's partial values.
- F4. A clean end carries nothing: `BatchSource::next_into` gives `None`, the pump's channel closes, and code 0 is sent with an empty detail.
- F5. The shell's own terminal kind 5 is client-local.
- F6. The statement carries no area, so `prepare_float_filter`'s cases (a) and (b) apply and `AREA_SETTING_SET` does not. ADR-021's Note of 2026-12-20 is about statements with an area and stays true.
- F7. The covering's use is refused by name as `NoCoveringBbox` where the file has none, or has one recorded unusable (a decimal of precision above 38, ADV-2026-12-21-10 item 14).

**Facts from the trial, by its report:** B and G returned the same ids on every pair of the agreement run. The figures used in §6 are the trial's.

**What the trial does not show** (ADV-2026-12-22-08 item 4, verbatim): "no gain where every row group holds rows of the first kind or where the filter is on the float column; nothing for a file in no spatial order; a warm cache only; no cancel latency and no lease occupancy; the filters and the NaN pattern did not pass admission. These are consult figures and make no claim on a budget."

**Hypotheses, not facts:**
- H-a. A result closed at the limit, before its end, frees its connection in bounded time when the lease is dropped. Today's mid-stream errors rest on the same path.
- H-b. Decoding adds little where few rows are of the first kind.
- H-c. The statement is cancelled within docs/08's 100 ms.

**Terms.**
- *First-kind row:* the covering struct is NULL; or a member is NULL, NaN or infinite; or a smallest value is above its largest.
- *Unplaced rows:* the wire's name for the same set.

## §1. What this form may and may not claim

**May claim:**
- C1. The statement returns every first-kind row the filter keeps, and no other row.
- C2. With an area over the whole file, it misses no row that has a geometry, before P-C and after.
- C3. A row a decoder refuses is counted once, and the stream goes on.
- C4. The rows around a counted row arrive unchanged: id, geometry and every attribute.
- C5. The count, and whether the limit was reached, arrive on the completed terminal, and on no other terminal.
- C6. At most the declared number of rows reaches the decoder, and a stop there is said.
- C7. The statement is cancellable like every other stream, and holds one lease of class `Stream`.
- C8. Every other statement is unchanged: a tile, the first look, the projected entry and every export still stop by name at a row they cannot read.
- C9. An ordinary stream's terminal frame is byte for byte what it was.

**May not claim:**
- anything drawn, held or shown (P-B);
- any docs/08 figure or any gain in speed;
- that rows past the limit do not exist or are sound;
- that every unreadable geometry is counted (the guards leave some out);
- that the KNOWN-LIMITATIONS items are resolved.

**What falsifies each claim:**

| Claim | Falsified by |
|---|---|
| C1 | a first-kind row absent, or a sound row present, in U1, U3 or U4 |
| C2 | an id in neither set in U2 |
| C3 | a wrong count, or an early end, for any of the 31 refusals in U5 |
| C4 | any difference in id, coordinate bits, offsets or attributes in U5, U6 or V2 |
| C5 | a count on a cancelled, failed or source-changed end, or none on a clean one, in U11, U12, D3, K1 or K4 |
| C6 | more than n rows decoded, or the limit said at exactly n, in U9 |
| C7 | a stream that outlives its cancel, or a lease not freed, in U10, U11, K4 or K5; or the cancel series of §6 at or over 100 ms |
| C8 | U14 or U15 red |
| C9 | K2 or D2 red |

## §2. The change

### 2.1 The statement

Statement B, byte copy of Section D §2 of state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md:

```
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE (("bbox"."xmin" - "bbox"."xmin" = 0) IS DISTINCT FROM TRUE OR ("bbox"."xmax" - "bbox"."xmax" = 0) IS DISTINCT FROM TRUE OR ("bbox"."ymin" - "bbox"."ymin" = 0) IS DISTINCT FROM TRUE OR ("bbox"."ymax" - "bbox"."ymax" = 0) IS DISTINCT FROM TRUE OR "bbox"."xmin" > "bbox"."xmax" OR "bbox"."ymin" > "bbox"."ymax")
```

- The id's source column, the geometry column and the four members take the file's own names, as in `build_sql`.
- Projected attributes follow the geometry, as in `build_sql`.
- **Bound value:** the path, and nothing else.
- **With a filter:** `(<the predicate, verbatim>) AND ` stands directly after `WHERE ` (ADR-021 decision 4).
- **No `ORDER BY` and no `LIMIT`.** The text is the measured one.
- **Why the subtraction:** Section D's reason stands. The subtraction gives the optimizer no statistics to fold on; without it, NaN rows are lost.

**Against the tile's clause.**
- *Once P-C is in:* the tile keeps a row only where all four `m - m = 0` hold and both orders hold. The statement keeps a row where one of those six does not hold, NULL included. The two conditions are each other's complement, so no row comes from both.
- *Before P-C:* a tile under main's clause may also return some first-kind rows, for example an inverted box that passes the comparisons. Such a row can come from both. Repeats are then the holder's to drop by id, which P-B states and proves. None is lost: C2 holds with either clause.

### 2.2 `engine/src/stream.rs`

- **New entry** `Dataset::stream_unplaced_rows_with_cancel(filter, projection, limit, cancel)`.
  - It is its own entry point, on the precedent of `stream_projected_with_cancel`.
  - It takes no area, so an area cannot be asked of it.
  - Its product caller is the kernel function of 2.5.
- **New private `build_unplaced_rows_sql`.** `build_sql` is not edited.
- **`StreamPlan` gains one private field:** the row limit of this statement. It is `None` on every other plan, and `Some` is what puts `produce` in counted mode.
- **`produce`, counted mode, per row, in this order:**
  1. the cancel check, as today;
  2. the guards: a NULL geometry, under `MIN_DECODABLE_WKB_BYTES` (21) bytes, or equal to `EMPTY_POINT_WKB_LE` or `EMPTY_POINT_WKB_BE`. The row is left out, and the attribute run is cut;
  3. the limit: when n rows have already gone to the decoder, the limit is reached and reading stops;
  4. the batch cut, as today;
  5. `push_wkb`. `EngineError::Wkb` adds one to the count and cuts the attribute run. Any other error returns.
- **At the limit** the batch in hand is flushed and `produce` returns `Ok`. The closure then drops the lease instead of returning the connection as healthy. A result closed before its end has no health proof here, and the rule for errors is followed.
- **`UNPLACED_ROWS_ROW_LIMIT: u64 = 100_000`,** declared here (ADR-010 rule 6). The effective limit is the smaller of it and the request's `limit`.
- **`StreamStats` gains one accessor** that gives the outcome (unread count, limit reached). It is set just before `produce` returns `Ok` in counted mode, and is `None` otherwise. Its product caller is `EngineSource`.
- **Refused by name** as `NoCoveringBbox`, with the same detail as an area query, before any lease.

### 2.3 `engine/src/wkb.rs`

- `PolygonBuilder` and `MultiPolygonBuilder` append nothing on a refusal. They truncate coordinates, ring offsets, part offsets and geometry offsets to their lengths at entry.
- The doc sentences that say a refused row stops the stream and none is skipped are corrected. The builder appends nothing; the statement decides whether to stop.

### 2.4 `protocol/data-plane`

- `transport.rs`: a `Completion { unread_rows: u64, row_limit_reached: bool }`; `BatchSource::completion(&self) -> Option<Completion>`, defaulted to `None`, asked once after `next_into` gives `None`; `Terminal::CompletedCounted(Completion)`.
- `pump.rs`: at `None`, where the source gives a completion, one `PumpItem::Completed(Completion)` goes on the permit already held. It raises no failure notice.
- `adapter_ws.rs`: `drive` turns that item into the counted terminal, which needs no credit, as today's terminals do. In `discard_queued` it gives the same `ProducerFailed` that `None` gives there.
- `wire.rs`: `TERM_COMPLETED_COUNTED: u8 = 6`, with 5 documented as reserved. The payload is 10 bytes: the code, the count as a big-endian u64, and one byte 0 or 1.
- `SUBPROTOCOL` stays `spatial-dp.v0` (ADR-038).

### 2.5 `kernel`

- `lib.rs`: `open_unplaced_rows_stream` beside `open_engine_stream`; `EngineSource::completion` reads the stats' outcome.
- `skp.rs`: `viewport_query_mint` chooses between the two by the member. A request with the member true and an area is refused before any lease or ticket, by a new `skp.*` code. The code and its text are open point 8. Filter and projection admission are the same calls, in the same order.
- The raw path, used by slice-host, never asks for the statement.

### 2.6 `protocol/skp` and the shell's literal

- `ViewportQueryRequest` gains `unplaced_rows: bool`, always present. `SKP_VERSION` becomes the next literal: `skp/0.19` at this pin.
- SKP-V0.md: §1's request; the literal in §4 item 3; a §8 entry that says the data plane does change; the terminal's code 6.
- Shell: `SKP_VERSION`; the member in `types.ts`; and `viewportQuery` sends `unplaced_rows: false`. P-B makes it an argument.

**Old side and new side:**

| Pair | What happens |
|---|---|
| old request, new host | refused at deserialization, before the version check: the member is missing |
| new request, old host | refused at deserialization: unknown member |
| old reader, code 6 | an unknown terminal code, taken as a decode failure and never as complete. It cannot arise in the shipped app, because both sides ship together and an old reader never asks |
| new reader, code 0 | as today |

All fixtures on both sides change in the commit that changes the literal: `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`, the twelve `v0-*.json` files, `fixtures.rs`, the conformance README, and the shell's four test files. The fixture that names the next unsupported version moves to `skp/0.20`.

### 2.7 Cancel, backpressure and the lease

- **Lease:** one `Stream`-class lease, held from the mint, one of `MAX_STREAM_CONNECTIONS` (4). A fifth is refused, never queued.
- **Cancel:** the stream's own `CancelToken`. A cancel before execution, during it or between rows ends the stream cancelled, with no count.
- **A slow reader:** the producer stops at `MAX_QUEUED_BATCHES` plus the credit window. The lease and one of the data plane's 4 stream slots stay held until the reader goes on, cancels or disconnects. A tile may then be refused for want of a connection. When to issue the statement is P-B's to decide, and P-B states it.

### 2.8 The declared limit

**100,000 rows handed to the decoder.** Reasons:
- it is the most rows the trial returned in one run of B: file BA, every row of the first kind, drain p50 438.904 ms and p95 521.246 ms, by its report. Above it nothing is measured;
- it is docs/08's whole Polygons file, so that file's worst case still ends complete.

**What it does not bound:** vertices. At docs/08's 100 vertices a feature, 100,000 rows are 10 million vertices, above the shell's `MAX_RESIDENT_VERTICES` (2,000,000). That ceiling is the shell's and P-B keeps it.

**What the caller learns:** `row_limit_reached` is 1 only when a further row that passed the guards existed. The count is then of the rows read, not of the file.

### 2.9 One branch, one pull request

- P-A's build gates read `<main merge base>...<P-A's last commit>`. P-A's closing amendment names that commit.
- P-B's build gates read the rest, then the whole.
- Within P-A's range the member's true value, the counted terminal and the engine entry have no shell caller. P-A's gates record that as open, named to P-B. The pull request stays a draft until P-B's gates pass, and merges only whole. No interface then stands on main without its product caller.
- If P-B is given up, P-A does not merge.
- **Commit order in the range:** this form; ADR-038 and the Note; the data plane; the engine; then the control plane, kernel and shell literal together; then the timed series and its record.

## §3. Fixtures

- **Engine file set,** made in the test by its own writer on the pattern of `engine/tests/nan_box_area_rows.rs`. One file per encoding holds: sound rows; one row per first-kind form, in each member; one row per refusal of the 31 that the encoding can meet; the guard cases; two attributes, one of them a string.
- **Pre-declared outcomes:** ids by row, written in the test beside each row, never computed by the code under test.
- **The timed files:** S, P and BA of the trial, made again by the probe the custodian files, and accepted only when their sha256 equal the trial report's.

## §4. Tests and mutations

"Absent" means the test cannot compile on main, because the interface does not exist there.

**Engine, `engine/tests/unplaced_rows_statement.rs`:**

| # | Name | On main |
|---|---|---|
| U1 | `the_unplaced_rows_statement_returns_every_first_kind_row_and_no_other` (double, float, decimal and integer members where the type can hold the form) | absent |
| U2 | `an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_no_row_with_a_geometry` | absent |
| U3 | `the_users_filter_is_applied_to_the_unplaced_rows_and_a_null_answer_leaves_a_row_out` | absent |
| U4 | `a_filter_on_a_float_column_holding_nan_keeps_the_right_unplaced_rows` | absent |
| U5 | `a_refused_row_is_counted_and_the_next_row_arrives_whole_for_every_refusal` (all 31) | absent |
| U6 | `a_counted_or_left_out_row_moves_no_attribute_to_another_row` | absent |
| U7 | `a_null_a_short_and_an_empty_point_geometry_are_left_out_and_not_counted` | absent |
| U8 | `a_failure_that_is_not_a_decoders_refusal_stops_the_unplaced_rows_by_name` (a NULL id; a feature over the ceiling) | absent |
| U9 | `the_row_limit_stops_the_unplaced_rows_and_says_so_and_a_file_of_exactly_the_limit_does_not` (small request limits, and the constant's value) | absent |
| U10 | `a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs` | absent |
| U11 | `cancelling_the_unplaced_rows_ends_them_cancelled_with_no_outcome` | absent |
| U12 | `a_source_changed_under_the_unplaced_rows_ends_them_source_changed` | absent |
| U13 | `a_file_with_no_usable_covering_refuses_the_unplaced_rows_by_name` | absent |
| U14 | `every_other_stream_still_stops_at_a_row_it_cannot_read` | passes |
| U15 | `the_publish_entry_leaves_out_a_first_kind_box_row_as_today` | passes |

**Unit tests:**

| # | File | Name | On main |
|---|---|---|---|
| V1 | stream.rs | `the_unplaced_rows_statement_is_the_measured_text` (without a filter, with one, with attributes) | absent |
| V2 | wkb.rs | `a_refused_polygon_or_multipolygon_row_appends_nothing` | **fails** |
| D1 | wire.rs | `the_counted_completion_is_code_six_in_a_fixed_layout_and_code_five_stays_reserved` | absent |
| S1 | commands.rs | `a_viewport_query_without_unplaced_rows_is_refused` | **fails** once the member is written into its control request |

**Data plane, `protocol/data-plane/tests/candidate_a.rs`:**

| # | Name | On main |
|---|---|---|
| D2 | `a_source_with_a_completion_ends_counted_and_one_without_ends_as_before` | absent |
| D3 | `a_completion_left_in_the_queue_after_a_cancel_is_never_completed` | absent |

**Kernel, `kernel/tests/unplaced_rows_skp.rs`,** through `viewport_query`, a ticket and a real socket:

| # | Name | On main |
|---|---|---|
| K1 | `the_unplaced_rows_and_their_count_arrive_through_a_ticket_and_a_real_socket` | absent |
| K2 | `an_ordinary_viewport_query_ends_with_the_plain_completed_frame` | passes |
| K3 | `unplaced_rows_with_an_area_are_refused_by_name_before_any_ticket` | absent |
| K4 | `cancelling_an_unplaced_rows_ticket_ends_it_cancelled_with_no_count` | absent |
| K5 | `a_reader_that_gives_no_credit_holds_the_unplaced_rows_lease_and_a_cancel_frees_it` | absent |

**Shell, `skp/client.test.ts`:** T1 `viewportQuery sends unplaced_rows false on every request`. It fails on main.

**Timed, ignored by default, `engine/tests/unplaced_rows_timing.rs`:** R1 `the_unplaced_rows_timed_series`.

K1 is the end-to-end test of the seam engine, kernel, data plane. The seam to the shell's reader is proven by P-B's own end-to-end test, from a real frame of K1's shape.

**Mutations:**

| # | Change | Red |
|---|---|---|
| M1 | one member's finite test removed | U1, V1 |
| M2 | the y-order term removed | U1, V1 |
| M3 | `IS DISTINCT FROM TRUE` made `= FALSE` | U1 (NULL forms), V1 |
| M4 | the parentheses round the six terms removed | U3, V1 |
| M5 | `PolygonBuilder` rollback removed | V2, U5 |
| M6 | `MultiPolygonBuilder` rollback removed | V2, U5 |
| M7 | the attribute run not cut at a counted row | U6 |
| M8 | the attribute run not cut at a left-out row | U6 |
| M9 | counted mode on for every plan | U14 |
| M10 | a guarded row counted | U7 |
| M11 | the limit said at exactly n | U9 |
| M12 | the limit counts guarded rows | U9 |
| M13 | the connection returned as healthy at the limit | U10 |
| M14 | the post-check's error not sent for this statement | U12 |
| M15 | code 6 made 5 | D1 |
| M16 | the count written little-endian | D1, K1 |
| M17 | `discard_queued` gives completed for a completion | D3 |
| M18 | `EngineSource` gives a completion on every stream | K2 |
| M19 | the area with the member not refused | K3 |
| M20 | a serde default put on the member | S1 |

U15 is a guard on today's behaviour and has no new code to mutate. Its proof is that it passes at the merge base and at the head.

## §5. Predictions, declared unchanged, invalidators, gaps

**Predictions:**
- P1. V2 is red at the merge base for both builders, and green after 2.3 alone.
- P2. Every test green on main stays green with no change but the one-line member and the literal.
- P3. In the timed series, S's drain is close to the trial's B, since no row of S is of the first kind.
- P4. BA ends complete, with a count of 0 and the limit not reached.

**Declared unchanged:**
- `build_sql`, its text and its binds;
- every existing engine entry;
- `StreamPlan::for_publish` and the publish entry's clause (ADV-2026-12-21-10 item 7);
- the wire schema of a batch, and `describe`;
- tickets, origin, session and token;
- commands and `capabilities/`;
- codes 0 to 4 and their bytes.

**Invalidators (stop and return to the advisor):**
- V1 cannot be made equal to the measured text;
- a decoder refusal is found that is not `EngineError::Wkb`;
- a file outside §7 must change for the product to compile;
- a stop condition of §6 is met.

**Gaps, stated:**
- damaged geometry under 21 bytes is not counted;
- a file in no spatial order and a cold cache are not measured;
- a slow reader's effect on tiles is stated, not measured;
- macOS and Linux are not covered.

## §6. Instruments and heavy runs

**Before the code:** none. The trial is the run before the code.

**Before the closing amendment:** the workspace tests, clippy and fmt; the shell's tests and build; the 20 mutations, each with its changed line in the report; `verify-cites`; the generated ADR index.

**The timed series R1,** by a tester, in a release build at P-A's last commit, inside one shared hold, warm cache, 20 trials, p50 and p95, recorded in `kernel/RESULTS.md`. No docs/08 claim is made from it.

| Cell | From, to | Stop when |
|---|---|---|
| drain, S, no filter | the entry called, to the end | p95 above 61.8 ms (twice the trial's 30.890) |
| drain, P, no filter | the same | p95 above 501.3 ms (twice 250.632) |
| drain, BA, 100,000 rows decoded | the same | p95 above 1,563.8 ms (three times 521.246; decoding was not in the trial's figure) |
| tile's first batch on S, alone and beside the statement, near quarter and three 1/64 | the entry called, to the first batch | p95 beside is above p95 alone of the same series by more than one tenth and by more than 50 ms |
| cancel on P and BA, during the read | cancel requested, to cancel observed (ADR-018) | p95 at or above 100 ms |
| lease held, S, P, BA | lease acquired, to producer finished | no stop; reported |

A stop met is not tuned away. The piece stops and the figures go to the advisor. Bytes read are not measured again: V1 pins the text, and the trial measured that text.

**After the merge:** none of P-A's own. The app's run is P-B's.

## §7. Declared values and ceilings

Values: `UNPLACED_ROWS_ROW_LIMIT` 100,000; `MIN_DECODABLE_WKB_BYTES` 21; the two empty-Point constants of 21 bytes; terminal code 6; its payload of 10 bytes.

| Area | Files | Lines |
|---|---|---|
| engine/src: stream.rs 190, wkb.rs 50, lib.rs 2 | 3 | 242 |
| protocol/data-plane/src: transport.rs 45, wire.rs 40, pump.rs 20, adapter_ws.rs 25, lib.rs 2 | 5 | 132 |
| protocol/skp: commands.rs 20, mod.rs 6, SKP-V0.md 80 | 3 | 106 |
| kernel/src: lib.rs 55, skp.rs 60 | 2 | 115 |
| shell: commands.rs 2, surfaceRegistry.ts 2, client.ts 10, types.ts 14 | 4 | 28 |
| **Product** | **17** | **623** |
| engine/tests: unplaced_rows_statement.rs 560, unplaced_rows_timing.rs 190 | 2 | 750 |
| kernel/tests/unplaced_rows_skp.rs | 1 | 300 |
| protocol/data-plane/tests/candidate_a.rs | 1 | 110 |
| unit tests inside product files | – | 150 |
| the member in 17 kernel test files, and in two product files' tests | 17 | 30 |
| SKP fixtures, their test and README | 17 | 215 |
| shell tests: RefusalBlock, admitDataset, saveProject, client | 4 | 46 |
| **Tests** | **42** | **1,601** |
| **Documents:** ADR-038 110, ADR-034 22, docs/README.md 2, kernel/RESULTS.md 60 | **4** | **194** |
| **Total** | **63** | **2,418** |

**Ceilings:** product 750 lines, tests 1,900, files 66. Over any of them is class 8, and this section is not edited.

## §8. Block on sight

1. A row left out by a decoder's refusal with no count, or counted with an early end.
2. A count or a limit fact on a terminal that is not a clean end.
3. Counted mode reachable from any other statement.
4. `build_sql` or the publish entry's clause edited.
5. A refused row's coordinates, offsets or attributes in a later row.
6. Terminal code 5 sent, or JSON in the terminal.
7. The limit put into the SQL text, or a stop at the limit not said.
8. The literal changed without every fixture in the same commit.
9. An engine or kernel message that says what the map shows, drops or refuses.
10. The pull request merged, or made ready, before P-B's gates pass.
11. A sentence that gives the trial's gain without its limits (§0).
12. A new command, a file under `capabilities/`, or a change to ticket, origin, session or token.
13. A string for a user written by the worker.

## §9. Gates and posture

- **Four gates:** the form (architect, reviewer) and the build (architect, reviewer), on §2.9's range.
- **Each form gate says in so many words,** for docs/09, for the data plane's admission under ADR-019 and ADR-020, and for the page's calls, commands and `capabilities/`, whether this piece changes it (ADV-2026-12-21-10 item 4).
- **This form's own answer:** nothing; nothing; the shape of the existing `viewport_query` request changes, with no command and no capabilities file. The piece therefore goes to the human before any code.
- **The three rules on shell work:** no control, no view and no tool changes in this piece.

## §10. Rule (00), merge order, KNOWN-LIMITATIONS

- **Merge order:** P-A and P-B together; item 90's node before P-C; P-C last. No state on main is worse than today's: after P-A and P-B, tiles still leave rows out, and the statement brings them.
- **KNOWN-LIMITATIONS, named and not worded,** landing in P-B's range where a user can first meet the change: items 31, 90, 105 and 56, and one new item (the row limit, and the geometries left out without a count). Items 8, 9, 28, 58 and 104 are unchanged.

## §11. Amendments

*(Opens empty, append-only.)*

---

# 4. The ADR, a draft

The highest file is ADR-037. ADR-014 and ADR-031 are reserved without a file. No reservation of 038 was found, so **ADR-038** is the next free number.

Path: `docs/adr/ADR-038-a-completed-stream-may-carry-a-count.md`

> # ADR-038 — A completed stream may carry a count
>
> **Status:** Proposed
>
> **Drafted by:** the architect agent, 2026-12-22, by reading at main 3e6e5ffc.
>
> **Related:** ADR-004 (binary data plane), ADR-010 rules 6 and 7, ADR-018, ADR-019, ADR-020, ADR-021 decision 10, ADR-034 Decision 4; docs/02, docs/10.
>
> ## Context
>
> A stream on the data plane ends with one terminal: completed, or one of four failures. A failure carries text. A completed end carries nothing: the source ends (`BatchSource::next_into` gives none) and the frame is code 0 with an empty detail.
>
> ADR-034 Decision 4 allows a row that cannot be read to be counted and shown. One engine statement, the one that reads the rows a stored box cannot place, is ruled to do so. Its count is known only when the last row has been read. The mint's response was sent long before, and a batch's metadata is about that batch. No existing member can carry it.
>
> ADR-021 decision 10 kept the data plane unchanged for its own cut. That is a precedent for care, not a rule against this change.
>
> ## The ways weighed
>
> 1. **A completed terminal that carries typed facts.** Chosen.
> 2. **A typed failure.** Refused: the stream did not fail, and a reader told of a failure retries and meets the same rows.
> 3. **Metadata inside a last batch.** Refused: it needs an empty batch where no row was readable, and hides an end-of-stream fact in a payload the data plane does not read.
> 4. **A new control-plane command** to ask for the count afterwards. Refused: a second round trip, a registry of ended streams, and a new command for one number.
> 5. **Text in the completed terminal's detail.** Refused: a number would be parsed out of prose.
>
> ## Decision
>
> 1. A source may state, once and only at a clean end, a completion: the rows it could not read, and whether a declared row limit stopped it.
> 2. It is sent as its own terminal code, **6**, in a fixed binary layout: the code; the count, 8 bytes, big-endian; one byte, 0 or 1. No JSON and no text.
> 3. Code **5** is reserved and never sent, because the shell's reader already uses that place for a condition of its own.
> 4. A stream whose source states nothing ends with code 0, byte for byte as before.
> 5. Code 6 is a completed end. No cancelled, failed or source-changed end carries a completion, and a completion left unsent after a cancel is not reported as completed.
> 6. The data plane does not interpret the facts. Which statement states them, and what they mean, belongs to the module that owns the statement.
> 7. The subprotocol name stays `spatial-dp.v0`. A reader that does not know code 6 must take it as an unknown terminal and never as a complete stream. A source sends it only for a request that asked for that statement, and that request exists only from the control-plane version that adds it.
>
> ## Consequences
>
> - The shell's terminal kinds gain one, and every reader that treats "completed" as "nothing was left out" must look at the count.
> - The pump gains one item, and its reader one arm in each place that ends a stream.
> - The raw-parameter server never asks for the statement and sends no code 6.
> - A further fact at a stream's end needs a new code or an amendment here; the layout is not open-ended.
>
> ## What this ADR does not decide
>
> - which rows are counted, or for which statements (ADR-034);
> - what a user is shown;
> - the value of any row limit;
> - tickets, origins or sessions (ADR-019, ADR-020).

# 5. The Note for ADR-034, a draft

> ## Note <date> — open item O1, for one statement: a row the decoder refuses is counted
>
> *Appended under the advisor's ruling <id>, under the human's delegation of 2026-11-13, not the human's words. The text above is unchanged, the Status line, the Acceptance and its quoted words included. Implementation: `governance/forms/engine/COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md`.*
>
> 1. **Scope.** One engine statement takes treatment (b) of Decision 4: the one that reads, once for a generation, the rows whose stored box is missing, not finite or out of order. A row it hands to the decoder and the decoder refuses is counted, and the stream goes on. Every other statement keeps treatment (a), as the Acceptance's item 5 has it: a tile, the first look, a projected query, every export.
> 2. **What is not counted.** A NULL geometry, a geometry of fewer than 21 bytes and an empty Point in its usual form are left out by that statement and are not in the count.
> 3. **Where the count is.** On the statement's completed terminal (ADR-038). It is not a member of `describe`, and nothing is read for it at open.
> 4. **What it may not imply.** Decision 4's (b) binds the client: while the count is above zero, or the statement stopped at its row limit, nothing shown may imply that every row is drawn.
> 5. **Decision 5 is unchanged.** A counted row gives no wire row, and no part becomes a row.
> 6. **Still open.** O1 for every other statement, and O2.

**What holds each clause:**

| Clause | Held by |
|---|---|
| 1, counted | U5, K1; the counted mode of `produce` |
| 1, every other statement | U14, U15; the plan field that is `None` elsewhere |
| 2 | U7 |
| 3 | K1, K2; no edit to `describe` |
| 4 | the count and limit reach the client by K1; the showing is **P-B's to hold**, by its own named test |
| 5 | U5; no batch is made for a counted row |
| 6 | nothing in the piece touches another statement |

Clause 4 cannot be proven by P-A alone. The Note should be appended only when P-B's test name can stand beside it, or clause 4 should say that it binds P-B.

# 6. The posture, part by part

**docs/09: changes nothing.** No network use, listening socket, origin, credential, grant or file access is added. The user's filter passes the same admission, in the same order, before anything is leased. It is then joined by AND, in parentheses, as today. The new statement text is fixed in the engine; only file column names enter it, quoted as today.

**The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.** The member is read when the ticket is minted. The START frame still carries the ticket and nothing else. Ticket life, single use, the pending ceiling, the origin check, the session and the token are not touched.

*Named apart:* the data-plane crate does change, at a stream's end only: one new terminal code, one defaulted method on `BatchSource`, one pump item. That is after admission and is not part of it.

**The page's calls, commands and `capabilities/`: changes.**
- No command is added or removed, and no file under `capabilities/` changes.
- *Named apart:* the existing `viewport_query` command takes a request with one more member, always present. So the page can ask for something it could not ask for before.

One answer is "changes", so the piece goes to the human before any code. What they would be asked to accept, as facts:

1. Today a query with an area leaves out, without a word, a row whose stored box is missing, broken or out of order.
2. The fix reads those rows once for the open file and filter, apart from the map's own queries.
3. To ask for that, the page's existing data request gets one new yes/no member.
4. The page gets no new command and no new permission, and no permission file changes.
5. The member lets the page read rows of a file that is already open, under the same filter checks. It reaches no other file.
6. The end of such a read carries two new facts: how many rows could not be read, and whether the read stopped at its limit.
7. The limit is 100,000 rows.
8. The page and the kernel ship together, so both change in one version step.
9. Nothing about who may connect to the data channel changes.

# 7. What P-B has from P-A

**The request.** `viewport_query` with `unplaced_rows: true`:
- `bbox` null, `bbox_crs` null. An area with the member is refused by name before any ticket;
- `limit` null for the engine's own limit, or a smaller number. A larger one has no effect;
- `filter` and `columns` as for a tile, with the same refusals.

Every other request sends `unplaced_rows: false`. The answer is the usual ticket.

**Refusals at the mint:** no usable box (the same as for a tile), no free connection, source changed, session ended.

**The terminal.** One terminal frame, payload 10 bytes:

| Bytes | Content |
|---|---|
| 0 | 6 |
| 1–8 | rows not read, unsigned, big-endian |
| 9 | 1 when the row limit stopped the read, else 0 |

- A completed end of this statement is always code 6, also when both facts are zero. Code 0 for it is a fault.
- A cancelled or failed end is one of today's codes and carries no count.

**Order.** Zero or more batches, in no declared order, then exactly one terminal. The count is known only then. A stream with no readable row has no batch.

**What the shell may rely on:**
- batches have the schema of a tile's batch under the same `columns`;
- each id comes at most once from one stream, where the file's ids are unique;
- until P-C, a delivered row may also come from a tile, so P-B must drop repeats by id. After P-C it cannot;
- limit fact 0: every first-kind row under the filter was delivered, counted, or left out by a guard. The three are not told apart beyond the count;
- limit fact 1: more rows exist, and the count is only of what was read;
- the count says nothing of the rows left out by the guards.

**What the shell may not rely on:** that a delivered geometry lies near the others; that the rows fit `MAX_RESIDENT_VERTICES`; or that no lease is held while it reads slowly. It is one of four.

**P-B lands:** the reader for code 6 in `transport.ts` and `wire.ts`, with place 5 kept for `SinkPoisoned`; the argument on `viewportQuery`; and the end-to-end test that reads a real code 6 frame.

# 8. What a reading cannot settle

| Question | Settled by | Before the code? |
|---|---|---|
| Whether a result closed at the limit frees its connection promptly, with the next query sound | U10, then the lease row of R1 | no |
| The product stream's drain, with decoding | R1 | no; before the closing amendment |
| Tiles' first batch beside the product stream | R1 | no |
| Cancel latency of the statement | R1's cancel row | no |
| Whether each of the 31 refusals is reachable past the guards | U5 | no |
| Whether integer and decimal members behave as the double ones | U1; the trial's R1 row checks covered some such files | no |
| A file in no spatial order, and a cold cache | not run in P-A; stated as a gap | no |
| Whether another open branch takes `skp/0.19` first | the custodian, at dispatch | **yes** |
| The human's answer on the request's shape | the human | **yes** |

# 9. Open points for the advisor

1. **The human before code.** The page's request changes shape. *Default:* send the facts of item 6 and dispatch nothing until answered.
2. **The member's name and form.** *Default:* `unplaced_rows`, a plain yes/no.
3. **The limit's value.** *Default:* 100,000, the most the trial measured. The alternative is 20,000, which at 100 vertices a feature is about the shell's resident ceiling, but it would mark files partial that could be held.
4. **The limit counted by the engine, not by SQL,** over rows that pass the guards. *Default:* yes. It departs from the packet's §2 (e) as `limit` works today.
5. **Damaged geometry under 21 bytes is left out uncounted.** The guards were accepted as they stand. In B they are Rust, so counting every short geometry that is not a well-formed empty one would cost little. *Default:* keep the guards as ruled, and state the gap in the Note and in the new KNOWN-LIMITATIONS item.
6. **One feature over the batch ceiling stops the statement.** *Default:* stop, as for a tile.
7. **Terminal code 6, with 5 reserved, under an unchanged `spatial-dp.v0`.** *Default:* yes.
8. **The refusal of an area with the member** needs a code and a text. *Default:* a new `skp.*` code; the words are yours, and I wrote none.
9. **Test lines far above the packet's figure** (about 1,600 against 400 to 600). *Default:* accept. If not, the split is the data-plane carrier with ADR-038 as one form and the statement with its member as another, on the same branch and pull request.
10. **The size of the one pull request.** P-A alone is about 63 files and 2,400 lines, and P-B comes on top. *Default:* keep one, with P-A's range gated apart as §2.9 has it.
11. **ADR-038's status at the merge.** The code would rest on a Proposed ADR. *Default:* the human is asked to accept it before the pull request is made ready.
12. **When the ADR-034 Note is appended.** *Default:* its text is ruled with this form. It is committed in P-A's range only once P-B's form names the test that holds clause 4.
13. **The timed series in the repository, as an ignored test.** *Default:* yes, so that the figure can be made again.
14. **A NULL or negative id on a first-kind row now ends the statement by name.** No tile met that row before. *Default:* stop, since identity is not geometry.

# Files read, all under D:/wt/read-main-3e6e5ffc unless named

**Whole:**
- D:/wt-data/pa-1222/ADV-2026-12-22-08.md; the two directives ADV-2026-12-21-10 and ADV-2026-12-17-09 in state/directives/
- in state/drafts/: the design packet; the trial-run plan
- in state/consults/: the trial's report for steps 4 to 11 (its comparison script read in part this time); lead-data's draft with Sections 0 and A to D; merge-checks/PR-465-6b1d7342eae6.md
- the earlier covering form in governance/forms/engine/
- docs/PREREGISTRATION-TEMPLATE.md; docs/08_Testing.md; docs/09_Security_and_Privacy.md; docs/10_SKP_Protocol.md; ADR-019, ADR-020, ADR-021, ADR-034
- engine/src/wkb.rs, engine/src/error.rs
- protocol/data-plane/src: transport.rs, wire.rs, pump.rs, adapter_ws.rs, server.rs
- frontends/shell/src/streaming: transport.ts, wire.ts

**In part:**
- engine/src/stream.rs (its product part); engine/src/dataset.rs and engine/src/pool.rs (the lease, `verify`, the limits)
- kernel/src/lib.rs; kernel/src/skp.rs (`viewport_query` and its steps, `build_viewport_query`, the refusal maps)
- protocol/skp/src/v0/commands.rs; protocol/skp/SKP-V0.md (§1, §7 to §9)
- frontends/shell/src/skp/client.ts (`viewportQuery`) and types.ts (`ViewportQueryRequest`)
- ADR-037's head; governance/AUTONOMY.md (§21 to §22); governance/PLAN.yaml (the covering nodes); KNOWN-LIMITATIONS.md (the items named above)

**By search only:** the `skp/0.18` literals; the `ViewportQueryRequest` literals; the implementers of `BatchSource`; the callers of `viewportQuery`; the shell's limits; docs/adr's file list; test names in engine/tests and kernel/tests.

REPORT PATH: state/drafts/2026-12-22-covering-value-fault-piece-p-a-the-carrier-with-the-file-statement-and-its-count-form-architect-draft.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's full form for piece P-A with statement B, the new ADR as Proposed and the Note for ADR-034, whole as it arrived, its lines without the two-space indent the message frame adds (48392 bytes, sha256 592f525d5ac4f537523b54ef3803393cea6bcd17de23dcf28836fa70db996f07). All three are drafts for the advisor by ADV-2026-12-22-08 item 5: nothing of them is committed as a form or as an ADR, and no gate has read them. By reading alone, at 3e6e5ffc. I checked by script that the statement in its section 2.1 is a line of Section D of lead-data's draft, byte for byte. Its own posture answer is that the page's calls change, since an existing request takes one more member, so by its form the piece goes to the human before any code.*
