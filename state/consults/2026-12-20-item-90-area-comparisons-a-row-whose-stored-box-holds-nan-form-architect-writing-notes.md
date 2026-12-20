**A consult, not gate evidence:** the architect's writing notes for item 90's form, written whole under ADV-2026-12-19-20 at main 1891d48d99b9db3d58dbc197140a3a6b79d5e4a7; the form's text is held as a draft at `state/drafts/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-architect-draft.md` and is not yet at its path, `governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`, until the advisor's word on its commit.

*Custodian's filing note (2026-12-20): the architect's hand-back arrived as one message, which the harness saved without the two-space indent and without a final newline; the custodian added that newline (55066 bytes with it, sha256 936c362fc80a0c3ed821099229f3a9cc123a584e49e340afb732397887909dbb). Its first line and its notes follow byte for byte. The text between its lines FORM BEGINS and FORM ENDS is held byte for byte at the draft path above (42641 bytes, sha256 0c2eb92e8844663d8ec69ea19fc13853127c0a35944f2c146d9e1d43fb445d2e, 340 lines by a count of newlines; its first line says 339) and is not repeated here. The architect ae833d6f7d39c9bbb, claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T00:15:00Z to 2026-12-20T00:30:23Z, Read, Grep and Glob only, none on the main checkout. The three points of its notes' section 4, each marked open in the form, go to the advisor with the form, for ADV-2026-12-19-20 item 4.*

ITEM 90 FORM WRITTEN AT 1891d48d: lines 339; sections 13; tests 11; mutations 7; files in scope 7; ruling points placed 9 of 9; ruling items placed 5 of 5; export declared yes; marked open sentences 3; posture (a) changes-nothing (b) changes-nothing (c) changes-nothing (d) shell app, slice-host, publish-bundle, test binaries


## Notes

Reviewed at the reader worktree D:/wt/read-main-1891d48d, main @ 1891d48d99b9db3d58dbc197140a3a6b79d5e4a7 (the brief's commit; I have no shell and did not check HEAD myself). Read only; nothing run or written. The line count of 339 is my count of the form between the markers, blank lines included, made by hand; the custodian's script should recount it before any filing names it.

### 1. The ruling's points and items, and the form's sections that hold them

ADV-2026-12-19-20 item 2, the nine points:
1. Route (b), on the stream's statements that carry an area: §2.2 (how the engine tells: `q.bbox.is_some()` in `Dataset::float_filter`), §2.3 (where it is set and undone, by file and symbol), §2.7 (scope), §8 sight 4.
2. After the containment, on its mechanism, built once: §2.3 (the last sentence of the undo paragraph), §8 sight 5, §11.
3. The one name alone, with the residual: header Out of scope, §1 ("Rows" and "Not claimed"), §2.1, E3 in §4, §5 gaps.
4. Item 90's words at the merge are the advisor's: §11 (KNOWN-LIMITATIONS), §8 sight 11.
5. The export: §3 change 2.
6. S2, full form, both gates: header (PLAN node, Form).
7. The measured run: §6 R6 (configurations, file, area, what is timed, where figures go, over-the-line rule), §3 docs/08.
8. No Note to ADR-017; KNOWN-LIMITATIONS says the cross-version point in the advisor's words: §3 change 3, §11.
9. The wait on the containment's merge, met by pull request 460: header Order item 5, §11.

Items:
1. The reading taken: §1, §2.1, D-12.
2. The nine points: as above.
3. Beside the covering fix: §11 (the node depends on this one; its summary already carries item 3's line, read in PLAN.yaml at 1891d48d; the form changes nothing of that node).
4. The export is the human's, through the advisor, before the form gates; no merge without the answer: header Order items 1 and 10, §3 change 2, §9 (form gates; merge).
5. Section 6 items 1 to 3 and 6 as tests, item 9 not ordered: items 1 and 2 are E1, E2 and E4 (more than two groups, reused leases, a group the scan could judge always true); item 3 is E3; item 6 is K2 and K3. Item 9 is in Out of scope and the §5 gaps. Section 6 item 8: §3 change 6 says the containment's T1 covers the name only inside the two-name text, and U1 is added.

### 2. Where the form departs from my reading, other than by the ruling, and why

1. **Files: 5 became 7.** engine/src/trace.rs is added (doc-comment lines only, ceiling 12). Once every stream with an area runs a SET inside `SPAN_STATEMENT_PREPARE`, the docs of `PRODUCER_STARTED`, `SQL_PREPARED` and `SPAN_STATEMENT_PREPARE` describe only the float-filter case. That is the dominant product path, so they become incomplete there. Done on the containment's Amendment 1 item 2 and Amendment 2 item 10. The R6 harness file `kernel/tests/nan_box_area_cost.rs` is also added; the reading had only "the tester's results file".
2. **Size.** The reading estimated about 500 lines. The ceilings total 2,494, because the form has three test families (U1 to U3, E1 to E5, K1 to K3) and a harness. Ceilings are maxima, and the containment raised its stream ceiling three times before code.
3. **Step 4 of case (d).** The reading said only that an area statement runs under the one name and a NaN-holding float column keeps both. The form decides that at the containment's step 4 the area SET replaces the RESET. That is one statement, the same flag and the same undo, so point 2 holds. A failed step-4 area SET follows the containment's Amendment 1 item 1 precedent: the statement runs under both names, with no message.
4. **R6's "no setting".** Once the product always makes the setting on an area statement, "no setting" on the engine's own stream can only be had from a build at the merge base. The form uses two builds of one byte-identical harness and adds no product switch, because of the caller rule. The reading did not say how this would be done.
5. **The export seam.** The reading named `run_inner`, which is private. K2 and R6 go through `publish_unguarded`, which runs `preflight` then `publish_prepared`, then `run`, then `run_inner`. They use exactly the query `PublishScope::to_query` builds, including `bbox_crs: None`.
6. **Posture (d), slice-host.** The reading relied on the second reading for this. I read `EngineSourceFactory::create_from_raw_params`: it builds a query with an area when `StreamParams` carry both a bbox and a bbox CRS, so slice-host takes the path.
7. **The manifest record.** The form cites `Filter::CoveringBboxIntersects` (kernel/src/bundle/mod.rs) for the kind string. The reading cited only `build_operation`, which I did not read in this session.
8. **Unit tests in engine/src/stream.rs.** The reading's file list had none. U2 is written so that it compiles on main (it names no new item) and is red there on the area cases.

### 3. My reading of posture (a), with its grounds

Changes nothing. docs/09's section "Predicate admission (control-plane filter parsing)" covers caller-authored predicate text and the static linking of the admission parser, so that admission makes no runtime extension fetch. The new statement is an engine-written constant (`SET disabled_optimizers = 'statistics_propagation'`). No caller text reaches it. It runs on the stream's own lease after admission has finished, and admission's three stages, the allowlist and `AdmittedPredicate` are untouched. `CONFIGURE_SQL` is untouched, so extension autoinstall and autoload stay off. Turning an optimizer off loads no extension (reading). It involves no grant, capability, destination or telemetry. Under route (b) it never reaches the admission lease's statements.

### 4. Points the ruling does not settle (each marked open in the form, one sentence)

1. **Case (c)'s SET error (§2.3).** What an error of the area SET does on a statement with an area and no float filter needing the containment's setting, and which phase word it carries. The containment's three strings are the advisor's and each names a float filter. Using "float filter setting" for an unfiltered tile would be an engine message stating something untrue, which is a P6 string question. The form forbids writing a word before the advisor's (§8 sight 10).
2. **ADR-021's Note of 2026-12-19, item 2 (§3 change 4).** Its sentence "A statement whose named float columns all hold no NaN in the open file keeps its plan." can become untrue for such a statement with an area, whose plan is now made with `statistics_propagation` off; file N's plan is the example. The ruling rules out a Note to ADR-017 only, and ADR text is red-line, so this goes to the advisor (and through the advisor as the red-line rules require).
3. **KNOWN-LIMITATIONS item 105 (§3 change 4).** Its sentence "A filter whose floating-point columns all hold no NaN in the open file is decided as before." Point 4 names only item 90's words. Whether item 105 takes words at this merge is not settled. My reading is that the filter's own rows are unchanged for a column with sound statistics and only the area comparisons change, so the sentence may stand. It is still the advisor's.

Not open; my choices, with their grounds: the step-4 design and its failure path (note 2.3), the trace docs in scope (note 2.1), and the two-build R6 (note 2.4). Every figure of R6 over 100 ms goes to the advisor, the drain and export figures included, because the ruling says "a figure over that line" without narrowing it. Those figures will be over 100 ms by their nature, so in practice R6 always goes to the advisor before the build gates. On the cost run's figures, the first batch was already over that line at the 95th percentile with no setting (D, 109835 µs).

`release/v0.2`: I read no reason the piece should touch it. The human approved that v0.2 ships holding the NaN fault (ADV-2026-12-19-11, read as the containment node's PLAN summary records it), and this piece builds on the containment, which v0.2 does not carry.

### 5. Files read (all under D:/wt/read-main-1891d48d)

- Whole:
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-20-…-the-name-alone-s2.md
  - state/consults/2026-12-19-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-architect-reading.md
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-16-….md
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-14-….md
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-15-….md
  - governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md, with Amendments 1 to 6
  - state/consults/2026-12-19-nan-containment-cost-run-tester-report.md
- docs/adr/ADR-021-row-filter-on-viewport-query.md: decisions 2 to 10, Consequences, and the Note of 2026-12-19 whole. The headings of the other Notes were seen by search only.
- docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md: by search for "publisher binary". Read: the note on what an implementer can reproduce, and §12 with its "Not claimed" line.
- docs/08_Testing.md: the section "Performance budgets" and its enforcement note.
- docs/09_Security_and_Privacy.md: the section "Predicate admission (control-plane filter parsing)", whole, and its section list.
- KNOWN-LIMITATIONS.md: items 90 and 105 with their comments, and the comment line just before item 90.
- governance/PLAN.yaml: the nodes `covering-value-fault-rows-left-out-of-a-query-with-an-area` (header and summary), `nan-rows-returned-by-a-greater-than-filter-on-a-float-column` and `item-90-area-comparisons-a-row-whose-stored-box-holds-nan`.
- engine/src/stream.rs:
  - `StreamPlan`, `StreamPlan::for_publish`, `stream_with_cancel` and `stream_for_publish`;
  - the entry points, by search;
  - `stream_inner`, `float_filter` and `build_sql`, whole;
  - `post_check_source` and `quote_ident`;
  - the float-filter constants, `FloatFilter`, `nan_fact`, `prepare_float_filter` and `check_nan`;
  - `produce` up to the first row's handling;
  - the test module's `nan_filter` module (T1, T6, T9 to T12, and the helpers);
  - `report_bounds`, by search.
- engine/src/trace.rs: by search for "float", the docs of `PRODUCER_STARTED`, `SQL_PREPARED` and `SPAN_STATEMENT_PREPARE`.
- engine/src/pool.rs: `CONFIGURE_SQL`, and the starts of `release_healthy` and `verify`, by search.
- engine/src/dataset.rs: `sanity_check`, and the location of `covering_statistics` and `covering_sample`, by search.
- engine/src/fixture.rs:
  - `GeometryMode`, the `FixtureSpec` default and `write_hostile_covering`'s start;
  - by search: the public items, `RowsWithBounds`, `row_group_rows` and `encode_point`.
- engine/Cargo.toml and kernel/Cargo.toml: by search for dependencies.
- engine/tests/nan_filter_rows.rs: its imports and function list, by search.
- kernel/src/lib.rs: `open_engine_stream` and `create_from_raw_params`.
- kernel/src/main.rs: `serve` and its factory, and a search for streams.
- kernel/src/publish/mod.rs: `PublishRequest`'s start, `PublishOutcome`, `publish_unguarded`, `publish_prepared`, `run` and the start of `run_inner`; `build_operation`'s location, by search.
- kernel/src/publish/ceilings.rs: `check_reader_ceilings` and `predicted_features`.
- kernel/src/bundle/mod.rs: `Filter` and its `to_json`'s start.
- kernel/src/bin/publish-bundle.rs: by search for `--bbox`.
- frontends/shell/src-tauri/src/publish.rs: `PublishScope` and `to_query`.
- kernel/tests/nan_filter_rows_skp.rs: lines up to `expected_above`, and its test names.
- kernel/tests/publish.rs: its helpers, `a_filtered_publish_records_the_filter_and_bounds_the_rows_it_actually_wrote`, `ids_ascend_across_partitions_and_the_null_branch_reaches_the_bundle`, and its test list.
- kernel/tests/first_batch_factorial.rs: by search for `spec_s`, `FarQuarter` and the S path.
- engine/examples/make-fixture.rs and kernel/examples: by search for stream calls.
- The listings of engine/tests and kernel/tests for the R5 names.

REPORT PATH: state/consults/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-architect-writing-notes.md

No call was refused.
