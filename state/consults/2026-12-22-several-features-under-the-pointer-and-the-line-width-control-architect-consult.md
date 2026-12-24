BLOCK IV CONSULT AT c425292e: ways to know 5, recommended 1; ways to offer 4, recommended 2; the count can be true sometimes; width lives in the style document; ADR needed for A amendment, for B amendment; radius in the same change yes (the format's room for it; the control itself is the human's choice); first piece A, lines about 850; second about 1000; choices for the human 10

This was a reading only. No test, build or command was run, and no cost below is measured. Paths are relative to D:/wt/read-main-c425292e. Line counts are rough, and include tests.
What I say about deck.gl's own pick calls is knowledge from outside the repository, for 9.3.9, the version `frontends/shell/package-lock.json` pins. It is marked **[outside]**, and I read no dependency source.

# PART A. Several features under the pointer (P2, T2)

## A1. What happens today

**One path serves every case:**
- `onHover` in `canvas/WorkingCanvas.tsx` takes deck's one picked object, checks `isBelowPickResolution`, then calls `resolvePick`.
- A click goes through `createTapHandler` and `resolveClickPick` (`canvas/clickPick.ts`), which picks afresh at the tap's pixel.
- `PickResult` and `ClickPick` each hold one feature. No code on this path can represent two.

| Case | Hover | Click |
|---|---|---|
| Points that are close | Above the 9 px average: the id of the one symbol deck returns, the topmost. Below it: the named refusal | The same feature, or the same refusal |
| Points at the same coordinates, among spread points | The topmost id. No zoom separates them | The topmost |
| All points at the same coordinates | `averagePointSpacing` returns 0, so it is refused at every zoom | Refused at every zoom |
| Lines that cross | The line whose drawn pixel is nearest within `LINE_PICK_RADIUS_PX` (4); at the crossing, the topmost | The same |
| Polygons that overlap | The topmost, by draw order (batch order, then datum order) | The same |

**What the click then does** (`clickEffect`, `feature/clickEffect.ts`):
- **Navigate:** it inspects the feature. If one is pinned, the pinned one stays and the last-click line names the clicked one.
- **Select:** `applySelectionMode` changes the selection by the mode, for that one id. The inspected feature is untouched.

**Two findings that matter below:**
- **The refusal's text asks for something that cannot help.** `HOVER_BELOW_RESOLUTION_TEXT` says to zoom in. Where every point coincides, no zoom clears the refusal.
- **A click's result can be out of sight.** `initialLayoutState` opens the Inspector on its Layer tab, and `clickEffect` opens nothing. With another tab showing, or the Inspector closed, an inspected feature changes nothing the user can read.

## A2. Ways to know that more than one is there

1. **deck's `pickMultipleObjects` at the pixel, with a declared depth.**
   - *How* **[outside]**: it picks, hides the object found, and picks again, until nothing is found or the depth is reached.
   - *Finds:* points at the same coordinates, and a feature wholly hidden by another, among what is resident and drawn as pickable. The casing and highlight layers are not pickable, so they are not counted.
   - *Cannot find:* a feature in a tile that is partial or not resident, anything past the depth, or a polygon too small to cover a pixel.
   - *Frame and precision:* screen pixels in, ordinals out. Each ordinal goes through `partToRow` to the id, then to the authoritative coordinate (ADR-010 rule 2). Nothing is unprojected.
   - *Duplicates:* one datum is one part, so results must be reduced to distinct ids. Two overlapping parts of one feature use two of the depth.
   - *Cost, by reading:* one more pass and one more readback per object found, plus the last pass that finds nothing. Almost no memory.

2. **A search of the resident rows by geometry, on the host.**
   - *Finds:* every resident row at the place, hidden or not, with no depth limit.
   - *Frame:* f64 in the authoritative CRS. For points it can start from the picked point's own looked-up coordinate, so nothing is unprojected. For lines and polygons it needs the pointer as a tagged derived candidate, which rule 2 allows for hover feedback. That touches the ban in `canvas/PICKING.md` and its scan, `noCoordinateLeak.test.ts`.
   - *Cost:* no index exists, so each ask walks every resident vertex, up to `MAX_RESIDENT_VERTICES`.
   - *Weakness:* "the same place" for symbols that overlap on screen needs a pixel tolerance, which way 1 has by nature.

3. **deck's `pickObjects` over a small rectangle.** It reads one pass and returns only objects with a visible pixel **[outside]**. It misses a point wholly covered by another, so it fails the human's own example. Not usable alone.

4. **A kernel query for a small box.** The only way that reaches rows not resident. It costs a ticket and a stream per ask, and answers late. Unfit for a hover; possible later for a click.

5. **An index of equal coordinates, built as batches arrive.** Exact coincidence of points only: not close points, crossings or overlaps. It costs memory for the life of the map.

**Recommended: way 1.** If the run named at the end shows that it does not work with this project's layers, way 2 seeded from the picked point is the fallback for points.

**The cost is not measured.** The measurement that would show it:
- **What:** time from pointer event to readout, and frame time while the pointer moves, with one object, a crossing, and a pile at the depth limit.
- **docs/08's place for it:** "picking latency" and "input latency p95" in its Measured list, on its Points and Lines rows. Picking latency has no budget there. The budget that applies is the frame one, at most a vsync interval.
- **Today's figures:** none. `kernel/RESULTS.md` and the lines budget form both record picking latency as not measured.

## A3. What the hover can say, as facts

- **One found, and the pick ended by finding nothing more:** that id, as today.
- **Two or more distinct ids:** that several are there. This is true as soon as two are known.
- **A number:** true only when the pick ended before the limit, and only as "of the features the map holds now, with the filter applied".
- **When a number would be short:**
  - the depth was reached;
  - a covering tile is partial, still filling, or let go;
  - the Colour by or first-look refill is running;
  - the features are polygons too small to draw a pixel.
- **The depth was reached with only one id** (many parts of one feature): the id, and no statement that it is the only one.

**So:** the hover says "several", without a number. The click's list may give a number when the pick ended before the limit, and otherwise says that there are more. The hover needs a small depth, the click a larger one. Both are declared constants (ADR-010 rule 6).

**One known trap.** The hover's own pick and a separate pick have disagreed before (`shell-pick-paths-disagree-at-1280x801`, done). The new readout must take its ids and its "several" from one and the same call.

## A4. Ways to offer each of them on a click

**What holds in every way:**
- **One feature found:** today's behaviour, unchanged.
- **Pinned:** as today. A choice in Navigate while a feature is pinned names it and keeps the pinned one.
- **A recorded step holds nothing.** `StepIntent` is only `filter.apply` or `style.set`. ADR-036 §6 says "A selection alone is not a step." and §11 says "no step writes a feature id until it is settled" (both verbatim).
- **Identity:** the list holds ids of this open only. On the session tier an id is a row position within the open (ADR-016 Amendment 1), so the list must end with it.
- **Points and lines** differ only in the radius the pick is given.

1. **A list in the Inspector's Feature tab.**
   - *Behaviour:* nothing is inspected or selected until one is chosen.
   - *Keyboard:* ordinary buttons.
   - *Closes:* on a choice, another click, a filter change, or the open's end.
   - *Weakness:* it can be out of sight (A1). Opening the Inspector for it resizes the map, which breaks the third rule.

2. **A temporary list at the pointer, over the map.**
   - *Navigate:* choosing one does what clicking that feature alone would do.
   - *Select:* nothing changes until one is chosen. The mode then applies to that one id.
   - *Keyboard:* focus moves to the list, arrows and Enter choose, Escape closes and returns focus to the map. Today no key can pick on the canvas, so a keyboard user cannot open the list. That gap exists now and is not closed here.
   - *Closes:* on a choice, Escape, a click elsewhere, any camera or size change, a filter change, another open, or the session's end.

3. **Repeated clicks step through them.** No new surface. But in Select with toggle, a second click undoes the first; nothing shows how many there are; and there is no keyboard way.

4. **The topmost acts at once and the others are listed beside it.** Faster for the common case. In Select it changes the selection for a feature the user may not have meant, and it keeps the topmost looking like the answer, which is what the human objected to.

## A5. The three rules

| Way | Says which records, beside its control | Scrolling | Never moves the map |
|---|---|---|---|
| 1 | Each row is one named record; the list says how many, or that there are more | Scrolls the panel only | Kept only if the Inspector is never opened by the click |
| 2 | The same, and in Select the mode is stated in the list | A wheel over the list scrolls the list; it neither zooms the map nor changes the choice | Kept: it lies over the map and is not pinned |
| 3 | Not kept: nothing says which records or how many | No control | Kept |
| 4 | Not kept in Select: it acts before the list is read | As way 2 | Kept |

## A6. Recommendation

**The smallest piece that answers the human's words:** way 1 to know, way 2 to offer.
- **Hover:** "several" when two or more distinct ids are found, and no id then.
- **Click:** the list, with nothing done until one is chosen.
- **Points and lines:** at every zoom, so zooming is never required.
- **Polygons:** above the 9 px rule only, through the same path. Below it a polygon can draw no pixel, so a list there could not be called complete.
- **Limit reached:** above the 9 px rule, the list names those found and says there are more. Below it, the refusal stands, because the first few of an unknown number are an arbitrary answer.

**A second piece could add:** choosing several or all in Select; an attribute value beside each id; a highlight of the row under focus; a keyboard way to pick; a kernel query for rows not resident.

**Files:**
- *Canvas:* `pick.ts`, `clickPick.ts`, `pickResolution.ts` (the camera-change and settle decisions need a "several" state), `HoverReadoutView.tsx`, `WorkingCanvas.tsx`, one new list component, `PICKING.md`.
- *Shell:* `feature/clickEffect.ts`, `feature/FeatureTab.tsx` (the last-click line), `App.tsx`, `styles.css`.
- *Records:* ADR-028, `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`.
- *Tests:* the units beside each file, one end-to-end run, and a fixture with two points at identical coordinates among spread ones. The walkthrough describes the present pile file as five points within about 7 cm, not identical.

**Size:** about 350 product lines and 500 of tests and fixture.

**Form and gates:** the full form, with reviewer and architect. It adds user-visible behaviour, passes 150 lines and 8 files (`governance/AUTONOMY.md` §21c), and changes a stated guarantee (§21a). The measurement in A2 belongs in the form with its limit declared before the run. If the hover misses the limit, the extra passes move to when the pointer rests.

**KNOWN-LIMITATIONS:**
- **36 and 38** change in substance.
- **60** gains the case of overlapping polygons above the threshold.
- **52** describes what the hover shows, and needs a read for the "several" state.

**ADR-028 item 4: an amendment, on the human's word, before the code.** Its text (verbatim): "Picking below a declared pixel-size threshold refuses by name rather than returning a plausible-but-arbitrary feature (ADR-010 rule 6 discipline)." The refusal has no condition, so a note cannot admit an answer below the threshold. Skeleton:
- *Context:* the P2 and T2 answers; coincident points are refused at every zoom.
- *Decision:* below the threshold, naming one feature out of several stays refused. For points and lines, a pick that ended before its declared limit has returned every feature drawn at that pixel, and may be answered: one is named, several are stated as several and listed. A pick that reached its limit is refused as before. Polygons are unchanged.
- *Consequences:* the refusal rests on the result for two kinds and on the average for the third. No completeness is claimed for rows not resident. The refusal's text is the human's to reword.

# PART B. The Line width control (T4)

## B1. What happens today

- **Set:** `LINE_WIDTH_PX` = 2 in `canvas/buildLayers.ts`, a shell constant. `ResolvedDrawParams` carries no line width, and neither does `StyleState`.
- **Read:** only in the line branch of `buildLayers`: `getWidth` for the line, and `LINE_WIDTH_PX + 2 * draw.outlineWidth` for the casing.
- **Outline width on a line:** it draws a non-pickable casing beneath, that many pixels showing on each side. The line keeps its width.
- **Saved today:** a line layer's style is saved as a version-1 document that says `polygon` (`workspaceOf` in `project/saveProject.ts`; ADR-036 Amendment 1 item 1 says "whatever the dataset's geometry", verbatim). It holds no width.

## B2. Where the width can live

**Undo and redo:** the app has neither for style today (ADR-022, Consequence (a)), so no way gains or loses one.

**Publish:** a line dataset is refused before anything is written (`preflight_pinless_parts`; item 32). So no way changes a bundle today, and the viewer draws polygons only.

1. **In the style document, as style version 2.**
   - *Why a version:* ADR-017 §5a refuses unknown keys at every level, every member is required, and geometry is the one word `polygon`. `renderer/src/style.rs` enforces this. The one-time exception for changing v1 in place is spent (ADR-022).
   - *Save and Reopen, a step, Recover:* it survives all three, once each place is widened.
   - *An older build, on the project file:* it refuses the whole project by name, because `style_document` in `kernel/src/project/file.rs` refuses what the renderer refuses.
   - *An older build, on the session history:* this depends on the step's shape. A new property inside `style.set` changes a registered action, so by ADR-036 §3 the file's `version` must rise. A **new action** raises only `actions`, and an older build then keeps the step byte for byte. I lean to the new action.
   - *This build, on a file without it:* a version-1 document on a line layer reads as 2 px.
   - *Keeps polygons safe:* write version 2 only for a layer that needs it. A polygon project then stays version 1 and opens in older builds.
   - *Persistence format:* yes. Amendments to ADR-017 §5a, ADR-022 and ADR-036. A changed `StepIntent` also needs the next SKP literal (it is `skp/0.18` now).

2. **In the shell's workspace state alone.**
   - *Save and Reopen, a step, Recover:* lost in all three. The line returns to 2 px, and Save would have to say so, as it does for a clicked selection.
   - *Older builds, files:* nothing changes. No persistence format.
   - *ADR:* it puts a style value outside the one style model (ADR-022 Decision 1), and Decision 4 leaves a frontend rendering plumbing only. It needs an appended note at least.

3. **A new member of the project's `workspace`, beside the style.**
   - *Save and Reopen:* survives. *A step, Recover:* only with the same step work as way 1.
   - *An older build:* refuses the project, because the member set is closed.
   - *This build, on a file without it:* needs a rule for the older project version.
   - *ADR:* an ADR-036 amendment with a project `version` step. It costs as much as way 1 and splits the style in two.

**Not ways:** reusing `outline_width`, which the human refuses; and browser storage, which is a second, unversioned persistence.

## B3. What the control must be, as facts

- **Per layer.** The app has one layer today, so it is that layer's. The other style values are kept when another file is opened (`admit` in `workspace/workspaceState.ts`), so a width would carry over too unless decided otherwise.
- **Shown for a line layer only.** `StylePanel` is not told the geometry kind today, so `App.tsx` must pass it.
- **Default 2 CSS px, the same size at every zoom.** Reset returns to it.
- **At once, and one step per edit.** The panel already splits this: `onChange` per tick draws, and `onCommit` on release records.
- **Apart from Outline width.** The casing stays width + 2 × outline. A wider line keeps the same outline showing on each side, and a thicker casing never thickens the line.
- **Range.** Above 0, because 0 hides the line while the layer still looks present; 1 is the plain minimum. The document already bounds the outline at 64 (`MAX_OUTLINE_WIDTH`), so 64 is the consistent ceiling. A slider may stop lower.
- **Pick tolerance.** It runs from the drawn pixel, so a wider line is easier to hit with no change to the 4 px. The casing stays unpickable.
- **The refusal at a coarse zoom.** It compares the lines' extent, not their width, so it does not move. Wide lines cover each other sooner, which makes Part A's "several" more frequent.
- **The highlight must follow.** `HIGHLIGHT_OUTLINE_WIDTH_PX` is 3 and the wider underlay is 7. On a line wider than 3 px the highlight becomes a stripe inside the line, so both must grow with the width.

*Lead only, from the design prototype `Map-Studio-Finder.html`:* it has a "Line width" slider from .25 to 9 px and names the outline "Casing on each side". It also has an operation "List features at the same location", whose text says not to guess the top.

## B4. A radius for points

It belongs to the same format decision, though not necessarily to the same control. Item 35 records the same shape of gap: a shell constant of 4 px, and a document that has no point geometry. The rulings of rounds 62 and 63 put both with style v2 in the same words. Deciding `line` alone would mean a second version, and a second refusal by older builds, for the point. So the amendment should define point and line together. The human asked for the width, and of the radius said only (verbatim) "idk about the radius cannot find it anywhere", so whether a radius control ships now is theirs. If it does, the highlight rings (7 and 11 px) must follow it, as the line's highlight must.

## B5. The three rules

- **Records:** the control acts on the whole layer. Beside it, it says so, with the row count when known. A change of style reads and changes no record.
- **Scrolling:** the panel's disclosure starts collapsed, and a wheel over the panel must scroll it and never change the slider, open or not. A test must prove it on the real control.
- **The map:** a width change redraws the lines. It moves neither camera nor layout.

## B6. Recommendation

**Way 1, with the amendment first.** The human wants a width to set and keep, and way 2 would lose it at the first Save and Reopen. Way 2 is an honest interim only if the human prefers to see the control sooner.

**What the amendment must decide:**
- the geometry words and members for line and point;
- the ranges, and what fill and outline mean for each;
- which version a writer writes, by geometry;
- how a version-1 document on a line or point layer is read;
- the step's shape: a new action or a new file version;
- what publish says to a version-2 style;
- whether style v2 comes ahead of `briefb-b3-publish-v2`, where the rulings placed it.

**Files:**
- *Renderer:* `renderer/src/style.rs`, `compiled.rs`, `renderer/style-ts/src/style.ts`, the agreement vector and its tests.
- *Protocol:* `protocol/skp/src/v0/commands.rs`, `mod.rs`, `SKP-V0.md`, fixtures.
- *Kernel:* `session_history.rs`, `recovery.rs`, `project/file.rs`, `project/mod.rs`, and the publish refusal.
- *Shell:* `style/document.ts`, `style/StylePanel.tsx`, `workspace/viewTransitions.ts`, `skp/types.ts`, `canvas/buildLayers.ts`, `canvas/highlightLayers.ts`, `App.tsx`.
- *Records:* the ADR amendments, `KNOWN-LIMITATIONS.md`, the walkthrough.

**Size:** about 450 product lines and 550 of tests. Way 2 would be about 300 in all.

**Form and gates:** the full form, both gates. The wire, an ADR and a persisted format are touched (§21a). The end-to-end proof is: set a width, save, reopen, and read it back from the drawn map. A second proof is a version-1 line project opening at 2 px.

**KNOWN-LIMITATIONS:** 37 changes in substance. 35 changes at least where it says the document has no point geometry. 4 and 76 need a read for what a save and a recovery hold. 32 stands.

# PART C. Both together

**A goes first.** It touches no format and no wire, and it answers "not acceptable", the stronger of the two verdicts. Its amendment is one paragraph. B's amendment can be drafted while A is built, so B does not wait idle. A wider line also makes several-at-once more common, so A's answer should exist before B ships.

**Shared by file:** `App.tsx`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`. `pickResolution.ts` is A's; B only relies on it. If A's second piece highlights a list row, `highlightLayers.ts` becomes shared.

**Also changed by pull request 466:** `App.tsx` and `KNOWN-LIMITATIONS.md`, by both pieces. Neither piece needs `admission/AdmissionPanel.tsx`, `project/RecoveryOffer.tsx` or their tests.

**What only the human can decide:**
1. **Hover over several:** it says several are there and names none; or it names the topmost and says there are others.
2. **Where the click's list appears:** at the pointer, over the map; or in the Feature tab.
3. **What the click does first:** nothing until one is chosen; or it acts on the topmost and lists the others.
4. **At a coarse zoom, for points and lines:** hover and click both answer; or only the click; or both stay refused.
5. **A pile larger than the limit, when not refused:** list the first ones and say there are more; or refuse and name the limit.
6. **Overlapping polygons:** included now; or points and lines only.
7. **The width's life:** saved with the project from the start, with style v2 ahead of bundle v2; or for the session only now, and saved when bundle v2 comes; or nothing until then.
8. **The width's range:** 1 to 64 px; or a shorter one, with or without fractions.
9. **Opening another line file:** the width carries over like the other style values; or returns to 2 px.
10. **The point radius:** a control in the same piece; or only its place in the format; or neither now.

# WHAT A READING CANNOT SETTLE

| Open point | What settles it |
|---|---|
| Whether `pickMultipleObjects` hides a found object correctly with this project's point, line and polygon layers, and restores it after | One run: two points at identical coordinates, a crossing, and two overlapping polygons return both ids, twice in a row, with an ordinary pick after |
| What the extra passes cost while the pointer moves | The measurement in A2, on both the Points and Lines classes |
| Which depth limits suit | The same run, with piles of several sizes |
| Whether hover and click agree at one pixel | An end-to-end hover then click at the same place, at more than one window size |
| Whether the settle re-pick handles "several" with no flicker | A wheel-zoom run over the pile file |
| Whether a wheel over the slider can change it | A component test and one run in WebView2 |
| How an older build answers a version-2 project | Opening one with the last build before the change |
| Whether highlights read well on wide lines | A walkthrough row at widths 2, 4 and the ceiling |

# FILES READ

**Whole:**
- *Rulings:* the block (iv) answers; the 2026-12-17 design direction; rounds 62, 63 and 64.
- *Docs:* ADR-010, ADR-022, ADR-028, ADR-034; `docs/08_Testing.md`.
- *Canvas:* `pick.ts`, `clickPick.ts`, `pickResolution.ts`, `hoverRepickConstants.ts`, `HoverReadoutView.tsx`, `buildLayers.ts`, `highlightLayers.ts`, `limits.ts`, `PICKING.md`.
- *Shell:* `workspace/selection.ts`, `workspaceState.ts`, `viewTransitions.ts`, `stepRecorder.ts`; `style/document.ts`, `StylePanel.tsx`, `Legend.tsx`, `styleConstants.ts`; `feature/clickEffect.ts`, `FeatureTab.tsx`, `FeaturePanel.tsx`; `layout/StudioLayout.tsx`, `layoutState.ts`, `actionRegistry.ts`; `project/saveProject.ts`.
- *Renderer:* `style-ts/src/style.ts`, `src/style.rs`, `bundle-viewer/src/render.ts`.

**In part:**
- ADV-2026-12-06-02 (items 8 and 9) and ADV-2026-12-16-10 (item 6).
- ADR-016: Decision to Open, and its headings. ADR-017: §5a, and a search. ADR-036: §2 (from its closed key sets) to §5's table, §6 to Amendment 1 item 1, and a search.
- `KNOWN-LIMITATIONS.md`: items 4 to 8, 32 to 41, 43, 51, 52, 59 to 62, 64, 65, 70, 71, 76, 84 and 87, and a search for hover, click, width and radius.
- `canvas/WorkingCanvas.tsx`: from the top to the props, the refs and pick helpers to `render`, and the pointer listeners to the end of the `Deck` construction. `App.tsx`: `handleRecovered` to `answerOpenAsk`, `handleClickPick` to `handleSaveProject`, and the map, status and inspector slots.
- `project/openProject.ts` (`reopenApply` and above); `project/reopenNotices.ts` and `skp/types.ts` (search).
- `kernel/src/session_history.rs` (`Reached`, `prepare`, `style_params`, the registry); `recovery.rs` (`KeptIntents` to `read_kept_intents`); `project/file.rs` (`workspace` to `view`); `project/mod.rs` (`differs`); `publish/mod.rs` (`preflight_pinless_parts`); `kernel/RESULTS.md` (search).
- `protocol/skp/src/v0/commands.rs` (`RecordStepRequest` to `PxUnit`).
- `governance/AUTONOMY.md` §21a to §21d; `governance/PLAN.yaml` (both nodes, `briefb-b3-publish-v2`, the pick-paths node); the lines budget form (search); `MANUAL-WALKTHROUGH.md` rows P1, P2, T2, T3, T4; `styles.css` and the end-to-end scripts (search only).
- `state/drafts/design/`: a search of the prototype and the notebook, as a lead only.

Three reads did not return a file: two of `KNOWN-LIMITATIONS.md` passed the Read tool's size limit and were narrowed and read again, and one search named an ADR-010 path that does not exist and was repeated with the right one.

REPORT PATH: state/consults/2026-12-22-several-features-under-the-pointer-and-the-line-width-control-architect-consult.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's consult for the two requests of block (iv), by ADV-2026-12-22-02 item 2, whole as it arrived, its lines without the two-space indent the message frame adds (26560 bytes, sha256 eb9accbf6b5ed71dfe4b3df057a384d7d35b007835867ccaa916cedb10511177). A reading: nothing is built on it before the human's word (ADV-2026-12-16-10 item 6).*
