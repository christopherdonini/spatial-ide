THE LOST WINDOW, ONE TRY: on the branch at 18036c1ea the window stayed through all 13 starts; on main at a0dc4da81 the window stayed through all 13 starts; what went first not seen; exit code none seen; port 9223 after it no loss; memory from start to start mixed; a cause shown by a printed line none; processes stopped no; floors held yes

Model observed: Sonnet 5.6 (claude-sonnet-5-6), as the harness note states. No override known to me. No context handoff.

**Seen besides the loss, and not to be passed over:** on the branch the app's own process (spatial-ide-shell) grew at every start point, from 694 MB of private bytes to 6079 MB, with a highest sample of 10356 MB. Its handle count went from 431 to 1025. On main the same process ended starts between 371 and 942 MB, highest 4242 MB, handles 435 to 444. This is one run each. I name no cause and do not tie it to the lost window.

**Also:** the app's own output was not captured. `frontends/shell/e2e/out/app.log` is 0 bytes in both checkouts. Its modification time was still Dec 25 after the runs (00:02 on main, 12:31 on the branch). The copies `appout-b-app.log` are 0 bytes too. So this try could not have shown a reason printed by the app.

## Branch run (release branch, shell v0.2.0, debug build)
The run was 02:23:00Z to 02:47:36Z on 2026-12-26, driver rc=0. The app's processes appeared at 02:25:59.9Z. There were no LOSS lines and no warm-up restart.

Figures are MB of private bytes at the start's begin and end. Times are UTC and worked out, because the driver prints no wall clock at a start. "?" means not known (a void start leaves no picture).

| start | act | result | begin to end | app | app handles at end | renderer | gpu | highest app inside |
|---|---|---|---|---|---|---|---|---|
| control-s01 | control | void | ? to 02:27:03 | ? to 694 | 431 | ? to 376 | ? to 128 | ? |
| control-s02 | control | valid | 02:27:03 to 02:29:33 | 694 to 930 | 478 | 376 to 657 | 128 to 329 | 4447 |
| B1-s01 | B1 | valid | 02:29:33 to 02:31:05 | 930 to 1411 | 532 | 657 to 356 | 329 to 129 | 4932 |
| B1-s02, s03, s04, B2-s01 | B1 three times, B2 once | void, all four | 02:31:05 to 02:36:14, together | 1411 to 4003 | 749 | 356 to 416 | 129 to 133 | ? |
| B2-s02 | B2 | valid | 02:36:14 to 02:37:53 | 4003 to 4376 | 802 | 416 to 685 | 133 to 346 | 8116 |
| B2-s03 | B2 | void | 02:37:53 to 02:39:19 | 4376 to 4647 | 855 | 685 to 404 | 346 to 132 | 8471 |
| B2-s04 | B2 | valid | 02:39:19 to 02:41:03 | 4647 to 4941 | 908 | 404 to 659 | 132 to 350 | 8850 |
| B4-s01 | B4 | valid | 02:41:03 to 02:43:17 | 4941 to 5428 | 967 | 659 to 383 | 350 to 131 | 9195 |
| B4-s02 | B4 | void | 02:43:17 to 02:45:05 | 5428 to 6074 | 1025 | 383 to 393 | 131 to 119 | 9627 |
| B4-s03 | B4 | valid | 02:45:05 to 02:47:36 | 6074 to 6079 | 1025 | 393 to 375 | 119 to 129 | 10356 |

- Tallies were control 1 valid of 2, B1 1 of 4, B2 2 of 4, B4 2 of 3.
- The control's begin comes from its picture and may be a few seconds late.
- The void starts did not reach the state. Their reach check read no line of the earlier run, with 1 to 3 streams in flight. Queued was 0, except 31 at B4-s02.

## Main run (shell v0.1.0, debug build)
The run was 03:08:38Z to 03:26:46Z, driver rc=0. The app's processes appeared at 03:10:43.8Z. There were no LOSS lines and no warm-up restart.

| start | act | result | begin to end | app | app handles at end | renderer | gpu | highest app inside |
|---|---|---|---|---|---|---|---|---|
| control-s01 to s04 | control | void, all four | ? to 03:14:23 | ? to 735 | 435 | ? to 218 | ? to 135 | ? |
| B1-s01 | B1 | valid | 03:14:23 to 03:15:42 | 735 to 680 | 436 | 218 to 227 | 135 to 126 | 3906 |
| B1-s02 | B1 | void | 03:15:42 to 03:16:41 | 680 to 815 | 437 | 227 to 799 | 126 to 382 | 4087 |
| B1-s03 | B1 | valid | 03:16:41 to 03:18:05 | 815 to 694 | 444 | 799 to 231 | 382 to 127 | 4081 |
| B2-s01, s02 | B2 | void, both | 03:18:05 to 03:20:10, together | 694 to 701 | 440 | 231 to 394 | 127 to 136 | ? |
| B2-s03 | B2 | valid | 03:20:10 to 03:21:35 | 701 to 371 | 441 | 394 to 194 | 136 to 106 | 3823 |
| B2-s04 | B2 | void | 03:21:35 to 03:22:50 | 371 to 710 | 443 | 194 to 277 | 106 to 138 | 4161 |
| B4-s01 | B4 | valid | 03:22:50 to 03:24:44 | 710 to 907 | 443 | 277 to 284 | 138 to 135 | 4242 |
| B4-s02 | B4 | valid | 03:24:44 to 03:26:46 | 907 to 942 | 444 | 284 to 284 | 135 to 134 | 4069 |

Tallies were control 0 valid of 4, B1 2 of 3, B2 1 of 4, B4 2 of 2. All 13 void or valid results are the driver's own.

## The sampler, both runs
- There were 735 lines on the branch and 542 on main. The longest gap between lines was 2364 ms and 2279 ms.
- Each run had the same 7 processes from the app's appearance until the end: app, browser, renderer, GPU, two utility, one crash handler. None came, went or was replaced during a start. So there are no "ten lines before" to give.
- The only departures of processes were at the final stop, in each run's last line.
- Growth from start to start:
  - The app process grew on the branch and did not on main.
  - Renderer and GPU went up and down with no trend, in both runs.
  - The web view's browser process stayed at 35 to 39 MB. Utility processes stayed at 7 and 13 to 15 MB, the crash handler at 3 MB.

## Event logs (Application and System)
- Branch: Application had 1 entry in the window, 0 matched. System had none.
- Main: Application had 5 entries, 0 matched. System had none.

## Lines around a loss
There are none: no window was lost.

## What the two runs do not show
- They show nothing about what takes the window away. It did not happen.
- They are not case 2's exact sequence. The voids added starts, so B4 began after 10 starts on the branch and 11 on main (case 2: after 6). The control was never valid on main.
- One run each does not give a rate of loss, or show that the memory growth repeats.
- The sampler does not see what happens inside a process, or a spike shorter than about two seconds.
- The loss printout never fired in a real run. It was tried only against a made fault.
- Debug builds only. No speed is claimed.

## Harness, the four failure classes
This run is no gate.
1. **Interface:** the run used the product's dev app through `lib.mjs` and the driver. The driver reaches the app through the e2e test hooks as well as real clicks.
2. **Claims backed:** every figure above is in the logs listed below.
3. **Words match this commit:** both heads were unchanged and clean before and after.
4. **Reaching the assertion:** the driver asserts nothing, and 13 of the 26 starts across both runs were void, as tabled.

## The trial of the printout
`t-10-trial.mjs` makes a copy of the branch driver with a stub `lib.mjs`, and `t-11-trial.sh` ran it twice (log `t-12-trial.log`).
- With a page close event, and with a call that answers "has been closed", the LOSS lines printed with the wall clock.
- They gave the process list, "port 9223 /json/version does not answer" and the launched process's exit code 7.
- No further start was made (starts=0 for B1, B2, B4).
- The process list and header print at once. The port and exit lines follow a few seconds later, and may come after later driver lines.
- The exit code is that of the launched shell running `npx tauri dev`, not of the app.

## Scripts and copies
All are in D:\wt-data\lostwindow-1226\t. Each line is name, bytes, sha256.
- t-02-check.sh, 945, `cab7a8877f46411db351f3a11845c71c4fb5c6f3b01b7a0094f443985300c5c0`
- t-03-proclist.ps1, 1234, `c31589ebbbe6d1d7f6ead7ffa0158a3cee470c91aa9f021e67b4efcf0a3d7c0e`
- t-04-make-copies.mjs, 3307, `55cb7a48d3e27c6441de4c8d084cd553198a01d2088fb66f1331ebb28de0192b`
- t-05-drive-branch.mjs, 26522, `90add9e95a53279bb052f7dd4b7eaeae46188df669400ead522beda2f451c12f`
- t-05-drive-branch.mjs.diff, 5285, `2c17fc5fd24f07febf95a663c677ab497231bdb65b233da439997f23ede38f88`
- t-06-drive-main.mjs, 26526, `af2a6ed2cd7548aee1ede388a4f51f9e2ffbce4734a81812dd1466e1911eecd6`
- t-06-drive-main.mjs.diff, 5337, `525354fb5f157667fdff0d89eecd924be6c7508c211a6993f3918aa86f25e05d`
- t-07-sampler.ps1, 2689, `3686c3bf015761d5b1ba216f93d2dfddf38a702275a473996cb921233b89fa7d`
- t-08-events.ps1, 1978, `a4d24893c5736a01243ea4cbf78bfab7d8ccfb61c45aa2360dcdb4b9570bbceb`
- t-09-run.sh, 1014, `565f66e61ded06d334ec5246de32ff39f9db67453af8cab0d8fde5f32d0b0103`
- t-10-trial.mjs, 1962, `546d404d79a326c6bc8eea32408958bdeaaabb59afc3417a12bf70995ffd5404`
- t-10-trial-drive.mjs, 26533, `5fb9f7b2fd2d49ff53e9783ba49f11a6b7ec2d71f517b3a01cf1ca16536280d8`
- t-10-stub/e2e/lib.mjs, 936, `4be62435f5317a2eb06486e9f5ef90a65a350ba4d81b2525c7d88e77f4114eef`
- t-11-trial.sh, 1212, `b9ebe774418306693c09a75fd9ad4542587014db324853929ed7b9bfe5754145`
- t-14-look.mjs, 4688, `efd6c47beea8472a575ec91221b95bb85e2f29ac4d937e21f3ad47a969aebb39`
- t-24-leftovers.ps1, 736, `48bd0872720ea8cb0546cfa5bf3e6ec698d1a53c3c2242f8e517232ca6843070`
- t-27-port.ps1, 930, `3625aa8a74a221e62e282d26fd5dfa0522dbbf98256abbd31d0dd76b7b6e9018`

**What the copies' diffs change** (full text in the two .diff files):
- `T` becomes the branch or main folder. In the main copy `SHELL` changes too. The two copies differ in those two lines only.
- The B4 copy's addition is inserted before the `lib.mjs` import, with its process-list path pointed at t-03-proclist.ps1.
- The four events are registered after `const page = session.page;`: page close, page crash, context close, browser disconnected.
- The start loop gains `!lost &&`.
- Both error paths call `lossReport` when the text holds "has been closed".
- `finally` waits for the loss reports and sets `ending = true` before the driver's own stop.
- The watchdog line sets `ending = true`.

**Logs:** t-01-before.log, t-04-make.log, t-12-trial.log, the two t-11 trial sampler logs, t-13 and t-15 (builds), t-16, t-17, t-18 (branch run, sampler, events), t-19, t-20, t-21 (main the same), t-22 and t-23 (the look), t-25-after.log, t-26-leftovers.log, t-28-port.log. Hold notes are m-01 to m-04. Pictures are in D:\wt-data\lostwindow-1226\branch and \main.

## Builds, holds, exit codes
- Branch build: exit 0, 2m 55s by cargo, only the shell crate compiled. DuckDB was not rebuilt.
- Main build: exit 0, 4m 18s, only the shell crate.
- Four shared holds, each held and released (m-01 to m-04). All four exited 0, with "above floor" for both drives before and after. The two app runs also logged "app free after 0 s".
- m-01, m-02 and m-04 (and briefly m-03) waited behind another turn of this project before being granted.

## Opening and closing checks
- Before (01:16Z): both heads as briefed and clean. Hashes matched the brief. No spatial-ide-shell, nothing on 5180 or 9223, floors held.
- After (03:27Z): same heads, clean, same hashes, floors held, no spatial-ide-shell, nothing on 9223.
- **After, one difference:** something listened on 5180. It is a vite process of D:\wt\ob-build-1226, under a `tauri dev` started at 03:26:52Z, after my main run ended at 03:26:46Z. It is not mine and I did not stop it.

## Processes stopped
None. The listing for the three folder names matched three bash.exe processes, which were my own shell running that very check.

## Departures from the brief
1. The watchdog line also sets `ending = true`, so the driver's own stop at a deadline prints no loss.
2. On main the app's store was not `main/store`. Main's `lib.mjs` chose a fresh store under this run's `tmp` folder (`spatial-store-xRmANK`), and `main/store` stayed empty.
3. The brief says the driver's loss printout stops further starts. In my copies the current start still runs on to its end, with its calls failing, as in the B4 copy.
4. I read the branch sampler log (t-14, t-22) and listed the branch `e2e/out` folder while the main run was going. Neither touched the main run's files.
5. I listed D:\wt-data\tools and D:\wt-data\lostwindow-1226 once, and read `lib.mjs` in both checkouts.
6. One command printed more than the tool shows. I did not open the saved copy and ran it again, narrowed.
7. I added scripts the brief did not name: the run wrapper (t-09), which holds the sampler and event-log steps inside the hold, and the two closing listings (t-24, t-27). The trial also ran the process list and sampler with node as root, outside a hold.

REPORT PATH: state/consults/2026-12-26-the-window-of-the-app-goes-away-one-try-to-see-it-again-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as handed back, unchanged. The custodian counted the starts, the valid and void results and the lines of a loss in both drivers' logs, took the app's memory from both samplers' lines by a script of its own, and looked at both heads and their status. One sentence of the report is wrong: it says that 13 of the 26 starts were void. By the logs, and by its own tables, it is 15: 7 on the branch and 8 on main. The rest of what was compared is as reported. The growth of the app's memory on the release branch went to the advisor on the same day.


