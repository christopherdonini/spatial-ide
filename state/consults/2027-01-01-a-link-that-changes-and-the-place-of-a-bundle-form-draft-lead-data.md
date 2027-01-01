DRAFT READY - write to the one place the boundary resolved, and prove once, before any file is written, that the work folder lies there; files 9, ceiling 650 lines, tests 11; rows 18, closed 12, open after it 3; posture (a) changes nothing (b) changes nothing (c) changes nothing; questions 3

REPORT PATH: state/consults/2027-01-01-a-link-that-changes-and-the-place-of-a-bundle-form-draft-lead-data.md

# Page for the advisor

**What can happen today.** A path can go through a link, which is a folder name that leads to another folder. The program works out where the path leads, shows that place and records it. When it writes, it follows the path a second time. If the link was pointed elsewhere in between, the bundle goes elsewhere.

**Seen in a run** (Windows, command line): the link was changed while the prompt waited. The bundle landed in the second folder. The record names the first and says success. A grant for the first folder did not stop it.

**Only read in the code:** the same with `--approve`, in the app's export, with a mapped drive, and while the source file is read again. If the link changes later, while files are written, the publish fails and leaves files in the first folder without a word.

**The way I recommend.** The program writes to the place it worked out, and does not follow the given path again. Before it writes the first file it checks that its work folder really lies in that place.

**What it refuses.** If a real folder in the path was replaced by a link before the writing, the publish is refused. If the folder is replaced or deleted during the writing, the publish fails and names the work folder.

**What stays open.** (1) Someone puts another real folder at the same path before the writing starts: the bundle goes into it. The path in the record is then still true. (2) Someone replaces the folder after the bundle is in place, before the record is finished: the record can miss the bundle's check value, or carry another's. (3) Someone moves the work folder itself, or swaps a real folder inside the single last step.

**The strongest other way:** look again after the approval and refuse if the place differs. It closes the case that was seen. It does not cover the minutes in which a large file is read again, and it refuses where the right place is known.

**What an honest user notices.** A link or a mapped drive that stays as it is should work as today; for the mapped drive nobody has run it. The path shown at the end names the real folder instead of the link or the drive letter. One case that works today will fail: the folder is deleted while the source is read again. Today the program makes it anew without a word.

# A bundle goes to the place that was read, also when a link changes: full preregistration

- **Path when filed:** `governance/forms/kernel/A-BUNDLE-GOES-TO-THE-PLACE-THAT-WAS-READ-FULL-PREREGISTRATION.md` (proposed).
- **Authority:** ADV-2027-01-01-43, -44 and -45.
- **Drafted by** lead-data from `main` at bc235d512. Read only: nothing was run.
- **Committed before any code. Append-only once committed.** An amendment made after an outcome was seen says so in its first line.
- **Nothing is built before the human has answered on the way and on the words of 3.1.**

## 0. Disclosure

**Fault.** `boundary::execute` resolves the destination with `resolve_destination` for the record, the grant and the prompt. `publish_prepared` then uses `req.destination`, the path as given.

**Run** (the reviewer's, Windows, real program): rows 3 and 4. **Read only:** every other row, and every "after".

**Prior art,** the lookup as it came:
```
No prior art recorded for "link junction destination changed between check and write path race". Research it before planning an implementation.
```
Knowledge, not a source: programs that must close such a gap wholly open the folder once and do every later step relative to that open handle (the `openat` family on Unix). Others compare the folder's identity before and after, or write into a folder with a random name and rename it at the end, as this kernel does.

**Not established:** every line marked K (knowledge of the system). Each names the test or run that shows it.

## 1. What this form does not claim

It does not claim that nobody with write access to the folder can misplace a bundle (rows 14, 17, 18). It gives no performance number. It changes no wire, manifest, bundle format, audit schema, grant rule or prompt. No ADR is amended.

## 2. The cases

"Link changed" means it is pointed at a second folder. First = the place read and recorded. Rows 3 to 8 hold for the prompt and, from row 5, for `--approve`.

| # | Moment | Today | After | |
|---|---|---|---|---|
| 1 | link changed before the tool first resolves | goes where it leads now, recorded so; no fault | same | read |
| 2 | after the grant is made, before `execute` resolves | refused by the grant check, recorded, nothing written | same | read |
| 3 | prompt waits | lands in second; record names first, success; person reads the path as given | lands in first; person reads first | **run** |
| 4 | as 3, `--grant-destination` for first | as 3 | as 3 | **run** |
| 5 | after the answer, or with `--approve`, before the work folder; with or without `--grant-destination` | as 3 | as 3 | read |
| 6 | work folder made, source read again | `create_dir_all` makes the work folder anew in second; lands there; record names first; an empty folder stays in first | lands in first | read |
| 7 | files being written, up to the rename | fails; the work folder stays in first and nobody is told | succeeds in first | read |
| 8 | after the rename, before the outcome record | bundle right; the record's manifest hash is missing or another bundle's; the path shown leads elsewhere | all three right | read |
| 9 | app: before `execute` resolves | refused | same | read; tests exist |
| 10 | app: after that | as 5 to 8 | as 5 to 8 | read |
| 11 | mapped drive pointed elsewhere, at 3 to 8 and 10 | same fault | closed by the same lines (K) | read |
| 12 | link or mapping taken away, nothing in its place, at 3 to 8 and 10 | before the work folder: refused. While the source is read again: a real folder is made under the link's name and takes the bundle; record names first | lands in first | read |
| 13 | **real folder replaced by a link** before the work folder | same fault as 3 | refused, `DestinationMoved`; nothing left | read |
| 14 | real folder replaced by **another real folder** before the work folder | **not the same fault**: lands at the path that was read and recorded, in the new folder | same, **open** | read |
| 15 | real folder replaced, by link or folder, after the work folder | at 6 lands in the new one; at 7 as 7 | fails, `StagingNotRemoved` names the path; nothing lands | read |
| 16 | parent folder deleted | before the work folder: refused. While the source is read again: made anew, lands there; not the same fault | before: refused. Later: fails | read |
| 17 | real folder replaced by a link after the rename, before the outcome record | as 8 | **open** | read |
| 18 | real folder swapped for a link inside the one rename call (K: the two ends are looked up one after the other), or the work folder itself moved by its random name and a link put in its parent's place | lands elsewhere | **open** | read |

No fault today: 1, 2, 9. Closed: 3 to 8, 10 to 13, 15, 16. Open: 14, 17, 18.

## 3. The ways

| Way | Closes | Leaves | Systems; cost; what it breaks |
|---|---|---|---|
| A. Resolve again after the approval, refuse if different | 3, 4, most of 5, 13 | 6 to 8, 15, 16, and the instant after the second look | all three; small; refuses where the right place is known |
| B. Write to the resolved place, no more | 3 to 8, 10 to 12 | 13; 15 and 16 as today | all three; small; B by the `\\?\` spelling breaks names (4) |
| C. Hold the folder open | 13 to 18 on Unix with handle-relative calls | on Windows what a handle forbids differs (K) | `std` has no handle-relative create or rename: a dependency or unsafe platform code. **Put aside** |
| D. Compare the folder's identity | 13, 14 | the instant after | no stable call in `std` on Windows (K): the same stop. **Put aside** |
| **E. B, the work folder proved once and never made twice** | 3 to 8, 10 to 13, 15, 16 | 14, 17, 18 | all three; about 65 product lines in one file, plus the refusal |

**Recommended: E.** The work folder has a random name and exists in one place. Once it is shown to lie in the resolved folder, every later step fails if the path leads elsewhere, because no such folder is there. So no check before the rename is needed.

**Portability.** Owning boundary: `Staging` in `kernel/src/publish/mod.rs`. Windows, macOS, Linux: supported, one code path in `std`. The Linux and macOS jobs run the kernel tests. Deferred: mapped drive (section 9).

### 3.1 What the person meets

Proposed words; they are the human's. The three Display texts also reach the app.

| Where | Words | Untrue when |
|---|---|---|
| `DestinationMoved`, outcome `refused`, error kind `DestinationMoved` | `[P6 placeholder] refused: the folder {path} was moved, renamed, removed or replaced after the destination was read. No bundle was published. Look at that folder, then publish again.` | only the work folder in it was deleted, in the instant between its making and the check |
| `plain_reason` in `reader.rs` | `the destination's folder was moved, renamed, removed or replaced after it was read` | the same |
| end of `StagingNotRemoved`, today "is what is still on disk" | `is what may still be on disk` | never; today's words are untrue when the folder was deleted |
| its `plain_reason`, today "the operation failed and left a staging directory behind" | `the operation failed and may have left a staging directory behind` | never |
| `detail` when the work folder is gone | `it is no longer at this path; it was moved or deleted` | the system hides the folder for another reason, such as a lost network drive |

**On the disk.** Row 13: the work folder is removed. Rows 15 and 16: if the real folder was moved, the work folder moved with it; the message gives its old path. The outcome word comes from the first error, as today.

**An honest user** with a link or mapped drive that stays: nothing is refused that is accepted today, as far as reading shows. Two rare cases are accepted today and fail after: row 16 while the source is read again (also if a cleaning tool deletes the work folder then), and a folder whose name is changed in upper and lower case only while the prompt waits.

## 4. The path that is shown

| Carrier | Today | After |
|---|---|---|
| prompt, audit record, grant | resolved, each in its own form | unchanged |
| manifest, sidecar | carry no destination | unchanged |
| `PublishOutcome.bundle_path`; the `bundle` row of `publish-bundle`; the app's path after an export | the path as given | absolute, the real folder, ordinary spelling. A link gives its target, `Z:\x` gives `\\server\share\x`, a relative path becomes whole |
| paths in `DestinationExists`, `DestinationNotWritable`, `InsufficientSpace`, `Io`, `StagingNotRemoved` | the path as given | the same new spelling |

**Ordinary, not verbatim.** The bundle is not written by the `\\?\` path. K: that prefix makes a name such as `q6.` literal, which many programs then cannot open, and the look for a taken name would no longer see `q6`. Test 8.

**Length.** K: `std` adds the prefix itself to long absolute paths, so nothing gets shorter, and a relative path that was too long can become possible. Test 7.

**Left out, named:** the `bundle` row prints without `shown_text`. Through a link it can now print a hidden character of the real folder's name, which the person did not type. The prompt already prints that name today. It belongs with the prompt's rows.

## 5. The change

**`kernel/src/publish/mod.rs`**
1. `publish_prepared(req, resolved: &Path, pre, cancel, progress)`. First line: `let written = written_as(resolved);`. The look for a taken name and `Staging::create(&written)` use `written`.
2. `written_as(resolved) -> PathBuf`, private. `\\?\UNC\` becomes `\\`; `\\?\` before a drive letter and a colon is taken off. That spelling is returned only if `canonicalize` of its parent equals `resolved.parent()`. In every other case, and on Unix, `resolved` is returned.
3. `Staging` gains `destination: PathBuf`, set by `create`. `finalize(&self)` renames to it, and `bundle_path` is a copy of it. `run` and `run_inner` keep their parameters.
4. `Staging::lies_in(&self, resolved)`: `canonicalize(&self.path)`. Its parent equals `resolved.parent()`: `Ok`. Differs, or `NotFound`: `DestinationMoved` with the parent of `self.destination`. Another error: `classify_io`. Called as `staging.lies_in(resolved).and_then(|()| run(..))`, so the existing failure arm removes the work folder.
5. `Staging::create_dir`: for each component of `rel`, `std::fs::create_dir`; `AlreadyExists` goes on, any other error is `classify_io`. `create_dir_all` leaves this function.
6. `Staging::remove`: when `self.path` does not exist, a `NotFound` error with the detail of 3.1, after the trace mark. The comment in `finalize` that calls `remove` a no-op is corrected. `Drop` stays.
7. `publish_unguarded`: after `preflight`, `resolve_destination(&req.destination)`. Its error becomes `DestinationNotWritable { raw_os_error: None }` with the error's text. `grant.rs` already names `crate::publish`, so the two modules then name each other. A second resolving function would be worse.

**`kernel/src/permission/boundary.rs`:** `execute` passes `&destination`; `DestinationMoved` in `error_kind` and, as `Refused`, in `publish_outcome`; the doc line on `StagingNotRemoved`.
**`kernel/src/publish/error.rs`:** the variant, its code `publish.destination_moved`, its text, the one word of 3.1.
**`frontends/shell/src-tauri/src/publish.rs`:** one doc comment. "the kernel's own check looks at the picked path" becomes "the kernel's own check looks at the resolved path in its ordinary spelling". No code.

**Who reads `req.destination` in `kernel/src`:** `execute` and `publish_unguarded`, once each, to resolve it. Nobody else may. It cannot be made unreadable cheaply: the field is public and 29 files build the struct. Test 9 holds the rule instead. Its limit: it reads lines of text, so an alias would pass it.

## 6. The boundary's document

The five places of `kernel/PERMISSION-BOUNDARY.md`, copied; " / " marks a line break.

| | Sentence | After |
|---|---|---|
| 1 | "A **grant** authorizes this operation kind, this source, this destination, and has not expired", and "`boundary::execute` re-checks the inside-the-bundle rule against the / destination actually being published" | true as it stands |
| 2 | "because `DestinationScope` is / then checked against the resolved destination and catches exactly that case." | true as it stands |
| 3 | "The destination comes from / `resolve_destination()`, which canonicalizes the parent and rejoins the final component", and "A grant checked against what a request says about / itself would be checking the claim rather than the thing." | true as it stands; the thing checked is now the thing written |
| 4 | "so a publish aimed outside that directory / is refused. That is a real check, and it is opt-in." | true as it stands |
| 5 | "never — a log resolving inside the destination is refused, twice: at `open_for` and again in `execute` against the destination actually being published" | true as it stands |

No sentence there is rewritten. A dated note goes at the end:

> **Note, <date>: one resolved destination from the grant to the rename.** `boundary::execute` resolves the destination once and hands it to `publish::publish_prepared`, which writes there and does not read the request's path again. Directly after the work folder is made, the publish checks that it lies in the folder that was resolved, and otherwise refuses with `PublishError::DestinationMoved`. The work folder is never made a second time. Before this change the sentences above on the destination did not hold when a link in the path was changed after the boundary had resolved it: the bundle could land elsewhere while the record named the first place. What stays open: another real folder put at the same path before the work folder is made receives the bundle; a real folder swapped for a link inside the one rename call, or a work folder moved by someone else, can still carry the bundle elsewhere; and a real folder replaced by a link after the rename can leave the record without the manifest hash or with another bundle's.

**ADRs.** ADR-017 section 15: "A cancelled or failed publish removes the staging directory and / **reports the removal outcome** rather than swallowing it." Not true today in row 7, true after. Its sentence on the existence pre-check stays true. ADR-024 (Proposed): "the boundary's check shows that the destination executed is the destination picked". Not true today in row 10, true after but for rows 14 and 18. No accepted ADR needs a note.
**docs/09:** "Every action by a user, plugin, or AI agent is attributable and logged." The logged place becomes right. No word is touched.

## 7. The limitation (text A)

Untrue after: the sentence that begins "If a link in the path is changed after that", and the last one, "The app's own export does not use this prompt, but there too". New words for those two:

> The bundle goes into the folder that the audit record names, also when a link in the path is changed after that, at the command line and in the app. If a real folder in the path is replaced by another real folder of the same name before the writing begins, the bundle goes into the new one.

Every other sentence of text A stays. The item is found by its words, not by a number.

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
| 4 | `a_folder_replaced_by_a_link_while_the_approval_waits_is_refused_and_leaves_nothing`: variant, code, record `refused`, both folders empty | 13 | `lies_in` always gives `Ok` |
| 5 | `a_folder_replaced_or_deleted_while_the_source_is_read_again_gets_no_bundle`: two cases; `StagingNotRemoved`, outcome `failed` | 15, 16 | `create_dir_all` again. A second one for `remove`: silent again |
| 6 | `a_link_taken_away_while_the_approval_waits_still_publishes_where_it_led` | 12 | as 1 |
| 7 | `a_link_that_stays_publishes_and_the_outcome_names_the_real_folder`: a short link to a real folder so deep that the bundle's files pass 260 characters; on Windows no `\\?\` in `bundle_path` | honest user, length | `written_as` gives back `resolved` |
| 8 | `a_name_that_ends_in_a_full_stop_lands_as_before` (Windows) | fact 1 | as 7 |
| 9 | `the_requests_own_destination_is_read_in_two_places`: scan of `kernel/src`, comments left out, for `req.destination` | return of the fault | `run_inner` reads it once |
| 10 | `a_moved_destination_reads_as_its_plain_reason`, unit test in `reader.rs` | 13 | its arm taken out |
| 11 | `a_link_changed_while_the_source_is_read_again_never_moves_the_export`, the shell's `src/publish.rs`, through `export_with_progress`: changed at phase `VerifyingSource`; bundle in the picked folder, record names it, second empty | 10 | as 2, in the kernel |

**Not testable:** 8, no hook between the rename and the hash; it rests on `bundle_path` in test 1, which is the path the hash is read by. 11, needs a share, and changing drive letters alters the whole session. 14, 17, 18 are open.

**Existing tests.** None found that holds the fault. These stay green unchanged: `the_permission_boundary_is_the_only_caller_of_the_publish_operation_in_this_crate`, `an_existing_destination_is_refused_rather_than_replaced`, and in the shell `a_destination_whose_folder_is_replaced_during_the_pin_is_refused`, `a_grant_for_the_folder_the_path_leads_to_now_is_never_handed_to_the_boundary`, `a_taken_name_picked_with_a_trailing_dot_is_refused_before_any_grant_or_audit_record`, `the_success_paths_are_in_the_shown_form`, `exit_requested_cancels_a_running_publish_and_its_staging_directory_is_removed`. The e2e suites compare the shown path with itself or look whether it exists.

**The run still needed, the smallest:** at the command line on Windows, the reviewer's case once more (link changed while the prompt waits), and one publish with `--out` on a mapped drive, if the machine has one; none is made for it. Without it row 11 and "a mapped drive works as today" stay "read". No run in the window: test 11 covers the app's path, and the page's code does not change.

## 10. Scope and the stop

| File | Lines |
|---|---|
| `kernel/src/publish/mod.rs` | 80 |
| `kernel/src/publish/error.rs` | 18 |
| `kernel/src/permission/boundary.rs` | 12 |
| `kernel/src/permission/audit/reader.rs` | 5, test 12 |
| `kernel/PERMISSION-BOUNDARY.md` | 18 |
| `kernel/README.md`, owner's index, permission row | 3 |
| `KNOWN-LIMITATIONS.md` | 6 |
| `frontends/shell/src-tauri/src/publish.rs` | 2, test 75 |
| `kernel/tests/permission_boundary.rs` | test 290 |

Product and documents 144, tests 377. **Ceiling:** 200 and 450, 650 in all. **Stop:** past either figure, a tenth file, or a dependency.

**Open pieces near it.** The prompt's rows: `approval.rs` and `permission/error.rs`, which this piece does not touch. If it merges later, it takes in the new `bundle` spelling and strikes its own "does not claim" words on a changed link, if it took them. The save over a changed file: only the limitations list is shared; the later one merges `main` and finds its item by its words.

## 11. What would show the way wrong

1. Resolving an already resolved folder gives another spelling on some volume (K: it does not). Then an honest publish would be refused. Test 7 or the mapped-drive run shows it; the piece stops.
2. A mapped drive works by its letter and not by its share path in the same session (K: both work). The same run shows it; the piece stops.
3. Test 1 is green on today's code. Then it does not hit the fault; it is rewritten before any product line.
4. Renaming a folder that holds the work folder fails on Windows in test 5 (K: it fails only with a file open beneath). Then the case stays for Linux and macOS, and the form says so.

**Block on sight:** (1) `req.destination` read anywhere but the two places. (2) `create_dir_all` on a path in the work folder. (3) A file written before `lies_in`. (4) A bundle outside the recorded folder in any test. (5) A shown path that gains `\\?\`. (6) New words without the human's answer. (7) docs/09 or an accepted ADR edited. (8) A sentence that says the gap is wholly closed.

**Gates:** architect and reviewer, both, on the form and on the diff. Before them: the kernel and shell suites, and each change of section 9 seen red by name.

## 12. Posture

(a) docs/09: **changes nothing**. (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing**. (c) What the page may call: **changes nothing**; no command and no field is added.

- "An operation says which records it will use, and how many when that is known, beside its button." Kept: the export's summary is not touched.
- "Scrolling never changes a control that is not open." Kept: no control is touched.
- "Opening a tool never moves the map." Kept: no tool or map code is touched.

## 13. Amendments

Empty.

## Questions for the advisor

1. Are the words of 3.1 put to the human with the way, so that they are built without the placeholder mark?
2. May a publish fail when its folder is deleted while the source is read again, where today the folder is made anew without a word? I propose yes.
3. May the path shown after a publish name the real folder or the share instead of the link or the drive letter? I propose yes: it is the place the record names.

No call was refused.

---

*Filed by the custodian as the lead-data gave it, unchanged.*
