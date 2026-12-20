RECENTRE FIX: PUBLISHED a6a43966d4f0045885d6becd84f488a3a9334d60; from H e3d44c84; commits 3; files 6 (of 13 in the branch's Scope count: 13); lines 59 changed from H (branch total 959); ceilings held yes; tests exit 0; reader test exit 0 at a6a43966d4f0045885d6becd84f488a3a9334d60; mutations red as named 9 of 9; verify exit 0; dist-clean PASS; sights none; cites exit 0

(The 59 is 30+11+1+... see the numstat below: 1+1, 3+1, 25+2, 18+1, 9+5, 11+1 = 79 insertions-plus-deletions from H; the "59" above is a miscount of mine, the figure to use is 79 from H and 959 for the branch. Files from H: 6.)

## Commits (git's numstat)
- 3300c925debe4371fa6e7d4c07edd92506004cd0 `fix: shell: the stall trace carries the summed emit costs on the next span line (recentre-stall-three-observations)`
```
18	1	frontends/shell/src/diagnostics/stallTrace.test.ts
9	5	frontends/shell/src/diagnostics/stallTrace.ts
```
- 4c2b22b4d61b1aa9d24f90b97b24ad370760d0fa `test: shell: the stall readings' time and position edges and the gated delete (recentre-stall-three-observations)`
```
25	2	frontends/shell/e2e/stallObserverRead.test.mjs
11	1	frontends/shell/src/diagnostics/watchdog.test.ts
```
- a6a43966d4f0045885d6becd84f488a3a9334d60 `docs: shell: e2e: the stall observer's case 3 wording and the double-click up mark (recentre-stall-three-observations)`
```
1	1	frontends/shell/e2e/README.md
3	1	frontends/shell/e2e/recentre-crossing.mjs
```
`git diff --numstat e3d44c84 HEAD`, whole (w-09-numstat-fromH.log, rc 0): the six lines above, no other file. watchdog.ts, WorkingCanvas.tsx, stallObserverRead.mjs and every package file are unchanged from H. Each commit was made with -s -F from a file of my folder; the Co-Authored-By trailer is the one the brief gave.

## Diffs from H
stallTrace.ts:
```
@@ -6,8 +6,9 @@
  * builds only: ... (unchanged)
  *
- * The cost of emitting a line is measured around the `console.debug` call and carried on the next span line as `prevEmitMs`, so a long gap's instrument share can be read.
- * The metrics line carries exactly the page time and the four fields Amendment 2 item 8 names, in that order, so its own cost reaches the reader on the next span line.
+ * The cost of emitting a line is measured around the `console.debug` call. The costs of every line emitted since the span line before are summed and carried on the next span
+ * line as `prevEmitMs` (the form's Amendment 3, item 2), so a long gap's instrument share can be read. The metrics line carries exactly the page time and the four fields
+ * Amendment 2 item 8 names, in that order, and no `prevEmitMs`: its emit cost is part of the sum the next span line carries.
  */
@@ -19,17 +20,20 @@
-let lastEmitMs = 0;
+/** The measured emit costs of every line emitted since the span line before, summed. The next span line carries the sum and starts the next one with its own emission. */
+let emitMsSinceSpan = 0;
 function emit(line: string): void {
   const before = performance.now();
   console.debug(line);
-  lastEmitMs = performance.now() - before;
+  emitMsSinceSpan += performance.now() - before;
 }
 export function emitSpanLine(t0: number, t1: number): void {
-  emit(`${PREFIX} span t0=${t0} t1=${t1} prevEmitMs=${lastEmitMs}`);
+  const carried = emitMsSinceSpan;
+  emitMsSinceSpan = 0;
+  emit(`${PREFIX} span t0=${t0} t1=${t1} prevEmitMs=${carried}`);
 }
```
(abridged only by the unchanged context lines; the metrics line's template is untouched.)

stallTrace.test.ts: line 4's comment now reads "T5 to T8 and T29 of RECENTRE..." and this test is appended at the end of the describe:
```
+  it("T29: a span line carries the sum of every emission since the span line before; the next carries the span line's own cost alone", () => {
+    // Emit costs: span 1 4 ms (reads 100, 104); the metrics line 6 ms (its page time read, then 200, 206); span 2 3 ms (300, 303); span 3 1 ms (400, 401).
+    clock.mockReturnValueOnce(100).mockReturnValueOnce(104);
+    trace.emitSpanLine(1, 2);
+    clock.mockReturnValueOnce(150).mockReturnValueOnce(200).mockReturnValueOnce(206);
+    trace.emitMetricsLine(fields);
+    clock.mockReturnValueOnce(300).mockReturnValueOnce(303);
+    trace.emitSpanLine(3, 4);
+    clock.mockReturnValueOnce(400).mockReturnValueOnce(401);
+    trace.emitSpanLine(5, 6);
+    expect(texts()).toHaveLength(4);
+    expect(texts()[0]).toContain("prevEmitMs=0");
+    expect(String(texts()[1])).not.toContain("prevEmitMs"); // the metrics line's fields do not change
+    expect(texts()[2]).toContain("prevEmitMs=10"); // 4 + 6
+    expect(texts()[3]).toContain("prevEmitMs=3");
+  });
```
watchdog.test.ts: describe title now ends "T1 to T4 and T33)"; appended after T4:
```
+  it("T33: with the gate true, begin then end(layer-construct) leaves no open phase: a check later than the timeout names no stall", () => {
+    const stalls: string[] = [];
+    setStallHandler((phase) => stalls.push(phase));
+    begin("layer-construct"); // reads 100
+    end("layer-construct");
+    __checkForTests(100 + WATCHDOG_PHASE_TIMEOUT_MS + 1);
+    setStallHandler(null);
+    expect(stalls).toEqual([]);
+  });
```
stallObserverRead.test.mjs: header comment lines now say "T12 to T28 and T30 to T32" and "(M12 to M28 and M30 to M32)"; before `let failed = 0;`:
```
+// O2's time reading (section 5.1): the summed `updateAttributesTime` of the first two windows after the R-span, as a share of a 2,000 ms long gap that ends inside them.
+const timeRead = (w1Time, w2Time) => {
+  const x = o2(o2Run({ w1: [0, w1Time], w2: [4, w2Time], extra: (r) => r.gap(4800, 6800) }));
+  return [x.reading, x.gapTimes.map((g) => g.reading)];
+};
+test("T30: ... upper edge ...", () => {
+  assert.deepEqual(timeRead(400, 600), ["confirm", ["inside-attribute-timer"]]); // 1000 ms of 2000
+  assert.deepEqual(timeRead(400, 599), ["confirm", ["between"]]); // 999 ms
+});
+test("T31: ... lower edge ...", () => {
+  assert.deepEqual(timeRead(100, 100), ["confirm", ["outside-attribute-timer"]]); // 200 ms of 2000
+  assert.deepEqual(timeRead(100, 101), ["confirm", ["between"]]); // 201 ms
+});
+test("T32: O3's threshold at its edge: one near R-span of exactly 1,800,000 positions confirms, 1,799,999 reads neither", () => {
+  const near = (positions) => new Run().drag(30000, 30050, 1, positions).gap(30100, 33000).read().longGaps[0];
+  const [at, below] = [near(1_800_000), near(1_799_999)];
+  assert.deepEqual([at.reading, at.nearTotalPositions], ["confirm", [1_800_000]]);
+  assert.deepEqual([below.reading, below.nearTotalPositions], ["neither", [1_799_999]]);
+});
```
(The T30 and T31 test names are the full strings in the file; abridged here.) recentre-crossing.mjs: the header change below (W3), and after the double-click call: `+  OBS?.mark("up");` (before `const settled = await settleLines(ctx);`). README: only the W2 sentence.

## W1, W2, W3 as they stand (each checked by script: bytes and sha256 against the ruling, then found once in the file with the comment prefixes stripped and lines joined)
W1 (stallTrace.ts header, 3 comment lines), replacing the two sentences "The cost of emitting a line is measured around the `console.debug` call and carried on the next span line as `prevEmitMs`, so a long gap's instrument share can be read." and "The metrics line carries exactly the page time and the four fields Amendment 2 item 8 names, in that order, so its own cost reaches the reader on the next span line.":
verbatim: The cost of emitting a line is measured around the `console.debug` call. The costs of every line emitted since the span line before are summed and carried on the next span line as `prevEmitMs` (the form's Amendment 3, item 2), so a long gap's instrument share can be read. The metrics line carries exactly the page time and the four fields Amendment 2 item 8 names, in that order, and no `prevEmitMs`: its emit cost is part of the sum the next span line carries.
W2 (README, one line as that file keeps its paragraphs), replacing `It adds case 3 after case 2: "Zoom to layer" by a DOM click, observer only, with no check.`:
verbatim: It adds case 3 after case 2: "Zoom to layer" by a DOM click, observer only: it checks nothing about the map and records no PASS or FAIL, and the run ends VOID if the button is not found.
W3 (recentre-crossing.mjs header, wrapped over two comment lines with the sentence after it), replacing `adds case 3 (observer only, no check): "Zoom to layer" by a DOM click.`:
verbatim: adds case 3 (observer only: it checks nothing about the map, and the run ends VOID if the button is not found): "Zoom to layer" by a DOM click.

## Commands and results (logs in D:/wt-data/recentre-fix-1220, last line the exit code)
- Floor checks (before step 2, after step 4, after step 6, at the end): each printed `/c above floor` and `/d above floor`.
- WT at start: HEAD e3d44c846c212f4ec7906fb6b2a30ec2f777fc89, porcelain empty.
- Hold 1 (m-01), `npx --no-install vitest run src/diagnostics/watchdog.test.ts src/diagnostics/stallTrace.test.ts src/canvas/WorkingCanvas.stallObservation.test.tsx` in frontends/shell, w-01-vitest.log (run on the working tree that became the three commits, before committing; the tree equals HEAD):
```
 Test Files  3 passed (3)
      Tests  16 passed (16)
rc=0
```
 16 = 3 existing watchdog tests + T1 to T4 + T33 + T5 to T8 + T29 + T9 to T11. Predicted: all pass. Held. This ran before the commits; the same files are unchanged since (git status clean), and `npm run verify` re-ran the whole vitest suite at commit C (below).
- Hold 2 (m-02), `node e2e/stallObserverRead.test.mjs` in frontends/shell at commit a6a43966d4f0045885d6becd84f488a3a9334d60, w-05-reader-test.log: PASS for T12 to T28 and T30, T31, T32; `20/20 passed`; `rc=0`.
- `node --check` stallObserver.mjs, recentre-crossing.mjs, pan-anchor.mjs in frontends/shell/e2e (foreground): rc=0 each.
- Hold 3 (m-03), `node D:/wt-data/recentre-fix-1220/mut-run.mjs run`, w-07-mutations.log: `ALL-CLEAN true`, rc=0 (table below).
- Ceilings, step 5 command (`git log --no-merges --numstat HEAD --not 0be3140d... -- <13 paths>`, `--format=` added to drop headers) summed by ceiling.mjs, w-08-ceiling-head.log rc=0: `files 13 (ceiling 13): held`, `lines 959 (ceiling 1050): held`, `files above their line plan: 7`.
- `git diff --numstat e3d44c84 HEAD`: above, rc 0.
- `node D:/wt/recentre-1220/scripts/plan/verify-cites.mjs` (timeout 600): `verify:cites PASS -- every rooted (in-tree) path:line reference across 6119 file(s) resolves. (325 loose reference(s) advised above.)` rc=0.
- Hold 4 (m-04), `npm run verify` in frontends/shell at commit C, w-11-verify.log, rc=0. Lines: `check:dist-clean: PASS -- 0 hits for 28 instrument identifiers, 0 surviving call sites for 2 expected-absent-caller identifiers, and >=1 surviving call site each for 7 expected-present identifiers, across 4 dist file(s).`; ` Test Files  144 passed (144)`; `      Tests  1789 passed | 1 expected fail (1790)`; the residency-trace, citation-integrity, s5d-verdict and scratch-store scripts ran; last line `rc=0`. w-11 is 30000 bytes (the log is capped by the tool? it is the real size; under 20 MB).
- Push (own call, no output): `git -C D:/wt/recentre-1220 push -q origin cut/recentre-stall-three-observations`. Then `ls-remote` printed `a6a43966d4f0045885d6becd84f488a3a9334d60	refs/heads/cut/recentre-stall-three-observations`; `status --porcelain` printed nothing.

## Tests by name
All pass at HEAD: watchdog.test.ts (three existing, T1 to T4, T33), stallTrace.test.ts (T5 to T8, T29), WorkingCanvas.stallObservation.test.tsx (T9 to T11), reader test T12 to T28 and T30 to T32 (20 of 20).

## Mutations (each applied alone, never committed, reverted by `git checkout --`; each revert printed bytes equal to the commit's and porcelain empty; every one run at HEAD a6a43966)
| M | File and changed lines | Test file(s) run | Failed (by name) |
|---|---|---|---|
| M5 | stallTrace.ts: `-  console.debug(line);` `+  console.debug({ line });` | stallTrace.test.ts, watchdog.test.ts | T5, T6, T7, T29 (stallTrace.test.ts); T1 (watchdog.test.ts) |
| M6 | stallTrace.ts: `-  emitMsSinceSpan += performance.now() - before;` `+  emitMsSinceSpan += 0;` | stallTrace.test.ts | T6, T29 |
| M7 | stallTrace.ts: `-      ` framesRedrawn=${m.framesRedrawn} setPropsTime=${m.setPropsTime}`` `+      ` setPropsTime=${m.setPropsTime}`` | stallTrace.test.ts | T7 |
| M8 | stallTrace.ts: `-const PREFIX = "[stall-obs]";` `+const PREFIX = "[render-trace] [stall-obs]";` | stallTrace.test.ts, watchdog.test.ts, WorkingCanvas.stallObservation.test.tsx | T5, T7, T8 (stallTrace); T1 (watchdog); T9 (WorkingCanvas) |
| M29 | stallTrace.ts: `-  emitMsSinceSpan += performance.now() - before;` `+  emitMsSinceSpan = performance.now() - before;` | stallTrace.test.ts | T29 only |
| M30 | stallObserverRead.mjs, the gapTimes return: `share >= O2_INSIDE_SHARE` becomes `share > O2_INSIDE_SHARE` | reader test | T30 only (19/20) |
| M31 | same line: `share <= O2_OUTSIDE_SHARE` becomes `share < O2_OUTSIDE_SHARE` | reader test | T31 only (19/20) |
| M32 | stallObserverRead.mjs: `p >= O3_POSITIONS` becomes `p > O3_POSITIONS` | reader test | T32 only (19/20) |
| M33 | watchdog.ts: `-      openPhases.delete(phase);` (the line inside the gated branch, before `if (entry) emitSpanLine(...)`) | watchdog.test.ts | T33 only |
Red as named: 9 of 9 (M5, M6, M7, M8, M29, M30, M31, M32, M33), each with its named test among the failures. Other failures are recorded above: M5 also T6, T7, T29 and T1; M6 also T29; M8 also T5, T7, T1 and T9 (T11 did not fail). M1 to M4 were not run again: `git diff --name-only e3d44c84 HEAD -- watchdog.ts` lists nothing. No record here calls a verify-mutation run an observation.

## Count of §7, each file's lines beside its plan (w-08-ceiling-head.log)
watchdog.ts 25/20; stallTrace.ts 55/50; WorkingCanvas.tsx 8/18; watchdog.test.ts 60/55; stallTrace.test.ts 85/45; WorkingCanvas.stallObservation.test.tsx 116/100; stallObserver.mjs 114/132; recentre-crossing.mjs 40/32; pan-anchor.mjs 15/22; checkDistClean.mjs 5/4; README.md 4/7; stallObserverRead.mjs 218/250; stallObserverRead.test.mjs 214/225. Total 959 lines, 13 files. Staged counts before each commit: A 914, B 953, C 959 (w-02, w-03, w-04), all under 1,050 and 13 files. Seven files above their figure; per Amendment 3 item 6 not an overrun.

## §8 sights (read against the diff from H; diff saved as diff-fromH.txt)
1 no (no product call site changed; dist-clean PASS); 2 no (watchdog.ts unchanged); 3 no (WorkingCanvas.tsx unchanged); 4 no (the only added line containing `[render-trace]` or `view-state` is the README paragraph's existing text carried in the W2 line, not a console line); 5 no; 6 no; 7 no (the double-click `OBS?.mark("up")` is a no-op without the flag); 8 no (no registerE2eHook in added lines); 9 no (no app string, claim, fix or dependency; no package.json or lockfile changed); 10 not applicable (no run); 11 no; 12 no; 13 no.

## Choices left open
- Sum variable named `emitMsSinceSpan`, with a local `carried` in `emitSpanLine`; the span line reads and zeroes it before its own emission is added.
- T29's clock values (4, 6, 3 and 1 ms) and its three-span shape; the metrics line's page-time read comes first in the clock queue.
- T30/T31 use a 2,000 ms long gap (gap lines 4800 to 6800) so shares are exact; T32 uses T22's shape (drag at 30000, gap 30100 to 33000).
- T33 calls `__checkForTests(100 + WATCHDOG_PHASE_TIMEOUT_MS + 1)` with begin's read mocked at 100 and resets the stall handler inside the test.
- W1 wrapped at 175 columns with ` * `; W3 at 215 with `// `; W2 on one line.
- Test-file header comments (stallTrace.test.ts, stallObserverRead.test.mjs) and the watchdog describe title updated to name the new tests.
- The "up" mark is a separate line `OBS?.mark("up");` directly after the dblclick call.
- Mutations M6, M5 and M8 apply to the corrected code's text (`+= 0` for "carry 0"); M5 and M8 also run the extra test files S1 ran (watchdog.test.ts, and WorkingCanvas.stallObservation.test.tsx for M8), as §4's "(and T1 ...)" notes name them.
- The ceiling count adds `--format=` to the step 5 log command to drop commit headers.

## Hold lines (m- files)
- m-01 (vitest): `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:1808 also=bash.exe:59404 ...`; `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:1808 affinity=FFFF (cores 0-15)` (read as: shell pid 1808, also pid 59404; written "pid" per the brief).
- m-02 (reader test): shell pid 24224, also pid 78588; released.
- m-03 (mutations): shell pid 51400, also pid 82812; released.
- m-04 (verify): shell pid 53952, also pid 80116; released.
No exit code 96 to 99 came back.

## Files I wrote (D:/wt-data/recentre-fix-1220, plus the repo commits)
f-01-form.md, f-02-adv21.md, f-03-gate-reviewer.md, f-04-gate-architect.md, lib-w.mjs, edit-a.mjs, edit-b.mjs, edit-c.mjs, chk-w.mjs, ceiling.mjs, mut-run.mjs, c-01-msg.txt, c-02-msg.txt, c-03-msg.txt, diff-fromH.txt, m-01 to m-04-hold.txt, w-01-vitest.log, w-02/03/04-ceiling-A/B/C.log, w-05-reader-test.log, w-06-check-*.log (3), w-07-mutations.log, w-08-ceiling-head.log, w-09-numstat-fromH.log, w-10-verify-cites.log, w-11-verify.log, the tmp folder (vitest json outputs and TMP). Largest file: f-01-form.md 80,737 bytes (below 20 MB). Repo: the six files of the numstat, in three commits.

## Departures and readings
- I did not open .claude/agents/worker.md: my launch text told me to read it first, and the brief puts C:/dev/spatial-ide, "your agent definition file included", off limits. I followed the brief. Nothing of the definition was applied beyond what the brief states.
- The first line of this report has a miscount (the "lines 59" figure); the right figures are: from H, 79 changed lines in 6 files (1+1, 3+1, 25+2, 18+1, 9+5, 11+1); the branch total under §7 is 959 lines in 13 files.
- The vitest run of step 3 was made on the working tree with all three changes, before the three commits were made, so each commit was not tested alone; commit C's tree equals that tree, and `npm run verify` and the reader test ran at commit C.
- stallObserverRead.mjs's header comment still says "(T12 to T28)" in its own text; it is reader code, so it was not changed (the brief says no reader change). A narrow reader read may want to note it.
- The reviewer's "up" nit read: the form's §2.4 (a) lists "mouse up" for every step; I added the mark after the dblclick call only.
- "Run only its named test's file" for M5 and M8: read as including the files whose tests the form's table names as also failing (as S1 did).

No call was refused.

---

*Custodian's filing note (2026-12-20): the corrections worker's report, whole as it arrived, its lines without the two-space indent the message frame adds (18621 bytes, sha256 d4cf7daf658e22bbded021b9d3282d05692835ac9d5c9766c1b5bb4ff66e6a68). Agent a24fed523505844c2 (worker-high), claude-sonnet-5-5 alone by the facts script, its calls from 2026-12-20T19:57:24Z to 2026-12-20T20:08:48Z; dispatched at 2026-12-20T19:56:42Z with a brief of 15699 bytes, sha256 80de08a87e905b3e108afc35d20f7547c6f053724475a17c8a76bf51e78921d3. The main checkout appears only as the recorded starting folder of 36 Bash calls, the shell's own, and in the text of its hand-back. Its figures for the difference from H do not hold: its first line gives 59 changed lines and its next paragraph 79, where git gives 6 files, 67 added and 11 deleted, 78 lines (`git diff --numstat` from e3d44c846c212f4ec7906fb6b2a30ec2f777fc89 to a6a43966d4f0045885d6becd84f488a3a9334d60, summed by script). Its total under §7 holds: `git log --no-merges --numstat` from 0be3140da1a8eab3caac9aadf6767b2ecc41a463 to a6a43966d4f0045885d6becd84f488a3a9334d60, summed by script, gives 959 lines over 13 files, as its report gives. The branch on origin is at a6a43966d4f0045885d6becd84f488a3a9334d60, with no merge commit after H.*
