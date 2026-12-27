SEVERAL FEATURES, THE TIMED RUNS MADE READY AGAIN: main built yes, the piece built yes; launches ended 2 of 2, warm-ups 0, every row held yes, answers declared on the piece 22 of 22; status of main one file yes, of the piece empty yes; the seven files equal yes; floors held yes; no app left yes

Folder: D:/wt-data/sf-cost4-1224/p2 (logs p-01 to p-06, holds m-01 to m-06).

1. Before (no hold): piece head 73200b6b8573303b9a8db6743cd23e95c2af431c, porcelain empty; main head b5c0c7c9dab386e415b81835494516b2bfee50f4, detached, only `?? frontends/shell/e2e/several-features.mjs`. The seven files and the script have equal sha256 in both trees, and all 8 full hashes are in the 2026-12-24 report. which clang-cl: /c/Program Files/LLVM/bin/clang-cl. floor.sh exit 0, both above floor. machinehash.sh exit 0. LISTENING rows on 5180 and 9223: 0. App log folder: dev.spatialide.shell/logs exists.

2. Builds, each from the tree's frontends/shell, in its own hold, with its PREFIX:
- main `npm run build`, rc=0, p-01, m-01
- main `cargo build --no-default-features --locked --manifest-path src-tauri/Cargo.toml`, rc=0 (13m 57s), p-02, m-02
- piece `npm run build`, rc=0, p-03, m-03
- piece the same cargo build, rc=0 (15m 22s), p-04, m-04
Compiler line, both trees: `CXX_x86_64-pc-windows-msvc = Some(clang-cl)`; no other value of that line. node_modules was present in all four places, so no npm ci ran.

3. One start of each app, appfree.sh inside the hold ("app free after 0 s" both times), timeout 3600:
- main `node e2e/several-features.mjs --cost --main --warmup 0 --trials 1`, rc=0, p-05, m-05
- piece `node e2e/several-features.mjs --cost --warmup 0 --trials 1`, rc=0, p-06, m-06
No "never came up within" in either log.

4. Each log has `[cost] every place gave its declared answer (or was recorded, on main) and every row was held`. Each has 22 "rows held N of N" lines, and a script check found the two numbers equal in all 22. On the piece all 22 lines say "as declared"; 20 plainly, one with "(click recorded, not declared)" and one with "(hover recorded, not declared)". No NOT MEASURED line. Each log also has one "[console] 1 error entries" line (404 Not Found), and the script exited 0. No figure of these runs is used.

5. Processes stopped (my own, found by the tree name in the command line; stopped with taskkill //T //F):
- after main: root cmd.exe 17520, whose tree held the node.exe, cmd.exe, vite node.exe 70548, spatial-ide-shell.exe 30200 and webview processes. The separate taskkill calls on 70548 and 30200 then said "not found" (already ended with the root's tree).
- after the piece: root cmd.exe 1108, whose tree held vite node.exe 83768, spatial-ide-shell.exe 56924 and the rest.
Listed again after each: found=0, shell processes 0. No other process was stopped.
At the end, step 1's reads again: both heads and porcelains unchanged, hashes equal, both above floor, 0 LISTENING rows, log folder present. Largest log 27437 bytes.

Hold lines: every m file has "machine script as on record", "projects.json as on record", one "MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF", two pairs of "above floor", and one "MACHINE_RELEASED project=SpatialIDE". m-02, m-03, m-04 and m-05 first show "MACHINE_WAITING shared: turn of SpatialIDE held by pid ..." (m-05 five times). No 94 to 99 exit.

Departures:
- The compiler line is not in the cargo logs; I read it from the build scripts' own output files under each named cargo target.
- I wrote a process-listing script, mine.ps1, and two hash lists, h-*.txt, in my folder.

Model observed: Sonnet 5.6 (claude-sonnet-5-6); no override; no context handoff given or received.
Self-check: no code written across modules; each claim above rests on the named log or read; no user-facing message added; each launch reached its final line. Nothing tracked changed, nothing committed.

REPORT PATH: state/consults/gates/2026-12-27-several-features-the-timed-runs-made-ready-again-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (3995 bytes, sha256 a60900764cbf9b157c4f4629f77dcacbe5421359ba439fd03d2a6536af089896). The custodian read the state of both trees with git and counted the lines on the held rows and on the declared answers in both launch logs. No figure of these two launches is a result.
