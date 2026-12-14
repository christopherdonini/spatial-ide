# The second-open suite's EPERM at cleanup (e2e-second-open-scratch-folder-eperm-at-cleanup), the worker's read at 3a917cd7

*Filed by the custodian. The report of a Sonnet worker, by reading only, under ADV-2026-12-13-28 item 2: no run, no build and no process listed or stopped, in a detached worktree of main. By the facts script its first call was at 2026-12-14T21:12:35.082Z and its last at 2026-12-14T21:14:09.000Z, on claude-sonnet-5-5 alone, its calls Bash 10, Grep 6, Read 10, SubagentHandback 1. The 5 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. It lists 4 Bash commands that name the main checkout (call numbers 1, 2, 3, 4) against the two its brief gave (the fetch and the worktree command); the report names what it ran as the worktree command, git fetch, git rev-parse and mkdir, and the script gives no command’s text. Its proposal is a proposal only; nothing is changed. Received before 2026-12-14T21:14:53Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8464 bytes, sha256 6c781d54abe4fb5f9f4be875942d2e0c55df0b7d5bb9c4f4b9637a98a6a7432e).*

---

SECOND-OPEN EPERM READ AT 3a917cd7222782576fe58845c530173009404cdf: holder cannot say from the code; B alive at removal cannot say from the code; settled by the code some; proposal yes

Worktree head: 3a917cd7222782576fe58845c530173009404cdf (D:/wt/read-eperm-1214, detached at origin/main). I ran nothing except the worktree command, git fetch, git rev-parse and mkdir. I wrote no notes files, so the w folder is empty.

What the 2026-11-20 evidence shows: the tester report (state/consults/2026-11-20-b2-piece-1c-save-and-reopen-p4b-on-main-tester-report.md) records rc=0 and two PASS lines. Its last line is the EPERM line for spatial-second-wv2b-gIzp4o, B's data folder. Only B's folder is reported as failing. It also records that msedgewebview2.exe and node.exe processes showed in a tasklist at the end, that the tester did not touch them, and does not say whether any were B's.

1. What can hold the folder at removal.
- In frontends/shell/e2e/second-open.mjs, main's finally runs `await b?.stop()`, then `await a?.stop()`, then dropFolders(). `a` is already null in a passing run, because E-CRASH-UNLOCK sets a = null after a.stop().
- dropFolders removes [FOLDER_P, WV2_B, SCRATCH] in that order, each with rmSync(path, { recursive: true, force: true, maxRetries: 10, retryDelay: 500 }). A throw is printed as "could not remove".
- The code names two candidate holders and cannot choose between them. One is a live B process or WebView2 child: B gets WEBVIEW2_USER_DATA_FOLDER through secondAppEnv in lib.mjs (b.WEBVIEW2_USER_DATA_FOLDER = dataFolder). The other is a non-process holder (antivirus, indexer, a delete-pending file), which Windows also reports as EPERM.
- I found no open handle of the suite's own on WV2_B. The suite only calls mkdtempSync on it and passes the path to B.
- Not settled: whether B actually writes into WV2_B. A grep of frontends/shell/src-tauri (*.rs, *.json, *.toml) for data_directory, WEBVIEW2, EBWebView and user_data found nothing, so the app does not set the folder itself. Whether the env var is honoured is a runtime fact.
- Settled by the code: the suite has no handle on WV2_B and does not wait for B's processes to end before removing it.
- Only a run settles the holder's identity. At the failing moment and at the same path it would have to observe: whether WV2_B has any content and which files; which process has them open; whether the process list holds a descendant of B's pid.

2. Whether an app process is alive then.
- Launch: attachSecondApp in lib.mjs calls spawn(exe, [], { cwd, shell: false, env, detached: true, windowsHide: true, stdio }), then child.unref(). The exe is the debug spatial-ide-shell.exe from CARGO_TARGET_DIR or src-tauri/target. B is a plain exe with no tauri dev wrapper and no dev server.
- stop(): the returned stop is `await browser.close().catch(() => {}); await killTree(child.pid);`. browser.close() on a CDP-attached browser only disconnects (the comment in stopSession). killTree on win32 spawns `taskkill /T /F /PID <pid>` with stdio "ignore". It resolves on the taskkill process's exit or error event, or after a 10 s timer that prints "did not exit within 10s -- giving up (best-effort)".
- Not waited for: taskkill /F ends when it has asked for termination, and the code never checks that the target pids are gone. Nothing waits for B's WebView2 children. A process not in the tree when taskkill /T enumerated it is not killed. A WebView2 process that outlives its host by design, and any detached helper, are also not waited for.
- Retries: the suite gives maxRetries 10, retryDelay 500. Node documents EPERM among the retried codes. The delay shape (fixed or linear) is Node's, not in the repo: about 5 s if fixed, up to about 27 s if linear. Either way the retries span only seconds after taskkill returns.
- Whether B is alive then: the code cannot say. It permits B or a WebView2 child to be alive for part of that window. It also permits all of them to be gone while another holder remains. The tester's tasklist shows msedgewebview2.exe at the end of the run but not whose it was.
- Only a run settles it. It would have to observe the process list for B's pid and descendants, and for any msedgewebview2.exe whose command line names WV2_B, at: just after b.stop() returns; at each retry; at the final throw; some seconds after the suite ends.

3. A's stop and A's WebView2 folder.
- A is launched by attachOrLaunch with `npx tauri dev`. launchEnv sets LOCALAPPDATA to the scratch store, and secondAppEnv gives B the same store. WV2_B is a separate mkdtempSync folder.
- In the passing path A is stopped mid-run in E-CRASH-UNLOCK (`await a.stop()`), long before cleanup. Cleanup does not stop A again.
- A's WebView2 data location is not set in the repo. Its default is outside the code I read, and if it is under LOCALAPPDATA it would be inside SCRATCH, not WV2_B.
- Settled by the code, in one direction only: WV2_B is a separate path, and A never receives it.
- Not settled: A's data location. A's processes are not an obvious holder of WV2_B, but a leftover A process cannot be ruled out without a run.

4. The other suites (each with its removal symbol).
- project.mjs, reopen.mjs and colour.mjs: dropFolders, same rmSync options, failure printed as "could not remove". No wait: finally does `await session.stop().catch(() => {})`, then dropFolders(). stopSession is browser.close() then killTree.
- recording.mjs and recover.mjs: dropScratch, same rmSync options. No wait: stop the session, then remove.
- admission-remediation.mjs: rmSync(SCRATCH_STORE, { recursive: true, force: true }) with no retries. A failure is reported as "the scratch store ... was not removed". I did not read it in full, so I make no claim on whether it waits.
- scratchStore.test.mjs: test.after rmSync(base, ...). Not an app suite.
- No suite waits for a process to end. Every one relies on taskkill's return plus rmSync's retries.
- Only second-open.mjs removes a separate WebView2 data folder, and lib.mjs attachSecondApp is its only creator. The other suites remove stores that sit under LOCALAPPDATA.
- Settled by the code: the shared pattern and the absence of any wait.
- Only a run settles whether the other suites ever hit the same EPERM. Their reports would have to show it.

PROPOSAL (nothing is changed; I only read).
- Change 1, in second-open.mjs, dropFolders. When rmSync fails on WV2_B, add the cause to the printed line: whether B's pid is still running, and the files left in the folder (read the directory, check the pid). Before removing WV2_B, wait for B's pid to be gone, bounded and reported, for example by polling for the pid for a fixed number of seconds. The wait would be a new helper with a name such as stopAndWait, returning whether the process was gone at the bound. This changes only the suite's cleanup, not the product.
- Change 2, in lib.mjs, attachSecondApp's stop. Make stop return after taskkill plus a bounded check that the pid is gone. This adds a check to the launcher the other suites do not use.
- How a test or recorded mutation could show it: apply the wait or the report, run second-open, and assert on the printed line. The mutation would remove the wait and see the EPERM line return, each result recorded with its commit. A pure unit test on the helper could cover a still-running pid and an exited pid, in the manner of scratchStore.test.mjs. None of this is a claim about the cause until the run in answer 1 has been made.

Files read: governance/PLAN.yaml (the node's summary only); state/consults/2026-11-20-b2-piece-1c-save-and-reopen-p4b-on-main-tester-report.md; frontends/shell/e2e/second-open.mjs; frontends/shell/e2e/lib.mjs (lines 112-244 and 408-478, plus a grep of the whole file); greps and short excerpts of project.mjs, reopen.mjs, colour.mjs, recording.mjs, recover.mjs, admission-remediation.mjs and scratchStore.test.mjs under frontends/shell/e2e; a grep of frontends/shell/src-tauri for WebView2 data settings.

Paths needed and not given: none. Node's rmSync retry implementation and Tauri's WebView2 data-folder default are outside the repo, so I did not read them.

Departures from the brief: I wrote no w-NN notes, because the report is the only output. The PLAN summary line was longer than the grep output and read as an "[Omitted long context line]", so I read it by sed.

REPORT PATH: state/consults/2026-12-14-e2e-second-open-scratch-folder-eperm-at-cleanup-worker-read.md

No call was refused.
