C-3 ROW DRAFTED AT ae2b45e0: fixture entry made; rows 10; vertices per row 190000; total 1900000 (half 1000000, whole 2000000); row clauses 21 (true 18, not written 3); head and before told apart yes; open points 8

Branch and commits: `main` @ ae2b45e046e37244c1032b2fe7f4045649a1c8f6 (head, checkout `D:/wt/read-main-1217e`); `main` @ 84b311381c90fb2a0b3e4e75fbf9f6891903545e (before the fix, checkout `D:/wt/read-main-1217c`); C-3's merge is 662b86bb1570976ac23b89f3c2812729d37d874e (PR 436), taken from the brief. I could not check it in git.

# Draft: C-3's walkthrough row and its fixture (ADV-2026-12-17-47 item 2)

All of this is by reading. Nothing was built or run. The reviewer makes the file once (ADV-2026-12-17-47 item 3).

## 1. The fixture's entry

It is appended to `kernel/tests/manual_walkthrough_fixtures.rs` and writes `ten-large-rings.parquet` into `dir()`, the existing `../target/fixtures/manual-walkthrough`.

````rust

/// C-3's walkthrough row, Part AL (C-3's form §9, as its Amendment 1 item 13 amends it): ten
/// polygons in two rows of five, each one ring of 190,000 positions, the closing repeat included,
/// so 1,900,000 vertices in all -- over half the shell's render budget (`MAX_RESIDENT_VERTICES`,
/// 2,000,000, `frontends/shell/src/canvas/limits.ts`) and under the whole by 100,000. `decodeBatch`
/// counts every position of a ring, the closing one too, so the shell counts the same total.
/// Ten rows are under the first look's `UNTILED_FIRST_LOOK_ROW_LIMIT` (10,000), so the first look
/// holds every row and is not marked partial, and every view tile then carries rows already held.
/// One row (190,000) is more than the 100,000 left: the budget check before C-3's fix counted a
/// batch's held rows again and put each such tile over the budget; the check at C-3's fix counts
/// only rows not held. The rows are built here and written through the generator's existing
/// `GeometryMode::RowsWithBounds` path, as the point-pile entry's are, so the total takes no
/// seed. One row's batch estimate (`engine/src/stream.rs`'s `estimate_bytes`) is 3,800,012 bytes
/// before its attributes, under `MAX_BATCH_BYTES` (4,194,304), so no row is refused as too large.
#[test]
#[ignore = "generates a real file for the manual walkthrough; not part of the default suite"]
fn generate_the_ten_large_rings_fixture() {
    use spatial_engine::fixture::{GeometryMode, E_LO, N_LO};
    use spatial_engine::wkb::encode_polygon;
    const ROWS: usize = 10;
    const RING_POSITIONS: usize = 190_000;
    const RADIUS: f64 = 16.0;
    const MAX_RESIDENT_VERTICES: u64 = 2_000_000;
    let step = std::f64::consts::TAU / (RING_POSITIONS - 1) as f64;
    let rings: Vec<Vec<[f64; 2]>> = (0..ROWS)
        .map(|i| {
            let cx = E_LO + 20.0 + 40.0 * (i % 5) as f64;
            let cy = N_LO + 20.0 + 40.0 * (i / 5) as f64;
            let mut ring: Vec<[f64; 2]> = (0..RING_POSITIONS - 1)
                .map(|k| {
                    let a = step * k as f64;
                    [cx + RADIUS * a.cos(), cy + RADIUS * a.sin()]
                })
                .collect();
            ring.push(ring[0]);
            ring
        })
        .collect();
    let vertices: u64 = rings.iter().map(|r| r.len() as u64).sum();
    let largest: u64 = rings.iter().map(|r| r.len() as u64).max().unwrap_or(0);
    assert!(
        vertices > MAX_RESIDENT_VERTICES / 2 && vertices < MAX_RESIDENT_VERTICES,
        "C-3's row needs over half the shell's 2_000_000 MAX_RESIDENT_VERTICES and under the \
         whole (got {vertices} vertices)"
    );
    assert!(
        largest > MAX_RESIDENT_VERTICES - vertices,
        "one row must exceed the room left under the budget, or the row cannot tell C-3's fix \
         from the check before it (largest row {largest}, room {})",
        MAX_RESIDENT_VERTICES - vertices
    );
    let rows = rings
        .iter()
        .map(|ring| {
            let (mut xmin, mut ymin) = (f64::INFINITY, f64::INFINITY);
            let (mut xmax, mut ymax) = (f64::NEG_INFINITY, f64::NEG_INFINITY);
            for p in ring {
                xmin = xmin.min(p[0]);
                ymin = ymin.min(p[1]);
                xmax = xmax.max(p[0]);
                ymax = ymax.max(p[1]);
            }
            (encode_polygon(std::slice::from_ref(ring)), [xmin, ymin, xmax, ymax])
        })
        .collect();
    let path = dir().join("ten-large-rings.parquet");
    let facts = write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(rows),
            with_covering_bbox: true,
            ..Default::default()
        },
    )
    .expect("write the ten large rings fixture");
    println!(
        "wrote {} ({} features, {vertices} vertices, {} bytes)",
        path.display(),
        facts.features,
        facts.bytes
    );
}
````

### Working

- **Where the total comes from.** The entry builds every ring, so the total is the sum of the ring lengths. `write_geoparquet` writes a `RowsWithBounds` row as given (the `match &spec.geometry` in its write loop), and `FixtureFacts.vertices` is filled only on the `Polygon` path. The assert therefore sums the entry's own rings, as the brief asks ("an assert of the total's bounds").
  - 10 rows × 190,000 = 1,900,000.
- **The shell counts the same.**
  - `encode_polygon` (`engine/src/wkb.rs`) writes every point.
  - `read_ring` keeps every point, including the closing one.
  - `decodeBatch` adds `points.length` per ring.
  - So each row counts 190,000 in the shell, and the file counts 1,900,000. The happy-path entry's own comment states the same agreement.
- **Room on each side.**
  - Over half: 1,900,000 − 1,000,000 = 900,000.
  - Under the whole: 2,000,000 − 1,900,000 = 100,000.
  - Before the fix, one tile batch with one row counted 1,900,000 + 190,000 = 2,090,000. That is over the whole by 90,000.
- **Per-row ceiling.**
  - WKB length is 13 + 190,000 × 16 = 3,040,013 bytes; `wkb.len()/16` = 190,000.
  - `estimate_bytes(1, 190000)` = 3,040,000 + 8 + 760,004 = 3,800,012. Add `attr_row_bytes` for the default attributes.
  - The limit is `MAX_BATCH_BYTES` 4,194,304, which leaves about 394,000 bytes. The `FeatureTooLarge` branch (single-row flush) is not reached.
  - `MAX_FRAME_BYTES` (`protocol/data-plane/src/server.rs`) is 16 MiB.
- **One row per batch.** A batch is cut before a row is appended (`!pending.ids.is_empty() && pending.est_bytes + incoming > target`), and every target is at most `TARGET_BATCH_BYTES`. Each row is over every target, so every batch, first look or tile, carries exactly one row.
- **Layout.**
  - Centres are 40 m apart with radius 16 m, so the gaps are 8 m.
  - The extent is about 176 m × 72 m at LV95 (`E_LO`, `N_LO`).
  - Bounds are taken from the points, in the style of the multipolygon-F1-with-covering entry.
  - `with_covering_bbox: true`, so tile queries reach the rows.
  - `declared_types` defaults to `["Polygon"]`.
- **Ruling gates.**
  - The generator can make this file from an entry alone, so there is no STOP.
  - `make-fixture` cannot make it, because it has no row-building flag. It could make the spec-only alternative (open point 1).

## 2. What the row shows, from the open

### (a) At the head (ae2b45e0, fix 662b86bb)

| # | Clause | Symbol | |
|---|---|---|---|
| H1 | The first look asks for at most 10,000 rows and receives all ten, one row a batch. | `issueUntiledQuery`, `UNTILED_FIRST_LOOK_ROW_LIMIT`; the cut in `stream.rs` | true |
| H2 | The first look's count grows by 190,000 a batch to 1,900,000 and is never over 2,000,000, so no batch is trimmed. | `ingestTileBatch` (`incomingNew`, `projected`), `MAX_RESIDENT_VERTICES` | true |
| H3 | The first look is not marked partial (10 < 10,000). | the `untiledRowsSeen >= UNTILED_FIRST_LOOK_ROW_LIMIT` guard on `markTilePartial(INITIAL_TILE_KEY)` | true |
| H4 | The camera fits once, to the first batch, which is one row: one round shape. | `pushTileBatch`'s one-shot `fitToExtent(residentExtentRef.current, false)`, `hasAutoFitRef` | true |
| H5 | The frame is fixed at the look's end on the union of all ten rows, at level medium. | `establishFrameFromExtent(latestUnionedExtent)`, `deriveTileGridFrame`, `DEFAULT_TILE_GRID_LEVEL` | true |
| H6 | The shown view is planned at the Completed terminal. | the open-first-look-fills-fit-view block, `handleViewportChange(box)` | true |
| H7 | Each view tile's batch carries only rows already held. | `ownerOf`; the first look holds every id | true |
| H8 | The count takes none of them: `incomingNew` 0, projected 1,900,000 ≤ 2,000,000. The batch goes whole to `addBatch`, which drops the held row. There is no trim, no partial and no `setOverBudget`. | `ingestTileBatch`, `addBatch`, `ingestAndMaybeEstablishFrame` | true |
| H9 | At settle, the status line is the within-budget complete sentence, with 10. | `emitResidencyStatus`, `residencyStatusText` case `candidate-within-budget` | true |
| H10 | Zoom to layer fits `fitAnchorRef` (all ten) and notifies, so the layer's tiles are planned; H7 to H9 again. | `fitToBounds` → `fitToExtent(bbox, true)`; the Layers row's `.zoom-to-layer` | true |
| H11 | Every feature draws: all ten stay resident, and no eviction runs (eviction is planned only over the budget). | `planTileEviction` in the over-cap branch | true |
| H12 | The over-budget sentence never shows, because `manager.overBudget` is never set for this file. | `setOverBudget` only on a trimmed batch | true |

### (b) Before the fix (84b31138)

| # | Clause | Symbol | |
|---|---|---|---|
| B1–B6 | Same as H1 to H6. The first look's rows are new, so counting the whole batch gives the same sums; the strings and constants are identical. | `ingestTileBatch` before (`batch.totalVertices`) | true |
| B7 | The first tile batch (one row): 1,900,000 + 190,000 = 2,090,000 > 2,000,000, so the batch is over. | `projected = total + batch.totalVertices` | true |
| B8 | Nothing is evictable: the view's tiles are kept, and the first look is kept while its extent meets the view. Room 100,000. | `planTileEviction`, `protectionSetFor` | true |
| B9 | The trim keeps no row (190,000 > 100,000), and the tile is marked partial. | `trimBatchToVertexBudget` (no `isHeld`), `addBatch(…, trimmed)` | true |
| B10 | The flag is set. The status line reads "Showing 10 features — parts of this view are not drawn, …" | `setOverBudget`, `emitResidencyStatus` (`viewportTotal: null`) | true |
| B10′ | Which suffix follows (`STALLED_SUFFIX`, `SETTLED_PARTIAL_SUFFIX` or none). | `fillActivity`, `currentSettledState` | cannot say |
| B11 | At Zoom to layer: partial tiles are in the view, so `fits` is false and the flag stands. 1,900,000 is not under 0.9 × 2,000,000, so no new tile is issued, and the over-budget sentence stays. | `applyTileViewportContext`, `headroomDespiteOverBudget`, `hasHeadroom` | true |
| B12 | All ten still draw, from the first look's rows. | `INITIAL_TILE_KEY` protected; nothing admitted or evicted | true |

**What tells (a) from (b):** the status line only, from the open onward.
- Head: "Showing all features in view. 10 features loaded, including any outside the view."
- Before: "Showing 10 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." (± suffix).

The drawn features are the same in both, so the Watch's second clause does not discriminate.

**Head cases still showing undrawn parts.** Row 34's two place-blind cases (C-3's form §2.4):
- (i) the first look's own trim needs the first look over the budget or at the row limit. This file has 1,900,000 vertices and 10 rows, so it is not reached.
- (ii) a trim falling only outside the view needs a trim, and every row here is held. Not reached.

No other route to the over-budget sentence exists with this file, because no row is ever new to a tile batch.

## 3. The row

The worker appends it after Part AK, on E-1's row branch.

````text

## Part AL — a file whose first look holds every feature and over half the render budget fills its view with no over-budget sentence (c3-fix-the-budget-check-counts-what-a-batch-would-add)

This Part is the Operator gate of `governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md` §9, as that form's Amendment 1 item 13 amends it, with a blank result log. **No duration appears in the row or its expected outcome** (`docs/08_Testing.md`; ADR-018). The row is the architect's wording, drafted for the custodian, and not the human's or the advisor's, except its Watch sentence, which has the words of that form's §9 Watch. This Part is run on Windows.

**Before AL1:** read the form's §10, the last amendment first, and record the number of the last amendment you read. Run a dev build of `main` at or after C-3's merge commit `662b86bb` (`npm run tauri dev`, the Prerequisites), not a `release/v0.2` build. Launch it fresh, with no dataset open and no DevTools call, so the map runs the shipped default arm and tile size, not Part L's `fine`. The fixture is `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\ten-large-rings.parquet`: ten round polygons in two rows of five, each one ring of 190,000 positions, 1,900,000 vertices in all, over half the render budget (`MAX_RESIDENT_VERTICES`, 2,000,000) and under the whole. Make it from a checkout of `main` that carries its entry: `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_ten_large_rings_fixture -- --ignored --nocapture`. Use no filter, Colour by or Recover in this Part.

| # | Step | Expected outcome |
|---|---|---|
| AL1 | Open `ten-large-rings.parquet` and wait until features stop appearing. Then press **Zoom to layer** in the Layers row and wait again until features stop appearing. Make no other pan or zoom. | On the open, the map fits to one round shape; edges of its neighbours may show. When features stop appearing, the status line reads, verbatim (`residencyStatusText` in `residencyStatus.ts`, the within-budget complete sentence): *"Showing all features in view. `<N>` features loaded, including any outside the view."*, where `<N>` is 10. After Zoom to layer the map shows ten round shapes in two rows of five, and when features stop appearing the status line reads the same sentence, `<N>` again 10. **Watch:** the status line never says that parts of the view are not drawn, and every feature draws. **The finding:** at any point, the status line reading *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*, with or without a clause after it, or fewer than ten shapes after Zoom to layer; record what you saw, and stop. **Recorded, not the finding:** (1) at either end, *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* in place of the sentence above; (2) at either end, *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* in place of the sentence above; (3) an error in place of the shapes: record it verbatim and stop, since the file did not open as this row needs. |

## Result log

Fill in after running AL1 (the C-3 Part AL). Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AL1, after the open, what the map showed, and the status line when features stopped appearing (verbatim):**
- **AL1, after Zoom to layer, how many shapes drew and how they lay, and the status line when features stopped appearing (verbatim):**
- **AL1, any status line seen at any point that said parts of the view are not drawn (verbatim), or "none":**
- **AL1, anything recorded under "Recorded, not the finding" (which case, and the sentence verbatim):**
````

As in Part AK, the fence starts with one blank line. The worker's script keeps the final newline.

### The row's clauses

| # | Clause | Symbol | |
|---|---|---|---|
| R1 | A main build at or after 662b86bb carries C-3's fix. | merge 662b86bb in main's history at ae2b45e0 | true |
| R2 | A fresh launch runs the default arm at medium. | `DEFAULT_TILE_GRID_LEVEL`, as in Part AK | true |
| R3 | The command writes the file at that path. | `dir()` = `CARGO_MANIFEST_DIR/../target/fixtures/manual-walkthrough` | true |
| R4 | Ten round polygons, two rows of five, each ring 190,000 positions, 1,900,000 in all. | the entry | true |
| R5 | Over half and under the whole. | the entry's first assert, `MAX_RESIDENT_VERTICES` | true |
| R6 | On the open the map fits to one round shape. | H4 | true |
| R7 | Edges of its neighbours may show. | the 8 m gap; window aspect | true (as "may") |
| R8 | Status after the open: the within-budget complete sentence. | H9, the template in `residencyStatusText` | true |
| R9 | `<N>` is 10. | `totalResidentFeatures`; `addBatch` drops held ids | true |
| R10 | The Layers row has **Zoom to layer**. | `LayersRow` in `regionParts.tsx` | true |
| R11 | After it, ten shapes in two rows of five. | H10, `fitAnchorRef` union | true |
| R12 | The same sentence again, 10. | H10 | true |
| R13 | Watch: never says parts of the view are not drawn. | H12 | true |
| R14 | Watch: every feature draws. | H11 (residency: all ten resident) | true |
| R15 | The finding's sentence. | `candidate-over-budget` base, `viewportTotal: null` | true |
| R16 | Recorded (1). | `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` | true |
| R17 | Recorded (2). | `SETTLED_PARTIAL_FAILURE_TEXT` | true |
| R18 | Recorded (3), an error in place of the shapes. | generic | true |

Not written:

| # | Clause | What would settle it |
|---|---|---|
| N1 | Which shape the open fits to. | The untiled query's row order; a run. |
| N2 | What, if anything, the status line shows while features appear. | A run. |
| N3 | That a 190,000-position ring fills as a solid disc in the canvas. | `SolidPolygonLayer` (deck.gl's triangulation) is not run by reading; the sitting, or an open by the reviewer. |

## 4. The three rules

The rules are lines 20 to 22 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`. E-1's form Amendment 1 gives sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9. They are referred to here by number, in paraphrase.
- **Rule 1** (an operation names its records beside its button): not touched. The piece adds a test-only entry and walkthrough words, and no operation or button.
- **Rule 2** (scrolling never changes a closed control): not touched. No shell code changes.
- **Rule 3** (opening a tool never moves the map): not touched. The row uses Zoom to layer, an explicit move, and does not change it.

## 5. Open points

1. **Is building rows in the entry "the generator with no new code path"?** (ADV-2026-12-17-47 item 2)
   - The entry uses `write_geoparquet`'s existing `RowsWithBounds` path, as the point-pile and multipolygon-F1-with-covering entries do. The generator is unchanged.
   - If this is ruled no, the spec-only entry is `features: 9_000, avg_vertices: 150, hole_every: 0`:
     - n per row is uniform on [75, 225];
     - expected total 1,350,000, sd about 4,100, hard range [675,000; 2,025,000];
     - assert `facts.vertices > 1_000_000 && (facts.vertices as u64) < MAX_RESIDENT_VERTICES`;
     - its exact total cannot be said by reading (seeded draws), and `make-fixture --features 9000 --vertices 150 --holes-every 0` could make it without an entry.
   - That entry cannot tell head from before. Its tile batches carry at most about 52,000 vertices (1 MiB target), so 1,350,000 + 52,000 stays under 2,000,000 under both checks, and the row would pass on a build without the fix.
   - Recommendation: the drafted entry.
2. **Only the status line tells head from before.** All ten draw in both (B12). Recommendation: keep §9's Watch as is. Its first clause is the discriminating one.
3. **The rooms.** The room under the whole is 100,000, and the overshoot before the fix is 90,000. A larger ring raises the overshoot and narrows the room, and the per-row ceiling is about 209,700. Recommendation: 190,000.
4. **The Zoom to layer step.** The open fits to one row, because the one-shot fit takes the first one-row batch. Zoom to layer plans the whole layer as a second plan. Recommendation: keep the step.
5. **The first open of a 190,000-position ring in the shell is the sitting's.** The reviewer makes the file but does not open it (N3). Recommendation: the advisor decides whether the reviewer opens it once. Otherwise, recorded case (3) covers a failure.
6. **rustfmt and clippy.** The worker byte-copies the fence. Recommendation: rustfmt's own changes to code lines are the only permitted changes, and the reviewer runs `cargo fmt --check` and clippy on the kernel tests.
7. **Part letter.** The piece is built on E-1's row branch. If Part AK's letter or place changes before this merges, AL follows it. Recommendation: the worker checks that AK is the last Part before appending.
8. **The walkthrough's fixture lists** (Prerequisites, the per-Part tables) get no new row. The Part names its own file and command, as Part K does. Recommendation: no table row.

## 6. Commits read and fence lines

- Commits: ae2b45e046e37244c1032b2fe7f4045649a1c8f6 (head); 84b311381c90fb2a0b3e4e75fbf9f6891903545e (before); 662b86bb1570976ac23b89f3c2812729d37d874e (the fix, from the brief).
- Fences: the entry, 82 lines, including its leading blank line; the row, 23 lines, including its leading blank line.

# Files read (part read)

- **Rulings and forms (head checkout):**
  - ADV-2026-12-17-47 (whole); ADV-2026-12-17-38 (whole); ADV-2026-12-17-39 (item 4).
  - The human's design message, lines 20 to 22.
  - `governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md` (whole; again §9, Amendment 1 items 12 to 14, section headings).
  - `governance/forms/frontends/E1-WALKTHROUGH-ROW-A-PAN-AFTER-A-PAUSED-VIEW-DRAWS-THE-NEW-AREA-PREREGISTRATION.md` (whole; again its fence).
  - `state/drafts/2026-12-17-e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area-architect-draft.md` (whole).
  - `governance/PLAN.yaml` (node `c3-walkthrough-row-and-its-fixture`; node ids by Grep).
- **Walkthrough and fixture specs:**
  - `frontends/shell/MANUAL-WALKTHROUGH.md` (Prerequisites, Part K, Part AJ's end, the fixture-command lines by Grep).
  - `kernel/tests/manual_walkthrough_fixtures.rs`, both checkouts: the head (the imports, the happy-path, point-pile and multipolygon-F1-with-covering entries, the local `MAX_RESIDENT_VERTICES`); before (the entries).
- **Engine:**
  - `engine/src/fixture.rs` (`E_LO`/`N_LO`, `configured_connection`, `FixtureSpec`, `GeometryMode`, `DeclaredTypes`, Default, `FixtureFacts`, the write loop's geometry match, `parcel`, `ring`, `SplitMix64`, `encode_multipolygon`).
  - `engine/src/wkb.rs` (`read_ring`, `encode_polygon`).
  - `engine/src/stream.rs` (the constants, `estimate_bytes`, the cut-before-append block, `flush`'s `FeatureTooLarge`).
  - `engine/src/lib.rs` (the module list, the stream re-exports); `engine/src/lod.rs` (head comment); `engine/src/index.rs` (`ANSWERS_PREDICATE`).
- **Shell, both checkouts:**
  - `frontends/shell/src/canvas/tileIngest.ts` (whole); `tileResidentSet.ts` (`ownerOf`, `addBatch`, `planTileEviction`, `totalResidentFeatures`).
  - `WorkingCanvas.tsx` (`pushTileBatch`, `applyTileViewportContext`, `fitToExtent` and its call sites).
  - `frontends/shell/src/residency/candidateArmSession.ts` (head comment, `emitResidencyStatus`, `hasHeadroom`, `ingestAndMaybeEstablishFrame`, `establishFrameFromExtent`, `issueUntiledQuery` with its terminal).
  - `residencyStatus.ts` (strings, `fillActivity`, `residencyStatusText`).
  - `decodeBatch.ts`; `tileGrid.ts`; `tileGridConstants.ts`; `limits.ts`.
- **Shell, head only:** `extent.ts` (`chooseFitTarget`); `frontends/shell/src/layout/regionParts.tsx` (`LayersRow`); `frontends/shell/src/streaming/tileViewportStreamManager.ts` (`TileResidencyAccessor`, the plan's drain-stop block).
- **Grep hits only:** `buildLayers.ts`, `actionRegistry.ts`, `StudioLayout.tsx`, `App.command.test.tsx`, `protocol/data-plane/src/server.rs`, `protocol/transport-bakeoff/src/corpus.rs`, `protocol/transport-bakeoff/src/producer.rs`.

# Paths needed and not given

`engine/src/wkb.rs`, `engine/src/stream.rs`, `engine/src/lod.rs`, `engine/src/index.rs`, `engine/src/lib.rs`, `frontends/shell/src/canvas/decodeBatch.ts`, `frontends/shell/src/canvas/tileGrid.ts`, `frontends/shell/src/canvas/extent.ts`, `frontends/shell/src/canvas/buildLayers.ts`, `frontends/shell/src/streaming/tileViewportStreamManager.ts`, `frontends/shell/src/layout/regionParts.tsx`, `protocol/data-plane/src/server.rs`.

# Departures from the brief

1. **The entry builds its rows** (`RowsWithBounds`) instead of setting `features`/`avg_vertices`. A spec-only entry within the bounds cannot tell head from before (open point 1). "Vertices per row" is exact (190,000), and the total is the entry's own ring sum, which the generator writes as given.
2. **The row has a Zoom to layer step after the open,** because the open fits to one row (open point 4).
3. **The lead check was made by reading, not by git.** The over-budget branch, `markTilePartial` and the strings match between the two checkouts, and `ownerOf` is absent before, as expected. Whether any commit between 84b31138 and 6ad12970 touched the four paths: cannot say.
4. **The spec-only alternative** is given in open point 1, not in a fence.

REPORT PATH: state/drafts/2026-12-17-c3-walkthrough-row-and-its-fixture-architect-draft.md
No call was refused.
