# Piece P-A: the places both form gates correct, both wordings side by side

*Made by the custodian by a script from the two filed form-gate reports of 2026-12-22 and the form text both gates read (25479 bytes, sha256 5a4aff875f081c566ccb941d9b99417d2f5821dc577d027f4044bfe4dfb86315). It judges nothing and chooses nothing. "Architect N" is pair N of the architect's report; "reviewer N" is pair N of the reviewer's. Two pairs share a place when they touch the same line of the form.*

The architect proposes 31 pairs, the reviewer 24. Shared places: 15.

- Only the architect's: 3, 7, 8, 11, 13, 16, 18, 19, 21, 25, 26, 27, 28, 29, 30, 31.
- Only the reviewer's: 14, 15, 16, 18, 20, 21, 23, 24.

## Place 1 (architect 1; reviewer 1)

The form as both read it:

```
- C1. The statement returns every first-kind row the filter keeps, and no other row.
```

The architect's new text:

```
- C1. The statement selects every first-kind row the filter keeps, and no other row. At a completed end each selected row was delivered, left out by a guard, counted, or not reached because of the limit. A NULL or negative id, or one feature over the batch ceiling, ends the stream by name instead.
```

The reviewer's new text:

```
- C1. The statement's text selects every first-kind row the filter keeps, and no other row. Of those rows the stream delivers each one whose geometry passes the guards of 2.2 and decodes, up to the row limit.
```

## Place 2 (architect 2; reviewer 2)

The form as both read it:

```
- C2. With an area over the whole file, it misses no row that has a geometry, before P-C and after.
```

The architect's new text:

```
- C2. Take an area that contains every stored box that is finite and in order. Every row the filter keeps then meets the condition of the area's statement, of this statement, or of both, before P-C and after. Where both end completed, a row is in neither answer only by this statement's guards, its count or its limit.
```

The reviewer's new text:

```
- C2. Where a query with an area over the whole file ends complete and the statement did not stop at its row limit, the two together miss no row the filter keeps whose geometry passes the guards of 2.2 and decodes, before P-C and after.
```

## Place 3 (architect 4; reviewer 3)

The form as both read it:

```
| C2 | an id in neither set in U2 |
```

The architect's new text:

```
| C2 | an id in neither set in U2 that is not a guarded or a counted row of its fixture |
```

The reviewer's new text:

```
| C2 | an id in neither set in U2, other than the ids the test lists beforehand as left out by a guard or counted |
```

## Place 4 (architect 5; reviewer 5)

The form as both read it:

```
- *Before P-C:* a tile under main's clause may also return some first-kind rows, for example an inverted box that passes the comparisons. Such a row can come from both. Repeats are then the holder's to drop by id, which P-B states and proves. None is lost: C2 holds with either clause.
```

The architect's new text:

```
- *Before P-C:* a tile under main's clause may also return some first-kind rows, for example an inverted box that passes the comparisons. Such a row can come from both. Repeats are then the holder's to drop by id, which P-B states and proves. No row falls between the two conditions: C2 holds with either clause.
```

The reviewer's new text, in place of this part: `None is lost: C2 holds with either clause.` (its code marks shown as apostrophes):

```
No row C2 speaks of is lost: it holds with either clause.
```

## Place 5 (architect 6; reviewer 19)

The form as both read it:

```
- **`StreamPlan` gains one private field:** the row limit of this statement. It is `None` on every other plan, and `Some` is what puts `produce` in counted mode.
```

The architect's new text:

```
- **`StreamPlan` gains one private field:** the row limit of this statement. It is `None` on every other plan, and `Some` is what puts `produce` in counted mode.
- **`compact_attribute_retention`** is true for this plan when a projection is given, as for `stream_projected_with_cancel`, and false without one. The doc and code comments that name that entry as the only one are corrected.
```

The reviewer's new text:

```
- **`StreamPlan` gains one private field:** the row limit of this statement. It is `None` on every other plan, and `Some` is what puts `produce` in counted mode. The plan's other values are those of the live entries: `IndexUse::Off`, `RowOrdering::Unordered`, the default batch policy, `report_bounds` false, and `compact_attribute_retention` true where a projection is given. The field's doc, which says one plan alone sets the last, is corrected.
```

## Place 6 (architect 9; reviewer 17)

The form as both read it:

```
- `lib.rs`: `open_unplaced_rows_stream` beside `open_engine_stream`; `EngineSource::completion` reads the stats' outcome.
```

The architect's new text:

```
- `lib.rs`: `open_unplaced_rows_stream` beside `open_engine_stream`; `EngineSource::completion` reads the stats' outcome.
- **This statement's clean end is always code 6,** also when both facts are zero. `EngineSource` knows that it was opened for this statement. If the stream ends and the stats hold no outcome, which is what a producer that died leaves, `next_into` gives a failure through `EngineError::InternalInconsistency` and never a plain end. The detail's words are the advisor's. No ordinary input reaches this branch: M21 is its proof.
```

The reviewer's new text, in place of this part: `'EngineSource::completion' reads the stats' outcome.` (its code marks shown as apostrophes):

```
`EngineSource::completion` reads the stats' outcome. Where a stream of this statement ends with no outcome and no error, `EngineSource` ends it as a failure by name, never as code 0.
```

## Place 7 (architect 10; reviewer 12)

The form as both read it:

```
- `skp.rs`: `viewport_query_mint` chooses between the two by the member. A request with the member true and an area is refused before any lease or ticket, by a new `skp.*` code. The code and its text are open point 8. Filter and projection admission are the same calls, in the same order.
```

The architect's new text:

```
- `skp.rs`: `viewport_query_mint` chooses between the two by the member. Filter and projection admission are the same calls, in the same order.
- **An area with the member** is refused as `skp.unplaced_rows_with_bbox`, with no fields. It is the first check of `build_viewport_query`: before the projection, the filter, a lease of either class and the ticket. The words, proposed by the architect at the form gate and ruled by the advisor before the code: "refused: `unplaced_rows` is true and `bbox` is not null. This read takes no area, so `bbox` must be null when `unplaced_rows` is true." A `bbox_crs` beside a null `bbox` is not read, as today.
```

The reviewer's new text, in place of this part: `A request with the member true and an area is refused before any lease or ticket, by a new 'skp.*' code. The code and its text are open point 8. Filter and projection admission are the same calls, in the same order.` (its code marks shown as apostrophes):

```
A request with the member true and an area is refused after `require_live` and before `build_viewport_query`, so before any lease or ticket. Proposed code: `skp.unplaced_rows_with_area`, with no fields. Proposed text, for the advisor to rule as a fence before code (ADV-2026-12-22-14 item 3, point 8): "[P6 placeholder] refused: unplaced_rows is true and bbox is not null. unplaced_rows asks for the rows whose stored bounding box is missing, not finite or out of order, and those rows are not chosen by an area. To request them, use bbox: null." Filter and projection admission are the same calls, in the same order.
```

## Place 8 (architect 12; reviewer 6)

The form as both read it:

```
All fixtures on both sides change in the commit that changes the literal: `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`, the twelve `v0-*.json` files, `fixtures.rs`, the conformance README, and the shell's four test files. The fixture that names the next unsupported version moves to `skp/0.20`.
```

The architect's new text:

```
All fixtures on both sides change in the commit that changes the literal: `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`, the twelve `v0-*.json` files, `fixtures.rs`, the conformance README, and the shell's four test files. The fixture that names the next unsupported version moves to `skp/0.20`.

Three more files hold an exact list of the request's members and change in the same commit: `skp/__tests__/fixtures.test.ts` (three lists), `console/renderTruth.test.ts` (`REQUEST_KEY_SETS`) and `e2e/console.mjs` (`stepHexlim`), with its passage in `e2e/README.md`. No unit suite reads the e2e list. Its step HEXLIM' runs in P-B's app run.
```

The reviewer's new text:

```
All fixtures on both sides change in the commit that changes the literal: `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`, the twelve `v0-*.json` files, `fixtures.rs`, the conformance README, and the shell's four test files. The fixture that names the next unsupported version moves to `skp/0.20`. Three more shell files hold the exact list of the request's members and take the new one in the same commit: `src/console/renderTruth.test.ts` (`REQUEST_KEY_SETS`), `src/skp/__tests__/fixtures.test.ts` (three lists) and `e2e/console.mjs` (`expectedKeys`).
```

## Place 9 (architect 14; reviewer 13)

The form as both read it:

```
- **Commit order in the range:** this form; ADR-038 and the Note; the data plane; the engine; then the control plane, kernel and shell literal together; then the timed series and its record.
```

The architect's new text:

```
- **Commit order in the range:** this form; ADR-038, Proposed; the data plane; the engine; then the control plane, kernel and shell literal together; then the timed series and its record.
- **The Note for ADR-034** is committed in P-A's range only once P-B's committed form names the test that holds its clause on what the count may not imply (ADV-2026-12-22-14 item 5). Until then it is not in the range, and P-A's closing amendment waits for it.
```

The reviewer's new text:

```
- **Commit order in the range:** this form; ADR-038, Proposed; the data plane; the engine; then the control plane, kernel and shell literal together; then the timed series and its record. The Note for ADR-034 is committed in this range only once P-B's form names the test that holds the Note's clause 4 (ADV-2026-12-22-14 item 5).
```

## Place 10 (architect 15; reviewer 4)

The form as both read it:

```
| U2 | `an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_no_row_with_a_geometry` | absent |
```

The architect's new text:

```
| U2 | `an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_only_the_guarded_and_counted_rows` (below the limit; the missing ids equal a list written in the test) | absent |
```

The reviewer's new text:

```
| U2 | `an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_no_row_that_decodes` (every row the area's own query reads decodes; the ids left out by a guard or counted are listed beforehand) | absent |
```

## Place 11 (architect 17; reviewer 22)

The form as both read it:

```
| U10 | `a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs` | absent |
```

The architect's new text:

```
| U10 | `a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs` (the next stream's `connection_facts().physical_id` differs from the stopped one's, and its rows are right) | absent |
```

The reviewer's new text:

```
| U10 | `a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs` (the next stream's `connection_facts` name another physical connection) | absent |
```

## Place 12 (architect 20; reviewer 11)

The form as both read it:

```
- P2. Every test green on main stays green with no change but the one-line member and the literal.
```

The architect's new text:

```
- P2. Every test green on main stays green with no change but the member, in requests and in the exact member lists of §2.6, and the literal.
```

The reviewer's new text:

```
- P2. Every test green on main stays green with no change but the one-line member, the literal, and the member's name in the three shell files that list the request's members (2.6).
```

## Place 13 (architect 22; reviewer 7)

The form as both read it:

```
| shell tests: RefusalBlock, admitDataset, saveProject, client | 4 | 46 |
```

The architect's new text:

```
| shell tests: RefusalBlock, admitDataset, saveProject, client 46; fixtures.test.ts, renderTruth.test.ts, e2e/console.mjs 14 | 7 | 60 |
```

The reviewer's new text:

```
| shell tests: RefusalBlock, admitDataset, saveProject, client 46; renderTruth, fixtures, e2e/console.mjs 6 | 7 | 52 |
```

## Place 14 (architect 23; reviewer 8, reviewer 9)

The form as both read it:

```
| **Tests** | **42** | **1,601** |
| **Documents:** ADR-038 110, ADR-034 22, docs/README.md 2, kernel/RESULTS.md 60 | **4** | **194** |
| **Total** | **63** | **2,418** |
```

The architect's new text:

```
| **Tests** | **45** | **1,705** |
| **Documents:** ADR-038 110, ADR-034 22, docs/README.md 2, kernel/RESULTS.md 60, protocol/data-plane/README.md 10, frontends/shell/e2e/README.md 4 | **6** | **208** |
| **Total** | **68** | **2,536** |
```

The reviewer's new text:

```
| **Tests** | **45** | **1,607** |
```

The reviewer's new text:

```
| **Total** | **66** | **2,424** |
```

## Place 15 (architect 24; reviewer 10)

The form as both read it:

```
**Ceilings:** product 750 lines, tests 1,900, files 66. Over any of them is class 8, and this section is not edited.
```

The architect's new text:

```
**Ceilings:** product 750 lines, tests 2,000, files 72. Over any of them is class 8, and this section is not edited.
```

The reviewer's new text, in place of this part: `**Ceilings:** product 750 lines, tests 1,900, files 66.` (its code marks shown as apostrophes):

```
**Ceilings:** product 750 lines, tests 1,900, files 70.
```
