# G3, phase 2: the commit of Amendment 6 and part B, the e2e suites: the worker's report: pushed as 359d4234, a68e08ed and 92647def

*Filed by the custodian. The report of the worker (Sonnet, high effort) on the commit of Amendment 6 and on part B; by the facts script its first call was at 2026-12-10T10:58:12.009Z and its last at 2026-12-10T12:06:36.807Z, on claude-sonnet-5-5 alone, its calls Bash 465, Read 39, Edit 2, Write 6, SubagentHandback 1; the 218 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its final message names the main checkout, saying that it did not read there. Received before 2026-12-10T12:07:55Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (25823 bytes, sha256 be582805fd641b592ec03c0acab9d413da025b97b6c86632647e8bfa57261cf2). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check: I read the commit of Amendment 6 whole. By the worker's own count script, run again at 92647def, the totals are those of its first line. By git, publish.mjs changes by 128 added and 279 removed, and selection.mjs by 50 and 74, where the report gives 134 and 278, and 53 and 73; its totals for the commit are right. Section 3 of the form predicts for FILTERED′ a filter sentence that the standing step asserts to be absent; that went to the advisor before any run of the suite, with the two test names and the workflow comment the report leaves open. No suite has run in the app.*

---

AMENDMENT 6 AND PART B: PUSHED 359d42346d558f8c93d4af05b1ed98adf32423ec AND 92647defb5f57a9480f3b825c8e688e70f4e7fb8; R13 and R16 as predicted: 2 of 2; mutations for the tester: 11; product +559/-1012, tests +1232/-1268, Markdown +33/-40, files of the piece 45; OPEN: (1) the workflow comment at .github/workflows/product-ci-shell.yml line 209 still names test:export-elapsed (not edited; outside the brief); (2) two test names that say "prepare" stay because Observed lines name them; (3) the picker-free suites were not run (no app may be started), so nothing in part B is an observation
REPORT PATH: state/consults/2026-12-10-g3-export-of-a-new-local-folder-phase-2-the-commit-of-amendment-6-and-part-b-the-e2e-suites-worker-report.md

All scripts, logs, patches and the table are in D:/wt-data/g3-p2b-1210/pb (pb-NN numbering, nothing overwritten). Commits: A = 359d4234 (parent d6f3ba6c), commit 1 = a68e08ed, commit 2 = 92647def. Each message was written with Write and committed with `git -C D:/wt/g3 commit -s -F <file>`; I typed no Signed-off-by line, but `-s` made git add one from the git config, so the trailer carries the configured name and email. I typed neither.

## Commit A (Amendment 6 only)

The new grant step in `export_with_progress` (verbatim from `git show 359d4234`, rustfmt-clean):

```rust
    let minted = DestinationScope::exact(&resolved).and_then(|destination| {
        // Where the path leads now: a grant is built only if that is the destination step 2 resolved.
        if destination != DestinationScope::Exact(resolved.clone()) {
            return Ok(None);
        }
        PublishGrant::new(
            OperationKind::Publish,
            source,
            destination,
            principal.clone(),
            EXPORT_GRANT_LIFETIME,
        )
        .map(Some)
    });
    let grant = match minted {
        Ok(g) => g,
        Err(e) => return refused(e.to_string()),
    };
    {
        let mut held = grants.lock().unwrap_or_else(|e| e.into_inner());
        // The set lives for the whole app session: without pruning, every export only grows it.
        held.prune_expired(Instant::now());
        // No grant is built for another folder, so no call puts one in the shared set or leaves one behind.
        if let Some(grant) = grant {
            if let Err(e) = held.add(grant) {
                return refused(e.to_string());
            }
        }
    }
```

The set is still pruned on every call that reaches this block. The `PublishGrant::new` argument layout above is the committed one.

R13: its assertions are byte-unchanged. I changed its doc and the comment at its last assertion, and added a new dated Observed line (the two older ones stay). R16 is new and sits before the "F4, R15" doc. Its source copy is pb/r16.rs.txt, and the commit has it verbatim:

```rust
    #[test]
    fn a_grant_for_the_folder_the_path_leads_to_now_is_never_handed_to_the_boundary() {
        let (_guard, d, log) = logged_workspace("grant-for-the-other-folder");
        let inputs = inputs_for(Arc::new(unpinned_fixture(&d)));
        let digest = digest_of(&inputs);
        let (parent, moved) = (d.join("picked-in"), d.join("picked-in-moved"));
        let elsewhere = d.join("elsewhere");
        std::fs::create_dir(&parent).unwrap();
        std::fs::create_dir(&elsewhere).unwrap();
        let picked = parent.join("out");
        let _link = LinkGuard(parent.clone());
        let pinned = Dataset::open(&d.join("parcels.parquet")).unwrap();
        pinned.pin_content(&CancelToken::new()).unwrap();
        let other = grant_for(&inputs_for(Arc::new(pinned)), &elsewhere.join("out"));
        let grants = Mutex::new(GrantSet::new());
        grants.lock().unwrap().add(other).unwrap();
        let mut calls = 0u32;
        let mut swap = |_done: u64, _total: u64| {
            calls += 1;
            if calls == 1 {
                std::fs::rename(&parent, &moved).unwrap();
                make_link(&parent, &elsewhere);
            }
        };
        let outcome = export_with_progress(&grants, &inputs, &digest, Some(picked), &CancelToken::new(), Some(&mut swap), None);
        // (swap assertions: calls >= 1; moved is a dir; canonicalize(parent) == canonicalize(elsewhere))
        // assert!(matches!(outcome, ExportOutcome::Refused { .. }), "got {outcome:?}");
        // listing(&moved) and listing(&elsewhere) are both empty
        // records: 2, intent then outcome refused, error_kind "NoGrant"
        // grants.lock().unwrap().len() == 1, "the grant put in was consumed or another was added"
    }
```

That block is condensed for the report: the assertions are in the committed file in the order above, and the full text is pb/r16.rs.txt.

Predictions were written before the first run, in pb/pb-01-predictions.md (2026-12-10T11:01:38Z). Both new tests passed on the unmutated code (pb-02 log, EXIT 0).

The mutations, each applied alone as a saved patch, the one test run by `--exact`, then `git apply -R`, with `cmp` against a saved copy of publish.rs:

- **R13** (pb-03-mut-r13.patch, log pb-05-mut-r13.log). The patch removes the three lines `if destination != DestinationScope::Exact(resolved.clone()) { return Ok(None); }`. The log, verbatim:
  - `panicked at src\publish.rs:2076:9:` then ``assertion `left == right` failed: a grant for another folder was kept``, `left: 1`, `right: 0`, EXIT 101, REVERSED, "TREE EQUAL TO THE SAVED COPY".
  - Run 2026-12-10T11:14:31Z to 11:14:58Z. It failed at the last assertion on the call, as predicted, and no earlier assertion failed.
- **R16** (pb-04-mut-r16.patch, log pb-06-mut-r16.log). The patch puts the fallback back: with the call-local set empty, the boundary is handed the shared set under its lock. The log, verbatim:
  - The failing line is `panicked at src\publish.rs:2146:9:` followed by `got Success { bundle_path: "D:\\wt-data\\g3-p2b-1210\\tmp\\spatial-ide-shell-publish-tests\\78316\\grant-for-the-other-folder\\picked-in\\out", audit_path: ..., rows: 10, partitions: 1, ... }`, EXIT 101, REVERSED, "TREE EQUAL TO THE SAVED COPY".
  - Run 2026-12-10T11:15:24Z to 11:15:52Z. It failed at the outcome assertion, the first after the three swap assertions, as predicted.
  - One wording difference: I predicted the bundle path would read `...elsewhere\out`. The log names the path as picked (`...picked-in\out`, which leads to the other folder through the link). The failing assertion is the one predicted. My Observed line says the path ends in `picked-in\out` and does not claim a listing was checked.
- Both dated Observed lines were built by script from the logs (pb/observed-lines.txt), each over d6f3ba6c0bf42aebe23a9ff215b40cb86fbb35c5 and dated 2026-12-10.

The seven pairs. Each New is present once in its file and each Old is gone, checked by script against pairs.md with the "…" read as U+2026:

1. The step-5 doc holds. The code returns `Ok(None)` when the path leads elsewhere, and R13 shows the shared set empty.
2. The critical-section comment holds. R13 and R16 both end in `NoGrant` records, and the "expired" and "another export removed it" clauses are the old ones.
3. RC9: the new line quotes the reviewer's run. The test's assertion message is `nothing is exported` at line 342, which is consistent with the quoted failure. I did not re-run RC9 and none of my logs bears this line out; it rests on the reviewer's run.
4. RB12g holds. `git log -S` finds the b258dff0 observation (commit 42df913d adds it, 2ecf25d5 removes it) with the text `expected [ Array(1) ] to deeply equal [ …(2) ]`. "At the cancels list" is read from the old line's "the prepare's key and the execute's key, once each".
5. P9 holds as a description of the mutation. The mutated `askSummary` would call `onExportRunning` with the export's cancel and the summary promise mapped to `picker-cancelled` as `ended`. The real `runExport` passes `ended: settled.then(...)`. So the clause describes the mutation and not today's code.
6. `prune_expired` holds. publish.rs calls it at line 498, directly before `if let Some(grant)`. Edge: an early error return of `exact` or `PublishGrant::new` skips the prune, though the doc says "each export that reaches its grant step". Nothing was reworded.
7. `remove_matching` holds. It is called in `consume_grant` when the audit log cannot be opened (line 510) and in the critical section directly before `boundary::execute` (line 538).

Numstat of commit A: 4 files, +110/-24 (publish.rs 101/15, App.command.test.tsx 1/1, App.selection.test.tsx 2/2, grant.rs 6/6).

Runs before commit A (all in a shared hold, one command each):
- Shell crate tests whole (pb-08 log): 96 passed in the lib, 2 passed in `sole_caller_scan`, EXIT 0. Build 1m35s earlier; binary `D:/wt-targets/g3/debug/deps/spatial_ide_shell_lib-3f1a8a928de4108f.exe`. 2026-12-10T11:17:38Z to 11:20:15Z.
- `cargo test --locked -p spatial-kernel --lib permission` (pb-09): 60 passed, 1 ignored, EXIT 0. 11:37:48Z to 11:38:33Z.
- `cargo fmt --check`, both manifests (pb-07): both rc 0.
- Vitest on App.command.test.tsx and App.selection.test.tsx (pb-10): 2 files, 58 tests passed, EXIT 0. 11:38:44Z to 11:38:54Z.

Count at A: product +556/-1008 (limit 575/1020), tests +983/-743 (limit 1000/750). The count at d6f3ba6c is product 548/1002, tests 896/740, as the brief said. I used count.mjs with the brief's rule applied by a wrapper (pb/count-adj.sh), because count.mjs alone treats `*.test.ts(x)` and e2e files as product.

## Commit 1 (a68e08ed, names only)

Renamed in publish.rs (each had one occurrence):
- `a_row_predicate_refuses_through_prepare_with_the_p0_message_and_stashes_nothing` is now `a_row_predicate_refuses_through_the_export_with_the_p0_message_and_stashes_nothing`.
- `an_unpinned_dataset_still_refuses_through_the_pin_free_path_but_prepare_now_pins_it` is now `…_but_the_export_now_pins_it`.
- `prepare_with_progress_reports_the_pin_phase_and_still_reaches_a_prompt` is now `export_with_progress_reports_the_pin_phase_and_still_reaches_a_finished_export`.
- `a_license_refusal_reaches_prepare_with_progress_before_any_pin_is_taken` is now `a_license_refusal_reaches_export_with_progress_before_any_pin_is_taken`.

Kept:
- The seven names the form keeps are unchanged.
- `a_multipolygon_encoded_dataset_reaches_prepare_refused_with_its_typed_code_before_any_pin_is_taken` and `a_session_tier_dataset_reaches_prepare_refused_with_its_typed_code_before_any_pin_is_taken_in_both_scopes` stay as they are. Their own Observed lines name them, and other filed reports do too. I judged a rename would break those records, so I left them for the advisor.

Other edits:
- The two docs saying "the shell's real prepare path" now say "the shell's real export path".
- The recorded-mutation line naming `execute_with_progress` got only the bracketed note "[now `export_with_progress`]". `publish_prepared` stays.
- `prepare_cancel_key` is still used as it says: it is defined at publish.rs line 794 and used for the export's cancel key by `prepareCancelKey` in client.ts and by PublishPanel.tsx (lines 223 and 433).
- formatPublishRefusal.ts and its test now say `settleExportOutcome` and "no-settled-view". The example of a message with no code is the page's real `NO_VIEW_YET_MESSAGE`, "no settled view yet -- pan or zoom the canvas once first". The property (a message with no code is passed untouched) is unchanged.
- admission/formatRefusal.test.ts: `PrepareOutcome::Refused` became `ExportOutcome::Refused`.

Runs: shell crate tests whole (pb-11): 96 + 2 passed, EXIT 0, 11:55:00Z to 11:57:00Z, same binary folder `D:/wt-targets/g3/debug/deps`. `cargo fmt --check` for both manifests (pb-12): rc 0 and rc 0. Numstat: 4 files, +17/-19.

## Commit 2 (92647def, the suites)

Per suite and step, the before, the now, and the assertions that went:

- **publish.mjs** (+134/-278).
  - Before: OPEN, APPROVED′, REFUSED′, TAKEN′, EXPIRED′, CHANGED′, FILTERED′ on prepare/execute, with `publishExecute`, a typed phrase and the TTL timing.
  - Now: OPEN, APPROVED′, TAKEN′ (60 s), CHANGED′ (60 s), FILTERED′. They use the helpers `must`, `waitUntil`, `takeSummary`, `exportTo` and `auditLineCount`.
  - APPROVED′: summary fields, export, hashes that follow the summary, manifest schema, verify-bundle, an audit pair with `shell-picker`, a normalised destination, credential needles.
  - TAKEN′: an existing folder gives `name-taken`, no audit line added, the folder's file unchanged.
  - CHANGED′: the style is changed through the Style tab (fill opacity 0.4), then export with the kept digest gives `summary-changed`, no destination, no `.staging-*` debris, and a refused pair (`ApprovalRefused`, `shell-picker`). The style stays at 0.4 afterwards and is not reset.
  - FILTERED′: waits on the replaced `publishSummary` hook, then `filter_scope` is null, the manifest says whole-file, and rows equal the full 2000.
  - REFUSED′ and EXPIRED′ went because their subject (the wrong typed phrase, the waiting attempt's TTL) no longer exists.
  - Assertions that went: `destination_display` naming the destination; the phrase derivation; `outcome_summary` naming the destination basename (the summary names no destination before the picker answers); the typed phrase with `publishExecute`; the prepare-time non-null `source_content_hash`. The hash is now null-or-sha256 on the summary and sha256 on the success outcome.
  - Added: the success outcome's `style_hash` equals the summary's.
- **selection.mjs** (+53/-73, with later trims).
  - `readExportUi` reads `.publish-preparing` and `.publish-preparing-cancel`; `takeSummary` and `exportTo` replace prepareExport, waitForExportDialog and executeExport.
  - E-EXPORT: summary fields, plus a digest-equality assertion across the with-selection and without-selection runs, so that the recorded mutation `filterActive={activeFilter !== null || selection.size > 0}` is discriminated.
  - E-SCOPE: take the summary, close the section so that its own effect does not re-ask, apply the filter, export, and expect `refused` with the words `changed after the summary was shown`. Then reopen, read `.publish-panel .admission-refusal-message`, and check no bundle or staging debris.
  - `startExportThenOpen` starts the export un-awaited. If the export ended before the ask was read, it throws "INCONCLUSIVE (class 2, never a pass)" naming the outcome.
  - E-ASK-TWO's second export goes through the helpers. The TTL and `prepare-to-execute` figures are gone. The old EXPORT-TODAY body was ported rather than deleted.
- **colour.mjs** (+16/-22).
  - PB-E2 takes `publishSummary("whole")`. (i) is on `summary.published_columns`; (ii) is the `.publish-columns` DOM equal to it; then the export with the digest.
  - The recorded mutations M-PB-E2c (now against `compose_summary`) and M-PB-E2 (now against the `styleDoc` memo) are re-written, and their old OBSERVED lines removed.
- **console.mjs** (+12/-13). CLASSB′ takes the summary and exports into an existing folder (`mkdirSync`). The outcome is `name-taken` and the class-B entry names `binding_publish_export_e2e_destination`.
- **export-view.mjs** (+21/-24).
  - `ROW_SCOPE` now takes S-24's words with the `[P6 placeholder] ` prefix. The step reads the Current view summary through `publishSummary("current")`.
  - The two OBSERVED lines at 5b191110 stay byte for byte. They were not rewritten.
- **command-bar.mjs** (+7/-6). E-REVEAL checks `.publish-preparing` ("an export has started"). It also runs `/export` once more after the loop, with a summary standing and the button enabled. The recorded mutation is rewritten.
- **exportElapsed.mjs and exportElapsed.test.mjs go whole.**
  - Why: `verdict`, the TTL and the pair timing have nothing left to measure, and `ExportInconclusive` is not needed. T1 to T4 all went.
  - In package.json I removed ` && npm run test:export-elapsed` from the `verify` line and the `"test:export-elapsed"` line, and nothing else there.
- **filter.mjs, filter-panel.mjs, reopen.mjs, source-changed.mjs: no edit.** A grep for prepare, execute, dialog, phrase and approval about the export found no now-wrong words. The one hit is a directive filename at source-changed.mjs line 1349, which is a path and stays.
- **e2e/README.md** (+33/-40, Markdown): the publish, selection, command-bar, colour and export-view paragraphs now follow the new flow.

Runs with no app:
- `node --check` on the six changed .mjs files, all ok (pb-14).
- The verify-line node tests, each by script name (pb-16): `test:residency-trace` 76 passed, `test:citation-integrity` 30 passed, `test:s5d-verdict` and `test:scratch-store` rc 0, plus `check:dev-origin` and `check:origin-event` rc 0. `test:export-elapsed` is gone.
- Typecheck: EXIT 0. The whole vitest (pb-18): 129 files, 1626 tests passed, EXIT 0. 12:02:08Z to 12:03:51Z. Run directly with `npx vitest run`, since dist from the earlier build was present.
- Selector search (pb-17): 35 of 36 names found in the product code. `inspector-tab-style` has no literal in the code. It is built as `inspector-tab-${tab.id}` at StudioLayout.tsx line 425, with tab ids `style` and `layer` in contributions.ts, and standing suites (colour.mjs, colour-refill.mjs) already click that id.

Count at the last commit: product +559/-1012 (limit 600/1050), tests +1232/-1268 (limit 1235/1385), Markdown +33/-40 (limit 60/70), 45 files from 5cf18082 (limit 48). The tests-added margin is 3. I had to trim about 28 lines of prose and merge statements, and no assertion was trimmed. Commit 2 numstat: 10 files, +268/-550.

## The whole mutations table (D:/wt-data/g3-p2b-1210/pb/mutations.md; patches in pb/mut2)

Each Old stands once at the head. Each patch passed `git apply --check`, apply, `git apply -R` and "tree equal to baseline". It was done twice: before commit 2 on a tree whose diff-and-status hash was equal after each reverse (pb-13), and on the clean committed tree with an empty porcelain before and after (pb-19: 11 of 11, 33 rc 0, none differing).

| # | Suite / step | Side, file | Old | New | Expected failure |
|---|---|---|---|---|---|
| 1 M-FLAG (the form's E-FILTERED′ row, re-run) | publish.mjs FILTERED′ | page, App.tsx | `            filterActive={activeFilter !== null}` | `            filterActive={false}` | FILTERED′ at the wait's message, "FILTERED': the wait for the summary hook to be replaced after the Apply did not end within 20000ms"; earlier steps pass |
| 2 M-APPROVED | publish.mjs APPROVED′ | host, publish.rs | `fn route(&self) -> ApprovalRoute {` then `ApprovalRoute::ShellPicker` | the same with `ApprovalRoute::ShellDialog` | APPROVED′: outcome record's approval_route is "shell-dialog", expected "shell-picker" |
| 3 M-TAKEN | publish.mjs TAKEN′ | host, publish.rs | the three lines `if resolved.symlink_metadata().is_ok() \|\| picked.symlink_metadata().is_ok() { return ExportOutcome::NameTaken; }` | removed | TAKEN′ at its first assertion, the outcome is not `name-taken`; an audit pair appears |
| 4 M-CHANGED | publish.mjs CHANGED′ | host, publish.rs | `        Ok(summary) => summary.summary_digest == summary_digest,` | `        Ok(_) => true,` | CHANGED′: the export with the kept digest returned a success, expected `summary-changed`; the bundle is at the destination |
| 5 M-SEL-EXPORT | selection.mjs E-EXPORT | page, App.tsx | `filterActive={activeFilter !== null}` | `filterActive={activeFilter !== null \|\| selection.size > 0}` | E-EXPORT: with a selection ..., without ... (the digests differ) |
| 6 M-SEL-SCOPE | selection.mjs E-SCOPE | page, PublishPanel.tsx | `    return check.ok ? null : { status: "refused", message: scopeChangedMessage(check.changed) };` | `    return null;` | E-SCOPE: the export returned `summary-changed` where the shell's refusal is expected (clean up target/e2e-selection-out) |
| 7 M-PB-E2c | colour.mjs PB-E2 (i) | host, publish.rs | `    let published_columns = compose_published_columns(&request.attributes);` | `compose_published_columns(&[])` | (i): the line names the id and the geometry only; (ii) to (v) pass |
| 8 M-PB-E2 | colour.mjs PB-E2 (iv) | page, PublishPanel.tsx | `JSON.stringify(toStyleDocument(style))` in the `styleDoc` memo | `JSON.stringify(toStyleDocument({ ...style, fillMatch: null }))` | (iv) fails; (i), (iii) and (v) fail with it; (ii) passes |
| 9 M-REVEAL | command-bar.mjs E-REVEAL | page, PublishPanel.tsx | `reveal() { if (!expanded)` | `reveal() { document.querySelector(".publish-open")?.click(); if (!expanded)` | E-REVEAL: "an export has started (.publish-preparing is showing)", or "timed out after 60000ms" while the picker stands; E-SLASH fails too |
| 10 M-CV-EV2 | export-view.mjs E-CV EV2 | page, App.tsx | `filterActive={activeFilter !== null}` | `filterActive={true}` | EV2 filter_scope assertion |
| 11 M-CV-EV4 | export-view.mjs E-CV EV4 | page, App.tsx | `filterActive={activeFilter !== null}` | `filterActive={false}` | EV4 filter_scope assertion |

- Rows 10 and 11 are not in the brief's four-row list. I added them because the export-view header records those two mutations, and their code is not gone.
- Rows 2, 3, 4 and 7 are host mutations, so the shell exe must be rebuilt with the mutation and again after the revert.
- Nothing in the table is an observation. I started no app, and no OBSERVED line of my own was written.

Per suite:

| Suite | Fixtures | Running time | Notes |
|---|---|---|---|
| publish | filter-zoned.parquet | no running time in its header; step bounds are 60 s for TAKEN′ and CHANGED′ and 20 s for the waits | needs the verify-bundle example built |
| export-view | filter-zoned.parquet | none stated | |
| colour | filter-zoned.parquet | none stated | |
| command-bar | filter-zoned.parquet | none stated | |
| console | filter-zoned.parquet | none stated | |
| selection | filter-zoned.parquet and 100k-happy-path.parquet (E-ASK), plus multipolygon-f1.parquet | none stated | |

The headers state no usual running time, so I give none.

Advised tester order: run each suite unmutated first. Then the page mutations (rows 1, 5, 6, 8, 9, 10, 11), which need no rebuild. Then the host ones (2, 3, 4, 7), one rebuild each, with `colour` for row 7 and `publish` for the rest.

## What the suites do not show
- The native Save picker: its rendering, its dismissal and its accept. This is only the manual walkthrough, Part G.
- The real click that opens the picker. The suites use `publishExportWithDestination`, which supplies the destination and the digest and otherwise runs the same `export_with_progress`.
- A residual race: `answerRef` is updated by a passive effect after the summary hook returns, so a summary taken in the same tick can pair with a stale staged scope. No DOM signal separates the two.
- The Current-view-with-filter `filter_scope` case is shown only by export-view's summary.

## Heavy runs, machine

- One shared hold per run, each started with run_in_background and waited on by its completion notice. Command shape: `cd D:/wt/g3 && powershell.exe ... machine.ps1 hold shared -Project SpatialIDE -What "G3 Amendment 6 and part B: <what>" -Minutes <n> -MaxWaitMinutes 50 >> m-NN-hold.txt 2>&1 && bash <pb script> ; rc=$? ; ... release ...`.
- Holds: m-01 to m-03 (new tests, R13, R16), m-04 shell crate tests at A, m-05 kernel permission, m-06 vitest of the two files, m-07 shell crate tests after the renames, m-08 typecheck and whole vitest. No hold failed, and no script exit code of 96 to 99 occurred.
- Every cargo run used `CARGO_TARGET_DIR=D:/wt-targets/g3`, `TMP` and `TEMP` under D:/wt-data/g3-p2b-1210/tmp, `CARGO_BUILD_JOBS=8` and `RUST_TEST_THREADS=8`.
- df (C free / D free in MB): before the R16 run 47093 / 65550; before the shell crate tests at A 47086 / 65544; after them 47078 / 65410; before the kernel permission run 47064 / 64653; before the commit 1 test run 47034 / 64372; before the typecheck and vitest 47034 / 64317; at the end 47003 / 64317. All stayed above the stop floors.

## End state
- HEAD = origin/cut/g3-export-of-a-new-local-folder = 92647defb5f57a9480f3b825c8e688e70f4e7fb8. Porcelain is empty. Pushed in two calls, A with commit 1 as a68e08ed and commit 2 as 92647def. Actually three pushes were made, one per commit, each in its own call, never forced. No PR was opened.

## Departures
1. I read the worker definition from the worktree copy, D:/wt/g3/.claude/agents/worker.md, since reading under C:/dev/spatial-ide is forbidden. I also read reference data under D:/wt-data/g3-p2a-1210/pa and D:/wt-data/g3-hostread-1210/rv.
2. Three pushes, not two: one after each of the three commits, because the brief's rules for pushing A first and then the last commit do not name commit 1. Each was in its own call.
3. I added a digest-equality assertion to E-EXPORT. The old claim "the prompt carries a filter scope sentence" was never true under the whole scope, so without it the recorded E-EXPORT mutation would not be discriminated. The old mutation's expected failure text was therefore inaccurate. I also ported the skipped EXPORT-TODAY body, added E-REVEAL's extra `/export` run, and made CLASSB′'s outcome `name-taken`.
4. I did not rename two test names (see commit 1). The CI workflow comment naming `test:export-elapsed` is left as is.
5. Pair 6's edge (an early error return of `exact` or `PublishGrant::new` skips the prune) is reported, and the doc was not reworded.
6. The count is by my wrapper script (pb/count-adj.sh) around count.mjs, so the e2e and `*.test.ts(x)` lines are moved from product to tests and Markdown is counted apart. At d6f3ba6c it reproduces the brief's 548/1002 and 896/740.
7. The R16 Observed line says the reported bundle path ends in `picked-in\out`, unlike my prediction (`elsewhere\out`).
8. The Observed lines for R13 and R16 are dated lines over d6f3ba6c, as the form of the standing lines.

No call was refused.
