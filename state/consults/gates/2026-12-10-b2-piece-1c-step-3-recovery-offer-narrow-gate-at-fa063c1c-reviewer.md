# PR 370, the recovery offer: the reviewer's narrow gate at fa063c1c (ADV-2026-12-07-18 item 18; ADV-2026-12-10-01 item 19): FAIL on words alone

*Filed by the custodian through a script from the final message of the reviewer (Opus; by the facts script its first call was at 2026-12-10T01:56:26.033Z and its last at 2026-12-10T02:34:11.390Z, on claude-opus-5-5 alone, its calls Bash 113, SubagentHandback 1; the 53 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T02:35:31Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (24293 bytes, sha256 782ac963428932318d3afd4deb387ddc52c25d5bd04129dc1888fa2650a611d1). Nothing is changed. This script added up the result lines of its kernel log: 68 lines, each ok, 588 passed, 0 failed, 49 ignored, as the report says.*

---

**FAIL (words only; no code change asked)**. `cut/b2-piece-1c-step-3-recovery-offer @ fa063c1cde8f73f5befb3f7fa26fe49d0fe2dfe8`

REPORT PATH: state/consults/gates/2026-12-10-b2-piece-1c-step-3-recovery-offer-narrow-gate-at-fa063c1c-reviewer.md

The code, the runs and the earlier findings are closed. Two bullets of KNOWN-LIMITATIONS item 76 say something the code does not do, and ordinary use reaches it (findings 1 to 3). Exact words are in section 9. The sentences are the advisor's wording, not the human's. Under `governance/AUTONOMY.md` §31, words the advisor accepts need no re-gate.

Text marked verbatim is byte-copied; the rest is paraphrase.

## 1. The runs

**Start and end state.** HEAD was H, the branch was right and the porcelain empty, before and after. Free disk at the end: C: 47,971 MB, D: 84,199 MB. GO was absent at first. The brief's wait loop wrote `GO` to `v-00-wait.txt`.

**Run 1, the kernel suites at H**
- Command: `cargo +1.100.0 test -p spatial-kernel` in `kernel`, with CARGO_TARGET_DIR=D:/wt-targets/recov and TMP and TEMP in `rv/tmp`.
- Hold file: `m-01-hold.txt` (`MACHINE_HOLD shared project=SpatialIDE`, then `MACHINE_RELEASED project=SpatialIDE`).
- Exit code 0. Log: `v-09-kernel.log`.
- Built at H, verbatim: `Compiling spatial-kernel v0.0.0 (D:\wt\recov\kernel)`, then ``Finished `test` profile [unoptimized + debuginfo] target(s) in 5m 08s``.
- Totals, summed by script: 68 result lines, all `ok`; **588 passed, 0 failed, 49 ignored**. The log has no `FAILED` and no `panicked`.

The lines that bear on this piece, verbatim after the target's name:
- unittests src\lib.rs: `test result: ok. 202 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out; finished in 6.12s`
- tests\recovery.rs: `test result: ok. 40 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 3.36s`
- tests\recovery_crash.rs: `test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.61s`
- tests\session_history.rs: `test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s`
- tests\session_history_crash.rs: `test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.24s`
- tests\project_reopen.rs: `test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 5.94s`
- tests\project_save.rs: `test result: ok. 23 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 1.32s`

Every other target, passed / ignored, none failed:

| Target | P / I | Target | P / I |
|---|---|---|---|
| bin publish-bundle | 5 / 0 | main | 0 / 0 |
| app_data_dir_resolution | 1 / 0 | cancel_rescore | 0 / 1 |
| case_policy_volume | 1 / 0 | catalog_replace | 2 / 0 |
| concurrency_in_situ | 2 / 0 | dataset_ref | 5 / 0 |
| describe_crs_unit | 1 / 0 | end_to_end | 10 / 0 |
| first_batch_factorial | 2 / 5 | import_layout_factorial | 2 / 2 |
| import_layout_publish_determinism | 0 / 1 | indexed_budgets | 0 / 1 |
| manual_walkthrough_fixtures | 0 / 24 | narrow_integer_id_stream | 1 / 0 |
| no_generation_in_persisted_artifacts | 9 / 0 | partitioned_refusal_offers_no_declaration | 1 / 0 |
| permission_boundary | 16 / 1 | posix_backslash_in_shared_path_logic | 1 / 1 |
| post_check_cost_report | 1 / 0 | project_lock_crash | 2 / 0 |
| project_relink_inside_folder_skp | 1 / 0 | project_reopen_skp | 8 / 0 |
| project_resolver | 4 / 0 | project_save_crash | 1 / 0 |
| project_save_skp | 7 / 0 | project_store | 5 / 0 |
| publish | 33 / 2 | publish_cancellation | 6 / 0 |
| publish_cli | 9 / 0 | publish_identity_tier | 3 / 2 |
| publish_partition_golden | 1 / 0 | query_window_attribution | 2 / 1 |
| record_step_crs | 3 / 0 | record_step_match | 2 / 0 |
| redaction_hostname_off_windows | 0 / 1 | regenerate_fixture | 3 / 1 |
| regenerate_fixture_s | 6 / 1 | scale_pass | 1 / 2 |
| scale_pass_a6 | 0 / 1 | session_end_event | 7 / 0 |
| session_generation | 12 / 0 | session_reference | 1 / 0 |
| single_file_bracket_name_open | 1 / 0 | skp_admission | 10 / 0 |
| skp_admission_remediation | 12 / 0 | skp_cancel_terminal_without_credit | 2 / 0 |
| skp_filter_cancellation | 1 / 0 | skp_projection | 14 / 0 |
| slice_budgets | 0 / 1 | source_watch_ordering | 16 / 0 |
| source_watch_windows | 3 / 0 | text_id_reopen_recorded_declaration | 2 / 0 |
| text_id_set_aside_not_saved_or_published | 4 / 0 | trace_spans | 6 / 0 |
| typed_terminal_codes | 8 / 0 | verify_bundle | 3 / 0 |
| watcher_first_read_windows | 1 / 0 | wire_bytes_invariant | 2 / 0 |
| doc-tests | 0 / 0 | | |

**Run 2, warnings.** There is none. No line of `v-09-kernel.log` starts with `warning` or `error`, and the crate was compiled in this run, so the removal left nothing unused.

**Run 3, free checks (no hold)**
- `node scripts/plan/verify-cites.mjs`: exit 0, `v-04-cites.txt`. Last line, verbatim: `verify:cites PASS — every rooted (in-tree) path:line reference across 4328 file(s) resolves. (320 loose reference(s) advised above.)`
- `node scripts/plan/verify-test-claims.mjs`: exit 0, `v-05-claims.txt`. Last line, verbatim: `verify:test-claims PASS — all 1069 claimed test(s) across 311 file(s) exist or are planned, superseded or withdrawn (27 planned, 16 superseded, 17 withdrawn, advisory).`
- `git -C D:/wt/recov diff --numstat 8f35b2ab...HEAD` (`v-06-numstat.txt`), added / removed:
  - KNOWN-LIMITATIONS.md 19/5
  - ADR-036 8/0
  - MANUAL-WALKTHROUGH.md 48/1
  - kernel/src/recovery.rs 5/85
  - kernel/tests/recovery.rs 1/1
  - SKP-V0.md 4/4

**Not run:** M-K51 or any other mutation, the app, e2e, clippy, npm.

## 2. The removal

- **Only deletions.** fa063c1c changes one file, `kernel/src/recovery.rs`, 0 added and 95 removed. It removes K-C51 with its doc and `HELD_FOR` with its doc. `K-C51`, `HELD_FOR` and `M-K51` occur nowhere in the tree at H.
- **Rightly removed: yes, it could fail on a correct build.** The test polled the state for the call's reservation. The call can reserve, bind and drop its reservation before the polling thread first looks. The poll then runs out its bound and panics, with the gate held exactly as the rule says.
- **What guards the rule now.** `adopt_bound` takes `gate: MutexGuard<'static, ()>` by value, calls `remove_twins`, and only then runs `drop(gate)`. A caller cannot release the gate early without changing that signature.
- **No other row fails if the rule is broken inside `adopt_bound`.** This is by reading; I ran no mutation. If `drop(gate)` moved above `remove_twins`, every remaining row would stay green:
  - K-C32 and the other twin rows use one thread.
  - K-C45 is refused before `adopt_bound`.
  - K-C44b races two start listings, not a Recover.
- The order inside `adopt_bound` therefore rests on review and its step 4a comment. ADV-2026-12-07-18 item 4 ruled the removal, so this is no finding. The closing record must not count the order as tested.

## 3. The findings of 2026-12-07

| Finding | State |
|---|---|
| Reviewer 1, 1b | Closed. W7 and W10c landed. |
| Reviewer 2 | Closed. W6 landed. |
| Reviewer 3 | Closed with the architect's C-3 words, W8. |
| Reviewer 4, 4b | Closed. W10d and W9 landed. |
| Reviewer 5 | Closed as ruled: class 8, accepted in item 11, recorded in Amendment 81. |
| Reviewer 6 | Owed by the closing record (ruling item 12). |
| Reviewer 7 | Closed: no fault (item 15). |
| Architect E-1 | Closed by the removal. |
| C-1, C-2 | Closed by reviewer 2's and reviewer 1's words. |
| C-3 | Closed, W8. |
| C-4 | Moot: the row is gone. |
| D-1 | Closed: class 8, recorded. |
| D-2 | Closed by 4b's words, W9. |
| D-3, D-4 | Closed, W10a and W10b. |
| D-5 | Owed by the closing record. |

**Owed by the closing amendment:**
- the removal of K-C51 and of M-K51's run; Amendment 81's copy of ruling items 2, 3 and 5 still describes the row as staying
- reviewer 6 and D-5
- the class 8 counts, read again after the round (item 11)

## 4. KNOWN-LIMITATIONS, clause by clause

RR = `kernel/src/recovery.rs`, SH = `kernel/src/session_history.rs`, PM = `kernel/src/project/mod.rs`, RO = `RecoveryOffer.tsx`.

**Item 43**
- Title: HOLDS. `StepRecorder::end_session` (SH) removes only this run's records.
- Crash sentence: HOLDS, with items 70 and 76 for the exceptions. `list_recoverable`, `discard_recoverable` (RR), `RecoveryOffer` (RO), `handleReopened` (App.tsx). The clause that the file stays until you answer is already ruled.

**Item 70**
- Title: HOLDS. `at_open`, `clearable`, `judge` (RR).
- Kept under the project's identity: HOLDS. `adopt_project`, `copy_under` (SH).
- The folder stays after a crash, and a later run's open reads it: HOLDS. `end_session`, `reopened` (SH); `at_open` (RR).
- Unsaved changes are offered with Recover and Discard: HOLDS. `judge`, `entry` (RR); `entryOf` (RO).
- None unsaved, so cleared with no question: HOLDS. `clearable`, `at_open` (RR); K-C9.
- Unanswered, or held by another window: own record, and the line at a save: HOLDS. `reopened`, `record_step` (SH); `Projects::history` (PM); `MARK_WITHHELD_NOTICE`; K-O16, K-O18, K-O19.
- Discard only: HOLDS. `judge`, `at_open` (RR); K-C15, K-C30, K-C36.
- The same run continues its history: HOLDS. `reopened`, `record_step` (SH).
- The last three sentences: HOLD. `differs`, `Projects::history` (PM). The fault itself is already ruled.
- Comment: it names the wording as the advisor's and gives the rulings. The symbols do what it says, except part (7), which is incomplete (finding 5).

**Item 76**
- Title: HOLDS.
- Bullet 1, the filter and each style value come back: HOLDS. `read_kept_intents` (RR), `handleRecovered`.
- Bullet 1, one clause, and no view: HOLDS. `applyViewTransition`, `handleRecovered`.
- Bullet 2, data not found can only be discarded, with no re-link: HOLDS. `entry` (RR), `entryOf` (RO).
- Bullet 2, a saved session is offered at its project's open, also after a re-link: HOLDS. `at_open`, `bindable` (RR); K-C49.
- Bullet 3, counts as never saved and is offered at a start: **FINDING 1**.
- Bullet 3, Recover opens the data file and not the project: HOLDS. `adopt_new` (RR).
- Bullet 3, the project's filter does not come with them: **FINDING 2**. The style half HOLDS: each style value is a step of its own.
- Bullet 3, the project file is not changed: HOLDS. `recover_session`, `discard_recoverable` (RR).
- Bullet 4, all three sentences: HOLDS. `bindable`, `adopt_bound`, `push` (RR); `refusalGuidance`; K-C12, K-C20.
- Bullet 5: HOLDS. `walk`, `MAX_RECOVERABLE_RECORDS` (RR); K-C16.
- Bullet 6: HOLDS. `verdict_of`, `candidate`, `remove_twins`, `is_twin` (RR); K-C7, K-C31 to K-C33.
- Bullet 7, withheld while another window holds a history of the same data: **FINDING 3**.
- Bullet 7, unreadable, or more than 256: HOLDS. `candidate`, `hex_folders` (RR); K-C23.
- Bullet 7, takes one of the 64 places, and how it leaves: HOLDS. `walk`, `at_open`, `discard_recoverable`, `adopt_bound` (RR).
- Bullet 8: HOLDS. `remove_twins`, `is_twin`, `Taken` (RR); K-C34.
- Bullet 9: HOLDS. The list effect in `RecoveryOffer` (RO).
- Bullet 10: HOLDS. `admitRecovered` (RO), `describeOpened`, `adopt_new`, `held_names`, `end_session`.
- Comment: it names the wording as the advisor's and the rulings per bullet. The symbols do what it says. Its parts on bullets 3 and 7 miss the same cases as the text (finding 4).

## 5. ADR-036's note

- **Appended, nothing above changed.** The file's first 43,676 bytes are identical to the file at 5c1ad536. The note ends the file.
- **Item 1, the clear at a project's open:** HOLDS. `at_open`, `clearable`, `clear_folder`.
- **Item 2, the twin's removal:** HOLDS. `remove_twins`, `is_twin`.
- **Item 3:** HOLDS against the same code.
- Not ordinary use, named only: a twin this run itself holds is also left, where the note names another run.

## 6. Part AI and Part AD's sentence (by reading; no app started)

- **Preparation.** `user_data_dir` in `engine/src/app_dirs.rs` reads LOCALAPPDATA on Windows, when it is absolute. So the store folder takes effect for the session and project stores. The package name `spatial-ide-shell` matches the `taskkill` line. Whether `npm run tauri dev` starts under the changed variable, and whether the terminal returns after the kill, I cannot say. The tester tries those lines.
- **AI1:** would happen as written. `recognizeSimple` accepts both conditions, and `combineClauses` gives the quoted text. After Recover there is one card, and no view is restored.
- **AI2:** as written.
- **AI3:** as written. (b) `walk` takes no project record at a start. (c) `bindable` refuses once the changed open has its own record. (d) A normal close removes only that run's record, so the offer returns.
- **AI4:** as written. The entry is not found and has only Discard.
- **AI5:** as written. `clearable` clears the record at the open, so the second save can move its own record and write its mark. The default fill `#4285f4` is the blue named.
- **AI6:** as written. An unanswered record is not this run's, so a normal close leaves it.
- **AI7:** as written. No filter is involved, so finding 2 does not touch it.
- **AI8:** as written. Each named constant and code has the quoted string.
- **Strings and labels.** Every offer constant of `RecoveryOffer.tsx` that I looked for, and the three `[P6 placeholder]` guidance strings of `formatRefusal.ts`, stand in Part AI. The buttons and labels that the steps name exist.
- **Part AD's sentence:** true. OP6 is row AI6.

## 7. The ruled texts landed as ruled

Script `v-01-fences.mjs`, output `v-02-fences.txt`, against the checkout's bytes (no CR in either file):
- **Amendment 82's five fences** (114, 273, 1544, 3662 and 70 bytes) each stand once: four in KNOWN-LIMITATIONS.md, one in MANUAL-WALKTHROUGH.md. Part AD's old sentence stands 0 times.
- **Part AI's body:** 14,924 bytes, sha256 `484d0c26e5606db9a74f9cf8d8c44a360540e1496d4d53070f0613d1859d4f48`, equal to the ruled figure. One heading.
- **ADV-2026-11-23-38 item 8's note,** with the date 2026-12-10: stands once and ends the ADR.
- **W6, W7, W8, W9, W10a, W10b, W10c, W10d:** each Old 0 times, each New once.

## 8. Posture

- (a) docs/09: **changes nothing**, because since 8f35b2ab the diff holds only comments, documents, protocol prose and deleted test code.
- (b) ADR-019 and ADR-020: **changes nothing**, because no ticket, origin or data-plane code is in the diff.
- (c) The app's commands and capabilities: **changes nothing**, because no file under `frontends/shell/src-tauri` or `frontends/shell/src` is in the diff.

## 9. Verdict and findings

**FAIL**, on Correctness, for words only: findings 1 to 3. Evidence has no finding. Findings 4 to 6 are Documentation.

Each Old below stands once in KNOWN-LIMITATIONS.md at H (`v-10-olds.mjs`, `v-11-olds.txt`).

### Finding 1. TO THE ADVISOR. Correctness. Must be fixed before the merge.
**Place:** KNOWN-LIMITATIONS item 76, bullet 3, first two sentences.

- **The text says** that a project opened in a later run and changed, with no save in that run, counts as never saved and is offered at a start.
- **The code does otherwise after a Recover at that open.** `adopt_bound` and `push` bind the open to the project. `record_step` then continues the project's own record. K-C19 proves it: no record of its own is made. After a second crash a start lists nothing, because `walk` takes only `unsaved-` records. The changes are offered when the project is opened.
- **How a user is misled.** The path is ordinary: crash, open the project, Recover, change something, crash again. The user looks for the changes at the start, finds no offer, and may think the work is lost.

Old 1a:
```text
with no save of it in that run, counts as a session that never saved.
```
New 1a:
```text
with no save of it in that run and no Recover of changes offered when it was opened, counts as a session that never saved.
```
The sentence for the other case is in New 2.

### Finding 2. TO THE ADVISOR. Correctness, lower harm. Must be fixed before the merge, with finding 1.
**Place:** item 76, bullet 3, the clause on the filter and style the project file holds.

- **The text says** that the project file's filter does not come back.
- **The code records the whole filter at each change.** When a card is added beside the project's own, `changeClauses` sends what `combineClauses` makes, for example `(A) AND (B)`. `commitFilterChange` records that as one step. Recover then brings back A, the project's condition, with B.
- **How a user is misled.** They expect only their new condition and get the project's as well. Nothing is lost.

Old 2:
```text
the filter and style the project file holds do not come with them. The project file is not changed.
```
New 2:
```text
the filter and style the project file holds do not come with them, except that a filter changed there comes back whole, with any condition of the project's filter it still held. The project file is not changed. After a Recover of changes offered when the project was opened, later unsaved changes in that run are kept with the recovered ones: after a crash a start does not list them, and they are offered when the project is next opened.
```

Clause check of New 1a and New 2:
- no Recover at the open, so its own record: `reopened` leaves the open unbound, and `record_step` creates an `unsaved-` record
- a changed filter comes back whole: `commitFilterChange`, `read_kept_intents`, `handleRecovered`
- kept with the recovered ones: `push`, `record_step`, K-C19
- not listed at a start: `walk`, K-C4
- offered at the next open: `at_open`, `judge`, K-C29

### Finding 3. TO THE ADVISOR. Correctness (a limit stated wider than the code has it), low harm. Must be fixed before the merge.
**Place:** item 76, bullet 7, first condition.

- **The text says** that a session is withheld while another window holds a saved project's history made from the same data at the same place.
- **The code needs more than the same file.** `candidate` compares the two `locations.json` files byte for byte, and they hold the dataset identity given at the open. Two separate opens of one file have different identities. K-C26 shows it: two sessions of one file, a live holder of the first one's twin, and the second is still listed.
- **How a user is misled.** They think a session is hidden because another window uses the same file, when it is listed. Nothing is lost.

Old 3:
```text
while another window of the app holds a saved project's session history made from the same data at the same place,
```
New 3:
```text
while another window of the app holds the session history of the project that session had open, or of a copy of that project, with the data at the same place,
```

Clause check:
- the project it had open: `reopened` takes the identity from the project file, so both records hold it (K-C47 and K-C48 build this case)
- a copy: it keeps the dataset identity (K-C20)
- the data at the same place: the path is in the compared bytes
- held: `Verdict::Locked` sets `more`

A session left by a crash during a save is bullet 6's case. It is withheld in the same way while its project's history is held elsewhere. That belongs in the comment at most.

### Finding 4. Documentation. Must be fixed before the merge, if findings 1 to 3 are accepted.
**Place:** item 76's comment, the parts on bullets 3 and 7. The comment must also name the ruling that gives the new words.

Old 4a:
```text
give such an open a record of its own, an unsaved- one);
```
New 4a:
```text
give such an open a record of its own, an unsaved- one); StepRecorder::adopt_bound and StepRecorder::push in recovery.rs (a Recover at the project's open binds that open to the project, so record_step continues the project's record, which walk does not take at a start and at_open offers at the next open); changeClauses and commitFilterChange in App.tsx (a change to the cards records the whole combined filter as one filter.apply step);
```
Old 4b:
```text
Verdict::Locked when probe finds the project record's history locked by another handle,
```
New 4b:
```text
Verdict::Locked when the project record's locations file, which holds the dataset identity and the data's place, equals the session's byte for byte and probe finds its history locked by another handle,
```

### Finding 5. Documentation. Must be fixed before the merge.
**Place:** item 70's comment, part (7). It lists three causes of Discard only. `judge` and `at_open` have two more: a record that cannot be read, and, at an open, one damaged after its last saved-here mark with no step kept after it (K-C30). The item's own sentence is true.

Old 5:
```text
judge in recovery.rs gives Say::Only for a record with no kept step, one a later version wrote and one with no recorded place,
```
New 5:
```text
judge in recovery.rs gives Say::Only for a record that cannot be read, one with no kept step, one a later version wrote, one with no recorded place and, at a project's open, one with no step kept after its last saved-here mark that clearable did not clear,
```

### Finding 6. Documentation, a nit. Fix in the same commit.
**Place:** KNOWN-LIMITATIONS.md, between item 76's comment and item 77. Two blank lines stand there; the other items have one. Remove one.
Old: `(removes this run's records, with no question). -->`, two blank lines, then `77. `. New: the same with one blank line.

**Named only, not blocking:** a history of 0 bytes is not listed (`Probe::Gone`). It needs a crash inside the record's creation.

## Files read

**In D:/wt/recov at H**
- Whole:
  - `kernel/src/recovery.rs`
  - in `frontends/shell/src`: `project/RecoveryOffer.tsx`, `project/saveProject.ts`, `admission/admitDataset.ts`, `RefusalBlock.tsx`, `workspace/viewTransitions.ts`
- `kernel/src/session_history.rs`: the start to `unwritable`, and `recover` to `recover_bytes`
- `kernel/src/project/mod.rs`: `Projects::new` to `OpenFailure`, `open_project`, `open_project_command`, `reply_of`, `data_at`, `differs`
- `kernel/src/project/store.rs`: `locations_to_bytes`
- `kernel/src/permission/audit/log.rs`: `data_dir`
- `engine/src/app_dirs.rs`: the start to `user_data_dir`
- `engine/src/fixture.rs`: `ZONE_VALUES`, by grep
- `kernel/tests/recovery.rs`: the helpers, K-C2, K-C25, K-C26, K-C44b's end, K-C47, K-C48, and the list of rows with their docs' first lines
- `kernel/tests/recovery_crash.rs`: K-C19, and the list of rows
- `kernel/tests/project_reopen.rs`: K-O16, K-O18, K-O19, K-O20
- `kernel/tests/manual_walkthrough_fixtures.rs`: by grep
- `frontends/shell/src/App.tsx`: `handleAdmitted`, `handleReopened`, `handleRecovered`, `commitFilterChange`, `handleStyleCommit`, `changeClauses`, `handleSaveProject`, the Layers slot
- `frontends/shell/src`, in part:
  - `project/reopenNotices.ts`: the first 120 lines
  - `admission/AdmissionPanel.tsx`: `runAdmitPath` and the buttons
  - `admission/formatRefusal.ts`: the recovery codes
  - `workspace/filterClauses.ts`: most of the file
  - `skp/client.ts`: `call` and the three recovery calls
  - `style/StylePanel.tsx`: the controls
  - `style/document.ts`: `DEFAULT_STYLE_STATE`
  - `command/commandDraft.ts` and `command/CommandBar.tsx`: the `/filter` path
  - `layout/StudioLayout.tsx`: Layers and the attention strip
  - `layout/actionRegistry.ts`, `layout/contributions.ts` and `conditions/conditions.ts`: by grep
- `frontends/shell/src-tauri`: `src/lib.rs` (the exit events), `src/commands.rs` (the recovery commands), `Cargo.toml` (the package part), `tauri.conf.json` by grep
- `frontends/shell/package.json`: by grep
- `KNOWN-LIMITATIONS.md`: items 43 and 70 to 79 with their comments
- `frontends/shell/MANUAL-WALKTHROUGH.md`: Part AI whole, Part AD's changed paragraph, Part E's fixture row by grep
- ADR-036: the diff

**In D:/wt-data/recov-fg-1210/read**
- Whole:
  - my and the architect's build gates of 2026-12-07
  - ADV-2026-11-23-38, ADV-2026-11-23-39, ADV-2026-11-28-17, ADV-2026-12-07-18, ADV-2026-12-10-01, ADV-2026-12-10-03, ADV-2026-12-10-04
  - `round-8f35b2ab-5c1ad536.patch` and `removal-093668a5-fa063c1c.patch`
- `form-82.md`: Amendments 81 and 82, and earlier texts of item 76 by grep

**My files, in D:/wt-data/recov-fg-1210/rv:** `v-00-wait.txt` to `v-11-olds.txt`, and `m-01-hold.txt`. I changed nothing in the checkout.

REPORT PATH: state/consults/gates/2026-12-10-b2-piece-1c-step-3-recovery-offer-narrow-gate-at-fa063c1c-reviewer.md

No call was refused.
