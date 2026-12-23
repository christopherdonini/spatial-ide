FIT AFTER A MOVE MAIN-IN: PUBLISHED 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2; main 93120d8cd6ea1a4f774b1e39be70844eace870af in; conflicts none; files against main 6 of 6; shell changed by the merge no; note bytes equal; shell suite 0; typecheck 0; cites 0; test-claims 0

Steps 1 to 3 (the merge, the numstat, the empty shell diff, the note bytes) stand in my first main-in report and are not repeated. The first take of step 4 stopped on hold exit 97 (WAIT_TIMEOUT); nothing ran in it.

STEP 1 (before, this take)
- `git rev-parse HEAD` printed 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2, `git status --porcelain` printed nothing, `bash D:/wt-data/tools/floor.sh` printed "/c above floor" and "/d above floor".

STEP 4
- New script copy `D:/wt-data/fit-build-1223/w/w-44-main-in-run2.sh`, made from `w-42-main-in-run.sh` by one sed with only these changes, checked by grep: hold log m-17 to `m-18-hold.txt`, run logs w-43a and w-43b to `w-45a-mainin2-vitest.log` and `w-45b-mainin2-tsc.log`, and the hold line to `-Minutes 20 -MaxWaitMinutes 120`. It takes the shared hold (`machine.ps1 hold shared -Project SpatialIDE`), runs `floor.sh`, the whole `npx vitest run`, `npx tsc --noEmit` (each with the PREFIX, in frontends/shell), then `floor.sh` again, then the release. I ran it in the background and waited for its notice (my turn ended with one plain line while the hold waited).
- Hold lines (`m-18-hold.txt`, 3 MACHINE_WAITING lines, then): `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:68620 also=bash.exe:19272 (commands started from now on inherit it; release when done)`; `hold rc=0`; `/c above floor`; `/d above floor`; then after the runs `/c above floor`, `/d above floor`, `floor at end rc=0`; then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:68620 affinity=FFFF (cores 0-15)`. No exit 95 to 99. The script exited 0.
- Whole shell suite (`w-45a-mainin2-vitest.log`, 2463 bytes, ends `rc=0`): "Test Files  147 passed (147)", "Tests  1825 passed | 1 expected fail (1826)". The log has a run of lines "Blocking waiting for file lock on package cache" near its start (printed by a test that calls cargo; every test passed).
- Typecheck (`w-45b-mainin2-tsc.log`, 5 bytes): no output, then `rc=0`.
- verify-cites (foreground call with timeout 600000, `cd D:/wt/fit-build-1223 && node scripts/plan/verify-cites.mjs`, log `w-46-mainin-verify-cites.log`): the tool moved the call to the background after 180 s; I did not start a second copy and waited for its notice: exit 0, last line "verify:cites PASS — every rooted (in-tree) path:line reference across 6455 file(s) resolves. (339 loose reference(s) advised above.)"
- verify-test-claims (foreground, timeout 600000, `node scripts/plan/verify-test-claims.mjs`, log `w-47-mainin-verify-test-claims.log`): exit 0, last line "verify:test-claims PASS — all 1456 claimed test(s) across 410 file(s) exist or are planned, superseded or withdrawn (60 planned, 67 superseded, 17 withdrawn, advisory)."
- No red; nothing corrected.

STEP 5
- `git -C D:/wt/fit-build-1223 push -q origin cut/the-fit-after-a-move-is-planned` in its own call: no output, success.
- `git ls-remote origin refs/heads/cut/the-fit-after-a-move-is-planned` printed 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2, equal to the local `git rev-parse HEAD`; the porcelain is empty; the floors afterwards: "/c above floor", "/d above floor". No pull request opened.

Departures: (1) verify-cites and verify-test-claims ran outside the shared hold, each in the foreground as the order says (the tool moved the first to the background after 180 s). (2) The script copy was made by sed (changes listed above) rather than written fresh. No other departure. I left no process of mine running; I started no app.

REPORT PATH: state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-main-in-worker-report-2.md

No call was refused.

---

The custodian's note, not the worker's words: the second take of the runs on the merged branch, whole, as it arrived (3890 bytes, sha256 3456b6c23aba4d21bc7f4f1e3dffca422e7b5f415321d4e491ce9f468c1e6aed). The custodian checked by command: the remote has the head, the tree is clean, and the shell suite's log ends with exit code 0. The draft pull request was opened after it.
