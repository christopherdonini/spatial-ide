# G-ST's twin on release/v0.2, its one series at 7f1c4312: open-fills-fit-view 4 of 4 PASS, record (c) passed

*Filed by the custodian. The report of the tester (Sonnet, by its agent definition), G-ST's twin's one series of open-fills-fit-view on a measure build of 7f1c4312 (ADV-2026-12-12-30; ADV-2026-12-12-33); by the facts script its first call was at 2026-12-12T23:54:39.426Z and its last at 2026-12-13T00:16:07.410Z, on claude-sonnet-5-5 alone, its calls Bash 36, SubagentHandback 1; the 18 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its calls whose command names the main checkout name only the fixtures folder, which its brief let it list and hash, 6 of them. Received before 2026-12-13T00:16:35Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7593 bytes, sha256 72937b54a9d5c7d67cf3137f98bab7c7f5ac565c61c70e15f8baf8c427c865dc). Nothing is changed. Its departures from its brief are its own, in its words.*

---

G-ST TWIN E2E SERIES AT 7f1c4312: open-fills-fit-view green; record (c) passed; measure build made; tree held at every boundary: yes

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5), with no override and no context handoff. No usage figures at hand.

Four failure classes, as they apply to this harness:
- Interface: the suite launched the real measure exe itself, through the app's own `openPath` hook, on port 9223.
- Claims: every claim below points to a log in D:/wt-data/gst-twin-e2e-1213/t.
- Operator-facing lines: all describe this run at 7f1c4312.
- Assertion: the suite ran to its assertions (a) to (d), and all four printed PASS.

PREFLIGHT (t-01-before.txt)
- HEAD and the remote ref for cut/strings-g-st-twin-on-release-v0-2 were both W. The porcelain was empty. node_modules exists in frontends/shell and in renderer/bundle-viewer.
- The build folder D:/wt-targets/gst-twin did not exist.
- The fixtures' top-level sha256 values equal fixtures-first-part.txt. Only the `*` formatting differs. All 28 matched.
- C: free 44368 MB, D: free 211514 MB. PAUSE did not exist, so I wrote no ACK.

BUILDS (porcelain empty after each)

| Build | Command | Exit | Start (UTC) | End (UTC) | Log size |
|---|---|---|---|---|---|
| bundle-viewer | `npm --prefix renderer/bundle-viewer run build` | 0 | 2026-12-12T23:55:15Z | 2026-12-12T23:55:21Z | 473 bytes (t-02-build-bundle-viewer.log) |
| shell | `npm --prefix frontends/shell run build` | 0 | 2026-12-12T23:55:27Z | 2026-12-12T23:56:00Z | 2909 bytes (t-03-build-shell.log) |

The run's work began at 2026-12-12T23:55Z, which is the evening of the 12th; the suite itself ran at 2026-12-13T00:15Z.

MEASURE BUILD
- Command: `npm run build:measure`, with PREFIX, under `timeout 4500`, in one shared hold.
- Exit code: rc=0.
- Start 2026-12-12T23:56:07Z, end 2026-12-13T00:15:00Z. Cargo reported "Finished `release` profile ... in 18m 24s". Log size 15244 bytes (t-04-build-measure.log).
- Exe: D:/wt-targets/gst-twin/release/spatial-ide-shell.exe.
  - sha256 e2d632e864cb0c40dde7a7d71dc7d420e73703719d57612a2dd710f3c1bec751
  - size 72720896 bytes
  - time 2026-12-13 01:14:55.742 +0100 (local)
- e2e/out after the build held one file, tauri.measure.conf.json, sha256 2bf555393821945dc6ecd4b3c603bfbbab4a24131cd7436551df7ef1955f8970.
- At the end of the build: C: free 44372 MB, D: free 208535 MB.

BOUNDARIES (t-04-after.txt, t-05-pre.txt, t-07-post.txt)
- At the end of step 4, before the suite and after the suite, HEAD was W and the porcelain was empty. The overlay hash and the exe hash, size and time were identical at all three.
- The suite wrote two new files in e2e/out: measure-app.log and the screenshot png. Neither is a measure-build file.
- The exe did not change.
- Before the launch the process check found no process with `spatial` in its name, nothing under wt-targets/gst-twin, and nothing listening on 5180 or 9223 (t-05-proc.txt).

THE SUITE
- Command: `npm run e2e:open-fills-fit-view -- --measure-build D:/wt-targets/gst-twin/release/spatial-ide-shell.exe`, with PREFIX, under `timeout 2400`, in its own hold.
- Exit code: rc=0.
- Start 2026-12-13T00:15:14Z, end 2026-12-13T00:15:27Z (hold to release). The suite was noted launching at about 00:15:10Z.
- Log: t-06-open-fills-fit-view.log, 2064 bytes. No VOID or INCONCLUSIVE line.

Step lines, verbatim (masked):
```
precondition: first stream-issued sh_0fe6a25c5d5659f2cbbc664d6701fe47, its batch rows 10000 (need 10000), fit view-state seen, describe.extent basis not-established-at-open, value null
  fixture sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49; fit view-state {"targetX":0,"targetY":0,"zoom":-3.692532927362801,"originX":2603460.114163697,"originY":1200019.902370003}
PASS  (b) settle: no viewport_query, stream-issued or batch line for 3 s within 180 s  ::  quiet after 4935 ms of waiting; 150 wire lines in all
PASS  (a) a further stream-issued line arrives after the first look's last batch, with no input  ::  first look sh_0fe6a25c5d5659f2cbbc664d6701fe47, last batch at line 28; 42 further stream-issued line(s), 42 viewport_query line(s) after it
PASS  (c) .residency-status reads the complete-in-view sentence  ::  .residency-status is "Showing all features in view. 30443 features loaded, including any outside the view."; pattern /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/
  image: D:\wt\gst-twin\frontends\shell\e2e\out\open-fills-fit-view-efl-1797120917586.png 107990 bytes sha256 cf7fd271ad7847389f4e0dd213d2d537171467ab061d34615974bc570593f519
PASS  (d) every qualifying cell of the 8x8 grid holds a pixel unlike the ring background (tolerance 8)  ::  28 qualifying cell(s) of 64; 0 blank: none; screenshot has a pixel below alpha 255: false
  (e) 0 blank qualifying cell(s) lie wholly above the first look's rows (N > 1201280): none
  REPORT  alpha reading (decides nothing; ring B 255,255,255): qualifying cells with no pixel above alpha 0: none
  REPORT  qualifying cells: (1,0)o+ (2,0)o+ (3,0)o+ (4,0)o+ (5,0)o+ (6,0)o+ (7,0)o+ (1,1)o+ (2,1)o+ (3,1)o+ (4,1)o+ (5,1)o+ (6,1)o+ (7,1)o+ (1,2)i+ (2,2)i+ (3,2)i+ (4,2)i+ (5,2)i+ (6,2)i+ (7,2)i+ (1,3)i+ (2,3)i+ (3,3)i+ (4,3)i+ (5,3)i+ (6,3)i+ (7,3)i+

==== 4/4 PASS ====
rc=0
```

Record (c)'s line is the third PASS line above, whole: status text "Showing all features in view. 30443 features loaded, including any outside the view."

After the suite:
- The log does not say an app was left running. tasklist showed no spatial-ide-shell.exe and nothing listened on 5180 or 9223, so I used no waiting loop.
- e2e/out copies: t-07-out-measure-app.log and t-07-out-open-fills-fit-view-efl-1797120917586.png.
- measure-app.log, masked:
```
[spatial-ide-shell] session log: C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs\session-1797120918.log
[spatial-ide-shell] data-plane expected origin (config mirror): http://tauri.localhost
[spatial-ide-shell] measure-build: CDP remote-debugging port 9223 opened
```

SESSION LOGS
- One new log, session-1797120918.log, copied as t-07-session-session-1797120918.log. It has no ` warn ` or ` error ` lines.

AFTER (step 7)
- HEAD is W. The porcelain is empty.
- Fixtures: I re-hashed only the 28 top-level files, which are identical to before. I did not redo the recursive listing. The suite's fixture, 100k-happy-path.parquet, still has sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49.
- Final df: C: free 44379 MB, D: free 208534 MB.
- Size of D:/wt-targets/gst-twin: 2968 MB (`du -sm`). It stays.

Processes I stopped: none.

Files read:
- t-01-before.txt and the other files I wrote in my own folder.
- fixtures-first-part.txt.
- The fixtures folder (listing and hashes only).
- The suite's header and the README entry in the worktree.
- The PAUSE check in the port folder (absent).
- The logs-folder listing and the new session log.

Departures from this brief:
- The fixtures' "before" listing is a recursive sha list in t-01-before.txt (2269 lines). The comparison against the reference and the "after" check are top-level only.
- The "before" session-log names are in t-01-before.txt; the new one was found by comparing sorted names.
- The step-6 df is in t-07-post.txt, not a separate file.
- The step 2 process check and pre-boundary record are t-05-proc.txt and t-05-pre.txt; the suite is t-06 and the post-record is t-07.
- The tester's own commands set only PREFIX's three variables.

REPORT PATH: state/consults/gates/2026-12-13-strings-g-st-twin-on-release-v0-2-e2e-series-at-7f1c4312-tester-report.md

No call was refused.
