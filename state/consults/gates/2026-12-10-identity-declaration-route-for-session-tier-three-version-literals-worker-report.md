# The identity route: the worker's report on the three version literals: pushed as 38beb7b3, the recorded mutation fails as predicted

*Filed by the custodian. The report of the worker (Sonnet) on the one commit that ADV-2026-12-10-24 rules; by the facts script its first call was at 2026-12-10T12:48:41.552Z and its last at 2026-12-10T13:13:52.770Z, on claude-sonnet-5-5 alone, its calls Bash 28, SubagentHandback 5; the 14 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T13:14:30Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (5568 bytes, sha256 c34935f33bc3edb9272d27263253625127ba9834b0f3a667fb04615653d912ae). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The worker handed back once before the end, while its first run waited for the machine; that message held no result beyond the applied change. The harness then refused its second hand-back, whose text the last line quotes: no hook and no check of this project refused anything. The custodian asked for the whole report by a message, and this is it. Its first line gives the size of the commit; the size of the piece is under COUNT.*

*The custodian's check, by script: the commit changes three lines of one file, each in that one value, as the pair of the ruling has it. The three exit codes and the failing line of the mutation are in the worker's own logs.*

---

THREE LITERALS: PUSHED 38beb7b38c9065d3fb2779a403226c7610a15858; the piece +3/-3 over 1 file; the mutation fails as predicted; OPEN: none

Hand-back history: I handed back once before the end, while my first hold was queued. The harness refused a second hand-back, and this is the whole report.

PAIR
- In frontends/shell/src/admission/RefusalBlock.test.tsx the old text `{ skp: "skp/0.14",` stood 3 times before, all inside the test "the Console's open_dataset and open_project rows withhold the session-ended guidance, and keep another code's". It stands 0 times after.
- Script w-01.mjs in D:/wt-data/idr-lit-1210/w refused unless the count was exactly 3 inside that test. It used a latin1 round trip, so the line ends are unchanged.
- `git diff --numstat` showed 3 added and 3 removed in that one file, and the porcelain showed only that file.
- The diff, verbatim, is the three consoleRecorder.record lines at the hunk starting at line 170, each changing `skp: "skp/0.14"` to `skp: "skp/0.15"`:
  - `-    consoleRecorder.record({ skp: "skp/0.14", path: "C:/d.parquet", cancel_key: "s4a", crs_assertion: null, identity: null }, "open_dataset").resolveRefused(changed);`
  - `-    consoleRecorder.record({ skp: "skp/0.14", folder: "C:/p", cancel_key: "s4b", answer: null, relink: null }, "open_project").resolveRefused(changed);`
  - `-    consoleRecorder.record({ skp: "skp/0.14", path: "C:/e.parquet", cancel_key: "s4c", crs_assertion: null, identity: null }, "open_dataset").resolveRefused(axis);`
  - The three `+` lines are identical to these except for `skp/0.15`.

PRECONDITIONS
- At the start, HEAD and origin's branch were both 2c8463b125036cf73cdcfac3a11926c904f81a57 after a fetch, and the porcelain was empty.
- df -m at the start: C: 46888 MB free, D: 63335 MB free.

RUNS
Each ran in its own shared hold from D:/wt/idr/frontends/shell, with TMP and TEMP set to D:/wt-data/idr-lit-1210/tmp. Logs are in D:/wt-data/idr-lit-1210/w.
1. `./node_modules/.bin/tsc --noEmit`:
   - Exit 0. The start was recorded at 12:48:55Z, before a long hold wait, and I observed it finished by 13:11Z.
   - Logs r-02-tsc.log and m-02-hold.txt.
2. `./node_modules/.bin/vitest run src/admission/RefusalBlock.test.tsx`, the whole file:
   - Exit 0, at about 13:11Z. Test Files 1 passed (1), Tests 6 passed (6).
   - Logs r-03-vitest.log and m-03-hold.txt.

COMMIT
- Commit 38beb7b3 was made with `git -C D:/wt/idr commit -s -F D:/wt-data/idr-lit-1210/w/msg-04.txt`, adding only RefusalBlock.test.tsx by name.
- The subject is "test: the three console requests of RefusalBlock's test name skp/0.15".
- The body is one sentence: "The reviewer's addendum gate at 2c8463b1 found these three request literals still naming the old protocol version, and ADV-2026-12-10-24 rules the fix."
- It ends with the Co-Authored-By: Claude Sonnet 5.5 line. The Signed-off-by line was added by git; I did not type it.
- The commit reports 1 file changed, 3 insertions, 3 deletions.

MUTATION
It was applied once at head 38beb7b3, alone.
- sha256 of frontends/shell/src/console/ConsolePanel.tsx before: b01d5a4f97954f586f3f2a795b0f71e544609134e84cd95d7f38f84d49f3f0b2.
- Script w-05.mjs refused unless the old text stood exactly once.
- The change: `atOpen={vm.commandLabel === "open_project" || vm.commandLabel === "open_dataset"}` became `atOpen={vm.commandLabel === "open_project"}`.
- Diff saved as mut-05.diff in w.
- sha256 while applied: bc3b4fb8f00c69ef0a14ec7babadd1b170b2076582505b88815735f1d053c73f.
- Run: the same vitest command in its own hold, exit 1, at about 13:12Z. Logs r-06-mut.log and m-06-hold.txt. Test Files 1 failed (1), Tests 1 failed | 5 passed (6).
- Failing test: "the Console's open_dataset and open_project rows withhold the session-ended guidance, and keep another code's".
- Failing line, verbatim: `AssertionError: withheld on an open_dataset row: expected <p …(1)></p> to be null`.
- The five other tests passed, so the prediction held.
- Revert: `w-05.mjs revert`. sha256 after: b01d5a4f97954f586f3f2a795b0f71e544609134e84cd95d7f38f84d49f3f0b2, equal to the saved one. The porcelain was empty.
- Nothing of the mutation was written into any repository file.

PUSH
`git -C D:/wt/idr push origin cut/identity-declaration-route-for-session-tier` ran once in its own call and exited 0, with 2c8463b1..38beb7b3. It was not forced, and I did not touch the pull request.

COUNT
`git -C D:/wt/idr diff --shortstat 7214196d941ade8e09ee20a83d48757ef88f271c HEAD` gives 45 files changed, 921 insertions(+), 185 deletions(-).

END STATE
- df -m: C: 46877 MB free, D: 63200 MB free.
- HEAD and origin's branch are both 38beb7b38c9065d3fb2779a403226c7610a15858, and the porcelain is empty.

DEPARTURES FROM THE BRIEF
- I handed back early once, as stated at the top.
- The tsc start time was recorded before its hold wait, not after.
- The brief gave no commit-message sentence, so I wrote the one above.
- The mutation hold line ends with `exit 0` instead of `exit $rc`, so the red run would not register as a task failure. The real result is in the log's rc line.
- I did not write the report file at the REPORT PATH. This message is the report.

REPORT PATH: state/consults/gates/2026-12-10-identity-declaration-route-for-session-tier-three-version-literals-worker-report.md

Refusals: the harness refused my second SubagentHandback. The refusal text, whole: "Nothing was sent: an earlier report of yours was already delivered (SubagentHandback delivers one report), so this one did not reach your caller. Stop now." It was given by the SubagentHandback tool result.
