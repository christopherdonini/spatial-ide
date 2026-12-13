# The identity route: the commit of Amendment 22 (row S-5) and main merged in, the worker's report

*Filed by the custodian. The report of the worker (Sonnet) that made the commit of Amendment 22 and merged main in; by the facts script its first call was at 2026-12-10T09:03:14.871Z and its last at 2026-12-10T10:32:38.588Z, on claude-sonnet-5-5 alone, its calls Bash 178, Write 16, Edit 4, Read 2, SubagentHandback 1; the 89 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its final message names the main checkout, saying what it read. Received before 2026-12-10T10:33:30Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13562 bytes, sha256 417a33597a36a9a003bf58548e67a11aeeb4cac944e820c9c65662df1d118b56). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check, by git: the merge's tree is the tree that git's own merge of its two parents gives, and the count from main is as the report says. The report's note for the reviewer is a question of the narrow read.*

---

ROW S-5 AND MAIN IN: PUSHED abd8fd4d6a4e9188a3bd1b7b259cd4b528591b29; mutations as predicted: 3 of 3; main at 7214196d941ade8e09ee20a83d48757ef88f271c; conflicts: none; count +912/-181 over 44 files; OPEN: see the list under "Departures" and the "For the reviewer" note (the new condition and main's comment on the partitioned code)

(All paths below are under D:/wt-data/idr-s5-1210/w unless given. "w-NN" are file stems there.)

## Step 1: the commit 05da6e576b0ac54541b0b137c0e5d8809d8be248

Condition as committed (AdmissionPanel.tsx, refused arm of runAdmitPath, the line `const priorFamily = ...` replaced). VERBATIM:
```
      // A declaration from the session-tier offer is an `opening` that holds `resume`, with the declaration in the run's options. The offer goes with the admission, so such a run refused with a code that starts no family of its own (`engine.query` is the case) keeps the identity form: it is how the user declares again.
      const fromOffer = prev.kind === "opening" && prev.resume !== undefined && options.identity !== undefined && options.identity !== null;
      const priorFamily: FormFamily = prev.kind === "refused" && prev.path === path ? prev.formFamily : fromOffer ? "identity" : null;
```
Two clauses: `resume` held, and a declaration in the options (identity neither undefined nor null), on the `opening` state. nextFormFamily and the reopen line are untouched. The comment does not say anybody has seen such a refusal.

Test: one new `it` at the end of AdmissionPanel.test.ts, named "a declaration from the offer that is refused with a code of no family keeps the identity form", cases (i) (ii) (iii) as in Amendment 22 item 4, each refused with `engine.query`; (ii) also asserts in flight that the state is `opening` holding an `admitted` resume. Predictions copied from Amendment 22 item 4 into w-predictions.md before the first run (sha256 288f71a9a2252f2da68c65d10d6a3866cf1b1edb9479cad62da72696420fcac4, made read-only, unedited).

Red first (w-03-red.log, code as at 50a6b0f5, 1 failed of 41 selected): `AssertionError: (i) family: expected null to be 'identity' // Object.is equality`. As predicted. Green with the condition (w-05-green.log): 1 passed.

Mutations, each alone from a saved patch (w-06-M-S5a/b/c.patch), the one test by exact name, reversed by `git apply -R`, cmp against a saved copy (PRE-CMP-OK and POST-CMP-OK in each log w-10-M-S5a/b/c.log). All three as predicted:
- M-S5a, whole condition removed: failed (i). `AssertionError: (i) family: expected null to be 'identity' // Object.is equality`
- M-S5b, declaration clause removed: failed (ii), (i) passed. `AssertionError: (ii) family: expected 'identity' to be null`
- M-S5c, `resume` clause removed: failed (iii), (i) and (ii) passed. `AssertionError: (iii) family: expected 'identity' to be null`
Each is recorded at the test as a RECORDED MUTATIONS line plus three OBSERVED lines ("OBSERVED 2026-12-10 on the uncommitted tree over 50a6b0f50830ad44d533fed6d8acec914b11f45e, M-S5x: FAILED -- ..."), written by w-14-observed.mjs from the logs.

The four pairs, by w-04-pairs.mjs taking each Old/New from ref/adv-16.md (8 fenced blocks); log w-07-pairs.log:
- pair 1 KNOWN-LIMITATIONS.md (F-1): Old 1 -> 0; New 0 -> 1
- pair 2 KNOWN-LIMITATIONS.md (F-1, comment): Old 1 -> 0; New 0 -> 1
- pair 3 AdmissionPanel.tsx (F-2, resume doc): Old 1 -> 0; New 0 -> 1
- pair 4 AdmissionPanel.tsx (F-2, cancelled arm comment): Old 1 -> 0; New 0 -> 1
My condition's comment contains none of the Old strings.

Numstat for the commit (git diff --numstat, w-... checked before the commit) against Amendment 22 item 5: product 5 added / 3 removed (figure 14/6); test 41 added / 0 removed (figure 90/0); KNOWN-LIMITATIONS.md 2 / 2 (figure 2/2). Under or at each figure; no assertion trimmed. (I wrote a shorter test than the figure allows.)

Green on the final text, before the commit, in D:/wt/idr/frontends/shell:
- `npm run typecheck` (w-17-typecheck.log): RC 0.
- whole vitest suite `npm exec -- vitest run` (w-18-vitest.log), 10:10:33Z to 09:11:48Z clock of log (start 10:10:35 local): 132 files passed, 1684 tests passed, 0 failed, RC 0.
No `npm run build` was run for step 1; the typecheck's pretypecheck builds the viewer and notice and dist already existed, and the suite passed.

Commit: `fix: the identity form stays when a declaration from the offer is refused with a code of no family`, three files (KNOWN-LIMITATIONS.md, AdmissionPanel.test.ts, AdmissionPanel.tsx), added by name, `git commit -s -F w-11-commit1-msg.txt`. Its body names Amendment 22 and ADV-2026-12-10-16 and says no run of the real app shows such a refusal.

## Step 2: main merged in

- `git fetch origin`; origin/main was 7214196d941ade8e09ee20a83d48757ef88f271c at the merge. (After the push my later `git rev-parse` showed origin/main at 7e6b769759672040e3475b99c376291fcf35387c, which holds M; someone else's fetch or push in the shared repository moved it. I merged M, not that commit.)
- `git merge --no-ff --no-commit 7214196d...`: "Automatic merge went well"; no conflicts, no unmerged paths. Merge base d6c2daf69eb500027197945f5a4302f0508e0f69. Merged tree 9ddf6ad2914248690cbd1d0791f16e0fe27d28d1.
- Checks (script w-12-merge-checks.sh, full log w-13-merge-checks.log, run before the merge commit):
  - A1, conflict-marker lines added against M: 0.
  - A2, marker lines in the tree vs M: 1 file each, identical per-file counts (MARKERS-EQUAL).
  - B, the 55 files the piece changes (base to 05da6e57), M-to-merged diff vs the piece's own diff as sorted sets of added/removed lines: they are equal in 38 files and DIFFER in 17. In 16 of the 17 the M-to-merged diff has NO line that the piece's diff lacks; the piece's diff has lines the merge does not add, because M already has them (the piece's earlier work on this lineage already reached main with PR 372, or main's side changed the same text): KNOWN-LIMITATIONS.md (19 lines only in the piece's diff), engine/src/error.rs (13), frontends/shell/MANUAL-WALKTHROUGH.md (2), frontends/shell/e2e/README.md (2), frontends/shell/e2e/colour-refill.mjs (36), frontends/shell/src/App.tsx (2), admission/admitDataset.ts (34), admission/formatRefusal.test.ts (34), admission/formatRefusal.ts (30), canvas/WorkingCanvas.test.ts (2), canvas/WorkingCanvas.tsx (8), project/openProject.test.ts (85), project/openProject.ts (14), residency/candidateArmSession.ts (2), kernel/tests/partitioned_refusal_offers_no_declaration.rs (86), kernel/tests/project_reopen_skp.rs (46). The 17th, admission/admitDataset.test.ts, has 27 lines only in the piece's diff (main's two new tests on describe-then-close, already at M) and 2 lines only in the M-to-merged diff: the two `-` lines `expect(invokeMock).toHaveBeenNthCalledWith(3, "close_dataset", { request: { skp: "skp/0.14", dataset: "ds_a1" } })` and the same with `ds_a2`, which the merge turns to `skp/0.15` (the piece's wire bump applied cleanly to main's new lines). Exact line lists are in w-13-merge-checks.log.
  - C, files both sides changed since the base (19): KNOWN-LIMITATIONS.md, engine/src/error.rs, frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/e2e/README.md, frontends/shell/e2e/colour-refill.mjs, frontends/shell/src/App.tsx, admission/AdmissionPanel.tsx, admission/RefusalBlock.test.tsx, admission/admitDataset.test.ts, admission/admitDataset.ts, admission/formatRefusal.test.ts, admission/formatRefusal.ts, canvas/WorkingCanvas.test.ts, canvas/WorkingCanvas.tsx, project/openProject.test.ts, project/openProject.ts, residency/candidateArmSession.ts, kernel/tests/partitioned_refusal_offers_no_declaration.rs, kernel/tests/project_reopen_skp.rs. Main changed 1259 files since the base, the piece 55.
  - D, main's side in the admission, kernel and engine folders, one line each: AdmissionPanel.tsx, one line, `atOpen` added to `<RefusalBlock .../>` (the piece's tests and `DECLARE-SESSION'` do not rest on it); RefusalBlock.test.tsx +58/-1 (its new tests for that prop; three lines still write skp/0.14, left as told, typecheck and the suite pass); admitDataset.ts `describeOpened` sends close_dataset when a describe fails after open (stub-admit tests of S-4/S-5 do not touch it; `DECLARE-SESSION'` not run); admitDataset.test.ts +34 (those tests); formatRefusal.ts / formatRefusal.test.ts new wording and comment for `engine.identity_ordinal_partitioned_unsupported` (neither S-5 nor DECLARE-SESSION' uses that code); engine/src/error.rs doc and Display text of the same code; kernel/tests/partitioned_refusal_offers_no_declaration.rs (+99, a new test) and kernel/tests/project_reopen_skp.rs (+44/-4): neither rests on S-5; the e2e step `DECLARE-SESSION'` was not run (no app).
- Merge commit abd8fd4d6a4e9188a3bd1b7b259cd4b528591b29, message as given plus the two trailer lines, `-s -F w-19-merge-msg.txt`. Parents: 05da6e576b0ac54541b0b137c0e5d8809d8be248 (step 1) and 7214196d941ade8e09ee20a83d48757ef88f271c.
- No package-lock.json changed from the base to M in renderer/bundle-viewer or frontends/shell (only frontends/shell/package.json, 2/1 lines), so no `npm ci` was run.

Green at the merge (each its own hold and log; test binaries ran from D:/wt-targets/idr\debug\deps):
- `cargo test --locked -p spatial-engine -p spatial-kernel -p spatial-skp`, w-15-cargo-a.log, 09:14:28Z to 09:55:43Z, exit 0: engine 526 passed, 0 failed, 20 ignored (57 binaries and doc-tests); kernel 538 passed, 0 failed, 48 ignored (64, bins included); skp 63 passed, 0 failed, 0 ignored (6). Totals 1127 passed, 0 failed, 68 ignored, 127 test runs. (Split by crate by my awk over the log order; the three totals add to the run's totals.)
- `cargo test --locked --manifest-path frontends/shell/src-tauri/Cargo.toml`, w-15-cargo-b.log, 10:12:19Z to 10:27:35Z, exit 0: lib 82 passed; sole_caller_scan 2 passed; main and doc-tests 0; 0 failed.
- `cargo fmt --check`, both manifests, w-15-fmt.log: both exit 0.
- frontends/shell `npm run build` (w-20-build.log, includes `tsc --noEmit`): RC 0. `npm run typecheck` (w-21-typecheck.log): RC 0. Whole vitest `npm exec -- vitest run` (w-22-vitest.log): 134 files, 1707 tests passed, 0 failed, RC 0.
- No red test anywhere.

Section 7 count, by `git diff --numstat` from M to my head (abd8fd4d): added 912, removed 181, files 44. Step 1's commit alone (05da6e57 against its parent): added 48, removed 5, files 3 (the figures above plus the 3 OBSERVED lines, the RECORDED line and the blank/comment lines of the test).

Push: `git push origin cut/identity-declaration-route-for-session-tier` once, own call, no force: 50a6b0f5..abd8fd4d. No pull request opened.

End state: HEAD abd8fd4d6a4e9188a3bd1b7b259cd4b528591b29; parents 05da6e576b0ac54541b0b137c0e5d8809d8be248 and 7214196d941ade8e09ee20a83d48757ef88f271c; origin's branch head abd8fd4d6a4e9188a3bd1b7b259cd4b528591b29 (equal, checked after a fetch); porcelain empty.

df -m at boundaries: before the red run C: 47159 MB free, D: 73786; after the first cargo run C: 47151, D: 54451; after the shell cargo run C: 47144, D: 47077; at the end C: 47140, D: 46955. Both stayed above the floors (C 40960, D 30720).

## For the reviewer (observation, not a finding I acted on)
Main's new comment in formatRefusal.ts says AdmissionPanel opens no form for `engine.identity_ordinal_partitioned_unsupported` (formFamilyForCode). With the new condition, a declaration from the session-tier offer that is refused with that code (the file moved to a bracket-named path between the offer and the click, a timing case) now keeps the identity form, because the code starts no family of its own. That is within Amendment 22's clauses as written; no test pins it and nothing was changed for it.

## Departures from the brief
- I did not read `.claude/agents/worker.md`: the brief forbids reading anything in or under C:/dev/spatial-ide, that agent file included, and I took the brief's limit over the instruction to read it.
- Commit trailers: each message ends with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and then a `Claude-Session:` line (from the harness attribution reminder), so the Co-Authored-By line is not the very last line; `-s` added the Signed-off-by line after them (not typed by me).
- Some hold calls carried a `df`, `cp`, or `git diff` in the same Bash call before the hold (the first, second and third mutation-prep calls), so those were not "one command per hold" in shape; the held command itself was single. The hold lines have no `$( )`, backtick or heredoc.
- I edited w-06-mkpatches.mjs with sed after its first run stopped (the `resume` search string stood twice in the file; nothing was written then) and re-ran it, instead of leaving it unedited.
- The step-1 suite was `npm exec -- vitest run` after `npm run typecheck`, without a separate `npm run build` (dist existed). At the merge I ran build, typecheck and the suite.
- I ran `git fetch origin` once before step 2 (to read origin/main early) and again at the merge, and once after the push. A `sleep 0` was run once by mistake; it waited no time.
- Waiting: I ended my turns after each background launch to wait for its notice (no polling loop, no sleep); a few quick log reads were made while another SpatialIDE turn held the machine for the M-S5c hold.
- One more fact: my first M-S5c hold waited about 3 minutes in the machine queue behind another SpatialIDE turn (the "G3 phase 2 host" hold); exit codes 96 to 99 never appeared.

REPORT PATH: state/consults/gates/2026-12-10-identity-declaration-route-for-session-tier-row-s-5-and-main-merged-in-worker-report.md

No call was refused.
