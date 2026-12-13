# PR 373 (a second save is announced): the main-in of main at f1f6210c, the worker's report

*Filed by the custodian. The worker (Sonnet, by its agent definition; by the facts script its first call was at 2026-12-13T16:46:39.030Z and its last at 2026-12-13T16:52:33.001Z, on claude-sonnet-5-5 alone, its calls Bash 28, Write 4, SubagentHandback 1; the 14 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it) made the main-in under ADV-2026-12-13-20 items 1 to 3 and item 5 step 1 (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-20-pr-373-its-merge-of-main-the-two-hand-changes-the-route-and-its-order-with-the-reload-keys.md`): the merge commit 22796037 with the two resolutions built by the custodian's script, then the hand commit d8d76864 with item 2's line and item 3's two texts, the cite check and the shell's verify, one push. Received before 2026-12-13T16:53:07Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (2596 bytes, sha256 0f94f94ec151027d012ea3d86797c846fcdccea434c0b3f526aa60af6285a99c). The custodian read by git the branch's head on origin, the hand commit's parent and the merge's two parents, the hand commit's numstat (1 1 on each of its two files) and the verify log's last line (rc=0). Nothing is changed.*

---

PR 373 MAIN-IN AT 478d2222: PUBLISHED d8d76864909eac8bc92f9c4d98c0b0ca60d8e818; merge 22796037b712d1e3ef872f590019e449bf36437d; hand d8d76864909eac8bc92f9c4d98c0b0ca60d8e818; fallback no, none; cite check exit 0; verify exit 0

- Step 1: HEAD was A, porcelain was empty, the branch name was right, ls-remote printed A, and M and T were a commit and a tree. Disk (MB available): C: 43803, D: 231997. The ref check by node script showed OK for all six files (4 ref files and 2 rulings).
- Merge conflicts, exactly the two expected: frontends/shell/MANUAL-WALKTHROUGH.md and frontends/shell/src/App.conditions.test.tsx.
- Index check (w-04-check.txt, verbatim): vsT OK (the two files); hashW OK; hashT OK; noU OK; nine OK 9; locks OK.
- Merge commit heads (H, A, M): 22796037b712d1e3ef872f590019e449bf36437d, 478d2222b947a9d73a23de238bc3d785ec96ce89, f1f6210ce30d9e33f3e6118b491b9782cba61c05.
- Hand script output (verbatim):
  - App.conditions.test.tsx old 1 new 0
  - test-after-hand 41484 d7b54fa7f84891505e8a22b6436ce4194224ac8cbc58cce23f62b7757552b2ec OK
  - MANUAL-WALKTHROUGH.md old 1 new 0 (printed twice, once per pair)
  - walkthrough-after-hand 417450 d8a43cb0df32c2a6fe7c4fbc85da39fb76b49327c4d9fd9e041e4be54a2b16f6 OK
- Hand commit H2 = d8d76864909eac8bc92f9c4d98c0b0ca60d8e818. Its numstat: "1	1" for MANUAL-WALKTHROUGH.md and "1	1" for App.conditions.test.tsx.
- Cite check: exit 0. Last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 5256 file(s) resolves. (310 loose reference(s) advised above.)"
- Verify run 1 at H2 (w-08-verify.log): rc=0.
  - Vitest: Test Files 141 passed (141); Tests 1762 passed (1762).
  - Script suites: "76 passed, 0 failed", "30 passed, 0 failed"; node test runs "pass 7 / fail 0" and "pass 23 / fail 0".
  - The fallback was not needed, so there was no second run.
- Porcelain after the run: empty.
- ls-remote after publishing: d8d76864909eac8bc92f9c4d98c0b0ca60d8e818	refs/heads/cut/a-second-save-is-announced
- Files I wrote, all in D:/wt-data/a2save-mainin-1213/w: w-00-sizes.mjs, w-01-entry.txt, w-01b-disk.txt, w-01c-ref.txt, w-02-merge.txt, w-03-check.mjs, w-04-check.txt, f-msg-merge.txt, f-msg-hand.txt, w-05-hand.mjs, w-06-hand.txt, w-07-cites.txt, w-08-verify.log, m-01-hold.txt.
- Departures from the brief: none worth noting. The brief's ref-check node script is w-00-sizes.mjs. I read SIZES.txt's own sha256 lines for the ref files and RULINGS-SIZES.txt for the rulings.
- Off-scope: the cite check's advisory lines mention stale ZOOM-ANCHOR paths in a draft. I did nothing about them.

No call was refused.
