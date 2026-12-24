VERDICT: PASS WITH NOTES — covering P-A at d63d2fc16; the human's terms 4 of 4 hold; constitution kept; ADRs kept (1 note, ADR-018 item 3); ADR-038 9 of 9 hold; the Note 6 of 7 hold, clause 5 not yet built; sights clear by reading, 1 not visible to me (10); §2 holds; a row lost without a word none; the literal right; posture (a) changes nothing (b) changes nothing (c) changes, as the form says and no more; new ADR none beyond 038
Reviewed: cut/covering-unplaced-rows @ d63d2fc16f000b4e95a81e3792bd8de5541dc799, range 01998015ea3e686a9807ab581f9bb39f8eb6ba09...HEAD, three-dot, 17 commits.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-build-gate-architect.md

By AUTONOMY §22: Correctness, one finding, words of a doc comment only (F1; not the human's wording, so applied with no re-gate). Evidence, three notes, none blocking (F2, F3, F8). Documentation, four must-fix before the merge (F4 to F7). No finding changes what the code does.

I read only. I ran no test, script or hash. An outcome I did not read in a log or a report is called a prediction. I had rulings ADV-2026-12-23-26 to -29 as copies the custodian had checked by sha256.

---

# 1. The human's four terms (ADV-2026-12-22-13 item 2, as the form's Amendment 1 states them)

**Term 1, no command added or removed: holds.** The diff touches no Tauri command registration and no SKP command name. `viewport_query` keeps its name. The new functions (`Dataset::stream_unplaced_rows_with_cancel`, `open_unplaced_rows_stream`, `wrap_unplaced_rows_for_data_plane`) are a crate's public method and two `pub(crate)` functions, and none is a command.

**Term 2, no file under `capabilities/` changed: holds.** None of the 68 files in numstat.txt is under `capabilities/`.

**Term 3, the member reaches only rows of a file that is already open, under the same filter checks: holds.** In `SkpHost`'s `viewport_query` path the order is `require_live`, then the new refusal `skp.unplaced_rows_with_bbox`, then `build_viewport_query`, which admits columns and filter as before. Only then does `viewport_query_mint` branch on `req.unplaced_rows` and call `open_unplaced_rows_stream` on the same resolved dataset. The statement binds one value, the path of that open dataset (`build_unplaced_rows_sql`). The filter reaches it as an `AdmittedPredicate`, the same type as a tile's.

**Term 4, nothing changes in who may connect to the data channel or how a consumer is admitted: holds.** No line of the ticket, origin, session or token code is changed. The data plane gains one terminal kind and the ask for a completion, after admission and after the last batch.

---

# 2. The constitution

**docs/01: kept.**
- Principle 8 and what the user is told: the rows are counted and the count reaches the client typed. The shell does not ask yet, so the user of the app at this head is told nothing new. KNOWN-LIMITATIONS 31, 56 and 90 therefore stay true at this head.
- Principle 7, cancellable and streaming: `produce` polls the cancel flag at each chunk and each row, before the guards, so a run of left-out or counted rows can be cancelled. Progress is batches only. A long run of refused rows sends nothing until the end. That is the known progress debt of the protocol (SKP-V0 §4), not a new one.
- The canvas is not blocked: the read is on the producer thread, behind the bounded queue, and nothing in the shell waits on it at this head.
- No silent conversion: the statement carries no area, so no CRS question arises, and the envelope states the dataset's CRS as every stream does.

**docs/02: kept.** The engine owns the statement, the guards, the limit and the count. `protocol/data-plane` carries two facts it does not interpret (`Completion`, `Terminal::CompletedCounted`). The kernel wires the two. No arrow points the wrong way.

**docs/04: kept.** One new member, always present, no serde default; one new refusal without fields; one new terminal on the data plane. The literal moves from `skp/0.19` to `skp/0.20`, and the unsupported-future fixture moves with it. Nothing is exposed through MCP and no bulk data goes on the control plane.

**ADR-004: kept.** The new terminal is 10 binary bytes (`completed_counted_payload`). No JSON, no text and no new copy of a batch on the data path. K6 shows the frames equal with tracing on and off.

**Operation class (ADR-006): kept.** A pure read with no workspace change and no side effect.

**Roadmap (docs/07): no scope creep.** The piece is placed by PLAN and approved by the human.

---

# 3. The ADRs, clause by clause

**ADR-034, Decision 4 and its Acceptance: kept.** Treatment (b) is used for this one statement only, by the Note. Every other statement keeps (a): the arm that counts is guarded by `unplaced_rows_limit.is_some()`, every other plan sets `None`, and U14 and U15 hold the old behaviour. Decision 5 is kept: a refused row appends nothing to the builder (V2, and the atomic append in `wkb.rs`).

**ADR-018: kept, with one note (F8).** The cancel rows name their pair of instants, as item 1 asks. The end instant is the consumer's sight of `Cancelled`, which is after the lease is given back, so the figure is longer than the producer's own observation and not shorter. Item 3 asks for the maximum, and it is neither printed nor recorded. No docs/08 verdict is taken from the two cells.

**ADR-019: untouched.** It is Proposed and binds nothing. Nothing of the admission of a consumer is changed.

**ADR-020: kept.** Nothing of the ticket, origin or session code is changed.

**ADR-021 Decision 4: kept.** The predicate stands leftmost, verbatim, in one pair of parentheses, and the six terms are in one pair of their own after `AND`. V1 fixes the text and U3 the effect. M4 was red in both. The area setting of the Note of 2026-12-20 does not apply, because the statement has no area. A filter on a float column holding NaN goes the existing route (U4).

**ADR-033: kept.** One lease of the class stream, and before it one admission lease where there is a filter. Capacities are unchanged. Exhaustion is the existing typed refusal, given at the mint.

**ADR-010 rule 6: kept.** The limit is a declared public constant with its unit and with what it does not bound (`UNPLACED_ROWS_ROW_LIMIT`: 100,000 rows handed to the decoder, no bound on vertices). Reaching it is stated on the wire. See F7 for the protocol text.

**ADR-011:** not cited by the piece as settled, and not used here.

---

# 4. ADR-038, each clause for truth at HEAD

| Decision | At HEAD | Ground |
|---|---|---|
| 1, once, only at a clean end | holds | `record_unplaced_rows_outcome` stands just before `Ok(())`; the pump asks `completion()` only after `next_into` gave `None` |
| 2, code 6, 10 bytes, big-endian | holds | `completed_counted_payload`; D1 |
| 3, code 5 reserved, the shell's reader uses the place | holds | `TERMINAL_KINDS` in the shell's `wire.ts` has "SinkPoisoned" at index 5; D1 |
| 4, no statement, code 0 as before | holds | D2, K2 |
| 5, no other end carries one; one left unsent after a cancel is not completed | holds | D3, U11, U12, K4; `discard_queued` |
| 6, stated at every clean end; missing facts are a failure | holds | `EngineSource` with `counted`; K1's third case; the kernel's unit test |
| 7, the data plane does not interpret | holds | `pump.rs` passes the two values through |
| 8, results, not instrument surface | holds | K6 |
| 9, subprotocol name unchanged; an old reader never takes 6 as complete | holds | the shell's `decode` treats 6 as an unknown terminal and fails |

Nine of nine hold. The Consequences that speak of a client's reader become true only with P-B.

**A borderline case that I judge right.** An owner's cancel that lands after the producer has finished and after all batches are delivered can still end in code 6. The whole read was delivered, and code 0 behaves the same way today.

**What I would say to the advisor.** Nothing in the mechanism is open, and Accepted would close nothing too early there. Three points on the status text:
1. It must carry the sentence on a tile beside a running statement (ADV-2026-12-23-26).
2. The giving-way to tiles belongs to the client's use and not to this ADR. It should not be read as settled by it.
3. At P-A's head no reader of code 6 exists. I would accept only when P-B's reader exists on the same branch, or say in the status that the reader is still to come.

---

# 5. The Note for ADR-034, and the strings

- **Clause 1** (this statement uses (b)): holds. `produce`'s arm for `EngineError::Wkb(_)`; U5.
- **Clause 2** (every other statement keeps (a)): holds. U14, U15.
- **Clause 3** (what is not counted; the count is of the rows read): holds. `left_out_by_a_guard`; U7, U9.
- **Clause 4** (on the terminal, not in `describe`, nothing read at open): holds. No change to `describe` or to the open.
- **Clause 5** (what the client may not imply): **not yet built.** Held by P-B's T1.
- **Clause 6** (Decision 5 unchanged): holds. V2, U5.
- **Clause 7** (O1 and O2 open for every other statement): holds.

**The strings.** Two texts are new. The refusal's message states a protocol fact and no other module's consequence; it stands behind the placeholder mark, the human has not seen it, and the shell cannot provoke it. `COUNT_MISSING_DETAIL` states what is missing at the source's end, which is the kernel's own fact. Both keep the rule on operator-visible text.

---

# 6. §8, sights 1 to 13

1 to 9: clear by reading. For 8 (all the literal's files in one commit) I judge HEAD, where no file of either side disagrees. That they are in one commit, 78a3b9c9c, is the worker's word.
10 (the draft of the merge request): not visible to me. Cannot say.
11 to 13: clear by reading.
None is a finding.

---

# 7. §2 against the code that lands

**§2.1, the statement:** `build_unplaced_rows_sql` gives the measured text, and V1 compares it byte for byte. It is refused as `NoCoveringBbox` before any lease (U13).
**§2.2:** `StreamPlan.unplaced_rows_limit`, `StreamStats.unplaced_rows_outcome`, `left_out_by_a_guard` and the arm in `produce` stand as described. `build_sql` is not edited.
**§2.3:** the append in `wkb.rs` is whole or not at all. V2 is recorded red on the base.
**§2.4:** `Completion`, `Terminal::CompletedCounted` and code 6 stand as described.
**§2.5:** the refusal, the open and the counted wrap stand as described. The counted wrap has one product caller, reached only where `req.unplaced_rows` is true.
**§2.6 to §2.8:** as described.

**Is there a row neither delivered, nor left out by a named guard, nor counted?** No. Each row goes one of five ways:
- the guard, by name;
- the limit, which is stated by `row_limit_reached`;
- the decoder's refusal, which is counted;
- another error, which ends the stream by name (NULL or negative id, a feature over the ceiling, a geometry that is not binary);
- the batch.

A row past the limit is not described one by one. The end says that at least one more existed.

**Can any other statement reach counted mode?** No. `Some` is written at one place, `Dataset::stream_unplaced_rows_with_cancel`, and every other plan writes `None`.

**Can a stream of this statement end by code 0?** No. `completion()` returns `Some` once the outcome is recorded, and an end without the outcome is turned into a failure before the pump sees `None`.

**Can it end with a count after a cancel, a changed source or a dead producer?** No.
- Cancel: `produce` returns `Err` before the outcome. A completion still queued is discarded (D3).
- Changed source: the outcome is set, but the terminal is the error, so `completion()` is never asked (U12, M14). The doc comment says otherwise about the field: F1.
- Dead producer: no outcome, so the source ends as a failure (the kernel's unit test).

**Attributes.** The run is cut at the guard, at the limit and at the refusal, each with `run_start` moved past the row. By reading it is right in all three. The limit's cut has no test with columns: F2.

**The merge of BASE, `engine/README.md`.** No line of either side is lost. Against BASE the file has additions only: the stream entry, P-A's form in the list of preregistrations, and ADR-038 in the line of Proposed ADRs. The main-in worker's report agrees (34 entries of main kept, 35 now).

**§2.9: is the caller still all that is open?** No. The mechanism lacks only its caller, but these stand open beside it:
1. P-B's form must hold the giving-way to tiles before P-A is merged (ADV-2026-12-23-26, -29).
2. The sentence in `kernel/RESULTS.md` that both lease figures are near zero by the order of the code (known).
3. The human's sight of the refusal's message.
4. What the closing amendment owes: both correcting commits by full id; the size as class 8; the loop; the two handles; the lease span; the extra unit test; the nine new tests that no mutation names.

---

# 8. The tests

**What §1 may claim is tested.** Selection: U1, U2, V1. Filter: U3, U4. Count and wholeness of the next row: U5, U6, V2. Guards: U7. Other failures: U8. Limit: U9, U10. Ends: U11, U12, U13. Other streams: U14, U15. Wire: D1 to D3. End to end from the real shape: K1 to K6, through SKP, a ticket and a real socket. The shell's literal and member: S1, T1.

**Seams.** Engine to kernel, kernel to data plane, and data plane to a real socket are each written to the interface the other side has. K1 is the end-to-end test. The seam to the shell's reader is not crossed at this head; the shell sends `false`. No imagined interface.

**M1 to M22** each reach what they are said to reach, by the logs: each run was red in the named test.
- M16 first left K1 green. K1 was then strengthened (4f0abd950) and is red.
- M21 is red in K1 through a failure end at its first assertion, not through a code 0. U9 holds the effect itself.
- Nine of the 31 new tests are named by no mutation: U2, U4, U8, U11, U13, U15, R1, K4, K5. The form's table names none of them either. This is a disclosure, not a finding.

**What no test covers:** F2 and F3 below. §5's gaps name neither.

**The unit test the form does not name,** `a_counted_stream_that_ends_without_its_count_ends_as_a_failure_never_a_plain_end`: it holds the path it is there for. It puts an ordinary stream, which records no outcome, behind the counted wrap and asserts the failure; its mutation MU1 was red. An integration test could not have reached the path. Both wraps are `pub(crate)`, the public entry records the outcome before every clean end, and a panic in a fetch is caught and becomes an error first. Only a panic of the producer outside the fetch would reach it, and no public input makes one. The departure is right.

---

# 9. The piece behind this one (P-B), as its form stands at main's e9d80ef0

- It does not yet hold the giving-way to tiles that the rule now requires (part 7, open 1).
- Its Q3 compares a tile with and without the statement on P. Given (b)'s 77.920 ms on P, its stop is likely met without the giving-way (prediction).
- `skp_v0` text: SKP-V0.md §8 says "The shell sends `false` and nothing in it asks for the rows yet." (quoted). P-B makes it untrue, and SKP-V0.md is not in P-B's §7 list of files.
- After a CANCEL frame a tile can be refused for want of a lease for a moment. A reader that has stopped taking batches holds the lease longer (part 10, Lease after a cancel).
- The shell must test code 6 before it looks up `TERMINAL_KINDS`, whose index 5 is its own "SinkPoisoned". Its §2.1 says so.
- P-B asks with columns and may meet the row limit: the case of F2.
- Its §6 takes the cancel latency from P-A's series, which has no maximum: F8.

---

# 10. Posture, the form's statements, and the questions

**Posture (a)** docs/09: changes nothing.
**Posture (b)** the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.
**Posture (c)** the page's calls, commands and `capabilities/`: changes, exactly as the form says. One new member (`unplaced_rows` in `ViewportQueryRequest`) and one new refusal (`skp.unplaced_rows_with_bbox`), with the literal that moves with them. No command, no file under `capabilities/`. Nothing beyond, so nothing goes to the advisor on this line.
**Posture (d)** does the change reach an integration binary: no change of behaviour. The path with raw parameters wraps through `wrap_for_data_plane`, which passes `counted: false`. I read this in `kernel/src/lib.rs` and did not open `kernel/src/main.rs`.
**ADRs:** none needed beyond ADR-038 and the Note for ADR-034. No amendment and no new ADR.
**Three rules:** §9's word on them holds at HEAD. No control, view or tool is added or changed.

**Lease span:** yes in every record, with one loose end. The results section, the form and the test's comments say entry called to lease given back, an upper bound, observed by an asking loop. None calls it the time a lease is held. Only the first test's own printed row names say "lease held" with no span (F6).

**Two handles:** the account is right by `engine/src/pool.rs`: each lease opens its own database in memory (`Connection::open_in_memory`), so a second handle shares nothing with the first but the machine and the file. It leaves out the pool's limit of leases, and also gives the statement its own set of idle connections. The test states this and does not assert it. The results section claims no more than that the limit is not exercised.

**Cells,** first test (`the_unplaced_rows_timed_series`):
- Drain S, P, BA: just before the entry, to `next_into` giving `None`. The form's words.
- Tile alone, four areas: the entry called, to the first real batch. The form's words. There is no quiet wait, so what the trial before it dropped may still be ending.
- Tile beside, four areas: the same two instants, with the statement started again and again on a second handle. **Something other than the form's words:** it measures the loop, not one statement. Told, and rows renamed.
- Cancel P, BA: just before `cancel()`, to the consumer's sight of `Cancelled`; asked for at half of the p50 of the drain. The form's words.
- Lease S, P, BA: the entry called, to `active_leases()` at 0. **Something other than the form's span:** the recorded departure, an upper bound.

**Cells,** second test (`the_unplaced_rows_beside_one_statement_timed_series`):
- (a) and (b) alone: after quiet on both handles, the entry called, to the first batch. As registered.
- (a) and (b) beside: one statement; a flag is raised directly before its entry, and the tile's clock starts when the flag is seen. As registered. The start is the same moment up to a thread's wake.
- (c) first figure: the entry called, to the lease at 0. As registered.
- (c) second figure: the end seen, to the lease at 0. As registered. The stream is dropped between the two, so this cell alone cannot tell a lease given back before the end from one given back at the drop. The code and cell (d) can.
- (d): `Cancelled` seen, to the lease at 0, with the stream still held. As registered.

**The loop told:** yes in the results section (text, row names, and the paragraph that names the one worker report and that nobody called it a difference), in the form's Amendment 2 with its Corrections, and in the test's module text. The second results section says only that the loop stood since the first commit, and points back. The closing amendment still owes it.

**The new cells:** built as registered. One statement started with the tile, a quiet start with no lease out, the pair in one trial, BF taken with the registered size and sha256. Against the rule (more than one tenth and more than 50 ms at p95): (a) is not met in any of four, the largest difference 19.085 ms; (b) is met on both, P 77.920 ms and BF 72.347 ms. **The rule decides that P-B makes the statement give way to tiles.** In (a) the statement had ended before the tile's first batch in 20 of 20 trials of each area, so (a) says little about a long statement. In P's cell it had ended in 0 of 20.

**Lease at the end:** given back before the consumer can see the end, on every path. In `stream_inner` the order is: `produce` returns, the token is detached, the lease is decided (healthy release, or drop on an error or at the row limit), the source is checked again, and only then is the terminal sent. `None` and every error reach the consumer after that. A request made at once after the end cannot be refused for want of that stream's lease. This is my own reading; it agrees with the advisor's.

**Lease after a cancel:** yes, it can be refused when all four leases are taken. The custodian's reading holds for a consumer in the process and for the SKP `cancel`, whose terminal comes from the engine after the lease is back. **It does not hold for a CANCEL frame.** There the server's reader sets the token, and the writer sends the cancelled terminal at once, while the producer may still hold the lease. `pool.rs`'s header says the same of an immediate request after a cancel on the wire. The consumer gets a typed, synchronous refusal at the mint, `engine.connections_exhausted`, and no ticket. For a reader that takes its batches, cancel asked for to cancel seen (the first series) bounds the time. For a reader that has stopped taking them it does not: the pump may be parked, and the lease comes back only when the connection is wound down. K5 shows that it is freed, not how soon. All of this is as for a tile today, and not new with the piece.

**Interrupt panic:** the crate's own source was outside my reading, so I say what the engine catches.
- The fetch, `arrow.next()` in `produce`: `catch_unwind`, then `classify_fetch_panic`, which gives `Cancelled` when the token is set.
- `prepare`, the execute (under `execute_guarded`), and the settings and the NaN check before a filtered statement: errors, classified by the token. No panic catch stands there.
- The row loop and `flush`: they poll the flag and make no call into the crate.
- The undo of the setting and the release: after the token is detached, so a cancel cannot reach them.

So a panic is caught where it is known to arise and at no other place. One elsewhere would unwind the producer: the lease is dropped, no outcome is recorded, and the counted source ends as a failure, never as a completed read. That is a safe end, though not a cancelled one.

**Cancel cell's end:** yes. The end is the moment `next_into` returned `Err(Cancelled)`, which follows the giving back of the lease. So each trial is an upper bound on the time the lease was still out after the cancel was asked for. The bound is for a reader in the process that takes its batches, on those two files, cancelled at half of the drain. The p95 figures (7.700 ms on P, 23.097 ms on BA) are the 19th of 20 values and not the longest seen.

**Panic line:** in the run of the new cells it came from a tile's stream, not from the statement. It stands after the last row of (a) and before the first row of P, and P's rows print at the end of P's cell, so it fell inside P's cell of (b). The only cancels there are the drops of the tile's stream after its first batch. The message comes from the default panic hook, which prints before `catch_unwind` takes the panic. It came once because the interrupt has to land inside a fetch, and at most other times the producer meets the flag between fetches. In the first series the line fell in BA's cancel cell and came from the statement's own producer, as its section says.

**More than measured:** no. The differences are arithmetic on the cells, the decision follows the declared rule, and the sentence that P's extent was not read back from the file is an honest limit. No docs/08 claim is made.

**Size: my count.** Tests, added lines: 3,365 with the JSON fixtures, 3,234 without. Product: about 538 (the worker's script says 545). Files: 68. All are inside 3,500, 750 and 72. The script's 3,496 at 9fc4291d0 counts added plus removed lines; mine counts added only.

**Size: does any part of `engine/tests/unplaced_rows_statement.rs` repeat another test?** Not as a plain repeat. The nearest pairs:
- U5 `a_refused_row_is_counted_and_the_next_row_arrives_whole_for_every_refusal` with V2 `a_refused_polygon_or_multipolygon_row_appends_nothing`: V2 is the builder alone, U5 the stream and the count.
- U3 `the_users_filter_is_applied_to_the_unplaced_rows_and_a_null_answer_leaves_a_row_out` with V1 `the_unplaced_rows_statement_is_the_measured_text`: effect against text.
- U9 `the_row_limit_stops_the_unplaced_rows_and_says_so_and_a_file_of_exactly_the_limit_does_not` with the limited case of K1 `the_unplaced_rows_and_their_count_arrive_through_a_ticket_and_a_real_socket`: engine against wire.

I would remove none.

**Size: was the piece still readable as one gate?** Yes, but at its edge. The product change is small and in one place in each module. The weight is in the tests, the two timed series and their records, which had to be read apart. I would let nothing more join this range, and read P-B as a range of its own.

---

# 11. Findings

**F1. Correctness, words only; does not block; no re-gate.** `engine/src/stream.rs`, the doc of the field `StreamStats.unplaced_rows_outcome` and the doc of its accessor. Both say the value is `None` on every end that was not clean. That is untrue for one end: `produce` records the outcome, and the check of the source comes after it, so a stream that ends as source-changed leaves the value set. No operator can see it, because `completion()` is not asked on that end. The words are the worker's, not the human's.

For the field:
> What the unplaced-rows statement stated: set on the producer thread just before `produce` returns `Ok` in counted mode. `None` on every other stream, and where `produce` returned an error. A source found changed after that leaves it set: the stream then ends with that error, and no completion is asked of it.

For the accessor:
> What the unplaced-rows statement stated when its read finished, or `None` (every other stream, and a read that ended in an error). It may be set on a stream that then ends as source-changed. Product caller: `kernel`'s `EngineSource::completion`, which is asked only at a clean end.

Clause check:
- "just before `produce` returns `Ok`": the call stands directly before `Ok(())`.
- "`None` on every other stream": the call is under `unplaced_rows_limit.is_some()`.
- "where `produce` returned an error": every error returns before the call.
- "leaves it set": nothing clears the field, and the check of the source follows.
- "no completion is asked": the pump asks only after `next_into` gave `None`.

The first sentence of the doc of `UnplacedRowsOutcome` ("at its clean end") speaks of what is stated to the client and may stand.

**F2. Evidence, note; does not block.** `produce`, the limit's arm: `pending.push_attr_run(&chunk_attrs, run_start, row)`. No test meets the limit with projected columns; U9, U10 and K1 ask for none. Without that line I predict that no test goes red. By reading the line is right. P-B asks with columns, so the case will be met. Either one case with a column at the limit is added to U9, or the closing amendment states the gap. I would prefer the case: P-B's range can carry it.

**F3. Evidence, note; does not block.** No test covers a limit followed only by left-out rows (the answer must be "not reached"), a request limit of 0, or a cancel during the execute or within a run of counted or left-out rows. By reading each is right. A line in the closing amendment's gaps is enough.

**F4. Documentation, must-fix.** `kernel/tests/unplaced_rows_skp.rs`, the doc of `unplaced_rows_with_an_area_are_refused_by_name_before_any_ticket` says that no ticket is pending afterwards. The test asserts only that no lease is out. Say that no lease is out, or assert the ticket.

**F5. Documentation, must-fix.** `protocol/skp/SKP-V0.md`: §8's new entry says that §1's `viewport_query` block is brought current in place (paraphrase). §1's fenced shape of the request still lists only `skp`, `dataset`, `bbox`, `bbox_crs` and `limit`. Add `filter`, `columns` and `unplaced_rows` to the shape, or take the claim out of §8.

**F6. Documentation, must-fix, small.** `kernel/RESULTS.md` and `engine/tests/unplaced_rows_timing.rs`:
- (i) The sentence on the loop cites ADV-2026-12-23-26, but its words are those of ADV-2026-12-23-28 item 1. Cite both.
- (ii) The first timed test prints its lease rows as "lease held" without the span. Name them as the results section does.
- (iii) The second section does not say that a panic line was printed in its run too. Words: "One panic line of the database crate was printed during this run, in P's cell of (b), from a tile's stream cancelled after its first batch; it was caught, and the run passed."

**F7. Documentation, must-fix, small.** `protocol/skp/SKP-V0.md` speaks of a row limit and does not give it. Add that it is 100,000 rows handed to the decoder, or the request's `limit` where that is smaller, and that it does not bound vertices.

**F8. Evidence, note; does not block.** ADR-018 item 3 and docs/08's line on cancellation ask for the maximum. The two cancel cells neither print nor record it. It does not block, because the section takes no docs/08 verdict. Words for `kernel/RESULTS.md`, not the human's wording:
> The test did not print the longest of the 20 cancel trials, so it is not recorded here (ADR-018, item 3). No docs/08 verdict is taken from the two cancel rows.

Clause check: the row printer takes p50 and p95 only, and the section states that it makes no docs/08 claim. **For the advisor:** if P-B is to take a verdict on cancellation from this series, a run that prints the maximum is needed.

**Architecture:** none.

---

# Files read

**Whole, in the diff folder (D:/wt-data/pa-gate-1222/a):** diff.txt, numstat.txt, log.txt, questions.md, questions-2.md, ruling-26.md, ruling-27.md, ruling-28.md, ruling-29.md, report-1-timed-test-second-correction-worker.md, report-2-series-tester.md, report-3-amendment-2-narrow-read.md, report-4-one-statement-worker.md, report-5-new-cells-tester.md.

**Whole, logs (D:/wt-data/pa-build-1222/t):** t-04-series.log, t-07-figures.txt, t-13-run.log.
**In part, logs (D:/wt-data/pa-build-1222/w):** the mutation summaries M01 to M22, MD2, MT1 and MU1, by search. The suite logs w-98 to w-111 I know only through the worker's reports.

**Whole, main at e9d80ef0:** P-A's form; P-B's form with its Amendment 1; the human's approval of ADV-2026-12-22-13 with its draft; ADV-2026-12-22-14, -21, -35; ADV-2026-12-23-21, -23; the architect's form gate of P-A; the build worker's report 3; the main-in worker's report; the near-quarter worker's report; the first timed-series tester's report; ADR-018, -019, -020, -021, -033, -034; docs/01, 02, 04, 09; engine/src/pool.rs; protocol/data-plane/src/pump.rs.
**In part, main:** engine/src/stream.rs, engine/src/cancel.rs, protocol/data-plane/src/adapter_ws.rs, protocol/data-plane/src/server.rs, kernel/src/lib.rs, kernel/src/skp.rs, protocol/skp/SKP-V0.md, frontends/shell/src/streaming/wire.ts and transport.ts, ADR-010 (rules 6 and 7), docs/08, KNOWN-LIMITATIONS (31, 32, 56, 57, 90, 105), kernel/RESULTS.md.

**In part, the piece's checkout (new test files only):** kernel/tests/unplaced_rows_skp.rs, engine/tests/unplaced_rows_timing.rs.

**Not read:** the reviewer's form gate; the joined list and its narrow read; the build worker's reports 1 and 2; main's engine/src/dataset.rs; kernel/src/main.rs; the source of the database crate.

One read of diff.txt was declined for its size and was narrowed; two reads used wrong file names and were repeated under the right ones; one search pattern was a syntax error. None of these was a refusal by a check.

No call was refused.

---

*Filed by the custodian: the architect's build gate on piece P-A of the covering fix, at d63d2fc16, whole, as it arrived (31688 bytes, sha256 5d9e3ba33866ee7b77f2b5572180a6602ecff10443d9e32d284bee07037d8c8c); the line with its path was added by the custodian.*
