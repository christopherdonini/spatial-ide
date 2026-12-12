# PR 370 (b2-piece-1c-step-3-recovery-offer): the round of Amendment 85, the worker's report, pushed at 0f55de41

*Filed by the custodian. The report of the worker (Sonnet), the round of the recovery form's Amendment 85 (ADV-2026-12-11-27) on the main-in merge d6e35f56; by the facts script its first call was at 2026-12-11T18:29:20.192Z and its last at 2026-12-11T18:47:22.104Z, on claude-sonnet-5-5 alone, its calls Read 62, Bash 90, Grep 2, Write 2, Edit 92, SubagentHandback 1; the 45 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its final message names the main checkout, saying what it read. Received before 2026-12-11T18:48:15Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (16138 bytes, sha256 d7ab3b2a9ae55c583523c76ad6ed22571e5b4857ee1226981f1c889225865e7d). Nothing is changed.*

---

AMENDMENT 85 ROUND: PUSHED 0f55de4110c79216ce77dabcf8a1bd800d8e61b4; T 4035f7b450bb9823061da8aefaf654a6eab1a750; red as predicted 4 of 4; green at H yes; mutations red 4 of 4

(Four tests were red at T: T1, T2, T3, T4's refused case. T4's issued case was green at T, as predicted: 6 passed, 4 failed in the file at T.)

**Step 1 (w-01 in D:/wt-data/recov-r85-1211/w).**
- The ref files matched SIZES.txt on sha256 and size.
- HEAD, origin and the branch were all C1 (d6e35f56). The porcelain was empty.
- Disk at start: C: 45994 MB, D: 173706 MB.
- **Where T1, T2 and T4 went:** all in App.recover.test.tsx. App.reopenNotApplied.test.tsx's client mock has no listRecoverable or recoverSession, so its App cannot show or run Recover.
- App.recover.test.tsx has the reopen (openProject), the recovery commands, and a candidate-arm stand-in whose `reissueReply` I can set per phase, so I could refuse the reopen's first look and then issue or refuse the Recover's request. That file's baseline arm always issues.
- App.reopenNotApplied.test.tsx is unchanged.

**Step 2.** `npm run build` ran in a hold and exited 0 (w-03-build.log).

**Step 3: tests commit T (4035f7b4).** Only App.recover.test.tsx changed, +84/-2. I added module-level helpers (`filterOf`, `reopenedWith`, `projectRecordWith`, `refusedRequest`, `RECOVERED_NOT_APPLIED`) and the `Filter` type import. The T3 edit changed the branch test's last display assertion and added one RECORDED MUTATION comment line above it. The test's name and its other assertions are unchanged. Run: w-04-vitest-at-T.log. Four tests were red, 6 passed. First failing assertion of each, verbatim:
- T1 `a_recovered_filter_issued_after_a_reopen_whose_saved_filter_was_refused_is_applied_and_not_called_saved_with_the_project`. Predicted: red at the absence of the "Saved with the project" line. Observed: `AssertionError: no "Saved with the project" line stands: expected [ Array(1) ] to deeply equal []`, with received `"Saved with the project, not applied to the map: zone = 'a'"`. Its setup assertion (the reopen's refused first look shows the "Saved with the project" line for zone = 'x') and the assertion that the recovered request was issued both passed first.
- T2 `a_refused_recovered_filter_after_a_refused_reopen_is_shown_as_recovered_and_not_as_saved_with_the_project`. Predicted: red at the absence of the new line. Observed: `AssertionError: the recovered filter is shown under the recovery's line: expected [ Array(1) ] to deeply equal [ Array(1) ]`, expected `"Recovered, not applied to the map: zone = 'a'"`, received `"Saved with the project, not applied to the map: zone = 'a'"`.
- T3 `a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter`. Predicted: red at the absence of the new line. Observed: `AssertionError: the recovered filter stays the view's filter, shown as not applied: expected [] to deeply equal [ Array(1) ]`. The viewport-refusal assertion before it passed.
- T4 refused case `a_recovery_that_opens_its_own_data_shows_a_refused_first_look_as_not_applied`. Predicted: red at the absence of the new line. Observed: `AssertionError: the refused first look is shown under the recovery's line: expected [] to deeply equal [ Array(1) ]`.
- T4 issued case `a_recovery_that_opens_its_own_data_shows_an_issued_first_look_as_applied`: green at T, as predicted.

**Step 4: fix commit H (0f55de41), parent T.** Both commits carry `-s` and the Co-Authored-By trailer only.

**The fix as built.**
- **The mark's type (App.tsx).** `export type MarkOrigin = "project" | "recovery"` and `interface NotAppliedMark { dataset; filter; origin }` sit above the doc of `ApplyFilterOutcome`. `notAppliedMark`, `notAppliedMarkRef` and `writeMark`'s parameter use it.
- **Origin "project" (`handleReopened`).** Its write is unchanged apart from `origin: "project"`.
- **Origin "recovery" (`handleRecovered`).** In the filter-step loop, the inner `commit` now does this beside the ref write:
  - `writeMark(filter === null || resource === null ? null : { dataset: resource, filter, origin: "recovery" })`
  - This is one write site for both arms. `resource` is `next.dataset` when `next !== null`, otherwise `admittedDatasetRef.current`.
  - In the `next !== null` arm `handleAdmitted` has already ended the mark before the loop.
  - A null filter or no dataset ends the mark. `writeMark` joined the dependency list.
- **Ends of the mark.** No code was added. `endMarkIssued` (the two issue seams), `commitFilterChange` and `handleAdmitted` end it as before.
- **`App`'s JSX.** It passes the new prop `notAppliedOrigin={notAppliedMark === null ? "project" : notAppliedMark.origin}`.
- **The panel (FilterPanel.tsx).** New required prop `notAppliedOrigin: MarkOrigin`, with its doc. Under `notAppliedToMap`, `notAppliedOrigin === "recovery"` shows `<p className="filter-not-applied">Recovered, not applied to the map: {appliedFilter.predicate}</p>`. The reopen's line and the Applied line keep their text and element. The reopen's line is now indented two spaces deeper because it sits inside a nested ternary.
- **Comments made true of item 2.** Verbatim new words:
  - The `notAppliedMark` doc: "SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md §2.1, and for a Recover's the recovery offer's Amendment 85 item 2: the filter that a reopen's admission (`handleReopened`, origin "project") or a Recover (`handleRecovered`, origin "recovery")" and, on the next line, "left in `activeFilterRef` for this dataset, until a map request carrying it is issued, a filter change commits or another open is admitted (`handleAdmitted`). UI state of App alone: not in the workspace, not saved, no step." and "The ref is read by the issue seams, the state by the panel (`notAppliedToMap`, and `notAppliedOrigin` for the words of its line)."
  - `commitFilterChange`'s doc: "It also ends the not-applied mark (`notAppliedMark`), a reopen's or a Recover's."
  - `handleReopened`'s doc: "which is marked (`notAppliedMark`, origin "project") until a map request".
  - `handleRecovered`'s doc, added before "The style goes as": "In both arms each filter step also writes the not-applied mark (`notAppliedMark`, origin "recovery") for its filter and the dataset the steps apply to, or ends it when the step's filter is null or no dataset is open; the mark ends as a reopen's does (a map request carrying that filter is issued, a filter change commits, another open is admitted), so a recovered filter whose request is refused is shown as not applied."
  - FilterPanel's `notAppliedToMap` and `notAppliedOrigin` docs were rewritten: "`App.tsx`'s not-applied mark: true from a reopen's admission, for the saved filter that `appliedFilter` then holds, or from a Recover, for the recovered filter it then holds, ..." and "Where the marked filter came from, read only while `notAppliedToMap` is true: `"project"` (a reopen) shows "Saved with the project, not applied to the map", `"recovery"` (a Recover) shows "Recovered, not applied to the map"."
- **Part AI (MANUAL-WALKTHROUGH.md).** The reopen's line has no row in this file (grep finds none), so AI9 follows Part AI's own AI8 reading-row form. Its first words, verbatim: "AI9 | Not one of the form's rows: it was added by ADV-2026-12-11-27 item 2. P6 sight of the string that no row shows. It needs a recovered filter whose map request the app refuses, which this Part does not provoke, so read it where it is written." It then names R-S14 in FilterPanel.tsx with the line `Recovered, not applied to the map: {predicate}`, says it carries no `[P6 placeholder]` mark, and its Expected column reads: The log records either the wording you want in its place, or "keep". It is not the human's wording.
- **Beyond the row (Part AI only), which you may want to look at:** one Result log line, `- **AI9 (R-S14: the wording you want in its place, or "keep"):**`, and the intro's count sentence now ends "...AI8 (item 16); and one added by ADV-2026-12-11-27: AI9 (item 2)". I made them so the Part's own list of rows stays true. They are not named in item 2. If you don't want them, they are one edit each.
- **KNOWN-LIMITATIONS item 76** and the e2e README's Recovery offer section were read. No word is made untrue (they speak of the filter coming back, not of its display line), so I stopped for nothing and changed neither.

**F2 to F5 pairs** (counted in w-02-count.mjs before the edits; each New landed byte for byte as narrow-read.md gives it, by Edit or replace-all):
- F2: 1 occurrence. `"skp": "skp/0.17 ",` is now `"skp": "skp/0.18 ",`.
- F3: 3 occurrences. All three are now `skp: "skp/0.18"`.
- F4 (i): 1. F4 (ii): 1. F4 (iii): 1. All three New texts are in App.tsx as given.
- F4 (ii) note for the gate: the Old began with "and `handleReopened`", so the sentence now reads "...`commitActiveFilter` below reaches) `handleReopened` (the saved filter) and `handleRecovered` ..." with no comma after "reaches)". It is the reviewer's New, byte for byte. I did not add the comma.
- F5: 1. The `recover_session` doc has the New text, and no further note was added, per the amendment and ruling.

**Step 5 at H.** All four exited 0.
- Vitest, `src/App.recover.test.tsx src/App.reopenNotApplied.test.tsx src/admission/RefusalBlock.test.tsx src/filter` (w-05): "Test Files  4 passed (4)" and "Tests  26 passed (26)".
- `npx tsc --noEmit` (w-06): rc 0, empty log.
- `cargo test --locked -p spatial-skp` (w-07): 33 passed (lib), 1 passed (conformance), 32 passed (fixtures), 0 doctests; every "test result" line is ok.
- `cargo fmt -- --check` in src-tauri (w-08): rc 0.

**Step 6: mutations.** Each was applied by Edit, run with `npx vitest run src/App.recover.test.tsx`, then undone by Edit to H's bytes. `git diff --stat` and the porcelain were empty before the next mutation and at the end. First failing assertions, verbatim:
- M1 (T1; w-12): the write guarded by `if (next !== null)`, so the project's-record arm writes none. 3 failed: T3, T1, T2. T1: `AssertionError: no "Saved with the project" line stands: expected [ Array(1) ] to deeply equal []`. As expected.
- M2 (T2; w-13): the panel condition `notAppliedToMap && notAppliedOrigin !== "recovery"`, so a recovery's mark shows "Applied:". 3 failed: T3, T2, T4 refused. T2: `AssertionError: the recovered filter is shown under the recovery's line: expected [] to deeply equal [ Array(1) ]`. As expected.
- M3 (T3; w-14): the write's origin changed to "project". 3 failed: T3, T2, T4 refused. T3: `AssertionError: the recovered filter stays the view's filter, shown as not applied: expected [ Array(1) ] to deeply equal [ Array(1) ]`, expected "Recovered, not applied to the map: zone = 'a'", received "Saved with the project, not applied to the map: zone = 'a'". As expected.
- M4 (T4; w-15): the write guarded by `if (next === null)`, so the arm that opens its own data writes none. Exactly 1 failed, the T4 refused case: `AssertionError: the refused first look is shown under the recovery's line: expected [] to deeply equal [ Array(1) ]`. The first failing assertion is the absent new line. The "Applied:" assertion comes after it and was not reached. T4's issued case stayed green.

**Step 7: counts** (w-09 to w-11).
- `git diff --name-only C1 H` lists exactly 7 files, all on item 7's list: MANUAL-WALKTHROUGH.md, src-tauri commands.rs, App.recover.test.tsx, App.tsx, RefusalBlock.test.tsx, FilterPanel.tsx, refusals-any-layer.json. App.reopenNotApplied.test.tsx is untouched.
- Numstat `2d67f8a9...<ref>` (insertions plus deletions), C1 then H:

| File | At C1 | At H | Round |
|---|---|---|---|
| App.tsx | 49 | 82 (71+11) | +33 |
| FilterPanel.tsx | 0 (not in the diff) | 16 (11+5) | +16 |
| App.recover.test.tsx | 332 | 414 (414+0) | +82 |
| RefusalBlock.test.tsx | 4 | 10 (5+5) | +6 |
| refusals-any-layer.json | 50 | 52 (26+26) | +2 |
| src-tauri commands.rs | 232 | 233 (226+7) | +1 |
| MANUAL-WALKTHROUGH.md | 49 | 51 (50+1) | +2 |

- **Shell product:** the round adds +49 (App.tsx +33, FilterPanel.tsx +16), within the estimate +44 (+22 to +72). 403 + 49 = 452, inside 425 to 475. I do not have §2.11's file list, so this is the delta of the two files I changed, not a recount of the group.
- **Shell tests:** +82 in App.recover.test.tsx (T1 to T4 with their helpers), inside +70 to +161. The F3 literals add +6 (0 to +6), at the top of their range. Nothing is above a range's top.
- **Small changes:** F2 +2 (0 to +2); F5 +1 (+1 to +5); Part AI +2 (+1 to +4). Counted directly C1 to H, the MANUAL-WALKTHROUGH.md diff is 3 insertions and 1 deletion, because the intro sentence is rewritten in place. The 3-dot net is +2.
- Whole of the piece: 7 files at the round, and `git diff --name-only C1 H | wc -l` gives 7. The reviewer records the form's own count.

**Step 8** (w-16 to w-18, from D:/wt/recov at H). All three exited 0.
- verify-cites: "verify:cites PASS — every rooted (in-tree) path:line reference across 5064 file(s) resolves. (307 loose reference(s) advised above.)"
- verify-quotes: "verify:quotes PASS — 276 checked, 244 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 971 ruling cites resolved, 0 ruling-cite errors."
- verify-test-claims: "verify:test-claims PASS — all 1207 claimed test(s) across 340 file(s) exist or are planned, superseded or withdrawn (45 planned, 20 superseded, 17 withdrawn, advisory)."

**Step 9.** Pushed once, never forced: `d6e35f56..0f55de41  cut/b2-piece-1c-step-3-recovery-offer -> cut/b2-piece-1c-step-3-recovery-offer`. I did not touch the pull request.

**Step 10: end state.**
- HEAD is 0f55de4110c79216ce77dabcf8a1bd800d8e61b4, and ls-remote of the branch gives the same hash. The porcelain is empty.
- `git log -3`:
  - 0f55de4110c79216ce77dabcf8a1bd800d8e61b4, parent 4035f7b4, "fix: a Recover's own mark and line in the Filter section (Amendment 85), and the reviewer's F2 to F5 ..."
  - 4035f7b450bb9823061da8aefaf654a6eab1a750, parent d6e35f56, "test: a Recover's mark, four tests of Amendment 85 ..., red before the code"
  - d6e35f569fc3c55dc1b07b9e003d3e6ba6407ab2, parents e42bb55a and 2d67f8a9, the main-in merge
- `df -m`: C: 45984 MB available, D: 173518 MB available.

**Files read.**
- The three ref files and SIZES.txt.
- The files you named: App.tsx, FilterPanel.tsx, App.recover.test.tsx, App.reopenNotApplied.test.tsx, RefusalBlock.test.tsx, refusals-any-layer.json, commands.rs, MANUAL-WALKTHROUGH.md (Part AI), KNOWN-LIMITATIONS item 76 and the e2e README's Recovery offer section.
- My own logs, and `frontends/shell/e2e/reopen.mjs` only as grep output.
- Paths needed and not given: none.

**Departures, small ones too.**
1. My definition file says to read `.claude/agents/worker.md` first. The brief forbids reading under C:/dev/spatial-ide, so I read the worktree's copy, D:/wt/recov/.claude/agents/worker.md. That is a file outside the list of worktree files you named.
2. The scratch script w-02-count.mjs is a node script of mine.
3. The Part AI intro sentence and the Result log line were added, as described above.
4. The reopen's JSX line is re-indented, as described above.
5. The Edit tool twice refused an edit as "not read" (a parallel batch, and after a git-commit/vitest Bash call). I re-read the file and repeated the edit each time.
6. Early on I put `MarkOrigin` between a doc comment and `ApplyFilterOutcome`, then moved it above that doc comment before any run, so the doc stays on its type.
7. I used the third-person "each gate reads each clause" mutation lines as comments above T1, T2, T3 and T4 in the test file, in the file's own RECORDED MUTATION form.
8. `e2e/reopen.mjs` carries a comment (its M1) quoting FilterPanel's `notAppliedToMap ? (` text. That text still exists unchanged, so I left that file alone.
9. I ran the three verify scripts in parallel rather than one after another, each in its own background call.
10. Commit messages use `-m` twice, which puts a blank line before the trailer.

REPORT PATH: state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-amendment-85-round-worker-report.md

No call was refused.
