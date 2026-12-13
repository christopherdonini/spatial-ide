# The retry (open-tried-once-more-after-a-notification-before-admission): the reviewer's build gate at f98fcdbb, PASS WITH NOTES

*Filed by the custodian. The report of the reviewer (Opus), the build gate at the words head under ADV-2026-12-11-29 items 3 to 5; by the facts script its first call was at 2026-12-11T22:41:20.005Z and its last at 2026-12-11T23:41:56.075Z, on claude-opus-5-5 alone, its calls Bash 118, Read 16, SubagentHandback 1; the 59 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T23:43:48Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (24139 bytes, sha256 3db0d479ebd03bdcd1b4584989faa2df56d576cdf3c79cc73423646d53ea2c7f). The custodian checked its claimed runs against its logs in D:/wt-data/retry-gates-1211/rv by script: the kernel's log has 72 result lines, 611 passed, 0 failed, 49 ignored; the shell's has 4, 106 passed, 0 failed; the verify:mutation log says PASS; 19 of the 20 mutation logs hold a panic, and the GS1 rebuild's log holds one. The report's path line carries no REPORT PATH label; the custodian checked the path against it.*

---

RETRY BUILD GATE AT f98fcdbb: PASS WITH NOTES; recorded mutations red as recorded 20 of 20; findings 4

Reviewed: cut/open-tried-once-more-after-a-notification-before-admission @ f98fcdbbd72805c3756f7a4d3f6a92b67de045f6 (range W...K, W = b4d174974c1c4641a182c85e053d4ae7c4538046)

**Verdict.** No Correctness or Evidence finding, so nothing blocks. The four findings are Documentation. Each must be fixed before the merge; F4 goes to the advisor first.

**Preflight.** All four checks held:
- HEAD and the branch's ls-remote both print K.
- The porcelain was empty at the start and after every restore.
- The 10 ref files match SIZES.txt (sizes and sha256).
- My recomputed W...K diff and numstat equal ref/diff.txt and ref/numstat.txt byte for byte.

## 1. Suites at K, green first

| Suite | Result | Log |
|---|---|---|
| `cargo test --locked -p spatial-kernel` | exit 0; 72 "test result: ok" lines; 611 passed, 0 failed, 49 ignored. All §4 tests ran ok, W-R1 included. | n-01-kernel-tests.log (hold m-01) |
| `cargo test --locked --manifest-path frontends/shell/src-tauri/Cargo.toml` | exit 0; "104 passed; 0 failed". Both shell tests named ok: `tests::setup_passes_the_open_retry_trace_over_the_managed_session_log` and `tests::a_second_attempt_appends_one_trace_line_to_the_session_log` | n-02-shell-tests.log (m-02) |
| `node scripts/plan/verify-mutation.mjs --base b4d174974c1c4641a182c85e053d4ae7c4538046 --head f98fcdbbd72805c3756f7a4d3f6a92b67de045f6` | exit 0; "verify:mutation PASS — all 12 new test(s) have a recorded mutation naming them." | n-03-verify-mutation.log (m-03) |

Taking the fmt checks and the `node --test` suite from the push runs at D is enough:
- **fmt.** K changes no `.rs` file. Rust fmt ran both of CI's `cargo fmt --check` commands at D and was green. I also ran `cargo fmt --manifest-path frontends/shell/src-tauri/Cargo.toml -- --check` at K myself (rc 0; n-10-fmt-shell-check.log). That check compiles nothing.
- **node --test.** It runs in Governance CI, which was green at D. Its `on.push.paths` list does not name `KNOWN-LIMITATIONS.md`, which is the only file K changes. That is why only Ported notices ran at K, and it passed.

## 2. Every recorded mutation, built as recorded

**How the list was made.** By script I listed every added `RECORDED MUTATION` comment in W...K. There are 14 `//` comments and 3 doc-comment twins of them, over 12 new tests, plus the changed K6 and GS1 comments. From them I built 18 mutations, each by anchored replacement; my dry run found each anchor exactly once in K's file. Mutation m06 is one build run against three tests.

**Older mutations included.** K6's comment says its two older recorded mutations "stand". I built and ran both.

**How each run went.** Each mutation was applied, its test run by name with `--exact`, and K's bytes then restored from `git show K:<path>`. The porcelain was empty after every restore.

- Script: rv/n-04-mutations.mjs. Summary: n-05-summary.log. One log per run: n-05-mNN-NN-*.log. All runs were in one hold (m-04).
- GS1's first build (m05) did not compile, through my own mistake: an unparenthesised struct literal in the `if let` scrutinee. I rebuilt the same mutation with the literal in parentheses: script n-07-gs1-mutation.mjs, log n-08-gs1-mutation.log, hold m-05.

| Form label | Test | Mutation as built | Result | Failed at | Log |
|---|---|---|---|---|---|
| K6 (a) | a_signal_between_arming_and_admission_refuses_the_open | a third attempt when the second returns `ChangeBeforeAdmission` (up to 3) | red | `expect_err("refused before admission")`, line 363 (third attempt admitted) | n-05-m01-01-… |
| K6 (b) | same | the second attempt's `ChangeBeforeAdmission` returned as `SourceChanged` with another detail | red | detail assertion, line 365 (left "mutation: another detail") | n-05-m02-02-… |
| K6, older 1 | same | the Watching arm's refusal path skipped (`if false && (…)`) | red | `expect_err`, line 363 | n-05-m03-03-… |
| K6, older 2 | same | braces restored on the pre-admission detail | red | detail assertion, line 365 | n-05-m04-04-… |
| GS1 | a_signal_recorded_before_a_checks_only_outcome_refuses_the_open | the ChecksOnly arm skips the latch read and admits | red | the helper's `expect_err`, line 423 | n-08-gs1-mutation.log |
| K-R1 (1) | one_change_before_admission_is_tried_once_more_and_the_second_attempt_is_admitted | `open_under` returns the first attempt's refusal (retry guard made `false &&`) | red | `expect("admitted on the second attempt")`, line 733, with `engine.source_changed` | n-05-m06-06-… |
| K-R4 | an_open_project_whose_data_step_meets_one_change_before_admission_opens_on_the_second_attempt | same build as K-R1 (1) | red | `expect("reopened on the second attempt")`, line 110 of open_project_retry.rs, with `engine.source_changed` | n-05-m06-07-… |
| W-R1 | a_file_rewritten_between_arming_and_admission_is_opened_on_the_second_attempt | same build as K-R1 (1) | red | `expect("admitted on the second attempt")`, line 134 of pre_admission_retry_windows.rs, with `engine.source_changed` | n-05-m06-08-… |
| K-R1 (2) | one_change_before_admission_… | on a `Change`, the first attempt's catalog entry not removed (both arms) | red | one-entry assertion, line 740 (two handles) | n-05-m07-09-… |
| K-R1b | one_change_before_a_checks_only_outcome_is_tried_once_more_and_admitted_checks_only | the ChecksOnly arm's `Change` built as `Other` | red | `expect`, line 769 | n-05-m08-10-… |
| K-R1c | the_admitted_open_holds_what_its_own_attempt_read_after_its_own_arming | the recorded one: the refused attempt's removed `Arc<Dataset>` is kept in a static, and the second attempt inserts it under its own handle instead of calling `open_cancellable` | red | `row_count` assertion, line 848: left Some(40), right Some(25). The rewrite did not fail, so the kept `Dataset` does not hold the file (Amendment 2 item 12: recorded as the `row_count` case) | n-05-m09-11-… |
| K-R2 | a_coverage_loss_before_admission_is_not_tried_again | `CoverageLost` built as `ChangeBeforeAdmission` in both arms | red | `expect_err`, line 872 (second attempt admitted) | n-05-m10-12-… |
| K-R2b | the_coverage_lost_fallback_is_not_tried_again | the fallback built as `ChangeBeforeAdmission` | red | arm count, line 935 (2 where 1 is expected) | n-05-m11-13-… |
| K-R2c | an_open_the_engine_refuses_is_not_tried_again_even_with_a_change_recorded | as worded: on an `open_cancellable` error the latch is read, and a recorded `Change` returns `ChangeBeforeAdmission` | red | arm count, line 965 (2 where 1 is expected) | n-05-m12-14-… |
| K-R3 | a_change_before_admission_of_a_cancelled_open_is_not_tried_again | `!cancel.is_cancelled()` dropped | red | arm count, line 1029 (2 where 1 is expected; asserted first, so the `engine.cancelled` half is not reached) | n-05-m13-15-… |
| K-T1 (a) | a_second_attempt_writes_one_trace_line_carrying_the_first_attempts_action | the `eprintln!` of the trace deleted | red | count, line 132 (0) | n-05-m14-16-… |
| K-T1 (b) | same | the line also written at every open | red | count, line 132 (6 lines) | n-05-m15-17-… |
| K-T1 (c) | same | a fixed label "(modified)" | red | action assertion, line 137 | n-05-m16-18-… |
| Shell trace (Amendment 1 item 4) | tests::a_second_attempt_appends_one_trace_line_to_the_session_log | the closure call in `open_under` removed | red | count, line 803 of the shell's src/lib.rs (0) | n-05-m17-19-… |
| Shell pin (Amendment 2 item 2) | tests::setup_passes_the_open_retry_trace_over_the_managed_session_log | `.with_open_retry_trace(..)` removed from `setup`, with the closure kept unpassed | red | first count, line 841 (0) | n-05-m18-20-… |

- K-R1c's recorded mutation could be built, so there is no finding on it, and the worker's version (its mutation 9) was not needed.
- K-R2c and K6 (b) were built as worded.
- Every run failed at the assertion its comment names.
- The summary's "compile:" lines on red runs only match cargo's "error: test failed" line. Every red run printed "running 1 test" and a panic.

## 3. The code against §2a, §8 and the claims

`kernel/src/skp.rs` at K matches the §2a shape:
- **`AttemptRefusal`** is private and has two variants. `ChangeBeforeAdmission` is built at exactly two sites, the Watching arm and the ChecksOnly arm, both from `WatchSignal::Change { action }` read from the latch. Everything else is `Other`: `CoverageLost`, the fallback, an `open_cancellable` error and `unknown_dataset`. Each `SkpError` is today's `error_of(...)`.
- **`open_under`** keeps `pub(crate)` and its callers. It mints the assertion and the identity once, then makes one call. The second attempt happens only on `Err(ChangeBeforeAdmission{..}) if !cancel.is_cancelled()`. Before it, one `format!` line goes to `eprintln!` and to the optional closure. The second result is returned through `map_err(into_error)`.
- **`open_attempt`** has one extra parameter, `set_aside_file_id`, which is the worker's declared departure and is harmless.

§8, item by item:
1. Only a `Change` that is not cancelled is retried.
2. There is no loop.
3. No wait or timer. A search of `open_under` and `open_attempt` for Instant, sleep, Duration, recv, timeout, loop, while, park, wait, Condvar and thread:: matched only prose. The blocking points are mutex locks, `drop(watch)` (which joins the watch threads, is pre-existing, and is required by §2a item 3), and the cancellable `open_cancellable`.
4. The decision matches the variant only.
5. Nothing is kept: the entry is removed, the handle never escapes, and the latch and watch are local and dropped.
6. Nothing is minted or emitted on refusal.
7. The watch is dropped before return on every refusal path.
8. The line holds the action label only and is written once, only on retry. It names no download or cause.
9. There is no string in the window.
10. `engine/`, `protocol/`, `frontends/shell/src`, the capabilities folder, the lockfiles and the descriptor checks have empty diffs.
11. The only added `pub` item is `with_open_retry_trace`. `fire_on_next_arms` and `arm_count` are test-module functions (§4).
12. There is no sleep or poll in the tests. The 100 ms and `BOUNDED_WAIT`/`REWRITE_SIGNAL_WAIT`/`CHILD_WAIT` waits are channel waits declared in §4 and §7.
13. No text names a cause.
14. No timing claim.
15. Both forms take appended text only.

Claims C1 to C8:
- C1, C2, C4, C6, C7 and C8 are pinned and red under their mutations (table above).
- C3 is pinned by K6 and GS1's arm counts, and the "no wait/timer" half by the reading above.
- C5 is unchanged: the sink's `Admitted` arm moved with the body into `open_attempt`, byte-equal apart from the path parameter. K1, K3, K9 and K10 are green in n-01.

§5 against the worker's logs in D:/wt-data/retry-code-1211/w:
- **P-2** (w-06-p2-at-T.log): matches the prediction for every test.
  - K-R4, W-R1, K-R1, K-R1b and K-R1c fail at their `expect` with `engine.source_changed`.
  - K6 and GS1 fail at the arm count (1 vs 2).
  - K-T1 fails at its count (0).
  - K-R2, K-R2b, K-R2c and K-R3 pass.
  - The worker's report swaps the K-R1b and K-R1c labels; its log lines resolve them correctly. Amendment 4 item 3 already records this.
- **P-1** holds: n-01, n-02 and the 20 red runs.
- **P-3** holds: W-R1 asserts the first sink's `Change` in each of its 5 rounds, and it is green in n-01 and in the worker's w-08.

## 4. The shell

- **`append_open_retry_trace`** is private: `append("info", line)` on `Some`, nothing on `None`.
- **The closure in `setup`** passes `handle.try_state::<SessionLog>().as_deref()`. `SessionLog` is managed by type (`app.manage(session_log)`), so the lookup finds it at open time; no open can run before `setup` returns.
- **Where the closure runs.** The open runs under `spawn_blocking` (`commands::open_dataset`), so the closure's file write is off the UI thread.
- **`mod tests`** sits at the end of the file and holds the two tests as Amendment 2 items 1, 2 and 4 word them.
- **One line after fmt (Amendment 3 item 5):** yes. At K, `append_open_retry_trace(handle.try_state::<SessionLog>().as_deref(), line)` is one line of 98 columns, and fmt --check is clean (n-10).
- **The cycle (Amendment 2 item 8).** The managed `Arc<SkpHost>` holds the closure, the closure holds an `AppHandle`, and the handle reaches managed state. The host is also held by `StepRecorder`. No teardown relies on `SkpHost` being dropped:
  - the `RunEvent::Exit` arm calls `recorder.end_session()` explicitly;
  - the `ExitRequested` arm drains publishes and does not touch the host;
  - the emitter thread's `recv()` loop ends at process exit, which is what its comment already describes;
  - watch threads die with the process.

## 5. Item 86 at K

Each clause was checked against the code. All are signable.
1. **Title.** It holds on Windows; on other platforms `ChecksOnly` records no signal (§2c).
2. **Arming before reading.** `arm` comes before `open_cancellable` in `open_attempt`.
3. **"Sets that try aside, keeps nothing it read, and opens once more with a new watch."** The entry is removed, the watch dropped, a new handle and latch made, and `arm()` called again. On a ChecksOnly path the "new watch" is a new arming that may again be checks-only, which is acceptable at operator level.
4. **A change in the second try.** It returns the `engine.source_changed` refusal unchanged, and the message begins "refused: the source file changed while it was open". K6 pins this.
5. **No third try.** Pinned by K6 (a).
6. **Coverage lost, cancelled, engine refusal.** None is tried again; the latch is not read on the `open_cancellable` error path. Pinned by K-R2, K-R3 and K-R2c.
7. **"The window shows nothing of the first; read twice; not measured."** The first attempt runs `open_cancellable` in full before admission refuses it.
8. **The session-log line.** It is written by the closure and holds the fixed words plus the label. The only time in it is the log's own unix-ms stamp, which is not a duration. No line is written for an open admitted at once.
9. **The sitting.** It matches row AD2 of `state/directives/2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-part-ad.md` ("refused with engine.source_changed"; "The copy was online-only"). The OneDrive folder is in the walkthrough's AD2 row.
10. **"Fits"** follows Amendment 4 item 2.
11. **Not established, and not run online-only.**
12. **After admission.** The sink's `Admitted` arm ends the generation, and nothing reloads.

Every symbol in the comment exists with the role given: `open_under`, `open_attempt`, `AttemptRefusal::ChangeBeforeAdmission`, `engine_error_of_pre_admission_signal`, the `SourceChanged` arm of `engine/src/error.rs`, the sink's `Admitted` arm in `open_attempt`, `with_open_retry_trace`, the trace in `open_under`, and `append_open_retry_trace` with the closure in the shell's src/lib.rs. All 11 pinned-by tests exist in the files named.

Amendment 4 item 2 holds. The words "download" and "OneDrive" appear only in "not established" clauses and the sitting record, and no added text names a cause.

One sub-case is named for the source comment (F4).

## 6. The appended texts at D

- **SOURCE-WATCHER Amendment 8.** By script, it equals the form's draft with Amendment 1 item 13's four replacements, byte for byte: the date, the class line, the "changes no code" sentence and item 4. Each anchor was found once.
- **Grandparent note.** Item 1 is Amendment 1 item 14's text, byte for byte. `§1 (i)` resolves to that form's §1 item (i). The heading and class line are the worker's own words (F2).

## 7. The overrun

Every figure in Amendment 4 item 1 matches numstat.txt:

| File | Lines | Budget | Over by |
|---|---|---|---|
| `kernel/src/skp.rs` | 136 | 80 to 130 | 6 |
| `kernel/tests/injected_watch/mod.rs` | 42 | 25 to 40 | 2 |
| `kernel/tests/source_watch_ordering.rs` | 364 | 170 to 240 | 124 |
| `kernel/tests/open_project_retry.rs` | 126 | 120 to 170 | within |
| `kernel/tests/open_retry_trace.rs` | 172 | 90 to 130 | 42 |
| `kernel/tests/pre_admission_retry_windows.rs` | 170 | 110 to 150 | 20 |
| `frontends/shell/src-tauri/src/lib.rs` | 178 | 65 to 115 | 63 |
| `frontends/shell/src-tauri/src/state.rs` | 7 | 3 to 6 | 1 |
| **Total** | **1195** | | |

No line over the budget does anything the form and its amendments do not declare. Every added line is the §2a shape, the declared test-support functions, the §4 and Amendment tests with their declared doubles, or the shell items of Amendments 1 to 3.

The comment-line counts are a different matter (F3).

## 8. The pull request's body

Checked against git and the code:
- **Commits.** The four commits and their subjects match `git log`, and the range `b4d17497..f98fcdbb` is correct.
- **Callers.** I recomputed every caller count with `git grep -c -w` at K, and all are equal. The three `ChangeBeforeAdmission` hits in `source_watch_ordering.rs` are the three RECORDED MUTATION comments. The `fire_on_next_arms` hit in `open_project_retry.rs` is a doc comment. `setup` is named as the builder's product caller.
- **Budget and push runs** are as stated.

Two departures from §9 and the code (F1): the first sentence limits the retry to "an open of a project", and the merge-order sentence leaves out §9's "its item stays the last of the file".

## 9. Posture

- **(a) docs/09, read whole: changes nothing.** The only new output is one local session-log line of fixed words and the engine's label: no path, handle, session reference or token, and no network. Credentials and redaction are untouched, and the `SessionLog` doc is updated to say the trace takes no token.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.**
  - `protocol/` and the data plane have empty diffs.
  - A refused attempt's `DatasetHandle` never leaves `open_attempt` and its catalog entry is removed, so no handle of it can authorise data flow.
  - Tickets, origin and session token are untouched.
- **(c) What the page may call: changes nothing.** `generate_handler!` is unchanged, `capabilities/default.json` has an empty diff, and no command or binding is added. The closure lives only in `setup`.

## Findings

All four are Documentation, must-fix before the merge.

**F1. pr-405-body.md, first paragraph and the "Merge order" paragraph.** Neither text is the human's wording.
- Problem: `open_under` serves both `open_dataset` (Open GeoParquet) and the Open project data step, and the retry depends on the open not being cancelled, so "An open of a project" is narrower than the code. §9's Order also requires that the item stays last.
- Old: "**Draft.** An open of a project is tried once more when the watch reports a change between arming and admission; a change in the second attempt refuses the open as today."
- New: "**Draft.** An open, from Open GeoParquet or Open project's data step, that is not cancelled is tried once more when the watch reports a change between arming and admission; a change in the second attempt refuses the open as today."
- Clause check:
  - both routes: `open_dataset` and `Projects::open_project` call `open_under`, as K-R1 and K-R4 show;
  - "not cancelled": the `!cancel.is_cancelled()` guard, with K-R3;
  - "as today": K6's detail assertion.
- Old: "It takes main in before its merge request (ADV-2026-12-11-25);"
- New: "It takes main in before its merge request, and item 86 stays the last item of `KNOWN-LIMITATIONS.md` (§9's Order; ADV-2026-12-11-25);"

**F2. `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md`, the appended Amendment 2 heading.** These are the worker's words, not the human's.
- Problem: the note is written after that piece's results and merge (its Amendment 1 item 8 gives PR 173), but its first line does not say so. That breaks the template's post-result first-line rule, which SOURCE-WATCHER Amendment 8's heading follows. The lines exist only on this unmerged branch.
- Old: "### Amendment 2 — 2026-12-11, a note read with"
- New: "### Amendment 2 — 2026-12-11, written after this piece's results were seen and after its merge (PR 173): a note read with"

**F3. The retry form, Amendment 4 item 1: the comment-line counts.** These are the custodian's words.
- Problem: counting an added non-blank line as a comment when its text, after leading whitespace, starts with `//` (git diff W to D), my figures differ for four files:

  | File | Amendment 4 | Recount |
  |---|---|---|
  | `kernel/tests/injected_watch/mod.rs` | 9 of 34 | 7 of 34 (each line listed by hand) |
  | `kernel/tests/source_watch_ordering.rs` | 42 of 329 | 41 of 329, as the advisor counted in ADV-2026-12-11-29 item 4 |
  | `kernel/tests/open_retry_trace.rs` | 22 of 160 | 20 of 160 |
  | `kernel/tests/pre_admission_retry_windows.rs` | 29 of 158 | 28 of 158 |

  The other three files agree.
- Fix: the form is append-only, so this goes as a row in the closing amendment, not an edit.
- New row: "Amendment 4 item 1's comment-line counts, recounted with an added non-blank line counted as a comment when its text after leading whitespace starts with `//` (`git diff b4d174974c1c4641a182c85e053d4ae7c4538046 b4ba72578c1b0ad2098e0bd8dc2b2281e1916c33`): `kernel/tests/injected_watch/mod.rs` 7 of 34, `kernel/tests/source_watch_ordering.rs` 41 of 329, `kernel/tests/open_retry_trace.rs` 20 of 160, `kernel/tests/pre_admission_retry_windows.rs` 28 of 158; the other figures stand."

**F4. `KNOWN-LIMITATIONS.md` item 86, the clause "If the watch reports a change during the second try too, the open is refused with the code `engine.source_changed`".** This is the advisor's wording, so it goes to the advisor first and I give no New.
- Problem: when the second try's `open_cancellable` itself fails, `open_attempt` returns the engine's own code without reading the latch, even if a change was reported during that try.
- Weight: reaching this needs a second change inside one open's request round trip that also breaks the engine's read. Under the wording-blocks rule it does not block; it is named so that it can be recorded in the item's source comment.

## Files, paths, departures

**Read:**
- ref/ in full: form.md, both rulings, both worker reports, diff.txt, numstat.txt, pr-405-body.md, ci-push.txt and SIZES.txt.
- In D:/wt/retry at K:
  - `kernel/src/skp.rs` (lines 1000 to 1490, and searches), `kernel/src/lib.rs` (lines 1 to 285);
  - the four new or changed kernel test files in full, and K6/GS1 in `source_watch_ordering.rs`;
  - the shell's `src-tauri/src/lib.rs` (`setup` through `run`'s end, and the tests) and `state.rs` (the `SessionLog` doc and `append`);
  - `commands.rs`'s `open_dataset`;
  - `engine/src/error.rs` (the `SourceChanged` arm) and `engine/src/watch.rs` (action labels);
  - `docs/09` whole, ADR-019 (searches), `capabilities/default.json`;
  - `docs/PREREGISTRATION-TEMPLATE.md` (amendment classes);
  - both appended forms' headings and tails;
  - the AD2 rows of the walkthrough and of the 2026-12-05 answers;
  - `.github/workflows` (`rust-fmt.yml` and `governance-ci.yml` triggers).
- In D:/wt-data/retry-code-1211/w: the listing, w-06-p2-at-T.log and w-09-shell-tests-D.log (searches).

**Paths needed and not given:** none.

**Departures from the brief:**
- My first GS1 mutation build failed to compile through my own construction error. I rebuilt it in a second script and hold (n-07, n-08, m-05) rather than inside the single script.
- `cargo fmt --check` on the shell manifest ran outside a hold, as a light command that compiles nothing and writes nothing.
- A dry-run copy of my mutation script (anchor counts only, no worktree writes) was written to D:/wt-data/retry-gates-1211/tmp.
- I counted K6's two older "stand" mutations as recorded mutations of W...K, which brings the count to 20.
- After each mutation, K's bytes were restored by my script from `git show K:<path>` rather than by a shell redirect.
- PR 370's ADV-2026-12-11-25 cite in the PR body was not resolved; that ruling was not read.

state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-build-gate-reviewer.md

No call was refused.
