# Picking — why `info.coordinate` never appears in this codebase

ADR-010 rule 1: a coordinate that does not carry its space's tag does not leave the module that
produced it. deck.gl's `PickingInfo.coordinate` is unprojected through the current viewport, and
under this canvas's offset-relative rendering (rule 3) the viewport itself lives in the **local
frame** — so `info.coordinate` is a bare `[number, number]` shaped exactly like a coordinate while
actually being metres from a renderer-internal, silently-moving origin. The ADR-003 spike's M3
milestone measured the failure this produces directly: a sampled raw value of
`[4.894791666666664, −3.042708333333324]` against a real easting of ~2.6×10⁶ m — the error *is* the
origin, a fixed offset no averaging or zooming touches.

**The rule, restated as a scan rather than a promise:** the string `.coordinate` must not appear
anywhere under `frontends/shell/src/` except in this file and in
`noCoordinateLeak.test.ts` (which is the scan itself, and necessarily contains the string it is
checking for). `WorkingCanvas.tsx`'s one pick, `pickPassAt`, asks deck.gl for the objects at a pixel
(`pickMultipleObjects`: 2 for the hover, or 1 on a polygon open below the pixel rule; 21 for a click and for
the hover's second look) and `pickedHere.ts` takes the distinct features among them. The settle, which gives
the hover its answer, and a tap both call it. `onHover` itself makes no pick: it reads deck's own `info.index`
and `info.layer` only to keep, under the marker, or clear the answer that stands (`onTopOf`,
`standingAfterMove`), never to make one. Each object is resolved through `resolvePick` (`pick.ts`) instead: **GPU ordinal → part → row → stable feature id → authoritative f64**, looked
up from the exact same `ids`/`parts`/`partToRow` a layer was built from (`buildLayers.ts`), never
through unprojection. The GPU ordinal is a **part** ordinal, not a row index: deck.gl's
`SolidPolygonLayer` draws one datum per polygon part and picks by datum index, so a feature with
several parts (a MultiPolygon, ADR-034 Decision 6) has several ordinals, and `partToRow` maps each
back to its one row. A point row is one part, so for a point open (`ScatterplotLayer`, one datum per
point) the ordinal is the row and `partToRow` is the identity. A line is one part holding one path:
a LineString row is one part (the identity again) and a MultiLineString row is one part per
linestring, drawn by one `PathLayer` datum each, so its ordinals differ from its rows. Every part of
one feature resolves to the identical result, and the pick ceiling (`limits.ts`) counts parts, line
parts or points. A pick returns up to its depth in objects, so a feature with several parts can fill
it alone: `pickedHere.ts` counts distinct features, and says that the pick "ended" only when deck
returned fewer objects than it was asked for and every object belongs to a batch the map holds.
A look draws only the batches that lie at the pixel (`pickReach.ts`, asked through the canvas's
`layerFilter` while deck picks). A hover is looked at when the pointer comes to rest over the map
and after a click on it; after a wheel zoom with the pointer still, an answer that stood is looked
at again; after a drag of the map it is looked at once the pointer has moved again, and while the
pointer moves no look is made.
The pixel is passed to deck and read back inside `WorkingCanvas.tsx` and never reaches `App.tsx` (rule 1);
what leaves is the pick, or a list of picks (`PickList.tsx`), each already resolved. A drawing buffer smaller
than the map can make the pick miss a feature (KNOWN-LIMITATIONS item 106).

Nothing in this cut needs `info.coordinate` for a legitimate reason (navigation, hover, or
candidate-geometry creation, per ADR-010 rule 2's permitted uses) — cut 1 has no digitizing path and
no cursor-driven navigation beyond what `controller: true` already handles internally. If a future
cut needs one of those, the value must be tagged as a **derived candidate coordinate**, per rule 2's
three limits — never treated as authoritative, never used to overwrite an existing vertex, and never
displayed untagged.
