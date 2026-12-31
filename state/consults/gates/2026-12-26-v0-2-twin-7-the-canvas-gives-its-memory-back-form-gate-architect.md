VERDICT: PASS WITH NOTES — v0.2 twin 7, form gate, architect: blocking 0; corrections 11; facts of section 0 holding 9 of 9; anything on the branch the repair could harm that main has not 0; mutation sets right 5 of 5; clauses of the narrowed item 116 untrue 1; the second case a fault the branch holds no; other sentences made untrue 0; posture (a) docs/09: changes nothing (b) the data plane's admission of a consumer: changes nothing (c) what the page may call, capabilities/: changes nothing

Reviewed: form-draft-2.md against release/v0.2 at 87a21f463

All of this is by reading; I ran nothing. Where I say "by reading", no run stands behind it.

## What blocks

Nothing. The one untrue clause is in item 116's proposed words. The advisor rules those after the build gates, and pair A5 replaces the clause. The open blanks are not held against the form.

## 1. The rulings

The form does each item asked for, and nothing beyond the approved repair.
- **ADV-2026-12-26-20 item 2; ADV-2026-12-24-21 items 5 to 11:** same three places, same cause, tests seen red, counts instead of memory figures, no gate skipped. The protocol literal of item 9 there is not touched.
- **ADV-2026-12-26-25 items 2 and 8:** own form, own branch work, item 116 treated in the same pull request.
- **ADV-2026-12-26-41 item 6:** C2 is narrow from the start; the emulated ratio run is not repeated.
- **ADV-2026-12-26-44:** the comment sentence is taken from main; the zoom run is not repeated, with its reason and a stop.
- **ADV-2026-12-26-47:** all items are met except one lag. Section 9 step 2 still has the order from before its item 5, while the header has the new one (pair A10).

## 2. Section 0, the nine facts

All nine hold at 87a21f463. I read the libraries in the branch's own installed copy (the sixth twin's build tree). Its versions equal the lockfile's.
- **Fact 1:** `App.tsx` keys `WorkingCanvas` on `admitted.dataset`. `open_under` in `kernel/src/skp.rs` calls `DatasetHandle::mint()` at each open.
- **Fact 2:** one mount effect, one `new Deck`, and a cleanup of two statements.
- **Fact 3:** `React.StrictMode` in `bootstrap.tsx`.
- **Facts 4 to 9:** hold in `webgl-device.js`, `canvas-observer.js`, `canvas-surface.js` and `deck.js`. For fact 5 I searched the shipped sources of the luma.gl and deck.gl packages. The only call of `destroy` on a context is in the `WebGLDevice` constructor, on the reuse path.

**On the branch and not on main:** no other map, canvas, cleanup or order at an open that the repair could harm. The product code has one `new Deck` and one canvas element. `highlight` and `tool` have defaults, so the new test's mount without them works.

## 3. Sections 2.1 to 2.3

- **Right layer:** yes. The mount effect makes the Deck and is the only owner that knows when its canvas goes. Module boundaries (docs/02) are not crossed; the repair stays in the shell.
- **Can it end a context that a living map uses?** No, by reading. Two canvases never share a device; the reuse path is for the same element only. In strict mode and at a module replacement the element is still in the page, so `!canvas.isConnected` withholds the call. At a real end react-dom has removed the element before a passive cleanup runs.
- **The comment, clause by clause, on the branch:** true. One clause, that a Deck still drawing can throw on a destroyed context, rests on main's gates; I did not open `webgl-canvas-context.js`. Naming a form that is on main only is allowed by ADV-2026-12-26-47 item 4, and section 2.1 says so.
- **Case 3** needs one more fact: the bar on the open buttons is not up while a file dialog stands (`isOpenInFlight` in `AdmissionPanel.tsx`). Pair A4.

## 4. Section 1

| Claim | Borne by | Does the form say so? |
|---|---|---|
| C1 | T1 to T3 and R1, this form's own | not at the claim; pair A2 |
| C2, size | T1 to T3, this form's own | yes |
| C2, ratio | R3, this form's own, in jsdom | yes |
| C3 | R2 and MB, this form's own; T3 in the app | in section 2.2, not at the claim; pair A3 |

What may not be said is complete: zoom, the display's scale, bytes, speed. This agrees with docs/08, since no figure is claimed.

## 5. Section 2.4, the public documents

- The table holds. Item 100's sentence is on the app's own process after reloads and stays true. README and QUICKSTART say nothing on this memory. Some long matching lines of the walkthrough were cut by the tool, and I did not read those.
- Item 116 is the last item at this tip, with its own line at column 0.
- **The one later merge into main** (ADV-2026-12-17-05 item 5): item 116 does not go to main; main's text stands. The form is silent on the test file. It will be on both sides with two named differences, so the merge meets a conflict there. Pair A7 says that main's version stands.

## 6. The question of ADV-2026-12-26-47 item 1

### 6(a) The narrowed item 116, clause by clause

| Clause | Finding | Symbol |
|---|---|---|
| a map replaced before its graphics have started can stay in memory | true | `Deck.finalize` before `_setDevice`: no `onDeviceInitialized`, so `canvasContext` is null. The `WebGLDevice` constructor then ends with `_startObservers()`, and that listener holds context, device and canvas |
| a map, and not only its canvas | fair | `AnimationLoop._initialize` puts mouse listeners on the canvas before its running test, so the canvas also holds the loop and, through it, the Deck |
| until the window is reloaded or the app is closed | true | `CanvasObserver._refreshDevicePixelRatio`: the listener is on the page's media query. What the app's own process holds after a reload is item 100's |
| read in the code and met in no run | true today | to be checked again at the build gates |
| it needs a second file to be open before the first map has its device | **untrue as a limit** | the canvas is keyed on the handle and `open_under` mints one at each open, so the same file opened again replaces the map too |
| source comment: versions; no context handed over; what the listener holds; belongs to the page; item 100 | true, each | as above, and the lockfile |

**Words in place of the untrue clause:** "It needs another open, of the same file or of a different one, to replace the map before that map has been given its graphics device." Checked: another open replaces the map (`key`, `mint`); same file or different (`mint` at each); before the device (`Deck.finalize` and `_setDevice`). The sentence is the advisor's proposal, not the human's wording.

**Can a person bring it about?** Not in ordinary use, by reading. It needs two opens under way at once and answered almost together, for example two file dialogs begun before either is answered. That can be begun: the bar is not up while a dialog stands, and `runAdmitPath` itself does not test for an open in flight. But the second must then replace the first map within the short wait for its device. By reading only promise steps lie there, since `@luma.gl/webgl` already loads `WebGLDevice` statically. The built bundle was not read. A limit that depends on such timing may stand as an item; the ruling orders it.

**Layout:** the form shows title and sentences on one line. The file's shape is a title line, then an indented paragraph line. Pair A5 gives that; it also fits section 7's count of 6 lines.

### 6(b) The second case, a taking down that ends in an error

- **What can throw:** each layer's `_finalize` runs inside a `try` in `LayerManager._finalizeLayer`. Its error goes to `_handleError` and on to the app's `onError`, which logs and throws. `finalize` then ends there and the lines after it do not run. The other managers' `finalize` calls have no `try`; I did not open their insides. The animation loop's `stop` and `destroy` showed nothing that throws.
- **By what a user does:** I found nothing. I know of no act that makes a layer's taking down fail. That a lost graphics context does not either is from general knowledge, not from a run.
- **What stays held:** that canvas, its context and its device, as today.
- **Does the app go on?** No, by reading. The error comes in a passive cleanup, and the shell has no error boundary. react-dom then renders nothing at the root (`captureCommitPhaseError`, `createRootErrorUpdate`), so the whole app goes from the window. That is so today and the repair does not change it. The map that was just mounted may go before its device has come and then be held as in the first case. The reload that the person needs anyway frees both.

**Answer: no, it is not a fault the branch holds in the sense of ADV-2026-12-17-05 item 2.** Nothing that causes it is known. It is what would follow from some other, unknown fault. What a user would meet is an empty window and not memory, and no further open could add to it. It belongs in the form's head, in the pull request's body and in item 116's source comment (pairs A1, A6, A11), not in an item. So I give no sentence for one.

## 7. Section 5

- **Enough:** yes. The counts are whole numbers, the product lines and libraries are main's, main's two lives agreed, T3 is a second life at the head, and T1 shows that the instrument sees the fault in this tree.
- **Failed against invalid:** told apart for every run, with one gap. A count above 1 is a stop, but a count of 0 has no name. A head listener count of 0 would be a living map that has lost its watcher, which is what C2 denies. Pair A9.
- **The driver's printed address:** a 404 is an answered request and not a failed one, so the wording may miss the very case it is for. Pair A8.
- **macOS:** right. `product-ci-rust.yml` holds the macos-latest entry and its path filters name nothing under `frontends/`. `product-ci-shell.yml` starts on `frontends/shell/**`, on Windows, and neither has a filter by branch. That the governance workflow does not start on `KNOWN-LIMITATIONS.md` is also true.
- **The stop if main's zoom run differs:** at the right place; the piece stops on main and this twin waits. If that run is invalid instead, no claim here rests on it.
- **Test fit:** `vitest.config.ts` on the branch is one jsdom project that takes in `*.test.tsx`. Walked through, the reds before the change are right, and MA to ME redden what section 4 says.
- **Section 7's sums** are right: 204 and 217.

## 8. Section 9, and the change to item 116

- The order is right except step 2 (A10).
- The body is true, complete and plain. It should also say that the second case is in no item, and why (A11), since a reader will compare the body with item 116.
- The change to item 116 was carried through sections 2.4, 7, 8 (item 3) and 9 (step 8). What was left half made is only the layout and the later merge (A5, A7).
- No word of the form says that v0.2.0 is tagged or released.

## 9. The human's three rules

Kept, and section 2.5 says how for each: no line writes the camera, no control is touched, no operation is touched.

## 10. Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, or `capabilities/`: changes nothing.

## CORRECTIONS

All eleven are NOT BLOCKING.

**A1** — "What stays", second bullet. NOT BLOCKING

OLD
```
- If taking a map down ends in an error (a `finalize` that throws), that canvas stays held, as today. No run has met this either.
```
NEW
```
- If taking a map down ends in an error (a `finalize` that throws), that canvas stays held, as today. By reading, the whole app then goes from the window, also as today, until it is reloaded. No run has met this either.
```

**A2** — section 1, C1. NOT BLOCKING

OLD
```
- **C1.** As C1 of the piece's form, §1, with its two exceptions.
```
NEW
```
- **C1.** As C1 of the piece's form, §1, with its two exceptions. Shown here by T1 to T3 and by test R1.
```

**A3** — section 1, C3. NOT BLOCKING

OLD
```
- **C3.** As C3 there.
```
NEW
```
- **C3.** As C3 there. Held here by R2 and mutation MB; T3 looks at it in the app.
```

**A4** — section 2.3. NOT BLOCKING

OLD
```
The fourteen cases of the piece's form, §2.2, come out the same, by reading. For case 3, `isOpenInFlight` bars the open buttons during an open on this branch too. For case 10, the re-pick timer and the coalesced render are cancelled in an effect declared earlier in the file.
```
NEW
```
The fourteen cases of the piece's form, §2.2, come out the same, by reading. For case 3, `isOpenInFlight` bars the open buttons during an open on this branch too. It does not bar them while a file dialog stands, so two opens begun before either is answered can follow each other closely; the case needs the second to replace the first map before its device has come. For case 10, the re-pick timer and the coalesced render are cancelled in an effect declared earlier in the file.
```

**A5** — section 2.4, item 116. NOT BLOCKING

OLD
```
> 116. **A map that is replaced before its graphics have started can stay in memory until the window is reloaded or the app is closed.** This was read in the code and met in no run. It needs a second file to be open before the first map has been given its graphics device.
```
NEW
```
> 116. **A map that is replaced before its graphics have started can stay in memory until the window is reloaded or the app is closed.**
>     This was read in the code and met in no run. It needs another open, of the same file or of a different one, to replace the map before that map has been given its graphics device.
```

**A6** — section 2.4, the source comment; stands only if the advisor agrees that the second case is no item. NOT BLOCKING

OLD
```
> <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ordered in ADV-2026-12-26-47 (item 1) and ruled in ____ on the architect's draft (governance/forms/frontends/____, section 2.4, on main). Read and not run, with @deck.gl/core 9.3.9 and @luma.gl/core and @luma.gl/webgl 9.3.6: a map taken down before its Deck was given a device hands over no context, so the cleanup in frontends/shell/src/canvas/WorkingCanvas.tsx ends nothing; once that device is made, the library's listener on the page's pixel ratio holds its context, its device and its canvas. The listener belongs to the page and goes with it. The app's own process after a reload is item 100's subject. -->
```
NEW
```
> <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ordered in ADV-2026-12-26-47 (item 1) and ruled in ____ on the architect's draft (governance/forms/frontends/____, section 2.4, on main). Read and not run, with @deck.gl/core 9.3.9 and @luma.gl/core and @luma.gl/webgl 9.3.6: a map taken down before its Deck was given a device hands over no context, so the cleanup in frontends/shell/src/canvas/WorkingCanvas.tsx ends nothing; once that device is made, the library's listener on the page's pixel ratio holds its context, its device and its canvas. The listener belongs to the page and goes with it. The app's own process after a reload is item 100's subject. Each open mints a new handle and the canvas is keyed on it, so the same file opened again replaces the map too. A map whose taking down ends in an error also stays held; it is no item, since nothing that causes it is known and, by reading, the whole app then goes from the window. -->
```

**A7** — section 2.4, the later merge. NOT BLOCKING

OLD
```
When `release/v0.2` is later merged into main, main's text stands. Item 116 does not go there.
```
NEW
```
When `release/v0.2` is later merged into main, main's text stands. Item 116 does not go there. The test file is then on both sides with the two differences of §4, so that merge meets a conflict there: main's version stands, and so does main's canvas file.
```

**A8** — section 5, the driver. NOT BLOCKING

OLD
```
**In the app.** The build is `npm run build:measure`, at the base and at the head, each in its own target folder. The driver is a copy of the one main's runs used (sha256 15881310511acc2c7165872cb3f2d1516df03739fa4a521d76a5642c4006d42a), in its mode `size`, which has no change of the pixel ratio. Its changes, and no other: the paths; the header comment, which still described modes it no longer has; and the address of any request that fails, printed. The report prints the whole difference and both hashes, and both build gates read them.
```
NEW
```
**In the app.** The build is `npm run build:measure`, at the base and at the head, each in its own target folder. The driver is a copy of the one main's runs used (sha256 15881310511acc2c7165872cb3f2d1516df03739fa4a521d76a5642c4006d42a), in its mode `size`, which has no change of the pixel ratio. Its changes, and no other: the paths; the header comment, which still described modes it no longer has; and the address of any request that fails or is answered with a status of 400 or above, printed. The report prints the whole difference and both hashes, and both build gates read them.
```

**A9** — section 5, stops. NOT BLOCKING

OLD
```
**Stops, to the advisor:** a count at the head above 1; a living map that does not follow its size; an error at a replacement; a failed suite; the need for another product line, another change of main, a string or a dependency.
```
NEW
```
**Stops, to the advisor:** a count at the head other than 1; a living map that does not follow its size; an error at a replacement; a failed suite; the need for another product line, another change of main, a string or a dependency.
```

**A10** — section 9, step 2. NOT BLOCKING

OLD
```
2. **Form gates, narrow, both:** §0, §2, §4, §5 and §7. Then the advisor.
```
NEW
```
2. **Form gates, narrow, both:** §0, §2, §4, §5 and §7, on the draft before that merge; once the blanks are filled, each takes one short second look at what they bring (ADV-2026-12-26-47 item 5). Then the advisor.
```

**A11** — section 9, step 8, second bullet. NOT BLOCKING

OLD
```
   - the two cases that stay, and that the browser decides when it gives the memory back;
```
NEW
```
   - the two cases that stay, that the second is in no item of `KNOWN-LIMITATIONS.md` since nothing that causes it is known, and that the browser decides when it gives the memory back;
```

## For the advisor, in one place

1. The second case: my answer is no, for the reasons in 6(b). If you rule yes, A6 and A11 fall and a sentence must be drafted.
2. Item 116's last sentence is untrue as a limit; the replacement and its clause check are in 6(a). The rest of the item is true.
3. The rule for the test file at the later merge of `release/v0.2` into main (A7): main's version stands.
4. An observation outside this piece: by reading, an error in any cleanup empties the whole window, since the shell has no error boundary. That is so today, and I propose nothing here.

## What my second look owes

1. Main's merged head against 6906e8d86 and 44fc376b7. More than the one comment sentence means that I read the difference whole.
2. Later commits on main that changed the same lines, which could change the product lines or the comment.
3. The base: facts 1 to 3 and the lockfile versions again, if it is not 87a21f463.
4. Whether items 117 and 118 are there, each with its line at column 0, and 116 with its own.
5. The form's path in the source comment. The ruling's number comes only after the build gates and is read there.
6. The outcome of main's run at a page zoom: base and head alike, different, or invalid.
7. That the pairs are in as written, or why not.

## Files read

- `D:/wt-data/twin7-1226/form-draft-2.md`, whole. In its folder `a`: the rulings ADV-2026-12-26-41, -44 and -47, both diffs, both build gate reports of pull request 500, the tester's report and the build worker's report, whole.
- In `D:/wt/read-main-1c47e79a`: the piece's form with its three amendments; the first draft of this form; the rulings ADV-2026-12-24-21, -26-19 and -26-25; the approvals of -26-20 and -17-05 with their two approved drafts.
- In `D:/wt/read-v02-87a21f46`: `WorkingCanvas.tsx` (the props and the mount effect to the end), `App.tsx` in part, `bootstrap.tsx`, `errorHandlers.ts`, `AdmissionPanel.tsx` in part, `WorkingCanvas.test.ts` in part, `vitest.config.ts`, `KNOWN-LIMITATIONS.md` from item 97 to the end. By search: `package.json`, the lockfile, `kernel/src/skp.rs`, three workflow files, the public documents for memory.
- In the installed libraries: `deck.js`, `canvas-observer.js`, `canvas-surface.js`, `webgl-adapter.js`, `animation-loop.js` and `layer-manager.js`, whole; `webgl-device.js`, `layer.js` and the development build of react-dom, in part.

## What I did not read

- The two form gates of the piece on main and their joined paper; the release-build tester report that section 0 names as a run of record; the report on the comment sentence. For the run of record I rely on the form.
- `webgl-canvas-context.js`; the insides of deck's view, effect, renderer, picker, event, widget and resource managers; the built bundle; react-dom's production build.
- `KNOWN-LIMITATIONS.md` before item 97, except by search; the walkthrough's long matching lines.
- The drafts of items 117 and 118, and the driver itself, so I did not check its hash.
- The reviewer's report on this form: not looked for.

## Departures

None. One search answered with file names under `state/` of the two read-only checkouts, wider than I needed; I opened none of those files from it.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-form-gate-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged.**
