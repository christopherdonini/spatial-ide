COVERING P-A BUILD: PUBLISHED 8e5e6abafbd142dbfc79f4622a821dcfee20099f; base b47de7625; commits 8; files 66 of 72 (the form's 69 included the tester's RESULTS.md, which is not mine); product 545 of 750; tests 3,272 of 3,500 with the JSON fixtures counted in (3,051 without them); the literal skp/0.19 to skp/0.20; V2 red at the base yes; engine tests exit 0; kernel exit 0; data plane exit 0; protocol exit 0; shell exit 0; mutations red as named 22 of 22 (the first M16 run left K1 green; K1 was strengthened and is red now); ruled texts found 5 of 5; terms held 4 of 4; cites exit 0; quotes exit 0 for the default whole-tree run and 1 for the changed-files run (explained below); test-claims exit 0; verify-mutation exit 1 (9 of 31 new tests unnamed by any mutation; not edited)

Everything of mine has stopped and every hold is released. The branch is pushed with `git push -q -u origin cut/covering-unplaced-rows` in its own call. `git ls-remote` shows the same head as `HEAD`, and `git status -sb` shows no difference from origin. No pull request was opened.

## 1. What was seen at the base (against section 4's "On main" column)
- V2 (`a_refused_polygon_or_multipolygon_row_appends_nothing`) appended to the base `wkb.rs`: RED, rc=101 (`w-18-base-v2.log`). It fails for both builders: polygon refusals 0 and 1, multipolygon refusals 0 to 2, and the "differs from a fresh builder" checks. So P1 held.
- U14 and U15 at the base copy: GREEN, 2 passed (`w-19-base-u14u15.log`).
- K2 at the base copy: ok, 1 passed, rc=0 (`w-33-base-k2.log`). It used the tag-less `file_b()`, which has the same content as the tagged one at the head.
- S1 and T1 are red at the base by construction: the member does not exist there. T1 and S1 were also seen red under their own mutations (M20 and MT1 below).

## 2. Commits (numstat added and removed, against base)
| hash | subject | files | lines |
|---|---|---|---|
| 597ca0050 | docs: ADR-038, Proposed, and the Note for ADR-034 on the counted rows of one statement | 3 | +64/-0 |
| 60715fdab | feat: data plane: a completed end that carries the count of unread rows and the limit (covering-rider-a-row-counted-as-unread-and-shown) | 7 | +274/-7 |
| 7d0498c8e | feat: engine: the statement for the unplaced rows, with its count and its limit | 5 | +1855/-22 |
| 78a3b9c9c | feat: protocol, kernel: viewport_query takes unplaced_rows; a new literal | 50 | +1129/-155 |
| 291101fb3 | test: engine: the timed series of the unplaced rows, ignored by default | 1 | +355/-0 |
| 4f0abd950 | test: kernel: K1 reads the terminal's bytes as written, so a count in the wrong byte order is seen | 1 | +4/-0 |
| 2254f9463 | docs: engine, data plane, kernel: the recorded mutations of the unplaced-rows tests | 10 | +86/-2 |
| 8e5e6abaf | docs: engine, kernel: three recorded-mutation notes name their test | 2 | +3/-3 |

Whole branch: 66 files, +3,765/-184.

**Figures against the ceilings (added plus removed, base to head; script `w-46-count.mjs`, awk checks beside it):**
- **Product:** 545 of 750.
- **Files:** 66 of 72.
- **Tests, with fixtures** (the coordinator's count): 3,272 of 3,500.
  - That is 2,765 lines in 29 Rust and shell test files, 221 in 15 JSON fixtures, and 286 in tests inside product files.
  - The script's 3,280 also counts the 8 lines of `protocol/skp/tests/conformance/README.md`.
- **Tests, without the fixtures:** 3,051 (2,765 + 286).
- **Documents** (counted apart): 124.
- Clippy and fmt: see section 4.

## 3. Product, by symbol
- **`engine/src/stream.rs`**
  - New: `UNPLACED_ROWS_ROW_LIMIT`, `UnplacedRowsOutcome`, `StreamStats::record_unplaced_rows_outcome` / `unplaced_rows_outcome`, `StreamPlan.unplaced_rows_limit`, `Dataset::stream_unplaced_rows_with_cancel`, `build_unplaced_rows_sql`.
  - `produce` gained the counted loop: guards, then the limit, then the decoder's refusal counted. At the limit the producer closure drops the lease.
  - Seven `StreamPlan` literals got `unplaced_rows_limit: None`. `for_publish` differs from base only by that one line.
  - Caller of `stream_unplaced_rows_with_cancel`: kernel `open_unplaced_rows_stream`.
- **`engine/src/wkb.rs`:** `PolygonBuilder::push_wkb` and `MultiPolygonBuilder::push_wkb` cut back to their entry lengths on a refusal.
- **`engine/src/lib.rs`:** re-exports.
- **`protocol/data-plane`**
  - Added `Completion`, `BatchSource::completion()` (default `None`), `Terminal::CompletedCounted`, `PumpItem::Completed`, and `wire::TERM_COMPLETED_COUNTED = 6` with a 10-byte payload `[6, count BE u64, 0|1]`.
  - Code 5 is reserved and `SUBPROTOCOL` stays `spatial-dp.v0`.
  - `discard_queued` turns a queued completion into `ProducerFailed`, never a completed end.
- **`kernel/src/lib.rs`:** `open_unplaced_rows_stream`, `wrap_unplaced_rows_for_data_plane`, `wrap_with(..., counted)`, and `EngineSource.counted`. `EngineSource::completion` reads the stats' outcome (callers: the pump, and `next_into` for the missing-count check). A counted stream that ends clean without an outcome returns the 47-byte failure text `COUNT_MISSING_DETAIL` (code `engine.internal_inconsistency`). It has no placeholder mark.
- **`kernel/src/skp.rs`:** in `viewport_query_mint`, after `require_live` and before `build_viewport_query`, `unplaced_rows` with a `bbox` that is not null is refused as `skp.unplaced_rows_with_bbox`. The 236-byte refusal text carries `[P6 placeholder] `. The stream and wrap are chosen by the member.
- **`protocol/skp`:** `ViewportQueryRequest.unplaced_rows: bool`, always present with no serde default. `SKP_VERSION` is `skp/0.20`. `SKP-V0.md` gets sections 1, 4 and 5 and a new section 8 entry.
- **Shell:** `types.ts` (`SKP_VERSION`, `unplaced_rows`) and `client.ts` (sends `false`).

## 4. Runs (command, exit code, log, summary)
All logs are in `D:/wt-data/pa-build-1222/w/`. Runs 1 to 3 were in hold m-11, 4 to 6 in m-12, 7 to 9 in m-13 and 10 to 11 in m-19.

| # | Command | rc | Log | Summary |
|---|---|---|---|---|
| 1 | `cargo test --locked -p spatial-kernel` | 0 | `w-47-kernel.log` | 79 "test result: ok", none failed |
| 2 | `cargo test --locked -p spatial-engine` | 0 | `w-48-engine.log` | 70 ok |
| 3 | `cargo test --locked -p spatial-data-plane` | 0 | `w-49-dp.log` | 7 ok |
| 4 | `npm run build` (shell) | 0 | `w-50-shell-build.log` | R6 preparation was not needed: both `node_modules` folders were present |
| 5 | `npm run typecheck` (shell) | 0 | `w-51-shell-typecheck.log` | |
| 6 | `npm test` (shell) | 0 | `w-52-shell-test.log` | 145 files passed; 1,804 tests passed and 1 expected fail |
| 7 | `cargo fmt --all --manifest-path … -- --check` | 0 | `w-53-fmt.log` | |
| 8 | `cargo clippy --locked -p spatial-engine -p spatial-kernel --all-targets` | 0 | `w-54-clippy-ek.log` | warnings only, see below |
| 9 | `cargo clippy --locked -p spatial-data-plane -p spatial-skp --all-targets` | 0 | `w-55-clippy-pp.log` | 0 warnings |
| 10 | `cargo test --locked -p spatial-skp` | 0 | `w-45-skp.log` | lib 34 (S1 included), conformance 1, fixtures 33 |
| 11 | `cargo test --locked -p spatial-kernel --test unplaced_rows_skp` (K1 to K5) | 0 | `w-44-k.log`, again `w-61-k-head.log` | 5 passed |

- The K6 test run (`wire_bytes_invariant`, 3 tests) was rc=0 (`w-38-k6.log`).
- The kernel unit test run (`--lib counted_source`) was rc=0 (`w-39-unit.log`).
- R1, the timed test: run once with `--ignored --nocapture` on 3,000-row stand-in files and 3 trials. rc=0, every "stop met" line false (`w-40-timing.log`). No figures are reported.
- **Heads of the suite runs:** runs 1 to 3 ran at head `291101fb3`. Since then, `4f0abd950` added 4 assertion lines to K1, and `2254f9463` and `8e5e6abaf` changed comments only. After those, `cargo fmt --check` and `cargo check --locked --all-targets` for engine, kernel, data plane and skp were rc=0 (`w-67-fmt.log`, `w-68-check.log`, `w-88-fmt.log`, `w-89-check.log`), as was the shell typecheck (`w-69`). The whole suites were not re-run after those commits.
- **Clippy (run 8):** 13 warnings, none on a line of this diff. `git blame` places the four "very complex type" lines of `kernel/src/lib.rs` and `kernel/src/skp.rs` at base commits. The rest are in untouched files: `renderer/`, `engine/src/app_dirs.rs`, `engine/src/dataset.rs`, `engine/tests/nan_filter_cost.rs`, `engine/tests/lod_tier_builder.rs`, `kernel/src/permission/boundary.rs`, `kernel/src/publish/mod.rs`, `kernel/src/bin/publish-bundle.rs`, `kernel/tests/partitioned_refusal_offers_no_declaration.rs`.
- **Checks (script paths by full path, each foreground with timeout 600000 or moved to the background by the tool):**
  - `verify-cites`: rc=0 (`w-73-cites.log`). PASS: 6,401 files; 340 loose references are advisory and were already there.
  - `verify-quotes`, default whole-tree: PASS (`w-75-quotes-all.log`, 494 checked, 30 baselined).
  - `verify-quotes` with the changed files as arguments: rc=1, 8 "quote not found" (`w-74-quotes.log`):
    - 7 are in `frontends/shell/e2e/console.mjs`. The same 7 appear when that file alone is checked on a copy of the base tree (`w-82-quotes-base.log`).
    - 1 is `frontends/shell/e2e/README.md:248`, a line I changed. Its backtick span `skp, dataset, bbox, bbox_crs, filter, limit, columns, unplaced_rows` now has 8 words, so it counts as a quotation. At base the span had 7 words, and that README alone passed there (`w-83-quotes-base-readme.log`).
    - The changed docs files alone (`docs/`) and the changed kernel, engine and protocol files alone both pass, rc=0. Each shell file alone passes except those two.
    - The tool's default scan set is the preregistrations and ADRs, so these two files are outside what it is built to check. I did not edit the check or the README. The README line is a non-gated documentation sentence.
  - `verify-test-claims`: rc=0 (`w-84-testclaims.log`, 1,445 tests).
  - `moved-map --check`: rc=0 (`w-85-movedmap.log`).
  - `verify-mutation --base b47de7625… --head HEAD`: rc=1 (`w-91-vermut2.log`): "9 of 31 new test(s) have no recorded mutation naming them".
    - The nine: U2, U4, U8, U11, U13, U15, R1, K4 and K5.
    - The form's mutation table names none of them, and the form says U15 has no new code to mutate.
    - The first run had 12 MISS. U1, U9 and K1 had mutations recorded more than 500 characters from their names, so `8e5e6abaf` put each test name in its note's header.
    - The check was not edited.

## 5. Mutations (one edit each, narrow tests by name, reverted, status empty after each)
The full diff of each is in `w/mut-Mnn.diff`, the summary in `w/mut-Mnn.summary.txt`, the logs in `w-1NN-Mnn-k.log`. First-run head is `291101fb3`. Every mutation was applied once, alone. The edit is as the form words it unless the second column says otherwise.

| M | Changed lines and how applied | Red tests, with assertion |
|---|---|---|
| M1 | the `({xmax} - {xmax} = 0) IS DISTINCT FROM TRUE OR \` line removed from `build_unplaced_rows_sql` | U1 "the double members' file", left lacks ids 5, 9, 13; V1 "no filter, no attribute" |
| M2 | ` OR {ymin} > {ymax}` removed | U1 same assertion, left [2..15]; V1 |
| M3 | `IS DISTINCT FROM TRUE` made `= FALSE` at all four members (one change in the text) | U1, left [7..16]; V1 |
| M4 | the parentheses round the six terms removed (opening and closing) | U3 `left == right`, left [2,3,4,5,6]; V1 |
| M5 | `PolygonBuilder::push_wkb`'s cut-back made `if false {` | V2 "polygon refusal 0 left something behind…"; U5 "the stream ended with Some(Arrow(…all columns in a record batch must have the same length))" |
| M6 | the same in `MultiPolygonBuilder` | V2 "multipolygon refusal 0 left something behind…"; U5 "MultiPolygon: no coordinate of a refused row is carried" |
| M7 | the two lines that cut the attribute run (`push_attr_run`, `run_start = row + 1`) removed from the refusal arm | U6 "Some(EncodingMismatch { claimed: attribute `name` has 6 row(s), found: 10 row(s) })" |
| M8 | the same two lines removed from the guard arm | U6, found 9 rows |
| M9 | the refusal arm's guard `if unplaced_rows_limit.is_some()` removed (so every plan counts and goes on) | U14 "a tile: None" |
| M10 | `unread_rows += 1;` added to the guard arm | U7 "Point", left Some(UnplacedRowsOutcome { unread_rows: 5, row_limit_reached: false }) |
| M11 | applied at the end: `row_limit_reached \|\| rows_to_decoder >= limit` in the outcome recorded at the clean end, not as an earlier stop | U9 "limit Some(6)", left unread 1, reached true |
| M12 | `rows_to_decoder += 1;` added to the guard arm | U9 "limit Some(3)", left [2, 3] |
| M13 | the arm `Ok(()) if stopped_at_the_limit => drop(lease),` removed | U10 "the connection that stopped at the limit was given up" (left 1, right 1) |
| M14 | the post-check's send gated by `unplaced_rows_limit.is_none()` | U12 "expected the typed source-changed refusal, got None" |
| M15 | `TERM_COMPLETED_COUNTED` made 5 | D1 `left == right`, left 5 |
| M16 | `to_be_bytes` made `to_le_bytes` for the count | D1 left [6,8,7,6,5,4,3,2,1,1], right [6,1,2,3,4,5,6,7,8,1]. At `291101fb3` K1 stayed GREEN (see below). At `4f0abd950`, K1 red: left [6,1,0,0,0,0,0,0,0,0], right [6,0,0,0,0,0,0,0,1,0] |
| M17 | in `discard_queued`, a completion in the queue gives `CompletedCounted` | D3 "a completion behind a discard is a failure, never code 0 or 6", left 6 |
| M18 | `EngineSource::completion` returns a zero completion for an uncounted stream | K2 `left == right`, left 6 |
| M19 | the refusal's condition made `if false && …` | K3 "refused: ViewportQueryResponse { stream: …, expires_in_ms: 30000 }" |
| M20 | `#[serde(default)]` on the member | S1 "a request with no unplaced_rows must be refused, not read as false: ViewportQueryRequest { … }" |
| M21 | the outcome's recording made `if false && …` | U9 "limit Some(3)", left None; K1 first assertion, left [] |
| M22 | `completion()` returns `None` while `trace::is_enabled()` | K6 "frame 17 (tag 18) differs between the traced and untraced unplaced-rows runs" |

- **M16 and K1:** K1's expected payload came from `wire::completed_counted_payload`, the same function the mutation changes. The strengthening is its own commit, `4f0abd950`: K1 now also compares the payload with the bytes written out in full. K1 was green at that head before the mutation, and red after it (`w-62-mut-m16-again.log`).
- **M21 and K1:** K1 is red at its first assertion, with ids [] delivered. That is a failure end, not a code-0 end, which would have delivered [1,2,4] and failed at the code. This is my reading, not read from a log.
- **Extras, beyond the form's 22** (all red, all reverted):
  - MD2, `pump.rs` asking `source.completion().filter(|_| false)`: D2 red, left [0].
  - MU1, the kernel unit test's branch made `if false && …`: the unit test is red ("a counted stream with no count ended plain, which reads as code 0").
  - MT1, `unplaced_rows: false,` removed from `client.ts`: T1 red, along with three other tests of that file ("expected { skp: 'skp/0.20', …(6) } to have property "unplaced_rows" with value false").
- The recorded notes sit beside each test, with the lines changed and where the mutation was applied differently from the form's wording. D2's and D3's placeholder text is replaced.

## 6. Existing tests edited
- `the_pre_prepare_cancel_exit_stamps_producer_cancelled` (`engine/src/stream.rs`) got a trailing `None,`, the new argument.
- Seven `StreamPlan` literals and 30 `ViewportQueryRequest` literals (24 in 17 kernel test files, 2 in `kernel/src/skp.rs`'s tests, 4 in `commands.rs`'s tests) got the member.
- The skp test `skp_version_is_skp_0_19` was renamed `skp_version_is_skp_0_20`, and the fixture row id `any-version-skp_0_20` became `any-version-skp_0_21`.
- The shell tests `RefusalBlock.test.tsx`, `admitDataset.test.ts`, `saveProject.test.ts`, `client.test.ts` (two request objects), `__tests__/fixtures.test.ts` and `renderTruth.test.ts` got the literal or the member list, and so did `e2e/console.mjs` and `e2e/README.md`.
- In the conformance fixtures, the omitted-filter row `req-viewport-omitted-filter-bboxcrs` needed `"unplaced_rows": false`. The conformance test showed it as a divergence before that.

## 7. The two lists of the literal
- **Files that carry the current literal as a value and changed:** all in commit `78a3b9c9c`.
  - **Shell:** `e2e/README.md`, `e2e/console.mjs`, `RefusalBlock.test.tsx`, `admitDataset.test.ts`, `saveProject.test.ts`, `client.test.ts`, `client.ts`, `types.ts`.
  - **Protocol docs and code:** `SKP-V0.md`, `commands.rs`, `mod.rs`, `tests/fixtures.rs`, `tests/conformance/README.md`.
  - **Fixtures:** `refusals-any-layer.json`, `refusals-at-deserialize.json`, `requests-accept.json`, and the 12 `protocol/skp/tests/data/v0-*-request*.json`.
- **Mentions of `skp/0.19` that only name the version that brought a change, unchanged:**
  - `protocol/skp/SKP-V0.md`: the 0.19 section 8 entry and its heading.
  - `protocol/skp/src/v0/mod.rs`: the doc paragraph on 0.19.
  - `kernel/src/skp.rs`: a comment "from `skp/0.19`, a third value".
  - `protocol/skp/tests/conformance/README.md`: the history lines.
  - `protocol/skp/tests/fixtures.rs`: a mutation line ("the literal back to `skp/0.19`").
  - Filed records under `governance/` and `state/`.
- No `skp/0.19` remains as a value outside filed records. The literal and every fixture are in one commit (`78a3b9c9c`), and no earlier commit of the branch carries `skp/0.20` outside docs.

## 8. Section 8, the thirteen sights (yes means a sight)
1. No. A decoder refusal is counted and the stream goes on (U5, U6).
2. No. The pump asks for a completion only at the source's end. A counted end with no count is a failure (kernel unit test; M21 through K1). A plain stream ends code 0 (K2).
3. No. `unplaced_rows_limit` is `Some` only from `stream_unplaced_rows_with_cancel`. M9 shows U14 red.
4. No. The body of `build_sql` and of the publish entries is identical to base (`w-72-ranges.mjs`). `for_publish` differs only by the added field line.
5. No. V2, U5 and U6.
6. No. Code 5 is never sent (D1 asserts it reserved), and the terminal payload is bytes.
7. No. The SQL has no LIMIT, and V1 holds the text. A stop at the limit sets `row_limit_reached` (U9).
8. No. See section 7.
9. No. The two product strings are the advisor's words.
10. No. No pull request opened or readied.
11. No. I wrote no figure and no gain sentence.
12. No. No command, no file under `capabilities/`, and no change to ticket, origin, session or token. `git diff --name-only` shows no `capabilities/` path.
13. No. The refusal words (with the mark) and the failure detail (no mark) are the ruling's; every other string is in a test.

## 9. The four terms (the human's, ADV-2026-12-22-13 item 2) — held 4 of 4
- **No command added or removed:** only `ViewportQueryRequest` in `commands.rs` gains a member. The command lists in `SKP-V0.md` and `mod.rs` are unchanged.
- **No file under `capabilities/` changed:** the name-only diff has no such path.
- **Only rows of an open file, under the same filter checks:** `viewport_query_mint` runs `require_live` first. `stream_unplaced_rows_with_cancel` takes the same `AdmittedPredicate` and `admit_projection` as the area queries. K3 asserts `skp.unknown_dataset` for a non-live dataset.
- **Nothing changes in who may connect or how a consumer is admitted:** `adapter_ws.rs` changes only the terminal mapping and `discard_queued`. `transport.rs` gains a `Terminal` variant. Origin, token and ticket handling are untouched.

## 10. Ruled texts, printed from the comparison (`w-71-ruled.mjs`)
- ADR-038, whole file equal to its bytes plus the final LF: FOUND (4,264 bytes, sha256 prefix d86c416c3afe).
- The Note in ADR-034: FOUND (1,849 bytes, 467e8bfb93e6).
- The refusal words in `kernel/src/skp.rs`: FOUND (236 bytes, 74acfa436db7), with the placeholder mark before them.
- The failure detail in `kernel/src/lib.rs`: FOUND (47 bytes, b0c2866849fb).
- Statement B in V1's MEASURED text: FOUND (390 bytes, aa622518af1d).
- My first comparison said MISSING for ADR-038 because the bytes file lacks the committed file's final LF. The comparison was corrected, and no file was changed.

## 11. For the closing amendment: why no integration test reaches the end without a count
`wrap_unplaced_rows_for_data_plane` and `EngineSource` (the `counted` flag, `COUNT_MISSING_DETAIL`, the branch in `next_into`) are crate-private in `kernel`, so the integration tests in `kernel/tests/` cannot build a counted wrap around a stream of their choosing. Through the public entry, `open_unplaced_rows_stream` is the only way to a counted source, and the engine always records the outcome before a clean end. So the "clean end with no count" branch is unreachable from outside the crate unless a stream of an ordinary kind is wrapped counted. The unit test `a_counted_stream_that_ends_without_its_count_ends_as_a_failure_never_a_plain_end` does that inside the crate. Under M21 the same branch is reached through K1, which fails by the failure rather than by code 0.

## 12. Readings and departures
- **(a) U12:** the stats outcome stays set after a post-check source change, since `produce` returns Ok. The test asserts only the terminal.
- **(b) The Note with ADR-038 in the first commit:** as ruled.
- **(c) V2:** it gathers the failures of both builders into one list.
- **(d) U5:** refusal 3 cannot be reached by a Point (21 bytes) and is met by other encodings. U5 proves the count, not which of the 31 texts fired.
- **(e) `Some(0)`:** an effective limit of 0 ends the read at the first row that passes the guards, with `row_limit_reached` true, a count of 0 and no row delivered. A file with no row that reaches the decoder ends false and 0.
- **(f) K1 and K3:** K3 exercises the order of the refusals (unknown column, a filter not admitted, a dataset not live). The end with no count is covered by the kernel unit test, which is an extra test of mine that the form does not name, and by M21 through K1.
- **R1:** it takes its trial folder from the env `UNPLACED_TIMING_FILES` (with `UNPLACED_TIMING_EXTENT` and `UNPLACED_TIMING_TRIALS`). Without them it uses 3,000-row stand-in files and 3 trials.
- **Doubles:** `Counting` and `CountingFactory` in `candidate_a.rs`.
- **Not touched:** `kernel/RESULTS.md`, which the form's section 7 lists, is the tester's record. `kernel/README.md` stays with P-B.
- **Symbols that differed at base:** I recorded none after my resumption.
- **Holds:** m-11 to m-20 all ended rc=0 and were released. Each shows between 1 and 17 waiting lines (the other project's turn), and m-11 to m-20 are in `w/m-*-hold.txt`. m-01 to m-10 are earlier (see my first report).
- **Floor checks:** "/c above floor" and "/d above floor" at the start, after steps 2, 4, 7 and 8, before each hold of this resumption, and before and after the push.
- **Pre-gate self-check:** model observed Sonnet 5.5 with no override; no context handoff other than the summaries.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-build-worker-report-3.md

No call was refused.

---

The custodian's note, not the worker's words: the third report of the build of piece P-A of the covering fix, the build done, as it arrived (23003 bytes, sha256 d0afecff277e51bbbbaa7d6177738ad1233d6efd4677c040eb5cfe549ff419ba). Read from git by the custodian and in agreement with it: the head, the same on the remote; the eight commits; the clean tree; the 66 files and the totals of the diff; no path under capabilities/. The logs of the engine's, the kernel's and the data plane's suites were searched and hold no failed test. The counts by kind, the mutations and the ruled texts are the build gates' to repeat. The suites ran at 291101fb3; what came after is one test made stronger and comments. Next, in this order: main taken in once names piece 2 has merged, the timed series, the two build gates.
