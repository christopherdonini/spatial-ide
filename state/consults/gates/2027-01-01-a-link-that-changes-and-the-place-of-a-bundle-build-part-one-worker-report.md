PART ONE DONE, head de3914a9a6c977096f791c0a4f2ad72799ae2bf9 (the base; nothing committed)
REPORT PATH: state/consults/gates/2027-01-01-a-link-that-changes-and-the-place-of-a-bundle-build-part-one-worker-report.md

**Read again at the base.** Every place of the form's sections 5, 6, 7 and of Amendment 1 is there; none changes the work. In kernel/src/publish/mod.rs, req.destination is read at lines 717, 719, 722, 1062 and 1065, and create_dir_all stands at line 1620. The resolve call is at line 330 of boundary.rs. Item 135 carries the false-success sentences from pull request 562. The shown.rs list still has the `bundle` row. The five quoted boundary sentences stand, and Amendment 1's old text stands whole on line 129. No text the form gives word for word tells the third run.

**Tests** are in the working tree, uncommitted. By reading, all compile on the unchanged code (new refusals are named by code and error_kind strings, not by the new variant). No compiler has seen them.

In kernel/tests/permission_boundary.rs, with the unchanged reading:
1. `a_link_changed_while_the_approval_waits_never_moves_the_bundle`: RED. Staging::create (mod.rs line 722) follows the given path after the approval, so first is empty and second holds `out`. The exact-grant case stops it; the folder-grant case is not reached.
2. `a_link_changed_while_the_source_is_read_again_never_moves_the_bundle`: RED on the two folders. The work folder is already in first; create_dir_all then makes it anew in second, and the bundle ends there.
3. `a_link_changed_while_files_are_written_leaves_the_bundle_in_its_place`: RED at "the publish"; the next write finds no folder behind the link.
4. `a_folder_replaced_by_a_link_while_the_approval_waits_is_refused_and_leaves_nothing`: RED, success where an error is expected.
5. `a_folder_replaced_or_deleted_while_the_source_is_read_again_gets_no_bundle`: RED, a bundle landed (replaced case; the work folder is made anew).
6. `a_link_taken_away_while_the_approval_waits_still_publishes_where_it_led`: RED, DestinationNotWritable, the parent is gone.
7. `a_link_that_stays_publishes_and_the_outcome_names_the_real_folder`: RED, bundle_path names the link, not the real folder (line 1065).
8. `a_name_that_ends_in_a_full_stop_lands_as_before` (Windows): green.
9. `the_requests_own_destination_is_read_in_two_places`: RED, six reads where two are expected.
12. `a_link_changed_while_the_viewer_is_written_never_leaves_a_bundle_without_its_data`: RED in both cases at one assert; the bundles in second and in other lack the data files and the style.
15. `an_unguarded_publish_into_a_missing_folder_is_not_writable`: green.

Elsewhere:
- 10. `a_moved_destination_reads_as_its_plain_reason`, kernel/src/permission/audit/reader.rs: RED, no arm for DestinationMoved.
- 11. `a_link_changed_while_the_source_is_read_again_never_moves_the_export`, frontends/shell/src-tauri/src/publish.rs: RED, the second folder is not empty (as 2). Not compiled or run here.
- 13. `a_bare_name_publishes_into_the_folder_the_tool_runs_in`, kernel/tests/publish_cli.rs: RED, refused at mod.rs lines 1591 to 1598 (empty parent).
- 14. `the_bundle_row_shows_no_hidden_character_of_the_real_folder`, same file: RED only at the row's ending, which shows the typed link path. Its "no U+200E" assert is green today.

**First hold of part two, written, not run.** 60 minutes:
`bash D:/wt-data/link-0101/build/tmp/hold.sh 60 "the new tests on the unchanged code" D:/wt-data/link-0101/build/tmp/work-base.sh D:/wt-data/link-0101/build/logs/hold-1.log`
Steps: HEAD and the four changed files; `cargo check --profile test` on the lib and the two test files (the smallest that shows whether the tests compile); floor; compiler line if the database was compiled; `--no-run` build; floor; then 11 boundary tests, 2 command-line tests and the reader test by exact name. Logs go to D:/wt-data/link-0101/build/logs: hold-1, base-check, base-build, base-boundary, base-cli, base-reader, and cxx.txt if written. It changes and commits nothing.

**Figures.** Added test lines: permission_boundary.rs 359 (section 10 says 325), publish.rs 41 (75), publish_cli.rs 47 (50), reader.rs 14 (12); 461 in all, ceiling 480, so 19 remain. Product and documents 0. Four files. `cargo fmt --all` was run once to format; `--check` then exits 0 for the workspace and for the shell's manifest. Floor above at the start and at 18:17:51Z. Nothing of mine is running.

**Before part two.**
1. Item 135's source comment on main tells the third run in other words than the ruled ones. I read section 7's "and their words in the source comment" as taking all three runs out, so nothing is left to reword. If they are to stay, the third gets the ruled words. Which?
2. Test 11's reading on the unchanged code is by reading only. To see it, GitHub would have to run the tests commit before the change is pushed. Is reading enough?
Also: CI has no clippy step, so at the head I would run `cargo clippy --locked -p spatial-kernel --all-targets`, as the last piece did.

One oversized output of mine was saved by the harness under the profile; I did not open it and read the document in parts instead.

**Refusals.** No call was refused by a hook or a check. One Write to a file in my own tmp folder returned the tool's error "File has not been read yet. Read it first before writing to it."; I read the file and wrote it.

---

*Filed by the custodian as the worker gave it, unchanged.*
