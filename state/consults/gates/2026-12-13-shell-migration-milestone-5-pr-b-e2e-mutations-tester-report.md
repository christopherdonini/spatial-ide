# Milestone 5's PR B: the first start of the jobs suite's e2e mutation runs at 7639ca19, stopped, the tester's report

*Filed by the custodian. The tester (by the facts script, claude-sonnet-5-5 (39)) ran under ADV-2026-12-13-12; its dispatch was logged at 2026-12-13T09:53:34Z, and its message was saved before 2026-12-13T10:15:30Z (date -u, the hold note), saved by the Write tool with the harness indent removed (9439 bytes, sha256 a7812aa5890ed8538788c21c09e90e814e51af8919018eca60fc22fb5041e874). ADV-2026-12-13-16 item 1, verbatim: "The two runs that ended at the attach wait are recorded as harness VOIDs before any step: no check ran and no product code ran." By the facts script its records run from 2026-12-13T09:50:38.963Z to 2026-12-13T10:13:24.415Z; its calls: Bash 34, Read 4, Grep 2, SubagentHandback 1; the facts script lists 17 calls with the main checkout only as the Bash tool's starting folder, and 20 that name it (20 by Bash input.command). Nothing is changed.*

---

M5B JOBS E2E MUTATIONS AT 7639ca19: STOP at M-R1 (after M-T VOID and M-R1's second start also VOID): the app never came up in any of four starts, because D:/wt-targets/m5b has no spatial-ide-shell.exe and cargo made no progress; M-R2, M-J2a, M-J2b and M-J2c were not run; worktree clean

Model: I observed myself as Sonnet 5.5 (from the environment note, not from opening a file). There was no model override and no context handoff. No usage figures are at hand.

Before handing this to a gate, the four failure classes as they apply:
- Harness interface: the suite launches the app through `npx tauri dev`, the product's own path.
- Result claims: every claim below points to a file in D:/wt-data/m5b-mut-1213.
- Operator-facing lines: they describe only what was measured at 7639ca19. Nothing was measured beyond four failed launches.
- Reaching the assertion: no run reached any check, so no assertion was exercised. The two mutations run could not be tested.

**What the advisor needs to decide**
- The cargo target D:/wt-targets/m5b was empty at the start, apart from CACHEDIR.TAG. It had no debug/ folder, so a full cold build was needed.
- Every start ended at the 300 s attach wait, and the suite kills its process tree each time. The newest file in debug/deps is from 10:56 local, which is the first M-R1 start, and nothing newer was written by the two starts after it. D: used space also stopped growing (240246 MB, then 240248 MB, then 240250 MB across the last runs).
- app.log stayed 0 bytes through all four starts, so I have no cargo output to say why the build stalls.
- A third start would almost certainly end the same way. I did not run M-R2 onward, because that would spend the shared machine on guaranteed VOIDs. This departs from "the series goes on", and I am reporting it for that reason.
- Not run and not known: whether the predicted failures happen. No mutation has an observed result.
- Possible next step, not mine to take: someone with permission to build builds once in the target, then the series is re-run. The brief forbids me from building by hand.

**Before state (mu-01-before.txt)**
- HEAD was 7639ca193cdc909da6c5c4ac87fd9c4580b202a9, with an empty porcelain.
- df -m: C: 43990 MB available, D: 239621 MB available.
- No spatial-ide-shell.exe was running. The LISTENING count on 5180 and 9223 was 0.
- Fixtures:
  - slow-filter-scan.parquet: 766186557 bytes, sha256 3fd819cb35aafa309c0c4c8452283ac4ccd5825f00d24894aa12d5ffc86f5ce5.
  - 100k-happy-path.parquet: 29933646 bytes, sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49.
- e2e/out held old files from 2026-11-30 and earlier. app.log was 0 bytes.
- The exe time could not be taken: D:/wt-targets/m5b/debug/spatial-ide-shell.exe did not exist (ls rc=2).
- Old counts: M-T 1, M-R1 1, M-R2 1, M-J2a 1, M-J2b 1, M-J2c 1.
- The stop conditions were not met (no running exe, no listener, counts all 1, C: above 40960, D: above 30720), so I started.
- The Jobs spec section of the README gives the command `node e2e/jobs.mjs [--slow <path>] [--fixture <path>]`, so the brief's flags match. The jobs.mjs header says exit 0 is all PASS, 1 a failed check, 2 VOID.

**mu-02-mutate.mjs:** 2161 bytes, sha256 b0810e4bc2ca1ad5bb12e903f52d1a20bbff6f791297786f7ff6a173348034e9. It was not changed after first use.

**M-T: VOID** (two starts: mu-03-jobs-M-T.log, then mu-04-jobs-M-T.log as the second start)
- Diff (mu-03-diff-M-T.txt), the one removed line:
```
-  { id: "jobs", label: JOBS_LABEL },
```
  It sits in src/layout/contributions.ts, in the ACTIVITY_TABS array after the problems entry. The diff shows exactly that one change. The applied file's sha256 was 2b5661d9d8fc6b6d60c9f36697a7400a846175947ab646719e48101e62307408.
- A warm-up came first (mu-03). The second start (mu-04) ended the same way, so this is a VOID of M-T under the brief's rule.
- Hold and release lines (masked), the same for run 1 and run 2: `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)`, then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)`. The files are m-03-hold.txt and m-04-hold.txt.
- Exit code: the node process ended with rc=1 in both logs, not the suite's own code 2. The suite's code 2 means VOID, and it never got that far, because attachOrLaunch threw. No step line was printed.
- mu-04's content, verbatim, minus the warning lines:
```
e2e: the launched app's store is D:\wt-data\m5b-mut-1213\tmp\spatial-jobs-MKqGPi (kept)
(node:64932) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
file:///D:/wt/m5b/frontends/shell/e2e/lib.mjs:316
    throw new Error(
          ^

Error: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log
    at attachOrLaunch (file:///D:/wt/m5b/frontends/shell/e2e/lib.mjs:316:11)
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
    at async main (file:///D:/wt/m5b/frontends/shell/e2e/jobs.mjs:262:19)
    at async file:///D:/wt/m5b/frontends/shell/e2e/jobs.mjs:287:1

Node.js v24.18.1
rc=1
```
  mu-03 is the same, with a store named spatial-jobs-G3dCVi.
- Predicted outcome (the FAIL on "Activity lists the Jobs tab"): not observed.
- Revert: sha256 equals HEAD (0a7ae8432444c6e260c58a10896cff65523d8f161297c74f61a16034d56c187d). The porcelain was empty and the diff was 0 bytes.
- Step 4 checks:
  - df: C: 43994, D: 236678 MB.
  - No spatial-ide-shell.exe, and a 0 listener count on 5180 and 9223.
  - My process query matching m5b found no cmd, node, cargo or rustc left. I stopped nothing.
  - e2e/out changed only in tauri.e2e.conf.json, copied as mu-04-out-tauri.e2e.conf.json (its CDP port flag is 9223).
  - app.log was 0 bytes before and after, so there is no new part to quote.
- Session logs: none. The spatial-jobs-G3dCVi folder holds only Microsoft and npm-cache; the spatial-jobs-MKqGPi folder holds only npm-cache.

**M-R1: VOID** (two starts: mu-06-jobs-M-R1.log, then mu-07-jobs-M-R1.log as the second start)
- Diff (mu-05-diff-M-R1.txt), the one changed line in src/App.tsx:
```
-        "activity.jobs": <JobsTab jobs={jobsFrom(scanState, exportJobs, isScanInFlight)} scanLiveness={scanLivenessText(scanState)} onCancelScan={handleCancelScan} />,
+        "activity.jobs": <JobsTab jobs={jobsFrom(scanState, exportJobs, () => false)} scanLiveness={scanLivenessText(scanState)} onCancelScan={handleCancelScan} />,
```
  The applied sha256 was 0334e22fe27b436c08e115e0b8c2ef9cb789fed852ac2733f2374e9ca14daa20.
- Warm-up came first (mu-06). The second start (mu-07) ended at the same attach wait, with the same error text and rc=1 as M-T (the store folder differs).
- Hold and release lines have the same shape as above (m-05-hold.txt, m-06-hold.txt).
- No step line in either log. Predicted (the Jobs scan-row check FAILs): not observed.
- Revert: sha256 equals HEAD (0cd443bbbc3b618b91ce3769a4da8635fef656c854ab793ec7b2aae0fe1b40fc). The porcelain was empty and the diff 0 bytes.
- Step 4 checks:
  - df: C: 43989, D: 236674 MB.
  - No exe, and 0 listeners.
  - No left-over processes matching m5b.
  - tauri.e2e.conf.json was copied as mu-07-out-tauri.e2e.conf.json.
  - app.log was 0 bytes.
- Session logs: none. The spatial-jobs-lu79tv and spatial-jobs-ldy5FI folders each hold only npm-cache. The last 40 lines of mu-07 are the 15-line text above, since the log is that short.

**Not run:** M-R2, M-J2a, M-J2b and M-J2c.

**Console rows while Jobs was shown:** nothing in the logs shows it. Jobs was never shown.

**Pauses:** none. D:/wt-data/port-1130/PAUSE was absent before each of the four starts, and I wrote no ACK.

**Step 6**
- Fixture sizes and sha256 are unchanged, matching the before values above.
- HEAD was 7639ca193cdc909da6c5c4ac87fd9c4580b202a9 with an empty porcelain.
- df: C: 43989, D: 236674 MB.
- The newest file in frontends/shell/dist is 10:45:13 local on 2026-12-13, earlier than my first run, so no build wrote there. The cargo target did receive compile output from the starts (about 3 GB of deps).

**Files I wrote (all in D:/wt-data/m5b-mut-1213):**
- mu-01-before.txt
- mu-02-mutate.mjs
- mu-03-diff-M-T.txt
- mu-03-jobs-M-T.log
- mu-04-jobs-M-T.log
- mu-04-out-tauri.e2e.conf.json
- mu-05-diff-M-R1.txt
- mu-06-jobs-M-R1.log
- mu-07-jobs-M-R1.log
- mu-07-out-tauri.e2e.conf.json
- m-03-hold.txt, m-04-hold.txt, m-05-hold.txt, m-06-hold.txt
- mu-saved-M-T.bin, mu-saved-M-R1.bin
- tmp/ (the four spatial-jobs-* stores, kept)

The suite itself rewrote D:/wt/m5b/frontends/shell/e2e/out/tauri.e2e.conf.json, which is untracked and ignored, and the cargo target got its build output.

**Departures from the brief**
- The series stopped after M-R1, as explained above.
- The exe time could not be taken, because the exe is absent.
- I wrote no mu-NN-out copy of app.log, since it was empty.
- The numbering is mu-03 to mu-07 for diffs and logs; there is no separate mu-NN-out-app.log.
- I did not name the report path state/consults/gates/2026-12-13-shell-migration-milestone-5-pr-b-e2e-mutations-tester-report.md as a file. My rules forbid writing report files, so the final message is the report.

No call was refused.
