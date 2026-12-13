# open-path-hive-key-and-footer-column-alignment: lead-data's draft of the full form's Amendment 2

*A draft, not a form, not a ruling and not the human's words. Lead-data's draft under the advisor's rulings ADV-2026-12-03-23 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-23-the-open-path-form-a-fourth-probe-part-first-then-the-amendment-then-both-gates-again.md`), ADV-2026-12-03-24 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-24-a-correction-of-adv-2026-12-03-19-item-5-the-strip-repeats-in-the-baseline-arm-alone-the-op-rows-default-arm-trace.md`) and ADV-2026-12-03-25 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-25-the-first-branch-applies-hive-partitioning-0-the-clause-of-adv-2026-12-03-23-item-3-reworded.md`), read at main b4763aef in the detached read checkout D:/wt/read-1203f. Filed by the custodian from lead-data's hand-back message, below the rule, with the two-space indent the harness adds removed (32838 bytes, sha256 437ce5ce339e48882c151a096d105f5ec6cf42d13ebc8ebc5f74bea863a8186a); lead-data wrote no file and ran nothing. Received before 2026-12-03T19:04:49Z (date -u, the hold note). The path is the one the brief's REPORT PATH line gave. Lead-data could not confirm the read checkout's HEAD; the custodian read it by git as b4763aef6fffa4dfb85e1f8595aa00ff93057348. Before this filing the custodian checked by script that each of the 30 Olds occurs once in the form at b4763aef, that no two overlap, and that the New of each change marked "as given" (16 to 19 in the architect's form gate, 20 to 27 in the reviewer's) occurs there byte for byte. The amendment block is appended to the form (`governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md`) as its Amendment 2, unchanged. The draft names no open point. Both gates read the amended form next (ADV-2026-12-03-23 item 6).*

---

AMENDMENT 2 DRAFT: 30 changes; CHECK A: nothing beyond the two; OPEN POINTS: none

Result: Amendment 2 is drafted as 30 changes, with no blocking question. The sha256 is not given because I wrote no file and have no hashing tool. The custodian hashes the report at filing.

I read only the detached checkout D:/wt/read-1203f. I could not confirm its HEAD myself: its `.git` file points to a gitdir under C:/dev/spatial-ide, which I may not open. Its contents match b4763aef: ADV-2026-12-03-23, -24 and -25 and probe part 4's report are present.

## Check A (the whole-statement walk with the FROM `read_parquet(?, hive_partitioning = 0)`)
Read in engine/tests/admission_property_campaign.rs: `check_composed`, from its FROM rule to its walk of the whole statement, plus `forbidden_in` and `ADMITTED_OPERATOR_FUNCTIONS`. Part 4's printed tree comes from its report, item 1.
- **The two set-aside entries.** `forbidden_in(node, …)` walks every object, `from_table` included. Two nodes in the new FROM are reported, and they are the same two as today:
  - the `TABLE_FUNCTION` ref gives "table ref TABLE_FUNCTION";
  - the `FUNCTION` `read_parquet` (is_operator false) gives "function `read_parquet` (is_operator=false)".
  - The `retain` call drops both.
- **The COMPARISON** (type COMPARE_EQUAL): its class falls to the `_ => {}` arm, and COMPARE_EQUAL is not in the table-ref list. Nothing is pushed.
- **The COLUMN_REF `hive_partitioning`**: same. Class COLUMN_REF hits `_ => {}`, type COLUMN_REF is not in the list, and `column_names` is an array of strings. Nothing is pushed.
- **The INTEGER CONSTANT 0**: class CONSTANT hits `_ => {}`, and type VALUE_CONSTANT is not in the list. Its `value` object has no `class`, and its `type` is an object, not a string, so both read as "". The inner `{"id":"INTEGER",…}` has neither key, and 0 is a number. Nothing is pushed.
  - The LIMIT constant already has this same shape today.
- **No CAST** is in the `0` tree, so "node class CAST" is not reported.
- **Counts the oracle keeps.** None moves:
  - `total_params` stays 5: the FROM's one PARAMETER plus the four bbox parameters; the constant 0 is not a PARAMETER.
  - The predicate-operand `params` count walks only the WHERE operands.
  - The select-list length, the WHERE child count `n` with its four bbox comparisons, and the LIMIT modifier check do not read the FROM.
  - No count of columns, comparisons or constants is kept over the FROM.
- **The change stays inside ADV-25's places:** `composed_sql`'s FROM, the FROM rule and the comment above it ("// FROM: exactly the engine's own `read_parquet(?)`."), the refusal text and the module doc.
- **Outside the oracle, unchanged.** Three other `read_parquet(?)` uses in the same file are ruled unchanged (ADV-2026-12-03-18 item 9) and are not touched:
  - the covering oracle in `fixture()`;
  - the count oracle;
  - the `!text.contains("read_parquet(")` assertion in `an_admitted_integer_overflow_ends_the_stream_with_the_fixed_detail`.

## Check B (every place in the form at b4763aef that spells the option or describes its tree)
Byte copies, by section:
- **§0 D3**: "  - with `hive_partitioning = false` on a bare connection and the path written into the statement, T1 to T5 and CC-6's fixture each bind only the file's own columns, and the count equals the footer's;"
  - **Kept, not changed:** it records what part 2 ran. D16, added by change 1, records part 4's facts for `0`.
- **§0 D13**: "`SELECT * FROM read_parquet(?, hive_partitioning = false)`, with the path bound through `query_arrow`, prepared on a connection configured with `CONFIGURE_SQL`."
  - **Kept** as part 3's record, and D14 with it.
  - **For the gates:** I read "every place that spells the option follows" (ADV-23 item 3) as the form's own spelling, not the probe records. Changing D3 or D13 would make them false.
- **§0 H3**: "D14 is the run over the named fixtures". It does not spell the option but grounds it. Change 2.
- **§2.1, the proposed doc comment**: "(`hive_partitioning = false`). `arg` is". Change 3.
- **§2.1, the proposed body**: `format!("read_parquet({arg}, hive_partitioning = false)")`. Change 4.
- **§2.2**: "no known open reaches the `m > n` arm (D14, H3)." Grounding. Change 5.
- **§3**: the Part 3 row. Part 4 is not listed. Change 6.
- **§4, T-SCAN row**: "and it holds `hive_partitioning = false` |". Change 7.
- **§4, SQL-TEXT row**: "prefixes read `FROM read_parquet(?, hive_partitioning = false)` |". Change 8.
- **§4, the oracle**: "- `composed_sql` restates the FROM as `read_parquet(?, hive_partitioning = false)`." Change 9.
- **§4, the oracle**: "whose left side is a column reference named `hive_partitioning` and whose right side is a `CONSTANT` false." This is E-2's first Old. Change 10.
- **§4, the oracle**: ("FROM is not exactly read_parquet(?, hive_partitioning = false)"). Change 11.
- **§4, the oracle**: "- Its parameter count stays five, and its P3 walk and forbidden list are unchanged."
  - **Kept:** under the first branch it holds as written (ADV-25 item 3).
  - E-2's second New is not taken (ADV-23 item 3).
- **§4, the oracle**: "- The tree shape is my reading of DuckDB's named table-function argument. The gate observes it when the campaign runs green." This is E-2's third Old. Change 12.
- **§9 (a), The FROM**: "to `read_parquet(?, hive_partitioning = false)` (`Dataset::build_sql`)". Change 13.
- **§9 (a), The admission parser**: "autoload and autoinstall off (D13)." Grounding. Change 14.
- **§9 (a), The oracle's FROM rule**: "and the one constant `hive_partitioning = false`, and refuses every other FROM, the old form included. Its P3 walk and forbidden list are unchanged." This is E-2's fifth Old, and holds the form's second "P3 walk". Change 15.

Places that say "the option" without spelling it or its tree stay unchanged: D4, D15, H3's first line, §2.1's Unchanged list, §2.5, §3's Part 2 row, §4's mutation lead-in, M6, M8, §5's invalidator and §10.

## Check C (counts and tests)
- **§7.** My changes move no count.
  - Doc-9 (ruled, change 25 and change 26) moves engine/src/lod.rs to 14/20 and the total estimate to ≈658. The ceiling stays 800.
  - engine/tests/admission_property_campaign.rs stays at 20/30. Under the first branch the oracle's edits are those ADV-25 item 3 names, with no walk edit.
- **§4.** No test name changes and no mutation changes.
  - Only the spelling in the expected text changes: T-SCAN's (change 7) and SQL-TEXT's (change 8).
  - The ORACLE row is unchanged.
- **Group 8:** none.

## The amendment

````markdown
## Amendment 2 — 2026-12-03 — the amendment ADV-2026-12-03-23, -24 and -25 order (drafted by lead-data)

*Each change gives the section, the Old as it stands in the form above, and the New. Where an Old and a New are given, the New is read in place of the Old; nothing above is edited.*

*Each Old and New below is the exact text inside its fence. Each Old occurs once in the form above. Where a New is a gate's "as given", it is the text inside that gate's code-span delimiters, byte for byte; where a fence's text begins with a space, so does the place it is read into.*

### (1) The spelling `hive_partitioning = 0`, and E-2 reworded to probe part 4's tree

*Ruling: ADV-2026-12-03-25 items 1 to 4; ADV-2026-12-03-23 item 3, first branch, and item 7. Probe part 4: state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md. D3, D13 and D14 stay as they are: they record what parts 2 and 3 ran with `false`.*

**1. §0, a new D-fact after D15.** Finding: part 4 is the run for the spelling the form now takes. Worded by lead-data from part 4's report, items 1 to 3.

Old (once):
```text
- **D15 (the same report, part (e)).** A file whose own name is `zone=folder.parquet`, in a folder with no `=`, reads its own `zone` values with the default read and with the option.
```
New:
```text
- **D15 (the same report, part (e)).** A file whose own name is `zone=folder.parquet`, in a folder with no `=`, reads its own `zone` values with the default read and with the option.
- **D16 (probe part 4, state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md).** On DuckDB v1.5.5, on a connection configured with a copy of `CONFIGURE_SQL`'s statement (disclosed departure: `configure_connection` is `pub(crate)`):
  - `json_serialize_sql` over `SELECT * FROM read_parquet(?, hive_partitioning = 0)` gives a FROM of type `TABLE_FUNCTION` whose `FUNCTION` `read_parquet` (is_operator false) has two children: a `PARAMETER`, and a `COMPARISON` of type `COMPARE_EQUAL` whose left side is a `COLUMN_REF` with `column_names` [`hive_partitioning`] and whose right side is a `CONSTANT` of type `INTEGER`, value 0. It holds no `CAST`;
  - over `SELECT * FROM read_parquet(?, hive_partitioning = false)` the right side is instead a `CAST` (not a try-cast) to `BOOLEAN` of the `VARCHAR` `CONSTANT` `f`;
  - by the tester's application of `forbidden_in`'s logic to the FROM node alone, the `0` spelling's FROM holds two nodes that walk reports, the `TABLE_FUNCTION` ref and the `FUNCTION` `read_parquet`; the `false` spelling's holds a third, the `CAST`;
  - `SELECT * FROM read_parquet(?, hive_partitioning = 0)`, with the path bound through `query_arrow`, prepared. Over T1 to T5, CC-6's fixture and the deep fixture, the bound count equals the footer's, the first five values of the key's column equal the file's own wherever the file holds that column, and no key column or folder value shows (CC-6's bound result has no `year`).
```

**2. §0 H3.** Finding: H3's run is now D16 for the product's spelling. Worded by lead-data.

Old (once):
```text
D14 is the run over the named fixtures
```
New:
```text
D14 (with `false`) and D16 (with `0`, the spelling §2.1 takes) are the runs over the named fixtures
```

**3. §2.1, the proposed doc comment.** Finding: the spelling (ADV-2026-12-03-25 item 1). Worded by lead-data.

Old (once):
```text
(`hive_partitioning = false`). `arg` is
```
New:
```text
(`hive_partitioning = 0`). `arg` is
```

**4. §2.1, the proposed body.** Finding: the spelling. Worded by lead-data.

Old (once):
```text
format!("read_parquet({arg}, hive_partitioning = false)")
```
New:
```text
format!("read_parquet({arg}, hive_partitioning = 0)")
```

**5. §2.2.** Finding: the claim now rests on D16 as well. Worded by lead-data.

Old (once):
```text
no known open reaches the `m > n` arm (D14, H3).
```
New:
```text
no known open reaches the `m > n` arm (D14, D16, H3).
```

**6. §3, the P0 table.** Finding: part 4 is not listed (ADV-2026-12-03-23 item 7). Worded by lead-data.

Old (once):
```text
| Part 3 | The bound statement with the option on a configured connection; the seven fixtures; a file's own name `zone=folder.parquet` | state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md (D13 to D15) |
```
New:
```text
| Part 3 | The bound statement with the option on a configured connection; the seven fixtures; a file's own name `zone=folder.parquet` | state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md (D13 to D15) |
| Part 4 | The parse of `hive_partitioning = false` and of `hive_partitioning = 0` by `json_serialize_sql`; the bound statement with `hive_partitioning = 0` on a configured connection; the seven fixtures | state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md (D16) |
```

**7. §4, T-SCAN's row.** Finding: the spelling (ADV-2026-12-03-23 item 3 names T-SCAN). Worded by lead-data.

Old (once):
```text
and it holds `hive_partitioning = false` |
```
New:
```text
and it holds `hive_partitioning = 0` |
```

**8. §4, SQL-TEXT's row.** Finding: the spelling (ADV-2026-12-03-23 item 3 names SQL-TEXT). Worded by lead-data.

Old (once):
```text
prefixes read `FROM read_parquet(?, hive_partitioning = false)` |
```
New:
```text
prefixes read `FROM read_parquet(?, hive_partitioning = 0)` |
```

**9. §4, the oracle: `composed_sql`.** Finding: the spelling. Worded by lead-data.

Old (once):
```text
restates the FROM as `read_parquet(?, hive_partitioning = false)`.
```
New:
```text
restates the FROM as `read_parquet(?, hive_partitioning = 0)`.
```

**10. §4, the oracle: the FROM's second child.** Finding: the reviewer's E-2, first New, reworded to part 4's printed tree (ADV-2026-12-03-23 item 3; ADV-2026-12-03-25 item 4). Worded by lead-data from part 4's report, item 1.

Old (once):
```text
whose left side is a column reference named `hive_partitioning` and whose right side is a `CONSTANT` false.
```
New:
```text
whose left side is a column reference (`COLUMN_REF`) whose `column_names` are exactly [`hive_partitioning`] and whose right side is a `CONSTANT` of type `INTEGER` whose value is 0, with no `CAST` (D16).
```

**11. §4, the oracle: the refusal text.** Finding: the spelling. Worded by lead-data.

Old (once):
```text
("FROM is not exactly read_parquet(?, hive_partitioning = false)")
```
New:
```text
("FROM is not exactly read_parquet(?, hive_partitioning = 0)")
```

**12. §4, the oracle: where the tree shape comes from.** Finding: the reviewer's E-2, third New, reworded to say part 4 printed the tree (ADV-2026-12-03-23 item 3). Worded by lead-data from part 4's report, items 1 and 2.

Old (once):
```text
The tree shape is my reading of DuckDB's named table-function argument. The gate observes it when the campaign runs green.
```
New:
```text
The tree shape is the one probe part 4 printed for `hive_partitioning = 0` on DuckDB v1.5.5 (D16): the `FUNCTION` `read_parquet` has the two children above and no third, and the equality holds no `CAST`. For `hive_partitioning = false` part 4 printed a right side that is a `CAST` to `BOOLEAN` of the `VARCHAR` `CONSTANT` `f`, which the walk of the whole statement would report as `node class CAST` for every admitted predicate (the reviewer's form gate, E-2); so §2.1 spells the option `0` (ADV-2026-12-03-25 item 1). The gate observes the tree again when the campaign runs green.
```

**13. §9, the drafter's reading (a): The FROM.** Finding: the spelling. Worded by lead-data.

Old (once):
```text
to `read_parquet(?, hive_partitioning = false)` (`Dataset::build_sql`)
```
New:
```text
to `read_parquet(?, hive_partitioning = 0)` (`Dataset::build_sql`)
```

**14. §9, the drafter's reading (a): The admission parser.** Finding: the fact for the product's spelling is D16. Worded by lead-data.

Old (once):
```text
autoload and autoinstall off (D13).
```
New:
```text
autoload and autoinstall off (D13 for `false`; D16 for `0`, the spelling §2.1 takes).
```

**15. §9, the drafter's reading (a): The oracle's FROM rule.** Finding: the reviewer's E-2, fifth New, reworded to part 4's tree, with ADV-2026-12-03-25's clause (items 2 and 3). Worded by lead-data.

Old (once):
```text
and the one constant `hive_partitioning = false`, and refuses every other FROM, the old form included. Its P3 walk and forbidden list are unchanged.
```
New:
```text
and the option `hive_partitioning = 0` (an equality whose left side is the column reference `hive_partitioning` and whose right side is the integer constant 0, as probe part 4 printed it, D16), and refuses every other FROM, the old form included. Its forbidden list, its walk of the predicate's operands, its count of five parameters, and its walk of the whole statement with the two entries that walk sets aside today (the table function, as `table ref TABLE_FUNCTION` and as the function `read_parquet`) are unchanged, byte for byte: by part 4, the new FROM holds no node that walk would report beyond those two.
```

### (2) §8 item 9

**16. §8 item 9.** Finding: the architect's D-3. Ruling: ADV-2026-12-03-25 item 3; ADV-2026-12-03-23 item 3. As given: the architect's form gate, D-3, New, verbatim.

Old (once):
```text
9. A change to the oracle beyond `composed_sql`'s FROM, the FROM-children rule, its refusal text and the module doc's statement of the rule.
```
New:
```text
9. A change to the oracle beyond `composed_sql`'s FROM, the FROM-children rule and the comment above it, its refusal text and the module doc's statement of the rule.
```

### (3) E1, D-2, D-4

**17. §4, the O2 tripwire.** Finding: the architect's E1. Ruling: ADV-2026-12-03-23 item 4. As given: the architect's form gate, E1, New, verbatim.

Old (once):
```text
- the key-named column's Arrow type equals the footer's.
```
New:
```text
- the key-named column's Arrow type equals the footer's, compared without nullability: for a Struct, the child names and child types position by position; for any other type, DataType equality.
```

**18. §2.4, T-D.** Finding: the architect's D-2. Ruling: ADV-2026-12-03-23 item 4. As given: the architect's form gate, D-2, New, verbatim. The text begins with one space, as the Old does.

Old (once):
```text
 is refused at open with `IdentityUnusable`, and the detail says the file has no such column.
```
New:
```text
 is refused at open with `IdentityUnusable`, and the detail says the file has no such column. This is another property than the one PR 377 pinned: T-D pins the open's refusal of a declared identity named after a folder's key; PR 377 pinned the tier builder's refusal of an identity past the file's own columns, which T-REWRITE now carries.
```

**19. §2.1, Unchanged.** Finding: the architect's D-4. Ruling: ADV-2026-12-03-23 item 4. As given: the architect's form gate, D-4, New, verbatim.

Old (once):
```text
and engine/src/rowgroup.rs's metadata read;
```
New:
```text
engine/src/rowgroup.rs's metadata read, and engine/src/layout.rs's `row_group_row_counts` (`parquet_metadata`) and `read_kv_metadata` (`parquet_kv_metadata`);
```

### (4) D-1

**20. §4, the sentence under the test table.** Finding: D-1. Ruling: ADV-2026-12-03-23 item 4. As given: the reviewer's form gate, Check 7, D-1, New, verbatim. The text begins with one space, as the Old does. Its clause check, verbatim from that gate: "Clause check against dataset.rs `sanity_check`: `rule` is `format_rule_reference` unless the CRS is Asserted; then `geo.bbox`; then `geo.covering`; then `covering_finding`; then `covering_statistics`."

Old (once):
```text
 `sanity_check` returns before it unless no CRS rule applied, the covering is addressable and statistics are absent.
```
New:
```text
 `sanity_check` returns before it unless a format rule was applied (the absent-key default, or the axis-order rule over a CRS the file declares; a caller's assertion is neither), the `geo` metadata carries no `bbox` member, a covering is declared and judged usable, and its columns' statistics give no bbox.
```

### (5) Doc-5 to Doc-10

*Ruling for each: ADV-2026-12-03-23 item 4. As given: the reviewer's form gate, Check 8, each New verbatim.*

**21. §2.1, the proposed doc comment (Doc-5).**

Old (once):
```text
or a quoted literal from `duckdb_literal_path`.
```
New:
```text
or a quoted literal (from `duckdb_literal_path` in dataset.rs and index.rs; from layout.rs's own `sql_string` in layout.rs).
```

**22. §2.3, the proposed doc comment (Doc-6).**

Old (once):
```text
The footer is read again here, not at the open,
```
New:
```text
The footer it is given is read again by `write_tier`, not taken from the open,
```

**23. §2.2, the proposed doc comment (Doc-7).**

Old (once):
```text
the open is refused rather than show a column the file does not hold.
```
New:
```text
the open is refused: more resident fields would show a column the file does not hold, and fewer would leave undecided which column each name reads.
```

**24. §6, R4 (Doc-8).**

Old (once):
```text
| R4 | Each of M1 to M8, M10 and M11: one test file per mutation, with the incremental build | 15 min each |
```
New:
```text
| R4 | Each of M1 to M8, M10 and M11: the test files that hold its named tests (two for M5, five for M6, one for each other), with the incremental build | 15 min each |
```

**25. §7, lod.rs (Doc-9, first pair).** These are pre-code estimates, as the gate says.

Old (once):
```text
| engine/src/lod.rs | 8 | 12 |
```
New:
```text
| engine/src/lod.rs | 14 | 20 |
```

**26. §7, the total (Doc-9, second pair).**

Old (once):
```text
| **Total** | **≈652** | **800** |
```
New:
```text
| **Total** | **≈658** | **800** |
```

**27. §2.1 (Doc-10).**

Old (once):
```text
The function's text is the only new string, and it reaches no operator.
```
New:
```text
The function's text is the only new string, and it is no operator-facing string (§8 item 7).
```

### (6) C-1

**28. §5, the saved-projects table, the declared-identity row.** Finding: the reviewer's C-1. Ruling: ADV-2026-12-03-23 item 5. Worded by lead-data. Ground: `admit_identity` (engine/src/dataset.rs) refuses when `count(DISTINCT …)` differs from `count(*)`, and over a file with no row both are 0 and `min` is none. The rest of an open of a file with no row was read by the reviewer and not run.

Old (once):
```text
On main, such a save was possible only for a one-row file, since the uniqueness check needs as many distinct values as rows.
```
New:
```text
On main, such a save was possible only for a file of one row or of no row, since the uniqueness check needs as many distinct values as rows, and a file with no row has 0 of each. The open of a file with no row was read and not run (the reviewer's form gate, C-1).
```

### (7) §5's saved-filter row, traced again on the default arm

*Ruling: ADV-2026-12-03-24 items 2 and 3. Worded by lead-data. It was traced by reading at b4763aef and not run. Sources:*
- *frontends/shell/src/residency/residencyArm.ts: `DEFAULT_RESIDENCY_ARM` is `"candidate"`, and `shouldConstructCandidateSession`.*
- *frontends/shell/src/App.tsx: the `[admitted]` effect's two branches; `reportViewportOutcome`; `makeCandidateViewportDispatcher`; `applyFilter` and `applyFilterWith`; `handleReopened`; the Colour-by effect; and the `attention.viewportRefusal` slot.*
- *frontends/shell/src/residency/candidateArmSession.ts: `reissueUnrestricted`, `issueUntiledQuery`, `handleViewportChange` and `establishFrameFromExtent`.*
- *frontends/shell/src/streaming/tileViewportStreamManager.ts: `onCameraChange`, whose `no-frame` arm is taken while no frame is set.*
- *The worker's read: state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md.*

**29. §5, the saved-filter row: what the app shows.**

Old (once):
```text
**The reopen opens, with no notice for the dataset or the column:** `DatasetRef::check` compares only the file's observation and the admission claims, and both are unchanged.<br>**The filter panel shows "Applied: <the saved predicate>":** the filter or clauses are written as the view's filter in the admission's turn.<br>**The first look is refused before any ticket:** `skp.filter_unknown_column`, with the column.<br>**Where it shows:** the canvas's refusal strip, with the code, the message "refused: `<column>` is not a column this dataset carries" and a Dismiss button. The canvas draws nothing, and a saved view that applies still places the camera. The filter panel's own refusal block stays empty. The table tab in its filtered scope shows the same refusal in its own block.<br>**Dismiss hides the strip only:** each settled pan or zoom issues under the same filter, is refused again, and shows the strip again.<br>**The way out:** Clear or Apply in the filter panel, or a clause-card change that leaves no enabled clause naming the column. Each commits only a filter that was issued, and the canvas fills. The strip then clears on Dismiss or at the next pan or zoom whose query is issued.<br>**A disabled saved clause:** one naming the column is refused at its card when it is enabled.
```
New:
```text
**Traced by reading, not run, in both arms** (ADV-2026-12-03-24 item 2): the default arm, `"candidate"` (`DEFAULT_RESIDENCY_ARM`, what a plain build ships), and the baseline arm (reached only by the dev-gated `setResidencyArm`). Each sentence names its arm.<br>**Both arms. The reopen opens, with no notice for the dataset or the column:** `DatasetRef::check` compares only the file's observation and the admission claims, and both are unchanged.<br>**Both arms. The filter panel shows "Applied: <the saved predicate>":** the filter or clauses are written as the view's filter in the admission's turn.<br>**Both arms. The first look is refused before any ticket:** `skp.filter_unknown_column`, with the column.<br>**Both arms. Where it shows:** the canvas's refusal strip, with the code, the message "refused: `<column>` is not a column this dataset carries" and a Dismiss button. The canvas draws nothing, and a saved view that applies still places the camera. The filter panel's own refusal block stays empty. The table tab in its filtered scope shows the same refusal in its own block.<br>**Default arm. The strip shows once:** the refused first look delivered no batch, so the tile grid has no frame; each pan or zoom goes to the tile planner, which plans nothing without a frame, so it issues no query and the strip does not come back. Dismiss hides the strip, and the map then stays empty while the panel says "Applied: <the saved predicate>".<br>**Baseline arm. Dismiss hides the strip only:** each settled pan or zoom issues under the same filter, is refused again, and shows the strip again.<br>**Both arms. The way out:** Clear or Apply in the filter panel, or a clause-card change that leaves no enabled clause naming the column. Each commits only a filter that was issued, and the canvas fills; in the default arm it fills from a new unrestricted first look, whose batches set the frame.<br>**The strip after the way out.** In neither arm does Apply, Clear or a card change clear it. Baseline arm: it clears on Dismiss or at the next pan or zoom whose query is issued. Default arm: a pan or zoom reports nothing to the strip, so it clears on Dismiss, or at a Colour-by re-issue of the first look (which runs only while the status bar says attributes were not held), whose outcome is reported as the first look's is.<br>**Both arms. A disabled saved clause:** one naming the column is refused at its card when it is enabled.<br>**Outside this piece:** the same state reached through a saved filter naming a column that the file lost or renamed since the save (ADV-2026-12-03-24 item 3).
```

**30. §5, the saved-filter row: the code path.** Finding: the row named only the baseline arm's request path. Worded by lead-data.

Old (once):
```text
frontends/shell/src/streaming/viewportStreamManager.ts `requestViewport`;
```
New:
```text
frontends/shell/src/streaming/viewportStreamManager.ts `requestViewport` (baseline arm); frontends/shell/src/residency/residencyArm.ts `DEFAULT_RESIDENCY_ARM`; frontends/shell/src/App.tsx `makeCandidateViewportDispatcher`, the Colour-by effect; frontends/shell/src/residency/candidateArmSession.ts `reissueUnrestricted`, `handleViewportChange`, `establishFrameFromExtent` (default arm); frontends/shell/src/streaming/tileViewportStreamManager.ts `onCameraChange` (default arm);
```

### (8) Counts

No change. No count in §7 moves beyond Doc-9 (changes 25 and 26), and no test's name or claim in §4 changes beyond the spelling in changes 7 and 8.
````

## Table

| # | Finding | Ruling and item | Words |
|---|---|---|---|
| 1 | D16: part 4's facts | ADV-23 items 3 and 7; ADV-25 items 1 and 4 | worded by lead-data |
| 2 | H3's run is D14 and D16 | ADV-23 item 3 (each place follows) | worded by lead-data |
| 3 | §2.1 doc comment spelling | ADV-25 item 1; ADV-23 item 3 | worded by lead-data |
| 4 | §2.1 body spelling | ADV-25 item 1; ADV-23 item 3 | worded by lead-data |
| 5 | §2.2 cites D16 | ADV-23 item 3 | worded by lead-data |
| 6 | §3 gains Part 4 | ADV-23 item 7 | worded by lead-data |
| 7 | T-SCAN spelling | ADV-23 item 3 | worded by lead-data |
| 8 | SQL-TEXT spelling | ADV-23 item 3 | worded by lead-data |
| 9 | `composed_sql` spelling | ADV-25 item 3 | worded by lead-data |
| 10 | E-2 first New, to the printed tree | ADV-23 item 3; ADV-25 item 4 | worded by lead-data |
| 11 | refusal text spelling | ADV-25 item 3 | worded by lead-data |
| 12 | E-2 third New, part 4 printed the tree | ADV-23 item 3 | worded by lead-data |
| 13 | §9 (a) FROM spelling | ADV-23 item 3 | worded by lead-data |
| 14 | §9 (a) parser cites D16 | ADV-23 item 3 | worded by lead-data |
| 15 | E-2 fifth New, printed tree and clause | ADV-23 item 3; ADV-25 items 2 and 3 | worded by lead-data |
| 16 | D-3, §8 item 9 | ADV-25 item 3; ADV-23 item 3 | as given (architect) |
| 17 | E1, tripwire type | ADV-23 item 4 | as given (architect) |
| 18 | D-2, T-D another property | ADV-23 item 4 | as given (architect) |
| 19 | D-4, layout.rs metadata reads | ADV-23 item 4 | as given (architect) |
| 20 | D-1, `sanity_check` sentence | ADV-23 item 4 | as given (reviewer) |
| 21 | Doc-5 | ADV-23 item 4 | as given (reviewer) |
| 22 | Doc-6 | ADV-23 item 4 | as given (reviewer) |
| 23 | Doc-7 | ADV-23 item 4 | as given (reviewer) |
| 24 | Doc-8 | ADV-23 item 4 | as given (reviewer) |
| 25 | Doc-9, lod.rs | ADV-23 item 4 | as given (reviewer) |
| 26 | Doc-9, total | ADV-23 item 4 | as given (reviewer) |
| 27 | Doc-10 | ADV-23 item 4 | as given (reviewer) |
| 28 | C-1, one row or no row | ADV-23 item 5 | worded by lead-data |
| 29 | §5 filter row on the default arm | ADV-24 items 2 and 3; ADV-25 item 5 | worded by lead-data |
| 30 | §5 filter row's code path | ADV-24 item 2 | worded by lead-data |

## Notes for the gates (not blocking)
- **D3, D13 and D14 are kept** as records of what parts 2 and 3 ran with `false` (check B).
- **§4's "its P3 walk and forbidden list are unchanged" is kept as written.** It holds under the first branch, and E-2's second New is not taken.
- **Each Old was counted once** by a fixed-text Grep over the form. The Old of change 29 was matched whole, anchored between its row's delimiters.
- **What the reviewer's attempt 2 should check:**
  - change 29's default-arm sentences, against the code named above;
  - changes 10, 12 and 15, against part 4's report.

## Files read (all in D:/wt/read-1203f)
- **The owner's indexes:** engine/README.md and kernel/README.md, their "Owner's index" sections whole. I did not read .claude/agents/architect.md: the brief's read list does not name it.
- **The form:** governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md, whole, Amendment 1 included.
- **The two form gates, whole:**
  - state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-architect.md;
  - state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-reviewer.md.
- **The rulings under state/directives/:** ADV-2026-12-03-23, -24, -25, -19 and -18, each whole.
- **The probe:** state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md, whole. I did not open parts 1 to 3; the form's D-facts and the gates cite them, and nothing I changed rewords them.
- **The panel read:** state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md, whole.
- **engine/tests/admission_property_campaign.rs:**
  - the module doc's P1 to P3 text;
  - the `fixture()` covering oracle;
  - `q`, `composed_sql`, `ADMITTED_OPERATOR_FUNCTIONS`, `forbidden_in`, `is_bbox_cmp`, and `check_composed` whole;
  - the count oracle;
  - the integer-overflow test's assertion.
- **engine/src:**
  - Grep for `read_parquet(` (the eight statements, and the lines outside the count);
  - dataset.rs `admit_identity`, from the skip arm to the distinct check.
  - §2.1's function does not exist on main.
- **frontends/shell/src:**
  - residency/residencyArm.ts: its first 100 lines;
  - App.tsx: `makeCandidateViewportDispatcher`, `admitAndResetStaleUiState`, `applyFilter`, `applyFilterWith`, `handleApplyFilter`, `handleAdmitted`, `handleReopened`, `reportViewportOutcome`, both branches of the `[admitted]` effect, the Colour-by effect, and the `attention.viewportRefusal` slot;
  - residency/candidateArmSession.ts: `ingestAndMaybeEstablishFrame`, `establishFrameFromExtent`, `issueUntiledQuery`, `handleViewportChange`, and the returned `onViewportChanged` and `reissueUnrestricted`;
  - streaming/tileViewportStreamManager.ts: Grep for `no-frame` (`onCameraChange`);
  - table/TableTab.tsx: Grep only;
  - Grep for `establishGridFrame` and `DEFAULT_RESIDENCY_ARM`.
- **Not opened:** nothing in or under C:/dev/spatial-ide or any other D:/wt folder (the `.git` pointer file in the read checkout names that gitdir; I did not follow it). Nothing was written or run.

REPORT PATH: state/drafts/2026-12-03-open-path-hive-key-and-footer-column-alignment-full-form-amendment-2-lead-data-draft.md
