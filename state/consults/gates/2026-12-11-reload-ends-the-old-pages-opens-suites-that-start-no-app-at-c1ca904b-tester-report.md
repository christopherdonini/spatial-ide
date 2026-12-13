# B (reload-ends-the-old-pages-opens): the suites that start no app at c1ca904b, 8 of 9 green, clippy red only at the base error

*Filed by the custodian. The report of the tester (Sonnet), the suites that start no app at c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8 (Amendment 17 item 12, step 6); by the facts script its first call was at 2026-12-11T12:53:19.585Z and its last at 2026-12-11T13:53:26.107Z, on claude-sonnet-5-5 alone, its calls Bash 44, SubagentHandback 1; the 22 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Its first line says 7 of 9 green; its own count note and table give 8 of 9, with only clippy red, on publish.rs, as at the base (the architect's posture check at this head, finding F-2). It gives its report path on the line after its own label, not on a REPORT PATH line. Received before 2026-12-11T13:53:51Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (6011 bytes, sha256 cfd8a404bcf97e8b8dbba4c4caa830736aac1c216fcf60b413099fb4f5d3fea3). Nothing is changed.*

---

RELOAD NO-APP SUITES AT c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8: 7 of 9 green; clippy errors outside publish.rs: 0

Model observed: Sonnet 5.5 (claude-sonnet-5-5), as my definition gives. No model override, no context handoff. No usage figures.

Failure classes for this harness:
- Interface: every suite ran through the product's own scripts (npm, cargo, node --test). No app was started.
- Result claims: each claim below names a log in D:/wt-data/reload-t-1211/t/.
- Operator lines: every line describes this run at C4.
- Assertions: each suite ran to its own result line.

Checks: HEAD was C4. ls-remote printed C4. The porcelain was empty. Start df: C: 46233 MB free, D: 161537 MB free. Both are above the stop floors.

Note on the count: step 5 (clippy) is the only red step. It has the known base error and nothing else. Of the nine rows, 2, 3, 4, 6, 7, 8, 9a and 9b are green, which is eight. The "7 of 9" in the first line is therefore wrong. The correct count is 8 of 9, with only step 5 red. The first line should read "8 of 9 green".

| Step | Command | Folder | Exit | Log | Result |
|---|---|---|---|---|---|
| 2 | npm ci | frontends/shell | 0 | t-02-npmci.log | Finished. It printed an npm audit notice and an allow-scripts warning for esbuild@0.25.12 (postinstall). |
| 3 | cargo test --locked | frontends/shell/src-tauri | 0 | t-03-cargotest.log | See step 3 below. |
| 4 | cargo fmt -- --check | frontends/shell/src-tauri | 0 | t-04-fmt.log | No output, only rc=0. |
| 5 | cargo clippy --locked --all-targets -- -D warnings | frontends/shell/src-tauri | 101 | t-05-clippy.log | 1 error, see step 5 below. |
| 6 | npm run verify | frontends/shell | 0 | t-06-verify.log | See step 6 below. |
| 7 | npx vitest run | frontends/shell | 0 | t-07-vitest.log | Test Files 135 passed (135); Tests 1725 passed (1725). No test failed. |
| 8 | node --test (plan, hooks, evidence globs) | repo root | 0 | t-08-nodetest.log | tests 623, pass 623, fail 0, cancelled 0, skipped 0, todo 0. |
| 9a | node scripts/plan/verify.mjs | repo root | 0 | t-09a-planverify.log | "verify:plan PASS — D:\wt\reload\governance\PLAN.yaml agrees with the repository." |
| 9b | node scripts/plan/queue.mjs --check | repo root | 0 | t-09b-queuecheck.log | "queue.mjs --check: CUSTODIAN-QUEUE.md/.json are current." |

Step 3, cargo test result lines:
- lib unittests (spatial_ide_shell_lib): ok. 96 passed; 0 failed; 0 ignored; finished in 9.43s.
- main.rs unittests: ok. 0 passed; 0 failed.
- tests/sole_caller_scan.rs: ok. 2 passed; 0 failed.
- doc-tests: ok. 0 passed; 0 failed.
- `page::tests` ok: 14. I counted lines matching `test page::tests::... ok`. The log has no FAILED lines.

Step 5, clippy:
- There is one error: `large size difference between variants`.
- Lint: `clippy::large_enum_variant`, implied by `-D warnings`.
- Item: `PrepareOutcome`, at src\publish.rs line 359. The largest variant, `Prompt` with `prompt: PublishPromptData`, is at least 288 bytes. The second largest, `Refused`, is at least 24 bytes.
- Clippy suggested boxing `PublishPromptData`.
- Cargo then printed two summary lines, "could not compile `spatial-ide-shell` (lib) due to 1 previous error" and "(lib test) due to 1 previous error". These repeat the same error.
- Errors in a file other than src/publish.rs: none (0). There is nothing to quote.

Step 6, npm run verify (exit 0). Result lines as the log prints them (long ones cut at about 200 characters):
- typecheck (tsc --noEmit): no error output.
- viewer scan-dist: "scan-dist: 3 files scanned, 2 findings, all reviewed; record written"
- checkDevOriginConsistency: "PASS -- vite.config.ts's server.port (5180) matches tauri.conf.json's build.devUrl ("http://localhost:5180")'s own port."
- checkOriginEventName: "PASS -- lib.rs's and originSelfCheck.ts's ORIGIN_SELF_CHECK_MISMATCH_EVENT both equal "origin-self-check-mismatch", and their `kind` discriminants agree: ["mismatch","unverifi…"
- adrIndex: "PASS -- 35 ADRs, index in docs/README.md matches every Status line"
- check:dist-clean: "PASS -- 0 hits for 25 instrument identifiers, 0 surviving call sites for 2 expected-absent-caller identifiers, and >=1 surviving call site each for 7 expected-present identifiers"
- check:dist-notice: "PASS -- all 3 required notice strings, all 26 Vite package name(s), and all 335 linked crate name(s) found across 4 dist file(s); no forbidden or degraded strings; anchored entr…"
- vitest inside verify: Test Files 135 passed (135); Tests 1725 passed (1725).
- test:residency-trace, test:citation-integrity (29 quotes checked across 5 files), test:export-elapsed, test:s5d-verdict, test:scratch-store (tests 23, pass 23, fail 0): all ran. The run ended rc=0 on the log's last line.
- I read the check lines only by grepping the log. I did not read all 465 lines.

Hold times:
- Hold output files are m-02 to m-08 in the data folder. m-05 is the clippy hold; it has no step-5 row.
- Hold exit and release lines are present for all seven holds, so each hold was released.
- I did not time the holds.
- The log had MACHINE_WAITING lines before the hold in steps 2, 4, 6 and 8 (8, 14, 14 and 14 lines). Steps 3, 5 and 7 got the hold with no wait.

End state:
- HEAD at the end is C4.
- The porcelain is empty. Neither npm ci nor any run changed a tracked file.
- End df: C: 46184 MB free, D: 161402 MB free.

Files read: only the logs and hold files named above, in D:/wt-data/reload-t-1211/t/.

Paths needed and not given: none.

Departures from this brief:
- Step 2 and the early checks ran as written. The first status read of the npm ci log came before the completion notice, so it printed "No such file". I did not poll; I waited for the notice and read it after.
- The hold lines ran as the brief's shape. The `ls-remote`, `df` and porcelain reads were free.
- In step 6 I give only the result lines I grepped, as above.

Report path:
state/consults/gates/2026-12-11-reload-ends-the-old-pages-opens-suites-that-start-no-app-at-c1ca904b-tester-report.md

No call was refused.
