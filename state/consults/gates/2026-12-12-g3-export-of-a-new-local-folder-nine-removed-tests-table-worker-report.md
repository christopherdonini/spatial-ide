# G3 (cut/g3-export-of-a-new-local-folder): the table of the nine removed tests at e42549bd (ADV-2026-12-12-01 item 2)

*Filed by the custodian. The report of the worker (Sonnet), a read-only draft of the table ADV-2026-12-12-01 item 2 asks for; the custodian dispatched it while the two reads ran, before item 5's order put it, and it changed nothing; by the facts script its first call was at 2026-12-12T00:38:16.076Z and its last at 2026-12-12T00:41:26.203Z, on claude-sonnet-5-5 alone, its calls Bash 38, Read 2, SubagentHandback 1; the 19 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T00:42:31Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14109 bytes, sha256 47e67a4a962228035d83e3104e276035e9feb771642a1bb9fa0fe8ee026f2b80). Nothing is changed. The custodian's check at filing, by git at e42549bd: each of the six tests the table names as pinning now is defined once in `frontends/shell/src-tauri/src/publish.rs`; none of the nine removed names is in any test file; the findings file is the one the brief named (3555 bytes, sha256 351f19f840086ce3d26239f3c71ad9da307f7b9495e050140c29fd699e2cfc09). The two claims beyond ADV-2026-12-10-34's 15 (the custodian's trace, not the worker's): `the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter` stood at 3eca3854, the head ADV-2026-12-10-34 read, and a386b6e3 (round 11, ADV-2026-12-11-10) removed it; its two claims are those of the filter-sentence form.*

---

G3 NINE-TESTS TABLE AT e42549bd: tests 9; pinned now by a named test: 5; removed with their behaviour by G3's form: 4; still existing and unpinned: 0; ADR-024 audited-export test: an_export_records_the_picker_route; claims 17, entered with the merge: 0

Commits: N = e42549bd056d4179c0435b47256a460435ec203f, H = 3b53a1b518a77c335199c3743eee6821e6529a46, MAIN = 6ae28e782e09bcb0b73f4a0a3f9ef7b7458c0d6a.
Checks first: findings-17.txt is 3555 bytes with the expected sha256. HEAD of D:/wt/g3 is N and its porcelain is empty (0 lines). H is an ancestor of N (exit 0).
Every test was last seen in publish.rs under frontends/shell/src-tauri/src, called "publish.rs" below. Each also stands at MAIN, where its last touching commit is on main; the merge dropped it. Where I say "G3 before X", I mean the file at X's parent on G3's branch.

TABLE (what each pinned is a paraphrase; quotes are verbatim, byte-copied by script or sed from the pre-removal file or from N)

1. a_license_refusal_reaches_prepare_with_progress_before_any_pin_is_taken
   - Last stood: publish.rs at a68e08ed's parent, on G3's branch. MAIN holds the old prepare-based body (last touched there by f8e2d43a). Removed by a68e08ed, a rename; 71b7c7e3 had already converted the body to export_with_progress.
   - Pinned (paraphrase): a licence that forbids redistribution refuses before any pin is taken, with no grant and no audit log.
   - Verbatim: `assert!(message.contains("forbid"), "{message}");` and `ds.content_pin().is_none(),`
   - At N: a_license_refusal_reaches_export_with_progress_before_any_pin_is_taken, publish.rs line 3126 of N. A diff of the two bodies shows the function name line only. Whole.
2. a_pending_attempt_121s_old_is_still_taken_within_the_ttl
   - Last stood: publish.rs, G3 before 71b7c7e3 (identical to MAIN, 0 diff lines). First added in ca5069bf.
   - Removed by: 71b7c7e3.
   - Pinned (paraphrase): a pending attempt 121 s old is still returned, because the TTL is 600 s.
   - Verbatim: `store.take("within-id").is_some(),`
   - At N: G3 removes the behaviour. PendingAttempts and PENDING_ATTEMPT_TTL are absent at N (grep of src and src-tauri finds none).
   - Form: line 155 of the form at N, under H-f in section 2: "- `PENDING_ATTEMPT_TTL`;". Line 262 in section 4, Removed tests: "- the `publish.rs` tests of `PendingAttempts`, the TTL and `execute(typed_phrase)`." Amendment 1, item 30, New (line 878): "- the `publish.rs` tests whose property goes with the piece: `PendingAttempts`'s single use and prune, `PENDING_ATTEMPT_TTL`, a phrase that does not match, and `ExecuteOutcome::UnknownAttempt`, each named in the PR body."
   - Replaced by the 60 s grant: line 343 of the form says it "replaces `PENDING_ATTEMPT_TTL` (600 s) as the stated lifetime of item 7"; line 395 says "the 600 s pending attempt goes, and a 60 s grant minted at the act takes its place."
   - Whole, by removal. The nearby 60 s grant is pinned by the_grant_lifetime_is_the_declared_constant (assert_eq!(last["grant_lifetime_s"], 60, "{last}");). That is a different property.
3. a_pending_attempt_past_its_ttl_is_treated_as_unknown
   - Last stood: publish.rs, G3 before 71b7c7e3 (identical to MAIN). First added in 3bd479bc.
   - Removed by: 71b7c7e3.
   - Pinned (paraphrase): a pending attempt older than the TTL is not returned.
   - Verbatim: `store.take("expired-id").is_none(),`
   - At N: G3 removes the behaviour. Same places in the form as row 2, plus S-14 at line 433: "The unknown-attempt text goes with `nextStateFromDialogSettled`. Nothing is remembered between calls, so an unknown attempt cannot occur."
   - Whole, by removal.
4. a_second_execute_under_a_running_attempt_id_is_unknown_and_leaves_the_running_token_registered
   - Last stood: publish.rs, G3 before 71b7c7e3 (identical to MAIN). First added in 40aa795c.
   - Removed by: 71b7c7e3.
   - Pinned (paraphrase): while one call holds a key, a second call on that key is refused and runs no body. The first call's cancel token stays registered and reachable.
   - Verbatim: `assert!(second.is_none(), "the second call must be refused");` and `"the key must still reach the FIRST call's token, not a replacement"`
   - At N: a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token, publish.rs line 3523 of N.
   - Verbatim in it: `matches!(second, Ok(ExportOutcome::ExportRunning)),` and `assert_eq!(registered, 1, "the running token must still be registered");` and `"the key must still reach the FIRST call's token, not a replacement"` and `assert_eq!(running.len(), 0, "the first call removes its own key");`
   - Whole. The outcome is now ExportRunning instead of "unknown". The form says it "becomes R11" (line 878 and line 1095).
5. a_second_execute_on_the_same_attempt_id_is_unknown_not_a_stale_approval
   - Last stood: publish.rs, G3 before 71b7c7e3 (identical to MAIN). First added in 3bd479bc.
   - Removed by: 71b7c7e3.
   - Pinned (paraphrase): after one successful execute, the same attempt id with the same correct phrase is UnknownAttempt, because the attempt is single-use.
   - Verbatim: `matches!(second, ExecuteOutcome::UnknownAttempt),`
   - At N: G3 removes the behaviour. ExecuteOutcome::UnknownAttempt and PendingAttempts are gone.
   - Form: line 153, "`PendingAttempt` and `PendingAttempts` (`insert`, `take`, prune);" and line 160, "`ExecuteOutcome::UnknownAttempt`." Item 30 names "`PendingAttempts`'s single use and prune".
   - Whole, by removal. Nothing pins "a second export is refused because the first consumed its grant". a_grant_added_while_a_publish_runs_survives_that_publishs_consumption is adjacent, not the same.
6. a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt
   - Last stood: publish.rs, G3 before 71b7c7e3 (identical to MAIN). First added in 3bd479bc.
   - Removed by: 71b7c7e3.
   - Pinned (paraphrase): a successful publish writes its own audit pair to a log opened fresh per attempt, with route "shell-dialog".
   - Verbatim: `assert_eq!(v["approval_route"], "shell-dialog", "{v}");` and `raw_a.lines().count(),` `2,`
   - At N: an_export_records_the_picker_route, publish.rs line 2239 of N.
   - Verbatim in it: `assert_eq!(raw_a.lines().count(), 2, "export a's own pair: {raw_a}");` and `assert_eq!(raw_b.lines().count(), 2, "export b's own pair: {raw_b}");` and `"export b leaked into export a's log"` and `assert_eq!(v["approval_route"], "shell-picker", "{v}");`
   - Whole. The route value changes to shell-picker; the form's item 5, line 392, says "The audit record gains one `approval_route` value, `"shell-picker"`". The form says the test "becomes R5".
7. the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter
   - Last stood: publish.rs, G3 before a386b6e3, which removed it. MAIN differs by 8 diff lines, all in the filter_scope_of call shape. Added in c0acf683.
   - Pinned (paraphrase): under Whole dataset the summary has no filter sentence, with or without a filter. The no-filter half still holds.
   - Verbatim: `"under Whole dataset the sentence is not carried even with a filter active"`
   - At N: G3 removes that behaviour and replaces it. The test the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active, line 2341 of N, asserts `Some(WHOLE_FILE_FILTER_SENTENCE),` under a filter and `None,` ("no active filter must mean no sentence") without one.
   - Form, Amendment 11 item 2 (a class 9 scope addition), line 1453: "the test that line 1314 names first is replaced by `the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active`". Line 1456 says line 1314 "is superseded for its first test name".
   - Part: the no-filter half is carried by the new test. The "no sentence with a filter" half is deliberately removed.
8. a_row_predicate_refuses_through_prepare_with_the_p0_message_and_stashes_nothing
   - Last stood: publish.rs, G3 before a68e08ed. MAIN holds the prepare-based body. Removed by a68e08ed, a rename.
   - Pinned (paraphrase): a row predicate refuses with the ADR-017 P0 message. No grant is minted and no audit log is opened.
   - Verbatim: `assert!(message.contains("ADR-017"), "{message}");` and `assert!(!log.exists(), "a refused export opens no audit log");`
   - At N: a_row_predicate_refuses_through_the_export_with_the_p0_message_and_stashes_nothing, line 2292 of N. A diff of the two bodies shows the name line only. Whole.
9. an_unpinned_dataset_still_refuses_through_the_pin_free_path_but_prepare_now_pins_it
   - Last stood: publish.rs, G3 before a68e08ed. MAIN holds the prepare-based body. Removed by a68e08ed, a rename.
   - Pinned (paraphrase): the pin-free preflight refuses an unpinned source. The shipped export path pins it, then exports.
   - Verbatim: `refused.refusal_detail().contains("pin"),` and `"the export must pin an unpinned dataset itself, got {outcome:?}"`
   - At N: an_unpinned_dataset_still_refuses_through_the_pin_free_path_but_the_export_now_pins_it, line 2750 of N. A diff of the two bodies shows the name line only. Whole.

Rows 1, 8 and 9 are covered by the form's statement at line 878: every other publish.rs test that calls prepare or execute "is re-pointed to the shared inner function and keeps its assertion". Rows 4 and 6 are named there directly ("becomes R11", "becomes R5").

THE 17 CLAIMS (claiming file, line; commit by blame at N; "H-anc" is whether that commit is an ancestor of H)
All 17 have H-anc = 0 (yes), so none entered only with the merge. The commit ids are the full hashes in the file t-09-claims-out.txt in the data folder.
1. ADR-024 line 99, audited test: 4091022d3c4e
2. MULTIPOLYGON-MP1 line 329, license: 1bf49b251965
3. PUBLISH-APPROVAL-TTL line 9, 121s: f20526812300
4. PUBLISH-APPROVAL-TTL line 107, past ttl: f20526812300
5. PUBLISH-APPROVAL-TTL line 218, past ttl: bf2d2d508d08
6. PUBLISH-ATTEMPT-LIFECYCLE line 203, running token: ff5783296af7
7. PUBLISH-ATTEMPT-LIFECYCLE line 219, same attempt id: ff5783296af7
8. PUBLISH-ATTEMPT-LIFECYCLE line 220, audited: ff5783296af7
9. PUBLISH-FILTER-SENTENCE line 187, whole dataset: 2869813b10df
10. PUBLISH-FILTER-SENTENCE line 198, whole dataset: b005d5556e4d
11. PUBLISH-REFUSAL-CODE line 97, same attempt id: 4a2bb003ec9d
12. PUBLISH-REFUSAL-CODE line 98, audited: 4a2bb003ec9d
13. PUBLISH-REFUSAL-CODE line 99, row predicate: 4a2bb003ec9d
14. PUBLISH-REFUSAL-CODE line 102, unpinned: 4a2bb003ec9d
15. PUBLISH-REFUSAL-CODE line 105, license: 4a2bb003ec9d
16. BUNDLE-REDACTION-SCAN line 222, audited: ed2024c24015
17. MODULE-DOCS-STALE-STATEMENTS line 271, audited: 4fd7aa64f092
I did not trace "the two claims beyond the 15" of ADV-2026-12-10-34, since the brief did not ask for it.

ADR-024
- Line 99 of ADR-024 claims a_successful_publish_is_audited_with_the_shell_dialog_route_and_a_fresh_log_per_attempt.
- At N the test that pins that a successful export is audited is an_export_records_the_picker_route, line 2239 of publish.rs at N. It is a host test and starts no app.
- Assertion carrying "audited": `assert_eq!(raw_a.lines().count(), 2, "export a's own pair: {raw_a}");` after `matches!(out_a, ExportOutcome::Success { .. }),`. It pins the audit pair for each success, fresh per export.
- Assertion carrying the route: `assert_eq!(v["approval_route"], "shell-picker", "{v}");`
- Also reading the log after a Success: the_grant_lifetime_is_the_declared_constant reads audit_records and asserts grant_lifetime_s 60.
- The kernel's permission_boundary.rs (line 750) reads the log after an execute. It is the kernel boundary test, not a shell export.
- The "shell-dialog" route value no longer appears in this test at N. The ADR's words say shell-dialog and fresh log per attempt.

COMMANDS (all exit 0 unless noted)
- stat, sha256sum and rev-parse of the findings file and HEAD.
- `git merge-base --is-ancestor H N`: 0.
- `git log -S` per name, over N and the pre-removal commits.
- `git grep -c "fn <name>"` at the parent and at each of 71b7c7e3, a68e08ed and a386b6e3, to place each removal.
- `git merge-base --is-ancestor` of each of those three commits against H (0) and against MAIN (1).
- `git show <commit>:<file>` for the pre-removal bodies, N, MAIN, and the form at N.
- An own node script (t-04-fn.mjs) to extract function bodies. diff of the three renamed tests shows the name line only.
- `git blame -l -L` for the 17 lines, with `--is-ancestor` against H: all 0.
- The diff run ended with exit 1 on the last diff, as diff does when it finds differences.
- Removal placement: 5 tests at 71b7c7e3, 3 at a68e08ed, 1 at a386b6e3.

FILES READ
- D:/wt-data/g3-claims-1212/ref/findings-17.txt and D:/wt-data/g3-claims-1212/ref/adv-12-12-01.md.
- In D:/wt/g3, via git: publish.rs at N, MAIN, 71b7c7e3's parent, a68e08ed's parent and a386b6e3's parent; the form at N; ADR-024 at N; kernel/tests/permission_boundary.rs at N.
- My own files in D:/wt-data/g3-claims-1212/w, named t-01 to t-09. The ones to know are t-01-publish-N.rs, t-02-form-N.md, t-08-claims.txt and t-09-claims-out.txt.

PATHS NEEDED AND NOT GIVEN: none.

DEPARTURES FROM THE BRIEF
- I put helper scratch files o.txt and n.txt in the data folder, outside the t-NN naming. They were overwritten by my own diffs in the same run.
- I named one commit per test as the last holder from G3's own branch history, and also noted MAIN, which holds the same text for rows 2 to 6. For rows 1, 8 and 9 MAIN's body differs. For row 7 MAIN differs by 8 diff lines.
- In row 7 I counted the test under "removed with behaviour". Only its no-filter half survives.
- I did not trace the two claims beyond the 15 of ADV-2026-12-10-34.

Self-check:
- Cross-module: nothing was written; the form and the host tests were read at N.
- Completion claims: each row points to a quoted line.
- User-facing messages: none emitted.
- Required tests: no test was run, as read-only by the brief.
- Model: Sonnet 5.5 (claude-sonnet-5-5), no override.
- Context handoff: none received or produced.

REPORT PATH: state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-nine-removed-tests-table-worker-report.md

No call was refused.
