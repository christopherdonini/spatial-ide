COVERING P-A BUILD: STOPPED at step 6 (after the commit of the timed test, before step 7): the tests ceiling of 2,900 lines is passed. Head 291101fb364712a45aba9b69c729b202cce008a1; base b47de7625; commits 5; files 66 of 72; product 545 of 750; tests 2,963 of 2,900 (narrowest count); NOT PUBLISHED (no push made); suites, mutations, checks not run at the final head.

WHY I STOPPED
Your stop: past any of tests 2,900 / product 750 / files 72, each by numstat against the base (added plus removed), unit tests inside product files counted as tests.
- Whole branch numstat vs b47de7625: 66 files, +3,677 / -184 = 3,861.
- Tests, narrowest reading: test files only (engine/tests, kernel/tests, protocol/*/tests *.rs, shell *.test.ts(x), shell e2e/console.mjs) = 29 files, 2,694 lines. Plus the unit tests inside product files (engine/src/stream.rs V1 and the changed test lines, engine/src/wkb.rs V2, kernel/src/lib.rs counted-source test, kernel/src/skp.rs, protocol/data-plane/src/wire.rs D1, protocol/skp/src/v0/commands.rs S1; split by the first #[cfg(test)] line of each file, by script w-46-count.mjs) = 269 lines. Total 2,963. This leaves out the 15 JSON fixtures (221 lines) and all docs. With the fixtures counted as tests it is 3,192 by my script.
- Product (src files outside their test regions): 545 of 750. Docs (ADR-038, ADR-034 Note, the READMEs, SKP-V0.md): 124 lines, counted apart. Files 66 of 72.
- Biggest test files (added plus removed): engine/tests/unplaced_rows_statement.rs 1,400 (U1-U15), kernel/tests/unplaced_rows_skp.rs 471 (K1-K5), engine/tests/unplaced_rows_timing.rs 355 (R1), protocol/data-plane/tests/candidate_a.rs 180, kernel/tests/wire_bytes_invariant.rs 168 (K6).
- Step 8 would add the recorded-mutation comments beside the tests, so the ceiling would be passed further. The three biggest files (1,400 + 471 + 355 = 2,226) are the form's own tests (U1-U15, K1-K6, R1), so there is nothing to thin without removing a test the form asks for. You ruled none is to be removed. The choice is yours.

STATE OF THE BRANCH (local only; worktree D:/wt/pa-build-1222, branch cut/covering-unplaced-rows, status empty)
1. 597ca0050 docs: ADR-038, Proposed, and the Note for ADR-034 on the counted rows of one statement (ADR-038 +51, ADR-034 Note +12, docs/README.md index row +1).
2. 60715fdab feat: data plane: a completed end that carries the count of unread rows and the limit (README +9, adapter_ws.rs +14/-2, lib.rs +2/-2, pump.rs +12/-2, transport.rs +19, wire.rs +39, tests/candidate_a.rs +179/-1: D1, D2, D3).
3. 7d0498c8e feat: engine: the statement for the unplaced rows, with its count and its limit (README +3/-2, lib.rs +4/-4, stream.rs +288/-9, wkb.rs +160/-7, tests/unplaced_rows_statement.rs +1400: U1-U15; V1 and V2 inline).
4. 78a3b9c9c feat: protocol, kernel: viewport_query takes unplaced_rows; a new literal (skp/0.20; kernel lib.rs and skp.rs; skp commands.rs, mod.rs, SKP-V0.md; 12 skp data fixtures and the three conformance fixtures; the shell's types, client and tests; the 30 Rust ViewportQueryRequest literals; K1-K6, S1, T1; the kernel unit test for a counted end with no count).
5. 291101fb3 test: engine: the timed series of the unplaced rows, ignored by default (R1; +355).

RUNS SEEN (exit codes; logs in D:/wt-data/pa-build-1222/w/)
- Step 4 at the base copy (src of b47de7625 in its own target): V2 appended to the base wkb.rs is RED, rc=101 (w-18-base-v2.log), failing for both builders (polygon refusals 0 and 1, multipolygon refusals 0 to 2, and the "differs from a fresh builder" checks). U14 and U15 at the base copy GREEN, 2 passed (w-19-base-u14u15.log). So V2 red at the base: yes.
- K2 at the base copy: ok, 1 passed, rc=0 (w-33-base-k2.log).
- At the head: V2 and V1 ok (w-14-engine-lib.log); engine whole suite `cargo test --locked -p spatial-engine` rc=0, 69 "test result: ok", 0 warnings (w-23-engine-suite.log, at the head of commit 3); data plane crate rc=0 (w-12-dataplane-test.log); kernel `--test unplaced_rows_skp` K1-K5: 5 passed, rc=0 (w-44-k.log); `--test wire_bytes_invariant` (K6 included): ok, rc=0 (w-38-k6.log); `--lib counted_source`: ok, rc=0 (w-39-unit.log); `cargo test --locked -p spatial-skp`: lib 34 passed (S1 included), conformance 1 passed, fixtures 33 passed, rc=0 (w-45-skp.log); timing test R1 with `--ignored --nocapture` on the small stand-in files: ok, rc=0, every "stop met" line false (w-40-timing.log; no figures reported); `cargo check --locked -p spatial-skp -p spatial-kernel --all-targets` rc=0, 0 warnings (w-31-check.log).
- NOT RUN at the final head: the whole kernel suite, the shell typecheck, npm test and npm run build after the shell edits (T1 and the member lists are unverified; the earlier shell build at rc=0, w-02-shell-build.log, was before them), fmt, clippy, the mutations M1-M22, verify-cites, verify-quotes, verify-test-claims, moved-map, verify-mutation, and the push. The one fixture failure found and fixed on the way: conformance row req-viewport-omitted-filter-bboxcrs lacked the new member, and the parallel kernel tests shared a fixture path (engine.source_changed); each test now has its own file name.

READINGS (a), (c), (d), (e), (f) and (b)
- (a) U12: the stats outcome stays set after a post-check source change (produce returns Ok); the test asserts only the terminal.
- (b) The Note with ADR-038 in the first commit: as you ruled.
- (c) V2 gathers the failures of both builders into one list.
- (d) U5: refusal 3 cannot be reached by a Point (21 bytes) and is met by other encodings; U5 proves the count, not which of the 31 texts fired.
- (e) Some(0): an effective limit of 0 makes the first row that passes the guards end the read with row_limit_reached true, a count of 0 and no row delivered; a file with no row that reaches the decoder ends false and 0.
- (f) K1 and K3 cover the order of the refusals (unknown column, a filter not admitted, a dataset not live) and the member with an area refused before any ticket. The end without a count cannot be reached from an integration test (the branch is crate-private), so a kernel unit test, `a_counted_stream_that_ends_without_its_count_ends_as_a_failure_never_a_plain_end` (a name of mine, not the form's: a departure to flag), exercises it, and under M21 K1 fails by the failure of 2.5, never by code 0.

DEPARTURES AND DIFFERENCES
- The timing test R1 takes its trial folder from the env UNPLACED_TIMING_FILES (S/P/BA.parquet), UNPLACED_TIMING_EXTENT and UNPLACED_TIMING_TRIALS, since the trial files come from the custodian's probe outside my worktree; with no env it uses 3,000-row stand-in files and 3 trials.
- K2 at the base used the tag-less file_b() (same content as the tagged one at the head).
- Existing tests edited: engine stream.rs test `the_pre_prepare_cancel_exit_stamps_producer_cancelled` got a trailing `None,`; 7 StreamPlan literals got the member; 30 ViewportQueryRequest literals got `unplaced_rows: false`; skp test `skp_version_is_skp_0_19` renamed `skp_version_is_skp_0_20`; fixture row id `any-version-skp_0_20` renamed `any-version-skp_0_21`.
- D2 and D3 in tests/candidate_a.rs still hold the placeholder "RECORDED MUTATION(S): see the note beside ..." text, to be replaced at step 8.
- Caller rule for the new pub items: Dataset::stream_unplaced_rows_with_cancel is called by kernel open_unplaced_rows_stream; StreamStats::unplaced_rows_outcome by EngineSource::completion and next_into; Completion by EngineSource and the pump.
- The four terms: no command added or removed; no file under capabilities/ changed (git diff shows none); the member reaches only rows of a file already open under the same filter checks; nothing in who may connect. Pre-gate self-check: model observed Sonnet 5.5, no override; no context handoff other than the summaries.

FLOOR CHECKS: all printed "/c above floor" and "/d above floor" (start, after step 2, before the base runs, before the later holds, now). No hold of mine is held; nothing of mine runs.

What I need from you: a ruling on the tests ceiling (raise it, or say what is to be cut), then I go on with step 7 to the push. I did not push, since a stop precedes the publish step; the five commits are local in D:/wt/pa-build-1222.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-build-worker-report-2.md

No call was refused.

---

The custodian's note, not the worker's words: the second report of the build of piece P-A of the covering fix, a second stop, as it arrived (8311 bytes, sha256 993e82b046c4cbf7823e280875b75b4d75c9acff89484086cae89615a59f9b23). The five commits, the clean tree and the totals of the diff were read from git by the custodian and agree with it. The number it stopped at was the custodian's own proposal, too low, and did not say whether the fixtures count. The advisor answered the same hour by a message, with no ruling file: the stop is 3,500 lines of tests with the fixtures counted in, as the form counts; 750 of product and 72 files stay; the one kernel unit test the form does not name stands and is recorded in the closing amendment as a departure with its reason; the class 8 entry gives the final figure in both counts; the worker goes on. A third report follows.
