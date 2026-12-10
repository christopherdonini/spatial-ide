*The architect's route read on the node open-path-hive-key-and-footer-column-alignment, under the advisor's ruling ADV-2026-12-03-13 item 6 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-13-the-open-paths-fault-is-s1-full-form-placed-first-the-shape-is-the-advisors-after-the-route-read.md`), read at main 9ab7ff85 in a detached read checkout. Filed by the custodian from the architect's hand-back message, its text byte for byte with the harness's two-space indent removed (16096 bytes, sha256 6803db9ec953d1d13fe7366671a027b90a63a0f1f85c41dacbe63430ccfca4d3); the architect wrote no file. Received before 2026-12-03T14:30:41Z (date -u, the hold note). It goes to the advisor with the Rule (00) list of item 9. It recommends; the shape is the advisor's to rule, and nothing in it is a ruling.*

---

ROUTE: RECOMMEND file-only read (hive_partitioning = false on every engine read_parquet statement); PUBLISH-BUNDLE does not ship; OPEN_UNDER adds nothing

Read at: main @ 9ab7ff85d51d9e100e99fc50d51794980d6407ac. That is the detached checkout D:/wt/read-1203e as the brief names it. I could not confirm the commit myself, because the worktree's gitdir is under the main checkout, which I may not open. This was reading only: I ran, built and probed nothing. Everything below is my paraphrase, and nothing is quoted. Code is cited by path and function.

Each claim carries one evidence label:
- **[code]**: what main's code does.
- **[test]**: what a running test pins.
- **[probe]**: a fact filed in probe part 1 (P1) or probe part 2 (P2).
- **[recollection]**: my memory of DuckDB or cargo behaviour. It is not evidence.

**The probe's reach.**
- P2 (a), the read with the option off, was run on a bare DuckDB connection with the path written into the statement.
- It was not run through the engine's configured connection (engine/src/pool.rs, CONFIGURE_SQL), through a statement whose path is bound as `?`, or through Dataset::open and the three streams.
- P2 (b), the key folder above the file's parent, was run only with the default read.

## 1. The shapes

- **S1, the file-only read.** Add `hive_partitioning = false` to every `read_parquet` statement the engine builds for a user's file. Nothing in the path is read as a column.
- **S2, a refusal for a clashing key.** Keep the default read, and refuse the open when a `<name>=<value>` folder in the path would share a column's name.
- **S3, refuse on a schema difference.** Bind twice, with the option on and off, and refuse on any difference in names, types or count.
  - [probe] P1 T1 and P2 (a) T1 show `zone` as VARCHAR both ways, so this check misses a replacement with the same type.
  - It would also refuse CC-6, which is a good file.
- **S0, words only.** The KNOWN-LIMITATIONS item of ADV-2026-12-03-13 item 8, and no code.
- **A combination of S1 and S2.** It adds nothing to S1. With the option off nothing is wrong, so the refusal would only refuse good files.
- Not a shape: keeping the default read and marking the replaced column. DuckDB's bind carries no mark that a column was replaced [probe P1: same name, same position, same count].

## 2. The four yardsticks

**S1, the file-only read**
- **(i) No column shows a value the file does not hold: met.**
  - [probe P2 (a)] With the option off, T1 to T5 and CC-6 bind only the file's own columns. The count equals the footer's, the values are the file's own, and CC-6's `year` is gone.
  - Not yet run, and owed to T1 to T5:
    - the engine path itself;
    - the bound-`?` form with the option;
    - the deep-folder case with the option off.
  - [test] The bound-`?` form takes a named option at v1.5.5 for another option: engine/tests/session_identity.rs, the test that prepares `read_parquet(?, file_row_number=true)`.
- **(ii) No good file refused that could be avoided: met.**
  - S1 adds no refusal.
  - The refusals P1 recorded for T3 (IdentityUnusable) and T4 (Source) come from the replaced values. [probe P2 (a)] With the option off, T3's `id` is 0 to 4 and unique, and T4's `geometry` is the file's WKB.
- **(iii) No copied rule: met.**
  - The engine parses nothing in the path. It turns DuckDB's own key-finding off.
  - [code] engine/src/dataset.rs, partitioned_source_detail, stays as it is. It does not look at `=`.
- **(iv) What the operator loses: a column the file never held.**
  - Losses:
    - CC-6's `year` leaves describe.schema, the projection list, filters, styles, publish attributes and identity candidates. [code] engine/src/identity.rs, candidate_identity_columns, admits Int64, so today `year` is offered as an identity candidate.
    - A filter that names it gets predicate.rs's existing refusal: the column is not one this dataset carries. That text is true about the file.
  - [code] No record in engine/ declares hive keys as a feature:
    - the covering-case full form, §0, H-K;
    - KNOWN-LIMITATIONS item 20, which refuses partitioned sources.
  - Where it is said: only in KNOWN-LIMITATIONS, the item ruled under item 8, which the fix revises. The app shows no text. The column is simply absent.

**S2, the clashing-key refusal**
- **(i) Not met.**
  - CC-6's appended `year` still shows 2024 in every row, a column the file does not hold [probe P2 (a) control; test CC-6].
  - Any case the copied rule misses still replaces values with no refusal.
- **(ii) Not met.** T1 to T5 are good files, and all five are refused.
- **(iii) Not met.**
  - It must decide which path parts DuckDB reads as keys:
    - a folder above the parent counts [probe P2 (b)];
    - case is folded [probe P1 T2];
    - beyond these two cases, how values are parsed, decoded and typed [recollection].
  - This is the kind of rule the 2026-10-23 route read turned down as its Route 3. That route encoded DuckDB's renaming scheme; this one would encode its key-finding.
  - The only alternative to copying the rule is to compare values, which means a whole-file read at open. That breaks boundary 6 of the session tier and adds an unmeasured docs/08 cold-open cost.
- **(iv)** The operator loses the open of the file where it sits. That is said in a new refusal text (P6) and in KNOWN-LIMITATIONS.

**S3, the schema difference**
- (i) not met (T1, T2);
- (ii) not met (CC-6 refused);
- (iii) met;
- (iv) a refusal text.

**S0, words only**
- (i) not met;
- (ii) met;
- (iii) met;
- (iv) the operator loses correct values. This is said only in KNOWN-LIMITATIONS.

## 3. What changes

### S1, the file-only read

**Statements [code]** (dataset.rs, stream.rs, index.rs, layout.rs):
- **dataset.rs**:
  - probe_schema: two statements, the Arrow export and the DESCRIBE;
  - covering_sample;
  - admit_identity: the identity scan.
- **stream.rs**, Dataset::build_sql: the one statement every stream uses. stream_with_cancel, stream_projected_with_cancel and stream_for_publish all reach it through stream_inner.
- **index.rs**, SpatialIndex::build_observed. It has no product caller: no `build_index` call in kernel/src or frontends/shell/src-tauri/src (the call sites in src-tauri/src/publish.rs are test opens).
- **layout.rs**, rewrite (the COPY) and curve_keys. These sit behind the fixture feature and never run in the product (the module doc). The form either changes them for uniformity or excludes them with that reason.
- Unchanged:
  - the metadata functions: read_kv_metadata (`parquet_kv_metadata`), read_file_names (`parquet_schema`), first_row_group_rows and covering_statistics (`parquet_metadata`), and rowgroup.rs read_metadata;
  - the test-only `files_read` helper in dataset.rs's test module.
  - [test] The covering-case P0 found that the root's `num_children` equals the footer at k1, so `parquet_schema` binds no key.
- Suggested: one crate-private helper or constant for the FROM text, so that a future statement cannot leave the option out.
- An option for the form: check_names_align could tighten from refusing only m < n to refusing m ≠ n.
  - Under S1 there is no known cause of m > n on a single file.
  - Its doc comment, which names the folder key as the trailing case, changes either way.

**Tests**
- **CC-6** (engine/tests/covering_case_collision.rs, a_file_under_a_key_value_folder_opens_with_its_covering_kept):
  - its resident-names assertion, `[id, geometry, bbox, year]`, goes red;
  - it becomes the appended-key test: the names equal the file's own and the covering is kept;
  - the MKV mutation loses its meaning. Its replacement is to remove the option, which turns CC-6 red.
- **File D** (engine/tests/lod_tier_builder.rs, an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written):
  - [code] admit_identity's declared arm refuses `year` at open with IdentityUnusable, because the file has no such column. So `expect("open D")` panics.
  - D is either removed, or rewritten to assert that the open is refused, which is a different property.
  - File C is unchanged.
- **The stream.rs unit tests that pin the SQL text** change their expected strings:
  - the_where_composition_matrix_matches_the_declared_rule_exactly;
  - the_predicate_text_rides_verbatim_never_rewritten_or_case_folded;
  - the_projected_select_prefix_places_declared_columns_after_geometry_and_leaves_where_verbatim.
- **engine/tests/admission_property_campaign.rs**:
  - composed_sql restates the engine's FROM, and check_composed requires that FROM have exactly one PARAMETER child;
  - both must follow the new FROM, or the oracle stops describing the engine's statement. It would still pass on its own rebuild, so the drift would be silent.
- **New, red first:**
  - T1 and T2 in b1_projection_hostile_names.rs;
  - T3, T4 and T5 in covering_case_collision.rs;
  - plus a deep-folder test, because P2 (b) ran only with the default read.
- **Unaffected.** By Grep over engine, kernel, frontends, protocol and renderer, no other fixture sits under a `<name>=<value>` folder. The only two are CC-6 and file D.
  - b1_projection_hostile_names.rs has none today.
  - The other tests that issue their own `read_parquet` statements read plain fixtures.

**The refusal arm of identity_file_index** (engine/src/lod.rs)
- [code] With m = n, the arm for a bound name past the file's own columns is reached by no open. The name-not-found case is reached by no open either.
- The arm stays as a defensive refusal, or goes. Either way its doc comment, which names the folder key, and the recorded mutation note that names file D change.
- [code] build_tiers has no product caller: kernel/src/skp.rs, error_of, the LodRefused arm's comment. So nothing an operator does reaches the arm.
- PR 377 stands, per item 10. The change lands in the fix's piece.

**Documents**
- KNOWN-LIMITATIONS: the item-8 item is revised. Under S1 it says that a folder named `<name>=<value>` adds no column and changes no value.
- Item 53's comment needs no change.
- The doc comments of check_names_align and identity_file_index.
- Prose mentions of `FROM read_parquet(?)` stay true in substance, because the path is still bound:
  - engine/src/trace.rs;
  - the comment in stream.rs's produce path;
  - the session_identity.rs header;
  - kernel/RESULTS.md.
- The covering-case form's K2 record is historical and is not edited.

**The wire**
- No code, field or version changes.
- describe.schema loses the key-only column.
- The false IdentityUnusable and Source refusals for T3 and T4 are no longer reached.
- candidate_columns no longer lists a key.

**Words an operator sees**
- No new string.
- Three false details are no longer reached:
  - IdentityUnusable's "rows carry only 1 distinct values";
  - Source's "is Utf8; WKB must be a binary column";
  - a covering dropped with "does not contain".

### S2, the clashing-key refusal

- **Statements:** none change. A new path check goes in open_inner.
- **Tests:**
  - CC-6 and file D are unchanged. The identity_file_index arm stays reachable through D.
  - T1 to T5 become refusal tests.
  - The stream SQL tests and the campaign oracle are unchanged.
- **The wire:**
  - a new EngineError variant;
  - a new arm in kernel/src/skp.rs, error_of;
  - a new code in protocol/skp (SKP-V0.md §5, src/v0/mod.rs, the error fixtures);
  - a new case in frontends/shell/src/admission/formatRefusal.ts.
  - Reusing `engine.source` or `engine.geo_metadata` avoids the code but adds text under an existing code.
- **Words:** a new refusal text (P6) and a KNOWN-LIMITATIONS item.

## 4. The publish-bundle binary: does not ship

- [code] frontends/shell/src-tauri/tauri.conf.json has no externalBin. Its resources are the bundle-viewer dist, viewer-asset-hashes.json and NOTICE.txt.
- governance/RELEASE-0.1.md:
  - Amendment 14, the candidate build table's Packaged row: no publish-bundle.exe and no slice-host.exe;
  - Amendment 3: publish-bundle stays developer and test tooling as a CLI.
- The binary is kernel/src/bin/publish-bundle.rs. kernel/Cargo.toml declares only slice-host, and cargo finds src/bin files by itself [recollection].
- [code] It calls Dataset::open and publishes through stream_for_publish.
  - **Under S1:** no change in the binary. A clashing column publishes the file's values, and `--attributes` naming a key-only column is refused by the existing projection refusal in resolve_projection.
  - **Under S2:** the open is refused.

## 5. open_under: adds nothing

[code] kernel/src/skp.rs, open_under, adds the following around the same call:
- host_minted_identity_declaration: the wire's column, by and at minted by the host, skip set to false. That is the form P2 (c) ran.
- the source watcher's arm, the admission latch, the catalog insert and the generation mint.
- error_of on a refusal: the codes are `identity_unusable` and `source`, and the message is the engine's own Display.

It then calls Catalog::open_cancellable (kernel/src/lib.rs), which calls Dataset::open_cancellable with the catalog's PoolConfig. The pool configuration is capacity only, and CONFIGURE_SQL is the same for every pool. None of these steps touches a statement, the bind or a value.

## 6. ADR, seams and persistence

- **ADR:** neither shape needs one.
  - S1 changes no rule in ADR-016, including §5's single file, and keeps docs/05's one DuckDB reader. No ADR names the FROM clause (Grep over docs/).
  - Admitting hive-partitioned multi-file sources later would be a new ADR either way.
- **Seams:**
  - S1 stays inside the engine. It adds no pub item and no interface change, and every consumer reads describe.schema as before. Its end-to-end proof is T1 to T5 through Dataset::open_cancellable and the three streams, the interface the probe used. An SKP-level test is optional.
  - S2 crosses engine → kernel → SKP → shell.
- **Persistence:** no format changes under either shape. Under S1:
  - a saved project (kernel/src/project/file.rs) whose filter or style names a key-only column now refers to a column the reopened dataset lacks. A filter gets predicate.rs's refusal.
  - a saved identity declaration on a key (kernel/src/dataset_ref.rs, mapped_column) makes the reopen fail with IdentityUnusable. That is only possible on a one-row file, because a key is constant.
  - A saved filter on a clashing name now reads the file's values, which is the fix.
  - Republishing a source changes the bundle's attributes accordingly. Bundles already published are static.

## 7. Recommendation: S1, the file-only read

- It is the only shape that meets all four yardsticks:
  - no value the file does not hold, the appended key included;
  - no new refusal;
  - no copied rule;
  - the operator loses only a column the product never declared.
- It adds no statement and no read, so there is no docs/08 budget risk, and no wire, ADR or seam change.
- Its costs:
  - the test changes in §3;
  - the identity_file_index arm becomes unreachable, and the advisor or the form decides whether it is kept or removed;
  - a KNOWN-LIMITATIONS revision.
- The engine-level proof is owed by the form: T1 to T5 plus a deep-folder test, red first, through the configured connection and the bound `?`.
- The shape is the advisor's to rule.

## 8. Functions S1 changes, by file

- **engine/src/dataset.rs:**
  - probe_schema;
  - covering_sample;
  - admit_identity;
  - check_names_align: its doc, and its body if tightened.
- **engine/src/stream.rs:** Dataset::build_sql, and the three SQL-text unit tests in its test module.
- **engine/src/index.rs:** SpatialIndex::build_observed.
- **engine/src/layout.rs:** rewrite and curve_keys, unless they are excluded with a stated reason.
- Outside the four files:
  - engine/src/lod.rs, identity_file_index (its doc, and its arm);
  - engine/tests/covering_case_collision.rs;
  - engine/tests/lod_tier_builder.rs;
  - engine/tests/b1_projection_hostile_names.rs;
  - engine/tests/admission_property_campaign.rs;
  - KNOWN-LIMITATIONS.md.

REPORT PATH: state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-route-read-architect.md
