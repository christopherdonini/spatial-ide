*The architect's form gate for the PLAN node `v0-2-open-path-hive-key-and-footer-column-fix`, attempt 1, at main `d4bf02f075301d293873a1647e5119cf65690486` (node:v0-2-open-path-hive-key-and-footer-column-fix@form-gate-architect), read only in the detached read checkouts D:/wt/read-1206c (main at d4bf02f0), D:/wt/read-1205r (release/v0.2 at 7402b645) and D:/wt/read-1205s (the fix at 3debf439), with no command run. Its dispatch noted at 2026-12-06T04:06:54Z (the hold note). Filed by the custodian from the agent's final message, received at or before 2026-12-06T04:21:02Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-06T04:06:42.341Z to 2026-12-06T04:19:38.875Z, 209 on claude-opus-5-5; Read 134, Glob 14, Grep 134 only; one record the facts script marks as naming the custodian's live checkout: its final message, whose text names the main checkout's target folder as the place `POLYGONS_100K` points to; no call by a path. Nothing in this report is applied: its amendment words went to the advisor beside the other gate's (ADV-2026-11-27-10 item 2), and the advisor rules every item in one ruling after reading both reports whole; nothing is appended to the form before that ruling.*

---

VERDICT: FAIL — form governance/forms/engine/V0-2-OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-FIX-FULL-PREREGISTRATION.md at main @ d4bf02f075301d293873a1647e5119cf65690486. I read the code at release/v0.2 @ 7402b645 and the fix at main @ 3debf439. One Correctness finding (C-1, words only, fixed by Amendment 1 before code) and three Evidence findings (E-1 and E-3 need the advisor's rulings, E-2 is fixed by Amendment 1). The architecture is clean.

Branch and commit reviewed: release/v0.2 @ 7402b645 (form at main @ d4bf02f0).

## Check 1: the class
The class is correct. The piece changes a property under test, which is a refusal the user is told about, so AUTONOMY §21a and ADV-2026-11-16-06 item 2(a) apply. It is about 649 lines over 12 files, which is over §21c's 150 lines and 8 files. That makes it the full form with both gates. S1 and kind (b) come from ADV-2026-12-05-32 item 1. Class 8 for an overrun is in §7 and §8 item 15.

## Check 2: the rulings
**ADV-2026-12-05-32**
- 1 met: node, S1, kind (b), full form.
- 2 met: lead-data is the author. §8 item 11 keeps record paths out of the PR.
- 3: cannot say from the form, because placement is PLAN's. ADV-2026-12-06-16 item 5 re-places it.
- 4 met: §8 items 11 and 12, with the range `origin/release/v0.2...HEAD`.
- 5 met: §0.1 to §0.4 (check 3).
- 6, first bullet, met: §2.4 lists each clause checked against the branch's code.
- 6, second bullet, replaced by ADV-2026-12-05-33, met: number 85, main's place, main's column-0 comment, no line about other items. §2.4 says the place reads as on main.
- 7 met: §4 owes M6 and M8.
- 8 met, except one gap, which is E-1. The runs are in a shared hold with filed bounds. The variables and their readers are named (§6.2). The checkout and the target are the piece's own. Space on D: is in §6.1.
- 9 met: the posture is in §9, and the merge is the advisor's.
- 10 met: §9's after-merge step.
- 11 met: an invalidator covers "the human names another change".

**ADV-2026-12-05-42**
- 1 met.
- 2 met: trace.rs counts, 10 of 13.
- 3 met: R3k is gone, R1 builds the engine alone, and the reviewer reads product-ci-rust by job. §0.3 brings R3k back only if that workflow does not run.
- 4: bullets 1, 3, 4 and 5 met. Bullet 2 is not met in effect: the check it rules cannot tell anything apart (E-1).
- 5 met by eye: the fence starts with one space and sits before the closing mark. The script at the merge is the proof (ADV-2026-12-06-16 item 2).
- 6 met: the visible words are main's.
- 7 met by this gate: the per-step reads are below, and the predictions are in Amendment 1.
- 8 met: §6.1 requires D: above 40,960 MB at every boundary. The two placeholders are copied by script, with their sources named in §2.3. The ignore text equals the branch's sixteen attributes. The timestamp equals main's T-D in FIX `the declared-identity test` (`IdentityDeclaration::new("year", "test", "2026-12-03T00:00:00Z")`).
- 9 met (check 9).
- 10 met: the header line on the 4c949646 reads.
- 11: met by main's ledger commit 92adec75, which I did not read.
- 12 met.
- 13 met.

**ADV-2026-12-06-16**
- 1 met. This is the advisor's own finding, and the form's header records it.
- 2 met by eye. The comparison by script is at the merge.
- 3 met: §0.5's lead. The quotation is byte-equal to the human's message before block (vi), item 3, first bullet; I checked it against the filed directive.
- 4 met: node, then commit, then gates.

## Check 3: §0.1 to §0.5 against the branch
- §0.1 confirmed. In the branch's engine/src, every `read_parquet(` line is one of three things: S1 to S8, a comment line (dataset.rs, layout.rs, stream.rs, trace.rs), or a line inside a column-0 `mod tests` (dataset.rs, pool.rs, stream.rs). trace.rs is one line shorter than FIX's, which fits the claim that only `CANCELLATION_REQUESTED`'s doc differs.
- §0.2 confirmed. On the branch, `admit_identity`'s declared arm refuses with `IdentityUnusable`, detail "the file has no such column". `write_source` creates its parent folder. `IdentityDeclaration` (pub fields, `new`) and `PoolConfig` are re-exported at the crate root (engine/src/lib.rs `pub use identity::…`, `pub use pool::…`), so §2.3's two imports resolve.
- §0.3 confirmed. These run on `pull_request` with no branch filter, and their path filters match the piece: product-ci-rust, product-ci-shell, governance-ci (`**/*.rs`), rust-fmt, dco, exposure-scan and ported-notices. The others do not run.
- §0.4 confirmed. The pinned tests in the Owner's index are unchanged, `SQL_PREPARED` is not pinned, and Declared limits does not list 85.
- §0.5 confirmed: `POLYGONS_100K` is an absolute path into C:\dev\spatial-ide\target on Windows. I did not read the "note 4" of the fix's build-gate report.

## Check 4: what a bare start writes
**Under the `LOCALAPPDATA` scratch folder: nothing, by the branch's code.**
- frontends/shell/src-tauri/src/lib.rs `run` → `setup` calls `default_root()` and `projects_root()`, which only compute paths.
- `StepRecorder::new` and `Projects::new` (kernel/src/project/mod.rs) only store fields.
- `spatial-ide\sessions\` is first made by `StepRecorder::create` (`create_dir_all(&self.root)`, then `create_dir` of `unsaved-<hex>`), and only at the first `record_step`. The shell sends that after a committed filter or style change (App.tsx `stepQueue`, `filter.apply`).
- `spatial-ide\projects\` is made only at a save.
- The audit log (`resolve_log_path`) is written only at a publish.
- `spatial-ide\tiers\` is made only by `tier_directory` inside `build_tiers`, which has no product caller.
- At a normal exit, `end_session` removes only the records that run made.

**Elsewhere:**
- The session log: `SessionLog::open` (state.rs) runs `create_dir_all` on `app_log_dir()` and opens `session-<epoch>.log` there. The form puts that under <profile>\AppData\Local\dev.spatialide.shell\logs, through the known-folder API, citing main's e2e README; I did not read that README.
- The WebView2 profile: lib.rs sets no `data_directory`, so Tauri's default applies. I did not read it, because the vendor source is outside my limits. It is a lead that this also lands under the identifier's folder outside the scratch folder.
- The harness writes e2e\out\tauri.e2e.conf.json, app.log and the render-trace ledger inside the branch's checkout.
- A lead from npm's known behaviour, not from code read: `npx` and `npm run`, started with `LOCALAPPDATA` set, may create `npm-cache` (with `_logs`) under the scratch folder. That is the harness, not the app.

## Check 5: the engine/tests/common/mod.rs difference
**No.** It does not change what the branch's tests write in the main checkout's target or its fixtures folder.
- The whole difference is in `take_folder_and_sweep`: it is `pub` in FIX, and FIX removes a lock file only once its folder is gone. That accounts for 5 lines removed and 11 added, which is the advisor's 16.
- That function works under `CARGO_TARGET_TMPDIR`\lod-tier-runs, which is the piece's own target.
- `POLYGONS_100K` and `polygons_100k()` are the same line for line in both trees. Both may regenerate the shared fixture, as main does.
- T-D writes under the checkout's own target\fixtures\lod-tier-builder (`scratch_dir`).

## Check 6: does an assertion rest on the session log?
**No.**
- In regression.mjs, `newestSessionLogPath` is called once, in `stepFind`. Its result reaches only `settledUnmintedTilesSince`, which settles at once on null, and from there only `unminted`.
- `unminted` is read only into `unmintedText` inside the `observed` string. No `failures.push` branch reads it.
- lib.mjs reads no session log.

## Check 7: R6's suite
`npm run e2e:regression` is confirmed. package.json maps it to `node e2e/regression.mjs`. It is the suite ADV-2026-12-05-32 item 8 names, and it opens eight fixtures through the app's real open path. The fix's R6 ran this suite: 17 PASS steps and NET' as INFO.

## Check 8: Governance CI on a release base
Both jobs run, because `**/*.rs` matches. On a PR the steps read the merge ref's tree.

The piece touches nothing these steps read except Rust sources and KNOWN-LIMITATIONS.md. It adds no rooted `path:line` token: the nine lines and T-D name paths with no line.

| Step | Runs | What it reads | Can it be green |
|---|---|---|---|
| node --test | yes | the base's scripts | yes |
| verify:cites | yes | the tree and the legacy list's first-parent history, never origin/main | yes |
| verify:quotes | yes | the base's preregistrations, ADRs, AI_DEVELOPMENT.md and agent files (none touched) | yes |
| verify:test-claims | yes | the base's claim files, and origin/main for conditions (e) and (f3); no test is removed | yes |
| verify:plan | yes | the base's PLAN.yaml against origin/main and the live PR states | cannot say by reading: `verifyNotDoneEvidenceNotMerged` fails a non-done node whose {pr} has merged since the cut, which would be a base reason |
| buildHealth | yes | the API, writing to RUNNER_TEMP | yes |
| queue drift | yes | the base's PLAN | yes |
| site drift | yes | the base's PLAN | yes |
| MOVED.tsv | yes | the commits MOVED.tsv names | yes |
| forms-layout | yes | form files (no form added) | yes |
| cfg-boundary | yes | product sources only; the new `cfg_attr` is under engine/tests, which is excluded | yes |

No step needs a workflow change because of the piece. Whether verify:plan is green on the base alone is not established: the architect's read of 2026-11-26 leaves it open in rows 1, 12 and 13. Per-step predictions are in Amendment 1.

## Check 9: product callers of the tier builder
There is none. kernel/src/skp.rs calls `spatial_engine::lod::build_tiers` only inside `mod tests`, and its comment in `error_of`'s `LodRefused` arm says nothing on the control plane calls it. engine/src/lib.rs's doc says no SKP command calls `build_tiers`. frontends/shell/src-tauri has no hit. `tier_directory` is private to lod.rs.

## Check 10: a red Rust workspace run against §9
§9 as committed covers only "a job red for a reason of the base". It does not cover two cases:
- a red on one system that is the piece's own, or that cannot be attributed;
- whether R3k returns when the run happened but was red (ADV-2026-12-05-42 item 3 brings R3k back only if the run "does not run").

It also does not say who decides whether a red is the base's or the piece's. **A ruling is needed: to the advisor (E-3).**

## Check 11: §4 to §8
- **Predictions:**
  - M6's red list including T-D is correct, but T-D's comment misstates how it fails (D-1).
  - R6 has no prediction, and neither does the listing of the scratch folder after the run. Both are added in Amendment 1 (E-2).
  - Governance CI per step is added in Amendment 1.
  - No prediction is meetable after an outcome is seen, once these are fixed.
- **Machine rules:** met. The runs are in a shared hold, the target is the piece's own on D:, TMP and TEMP are on the same volume, and the sitting folder is excluded.
- **D: above 40,960 MB:** the requirement holds and is enforceable. The figure is implied rather than stated: 40,960 + 6,058 + 7,378 = 54,396 MB is needed before R1, against 51,915 at the commit. R2 and R4 have no filed drop (D-3).
- **§7:** I could not check FIX's numstat, because I ran no git. The arithmetic from the fix form's Amendment 5 (701 lines over 13 files) is correct: 701 − 6 + 9 − 13 − 82 + 40 = 649. The ceiling of 800 leaves 151 lines of headroom.
- **§8:** items 1 to 15 are each enforceable by the diff, T-SCAN, the merge script or the tester's report. Item 13's "what the architect's form gate names" is now an empty set, which is E-1.

## Check 12: the constitution
- docs/01 principle 8 (no black boxes): the fix removes a silent replacement of values.
- docs/01 principle 7: the open stays cancellable (`open_cancellable`).
- docs/02 and docs/10: the change is engine-only. No protocol, wire or MCP change, and `read_parquet_file_only` is `pub(crate)` with no new public item (§8 item 3).
- ADR-004: the data plane is untouched.
- ADR-006: an open is a pure read, and the refusal mutates no workspace and has no side effect.
- Seams: T-D consumes the existing public API, whose shape I read.

## Check 13: posture
Posture (a): changes nothing. docs/09 (read whole on the branch) says nothing of the FROM. Its predicate-admission paragraph (statically linked parser, no runtime extension fetch) is untouched. The statement a filter is composed into (`Dataset::build_sql`, S5) takes its FROM from `read_parquet_file_only("?")`, with the path bound as a parameter. The filter still goes only into the WHERE clause, over the file's own columns. The campaign oracle's FROM rule changes, as in the fix, from exactly `read_parquet(?)` to exactly `read_parquet(?, hive_partitioning = 0)`, two children and an integer 0. That is no looser.
Posture (b): changes nothing. The data plane's token and origin admission (ADR-019, ADR-020) is untouched. Nothing under protocol/ or frontends/ changes.
Posture (c): changes nothing. There is no command, capability or capabilities/ change (§8 item 6). The new refusal reaches the user through the existing `error_of` arm for `InternalInconsistency`.

## Findings

**C-1 (Correctness, must fix before code, words only in the form): T-D's drafted text fails rust-fmt if copied as written.**
- §2.3 has the worker copy from the form. The drafted `#[cfg_attr(not(windows), ignore = "…")]` sits on one line of well over 100 columns.
- The branch's sixteen attributes and main's T-D use rustfmt's four-line form (branch lod_tier_builder.rs, e.g. the attribute above `fn` T1). So §2.3's "byte for byte" is untrue of its own draft.
- The `rings` chain is also not in the layout main's identical `identity_source` has.
- rust-fmt.yml runs on this PR (`**/*.rs`).
- The fix is Amendment 1, items 3 and 4.

**E-1 (Evidence, to the advisor, not a choice between readings): §6.2 condition 1's warm-up check cannot tell anything apart.**
- A bare start writes nothing under the scratch folder (check 4). So "the scratch folder holds what the gate names" is met whether or not `LOCALAPPDATA` reached the app.
- npm's own `npm-cache` may stand there and could be misread as the app's.
- The first app write under the variable is FIND''s recorded `filter.apply`, which happens mid-suite. If the variable did not reach the app, that write lands in the app's own store, the thing ADV-2026-12-05-32 item 8 forbids.
- Readings, none chosen: (i) the bare start stays the check, as ruled; (ii) the warm-up makes the app write under the variable (one recorded filter) and is listed before the suite starts; (iii) the listing after the run is the proof, accepting the exposure.
- A related point: the WebView2 profile folder (check 4) is not covered by ADV-2026-12-05-42 item 4's acceptance, which names only the session log.

**E-2 (Evidence, fixed by Amendment 1 item 5, before R6): R6 and the post-run listing have no prediction, and the suite's app is left running.**
- regression.mjs `main` leaves the app up ("stays RUNNING").
- The listing depends on how the app is stopped. A normal exit runs `end_session`, which deletes the records. A `taskkill /F` does not.
- The form does not say who stops the app, or when relative to the listing. §8 item 13 depends on that.

**E-3 (Evidence, to the advisor):** check 10.

**D-1 (Documentation, words only, must fix before code because the worker copies them; not the human's wording; main's T-D has the same sentence, a lead for main's docs lane):**
- T-D's "→ the open succeeds and this test fails" is untrue at the head.
- In FIX `open_inner`, `probe_schema`, then `read_file_names` and `check_names_align` run before `admit_identity`.
- Under M6 the `year=2024` folder adds a fourth resident field against the footer's three (`write_source`: id, bbox, geometry). `check_names_align` (`m != n`) refuses with `InternalInconsistency`, and T-D fails at its `Err(other)` arm.
- Clause check of the new words:
  - "read as a fourth column": this rests on the fix's probe reports, cited in item 85's comment, which show that a non-column key folder added a column before the fix;
  - "`check_names_align` refuses … `InternalInconsistency`": `check_names_align` in FIX dataset.rs;
  - "before the identity is read": the call order in `open_inner`;
  - "fails at its `Err(other)` arm": the T-D match.
- R4's observation of M6 at the head confirms it. If R4 shows another failure, its recorded text wins.

**D-2 (Documentation):** §2.3 says "bytes", which is unproven. Parquet's metadata can differ between builds. "Content" is what reading shows.

**D-3 (Documentation):** the §6.1 figure is implied, not stated (see Amendment 1 item 6).

## Amendment 1, the whole text (to the advisor before any commit, ADV-2026-11-27-10 item 2)

```
### Amendment 1 — the architect's form gate, attempt 1, at d4bf02f0 (before code)

1. §2.3. Old: `bytes through the branch's own` New: `content through the branch's own`

2. §2.3, T-D's drafted text. Old:
// `engine/src/dataset.rs` → the open succeeds and this test fails.
New:
// `engine/src/dataset.rs` → the folder's `year` is read as a fourth column, so
// `check_names_align` refuses the open as `InternalInconsistency` before the identity is read,
// and this test fails at its `Err(other)` arm.

3. §2.3, T-D's drafted text. Old:
#[cfg_attr(not(windows), ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)")]
New:
#[cfg_attr(
    not(windows),
    ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
)]

4. §2.3. Old: `- One test is appended after `the_second_run_half_of_the_two_runs_test`. Drafted text follows.` New: `- One test is appended after `the_second_run_half_of_the_two_runs_test`. Drafted text follows. Its tokens bind; its layout is what `cargo fmt` gives it (rust-fmt.yml checks the file), so the worker runs `cargo fmt` after copying and changes nothing else.`

5. §5. Old: `- Governance CI: one prediction for each step of governance-ci.yml, added to this section by an amendment after the architect's form gate has read each step against a release base (ADV-2026-12-05-42 item 7). None is made before that amendment.`
New:
- Governance CI (governance-ci.yml on the merge ref; both jobs run, the PR touching `**/*.rs`). The piece changes no file these steps read but Rust sources and KNOWN-LIMITATIONS.md, and adds no rooted path:line token, preregistration, ADR, PLAN, queue, site, MOVED or form file. Predicted green: node --test; verify:cites; verify:quotes; verify:test-claims; buildHealth smoke; the queue drift check; the site drift check; the MOVED.tsv check; forms-layout; cfg-boundary. verify:plan: not predicted, since it reads the base's PLAN.yaml against live PR states and origin/main. A red whose log names only files and nodes the piece does not touch is a base reason and goes to the advisor with its log lines (§9); a red naming a file the piece touches is the piece's and is a result.
- R6: `npm run e2e:regression` exits 0; A1', A3', A4', A5'/A6', A7', A8', A9', K6, K7, CURSOR', FIND', MP', PT', LN', B2'/B3', ABSENTCRS' and C2'/C3' PASS (17); NET' INFO; FIND''s observed text holds §6.2's session-log note.
- The listing after R6, taken while the suite's app is still running and before it is stopped: under the scratch folder, `spatial-ide\sessions\` with at least one `unsaved-<hex>\` folder holding `history.jsonl` and `locations.json` (FIND''s filter, recorded by `StepRecorder::record_step`); no `spatial-ide\projects`, `spatial-ide\audit` or `spatial-ide\tiers`. A name npm makes there (`npm-cache`) is the harness's and is reported as such. The app is then stopped by killing its process tree.

6. §6.1. Old: `The free space the tester reads before the first run, minus the drops above as they fall, stays above 40,960 MB.` New: `The free space the tester reads before the first run, minus the drops above as they fall, stays above 40,960 MB: with the filed drops (6,058 MB and 7,378 MB) that is at least 54,396 MB before R1. R2 and R4 have no filed drop; the df after each run catches them.`
```

Each Old occurs once in the form, checked by search. Item 5's listing words assume E-1 is answered by reading (ii) or (iii), or that the advisor keeps the listing as a separate step. If the advisor rules otherwise, item 5's third bullet follows that ruling.

## Files read
**MAIN (D:/wt/read-1206c):**
- the form, whole;
- the state/directives files of ADV-2026-12-05-32, -33, -37 and -42, ADV-2026-12-06-16, and the human's message before block (vi);
- AUTONOMY §21 to §21c;
- docs/PREREGISTRATION-TEMPLATE.md (classes, Round 25);
- the fix's form (§2, §4, §6 to §9, Amendments 3 to 6);
- state/consults/2026-11-26-release-v0-2-what-assumes-main-scripts-hooks-workflows-architect-read.md;
- ADV-2026-11-16-06 item 2.

**BRANCH (D:/wt/read-1205r):**
- engine/src: dataset.rs (S1 to S4, `check_names_align`, `admit_identity`, `open_cancellable`), index.rs, layout.rs, pool.rs, stream.rs, trace.rs (the `read_parquet(` lines), identity.rs, error.rs (variants), lib.rs (re-exports), app_dirs.rs, lod.rs (`tier_directory`);
- engine/tests: lod_tier_builder.rs, common/mod.rs, admission_property_campaign.rs (grep), covering_case_collision.rs;
- engine/README.md (Owner's index);
- workflows: product-ci-rust, governance-ci (whole), product-ci-shell, rust-fmt, dco, exposure-scan, ported-notices;
- scripts/plan: verify.mjs, verify-cites, verify-quotes, verify-test-claims, cfg-boundary, buildHealth, moved-map (as summarized);
- kernel/src: permission/audit/log.rs, project/store.rs, project/mod.rs (`Projects::new`), session_history.rs (`default_root`, `new`, `end_session`, `create`), skp.rs (grep, test-module bounds, the `LodRefused` comment);
- frontends/shell/src-tauri/src: lib.rs (`run`/`setup`), state.rs (`SessionLog::open`);
- frontends/shell/src: App.tsx (`stepQueue`), workspace/stepRecorder.ts (grep);
- frontends/shell/e2e: lib.mjs (`attachOrLaunch`), regression.mjs (top, `stepFind` and helpers, `main`);
- frontends/shell/package.json;
- docs/09 whole, and docs/01's principles and derived rules.

**FIX (D:/wt/read-1205s):**
- engine/src/dataset.rs (`open_inner` order, `check_names_align`, `read_parquet_file_only` callers);
- engine/tests/lod_tier_builder.rs (T-D, `identity_source`, `dense_circle`);
- engine/tests/common/mod.rs;
- engine/tests/admission_property_campaign.rs (grep).

**Named but not read:**
- lead-data's draft: the form and ADV-2026-12-06-16 stand for it;
- the fix's build-gate report at 4a099740, the build worker report and the R6 tester report: the form cites them only for times and space, not as evidence I weigh;
- main's e2e README scratch-store section: the form paraphrases it, and the claim is marked as theirs;
- ADR-019, ADR-020, ADR-004, ADR-006 and docs/02 full text: judged from the constitution digest and docs/01 derived rules, because the piece touches none of their surfaces;
- the Tauri, WebView2 and npm sources: they are under the cargo registry or the system, outside the limits;
- FIX's numstat: I ran no git, and the limits forbid commands.

REPORT PATH: state/consults/gates/2026-12-06-v0-2-open-path-hive-key-and-footer-column-fix-form-gate-architect.md

No call was refused.
