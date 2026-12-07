# open-path-hive-key-and-footer-column-alignment: the form gate, the architect, attempt 2 (PASS WITH NOTES)

*The architect's form gate on the full form (`governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md`) as amended by its Amendment 2, attempt 2, on the changed places, Doc-5 to Doc-10 and sentence (a) again (ADV-2026-12-03-23 item 6), read at main 9bc48299 in a detached read checkout, beside the reviewer's attempt 2 (`state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-reviewer-attempt-2.md`). Its attempt 1 is `state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-architect.md`. Filed by the custodian from the architect's final message, below the rule, with the two-space indent the harness adds removed. The architect was dispatched as logged at 2026-12-03T19:18:33Z, and its message was received before 2026-12-03T19:24:18Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T19:18:27.404Z to 2026-12-03T19:24:09.200Z, 82 on claude-opus-5-5; its calls: Grep 38, Read 58, Glob 10, SubagentHandback 1. One call names the main checkout, and it is the hand-back itself, whose last line says nothing there was opened; no call had it as its working folder (the facts give counts only). Nothing is changed or masked. Below the rule, 13989 bytes, sha256 2058afc869641ed45ae7f95bbb990a6dc25832d50f9b4044cf5bd5384ea6fc68. Its words are the architect's. Its D-5 words are in the form as its Amendment 3, change 1.*

---

PASS WITH NOTES, attempt 2: main @ 9bc48299e07fdc556ec3ca2d6704e8717c25513c (the detached read checkout D:/wt/read-1203f; the HEAD is the one the custodian checked at dispatch, and I ran no git; the tag checkout was not needed).

No finding blocks. There is no Correctness or Evidence finding. There is one new Documentation finding (D-5). It is words only and must be fixed before the merge. Both posture (a) answers are "changes nothing", so the piece does not go to the human on (a).

## Check 1: the FROM, as amended

**Does `0` mean the same as `false` for this option?** Yes, by evidence, on the configured connection, for the seven fixtures.
- Part 4's item 3 ran `SELECT * FROM read_parquet(?, hive_partitioning = 0)` with the path bound. Every fixture prepared, and in every one the bound count equals the footer's. Each key column holds the file's own values (T1, T2 and the deep fixture: `zone`; T3: `id`; T4: `geometry`; T5: `bbox`). CC-6's bound result has no `year`.
- These outcomes match D14's for `false` (part 3).
- The run discriminates. By D2, the default read (auto-detect) replaces T1 to T5's values and adds CC-6's `year`. So an option that DuckDB ignored or read as true would have shown the folder's values. None did.
- The connection's statement in part 4 matches `CONFIGURE_SQL` in engine/src/pool.rs at this HEAD, word for word once Rust's line continuations are joined.
- Cargo.lock pins duckdb and libduckdb-sys at 1.10505.0 at this HEAD.

**Do the crates or the code say otherwise?** Nothing I could read does.
- No `.rs` file under the read checkout, and nothing in the duckdb-1.10505.0 crate, mentions `hive_partitioning`.
- DuckDB's binder source is only inside libduckdb-sys's duckdb.tar.gz, which I cannot read here. So the rule that turns INTEGER 0 into the option's BOOLEAN is unread by me, and the evidence is the run, not the source.
- At a DuckDB upgrade, the guard is the behavioural set (M6's named tests), which goes red if `0` stops meaning file-only.
- ADR-021 Decision item 6.3 (bind admission refuses an int-to-bool coercion) governs the caller's predicate. It does not govern text the engine writes, so it does not conflict.

**§8 item 2, with D-4's New in place: sound.**
- `parquet_schema`, `parquet_kv_metadata` and `parquet_metadata` read the footer; they are not the scan that takes the option.
- With change 19 in place, §2.1's Unchanged line reads correctly: rowgroup.rs's read, then layout.rs's `row_group_row_counts` (`parquet_metadata`) and `read_kv_metadata` (`parquet_kv_metadata`). Both sit in layout.rs, which compiles only with the `fixture` feature (lib.rs).

## Check 2: the oracle's rule, as amended (changes 9 to 12, 15 and 16)

**What I read** at this HEAD in engine/tests/admission_property_campaign.rs: `composed_sql`, `forbidden_in` and `check_composed`. The `forbidden_in` arms match the lines part 4 copied from its own checkout.

**The whole-statement walk over part 4's printed `0` tree.** I applied `forbidden_in` to that tree myself. It reports exactly two things for the FROM:
- the `from_table` (type TABLE_FUNCTION) gives "table ref TABLE_FUNCTION";
- the `function` (class FUNCTION, `read_parquet`, is_operator false) gives the function entry;
- `retain` in `check_composed` sets both aside.

Nothing else in the FROM is reported:
- children[0] (PARAMETER) is counted, so the total stays 5 (the path plus the four bbox parameters);
- COMPARISON, COLUMN_REF and CONSTANT fall to `_ => {}`, and none of their `type` strings is in the table-ref list;
- the value object's `type` is an object, not a string, so it reads as empty;
- `order_bys` is ORDER_MODIFIER, which is not in the list.

This agrees with lead-data's Check A and with part 4's item 2.

**The oracle's changes stay inside the allowed places.** These are ADV-2026-12-03-25 item 3's places and §8 item 9 in my D-3 words (change 16):
- `composed_sql`'s FROM (change 9);
- the FROM rule (change 10);
- its refusal text (change 11);
- the comment above the rule, `// FROM: exactly the engine's own `read_parquet(?)`.` (allowed by item 9 as amended);
- the module doc's statement of the rule.

The whole-statement walk, its `retain`, the operand walk, the forbidden list and the count of 5 stay as they are. Changes 12 and 15 are form text only.

**Can the oracle hold the FROM rule without widening what it admits? Yes.**
- The rule is a conjunction of exact tests on a subtree that `composed_sql` writes itself: class COMPARISON, type COMPARE_EQUAL, left `column_names` exactly [`hive_partitioning`], right class CONSTANT, value type id INTEGER, value 0.
- It accepts exactly one shape and refuses the old one-child shape.
- The predicate sits after `WHERE (` and cannot change a FROM that is parsed before it. A text that breaks the statement's structure is caught by the existing checks: the statement count, SELECT_NODE, LIMIT and bbox.
- So no predicate passes that failed before.

## Check 3: sentence (a), on the amended form (docs/09 read whole)

Posture (a), the FROM: changes nothing.

Posture (a), the oracle's rule: changes nothing.

My reasons, against docs/09's "Predicate admission (control-plane filter parsing)" section and its threats section:
- **The FROM.** The option is a constant the engine writes into a named parameter of the same table function, over the same bound path. It needs no extension: it prepared with autoload and autoinstall off (D16). The admission parser and what it admits do not change, and the predicate still rides verbatim after `WHERE`. The untrusted-filename threat is served better, because a folder name no longer supplies column values.
- **The oracle's rule.** Only the exact-match FROM rule changes. Everything that bounds P3 stays as it is: the whole-statement walk with its two set-aside entries, the forbidden list, the operand walk and the count of five.

§9's drafter's reading (a), with changes 13 to 15 in place, is confirmed with no correction. My first gate's sentence (a), which rested on the walk staying unchanged with `false`, is superseded by this one (ADV-2026-12-03-23 item 6). With `0` that ground now holds by part 4's tree.

## Check 4: sentences (b) and (c) (ADV-2026-11-29-06 item 2)

**(b): changes nothing. (c): changes nothing. The amendment does not change my first gate's answer.**
- §7's file list is unchanged; only lod.rs's numbers move.
- §8 item 6 is unchanged.
- Changes 29 and 30 name frontends/ files only as code-path references for an existing row. Nothing is added there.
- No protocol/ type, ticket or origin rule is touched: ADR-020 (Accepted) and ADR-019 (Proposed, binds nothing) are both outside the change.
- frontends/shell/src-tauri/capabilities/default.json and every command are outside scope.

## Check 5: the changed places

**Changes 1 to 8, 13 and 14 are true** by part 4 and the code:
- D16's four bullets match part 4's items 1 to 3.
- H3, §2.2, the §3 row, T-SCAN, SQL-TEXT and §9's FROM and parser bullets each follow `0`.
- T-SCAN's "exactly one counted line … holds `hive_partitioning = 0`" holds for §2.1's one-line `format!`.
- D3, D13 and D14 rightly keep `false`, because they record runs with `false`.
- Grepping the form shows no other place that spells the option.

**Changes 17 to 19** (my E1, D-2 and D-4) and change 16 (D-3) read as I meant, byte for byte against my first gate. Change 19 consumes the Old's leading "and ", and the list still reads correctly.

**Change 20 (D-1) is true** by dataset.rs `sanity_check`, in order: `rule` is None when the CRS is Asserted, else `format_rule_reference`, which geoparquet.rs sets for the axis-order rule and for the absent-key default; then `geo.bbox`; then `geo.covering`; then `covering_finding`; then `covering_statistics`.

**Change 28 (C-1) is true** by dataset.rs `admit_identity`: over zero rows, count(*) 0 equals count(DISTINCT) 0 and `min` is None.

**Changes 29 and 30:** see Check 7. The reviewer checks the row's truth.

No docs/01 non-negotiable or accepted ADR is engaged differently from my first gate (ADR-004, ADR-015 and ADR-016 are untouched; ADR-017 states that the bundle digest is never taken over generated SQL, so the FROM's spelling cannot move it).

## Check 6: Doc-5 to Doc-10 (changes 21 to 27): agree with all six

- **Doc-5.** dataset.rs `covering_sample` and `admit_identity`, and index.rs `build_observed`, quote through `duckdb_literal_path` and then double the quotes. layout.rs's `rewrite` takes `s` and `d` from its own `sql_string`.
- **Doc-6.** `identity_file_index(source, footer)` is handed the footer. `write_tier` opens the file and builds it.
- **Doc-7.** `check_names_align`'s detail ends "which column each name reads could not be decided" (byte-copied, verbatim).
- **Doc-8.** M5's tests sit in two files: b1 and stream.rs's module. M6's sit in five: b1, covering_case_collision, admission_format_semantics, lod_tier_builder and the new scan file.
- **Doc-9.** The estimates now sum to 658: 652 − 8 + 14. The ceiling stays 800.
- **Doc-10.** The reviewer's named case (a DuckDB error echoing the statement, reached only by a source rewrite timed against a query) needs timing inside one round trip, so it does not block. The campaign's overflow test already asserts that no `read_parquet(` text reaches a detail.

## Check 7: §5's saved-filter row

**No.**
- No sentence about the default or the baseline arm touches docs/01's derived rule "Never block the canvas" or principle 7. The row describes what the shipped shell does today with a refused first look. No operation in it waits or holds the canvas: in the default arm a pan or zoom issues nothing, and in the baseline arm each request is issued and refused.
- Nothing in docs/09 is engaged.
- The piece changes no shell code (§8 item 6).
- The default arm's empty map under "Applied" is the shell node's matter (ADV-2026-12-03-24 items 3 and 4), not this piece's.

## Check 8: the class

- A full form with both gates is right (ADV-2026-12-03-13 item 2).
- No ADR and no ADR amendment is needed. The spelling is engine-internal text, and ADR-021 item 4 states only the WHERE composition.
- Nothing is for the human beyond the two items I read as reserved and do not rule on: ADV-2026-12-03-13 item 11 and ADV-2026-12-03-14 item 14.

## Findings

**D-5: Documentation, words only, must-fix before the merge.** This is not the human's wording: it is lead-data's proposed doc comment as amended by change 3.
- **The problem.** §2.1's doc comment spells the option `0` and does not say why. A maintainer who writes the natural `false` turns the campaign red with "P3: node class CAST". By docs/01 principle 8, the reason should sit beside the spelling.
- **Old** (verbatim; it stands once in the form, as change 3's New):
```text
(`hive_partitioning = 0`). `arg` is
```
- **New:**
```text
(`hive_partitioning = 0`, the integer: DuckDB v1.5.5 parses the literal `false` as a cast, which the admission property campaign's walk of the whole statement reports). `arg` is
```
- **Clause check:**
  - "DuckDB v1.5.5 parses the literal `false` as a cast": part 4 item 1, and D16's second bullet (a CAST to BOOLEAN of the VARCHAR constant `f`).
  - "which … the walk of the whole statement reports": `forbidden_in` pushes "node class CAST" for class CAST, and `check_composed`'s `retain` drops only the two table-function entries, so it lands in `bad` as a P3 violation.

**N-1 (from my first gate): stands for the build gate, no form words.** The campaign's module doc and `composed_sql`'s doc attribute the composed statement to ADR-021 item 4, which states only the WHERE. §8 item 9 allows editing the module doc's statement. It does not cover `composed_sql`'s own doc comment, which is no less loose than before and needs no edit.

There is no ruled text that I found untrue.

## Files read (all read only)

D:/wt/read-1203f:
- governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md (whole, Amendment 2 first)
- state/drafts/2026-12-03-open-path-hive-key-and-footer-column-alignment-full-form-amendment-2-lead-data-draft.md (header, checks A to C, notes)
- state/directives/: the rulings ADV-2026-12-03-23, -24 and -25 (whole)
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md (whole)
- state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md (by grep)
- state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-architect.md and …-form-gate-reviewer.md (whole)
- docs/01_Principles.md (whole), docs/09_Security_and_Privacy.md (whole), docs/02_Architecture.md (the module map, by grep), docs/adr/ADR-021 (Context and Decision items 1 to 9), docs/adr/ADR-017 (the digest paragraph), and the status lines of ADR-004, -015, -016, -019 and -020; docs/ grepped for read_parquet, hive and partition
- engine/tests/admission_property_campaign.rs: the module doc, `fixture()`, `composed_sql` through `check_composed`, and the count oracle
- engine/src/dataset.rs: `probe_schema`, `sanity_check`, `check_names_align`, `covering_sample`, `duckdb_literal_path`, `admit_identity` and `run_identity_scan`
- engine/src/layout.rs: `rewrite`'s COPY, `curve_keys`, `row_group_row_counts`, `read_kv_metadata` and `sql_string`
- engine/src/index.rs `build_observed`; engine/src/lod.rs `write_tier` (by grep) and `identity_file_index`; engine/src/pool.rs `CONFIGURE_SQL` (by grep); engine/src/lib.rs (module gates, by grep); engine/src grepped for read_parquet(, the parquet_* functions and format_rule_reference
- Cargo.lock (the duckdb entries); frontends/shell/src-tauri/capabilities/ (listing)

Crates: D:/caches/cargo-registry/src/index.crates.io-1949cf8c6b5b557f/duckdb-1.10505.0 (grep for hive_partitioning: none) and libduckdb-sys-1.10505.0 (listing; the source is in duckdb.tar.gz and could not be read).

There were no hook refusals. Nothing under C:/dev/spatial-ide was opened, and nothing was run or written.
