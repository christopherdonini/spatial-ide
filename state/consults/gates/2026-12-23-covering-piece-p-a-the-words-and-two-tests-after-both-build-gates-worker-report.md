P-A WORDS AND TESTS: PUBLISHED c17a51f8450b97a3afd0823be074d2946a116b52; places changed 11 of 11 (the 8 brief items, counted by place); new cases green 2 of 2; mutations red as named 2 of 2; test lines added plus removed 53 (50 added, 3 removed); engine suite green; main taken in yes at b1d236b34dae578d35b8701610e3f4dad1f5f043; shell tests green

COMMITS: a1d9ed8a5 (words), 1c0ecb986 (tests), c17a51f84 (merge). Branch cut/covering-unplaced-rows, remote equals HEAD, status empty.

PLACES (old -> new)
1. engine/src/stream.rs: field doc "What ... stated at its clean end: set on the producer thread just before produce returns Ok in counted mode, and None on every other stream and on every end that was not clean" -> fence-field; method doc -> fence-method. Lines re-broken at 100 columns, no word changed.
2. kernel/tests/unplaced_rows_skp.rs: "No lease of either class is held and no ticket is pending after." -> "...held after, and a pending ticket would hold one."
3. protocol/skp/SKP-V0.md section 1: viewport_query shape gained `filter: Option<{ predicate: String, dialect: String }>, columns: Option<Vec<String>>, unplaced_rows: bool` (the members, order and types match ViewportQueryRequest and Filter in protocol/skp/src/v0/commands.rs; no departure); the limit sentence was added after "(the data plane's README)."
4. kernel/RESULTS.md, P-A R1 section: "(ADV-2026-12-23-26)." -> "(ADV-2026-12-23-26 and ADV-2026-12-23-28)."; fence-cancel-longest appended to "Cancel trials."; fence-lease-held appended to "The lease cell is a recorded departure".
5. kernel/RESULTS.md, tile-beside section, "The lease figures": the ruling text and fence-lease-held were inserted before "In (c)"; the panic sentence was appended at the end.
6. ADR-038 Status line -> fence-adr-038-status (the fence sha256 matches the ruling's). 7. docs/README.md: `npm run adr-index` rc=0, `npm run verify:adr-index` rc=0, only the ADR-038 row changed. 8. engine/README.md: ADR-038 moved from the Proposed line to the end of the accepted line.
(The loop paragraph ended "(ADV-2026-12-23-26)." with a full stop; I replaced the parenthetical only.)

CLAUSES (true of the code)
- Field fence: true. `produce` records the outcome only just before `Ok` in counted mode (stream.rs, `produce`); the post-check error path sends an Err, and `EngineSource::next_into` ends the pump on it.
- Method fence: true. `completion` in kernel/src/lib.rs is a product caller, and its one caller is protocol/data-plane/src/pump.rs. Note for the reviewer: `EngineSource::next_into` also reads the outcome, at the clean end and before `completion`. "Product caller" is true but not the only reader.
- kernel test doc: true. A ticket's stream is opened at mint (`open_unplaced_rows_stream` in kernel/src/skp.rs), so a pending ticket holds a lease. The test asserts active_leases == 0.
- SKP limit sentence: true. `UNPLACED_ROWS_ROW_LIMIT` is 100_000, applied as `limit.map_or(LIMIT, |n| n.min(LIMIT))`. It is checked as `rows_to_decoder >= limit` before a row goes to the decoder, so it is a row count and not a vertex count.
- Panic sentence: consistent with the code. engine/tests/unplaced_rows_timing.rs `first_batch_at` drops a tile stream after its first batch, and `Drop for BatchStream` cancels it. The panic is caught by `catch_unwind` in stream.rs. I did not find which cell printed it beyond the log's order (after the last (a) row, before the first (b) row, which is P).
- Lease-after-cancel claims in item 5: record text taken from the ruling and the brief. I did not re-test them.

NUMSTATS. Commit 1: README 1/1, ADR 1/1, engine README 2/2, stream.rs 8/6, RESULTS 4/4, unplaced_rows_skp.rs 1/1, SKP-V0 3/2. Commit 2: unplaced_rows_statement.rs 50/3.

CHECKS (words commit). Every changed line of the two .rs files begins with `///` (grep for any other began with none). `rustfmt --check --edition 2021` on the two files rc=0. verify-cites, run once per file with `--files <path>` (the tool rejects a bare path), rc=0 for all 7. verify-quotes rc=0 (PASS, 6 verified). verify-test-claims rc=0 (PASS).

TESTS (commit 2). U9, new cases: with name and n projected at limits 3, 4, 5 and none, the ids and outcomes of the existing cases, `10*id` for n and `row-<id>` for each name, clean end. A new file of 100,001 named rows with `name` projected and no limit gives 100,000 rows, limit reached and every name its own. U14: fourth stream "the publish entry" via `stream_for_publish`, projection from `resolve_projection`, doc updated. Baseline at the test file, no mutation: the file's target 15 passed.
- M23: removed `pending.push_attr_run(&chunk_attrs, run_start, row);` in the `rows_to_decoder >= limit` arm. RED (rc=101), U9: "the stream ended with Some(EncodingMismatch { claimed: "attribute `name` has 3 row(s)", found: "2 row(s)" })". The panic was in assert_clean and carried no limit label, so "the first projected case (limit 3)" is inferred from the order of the loops. The doc says so.
- M24: the guard became `if unplaced_rows_limit.is_some() || report_bounds`. RED (rc=101), U14: "the publish entry: None". No earlier case failed, since the first failure stops the test.
- Both were reverted at once. Afterwards `git diff --stat` held only the test file. Applied and run by script x-09-mut.sh in hold 1; the records name commit a1d9ed8a5.
- Green at the final test tree: the file's target 15/15 rc=0; `cargo test -p spatial-engine` rc=0 (249 lib tests and all other targets ok); `cargo fmt --all -- --check` rc=0; `cargo clippy -p spatial-engine --tests` rc=0 with 9 warning lines, none in unplaced_rows_statement.rs.

MERGE. `git merge --no-ff --no-commit b1d236b34` was clean with no conflict. A script compared the 68 files of `git diff --name-only 01998015ea3e686a9807ab581f9bb39f8eb6ba09...1c0ecb986`. All but the form (COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md, skipped as the brief says) have the same blob before and after the merge. Shell, in a hold: typecheck rc=0, build rc=0, `npx vitest run` rc=0, 147 files, 1826 passed plus 1 expected fail. No node_modules install was needed. Search for the literal `skp/0.19` in .ts, .tsx, .rs, .mjs and .js files: it occurs only in comments in kernel/src/skp.rs, protocol/skp/src/v0/mod.rs and protocol/skp/tests/fixtures.rs. No test asserts it. Floor check rc=0 before, inside and after every hold (3 holds).

PRE-GATE FOUR CLASSES. Cross-module code: the SKP shape was read against commands.rs; no cross-module code was added. Completion claims: each points to a log in D:/wt-data/pa-build-1222/x. User-facing messages: no product line changed. Tests reach their assertions: M23 and M24 each went red at the intended assertion. The one weak point is that M23's panic has no case label (see above).

DEPARTURES / NOTES. None from the ruling. verify-cites needed `--files`. No off-scope work. Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-the-words-and-two-tests-after-both-build-gates-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: the report of the words and the two test cases that ADV-2026-12-23-32 orders after both build gates of piece P-A, with main taken in, whole, as it arrived (7070 bytes, sha256 52108ce6152775574a9265c47a4050901fab71dd83293ec5c0bb68ed3f21030e). It names its three commits by their short ids; in full they are a1d9ed8a5a4720230191f0f7680c5e14dfa06f38, 1c0ecb986beaa09adef8df1915389516b79519a0 and c17a51f8450b97a3afd0823be074d2946a116b52.
