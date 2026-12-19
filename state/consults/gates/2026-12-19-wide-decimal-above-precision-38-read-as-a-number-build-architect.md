VERDICT: PASS WITH NOTES — the wide-decimal containment build at 3166d3ae, architect: principle 8 kept; engine only yes; ADR-006 unchanged; docs/08 claim none; caller open_inner yes; quotations 3 of 3 equal; wire unchanged; paragraph beyond section 1 no; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete — cut/wide-decimal-above-precision-38-read-as-a-number @ 3166d3ae4320e81b090e385df3940bbb69ccc2c0

**Under §22's three verdicts:** no Correctness finding and no Evidence finding. There are two Documentation findings, which must be fixed before the merge (Doc-1 and Doc-2 in item 7), plus one Nit and three notes.

**What I read, and where.**
- The branch's code: D:/wt/wd-build. Records and main's code: D:/wt/read-main-d432ca8d.
- I could not confirm the branch checkout's HEAD. Its `.git` file points into C:/dev/spatial-ide, which the brief puts off limits, so I took 3166d3ae from the brief.
- The KNOWN-LIMITATIONS paragraph is in the branch's file, consistent with the advisor's commit being in.
- Nothing I read shows a changed file outside the brief's numstat list.
- The worker's numstat at 1965b2bd matches the brief's list for the eight code files. The brief's list adds KNOWN-LIMITATIONS.md, 3 added and 0 removed.

## 1. The form's architect's checks (§9)

**docs/01 principle 8 is kept by recording the file's own declaration: kept.**
- `read_file_names` now selects the footer's own `converted_type, precision, scale, logical_type` from `parquet_schema(?)`, still inside `cancellable`. `declared_wide_decimal` turns those into `(p, s)` when p > 38. Its inputs are the converted type, precision, scale and logical text only; no width, physical type or `duckdb_type` is read.
- `record_declared_decimals` replaces DuckDB's silent `Float64` (an unlogged conversion, the black box principle 8 forbids) with `Decimal256(p, s)`, or with `Null` where the declaration does not fit in u8/i8.
- No value is converted, cast or read.
- Principle 7 is kept: the wider select stays inside `cancellable`.

**Engine only in product code: yes.**
- The product change is in engine/src/dataset.rs only.
- engine/src/fixture.rs is behind `#[cfg(feature = "fixture")]` (engine/src/lib.rs).
- The other seven files in the diff are tests, e2e, README, package.json and KNOWN-LIMITATIONS.
- §2.5 / §8 item 2: no change to attributes.rs, predicate.rs, identity.rs, stream.rs, lod.rs, protocol/, renderer/, or the kernel's or shell's product code. Cargo.toml and Cargo.lock are not in the diff.

**ADR-006 unchanged.**
- The open stays a read of footer metadata: one wider `parquet_schema` select, and no new statement over data.
- No operation changes class, no workspace mutation or side effect is added, and nothing is newly called undoable.

**No docs/08 claim: none.**
- Code: the new functions carry none.
- Tests: wide_decimal_set_aside.rs has no timing terms. wide_decimal_set_aside_skp.rs has no timing assertion.
- e2e: wide-decimal.mjs says in its header that every wait is "a harness bound on a condition, never a claim about how long anything takes" (paraphrase of its header).
- README entry: "What it proves not" excludes any timing.
- KNOWN-LIMITATIONS paragraph: no cost, speed or budget word.

**The new private functions have a product caller, `open_inner`: yes.**
- `record_declared_decimals`: called in `open_inner`, after `check_names_align` and before `check_geometry_column`, rebinding `file_schema`.
- `declared_wide_decimal`: called in `read_file_names`, which `open_inner` calls.
- `NameNode.declared_decimal`: read by `record_declared_decimals` and `field_path_exists`.
- `PathWalk::Resolves { declared_decimal }` and `CoveringFinding::DeclaredWideDecimal`: built in `judge_covering`, called from `open_inner`. Consumed by `CoveringFinding::detail` (into `covering_unusable_reason`) and by `sanity_check`'s match.
- None is `pub`.
- The new `pub` items (`WideDecimalShape`, `write_wide_decimal`, `write_wide_decimal_low`) are inside the `fixture` module, which §8 item 7 and §2.6 allow. Their callers are the tests and the ignored generator `generate_the_wide_decimal_fixture`.

**Three verbatim quotations: 3 of 3 equal.**
- **The header** ("every decimal column above precision 38 is set aside by name, whatever its width, for display, filter, style and export, with the file's other columns left usable"):
  - The code does not hold it.
  - Against its named source, ADV-2026-12-18-37 item 1's (b), it is the same bytes up to the source's following ";". The clause after that is a separate question, so the elision drops no negation, condition or qualifier.
- **§2.4's detail text and sanity reason:** the format strings in `CoveringFinding::detail` (the `DeclaredWideDecimal` arm) and in `sanity_check` (the `DeclaredWideDecimal` arm) equal the form's two texts and ADV-2026-12-18-51 item 4's fenced texts. Each is one literal with no line end inside it.
- **Rendering:** `{path}` goes through `render_visible_escape` in the detail and is raw in the sanity reason. That is how the `Absent` arms render it, which is what item 4 ("rendered as the absent path is today") and §2.4 require.
- **Method:** by eye, character by character. I had no shell, so no hash was recomputed. The worker's diff-content check reports the same (once each as a whole literal).

## 2. The record and the wire

**What the open records** for a top-level column declared above precision 38:
- `Decimal256(p, s)`, or `Null`.
- Name, nullability and metadata are kept (`with_data_type` on a clone of the field).
- Fields are paired by position: `zip` over `names.children`, with equal counts already enforced by `check_names_align`.
- No nested field is touched: only the top-level `declared_decimal` is read for the record.

**What each consumer sees:** each reads `Dataset::file_schema()`, and none admits either type.
- describe: `kernel::skp` `schema` maps `arrow_type` with `data_type().to_string()`, and `projectable` through `admit_projection_column`, which refuses.
- Live projection: `Dataset::admit_projection` calls `attributes::admit_projection` over `file_schema().fields()`.
- Filter namespace: predicate.rs `namespace_admit` / `filter_surrogate`. No surrogate exists, so `ColumnNotFilterable`.
- Style's match:
  - the app path: `style_params` in kernel/src/session_history.rs, `spatial_renderer::compile` over `file_schema()`;
  - publish: `schema_for_style` in kernel/src/publish/mod.rs.
- Export and `publish-bundle --attributes`: `Dataset::resolve_projection`, refused.

**Is any recorded type built into something?**
- Nowhere is a recorded type built into an array, a cast or an IPC schema.
- `Schema::new_with_metadata` builds the resident record only.
- lod.rs `identity_file_index` reads `file_schema()` for names only, and is D-8's no-product-caller path.
- So invalidator 4 does not arise.

**Against §1:**
- This matches §1's "may claim": the record, set aside at the six places, identity and geometry refused by the recorded type, the covering, other columns unchanged.
- It is no more than §1 allows: no value is read and no nested type changes.

**The wire is unchanged.**
- No file under protocol/ is in the diff. SKP-V0.md's `schema [ { name, arrow_type, nullable, projectable } ]` shape is untouched.
- No SKP version change, no MCP surface change.
- Only values change: `arrow_type`, `projectable`, `covering_bbox`, `sanity.level` and `sanity.reason`, and refusal details. Those are exactly the values §1 and Amendment 1 item 4 declare.

**Seam:**
- The consuming sides were read as they are: attributes, predicate, kernel describe, style_params, publish preflight, and the shell's reopenApply as the e2e drives it.
- The seam is proven from the real shape by:
  - WK-1 to WK-6 through `SkpHost`, the data plane and `CARGO_BIN_EXE_publish-bundle`;
  - E2E-1 on real WebView2 at b8d4db80, with R7 PASS at E-OPEN, E-FILTER and E-REOPEN.

## 3. The covering

**What is recorded unusable, and when.** `judge_covering` keeps §2.4's order:
1. `covering_not_addressable_reason` (U+0000) first.
2. Ambiguous, misbound or inconsistent paths still return `Err` inside the loop, whatever was seen earlier.
3. The first absent path.
4. Only then (`absent.map(..).or(wide)`), the first of xmin, ymin, xmax, ymax whose leaf `declared_decimal` is Some.

How the leaf is found:
- `field_path_exists` carries the leaf node's `declared_decimal` in `Resolves`, at any depth.
- For a struct `bbox`, the intermediate struct is untouched by the record, so the walk reaches the leaf as before.
- For a single-segment top-level path, the field is now `Decimal256` and the last segment `break`s before any struct check.

**What an area query then gets:**
- `open_inner` sets `covering_unusable_reason` from `CoveringFinding::detail` and `covering = None`.
- `no_covering_bbox_detail` gives the advisor's detail. Call sites may append their own `why` suffix, as they already do for `Absent`.
- The open succeeds.

**Sanity:**
- `sanity_check`'s new arm returns NotChecked with the advisor's reason, before `covering_statistics` and the sample.
- It sits after the no-rule return (Asserted, or a declared CRS with no rule) and after the `geo.bbox` return. This is Amendment 1 item 2 and Amendment 2 item 1 as built:
  - a file with no `crs` key opened under an assertion gets "no format rule was applied…", as before;
  - with a `bbox` member, the level is read from it;
  - otherwise, the advisor's reason.
- The covering's statistics are no longer read for such a covering (Amendment 1 item 6).

**Mutations:** M11, M13, M14 and the WD-11 sub-cases are in the worker's R4 table. I did not re-run anything.

## 4. The paragraph, at the level of the constitution

**Nothing in it promises more than §1 may claim.**
- Each tested claim is scoped "by the engine's tests" or "in one run of the app", and the claims are §1's: the record, set aside, identity/geometry, covering, reopen.
- Its "What the fix leaves" names §5's declared gaps: the nested decimal, the logical-only file, Null above 255, and Recover.
- The covering sentence ("a file with no CRS is no longer judged from those columns' values") holds in all three Amendment 2 cases: assertion, `bbox` member, neither. It does not claim NotChecked.

**What it says of `release/v0.2`, v0.1.0 and cost:**
- `release/v0.2` appears only in the heading "(not in `release/v0.2`)", as an exclusion. That is item 85's form and the human's approval of ADV-2026-12-18-44. It claims no behaviour of the fix there.
- The comment's "true of `release/v0.2` and of v0.1.0's engine" speaks of item 104's existing lines and their existing evidence, not of this piece.
- The pre-fix values are cited to run 3 and note N2. They are history, not a claim of the fix.
- No word of cost.

**Note N-2** (for the reviewer's clause read; not a finding of mine): "because nothing reads it" is true of every value-delivery path. However, `covering_statistics`'s statement, unchanged, returns every column's footer min/max rows and keeps only the covering's paths (Amendment 1 item 6). So for a file with an ordinary covering, the footer statistics of such a column pass through the engine and are discarded. The operator-observable guarantee (not seen, filtered, styled or exported) is supported.

## 5. Anything the build makes untrue

**In the form, the accepted ADRs and the constitution: nothing.**
- §0's D-1 ("selects only `name, num_children`") is a read-at-main disclosure, not a standing claim.
- docs/01, ADR-006 and ADR-010: the recorded type never enters a batch, stream or schema envelope; the column is refused before any projection.
- ADR-017 and ADR-023: refusal shapes are unchanged.
- SKP-V0.md: the shape is unchanged.

**Product doc comments the build leaves stale:** see Doc-1, Doc-2 and the Nit in item 7.

## 6. Posture

- **(a) docs/09: changes nothing.**
  - The one engine-authored statement selects four more footer-schema columns with the same bound path.
  - `declared_wide_decimal` matches DuckDB's own rendering of the logical type by fixed prefix, then `split_once` and `parse::<i64>`. It has no panic path; out-of-range values go to `Null` through `try_from`.
  - No caller text, grant, socket, network, extension or admission-parser change.
- **(b) ADR-019 and ADR-020: change nothing.** No ticket, consumer, origin or stream rule changes; only which columns a batch may carry.
- **(c) What the page may call, its commands and `capabilities/`: changes nothing.** No command, capability file or payload shape; only describe's values.
- **(d) List complete:**
  - the shell app (frontends/shell/src-tauri, which links spatial-engine and spatial-kernel);
  - `slice-host` (kernel/src/main.rs, kernel/Cargo.toml `[[bin]]`);
  - `publish-bundle` (kernel/src/bin/publish-bundle.rs);
  - kernel/examples/time-open.rs and kernel/examples/verify-bundle.rs;
  - engine/examples/make-fixture.rs;
  - every cargo integration-test binary of engine, kernel and src-tauri.

  A search of every Cargo.toml on the branch finds spatial-engine named only by engine, kernel and frontends/shell/src-tauri. renderer does not link it. The excluded crates (transport-bakeoff, the ADR-003 spike) do not name it.

## 7. Verdict

**PASS WITH NOTES.**

**Correctness:** none.

**Evidence:** none. Amendment 1 item 9's src-tauri cargo tests, which the worker left unrun, were run by the tester at b8d4db80: 131 passed, 0 failed, rc 0. R2's red runs (engine, kernel and e2e), R3, R4 (M1 to M16) and R5 are recorded.

**Architecture:** none.

**Documentation, must-fix before the merge** (not the human's wording; the words are left to the advisor, as the brief orders):
- **Doc-1.** In `sanity_check` (engine/src/dataset.rs), the comment above the covering-finding match says the reasons below are "two" and were recorded "before that decision moved". The match now has three arms, and the new `DeclaredWideDecimal` arm was not among those.
- **Doc-2.** The doc comment of `judge_covering` gives its outcome order as ending at "the first absent path". The function now returns `CoveringFinding::DeclaredWideDecimal` when no path is absent, and the comment does not say so.

**Nit:**
- `open_inner`'s 12.1(d) covering comment and `Dataset::no_covering_bbox_detail`'s doc each list why a declared covering is unusable (not addressable; a path the schema does not resolve). Neither names a covering so declared.
- Both are true but incomplete.

**Notes, none asking for a change:**
- **N-1.** The engine and kernel suites (R3) and R4 ran at 1965b2bd. The main-in merge (b8d4db80, clean) and the KNOWN-LIMITATIONS commit came after. At b8d4db80 the record holds only src-tauri's cargo tests, R7 and reopen.mjs. The engine and kernel suites at the head rest on the branch's CI at 3166d3ae, which the merge check should read.
- **N-2.** "because nothing reads it", in item 4 above.
- **N-3.** The quotation comparison was by eye, not by recomputed hash. I had no shell.

## Files read

Under D:/wt/read-main-d432ca8d:
- governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md: whole, with Amendments 1 and 2.
- state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-architect-3.md: whole.
- state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-18-the-wide-decimals-containment-on-main-r7s-window-strings-and-the-known-limitations-paragraph-under-item-104.md: whole.
- state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-build-worker-report.md: whole.
- state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-build-tester-report.md: whole.
- state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-main-in-worker-report.md: whole.
- The known-limitations worker report is not on main.
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-51-the-wide-decimal-containments-form-for-main-its-open-points-ruled.md: items 2 to 8.
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md: the first 20 lines (item 1).
- A search of state/directives for the header quote.
- engine/src/dataset.rs: covering_not_addressable_reason through read_file_names, and judge_covering and field_path_exists, for comparison.
- governance/PLAN.yaml: a search for the evidence PRs 450 to 456.
- docs/01_Principles.md: whole.
- docs/adr/ADR-006-lineage-undo-side-effects.md: by search.
- docs/adr/ADR-010-render-frames-origins-boundaries.md: by search, and its "Where the tag lives" paragraph.
- docs/02_Architecture.md: the engine's module-map row.
- docs/09_Security_and_Privacy.md: its headings and threat lines, by search.

Under D:/wt/wd-build:
- engine/src/dataset.rs:
  - `open_inner`, from the CRS admission to `Ok(Self)`;
  - `no_covering_bbox_detail`;
  - `sanity_check`, from the rule match to the sample;
  - `CoveringFinding` and its `detail`;
  - `NameNode`, `declared_wide_decimal`, `record_declared_decimals`, `read_file_names`, `check_names_align`, `PathWalk`, `judge_covering` and `field_path_exists`;
  - the test module's T-ALIGN helper and WU-1 to WU-3;
  - searches for the new symbols, `file_schema` and `covering_statistics`.
- engine/src/fixture.rs: its item list by search.
- engine/src/lib.rs, engine/Cargo.toml, kernel/Cargo.toml and the root Cargo.toml: by search.
- Every Cargo.toml on the branch: a search for spatial-engine and spatial-kernel.
- engine/src/stream.rs: `admit_projection`.
- engine/src/predicate.rs: `identity_alias_ambiguity` and `namespace_admit`.
- engine/src/lod.rs: `identity_file_index`.
- kernel/src/skp.rs: describe's `schema` mapping.
- kernel/src/session_history.rs: `style_params`' match compile and `dependencies_json`.
- kernel/src/publish/mod.rs: the preflight's projection and `schema_for_style`.
- kernel/tests/wide_decimal_set_aside_skp.rs: its function list.
- engine/tests/wide_decimal_set_aside.rs: a search for timing terms.
- frontends/shell/e2e/wide-decimal.mjs: its header, `dropFolders`, and the step run and `finally`.
- frontends/shell/e2e/README.md: the new entry.
- frontends/shell/package.json: the new script line.
- frontends/shell/src/project/openProject.ts: a search for `columns`.
- KNOWN-LIMITATIONS.md: item 104 and the paragraph and comment after it, plus the paragraph and comment before it.
- protocol/skp/SKP-V0.md, docs/adr/ADR-017 and docs/adr/ADR-023: a search for `arrow_type`.
- The globs of examples and bins.
- D:/wt/wd-build/.git: the one-line pointer file only.

REPORT PATH: state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-build-architect.md

No call was refused.

---

*Custodian's filing note (2026-12-19): the architect's hand-back, whole, as it arrived; by the facts script, opus alone, no call on the main checkout; the one match is the text of its own hand-back. The branch's remote head at filing was 3166d3ae4320e81b090e385df3940bbb69ccc2c0. Both build gates name the same must-fix comments in engine/src/dataset.rs, in words that differ; the words go to the advisor.*
