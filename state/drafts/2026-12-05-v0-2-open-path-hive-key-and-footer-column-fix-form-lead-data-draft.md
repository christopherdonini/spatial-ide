*The lead-data's form draft for the v0.2 fix, the open path hive key and footer column. Its dispatch is noted at 2026-12-05T19:25:42Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-05T19:45:58Z (date -u, the hold note), with the harness's two-space indent removed (48144 bytes, sha256 dcf3be69ba63502995957cc24a733321ba728ad62085299a5f0b161fbf1231bc); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T19:25:35.362Z to 2026-12-05T19:40:11.064Z, the model claude-opus-5-5 only (227 records); tool_use items Read 143, Grep 157, Glob 15 as the script counts them over the records (the completion notice figure was not recorded in the hold note, so the counts stand as the script gives them); the script marks 16 Read and Grep calls that read files of the main checkout (the engine and kernel READMEs, the open-path form, the preregistration template and the architect definition), though its brief named only its two read checkouts; its own list of files read places them under a read checkout; the custodian recorded this at its return. No call refused. It is a draft for the advisor, not a gate verdict.*

---

V0.2 FIX FORM: FILES AS-IS 10 OF 13; NEEDS PR 377: no; OPEN POINTS: O1 trace.rs counted as-is; O2 the local whole runs where the PR's CI already runs them; O3 the regression run (what the store variable moves and what it does not; fixtures read from the main checkout); O4 item 85's comments cite files and a commit that are not in the branch's tree; O5 the "saved on main before the fix" wording; O6 Governance CI on a release base; O7 placeholders for the kernel suite's bound and D: free space; O8 PR 377's refusal stays absent from the branch (the human's call)

# Fix of PR 381 carried onto release/v0.2: full preregistration (lead-data draft)

## Header

- **Title.** The open path's hive-key and footer-column fix (PR 381, merge 3debf439), made as it applies on `release/v0.2`.
- **Authority.**
  - Node `v0-2-open-path-hive-key-and-footer-column-fix`: engine lane, kind (b), S1. The node is not yet on main.
  - ADV-2026-12-05-32 items 1 to 11, with ADV-2026-12-05-33 replacing the second bullet of item 6.
  - ADV-2026-12-05-37 item 6 (the audit's lead, checked in §0.2).
  - The human's approval of ADV-2026-12-03-29: `state/directives/2026-12-05-the-humans-second-message-adv-2026-12-03-29-and-adv-2026-12-05-14-approved.md`.
  - None of the three rulings is filed on main yet. They are cited by ruling and item.
- **Rule (00):** `<RULE_00: the custodian's>`.
- **Drafted by.**
  - Lead-data, by reading, on the custodian's brief.
  - Inputs: main at 3debf439 (D:/wt/read-1205s); `release/v0.2` at 7402b645 (D:/wt/read-1205r); the data folder D:/wt-data/v02fix-ld.
  - I ran nothing.
- **Pull request.**
  - Based on `release/v0.2`. The gate range is `origin/release/v0.2...HEAD` (ADV-2026-12-05-32 item 4).
  - Nothing is merged from main into it.
  - The pull request holds no record: no form, no gate report, no PLAN.yaml, CUSTODIAN-QUEUE, site/, state/ or DECISIONS-PENDING path (ADV-2026-12-05-32 item 2). Records stay on main.
- **Committed before any code**, on main, after the advisor has read this draft (ADV-2026-12-05-32 item 2).
- **Append-only once committed.** An amendment made after any outcome has been seen says so in its first line.

## §0 Disclosure: facts settled by reading

### §0.1 The thirteen files of 3debf439 on the branch

"As-is" means PR 381's hunk for the file applies on the branch with no change to its text.

| # | File | On the branch, compared with the fix's base e1eced01 | The branch's change |
|---|---|---|---|
| 1 | engine/src/dataset.rs | identical | as-is |
| 2 | engine/src/stream.rs | identical | as-is |
| 3 | engine/src/index.rs | identical | as-is |
| 4 | engine/src/layout.rs | identical | as-is |
| 5 | engine/src/trace.rs | differs only in the doc comment of `CANCELLATION_REQUESTED` (the branch lacks the base's cancel stamp-order wording and is one line shorter) | as-is: the fix's one-line change to `SQL_PREPARED`'s doc comment has identical context on the branch, one line earlier |
| 6 | engine/tests/admission_format_semantics.rs | identical | as-is |
| 7 | engine/tests/admission_property_campaign.rs | identical | as-is |
| 8 | engine/tests/b1_projection_hostile_names.rs | identical | as-is |
| 9 | engine/tests/covering_case_collision.rs | identical | as-is |
| 10 | engine/tests/read_parquet_file_only_scan.rs | new on both sides | as-is |
| 11 | engine/src/lod.rs | equals PR 377's pre-image: it has `column_index`, no `identity_file_index`, and no comment naming a folder, `k=v` or hive | **none** |
| 12 | engine/tests/lod_tier_builder.rs | equals PR 377's pre-image: no `identity_source`, `write_source_with_ids`, file-D test or `IdentityDeclaration` import | **adapted** (§2.3) |
| 13 | KNOWN-LIMITATIONS.md | has no item 85 (that came with PR 378) | **the whole item inserted** (§2.4) |

- **lod.rs, why no change.** The fix's only lod.rs hunk rewrites `identity_file_index`'s doc comment. That function is not on the branch.
- **lod_tier_builder.rs, why adapted.** Three of the fix's hunks remove file D from PR 377's test `an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written`, which the branch does not have. The fourth adds T-D and T-REWRITE.
  - T-D is carried, rebuilt on the branch's own `write_source`.
  - T-REWRITE is **not** carried. It pins PR 377's arm of `identity_file_index` and its detail, which the branch lacks (§0.2).
- **KNOWN-LIMITATIONS, why the whole item.** PR 381's hunk edits lines that PR 378 added.
- **The engine APIs the carried tests call exist on the branch.**
  - Re-exported from engine/src/lib.rs: `Dataset`, `CancelToken`, `EngineError`, `PoolConfig`, `Bbox`, `ViewportQuery`, `BatchStream`, `IdUniqueness`, `IdentityDeclaration`.
  - In engine/src/stream.rs: `Dataset::resolve_projection`, `stream_projected_with_cancel`, `stream_for_publish`, `ViewportQuery::all`.
  - In engine/src/dataset.rs: `Dataset::file_schema`.
  - Elsewhere: `spatial_engine::wkb::encode_polygon`, and `parquet` as an ordinary dependency in engine/Cargo.toml.
  - Whether everything compiles is R1's question, not this read's.

### §0.2 PR 377 and PR 378 (the audit's lead, ADV-2026-12-05-37 item 6)

- **The lead holds as text, not as substance.**
  - The fix's hunks for lod.rs and lod_tier_builder.rs have PR 377's context.
  - Its KNOWN-LIMITATIONS hunk edits PR 378's item 85.
  - So PR 381's diff does not apply on the branch as a patch.
- **The fix does not need PR 377.**
  - The option, the alignment check and the tests do not depend on the tier builder.
  - With the fix, a declared identity named after a folder's key is refused at the open, as `IdentityUnusable` with the detail "the file has no such column" (`admit_identity`'s declared arm, the same on the branch). That is T-D.
  - So the branch's `write_tier` lookup by name (`column_index`) is never reached for that case.
- **What stays on the branch, untouched by this piece:**
  - PR 377's own fault: DuckDB renames names that collide by case, and `column_index` looks the bound name up by name.
  - A source rewritten after its open is refused `Source` by `column_index` with its own detail ("column `<name>` is not in the source schema", paraphrased from its format string), not with PR 377's detail.
  - Whether PR 377 goes into v0.2 is the human's (ADV-2026-12-05-32 item 11).

### §0.3 Which workflows run for a pull request against release/v0.2

Read from the branch's own workflow files, since a pull request runs the workflow files of its merge ref (the architect's read of 2026-11-26, `state/consults/2026-11-26-release-v0-2-what-assumes-main-scripts-hooks-workflows-architect-read.md`, its table rows 1 to 8).

**Run** (each has a `pull_request` trigger with no branch filter, and this PR's paths `engine/**/*.rs` and `KNOWN-LIMITATIONS.md` match):
- product-ci-rust.yml. `cargo build --workspace --tests --locked` and `cargo test --workspace --locked` on windows-2022, ubuntu-24.04 and macos-latest. The workspace members include engine and kernel, so CI runs the engine's and the kernel's ordinary suites. Ignored tests do not run.
- product-ci-shell.yml (engine/** and kernel/** are in its paths).
- governance-ci.yml (its paths include `**/*.rs`).
- rust-fmt.yml.
- dco.yml.
- exposure-scan.yml (its base is the release tip).
- ported-notices.yml.

**Do not run:** product-ci-viewer.yml (viewer paths only); pages.yml (push to main); release-artifacts.yml and tauri-build.yml (tags and dispatch); the adr-003 spike workflows (spike paths).

**What therefore runs on this machine:**
- R1 to R4 (§6) as the reviewer's own reds and greens: the mutations need a local build anyway.
- R6, the app run, if the advisor finds §6.2 enough. No CI job runs the app's e2e suites.
- ADV-2026-12-05-32 item 8 asks for the engine's and kernel's whole suites "where the pull request's own CI does not run them". CI does run them on three systems (O2).

### §0.4 Pointers in the branch's engine/README.md (the human's C1)

The fix changes no pointer's target in the branch's Owner's index.
- **Open and admission row.** Its pinned tests in covering_case_collision.rs and admission_format_semantics.rs are not changed by the fix. The fix adds tests beside them, and changes CC-6, which is not pinned.
- **LOD row.** Its three pinned refusal tests in lod_tier_builder.rs are unchanged. T-D is added after them.
- **Producer trace row.** `SQL_PREPARED` is not pinned there; only its doc comment changes.
- **Other lists.** "Declared limits" does not list item 85 (main's does not either). The preregistration list gains nothing, because the form stays on main.
- `Dataset::open_cancellable` and `Dataset::stream_with_cancel` still point at the same items.

### §0.5 Other disclosures

- **A shared fixture outside the checkout.** On Windows the engine tests read the 100k polygons fixture by an absolute path into the main checkout's target (engine/tests/common/mod.rs, `POLYGONS_100K`), and may regenerate it, as the fix's own runs did (the fix's build-gate reviewer report at 4a099740, note 4).
- **No pass/fail or measured figure is claimed here.** Durations and space below are taken from filed reports and named as such.

## §1 What this may and may not claim

- **May claim:** the engine on `release/v0.2` reads a user's file with `hive_partitioning = 0` through one function, and refuses an open whose schema probe and footer list different numbers of columns.
- **Claims nothing about:**
  - performance or docs/08;
  - a wire change (none is made);
  - the tier builder's handling of names that collide by case (PR 377's, absent).
- **No new user-visible string.** KNOWN-LIMITATIONS item 85 is the advisor's words as main has them (ADV-2026-12-05-32 item 6; ADV-2026-12-05-33 item 2).
- **No ADR is amended.**

## §2 The change

- **§2.1 engine/src (as-is from 3debf439).**
  - `read_parquet_file_only(arg)` in dataset.rs, `pub(crate)`. Statements S1 to S5 take their FROM from it, as do S6 (index.rs), S7 and S8 (layout.rs).
  - `check_names_align` changes from `m < n` to `m != n`, under `InternalInconsistency`, with the detail unchanged.
  - The fix's comment edits in stream.rs and trace.rs. No change to `CONFIGURE_SQL` or to the `parquet_*` statements.
- **§2.2 engine/tests (as-is).**
  - admission_format_semantics.rs, admission_property_campaign.rs (the oracle's FROM rule), b1_projection_hostile_names.rs and covering_case_collision.rs.
  - read_parquet_file_only_scan.rs (T-SCAN).
  - The SQL-TEXT tests and T-ALIGN in the test modules of stream.rs and dataset.rs.
- **§2.3 engine/tests/lod_tier_builder.rs (adapted).**
  - Two imports are added: `use spatial_engine::identity::IdentityDeclaration;` and `use spatial_engine::PoolConfig;`.
  - One test is appended after `the_second_run_half_of_the_two_runs_test`. Drafted text follows.
  - It carries the ignore attribute the branch's tier tests carry, byte for byte. The timestamp string is the same one main's T-D passes.
  - The 23 circles and the `id` column reproduce main's `identity_source(..., &[("id", 0)])` bytes through the branch's own `write_source`.

```
// T-D (open-path-hive-key-and-footer-column-alignment, carried to release/v0.2): a `year=2024`
// folder adds no `year` column, so a declared identity `year` names a column the file lacks and is
// refused at the open. RECORDED MUTATION: the option removed from the one function in
// `engine/src/dataset.rs` → the open succeeds and this test fails.
#[test]
#[cfg_attr(not(windows), ignore = <the branch's tier-test ignore text, byte for byte>)]
fn a_declared_identity_named_like_a_folders_key_is_refused_at_open_as_a_column_the_file_lacks() {
    let d = scratch_dir("lod-id-D").join("year=2024").join("source.parquet");
    let rings: Vec<(u64, Vec<Vec<[f64; 2]>>)> = (0..23)
        .map(|i| (i, dense_circle(2_600_000.0 + i as f64 * 47.0, 1_200_000.0, 22.0, 144)))
        .collect();
    write_source(&d, &geo_key(&lv95_definition()), &rings);
    let skip = IdentityDeclaration {
        skip_uniqueness_check: true,
        ..IdentityDeclaration::new("year", "test", <main's T-D timestamp>)
    };
    let cancel = CancelToken::new();
    match Dataset::open_cancellable(&d, None, Some(skip), &cancel, PoolConfig::default()) {
        Err(EngineError::IdentityUnusable { detail, .. }) => {
            assert!(detail.contains("no such column"), "{detail}")
        }
        Err(other) => panic!("expected engine.identity_unusable, got {other}"),
        Ok(_) => panic!("a declared identity named after a folder's key opened"),
    }
}
```

- **§2.4 KNOWN-LIMITATIONS.md.**
  - **What goes in.** The nine lines of item 85 as main has them at 3debf439 (before PR 382), byte-copied below.
  - **Where.** After the branch's blank line that follows the comment of the paragraph found 2026-11-16, and before the heading "On main since v0.1.0 — not in any release yet".
  - Main's column-0 comment line goes with it. No other line of the file changes, and no line about other items is added (ADV-2026-12-05-33 item 2).
  - **The place reads as on main** (ADV-2026-12-05-33 item 3). On both, in order: item 44's column-0 comment, item 44, its comment, a blank, the 2026-11-16 paragraph, its comment, a blank, then the heading. On main item 85 stands between that blank and the heading.
  - The branch's file differs from main elsewhere (item 67's text, for one), not at this place. Its title reads "Known limitations — Spatial IDE v0.1.0".
  - **Clauses checked against the branch's code; none is changed.**
    - Reopen: `DatasetRef::check` (kernel/src/dataset_ref.rs) compares only the observation and the admission claims.
    - Saved identity: `host_minted_identity_declaration` (kernel/src/skp.rs) sets `skip_uniqueness_check` false.
    - Refusal codes: `error_of` and `filter_error_of` with `FilterError::UnknownColumn` (kernel/src/skp.rs), and its Display in engine/src/predicate.rs.
    - Shell: FilterPanel's "Applied:" display; `DEFAULT_RESIDENCY_ARM` "candidate"; `ENGINE_REFUSAL_NOTICE`; `colourByNotRestoredNotice`; `reopenApply`, the same as on main; `onCameraChange`'s no-frame arm.
    - Kernel: `Projects::open_project` reaches `open_under`, and `open_engine_stream` and `run_inner` exist.
    - The way out: `handleViewportChange` and `reissueUnrestricted`.
    - Differences from main that change no clause:
      - openProject.ts: main adds a close when describe fails.
      - candidateArmSession.ts: main adds `untiledLookGeneration`, a race inside one round trip.
    - Tier builder: no visible sentence names it. Its one mention is T-D's name in the comment, and T-D keeps that name on the branch.
    - The test-backed clauses hold once §2.2 and §2.3 land.
  - O4 and O5 are open points on clauses kept as main has them.

The nine lines, byte-copied from KNOWN-LIMITATIONS.md at 3debf439, verbatim. The ninth line is blank.

```
<!-- A line at column 0, so that item 85 starts its own list and renders as 85 (as for item 42, PR #215 gate 1, D-2). -->
85. **A file in a folder named `<name>=<value>`, where `<name>` is one of the file's column names, is read as if every row held `<value>` in that column.**
    When a folder on the path of the file you open is named `<name>=<value>` and the file holds a column called `<name>`, every row of that column is read as `<value>`, not as what the file holds there. Where the file still opens, nothing says so. A folder named `ZONE=folder` does this to a column named `zone`, as one named `zone=folder` does; other differences in the case of the letters have not been tried. It happens when that folder is the one the file is in, and when it is the folder that one is in; a folder further up has not been tried. A file in a folder named `id=7` whose `id` column holds a different number in each row is refused when it is opened, as `engine.identity_unusable`, saying that its rows *"carry only 1 distinct values, so at least two features share an identity"*. A file in a folder named `geometry=a` whose geometry column is `geometry` is refused when it is opened, as `engine.source`, with the text *"geometry column `geometry` is Utf8; WKB must be a binary column"*, though the file holds its WKB in a binary column. This version shows and publishes the values of no column other than `id` and the geometry (item 4). A filter that names such a column is, by the code, applied to the folder's value and not to the file's; this has not been tried. What this version does with a `covering.bbox` whose column is named by such a folder has not been tried. To open such a file, copy or move it into a folder whose name has no `=` and which is inside no folder whose name has one, and open it from there.
    *Found 2026-12-03 by a probe of the engine on `main`; true of v0.1.0 by reading its code, and not reproduced in the v0.1.0 installer.*
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-03-15 on lead-data's draft (state/drafts/2026-12-03-open-path-hive-key-known-limitations-item-lead-data-draft.md) under ADV-2026-12-03-13 item 8 (state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-13-the-open-paths-fault-is-s1-full-form-placed-first-the-shape-is-the-advisors-after-the-route-read.md), ahead of the fix; the fix's piece (PLAN node open-path-hive-key-and-footer-column-alignment) left the heading and this paragraph as they were and rewrote the paragraph on main below (ADV-2026-12-03-27). Evidence: the probe's two reports, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-tester-report.md (fixtures T1 to T5 and their plain controls) and state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-2-tester-report.md ((b), the key folder above the file's own folder; (c), a declared identity), both run through Dataset::open_cancellable and the engine's canvas and publish streams on main at 9770826330b7ed72539641bb4b0f69a70e7996c5 with DuckDB v1.5.5; the architect's read, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-architect-read.md; the probe's third part, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md. At the v0.1.0 tag (b391e43622056324c56d35cc33065305140a8415), by symbol: open_inner in engine/src/dataset.rs checks only that the path is a file, then probe_schema reads SELECT * FROM read_parquet(?) LIMIT 0, check_geometry_column refuses a non-binary geometry column with the detail quoted above, and admit_identity's uniqueness scan reads FROM read_parquet and refuses with the detail quoted above; build_sql in engine/src/stream.rs reads FROM read_parquet(?) and puts a filter's text into that statement's WHERE clause; none of them sets hive_partitioning, and CONFIGURE_SQL in engine/src/pool.rs sets only enable_geoparquet_conversion; Cargo.lock pins duckdb and libduckdb-sys 1.10505.0 at the tag as on main; EngineError's Display for Source and for IdentityUnusable in engine/src/error.rs; error_of in kernel/src/skp.rs gives the codes engine.source and engine.identity_unusable with that Display as the message, and formatRefusal in frontends/shell/src/admission/formatRefusal.ts shows the message as it came; style_attributes in frontends/shell/src-tauri/src/publish.rs publishes a column only for a style's match, which v0.1.0's style never has (item 4). Not covered: the kernel's open_under, the SKP wire and the app were not run, on main or at the tag, and nothing was run at the tag; a key folder further up than the folder the file's folder is in; a folder value that changes the column's type; a one-row file in a folder named id=<n>; an id folder whose value is not a whole number; a filter that names such a column was not run, and the sentence on it rests on build_sql alone; what v0.1.0 does with a covering under such a name. -->

    **On `main` (not the v0.1.0 artifact above).** Since the fix (PLAN node `open-path-hive-key-and-footer-column-alignment`), a folder named `<name>=<value>` on the path of the file you open adds no column and replaces no value: the file's columns read what the file holds. The engine's tests show this for a folder named `zone=folder` and for one named `ZONE=folder` as the folder the file is in, and for `zone=folder` as the folder that one is in; for a folder further up, and for other differences in the case of the letters, it has not been tried and rests on the code. The two files the paragraph above names as refused open: the one in `id=7` with its own `id` values as the features' identities, and the one in `geometry=a` with its own geometry. A `covering.bbox` whose column is named by such a folder is kept. A filter that names such a column is, by the code, applied to the file's values; this has not been tried. What you lose: a folder whose name is none of the file's columns no longer adds one, so a file in a folder named `year=2024` that holds no `year` column opens with its own columns alone. An identity declared at the open on such a name is refused, as `engine.identity_unusable`, saying *"the file has no such column"*. A project saved on `main` before the fix whose workspace names a column that came only from such a folder reopens as follows. If a saved filter, or an enabled filter card, names that column, the project opens with no notice about the column and the filter panel shows the saved filter as *"Applied:"*, but the first request for data is refused, as `skp.filter_unknown_column`, and the map's refusal strip says *"refused: `<column>` is not a column this dataset carries"*. The map draws nothing and the strip shows once: a pan or a zoom asks for no data, so after Dismiss the map stays empty while the panel still says *"Applied:"*. To get out, clear the filter or apply one that does not name the column in the filter panel, or change the cards so that no enabled card names it; the map then fills. Doing so does not remove the strip; Dismiss does. A saved card that names the column and is not enabled is refused at the card when you enable it. A saved Colour by on the column is not restored; a notice says so, and the rest of the saved style is applied. A saved identity declared on the column keeps the project from opening: the open is refused, as `engine.identity_unusable`, with a notice that begins *"The project was not opened in this window."* Such a project could be saved only from a file of one row or of none. By the code, a project saved on `main` before the fix from a file whose own column is named by such a folder reopens with that column reading the file's own values, not the folder's value the app read when the project was saved, and the reopen does not say so; what a saved filter or a saved Colour by on that column then shows has not been traced. A bundle exported on `main` before the fix is not changed by it: where it carries the folder's value in such a column, it still does, and has to be exported again to carry the file's. These facts come from the engine's tests, from a probe of the engine's read and from the code; the app was not run on such a file, and the reopen of a saved project was traced by reading the code, not run.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-03-27 on lead-data's draft (state/drafts/2026-12-03-open-path-hive-key-and-footer-column-alignment-known-limitations-item-85-revision-lead-data-draft.md) under ADV-2026-12-03-18 item 16; it replaces the paragraph that ADV-2026-12-03-15 ruled ahead of the fix. Where the code does this at a0bbab206ca288fd29d1f419e07797295cf479d9, by symbol: read_parquet_file_only in engine/src/dataset.rs spells the read with hive_partitioning = 0, and the test the_engine_source_reads_a_users_file_through_one_spelling in engine/tests/read_parquet_file_only_scan.rs scans the engine's sources, outside comment lines and test modules, for a read_parquet statement spelled anywhere else; its product callers are probe_schema (the Arrow export and the DESCRIBE), covering_sample, admit_identity's identity scan, and Dataset::build_sql in engine/src/stream.rs, which builds the statement of stream_with_cancel and stream_projected_with_cancel (open_engine_stream in kernel/src/lib.rs) and of stream_for_publish (run_inner in kernel/src/publish/mod.rs) and puts a filter's text into its WHERE clause; check_names_align in engine/src/dataset.rs refuses an open whose schema probe and footer list different numbers of columns, in either direction; the describe payload's schema in kernel/src/skp.rs is Dataset::file_schema's fields; admit_identity's declared arm refuses a column the file lacks with the detail quoted above, and error_of in kernel/src/skp.rs gives it the code engine.identity_unusable. The reopen, as the saved-project rows of §5 of governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md give it, as its Amendment 2 completes them, in the default residency arm (DEFAULT_RESIDENCY_ARM in frontends/shell/src/residency/residencyArm.ts), the one a plain build ships: Projects::open_project in kernel/src/project/mod.rs reopens through SkpHost::open_under with the saved admission; DatasetRef::check in kernel/src/dataset_ref.rs compares only the file's observation and the admission claims; reopenApply in frontends/shell/src/project/openProject.ts applies the saved filter and cards as saved, and gives Colour by's notice (colourByNotRestoredNotice in frontends/shell/src/project/reopenNotices.ts) through readStyleDocument; FilterPanel in frontends/shell/src/filter/FilterPanel.tsx shows the applied filter; FilterError::UnknownColumn's Display in engine/src/predicate.rs and filter_error_of in kernel/src/skp.rs give the strip's message and code; onCameraChange's no-frame arm in frontends/shell/src/streaming/tileViewportStreamManager.ts, and handleViewportChange and reissueUnrestricted in frontends/shell/src/residency/candidateArmSession.ts, give the one showing and the way out; host_minted_identity_declaration in kernel/src/skp.rs passes a saved identity with its uniqueness checked, and ENGINE_REFUSAL_NOTICE in frontends/shell/src/project/reopenNotices.ts is shown beside an engine refusal at a reopen. The baseline arm, reached only by the dev-gated setResidencyArm, shows the strip again at each settled pan or zoom (the same rows). Pinned by, at a0bbab20: in engine/tests/b1_projection_hostile_names.rs, a_column_named_like_a_folders_key_reads_the_files_own_values, a_column_named_like_a_folders_key_in_another_case_reads_the_files_own_values, a_key_folder_above_the_files_parent_replaces_no_value and a_declared_identity_beside_a_column_named_like_a_folders_key_reads_the_files_own_values; in engine/tests/covering_case_collision.rs, an_id_column_named_like_a_folders_key_is_verified_over_the_files_own_ids, a_geometry_column_named_like_a_folders_key_reads_the_files_own_wkb, a_bbox_column_named_like_a_folders_key_keeps_the_covering_and_reads_the_files_own_rows and a_file_under_a_key_value_folder_opens_with_its_covering_kept; in engine/tests/admission_format_semantics.rs, a_key_folder_named_like_the_covering_leaves_the_sample_level_reading_the_files_own_bbox; in engine/tests/lod_tier_builder.rs, a_declared_identity_named_like_a_folders_key_is_refused_at_open_as_a_column_the_file_lacks; in engine/src/dataset.rs's test module, the_footer_and_the_schema_probe_must_agree_on_the_column_count. The probe of the engine's read: state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md (hive_partitioning = false) and state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md (hive_partitioning = 0, the spelling the code takes), each over T1 to T5, CC-6's fixture and the deeper folder, on a connection configured as the engine's. The reopen's trace: the form's Amendment 2, change 29, and state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md. The exported bundle: before the fix the engine's publish stream read the folder's value (the probe's first report, named in the comment above), and a published bundle is static (the form's §5). The reopen that does not say the values changed: DatasetRef::check, above. Not covered: a key folder further up than the folder the file's folder is in, and a difference of letter case other than ZONE for zone, were not tried and rest on the code; a filter naming such a column was not run; the app was not run on such a file; the reopen of a saved project was not run, and no test pins its refused first look; the open of a file with no row was read and not run (the form's Amendment 2, change 28); what a saved filter or a saved Colour by on a column the file holds shows after the reopen was not traced, nor was a folder value that changed the column's type before the fix; the Table tab's own refusal block is in the form's row and not in the text above; a saved filter naming a column the file lost or renamed since the save belongs to the PLAN node shell-filter-panel-says-applied-after-a-refused-reopen (ADV-2026-12-03-24 item 3). -->

```

- **§2.5 Portability.** As the fix's form: no OS-dependent feature is added. T-D keeps the not-Windows ignore that the branch's tier tests carry.

## §3 Fixtures: predicted outcomes

The fix's §3/§4 fixtures, unchanged: T1 to T5, T-DEEP, T-DECL, T5s, CC-6. Each is written by its test under that test's own folder.
- **T-D's fixture.** `write_source` at `lod-id-D/year=2024/source.parquet`, with columns id, bbox and geometry.
  - Predicted: the open is refused `IdentityUnusable`, its detail holding "no such column".

## §4 Tests and mutations

**Tests carried as is:**
- T-ALIGN `the_footer_and_the_schema_probe_must_agree_on_the_column_count` (dataset.rs test module).
- SQL-TEXT, the stream.rs test-module expectations.
- T1 `a_column_named_like_a_folders_key_reads_the_files_own_values`.
- T2 `..._in_another_case_reads_the_files_own_values`.
- T-DEEP `a_key_folder_above_the_files_parent_replaces_no_value`.
- T-DECL `a_declared_identity_beside_a_column_named_like_a_folders_key_reads_the_files_own_values`.
- T3 `an_id_column_named_like_a_folders_key_is_verified_over_the_files_own_ids`.
- T4 `a_geometry_column_named_like_a_folders_key_reads_the_files_own_wkb`.
- T5 `a_bbox_column_named_like_a_folders_key_keeps_the_covering_and_reads_the_files_own_rows`.
- CC-6 `a_file_under_a_key_value_folder_opens_with_its_covering_kept` (changed).
- T5s `a_key_folder_named_like_the_covering_leaves_the_sample_level_reading_the_files_own_bbox`.
- The campaign's oracle FROM rule.
- T-SCAN `the_engine_source_reads_a_users_file_through_one_spelling`.

**Adapted:** T-D (§2.3). **Not carried:** T-REWRITE.

**Mutations observed again at the head** (applied, the named test run, the failure recorded by name with the commit, then reverted):

| Id | Mutation | Red by name | Owed? |
|---|---|---|---|
| M6 | the option removed from `read_parquet_file_only` | T1 to T5, T-DEEP, T-DECL, T5s, CC-6, T-D, T-SCAN | **owed** (ADV-2026-12-05-32 item 7) |
| M8 | S6 (`SpatialIndex::build_observed`), or S7 or S8, spelled inline without the option | T-SCAN only | **owed** (ADV-2026-12-05-32 item 7) |
| M1 to M5, M7 | as the fix's §4 table | as there | the reviewer's choice; the code is identical to the fix's base |
| M9 | retired in the fix | none | no |
| M10, M11 | `identity_file_index`'s arms (PR 377) | T-REWRITE | no target on the branch; dropped |

- **T-SCAN on the branch, by reading.** Every `read_parquet(` line under the branch's engine/src is one of these:
  - S1 to S8;
  - a comment line (dataset.rs, layout.rs, stream.rs, trace.rs);
  - a line inside a column-0 `#[cfg(test)]` `mod tests` block (dataset.rs, pool.rs, stream.rs).
- **Predicted at the head:** exactly one counted line, in dataset.rs, holding `hive_partitioning = 0`.

## §5 Predictions, unchanged, invalidators

**Predictions** (a wrong one is a result):
- The engine and kernel test targets compile at the head.
- The engine suite and the kernel suite are green on Windows.
- T-SCAN counts exactly one line.
- M6 and M8 turn red exactly the tests named in §4.
- KNOWN-LIMITATIONS renders item 85 as 85, in its own list.
- §0.3's workflows run, and the others do not.

**Declared unchanged:**
- kernel/src, protocol/, frontends/, renderer/, capabilities/, docs/;
- every Cargo manifest and the lockfile;
- engine/src/lod.rs;
- every KNOWN-LIMITATIONS line but the nine;
- the Owner's index.

**Invalidators** (each stops the piece, and the report goes to the advisor):
- A carried test does not compile on the branch because it needs an item of main the branch lacks.
- T-SCAN counts a line that §4 does not list.
- `release/v0.2` moves past 7402b645 before dispatch: §0 is read again.
- The human names another change of main for v0.2.
- §6.2's preconditions fail.

**Falsification:** the branch's `admit_identity` declared arm or `check_names_align` is found to differ from the fix's base.

## §6 Instruments and runs

All are assertions (typed outcomes, counts by name). There are no measurements.

**§6.1 Runs.**
- Each runs in a shared hold.
- The checkout and CARGO_TARGET_DIR are the piece's own, on D:. TMP and TEMP sit on the same volume.
- Nobody reads, builds in or changes the human's sitting folder (ADV-2026-12-05-32 item 8).
- A run that reaches its bound is stopped and reported as it fell. No bound is raised without the advisor's word.

| Id | Run | Bound | Filed time it rests on |
|---|---|---|---|
| R1 | engine and kernel test build, `--no-run`, fresh target | 30 min | the engine's test build: cargo's "Finished ... 12m 58s" in `state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-build-worker-report.md` (R1). The kernel's share is an estimate |
| R2 | red first: §4's test files on the branch tip with the tests applied and the code not | 15 min | the R2 row of `state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-build-gate-at-4a099740-reviewer.md` (about 10 minutes from its start and end) |
| R3e | the engine suite, whole, at the head | 30 min | that report's R3e row (about 17 minutes) |
| R3k | the kernel suite, whole, at the head | `<R3K_BOUND>`, proposed 30 min (estimate) | no filed time for the whole kernel suite was read. That report's R3k row covers two files only (about 8 minutes) |
| R4 | M6, then M8, one at a time with the incremental build | M6 15 min; M8 5 min | that report's M6 row (about 9 minutes) and M8 row (under a minute) |
| R6p | `npm ci` in frontends/shell and renderer/bundle-viewer, then the shell's build | 20 min | `state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-r6-regression-at-4a099740-tester-report.md`, R6p table (under a minute each) |
| R6 | `npm run e2e:regression`, once, at the head, on port 5180, with one warm-up launch allowed on a fresh target, while the human's app is closed; only if §6.2 is accepted | 45 min from the first launch | the same report: the debug build in the suite's launch ("12m 59s") and the run (about 7.5 minutes) |

**Space on D:.**
- Free before dispatch: `<D_FREE_MB_BEFORE>`.
- The filed drops:
  - about 6058 MB for the engine's test build (the build worker report's df, before and after);
  - about 7018 MB for the shell's debug build (the R6 report's df table, after R6p and after the build);
  - about 7378 MB over the whole R6 report, start to end.
- The kernel's test build is an estimate: `<KERNEL_TEST_BUILD_MB>`.
- Required: `<D_FREE_MB_BEFORE>` minus the sum stays above 30720 MB at every boundary. The tester takes df before and after each run.

**§6.2 What the app's store follows on the branch (ADV-2026-12-05-32 item 8).**
- **What the variables move.** In the branch's code, all of these come from `LOCALAPPDATA`, read by `std::env::var_os` through `spatial_engine::app_dirs` (`user_data_dir`, `tier_cache_dir`). An empty or relative value counts as unset.
  - Projects: `project::store::projects_root`, the data directory joined with spatial-ide\projects.
  - Session history: `session_history::default_root`, the data directory joined with spatial-ide\sessions.
  - The audit log: `permission::audit::log::resolve_log_path`, which reads `SPATIAL_IDE_AUDIT_LOG` first, then the data directory.
  - The LOD tier cache.
  - The shell's `setup` builds its recorder and its `Projects` over `default_root()` and `projects_root()` (frontends/shell/src-tauri/src/lib.rs).
- **How the environment reaches the app.**
  - The branch's harness (frontends/shell/e2e/lib.mjs, `attachOrLaunch`) spawns `npx tauri dev --config <overlay>` with `env: process.env`. So a `LOCALAPPDATA` set in the run's command reaches `tauri dev`.
  - The last link, from `tauri dev` to the app process, is the Tauri CLI's, not the branch's code. Main's scratch store relies on the same link: main's lib.mjs passes `launchEnv()` to the same `npx tauri dev` spawn, and main's e2e README section "The store of a launched app (scratch store)" describes the result. The fix's R6 ran that way.
- **The run's environment.** `LOCALAPPDATA` set to a fresh, empty folder whose last name begins `spatial-`, under the piece's data folder on D:. `SPATIAL_IDE_AUDIT_LOG` left unset, so the audit log follows that folder.
- **Not moved, by main's e2e README (paraphrase).**
  - The app's session log: Tauri's `app_log_dir()` resolves the folder through `SHGetKnownFolderPath`, which does not read the variable. So it is written under `<profile>\AppData\Local\dev.spatialide.shell\logs`, as on every e2e run on main.
  - The WebView2 profile folder: not read, and so not shown either way.
- **The branch's own differences from main.**
  - The branch's suite reads the session log from its own `process.env.LOCALAPPDATA` (regression.mjs, `newestSessionLogPath`). With the variable set for the whole command, it finds no log. The FIND' summary then carries the text below (verbatim from regression.mjs). By the code this is a note in the observed text, not an assertion.

```
session log unreachable (LOCALAPPDATA unset or no log yet) -- per-tile mint outcome not evaluated
```

  - The branch's `attachOrLaunch` attaches to any app already on the CDP port, with no store check. Precondition: nothing listens on the CDP port (default 9223) or on 5180 before the run, or the run stops.
  - The suite reads its fixtures by absolute path from the main checkout's target (`FIXTURE_100K` and the others in regression.mjs, under C:\dev\spatial-ide\target\fixtures\manual-walkthrough), read-only. They are whatever main's generator last wrote. This draft cannot say they match the branch's generator.
- **What could stand in, if §6.2 is not accepted:** no app run. R3e and R3k, plus the PR's own Product CI shell job, which runs typecheck, build, vitest and cargo test for the shell crate and starts no app.

## §7 Ceilings (§21c: insertions plus deletions, tests and comments included)

- **Counting command:** `git diff --numstat origin/release/v0.2...HEAD`.
- **Files changed:** 12. engine/src/lod.rs drops out.
- **Estimate**, derived from the fix's 701 lines over 13 files (the fix form's Amendment 5) and its diff:
  - KNOWN-LIMITATIONS: minus 6, plus 9.
  - lod.rs: minus 13.
  - lod_tier_builder.rs: minus 82, plus about 40 for T-D and two imports.
  - Result: **about 649** (an estimate).
- **Ceiling:** 800. That is over 150 lines and 8 files, so this is the full form.
- An overrun is filed as class 8.

## §8 Block on sight

1. Any `read_parquet` statement under engine/src, outside comments and `#[cfg(test)]` modules, that does not take its text from `read_parquet_file_only`.
2. A change to a `parquet_schema`, `parquet_kv_metadata` or `parquet_metadata` statement, or to `CONFIGURE_SQL`.
3. A new public item, or `read_parquet_file_only` wider than `pub(crate)`.
4. `check_names_align` accepting unequal counts, refusing under any error but `InternalInconsistency`, or with a changed detail.
5. A carried open that does not go through `Dataset::open_cancellable`, or a successful key-folder open not read by both the projected read and the publish read.
6. Any change under kernel/src, protocol/, frontends/, renderer/, capabilities/ or docs/, to engine/src/lod.rs, to a Cargo manifest or to the lockfile.
7. Any new operator-facing string.
8. Any KNOWN-LIMITATIONS line other than the nine of §2.4, or any of them not byte-equal to main's at 3debf439.
9. An oracle change beyond the fix's.
10. T-REWRITE, `identity_file_index` or any other part of PR 377 or PR 378 brought in.
11. A merge of main into the pull request, a commit of main cherry-picked beyond §2, or a record path in the pull request.
12. A gate range other than `origin/release/v0.2...HEAD`.
13. The human's sitting folder read, built in or changed. An app started on the branch without §6.2 accepted, or while anything listens on the CDP port or on 5180.
14. A bound raised, or a heavy run repeated, without the advisor's word. A run outside a shared hold.
15. A ceiling overrun not filed as class 8.

## §9 Gates and posture

- **Architect:** the form gate, then the build gate. The form gate confirms R6's suite or names another, and says whether §6.2 meets ADV-2026-12-05-32 item 8. That last call is the advisor's to accept.
- **Reviewer:** R1 to R4 within their bounds, recording each named red, and M6 and M8 observed at the head.
- **Suites:** the PR's own CI (§0.3), read before the merge check. R6, if accepted, runs once at the head before the merge check.
- **Posture (ADV-2026-11-29-06 item 2).** Each gate says, for each of the following, "changes nothing", "changes" (with what) or "cannot say":
  - (a) what docs/09 covers, read whole on the branch;
  - (b) how the data plane admits a consumer (ADR-019, ADR-020);
  - (c) the app's commands and capabilities/.
- **Sentence (a)** speaks in so many words to the FROM of the statement a filter is composed into, and to the campaign oracle's rule for that shape (ADV-2026-12-03-18 item 15, as in the fix's form). "Changes" or "cannot say" there brings the piece to the human.
- **The merge is the advisor's**, by a merge commit. The advisor reads the pull request's title and branch name for a profile path (ADV-2026-12-05-32 item 9).
- **After the merge** the custodian names the sitting script's steps that open a file (ADV-2026-12-05-32 item 10).

## §10 Amendments: opens empty, append-only

## Open points

- **O1.** FILES AS-IS counts trace.rs as as-is: its one-line change is byte-identical and applies one line earlier. Counted otherwise, it is 9 of 13. Turns on ADV-2026-12-05-32 item 5, first bullet.
- **O2.** product-ci-rust.yml on the branch has a `pull_request` trigger with engine/** and kernel/** and no branch filter, so CI runs both suites on three systems. ADV-2026-12-05-32 item 8 asks for them "where the pull request's own CI does not run them". The draft keeps R3e and R3k; whether R3k stays is the advisor's.
- **O3.** The regression run moves the store, the audit log and the tier cache by `LOCALAPPDATA` (the branch's app_dirs.rs, store.rs, session_history.rs and log.rs). It does not move the session log (main's e2e README) or, as far as read, the WebView2 profile. The env link through `tauri dev` is the Tauri CLI's. The suite reads main's checkout fixtures, and its session-log diagnostic reads "not evaluated". Whether this meets ADV-2026-12-05-32 item 8 is the advisor's.
- **O4.** Item 85's two comments cite the fix's form, consults and drafts, and commit a0bbab20. None is in the branch's tree, and a0bbab20 is not an ancestor of the branch. They are kept as main has them (ADV-2026-12-05-33 item 2), against the architect's 2026-11-26 read, draft D item 5 ("release text cites only what its own tree holds"). By reading verify-cites' token rule, they carry no path:line token.
- **O5.** "A project saved on `main` before the fix" and "A bundle exported on `main` before the fix" are kept. They are true, but a project saved or a bundle exported by the branch's own pre-fix build (the sitting's) behaves the same and is not named. The words are the advisor's (ADV-2026-12-05-32 item 6).
- **O6.** Governance CI runs on this pull request. Its verify:plan and verify:test-claims read origin/main (the architect's 2026-11-26 read, table rows 12 and 13). I cannot say how they fare on a release base.
- **O7.** `<R3K_BOUND>`, `<KERNEL_TEST_BUILD_MB>` and `<D_FREE_MB_BEFORE>` are placeholders. No filed figure was read for them.
- **O8.** T-REWRITE and PR 377's refusal are not carried. A rewritten source is refused on the branch by `column_index` with its own detail, and PR 377's case-collision fault stays. Whether PR 377 goes into v0.2 is the human's (ADV-2026-12-05-32 item 11).

## Files read

- **D:/wt-data/v02fix-ld.**
  - The three rulings (ADV-2026-12-05-32, -33, -37): whole.
  - prs.txt, pr381-files.txt, pr381-files-differ-on-branch.txt, fix-base/BASE-COMMIT.txt: whole.
  - pr381.diff: the KNOWN-LIMITATIONS, lod.rs, stream.rs, trace.rs, lod_tier_builder.rs and scan-file hunks whole; the other hunks in part.
  - pr377.diff: parts (`write_source_with_ids`, `identity_source`, the A/B test head; more before compaction).
  - pr378.diff: parts, before compaction.
  - fix-base/KNOWN-LIMITATIONS.md, engine_src_lod.rs, engine_src_trace.rs, engine_tests_lod_tier_builder.rs: parts, before compaction.
- **Branch, D:/wt/read-1205r.**
  - .github/workflows: the `on:` blocks of all workflows; product-ci-rust.yml in large part.
  - engine/README.md: the Owner's index section, whole.
  - engine/src/app_dirs.rs: header to `tier_cache_dir`.
  - engine/src/lib.rs: the `pub mod` and `pub use` lines.
  - engine/src/lod.rs, trace.rs, dataset.rs, stream.rs, pool.rs, index.rs, layout.rs: parts and greps.
  - engine/tests/lod_tier_builder.rs: parts, before compaction.
  - engine/tests/admission_property_campaign.rs and engine/tests/common/mod.rs: greps.
  - engine/Cargo.toml and Cargo.toml: parts.
  - KNOWN-LIMITATIONS.md: around items 44 and 85's place, plus parts before compaction.
  - kernel/src/permission/audit/log.rs: `resolve_log_path` and `data_dir`.
  - kernel/src/project/store.rs, session_history.rs, project/mod.rs, skp.rs, lib.rs, publish/mod.rs, dataset_ref.rs: greps and parts.
  - engine/src/predicate.rs: part, before compaction.
  - frontends/shell/src-tauri/src/lib.rs: `setup`'s store and log parts.
  - frontends/shell/src-tauri/tauri.conf.json: grep.
  - frontends/shell/e2e/lib.mjs: grep.
  - frontends/shell/e2e/regression.mjs: fixtures, the session-log functions, FIND', and main's launch.
  - frontends/shell/src (FilterPanel, residencyArm, reopenNotices, openProject, candidateArmSession, tileViewportStreamManager, App.tsx): parts, before compaction.
  - kernel/tests/manual_walkthrough_fixtures.rs: grep.
  - scripts/plan/verify-cites.mjs and verify-quotes.mjs: greps.
  - A glob for the fix's form and consults: none present.
- **Main, D:/wt/read-1205s.**
  - governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md: whole before compaction; §4's mutation table and §6 to §9 again.
  - docs/PREREGISTRATION-TEMPLATE.md: whole.
  - .claude/agents/architect.md: whole.
  - governance/AUTONOMY.md §21c: before compaction.
  - engine/README.md: the Owner's index, before compaction.
  - KNOWN-LIMITATIONS.md: from item 42's tail to "On main since v0.1.0".
  - `state/consults/2026-11-26-release-v0-2-what-assumes-main-scripts-hooks-workflows-architect-read.md`: its body from "One fact governs" through draft F, plus grep.
  - frontends/shell/e2e/README.md: "The store of a launched app" section and a grep.
  - frontends/shell/e2e/lib.mjs and regression.mjs: greps.
  - The build worker report: R1, checks, df and departures.
  - The R6 tester report: df, R6, plus grep.
  - `state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-build-gate-at-4a099740-reviewer.md`: the Runs, Findings and Notes sections, plus grep.

REPORT PATH: state/drafts/2026-12-05-v0-2-open-path-hive-key-and-footer-column-fix-form-lead-data-draft.md. No file was written, so there is no sha256: this message is the report.

No call was refused.
