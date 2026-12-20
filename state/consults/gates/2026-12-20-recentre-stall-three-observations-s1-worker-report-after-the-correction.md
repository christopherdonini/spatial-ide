RECENTRE S1: PUBLISHED e3d44c846c212f4ec7906fb6b2a30ec2f777fc89; base B 0be3140d; commits 4; files 13; lines 881; ceilings held yes; build at B exit 0; tests exit 0; reader test exit 0 at 027c0b1ce (the reader's files are unchanged since, so it was not re-run at the new head); mutations red as named 28 of 28; verify exit 0; sights none; cites exit 0

## What happened (ruling item 4, said plainly)

- **The hit.** At 027c0b1ce894a65807ab900be9786068c010f00f, `npm run verify` exited 1. `check:dist-clean` found `[stall-obs]` in `dist/assets/index-BdOOS0Mn.js` (§8 sight 1). That commit was never pushed as a head. My first hand-back reported the stop.
- **The ruling.** I read D:/wt-data/recentre-s1-1220/adv-2026-12-20-20.md after checking by script that it is 4113 bytes with sha256 051e04b57cd5f1812181a4484a55ae845f1f9c77e8f78d5a8fd3afa547960f59.
- **The corrected site.** The gate is now the whole test of the first statement of `end()` in frontends/shell/src/diagnostics/watchdog.ts, and the phase is tested inside it. The new commit e3d44c846 is on top of 027c0b1ce, with nothing amended or rebased. Its diff, whole:
```diff
--- a/frontends/shell/src/diagnostics/watchdog.ts
+++ b/frontends/shell/src/diagnostics/watchdog.ts
@@ -36,12 +36,14 @@ export function begin(phase: string): void {
 export function end(phase: string): void {
   // (the two comment lines of section 2.1 are unchanged)
-  if (phase === "layer-construct" && isInstrumentedBuild()) {
-    const t1 = performance.now();
-    const entry = openPhases.get(phase);
-    openPhases.delete(phase);
-    if (entry) emitSpanLine(entry.beganAt, t1);
-    return;
+  if (isInstrumentedBuild()) {
+    if (phase === "layer-construct") {
+      const t1 = performance.now();
+      const entry = openPhases.get(phase);
+      openPhases.delete(phase);
+      if (entry) emitSpanLine(entry.beganAt, t1);
+      return;
+    }
   }
   openPhases.delete(phase);
 }
```
- **The check then passed.** The log's own line reads: `check:dist-clean: PASS -- 0 hits for 28 instrument identifiers, 0 surviving call sites for 2 expected-absent-caller identifiers, and >=1 surviving call site each for 7 expected-present identifiers`.
- **Pushed.** `git ls-remote origin refs/heads/cut/recentre-stall-three-observations` returns e3d44c846c212f4ec7906fb6b2a30ec2f777fc89, which equals HEAD. `git status --porcelain` is empty.

## Commits (base B 0be3140da1a8eab3caac9aadf6767b2ecc41a463)

| Commit | Subject | Numstat |
|---|---|---|
| f845a9c52 | feat: shell: the re-centring stall's span and metrics lines, instrumented builds only (recentre-stall-three-observations) | WorkingCanvas.stallObservation.test.tsx 116/0, WorkingCanvas.tsx 8/0, stallTrace.test.ts 66/0, stallTrace.ts 41/0, watchdog.test.ts 47/1, watchdog.ts 11/0 |
| 01fb8be8e | test: shell: the re-centring stall observer's reader and its test (recentre-stall-three-observations) | stallObserverRead.mjs 218/0, stallObserverRead.test.mjs 187/0 |
| 027c0b1ce | feat: shell: e2e: the stall observer behind --stall-observe (recentre-stall-three-observations) | README.md 2/0, checkDistClean.mjs 5/0, pan-anchor.mjs 15/0, recentre-crossing.mjs 35/1, stallObserver.mjs 114/0 |
| e3d44c846 | fix: shell: the stall span's gate as the whole test of end's first statement (recentre-stall-three-observations) | watchdog.ts 11/5 |

Commits 3 and 4 carry the trailers `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01JeU7h98xrTorztiep3Zgmg`. `git commit -s` added the Signed-off-by line from the configured git identity; I typed no such line.

The product files' diff is unchanged from my first report, except `end()` as shown above.

## Step 7: ceiling count (w-16-ceiling.log, rc 0, 985 bytes)

The script sums `git log --no-merges --numstat HEAD --not B -- <13 Scope paths>`. It reports 13 files (ceiling 13, held) and 881 lines (ceiling 1,050, held).

Per file against its line plan:

| File | Lines | Plan | |
|---|---|---|---|
| watchdog.ts | 25 | 20 | OVER |
| stallTrace.ts | 41 | 50 | ok |
| WorkingCanvas.tsx | 8 | 18 | ok |
| watchdog.test.ts | 48 | 55 | ok |
| stallTrace.test.ts | 66 | 45 | OVER |
| WorkingCanvas.stallObservation.test.tsx | 116 | 100 | OVER |
| stallObserver.mjs | 114 | 132 | ok |
| recentre-crossing.mjs | 36 | 32 | OVER |
| pan-anchor.mjs | 15 | 22 | ok |
| checkDistClean.mjs | 5 | 4 | OVER |
| README.md | 2 | 7 | ok |
| stallObserverRead.mjs | 218 | 250 | ok |
| stallObserverRead.test.mjs | 187 | 225 | ok |

Five files are over their line plan, which is a class 8 record under §7, not a stop.

## Tests at the new head (w-13-vitest-c4.log, rc 0, 2,618 bytes)

Command: `npx --no-install vitest run src/diagnostics/watchdog.test.ts src/diagnostics/stallTrace.test.ts src/canvas/WorkingCanvas.stallObservation.test.tsx --reporter=verbose`. The log reads "Test Files  3 passed (3)" and "Tests  14 passed (14)". All 14 passed:
- the three existing watchdog tests (ends before the timeout never stalls; no matching end() past the timeout is named as the stall; just under the timeout does not stall);
- T1, T2, T3, T4 (watchdog.test.ts);
- T5, T6, T7, T8 (stallTrace.test.ts);
- T9, T10, T11 (WorkingCanvas.stallObservation.test.tsx).

The reader test (T12 to T28, 17 of 17) passed at 027c0b1ce (w-08, rc 0). The new commit changes no reader file.

## Mutations

M1 to M4 were observed again at e3d44c846 (w-14-mut-m01-m04-c4.log, rc 0, 1,972 bytes), by mut-run.mjs with the same method as before. After each revert the file's bytes equal the commit's and porcelain is empty. "Observed at" is the commit at which it was seen.

| M | Observed at | Changed line (- from, + to) | Named test | Other failures |
|---|---|---|---|---|
| M1 | e3d44c846 | `-      if (entry) emitSpanLine(entry.beganAt, t1);` `+      if (entry) emitSpanLine(performance.now(), t1);` | T1 red | none |
| M2 | e3d44c846 | `-    if (phase === "layer-construct") {` `+    if (true) {` | T2 red | none |
| M3 | e3d44c846 | `-      if (entry) emitSpanLine(entry.beganAt, t1);` `+      emitSpanLine(entry?.beganAt ?? t1, t1);` | T3 red | none |
| M4 | e3d44c846 | `-  if (isInstrumentedBuild()) {` `+  if (true) {` | T4 red | none |
| M5 to M11 | 027c0b1ce, stand | as in my first report | T5, T6, T7, T8, T9, T10, T11 each red | as recorded there: M5 also T6, T7 and T1; M8 also T9, T5, T7 and T1; M9 also T11 |
| M12 to M28 | 027c0b1ce, stand | as in my first report | T12 to T28 each red | as recorded there: M12 also 12 reader tests; M16 also T17; M18 also T19, T20, T26, T27, T28; M19 also T26 |

M5 to M28 stand because commit e3d44c846 changes only watchdog.ts. M1 to M4 keep the form's §4 intent on the new lines:
- M1: t0 taken from a fresh read.
- M2: the phase test dropped.
- M3: emit when the entry is absent.
- M4: the gate dropped.

The first-time M1 to M4 observations at 027c0b1ce are superseded.

## Step R5: `npm run verify` (w-15-verify-c4.log, rc=0 on its last line, 28,836 bytes)

It ran from the first step:
- pretypecheck, typecheck, check:dev-origin, check:origin-event, verify:adr-index, build (two vite builds);
- check:dist-clean, with the PASS line quoted above;
- check:dist-notice and the test step: "Test Files  144 passed (144)", "Tests  1787 passed | 1 expected fail (1788)";
- test:residency-trace "== 76 passed, 0 failed ==";
- test:citation-integrity "== 30 passed, 0 failed ==";
- test:s5d-verdict and test:scratch-store passed.

## Step 7: cites (w-17-verify-cites.log, 67,076 bytes)

`node D:/wt/recentre-1220/scripts/plan/verify-cites.mjs`, with a 600000 ms timeout: rc 0. Its last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 6119 file(s) resolves. (325 loose reference(s) advised above.)".

## §8 sights, by the procedure (evidence from `git diff B HEAD` and `git diff -U0`)

| # | Sight | Seen? | Evidence |
|---|---|---|---|
| 1 | Instrument reachable in a plain production build | no | check:dist-clean PASS at the head. The two product call sites are `emitSpanLine` in `end()` inside `if (isInstrumentedBuild())`, and `emitMetricsLine` in the effect after `if (!isInstrumentedBuild()) return;`. |
| 2 | Watchdog behaviour changed beyond the gated emit | no | The diff of watchdog.ts is the two imports plus the gated block in `end`; outside it `openPhases.delete(phase)` is as it was. The three existing watchdog tests pass. |
| 3 | Anything added to `render()` or between its `begin` and `end` | no | WorkingCanvas.tsx has two hunks only (see sight 12). |
| 4 | New line containing `[render-trace]` or `view-state` | no | T8 passes, and M8 turned it red. |
| 5 | `onAfterRender`, residency hook, `capturePixels`, `e2eSetViewState`, `onViewStateChange`, `fitToExtent`, `buildLayers.ts`, `offsetFrame.ts` changed | no | The changed-file list holds none of those files. The matches in added lines are comments only (`fitToExtent` in case 3's header, `onAfterRender` in the M11 comment and the effect's comment). |
| 6 | Deck interface not recorded by S0's amendment | no | Only `_onMetrics` on deck 9.3.9 is used. |
| 7 | Changed default path in either suite | no | The only removed line in either suite is `recentre-crossing.mjs`'s wheel loop, which is reshaped with `OBS?.` calls. With no flag, `OBS` is null and every added call is a no-op. `stallObserveTag(argv)` returns null and the import has no side effects. Case 3 runs only with the flag. |
| 8 | New `registerE2eHook` | no | The only match in added lines is a comment saying the effect registers none. |
| 9 | String the app shows, docs/08 claim, fix, dependency | no | No package.json or lockfile in the changed files; no UI string added. |
| 10 | Run filed without control readings | no | No run was made. |
| 11 | Record calling a `verify-mutation` run an observation | no | The mutations were observed by apply, run, revert. |
| 12 | WorkingCanvas.tsx change outside §2.2's region and its one import line | no | Hunks `@@ -28,0 +29 @@` (the import) and `@@ -2269,0 +2271,7 @@` (the effect). |
| 13 | Code before §0.3's diff is recorded, or before the human says the sitting is over | not checkable by me | The brief started S1 from S0's filed worker report. That condition is the custodian's to read. |

Where the timer and effect sit:
- The timer is in `end()`: `begin` still reads `performance.now()` into `beganAt`, and `end` reads t1 once.
- The effect is a `useEffect` in WorkingCanvas.tsx directly after the Deck-constructing effect, before the "E2E TEST SURFACE" comment.

## Choices the form left open (unchanged from my first report)

- The metrics line carries no `prevEmitMs`; the emit cost rides on the next span line through a shared `lastEmitMs`.
- The JSONL record shape and the 1e9 page-time stride per load are mine.
- The control record names are negative, positive, timer-resolution, tick-cost, open-clock, close-clock and close-ticks.
- The marks are "start", "up" and "settle".

## Departures

- The extra pre-commit runs (vitest, two tsc runs, reader test, `node --check`) and the Claude-Session trailer on commits 3 and 4 are as in my first report.
- For M5 and M8, more than their own test file was run.
- The ceiling count is the script's own, with per-file lines against the line plan above.
- I added a `product4` set to my mut-run.mjs for the re-expressed M1 to M4. I did not copy a filing script.
- The advisor's item 6 lead (the gate's file does not say its call must be the whole test of a statement) is confirmed by this run. It is for the piece's record at S4, not for this piece.

## Holds (pid N is the shell's pid)

Earlier holds m-01 to m-11 are as in my first report. The new ones follow; each was followed by `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FFFF (cores 0-15)`:
- m-12: vitest at the new head, pid 1308 (also pid 45432).
- m-13: M1 to M4, pid 59640 (also pid 52376).
- m-14: npm run verify, pid 82456 (also pid 54476).

## Floor lines

All printed "/c above floor" and "/d above floor":
- at the start of the resume;
- after M1 to M4;
- after verify;
- at the end, after the push.

## Files I wrote since the first report

In D:/wt-data/recentre-s1-1220:
- adv-2026-12-20-20.md is the ruling, which I read and did not write.
- c-04-msg.txt (the new commit's message), patch-mut.mjs, ceiling.mjs, and mut-run.mjs (patched with product4).
- Logs w-13 to w-17, and hold files m-12 to m-14. The largest is w-17 at 67,076 bytes, so all are under 20 MB.
- tmp/ gained vitest JSON outputs.

In the repo: the one changed file frontends/shell/src/diagnostics/watchdog.ts, in commit e3d44c846. I did not write the report file at the REPORT PATH.

No call was refused.

---

*Custodian's filing note (2026-12-20): the S1 worker's second hand-back, after its resume at 2026-12-20T18:29:50Z under ADV-2026-12-20-20, whole as it arrived, its lines without the two-space indent the message frame adds (12655 bytes, sha256 e2ae9b95d1bf42986d1fa78669730a00f6ad7a952a904336ac18509b3fd932fb). Worker ad6a57f3960dd4d94 (worker-high), claude-sonnet-5-5 alone by the facts script, its last call at 2026-12-20T18:37:54Z. The main checkout appears only as the recorded starting folder of 73 Bash calls over both of its runs, the shell's own. The first hand-back, the stop, is filed beside it at state/consults/gates/2026-12-20-recentre-stall-three-observations-s1-worker-report.md. Checked by the custodian by script, each printed passed: the worktree and the remote branch at e3d44c846c212f4ec7906fb6b2a30ec2f777fc89; the worktree clean; four commits on B, none a merge, the fourth on 027c0b1ce894a65807ab900be9786068c010f00f; the fourth commit changes watchdog.ts alone, 8 added and 6 removed by git; thirteen files changed, all under frontends/shell/; the counting command of §7 sums to 881 lines (873 added, 8 removed); the five logs w-13 to w-17 each end rc=0; the verify log holds one check:dist-clean PASS line and no FAIL. Read by the custodian beside it: the report's table of commits gives the fourth commit's numstat as 11 and 5, where git gives 8 and 6; its total of 881 lines agrees with git's.*
