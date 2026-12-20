VERDICT: PASS WITH NOTES — the re-centring stall instruments at e3d44c84, architect: timer where 2.1 places it yes; effect where 2.2 places it yes; corrected site meets 2.1 yes and 2.5 yes; dist-clean at H PASS; set-props reading holds; counter's meaning holds; a prediction touched none; canvas blocked in a plain build no; docs/08 claim none; ADR-010 observed only; posture (a) changes nothing (b) changes nothing (c) changes nothing — reviewed cut/recentre-stall-three-observations @ e3d44c846c212f4ec7906fb6b2a30ec2f777fc89

I ran nothing. My tools were Read, Grep and Glob, so I did not check by git that the checkout is at H; I took H from the brief and from the S1 report filed on main. Nothing I read contradicts the custodian's list of changed files. The numstat agrees with what I read: watchdog.ts is 13/0 against B, which is its two imports and the gated block of 11 lines, and WorkingCanvas.tsx is 8/0, which is one import line and the 7-line effect.

**1. Where the timer and the effect sit (ADV-2026-12-20-17)**
- **The timer: yes, it sits where 2.1 places it and times what 2.1 says.**
  - watchdog.ts `begin` is unchanged. It still stores `performance.now()` as `beganAt`.
  - In watchdog.ts `end`, the first statement is `if (isInstrumentedBuild())`. Inside it, the phase is tested against `"layer-construct"`. In that branch, t1 is the one `performance.now()` read, and it is the branch's first statement. The branch then takes the entry, deletes it, and calls `emitSpanLine(entry.beganAt, t1)` only if an entry existed. Outside the gate, `end` is `openPhases.delete(phase)` as before.
  - WorkingCanvas.tsx `render()` is unchanged. It is still `begin("layer-construct")` … `finally { end("layer-construct") }`, with nothing added in it or between the two calls.
  - The re-entry premise of 2.1 holds at the design level. The callees of `render()` are `activeBatches`, `buildLayers`, `buildHighlightLayers`, `deck.setProps({layers})`, `traceLayerUpdate` and `pickResolutionExtentFor`. `deck.setProps` re-submits deck's own internal viewState. view-manager.js `_setViewState` compares it by `deepEqual`, so no viewport is rebuilt and no `onViewStateChange` runs synchronously.
- **The effect: yes, it sits where 2.2 places it and sets only `_onMetrics`.**
  - It is a `useEffect` placed directly after the Deck-constructing effect (the one whose cleanup is `deck.finalize(); deckRef.current = null;`) and before the comment that opens the capturePixels effect, `// E2E TEST SURFACE (dev builds only, e2e/README.md): reads the just-rendered frame back`.
  - Its body is `if (!isInstrumentedBuild()) return; deckRef.current?.setProps({ _onMetrics: emitMetricsLine });`. That is the only prop it sets, and T11 asserts it.
  - Its one import line, `import { emitMetricsLine } from "../diagnostics/stallTrace";`, comes directly after `import { begin, end } from "../diagnostics/watchdog";`.
  - stallTrace.ts `emitMetricsLine` copies the page time and the four fields inside the call.

**2. The corrected site and the release posture (ADV-2026-12-20-20 item 4)**
- **2.1: met.** The first statement of `end` tests the gate, and the phase is tested inside it, which is the shape ADV-2026-12-20-20 item 3 rules is inside 2.1 as written. Outside the gate, `end` is as it was. Before t1, the span gains only the gate's call and one string compare, which is what §6 says.
- **2.5: met.** The call to `emitSpanLine` sits inside `if (isInstrumentedBuild())`. In the release bundle, the watchdog's end function is `function ee(t){w.delete(t)}`, which is the pre-piece shape. This is in dist/assets/index-BDOdST8d.js, beside `beganAt:performance.now()`.
- **Every product call site is behind the gate as the whole test of its statement: yes.** There are two sites, found by a search of src/:
  - `emitSpanLine` in watchdog.ts `end`, inside `if (isInstrumentedBuild())`;
  - `emitMetricsLine` in the WorkingCanvas.tsx effect, after `if (!isInstrumentedBuild()) return;`.
- **The check line in w-15-verify-c4.log, verbatim:**
  `check:dist-clean: PASS -- 0 hits for 28 instrument identifiers, 0 surviving call sites for 2 expected-absent-caller identifiers, and >=1 surviving call site each for 7 expected-present identifiers, across 4 dist file(s).`
  The 28 identifiers are the 25 already in the list plus the piece's `[stall-obs]`, `emitSpanLine` and `emitMetricsLine` (checkDistClean.mjs, `INSTRUMENT_IDENTIFIERS`).
- **The search of dist/, by count per file.**
  - dist/ holds four files: index.html, assets/bootstrap-CNHkW9w7.css, assets/bootstrap-CPz6tpEP.js and assets/index-BDOdST8d.js.
  - `[stall-obs]`, `emitSpanLine`, `emitMetricsLine` and `span t0=`: 0 in every file. `prevEmitMs` is also 0.
  - `_onMetrics`: 0 in three files. In bootstrap-CPz6tpEP.js there are 2 occurrences on one minified line, and both are deck's own library code: its defaultProps `_onMetrics:null` and the `_onRenderFrame` read `this.props._onMetrics&&this.props._onMetrics(this.metrics)`. Neither is the piece's.
- **Was dist/ built at a head other than H?** Nothing I read shows that.
  - The four file names in dist/ are the ones the w-15 build printed. Those names are content-hashed.
  - The `pretest` step of `npm run verify` rebuilt dist/ after the check. That rebuild printed the same names, so what is on disk matches what the check read.
  - The bundle of the stop at 027c0b1ce (index-BdOOS0Mn.js) is absent.
  - The shape of `end` in the bundle matches H.
  - The log does not print a commit, so tying it to H rests on the worker's report and the custodian's filing note.

**3. Amendment 2's readings against deck 9.3.9** (node_modules/@deck.gl/core/package.json says 9.3.9)
- **(a) The set-props reading holds.**
  - In deck.js, `setProps` brackets its whole body with the 'setProps Time' timer. It builds `resolvedProps = Object.create(this.props)`. `this.props` always carries `layers`: the defaultProps `layers: []` are merged in by the constructor.
  - Inside the `if (this.layerManager)` block, layer-manager.js `setProps` finds `'layers' in props` through the prototype and sets `_nextLayers` to the array deck already holds.
  - layer-manager.js `needsUpdate` reports 'layers changed' only when `_nextLayers !== _lastRenderedLayers`. So the effect causes no layer update: the array is either already queued or already rendered.
  - One refinement: `layerManager` is created in `_setDevice`, which the animation loop's `onInitialize` calls. If the effect runs before that, the block is skipped, and the prop is still stored by the `Object.assign(this.props, props)` in `setProps`. I did not read luma's loop to say which case happens. Either way the cost is at most the cost Amendment 2 item 7 names.
- **(b) The counter's meaning holds.**
  - In deck.js, `_getMetrics` assigns `updateAttributesCount` twice. The second assignment, 'Attributes updated', stands. 'Layers updated' is incremented nowhere in dist (I searched lib, index.cjs and dist.dev.js).
  - attribute-manager.js `update` increments 'Attributes updated' once per call, only when `updated` was set by step 4, the updater route.
  - layer.js `_updateAttributes` makes one such call per layer update, and `_getAttributeManager` passes deck's own `stats` through `context.stats`.
  - The shell's layers are primitive (`SolidPolygonLayer`, `PathLayer`, `ScatterplotLayer`; buildLayers.ts and highlightLayers.ts), so there are no sublayers to count. Their accessors are functions, not binary buffers, so a changed `data` takes the updater route.
- **A prediction touched: none.** Neither reading changes O1, O2's count or time reading, or O3. The one-off `setProps` at mount comes before the fixture is opened and before the controls run.
- **The seam.** `_onMetrics` is an underscore prop. deck.d.ts types it in `DeckProps` as "(Experimental)", and `DeckMetrics` is not exported from the package index. The form records the seam in §2.2's seam rule, §8 item 6, and Amendment 2 items 4 to 8.
  - Its end-to-end proof from the real shape is the runs (§4's last paragraph, and §5.3: no metrics line arrives, so O2 is VOID). It is owed at S3, not at this gate. T9 to T11 use a fake Deck.
  - A deck upgrade changes `@deck.gl/*` entries in the lockfile, which is on §0.3's list, so it stops the piece. It would have to be read for:
    - the place of the window in `_onRenderFrame`: before `layerManager.updateLayers()`, after `stats.reset()`, every 60 calls;
    - the metrics object being mutated in place;
    - which stat wins the `updateAttributesCount` assignment in `_getMetrics`;
    - the increment condition of 'Attributes updated' and the bracket of the 'Update Attributes' timer in `AttributeManager.update`;
    - where tessellation runs (`updateState`, outside that timer);
    - the identity compare between `setProps` and `needsUpdate` in the layer manager;
    - the prop's survival in `DeckProps`.

**4. The constitution**
- **docs/01, never block the canvas.**
  - In an instrumented build, each `render()` gains a gate call, a string compare, one `performance.now()` read, and after t1 one template string and one `console.debug`. Its cost is timed and carried as `prevEmitMs`.
  - Each 60-frame metrics window gains one `console.debug` in deck's rAF callback, and mount gains one `setProps`.
  - A plain build carries none of this. The bundle's `end` is the plain delete, and stallTrace is absent from dist/.
  - The heartbeat is harness code only, installed by `page.evaluate` under the flag.
- **docs/08: no claim** in the code, the tests, the README entry ("It takes no timing and makes no performance claim"; observe mode is described as observer only) or the S1 reports. stallObserverRead.mjs's header says "not docs/08 measurements".
- **ADR-010: observed only.** No frame, origin, boundary rule, `buildLayers.ts`, `offsetFrame.ts`, `onViewStateChange` or `fitToExtent` changes. Rule 7's watchdog keeps its behaviour: `begin`, `check`, the timeout and the reset are unchanged.
- **docs/02: product code is in frontends/shell only.** The new code there is observation code, with no domain logic.
- **Plain text: yes.** The JSONL sink writes one `JSON.stringify` record per line. The reader prints JSON to stdout.

**5. Section 8's sights, at the level of the design**
- Item 1: absent. Both call sites are gated, dist-clean passes, and my search of dist/ finds nothing.
- Item 2: absent. The only change is the gated emit in `end`.
- Item 3: absent. `render()` is untouched.
- Item 5: absent. The changed-file list holds none of those files, and the effect leaves `onAfterRender` alone.
- Item 6: absent. Only `_onMetrics`, the already-used `setProps`, and the four fields of Amendment 2 item 8 are used.
- Item 9: absent. No string the app shows, no docs/08 claim, no fix, no package.json or lockfile change.
- Item 12: absent. The only changes to WorkingCanvas.tsx are the import line after the watchdog import and the effect in §2.2's region.

**6. What the build makes untrue**
- §6 says that a span's emit cost is "carried on the next line as `prevEmitMs`". At H that is not true in every case.
  - stallTrace.ts keeps one slot, `lastEmitMs`, which every emit overwrites. The metrics line carries no `prevEmitMs`: Amendment 2 item 8 and T7 fix its fields.
  - So when a metrics line falls between two spans, the first span's emit cost is carried by no line.
  - The instrument share that §5.3 and §6 define is therefore a lower bound in that case. Ordinary instrumented runs reach this case, about once per metrics window.
  - It touches no §5 prediction, and the share item stops nothing.
- No accepted ADR or constitution document is made untrue.
- isInstrumentedBuild.ts's comment does not say that the call must be the whole test of its statement. That is the lead in ADV-2026-12-20-20 item 6. The file is outside Scope, and the lead goes to the record at S4.

**7. Posture**
- (a) docs/09: changes nothing. There is no new IPC, file write or network use in product code, and the lines go to the console in instrumented builds only.
- (b) ADR-019 and ADR-020: change nothing. Nothing changes on the wire or in admission.
- (c) What the page may call, its commands and `capabilities/`: changes nothing. No file under src-tauri changed, no command was added, and no `registerE2eHook` was added.

**8. Findings**
- **Correctness:** none.
- **Evidence:** none at this gate. The end-to-end proof of the `_onMetrics` seam is owed by the runs, as §4 places it.
- **Architecture (non-blocking):**
  - A1, the lower bound in item 6. Before the runs, the advisor should say whether the code accumulates the cost or the record states the share as a lower bound. Until one of those, no record may state the share as the full sum. A share stated as the full sum would be an unsupported measurement.
  - A2: the seam rests on an experimental underscore prop. It is recorded, and the upgrade list in item 3 is what a re-read needs.
- **Documentation (must be fixed before the merge):**
  - D1. The S1 report after the correction presents the dist-clean line as "The log's own line reads:" but drops its last clause ", across 4 dist file(s)." with no elision mark. Wherever the PR body or the record carries that line, it carries the whole line as quoted in item 2.
  - D2. The same report gives commit 4's numstat for watchdog.ts as 11/5. Git and the report's own diff give 8/6, as the custodian's note records. The PR body uses 8/6.
  - D3. The header sentence in stallTrace.ts, "…in that order, so its own cost reaches the reader on the next span line.", is a non-sequitur and hides A1. These are not the human's words, so the worker applies the replacement with no re-gate. Replacement words: "The metrics line carries exactly the page time and the four fields Amendment 2 item 8 names, in that order, and no `prevEmitMs`: its own emit cost rides on the next span line, and the cost of a span line that a metrics line follows is carried by no line." Each clause checked against the code:
    - the fields: the `emitMetricsLine` template is t plus four fields;
    - no `prevEmitMs`: the same template;
    - the metrics cost rides on the next span line: `emit` sets `lastEmitMs`, and `emitSpanLine` reads it;
    - the dropped cost: the metrics `emit` overwrites `lastEmitMs` before the next span reads it.
    - If the advisor orders accumulation under A1, these words change with the code.
  - D4. The report calls five per-file excesses over the line plan "a class 8 record under §7". The ceiling held: 13 files and 881 lines against 1,050. The advisor should say whether a per-file excess is a §7 "overrun". If the record treats it as one, it must be recorded as class 8 at S4.
- **Nit:** none.

Files read:
- On main (D:/wt/read-main-c3c7504e):
  - governance/forms/frontends/RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md, whole;
  - state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-17-…, -18-… and -20-…, each whole;
  - state/consults/gates/2026-12-20-recentre-stall-three-observations-s1-worker-report-after-the-correction.md, whole;
  - …-s1-worker-report.md, its verify section and sights;
  - docs/01_Principles.md, the non-negotiables by search;
  - docs/adr/ADR-010-render-frames-origins-boundaries.md, its headings and rule 7;
  - docs/02_Architecture.md, the module map by search.
  - I did not read the S0 report; Amendment 2 and ADV-2026-12-20-18 carried what I needed.
- On the branch (D:/wt/recentre-1220/frontends/shell):
  - whole: src/diagnostics/watchdog.ts, stallTrace.ts, stallTrace.test.ts; src/isInstrumentedBuild.ts; src/canvas/WorkingCanvas.stallObservation.test.tsx; e2e/checkDistClean.mjs; e2e/stallObserver.mjs;
  - in part: src/canvas/WorkingCanvas.tsx (imports, `render()`, the Deck effect's end, the new effect, the capturePixels head, `render()` call sites by search); e2e/recentre-crossing.mjs (the flag sites, case 2's end, case 3, `main`); e2e/pan-anchor.mjs (the flag sites by search); e2e/stallObserverRead.mjs (by search); e2e/README.md (the recentre entry's paragraphs); src/canvas/buildLayers.ts (accessors by search);
  - dist/: the file list, plus searches of every file.
- deck, under node_modules/@deck.gl/core: package.json (head); dist/lib/deck.js (metrics object, `setProps`, `_setDevice` area, `_onRenderFrame`, `_getMetrics`, searches); dist/lib/layer-manager.js (constructor to `_updateLayers`); dist/lib/attribute/attribute-manager.js (to `update`'s end); dist/lib/layer.js (`_updateAttributes`, the `_update` body around `updateState`, `_getAttributeManager`); dist/lib/view-manager.js (`setProps` to `_setViewState`); dist/lib/deck.d.ts (the `_onMetrics` prop); dist/index.d.ts (its exports by search).
- The worker's log: D:/wt-data/recentre-s1-1220/w-15-verify-c4.log, its build and check section and searches.

REPORT PATH: state/consults/gates/2026-12-20-recentre-stall-three-observations-code-gate-architect.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the architect's code-gate report, whole as it arrived, its lines without the two-space indent the message frame adds (16929 bytes, sha256 e2f65fc95fab20849e43208e27efeefb058653beeeff08fa451b94091de2d25c). Agent a621495a64c2f74f9 (architect), claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T19:02:20Z to 2026-12-20T19:08:32Z; dispatched at 2026-12-20T19:02:29Z with a brief of 10653 bytes, sha256 053c550560f94d6ffd4bc8a46480cc5ca1df51a9f38453224ae226482f8ed4e2. No call of it names the main checkout. The verdict and its findings went to the advisor before this filing; nothing is changed or run before the advisor rules.*
