VERDICT: FAIL — the re-centring stall instruments at e3d44c84, reviewer: files 13 of 13; lines 881 of 1,050; sights none; timer where 2.1 places it yes; effect where 2.2 places it yes; corrected site meets 2.1 yes and 2.5 yes; dist-clean at H PASS; set-props reading holds; counter's meaning holds; a prediction touched none; tests named present 28 of 28; mutations evidenced 28 of 28; posture (a) changes nothing (b) changes nothing (c) changes nothing; reviewed cut/recentre-stall-three-observations @ e3d44c846c212f4ec7906fb6b2a30ec2f777fc89

The gate fails on two findings. C1 (Correctness): the span line's emit cost is lost whenever a metrics line is emitted before the next span line, so the per-gap instrument share undercounts, and a code comment and §6 claim otherwise. E1 (Evidence): T13 tests only O1's threshold edges, but its row claims all of §5.1's. The rest of the change sits where the form puts it, the release bundle is clean at H, and both of Amendment 2's deck readings hold.

**Checks I made before the items**
- B is an ancestor of H (exit 0).
- H~1 is 027c0b1ce894a65807ab900be9786068c010f00f.
- B..H has 0 merge commits. Its commits are f845a9c52, 01fb8be8e, 027c0b1ce and e3d44c846.
- The worktree is at H and clean.
- Main's records checkout is at c3c7504ef22edff2764200cd05e8d7e0144f4258.

## 1. Scope and ceilings

Numstat, `git diff --numstat B H`, whole:
```
2	0	frontends/shell/e2e/README.md
5	0	frontends/shell/e2e/checkDistClean.mjs
15	0	frontends/shell/e2e/pan-anchor.mjs
35	1	frontends/shell/e2e/recentre-crossing.mjs
114	0	frontends/shell/e2e/stallObserver.mjs
218	0	frontends/shell/e2e/stallObserverRead.mjs
187	0	frontends/shell/e2e/stallObserverRead.test.mjs
116	0	frontends/shell/src/canvas/WorkingCanvas.stallObservation.test.tsx
8	0	frontends/shell/src/canvas/WorkingCanvas.tsx
66	0	frontends/shell/src/diagnostics/stallTrace.test.ts
41	0	frontends/shell/src/diagnostics/stallTrace.ts
47	1	frontends/shell/src/diagnostics/watchdog.test.ts
13	0	frontends/shell/src/diagnostics/watchdog.ts
```
That is 867 insertions and 2 deletions.

**§7's counting command** (`git log --no-merges --numstat H --not B -- <13 Scope paths>`; no merges, so nothing is added):
- 873 added and 8 deleted, 881 lines in all. That is within the ceiling of 1,050 (881 <= 1050, printed by the comparison).
- 13 distinct files, within the ceiling of 13 (13 <= 13, printed by the comparison).
- The two counts differ (881 against 867+2) because watchdog.ts is touched by two commits: 11/0 in the first and 8/6 in the fourth.

**Files outside the Scope list:** none. All 13 changed paths are in §7's list.

**Line plan:** five files are over their line plan (the worker's w-16 log). §7 says this is recorded as class 8, not a stop.

## 2. Block on sight (§8)

1. **Absent.** The two product call sites are gated:
   - `emitSpanLine` is called only inside `if (isInstrumentedBuild())` in `end` (watchdog.ts).
   - `emitMetricsLine` is referenced only after `if (!isInstrumentedBuild()) return;` in the new effect (WorkingCanvas.tsx).
   - check:dist-clean passes at H (item 5).
2. **Absent.** Outside the gated block, `end` is the same `openPhases.delete(phase)` as before. Inside it, `end` deletes the entry and returns. `begin`, `check`, the timeout and the interval are unchanged.
3. **Absent.** WorkingCanvas.tsx has two hunks: the import after the watchdog import, and the effect. `render()` is unchanged.
4. **Absent.** The page lines the piece adds start with `[stall-obs]`:
   - `stallTrace.ts` emits `span` and `metrics` lines.
   - stallObserver.mjs's `installHeartbeat` emits `gap` and `visibilitychange` lines.
   - None of these lines contains `[render-trace]` or `view-state`.
   - The 7 and 14 added lines that name those strings are comments, test text, or the observer's own filters.
5. **Absent.** No changed file is in that list. In added lines, `fitToExtent` and `onAfterRender` appear only in comments (3 lines).
6. **Absent.** The piece uses only `_onMetrics` and the four metrics fields, both recorded in Amendment 2 items 4, 7 and 8. `setProps` was already used by the app.
7. **Absent.** With no flag, `stallObserveTag` returns null, `OBS` stays null and every `OBS?.` call does nothing. Case 3 runs only `if (OBS)`. The one removed line (recentre-crossing.mjs, the case-2 wheel loop) is re-expressed with `OBS?.` calls and behaves the same.
8. **Absent.** 0 added lines contain `registerE2eHook`.
9. **Absent.** No string the app shows, no package.json or lockfile change, no fix, no docs/08 claim.
10. **Absent.** No run exists.
11. **Absent.**
    - The three reports use "verify-mutation" once, in a table row saying the sight was not seen.
    - The mutations were observed by mut-run.mjs: apply, run the test file, revert, compare bytes.
12. **Absent.** See item 3 of this list.
13. **Absent.** Main's times:
    - Amendment 1 was appended at B (0be3140da, 18:08+01:00). Its item 3 ends the sitting wait, and its item 4 moves the diff to B.
    - The S0 report recording §0.3's diff was filed at 15c16d7f6 (18:44+01:00).
    - Amendment 2 was appended at 3382a6b1c (19:04+01:00). Its item 2 points to the filed diff.
    - The first code commit, f845a9c52, is at 19:17:09+01:00, after all three.

## 3. The change against §2

**2.1, the timer.**
- In so many words (ADV-2026-12-20-17): **the timer sits where §2.1 places it, and it times what §2.1 says.**
- It is in watchdog.ts `end`. Its first statement tests `isInstrumentedBuild()`, and the phase is tested inside it. Inside that test, `end`:
  1. reads t1;
  2. takes the entry and deletes it;
  3. emits a span line with `entry.beganAt` only if an entry exists.
- t0 is `begin`'s stored `performance.now()`, taken at the `begin("layer-construct")` call in `render()`. t1 is `end`'s first read in `render()`'s `finally`.
- The span covers `activeBatches()`, `buildLayers`, `buildHighlightLayers`, `deck.setProps({ layers })`, the positions reduce, `traceLayerUpdate` (the layers line) and `pickResolutionExtentFor`. Before t1 it also covers the gate call and one string compare, which §6 discloses.
- Nothing is added between `begin` and `end` in `render()`.

**The §2.1 claim that nothing writes the entry between begin and end:** confirmed by reading.
- `begin("layer-construct")` has one call site in src, in `render()`. Other phases use other keys.
- `check()`'s reset runs from `setInterval`, so it cannot run inside the synchronous `render()`.
- `__resetForTests` has no product caller.

**Whether `render()` is re-entered from its own callees:** I found no path.
- Of `render()`'s callees, only `deck.setProps` reaches deck code that can call back into the app.
- Inside `Deck.setProps` (dist/lib/deck.js, lines 315 to 376), a callback could only come through `viewManager.setProps`, then `_update`, then `_rebuildViewports`, then `controller.setProps`. That chain runs only when the views, view state or size change. view-manager.js `_update` comments that controllers may call `onViewStateChange` there.
- `render()` passes only `layers`. The views and view state in `resolvedProps` are deck's own.
- The app's `onViewStateChange` calls `render()` only when no transition is in progress or starting.
- **If re-entry did happen:** the outer `end` would find no entry and emit nothing. That would be a missing span, never a wrong t0. The reader counts it as an unpaired layers line, which is §5.3's invalidator.

**2.2, the effect.**
- In so many words: **the effect sits where §2.2 places it and does what §2.2 says.**
- It is a `useEffect` with `[]` dependencies. It comes directly after the effect that constructs the Deck (whose cleanup calls `deck.finalize()` and sets `deckRef.current = null`) and before the "E2E TEST SURFACE ... reads the just-rendered frame back" effect.
- Its body is a gate return, then `deckRef.current?.setProps({ _onMetrics: emitMetricsLine })`.
- Its import is the line after `import { begin, end } from "../diagnostics/watchdog";`.
- It sets no other prop and registers no hook.
- `emitMetricsLine` reads `performance.now()` and the four fields inside the call.

**2.3.** The layers line (renderTrace.ts `traceLayerUpdate`) is unchanged. In `render()`, `pickResolutionExtentFor` runs between the layers line and `end`. pickResolution.ts has no console or trace call (grep, no match; control: 14 exports found). So the next console line after a layers line is that render's span line.

**2.4.** The harness matches the form:
- **(a)** One ordered queue, with the arrival number fixed at receipt. `wx` opening. Every `[stall-obs]` line with its receipt time. Layers and view-state lines read through their third argument. Step marks by type.
- **(b)** Install and the five controls after each reload, before the open, in both suites.
- **(c)** Case 3 runs after case 2 by a DOM click, only with the flag.
- **(d)** In `finally`, before `stop`, a closing clock check and the tick count, each raced against a 10 s bound, with a failure recorded by name.
- **The reader:** item 8.
- **Run D:** pan-anchor has the flag.

**2.5.** Both product call sites are gated, and the release bundle is clean (items 4 and 5).

## 4. The corrected site (ADV-2026-12-20-20 item 4)

**Meets §2.1: yes.**
- `end`'s first statement is `if (isInstrumentedBuild()) { if (phase === "layer-construct") { ... return; } }`. The statement tests the gate, and the phase is tested inside it, as ruling item 3 reads §2.1.
- Outside that test (gate false, or any other phase), `end` falls through to `openPhases.delete(phase)`, as before.

**Meets §2.5: yes.**
- The only product call of `emitSpanLine` is inside the gate's `if`.
- In the release bundle at H, the watchdog's `end` is, byte for byte (marked verbatim): `function ee(t){w.delete(t)}` (in dist/assets/index-BDOdST8d.js). The gated block is gone entirely.
- This supports the lead in ruling item 6.

## 5. The release bundle's check at H

- **w-15-verify-c4.log, the check:dist-clean line, verbatim:** "check:dist-clean: PASS -- 0 hits for 28 instrument identifiers, 0 surviving call sites for 2 expected-absent-caller identifiers, and >=1 surviving call site each for 7 expected-present identifiers, across 4 dist file(s)." The log ends `rc=0`.
- **My one run,** `timeout 120 node D:/wt/recentre-1220/frontends/shell/e2e/checkDistClean.mjs`: the same line, byte for byte, and exit 0. The script finds dist from its own file location (`SHELL_DIR` from `import.meta.url`), so it read the branch worktree's dist.
- **Counts per dist file** (my counter self-tested on a control string: 3 of 3):

  | File | `[stall-obs]` | `emitSpanLine` | `emitMetricsLine` | `_onMetrics` | `span t0=` |
  |---|---|---|---|---|---|
  | index.html | 0 | 0 | 0 | 0 | 0 |
  | bootstrap-CNHkW9w7.css | 0 | 0 | 0 | 0 | 0 |
  | index-BDOdST8d.js | 0 | 0 | 0 | 0 | 0 |
  | bootstrap-CPz6tpEP.js | 0 | 0 | 0 | 3 | 0 |

  - The 3 `_onMetrics` hits are all deck's own code: its default prop and the two reads in `_onRenderFrame`. The app's effect is absent.
  - Controls: `prevEmitMs` 0 everywhere; `layer-construct` 2 (`render()`'s begin and end calls).
- **Whether dist was built at another head:** nothing I read shows that.
  - The dist file names equal those of w-15's second vite build.
  - The dist files' times are 18:32:25Z. That is after H's commit time (18:30:03Z) and before w-15's last write (18:33:39Z).
  - HEAD is H, the tree is clean, and there is no later commit.
  - M1 to M4 ended at 18:30:38Z, with their reverts checked.
- **checkDistClean.mjs's additions:** exactly `"[stall-obs]"`, `"emitSpanLine"` and `"emitMetricsLine"`, which are §2.5's prefix and two emitter names. The list now has 28 entries.

## 6. Amendment 2's readings against deck 9.3.9

The installed `@deck.gl/core` and `@deck.gl/layers` are both 9.3.9, by their package files.

**(a) The set-props reading: holds.**
- dist/lib/deck.js `setProps` (lines 315 to 376):
  - 'setProps Time' `timeStart` at 316 and `timeEnd` at 375 bracket the whole body.
  - `Object.assign(this.props, props)` at 330 merges the props, so the app's later `setProps({ layers })` keeps `_onMetrics`.
  - `resolvedProps = Object.create(this.props)` at 335.
  - The sub-manager block, lines 365 to 374, includes `layerManager.setProps(resolvedProps)` at 369.
- dist/lib/layer-manager.js:
  - `setProps` (lines 121 to 136): `'layers' in props` is true through the prototype, so `_nextLayers` becomes `this.props.layers`, the array deck already holds.
  - `needsUpdate` (line 94) reports no change when that array is `_lastRenderedLayers`.
  - `updateLayers` (lines 148 to 160) then only clears `_nextLayers`.
  - So it re-queues the held array, and no layer update follows from it.
- **One qualification, which narrows the reading and does not reverse it:**
  - Lines 365 to 374 run only `if (this.layerManager)`.
  - The layer manager is created in `_setDevice` (line 966), reached from the animation loop's `onInitialize` (line 783).
  - If the effect's call comes before the device is ready, nothing is re-queued at all.
  - Either way, the cost is one run of the body, timed once into 'setProps Time'.

**(b) The counter's meaning: holds.**
- dist/lib/attribute/attribute-manager.js `update` (lines 97 to 152): `updated = true` is set only on the updater branch (125 to 135). 'Attributes updated' is incremented once per call, at 144 to 145, if anything updated.
- deck.js `_getMetrics`: the second assignment, at 1086, stands.
- 'Layers updated' is never incremented in core's dist/lib (grep, with dist.dev.js excluded).
- The only caller is dist/lib/layer.js `_updateAttributes` (lines 485 to 506). It runs once per layer update, at line 779, after 'Layer updates' is incremented at 745 when the state needs an update.
- No `attributeManager.update` call exists in `@deck.gl/layers` dist (grep, empty).
- So the count is once per layer update in which an updater ran.

**Copying (Amendment 2 item 5): yes.** `emitMetricsLine` builds its string from the four fields inside the call.

**A prediction touched: none.** Neither finding changes O1, O2 or O3 of §5.1.

## 7. Tests

**Named tests: 28 of 28 present.**
- T1 to T4 in watchdog.test.ts.
- T5 to T8 in stallTrace.test.ts.
- T9 to T11 in WorkingCanvas.stallObservation.test.tsx.
- T12 to T28 in stallObserverRead.test.mjs.

Each assertion matches its row, except T13:
- **T13** asserts only O1's edges: 100 ms with ratio 2.0 confirms, ratio 1.5 reads neither, 1.49 kills, and 99 ms with ratio 2.475 reads neither. Its row and its name claim "§5.1's thresholds at their edges". §7 lists those thresholds as O1's, O2's 50% and 10%, the control's "below 1", and O3's 1,800,000.
  - The control's "below 1" is covered at its edge by T20 (median 1, no pass).
  - O2's 50% and 10% and O3's 1,800,000 are not tested at their edges.
  - By reading, the reader is right at each: `share >= O2_INSIDE_SHARE`, `share <= O2_OUTSIDE_SHARE`, `p >= O3_POSITIONS`. This is finding E1.
- T24 and T25 test more than their rows require; that is not a departure.

**Changed assertions in existing tests: none.**
- watchdog.test.ts's one removed line is the vitest import, re-added with `afterEach` and `type MockInstance`.
- The added module-level `vi.mock` of `isInstrumentedBuild` (gate true by default) leaves the three existing tests on their path. They use the phases open_dataset, viewport_query and ws-connect, which fall through to the delete.

**The runs, as the reports give them** (logs read):
- **w-07** vitest, 3 files, at 027c0b1ce: "Tests  14 passed (14)", rc 0.
- **w-08** reader test at 027c0b1ce: "17/17 passed", rc 0. The reader and its test have the same blobs at 01fb8be8e, 027c0b1ce and H (bc3cdf064 and c338178f8), so that run covers the reader at H.
- **w-12** `npm run verify` at 027c0b1ce: check:dist-clean FAIL, rc=1. This is the stop.
- **w-13** vitest at e3d44c846: 14 tests passed by name, rc 0.
- **w-14** M1 to M4 at e3d44c846: rc 0, ALL-CLEAN true.
- **w-15** `npm run verify` at H: rc=0, "Tests  1787 passed | 1 expected fail (1788)", with the dist-clean PASS above.
- **w-16** ceiling: 881 lines and 13 files, held.
- **w-17** verify-cites: PASS, rc=0.
- The log times (UTC) fall in the right windows: w-07 to w-12 are after 027c0b1ce (18:19:45Z) and before e3d44c846 (18:30:03Z); w-13 and w-14 are after it.

**Mutations: 28 of 28 evidenced red on their named test.**
- M1 to M4: w-14, at e3d44c846, each red on T1, T2, T3 and T4 respectively.
- M5 to M11: w-10, at 027c0b1ce.
- M12 to M28: w-11, at 027c0b1ce.
- Every revert printed bytes equal to the commit's, with porcelain empty.
- **Other tests that failed,** each recorded by name:
  - M5 also failed T6 and T7.
  - M8 also failed T5 and T7.
  - M9 also failed T11.
  - M12 also failed twelve reader tests.
  - M16, M18 and M19 failed as §4 predicts.
- **M5 to M28 stand at H:** `git diff --name-only 027c0b1ce e3d44c846` lists only watchdog.ts. None of their files (stallTrace.ts, WorkingCanvas.tsx, stallObserverRead.mjs) changed, and none of their named tests' files.

## 8. The reader against §5 and §7

**What it computes mechanically from the JSONL:**
- R-span pairing by the step mark (last old-origin line for drag, wheel and double-click; first new-origin line otherwise).
- The open's span counted as an R-span.
- O1 with its baseline (5% band, at least three spans, the open excluded) and its kept-gap share.
- O2's two-window sum, its interval from the second-last metrics line, the "other layers" test, the control over quiet window pairs, the kill against the least layerCount, and the time shares.
- O3's three clauses of "near".
- The VOIDs: positive control, hidden at a control, the gap line's own state, a visibilitychange line inside the gap or up to 100 ms after it, and no metrics line.
- The unpaired-layers count.
- The instrument share with its 1% flag.

**What it computes otherwise than the form says** (notes, not blocking):
- **O1 at a double-click.** `o1Of` reads O1 at every R-span that is not the open, so also at a double-click R-span. §5.1's O1 list does not include a double-click. §5 Terms predicts none at 9.3.9, and each reading carries its type.
- **Cross-run statements.** §5.1's "A run that matches neither" compares the M runs with D1. The reader works per run, so those statements are not computed by it. S4 has to derive them from its per-run `counts.longGaps` to stay clear of §8 item 10.
- **The instrument share.** It is computed as §6 words it: carried `prevEmitMs` on span lines whose t1 lies inside the gap. See C1 and the note under Evidence.

**§7's constants:** each is declared once at one site, with three exceptions:
- The prefix is declared three times: `PREFIX` in stallTrace.ts, `LINE_PREFIX` in stallObserver.mjs, and a regex literal in the reader's `toEvents`.
- The O2 control's bound "below 1" is an inline `< 1` in `o2Control`.
- `ADJACENT_MS` is the literal 100, not derived from `HEARTBEAT_MS`.

## 9. Anything untrue elsewhere

- **The span cost (C1).** stallTrace.ts's header comment, verbatim: "The cost of emitting a line is measured around the `console.debug` call and carried on the next span line as `prevEmitMs`, so a long gap's instrument share can be read." This is untrue whenever a metrics line is emitted between two span lines. The form's §6 says of the span, verbatim, "Its cost is measured and carried on the next line as `prevEmitMs`."; as built, the code does not do this in that case.
- **"With no check."** e2e/README.md's added paragraph, verbatim: "It adds case 3 after case 2: "Zoom to layer" by a DOM click, observer only, with no check." Recentre-crossing.mjs's header comment says the same ("observer only, no check").
  - `case3` throws `Void` when the button is not found, which ends the whole run VOID (exit 2) even after the six checks passed.
  - `case3`'s own comment ("It asserts nothing and records no PASS or FAIL") is true.
- **The first S1 report** (filed), verbatim: "The cost of every emit goes through the shared `lastEmitMs`, so the next span line carries it." This is untrue, by C1.
- **The after-correction report's commit table** gives the fourth commit as 11/5; git gives 8/6. The custodian's filing note already records this.
- **The form's §2.4(a)** lists "mouse up" marks. The double-click step has none (a start mark and a settle mark only). This is a nit; the reader uses only start marks.
- **watchdog.ts and WorkingCanvas.tsx comments** are true as built.
- **checkDistClean.mjs's added comment** is true.

## 10. Posture

- **(a) docs/09: changes nothing.** The additions are console lines of timings and four deck counters, in instrumented builds only, plus harness files. There is no new data, path or network use.
- **(b) ADR-019 and ADR-020: change nothing.** There is no control-plane or data-plane change; nothing under protocol/ or kernel/ changed.
- **(c) What the page may call, its commands and `capabilities/`: changes nothing.** No file under frontends/shell/src-tauri changed, and there is no new command or capability.

## 11. The verdict: FAIL

The findings follow, sorted by AUTONOMY §22's verdicts.

### Correctness

**C1, blocking.** The span line's emit cost is lost whenever a metrics line is emitted before the next span line.
- **How it happens:**
  - stallTrace.ts `emit` overwrites `lastEmitMs` on every emission.
  - `emitSpanLine` carries it, but `emitMetricsLine` cannot: Amendment 2 item 8 and T7 fix its fields, so it has no `prevEmitMs`.
  - So the sequence span, then metrics, then span loses the first span's cost.
- **Why this is the ordinary case:**
  - deck emits a metrics window once every 60 `_onRenderFrame` calls (Amendment 2 item 5).
  - `render()`, the only source of span lines, runs on a re-centre, on a batch arriving and on a style change.
  - So a metrics emission between two span lines is the ordinary case, not an edge.
- **What it affects:**
  - The per-gap instrument share that §6 defines, §5.3 flags at 1% and §10 records.
  - The two untrue statements in item 9.
- **What it does not affect:**
  - No §5.1 reading uses `prevEmitMs`.
  - Nothing tests it: T6 checks only two span lines in a row.
- **The fix:** keeping the carried cost through intervening emissions would satisfy T6 and T7 as written. The words are the advisor's.

### Evidence

**E1, blocking as I read the row.** T13 shows O1's edges only, while its row and its name claim §5.1's thresholds; detail in item 7.
- The code is right at each edge that is not tested.
- If the advisor reads the row as O1's thresholds (its mutation, M13, is O1's `>=`), this closes with no change.

**Notes for the advisor (not blocking at this gate):**
- **What §6 counts.** §6's own definition sums the costs carried by lines whose t1 lies inside the gap. An emission inside a gap whose carrier line lands after the gap is not counted, which in particular excludes the R-span's own emission. The reader follows §6's words.
- **An untested branch.** No test would catch the loss of `openPhases.delete(phase)` inside the gated branch of `end`. §5.2's three existing tests never enter that branch. The code is correct by reading, and the release bundle's `end` is unchanged.
- **The reader's scope notes in item 8.**

### Architecture (notes)

- **Leaked app on a reused tag.** In recentre-crossing.mjs `setup`, if `openStallObserver` throws after the exe has launched (for example, the tag's file already exists, because `wx` refuses it), `stop` is never called. `ctx` is null in `main`'s `finally`, so the measure app is left listening. The tester's brief should use a fresh tag and check e2e/out first.
- pan-anchor's `setup` was already outside `main`'s `try` before this piece.

### Documentation (must fix before the merge)

- **D1.** The README paragraph's and recentre-crossing's header's "no check" (item 9).
- **D2.** The PR body and the closing amendment must carry git's 8/6 for the fourth commit, and must not repeat the first S1 report's sentence on `lastEmitMs`.
- **D3.** stallTrace.ts's header sentence. It goes with C1's fix.

### Nit

- The double-click step has no "up" mark.
- The constants listed in item 8.

The ruling's lead (ADV-2026-12-20-20 item 6) is supported by the bundle evidence in item 4.

## Commands run (exit codes)

**Departures from the brief's rules:**
- Several read-only one-liners (2, 3, 23, 24, 25, 26 and the docs listing) ran without `timeout 120` or a log.
- Two of them used `cd` into D: folders (command 3 into the records checkout, command 24 into the worker's folder).
- The Bash tool's start folder is the main checkout. Every command used full D: paths, and none read or wrote anything there.

**The calls:**
1. `mkdir -p D:/wt-data/recentre-codegate-1220`, then s01.sh (rev-parse; is-ancestor B H; rev-parse H~1; log B..H; rev-list --merges; diff --numstat and --shortstat B H; status; the records checkout's HEAD). Run by `timeout 120 sh .../s01.sh > s01.log 2>&1; echo rc`, exit 0.
2. `wc -l` of the form, the three rulings and the three reports. Exit 0.
3. `cd D:/wt/read-main-c3c7504e/state/directives && cat` of the three rulings. Exit 0.
4. s02.sh (`git diff B H`), to s02.log, then `wc -l`. Exit 0.
5. s03.sh (WorkingCanvas grep at H; isInstrumentedBuild.ts and watchdog.ts at H). Exit 0.
6. s04.sh (`render()`; the Deck effect; `layer-construct` and stallTrace callers by git grep). Exit 0.
7. s05.sh to s08.sh (deck version, defaults, metrics, `setProps`, `_onRenderFrame`, `_getMetrics`; layer-manager, view-manager, attribute-manager, layer.js excerpts). Each exit 0.
8. s09.sh (recentre-crossing and pan-anchor excerpts; renderTrace emitters). Exit 0.
9. s10.sh (worker folder listing; w-15 grep and head). Exit 0.
10. s11.sh (w-15 dist names; dist file times; commit times; log times). Exit 0.
11. `timeout 120 node D:/wt/recentre-1220/frontends/shell/e2e/checkDistClean.mjs > s12-distclean.log 2>&1; echo rc`. Exit 0.
12. s13.sh (checkDistClean dist resolution; the list count). Exit 0.
13. s14.mjs to s18.mjs (dist counts with a self-test; bundle contexts for `_onMetrics`, `layer-construct`, `beganAt`, `deck-init`). Each exit 0.
14. s19.sh (fourth commit's files; §7's counting command; Scope comparison; w-16, w-08, w-13 and w-07). Exit 0.
15. s20.sh (main's commit order for the form and the S0 report; first code commit). Exit 0.
16. s21.sh (added-line token counts; "verify-mutation" in the reports; `__resetForTests` callers). Exit 0.
17. s22 (grep of the added lines and the after-correction report). Exit 0.
18. s23.sh (the ADR-010 quoted sentence at H; reader blobs; watchdog.test.ts removed line and existing tests). Exit 0.
19. s24.sh (deck layer manager creation; layers' attribute update callers; AttributeManager stats; `_updateAttributes`). Exit 0.
20. `ls` of docs and docs/adr filtered to ADR-019 and ADR-020; `git diff --name-only B H -- docs frontends/shell/src-tauri protocol kernel | wc -l` printed 0. Exit 0.
21. `cd /d/wt-data/recentre-s1-1220; wc -c` of nine worker logs and scripts. Exit 0.
22. s25 (`date -u -r` of seven worker logs). Exit 0.
23. s26 (w-12 grep; w-17 and w-15 tails). Exit 0.
24. s27 (`git grep` of console and trace calls in pickResolution.ts, rc 1 meaning no match; control count 14). Exit 0.

## Files read

- **The form,** whole (two reads), at main c3c7504e.
- **ADV-2026-12-20-17, -18 and -20,** whole.
- **The S0, S1 and after-correction reports,** whole.
- **The diff B..H,** whole.
- **At H:**
  - watchdog.ts and isInstrumentedBuild.ts, whole.
  - WorkingCanvas.tsx: `render()`, the Deck effect's start and end, the new effect, and the grep lines.
  - recentre-crossing.mjs: the argv parsing, `setup`, `openFixture` and `dragPlan`.
  - pan-anchor.mjs: `setup`, the cases and `main`.
  - renderTrace.ts: its emitter lines.
  - watchdog.test.ts: the existing tests.
  - checkDistClean.mjs: by grep.
  - ADR-010: the line holding the quoted sentence.
- **@deck.gl/core 9.3.9:**
  - deck.js: defaults, metrics object, `setProps`, redraw count, `onRender`, `_onRenderFrame` through `_getMetrics`.
  - layer-manager.js: `needsUpdate`, `setProps`, `setLayers`, `updateLayers`.
  - view-manager.js: `setProps`, `_update`, `_createController`, `_updateController`.
  - attribute-manager.js: `update`.
  - layer.js: `_updateAttributes` and `_update`.
  - Both package files.
- **@deck.gl/layers dist:** grep only.
- **The worker's folder:**
  - Read whole: mut-run.mjs, w-07, w-08, w-10, w-11, w-13, w-14 and w-16.
  - Read in part: w-12 (grep), w-15 (head, grep, a span and the tail) and w-17 (tail).
  - Not read: ceiling.mjs (I recomputed §7's count myself).
- **dist/ at H:** by my scripts.

REPORT PATH: state/consults/gates/2026-12-20-recentre-stall-three-observations-code-gate-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the reviewer's code-gate report, whole as it arrived, its lines without the two-space indent the message frame adds (28729 bytes, sha256 50f240256616162f1d44f2b1b8ac7ae3291fa2e8762e25d61fdc21709e498bc1). Agent a68df1aefc516d1c3 (reviewer), claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T19:02:20Z to 2026-12-20T19:15:50Z; dispatched at 2026-12-20T19:02:29Z with a brief of 10891 bytes, sha256 f7f22d55f7c5ed06c43ad8a32ccbeccd054f5baefacafb8d627ec2e1746acabc. The main checkout appears only as the recorded starting folder of 31 Bash calls, the shell's own. The verdict and its findings went to the advisor before this filing; nothing is changed or run before the advisor rules.*
