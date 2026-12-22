VERDICT: FAIL — the form for piece P-A before its commit, reviewer: bytes equal yes; ruling items entered 14 of 16; facts hold 7 of 7; the statement returns the first-kind rows and no other yes, 37,973 cases; refusals counted by me 31 and 11, equal to the draft's yes; a count lost, doubled or misplaced no; the counted terminal only on a clean end yes; tests decidable 25 of 28; mutations turn their tests red 20 of 20; claims without a test 0; the literal's places complete no; stop values right yes; sums add up yes; ADR-038 clauses untrue 2; the Note's clauses untrue 2; corrections proposed 24; posture (a) nothing (b) nothing (c) one member on the existing `viewport_query` request, no command, no `capabilities/` file; the terms of the draft for the human hold yes

Reviewed: main @ fe42488c98f6ee9a0a6384fd64d20121fe93189b, with form-pa.md (25,479 B, sha256 5a4aff87…6315). All that is said of code not yet written is a prediction. My files are under D:/wt-data/pa-fgate-1222/r/.

The FAIL is for sentences, tables and one missing proposal. The design stands. The 24 pairs below close every form finding, and no redesign is needed.

# Findings

## Blocking the commit of the form

**B1. Correctness. C2 promises more than the design gives, and C1's wording invites the same reading.**
- C2 says no row that has a geometry is missed. Four kinds of row are in neither set:
  - a first-kind row with a geometry under 21 bytes;
  - an empty Point;
  - a counted (refused) row;
  - a row past the limit.
- A tile that stops at a sound-box row it cannot read also loses rows.
- C2's falsifier, "an id in neither set in U2", is therefore met by ordinary use with no fault. U2 on §3's own fixture would be red by design.
- Closed by pairs 1 to 5.

**B2. Evidence. The places that must change with the new member are not all listed.** §2.6 and §7 miss three shell files that hold the exact list of the request's members. Each goes red when the member lands:
- `frontends/shell/src/console/renderTruth.test.ts`, `REQUEST_KEY_SETS.viewport_query`;
- `frontends/shell/src/skp/__tests__/fixtures.test.ts`, three `assertExactKeys` lists;
- `frontends/shell/e2e/console.mjs`, `expectedKeys`. It goes red only when the e2e suite is run.

With them the count is 66 files, exactly at §7's ceiling of 66. Closed by pairs 6 to 11.

**B3. Evidence. ADV-2026-12-22-14 item 3, point 8, is not entered.** The architect was to propose the refusal's words in the form with a clause check. §2.5 still says "open point 8". My proposal is pair 12, with its clause check at step 14. The words are the advisor's to rule.

**B4. Evidence. §2.9 contradicts ADV-2026-12-22-14 item 5.** It puts the Note second in the commit order with no condition. The ruling commits the Note only once P-B's form names the test for clause 4. Closed by pair 13. Pair 14 adds the ruling to the Authority line.

**B5. Evidence. K4 is not decidable as written.** "Ends it cancelled" has two outcomes today:
- an SKP `cancel` ends in code 2 with the engine's cancelled text (`kernel/tests/skp_admission.rs` asserts it);
- a CANCEL frame ends in code 1.

Closed by pair 15.

**B6. Evidence. §6's cancel cell has no definite start.** On P and BA "during the read" has no mark. P returns no row, so no batch tells the test that reading has begun, and a cancel sent after the end would be no measurement. Closed by pair 16.

## Not blocking, to be fixed with the same commit

- **N1. Correctness, small.** The place of the area refusal. `build_viewport_query` runs filter admission, which takes an admission lease. "Before any lease" is true only if the check stands after `require_live` and before that call. In pair 12.
- **N2. Correctness, small; no ordinary use reaches it.** If the producer thread panics, its channel closes and the end reads as clean. For this statement there is then no outcome, so code 0 would be sent. Part 7 of the draft calls that a fault, but the form does not. Pairs 17 and 18.
- **N3. Documentation.** The new plan's other values are not stated. The one that matters is `compact_attribute_retention`, whose doc says one plan alone sets it. Pair 19.
- **N4. Documentation.** The three guard constants do not exist in the code on main, and the form gives neither bytes nor source. `binary_value` answers a NULL with `EngineError::Wkb`, so the NULL guard must stand before it. Pair 20.
- **N5. Evidence, small.** The rule "the smaller of it and the request's limit" is reached by no test above 100,000. M12 needs guarded rows in U9's file. M13 needs U10 to read the next connection's identity. Pairs 21 and 22.
- **N6. Documentation.** At the limit the connection is discarded, so the next query opens and sets up a new one. The form does not say so. Pair 23.
- **N7. Evidence, small.** The series is run "at P-A's last commit", but its own record is a later commit of the range. The trial timed from just before the statement was prepared; the series times the whole entry, which includes setting up a cold connection. One uncounted run removes that. Pair 24.
- **N8. Architecture.** ADR-034 Decision 4 speaks of a row of a *type* the engine does not read. The statement also counts damaged bytes. ADR-038's Context and the Note's clause 1 present that as Decision 4's own content. Words at step 14.
- **N9. Architecture.** The Note's clause 6 leaves O2 wholly open. This statement answers O2 for itself: a MultiPolygon row in a file that declares only Polygon is counted. Words at step 14.
- **N10. Documentation, for the brief of the build.**
  - U5 needs blobs of 21 bytes or more. At natural size, zero rings, zero parts and an empty line are 9 to 18 bytes and meet the guard first.
  - U8's NULL id needs a 64-bit id column under a declared mapping with `skip_uniqueness_check`, which only the engine API offers.
  - `column_u64` reads the whole chunk first. A bad id on a guarded row, or past the limit in the same chunk, therefore also ends the stream.
- **N11. Documentation.** `protocol/data-plane/README.md` describes how a stream ends. No sentence there becomes untrue, but it will not mention code 6. One line in the build is enough; the file is not in §7.

# The steps

**1. Bytes (r-01.txt).** form-pa.md is 25,479 B, its hash is the brief's, it has no CR, and it stands whole and once in the draft. No difference. Code pins at 3e6e5ffc hold: nothing outside state, governance and site differs from it to fe42488c.

**2. ADV-2026-12-22-14: 14 of 16** (the fourteen points, item 6 and item 8).

| Entered | Where |
|---|---|
| point 1 | §9 |
| point 2 | §2.6 |
| points 3 and 4 | §2.2, §2.8 |
| point 5 | gaps in §5; §10; Note clause 2 |
| points 6 and 14 | U8 |
| point 7 | §2.4 |
| points 9, 10 and 13 | §7, §2.9, §6 |
| point 11 | nothing to correct |
| item 6 | §2.6 |
| item 8 | §9 |

- Not entered: point 8 (B3) and point 12 (B4).
- Item 4: no place in the form or in ADR-038's draft gives the status to the human. Only the draft's part 9, point 11, does, and that is outside both. No pair.

**3. Facts: 7 of 7 hold.**
- F1: `build_sql`. F2: `produce`. F3: the two `push_wkb`. F4: `EngineSource::next_into`, the pump and `drive`. F5: `TERMINAL_KINDS`.
- F6: `prepare_float_filter`, and ADR-021's Note of 2026-12-20, whose heading limits it to a statement with an area.
- F7: `judge_covering`. Its parenthesis names one of three unusable cases. The others are an absent path and a path that cannot be addressed.

**4. The statement (r-04.txt).**
- 2.1's text equals Section D's version B and the trial's `B.sql`: 390 B, sha256 aa622518…cc38.
- 37,973 boxes under three-valued logic with DuckDB's order for NaN: 20,737 double, 14,642 float, 1,297 integer, 1,297 decimal. They include a NULL struct, NULL, NaN, both infinities, minus zero, equal ends, and inversion on one or both axes.
- Wrong set: 0. It is the exact complement of P-C's six conditions; rows in both: 0. With a whole-file area, rows in neither: 0, under P-C's clause and under main's. Under main's clause 11,874 boxes are in both, the repeats 2.1 states.
- By member type:
  - Double and float: an infinity minus itself is NaN, so the row is kept. This is in the trial, whose fixture holds both infinities.
  - Integer and decimal: `m - m` is 0 at every width, so there is no overflow.
  - A member that is not a number type, such as text, has no subtraction. By reading, the statement then fails by name. The open does not check member types, and the form does not mention it. No row is lost in silence.

**5. Counted mode, by reading.** No count is lost, doubled or put on a wrong end, and no row takes another's attributes. `push_attr_run` with an empty run does nothing.

| Case | Result |
|---|---|
| first row refused | empty run, then the start moves on |
| last row of a batch refused | the batch may be cut by that row's size; no loss |
| every row refused | no batch, the count is kept |
| refused row just before the limit | counted, and it uses one of the n |
| limit met exactly at the end | not said |
| request limit 0 | said only if a passing row exists |
| request limit below, at or above 100,000 | the smaller one |
| attribute run open at the limit | must be closed before the last flush; "the batch in hand is flushed" covers it |

**6. Refusals.**
- *Disclosure:* a print of the draft had put its list on my screen before my own count.
- wkb.rs has 31 `Err(EngineError::Wkb` sites: Reader 4, Polygon 4, read_ring 2, MultiPolygon 7, Point 4, read_line 1, LineString 3, MultiLineString 6.
- The draft's 31 is reached another way. It leaves out the empty blob, which the guard makes unreachable, and counts `read_line`'s site twice. The totals agree and no reachable refusal is missing.
- Stops: 11 when prepare, execute and fetch are one, as in the draft.
- Not `EngineError::Wkb`: none from the decoders. The other way round, `binary_value`'s NULL is `Wkb` and comes from no decoder (N4).
- Hidden by a guard: see N10. "The bytes end early" cannot be met under the Point encoding past the guard.

**7. Rollback.** Only the two polygon builders keep partial values. Truncating the offset and coordinate vectors to their entry lengths is enough at every refusal point. `PolygonBuilder` pushes its geometry offset before the trailing-bytes check; `MultiPolygonBuilder` pushes it after. The other users are `stream.rs`, `geoarrow.rs` and unit tests in `envelope.rs`. None rests on what remains after a refusal.

**8. Data plane.**
- *Ask once:* true of every path. The pump breaks at `None`, and that is the only product call of the trait's `next_into`.
- *After a failure or source change:* not sent, because `next_into` gives an error first.
- *After a cancel:* `discard_queued` gives `ProducerFailed`. If only the completion is left when an SKP cancel arrives, code 6 may still go out, as code 0 does today. Every batch was then delivered, so it is true.
- *Twice:* no. *Lost:* only where the transport fails or the cancel wins.
- *Session end:* the same as the owner's cancel.
- *Readers of code 6:* the shell gives "unknown terminal code" and a decode failure; the canvas probe calls it malformed; the kernel and data-plane tests compare codes; the bake-off page talks to its own server. Safe in all.

**9. Control plane (r-09-literals.txt).** Rows 1 to 3 of the side table are true; row 4 needs pair 18. The literal's count equals §7's: 4 product files, 4 shell tests, 3 SKP sources, 17 fixtures with their test and README. `ViewportQueryRequest {` stands in 17 kernel test files and in two product files. Missing: B2's three files.

**10. The lease.** 2.7 is true. Unsaid: N6. The class slot is freed at once and the pool is not starved. The next query that finds no idle connection pays for a new one.

**11. Tests and mutations (r-11.txt).**
- 28 tests. No name is taken, except U15's, which one filed record already plans.
- Not decidable as written: U2 (B1), K4 (B5) and R1's cancel cell (B6).
- 20 of 20 mutations turn a named test red, by the assertion the table implies: ids for M1 to M4, offsets and coordinates for M5 and M6, attributes for M7 and M8, the terminal or outcome for M9 to M18, the refusal for M19 and M20. M12 and M13 need N5's conditions.
- Reached by no test and not declared: the smaller-of-two rule above 100,000, and N2's case.
- Falsifier met with no fault: C2's only.

**12. Series (r-12.txt, r-13.txt).**
- From the per-trial tables: p95 30.890, 250.632 and 521.246; BA's p50 438.904. The stops are 61.8, 501.3 and 1,563.8. Right.
- The trial's own tiles would not meet the tile stop: one tile 92.517 alone and 113.080 beside B, 1.22 times but 20.6 ms; three tiles 116.459 and 114.986.
- §0's quote of ADV-2026-12-22-08 item 4 is byte for byte. Its limits stand wherever the gain is spoken of (§0, §1, §8 line 11).
- "Lease held" ends at `PRODUCER_FINISHED`, which includes the source's check after the read. It is only reported, so it blocks nothing.

**13. Sums (r-13.txt).** All add up: 17/623, 42/1,601, 4/194, 63/2,418. Outside the budget: B2's files. §8: lines 1, 2, 5, 6 and 7 are checked by tests; 3, 4, 8, 9 and 12 by the diff; 10 by the pull request's state; 11 and 13 by reading. All can be checked.

**14. Clauses.** None of these sentences is the human's wording.

*ADR-038.* The five decisions on the wire and on 5, 6 and 7 are true or are rules. To change:
- Untrue: "one of four failures". Codes 1 to 4 are one cancel and three failures. Words: "A stream on the data plane ends with one terminal: completed, cancelled, or one of three failures. A cancelled or failed end carries text." Check: `wire.rs` codes 0 to 4; `drive` gives each of the four its detail.
- Untrue: "ADR-034 Decision 4 allows a row that cannot be read to be counted and shown." Words: "ADR-034 Decision 4 allows a row of a type the engine does not read to be counted and shown; its Note takes the same treatment, for one statement, for a row whose bytes the decoder refuses." Check: Decision 4's heading and its (b); the Note's clause 1 as worded below.
- True only after P-B: "The shell's terminal kinds gain one". Words: "The shell's terminal kinds gain one with the piece that first asks for the statement (P-B)". Check: §2.6 changes no reader; the draft's part 7 gives the reader to P-B.

*The Note.* Clauses 2, 3 and 5 are true. Clause 4 is true only after P-B, as the draft says. To change:
- Heading: "open items O1 and O2, for one statement".
- Clause 1, untrue in two places: "once for a generation", which is once for an open file and its filter; and treatment (b) as Decision 4 has it. Words for its first two sentences: "One engine statement takes treatment (b): the one that reads the rows whose stored box is missing, not finite or out of order. A row it hands to the decoder and the decoder refuses is counted, whether its type is not read (Decision 4) or its bytes are damaged, which Decision 4 does not speak of, and the stream goes on." Check: the draft's refusals 5, 11, 18, 22 and 26 are types, the rest are bytes; how often it is asked for is P-B's.
- Clause 6, untrue for O2. Words: "Still open. O1 and O2 for every other statement." Check: refusal 5 is counted in a file that declares only Polygon.

*The refusal's words (pair 12):*
- "unplaced_rows is true and bbox is not null": the condition tested.
- "missing, not finite or out of order": the six terms (step 4).
- "not chosen by an area": the entry takes no area.
- "use bbox: null": that request is accepted.

It names nothing the map shows.

**15. KNOWN-LIMITATIONS.** With P-A alone: none becomes untrue, since no shell caller sends the member as true. With P-B:
- 90: that nothing says a feature was left out;
- 31: a row is counted and the stream goes on;
- 56: the number of streams the map can use;
- 105: one more read of the whole file under such a filter.

Items 8, 9, 28, 58 and 104 are unchanged. Whose words:
- **Item 31** is marked as the human's wording, by its source comment, approved in governance/forms/root/KNOWN-LIMITATIONS-UNDECLARED-BEHAVIOURS-AND-GRADED-ITEMS-PREREGISTRATION.md Amendment 2 (§A R-31), and edited in place since by the points and lines pieces. The sentence that becomes untrue, verbatim: "Nothing is skipped and no row is counted as unread: the stream ends at that row."
- **Item 56** is the human's, same form (§A R-56), except the spans its comment gives to the advisor. Verbatim, all the human's: "While the map fills it can use three tile streams at once, and beside them the untiled first look".
- Items 90 and 105 are the advisor's, by their comments.

Any change to 31 or 56 is therefore the human's to answer, in P-B.

**16. Posture, in so many words.**
- (a) The piece changes nothing docs/09 covers: no grant, listener, token, origin, telemetry or filter admission.
- (b) It changes nothing in how the data plane admits a consumer. ADR-020's origin and ADR-019's ticket, single redemption, expiry and ceilings stay. Only what a stream's end can carry changes.
- (c) The page may call the same commands. `viewport_query` takes one new yes/no member, always present, and the request can meet one new refusal. No command is added or removed, and no file under `capabilities/` changes.

The terms of draft ADV-2026-12-22-13 item 2, one by one:
- no command added or removed: holds;
- no `capabilities/` file: holds;
- only rows of a file already open, under the same filter checks: holds (`require_live`, then the same admission);
- nothing in who may connect or how a consumer is admitted: holds.

The draft does not mention the new refusal. That breaks no term.

# Corrections, exact pairs

The same bytes are in D:/wt-data/pa-fgate-1222/r/r-17-corrections.txt, 8,585 B, sha256 6a9758287a529591ec5c80d3bc053f32ca5856d88e956c1da444709c7e5552ce. The file is authoritative over this print. Each OLD is found once in form-pa.md (checked by r-17.mjs). Some OLDs are part of a line. The form with all pairs applied is r-17-form-after.md, 28,191 B, sha256 7c14799ad0111c636f6868e663a7ca795acf387d008cda14d1e1942424294c94. New sums: tests 45 / 1,607, total 66 / 2,424.

=== PAIR 1 (B1, C1)
--- OLD
- C1. The statement returns every first-kind row the filter keeps, and no other row.
--- NEW
- C1. The statement's text selects every first-kind row the filter keeps, and no other row. Of those rows the stream delivers each one whose geometry passes the guards of 2.2 and decodes, up to the row limit.
=== PAIR 2 (B1, C2)
--- OLD
- C2. With an area over the whole file, it misses no row that has a geometry, before P-C and after.
--- NEW
- C2. Where a query with an area over the whole file ends complete and the statement did not stop at its row limit, the two together miss no row the filter keeps whose geometry passes the guards of 2.2 and decodes, before P-C and after.
=== PAIR 3 (B1, C2's falsifier)
--- OLD
| C2 | an id in neither set in U2 |
--- NEW
| C2 | an id in neither set in U2, other than the ids the test lists beforehand as left out by a guard or counted |
=== PAIR 4 (B1, U2)
--- OLD
| U2 | `an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_no_row_with_a_geometry` | absent |
--- NEW
| U2 | `an_area_over_the_whole_file_and_the_unplaced_rows_together_miss_no_row_that_decodes` (every row the area's own query reads decodes; the ids left out by a guard or counted are listed beforehand) | absent |
=== PAIR 5 (B1, 2.1)
--- OLD
None is lost: C2 holds with either clause.
--- NEW
No row C2 speaks of is lost: it holds with either clause.
=== PAIR 6 (B2, 2.6)
--- OLD
All fixtures on both sides change in the commit that changes the literal: `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`, the twelve `v0-*.json` files, `fixtures.rs`, the conformance README, and the shell's four test files. The fixture that names the next unsupported version moves to `skp/0.20`.
--- NEW
All fixtures on both sides change in the commit that changes the literal: `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`, the twelve `v0-*.json` files, `fixtures.rs`, the conformance README, and the shell's four test files. The fixture that names the next unsupported version moves to `skp/0.20`. Three more shell files hold the exact list of the request's members and take the new one in the same commit: `src/console/renderTruth.test.ts` (`REQUEST_KEY_SETS`), `src/skp/__tests__/fixtures.test.ts` (three lists) and `e2e/console.mjs` (`expectedKeys`).
=== PAIR 7 (B2, §7)
--- OLD
| shell tests: RefusalBlock, admitDataset, saveProject, client | 4 | 46 |
--- NEW
| shell tests: RefusalBlock, admitDataset, saveProject, client 46; renderTruth, fixtures, e2e/console.mjs 6 | 7 | 52 |
=== PAIR 8 (B2, §7)
--- OLD
| **Tests** | **42** | **1,601** |
--- NEW
| **Tests** | **45** | **1,607** |
=== PAIR 9 (B2, §7)
--- OLD
| **Total** | **63** | **2,418** |
--- NEW
| **Total** | **66** | **2,424** |
=== PAIR 10 (B2, §7)
--- OLD
**Ceilings:** product 750 lines, tests 1,900, files 66.
--- NEW
**Ceilings:** product 750 lines, tests 1,900, files 70.
=== PAIR 11 (B2, P2)
--- OLD
- P2. Every test green on main stays green with no change but the one-line member and the literal.
--- NEW
- P2. Every test green on main stays green with no change but the one-line member, the literal, and the member's name in the three shell files that list the request's members (2.6).
=== PAIR 12 (B3 and N1, 2.5)
--- OLD
A request with the member true and an area is refused before any lease or ticket, by a new `skp.*` code. The code and its text are open point 8. Filter and projection admission are the same calls, in the same order.
--- NEW
A request with the member true and an area is refused after `require_live` and before `build_viewport_query`, so before any lease or ticket. Proposed code: `skp.unplaced_rows_with_area`, with no fields. Proposed text, for the advisor to rule as a fence before code (ADV-2026-12-22-14 item 3, point 8): "[P6 placeholder] refused: unplaced_rows is true and bbox is not null. unplaced_rows asks for the rows whose stored bounding box is missing, not finite or out of order, and those rows are not chosen by an area. To request them, use bbox: null." Filter and projection admission are the same calls, in the same order.
=== PAIR 13 (B4, 2.9)
--- OLD
- **Commit order in the range:** this form; ADR-038 and the Note; the data plane; the engine; then the control plane, kernel and shell literal together; then the timed series and its record.
--- NEW
- **Commit order in the range:** this form; ADR-038, Proposed; the data plane; the engine; then the control plane, kernel and shell literal together; then the timed series and its record. The Note for ADR-034 is committed in this range only once P-B's form names the test that holds the Note's clause 4 (ADV-2026-12-22-14 item 5).
=== PAIR 14 (B4, Authority)
--- OLD
- **Authority:** ADV-2026-12-17-09, ADV-2026-12-21-10 and ADV-2026-12-22-08, by item; ADR-034 Decision 4.
--- NEW
- **Authority:** ADV-2026-12-17-09, ADV-2026-12-21-10, ADV-2026-12-22-08 and ADV-2026-12-22-14, by item; ADR-034 Decision 4.
=== PAIR 15 (B5, K4)
--- OLD
| K4 | `cancelling_an_unplaced_rows_ticket_ends_it_cancelled_with_no_count` | absent |
--- NEW
| K4 | `cancelling_an_unplaced_rows_ticket_ends_it_cancelled_with_no_count` (by the SKP `cancel`: code 2 with the engine's cancelled text, as every ticket's stream ends today; by a CANCEL frame: code 1; never code 0 or 6) | absent |
=== PAIR 16 (B6, §6)
--- OLD
| cancel on P and BA, during the read | cancel requested, to cancel observed (ADR-018) | p95 at or above 100 ms |
--- NEW
| cancel on P and BA, requested at half of the same series' p50 drain of that file, counted from the call of the entry; a trial whose stream ended before the request is reported and made again | cancel requested, to cancel observed (ADR-018) | p95 at or above 100 ms |
=== PAIR 17 (N2, 2.5)
--- OLD
`EngineSource::completion` reads the stats' outcome.
--- NEW
`EngineSource::completion` reads the stats' outcome. Where a stream of this statement ends with no outcome and no error, `EngineSource` ends it as a failure by name, never as code 0.
=== PAIR 18 (N2, 2.6)
--- OLD
| new reader, code 0 | as today |
--- NEW
| new reader, code 0 | as today for every other request; for a request with the member true it is a fault, never a complete answer |
=== PAIR 19 (N3, 2.2)
--- OLD
- **`StreamPlan` gains one private field:** the row limit of this statement. It is `None` on every other plan, and `Some` is what puts `produce` in counted mode.
--- NEW
- **`StreamPlan` gains one private field:** the row limit of this statement. It is `None` on every other plan, and `Some` is what puts `produce` in counted mode. The plan's other values are those of the live entries: `IndexUse::Off`, `RowOrdering::Unordered`, the default batch policy, `report_bounds` false, and `compact_attribute_retention` true where a projection is given. The field's doc, which says one plan alone sets the last, is corrected.
=== PAIR 20 (N4, 2.2)
--- OLD
  2. the guards: a NULL geometry, under `MIN_DECODABLE_WKB_BYTES` (21) bytes, or equal to `EMPTY_POINT_WKB_LE` or `EMPTY_POINT_WKB_BE`. The row is left out, and the attribute run is cut;
--- NEW
  2. the guards: a NULL geometry (tested before `binary_value`, which answers a NULL with `EngineError::Wkb`), under `MIN_DECODABLE_WKB_BYTES` (21) bytes, or equal to `EMPTY_POINT_WKB_LE` or `EMPTY_POINT_WKB_BE`. The three constants are new; their bytes are those of the earlier covering form's §7. The row is left out, and the attribute run is cut;
=== PAIR 21 (N5, U9)
--- OLD
(small request limits, and the constant's value)
--- NEW
(small request limits, with guarded rows before the limit; the constant's value; and the effective limit for a request below, at and above it)
=== PAIR 22 (N5, U10)
--- OLD
| U10 | `a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs` | absent |
--- NEW
| U10 | `a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs` (the next stream's `connection_facts` name another physical connection) | absent |
=== PAIR 23 (N6, 2.2)
--- OLD
A result closed before its end has no health proof here, and the rule for errors is followed.
--- NEW
A result closed before its end has no health proof here, and the rule for errors is followed. The next query that needs a connection then opens and sets up a new one, a cost not measured.
=== PAIR 24 (N7, §6)
--- OLD
**The timed series R1,** by a tester, in a release build at P-A's last commit,
--- NEW
**The timed series R1,** by a tester, in a release build at P-A's last commit before the series' record, after one uncounted run of each cell,

# Files read, and not read

**Read, whole or in the parts named:**
- the form; the architect's draft, parts 1 to 9; ADV-2026-12-21-10, -22-08 and -22-14; the draft -22-13;
- Section D of lead-data's draft; the earlier covering form's §7;
- the trial's report (figures, terms, limits), its per-trial tables r4 and r6, and its probe in part;
- `engine/src` wkb.rs, and stream.rs (product part), pool.rs and dataset.rs in part;
- `protocol/data-plane` pump.rs, adapter_ws.rs, transport.rs and wire.rs; server.rs and its README in part;
- `kernel/src` lib.rs and skp.rs in part; `protocol/skp` commands.rs, error.rs and SKP-V0.md in part, with its fixtures;
- the shell's client, types, transport and the tests named above;
- ADR-019 and ADR-020 (their first parts), ADR-021 (headings and Notes) and ADR-034 (Decision, Acceptance); docs/09;
- KNOWN-LIMITATIONS items 31, 56, 90 and 105; items 8, 9, 28, 58 and 104 by heading, 8 whole.

**Not read:** the rest of the shell; the publish path beyond its plan; the r5 table; DuckDB's source; the architect's own gate of this form. Nothing was built or run except my Node and shell scripts.

**One note on conduct:** two prints exceeded the tool's limit and the tool saved a copy of each. I opened neither copy. I ran narrower prints instead.

REPORT PATH: state/consults/gates/2026-12-22-covering-piece-p-a-form-gate-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's form gate for piece P-A, as it arrived, its lines without the two-space indent the message frame adds (28009 bytes, sha256 821a41738ebf62e38938ae1ee165575eee25fee7567b2f243f540155a6d7419e). Its twenty-four pairs are set in here from the file it names as authoritative over its print, whose size and hash are those it gives; the custodian checked by script that each place they name is found once in the form's text. The form text it read is filed as a draft in ledger 1222g. Its corrections, its words for ADR-038 and for the Note of ADR-034 and its words for the new refusal are proposals: the advisor rules them with the architect's.*
