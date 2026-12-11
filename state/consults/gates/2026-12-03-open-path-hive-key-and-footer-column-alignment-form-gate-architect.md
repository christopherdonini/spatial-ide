# open-path-hive-key-and-footer-column-alignment: the form gate, the architect (PASS WITH NOTES)

*The architect's form gate on the full form (`governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md`), the first of its two gates (ADV-2026-12-03-13 item 2), read at main 8c1b623f in a detached read checkout. Filed by the custodian from the architect's final message, below the rule, with the two-space indent the harness adds removed. The architect was dispatched as logged at 2026-12-03T17:04:22Z, and its message was received before 2026-12-03T17:15:52Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T17:04:16.955Z to 2026-12-03T17:15:03.979Z, 183 on claude-opus-5-5; its calls: Read 82, Glob 16, Grep 138, SubagentHandback 1. One call names the main checkout, and it is the hand-back itself, whose last line says nothing there was opened; no call had it as its working folder (the facts give counts only). Nothing is changed or masked. Below the rule, 14790 bytes, sha256 e93abbccf7428eb2c32ddc9848e67d02a2e870258a10d12887d4ac2aee790bf5. Its words are the architect's. Its Old and New words go into the form by the custodian's amendment once the reviewer's form gate has read them; two gates' differing words go to the advisor (ADV-2026-11-27-10 item 2).*

---

**PASS WITH NOTES**: detached main @ 8c1b623f956cd85e0c732ba8249086d2cef50dd5 (engine/ and kernel/ there are byte-identical to main 6fd7886b; the tag was read at D:/wt/read-v010, b391e436).

Nothing blocks. One Evidence finding (E1, the tripwire's type rule) is words only, in the form, which is not the human's wording. I give exact replacement words below. The worker applies them before the first code commit, with no re-gate, and the PR body lists them. The four Documentation findings are must-fix before the merge.

## Check 1: facts
D1 to D15 hold at main, at the tag and in the crates, with one exception and one slip:
- **The §4 sentence under the test table is false** (finding D-1). It says `sanity_check` returns before `covering_sample` "unless no CRS rule applied". That inverts the condition. `sanity_check` returns `NotChecked` early when no format rule applies, and a caller's assertion (`Asserted`) counts as no rule. The sentence also leaves out the early return on `geo.bbox` (the `Metadata` level). The sentence's conclusion is still right: T5s is the only fixture that reaches `covering_sample`. The F-6 shape is a format default, carries no `geo.bbox`, has a covering and has statistics disabled.
- **D11 slip:** its list leaves out that `build_one_tier` computes epsilon and `out_path` before it calls `write_tier`. Neither step reads or compares the file, so D11's claim stands. No words needed.
- **D4 to D10 and D12 are true** by the functions they name: `probe_schema`, `covering_sample`, `admit_identity`, `Dataset::build_sql`, `SpatialIndex::build_observed`, layout.rs's `rewrite` and `curve_keys`, `check_names_align` (`m < n`), `identity_file_index`'s arms, CC-6's four names, file D's `Err(Source)` and its comment, which the form byte-copies verbatim and correctly, the three D9 tests, `check_composed`'s FROM rule, and session_identity.rs's replaced-source test.
- **D1 is true:** Cargo.lock has duckdb and libduckdb-sys 1.10505.0 at both main and v0.1.0.

## Check 2: the constitution
- **Placement:** every change sits in `data-engine` (`engine/`), per docs/02's module table. No protocol/, kernel/ or frontends/ code changes (§2.6).
- **docs/01:** the piece serves principle 8 and derived rule "CRS is a type" in spirit. It removes a silent replacement of the file's values, including the geometry and the covering, by a folder name's text. Nothing it adds is a black box.
- **ADR-006:** the open stays a pure read. No class changes.
- **ADR-004:** unaffected.
- **ADR-016 and ADR-021:** their text is unchanged. ADR-016 §5 (partitioned sources) is untouched. ADR-021 item 4 states only the WHERE composition and no `read_parquet`.
- **No ADR or amendment is needed.** Showing a partition key as a column stays a later piece with its own ADR (ADV-2026-12-03-14 item 3).

## Check 3: the one place
These are the product statements under engine/src, outside comments and `#[cfg(test)]` modules. There are exactly eight:

| | File | Function |
|---|---|---|
| S1, S2 | dataset.rs | `probe_schema` (the Arrow export and the `DESCRIBE`) |
| S3 | dataset.rs | `covering_sample` |
| S4 | dataset.rs | `admit_identity` |
| S5 | stream.rs | `Dataset::build_sql` |
| S6 | index.rs | `SpatialIndex::build_observed` |
| S7 | layout.rs | `rewrite` (the COPY) |
| S8 | layout.rs | `curve_keys` |

- **Outside the count:** dataset.rs's test helper `files_read` (`filename=true`), pool.rs's test-module https statement, stream.rs's test-module prefixes and format strings, and the comment lines in stream.rs `produce`, trace.rs `SQL_PREPARED`, lod.rs and layout.rs.
- **§2.1's `read_parquet_file_only` does become the only source of each statement's text** (§8 item 1). The function's own name does not contain the substring `read_parquet(`, so T-SCAN's "exactly one counted line" holds by design.
- **§8 item 2 is sound.** `parquet_schema`, `parquet_kv_metadata` and `parquet_metadata` report the file's own footer: on main, CC-6's footer count excludes `year`. A note for D-4: layout.rs's own `read_kv_metadata` and `row_group_row_counts` are metadata reads that §2.1's Unchanged list does not name. §8 item 2 still covers them.

## Check 4: sentence (a) (ADV-2026-12-03-18 item 15; docs/09 read whole)

Posture (a), the FROM: changes nothing.

Posture (a), the oracle's rule: changes nothing.

The reading: docs/09's predicate-admission section binds the parser (statically linked, no runtime extension fetch), the ADR-021 allowlist and the WHERE composition.
- The option is a named parameter of the same table function, over the same bound path. It reads no other file and loads no extension: D13 prepared it with autoload and autoinstall off.
- Predicate text still rides verbatim in the WHERE.
- The oracle's FROM-children rule widens from exactly one PARAMETER to the PARAMETER plus the option's node. `forbidden_in`'s whole-tree walk, and its count of 5 parameters, are unchanged, so the P3 boundary the oracle proves is unchanged.
- docs/09's threats section (filenames treated as untrusted input) is unchanged. It is served better, since a folder name no longer supplies column values.
- ADR-021 item 5's namespace rule is unchanged. Its yield for files under key folders shrinks, as ADV-2026-12-03-14 item 3 accepts.
- **§9's reading is confirmed.** One limit: the node shape of the oracle's FROM under `json_serialize_sql` is the form's disclosed hypothesis. libduckdb-sys ships its source only as duckdb.tar.gz, which cannot be read here. It is settled at the build gate by the oracle running green, not by this reading.
- No answer is "changes" or "cannot say", so the piece does not go to the human on (a).

## Check 5: sentences (b) and (c) (ADV-2026-11-29-06 item 2)
- **(b): changes nothing.** No protocol/ type, SKP message, data-plane frame or ticket changes (§2.6, and §5's Unchanged line). ADR-020's ticket and origin admission and ADR-019 (Proposed, binds nothing) are not touched.
- **(c): changes nothing.** frontends/shell/src-tauri/capabilities/default.json and every command are outside the diff (§5's Unchanged line). No capability is added or widened.

## Check 6: R6's suite
**Confirmed: `regression`.** frontends/shell/package.json runs `e2e:regression` as e2e/regression.mjs. The suite:
- opens fixtures through the kernel's open (S1, S2, S4);
- streams the canvas through `build_sql` (S5);
- applies FIND′'s panel filter (`id > …`), which composes into S5's statement.

Publish uses the same `build_sql` text, so it needs no separate suite. The 45-minute bound is named.

## Check 7: tests, mutations and runs
- **Real interfaces.** Every test is written against what the code actually exposes:
  - `Dataset::open_cancellable(path, Option<CrsAssertion>, Option<IdentityDeclaration>, &CancelToken, PoolConfig)` exists;
  - `IdentityDeclaration::new` exists, with `skip_uniqueness_check` defaulting to false;
  - `resolve_projection`, `stream_projected_with_cancel`, `stream_for_publish`, `build_tiers` and `identity_source` exist.
- **Two notes on the test text:**
  - CC-6, file D and F-6 open today through `Dataset::open` and `open_with_declared_identity`. §8 item 5 requires `open_cancellable`, so the worker must switch them. That is feasible.
  - T3 to T5 key on `id`, `geometry` or `bbox`, which cannot be projected (AttributeUnpublishable). The reads therefore use the empty admitted projection, which `admit_projection` allows, and compare ids, WKB or row counts as §4 says.
- **The tripwire's type rule** is finding E1.
- **Mutations.** Each fails its own test at an assertion, not at compile time:
  - M1: CC-6 is refused InternalInconsistency at open.
  - M2: the converse.
  - M3: `bbox.xmin` on VARCHAR gives a bind error (Err(Query)), so T5s goes red.
  - M4: one distinct id gives IdentityUnusable.
  - M5: the values are replaced.
  - M6: all of the above.
  - M7: T-ALIGN with m = n+1.
  - M8: T-SCAN counts 2.
  - M10: position 0 builds from `a` (UInt64), so T-REWRITE goes red at its Ok arm.
  - M11: a different error kind.
- **T-REWRITE reaches the arm.** n=3 is below resident 6, so the `n > resident` arm is skipped. `fid` sits at position 3, which is not below 3, so the function returns `Source`. No `out_path` is written.
- **Heavy runs.** Each heavy run, R1 to R6, names a bound.
- **§7's ceilings are plausible** (≈652 against 800). trace.rs (2/4) and stream.rs (12/20) are tight if the doc comments they edit are re-wrapped. trace.rs `SQL_PREPARED`'s line goes past 100 columns with the option added. There is no rustfmt.toml and rustfmt does not wrap comments, so a manual re-wrap is the only risk. An overrun is class 8, recorded, and its §7 line is never edited (Round 25).

## Check 8: the class
A full form with both gates is correct (ADV-2026-12-03-13 item 2). Nothing is human-only beyond the two items I read as reserved and do not rule on: ADV-2026-12-03-13 item 11 and ADV-2026-12-03-14 item 14. That holds while every gate's sentence (a) stays "changes nothing".

## Check 9: Amendment 1's Rule (00) list
It is consistent:
- The same five heads as §10's merge order: PR 364, 369, 370, 371 and the text-id branch.
- The shared paths (dataset.rs, stream.rs, trace.rs) are paths in §7's table.
- PR 379 and the cancel node sit on disjoint paths.

## Check 10: pins
**No.** Cites by path and function resolve at this gate's commit and are stable under the piece's own edits (ADV-2026-12-03-18 item 12).

## Findings

**E1: Evidence, words only (the form is not the human's wording).** §4's O2 tripwire compares the key-named column's Arrow type with the footer's by plain equality.
- For T5 and T5s the key is `bbox`, a Struct. The fixtures write its children non-nullable: fixture.rs `bbox_fields` and covering_case_collision.rs `write`. arrow-rs restores that from the footer.
- `ds.file_schema()` is DuckDB's Arrow export (`probe_schema` copies `f.data_type()` as exported). By my reading, DuckDB's converter marks every child nullable. live_projection.rs's assertion that every column after the first two "must come back nullable regardless of the source" agrees.
- DataType::Struct equality compares child nullability. A correct fix would then likely go red at the head.
- I could not confirm DuckDB's converter here, because its source is tar.gz only. The words below are right either way, and they still catch main's Utf8 `bbox`.
- Old: `- the key-named column's Arrow type equals the footer's.`
- New: `- the key-named column's Arrow type equals the footer's, compared without nullability: for a Struct, the child names and child types position by position; for any other type, DataType equality.`

**D-1: Documentation, words only, must-fix.** This is the §4 `sanity_check` sentence in Check 1.
- Old: `` `sanity_check` returns before it unless no CRS rule applied, the covering is addressable and statistics are absent.``
- New: `` `sanity_check` returns before it unless a format rule supplied the CRS (a caller's assertion is not one), the `geo` metadata carries no `bbox` member, the covering is present and usable, and its columns carry no statistics.``

**D-2: Documentation, words only, must-fix.** ADV-2026-12-03-14 item 6 asks the form to say in a line that T-D is another property than the one PR 377 pinned. No line says so.
- Old: `` is refused at open with `IdentityUnusable`, and the detail says the file has no such column.``
- New: `` is refused at open with `IdentityUnusable`, and the detail says the file has no such column. This is another property than the one PR 377 pinned: T-D pins the open's refusal of a declared identity named after a folder's key; PR 377 pinned the tier builder's refusal of an identity past the file's own columns, which T-REWRITE now carries.``

**D-3: Documentation, words only, must-fix.** §8 item 9 leaves out the comment above the FROM rule in `check_composed` ("FROM: exactly the engine's own `read_parquet(?)`."), which the piece must change.
- Old: `9. A change to the oracle beyond `composed_sql`'s FROM, the FROM-children rule, its refusal text and the module doc's statement of the rule.`
- New: `9. A change to the oracle beyond `composed_sql`'s FROM, the FROM-children rule and the comment above it, its refusal text and the module doc's statement of the rule.`

**D-4: Documentation, words only, must-fix.** §2.1's Unchanged list does not name layout.rs's two metadata reads.
- Old: `and engine/src/rowgroup.rs's metadata read;`
- New: `engine/src/rowgroup.rs's metadata read, and engine/src/layout.rs's `row_group_row_counts` (`parquet_metadata`) and `read_kv_metadata` (`parquet_kv_metadata`);`

**N-1: Documentation, for the build gates; no form words.** admission_property_campaign.rs's module doc attributes `SELECT <projection> FROM read_parquet(?) WHERE …` to ADR-021 item 4. Item 4 states only the WHERE rule. Since the piece edits that statement (§8 item 9), the edited doc should attribute the FROM to the engine's `build_sql`, not to ADR-021.

**N-2: note, no words.** The stream.rs and trace.rs ceilings are tight (Check 7). An overrun is class 8.

## Files read
In D:/wt/read-1203e:
- **The form:** governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md (whole, Amendment 1 first).
- **Rulings** (state/directives/, the 2026-12-03 advisor rulings): ADV-2026-12-03-13, -14, -18 and -19, and ADV-2026-11-29-06.
- **Probe and route reads** (state/consults/): the probe tester reports, parts 1, 2 and 3; the route read (architect).
- **Constitution:** docs/01_Principles.md; docs/02_Architecture.md; docs/09_Security_and_Privacy.md (whole); docs/adr/ADR-016, ADR-019, ADR-020 and ADR-021 (hits in ADR-001, 008, 010, 011 and 017 by grep).
- **engine/src:** dataset.rs, stream.rs, trace.rs, index.rs, layout.rs, pool.rs, lod.rs, attributes.rs, identity.rs, predicate.rs, fixture.rs, cancel.rs, lib.rs, and the rest of engine/src by grep.
- **engine/tests:** admission_property_campaign.rs, covering_case_collision.rs, lod_tier_builder.rs, admission_format_semantics.rs, session_identity.rs, b1_projection_hostile_names.rs, live_projection.rs; others by grep.
- **kernel:** kernel/src/skp.rs and kernel/src/dataset_ref.rs; kernel/src and kernel/tests by grep.
- **Shell:** frontends/shell/package.json, frontends/shell/e2e/regression.mjs, frontends/shell/e2e/README.md, frontends/shell/src-tauri/capabilities/default.json (existence only), frontends/shell/src (grep).
- **Cargo.lock.**

Elsewhere:
- D:/wt/read-v010: Cargo.lock and the engine/src `read_parquet` statements.
- D:/caches/cargo-registry/src/index.crates.io-1949cf8c6b5b557f/duckdb-1.10505.0 and libduckdb-sys-1.10505.0 (the folder listing; the source is duckdb.tar.gz and was not readable).

No hook refusals. Nothing under C:/dev/spatial-ide was opened, and nothing was run or written.
