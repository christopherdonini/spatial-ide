# G3 (cut/g3-export-of-a-new-local-folder): the reviewer's read at 8312a597 after the page-check round, PASS WITH NOTES

*Filed by the custodian. The report of the reviewer (Opus), G3's read after the page-check round, the words commit and the claims commit, under ADV-2026-12-12-02 item 7 and ADV-2026-12-12-01 item 3; by the facts script its first call was at 2026-12-12T02:39:17.205Z and its last at 2026-12-12T02:51:57.042Z, on claude-opus-5-5 alone, its calls Bash 56, Read 56, Grep 12, SubagentHandback 1; the 28 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T02:53:05Z (date -u, the hold note) and saved by script from the harness's own saved copy of the hand-back (which carries no indent), with one line feed added at its end (63129 bytes, sha256 e24f36863dd3966e6a9eed4e7fbe279f5cb412c24aa2b8fc6ec2cb7d4140bad4). Nothing is changed. Its finding 2 went to the advisor before any word changes (ADV-2026-12-12-03 item 5), with the architect's F1 on the same case.*

---

G3 PAGE-CHECK READ AT 8312a5973e98448761d2c795fcc897dba4a2c36e, REVIEWER: PASS WITH NOTES; shape and order as ruled: yes; an export outlives its page: no; red then green and both mutations red: yes; texts byte for byte: yes; texts true at H: 41 of 43 clauses; pins hold: 17 of 17; table true: yes; posture in those points and effects alone: yes; findings: 3, of which before the merge: 3; reviewed cut/g3-export-of-a-new-local-folder @ 8312a5973e98448761d2c795fcc897dba4a2c36e

Under §22, nothing fails on Correctness and nothing fails on Evidence. All three findings are Documentation and must be fixed before the merge. In "texts true at H", the 2 clauses not counted are not untrue. They are claims that no run of this project shows something, and the code cannot confirm or deny those. "An export outlives its page: no" leaves out one case: ADR-037's own residual, already named, which needs timing inside one request round trip (item 1).

Commits: N e42549bd056d4179c0435b47256a460435ec203f; red d49be29245acb0d1a4e05b22078798c4f07b5231; green fb0be2f84e100c2f6e529fd4c83f36738b909976; words 0b9c370984e3d02e462611345475c89a3f181f04; claims and H 8312a5973e98448761d2c795fcc897dba4a2c36e. origin/main after the fetch: 7fe1f7806ae89d90755160d98a8d87d5c77d3a27.

## 1. The round against Amendment 13 and ADV-2026-12-12-02 items 3 to 6

**The shape, by symbol.**
- **Where the page's number is taken.** `binding_publish_export` (commands.rs) takes `let page = pages.current_page();` as the first statement of its body. That is before `export_inputs` and before `app.dialog()…set_parent(&window).save_file`. `binding_publish_export_e2e_destination` does the same before `export_inputs`.
- **The new read.** `Pages::current_page` (page.rs) is `self.lock().page`, read under the mutex. It is the only change to page.rs.
- **The page's arguments.** `pages: State<'_, Arc<Pages>>` is injected by Tauri, so the page passes no new argument. lib.rs's `setup` manages `Arc::new(page::Pages::new())` with no condition.
- **Where the comparison stands.** Both commands pass `run_export` the check `move || pages.current_page() == page`.
  - In `run_export` (publish.rs) the check is the first statement of the async body given to `run_exclusive`.
  - `run_exclusive` first calls `RunningPublishes::try_insert(key, cancel)` and returns `None` if the key is taken. Only then does it run the body.
  - So the comparison comes after `try_insert`.
  - It comes before `spawn_blocking(export_with_progress …)`, and so before all of the export's first work: the taken-name check (`resolve_destination` and `NameTaken`), `compose_summary` and the digest, `ensure_pinned_with_progress`, `preflight`, the grant, `AuditLog::open_for` and `boundary::execute`.
  - The picker is in the command, before `run_export`, so it comes before both.
- **What it answers.** When the numbers differ it answers `Ok(ExportOutcome::Cancelled)`, which is the variant `export_with_progress` returns for `EnsurePinnedOutcome::Cancelled`.
  - No progress event is emitted.
  - `run_exclusive` then removes its own key.
  - Because the check stands before `export_with_progress`'s `picked == None` arm, an ended page's dismissed picker also answers `Cancelled`. ADR-037's note says this: "whatever the picker answered".
- **The session-log line.** `log("info", PAGE_ENDED_BEFORE_PICKER_LINE)` is written only on that branch. The constant's text, byte for byte, is `an export did not run: its page ended before its Save picker answered`.
  - The closure the commands pass is `move |level, message| crate::log_fixed_line(&log_app, level, message)`.
  - `log_fixed_line` is a private function at the end of lib.rs that takes `(&tauri::AppHandle, &'static str, &'static str)` and calls `try_state::<SessionLog>()` and then `append`.
  - `SessionLog::append` (state.rs) writes `<unix-ms> <level> <message>`.
  - No `.append(` call is in commands.rs code. The four grep hits are all in its scan test and that test's doc. The scan test is unchanged.

**The race.** I find no order of a page end and an export start in which the export still runs its first work for a page that has ended.
- `page_started` raises `s.page` inside `self.change(…)`, under the Pages mutex. Only after that does it spawn the `page-end` thread that runs `run_end`, which calls `RunningPublishes::cancel_all` under the RunningPublishes mutex.
- The export does `try_insert` (RunningPublishes mutex) and then, in program order on the same task, the comparison (Pages mutex).
- **If the comparison reads the old number:** its Pages lock came before `page_started`'s. So `try_insert` happens before the raise, the raise before the thread spawn, and the spawn before `cancel_all`. `cancel_all` then finds the token, unless the body has already finished, and then nothing outlives its page.
- **If the comparison reads the new number:** the export ends there.
- **Before the comparison:** the picker phase and the time in `export_inputs` hold the number taken at entry, so any end in those phases is seen.
- **What is left is the declared residual.** A command of the old page that the host begins handling after the raise takes the new number. That needs timing inside one request round trip.
- What a cancel does to an export that is already running is unchanged. It is the "A publish, running" row and ADR-018's, and this round did not change it.

**The declared gap of item 5.** It is what the code leaves and nothing more. The only window is between the raise in `page_started` and the command's first statement, and the gap names it. ADR-037 already carries this for opens: Consequences, "Residual, named." (paraphrase: a command of the old page that the host begins handling after `Started` has been handled counts as the new page's, and this needs timing inside one request round trip). The note's item 5 extends it to exports.

**Amendment 13's lists.**
- **Block-on-sight items (a) to (g):** none occurs.
  - (a), (b) and (c): the order is as above.
  - (d): `on_exit_requested`, `EXIT_DRAIN_CEILING`, `cancel_all`, `page_started` and `run_end` are not in the diff.
  - (e): no string the window shows is added. The only new string is the log constant.
  - (f): the line is a fixed constant.
  - (g): no `.append(` was added to commands.rs, its scan test is untouched, and `log_fixed_line` takes `&'static str` only.
- **Invalidators:** none holds.
  - PE-1 is red under M-PE at its destination assertion.
  - No existing assertion changed. The only deleted line in e42549bd..H is the old `run_export<E>(` signature line.
  - No dependency, command, manifest or page-argument change.
- **Files and counts:** four files, `git diff --numstat` from N gives 180 inserted and 1 deleted, which is 181 against the ceiling of 200. The red commit is 164+1, the green 17+1.
- **Amendment 13 itself:** it was committed on main at 9fe5c5cdc526ab8d8b73fda803d9e80dcb8d18dc (2026-12-12T02:37:18+01:00), before d49be292 (02:44:43+01:00). Its section on main at 9fe5c5cd and at origin/main is byte-equal to ref am13.md (cmp 0). So it is class 9, declared before any code of the round.

## 2. Tests and mutations

**PE-1, `an_export_whose_page_ended_before_its_picker_answered_runs_nothing` (publish.rs tests).** It tests what Amendment 13 names, in its order.
- It uses a real `Pages::new()`, takes `taken = pages.current_page()`, and calls `end_page`. That builds real `EndParts` with a real `SkpHost::new` and calls `pages.page_started(parts)`, then joins the end's thread. It asserts that the number changed.
- `run_for_page` then runs the real `run_export` with the check `current.current_page() == taken`, which reads the same `Pages`.
- Assertions, in order:
  1. `!dest.exists()`, first;
  2. `Cancelled`;
  3. `!log.exists()` (the `AUDIT_LOG_ENV` file);
  4. the grant count is 0;
  5. `content_pin().is_none()` on an unpinned fixture;
  6. the recorded lines equal exactly `["info an export did not run: its page ended before its Save picker answered"]`, a literal of the test's own;
  7. `running.len() == 0`.

**PE-2, `an_export_of_the_current_page_runs_and_writes_no_page_line`.** It uses a real `Pages` with no end. It asserts `Success { .. }` and that no line was recorded.

**The red, the green and the two mutations**, from the round worker's logs in D:/wt-data/g3-pe-1212/w:

| Run | Log (bytes, sha256) | Result |
|---|---|---|
| Red PE-1 at d49be292 | w-05-red-pe1.log (998, 08c25d02…) | 1 test, FAILED. The failing line, in paraphrase of its form: panicked at publish.rs, line 3673, column 9, message `an export wrote its destination for a page that had ended`. At d49be292 that is the destination assertion: H's line 3689, less the 16 net lines the green commit adds above it. This is the reason the amendment names: the export ran and wrote. |
| Red PE-2 at d49be292 | w-06-red-pe2.log | ok |
| Green PE-1 at fb0be2f8 | w-09-green-pe1.log | ok |
| Green PE-2 at fb0be2f8 | w-10-green-pe2.log | ok |
| M-PE at fb0be2f8 | w-14-mpe-pe1.log (1399, 9df3601d…) | FAILED, panicked at publish.rs, line 3686, column 9, `an export wrote its destination for a page that had ended`. The constant warns as dead code at line 595, H's line, so this is the green tree mutated. The mutation turns 4 lines into 1, which moves H's line 3689 to 3686. So this is the destination assertion. |
| M-PE2 at fb0be2f8 | w-17-mpe2-pe2.log (1012, 44e97bf1…) | FAILED, panicked at publish.rs, line 3723, column 9. The verbatim message is `a page line was written: ["info an export did not run: its page ended before its Save picker answered"]`. It is H's line 3723, PE-2's no-line assertion; the mutation turns 4 lines into 4. |

- **Mutation script:** w-12-mutate.mjs (read whole) replaces the exact 4-line block. It needs Old to occur exactly once and New zero times.
  - M-PE replaces the block with `let _ = (&page_current, &log);`.
  - M-PE2 moves `log(…)` above the `if`.
  - w-13, w-15, w-16 and w-18 each read "old count 1 new count 0".
- **Whole suite:** w-19 and w-20 show lib 113 passed (PE-1, PE-2, `a_page_end_cancels_registered_publishes` and `exit_requested_cancels_a_running_publish_and_its_staging_directory_is_removed` among them), sole_caller_scan 2 passed, and no failure.
- **End state:** w-21 shows HEAD fb0be2f8, its two parents, ls-remote at fb0be2f8 and an empty porcelain. w-22 is the numstat. w-23-diff.txt has the sha256 of ref round.patch.
- **Commands and exit codes are not in these logs.**
  - The logs show a name-filtered `cargo test` run ("112 filtered out").
  - Each failing log ends with cargo's `error: test failed, to rerun pass `--lib``, which cargo prints when it exits non-zero. Each passing log ends on `test result: ok`.
  - The report says each run was inside a hold whose log is `m-NN-hold.txt`. Those files are named only as a pattern and I did not look for them (see paths needed).

**Does a test lose an assertion or a test over e42549bd..H?** No.
- The range has 1 deleted line, the signature.
- The two existing `run_export` call sites gained only `|| true` and `recording_log().0`.
- r-15 and r-16 show that the body of `a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token` differs from N to H by exactly those two added lines.

## 3. The two texts against the code at H

**Byte for byte (r-13, rc 0).**
- **ADR-037:** the file at H is its bytes at fb0be2f8, plus one empty line, plus fence 1 of adv-12-03.md (3018 bytes). It sits at lines 195 to 214 of 214, after item 1 of "Open".
- **KNOWN-LIMITATIONS.md:** the file at H is its bytes at fb0be2f8, plus one empty line, plus fence 2 (1843 bytes). It sits at lines 583 to 585 of 585, after item 79's comment.
- The claims commit touches neither file. Neither text holds a path-colon-digit cite.

**ADR-037, Note 2026-12-12, clause by clause.**
- **Preamble**
  - (a) Appended under ADV-12-02 and ADV-12-03 under the delegation: true (the rulings).
  - (b) The words are the advisor's on the architect's draft at e42549bd, and none is the human's: true (adv-12-03 item 2; the architect's F1 draft).
  - (c) Nothing above the heading is edited: true (r-13, a pure append).
  - (d) §4's prepare row stays and is read with the note: true (the row is unchanged at H).
  - (e) No `path:line`, and the tree is authoritative: true (grep count 0).
  - (f) "Implementation: … Amendment 13": true on main (9fe5c5cd). G3's form at H has no Amendment 13 (observation O1).
- **Item 1**
  - (a) No prepare command, no pending attempt and no 600 s limit: true. At H a grep of the host and page sources finds `binding_publish_prepare`, `PendingAttempt`, `PENDING_ATTEMPT_TTL`, `prepare_with_query` and `UnknownAttempt` nowhere; `from_secs(600)` occurs once, in a test's mutation comment.
  - (b) An export is one command that opens its own Save picker and exports when it answers: true (`binding_publish_export`).
- **Item 2**
  - (a) It notes the number at entry, before the inputs and the picker: true (`current_page` is the first statement).
  - (b) Nothing is registered while the picker is open, a page end does not reach it, and no command can dismiss the dialog: true. `try_insert` is reached only in `run_exclusive`. Every `dialog()` call (three in commands.rs, two in lib.rs) opens a picker or a message.
  - (c) It registers its token, then compares before any work: true (`run_exclusive`, then the body's first statement). Finding 2 names one case.
  - (d) If they differ, the export ends there: true.
  - (e) It answers `Cancelled`, the pin-cancel answer, whatever the picker answered: true (`export_with_progress`'s `EnsurePinnedOutcome::Cancelled` arm; the check comes before the `None` arm).
  - (f) No taken-name check, pin, grant, audit record, write or destination: true (the check is before `export_with_progress`; PE-1).
  - (g) One session-log line of fixed words with no handle, path or identity: true (`PAGE_ENDED_BEFORE_PICKER_LINE`, `log_fixed_line`). Finding 2 names one case.
  - (h) An export that runs writes no such line: true (PE-2; M-PE2 red).
  - (i) The new page shows nothing: true. No event is emitted, and the answer goes back to the old page's call.
- **Item 3**
  - (a) The end raises the number before it cancels (§3 (i)): true (`page_started`, then `run_end`'s `cancel_all`).
  - (b) An end before the comparison is seen: true.
  - (c) An end after it finds the token registered and cancels it: true while the export's body runs. If the body has finished, there is no token and nothing outlives its page.
  - (d) No test shows the order, which is read in the code: true.
- **Item 4**
  - (a) A dev reload, a suite's `page.reload()` and a script navigation end the page: true (each raises a main-window `Started`; lib.rs's `on_page_load` Started arm calls `start_page_end`).
  - (b) The picker is given the calling window as its parent: true (`.set_parent(&window)`).
  - (c) "so that the window takes no input…; no run of this project shows that it takes none": cannot say from the code. It is the purpose and a statement about runs, and it agrees with Amendment 11 item 4's declared gap.
  - (d) "If it takes none, Ctrl+R, F5 and the context menu do not end the page then": true as a conditional.
- **Item 5**
  - (a) The residual holds for an export as for an open: true (Consequences, "Residual, named.").
  - (b) An old-page export handled after `Started` notes the new number and is not seen: true (`current_page` after the raise).
- **Item 6.** The debug command notes the number and makes the same comparison: true (`binding_publish_export_e2e_destination`).

**KNOWN-LIMITATIONS item 87.** Not the human's wording; the comment says it is the advisor's.
- S1 (the bold sentence): true, by the code above.
- S2 "An export opens a Save picker.": true.
- S3 "…the picker is not closed.": true by the code, since no code closes it.
- S4 "…nothing is exported: no folder… no audit record…": true (PE-1).
- S5 "The window says nothing about it.": true.
- S6 "The app's session log gets one line, which says that an export did not run.": true. Finding 2 names one case.
- S7a "read from the code and pinned by a test of the host": true (PE-1).
- S7b "no run of this project shows…": cannot say.

**Its comment.**
- C1, ruled in ADV-12-03 on fb0be2f8: true.
- C2, the case and the fix are ADV-12-02 and Amendment 13: true.
- C3, ADR-037's note says the same: true.
- C4, `binding_publish_export` takes `Pages::current_page` at entry and uses `set_parent`: true.
- C5, `run_export` compares first inside the body that `run_exclusive` runs, answers `Cancelled` and writes `PAGE_ENDED_BEFORE_PICKER_LINE` through `log_fixed_line`: true. The write goes through the closure the commands pass.
- C6, pinned by PE-1: true.
- C7, the declared gap is Amendment 11 item 4: true (the form at H, Amendment 11 item 4, "Declared gap").
- The directive path it cites exists at H.

**Count.** 43 clauses: 41 true, 2 cannot say (Note 4(c) and S7b), 0 untrue. Three of the true clauses (Note 2(c), Note 2(g) and S6) carry finding 2's named case. Because an untrue clause goes to the advisor before any word changes, finding 2 goes to the custodian for the advisor. I propose no words.

## 4. The claims commit and the table

**r-11-claims.mjs output, whole (rc 0):**
```
OK   claims commit touches exactly the 8 manifest paths (touched 8)
OK   claims commit deletes no line (deletions: 0,0,0,0,0,0,0,0)
OK   H's parent is the words commit 0b9c370984e3
OK   docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md: H = parent bytes + append (pure append)
OK   docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md: blob at parent 6712e3a90e3a = manifest blobAtHead
OK   docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md: append 472 bytes, sha256 = manifest
OK   docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md: append has no CR
OK   governance/forms/engine/MULTIPOLYGON-MP1-PREREGISTRATION.md: H = parent bytes + append (pure append)
OK   governance/forms/engine/MULTIPOLYGON-MP1-PREREGISTRATION.md: blob at parent 0f6ebf52e5f0 = manifest blobAtHead
OK   governance/forms/engine/MULTIPOLYGON-MP1-PREREGISTRATION.md: append 367 bytes, sha256 = manifest
OK   governance/forms/engine/MULTIPOLYGON-MP1-PREREGISTRATION.md: append has no CR
OK   governance/forms/frontends/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md: H = parent bytes + append (pure append)
OK   governance/forms/frontends/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md: blob at parent 0c601ccde324 = manifest blobAtHead
OK   governance/forms/frontends/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md: append 926 bytes, sha256 = manifest
OK   governance/forms/frontends/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md: append has no CR
OK   governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md: H = parent bytes + append (pure append)
OK   governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md: blob at parent ce645091dd48 = manifest blobAtHead
OK   governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md: append 937 bytes, sha256 = manifest
OK   governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md: append has no CR
OK   governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md: H = parent bytes + append (pure append)
OK   governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md: blob at parent c6eade165cea = manifest blobAtHead
OK   governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md: append 675 bytes, sha256 = manifest
OK   governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md: append has no CR
OK   governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md: H = parent bytes + append (pure append)
OK   governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md: blob at parent 5649f756d5b7 = manifest blobAtHead
OK   governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md: append 1457 bytes, sha256 = manifest
OK   governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md: append has no CR
OK   governance/forms/kernel/BUNDLE-REDACTION-SCAN-PREREGISTRATION.md: H = parent bytes + append (pure append)
OK   governance/forms/kernel/BUNDLE-REDACTION-SCAN-PREREGISTRATION.md: blob at parent 11763ec0d179 = manifest blobAtHead
OK   governance/forms/kernel/BUNDLE-REDACTION-SCAN-PREREGISTRATION.md: append 372 bytes, sha256 = manifest
OK   governance/forms/kernel/BUNDLE-REDACTION-SCAN-PREREGISTRATION.md: append has no CR
OK   governance/forms/kernel/MODULE-DOCS-STALE-STATEMENTS-PREREGISTRATION.md: H = parent bytes + append (pure append)
OK   governance/forms/kernel/MODULE-DOCS-STALE-STATEMENTS-PREREGISTRATION.md: blob at parent a608b74c216f = manifest blobAtHead
OK   governance/forms/kernel/MODULE-DOCS-STALE-STATEMENTS-PREREGISTRATION.md: append 379 bytes, sha256 = manifest
OK   governance/forms/kernel/MODULE-DOCS-STALE-STATEMENTS-PREREGISTRATION.md: append has no CR
OK   pins written in the appends: 17
OK   pin  1 docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md line 99: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt=true; superseded outside backticks=true; same hash at H=true; filed by 4091022d3c4e (as docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md its line 99, same bytes=true)
OK   pin  2 governance/forms/engine/MULTIPOLYGON-MP1-PREREGISTRATION.md line 329: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_license_refusal_reaches_prepare_with_progress_before_any_pin_is_taken=true; superseded outside backticks=true; same hash at H=true; filed by 1bf49b251965 (as engine/MULTIPOLYGON-MP1-PREREGISTRATION.md its line 329, same bytes=true)
OK   pin  3 governance/forms/frontends/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md line 9: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_pending_attempt_121s_old_is_still_taken_within_the_ttl=true; superseded outside backticks=true; same hash at H=true; filed by f20526812300 (as frontends/shell/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md its line 9, same bytes=true)
OK   pin  4 governance/forms/frontends/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md line 107: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_pending_attempt_past_its_ttl_is_treated_as_unknown=true; superseded outside backticks=true; same hash at H=true; filed by f20526812300 (as frontends/shell/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md its line 107, same bytes=true)
OK   pin  5 governance/forms/frontends/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md line 218: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_pending_attempt_past_its_ttl_is_treated_as_unknown=true; superseded outside backticks=true; same hash at H=true; filed by bf2d2d508d08 (as frontends/shell/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md its line 218, same bytes=true)
OK   pin  6 governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md line 203: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered=true; superseded outside backticks=true; same hash at H=true; filed by ff5783296af7 (as frontends/shell/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md its line 203, same bytes=true)
OK   pin  7 governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md line 219: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_second_execute_on_the_same_attempt_id_is_unknown_not_a_stale_approval=true; superseded outside backticks=true; same hash at H=true; filed by ff5783296af7 (as frontends/shell/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md its line 219, same bytes=true)
OK   pin  8 governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md line 220: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt=true; superseded outside backticks=true; same hash at H=true; filed by ff5783296af7 (as frontends/shell/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md its line 220, same bytes=true)
OK   pin  9 governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md line 187: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter=true; superseded outside backticks=true; same hash at H=true; filed by 2869813b10df (as governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md its line 187, same bytes=true)
OK   pin 10 governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md line 198: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter=true; superseded outside backticks=true; same hash at H=true; filed by b005d5556e4d (as governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md its line 198, same bytes=true)
OK   pin 11 governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md line 97: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_second_execute_on_the_same_attempt_id_is_unknown_not_a_stale_approval=true; superseded outside backticks=true; same hash at H=true; filed by 4a2bb003ec9d (as frontends/shell/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md its line 97, same bytes=true)
OK   pin 12 governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md line 98: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt=true; superseded outside backticks=true; same hash at H=true; filed by 4a2bb003ec9d (as frontends/shell/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md its line 98, same bytes=true)
OK   pin 13 governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md line 99: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_row_predicate_refuses_through_prepare_with_the_p0_message_and_stashes_nothing=true; superseded outside backticks=true; same hash at H=true; filed by 4a2bb003ec9d (as frontends/shell/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md its line 99, same bytes=true)
OK   pin 14 governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md line 102: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names an_unpinned_dataset_still_refuses_through_the_pin_free_path_but_prepare_now_pins_it=true; superseded outside backticks=true; same hash at H=true; filed by 4a2bb003ec9d (as frontends/shell/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md its line 102, same bytes=true)
OK   pin 15 governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md line 105: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_license_refusal_reaches_prepare_with_progress_before_any_pin_is_taken=true; superseded outside backticks=true; same hash at H=true; filed by 4a2bb003ec9d (as frontends/shell/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md its line 105, same bytes=true)
OK   pin 16 governance/forms/kernel/BUNDLE-REDACTION-SCAN-PREREGISTRATION.md line 222: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt=true; superseded outside backticks=true; same hash at H=true; filed by ed2024c24015 (as kernel/BUNDLE-REDACTION-SCAN-PREREGISTRATION.md its line 222, same bytes=true)
OK   pin 17 governance/forms/kernel/MODULE-DOCS-STALE-STATEMENTS-PREREGISTRATION.md line 271: in its own file=true; = pins-17=true; rev 6ae28e782e09 ancestor of origin/main=true; line hash at rev=true; names a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt=true; superseded outside backticks=true; same hash at H=true; filed by 4fd7aa64f92c (as kernel/MODULE-DOCS-STALE-STATEMENTS-PREREGISTRATION.md its line 271, same bytes=true)
OK   finding  1 docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md line 99 a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt: pins answering 1; name agrees=true
OK   finding  2 governance/forms/engine/MULTIPOLYGON-MP1-PREREGISTRATION.md line 329 a_license_refusal_reaches_prepare_with_progress_before_any_pin_is_taken: pins answering 1; name agrees=true
OK   finding  3 governance/forms/frontends/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md line 9 a_pending_attempt_121s_old_is_still_taken_within_the_ttl: pins answering 1; name agrees=true
OK   finding  4 governance/forms/frontends/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md line 107 a_pending_attempt_past_its_ttl_is_treated_as_unknown: pins answering 1; name agrees=true
OK   finding  5 governance/forms/frontends/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md line 218 a_pending_attempt_past_its_ttl_is_treated_as_unknown: pins answering 1; name agrees=true
OK   finding  6 governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md line 203 a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered: pins answering 1; name agrees=true
OK   finding  7 governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md line 219 a_second_execute_on_the_same_attempt_id_is_unknown_not_a_stale_approval: pins answering 1; name agrees=true
OK   finding  8 governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md line 220 a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt: pins answering 1; name agrees=true
OK   finding  9 governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md line 187 the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter: pins answering 1; name agrees=true
OK   finding 10 governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md line 198 the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter: pins answering 1; name agrees=true
OK   finding 11 governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md line 97 a_second_execute_on_the_same_attempt_id_is_unknown_not_a_stale_approval: pins answering 1; name agrees=true
OK   finding 12 governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md line 98 a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt: pins answering 1; name agrees=true
OK   finding 13 governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md line 99 a_row_predicate_refuses_through_prepare_with_the_p0_message_and_stashes_nothing: pins answering 1; name agrees=true
OK   finding 14 governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md line 102 an_unpinned_dataset_still_refuses_through_the_pin_free_path_but_prepare_now_pins_it: pins answering 1; name agrees=true
OK   finding 15 governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md line 105 a_license_refusal_reaches_prepare_with_progress_before_any_pin_is_taken: pins answering 1; name agrees=true
OK   finding 16 governance/forms/kernel/BUNDLE-REDACTION-SCAN-PREREGISTRATION.md line 222 a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt: pins answering 1; name agrees=true
OK   finding 17 governance/forms/kernel/MODULE-DOCS-STALE-STATEMENTS-PREREGISTRATION.md line 271 a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt: pins answering 1; name agrees=true
OK   findings parsed: 17
OK   ADR-024 names an_export_records_the_picker_route; #[test] fn definitions at H in publish.rs: 1
OK   the nine removed names: 9; git grep of their definitions at H: none
summary: ALL OK
```
(The script prints "line" in place of the colon in each path-and-line pair.)

**The table against the code at N and at H.** r-14-table.mjs ran with rc 1: 2 FAIL lines, both explained below the output.
```
removing commits: 71b7c7e3=71b7c7e301e5 a68e08ed=a68e08ed1b94 a386b6e3=a386b6e39123; each ancestor of N: yes,yes,yes
OK   row 1: a_license_refusal_reaches_prepare_with_progress_before_any_pin_is_taken: stood at a68e08ed^=1, at a68e08ed=0, at N=0, at H=0; a_license_refusal_reaches_export_with_progress_before_any_pin_is_taken: at N=1, at H=1, body N=H true; old body with the name changed = body at N: true
OK   row 2: a_pending_attempt_121s_old_is_still_taken_within_the_ttl: stood at 71b7c7e3^=1, at 71b7c7e3=0, at N=0, at H=0
OK   row 3: a_pending_attempt_past_its_ttl_is_treated_as_unknown: stood at 71b7c7e3^=1, at 71b7c7e3=0, at N=0, at H=0
FAIL row 4: a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered: stood at 71b7c7e3^=1, at 71b7c7e3=0, at N=0, at H=0; a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token: at N=1, at H=1, body N=H false
OK   row 5: a_second_execute_on_the_same_attempt_id_is_unknown_not_a_stale_approval: stood at 71b7c7e3^=1, at 71b7c7e3=0, at N=0, at H=0
OK   row 6: a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt: stood at 71b7c7e3^=1, at 71b7c7e3=0, at N=0, at H=0; an_export_records_the_picker_route: at N=1, at H=1, body N=H true
OK   row 7: the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter: stood at a386b6e3^=1, at a386b6e3=0, at N=0, at H=0; the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active: at N=1, at H=1, body N=H true
OK   row 8: a_row_predicate_refuses_through_prepare_with_the_p0_message_and_stashes_nothing: stood at a68e08ed^=1, at a68e08ed=0, at N=0, at H=0; a_row_predicate_refuses_through_the_export_with_the_p0_message_and_stashes_nothing: at N=1, at H=1, body N=H true; old body with the name changed = body at N: true
OK   row 9: an_unpinned_dataset_still_refuses_through_the_pin_free_path_but_prepare_now_pins_it: stood at a68e08ed^=1, at a68e08ed=0, at N=0, at H=0; an_unpinned_dataset_still_refuses_through_the_pin_free_path_but_the_export_now_pins_it: at N=1, at H=1, body N=H true; old body with the name changed = body at N: true
OK   row 4: a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token at H holds the table's 4 quoted spans: missing none
OK   row 6: an_export_records_the_picker_route at H holds the table's 5 quoted spans: missing none
OK   row 7: the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active at H holds the table's 2 quoted spans: missing none
OK   PendingAttempts: absent at N and at H (N: none; H: none)
OK   PENDING_ATTEMPT_TTL: absent at N and at H (N: none; H: none)
OK   ExecuteOutcome: absent at N and at H (N: none; H: none)
OK   UnknownAttempt: absent at N and at H (N: none; H: none)
OK   form at N, its line 155, holds the table's quote: true
OK   form at N, its line 262, holds the table's quote: true
OK   form at N, its line 878, holds the table's quote: true
OK   form at N, its line 343, holds the table's quote: true
OK   form at N, its line 395, holds the table's quote: true
OK   form at N, its line 433, holds the table's quote: true
OK   form at N, its line 153, holds the table's quote: true
FAIL form at N, its line 160, holds the table's quote: false
OK   form at N, its line 392, holds the table's quote: true
OK   form at N, its line 1453, holds the table's quote: true
OK   form at N, its line 1456, holds the table's quote: true
OK   form at N, its line 878, holds "becomes R11": true
OK   form at N, its line 1095, holds "becomes R11": true
OK   form at N, its line 878, holds "becomes R5": true
OK   form at N, its line 878, holds "is re-pointed to the shared inner function and keeps its assertion": true
G3's form changed over N..H: no
summary: 2 FAIL
```
- **Row 4's "body N=H false"** is this round's own re-pointing. The diff of r-15 (N) against r-16 (H) is exactly the two added lines `|| true,` and `recording_log().0,`. The row is true.
- **Form "line 160"** is empty at N. `` `ExecuteOutcome::UnknownAttempt`. `` stands at its line 159 (H-f, the last bullet). The quote is true and the line number is off by one (finding 1).

**Verdict on the table.** Each of the nine rows is true by the code at N and at H. A row-by-row reading is below.
- **Rows 1, 8 and 9:** renames with identical bodies.
- **Rows 2, 3 and 5:** their behaviour went with G3. `PendingAttempts`, the TTL and `ExecuteOutcome` are absent at N and at H. The form's H-f and §4 say so.
- **Row 4:** `ExportRunning` holds the token.
- **Row 6:** `an_export_records_the_picker_route` asserts `Success`, a pair of 2 lines per export in each export's own log, and `approval_route` "shell-picker".
- **Row 7:** in part. The with-filter half was removed under Amendment 11 item 2.
- Nothing that still exists at H is left unpinned. The grant's lifetime is pinned by `the_grant_lifetime_is_the_declared_constant`. That a grant is not kept after an export is asserted by the existing tests, among them `assert_eq!(grants.lock().unwrap().len(), 0)` at the end of row 4's successor.
- **The two claims beyond the 15** (the custodian's trace): the name is defined once at 3eca3854, 3eca3854 is an ancestor of a386b6e3, and a386b6e3 removes it (row 7). The trace holds.
- **One slip in the claims list:** item 17's commit is written "4fd7aa64f092", which resolves to no commit (rev-parse rc 1). The commit is 4fd7aa64f92c13b025dfd45df712092caceb4532 (finding 1).

**Pinning at 6ae28e78 rather than at the filing commit.** It changes nothing in what a pin proves.
- 6ae28e78 is an ancestor of origin/main, which satisfies round 15 (e).
- Blame at 6ae28e78 attributes each of the 17 lines to its filing commit, with the same bytes at that commit's own line. So the hash proves the line as filed.
- The rev only fixes the path: 13 of the 17 lines were filed under an earlier path, before the move into governance/forms. A pin at the filing commit would have had to name that old path.
- Each line also hashes the same at H. That agreement is information only: under round 14 a pin is historical and is not read as current.

## 5. The constitution, e42549bd..H

- **docs/09:** changes nothing. No command, capability, conf, CSP or dependency changes. The handler list in lib.rs is untouched; lib.rs gains only `log_fixed_line` at its end.
- **ADR-019:** changes nothing. No data-plane or admission line changes.
- **ADR-020:** changes nothing. The `on_page_load` hook, its `Started` arm and the `Finished` self-check are not in the diff.
- **ADR-037:** changes, and the change is ruled.
  - The appended Note 2026-12-12 has nothing above it edited (r-13).
  - The code gains one read, `Pages::current_page`. `page_started`, `run_end` and `cancel_all` are unchanged.
  - The §4 prepare row is now read with the note, and the Consequences residual extends to exports (note item 5).
- **The page's calls to the host:** change nothing. The 17-command list is unchanged. The new parameter is the Tauri-injected `State<Arc<Pages>>`. frontends/shell/src is not in the diff, and the page's arguments are unchanged.

## 6. The posture sentence

At 8312a5973e98448761d2c795fcc897dba4a2c36e, with the change in view, the security posture changes in the points of the human's message of 2026-12-06 and in the effects of items 2 and 3 of their message of 2026-12-11, and in no other.

The reasons (paraphrase of the sources):
- **The change only removes exports.** An export of an ended page now runs nothing. All four conditions of point 1 (ADV-2026-12-06-11) still hold for every export that runs.
- **It adds no command, page argument, write path, capability or dependency.**
- **The new log line is a `&'static str` constant.** No text from the page reaches it.
  - A page script can cause that line only through an export it could already start, a navigation, and, in the shipped build, the operator's answer in the picker.
  - The page can already write to the session log through `binding_log_session_event`.
- **Item 2's three effects are unchanged** (ADV-2026-12-10-42 as approved):
  - a script's cancel still only cancels;
  - a second export of a running dataset still does nothing (`ExportRunning`);
  - the summary is still readable before the click.
- **Item 3's time between the click and the grant is unchanged.** The comparison stands before the pin and adds no wait.

## 7. What carries forward

- **My finding 1 at e42549bd (an export outlives its page): closed at H, by code.** The only case left is ADR-037's own named residual, timing inside one round trip, which is declared.
- **My finding 2 (no test of the unregistered phase): closed.** PE-1 starts from the real shape: a real `Pages`, a real `page_started`, and the real `run_export` with the check the commands build. It was red before the code and is red under M-PE.
- **My finding 3 (60 against 61): still open.** It is owed in the closing amendment (Amendment 13 item 11; ADV-2026-12-12-02 item 8) and carries as finding 3 below.
- **The rest of my verdict at e42549bd carries to H.** That is the merge read, the 56 of 56 cites entries and the set-aside answer. The round touches commands.rs, lib.rs, page.rs and publish.rs only by the additions read in item 1, and the set-aside refusal order is unchanged.
- **What does not carry:** any suite result at H beyond the round worker's shell suite at fb0be2f8. The suites that start no app, the workspace tests, vitest and the e2e series at H are owed (ADV-2026-12-12-02 item 7).

## 8. Findings

**1. Two slips in the table of the nine removed tests.**
- **Place:** the table worker's report (the table that goes into the further amendment of ADV-2026-12-11-30 item 5): the claims list, item 17, and row 5.
- **Class:** Documentation. Does not block. Must be fixed before the merge, in the amendment's copy of the table. Words only.
- **What is wrong:**
  - Item 17's commit "4fd7aa64f092" resolves to no commit; it is 4fd7aa64f92c13b025dfd45df712092caceb4532.
  - Row 5 gives G3's form line 160 for `ExecuteOutcome::UnknownAttempt`; at e42549bd that text is at its line 159.
- Not the human's wording.

**2. A named case of three clauses: a second export of the same dataset from the ended page.**
- **Place:** ADR-037, Note 2026-12-12, item 2 (third and fourth bullets), and KNOWN-LIMITATIONS item 87, its sixth sentence. In the code: publish.rs `run_exclusive` and `run_export`.
- **The case.** Export A of a dataset is running and is registered under `prepare_cancel_key`. The same page has opened export B of the same dataset, whose picker is open. The page ends: `cancel_all` cancels A. B's picker is accepted while A's key is still registered.
  - B's `try_insert` fails.
  - B answers `ExportRunning` with no comparison and no session-log line. Nothing is written.
  - So "registers its token and then … compares", "It writes one session-log line" and "The app's session log gets one line" are not true in this case.
- **Reach.** A page end while the picker is open, which outside the declared gap needs a dev reload, a suite's reload or a page script, plus an accept that lands inside A's cancel unwinding. Under §31 this does not block and is named so that it can be recorded in the sentences' source comment.
- **Class:** Documentation. Does not block. Before the merge, it goes to the advisor, as ADV-2026-12-12-03 item 5 orders for any clause a gate finds untrue. Words only.
- These are the advisor's words, not the human's. ADR-037's note is red-line text. I propose no words.

**3. The record does not yet say why the count is 60, not 61** (carried from my read at e42549bd, its finding 3).
- **Place:** G3's closing amendment (Amendment 13 item 11; ADV-2026-12-12-02 item 8).
- **Class:** Documentation. Does not block. Must be fixed before the merge. Words only.

**Observations (not findings):**
- **O1.** G3's form at H has no Amendment 13: it is on main at 9fe5c5cd. The ADR-037 note's "Implementation: … Amendment 13" and item 87's comment are true on main and after the merge. The closing amendment has to be written against a form that holds Amendment 13: either main is taken into the branch, or it is written on main.
- **O2.** PE-1 asserts the line through a recording log, as Amendment 13 item 6 specifies. The last hop, `log_fixed_line` to `SessionLog::append`, is read in the code and not tested. It is within the shell crate and is not a docs/02 module seam.
- **O3.** r-18, a scan for bare line cites into the four host files whose cited lines read differently at N and at H, is inconclusive. Its filter takes a pin written as a backticked path-and-line followed by `@ <rev>` for a bare cite. I checked one of its rows, the reload form's commands.rs cite: it is pinned @ 88ce3c65. No finding is drawn from it.

## Script outputs not shown above

**r-01-commits.txt (each git rc 0; each cmp rc 0):**
```
== log
8312a5973e98448761d2c795fcc897dba4a2c36e 0b9c370984e3d02e462611345475c89a3f181f04 docs: G3 superseded pins for its 17 test claims in eight documents, appended (ADV-2026-12-12-01 items 1 and 2)
0b9c370984e3d02e462611345475c89a3f181f04 fb0be2f84e100c2f6e529fd4c83f36738b909976 docs: G3 the two texts of ADV-2026-12-12-03, byte for byte: ADR-037's Note 2026-12-12 and KNOWN-LIMITATIONS item 87
fb0be2f84e100c2f6e529fd4c83f36738b909976 d49be29245acb0d1a4e05b22078798c4f07b5231 fix: G3 an export runs only for the page that asked for it: the page's number taken at entry, compared after the registration and before any work (ADV-2026-12-12-02; G3 Amendment 13)
d49be29245acb0d1a4e05b22078798c4f07b5231 e42549bd056d4179c0435b47256a460435ec203f test: G3 page check, red: PE-1 and PE-2, the page read and the check's parameter, the comparison absent (ADV-2026-12-12-02; G3 Amendment 13 item 6)
rc=0
== round.patch cmp
cmp rc=0
== words-claims cmp
cmp rc=0
== stat cmp
cmp rc=0
== numstat round
13	0	frontends/shell/src-tauri/src/commands.rs
9	0	frontends/shell/src-tauri/src/lib.rs
6	0	frontends/shell/src-tauri/src/page.rs
152	1	frontends/shell/src-tauri/src/publish.rs
== numstat red
13	0	frontends/shell/src-tauri/src/commands.rs
9	0	frontends/shell/src-tauri/src/lib.rs
6	0	frontends/shell/src-tauri/src/page.rs
136	1	frontends/shell/src-tauri/src/publish.rs
== numstat green
17	1	frontends/shell/src-tauri/src/publish.rs
== words commit files
4	0	KNOWN-LIMITATIONS.md
21	0	docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md
== claims commit files
4	0	docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md
4	0	governance/forms/engine/MULTIPOLYGON-MP1-PREREGISTRATION.md
6	0	governance/forms/frontends/PUBLISH-APPROVAL-TTL-TEN-MINUTES-PREREGISTRATION.md
6	0	governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md
5	0	governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md
8	0	governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md
4	0	governance/forms/kernel/BUNDLE-REDACTION-SCAN-PREREGISTRATION.md
4	0	governance/forms/kernel/MODULE-DOCS-STALE-STATEMENTS-PREREGISTRATION.md
```

**r-13-texts.out (rc 0):**
```
fences in adv-12-03.md: 2; bytes 3018, 1843; sha256 f31babc6a9850a81, e8771b8d4c66fefd
OK   docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md: H = file at fb0be2f8 + one empty line + the fence, byte for byte = true; file at fb0be2f8 ends with LF = true; the line before the empty line is the expected one = true; fence 3018 bytes, 20 lines; it occupies lines 195 to 214 of 214 at H; H's file sha256 4c275f4f13eea328
     the line before: 1. A mark for steps discarded by a reload, with the `version` step it needs (ADR-036 §3).
OK   KNOWN-LIMITATIONS.md: H = file at fb0be2f8 + one empty line + the fence, byte for byte = true; file at fb0be2f8 ends with LF = true; the line before the empty line is the expected one = true; fence 1843 bytes, 3 lines; it occupies lines 583 to 585 of 585 at H; H's file sha256 24c28b1ada2caa95
     the line before:     <!-- The advisor's wording under the human's delegation of 2026-11-13 (state/directives/2026-11-...
words commit numstat: 4 0 KNOWN-LIMITATIONS.md | 21 0 docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md
the claims commit touches either text's file: no
summary: ALL OK
```

**r-10-claims.mjs, rc 1:** it stopped on a git error. Blame of a moved file names the old path, and `git show` of the new path at the filing commit failed. The error's first line: `fatal: path 'governance/forms/engine/MULTIPOLYGON-MP1-PREREGISTRATION.md' exists on disk, but not in '1bf49b25196531ecc44175dfb6abdf52e0e83b21'`. r-11 is r-10 changed by one sed command: it uses blame's `filename` line, and it treats git grep's exit 1 as "no match". r-10 was not overwritten.

**r-18-shifted.out (rc 0; inconclusive, see O3), whole:**
```
bare rooted cites into the four files whose cited lines differ N to H: 143; outside state/: 54
  docs/adr/ADR-029-scan-progress-carrier-quantity.md (its line 75) -> publish.rs lines 752-758 [the text at N now stands lower at H]
  governance/PUBLIC-AUDIENCE-AUDIT.md (its line 61) -> publish.rs lines 810-817 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-APPROVAL-COLUMNS-LINE-PREREGISTRATION.md (its line 51) -> publish.rs lines 1271-1279 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-APPROVAL-COLUMNS-LINE-PREREGISTRATION.md (its line 53) -> publish.rs lines 551-696
  governance/forms/frontends/PUBLISH-APPROVAL-COLUMNS-LINE-PREREGISTRATION.md (its line 57) -> publish.rs lines 683-683 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-APPROVAL-COLUMNS-LINE-PREREGISTRATION.md (its line 57) -> publish.rs lines 767-767 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-APPROVAL-COLUMNS-LINE-PREREGISTRATION.md (its line 59) -> publish.rs lines 2630-2645 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-APPROVAL-COLUMNS-LINE-PREREGISTRATION.md (its line 119) -> publish.rs lines 1682-1695 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-APPROVAL-COLUMNS-LINE-PREREGISTRATION.md (its line 127) -> publish.rs lines 1701-1702 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-APPROVAL-COLUMNS-LINE-PREREGISTRATION.md (its line 132) -> publish.rs lines 1856-1878 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md (its line 19) -> publish.rs lines 656-658 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md (its line 37) -> publish.rs lines 697-697 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md (its line 38) -> publish.rs lines 1299-1307 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md (its line 35) -> publish.rs lines 606-619
  governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md (its line 36) -> publish.rs lines 772-773 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md (its line 37) -> publish.rs lines 788-792 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md (its line 41) -> publish.rs lines 998-1001 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md (its line 41) -> publish.rs lines 707-709 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md (its line 47) -> publish.rs lines 754-759 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md (its line 387) -> publish.rs lines 3040-3041 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-ATTEMPT-LIFECYCLE-SRC-TAURI-PREREGISTRATION.md (its line 388) -> publish.rs lines 3045-3046 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md (its line 12) -> publish.rs lines 734-734 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md (its line 13) -> publish.rs lines 1073-1073 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md (its line 16) -> publish.rs lines 662-662 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md (its line 17) -> publish.rs lines 690-690 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md (its line 21) -> publish.rs lines 1037-1043 [the text at N now stands lower at H]
  governance/forms/frontends/PUBLISH-REFUSAL-CODE-SRC-TAURI-PREREGISTRATION.md (its line 42) -> publish.rs lines 1072-1072 [the text at N now stands lower at H]
  governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md (its line 94) -> publish.rs lines 1183-1187 [the text at N now stands lower at H]
  governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md (its line 621) -> publish.rs lines 1215-1215 [the text at N now stands lower at H]
  governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md (its line 624) -> publish.rs lines 1363-1366 [the text at N now stands lower at H]
  governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md (its line 625) -> publish.rs lines 1374-1388
  governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md (its line 641) -> publish.rs lines 1096-1102 [the text at N now stands lower at H]
  governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md (its line 642) -> publish.rs lines 1191-1199 [the text at N now stands lower at H]
  governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md (its line 649) -> publish.rs lines 1182-1187 [the text at N now stands lower at H]
  governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md (its line 666) -> commands.rs lines 733-741 [the text at N now stands lower at H]
  governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md (its line 686) -> publish.rs lines 1183-1183 [the text at N now stands lower at H]
  governance/forms/frontends/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md (its line 104) -> publish.rs lines 1225-1246 [the text at N now stands lower at H]
  governance/forms/frontends/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md (its line 1582) -> publish.rs lines 1258-1279 [the text at N now stands lower at H]
  governance/forms/frontends/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md (its line 1891) -> publish.rs lines 1945-1948 [the text at N now stands lower at H]
  governance/forms/frontends/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md (its line 1895) -> commands.rs lines 581-583 [the text at N now stands lower at H]
  governance/forms/frontends/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md (its line 1896) -> publish.rs lines 592-597 [the text at N now stands lower at H]
  governance/forms/frontends/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md (its line 1896) -> publish.rs lines 711-711 [the text at N now stands lower at H]
  governance/forms/frontends/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md (its line 1897) -> publish.rs lines 697-697 [the text at N now stands lower at H]
  governance/forms/frontends/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md (its line 1923) -> publish.rs lines 1299-1307 [the text at N now stands lower at H]
  governance/forms/frontends/WALKTHROUGH-CURRENT-VIEW-ROWS-G1-N5-PREREGISTRATION.md (its line 137) -> publish.rs lines 790-790 [the text at N now stands lower at H]
  governance/forms/kernel/AUDIT-READER-CHAR-BOUNDARY-PREREGISTRATION.md (its line 19) -> publish.rs lines 705-705 [the text at N now stands lower at H]
  governance/forms/kernel/BUNDLE-REDACTION-SCAN-PREREGISTRATION.md (its line 608) -> publish.rs lines 1383-1395 [the text at N now stands lower at H]
  governance/forms/kernel/BUNDLE-REDACTION-SCAN-PREREGISTRATION.md (its line 610) -> publish.rs lines 1400-1402 [the text at N now stands lower at H]
  governance/forms/kernel/BUNDLE-REDACTION-SCAN-PREREGISTRATION.md (its line 610) -> publish.rs lines 1408-1461 [the text at N now stands lower at H]
  governance/forms/kernel/BUNDLE-REDACTION-SCAN-PREREGISTRATION.md (its line 787) -> publish.rs lines 1452-1457 [the text at N now stands lower at H]
  governance/forms/kernel/RAW-PATH-CREATE-REFUSAL-CODE-PREREGISTRATION.md (its line 5) -> publish.rs lines 734-734 [the text at N now stands lower at H]
  governance/forms/kernel/RAW-PATH-CREATE-REFUSAL-CODE-PREREGISTRATION.md (its line 5) -> publish.rs lines 1073-1073 [the text at N now stands lower at H]
  governance/forms/renderer/ZOOM-ANCHOR-PREREGISTRATION.md (its line 47) -> publish.rs lines 1109-1120 [the text at N now stands lower at H]
  governance/forms/root/KNOWN-LIMITATIONS-UNDECLARED-BEHAVIOURS-AND-GRADED-ITEMS-PREREGISTRATION.md (its line 354) -> publish.rs lines 1109-1120 [the text at N now stands lower at H]
```

**Script and output hashes (sha256), all in D:/wt-data/g3-gates-1212/rv:**
- r-10-claims.mjs 92beadcadc9c6b17…
- r-11-claims.mjs 56b38e347f42d847…
- r-11-claims.out b967ee0460503163…
- r-13-texts.mjs cf447fdc2f63b43c…
- r-13-texts.out 1a61e55ce3065887…
- r-14-table.mjs bf557ef05fbe4dc1…
- r-14-table.out 7398e5db319e1456…
- r-18-shifted.mjs 6cff492b70db34ff…
- r-18-shifted.out 9472b1e205a74d34…
- r-02-round.patch 78661f6056490 (equals the ref)
- r-03-wc.patch 6be4a30b4d2d9 (equals the ref)
- r-04-stat.txt 05c25abfa229f (equals the ref)
- r-21-am13-from-9fe5c5cd.md 3f05ec14ac8f0 (equals ref am13.md)

## Commands that matter, with exit codes

- `git -C D:/wt/g3 rev-parse HEAD` printed H (rc 0). `ls-remote origin refs/heads/cut/g3-export-of-a-new-local-folder` printed H (rc 0). The porcelain was empty. All three were checked at the start and again at the end.
- `git -C D:/wt/g3 fetch -q origin main`: rc 0. origin/main is 7fe1f7806ae89d90755160d98a8d87d5c77d3a27.
- `merge-base --is-ancestor`: rc 0 for each of these:
  - e42549bd to H;
  - 6ae28e78 to origin/main;
  - 9fe5c5cd to origin/main;
  - 3eca3854 to a386b6e3.
- cmp of round.patch, words-claims.patch and stat.txt against my recomputation: 0. cmp of Amendment 13 at 9fe5c5cd and at origin/main against am13.md: 0.
- node r-10 rc 1 (script error). node r-11 rc 0. node r-13 rc 0. node r-14 rc 1 (2 FAIL, both explained). node r-18 rc 0.
- `rev-parse --verify` of 4fd7aa64f092: rc 1. Of 4fd7aa64f92c: rc 0.

**At the end:** HEAD 8312a5973e98448761d2c795fcc897dba4a2c36e; ls-remote 8312a5973e98448761d2c795fcc897dba4a2c36e; porcelain 0 lines; rvtmp empty.

## Files read, with the part read

- **D:/wt-data/g3-gates-1212/ref, whole:**
  - SIZES.txt;
  - adv-12-02.md, adv-12-03.md, adv-12-01.md and am13.md;
  - round.patch, words-claims.patch and stat.txt;
  - the three worker reports;
  - claims-manifest.json, pins-17.json and findings-17.txt;
  - addendum-e42549bd-architect.md and narrow-read-e42549bd-reviewer.md.
- **D:/wt-data/g3-r11g-1211/ref, whole:** human-2026-12-06.md, adv-06-11-draft.md, human-2026-12-11.md and adv-10-42-draft.md.
- **D:/wt-data/g3-pe-1212/w:**
  - whole: w-01.txt, w-05, w-06, w-09, w-10, w-12-mutate.mjs, w-13, w-14, w-15, w-16, w-17, w-18, w-20, w-21 and w-22;
  - w-19-suite.log: its first 3 lines and a grep;
  - w-08-green.mjs and w-23-diff.txt: size and sha256 only.
- **D:/wt/g3 at H, read directly:**
  - publish.rs lines 430 to 689, 815 to 1004, 1545 to 1567, 1663 to 1685, 2727 to 2741 and 3600 to 3729, plus Grep;
  - page.rs lines 1 to 560;
  - commands.rs lines 440 to 639, plus greps for `.append(` and `dialog()`;
  - lib.rs lines 185 to 284 and 545 to 684, plus Grep;
  - state.rs lines 55 to 89;
  - ADR-037 by Grep, and its lines 1 to 12 for its status;
  - G3's form: lines 1444 to 1470 and its amendment headings.
- **D:/wt/g3, read through git and my scripts:**
  - G3's form at N, lines 150 to 162 and the quoted lines;
  - G3's form at 9fe5c5cd and at origin/main, its Amendment 13;
  - the eight claim documents at the parent, at H and at 6ae28e78, and at the filing commits by blame;
  - ADR-037 lines 195 to 214 and KNOWN-LIMITATIONS lines 583 to 585 at H, and both files at fb0be2f8;
  - the reload form's line 666, and commands.rs lines 733 to 741 at N and at H;
  - publish.rs at 3eca3854 (grep), at the parents of the three removing commits, at N and at H.

## Paths needed and not given

- The round worker's hold logs, named in its report only as the pattern `m-NN-hold.txt`. This leaves each run's command line and exit code unstated from a log; I give what the test logs show.
- The words worker's check logs in D:/wt-data/g3-words-1212/w. This leaves its verify-test-claims, verify-cites and verify-quotes PASS lines at H resting on its report. My own scripts cover the pins, the texts and the table.

## Departures from the brief

- At the start I ran `ls -la` of my own rv and rvtmp folders, and at the end `ls ../rvtmp | wc -l`. These are my own data folders and none of the folders given to read.
- I `cd`'d into D:/wt-data/g3-pe-1212/w and ran stat, sha256sum and cat on named files there, read-only.
- r-10 failed and r-11 was derived from it by sed. No file was overwritten.
- r-18 is inconclusive (O3).

REPORT PATH: state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-page-check-read-at-8312a597-reviewer.md

No call was refused.
