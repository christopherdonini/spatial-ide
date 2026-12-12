# PR 370 (b2-piece-1c-step-3-recovery-offer): the suites that start no app at the round's head b6681e74, the tester's report

*Filed by the custodian. The report of the tester (Sonnet), the suites that start no app at the head of the recovery form's Amendment 87 round, the series after the reviewer's read (ADV-2026-12-12-12); by the facts script its first call was at 2026-12-12T09:57:57.477Z and its last at 2026-12-12T10:24:42.232Z, on claude-sonnet-5-5 alone, its calls Bash 30, SubagentHandback 1; the 15 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T10:25:08Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (6710 bytes, sha256 602fb5c437bfc0501b08093fd8fe2de8d802ef51231a2db90a155f7c5cc883c4). Nothing is changed.*

*What the custodian read in the tester's logs: the exit codes of steps 2 to 8 are 0, 0, 101, 0, 0, 0, 0, 0; vitest 136 of 136 files and 1736 of 1736 tests passed; the node tests pass 623, fail 0; clippy's log has two lint errors, both in publish.rs, a file the piece does not change (git diff from the merge base to the head names none), and the test line the second names is the same line on main. The 9 CI runs at b6681e74 all completed with success.*

---

RECOVERY NO-APP SUITES AT b6681e744ce399ac940a127c3373c61be1d95024: 7 of 8 green; clippy errors outside publish.rs: 0

Model: I observed myself running as Sonnet 5.5 (claude-sonnet-5-5), as the brief says. No model override. No context handoff. No usage figures at hand.

**Table (steps 2 to 8; all logs are in D:/wt-data/recov-s87-1212/t)**

| Step | Command and folder | Exit code | Log | Result |
|---|---|---|---|---|
| 2 | `cargo test --locked`, in frontends/shell/src-tauri | 0 | t-02-cargo-test.log | See step 2 below |
| 3 | `cargo fmt -- --check`, same folder | 0 | t-03-fmt.log | No output, only rc=0 |
| 4 | `cargo clippy --locked --all-targets -- -D warnings`, same folder | 101 (red) | t-04-clippy.log | 2 errors, both in src/publish.rs; see step 4 below |
| 5 | `npm run verify`, in frontends/shell | 0 | t-05-verify.log | See step 5 below |
| 6 | `npx vitest run`, in frontends/shell | 0 | t-06-vitest.log | Test Files 136 passed (136); Tests 1736 passed (1736); Duration 89.48s |
| 7 | `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"`, in D:/wt/recov | 0 | t-07-nodetest.log | tests 623, pass 623, fail 0, cancelled 0, skipped 0 |
| 8a | `node scripts/plan/verify.mjs`, free | 0 | t-08-verify.txt | verify:plan PASS — D:\wt\recov\governance\PLAN.yaml agrees with the repository. |
| 8b | `node scripts/plan/queue.mjs --check`, free | 0 | t-09-queue-check.txt | queue.mjs --check: CUSTODIAN-QUEUE.md/.json are current. |

The brief said to write the real NN for step 8. I used t-08 for verify and t-09 for queue-check. That is the only departure.

**Step 2, test results (cargo test)**
- The lib unit tests (spatial_ide_shell_lib): `test result: ok. 119 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 10.95s`.
- The main.rs binary (spatial_ide_shell): `ok. 0 passed; 0 failed`.
- tests/sole_caller_scan.rs: `ok. 2 passed; 0 failed`.
- Doc-tests: `ok. 0 passed; 0 failed`.

**Step 4, clippy errors**
Clippy is recorded, not a check of this piece. The log has two errors, both in src/publish.rs:
1. `large_enum_variant` ("large size difference between variants") at the enum `SummaryOutcome`, src\publish.rs line 226. The brief expected `PrepareOutcome`, but the log names `SummaryOutcome`. Its Summary variant holds a `PublishSummary` of at least 264 bytes, and the next largest variant (Refused) holds at least 24. Clippy's help text suggests `Box<PublishSummary>`. This error is in the lib build.
2. `needless_borrows_for_generic_args` ("the borrowed expression implements the required traits"), src\publish.rs line 2145, col 36. The code is `Dataset::open(&d.join("parcels.parquet"))` in a test. It appears only in the lib test build, as the second of 2 errors.

Errors outside src/publish.rs: 0. Because of the first error, `cargo build` stopped, so the build reported "could not compile `spatial-ide-shell` (lib) due to 1 previous error" and "(lib test) due to 2 previous errors". Other lints in files that were not reached might not show. I did not run clippy again.

**Step 5, `npm run verify`**
This is the chain of typecheck, check:dev-origin, check:origin-event, verify:adr-index, build, check:dist-clean, check:dist-notice, test, test:residency-trace, test:citation-integrity, test:s5d-verdict and test:scratch-store. The log's last line is rc=0. The `tsc --noEmit` type check and the build passed. The result lines as the log prints them:
- `checkDevOriginConsistency: PASS -- vite.config.ts's server.port (5180) matches tauri.conf.json's build.devUrl ("http://localhost:5180")'s own port.`
- `checkOriginEventName: PASS -- lib.rs's and originSelfCheck.ts's ORIGIN_SELF_CHECK_MISMATCH_EVENT both equal "origin-self-check-mismatch", and their kind discriminants agree: ["mismatch","unverifiable"].`
- `adrIndex: PASS -- 35 ADRs, index in docs/README.md matches every Status line`
- `check:dist-clean: PASS -- 0 hits for 25 instrument identifiers, 0 surviving call sites for 2 expected-absent-caller identifiers, and >=1 surviving call site each for 7 expected-present identifiers, across 4 dist file(s).`
- `check:dist-notice: PASS -- all 3 required notice strings, all 26 Vite package name(s), and all 335 linked crate name(s) found across 4 dist file(s); ...` The line is cut here and continues in the log. It reports the sha256 checks as re-verified and `libduckdb-sys 1.10505.0` as the version the manifest pins.
- test (vitest): Test Files 136 passed (136), Tests 1736 passed (1736).
- test:residency-trace: all lines `ok -`; I did not count them separately.
- test:citation-integrity: tests 7, pass 7, fail 0 (as the log prints them).
- test:s5d-verdict: tests 7, pass 7, fail 0 (as the log prints them).
- test:scratch-store: tests 23, pass 23, fail 0 (as the log prints them).

The citation-integrity and s5d-verdict counts are my reading of the log's two `ℹ tests 7` blocks, in log order. The scratch-store block is the 23-test run just before the final rc line.

**Step 6, vitest**
136 files and 1736 tests passed. No file or test failed, so there is no failing assertion to quote. The log ends with a jsdom performance hint (136 environments, 315.15s tracked); it is not an error.

**Hold times (from the mtime of each m-NN-hold.txt, local time)**
The hold files record each hold and release; I did not time the runs separately.
- Step 2 (cargo test): the hold file was last written at 10:59:53, with no wait lines.
- Step 3 (cargo fmt): the hold waited behind another project's turn. m-03-hold.txt carries 14 `MACHINE_WAITING shared` lines, and was last written at 11:13:45 when it released. I did not read the other project's lines further.
- Step 4 (clippy): last written 11:14:23.
- Step 5 (verify): 11:17:15.
- Step 6 (vitest): 11:18:55.
- Step 7 (node --test): 11:21:30. Its node test reported duration_ms 145725.
- Every hold ended with `MACHINE_RELEASED project=SpatialIDE`. Exit codes 96 to 99 were never returned.

**Checkout and disk**
- At the start, HEAD was H, the `ls-remote` printed H, and the porcelain was empty.
- At the end, HEAD is still H and the porcelain is empty (no tracked file changed).
- df at the start, in MB available: C: 45575, D: 157390.
- df at the end: C: 45553, D: 157147.
- Both were above the stop floors (C: 40960, D: 30720).

**Files read**
Only logs in D:/wt-data/recov-s87-1212/t, and the output of git and df.

**Paths needed and not given:** none.

**Departures from the brief:** step 8's second file is t-09 (see above); nothing else departed. No `npm ci`, no app, no git write, nothing run twice.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-suites-that-start-no-app-at-b6681e74-tester-report.md

No call was refused.
