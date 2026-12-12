# The retry (open-tried-once-more-after-a-notification-before-admission): the code's worker report, pushed at b4ba7257

*Filed by the custodian. The report of the worker (Sonnet, worker-high), the retry's code under its form and Amendments 1 to 3, cut from PR 370's words head b4d17497 (ADV-2026-12-11-28 item 4); by the facts script its first call was at 2026-12-11T20:30:52.450Z and its last at 2026-12-11T21:46:21.950Z, on claude-sonnet-5-5 alone, its calls Read 28, Bash 197, Write 4, SubagentHandback 1; the 92 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T21:48:31Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (19800 bytes, sha256 9f970677c2b92097d4877eebd77a2bcaa2b66a1b5ff3f3cf26c868e4d76fbc6f). Nothing is changed.*

*The hand-back departs from the brief's report form: its first line is not the brief's first line, it carries no `REPORT PATH:` line, and its refusals section reads "None" with a sentence of its own in place of the brief's last sentence. It is filed as it came, by the brief's path.*

*The custodian checked by git at b4ba7257: three commits on b4d17497, as the report gives them; 11 paths changed; no change under engine/, protocol/, frontends/shell/src, the three lockfiles or the shell's capabilities folder (§5); one `pub` item added, the builder `with_open_retry_trace` (Amendment 1 item 1). A `Claude-Session:` trailer stands on 2 of the three commits, where the brief named one trailer alone. KNOWN-LIMITATIONS item 86 follows the advisor's two directions in §2b and keeps `<ADV id>`: its words wait for the advisor's ruling at this head (ADV-2026-12-11-02 item 2). No pull request is open for the branch.*

---

REPORT: open-tried-once-more-after-a-notification-before-admission. Built, pushed, no PR. Every gate I ran was green. One thing to rule on: the line budgets of §7 and Amendments 1 and 2 are overrun (class 8, see COUNTS).

STATE
- Branch: cut/open-tried-once-more-after-a-notification-before-admission. Base W is b4d174974c1c4641a182c85e053d4ae7c4538046.
- HEAD equals ls-remote: b4ba72578c1b0ad2098e0bd8dc2b2281e1916c33. Porcelain is empty. One push, never forced.
- Commits, newest first (hash, parent, subject):
  - b4ba72578c1b0ad2098e0bd8dc2b2281e1916c33, parent 0ac36ccb2d9904c3b480cad40b7f8340db7fcd44. D: docs, item 86, SOURCE-WATCHER Amendment 8 and the grandparent form note.
  - 0ac36ccb2d9904c3b480cad40b7f8340db7fcd44, parent 84fd35c0c3cf5cd8d128636f5818f164b7667074. H: feat.
  - 84fd35c0c3cf5cd8d128636f5818f164b7667074, parent W. T: test.
- Disk after the push: C: 45924 MB free, D: 151578 MB free.
- My files are in D:/wt-data/retry-code-1211/w/ as w-01 to w-17, plus m-02 to m-13 hold records, mut-01 to mut-15 logs and the scripts.

P-2 AT T (84fd35c0)
Command: cargo test --locked --no-fail-fast -p spatial-kernel --test source_watch_ordering --test open_project_retry --test open_retry_trace --test pre_admission_retry_windows. Log: w-06-p2-at-T.log. It matched the prediction on every test, so I did not stop. Names below are the test names in the log.
- Failed at `expect` with `engine.source_changed` (the message reads "refused: the source file changed while it was open ([P6 placeholder] a notification arrived for this source before admission). ..."):
  - K-R4, `an_open_project_whose_data_step_meets_one_change_before_admission_opens_on_the_second_attempt`, at `open_project_retry.rs:110:10`, `reopened on the second attempt`.
  - W-R1, `a_file_rewritten_between_arming_and_admission_is_opened_on_the_second_attempt`, at `pre_admission_retry_windows.rs:134:14`, `admitted on the second attempt`.
  - K-R1c, `one_change_before_a_checks_only_outcome_is_tried_once_more_and_admitted_checks_only`, at `source_watch_ordering.rs:769:10`, `admitted on the second attempt`.
  - K-R1, `one_change_before_admission_is_tried_once_more_and_the_second_attempt_is_admitted`, at `source_watch_ordering.rs:733:10`, `admitted on the second attempt`.
  - K-R1b, `the_admitted_open_holds_what_its_own_attempt_read_after_its_own_arming`, at `source_watch_ordering.rs:837:10`, `admitted on the second attempt`.
- Failed at the count:
  - K6, `a_signal_between_arming_and_admission_refuses_the_open`, at `source_watch_ordering.rs:371:5`: `K6: the open was tried once more, and not a third time`, left 1, right 2.
  - GS1, `a_signal_recorded_before_a_checks_only_outcome_refuses_the_open`, at `source_watch_ordering.rs:427:9`: `a Change recorded before a checks-only outcome is tried once more, and not a third time`, left 1, right 2.
  - K-T1, `a_second_attempt_writes_one_trace_line_carrying_the_first_attempts_action`, at `open_retry_trace.rs:132:5`: `two trace lines in the child's standard error: []`, left 0, right 2.
- Passed: `an_open_the_engine_refuses_is_not_tried_again_even_with_a_change_recorded` (K-R2c), `a_change_before_admission_of_a_cancelled_open_is_not_tried_again`, `a_coverage_loss_before_admission_is_not_tried_again`, `the_coverage_lost_fallback_is_not_tried_again`, and the older tests. K-R2c, K-R2b and K-R3 are my names for the last three; I have not shown that they map to the form's labels in that order.
- The two shell tests were not part of P-2.

THE CODE AS BUILT (H, 0ac36ccb)
All in kernel/src/skp.rs unless named.
- `enum AttemptRefusal` (private) has two variants. `ChangeBeforeAdmission { action: &'static str, error: SkpError }` and `Other(SkpError)`. `fn into_error(self)` returns the `SkpError`.
- `SkpHost` gains a field `open_retry_trace: Option<Arc<dyn Fn(&str) + Send + Sync>>`, set to `None` in `SkpHost::new`.
- `SkpHost::open_under` mints the claim, takes `req.path` and `req.set_aside_file_id`, and calls `open_attempt` once. It matches the result:
  - `Err(ChangeBeforeAdmission { action, .. }) if !cancel.is_cancelled()` goes on to the second attempt.
  - Everything else is returned through `map_err(AttemptRefusal::into_error)`.
  - For the second attempt it builds `line` by one `format!`, writes it with `eprintln!`, calls the optional closure, then calls `open_attempt` again and returns that result as it is.
  - There is no loop, wait or timer.
- `fn open_attempt(&self, path: &str, assertion, identity, set_aside_file_id: bool, cancel) -> Result<OpenDatasetResponse, AttemptRefusal>` (private) is the old body of `open_under`. Each call mints its own `DatasetHandle`, latch, sink and watch.
  - The `open_cancellable` error returns `Other`.
  - In the Watching arm a recorded `Change` returns `ChangeBeforeAdmission`. A recorded `CoverageLost`, the no-signal fallback and the close race (`unknown_dataset`) return `Other`.
  - In the ChecksOnly arm a recorded `Change` returns `ChangeBeforeAdmission`; `CoverageLost` and the close race return `Other`.
  - The decision is on the enum variant only, never on a code or message text.
- `open_attempt` takes `set_aside_file_id` as an extra parameter (see departures).
- Pub items added: exactly one. `pub fn SkpHost::with_open_retry_trace(mut self, trace: Arc<dyn Fn(&str) + Send + Sync>) -> Self`. `AttemptRefusal` and `open_attempt` are private.
- frontends/shell/src-tauri/src/lib.rs: `fn append_open_retry_trace(log: Option<&SessionLog>, line: &str)`, private. It calls `log.append("info", line)` when `Some` and does nothing otherwise. In `setup`, the host is built as `SkpHost::new(...).with_open_retry_trace(Arc::new(move |line: &str| append_open_retry_trace(handle.try_state::<SessionLog>().as_deref(), line)))`, where `handle` is `app.handle().clone()`. The call and the lookup stand on one line after `cargo fmt`. A `#[cfg(test)] mod tests` at the end holds the two shell tests.
- frontends/shell/src-tauri/src/state.rs: only the `SessionLog` doc comment changed, per Amendment 3 item 3.
- The state.rs sentence, byte-copied from my edit (the new comment lines), reads: "The host's own lines are composed in this crate, but for the open-retry trace, which `SkpHost::open_under` (`kernel/src/skp.rs`) composes from fixed words and the engine's fixed action label and hands to the closure that `setup` (`lib.rs`) gives `SkpHost::with_open_retry_trace`. Those lines, that trace among them, take no token, with one exception that ordinary use does not reach: the origin self-check (`lib.rs`,". The comment is wrapped across `///` lines; the text is the same.

TRACE LINE (verbatim, from the `format!` in `open_under`)
"an open was tried once more: a change notification ({action}) arrived for its source before admission"

ITEM 86 (KNOWN-LIMITATIONS.md, appended after item 79; D)
The text is in the file. Changes I made to the form's draft, each with its direction:
1. §2b direction (a): the draft's sentence "A refused Open project at the human's sitting of 2026-12-05, for a project whose data file the cloud client held online-only, fits the observation of the sitting of 2026-12-05" is replaced. The new text says that an Open project of a project whose data file OneDrive held online-only was refused, and that what fits it is that an open is refused when a change is reported before the open is complete. This also does §2b direction (b), which names OneDrive.
2. Amendment 2 item 15 (what the session log holds): one sentence added. When the second try is made, the session log holds one line for it, which says an open was tried once more because a change notification arrived for its source before admission and gives the engine's label for the change. It holds no path, no name and no duration, and an open admitted at once writes none.
3. Amendment 2 items 16 and 17: "or when the engine itself refuses the file, even if the watch reported a change first" is added to the list of opens not tried again.
4. Where-the-code-does-it comment: "the sink's Admitted arm in open_under" is now "in open_attempt", because the sink moved with the split. I added "SkpHost::with_open_retry_trace and the trace line written in open_under".
5. Pinned-by list: I added `an_open_the_engine_refuses_is_not_tried_again_even_with_a_change_recorded`; `a_second_attempt_writes_one_trace_line_carrying_the_first_attempts_action` in kernel/tests/open_retry_trace.rs; and the two shell tests in frontends/shell/src-tauri/src/lib.rs.
- Left as the draft has it: `ruled in <ADV id>` is still a literal placeholder, because the advisor rules the words at this head. The advisor must fill it.
- The item was not "written after the advisor's ruling". It is the form's draft with the changes above, for the advisor to rule.

THE TWO APPENDED TEXTS (D)
- governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md: Amendment 8, dated 2026-12-11 (from `date -u +%F`). It is the form's draft text with the replacements of Amendment 1 item 13. The class line is "Class 5, a scope narrowed on a ruling. It changes no code itself: the code is that form's piece's, under that form's gates, and none of this piece's gates reopens." Item 4 is "The brief's case (e), §2b's "Watch lifetime" bullet, §7's rows on re-arms per open and on handles and threads per open, and §8 item 6 are read per attempt, with at most one watch standing, and hold for the second attempt:". +11 lines, 0 deleted.
- governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md: "Amendment 2" note, class 5, one item, byte-copied from Amendment 1 item 14: "§1 (i), for a `Change` only, is read with `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` Amendment 8: the open is tried once more, and a `Change` in the second attempt refuses it. GS1 queues its `Change` on two arms. Nothing else changes." +6 lines, 0 deleted. The heading and class line are my wording; I chose "Amendment 2" because the form has only Amendment 1.
- KNOWN-LIMITATIONS.md: +4 lines, 0 deleted.
- All three appends were made by a node script (w/apply-D.mjs) that refused a missing final newline or CRLF.

GATES AT D (b4ba7257)
- `cargo test --locked -p spatial-kernel`: exit 0. 72 `test result: ok` lines; 611 passed, 0 failed, 49 ignored. Log: w-08-kernel-tests-D.log.
- `cargo test --locked --manifest-path frontends/shell/src-tauri/Cargo.toml`: exit 0. `test result: ok. 104 passed; 0 failed`. Both named: `tests::setup_passes_the_open_retry_trace_over_the_managed_session_log ... ok` and `tests::a_second_attempt_appends_one_trace_line_to_the_session_log ... ok`. Log: w-09-shell-tests-D.log.
- `cargo fmt --all -- --check --color never`: EXIT=0 (w-10). `cargo fmt --manifest-path frontends/shell/src-tauri/Cargo.toml -- --check --color never`: EXIT=0 (w-11). Each ran in its own hold.
- `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"`: `tests 623`, `pass 623`, `fail 0`, EXIT=0 (w-12).
- I did not run clippy. Nothing in the brief asked for it.

MUTATIONS (one table-driven node script, one hold, w-13-mutations.log and mut-01 to mut-15 logs)
All 15 went red, each on the test I expected, with the tree restored afterwards (porcelain empty). rc=101 for each. Files are skp.rs unless noted.
1. The retry never taken (guard `if false &&`): fails K-R4, W-R1, K-R1, K-R1b, K-R1c, K6, GS1, and K-T1 also.
2. The cancel condition dropped: fails `a_change_before_admission_of_a_cancelled_open_is_not_tried_again` (K-R3 in my notes), the only red.
3. A third attempt after a second change: fails K6 and GS1, and K-T1 also.
4. `CoverageLost` taken as `ChangeBeforeAdmission` (both arms): fails `a_coverage_loss_before_admission_is_not_tried_again` and `a_coverage_loss_recorded_before_a_checks_only_outcome_refuses_with_its_own_code`, and K-T1 also.
5. The no-signal fallback read as a `Change`: fails `the_coverage_lost_fallback_is_not_tried_again`.
6. An engine refusal taken as `ChangeBeforeAdmission`: fails K-R2c, the only red.
7. The first attempt's catalog entry not removed (Watching arm): fails K-R1, W-R1, K6 and `a_coverage_loss_before_admission_is_not_tried_again`.
8. The ChecksOnly arm builds a `Change` as `Other`: fails K-R1c and GS1.
9. The file read before its watch is armed (arm line moved after `open_cancellable`): fails K-R1b, the only red.
10. The trace line deleted (stderr and closure): fails K-T1.
11. The trace line written at every open: fails K-T1.
12. A fixed action label in the line: fails K-T1.
13. The closure call removed from `open_under`: fails the shell test `a_second_attempt_appends_one_trace_line_to_the_session_log`.
14. `.with_open_retry_trace(..)` removed from `setup` (lib.rs): fails `setup_passes_the_open_retry_trace_over_the_managed_session_log`.
15. The second refusal returned with another code: fails K6 and GS1.
- Two recorded mutations are stand-ins, not the recorded wording. For K-R1b the form's recorded mutation ("the second attempt reuses the first attempt's `Dataset`") is hard to build, so I used "file read before its own arm" (mutation 9). For K-R2c I used "every engine refusal retried" rather than "any refusal retried once a Change is recorded" (mutation 6). The recorded comment lines in the tests still carry the form's wording.
- I did not run the (b) mutation on K6's detail assertion as the comment words it; mutation 15 is my version.
- The first-assertion text of each red is in the mut-NN.log files, not copied here.

COUNTS (`git diff --numstat W...D`; insertions plus deletions in brackets)
- kernel/src/skp.rs: 121/15 [136]. Budget 70 to 110 plus Amendment 1 item 7's 10 to 20, so 80 to 130. Over by 6.
- kernel/tests/injected_watch/mod.rs: 37/5 [42]. Budget 25 to 40. Over by 2.
- kernel/tests/source_watch_ordering.rs: 358/6 [364]. Budget 170 to 240. Over by 124.
- kernel/tests/open_project_retry.rs: 126/0 [126]. Budget 120 to 170. Within.
- kernel/tests/open_retry_trace.rs: 172/0 [172]. Budget 90 to 130. Over by 42.
- kernel/tests/pre_admission_retry_windows.rs: 170/0 [170]. Budget 110 to 150. Over by 20.
- frontends/shell/src-tauri/src/lib.rs: 172/6 [178]. Budget 10 to 20, plus 30 to 50 for the shell test, plus Amendment 2's 25 to 45, so about 65 to 115. Over by about 63.
- frontends/shell/src-tauri/src/state.rs: 5/2 [7]. Budget 3 to 6. Over by 1.
- Code and tests total: 1195 against 663 to 981. Over by 214 (class 8).
- Documents (not in the budget): KNOWN-LIMITATIONS.md 4/0, SOURCE-WATCHER form 11/0, grandparent form 6/0.
- All 11 files: +1182, -34, so 1216 in total.
- `git diff --name-only W D` lists 11 paths, all form files: KNOWN-LIMITATIONS.md, the shell's lib.rs and state.rs, the two governance forms, skp.rs, the injected_watch module and the four test files. No path outside the form's files.
- The overrun is mostly source_watch_ordering.rs: the doc paragraphs and eight new tests with their RECORDED MUTATION comments. I trimmed duplicate doc paragraphs earlier; it is still over.

VERIFY (each in its own background call, at D, w-14 to w-17)
- verify-cites.mjs: PASS, exit 0 ("5067 file(s)", 307 loose references advised).
- verify-quotes.mjs: PASS, exit 0 (276 checked, 244 verified, 30 baselined, 0 errors of any kind).
- verify-test-claims.mjs: PASS, exit 0 (1207 claimed tests across 340 files).
- verify-mutation.mjs --base b4d174974c1c4641a182c85e053d4ae7c4538046 --head b4ba72578c1b0ad2098e0bd8dc2b2281e1916c33: PASS, exit 0 ("all 12 new test(s) have a recorded mutation naming them", both shell tests among them).

THE FOUR NOTES
1. Teardown lead, by function. The closure holds a clone of the app's handle (`app.handle().clone()`) inside the host, and the app manages the host. So the host and the handle hold each other, and the host is not dropped before the process ends. The one place that relies on the host dropping is the session-end emitter thread in `setup`: its `recv()` loop ends only when every `SessionEndSender` clone, the one `SkpHost` holds, is dropped. Its own comment says this "happens when the process is tearing down". The comment is still true because the process exit ends the thread, not the drop. The other teardown I found is the `RunEvent::Exit` handling in the shell's `run` callback (it calls `recorder.end_session()`). It does not use the host. I found no `drop(host…)` anywhere in `kernel/src` or the shell. The only `drop(host.close_dataset(...))` hits are in `kernel/src/project/mod.rs` around lines 842 and 960, which drop a response and not the host. I changed the comment I wrote in `setup` to "so the host is not dropped before the process ends"; I did not change the older emitter comment.
2. Amendment 3 item 5: the closure's call of `append_open_retry_trace(` and its lookup `try_state::<SessionLog>()` stand on one line after `cargo fmt`. They do. I renamed the binding from `trace_handle` to `handle` to make that so.
3. The pin test `setup_passes_the_open_retry_trace_over_the_managed_session_log` counts occurrences by text; mutation 14 shows it goes red when the call is removed. It does not run `setup`.
4. `setup`'s wiring has no run of record beyond that text pin, as Amendment 1 item 5 and Amendment 3 item 1 say. No suite starts the app.

DEPARTURES
- `open_attempt` takes an extra `set_aside_file_id` parameter, because `req` is split before the first attempt.
- w-02's log has a stray `echo rc=` line appended by me.
- I ran rustfmt directly on files, outside a hold, three times: once on the test files and twice on skp.rs and the shell files. This is a light, short command; I did not run cargo that way.
- A pre-commit `cargo test --no-run` compile check was run before committing T, which the brief did not ask for.
- The first `--no-run` of all kernel tests with the code, in w-07, and the fmt checks (w-10 and w-11) were run as foreground Bash calls that waited on the wrapper script; the heavy ones were background calls.
- I launched the shell-test hold in the same turn in which I read the kernel result. The kernel hold had already released (m-08 shows MACHINE_RELEASED), so the two holds did not overlap.
- The dry run of the mutation script wrote one summary into w-13-mutations.log; I deleted that file by its literal path and the real run wrote it fresh.
- The `<ADV id>` placeholder in item 86 stays, as above.
- The `-Minutes` figures in my holds (20, 40, 100) were my own estimates.
- No stop on a hold exit code 96 to 99 occurred.
- Co-Authored-By and Claude-Session trailers are on H and D; T's message has only the Co-Authored-By trailer (it was committed before the attribution reminder reached me).
- I did not push T alone before running the gates, as the brief said no push until the end.

FILES READ (outside my own folder)
The form; kernel/src/skp.rs; kernel/src/project/mod.rs; kernel/src/project/resolver.rs; kernel/src/lib.rs; engine/src/watch.rs; engine/src/error.rs (for the `SourceChanged` arm, a grep only); frontends/shell/src-tauri/src/lib.rs and state.rs; the test files I wrote; KNOWN-LIMITATIONS.md (tail); the two forms I appended to (tails and headings); scripts/plan/verify-mutation.mjs (header and argument parsing). I read no transcript, no task output file and no file under another worktree. Reading the persisted tool output that Claude Code saved for one grep (35.7 KB, under the profile's own folder) was a harness notice, not my choice; I did not open it.

REFUSALS
None. No hook or check refused anything, and no hold exit code 96 to 99 occurred. A tool reminder noted that mutations.mjs had changed on disk; I took that as the current state and did not revert it.

OPEN FOR THE CALLER
- Class 8: the §7 and Amendment budgets are overrun by about 214 lines across the code and test files (see COUNTS).
- The advisor must rule item 86's words and fill `<ADV id>`.
- Whether to take mutations 6 and 9 as the recorded mutations or to record the stand-ins by amendment.
