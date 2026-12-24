VERDICT: ONE LIST — piece P-A: pairs 44, blocking 39; from the architect's 31: used 16, merged 15, left out 0; from the reviewer's 24: used 8, merged 14, left out 2; places where a fact gave way 11; tests 29; mutations 22; timed cells 6; files 68; lines 2,536; ruled texts found true yes (one clause of ADR-038's text is true only once the Note is in the same range); points for the advisor 3

REPORT PATH: state/consults/gates/2026-12-22-covering-piece-p-a-the-one-joined-list-architect.md

Read at main fe42488c98f6ee9a0a6384fd64d20121fe93189b, by the brief's word; I have no shell. I computed no hash and checked by eye, not by script, that each OLD stands once. Every outcome of a test or a mutation below is a PREDICTION.

"Used" means the pair stands alone at its place. "Merged" means both gates' pairs meet there. Five pairs come from no gate: J16, J42 and J44 enter rulings; J5 and J22 close a contradiction. 15 shared places + 16 + 8 + 5 = 44.

Every choice of ADV-2026-12-22-35 item 2 could be carried out as it says.

# Places where a fact gave way

| # | Pair | What gave way | To what |
|---|---|---|---|
| 1 | J3 | Both gates' C2: neither says the area's own query may carry a `limit`. `build_sql` appends it as `LIMIT n` and the stream then ends plainly complete | C2 speaks of an area query that gave no `limit` (my addition) |
| 2 | J11 | The reviewer: the next query that needs a connection opens a new one | Only one that finds no idle connection, by the reviewer's own step 10 |
| 3 | J13, J38 | The reviewer: the data plane's README needs one line and stays outside §7 | The architect: it is in §7, 10 lines |
| 4 | J14 | The architect: no outcome is what a producer that died leaves | Only one that died before it set the outcome |
| 5 | J15 | The architect: the check is the first inside `build_viewport_query`; the last sentences of the architect's words. The reviewer: the code `skp.unplaced_rows_with_area` | The ruled place, code and words. The two places give the same order; the reviewer's is used |
| 6 | J19 | Both gates left `skp/0.20` in the line | No number (ADV-2026-12-22-29 item 2) |
| 7 | J21 | The reviewer: the Note's clause 4 | Clause 5, as ruled |
| 8 | J32 | Both gates' P2: neither names the tests inside `stream.rs` and `skp.rs` that call `produce` and `wrap_for_data_plane` directly | One more exception (my addition). No file is added |
| 9 | J37 | The reviewer: 6 lines for the three member lists | The architect: 14. Both are estimates |
| 10 | J38 | The reviewer: tests 1,607, total 66 / 2,424 | 1,705 and 68 / 2,536. The reviewer has neither K6 nor the two READMEs |
| 11 | J39 | The reviewer: tests 1,900, files 70 | 2,000 and 72 |

# The table of the fifty-five

**Architect:**

| Pair | In | How | Pair | In | How |
|---|---|---|---|---|---|
| 1 | J2 | merged | 17 | J26 | merged |
| 2 | J3 | merged | 18 | J27 | used |
| 3 | J4 | used | 19 | J28 | used |
| 4 | J6 | merged | 20 | J32 | merged |
| 5 | J7 | merged | 21 | J36 | used |
| 6 | J8 | merged | 22 | J37 | merged |
| 7 | J10 | used | 23 | J38 | merged |
| 8 | J12 | used | 24 | J39 | merged |
| 9 | J14 | merged | 25 | J31 | used |
| 10 | J15 | merged | 26 | J41 | used |
| 11 | J17 | used | 27 | J43 | used |
| 12 | J19 | merged | 28 | J33 | used |
| 13 | J20 | used | 29 | J30 | used |
| 14 | J21 | merged | 30 | J40 | used |
| 15 | J23 | merged | 31 | J13 | used |
| 16 | J24 | used | | | |

**Reviewer:**

| Pair | In | How | Pair | In | How |
|---|---|---|---|---|---|
| 1 | J2 | merged | 13 | J21 | merged |
| 2 | J3 | merged | 14 | J1 | used |
| 3 | J6 | merged | 15 | J29 | used |
| 4 | J23 | merged | 16 | J35 | used |
| 5 | J7 | merged | 17 | J14 | merged |
| 6 | J19 | merged | 18 | J18 | used |
| 7 | J37 | merged | 19 | J8 | merged |
| 8 | J38 | merged (its 45 files stand) | 20 | J9 | used |
| 9 | J38's place | **left out**: both of its figures lack K6 and the two READMEs | 21 | J25 | used |
| 10 | J39's place | **left out**: a ceiling of 70 leaves two files over the counted 68; choice 1 gives the ceiling to the architect | 22 | J26 | merged |
| 11 | J32 | merged | 23 | J11 | used |
| 12 | J15 | merged | 24 | J34 | used |

# The pairs

**J1** — Authority line; from architect –, reviewer 14. BLOCKING. ADV-2026-12-22-29 and -35 are added because the form now cites them. Both must be on main when the form is committed.
OLD
```
- **Authority:** ADV-2026-12-17-09, ADV-2026-12-21-10 and ADV-2026-12-22-08, by item; ADR-034 Decision 4.
```
NEW
```
- **Authority:** ADV-2026-12-17-09, ADV-2026-12-21-10, ADV-2026-12-22-08, ADV-2026-12-22-14, ADV-2026-12-22-29 and ADV-2026-12-22-35, by item; ADR-034 Decision 4.
```

**J2** — §1, C1; from architect 1, reviewer 1. BLOCKING. The reviewer's fact put in: what the stream delivers.
OLD
```
- C1. The statement returns every first-kind row the filter keeps, and no other row.
```
NEW
```
- C1. The statement's text selects every first-kind row the filter keeps, and no other row. At a completed end each selected row was delivered, left out by a guard, counted, or not reached because of the limit. So each one whose geometry passes the guards of 2.2 and decodes was delivered, up to the limit. A NULL or negative id, or one feature over the batch ceiling, ends the stream by name instead.
```

**J3** — §1, C2; from architect 2, reviewer 2. BLOCKING.
OLD
```
- C2. With an area over the whole file, it misses no row that has a geometry, before P-C and after.
```
NEW
```
- C2. Take a query with an area that contains every stored box that is finite and in order. Every row the filter keeps then meets the condition of the area's statement, of this statement, or of both, before P-C and after. Where both end completed and the area's query gave no `limit`, a row is in neither answer only by this statement's guards, its count or its limit.
```

**J4** — §1, C7; from architect 3, reviewer –. BLOCKING.
OLD
```
- C7. The statement is cancellable like every other stream, and holds one lease of class `Stream`.
```
NEW
```
- C7. The statement is cancellable like every other stream, and holds one lease of class `Stream`. With a filter, the mint first takes and gives back one lease of class `Admission`, as for every filtered query.
```

**J5** — §1, C1's falsifier; from architect –, reviewer –. BLOCKING. It closes a contradiction: with C1 as in J2, a guarded or counted row of §3's fixture would falsify C1 with no fault, as the reviewer's B1 says of C2.
OLD
```
| C1 | a first-kind row absent, or a sound row present, in U1, U3 or U4 |
```
NEW
```
| C1 | in U1, U3 or U4: a sound row present, or a first-kind row absent that is not a guarded or a counted row of its fixture, by the list the test holds beforehand |
```

**J6** — §1, C2's falsifier; from architect 4, reviewer 3. BLOCKING. The reviewer's fact put in: the list is held beforehand.
OLD
```
| C2 | an id in neither set in U2 |
```
NEW
```
| C2 | an id in neither set in U2 that is not a guarded or a counted row of its fixture, by the list the test holds beforehand |
```

**J7** — §2.1, before P-C; from architect 5, reviewer 5. BLOCKING.
OLD
```
- *Before P-C:* a tile under main's clause may also return some first-kind rows, for example an inverted box that passes the comparisons. Such a row can come from both. Repeats are then the holder's to drop by id, which P-B states and proves. None is lost: C2 holds with either clause.
```
NEW
```
- *Before P-C:* a tile under main's clause may also return some first-kind rows, for example an inverted box that passes the comparisons. Such a row can come from both. Repeats are then the holder's to drop by id, which P-B states and proves. No row falls between the two conditions: C2 holds with either clause.
```

**J8** — §2.2, the plan; from architect 6, reviewer 19. BLOCKING. The reviewer's facts put in: the plan's other values.
OLD
```
- **`StreamPlan` gains one private field:** the row limit of this statement. It is `None` on every other plan, and `Some` is what puts `produce` in counted mode.
```
NEW
```
- **`StreamPlan` gains one private field:** the row limit of this statement. It is `None` on every other plan, and `Some` is what puts `produce` in counted mode. The plan's other values are those of the live entries: `IndexUse::Off`, `RowOrdering::Unordered`, the default batch policy and `report_bounds` false.
- **`compact_attribute_retention`** is true for this plan when a projection is given, as for `stream_projected_with_cancel`, and false without one. The doc and code comments that name that entry as the only one are corrected.
```

**J9** — §2.2, the guards; from architect –, reviewer 20. NOT BLOCKING.
OLD
```
  2. the guards: a NULL geometry, under `MIN_DECODABLE_WKB_BYTES` (21) bytes, or equal to `EMPTY_POINT_WKB_LE` or `EMPTY_POINT_WKB_BE`. The row is left out, and the attribute run is cut;
```
NEW
```
  2. the guards: a NULL geometry (tested before `binary_value`, which answers a NULL with `EngineError::Wkb`), under `MIN_DECODABLE_WKB_BYTES` (21) bytes, or equal to `EMPTY_POINT_WKB_LE` or `EMPTY_POINT_WKB_BE`. The three constants are new; their bytes are those of the earlier covering form's §7. The row is left out, and the attribute run is cut;
```

**J10** — §2.2, the counted refusals; from architect 7, reviewer –. BLOCKING.
OLD
```
  5. `push_wkb`. `EngineError::Wkb` adds one to the count and cuts the attribute run. Any other error returns.
```
NEW
```
  5. `push_wkb`. `EngineError::Wkb` adds one to the count and cuts the attribute run. Any other error returns. The 31 refusals counted, and the 11 causes that stop the stream, are the two tables of part 2 of state/drafts/2026-12-22-covering-value-fault-piece-p-a-the-carrier-with-the-file-statement-and-its-count-form-architect-draft.md, at main fe42488c; U5 takes its rows from the first by number.
```

**J11** — §2.2, at the limit; from architect –, reviewer 23. NOT BLOCKING. Narrowed to a query that finds no idle connection.
OLD
```
- **At the limit** the batch in hand is flushed and `produce` returns `Ok`. The closure then drops the lease instead of returning the connection as healthy. A result closed before its end has no health proof here, and the rule for errors is followed.
```
NEW
```
- **At the limit** the batch in hand is flushed and `produce` returns `Ok`. The closure then drops the lease instead of returning the connection as healthy. A result closed before its end has no health proof here, and the rule for errors is followed. The next query that finds no idle connection then opens and sets up a new one, a cost not measured.
```

**J12** — §2.2, no usable covering; from architect 8, reviewer –. BLOCKING.
OLD
```
- **Refused by name** as `NoCoveringBbox`, with the same detail as an area query, before any lease.
```
NEW
```
- **Refused by name** as `NoCoveringBbox`, with the same detail as an area query, before any `Stream` lease. With a filter, the filter's admission has by then taken and given back its `Admission` lease, as for an area query.
```

**J13** — §2.4, the README; from architect 31, reviewer –. BLOCKING.
OLD
```
- `SUBPROTOCOL` stays `spatial-dp.v0` (ADR-038).
```
NEW
```
- `SUBPROTOCOL` stays `spatial-dp.v0` (ADR-038).
- `protocol/data-plane/README.md` says that a completed end is code 0 or, where the source gives a completion, code 6.
```

**J14** — §2.5, the counted end; from architect 9, reviewer 17. BLOCKING. The ruled detail is in the fence.
OLD
```
- `lib.rs`: `open_unplaced_rows_stream` beside `open_engine_stream`; `EngineSource::completion` reads the stats' outcome.
```
NEW
````
- `lib.rs`: `open_unplaced_rows_stream` beside `open_engine_stream`; `EngineSource::completion` reads the stats' outcome.
- **This statement's clean end is always code 6,** also when both facts are zero. `EngineSource` knows that it was opened for this statement. If the stream ends with no error and the stats hold no outcome, which is what a producer that died before it set one leaves, `next_into` gives a failure by name through `EngineError::InternalInconsistency`, never a plain end and never code 0. The failure's detail is the advisor's text (ADV-2026-12-22-35 item 4), with no line break at the end:

```
the read ended without its count of unread rows
```

No ordinary input reaches this branch: M21 is its proof.

````

**J15** — §2.5, the refusal of an area with the member; from architect 10, reviewer 12. BLOCKING. The ruled code, place and words. This is the one place that words the order of checks.
OLD
```
- `skp.rs`: `viewport_query_mint` chooses between the two by the member. A request with the member true and an area is refused before any lease or ticket, by a new `skp.*` code. The code and its text are open point 8. Filter and projection admission are the same calls, in the same order.
```
NEW
````
- `skp.rs`: `viewport_query_mint` chooses between the two by the member. Filter and projection admission are the same calls, in the same order.
- **An area with the member** is refused as `skp.unplaced_rows_with_bbox`, with no fields. The check stands after `require_live` and before `build_viewport_query`: after the check that the file is open, and before the projection, the filter, a lease of either class and the ticket. This order is worded here only. A `bbox_crs` beside a null `bbox` is not read, as today. The words are the advisor's (ADV-2026-12-22-35 item 3), with no line break at the end:

```
refused: `unplaced_rows` is true and `bbox` is not null. `unplaced_rows` asks for the rows whose stored bounding box is missing, not finite or out of order, and those rows are not chosen by an area. To request them, send `bbox` as null.
```

In the code the placeholder mark of a string the human has not yet seen stands before these words, as the standing practice for a new refusal has it. The mark is no part of the fence.

````

**J16** — §2.6, the member and the literal; from architect –, reviewer –; ADV-2026-12-22-29 item 2. BLOCKING.
OLD
```
- `ViewportQueryRequest` gains `unplaced_rows: bool`, always present. `SKP_VERSION` becomes the next literal: `skp/0.19` at this pin.
```
NEW
```
- `ViewportQueryRequest` gains `unplaced_rows: bool`, always present. `SKP_VERSION` takes the next literal free on main when the pull request last takes main in before its merge (ADV-2026-12-22-29 item 2). This form names no number. Until then the branch carries the next one free at its own base. If the number moves later, the literal and every fixture move in one commit.
```

**J17** — §2.6, SKP-V0.md; from architect 11, reviewer –. BLOCKING.
OLD
```
- SKP-V0.md: §1's request; the literal in §4 item 3; a §8 entry that says the data plane does change; the terminal's code 6.
```
NEW
```
- SKP-V0.md: §1's request; the literal in §4 item 3 and in every later section that names the current one; the new refusal beside the protocol-level codes; a §8 entry that says the data plane does change; the terminal's code 6.
```

**J18** — §2.6, old side and new side; from architect –, reviewer 18. NOT BLOCKING.
OLD
```
| new reader, code 0 | as today |
```
NEW
```
| new reader, code 0 | as today for every other request; for a request with the member true it is a fault, never a complete answer |
```

**J19** — §2.6, the fixtures and the member lists; from architect 12, reviewer 6. BLOCKING. The reviewer's facts put in: `expectedKeys`, and that it goes red only when the app runs.
OLD
```
All fixtures on both sides change in the commit that changes the literal: `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`, the twelve `v0-*.json` files, `fixtures.rs`, the conformance README, and the shell's four test files. The fixture that names the next unsupported version moves to `skp/0.20`.
```
NEW
```
All fixtures on both sides change in the commit that changes the literal: `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`, the twelve `v0-*.json` files, `fixtures.rs`, the conformance README, and the shell's four test files. The fixture that names the next unsupported version moves to the number after the literal.

Three more shell files hold an exact list of the request's members and change in the same commit: `src/skp/__tests__/fixtures.test.ts` (three lists), `src/console/renderTruth.test.ts` (`REQUEST_KEY_SETS`) and `e2e/console.mjs` (`expectedKeys` in `stepHexlim`), with its passage in `e2e/README.md`. No unit suite reads the e2e list: it goes red only when the app runs. Its step HEXLIM' runs in P-B's app run.
```

**J20** — §2.7, the lease; from architect 13, reviewer –. BLOCKING.
OLD
```
- **Lease:** one `Stream`-class lease, held from the mint, one of `MAX_STREAM_CONNECTIONS` (4). A fifth is refused, never queued.
```
NEW
```
- **Lease:** one `Stream`-class lease, held from the mint, one of `MAX_STREAM_CONNECTIONS` (4). A fifth is refused, never queued. With a filter, one `Admission`-class lease comes first and is given back before the `Stream` lease. ADR-033 and kernel/README.md size both classes for three tiles and one baseline. P-B, which issues the statement beside them, states how it stays within both and corrects kernel/README.md.
```

**J21** — §2.9, the order of commits; from architect 14, reviewer 13. BLOCKING. ADV-2026-12-22-35 items 5 and 6 entered. That the build gates wait too follows from §2.9's first point.
OLD
```
- **Commit order in the range:** this form; ADR-038 and the Note; the data plane; the engine; then the control plane, kernel and shell literal together; then the timed series and its record.
```
NEW
```
- **Commit order in the range:** this form; ADR-038, Proposed; the data plane; the engine; then the control plane, kernel and shell literal together; then the timed series and its record.
- **ADR-038** is the text ADV-2026-12-22-35 item 5 names: 4264 bytes, sha256 d86c416c3afecc8b03cf2dca847e60142857477eb06e956d3989f3f7ef5838ed. Its status is ruled after P-A's build gates.
- **The Note for ADR-034** is the text of ADV-2026-12-22-35 item 6: 1849 bytes, sha256 467e8bfb93e6367ee2a007129f536e279cb62d013f85a12c73c399fea1d2cbba. It names this form's path, governance/forms/engine/COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md. It is committed in P-A's range, after ADR-038, only once P-B's committed form names the test that holds its clause 5, on what the count may not imply (ADV-2026-12-22-14 item 5, as ADV-2026-12-22-35 item 6 reads it). Until then it is not in the range, and P-A's last commit, its build gates and its closing amendment wait for it.
```

**J22** — §4, U1; from architect –, reviewer –. BLOCKING. It goes with J5; without it the test's name says more than its fixture gives.
OLD
```
| U1 | `the_unplaced_rows_statement_returns_every_first_kind_row_and_no_other` (double, float, decimal and integer members where the type can hold the form) | absent |
```
NEW
```
| U1 | `the_unplaced_rows_statement_returns_every_first_kind_row_and_no_other` (double, float, decimal and integer members where the type can hold the form; the ids left out by a guard or counted are listed beforehand) | absent |
```

**J23** — §4, U2; from architect 15, reviewer 4. BLOCKING. The architect's facts put in: below the limit, and the missing ids equal the list.
OLD
```
| U2 | `an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_no_row_with_a_geometry` | absent |
```
NEW
```
| U2 | `an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_no_row_that_decodes` (below the limit; every row the area's own query reads decodes; the ids left out by a guard or counted are listed beforehand, and the ids in neither set equal that list) | absent |
```

**J24** — §4, U8; from architect 16, reviewer –. BLOCKING.
OLD
```
| U8 | `a_failure_that_is_not_a_decoders_refusal_stops_the_unplaced_rows_by_name` (a NULL id; a feature over the ceiling) | absent |
```
NEW
```
| U8 | `a_failure_that_is_not_a_decoders_refusal_stops_the_unplaced_rows_by_name` (a NULL id; a negative id; a NULL id on a row a guard would leave out, since ids are read a chunk at a time before the guards; a feature over the ceiling) | absent |
```

**J25** — §4, U9; from architect –, reviewer 21. NOT BLOCKING.
OLD
```
| U9 | `the_row_limit_stops_the_unplaced_rows_and_says_so_and_a_file_of_exactly_the_limit_does_not` (small request limits, and the constant's value) | absent |
```
NEW
```
| U9 | `the_row_limit_stops_the_unplaced_rows_and_says_so_and_a_file_of_exactly_the_limit_does_not` (small request limits, with guarded rows before the limit; the constant's value; and the effective limit for a request below, at and above it) | absent |
```

**J26** — §4, U10; from architect 17, reviewer 22. BLOCKING. The architect's facts put in: `physical_id`, and the next stream's rows are right.
OLD
```
| U10 | `a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs` | absent |
```
NEW
```
| U10 | `a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs` (the next stream's `connection_facts` name another physical connection, by `physical_id`, and its rows are right) | absent |
```

**J27** — §4, K1; from architect 18, reviewer –. BLOCKING.
OLD
```
| K1 | `the_unplaced_rows_and_their_count_arrive_through_a_ticket_and_a_real_socket` | absent |
```
NEW
```
| K1 | `the_unplaced_rows_and_their_count_arrive_through_a_ticket_and_a_real_socket` (a file with counted rows; the same with a small limit; and a file with no first-kind row, whose end is code 6 with both facts zero and no batch) | absent |
```

**J28** — §4, K3; from architect 19, reviewer –. BLOCKING. My addition: the test compares the ruled code and words.
OLD
```
| K3 | `unplaced_rows_with_an_area_are_refused_by_name_before_any_ticket` | absent |
```
NEW
```
| K3 | `unplaced_rows_with_an_area_are_refused_by_name_before_any_ticket` (the code and words of 2.5; also with an unknown column and a filter that is not admitted in the same request: the answer is this refusal, so it comes first) | absent |
```

**J29** — §4, K4; from architect –, reviewer 15. BLOCKING.
OLD
```
| K4 | `cancelling_an_unplaced_rows_ticket_ends_it_cancelled_with_no_count` | absent |
```
NEW
```
| K4 | `cancelling_an_unplaced_rows_ticket_ends_it_cancelled_with_no_count` (by the SKP `cancel`: code 2 with the engine's cancelled text, as every ticket's stream ends today; by a CANCEL frame: code 1; never code 0 or 6) | absent |
```

**J30** — §4, K6, the case ADR-004 Amendment 4 owes; from architect 29, reviewer –. BLOCKING.
OLD
```
| K5 | `a_reader_that_gives_no_credit_holds_the_unplaced_rows_lease_and_a_cancel_frees_it` | absent |
```
NEW
```
| K5 | `a_reader_that_gives_no_credit_holds_the_unplaced_rows_lease_and_a_cancel_frees_it` | absent |
| K6 | `wire_bytes_invariant_holds_for_the_unplaced_rows_case_too`, in `kernel/tests/wire_bytes_invariant.rs`: every frame, the counted terminal included, is the same with tracing on and off (ADR-004 Amendment 4) | absent |
```

**J31** — §4, the mutations; from architect 25, reviewer –. BLOCKING.
OLD
```
| M20 | a serde default put on the member | S1 |
```
NEW
```
| M20 | a serde default put on the member | S1 |
| M21 | the outcome not set at the clean end | U9, and K1 by the failure of 2.5, never by code 0 |
| M22 | the completion given only while no trace runs | K6 |
```

**J32** — §5, P2; from architect 20, reviewer 11. BLOCKING.
OLD
```
- P2. Every test green on main stays green with no change but the one-line member and the literal.
```
NEW
```
- P2. Every test green on main stays green with no change but the one-line member, the literal, the member's name in the three shell files that list the request's members (2.6), and an argument where a test inside `stream.rs` or `skp.rs` calls a crate-private function that gains one.
```

**J33** — §6, before the closing amendment; from architect 28, reviewer –. BLOCKING.
OLD
```
**Before the closing amendment:** the workspace tests, clippy and fmt; the shell's tests and build; the 20 mutations, each with its changed line in the report; `verify-cites`; the generated ADR index.
```
NEW
```
**Before the closing amendment:** the workspace tests, clippy and fmt; the shell's tests and build; the 22 mutations, each with its changed line in the report; `verify-cites`; the generated ADR index.
```

**J34** — §6, the timed series; from architect –, reviewer 24. NOT BLOCKING.
OLD
```
**The timed series R1,** by a tester, in a release build at P-A's last commit, inside one shared hold, warm cache, 20 trials, p50 and p95, recorded in `kernel/RESULTS.md`. No docs/08 claim is made from it.
```
NEW
```
**The timed series R1,** by a tester, in a release build at P-A's last commit before the series' record, after one uncounted run of each cell, inside one shared hold, warm cache, 20 trials, p50 and p95, recorded in `kernel/RESULTS.md`. No docs/08 claim is made from it.
```

**J35** — §6, the cancel cell; from architect –, reviewer 16. BLOCKING.
OLD
```
| cancel on P and BA, during the read | cancel requested, to cancel observed (ADR-018) | p95 at or above 100 ms |
```
NEW
```
| cancel on P and BA, requested at half of the same series' p50 drain of that file, counted from the call of the entry; a trial whose stream ended before the request is reported and made again | cancel requested, to cancel observed (ADR-018) | p95 at or above 100 ms |
```

**J36** — §7, the kernel test files; from architect 21, reviewer –. BLOCKING.
OLD
```
| the member in 17 kernel test files, and in two product files' tests | 17 | 30 |
```
NEW
```
| the member in 17 kernel test files, and in two product files' tests; K6 in one of the 17, wire_bytes_invariant.rs, 90 | 17 | 120 |
```

**J37** — §7, the shell tests; from architect 22, reviewer 7. BLOCKING.
OLD
```
| shell tests: RefusalBlock, admitDataset, saveProject, client | 4 | 46 |
```
NEW
```
| shell tests: RefusalBlock, admitDataset, saveProject, client 46; fixtures.test.ts, renderTruth.test.ts, e2e/console.mjs 14 | 7 | 60 |
```

**J38** — §7, the sums; from architect 23, reviewer 8. BLOCKING.
OLD
```
| **Tests** | **42** | **1,601** |
| **Documents:** ADR-038 110, ADR-034 22, docs/README.md 2, kernel/RESULTS.md 60 | **4** | **194** |
| **Total** | **63** | **2,418** |
```
NEW
```
| **Tests** | **45** | **1,705** |
| **Documents:** ADR-038 110, ADR-034 22, docs/README.md 2, kernel/RESULTS.md 60, protocol/data-plane/README.md 10, frontends/shell/e2e/README.md 4 | **6** | **208** |
| **Total** | **68** | **2,536** |
```

**J39** — §7, the ceilings; from architect 24, reviewer –. BLOCKING.
OLD
```
**Ceilings:** product 750 lines, tests 1,900, files 66. Over any of them is class 8, and this section is not edited.
```
NEW
```
**Ceilings:** product 750 lines, tests 2,000, files 72. Over any of them is class 8, and this section is not edited.
```

**J40** — §8, line 2; from architect 30, reviewer –. BLOCKING.
OLD
```
2. A count or a limit fact on a terminal that is not a clean end.
```
NEW
```
2. A count or a limit fact on a terminal that is not a clean end, or a clean end of this statement sent as code 0.
```

**J41** — §9, what each gate says; from architect 26, reviewer –. BLOCKING.
OLD
```
- **Each form gate says in so many words,** for docs/09, for the data plane's admission under ADR-019 and ADR-020, and for the page's calls, commands and `capabilities/`, whether this piece changes it (ADV-2026-12-21-10 item 4).
```
NEW
```
- **Each of the four gates says in so many words,** for docs/09, for the data plane's admission under ADR-019 and ADR-020, and for the page's calls, commands and `capabilities/`, whether this piece changes it (ADV-2026-12-21-10 item 4). It also says whether each term of ADV-2026-12-22-13 item 2 holds, once the human's word on it is filed (ADV-2026-12-22-14 item 8).
```

**J42** — §9, the form's own answer; from architect –, reviewer –; ADV-2026-12-22-35 items 8 and 9, with the reviewer's step 16 fact of one new refusal. BLOCKING.
OLD
```
- **This form's own answer:** nothing; nothing; the shape of the existing `viewport_query` request changes, with no command and no capabilities file. The piece therefore goes to the human before any code.
```
NEW
```
- **This form's own answer:** nothing; nothing; the existing `viewport_query` request takes one new member, always present, and can meet one new refusal, with no command added or removed and no file under `capabilities/` changed. The piece therefore goes to the human before any code: no worker is dispatched before the human's word on ADV-2026-12-22-13 is filed (ADV-2026-12-22-35 item 9).
```

**J43** — §10, the merge order; from architect 27, reviewer –. BLOCKING.
OLD
```
- **Merge order:** P-A and P-B together; item 90's node before P-C; P-C last. No state on main is worse than today's: after P-A and P-B, tiles still leave rows out, and the statement brings them.
```
NEW
```
- **Merge order:** P-A and P-B together; item 90's node before P-C; P-C last. No state on main leaves out a row that is brought today: after P-A and P-B, tiles still leave rows out, and the statement brings those it can read. The cost is one more read of the file and one more of the four stream connections while it runs, so a tile may be refused that would run today. P-B states how it keeps that small.
```

**J44** — §10, KNOWN-LIMITATIONS; from architect –, reviewer –; ADV-2026-12-22-35 item 7. BLOCKING.
OLD
```
- **KNOWN-LIMITATIONS, named and not worded,** landing in P-B's range where a user can first meet the change: items 31, 90, 105 and 56, and one new item (the row limit, and the geometries left out without a count). Items 8, 9, 28, 58 and 104 are unchanged.
```
NEW
```
- **KNOWN-LIMITATIONS, named and not worded,** landing in P-B's range where a user can first meet the change: items 31, 90, 105 and 56, and one new item (the row limit, and the geometries left out without a count). Items 8, 9, 28, 58 and 104 are unchanged. P-A's worker touches neither item 31 nor item 56: both are the human's wording, and their sentences go to the human in one draft before P-B merges (ADV-2026-12-22-35 item 7).
```

# The sums, counted again from the joined text

| What | Count | From |
|---|---|---|
| Tests | **29** | U1–U15 (15); V1, V2, D1, S1 (4); D2, D3 (2); K1–K6 (6); T1; R1 |
| Mutations | **22** | M1–M22 |
| Timed cells | **6** | three drains, the tile, the cancel, the lease |
| Product | **17 files, 623 lines** | 242 + 132 + 106 + 115 + 28 |
| Tests | **45 files, 1,705 lines** | files 2 + 1 + 1 + 17 + 17 + 7; lines 750 + 300 + 110 + 150 + 120 + 215 + 60 |
| Documents | **6 files, 208 lines** | 110 + 22 + 2 + 60 + 10 + 4 |
| Total | **68 files, 2,536 lines** | 17 + 45 + 6; 623 + 1,705 + 208 |
| Ceilings | product 750, tests 2,000, files 72 | J39 |

The line counts are estimates.

# The joined form read once from first line to last

**Contradictions, each closed by its pair:**

| Contradiction | Closed by |
|---|---|
| C1's falsifier and U1's name against C1 as corrected | J5, J22 |
| C2 against an area query that carries a `limit` | J3 |
| P2 against the tests that call `produce` and `wrap_for_data_plane` directly | J32 |
| §2.9's first point (the build gates read to P-A's last commit) against a Note that comes late | J21 |
| "At P-A's last commit" against a record that is itself a later commit | J34 |
| A number for the literal in two places | J16, J19 |
| "Before any lease" in two places, against the filter's admission lease | J12, J15 |

I found no contradiction left open.

**Left as it stands, not a contradiction:**
- §11 reads "*(Opens empty, append-only.)*". No pair touches it.
- The reviewer's N10 is for the build's brief: bytes of 21 or more in U5; how U8 gets a NULL id.
- The reviewer's step 4: a covering member that is not a number type fails by name. It has no pair and loses no row in silence.

# The ruled texts against the joined design

- **The refusal's words:** each clause holds. "send `bbox` as null" is true of this check: such a request passes it. It can still meet the other checks, as any request can.
- **The failure's detail:** true. The channel closed with no error, and the stats hold no outcome.
- **ADR-038's text:** every decision holds. Its Context says the Note "extends this". That is true only once the Note is in the range. J21 keeps P-A's build gates behind that, so the text is true when they read it.
- **The Note:** clauses 1 to 4, 6 and 7 are true of the design. Clause 5 is a rule that P-B's named test holds.

# What the reviewer should read narrowly

- **J15:** whether "send `bbox` as null" is true of the request then accepted (asked by ADV-2026-12-22-35 item 3); the place after `require_live`; the sentence on the mark.
- **J3, J32:** my two additions to what both gates wrote.
- **J5, J22:** the two pairs that close C1's falsifier.
- **J14 with J31:** the rule of F5, and what M21 turns red.
- **J16, J19:** that no number is left, and that a later move of the literal is covered.
- **J21:** the sizes, the hashes, the path and clause 5, against the ruling.
- **J23, J26:** your words with the architect's facts put in.
- **J11:** your sentence narrowed by your own step 10.
- **J36 to J39:** the sums.

# Points for the advisor

None needs an answer before the form is committed.

1. **P-A's build gates wait for P-B's committed form.** This follows from ADV-2026-12-22-14 item 5 together with §2.9. P-B's form should be drafted while P-A is built.
2. **Two owner's indexes are in neither gate's file list.** engine/README.md lists the module's stream entries and says of itself "Updated in the PR of every piece that changes what a pointer points to." kernel/README.md has a list of the same kind. I did not add them, since choice 1 gives the file list as the gates left it. P-B edits kernel/README.md in the same pull request, so P-B's form can name both. If P-A takes engine/README.md, the count is 69, inside the ceiling of 72.
3. **The failure's detail and the placeholder mark.** The ruling speaks of the mark only for the refusal. The product code's `InternalInconsistency` details that my search showed on main carry no mark, so J14 says nothing of one.

# Files read

**Whole, in D:/wt-data/pa-join-1222/a/:** form-pa.md, gate-architect.md, gate-reviewer.md, side-by-side.md, adv-35.md, adv-14.md, adv-13-draft.md.

**In D:/wt/read-main-fe42488c:**
- whole: protocol/data-plane/src/pump.rs, kernel/tests/wire_bytes_invariant.rs;
- in part: engine/src/stream.rs; kernel/src/skp.rs and lib.rs; engine/README.md; protocol/data-plane/README.md; the shell's fixtures.test.ts, renderTruth.test.ts and e2e/README.md; the architect's draft of P-A (its first line to the start of part 3);
- by search only: engine/src/error.rs and wkb.rs; protocol/data-plane/src/adapter_ws.rs and server.rs; protocol/skp/src/v0/error.rs; kernel/tests/skp_admission.rs; the shell's e2e/console.mjs; ADR-004 and ADR-034; the earlier covering form; kernel/README.md; and the holders of the literal, the member and the codes.

**In the main checkout:** ADV-2026-12-22-29, whole, because the fe42488c checkout does not hold it.

# What I did not read

- The trial's report; Section D of lead-data's draft; P-B's and P-C's forms.
- SKP-V0.md, beyond search lines; KNOWN-LIMITATIONS.md; the rest of the files above.

# Departures from the brief

- I opened one file outside the two folders named: ADV-2026-12-22-29.
- Five pairs come from no gate, and J3, J28 and J32 hold additions of mine. Each is marked at its pair.
- The NEW blocks of J14 and J15 end with an empty line, so that the list goes on after the fence.
- I did not time the work.

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's joined list of both form gates' corrections for piece P-A, ordered by ADV-2026-12-22-35 item 2, as it arrived, its lines without the two-space indent the message frame adds (35744 bytes, sha256 e2d97ef2a98b59768e67bc6d0095f2dae6308677943e94c6516b158c319a06cc). The custodian checked by script that each of the forty-four old blocks stands once in the form text both gates read and that no two pairs name one line. The reviewer's narrow read follows, then the form's one commit.*
