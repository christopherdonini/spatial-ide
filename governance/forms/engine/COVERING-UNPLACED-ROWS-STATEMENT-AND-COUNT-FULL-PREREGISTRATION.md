# The rows a stored box cannot place: one statement for a whole generation, and a count of the rows it could not read — full preregistration (piece P-A)

- **File:** this file.
- **PLAN node:** `covering-rider-a-row-counted-as-unread-and-shown`.
- **Authority:** ADV-2026-12-17-09, ADV-2026-12-21-10, ADV-2026-12-22-08, ADV-2026-12-22-14, ADV-2026-12-22-29 and ADV-2026-12-22-35, by item; ADR-034 Decision 4.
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
- C1. The statement's text selects every first-kind row the filter keeps, and no other row. At a completed end each selected row was delivered, left out by a guard, counted, or not reached because of the limit. So each one whose geometry passes the guards of 2.2 and decodes was delivered, up to the limit. A NULL or negative id, or one feature over the batch ceiling, ends the stream by name instead.
- C2. Take a query with an area that contains every stored box that is finite and in order. Every row the filter keeps then meets the condition of the area's statement, of this statement, or of both, before P-C and after. Where both end completed and the area's query gave no `limit`, such a row is in neither answer only by this statement's guards, its count or its limit.
- C3. A row a decoder refuses is counted once, and the stream goes on.
- C4. The rows around a counted row arrive unchanged: id, geometry and every attribute.
- C5. The count, and whether the limit was reached, arrive on the completed terminal, and on no other terminal.
- C6. At most the declared number of rows reaches the decoder, and a stop there is said.
- C7. The statement is cancellable like every other stream, and holds one lease of class `Stream`. With a filter, the mint first takes and gives back one lease of class `Admission`, as for every filtered query.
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
| C1 | in U1, U3 or U4, by the list the test holds beforehand: a row present that is not of the first kind or that the filter does not keep; or a row absent that is of the first kind, that the filter keeps, and that is not a guarded or a counted row of its fixture |
| C2 | an id in neither set in U2 that is not a guarded or a counted row of its fixture, by the list the test holds beforehand |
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
- *Before P-C:* a tile under main's clause may also return some first-kind rows, for example an inverted box that passes the comparisons. Such a row can come from both. Repeats are then the holder's to drop by id, which P-B states and proves. No row falls between the two conditions: C2 holds with either clause.

### 2.2 `engine/src/stream.rs`

- **New entry** `Dataset::stream_unplaced_rows_with_cancel(filter, projection, limit, cancel)`.
  - It is its own entry point, on the precedent of `stream_projected_with_cancel`.
  - It takes no area, so an area cannot be asked of it.
  - Its product caller is the kernel function of 2.5.
- **New private `build_unplaced_rows_sql`.** `build_sql` is not edited.
- **`StreamPlan` gains one private field:** the row limit of this statement. It is `None` on every other plan, and `Some` is what puts `produce` in counted mode. The plan's other values are those of the live entries: `IndexUse::Off`, `RowOrdering::Unordered`, the default batch policy and `report_bounds` false.
- **`compact_attribute_retention`** is true for this plan when a projection is given, as for `stream_projected_with_cancel`, and false without one. The doc and code comments that name that entry as the only one are corrected.
- **`produce`, counted mode, per row, in this order:**
  1. the cancel check, as today;
  2. the guards: a NULL geometry (tested before `binary_value`, which answers a NULL with `EngineError::Wkb`), under `MIN_DECODABLE_WKB_BYTES` (21) bytes, or equal to `EMPTY_POINT_WKB_LE` or `EMPTY_POINT_WKB_BE`. The three constants are new; their bytes are those of the earlier covering form's §7. The row is left out, and the attribute run is cut;
  3. the limit: when n rows have already gone to the decoder, the limit is reached and reading stops;
  4. the batch cut, as today;
  5. `push_wkb`. `EngineError::Wkb` adds one to the count and cuts the attribute run. Any other error returns. The 31 refusals counted, and the 11 causes that stop the stream, are the two tables of part 2 of state/drafts/2026-12-22-covering-value-fault-piece-p-a-the-carrier-with-the-file-statement-and-its-count-form-architect-draft.md, at main fe42488c; U5 takes its rows from the first by number.
- **At the limit** the batch in hand is flushed and `produce` returns `Ok`. The closure then drops the lease instead of returning the connection as healthy. A result closed before its end has no health proof here, and the rule for errors is followed. The next query that finds no idle connection then opens and sets up a new one, a cost not measured.
- **`UNPLACED_ROWS_ROW_LIMIT: u64 = 100_000`,** declared here (ADR-010 rule 6). The effective limit is the smaller of it and the request's `limit`.
- **`StreamStats` gains one accessor** that gives the outcome (unread count, limit reached). It is set just before `produce` returns `Ok` in counted mode, and is `None` otherwise. Its product caller is `EngineSource`.
- **Refused by name** as `NoCoveringBbox`, with the same detail as an area query, before any `Stream` lease. With a filter, the filter's admission has by then taken and given back its `Admission` lease, as for an area query.

### 2.3 `engine/src/wkb.rs`

- `PolygonBuilder` and `MultiPolygonBuilder` append nothing on a refusal. They truncate coordinates, ring offsets, part offsets and geometry offsets to their lengths at entry.
- The doc sentences that say a refused row stops the stream and none is skipped are corrected. The builder appends nothing; the statement decides whether to stop.

### 2.4 `protocol/data-plane`

- `transport.rs`: a `Completion { unread_rows: u64, row_limit_reached: bool }`; `BatchSource::completion(&self) -> Option<Completion>`, defaulted to `None`, asked once after `next_into` gives `None`; `Terminal::CompletedCounted(Completion)`.
- `pump.rs`: at `None`, where the source gives a completion, one `PumpItem::Completed(Completion)` goes on the permit already held. It raises no failure notice.
- `adapter_ws.rs`: `drive` turns that item into the counted terminal, which needs no credit, as today's terminals do. In `discard_queued` it gives the same `ProducerFailed` that `None` gives there.
- `wire.rs`: `TERM_COMPLETED_COUNTED: u8 = 6`, with 5 documented as reserved. The payload is 10 bytes: the code, the count as a big-endian u64, and one byte 0 or 1.
- `SUBPROTOCOL` stays `spatial-dp.v0` (ADR-038).
- `protocol/data-plane/README.md` says that a completed end is code 0 or, where the source gives a completion, code 6.

### 2.5 `kernel`

- `lib.rs`: `open_unplaced_rows_stream` beside `open_engine_stream`; `EngineSource::completion` reads the stats' outcome.
- **This statement's clean end is always code 6,** also when both facts are zero. `EngineSource` knows that it was opened for this statement. If the stream ends with no error and the stats hold no outcome, which is what a producer that died before it set one leaves, `next_into` gives a failure by name through `EngineError::InternalInconsistency`, never a plain end and never code 0. The failure's detail is the advisor's text (ADV-2026-12-22-35 item 4), with no line break at the end:

```
the read ended without its count of unread rows
```

This detail carries no placeholder mark. No ordinary input reaches this branch: M21 is its proof.

- `skp.rs`: `viewport_query_mint` chooses between the two by the member. Filter and projection admission are the same calls, in the same order.
- **An area with the member** is refused as `skp.unplaced_rows_with_bbox`, with no fields. The check stands after `require_live` and before `build_viewport_query`: after the check that the file is open, and before the projection, the filter, a lease of either class and the ticket. This order is worded here only. A `bbox_crs` beside a null `bbox` is not read, as today. The words are the advisor's (ADV-2026-12-22-35 item 3), with no line break at the end:

```
refused: `unplaced_rows` is true and `bbox` is not null. `unplaced_rows` asks for the rows whose stored bounding box is missing, not finite or out of order, and those rows are not chosen by an area. To request them, send `bbox` as null.
```

In the code the placeholder mark of a string the human has not yet seen stands before these words, as the standing practice for a new refusal has it. The mark is no part of the fence.

- The raw path, used by slice-host, never asks for the statement.

### 2.6 `protocol/skp` and the shell's literal

- `ViewportQueryRequest` gains `unplaced_rows: bool`, always present. `SKP_VERSION` takes the next literal free on main when the pull request last takes main in before its merge (ADV-2026-12-22-29 item 2). This form names no number. Until then the branch carries the next one free at its own base. If the number moves later, the literal and every fixture move in one commit.
- SKP-V0.md: §1's request, and that a `bbox_crs` beside a null `bbox` is not read; the literal in §4 item 3 and in every later section that names the current one; the new refusal beside the protocol-level codes; a §8 entry that says the data plane does change; the terminal's code 6.
- Shell: `SKP_VERSION`; the member in `types.ts`; and `viewportQuery` sends `unplaced_rows: false`. P-B makes it an argument.

**Old side and new side:**

| Pair | What happens |
|---|---|
| old request, new host | refused at deserialization, before the version check: the member is missing |
| new request, old host | refused at deserialization: unknown member |
| old reader, code 6 | an unknown terminal code, taken as a decode failure and never as complete. It cannot arise in the shipped app, because both sides ship together and an old reader never asks |
| new reader, code 0 | as today for every other request; for a request with the member true it is a fault, never a complete answer |

All fixtures on both sides change in the commit that changes the literal: `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`, the twelve `v0-*.json` files, `fixtures.rs`, the conformance README, and the shell's four test files. The fixture that names the next unsupported version moves to the number after the literal.

Three more shell files hold an exact list of the request's members and change in the same commit: `src/skp/__tests__/fixtures.test.ts` (three lists), `src/console/renderTruth.test.ts` (`REQUEST_KEY_SETS`) and `e2e/console.mjs` (`expectedKeys` in `stepHexlim`), with its passage in `e2e/README.md`. No unit suite reads the e2e list: it goes red only when the app runs. Its step HEXLIM' runs in P-B's app run.

### 2.7 Cancel, backpressure and the lease

- **Lease:** one `Stream`-class lease, held from the mint, one of `MAX_STREAM_CONNECTIONS` (4). A fifth is refused, never queued. With a filter, one `Admission`-class lease comes first and is given back before the `Stream` lease. ADR-033 and kernel/README.md size both classes for three tiles and one baseline. P-B, which issues the statement beside them, states how it stays within both and corrects kernel/README.md.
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
- **Commit order in the range:** this form; ADR-038, Proposed; the data plane; the engine; then the control plane, kernel and shell literal together; then the timed series and its record.
- **ADR-038** is the text ADV-2026-12-22-35 item 5 names: 4264 bytes, sha256 d86c416c3afecc8b03cf2dca847e60142857477eb06e956d3989f3f7ef5838ed, counted with no line break at its end; the committed file ends with one. Its status is ruled after P-A's build gates.
- **The Note for ADR-034** is the text of ADV-2026-12-22-35 item 6: 1849 bytes, sha256 467e8bfb93e6367ee2a007129f536e279cb62d013f85a12c73c399fea1d2cbba. It names this form's path, governance/forms/engine/COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md. It is committed in P-A's range, after ADR-038, only once P-B's committed form names the test that holds its clause 5, on what the count may not imply (ADV-2026-12-22-14 item 5, as ADV-2026-12-22-35 item 6 reads it). Until then it is not in the range, and P-A's last commit, its build gates and its closing amendment wait for it.

## §3. Fixtures

- **Engine file set,** made in the test by its own writer on the pattern of `engine/tests/nan_box_area_rows.rs`. One file per encoding holds: sound rows; one row per first-kind form, in each member; one row per refusal of the 31 that the encoding can meet; the guard cases; two attributes, one of them a string.
- **Pre-declared outcomes:** ids by row, written in the test beside each row, never computed by the code under test.
- **The timed files:** S, P and BA of the trial, made again by the probe the custodian files, and accepted only when their sha256 equal the trial report's.

## §4. Tests and mutations

"Absent" means the test cannot compile on main, because the interface does not exist there. U14, U15 and K2 use only what main has, but they stand in files that do not compile there. At the merge base each is run from a copy that holds it alone, K2's without the member.

**Engine, `engine/tests/unplaced_rows_statement.rs`:**

| # | Name | On main |
|---|---|---|
| U1 | `the_unplaced_rows_statement_returns_every_first_kind_row_and_no_other` (double, float, decimal and integer members where the type can hold the form; the ids left out by a guard or counted are listed beforehand) | absent |
| U2 | `an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_no_row_that_decodes` (below the limit; every row the area's own query reads decodes; the ids left out by a guard or counted are listed beforehand, and the ids in neither set equal that list) | absent |
| U3 | `the_users_filter_is_applied_to_the_unplaced_rows_and_a_null_answer_leaves_a_row_out` | absent |
| U4 | `a_filter_on_a_float_column_holding_nan_keeps_the_right_unplaced_rows` | absent |
| U5 | `a_refused_row_is_counted_and_the_next_row_arrives_whole_for_every_refusal` (all 31) | absent |
| U6 | `a_counted_or_left_out_row_moves_no_attribute_to_another_row` | absent |
| U7 | `a_null_a_short_and_an_empty_point_geometry_are_left_out_and_not_counted` | absent |
| U8 | `a_failure_that_is_not_a_decoders_refusal_stops_the_unplaced_rows_by_name` (a NULL id; a negative id; a NULL id on a row a guard would leave out, since ids are read a chunk at a time before the guards; a feature over the ceiling) | absent |
| U9 | `the_row_limit_stops_the_unplaced_rows_and_says_so_and_a_file_of_exactly_the_limit_does_not` (small request limits, with guarded rows before the limit; the constant's value; and the effective limit for a request below, at and above it) | absent |
| U10 | `a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs` (the next stream's `connection_facts` name another physical connection, by `physical_id`, and its rows are right) | absent |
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
| K1 | `the_unplaced_rows_and_their_count_arrive_through_a_ticket_and_a_real_socket` (a file with counted rows; the same with a small limit; and a file with no first-kind row, whose end is code 6 with both facts zero and no batch) | absent |
| K2 | `an_ordinary_viewport_query_ends_with_the_plain_completed_frame` | passes |
| K3 | `unplaced_rows_with_an_area_are_refused_by_name_before_any_ticket` (the code and words of 2.5; also with an unknown column and a filter that is not admitted in the same request: the answer is this refusal, so it comes first) | absent |
| K4 | `cancelling_an_unplaced_rows_ticket_ends_it_cancelled_with_no_count` (by the SKP `cancel`: code 2 with the engine's cancelled text, as every ticket's stream ends today; by a CANCEL frame: code 1; never code 0 or 6) | absent |
| K5 | `a_reader_that_gives_no_credit_holds_the_unplaced_rows_lease_and_a_cancel_frees_it` | absent |
| K6 | `wire_bytes_invariant_holds_for_the_unplaced_rows_case_too`, in `kernel/tests/wire_bytes_invariant.rs`: every frame, the counted terminal included, is the same with tracing on and off (ADR-004 Amendment 4) | absent |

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
| M21 | the outcome not set at the clean end | U9, and K1 by the failure of 2.5, never by code 0 |
| M22 | the completion given only while no trace runs | K6 |

U15 is a guard on today's behaviour and has no new code to mutate. Its proof is that it passes at the merge base and at the head.

## §5. Predictions, declared unchanged, invalidators, gaps

**Predictions:**
- P1. V2 is red at the merge base for both builders, and green after 2.3 alone.
- P2. Every test green on main stays green with no change but the one-line member, the literal, the member's name in the three shell files that list the request's members (2.6), and an argument where a test inside `stream.rs` or `skp.rs` calls a crate-private function that gains one.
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

**Before the closing amendment:** the workspace tests, clippy and fmt; the shell's tests and build; the 22 mutations, each with its changed line in the report; `verify-cites`; the generated ADR index.

**The timed series R1,** by a tester, in a release build at P-A's last commit before the series' record, after one uncounted run of each cell, inside one shared hold, warm cache, 20 trials, p50 and p95, recorded in `kernel/RESULTS.md`. No docs/08 claim is made from it.

| Cell | From, to | Stop when |
|---|---|---|
| drain, S, no filter | the entry called, to the end | p95 above 61.8 ms (twice the trial's 30.890) |
| drain, P, no filter | the same | p95 above 501.3 ms (twice 250.632) |
| drain, BA, 100,000 rows decoded | the same | p95 above 1,563.8 ms (three times 521.246; decoding was not in the trial's figure) |
| tile's first batch on S, alone and beside the statement, near quarter and three 1/64 | the entry called, to the first batch | p95 beside is above p95 alone of the same series by more than one tenth and by more than 50 ms |
| cancel on P and BA, requested at half of the same series' p50 drain of that file, counted from the call of the entry; a trial whose stream ended before the request is reported and made again | cancel requested, to cancel observed (ADR-018) | p95 at or above 100 ms |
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
| the member in 17 kernel test files, and in two product files' tests; K6 in one of the 17, wire_bytes_invariant.rs, 90 | 17 | 120 |
| SKP fixtures, their test and README | 17 | 215 |
| shell tests: RefusalBlock, admitDataset, saveProject, client 46; fixtures.test.ts, renderTruth.test.ts, e2e/console.mjs 14 | 7 | 60 |
| **Tests** | **45** | **1,705** |
| **Documents:** ADR-038 110, ADR-034 22, docs/README.md 2, kernel/RESULTS.md 60, protocol/data-plane/README.md 10, frontends/shell/e2e/README.md 4 | **6** | **208** |
| **Total** | **68** | **2,536** |

**Ceilings:** product 750 lines, tests 2,000, files 72. Over any of them is class 8, and this section is not edited.

## §8. Block on sight

1. A row left out by a decoder's refusal with no count, or counted with an early end.
2. A count or a limit fact on a terminal that is not a clean end, or a clean end of this statement sent as code 0.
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
- **Each of the four gates says in so many words,** for docs/09, for the data plane's admission under ADR-019 and ADR-020, and for the page's calls, commands and `capabilities/`, whether this piece changes it (ADV-2026-12-21-10 item 4). It also says whether each term of ADV-2026-12-22-13 item 2 holds, once the human's word on it is filed (ADV-2026-12-22-14 item 8).
- **This form's own answer:** nothing; nothing; the existing `viewport_query` request takes one new member, always present, and can meet one new refusal, with no command added or removed and no file under `capabilities/` changed. The piece therefore goes to the human before any code: no worker is dispatched before the human's word on ADV-2026-12-22-13 is filed (ADV-2026-12-22-35 item 9).
- **The three rules on shell work:** no control, no view and no tool changes in this piece.

## §10. Rule (00), merge order, KNOWN-LIMITATIONS

- **Merge order:** P-A and P-B together; item 90's node before P-C; P-C last. Until P-C is in, no condition leaves out a row that is brought today: tiles keep the clause they have and still leave rows out, and the statement brings those it can read, up to its limit. Once P-C is in, only the statement brings a first-kind row, of the two. One that a tile brings today and that lies past the row limit is then in neither answer (C2); P-C's form states that. The cost is one more read of the file and one more of the four stream connections while it runs, so a tile may be refused that would run today. P-B states how it keeps that small.
- **KNOWN-LIMITATIONS, named and not worded,** landing in P-B's range where a user can first meet the change: items 31, 90, 105 and 56, and one new item (the row limit, and the geometries left out without a count). Items 8, 9, 28, 58 and 104 are unchanged. P-A's worker touches neither item 31 nor item 56: both are the human's wording, and their sentences go to the human in one draft before P-B merges (ADV-2026-12-22-35 item 7).

## §11. Amendments

*(Opens empty, append-only.)*

### Amendment 1, 2026-12-22 (written before any code of this piece)

- **The file list, §7.** One file joins the documents: `engine/README.md`, the module's owner's index, which is to be updated in the pull request of every piece that changes what a pointer points to. This piece adds a stream entry, so the index gets that entry with its pinning tests, and this form in its list of preregistrations: at most 6 lines. The documents are then 7 files and 214 lines, and the whole 69 files and 2,542 lines. The ceilings of §7 stand: product 750 lines, tests 2,000, files 72. The architect's joined list named the gap, the reviewer's narrow read agreed, and the advisor asked for this amendment before any code.
- **`kernel/README.md`** stays with P-B, whose form edits it.
- **The human's word.** The human approved ADV-2026-12-22-13 (`state/directives/2026-12-22-the-humans-message-adv-2026-12-22-13-approved.md`): `viewport_query` takes one new member. Its item 2 gives four terms: no command added or removed; no file under `capabilities/` changed; the member reaches only rows of a file that is already open, under the same filter checks; nothing changes in who may connect to the data channel or how a consumer is admitted. Both build gates say of each term, in so many words, whether it holds. If one does not, the piece goes back to the human.
- **The Note for ADR-034.** What §2.9 waits for is met: P-B's form is committed, and it names its test T1 as the one that holds the Note's clause 5. The Note is therefore in this piece's range, after ADR-038.
- **What does not change.** No claim, no line of §2 to §6, no test, no mutation.

### Amendment 2, 2026-12-23 (written after the timed series R1 and before the test's next commit; ADV-2026-12-23-26 and ADV-2026-12-23-27)

This amendment is the custodian's, from the advisor's rulings ADV-2026-12-23-26 and ADV-2026-12-23-27 under the delegation of 2026-11-13. It changes no claim, no product line, no limit of §6 and no figure already recorded.

- **The stop.** R1 ran once, at 73de59225952b664aeeb2f2da296bac100562ce5. Its record is the section of `kernel/RESULTS.md` committed at c3f9fe924dc5bec951961253fa5a10e15cc6eab2. The stop of §6 on a tile's first batch beside the statement is met in three cells: S, near quarter; S, 1/64 a; S, 1/64 c. It stands as met. The figures stay as recorded, nothing of that run is run again to replace it, and no limit changes.
- **What those cells measured.** §6 says "alone and beside the statement". In these cells the test started the statement again and again, on a second handle of S, for as long as the tile's first batch took. It did so since its first commit, 291101fb364712a45aba9b69c729b202cce008a1, and no report of the build said it. The results section gets a sentence that says this, and the closing amendment says it too. The four cells keep their rows under a true name: "beside the statement started again and again".
- **New cells, registered here before they are run.** One run of these cells only, by a tester: a release build, one shared hold, warm cache, 20 trials after one uncounted run of each cell. The drains and the cancels stay as recorded and are not run again.

| Cell | From, to | Rule |
|---|---|---|
| (a) S, the near quarter and the three 1/64 of §6: a tile alone, and beside one statement on S through a second handle, started at the same moment as the tile | the tile's entry called, to its first batch | a stop: p95 beside is above p95 alone of the same series by more than one tenth and by more than 50 ms |
| (b) P and BF, the near quarter of each file's own extent: a tile alone, and beside one statement on the same file through a second handle, started at the same moment as the tile | the same | the same comparison, as a mark and not as a stop |
| (c) S, P and BA: the lease cell again, and in the same trial a second figure | the entry called, to the lease given back; and the end of the stream, to the lease given back | no stop; reported |

- **Prediction for (a), written before the run:** the stop is not met. Its ground is the trial, whose cell R6 ran one statement beside the tiles (`state/consults/2026-12-22-covering-value-fault-the-trial-run-steps-4-to-11-tester-report.md`). **For (b) and (c) no prediction is made.**
- **Why BF and not BA in (b).** The trial made BA with the smallest x of every box not a number, so a tile over it brings no row and has no first batch. BF is the trial's file of the same data and extent, in which one row of each of the 13 row groups has such a box; the statement reads the whole file. BF is used only when its size and sha256 equal the trial report's: 152,745,984 bytes, sha256 06be02324e021be8194380aacd823a130fd498e837085fdbd53fafae6d855bee. The results section gives both.
- **One gap.** A tile beside a statement that decodes many rows is not measured.
- **What the new cells decide, declared before the figures.** If the comparison is met in any cell of (a) or (b), P-B makes the statement give way to tiles: a plan that has tiles to fetch cancels a running statement, and the statement is asked again when the map is at rest. P-B's form is then amended to that before its build goes on, and P-B's own timed instrument shows a tile beside a statement so cancelled. If it is met in none, P-B stays as it is, and the record says that the cost of the statement started again and again was not found beside one statement. If (a) meets its stop, it is recorded as a second stop met, and the piece goes on by this same rule.
- **The lease.** On P and BA the lease cell's p95 in R1 is longer than the drain's by more than one tenth. The two figures come from different trials, so the comparison settles nothing. The second figure of (c) measures it within one trial. If its p50 is above 20 ms on any file, it goes to the advisor before the merge request.
- **Asked of both build gates,** beside what earlier rulings ask: (1) is the lease given back before the consumer can see the end of the stream, and can a request made at once after the end be refused for want of a lease; (2) does the engine catch the database crate's panic at an interrupt at every place a cancel can reach.
- **The merge.** The met stop does not bar it, on three conditions: the record says it everywhere the series is told; the status given to ADR-038 after the gates carries a sentence on a tile beside a running statement; P-A is not merged before P-B's form holds what the decision above requires.
- **Size.** The test's lines stay inside the ceiling the advisor ruled for the tests, 3,500 with the fixtures counted in.

### Corrections to Amendment 2, 2026-12-23 (written before the run of the new cells; ADV-2026-12-23-28 and the reviewer's narrow read)

These corrections are the custodian's. They follow ADV-2026-12-23-28 and the reviewer's narrow read of Amendment 2 at f07f76cd75e350ceb85d485ce3351703f4393f4c (`state/consults/gates/2026-12-23-covering-piece-p-a-amendment-2-narrow-read-reviewer.md`: pass with notes). Where Amendment 2 says otherwise, this block is the one that holds. No limit of §6, no stop, no prediction and no recorded figure changes.

- **A sentence that was untrue.** Amendment 2 says of the statement started again and again that "no report of the build said it". One did. The record says in its place: the test did so since its first commit; one worker report of the build named the loop in its table, on main before the series ran, and nobody named it as a difference from the form. The report is `state/consults/gates/2026-12-23-covering-piece-p-a-the-timed-tests-near-quarter-worker-report.md`, line 24 at f0210d332363dfadfc02162baad5e862b7ef72ad, sha256 of that line b6820f295c857696360397b376f0da79c995d980d7db1fd9cd70d8fef18f0784. The closing amendment says too that the advisor ruled twice on this test, in ADV-2026-12-23-21 and ADV-2026-12-23-23, without reading that report or the block of the cell. The untrue words came from the custodian, who had the report and missed the line.
- **If the comparison is met in none** of (a) and (b), the record says that the rule was not met, and gives for every pair the difference at p50 and at p95. It does not say that no cost was found. The decision of Amendment 2 stays as declared there: the rule decides, in both directions. P-B's form then states the differences measured.
- **A cell that is missing,** because a file's hash does not match or because a run broke, has no outcome. It does not count as not met. It goes to the advisor before anything is decided from the other cells.
- **One figure more, reported, no stop.** Cell (d), on P and BA: a cancel observed by the consumer, to the lease given back; 20 trials after one uncounted. The cancel is requested at half of the p50 of the drain of that file in the same run, counted from the call of the entry. No prediction is made.
- **Beside each cell of (a) and (b)** the record gives the statement's own p50 and in how many of the counted trials the statement had ended before the tile's first batch came. On S one statement is short beside a tile, so there "not met" is likely by its shape.
- **The lease.** The second figure of (c) goes to the advisor before the merge request if its p50 is above 20 ms on any file. So does a build gate's answer that a request made at once after the end of the stream can be refused for want of a lease.
- **Asked of both build gates, one case more:** can a request made at once after a cancel be refused for want of a lease, when all leases are taken. If the comparison is met in a cell of (a) or (b), P-B's amendment says what the shell does when a tile is refused so, and P-B's instrument shows it.
- **BF.** Amendment 2 says that the statement reads the whole file. By the trial's report it read 151,671,374 of the file's 152,745,984 bytes.
- **The trial's cell R6 as the ground of the prediction for (a):** there the near quarter's p95 was 113.080 ms beside the statement and 92.517 ms alone. That is over one tenth and under 50 ms, so the rule was not met. Its three 1/64 tiles ran together, and they are not the three areas of §6.
- **Size.** The 3,500 lines are the ceiling the advisor gave for the tests by a message that is recorded under ledger 1223l. It is over the 2,000 of §7, and the closing amendment records it as class 8.
- **What of the form above Amendment 2 is no longer whole,** left as it stands: §3 names S, P and BA as the timed files, and BF joins them for (b); §4 names one timed test and §6 one series, and there are now two of each.

### Amendment 3, 2026-12-23 (closing, piece P-A; class 8 and the record of the build): budget overrun, §7 not edited

This amendment is the custodian's. It carries references, figures and the departures that the rulings ask for. It changes no claim, no limit and no test.

- **Size (class 8).** §7 declares product 750 lines, tests 2,000, files 72. Counted as the reviewer's build gate counted, from b1d236b34dae578d35b8701610e3f4dad1f5f043 (the main that was taken in) to e9c8459ba0515df73d270b747505491420fc1fe1: product 594, tests 3,542 with the JSON fixtures counted in and 3,321 without them, files 67. The same script gives the gate's own figures at d63d2fc16. The ceiling of the tests was passed because the row for the engine's test file was estimated too low. The advisor gave 3,500 with the fixtures counted in, by a message recorded under ledger 1223l, and 3,560 for the two cases of ADV-2026-12-23-32 item 6. §7 stays as it was written.
- **The range the gates read:** 01998015ea3e686a9807ab581f9bb39f8eb6ba09...d63d2fc16f000b4e95a81e3792bd8de5541dc799, both build gates. After them came one commit of words, a1d9ed8a5a4720230191f0f7680c5e14dfa06f38, and one of two test cases, 1c0ecb986beaa09adef8df1915389516b79519a0. Then main was taken in, at c17a51f8450b97a3afd0823be074d2946a116b52, with no conflict; no file of the piece changed by it; this form already had the same bytes on main and on the branch. The reviewer read that head narrowly, as a gate with a verdict: PASS WITH NOTES (`state/consults/gates/2026-12-23-covering-piece-p-a-the-final-head-narrow-read-reviewer.md`; ADV-2026-12-23-32 items 6 and 8). One commit of words followed, e9c8459ba0515df73d270b747505491420fc1fe1: comment lines of `engine/src/stream.rs` and two places of the lease paragraph in `kernel/RESULTS.md`, in the reviewer's words, the first fenced by ADV-2026-12-23-39 item 1. It changes no line of code, and the read asks for no new gate on it. That is the last commit of the piece, and piece P-B builds on it.
- **Two test cases after the gates.** The row limit met with projected columns, in test U9, with mutation M23; and an unreadable row through the export's stream, which claim C8 covers, in the test of U14, with mutation M24. Both mutations were seen red: `state/consults/gates/2026-12-23-covering-piece-p-a-the-words-and-two-tests-after-both-build-gates-worker-report.md`.
- **A test the form does not name.** One kernel unit test, `a_counted_stream_that_ends_without_its_count_ends_as_a_failure_never_a_plain_end`, stands beside the named ones. Its reason is in section 11 of `state/consults/gates/2026-12-23-covering-piece-p-a-build-worker-report-3.md`: no public input reaches that path, so no integration test can. Both gates say that it holds its path, and the architect that the departure is right.
- **Tests that no mutation names:** U2, U4, U8, U11, U13, U15, R1, K4 and K5. The form's table names none for them either.
- **Not covered by a test,** by the architect's reading right in the code: a limit followed only by rows that are left out; a request limit of 0; a cancel while the statement is being executed, or within a run of counted or left-out rows.
- **The timed cell on the lease (class 2, ADV-2026-12-23-21).** It measures the entry called, to the lease given back, by an asking loop, so it is an upper bound. §6's span is the lease taken, to the lease given back. It is not the time a lease is held, and no later text takes it so.
- **The longest trial (class 2, ADV-2026-12-23-32 item 4).** The timed tests print p50 and p95 and not the longest of the 20 cancel trials. ADR-018 item 3 says that the maximum is always reported, so this is a departure from it. No run is made for it. From now on every timed cell of this group prints it; Amendment 2 of piece P-B's form says so for its runs.
- **The pool's limit of leases** is not exercised by the "beside" cells: every lease opens its own database in memory, and the statement runs on a second handle of the file. Both gates find that account right by the pool's code. The test says only that the statement runs on a second handle, and asserts nothing about the pool; `kernel/RESULTS.md` says that the limit is not exercised.
- **The timed test was corrected twice before the series.** fd813345d1309849162dc180dacf532092831386: the near quarter of the extent. 73de59225952b664aeeb2f2da296bac100562ce5: one uncounted run in every cell, a line for the first batch alone, only a real batch timed, and a cancel asked for and never seen counted as a lower bound. The series was not started before them (ADV-2026-12-23-23).
- **"Beside the statement" was the statement started again and again.** In the four cells of the series on a tile beside the statement, the test started the statement again and again on a second handle of S for as long as the tile's first batch took. It did so since its first commit, 291101fb364712a45aba9b69c729b202cce008a1. One worker report of the build named the loop in its table, on main before the series ran, and nobody named it as a difference from the form. The advisor ruled twice on this test, in ADV-2026-12-23-21 and ADV-2026-12-23-23, without reading that report or the block of the cell (ADV-2026-12-23-28).
- **The stop.** The rule of §6 was met in three of those cells, and it stands as met. The cells with one statement started once (Amendment 2) ran once, at 88515cf696c655ec94ab2e218030b0b354d838e7. In the four cells on S the rule was not met; the tile came later by 8.102 to 12.201 ms at p50 and by 6.362 to 19.085 ms at p95. In the two cells on P and BF it was met: later by 60.844 and 76.050 ms at p50, by 77.920 and 72.347 ms at p95. The whole table stands in `kernel/RESULTS.md`.
- **What it decided for P-B:** a plan that has tiles to fetch cancels a running statement, and the statement is asked again when the map is at rest (ADV-2026-12-23-26 item 5; ADV-2026-12-23-29 items 1 and 5). It is Amendment 2 of that piece's form, committed at 2245ef6b4eeea35223866666d46d876a44b6fd47.
- **The lease after the end.** The figures of (c) and (d) stand in the same section, with the sentence that the second figure of (c) and the figure of (d) are near zero by the order of the code and time the asking loop. The engine gives the lease back before its own consumer sees any end.
- **The lease after a cancel.** Both gates answer that a request made at once after a cancel can be refused, on one path. The data plane answers a CANCEL frame at once, and the producer may then still hold the lease; a request made at once after it can be refused at its ticket for want of a connection when the other leases are taken. The shell cancels a stream by the control plane's `cancel` and does not wait for the stream to end, so the same refusal can meet it there. It is so for a tile today and is not new with this piece. The first series' figures, p95 7.700 ms on P and 23.097 ms on BA, are the 19th of 20 values and bound the engine's part alone (ADV-2026-12-23-29 item 3; ADV-2026-12-23-32 item 5). PLAN node `a-request-refused-for-want-of-a-connection-what-the-shell-does-and-shows`, graded S3 by ADV-2026-12-23-35 item 6, takes what the shell does and shows then.
- **The interrupt panic of the database crate.** Both gates: at the fetch it is caught and becomes the cancelled end. By the code and its place in the log, the line in the log of the second run came from a tile's stream on P, cancelled after its first batch. The reviewer cannot say whether the crate could panic in two other places, where nothing catches it; by both gates' reading such an end is a named failure and never a completed read.
- **The human's four terms (ADV-2026-12-22-13 item 2),** each by both gates: no command added or removed, holds; no file under `capabilities/` changed, holds; the member reaches only rows of a file already open, under the same filter checks, holds; nothing changes in who may connect to the data channel or how a consumer is admitted, holds.
- **ADR-038 is accepted** by ADV-2026-12-23-32 item 7, from the commit that carries its status line, a1d9ed8a5a4720230191f0f7680c5e14dfa06f38.
- **The merge** is as §2.9, §8 and §10 say it: together with piece P-B, after its gates. Item 8 of ADV-2026-12-23-32 had let this piece merge first; ADV-2026-12-23-39 item 2 withdraws it, so there is no departure. The status line of ADR-038 is ruled again after P-B's build gates.
- **Still to come before a user meets it:** the human's sight of the new refusal's message, with piece P-B.
- **Checks at c17a51f84:** the engine's suite, format and clippy ran green at 1c0ecb986, the commit under the main-in, by the worker's report; no file of the engine changed after it. The shell's type check, build and tests ran green with main taken in. At d63d2fc16 the reviewer ran the tests it names, and read the worker's logs of the workspace's suites, format, clippy and the shell's tests and build, all green. The ten mutations the reviewer made again were red as named; all 22 of the table are in the worker's three reports. At c17a51f84 the reviewer ran the engine's whole suite, the kernel target `unplaced_rows_skp`, format, and clippy on the engine's tests, all green, and saw M23 and M24 red again. M23 turns its test red in the small case, where the test stops, so the case across the chunks is not itself seen red; a print showed that it crosses them, in 49 chunks. No macOS machine has run this branch at its last commits; that job is owed at the head that merges (ADV-2026-12-23-39 item 3).
- **Gates:** `state/consults/gates/2026-12-23-covering-piece-p-a-build-gate-reviewer.md` and `state/consults/gates/2026-12-23-covering-piece-p-a-build-gate-architect.md`, both PASS WITH NOTES. **Reports of the build:** the worker's and the testers' files under `state/consults/gates/`, each beginning `2026-12-23-covering-piece-p-a-`.
