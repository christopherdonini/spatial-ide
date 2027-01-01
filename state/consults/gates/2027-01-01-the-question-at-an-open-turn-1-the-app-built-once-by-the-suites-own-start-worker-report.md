THE APP BUILT ONCE AT 28c2e314e: the floor held at the begin yes, after the warm-up yes, at the end yes; crates compiled spatial-ide-shell; E1 26 of 26, E2 passed, E9a passed, E9b passed, selection passed; the program the same through all runs yes; refusals none.
REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-turn-1-the-app-built-once-by-the-suites-own-start-worker-report.md

Order 16 checked (5946 bytes, hash as given) and done. Head `28c2e314e`, clean; no line or commit changed. Logs are in `D:/wt-data/ask-t1-1231/m14` (`hold-once.log`, `hold-once.sh`, `warmup.mjs`, `warmup-files.txt`, `build-npm.log`, `run-*/`).

## The program, and the proof of the compile
| When | Program written | Bytes |
|---|---|---|
| Before the web build | 04:09:23Z | 92,748,800 |
| After the web build | 04:09:23Z | 92,748,800 |
| After the warm-up | 04:29:14Z | 92,748,800 |

- (a) The web build ended 04:27:32Z; 04:29:14Z is later and inside the warm-up (04:27:32 to 04:29:41Z).
- (b) 37 files under `debug` were written during the warm-up (04:27:42 to 04:29:22Z), all of one crate, `spatial-ide-shell`: 22 under the package's name and 15 of its library `spatial_ide_shell_lib`. They include its fingerprints and its build script's output. `libduckdb-sys` is not named.

## Hold and runs (UTC, 2027-01-01)
Hold 04:26:51 to 04:47:45, release exit 0. `npm run build` 04:26:51 to 04:27:32, exit 0.

| Step | Begin | End | Exit | Window stayed | Port 9223 after |
|---|---|---|---|---|---|
| Warm-up (no suite step) | 04:27:33 | 04:29:28 | 0 | page came up | no answer |
| E1 E2 | 04:29:44 | 04:35:07 | 0 | yes, all 10 sessions | no answer |
| E9a | 04:35:21 | 04:36:01 | 0 | yes | no answer |
| E9b | 04:36:15 | 04:36:47 | 0 | yes | no answer |
| `selection.mjs` | 04:37:01 | 04:47:29 | 0 | suite prints no such line | 200, then no answer |

- The warm-up's app was ended by the launcher's own stop (the tree of that launch's process id); nothing of that launch stood.
- The program read 04:29:14Z before and after each of the four runs.
- E1: both buttons in the window and inside the block in all 26 readings, fewest text lines 5. E2 passed.
- Selection: 18 PASS, 0 FAIL; its `[EXPORT-TODAY]` line is a SKIP the suite itself states. It left its app open by design (process 50944); I ended the tree of cmd.exe 67888 by its listed launch id (19 processes), and nothing stood.
- Fixtures unchanged.
- **Panic lines: nothing can be said, for any of the four runs.** `app.log` stayed empty.

## E9a and E9b beside my last ones (hold of 03:13Z)
No reading differs.

| Reading | Side, max-height | Block y, h | Button y's | Lines |
|---|---|---|---|---|
| E9a 800 | bottom, 374px | 496, 256 | 693, 722 | 11 |
| E9a 480 | top, 301px | 40, 256 | 237, 266 | 11 |
| E9a 800 again | bottom, 374px | 496, 256 | 693, 722 | 11 |
| E9b first press | bottom, 374px | 496, 256 | 693, 722 | 11 |
| E9b after ground press | bottom, 374px | 496, 256 | 693, 722 | 11 |

The ground press was again at 2, 750 with scrollTop 0 then 0; openPath answered `open.dropped` and the file on the map was the same.

## Why the launcher's log stays empty
`attachOrLaunch` spawns the app start with `detached: true` and sends its output to `e2e/out/app.log`. Under that option, a program started through the shell writes nothing to the file on this machine, and only the shell's own words arrive.

| Command | `detached` | Bytes that reached the file |
|---|---|---|
| `cargo --version` | true | 0 |
| `cargo --version` | false | 36 |
| `npx tauri --version` | true | 0 |
| `npx tauri --version` | false | 17 |
| `echo here` | true | 6 |

## The stopped hold of 04:05Z
Its run of E1 and E2 passed, on a program with no floor reading directly after its build, and it is not used as evidence.

## Not shown
- Anything about panic lines.
- No window below 480 high, so item 3's limit is unmeasured; E9 at one panel width only.
- The panel's `ResizeObserver` case from my order-12 report (a scrollbar appearing or going) has no test or run; it is still for the two readers.
- AR1 not walked; the native file picker not exercised.
- `recover.mjs`, `reopen.mjs` and the mutated E1 and E2 not run again.
- CI has not run; nothing is published.

Refusals: none. Nothing of mine is running and no hold is held.

---

*Filed by the custodian as the worker gave it, unchanged.*
