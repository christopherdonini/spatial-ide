# open-path-hive-key-and-footer-column-alignment: the form gate, the reviewer (FAIL)

*The reviewer's form gate on the full form (`governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md`), the second of its two gates (ADV-2026-12-03-13 item 2), read at main e4ac8190 in a detached read checkout, after the architect's (`state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-architect.md`). Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. The reviewer was dispatched as logged at 2026-12-03T17:32:30Z, and its message was received before 2026-12-03T17:49:01Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T17:32:26.798Z to 2026-12-03T17:47:13.378Z, 147 on claude-opus-5-5; its calls: Bash 146, Read 26, SubagentHandback 1. 73 of its Bash calls had the main checkout as their working folder, the folder its shell starts in; the facts give no command text, and the report says it opened nothing there. One more call names the main checkout, and it is the hand-back itself. Nothing is changed or masked. Below the rule, 19441 bytes, sha256 ea4993049a1824e70700a7f6d53eae8af6060cb991ac55ac86d98a893048fbff. Its words are the reviewer's. Where its words differ from the architect's (D-1, and the reasons under posture (a)), they go to the advisor before any amendment (ADV-2026-11-27-10 item 2).*

---

VERDICT: FAIL — main (detached read checkout D:/wt/read-1203e) @ e4ac819012c6dc9ffdf1faa396fc856eb69fb758: the fail is on Evidence. As preregistered, the campaign oracle cannot run green on a correct fix, because DuckDB v1.5.5 parses `false` as a CAST, and §8 item 9 forbids the change to the walk that would fix it. Reading DuckDB's source confirms the architect's E1. I give exact words for both. Nothing else blocks.

Both HEADs were checked first: read-1203e is at e4ac8190, and read-v010 is at b391e436. engine/ and kernel/ are identical between 6fd7886b and e4ac8190 (`git diff --stat` printed nothing).

## Check 1: facts

**True** at main, at the tag or in the crates, by the code I read:
- D1. Cargo.lock has duckdb and libduckdb-sys at 1.10505.0, at main and at v0.1.0.
- D2, D3 and D13 to D15, against the three probe reports.
- D4: the eight statements and their argument forms. D5, D6, D7.
- D8. The verbatim comment matches the comment above the test byte for byte.
- D9, D10, D11. On D11, the architect's slip about `build_one_tier` stands, and no words are needed.
- D12.
- H3, read as a reading. `CONFIGURE_SQL` sets only the two autoload settings and `enable_geoparquet_conversion`.
- §2.1's table and its Unchanged list, plus D-4 below.
- §2.4's fixture facts. `write_source_with_ids` writes UInt64 columns in the order given, ahead of `bbox` and `geometry`. That makes the footer `a, b, c, fid, bbox, geometry`, `fid` at position 3, and the rewrite `a, bbox, geometry`.
- §2.5. §2.6: the Experimental seams row exists in engine/README.md, and kernel/src never calls `build_index`.
- §5's code names exist, spot-checked by grep: `host_minted_identity_declaration` passes no skip; `FilterError::UnknownColumn` renders "refused: `{column}` is not a column this dataset carries".

**Not true:**
1. **§4, the sentence under the test table** (`sanity_check` "returns before it unless no CRS rule applied"). It inverts the condition and leaves out `geo.bbox`. This is the architect's D-1; my words differ (Check 7).
2. **§4, the oracle's second FROM child**, "whose right side is a `CONSTANT` false", and **§9's reading**, "the one constant". Untrue at DuckDB v1.5.5 (finding E-2).
3. **§4**, "its P3 walk and forbidden list are unchanged". As a design statement it cannot hold with the campaign green (E-2).
4. **§5, saved-projects table, third row:** "On main, such a save was possible only for a one-row file". A zero-row file passes the same check (finding C-1).
5. **§2.1's proposed doc text**, "or a quoted literal from `duckdb_literal_path`". Untrue for S7 and S8: layout.rs quotes through its own `sql_string` (Doc-5).
6. **§2.3's proposed doc text**, "The footer is read again here". `identity_file_index` is handed the footer; `write_tier` reads it (Doc-6).
7. **§6 R4**, "one test file per mutation". M5's named tests sit in 2 test binaries and M6's in 5 (Doc-8).
8. **§2.2's proposed doc text**, last clause. It gives only the more-fields reason; the fewer-fields case is also refused (Doc-7).

## Check 2: tests

- These are written against the real interfaces and fail or pass as the form says, by the code: T1, T2, T-DEEP, T-DECL, T3, T4, T5, T5s, CC-6 (changed), T-D, T-REWRITE (green on main and at the head), T-ALIGN, T-SCAN and SQL-TEXT.
  - `open_cancellable`, `resolve_projection`, `stream_projected_with_cancel`, `stream_for_publish`, `identity_source` and the common `build_tiers` / `tier_run_root` all exist. The `NameNode` struct and `check_names_align` can be reached from dataset.rs's test module.
  - `admit_projection` admits an empty list, so T3 to T5 can read with an empty projection.
  - CC-6, file D and F-6 open today through `Dataset::open` or `open_with_declared_identity`; §8 item 5 makes the worker switch them (as the architect noted).
- **The tripwire's type clause (E1): red on a correct fix for T5 and T5s.**
  - DuckDB's `InitializeChild` (src/common/arrow/arrow_converter.cpp in libduckdb-sys 1.10505.0's duckdb.tar.gz) sets `ARROW_FLAG_NULLABLE` on every child, struct children included.
  - covering_case_collision.rs `write` and fixture.rs write the bbox children as non-nullable Float64.
  - arrow-rs `DataType::Struct` equality compares child nullability.
  - T1 (Utf8), T3 (UInt64) and T4 (Binary) compare equal.
- **ORACLE (R5): red at the head on a correct fix.**
  - In DuckDB v1.5.5's grammar, `makeBoolAConst` turns `false` into a type cast of the string constant 'f' to bool. `Transformer::TransformTypeCast` turns that into a `CastExpression`; its only special case is BLOB. `json_serialize_sql` parses and never binds. So the FROM's second child is a COMPARISON whose right side is a CAST, not a CONSTANT. The drafted rule therefore refuses every admitted predicate.
  - Separately, `check_composed`'s whole-statement `forbidden_in(node, …)` walks `from_table` and pushes "node class CAST" for it.
  - The architect's posture reading assumed the whole-tree walk stays unchanged. It cannot, and §8 item 9 as worded blocks the change on sight.
  - The binder's named-parameter path (bind_table_function.cpp) confirms that the left side is an unqualified COLUMN_REF.

## Check 3: mutations

Each of the ten fails at a test expectation, not at compile time:
- M1: CC-6 fails on Arrow 4 vs DESCRIBE 3, refused `InternalInconsistency` in `probe_schema`. T4 fails on Utf8 geometry, refused `Source` in `check_geometry_column`.
- M2: CC-6 fails on the converse count.
- M3: T5s fails because `"bbox"."xmin"` on VARCHAR does not bind: Err(Query) from "prepare covering sample".
- M4: T3 fails on 1 distinct value against N, refused `IdentityUnusable`.
- M5: T1 fails on the folder value, and SQL-TEXT fails.
- M6: every listed test fails.
- M7: T-ALIGN fails at m = n+1.
- M8: T-SCAN counts 2.
- M10: T-REWRITE fails because `a` is UInt64 and the build proceeds. The per-tier 1.0 ceiling could instead give `CeilingExceeded`, which is still red, since the test expects `Source`.
- M11: T-REWRITE fails on the kind.

## Check 4: runs and ceilings

- R1 to R6 and R6p each name a bound. R6 is one suite at the head, `regression` (`e2e:regression` is e2e/regression.mjs).
- R4's wording does not match M5 and M6 (Doc-8). Its 15-minute bound is tight for M6's five binaries, but plausible with an incremental build.
- §7's lod.rs ceiling of 12 is not plausible for §2.3's doc comment (Doc-9). By my wrap at 100 columns the new text is 9 lines against today's 8, with at least 6 deleted and 7 inserted at best: 13 or more.
- trace.rs and stream.rs can stay within 4 and 20, because rustfmt leaves long comment lines alone (N-2).

## Check 5: the one place

Product `read_parquet` statements at this HEAD, outside comments and `#[cfg(test)]` modules:
- dataset.rs `probe_schema`: S1 (Arrow export) and S2 (DESCRIBE);
- dataset.rs `covering_sample`: S3;
- dataset.rs `admit_identity`: S4;
- stream.rs `Dataset::build_sql`: S5;
- index.rs `SpatialIndex::build_observed`: S6;
- layout.rs `rewrite`, the COPY: S7;
- layout.rs `curve_keys`: S8.

Excluded:
- dataset.rs `files_read`, pool.rs's https statement and stream.rs's test lines: all inside test modules.
- Comment lines in dataset.rs, identity.rs, layout.rs, lod.rs, pool.rs, predicate.rs, stream.rs, trace.rs and attributes.rs.
- kernel/src holds no statement.
- Outside engine/src, only kernel/tests and spikes hold any.

§2.1's function becomes the only source of each statement's text. The call sites' `read_parquet_file_only(` does not contain the substring `read_parquet(`.

T-SCAN's count is sound:
- Each test-module opener at column 0 is followed by `mod tests {` in dataset.rs, stream.rs and pool.rs, and the first later `}` at column 0 is the file's end (dataset.rs and stream.rs) or the module's own close (pool.rs).
- trace.rs's `TEST_LOCK` and cancel.rs's `pub(crate) mod test_support` open nothing. Neither holds a statement, so both fail closed.
- On main the count is 8.

An observation, not a finding: the scan does not see `parquet_scan(` or a replacement scan (`FROM '<path>'`). Neither exists today.

## Check 6: the posture

Posture (a), the FROM: changes nothing.

Posture (a), the oracle's rule: changes nothing.

- **Reading of docs/09.** docs/09's predicate-admission section covers the admission parser (`json_serialize_sql`, statically linked, no runtime extension fetch).
- **The FROM.** The option is a named parameter of the same table function, over the same bound path, and D13 prepared it with autoload and autoinstall off. The predicate still rides verbatim in the WHERE. docs/09's untrusted-input threat (filenames, attribute values) is unchanged.
- **The oracle's rule.** The answer covers the rule as drafted and as corrected by E-2. The corrected rule keeps the predicate-operand walk, the forbidden list and the count of five. It sets aside only the FROM's second child after an exact match, and that child stands before the WHERE.
- **Differs from the architect.** The architect reached the same answer on the premise that the whole-tree walk stays unchanged; that premise does not hold at v1.5.5. Under ADV-2026-11-27-10 item 2 these differing reasons go to the advisor.

(b) changes nothing: no protocol/, data-plane, ticket or origin code is in scope.

(c) changes nothing: frontends/shell/src-tauri/capabilities/default.json and every command lie outside §7's files.

No answer is "changes" or "cannot say".

## Check 7: the architect's words

Each Old below occurs exactly once in the form, by D:/wt-data/op-formgate-rev/count.mjs. A control string gave 0.

- **E1: agree.** The DuckDB source confirms its premise (Check 2).
- **D-1: the defect is real (count 1); the New is not exact.** A format rule also applies when R-C4's axis-order rule acts over a CRS the file declares (geoparquet.rs `format_semantics`). My New:
  - Old: `` `sanity_check` returns before it unless no CRS rule applied, the covering is addressable and statistics are absent.``
  - New: `` `sanity_check` returns before it unless a format rule was applied (the absent-key default, or the axis-order rule over a CRS the file declares; a caller's assertion is neither), the `geo` metadata carries no `bbox` member, a covering is declared and judged usable, and its columns' statistics give no bbox.``
  - Clause check against dataset.rs `sanity_check`: `rule` is `format_rule_reference` unless the CRS is Asserted; then `geo.bbox`; then `geo.covering`; then `covering_finding`; then `covering_statistics`.
- **D-2: agree** (count 1). No line in the form says that T-D is another property; ADV-2026-12-03-14 item 6 asks for one.
- **D-3: agree** (count 1), but my E-2 words for §8 item 9 replace it and include its clause.
- **D-4: agree** (count 1). layout.rs `row_group_row_counts` reads `parquet_metadata` and `read_kv_metadata` reads `parquet_kv_metadata`.
- **N-1:** no form words needed; §8 item 9 already allows the module-doc edit, and ADR-021 item 4 states only the WHERE.
- **N-2:** no words for trace.rs and stream.rs; lod.rs needs Doc-9.

## Check 8: my findings

Every Old below occurs exactly once in the form (script count).

**E-2 — Evidence, blocking. Words in the form, but they change the test code to be written, so the no-re-gate rule for wording does not cover it.**
1. Old: `whose left side is a column reference named `hive_partitioning` and whose right side is a `CONSTANT` false.`
   New: `whose left side is a column reference named `hive_partitioning` and whose right side is a `CAST` (not a try-cast) to `BOOLEAN` of the `VARCHAR` `CONSTANT` `f`: DuckDB v1.5.5's parser writes the literal `false` as that cast.`
2. Old: `- Its parameter count stays five, and its P3 walk and forbidden list are unchanged.`
   New: `- Its parameter count stays five, and its forbidden list and its walk of the predicate's operands are unchanged. Its walk of the whole statement sets aside the FROM's second child once the FROM rule has matched it, and nothing else: that child's `CAST` is the engine's own text, and the unchanged walk would report it as `node class CAST` for every admitted predicate.`
3. Old: `- The tree shape is my reading of DuckDB's named table-function argument. The gate observes it when the campaign runs green.`
   New: `- The tree shape is read from DuckDB v1.5.5's source in libduckdb-sys 1.10505.0 (duckdb.tar.gz): the parser makes `hive_partitioning = false` an equality whose right side is that cast, and the binder takes an equality whose left side is an unqualified column reference as a named parameter (`bind_table_function.cpp`). The gate observes it when the campaign runs green.`
4. Old: `9. A change to the oracle beyond `composed_sql`'s FROM, the FROM-children rule, its refusal text and the module doc's statement of the rule.`
   New: `9. A change to the oracle beyond `composed_sql`'s FROM, the FROM-children rule and the comment above it, its refusal text, the whole-statement walk's setting aside of the FROM's matched second child, and the module doc's statement of the rule.`
5. Old: `It now accepts exactly two, that `PARAMETER` and the one constant `hive_partitioning = false`, and refuses every other FROM, the old form included. Its P3 walk and forbidden list are unchanged.`
   New: `It now accepts exactly two, that `PARAMETER` and the option `hive_partitioning = false` (an equality whose right side is DuckDB's cast of `'f'` to `BOOLEAN`), and refuses every other FROM, the old form included. Its forbidden list and its walk of the predicate's operands are unchanged; its walk of the whole statement sets aside only that matched option node, which stands in the FROM, before the `WHERE` the predicate is composed into.`

Clause check for E-2:
- `forbidden_in` pushes "node class CAST" for class CAST and walks all of `node`.
- The FROM's PARAMETER is child 0, so the count stays 5.
- CastExpression serializes `child`, `cast_type` and `try_cast` (serialize_parsed_expression.cpp).
- `makeTypeCast(…, 0, -1)` gives `try_cast` false.

**E1 — Evidence, blocking (the architect's; confirmed; agree).** Its words land with E-2's.

**C-1 — Correctness, because it is a limit claim the code does not support. Words only, but in ruled text (ADV-2026-12-03-19 item 3 accepted the row), so I propose no words.**
- The claim is §5's "On main, such a save was possible only for a one-row file".
- `admit_identity` on main admits a zero-row file whose declared identity is the folder's key: count(*) 0 equals count(DISTINCT) 0.
- I read the rest of the open for an empty file; I did not run it.
- It reaches item 85's revised words through §11.

**Doc-5 — Documentation, words only, must-fix.**
- Old: ``or a quoted literal from `duckdb_literal_path`.``
- New: ``or a quoted literal (from `duckdb_literal_path` in dataset.rs and index.rs; from layout.rs's own `sql_string` in layout.rs).``

**Doc-6 — Documentation, words only, must-fix.**
- Old: `The footer is read again here, not at the open,`
- New: ``The footer it is given is read again by `write_tier`, not taken from the open,``

**Doc-7 — Documentation, words only, must-fix.**
- Old: `the open is refused rather than show a column the file does not hold.`
- New: `the open is refused: more resident fields would show a column the file does not hold, and fewer would leave undecided which column each name reads.`
- Clause check: the existing detail says "which column each name reads could not be decided".

**Doc-8 — Documentation, words only, must-fix.**
- Old: `| R4 | Each of M1 to M8, M10 and M11: one test file per mutation, with the incremental build | 15 min each |`
- New: `| R4 | Each of M1 to M8, M10 and M11: the test files that hold its named tests (two for M5, five for M6, one for each other), with the incremental build | 15 min each |`

**Doc-9 — Documentation, words only, must-fix. These are pre-code estimates, not a §7 line edited to match an overrun.**
- Old: `| engine/src/lod.rs | 8 | 12 |`
- New: `| engine/src/lod.rs | 14 | 20 |`
- Old: `| **Total** | **≈652** | **800** |`
- New: `| **Total** | **≈658** | **800** |`

**Doc-10 — Documentation, words only.**
- Old: `The function's text is the only new string, and it reaches no operator.`
- New: `The function's text is the only new string, and it is no operator-facing string (§8 item 7).`
- Reason: DuckDB's errors can echo statement text inside an engine detail. Only a DuckDB prepare error on an engine statement can reach that, and only through a source rewrite timed against a query; ordinary use does not reach it.

**Note, no words.** engine/tests/session_identity.rs's doc comment cites `FROM read_parquet(?)`. Its point, a bound path, stays true.

## Files read

D:/wt/read-1203e:
- The form, whole, with Amendment 1 first.
- state/directives: ADV-2026-12-03-13, -14, -18 and -19, and ADV-2026-11-29-06, each whole.
- state/consults: probe parts 1 and 2 (head, plus grep), part 3 (whole); the route read and the architect's read (grep).
- The architect's form gate, whole, read after checks 1 to 6.
- docs/09 (whole) and ADR-021 item 4.
- engine/src:
  - dataset.rs: the open path, `probe_schema` through `check_names_align`, `covering_sample`, `admit_identity`, the test-module markers;
  - lod.rs: `build_tiers` through `write_tier`, `identity_file_index` onward;
  - stream.rs: `build_sql`, `produce`'s comment, the projection entry points, the three tests;
  - trace.rs: `SQL_PREPARED`;
  - index.rs and layout.rs: the statement spans and helpers;
  - pool.rs: `CONFIGURE_SQL`;
  - attributes.rs: `admit_projection`;
  - geoparquet.rs: `to_sql` and `format_semantics`;
  - grep over the rest.
- engine/tests:
  - lod_tier_builder.rs, covering_case_collision.rs, admission_format_semantics.rs, b1_projection_hostile_names.rs, admission_property_campaign.rs, session_identity.rs: the named spans;
  - common/mod.rs: grep.
- kernel/src/skp.rs `host_minted_identity_declaration`, plus grep over kernel/src and frontends/shell/src.
- frontends/shell/package.json, e2e/regression.mjs (grep), src-tauri/capabilities (listing), engine/README.md, engine/Cargo.toml, Cargo.lock.

D:/wt/read-v010: Cargo.lock.

The crates: libduckdb-sys-1.10505.0's folder listing and duckdb.tar.gz listing. Extracted, read only, to D:/wt-data/op-formgate-rev/src:
- transform_cast.cpp, transform_table_function.cpp, transform_expression.cpp;
- the parser source src_backend_parser_gram.cpp (`makeBoolAConst`, the named-argument actions);
- bind_table_function.cpp, json_serialize_sql.cpp, arrow_converter.cpp, serialize_parsed_expression.cpp.

## Commands, each exit 0 unless stated

- git rev-parse on both checkouts, and mkdir.
- git grep over engine/src and kernel/src; `git diff --stat 6fd7886b e4ac8190 -- engine kernel`.
- grep and sed reads of the files above. The grep for `check_source_unchanged` in lod.rs exited 1, as expected: no match.
- `tar -tzf D:/…/duckdb.tar.gz` exited 2 (tar read `D:` as a host). Re-run as cd plus a relative name: exit 0.
- `tar -xzf` of the named files into D:/wt-data/op-formgate-rev/src.
- node wrap.mjs (the line-count estimate).
- node count.mjs: three runs, over olds.txt, ctl.txt and olds2.txt.

I wrote only D:/wt-data/op-formgate-rev: wrap.mjs, count.mjs, olds.txt, olds2.txt, ctl.txt, cfgtest.txt, tarlist.txt and src/. No git writes, no build, no tests, no hook refusals, and nothing under C:/dev/spatial-ide opened.

REPORT PATH: state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-reviewer.md
