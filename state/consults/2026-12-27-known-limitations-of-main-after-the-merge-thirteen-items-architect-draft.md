DRAFT: known limitations of main after the merge: items read 13, standing 8, changed 5; sentences of the human's untrue 0; places changed in all 11.

REPORT PATH: state/consults/2026-12-27-known-limitations-of-main-after-the-merge-thirteen-items-architect-draft.md

**What the counts mean.** Main's list holds none of the thirteen: by heading search it has items 1 to 62, 64 to 90 and 104 to 114. They are items of the v0.2.0 list. So I asked of each: does the release's text hold of main's code, and is it already said on main?
- **Standing, 8.** Two come with the release's words unchanged: 103 and 123. Six need no words on main: 96, 97, 102, 118, 122 and 125.
- **Changed, 5.** They come with new words: 94, 95, 98, 101 and 126.
- **Places, 11.** The title with the opening, the heading with its paragraph, a paragraph under item 9, seven items, and row N9.

All thirteen are the advisor's wording, by their comments. Everything here was read, not run. No file was changed. M is main's checkout, V is the release's.

## 1. The items

**"Not released".** No sentence I read calls a change unreleased where v0.2.0 has it. Items 90 and 105 say so of changes that v0.2.0 lacks, so they stay true. Only the heading fails (answer 2).

| Item | On main | Symbol |
|---|---|---|
| 94 | Comes, changed. The marks are still there. "In v0.2.0", "not in this release" and the counts do not fit main. I did not check the counts, so they are dropped | `FeatureTab.tsx`, `surfaceRegistry.ts`, `Legend.tsx` |
| 95 | Comes, changed. "Applied:" is repaired: the panel says "Saved with the project, not applied to the map:". The empty map remains. Item 85 says it only for a column that came from a folder's name | `handleReopened`, `writeMark` in `App.tsx`; `FilterPanel` |
| 96 | Repaired; does not come | `onKeyDown` in `CommandBar.tsx` returns when the draws are behind the draft |
| 97 | Repaired; does not come | `handleViewportChange` plans again once the view fits |
| 98 | Comes, changed. The fault of the count is repaired: a row already held costs nothing. What remains is a feature that goes with an area outside the view | `ingestTileBatch`; `evictTile`, `lostIds`, `isTilePartial` in `tileResidentSet.ts` |
| 101 | Comes, changed. True of main. Two additions: Problems shows nothing either, and a refused filter can leave the map empty | `build_sql` in `stream.rs`; `logMintRefused`; `applyFilter` |
| 102 | Does not come. Items 107 and 113 say it. Its clause that the refusal does not show in the strip is untrue on main | `tellLoadFailure` in `candidateArmSession.ts` |
| 103 | Comes, words unchanged. Not said on main | `GeoMeta::parse`, `parse_bbox_member` in `geoparquet.rs` |
| 118 | Repaired; does not come. See the narrow case below | `relinquishFill` calls `cancelViewportDebounce` first |
| 122 | Does not come. Item 107 says it | item 107, third to sixth sentences |
| 123 | Comes, words unchanged. The check for repeated entries reads the file's own text, not a pasted one | `open_inner` in `dataset.rs`; `coordinate_unit_from_definition`; `validate_assertion_shape` checks a blank name and the length only |
| 125 | Repaired; does not come. Item 113 says what the line then says | `failedCoveringTerminals` no longer takes the first load's failure |
| 126 | Comes, changed. A replaced load's rows are now dropped, so the map does not fill from it. Before any tile grid exists, a pan asks for nothing | `reissueUnrestricted`, `issueUntiledQuery`, `applyFilter`; `acquire` in `pool.rs` |

**The sentence under item 9** (missing column) is the human's and is true: the file opens, and `no_covering_bbox_detail` names the column. The words around it describe v0.1.0. Main has no paragraph saying that "Polygons only" no longer holds, so one is added.

**The narrow case of 118.** A double-click or a zoom key may move the map for a moment after Cancel is pressed; the later report then starts loading again. This needs timing, so it gets no item. I read this from comments in `WorkingCanvas.tsx`, not from the map library.

### Item 9: the added paragraph

OLD is the end of the comment that closes item 9 (byte-copied; it stays):
```
CC-7, engine/tests/covering_case_collision.rs:418-439 @ 203ceef1beae60acbd9590060bba7bd0cb0fc2fc sha256:cd1936399389026df219a53988e5ca9718f75c361b893afa00119f70dd335ae9. -->
```
NEW, after that line and an empty line:
```
   **On `main` (not the v0.1.0 artifact above).** The app reads Polygon, MultiPolygon, Point, LineString and MultiLineString geometry, so the title's "Polygons only" and the first refusal quoted above hold of v0.1.0 alone. Item 31 says which files are still refused, and item 32 which files that open cannot be published. For a file whose `geo` metadata declares no `covering.bbox`, or whose `covering.bbox` names a column the file does not contain, what is refused is each request the map makes for the tiles of a view, and that refusal shows in the Console, not on the map; the map draws at most 10,000 of the file's rows (item 101).
   <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words: the paragraph of v0.2.0's list under this item, with "On `main`" for its first words, ruled for main in <ruling>. Where the code does this, by symbol: encoding_for_declared_types in engine/src/geoarrow.rs; build_sql in engine/src/stream.rs refuses NoCoveringBbox only for a request with an area; no_covering_bbox_detail in engine/src/dataset.rs; logMintRefused in frontends/shell/src/streaming/tileViewportStreamManager.ts. -->
```

### The seven items

They go at the end of the file. OLD is the end of the last line (byte-copied; it stays):
```
32 elements carry role="status" or role="alert" and none uses aria-live. -->
```
NEW, after that line and an empty line:
```
<!-- A line at column 0, so that item 94 starts its own list and renders as 94 (as for item 42, PR #215 gate 1, D-2). -->
94. **Some of the text the app shows begins with `[P6 placeholder]`.**
    The mark was put on a string whose wording the operator had still to see. On `main` many strings still carry it, and some of them the operator has left marked. The mark says nothing about your file or your data.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in <ruling>; the number is that of v0.2.0's list. Marked strings, by file: frontends/shell/src/console/surfaceRegistry.ts, feature/FeatureTab.tsx (two of its lines that begin "Last click"), style/Legend.tsx, and engine/src/geoparquet.rs. That the operator left some marked: item 31's comment. Not covered: how many there are. -->

95. **After Open project the map stays empty when the data no longer has a column that the saved filter names.**
    This can happen when the project's data file has been replaced by one that lacks a column named by the saved filter, or by a filter card that is on. The project opens, but the map's first request for data is refused, and the map stays empty. The refusal has the code `skp.filter_unknown_column`, and its message names the column. The Filter section shows the filter as *"Saved with the project, not applied to the map:"*. A pan or a zoom loads nothing. To fill the map, press Clear in the Filter section, apply a filter that the data can take, or change the cards so that no card that is on names the column. Read from the code; the app was not run with a replaced data file.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in <ruling>; the number is that of v0.2.0's list, whose item says that the section shows "Applied:", which main has repaired. Where the code does this, by symbol: handleReopened sets the saved filter and its mark before the first request, and endMarkIssued ends the mark, in frontends/shell/src/App.tsx; FilterPanel in frontends/shell/src/filter/FilterPanel.tsx; onCameraChange in frontends/shell/src/streaming/tileViewportStreamManager.ts answers no-frame, since no load has set a tile grid. Item 85 says the same for a column that came from a folder's name, and its comment names the tests and the app step E-REFUSED, on a project file edited to name such a column. -->

<!-- A line at column 0, so that item 98 starts its own list and renders as 98 (as for item 42, PR #215 gate 1, D-2). -->
98. **When the map is near its render budget, a feature in the view can go from the map until a later pan or zoom brings it back.**
    The map keeps one copy of each feature, with the load that brought it first: the load of one area, or the first load after an open or a change of the filter. When new data would take the map past its render budget, the map lets go of areas outside the view, the farthest first, and last of what the first load brought. A feature kept with one of these can go from the map with it, although it lies in the view and an area of the view carried it too. The status line then does not say that all features in view are shown. Once that area of the view is no longer loading, the next pan or zoom that still shows it asks for it again. That can be put off while the view is over its render budget with no room left, or while too many areas wait to be loaded. Found by reading the code; not run in the app.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in <ruling>; the number is that of v0.2.0's list, whose item also tells of a count that main has repaired. Where the code does this, by symbol: ingestTileBatch in frontends/shell/src/canvas/tileIngest.ts counts only rows not held; planTileEviction in frontends/shell/src/canvas/tileResidentSet.ts orders the areas, the first load's last; evictTile there records the row in lostIds of the area in view, and isTilePartial then reads that area as incomplete; isTileWhole in frontends/shell/src/residency/candidateArmSession.ts is what the status line and the next plan read. -->

<!-- A line at column 0, so that item 101 starts its own list and renders as 101 (as for item 42, PR #215 gate 1, D-2). -->
101. **A file whose `geo` metadata declares no `covering.bbox` opens, the map draws at most 10,000 of its rows, and the refusal of the map's other requests shows in the Console, not on the map.**
    A GeoParquet file whose `geo` metadata declares no `covering.bbox` opens. So does a file that declares one the app cannot use, such as one naming a column the file does not contain, except where item 53 says that the open is refused. The map's first request after the open asks for rows from anywhere in the file and is not refused for this. It brings at most 10,000 rows, and the map draws no others. Every request the map then makes for the tiles of a view is refused with the code `engine.no_covering_bbox`. The refusal shows in the Console, with an entry for each tile asked for, and in the app's session log. It does not show on the map, in the attention strip or in Problems. A pan or a zoom brings no more rows: it asks for the tiles of the new view, and each is refused the same way. Once the tiles of a view have all been refused, the status bar can say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."*, though a pan or a zoom loads nothing more. Applying a filter or clearing it asks again for at most 10,000 rows from anywhere in the file, taken from the rows the filter matches; a filter that matches fewer than 10,000 rows brings all of them. If a filter is refused after you have panned or zoomed, the map can stay empty until you clear the filter or apply one that is accepted. A file written again with a usable `covering.bbox` is not refused this way.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in <ruling>; the number is that of v0.2.0's list. Where the code does this, by symbol: build_sql in engine/src/stream.rs refuses NoCoveringBbox only for a request with an area; judge_covering in engine/src/dataset.rs; UNTILED_FIRST_LOOK_ROW_LIMIT, read by issueUntiledQuery in frontends/shell/src/residency/candidateArmSession.ts; logMintRefused in frontends/shell/src/streaming/tileViewportStreamManager.ts writes the session log alone; isFillComplete reads a refused tile as not whole. After a refused filter: applyFilter in frontends/shell/src/App.tsx asks for the last view reported, which is an area and is refused, after reissueUnrestricted has emptied the map. The operator opened such a file at the sitting of 2026-12-06, on a build for version 0.2, and saw the error in the Console alone. Read only: this text on main. -->

<!-- A line at column 0, so that item 103 starts its own list and renders as 103 (as for item 42, PR #215 gate 1, D-2). -->
103. **A file whose `geo` metadata holds a bare `NaN` or `Infinity` is refused when it is opened.**
    A GeoParquet file's `geo` metadata is read as JSON when the file is opened, and the parser the open uses reads no `NaN`, `Infinity` or `-Infinity`. A file whose `geo` metadata holds one of them written bare, for example as a value in the geometry column's `bbox` member, is refused at open with the code `engine.geo_metadata`, whose message says that `geo` is not JSON. The Layers region shows the refusal, and the Console lists the open as refused. A file written with `null` in those places of the `bbox` member instead is not refused for them: the open reads a `bbox` member that does not hold four or six numbers as if the member were absent. A file written again with numbers there, or with no `bbox` member, is not refused for it either.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words: item 103 of v0.2.0's list, unchanged, ruled for main in <ruling>. Where the code does this, by symbol: GeoMeta::parse and parse_bbox_member in engine/src/geoparquet.rs; AdmissionPanel, in the Layers region, in frontends/shell/src/App.tsx. Where a file holds more than one `geo` key, this is said of the first; item 108 says what is shown of another. -->

<!-- A line at column 0, so that item 123 starts its own list and renders as 123 (as for item 42, PR #215 gate 1, D-2). -->
123. **A coordinate system definition that you paste, and that gives an entry twice, is read by the later one, with no message.**
    When the app lets you paste a definition for a file that declares no coordinate reference system it can use, and the text gives the same entry twice in one place, the app reads the later one, and nothing says so. Before you paste, check that no entry stands twice, or pick one of the app's own definitions if your data uses it. Found by reading the code; met in no run.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words: item 123 of v0.2.0's list, unchanged, ruled for main in <ruling>. Where the code does this, by symbol: CrsAssertionForm in frontends/shell/src/admission/CrsAssertionForm.tsx takes the text; open_inner in engine/src/dataset.rs and coordinate_unit_from_definition in engine/src/geoparquet.rs each read it into a JSON value, which keeps the later of two equal entries. The refusal of item 108 is check_repeated_members, called by GeoMeta::parse on the file's own text alone. -->

<!-- A line at column 0, so that item 126 starts its own list and renders as 126 (as for item 42, PR #215 gate 1, D-2). -->
126. **When the filter is changed several times while earlier loads still run, a change can be refused, and the map can then stay empty until you act.**
    Each change of the filter starts a new first load and does not stop the one before it. The app can run only a few loads of a file at once (item 56), so a further Apply or Clear can be refused: the Filter section then shows the code `engine.connections_exhausted`, and the filter before stays in force. By then the map has been emptied. The app asks once more for the filter before, and if that is accepted the map fills again by itself. If it is refused too, the map stays empty. Wait a little, and then pan or zoom, or apply the change again. If you changed the filter before the file's first load had ended, a pan or a zoom can load nothing; then apply the change again. Nothing on the screen says that a load which a newer one has replaced is still running, and **Cancel** does not stop it. Found by reading the code; met in no run.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in <ruling>; the number is that of v0.2.0's list. Where the code does this, by symbol, in frontends/shell/src/residency/candidateArmSession.ts unless another file is named: reissueUnrestricted empties the map and does not cancel the earlier load; onBatch in issueUntiledQuery drops the rows of a replaced load, and its end sets no tile grid; relinquishFill can cancel only the load named in untiledStreamHandle; acquire in engine/src/pool.rs refuses and does not queue; applyFilter in frontends/shell/src/App.tsx asks once for the filter before and writes a second refusal to the session log alone; onCameraChange in frontends/shell/src/streaming/tileViewportStreamManager.ts answers no-frame while no grid is set. -->
```
`<ruling>` stands for the number of the ruling that fences these words.

## 2. The opening and the heading

**The opening.** OLD is lines 1 to 12 of the file, whole:
```
# Known limitations — Spatial IDE v0.1.0

*What this release does not do, declared rather than discovered. Every line below is true of the
artifact that carries the v0.1.0 tag — the installer built from this branch, walked through by the
operator on a clean Windows account (`frontends/shell/MANUAL-WALKTHROUGH.md` Part M; the sittings are
recorded verbatim in `RELEASE-0.1.md` Amendments 15–18). Part M was run across two builds: the rows
whose code paths this build changed (M1–M5, M7, M12 mode 3, M14, M15 and the hover row) were re-run
on it; the rows it did not touch (M6, M8, M9, M10, M11, M12 modes 1–2, M13) stand from the candidate
build `998be05`, with `git diff --stat 998be05 13471a9` as the proof that nothing under their paths
changed — the classification and that diff are Amendment 17's. Each line carries its source in an HTML
comment so it can be checked. No line here states a speed, a duration or a rate: this release makes
no performance claim at all (`docs/08_Testing.md`).*
```
NEW:
```
# Known limitations — Spatial IDE on `main`

*What the app does not do, declared rather than discovered. This is the list for the app built from
`main`, which is not a release. If you installed v0.2.0, read that release's own list instead:
[`KNOWN-LIMITATIONS.md` at the tag v0.2.0](../../blob/v0.2.0/KNOWN-LIMITATIONS.md). The two lists
differ, and the same number can stand for another item there. This list has two parts. The first part
began as the list of v0.1.0 and describes the artifact that carries the v0.1.0 tag — the installer
of that release, walked through by the operator on a clean Windows account
(`frontends/shell/MANUAL-WALKTHROUGH.md` Part M; the sittings are recorded verbatim in
`RELEASE-0.1.md` Amendments 15–18). For what holds of `main` instead, look for a paragraph under the
line that begins "On `main`", and in the second part, under the heading "On main since v0.1.0". Part M
was run across two builds: the rows whose code paths the final build changed (M1–M5, M7, M12 mode 3,
M14, M15 and the hover row) were re-run on it; the rows it did not touch (M6, M8, M9, M10, M11, M12
modes 1–2, M13) stand from the candidate build `998be05`, with `git diff --stat 998be05 13471a9` as
the proof that nothing under their paths changed — the classification and that diff are Amendment
17's. Each line carries its source in an HTML comment so it can be checked. No line here says how
fast the app is: this list makes no performance claim at all (`docs/08_Testing.md`).*
<!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in <ruling>; the facts of Part M are those of the opening it replaces. -->
```
- **"Every line below is true of the artifact"** fails: the first part has "On `main`" paragraphs, and the second part is not about v0.1.0.
- **"No line here states … a duration"** fails too: item 30 states a wait of at most 30 seconds. The new sentence says only what holds.
- **"The same number can stand for another item there"** is true by both files. Item 70 is one case: on main, history is offered back; in v0.2.0 it is not read.
- **The link** has the same form as QUICKSTART's.

**The heading and its paragraph.** OLD:
```
## On main since v0.1.0 — not in any release yet

*The lines below are true of `main`'s build after the v0.1.0 tag, not of the v0.1.0 artifact the
header above describes. They move into the next release's list when that release is cut.*
```
NEW:
```
## On main since v0.1.0

*The lines below are true of `main`'s build after the v0.1.0 tag, not of the v0.1.0 artifact the
header above describes. v0.2.0 was made from a branch of its own: some of these lines hold of it too,
and some do not. For v0.2.0, read that release's own list. In the items, "the v0.2 branch" and
`release/v0.2` mean the branch v0.2.0 was made from.*
```

## 3. Row N9

Only the heading it quotes is untrue; items 19 to 23 stand in the order the row gives. OLD:
```
Each has its own numbered item under the file's heading "On main since v0.1.0 — not in any release yet" — items 19 to 23, in the order below:
```
NEW:
```
Each has its own numbered item under the file's heading "On main since v0.1.0" — items 19 to 23, in the order below:
```
The result logs that quote the human's answer to N9 are not touched.

## 4. Sentences of the human's

- **Untrue: none found** among the thirteen, under item 9, in the heading's paragraph or in N9.
- **The sentence under item 9** on a missing column is the human's, by the comment beneath it. It is true and stays.
- **The old opening** has no comment saying whose words it is, and neither has the heading's paragraph. I found no record of that in what I read. If the advisor knows them to be the human's, both replacements go to the human first.

## 5. The numbers

No item is renumbered, and the seven keep their v0.2.0 numbers. Main used none of them. **The next new item on main should take 127:** 115 to 121 and 124 are free on main but name other items in v0.2.0.

Files of main that point to a changed place:
- `KNOWN-LIMITATIONS.md` itself: items 31, 53 and 112 point to item 9. They stay right.
- `frontends/shell/MANUAL-WALKTHROUGH.md`, row N9: changed above.
- `engine/README.md`, its "Declared limits" line, names item 9. Items 101, 103 and 123 are the engine's too and could be added. Not required.
- `README.md` points to the file as a whole and to entry 14. Both stand; the README piece decides which list it names.
- `QUICKSTART.md` points to the list at the tag. Not touched.
- Forms under `governance/forms` quote the old heading, and some cite lines of this file. They are history and stay. New lines shift line numbers, so the worker runs `verify-cites` before the gates.

No file links to the old heading by its anchor.

## Not read, and what the reviewer should check

- For 103: how the Console labels a refused open. That clause rests on the release's own check.
- For 95: the app with a replaced data file. The open also shows a notice that the data differs (`CHANGED_FILE` in `reopenNotices.ts`); the item leaves it out.
- For 101: the new sentence on a refused filter is mine alone and rests on reading.
- ADV-2026-12-17-49 item 7, on which marked strings the operator left; and how many strings are marked.
- The items of main outside the thirteen, except where named.

**Files read, in part unless said.**
- M: `KNOWN-LIMITATIONS.md`; `App.tsx`, `CommandBar.tsx`, `FilterPanel.tsx` (whole), `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `tileIngest.ts` (whole), `tileResidentSet.ts`, `WorkingCanvas.tsx`; `dataset.rs`, `geoparquet.rs`, `stream.rs`, `pool.rs`, `crs.rs`; `MANUAL-WALKTHROUGH.md`.
- M, by search only: `CrsAssertionForm.tsx`, `FeatureTab.tsx`, `surfaceRegistry.ts`, `reopenNotices.ts`, `README.md`, `QUICKSTART.md`.
- M, whole: ADV-2026-12-26-59 and -60, ADV-2026-12-27-04 and -05, and the merge paper, all read in this checkout.
- V: `KNOWN-LIMITATIONS.md`.

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. A draft: the reviewer signs its words against the code, and the advisor fences them.**
