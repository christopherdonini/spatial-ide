VERDICT: PASS WITH NOTES — the canvas gives its memory back at 6906e8d86, reviewer: own bounds check OK; the three places as the form yes; facts that hold 9 of 9; cases as the table 14 of 14; orders in which a living map loses its watchers, or a gone canvas stays held 0; the seven places hold 7 of 7, the custodian's three changes 3 of 3; tests on the base as named yes; mutations 5 of 5 as named; whole suite exit 0; the runs in the app valid yes, as predicted 4 of 5; the driver changed only as listed yes; windows that stayed 6 of 6; the three clauses signed 3 of 3; a way to change the ratio yes; the 404 from this change no; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/the-canvas-gives-its-memory-back @ 6906e8d86bfb87943cae9da29b32c915c98d6af3 (base 875eae48301cd4057a6c2ba728810f48991da146, three-dot)

Notes on the first line:
- "Valid yes" excludes the ratio half of A3. It is invalid at base and head alike, as ADV-2026-12-26-41 and Amendment 2 already say.
- "A way to change the ratio: yes" is from knowledge. I did not try it (check 9).
- In this report "installed" means deck 9.3.9, luma 9.3.6, react and react-dom 18.3.1, vitest 5.0.1.

## Check 1, bounds
`node r-07-bounds.mjs > r-08-bounds.log`: exit 0, `BOUNDS OK (0 failed)`, 19 OK lines.
- HEAD and merge base are right. Two files changed: WorkingCanvas.tsx (M) and one new test file (A).
- Canvas file: 12 lines added (bound 24, stop 30), 7 comment and 5 code (code bound 8), 0 removed. The base file stands whole inside HEAD's.
- Test file: 186 lines (bound 200, stop 250). The form expected about 140. Four tests; no skip, todo, fails or only.
- Documents 0. No new string in the canvas file. No existing test edited; every other file under frontends/shell/src is the same blob.
- No package, lock, workflow, Cargo, Rust or capabilities file.
- The second commit changes 5 comment lines of the test file only.

## Check 2, the three places and the facts
The three places in the mount effect of `WorkingCanvas` are the form's:
1. `let canvasContext: { destroy(): void } | null = null;`
2. `onDeviceInitialized` stores `device.getDefaultCanvasContext()`.
3. The cleanup calls `deck.finalize();`, then `if (!canvas.isConnected) canvasContext?.destroy();`, then clears `deckRef.current`.

The comment holds everything asked: what holds the canvas, why the condition, stays `useEffect`, after `finalize`, case 3 ("Left:"), the versions, and repeating the §5 run. I found each sentence true against the installed code.

Facts, each read in the source:
1. HOLDS. App.tsx keys `WorkingCanvas` on `admitted.dataset`; the kernel's `open_attempt` calls `DatasetHandle::mint()` for each open.
2. HOLDS. One mount effect with `[]` deps makes and finalizes the `Deck`.
3. HOLDS. bootstrap.tsx uses `React.StrictMode`.
4. HOLDS. The `WebGLDevice` constructor ends with `canvasContext._startObservers()`. The canvas observer adds the ratio listener and renews it.
5. HOLDS. Only `destroy` leads to `_stopObservers` and so to `CanvasObserver.stop`. The library's one caller on a context is the constructor's reuse path (searched in the dist .js and .cjs files).
6. HOLDS. `Deck.finalize` ends the loop and managers and drops its reference; it does not destroy the context.
7. HOLDS. `destroy` is guarded by `destroyed`; late observer calls return.
8. HOLDS. `getDefaultCanvasContext` is public and `Deck.device` is protected. `_setDevice` calls `onDeviceInitialized` after it sets the context, and returns early after `finalize`.
9. HOLDS. `_reuseDevices: true` is set in `_createDevice`; `createCanvasContext` throws on this device.

## Check 3, the cases and my own orders
All 14 cases of §2.2 come out as the table. Case 6 is by reading only. React removes the element in the mutation phase before it runs passive cleanups, so `isConnected` is false at a real removal. It is true in StrictMode's simulated unmount.

My own orders, all by reading:
- **Two opens very close together:** each canvas has its own closure variable, device and context. Neither touches the other.
- **Cleanup while the device is being made:** this is case 3, stated as left. From device creation to handover there are only microtasks, so I found no gap for a cleanup.
- **Canvas moved in the page:** no React path does it. The canvas stays connected and no cleanup runs, so nothing is destroyed.
- **Mount effect throwing after `Deck` is made:** only the ref assignment stands between `new Deck` and the returned cleanup. If another effect throws, the root unmounts and this cleanup runs. A throw inside the `Deck` constructor would leave no cleanup, the same as at the base; I found nothing that reaches it.
- **Canvas taken away while a load runs:** `render()` and the others read a null `deckRef.current` and return. The coalescer and the hover repick are cancelled.

No frame is drawn after the context's end: `finalize` cancels the frame before `destroy`. Orders in which a living map loses its watchers: 0. Orders in which a gone canvas stays held, apart from §2.3's two cases: 0.

## Check 4, the seven places and the custodian's three changes
- 7 of 7 hold: claim C1; why the condition; the table of cases; the driver's list; row A3; the measure between two opens; the place in §9. Row A3's ratio prediction was missed. It is kept as written and answered by Amendment 2.
- 3 of 3 hold: the comment's list names `useEffect` and case 3; "what the runs cannot show" names a throwing `finalize`; the line naming both form gates and the ruling.

## Check 5, tests on the base and mutations
`r-02-runs.sh > r-03-runs.log`: exit 0, bad=0, shared hold m-01. Every anchor matched once. After each run the diff exit was 0 and porcelain had 0 lines.

| Run | Red | Key message |
|---|---|---|
| Base canvas file | R1, R2, R3 (R4 green) | after the unmount: expected 1 to be +0; after the replacement: expected 2 to be 1 |
| HEAD | none, 4 passed | |
| MA, line removed | R1, R2, R3 | as the base |
| MB, no condition | R2 only | after the second effect: expected +0 to be 1 |
| MC, finalize after destroy | R1 only | listeners standing when finalize was called: expected +0 to be 1 |
| MD, destroyed at handover | R1 (set-up line), R2, R3 | the change reaches the second device: called 0 times |
| ME, `!` for `?` | R4 only | TypeError, reading 'destroy' of null |
| Own 1, condition inverted (ends the context of a canvas still in the page) | R1, R2, R3 | R2 after the second effect: 0, expected 1 |
| Own 2, `useLayoutEffect` | R1, R2, R3 | after the unmount: 1, expected 0 |

5 of 5 as named. Each mutation turns at least one test red by an assertion that is not set-up. Both of my own were caught.

## Check 6, the rig
- With the rig's browser flag not set, R1, R2 and R3 go red and R4 stays green. A rig that watches nothing therefore cannot pass R1 to R3.
- The stand-in context extends the installed `CanvasContext` and overrides neither `destroy` nor the observers. Only the installed canvas observer calls `matchMedia`, and no app file does, so the listener count comes from the installed watchers alone.
- What the rig cannot show: a real WebGL context, and what the web view frees. The app runs carry that.

## Check 7, whole suite and types
`r-04-suite.sh`: exit 0, shared hold m-02, porcelain 0 lines after.
- vitest exit 0: 157 files, 1937 tests passed (16:46:21Z to 16:48:02Z). No notices timeout.
- tsc exit 0, no output (16:48:02Z to 16:48:17Z).

## Check 8, the app runs and the driver
`node r-09-app.mjs > r-10-app.log`: exit 0. Order A1, A2-1, A2-2, A4. All four exited 0; 16 of 16 opens were admitted with features above 0.

| Run | Listeners at the three opens | After A3 | Queries noted over A3 |
|---|---|---|---|
| A1, base | 4, 4, 4 | 4, 4, 4 | 4 to 12: two renewals for each of 4 living listeners |
| A2-1, head | 1, 1, 1 | 1, 1, 1 | 4 to 6: only the one living listener renews |
| A2-2, head | 1, 1, 1 | not run | |
| A4, development build | 1, 1, 1 | not run | |

- **Size half of A3:** 668x712 to 828x792 at base and head, equal to the client size at ratio 1. As predicted.
- **Ratio half of A3:** the buffer stayed 828x792 at base and head under the emulated 1.5. The prediction was missed, and by §5 the half is invalid for the head, not a failure.
- **Windows:** no window lost, one time origin per life, no closed-window words. A1, A2-1, A2-2, A4, regression and reopen all stayed; the warm-up did too.
- **Suites:** regression 17 PASS, 0 FAIL, 1 INFO, exit 0. Reopen 12 PASS, 0 FAIL, exit 0.
- **Case 3 or a throwing `finalize`:** not met. Driver errors were 0, and the only page error is A4's 404.
- **Driver:** the source and the copy used hash as the tester reports (copy sha256 15881310511acc2c7165872cb3f2d1516df03739fa4a521d76a5642c4006d42a). My own diff equals the report's printed diff (`cmp` exit 0, 237 lines each). It holds the seven listed changes, plus paths, arguments, run names and code that only the dropped take-away step used. The counter only dereferences; it removes no listener.

## Check 9, ADV-41, Amendment 2, the claims and the sights

### ADV-41
**Clause 1 (paraphrase: in the app's mode the buffer's size is set from the resize observer alone): I SIGN.** The app passes no `useDevicePixels`, `deviceProps`, `createCanvasContext` or `pixelSizeSource` (grep of the source: none). The defaults are `useDevicePixels: true`, `pixelSizeSource: 'exact'` and `autoResize: true`. In that mode the size setter is reached only from `_handleResize`. The other callers need css-dpr mode, a `useDevicePixels` prop change, a passed `gl`, or a presentation context, and the app uses none. The first value is the canvas's own size at construction.

**Clause 2 (paraphrase: the ratio listener does not set the buffer in that mode): I SIGN.** `_observeDevicePixelRatio` stores the ratio, skips the css-dpr branch, updates the stored position and calls `onDevicePixelRatioChange`. The default of that callback only logs, and neither deck nor the app sets one.

**Clause 3 (paraphrase: the cleanup runs for no living map and destroys no context of a canvas in the page; cases 5, 6, 12): I SIGN.** The deps are `[]` and the condition is `!canvas.isConnected`. R2, MB and my inverted-condition run show it. Case 6 rests on reading.

**A way to make a real ratio change with no machine setting changed: YES, from knowledge, not tried.** The web view's own page zoom changes `devicePixelRatio` for real. One route is a development build started with a config overlay that sets Tauri's `zoomHotkeysEnabled`, then Ctrl and plus. Another is a throwaway build that sets WebView2's zoom factor or rasterization scale from the host. The harness already starts the app through a config overlay. Zoom also changes the canvas's client size, so the check must be buffer = client size x ratio.

**The 404: NO, not from this change.** The changed lines run only in `WorkingCanvas`'s mount effect, which mounts after a file is admitted. They make no request and add no import. The error came before "page ready" and the first open. A likely source is the browser's default icon request, since index.html declares no icon link. I read that; no run shows it.

### Amendment 2, sentence by sentence
Every sentence is true, with one loose word (finding D1). The sentence on what emulation does is rightly marked as by reading. That the rest of A3 came out as predicted is true.

### The claims of §1
- **C1 may be said.** A1 shows 4, 4, 4 and the head shows 1, 1, 1 in three runs, with both exceptions of §2.3 named.
- **C2 as narrowed by Amendment 2 may be said.** The size half is shown in the app at the head. Hearing a ratio change and passing it on is shown by R3 and by the renewed queries.
- **C3 may be said.** R2 and MB show it; A4 agrees.

### The sights of §8
All 12 are clear. None of the look-for sights is in the diff. No `catch` hides a failure. The test's casts touch only its own stand-in device and `process`.

## Check 10, words
- I searched KNOWN-LIMITATIONS.md, QUICKSTART.md, README.md, the shell's README, the walkthrough, docs/adr, docs/0* and docs/1*, and the comments under frontends/shell/src. Terms: memory, leak, listener, pixel ratio, scaling, finalize, unmount, context.
- No sentence is made untrue. App.tsx's remount comments speak of refs, state and streams, and the canvas file's comments on a finalized `Deck` stay true.
- §2.6 (no document changes) is still right on main.

## Check 11, the twin on release/v0.2
origin/release/v0.2 locks the same deck, luma, react, react-dom, jsdom and vitest versions. Its `WorkingCanvas` has the same fault: the cleanup calls only `deck.finalize()` and nothing ends the context. Its App.tsx keys the canvas on the dataset handle, and its bootstrap also uses StrictMode. So the same three places apply. The canvas file differs elsewhere by some 70 lines and vitest.config.ts has no split projects, so the test's props and the base-red and mutation runs must be redone there, not carried over. KNOWN-LIMITATIONS item 116 exists only on that branch (from the filed papers; I did not open it), and the twin's form must say what becomes of it.

## Check 12, the human's three rules (paraphrased)
- Opening a tool never moves the map: not touched. No camera write in the diff.
- Scrolling never changes a control that is not open: not touched. No control in the diff.
- An operation says beside its button which records it uses: not touched. No operation in the diff.

## Check 13, posture
Posture (a): changes nothing.
Posture (b): changes nothing.
Posture (c): changes nothing.
The diff is one shell canvas file and its test. No socket, origin, token, command, capability, CSP or stored file is touched.

## Findings
**Blocking (Correctness or Evidence): none.**

**Documentation, does not block, to be settled before the merge**
- **D1. Amendment 2, the sentence on the ratio listener.** It says the listener only stores the new ratio, renews its query and tells the device. The installed `_observeDevicePixelRatio` also calls `updatePosition()`. That sets no buffer, so clause 2 and C2 stand. Proposed words: "stores the new ratio, updates the canvas's stored position, renews its query and tells the device". Clause check: store, position update and device callback are in `_observeDevicePixelRatio`; the renewal is in the canvas observer. If the sentence is the advisor's own, it goes to the advisor.

**Evidence, notes only**
- **E1.** The ratio half of A3 shows nothing about a real ratio change at base or head. Already ruled; no claim rests on it.
- **E2.** In 3 of 4 runs the driver's quiet rule ended at the third open before all 10960 features were resident; the later status shows 10960 in all four. The listener count does not depend on it.
- **E3.** In A4 the app's own output is 0 bytes, so the 404's address was not captured.
- **E4.** A2's second life also enlarged the window, after its counts were taken. The counts are not affected.

**Architecture: none.** docs/01 principle 7, ADR-003, ADR-004 and ADR-010 are untouched. The diff has no JSON on a data path, no CRS and no coordinate. The seam (deck to app, `onDeviceInitialized`) is written against the installed interface and tested through the installed observers.

## To the advisor, in one place
1. Three clauses: all three signed.
2. A way to change the ratio for real: yes, the web view's own zoom, untried. As I read ADV-41 item 4, naming one means that run is made at base and head before the merge request, with the result to the advisor.
3. The 404: not from this change.
4. D1's words, if the sentence is the advisor's.

## Files read
- **In the checkout:** WorkingCanvas.tsx, the new test, App.tsx and bootstrap.tsx (parts), index.html, tauri.conf.json, capabilities/default.json, vitest.config.ts, e2e lib.mjs and regression.mjs (parts), kernel skp.rs (by search), docs/01 and docs/09 (parts), documents by search. The zoom search also printed lines of filed gate reports under state/consults/gates.
- **node_modules:** @deck.gl/core, @luma.gl/core, webgl and engine, react-dom.
- **Papers:** the form with both amendments, ADV-19, 21, 25 and 41, both form gates, the worker's and the tester's reports.
- **Run folders:** the build's and the runs' logs, read only. MAIN: its HEAD, and KNOWN-LIMITATIONS by search.

**Departures, both read-only:**
- One command used `cd` to the checkout outside a hold line.
- To diff the driver I read its named source in D:/wt-data/memrun2-1226/t, a folder outside my two leads.

**My scripts, in D:/wt-data/canvasfree-bgate-1226/r**

| File | Bytes | sha256 |
|---|---|---|
| r-02-runs.sh | 3957 | 15bccafd21521613020fb7e1bbc378a4dcef12dcfb62735f6ff7948437899e36 |
| r-04-suite.sh | 765 | 54bd2a166729b66fccc87035d6230b701e5eabb9416597e9359d78d3c2e1e8d9 |
| r-07-bounds.mjs | 4767 | e8f1e2f27a3624f7a2141160e4877fec19a8d997a1ef7c5b6ac890f22870f1e1 |
| r-09-app.mjs | 3667 | 50917984597fab34a3c1e4a8ccdd3ae5040030432603c3e2fc46117c1570892d |

## Floor and final state
- Floor at the start: rc=0, `/c above floor`, `/d above floor`; the same two lines in both holds.
- Floor at the end: rc=0, `/c above floor`, `/d above floor`.
- Final: `status --porcelain` 0 lines, `diff --exit-code HEAD` rc=0, HEAD 6906e8d86bfb87943cae9da29b32c915c98d6af3 (16:49:47Z).

REPORT PATH: state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-build-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. After it the custodian looked at the checkout: the head is the gated one and the status is empty. Its finding D1 is on a sentence of the custodian's in Amendment 2, which was not on main yet: the reviewer's words stand in the amendment as it is filed.**
