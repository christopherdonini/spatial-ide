VERDICT: PASS WITH NOTES — the canvas gives its memory back, form gate, reviewer: blocking 2 (words and the run's description, both cured by pairs R10, R11, R15, R16; no redesign); corrections 16; facts right 9 of 9; orders right 12 of 12, an order missing 4, a living map harmed 0, a canvas still kept 2, of them named 1; tests that hold 4 of 4; mutations red as named 4 of 5; item 116 clauses true 23 of 26, a neighbour untrue 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form.md and item116.md against main at 32ce780dbc8553a1bd59bc504f419a428947c0db and the branch at bad0096c2fe36a06fbbfd59cecf48e741f650b39

Every outcome named here is a PREDICTION from reading, except what the two testers' reports show: the growth, 4 contexts to 1 after the listeners were taken away, the status line, the steps. I ran three small scripts: steps from the filed tables, the installed TypeScript on the snippet in memory, and the check of the pairs. Both input hashes were right at the start and at the end.

## What blocks

1. **Evidence, form §5 (R10, R11).** As written, the run cannot give the listener count it is judged by.
   - In the tester's driver, one function both counts the listeners and removes them. "No listener is taken away by hand" therefore also removes the count.
   - The driver has no A3 step, no development launch and no check of drawing, so "with two changes" is not true.
   - In A3, each change of the pixel ratio makes a new query. The driver counts the old one as living until it is collected. Without one more collection, a correct repair reads above 1, which is a stop.
2. **Correctness, item 116 (R15, R16).** "Each added about as much as the one before" is said of all the test runs. It is not borne for the development build it names. Step ratios for both web view processes together:

| Run | Ratios of each step to the one before |
|---|---|
| release settings, eight opens | 0.91 to 1.08 |
| release settings, four opens | 0.87 to 1.03 |
| development build, eight opens | 0.70 to 1.20 (renderer alone 0.58 to 1.36) |

These are not the human's words, so under AUTONOMY §31 they are applied without a re-gate.

## A. The form

**1. Facts.** All nine are right in the installed code. By the two lockfiles, version and integrity are the same on main and the branch.
- **Taking the listener away:** `CanvasObserver.stop`, in `@luma.gl/core` 9.3.6, `canvas-observer.js`. It is reached by `_stopObservers`, and that by `destroy` (`canvas-surface.js`). The one library caller of `destroy` is the `WebGLDevice` constructor (`webgl-device.js`), for the spare context.
- **What else `destroy` does:** it sets `destroyed`, clears the timers, disconnects both observers and nulls the context's `device`.
- **What `deck.finalize` leaves** (`@deck.gl/core` 9.3.9, `deck.js`): the watchers, the context, `Deck.device` and the props.

**2. The change.**
- **Order in React: settled for this kind of effect.** In `react-dom.development.js` 18.3.1, `commitMutationEffects` removes the element. `flushPassiveEffectsImpl` then runs the `useEffect` cleanup. This is the same path at a change of key and at an unmount.
- **Strict mode:** `commitDoubleInvokeEffectsInDEV` runs the cleanup with the element in place.
- **A `useLayoutEffect`** would be cleaned up before the removal, and the condition would then never hold (R3).
- **Not read:** the minified production file. Run A2 covers it.
- **Public names only: yes.** They are `onDeviceInitialized`, `getDefaultCanvasContext` and `destroy`. The snippet type-checks with 0 diagnostics.
- **`destroy` cannot throw,** by reading, so `deckRef` is still cleared.
- **The order with `finalize` is right.** The other order would do no harm today: `finalize` uses the Deck's device, not the context's, and no frame falls inside one cleanup. The form's order is the safer one.

**3. Orders.** All twelve rows are right.
- **Missing, all harmless:**
  - an open that is refused or cancelled: the old canvas stays, since `admitted` changes only on success;
  - a lost graphics context;
  - a change of the display scale under way;
  - the window's own reload.

  R4 and R5 add them. An open of the same file is row 1, by fact 1.
- **A living map harmed: none found.** I looked at the shared device in strict mode, a late device, a replaced module, a lost context and a refused open.
- **Orders that still keep a canvas: two.**
  - Case 3, named in the form.
  - A `finalize` that throws, not named. `LayerManager._finalizeLayer` hands the error to the app's `onError`, which throws again, so the destroy is not reached. The base leaks there too. R6 names it.
- **Case 3's reasoning is right.** `_refreshDevicePixelRatio` sets the listener after the callback, with no second look at `_started`.

**4. Tests.**
- **All four scenes can be built.** The container must be attached to the document, as the existing canvas tests do. R1, R2 and R3 are red on the base for the reason given, and R4 is green.
- **They hold the installed `destroy`.** A version that empties or renames it turns R1 red.
- **Mutations:** MA, MB, MC and ME turn exactly the named tests red. MD also turns R2 and R1 red (R7, R8).
- **MA stops at the type check** under `npm test`: TS6133, shown with the installed TypeScript 5.6.3 on the snippet (R9).
- **Existing tests:** none should turn red. No stand-in for `Deck` in the shell's tests calls `onDeviceInitialized`, and nothing in `src` or `e2e` names the context.
- **§8 item 2 as written forbids the form's own rig** (R13).

**5. Runs.**
- **Decidable once R10 to R12 are in.** "First pixels drawn" has no print in the driver, so R12 uses a hook the app already has.
- **The count changes nothing it counts.** The driver uses weak references and releases each object group.
- **Held or not yet collected:** told apart by the contrast, not by one count. In the run of record a forced collection left 4. After the removal, the same collection left 1.
- **A4 has no base of its own.** A count above 1 there is a stop, not proof that the repair failed.
- **No figure stands** as a claim of speed or against docs/08.

**6. §7.** I count five lines of code against six expected. The comment has much to say, and 24 holds it. The test file is likely nearer 200 than 140, inside the stop.

**7. Words.**
- The proposed comment is true once R3 is in.
- No passage of ADR-010, ADR-028, `KNOWN-LIMITATIONS.md` or the walkthrough on main becomes untrue, by search.
- C1 needs its two exceptions (R2).

**8. Place.** The form leaves out most of ADV-2026-12-26-21 item 2 and what later pieces take over (R1, R14). The piece on a Cancel and a move changes one comment line of the canvas file, at f51c9b690. No meeting with the mount effect.

**9. Posture.** Each text opened by headings and search, not whole.
- (a) docs/09: changes nothing.
- (b) ADR-019 and ADR-020: changes nothing.
- (c) `capabilities/default.json` and the page's calls: changes nothing.

**10. The three questions.**
- **Case 3 left and named: yes.** The canvas must go within the moments between its mount and its device, and the open buttons are disabled during an open. The cure is more code than the fault earns.
- **Import of `@luma.gl/core`: yes.** The lockfile puts one copy at the top, the one deck uses. Naming it in `package.json` would be a dependency change, which the ruling forbids.
- **Driver outside the repository: yes,** if the report prints its whole difference as well as both hashes. A hash alone cannot be read by a gate.

## B. Item 116

| Clause | Standing | Shown by |
|---|---|---|
| Title | true | run, to eight opens; reading beyond |
| Open a file, then again in the same window | true | run |
| The earlier map goes from the screen | true | code: key on the dataset handle |
| The part that draws the window keeps much of that memory | true | run: the fall when the listeners went |
| Every further open adds more | true | run: every step positive |
| Each about as much as the one before | **untrue** as said of all runs | tables above; words in R15 |
| Nothing on the screen tells of it | true | run: same status line each time; no code says it |
| Closing and starting again frees the memory | true | run: the next life began low, and the old graphics process was gone |
| 2026-12-26, Windows, same file, eight times, development build | true | the development report |
| Eight and then four, release settings, test hooks in | true, but can be read as twelve in one window | the release report; R15 parts them |
| A test hook opened the file, not the dialog | true | both reports |
| By reading, a different file | true | code |
| By reading, the file dialog | true | code: the same `runAdmitPath` |
| By reading, Open project | true | code: `handleReopened` calls `handleAdmitted` |
| Not tried: the list | true, but Open project is missing | both reports; R15 adds it |
| Comment: the advisor's wording, the ruling | true | ADV-2026-12-26-19 item 5 |
| Comment: the architect's draft, on main | **not borne yet**: no such file at 32ce780d | the custodian files it before the item lands |
| Comment: by run, the growth | true | both reports |
| Comment: its even steps | **untrue** for the development build | R16 |
| Comment: unchanged status line | true | both reports |
| Comment: low memory of a new start | true | point 0 of each life |
| Comment: the same path, by reading | true | code |
| Comment: the holder, one for each canvas | true | the release report |
| Comment: no growth in the reload runs | true; "these processes" named no process | the development report; R16 |
| Comment: the app's own process is item 100's subject | true once the sentence of ADV-2026-12-26-18 is on the branch | that ruling |
| Comment: no number of bytes | true | the text |

- **Closing frees the memory:** borne by both reports. The driver stopped the app; no person closed it.
- **How many opens bear the steps:** seven further opens in one life and three in another, on the release settings. On the development build of the branch, seven in one life.
- **Since the runs:** from 18036c1e to bad0096c, the canvas file and the open path did not change. `App.tsx` changed by a few lines.
- **No number of bytes,** no name from the code in the title or paragraph, nothing on a lost window.
- **Beside it:** no sentence of another item, of QUICKSTART.md or of the walkthrough on the branch reads untrue. Item 100 with its new sentence agrees: it speaks of the app's own process after reloads, and 116 of the window's part without them. By its comment, item 100 is the advisor's wording.

## The pairs

Output of `D:/wt-data/canvasfree-1226/r/r-03-pairs.mjs`: each of the 16 OLD lines "stands 1 time(s), named once true"; "PAIRS OK 16". With all pairs, form.md is 23709 bytes, sha256 ad3bc478c39ec91c00fccb1b67e679d2652a8397335abe34fdea8a632dd9ab67, and item116.md is 2688 bytes, sha256 db20a2ce0a18bb715b19d64a5cb4c27d76a86794ea5a29bf8e1eac7f390510ab.

**R1** form.md, §0, Authority. NOT BLOCKING
OLD
```
**Authority.** ADV-2026-12-26-19 items 1, 2 and 6: the grade S2, class (b), full form, four gates, the proof by counts. docs/01 principle 7 and its derived rule on the canvas are the nearest rules; none of their terms changes.
```
NEW
```
**Authority.** ADV-2026-12-26-19 items 1, 2 and 6: the grade S2, class (b), full form, four gates, the proof by counts. ADV-2026-12-26-21 item 2: its place. docs/01 principle 7 and its derived rule on the canvas are the nearest rules; none of their terms changes.
```
**R2** form.md, §1, C1. NOT BLOCKING
OLD
```
- **C1.** After a file is opened again in one window, by the same or by a different file, the page holds one canvas, one WebGL2 context and one listener: those of the map on the screen. *False if* a count at the head, after a forced collection, is above 1.
```
NEW
```
- **C1.** After a file is opened again in one window, by the same or by a different file, the page holds one canvas, one WebGL2 context and one listener: those of the map on the screen; the two cases named in §2.3 apart. *False if* a count at the head, after a forced collection, is above 1.
```
**R3** form.md, §2.1, the condition. NOT BLOCKING
OLD
```
**Why only when the canvas has left the page.** React runs this cleanup after it has taken the element out. In strict mode's first cleanup, and when the development server replaces the module, the element stays, and the next `Deck` on it is given the same context (fact 9). Destroying it there would stop the living map from following its size.
```
NEW
```
**Why only when the canvas has left the page.** React runs the cleanup of a `useEffect` after it has taken the element out (react-dom 18.3.1: the removal is in the commit's mutation phase, the cleanup in the flush of passive effects after it). The cleanup of a `useLayoutEffect` would run before, so the comment says that this stays a `useEffect`. In strict mode's first cleanup, and when the development server replaces the module, the element stays, and the next `Deck` on it is given the same context (fact 9). Destroying it there would stop the living map from following its size.
```
**R4** form.md, §2.2, row 11. NOT BLOCKING
OLD
```
| 11 | a change of size is under way | the observers are disconnected; a callback already due returns, since the context is destroyed |
```
NEW
```
| 11 | a change of size or of the display scale is under way | the observers are disconnected and the listener is taken away; a callback already due returns, since the context is destroyed |
```
**R5** form.md, §2.2, row 12 and two new rows. NOT BLOCKING
OLD
```
| 12 | the map lives on through a pan, a filter, a style or a change of size | no cleanup runs, no call is made; its watchers stand |
```
NEW
```
| 12 | the map lives on through a pan, a filter, a style, a change of size, or an open that is refused or cancelled | no cleanup runs, no call is made; its watchers stand |
| 13 | the graphics context was lost before the canvas goes | as 1: the listener does not depend on the context, and `destroy` does not touch it |
| 14 | the window is reloaded | no cleanup is needed: the page goes with all it held |
```
**R6** form.md, §2.3, one case more. NOT BLOCKING
OLD
```
- **When the memory comes back** is the browser's to decide.
```
NEW
```
- **A `finalize` that throws.** An error while a layer is taken down reaches the app's own `onError`, which throws it again; `finalize` ends there and the `destroy` after it is not reached. That canvas stays held, as it does today. By reading; no run has shown it.
- **When the memory comes back** is the browser's to decide.
```
**R7** form.md, §4.2, row R2. NOT BLOCKING
OLD
```
| `canvas release, R2: an effect that runs again on the same canvas keeps the listener, and the real unmount takes it away` | in strict mode, with a device handed over at once: one listener after the second effect, none after the unmount | red, by its second half | MA, MB |
```
NEW
```
| `canvas release, R2: an effect that runs again on the same canvas keeps the listener, and the real unmount takes it away` | in strict mode, with a device handed over at once: one listener after the second effect, none after the unmount | red, by its second half | MA, MB, MD |
```
**R8** form.md, §4.3, MD. NOT BLOCKING
OLD
```
- **MD:** `canvasContext.destroy()` added in `onDeviceInitialized`. Red: R3, by the change that does not arrive.
```
NEW
```
- **MD:** `canvasContext.destroy()` added in `onDeviceInitialized`. Red: R3, by the change that does not arrive. R2 turns red too, by its first half, and R1 by its set-up line.
```
**R9** form.md, §4.3, how a mutation is run. NOT BLOCKING
OLD
```
In R3 the set-up line asserts only that two devices were handed over, so that MD is not caught by the set-up. Each mutation is made, run, seen red by an assertion that is not a set-up line, recorded with its message, its changed line and the commit, and taken back. A mutation that stays green stops the piece.
```
NEW
```
In R3 the set-up line asserts only that two devices were handed over, so that MD is not caught by the set-up. The mutations are run with vitest alone, since `npm test` type-checks first and stops at MA, which leaves the variable written and never read. Each mutation is made, run, seen red by an assertion that is not a set-up line, recorded with its message, its changed line and the commit, and taken back. A mutation that stays green stops the piece.
```
**R10** form.md, §5, Driver. BLOCKING
OLD
```
**Build:** the measure kind (`npm run build:measure`), at the base and at the head. **Driver:** a copy of the tester's driver of the release-build report (sha256 there 151c01221f2de48a0ce2802f719c1229059dbb0ff7264ecfdb46b5fdcb3a8d18), in its second life, with two changes: the opens are A, A, B, A, and no listener is taken away by hand. It notes each listener through a weak reference, opens through the hook `openPath`, forces a collection, rests 30 s and counts the living objects with `Runtime.queryObjects`. Both build gates read the difference; its hashes before and after are in the report.
```
NEW
```
**Build:** the measure kind (`npm run build:measure`), at the base and at the head. **Driver:** a copy of the tester's driver of the release-build report (sha256 there 151c01221f2de48a0ce2802f719c1229059dbb0ff7264ecfdb46b5fdcb3a8d18), in its second life, with these changes: the opens are A, A, B, A; no listener is taken away by hand, and the living listeners are counted by a print of its own that removes nothing (in the tester's driver the count and the removal are one function); the step of A3; for A4 the launch of the development build; the count of features after each open; the page's errors; its paths and run names. It notes each listener through a weak reference, opens through the hook `openPath`, forces a collection, rests 30 s and counts the living objects with `Runtime.queryObjects`. Both build gates read the difference; its hashes before and after are in the report.
```
**R11** form.md, §5, row A3. BLOCKING
OLD
```
| A3 | base and head, once each, after the counts of A1 and A2 | the window is made larger; then the pixel ratio is changed through `Emulation.setDeviceMetricsOverride` and put back | the canvas's `width` and `height` change each time, by the same rule at both; the count of listeners stays as it was |
```
NEW
```
| A3 | base and head, once each, after the counts of A1 and A2 | the window is made larger (`Browser.setWindowBounds`, as `e2e/selection.mjs` does); then the pixel ratio is changed through `Emulation.setDeviceMetricsOverride` and put back | the canvas's `width` and `height` change each time, by the same rule at both; the count of listeners, taken after one more forced collection and rest, stays as it was: each change of the ratio makes a new query, and the old one counts as living until it is collected |
```
**R12** form.md, §5, when an open counts. NOT BLOCKING
OLD
```
Every open must answer `admitted`, and the first pixels must be drawn before the next.
```
NEW
```
Every open must answer `admitted`, and before the next the hook `residentCounts` must answer more than 0 features and the rest must have ended.
```
**R13** form.md, §8, item 2. NOT BLOCKING
OLD
```
2. A protected or private member of deck.gl or luma.gl used, or a cast that reaches one.
```
NEW
```
2. A protected or private member of deck.gl or luma.gl used, or a cast that reaches one, in product code. In the test: anything of that kind beyond the abstract members the subclass must fill in and `_startObservers`, which the types show as public.
```
**R14** form.md, §9, Place. NOT BLOCKING
OLD
```
**Place:** after the piece on a Cancel and a move has merged, and beside no other piece that changes the canvas file. The larger-map piece comes after this one (ADV-2026-12-26-19 item 6 expects it so).
```
NEW
```
**Place:** after the piece on a Cancel and a move has merged, and beside no other piece that changes the canvas file. By ADV-2026-12-26-21 item 2 it may be built beside the piece on a move after a Cancel during the first load, as long as that piece's form names no line of the canvas file, and it comes before the covering piece's shell half, before the piece on several features takes main in again, and before the larger map. Each of those keeps, at its main-in, the places of §2.1 and their comment, and runs R1 to R4; one that makes a second `Deck`, or moves the mount effect, says in its form what becomes of the canvas's end.
```
**R15** item116.md, the paragraph. BLOCKING
OLD
```
    To meet this, open a file and then, without closing the app, open a file again in the same window. The map of the earlier file goes from the screen, but the part of the app that draws its window keeps much of the memory that map used. Every further open adds more: in the test runs, each added about as much as the one before. Nothing on the screen tells of it. Closing the app and starting it again frees the memory. This was seen on 2026-12-26 on Windows, with the same file opened eight times in one window on a development build, and eight times and then four times on a build made with the release settings and with the app's test hooks left in. In those runs a test hook opened the file, not the file dialog. By reading the code, the same happens when the next file is a different one, when a file is chosen in the dialog, and when a project is opened with Open project. Not tried: the build that the installer puts on a computer, a different file, the file dialog, and what happens when the computer runs short of memory.
```
NEW
```
    To meet this, open a file and then, without closing the app, open a file again in the same window. The map of the earlier file goes from the screen, but the part of the app that draws its window keeps much of the memory that map used. In the test runs, of up to eight opens in one window, every further open added more: on a build made with the release settings about as much as the one before, on a development build in less even steps. Nothing on the screen tells of it. Closing the app and starting it again frees the memory. This was seen on 2026-12-26 on Windows, with the same file each time: opened eight times on the development build, and, on the build made with the release settings, which had the app's test hooks left in, eight times in one run of the app and four times in another. In those runs a test hook opened the file, not the file dialog. By reading the code, the same happens when the next file is a different one, when a file is chosen in the dialog, and when a project is opened with Open project. Not tried: the build that the installer puts on a computer, a different file, the file dialog, Open project, and what happens when the computer runs short of memory.
```
**R16** item116.md, the source comment. BLOCKING
OLD
```
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-26-19 (item 5) on the architect's draft (state/consults/2026-12-26-the-canvas-gives-its-memory-back-the-form-and-item-116-architect-draft.md, on main). By run: the growth, its even steps, the unchanged status line, and the low memory of a new start (state/consults/2026-12-26-the-memory-from-open-to-open-a-release-build-and-what-the-page-keeps-tester-report.md, and for the development build state/consults/2026-12-26-the-memory-of-the-app-from-open-to-open-tester-report.md, both on main). By reading alone: that a different file, the file dialog and Open project take the same path (WorkingCanvas is keyed on the dataset handle in App.tsx, and each open mints a new one). The holder is the map library's listener on the page's pixel ratio, one for each canvas. In the runs in which the window was reloaded before each open, these processes did not grow from open to open; the app's own process is item 100's subject. No number of bytes is given, on purpose. -->
```
NEW
```
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-26-19 (item 5) on the architect's draft (state/consults/2026-12-26-the-canvas-gives-its-memory-back-the-form-and-item-116-architect-draft.md, on main) with the reviewer's change of words. By run, on builds of release/v0.2 at 18036c1e: the growth of the web view's two processes, its steps (even on the release settings, less even on the development build), the unchanged status line, and the low memory of a new start (state/consults/2026-12-26-the-memory-from-open-to-open-a-release-build-and-what-the-page-keeps-tester-report.md, and for the development build state/consults/2026-12-26-the-memory-of-the-app-from-open-to-open-tester-report.md, both on main). By reading alone: that a different file, the file dialog and Open project take the same path (WorkingCanvas is keyed on the dataset handle in App.tsx, and each open mints a new one). The holder is the map library's listener on the page's pixel ratio, one for each canvas. In the runs in which the window was reloaded before each open, the web view's processes did not grow from open to open; the app's own process is item 100's subject. No number of bytes is given, on purpose. -->
```

## To the advisor

1. The three questions of point 10: my word is yes to each, the third with the driver's whole difference printed.
2. Item 116: I sign "about as much as the one before" for the release settings only. R15 and R16 are the words to fence.
3. Item 116 and the sentence of ADV-2026-12-26-18 go onto the branch together, or the comment's word on item 100 is early. The architect's draft must be on main first.
4. A `finalize` that throws keeps its canvas. I name it (R6) and ask for no code.

## Read

- **Inputs:** both texts and both rulings whole; the three reports (long lines cut); ADV-2026-12-26-18.
- **App:** the canvas file's effects, parts of `App.tsx`, `AdmissionPanel.tsx` and `bootstrap.tsx` on main and the branch, the stand-ins in the shell's tests, `package.json`, the test configuration, parts of `e2e/selection.mjs`.
- **Libraries:** `canvas-observer.js`, `canvas-surface.js`, `canvas-context.js`, `webgl-adapter.js`, `webgl-canvas-context.js`, `create-browser-context.js` and `animation-loop.js` (nearly whole); `webgl-device.js` and `deck.js` to the parts used; parts of `layer-manager.js`, `layer.js`, `typed-array-manager.js`, `react-dom.development.js` and the type files.
- **Rules:** the template's full form, AUTONOMY sections 21 (in part) and 31.

**Not read:** the kernel's minting of the handle (taken from the filed reading), React's production file, the samplers' lines, the later pieces' forms, the old session's code whole.

**Departures:** I read the driver and one run log of the tester in D:/wt-data/memrun2-1226/t, which the brief does not name. D:/wt/ob-build-1226 stood at an older commit of main, so I read that piece from its branch. My folder holds three scripts and `pairs.md`.

REPORT PATH: state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-form-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it. The sixteen pairs are copied from the reviewer's own file of pairs, which the report repeats; the custodian applied them by script, and both texts have the byte counts and hashes that the report names.**
