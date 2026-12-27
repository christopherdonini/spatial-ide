V0.2 TWIN 7 BUILD: PUBLISHED 55c3d81340d2f6d641b9363bcaee5d5067cd8181; base 87a21f46; commits 2; files 2; lines added plus removed 198, product 12 of them code 5, tests 186; the nine facts as read yes; red on the ground as named yes; vitest exit 0, tsc exit 0, verify exit 0; mutations run 5 of 5, red as named 5 of 5; canvas lines as main's yes; the test as main's but for its two places yes; cites 0 (exit), quotes 0 (exit), test-claims 0 (exit), verify-mutation 0 (exit)

Model: Claude Sonnet 5.6, as my own system text gives it. No override, no handoff. Logs are in D:/wt-data/twin7-build-1226/w.

**Commits** (remote head checked by ls-remote, status empty)
- 385cc81d3b2279d2b05121b0a1467ec59e055a2a `fix: shell: the canvas gives its memory back when a file is opened again, on release/v0.2 (twin-v0-2-the-canvas-gives-its-memory-back)`
- 55c3d81340d2f6d641b9363bcaee5d5067cd8181 `docs: shell: the recorded mutations of the test on a canvas that gives its memory back, on release/v0.2`

**The nine facts, all hold**
1. `key={admitted.dataset}` on `WorkingCanvas` in App.tsx; `DatasetHandle::mint()` in `open_under`, kernel/src/skp.rs.
2. The mount effect in WorkingCanvas.tsx: empty dependencies, one `new Deck`, cleanup `deck.finalize()` then `deckRef.current = null`; no device or context named.
3. `React.StrictMode` in `mount`, bootstrap.tsx.
4. The `WebGLDevice` constructor ends with `_startObservers()`; `CanvasObserver.start` sets a zero-delay timer that calls `_refreshDevicePixelRatio`.
5. `CanvasObserver.stop`, `CanvasSurface._stopObservers` and `destroy`; the one library call of `canvasContext.destroy()` found is in the `WebGLDevice` constructor.
6. `Deck.finalize` sets `_canvasContext` to null and destroys no context.
7. `CanvasSurface.destroy` is guarded by `destroyed`; `_handleResize`, `_handleIntersection` and `_observeDevicePixelRatio` return after it.
8. `Deck._setDevice` returns before `onDeviceInitialized` when `animationLoop` is gone.
9. `_reuseDevices: true` in `Deck._createDevice`; the reuse path of the constructor; `createCanvasContext` throws.

Installed versions equal the lockfile: deck.gl core 9.3.9, luma core and webgl 9.3.6, react and react-dom 18.3.1, vitest 5.0.1, jsdom 25.0.1. One `new Deck` and one `<canvas>` in product code.

**Preparation** (w-04): `npm ci` twice and `npm run build`, rc=0; status empty afterwards.

**Numstat against §7** (added plus removed)

| File | Now | Expected / at most |
|---|---|---|
| WorkingCanvas.tsx | 12, 5 of code | 12 / 14 |
| WorkingCanvas.release.test.tsx | 186 | 186 / 195 |
| KNOWN-LIMITATIONS.md | 0 (words not yet ruled) | 6 / 8 |
| In all | 198, 2 files | 204 / 217, stop at 230 |

**Red on the ground** (w-07; canvas at base): 3 failed, 1 passed. All three fail at claim lines; R4 green.
- R1: "listeners standing after the unmount: expected 1 to be +0"
- R2: the same message, its second half
- R3: "listeners standing after the replacement: expected 2 to be 1"

With the change (w-11): 4 passed.

**Comparisons**
- Canvas (w-10, and w-23 at head): SAME. 12 added lines on the branch and on main, none removed, 5 of code.
- Test (w-06, w-22 at head): differs from main's only in the header line, which also names the twin form, and in the four OBSERVED blocks. Commit 1 carries "not yet observed on this branch". The observed messages from my runs came out the same as main's, so at head those lines differ from main's only by the commit id.

**Mutations** (script w-13, series w-19, logs w-14 to w-18; all at 385cc81d3b2279d2b05121b0a1467ec59e055a2a; status empty after each)

| M | Changed lines | Red tests, message, kind of line |
|---|---|---|
| MA | `if (!canvas.isConnected) canvasContext?.destroy();` removed | R1 "after the unmount: expected 1 to be +0" (claim); R2 the same (claim); R3 "after the replacement: expected 2 to be 1" (claim) |
| MB | that line becomes `canvasContext?.destroy();` | R2 "after the second effect: expected +0 to be 1" (claim) |
| MC | that line moved above `deck.finalize();` | R1 "when finalize was called: expected +0 to be 1" (claim) |
| MD | `canvasContext.destroy();` added after `getDefaultCanvasContext()` | R1 "set-up: the library's listener stands before the unmount: expected +0 to be 1" (set-up); R2 "after the second effect: expected +0 to be 1" (claim); R3 "the change reaches the second device", called 0 times, not 1 (claim) |
| ME | `canvasContext?.destroy()` becomes `canvasContext!.destroy()` | R4 "the unmount of a canvas that had no device ... TypeError: Cannot read properties of null (reading 'destroy')" (claim) |

**Runs at head**

| Command | Exit | Log | Summary |
|---|---|---|---|
| `npx vitest run` | 0 | w-24 | 130 files, 1650 tests passed; begin 2026-12-26T19:51:53Z, end 19:53:21Z |
| `npx tsc --noEmit` | 0 | w-25 | no output |
| `npm run verify` | 0 | w-26 | suite inside it 130 files, 1650 passed; residency-trace 76 passed, citation-integrity 30 passed; begin 2026-12-26T19:53:56Z, end 19:57:39Z |
| `verify-cites.mjs` | 0 | w-27 | PASS, 3911 files; 265 loose references advised |
| `verify-quotes.mjs` (two files) | 0 | w-28 | PASS, 0 checked; 1 ruling cite resolved |
| `verify-quotes.mjs --show-cites` | 0 | w-32 | 0 path:line cites in the two files |
| `verify-test-claims.mjs` | 0 | w-29 | PASS, 998 claimed tests |
| `verify-mutation.mjs --base 87a21f46… --head 55c3d813…` | 0 | w-30 | PASS, 4 new tests have a recorded mutation (it runs none) |

No notices test passed its time limit. `git diff --check`: rc=0 (w-31).

**§8, the piece's twelve** (my reading)
1. No package file, lockfile or library file changed: no (not sighted), by name-status.
2. Protected or private member in product code: no; `onDeviceInitialized` and `getDefaultCanvasContext` are public. In the test: `_startObservers` and the two abstract members only.
3. `destroy` on a canvas still in the page: no; `!canvas.isConnected`, held by R2 and MB.
4. `destroy` before `finalize`: no; held by R1 and MC.
5. A living map that stops following: not sighted by test R3; the size in the app is T1 to T3, not run.
6. Listener count from anything but the library's watchers: no; only the stubbed `matchMedia`, which the installed `CanvasObserver` calls.
7. An earlier test edited: no.
8. A second product file or a changed string: no; no quoted string in the added product lines.
9. Memory figures, speed claim or machine figure in the repository: no.
10. A base run without the fault passed over: not sighted in the tests (red on base); T1 is not run.
11. Case 3 left out of the comment: no; the "Left:" sentence is there.
12. A cleanup error caught and dropped: no; no `try` or `catch` added.

**The twin's seven:** 1 no (SAME). 2 no. 3 no (KNOWN-LIMITATIONS not in the diff). 4 no. 5 no. 6 not applicable, no pull request opened. 7 no. No lockfile, workflow, Rust or `capabilities/` file in the diff.

**Clause table for item 116 as §2.4 proposes it** (read at head, by symbol; run for none of it)

| Clause | True? |
|---|---|
| Title: a map replaced before its graphics have started can stay in memory | Yes. Cleanup runs with `canvasContext` null; the device is still made later (`Deck._createDevice` notes creation can happen after `finalize()`); the `WebGLDevice` constructor starts the observers |
| until the window is reloaded or the app is closed | Yes; the listener is on the page's media query |
| read in the code and met in no run | Yes for this build; no test or run here drives the real `Deck` to this case |
| needs another open, same file or different, to replace the map | Yes. `key={admitted.dataset}` and `DatasetHandle::mint`; the map slot is `admitted && (...)`, and I found no reducer action that sets a shown view's `admitted` back to null |
| before that map has been given its graphics device | Yes; after `onDeviceInitialized` the cleanup destroys the context |
| Comment: library versions | Yes, as installed |
| taken down before a device hands over no context, so the cleanup ends nothing | Yes (`Deck._setDevice`, `canvasContext?.destroy()`) |
| once the device is made, the listener holds context, device and canvas | Yes (`CanvasObserver.start`, `_refreshDevicePixelRatio`) |
| That Deck drew nothing there | Yes; `finalize` came first and `layers` was empty |
| The listener belongs to the page and goes with it; the process after reload is item 100's | Yes; item 100 on the branch is about the reload |
| each open mints a new handle, so the same file replaces the map | Yes |
| a map whose taking down ends in an error also stays held | Yes; a throwing `finalize` never reaches the `destroy` line |
| the whole app then goes from the window | Yes by reading; no `componentDidCatch` or `getDerivedStateFromError` in shell source |
| the ADV ids and "ruled in ____" | Not checked; the blank is still open |

**Holds** (m-01 to m-06): each shows MACHINE_HOLD shared, cores 0-15, then MACHINE_RELEASED; m-02 and m-03 first show MACHINE_WAITING lines behind another SpatialIDE turn. No exit 95 to 99.
**Floor checks** (start, after steps 1, 4, 6 and 7, inside the holds, at the end): above floor each time. The check after step 2 was the one inside the preparation hold, before its release.

**Departures and points that could be read another way**
- Facts 4 to 9 were read after the install (the libraries were not there before it), and before the test was added.
- After starting the first background run I made one empty `echo` call with no purpose. It goes against the one way to wait. Nothing read or changed by it.
- My standing rules ask for library file:line cites in a commit at a seam. The brief fixes the commit message, so the commits carry none; the symbols are above.
- The new test drives a stand-in `Deck`; the proof from the real shape is T1 to T3, not yet run.
- No caller grep applies: no new `pub` item or export. The one new callback, `onDeviceInitialized`, is called by the library's `Deck`.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-build-worker-report.md

No call was refused.

---

**Filed by the custodian as the worker gave it, unchanged. The custodian compared: the head here and on the remote, the empty status, the size, the twelve lines of the canvas file with those of pull request 500 (the same), and the test file with main's (five lines differ: the header and the four that name a commit). For ADV-2026-12-26-27: the whole suite ran twice, at 19:51Z and inside `npm run verify` at 19:53Z, each beside the records gate of ledger 1226zj, which ended at 19:58Z; no test of the notices ran past its time limit.**
