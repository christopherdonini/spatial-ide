DONE — new head e6250e51d9f43cd6d8feb3a880992f389d43b142 (parent e41eb8011, as ordered); tree clean; nothing pushed; nothing of mine is running.
REPORT PATH: state/consults/gates/2027-01-01-four-lines-of-the-session-log-keep-their-code-three-more-test-cases-worker-report.md

Order and amendment matched the given sizes and hashes; head, branch and clean tree matched.

THE THREE CASES (paths under frontends/shell/src; each test's mutation comment names the new one)
- T1, diagnostics/refusalForLog.test.ts:35: the detail `{mtime} ${M}` writes `engine.source_changed {}`.
- T2, same file :51-52: the body of `refuse_if_changed` holds `format!("{{{}}}", differing.join(", "))`.
- T3, streaming/tileViewportStreamManager.test.ts:1973-1974: a refused mint with an `Error` that holds M gives `<key>: unknown {}`; `refusedMint` now takes `unknown` (:1959).

RUNS: the two files, 2 files and 72 tests passed on the code as it stands, before the commit (three-cases/green.log). `tsc --noEmit` exit 0 (three-cases/tsc-exit.log).

MUTATIONS (each alone on e6250e51d, restored, porcelain empty after each)
- M7, engine/src/descriptor.rs: `differing.join(", ")` → `differing.join("; ")`, read as text, not built. Red: `the_kept_words_are_the_ones_the_kernel_and_the_engine_write` at refusalForLog.test.ts:52, "to contain 'format!("{{{}}}", differing.join(", "…'". 1 failed, 1 passed.
- M8, tileViewportStreamManager.ts: `${refusalForLog(err)}` → `${err instanceof SkpCallError ? refusalForLog(err) : String(err)}`. Red: `a_refused_tile_line_holds_its_code_and_no_text` at :1974, expected `0:0: unknown {}`, received `0:0: Error: invalid argument qzMARKqz`. Three older tests also go red (:1049, :1197, :1540). 4 failed, 66 passed.
- M9, refusalForLog.ts: the `$` taken off `DIFFERING`. Red: `no_part_of_a_refusal_reaches_the_log_text` at :41, expected `engine.source_changed {}`, received the line with the detail. 1 failed, 1 passed.

NUMSTAT
- The commit: 5+2 refusalForLog.test.ts, 5+2 tileViewportStreamManager.test.ts.
- The branch against its merge base 894f8a6e2: 11 files, 258 lines added plus removed (ceiling 11 / 340).

WHERE I LEFT THE AMENDMENT OR THE PAGE
- T2: `body(descriptor, "pub fn refuse_if_changed(")` takes the right function but runs to the end of the whole `impl`, so it also holds `refuse_if_changed_or_unreadable`. I cut it at the method's own closing brace with `.split("\n    }")[0]`, so the assertion reads that one body, as the amendment says.
- `npm run typecheck`'s pre-step did more than the page foresees: besides NOTICE.txt it ran the bundle viewer's esbuild build and its dist scan (three-cases/typecheck.log). It had finished when I read the log, so I stopped nothing.
- I ran `npx tsc --noEmit` a second time, without the pre-step, to get its exit code into my own log; the first run's code went only to the background task's output, which I did not open.
- The two files were run twice before the commit, because I renamed the new local in T2 between the runs. The tool moved two commands to the background; I waited for each notice and started no second copy.

REFUSALS: none.

---

*Filed by the custodian as the worker gave it, unchanged.*
