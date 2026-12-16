# Room on C: under ADV-2026-12-16-21 item 4, 2026-12-16: the custodian's log

The three logs below are byte-copied from the custodian's scratch, in the order they ran, each in its own fence. Free space was read by `df -BM`. The first step removed the webview's two cache folders, `<profile>/AppData/Local/dev.spatialide.shell/EBWebView/Default/Code Cache` and `<profile>/AppData/Local/dev.spatialide.shell/EBWebView/Default/Cache`, after a listing showed both names as written, no listener on 5180 or 9223, and no process of the app or of its webview. The second step moved the worktrees C:/dev/wt/u1r and C:/dev/wt/u2r to D:/wt/u1r and D:/wt/u2r. Each was copied and its link repaired by `git worktree repair`; the head, the file count and the reproducer source's sha256 were checked equal before the C: copy was removed. The third step's log carries the three statements of ADV-2026-12-01-16 item 3, written before the removal.

**Finding (ADV-2026-12-16-27 item 2).** `C:/dev/spatial-ide/target` is a junction to `D:\spatial-ide\target` (`dir /AL` lists it as one, dated 2026-09-15). The third step's two folders, removed by literal path for room on C:, therefore lay on D:: D:/spatial-ide/target/debug and D:/spatial-ide/target/release. Before the removal, `du -sm` printed 2364 for target/debug and 1 for target/release. The removal made no room on C:. Free space on C: was the same before and after, as the third log shows, and free space on D: rose from the advisor's 15:40Z read of 199543 MB to the figure in the log's FINDING line. There were two misses, as ADV-2026-12-16-27 item 1 states them: the word rested on a listing through the checkout's path, and the custodian did not look for a link before the removal. What went is build output, last built 2026-11-21, that a build makes again. The fixtures, the evidence folders and every other entry of that folder were not touched, and nothing is rebuilt for its own sake. From now on the rule of ADV-2026-12-16-27 item 4 applies: no removal or move for room without a record line showing where the literal path lies.

## First step: the webview caches

````text
start 2026-12-16T15:42:12Z
C before: 40081M
rc=0
end 2026-12-16T15:42:13Z
C after: 40545M
0
````

## Second step: the worktrees

````text
C before: 40546M at 2026-12-16T15:45:02Z
repair: gitdir incorrect: C:/dev/spatial-ide/.git/worktrees/u1r/gitdir
u1r head 8b9193a1015acb05b2fb6d6b5721d3891a1e0a0a -> 8b9193a1015acb05b2fb6d6b5721d3891a1e0a0a files 3114 -> 3114 status: ?? kernel/tests/u1_reproducer_session_tier_publish.rs 
u1r move verified
repair: gitdir incorrect: C:/dev/spatial-ide/.git/worktrees/u2r/gitdir
u2r head 7a0eab36aadf32c42ceea822d31a855ec9af6ac6 -> 7a0eab36aadf32c42ceea822d31a855ec9af6ac6 files 3194 -> 3194 status: ?? engine/tests/u2_reproducer_narrow_integer_id.rs 
u2r move verified
u1 src 8e9e76596575b81423198a06175d125b1558c843a2126804a400ed54af90755c 8e9e76596575b81423198a06175d125b1558c843a2126804a400ed54af90755c; u2 src 963f38fd91ba15d79e2cc723f728074cac048c980e81aaaa559f13f099a72c32 963f38fd91ba15d79e2cc723f728074cac048c980e81aaaa559f13f099a72c32
rm rc=0
C after: 40670M at 2026-12-16T15:45:37Z
````

## Third step: main's target, with the three statements

````text
ADV-2026-12-16-21 item 4, second step: the three things of ADV-2026-12-01-16 item 3, said before a byte goes.
1. The main checkout (C:/dev/spatial-ide) is not the sitting's checkout: the sitting's checkout and its build are D:/wt/sit-v02, as the continuity block's branches field names it; nothing under that path is touched.
2. No agent, hold or suite uses a file under target/debug or target/release of the main checkout: no agent of this session is running (the two readers have handed back); no suite runs (no listener on 5180 or 9223, no process of the app or of its webview); no cargo, rustc, publish-bundle or slice-host process runs; the one hold is this session's records commit gate, whose script names no target path and runs no cargo. The fixtures folder and every other entry of target are not touched.
3. No record cites, as evidence that lives only there, a file under those two folders: the records' mentions under target/debug and target/release name build products (executables, test binaries under deps, the copied viewer, NOTICE.txt beside the executable), each of which a build makes again; where a record gives a figure for such a file, the figure is in the record itself.
stated 2026-12-16T15:47:55Z
C before: 40670M
rm rc=0 end 2026-12-16T15:48:03Z
C after: 40670M
CACHEDIR.TAG corpus-venv e2e-publish-out evidence evt.ps1 filter-zoned-publish filter-zoned-standalone.html filter-zoned-styled fixtures my-style.json r2-2026-10-26 sitting-evidence slice-evidence spikes tmp walkthrough-f7 walkthroughs publishes 
FINDING 2026-12-16T15:48:40Z: C: unchanged by the removal (used 446010M, avail 40670M); D: free 199543M at the advisor's 15:40Z read -> 201836M now; C:/dev/spatial-ide/target is a link to D:/spatial-ide/target (same listing), so the two removed folders were D:/spatial-ide/target/debug and D:/spatial-ide/target/release.
````
