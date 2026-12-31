VERDICT: PASS WITH NOTES — the canvas gives its memory back at 6906e8d86, architect: beyond the approved piece nothing; cases as the table 14 of 14; orders in which a living map loses its watchers, or a gone canvas stays held 0; the seven places hold 7 of 7, the custodian's three changes 3 of 3; claims that may be said 3 of 3; the driver changed only as listed yes; the three clauses signed 3 of 3; a way to change the ratio yes; the 404 from this change no; an ADR line owed no; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/the-canvas-gives-its-memory-back @ 6906e8d86bfb87943cae9da29b32c915c98d6af3, from main 875eae48301cd4057a6c2ba728810f48991da146. I read; I ran nothing. Everything not marked as a quotation is paraphrase.

## 1. Beyond the approved piece
Nothing. The range is two files in the canvas's folder.
- `WorkingCanvas.tsx`: 12 lines added, none removed; 5 of code, 7 of comment.
- `WorkingCanvas.release.test.tsx`: new, 186 lines.

Both are inside §7's ceilings. The product lines are the three places of §2.1: the variable `canvasContext`, the property `onDeviceInitialized`, and the conditional `destroy` in the cleanup. No string, command, field, permission, dependency, import or wire is touched, and no second product file. The product code uses `onDeviceInitialized`, `getDefaultCanvasContext` and `destroy`, all public. The older cast to `layerManager` in the development-only `capturePixels` is not in this range.

## 2. The change at HEAD
- **The variable:** as §2.1 writes it, a local of the mount effect.
- **`onDeviceInitialized`:** as written. `Deck._setDevice` calls it after the Deck has taken the device's context.
- **The cleanup:** as written: `deck.finalize()`, then `if (!canvas.isConnected) canvasContext?.destroy();`, then `deckRef.current = null`.
- It is still a `useEffect` with empty dependencies. The order and the condition are right.

**The comment** carries all seven things §2.1 asks for: what holds the canvas; why the condition; that it stays a `useEffect`; that the call comes after `finalize`; case 3; the versions; the run to repeat. Each sentence is true by my reading:
- *What holds the canvas:* `CanvasObserver` sets the `matchMedia` listener. `Deck.finalize` does not call `destroy` on the context, and only `CanvasSurface.destroy` reaches `CanvasObserver.stop`.
- *Order:* `_getCurrentFramebuffer` in `webgl-canvas-context.js` builds a framebuffer from `this.device`, which is null after `destroy`. So a Deck that still draws, with none cached, throws.
- *Same element, same context:* `Deck._createDevice` sets `_reuseDevices`, and the `WebGLDevice` constructor then returns the existing device.
- *`useEffect`:* in react-dom 18.3.1 `commitRootImpl` calls `commitMutationEffects`, which takes the element out. `flushPassiveEffectsImpl` calls `commitPassiveUnmountEffects` after that. Layout cleanups run inside the mutation phase.
- *Case 3:* true, with one narrow gap; see finding D-1.

## 3. The cases

| # | As the table | The symbol that shows it |
|---|---|---|
| 1 | yes | the canvas is keyed on `admitted.dataset` in `App.tsx`; cleanup; `CanvasSurface.destroy` |
| 2 | yes | the same cleanup |
| 3 | yes | `canvasContext` is null; `Deck._setDevice` returns early once `animationLoop` is null, so no callback comes |
| 4 | yes | `CanvasObserver.stop` clears the zero-delay timer |
| 5 | yes | `commitDoubleInvokeEffectsInDEV` keeps the element, so `isConnected` is true; the second Deck is given the same device and calls back into the second effect |
| 6 | yes | as 5, by reading |
| 7 | yes | `onError` logs and throws; `_startObservers` is the constructor's last act, so nothing was started |
| 8 | yes | `destroyed` is tested first in `CanvasSurface.destroy` |
| 9 | yes | `finalize` stops the loop: `stop` cancels the frame and `_animationFrame` returns when not running |
| 10 | yes | the re-pick and the coalesced render are cancelled in effects declared earlier in the file |
| 11 | yes | `_handleResize`, `_handleIntersection` and `_observeDevicePixelRatio` return once destroyed |
| 12 | yes | no dependency re-runs the effect; a refused or cancelled open does not change the key |
| 13 | yes | `destroy` calls nothing of WebGL |
| 14 | yes | the page goes |

**My own orders**
- **Two opens so close that the second canvas is made before the first one's device comes.** The first canvas is case 3. The second has its own WebGL context and device and is not touched.
- **A cleanup while the library still makes its device.** Case 3. Nothing is thrown.
- **A canvas moved within the page.** No code does it. If it happened, no cleanup would run and the watchers would stand. The condition reads the page and not a parent, so a move alone never satisfies it.
- **An error thrown by the mount effect after the Deck was made.** Nothing there can throw: only `deckRef.current = deck` stands between the constructor and the returned cleanup. An error in a later effect finds this cleanup recorded. An error inside the `Deck` constructor leaves no cleanup, as at the base. The shell has no error boundary, so the whole tree would go and no further open could follow.
- **The canvas taken away while a load runs.** Later batches and renders find `deckRef` null. The context ends as in case 1.
- **A device reaching the animation loop after `stop`** (deck's own bundle). The loop's `_initialize` runs before its own running test and reads the context's buffer size. The context can be destroyed only after `onInitialize` has handed the device on, which is later, so the two cannot meet.

I found no order in which a living map loses its watchers, none in which a frame is drawn after the context's end, and, the two cases of §2.3 apart, none in which a gone canvas stays held. In a development build, strict mode or a replaced module can also produce case 3. That is a form of case 3, not a new order.

## 4. The seven places and the three changes
All hold at HEAD.
1. C1's sentence counts what the page holds after a collection, the two cases excepted. The runs count exactly that.
2. Why the condition holds is stated in §2.1, repeated in the comment, and held by R1 (real React) and R2 (strict mode).
3. The added rows of the table (refused or cancelled open, reload, lost context) are true.
4. The driver's list is complete; see 5.
5. Row A3 was run at base and head, with the second collection. Its prediction on the ratio missed; Amendment 2 records it and leaves the row as written.
6. Between two opens `residentCounts` was above 0 every time, and the report says how each wait ended.
7. The place: the canvas file is the only product file.

The custodian's three:
- The comment's list names the `useEffect` and case 3, and the built comment has both.
- The list of what the runs cannot show names a `finalize` that throws.
- The line under the base names both gates and the ruling.

## 5. The proof
**C1: may be said.** Base 4 contexts, 4 canvases, 4 listeners. Head 1, 1, 1 in both lives, and 1, 1, 1 again after A3. The base saw the fault, so the head's counts may be read.

**C2 as Amendment 2 has it: may be said.** The buffer's size followed the window at base and head. R3 shows that a change of the ratio reaches the living device. At the head the living listener renewed its query after each of the two changes: 4 noted became 6, with 1 living.

**C3: may be said.** R2 holds the condition. A4 shows 1, 1, 1 on a development build, with the canvas following its size.

**Validity.** All 16 opens answered `admitted`. No page was reloaded within a life. The base is valid for the counts and the size. Its ratio half is invalid by §5's own rule, as ruled.

**A5.** I read both logs.
- `e2e:regression`: 17 PASS, 0 FAIL, exit 0.
- `e2e:reopen`: 12 PASS, 0 FAIL, exit 0.

**The driver.** I read both files whole. The seven changes of §5 are there. Everything else follows from them and is disclosed: the parts that served the take-away are gone, the run ends if an open shows 0 features, and arguments, log path and launch handle are plumbing. The count of living listeners only reads weak references and removes nothing. The header comment copied into the driver still describes modes it no longer has. The file is not in the repository.

**The window.** A1, both lives of A2, and A4 each end with `window lost=false`. The regression log ends with the app still running, and the tester closed it afterwards. The reopen log does not print the point; all its steps completed against its app.

**Case 3 or a `finalize` that throws:** met by no run. The living counts are 1 and no error was printed at a replacement.

The mutations and the unit suites I know from the worker's report only. That is the reviewer's part.

### ADV-41
**(a) In the mode the app uses, the drawing buffer is set from the resize observer alone: SIGNED.**
- `pixelSizeSource` defaults to `exact`. The app passes no other value, and `@deck.gl/core` names none.
- In `canvas-surface.js`, `_updateDrawingBufferSize` is called from `_handleResize`; from `setProps` only when `useDevicePixels` is given; and from `_observeDevicePixelRatio` only in the mode `css-dpr`. The app gives neither.
- The other callers of `setDrawingBufferSize` are the deprecated `resize`, a presentation context, and deck's own path that needs a `gl` handed in. The app uses none of them.
- `Deck` passes `autoResizeDrawingBuffer` to the animation loop. I may not open `@luma.gl/engine`, so I read the loop as it is bundled in `dist.dev.js` of `@deck.gl/core`. There the name appears only where Deck passes it. The loop reads it nowhere and only reads the buffer's size. This is deck's own bundle of luma, not the installed engine package.
- "Set" means its size decided. The canvas's `width` and `height` are written from that decision at the next frame.

**(b) The listener on the ratio does not set the drawing buffer in that mode: SIGNED.** In `exact`, `_observeDevicePixelRatio` stores the ratio, updates the position and tells the device. `CanvasObserver` then sets its query anew.

**(c) The cleanup runs for no living map and destroys no context of a canvas still in the page (cases 5, 6, 12): SIGNED.**
- Case 12: the dependencies are empty and the key changes only with an admitted open, so the cleanup does not run.
- Cases 5 and 6: the cleanup does run on a canvas in the page, and `!canvas.isConnected` withholds `destroy`. The clause holds in this sense: no map that goes on is ended.
- Case 6 is by reading only.

**A way to make a real change of the ratio that changes no setting of the machine: yes, the web view's own page zoom**, switched on by `zoomHotkeysEnabled` in the window's entry of the configuration overlay the harness already writes, then real Ctrl+plus and Ctrl+minus presses.
- This is from my knowledge of WebView2 and Tauri. I neither read nor ran it here.
- The app does not set the key, and nothing in the shell sets a page zoom. The overlay is outside the product, so no product line changes.
- *What to check:* at a ratio other than 1, the canvas's `width` and `height` equal its CSS size times the ratio, within rounding; and the same after going back. Read the ratio before and after: if it did not move, the run says nothing.
- *Limits:* a zoom also changes the CSS size, so the observer may fire for either reason. It is a zoom of the page and not a change of the display's scale, so what Amendment 2 bars stays barred. Key events sent through the debug protocol may not trigger it.
- *Not a change, but a supplement:* a launch argument that forces the scale factor starts the page at a fixed ratio. The directive of 2026-10-12 on milestone 2's OPEN-15 already allowed runs at forced factors.

**The 404: no.** The changed lines are inside the mount effect, which first runs when a file has been admitted. The error came before "page ready" and before the first open. The range adds no import, address or request, and the new test file is served to nobody. `index.html` names no icon, so the browser's own request for one is a likely cause. That last is a guess, not shown.

**Amendment 2, sentence by sentence**
- *Where it comes from:* true, against the logs.
- *The ruling's words:* the filed ruling's item 2, true to it.
- *C2 as it stands:* true, and shown.
- *Not shown:* true. Its reading is my (a) and (b). That the emulated change brought no change of size to the observer is an inference from (a) and the unchanged buffer, and the sentence itself says no run shows it.
- *"May not be said" gains the display's scale:* right.
- *A prediction missed; the rest came out as predicted:* true. Sizes changed and counts stayed at base and head.
- *What the gates say in addition:* matches items 3 to 5 of the ruling.
- *Unchanged:* true. The range contains only the code and its tests.

## 6. The place of the rule
The mount effect is the right and only owner. It makes the one `Deck`, it alone knows the element, and only its cleanup runs at the end of both. There is one `new Deck` and one canvas in the shell's product code.

**No ADR line is owed; §2.6 is right.** ADR-010's rules 5 to 7 speak of caches, ceilings and visible failure, and none states a canvas's end. A search of docs/adr for unmount, destroy, finalize, context and WebGL finds no rule the change meets or breaks. It serves docs/01 principle 7 and breaks none. docs/06 and docs/08 ask that memory be watched, and no figure is claimed here.

A later piece that adds a second canvas or a second `Deck` must decide:
1. which component owns each context and ends it;
2. that two Decks on one canvas share one context, so only the last may end it, and `isConnected` alone no longer says who is last;
3. whether a canvas may leave the page and come back, since `destroy` cannot be undone. Hiding a map by detaching it would end it.

A rule with two owners is the moment for an ADR line.

## 7. What is left
Both cases stay unrepaired and named.
- **Case 3** is in the built comment and in §2.3.
- **A `finalize` that throws** is in §2.3 and in §5's list, not in the comment. §2.1 does not ask for it there.

It is still true that a person hardly meets case 3. Both open buttons, and `requestPick` and `requestProjectPick`, are barred by `isOpenInFlight` in `AdmissionPanel.tsx`. A second open needs a whole admission. Only the first canvas of a page waits for the library's device module to load. The two answers of the reopen question are not barred in the same way, but each still needs a whole admission.

## 8. Words
Nothing becomes untrue.
- `KNOWN-LIMITATIONS.md` at HEAD, searched for memory, pixel ratio, graphics context, WebGL, finalize, unmount, display scaling, and "opened again". Memory is named only for the style and its source comment. Pixel ratio and scaling are named only in items 67 and 80, on the Console and the scale bar. There is no item on this fault.
- `frontends/shell/MANUAL-WALKTHROUGH.md`, searched for memory, pixel ratio, display scaling, graphics and "again". The hits tell the person to open again or speak of the person's own memory; none says what the page keeps.
- docs/ and docs/adr, searched as in 6 and for memory, VRAM and leak. No sentence touches this.
- Comments in the shell, searched for finalize, CanvasContext, `onDeviceInitialized`, strict mode and memory. The canvas file's two older remarks on a finalized Deck stay true, since both rest on `deckRef` being null.

## 9. For the twin on `release/v0.2`
The change rests on five things the twin's form must read there again.
- **The library.** The installed versions of `@deck.gl/core`, `@luma.gl/core`, `@luma.gl/webgl` and react-dom by that branch's own lockfile. If one differs, facts 4 to 9 and the three clauses are read afresh, and the comment names that branch's versions.
- **The canvas file.** The mount effect's text and its cleanup; that it is a `useEffect` with empty dependencies; that nothing can throw between the Deck and the returned cleanup; that there is one `new Deck` and one canvas; that no stand-in for `Deck` in its tests calls `onDeviceInitialized`.
- **The app.** The key on the dataset's handle, strict mode, and the buttons barred during an open.
- **The proof.** Whether `residentCounts` and `openPath` exist in that branch's measure build, and whether the test can load `@luma.gl/core` there. C2 is taken in its narrowed words from the first draft, with the change of size kept and no emulated change of the ratio, as ADV-2026-12-26-41 item 6 says.
- **The words.** What becomes of item 116, and whether a sentence stays for case 3.

## 10. The sights of §8
1. Clear: no package file, lockfile or library file.
2. Clear in product code. The test fills the abstract members and calls `_startObservers`, as allowed.
3. Clear: the condition.
4. Clear: the order.
5. Clear for the size, shown in the app. For the ratio, clear in Amendment 2's sense.
6. Clear: the count comes from the installed `CanvasObserver` calling the stubbed `matchMedia`.
7. Clear: no existing test is edited.
8. Clear.
9. Clear: no memory figure is offered as proof, and the search of both reports finds none.
10. Clear: the base showed 4, 4, 4.
11. Clear: case 3 is in the comment.
12. Clear: no catch is added. An error of `finalize` reaches `onError`, which logs and throws (ADR-010 rule 7).

## 11. The human's three rules
- **Opening a tool never moves the map:** not touched. No line writes the camera.
- **Scrolling never changes a control that is not open:** not touched. No control and no wheel handling is in the range.
- **An operation says beside its button which records it uses:** not touched. No operation, button or text is in the range.

## 12. Posture
Posture (a): changes nothing. I opened docs/09: no grant, no network access, no socket, no logged content and no secret is touched.
Posture (b): changes nothing. I opened ADR-019 (its status is Proposed) and ADR-020 (Accepted, with Amendment 1): tickets, origin, token and the host's choice of origin are untouched. The change ends a graphics context, not a stream.
Posture (c): changes nothing. I opened `capabilities/default.json`: `core:default`, `opener:default`, `dialog:default`, not in the range. No command is added and no call of the page to the host changes.

## Findings
**Correctness:** none. **Evidence:** none. **Architecture:** none.

**D-1, Documentation, does not block.** Place: the comment in the mount effect of `WorkingCanvas.tsx`, the sentence that begins "Left:". It is a worker's comment, not the human's wording.
- *The gap:* the device may already be made, with its watchers started, but not yet handed to the Deck. A canvas that goes in that moment also stays held, and "is made later" does not say so. Only promise steps lie between the two, so ordinary use does not reach it.
- *Replacement, the whole sentence:* "Left: a canvas that goes before its Deck was given a device stays held once its device is made."
- *Clause check:* "before its Deck was given a device": `canvasContext` is still null, so nothing is destroyed. "stays held once its device is made": the `WebGLDevice` constructor ends by starting the watchers, and `Deck._setDevice` returns early after `finalize`, so nobody ends them. This is true whether the device was made before or after the canvas went. If no device is ever made, nothing is held, and the sentence does not say otherwise.
- The worker applies it before the merge with no re-gate, and the body of the pull request lists it. No code line changes, so the runs stand.

## For the advisor
1. By item 4 of ADV-2026-12-26-41, a gate has now named a way to change the ratio: the page zoom, under "ADV-41" above. The ruling has that run made at base and head before the merge request. Its result can widen what is said about the ratio, but not to the display's scale.
2. D-1's words, if the advisor wants to see them before they are applied.

## Files read
- **At HEAD:** `WorkingCanvas.tsx` (the mount effect to the end, and searches), `WorkingCanvas.release.test.tsx`, `App.tsx` and `AdmissionPanel.tsx` in part, `bootstrap.tsx`, `index.html`, `tauri.conf.json`, `capabilities/default.json`, `e2e/lib.mjs` and `e2e/layout.mjs` in part, the form with Amendment 1, and `KNOWN-LIMITATIONS.md` and the walkthrough by search.
- **On main:** docs/01, docs/09, ADR-019 and ADR-020 whole; ADR-010's rules; ADR-028 and the other ADRs by search; rulings -19, -21, -25 and -41; both form gates and the joined paper; the two earlier reports.
- **Papers and runs:** the diff, the lists, the worker's and tester's reports, Amendment 2; the logs of A1, A2 (both lives) and A4 whole; the regression and reopen logs by their result lines and ends; both drivers.
- **Libraries:** the canvas, observer, device and adapter files of the two luma packages; `deck.js`; the animation loop in deck's bundle; react-dom's commit functions.

**Not read:** `@luma.gl/engine`; the app's own output files and most hold notes; the app's session logs; `release/v0.2`; the rest of ADR-010, ADR-028 and `App.tsx`; any transcript.

REPORT PATH: state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-build-gate-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged.**
