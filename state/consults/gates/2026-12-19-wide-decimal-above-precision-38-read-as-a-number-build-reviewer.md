VERDICT: PASS WITH NOTES — the wide-decimal containment build at 3166d3ae: files 9 of 9; ceilings all within; sights none; tests named present 24 of 24; mutations evidenced 14 of 14; merge by git yes; paragraph bytes equal; clauses 55: true 55, untrue 0, not settled 0; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete — reviewed: cut/wide-decimal-above-precision-38-read-as-a-number @ 3166d3ae4320e81b090e385df3940bbb69ccc2c0

Under the proportional-gates rule, nothing blocks. There are no Correctness findings. The Evidence items are notes only. Two Documentation findings (D1, D2, both in code comments) are must-fix before the merge, and their words are left to the advisor.

## 1. Scope and ceilings

- After `git fetch -q origin`, origin/main was d432ca8d375fbf1e116b5ec64c55d93c14941af8. The merge base is 13e7165bc9f6d6cb47efb9e452f323baa32e9734.
- The five branch commits are b17db5727, 4c4a085ca, 1965b2bd5, b8d4db809 and 3166d3ae4, as the brief gives them.

Three-dot numstat `origin/main...3166d3ae4`, whole (s1.log), against Amendment 1 item 10's ceilings:

| File | Added + removed | Ceiling |
|---|---|---|
| KNOWN-LIMITATIONS.md | 3+0 = 3 | 14 |
| engine/src/dataset.rs | 205+12 = 217 | 300 |
| engine/src/fixture.rs | 234+0 = 234 | 250 |
| engine/tests/wide_decimal_set_aside.rs | 518+0 = 518 | 640 |
| frontends/shell/e2e/README.md | 12+0 = 12 | 15 |
| frontends/shell/e2e/wide-decimal.mjs | 307+0 = 307 | 380 |
| frontends/shell/package.json | 1+0 = 1 | 3 |
| kernel/tests/manual_walkthrough_fixtures.rs | 17+0 = 17 | 50 |
| kernel/tests/wide_decimal_set_aside_skp.rs | 379+0 = 379 | 380 |

- Total: 1,688 of 2,032, over 9 files. Every file is within its ceiling. No file is outside the form's list.
- The package.json change is one `e2e:wide-decimal` script line, placed after `e2e:reopen` in the middle of the list, so no comma had to change elsewhere.

## 2. Block on sight (§8), each item

1. **Absent.** No commit of the branch is an ancestor of origin/release/v0.2 (each `merge-base --is-ancestor` gave rc=1). `git grep record_declared_decimals origin/release/v0.2` gave rc=1. No Cargo file is in the diff.
2. **Absent.** None of attributes.rs, predicate.rs, identity.rs, stream.rs, lod.rs, protocol/ or renderer/ is touched. On the kernel and shell side, only tests, e2e and the one package.json script line changed.
3. **Absent.** `record_declared_decimals` records only `Decimal256(p, s)` or `Null`. `admit_attribute_type` (engine/src/attributes.rs) admits neither: its final arm refuses them. `identity::admit_column_type` admits only integer types, and `admit_match_type` (renderer/src/compiled.rs) admits only text types.
4. **Absent.** `record_declared_decimals` maps only top-level fields whose node has a `declared_decimal`, and keeps every other field. WD-12 compares every other field, including struct `s` with its decimal(39) child, against DuckDB's export.
5. **Absent.** `declared_wide_decimal` reads only converted_type, precision, scale and logical_type. The select names no type, type_length or duckdb_type column.
6. **Absent.** The only new product strings are the two texts, in `CoveringFinding::detail` and `sanity_check`'s new arm. By script, the form's detail text occurs twice in dataset.rs at H (once on its own and once as the start of the reason). The form's reason text occurs once. Both are on one line.
7. **Absent.** The added `pub` lines are `WideDecimalShape`, `write_wide_decimal` and `write_wide_decimal_low`, all in engine/src/fixture.rs. The new dataset.rs functions and the new variant are private.
8. **Absent.** The only edit inside an existing test is the `node` helper in the dataset.rs test module, which gains `declared_decimal: None`. The one rewritten test line (4c4a085ca) is in the new WD-12 and changes its `query_arrow` argument, not an assertion.
9. **Absent.** The open adds one footer-schema select (`parquet_schema`) and reads no column values.
10. **Absent.** Item 3 below shows the paragraph equals the fence byte for byte, and item 104's four lines are untouched.
11. **Absent.** The README says the suite makes no performance claim. The per-step milliseconds the suite prints are harness output, not a claim.
12. **Absent.** No file under frontends/shell/src is in the diff.

## 3. The change against §2 and the amendments, by symbol

- **§2.1 `read_file_names`:** the statement is exactly the form's, still inside `cancellable`, and is read into a six-member tuple (`SchemaRow`) of the form's types. `NameNode` gains the private field `declared_decimal`, set on every row at any depth. The tree's construction and its refusals are unchanged, and the `node` helper sets the field to None. This matches the form.
- **§2.2 `declared_wide_decimal`:**
  - The converted arm is `DECIMAL` with a precision, taking `scale.unwrap_or(0)`.
  - The logical arm parses `DecimalType(scale=<s>, precision=<p>)`, and every step returns None on a mismatch, so it cannot panic.
  - Each arm is kept only when p > 38. The result is `wide(logical).or(wide(converted))`, so the logical values win where both hold.
  - This matches the form. The `unwrap_or(0)` is a default for a missing scale, which is the format's own default for DECIMAL.
- **§2.3 `record_declared_decimals`:**
  - It is called in `open_inner` right after `check_names_align` and before `check_geometry_column`, and rebinds `file_schema`.
  - Fields are paired by position (zip). `check_names_align` holds the two counts equal.
  - It records `Decimal256` when `u8`/`i8` `try_from` succeeds and `Null` otherwise. Name, nullability, field metadata and schema metadata are kept, and nested fields are untouched.
  - No array, cast or IPC schema is built from a recorded field. The consumers of `file_schema()` I read are describe (`to_string`), `admit_projection` (refuses), `namespace_admit` (refuses), `style_params`/`dependencies_json` (type text) and publish's `schema_for_style` (compile matches types only). `lod.rs` `identity_file_index` compares names only. `build_sql` selects the identity, the geometry and admitted fields. Invalidator 4 is not found.
- **§2.4 the covering:**
  - `PathWalk::Resolves { declared_decimal }` takes the leaf node's value after the misbound check.
  - `judge_covering` keeps U+0000 first, then refuses on an ambiguous, misbound or inconsistent path, then takes the first absent path. It returns `absent.map(Absent).or(wide)`, where `wide` is the first of xmin, ymin, xmax, ymax whose leaf declares a decimal above 38.
  - `detail()` renders the path through `render_visible_escape`. The `sanity_check` arm uses the raw path, as the `Absent` arm uses `{missing}`, and returns before `covering_statistics` and the sample.
  - The covering is None whenever there is a finding, through `open_inner`'s `covering_finding.is_some()`.
  - This matches the form and Amendment 2 item 1: an asserted file returns "no format rule was applied…" before the covering, and a `geo.bbox` member is still read first.
- **§2.5:** nothing else in product code changed. The `PathWalk::Ambiguous` rustfmt reflow changes no behaviour.
- **§2.6:** the fixture writers use `ArrowWriter` for Decimal128/256 and `SerializedFileWriter` for the byte-array decimals and FLBA(34). Their callers are the two test files and `generate_the_wide_decimal_fixture`.
  - DG carries `columns.d`, a copy of `columns.geometry` (Amendment 2 item 2).
  - DM holds every admitted type (UInt64 is `id`, Int64 is `k`), `dec` as Decimal128(10, 2), and struct `s` with child `c` of Decimal256(39, 0) (Amendment 1 item 5).
  - No covering fixture has a `bbox` member.
  - DC-L's boxes select ids {2, 3}, worked out from the box arithmetic against WD-11's bbox.
- **§2.7:** see items 3 above and 6 below.

## 4. Tests

**Presence, by script (s15.log): 24 of 24.**
- The 21 Rust tests the form names, each a `#[test] fn` of the named name in the named file: WD-1 to WD-7, WD-9 to WD-13, WU-1 to WU-3 and WK-1 to WK-6. WD-8 is the declared gap, with a comment.
- E2E-1's three steps, E-OPEN, E-FILTER and E-REOPEN, each a `runStep`.
- The ignored `generate_the_wide_decimal_fixture` is present.

**Assertions against their rows:**
- Each assertion tests what its row claims. For WD-5, the file list is Amendment 1 item 5's, and it also asserts that the unprojected frame is `["id","geometry"]`.
- WD-11 (i) to (iv) are as the row and Amendment 2 have them. WD-12 includes struct `s`.
- WU-1 and WU-2 carry Amendment 1's added assertions: (41, 2), and `x_1`/`x` paired by position.
- WK-4 edits the saved file by bytes and issues the predicate from the reopen reply.
- No assertion of an existing test changed.

**R2, red first:** worker report, at 4c4a085ca, whose product code is main's at 4f0a6c61.
- Engine: 2 passed (WD-1, WD-5) and 10 failed. Kernel: 0 passed and 6 failed. Each first failure line is as the form predicts.
- WU red: `--no-run` rc=101 with 13 errors (E0425 and E0560), not committed.
- e2e: tester's third start, t-19-r2c.log, at 4c4a085c, rc=1, `[E-OPEN] FAIL` with "the field list shows d with the type "Float64", expected "Decimal256(39, 0)"". The first two starts ended at the attach wait; the stopped report records them.

**Green runs:**
- R1 engine (w-33): exit 0, 562 passed, 0 failed, 20 ignored.
- R3 kernel (w-34): exit 0, 624 passed, 0 failed, 51 ignored, with `wide_decimal_set_aside_skp` 6 passed.
- R5: `admission_property_campaign` exit 0 with 4 passed; `skp_projection` exit 0 with 15 passed.
- Amendment 1 item 9's src-tauri run (tester step 9, t-23) at b8d4db80: rc=0, 131 passed, 0 failed.
- R7 (t-25) at b8d4db80: rc=0. E-OPEN, E-FILTER and E-REOPEN each PASS, and FIXTURES PASS.
- reopen.mjs (t-29): rc=0, 12 step lines PASS.
- Fixture W is the same at both revisions: sha256 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a.
- By `git diff --stat 1965b2bd5 3166d3ae4`, the code tree (engine, kernel, frontends, renderer, protocol and the Cargo files) is unchanged, so these runs hold at H.

**R4, M1 to M14:** the worker's R4 table records each as "red as named", with logs w-37 to w-54 and the tree restored to rc=0 between mutations.

| Mutation | Failed in the worker's run |
|---|---|
| M1 | WD-2/3/4 among the engine failures, and WK-1 to WK-6 |
| M2 | WD-1 |
| M3 | WD-2 and WD-6 |
| M4, M5 | WU-1 |
| M6 | WD-7 and WU-1 |
| M7 | WD-9 |
| M8 | WD-10 |
| M9a | WD-12 and WD-5 |
| M9b, M10 | WU-2 |
| M11, M13, M14 | WD-11 |
| M12 | WU-3 |

All 14 are evidenced at test level. M15 and M16 are also recorded red (WD-13 and WD-12). This rests on the report: I did not read the logs, which are outside my folders.

## 5. The merge commit b8d4db809

- Its parents are 1965b2bd5 and 13e7165b, and its tree is 0d1bd0ca.
- `git show --cc` prints an empty combined diff (0 lines), so no line was resolved by hand.
- `git merge-tree --write-tree` of the two parents gives the same tree, 0d1bd0cadb4888cb197c8a3e28ef8fab98d5a0aa, with rc=0.
- Main changed none of the piece's files between 4f0a6c61 and 13e7165b except KNOWN-LIMITATIONS.md, which the branch had not touched then.
- This agrees with the main-in report. Merge by git: yes.

## 6. The paragraph, clause by clause

**Bytes, by script (s5.log):**
- The ruling's fence is 3 lines, 5666 bytes, sha256 a9ce6a2c49262bf6d9b8889c29279cf3e97d570daebed1a1833b63753d4c50b4. That equals the ruling's figure.
- KNOWN-LIMITATIONS.md lines 248 to 250 at H: line 248 is empty; together they are 5666 bytes with the same sha256, equal byte for byte.
- The file at H is 645 lines, 354548 bytes, sha256 18a1cdeeeb0933ee3f15580e35700f50f06f5b4d6d8c3a1c838085866acda93d, with no CR.
- At b8d4db809 it is 348882 bytes, sha256 967cf8fa3e5d7631a6a18420eb0be8dff1b1c4decb1bc518f287e3857425cef6, equal to main's at d432ca8d.
- H equals b8d4db809 with the fence inserted after line 247. Line 247 is the last line of item 104's comment, and line 251 is empty before "## On main since v0.1.0".
- `git diff --numstat b8d4db809 3166d3ae4`: `3	0	KNOWN-LIMITATIONS.md`.

**Clauses** (my split, paraphrased labels; the "rests on" column names what I read):

| # | Clause | Rests on | At H |
|---|---|---|---|
| P1 | "On main (not in release/v0.2)" | no branch commit is in release/v0.2 | true |
| P2 | PLAN node named | the node exists in PLAN.yaml | true |
| P3 | a top-level declared decimal above 38 is no longer read as a number | `record_declared_decimals`; WD-2/6/7/9; WD-5's frame carries no `d` | true |
| P4 | recorded by declared type, Decimal256(39, 0) at (39, 0) | WD-2 | true |
| P5 | set aside by name as other unread types are | `admit_attribute_type`'s final arm; WD-3/4 | true |
| P6 | other columns stay usable | WD-5, WD-12, WD-11 `k` | true |
| P7 | precisions 39/57/76 stored in 17/24/32 bytes | WD-2/WD-6 on D39/D57/D76, written by ArrowWriter; run 3's footer table shows that writer storing FLBA 17/24/32. No test asserts the width. | true |
| P8 | 39 and 40 as byte arrays | DB39/DB40, `binary`; WD-6 | true |
| P9 | 40 with scale 5 | DS; WD-7 | true |
| P10 | 80 in 34 bytes and as a byte array | D80 `fixed_len_byte_array(34)`, DB80; WD-9 | true |
| P11 | refused for display at each but scale 5 | WD-3/6/9, WK-2; DS has no projection assertion | true |
| P12 | filter refused at 39, 57, 76, 80 | WD-4, WD-9, WK-3 | true |
| P13 | Colour by rule refused at 39 | WK-6 | true |
| P14 | publish program refuses it | WK-5 | true |
| P15 | identity or geometry refused naming the declared type | WD-10, WD-13 | true |
| P16 | one app run on a precision-39 `d` | R7, fixture W | true |
| P17 | @ list showed `d` as Decimal256(39, 0) | E-OPEN note | true |
| P18 | Feature tab line "Fields not shown in this view: d." | E-OPEN note | true |
| P19 | Table showed the other columns | `["id","k","zone"]`; the geometry is never a Table column | true |
| P20 | Colour by offered the text column and not `d` | `["","zone"]` | true |
| P21 | filter on `d` refused with its code | E-FILTER | true |
| P22 | filter on another column applied | E-FILTER | true |
| P23 | reopened project's saved `d` filter refused; panel line | E-REOPEN notes | true |
| P24 | no value can be seen, filtered, styled or exported | projection, filter, match and publish refusals | true |
| P25 | "because nothing reads it" | `build_sql` selects the identity, geometry and admitted fields; `covering_statistics` only lists footer statistics, which an operator cannot observe (Amendment 1 item 6) | true |
| P26 | a nested decimal keeps DuckDB's type | top-level only; WD-12 struct `s` | true |
| P27 | the struct is set aside as before | `admit_attribute_type` has no Struct arm | true |
| P28 | p > 255 or scale outside -128 to 127 gives Null, by a unit test and no file | WU-3; `try_from` | true |
| P29 | logical type alone: a unit test and no file | WU-1; WD-8 gap | true |
| P30 | Recover not tried; PLAN node named | declared gap; node `recover-replay-of-a-filter-step-naming-a-wide-decimal-column` on main | true |
| P31 | covering recorded unusable; reason names the first such column and its precision | `judge_covering`, `detail()` | true |
| P32 | by the tests the file opens and an area query is refused with that reason | WD-11 (i), (ii), (iv) | true |
| P33 | a file with no CRS is no longer judged from those columns' values | WD-11 (i), (ii); the arm returns before `covering_statistics` and the sample | true |
| P34 | before the fix, a declared-CRS file opened and the area query found neither of the two | run 3b P0-5 (a), (b): "0 of the 2 ids written (ids 2 and 3)"; "it" read as the area | true |
| P35 | a no-CRS file refused against the default CRS on values read wrong | run 3b addition: `FormatDefaultContradicted`, values scaled by 2^56 | true |
| P36 | the app was not run on such a covering | R7 used W only, which has no covering | true |
| P37 | byte arrays at 39 and 40 read as Float64 before | run 3 ba40; run 3b ba39, ba40 | true |
| P38 | 39 and 40 at scale 5 read as Float64 | run 3b d39s5; run 3 d40s5 | true |
| P39 | 80 in both storages read as Float64 | run 3 FLBA(34); run 3b BYTE_ARRAY | true |
| P40 | item 104's lines give these as not run | item 104: "Other precisions above 38, other widths and a scale other than 0 have not been run." | true |
| P41 | shortest text, the two pairs | N2's output; `displayValue` float64 arm `String(value.number)` at H; my node run printed both pairs | true |
| C1 | the advisor's wording, ruled in ADV-2026-12-19-18 | the ruling's item 2 | true |
| C2 | under ADV-2026-12-18-51 item 6 and §2.7, with Amendments 1 and 2 | item 6 is the KNOWN-LIMITATIONS point; §2.7 cites it | true |
| C3 | the rewriting the comment above speaks of | item 104's comment: "this item is rewritten there when it merges" | true |
| C4 | item 104's four lines stay as they are | numstat 3/0 and the byte check | true |
| C5 | true of release/v0.2 and v0.1.0's engine | item 104's build-reviewer gate, PASS WITH NOTES, 45 of 45 clauses | true |
| C6 | worker report; suites at 1965b2bd | report filed; WU tests exist only from 1965b2bd; "FIXES AFTER R3: none"; code tree unchanged since | true |
| C7 | tester report; wide-decimal.mjs at b8d4db80; steps | report step 10 | true |
| C8 | run 3's two reports at 665a7b5d | both name 665a7b5d | true |
| C9 | N2's script printed both pairs | N2's output block | true |
| C10 | `declared_wide_decimal` | code | true |
| C11 | `record_declared_decimals` placement and effect | code | true |
| C12 | `judge_covering` after the absent check | `.or(wide)` | true |
| C13 | `sanity_check` arm before `covering_statistics` | code | true |
| C14 | "Not covered" list | declared gaps; the `Asserted` early return | true |

Counts: 55 clauses (41 in the paragraph, 14 in the comment). True 55, untrue 0, not settled 0.

## 7. Untrue elsewhere

- **Code comments (engine/src/dataset.rs at H): D1 and D2 below.**
- **The form:** nothing made untrue.
- **The e2e README entry:** its claims match `wide-decimal.mjs`.
  - Its "removes its folders at the end" matches `dropFolders` in `finally`.
  - The tester's file list calls `tmp` "the suite's kept scratch stores", and lib.mjs prints "(kept)" for a folder a suite set. Whether removal succeeded is in the tester's folder, which is off limits to me. No finding.

## 8. Posture

- **(a) docs/09: changes nothing.** One engine-authored statement selects four more columns of the footer's own `parquet_schema`. The one new text parse reads DuckDB's rendering of the logical type, returns None on any mismatch and cannot panic. There is no grant, socket, network, extension, AI-path or telemetry change.
- **(b) ADR-019 and ADR-020: change nothing.** No ticket, origin or session admission is touched. Only which columns a batch may carry changes.
- **(c) What the page may call, its commands and `capabilities/`: changes nothing.** No Tauri command, capability file or payload shape changes. Describe's `arrow_type`, `projectable` and `covering_bbox` values, and the sanity reason, change.
- **(d) List complete.** By the Cargo manifests and a file search:
  - the shell app (frontends/shell/src-tauri, which links the engine and the kernel);
  - `slice-host` (kernel/src/main.rs);
  - `publish-bundle`;
  - kernel/examples time-open.rs and verify-bundle.rs;
  - engine/examples/make-fixture.rs;
  - every cargo integration-test binary of the engine, the kernel and src-tauri.

  No other workspace crate depends on the engine or the kernel, and there are no benches or other bins.

## 9. Verdict: PASS WITH NOTES

**Correctness:** none.

**Evidence (notes, not blocking):**
- WD-11 is one test that stops at its first failing assertion. M11, M13 and M14 are therefore evidenced at test level only.
  - M13's failure can only be at (iii), because (i) and (ii) come first and are unaffected.
  - M14's first panic line is at (i).
  - The (iv) sub-case under M11 or M14 is not separately observed.
  - The form asks for each failure to be recorded by name, which is met.
- R1 and R3's commit is by inference, not stated on the run lines. The WU tests that passed in R1 exist only from 1965b2bd, the report says no fix followed R3, and the code tree is unchanged to H.
- The form's R1 (build) and R3 (engine then kernel) are labelled R1 and R3 differently in the worker report. Both suites ran green.

**Documentation (must-fix before the merge; code comments, not the human's wording; words to the advisor):**
- **D1.** In `sanity_check`, the comment above the `covering_finding` match says (verbatim) "The two reasons below are" the ones recorded before the decision moved. The change adds a third arm, `DeclaredWideDecimal`, which is new, so the sentence is now untrue.
- **D2** (paraphrase). Four doc comments still describe only the old cases; the change adds a third, a leaf the file declares a decimal above precision 38:
  - the `pub` doc of `Dataset::covering` lists the coverings "this engine cannot use" as an unaddressable one or one naming a column the schema does not resolve;
  - the `covering_unusable_reason` field doc gives the same two cases;
  - `no_covering_bbox_detail`'s doc gives the same two cases;
  - `judge_covering`'s doc ends its order at the first absent path.

**Architecture:** none.

**Nit:** the engine test file writes its fixtures into a fixed folder under the OS temp folder, `spatial-engine-wide-decimal`, which concurrent runs of the binary would share. The kernel tests use a per-test folder that is cleared first.

## Commands run (each a script written by a quoted here-document under D:/wt-data/wd-buildgate-1219/, run in the foreground as `timeout 120 <bash|node> <script> 2>&1 | head -c 2000000 > <log>; echo "exit ${PIPESTATUS[0]}" >> <log>`)

- s1.sh: `mkdir -p D:/wt-data/wd-buildgate-1219`, then the fetch, HEAD, branch, origin/main, merge-base, log, three-dot numstat, status and the main checkout's HEAD. Exit 0; fetch rc=0.
- s2.sh: the three-dot diff of engine/src/dataset.rs. Exit 0.
- s3.sh: `sed` of the session_history.rs, publish/mod.rs and predicate.rs ranges. Exit 0.
- s4.sh: the three-dot diff of fixture.rs, manual_walkthrough_fixtures.rs, package.json and the e2e README. Exit 0.
- s5.mjs: the paragraph against the fence, the KNOWN-LIMITATIONS figures, the two texts against the form, and numstat b8d4db809..3166d3ae4. Exit 0.
- s6.sh: KNOWN-LIMITATIONS.md lines 236 to 247 at H, cut at 3000 characters. Exit 0.
- s7.sh: the PLAN node, run 3's commit, N2's head, `git grep` on release/v0.2 (rc=1) and the ruling's file name. Exit 0.
- s8.sh: N2's lines, the PLAN node and run 3b's P0-5 lines. Exit 0.
- s9.sh: N2's output pairs and run 3's type lines. Exit 0.
- s10.sh: added `pub` lines, removed lines, Cargo files, ancestry against release/v0.2, the select, words of performance, shell src files. Exit 0.
- s11.sh: the merge commit's parents and tree, `show --cc`, `merge-tree --write-tree` (rc=0), and the merge's changed files. Exit 0.
- s12.sh: main's drift, the code-tree diff 1965b2bd5..3166d3ae4, and each commit's files. Exit 0.
- s13.sh: docs/09 head, binaries and the crates that link the engine. Exit 0.
- s14.sh: crates that depend on the kernel, and the workspace members. Exit 0.
- s15.mjs: every test name the form names, present at H. Exit 0.
- s16.sh: `git show 3166d3ae4:engine/src/dataset.rs` into dataset-at-H.rs in my folder, then the covering docs. Exit 0.
- s17.sh: the shortest-text pairs by node, `displayValue`, ADV-2026-12-18-51 item 6, `build_sql`, `check_names_align`. Exit 0.

## Files read

- D:/wt/read-main-d432ca8d: the form, whole; ADV-2026-12-19-18, whole; the build worker report, build tester report, first-dispatch-stopped report and main-in worker report, each whole; form-gate-reviewer-3 and form-gate-architect-3, each whole; run 3b's report, lines 60 to 157; run 3 (first start), by search; item 104's reviewer gate, its first line and N2; the PLAN.yaml node; ADV-2026-12-18-51's item 6 line.
- D:/wt/wd-build at H:
  - engine/src/dataset.rs: the diff; `open_inner` (the stretch around `record_declared_decimals`); `sanity_check` to the sample; `CoveringFinding`; `field_path_exists`; `judge_covering`'s doc; `check_names_align`; the `covering`/`no_covering_bbox_detail` docs and the field doc;
  - engine/tests/wide_decimal_set_aside.rs, kernel/tests/wide_decimal_set_aside_skp.rs and frontends/shell/e2e/wide-decimal.mjs, each whole;
  - the fixture.rs, walkthrough, package.json and README diffs;
  - by search or range: attributes.rs `admit_attribute_type`; identity.rs `admit_column_type`; predicate.rs `filterable_column_type`, `namespace_admit`; compiled.rs `admit_match_type`; stream.rs `admit_projection`, `build_sql`; lod.rs `identity_file_index`; skp.rs describe schema; session_history.rs `style_params`/`dependencies_json`; publish/mod.rs preflight; attributes/values.ts `displayValue`; e2e/lib.mjs "kept"; docs/09 head; Cargo manifests.
- Written in my folder only: the scripts, the logs and dataset-at-H.rs. No file of either checkout was changed.

REPORT PATH: state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-build-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-19): the reviewer's hand-back, whole, as it arrived; by the facts script, opus alone, its calls on the main checkout by working folder only. The branch's remote head at filing was 3166d3ae4320e81b090e385df3940bbb69ccc2c0. Both build gates name the same must-fix comments in engine/src/dataset.rs, in words that differ; the words go to the advisor.*
