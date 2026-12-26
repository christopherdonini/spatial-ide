VERDICT: PASS — README on main, what v0.2.0 adds with its two exceptions, at 55d66c31c, reviewer: ruled bytes yes; clauses true 9 of 9; other public sentences too wide 0; posture (a) changes nothing (b) changes nothing (c) changes nothing — `cut/readme-v0-2-0-adds-two-exceptions @ 55d66c31ced404c56990ce4b5f230176c1a5c561`
ITEM 110 of main, the sentence on a small pan or zoom: true

Correctness: no finding. Evidence: no finding. Documentation: no must-fix. Everything below was read in the code. I ran no engine, app or test.

## 1. The range

From my own script, `D:/wt-data/readme-v02adds-1226/r/range.mjs`:
- One commit, and the merge base is 2b8138dfcdffaa67ec92725374cf96708f7012ba. Numstat is 4 added and 2 removed, in README.md only.
- The last fence of the filed ruling is 4 lines and 321 bytes, sha256 51d9988c37c7aa7a9290aa5263bf6fcce44c58279b7ca01b0d0291d96337de6f. It stands once at the head and not at all at the base.
- The two old lines stand once at the base and not at all at the head.
- The base file with those two lines replaced by the fence is byte for byte the head file, so no other line differs.
- The worktree is clean.

## 2. Each clause, against release/v0.2 at 5269d9a9

| # | Clause | Verdict | Evidence |
|---|---|---|---|
| 1 | GeoParquet version 1.0.0 or 1.1.0 | true | `PINNED_SPEC_VERSIONS` in engine/src/geoparquet.rs holds exactly these two. `format_semantics` applies a format rule only to them. |
| 2 | files that declare EPSG:4326 (no exception given) | true | A latitude-first definition in a pinned version takes the data order from `data_order_under_wkb_rule`, so the axis check in `open_inner` lets it pass. The range check cannot refuse it: in `sanity_check`, `convicts` is true only for `CrsProvenance::FormatDefault`. Test: `f4_a_declared_lat_first_crs_admits_under_the_wkb_override_with_its_declared_order_retained`. |
| 3 | files of those versions with no `crs` key | true | `CrsKeyState::Absent` with a pinned version gives `FORMAT_DEFAULT_CRS`. Another version is refused as `CrsUndeclared`, so "of those versions" is needed and right. Tests: `f1_an_absent_crs_key_admits_under_the_formats_own_rule_with_that_provenance`, `an_unpinned_spec_version_takes_no_format_rule_and_the_refusal_names_the_version`. |
| 4 | unless they cannot be longitude and latitude | true | `convict_or_record` returns `FormatDefaultContradicted` when `inside_crs84_domain` is false, that is, outside ±180/±90. Test: `f2_coordinates_outside_the_domain_convict_the_format_default`. |
| 5 | "the open-time check finds coordinates in them" | true | See the paragraph below the table. |
| 6 | files with no `id` column | true | In `admit_identity` in engine/src/dataset.rs, the arm with no field and no declaration returns `DatasetIdentity::new_session_ordinal`. |
| 7 | unless they have a column of their own named `file_row_number` | true | The same arm first calls `own_row_number_column` and refuses through `row_position_not_readable`. It looks at top-level columns only, so a name inside a struct does not count, and "column" is the right word. Tests: `a_file_with_its_own_row_number_column_and_no_id_is_refused_on_the_session_tier`, `every_type_and_value_in_that_column_is_refused_alike`, `a_longer_name_or_a_name_inside_a_struct_is_not_the_column`. |
| 8 | "in capitals or not" | true | `case_matches` uses `eq_ignore_ascii_case`, so mixed case counts too. Test: `the_compare_ignores_letter_case_and_the_refusal_gives_the_files_own_spelling`. |
| 9 | all of this is added to v0.1.0 | true | At the v0.1.0 tag, a search of engine/src finds neither `crs-absent-default` nor `file_row_number`. |

**How the check finds them (clause 5).** `sanity_check` does not read all rows and never reads the geometry. It takes the first of these that exists:
1. The `bbox` member of the `geo` metadata.
2. The covering columns' Parquet statistics.
3. The first rows of the covering columns: the first row group's row count, at most 8,192.

With none of these it records that nothing was checked, and the file opens (test `f5_with_neither_bbox_nor_covering_the_level_is_none_and_says_not_checked`). The ruled words are conditional on what the check finds. They do not say that every such file is caught, and that is correct. An unconditional wording would have been untrue.

Two cases the words do not spell out. Neither blocks, because each needs an ill-formed or unusual file:
- **Wrong stated bounds.** A file whose stated bounds are wrong is refused although its geometry may be in range.
- **NaN in the covering columns.** A file with no `bbox` member and no statistics, whose covering columns hold NaN in the rows read, may be refused too. This is my reading of `covering_sample` with `inside_crs84_domain`; it was not run.

**Both exceptions as additions.** A file under either exception can still be opened by hand: assert a CRS, or declare an identity column that can serve. v0.1.0 already had both routes (`CrsSource::CallerAsserted` and `IdSource::Mapped` stand at its tag). Leaving such files out of what v0.2.0 adds is therefore right.

**The whole sentence.** I read it from "v0.2.0 is being prepared" to "open it again;" and the rest of its list. It reads as one sentence. The semicolons part the kinds of file, and each "unless" belongs to the kind just before it. "they have a column of their own" can only mean the files with no `id` column.

**The neighbours.** None reads untrue beside the new lines. I checked these by symbol:
- Geometry kinds: `GeometryKind` and the type list in engine/src/geoarrow.rs.
- Filter cards: `Clause.enabled` in kernel/src/project/file.rs.
- Ctrl+K: `command.focus` in layout/actionRegistry.ts.
- `/filter`: command/CommandBar.tsx.
- The Select tool: `tool.select` in layout/actionRegistry.ts.
- The filter, style and view of a project: `Workspace` in kernel/src/project/file.rs.

## 3. Other public sentences of main

I searched README.md, QUICKSTART.md, KNOWN-LIMITATIONS.md and docs/README.md, comments left out. No other sentence says what v0.2.0 opens without the exceptions. The near ones, so that the zero can be checked:
- **README.md, "Limits to know first", and QUICKSTART.md on EPSG:4326:** these speak of v0.1.0.
- **KNOWN-LIMITATIONS.md item 2, the paragraph on `main`:** it speaks of `main` and names the `crs` exception itself.
- **KNOWN-LIMITATIONS.md item 3, the paragraph on `main`:** it says a file with no `id` column opens and does not name `file_row_number` there. It speaks of `main`, not v0.2.0, and item 106 names itself as the exception to item 3.
- **docs/README.md, the ADR-032 row:** it gives the ADR's status and says nothing about what v0.2.0 opens.

Outside the search, and already placed by the form with the words piece: the README of release/v0.2, under "What works today", still says both without the exceptions.

## 4. What it may not claim

None of it is claimed. The four lines hold no date, no word that v0.2.0 is released, and no duration, rate or performance. The unchanged lines around them still say "It is not released and has no date." and "Until v0.2.0 is released, what works today is v0.1.0, as above."

## 5. Posture

(a) docs/09: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call, its commands and `capabilities/`: changes nothing.

## PART B, apart from the verdict

The sentence in item 110 of main: "A small pan or zoom loads what is missing, and the line then speaks of the whole view." **True**, against main at 2b8138df, in frontends/shell/src.

**What plans a view after a pan or zoom.**
- Every camera change runs `onViewStateChange` in canvas/WorkingCanvas.tsx, which calls `reportViewport` with the whole box now shown.
- That goes through the prop `onViewportChanged` in App.tsx to the session's `onViewportChanged` in residency/candidateArmSession.ts, which sets `shownBox` to null and waits in the debounce.
- `handleViewportChange` then calls `manager.onCameraChange` in streaming/tileViewportStreamManager.ts and sets `plannedBox` to that box.

**What a view inside the last plan does.** After a pan or zoom it is planned again all the same.
- Neither `handleViewportChange` nor `onCameraChange` compares the new box with the last one. `onCameraChange` works out the cover of the whole box and asks for each tile that is neither tracked nor whole (`isTileWhole`). If nothing is missing, nothing is asked for and the status is sent again.
- The rule that asks for nothing inside the last area belongs to a change of size only: `viewportAfterResize`, with its answers "within" and "none", called from `onResize`.

**What the line then does.** `shownViewIsPlanned` is true again once `shownBox` is null. A standing sentence on areas not loaded is cleared when the plan leaves tiles to fetch, and `emitResidencyStatus` speaks at the settle for the whole planned view. The test that pins this is `view shown, V17: a move after the larger map asks for the view and ends with the complete sentence`.

**Bounds the sentence leaves out.** I would not change it for them:
- The added ground may go past the render budget or the tile bounds, or a tile's stream may fail. Then not everything loads, but the line still speaks of the whole view, by the partial or failure sentences. Item 7 tells the reader about the budget case.
- After a press of Cancel, a small move on main may not fill the view. That is the known fault of the form AFTER-A-CANCEL-A-MOVE-FILLS-THE-VIEW. It is not the state item 110 describes: after a Cancel `hasPlanned` is false, so a larger map sends no status and the Cancel's own sentence stands (test V12 of the same file).

No change of words is proposed.

## Departures

- The first line also carries the branch and the full commit id, as the reviewer's definition asks.
- I did not run `verify-cites`. The form gives that check to the worker.

REPORT PATH: state/consults/gates/2026-12-26-readme-what-v0-2-0-adds-with-its-two-exceptions-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
