VERDICT: PASS WITH NOTES — the canvas gives its memory back, form gate, architect: blocking 5; corrections 14; an ADR note none; cases left 3, of them named 3; claims wider than their evidence 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read at: MAIN @ 32ce780dbc8553a1bd59bc504f419a428947c0db. The form is not committed and has no branch. I ran nothing; everything below is by reading.

## What blocks
Five pairs must be in before the commit. None touches the design.
- **A1, the driver cannot count what A1 to A4 predict (Evidence).** In the driver named in §5, the count of living listeners exists only inside the step that also takes them away. The other prints count contexts, canvases and sockets. The form drops that step and lists "two changes", so no listener count is left. A3 and A4 need further changes that it does not list.
- **A2, the listener count of A3 needs a second forced collection (Evidence).** After a change of ratio the library makes a new query with the same function. The driver notes both by weak reference, so the old query counts as living until it is collected. Without the collection, a sound head could show 2 and stop the piece.
- **A3, C1 is wider than its evidence (Correctness).** It says the page holds one canvas, with neither the collection nor case 3 in the sentence. Both are named elsewhere in the form.
- **A4, the rig contradicts §4.3 (Evidence).** §4.1 wants a set-up assertion that the listener stands before every unmount. In R3 that would catch MD in the set-up, which §4.3 forbids. In R2 it is the claim under test. R4 has no listener at all.
- **A5, the order is not the ruled one (Correctness).** ADV-2026-12-26-21 item 2 sets four relations; §9 has only the larger map. The line for later main-ins is missing.

## Answers

**1. The constitution.** Kept.
- docs/01: principle 7 and its canvas rule are not strained; the cleanup makes one more short synchronous call.
- ADR-010: rule 7 (failures stay observable) holds as long as nobody wraps the call to swallow an error (A14). The rules on frames, caches and ceilings are untouched.
- ADR-028 speaks of residency. I found nothing on the end of a canvas or a context.
- ADR-006: no operation class is involved.
- ADR-037 decides the end of a page, not of a canvas inside one.
- No dated note and no new ADR. ADR-011 is not cited as binding; the form says it binds nothing.

**2. Who owns what.**
- React owns the element, the component owns the `Deck`, and the `Deck` has luma.gl make the device and the context. Only the component learns that the canvas has gone, so the call is at the right place.
- After `finalize` no owner counts on the context: the `Deck` has dropped its link and its frame is cancelled.
- The mount effect is a `useEffect`, so at an unmount its cleanup runs after the element has left. `isConnected` is therefore a sound test. As a layout effect it would not be, and R1 would turn red.
- **One device on two canvases does not occur.** `WebGLDevice.createCanvasContext` throws, and a device is found again only through its own canvas's WebGL context. Two `Deck`s on one canvas do share a device, and the condition covers that. The form does not say the first part (A7).

**3. The dependence on the library.**
- It is held well: the versions are named, the rig runs the installed `CanvasContext`, the comment orders the run of §5 again after a version change, and block 2 bars protected members.
- What a later version would show:
  - `destroy` or `getDefaultCanvasContext` renamed: a type error.
  - `destroy` no longer takes the listener away: R1 red.
  - `finalize` begins to do it itself: harmless, since `destroy` acts once.
  - `Deck` no longer calls `onDeviceInitialized`: **silent in the unit tests**, because `Deck` is a stand-in. Only the run shows it, and §4.1 says so.
- No better public way was missed. `onBeforeRender` and `onAfterRender` also hand over the device, but later.

**4. The cases it leaves.** Three, all named: case 3, the moment of collection, and the app's own process.
- Case 3 may stay. It needs an open to be admitted between a mount and its device, it leaves one canvas without layers, and it does not grow with each open. No node is needed; the comment is enough.
- A graphics context lost before the canvas goes is missing from the table. It is handled, not left: `destroy` asks nothing of WebGL (A10).

**5. Tests and run as evidence.**
- C1 is wider by the two limits of A3. C2 is carried by A3 of the run and by R3. C3 is carried by R2; A4 of the run supports it only in part, because the real device is made later than strict mode's first cleanup.
- **The count answers item 6 of ADV-2026-12-26-19:** living contexts after four opens, at base and head, and no memory figure as proof. An invalid base stops the reading of the head, which is right.
- A base that does not follow the emulated ratio is not provided for (A12).
- A4 of the run has no base beside it. If its contexts exceed 1 while its listeners are 1, the holder is not this one but may be the development build itself. The stop to the advisor covers that.
- The replacement of the module by the development server is shown by no run (A13).

**6. The larger pieces.**
- **Several features:** its amendment 5 adds one small layer to the same `Deck`, a `layerFilter` and a `pointermove` listener on the canvas element. I found no second `Deck` or context. It edits the same `new Deck` block, so expect a text conflict at its main-in.
- **The covering piece's shell half:** changes functions outside the mount effect.
- **The larger map:** its draft edits no line of the canvas file. It relies on `onResize`, and so on the living context's watchers; C2 protects it.
- **The move after a Cancel in the first load:** its form says that the canvas does not change, so the two may run side by side.
- The cleanup constrains none of them. The main-in line was missing (A5).

**7. The human's three rules, and never blocking the canvas.** Not touched. No camera write, no control, no operation, no wait.

**8. Sizes and the block list.**
- Product sizes are in proportion. The tests' ceiling of 200 is tight but fair: the existing re-centring test has 222 lines for two tests. The hard stop of 250 leaves room.
- One block is missing: an error of the cleanup caught and dropped (A14).

**9. Posture.**
- (a) docs/09, opened: changes nothing.
- (b) ADR-019 (Proposed) and ADR-020 (Accepted), opened: changes nothing. No socket, ticket or origin is touched.
- (c) `capabilities/default.json`, opened: changes nothing. No command or permission is added.

## The pairs

**A1** — §5, the driver. BLOCKING
```
OLD
**Build:** the measure kind (`npm run build:measure`), at the base and at the head. **Driver:** a copy of the tester's driver of the release-build report (sha256 there 151c01221f2de48a0ce2802f719c1229059dbb0ff7264ecfdb46b5fdcb3a8d18), in its second life, with two changes: the opens are A, A, B, A, and no listener is taken away by hand. It notes each listener through a weak reference, opens through the hook `openPath`, forces a collection, rests 30 s and counts the living objects with `Runtime.queryObjects`. Both build gates read the difference; its hashes before and after are in the report.
```
```
NEW
**Build:** the measure kind (`npm run build:measure`), at the base and at the head. **Driver:** a copy of the tester's driver of the release-build report (sha256 there 151c01221f2de48a0ce2802f719c1229059dbb0ff7264ecfdb46b5fdcb3a8d18), in its second life. Beside the paths of the run it has these changes and no other: (1) the opens are A, A, B, A; (2) no listener is taken away by hand; (3) the living listeners are counted without being touched, after the forced collection and the rest, because that driver counts them only in the step that takes them away; (4) for A3 and A4, the changes of size and of the pixel ratio that the row names, with the canvas's `width` and `height` read before and after each; for A3 a second forced collection, rest and count follow; (5) for A4, the start of a development build instead of a program file. It notes each listener through a weak reference, opens through the hook `openPath`, forces a collection, rests 30 s and counts the living canvases and contexts with `Runtime.queryObjects`. Both build gates read the difference; its hashes before and after are in the report.
```

**A2** — §5, row A3. BLOCKING
```
OLD
| A3 | base and head, once each, after the counts of A1 and A2 | the window is made larger; then the pixel ratio is changed through `Emulation.setDeviceMetricsOverride` and put back | the canvas's `width` and `height` change each time, by the same rule at both; the count of listeners stays as it was |
```
```
NEW
| A3 | base and head, once each, after the counts of A1 and A2 | the window is made larger; then the pixel ratio is changed through `Emulation.setDeviceMetricsOverride` and put back | the canvas's `width` and `height`, read once a frame has followed, change each time, by the same rule at both; the count of listeners, taken after another forced collection, stays as it was (the library sets a new query after each change of the ratio, and the old one counts as living until it is collected) |
```

**A3** — §1, C1. BLOCKING
```
OLD
- **C1.** After a file is opened again in one window, by the same or by a different file, the page holds one canvas, one WebGL2 context and one listener: those of the map on the screen. *False if* a count at the head, after a forced collection, is above 1.
```
```
NEW
- **C1.** After a file is opened again in one window, by the same or by a different file, and once the browser has collected, the page holds one canvas, one WebGL2 context and one listener: those of the map on the screen. Case 3 of §2.2 is excepted. *False if* a count at the head, after a forced collection, is above 1.
```

**A4** — §4.1, the trap. BLOCKING
```
OLD
- **A trap.** Under the test runner the library takes itself to be outside a browser and makes no watchers. The rig sets `process.browser` to true for the file and restores it. Set-up lines assert that the listener stands before anything is unmounted, so a rig that watches nothing fails instead of passing.
```
```
NEW
- **A trap.** Under the test runner the library takes itself to be outside a browser and makes no watchers. The rig sets `process.browser` to true for the file and restores it. In R1 a set-up line asserts that the listener stands before the unmount. In R2 and R3 a standing listener is part of what the test itself asserts, so it is no set-up line there. A rig that watches nothing therefore fails R1, R2 and R3 instead of passing. R4 has no device and so no listener.
```

**A5** — §9, the place. BLOCKING
```
OLD
**Place:** after the piece on a Cancel and a move has merged, and beside no other piece that changes the canvas file. The larger-map piece comes after this one (ADV-2026-12-26-19 item 6 expects it so).
```
```
NEW
**Place** (ADV-2026-12-26-21 item 2): right after the piece on a Cancel and a move has merged, and beside no other piece that changes the canvas file. The piece on a move after a Cancel during the first load may be built beside it as long as that piece's form names no line of the canvas file; today that form says the canvas does not change. This piece comes before the covering piece's shell half, before the piece on several features takes main in again, and before the larger-map piece.

**For the main-in of each later piece that changes the canvas file:** the context is still taken in `onDeviceInitialized`; the destroy line still follows `deck.finalize()` under its condition; R1 to R4 pass unedited. A piece that adds a second `Deck` or a second canvas brings the same end for it.
```

**A6** — §0, fact 7; facts of the reviewer's point 5 that item 6 of ADV-2026-12-26-19 wants in the disclosure. NOT BLOCKING
```
OLD
7. `destroy` is public. It acts once (`destroyed` guards it), stops the watchers, clears a timer that has not fired, and drops the context's link to the device. After it, a late start or a late callback of an observer returns at once. It neither loses the WebGL context nor removes the canvas.
```
```
NEW
7. `destroy` is public. It acts once (`destroyed` guards it), stops the watchers, clears a timer that has not fired, and drops the context's link to the device. After it, a late start or a late callback of an observer returns at once. It neither loses the WebGL context nor removes the canvas. By reading, neither order of `destroy` and `Deck.finalize` throws, since `finalize` uses the `Deck`'s own device. On a `Deck` that lives on, a frame after `destroy` uses the framebuffer the context has cached; with none cached it throws. `Deck.setProps` with another device does not take the listener away.
```

**A7** — §0, fact 9. NOT BLOCKING
```
OLD
9. A second `Deck` on the same canvas is given the same device, and so the same context (`_reuseDevices`, set by `Deck`).
```
```
NEW
9. A second `Deck` on the same canvas is given the same device, and so the same context (`_reuseDevices`, set by `Deck`). Two canvases never share a device: a device is found again only through its own canvas's WebGL context, and `WebGLDevice.createCanvasContext` throws. So the end of the first canvas's context touches nothing of the second's.
```

**A8** — §2.1, why after `finalize`. NOT BLOCKING
```
OLD
**Why after `finalize`.** A `Deck` that still draws can ask its context for a framebuffer. After `finalize` no frame is due, so none can meet a destroyed context.
```
```
NEW
**Why after `finalize`.** The map ends before its context does. Today either order would do: inside one synchronous cleanup no frame can fall between the two calls. But a `Deck` that still draws can meet a destroyed context and throw (fact 7), and after `finalize` no frame is due.
```

**A9** — §2.1, why the condition. NOT BLOCKING
```
OLD
**Why only when the canvas has left the page.** React runs this cleanup after it has taken the element out. In strict mode's first cleanup, and when the development server replaces the module, the element stays, and the next `Deck` on it is given the same context (fact 9). Destroying it there would stop the living map from following its size.
```
```
NEW
**Why only when the canvas has left the page.** The mount effect is a `useEffect`, so at an unmount React runs its cleanup after it has taken the element out; R1 rests on this with the real React. When the development server replaces the module, the element stays, and the next `Deck` on it is given the same context (fact 9). Destroying it there would stop the living map from following its size. In strict mode's first cleanup the element stays too. The library makes its device asynchronously, later than that cleanup, so today there is no context to destroy yet; R2 hands the device over at once and so holds the condition for that case as well.
```

**A10** — §2.2, one row more. NOT BLOCKING
```
OLD
| 12 | the map lives on through a pan, a filter, a style or a change of size | no cleanup runs, no call is made; its watchers stand |
```
```
NEW
| 12 | the map lives on through a pan, a filter, a style or a change of size | no cleanup runs, no call is made; its watchers stand |
| 13 | the graphics context was lost before the canvas goes | as 1; by reading, `destroy` asks nothing of WebGL. No test and no run |
```

**A11** — §5, between two opens. A measure build has no reading of pixels. NOT BLOCKING
```
OLD
Every open must answer `admitted`, and the first pixels must be drawn before the next.
```
```
NEW
Every open must answer `admitted`. Before the next open the status line must say that features are shown, and the driver's own quiet wait must have ended; the report says whether by quiet or by its time limit. Pixels are not read: the hook `capturePixels` is registered on development builds only.
```

**A12** — §5, invalid. NOT BLOCKING
```
OLD
**Invalid, not failed:** a base that does not show 4, 4, 4. Then the instrument does not see the fault, and no count at the head is read.
```
```
NEW
**Invalid, not failed:** a base that does not show 4, 4, 4. Then the instrument does not see the fault, and no count at the head is read. Likewise a base whose canvas does not follow the change of size or of the ratio in A3: then that change says nothing about the head, and C2 stays unproven until another way to make it is found.
```

**A13** — §5, what the runs cannot show. NOT BLOCKING
```
OLD
**What the runs cannot show:** the installer's build; the file dialog; another system; when the collector acts without being forced; what happens when memory runs short; `Deck` objects, layers and rows; case 3.
```
```
NEW
**What the runs cannot show:** the installer's build; the file dialog; another system; when the collector acts without being forced; what happens when memory runs short; `Deck` objects, layers and rows; cases 3, 6 and 13.
```

**A14** — §8, one block more. NOT BLOCKING
```
OLD
11. Case 3 left out of the comment.
```
```
NEW
11. Case 3 left out of the comment.
12. An error of the cleanup caught and dropped (ADR-010 rule 7).
```

## For the advisor
1. The five blocking pairs, none a redesign. A5 only writes ADV-2026-12-26-21 item 2 into the form.
2. Case 3 without a node: I find that right.
3. After a later version of the map library, a `Deck` that no longer hands over its device would bring the leak back with green unit tests. The guard is the comment that orders the run again. The canvas file already guards its drag behaviour the same way. I propose nothing more.

## Files read
- The form, whole; ruling-21, whole; ruling-19, for its items 6 and 8.
- MAIN: docs/01, 02, 08, 09 and the template, whole; ADR-010 and ADR-011, whole; ADR-006 (first 50 lines), ADR-019 and ADR-020 (first 70 lines each), ADR-037 (first 80), ADR-028 (first 130, the rest by search).
- `WorkingCanvas.tsx`, all but the lines from 1619 to 1859; `App.tsx` around the mount; `bootstrap.tsx`, `package.json` and `capabilities/default.json`; the re-centring test in part, and the other tests by search for their stand-ins.
- The two reports of 2026-12-26. The five nodes in PLAN.yaml. By search: the three later forms and the larger map's draft.
- Installed: `canvas-surface`, `canvas-observer`, `canvas-context`, `webgl-device`, `webgl-canvas-context`, `webgl-adapter`, `animation-loop`, `deck`, and `is-browser` of `@probe.gl/env`. The callers of `destroy` were searched in luma.gl's shipped sources: one on a canvas context, in the constructor of `WebGLDevice`, as fact 5 says.

## Not read
- The rest of ADR-019, 020, 028 and 037; the later forms whole; the driver itself, of which I saw only the difference printed in the tester's report; the reviewer's gate of this form.

## Departures
- The larger map has no committed form, so I searched its draft in MAIN's `state/drafts`.
- `is-browser` lies outside the two library folders you named. I opened it to check the trap of §4.1.
- Some of my searches over the libraries' built files found nothing, although reading shows the words there. I drew no conclusion from them and used the shipped sources and direct reading.
- One read of PLAN.yaml came back as too long and was asked again in smaller parts. That was a size limit, not a refusal.

REPORT PATH: state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-form-gate-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged.**
