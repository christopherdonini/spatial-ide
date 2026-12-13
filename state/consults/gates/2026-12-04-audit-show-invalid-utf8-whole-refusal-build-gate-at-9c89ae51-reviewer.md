*The reviewer's build gate for the PLAN node `audit-show-invalid-utf8-whole-refusal`, attempt 1, at the branch head `9c89ae51950f13277a2422e4d1b96cd06ec3bdbc` (PR 390, a draft; node:audit-show-invalid-utf8-whole-refusal@build-gate-reviewer), its dispatch noted at 2026-12-04T23:59:56Z (the hold note), with the records read at main `718c19d2acde25cfad4777fc73e4bc776610fbb5`. Filed by the custodian from the agent's final message, received before 2026-12-05T00:13:41Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-04T23:59:47.951Z to 2026-12-05T00:11:54.409Z, 86 on claude-opus-5-5.*

---

VERDICT: PASS WITH NOTES — cut/audit-show-invalid-utf8-whole-refusal @ 9c89ae51950f13277a2422e4d1b96cd06ec3bdbc. Nothing in Correctness or Evidence is open. There is one Documentation finding, words only, to be fixed in PR 390 before the merge.

## Check 1. The commits and the diff
- `git log` on 11e48d9f..HEAD lists three commits, in the brief's order, each the parent of the next:
  - c39f6c1512f191cfbb36a689cc241a11f0b77ad4 (parent 11e48d9f): P0.
  - 1e68d3426c38e970129cdcf8397e80bd0a9d4f71 (parent c39f6c15): the change.
  - 9c89ae51950f13277a2422e4d1b96cd06ec3bdbc (parent 1e68d342): the mutation paragraphs.
- **P0** changes only `kernel/src/bin/publish-bundle.rs`: 112 lines added, none deleted, in one hunk at the end of `mod audit_show_tests`. It holds T1 to T3 and no "Mutation" text (the count is 0).
- **C3** changes only `///` lines: 14 in the binary and 9 in reader.rs. My grep for any other changed line found none (rc 1).
- **The diff against §2.** My script g-02 extracted each fenced block in the form's §2 and §4 and searched the head's files for it.
  - The ruling's line and §2 items 1, 3, 4 and 5 stand byte for byte in the head.
  - The block of item 2(b) stands byte for byte too. The text before it is unchanged, ending with the line "record's meaning) governs the read side too.", which the worker broke before the block (see check 8).
  - Item 2(a): "takes the file's own bytes and returns sentences" is present and the old words are gone.
  - Item 6: all 11 call sites change only by `.as_bytes()`. Six were `fixture()`, four `&text` and one `text`. I read each hunk.
  - T1 to T5 match after whitespace normalisation (g-02). By line (g-03), the only lines that differ are each test's mutation paragraph (rewrapped, with `<commit>` filled as 1e68d342…) and T4's rustfmt join.
- **Lines §2 does not write out:** none. Every changed line is one of these:
  - written out whole in a §2 block or a §4 block;
  - the 2(a) word swap;
  - one of the 11 call sites §2 item 6 describes.
- Only the two declared files change. Cargo.lock has no diff. No product line outside §2 items 1 to 5 changes. `main`, `audit_show`, the path lines, the `NotFound` arm, the other-error arm and the empty-log line are untouched.
- **Commit times against the runs:** C2 was committed at 23:23:54Z, and the worker's mutation runs began at 23:24:09Z. Its copies of the source files, a-03-orig-* and a-0N-*-copy-*, have the same sha256 as C2's blobs (publish-bundle.rs cb1ad868…, reader.rs d5d81a2e…).

## Check 2. P0, repeated (g-01, D:/wt/ash-p0 at c39f6c15, target ash-p0-target)
- The run went from 2026-12-05T00:00:15Z to 00:09:30Z.
- The build exited 0 after a fresh build of 9m 14s.
- The test run exited 101:
  - The library ran 11 tests: `ok. 11 passed; 0 failed; 0 ignored; 0 measured; 185 filtered out`.
  - The binary ran 8 tests: `FAILED. 6 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out`.
- T3 and the five existing binary tests are ok. T1 and T2 fail at their `expect` with the refusal, as §5 predicts (I1 does not fire). The two messages, verbatim from g-01-test.log (location given in words):
  - T2, at line 881, column 14 of kernel\src\bin\publish-bundle.rs: `a last line that is not valid UTF-8 is not a refusal of the log: "could not read the audit log at D:\\wt-data\\ash-gate\\tmp\\spatial-kernel-publish-bundle-audit-show-tests\\audit-show-invalid-utf8-last-line\\publish.jsonl (stream did not contain valid UTF-8)"`
  - T1, at line 850, column 14 (the `.expect(` line at C1): `one line that is not valid UTF-8 is not a refusal of the log: "could not read the audit log at D:\\wt-data\\ash-gate\\tmp\\spatial-kernel-publish-bundle-audit-show-tests\\audit-show-invalid-utf8-middle-line\\publish.jsonl (stream did not contain valid UTF-8)"`

## Check 3. The head run, repeated (g-13, D:/wt/ash at 9c89ae51, target ash-target)
- The run went from 00:09:39Z to 00:09:41Z. `rustc --version` beside it: `rustc 1.97.1 (8bab26f4f 2026-07-14)`.
- The build exited 0 in 0.39s, with no recompile: the worker's last build was at this same tree.
- The test run exited 0. Every test line reads ok:
  - **Library (13):** a_record_declaring_an_unrecognized_schema_is_reported_as_corrupt, the_byte_split_gives_the_lines_and_numbers_str_lines_gives (T4), a_timestamp_cut_by_a_multibyte_character_at_byte_16_is_returned_verbatim_not_sliced, a_redaction_refusal_reads_as_its_plain_reason, a_pre_rename_approval_field_is_read_as_approval_route_not_reported_as_corrupt, a_success_pair_reads_as_one_plain_sentence, an_orphan_intent_is_reported_honestly_not_dropped, a_record_whose_partner_line_is_not_valid_utf8_is_an_orphan_never_a_sound_pair (T5), blank_lines_are_ignored_without_being_reported_as_corrupt, an_unparseable_line_is_reported_as_corrupt_not_skipped_silently, each_sentence_whose_at_cuts_a_character_at_byte_16_starts_with_the_stored_value, exactly_four_output_lines_for_four_attempts_nothing_merged_nothing_lost, a_refused_pair_names_the_plain_reason_not_the_bare_variant. Each is `permission::audit::reader::tests::<name> ... ok`.
  - **Binary (8):** a_missing_log_is_reported_not_errored, an_empty_log_says_so, an_invalid_utf8_byte_in_a_middle_line_is_one_corrupt_line_among_the_sound_records (T1), an_audit_log_whose_at_cuts_a_character_at_byte_16_is_shown_not_a_panic, no_path_argument_falls_back_to_the_env_override, an_invalid_utf8_last_line_with_no_line_feed_is_one_corrupt_line (T2), an_explicit_path_argument_is_read_and_rendered, a_valid_log_reads_line_for_line_and_number_for_number_as_it_did_read_as_a_string (T3). Each is `audit_show_tests::<name> ... ok`.
- The two summary lines, verbatim:
  - `test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 185 filtered out; finished in 0.00s`
  - `test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s`

## Check 4. M1 on T1 and T2, repeated
- **Copy:** `cp` of the file to D:/wt-data/ash-gate/g-14-copy-publish-bundle.rs. Both sha256s are dbd4c0a4e0565dcb8238cc00465c1f48ebf53b73c04df2f4c403fa13c54adfa3.
- **Mutation:** g-14-m1.mjs, a node one-liner script that writes nothing unless each anchor stands exactly once.
  - It reported `"std::fs::read(&path)" count 1`, `"render_audit_log(&bytes)" count 1`, `written`, and exited 0.
  - `git diff` then showed exactly two changed lines: `match std::fs::read_to_string(&path) {` and `render_audit_log(bytes.as_bytes())`.
- **Run g-15** (00:09:56Z to 00:10:02Z):
  - The build exited 0 after recompiling spatial-kernel (4.66s).
  - The test run with `--exact` T1 and T2 exited 101: `FAILED. 0 passed; 2 failed; 0 ignored; 0 measured; 6 filtered out`.
  - Both fail at their `expect` (lines 857 and 893, column 14, which are the `.expect(` lines at the head), with the refusal "could not read the audit log at … (stream did not contain valid UTF-8)". The texts equal P0's, apart from the line numbers.
- **Restore:** `cp` back. The sha256 is dbd4c0a4… again, `git -C D:/wt/ash diff --exit-code HEAD` exits 0, and the porcelain is empty (0 lines).
- **For the next user of the target:** the last binary built in ash-target is the mutant. The restored file has a new mtime, so the next cargo build recompiles it.

## Check 5. M2 to M4, as recorded
Each head paragraph, whitespace-normalised, holds the form's §4 words, with `<commit>` as 1e68d3426c38e970129cdcf8397e80bd0a9d4f71 (g-02, g-03). The worker's scripts a-04 to a-06 make exactly §4's change. Each failure is stated as the worker's log shows it:
- **M2 (a-04):** T5 fails at its first assertion, at line 633 of the mutant. That is C2's line 637 (`assert!(`), moved up 4 lines because M2 replaces 6 lines with 2. The message shows two SUCCEEDED lines, one of them `out/lost-�`. This matches "both attempts render as SUCCEEDED".
- **M3 (a-05):** T4 fails at `"a\r\nb"`, with `left: [(0, [97, 13]), (1, [98])]` against `right: [(0, [97]), (1, [98])]`. This matches the paragraph.
- **M4 (a-06):** T3 fails at line 925 of C2, its `assert!(` on `line 5`. The output holds "line 8: CORRUPT — does not parse as JSON (expected ident at line 1 column 2)…". This matches the paragraph.
- Each was a build plus an `--exact` run of the named test, with exit codes 0 and 101, inside a hold. Each copy has C2's sha256. No record calls a `verify-mutation` run an observation.

## Check 6. §7 recounted
- I ran the form's own command (three-dot from the merge base 11e48d9f to 9c89ae51, with the form's exclusions). It reports `131 3 kernel/src/bin/publish-bundle.rs` and `121 19 kernel/src/permission/audit/reader.rs`: 274 changed lines over 2 files.
- That is within the ceiling of 330 lines and 2 files, and no new constant is added.
- Against the estimates: publish-bundle.rs is 134 (estimated about 133) and reader.rs is 140 (estimated about 136). There is no overrun, so class 8 does not arise, and §7 is unedited.

## Check 7. §6 items 2 to 4, re-run
- **Caller search** (`git grep -n "render_audit_log" -- "*.rs"` at the head), every hit:
  - publish-bundle.rs line 26: the module comment.
  - publish-bundle.rs line 197: the new code comment.
  - publish-bundle.rs line 201: the one product caller, `render_audit_log(&bytes)` in `audit_show_lines`.
  - audit/mod.rs line 38: the re-export.
  - reader.rs line 12: the module comment.
  - reader.rs line 69: the definition.
  - reader.rs lines 417, 434, 454, 470, 483, 494, 501, 522, 536, 537 and 577: the 11 old test calls.
  - reader.rs line 645: T5.
  - No Rust file under frontends/, engine/ or protocol/ calls it. The shell's src-tauri imports only the writer's items (`rfc3339_utc_now`, `ApprovalRoute`, `AUDIT_LOG_ENV`). I7 does not fire.
- **Repair search** (the form's `git grep -nE` over the two files): one hit, a comment. It is reader.rs line 627, inside T5's M2 paragraph: "with the line's bytes replaced (`String::from_utf8_lossy`) and then parsed in place of the". There is no code hit, and the same search at the base has no hit (rc 1).
- **Words check** (g-05.mjs; g-04 failed to parse because the shell collapsed a doubled backslash in its regex, so it was replaced, not run):
  - The fenced line under the ruling's item 4, trimmed of its 3 spaces, and the new arm's format literal in `render_audit_log` are each 66 bytes and byte-equal (`true`).
  - Both hold E2 80 94 (`true` / `true`), and the literal holds no backslash.
  - The script exited 0.

## Check 8. The worker's departures
- **The module comment's break before the block:** the base's "governs the read side too." now ends its line, and the form's block follows as its own lines, unchanged. Rustdoc joins the lines into one paragraph, so the rendered text and the form's words stand. §2 makes wrapping the worker's.
- **The mutation paragraphs' wrapping:** with the 40-character hash, the form's wrap overflows 100 columns. The worker's rewrap keeps every word (g-02 normalised match; g-03 shows that only these lines differ).
- **The rustfmt join in T4:** the joined line is 99 columns (reader.rs line 616), so rustfmt's default width of 100 requires the join. It changes no asserted value or fixture byte, so §4 allows it. §4 also requires it to be listed in the PR body, and it is not (finding D1).
- **`cargo fmt --check -p spatial-kernel`** in D:/wt/ash: exit 0, with no output (g-06).

## Check 9. The three CI jobs at the head
- **Product CI — Rust workspace, run 47447705399** (pull_request): headSha 9c89ae51, conclusion success. Its checkout is the merge commit 2adc5f3, "Merge 9c89ae51… into 11e48d9f". Jobs, each success:
  - 145441271761, windows-latest (g-07);
  - 145441271642, ubuntu-24.04 (g-08);
  - 145441271384, macos-latest (g-09).
- **Run 47446929396** (push): headSha 9c89ae51, conclusion success, and its log names 9c89ae51. Jobs, each success:
  - 145438656070, windows-latest (g-10);
  - 145438656468, ubuntu-24.04 (g-11);
  - 145438656329, macos-latest (g-12).
- **Each of the six logs** shows each of T1 to T5 once by its full name with `... ok`. None has a FAILED or panicked line (count 0), and each reports `rustc 1.100.0 (0ef1bc386 2026-11-09)`. No owner text is copied here.

## Check 10. The posture (ADV-2026-12-04-41 item 8; ADV-2026-11-29-06 item 2), on the whole diff
Posture (a): changes nothing. docs/09 (read whole) covers local-first operation, scoped grants, the threats it designs for, the loopback socket, predicate admission and telemetry. Its logging sentence is that every action is attributable and logged. The diff changes no record, no write, no redaction, no grant and no path resolution. It changes only how the read-only `--audit-show` reader displays a line that is not valid UTF-8, and it prints none of that line's bytes.

Posture (b): changes nothing. No data-plane, protocol or shell file is touched. `render_audit_log` has no caller outside the kernel's `publish-bundle` binary, so nothing in ADR-019's tickets or ADR-020's origin admission is reached.

Posture (c): changes nothing. No file under `frontends/` is touched, `frontends/shell/src-tauri/capabilities/default.json` included. The diff adds no Tauri command, and the shell does not call the reader.

## Findings

**Correctness:** none. I read `split_lines` against `str::lines` for the empty log, a final `\n`, a bare `\r` and `\r\r\n`; T4 covers each. The UTF-8 check comes before `trim`, the parse and any `pending` or `order` state, and the `NotFound` arm and the other-error arm are unchanged.

**Evidence:** none. P0, the head run and M1 repeat as predicted. M2 to M4 are as recorded, at C2's tree. All six CI jobs show T1 to T5 ok.

**Architecture:** none.

**Documentation:**
- **D1 (must be fixed before the merge request; words only; not the human's wording).**
  - The defect: the form's §4 says "The worker may change only what the compiler or rustfmt requires of the text below, listing each change in the PR body." PR 390's body lists no such change. At least one was made: T4's `let lines: Vec<(usize, &[u8])> =` / `text.lines().map(str::as_bytes).enumerate().collect();` became one line under rustfmt. The worker's report also gives two layout departures, which §2 allows but which belong beside it: the line break after "governs the read side too." and the rewrapped mutation paragraphs.
  - The fix, in the PR body, which is not a file at the head. Old (it stands once in the body): `**Cut from main at 11e48d9f.**`
  - New:
    ```
    **Layout changes to the form's text (§4):**
    - rustfmt joined T4's `let lines: Vec<(usize, &[u8])> =` and `text.lines().map(str::as_bytes).enumerate().collect();` into one line of 99 columns; no asserted value or fixture byte changed.
    - The mutation paragraphs of T1 to T5 are rewrapped so that the full commit id fits in 100 columns; their words are the form's.
    - In reader.rs's module comment, "governs the read side too." ends its line and §2 item 2(b)'s block follows on its own lines, unchanged.

    **Cut from main at 11e48d9f.**
    ```
  - Clause check: the first bullet is g-03 together with the length of reader.rs line 616 (99) and `cargo fmt --check` exit 0; the second is g-02's normalised match with g-03's differing lines; the third is g-02, which found item 2(b)'s block exact.

**Notes (no action needed):**
- The worker did not run §6 item 4 as a script, only a hex check. My g-05 is that script, and it passes.
- §6 item 5 (verify-cites, quotes, test-claims, mutation and plan) and CI's `node --test` suite were not in my checks. I neither read nor judged them.
- The local rustc is 1.97.1 and CI's is 1.100.0. T4 passes on both.

## Files read and commands run (exit codes)
**Read:**
- the form, whole;
- the ADV-2026-12-04-41 file, whole;
- the ADV-2026-11-29-06 file, whole;
- the worker's report, whole;
- the worker's logs a-03 to a-06 (start, end, build, test) and scripts a-03-m1.mjs to a-06-m4.mjs (sha256s match the report);
- docs/09, whole;
- ADR-019's first 30 lines and ADR-020's first 25, with a grep of both for "audit" (no hit);
- the head's `audit_show_lines`, the binary's module comment and `main`'s audit-show branch;
- PR 390's title and body (draft, head 9c89ae51).

**Commands:**
- **Git, read only:** `rev-parse` and `status --porcelain` of the three checkouts (0); `log` 11e48d9f..HEAD (0); `diff --stat` and `--numstat` (0); `show --numstat` of each commit (0); the whole `diff` (0); `show` of C2's and C1's blobs with sed (0); `grep` callers (0); `grep` repair at the head (0) and at the base (1, no hit); the `grep` in frontends, engine and protocol (0); `diff --name-only` (0); `ls-files` capabilities (0); `merge-base` (0); the form's numstat command (0); the Cargo.lock diff (0, empty); `log --format=%cI` (0); `diff --exit-code HEAD` after the restore (0).
- **gh:** `gh pr view 390` (0); six `gh run view --log --job`, into g-07 to g-12 (0 each); two `gh run view --json` (0).
- **Node (each with TMP and TEMP set):** g-02-compare.mjs (0), g-03-lines.mjs (0), g-04-words.mjs (1, a regex syntax error from the shell's backslash collapse; replaced, not used), g-05-words.mjs (0), g-14-m1.mjs (0).
- **cargo fmt:** `cargo fmt --check -p spatial-kernel` (0).
- **Heavy runs, each inside a hold:** g-01 P0 (build 0, test 101; hold call 0), g-13 head (build 0, test 0; 0), g-15 M1 (build 0, test 101; 0).
- **Other:** `cp` twice and `sha256sum` (0); `tasklist | grep cargo|rustc` after the runs (1: no cargo or rustc process left); `df -m` (0).

**Hold lines:** the same two lines in g-01, g-13 and g-15, masked. No wait was reported, and no exit code from 96 to 99 occurred.
- `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)`
- `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)`

**df (MB available, C: / D:):**

| Hold | Before | After |
|---|---|---|
| g-01 | 49837 / 58675 | 49841 / 56349 |
| g-13 | 49841 / 56349 | 49841 / 56349 |
| g-15 | 49841 / 56349 | 49847 / 56349 |

Both floors were met every time. Nothing was written to C:.

All my scripts and logs are in D:/wt-data/ash-gate (g-01 to g-15, plus tmp).

REPORT PATH: state/consults/gates/2026-12-04-audit-show-invalid-utf8-whole-refusal-build-gate-at-9c89ae51-reviewer.md

No call was refused.
