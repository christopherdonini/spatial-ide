BUILT. Head 805d48e4ccb901f013619d10eb34e807c41dfaa8 on cut/where-the-time-to-the-first-picture-goes; 217 lines (211 added, 6 removed), 8 files; `git status --porcelain` empty; nothing of mine runs; nothing pushed.
REPORT PATH: state/consults/gates/2026-12-31-the-time-from-a-received-batch-piece-1-build-worker-report.md

**Three facts (all hold; paths under frontends/shell/node_modules)**
1. `requestAnimationFrame` is looked up at each call: @luma.gl/engine 9.3.6 `dist/animation-loop/animation-loop.js:218-228` calls the polyfill, and `request-animation-frame.js:7-16` reads `window.requestAnimationFrame` each time.
2. Draws go through the context's prototype: @luma.gl/webgl 9.3.6 `dist/adapter/resources/webgl-render-pipeline.js:162,168,171,174` call `this.device.gl.draw*`. The state tracker puts own properties on the context for getters and setters only (`dist/context/state-tracker/webgl-state-tracker.js:109-170`), no draw among them.
3. Update before draw: @deck.gl/core 9.3.9 `dist/lib/deck.js:1016` `_onRenderFrame` calls `updateLayers()` at 1031, then `_pickAndCallback()` at 1033 and `redraw()` at 1035.

**Already there and used:** `spansOf` (gapKinds.mjs) for layer builds, `percentileNearestRank`, the script's `open`/`rest`/`until`/`cell`/recorder/`connectionRefusals`/`logLines`, the private `emit` of stallTrace.ts, the existing trace lines. I found nothing that splits time by priority.

**Built (under frontends/shell; lines changed / ceiling)**
- `src/canvas/decodeBatch.ts` 8/12: imports, guard and t0 at 215-216, tLoop at 251, call at 318.
- `src/diagnostics/stallTrace.ts` 5/12: `emitDecodeLine` at 39-42.
- `e2e/checkDistClean.mjs` 1/1: line 133.
- `e2e/unplaced-rows-timing.mjs` 67/70: `--q 6 --marks on|off`, `installWraps` 338-350, `q6` 357-376, `q6Keep` 379-388, call 475.
- `e2e/receiveSplit.mjs` (new) 60/60: `splitOpen`.
- Tests: `stallTrace.test.ts` 7/18, `decodeBatch.test.ts` 32/32, `e2e/receiveSplit.test.mjs` 37/45.
- Commits: f334b5e04 (tests; 1, 2 and 5-11 red, while 3 and 4 pass without the code by their nature), 805d48e4c (code).

**Tests and mutations** (each alone at 805d48e4c, one test file, restored, tree clean; every run exit 1; logs `D:/wt-data/rn-1231/logs/mut-*.log`)
1. "the decode line is one string...": `tLoop=${t1} t1=${tLoop}`; `expected [ Array(1) ] to deeply equal [ Array(1) ]`.
2. "with the instrument enabled, one decoded batch...": the `emitDecodeLine` call line removed; `expected [] to have a length of 1 but got +0`.
3a. "with the instrument not enabled no line is written...": `const marked = isResidencyInstrumentEnabled();`; `build not instrumented: expected [ Array(1) ] to deeply equal []`.
3b. Same test: `const marked = isInstrumentedBuild();`; `instrument not enabled: expected [ Array(1) ] to deeply equal []`.
4. "the decoded batch is equal...": `attributes: marked ? null : attributes,`; `expected {…} to deeply equal {…}`.
5. "5: where two marks cover one moment...": `ROWS` with "2a" and "R1" swapped; ✖ 5 (also 6).
6. "6: a layer build inside a socket callback...": `"3a": [],`; ✖ 6 (also 5).
7. "7: time with a drawing owed...": `R3: [],`; ✖ 7 (also 9).
8. "8: the whole ends at the first drawing...": `drawing.findLast(...)`; ✖ 8 (also 9, 10).
9. "9: a batch decoded after the end...": `const cut = (at) => Math.max(at, begin);`; ✖ 9 (also 10).
10. "10: the rows add up to the whole": `if (row !== "R2") rows[row] += b - a;`; ✖ 10.
11. "11: a batch line with no decode line...": the check's line removed; ✖ 11.

**Checks at 805d48e4c**
- `npm run typecheck` exit 0.
- vitest, the 41 files that are or import a touched file: 534 passed, exit 0.
- receiveSplit 7/7 and gapKinds 5/5, exit 0.
- One hold, floor above on both drives: build at base exit 0, build at head exit 0, `check:dist-clean` exit 0 ("PASS -- 0 hits for 29 instrument identifiers..."). It prints a count, not names; `emitDecodeLine` is in its list at line 133.

**Plain build unchanged:** yes. Base and head `dist` each hold four files, with the same names and the same sha256 (`logs/hash-base.txt`, `hash-head.txt`, diff empty). No file in head `dist/assets` holds `decode stream=`, `emitDecodeLine` or `[stall-obs]`. Base was built from a detached checkout in my own worktree, then I returned to the branch.

**Caller grep:** `emitDecodeLine` is called at `src/canvas/decodeBatch.ts:318`; `splitOpen` at `e2e/unplaced-rows-timing.mjs:366`; `ROWS` at 374 and 383.

**Posture:** what the app exposes: changes nothing (the new console line exists only in an instrumented build with the instrument enabled). How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.

**Where I left the form or brief, or had to settle a detail (please check the first two)**
- "A stream was refused" is read as: a connection-capacity refusal, a session-log level ending `-refused`, or a `-terminal` line with `ProducerFailed` or `TransportFailed` (the data plane refuses with these, `protocol/data-plane/src/server.rs:453-500`). A producer failure that is no refusal is thrown out under the same name.
- One reason added: "no stream-issued line or no layers line" (there is no whole without them).
- The script waits for a first rendered batch before `rest()`, so a slow first batch cannot read as rest.
- Medians are `percentileNearestRank` p50, which for 10 opens is the 6th value. The 20-open pooled medians of section I are not printed; take them from the per-open lines.
- The display rate is not written by the script, and it does not move the pointer. Both are the tester's.
- A failed first connection is printed as today but is not in `q6-receive.json`.
- The kept file also holds `marks`, `trial`, `counted`, stream handles and row and vertex counts. Its name is fixed, so each cell needs its own `--out` or it is overwritten.
- The bad-arguments usage message now lists 6 and `--marks`.
- **Correction:** the message of 805d48e4c cites `adapterWs.ts:147`; the listener is at line 109. Both messages carry a `Claude-Session` line before `Co-Authored-By`.

**Not shown**
- No app start and no measure build. The page wraps and question 6 have never run against the app; the short run is the end-to-end proof. I ran the q6 block once against a made-up page (not committed, `logs/dry-q6.log`): it executes, and nothing more follows from it.
- No test carries the line emitted by `decodeBatch` into `splitOpen`. The stall test pins the exact string and the split tests write the same format by hand.
- That older questions behave as before rests on reading the diff, not on a run.

**For the tester** (from `frontends/shell` at the candidate head; `npm run build:measure` first)
- On-cell: `node e2e/unplaced-rows-timing.mjs --q 6 --marks on --file <checkout>/target/fixtures/slice-budgets/polygons-100k.parquet --as POLY100K --label head --exe <CARGO_TARGET_DIR>/release/spatial-ide-shell.exe --out <folder for this cell>`
- Off-cell: the same with `--marks off` and another `--out`.
- Short run: each of the two with `--short` added.

**Self-check:** interfaces were read first (socket listener, trace lines, refusal terminals), with the gap under "Not shown". Each completion claim has a log or line above. The script's new messages describe what this commit does. Each required test reached its assertion under its mutation. Model: Sonnet 5.6 (claude-sonnet-5-6), no override; no context handoff received or produced.

**Refusals:** none.

---

*Filed by the custodian as the worker gave it, unchanged.*
