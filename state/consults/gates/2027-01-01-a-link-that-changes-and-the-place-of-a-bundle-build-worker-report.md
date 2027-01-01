BUILT 2f83d553edf750e0e1664079e9b3bc74ddb6a8f7; 12 files, 603 lines added and 35 removed against main b3abb2063cb7c2e7201fff3d9c847973191ae99b; product and documents 141 of 250, tests 462 of 480.

REPORT PATH: state/consults/gates/2027-01-01-a-link-that-changes-and-the-place-of-a-bundle-build-worker-report.md

Checkout D:/wt/link-build-0101, base de3914a9a6c977096f791c0a4f2ad72799ae2bf9. Commits: c3eb664cf (tests, before the change), 3f9c9f85e (change), 5fbe891a0 (documents), 66e48683e (two comment lines), 2f83d553e (main taken in, no conflict; by script each one-sided file has its side's bytes). I published nothing. GitHub's checks are left out; you read them.

READ AGAIN AT THE BASE. Between the form's bc235d512 and the base, the files of sections 5 to 7 that changed are shown.rs, KNOWN-LIMITATIONS.md and kernel/README.md (the prompt's piece and the false-success sentences). publish/, boundary.rs, publish-bundle.rs, PERMISSION-BOUNDARY.md and the shell's publish.rs did not. No difference changed the work.

ALREADY THERE AND USED: `resolve_destination`, `preflight`, `classify_io`, the failure arm that removes the work folder and raises `StagingNotRemoved`, `shown_text`, `std` canonicalize, create_dir and rename; in the tests, the `mklink /J` helper as in project_reopen.rs.

BUILT (added/removed; section 10's figure)
- kernel/src/publish/mod.rs 102/21; 115. `written_as`, `Staging::lies_in` before anything is written, `destination` on `Staging`, `create_dir` per component, `remove` reports a missing work folder, `publish_unguarded` resolves.
- kernel/src/publish/error.rs 14/1; 18. `DestinationMoved`, code `publish.destination_moved`.
- kernel/src/permission/boundary.rs 6/3; 18. Passes the resolved path; error kind, `refused`, two doc lines.
- kernel/src/permission/audit/reader.rs 19/1; 5 and test 12 (got 5 and 14).
- kernel/src/bin/publish-bundle.rs 4/1; 8. The `bundle` row through `shown_text`.
- kernel/src/shown.rs 2/2; 3.
- kernel/PERMISSION-BOUNDARY.md 3/1; 18.
- kernel/README.md 2/2; 3.
- KNOWN-LIMITATIONS.md 2/2; 6.
- frontends/shell/src-tauri/src/publish.rs 42/1; 2 and test 75.
- kernel/tests/permission_boundary.rs 360/0; test 325.
- kernel/tests/publish_cli.rs 47/0; test 50.

TESTS. Base: hold 1, on de3914a9a with the tests uncommitted; all compiled. Head: hold 4, 2f83d553e, all ok but 11 (not mine). Change: hold 3, on 5fbe891a0 (before main; not repeated), each alone and taken back. Lines are in permission_boundary.rs unless named.

1 a_link_changed_while_the_approval_waits_never_moves_the_bundle. Base red, line 1544, folders "|out" for "out|". `execute` passes `&req.destination`: red, line 1544, "|" for "out|".
2 a_link_changed_while_the_source_is_read_again_never_moves_the_bundle. Base red, line 1564, work folder left in first, bundle in second. `Staging::create(&req.destination)`: red, line 1563, expect, StagingNotRemoved.
3 a_link_changed_while_files_are_written_leaves_the_bundle_in_its_place. Base red, line 1563, Io "creating a bundle file". Rename to `&req.destination`: red, line 1564, "|out".
4 a_folder_replaced_by_a_link_while_the_approval_waits_is_refused_and_leaves_nothing. Base red, line 1594, expect_err got an outcome. `lies_in` always Ok: red, same line.
5 a_folder_replaced_or_deleted_while_the_source_is_read_again_gets_no_bundle. Base red, line 1626, a bundle landed. `create_dir_all` again: red, line 1626. Silent `remove`: red, line 1629, "failed Io" for "failed StagingNotRemoved".
6 a_link_taken_away_while_the_approval_waits_still_publishes_where_it_led. Base red, line 1643, DestinationNotWritable. As 1: red, line 1643.
7 a_link_that_stays_publishes_and_the_outcome_names_the_real_folder. Base red, line 1661, the shown path is the link's. `written_as` gives back `resolved`: red, line 1662, long prefix.
8 a_name_that_ends_in_a_full_stop_lands_as_before. Base ok. Same change: red, line 1679, "q6." for "q6".
9 the_requests_own_destination_is_read_in_two_places. Base red, line 1704, six places for two. `run_inner` reads it once: red, line 1704. `publish_unguarded` reads it twice: red, same.
10 a_moved_destination_reads_as_its_plain_reason (reader.rs). Base red, line 732, kind not recognised. Arm out: red, line 733. Old StagingNotRemoved words: red, line 740.
11 a_link_changed_while_the_source_is_read_again_never_moves_the_export (shell). Not run or mutated by me.
12 a_link_changed_while_the_viewer_is_written_never_leaves_a_bundle_without_its_data. Base red, line 1731, both cases lack data/part-00000.arrows and style.json. As 2: red, line 1732, first case's expect. `create_dir_all`: red, line 1731, second case lacks both.
13 a_bare_name_publishes_into_the_folder_the_tool_runs_in (publish_cli.rs). Base red, line 200, exit 1. As 2: red, line 200.
14 the_bundle_row_shows_no_hidden_character_of_the_real_folder (publish_cli.rs). Base red, line 1139, the row does not end in the real folder. Row without `shown_text`: red, line 1137, U+200E there.
15 an_unguarded_publish_into_a_missing_folder_is_not_writable. Base ok. Error becomes `Io`: red, line 1750, panic.

THE PROGRAM'S WORDS. From hold 2's log (c3eb664cf, change uncommitted); ROOT stands for the test's folder, a shortening of mine.
- `refused: the folder ROOT\folder was moved, renamed, removed or replaced after the destination was read. No bundle was published. Look at that folder, then publish again.`
- `publish failed (io failure while creating a bundle directory (os error Some(3)): The system cannot find the path specified. (os error 3)) and the staging directory `ROOT\folder\.out.staging-e559ce266a213522` could not then be removed (it is no longer at this path; it was moved or deleted). Both are reported: the first is what went wrong, the second is what may still be on disk`
From hold 3's log, the expected side of test 10, which passes at head: `the destination's folder was moved, renamed, removed or replaced after it was read` and `the operation failed and may have left a staging directory behind`.

STEP 7, hold 4, the debug program of 2f83d553e, linked in that hold, folders of my own.
- Link changed while the prompt waited (no work folder yet), then "out" typed: exit 0; `bundle` row names first\out; second empty; 5 listed files, none missing; record destination first/out, success, hash that bundle's.
- Link changed while the viewer's files were written (62 files of 1 MiB, `--approve`; work folder in first, 1 viewer file written at the change): exit 0; bundle in first; second empty; 67 listed files, none missing; record as above.
The mapped drive was not run.

SECTION 3.1. Looked up by script at head; no placeholder mark.
- `DestinationMoved` text, outcome refused, kind: built; test 4. The case "untrue when only the work folder was deleted" was not run.
- Its plain reason: built; test 10.
- "what may still be on disk": built, old words gone; test 5.
- "may have left a staging directory behind": built; test 10.
- "it is no longer at this path; it was moved or deleted": built; seen in test 5's message. A system hiding the folder was not tried.
- On the disk: row 13 leaves nothing (test 4); rows 15 and 16 name the old path (test 5).
- Honest user: a bare name now publishes (13). The `\\?\`-given name and a change of upper and lower case only were not tried.

SECTION 6. The five sentences are unchanged: the document's diff holds only the Amendment 1 pair and the dated note. The note is word for word with 2027-01-01 and is the last line. No ADR or docs/09 edit. Whether the sentences are now true is for the gates.

SECTION 7. The five new sentences stand word for word at the end of item 135; the two old ones and the false-success sentences are out. The source comment loses the words of the runs, the sentence on `Staging::create` and `finalize` and the false success's code reasons, and names the copied folder of row 15, and rows 17 and 18. Of the form's reviewer's three runs, no longer told there, the third run was stopped by the test's time limit before its last step, with the same files missing; it was not refused. Final words are the advisor's.

SECTION 11
1 another spelling on re-resolving: not seen on the local volume (test 7). 2 mapped drive: open. 3 test 1 green on old code: no, red. 4 the rename in test 5 fails on Windows: it did not. 5 test 12 green on old code: no, red. 6 long spelling for an ordinary folder: not seen (tests 7, 8, both runs).
Block on sight: (1) two reads only, one in boundary.rs, one in publish/mod.rs. (2) no `create_dir_all` in publish/mod.rs. (3) `lies_in` precedes `run`. (4) none seen. (5) none seen. (6) see the first departure. (7) no. (8) no added line says wholly or closed. (9) none seen. (10) no. (11) item 135 says the drive was not tried.

CHECKS at 2f83d553e
- `cargo fmt --all -- --check`, workspace and shell manifest: exit 0.
- verify-cites on KNOWN-LIMITATIONS.md and PERMISSION-BOUNDARY.md: PASS.
- `cargo test --locked -p spatial-kernel`, once: exit 0; 84 results, 711 passed, 0 failed, 60 ignored. lib 225 and 1 ignored; permission_boundary 30 and 1; publish_cli 20; publish 37 and 2; publish-bundle 8.
- `cargo clippy --locked -p spatial-kernel --all-targets`, once: exit 0; 13 findings with a place, no error, none in an added or changed line. Three are in the piece's files, elsewhere: boundary.rs line 540, publish/mod.rs line 939, publish-bundle.rs line 152.

HOLDS, 2027-01-01, begin to end: 1 18:31:52Z to 18:33:20Z; 2 18:51:34Z to 18:53:44Z; 3 19:16:44Z to 19:22:03Z; 4 20:59:51Z to 21:22:39Z. The floor held at every reading. No log shows the bundled database compiled.

POSTURE. docs/09: changes no word; a grant and a record now stand for the folder written, a refusal is added, no check is taken away, and a bare name and a link taken away at the prompt now publish. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.

WHERE I LEFT THE FORM OR A PAGE
- One string the form does not give: "looking where the staging directory lies", the context of `lies_in`'s other-error arm. A person would read it in that Io error. Please have a gate judge it against block-on-sight 6.
- The `manifest_hash` doc tells row 17 in words, without the number.
- permission_boundary.rs is 35 lines over its row; the totals hold. README changed 2 lines, not 3. In part one I shortened the tests' block to keep the ceiling, and reported it then.

NOT SHOWN, AND LEFT FOR THE GATE
- Mapped drive, share, Linux, macOS, the app, the shell's suite: not run by me.
- No test of `lies_in`'s other-error arm, of `written_as` where the two parents differ, or of the resolver error without a path.
- Rows 14, 17, 18 and the copied folder of row 15 stay open.
- Item 135's comment still says two cases were only read; that is now untrue. Left on your word for the gate.
- The ungated message carries the resolver's own "refused:" inside `DestinationNotWritable`. Left on your word.
- Test 9's recorded line names only the `run_inner` change. Test 11's recorded line is unseen.

Nothing of mine is running; the status is empty.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
