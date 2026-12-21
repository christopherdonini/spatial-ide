COVERING PACKET DRAFTED AT d274603b: changed since Section D 9 places; pieces 3; commands or capabilities changed 1; version G or B by reading neither; tests stay 12 change 14 go 0; covering form replaced; ADR-034 Note drafted yes; open points 14

Reviewed: reader worktree D:/wt/read-main-d274603b, detached at d274603b6d5875df81dde83413f98f32f042f15e (main after PR 464). This is a draft for the advisor, not a form, and none of it is the human's words. Anything not marked verbatim is paraphrase.

## 1. What changed since Section D, by symbol

**The commit Section D was read at: not found.**
- Section D's "Files read" names only the worktree, D:/wt/read-covtermd-1217, and no commit.
- The ledger lines I searched name none either (state/CUT-STATE.md for "Section D" and "covtermd"; governance/PLAN.yaml, the summaries of the five nodes).
- It can be bounded. Section D read ADV-2026-12-17-04 and was ruled on by ADV-2026-12-17-09. Every merge below cites rulings later than -09 or was opened by -09, so each landed after Section D's read. I have no git log, so this ordering rests on the ruling numbers alone.

**The nine places:**

1. **Item 90, PR 463.** `AREA_SETTING_SET`, `FloatFilter.area`, `Dataset::float_filter` and `prepare_float_filter` in engine/src/stream.rs.
   - Every statement with an area now runs with `statistics_propagation` off.
   - Effect on Section D: the plan-time fold that Section D part 1(b) named as a way for NaN, infinite or null rows to reach the FILTER no longer happens for any tile.
   - The guards and order conjuncts are still needed:
     - a NaN largest value passes `xmax >= ?`;
     - [-inf,-inf,+inf,+inf] passes all four comparisons;
     - a finite box with min above max passes them.
   - Section D's "the integer and decimal `-` may fold" becomes moot for tiles under the setting.
   - The file statement carries no area, so item 90 changes nothing in it.
   - Row-group skipping at scan time stays.
2. **The NaN containment, PR 460.** `FLOAT_FILTER_SET`/`FLOAT_FILTER_RESET` and `check_nan` in engine/src/stream.rs; `Dataset::nan_facts` in engine/src/dataset.rs.
   - Under a filter that names a float column holding NaN, or one not yet checked (`prepare_float_filter` cases a–d), `filter_pushdown` is off as well.
   - Effect on Section D:
     - version B's ExpressionFilter on bbox is not pushed;
     - a tile's four comparisons are not pushed, so nothing is skipped;
     - the first such filter after an open reads the whole column (`check_nan`) before its first rows, and that read falls on the file statement as on any other.
   - Every statement goes through `stream_inner`, so the file statement inherits this as it stands.
3. **KNOWN-LIMITATIONS item 90** (PR 433, then rewritten by PR 463).
   - Effect: the NaN-largest residual is now named as the tile half's. The tile half's words start from the item as it now reads, not from Section D's.
4. **KNOWN-LIMITATIONS items 104 and 105** (PRs 454, 456 and 460). Item 105 states the whole-file read under such a filter. Effect: the file statement's cost under a filter cannot be lower than that item says.
5. **ADR-021 Notes 2026-12-19 and 2026-12-20.**
   - Effect: the tile statement is bound by the 2026-12-20 Note, item 1 (area means the setting).
   - Decision 4's composition, predicate leftmost and plan conditions AND-appended, is unchanged and binds both statements.
   - Nothing for the file statement.
6. **kernel/RESULTS.md, item 90 R6.** A timed run of one area's stream and export under the setting. Effect: a baseline the tile half's R0 can cite. No docs/08 claim.
7. **E-1's fix, PR 435.** `handleViewportChange` in frontends/shell/src/residency/candidateArmSession.ts.
   - Effect on the design: nothing.
   - It is a shared path with the shell half, so main has to be merged in and narrowly read before the shell half's merge request.
8. **C-3's fix, PR 436.** frontends/shell/src/canvas/tileIngest.ts, plus one read-only accessor on `TileResidentSet`.
   - The budget check, the eviction plan and the trim now count a batch net of the rows already held.
   - Effect: in the shell half's favour. A tile that re-delivers a row the file statement holds costs nothing against `MAX_RESIDENT_VERTICES`.
9. **The wide-decimal set-aside, PRs 457 and 459.** engine/src/dataset.rs.
   - Effect on Section D's design: nothing, by my reading.
   - A covering member of decimal precision above 38 was not read (open point 12).

Also merged, effect nothing: PR 444 (`skp.projection_*` messages in kernel/src/skp.rs), PR 461 (one engine message), PR 462 (comment cites), PRs 443, 446 and 450 (strings, docs), PR 451 (README), PR 464 (records).

## 2. ADV-2026-12-17-09 item 5, the five points

### (a) The filter

**What the file statement reads with a user's filter.** The WHERE is `(predicate) AND <plan conditions>` (ADR-021 decision 4).

**Under `prepare_float_filter` case (b),** a filter on a float column holding NaN, or one not yet checked:
- nothing is pushed;
- G and B both read bbox, geometry and the predicate's columns for every row.

**Under cases (a), (c) and (d),** no float column, or one known to hold no NaN; the plan is kept because there is no area (Note 2026-12-20, item 2):
- G: the predicate's column conjuncts and G's geometry conjuncts are pushed per column, so the whole geometry column is read. The OR box test stays in the FILTER.
- B: there is more than one filter, so the box test is not pushed as one ExpressionFilter (Section B (c)). Bbox and geometry are read for the rows the pushed predicate keeps.

**Ids-only first pass.**
- Pass 1 selects the identity column under the predicate and the box test. It reads bbox, the predicate's columns and the id.
- Pass 2 fetches geometry by id, through an `IN` list or a range. That is a second scan.
- Pass 2 reads geometry pages for every row group that holds a matched id. It skips groups only where the id statistics separate them.
- It needs a declared ceiling on the id list (ADR-010 rule 6) and two leases.

**What reading settles:**
- which conjuncts are pushed in each case;
- that neither version skips a row group;
- that case (b) pushes nothing.

**What needs a measurement:**
- bytes read and drain time for G, B and the two-pass form, each with and without a filter;
- whether pass 2 reads less than B on files where first-kind rows are scattered. By reading it does not; by reading it can when they cluster.

### (b) The version

**Dataset:**
- the S file of Section D's R0;
- docs/08 "Benchmark matrix", the Polygons row, 100k features / 10M vertices;
- the Points row, 10M, because the build reads points (KNOWN-LIMITATIONS item 31);
- B again on a file with one first-kind row in each row group (the pending-skips caveat).

**Terms.** p50 and p95 over a stated run count, cache state stated, on the fixed reference hardware profile (docs/08 "Performance budgets", line under the list) of:
- the file statement's drain time, from query start to terminal (not R6's);
- bytes read, with EXPLAIN ANALYZE;
- tile first-pixels with and without the file statement running beside them. docs/08 budget "First pixels < 100 ms after query start" applies to tiles; the file statement holds a Stream-class lease (`MAX_STREAM_CONNECTIONS`).

**Where the bound is declared.** In the carrier's full form, its cost section, as a stop condition. Not in docs/08, which only the human changes. No docs/08 claim is made, as the ADR-021 Note 2026-12-20, item 3, did for item 90. No figure is given here.

### (c) The carrier

**The file statement: no existing member can carry it.**
- `ViewportQueryRequest` (protocol/skp/src/v0/commands.rs) has `skp`, `dataset`, `bbox`, `bbox_crs`, `limit`, `filter` and `columns`. None of them selects "the rows the covering cannot place".
- The least change is one new optional member, a selector. Every struct is `deny_unknown_fields`, so this is a new literal: `skp/0.18` becomes the next one (`SKP_VERSION`, protocol/skp/src/v0/mod.rs).
- Under ADR-021 decision 2, every fixture on both sides changes in the same commit, including the shell's `SKP_VERSION` (frontends/shell/src/skp/client.ts and its fixtures). So the carrier reaches frontends/ for the literal.
- `kernel/src/skp.rs` `build_viewport_query` builds it. engine/src/stream.rs gains the statement and a counted mode of `produce` for that statement only.

**The count: no existing member of any request or response can carry it.**
- It is known only at the stream's end. `ViewportQueryResponse` returns at mint, before streaming.
- `BatchSource::next_into` (protocol/data-plane/src/transport.rs) returns None at a clean end. `Terminal::Completed` carries no detail, and adapter_ws writes `(TERM_COMPLETED, String::new())`.
- `BatchMeta` has `rows` only.
- So the count needs one of these:
  - (i) a data-plane change: `Terminal` gains a completed-with-count form (a new TERM code in wire.rs, or a detail on TERM_COMPLETED). `BatchSource` gains a completion detail, and `EngineSource::next_into` (kernel/src/lib.rs) supplies it. This is my lean.
  - (ii) a typed non-completed terminal: a new `EngineError` variant, `error_of`, `terminal_detail_of`. This puts the stream in `failedCoveringTerminals`, which shows the failure reading and advises a retry that meets the same rows. That is the LEAD on the rider's node.
  - (iii) Arrow IPC custom metadata on a final batch. This needs an empty batch when no row is readable, and the shell's decoder changes.
  - (iv) a new control-plane command. This changes the command list.
- The count is never a `describe` member. That would need a read at open, against ADR-034 Decision 4's (b) bullet and the covering form's §8 item 11.

**Commands and `capabilities/`, in so many words:**
- No app command is added or removed.
- The existing Tauri command `viewport_query` (frontends/shell/src-tauri/src/commands.rs, `request: ViewportQueryRequest`) takes a changed request shape. That is named apart here for the advisor and the human.
- No file under frontends/shell/src-tauri/capabilities/ changes (default.json lists core:default, opener:default and dialog:default only).
- Option (iv) alone would add a command.

### (d) Where the count shows

**Places:**
- frontends/shell/src/residency/residencyStatus.ts:
  - `SettledStateInputs` and `settledState` gain an input for an unread count above zero, or for the held key being partial;
  - the `ResidencyStatus` `candidate-within-budget` / `candidate-over-budget` shapes carry it;
  - `residencyStatusText` is the one renderer.
- frontends/shell/src/residency/candidateArmSession.ts: `emitResidencyStatus`, `isFillComplete`, and the new sink's `onTerminal`.
- frontends/shell/src/streaming/transport.ts: `TerminalKind` and `TERMINAL_KINDS`, if option (i) adds a kind.
- App.tsx: `.residency-status` stays a one-line lookup.

**ADR-034 Decision 4, (b) bullet (paraphrase): no count or extent may imply every row is drawn.**
- So while the count is above zero, `settledState` must not return "settled-complete".
- The within-budget complete reading in `residencyStatusText` is then unreachable.

No words are drafted here.

### (e) Readable geometry with a first-kind box

**Held under a new reserved key.**
- One constant in frontends/shell/src/canvas/tileGridConstants.ts, beside `INITIAL_TILE_KEY`.
- It is added to `RESERVED_TILE_KEYS` in frontends/shell/src/canvas/WorkingCanvas.tsx and in frontends/shell/src/canvas/tileIngest.ts, and to the session's protected set (`FIRST_LOOK_PROTECTED_KEYS` pattern, passed as `extraProtectedKeys`) whenever its held extent meets the view.
- It is not a grid key, so planning never re-requests it. It is kept across views until `reissueUnrestricted` starts a new generation.

**Budget terms, by symbol:**
- `MAX_RESIDENT_VERTICES` and `RESIDENT_ATTRIBUTE_MAX_BYTES` / `withinAttributeCeiling`, in frontends/shell/src/canvas/limits.ts;
- `checkPickCeiling` / `DECKGL_PICK_INDEX_CEILING` per batch;
- `planTileEviction`'s `reservedTileKeys` (last resort) and `viewportTileKeys` (never evicted);
- `TileResidentSet.addBatch` (`knownIds`, `idOwner`, `duplicatesDropped`) and `evictTile`'s suppressor cascade;
- `markTilePartial`;
- C-3's net count.

**The statement takes a declared `limit`** (an existing member, ADR-010 rule 6). Rows at the limit mark the key partial, as `UNTILED_FIRST_LOOK_ROW_LIMIT` does for `INITIAL_TILE_KEY`.

**These rows never feed `establishFrameFromExtent`, `latestUnionedExtent` or `firstLookRunningExtent`.** A first-kind row's geometry can lie anywhere. Whether they feed the zoom-to-layer `fitAnchor` is open point 11.

## 3. The pieces, in item 4's order

### P-A. The carrier with the file statement and its count

**Node:** `covering-rider-a-row-counted-as-unread-and-shown`.

**Form:** full. Classes (AUTONOMY §21a): the wire (SKP literal and field; the data-plane terminal under (i)); a stated guarantee (ADR-018 cancellation for a new statement; the property under test in KNOWN-LIMITATIONS item 31 and `produce`); an ADR (the ADR-034 Note, if it lands here); and size (§21c).

**Changes:**
- protocol/skp (commands.rs, mod.rs, SKP-V0.md §1 `viewport_query`);
- kernel/src/skp.rs (`build_viewport_query`) and kernel/src/lib.rs (`EngineSource::next_into`);
- engine/src/stream.rs: the statement's `build_sql` arm; `produce`'s counted mode, with `push_wkb` refusals counted for this statement only; a count in `StreamStats` or beside it;
- protocol/data-plane transport.rs, adapter_ws.rs, and wire.rs if a code is added;
- the shell's `SKP_VERSION` and fixtures.

**May claim:**
- the statement selects exactly the rows whose box is of the first kind, under the filter;
- readable rows are streamed;
- each refusal is counted, the stream goes on, and the count arrives at the end;
- the stream is cancellable.

**May not claim:**
- anything drawn or shown;
- any docs/08 figure;
- any change to tiles or exports;
- treatment (b) anywhere but this statement.

**Size:** roughly 300–450 code and doc lines, 400–600 test lines.

**Runs (named, not scheduled):**
- R0 G/B: the S file and docs/08 Polygons, read volume and drain time, with EXPLAIN;
- R0 B on one first-kind row per row group;
- the two-pass comparison if the advisor wants it;
- engine tests per refusal kind;
- kernel SKP tests through `viewport_query` with the member;
- an adapter_ws terminal test;
- a cancel run, p50/p95 (ADR-018);
- a mutation run.

**Posture:**
- docs/09: no new socket, origin or token. The member is a closed value under `deny_unknown_fields`, and a filter still passes ADR-021's admission, so docs/09 changes nothing.
- ADR-019/020: the statement is minted and redeemed as any `viewport_query` ticket, over the same origin-admitted consumer. Under (i) `protocol/data-plane` changes, which ADR-019 decision 4 and ADR-021 decision 10 did not, so it is named.
- The page's calls, commands and `capabilities/`: no new command. `viewport_query`'s request shape changes. `capabilities/` changes nothing.
- Integration binaries: yes. slice-host (kernel/src/main.rs uses `spatial_data_plane::serve`) and the shell binary link the changed crates. publish-bundle does not, because the counted mode is per statement.

**Worse than main?** No. No caller in the app sends the member until P-B. But see open point 1.

### P-B. The shell's half

**Node:** `covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown`.

**Form:** full. Classes: a stated guarantee (BS6's settled-complete gate; ADR-028 Amendment 3's never-evict-in-view rule; the ADR-010 rule 6 ceilings), plus new strings, plus size.

**Changes:**
- frontends/shell/src/residency/candidateArmSession.ts: issue once per generation beside `issueUntiledQuery`, a sink, and the terminal's count;
- residencyStatus.ts;
- canvas/tileGridConstants.ts, WorkingCanvas.tsx and tileIngest.ts: the reserved key;
- skp/client.ts: the member;
- streaming/transport.ts, under (i).

**May claim:**
- the rows are held across views within the declared ceilings;
- while the count is above zero, or the key is partial, the complete reading is not shown.

**May not claim:**
- that the rows are complete beyond the limit;
- any figure;
- anything of exports.

**Size:** roughly 250–400 code lines, 400–600 test lines.

**Runs:**
- vitest for the session (once per generation, reissue, held across pans, eviction last resort, cascade, settled state with count above zero);
- wiring tests;
- an e2e on a fixture with first-kind rows (the suites' own launch);
- a render-budget run on a file whose every box is of the first kind.

**Posture:**
- docs/09: changes nothing.
- ADR-019/020: one more ticket per generation, through the same consumer; changes nothing.
- Page: one more `viewport_query` call per generation; no command; `capabilities/` changes nothing.
- Integration binaries: the shell binary only.

**Worse than main? Three places:**
- (1) Every file, sound ones included, pays the statement once per generation: a geometry-column read under G, a bbox scan under B. Main pays nothing. This rests on R0 (open point 9).
- (2) Until P-C lands, tiles under main's clause still deliver some first-kind rows. `evictTile`'s cascade can evict the reserved key when a tile that owns a shared id is evicted, and the key is never re-planned. This must be marked partial or prevented (open point 7).
- (3) Pool contention can delay tile first-pixels (run named in (b)).

### P-C. The tile's statement

**Node:** `covering-value-fault-rows-left-out-of-a-query-with-an-area`. It keeps its record, P0 and P0-D.

**Form:** full, replaced (section 4). Classes: a stated guarantee (the rows per area, CV-11), plus size.

**Changes:**
- engine/src/stream.rs, `Dataset::build_sql`'s area arms: the guards and the order conjuncts, ANDed;
- engine/tests/covering_value_rows.rs;
- KNOWN-LIMITATIONS item 90.

**May claim:**
- a tile reads only sound boxes that meet the area;
- comparisons stay pushed, with their skipping, except under item 105's case (b);
- a tile meeting a sound-box row it cannot read stops by name.

**May not claim:**
- the publish entry's rows, unless open point 5 is ruled;
- any figure.

**Size:** roughly 40–80 code lines, 500–650 test lines, 20–30 KNOWN-LIMITATIONS lines.

**Runs:**
- R0 tile, near-quarter and 1/64, with EXPLAIN;
- P0-1 and P0-3 binding D's tile;
- the CV rows;
- the mutations;
- item 90's E1–E9 must still pass.

**Posture:**
- docs/09: changes nothing.
- ADR-019/020: changes nothing.
- Page, commands, `capabilities/`: none.
- Integration binaries: yes, if the guards reach `StreamPlan::for_publish` through the shared `build_sql`. That means publish-bundle --bbox and the shell's Current view export (open point 5).

**Worse than main?** No, once P-A and P-B are in. Landed alone it would drop rows that main's clause sometimes delivers, which is why it merges last.

## 4. The present form's tests (Section D part 7)

**Stay (12):**
- P0-2;
- P0-D;
- the untracked test and the sixteen files;
- ADV-2026-12-16-51 item 5's four proposed files;
- R0's method;
- CV-5 `a_covering_row_whose_box_is_not_of_the_first_kind_is_streamed_exactly_when_its_box_meets_the_area`;
- CV-6 `a_finite_ordered_box_that_misses_its_geometry_is_still_read_by_its_box`;
- CV-7 `a_null_geometry_row_with_a_null_covering_is_not_read_by_a_query_with_an_area`;
- CV-8 `a_query_with_no_area_is_unchanged`;
- CV-9b `the_publish_entry_leaves_out_a_first_kind_box_row_as_today` (subject to open point 5);
- CV-10 `an_empty_geometry_whose_box_is_of_the_first_kind_is_not_read_by_a_query_with_an_area`;
- CV-11 `no_query_with_an_area_that_ends_cleanly_on_main_stops_after_the_change`.

**Change (14):**
- P0-1 and P0-3: the next run binds D's tile and both versions;
- CV-1 `a_null_covering_struct_or_member_row_is_kept_in_every_query_with_an_area_the_map_makes`;
- CV-2 `an_inverted_covering_row_is_kept_in_every_query_with_an_area_the_map_makes`;
- CV-3 `a_nan_member_row_is_kept_whatever_its_row_group_holds`;
- CV-4 `an_infinite_member_row_is_kept_in_every_query_with_an_area_the_map_makes`;
- CV-9a `the_projected_entry_keeps_the_same_rows_as_the_viewport_entry`;
- CV-12 `a_first_kind_box_row_whose_geometry_is_unreadable_and_not_null_stops_every_query_with_an_area_the_map_makes_by_name`. Under the counted form the tile never meets that row and the file statement counts it, so this test's counted half moves to P-A.
- M3, M4, M5 and M9, M10, M11: what they act on. M4's present target, the f64::MAX bounds, has no counterpart under D, so the new form names the new target.

**Go (0) in part 7.** Outside part 7, my reading, not Section D's: CV-13 `under_the_fallback_a_point_file_keeps_todays_clause_in_the_map` has no fallback to test under D. M1, M2, M6–M8, M12–M14 and O-1/O-2 are not listed in part 7, and the new form judges them.

**The covering form is replaced, not amended:**
- ADV-2026-12-17-09 does not take T2 as a tile's term. §1, §2.1–§2.4, §4 and §7's ceilings rest on T2.
- Its §11 dependencies change (P-A, P-B, item 90).
- At least 14 rows change.
- An amendment stack that supersedes most of the binding text is not the smallest text a gate can verify (the record cap, 2026-09-18).

The old form stays unchanged as the record. The new form cites its P0 and P0-D by reference, path and section at a commit on main. Item 7 lets the packet say which; the advisor rules it.

## 5. The export node, `covering-value-export-rows-judged-by-decoded-geometry-bounds-read`

- It is proposed, with no summary, and depends on nothing.
- It is independent of P-A to P-C.
- P-A's counted `produce` mode, which decodes the geometry of first-kind rows, is the machinery an export judged by decoded bounds would reuse. The read can cite it once P-A is designed.
- If P-C's guards reach `StreamPlan::for_publish` (open point 5), a Current view export loses the NaN-largest and infinite-box rows it carries today. That makes the read more pressing, but it does not order it.
- KNOWN-LIMITATIONS items 8 and 90 stay the export's text until that read lands.

## 6. The three rules (state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md, lines 20, 21, 22; paraphrased)

- **Line 20, records and count beside the button.**
  - P-B adds no button and no operation the user starts. The statement is issued by the session at a generation's start.
  - Its count is known only after it ends, so it cannot stand beside Apply before the press.
  - What no existing operation uses is unchanged.
  - The Export summary is the export's, not the map's (open point 13).
- **Line 21, scrolling changes no closed control.** The count shows in the status line, which is not a control. P-B adds no control, and a wheel zoom changes only the status line's reading.
- **Line 22, opening a tool never moves the map.** P-B opens no tool. Its rows never feed `establishFrameFromExtent`, `latestUnionedExtent` or `firstLookRunningExtent`, so a held row cannot move the frame (and see open point 11 on `fitAnchor`).

## 7. ADR-034 Note, the architect's draft, not appended

Form taken from ADR-021's Notes.

> ## Note <date> — open item O1 for the rows the covering cannot place: treatment (b), for one statement
>
> *Architect's draft; appended only on the authority the advisor names (open point 10). The text above is unchanged, the Status line, the Acceptance and the human's words block included. Implementation: PLAN nodes `covering-rider-a-row-counted-as-unread-and-shown` and `covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown`.*
>
> 1. **Scope.** The engine's file statement of ADV-2026-12-17-09 (one statement per generation that selects the rows whose covering box is of the first kind) takes treatment (b) of Decision 4 for a row whose geometry a decoder refuses: the row is counted as unread and the stream goes on. Every other statement (a tile's, the first look, the projected entry, every export) keeps treatment (a), as the Acceptance's item 5 keeps it.
> 2. **Where the count lives.** It is a fact of that statement's run, carried at its end on the mechanism the carrier's form fixes. It is not a `describe` member and adds no read at open (Decision 4, (b)'s bullet).
> 3. **What it may not imply.** While the count is above zero, no row count or extent the shell shows implies that every row is drawn (Decision 4, (b)'s bullet).
> 4. **Decision 5 unchanged.** A counted row emits no wire row.
> 5. **Still open.** O1 for every other statement; the words that show the count, which are not the ADR's.

## 8. What reading cannot settle, and what settles it

- **G versus B versus the two-pass form,** bytes read and drain time: R0 on the S file and docs/08 Polygons (and Points), with EXPLAIN ANALYZE, with and without a filter.
- **B's pending skips:** R0 B on one first-kind row per row group.
- **The tile's read volume with the guards:** R0 tile, near-quarter and 1/64.
- **Tile first-pixels with the statement beside them (pool contention):** a p50/p95 run of tile first-pixels, with and without it.
- **Whether `m - m = 0` folds for decimal or integer covering members under the setting:** EXPLAIN on such files, P0-D style.
- **The statement's cancel latency:** an ADR-018 cancel run, p50/p95.
- **Which decoder refusals there are to count:** a read of engine/src/wkb.rs and the builders (not read), then an engine test per kind.
- **The reserved key under the cascade:** a vitest on `TileResidentSet` with that key as owner.
- **Render budget for a file whose every box is first-kind:** a shell test or e2e reading resident vertices and the status.
- **That D excludes a NaN-largest row from a tile:** an engine test, the counterpart of E3.

## 9. Open points for the advisor

1. **Caller rule.** P-A's new member and count have no product caller until P-B lands. Landing P-A first needs the human's pre-commitment under round 8, naming P-B and its gate. Otherwise P-A and P-B land as one pull request. A test-only caller does not count.
2. **The count's carrier.** I lean to (i), a data-plane change. No ADR decides how a completed stream reports a fact. The ADR skeleton for it:
   - *Context:* clean end carries nothing (`BatchSource`, `Terminal::Completed`).
   - *Decision:* a completed terminal may carry one typed count, by a new code or a detail, with versioning under `spatial-dp.v0` stated.
   - *Consequences:* the shell's `TerminalKind`; slice-host; ADR-021 decision 10's precedent named.
3. **The SKP bump reaches frontends/** (`SKP_VERSION` and fixtures) inside P-A. Lane and slot overlap.
4. **B moves the geometry guards in front of `push_wkb`** (covering form §8 item 7). This is taken only if R0 favours B. Under item 105's case (b), neither version is pushed.
5. **Does P-C's guard reach `StreamPlan::for_publish`** through the shared `build_sql`? If yes, what a Current view export carries changes again, which goes to the human by the ADV-2026-12-20-11 precedent. If no, P-C keeps the publish entry's clause and CV-9b stands as written.
6. **The statement's declared `limit`,** and the partial marking past it.
7. **Eviction of the reserved key** by `evictTile`'s cascade between P-B and P-C: prevent it, or mark the key partial.
8. **Which refusals count:** the `EngineError` variants, not read.
9. **The cost on sound files** in every generation. Whether a skip is allowed when the open's facts prove there is no first-kind row. Footer `null_count` can prove there is no NULL, but cannot prove there is no NaN.
10. **The ADR-034 Note answers the human's own open item** (Acceptance item 5, the human's words). I read it as needing the human's typed approval (red line: ADR amendments), not the delegation.
11. **Whether held rows feed the zoom-to-layer `fitAnchor`.**
12. **Covering members of decimal precision above 38:** not read. A consult on that subject is staged in the main checkout, which I did not read.
13. **The Export section** and line 20's rule: the count is the map's (filtered); the export is unfiltered (KNOWN-LIMITATIONS item 8). This is for the export node.
14. **The new status shape's words:** the advisor's, seen by the human at a sitting (ADV-2026-12-17-09 item 3).

## Files read (all in D:/wt/read-main-d274603b)

**Directives:**
- state/directives: ADV-2026-12-17-09, whole; ADV-2026-12-17-04, whole.
- The three-rules message, lines 18–23.

**Consults and merge checks:**
- state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md: Parts 1–5; Sections 0, A, B, C, D whole; its "Files read" and "Searches".
- state/consults/2026-12-19-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-architect-reading.md: the route, the posture and the notes.
- state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md: sections 1, 3, 4, the start of 5, and 6–11.
- state/consults/merge-checks: PR-463, whole; PR-435, PR-436 and PR-454, their head; PR-449, its head; PR-457, its head through check 4. Line 4 or 6 of PRs 433–462, by Grep.

**Forms:**
- governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md: the header, §1–§11, Open points, the Amendments. Not §0's D-facts.
- governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md: with Amendments 1–9.

**Governance and ledger:**
- governance/PLAN.yaml: the five nodes.
- governance/AUTONOMY.md: §21a, and the start of §21b.
- state/CUT-STATE.md: by Grep only.

**Docs and ADRs:**
- docs/08_Testing.md: "Performance budgets" and "Benchmark matrix".
- docs/adr/ADR-021: its heading list; Decision 1–10; the Notes by Grep.
- docs/adr/ADR-019: Status through Decision 5.
- docs/adr/ADR-020: the Status line and headings.
- docs/adr/ADR-034: Context through Acceptance (earlier); Decisions 3–8 and Acceptance with the human's block (now).

**KNOWN-LIMITATIONS.md:** items 7, 8 and 9, whole; items 90 and 105 with their comments; the item list by Grep.

**Engine:** engine/src/stream.rs: `ViewportQuery`, `StreamPlan`, the stream entries, `stream_inner`, `float_filter`, `build_sql`, the setting constants, `FloatFilter`, `prepare_float_filter`, `check_nan`, `produce`, `binary_value`.

**Kernel:**
- kernel/src/skp.rs: `viewport_query`, `build_viewport_query`, `terminal_detail_of`, the start of `error_of`.
- kernel/src/lib.rs: `EngineSource::next_into`, `Drop`.
- kernel/src/main.rs and kernel/Cargo.toml: by Grep.

**Protocol:**
- protocol/skp/src/v0/commands.rs: `ViewportQueryRequest`/`Response`.
- protocol/skp/src/v0/mod.rs: `SKP_VERSION`.
- protocol/data-plane/src/transport.rs: `Terminal`, `Progress`, `BatchSource`, `BatchMeta`.
- protocol/data-plane/src/wire.rs: tags and TERM codes.

**Shell, Rust side:**
- frontends/shell/src-tauri/src/commands.rs: the command list and `viewport_query`.
- capabilities/default.json.

**Shell, TypeScript side:**
- frontends/shell/src/skp/client.ts: `viewportQuery`.
- frontends/shell/src/streaming/transport.ts: `TerminalKind`.
- frontends/shell/src/residency/candidateArmSession.ts: `issueUntiledQuery` and its sink; symbols by Grep.
- frontends/shell/src/residency/residencyStatus.ts: `ResidencyStatus` through `ResidencyStatusEvent`'s start; `SettledStateInputs` through `residencyStatusText`.
- frontends/shell/src/canvas/limits.ts: `MAX_RESIDENT_VERTICES` through `ResidentVertexCeilingExceeded`.
- frontends/shell/src/canvas/tileResidentSet.ts: the class head and accessors; `planTileEviction`'s parameters and start.
- WorkingCanvas.tsx, tileIngest.ts, tileGridConstants.ts: by Grep.

REPORT PATH: state/drafts/2026-12-21-covering-value-fault-the-design-packet-architect-draft.md

No call was refused.
