# e2e-launched-app-webview-data-folder: the build gate, the reviewer alone, attempt 1, at 23b3c973 (PASS WITH NOTES)

*The reviewer's build gate on the piece (node:e2e-launched-app-webview-data-folder@build-gate-reviewer), its only gate under the five-line form (`governance/forms/frontends/E2E-LAUNCHED-APP-WEBVIEW-DATA-FOLDER-PREREGISTRATION.md`), attempt 1, at the branch head 23b3c973fbb316d7063b890edf19cc46408d69b1, based on main e79f7895a6f7221daa4ada2da8358b67613ebcbf. Filed by the custodian from the reviewer's final message, below the rule, byte for byte with the two-space indent the harness adds removed (17484 bytes, sha256 9aee7b0fca7f110cdd208e56e851fe49957474deaadfaddd0a3c097a88a6d47e). The reviewer was dispatched as logged at 2026-12-04T01:50:04Z, and its message was received before 2026-12-04T01:55:53Z (date -u, the hold note). By the facts script, its records from 2026-12-04T01:50:00.283Z to 2026-12-04T01:54:50.148Z, 48 on claude-opus-5-5; its calls: Bash 44, Read 18, SubagentHandback 1. 22 of its Bash calls had the main checkout as their working folder, the harness's default for an agent; no call names the main checkout in its input (the facts give counts only). The custodian's note, not the reviewer's: its note N4 is untrue as written. At the branch head, `frontends/shell/e2e/open-fills-fit-view.mjs` imports `attachOrLaunchExe` from the harness and launches the measure build through it, so one of the five port runs uses that launcher. D1, N1, N2 and N4 went to the advisor with the port runs' request. Nothing is changed or masked.*

---

VERDICT: PASS WITH NOTES (cut/e2e-launched-app-webview-data-folder @ 23b3c973fbb316d7063b890edf19cc46408d69b1, based on main e79f7895a6f7221daa4ada2da8358b67613ebcbf). Correctness and Evidence are closed. One Documentation finding (D1) covers a clause in the advisor's README paragraph. It goes to the advisor and is not the worker's to change.

Pre-check: HEAD was 23b3c973fbb316d7063b890edf19cc46408d69b1 and the porcelain was empty, both at the start and after the restore. The form copy is 15923 bytes, sha256 b993ee26791d7c8c4200a360e2e772ed704628239a2feb40cd6bfd9b56734313, which matches the brief.

## 1. Scope
- **Changed paths.** There are three, all inside the Scope line:
  - `frontends/shell/e2e/lib.mjs`: one comment line added directly above `launchEnv` (after the existing comment, before `let launchedStore`), plus changes inside `launchEnv` only.
  - `frontends/shell/e2e/README.md`: a blank line and one paragraph appended at the end of the section `## The store of a launched app (scratch store)`, which is the file's last section.
  - `frontends/shell/e2e/scratchStore.test.mjs`: tests only.
- **Unchanged files.** package.json is unchanged. No suite file, `attachSecondApp` or second-open.mjs is in the diff.
- **Size under §21c.** By numstat: README 2+0, lib.mjs 5+1, scratchStore.test.mjs 32+4. That is 44 changed lines in 3 files, well within the 150-line and 8-file limits. The merge-base equals e79f7895, so the merged diff is this diff.

## 2. Change (1) to (5), by the code
- **(1) Kept and fresh stores.** `launchEnv` computes `web = kind === "own" ? null : join(opts.out ?? OUT_DIR, "webview")`. `OUT_DIR` is the shell's `e2e/out`, derived from lib.mjs's own location, so it is in the checkout the suite runs from. The function then runs `mkdirSync(web, { recursive: true })`, which makes the folder if absent and accepts it if present, and sets `child.WEBVIEW2_USER_DATA_FOLDER = web`. The store line appends `, its webview folder is <web>`. Met.
- **(2) Own store.** `web` is null, so nothing is set and no folder is made. `child = { ...env }` carries an inherited value through. Met.
- **(3) No change to process.env or the `env` argument.** Only the `child` copy is written. Met.
- **(4) No removal.** lib.mjs has no `rmSync`, `rmdirSync` or `unlinkSync` (grep exit 1, no match). Met.
- **(5) The README paragraph.** Byte-identical; see check 3. Met.
- **Real callers.** `attachOrLaunch` and `attachOrLaunchExe` each call `launchEnv()` only on the launch path, after the attach probe has returned, and spawn with `env: appEnv`. The existing test `the_launcher_gives_the_app_the_chosen_store_and_leaves_the_environment` asserts both shapes appear twice. So every kept-store and fresh-store launch by either launcher carries the folder.
- **New folders made.** `launchEnv` has no other product caller: grep finds it only in lib.mjs and scratchStore.test.mjs. Both launchers already made `OUT_DIR`: `attachOrLaunch` through `writeConfigOverlay`, and `attachOrLaunchExe` directly. The only new folder is `e2e/out/webview` on a kept or fresh launch, which is what the form intends. In `attachOrLaunchExe` the exe-existence check still runs before `launchEnv`, so a missing exe makes no folder.
- **Untouched paths.** `attachSecondApp` still builds its own env from `process.env` with its own `WEBVIEW2_USER_DATA_FOLDER: dataFolder`, so app B is untouched. No suite parses the store line (grep for "store is" found only comments).

## 3. The README paragraph, by script (g-01)
Each text was taken as the lines between its fence lines, joined with LF, plus a final LF.
- Form section 3 fence text: 814 bytes, sha256 144026c8763c3ce7e2fa0cbe2258333218767e08521f7a171f3338aacb3c93eb.
- ADV-2026-12-03-06 item 5 fence text: 814 bytes, sha256 144026c8763c3ce7e2fa0cbe2258333218767e08521f7a171f3338aacb3c93eb.
- README last paragraph at head: 814 bytes, sha256 144026c8763c3ce7e2fa0cbe2258333218767e08521f7a171f3338aacb3c93eb.
- All three are equal. The head's section equals the base's section plus one blank line plus the paragraph. Everything before the section is unchanged from base. The file is LF-only, has no CR, and ends with LF.

## 4. The tests
- **Names and what they test.**
  - `a_fresh_store_launch_uses_the_checkouts_webview_folder` asserts that the variable equals `join(OUT, "webview")` and that the folder exists.
  - `a_kept_store_launch_uses_the_same_webview_folder` asserts that a kept launch's value equals a fresh launch's value (see note N1).
  - `the_own_store_launch_sets_no_webview_folder` asserts that no variable is set, and that an inherited value passes through (see note N2).
  - `the_launch_leaves_process_env_unchanged` asserts that `process.env` (compared as a JSON snapshot) and the `env` argument are unchanged.
- **Temp folders, no app.** Every `launchEnv` call in the file passes `tmp: base, out: OUT`. `base` is made by `mkdtempSync` under the temp folder, and `OUT` sits under `base`. `base` is removed in `test.after`. No app is launched.
- **Writes under the checkout's e2e/out.** None: every call passes `out`, and `storeForLaunch` calls never touch out.
- **My run at head** (g-02): `timeout 120 node --test e2e/scratchStore.test.mjs` from frontends/shell. Exit 0, 16 tests, 16 passed, 0 failed. `frontends/shell/e2e/out` did not exist before or after, so no `webview` folder is there. My TMP was empty after the run.
- **node --check** of e2e/lib.mjs and e2e/scratchStore.test.mjs: both exit 0.

## 5. The mutation, re-observed
- **Copy.** I copied lib.mjs to D:/wt-data/webview-gate/g-03-lib.head.mjs. Both sha256 were ad8e90d2ccf01146b0105911a70abedc41fa174829d945abde3df7850058b5fa, and the blob was 72f9a754.
- **Mutation.** One anchored `node -e` command. It counts occurrences of the line `  if (web) child.WEBVIEW2_USER_DATA_FOLDER = web;` and exits 3 unless there is exactly one. It replaced that line with `  if (web && kind !== "fresh") child.WEBVIEW2_USER_DATA_FOLDER = web;`. Exit 0, one occurrence, mutant sha256 eeff6986fd7ee43d34647d17daef1428a0815d7b3776fedb91a55509c004b523. git diff showed exactly a 1+/1- change in lib.mjs.
- **Run** (g-04): exit 1, 16 tests, 14 passed, 2 failed.
  - The other 14 tests passed.
  - `a_fresh_store_launch_uses_the_checkouts_webview_folder` failed at its own first `assert.equal`: actual undefined, expected `<tmp>\spatial-scratch-test-…\out\webview`. This is the failure the form names.
  - `a_kept_store_launch_uses_the_same_webview_folder` also failed, at its `assert.equal`: the kept value was the folder, the fresh value was undefined.
- **Restore.** I copied lib.mjs back with cp. Its sha256 is ad8e90d2…b5fa again, its blob is 72f9a754 again (equal to HEAD's), and the porcelain is empty (0 lines).
- **Against w-08-mut.log.** The worker's w-07-mutate.mjs makes the same replacement with the same exactly-once anchor. w-08 shows the same result: 14 pass, 2 fail, the same two tests at the same assertions. They agree. The worker's w-06 copy equals the head's lib.mjs (sha256 ad8e90d2…b5fa).

## 6. The worker's runs (read only)
- **w-05-rc.txt** holds `0` and a newline.
- **w-05-verify.log** is `npm run verify`, an `&&` chain whose last step is `test:scratch-store`. The log ends with that node test's summary (16 passed, 0 failed), not with vitest's. The vitest summary appears mid-log at the `npm run test` step: Test Files 126 passed (126), Tests 1607 passed (1607). The two other node summaries read 76 passed / 0 failed and 30 passed / 0 failed. Because of the `&&` chain, reaching the last step means every earlier step exited 0. The w-05 files are timed 02:46:11; the commit is at 02:47:41, and the w-06 copy equals the head lib.mjs.
- **w-09-cites.log** ends with `verify:cites PASS — every rooted (in-tree) path:line reference across 4440 file(s) resolves. (411 loose reference(s) advised above.)`. The advised items are pre-existing references in other drafts; none is in this diff.

## 7. The posture
Posture (a): changes nothing. docs/09 covers network grants, capability grants, credential handling, the loopback data-plane socket's token and Origin admission, predicate admission and telemetry. The diff is test-harness code that sets one environment variable on a launched child and makes one folder under the gitignored `e2e/out` (`frontends/shell/.gitignore` has `e2e/out/`). It touches none of those.
Posture (b): changes nothing. Under ADR-020 and ADR-019 the data plane admits a consumer by a per-session token, an exact-match Origin, and a control-plane-minted ticket. The WebView2 user data folder changes neither the page's origin (it comes from the page URL, `http://localhost:5180` under dev) nor the token or ticket path. No kernel or protocol file is in the diff.
Posture (c): changes nothing. No file under `frontends/shell/src-tauri/` is in the diff. `capabilities/default.json` still grants core:default, opener:default and dialog:default to the window "main". No command is added or changed.

## Findings

**Correctness:** none.

**Evidence:** none. The form's mutation was re-observed and matches the worker's log. All four rule tests exist, pass at head, and use only temp folders.

**Architecture:** none.

**D1. Documentation: one clause of the advisor's README paragraph, in `frontends/shell/e2e/README.md`, section "The store of a launched app (scratch store)", last paragraph. Words only.**
- **The problem.** The paragraph's third sentence (paraphrase) says that on the user's own store the harness sets no folder and the webview's data stays in Tauri's default `EBWebView` folder. The first half is true. The second half fails when the command itself sets `WEBVIEW2_USER_DATA_FOLDER`.
- **Why it fails.** `launchEnv` passes an inherited value through on the own store, as Change (2) requires and `the_own_store_launch_sets_no_webview_folder` asserts. WebView2 then uses that folder: F3 records that the variable takes effect for this exe.
- **Reachability.** Ordinary use reaches this case: a shell with the variable set, and no dev-only switch.
- **Whose words.** The words are the advisor's, under the delegation, and not the human's. ADV-2026-12-03-06 item 5 says a clause the code does not meet goes to the advisor, and ADV-2026-12-04-04 item 8 has the advisor compare the paragraph with the fence at the merge check.
- **What to do.** This must reach the advisor before the merge. The worker does not change the paragraph, because its bytes are bound to the fence. If the advisor wants it closed, here are my words for one added sentence placed directly after the third sentence. They quote none of the advisor's text:
  - New sentence: `A `WEBVIEW2_USER_DATA_FOLDER` that the command itself sets passes through on that store, and the webview's data then goes to that folder.`
  - Clause check, "passes through on that store": `launchEnv` sets `web = null` for kind "own" and copies `env` whole, and `the_own_store_launch_sets_no_webview_folder`'s second assertion shows it.
  - Clause check, "the webview's data then goes to that folder": the variable takes effect for this exe, by the form's F3 (app B). Under `tauri dev` the same is for the port runs to show, as for the paragraph's first sentence.
- **Alternative.** The advisor may instead accept the paragraph as it stands and record the gap.

## Notes (not findings; none blocks; none is required before the merge)

**N1. The kept-store test passes vacuously on its own.** `a_kept_store_launch_uses_the_same_webview_folder`, in `scratchStore.test.mjs`, asserts only equality between a kept launch and a fresh launch. It would pass on its own if neither launch set the variable. Together with the fresh test it leaves no mutant of Change (1) alive:
- dropping the variable for all launches fails the fresh test;
- dropping it for kept only, or giving kept a different folder, fails this test.

Optional hardening: in that test, the Old line `  assert.equal(kept[WEB], fresh[WEB]);` (once in the file) becomes the New lines `  assert.equal(kept[WEB], join(OUT, "webview"));` followed by `  assert.equal(kept[WEB], fresh[WEB]);`. This touches a code line, so it would need a narrow read.

**N2. A test literal is not the path it looks like.** In `the_own_store_launch_sets_no_webview_folder`, the literal `"X:\mine"` evaluates to `X:mine`, because `\m` is a non-escape (node prints `"X:mine"`). The assertion is still correct for any string, so the test holds. Writing `"X:\\mine"` would read as the intended path. Optional; it also touches a code line.

**N3. A doc comment outside Scope is now incomplete.** The doc comment above `attachOrLaunchExe` in `lib.mjs` lists what `launchEnv`'s copy carries (`LOCALAPPDATA`, `SPATIAL_IDE_AUDIT_LOG`) and now omits `WEBVIEW2_USER_DATA_FOLDER`. It is incomplete, not untrue, and Scope bars editing it. A later piece may add it.

**N4. The port list has no measure-exe suite.** `attachOrLaunchExe`, the measure build's exe launch, now also gives kept-store and fresh-store launches the folder. None of the port runs the form lists (open-fills-fit-view, debug-session, publish, second-open, console) uses that launcher. The merge request may say so beside the line ADV-2026-12-04-04 item 8 asks for, about which suites start or attach to another app and whether the runs covered them.

## Files read
- D:/wt-data/webview/ref/E2E-LAUNCHED-APP-WEBVIEW-DATA-FOLDER-PREREGISTRATION.md (whole)
- D:/wt-data/webview/ref/2026-12-03-advisor-ruling-adv-2026-12-03-06-the-tier-identitys-218-lines-take-both-gates-c1s-step-4-the-cancel-fixs-class-one-webview-folder.md (whole)
- D:/wt-data/webview/ref/2026-12-04-advisor-ruling-adv-2026-12-04-04-the-daily-batch-answered-a-reading-near-a-floor-at-once-two-fixture-rules-the-webview-node-starts.md (whole)
- D:/wt-data/webview/ref/2026-12-01-advisor-ruling-adv-2026-12-01-06-scratch-stores-go-by-literal-paths-the-project-save-folder-stays-d-item-1-owed-in-part-the-webview-node-s3.md (whole)
- D:/wt-data/webview/ref/2026-12-01-advisor-ruling-adv-2026-12-01-16-room-on-c-the-floor-stands-caches-before-each-series-main-target-on-three-conditions-webview-form-not-now.md (whole)
- The diff e79f7895...23b3c973 (whole)
- D:/wt/webview/frontends/shell/e2e/lib.mjs: from the file top through `attachNote`; `writeConfigOverlay`'s tail; `attachOrLaunch`; `attachOrLaunchExe`; `attachSecondApp` through its return
- D:/wt/webview/frontends/shell/e2e/scratchStore.test.mjs (whole)
- D:/wt/webview/frontends/shell/e2e/README.md: the scratch-store section, by diff and by script g-01
- D:/wt-data/webview/w-04-test.log, w-05-rc.txt, w-05-verify.log (by tail and grep), w-07-mutate.mjs, w-08-mut.log, w-09-cites.log (tail); also w-01.mjs, w-06-lib-changed.mjs (sha256 only) and w-10-msg.txt
- D:/wt/webview/docs/09_Security_and_Privacy.md (whole)
- D:/wt/webview/docs/adr/ADR-019-control-plane-admission-tickets.md (Status through the Decision's first item)
- D:/wt/webview/docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md (by a grep scan of headings and webview/e2e lines, not whole)
- D:/wt/webview/frontends/shell/src-tauri/capabilities/default.json (whole)
- Grep reads of: frontends/shell/src-tauri/tauri.conf.json (identifier), frontends/shell/src-tauri/src, kernel/src, frontends/shell/src, frontends/shell/.gitignore, and the e2e suites

## Commands run (exit codes)
1. rev-parse HEAD; status --porcelain; mkdir -p the gate tmp folder: 0, 0, 0
2. ls the ref and worker folders; sha256sum and stat of the form: 0
3. git log, merge-base, diff --numstat and diff e79f7895..HEAD: 0
4. grep for launchEnv, imports and OUT_DIR in lib.mjs; grep -l for launchEnv callers: 0
5. node D:/wt-data/webview-gate/g-01-readme.mjs (README bytes against both fences; log g-01-readme.log): 0
6. timeout 120 node --test e2e/scratchStore.test.mjs at head (log g-02-test-head.log), with checks of e2e/out before and after: 0
7. cat w-07, w-08, w-05-rc and w-04: 0
8. cp lib.mjs to g-03-lib.head.mjs; sha256sum both; rev-parse of the HEAD blob; hash-object: 0
9. node -e anchored one-occurrence mutation; sha256sum; git diff --stat: 0
10. timeout 120 node --test e2e/scratchStore.test.mjs on the mutant (log g-04-test-mutant.log): 1, as expected
11. cp g-03-lib.head.mjs back; sha256sum; hash-object; status --porcelain (0 lines); e2e/out check: 0
12. tail and grep of w-05-verify, w-09 tail, cat w-10: 0
13. grep of the vitest and node summaries in w-05-verify: 0
14. sha256sum w-06 against head lib.mjs; git log -1 times; ls times; cat w-01: 0
15. node --check e2e/lib.mjs: 0; node --check e2e/scratchStore.test.mjs: 0; node -e printing the literal "X:\mine": 0
16. grep identifier in tauri.conf.json: 0. grep data_directory, WebContext and WEBVIEW2 in src-tauri/src, kernel/src and tauri.conf.json: 1 (no match, as F2 states). grep storage APIs in frontends/shell/src: 0. grep removal calls in lib.mjs: 1 (no match). grep WEBVIEW2_USER_DATA_FOLDER in e2e: 0
17. grep the storage mentions; grep .gitignore; ls the ADRs and capabilities: 0
18. wc and grep of ADR-019 and ADR-020: 0
19. sed of ADR-019's head; cat capabilities/default.json: 0
20 to 22. greps for readers of the store line, and for "store is" in the suites: 0

Scripts and logs are in D:/wt-data/webview-gate (g-01-readme.mjs, g-01-readme.log, g-02-test-head.log, g-03-lib.head.mjs, g-04-test-mutant.log). The checkout ends at 23b3c973 with an empty porcelain. No hook refused a call.

REPORT PATH: state/consults/gates/2026-12-04-e2e-launched-app-webview-data-folder-build-gate-at-23b3c973-reviewer.md
