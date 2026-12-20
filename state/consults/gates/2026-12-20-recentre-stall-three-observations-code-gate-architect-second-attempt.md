VERDICT: PASS WITH NOTES — the re-centring stall instruments at a6a43966, architect, second attempt: the sum as ruled yes; A1 closed; W1 true; product call sites changed none; dist-clean at N PASS; a prediction touched none; posture (a) changes nothing (b) changes nothing (c) changes nothing — reviewed cut/recentre-stall-three-observations @ a6a43966d4f0045885d6becd84f488a3a9334d60

I ran nothing. I had only Read, Grep and Glob, so I did not use git to check that the checkout is at N. The checkout's git directory sits under the main checkout, which this brief puts off limits. I took N and the numstat from the brief. Nothing I read contradicts either of them:
- watchdog.ts at N matches, line for line, the shape my first attempt read at H;
- stallTrace.ts at N matches the worker's diff from H;
- the e2e and README changes are where the worker's report puts them.

**1. The sum (ruling item 2; Amendment 3 items 2 and 3)**
- **The trace file sums the measured costs of every line emitted since the span line before: yes.**
  - stallTrace.ts has a module variable, `emitMsSinceSpan`. `emit` takes `before = performance.now()`, calls `console.debug(line)`, then runs `emitMsSinceSpan += performance.now() - before`.
  - Both `emitSpanLine` and `emitMetricsLine` go through `emit`. Every line's measured cost is therefore added, and nothing else writes the variable apart from the reset in `emitSpanLine`.
  - The single slot `lastEmitMs` is gone.
- **The next span line carries the sum: yes.**
  - `emitSpanLine` first runs `const carried = emitMsSinceSpan;` and then emits `` `${PREFIX} span t0=${t0} t1=${t1} prevEmitMs=${carried}` ``.
- **That span line starts the next sum with its own emission: yes.**
  - `emitSpanLine` sets `emitMsSinceSpan = 0` before it calls `emit`. `emit` then adds the span line's own cost.
  - The next sum is therefore the span line's own cost plus each metrics line's cost after it. That is Amendment 3 item 2's reading word for word: "that span line's own emission and each metrics line after it".
- **The metrics line's fields are as Amendment 2 item 8 has them: yes.**
  - The `emitMetricsLine` template is unchanged from H. It holds `t=${performance.now()}`, then `updateAttributesCount`, `updateAttributesTime`, `framesRedrawn` and `setPropsTime`, in that order, and no `prevEmitMs`.
- **The tests (Amendment 3 item 4).**
  - stallTrace.test.ts reloads the module before each test (`vi.resetModules()` and a fresh import in `beforeEach`), so every test starts with the sum at 0.
  - T29 puts emit costs of 4, 6, 3 and 1 ms through span, metrics, span, span. It expects `prevEmitMs=0`, no `prevEmitMs` on the metrics line, then `prevEmitMs=10` and then `prevEmitMs=3`. Those are the sum and the reset as ruled.
  - T6 (two span lines, 4 ms) still holds under the sum.
  - The worker's report has M29 (`+=` changed to `=`) failing T29 only. The reviewer's second attempt rules on the mutations as evidenced.
- **A1: closed.**
  - The carried cost is now the sum that Amendment 3 item 2 rules.
  - The share is the sum that item 3 defines. Item 3 also records what the share holds and what it leaves out, so no record can state it as the whole cost.
  - The edge item 3 names does exist in the code: any emission made after the last span line of a page is carried by no line. That edge is recorded and is not a defect.

**2. W1, clause by clause against stallTrace.ts at N**
- **The wording.** W1 is the worker's text as the advisor ruled it, not the human's. The file's header comment holds it, wrapped over three comment lines, and the worker's report checks the bytes by script.
- "The cost of emitting a line is measured around the `console.debug` call." True. In `emit`, the two `performance.now()` reads sit immediately around `console.debug(line)`. The template string is built before `emit` is called, so it is outside the measured span. "Around the call" says exactly that.
- "The costs of every line emitted since the span line before are summed" — true. `emitMsSinceSpan +=` runs in `emit`, the only path out to the console. The span line's own cost is included, as Amendment 3 item 2 reads "since".
  - One edge: the first span line after a page loads has no span line before it, so it carries what was emitted since the module loaded. The sentence and Amendment 3 item 2 share that edge. It is not untrue and is not a finding.
- "and carried on the next span line as `prevEmitMs`" — true. `emitSpanLine` reads `carried`, resets the sum, and emits `prevEmitMs=${carried}`.
- "(the form's Amendment 3, item 2)" — true. The cite resolves: Amendment 3 item 2 is the reading of §6 that this code implements.
- "so a long gap's instrument share can be read" — true, for the share as §6 defines it and Amendment 3 item 3 reads it: the sum of the carried costs of the span lines whose t1 falls inside the gap. W1 does not call that share the whole cost, so it is not a claim about a limit or a measurement.
- "The metrics line carries exactly the page time and the four fields Amendment 2 item 8 names, in that order," — true. The `emitMetricsLine` template is page time, `updateAttributesCount`, `updateAttributesTime`, `framesRedrawn`, `setPropsTime`, the order of Amendment 2 item 8. The interface `MetricsFields` has only those four fields, and T7 asserts the key list.
- "and no `prevEmitMs`:" — true. The template has no such field, and T29 asserts it.
- "its emit cost is part of the sum the next span line carries." — true. The metrics line's `emit` adds its cost to `emitMsSinceSpan`, and the next `emitSpanLine` reads that sum before it resets it.
- **The other comments in the file.** The doc comment on `emitMsSinceSpan` ("summed. The next span line carries the sum and starts the next one with its own emission.") is true of the same code. The header's "every caller sits behind `isInstrumentedBuild()`" is still true (item 3).
- W1 is true.

**3. The release posture at N**
- **Product call sites: none added or moved.**
  - The difference touches one product file, stallTrace.ts, and only the bodies of `emit` and `emitSpanLine` plus comments.
  - watchdog.ts is unchanged from H. Its only call site is `if (entry) emitSpanLine(entry.beganAt, t1);`, inside `if (isInstrumentedBuild())` in `end`.
  - WorkingCanvas.tsx is unchanged. Its one site is the effect whose first statement is `if (!isInstrumentedBuild()) return;`, followed by `deckRef.current?.setProps({ _onMetrics: emitMetricsLine });`.
  - A search of src/ outside the tests finds no other site of `emitSpanLine` or `emitMetricsLine`.
  - The other changed files are harness or tests: e2e/recentre-crossing.mjs (a comment, and `OBS?.mark("up")` after the double-click), e2e/README.md, and three test files.
- **The check line from w-11-verify.log, verbatim:**
  `check:dist-clean: PASS -- 0 hits for 28 instrument identifiers, 0 surviving call sites for 2 expected-absent-caller identifiers, and >=1 surviving call site each for 7 expected-present identifiers, across 4 dist file(s).`
- **The search of dist/, by count per file.** dist/ holds four files: index.html, assets/bootstrap-CNHkW9w7.css, assets/bootstrap-CPz6tpEP.js and assets/index-BDOdST8d.js.
  - `[stall-obs]`: 0, 0, 0, 0.
  - `emitSpanLine`: 0, 0, 0, 0.
  - `emitMetricsLine`: 0, 0, 0, 0.
  - `span t0=`: 0, 0, 0, 0.
  - `prevEmitMs` and `emitMsSinceSpan` also give 0 in every file.
  - `_onMetrics`: 0 in index.html, 0 in the .css and 0 in index-BDOdST8d.js. bootstrap-CPz6tpEP.js has 2, both deck's own library code: `_onMetrics:null` (the defaultProps) and `_onMetrics&&this.props._onMetrics(this.metrics))` (the `_onRenderFrame` read). Neither belongs to the piece.
  - index-BDOdST8d.js still holds the watchdog's end as `function ee(t){w.delete(t)}`, beside `beganAt:performance.now()`. That is the shape before the piece.
- **Was dist/ built at a head other than N? Nothing I read shows that.**
  - The four names on disk are the ones that every build in w-11-verify.log prints (four builds in the log, one before the check).
  - They are also the names at H. Those names are hashed from content, and the difference cannot change the bundle: stallTrace is removed from the plain build. So identical names are what the difference predicts, and they cannot separate a build at H from a build at N.
  - The log prints no commit. Placing it at N rests on the worker's report ("at commit C", which is N) and on the custodian's filing note.

**4. What the difference makes untrue**
- **The form and Amendment 3.**
  - §6 "carried on the next line as `prevEmitMs`", read through Amendment 3 item 2, is now true of the code. So are "O2 window. Its emission cost is carried the same way" and the instruments' share as Amendment 3 item 3 defines it.
  - The finding in item 6 of my first attempt (the lower bound) no longer applies to the code.
  - The rows of §4 that the difference touches (T6, T7, and T1 to T4) still hold.
- **Accepted ADRs and the constitution.** No accepted ADR or constitution document is made untrue.
  - ADR-010 rule 7: the watchdog's behaviour is unchanged. T33 now holds the gated delete.
  - docs/08: no claim is added.
- **A prediction of §5: none touched.** No reading of §5.1 uses `prevEmitMs` (Amendment 3 item 1). §5.3's 1% flag is read on the defined sum and still stops nothing.
- **A comment left incomplete (a record finding, not a code finding).** The header comment of e2e/stallObserverRead.mjs still says the reader "is proven by `node e2e/stallObserverRead.test.mjs` (T12 to T28)". At N that command also runs T30 to T32. The worker's report flags this under "Departures and readings". It is listed as D2 below.

**5. Posture**
- (a) docs/09: changes nothing. The difference adds no IPC, no file write, no network use and no new output. The console lines stay in instrumented builds only.
- (b) ADR-019 and ADR-020: change nothing. Nothing changes on the wire or in admission.
- (c) What the page may call, its commands and `capabilities/`: changes nothing. No file under src-tauri changed, no command was added, and no `registerE2eHook` was added.

**6. Verdict: PASS WITH NOTES**
- **Correctness:** none.
- **Evidence:** none at this gate.
  - The tests, the mutations and the counts are the reviewer's.
  - The end-to-end proof of the `_onMetrics` seam is still owed by the runs, as §4 places it. That carries forward from my first attempt.
- **Architecture:**
  - A1: closed (item 1).
  - A2 carries forward unchanged: the seam rests on deck's experimental underscore prop, and the list of places to re-read on a deck upgrade is in my first attempt.
- **Documentation (must be fixed before the merge):**
  - **D1.** The figures for the difference from H in the corrections worker's report do not hold.
    - Its first line says 59 changed lines and its next paragraph says 79. Git gives 6 files, 67 added and 11 deleted, as the custodian's filing note records.
    - A filed report is not changed (ADV-2026-12-20-21 item 6). Wherever the pull request's body or the closing record gives the difference from H, it gives git's figures (6 files, 67 and 11) and does not repeat 59 or 79.
  - **D2.** The header comment of e2e/stallObserverRead.mjs names "(T12 to T28)" as the tests that prove the reader. At N they are T12 to T28 and T30 to T32. The text is the worker's, not the human's.
    - Words: replace "(T12 to T28)" with "(T12 to T28 and T30 to T32)".
    - Checked against the code: stallObserverRead.test.mjs at N defines T12 to T28 and T30 to T32 (its header says so), and its new tests T30 to T32 call the reader's `o2` and `read` paths.
    - This is a comment-only change to a reader file whose mutations M30 to M32 were observed. Whether it lands in this piece or goes to the record at S4 is the advisor's to say, because the corrections brief forbade any change to the reader. I propose no amendment.
- **Nit:** none.
- **Routing.** No FAIL, and no finding touches a prediction, so nothing goes to the advisor on those grounds. D2's timing is the advisor's choice.

**Files read**
- On main (D:/wt/read-main-a6317fb6):
  - state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-21-recentre-stall-both-code-gates-taken-the-sum-five-tests-amendment-3-the-narrow-second-attempt.md, whole;
  - state/consults/gates/2026-12-20-recentre-stall-three-observations-code-gate-architect.md (my first attempt), whole;
  - state/consults/gates/2026-12-20-recentre-stall-three-observations-corrections-worker-report.md, whole, with the custodian's filing note;
  - governance/forms/frontends/RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md: the heading list by search; §2 whole (2.1 to 2.6); §6 whole; §13 whole (Amendments 1, 2 and 3).
- On the branch (D:/wt/recentre-1220/frontends/shell):
  - whole: src/diagnostics/stallTrace.ts, src/diagnostics/watchdog.ts, src/diagnostics/stallTrace.test.ts;
  - in part: src/diagnostics/watchdog.test.ts (its describes, mocks and `beforeEach` by search; the span-line describe whole, T1 to T4 and T33);
  - by search: e2e/recentre-crossing.mjs (the header, the double-click step, the wheel steps, case 3's head); e2e/README.md (the W2 sentence); e2e/stallObserverRead.mjs and e2e/stallObserverRead.test.mjs ("T12 to T28" and "T28"); src/, outside the tests, for `emitSpanLine`, `emitMetricsLine` and `isInstrumentedBuild()`;
  - dist/: the file list, plus searches of every file for `[stall-obs]`, `emitSpanLine`, `emitMetricsLine`, `span t0=`, `prevEmitMs`, `emitMsSinceSpan` and `_onMetrics`, and of index-BDOdST8d.js for the watchdog's end and `beganAt`.
- The worker's log: D:/wt-data/recentre-fix-1220/w-11-verify.log, by search (the command line, the build lines, the check:dist-clean line, the test totals, the final rc, and a search for commit ids).

REPORT PATH: state/consults/gates/2026-12-20-recentre-stall-three-observations-code-gate-architect-second-attempt.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the architect's second-attempt code-gate report (ADV-2026-12-20-21 item 9), whole as it arrived, its lines without the two-space indent the message frame adds (13906 bytes, sha256 7d219640ed367a84dd6c1dab401933196615300e683d2794f9bcaabc78b239cb). Agent a171183d5cfb2efec (architect), claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T20:32:40Z to 2026-12-20T20:34:44Z; dispatched at 2026-12-20T20:31:56Z with a brief of 6712 bytes, sha256 70df66b1e3318b282b9f986fe07d742be482ac723a62dd842a976afc3d2dbe7f. No call of it names the main checkout. Its Documentation findings, which name comment and record texts the gate finds untrue or incomplete, go to the advisor (ADV-2026-12-20-14); nothing is changed, and no timed run starts, before the advisor's word.*
