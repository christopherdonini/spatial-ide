VERDICT: PASS WITH NOTES — cut/strings-g-ac10-wire-refusals-13-to-20 @ 1e9180f1b05d569bbd6eedba19684741fbc5f07c; clauses hold 19 of 19; byte check as reported; mutations as recorded 10 of 10; comments true; §3.2 test proves; §3.3 note true; checks before the lease unchanged; detail shown yes; U+0000 outside not_addressable none; doc line agrees; clippy by ADV-2026-12-18-01 holds; overrun in scope; rules kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches the shell app binary and the engine and kernel cargo integration-test binaries

Branch and commit reviewed: cut/strings-g-ac10-wire-refusals-13-to-20 @ 1e9180f1b05d569bbd6eedba19684741fbc5f07c (base c943ade863a73eb2f14e8adc8f27a17c46036cde). Records read at 66fdad7cbc59f4aac582b7764e14bda57cde5614.

## Checks 1 to 15

**1. The §2.1 clauses: 19 of 19 hold.** All were read at HEAD in `engine/src/attributes.rs`, unless another file is named.
- 13a holds. `admit_projection` pass 2 returns `ColumnDuplicated` when `seen.contains(&name)`. D-4 stands.
- 13b holds. It is an instruction, and the same pass admits a list without the repeat.
- 14a holds. `check_geometry_and_identity` refuses on `name == geometry_column`, and the `ColumnIsGeometry` doc is unchanged.
- 14b holds. It is an instruction.
- 15a holds, with corner D-5 (Amendment 2 item 2). The arm guard is `column == id_column`. `id_column` is `identity().source().source_column()` (`Dataset::admit_projection`, `engine/src/stream.rs`). Pass 1 refuses a literal `id` with that `id_column`.
- 15b holds. It is an instruction.
- 16a holds. The sentence shows only when `nul_offset.is_some()`, and `render_visible_escape(column)` renders the name.
- 16b holds. `probe_schema` (`engine/src/dataset.rs`) names each field by its DESCRIBE-bound name, through `Field::new(bound_name, …)`.
- 16c holds. The sentence shows only when `exported` is `Some`. `EXPORTED_NAME_KEY` is set only where the export name differs from the bound name.
- 16d holds. `NotAddressableFact::render` states the fact in both of its arms, and the check refuses before any statement.
- 17a holds. Pass 1 returns `ColumnUnknown` when the name is not in `file_schema`, and `id` is taken before that check.
- 17b holds. `kept` is the `known_columns` names without a comma. The sentence is written only when `kept` is not empty, which is the preamble's "only the parts that apply".
- 18a holds. `kernel/src/skp.rs` `build_viewport_query` matches `Some(names) if names.is_empty()` and returns `ProjectionEmptyList`.
- 18b holds. `None` yields no projection.
- 19a holds. `saw` is `names.len()`.
- 19b holds. `limit` is `MAX_PROJECTED_ATTRIBUTES` (32), checked before any name.
- 20a holds. `arrow_type` is `field.data_type().to_string()` in `type_check`.
- 20b holds. `TypeNotAdmitted` comes only from `type_check`'s `map_err` on `admit_attribute_type`.
- 20c holds. `admit_attribute_type` and `is_admitted_scalar` admit `Utf8`, `Boolean`, the signed and unsigned 8/16/32/64-bit integers, `Float32`, `Float64`, and a `Dictionary` over one of those. Text exported only as `Utf8` rests on that function's own doc.
- The advisor's sentence holds. `omitted = known_columns.len() - kept.len()`, and `known_columns_wire_field` leaves out exactly the names with a comma.

**2. The §4.4 output (`w-30-bytecheck.out`), read whole: as reported.** It has 27 lines, every one reads EQUAL, and the last is `ALL EQUAL`.
- Lines 1 to 8 are (a), 9 to 16 are (b), 17 is (c), 18 to 25 are (d) and 26 is (e).
- I checked the byte counts by arithmetic against block (iii) lines 82 to 96:
  - 16 is 210 + 3 = 213, because U+2400 (3 bytes) becomes the six-character `\u0000`;
  - 13 becomes 80 and 15 becomes 98 when the placeholder replaces the value;
  - 19 is 63 + 8 = 71;
  - 20 is 208 + 11 = 219;
  - 17 is 96 − 24 = 72 for the head and the list.
- I also compared each New by eye with block (iii) and with the product `write!` strings, the kernel literal, the eight fixture `message` lines and the nine test literals. All match, the curved quotation marks included.
- I could not read: the script `w-10-bytecheck.mjs` (not in the brief's file list), so I cannot say how (b) "as the compiler reads them" or the span split of (d)16 was done; and the `new*.txt` cuts.

The output's lines 4, 23, 26 and 27, whole:
```
EQUAL (a) 16 fixture protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json vs block (iii) line 88 [213 bytes vs 213 bytes]
EQUAL (d) 16 ColumnNameNotAddressable spans (3 fixed spans, 2 slots) vs block (iii) line 88 [210 bytes vs 210 bytes]
EQUAL (e) advisor sentence in 17 arm (after one space) vs ADV-2026-12-15-07 fenced line 51 (item 10) [56 bytes vs 56 bytes]
ALL EQUAL
```

**3. The mutation records: 10 of 10 stand in their logs.**
- **No record comment for any of the ten exists at HEAD.** A Grep of the four changed code files for M-13 to M-20 and for a G-AC10 `RECORDED MUTATION` found none. So I held the worker report's table, which is a lead, against `w-20` to `w-29`.
- Each log shows the change made, the named test FAILED with exit code 101, the file restored with the same sha256, `FAILED AS PREDICTED`, and `rc=0`.
- M-13, M-14, M-15, M-18, M-19 and M-20: `every_live_projection_refusal_equals_its_committed_error_fixture` panics at line 842 of `kernel/tests/skp_projection.rs`, the `live == fixture` assert, on the named case. Line 842 is the same line at HEAD.
- M-16 and M-17 add the engine test. M-16's panic is at line 1094 and M-17's at line 1133. **Those are lines of the mutated file.** At HEAD the first asserts are at lines 1113 and 1138 of `engine/src/attributes.rs`. See finding R-2.
- M-16b panics at line 1121 and M-17b at line 1142. Both mutations keep the line count, so these are HEAD's lines: the third assert (`"abc"`, `Some("ab")`, `None`) and the second assert (`["a,b"]`).
- I cannot say from these logs whether the tree was clean after the run: they hold no porcelain line.

Whole lines, from `w-23-mut-M-16.log` and `w-28-mut-M-16b.log`:
```
M-16:   |   left: "refused: `nu\\u0000l` is not addressable — d"
M-16b:   |   left: "refused: the field name “abc” contains a hidden null character (U+0000). DuckDB recognizes the full name but reports it as “ab” in its Arrow output. The app cannot reliably select the intended field."
```

**4. The §2.2 comments: all true at HEAD.**
- The comment above `impl std::fmt::Display for ProjectionError` matches the form's New. The arms marked AC10 are 13, 14, 15's first arm, 16, 17, 19 and 20, and the second identity arm is unmarked.
- Item 20's line stands, word for word, in each of those seven arms.
- The line in 17's arm naming the advisor's sentence is there.
- 16's arm comment is Amendment 1 item 5's text, byte-equal by eye. It is true: N-15 (`engine/tests/b1_projection_hostile_names.rs`) pins the key exactly at the U+0000 positions of cases c01 to c06.
- The kernel's `viewport_query_build_error_of` comment is the four-line New of §2.2.
- The doc sentence appended to the variant is true: `exported` is `fact.exported`, which is set only where the names differ, and `detail` is `fact.render()`.
- The unchanged comments, `ColumnUnknown`'s "rather than silently listing a superset", C-c, the `ColumnIsGeometry` and `ColumnIsIdentity` docs, the `From` arm's 12.1(e) and the kernel's 12.1(f), stay true.
- Outside §2.2 and not this piece's text: `ProjectionError`'s enum doc still says "six new `skp.projection_*` wire codes", and the enum now has seven variants. This was true at the base already.

**5. The §3.2 test proves what §3.2 says it proves.**
- `SkpError` derives `PartialEq` and `Deserialize`, with `deny_unknown_fields`, and its `fields` is a `BTreeMap` (`protocol/skp/src/v0/error.rs`). So `assert_eq!(live, fixture)` compares `code`, `message` and every key and value.
- The second assert pins each message to the test's own literal.
- The cases use X9's columns. `column_unknown` queries a third dataset written with `write_hostile_names(…, "id", [area, zone])`, so its live `known_columns` is `id,geometry,area,zone`.
- Both written parquet files are hash-checked as unchanged.
- The test passes in `w-11`, and each of M-13 to M-20 turns it red on its own case.

**6. The §3.3 note in `protocol/skp/SKP-V0.md` is true.** It sits at the end of §9.5, just before "### 9.6 Data plane".
- Each clause holds: the codes, `fields`, the order (`admit_projection` and `build_viewport_query` are untouched) and the pre-lease, pre-mint place are unchanged; the eight fixtures carry the New; `protocol/data-plane/` is not in the numstat; and `SkpError` is untouched.
- §4 item 13 makes a field change a version change. A changed `message` value is not a field change.
- §9.5's sentence that the `message` states the omission stays true.
- I cannot check the date 2026-12-17 against the commit date, because I had no git access.

**7. Answered in so many words.**
- The codes, the keys, the order of the checks and their place before any lease or mint are unchanged.
- **The app shows `detail` to the user.** `ConsolePanel.tsx` renders `<RefusalBlock refusal={formatRefusal(vm.refusal)} …/>`. `formatRefusal` passes every `fields` entry, and `RefusalBlock.tsx` lists them in `.admission-refusal-fields`. `surfaceRegistry.ts` has `{ class: "A", command: "viewport_query", lane: "stream" }`.
- This goes to the advisor as OP-1. I propose nothing.

**8. Amendment 2 item 1.**
- **No line of the piece outside `not_addressable` tests a name for U+0000.** A Grep of the diff for `\0`, `u{0}`, `contains(` and `find(` finds only test inputs (`"nu\0l"`, `"nu\u{0}l"`), literals and comments.
- Sentence 1 reads `nul_offset.is_some()`.
- The arm escapes names through the unchanged `addressability::render_visible_escape`. Its body tests `contains('\0')` only to render the name, it is the escape §0.2 requires, and it lives in the module the "one classifying function" doc names.
- The variant carries `column`, `detail`, `exported` and `nul_offset`. In `check_geometry_and_identity`:
  - `detail` is `fact.render()`;
  - `exported` is `fact.exported.clone()`;
  - `nul_offset` is `fact.nul_offset`;
  - `column` is `field.name().clone()`, unchanged from the base. That equals `fact.bound` by construction, since `not_addressable_for_field` passes `field.name()`, but it is not written as `fact.bound`.

**9. Amendment 3 item 2: the doc line agrees with the struct's doc.**
- The member's line is `/// The byte offset of the first U+0000 in the bound name, where it carries one, as the engine's fact gives it.`
- The doc of the struct `NotAddressableFact` says "the byte offset of the first U+0000 in the bound name, where it carries one".
- They agree, and `not_addressable` computes it as `bound.find('\0')`, which is a byte offset.

**10. Clippy, by ADV-2026-12-18-01's reading (Amendment 4 item 1): it holds.**
- `w-02` (base, `-D warnings`, rc=101) has two errors, in renderer\src\canonical.rs and renderer\src\style.rs.
- `w-13` (head, `-D warnings`, rc=101) has those two, plus engine\src\app_dirs.rs ("variant name ends with the enum's name") and engine\src\dataset.rs ("very complex type used").
- `w-03` and `w-14` (no `-D`, rc=0) each hold the same 13 findings, by lint, file and line:
  - renderer: 2;
  - engine: app_dirs, dataset and the lod_tier_builder test;
  - kernel: permission\boundary, publish\mod, skp.rs twice, lib.rs twice, the partitioned_refusal test and the publish-bundle bin.
- Each head finding stands in at least one base log, and the two no-`-D` runs hold the same findings.
- **A base finding does stand in a file the piece changes:** kernel\src\skp.rs, "very complex type used", at lines 277 and 1085 in both no-`-D` logs. The piece's hunks in that file are at 1895 and 1987, and the findings are identical at head. Amendment 4's "neither" refers to the two engine findings and stays true.
- Neither `-D` run reached the piece's files. The evidence for them is the no-`-D` pair, which linted test targets.
- The logs do not carry the command line.

The comparison output, `w-15-cmp.out`:
```
head findings 4+13; base 2+13; not-in-base 0; nodeny base==head true
```

**11. The overrun is in scope.**
- The numstat is 298 + 45 = 343 changed lines over 13 files: `engine/src/attributes.rs` 127/30, `kernel/tests/skp_projection.rs` 153/1, `kernel/src/skp.rs` 6/6, the b1 test 2/0, SKP-V0.md 2/0, and the eight fixtures 1/1 each.
- That is over Amendment 2 item 4's 300. It is recorded as class 8 (Amendment 3 item 3), and §7's line is unedited at 66fdad7c.
- Every file is one §7 names, every hunk serves the form's purpose, and each fixture's diff is its `"message"` line only.

**12. The worker's checks against its logs.**
- `w-31-cites.log` ends with the line below and holds no exit-code line. The report's "verify-cites printed rc=0 (w-31-cites.log)" is not shown by that log (finding R-3).
  ```
  verify:cites PASS — every rooted (in-tree) path:line reference across 5744 file(s) resolves. (308 loose reference(s) advised above.)
  ```
- `w-32-quotes.log` ends with the line below and has no exit code, as the report declares.
  ```
  verify:quotes PASS — 422 checked, 390 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 987 ruling cites resolved, 0 ruling-cite errors.
  ```
- The tests are green:
  - `w-10` ends `rc=0`. Its first result line is `test result: ok. 229 passed; 0 failed; …`, and both new engine tests and N-1a, N-1 and N-15 are `ok`.
  - `w-11` ends `rc=0`. It shows `every_live_projection_refusal_equals_its_committed_error_fixture ... ok`, with X9, K-2, K-5, N-3 and N-4 `ok`.
  - `w-12` ends `rc=0`. It shows `every_new_projection_error_fixture_round_trips ... ok`.

**13. The three rules.**
- §10's three lines are the same words as lines 20 to 22 of the filed message. I compared them character by character by eye; I had no shell, so no byte check was run.
- Rule 1 is not touched: no operation, button or count changes, and the diff holds no file under `frontends/`.
- Rule 2 is not touched: no scroll handler or control changes.
- Rule 3 is not touched: no tool or camera code changes, and the refusal stays synchronous and pre-mint.
- All three are kept.

**14. Posture.**
Posture (a): changes nothing. Docs/09's grants, threats and telemetry are untouched, the names already stood in these messages, and the visible escape is kept in 16 and 17. The raw-name arms are reached only after the addressability check, or for the literal `id`.
Posture (b): changes nothing. `protocol/data-plane/` has an empty diff, and ADR-019 and ADR-020 admission is untouched.
Posture (c): changes nothing. No Tauri command, no `capabilities/` file and nothing under `frontends/` changes.
Posture (d): reaches the shell app binary, where the messages reach the page through the Tauri `viewport_query` command in `frontends/shell/src-tauri/src/commands.rs`, and the engine and kernel cargo integration-test binaries, `b1_projection_hostile_names` and `skp_projection` among them. `slice-host` (`kernel/src/main.rs`, no SKP host) and `publish-bundle` link the changed crate but render none of the eight: publish renders `From<ProjectionError> for EngineError`, whose texts are unchanged. This is as Amendment 1 item 4 predicts.

**15. Architecture: no boundary crossed.**
- The engine's `Display` produces the text, and the kernel's `projection_error_of` and `viewport_query_build_error_of` map it onto SKP control-plane errors (docs/02; docs/10). There is no data-plane, MCP or hot-path change (ADR-004 is not engaged), and ADR-010 is not engaged.
- Every match stays exhaustive with no wildcard arm.
- The two new `pub` variant fields have a product caller in the `Display` arm (ADV-2026-12-17-55 item 1).
- The seam is written against the real `SkpError` (`PartialEq`, `Deserialize`) and is proven end to end through `SkpHost::viewport_query` against the committed fixtures.
- The round 7 operator-visible-text rule gives way for these eight messages under the human's own wording (ADV-2026-12-06-14 item 4, as approved; ADV-2026-12-15-07 item 12), and the comments record it.
- SKP-V0.md §4 item 13 needs no version bump.

## Findings
None blocks. Each Documentation finding is must-fix before the merge.

- **R-1 (Documentation, the worker's words).** The doc of `every_live_projection_refusal_equals_its_committed_error_fixture` in `kernel/tests/skp_projection.rs` says "(X9, above, compares the key sets only)". X9 also asserts the `code`.
  - My words, as the replacement: "(X9, above, compares the code and the key sets only)".
  - Clause check: X9 asserts `err.code == fixture_code` and `live_keys == fixture_keys`, and compares nothing else with the fixture.
- **R-2 (Documentation, record).** No mutation record for the ten is in HEAD's tree, and the worker report's lines for M-16 (1094) and M-17 (1133) are lines of the mutated file. Where the ten are recorded (the PR body, or wherever §4.3's "recorded with it" lands), replace those two cells with my words:
  - M-16: "engine: `assertion `left == right` failed` at line 1094 of the mutated file (line 1113 of engine/src/attributes.rs at 1e9180f1)";
  - M-17: "engine: `assertion `left == right` failed` at line 1133 of the mutated file (line 1138 of engine/src/attributes.rs at 1e9180f1)".
- **R-3 (Documentation, record).** "verify-cites printed rc=0 (w-31-cites.log)" is not shown by that log. My words: "verify-cites: its log (w-31-cites.log) ends with its PASS line; the exit code is not in the log."
- **R-4 (Documentation, record; only if carried into the PR body).** "Arms 13, 14, 15 (first arm), 19 and 20 each gain the line" should name 16 and 17 as well. My words: "Arms 13, 14, 15 (first arm), 16, 17, 19 and 20 each gain the line".

## Files read
- **Records** (at D:/wt/read-main-1218g):
  - the form, whole;
  - block (iii), whole;
  - lines 20 to 22 of the 2026-12-17 design-direction message;
  - ADV-2026-12-15-07, -17-55, -17-58, -17-59 and -18-01, whole;
  - the two stop consults (step 5 and step 8), whole.
- **Custodian files**, whole: `diff-wire.txt`, `numstat.txt`, `worker-report.md`.
- **Worker logs:**
  - whole: `w-15-cmp.out`, `w-30-bytecheck.out`, `w-20` to `w-29`;
  - by Grep, with their first lines read: `w-02`, `w-03`, `w-13`, `w-14`;
  - by Grep: `w-10`, `w-11`, `w-12`;
  - by Grep, with their tails read: `w-31`, `w-32`.
- **Build** (D:/wt/gac10wire):
  - `engine/src/attributes.rs`, whole;
  - `engine/src/addressability.rs`, whole;
  - `kernel/src/main.rs`, whole;
  - in part:
    - `engine/tests/b1_projection_hostile_names.rs` (N-1a, N-15);
    - `kernel/tests/skp_projection.rs` (lines 1–140 and 580–714, the rest from the diff);
    - `kernel/src/skp.rs` (1870–2069, 2180–2204);
    - `engine/src/stream.rs` (965–1009);
    - `engine/src/dataset.rs` (`probe_schema`, by Grep);
    - `protocol/skp/SKP-V0.md` (242–253, 312–316, 1281–1340);
    - `protocol/skp/src/v0/error.rs` (by Grep);
    - `frontends/shell/src/skp/__tests__/fixtures.test.ts` (540–559);
    - `frontends/shell/src-tauri/src/commands.rs`, `RefusalBlock.tsx`, `formatRefusal.ts`, `surfaceRegistry.ts` and `docs/README.md`, by Grep;
  - the fixtures, through the diff only.

## Paths needed and not given
- The script `D:/wt-data/gac10wire-build-1217/w/w-10-bytecheck.mjs`, for how (b) and (d)16 were done.
- The HEAD commit message, to see whether it holds the mutation records.

## Departures
1. A Grep for `SkpHost::new` over all of D:/wt/gac10wire, excluding tests, listed file names under `state/`, `governance/` and `docs/adr/`. I saw names only, no content.
2. Greps over `*.rs` and `fn main(` reached `renderer/`, `protocol/transport-bakeoff` and `kernel/examples`. I saw file names only.
3. Four changed files were read in part, not whole: the b1 test, `skp_projection.rs`, `kernel/src/skp.rs` and SKP-V0.md.
4. No shell was available, so the §10 comparison and the byte counts were checked by eye and by arithmetic, not by script.

REPORT PATH: state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-13-to-20-build-architect.md

No call was refused.
