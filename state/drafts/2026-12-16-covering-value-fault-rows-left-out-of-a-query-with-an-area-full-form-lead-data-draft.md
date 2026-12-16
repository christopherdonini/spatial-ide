COVERING FORM: drafted; DEFAULT keep; OPEN QUESTIONS 8; SIZE ~470 lines

Summary:
- The draft keeps first-kind rows in every query that has an area. A row is first kind when its box has a NULL struct, a NULL member, a NaN or infinite member, or is inverted on an axis. The fix is one engine-authored term used at all four sites in Dataset::build_sql. There is no new refusal, no open-time read and no wire change. Second-kind rows (a finite, ordered box that misses its geometry) stay a limitation.
- Every area route gets the change, because all of them go through build_sql: the tiles, the viewport query, the Current view export, and `publish-bundle --bbox`. The first look, the Whole dataset export, a filter with no area, and describe are not changed.
- Blocking, to the custodian: Q4. Does keeping these rows change what ADR-017 §8's `covering-bbox-intersects` claims for a Current view bundle?
- Blocking, to the custodian: Q5. Does making `<bbox>` a single parenthesised disjunction change the guarantee of ADR-021 decisions 4 and 9, or the guarantee of the campaign's P1(a) and P1(b)?
- Separate finding: by my Grep, the G-ST status-line form at 16d1a1e1 has no line naming this node, which ADV-2026-12-06-18 item 5 asks for (Q7).

## 1. The form

Proposed path: governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md

````markdown
# The covering-value fault: rows left out of a query with an area (preregistration, full form)

- **File:** `governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md`
- **PLAN node:** `covering-value-fault-rows-left-out-of-a-query-with-an-area` (S2, a fault a user can meet; ADV-2026-12-06-18 item 1).
- **Authority:**
  - ADV-2026-12-06-18, items 1, 2 and 5;
  - ADV-2026-12-16-02, items 3 and 4;
  - ADV-2026-12-06-09, item 3;
  - ADV-2026-12-05-52;
  - ADV-2026-11-29-06, item 2 (the posture sentences);
  - ADV-2026-11-18-02, item 2 (grounds: architecture).
- **Drafted by:** lead-data, as a draft only. Every decision in it is a draft that the gates check.
- **Form:** full, with both form gates. Under AUTONOMY §21a a property under test changes (§4, O-2); §25(e) applies.
- **Committed before any code.**
- **Pins:**
  - main at 16d1a1e196fb52739a7911daad7b350a0081d904;
  - the probe's report, `state/consults/2026-12-16-covering-value-fault-probe-tester-report.md` (probe at e6f0d361);
  - lead-data's read, `state/consults/2026-12-05-covering-value-lead-rows-a-query-with-an-area-may-never-draw-lead-data-read.md`.
- **Why a new file:** no form holds this node.
- **Out of scope:**
  - `release/v0.2`. Its KNOWN-LIMITATIONS item is a node of its own (`known-limitations-covering-value-fault-on-release-v0-2`). Whether v0.2 carries the fix is the human's (ADV-2026-12-16-02 item 4).
  - `protocol/`, `frontends/` and `kernel/src` are not changed.
- **Rule (00):** left for the custodian.

## §0. Facts and hypotheses

**D-1. One clause, four sites.** `Dataset::build_sql` in `engine/src/stream.rs` writes the covering-bbox clause as four comparisons joined by AND. It does so at four sites:
- the row-group seam's ranges arm;
- the row-group fallback;
- the index-narrowed arm;
- the plain ScanOnly arm, which is the product's.

`produce` binds the view's xmax, xmin, ymax and ymin. The covering columns appear only in WHERE.

**D-2. The open never reads a covering value to judge it.**
- `judge_covering` and `field_path_exists` in `engine/src/dataset.rs` check names only.
- `sanity_check` convicts and never confirms. For a file with no format rule it returns NotChecked early.
- `covering_statistics` and `covering_sample` use min and max aggregates, which skip NULLs.
- On the session-ordinal tier the open does no whole-file read: ADMISSION-PREREGISTRATION boundary 6 and G-A1, pinned by `engine/tests/admission_instruments.rs::session_ordinal_reads_nothing_native_and_mapped_run_exactly_the_verification_scan`.

**D-3. The probe, at e6f0d361, by one untracked engine test with no app.** Files B, A and N all opened Ok with the covering kept and sanity NotChecked. Every stream ended with a clean None.

File B:
- the zeros row (id 1) was left out of every area query that meets it;
- the swapped-x row (id 2) was left out when the area only cuts it;
- the inward row (id 3) was left out when the area meets only its margin;
- the zeros row was streamed into the area around the origin.

File A:
- the struct-NULL row (id 1) and the xmin-NULL row (id 2) were left out of every area query.

File N:
- the xmin-NaN row was streamed in the whole-extent query and in the control-only query, where it does not meet the area;
- it was left out of the cut query and of the containing query.

**D-4. The platform run** (`state/consults/2026-12-06-platform-run-empty-or-wrong-covering-box.md`) is a lead, through the kernel, on 1000-row files.
- NULL structs, NULL members and moved boxes each lost 100 rows.
- Shrunk boxes lost 4.
- `describe` still reported the covering as present.

**D-5. The seams** are experimental and pinned off the product path (`planner_seam.rs::the_product_planner_never_reaches_the_index_seam`, `row_group_seam.rs::the_product_planner_never_reaches_the_row_group_seam`).
- `SpatialIndex::build_observed` in `engine/src/index.rs` refuses a non-finite or inverted box with EngineError::Source.
- Its `scan` reads a member's value without a null check.
- The row-group envelope in `engine/src/rowgroup.rs` comes from covering statistics. A missing or non-finite statistic keeps the group.

**D-6. LOD tiers.** `tier_schema` in `engine/src/lod.rs` writes a non-nullable box recomputed from the simplified geometry.

**D-7. The shell, read from code and not shown.**
- The untiled first look carries `bbox: null`, has a row limit (`UNTILED_FIRST_LOOK_ROW_LIMIT`) and is tagged `INITIAL_TILE_KEY`.
- In `frontends/shell/src/residency/candidateArmSession.ts`, `handleViewportChange` protects that key only while `firstLookRunningExtent` meets the plan's area.
- `planTileEviction` in `frontends/shell/src/canvas/tileResidentSet.ts` evicts nothing while the total stays within `MAX_RESIDENT_VERTICES`. Over budget, it evicts reserved keys last.
- Later tile queries carry an area. A damaged row that the first look held is therefore fetched again only by a new generation (Apply, Clear or reopen), and only if that row was evicted.

**D-8. KNOWN-LIMITATIONS item 31.** An area stream does not read a null-geometry row whose box is null. A null or empty geometry that is read stops the stream by name.

**D-9. Two tests pin today's clause text.**
- `filter_composition::the_where_composition_matrix_matches_the_declared_rule_exactly` in `engine/src/stream.rs`, through its `BBOX_COND`.
- In `engine/tests/admission_property_campaign.rs`: `composed_sql` and `check_composed`, which requires the last four children of the top-level AND to be the four comparisons (P1(a)); and `stream_check`'s oracle (P1(b)).

**D-10. The composition rule.**
- ADR-021 decision 4 fixes it as `(<predicate>) AND <bbox>`. ADR-023 carries the same rule.
- ADR-021 decision 9's sentinels stand in for `AND <bbox>`.
- docs/09's "Predicate admission" section covers the parser alone.

**D-11.** ADR-017 §8 names the Current view bundle's filter `covering-bbox-intersects`, "named for what it is".

**D-12.** By Grep for "covering-value" and "damaged covering", the G-ST status-line form at 16d1a1e1 has no line naming this node.

**H-1, not established.** The NaN row's fate depends on its row group's statistics rather than on its own values. A filter that the statistics prove always true is not evaluated per row. The probe's NaN results fit this; nothing showed it.

**H-2, not established.** A clause with an OR may lose the zone-map pruning that kernel/RESULTS.md's baseline section infers: a near-quarter query on the S raster file reads 51.8%.

## §1. The two kinds, and what this piece may claim

**First kind: the covering's own columns show it.** A row's box is unsound if any of these holds:
- the struct is NULL;
- a member is NULL;
- a member is NaN or infinite;
- xmin > xmax, or ymin > ymax.

A NaN member is first kind: the columns alone show it. Today what happens to such a row depends on its neighbours and on the statistics (D-3, H-1).

**Second kind: the columns cannot show it.** A finite, ordered box that does not cover its geometry: the zeros row, the inward row, a moved box. It cannot be found without reading the geometry.

**May claim, after the build:**
- A row with a non-null geometry and an unsound box is streamed by every query with an area, through every engine entry of §2's route table, whatever its row group holds.
- A row with a sound box is streamed exactly when its box meets the area, as today.

**May not claim:**
- anything about the second kind;
- anything about the experimental seams;
- any cost figure before R6;
- anything about the app beyond R7.

ADR-006: area queries stay pure transforms. No undo class changes.

## §2. The change

### The choices for the first kind

**A. Refuse the open with a refusal of its own.**
- *What the user is told:* the file does not open. The refusal names the covering column and how many rows are unsound. The Whole dataset route, which works today, is lost with it.
- *Cost at the open:* one bounded, cancellable read of the four covering columns, plus the geometry's nulls, over the whole file, on every open. The footer cannot show an inverted or NaN row. This breaks boundary 6 and G-A1 for the session-ordinal tier, so that guarantee would change.
- *Cost at the wire:* a new EngineError variant needs a mapping in the kernel's exhaustive error map, which means a new wire code.
- *Cost per query:* none.
- *Measured:* nothing. The open-time cost is not measured until a run measures it.

**B. Admit, and keep such rows in every query with an area (the default).**
- *What the user is told:* nothing new on screen. The rows are drawn where their geometry is. The words in §11 are the KNOWN-LIMITATIONS item.
- *Cost at the open:* none.
- *Cost per query:*
  - per-row evaluation of the soundness test;
  - the possible loss of zone-map pruning (H-2);
  - unsound rows in every tile's result: bytes, decode, the shell's dedupe by id, and each tile's LIMIT;
  - for a file whose boxes are all NULL, every tile returns every row up to its limit;
  - a Current view export carries such rows even when their geometry is outside the view.
- *Measured:* nothing. Each per-query cost is not measured until R6 measures it.

**Why B is the default:**
- It needs no open-time read and leaves G-A1 intact.
- It needs no wire change and no new refusal words.
- The file stays usable.
- It errs toward over-inclusion, the direction a box test already errs.
- It replaces today's statistics-dependent NaN behaviour with a deterministic one.

### The clause under B

`Dataset::build_sql` gets one private helper, used at all four sites, which returns one parenthesised term. The four parameters and their bind order are unchanged. The term below is the draft's text; the gates check it and O-1 pins it:

```text
(({xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?) OR ({geom} IS NOT NULL AND NOT COALESCE(isfinite({xmin}) AND isfinite({ymin}) AND isfinite({xmax}) AND isfinite({ymax}) AND {xmin} <= {xmax} AND {ymin} <= {ymax}, FALSE)))
```

- `{geom}` is the primary geometry column, quoted as build_sql quotes it.
- The `IS NOT NULL` guard keeps item 31's null-geometry sentence true (Q3).
- A row with a non-null but empty geometry and an unsound box is kept, so it stops every area stream by name, as item 31 says of a read row (Q2).

### The second kind

Nothing is checked in this piece. It stays a limitation (§11; Q8).

### The routes

The routes are those of the read's section 2, plus the ones added here.

| Route | Has an area | Path | Reached |
|---|---|---|---|
| SKP viewport query | yes | the kernel's `open_engine_stream`, then `stream_with_cancel` or `stream_projected_with_cancel`, then build_sql | yes |
| Shell tile streams | yes | `candidateArmSession.ts`, then the kernel's `build_viewport_query`, then the same entries | yes |
| Untiled first look | no (`bbox: null`) | the same | no; it already carries the rows |
| A filter with no area (Apply, Clear, `reissueUnrestricted`) | no | the same | no |
| Export, Current view | yes | `PublishScope::to_query` (ViewportBbox) in `frontends/shell/src-tauri/src/publish.rs`, then the kernel's publish, then `stream_for_publish` | yes; the manifest object is unchanged (Q4) |
| Export, Whole dataset | no | `ViewportQuery::all()` | no |
| `publish-bundle --bbox` | yes | `run_inner` in `kernel/src/bin/publish-bundle.rs`, then `stream_for_publish` | yes |
| `describe` (row_count, covering flag) | no | — | no |
| LOD tier streams | yes, over tier files | build_sql | the text is reached; results are unchanged because tier boxes are sound (D-6, read from code) |
| Index and row-group seams | yes | the build_sql arms after the seam's own pre-selection | the text is reached; the pre-selection is unchanged and stays the seams' limit (D-5) |
| Pan away and back | — | D-7 | closes for the first kind through the tiles; this is a reading, not shown |

### Other parts of §2

**C-1's first clause** (ADV-2026-12-06-18 item 5). Over a view from which only first-kind rows were left out, "Showing all features in view" (verbatim, from that item) holds after the build. Over-inclusion does not make it untrue. It stays untrue over a view from which a second-kind box left rows out. The status-line form's own line is Q7.

**Refusal:** none under B. Words for A are drafts for the advisor, given outside this form.

**Seams and the sanity check:** neither is changed. Both are declared in §5.

**Portability:** not required. No OS-dependent feature is added or changed.

## §3. P0, before code

1. **A bind check of the new term in DuckDB,** on covering leaves typed DOUBLE, FLOAT, INT32, INT64 and DECIMAL(18,3). The test records whether each binds today and after. Any type on which today's clause binds and the new term does not stops the build and goes to the advisor.
2. **R2:** the new test file is red on main, as §4 predicts.

## §4. Tests, red first on main

All tests are in the new file `engine/tests/covering_value_rows.rs`. They go through `Dataset::open`, `stream_with_cancel` and `next_into`, and write their files under the test's own TMP.

### The fixture files

| File | How it is written | Rows |
|---|---|---|
| B | the fixture's `RowsWithBounds` | control (0), zeros (1), swapped-x (2), inward 100 m (3) |
| A | a local ArrowWriter, with the struct and its children nullable | control (0), struct NULL (1), xmin NULL (2) |
| A2 | as A, with the geometry nullable | control (0), null geometry with a null struct (1) |
| N1 | `RowsWithBounds` | control, inside the queried areas (0); xmin NaN (1) |
| N2 | `RowsWithBounds` | control, far from every queried area (0); xmin NaN (1) |
| N3 | `RowsWithBounds` | control (0); xmin = xmax = +inf (1) |

### The queries

The probe's queries:
- q2, the whole extent with a margin;
- q3, a cut of each damaged row, or a margin-only area for the inward row;
- q5, an area containing each damaged row;
- q4, the control alone;
- q6, the area around the origin.

### The tests

| Test (proposed name) | Asserts | On main |
|---|---|---|
| CV-1 `a_null_covering_struct_or_member_row_is_kept_in_every_query_with_an_area` | On A: ids 1 and 2 are in every area query; the control is in exactly when its box meets the area; the stream ends None | red (D-3) |
| CV-2 `an_inverted_covering_row_is_kept_in_every_query_with_an_area` | On B: id 2 is in every area query, including q3 and q4 | red (q3) |
| CV-3 `a_nan_member_row_is_kept_in_every_query_with_an_area_whatever_its_row_group_holds` | On N1 and N2: id 1 is in every area query | red (q3, q5) |
| CV-4 `an_infinite_member_row_is_kept_in_every_query_with_an_area` | On N3: id 1 is in every area query | red, predicted, not probed |
| CV-5 `a_sound_covering_row_is_streamed_exactly_when_its_box_meets_the_area` | In every file and every query: control rows only | green on main and after |
| CV-6 `a_finite_ordered_box_that_misses_its_geometry_is_still_read_by_its_box` | On B: ids 1 and 3 are streamed exactly when their stored box meets the area (q6 streams id 1; q3 leaves out id 3). This is the declared limit | green on main and after |
| CV-7 `a_null_geometry_row_with_a_null_covering_is_not_read_by_a_query_with_an_area` | On A2: every area query streams only the control and ends None, with no engine.wkb | green on main and after |
| CV-8 `a_query_with_no_area_keeps_every_row` | On A, B and N1 to N3: `ViewportQuery::all()` streams every id | green on main and after |
| CV-9 `the_projected_and_publish_entries_keep_the_same_rows` | On A, q2 and q3: `stream_projected_with_cancel` (with an id-only projection, or an empty one if the entry takes no id) and `stream_for_publish` stream the same set as `stream_with_cancel`, including ids 1 and 2 | red |

### The oracle changes

These are the only existing assertions that change.
- **O-1.** In `engine/src/stream.rs`, `filter_composition::the_where_composition_matrix_matches_the_declared_rule_exactly`: `BBOX_COND` becomes the §2 term, for every arm.
- **O-2.** In `engine/tests/admission_property_campaign.rs`:
  - `composed_sql` takes the §2 term;
  - `check_composed` requires the top-level AND's last child to be that term: an OR whose first child is the four comparisons in today's order and whose second child is the guarded soundness test, with the parameter count unchanged;
  - `stream_check`'s count oracle takes the same term.
  - Its fixtures stay sound, so its expected sets do not change.

### The mutations

| Mutation | Turns red |
|---|---|
| M1: drop the `{geom} IS NOT NULL` guard | CV-7 |
| M2: drop the COALESCE | CV-1 |
| M3: drop the four `isfinite` calls | CV-4 |
| M4: drop `{xmin} <= {xmax}` | CV-2 |
| M5: restore today's clause at the ScanOnly site only | CV-1, O-1 |

## §5. Predictions

**Predictions:**
- CV-1 to CV-4 and CV-9 are red on main and green after.
- CV-5 to CV-8 are green on main and after.
- O-1 and O-2 are green after.
- No result set changes for a file whose boxes are all sound.

**Declared changes:**
- A first-kind row with a non-null geometry is in every area query on every route marked "yes" in §2.
- An empty geometry with an unsound box now stops every area stream by name (Q2).

**Unchanged:**
- the open, with no new read;
- sanity, `describe`, the wire and the manifest object;
- the first look and tier results;
- the seams' pre-selection;
- the bound parameters.

**Invalidators (each stops the build and returns to the advisor):**
1. an existing test, other than O-1 and O-2, changes its outcome;
2. P0 item 1 stops;
3. R6 shows the near-quarter read volume up by more than 5 points, or p95 up by more than 20% (the bounds are proposed, Q6);
4. the build needs a file outside §7.

**Falsification:**
- after the build, a first-kind row is missing from an area query in CV-1 to CV-4;
- a sound row's presence differs from its box truth.

**Declared gaps:**
- the second kind;
- the seams (D-5);
- H-1;
- the pan away and back, which stays a reading;
- the sanity check's NaN handling, not examined;
- each tile's LIMIT spent on unsound rows, not measured;
- the app, beyond R7.

## §6. Instruments and heavy runs

Assertions only, apart from R6. Under B no cost is claimed before R6 runs.

| Run | What | Bound |
|---|---|---|
| R1 | Build the engine and its tests | 30 min |
| R2 | Red-first on main: the new test file | 15 min |
| R3 | Green: the whole engine test run once, then the kernel tests once | 45 min each |
| R4 | Mutations M1 to M5, each on its named tests | 15 min each |
| R5 | The admission property campaign | 20 min |
| R6 | Cost (docs/08): read volume and p50/p95 latency of the scale pass's ScanOnly near-quarter and 1/64 queries on the S raster file (kernel/RESULTS.md's baseline section), at main and at the head, same machine, same flags. The tester names the docs/08 dataset row in its brief | 90 min in total |
| R7p, R7 | Shell preparation, then `frontends/shell/e2e/open-fills-fit-view.mjs` once, as a regression | 20 min, then 45 min |

No bound is raised without the advisor's word. The machine rules are those of the brief.

## §7. Ceilings (counted by AUTONOMY §21c's rule)

- **Ceiling:** at most 560 changed lines over at most 4 files. The form is excepted, and so are the custodian's records.
- **Counted as:** insertions plus deletions, comments and tests included, by `git diff --numstat origin/main...HEAD` read at a named commit.
- **Overrun:** class 8. This line is never edited to match.

| File | Estimate |
|---|---|
| `engine/src/stream.rs` | ~70 |
| `engine/tests/covering_value_rows.rs` (new) | ~340 |
| `engine/tests/admission_property_campaign.rs` | ~45 |
| `KNOWN-LIMITATIONS.md` | ~15 |

## §8. Block on sight

- Any change under `protocol/`, `frontends/` or `kernel/src`, or in `Cargo.toml` or `Cargo.lock`.
- Any change on `release/v0.2`.
- The term written other than through the one helper, or differing between the four sites.
- A change to the bound parameters' order or count.
- A new EngineError variant or new refusal text (under B).
- Any change to the manifest filter object or its kind.
- Any change to `engine/src/predicate.rs` or to admission.
- Any open-time read of row values.
- Any change to the seams.
- A changed assertion outside O-1 and O-2.
- KNOWN-LIMITATIONS words other than the advisor's.
- A cost or perf claim without R6's numbers.
- An unsound fixture added to the campaign without O-2's rule.

## §9. Gates, posture, and the drafter's reading

**Gates:**
- Form gates: the architect and the reviewer.
- Build gates: the reviewer and the architect.
- R6: the tester.

**Posture (ADV-2026-11-29-06 item 2):**
- **docs/09: changes nothing.** The piece adds engine-authored SQL only. It adds no grant, network use, parser, extension or caller-authored text. A caller's predicate still composes as `(<predicate>) AND <one engine term>` (Q5).
- **ADR-019 and ADR-020: change nothing.** No ticket, admission, origin or CSP changes. ADR-019's check that a covering is present is not touched.
- **What the page may call: changes nothing.** No command, capability or IPC payload changes.

**The drafter's reading of the architect's checks:**
- Principles: CRS is unchanged, and nothing touches JSON on the hot path.
- Module: engine only.
- ADR-006: no change.
- docs/08: R6.
- Scope: the second kind and the seams are out.
- No new interface, and no new `pub` item.
- One verbatim quotation (§2, C-1).
- No new engine message.

## §10. Rule (00), merge order, and out of scope

- **Rule (00):** left for the custodian.
- **Merge order:** on main, after both form gates and the build gates. Independent of `known-limitations-covering-value-fault-on-release-v0-2`.
- **Out of scope:**
  - `release/v0.2`, and whether v0.2 carries the fix, which is the human's;
  - the second kind;
  - the seams;
  - the sanity check;
  - the status line's words;
  - the manifest.

## §11. KNOWN-LIMITATIONS

There is one new item on main, numbered with the next free number at the build's commit. Its words are the advisor's. lead-data's draft goes to the advisor outside this form.

## Amendments

None.
````

## 2. Open questions, each with the draft's default

1. **Q1, to the advisor: refuse the open (A) or keep the rows (B)?** Default: B, for the reasons in §2.
2. **Q2, to the advisor: are NaN and infinite members first kind, so the rows are kept?** Default: yes. The consequence: a row with a non-null but empty geometry and a NaN or infinite box then stops every area stream by name (engine.wkb, as item 31 says), where today it is mostly skipped. The alternative is to leave non-finite rows out deterministically and declare that as a limit. Whether writers put NaN boxes on empty geometries was not read here.
3. **Q3, to the advisor: keep the `geometry IS NOT NULL` guard?** Default: yes, so that item 31's null-geometry sentence stays true and an area stream does not stop on null-geometry rows. Without the guard, such rows would stop every tile.
4. **Q4, to the custodian (blocking, a guarantee): ADR-017 §8.** Under B a Current view bundle's `covering-bbox-intersects` filter carries rows whose box cannot be judged. Default: no manifest change, and the KNOWN-LIMITATIONS item says so. Whether ADR-017 needs an appended note is the architect's or the human's. S-24's row-scope sentence names the extent, not geometry, and is not changed.
5. **Q5, to the custodian (blocking, a guarantee): ADR-021 decisions 4 and 9, and the campaign's P1(a) and P1(b).** `<bbox>` becomes one parenthesised disjunction, still a single conjunct after the predicate. Default: no altered guarantee. The sentinels are unchanged, and O-2 rewrites the structural check to the new term.
6. **Q6, to the advisor: R6's invalidator bounds, and the fallback.** Proposed bounds: the near-quarter read volume up by more than 5 points, or p95 up by more than 20%. If R6 shows pruning lost, the named fallback is two statements: today's pruned clause, plus a query for unsound rows only. That would need an amendment. Default: stop and return with the numbers.
7. **Q7, to the custodian: the G-ST status-line form at 16d1a1e1 has no line naming this node.** ADV-2026-12-06-18 item 5 asks for one; this is by my Grep for "covering-value" and "damaged covering". Default: the custodian checks and places it. This form states C-1's first clause for itself.
8. **Q8, to the advisor: the second kind.** Default: no check in this piece; it stays a limitation. A convict-only check at the open, on a sample comparing decoded geometry to the box, is named but not proposed by this draft.

## 3. Words for the advisor (drafts, not the human's, not ruled)

**KNOWN-LIMITATIONS, main: a new item, numbered with the next free number.** These words are written for default B with Q2 and Q3 at their defaults.

> NN. **A row whose `covering.bbox` values do not place it where its geometry is can be left out of the map and of a Current view export, and nothing says so.**
> The app finds the rows for a part of the map from each row's `covering.bbox` values before it reads any geometry. Where a row's box values are missing, are not numbers, are infinite, or have a minimum above the maximum on an axis, the app keeps the row in every part of the map it reads. The row is drawn where its geometry is, and an export of the Current view carries it even when its geometry is outside the view. Where the box values are ordinary numbers that put the box somewhere the geometry is not, the app cannot tell. The row is left out of any part of the map that its geometry meets and its box does not, and can be read for a part that its box meets and its geometry does not. When that happens, loading ends as complete, the status line can still say "Showing all features in view", and an export of the Current view leaves the row out. An export of the Whole dataset carries every row. A row whose box values are missing, not numbers, infinite or inverted, and whose geometry is empty, stops the loading of every part of the map by name, as item 31 says of such a row. A row whose geometry is null is still not read for a part of the map when its box values are null as well (item 31).

**A refusal: none under the default B.** If the advisor picks A, this is the engine fact as a draft. The owner's consequence words are not drafted here, because frontends are out of scope.

> covering.bbox has {n} rows whose box values are missing, not numbers, infinite or inverted; the first is row {r} of the file

## 4. Size by §21c (insertions plus deletions, comments and tests counted; estimates)

| File | Lines |
|---|---|
| `engine/src/stream.rs` (helper, doc comment, four sites, `BBOX_COND`) | ~70 |
| `engine/tests/covering_value_rows.rs` (new: the six fixture writers, the runner, CV-1 to CV-9) | ~340 |
| `engine/tests/admission_property_campaign.rs` (O-2) | ~45 |
| `KNOWN-LIMITATIONS.md` (item and comment) | ~15 |
| **Total** | **~470 lines over 4 files** |

The proposed ceiling is 560 lines over 4 files. This is beyond §21c's 150 lines, which the full form already accepts.

## 5. Every file read

All paths are in `D:/wt/read-covform-1216` unless stated.

**Owner's indexes:**
- engine/README.md
- kernel/README.md

**Directives:** the five filed directives named in this session's reminders:
- ADV-2026-12-16-02
- ADV-2026-12-06-18
- ADV-2026-12-06-09
- ADV-2026-12-05-52
- ADV-2026-11-29-06

**Records:**
- state/consults/2026-12-05-covering-value-lead-rows-a-query-with-an-area-may-never-draw-lead-data-read.md
- state/consults/2026-12-16-covering-value-fault-probe-tester-report.md
- state/consults/2026-12-06-platform-run-empty-or-wrong-covering-box.md

**Templates, rules and forms:**
- docs/PREREGISTRATION-TEMPLATE.md
- .claude/agents/architect.md
- governance/AUTONOMY.md (§21a, §21c, §25(e))
- governance/PLAN.yaml (this node)
- governance/CUSTODIAN-QUEUE.md (Grep hit only)
- governance/forms/engine/COVERING-CASE-COLLISION-BINDS-OTHER-COLUMN-FULL-PREREGISTRATION.md
- governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md
- governance/forms/engine/ADMISSION-PREREGISTRATION.md
- governance/forms/frontends/G-ST-STATUS-LINE-WORDS-PREREGISTRATION.md

**Engine source:**
- engine/src/stream.rs
- engine/src/dataset.rs
- engine/src/index.rs
- engine/src/rowgroup.rs
- engine/src/lod.rs
- engine/src/predicate.rs
- engine/src/wkb.rs (Grep)
- engine/src/fixture.rs (Grep)

**Tests:**
- engine/tests/admission_property_campaign.rs
- engine/tests/admission_instruments.rs
- engine/tests/b1_projection_hostile_covering.rs (Grep)
- kernel/tests/manual_walkthrough_fixtures.rs (Grep)

**Kernel:**
- kernel/src/bin/publish-bundle.rs
- kernel/RESULTS.md (the baseline section)
- kernel/src/lib.rs and kernel/src/publish/mod.rs: as their owner's index and my read of 2026-12-05 record them; not opened again here.

**Docs and ADRs:**
- docs/09_Security_and_Privacy.md
- docs/adr/ADR-021-row-filter-on-viewport-query.md
- docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md
- docs/adr/ADR-019 and ADR-023 (Grep only)
- docs/08_Testing.md was located by Glob only and not read; R6's dataset row is left to the tester's brief.

**Shell:**
- frontends/shell/src-tauri/src/publish.rs
- frontends/shell/src/residency/candidateArmSession.ts
- frontends/shell/src/residency/residencyStatus.ts (Grep)
- frontends/shell/src/canvas/tileResidentSet.ts
- frontends/shell/src/canvas/tileGridConstants.ts (Grep)
- frontends/shell/src/canvas/limits.ts (Grep)

**Limitations:**
- KNOWN-LIMITATIONS.md (items 9 and 31, and Grep for "covering")

**Outside the checkout:**
- D:/wt/covprobe/engine/tests/covering_value_probe.rs

REPORT PATH: state/drafts/2026-12-16-covering-value-fault-rows-left-out-of-a-query-with-an-area-full-form-lead-data-draft.md
sha256: not computed. I have no tool that hashes, so the custodian computes it from these bytes at filing.
No call was refused.
