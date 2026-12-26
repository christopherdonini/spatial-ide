THE CANVAS GIVES ITS MEMORY BACK, BUILD: PUBLISHED 6906e8d86bfb87943cae9da29b32c915c98d6af3; base 875eae483; commits 2; files 2; lines added plus removed canvas file 12, of them code 5, tests 186; facts holding 9 of 9; tests red on the base as named yes; mutations red as named 5 of 5; vitest exit 0, tsc 0, verify 0; cites 0, quotes 0, test-claims 0, verify-mutation 0

**Commits**
- 27b8c17558efc60c0f04aa1847a977e46e8658cc `fix: shell: the canvas gives its memory back when a file is opened again`
- 6906e8d86bfb87943cae9da29b32c915c98d6af3 `docs: shell: the recorded mutations of the tests on the canvas's end`

**Published state.** `ls-remote` shows 6906e8d86 on refs/heads/cut/the-canvas-gives-its-memory-back. `git status --porcelain` is empty. No pull request is open. The base line of record is on main at 34c44d542826a9f7f791a81b61afccf65443cf92, as D:/wt-data/canvasfree-build-1226/in/base-line-is-on-main.txt names it. It was read before commit 1.

**numstat (`875eae483...HEAD`) against §7**

| File | Added plus removed | Expected | Ceiling | Hard stop |
|---|---|---|---|---|
| WorkingCanvas.tsx | 12 (code 5, comment 7) | 14 (6 code) | 24 (8 code) | 30 |
| WorkingCanvas.release.test.tsx | 186 | 140 | 200 | 250 |
| documents | 0 | 0 | 0 | 10 |

No row is past its ceiling. The test file is past its expected figure.

**Step 1.** Floor check, then `npm ci` in renderer/bundle-viewer, then in frontends/shell, then `npm run build`: rc=0, status empty after (w/w-02-start.log).

**Step 2, facts, read at 875eae483.** Lockfile and installed: @deck.gl/core 9.3.9, @luma.gl/core and @luma.gl/webgl 9.3.6, react and react-dom 18.3.1, vitest 5.0.1.
1. Holds. `App.tsx`, `<WorkingCanvas key={admitted.dataset}>`; `kernel/src/skp.rs`, `open_attempt` calls `DatasetHandle::mint()`.
2. Holds. `WorkingCanvas.tsx`, the mount effect makes `new Deck`; its cleanup calls `finalize` and nulls `deckRef`; no device or context was named.
3. Holds. `bootstrap.tsx`, `mount` renders inside `React.StrictMode`.
4. Holds. `webgl-device.js`, the constructor ends with `canvasContext._startObservers()`; `canvas-observer.js`, `start` and `_refreshDevicePixelRatio`.
5. Holds. `CanvasObserver.stop`, `CanvasSurface._stopObservers`, `destroy`. In the unbundled dist modules of @luma.gl and @deck.gl, the one `destroy` call on a context is in the `WebGLDevice` constructor. Bundles and `.cjs` files were not searched.
6. Holds. `deck.js`, `finalize`; `animation-loop.js`, `stop` cancels the frame.
7. Holds, by reading. `canvas-surface.js`, `destroy`, `_startObservers`, `_handleResize`, `_handleIntersection`, `_observeDevicePixelRatio`; `deck.js`, `_restoreDeviceResizeHandler` and `setProps`; `webgl-canvas-context.js`, `_getCurrentFramebuffer`.
8. Holds. `device.d.ts`, `getDefaultCanvasContext`; `deck.d.ts`, `protected device`; `deck.js`, `_setDevice` returns early after `finalize`.
9. Holds. `deck.js`, `_createDevice` sets `_reuseDevices`; `webgl-device.js`, the reuse path of the constructor, and `createCanvasContext` throws.

**Step 3, red on the base's product code** (w/w-04-base-red.log, rc=1, 3 failed, 1 passed; no failure is a set-up line)
- R1: `AssertionError: listeners standing after the unmount: expected 1 to be +0 // Object.is equality`
- R2: the same message, from its second half.
- R3: `AssertionError: listeners standing after the replacement: expected 2 to be 1 // Object.is equality`
- R4: green.

**Step 4, the change (byte-copied from the diff's added lines).** Before `const deck = new Deck({`:
```
    // The canvas's end (read on @deck.gl/core 9.3.9, @luma.gl/core and @luma.gl/webgl 9.3.6). `finalize` leaves the library's context watching its
    // canvas: the page's listener on the pixel ratio then holds the context, its device and the canvas. `destroy` on the context ends that. It
    // comes after `finalize`, since a Deck that still draws can throw on a destroyed context, and only once the canvas has left the page: a Deck
    // made again on the same element (strict mode, a replaced module) is given the same context. This stays a `useEffect`, whose cleanup runs after
    // React has removed the element; a `useLayoutEffect`'s would run before. Left: a canvas that goes before its Deck was given a device stays
    // held if the device is made later. After any change of a `@deck.gl/*` or `@luma.gl/*` version, repeat the run of section 5 of the form
    // THE-CANVAS-GIVES-ITS-MEMORY-BACK.
    let canvasContext: { destroy(): void } | null = null;
```
After `canvas,`:
```
      onDeviceInitialized: (device) => {
        canvasContext = device.getDefaultCanvasContext();
      },
```
After `deck.finalize();`:
```
      if (!canvas.isConnected) canvasContext?.destroy();
```
The mount effect is still a `useEffect`.

**The rig**
- From the installed library: `CanvasContext`, so `destroy`, `_startObservers`, `_stopObservers`, `CanvasObserver` and `isBrowser` are its own code.
- The subclass fills in `device`, `handle`, `toStringTag`, `_configureDevice` and `_getCurrentFramebuffer`.
- Stand-ins: `Deck` (starts the watchers before handing the device over; same canvas, same device), a small device (`props.onDevicePixelRatioChange`, `getDefaultCanvasContext`), `matchMedia`, `ResizeObserver`, `IntersectionObserver`.
- `process.browser` is set to true for the file and restored.

**Step 5, mutations**, each at 27b8c1755, vitest on the new file alone, one hold (w/w-21 to w-25). After each: porcelain empty, `diff --exit-code HEAD` rc=0.

| | Changed line | Red (assertion messages, `// Object.is equality` left off) |
|---|---|---|
| MA | removed `      if (!canvas.isConnected) canvasContext?.destroy();` | R1 "listeners standing after the unmount: expected 1 to be +0"; R2 the same; R3 "listeners standing after the replacement: expected 2 to be 1" |
| MB | that line became `      canvasContext?.destroy();` | R2 "listeners standing after the second effect: expected +0 to be 1" |
| MC | `      deck.finalize();` moved below the destroy line | R1 "listeners standing when finalize was called: expected +0 to be 1" |
| MD | added `        canvasContext.destroy();` in `onDeviceInitialized` | R3 "the change reaches the second device: expected "vi.fn()" to be called 1 times, but got 0 times"; R2 "listeners standing after the second effect: expected +0 to be 1"; R1, set-up line, "set-up: the library's listener stands before the unmount: expected +0 to be 1" |
| ME | `canvasContext?.destroy();` became `canvasContext!.destroy();` | R4 "the unmount of a canvas that had no device: expected [Function takeAway] to not throw an error but 'TypeError: Cannot read properties of …' was thrown" |

Each result is as §4.3 names it. The OBSERVED lines are in commit 2.

**Step 6 and the earlier runs** (times are `date -u`, 2026-12-26)

| Log in w/ | Tree | Command | rc | Result | Begin and end |
|---|---|---|---|---|---|
| w-07 | change, not yet committed | vitest, new file | 0 | 4 passed | not recorded |
| w-08 | same | `npx vitest run` | 0 | 157 files, 1937 tests | 11:41:39 to 11:43:15 |
| w-11, w-12, w-13 | same | vitest, tsc, verify | 0, 0, 0 | 157 files, 1937 tests | 11:43:40 to 11:45:26; tsc to 11:45:40; verify to 11:49:04 |
| w-30 | head 6906e8d86 | `npx vitest run` | 0 | 157 files, 1937 tests | 12:39:39 to 12:41:14 |
| w-31 | head | `npx tsc --noEmit` | 0 | no output | 12:41:14 to 12:41:25 |
| w-32 | head | `npm run verify` | 0 | suite 157 files, 1937 tests; 76/0, 30/0, 7/0, 23/0 | 12:41:25 to 12:45:04 (the whole verify) |

**Step 7, at the head** (w/w-39 to w-42, each rc=0)
- verify-cites: PASS, 6994 files; 329 loose references advised.
- verify-test-claims: PASS, 1506 claimed tests across 436 files.
- verify-mutation, base to head: PASS, all 4 new tests have a recorded mutation naming them. It runs no mutation.
- verify-quotes with `--show-cites`, the two files as absolute paths: PASS, `0 checked`, so it confirms no quote. It also notes stale baseline entries.

**Step 8.** `git diff --check` rc=0. No third file and no removed line. The added canvas code lines hold no quote character, so no string of the app is new or gone.

| §8 item | Seen | What shows it |
|---|---|---|
| 1. package, lockfile or library file changed | no | the two files in the diff |
| 2. protected or private member, or a cast reaching one | no | product uses `onDeviceInitialized`, `getDefaultCanvasContext`, `destroy`; the test's casts are on its own stand-in device and on `process`; it calls `_startObservers` |
| 3. `destroy` on a canvas still in the page | no | `!canvas.isConnected`; R2, MB |
| 4. `destroy` before `finalize` | no | line order; R1, MC |
| 5. living map stops following size or ratio | no in the rig, for the ratio | R3; size and the real app are the tester's A3 and A4 |
| 6. listener count from anything but the library's watchers | no | only `CanvasObserver` calls the fake `matchMedia` |
| 7. existing test edited | no | diff |
| 8. second product file or string | no | diff |
| 9. memory figure or speed claim | no | diff |
| 10. base run without the fault passed over | not judged | the tester's run; the base tests did show it |
| 11. case 3 left out of the comment | no | the sentence beginning "Left:" |
| 12. cleanup error caught and dropped | no | no `catch` added |

**Hold lines.** Each of m-01 to m-06 has one `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF` line and one `MACHINE_RELEASED project=SpatialIDE` line. `MACHINE_WAITING` lines (turn of SpatialIDE held by another pid): m-02 13, m-05 16, m-06 25, the others none.

**Floor checks.** C: and D: above the floor at every one: standalone at the start, inside every hold (at both ends in m-01, m-03, m-04, m-06), and standalone after publishing.

**Departures, and points that could be read another way**
- My first hand-back was NOT COMMITTED. Before it I listed the `in` folder several times, not once.
- I staged the two files before commit 1 so that the checkers would see the new one.
- Step 7 ran twice at the head. The first cites call was moved to the background by the tool; its notice reads exit code 1 from the trailing `grep -c` that found nothing. The other three printed rc=0. I then reran all four with each exit code written to its log. In a progress note I called this a session interruption; that was wrong.
- R1 hands the device over at once, as R2 does. R2 has a set-up line asserting that two Decks were made. R3 asserts the second device's hearing, then the count, then the first device's silence.
- The comment names case 3 but not a `finalize` that throws; the list in §2.1 does not ask for it. It names the form by its short name.

REPORT PATH: state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as handed back, unchanged. The custodian compared by command the head, the published branch, the empty status, the sizes of both files, and the printed messages and totals of the run on the base, of the five mutations and of the runs at the head, and ran the check of the recorded mutations again: each as the report says.


