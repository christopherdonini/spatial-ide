WHEEL ANCHOR: CONFIRMED — the wheel zooms about the pointer in the shell as installed

Read: shell wiring at D:/wt/read-main-1217c (detached HEAD 84b311381c90fb2a0b3e4e75fbf9f6891903545e; that worktree's origin/main is 640751f134f30b7faeafdf5bd14c114d48030cb5). Controller: `@deck.gl/core` 9.3.9 (its package.json `"version": "9.3.9"`) under D:/wt/c3fix/frontends/shell/node_modules/@deck.gl/core. The package's `exports` "." maps `import` to `./dist/index.js`, so the shell's `import { Deck, OrthographicView } from "@deck.gl/core"` loads the ESM files under `dist/`. Those are the files cited below.

## The chain, by symbol

**1. The shell's view and controller setting** (`frontends/shell/src/canvas/WorkingCanvas.tsx`, the `new Deck({...})` call inside the deck-init `useEffect`). Verbatim:
```
      views: new OrthographicView({ id: "working", flipY: false }),
      initialViewState: { target: [0, 0, 0], zoom: INITIAL_ZOOM },
      controller: true,
```
- `controller: true` is set with no options object. Deck copies it onto the first view (`dist/lib/deck.js`, `_getViews`). Verbatim:
```
        if (normalizedViews.length && this.props.controller) {
            // Backward compatibility: support controller prop
            normalizedViews[0].props.controller = this.props.controller;
        }
```
- `View.controller` (`dist/views/view.js`) turns `true` into a bare type. Verbatim:
```
        if (opts === true) {
            return { type: this.ControllerType };
        }
```
- `OrthographicView.ControllerType` is `OrthographicController` (`dist/views/orthographic-view.js`). Its `ControllerState` is `OrthographicState` (`dist/controllers/orthographic-controller.js`). No `scrollZoom`, `minZoom`, `maxZoom`, `maxBounds`, `zoomAxis`, `inertia` or `transitionDuration` is passed anywhere in shell src outside tests (grep). Every view state the shell writes carries only `target`, `zoom` and, for a fit, `fitCameraWriteId` (`createFitCameraWriteSequence`; the E2E seam `applyDeterministicE2eViewState` is dev-only).
- **No wheel listener in the shell.** A grep of `frontends/shell/src` for `wheel` finds only comments and test text: no `addEventListener("wheel"…)`, no `onWheel`, no `scrollZoom`. The shell's own DOM listeners are `pointerdown` on the canvas and `pointerup`/`pointercancel` on the window. All three are `passive: true`, never call `preventDefault`, and only set hover-repick flags.
- **The only rewrite of a wheel's view state** is in `onViewStateChange`: the offset-frame recenter, when `frame.maybeRecenter` moves the origin on a tick that is not a drag and not in or starting a transition. A wheel tick is none of those, so it can recenter. Verbatim:
```
        let rebased: typeof viewState | undefined;
        if (!isDragging && !inTransition && !startsTransition && frame.maybeRecenter(worldX, worldY)) {
          // The origin moved. Keep the camera visually anchored on the same authoritative point by
          // re-expressing it in the new local frame, and hand deck that view state back.
          const [localX, localY] = frame.toLocal(worldX, worldY);
          rebased = { ...viewState, target: [localX, localY, vs.target[2] ?? 0] };
          render();
        }
```
  In paraphrase:
  - `worldX`/`worldY` are the tick's target plus the pre-recenter origin. `toLocal` subtracts the new origin (`offsetFrame.ts`, `toLocal`). So the returned target is the same world point in the new frame, and the zoom is untouched (`...viewState`).
  - `render()` is synchronous: `buildLayers` against `frameRef.current`, then `deck.setProps({ layers })`, before `return rebased`.
  - The recenter therefore changes the frame, not the world point at the view's centre or the zoom. Every other tick returns `undefined`, and deck keeps the controller's view state unchanged (`dist/lib/deck.js`, `_onViewStateChange`: `this.props.onViewStateChange(params) || params.viewState`).
- The next wheel event starts from the latest state, the rebased one included. Deck's `_onViewStateChange` calls `this.viewManager.setProps({ viewState: this.viewState })`. `ViewManager.setProps` runs `_update()` synchronously when not already updating, and that calls `_rebuildViewports` and then `_updateController` → `controller.setProps(resolvedProps)` with the new view state. `Controller.handleEvent` clears `this._controllerState` on every event, so the `controllerState` getter rebuilds from the current props (`dist/lib/view-manager.js`, `setProps`/`_update`/`_updateController`; `dist/controllers/controller.js`, `handleEvent`, `controllerState`).

**2. The wheel handler** (`dist/controllers/controller.js`, `Controller.getCenter` and `Controller._onWheel`; `OrthographicController` overrides neither). Verbatim:
```
    getCenter(event) {
        const { x, y } = this.props;
        const { offsetCenter } = event;
        return [offsetCenter.x - x, offsetCenter.y - y];
    }
```
```
        const pos = this.getCenter(event);
        if (!this.isPointInBounds(pos, event)) {
            return false;
        }
        event.srcEvent.preventDefault();
        const { speed = 0.01, smooth = false } = this.scrollZoom === true ? {} : this.scrollZoom;
        const { delta } = event;
        // Map wheel delta to relative scale
        let scale = 2 / (1 + Math.exp(-Math.abs(delta * speed)));
        if (delta < 0 && scale !== 0) {
            scale = 1 / scale;
        }
        const transitionProps = smooth
            ? { ...this._getTransitionProps({ around: pos }), transitionDuration: 250 }
            : NO_TRANSITION_PROPS;
        const newControllerState = this.controllerState.zoom({ pos, scale });
```
- `pos` is the pointer's position in the view: `offsetCenter` minus the viewport's `x`/`y`. There is one full-canvas view, and `x`/`y` come from `viewport.x`/`viewport.y` in `_updateController`.
- The event root is the canvas, since the shell passes no `parent` (`dist/lib/deck.js`: `const eventRoot = this.props.parent?.querySelector('.deck-events-root') || this.canvas;`).
- Paraphrase, with a caveat on its source: mjolnir.js sets `offsetCenter` to the event's `clientX`/`clientY` minus the root's bounding rect, and sets `delta` to `-deltaY`. I read this in the copy of mjolnir.js bundled into `@deck.gl/core/dist/dist.dev.js` (`WheelInput`, `getOffsetPosition`), not in the installed `node_modules/mjolnir.js`, which the brief put off limits. The ESM build the shell loads imports the installed mjolnir.js, so this link is read from a bundled copy, not from the installed file.
- `pos` is passed unchanged as the zoom's centre: `zoom({ pos, scale })`, with no `startPos`.

**3. The state's zoom** (`dist/controllers/orthographic-controller.js`, `OrthographicState.zoom`). Verbatim:
```
    zoom({ pos, startPos, scale }) {
        let { startZoom, startZoomPosition } = this.getState();
        if (!startZoomPosition) {
            // We have two modes of zoom:
            // scroll zoom that are discrete events (transform from the current zoom level),
            // and pinch zoom that are continuous events (transform from the zoom level when
            // pinch started).
            // If startZoom state is defined, then use the startZoom state;
            // otherwise assume discrete zooming
            const { zoomX, zoomY } = this.getViewportProps();
            startZoom = [zoomX, zoomY];
            startZoomPosition = this._unproject(startPos || pos);
        }
        if (!startZoomPosition) {
            return this;
        }
        const newZoomProps = this._constrainZoom(this._calculateNewZoom({ scale, startZoom }));
        const zoomedViewport = this.makeViewport({ ...this.getViewportProps(), ...newZoomProps });
        return this._getUpdatedState({
            ...newZoomProps,
            ...zoomedViewport.panByPosition(startZoomPosition, pos)
        });
    }
```
- The wheel path never calls `zoomStart`. `startZoomPosition` is set only by `zoomStart` (pinch), and `zoomEnd` clears it. So on a wheel event it is `this._unproject(pos)`: the world point under the pointer in the current view.
- `_constrainZoom` changes nothing here: with no `minZoom`/`maxZoom`/`maxBounds`/`zoomAxis` the defaults are ±Infinity, null and `'all'`.

`OrthographicViewport.panByPosition` (`dist/viewports/orthographic-viewport.js`). Verbatim:
```
    panByPosition(coords, pixel, startPixel) {
        const fromLocation = pixelsToWorld(pixel, this.pixelUnprojectionMatrix);
        const toLocation = this.projectFlat(coords);
        const translate = vec2.add([], toLocation, vec2.negate([], fromLocation));
        const newCenter = vec2.add([], this.center, translate);
        return { target: this.unprojectFlat(newCenter) };
    }
```
Paraphrase:
- In the viewport at the new zoom, it finds what lies under `pos` (`fromLocation`) and shifts the centre by `coords − fromLocation`, so `coords` lands under `pos`.
- The orthographic map from pixels to the flat plane is affine, so a pure shift of the centre moves every point by the same amount.
- `this.center` is `projectPosition(target)` → `projectFlat` (`dist/viewports/viewport.js`, `_initProps`), the same flat space as `fromLocation` and `toLocation`.
- In `zoomedViewport`, the stale scalar `zoom` makes the view matrix scale `2^zoom` and `distanceScales` carry `2^(zoomX−zoom)`. Both projections use the same matrices, so the product is `2^zoomX` and the anchor holds. The final state's `applyConstraints` sets `zoom = zoomX`.
- `Viewport.unproject` (`topLeft = true`) and `panByPosition` both read the pixel in the same top-left space through `pixelUnprojectionMatrix`, so the shell's `flipY: false` acts on both alike.

Result: the world point under the pointer before the event is the world point under it after, with the zoom changed by `log2(scale)`.

**4. `scrollZoom`'s default and `smooth`, as the shell leaves them.**
- `Controller` constructor: `this.scrollZoom = true;`.
- `Controller.setProps`, verbatim:
```
        const { scrollZoom = true, dragPan = true, dragRotate = true, doubleClickZoom = true, touchZoom = true, touchRotate = false, keyboard = true } = props;
```
- The shell passes no `scrollZoom`, so it is `true`, and `_onWheel` takes `{}`, giving `speed = 0.01` and `smooth = false`.
- With `smooth = false`: `transitionProps` is `NO_TRANSITION_PROPS` (`transitionDuration: 0`). The view state is applied at once, with no interpolation. `isZooming`/`isPanning` reset to false at the end of the same handler.
- Had `smooth` been on, there would be a 250 transition using `_getTransitionProps({ around: pos })`. It is not on.

## What else the step's words assume about the wheel (code only)
- **"One notch" is not a fixed zoom step in deck's code.**
  - Each wheel event zooms by `log2(2 / (1 + exp(-|delta|·0.01)))` zoom levels, always under one, and its size depends on that event's `delta`.
  - Per the bundled mjolnir copy (caveat above): `delta` is `-deltaY`, multiplied by 40 in line mode, and divided by 4.000244140625 when an exact multiple of it. Shift multiplies it by 0.25.
  - So the zoom per notch is whatever the browser reports per event. The code fixes no "one notch = one step".
- **Out and back in are symmetric.** A negative `delta` uses `1/scale`, so wheel-in events with the same `|delta|` as the wheel-out events undo them exactly in zoom. "About two notches more than you wheeled out" therefore means a net zoom in of about two events' worth, provided each event carries the same `|delta|`.
- **Direction:** `delta = -deltaY`, and `delta < 0` gives `scale < 1`, a zoom out. A wheel turned away from the user (negative `deltaY`) zooms in.
- **"One continuous motion" ends in one settled view.** With `smooth` false, each wheel event is its own complete, immediate zoom about the pointer at that event. There is no gesture start or end, no transition and no inertia (inertia is 0 by default). The view after the last event is the final view, and nothing in the controller moves it afterwards.
  - If the pointer moves between events, each event anchors on the point under the pointer at that event.
  - If the pointer stays put, every event keeps the same world point fixed, so the whole motion zooms about it.
- **A recenter during the motion** keeps the world target and zoom, as in link 1, and the next event starts from the rebased state. In this code nothing carries a stale anchor across events, unlike the pan case of entry 95, where `startPanPosition` survives. Whether the rebased view state and the rebuilt layers reach the screen in the same frame I did not trace past `render()`'s synchronous `deck.setProps({ layers })`. That is about timing within one frame, and it does not move the anchor.

Nothing I read makes the step's wheel wording untrue.

## Files read, with the part read
- `governance/FORMS/frontends/E1-WALKTHROUGH-ROW-A-PAN-AFTER-A-PAUSED-VIEW-DRAWS-THE-NEW-AREA-PREREGISTRATION.md` (whole), by `git -C D:/wt/read-main-1217c show origin/main:governance/forms/frontends/E1-WALKTHROUGH-ROW-A-PAN-AFTER-A-PAUSED-VIEW-DRAWS-THE-NEW-AREA-PREREGISTRATION.md`.
- D:/wt/read-main-1217c/frontends/shell/src: grep across the folder (the brief's terms, then `setProps(`, wheel/pointer `addEventListener`, `minZoom|maxZoom|maxBounds|zoomAxis|inertia|transitionDuration`).
  - `canvas/WorkingCanvas.tsx`: lines 496 to 520 (`FitCameraViewState`, `createFitCameraWriteSequence`), 1364 to 1390 (`render`), 1695 to 1712 and 2310 to 2322 (the `onAfterRender` `setProps` calls), and 1990 to 2240 (the pointer listeners, `new Deck`, `onViewStateChange`).
  - `canvas/offsetFrame.ts`: lines 160 to 200 (`maybeRecenter`, `forceRecenter`, `recenterTo`, `toLocal`).
  - `App.tsx`: lines 2150 to 2165 (the debounce comment, a grep hit).
- D:/wt/c3fix/frontends/shell/node_modules/@deck.gl/core:
  - `package.json` (grep for version, main, module, exports, mjolnir.js; the exports block).
  - `ls` of `dist`, `dist/controllers` and `dist/views`, and of the `@deck.gl` folder.
  - `dist/index.js` (grep for the controller and view exports).
  - `dist/views/orthographic-view.js` (whole) and `dist/views/view.js` (`controller` getter).
  - `dist/controllers/orthographic-controller.js` (whole) and `dist/controllers/controller.js` (lines 1 to 250 and 360 to 395, plus a grep).
  - `dist/controllers/view-state.js` (whole) and `dist/controllers/transition-manager.js` (`processViewStateChange`).
  - `dist/viewports/orthographic-viewport.js` (whole) and `dist/viewports/viewport.js` (`projectPosition`, `unprojectPosition`, `unproject`, `projectFlat`, `unprojectFlat`, and lines 240 to 300, `_initProps`/`_initMatrices`).
  - `dist/lib/view-manager.js` (`setNeedsUpdate`, `updateViewStates`, `setProps`, `_update`, `_setViewState`, `_updateController`, `_rebuildViewports`).
  - `dist/lib/deck.js` (`_getViews`, `_onViewStateChange`, the `EventManager` construction, a grep).
  - `dist/dist.dev.js`: lines 27175 to 27240 (bundled mjolnir `WheelInput`) and 27460 to 27485 (bundled `getOffsetPosition`), plus a grep.

## Paths I needed and was not given
- `D:/wt/c3fix/frontends/shell/node_modules/mjolnir.js` (installed; `@deck.gl/core` declares `"mjolnir.js": "^3.0.0"`). It decides `offsetCenter` and `delta` for the ESM build the shell loads. I read deck's bundled copy instead (caveat in link 2). The anchor answer does not depend on `delta`. It depends only on `offsetCenter` being the pointer relative to the canvas.

## Departures from this brief
- I read `frontends/shell/src/canvas/offsetFrame.ts` (`toLocal`, `maybeRecenter`) and `App.tsx` lines 2150 to 2165, beyond `WorkingCanvas.tsx`. Both came from following grep hits that act on a wheel's view state, which the brief allows.
- I read `@deck.gl/core/dist/dist.dev.js` (inside the allowed `@deck.gl` folder) as a stand-in for the off-limits installed mjolnir.js.
- Nothing else.

REPORT PATH: state/consults/2026-12-17-e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area-wheel-anchor-read-reviewer.md

No call was refused.
