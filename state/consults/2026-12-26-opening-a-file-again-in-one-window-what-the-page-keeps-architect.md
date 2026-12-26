OPENING AGAIN IN ONE WINDOW, WHAT THE PAGE KEEPS: main can keep the whole earlier map, its rows and its graphics context, through the map library's own watchers; the release branch the same; a user's open takes the same path yes, from `admitPath` for a file and from `runAdmitPath` for a project; the harness can hold it no, only short texts; a release build is expected to show it yes, by reading and not yet by a run; the strongest reading: `Deck.finalize` never stops the canvas context's watchers, so each earlier canvas, its context and its last layers can stay reachable; item 100's sentence drafted yes

This is a reading. No cause here is shown; a run has yet to show one. Nothing was run and no file was changed. Cites are path and symbol. All shell paths are under `frontends/shell/` in D:/wt/cancel-runs-1224 (main) and D:/wt/twin4-1224 (the branch).

## PART A

### 1. What the page keeps and lets go

Library versions, the same in both checkouts: @deck.gl/core and @deck.gl/layers 9.3.9; @luma.gl/core, engine and webgl 9.3.6. React is 18.3.

Every open gets a new dataset handle. `App` gives that handle as `key` to `WorkingCanvas`, so the map is taken down and built anew at every open, for the same file as for another.

| Thing | Made by | Dropped on a new open by | Can anything still point at it? | Main and branch |
|---|---|---|---|---|
| The resident sets (batches: rows, geometry, attributes) | `residentRef`, `tileResidentRef` in `src/canvas/WorkingCanvas.tsx` | Nothing clears them. They go when the instance goes. | Yes: the old Deck's `onHover` reads them through `activeBatches`. See chain A. | same |
| Per-batch geometry | `geometryCache`, `pointGeometryCache`, `lineGeometryCache` in `buildLayers.ts`; also the caches in `highlightLayers.ts`, `matchGroups.ts` and `attributes/values.ts` | Weak maps: an entry goes with its key | They hold nothing alone. They keep a batch's geometry while the batch is held. | same |
| The Deck and its layers | `new Deck` in `WorkingCanvas`'s mount effect; `render()` sets `layers` | The effect's cleanup: `deck.finalize()`, then `deckRef.current = null` | Yes. `Deck.finalize` does not clear `deck.props`, so the last `layers`, with their `data` (`geometry.polygons`), stay on the old Deck. | same; main also sets `_onMetrics` in instrumented builds |
| Layer buffers in the graphics process | The library's attribute manager | `finalize` → `LayerManager.finalize` → `Layer._finalize` → the buffer's delete | Yes: `Model.destroy` never destroys `Model.vertexArray`. See (b). | same |
| Picking buffers | The library's `DeckPicker` | `DeckPicker.finalize` destroys both framebuffers | No | same |
| The WebGL context, one per canvas | luma's `WebGLDevice` | Nothing: not our code, not `Deck.finalize` | Yes. See chain A. | same |
| The stream session and manager | `startCandidateArmSession` in the `[admitted]` effect of `App.tsx` | That effect's cleanup nulls `candidateSessionRef`, `candidateManagerRef`, `issueQueryRef` and `viewportDebounceRef`, and calls `session.stop()` | Only through a socket that never ends. See chain B. | same |
| Sockets | `startStream` in `src/streaming/adapterWs.ts`, one per stream | The page closes one on its terminal or on a failure. `stop()` only asks the kernel to cancel. | While open: the sink, the manager, the session, the canvas handle, the resident set | same |
| Table rows | `new TableSource` per open | `source.dispose()` in the cleanup. It cancels and clears listeners but not `blocks`; the object is then replaced. | Only through an unended table stream | same |
| Inspector, selection, last click, hover | View state and `App` state | `admit` → `endViewGeneration`; `admitAndResetStaleUiState` | No | same |
| Status bar | Values in `App` state | Reset at admission | No | main also has a scale item |
| Console list | `consoleRecorder`, module level | Never emptied; bounded | Holds each request's own parameters and short texts. Batches come over the socket and never pass it. | main: two bounded lists; branch: one |
| Jobs list | `jobsFrom` on main | Built from the state each time | Holds no rows | not in the branch's `App.tsx` |
| Closed opens | `workspace.resources` | Marked `closed`, never removed | Keeps each open's describe reply: small, no rows | same |
| Our listeners, timers and test hooks | `WorkingCanvas`, `App` | Removed in their cleanups; hooks by `unregisterE2eHook` | No | same |
| `typedArrayManager`'s pool | The library, module level | Reused by the next open; bounded | Can keep part of one earlier view, not one more at each open | same |

**(a) Which could still hold a whole earlier view, and by what chain**

*Chain A, in the library. It reaches the rows and the graphics context.*
1. When luma's `WebGLDevice` is built, it calls `canvasContext._startObservers()`.
2. `CanvasObserver._refreshDevicePixelRatio` then adds a `change` listener to a `matchMedia` query of the page.
3. Only `CanvasObserver.stop` removes that listener, and only `CanvasSurface.destroy` leads there. `Deck.finalize` does not call it. The one call I found in the library is `WebGLDevice`'s own, for a spare context on a reused canvas.
4. A query with a live listener stays alive as long as the page. This step is my knowledge of the browser, not a file I read.
5. The listener points at the observer, and the observer at the old `<canvas>` and its context and device.
6. The old canvas carries the `mousemove` and `mouseleave` listeners of `AnimationLoop._startEventHandling`. `AnimationLoop.destroy` does not remove them.
7. The animation loop's `onRender` is bound to the old Deck. The Deck's `props` hold the last `layers`, and an `onHover` that reaches `tileResidentRef`.

*Chain B, in our code. It reaches the rows only.* If a cancelled stream's socket never gets its terminal: socket → sink → `TileViewportStreamManager` → session → the old canvas handle → `tileResidentRef`. `deckRef` is null by then, so this chain does not reach the Deck.

**(b) What holds memory in the graphics process, and what frees it**
- Attribute and index buffers: the library's call, at `finalize`. By WebGL's rules (my knowledge, not a file here) a deleted buffer that is still attached to a living vertex array stays allocated. Only `WEBGLVertexArray.destroy` deletes a vertex array. `Model.destroy` does not call it, and I found no other caller in the three packages searched. So those buffers really go only with the vertex array or the context, which leaves the garbage collector.
- The context and its drawing buffer: only the garbage collector, and not while chain A stands. The library has a call for giving a context up (`WebGLDevice.loseDevice`); neither `Deck.finalize` nor our code makes it.
- Picking framebuffers: the library's call.
- No call of our own frees anything there beyond `deck.finalize()`.

**(c) Can development mode itself hold it?**
- `React.StrictMode` (`src/bootstrap.tsx`, both heads) mounts twice in development, so two Decks are made on one canvas. They share one context, and the first never held a layer. The release build makes one Deck. Chain A is the same in both.
- React's development tools: none is installed by the code I read. Vite's module graph holds modules, once each. Our test hooks are removed and keep refs only.
- So nothing in chain A needs development mode, and a release build is expected to show the same.

**Where the heads differ on question 1:** only in small things (`_onMetrics`, the Console's lists, Jobs, the scale item). None of them holds a view.

### 2. Is it a user's path?

Yes.

| Way | Meets at | Before it | After it |
|---|---|---|---|
| `openPath` hook | `admitPath` in `src/admission/AdmissionPanel.tsx` | No dialog; no busy check | The answer is turned into a short object |
| Open, and `/open` | `admitPath`, through `handlePick` | The file dialog; the busy check | none |
| Open project | `runAdmitPath`, through `reopenPath` | The folder dialog; `admitProject` in place of `admitDataset` | `handleReopened`, which calls `handleAdmitted` first, then sets the saved filter, style and view |
| Recover (main only) | `App`'s `handleAdmitted`, through `handleRecovered` | The recovery offer, not `runAdmitPath` | The recovered filter and marks |

- From `handleAdmitted` on, all go the same way: a new handle, a new map, and the old open closed by the `selectClosable` effect.
- **Another file** takes the same path. Main's `runAdmitPath` has one branch for the same path while the declaration offer stands. It keeps the earlier admission for Cancel, which is small. The branch has no such branch.
- **Closing first:** neither head lets a user do that. `closeDataset` is called from the `selectClosable` effect, and on main also from `describeOpened` after a failed describe. If there were such an action, the map would go through the same cleanup, so by reading it would let go of no more in the page.

### 3. What does the harness hold?

By `INSTALL` in t-04-memrun-drive.mjs:

| Thing | Holds | Until |
|---|---|---|
| `__CR.evs` | A JSON copy, or strings, of each `[render-trace]` line | the page ends |
| `__CR.st`, `poll`, `sizes`, `marks` | Status texts, counts, sizes, marks | the page ends |
| Mutation observer, two intervals, window and document listeners | Their callbacks; they keep no records or elements | the page ends |
| Wrapped `console.debug` | The original function and `__CR` | the page ends |

- None holds rows, geometry, buffers or an element of an earlier map. The lists grow by lines, not by views.
- **The debugger connection:** an attached debugger can keep the objects printed to the console (my knowledge, not read here). What the app prints there is small: `renderTrace.ts` and `stallTrace.ts` print ids, counts, extents, a few positions as strings and lists of tile keys. The driver sets no console listener of its own.
- **Emptying the lists after each open** would free those texts. It would not free a canvas, a context, a Deck or a batch, and nothing in the graphics process. It would also leave the observers, the intervals and the connection.
- **A caution:** a reload empties the instrument too, so the flat reload runs do not clear the harness. What speaks for it is what the lists hold, and the step in the GPU process.

## The readings, in order of weight

**Reading 1. The library's watchers keep each earlier canvas, context and Deck.** Chain A.
- For: R1 and R3 step in both the renderer and the GPU process at every open, about alike on both heads. R2 and R4 are flat there. The renderer's step is close to one whole view. The chain is the same on both heads.
- Against: nothing in the table. Step 4 rests on the browser's behaviour.
- The line that tells: after a forced collection, the count of living `WebGL2RenderingContext` objects. It equals the number of opens under this reading, and one under readings 2 and 3.

**Reading 2. Nothing holds it; it waits for the garbage collector.** `Model.vertexArray` and the context are never given up by a call, so what they hold stays until a collection.
- For: the same steps, and the same flat reload runs.
- Against: neither process gives a step back at any point of R1 or R3, although each point follows a rest.
- The line that tells: the private bytes of both processes before and after a forced collection at one point. A fall to about one view is this reading.

**Reading 3. A socket that never ended keeps the old session.** Chain B.
- For: it would hold the rows.
- Against: it does not explain the GPU step, since the Deck is out of its reach. A socket would have to be left at every open.
- The line that tells: the count of living `WebSocket` objects with their `readyState`, at each point.

**Reading 4. Development mode or the harness.**
- For: the runs were `tauri dev` with the instrument in, and the report itself leaves this open.
- Against: neither holds a view by reading, and neither explains the GPU step.
- The line that tells: the same table from the release-profile run.

**What each ordered run can show and cannot**
- *The branch with the release profile, `npm run build:measure` and `attachOrLaunchExe`.* If the steps stay, the development server, StrictMode and the emptied part of the harness are not needed for them. If they go, it cannot say which of the changes did it, so print which was changed. It cannot tell readings 1, 2 and 3 apart. The debugger stays attached and the `openPath` hook stays in, so neither is cleared.
- *The branch at 2e3cb4a0.* It shows whether the steps are older than the four repairs. It names no holder. I did not read that commit. If the steps are absent there while the library versions are the same, that speaks against reading 1.

**Something else is needed, with no change to the app.** The driver can ask through its debugger connection, at each point:
1. the process memory;
2. a forced collection (`HeapProfiler.collectGarbage`);
3. the process memory again, `Performance.getMetrics`, and `Runtime.queryObjects` counts for `WebGL2RenderingContext`, `HTMLCanvasElement` and `WebSocket`.

If the contexts count up, one more step in the driver would test reading 1 itself: wrap `matchMedia` before the first open, take away the earlier canvases' listeners after an open, force a collection, and see whether both processes fall.

**The likely size of a repair, if reading 1 is shown:** a few lines in one cleanup of `WorkingCanvas.tsx` with a test, on each head; the double mount of development mode is the care point.

**The grade.**
- For S2: it is an ordinary user's path. There is no way to close a file first. By reading it does not depend on development mode, and it takes about a view in two processes at each open.
- Against S2, or toward less: it is one run per case on development builds. No line shows a wrong result or lost work. A reload or a restart of the app frees the page's part. The browser may also drop its oldest contexts past a limit of its own, which would bound the GPU part (my knowledge, not read).
- My reading supports S2 as it stands. The release-profile run is what could lower it.

## PART B: item 100 of the branch's KNOWN-LIMITATIONS.md

It stands behind the sentence of the item (verbatim) "Nothing in the app closes the earlier open at a reload, so the app still holds the file that was open and, if the window had saved a project or opened one with Open project, that project too."

```
In one run on a development build, in which the window was reloaded before each open of the same file, the app's own process, once at rest, held more memory after each further open than after the one before.
```

| Clause | True | Shown by |
|---|---|---|
| In one run | yes | Report, "Answer", the point that there is one run per case; table R2 |
| on a development build | yes | Report, "What the four runs do not show", the point on a release build: these were `tauri dev` runs |
| the window was reloaded before each open | yes | Report, "Other processes and checks on the runs", the point on the page's time origin: it changed before every open in R2 |
| of the same file | yes | t-04-memrun-drive.mjs: every `openPath` call is given the one `FILE_H` |
| the app's own process | yes | Table R2, the app's column. The renderer and GPU columns do not rise so, and the sentence does not say they do. |
| once at rest | yes | Report, "Tables": a value is the lowest at the end of a rest. The clause is needed: the column of highest values does not rise at every open. |
| held more memory after each further open than after the one before | yes | Table R2, the app's column, from the first open's point to the last: each value is above the one before |

- It gives no figure, does not say the growth goes on, and names no cause. The item's own sentence before it says what the app still holds; mine adds no "because".
- **Is any sentence of the item untrue beside it?** No. The refusal the item describes is for a project opened again; the run opened a file, and every open was admitted. The item's last sentence, that no key has been checked in the installed build, stays true, because the run's reload was the driver's and not a key.
- For the source comment: the reload was the driver's; the run is R2; the sentence is not the human's wording.

## What I could not settle by reading
- Whether chain A holds in the browser the app runs on. Only a run can show step 4.
- How much of each step is rows and how much is the context's side.
- Whether every cancelled stream gets its terminal. I read the page's side only, not the host's.
- Why main's reload run did not rise like the branch's. The report leaves it open too.
- Whether the browser's limit on contexts would be met in ordinary use.

## Files read
- **Whole:** report.md, ruling.md, plan-node.txt, t-04-memrun-drive.mjs.
- **Main, in part:** under `frontends/shell/src`: `bootstrap.tsx`, `main.tsx`, `App.tsx`, `admission/AdmissionPanel.tsx`, `admission/admitDataset.ts`, `canvas/WorkingCanvas.tsx`, `canvas/buildLayers.ts`, `residency/candidateArmSession.ts`, `streaming/tileViewportStreamManager.ts`, `streaming/adapterWs.ts`, `table/tableSource.ts`, `console/recorder.ts`, `workspace/workspaceState.ts`, `workspace/stepRecorder.ts`, `jobs/jobs.ts`, `diagnostics/renderTrace.ts`, `diagnostics/stallTrace.ts`, `instrument/residencyInstrument.ts`, `e2e-test-surface.ts`; and `package.json`.
- **Branch, in part:** the same symbols in `App.tsx`, `AdmissionPanel.tsx`, `WorkingCanvas.tsx`, `buildLayers.ts`, `candidateArmSession.ts`, `adapterWs.ts`, `recorder.ts`, `bootstrap.tsx`, `isInstrumentedBuild.ts`; `package.json`; `e2e/lib.mjs`; KNOWN-LIMITATIONS.md items 94 to 107.
- **Library, in part:** in @deck.gl/core `deck.js`, `layer.js`, `layer-manager.js`, `deck-picker.js`, `widget-manager.js`, `effect-manager.js`; in @luma.gl `canvas-observer.js`, `canvas-surface.js`, `luma.js`, `buffer.js`, `pipeline-factory.js`, `animation-loop.js`, `model.js`, `webgl-device.js`, `webgl-vertex-array.js`, `create-browser-context.js`.
- **Module-level state** was searched by pattern over `frontends/shell/src` of both heads, tests left out.
- **Folders listed:** main's `renderer` and `frontends/shell/src`; luma's `core/dist/adapter`, `core/dist/factories` and `webgl/dist`.

## Departures from the brief
- One listing of main's `renderer` also returned file names inside a `node_modules` folder there. I opened none of them.
- ADR-028, ADR-037, docs/01 and docs/08 were not opened: no answer turned on them.
- Three points rest on my knowledge of the browser and of WebGL, and are marked where they stand: the life of a `matchMedia` query, a deleted buffer attached to a vertex array, and the limit on contexts. A fourth, what an attached debugger keeps, is marked too.
- The pattern searches show where a name appears. The Jobs, Console and step-queue rows rest on such searches and part reads, not on whole files.

REPORT PATH: state/consults/2026-12-26-opening-a-file-again-in-one-window-what-the-page-keeps-architect.md

No call was refused.

---

**Filed by the custodian as handed back, unchanged. The custodian read in the installed library the lines its strongest reading rests on: the listener on the media query, the one place that takes it away, and the teardown of the map, which does not lead there. The versions of the library are the same at main, at the release branch and at 2e3cb4a0, by their lockfiles. What the browser does with such a listener is the architect's knowledge and is shown by nothing here.*

*
