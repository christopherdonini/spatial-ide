SEVERAL FEATURES, THE TIMED RUNS MADE READY: main built yes, the piece built yes; launches ended 2 of 2, every row held yes, answers declared on the piece 22 of 22; status of main one file yes, of the piece empty yes; the seven files equal yes; floors held yes; no app left yes

Folder: D:/wt-data/sf-cost4-1224/p (logs p-01..p-07, holds m-01..m-07).
Before: piece HEAD 73200b6b8573303b9a8db6743cd23e95c2af431c, status empty, target dir exists; main HEAD b5c0c7c9dab386e415b81835494516b2bfee50f4, status empty; clang-cl at /c/Program Files/LLVM/bin/clang-cl; floor "/c above floor, /d above floor" (exit 0); LISTENING rows on 5180 and 9223: 0. Seven files and several-features.mjs sha256 (identical before, after, and in main's copies; piece-tree source of truth):
lines-cost-100k 7c016adeacca4b03cb36a49812ebda8779042a23066249c750747abee725f6ca
points-cost-1m 822a7de2e31208661ffe4132845860fe74e79bdb41efc23432e0646d7253c238
polygons-cost-100k 0982942751a17bb0f088d86298164e04d66157696131ccd9899ada4f35169fc3
lines-cost-shuffled-100k 29507e463a2d4d9d2641fa9b57caf230705444e55b7f413745556a9e1cae5524
points-cost-shuffled-1m b9dfd5307bbd067e0e93cf1e210e3900632b75e326d5e09c27df087d5a481a0d
lines-long-20k 5c643c4a391663b10da0d0aacbe1819320bda242c46b98459d0771448f4cbf67
lines-nested-2k d95f2236e26e54d20a1d50b5d7591ffd9eb7e97a4e7baa741335e8ab8f7dd1b5
several-features.mjs e62b96f97453742923bee6c5880a4ffc1b0864f3d35c4ee62e3930ad3650530f

Steps (each in its own shared hold; each hold line floor-checked before and after, all "above floor"; no 95-99 exits):
- p-01 npm ci (renderer/bundle-viewer, then frontends/shell) in main, rc=0 (m-01); status stayed empty. Only an npm allow-scripts warning (esbuild postinstall), no lockfile change.
- Copied the .mjs and seven files into main; main status then: `?? frontends/shell/e2e/several-features.mjs` only.
- p-02 main npm run build rc=0; p-03 main cargo build --locked rc=0; p-04 piece npm run build rc=0; p-05 piece cargo build --locked rc=0 (m-02..m-05).
- p-06 main: `node e2e/several-features.mjs --cost --main --warmup 0 --trials 1` (timeout 3600, from main's frontends/shell, PREFIX-M), rc=0; ends "every place gave its declared answer (or was recorded, on main) and every row was held". m-06 appfree: "app free after 0 s".
- p-07 piece: `node e2e/several-features.mjs --cost --warmup 0 --trials 1` (PREFIX-P), rc=0; same ending line; 22 "rows held N of N" lines, all equal (checked by regex backreference), 0 "never came up". m-07 appfree: free after 0 s. Both runs ended with "1 error entries ... 404 (Not Found)" console line; the script still exited 0. No figure of the runs is used.
- Leftovers after run 6, stopped by taskkill //T //F on roots: main: cmd.exe 19528 (npx tauri dev tree: node 11668, cmd 2560, node 69600), node.exe 79636 (vite, esbuild 42128), spatial-ide-shell.exe 31120 (+webview children). After run 7: cmd.exe 60768, node.exe 12764 (vite, esbuild 68784), spatial-ide-shell.exe 36132. Listing again after each: none; my own powershell query processes excluded.
After: piece HEAD 73200b6b... status empty; main HEAD b5c0c7c9... status `?? frontends/shell/e2e/several-features.mjs` only; sha256 values equal as above; floor above on both; ports 5180/9223 rows: 0; largest log 27440 bytes.
Departures: one stray `echo waiting` Bash call (no effect); the piece tree's npm ci not run (brief only ordered it for main; its build passed). Window loss: none. Nothing committed or published; profile not opened.
REPORT PATH: state/consults/gates/2026-12-24-several-features-the-timed-runs-made-ready-worker-report.md
Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no handoff. Self-check: cross-module code none written; completion claims cite the logs above; no user-facing messages added; each launch reached its final assertion line.
No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (3828 bytes, sha256 27418277282723861790e1378a23ca0dc9c4d9987a1406ab177ddc0794cf647f). The custodian read both heads and both states with git, the seven files' hashes in both trees, equal, and the last lines of both launch logs. No figure of these two launches is a result.
