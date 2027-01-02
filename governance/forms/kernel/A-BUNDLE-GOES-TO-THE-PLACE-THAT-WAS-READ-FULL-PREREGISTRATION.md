# A bundle goes to the place that was read, also when a link changes: full preregistration

- **Path when filed:** `governance/forms/kernel/A-BUNDLE-GOES-TO-THE-PLACE-THAT-WAS-READ-FULL-PREREGISTRATION.md`.
- **Authority:** the human's message of 2027-01-01 (`state/directives/2027-01-01-the-humans-message-adv-2027-01-01-78-68-and-55-approved.md`), which approves ADV-2027-01-01-68 (`state/consults/2027-01-01-advisor-draft-adv-2027-01-01-68-for-the-humans-approval-the-changed-link-not-the-humans-words.md`); ADV-2027-01-01-43, -44, -45, -48 and -63, and ADV-2027-01-01-59 item 6 for what the prompt's piece handed over.
- **Drafted by** lead-data from `main` at bc235d512. Read only: nothing was run for the draft. Both form gates have read it since; their findings are entered.
- **Committed before any code. Append-only once committed.** An amendment made after an outcome was seen says so in its first line.
- **The human has approved the way and the words of 3.1** (ADV-2027-01-01-68, items 4, 5 and 10). Nothing was built before.

## 0. Disclosure

**Fault.** `boundary::execute` resolves the destination with `resolve_destination` for the record, the grant and the prompt. `publish_prepared` then uses `req.destination`, the path as given.

**Run before the draft** (the reviewer's, Windows, real program): rows 3 and 4. **Run at the form gate** (the reviewer's, Windows, one local volume): today, the moment in which the viewer's files are written, for row 7 with the real program; today, and after with the change made by hand and taken out again, rows 3 to 7 and 12 to 16 in a kernel test. Row 5 was changed inside the answer, not with `--approve`. **Read only:** everything else, so rows 1, 2, 8 to 11, 17 and 18, the copied folder of row 15, the app, and the kernel's other suites. No mapped drive, no share, no Linux and no macOS was run.

**Prior art,** the lookup as it came:
```
No prior art recorded for "link junction destination changed between check and write path race". Research it before planning an implementation.
```
Knowledge, not a source: programs that must close such a gap wholly open the folder once and do every later step relative to that open handle (the `openat` family on Unix). Others compare the folder's identity before and after, or write into a folder with a random name and rename it at the end, as this kernel does.

**Not established:** every line marked K (knowledge of the system). Each names the test or run that shows it.

## 1. What this form does not claim

It does not claim that nobody with write access to the folder can misplace a bundle (rows 14, 17, 18, and 15 for a copied folder). Nor does it claim that nobody can delete a single file in the work folder: by reading, such a publish reports success, today and after. That has a node of its own. Nor does it claim anything seen of a mapped drive. It gives no performance number. It changes no wire, manifest, bundle format, audit schema, grant rule or prompt. No ADR is amended.

## 2. The cases

"Link changed" means it is pointed at a second folder. First = the place read and recorded. Rows 3 to 8 hold for the prompt and, from row 5, for `--approve`.

| # | Moment | Today | After | |
|---|---|---|---|---|
| 1 | link changed before the tool first resolves | goes where it leads now, recorded so; no fault | same | read |
| 2 | after the grant is made, before `execute` resolves | refused by the grant check, recorded, nothing written | same | read |
| 3 | prompt waits | lands in second; record names first, success; person reads the path as given | lands in first; person reads first | **run** |
| 4 | as 3, `--grant-destination` for first | as 3 | as 3 | **run** |
| 5 | after the answer, or with `--approve`, before the work folder; with or without `--grant-destination` | as 3 | as 3 | **run**, as 0 says |
| 6 | work folder made, source read again | `create_dir_all` makes the work folder anew in second; lands there; record names first; an empty folder stays in first | lands in first | **run**, as 0 says |
| 7 | files being written, up to the rename | mostly fails; the work folder stays in first and nobody is told. While the viewer's files are written it can **report success** with a bundle in second that lacks the data and the style | succeeds in first | **run**, as 0 says |
| 8 | after the rename, before the outcome record | bundle right; the record's manifest hash is missing or another bundle's; the path shown leads elsewhere | all three right | read |
| 9 | app: before `execute` resolves | refused | same | read; tests exist |
| 10 | app: after that | as 5 to 8 | as 5 to 8 | read |
| 11 | mapped drive pointed elsewhere, at 3 to 8 and 10 | same fault | closed by the same lines (K) | read |
| 12 | link or mapping taken away, nothing in its place, at 3 to 8 and 10 | before the work folder: refused with `DestinationNotWritable`, which the record calls `failed`. While the source is read again: a real folder is made under the link's name and takes the bundle; record names first. While the viewer's files are written it can **report success** with a bundle there that lacks the data and the style | lands in first | **run**, as 0 says |
| 13 | **real folder replaced by a link** before the work folder | same fault as 3 | refused, `DestinationMoved`, or `DestinationExists` where the link leads to a folder that already holds the name; nothing left | **run**, as 0 says |
| 14 | real folder replaced by **another real folder** before the work folder | **not the same fault**: lands at the path that was read and recorded, in the new folder | same, **open** | **run**, as 0 says |
| 15 | real folder replaced, by link or folder, after the work folder | at 6 lands in the new one; at 7 as 7, the false success too | fails, `StagingNotRemoved` names the path; nothing lands; **open** if the new folder is a copy that holds the work folder too | **run**, as 0 says |
| 16 | parent folder deleted | before the work folder: refused with `DestinationNotWritable`, which the record calls `failed`. While the source is read again: made anew, lands there; not the same fault. While the viewer's files are written it can **report success** with a bundle there that lacks the data and the style | before: refused. Later: fails | **run**, as 0 says |
| 17 | real folder replaced by a link after the rename, before the outcome record | as 8 | **open** | read |
| 18 | real folder swapped for a link inside the one rename call (K: the two ends are looked up one after the other), or the work folder itself moved by its random name and a link put in its parent's place | lands elsewhere | **open** | read |

No fault today: 1, 2, 9. Closed: 3 to 8, 10 to 13, 16, and 15 but for a copied folder. Open: 14, 17, 18.

## 3. The ways

| Way | Closes | Leaves | Systems; cost; what it breaks |
|---|---|---|---|
| A. Resolve again after the approval, refuse if different | 3, 4, most of 5, 13 | 6 to 8, 15, 16, and the instant after the second look | all three; small; refuses where the right place is known |
| B. Write to the resolved place, no more | 3 to 8, 10 to 12 | 13; 15 and 16 as today | all three; small; B by the `\\?\` spelling breaks names (4) |
| C. Hold the folder open | 13 to 18 on Unix with handle-relative calls | on Windows what a handle forbids differs (K): `std` can hold a folder open there against a rename and a removal, which could narrow 15, 17 and 18 | `std` has no handle-relative create or rename: a dependency or unsafe platform code. The half way on Windows is for one system only, hinders other programs and is untried. **Put aside** |
| D. Compare the folder's identity | 13, 14 | the instant after | no stable call in `std` on Windows (K): the same stop. **Put aside** |
| **E. B, the work folder proved once and never made twice** | 3 to 8, 10 to 13, 16, and 15 but for a copied folder | 14, 17, 18, and 15 for a copied folder | all three; the reviewer's bare code was 96 lines in `publish/mod.rs`, 9 in `error.rs` and 3 in `boundary.rs` |

**Recommended: E.** The work folder has a random name and exists in one place. Once it is shown to lie in the resolved folder, every later step up to the rename fails if the path leads elsewhere, because no such folder is there, unless the folder was copied there with the work folder in it, or the change falls inside the rename (row 18). So no check before the rename is needed.

**Portability.** Owning boundary: `Staging` in `kernel/src/publish/mod.rs`. Windows, macOS, Linux: supported, one code path in `std`. The Linux and macOS jobs run the kernel tests. Deferred: mapped drive (section 9).

### 3.1 What the person meets

The human's words, approved with ADV-2027-01-01-68, items 4 and 5. The three Display texts also reach the app.

| Where | Words | Untrue when |
|---|---|---|
| `DestinationMoved`, outcome `refused`, error kind `DestinationMoved` | `refused: the folder {path} was moved, renamed, removed or replaced after the destination was read. No bundle was published. Look at that folder, then publish again.` | only the work folder in it was deleted, in the instant between its making and the check |
| `plain_reason` in `reader.rs` | `the destination's folder was moved, renamed, removed or replaced after it was read` | the same |
| end of `StagingNotRemoved`, today "is what is still on disk" | `is what may still be on disk` | never; today's words are untrue when the folder was deleted |
| its `plain_reason`, today "the operation failed and left a staging directory behind" | `the operation failed and may have left a staging directory behind` | never |
| `detail` when the work folder is gone | `it is no longer at this path; it was moved or deleted` | the system hides the folder for another reason, such as a lost network drive |

**On the disk.** Row 13: the work folder is removed. Rows 15 and 16: if the real folder was moved, the work folder moved with it; the message gives its old path. The outcome word comes from the first error, as today.

**An honest user** with a link or mapped drive that stays: nothing is refused that is accepted today, as far as reading shows. Two rare cases are accepted today and fail after: row 16 while the source is read again (also if a cleaning tool deletes the work folder then), and a folder whose name is changed in upper and lower case only while the prompt waits. A path given with `\\?\` whose last part only that prefix keeps (`q6.`, `nul`) works literally today; after, `q6.` lands in `q6`, or is refused where `q6` is taken, and `nul` fails. One bare name without a folder is refused today and works after.

## 4. The path that is shown

| Carrier | Today | After |
|---|---|---|
| prompt, audit record, grant | resolved, each in its own form | unchanged |
| manifest, sidecar | carry no destination | unchanged |
| `PublishOutcome.bundle_path`; the `bundle` row of `publish-bundle`; the app's path after an export | the path as given | absolute, the real folder, ordinary spelling. A link gives its target, `Z:\x` gives `\\server\share\x`, a relative path becomes whole |
| paths in `DestinationExists`, `DestinationNotWritable`, `InsufficientSpace`, `StagingNotRemoved` | the path as given | the same new spelling |

**Ordinary, not verbatim.** The bundle is not written by the `\\?\` path. K: that prefix makes a name such as `q6.` literal, which many programs then cannot open, and the look for a taken name would no longer see `q6`. Test 8.

**Length.** `std` adds the prefix itself to long absolute paths, so nothing gets shorter; seen at the form gate, and test 7. K: a relative path that was too long can become possible. No test shows that; it stays open.

**A bare name.** `--out out` is refused today, with an empty name in the message. After, it publishes, and the whole path is shown. Test 13.

**The `bundle` row** prints today without `shown_text`. Through a link it would print, after this change, a hidden character of the real folder's name, which the person did not type. The prompt already prints that name today. This piece cleans it: `publish-bundle` prints the row through `shown_text`, the list in `shown.rs` loses that row, and a test in `publish_cli.rs` publishes through a link to a folder whose name holds U+200E. The app shows the same path as it is; that stays open and is named here.

## 5. The change

**`kernel/src/publish/mod.rs`**
1. `publish_prepared(req, resolved: &Path, pre, cancel, progress)`. First line: `let written = written_as(resolved);`. The look for a taken name and `Staging::create(&written)` use `written`.
2. `written_as(resolved) -> PathBuf`, private. `\\?\UNC\` becomes `\\`; `\\?\` before a drive letter and a colon is taken off. That spelling is returned only if `canonicalize` of its parent and `canonicalize` of `resolved.parent()` give the same answer, or both fail. In every other case, and on Unix, `resolved` is returned.
3. `Staging` gains `destination: PathBuf`, set by `create`. `finalize(&self)` renames to it, and `bundle_path` is a copy of it. `run` and `run_inner` keep their parameters.
4. `Staging::lies_in(&self, resolved)`: `canonicalize(&self.path)`. Its parent equals `resolved.parent()`: `Ok`. Differs, or `NotFound`: `DestinationMoved` with the parent of `self.destination`. Another error: `classify_io`. Called as `staging.lies_in(resolved).and_then(|()| run(..))`, so the existing failure arm removes the work folder.
5. `Staging::create_dir`: for each component of `rel`, `std::fs::create_dir`; `AlreadyExists` goes on, any other error is `classify_io`. `create_dir_all` leaves this function.
6. `Staging::remove`: when `self.path` does not exist, a `NotFound` error with the detail of 3.1, after the trace mark. The comment in `finalize` that calls `remove` a no-op is corrected. `Drop` stays.
7. `publish_unguarded`: after `preflight`, `resolve_destination(&req.destination)`. Its error becomes `DestinationNotWritable { raw_os_error: None }` with the error's text; its path comes from the resolver's error, not from the request a second time. `grant.rs` already names `crate::publish`, so the two modules then name each other. A second resolving function would be worse.

**`kernel/src/permission/boundary.rs`:** `execute` passes `&destination`; `DestinationMoved` in `error_kind` and, as `Refused`, in `publish_outcome`; the doc line on `StagingNotRemoved`; the doc of `manifest_hash` names row 17: where the folder is replaced by a link after the rename, the hash that is read can be missing or another bundle's. What the record's hash stands for does not change.
**`kernel/src/bin/publish-bundle.rs`:** the `bundle` row goes through `shown_text`. The comment at the `--approve` arm says that the argument is compared with the last name alone, so a change of the parent folder alone is not caught by it.
**`kernel/src/shown.rs`:** its list of rows that stay raw loses the `bundle` row.
**`kernel/src/publish/error.rs`:** the variant, its code `publish.destination_moved`, its text, the one word of 3.1.
**`frontends/shell/src-tauri/src/publish.rs`:** one doc comment. "the kernel's own check looks at the picked path" becomes "the kernel's own check looks at the resolved path in its ordinary spelling". No code.

**Who reads `req.destination` in `kernel/src`:** `execute` and `publish_unguarded`, once each, to resolve it. Nobody else may. It cannot be made unreadable cheaply: the field is public and 17 files build the struct. Test 9 holds the rule instead. Its limit: it reads lines of text, so an alias would pass it.

## 6. The boundary's document

The five places of `kernel/PERMISSION-BOUNDARY.md`, copied; " / " marks a line break.

| | Sentence | After |
|---|---|---|
| 1 | "A **grant** authorizes this operation kind, this source, this destination, and has not expired", and "`boundary::execute` re-checks the inside-the-bundle rule against the / destination actually being published" | true as it stands, but for row 18 |
| 2 | "because `DestinationScope` is / then checked against the resolved destination and catches exactly that case." | true as it stands |
| 3 | "The destination comes from / `resolve_destination()`, which canonicalizes the parent and rejoins the final component", and "A grant checked against what a request says about / itself would be checking the claim rather than the thing." | true as it stands; the thing checked is now the thing written |
| 4 | "so a publish aimed outside that directory / is refused. That is a real check, and it is opt-in." | true as it stands, but for row 18 |
| 5 | "never — a log resolving inside the destination is refused, twice: at `open_for` and again in `execute` against the destination actually being published" | true as it stands, but for row 18 |

Where this section says "but for row 18" or "but for rows 14 and 18", the copied folder of row 15 counts too. No sentence there is rewritten. A dated note goes at the end:

> **Note, <date>: one resolved destination from the grant to the rename.** `boundary::execute` resolves the destination once and hands it to `publish::publish_prepared`, which writes there and does not read the request's path again. Directly after the work folder is made, the publish checks that it lies in the folder that was resolved, and otherwise refuses with `PublishError::DestinationMoved`. The work folder is never made a second time. Before this change the sentences above on the destination did not hold when a link in the path was changed after the boundary had resolved it: the bundle could land elsewhere while the record named the first place. What stays open: another real folder put at the same path before the work folder is made receives the bundle; a real folder swapped for a link inside the one rename call, or a work folder moved or copied by someone else, can still carry the bundle elsewhere, and from a copy the bundle can lack files; and a real folder replaced by a link after the rename can leave the record without the manifest hash or with another bundle's. A drive letter that stands for a network folder was not tried.

**ADRs.** ADR-017 section 15: "A cancelled or failed publish removes the staging directory and / **reports the removal outcome** rather than swallowing it." Not true today in row 7, true after. Its sentence on the existence pre-check stays true. ADR-024 (Proposed): "the boundary's check shows that the destination executed is the destination picked". Not true today in row 10, true after but for rows 14 and 18. No accepted ADR needs a note.
**docs/09:** "Every action by a user, plugin, or AI agent is attributable and logged." The logged place becomes right. No word is touched.

## 7. The limitation (text A)

Untrue after: the sentence that begins "If a link in the path is changed after that", and the last one, "The app's own export does not use this prompt, but there too". New words for those two:

> If a link in the path is changed after that, the bundle still goes into the folder that the audit record names. If a folder in that place is itself replaced by a link before the tool begins to write, the publish is refused. If it is replaced by another folder of the same name, the bundle goes into the new one. The app's own export does not use this prompt; with a changed link or a replaced folder it does the same. A drive letter that stands for a network folder was not tried.

These words are a proposal; the final ones are the advisor's, at the build gate. In the source comment the sentence on `Staging::create` and `Staging::finalize` and the one on a link changed during the writing are struck, and rows 17 and 18 and the copied folder of row 15 are named. By ADV-2027-01-01-63 item 3 the sentences on the false success, from "If a link in the path is changed, or a folder in it" up to the last sentence on the app, go into the item before this piece is built; this piece takes them all out again, and their words in the source comment. Every other sentence of the item stays. The item is found by its words, not by a number.

## 8. Two other facts

- A name that ends in a full stop still lands under another name: **not ended**, and test 8 shows that it did not change.
- A changed link during the writing that leaves files in the first place without a word: **ended** (row 7 succeeds; rows 15 and 16 name the folder).

## 9. Tests

Kernel tests are in `kernel/tests/permission_boundary.rs` and go through `boundary::execute`, unless said. The link is made as `link_to` in `kernel/tests/project_reopen.rs` does it: `mklink /J` on Windows, which needs no privilege, a symlink elsewhere. To change it: `remove_dir` (Unix: `remove_file`), then make it again.

| # | Test | Rows | The one change that turns it red |
|---|---|---|---|
| 1 | `a_link_changed_while_the_approval_waits_never_moves_the_bundle`, **red first on today's code**. The approval source changes the link inside `respond`; once with an exact grant, once with a folder grant. Bundle in first, second empty, record names first, its hash is that bundle's, `bundle_path` leads to first | 3, 4, 5 | `execute` passes `&req.destination` |
| 2 | `a_link_changed_while_the_source_is_read_again_never_moves_the_bundle`: `PreNamedApproval`, changed at phase `VerifyingSource` | 6 | `Staging::create(&req.destination)` |
| 3 | `a_link_changed_while_files_are_written_leaves_the_bundle_in_its_place`: changed at the first `partition_written` | 7 | the rename goes to `&req.destination` |
| 4 | `a_folder_replaced_by_a_link_while_the_approval_waits_is_refused_and_leaves_nothing`: variant, code, record `refused`, both folders empty, and no `\\?\` in the message | 13 | `lies_in` always gives `Ok` |
| 5 | `a_folder_replaced_or_deleted_while_the_source_is_read_again_gets_no_bundle`: two cases; `StagingNotRemoved`, outcome `failed`, and the text says "is what may still be on disk" | 15, 16 | `create_dir_all` again. A second one for `remove`: silent again |
| 6 | `a_link_taken_away_while_the_approval_waits_still_publishes_where_it_led` | 12 | as 1 |
| 7 | `a_link_that_stays_publishes_and_the_outcome_names_the_real_folder`: a short link to a real folder so deep that the bundle's files pass 260 characters; on Windows no `\\?\` in `bundle_path` | honest user, length | `written_as` gives back `resolved` |
| 8 | `a_name_that_ends_in_a_full_stop_lands_as_before` (Windows) | fact 1 | as 7 |
| 9 | `the_requests_own_destination_is_read_in_two_places`: scan of `kernel/src`, comments left out, for `req.destination` | return of the fault | `run_inner` reads it once |
| 10 | `a_moved_destination_reads_as_its_plain_reason`, unit test in `reader.rs`; it reads the new words for `StagingNotRemoved` too | 13 | its arm taken out; for `StagingNotRemoved`, today's words put back |
| 11 | `a_link_changed_while_the_source_is_read_again_never_moves_the_export`, the shell's `src/publish.rs`, through `export_with_progress`: changed at phase `VerifyingSource`; bundle in the picked folder, record names it, second empty | 10 | as 2, in the kernel |
| 12 | `a_link_changed_while_the_viewer_is_written_never_leaves_a_bundle_without_its_data`, **red first on today's code, both cases, seen**. Changed at phase `WritingViewer`: the link is pointed elsewhere (whole bundle in first, every file that the manifest lists is there, second empty); a real folder is replaced by a link (no bundle anywhere) | 7, 15 | as 2; for the second case `create_dir_all` again |
| 13 | `a_bare_name_publishes_into_the_folder_the_tool_runs_in`, in `kernel/tests/publish_cli.rs`, the tool started in a folder of the test with `--out out` | bare name | as 2 |
| 14 | `the_bundle_row_shows_no_hidden_character_of_the_real_folder`, in `kernel/tests/publish_cli.rs`: a publish through a link to a folder whose name holds U+200E | `bundle` row | the row without `shown_text` |
| 15 | `an_unguarded_publish_into_a_missing_folder_is_not_writable`, in `kernel/tests/permission_boundary.rs`, by a direct call of `publish_unguarded` | the error of section 5 item 7 | the error becomes `Io` |

**Test 9** also goes red if `publish_unguarded` reads `req.destination` a second time for its error.

**Not testable:** 8, no hook between the rename and the hash; it rests on `bundle_path` in test 1, which is the path the hash is read by. 11, needs a share, and changing drive letters alters the whole session. 14, 17, 18, and 15 for a copied folder, are open.

**Existing tests.** None found that holds the fault. These stay green unchanged: `the_permission_boundary_is_the_only_caller_of_the_publish_operation_in_this_crate`, `an_existing_destination_is_refused_rather_than_replaced`, and in the shell `a_destination_whose_folder_is_replaced_during_the_pin_is_refused`, `a_grant_for_the_folder_the_path_leads_to_now_is_never_handed_to_the_boundary`, `a_taken_name_picked_with_a_trailing_dot_is_refused_before_any_grant_or_audit_record`, `the_success_paths_are_in_the_shown_form`, `exit_requested_cancels_a_running_publish_and_its_staging_directory_is_removed`. The e2e suites compare the shown path with itself or look whether it exists.

**The run still needed, the smallest:** at the command line on Windows, the reviewer's case once more (link changed while the prompt waits), the case seen at the form gate (link changed while the viewer's files are written), and one publish with `--out` on a mapped drive, if the machine has one; none is made for it. Without it row 11 and "a mapped drive works as today" stay "read". No run in the window: test 11 covers the app's path, and the page's code does not change.

## 10. Scope and the stop

| File | Lines |
|---|---|
| `kernel/src/publish/mod.rs` | 115 |
| `kernel/src/publish/error.rs` | 18 |
| `kernel/src/permission/boundary.rs` | 18 |
| `kernel/src/permission/audit/reader.rs` | 5, test 12 |
| `kernel/PERMISSION-BOUNDARY.md` | 18 |
| `kernel/README.md`, owner's index, permission row | 3 |
| `KNOWN-LIMITATIONS.md` | 6 |
| `frontends/shell/src-tauri/src/publish.rs` | 2, test 75 |
| `kernel/tests/permission_boundary.rs` | test 325 |
| `kernel/src/bin/publish-bundle.rs` | 8 |
| `kernel/src/shown.rs` | 3 |
| `kernel/tests/publish_cli.rs` | test 50 |

Product and documents 196, tests 462. **Ceiling:** 250 and 480, 730 in all. **Stop:** past either figure, a thirteenth file, or a dependency.

**Open pieces near it.** The prompt's rows (pull request 558) also change `shown.rs`, `publish_cli.rs`, `kernel/README.md` and the same item of `KNOWN-LIMITATIONS.md`; this piece starts from `main` once they have merged. The older comment on a stale `--approve` in the module doc of `approval.rs` is not in this scope: it would be a thirteenth file. The save over a changed file: only the limitations list is shared; the later one merges `main` and finds its item by its words.

## 11. What would show the way wrong

1. Resolving an already resolved folder gives another spelling on some volume (K: it does not). Then an honest publish would be refused. Test 7 or the mapped-drive run shows it; the piece stops.
2. A mapped drive works by its letter and not by its share path in the same session (K: both work). The same run shows it; the piece stops.
3. Test 1 is green on today's code. Then it does not hit the fault; it is rewritten before any product line.
4. Renaming a folder that holds the work folder fails on Windows in test 5 (K: it fails only with a file open beneath). Then the case stays for Linux and macOS, and the form says so.
5. Test 12 is green on today's code. Then it does not hit the moment; it is rewritten before any product line.
6. `written_as` gives the long spelling for an ordinary folder that stays. The piece stops.

**Block on sight:** (1) `req.destination` read anywhere but the two places. (2) `create_dir_all` on a path in the work folder. (3) A file written before `lies_in`. (4) A bundle outside the recorded folder in any test. (5) A shown path that gains `\\?\`, but for a folder that only the long spelling reaches. (6) New words without the human's answer. (7) docs/09 or an accepted ADR edited. (8) A sentence that says the gap is wholly closed. (9) In any test, a success whose manifest lists a file that is not there. (10) `remove` silent where the work folder is missing. (11) A sentence that says a mapped drive was run, or works, before the run of section 9 has shown it.

**Gates:** architect and reviewer, both, on the form and on the diff. Before them: the kernel and shell suites, and each change of section 9 seen red by name.

## 12. Posture

(a) docs/09: **changes**: no word of it; what a grant and a record stand for becomes true where a link is changed, and a refusal is added. No check is taken away. Some publishes that are refused today go through: one bare name, and a link taken away while the prompt waits, where the bundle goes into the folder that the record names. (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing**. (c) What the page may call: **changes nothing**; no command and no field is added.

- "An operation says which records it will use, and how many when that is known, beside its button." Kept: the export's summary is not touched.
- "Scrolling never changes a control that is not open." Kept: no control is touched.
- "Opening a tool never moves the map." Kept: no tool or map code is touched.

## 13. Amendments

Empty.

### Amendment 1, 2027-01-01: one reason more in the boundary's document

(class 9, scope addition, by item 6 of `state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-82-light-batch-12-the-comments-that-the-gate-of-batch-11-left.md`. Written before any code of this piece.)

1. **What is added to section 6:** one pair in `kernel/PERMISSION-BOUNDARY.md`, in the section "There is no approval timeout", the reason alone. The old reason is not so: the standard library can tell a terminal.
   OLD: ``detection is not attempted either — `std` has no `isatty`.``
   NEW: `detection is not attempted either — nothing asks whether the program talks to a terminal.`
   The words are the reviewer's, from the gate of the eleventh light batch.
2. **What is unchanged:** every other sentence of that section, and what it declares: there is no approval timeout. The pair enters as the text stands, beside the dated note and apart from it.
3. **Test:** none; it is a document. Each of the two build gates tries the clause at the code. **What would show it wrong:** a place in `kernel/src` that asks whether the program talks to a terminal.
4. **Size:** two lines more on that file's row in section 10. The file is one of the twelve, and the ceilings stay.
5. **If a gate finds that this is more than the correction of a reason,** it comes out of the piece and goes back to the advisor.
6. **For the texts of this piece,** by item 4 of `state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-81-limitation-135-after-its-gate-and-one-untrue-clause.md`: where the three runs with the real program are told, the third is told in the words of that ruling's item 2, in the form, the pull request's text, the boundary's note and the limitation alike.
7. **The human's word** on sections 3.1 and 12 is given: ADV-2027-01-01-68, approved on 2027-01-01. The sentences on the false success that section 7 takes out again stand on main since pull request 562.

### Amendment 2, 2027-01-02 (post-result, closing): pull request 567 at 2e2bea1397d5e60c5c6a17bb589b597b902e5f18

*Class 1, post-result. It opens no gate route. Ordered by ADV-2027-01-02-01 (`state/directives/2027-01-02-advisor-ruling-adv-2027-01-02-01-pull-request-567-after-both-build-gates-the-last-words-of-limitation-135.md`).* No sentence above is edited.

**1. Size.** 605 lines added and 36 removed in twelve files, against main as taken in, 7408404e4. The ceilings of section 10 are 250 lines for product code and documents, 480 for tests, and twelve files. 463 of the added lines are tests. Over its own row of section 10: `kernel/tests/permission_boundary.rs`, 361 of 325; `kernel/src/permission/audit/reader.rs`, 20 added plus removed of 17. Neither is a stop there.

**2. The gates.** One without a pass in all, the reviewer's form gate. The build gates at 2f83d553e ended PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-01-a-link-that-changes-and-the-place-of-a-bundle-build-gate-architect.md`, `state/consults/gates/2027-01-01-a-link-that-changes-and-the-place-of-a-bundle-build-gate-reviewer.md`). The reviewer's narrow read at 1fe01f77b ended the same way (`state/consults/gates/2027-01-02-a-link-that-changes-and-the-place-of-a-bundle-final-head-narrow-read-reviewer.md`).

**3. After the build gates.** 6fac07b1e, the ruled words, comments and documents alone; b70fd640e, one assertion on the words "folder was moved"; 1fe01f77b, main taken in at 7408404e4 without a conflict. 2e2bea139, one clause of limitation 135: the pair of that read, as ruled in ADV-2027-01-02-11 (`state/directives/2027-01-02-advisor-ruling-adv-2027-01-02-11-the-changed-link-after-the-last-read-one-pair-for-limitation-135.md`), with no second read. Amendment 1 is carried out: its pair stands in the boundary's document.

**4. Changes seen red by name after the gates:** the new assertion, under the reviewer's change O2; test 11, under its recorded change, in the shell's crate, as section 9 asks.

**5. The kernel's tests, whole:** 711 passed, none failed, 60 ignored, at 2f83d553e (`state/consults/gates/2027-01-01-a-link-that-changes-and-the-place-of-a-bundle-build-worker-report.md`). After it no line under `kernel/src` changed; one comment in the shell's file and the one assertion of item 3 did.

**6. Checks at 2e2bea139,** the head read from each job: every commit is signed off 164825185801, no profile path in the range 164825185392, ported-notices 164825185440 and 164825174526, cfg boundary 164825185821, the format of the Rust code 164825185738, the plan's checks 164825186025, the shell's checks 164825185765, the build of the installer 164825186170, the tests of the workspace on Windows 164825185723, on Ubuntu 164825185678, on macOS 164825185412.

**7. Not shown:** a mapped drive or a share (ADV-2027-01-01-68 item 8: tried by nobody); the app's window; a work folder that lies in what replaces the destination's folder while the tool writes, by reading alone.

**8. Carried on,** by ADV-2027-01-02-01 item 6: the half sentence for the boundary's document on a last name that ends in a full stop; the short Windows test for a parent folder whose name ends in one; the debt that the two modules name each other.

**9. Holds.** Each hold of this piece was asked for through the machine's script and given back. The floor held at every reading.

docs/09: changes what a grant and an audit record stand for, as wide as the approved ADV-2027-01-01-68 and no wider; no word of the document. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.

### Amendment 3, 2027-01-02 (post-result, references only): main taken in once more, pull request 567 at b172af91748e860f59270e258c7a69bf4269b575

*Class 1, post-result. It opens no gate route.* No sentence above is edited. Amendment 2 speaks of 2e2bea139; this one takes the place of its first line and of its item 6 for the head that goes to the merge.

**1. Why.** Pull request 569 was merged first, at 7c454ac6e, and changes another line of `KNOWN-LIMITATIONS.md`. By ADV-2026-12-12-25 item 8 the branch took main in, in one merge commit, b172af917. Git joined it by itself. The piece's own difference from main is the same as before: 605 lines added and 36 removed in twelve files.

**2. The read.** The reviewer's narrow read at b172af917: PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-02-a-link-that-changes-and-the-place-of-a-bundle-main-taken-in-after-569-narrow-read-reviewer.md`). Its one pair, for the source comment of limitation 135, goes in with the next light batch by ADV-2027-01-02-18 item 5. Its finding 3 adds one thing to item 5 of Amendment 2: a comment line in `kernel/tests/permission_boundary.rs` changed too. Gates without a pass in all: one, as in Amendment 2.

**3. Checks at b172af917,** the head read from each job: fourteen rows, all passed: every commit is signed off 164847098218, no profile path in the range 164847098314, ported-notices 164847097755 and 164847085088, cfg boundary 164847098308 and 164847085177, the format of the Rust code 164847098364, the plan's checks 164847098208 and 164847085481, the shell's checks 164847098580, the build of the installer 164847098788, the tests of the workspace on Windows 164847098698, on Ubuntu 164847098535, on macOS 164847098775.

**4. Holds:** none for this step. Nothing was built on the laptop for it.
