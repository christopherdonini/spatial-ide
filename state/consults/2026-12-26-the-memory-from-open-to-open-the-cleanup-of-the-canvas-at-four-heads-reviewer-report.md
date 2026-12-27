THE CLEANUP OF THE CANVAS AT FOUR HEADS, reviewer: 2e3cb4a0 against the branch now: cleanup the same, libraries the same; the run at 2e3cb4a0 may be spared by ADV-2026-12-26-16 item 5; claims of the tester's report stronger than their evidence: 2; calls that would take the listener away: 3

A reading, not a gate. Nothing was built or run but two read-only scripts of mine. All four checkouts were at the named heads and clean.

## 1. The cleanup at 2e3cb4a0 against the branch now: the same

`WorkingCanvas.tsx` was read whole at 2e3cb4a0, and at the branch as its complete diff. The file at 18036c1e and at 03ac70f5 is byte-identical. Between those two heads only `KNOWN-LIMITATIONS.md` and ADR-028 changed.

- **The making:** one `new Deck` in a mount effect with empty deps, on the component's own canvas element. No line differs.
- **The cleanup of that effect:** `deck.finalize()`, then `deckRef.current = null`, and nothing else. No line differs.
- **The other cleanups, the same at both:**
  - the three pointer listeners are removed;
  - the coalesced frame and the hover timer are cancelled;
  - the first-pixel watchdog is cleared;
  - the test hooks are unregistered.
- **What no cleanup does, at both heads:** clear `residentRef` or `tileResidentRef` (the rows), or call anything on the device, the canvas context or the canvas element.
- **From the open to the unmount, the same at both:**
  1. `admitPath` in `AdmissionPanel.tsx` (that file is byte-identical), then `handleAdmitted`.
  2. A new dataset handle, minted per open in the kernel's `dataset_ref.rs` (unchanged).
  3. `key={admitted.dataset}` on `WorkingCanvas`, so React takes the old instance down.
  - `App.tsx` differs in two lines: one comment and one status text.
- **Code lines that do differ in the file, none in making or taking down a map:**
  - `clearTile` passes a protection to `evictTile`;
  - the budget latch asks `isTileCutShort` in place of `isTilePartial`;
  - `pushTileBatch` returns `cameraFitted`.
- **Beside the file:** the session and the tile set each gained a small set of keys or ids (`tilesEndedShort`, `lostIds`). They hold no canvas, Deck or batch.

The custodian's lead is confirmed.

**Main** has one more effect that sets `_onMetrics` in instrumented builds. Its making and cleanup lines are the same.

## 2. The libraries: the same, none differs

| package | version | in the shell's lockfile at 2e3cb4a0, 18036c1e, 03ac70f5 and main |
|---|---|---|
| @deck.gl/core, @deck.gl/layers | 9.3.9 | same version, same integrity |
| @luma.gl/core, engine, shadertools, webgl | 9.3.6 | same version, same integrity |

- There are no nested second copies, no overrides, no patches folder and no postinstall script.
- The whole lockfile has no package that differs between 2e3cb4a0, 18036c1e and 03ac70f5. Main adds two test packages (fast-check, pure-rand).
- **Installed under 18036c1e:** each package's own version, and the integrity in npm's installed lock, match the lockfile. I did not hash the installed files against the integrity values.

## 3. The holder, in the installed code

| link | standing |
|---|---|
| `WebGLDevice`'s constructor ends with `canvasContext._startObservers()`, which calls `CanvasObserver.start` | read |
| `start` sets a zero timer to `_refreshDevicePixelRatio`, which adds the `change` listener to a `matchMedia` query | read; **shown by the run** (4 noted for 4 opens) |
| Only `CanvasObserver.stop` takes it away for good. `_refreshDevicePixelRatio` also removes it, but adds a new one at once | read |
| `stop` is called only by `CanvasSurface._stopObservers`, and that only by `CanvasSurface.destroy` | read |
| The one library caller of that `destroy` is `WebGLDevice`'s constructor, for the spare context when a device is reused | read |
| `Deck.finalize` and our code reach none of these. `finalize` only drops its own pointer `_canvasContext` | read |
| A query with a living listener is kept by the page | **shown by the run** (4 living after a forced collection) |
| Listener to canvas observer, to canvas context, to device and canvas element (closures and fields) | read; context and element **shown by the run** (4 to 1 each when 3 listeners went) |
| Canvas element to `AnimationLoop`, by its `mousemove` and `mouseleave` listeners, which `AnimationLoop.destroy` leaves | read; not shown |
| `AnimationLoop` to Deck, by the bound `onRender` | read; not shown |
| Deck to the last layers: `finalize` never clears `props` | read; not shown by name |
| Deck to the rows: `onHover` reaches `activeBatches`, which reaches `tileResidentRef` | read; not shown by name |

- **The last four links:** no print counts Decks, layers or rows. The renderer fell by close to three mean steps for three listeners, so what hung there was about the whole step.
- **More than the report says:** the three contexts went although no observer was disconnected. So the resize and intersection observers do not keep a canvas by themselves.

**The one sentence:** The run shows the fault at 18036c1e, and by points 1 and 2 it stands for a person who opens a second file in the same window at 2e3cb4a0, by reading and with no run there.

No step of that needs a run. A run alone would give the size of the growth at 2e3cb4a0, and the same prints with another file, the file dialog or the installer's build.

## 4. The tester's claims against the logs

Checked with my own script over both sampler logs, using the tester's value function:

- **The two fall lines hold:** renderer 1950.6 to 585.1, GPU 1187.2 to 391.5, mean steps 464.0 and 275.7.
- **The counts hold:** contexts and canvases 4 at 4-after-collection. 4 listeners living, 3 taken away. Then 1 and 1.
- **The first life's table:** I took points 1 and 8 and the row after the collection again from the samples for the renderer and the GPU, and they agree. The first row (point 0) and the rest agree with the table script's output.
- **No value was taken inside a counting:** each rest ends before `queryObjects` begins. The last sample used lies before the rest's end.
- **The 59 lines between the rest and the removal:** renderer 1972.3 to 5003.1, GPU 1187.2 throughout. As reported.
- **The wrap** hands every call on. It keeps weak references and open numbers, and puts one wrapper on each query. It releases nothing.
- **The taking away** calls `removeEventListener` for opens 1 to 3, and nothing else that acts.
- **Could the counting have freed it?** Its object group is released in a `finally`. Contexts and canvases were still 4 when it counted them, and the GPU did not move for the two minutes before the removal. It fell in the first samples after the removal and the forced collection. I find no other action there that could have freed it. No life repeats the last collection without the removal; the flat GPU line is what stands in for that control.

**Stronger than the evidence (2, neither touches the fall):**
1. That the counting's own collection freed nothing before the removal. This holds for the GPU, the contexts and the canvases. For the renderer it cannot be told, because the counting itself had raised it.
2. That the wrap did not change the growth. One life each shows no difference above 13 MB. That is a difference not seen, not one excluded.

**Weaker than the evidence (1):** the report leaves open whether the observers hold anything by themselves. See the note in point 3.

## 5. What a repair could call: facts only

**The three calls that take it away, one inside the other:**

| | `CanvasSurface.destroy` | `CanvasSurface._stopObservers` | `CanvasObserver.stop` |
|---|---|---|---|
| in the types | public | public, underscore name | public, but on the protected field `_canvasObserver` |
| reached without a private field | yes | yes | no |
| also does | marks the context destroyed, sets its `device` to null, calls the next | calls the next only | clears its timers, disconnects both observers |
| loses the WebGL context | no | no | no |
| removes the canvas element | no | no | no |
| called twice | guarded, no throw | no throw | guarded, no throw |

- **How our code gets there with public names:** the Deck prop `onDeviceInitialized` hands over the device (so do `onBeforeRender` and `onAfterRender`), then `device.getDefaultCanvasContext()`. The second argument of Deck's `onResize` is the canvas context itself. `Deck.device` is protected. `finalize` does not clear it.
- **A map that lives on:** all three stop size and pixel-ratio tracking, which a living map needs.
- **A frame due:**
  - After `destroy` on a living Deck, a frame uses the framebuffer the context has cached. If none was made yet, it builds one from a null device and throws (read).
  - After `Deck.finalize` no frame comes: the animation loop is stopped and its frame cancelled.
- **Before or after `finalize`:** neither order throws, by reading. `finalize` uses the Deck's own device, not the context's. Inside one synchronous cleanup no frame can fall between them.
- **A Deck finalized before its device exists:** device creation is asynchronous. The device is still made and its watchers start, but `_setDevice` returns before `onDeviceInitialized`, so that prop is never called for it.
- **Development mode:** `StrictMode` mounts twice on one canvas, and Deck asks luma to reuse devices, so both Decks share one device and one canvas context. A `destroy` for the first that lands late stops the watching of the second. `_startObservers` does nothing on a destroyed context.
- **Calls that do not take it away:**
  - `WebGLDevice.destroy`: for a device Deck made, it destroys the command encoder only.
  - `WebGLDevice.loseDevice`: public; it loses the context and leaves the listener.
  - `Deck.setProps` with another device.
- **At 2e3cb4a0's versions:** the same calls, by the integrity values of point 2.

## 6. The same holder elsewhere: none

The same at the branch and on main, by a search of tracked code outside `spikes`:

- **The shell:** `WorkingCanvas` holds the only `new Deck`. No code of ours makes a luma.gl device or calls `matchMedia`.
- **The published bundle's viewer, `renderer/bundle-viewer/src/main.ts`:** a plain 2D canvas. Neither library is in its lockfile.
- **A preview:** none found. The shell mounts one canvas element and no frame of the viewer.
- **The probe, `frontends/canvas-probe/src/main.ts`:** a plain 2D canvas; not part of the app.
- **The transport bake-off, `protocol/transport-bakeoff/web/src/render.ts`:** its own WebGL2 context without luma.gl; not part of the app.

## Departures

- ADV-2026-12-26-17 is not among main's files at 3ef710cd. I had only the brief's account of it.
- My folder holds two scripts (`r-01-locks.mjs`, `r-02-sampler.mjs`) and eight small extracts of the lockfiles.
- Beyond the named files I read parts of `App.tsx`, the diffs of the session, tile set and layout files, a search in the kernel for the handle's minting, and the libraries' type files.
- One command of mine printed a usage error of `sed` for an empty line number. Three long prints were cut and run again; no saved copy was opened.
- That an attached debugger or `queryObjects` forces a collection of its own is my knowledge, not read here. No finding rests on it alone.

REPORT PATH: state/consults/2026-12-26-the-memory-from-open-to-open-the-cleanup-of-the-canvas-at-four-heads-reviewer-report.md

No call was refused.

---

*Filed as the reviewer handed it back, unchanged (11363 bytes, sha256 b03b64ba56e24ed959b9f55628672786e9555dec0853931538524a90899d05e2). It is a reading without a verdict word, so it has no row in the gate log. With it both conditions of ADV-2026-12-26-16 item 5 are met, and the run at 2e3cb4a0 is not made.*
