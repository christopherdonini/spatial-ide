KL -36 CHECK RUN 2 AT 8a3f6cf1: sentences read 59; does not differ 55; differs 3; cannot say 1; left out for a labelled paragraph 49; item 1's sentence true no

Reviewed: release/v0.2 @ 8a3f6cf1487fb15b2f986e407f90f062eea76091 (the branch, at D:/wt/read-v02-1217b). Record: main @ ae2b45e046e37244c1032b2fe7f4045649a1c8f6 (at D:/wt/read-main-1217e).

**Verdict (AUTONOMY §22 mapping):** The first part has three sentences that differ from the tip's code and have no labelled paragraph under them at the tip. All three are untrue claims about what the app does, so they count as Correctness under the proportional-gates paragraph. Part A items 4 and 5 already rule the labelled paragraphs that would cover them. No word is proposed here: the advisor gives the words (ADV-2026-12-17-36 item 13).

## 1. Which sentences, and how the label was decided

- **Scope.** The visible lines of the first part sit above the heading "On main since v0.1.0 — not in any release yet" at line 242. From these I kept each sentence that says what the app, its installer, a published bundle or its viewer does, shows, refuses, carries or lacks.
- **Left out:**
  - provenance, "Corrected" and "Found by" lines, and record or process sentences;
  - advice (for example "Open bundles only from sources you trust");
  - the title and opening (Part A item 1, which was the first run's);
  - statements of the GeoParquet format itself (item 44's second sentence).
- **The label test.** A labelled paragraph stands under a sentence when it lies inside the same list item as that sentence and comes after it. A numbered item counts with its bulleted sub-items. For an unnumbered paragraph, the labelled paragraph that follows it before the next item counts. The label is the "On `main` (not the v0.1.0 artifact above)" family and "On main, fixed by …" (Part A item 2).
- **Items with a labelled paragraph:** 1 (label line 20), 2 (60), 3 (70), 4 (80), 10 (139), 15 (182), the unnumbered paragraph on per-tile filter queries (195), 42 (224) and 85 (239).
- **Items with none at the tip:** 5, 6, 7, 8, 9, 11, 12, 13, 14, 16, 29 and 44, and the unnumbered paragraph "Found 2026-11-16, true of v0.1.0". Part A items 4, 5 and 6 will add labelled paragraphs under item 9, the Found paragraph and item 14. They are not at 8a3f6cf1, so those sentences are read here.

**Left out for a labelled paragraph (49; paraphrase; the label's line in brackets):**
- **Item 1 (20), 3:** Windows only; one artifact, a Windows x64 installer, walked through on Windows; macOS and Linux not built, validated or claimed.
- **Item 2 (60), 11:**
  - two pinned CRSs and three refusals;
  - the catalog holds exactly two entries, in order;
  - only those two can be supplied, and they are the panel's only choices;
  - a file's own CRS is admitted only if it is easting-first;
  - never guesses, defaults or fetches;
  - no `crs` key, or `null`, is refused;
  - both give `engine.crs_undeclared` with its message;
  - the app then offers an assertion, records it as a claim, and saves nothing;
  - latitude-first is refused as `engine.axis_order_unsupported`;
  - EPSG:4326 is refused for that reason;
  - no axis order is refused as `engine.axis_order_unestablished`.
- **Item 3 (70), 4:** identity is required as a single integer column; the `id` column or a declared mapping, scanned at open; an integer that widens into u64, or a refusal with its message; no composite keys, nothing synthesized.
- **Item 4 (80), 5:** literal styling only; no categorical form and no `match` variant; no Colour by attribute, and the hover panel shows `id` only; the style is held in memory and never saved; opening keeps the style and clears the filter.
- **Item 10 (139), 4:** one file per session, no project file; one dataset, opening replaces it, no layer list; no project file and no saved style, the style kept; no CRS assertion saved, as the panel says.
- **Item 15 (182), 2:** no VC++ redistributable bundled; `MSVCP140.dll` is imported dynamically and the installer does not carry it.
- **Unnumbered paragraph (195), 5:**
  - per-tile queries refused by the filter-admission check never run;
  - the status reports not loaded, and features are not drawn until a pan or zoom;
  - the app cannot know whether an area is empty;
  - (correction) in some cases the status does not change and Cancel stays up;
  - over budget, the status names the render budget.
- **Item 42 (224), 6:**
  - Current view can publish an area the map no longer shows;
  - Current view is the default and publishes the area at the last pan or zoom;
  - Zoom to layer counts as a zoom;
  - after an Apply or Clear fit, or a resize, the map changes without the area following;
  - until the next pan or zoom, the earlier area is published;
  - the Row scope line says "the current viewport extent", as four numbers.
- **Item 85 (239), 9:**
  - a `<name>=<value>` folder makes every row read `<value>`;
  - where the file opens, nothing says so;
  - `ZONE=folder` does the same;
  - this holds for the parent folder and the grandparent;
  - `id=7` is refused;
  - `geometry=a` is refused;
  - no column other than `id` and the geometry is shown or published;
  - a filter is applied to the folder's value;
  - (the remaining sentences are record or advice).

The count is by hand and may be off by a few.

## 2. The rows (paraphrase of each sentence; symbols at 8a3f6cf1)

| Item / sentence | Result | Grounds at the tip |
|---|---|---|
| 5.1 Declared ceilings; a whole-file publish predicted above MAX_FEATURES is refused before anything is written | does not differ | `ceilings::check_reader_ceilings`, `ceilings::predicted_features`, called in `preflight_pinless_parts` (kernel/src/publish/mod.rs) |
| 5.2 The five ceiling values, declared limits and not measurements | does not differ | renderer/bundle-viewer/ceilings.json; `ReaderCeilings`, `parse_ceilings`, `ceilings_json_is_pinned_to_the_five_values_both_readers_share` |
| 5.3 Whole-file refusal at preflight with the quoted text; the dialog never opens and no destination is created | does not differ | `PublishError::ReaderCeilingExceeded` Display and `VIEWPORT_BBOX_ALTERNATIVE` (the text matches); `prepare_with_progress` returns `PrepareOutcome::Refused` from `preflight_pinless` before the pin and the prompt; `formatPublishRefusal` strips the code and shows the Display |
| 5.4 Current view is not predicted; refused only if its own rows exceed MAX_FEATURES, while writing, after approval, with nothing left | does not differ | `predicted_features` (a bbox gives `None`); `check_streamed_features` in `run_inner`'s partition loop; the staging removal in kernel/src/publish/mod.rs |
| 6.1 The prediction does not cover every ceiling | does not differ | `check_reader_ceilings` checks MAX_FEATURES and MAX_ATTRIBUTE_COLUMNS only |
| 6.2 MAX_RESIDENT_BYTES is checked at no stage; the viewer refuses at load | does not differ | no kernel read of `max_resident_bytes` in the publish path; renderer/bundle-viewer/src/main.ts checks `state.residentBytes > MAX_RESIDENT_BYTES` |
| 6.3 MAX_PARTITIONS is enforced only when partitions are written | does not differ | `run_inner`: `index >= spatial_engine::MAX_PUBLISH_PARTITIONS` (engine/src/stream.rs, 100_000) |
| 6.4 For Current view, MAX_FEATURES is enforced only as rows are written | does not differ | as 5.4 |
| 7.1 At overview zoom the view is declared partial, in words | does not differ | `residencyStatusText` (frontends/shell/src/residency/residencyStatus.ts) |
| 7.2 The within-budget and over-budget sentences as quoted | does not differ | `residencyStatusText` arms `candidate-within-budget` and `candidate-over-budget` with `viewportTotal` null; `viewportTotal` is always `null` in candidateArmSession.ts, so the "of ~N" form is not reached |
| 7.3 Filling can stop part-loaded, with the quoted sentence | does not differ | `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` |
| 7.4 A fuller view needs level-of-detail work not in this release | does not differ | `engine::lod::build_tiers` has no product caller; its only kernel call is in kernel/src/skp.rs `mod tests` |
| 8.1 A filter is never part of what is published | does not differ | `PublishScope::to_query` sends `filter: None` in both arms (frontends/shell/src-tauri/src/publish.rs) |
| 8.2 The bundle format cannot record a row filter, so the app sends none | does not differ | `bundle::Filter` has only `WholeFile` and `CoveringBboxIntersects`; `PublishError::RowFilterNotRecordable` in `preflight_pinless_parts`; `to_query` |
| 8.3 With a filter, Export interactive map… exports the view or the whole file, unfiltered | does not differ | `to_query`; the button label in `PublishControls` |
| 8.4 Current view plus a filter: the Export section and the dialog both show the quoted sentence | does not differ | `FILTER_SCOPE_SENTENCE` (the text matches); `filter_scope_sentence`; `PublishControls` (`filterActive && scope === "current"`); `PublishDialog` renders `prompt.filter_scope` |
| 8.5 Whole dataset: neither shows it; the row-scope line says the whole file, every row | does not differ | `filter_scope_sentence` returns `None`; `row_scope_sentence` `WholeFile` arm |
| 8.6 Hidden rows are in the bundle within scope; Current view takes rows whose bbox meets the extent | does not differ | `to_query`; the bbox condition in `Dataset::build_sql` (engine/src/stream.rs), `xmin <= ? AND xmax >= ? …` |
| 8.7 A filtered-subset bundle is bundle_version 2 and does not exist | does not differ | `bundle::BUNDLE_VERSION` = 1 |
| 8.8 Row scope options and the filter can change while the dialog is open | does not differ | `PublishControls`: the radios are disabled only by `currentViewOptionDisabled` |
| 8.9 The Export-section sentence follows the options and filter; the dialog does not change | does not differ | `PublishControls` renders from the live `scope` and `filterActive`; the dialog renders the prompt fixed at prepare |
| 8.10 The export follows the dialog; its row-scope line names the scope chosen at the click | does not differ | `prepare_with_progress` fixes `query` and `row_scope`; `row_scope_sentence` |
| 8.11 The worked example: Whole dataset then Current view leaves the sentence shown over a whole-file dialog | does not differ | as 8.9 and 8.10; `checkScope`'s `ScopeChange` set has no scope-choice member (frontends/shell/src/workspace/scope.ts) |
| 8.12 A filter changed before Publish means nothing is exported; the dialog closes and the panel says not run | does not differ | `executeInStagedScope` → `checkStagedScope` → `scopeChangedOutcome` (PublishPanel.tsx); `checkScope` compares `filterAsApplied` by value |
| 9.1 Title: "Polygons only, WKB only, and a covering.bbox is required" | **differs** (in part: "Polygons only") | `geoarrow::READABLE_GEOMETRY_TYPES` lists Polygon, MultiPolygon, Point, LineString and MultiLineString; `encoding_for_declared_types`. "WKB only" and "covering.bbox required" hold (see 9.2 and 9.3). |
| 9.2 Non-Polygon `geometry_types` refused with the quoted text; non-WKB refused with its quoted text | **differs** (in part: the first clause and its quote) | `encoding_for_declared_types` admits the five types. Its refusal is verbatim the format string "geometry_types {types:?} include types this engine does not read; it reads {}", not the quoted "include non-polygon types; this slice reads polygons only". A mixed-kinds set is refused with `MIXED_KINDS_DRAFT`. The WKB clause holds: `Dataset::open_inner`'s encoding gate, "geometry encoding is `{}`; this slice reads WKB-encoded GeoParquet only" (verbatim). |
| 9.3 No covering.bbox is refused when the view is queried | does not differ | `EngineError::NoCoveringBbox` raised where `self.covering()` is `None`, in the query and index paths of engine/src/dataset.rs; `no_covering_bbox_detail` |
| 9.4 A covering naming a missing column opens, is refused at query, and the refusal names the column | does not differ | `judge_covering` records the absent path; `covering_unusable_reason` ("the covering names `…`, which the file's schema does not contain"); `no_covering_bbox_detail` |
| 9.5 Ambiguous or misbound covering paths are refused at open, unless a path holds U+0000 | does not differ | `judge_covering` (the U+0000 check first, then the first ambiguous, misbound or inconsistent walk refuses) |
| 11.1 No reprojection, analytical or on screen | does not differ | no reprojection symbol in frontends/shell/src; `ViewportCrsMismatch` |
| 11.2 Data is read and drawn in its own CRS's coordinates; nothing converted | does not differ | the canvas draws engine coordinates (`offsetFrame`, `tileGrid`, no transform). Note: a file opened under the format default (item 2's labelled paragraph) is drawn in OGC:CRS84 as recorded, also unconverted. |
| 11.3 A viewport in another CRS is refused with the quoted text | does not differ | `EngineError::ViewportCrsMismatch` Display (the quote's "`…`" marks placeholders) |
| 11.4 Two datasets in different CRSs cannot be shown together | does not differ | one admitted dataset; `<WorkingCanvas key={admitted.dataset}>` in App.tsx |
| 12.1 A bundle must be served; the app does not serve it | does not differ | no HTTP server in frontends/shell/src-tauri/src; `tauri-plugin-opener` is registered, but the only `openPath` in frontends/shell/src is the E2E hook |
| 12.2 Static files over HTTP; the walkthrough's route is `serve-bundle.mjs` | does not differ | renderer/bundle-viewer/scripts/serve-bundle.mjs (`createServer`, argv root and port) |
| 12.3 The installed app ships no server script and no CLI; `--audit-show` needs a dev checkout | does not differ | tauri.conf.json `bundle.resources` (viewer dist, `viewer-asset-hashes.json`, `NOTICE.txt`), no `externalBin`; kernel/src/bin/publish-bundle.rs |
| 13.1 An unreported release leaves the hover re-pick off until the next release | does not differ | `pointerButtonDownRef`; `hoverRepickActionForCameraChange` returns `"cancel"` while the button is down (frontends/shell/src/canvas/pickResolution.ts) |
| 13.2 With no pointerup or pointercancel, every camera change cancels the re-pick, after zoom and pan | does not differ | as 13.1; `HOVER_REPICK_ON_PAN` = true; `scheduleHoverRepick` |
| 13.3 Any release in the window clears it; no restart; an open mounts a new canvas whose flag starts clear | does not differ | the `onPointerRelease` listeners on `window` (WorkingCanvas.tsx); `<WorkingCanvas key={admitted.dataset}>` |
| 13.4 After release, the readout returns only after the pointer moves with no button down | does not differ | `onPointerRelease` sets `lastPointerPxRef.current = null`; `createHoverRepickScheduler` emits nothing on a null capture |
| 13.5 It never picks at a pixel the pointer has left | does not differ | as 13.4 |
| 14.1 The installer is not signed | does not differ (by configuration) | tauri.conf.json `bundle.windows` has no certificate or sign command; no `signtool`, `certificateThumbprint`, `signCommand` or `TAURI_SIGNING` under .github, scripts or the shell config. Whether a release file is signed by hand after the build cannot be read; a `Get-AuthenticodeSignature` on the release file settles it. |
| 14.2 Authenticode reports NotSigned for `Spatial IDE_0.1.0_x64-setup.exe`; Windows may warn, Smart App Control may block | does not differ | a statement about v0.1.0's file. See note (b) on the name at the tip. |
| 14.3 No signature to verify; the published SHA-256 is the only check this release offers | cannot say | the first clause follows from 14.1. The second is a release act, not code. The v0.2.0 release page settles it. |
| 16.1 Bundles published before the fix, v0.1.0's included, mis-anchor wheel zoom; unfixable in place | does not differ | `ViewerAssets` copies the built viewer into each bundle (kernel/src/publish/viewer_assets.rs). The title is scoped by 16.3. |
| 16.2 The viewer is a frozen copy, so no shipped bundle takes a later fix; the effects | does not differ | as 16.1 |
| 16.3 Fixed for bundles from a build with PR #53 or later | does not differ | renderer/bundle-viewer/src/main.ts `sizeCanvasToClientBox`, `installResizeObserver`, the `canvas.width / canvas.clientWidth` ratio |
| 29.1 A bundle carries its author's viewer code, run sandboxed in the browser | does not differ | `ViewerAssets` (the viewer's JS is copied into the bundle) |
| 29.2 Bundles published before the fix keep a viewer that can stall and that reports the wrong error code | does not differ | historical; the mechanism is as 16.2 |
| 29.3 Frozen copy; no published bundle takes a later fix | does not differ | as 16.1 |
| 29.4 Fixed from PR #128: shape and offset checks, `partition-decode-failed` | does not differ | `decodePartition` in renderer/bundle-viewer/src/partition.ts (the G1 to G3 shape checks and the B1 to B4 offset bounds, each a `BundleFailure('partition-decode-failed', …)`) |
| 44.1 Epoch and `edges` are ignored, and a third axis too | does not differ | see 44.3 and 44.4 |
| 44.3 The app reads neither epoch nor `edges`; they appear nowhere in the app or a bundle | does not differ | no `epoch` or `edges` read in engine/src/geoparquet.rs or kernel/src/bundle/mod.rs. The only `"edges"` hits are corpus data under engine/compat-corpus. |
| 44.4 A third axis is read on the first two axes only | does not differ | `axis_order_from_projjson` (refuses fewer than two axes, reads `axes[0]` and `axes[1]` only) |
| 44.5 The shown and recorded axis order names those two; nothing reads the third | does not differ | as 44.4; `AxisOrder` variants |
| 44.6 The definition is kept whole; the manifest carries it and the viewer does not read inside it | does not differ | `crs_source_definition: crs.definition_json()` (kernel/src/publish/mod.rs); renderer/bundle-viewer/src/manifest.ts checks `source_definition` only as a string |
| F.1 (Found 2026-11-16) A first request that fails before any data: nothing drawn, and nothing on screen says it failed | **differs** (in part: "nothing on screen says it failed") | candidateArmSession.ts emits `{ kind: "candidate-first-look-failed", frame }` on such a terminal. `residencyStatusText` then shows `FIRST_LOOK_FAILED_NO_FRAME_TEXT` or `FIRST_LOOK_FAILED_TEXT`, verbatim "The map couldn’t load data from this file. Reopen the file to try again." and "The map couldn’t load data for this view. Pan or zoom to try again.". The "nothing drawn" clause holds. |
| F.2 After an open the map stays empty, and a pan or zoom loads nothing | does not differ | `establishFrameFromExtent` is a no-op on a null extent, so no grid frame and no tile plan follow a first look with no rows |
| F.3 After a filter the map is cleared, and the panel can still show the filter as applied | does not differ, by reading | `canvas?.clearAllTiles()` on reissue (candidateArmSession.ts); `applyFilterWith`'s `commitActiveFilter` runs on the issued request, not on data. Not run. |

## 3. Totals
- Sentences read: 59.
- Does not differ: 55.
- Differs: 3 (9.1, 9.2, F.1).
- Cannot say: 1 (14.3).
- Left out for a labelled paragraph: 49.

## 4. Item 1's sentence, "was not found to differ" (paraphrase of Part A item 1)

Not true of the first part at 8a3f6cf1. Item 9 (its title and its geometry-type refusal with the quoted text) and the Found 2026-11-16 paragraph ("nothing on screen says it failed") differ, and neither has a labelled paragraph under it at the tip.

Once Part A items 4 and 5 are written, each of the three differences found by this run has a labelled paragraph under it:
- Part A item 4 covers 9.1. For 9.2 it points to item 31, which describes the refusal but does not quote the tip's text.
- Part A item 5 covers F.1.

On that condition this run finds no other difference. Item 14.3 stays "cannot say" because it is a release act.

## 5. Notes for the advisor (outside these rows; for the first run's items or the advisor's words)
- **(a) Item 42 (left out, label line 224).** Its sentence that the Row scope line calls the area "the current viewport extent" is not the tip's text. `row_scope_sentence` gives, verbatim, "row scope: the map's extent when Export interactive map… was clicked (xmin {}, ymin {}, xmax {}, ymax {}) — not the whole file". The labelled paragraph at line 224 speaks of the fix but not of that line's words.
- **(b) The version at the tip.** frontends/shell/src-tauri/tauri.conf.json carries, verbatim, `"version": "0.1.0"`. frontends/shell/package.json and frontends/shell/src-tauri/Cargo.toml also say 0.1.0. Part A item 6 names the installer `Spatial IDE_0.2.0_x64-setup.exe`. Tauri names the NSIS file from productName and version; that naming rule is Tauri's and was not read in this repository. A build of the release's tagged tree, or the tree's version fields at the tag, settles it.
- **(c) Part A item 4's paragraph says "The app reads Polygon, MultiPolygon, Point, LineString and MultiLineString geometry."** That holds of the engine's open. Publishing is narrower:
  - `preflight_pinless_parts` refuses any dataset whose encoding is not the format's `geoarrow.polygon`, as `PublishError::GeometryEncodingNotPublishable`;
  - the viewer's `EXPECTED_ENCODING` is `geoarrow.polygon`.

  This is not a row of this check. It is named for the advisor's words.

## Commits read
- Branch: release/v0.2 @ 8a3f6cf1487fb15b2f986e407f90f062eea76091 (D:/wt/read-v02-1217b).
- Record: main @ ae2b45e046e37244c1032b2fe7f4045649a1c8f6 (D:/wt/read-main-1217e).

## Files read, with the part read
**Record:**
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-36-known-limitations-on-release-v0-2-part-a-words-part-b-four-fault-items-part-c-the-check.md, whole.
- state/consults/2026-12-05-platform-audit-release-v0-2.md: its Part 2 findings and Part 3 list (one read of a range, and one search), used as a lead only.

**Branch:**
- KNOWN-LIMITATIONS.md: from the top to the middle heading, plus one search for item 31's first line.
- kernel/src/publish/ceilings.rs, whole.
- kernel/src/publish/error.rs: the `CeilingExceeded`, `ReaderCeilingExceeded` and `refusal_detail` Displays.
- kernel/src/publish/mod.rs: `preflight_pinless_parts`, `preflight`, the encoding and session checks, plus searches.
- kernel/src/publish/viewer_assets.rs: the module docs and fn list.
- kernel/src/bundle/mod.rs: `BUNDLE_VERSION` and `Filter` (searches).
- kernel/src/skp.rs: test-module markers and `build_tiers` hits.
- kernel/src/bin/publish-bundle.rs: a search only.
- frontends/shell/src-tauri/src/publish.rs: `FILTER_SCOPE_SENTENCE`, `PublishScope`, `prepare_with_progress`'s head.
- frontends/shell/src-tauri/tauri.conf.json, whole.
- frontends/shell/package.json and frontends/shell/src-tauri/Cargo.toml: version lines.
- frontends/shell/src/publish/PublishPanel.tsx: the scope-change outcome, `executeInStagedScope`, `PublishControls`.
- frontends/shell/src/publish/PublishDialog.tsx: `filter_scope` and the buttons.
- frontends/shell/src/publish/formatPublishRefusal.ts: `formatPublishRefusal`.
- frontends/shell/src/workspace/scope.ts: `checkScope` and `ScopeChange`.
- frontends/shell/src/residency/residencyStatus.ts: the status texts and `residencyStatusText`.
- frontends/shell/src/residency/candidateArmSession.ts: the first-look terminal block, `establishFrameFromExtent`, and searches.
- frontends/shell/src/canvas/WorkingCanvas.tsx: the pointer listeners, plus searches.
- frontends/shell/src/canvas/pickResolution.ts: `hoverRepickActionForCameraChange`.
- frontends/shell/src/canvas/hoverRepickConstants.ts: `HOVER_REPICK_ON_PAN`.
- frontends/shell/src/App.tsx: the `WorkingCanvas` key and `applyFilterWith`.
- engine/src/geoarrow.rs: `READABLE_GEOMETRY_TYPES` to `encoding_for_declared_types`.
- engine/src/dataset.rs: the open's encoding gate, `covering` and `no_covering_bbox_detail`, `judge_covering`'s head, plus searches.
- engine/src/error.rs: the `NoCoveringBbox` and `ViewportCrsMismatch` Displays.
- engine/src/geoparquet.rs: `axis_order_from_projjson`, and a search for epoch and edges.
- engine/src/stream.rs: `MAX_PUBLISH_PARTITIONS` and the bbox SQL (searches).
- renderer/bundle-viewer/ceilings.json (search); renderer/bundle-viewer/src/main.ts and partition.ts (searches, and partition.ts's decode checks); renderer/bundle-viewer/src/manifest.ts (search); renderer/bundle-viewer/scripts/serve-bundle.mjs (search).

**Paths needed and not given:** none.

**Departures from the brief:**
- The ruling was read whole, not only Part C and Part A items 1 to 3.
- Notes (a) to (c) go beyond the rows. They are named and propose no words.

REPORT PATH: state/consults/2026-12-17-v0-2-docs-only-piece-known-limitations-adv-2026-12-17-36-clause-check-run-2-architect.md

No call was refused.
