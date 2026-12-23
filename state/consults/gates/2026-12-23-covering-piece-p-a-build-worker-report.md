COVERING P-A BUILD: STOPPED at step 5: the form's tests ceiling (2,000 lines, section 7) cannot hold. The engine test file alone is 1,400 lines against the form's 560, and the tests already written plus the ones still owed project to about 2,500 to 2,700. This is a class-8 ceiling, so I stopped. Nothing is published, no push was made and no pull request was opened.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-build-worker-report.md (not written by me; this message is the whole report)

## Why I stopped (ceiling arithmetic, from git diff --numstat against base b47de7625)

| Item | Form's figure | Mine |
|---|---|---|
| engine/tests/unplaced_rows_statement.rs | 560 | 1,400 added |
| Test-path files (tests/, *.test.*, __tests__, e2e/, fixtures), working tree against base | whole tests row 1,705, ceiling 2,000 | 44 files, +1,800 / -131 |
| Inline unit tests V1 and V2 (stream.rs, wkb.rs; not in the test-path count) | 150 for all unit tests | about 210 |
| Whole tree against base | 69 files, 2,542 lines | 64 files, +2,627 / -182 |

- The 44 test-path files exclude the roughly 210 inline unit-test lines (V1, V2) and the two timing lines already in the committed data-plane tests.
- Still owed: K1 to K6 (form rows 300 + 90), the timing test R1 (190), and the step-8 recorded-mutation notes beside every test. These come on top of the 1,800.
- That puts the tests total near 2,500 to 2,700, against 2,000.
- Per-file product overruns (a row, so reported only): stream.rs +288/-9 against 190 (it includes V1); wkb.rs +160/-7 against 50 (it includes V2); kernel/src/lib.rs +90/-1 against 55 (uncommitted).
- Trimming about 650 lines from the engine test file would mean rewriting most of it. rustfmt's vertical layout, the 31-row refusals table (159 lines) and the writer helper (74 lines) are the bulk. I did not choose to do that, because the form fixes the ceilings.
- What I need decided: amend the form's tests ceiling and the engine row (architect), or have the engine tests compacted, or split P-A.

## Commits on cut/covering-unplaced-rows (worktree D:/wt/pa-build-1222; base b47de7625b9c2c3521a0e5ad3fbfe4c26f5ebe80; not pushed)

1. 597ca0050 "docs: ADR-038, Proposed, and the Note for ADR-034 on the counted rows of one statement".
   - ADR-038 is new (51 lines, 4,264 bytes). Its Note on ADR-034 is appended at the end (12 lines, 1,849 bytes). docs/README.md gains one generated row (`npm run adr-index`, rc 0).
   - Reading to flag: the form's section 2.9 says the Note is committed only after P-B's form names its clause-5 test. The brief's step 2 commits it with ADR-038, and I did it that way.
2. 60715fdab "feat: data plane: a completed end that carries the count of unread rows and the limit (covering-rider-a-row-counted-as-unread-and-shown)".
   - Files, with lines added/deleted:

     | File | Added/deleted |
     |---|---|
     | README | +9/-0 |
     | adapter_ws.rs | +14/-2 |
     | lib.rs | +2/-2 |
     | pump.rs | +12/-2 |
     | transport.rs | +19/-0 |
     | wire.rs | +39/-0 |
     | candidate_a.rs | +179/-1 |

   - Contents: `Completion`, `BatchSource::completion` (default None), `Terminal::CompletedCounted`, `PumpItem::Completed`, wire code 6 with a 10-byte payload `[6, count as big-endian u64, 0 or 1]`, and code 5 reserved. `SUBPROTOCOL` is unchanged.
   - Tests D1, D2 and D3 exist under the form's exact names. `Counting` and `CountingFactory` are test doubles I added in candidate_a.rs.
   - The doc comments of D2 and D3 still hold the placeholder "RECORDED MUTATION: see the note beside" text, to be replaced at step 8.
3. 7d0498c8e "feat: engine: the statement for the unplaced rows, with its count and its limit". Engine only; the diff is by symbol below.

| File | Added/deleted |
|---|---|
| README.md | +3/-2 |
| lib.rs | +4/-4 |
| stream.rs | +288/-9 |
| wkb.rs | +160/-7 |
| unplaced_rows_statement.rs | +1,400/-0 |

Product by symbol:
- stream.rs: constants `UNPLACED_ROWS_ROW_LIMIT` (100,000), `MIN_DECODABLE_WKB_BYTES` (21) and `EMPTY_POINT_WKB_LE/BE`. Types `UnplacedRowsOutcome` and `StreamStats::unplaced_rows_outcome()` / `record_unplaced_rows_outcome`. `StreamPlan.unplaced_rows_limit`, `Dataset::stream_unplaced_rows_with_cancel`, private `build_unplaced_rows_sql`, and the counted-mode loop in `produce`.
- stream.rs, same loop: guards leave a row out (not counted); the limit check comes before the decoder; a refused row (`EngineError::Wkb`) counts and the attribute run is cut. The outcome is set after the final flush. At the limit the lease is dropped, which skips the setting undo.
- wkb.rs: the Polygon and MultiPolygon builders' `push_wkb` now roll back on error. V2 is in the same file.
- engine/README.md (Amendment 1, 3 added lines and 2 deleted): a stream entry, the form in the preregistrations list, and ADR-038 among the proposed ADRs.
- Existing test edited: `the_pre_prepare_cancel_exit_stamps_producer_cancelled` in stream.rs gained a trailing `None,` argument to `produce`. The 7 existing `StreamPlan` literals gained `unplaced_rows_limit: None`.

## Seen at the merge base (copy of the base tree at D:/wt-data/pa-build-1222/base-src, own target; nothing committed from it)

- V2 `a_refused_polygon_or_multipolygon_row_appends_nothing` appended to base's wkb.rs tests: RED, rc=101 (log w-18-base-v2.log). It fails for both builders: polygon refusals 0 and 1, multipolygon refusals 0 to 2, and the "differs from a fresh builder" checks. Example failure line: `polygon refusal 0 left something behind: ([0.0, 0.0, 1.0, ...], [0, 5, 10], [0, 1]), was ([...], [0, 5], [0, 1])`.
- U14 and U15 alone, as `engine/tests/base_copy.rs` in the copy: GREEN, 2 passed (log w-19-base-u14u15.log, rc 0).
- K2 at base: not done (step 5 not reached).

## Runs (all in a shared hold, exit codes from the logs)

| Run | Result | Log |
|---|---|---|
| shell `npm run build` (R6 prep) | rc 0 | w-02-shell-build.log |
| `cargo test --locked -p spatial-data-plane` | rc 0; suites 25, 19, 4, 5, 3, 4, 0 tests ok; D1, D2, D3 pass | w-12-dataplane-test.log |
| engine lib V1 and V2 | ok | w-14-engine-lib.log |
| `--test unplaced_rows_statement` | U1 to U15, 15 passed, 0 failed | w-15-engine-u.log |
| `cargo test --locked -p spatial-engine`, whole suite | rc 0; 69 "test result: ok" lines, none failed; 0 warnings | w-23-engine-suite.log |
| `cargo check --locked -p spatial-skp -p spatial-kernel --all-targets` on the uncommitted tree | rc 0; 0 warnings or errors | w-31-check.log |

- Logs are in D:/wt-data/pa-build-1222/w. Holds m-01 to m-07 were taken, each released. Several waited behind another SpatialIDE turn, up to about 40 minutes.
- Not run: kernel tests, skp crate tests, shell typecheck and tests, clippy, `cargo fmt --check` at head (fmt was applied while editing), the verify scripts, the timed test, and mutations M1 to M22. So "mutations red as named" is 0 of 22.
- Because mutations were not run, U1 to U15 have not been shown to fail when the code is broken.
- Floor checks: at the start, after step 2, before the base extraction, before the base runs, and at the end. Every one printed "/c above floor" and "/d above floor".

## Uncommitted in the worktree (49 modified files, none staged)

- The step-5 control-plane edits are written but uncommitted, and are compiled only (`cargo check` rc 0), never run.
- kernel/src/lib.rs:
  - `open_unplaced_rows_stream` and `wrap_unplaced_rows_for_data_plane`;
  - `EngineSource.counted`, `EngineSource::completion`;
  - a clean end with no outcome gives a failure via `EngineError::InternalInconsistency` with the advisor's 47-byte detail (byte-copied by script; the failure text is not marked).
- kernel/src/skp.rs: the viewport mint chooses by the member. Refusal `skp.unplaced_rows_with_bbox` (no fields, 236-byte text byte-copied behind `[P6 placeholder]`) sits after `require_live` and before `build_viewport_query`.
- protocol/skp: `unplaced_rows: bool` on `ViewportQueryRequest`; test S1 `a_viewport_query_without_unplaced_rows_is_refused` in commands.rs; SKP-V0.md (§1, §4 item 3, §5, a new §8 entry, and the later sections' literal); conformance README.
- All 30 Rust `ViewportQueryRequest` literals got `unplaced_rows: false` (24 in 17 kernel test files, 2 in skp.rs tests, 4 in commands.rs tests).
- Fixtures: the twelve v0-*.json files (the viewport ones gain the member), requests-accept.json (member added, one accept row `req-viewport-unplaced-rows`), refusals-at-deserialize.json (one reject row `rej-viewport-unplaced-rows-missing`), refusals-any-layer.json, and fixtures.rs.
- Shell: `SKP_VERSION`, the `types.ts` member, `viewportQuery` sending `unplaced_rows: false`, T1 `viewportQuery sends unplaced_rows false on every request` in `skp/client.test.ts`, the four listed test files, the three member-list files, and `e2e/console.mjs` with `e2e/README.md`. None of the shell edits was typechecked or run.
- Not written: K1 to K6, the timing test R1 and the recorded-mutation notes. K1 to K5 would live in `kernel/tests/unplaced_rows_skp.rs`, and K6 in wire_bytes_invariant.rs.
- Unverified: the new SKP-V0.md sentence that a code-6 end with no count becomes a failure with code `engine.internal_inconsistency`. I read the mapping in `error_of` but no test has run it.

## The literal

- I chose `skp/0.20`, the next free at the base. The custodian re-checks against main (ADV-2026-12-22-29 item 2).
- The future-version fixture moved to `skp/0.21`: the row id `any-version-skp_0_20` became `any-version-skp_0_21`, and fixtures.rs follows it.
- Test `skp_version_is_skp_0_19` was renamed `skp_version_is_skp_0_20`.
- List 1, files carrying the current literal as a value (changed): the 12 v0-*.json; requests-accept, refusals-at-deserialize and refusals-any-layer; fixtures.rs (three JSON values, the assert, the fixture checks); mod.rs `SKP_VERSION`; SKP-V0.md §4 item 3 plus six later sections' "compared against" lines; shell types.ts, client.test.ts, RefusalBlock.test.tsx, admitDataset.test.ts, saveProject.test.ts.
- List 2, mentions that only name the version that brought a change (unchanged): kernel/src/skp.rs, the comment "from skp/0.19, a third value"; SKP-V0.md §8's `skp/0.19` heading and text; the mod.rs doc comment of the 0.19 entry; the conformance README's history paragraphs; fixtures.rs doc history (the `Mutation: ... back to "skp/0.19"` line and the history list).

## Readings flagged (each is open to another reading)

- (a) U12: the stats outcome stays set when the post-check finds a changed source, because `produce` still returns Ok. The test asserts only the terminal (`SourceChanged`), not the outcome.
- (b) The Note's timing, as above.
- (c) V2 gathers failures for both builders into one list rather than stopping at the first.
- (d) U5: refusal 3 cannot be reached by a Point (21 bytes are needed), so it is met by other encodings. U5 proves the count of refusals, not which of the 31 refusal texts fired.
- (e) `limit: Some(0)` semantics were not examined.
- (f) The code-6 "no count" failure and the refusal check order were written from the form's 2.5 and are not yet exercised by K1 or K3.

## Block-on-sight and the human's four terms (so far)

- No command was added or removed.
- No file under capabilities/ is in the diff (0 hits).
- The new member reaches only rows of an already-open file, through the same filter and projection admission calls, in the same order.
- Nothing changes in who may connect or how a consumer is admitted. The data plane gained a terminal code only.
- Section 8's thirteen sights were not walked item by item, because step 9 was not reached.

## Worker pre-gate statements

- Model observed: Sonnet 5.5, no override. No context handoff since the summary.
- Caller rule: `Dataset::stream_unplaced_rows_with_cancel`'s caller is `open_unplaced_rows_stream` (uncommitted, `cargo check` ok). `StreamStats::unplaced_rows_outcome`'s callers are `EngineSource::completion` and `next_into` (uncommitted). `Completion`'s callers are `EngineSource` and `pump` (committed).

No call was refused.

---

The custodian's note, not the worker's words: the first report of the build of piece P-A of the covering fix, a stop, as it arrived (12029 bytes, sha256 7b5d71c45855359556051accbf63ea185762df927878c1d02ce9b22f152d3779). The commits, the line counts and the files were read from git by the custodian and agree with it. The advisor answered the same hour by a message, with no ruling file: the worker goes on over the tests ceiling of the form, no test is removed or thinned, the new stops are 2,900 lines of tests, 750 of product and 72 files, and the overrun is class 8 in the closing amendment. A second report follows.
