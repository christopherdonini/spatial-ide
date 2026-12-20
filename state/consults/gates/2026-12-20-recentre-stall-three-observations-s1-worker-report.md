RECENTRE S1: STOPPED at step 6: `npm run verify` exited 1, because `check:dist-clean` found the new line prefix `[stall-obs]` in the plain production bundle (§8 sight 1). Nothing was published. Step 7 (ceiling script, §8 sights, verify-cites) and step 8 (push) were not run.

Facts at the stop: HEAD 027c0b1ce894a65807ab900be9786068c010f00f on branch cut/recentre-stall-three-observations, base B 0be3140da1a8eab3caac9aadf6767b2ecc41a463, 3 commits, 13 files, 867 changed lines (865 added, 2 deleted). `git status --porcelain` is empty. No push was made. The floor checks after steps 2, 5 and 6 all printed "/c above floor" and "/d above floor".

Line values for the first-line template: build at B exit 0; tests exit 0 (14 tests); reader test exit 0 at 027c0b1ce; mutations red as named 28 of 28; verify exit 1; sights: 1 (§8 sight 1, by the dist-clean hit); cites not run.

## Commits (numstat; the form's line plan was harness stallObserver 132, recentre-crossing 32, pan-anchor 22, checkDistClean 4, README 7; I did not have a plan for the product files in front of me)

1. f845a9c52 "feat: shell: the re-centring stall's span and metrics lines, instrumented builds only (recentre-stall-three-observations)". The message has the Co-Authored-By trailer alone.
   - WorkingCanvas.stallObservation.test.tsx 116/0, WorkingCanvas.tsx 8/0, stallTrace.test.ts 66/0, stallTrace.ts 41/0, watchdog.test.ts 47/1, watchdog.ts 11/0.
2. 01fb8be8e "test: shell: the re-centring stall observer's reader and its test (recentre-stall-three-observations)", trailer alone.
   - stallObserverRead.mjs 218/0, stallObserverRead.test.mjs 187/0.
3. 027c0b1ce "feat: shell: e2e: the stall observer behind --stall-observe (recentre-stall-three-observations)". This message also carries a Claude-Session line (see departures).
   - README.md 2/0, checkDistClean.mjs 5/0, pan-anchor.mjs 15/0, recentre-crossing.mjs 35/1, stallObserver.mjs 114/0.

My own sum (not the scripted step-7 check): 13 files (limit 13), 867 lines (limit 1,050). Against the plan, stallObserver.mjs came in under (114 vs 132) and recentre-crossing.mjs over (36 changed vs 32). Pan-anchor.mjs (15 vs 22), checkDistClean.mjs (5 vs 4) and the README (2 vs 7) are counted as lines in the commit.

## Product diff

stallTrace.ts is new, 41 lines. The header comment (7 lines) is summarised here instead of copied. The code is:
```ts
const PREFIX = "[stall-obs]";
interface MetricsFields { updateAttributesCount: number; updateAttributesTime: number; framesRedrawn: number; setPropsTime: number; }
let lastEmitMs = 0;
function emit(line: string): void {
  const before = performance.now();
  console.debug(line);
  lastEmitMs = performance.now() - before;
}
export function emitSpanLine(t0: number, t1: number): void {
  emit(`${PREFIX} span t0=${t0} t1=${t1} prevEmitMs=${lastEmitMs}`);
}
export function emitMetricsLine(m: MetricsFields): void {
  emit(
    `${PREFIX} metrics t=${performance.now()} updateAttributesCount=${m.updateAttributesCount} updateAttributesTime=${m.updateAttributesTime}` +
      ` framesRedrawn=${m.framesRedrawn} setPropsTime=${m.setPropsTime}`
  );
}
```
The watchdog.ts and WorkingCanvas.tsx diffs (comment lines shortened with "..."):
```diff
+import { isInstrumentedBuild } from "../isInstrumentedBuild";
 import { logSessionEvent } from "./log";
+import { emitSpanLine } from "./stallTrace";
 export function end(phase: string): void {
+  // ...form section 2.1... (2 comment lines)
+  if (phase === "layer-construct" && isInstrumentedBuild()) {
+    const t1 = performance.now();
+    const entry = openPhases.get(phase);
+    openPhases.delete(phase);
+    if (entry) emitSpanLine(entry.beganAt, t1);
+    return;
+  }
   openPhases.delete(phase);
 }
 // WorkingCanvas.tsx
 import { begin, end } from "../diagnostics/watchdog";
+import { emitMetricsLine } from "../diagnostics/stallTrace";
 import { isInstrumentedBuild } from "../isInstrumentedBuild";
@@ after the Deck-constructing effect, before the "E2E TEST SURFACE" comment
+  // ...form section 2.2 and Amendment 2... (2 comment lines)
+  useEffect(() => {
+    if (!isInstrumentedBuild()) return;
+    deckRef.current?.setProps({ _onMetrics: emitMetricsLine });
+  }, []);
```
Timer: `begin` still reads `performance.now()` into `beganAt`, and `end` takes the one read t1 and emits after it. Effect: it sits in WorkingCanvas.tsx directly after the Deck-constructing effect, and `render()` is untouched.

The test, reader and harness files:
- watchdog.test.ts gains a vi.hoisted gate mock of `isInstrumentedBuild` and a describe holding T1 to T4. The three existing tests are unchanged.
- stallTrace.test.ts is new (T5 to T8). It uses `vi.resetModules()` plus a dynamic import so the carried emit cost starts at 0.
- WorkingCanvas.stallObservation.test.tsx is new (T9 to T11). It uses a FakeDeck with `setProps` recording and an `emitWindow` helper.
- stallObserverRead.mjs exports `readRun` and `parseJsonl`, and each constant (§7) is declared once at the top. The JSONL schema: each record has `n`, `rcv`, `load` and `kind` (`console`, `layers`, `view-state`, `mark`, `control`). Page times are made comparable across loads by a 1e9 stride per load.
- stallObserverRead.test.mjs holds T12 to T28 on synthetic runs built by a `Run` class.
- stallObserver.mjs exports `stallObserveTag`, `openStallObserver` (heartbeat, `[stall-obs]`, layers and view-state sinks through one ordered queue with `wx`; the controls negative 2,000 ms, positive 300 ms, timer resolution, tick cost and clock check; and `finish`, with a closing clock check and tick count each raced against a 10 s bound).
- recentre-crossing.mjs: the flag, `newLoad`, `installAndControl`, steps and marks for open, drag, dblclick and wheel, `case3` (a DOM click on "Zoom to layer", observer only, only with the flag), and `OBS.finish()` in `finally`. Default paths are unchanged.
- pan-anchor.mjs: the flag, with a header-comment paragraph. Steps and marks for open, seam and drag. `finish` in `finally`.
- checkDistClean.mjs: `"[stall-obs]"`, `"emitSpanLine"` and `"emitMetricsLine"` added, with a 2-line comment.
- README.md: one observe-mode paragraph in the recentre entry. The rest of the entry is untouched.

## Commands (log under D:/wt-data/recentre-s1-1220; `rc=` is the last line of each log)

- w-01 `npm ci` in renderer/bundle-viewer: rc 0.
- w-02 `npm run build` in frontends/shell at B: rc 0.
- Pre-commit extras (not in the brief; see departures):
  - w-03 vitest on the commit-1 files: rc 0, 14 tests.
  - w-04 `npx --no-install tsc --noEmit`: rc 2. Its log, verbatim:
    ```
    src/canvas/WorkingCanvas.stallObservation.test.tsx(66,25): error TS7006: Parameter 'c' implicitly has an 'any' type.
    src/canvas/WorkingCanvas.stallObservation.test.tsx(66,45): error TS7006: Parameter 't' implicitly has an 'any' type.
    src/diagnostics/stallTrace.test.ts(13,54): error TS7006: Parameter 'c' implicitly has an 'any' type.
    src/diagnostics/stallTrace.ts(4,15): error TS2305: Module '"@deck.gl/core"' has no exported member 'DeckMetrics'.
    src/diagnostics/watchdog.test.ts(63,27): error TS7006: Parameter 'c' implicitly has an 'any' type.
    src/diagnostics/watchdog.test.ts(63,47): error TS7006: Parameter 't' implicitly has an 'any' type.
    rc=2
    ```
    I fixed these before commit 1 (a local `MetricsFields` interface in stallTrace.ts, and `MockInstance` types in the three tests), by scripts fix1.mjs and fix2.mjs.
  - w-05 tsc again: rc 0.
  - w-06 reader test before commit 2: 17/17, rc 0.
- Step 4 at 027c0b1ce:
  - w-07 `npx --no-install vitest run src/diagnostics/watchdog.test.ts src/diagnostics/stallTrace.test.ts src/canvas/WorkingCanvas.stallObservation.test.tsx`: "Test Files  3 passed (3)", "Tests  14 passed (14)", rc 0. The three existing watchdog tests are among the 14.
  - w-08 `node e2e/stallObserverRead.test.mjs`: "17/17 passed", rc 0, at 027c0b1ce. It was also run at 01fb8be8e only as a pre-commit run (w-06, tree not yet committed).
  - w-09 `node --check` on e2e/stallObserver.mjs, e2e/recentre-crossing.mjs and e2e/pan-anchor.mjs: all three rc 0.

## Tests by name (outcomes)

All passed:
- T1 to T4 (watchdog.test.ts)
- T5 to T8 (stallTrace.test.ts)
- T9 to T11 (WorkingCanvas.stallObservation.test.tsx)
- T12 to T28 (stallObserverRead.test.mjs; its last line is "17/17 passed")

## Mutations table

Observed at 027c0b1ce, each applied to the working tree, run, reverted by `git checkout`, bytes compared with the commit's and porcelain shown empty. Logs: w-10 for M1 to M11, w-11 for M12 to M28. Every revert check printed true and porcelain "empty". The runner script mut-run.mjs is in my folder. No mutation was committed.

| M | Changed line (- from, + to) | Named test red | Other tests that failed |
|---|---|---|---|
| M1 | watchdog.ts `emitSpanLine(entry.beganAt, t1)` to `emitSpanLine(performance.now(), t1)` | T1 | none |
| M2 | watchdog.ts `if (phase === "layer-construct" && isInstrumentedBuild())` to `if (isInstrumentedBuild())` | T2 | none |
| M3 | watchdog.ts `if (entry) emitSpanLine(entry.beganAt, t1);` to `emitSpanLine(entry?.beganAt ?? t1, t1);` | T3 | none |
| M4 | watchdog.ts the condition to `if (phase === "layer-construct")` | T4 | none |
| M5 | stallTrace.ts `console.debug(line);` to `console.debug({ line });` (run on stallTrace.test.ts and watchdog.test.ts) | T5 | T6, T7 (stallTrace.test.ts), T1 (watchdog.test.ts) |
| M6 | stallTrace.ts `lastEmitMs = performance.now() - before;` to `lastEmitMs = 0;` | T6 | none |
| M7 | stallTrace.ts the metrics tail ` framesRedrawn=${m.framesRedrawn} setPropsTime=...` to ` setPropsTime=...` | T7 | none |
| M8 | stallTrace.ts `PREFIX` to `"[render-trace] [stall-obs]"` (all three test files) | T8 | T9, T5, T7, T1 |
| M9 | WorkingCanvas.tsx `deckRef.current?.setProps({ _onMetrics: emitMetricsLine });` deleted | T9 | T11 |
| M10 | WorkingCanvas.tsx `if (!isInstrumentedBuild()) return;` deleted | T10 | none |
| M11 | WorkingCanvas.tsx setProps given also `onAfterRender: () => {}` | T11 | none |
| M12 | reader `["drag", "wheel", "dblclick"]` to `["wheel", "dblclick"]` | T12 | T13, T16, T17, T18, T19, T20, T21, T22, T23, T26, T27, T28 |
| M13 | reader `dur >= O1_MIN_MS && ratio >= O1_CONFIRM_RATIO` to `>` for both | T13 | none |
| M14 | reader the list to `["drag", "wheel"]` | T14 | none |
| M15 | reader `if (!changes.length) continue;` to `if (!changes.length) changes = mine.length ? [mine.at(-1)] : [];` | T15 | none |
| M16 | reader `BASELINE_MIN_SPANS = 3` to `2` | T16 | T17 |
| M17 | reader `excluded` set drops the open's span | T17 | none |
| M18 | reader `sum = w1.count + w2.count` to `sum = w1.count` | T18 | T19, T20, T26, T27, T28 |
| M19 | reader `if (sum >= own && !others.length && ctx.control.pass)` to `if (sum >= own && ctx.control.pass)` | T19 | T26 |
| M20 | reader `sums.push(wins[i].count + wins[i + 1].count)` to `sums.push(wins[i].count)` | T20 | none |
| M21 | reader `return inside \|\| justBefore \|\| heldBefore;` to `return inside \|\| justBefore;` | T21 | none |
| M22 | reader the same return to `return inside \|\| heldBefore;` | T22 | none |
| M23 | reader the reading to `!near.length \|\| !confirming ? "kill" : "confirm"` | T23 | none |
| M24 | reader `if (g.vis !== "visible") return` to `if (false) return` | T24 | none |
| M25 | reader `if (v) return` to `if (false && v) return` | T25 | none |
| M26 | reader `before.at(-2)?.t` to `before.at(-1)?.t` | T26 | none |
| M27 | reader `else if (sum < least)` to `else if (sum < own)` | T27 | none |
| M28 | reader `pass: sums.length > 0 && median(sums) < 1` to `pass: sums.length === 0 \|\| median(sums) < 1` | T28 | none |

Collateral failures beyond the form's named extras, each recorded by name:
- M5 also failed T6 and T7, because they read call[0] as text.
- M8 also failed T5 and T7.
- M9 also failed T11.
- M12 also failed 12 reader tests (listed in the table), because every `drag()` in the synthetic runs changes pairing under that edit.

## verify (step 6)

w-12-verify.log. Command: `npm run verify` in frontends/shell at 027c0b1ce, rc 1, 5,110 bytes. The steps that passed before the failing one were typecheck, check:dev-origin, check:origin-event, verify:adr-index and the build (two vite builds). The failing step, verbatim from the log:
```
> spatial-ide-shell@0.1.0 check:dist-clean
> node e2e/checkDistClean.mjs

check:dist-clean: FAIL -- 1 instrument-identifier hit(s) survived into dist/:
  [stall-obs] in D:\wt\recentre-1220\frontends\shell\dist\assets\index-BdOOS0Mn.js
This means the residency instrument's DEV-only code (or a fragment of it) reached a production build -- the wire-bytes-identity / zero-product-change claim it depends on does not hold.
rc=1
```
The later verify steps (check:dist-notice, test, test:residency-trace, test:citation-integrity, test:s5d-verdict, test:scratch-store) did not run. The check was not edited and nothing was retried.

Read-only look at the hit (the one build output; nothing changed). This is a reading, not a diagnosis:
- The plain production bundle contains the span path. Around the hit sit `const H="[stall-obs]"`, the `emit` function (minified `K`) and `emitSpanLine` (minified `V`), and the watchdog's `end` (minified `ie`) keeps its `t==="layer-construct"` test.
- The gate `isInstrumentedBuild` appears as `function W(){return!1}`. The minifier did not inline a function returning false, so the gated call stays in the bundle and the emitter text survives. It is not reachable at run time (the gate returns false), but it is present.
- The metrics path is not in the bundle: the strings `emitMetricsLine` and `_onMetrics` are both absent from index-BdOOS0Mn.js. The strings `span t0=` and `prevEmitMs` are present.
- Both the new prefix and the emitter are therefore not kept out by `isInstrumentedBuild()` alone in `watchdog.ts`. I did not try a fix: that is a design choice the form's §2.5 and §8 sight 1 govern, and the brief says stop.

## §8 sights

Sight 1: yes (the check:dist-clean hit above).

Sights 2 to 13: not checked by the §8 procedure, because step 7 was not run. These are what I know from the work itself, not a check:
- The watchdog change is the gated emit in `end` only.
- Nothing was added to `render()` or between its `begin` and `end`.
- No new line contains `[render-trace]` or `view-state`, per T8 (and M8 turned T8 red).
- I used `_onMetrics` only, on the deck 9.3.9 interface that Amendment 2 records.
- No `registerE2eHook` was added.
- No dependency or string the app shows was added.
- No run was filed.

## Choices the form left open

- The metrics line carries no `prevEmitMs`. §6 says the emission cost is "carried the same way", while Amendment 2 item 8 lists the metrics fields exactly. The cost of every emit goes through the shared `lastEmitMs`, so the next span line carries it.
- The page-time stride per load (1e9) and the JSONL record shape are mine.
- The controls are recorded as `control` records by name: negative, positive, timer-resolution, tick-cost, open-clock, close-clock, close-ticks. They carry `loopStart` and `loopEnd` for the positive control.
- The marks are "start" (read by the reader), "up" and "settle". Wheel and fit steps mark "up" at the input, not at a mouse button.
- The README paragraph says its sentence "takes no timing" holds for the default path, in addition to the observe-mode text.

## Departures and ambiguous readings

- I read the agent definition from WT's copy (D:/wt/recentre-1220/.claude/agents/worker.md), because the brief forbids anything under C:/dev/spatial-ide and the system prompt told me to read worker.md first.
- Extra runs not in the brief, before commit 1: a vitest run of the commit-1 files, two tsc runs and one reader test run (w-03 to w-06), and a foreground `node --check` of the four e2e files before commit 3. The first tsc run (w-04, rc 2) failed on the type errors quoted above; I fixed them before committing.
- Commit 3's message carries a second trailer line `Claude-Session: https://claude.ai/code/session_01JeU7h98xrTorztiep3Zgmg`. The harness attribution note given to me during the work asked for it from then on; commits 1 and 2 were already made without it.
- For M5 and M8 I ran more than their own test file (M5 on stallTrace.test.ts plus watchdog.test.ts; M8 on all three product test files), because the form's predicted failures name T1 and T9.
- The ceiling count above is my own sum from `git show --numstat`, not the scripted `git log --no-merges --numstat` of step 7.
- A script of mine, edit3.mjs, applied the commit-3 harness edits, and fix1.mjs and fix2.mjs the typing fixes. All are in my folder.

## Hold lines (every m- file has the same two-line shape; "pid N" is the shell's pid from the hold line)

Each hold line reads `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:<pid> also=bash.exe:<pid2> (...)` and was followed by `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FFFF (cores 0-15)`. No hold script exit code of 96 to 99 occurred.
- m-01 pid 33108 (also pid 83024)
- m-02 pid 77192 (also pid 8044)
- m-03 pid 56852 (also pid 82404)
- m-04 pid 51336 (also pid 68672)
- m-05 pid 8612 (also pid 35472)
- m-06 pid 44184 (also pid 33272)
- m-07 pid 64632 (also pid 57064)
- m-08 pid 76420 (also pid 69940)
- m-09 pid 44168 (also pid 77152)
- m-10 pid 38860 (also pid 56336)
- m-11 pid 63120 (also pid 45496)

## Files I wrote

In D:/wt-data/recentre-s1-1220: c-01-msg.txt, c-02-msg.txt, c-03-msg.txt, edit3.mjs, fix1.mjs, fix2.mjs, mut-run.mjs, the logs w-01 to w-12 (w-01-npm-ci-viewer, w-02-build-at-B, w-03-precheck-vitest, w-04-precheck-tsc, w-05-precheck-tsc2, w-06-precheck-reader, w-07-vitest-c3, w-08-reader-test-c3, w-09-check-all plus three w-09-check-*.log, w-10-mut-m01-m11, w-11-mut-m12-m28, w-12-verify), the m-01 to m-11 hold files, and tmp/ (vitest JSON outputs and TMP use). All logs are under 20 MB (largest 10,831 bytes).

In the repo: the 13 files of the three commits (6 in commit 1, 2 in commit 2, 5 in commit 3). The built `dist/` and `src/generated/` are untracked or ignored (porcelain is empty). I did not write the report file.

No call was refused.

---

*Custodian's filing note (2026-12-20): the S1 worker's hand-back, whole as it arrived, its lines without the two-space indent the message frame adds (18166 bytes, sha256 0964f139fe8d5b05b3c00b6b87ae3ad0e03bc2a9538e948cc5fb3211ec858e3d). Worker ad6a57f3960dd4d94 (worker-high), claude-sonnet-5-5 alone by the facts script, its calls from 2026-12-20T18:05:34Z to 2026-12-20T18:25:07Z; dispatched at 2026-12-20T18:04:52Z with a brief of 15541 bytes, sha256 42bd402907f20aca2b7ac7bafe65ed6ed75370a9f6d6e85181fd818a8a7b4331. The main checkout appears only as the recorded starting folder of 58 Bash calls, the shell's own. Checked by the custodian by script, each printed passed: the worktree at 027c0b1ce894a65807ab900be9786068c010f00f; the worktree clean; three commits on B, none a merge; nothing published: no remote branch; thirteen files changed, all under frontends/shell/; the counting command of §7 sums to 867 lines (865 added, 2 removed), as the worker summed; the verify log holds the dist-clean failure and ends rc=1. The stop went to the advisor at once, with the ways out the custodian sees and no recommendation; nothing is retried or resumed before the advisor rules. Read by the custodian beside it: commit 3's message carries a Claude-Session line, commits 1 and 2 do not; the worker ran pre-commit checks the brief did not order and says so.*
