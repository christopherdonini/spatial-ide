# frontends/shell: the canvas gives its memory back when a file is opened again — full form, class (b), all four gates

*Node: `opening-a-file-again-in-one-window-the-memory-of-the-web-view-grows`. Drafted by the architect agent on the custodian's brief, by reading at main 32ce780dbc8553a1bd59bc504f419a428947c0db. Nothing was run for the draft; every outcome below that names no report is a prediction. Committed before any code; append-only. An amendment made after an outcome was seen says so in its first line. §10 opens empty.*

**Base:** main after the piece on a Cancel and a move (branch `cut/after-a-cancel-a-move-fills-the-view`) has merged. Its full commit id, filled by the custodian in a line of record before the first commit of code: ____. The worker reads the facts of §0 again there. A fact that no longer holds stops the piece.

**Gates and ruling** (the custodian's line, filled in before the commit). Both form gates read the draft of 21446 bytes: `state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-form-gate-reviewer.md` and `state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-form-gate-architect.md`, each PASS WITH NOTES. The pairs of both are taken in; where both named one place, one text stands. Ruled by ADV-2026-12-26-25 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-25-the-memory-repair-the-one-ruling-after-both-form-gates-and-item-116.md`).

"Canvas file" is `frontends/shell/src/canvas/WorkingCanvas.tsx`. "Mount effect" is the effect in it that makes the `Deck`. "Context" is luma.gl's canvas context, the object that watches one canvas for its size and pixel ratio. "Listener" is the `change` listener it sets on a `matchMedia` query of the page.

## §0 Disclosure

**Authority.** ADV-2026-12-26-19 items 1, 2 and 6: the grade S2, class (b), full form, four gates, the proof by counts. ADV-2026-12-26-21 item 2: its place. docs/01 principle 7 and its derived rule on the canvas are the nearest rules; none of their terms changes.

**What a user meets today.** They open a file, then open another in the same window. The first map leaves the screen, and most of the memory behind it stays taken. Every further open adds as much again. Nothing on the screen tells of it.

**What a user meets after.** The same screen. The canvas that was replaced is no longer held by the page.

**Runs of record**
- `state/consults/2026-12-26-the-memory-from-open-to-open-a-release-build-and-what-the-page-keeps-tester-report.md`: the release branch, a build of the measure kind, one life of eight opens and one of four, the same file each time. After eight opens 8 contexts and 8 canvases lived; after four, 4 and 4. A forced collection freed none. When the listeners of the three earlier canvases were taken away by hand, 1 context and 1 canvas were left, and the memory of both web view processes fell.
- `state/consults/2026-12-26-the-memory-of-the-app-from-open-to-open-tester-report.md`: development builds of the branch and of main; both grew when the file was opened again in one page.
- `state/consults/2026-12-26-the-memory-from-open-to-open-the-cleanup-of-the-canvas-at-four-heads-reviewer-report.md`: the cleanup by reading; the source of facts 4 to 8, each read again for this form.

**Facts read in the app**
1. `App.tsx` mounts the canvas with the dataset's handle as its key. Each open mints a new handle, so each open replaces the canvas, whichever file is opened.
2. The mount effect makes a `Deck` on its canvas. Its cleanup calls `deck.finalize()` and clears `deckRef`. The file never names the device or the context.
3. `bootstrap.tsx` wraps the app in React's strict mode. On a development build each mount effect therefore runs, is cleaned up and runs again, on the same canvas element, which stays in the page.

**Facts read in the installed libraries** (`@deck.gl/core` 9.3.9, `@luma.gl/core` and `@luma.gl/webgl` 9.3.6, by main's lockfile)
4. The constructor of `WebGLDevice` ends by starting its context's watchers: a resize observer, an intersection observer, and a timer of zero delay that sets the listener. The listener sets itself anew after each change of the ratio.
5. Only `CanvasObserver.stop` takes the listener away for good. It is reached through `CanvasSurface._stopObservers`, which only `CanvasSurface.destroy` calls. In the libraries only the `WebGLDevice` constructor calls `destroy` on a context, for a spare one when a device is used again.
6. `Deck.finalize` stops the animation loop and cancels its frame, finalizes the managers, and sets its own link to the context to null. It does not destroy the context and does not stop the watchers.
7. `destroy` is public. It acts once (`destroyed` guards it), stops the watchers, clears a timer that has not fired, and drops the context's link to the device. After it, a late start or a late callback of an observer returns at once. It neither loses the WebGL context nor removes the canvas. By reading, neither order of `destroy` and `Deck.finalize` throws, since `finalize` uses the `Deck`'s own device. On a `Deck` that lives on, a frame after `destroy` uses the framebuffer the context has cached; with none cached it throws. `Deck.setProps` with another device does not take the listener away.
8. `device.getDefaultCanvasContext()` is public. `Deck.device` is protected. `onDeviceInitialized` is a public property of `Deck`; `Deck._setDevice` calls it with the device, after it has taken that device's context as its own. When `finalize` came first, it is never called.
9. A second `Deck` on the same canvas is given the same device, and so the same context (`_reuseDevices`, set by `Deck`). Two canvases never share a device: a device is found again only through its own canvas's WebGL context, and `WebGLDevice.createCanvasContext` throws. So the end of the first canvas's context touches nothing of the second's.

**The cause in one sentence.** The page's listener holds the context, the context holds the canvas and its device, and nobody tells the context that its canvas is gone.

**Prior art.** The reuse index, byte for byte: `No prior art recorded for "release the graphics context when a map canvas unmounts". Research it before planning an implementation.` The research is the two reports above and the facts read here.

## §1 Claims

May be said when §4 and §5 hold:
- **C1.** After a file is opened again in one window, by the same or by a different file, and once the browser has collected, the page holds one canvas, one WebGL2 context and one listener: those of the map on the screen. The two cases named in §2.3 are excepted. *False if* a count at the head, after a forced collection, is above 1.
- **C2.** The map on the screen still follows its size and the page's pixel ratio. *False if* its drawing buffer does not change with either.
- **C3.** On a development build, where an effect runs twice on one canvas, the second `Deck` keeps its watchers.

May not be said: an amount of memory freed, or a figure held against docs/08; anything about speed; when the browser gives the memory back in ordinary use; anything about the installer's build, macOS or Linux; that nothing else in the app grows; that the app's own process holds less; that this explains the lost window.

## §2 The change

### §2.1 Product code: three places in the mount effect

```ts
let canvasContext: { destroy(): void } | null = null;
const deck = new Deck({
  canvas,
  onDeviceInitialized: (device) => {
    canvasContext = device.getDefaultCanvasContext();
  },
  // every other property as today
});
// ...
return () => {
  deck.finalize();
  if (!canvas.isConnected) canvasContext?.destroy();
  deckRef.current = null;
};
```

A comment beside it says: what holds the canvas without the call; why the condition; that the effect stays a `useEffect`; that the call comes after `finalize`; case 3 (§2.3); the versions read; and that the run of §5 is repeated after any change of a `@deck.gl/*` or `@luma.gl/*` version.

**Why `destroy`, and why the whole of it.** It is the library's own public end for a context. The lighter `_stopObservers` would take the listener away too, but its name marks it as internal, and it leaves the context able to start again. `destroy` does the same work, bars a late start, and drops the link to the device. Both leave the WebGL context and the canvas to the browser's collector.

**Why after `finalize`.** The map ends before its context does. Today either order would do: inside one synchronous cleanup no frame can fall between the two calls. But a `Deck` that still draws can meet a destroyed context and throw (fact 7), and after `finalize` no frame is due.

**Why only when the canvas has left the page.** The mount effect is a `useEffect`, so at an unmount React runs its cleanup after it has taken the element out (react-dom 18.3.1: the removal is in the commit's mutation phase, the cleanup in the flush of passive effects after it); R1 rests on this with the real React. The cleanup of a `useLayoutEffect` would run before, so the comment says that this stays a `useEffect`. When the development server replaces the module, the element stays, and the next `Deck` on it is given the same context (fact 9). Destroying it there would stop the living map from following its size. In strict mode's first cleanup the element stays too. The library makes its device asynchronously, later than that cleanup, so today there is no context to destroy yet; R2 hands the device over at once and so holds the condition for that case as well.

**Not taken**
- *`_stopObservers`, or the observer behind `_canvasObserver`:* internal by name, or protected.
- *`WebGLDevice.destroy`:* with devices used again it destroys the command encoder alone; the listener stays.
- *`loseDevice`:* the library's own note calls it a means for testing. It leaves the listener, and nothing shows that it is needed: in the run of record the contexts went once the listeners had gone.
- *The context from the second argument of `onResize`:* it comes only with a change of size, so it can be missing.
- *A device made by the app, a patch, or another version of a library:* a larger change, or a change of a dependency.

### §2.2 Every case

| # | Case | What the code does after the repair |
|---|---|---|
| 1 | a file is opened over another | the old canvas leaves the page; `finalize`; its context is destroyed; the new canvas has a context of its own and is not touched |
| 2 | the canvas is taken away with none after it | as 1 |
| 3 | the canvas goes before its `Deck` was given a device | `finalize`; nothing to destroy, nothing thrown. If the device is made later it starts its watchers, and that canvas stays held. **Left, and named in §2.3** |
| 4 | the canvas goes after the device came and before the zero-delay timer | `destroy` clears the timer; no listener is ever set |
| 5 | strict mode, the first cleanup | the canvas is in the page: nothing is destroyed. The second `Deck` is given the same device and tells the second effect, whose cleanup destroys the context at the real end |
| 6 | the development server replaces the module | as 5 |
| 7 | the device cannot be made | `onError` logs and throws, as today; no watchers were started; the cleanup finds no context |
| 8 | the cleanup runs twice | `finalize` bears it, as today; `destroy` acts once |
| 9 | a frame is due | `finalize` cancels it before `destroy` |
| 10 | a pick is under way | on WebGL, deck picks within the call, so none is outstanding; the re-pick timer has its own cleanup, as today |
| 11 | a change of size or of the display scale is under way | the observers are disconnected and the listener is taken away; a callback already due returns, since the context is destroyed |
| 12 | the map lives on through a pan, a filter, a style, a change of size, or an open that is refused or cancelled | no cleanup runs, no call is made; its watchers stand |
| 13 | the graphics context was lost before the canvas goes | as 1: the listener does not depend on the graphics context, and by reading `destroy` asks nothing of WebGL. No test and no run |
| 14 | the window is reloaded | no cleanup is needed: the page goes with all it held |

### §2.3 What is left, and named
- **Case 3.** To meet it, a second open must be admitted after the first map was mounted and before its device came. The open buttons are disabled while an open runs, and an open takes a whole admission. What it leaves is one canvas whose `Deck` drew no layer, not one more at each open. It can be closed later through the public `deviceProps.onDevicePixelRatioChange`. The destroy must then wait until that callback has returned: the library sets the listener straight after calling it, so a destroy inside the callback would leave the listener standing. This is more code for a case nobody has met. It is stated in the comment of §2.1.
- **A `finalize` that throws.** An error while a layer is taken down reaches the app's own `onError`, which throws it again; `finalize` ends there and the `destroy` after it is not reached. That canvas stays held, as it does today. By reading; no run has shown it.
- **When the memory comes back** is the browser's to decide.
- **The app's own process** is not touched.

### §2.4 Is anything else of the first canvas still held?
By the run of record: once the listeners went, one canvas and one context were left. So in that build nothing else held a canvas or a context. By reading, beyond that:
- **deck's pool of arrays** (`TypedArrayManager`, one for the page). Layers give arrays back to it when they are finalized, and it keeps up to 100 for later use. It is bounded, it is shared by every map, and it holds neither canvas nor context. Left as it is.
- **The old session** (`residency/candidateArmSession.ts`). It closes over the canvas's handle, so it would hold rows if something held the session. `App.tsx` clears its links to it and stops it when the file changes. By reading, no other holder was found.
- **The app's listeners** on the window that the canvas file sets are removed by their own cleanup.
Not counted by any run: `Deck` objects, layers and rows.

### §2.5 The human's three rules of 2026-12-17 (paraphrased)
- Opening a tool never moves the map: not touched; no line writes the camera.
- Scrolling never changes a control that is not open: not touched.
- An operation says beside its button which records it uses: no operation is touched.

### §2.6 Documents
- **ADR: no note.** ADR-010 and ADR-028 were searched for a rule on a canvas's end, and ADR-010's rules were read; none states one. ADR-011 binds nothing.
- **docs/08:** no row, since no figure is claimed.
- **`MANUAL-WALKTHROUGH.md`:** no row, since nothing on the screen changes.
- **`KNOWN-LIMITATIONS.md`:** no item on main now (ADV-2026-12-26-19 item 8). If one has been added by the time this piece is built, an amendment before the build gates names it and says what becomes of it.

## §3 Fixtures
- **File A,** `H.parquet`, sha256 d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41; not in the repository.
- **File B, a different file,** `polygons-100k.parquet`, made by the repository's fixture code and named in `engine/tests/common/mod.rs`. Its sha256 is recorded before the first run and after the last.
- A missing file, or a hash of A that differs, stops the run.
- **Portability (R3):** no branch by system. macOS and Linux are not run.

## §4 Tests and mutations

### §4.1 The rig, and what it holds the library to
A new file, `frontends/shell/src/canvas/WorkingCanvas.release.test.tsx`. It renders the real canvas component with the real React.
- **The library's part is the installed one.** The context in the test is an instance of the installed `CanvasContext` of `@luma.gl/core`, in a small subclass that fills in only its abstract members. So `destroy`, `_stopObservers` and `CanvasObserver` are the installed code. If the installed `destroy` ceased to take the listener away, R1 would turn red.
- **Stand-ins.** `Deck`: it makes that context on the canvas it was given, starts its watchers as `WebGLDevice` does, hands a small device to `onDeviceInitialized`, gives the same context for the same canvas (fact 9), and notes how many listeners stand when `finalize` is called. The page: `matchMedia` with a count of `change` listeners, `ResizeObserver` and `IntersectionObserver`, none of which jsdom has.
- **A trap.** Under the test runner the library takes itself to be outside a browser and makes no watchers. The rig sets `process.browser` to true for the file and restores it. In R1 a set-up line asserts that the listener stands before the unmount. In R2 and R3 a standing listener is part of what the test itself asserts, so it is no set-up line there. A rig that watches nothing therefore fails R1, R2 and R3 instead of passing. R4 has no device and so no listener.
- `@luma.gl/core` is installed at the top of `node_modules` by the lockfile, but `package.json` does not name it. The test imports it as it stands; neither file changes.

**What the test page cannot show:** that the real `Deck` calls `onDeviceInitialized` with the device whose context watches the canvas; that the real `finalize` leaves the listener; anything of WebGL or of the collector. The run of §5 shows these on the installed libraries. A real `Deck` over a hand-made WebGL was considered and not taken: it would imitate the browser instead of the library.

### §4.2 New tests

| Test, whole title | Asserts | Base | Red by |
|---|---|---|---|
| `canvas release, R1: when the canvas is taken away, the library's listener on the pixel ratio leaves the page, after the deck was finalized` | no listener stands after the unmount; one still stood when `finalize` was called | red | MA, MC |
| `canvas release, R2: an effect that runs again on the same canvas keeps the listener, and the real unmount takes it away` | in strict mode, with a device handed over at once: one listener after the second effect, none after the unmount | red, by its second half | MA, MB, MD |
| `canvas release, R3: after a replacement by another dataset, the living canvas still hears a change of the pixel ratio` | after a change of key one listener stands, it is the second canvas's, and a change fired on the page reaches the second device | red, since two stand | MA, MD |
| `canvas release, R4: a canvas taken away before it had a device is finalized once and nothing is thrown` | with a `Deck` that hands over no device: one `finalize`, no error | green | ME |

### §4.3 Mutations, all in the canvas file
- **MA:** the destroy line deleted. Red: R1, R2, R3.
- **MB:** `if (!canvas.isConnected)` taken out of it. Red: R2, by its first half.
- **MC:** the destroy line moved before `deck.finalize()`. Red: R1, by the count at `finalize`.
- **MD:** `canvasContext.destroy()` added in `onDeviceInitialized`. Red: R3, by the change that does not arrive. R2 turns red too, by its first half, and R1 by its set-up line.
- **ME:** `canvasContext?.destroy()` written as `canvasContext!.destroy()`. Red: R4.

In R3 the set-up line asserts only that two devices were handed over, so that MD is not caught by the set-up. The mutations are run with vitest alone, since `npm test` type-checks first and stops at MA, which leaves the variable written and never read. Each mutation is made, run, seen red by an assertion that is not a set-up line, recorded with its message, its changed line and the commit, and taken back. A mutation that stays green stops the piece.

**Existing tests:** none is edited. No stand-in for `Deck` in them calls `onDeviceInitialized`, by reading. One that turns red is a stop.

## §5 Runs, predictions, stops

**Build:** the measure kind (`npm run build:measure`), at the base and at the head. **Driver:** a copy of the tester's driver of the release-build report (sha256 there 151c01221f2de48a0ce2802f719c1229059dbb0ff7264ecfdb46b5fdcb3a8d18), in its second life. Beside the paths of the run it has these changes and no other: (1) the opens are A, A, B, A; (2) no listener is taken away by hand; (3) the living listeners are counted without being touched, after the forced collection and the rest, because that driver counts them only in the step that takes them away; (4) for A3 and A4, the changes of size and of the pixel ratio that the row names, with the canvas's `width` and `height` read before and after each; for A3 a second forced collection, rest and count follow; (5) for A4, the start of a development build instead of a program file; (6) after each open, the count of features by the hook `residentCounts`; (7) the page's errors are printed. It notes each listener through a weak reference, opens through the hook `openPath`, forces a collection, rests 30 s and counts the living canvases and contexts with `Runtime.queryObjects`. Both build gates read the difference; its hashes before and after are in the report.

| Run | Where | What | Prediction |
|---|---|---|---|
| A1 | base, once | four opens, then the counts | contexts 4, canvases 4, listeners 4 |
| A2 | head, twice | the same | contexts 1, canvases 1, listeners 1 |
| A3 | base and head, once each, after the counts of A1 and A2 | the window is made larger (`Browser.setWindowBounds`, as `e2e/selection.mjs` does); then the pixel ratio is changed through `Emulation.setDeviceMetricsOverride` and put back | the canvas's `width` and `height`, read once a frame has followed, change each time, by the same rule at both; the count of listeners, taken after another forced collection, stays as it was (the library sets a new query after each change of the ratio, and the old one counts as living until it is collected) |
| A4 | head, development build, once | four opens as above, the counts, the change of size | 1, 1, 1, and the canvas follows |
| A5 | head, once each | `e2e:regression`, `e2e:reopen`, unedited | pass |

Every open must answer `admitted`. Before the next open the hook `residentCounts` must answer more than 0 features, and the driver's own quiet wait must have ended; the report says whether by quiet or by its time limit. Pixels are not read: the hook `capturePixels` is registered on development builds only.

**The memory of the processes** may be printed beside A1 and A2 in the tester's report. It proves nothing here, it is not held against docs/08, and no figure of the machine's own memory enters the repository.

**Invalid, not failed:** a base that does not show 4, 4, 4. Then the instrument does not see the fault, and no count at the head is read. Likewise a base whose canvas does not follow the change of size or of the ratio in A3: then that change says nothing about the head, and C2 stays unproven until another way to make it is found.

**Stops, to the advisor:** a count at the head above 1; a living map that does not follow its size or its pixel ratio; an error in the log at a replacement; a failed suite; a need for a second product file, a string or a dependency.

**What the runs cannot show:** the installer's build; the file dialog; another system; when the collector acts without being forced; what happens when memory runs short; `Deck` objects, layers and rows; cases 3, 6 and 13; a `finalize` that throws.

## §6 Instruments
All assertions, no measurement: vitest; the counts of §5; the canvas's drawing-buffer size; `verify-test-claims`, `verify-cites`, `verify-mutation`. No hook, trace or switch is added to the app.

## §7 Estimate and ceilings (added plus removed, from the merge base)

| Part | Expected | Ceiling | Hard stop |
|---|---|---|---|
| product: the canvas file | 14, of them 6 of code | 24, of them 8 of code | 30 |
| tests: `WorkingCanvas.release.test.tsx` | 140 | 200 | 250 |
| documents, this form and its amendments apart | 0 | 0 | 10 |

Two files, both in the canvas's folder. A figure over its ceiling is class 8 and this table is not edited. At a hard stop the work stops. No constant is declared.

## §8 Block on sight
1. A change of `package.json`, a lockfile, or a file of a library.
2. A protected or private member of deck.gl or luma.gl used, or a cast that reaches one, in product code. In the test: anything of that kind beyond the abstract members the subclass must fill in and `_startObservers`, which the types show as public.
3. `destroy` called on a canvas that is still in the page.
4. `destroy` called before `finalize`.
5. A living map that no longer follows its size or its pixel ratio.
6. A rig whose listener count comes from anything but the installed library's own watchers.
7. A test edited that existed before.
8. A second product file, or a string of the app changed.
9. Memory figures offered as the proof, a claim of speed, or a figure of the machine's memory in the repository.
10. A base run that did not show the fault, passed over.
11. Case 3 left out of the comment.
12. An error of the cleanup caught and dropped (ADR-010 rule 7).

## §9 Order and gates
**Place** (ADV-2026-12-26-21 item 2): right after the piece on a Cancel and a move has merged, and beside no other piece that changes the canvas file. The piece on a move after a Cancel during the first load may be built beside it as long as that piece's form names no line of the canvas file; today that form says the canvas does not change. This piece comes before the covering piece's shell half, before the piece on several features takes main in again, and before the larger-map piece.

**For the main-in of each later piece that changes the canvas file:** the context is still taken in `onDeviceInitialized`; the destroy line still follows `deck.finalize()` under its condition; R1 to R4 pass unedited. A piece that adds a second `Deck` or a second canvas, or that moves the mount effect, says in its form what becomes of the canvas's end.

**Steps.** 1. Two form gates, architect and reviewer; the reviewer reads facts 4 to 9 in the installed code. 2. The form to the advisor. 3. The form committed; the custodian fills the base line. 4. The worker reads §0 again there and writes the tests: R1, R2 and R3 red, R4 green. 5. The change and its comment; the whole shell suite green. 6. The mutations. 7. A1 to A5, by the tester. 8. Two build gates, each through §8 item by item. 9. Main taken in; a narrow read if a path was shared; a closing amendment of references.

**Operator:** no row; there is nothing to see.

**Posture**
- (a) docs/09: changes nothing.
- (b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.
- (c) The page's calls, its commands and `capabilities/`: changes nothing.

## §10 Amendments

(empty)

### Amendment 1, 2026-12-26 (before any code; it names the base)

- **Line of record, the base:** `875eae48301cd4057a6c2ba728810f48991da146`, main at the merge of pull request 496 (`over-budget-sentence-stays-up-through-a-fill`). The piece's branch, `cut/the-canvas-gives-its-memory-back`, starts there. The worker reads the facts of §0 again at it before the first edit and gives each in the build report: holds or not. One that does not hold stops the piece.

### Amendment 2, 2026-12-26 (class 5, scope narrowing on a ruling; before the build gates)

- **Where it comes from.** Run A3 in the app, `state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-the-app-tester-report.md`. The larger window changed the canvas's `width` and `height` at the base and at the head. The emulated change of the pixel ratio changed neither, at the base or at the head. By §5 that change says nothing about the head, and it went to the advisor as a stop before the build gates.
- **The ruling.** ADV-2026-12-26-41, `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-41-the-canvas-gives-its-memory-back-the-pixel-ratio-half-of-c2.md`. Its item 2, verbatim: "May be said: the map on the screen still follows its size, shown in the app at the head; its living listener still hears a change of the page's pixel ratio and passes it on, shown by test R3 and by the queries renewed in the app."
- **C2 as it stands from here on.** The map on the screen still follows its size, and its living listener still hears a change of the page's pixel ratio and passes it on. *False if* its drawing buffer does not change with its size, if a change fired on the page does not reach the living device, or if the head's living listener does not set its query anew after a change of the ratio.
- **Not shown, before the repair or with it:** that the drawing buffer follows a real change of the pixel ratio. By the custodian's reading of the installed library, which both build gates check for themselves, the buffer is set from the resize observer alone in the mode the app uses, and the listener on the ratio only stores the new ratio, updates the canvas's stored position, renews its query and tells the device. (Those words are the reviewer's, from its build gate, D1; the copy that both build gates read left the position out, which sets no buffer.) By the same reading, and shown by no run, the emulated change, which moved the ratio that the page reads, brought no change of the canvas's size to that observer; so it could not show it.
- **"May not be said" of §1 gains:** that the map follows a change of the display's scale.
- **A prediction of §5 missed, and kept as written:** in A3 the drawing buffer did not change with the ratio. The rest of A3 came out as predicted.
- **What the build gates say in addition** (items 3 to 5 of the ruling): the two clauses on the buffer and one on the cleanup (cases 5, 6 and 12), each signed or not; whether there is a way to make a real change of the ratio in this web view that changes no setting of the machine; whether the changed lines can cause the 404 that the development build printed before the first open.
- **Unchanged:** the code, the tests, the mutations, C1, C3, the figures of §7, and every other line of this form.

### Amendment 3, 2026-12-26 (class 9, scope addition by `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-44-the-canvas-gives-its-memory-back-the-run-at-a-page-zoom-and-one-sentence-of-the-comment.md`: one more run in the app, A6, at a page zoom, and one sentence of the comment; written after both build gates and before the run)

- **Where it comes from.** ADV-2026-12-26-41 item 4 asked both build gates whether a real change of the pixel ratio can be made in this web view without changing a setting of the machine. Both name one, the web view's page zoom (`state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-build-gate-reviewer.md`, `state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-build-gate-architect.md`). ADV-2026-12-26-44 rules how it is made.
- **§2, its shape.** No code of the app changes. In the comment of §2.1 one sentence now reads: "Left: a canvas that goes before its Deck was given a device stays held once its device is made." It is the architect's, from its build gate; it was "Left: a canvas that goes before its Deck was given a device stays held if the device is made later." Commit 44fc376b7d01c9e62b4437a51102314f27d62eb9, one line in and one out.
- **§5, one more row.**

  | Run | Where | What | Prediction |
  |---|---|---|---|
  | A6 | base and head 44fc376b7, once each | one file opened; then the web view's page zoom is changed and put back; the canvas's `width` and `height`, its CSS size and the ratio that the page reads, at the start, after the zoom and after the zoom is put back; the living listeners at the start and at the end | the ratio that the page reads changes with the zoom. At each reading `width` and `height` are the CSS size times the ratio, within one pixel. Back at the first zoom, the first numbers again. Listeners 1 and 1. All alike at base and head |

- **How it is made.** The measure build of §5, at each of the two commits, with one setting more in the overlay that the build writes into its ignored folder: `zoomHotkeysEnabled`, a setting of the window. **No command, no capability and no permission is added;** if the overlay cannot work without one, the run is not made. The zoom is asked for over the debugging port: a turn of the wheel with Ctrl held, over the status bar, which does not take the wheel for itself; if the ratio does not move, the keys Ctrl and plus, sent the same way. Nothing goes to the machine's own input and no setting of the machine changes. The web view keeps its data for these runs in a folder of the run, so that no zoom can stay behind in the app that a person uses.
- **What gives a reading its weight.** The CSS size is read by `getBoundingClientRect`, which keeps fractions. A reading after the zoom says something about the buffer only where the CSS size times the ratio is another number than it was before; the report says it for the width and for the height, each.
- **Invalid, not failed:** the ratio that the page reads did not move, by the wheel and by the keys. Then the run says nothing, no further way is tried, and Amendment 2 stands as the record.
- **Stops, to the advisor:** a result at the head that differs from the base's; a canvas that breaks the rule between the three numbers, at either; a ratio that moved and does not come back.
- **What A6 cannot show:** a page zoom also changes the canvas's CSS size, so it does not tell which watcher set the buffer; and it is no change of the display's scale.
- **What may be said if it comes out as predicted:** that at a page zoom of the web view the drawing buffer follows, at the base and at the head. "May not be said" keeps the clause of Amendment 2: nothing is said of a change of the display's scale.
- **§4:** no test and no mutation. **§7:** the comment's line stays inside its ceiling; the table is not edited. **§8, one more sight:** a build of this run with a command, a capability or a permission that the piece's head does not have. **§9:** the run is made at the head that merges, before the closing amendment; its result goes to the advisor. **Unchanged:** every other claim, run, prediction and stop.

### Amendment 4, 2026-12-26 (the closing amendment, class 1: references and figures only; pull request 500 at `44fc376b7d01c9e62b4437a51102314f27d62eb9`)

No code and no test changes with this amendment. No row of §7 is over its ceiling.

- **The commits,** on the base `875eae48301cd4057a6c2ba728810f48991da146`: 27b8c1755 the change and its tests; 6906e8d86 the lines of the observed mutations; 44fc376b7 one sentence of the comment. Both build gates read the range up to 6906e8d86. The comment's sentence is the architect's own finding D-1; ADV-2026-12-26-44 item 6 rules it, and by that finding it takes no re-gate.
- **The size,** added plus removed: the canvas file 12, of them 5 of code, ceiling 24 and 8; the test file 186, ceiling 200; documents 0. Two files, 198 lines.
- **The gates.** Architect: PASS WITH NOTES (`state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-build-gate-architect.md`). Reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-build-gate-reviewer.md`). No finding blocked.
- **The runs.** Tests and mutations: the build worker's report (`state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-build-worker-report.md`). A1 to A5: the tester's report (`state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-the-app-tester-report.md`): contexts, canvases and listeners 4, 4, 4 at the base and 1, 1, 1 at the head in both lives, and 1, 1, 1 in the development build; both suites of the app green. They were made at 6906e8d86; the one commit after it changes one line of a comment. The shell's whole suite at 44fc376b7: the comment worker's report (`state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-the-comments-sentence-worker-report.md`), with no time-out of a notice test.
- **A6, the run at a page zoom, is invalid and says nothing** (`state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-the-run-at-a-page-zoom-tester-report.md`). At the base the ratio that the page reads did not move, by three turns of the wheel with Ctrl and by three presses of Ctrl and plus, all over the debugging port. So by Amendment 3 the head was not run, no further way was tried, and Amendment 2 stands as the record.
- **What may be said of C2,** ADV-2026-12-26-41 item 2, verbatim: "May be said: the map on the screen still follows its size, shown in the app at the head; its living listener still hears a change of the page's pixel ratio and passes it on, shown by test R3 and by the queries renewed in the app."
- **What was not shown, before the repair or with it:** that the drawing buffer follows a real change of the pixel ratio, be it by a page zoom or by the display's scale. The installer's build, macOS and Linux were not run in the app. The two cases of §2.3 that stay, a canvas that goes before its device and a `finalize` that throws, were met in no run.
- **Notes of the reviewer that the record keeps.** In three of the four runs of A1 to A3 the driver's quiet rule ended at the third open before every feature was resident; the later status shows all of them, and the count of listeners does not depend on it. The address of the 404 that the development build printed was not captured, since the app's own output was empty in A4; both gates find by reading that it does not come from the changed lines. The second life of A2 also enlarged the window, after its counts were taken.
- **Main was not taken in.** Since the base main has changed no file outside `governance/`, `state/` and `site/`. A trial merge onto main at 1c47e79ad has no conflict and changes the two files of the piece and nothing else. No path is shared, so no narrow read is owed.
- **The twin on `release/v0.2`** is the piece `twin-v0-2-the-canvas-gives-its-memory-back`. `KNOWN-LIMITATIONS.md` on main names no fault of this kind and takes no item (ADV-2026-12-26-41 item 7).
- **The checks at the head** are green, six runs of six: on the pull request the shell workflow 51980062939, the ported notices 51980062792, the sign-off check 51980062899 and the exposure scan 51980062827; on the branch the shell workflow 51980057425 and the ported notices 51980057424. No Rust, Cargo or workflow file changes, so the Rust workflow with its macOS job did not start, and nobody says that macOS was green.
