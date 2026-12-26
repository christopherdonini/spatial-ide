VERDICT: PASS WITH NOTES — v0.2 twin 7 at 55c3d8134, architect: beyond the approved piece nothing; facts of section 0 true 9 of 9; T1 valid T2 valid T3 valid T4 valid; clauses of item 116 untrue 0; other sentences that tell the old fault 0; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/v0-2-the-canvas-gives-its-memory-back @ 55c3d81340d2f6d641b9363bcaee5d5067cd8181`, the range from 87a21f463e61c46b0f6d321403766a881bedea76. I did not draft the form. By AUTONOMY §22: Correctness PASS, Evidence PASS, Documentation three findings to fix before the merge.

**The pull request must not merge at this head.** Item 116 still tells the old fault here. That is planned (§9 step 6), and the commit of words closes it.

## 1. What the human approved

- **Product lines.** All 12 added lines of `WorkingCanvas.tsx` (5 of code, 7 of comment) are the lines of `piece-500.diff`, in the same three places. I compared them by eye, line by line. The worker's script reports SAME.
- **Test file.** It differs from main's in two ways only: the header line also names this form, and the four OBSERVED comments name 385cc81d3 instead of 27b8c1755.
- **Beyond it: nothing.** Two files, 198 lines, two commits. No other change of main came along.
- **Limit.** The approval file holds only the human's phrase. I took the scope from your brief, the form's Authority line and ADV-2026-12-26-47 item 1, and did not open the approved draft itself.

## 2. The nine facts at BASE

| # | True? | Symbol read |
|---|---|---|
| 1 | true | `App.tsx`: `key={admitted.dataset}` on `WorkingCanvas`; `DatasetHandle::mint` in `open_under`, `kernel/src/skp.rs` |
| 2 | true | mount effect: `useEffect` with `[]`, one `new Deck`; cleanup is `deck.finalize()`, then `deckRef.current = null` |
| 3 | true | `mount` in `bootstrap.tsx`: `React.StrictMode` |
| 4 | true | the `WebGLDevice` constructor ends with `_startObservers()`; `CanvasObserver.start` sets the zero-delay timer; `_refreshDevicePixelRatio` renews the listener |
| 5 | true | `CanvasObserver.stop`, reached by `CanvasSurface._stopObservers`, called only by `CanvasSurface.destroy`. The one library call of `canvasContext.destroy()` found in luma's core, webgl and engine is on the constructor's reuse path |
| 6 | true | `Deck.finalize` sets `_canvasContext` to null and calls no `destroy` on it |
| 7 | true | `CanvasSurface.destroy` is guarded by `destroyed`. `_handleResize`, `_handleIntersection`, `_observeDevicePixelRatio` and `updatePosition` return after it. `WebGLCanvasContext` does not override it |
| 8 | true | `Deck._setDevice` returns when `animationLoop` is null, before `onDeviceInitialized`; `Device.getDefaultCanvasContext` |
| 9 | true | `_reuseDevices: true` in `Deck._createDevice`; the reuse path returns the first device; `createCanvasContext` throws |

The lockfile and the installed copies agree: deck 9.3.9, luma core and webgl 9.3.6. The lockfile gives react-dom 18.3.1.

**Does the repair stand alone here? Yes.**
- It uses only the effect's own `canvas`, one public `Deck` property and one public `Device` method.
- The branch has one `new Deck` and one `<canvas>` in product code.
- `getDefaultCanvasContext` can throw only without a context. `Deck._setDevice` has already called it by then, so the new callback adds no new failure.
- `destroy` runs after `finalize` and, by its code, does not throw. It adds no new way to an empty window.

**The seam to the library.** The real interface was read above. R1 to R4 use a stand-in `Deck`, and the test header says so. The proof from the real shape is T1 to T3.

## 3. The runs against §5

| Run | Word | Why |
|---|---|---|
| T1, base | valid | 4, 4, 4 as predicted; canvas 668x712 to 828x792, 0 px off the rule; four opens admitted, `residentCounts` above 0; window kept; exit 0 |
| T2, head, measure | valid, as predicted | 1, 1, 1; only open 4's listener lives; the same sizes, 0 px off |
| T3, head, development | valid, as predicted | 1, 1, 1; the canvas follows; one 404 before the first open |
| T4, head | valid, pass | `e2e:regression` 17 PASS, 1 INFO; `e2e:reopen` 10 PASS; no FAIL; all nine fixtures there |

- **T1's checkout** had another commit (ce3a44000) with the same tree as BASE, by the tester's two tree hashes.
- **Did T4's suites start their own app?** The report does not say so outright. It follows from "app free after 0 s" on each app run's hold and nothing listening on 5180 or 9223 beforehand.
- **The driver.** Source sha256 15881310511acc2c7165872cb3f2d1516df03739fa4a521d76a5642c4006d42a, as the form names it. Copy 047142bb088644d950259f988ef771b8301f6fda7af0f9ad5f297fac48009e6b, the same before and after, for T1, T2 and T3. I read the whole difference:
  - the run folder's path and the helper's file name (paths);
  - the header comment;
  - the two listeners that print failed requests and answers of 400 or more.
  - These are §5's three changes and no other.
- **The 404.** Before the first open no `WorkingCanvas` is mounted, since the map slot needs `admitted`, and the changed lines make no request. They cannot cause it. By §5 it is no stop, but its address is missing (E-1).
- **What the size readings say.** The ratio was 1 throughout, so they show nothing about the ratio. No claim uses them for that.
- **Owed:** no run. Still open are the merge of `release/v0.2` into the branch, the commit of words and its narrow read.

## 4. THE CLAUSE TABLE for item 116, as §2.4 proposes it, read at HEAD

| Clause | At HEAD | Shown by |
|---|---|---|
| Title: a map that is replaced before its graphics have started can stay in memory | true | at the cleanup `canvasContext` is null, so nothing is destroyed; `luma.createDevice` still finishes and the constructor calls `_startObservers` |
| Title: until the window is reloaded or the app is closed | true | nothing calls `destroy` later; the listener renews itself after each change; it is on the page's own media query |
| This was read in the code | true | as above |
| and met in no run | **cannot be said** | T4's suites open files too, and nobody counted contexts there, so the case could have passed unseen. "seen in no run of the app" is true |
| It needs another open | true | `workspaceReducer`: only `resource.admitted` changes a view's resource; no action removes a view or empties `drawOrder` |
| of the same file or of a different one | true | each open mints a handle; the canvas is keyed on it |
| to replace the map before that map has been given its graphics device | true | once `onDeviceInitialized` has run, the cleanup destroys the context |
| Comment: advisor's wording, ordered in ADV-2026-12-26-47 (item 1) | true | that ruling, item 1 |
| Comment: ruled in ____ | open | the advisor's id goes there |
| Comment: Read and not run, with the three versions | true | lockfile and installed copies |
| Comment: a map taken down before its Deck was given a device hands over no context | true | `Deck._setDevice` returns first |
| Comment: so the cleanup ends nothing | true of the context, loose as written | the cleanup does end the Deck, by `finalize`; "ends no context" is exact |
| Comment: once that device is made, the listener holds its context, its device and its canvas | true | `_handleDevicePixelRatioChange` holds the observer, whose callbacks hold the surface, its `device` and `canvas` |
| Comment: That Deck drew nothing there | true | `AnimationLoop.start` returns when not running, before the first frame is asked for |
| Comment: The listener belongs to the page and goes with it | true | `matchMedia` of the window |
| Comment: the app's own process after a reload is item 100's subject | true | item 100 |
| Comment: Each open mints a new handle, so the same file replaces the map too | true | as above |
| Comment: a map whose taking down ends in an error also stays held | true | a `finalize` that throws never reaches the `destroy` line |
| Comment: it is no item, since nothing that causes it is known | true | ADV-2026-12-26-51 item 2; I found no cause either |
| Comment: by reading, the whole app then goes from the window | true | react-dom: `safelyCallDestroy`, `captureCommitPhaseError`, `createRootErrorUpdate` with `element: null`; no error boundary in the shell |

Corrected words, the item:

```
116. **A map that is replaced before its graphics have started can stay in memory until the window is reloaded or the app is closed.**
    This was read in the code and seen in no run of the app. It needs another open, of the same file or of a different one, to replace the map before that map has been given its graphics device.
```

Corrected words, its source comment (one change: "ends nothing" becomes "ends no context"):

```
<!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ordered in ADV-2026-12-26-47 (item 1) and ruled in ____ on the architect's draft (governance/forms/frontends/V0-2-TWIN-THE-CANVAS-GIVES-ITS-MEMORY-BACK-PREREGISTRATION.md, section 2.4, on main). Read and not run, with @deck.gl/core 9.3.9 and @luma.gl/core and @luma.gl/webgl 9.3.6: a map taken down before its Deck was given a device hands over no context, so the cleanup in frontends/shell/src/canvas/WorkingCanvas.tsx ends no context; once that device is made, the library's listener on the page's pixel ratio holds its context, its device and its canvas. That Deck drew nothing there. The listener belongs to the page and goes with it. The app's own process after a reload is item 100's subject. Each open mints a new handle and the canvas is keyed on it, so the same file opened again replaces the map too. A map whose taking down ends in an error also stays held; it is no item, since nothing that causes it is known and, by reading, the whole app then goes from the window. -->
```

**Does any other sentence still tell the old fault? None.**
- **Item 100, by name:** true and untouched. Its sentence on memory speaks of the app's own process after reloads, which is another process and another act.
- **`KNOWN-LIMITATIONS.md`, item 4:** "held in memory" is about the style.
- **`QUICKSTART.md`, read whole:** nothing on memory.
- **`README.md`, read whole:** nothing on memory.
- **`MANUAL-WALKTHROUGH.md`, by search:** the limit for attributes and in-memory state only.
- **Pointers:** a search for 116 in those three and in the shell's source found no pointer to the item.
- **Items 117 to 126** are not at this HEAD. The narrow read checks them after the merge.

## 5. The second case that stays

I still hold it right at HEAD that it is in no item.
- The twin neither causes nor widens it. The `destroy` line comes after `finalize` and cannot itself throw.
- No cause is known. The way there would be a layer's `_finalize` that throws, passed on by `LayerManager._handleError` to the app's `onError`, which throws again.
- A person would meet an empty window, not held memory. The form's head, the pull request's body and the item's comment name it.

## 6. §8, sight by sight

**The piece's twelve**

| # | Result |
|---|---|
| 1 | clear: no package file, lockfile or library file in the range |
| 2 | clear: product code uses `onDeviceInitialized` and `getDefaultCanvasContext`, both public. The test uses `_startObservers` and the abstract members only |
| 3 | clear: `!canvas.isConnected`; held by R2 and MB |
| 4 | clear: `finalize` first; held by R1 and MC |
| 5 | clear, in the sense of that form's Amendment 2: size in T1 to T3, the listener in R3 |
| 6 | clear: only the installed `CanvasObserver` adds to the stubbed `matchMedia` |
| 7 | clear: no earlier test edited |
| 8 | clear: one product file, no string |
| 9 | clear: no memory figure, no speed |
| 10 | clear: T1 shows 4, 4, 4 |
| 11 | clear: the comment's "Left:" sentence |
| 12 | clear: nothing caught (ADR-010 rule 7) |

**This form's seven**

| # | Result |
|---|---|
| 1 | clear |
| 2 | clear: the worker reports its own five mutations at 385cc81d3 |
| 3 | rests on the words: narrow read |
| 4 | clear in the range and in the body; for the words, narrow read |
| 5 | clear: the body says it was not looked at |
| 6 | clear: both cases are in the body |
| 7 | clear: two files, both in §7's table |

§7's sizes: 12 and 186, as expected, no overrun.

## 7. The pull request's body against §9 item 8

It is plain, and every bullet of item 8 is there. One sentence is not exact (D-1). Three lines wait for results: the runs, the posture and the gates. Words for the first two are under D-2.

## 8. The human's three rules of 2026-12-17

- Opening a tool never moves the map: **kept**. No added line writes the camera or runs when a tool opens.
- Scrolling never changes a control that is not open: **kept**. No control and no scroll handler is touched.
- An operation says beside its button which records it uses: **kept**. No operation, button or label is touched.

## 9. Posture

Posture (a): docs/09: changes nothing. The added lines open no socket, read no file and grant nothing.
Posture (b): the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. No ticket, token or origin check is in the range.
Posture (c): the page's calls, its commands and `capabilities/`: changes nothing. The one new callback is called by the map library inside the page. No command is added and no file under `capabilities/` changes.

## Findings

**D-1, Documentation, does not block; fix before the merge.** The body says item 116 used to say that memory is kept "until the app is closed or the window reloaded". The item's shown text names only closing the app and starting it again. The reload stands in its hidden comment, in other words. The same bullet says "No run has met this", which cannot be said (section 4).

OLD
```
- A map that is replaced before its graphics have started stays held once they do. No run has met this. Item 116 of `KNOWN-LIMITATIONS.md` is narrowed to it; before, it said that each opening of a file in one window keeps memory until the app is closed or the window reloaded.
```
NEW
```
- A map that is replaced before its graphics have started stays held once they do. No run of the app has shown this. Item 116 of `KNOWN-LIMITATIONS.md` is narrowed to it; before, it said that each time a file is opened in a window that already shows one, the app holds more memory than before, and that closing the app and starting it again frees the memory.
```

**D-2, Documentation, does not block; fix before the merge.** Two of the body's open lines can be filled now.

OLD
```
- **At `55c3d8134`:** the same run on two builds, and two of the app's own test suites, run now; this line gets their counts.
```
NEW
```
- **At `55c3d8134`:** the same run once on a build with the release settings and once on a development build. After four opens the page held one canvas, one graphics context and one listener in each, and the canvas followed the window's size. Two of the app's own test suites, `e2e:regression` and `e2e:reopen`, pass. The development build printed one 404 before the first open; its address was not obtained.
```

OLD (it stands only if the reviewer also says "changes nothing" three times)
```
The form expects no change to any of the three; both build gates say so in their own words, and this line gets them.
```
NEW
```
Nothing changes in any of the three, as both build gates say in their own words.
```

**D-3, Documentation, does not block.** Item 116's proposed words: "met in no run" becomes "seen in no run of the app", and in the comment "ends nothing" becomes "ends no context". Both whole texts are in section 4. They are the advisor's words, not the human's.

**E-1, Evidence, does not block.** The 404's address in T3 is missing, though §5 asks for it. The driver's listener attaches after that request was answered. `e2e:reopen` printed the same text, also before its first open. By reading, the changed lines cannot cause it. No run needs repeating; the closing amendment should say that the address was not obtained.

**E-2, Evidence, does not block.** ADV-2026-12-26-51 item 4 orders a fresh store for each run. The tester set `LOCALAPPDATA` as the form says, but the app's first output line still named a folder under the profile, and T1's fresh store stayed empty. What that folder is was not established. I cannot say from the reports that no run touched a folder of the person who uses the machine. It does not bear on the counts.

**Architecture:** no finding. The nearest rule is docs/01 principle 7 with its derived rule on the canvas, and nothing here blocks the canvas. No ADR is missing.

## For the advisor, in one place

1. Item 116 and its comment: 0 clauses untrue, 1 that cannot be said, 1 loose. Both corrected texts are in section 4.
2. The second case stays out of the items; I hold that right at HEAD.
3. No run measured memory at the head. The old item goes on the counts, and on the earlier run where taking the listeners away by hand freed the canvases. No public text, the release notes included, should say that the app's memory no longer grows.
4. E-2: whether the folder under the profile needs a look, for this branch's later runs.
5. The merge waits for the commit of words, since item 116 is untrue at this head.

## Files read

- **In D:/wt-data/twin7-bgate-1226/a:** all eight files, whole.
- **On main (D:/wt/read-main-39177ce0):** this form and the piece's form, whole; the eight directives named. docs/01, docs/09 and ADR-010 by search only.
- **On the branch without the twin (D:/wt/read-v02-87a21f46):**
  - `WorkingCanvas.tsx`, the mount effect and what stands around it, to the file's end;
  - `App.tsx`, the map slot; `bootstrap.tsx`; `workspaceState.ts`, from the state's types to its end;
  - `WorkingCanvas.test.ts`, RF7 and part of RF10; `skp.rs`, `open_under`;
  - `KNOWN-LIMITATIONS.md`, items 4, 98 to 116 as they stand, the rest by search;
  - `QUICKSTART.md` and `README.md` whole; `MANUAL-WALKTHROUGH.md` and the lockfile by search.
- **Libraries (D:/wt/twin6-build-1226/frontends/shell/node_modules):**
  - deck `deck.js` in parts, `layer-manager.js` by search;
  - luma `canvas-observer.js`, `canvas-surface.js`, `canvas-context.js`, `webgl-canvas-context.js`, `webgl-adapter.js`, `webgl-device.js` to `createCommandEncoder`, `device.js` by search, `animation-loop.js` in part;
  - react-dom's development build by search.

## Not read

The human's approved draft behind ADV-2026-12-26-20; ADR-019 and ADR-020 (posture (b) rests on the range holding nothing of theirs); the run logs behind the reports; main's own canvas file (compared through `piece-500.diff`); `release/v0.2` after BASE, so not items 117 to 126; the twin's own checkout; the eight checks on the pull request, which I have from your brief.

## Departures

- I read react-dom and luma's engine beside the two libraries you named, for the clauses on the empty window and on a Deck that drew nothing.
- One search printed more than the tool shows. I did not open the saved copy, and searched again more narrowly.
- I recomputed no hash and ran no git command, since I had no tool for it.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-build-gate-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. On its E-2: the custodian read the first line of the app's output in the log of T2. It names the file of the app's own session log for that start, in the app's log folder under the profile, which the variable for the store does not move; every start of the app writes one there. The file was not opened.**
