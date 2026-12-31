VERDICT: PASS WITH NOTES — v0.2 twin 7, form gate, reviewer: blocking 0; corrections 10; facts of section 0 holding 9 of 9; anything on the branch the repair could harm that main has not 0; mutation sets right 5 of 5; clauses of the narrowed item 116 untrue 1; the second case a fault the branch holds no; other sentences made untrue 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-2.md against release/v0.2 at 87a21f463

Every test, mutation and run outcome below is a PREDICTION. I ran no test, build or app. The form's size and sha256 are as the brief gives them.

## What blocks
Nothing. No finding is Correctness or Evidence at blocking weight.

The one untrue clause (item 116, the second file) is a proposal that the advisor still fences. It concerns a case that needs timing in the moments of an open. R1 corrects it.

## 1. Section 0
**Versions and integrity, by script over both lockfiles.** Equal in version and integrity: @deck.gl/core, @luma.gl/core, @luma.gl/webgl, @luma.gl/engine, @probe.gl/env, react, react-dom, scheduler, vitest, jsdom. The installed copies have the same versions. Apart from the shell's own version, the lockfiles differ in two packages only, `fast-check` and `pure-rand`. Both are on main alone, and the new test uses neither.

**The nine facts hold.**

| # | Symbol read on the branch or in its installed libraries |
|---|---|
| 1 | `key={admitted.dataset}` in `App.tsx`; `DatasetHandle::mint` in `open_under` |
| 2 | the mount effect of `WorkingCanvas.tsx`: empty dependencies, one `new Deck`, two cleanup lines |
| 3 | `React.StrictMode` in `bootstrap.tsx` |
| 4 | the `WebGLDevice` constructor ends with `_startObservers`; `CanvasObserver.start`, `_refreshDevicePixelRatio` |
| 5 | `CanvasObserver.stop`, `CanvasSurface._stopObservers`, `CanvasSurface.destroy`; the only library call of `destroy` on a context is in the `WebGLDevice` constructor |
| 6 | `Deck.finalize` |
| 7 | `CanvasSurface.destroy`, `destroyed` |
| 8 | `Deck._setDevice`, `getDefaultCanvasContext` |
| 9 | `_reuseDevices` in `Deck._createDevice`; `createCanvasContext` throws |

**A second map, canvas or cleanup:** none. There is one `new Deck` and one `<canvas` in the shell's product source. `drawnViews.map` in `App.tsx` could draw more than one view, but no action of `workspaceReducer` adds a second.

## 2. Section 2.1
- **The lines lay on.** Both hunks apply at an offset with no fuzz. The three anchors (`const deck = new Deck({`, `canvas,`, `deck.finalize();`) each stand once as a whole line. 12 lines are added, 5 of them code, and none removed.
- **No name is missing.**
- **Nothing of this repair stays behind.** Main's canvas file at 1c47e79a is the blob from which pull request 500 starts. Its other differences from the branch are ceiling kinds, keep-camera, the view box and the metrics line. None belongs here.

## 3. Sections 2.2 and 2.3
- **A real end:** `commitRootImpl` takes the element out in the mutation phase. The passive cleanup runs later, in `flushPassiveEffectsImpl`, so `isConnected` is false.
- **Strict mode:** `commitDoubleInvokeEffectsInDEV` leaves the element in the page, so `destroy` is withheld. The second `Deck` is given the same device and hands its context to the second effect.
- **A replaced module:** as strict mode when the effect runs again. When React remounts instead, the element is new and the old one is really gone.
- **A living map's context destroyed:** I found no such case on the branch.
- **Case 3** has one more road than the form names: a second file picker (part 7, R4).

## 4. Section 4
**The test file fits.** Its imports exist, `tsconfig.json` is equal on both sides, the single vitest project takes `*.test.tsx`, and the props go through a cast. The existing source test in `WorkingCanvas.test.ts` slices from the first `new Deck({`; the new comment does not contain that text. No existing stand-in calls `onDeviceInitialized`.

**Walk through the branch's code:**

| Version | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| before the change | red, 1 for 0 | red, second half | red, 2 for 1 | green |
| MA | red | red | red | green |
| MB | green | red, first half | green | green |
| MC | red, count at `finalize` | green | green | green |
| MD | red, set-up line | red | red, change not heard | green |
| ME | green | green | green | red |

All five sets are as the form names them.

**Wrong versions that R1 to R4 would let through:**
1. The effect reads the context once, straight after `new Deck`, and its cleanup uses that copy. The rig hands the device over at once; the library does so later, so in the app nothing would be destroyed. T2 catches it.
2. `finalize` itself put under `!canvas.isConnected`: in strict mode the first `Deck` lives on. R2 does not count `finalize`.
3. `_stopObservers` in place of `destroy`.
4. A `catch` round the destroy line.
5. `deckRef.current = null` lost.

The script that compares the product lines with main's catches all five, so that check has to stay as strict as the form has it.

## 5. Section 5
- **T1 to T4 can be done and end.** `openPath` and `residentCounts` are in the measure build (`isInstrumentedBuild`). `attachOrLaunch` and `attachOrLaunchExe` exist. The driver has a watchdog and a mode `size`.
- **T4:** both scripts exist. Their inputs are nine fixture files in the main checkout, which the form does not name (R7).
- **The 404's address:** a 404 is an answer. A listener for failed requests alone would never print it (R5).
- **T2's rule** is not stated. The driver prints the client size and the ratio, so it can be (R6).
- **The rule for an invalid run is not clear for every count.** A 0 at the head is neither invalid nor a stop, although it would mean that the living map lost its watcher (R10). A run cut off by its limit is not named (R7).
- **A difference from main that the form misses:** the branch's `e2e/lib.mjs` gives the app the caller's environment. Main's makes a fresh store for each launch. Without R8, T1 to T3 and the regression suite would run on the store of whoever uses the machine.
- **Jobs this pull request starts:** from `product-ci-shell.yml` its two jobs on Windows (`shell`, `tauri-build`); also `dco.yml`, `exposure-scan.yml` and `ported-notices.yml`, which have no path filter. Not started: the Rust workflow with the macOS job, `rust-fmt.yml`, `governance-ci.yml`, the viewer's, and the spike's two. The form's words on macOS are right; the three others are missing (R9).

## 6. Section 2.4, other places
I searched `KNOWN-LIMITATIONS.md`, `README.md`, `QUICKSTART.md`, `MANUAL-WALKTHROUGH.md`, docs, and the comments of the canvas, residency and diagnostics folders and of `App.tsx`.
- **No pointer to item 116** outside the item itself. The only other 116 is a ledger entry number in `DEPENDENCY-LICENSES.md`.
- **Item 100:** true. It speaks of the app's own process after reloads.
- **The style item, the attribute limit, and the remarks on a finalized `Deck`:** true.
- **The comment on the close in `App.tsx`** speaks of the kernel's dataset, not of the canvas: true.

Made untrue: 0.

## 7. The question of ADV-2026-12-26-47 item 1

### (a) The first case

| Clause (paraphrased) | Finding | Shown by |
|---|---|---|
| a map replaced before its graphics start can stay in memory | true of its canvas, context and device; no layer was ever drawn there, so "its drawing surface" is closer | `canvasContext` is null; `Deck._setDevice` returns early once `animationLoop` is null; the constructor has started the watchers |
| until the window is reloaded or the app is closed | true, and right for this case | the listener sits on a query of the page and renews itself (`_refreshDevicePixelRatio`); it goes with the page |
| read in the code, met in no run | true | no report shows it |
| it needs a second file to be open | **untrue**: the same file opened again does it too | each open mints a handle, and the canvas is keyed on it |
| before the first map has its device | true | `onDeviceInitialized` |
| source comment: no context handed over, so the cleanup ends nothing | true | `canvasContext?.destroy()` |
| source comment: the listener then holds context, device and canvas | true | `CanvasObserver`, `CanvasSurface` |
| source comment: the listener goes with the page; item 100's subject | true | as above |

My words are in R1 and R2.

**Can a person bring it about?** Yes in principle, not at will.
- `isOpenInFlight` bars the buttons only once an open runs.
- `binding_pick_file` gives the file picker no parent window, so a second one can be asked for while the first is up. Two opens can then run at once.
- Both must be admitted within the time in which `WebGLAdapter.create` loads its device module.
- I cannot say whether the system's picker blocks the window all the same.

### (b) The second case
**What can throw.** The way that leads out is `Deck.finalize`: `LayerManager._finalizeLayer` catches a layer's error and hands it to the app's `onError`, which throws it again. The other calls (the loop's stop, the managers, the event manager) have no `catch`, but I found nothing that makes them throw. `CanvasSurface.destroy` only stops observers.

**By what a user does.** I found nothing. The layers are the library's own three kinds with no extension, and `getModels` bears a layer that never got a model. That WebGL deletes on a lost context are silent is from knowledge.

**What stays held.** That canvas, its context and its device, since the `destroy` after it is not reached.

**Does the app go on? No.** `safelyCallDestroy` hands the error to `captureCommitPhaseError`. The shell has no error boundary, so `createRootErrorUpdate` renders null and the whole app leaves the page. `ErrorBanner` sits inside `App`, so it goes too. The window stays empty until a reload or a restart, and that also frees the canvas.

**Is it a fault in the sense of ADV-2026-12-17-05 item 2? No.**
- That item speaks of faults the branch is known to hold. In the first case every step stands in the code and only the timing is missing. Here the error itself is missing: no act, no layer and no state is known that makes `finalize` throw.
- If it did throw, the user would meet an empty window. A sentence on held memory would name the lesser half and mislead.

The form's head should say the greater half (R3).

## 8. Section 7
By script, added plus removed:
- **Canvas file:** 12, of them 5 code. As the table.
- **Test file:** 186 at main's head; a longer header may add a line. Inside 195.
- **`KNOWN-LIMITATIONS.md`:** 6 when title and paragraph stand on lines of their own, as in every other item. It is 5 when laid as section 2.4 prints it, on one line. R1 gives the usual layout, so 6 stands.
- **Sums:** 204 and 217 are right.

## 9. Posture
(a) docs/09: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call, or `capabilities/`: changes nothing.

No word of the form says that v0.2.0 is tagged or released.

## Pairs
None of the sentences is the human's wording. Item 116 is the advisor's; the rest is the architect's.

**R1** — section 2.4, the narrowed item 116. NOT BLOCKING
OLD
```
> 116. **A map that is replaced before its graphics have started can stay in memory until the window is reloaded or the app is closed.** This was read in the code and met in no run. It needs a second file to be open before the first map has been given its graphics device.
```
NEW
```
> 116. **A map that is replaced before its graphics have started can leave its drawing surface in memory until the window is reloaded or the app is closed.**
>     This was read in the code and met in no run. It needs a file to be opened again, the same one or another, before the first map has been given its graphics device.
```

**R2** — section 2.4, the source comment of item 116. NOT BLOCKING
OLD
```
> <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ordered in ADV-2026-12-26-47 (item 1) and ruled in ____ on the architect's draft (governance/forms/frontends/____, section 2.4, on main). Read and not run, with @deck.gl/core 9.3.9 and @luma.gl/core and @luma.gl/webgl 9.3.6: a map taken down before its Deck was given a device hands over no context, so the cleanup in frontends/shell/src/canvas/WorkingCanvas.tsx ends nothing; once that device is made, the library's listener on the page's pixel ratio holds its context, its device and its canvas. The listener belongs to the page and goes with it. The app's own process after a reload is item 100's subject. -->
```
NEW
```
> <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ordered in ADV-2026-12-26-47 (item 1) and ruled in ____ on the architect's draft (governance/forms/frontends/____, section 2.4, on main). Read and not run, with @deck.gl/core 9.3.9 and @luma.gl/core and @luma.gl/webgl 9.3.6: a map taken down before its Deck was given a device hands over no context, so the cleanup in frontends/shell/src/canvas/WorkingCanvas.tsx ends nothing; once that device is made, the library's listener on the page's pixel ratio holds its context, its device and its canvas. That Deck drew nothing there. One way to it, by reading: binding_pick_file in frontends/shell/src-tauri/src/commands.rs gives the file picker no parent window, so a second open can be asked for while the first picker is up; both files must then be let in within the short time in which the library loads the code of its device. The listener belongs to the page and goes with it. The app's own process after a reload is item 100's subject. -->
```

**R3** — the head, What stays, the second case. NOT BLOCKING
OLD
```
- If taking a map down ends in an error (a `finalize` that throws), that canvas stays held, as today. No run has met this either.
```
NEW
```
- If taking a map down ends in an error (a `finalize` that throws), that canvas stays held, as today. By reading, such an error also takes the whole app off the page, today and after this twin, since the shell has no error boundary: the window stays empty until it is reloaded or the app is closed. No act of a user that leads there was found, and no run has met it.
```

**R4** — section 2.3, case 3. NOT BLOCKING
OLD
```
The fourteen cases of the piece's form, §2.2, come out the same, by reading. For case 3, `isOpenInFlight` bars the open buttons during an open on this branch too. For case 10, the re-pick timer and the coalesced render are cancelled in an effect declared earlier in the file.
```
NEW
```
The fourteen cases of the piece's form, §2.2, come out the same, by reading. For case 3, `isOpenInFlight` bars the open buttons during an open on this branch too. It does not bar a second file picker while the first is up, since no open runs yet and `binding_pick_file` gives the picker no parent window; so by reading two opens can run at once, and case 3 then needs both to be admitted within the time in which the library loads its device code. For case 10, the re-pick timer and the coalesced render are cancelled in an effect declared earlier in the file.
```

**R5** — section 5, the driver's third change. NOT BLOCKING
OLD
```
**In the app.** The build is `npm run build:measure`, at the base and at the head, each in its own target folder. The driver is a copy of the one main's runs used (sha256 15881310511acc2c7165872cb3f2d1516df03739fa4a521d76a5642c4006d42a), in its mode `size`, which has no change of the pixel ratio. Its changes, and no other: the paths; the header comment, which still described modes it no longer has; and the address of any request that fails, printed. The report prints the whole difference and both hashes, and both build gates read them.
```
NEW
```
**In the app.** The build is `npm run build:measure`, at the base and at the head, each in its own target folder. The driver is a copy of the one main's runs used (sha256 15881310511acc2c7165872cb3f2d1516df03739fa4a521d76a5642c4006d42a), in its mode `size`, which has no change of the pixel ratio. Its changes, and no other: the paths; the header comment, which still described modes it no longer has; and the address, printed, of every request that fails and of every answer with a status of 400 or more (a 404 is an answer and not a failed request). The report prints the whole difference and both hashes, and both build gates read them.
```

**R6** — section 5, T2. NOT BLOCKING
OLD
```
| T2 | the head, once | the same | 1, 1, 1; they change by the same rule as in T1 |
```
NEW
```
| T2 | the head, once | the same | 1, 1, 1; they change; at each reading, here as in T1, they are the canvas's client size times the ratio that the page reads, within one pixel |
```

**R7** — section 5, invalid runs. NOT BLOCKING
OLD
```
- For T4: a fixture is missing.
```
NEW
```
- For T4: a fixture is missing, or a suite attached to an app it did not start. The suites read `.parquet` files in the main checkout's `target/fixtures/manual-walkthrough`: `100k-happy-path`, `multipolygon-f1`, `point-p1`, `line-l1`, `no-crs-refused`, `absent-crs-contradicted`, `no-id-column` and `string-id-refused` for `e2e:regression`, `filter-zoned` for `e2e:reopen`.
- A run ends at its time limit, or before all three counts and both readings of the size are printed.
```

**R8** — section 5, the app's store on this branch. NOT BLOCKING
OLD
```
- The development build is started once before T3, to build and warm up.
```
NEW
```
- The development build is started once before T3, to build and warm up.
- On this branch `e2e/lib.mjs` hands the app the caller's environment and makes no store of its own, as main's now does. So `LOCALAPPDATA` is set to a fresh folder of the run for T1, T2, T3 and `e2e:regression`; `e2e:reopen` sets its own. The regression suite then says that the tiles' mint outcomes were not evaluated; that is information and no failure.
```

**R9** — section 5, the workflows. NOT BLOCKING
OLD
```
**No Rust file changes.** The Rust workflow, which holds the macOS job, starts on files of the kernel, the engine, the renderer, the protocol and Cargo. This twin has none of them. So the job does not start, nothing is waited for, ADV-2026-12-22-16 is not needed, and nobody says that macOS was green. If it starts, that is a stop: a file is in the range that should not be. The shell workflow, on Windows, is green at the head that merges.
```
NEW
```
**No Rust file changes.** The Rust workflow, which holds the macOS job, starts on files of the kernel, the engine, the renderer, the protocol and Cargo. This twin has none of them. So the job does not start, nothing is waited for, ADV-2026-12-22-16 is not needed, and nobody says that macOS was green. If it starts, that is a stop: a file is in the range that should not be. The shell workflow starts, with its two jobs on Windows, and so do the three that have no path filter: the sign-off check, the exposure scan and the check of the ported notices. All are green at the head that merges.
```

**R10** — section 5, the stops. NOT BLOCKING
OLD
```
**Stops, to the advisor:** a count at the head above 1; a living map that does not follow its size; an error at a replacement; a failed suite; the need for another product line, another change of main, a string or a dependency.
```
NEW
```
**Stops, to the advisor:** a count at the head other than 1 (a 0 says that the map on the screen lost its watcher, or that the instrument does not see it); a living map that does not follow its size; an error at a replacement; a failed suite; the need for another product line, another change of main, a string or a dependency.
```

The check, by `pairs-check.mjs`: R1 to R10 each print "OK, whole line once, no overlap"; the last line reads "pairs 10 bad 0 | blanks before 5 after 5".

## To the advisor, in one place
1. Item 116: the words of R1 and R2. One clause of the draft is untrue, the one on a second file.
2. The second case: by my reading no fault under the human's rule, for the reasons in 7(b). The form's paragraph on it waits for the architect's answer; I give no pair for it.
3. An error thrown in any effect's cleanup empties the window, on main too by the same React version; I did not search main for an error boundary. It is not this piece's matter. Whether it wants a node is yours.
4. Taking out item 116's old title rests on the counts and on the earlier run in which the listeners were removed by hand. No run with the repair measures memory. The form rightly bars saying that nothing else grows, and the pull request's body should keep to that.
5. The store of a launched app differs between the branch and main (R8).

## What your second look owes
1. Main's merged head against 6906e8d86: only the comment's one sentence may differ. Anything more is read whole.
2. Later commits on main in the canvas file or the new test: none, or each named.
3. The base: the three anchors once each, the canvas file's blob unchanged from 87a21f463, both lockfiles compared again.
4. If the words piece went first: items 117 and 118 each with a line at column 0, item 116 no longer last in the file, and the count of 6 taken again.
5. The page-zoom run on main: base and head alike.
6. The pairs of both gates laid on, one text where both name one place, and the answer on the second case written in.

## Files read
- **Papers in `a`:** all but `amendment-2-as-filed.md`.
- **Main's checkout:** the piece's form whole; the twin's draft by its difference from this one; the five named directives, of which -19 only in its ruling part; the drafts of ADV-2026-12-17-05 and ADV-2026-12-26-20; the release-build tester's report in part; `lib.mjs`, `WorkingCanvas.tsx` and the configuration files by diff.
- **Branch:** `WorkingCanvas.tsx`, `App.tsx`, `AdmissionPanel.tsx`, `workspaceState.ts`, `bootstrap.tsx`, `main.tsx`, `ErrorBanner.tsx`, `errorHandlers.ts`, `commands.rs`, `skp.rs`, `regression.mjs`, `reopen.mjs` and `lib.mjs`, each in part; all workflows' triggers; the documents of part 6 by search.
- **Libraries:** `canvas-observer.js` whole; `canvas-surface.js`, `webgl-device.js`, `webgl-adapter.js`, `deck.js`, `layer.js`, `layer-manager.js`, `animation-loop.js`, `pipeline-factory.js` and react-dom's commit functions in part.

**My scripts and copies:** `D:/wt-data/twin7-1226/r` (`lock.mjs`, `lay.sh`, `words.mjs`, `pairs-make.mjs`, `pairs-check.mjs`, `pairs.md`, `form-with-pairs.md`).

**Not read:** the driver itself (only its printed difference); the app tester's reports of the earlier twins; main's two form gates on the piece (a search printed two lines of them); the draft for items 117 and 118; the Rust source of the dialog plugin; the rest of the files named in part.

**Departures:** two consult papers that hold the text of approved drafts were read, inside main's checkout but not named in the brief. One print was longer than the tool shows; it was made again in two parts and the saved copy was not opened.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-form-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
