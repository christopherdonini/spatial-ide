DRAFT: the words of release/v0.2 on the faults it holds, at 87a21f463: new items 8 (119 to 126), item 102 widened no; the refused filter change held by the branch yes; clauses of the new items 57, by run 22, by reading alone 35; clauses of 117 and 118 no longer true 0 of 23; advice that can do harm 0; for the advisor 7

Reviewed: release/v0.2 @ 87a21f463e61c46b0f6d321403766a881bedea76, by reading; nothing was run. Records read in main's tree at 1c47e79a. All words below are proposals; none is the human's wording.

"By run" means that a run showed the clause. No run was made at 87a21f463 itself. The runs were of the branch's engine at 514f9e11, of main's engine, or of development builds of the branch, as each comment says. That the clause holds at the tip is by reading every time.

## A. The new items

**Place:** KNOWN-LIMITATIONS.md, after the source comment of item 118: one empty line, then this. The fence begins with item 119's line at column 0.

````
<!-- A line at column 0, so that item 119 starts its own list and renders as 119 (as for item 42, PR #215 gate 1, D-2). -->
119. **A file that describes its geometry twice is read by one of the two descriptions, with no message.**
    A GeoParquet file describes its geometry in a text stored under the key `geo`. If a file holds two such texts, the app uses the first; if one text gives the same entry twice, the app uses the later one. Where the two differ, the map can show another geometry column, take another coordinate reference system than the one meant, or leave features out, with no message. To avoid it, have the file written again with one such text, each entry in it once, and a usable `covering.bbox` (item 101). This was seen in a run of the engine of this release's branch before its last repairs, and by reading the code those repairs did not change it; the app was not run on such a file.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; here by ADV-2026-12-26-48 (item 1), under item 2 of the human's approved ADV-2026-12-17-05. Where the code does this, by symbol, at 87a21f463: geo_from_kv in engine/src/dataset.rs returns the first `geo` text; GeoMeta::parse in engine/src/geoparquet.rs reads it into a JSON value, which keeps the later of two equal entries. Features can be left out because the boxes taken belong to another geometry column. Run: the engine of the branch at 514f9e11, cases N1-a, N1-b, N2-a and N2-b (state/consults/2026-12-22-wrong-values-at-the-open-group-probe-one-run-on-the-release-branch-tester-report.md, on main). Read only: what the app shows. -->

<!-- A line at column 0, so that item 120 starts its own list and renders as 120 (as for item 42, PR #215 gate 1, D-2). -->
120. **Where two columns of a file have the same name, the app can show one column's values under the name of another, with no message.**
    Where two columns of a file have the same name, or names that differ only in the case of the letters A to Z, the app shows the later one under a changed name, such as `name_1`. If the file also has a column of its own called `name_1`, the values shown under that name can then be another column's, with no message, and a filter, a colour or an `id` that you set by that name uses those values. Item 53 says how names are changed, and when a file is refused for it. To avoid it, have the file written again with names that all differ, also when case is ignored. This was seen in a run of the engine of this release's branch before its last repairs, and by reading the code those repairs did not change it; the app was not run on such a file.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; here by ADV-2026-12-26-48 (item 1), under item 2 of the human's approved ADV-2026-12-17-05. Where the code does this, by symbol, at 87a21f463: probe_schema in engine/src/dataset.rs takes the names that DuckDB binds by; namespace_admit in engine/src/predicate.rs, admit_projection_column in engine/src/attributes.rs and admit_identity in engine/src/dataset.rs match a given name against those. Run: the engine of the branch at 514f9e11, cases N3-b and N6-a for the values, N6-b for a declared id (state/consults/2026-12-22-wrong-values-at-the-open-group-probe-one-run-on-the-release-branch-tester-report.md, on main). Read only: a filter and a colour set by such a name. Not run: a file whose own `name_1` stands before the column that is renamed; by item 53 it then keeps its name. -->

<!-- A line at column 0, so that item 121 starts its own list and renders as 121 (as for item 42, PR #215 gate 1, D-2). -->
121. **Dates, times of day and timestamps are neither shown nor filtered, and one that is stored as a plain whole number is shown as that number.**
    A column that the file marks as dates, times of day or timestamps is neither shown nor filtered. The Feature tab names it among the fields it does not show, and a filter that names it is refused. A duration, a date or a time that the file stores as a plain whole number is shown as that number, with nothing to say what it counts. What helps is to have the file written again with the date or time as text, every value written in the same way, from the largest part to the smallest and with leading zeros, such as `2026-12-24`, because a filter compares text character by character; and to ask whoever made the file what a number counts. This was seen in runs of the engine of `main`; for this release it is by reading the code. The app was not run on such a file, and a date written again as text was not tried.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; here by ADV-2026-12-26-48 (item 1), under item 2 of the human's approved ADV-2026-12-17-05. Where the code does this, by symbol, at 87a21f463: admit_attribute_type in engine/src/attributes.rs has no arm for a date, a time or a timestamp; filterable_column_type in engine/src/predicate.rs asks the same function; unprojectedLine in frontends/shell/src/feature/FeatureTab.tsx names the columns left out. Run, on the engine of main: state/consults/2026-12-24-column-types-and-units-the-made-file-and-the-engines-half-of-the-run-tester-report.md (a duration in four units, a date and a time) and state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md, both on main. Read only: this branch, and the app. -->

<!-- A line at column 0, so that item 122 starts its own list and renders as 122 (as for item 42, PR #215 gate 1, D-2). -->
122. **A shape of several parts with an empty part, or a line shape of several parts that has none, stops each of the map's requests that reads it.**
    A shape made of several parts, one of them empty, and a line shape of several parts that has no part at all, stop each request of the map that reads them, as the empty shapes of item 102 do. Item 102 says what is then missing and what the app shows. A filter that leaves such rows out keeps them from stopping the map, but their features are then not drawn. A file written again with the empty parts taken out, and without shapes that have no part, is not refused for this. The stop was seen in a run of the engine of `main`, whose code for reading shapes this release has too; the app was not run on such a file.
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
    Each change of the filter starts a new first load and does not stop the one before it. The app can run only a few loads of a file at once (item 56), so a further Apply or Clear can be refused: the Filter section then shows the code `engine.connections_exhausted`, and the filter before stays in force. By then the map has been emptied. The app asks once more for the filter before; if that is refused too, the map can stay empty until you pan, zoom or change the filter. Nothing on the screen tells of the earlier loads that still run, and **Cancel** does not stop them. What helps is to wait a little, and then to pan or zoom, or to apply the change again. Found by reading the code; met in no run.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ____ on the architect's draft; here by ADV-2026-12-26-50 (item 4), under item 2 of the human's approved ADV-2026-12-17-05; item 56 is not changed. Where the code does this, by symbol, at 87a21f463, in frontends/shell/src/residency/candidateArmSession.ts unless another file is named: reissueUnrestricted empties the map and does not cancel the earlier first load; issueUntiledQuery names the new one in untiledStreamHandle once it is accepted, and relinquishFill can cancel only the one named there; acquire in engine/src/pool.rs refuses and does not queue; applyFilter in App.tsx asks again once, for the filter before, and writes a second refusal to the session log alone. The pan then asks under the filter before (currentFilter). Where the last accepted load still runs, its rows still reach the map and its end plans the view, so the map then fills with no move; it stays empty where that load had ended or was cancelled. Nothing was run. -->
````

**Why item 102 is not widened.** Its title names three shapes, all of polygon files, and may not be reworded. Someone with a line file would not look there, and an added sentence would leave the title narrower than the item. A short item of its own that points to item 102 is truer.

**Item 126, what the reading says.**
- A new first look does not cancel the one it replaces: `reissueUnrestricted` calls no cancel for it.
- A refused filter change is not asked again. Only the filter before is, once.
- Cancel no longer reaches the replaced look once the newer one is accepted.
- The branch's case is narrower than the main report's part E reads. If the last accepted look still runs, the map fills by itself. The item says "can stay empty", which is true in both cases.

## B. The two ordered places

**Item 97, its last sentence but one**
- OLD: `asks for the tiles of its view that the map does not hold, as any pan or zoom within the budget does. Found by reading`
- NEW: `asks for the tiles of its view that the map does not hold, as any pan or zoom within the budget does, except that while an area that the render budget has cut short is in view, it can ask for only some of them, or for none (item 117). Found by reading`

One new line under the item's source comment:

````
    <!-- The words from "except that" to "(item 117)" are the advisor's, ruled in ____, by ADV-2026-12-26-45 (item 5), not the human's; item 117's comment says where the code does this, read at 87a21f463. -->
````

**Item 68, the general sentence**
- OLD: `that are not loaded, unless the render budget is full; when there are more`
- NEW: `that are not loaded, unless the render budget is full or has cut short an area that is in view (item 117); when there are more`

One new line under the item's source comment:

````
    <!-- The words "or has cut short an area that is in view (item 117)" are the advisor's, ruled in ____, by ADV-2026-12-26-48 (item 2), not the human's; item 117's comment says where the code does this, read at 87a21f463. -->
````

Neither item's existing comment is touched. "Unless" in item 68 takes back the promise and does not say that nothing is ever asked for; that is right, since with headroom some tiles still are.

## Clause table for A and B

"Signed" = a clause of the release papers, with the reviewer's corrections. "New" = first said here.

| No. | Clause | Shown by, at 87a21f463 | Run or reading |
|---|---|---|---|
| 119.1 | title | 119.3, 119.4 | run |
| 119.2 | the text under `geo` (signed) | `geo_from_kv`, `LICENSE_KEY`'s neighbours in dataset.rs | reading |
| 119.3 | two texts: the first (signed) | `geo_from_kv`; N1-a, N1-b | run |
| 119.4 | an entry twice: the later (signed) | `GeoMeta::parse`; N2-a, N2-b | run |
| 119.5 | another column or reference system (signed) | same cases: another column and another system opened | run |
| 119.6 | features left out (reviewer's) | N2-a: ten ids true, none streamed | run |
| 119.7 | no message (signed) | the cases printed none; no code compares the two | run |
| 119.8 | advice (signed; "a usable `covering.bbox`" is new) | follows from 119.3 and 119.4; item 101 | reading |
| 119.9 | seen in one engine run (signed) | the report | run |
| 119.10 | last repairs changed nothing; app not run (signed) | both functions read at the tip | reading |
| 120.1 | title (new) | 120.3 | run |
| 120.2 | the later one renamed (signed) | `probe_schema`; N3-b, N6-a | run |
| 120.3 | can be another column's values (signed) | N3-b, N6-a | run |
| 120.4 | filter, colour, `id` (signed) | `namespace_admit`, `admit_projection_column`, `admit_identity`; N6-b for the `id`, the other two by reading | run in part |
| 120.5 | item 53's subject (new) | item 53's text | reading |
| 120.6 | advice (signed) | follows from 120.2 | reading |
| 120.7 | one engine run; app not run (signed) | the report | run |
| 121.1 | title (new) | 121.2, 121.5 | run on main |
| 121.2 | marked columns not shown or filtered (signed) | `admit_attribute_type`, `filterable_column_type` | reading |
| 121.3 | the Feature tab names it (new) | `unprojectedLine`, `notProjected` in attributes/projection.ts | reading |
| 121.4 | a filter naming it is refused (new) | `namespace_admit`, `filter_surrogate` | reading |
| 121.5 | a whole number shown as such (signed) | integer arms of `admit_attribute_type`; four units of duration and a plain integer in main's run | run on main |
| 121.6 | nothing says what it counts (signed) | the type is a plain integer at the open | reading |
| 121.7 | text compared character by character, so write evenly (reviewer's) | text columns bind as VARCHAR in `duckdb_type_name` | reading |
| 121.8 | ask whoever made the file (signed) | the file carries no meaning the app shows | reading |
| 121.9 | what was run and what not | the two reports | run on main |
| 122.1 | title (new) | 122.2 | run on main |
| 122.2 | the shapes stop each request (signed) | engine/src/wkb.rs, the three refusals in the comment | run on main |
| 122.3 | item 102 says the rest (new) | item 102, whose last sentence covers a stopped stream's rows | reading |
| 122.4 | a filter helps; the features are then not drawn (signed; the last half new) | the filtered reads ended clean | run on main |
| 122.5 | a file written again helps (new) | `push_part` and `decode` accept every non-empty part | reading |
| 122.6 | run on main's engine, same code (signed) | the report | run on main |
| 122.7 | app not run | the report | reading |
| 123.1 | title (new) | 123.2 | reading |
| 123.2 | later entry, no message (new) | `open_inner`, `coordinate_unit_from_definition` | reading |
| 123.3 | check the text first (new) | follows from 123.2 | reading |
| 123.4 | or pick the app's own (new) | the catalog in `CrsAssertionForm`; QUICKSTART section 2 | reading |
| 123.5 | found by reading (new) | main's PLAN node and finding A-2 | reading |
| 124.1 | the window went away (signed) | the two reports | run |
| 124.2 | development builds, a script (signed) | same | run |
| 124.3 | cause not known (signed) | the PLAN node | reading |
| 124.4 | a later try did not show it (signed) | the third report | run |
| 125.1 | title (new) | 125.2 to 125.4 | reading |
| 125.2 | order: filter, move, late failure (new) | `reissueUnrestricted`, `handleViewportChange`, `issueUntiledQuery` | reading; a model on main |
| 125.3 | the example of a row outside the view (new) | the look has no box, so it reads rows from anywhere; items 31, 102 | reading |
| 125.4 | the line, with every feature drawn (new) | `failedCoveringTerminals`, `settledState` | reading; a model on main |
| 125.5 | the next move puts it right (new) | `handleViewportChange` clears the record | reading |
| 125.6 | not met in the app (new) | the report | reading |
| 126.1 | title (new) | 126.2 to 126.6 | reading |
| 126.2 | a change does not stop the load before (new) | `reissueUnrestricted` | reading |
| 126.3 | few loads at once; refused with the code (new) | `MAX_STREAM_CONNECTIONS`, `acquire`; `applyFilter`; `RefusalBlock` in `FilterPanel` | reading |
| 126.4 | the filter before stays in force (new) | `commitActiveFilter` runs only when issued | reading |
| 126.5 | the map has been emptied (new) | `reissueUnrestricted` clears before it asks | reading |
| 126.6 | asked once for the filter before; empty if refused too (new) | the inner call of `applyFilter` | reading |
| 126.7 | nothing tells of the earlier loads; Cancel does not stop them (new) | `hasOutstandingWork`, `relinquishFill` read `untiledStreamHandle` alone | reading |
| 126.8 | advice (new) | loads end and give the connection back; `currentFilter` holds the filter before | reading |
| 126.9 | found by reading (new) | this read | reading |
| B, 97 | only some, or none (new) | `onCameraChange` starts at most three and queues the rest; `applyTileViewportContext` then sets the flag and `drainQueueIfRoom` starts none; with the flag set and no headroom, none is asked | reading; main's cut-area run |
| B, 68 | the same condition (new) | same | reading |

Count: 57 clauses for A, 22 by run (119: 7; 120: 5; 121: 3; 122: 4; 124: 3), 35 by reading alone.

## C. Items 117 and 118 and their pointers

As drafted, with pairs 1 to 6 laid in. No full text is given, because I change nothing more than those pairs, the commit's name and "and by".

**The 23 clauses: all still true at 87a21f463.**

| Rows | Resting on | At the tip |
|---|---|---|
| 1, 5, 9, 18, 49, 52, 55 | `isTileCutShort`, read by `anyPartialInView` in `applyTileViewportContext` | true: still the partial mark alone, and `applyTileViewportContext` still answers "does not fit" for such a tile in view |
| 12, 26 | same, with `MAX_IN_FLIGHT_TILE_STREAMS` in `onCameraChange` | true; 26 with pair 5 |
| 14, 15 | `onTerminal`, `emitResidencyStatus` | true; 15 with pair 2 |
| 21, 24 | `handleViewportChange` calling `setOverBudget` | true |
| 25 | same, with `onTerminal` not judging again | true with pair 4 |
| 30, 31, 32, 40, 43 | `relinquishFill` still has no `cancelViewportDebounce` | true |
| 33, 34 | `syncScanLiveness`, `relinquishOutstanding` | true |
| 35, 45 | `relinquishClearPending`; the look is cancelled only if `gridFrame` stands | true |

What the sixth twin changed: a Cancel's stop is now kept in `tilesEndedShort` and leaves no cut mark. No clause speaks of that mark.

**The commit's name.** Both comments say "read at 6e7ac25e". They should now say "read at 87a21f463", once in 117 and once in 118.

**Recommendations, one line each**
- Pair 7 (item 64): take it; item 64 is otherwise untrue in the case that item 118 tells. It needs the advisor's word over ADV-2026-12-26-34 item 4.
- Apply in item 117: leave it out; the text is true without it, and a safe sentence would need the one on filter cards.
- The offered pair in the comment of 118 (requests that fail, items 101, 102 and 107): take it; it is true and short.
- "and by" in the comment of 117: take it, so that only ADV-2026-12-17-05 reads as approved by the human.

## Other documents of the branch

- **README.md:** by search, nothing that a new item makes untrue. No pointer needed.
- **MANUAL-WALKTHROUGH.md:** by search, nothing beyond K3's drafted note. No pointer needed.
- **QUICKSTART.md, section 2:** one sentence misleads. It says that the app "refuses, with a typed message, anything it cannot handle" (then "honestly."). Items 119 and 120, and items 104 and 105 already, tell of files read wrongly with no message. I could not establish whose wording it is, so I leave it and offer one sentence to stand right after "honestly.":

````
There are exceptions: some files are read wrongly with no message (`KNOWN-LIMITATIONS.md`, among them items 104, 105, 119 and 120).
````

- QUICKSTART's Filter section says that a predicate that cannot be admitted is refused with a message; that stays true for a date column.

## Can following the advice do harm?

| Item | Advice | Harm |
|---|---|---|
| 119 | write the file again, one text | none as worded. A rewrite that drops `covering.bbox` would bring item 101's limit, so the words name it |
| 120, 121, 122 | write the file again | the same remark holds. QUICKSTART section 2 already says that a file needs `covering.bbox`; I left it out for length |
| 121 | date as text | only if written unevenly; the words say how |
| 122 | filter such rows out | it hides those features; the words say so |
| 123 | check the text, or pick the app's own definition | none; "if your data uses it" guards against a wrong pick |
| 125 | pan or zoom | none |
| 126 | wait, then move or apply again | none. Applying at once can be refused again; "wait a little" stands first |
| 97, 68 | through item 117 | none; leaving the area and returning loses nothing |

Item 124 gives no advice, because none is known.

## Main's own words, for the later merge

| Branch | Main says it already | At the merge |
|---|---|---|
| 119 | 108: main refuses a differing repeat and tells of a second `geo` key | main's stands, 119 goes out |
| 120 | 109 | main's stands, 120 goes out |
| 121 | 111 and 112; main shows dates | main's stand, 121 goes out |
| 122, and 102 | 107, which names all these shapes | main's stands |
| 123 | no | 123 is carried over, if main's code still does it then |
| 124 | no | the advisor decides; it speaks of the branch's builds only |
| 125 | not itself; repaired on main by pull request 485; 113 tells a neighbouring case | 125 goes out |
| 126 | no; item 56 in part | follows the node of ADV-2026-12-26-50 item 3 |
| 117, with 97's and 68's words | no | goes out if the repair of the cut area has merged by then |
| 118 | no | the advisor reads it again (ADV-2026-12-26-34 item 4) |

Main numbers other items up to 114, so no branch number above 116 collides today.

## Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer: changes nothing.
- (c) What the page may call: changes nothing.

Words in documents only.

## For the advisor, in one place

1. The fences of A and B, and item 102 left as it is.
2. The four recommendations of C; pair 7 needs a word over ADV-2026-12-26-34 item 4.
3. Item 126: the branch's case is narrower than the main report reads, as said under A. The run that ADV-2026-12-26-50 item 3 orders on main should let the last accepted look end first; otherwise the map fills by itself.
4. QUICKSTART section 2: whether the offered sentence goes in. If the sentence before it is the human's, that one stays untouched.
5. Whether "and a usable `covering.bbox` (item 101)" should also stand in 120, 121 and 122.
6. Item 124 says nothing of the installed build, on purpose: no run speaks of it.
7. A side observation, read and not run: in item 126's case, rows of the last accepted look that came before the map was emptied are not counted again in `untiledRowsSeen`, so `lookDeliveredAll` might be judged wrongly. It touches only the larger-map case of item 110, and I give no words for it.

## Files read

- **Inputs:** all ten files of the input folder, whole.
- **Branch documents:** KNOWN-LIMITATIONS.md (header; items 7, 31, 53 to 56, 64 to 68, 77, 85, 96 to 107, 110, 116); QUICKSTART.md in part; README.md and MANUAL-WALKTHROUGH.md by search.
- **Branch engine, in part:** dataset.rs, geoparquet.rs, attributes.rs, predicate.rs, wkb.rs; pool.rs and crs.rs by search.
- **Branch shell, in part:** residency/candidateArmSession.ts, residency/residencyStatus.ts, App.tsx, streaming/tileViewportStreamManager.ts, canvas/WorkingCanvas.tsx, canvas/tileResidentSet.ts; by search, FilterPanel.tsx, FeatureTab.tsx, attributes/projection.ts, admission/CrsAssertionForm.tsx.
- **Main:** PLAN.yaml by node; KNOWN-LIMITATIONS.md items 107 to 114; both wrong-values probe reports, whole; the reports and gates that the comments name, in part or by search.

## Not read

- The runs' logs and pictures; any test of the branch; DuckDB's and the map library's own code.
- The form and gates of the seventh repair, which is not in this tip.
- Which sentences of QUICKSTART.md are the human's.
- Main's code, on purpose.

## Departures

- Some reads and searches met the tool's own size limits (a print too long, or a long line left out). I asked again more narrowly and opened no saved copy. One search named a file that does not exist. None of these was a refusal by a hook or a check.
- My session's context was compacted once during the work. Part of the shell's code was read before that and is told from my notes; I read again the parts that C and item 126 rest on, except `relinquishFill` and `emitResidencyStatus`, which I only searched again.
- I kept no clock and cannot say whether the 60 minutes held.

REPORT PATH: state/consults/2026-12-26-words-of-release-v0-2-on-the-faults-it-holds-architect-draft.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. It is a draft: no word of it is in force before the advisor has ruled it, and none is the human's.**
