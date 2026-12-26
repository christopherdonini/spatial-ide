VERDICT: PASS WITH NOTES — v0.2 twin 7 at 55c3d8134, reviewer: own bounds check OK; product lines the piece's yes; the ground as named yes; mutations 5 of 5 as named; vitest 0 tsc 0; T1 valid T2 valid T3 valid T4 valid; clauses of item 116 untrue 0; other sentences that tell the old fault 0; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/v0-2-the-canvas-gives-its-memory-back @ 55c3d81340d2f6d641b9363bcaee5d5067cd8181, range 87a21f463...HEAD. My scripts and logs are in D:/wt-data/twin7-bgate-1226/r. No blocking finding under Correctness, Evidence or Architecture.

## 1. The form's bounds
`node r-01-bounds.mjs`, exit 0, run once (3909 bytes, sha256 4b06921c9706dbeee4da468961800260c07e6cf09edc18ce0254fbca7e9c5f48). Last line: BOUNDS OK. Each line below was printed from its comparison:
- HEAD and merge base are as named. Two commits, no merge.
- Files are the two of §7: canvas 12 (at most 14), test 186 (at most 195), in all 198 (at most 217, stop 230). One M, one A.
- Lockfile, package, workflow, Rust, Cargo or capabilities files: 0.
- Product code lines: 5 (at most 5). Product lines removed: 0.
- Strings or markup in the added product code: 0.
- `ignore`, `skip`, `todo`, `fails`, `only` added: 0.
- `git diff --check`: exit 0. Tree clean.

## 2. Against pull request 500
`node r-02-as-main.mjs`, exit 0 (3333 bytes, sha256 eaa67e50eb15d4c039e1209bd451b711a6ba8e4abdb4d618ecd0cc786cce8966). Last line: AS MAIN OK.
- **Canvas file:** 12 added lines on each side, equal and in order. The hunks with three lines of context are also the same (26 and 26). All 12 still stand on main at 39177ce0.
- **Test file:** 5 lines differ from main's. One is the header line, which also names the twin's form. Four are the "OBSERVED at" lines, whose only difference is 385cc81d3 in place of 27b8c1755. Those are the two places of §4.
- My own runs gave the same messages as those four lines, so they are observations of this branch and not copies.

## 3. The nine facts at BASE, and the order at a replacement
Installed versions equal the lockfile: deck.gl core 9.3.9; luma.gl core and webgl 9.3.6; react and react-dom 18.3.1; vitest 5.0.1; jsdom 25.0.1. There is one installed copy of each deck.gl and luma.gl package named here.

| # | Holds | Symbol |
|---|---|---|
| 1 | yes | `key={admitted.dataset}` on `WorkingCanvas` in App.tsx; `DatasetHandle::mint()` in `open_under`, kernel/src/skp.rs. Open project also goes through `open_under` (kernel/src/project/mod.rs) |
| 2 | yes | the mount effect, empty dependencies; cleanup is `deck.finalize()`, then `deckRef.current = null`; one `new Deck`, one `<canvas>` in product code |
| 3 | yes | `React.StrictMode` in `mount`, bootstrap.tsx |
| 4 | yes | the `WebGLDevice` constructor ends with `canvasContext._startObservers()`; `CanvasObserver.start` and its zero-delay timer; `_refreshDevicePixelRatio` sets its listener anew |
| 5 | yes | `CanvasObserver.stop`, `CanvasSurface._stopObservers`, `CanvasSurface.destroy`; my search finds one library call of `destroy` on a context, in the reuse path of the `WebGLDevice` constructor |
| 6 | yes | `Deck.finalize` ends with `_canvasContext = null` and destroys no context |
| 7 | yes | `CanvasSurface.destroy`, guarded by `destroyed`; `_handleResize`, `_handleIntersection`, `_observeDevicePixelRatio` and `_startObservers` return after it |
| 8 | yes | `Deck._setDevice` returns when `animationLoop` is null, before `onDeviceInitialized` |
| 9 | yes | `_reuseDevices: true` in `Deck._createDevice`; the reuse return in the constructor; `createCanvasContext` throws |

**The order, walked in the code**
- **React's order.** `commitMutationEffects` removes the old element. Then `root.current` changes. Then `flushPassiveEffectsImpl` runs every passive unmount before any passive mount. So at a replacement the old canvas is out of the page, and the new `Deck` does not exist yet, when the cleanup runs.
- **Device given before the cleanup:** the closure holds the context. `finalize`, then `destroy`: the observers stop and the listener goes.
- **Device given during it:** cannot happen. The cleanup is synchronous, and the device arrives in a promise continuation of `AnimationLoop.start`.
- **Device given after it:** `_setDevice` returns early, so nothing is handed over. But the constructor has started the watchers, so that canvas stays held. This is case 3, which the comment and the form name.
- **First mount:** the variable is null until the device comes. In strict mode the first cleanup sees a connected canvas and destroys nothing. The second `Deck` is given the same context.
- **Same file again:** a new handle, a new key, so a replacement like any other.
- **An error in the cleanup:** if `finalize` throws, the two lines after it are not reached and that canvas stays held. React's `createRootErrorUpdate` then renders null, and the shell has no error boundary, so the window empties. That is so before and after the twin. `destroy` itself has no path that throws, by reading.

## 4. My runs
`node r-05-runs.mjs` in one hold (4214 bytes, sha256 cc3ff8e84c1eac6238fb8524320c584348a00eb9860dd43665bc3832c85f321c). Exit 0; last line RUNS OK; log r-06-runs.log. The whole new test file ran each time. The status was empty after each restore, and the canvas file ended equal to the head's.

| Run | Changed lines | Red, message, kind of line |
|---|---|---|
| ground | canvas file at BASE's bytes | R1 and R2 "listeners standing after the unmount: expected 1 to be +0"; R3 "after the replacement: expected 2 to be 1". All claim lines. R4 green |
| head | none | none, 4 passed |
| MA | the destroy line removed | R1, R2, R3, with the ground's messages; claim lines |
| MB | becomes `canvasContext?.destroy();` | R2 "after the second effect: expected +0 to be 1"; claim |
| MC | the destroy line above `deck.finalize();` | R1 "when finalize was called: expected +0 to be 1"; claim |
| MD | `canvasContext.destroy();` added after `getDefaultCanvasContext()` | R1 at its set-up line, as named; R2 "after the second effect"; R3 "the change reaches the second device", 0 calls. The last two are claim lines |
| ME | `canvasContext!.destroy()` | R4 "the unmount of a canvas that had no device", a TypeError thrown; claim |

## 5. The suite and the type check at HEAD
`bash r-07-suite.sh` in one hold (471 bytes, sha256 a776cb61488dab6e1b18202647346bc75bff927eee1c634a6133f23f577be1ef), exit 0.
- `npx vitest run`: exit 0, 130 files, 1650 tests passed. Begin 2026-12-26T21:17:54Z, end 21:19:00Z. No notices test ran past its limit.
- `npx tsc --noEmit`: exit 0, no output.
- **From the worker's logs,** each rc=0: `npm run verify` (1650 passed inside it), `verify-cites`, `verify-quotes`, `verify-test-claims`, `verify-mutation`. The last one checks that mutations are recorded and is no observation of one; the observations are those of check 4.

## 6. The runs in the app
I read the logs themselves.

| Run | Contexts / canvases / listeners | Canvas follows the size | By §5 |
|---|---|---|---|
| T1, base, measure | 4 / 4 / 4 | 668x712 to 828x792 | valid, as predicted |
| T2, head, measure | 1 / 1 / 1, the living listener from open 4 | the same | valid, as predicted |
| T3, head, development | 1 / 1 / 1, the living listener from open 4 | the same | valid, as predicted |
| T4, head | regression 17 PASS, 1 INFO, no FAIL; reopen 10 PASS | not applicable | valid, pass |

- **Opens and counts:** each of T1 to T3 had 4 of 4 opens admitted, resident features above 0 at each open, all counts and both size readings printed, and rc=0.
- **The window** stayed: `window lost=false` in all three. The page's time origin did not change within a life, so there was no reload. Each driver launched its own app.
- **Size:** canvas equals client size times ratio, difference 0, at each reading. The ratio was 1 throughout.
- **T1's checkout** was at ce3a44000. Its tree and BASE's are the same object (d144760544fd4bd4e2b63964dd60c0651e2a273d), so T1 is a run of the base.
- **Driver:** I recomputed both hashes. Source 15881310511acc2c7165872cb3f2d1516df03739fa4a521d76a5642c4006d42a, as the form names it. Copy 047142bb088644d950259f988ef771b8301f6fda7af0f9ad5f297fac48009e6b. The whole difference is the header comment, two path lines (the folder and the name of the process-list helper), and the two listeners that print addresses. All are allowed by §5.
- **Owed:** no run.

## 7. The clause table for item 116, as §2.4 proposes it, at HEAD

| Clause | Verdict | Shown by |
|---|---|---|
| Title: a map replaced before its graphics have started can stay in memory | true | the cleanup runs with `canvasContext` null; the later `WebGLDevice` constructor starts the watchers; `Deck._setDevice` hands nothing over |
| Title: until the window is reloaded or the app is closed | true | the listener sits on the page's media query, and nothing else in the app or the libraries removes it |
| Read in the code | true | as above |
| Met in no run | true of the runs on file | T2 and T3 noted 4 listeners each and ended with 1, so no map there was replaced before its device came. T4 counts no listeners, but its steps wait for pixels or a settled map before the next open |
| It needs another open to replace the map | true | `workspaceReducer` only rebinds the view, at `resource.admitted`; no action unbinds it |
| Of the same file or of a different one | true | each open mints a handle, and the canvas is keyed on it |
| Before that map has been given its graphics device | true | once `onDeviceInitialized` has run, the cleanup ends the context |
| Comment: wording, order and source | true | ADV-2026-12-26-47 item 1; §2.4. "ruled in ____" is open |
| Comment: "Read and not run", with the versions | true of the app | test R4 runs the cleanup with a stand-in `Deck` that gives no device; see the optional words below |
| Comment: hands over no context, so the cleanup ends nothing | true | `Deck._setDevice`; `canvasContext?.destroy()` |
| Comment: once the device is made, the listener holds context, device and canvas | true | `_handleDevicePixelRatioChange` to `CanvasObserver.props` to `CanvasSurface`, which has `device` and `canvas` |
| Comment: that Deck drew nothing there | true | `AnimationLoop.start` returns before `onInitialize` and before the first frame, since `_running` is false |
| Comment: the listener belongs to the page and goes with it | true | a media query of the page's own window |
| Comment: the app's own process after a reload is item 100's subject | true | item 100, the sentence that begins "In one test run on a development build" |
| Comment: each open mints a new handle, so the same file replaces the map too | true | fact 1 |
| Comment: a map whose taking down ends in an error also stays held | true | `destroy` comes after `finalize` |
| Comment: nothing that causes it is known, and the whole app then goes from the window | true, by reading | `createRootErrorUpdate` renders null; no `componentDidCatch` or `getDerivedStateFromError` in the shell |

Untrue: 0. Cannot be said: 0. **Optional, for precision only.** OLD: `Read and not run, with @deck.gl/core 9.3.9` NEW: `Read, and not run in the app, with @deck.gl/core 9.3.9`

**Does another sentence still tell the old fault? No.** `node r-04-search.mjs 0,1,2,3,4,5` and `6,7,8` (1169 bytes, sha256 6ccf0d036cd24f6341a08bd43aef2e355636fda681124c29c9992f45eae4e9ed) searched KNOWN-LIMITATIONS.md, QUICKSTART.md, README.md and MANUAL-WALKTHROUGH.md. The terms were: memory, web view, 116, same window, open again, each open, reload, graphics/WebGL/GPU/canvas, and leak/grow/keeps/held.
- "memory": KNOWN-LIMITATIONS items 4, 100 and 116 only; QUICKSTART 0; README 0; the walkthrough 8, all on other subjects.
- "116": the item itself and its column-0 line; item 54's hit is a line number in a cite. No other page points to it.
- Item 100's sentence speaks of the app's own process after reloads, and stays true.

## 8. Block on sight
**The piece's twelve**
1. Clear: no package, lock or library file.
2. Clear: `onDeviceInitialized`, `getDefaultCanvasContext` and `destroy` are public. The test uses the abstract members and `_startObservers` only.
3. Clear: `!canvas.isConnected`, held by R2 and MB.
4. Clear: held by R1 and MC.
5. Clear, in Amendment 2's sense: size in T2 and T3, ratio in R3.
6. Clear: only the installed `CanvasObserver` calls `matchMedia`.
7. Clear.
8. Clear.
9. Clear.
10. Clear: T1 showed 4, 4, 4.
11. Clear: the sentence that begins "Left:" is there.
12. Clear: no `try` or `catch` added.

**The twin's seven**
1. Clear.
2. Clear.
3. Clear at this head: KNOWN-LIMITATIONS.md is not in the range yet. The narrow read of the words takes it.
4. Clear.
5. Clear.
6. Clear: the body names both cases that stay.
7. Clear.

**The pull request's body against §9 item 8:** all seven bullets are there. One of them misreports the old item (D-1). Its lines on the head's counts, the posture and the gates' verdicts are open, as it says itself.

## 9. The human's three rules of 2026-12-17
- Opening a tool never moves the map: kept. No added line writes the camera.
- Scrolling never changes a control that is not open: kept. No control or wheel handling is touched.
- An operation says beside its button which records it uses: kept. No operation is touched.

## 10. Posture
Posture (a): changes nothing. No line touches what docs/09 governs.
Posture (b): changes nothing. No data-plane, ticket or admission code is in the range.
Posture (c): changes nothing. No new call from the page, no command, no `capabilities/` file.

## Findings
**D-1, Documentation, does not block; to fix before the merge.** The pull request's body misreports what item 116 said. The item's shown text says that closing the app and starting it again frees the memory. It never says that a reload does.
- OLD: `before, it said that each opening of a file in one window keeps memory until the app is closed or the window reloaded.`
- NEW: `before, it said that each time a file is opened in a window that already shows one, the app holds more memory than before, and that closing the app and starting it again frees it.`

**D-2, Documentation, does not block.** The body's line on the head can now be filled.
- OLD: ``- **At `55c3d8134`:** the same run on two builds, and two of the app's own test suites, run now; this line gets their counts.``
- NEW: ``- **At `55c3d8134`:** the same run, once on a build with the release settings and once on a development build: after four opens the page held one canvas, one graphics context and one listener, and the canvas followed the window's size. Two of the app's own test suites, `e2e:regression` and `e2e:reopen`, passed.``

**D-3, Documentation, does not block.** The form's in-all row of §7 no longer fits its amendments. 198 lines now, plus 11 for KNOWN-LIMITATIONS.md and 9 for README.md as expected, makes 218. The row's ceiling is 217, and Amendments 2 and 3 moved only the files' figures. The stop at 230 is not reached, even at both files' ceilings (222). If the words come out above 217 in all, the closing amendment records it as class 8 and the table stays as it is.

**E-1, Evidence, does not block.** T3's one page error is a 404 before the first open, and its address was not captured. §5 asks for the address; it also says that such an error is no stop. The driver attaches its listener after the page has begun to load. The changed lines make no request, so by reading they cannot cause it. Main's runs saw the same.

## To the advisor, in one place
1. The clause table of check 7: nothing untrue, one optional change of words in the source comment.
2. D-1 and D-2: two exact pairs for the pull request's body.
3. D-3: the in-all ceiling of 217 will probably be passed by one line when the words go in.
4. E-1: the missing address of the 404 in T3.
5. Still to come, by the form: the merge of `release/v0.2` into the branch (Amendment 1), then the one commit of words, both under one narrow read.

## Files read
- **In D:/wt/read-main-39177ce0:** the twin's form, whole; the piece's form, §0 to §2, §4, §8 and Amendments 2 to 4; the directives ADV-2026-12-26-41, -44, -47, -51, -53, -54 and -56.
- **In D:/wt/twin7-build-1226 and D:/wt/read-v02-87a21f46:** the canvas file's mount effect, the new test, App.tsx, bootstrap.tsx, workspaceState.ts, AdmissionPanel.tsx (search), index.html (search), skp.rs and project/mod.rs (parts), KNOWN-LIMITATIONS.md items 100 and 116. The other documents by search.
- **Installed libraries:** deck.js, canvas-observer.js, canvas-surface.js, canvas-context.js, webgl-device.js (constructor and `destroy`), webgl-canvas-context.js, webgl-adapter.js, animation-loop.js, luma.js, is-browser.js, react-dom's development build (parts).
- **Leads:** all but numstat.txt, log.txt and diff.txt were read as claims; piece-500.diff was not needed, since I took that difference from git. Also the worker's and the tester's logs named above.

## Machine, floors, final status
- Two shared holds (m-01, m-02), each granted, floors above inside, and released. No exit code 95 to 99.
- Floor script at the start and at the end: `/c above floor`, `/d above floor`, exit 0.
- Final: D:/wt/twin7-build-1226 at 55c3d81340d2f6d641b9363bcaee5d5067cd8181, status empty. Both read-only checkouts are at their commits, status empty. Nothing of mine still runs.
- One departure: some of my read-only commands began with a `cd` into a folder named in the brief, outside a hold line. Nothing was written by them.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-build-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. After it the custodian looked at the checkout: the head is the gated one and the status is empty. For ADV-2026-12-26-27: no records gate ran beside its suite.**
