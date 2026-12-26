V0.2.0, THE WORDS PIECE: every text laid out for one fence, items 117 to 126 with their pointers

By the order of ADV-2026-12-26-48 item 2: one paper for the advisor's fences, after the architect's drafts and the reviewer's two signings. All texts are laid into copies of the four documents of `release/v0.2` at 87a21f463e61c46b0f6d321403766a881bedea76 by a script, from the filed reports, byte for byte. The custodian typed two things: the comment line under item 64, and "both comments read at 87a21f463". `____` is the id of your ruling, in 14 places. No sentence of the human's is changed.

## What was chosen, each to be undone by one word of yours

1. **The pairs of the first signing,** 1 to 6: in. **Pair 7,** item 64: in; it needs your word over ADV-2026-12-26-34 item 4. Without it item 64 is untrue in the case that item 118 tells.
2. **Apply** is not named in item 117. The offered pair in the comment of 118, and "and by" in the comment of 117: in. The architect and the reviewer agree on all three.
3. **The pairs of the second signing.** Those that must go in, 1 to 4, 9 and 10: in. The optional ones, 6, 7 and 8: in.
4. **`covering.bbox`** is now named in the advice of items 119 to 122, since a file written again can lose it (item 101).
5. **Item 102** is not widened. Its shapes have item 122, which points to it.
6. **QUICKSTART section 2:** one sentence is offered, with pair 5, to stand on lines of its own right after "honestly.". Nobody found a record of whose wording the sentence before it is; that one is not touched. This text is not in the preview: it goes in only by your word.

## Items 117 and 118

7551 bytes, sha256 b5ddb67c8e1420a859b532e1cd6e1d82ba41f91531f6adc1a84e20f33ede0c6a, without the last newline

````
<!-- A line at column 0, so that item 117 starts its own list and renders as 117 (as for item 42, PR #215 gate 1, D-2). -->
117. **When the render budget cuts an area of the map short, that area can stay unfilled for as long as any of it is in view, even after you zoom in as the status line advises.**
    When the map reaches its render budget and cannot make enough room by letting go of what lies outside the view, it takes only part of the area that is arriving, or none of it. The status line then says *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*, at times followed by a sentence on filling. If you then zoom in or pan while any of that area is still in view, the map can go on asking for nothing new, even where the view you then see would fit within the budget. That area, and any other part of the view that is missing, then stays unfilled, and you can end up looking at an empty map. What can fill it is to move the map until none of that area is in view, to stop there for a moment, and then to move back. The area can reach further than the gap you see, so move well away from it. One try may not be enough, and the view in between can lack parts too (item 97). When the area has come back whole, the status line can go on naming the render budget until the next pan or zoom, and while the areas that one asks for still load. A view that itself needs more than the render budget shows the same line; that is the limit of item 7 and not this fault.
    *Seen 2026-12-26 in a run of the app built from `main`, in three tries of three, all on the same area of one test file. By reading, the code of v0.2.0 can do the same; the app was not run for this on v0.2.0.*
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; that this release says the fault is by the human's approved ADV-2026-12-17-05 (item 2) and by ADV-2026-12-26-33 (items 10 and 11). Where the code of release/v0.2 does this, by symbol, read at 87a21f463, an area being a tile, in frontends/shell/src: ingestTileBatch in canvas/tileIngest.ts lets go of tiles outside the view (planTileEviction in canvas/tileResidentSet.ts) and, where that is not enough, takes the first rows of the batch (trimBatchToVertexBudget); addBatch marks the tile as cut short. ingestAndMaybeEstablishFrame in residency/candidateArmSession.ts sets the manager's budget flag, and each later plan (handleViewportChange) sets it again while a tile so marked is in view (applyTileViewportContext and anyPartialInView in canvas/WorkingCanvas.tsx, isTileCutShort). While the flag stands and what the map holds fills nine tenths of the budget or more (hasHeadroom), onCameraChange in streaming/tileViewportStreamManager.ts asks for no missing tile; drainQueueIfRoom starts no waiting tile while the flag stands. The line is emitResidencyStatus with residencyStatusText in residency/residencyStatus.ts. A plan with no such tile in view puts the flag down, so the plan after it asks again. At the end of that plan the old mark sets the flag again; when the tile then ends clean, onTerminal takes the mark away (markTileComplete) and does not judge the flag again, so the line stays until the next plan, and through the fill that plan starts (the comment of residencyStatusText). One try may not be enough, for these reasons among others. Another tile cut short can be in the view in between, which keeps the flag up, and that view can pass the budget itself. A plan starts at most three missing tiles (MAX_IN_FLIGHT_TILE_STREAMS): a cut tile that is not among them waits behind them, the old mark sets the flag, and it is not started until the area has left the view again. And rows the map already holds are counted again when they arrive (item 98), so the tile can be cut again on the return. By the same count a cut on this branch can leave room: addBatch drops the rows already held after they were counted, what the map holds can then be under nine tenths of the budget, and the next zoom can ask for the area; so the fault may not follow every cut. The run was on main and not on this branch: state/consults/2026-12-26-an-area-cut-at-the-render-budget-then-a-zoom-in-tester-report.md, on main. -->

<!-- A line at column 0, so that item 118 starts its own list and renders as 118 (as for item 42, PR #215 gate 1, D-2). -->
118. **Cancel pressed just as the map moves may not stop the loading, and after a Cancel during a file's first load the view can stay unfilled when you move the map.**
    If you press **Cancel** in the Filter section while the map is still moving, or in the instant after it has moved, the map can still ask for areas of the view it then shows. The same can happen just after new data has made the map fit itself, if you had moved the map while that data was loading. The **Cancel** button then comes back; press it again to stop them.
    If you press **Cancel** while an opened file's first load is still running, and then move the map before that load has ended, the view can stay unfilled when it ends. Once it has ended, move the map again to fill the view, as far as the render budget lets it.
    *Found by reading the code of v0.2.0; the app was not run for this.*
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; ordered in ADV-2026-12-26-34 (items 2 to 4), by the human's approved ADV-2026-12-17-05 (item 2). Where the code of release/v0.2 does this, by symbol, read at 87a21f463, in frontends/shell/src, and in residency/candidateArmSession.ts unless another file is named. A Cancel as the map moves: each move is reported (reportViewport in canvas/WorkingCanvas.tsx) and starts a short wait, after which handleViewportChange plans the view. Cancel calls relinquishFill, which does not call cancelViewportDebounce, so a wait that runs is not dropped, and a map that still moves starts another. The plan asks for tiles only if a tile frame exists when the wait ends. A map made larger is reported in the same way (onResize in canvas/WorkingCanvas.tsx, viewportAfterResize in canvas/viewportBbox.ts), so a Cancel just after that does not stop it either. The fit: fitToExtent in canvas/WorkingCanvas.tsx does not report it, but ingestAndMaybeEstablishFrame gives the fitted view to the same wait when a move was planned (hasPlanned) or is waiting (pendingViewportChange). An earlier load that ends inside the new load's own requests (item 68) can plan a view with no move, and the fit then waits too. The button follows syncScanLiveness. A Cancel during the first load: while no tile frame exists relinquishFill leaves that load running, and onCameraChange in streaming/tileViewportStreamManager.ts plans nothing for a move whose wait ends then. When the load ends, issueUntiledQuery's onTerminal sets the frame and plans nothing after a Cancel (relinquishClearPending). A move whose wait ends after the load is planned, so the view then fills. One more move may not fill the view where the first load itself passed the render budget (the move after it can: item 97), where the view needs more tiles than the map can ask for at once, or where the file's tile requests are refused or fail (items 101, 102 and 107); where the load brought no feature with a geometry no frame is set, and no move asks for anything. The advisor reads this item again when release/v0.2 is merged into main (ADV-2026-12-26-34, item 4). -->
````

## Items 119 to 126

14214 bytes, sha256 4ed2276d97d1f00ebf79aa4cf79a08267b118a16aa0f4f1b0bdaa96ca6f900b0, without the last newline

````
<!-- A line at column 0, so that item 119 starts its own list and renders as 119 (as for item 42, PR #215 gate 1, D-2). -->
119. **A file that describes its geometry twice is read by one of the two descriptions, with no message.**
    A GeoParquet file describes its geometry in a text stored under the key `geo`. If a file holds two such texts, the app uses the first; if one text gives the same entry twice, the app uses the later one. Where the two differ, the map can show another geometry column, take another coordinate reference system than the one meant, or leave features out, with no message. To avoid it, have the file written again with one such text, each entry in it once, and a usable `covering.bbox` (item 101). This was seen in a run of the engine of this release's branch before its last repairs, and by reading the code those repairs did not change it; the app was not run on such a file.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; here by ADV-2026-12-26-48 (item 1), under item 2 of the human's approved ADV-2026-12-17-05. Where the code does this, by symbol, at 87a21f463: geo_from_kv in engine/src/dataset.rs returns the first `geo` text; GeoMeta::parse in engine/src/geoparquet.rs reads it into a JSON value, which keeps the later of two equal entries. Features can be left out because the boxes taken belong to another geometry column. Run: the engine of the branch at 514f9e11, cases N1-a, N1-b, N2-a and N2-b (state/consults/2026-12-22-wrong-values-at-the-open-group-probe-one-run-on-the-release-branch-tester-report.md, with its printed lines in state/consults/2026-12-22-wrong-values-at-the-open-group-probe-one-run-on-the-release-branch-run-lines.txt, both on main). Read only: what the app shows. -->

<!-- A line at column 0, so that item 120 starts its own list and renders as 120 (as for item 42, PR #215 gate 1, D-2). -->
120. **Where two columns of a file have the same name, the app can show one column's values under the name of another, with no message.**
    Where two columns of a file have the same name, or names that differ only in the case of the letters A to Z, the app shows the later one under a changed name, such as `name_1`. If the file also has a column of its own called `name_1`, the values shown under that name can then be another column's, with no message, and a filter, a colour or an `id` that you set by that name uses those values. Item 53 says how names are changed, and when a file is refused for it. To avoid it, have the file written again with names that all differ, also when case is ignored, and with a usable `covering.bbox` (item 101). This was seen in a run of the engine of this release's branch before its last repairs, and by reading the code those repairs did not change it; the app was not run on such a file.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; here by ADV-2026-12-26-48 (item 1), under item 2 of the human's approved ADV-2026-12-17-05. Where the code does this, by symbol, at 87a21f463: probe_schema in engine/src/dataset.rs takes the names that DuckDB binds by; namespace_admit in engine/src/predicate.rs, admit_projection_column in engine/src/attributes.rs and admit_identity in engine/src/dataset.rs match a given name against those. Run: the engine of the branch at 514f9e11, cases N3-b and N6-a for the values, N6-b for a declared id (state/consults/2026-12-22-wrong-values-at-the-open-group-probe-one-run-on-the-release-branch-tester-report.md, with its printed lines in state/consults/2026-12-22-wrong-values-at-the-open-group-probe-one-run-on-the-release-branch-run-lines.txt, both on main). Read only: a filter and a colour set by such a name. Not run: a file whose own `name_1` stands before the column that is renamed; by item 53 it then keeps its name. -->

<!-- A line at column 0, so that item 121 starts its own list and renders as 121 (as for item 42, PR #215 gate 1, D-2). -->
121. **Dates, times of day and timestamps are neither shown nor filtered, and one that is stored as a plain whole number is shown as that number.**
    A column that the app reads as dates, times of day or timestamps is neither shown nor filtered. The Feature tab names it among the fields it does not show, and a filter that names it is refused. A duration, a date or a time that the file stores as a plain whole number is shown as that number, with nothing to say what it counts. What helps is to have the file written again, with a usable `covering.bbox` (item 101) and with the date or time as text, every value written in the same way and for the same time zone, from the largest part to the smallest and with leading zeros, such as `2026-12-24`, because a filter compares text character by character; and to ask whoever made the file what a number counts. This was seen in runs of the engine of `main`; for this release it is by reading the code. The app was not run on such a file, and a date written again as text was not tried.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; here by ADV-2026-12-26-48 (item 1), under item 2 of the human's approved ADV-2026-12-17-05. Where the code does this, by symbol, at 87a21f463: admit_attribute_type in engine/src/attributes.rs has no arm for a date, a time or a timestamp; filterable_column_type in engine/src/predicate.rs asks the same function; unprojectedLine in frontends/shell/src/feature/FeatureTab.tsx names the columns left out. Run, on the engine of main: state/consults/2026-12-24-column-types-and-units-the-made-file-and-the-engines-half-of-the-run-tester-report.md (a duration in four units, a date and a time) and state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md, both on main. Read only: this branch, and the app. -->

<!-- A line at column 0, so that item 122 starts its own list and renders as 122 (as for item 42, PR #215 gate 1, D-2). -->
122. **A shape made of several parts, one of them empty, or a line shape of that kind with no part at all, stops each of the map's requests that reads it.**
    A shape made of several parts, one of them empty, and a line shape of several parts that has no part at all, stop each request of the map that reads them, as the empty shapes of item 102 do. Item 102 says what is then missing and what the app shows. A filter that leaves such rows out keeps them from stopping the map, but their features are then not drawn. A file written again with the empty parts taken out, and without shapes that have no part, is not refused for this; it needs a usable `covering.bbox` too (item 101). The stop was seen in a run of the engine of `main`, whose code for reading shapes this release has too; the app was not run on such a file.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; here by ADV-2026-12-26-48 (item 1), under item 2 of the human's approved ADV-2026-12-17-05. Where the code does this, by symbol, at 87a21f463, all in engine/src/wkb.rs: push_part of MultiPolygonBuilder refuses a part with no ring; decode of MultiLineStringBuilder refuses a shape with no part; read_line refuses a part with fewer than two positions, so a part of one position is refused too (read, not run). Run: the empty shapes, each also with a filter that leaves the row out, on the engine of main at 714fcac7 (state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md, on main). Read only: this branch, a file written again, and the app. -->

<!-- A line at column 0, so that item 123 starts its own list and renders as 123 (as for item 42, PR #215 gate 1, D-2). -->
123. **A coordinate system definition that you paste, and that gives an entry twice, is read by the later one, with no message.**
    When the app lets you paste a definition for a file that declares no coordinate reference system it can use, and the text gives the same entry twice in one place, the app reads the later one, and nothing says so. Before you paste, check that no entry stands twice, or pick one of the app's own definitions if your data uses it. Found by reading the code; met in no run.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; here by ADV-2026-12-26-48 (item 1), under item 2 of the human's approved ADV-2026-12-17-05. Where the code does this, by symbol, at 87a21f463: CrsAssertionForm in frontends/shell/src/admission/CrsAssertionForm.tsx takes the text; open_inner in engine/src/dataset.rs reads it into a JSON value, which keeps the later of two equal entries, for the axis order; coordinate_unit_from_definition in engine/src/geoparquet.rs reads it the same way for the unit. The finding: A-2 in state/consults/gates/2026-12-23-what-the-geo-metadata-declares-names-piece-2-build-gate-architect.md, on main. Nothing was run. -->

<!-- A line at column 0, so that item 124 starts its own list and renders as 124 (as for item 42, PR #215 gate 1, D-2). -->
124. **In test runs of development builds of this release's branch, the window of the app went away; the cause is not known.**
    A script drove the app in those runs. A later try did not show it again.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; here by ADV-2026-12-26-48 (item 1), under item 2 of the human's approved ADV-2026-12-17-05. Runs, all on main: state/consults/2026-12-23-apply-then-a-pan-the-same-run-on-the-release-branch-tester-report.md and state/consults/gates/2026-12-25-v0-2-twin-4-the-fit-after-a-move-is-planned-the-app-tester-report.md; the later try, state/consults/2026-12-26-the-window-of-the-app-goes-away-one-try-to-see-it-again-tester-report.md. No place in the code is named, because no cause is known. -->

<!-- A line at column 0, so that item 125 starts its own list and renders as 125 (as for item 42, PR #215 gate 1, D-2). -->
125. **After a new filter, the status line can say that part of the view failed to load although every feature in view is drawn.**
    When you apply, clear or change a filter, the app starts a new first load. If you pan or zoom before that load has ended, and the load then fails, for example at a row outside the view that the app cannot read (items 31 and 102), the status line can say *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* although the areas of the view have loaded and every feature in it is drawn. The next pan or zoom puts the line right, once the areas it asks for have loaded. Found by reading the code; not met in a run of the app.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; the sentence it quotes is the app's and is unchanged; here by ADV-2026-12-26-48 (item 1), under item 2 of the human's approved ADV-2026-12-17-05. Where the code does this, by symbol, at 87a21f463, in frontends/shell/src/residency/candidateArmSession.ts unless another file is named: handleViewportChange plans the move, since a tile frame stands from before the filter; the onTerminal of issueUntiledQuery then records the failed first load in failedCoveringTerminals and calls emitResidencyStatus; settledState in residency/residencyStatus.ts reads that record as a part that failed. The next handleViewportChange clears the record. Seen on main in a model of the session, not in the app: finding E-3 in state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-build-gate-reviewer-check-3-completed.md, on main. Read only: this branch. -->

<!-- A line at column 0, so that item 126 starts its own list and renders as 126 (as for item 42, PR #215 gate 1, D-2). -->
126. **When the filter is changed several times while earlier loads still run, a change can be refused, and the map can then stay empty until you pan or zoom.**
    Each change of the filter starts a new first load and does not stop the one before it. The app can run only a few loads of a file at once (item 56), so a further Apply or Clear can be refused: the Filter section then shows the code `engine.connections_exhausted`, and the filter before stays in force. By then the map has been emptied. The app asks once more for the filter before, and if that is accepted the map fills again by itself; if it is refused too, the map can stay empty until you pan, zoom or change the filter. Nothing on the screen says that a load which a newer one has replaced is still running, and **Cancel** does not stop it. What helps is to wait a little, and then to pan or zoom, or to apply the change again. Found by reading the code; met in no run.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; here by ADV-2026-12-26-50 (item 4), under item 2 of the human's approved ADV-2026-12-17-05; item 56 is not changed. Where the code does this, by symbol, at 87a21f463, in frontends/shell/src/residency/candidateArmSession.ts unless another file is named: reissueUnrestricted empties the map and does not cancel the earlier first load; issueUntiledQuery names the new one in untiledStreamHandle once it is accepted, and relinquishFill can cancel only the one named there; acquire in engine/src/pool.rs refuses and does not queue; applyFilter in App.tsx asks again once, for the filter before, and writes a second refusal to the session log alone. The pan then asks under the filter before (currentFilter). Where the last accepted load still runs, its rows still reach the map and its end plans the view, so the map then fills with no move; it stays empty where that load had ended or was cancelled. One case by timing: where no first load has set a tile grid since the open, and every row of the last accepted one came before the map was emptied, a pan or a zoom asks for nothing. Nothing was run. -->
````

## The other lines of KNOWN-LIMITATIONS.md

Items 7, 64, 68 and 97; each whole line as it then stands.

- line 124 of the preview, 147 bytes, sha256 b47c2bf92a86c568c226a5eb5129541633d9cd5a31ce814aabc327ae78861989, without the last newline

````
   **In v0.2.0.** An area that the render budget has cut short can stay unfilled after you zoom in, for as long as any of it is in view (item 117).
````

- line 125 of the preview, 143 bytes, sha256 bdad4eaf82bbcd777caa1b5c04e9296ba4ee3c42cbcf03da35cd7e92ee3caa00, without the last newline

````
   <!-- The words on an area cut short are the advisor's, ruled in ____, not the human's; item 117's comment says where the code does this. -->
````

- line 557 of the preview, 375 bytes, sha256 31fe75677c41892ccd5fb2a61b8822b51f23ec214eec83afed908fdd0351aebf, without the last newline

````
64. **Retired by open-first-look-fills-fit-view.** When the first data load of an open completes, the map asks for the tiles of the view it then shows, with no pan or zoom, unless you pressed **Cancel** during that load (item 118). When that filling settles, the status line says whether everything in view is shown. The number is kept so that references to it still resolve.
````

- line 559 of the preview, 202 bytes, sha256 7566f6ea78cb1d8b70357685424e20cb4c8f8005c7ee74f358c10746f417d454, without the last newline

````
    <!-- The words "unless you pressed **Cancel** during that load (item 118)" are the advisor's, ruled in ____, not the human's; item 118's comment says where the code does this, read at 87a21f463. -->
````

- line 574 of the preview, 2576 bytes, sha256 844ce90634f44328c3dbe0c05d0508768fa31f634841064978dfd7d46c7521af, without the last newline

````
    An Apply or a Clear starts a new first data load, and so does any other change of the filter that is applied; applying Colour by can start one too (item 56). If the previous first data load is still running then, the app goes on treating it as the current one for a short moment, until the new load's stream has been set up. When the previous load completes inside that moment, the map can ask for tiles of the view it shows at that instant, under the filter the new load carries. When the new load's data then makes the map fit itself, the map asks for the tiles of the view it then shows, with no pan or zoom. The grid the map's tiles are cut from is set only when a first data load ends. A change can start a new first data load before any has ended since the file was opened. If the previous load then ends before the new one does, the grid can be set at that end. It is then set from only the part of the data that has arrived since the change. It is kept until the file is opened again. The grid itself is not shown, but its cells can be smaller than they would otherwise be. Then, at a view much wider than that part of the data, the map can ask for fewer tiles than the view needs, and part of the view is left unfilled. No feature is drawn wrongly because of the grid. When part of the view is left unfilled in this way, the status line does not say that all features in view are shown. Opening the file again sets the grid afresh, when that open's first data load ends. A pan or a zoom asks again for the tiles of the new view that are not loaded, unless the render budget is full or has cut short an area that is in view (item 117); when there are more than the app can wait for at once, it keeps those nearest the centre of the view. So zooming in on the unfilled part, or panning it towards the middle of the map, loads it there, and a view as wide as before can leave its far part unfilled again. This effect of the grid was met once, on 2026-11-23, in 20 tries that a script made on a debug build of `main` from before the fix that main has since taken; that build is not v0.2.0's. After Zoom to layer a thin line of data showed at the top of the map with nothing above it, and the status line read *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."*; three notches of the wheel on that line then filled the band across the view. The script opened the file through a test hook and sent the keys itself, so how often a user meets this is not known. At the sittings for v0.2.0 the step that tries it was not tried.
````

- line 576 of the preview, 227 bytes, sha256 20afd5d3db8e7fd1ce4fe185ef5340f6532b9654e1d7f26a49f99e103a4c6279, without the last newline

````
    <!-- The words "or has cut short an area that is in view (item 117)" are the advisor's, ruled in ____, by ADV-2026-12-26-48 (item 2), not the human's; item 117's comment says where the code does this, read at 87a21f463. -->
````

- line 644 of the preview, 1006 bytes, sha256 c4eba8ae8ad80152dafcb22ec59238e4e756e6c013d7dac8305939bdd6e31f25, without the last newline

````
    While the map is over its render budget and what it holds fills nine tenths of the budget or more, a pan or a zoom asks for none of the new view's tiles that the map does not hold or have waiting. At a pan or a zoom the map decides which tiles to ask for before it checks whether it is back within the budget, so at the first pan or zoom after which it is, it still asks for none of them; the check then ends the pause, and only tiles that were already waiting are asked for. Parts of the new view that only those tiles would fill stay unfilled, and once nothing is left loading the status line can say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The next pan or zoom asks for the tiles of its view that the map does not hold, as any pan or zoom within the budget does, except that while an area that the render budget has cut short is in view, it can ask for only some of them, or for none (item 117). Found by reading the code; not run in the app.
````

- line 646 of the preview, 208 bytes, sha256 b7dbbea7aae78a3707606bb7286a65caf0065552eafdf0ae614c2cc66d2f7aea, without the last newline

````
    <!-- The words from "except that" to "(item 117)" are the advisor's, ruled in ____, by ADV-2026-12-26-45 (item 5), not the human's; item 117's comment says where the code does this, read at 87a21f463. -->
````

## QUICKSTART.md, section 3, in place of the line that names item 7

258 bytes, sha256 a1d49437b252f29d50102e9ec12881b8454d0c820e03f8e200efce39422bd216, without the last newline

````
(`KNOWN-LIMITATIONS.md`, item 7). There are faults as well, and this is one you can meet here: an
area that the render budget has cut short can stay unfilled after you zoom in, for as long as any
of it is in view (item 117, which also says what can fill it).
````

## QUICKSTART.md, section 2, after "honestly.": offered

143 bytes, sha256 a6a0a18556a9f41845fd95068acb92b4519263d24b5648c7d7a60b362d41d2fb, without the last newline

````
There are exceptions: some files are read or filtered wrongly with no message
(`KNOWN-LIMITATIONS.md`, among them items 104, 105, 119 and 120).
````

## MANUAL-WALKTHROUGH.md, row K3, at the end of the expected outcome

305 bytes, sha256 f4c2b22e4ed8c39dfee670130ecf6600031e4278399ef65da05d974726973041, without the last newline

````
**[NOTED, from a script's run on `main` and by reading the code of the release's branch; not sighted in a sitting.]** The text can instead go on naming the render budget, and the view stay unfilled, for as long as an area that the render budget has cut short is in view (`KNOWN-LIMITATIONS.md`, item 117).
````

## For the later merge of the branch into main

The architect's table with the reviewer's reading of it stands in the two reports. Three things beside it: main's item 68 is retired, so the new words of the branch's 68 go out in any case; main has no item 97, so that item needs its own decision; a text carried over that points to item 101 or 102 needs a new pointer.

## What is asked

A yes to these texts, or the places that change; the word on item 64; the word on the sentence in QUICKSTART section 2. The custodian then files the short form (five lines, the reviewer alone, as pull request 498) and gives it to one worker. It builds nothing and starts no app. It is ready before the seventh twin, so by ADV-2026-12-26-51 item 8 it goes first if your ruling comes before pull request 500 has merged and the second looks are in.

REPORT PATH: state/consults/2026-12-26-words-of-release-v0-2-items-117-to-126-every-text-for-one-fence.md

---

**The custodian's paper for the advisor's fences. It decides nothing, and nothing in it is on the release branch.**
