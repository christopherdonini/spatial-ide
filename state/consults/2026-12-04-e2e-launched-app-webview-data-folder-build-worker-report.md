*The build worker's report on the node e2e-launched-app-webview-data-folder, the standard worker on claude-sonnet-5-5 by the facts script, filed by the custodian from its hand-back message: the custodian's copy, saved by Write from the message with the harness's two-space indent removed (5223 bytes, sha256 9c75c80d7813917b0d66201fb4ca633afa74741111c53370d9bc9a260d6d6a1d); the worker wrote no file. The worker was dispatched as logged at 2026-12-04T01:42:52Z, and its message was received before 2026-12-04T01:48:34Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T01:42:48.087Z to 2026-12-04T01:48:05.949Z; its calls: Bash 32, Read 4, Edit 4, Write 2, SubagentHandback 1; 16 Bash calls had the main checkout as their working folder, the harness's default for an agent, and none names it in its input. Its 813-byte count of the README paragraph leaves out the final newline: with it, the paragraph is 814 bytes, as the build gate counts it (the custodian's count by script on the branch head). Facts only; nothing in it is a ruling.*

---

PUSHED: 23b3c973fbb316d7063b890edf19cc46408d69b1 (branch cut/e2e-launched-app-webview-data-folder, based on e79f7895; no PR opened)

Mutation: fell as the form names it. a_fresh_store_launch_uses_the_checkouts_webview_folder failed at its assertion.

DIFF (README + lib.mjs + test; the README diff is 2 insertions: a blank line, then the 813-byte paragraph; lib.mjs and test diffs are in this message's tool output as committed):
- lib.mjs: comment line added above launchEnv. launchEnv computes web = (kind==="own") ? null : join(opts.out ?? OUT_DIR,"webview"), mkdirSync it, prints ", its webview folder is <web>" on the store line, and sets child.WEBVIEW2_USER_DATA_FOLDER = web on the copy only.
- scratchStore.test.mjs: const OUT = join(base,"out"); the 3 existing launchEnv call sites pass out: OUT; 4 new tests: a_fresh_store_launch_uses_the_checkouts_webview_folder, a_kept_store_launch_uses_the_same_webview_folder, the_own_store_launch_sets_no_webview_folder (also covers inherited pass-through), the_launch_leaves_process_env_unchanged.
- README.md: paragraph appended at the end of the file (the scratch-store section is the last).
- Note: in the own-store test the string "X:\mine" was written through a heredoc, so the shell collapsed the backslash; the committed text has a literal \m, which JS reads as "m". The test is still valid because both sides use the same string.

README CHECK (by script): form fence text 813 bytes, sha256 30f5d03041512fd1ba4508bef43368b1da6653bd8e9293e23d653d2e7f5579fe; the README's tail is identical, 813 bytes, same sha256, tail===fence true; the file ends with a newline.

INSTALLS AND GREEN RUNS:
- npm ci in the viewer, exit 0, log w-02-ci-viewer.log. This one ran without TMP/TEMP set (departure, see below).
- npm ci in the shell, exit 0, log w-03-ci-shell.log.
- node --check lib.mjs and scratchStore.test.mjs, both exit 0.
- node --test e2e/scratchStore.test.mjs, exit 0: 16 tests, 16 pass, 0 fail (12 at base plus 4 new).
- npm run verify, exit 0 (w-05-rc.txt), log w-05-verify.log: vitest 126 test files passed, 1607 tests passed.

e2e/out held NO webview folder after the tests. The folder did not exist at all.

MUTATION:
- Script w-07-mutate.mjs: 377 bytes, sha256 4a7622188c0f30276c08204154dc763b781edef76465c453e2319465c98a8206. It replaced the one anchored line `if (web) child.WEBVIEW2_USER_DATA_FOLDER = web;` with `if (web && kind !== "fresh") ...`.
- lib.mjs copy before the run: sha256 ad8e90d2ccf01146b0105911a70abedc41fa174829d945abde3df7850058b5fa.
- Results: 14 pass, 2 fail. The failures were a_fresh_store_launch_uses_the_checkouts_webview_folder (AssertionError at its strict-equal assertion) and a_kept_store_launch_uses_the_same_webview_folder (it compares the kept value with the fresh one, which was unset). The other 14 tests passed, including the_own_store_launch_sets_no_webview_folder and the_launch_leaves_process_env_unchanged.
- Restore: cp back, sha256 matched ad8e90d2...; porcelain then showed only the three paths.

CHECKS:
- diff --numstat against e79f7895: README 2/0, lib.mjs 5/1, test 32/4. That is 44 changed lines, 3 paths.
- verify-cites exit 0.
- Commit 23b3c973, subject as briefed, signed off through -s. The push output is above; the remote is github.com/<owner>/spatial-ide.

SUITES (grep over frontends/shell/e2e/*.mjs):
- Suites that call attachOrLaunch: admission-remediation:819, attributes:336, colour:399, command-bar:630, console:1210, debug-session:88, export-view:177, filter-panel:429, filter:217, layout:540, pan-anchor:58, project:411, publish:594, recording:325, refusal-contract-baseline:563, regression:2599, reopen:389, residency-harness:2438 (non-exe branch), second-open:146 (lib.attachOrLaunch), selection:889, source-changed:800, source-watch-idle:284, style:582, table:402.
- Suites that call attachOrLaunchExe: open-fills-fit-view:124, recentre-crossing:63, residency-harness:2438.
- Suites that call attachSecondApp: second-open:149 (lib.attachSecondApp(WV2_B)).
- Suites that start another suite: console.mjs:1157 spawns suites with startedSuiteEnv(process.env, session.store). The grep for `spawn(` found no other suite starting a suite. The only other spawn hits are residency-harness:2226, a taskkill, and source-changed:379, a powershell.

DF:
- Before the first hold: C 47561 MB, D 61471 MB.
- Before the shell install: C 47561 MB, D about 61471 MB.
- Before the test run: C 47561 MB, D 61231 MB.
- After verify: C 47554 MB, D 61193 MB.
- At the end: C 47553 MB, D 61193 MB.
Both were above the floors throughout.

DEPARTURES:
- The first npm ci (viewer) ran without TMP/TEMP set, because the env did not persist across Bash calls. Every later npm and node command set them.
- node --test was first run before the installs and failed with a module-not-found error from the missing install. It then passed after the installs.
- The hold and release scripts ran for each heavy step. The one background-task wait after each used the completion notice and no polling.
- The comment above launchEnv quotes no ruling.
- Final git status --porcelain: empty.

Files, all under D:/wt/webview/frontends/shell/e2e/: lib.mjs, README.md, scratchStore.test.mjs. Logs w-01 to w-10 are in D:/wt-data/webview.
