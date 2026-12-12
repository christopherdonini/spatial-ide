# G3 (cut/g3-export-of-a-new-local-folder): the suites that start no app at 4f1eb71a, tester report

*Filed by the custodian. The report of the tester (Sonnet), G3's suites that start no app, run at the final head 4f1eb71a itself (ADV-2026-12-12-04 item 7; ADV-2026-12-12-05 items 2 and 3); by the facts script its first call was at 2026-12-12T03:03:07.726Z and its last at 2026-12-12T03:42:29.693Z, on claude-sonnet-5-5 alone, its calls Bash 40, SubagentHandback 1; the 20 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T03:43:09Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7633 bytes, sha256 0647e79e6da93d8dc62a41220ee8f859e561d8716bf358dc5c9efafbfa7af643). Nothing is changed. Clippy is not a check of this piece (ADV-2026-12-12-05 item 3): the closing amendment, Amendment 14 item 7, records its two errors with the commit of each line.*

---

G3 NO-APP SUITES AT 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6: 7 of 8 green; the two page-check tests passed: yes; clippy errors on lines added after e42549bd: 0

Model observed: Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff. No usage figures at hand.

Failure classes as they apply to this harness:
- Interface: every suite ran through the product's own commands (cargo, npm, npx, node), with no app started.
- Result claims: each claim below points to a log in D:/wt-data/g3-noapp-1212/t.
- Operator-facing lines: the lines below describe what was measured at W.
- Assertions: the two page-check tests are named by their own `ok` lines in t-02-cargo-test.log.

## Steps 2 to 8
The 8 steps are the 7 numbered steps 2 to 8 plus step 8's two free runs counted separately. Seven are green and clippy is red.

| Step | Command (folder) | Exit | Log | Result |
|---|---|---|---|---|
| 2 | `cargo test --locked` (frontends/shell/src-tauri) | 0 | t-02-cargo-test.log | green, see below |
| 3 | `cargo fmt -- --check` (same) | 0 | t-04-fmt.log, t-04-rc.txt | green, no output |
| 4 | `cargo clippy --locked --all-targets -- -D warnings` (same) | 101 | t-05-clippy.log | RED, 2 errors, none on a line added after e42549bd |
| 5 | `npm run verify` (frontends/shell) | 0 | t-06-verify.log | green |
| 6 | `npx vitest run` (frontends/shell) | 0 | t-07-vitest.log | 134 files passed (134), 1711 tests passed (1711), 0 failed |
| 7 | `node --test` over scripts/plan, scripts/hooks and scripts/evidence (repo root) | 0 | t-08-nodetest.log | tests 623, pass 623, fail 0, cancelled 0, skipped 0 |
| 8a | `node scripts/plan/verify.mjs` (repo root) | 0 | t-09-planverify.log | `verify:plan PASS — D:\wt\g3\governance\PLAN.yaml agrees with the repository.` |
| 8b | `node scripts/plan/queue.mjs --check` (repo root) | 0 | t-10-queue.log | `queue.mjs --check: CUSTODIAN-QUEUE.md/.json are current.` |

Step 8a's exit code is in t-09-rc.txt. The step 3 to 7 exit codes are in t-04-rc.txt, t-05-rc.txt, t-06-rc.txt, t-07-rc.txt and t-08-rc.txt. The step 2 code is in t-02-rc.txt.

## Step 2, test result lines (verbatim)
- Library tests (spatial_ide_shell_lib): `test result: ok. 113 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 11.88s`
- Binary (spatial_ide_shell, main.rs): `test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s`
- tests/sole_caller_scan.rs: `test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s`
- Doc-tests: `test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s`

The two page-check tests each ran and passed, by their lines in the log:
- `test publish::tests::an_export_of_the_current_page_runs_and_writes_no_page_line ... ok`
- `test publish::tests::an_export_whose_page_ended_before_its_picker_answered_runs_nothing ... ok`

## Step 4, clippy (2 errors; main is known red here)
1. `error: large size difference between variants` (lint `clippy::large_enum_variant`). It is at src\publish.rs line 226, item `pub enum SummaryOutcome`. The Summary variant holds a PublishSummary of at least 264 bytes, and the Refused variant at least 24 bytes. This error stops the lib build: `error: could not compile spatial-ide-shell (lib) due to 1 previous error`.
2. `error: the borrowed expression implements the required traits` (lint `clippy::needless_borrows_for_generic_args`). It is at src\publish.rs line 2145, col 36, in the test module. The line is `let pinned = Dataset::open(&d.join("parcels.parquet")).unwrap();`. This error stops the lib test build: `error: could not compile spatial-ide-shell (lib test) due to 2 previous errors`.

Neither error is on a line added after e42549bd.
- The diff is saved as t-03-diff-since-e42549bd.txt (219 lines).
- The new-side hunks in publish.rs are at lines 593 to 597, 603 to 610, 617 to 618, 623 to 624, 642 to 647, 1396, 1400, 1402 to 1403, 2571 to 2572, 3575 to 3576 and 3605 to 3725.
- Lines 226 and 2145 fall in none of them. So no error is quoted as one the later commits added.
- I did not compare against main's own clippy output, so I make no claim about the state at e42549bd.

## Step 5, verify result lines (as printed)
- typecheck (`tsc --noEmit`): exit 0, no error lines.
- `checkDevOriginConsistency: PASS -- vite.config.ts's server.port (5180) matches tauri.conf.json's build.devUrl ("http://localhost:5180")'s own port.`
- `checkOriginEventName: PASS -- lib.rs's and originSelfCheck.ts's ORIGIN_SELF_CHECK_MISMATCH_EVENT both equal "origin-self-check-mismatch", and their kind discriminants agree: ...` (line truncated at 200 characters)
- `adrIndex: PASS -- 35 ADRs, index in docs/README.md matches every Status line`
- build: vite build ran. The build and generate:notice steps ran three times in the chain, and the log shows no failure.
- `check:dist-clean: PASS -- 0 hits for 25 instrument identifiers, 0 surviving call sites for 2 expected-absent-caller identifiers, and >=1 surviving call site each for 7 expected-present identifiers, ...` (truncated at 200 characters)
- `check:dist-notice: PASS -- all 3 required notice strings, all 26 Vite package name(s), and all 335 linked crate name(s) found across 4 dist file(s); no forbidden or degraded strings; ...` (truncated at 200 characters)
- test (embedded vitest): ` Test Files  134 passed (134)` and `      Tests  1711 passed (1711)`
- test:residency-trace: `== 76 passed, 0 failed ==`
- test:citation-integrity: `== 30 passed, 0 failed ==`
- test:s5d-verdict: tests 7, pass 7, fail 0
- test:scratch-store: tests 23, pass 23, fail 0
- Overall `npm run verify` exit code: 0.

## Step 6, failing tests
None. Vitest ran 134 files and 1711 tests, and all passed.

## Hold times
Hold lines are in m-02, m-04, m-05, m-06, m-07 and m-08 (m-NN-hold.txt). Each shows `MACHINE_HOLD` then `MACHINE_RELEASED`. The step 2 hold waited behind another turn first (`MACHINE_WAITING` lines in m-02-hold.txt). No exit codes 96 to 99 occurred. I did not time each hold in wall-clock seconds, so there are no per-step durations. The only run timing is vitest's own finished-in lines inside the logs.

## HEAD, porcelain and disk
- Start: HEAD was W. `ls-remote` printed W. The porcelain was empty.
- End: HEAD is W and the porcelain is empty. No run changed a tracked file.
- df at start: C: 45789 MB free (440891 used). D: 132710 MB free (344214 used).
- df at end: C: 45764 MB free (440916 used). D: 131315 MB free (345609 used).
- Both stayed above the floors of 40,960 MB for C: and 30,720 MB for D:.

## Files read
- The logs and rc files in D:/wt-data/g3-noapp-1212/t.
- D:/wt/g3/frontends/shell/src-tauri/src/publish.rs, a few lines around line 2145, to name the clippy item.
- Git output from `rev-parse`, `ls-remote`, `status --porcelain` and `diff -U0` on D:/wt/g3.

## Paths needed and not given
None.

## Departures from the brief
- Step 2's brief form puts `PREFIX` before `timeout`. I did that, and I added a small `echo "rc=$rc" > ...-rc.txt` line to each hold command to record the exit code. Steps 8a and 8b ran in plain background calls with the same rc-file pattern, as steps 8 allows.
- One of my Bash calls (the vitest rc and grep reads, chained with the node-test hold) printed no stdout in its own result. I re-read the same logs in a separate call, so the figures above come from that second read.
- Steps 8a and 8b are counted as two of the "8" in the first line. That is my reading of "7 of 8".

REPORT PATH: state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-suites-that-start-no-app-at-4f1eb71a-tester-report.md

No call was refused.
