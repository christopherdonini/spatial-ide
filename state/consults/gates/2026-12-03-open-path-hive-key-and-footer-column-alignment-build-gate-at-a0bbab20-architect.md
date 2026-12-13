# open-path-hive-key-and-footer-column-alignment: the build gate, the architect, attempt 1, at a0bbab20 (PASS WITH NOTES)

*The architect's build gate on the piece (node:open-path-hive-key-and-footer-column-alignment@build-gate-architect), attempt 1, at the branch head a0bbab206ca288fd29d1f419e07797295cf479d9, with the form (`governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md`, Amendments 1 to 4) and the records read at main fe4bfe45, both in detached read checkouts. Filed by the custodian from the architect's final message, below the rule, byte for byte with the two-space indent the harness adds removed (18313 bytes, sha256 878b9b1886caf3ca51e2c68f942cac9a9b901360ca6184022ec0f580a5fdc038). The architect was dispatched as logged at 2026-12-03T20:35:45Z, and its message was received before 2026-12-03T20:43:16Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T20:35:38.785Z to 2026-12-03T20:42:17.415Z, 131 on claude-opus-5-5; its calls: Read 82, Glob 14, Grep 74, SubagentHandback 1; no Bash call. One call names the main checkout, and it is the hand-back itself, whose text names that folder as one it did not read. Its D-1 is words only, no re-gate: the custodian applied its New on the branch as db7215d8, one line of `engine/tests/admission_property_campaign.rs`, checked by script against the Old and New below (the file at db7215d8 is the file at a0bbab20 with that one replacement). The branch is pull request 381, a draft. The gate log's row for it is numbered 3 for this node and gate, after the form gate's two rows.*

---

PASS WITH NOTES. Build gate, the architect, attempt 1, at `cut/open-path-hive-key-and-footer-column-alignment @ a0bbab206ca288fd29d1f419e07797295cf479d9`. Merge base: main f4a3069d. I read the code in D:/wt/read-1203f (detached at a0bbab20). I read the form, the rulings, the gates, the probe report and the worker report in D:/wt/read-1203e (detached at main fe4bfe45952a4c649835118f40ecdddf883b392d). I ran nothing and used no git.

No Correctness or Evidence finding. One Documentation finding (D-1): words only, must-fix before the merge, no re-gate. Both posture (a) answers are "changes nothing", so the piece does not go to the human on (a).

Map onto §22: Correctness, none. Evidence, none. Documentation, D-1.

## Check 1: §2.1 and the eight statements

- **The function.** `read_parquet_file_only` is in engine/src/dataset.rs, directly after `duckdb_literal_path`, and is `pub(crate)`. Its body, verbatim: `format!("read_parquet({arg}, hive_partitioning = 0)")`.
- **Its doc comment** is §2.1's text with these in place:
  - Amendment 2 change 3, as replaced by Amendment 3 change 1 (the integer and its reason);
  - Amendment 2 change 21 (Doc-5).
- **S1 to S8 all build their FROM from it**, at the places §2.1 names:
  - S1 and S2: `probe_schema`, `"SELECT * FROM {} LIMIT 0"` and the `DESCRIBE`, with `?`;
  - S3: `covering_sample`, `src = read_parquet_file_only(&format!("'{}'", duckdb_literal_path(path).replace(..)))`;
  - S4: `admit_identity`, the same literal form;
  - S5: stream.rs `Dataset::build_sql`, with `?`;
  - S6: index.rs `SpatialIndex::build_observed`, the literal form;
  - S7: layout.rs `rewrite`'s COPY, `'{s}'`, alias `s` kept;
  - S8: layout.rs `curve_keys`, `'{src_sql}'`.
- **§8 item 1 holds.** I grepped engine/src case-insensitively for `read_parquet`. Every other hit is a `//` or `///` comment (attributes, dataset, identity, layout, pool, predicate, stream, trace) or inside a test module: dataset.rs `files_read` and its literal-path test, pool.rs's https statement, stream.rs's SQL-TEXT lines. The call sites spell `read_parquet_file_only(`, which does not hold the substring `read_parquet(`. A grep for `parquet_scan`, `FROM '` and `read_parquet (` finds no other statement.
- **§8 item 2 holds.** These statements are byte-identical to main fe4bfe45:
  - `parquet_kv_metadata`: dataset.rs `read_kv_metadata`, layout.rs `read_kv_metadata`;
  - `parquet_schema`: `read_file_names`;
  - `parquet_metadata`: dataset.rs ×2, layout.rs `row_group_row_counts`, rowgroup.rs;
  - `CONFIGURE_SQL` (pool.rs).
- **§8 items 3 and 7 hold.**
  - The count of `pub fn|struct|enum|const|static|mod|use|type|trait` lines per engine/src file is identical at the head and at main (602 in 25 files).
  - The only new string is the function's SQL text. It is no operator-facing string, as Doc-10 already settled.
  - Its product callers are `probe_schema`, `covering_sample`, `admit_identity` and `build_sql`, so the caller rule is met.
- **The comments of §2.1 follow the new text:** `probe_schema`'s doc, stream.rs `produce`'s comment and trace.rs `SQL_PREPARED`. layout.rs's `FROM read_parquet(...) s` comment is unchanged.

## Check 2: §2.2 to §2.4

- **`check_names_align`.**
  - Its test is `m != n`, under `EngineError::InternalInconsistency`. The detail is byte-identical to main's.
  - Its doc comment is §2.2's text with Amendment 2 change 23 (Doc-7) in place.
  - T-ALIGN asserts the whole detail for m = n + 1 and m = n − 1, and `Ok` for m = n.
  - §8 item 4 holds.
- **`identity_file_index`.** Its code is unchanged from main, so the not-found arm still returns `Source` with the same detail (§8 item 11). Its doc comment is §2.3's text with Amendment 2 change 22 (Doc-6) in place, and the folder's key is gone. Each clause is true by the code:
  - `write_tier` reads the footer it hands to the function;
  - `Some(i) if i < n` refuses a position at or past the footer's count;
  - the session-ordinal arm returns `Source`.
- **§2.4.**
  - File D has left the session-ordinal test. That test keeps file C and its no-tier assertion, and its comment names only the session-ordinal mutation.
  - T-D and T-REWRITE are as described in check 6.
  - The position-0 mutation and M11 are recorded above T-REWRITE.
- **docs/01.** Refusing in place of showing a column the file does not hold is principle 8. No canvas path waits (principle 7). No transform becomes silent.

## Check 3: the oracle (engine/tests/admission_property_campaign.rs)

I compared the branch's file with main's line by line. The changes are exactly:
- the module doc's composition string;
- `composed_sql`'s FROM;
- the comment above the FROM rule;
- the FROM rule;
- its refusal text, `FROM is not exactly read_parquet(?, hive_partitioning = 0)`.

These are §8 item 9's places as amended by Amendment 2 change 16.

These are byte-identical to main:
- `forbidden_in`;
- `ADMITTED_OPERATOR_FUNCTIONS`;
- `is_bbox_cmp`;
- the operand walk;
- `total_params != 5`;
- the whole-statement walk with its two `retain` entries.

N-1 is met: `composed_sql`'s own doc comment is not edited. The covering oracle in `fixture()` and the count oracle keep `read_parquet(?)` (ADV-2026-12-03-18 item 9).

**The rule in the code is the rule as written** (Amendment 2 change 10, with Amendment 3 change 2 in place):
- `from["type"] == "TABLE_FUNCTION"`;
- `function_name == "read_parquet"`;
- `children.len() == 2`;
- `c[0].class == PARAMETER`;
- `c[1].class == COMPARISON` and `c[1].type == COMPARE_EQUAL`;
- the left side has class `COLUMN_REF` and `column_names` of length 1, equal to `hive_partitioning`;
- the right side has class `CONSTANT` and type `VALUE_CONSTANT`, with `value.type.id == "INTEGER"` and `value.value == 0`.

Because the right side's class must be CONSTANT, a CAST is excluded. This is the tree probe part 4 printed for `= 0`.

**It admits nothing more.** It is an exact match on a subtree that `composed_sql` writes before `WHERE (`. A predicate cannot change it without breaking the checks that already stand (one statement, SELECT_NODE, LIMIT, bbox). It refuses the old one-child FROM.

## Check 4: posture (a), docs/09 read whole, on the diff

Posture (a), the FROM: changes nothing.

Posture (a), the oracle's rule: changes nothing.

**The FROM.** In stream.rs `Dataset::build_sql` the FROM changes from `read_parquet(?)` to `read_parquet(?, hive_partitioning = 0)`, through `read_parquet_file_only("?")`.
- It is a constant the engine writes: a named parameter of the same table function over the same bound path. The predicate still rides verbatim after `WHERE`; SQL-TEXT pins the prefix and the verbatim tail.
- The admission parser (`json_serialize_sql`, statically linked) and what it admits are untouched.
- The option needed no extension load: D16 prepared it with autoload and autoinstall off. `CONFIGURE_SQL` is unchanged.
- docs/09's threats section lists filenames and attribute values alike as untrusted input. The piece changes which bytes a column reads, not how any untrusted input is treated, so nothing there moves.
- No grant, network access, socket or credential is touched.

**The oracle's rule.** This is test code. Its FROM rule moves from one fixed shape to another fixed shape. Everything that bounds P3 is byte-identical: the whole-statement walk and its two set-asides, the forbidden list, the operand walk and the count of five.

## Check 5: postures (b) and (c)

(b) changes nothing.
- The twelve changed files are engine/src and engine/tests only. The basis is Amendment 4 item 1's numstat at a0bbab20 and the worker's table; each file's hunks account for its count, as I read them.
- No protocol/ type, data-plane frame, ticket or origin rule changes.
- ADR-020 (Accepted) and ADR-019 (Proposed, binds nothing) are outside the diff.

(c) changes nothing. No file under frontends/ or capabilities/ is in the diff, and no command changes. frontends/shell/src-tauri holds no `read_parquet(`.

## Check 6: the tests against §4 and §8 item 5

**Every row of §4 except ORACLE is present under the worker's names:**
- T1 to T-DECL: b1_projection_hostile_names.rs, through `zone_under_a_key_folder`;
- CC-6 and T3 to T5: covering_case_collision.rs;
- T5s: admission_format_semantics.rs;
- T-D and T-REWRITE: lod_tier_builder.rs, each with the file's `cfg_attr(not(windows), ignore)`;
- T-ALIGN: dataset.rs's test module;
- T-SCAN: the new read_parquet_file_only_scan.rs;
- SQL-TEXT: the three stream.rs tests.

**Opens.** Every key-folder open goes through `Dataset::open_cancellable`: `zone_under_a_key_folder`, `opened_under_a_key_folder`, T5s, T-D and T-REWRITE. See note N-a for SQL-TEXT's helper.

**Both reads and the tripwire.**
- **T1, T2, T-DEEP, T-DECL.**
  - `zone` is projected by `resolve_projection`.
  - It is read by `stream_projected_with_cancel` and by `stream_for_publish`, each with `ViewportQuery::all()`.
  - The sorted values must equal `expected(0)`, the file's own values.
  - The tripwire compares names position by position, and types without nullability (Amendment 2 change 17).
- **T3.** The identity is `VerifiedAtOpenFullFile` with `verified_rows == N`. Both reads give ids 0..N. Tripwire on `id`.
- **T4.** Both reads give `wkb_by_id`, where the streamed rings are encoded again by `wkb::encode_polygon`. That must equal `own_wkb_by_id`, the file's own bytes read by arrow-rs. Tripwire on `geometry`.
- **T5.** The covering is kept. `rows_over_true_extent == N`, and both bbox-filtered reads return N ids. Tripwire on `bbox`, comparing the struct's children.
- **T5s.** `sanity_level == "sample"`. Names and `bbox` children equal the footer's. Both bbox-filtered reads return `facts.features` rows.
- **CC-6.** Resident names are `id, geometry, bbox`. The covering is kept. The tripwire on `year` gives (None, None). The true-extent count is N, and both reads give N.

**Departure 2 meets §8 item 5 and §4 as written, for T3, T4, T5, T5s and CC-6.** In those rows the key-named column is the identity, the geometry, the covering or (CC-6) no column of the file. None can be projected (`AttributeUnpublishable`). But `build_sql` reads them even under the empty admitted projection:
- the identity's source column is aliased to `id`;
- `geometry` is always selected;
- the covering is read in the bbox `WHERE`.

So both reads do read the key-named column. §4's third bullet names exactly the comparisons the tests make: ids (T3), WKB bytes (T4), N rows of the bbox-filtered reads (T5, T5s). CC-6's key is held by no column. Its expectation in §4's table (names, covering, N rows) is met, and the tripwire shows that `year` is absent.

T4 compares a re-encoding, not the raw stream. That is sound: the data plane carries GeoArrow, not WKB, and a byte mismatch would turn the test red, never a false green.

**T-D.** `open_cancellable` with the declared identity `year` (skip true) on file D under `year=2024`. It accepts only `IdentityUnusable` whose detail contains "no such column", matching `admit_identity`'s "the file has no such column".

**T-REWRITE.**
- It writes `a, b, c, fid` and asserts the resident schema `a, b, c, fid, bbox, geometry`.
- It writes `a` alone at the same path (`identity_source` always writes `dir/source.parquet`).
- It accepts only `Err(Source)` whose detail contains "`fid` is not among the file's", matching lod.rs's text.
- It asserts that no `.parquet` was written under the run's tier folder.
- §8 item 11 holds.

**T-SCAN** is the algorithm §4 describes:
- `//`-led lines are excluded;
- a test module opens at `#[cfg(test)]` with the next non-blank line starting `mod ` and ending `{`, and runs through the first line that is exactly `}`;
- an unclosed module panics;
- `lines()` strips CR, so CRLF checkouts are handled.

It asserts exactly one counted line, in dataset.rs, holding `hive_partitioning = 0`.

**SQL-TEXT.** Every prefix reads `FROM read_parquet(?, hive_partitioning = 0)`.

## Check 7: the class-8 overrun (Amendment 4)

**The reason is true by the diff.** Main's `build_observed` has `FROM read_parquet('{p}')` and a one-line `p = crate::dataset::duckdb_literal_path(path).replace('\'', "''"),`. The head has `FROM {src}` and a four-line `src = crate::dataset::read_parquet_file_only(&format!("'{}'", …)),`. That is 2 lines deleted and 5 inserted, which is 7. The functions after it are unchanged (32 `fn` lines in both).

**It hides nothing.** The only added text is the call to §2.1's function. The other hunks of each file add up to the recorded counts as I read them, with nothing outside §2:
- dataset.rs 69 and 10;
- stream.rs 10 and 6;
- lod.rs 7 and 6, doc comment only;
- trace.rs 1 and 1;
- campaign 23 and 5.

The total is 693 against 800. §7 is not edited (Round 25: class 8 recorded, §7 line untouched).

## Check 8: the class

- No ADR and no ADR amendment is needed:
  - the spelling is engine-internal text;
  - ADR-021 item 4 states only the WHERE;
  - ADR-004, ADR-015 and ADR-016 are untouched (`admit_identity`'s semantics and ADR-016 §5 are unchanged);
  - showing a partition key as a column stays a later piece with its own ADR (ADV-2026-12-03-14 item 3).
- Nothing is the human's beyond the two reserved items, which I read as reserved and do not rule on: ADV-2026-12-03-13 item 11 and ADV-2026-12-03-14 item 14.
- No perf claim is made (docs/08), and there is no scope beyond §2.
- KNOWN-LIMITATIONS is not on the branch and is not worded here (§11).

## Findings

**D-1. Documentation, words only, must-fix before the merge, no re-gate. Not the human's wording:** it is the campaign's module doc, which the piece edited under §8 item 9.

The edited sentence says that ADR-021 item 4 states the composed statement as a string, and it now includes `FROM read_parquet(?, hive_partitioning = 0)`. ADR-021 Decision item 4 states only `WHERE (<predicate verbatim>) AND <bbox> [AND <ranges>]`. This is my form gate's N-1, carried to this gate. The New stays inside §8 item 9 (the module doc's statement of the rule). `composed_sql`'s own doc is not touched.

- Old (it occurs once, in engine/tests/admission_property_campaign.rs):
```text
the composition rule ADR-021 item 4 states as a string
```
- New:
```text
the statement `Dataset::build_sql` composes (its WHERE by ADR-021 item 4), as a string
```
- Clause check:
  - "`Dataset::build_sql` composes" the parenthesised `SELECT <projection> FROM read_parquet(?, hive_partitioning = 0) WHERE (<predicate>) AND <bbox> LIMIT <n>`. In stream.rs `build_sql`: `format!("SELECT {projection} FROM {}", read_parquet_file_only("?"))`, then `open_where` pushes ` WHERE (<predicate>) AND `, then the bbox conditions, then ` LIMIT n`. The SQL-TEXT matrix cell's expected text has the same shape.
  - "its WHERE by ADR-021 item 4": that is ADR-021 Decision item 4's text.
  - "is rebuilt here": `composed_sql`.

**N-a. Note, not a finding.** SQL-TEXT's helper `test_dataset` (stream.rs's test module, unchanged by the piece) opens through `Dataset::open`. In dataset.rs, `Dataset::open` is `open_inner(path, None, None, &CancelToken::new(), PoolConfig::default())`, which is exactly what `open_cancellable` passes with those arguments. Those tests assert text, over a fixture under no `=` folder. I read §8 item 5 as covering the piece's fixture opens, and there is no evidence gap.

**N-b. Note, not a finding.** T1 to T-DECL, T3 and T4 read with `ViewportQuery::all()`, not a bbox over the true extent. Reading the whole file covers the true extent, so §4's "over the file's true extent" is met.

No ruled clause was found untrue.

## Files read (all read only)

D:/wt/read-1203e:
- governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md (whole, Amendments 1 to 4)
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-build-worker-report.md (whole)
- state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-{architect,architect-attempt-2,reviewer,reviewer-attempt-2}.md (whole)
- state/directives/: ADV-2026-12-03-13, -14, -18, -19, -23, -24 and -25, and ADV-2026-11-29-06 (whole)
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md (whole). Parts 1 to 3 were not opened: no claim checked here rests on them beyond the form's D-facts, which the form gates checked.
- docs/README.md (index), docs/01_Principles.md (whole), docs/02_Architecture.md (module map, by grep), docs/09_Security_and_Privacy.md (whole)
- docs/adr/ADR-021 (Decision items 1 to 6); ADR-019 and ADR-020 (status lines); docs/adr grepped for hive, k=v and partition
- For comparison with main: engine/src/dataset.rs (`check_names_align`), engine/src/lod.rs (`identity_file_index`), engine/src/index.rs (`build_observed`), engine/tests/admission_property_campaign.rs (module doc, `composed_sql` to `check_composed`), engine/tests/lod_tier_builder.rs (the file C and D test), engine/src grepped for `read_parquet`, the `parquet_*` statements, `CONFIGURE_SQL` and the `pub` item counts

D:/wt/read-1203f:
- engine/src/dataset.rs: `probe_schema`, `check_names_align`, `covering_sample`, `duckdb_literal_path`, `read_parquet_file_only`, `admit_identity`, the open's call site, `Dataset::open`, `open_with_declared_identity`, `open_cancellable`, T-ALIGN
- engine/src/stream.rs: `build_sql`, `produce`'s comment, `test_dataset`, the three SQL-TEXT tests
- engine/src/trace.rs (`SQL_PREPARED`), engine/src/index.rs (`build_observed`), engine/src/layout.rs (`rewrite`'s COPY, `curve_keys`, `sql_string` by grep), engine/src/lod.rs (`identity_file_index`)
- engine/tests/b1_projection_hostile_names.rs (helpers and T1 to T-DECL), engine/tests/covering_case_collision.rs (lines 1 to 630), engine/tests/admission_format_semantics.rs (T5s), engine/tests/lod_tier_builder.rs (`identity_source` and the file C, T-D and T-REWRITE tests), engine/tests/admission_property_campaign.rs (module doc, the oracle), engine/tests/read_parquet_file_only_scan.rs (whole)
- grep over engine/src, engine/tests, kernel/src and frontends/shell/src-tauri for `read_parquet`, the option and `=` folders

Not opened: D:/wt/read-v010 (no claim about the tag was checked) and the duckdb crates. No hook refused a call. Nothing under C:/dev/spatial-ide or D:/wt/openpath was opened, and nothing was run or written.
