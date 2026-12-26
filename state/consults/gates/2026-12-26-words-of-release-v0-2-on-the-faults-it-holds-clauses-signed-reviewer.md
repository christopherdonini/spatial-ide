SIGNED: words of release/v0.2 on the faults it holds, at 87a21f463: clauses of items 119 to 126 true 95 of 98; untrue 3, each with a pair yes; not to be told 0; of 97 and 68 true 2 of 2; of 117 and 118 still true 23 of 23; other sentences untrue beside them 2; advice that can do harm 3; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: release/v0.2 @ 87a21f463e61c46b0f6d321403766a881bedea76, clean tree, by reading. Nothing was built or run. This is a clause signing, not a verdict on a piece.

**How the figures are counted.** The 98 are the architect's 57 clauses of titles and paragraphs, plus 41 clauses of the source comments that his table does not list (5, 5, 5, 5, 5, 3, 6, 7 for items 119 to 126). That the comments are not in the table is a finding. All 41 are true. "23 of 23" holds with my earlier pairs laid in: rows 15, 25 and 26 are true only with pairs 2, 4 and 5. The two sentences beside are QUICKSTART section 2 and item 64 (pair 7, already known).

**What changed since the runs, by git diff**
- **From 514f9e11 to the tip:** of dataset.rs, geoparquet.rs, attributes.rs and predicate.rs, only dataset.rs changed. `admit_identity` gained one refusal, for a file's own column named `file_row_number`. How it matches a name did not change. So "those repairs did not change it" is true in 119 and 120.
- **From 714fcac7 (main, the empty-shape run) to the tip:** wkb.rs is identical.
- **From 714fcac7 and from b74c9720 (main, the column-type run) to the tip:** in the type rules of attributes.rs and predicate.rs, only two text types differ (`LargeUtf8`, `Utf8View`). Neither side has an arm for a date, a time or a timestamp.

## 1. Items 119 to 126, clause by clause

**119. All 10 and the 5 of the comment: true.**
- Title, 119.3: `geo_from_kv` returns the first `geo` text. N1-a and N1-b show it; in N1-b `geom_far` opens, in EPSG:3857.
- 119.4: `GeoMeta::parse` reads into a JSON value, so the later entry wins. N2-a and N2-b show it.
- 119.5, 119.6: another column and another system (N1-b, N2-a). In N2-a, ten rows come without an area and none with one.
- 119.2, 119.7 to 119.10: true. "Can" is right.
- Comment: true. The report it names prints only that these files opened. The values stand in the run-lines file filed beside it, so I offer pair 6.

**120. All 7 and the 5 of the comment: true.**
- Title, 120.2, 120.3: N3-b reads `name`, `name`, `name_1` as `name`, `name_1`, `name_1_1`, and `name_1` holds the second column's values. N6-a shows the same by letter case.
- 120.4: N6-b, a declared `Key_1` takes the values of `Key`. Filter and colour by reading: `namespace_admit` and `admit_projection_column` match the names of `probe_schema`.
- 120.5 to 120.7 and the comment: true. The comment says honestly that the case where the file's own `name_1` stands first was not run.

**121. 8 of 9, and the 5 of the comment, true.**
- 121.1 title: true. It does not name durations; the paragraph does.
- **121.2: untrue as said.** "The file marks" is too wide. A file can mark a column in its stored Arrow schema and store a plain whole number: run 4 of the dates report shows this for a timestamp in seconds, a 64-bit date and a time in seconds. The app then shows and filters the number. The item's own fourth sentence says so, so the two contradict each other. Pair 1.
- 121.3, 121.4: `unprojectedLine`, `notProjected`, `filterable_column_type`. True.
- 121.5, 121.6, 121.8, 121.9: true.
- 121.7: true as far as it goes, but not enough for a timestamp with a zone; see part 5 and pair 2.

**122. 6 of 7, and the 5 of the comment, true.**
- **122.1 title: reads two ways, one of them untrue.** "A line shape of several parts that has none" stands right after "with an empty part", so it can be read as "has no empty part". Such a shape is fine. I count it as untrue. Pair 3.
- 122.2: run Z shows a MultiPolygon with an empty part, a MultiLineString with no part, and one with an empty part. Each stopped the read.
- 122.3 to 122.7: true. With `id <> 7` the other nine rows came and the read ended clean.
- Comment: `push_part`, `decode`, `read_line` as said. A line part of one position is refused by reading.

**123. All 5 and the 5 of the comment: true,** by reading. `open_inner` and `coordinate_unit_from_definition` both read the text into a JSON value. A-2 of the named gate report says the same.

**124. All 4 and the 3 of the comment: true.** The window went in the run at 514f9e11 and in the run at 18036c1e. The later try at 18036c1e kept its window through 13 starts.

**125. All 6 and the 6 of the comment: true,** by reading. E-3 saw it in a model on main, not in the app.

**126. 8 of 9, and the 7 of the comment, true,** by reading.
- 126.1 to 126.6, 126.8, 126.9: true.
- **126.7: untrue as said.** "The earlier loads" includes the last accepted one. That one keeps the Cancel button on the screen, and Cancel stops it once a tile grid stands. Only a load that a newer one has replaced is out of reach. Pair 4.

## 2. By name

**(a) 119.** "Or leave features out" is true and was run: the boxes taken belong to another column. "A usable `covering.bbox`" is right as advice and is item 101's own expression.

**(b) 120.** Yes, in every engine path the later column takes the changed name, because filter, attribute, colour and `id` all match against the one list of `probe_schema`. The exception is the file's own `name_1` standing first, which then keeps its name (item 53; not run). "A colour" is read truly, by the code only.

**(c) 121.**
- The title holds for a duration only through "a plain whole number", and does not name it. The paragraph does.
- The text advice is safe for a date and for a time of day with leading zeros. It is not safe for timestamps with different zones.
- The Feature tab names the column whenever it shows the line on fields left out, which needs an inspected feature. The geometry and identity columns are never in it. A file whose `id` is a date is refused (item 3), so nothing is hidden there.

**(d) 122.**
- "Stops each of the map's requests that reads it" is true.
- The open reads no geometry, so it is not stopped.
- The first look is stopped, as item 102 says. The filter way out still holds: an Apply starts a new first look, and the engine does not read a row that the filter leaves out.
- The item says that the features are then not drawn.

**(e) 123.**
- After the open, the summary shows the identifier you typed, who asserted it, and the axis order the app read. It does not show the pasted text, or that an entry stood twice. "Nothing says so" is true.
- The app's own two definitions can be picked in the same form, above the box for pasting.

**(f) 124.** No clause ties, counts or explains. The later-try sentence is fair: it claims no repair.

**(g) 125, the order of calls**
1. Apply, Clear or a change of a filter card calls `reissueUnrestricted`. The tile grid from before stands.
2. The user moves. After the wait, `handleViewportChange` plans the tiles and clears `failedCoveringTerminals`.
3. The tiles complete.
4. The first look fails. `onTerminal` in `issueUntiledQuery` records it and calls `emitResidencyStatus`.
5. `isFillComplete` is false because of that record, and `settledState` gives the partial-failure state.

The quoted sentence equals `SETTLED_PARTIAL_FAILURE_TEXT` byte for byte. The next-move sentence holds also where that move asks for nothing: the record is cleared and the line is set again at the end of the same call.

**(h) 126, the order of calls**
1. `applyFilter` calls `reissueUnrestricted`. The map is emptied first; the earlier look is not stopped.
2. The ask is refused, because `acquire` refuses and does not queue.
3. The refusal, with its code, shows in the Filter section. `commitActiveFilter` does not run, so the filter before stays.
4. One more ask goes out for the filter before. A second refusal goes to the session log only.
5. Cancel reaches the look named in `untiledStreamHandle`, and the tiles.
6. A later pan asks for tiles under the filter before, if a tile grid stands.

- "A few loads" is right beside item 56 (four connections).
- **A lighter case is met first.** Where the one more ask is accepted, or the last accepted look still runs, the map fills by itself. The words tell this truly, through "if that is refused too" and "can". Pair 7 makes it plainer; it is optional.
- **One case by timing, which does not block.** If no first look has set a grid since the open, and all rows of the last accepted look came before the map was emptied, a pan asks for nothing. It belongs in the comment: pair 8.

**(i) 97 and 68.** Both sentences, read whole, are true. With a cut area in view and no room left, none is asked for; with room, only some. "Unless" in 68 takes back the promise and claims no more.

## 3. Items 117 and 118

I looked at each symbol of the list myself, and read `relinquishFill` and `emitResidencyStatus` whole.

- `isTileCutShort`, `applyTileViewportContext`, `hasHeadroom` and `reissueUnrestricted`: only comments changed.
- `relinquishFill`: one code line changed. A Cancel now adds the tile to `tilesEndedShort` and leaves no mark on the canvas. It still does not cancel the wait after a move.
- `emitResidencyStatus`: not changed.

| Rows | At the tip |
|---|---|
| 1, 5, 9, 18, 49, 52, 55 | true |
| 12, 14, 21, 24 | true |
| 15, 25, 26 | true with pairs 2, 4 and 5 of my first report |
| 30, 31, 32, 40, 43 | true |
| 33, 34, 35, 45 | true |

Both comments should name 87a21f463.

**The four recommendations**
- Pair 7 of my first report (item 64): agree.
- Apply left out of 117: agree.
- The offered pair in the comment of 118: agree. "Item 107" there means this branch's item 107; see part 7.
- "and by" in the comment of 117: agree.

## 4. Beside the new words

**QUICKSTART.md section 2, first sentence: untrue as said.** "Refuses, with a typed message, anything it cannot handle honestly" does not hold beside items 85, 104, 105, 119 and 120.
- **Whose words:** `git log -S` gives 64fa957e0 (2026-09-09), the drafted Quickstart. That commit carries an agent session line. The human's words it quotes are about when to write, not about this sentence. The sentence has no source comment, and by search no directive or governance file on main holds it. So I found no record that it is the human's, and no proof that it is not.
- **The offered sentence:** needed, and true but for one word. Item 105 is about a filter, not about how a file is read. Pair 5 repairs that. The sentence before it stays untouched.

**QUICKSTART.md section 2, on `covering.bbox`.** "The view cannot be queried, and that is refused too" is not untrue, but it tells less than item 101: up to 10,000 rows are drawn, and the refusal shows in the Console only. This is older than these items. I count it nowhere and give no pair.

**KNOWN-LIMITATIONS.md.** Item 64, as known. I found nothing else that is untrue beside the new items. Items 3, 53, 56, 58, 101 and 102 agree with them. Item 102 may stay as it is.

**README.md.** Nothing. "Every limit is declared by name" gets truer with these items.

**MANUAL-WALKTHROUGH.md.** Nothing beyond the drafted note at K3.

**Searches made,** in these four files or in some of them: date, timestamp, same name, duplicate, two columns, twice, geo, covering, empty, typed, refused, message, silently, no message, always, never, every, failed to load, connections_exhausted, Apply or Clear, written again, definition.

## 5. The advice: can it do harm

| Item | Harm |
|---|---|
| 119 | none; it names `covering.bbox` |
| 120 | **yes:** the file written again can lose `covering.bbox`; then at most 10,000 rows are drawn (item 101) |
| 121 | **yes, twice:** the same loss; and timestamps with different zones, written as text, are filtered wrongly |
| 122 | **yes:** the same loss |
| 123 | none; "if your data uses it" guards it |
| 124 | gives none |
| 125 | none |
| 126 | none; "wait a little" stands first |
| 97, 68 | none |

**In each item, or one sentence for all?** In each of 120, 121 and 122. A user reads one item alone, and item 101's loss is not shown on the map. QUICKSTART is not enough. The words are short (pairs 2, 9 and 10).

## 6. Pairs

None is laid in. None of the sentences is the human's wording.

**Must be laid in: pairs 1 to 4, 9 and 10. Pair 5 goes with the QUICKSTART sentence, if that is taken.**

**Pair 1, item 121**
- OLD: `A column that the file marks as dates, times of day or timestamps is neither shown nor filtered.`
- NEW: `A column that the app reads as dates, times of day or timestamps is neither shown nor filtered.`
- Check: `admit_attribute_type` judges the type that the engine reads, not the mark in the file.

**Pair 2, item 121**
- OLD: `What helps is to have the file written again with the date or time as text, every value written in the same way, from the largest part to the smallest and with leading zeros, such as`
- NEW: `What helps is to have the file written again, with a usable ``covering.bbox`` (item 101) and with the date or time as text, every value written in the same way and for the same time zone, from the largest part to the smallest and with leading zeros, such as`
- In the file, `covering.bbox` stands between single backticks; they are doubled here only to show them. The same holds for pairs 9 and 10.
- Check: text is compared character by character, so one zone makes the order right. Item 101 for the box.

**Pair 3, title of item 122**
- OLD: `**A shape of several parts with an empty part, or a line shape of several parts that has none, stops each of the map's requests that reads it.**`
- NEW: `**A shape made of several parts, one of them empty, or a line shape of that kind with no part at all, stops each of the map's requests that reads it.**`
- Check: `push_part`, `read_line`, `decode`; run Z.

**Pair 4, item 126**
- OLD: `Nothing on the screen tells of the earlier loads that still run, and **Cancel** does not stop them.`
- NEW: `Nothing on the screen says that a load which a newer one has replaced is still running, and **Cancel** does not stop it.`
- Check: `hasOutstandingWork` and `relinquishFill` read `untiledStreamHandle`, which names only the newest accepted look.

**Pair 5, the offered QUICKSTART sentence**
- OLD: `some files are read wrongly with no message`
- NEW: `some files are read or filtered wrongly with no message`
- Check: item 105 is a filter that returns wrong rows; 104, 119 and 120 are reads.

**Pair 9, item 120**
- OLD: `To avoid it, have the file written again with names that all differ, also when case is ignored.`
- NEW: `To avoid it, have the file written again with names that all differ, also when case is ignored, and with a usable ``covering.bbox`` (item 101).`

**Pair 10, item 122**
- OLD: `A file written again with the empty parts taken out, and without shapes that have no part, is not refused for this.`
- NEW: `A file written again with the empty parts taken out, and without shapes that have no part, is not refused for this; it needs a usable ``covering.bbox`` too (item 101).`

**Optional**

**Pair 6, comments of 119 and 120, once in each**
- OLD: `probe-one-run-on-the-release-branch-tester-report.md, on main)`
- NEW: `probe-one-run-on-the-release-branch-tester-report.md, with its printed lines in state/consults/2026-12-22-wrong-values-at-the-open-group-probe-one-run-on-the-release-branch-run-lines.txt, both on main)`

**Pair 7, item 126**
- OLD: `The app asks once more for the filter before; if that is refused too, the map can stay empty`
- NEW: `The app asks once more for the filter before, and if that is accepted the map fills again by itself; if it is refused too, the map can stay empty`
- Check: the inner ask of `applyFilter`; its rows reach the map.

**Pair 8, comment of 126**
- OLD: `it stays empty where that load had ended or was cancelled. Nothing was run.`
- NEW: `it stays empty where that load had ended or was cancelled. One case by timing: where no first load has set a tile grid since the open, and every row of the last accepted one came before the map was emptied, a pan or a zoom asks for nothing. Nothing was run.`

**Words only a developer knows**
- "the engine of this release's branch before its last repairs" (119, 120), "the engine of `main`" (121, 122), "development builds" (124). They stand in the sentences on evidence, as in older items; I would leave them.
- "Entry" (119, 123) is plain enough.

## 7. The later merge into main

| Branch | The architect's row | My reading |
|---|---|---|
| 119 | 108 stands, 119 out | right |
| 120 | 109 stands, 120 out | right |
| 121 | 111 and 112 stand, 121 out | right; main shows dates |
| 122 and 102 | 107 stands | right; main's 107 names all these shapes |
| 123 | carried over if the code still does it | right; main's `open_inner` still reads the text the same way |
| 124 | the advisor decides | right |
| 125 | out | right; pull request 485 is merged, and main's 113 says that the line then speaks only of the areas in view |
| 126 | follows its node | right |
| 117, with 97's and 68's words | out if the repair has merged | **right for 117, not complete for 97 and 68** |
| 118 | the advisor reads it again | right |

**On 97 and 68.** Main's item 68 is retired ("No longer a limitation"), so the new words of 68 have no sentence to stand in and go out whatever happens to 117. Main's list has no item 97, so 97's words go with the branch's whole item 97, whose fate the merge has to decide.

**Numbers.** Main's highest is 114, so no number above 116 collides: right. Two things to add:
- Main has no items 97 to 103. Anything carried over that points to item 101 or 102 needs a new pointer: main's 107 for 102, and for 101 main's 112 points to item 9.
- Item 107 stands in both lists with different words. The comment of 118 names it.

## 8. Posture

Posture (a), docs/09: changes nothing.
Posture (b), how the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
Posture (c), what the page may call: changes nothing.

## For the advisor, in one place

1. Pairs 1 to 4, 9 and 10 before the words are committed.
2. The QUICKSTART sentence with pair 5: needed. I found no record of whose wording the sentence before it is; it stays untouched.
3. Pairs 6, 7 and 8: optional. Pair 8 records the one case by timing.
4. The four recommendations of part C: I agree with all four. Item 64 needs your word over ADV-2026-12-26-34 item 4.
5. The merge table: the row on 97 and 68, and the pointers to items 101 and 102.
6. The run on main for item 126 should let the last accepted look end before the refused change. I agree with the architect.
7. His side observation on `untiledRowsSeen`: I did not check it, and I give no words for it.

## Symbols the clauses rest on

engine/src/dataset.rs geo_from_kv
engine/src/dataset.rs read_kv_metadata
engine/src/dataset.rs probe_schema
engine/src/dataset.rs open_inner
engine/src/dataset.rs admit_identity
engine/src/geoparquet.rs GeoMeta::parse
engine/src/geoparquet.rs axis_order_from_projjson
engine/src/geoparquet.rs coordinate_unit_from_definition
engine/src/attributes.rs admit_attribute_type
engine/src/attributes.rs is_admitted_scalar
engine/src/attributes.rs admit_projection_column
engine/src/attributes.rs admit_projection
engine/src/predicate.rs namespace_admit
engine/src/predicate.rs filterable_column_type
engine/src/predicate.rs filter_surrogate
engine/src/predicate.rs duckdb_type_name
engine/src/wkb.rs MultiPolygonBuilder::decode
engine/src/wkb.rs MultiPolygonBuilder::push_part
engine/src/wkb.rs MultiLineStringBuilder::decode
engine/src/wkb.rs read_line
engine/src/wkb.rs read_ring
engine/src/pool.rs acquire
engine/src/pool.rs MAX_STREAM_CONNECTIONS
engine/src/crs.rs validate_assertion_shape
frontends/shell/src/residency/candidateArmSession.ts reissueUnrestricted
frontends/shell/src/residency/candidateArmSession.ts issueUntiledQuery
frontends/shell/src/residency/candidateArmSession.ts handleViewportChange
frontends/shell/src/residency/candidateArmSession.ts onViewportChanged
frontends/shell/src/residency/candidateArmSession.ts cancelViewportDebounce
frontends/shell/src/residency/candidateArmSession.ts relinquishFill
frontends/shell/src/residency/candidateArmSession.ts emitResidencyStatus
frontends/shell/src/residency/candidateArmSession.ts currentSettledState
frontends/shell/src/residency/candidateArmSession.ts isFillComplete
frontends/shell/src/residency/candidateArmSession.ts isTileWhole
frontends/shell/src/residency/candidateArmSession.ts hasOutstandingWork
frontends/shell/src/residency/candidateArmSession.ts syncScanLiveness
frontends/shell/src/residency/residencyStatus.ts settledState
frontends/shell/src/residency/residencyStatus.ts SETTLED_PARTIAL_FAILURE_TEXT
frontends/shell/src/App.tsx applyFilter
frontends/shell/src/filter/FilterPanel.tsx FilterPanel
frontends/shell/src/admission/RefusalBlock.tsx RefusalBlock
frontends/shell/src/admission/CrsAssertionForm.tsx CrsAssertionForm
frontends/shell/src/admission/describeSummaryText.ts crsSummaryLine
frontends/shell/src/attributes/projection.ts notProjected
frontends/shell/src/feature/FeatureTab.tsx unprojectedLine
frontends/shell/src/canvas/tileResidentSet.ts isTileCutShort
frontends/shell/src/canvas/WorkingCanvas.tsx applyTileViewportContext

## Files read

- **Input folder:** the second draft, the rulings ADV-2026-12-26-48 and -50, the signing of the release texts, and the symbol list. The rulings -33 and -34, the draft of 117 and 118 and its signing are known from my first task. Not opened: ruling -45 and the release texts' draft.
- **Branch documents:** KNOWN-LIMITATIONS.md (header; items 3, 31, 32, 34, 44, 51, 53, 54, 56, 58, 64, 68, 77, 85, 97, 100 to 107, 110, in whole or in part; the rest by search); QUICKSTART.md section 2 and parts of 3 to 6; README.md and MANUAL-WALKTHROUGH.md by search.
- **Branch code:** the files of the symbol list, in part; `relinquishFill`, `emitResidencyStatus`, `issueUntiledQuery` and `handleViewportChange` whole. In canvas/tileResidentSet.ts and canvas/WorkingCanvas.tsx, only what changed since 6e7ac25e, on top of my first task.
- **Main at 1c47e79a:** KNOWN-LIMITATIONS.md items 68 and 107 to 113 in part and the list's numbers; the branch probe report and its run-lines; the two reports of 2026-12-24 in part, run Z whole; the reports that 124 names by search; findings A-2 and E-3; main's engine/src/dataset.rs and candidateArmSession.ts by search, for the merge table only.
- **Not read:** any test; the logs and pictures of the runs; the seventh repair, which is not in this tip.

REPORT PATH: state/consults/gates/2026-12-26-words-of-release-v0-2-on-the-faults-it-holds-clauses-signed-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it. A signing of clauses, not a verdict on a piece, so it has no row in the gate log.**
