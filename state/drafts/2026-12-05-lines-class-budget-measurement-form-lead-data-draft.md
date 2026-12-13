# Lead-data draft: the full form for `lines-class-budget-measurement`, a measurement of docs/08's Lines class on the data path, prepared only (ADV-2026-12-05-21 item 1; ADV-2026-12-05-22 item 3)

*Filed by the custodian from lead-data's final message, byte for byte below the rule, with the harness's two-space indent removed; 47951 bytes, sha256 355525ad3b617a6479496e9ed8258adff80168619bcad80c2a22bb45e3231859. Dispatched at or before 2026-12-05T12:41:54Z (date -u, the hold note, logged just after the dispatch), reading the detached read checkout D:/wt/read-1205n at 81e75924 and no evidence folder. Its run facts, by the facts script: model claude-opus-5-5 only; tool calls Grep 52, Glob 6, Read 60; no call named the main checkout; first and last records at 2026-12-05T12:41:42.619Z and 2026-12-05T12:49:33.691Z. A draft for the advisor, not a form, a ruling or a gate: by ADV-2026-12-05-21 item 1 no fixture is built and no build or run is made before the advisor has read it. Its list of files read goes beyond the brief's list, and it says so in that list.*

---

LINES FORM: CHANGED FILES 1; RUNS 1; OPEN POINTS: OP1 (the working canvas's half of the measurement), OP2 (where the figures are recorded: the form only, or a new kernel/RESULTS.md section)

````markdown
# kernel: docs/08's Lines class (1M features / 10M vertices) measured on the data path that feeds the working canvas, by a new release-only harness on a seeded LineString fixture; no verdict; full form, both gates

*File: `governance/forms/kernel/LINES-CLASS-BUDGET-MEASUREMENT-PREREGISTRATION.md`. PLAN node `lines-class-budget-measurement`, lane `measurement`.*
*Drafted by lead-data (claude-opus-5-5) on the custodian's brief, by reading only, in a detached checkout at main 81e75924f56ef1c7df5a3a1daa647a4d86f59947. The model it follows is `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md`. The advisor reads this draft before it is committed, before any gate, and before any fixture, build or run (ADV-2026-12-05-21 item 1). After that, the custodian commits it as a commit of its own on main, before any code, and sets the node's `gate` to this path. Then the architect and the reviewer gate it. No build and no run come before both gates have closed.*
*Append-only once committed. Self-references are by section, amendment and item, never by line. An amendment made after any outcome has been seen says so in its first line.*

**Authority.** The advisor's ruling ADV-2026-12-05-21 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-21-the-lines-class-measurement-placed-s3-prepared-only-the-geographic-tiers-not-placed-one-read-later-the-order-stands.md`), item 1. It was made under the human's delegation of 2026-11-13 and is not the human's words. Item 1's sub-points, verbatim, byte-copied from that file:

```text
   - For now it is prepared only. Lead-data drafts the form by reading, when a place is free. No fixture is built, and no build or run is made, before I have read the draft.
   - The draft says, from the record and `docs/08`:
     - what the Lines class is, and what the node's title asks by "for the working canvas";
     - which budgets it measures, with which instrument, and what that instrument cannot measure;
     - the fixture: its spec, its size on disk, where it is written, and D:'s free space against the floor;
     - how many timed runs, how long each is, and which hold each takes. For a run in the custodian's exclusive hold the form names the affinity as the adopted script gives it there, all cores, and does not name the session pin;
     - the hardware as ADV-2026-12-05-20 item 2 reads it, with no claim of a reference profile;
     - which files change. If `kernel/RESULTS.md` is among them, its branch is cut after the verdict section's merge;
     - that a verdict on a `docs/08` row is not part of it;
     - its owner's-index line in its own pull request, as the human's C1 has it.
```

ADV-2026-12-05-22 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-22-the-owners-index-piece-waits-for-the-four-held-branches-that-change-the-kernel-readme-no-form-no-worker.md`, same delegation, not the human's words) replaces the last sub-point above. Its item 3 applies instead (§2 item 7).

Where this form carries out each sub-point:
- the Lines class and "for the working canvas": §0 F1 and F3;
- the budgets, the instrument and what it cannot measure: §1 and §6;
- the fixture: §3;
- the runs, their durations and their holds: §6;
- the hardware: §0 F9;
- the files that change: §2 item 5, with OP2;
- no verdict: §1 and §2 item 6;
- the owner's-index line: §2 item 7.

**Origin.** The lines cut's OPEN-5. It was asked in question round 64 (`state/directives/2026-10-07-round-63-and-64-rulings.md`), and the human answered by option label, verbatim, byte-copied from that file: "(A) No measurement (Recommended)". The lines form records the ruling in its Amendment 1, item 5, verbatim, byte-copied from `governance/forms/engine/GEOMETRY-LINES-PREREGISTRATION.md`:

```text
5. **OPEN-5, (A).** No measurement and no performance claim. The proposed node `lines-class-budget-measurement` is recorded in this amendment's commit.
```

**Class.** Full form, both gates (ADV-2026-12-05-21 item 1: grade S3, kind (c), a measurement). The new harness is far above §21c's 150 changed lines (`governance/AUTONOMY.md` §21c). No five-line form is committed.

**Reuse index:** {{REUSE_LINE}}, the custodian's line, carried byte for byte.

## §0. Disclosure

- Reasoned from the code at 81e75924. Nothing was built or run for this form. Each cite is by file and section, symbol or test name. If the dispatch base differs, the tree at the dispatch base is authoritative, and I1 checks it.
- **F1. The Lines class** (`docs/08_Testing.md`, Benchmark matrix). The row, verbatim, byte-copied:
  ```text
  | Lines | 1M features / 10M vertices |
  ```
  The same part says, verbatim: "Feature count alone is not a workload — 10M points and 10M polygon vertices are different problems." In paraphrase: the class is a workload of one million line features carrying ten million vertices in all, about ten per feature. Unlike the Points row, the Lines row defines no visible count.
- **F2. The node's record** (`governance/PLAN.yaml`, `lines-class-budget-measurement`). Its title, verbatim: "Measure docs/08's Lines class (1M features / 10M vertices) for the working canvas, once lines are drawn". In paraphrase, its record says that the lines cut makes no performance claim, that `docs/08` defines a Lines class the cut does not measure, and that a measurement needs a scale fixture and a harness row, preregistered on their own. `depends_on` is `[geometry-lines-cut]`, and `budget_minutes` is 240.
- **F3. "For the working canvas, once lines are drawn"** (the drafter's reading, paraphrase).
  - "Once lines are drawn": after the lines cut made the shell's working canvas draw a line open. That is one pickable `PathLayer` per batch, plus a casing when the style has an outline (the lines form, §2 Shell, SH-L2). The lines form carries its closing record (its Amendment 4).
  - "For the working canvas": the working canvas is the only consumer of a line open. Publishing refuses every encoding but polygon (K2), and the bundle viewer refuses any encoding but polygon (the lines form's cut table, the publishing row, and its Viewer section). So the Lines class matters only to the stream the working canvas consumes, and to the canvas itself.
  - The canvas's own ceiling. `frontends/shell/src/canvas/limits.ts` declares, verbatim, byte-copied:
    ```text
    export const MAX_RESIDENT_VERTICES = 2_000_000;
    ```
    In paraphrase, from that constant's doc: the ceiling counts every position of every line path as one vertex and covers every batch of every live stream. Past it, the default (candidate) arm evicts by distance and shows a declared partial-view status. So the canvas never holds the whole class: a view of the class's full extent shows a declared partial view.
  - The measurement this form drafts is therefore the data path's half: the stream the canvas would consume, measured at the class's scale. The canvas's own half (frame time, first pixels, VRAM) needs another instrument in another module. That is OP1.
- **F4. The instrument this form copies from.** `kernel/tests/slice_budgets.rs`, test `measure_the_slice_against_docs_08`:
  - `#[ignore]`d; `refuse_debug`; `#[tokio::test(flavor = "multi_thread", worker_threads = 4)]`.
  - Its fixture is the Polygons class (`CLASS_FEATURES` = 100_000, `CLASS_AVG_VERTICES` = 100), written by `write_geoparquet` to `target/fixtures/slice-budgets/polygons-100k.parquet`, under `CARGO_MANIFEST_DIR`'s parent's `target`. That is the worktree's own `target` folder, not `CARGO_TARGET_DIR`.
  - Its cells: five timed opens (warm cache; the code's comment says this is not `docs/08`'s cold-open row); cancellation mid-stream and before the first batch, `CANCEL_TRIALS` = 30 each, scored on ADR-018's pair read from one engine trace per trial (`start_trace`, `read_traced_cancel`, `TRACE_POLL` = 1 s, `case_scores`); `STREAM_RUNS` = 7 full streams with time to first batch, total time, bytes, rows, producer-resident peak and process memory (`MemorySampler`, `MEMORY_SAMPLE_MS` = 50); two viewport selectivity points × `SELECTIVITY_RUNS` = 3; a four-point canary; and an artifact at `target/slice-evidence/slice-budgets.json`.
  - Its hard gates: a scored case's pair p95 at or above 100 ms goes into `misses` (REGRESSION); a case with a pair that cannot be derived goes into `not_scored` (NOT SCORED); more than one batch after cancel; and a producer-resident peak above `(MAX_INFLIGHT_BATCHES + 1) * MAX_FRAME_BYTES`.
  - `rows_in` counts rows from the Arrow IPC payload, whatever the geometry encoding. `host` opens the file through `Catalog::open` and serves it with `EngineSourceFactory::new`, the raw data-plane path. The shell reaches the same producer through SKP's ticket path (`viewport_query`). That difference is disclosed, not measured.
  - `free_bytes_on_c` reads C:'s free space only. `hardware_profile` records the processor, cores, RAM and OS.
  - Read as the slice-budgets form reads them, and not re-derived here: the trace API and stamps (that form's F3), what can be read about whether a pair can be derived (its F4), CI's triggers (its F7), the machine's rule and D:'s floor (its F8) and the release profile's one override (its F11).
- **F5. The fixture API, read and not changed** (`engine/src/fixture.rs`, behind the `fixture` feature; `kernel/Cargo.toml`'s dev-dependency enables it):
  - `FixtureSpec`'s `geometry: GeometryMode` has three modes: `Polygon` (seeded, the default), `Rows(Vec<Vec<u8>>)`, and `RowsWithBounds(Vec<(Vec<u8>, [f64; 4])>)`. The last writes each row's WKB verbatim, with the covering bounds given. `features` is ignored for it, and the facts that describe generated geometry are not computed.
  - `declared_types: DeclaredTypes::Json(String)` writes the value verbatim.
  - `generate` refuses `Rows` with a covering, and permits `RowsWithBounds` with one. Writing is chunked by `chunk` (default 4_096) with SNAPPY compression, and `row_group_rows` defaults to 1_048_576.
  - `encode_linestring(&[[f64; 2]]) -> Vec<u8>` (ISO WKB type 2), `E_LO` = 2_600_000.0 and `N_LO` = 1_200_000.0 are public.
  - **There is no seeded line generator.** The harness builds its rows itself (§2 item 1, H3) and keeps every one of them in memory until `write_geoparquet` returns.
- **F6. The encoding.** `spatial_engine::GeometryEncoding` (`engine/src/geoarrow.rs`) has a `LineString` variant, and `Dataset::geometry_encoding` returns it (`engine/src/dataset.rs`). In paraphrase, from the lines form's cut table: `{LineString}` gives `geoarrow.linestring`.
- **F7. Other line instruments, read and not used:**
  - `engine/tests/line_corpus.rs`: one real-world LineString file (LF-1), ignored, read from the corpus outside any worktree. It is not at the class's scale.
  - `engine/tests/line_stream.rs`: correctness tests on the small fixtures L-1 and ML-1.
  - `frontends/shell/e2e/residency-harness.mjs`: the working canvas's measurement harness. Its head says it measures and does not score. It is in `frontends/shell`, not in this module, and its recorded cells (`frontends/shell/RESULTS.md`) are on the Polygons fixture. OP1.
  - `kernel/scripts/run-slice-probe.mjs`: a browser probe of first pixels. Its doc says it gives no frame-time figure and that its 2D canvas probe is not the renderer module. Whether it decodes a line encoding was not read. Not used.
- **F8. The machine's rule.** As the slice-budgets form's F8 quotes it, from `governance/AUTONOMY.md`, Part B of the standing items, item 2, the item numbered (0), and THE MACHINE paragraph. In paraphrase:
  - a timed measurement uses an exclusive hold, and exclusive holds are the custodian's alone;
  - every heavy agent run goes in a shared hold, with `CARGO_BUILD_JOBS=8` and `RUST_TEST_THREADS=8`;
  - codes 96 to 99 belong to the script;
  - a hold over 30 minutes is booked at least an hour ahead.

  D:'s floor is the human's 30 GB, under which no new build starts, as that form's F8 quotes the human's message of 2026-11-29, item 4. The hold's affinity follows the adopted script: its exclusive hold widens the hold's shell to all cores, and the hold's own line names them (that form's Amendment 4, item 5).
- **F9. The hardware,** read as ADV-2026-12-05-20 item 2 reads it. That item's third bullet, verbatim, byte-copied from its file:
  ```text
     - So I read the run as one a section of that file may take a verdict from. I do not rule that this machine is the project's reference profile. `docs/08` names none, and the section says so.
  ```
  `docs/08`, Performance budgets, verbatim: "Budgets are tested on fixed reference hardware profiles so numbers are comparable across commits." `docs/08` names no profile.
  - The harness writes `hardware_profile()` into its artifact. P10 predicts that it names the machine of `kernel/RESULTS.md`'s first section's scope, as the slice-budgets form's F9 names it.
  - This form claims no reference profile. Whether a section may take a verdict from this run is a reading for the later verdict matter (§2 item 6), on the same terms as ADV-2026-12-05-20 item 2.
- **F10. The custodian's branch fact** (the custodian's, not read by the drafter). At this form's commit, the custodian records which branches with a commit main lacks change `kernel/tests/lines_budgets.rs`, or `kernel/RESULTS.md` under OP2 (b). Any such branch is I10 before dispatch.
- **F11. Fixture drive.** This piece does not measure against the 5 GB fixture, so §15a's confound rule does not bind it. The fixture's drive is still recorded (§3), and it is D:.

## §1. May and may not claim

- **The question, in one sentence.** For a seeded LineString fixture of `docs/08`'s Lines class, served in one release process through the data plane, what does the data path give for: cancellation (ADR-018's pair, two cases, 30 trials each); time to first batch and total stream time (7 full streams); process and producer-resident memory; warm open time; and two viewport selectivity points?
- **Budgets measured, with this instrument** (paraphrase; `docs/08`, Performance budgets):
  - **Cancellation acknowledged < 100 ms:** measured, scored as ADR-018 defines it (`docs/08`'s cancellation line), with the harness's own hard gates.
  - **Memory:** recorded, with no budget. That is the process's private and working-set peaks, and the producer-resident peak against its declared bound. Both ends run in one process, so none of it is the webview's memory.
- **Budgets this instrument cannot measure** (paraphrase, each from `docs/08`):
  - "≤ vsync interval, zero dropped frames" (verbatim sub-line span): no renderer runs in the harness;
  - "First pixels < 100 ms after query start (06)" (verbatim): no pixel is drawn. The harness measures time from START to the first BATCH frame at the data-plane client. That is a reported figure with no budget, and it is never called first pixels;
  - "Webview VRAM ceiling respected at matrix scale; memory profiled per commit (ADR-001 mitigation, 06)" (verbatim): no webview runs;
  - "Cold open of a 5 GB GeoParquet < 5 s (05)" (verbatim): not this class. The harness's opens are of a file of about 0.2 GB with a warm cache;
  - from the Measured list: input latency, picking latency, selection latency, time to stable view, and cross-platform deltas.
  - The canvas's 2,000,000-vertex ceiling (F3) is never reached by this harness, which has no canvas.
- **May claim**, from the custodian's run of record at commit A, on the machine whose hardware string the artifact records:
  1. Each cancellation case's pair figures as the artifact records them: p50, p95, min, max, or `null` for a case not scored. Also the count of trials whose pair cannot be derived, and the per-trial samples and drop counts.
  2. The reported figures, each named by its own two instants: client to adapter; requested to `PRODUCER_FINISHED`; START to the first BATCH frame; START to the terminal; and the open times.
  3. The memory figures and the producer-resident bound.
  4. The fixture's facts as the harness counted them.
  5. Whether the harness's own hard gates held at A, as its log and the artifact's `"verdict_note"` show.
- **May not claim:**
  - a verdict on any `docs/08` row (ADV-2026-12-05-21 item 1). The harness's hard gates are its own, and they are not that verdict;
  - any canvas figure: first pixels, frame time, dropped frames, VRAM, picking or input latency;
  - that the shell would draw this class. Its ceiling allows a declared partial view at most (F3);
  - MultiLineString, a real-world line file, or any distribution of line lengths but the fixture's;
  - the SKP ticket path's figures. The harness uses the raw data-plane path (F4);
  - that the machine is a fixed reference hardware profile (F9);
  - any comparison, ratio or difference with a figure of another session, another section, the Polygons harness or another class;
  - a throughput figure. Bytes and durations are recorded side by side and not divided;
  - any figure for macOS or Linux;
  - that a trial whose pair cannot be derived was cancelled late.
- **Posture, listed so that the gates can read it.** The three posture sentences are each gate's own, not this form's. Untouched:
  - `engine/**` (`engine/src/fixture.rs` and `engine/src/trace.rs` among it); `protocol/**`; `kernel/src/**`; `frontends/**`; `kernel/tests/slice_budgets.rs` and every other test file;
  - the wire and every SKP message;
  - `docs/08_Testing.md` and every ADR;
  - every dependency, `Cargo.toml`, `Cargo.lock`, every build flag in the tree and every workflow. The one environment override is the slice-budgets form's F11;
  - every existing line of `kernel/RESULTS.md`, `kernel/README.md` and `KNOWN-LIMITATIONS.md`;
  - no operation is added, and no ADR-006 class changes.
- **Seams.** The harness reads the engine through `spatial_engine::fixture`, `spatial_engine::Dataset::open`, `Dataset::geometry_encoding` and `spatial_engine::trace`, and the data plane through `serve`, the registry's `observed_at`, `batches_after_cancel` and `peak_resident_bytes`. All of these are already used by `kernel/tests/slice_budgets.rs`, except `geometry_encoding`. No product interface, option, callback, export or accessor is added.
- **Operator-visible text:** none.
- **ADRs cited, none amended:** ADR-018 (the pair), ADR-010 rule 6 (declared constants), ADR-004 (no "zero-copy"), ADR-012's open risk 3 (no throughput claim, as the slice harness's doc carries it).

## §2. The change, declared before code

1. **One new file, `kernel/tests/lines_budgets.rs`, holding one test, `measure_the_lines_class_against_docs_08`.** It is `#[ignore]`d with a reason, `refuse_debug` runs first, and it uses `#[tokio::test(flavor = "multi_thread", worker_threads = 4)]`. The content below is binding; the wording of comments is the worker's.
   - **Copied pieces.** Where an item says "copied", the text is byte-identical to `kernel/tests/slice_budgets.rs` at the dispatch base, apart from the renames and changes that item lists. The reviewer diffs each copied piece against its source.
   - **Why a copy and not a shared module** (the drafter's decision, for the gates): a shared module would change `kernel/tests/slice_budgets.rs`, the instrument whose run of record the verdict section is about to cite (`slice-budgets-verdict-section`). Integration-test files in this crate each carry their own plumbing.
   - **H1. Module doc.** It is the slice harness's, with these changes:
     - the run command is this test's;
     - the scope line names `docs/08`'s Lines class and a seeded LineString fixture;
     - it adds that no pixel, frame, webview or VRAM figure is taken, that START to the first BATCH frame is not first pixels, and that only LineString is measured.
   - **H2. Constants** (§7): `LINES_FEATURES`, `LINES_MIN_VERTICES`, `LINES_MAX_VERTICES`, `LINES_CELL_M`, `LINES_SEED`. Copied unchanged: `RECV_DEADLINE`, `DATASET`, `CANCEL_TRIALS`, `STREAM_RUNS`, `SELECTIVITY_RUNS`, `MEMORY_SAMPLE_MS`, `TRACE_POLL` and the canary's constants.
   - **H3. `line_rows() -> (Vec<(Vec<u8>, [f64; 4])>, LineFacts)`.** It uses a harness-local SplitMix64 seeded by `LINES_SEED`. The generator in `engine/src/fixture.rs` is not public and is not changed. For feature `i` in `0..LINES_FEATURES`:
     - its cell is column `i % G` and row `i / G`, where `G` = ceil(sqrt(`LINES_FEATURES`)) = 1000. The cell's lower-left corner is (`E_LO` + column × `LINES_CELL_M`, `N_LO` + row × `LINES_CELL_M`);
     - its vertex count is k = `LINES_MIN_VERTICES` + (next() mod (`LINES_MAX_VERTICES` − `LINES_MIN_VERTICES` + 1));
     - position j of k is: x = corner x + 0.05·`LINES_CELL_M` + 0.9·`LINES_CELL_M`·j/(k−1); y = corner y + 0.05·`LINES_CELL_M` + 0.9·`LINES_CELL_M`·u, where u in [0, 1) is the next draw scaled. So x rises strictly, no two positions coincide, and every line stays inside its own cell;
     - the row is `encode_linestring(&positions)`, and its bounds are the positions' min and max;
     - `LineFacts` counts features, the total of vertices, the minimum and maximum vertices per feature, and the extent.
   - **H4. The fixture.** Path: `target/fixtures/lines-budgets/lines-1m.parquet`, under `CARGO_MANIFEST_DIR`'s parent, as the slice harness places its own. It is written by `write_geoparquet` with:
     ```rust
     FixtureSpec { geometry: GeometryMode::RowsWithBounds(rows), declared_types: DeclaredTypes::Json(r#"["LineString"]"#.to_string()), hole_every: 0, with_covering_bbox: true, ..Default::default() }
     ```
     The spec, and with it the rows, is dropped as soon as the write returns, before any open or memory baseline. The harness prints and records `LineFacts`, the file's bytes and the build time. It also prints the fixture's absolute path and the free bytes on that path's drive (H9).
   - **H5. Precondition, asserted.** `spatial_engine::Dataset::open(&path)` succeeds, and `geometry_encoding()` is `GeometryEncoding::LineString`. Otherwise the run fails, naming what it got. This assertion is what proves the run measured lines.
   - **H6. Opens:** copied, five warm opens, labelled as in the slice harness (not a cold open, not the 5 GB row).
   - **H7. Cancellation, both cases:** copied, with the trace labels `lines-budgets-cancel-{case}-{trial}`.
   - **H8. Streaming property and memory:** copied. Each full run asserts that the rows delivered equal `LineFacts.features`.
   - **H9. Selectivity:** copied, with `cols` = `G` and `extent` = `G` × `LINES_CELL_M`. The two points, quarter-extent and one-sixty-fourth-extent, are unchanged. `free_bytes_on_c` is replaced by a function that reads the free bytes of the fixture path's drive. It is called before and after, as in the slice harness.
   - **H10. Canary:** copied, four points, with the 20-second settle.
   - **H11. The artifact,** `target/slice-evidence/lines-budgets.json`. Its fields are copied from the slice harness's, with these changes:
     - `"kind"` names the Lines-class data-path measurement, and `"harness"` and `"command"` name this file;
     - `"dataset_class"` has `"docs_08_row"` naming the Lines row, plus `LineFacts`, the file's bytes, the seed, the drive and a `"shape"` string for H3;
     - `"free_disk_bytes"` names its drive;
     - a new `"not_measured"` string lists F3's canvas figures and §1's other unmeasurable budgets, each by name.
   - **H12. The hard gates:** copied, with the same budget, percentile rule, NOT SCORED rule, after-cancel gate and resident bound. The REGRESSION and NOT SCORED strings are unchanged.
   - **H13.** `refuse_debug`, `hardware_profile`, `json_escape`, the plumbing (`connect`, `params`, `start`, `grant`, `cancel`, `Collected`, `drain`, `rows_in`, `host`, `evidence_dir`), `procmem` with both of its `cfg` arms, and `MemorySampler`: all copied, with the refusal message naming this test's command.
2. **Portability** (the template's conditional section). No OS-dependent feature is added. The test compiles on all three of Product CI — Rust's entries. Its run is Windows-only in practice, as the slice harness's is (`hardware_profile` uses PowerShell).
3. **No change** to `engine/src/fixture.rs`. If a line generator is wanted there, that is another piece.
4. **The order.**
   - This form is committed on main as its own commit, after the advisor's read and before any code. Then the architect's and the reviewer's form gates follow. No fixture, build or run comes before both have closed. A gate correction that changes §2 or §6 is an amendment before dispatch.
   - Then `cut/lines-class-budget-measurement` is cut from main (under OP2 (b), only after `slice-budgets-verdict-section` has merged). Commit A carries H1 to H13, and the worker's runs (§6) are at A.
   - The worker's report goes to the custodian. The custodian then makes the timed run of record at A in its exclusive hold (§6), records its run facts and files the Results amendment on main (item 6).
   - Then the draft PR and both build gates. A code correction after the run voids it as the run of record (I4); a correction to words alone does not.
   - The merge is the advisor's, with a merge commit, never a squash.
5. **Scope.**
   - **Changed:** `kernel/tests/lines_budgets.rs` (new, H1 to H13 and nothing else). Under OP2 (b) only: also `kernel/RESULTS.md`, with one new dated section appended and no line above it changed.
   - **Read and left untouched:** `kernel/tests/slice_budgets.rs`, `engine/src/fixture.rs`, `engine/src/trace.rs`, `engine/src/geoarrow.rs`, `kernel/src/lib.rs`, `docs/08_Testing.md`, `kernel/Cargo.toml` and every workflow.
   - **Untouched, by name:** everything in §1's posture, and every other file.
6. **Where the results are recorded. No verdict is drafted.**
   - In this form, in one amendment headed Results, appended by the custodian on main after the run of record. Its first line says it is post-result.
   - It carries the log's printed fixture, cancellation and stream lines, and the artifact's `"verdict_note"`, `"hardware_profile"`, `"dataset_class"`, `"cancellation"`, `"not_measured"` and `"canary"` fields. Each is byte-copied by script and marked so, with the sha256 of the log and of the artifact and the commit id A.
   - It also carries the custodian's run facts: start and end by `date -u`; the exclusive hold's lines; the affinity as the hold's line names it; the command's environment; the drive of the worktree, its target and the fixture; and {{D_FREE_MB}} and {{D_FREE_MB_AT_RUN}}. It marks each prediction of §5 held or not held, by the figure that decides it.
   - The log and the artifact are evidence, not Authority.
   - **A verdict on a `docs/08` row is not part of this piece** (ADV-2026-12-05-21 item 1). It goes to the advisor after the measurement as its own matter, as ADV-2026-12-05-20 did for the slice-budgets run. A result with a case not scored goes to the advisor with the Results amendment.
   - Under OP2 (b), the RESULTS section holds the figures with their scope and the may-not-claim list, and no verdict cell.
7. **The owner's-index line is owed.** It waits while held branches change `kernel/README.md`, and it joins node `slice-budgets-owners-index` (ADV-2026-12-05-22 item 3). This piece's pull request does not change `kernel/README.md`, and its record says owed, not done.

## §3. Fixtures, declared before any run

| fixture | spec | predicted facts (estimates, not readings) | drive and path |
|---|---|---|---|
| `lines-1m.parquet` | H3 and H4: 1,000,000 LineString rows; 2 to 18 vertices each, uniform; one per 40 m cell of a 1000 × 1000 grid from (`E_LO`, `N_LO`) in LV95 metres; declared `["LineString"]`; covering bbox; native unique `id`; LV95 declared; SNAPPY; one row group (1,000,000 < 1,048,576) | features 1,000,000; vertices 9,990,000 to 10,010,000; 2..18 per feature; file 150 to 220 MB | `{{WORKTREE}}/target/fixtures/lines-budgets/lines-1m.parquet`, where `{{WORKTREE}}` is on D:, never C: |

- **Size on disk, the drafter's estimate and its working:**
  - each WKB row is 1 (byte order) + 4 (type) + 4 (count) + 16 × k bytes, so at the mean k = 10 it is 169 B, and 169 MB in all;
  - the covering is 4 × 8 B × 1M = 32 MB, and `id` is 8 B × 1M = 8 MB;
  - the raw total is about 209 MB;
  - the Polygons fixture's own figures, as the slice-budgets form's §3 records them (151,812,642 bytes for about 172 MB of raw columns by the same working), suggest SNAPPY saves about 12% on such coordinates;
  - so about 184 MB, given as 150 to 220 MB.
  - In memory during the write, the rows (H3) are about 0.25 GB at peak (an estimate: 1M × (169 B + a 24 B `Vec` header + 32 B of bounds + allocator overhead)). They are dropped before any measured cell.
- **Where it is written:** under the worktree's own `target` folder (F4), so the worktree is placed on D:. The worktree's build target (`{{TARGET_DIR}}`, on D:) and the artifact (`{{WORKTREE}}/target/slice-evidence/lines-budgets.json`, under 1 MB) are on D: too. The run facts name all three paths, and a path on C: is I11.
- **D:'s free space against the 30 GB floor:** `{{D_FREE_MB}}` MB, filled by the custodian by `df` with its `date -u` time, before any build. If it is under the floor, no build starts. `{{D_FREE_MB_AT_RUN}}` MB is read again before the timed run, and the fixture's estimate of about 0.2 GB must leave D: above the floor. The release target's own size is the custodian's figure (`{{TARGET_GB_EST}}`), and this form does not estimate it.
- The fixture is regenerated by every run, so no hash is taken before the run. Its sha256 is taken from the file after the run and recorded in the run facts (`{{FIXTURE_SHA256}}`).

## §4. Tests and their mutation, declared before code

- **One new test,** `measure_the_lines_class_against_docs_08`, `#[ignore]`d. It is a measurement harness.
  - Pure recording: the artifact, the prints and the reported figures. None needs a mutation.
  - Measurement gates (H12) are budget gates on measured figures, not behaviour tests. No RECORDED MUTATION comment is written, as in the slice-budgets form's §4.
  - H5 and H8's row assertions are preconditions. Observing a mutation of either costs a whole harness run, which is heavy. A candidate, not declared: replace `["LineString"]` by `["MultiLineString"]` in H4. The prediction, not observed: H5 fails, naming `MultiLineString`. A gate that asks for it takes it to the advisor under class 4.
- No other test changes. A `verify-mutation` run is not an observation (round 25, item 2).

## §5. Predictions, declared unchanged, invalidators, falsification

- **Predictions.** Each is labelled a prediction, and a wrong one is a result. None has been observed.
  - **P1.** At A, the release build succeeds. Product CI — Rust builds every test target on its three entries, the ordinary suite's counts are unchanged, and the ignored list names the new test.
  - **P2.** The fixture's facts fall in §3's predicted ranges.
  - **P3.** H5 holds: the open is admitted with `GeometryEncoding::LineString`. Every full stream delivers 1,000,000 rows and ends COMPLETED.
  - **P4** (low confidence, as the slice-budgets form's F4 reads it). Mid-stream: the pair can be derived in 30 of 30 trials.
  - **P5** (low confidence). Before the first batch: the pair can be derived in 30 of 30 trials.
  - **P6** (low confidence). Where a case's pair figures exist, its p95 is below 25 ms and its max below 100 ms.
  - **P7.** Every trial's trace drop count is 0.
  - **P8.** Batches after cancel are at most 1, and the producer-resident peak is within its bound.
  - **P9** (low confidence). START to the first BATCH frame, full extent, has a p95 below 250 ms. It is reported only, with no budget, and it is not first pixels.
  - **P10.** The artifact's `hardware_profile` names the machine of `kernel/RESULTS.md`'s first section's scope (F9).
  - **P11.** The timed run ends within 15 minutes.
- **What a result outside them means.** No budget, sample count, percentile rule or gate rule changes in this piece, whatever the result.
  - **P3 false:** I12.
  - **P4 or P5 false:** NOT SCORED, as the slice-budgets form's OP1 was ruled (ADV-2026-12-05-10 item 2, as that form carries it). No trial is re-run and nothing is resampled. It goes to the advisor with the Results amendment.
  - **P6 false with a p95 at or above 100 ms:** the harness's REGRESSION stands as recorded. The run is already alone in the exclusive hold, so it is not re-run. The matter goes to the advisor.
  - **P7 false:** those trials are not scored.
  - **P2, P8 to P11 false, or P6 false otherwise:** recorded, and taken to the advisor with the Results amendment.
- **Declared unchanged:** every file but `kernel/tests/lines_budgets.rs` (and under OP2 (b), the appended section).
- **Invalidators.** Each stops the work, and the stop goes to the advisor.
  - **I1:** a symbol or interface of §0 differs at the dispatch base. That covers `GeometryMode::RowsWithBounds`, `DeclaredTypes::Json`, `encode_linestring`, `E_LO`, `N_LO`, `GeometryEncoding::LineString`, `Dataset::geometry_encoding`, the trace API and stamps, `observed_at`, `batches_after_cancel`, `peak_resident_bytes`, and the slice harness's copied pieces.
  - **I2:** the harness needs a change to `engine/**`, `protocol/**`, `kernel/src/**`, `kernel/tests/slice_budgets.rs`, a dependency, a manifest, the lockfile, a build flag or CI.
  - **I3:** `start_trace` panics in a run.
  - **I4:** the timed run is not at commit A, the tree is not clean, the build is a debug build, its log holds a `Compiling` line, or code changed after the run of record.
  - **I5:** an edit outside §2 item 5.
  - **I6:** a run reaches its bound. It is void, and it is not run again under another bound.
  - **I7:** a hold returns 96 to 99. The command is not run another way.
  - **I8:** the run facts show that the run of record was not made in the custodian's exclusive hold with all cores, as the hold's line names them, or with an environment other than §6's.
  - **I9:** a trial's trace wait or a receive deadline fires.
  - **I10:** F10 names a branch that changes a declared file.
  - **I11:** the worktree, its target or the fixture is on C:, or D: is under its floor at either reading.
  - **I12:** the fixture is refused at open, or its encoding is not `LineString`. The fixture's spec is not changed without an amendment.
- **Falsification:**
  - a scored figure from a trace with dropped records;
  - a p95 printed for a case not scored;
  - a case not scored written as a miss or a REGRESSION;
  - a figure called first pixels, frame time or VRAM;
  - a figure from a fixture whose encoding is not `LineString`.

## §6. Instruments and runs

1. **The instrument:** H1 to H13. The pair comes from the engine trace. The reported figures come from the client's and the adapter's `Instant`s, the registry and the trace. The memory figures come from `procmem` and the registry. Every quantity is a measurement recorded with its n, p50, p95, min and max, except H5's and H8's assertions.
2. **The script checks:** `verify-cites`, `verify-quotes` (a floor), `verify-test-claims` and `verify-mutation`. Each is named with the tool's own last-change commit at the head (round 15 (c)).

**On this machine.**
- THE MACHINE paragraph applies to every agent's run below and is carried into each brief as written.
- Every agent run is in a shared hold, one call each, with a bound, its start and end by `date -u`, and its exit code logged.
- Every run is from the worktree's root on D:, on a per-worktree target on D:.
- In every shared hold, `CARGO_BUILD_JOBS=8`, `RUST_TEST_THREADS=8` and `CARGO_PROFILE_RELEASE_DEBUG=false` are set for every cargo run. In the exclusive hold, `CARGO_PROFILE_RELEASE_DEBUG=false` alone is set, so that the timed run reuses the build.

- **The custodian, before any build:** fills `{{D_FREE_MB}}` by `df` (§3). Under the floor, no build starts.
- **The worker, at A:**
  - **The release build,** once, not timed, in a shared hold: `cargo test --release -p spatial-kernel --test lines_budgets --locked --no-run`. Estimate 20 to 50 minutes from a fresh target. Bound 90 minutes.
  - `cargo fmt --all -- --check`: a lint, outside a hold, bound 300 seconds, with start and end by `date -u` and the exit code logged.
  - From the root, each in a shared hold: `verify-cites`, `verify-test-claims` and `verify-mutation`, each under 600 seconds; `verify-quotes` under 900 seconds.
- **The timed run of record, at A, once.** It is the custodian's own call, in the custodian's exclusive hold, never an agent's.
  - Before it: `git status --porcelain` is empty, `git rev-parse HEAD` equals A, and `{{D_FREE_MB_AT_RUN}}` is read.
  - Command: `cargo test --release -p spatial-kernel --test lines_budgets --locked -- --ignored --nocapture`.
  - Duration, an estimate: 6 to 15 minutes. That covers about 0.25 GB of rows built and about 0.2 GB written, five opens, 60 cancel trials each with a wait of up to about a second, 7 full streams of a million rows, 6 selectivity runs, four canary points and the 20-second settle. Bound 30 minutes, so no booking is needed (F8).
  - **The hold:** one Bash call holds the exclusive hold, the command and the release, with `-Minutes 30`, and `-NotQuietMinutes` and `-MaxWaitMinutes` below the call's timeout. A code of 96 to 99 is I7.
  - **Affinity:** all cores, as the adopted script sets them in its exclusive hold. The hold's own line names them, and the run facts carry that line.
  - **Job settings:** `CARGO_BUILD_JOBS` and `RUST_TEST_THREADS` are not set. `CARGO_PROFILE_RELEASE_DEBUG=false` is set.
  - Right after the run, the custodian copies the run's log (a file truncated at the run's start) and the artifact to a folder of the custodian's choosing. It records each copy's sha256 and size in bytes, `{{FIXTURE_SHA256}}`, the hold's lines, and the run's start and end. These are the run facts.
- **Number of timed runs: one.** A second run at A is made only if the first is void under I4, I6, I8 or I11. A code of 96 to 99 is not a run. No run is made to get derivable trials or a different figure.
- **The reviewer** reads the log, the artifact, the hashes, the run facts and each check's log. It does not repeat the timed run.
- **CI:** the branch changes a `.rs` file, so Governance CI runs on the pull request, and so do Product CI — Rust and `rust-fmt.yml`, as the slice-budgets form's F7 reads their triggers. Not re-read here; I1 covers it at dispatch. `verify-mutation` is in no workflow.
- **Not run:** the app, a port, an e2e suite, `kernel/tests/slice_budgets.rs`, `kernel/tests/indexed_budgets.rs`, a local `cargo test --workspace`, or any timed run beyond the one declared.

## §7. Declared values and ceilings

- **New constants,** each declared at its site with the quantity it bounds (ADR-010 rule 6):
  - `LINES_FEATURES` = 1_000_000 (the Lines row's features);
  - `LINES_MIN_VERTICES` = 2 and `LINES_MAX_VERTICES` = 18 (uniform, a mean of 10, so about 10M vertices in all);
  - `LINES_CELL_M` = 40.0 (the cell side in metres; the grid is 1000 × 1000, so 40 km square);
  - `LINES_SEED` = 0x5EED_2056_0000_0002 (the `FixtureSpec` default seed, reused and named).
- Carried unchanged from the slice harness: `CANCEL_TRIALS` = 30, `STREAM_RUNS` = 7, `SELECTIVITY_RUNS` = 3, `MEMORY_SAMPLE_MS` = 50, `RECV_DEADLINE` = 60 s, `TRACE_POLL` = 1 s, and the canary's iterations.
- **Size budget:** at most 1,300 changed lines, insertions plus deletions, over at most 1 file. Under OP2 (b): at most 1,360 over at most 2 files.
  - Counting: `git diff --numstat <merge-base>...<head> -- . ':!governance/forms/kernel/LINES-CLASS-BUDGET-MEASUREMENT-PREREGISTRATION.md' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'`, at a named commit, with the merge base read as `git merge-base origin/main <head>`.
  - An overrun is class 8, and this line is never edited to match.
- **Estimate:** `lines_budgets.rs` about 1,150 added. The slice harness is about 1,155 lines. The generator (H3) adds about 70, and the polygon fixture block and C:-only helper it replaces are about 40. Under OP2 (b), the section adds about 45. This form is about 420 lines.
- **Bounds:** the build 90 minutes; the timed run 30 minutes; `verify-quotes` 900 seconds; each other check 600 seconds; fmt 300 seconds; each wait `RECV_DEADLINE`.

## §8. Block-on-sight

1. Any change to `engine/**`, `protocol/**`, `kernel/src/**`, `frontends/**`, `kernel/tests/slice_budgets.rs`, `kernel/README.md`, `docs/08_Testing.md`, an ADR, a dependency, a manifest, the lockfile, a build flag or a workflow.
2. A copied piece (§2 item 1) that differs from its source other than as listed. Or a change to the budget, `CANCEL_TRIALS`, `pct`, the percentile carried, the NOT SCORED rule, the after-cancel gate or the resident bound.
3. A fixture whose spec differs from H3 and H4, or a run whose H5 did not hold.
4. A figure called first pixels, frame time, dropped frames, VRAM, picking or input latency, or a canvas figure of any kind.
5. A `docs/08` row, a verdict on one, or a performance claim, in the code, the artifact, the Results amendment, `kernel/RESULTS.md` or the PR body.
6. Any comparison, ratio or difference with another session's, section's, class's or harness's figure, or a throughput figure.
7. Under OP2 (b): an edit to an existing line of `kernel/RESULTS.md`, or a branch cut before `slice-budgets-verdict-section` merged.
8. A new product export, accessor, option, callback or test-only hook.
9. Round 25, item 2, by name: a §7 overrun not recorded as class 8, or §7 edited; a scope addition not recorded as class 9; a record that calls a `verify-mutation` run an observation; a test-text span on an unmerged branch pinned by hash at a branch commit.
10. A timed run reported valid that is void under I4, I6, I8 or I11, or more timed runs than §6 declares.
11. Holds and drives: an agent run outside a shared hold (fmt apart); the timed run outside the custodian's exclusive hold, or made by an agent; a worktree, target or fixture on C:; a build started with D: under its floor.
12. Record form: a line cite into `governance/DECISIONS-PENDING.md`; a hash reference at a branch commit; a bare self-line; a pin read as current; quotation marks around text not byte-identical to its named source; a correction round without its superseded index; a post-result amendment whose first line does not say so.
13. A squash or rebase merge.

## §9. Gates

- **Architect:**
  - §0's facts against the code at the merge base;
  - F3's reading of "for the working canvas", and §1's list of what the instrument cannot measure, against `docs/08`'s budgets and Measured list;
  - ADR-018 against H7 and H12;
  - ADR-010 rule 6 for §7's constants;
  - F9's hardware reading against ADV-2026-12-05-20 item 2;
  - docs/01 and docs/02, and the caller rule: nothing added to product code;
  - ADR-006: no operation and no class;
  - the posture, with the gate's three sentences;
  - §8, item by item.
- **Reviewer:**
  - the full diff, `origin/main...HEAD`, against H1 to H13, each copied piece against its source;
  - the run facts (I4, I8, I11) and the copies' hashes;
  - the Results amendment's byte-copies against the log and the artifact;
  - §7 recounted;
  - the script checks' logs;
  - CI at the head.
- **Suites, green before either build gate:** §6's worker runs at A, the custodian's run facts, and Governance CI and Product CI — Rust at the head.
- **Operator:** none. Nothing an operator can see changes.
- **Where and in what order:** §2 item 4. A worker pushes in a call of its own, and a stop pushes the branch as it stands.

## §10. Amendments (opens empty, append-only; classes 1 to 9; each correction round ends with a superseded index)
````

**Open points**
- OP1: this form measures only the data path. Does the node also ask for the working canvas's half (frame time, first pixels, VRAM, the partial view at `MAX_RESIDENT_VERTICES`)? That half would need `frontends/shell/e2e/residency-harness.mjs` and a declared visible subset, since `docs/08`'s Lines row defines none, so it would be a separate shell piece or a split of the node. This turns on the node's title in `governance/PLAN.yaml` and ADV-2026-12-05-21 item 1, first sub-point; the call is the advisor's, not lead-data's.
- OP2: where the figures go. (a) Only in this form's Results amendment, with one changed file; this is what I recommend, and it is what the first line counts. (b) Also a new dated section of `kernel/RESULTS.md` with no verdict: two files, and the branch is cut only after `slice-budgets-verdict-section` merges. This turns on ADV-2026-12-05-21 item 1, the "which files change" sub-point, and ADV-2026-12-05-20 item 3.

**Files read** (all under D:/wt/read-1205n)
- `kernel/README.md`: the Owner's index section, whole.
- `engine/README.md`: the Owner's index section, whole.
- `state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-21-...md`: whole.
- `state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-20-...md`: whole.
- `state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-22-...md`: whole.
- `state/directives/2026-10-07-round-63-and-64-rulings.md`: whole.
- `governance/PLAN.yaml`:
  - the `lines-class-budget-measurement` node, whole, plus the end of the node before it;
  - by search, the heads of `slice-budgets-owners-index` and `slice-budgets-verdict-section`.
- `governance/forms/engine/GEOMETRY-LINES-PREREGISTRATION.md`:
  - the header to the end of §1;
  - §2's cut table, "What later cuts keep" and the ADR-034 list;
  - the Shell and Viewer parts of §2;
  - the OPEN list and Amendment 1;
  - by search, the heading list.
- `docs/08_Testing.md`: the Performance budgets and Benchmark matrix parts (to the start of Regression corpus).
- `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md`:
  - the header, §0 and §1;
  - the start of §2 item 2;
  - the end of §2 item 3, and §2 items 4 to 6;
  - §3 to §9 and the head of §10;
  - Amendment 4 item 5;
  - by search, the headings and numbered items.
- `kernel/tests/slice_budgets.rs`:
  - the module doc through the constants and the head of the canary;
  - from the trace-pair block through the end of the selectivity cells;
  - the end-canary and the head of the artifact;
  - by search, the gates and `assert!`s.
- `engine/src/fixture.rs`:
  - from the end of `text_for` through the head of `FixtureFacts` (`FixtureSpec`, `GeometryMode`, `DeclaredTypes`, `IdentityMode`, `Default`);
  - from `write_geoparquet` through `generate`'s row loop to the attribute branch;
  - by search, its public items.
- By search only:
  - `engine/src/geoarrow.rs`, `engine/src/dataset.rs` and `engine/src/stream.rs`: the encoding variants;
  - `engine/tests/line_stream.rs`: its function names;
  - `engine/tests/line_corpus.rs`: its module doc and function names;
  - `frontends/canvas-probe/src/main.ts`: no match;
  - `kernel/Cargo.toml`: the dev-dependency line;
  - the read checkout's code folders, for frame-time strings (a file list).
- `frontends/shell/src/canvas/limits.ts`: the file's head to `MAX_RESIDENT_VERTICES`, and that constant's uses by search.
- `frontends/shell/e2e/residency-harness.mjs`: its head comment and imports.
- `frontends/shell/RESULTS.md`: by search, headings and lines naming lines (first 60 hits).
- `kernel/scripts/run-slice-probe.mjs`: its head doc, plus a search.
- `governance/AUTONOMY.md`: §21c, whole, plus a search for "21c".
- `.claude/agents/architect.md`: whole.
- `docs/PREREGISTRATION-TEMPLATE.md`: "The full form" through §9, and the Round 25 additions.

REPORT PATH: state/drafts/2026-12-05-lines-class-budget-measurement-form-lead-data-draft.md (not written by me; the custodian files this message)

No call was refused.
