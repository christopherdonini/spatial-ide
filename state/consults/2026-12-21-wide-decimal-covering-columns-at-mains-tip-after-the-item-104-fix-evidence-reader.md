1. Status: complete. I read by eye only and ran nothing. Some line numbers for dataset.rs at M were not read directly, because they come from the fix diff's hunk headers. I name those below.

2. The answer
Case (a), struct children: no longer. The test that shows it is engine/tests/wide_decimal_set_aside.rs:409, a_covering_naming_a_decimal_above_precision_38_is_recorded_unusable (WD-11). Its DC-N and DC-L cases build a struct `bbox` of Decimal256(39,0) children, at lines 430-450 and 468-485. It rests on these lines:
- dataset.rs:1738-1745 and 1781 (judge_covering)
- dataset.rs:1352-1357 (sanity_check)
- stream.rs:1538-1541 (build_sql)
- wide_decimal_set_aside.rs:433-446 and 471-485

Case (b), top-level columns: no longer. The same test shows it, in its DC-T case (line 430, path `xmin`, lines 433-449). It rests on the same dataset.rs and stream.rs lines as (a).

The three parts agree in both cases. The caveat is that I did not run the tests. Their fixtures are written by ArrowWriter in fixture.rs:2215+, not by the run's writer. The report names no writer for the run's files. p05a/p05b are described only as decimal(39), so I did not check the footers match.

3. Findings by part (the reading is mine)
Open
- dataset.rs:1738-1745 (verbatim): `PathWalk::Resolves { declared_decimal } => { if let (None, Some((precision, _))) = (&wide, declared_decimal) { wide = Some(CoveringFinding::DeclaredWideDecimal {` ... Reading: judge_covering notes the first of xmin, ymin, xmax, ymax whose leaf the footer declares as a decimal above 38.
- dataset.rs:1781 (verbatim): `Ok(absent.map(|path| CoveringFinding::Absent { path }).or(wide))`. Reading: an absent path wins; otherwise the wide-decimal finding is returned.
- The leaf's declaration comes from the footer rows read by read_file_names, which now reads converted_type, precision, scale and logical_type from parquet_schema (diff lines 181-231). Every node carries it, children included. field_path_exists sets `leaf = node.declared_decimal` at the last segment (diff 341-357).
- This is why (a) is judged although the fix records only top-level fields (record_declared_decimals, diff 156-178, "no nested field is touched"). The struct children are judged by their footer nodes, not by DuckDB's resident types.
- The fix's comment at the call site: the covering is "recorded but never handed out by [`Self::covering`]" (diff 38-45, dataset.rs ~642). I did not read that code at M directly.
- At R, covering() was Some with paths bbox.xmin etc. (input 1, lines 124 and 127). At M, ds.covering() is None, asserted at wide_decimal_set_aside.rs:433-436 and 471-474. The open still succeeds. Test lines 447-448 read `k` and get 5 rows.

Area comparisons
- stream.rs:1538-1541 (verbatim): `if let Some(view) = q.bbox.as_ref() { let c = self.covering().ok_or_else(|| EngineError::NoCoveringBbox { detail: self.no_covering_bbox_detail(""), })?;`. Reading: with no usable covering, an area query is refused before any statement is built, so no covering column is compared. The refusal text is the wide-decimal reason (tests 437-440 and 475-478).
- I did not read the area branch of build_sql past line 1546. Nothing reaches it from the open for these files, because covering() is None.
- No hunk of input 5 touches stream.rs's build_sql or stream_with_cancel (see 4).

No CRS
- dataset.rs:1352-1357 (verbatim, line 1355): `format!("the covering names `{path}`, which the file declares as a decimal of precision {p}, and the engine reads no decimal above precision 38, so no level could be decided from it. Not checked")`. It sits in `Some(CoveringFinding::DeclaredWideDecimal { path, precision: p }) => { return Ok((SanityLevel::NotChecked, ...` Reading: sanity_check returns NotChecked before covering_statistics or covering_sample are reached. The diff says "returned before the statistics are read" (diff 93).
- At R the check read those columns' statistics and refused with FormatDefaultContradicted (input 1, lines 130-131). At M the DC-N and DC-T tests (no crs key, integer degrees) assert sanity equal to (NotChecked, the reason above), at test lines 442-446.
- I did not read convict_or_record at M (dataset.rs:1422). Its caller returns earlier per the diff.
- The case "crs asserted by the caller" is outside the fix. KNOWN-LIMITATIONS.md:250 says "a file opened under a CRS the caller asserts, whose sanity reason is unchanged".

4. The fix (input 4: fix-pr457-engine-src.diff)
Touches, by diff line:
- sanity_check, new arm (118-143).
- The CoveringFinding enum and detail (157-170).
- The NameNode field declared_decimal (181), plus new declared_wide_decimal and record_declared_decimals (182-229).
- read_file_names (232-278).
- The PathWalk::Resolves payload (285-295).
- judge_covering (308-340).
- field_path_exists (341-368).
- A call to record_declared_decimals in open_inner before check_geometry_column (diff 21-24).
- covering() and no_covering_bbox_detail doc comments.
- fixture.rs adds the fixtures (diff 434-675).
Does not touch: probe_schema, covering_statistics, covering_sample, convict_or_record, parse_covering (geoparquet.rs), stream.rs, pool.rs, attributes.rs and error.rs. The diff holds no hunk for any of them (the file list reads dataset.rs and fixture.rs; I confirmed that for stream.rs, dataset.rs and fixture.rs and I did not grep for the others by file name).
Input 5: its Grep for the path's symbols finds hunks only in dataset.rs, in the same functions the fix touches (sanity_check, judge_covering, field_path_exists), and none in the other symbols I searched. Its only other file header found was stream.rs, at line 479, with no path-symbol hunk. I did not read the rest of the 1502 lines. I did not confirm that nothing else changed (for example CONFIGURE_SQL, or hunks with a different header). I found no hunk outside the fix that touches the path's functions.

5. Tests at M
- wide_decimal_set_aside.rs:409, WD-11. Fixtures from lines 103-106.
  - DC-N: struct bbox of Decimal256(39,0) leaves, no crs, integer degrees. Asserts covering None, the area refusal text, sanity NotChecked with the reason, and k readable.
  - DC-T: top-level columns of the same kind, no crs. Same assertions.
  - DC-A: ymin absent, xmin decimal. Asserts the absent-path reason wins.
  - DC-L: struct covering with LV95 declared. Asserts covering None, the refusal under EPSG:2056, and a sanity reason starting "no format rule was applied".
- fixture.rs:2215, write_wide_decimal. The covering shapes write decimal(39,0).
- engine/src dataset.rs unit tests: the_condition_takes_either_declaration, the_record_follows_the_declaration_whatever_duckdbs_type, a_declaration_beyond_arrows_fields_is_recorded_as_null (diff 341-432). They concern the declared-type helpers, not coverings.
- The kernel test file kernel/tests/wide_decimal_set_aside_skp.rs: my grep for "covering" found no hit among the first 25 matches (a head limit of 25 that mostly listed fn names), so I cannot say whether it has a covering test.
- The other tests in wide_decimal_set_aside.rs build `d` columns, not coverings. My Grep over engine/tests, kernel/tests and engine/src for the covering shapes found only the fixture and WD-11.

6. Coverage
Read:
- Input 1, lines 96-137.
- Input 2, lines 106-152.
- Input 3, lines 243-251.
- The fix diff, whole.
- dataset.rs:1184-1243 and 1717-1796 at M.
- stream.rs:1532-1545.
- Tests 384-488.
- Greps of the input 5 diff, of the tests, and of the kernel test.
Not read:
- probe_schema beyond line 1243.
- sanity_check and convict_or_record bodies at M.
- covering_statistics and covering_sample.
- parse_covering, attributes.rs, error.rs and pool.rs at M.
- The rest of input 5.
- Test lines 1-383.
- Kernel test bodies.
- The area branch of build_sql past line 1546.

7. Unresolved
- Whether the run's own files (as p05a/p05a2) have footers that the fix's declared_wide_decimal reads the same way as ArrowWriter's. Both are said to be decimal(39). This would need a run, or a test built from the run's files.
- Whether the engine's tests pass at M. I did not run them.
- One thing the reading cannot answer: whether the struct-children footer rows give a non-empty precision on the children (the fix relies on it, and the DC-N test would show it).

REPORT PATH: state/consults/2026-12-21-wide-decimal-covering-columns-at-mains-tip-after-the-item-104-fix-evidence-reader.md

No call was refused.
