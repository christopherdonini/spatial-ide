*The worker's report on the node e2e-launched-app-webview-data-folder's one commit after its build gate (the form's Amendment 2 item 2, by ADV-2026-12-04-06 items 2 and 3), the standard worker on claude-sonnet-5-5 by the facts script, filed by the custodian from its hand-back message: the custodian's copy, saved by Write from the message with the harness's two-space indent removed (2774 bytes, sha256 d1e3e0cbfb35b0cdd5e036e34716eb6e68e15b1a68e34711f7bb2ebbd5c122f6); the worker wrote no file. The worker was dispatched as logged at 2026-12-04T02:29:03Z, and its message was received before 2026-12-04T02:31:22Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T02:28:58.072Z to 2026-12-04T02:31:03.467Z, 14 on claude-sonnet-5-5; its calls: Bash 14, Grep 2, Read 2, Write 6, SubagentHandback 1; 7 Bash calls had the main checkout as their working folder, the harness's default for an agent, and none names it in its input. By git on the custodian's side, 211ca1576c2dfc4733a8f65294b0beea34f07c82's parent is 23b3c973fbb316d7063b890edf19cc46408d69b1, and its numstat is the README at 1 and 1 and the test file at 2 and 1. Facts only; nothing in it is a ruling.*

---

PUSHED: 211ca1576c2dfc4733a8f65294b0beea34f07c82 (branch cut/e2e-launched-app-webview-data-folder; push 23b3c973..211ca157 to github.com/<owner>/spatial-ide)

Preconditions held at the start: HEAD 23b3c973, status clean, both file sizes and sha256s matched.

DIFF (23b3c973..HEAD). It is the same diff the working-tree `git diff` showed.
- README.md @@ -913: the last paragraph gains one sentence after the third: "A `WEBVIEW2_USER_DATA_FOLDER` that the command itself sets passes through on that store, and the webview's data then goes to that folder."
- scratchStore.test.mjs:
  - N1: the line `  assert.equal(kept[WEB], join(OUT, "webview"));` is added before `  assert.equal(kept[WEB], fresh[WEB]);`.
  - N2: both `"X:\mine"` on the own-store line become `"X:\\mine"`.

SCRIPTS
- x-01-apply.mjs: 2534 bytes, sha256 40775cba835d44fcae4cb439d737d8b65670bc0bd0381d4e73a04bb7d6d80c8d. Exit 0.
  - Old paragraph derived: 813 bytes, sha256 30f5d030…, which matches the form. It stands once, as the README's end.
  - Old literal hex 22583a5c6d696e6522; new literal hex 22583a5c5c6d696e6522.
  - Printed "written".
- x-02-check.mjs: 909 bytes, sha256 bd5d7a5c2d90e9e58accaf7d609b23143329c26948757f815dfc85e9c484fe8c. Exit 0.
- README check: the fence is 951 bytes, sha256 c034c2bbe3484b6ab0dee832f5e3b7ffeb8be2568aefaea3626b0ad0c1938d0f. The README's last paragraph is 951 bytes with the same sha256. They are EQUAL, and the file ends with one LF.

GREEN
- `node --check e2e/scratchStore.test.mjs`: exit 0.
- `timeout 120 node --test e2e/scratchStore.test.mjs`: exit 0, tests 16, pass 16, fail 0 (log x-03-test.log).
- `e2e/out` does not exist, so it holds no `webview` folder.

CHECKS
- `git diff --numstat`: README 1/1, test file 2/1, only those two paths.
- `node scripts/plan/verify-cites.mjs`: exit 0, "verify:cites PASS". It advised on 411 loose references that are not mine.
- Commit 211ca157, subject as the brief gave it. It was made with `-s -F`, and I typed no Signed-off-by line or email. Status is clean afterwards.

df (C: / D: available MB): start 47527 / 61193; end 47518 / 61192.

Departures and stops: none. No mutation made and no app or port used. I read only the form copy, the two files and the logs I made. I touched nothing in the main checkout.

Model: claude-sonnet-5-5, no override, no context handoff.

Pre-gate self-check:
- Cross-module use: none. The test and README are inside the shell e2e harness.
- Completion claims: each points to a script output or log above.
- User-facing message: the README sentence describes the behaviour the existing own-store test pins at this commit. That test is the_own_store_launch_sets_no_webview_folder, whose second assertion checks the pass-through.
- Required tests: all 16 tests ran to their assertions.
