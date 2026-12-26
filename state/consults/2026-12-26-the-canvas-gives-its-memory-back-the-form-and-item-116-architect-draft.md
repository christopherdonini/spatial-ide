DRAFT: the canvas gives its memory back, the form for main and item 116 of the release branch; the call CanvasContext.destroy, after finalize; the unmount before the device left, named; product lines expected 14, tests 4; an ADR note none; freed by closing the app shown by run; questions for the advisor 3

Reading for Part A was at main 32ce780dbc8553a1bd59bc504f419a428947c0db. Reading for Part B was in the checkout of the release branch with the fifth repair. Nothing was built or run by me.

# PART A

BEGIN FORM

# frontends/shell: the canvas gives its memory back when a file is opened again — full form, class (b), all four gates

*Node: `opening-a-file-again-in-one-window-the-memory-of-the-web-view-grows`. Drafted by the architect agent on the custodian's brief, by reading at main 32ce780dbc8553a1bd59bc504f419a428947c0db. Nothing was run for the draft; every outcome below that names no report is a prediction. Committed before any code; append-only. An amendment made after an outcome was seen says so in its first line. §10 opens empty.*

**Base:** main after the piece on a Cancel and a move (branch `cut/after-a-cancel-a-move-fills-the-view`) has merged. Its full commit id, filled by the custodian in a line of record before the first commit of code: ____. The worker reads the facts of §0 again there. A fact that no longer holds stops the piece.

"Canvas file" is `frontends/shell/src/canvas/WorkingCanvas.tsx`. "Mount effect" is the effect in it that makes the `Deck`. "Context" is luma.gl's canvas context, the object that watches one canvas for its size and pixel ratio. "Listener" is the `change` listener it sets on a `matchMedia` query of the page.

## §0 Disclosure

**Authority.** ADV-2026-12-26-19 items 1, 2 and 6: the grade S2, class (b), full form, four gates, the proof by counts. docs/01 principle 7 and its derived rule on the canvas are the nearest rules; none of their terms changes.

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
7. `destroy` is public. It acts once (`destroyed` guards it), stops the watchers, clears a timer that has not fired, and drops the context's link to the device. After it, a late start or a late callback of an observer returns at once. It neither loses the WebGL context nor removes the canvas.
8. `device.getDefaultCanvasContext()` is public. `Deck.device` is protected. `onDeviceInitialized` is a public property of `Deck`; `Deck._setDevice` calls it with the device, after it has taken that device's context as its own. When `finalize` came first, it is never called.
9. A second `Deck` on the same canvas is given the same device, and so the same context (`_reuseDevices`, set by `Deck`).

**The cause in one sentence.** The page's listener holds the context, the context holds the canvas and its device, and nobody tells the context that its canvas is gone.

**Prior art.** The reuse index, byte for byte: `No prior art recorded for "release the graphics context when a map canvas unmounts". Research it before planning an implementation.` The research is the two reports above and the facts read here.

## §1 Claims

May be said when §4 and §5 hold:
- **C1.** After a file is opened again in one window, by the same or by a different file, the page holds one canvas, one WebGL2 context and one listener: those of the map on the screen. *False if* a count at the head, after a forced collection, is above 1.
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

A comment beside it says: what holds the canvas without the call; why the condition; that the call comes after `finalize`; the versions read; and that the run of §5 is repeated after any change of a `@deck.gl/*` or `@luma.gl/*` version.

**Why `destroy`, and why the whole of it.** It is the library's own public end for a context. The lighter `_stopObservers` would take the listener away too, but its name marks it as internal, and it leaves the context able to start again. `destroy` does the same work, bars a late start, and drops the link to the device. Both leave the WebGL context and the canvas to the browser's collector.

**Why after `finalize`.** A `Deck` that still draws can ask its context for a framebuffer. After `finalize` no frame is due, so none can meet a destroyed context.

**Why only when the canvas has left the page.** React runs this cleanup after it has taken the element out. In strict mode's first cleanup, and when the development server replaces the module, the element stays, and the next `Deck` on it is given the same context (fact 9). Destroying it there would stop the living map from following its size.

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
| 11 | a change of size is under way | the observers are disconnected; a callback already due returns, since the context is destroyed |
| 12 | the map lives on through a pan, a filter, a style or a change of size | no cleanup runs, no call is made; its watchers stand |

### §2.3 What is left, and named
- **Case 3.** To meet it, a second open must be admitted after the first map was mounted and before its device came. The open buttons are disabled while an open runs, and an open takes a whole admission. What it leaves is one canvas whose `Deck` drew no layer, not one more at each open. It can be closed later through the public `deviceProps.onDevicePixelRatioChange`. The destroy must then wait until that callback has returned: the library sets the listener straight after calling it, so a destroy inside the callback would leave the listener standing. This is more code for a case nobody has met. It is stated in the comment of §2.1.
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
- **A trap.** Under the test runner the library takes itself to be outside a browser and makes no watchers. The rig sets `process.browser` to true for the file and restores it. Set-up lines assert that the listener stands before anything is unmounted, so a rig that watches nothing fails instead of passing.
- `@luma.gl/core` is installed at the top of `node_modules` by the lockfile, but `package.json` does not name it. The test imports it as it stands; neither file changes.

**What the test page cannot show:** that the real `Deck` calls `onDeviceInitialized` with the device whose context watches the canvas; that the real `finalize` leaves the listener; anything of WebGL or of the collector. The run of §5 shows these on the installed libraries. A real `Deck` over a hand-made WebGL was considered and not taken: it would imitate the browser instead of the library.

### §4.2 New tests

| Test, whole title | Asserts | Base | Red by |
|---|---|---|---|
| `canvas release, R1: when the canvas is taken away, the library's listener on the pixel ratio leaves the page, after the deck was finalized` | no listener stands after the unmount; one still stood when `finalize` was called | red | MA, MC |
| `canvas release, R2: an effect that runs again on the same canvas keeps the listener, and the real unmount takes it away` | in strict mode, with a device handed over at once: one listener after the second effect, none after the unmount | red, by its second half | MA, MB |
| `canvas release, R3: after a replacement by another dataset, the living canvas still hears a change of the pixel ratio` | after a change of key one listener stands, it is the second canvas's, and a change fired on the page reaches the second device | red, since two stand | MA, MD |
| `canvas release, R4: a canvas taken away before it had a device is finalized once and nothing is thrown` | with a `Deck` that hands over no device: one `finalize`, no error | green | ME |

### §4.3 Mutations, all in the canvas file
- **MA:** the destroy line deleted. Red: R1, R2, R3.
- **MB:** `if (!canvas.isConnected)` taken out of it. Red: R2, by its first half.
- **MC:** the destroy line moved before `deck.finalize()`. Red: R1, by the count at `finalize`.
- **MD:** `canvasContext.destroy()` added in `onDeviceInitialized`. Red: R3, by the change that does not arrive.
- **ME:** `canvasContext?.destroy()` written as `canvasContext!.destroy()`. Red: R4.

In R3 the set-up line asserts only that two devices were handed over, so that MD is not caught by the set-up. Each mutation is made, run, seen red by an assertion that is not a set-up line, recorded with its message, its changed line and the commit, and taken back. A mutation that stays green stops the piece.

**Existing tests:** none is edited. No stand-in for `Deck` in them calls `onDeviceInitialized`, by reading. One that turns red is a stop.

## §5 Runs, predictions, stops

**Build:** the measure kind (`npm run build:measure`), at the base and at the head. **Driver:** a copy of the tester's driver of the release-build report (sha256 there 151c01221f2de48a0ce2802f719c1229059dbb0ff7264ecfdb46b5fdcb3a8d18), in its second life, with two changes: the opens are A, A, B, A, and no listener is taken away by hand. It notes each listener through a weak reference, opens through the hook `openPath`, forces a collection, rests 30 s and counts the living objects with `Runtime.queryObjects`. Both build gates read the difference; its hashes before and after are in the report.

| Run | Where | What | Prediction |
|---|---|---|---|
| A1 | base, once | four opens, then the counts | contexts 4, canvases 4, listeners 4 |
| A2 | head, twice | the same | contexts 1, canvases 1, listeners 1 |
| A3 | base and head, once each, after the counts of A1 and A2 | the window is made larger; then the pixel ratio is changed through `Emulation.setDeviceMetricsOverride` and put back | the canvas's `width` and `height` change each time, by the same rule at both; the count of listeners stays as it was |
| A4 | head, development build, once | four opens as above, the counts, the change of size | 1, 1, 1, and the canvas follows |
| A5 | head, once each | `e2e:regression`, `e2e:reopen`, unedited | pass |

Every open must answer `admitted`, and the first pixels must be drawn before the next.

**The memory of the processes** may be printed beside A1 and A2 in the tester's report. It proves nothing here, it is not held against docs/08, and no figure of the machine's own memory enters the repository.

**Invalid, not failed:** a base that does not show 4, 4, 4. Then the instrument does not see the fault, and no count at the head is read.

**Stops, to the advisor:** a count at the head above 1; a living map that does not follow its size or its pixel ratio; an error in the log at a replacement; a failed suite; a need for a second product file, a string or a dependency.

**What the runs cannot show:** the installer's build; the file dialog; another system; when the collector acts without being forced; what happens when memory runs short; `Deck` objects, layers and rows; case 3.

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
2. A protected or private member of deck.gl or luma.gl used, or a cast that reaches one.
3. `destroy` called on a canvas that is still in the page.
4. `destroy` called before `finalize`.
5. A living map that no longer follows its size or its pixel ratio.
6. A rig whose listener count comes from anything but the installed library's own watchers.
7. A test edited that existed before.
8. A second product file, or a string of the app changed.
9. Memory figures offered as the proof, a claim of speed, or a figure of the machine's memory in the repository.
10. A base run that did not show the fault, passed over.
11. Case 3 left out of the comment.

## §9 Order and gates
**Place:** after the piece on a Cancel and a move has merged, and beside no other piece that changes the canvas file. The larger-map piece comes after this one (ADV-2026-12-26-19 item 6 expects it so).

**Steps.** 1. Two form gates, architect and reviewer; the reviewer reads facts 4 to 9 in the installed code. 2. The form to the advisor. 3. The form committed; the custodian fills the base line. 4. The worker reads §0 again there and writes the tests: R1, R2 and R3 red, R4 green. 5. The change and its comment; the whole shell suite green. 6. The mutations. 7. A1 to A5, by the tester. 8. Two build gates, each through §8 item by item. 9. Main taken in; a narrow read if a path was shared; a closing amendment of references.

**Operator:** no row; there is nothing to see.

**Posture**
- (a) docs/09: changes nothing.
- (b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.
- (c) The page's calls, its commands and `capabilities/`: changes nothing.

## §10 Amendments

(empty)

END FORM

Notes on Part A for the custodian (not part of the form):
- **The place:** I read it as you do. By its form, the piece on a Cancel touches the canvas file in one doc comment only, so the order avoids a conflict and is not a need of the design.
- **One precision against the reviewer's point 5:** a `Deck` finalized before its device exists does not reach `_setDevice` at all, because its loop returns once it finds itself stopped. The result is the same, and fact 8 says it.

# PART B

**The title**

```text
116. **Each time a file is opened in a window that already shows one, the app holds more memory than before.**
```

**The paragraph** (four spaces of indent, as the file's items have)

```text
    To meet this, open a file and then, without closing the app, open a file again in the same window. The map of the earlier file goes from the screen, but the part of the app that draws its window keeps much of the memory that map used. Every further open adds more: in the test runs, each added about as much as the one before. Nothing on the screen tells of it. Closing the app and starting it again frees the memory. This was seen on 2026-12-26 on Windows, with the same file opened eight times in one window on a development build, and eight times and then four times on a build made with the release settings and with the app's test hooks left in. In those runs a test hook opened the file, not the file dialog. By reading the code, the same happens when the next file is a different one, when a file is chosen in the dialog, and when a project is opened with Open project. Not tried: the build that the installer puts on a computer, a different file, the file dialog, and what happens when the computer runs short of memory.
```

**The source comment**, and the line before the item. The line at column 0 is needed because items 108 to 115 are not on this branch.

```text
<!-- A line at column 0, so that item 116 starts its own list and renders as 116 (as for item 42, PR #215 gate 1, D-2). -->
```

```text
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-26-19 (item 5) on the architect's draft (state/consults/2026-12-26-the-canvas-gives-its-memory-back-the-form-and-item-116-architect-draft.md, on main). By run: the growth, its even steps, the unchanged status line, and the low memory of a new start (state/consults/2026-12-26-the-memory-from-open-to-open-a-release-build-and-what-the-page-keeps-tester-report.md, and for the development build state/consults/2026-12-26-the-memory-of-the-app-from-open-to-open-tester-report.md, both on main). By reading alone: that a different file, the file dialog and Open project take the same path (WorkingCanvas is keyed on the dataset handle in App.tsx, and each open mints a new one). The holder is the map library's listener on the page's pixel ratio, one for each canvas. In the runs in which the window was reloaded before each open, these processes did not grow from open to open; the app's own process is item 100's subject. No number of bytes is given, on purpose. -->
```

If the advisor's fenced words differ from the draft's, the comment needs the sentence the other items carry: that the reviewer of the piece which entered them read the clauses.

**The clauses**

| Clause | What shows it | By |
|---|---|---|
| title: more memory at each open in a window that already shows a file | both web view processes higher at every point after the one before, in the release-build report's two lives and in R1 of the earlier report | run |
| open a file, then a file again, without closing | those lives: opens in one page, no reload | run |
| the map of the earlier file goes from the screen | `App.tsx` replaces the canvas by key | reading |
| the part of the app that draws its window | the renderer and graphics processes grew; the app's own process was "mixed" | run |
| keeps much of the memory that map used | a forced collection gave back almost nothing; memory fell once three listeners were taken away | run |
| each added about as much as the one before | the steps in the two release-build lives are near equal in both processes. R1's renderer steps are less even: its fourth is larger and its fifth smaller, though its graphics steps are even. The reviewer signs this from the tables, as ADV-2026-12-26-19 item 5 asks | run |
| nothing on the screen tells of it | the status bar was the same at every point after an open. That no other place tells of it is by reading | run and reading |
| closing and starting again frees it | the second life's point 0 was low again after the first life had ended high; the first life's graphics process no longer existed. The driver stopped the app; nobody closed the window by hand | run |
| the date, Windows, same file, eight on development, eight and four on release settings | the two reports | run |
| test hooks left in; a hook opened the file | the release-build report, "What the two lives do not show" | run |
| a different file, the dialog, Open project | the canvas is keyed on the handle, `DatasetHandle::mint` runs at each open, and `AdmissionPanel` gives every open to one `handleAdmitted` | reading |
| not tried: four things | the release-build report's own list; ADV-2026-12-26-19 item 2 | run |

**Against other text on the branch**
- **Item 100 with the sentence of ADV-2026-12-26-18:** no conflict. That sentence is on the app's own process, after reloads, on a development build. Item 116 is on the part that draws the window, with no reload. Item 116 leaves reloads out so that no reader takes a reload for the cure. Its title says "the app holds", which covers the whole program; the paragraph then names the part.
- **Item 98** ("opening the file again, loads the view from the start"), **items 4 and 10:** they speak of the view, the style and the project, not of memory. True beside it.
- **QUICKSTART.md**, "Opening another file keeps the style and ends Colour by", and its section on projects: true beside it. Neither says that an open frees anything.
- **The walkthrough:** its rows that open a second file, and its lines that hold the word "memory", say nothing of memory from open to open. The strings on "its memory limit for attributes" are about another limit. None reads untrue.
- I found no sentence of the human's that would read untrue.

# QUESTIONS FOR THE ADVISOR

1. **Case 3, the canvas gone before its device came: may it be left and named?** I recommend yes. No report shows it, it needs an open admitted inside a short gap, and it does not add up at each open. Closing it means a second callback and a deferred call, with a trap that would let a wrong version look right.
2. **May the new test import `@luma.gl/core`, which is installed but not named in `package.json`?** I recommend yes. It is the only way found for a test to hold the installed library's own code. Naming it would change a dependency file, which item 6 of the ruling excludes. The cost: if a later install stops placing it at the top level, the test fails to load. That failure is loud.
3. **May the driver of §5 stay outside the repository, with its hash and its difference in the report, as in the runs of record?** I recommend yes for this piece. The form asks for the run again after each bump of deck.gl or luma.gl; if you want that to be one command, a suite in `e2e/` is a piece of its own.

# WHAT WAS READ

**Whole:** ADV-2026-12-26-19 and -18; the three reports named in §0; the preregistration template; the form of the piece on a Cancel and a move (the model); docs/01. Of the libraries: `deck.js`, `layer-manager.js`, `typed-array-manager.js`, `canvas-surface` (code and types), `canvas-observer.js`, `canvas-context.js`, `webgl-device.js`, `webgl-adapter.js`, `webgl-canvas-context.js`, `animation-loop.js`, `is-browser.js`. Also `WorkingCanvas.stallObservation.test.tsx`, `vitest.config.ts`, and the shell's `package.json`.

**In part:** `WorkingCanvas.tsx` (its effects, to the end), `WorkingCanvas.wiring.test.tsx`, `App.tsx`, `e2e/lib.mjs`, `e2e/second-open.mjs`; ADR-010 (rules to its open point), ADR-011 (decision to consequences); on the branch, `KNOWN-LIMITATIONS.md` (the opening, items 1 to 6 and 97 to 107) and QUICKSTART.md (sections 2 to 7).

**By search only:** ADR-028 and the rest of `docs/adr/` for a canvas's end; docs/08 for memory; the branch's walkthrough for "memory" and for a second or other file; `AdmissionPanel.tsx`; `device.js` and its types; deck's attribute classes; the lockfile; the kernel for how a handle is minted; the shell's sources for page listeners.

**Not read:** the samplers' lines and the drivers beyond what the reports print; the walkthrough whole; `reopen.mjs` and `regression.mjs`; the architect's reading of that morning; the fixture code that makes file B beyond the line that names it. The library files were read in the branch checkout's install. Main's lockfile names the same versions, and I did not compare an install of main.

# DEPARTURES
1. The form has a fourth test (R4) and a case (12) for a map that lives on through a filter, beyond the brief's list.
2. Item 116 also names Open project, which the brief did not. It rests on reading; the reviewer may strike it without loss to the rest.
3. ADV-2026-12-26-19 was read from the copy in the work folder, since it is not in the main checkout I was given. Whether 116 is free was not checked; the ruling gives that to the custodian.
4. My session was compacted once. The library files were read before that; I read again afterwards the places in `deck.js`, `canvas-surface` and `canvas-observer.js` that facts 4 to 8 rest on. The parts of facts 4, 5 and 9 that lie in `webgl-device.js` and `webgl-adapter.js` stand on the first reading.

REPORT PATH: state/consults/2026-12-26-the-canvas-gives-its-memory-back-the-form-and-item-116-architect-draft.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. A draft: the form is not committed as a form before both form gates and the advisor have read it, and the words of item 116 are the advisor's to rule.**
