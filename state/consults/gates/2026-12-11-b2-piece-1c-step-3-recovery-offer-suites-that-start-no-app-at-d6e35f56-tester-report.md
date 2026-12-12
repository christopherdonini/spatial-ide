# PR 370 (b2-piece-1c-step-3-recovery-offer): the suites that start no app at the main-in merge d6e35f56, 7 of 8 green, clippy red in publish.rs alone

*Filed by the custodian. The report of the tester (Sonnet), the suites that start no app at PR 370's main-in merge d6e35f56 (ADV-2026-12-11-25 item 2); by the facts script its first call was at 2026-12-11T17:08:57.686Z and its last at 2026-12-11T17:57:28.796Z, on claude-sonnet-5-5 alone, its calls Bash 36, SubagentHandback 1; the 18 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T17:57:54Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (6727 bytes, sha256 d826b9c558d3f07083d04dd324426fbe71b4385ea4ed156c337b111a03a13dc2). Nothing is changed.*

---

RECOVERY NO-APP SUITES AT d6e35f569fc3c55dc1b07b9e003d3e6ba6407ab2: 7 of 8 green; clippy errors outside publish.rs: 0

Model observed: Sonnet 5.5 (claude-sonnet-5-5), as my definition gives. No model override and no context handoff. No usage figures at hand.

Four failure classes for this harness:
- Interface: I ran each suite through the project's own commands (cargo, npm, npx, node --test, the plan scripts). No app, dev server, port or e2e suite was started.
- Result claims: every result below points to a log in D:/wt-data/recov-t-1211/t/. Those logs are files of mine, not part of the repo.
- Operator-facing lines: every line below describes what was measured at d6e35f56.
- Assertions: each count is the runner's own summary line. Step 4's failure is a compiler error, reported as printed.

Checks at start: HEAD was C1. ls-remote printed C1 for the branch. The porcelain was empty. df -m: C: 46030 MB free, D: 175004 MB free. Both are above the stop thresholds.

| Step | Command | Folder | Exit | Log | Result |
|---|---|---|---|---|---|
| 2 | cargo test --locked | frontends/shell/src-tauri | 0 | t-02-cargo-test.log | see below |
| 3 | cargo fmt -- --check | frontends/shell/src-tauri | 0 | t-03-fmt.log | empty log, no diff |
| 4 | cargo clippy --locked --all-targets -- -D warnings | frontends/shell/src-tauri | 101 | t-04-clippy.log | 1 error, in publish.rs |
| 5 | npm run verify | frontends/shell | 0 | t-05-verify.log | all checks PASS (below) |
| 6 | npx vitest run | frontends/shell | 0 | t-06-vitest.log | 137 files passed, 1742 tests passed, 0 failed |
| 7 | node --test (the three globs) | repo root | 0 | t-07-nodetest.log | tests 623, pass 623, fail 0, cancelled 0, skipped 0 |
| 8a | node scripts/plan/verify.mjs | repo root | 0 | t-08a-planverify.log | verify:plan PASS, PLAN.yaml agrees with the repository |
| 8b | node scripts/plan/queue.mjs --check | repo root | 0 | t-08b-queuecheck.log | CUSTODIAN-QUEUE.md/.json are current |

The 7 green steps are 2, 3, 5, 6, 7, 8a and 8b. Step 4 is the red one.

**Step 2, each test binary's result line (verbatim):**
- src\lib.rs unittests: `test result: ok. 102 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 9.38s`
- src\main.rs unittests: `test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s`
- tests\sole_caller_scan.rs: `test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s`
- Doc-tests: `test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s`

**Step 4, every error in the log:**
1. lint "large size difference between variants", file src\publish.rs line 359, item `PrepareOutcome` (the `Prompt` variant is the largest at 288 bytes or more; `Refused` is second at 24 bytes or more). This is the known red on main.
2. "could not compile `spatial-ide-shell` (lib) due to 1 previous error". This is the same error.
3. "could not compile `spatial-ide-shell` (lib test) due to 1 previous error". This is the same error.

No error is in a file other than src/publish.rs, so there is nothing to quote. The count outside publish.rs is 0. Clippy stopped at the lib, so it did not report on the other targets.

**Step 5, each check's result line (verbatim or cut at the ellipsis):**
- typecheck (`tsc --noEmit`): no output, exit 0. It ran in the pretypecheck chain, which also built the viewer and generated the notice.
- check:dev-origin: `checkDevOriginConsistency: PASS -- vite.config.ts's server.port (5180) matches tauri.conf.json's build.devUrl ("http://localhost:5180")'s own port.`
- check:origin-event: `checkOriginEventName: PASS -- lib.rs's and originSelfCheck.ts's ORIGIN_SELF_CHECK_MISMATCH_EVENT both equal "origin-self-check-mismatch", and their `kind` discriminants agree: ["mismatch","unverifiable"].`
- verify:adr-index: `adrIndex: PASS -- 35 ADRs, index in docs/README.md matches every Status line`
- build: ran, with the viewer's scan-dist line "3 files scanned, 2 findings, all reviewed; record written". This line shows a reviewed row "app.js local-filesystem-path 7291: not found" next to two rows marked "matched". It did not fail the build.
- check:dist-clean: `check:dist-clean: PASS -- 0 hits for 25 instrument identifiers, 0 surviving call sites for 2 expected-absent-caller identifiers, and >=1 surviving call site each for 7 expected-present identifiers, across 4 dist file(s).`
- check:dist-notice: `check:dist-notice: PASS -- all 3 required notice strings, all 26 Vite package name(s), and all 335 linked crate name(s) found across 4 dist file(s); ...` The full line is in t-05-verify.log.
- test (vitest): 137 files passed, 1742 tests passed.
- test:residency-trace: `== 76 passed, 0 failed ==`
- test:citation-integrity: `== 30 passed, 0 failed ==`
- test:export-elapsed: pass 5, fail 0.
- test:s5d-verdict: pass 7, fail 0.
- test:scratch-store: pass 23, fail 0.

**Step 6:** `Test Files  137 passed (137)` and `Tests  1742 passed (1742)`. No test failed, so there is no assertion text to give.

**Holds:**
- Steps 2, 3 and 4 started their holds at once, with no MACHINE_WAITING lines.
- Steps 5 and 6 each logged 14 MACHINE_WAITING lines before their holds were granted. Each line reads: turn of SpatialIDE held by pid 69800 since 2026-12-11T17:19:53.802Z. This was my own project's turn queue.
- Step 7 started at once.
- Every hold was released: m-02 to m-07 each end with MACHINE_RELEASED. Hold logs are m-02-hold.txt to m-07-hold.txt.
- I did not time the holds by wall clock. The vitest run itself took 82.96s and the node --test run 133.9s.

**End state:**
- HEAD: d6e35f569fc3c55dc1b07b9e003d3e6ba6407ab2.
- Porcelain: empty. No tracked file changed. The build and notice steps wrote only ignored or generated output.
- df -m at the end: C: 46015 MB free, D: 173603 MB free.

**Files read:** the logs and hold files named above in D:/wt-data/recov-t-1211/t/. I read no file in the checkout, and the scripts only read their own inputs.

**Paths needed and not given:** none.

**Departures from the brief:**
- I ran a placeholder `echo` in the background while waiting for step 2. It touched nothing, and its completion notice arrived before step 2's own. I did not mistake it for step 2.
- Steps 5 and 6 carry the PREFIX environment variables as the brief gives them. The npm scripts themselves do not use CARGO_TARGET_DIR.
- Steps 8a and 8b are free, so they ran with no hold, each with output redirected to a log. The brief did not name those two log files, so I named them t-08a and t-08b.
- No other departure.

REPORT PATH: state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-suites-that-start-no-app-at-d6e35f56-tester-report.md

No call was refused.
