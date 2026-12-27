TWIN 7, THE APP, PART 2: at 55c3d8134: T2 contexts 1, canvases 1, listeners 1, follows yes; T3 1, 1, 1, follows yes; regression pass, reopen pass; opens admitted 8 of 8; windows lost none; floors held yes

**Model and handoff.** I observe Sonnet 5.6 (`claude-sonnet-5-6`). I know of no model override. There was no context handoff. Usage figures are not at hand.

**Against section 5's prediction.** T2 (1, 1, 1 and the size changes), T3 (1, 1, 1 and the canvas follows) and T4 (both pass) all matched. I saw no listed stop and no listed cause of an invalid run.

**Counts after the forced collection and the rest**

| Run | Build | contexts / canvases / listeners | listeners by open | sockets |
|---|---|---|---|---|
| T1 (part 1) | base, measure | 4 / 4 / 4 | 1, 2, 3, 4 | 0 |
| T2 | head, measure | 1 / 1 / 1 | open 4 only | 0 |
| T3 | head, development | 1 / 1 / 1 | open 4 only | 1 (readyState 1) |

**The size readings.** T2 and T3 read the same as each other and as T1.

| Reading | canvas width x height | client width x height | ratio | canvas minus client x ratio |
|---|---|---|---|---|
| before | 668 x 712 | 668 x 712 | 1 | 0 px |
| after | 828 x 792 | 828 x 792 | 1 | 0 px |

The inner window went from 1280 x 800 to 1440 x 880. In both runs the page saw the change and the canvas's width and height changed.

**The opens.** All 8 answered `{"kind":"admitted"}`.

| Open | T2 quiet; features / vertices | T3 quiet; features / vertices |
|---|---|---|
| 1 (A) | 120 s limit; 400000 / 2000000 | 120 s limit; 400000 / 2000000 |
| 2 (A) | 120 s limit; 400000 / 2000000 | 120 s limit; 400000 / 2000000 |
| 3 (B) | quiet; 8123 / 849219 | quiet; 10000 / 1047351 |
| 4 (A) | 120 s limit; 400000 / 2000000 | 120 s limit; 400000 / 2000000 |

At open 3, T1 read 4143 / 432677. T2's status text read "10960 features loaded", as T1's did. The three `residentCounts` differ; I did not look into why. The form says the counts of the page's objects do not depend on it.

**Page errors and addresses**
- T2: none. No `REQUEST-FAILED` and no `HTTP-STATUS` line.
- T3: one, before the first open, verbatim: `PAGE-ERROR|console|Failed to load resource: the server responded with a status of 404 (Not Found)`. **Its address was not obtained.** It printed before "page ready", and no `HTTP-STATUS` line came with it; my reading is that the request was answered before the driver's listener was attached. By the form it is no stop, but the form also asks for its address, and that is not met.
- `e2e:reopen`'s console ledger holds one error with the same text, also without an address. It is the third entry, right after the Vite client connected and before the first entry that names an open.
- `e2e:regression` prints no error list. Its `NET'` row reads "no >=400 response observed this run".

**The window** stayed to the end of T2 and T3 (`window lost=false`). Both suites ran to their summaries. After the regression suite its app was still running, and I ended it.

**The driver** is part 1's file, sha256 `047142bb088644d950259f988ef771b8301f6fda7af0f9ad5f297fac48009e6b`, the same before and after. The warm-up used `t-09-warmup.mjs` (sha256 `408ac36900a80afa7dd3576972c360f3f0280c826b5fc14a2c143f12b48b9f88`), which launches through the driver's own `attachOrLaunch`.

**The builds**
- Head measure build: `rc=0`, `D:/wt-targets/twin7-build-1226/release/spatial-ide-shell.exe`. Compiler line, verbatim from the `libduckdb-sys` build script's `output` file: `CXX_x86_64-pc-windows-msvc = Some(clang-cl)`.
- Development build: the briefed `cargo build`, `rc=0`.
- Warm-up: `launched=true`, page ready at `http://localhost:5180/`, `rc=0`. It is no run.
- An extra check of mine: the two measure programs differ by hash (base `23d2c188...6a222bc`, head `b1cc271c...db27ea5`). The head's bundle holds the `isConnected||...destroy()` cleanup, and a search of the base's bundle did not show it.

**T4 result lines**
- `e2e:regression`, `rc=0`: PASS for `A1'`, `A3'`, `A4'`, `A5'/A6'`, `A7'`, `A8'`, `A9'`, `K6`, `K7`, `CURSOR'`, `FIND'`, `MP'`, `PT'`, `LN'`, `B2'/B3'`, `ABSENTCRS'`, `C2'/C3'` (17); `NET'` INFO; no FAIL. `FIND'` notes that the session log was unreachable and the per-tile mint outcome was not evaluated, as the form expects.
- `e2e:reopen`, `rc=0`: PASS for `R1` to `R9` and `E-CHANGED` (10).

**What the runs do not show**
- Nothing about the pixel ratio, a page zoom or the display's scale.
- No amount of memory and no speed.
- One life each at the head, on Windows, with the test hooks in, opens made by the hook and not by the file dialog.
- Nothing about macOS or Linux.

**Holds and exit codes** (all `affinity=FFFF`, floors above before and after, released, command `rc=0`)
- `m-03` head measure build.
- `m-04` T2.
- `m-05` development build.
- `m-06` warm-up.
- `m-07` T3.
- `m-08` regression.
- `m-09` reopen.

Each app run's hold shows `app free after 0 s`.

**Checks before and after**
- HEAD `55c3d81340d2f6d641b9363bcaee5d5067cd8181`, tree `ff48ab98bbcc45faeb998180a66c281c66c6ba3b`, status empty. I made no git write.
- The head target did not exist before step 1.
- Files A and B have the form's hashes before and after.
- All nine fixtures were there.
- No `spatial-ide-shell.exe` and nothing listening on 5180 or 9223, before and after.
- Floor script last: above on both.

**Processes stopped**
- After the regression suite, `t-12-leftovers-part2.ps1 -Stop` listed 7 processes, all started after T3 ended: `cmd.exe` 35048, `node.exe` 62980, `cmd.exe` 16728, `node.exe` 78672, `node.exe` 40296 (Vite), `esbuild.exe` 80720, `spatial-ide-shell.exe` 8496.
- It stopped three tree roots: 35048 (`rc=0`), 40296 and 8496 (both `rc=128`; I did not capture taskkill's message).
- Listings afterwards, and after `e2e:reopen`, read `matches=0`.
- Lists are in `t-21-close-regression.log`, `t-24-leftovers-after-reopen.log` and `t-25-closing-part2.log`.

**Files** are in `D:/wt-data/twin7-runs-1226/t`:
- Run logs: `t-13-run-T2.log`, `t-17-run-T3.log`, `t-19-regression.log`, `t-23-reopen.log`.
- App output: `t-14-appout-T2.log`; `t-18-appout-T3.log` is empty.
- Suite copies: `t-20-regression-out` and `t-22-reopen-out`. The development `app.log` in both is empty.

**Departures from the brief:**
- The extra bundle and program-hash check above, read only.
- A second cleanup script, `t-12-leftovers-part2.ps1`, adds the `twin7-build-` mark.
- I ended the regression suite's app in a separate call just after its hold was released, not inside the hold.
- The `e2e:reopen` suite, unedited, takes its fixture from the fixtures folder by copying it into its own folders under `tmp`. That is a read of that folder.
- The 404's address is missing, as above.

**Four failure classes, for this harness**
1. Interface: T2 and T3 open files by the test hook `openPath`, not the file dialog, and count objects over the debugging port. The suites are unedited.
2. Claims point to reports that exist: the logs named above. No results file in the repository was written.
3. Operator-facing lines: I wrote none in a results file. All of this was measured at `55c3d8134`, with T1 at the base.
4. Assertions reached: T2 and T3 reached all three counts and both size readings, and both suites reached their summaries. The driver asserts only what ends the run; I compared its output with the prediction by reading it.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-the-app-part-2-tester-report.md

No call was refused.

---

**Filed by the custodian as the tester gave it, unchanged. The custodian read the lines of counts, of opens and of the window in the logs of T2 and T3, and the end lines of both suites: they say the same.**
