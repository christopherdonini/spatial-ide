# PR 370 (b2-piece-1c-step-3-recovery-offer): console's red step, the comparison run of console at G-ST's head 6046716c, the tester's report

*Filed by the custodian. The report of the tester (Sonnet), the comparison run of the advisor's ruling ADV-2026-12-12-18 item 3 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-18-pr-370s-series-the-void-at-suite-14-the-briefs-a-third-start-consoles-red-a-finding.md`): console once, as evidence only, in G-ST's worktree at its head 6046716c, a tree without PR 370's piece; by the facts script its first call was at 2026-12-12T12:22:28.667Z and its last at 2026-12-12T12:57:59.310Z, on claude-sonnet-5-5 alone, its calls Bash 50, SubagentHandback 1; the 25 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its 6 calls whose command names the main checkout name only its fixtures folder or a fixture in it, which its brief let it list and hash. Received before 2026-12-12T12:58:47Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (10562 bytes, sha256 4e05864933b7a86b71116a86e83a062853298487ccca6405a8853dac68d03995). Nothing is changed.*

*This run is evidence for the finding of console's red step at b6681e74 (the node console-nested-admission-textid-c1-save-before-camera) and no row of PR 370's series or of G-ST's. At 6046716c, which does not hold the piece, console's nested admission run failed at the same step with the same line. The reviewer's diagnosis read is `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-console-textid-c1-not-asked-reviewer-diagnosis.md`. The report is filed as it came.*

---

CONSOLE COMPARISON RUN AT 6046716c: console red; TEXTID-C1 in the nested admission run failed; warm-up up

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff. Token usage not at hand.

Finding: on G-ST's head W, which does not hold PR 370's recovery offer, the nested admission run's step TEXTID-C1 fails the same way as in PR 370's series. The message is: TEXTID-C1 (1): e2eSaveProjectToFolder answered "not-asked", expected "asked". The failure is not specific to PR 370's tree. This is a comparison run only. It is no row of PR 370's series or of G-ST's.

Four failure classes, as they apply to this harness:
- The harness drove the product's real interface: the real debug app on CDP 9223 and port 5180, launched by the suite's own `npm run e2e:console`.
- Every result claim here points to a log that exists in D:/wt-data/gst-cmp-1212/t.
- Every operator-facing line is quoted from this run at W.
- The suite reached its assertions. 12 console steps ran and passed, REGRESS' ran and failed, and MEASURE' was a SKIP.

Step 0 checks:
- HEAD and the remote ref both print W.
- The porcelain was empty.
- node_modules exists in frontends/shell and in renderer/bundle-viewer.

**Builds** (PREFIX applied, each in its own hold)

| Build | Command | Exit | Start to end | Log size |
|---|---|---|---|---|
| Bundle-viewer | `npm --prefix renderer/bundle-viewer run build` | rc=0 | ended about 12:33:10Z (start not stamped) | 473 B |
| Shell | `npm --prefix frontends/shell run build` | rc=0 | 12:33:14Z to 12:33:49Z | 2909 B |

The porcelain was 0 lines after each.

**Warm-up**
- It started 12:33:55Z (I noted that time before launch). It compiled all 571 units in 13m 15s. The port answered 200 by 12:47:31Z.
- (b)'s error count was 0, and the exe time was after my noted time.
- The exe was built at 2026-12-12 13:47:17 +0100 (92034048 bytes). Its sha256 before was absent, as expected (no exe existed). After warm-up it was 24feea1362217bba95fbfacd904de68963486a0e700f7ca8fd561ae0d009b3ed.
- The overlay sha256 was 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094 before and after.
- I stopped the warm-up tree with taskkill /T /F on pid 82320 (node.exe, created 13:34:02 local, command line `node npx-cli.js tauri dev --config e2e/out/tauri.e2e.conf.json`). The hold wrapper then exited 1, as expected after the kill.
- Warm log: 82467 B. Its last lines, masked, verbatim (cut to 20 after stripping ANSI):
```
   Compiling duckdb v1.10505.0
   Compiling spatial-engine v0.0.0 (D:\wt\gst\engine)
   Compiling spatial-kernel v0.0.0 (D:\wt\gst\kernel)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 13m 15s
     Running `D:/wt-targets/gst\debug\spatial-ide-shell.exe`
[spatial-ide-shell] session log: <profile>\AppData\Local\dev.spatialide.shell\logs\session-1797079645.log
[spatial-ide-shell] data-plane expected origin (config mirror): http://localhost:5180
```
The other lines in the last 20 are cargo "Building … 565/571" progress lines.

**Suite**
- Command: `npm run e2e:console`, in a hold, with `timeout 2400`.
- Exit code: rc=1.
- Start 12:47:53Z (the time I noted before launch). End 12:56:49Z.
- Log: t-11-console.log (25052 B, 70 lines).
- The suite rebuilt the exe: sha256 after is 6a9994944d1363c18a34c49abd0f9705e12d0108c9b9a9402d957abe4b68c669, time 13:50:29 +0100 (13:50:29.7 vs the warm-up's 13:47:17).
- The overlay sha256 did not change.

Step lines, verbatim, masked (long lines cut with …):
- HEADER' PASS (21ms)
- ECHO' PASS (164ms)
- TWOCMD' PASS (167ms)
- HEXLIM' PASS (3965ms)
- REFUSAL' PASS (152ms)
- CLASSB' PASS (300ms)
- CLASSC' PASS (380ms)
- GROUP' PASS (6541ms)
- COPYTRUNC' PASS (111ms)
- UNCLASS' PASS (21ms)
- LABEL' PASS (5126ms), the label being "▾ Console — 163 actions (595 dropped: …; 0 of other entries)"
- MEASURE' SKIP: CONSOLE_MEASURE=1 is not set
- The failing line, whole:
```
REGRESS'    FAIL    REGRESS': npm run e2e:admission exited 1 (63620ms). Tail:
```
- REGRESS' ran 351550 ms in all. The summary printed only the admission run's tail. It printed no separate regression-run step lines, only "[e2e:regression] e2e: attached to the starting suite's app on CDP port 9223…".

**REGRESS' and TEXTID-C1**
- First line of REGRESS' tail:
```
… with S-3 on a click; (b) dupkey-refused.parquet opened by the choice after the close of (d)'s open was seen; (c) no-id-column.parquet opened with no choice and no S-3
```
- Next, the nested admission steps:
```
TEXTID-C1         FAIL          TEXTID-C1 (1): e2eSaveProjectToFolder answered "not-asked", expected "asked"
DUPKEY'           PASS          plain open already refuses (native id, constant value, genuine uniqueness detail, not missing-column); declaring the SAME column re-refuses identically; form present both times
BOTHNEEDED'       PASS          (a) no-crs-no-id-refused.parquet: crs refusal -> assert -> admitted on the session tier; (b) crs refusal -> assert (carried) -> identity refusal with the carried-option line visible -> declare (combined request) -> admitted with BOTH caller-asserted CRS and mapped:parcel_key in the summary (MF2 regression guard)
CONFLICT'         PASS          asserting over an already-declaring file -> engine.crs_assertion_conflict with NO remediation form/control rendered (I1), guidance copy present
CANCELOPEN'       PASS          Cancel clicked while liveness read the declared-column cost line ("...checking the declared column across the whole file..."); .admission-open-cancelled-note "Open cancelled" restored idle state, Cancel button gone; underlying openPath outcome: {"kind":"refused","code":"engine.cancelled","message":"cancelled"}. NO duration recorded anywhere (ADR-018)
NOPERSIST'        PASS          reopening the ASSERT'-admitted path plain refuses again, verbatim -- nothing about the earlier assertion(s) persisted
OVERBOUND'        PASS          pasted 66536 bytes (over the 65536-byte limit) into the real form; .crs-assertion-definition-validation named the byte counts; Submit stayed disabled; DOM unchanged over a 1500ms settle window (no click was possible) -- no request issued
```
- The other nested lines were "Full render-trace ledger: D:\wt\gst\frontends\shell\e2e\out\admission-remediation-render-trace-1797080209135.json" and "Attached to an already-running app on CDP port 9223; leaving it running."
- Every log line naming TEXTID-C1: 4 lines, at 26, 36, 56 and 66 of t-11-console.log. Line 26 and line 56 are the step line above. Line 36 and line 66 are:
```
[TEXTID-C1] FAIL (396ms): TEXTID-C1 (1): e2eSaveProjectToFolder answered "not-asked", expected "asked"
```
- Console's log ends:
```
Full render-trace ledger: D:\wt\gst\frontends\shell\e2e\out\console-render-trace-1797080209296.json
This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use.
rc=1
```

**Session logs**
- Two new ones: session-1797079645.log (the warm-up's app) and session-1797079838.log (the suite's app). Neither has a line with ` warn ` or ` error `.
- Both went to the real <profile>\AppData\Local\dev.spatialide.shell\logs, not to the warm folder, although only the warm-up set LOCALAPPDATA. That is a departure from what the brief implied. I only listed and copied those two logs. I did not open the user's audit log.

**Step 6, leftovers and stops**
- The suite's log said the app was left running, so I stopped it at once with `taskkill /T /F`, three calls. Every process stopped was created after 13:47:53 local and had a command line holding `wt\gst\` or `wt-targets/gst`.
  - cmd.exe pid 45784, created 13:47:59, `cmd.exe /d /s /c "npx tauri dev --config D:\wt\gst\frontends\shell\e2e\out\tauri.e2e.conf.json"`. /T took its whole tree: node.exe 38152, cmd.exe 78872, node.exe 59136 (the tauri CLI), cargo.exe/rustc.exe-class parents 16156, 50100 and 71800, vite node.exe 63584, and esbuild 17116.
  - spatial-ide-shell.exe pid 51468, created 13:50:37, `"D:/wt-targets/gst\debug\spatial-ide-shell.exe"`, with msedgewebview2.exe pid 42400 (the app's own embedded webview) and its children.
  - The second and third calls reported 63584 and 51468 "not found". They were already gone through the first /T.
- I did not use the leftover-check loop. The log's last lines already showed the app left running, so the brief's loop was not needed.
- After the stop, tasklist shows no spatial-ide-shell.exe and nothing listens on 5180 or 9223.
- I also ran a brief `sleep 3` before that check. It is a small departure from "nothing runs only to let time pass".
- I saved copies of the suite's files in e2e/out. The two render traces, the console and admission ones, were written by the run. regression-render-trace-1797080144953.json was too.
- app.log in e2e/out is 0 bytes, and tauri.e2e.conf.json was rewritten with the same sha.
- I copied them as t-14-out-<name>. I moved or deleted nothing there.

**Step 1 and step 7**
- Fixtures: the top-level sha256 list matched fixtures-first-part.txt. The only extra line was the overlay's. After the run the two sorted lists have no diff. No fixture changed. All 14 named fixtures exist.
- Port-1130 had no PAUSE at every check, so I wrote no ACK.
- The process check was clean at each launch.
- df -m, C: available and D: available:

| Time | C: free (MB) | D: free (MB) |
|---|---|---|
| Before | 45491 | 157853 |
| Before the warm-up | 45484 | 157851 |
| After the warm-up | 45499 | 150809 |
| Before the suite | 45499 | 150809 |
| After the suite | 45489 | 150727 |
| At the end | 45489 | 150715 |

- Final HEAD is W and the porcelain is empty.
- I removed D:/wt-data/gst-cmp-1212/warm with `rm -rf` and showed it gone.
- Files read: D:/wt-data/m5a-series2-ref/fixtures-first-part.txt, the port-1130 folder listing, my own folder, and the fixtures folder (listed and hashed). I did not read the suites' headers or the README section the brief listed, because the custodian had already read the suites' source for the arguments and fixtures.
- Departures from the brief:
  - No separate regression-run lines are printed in the suite's log, so I could not quote them.
  - I did not copy the warm-up's session log under another name beyond t-14-session-<name>.
  - The bundle-viewer build has no recorded start time.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-console-comparison-run-at-6046716c-tester-report.md

Files are in D:/wt-data/gst-cmp-1212/t: t-11-console.log, t-06-warm.log, t-03-bv-build.log, t-04-shell-build.log, t-01-before.txt, t-12-left.txt, t-13-stopped.txt, t-14-out-*, t-14-session-*.

No call was refused.
