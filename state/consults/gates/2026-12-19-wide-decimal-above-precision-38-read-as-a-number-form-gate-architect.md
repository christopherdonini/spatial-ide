VERDICT: FAIL — the wide-decimal containment form at 5dab4495; class fits; rulings carried departures 1; human's words carried; disclosures hold 10 of 12; change buildable; texts equal; wire other; tests gaps 3; span answers; amendments proposed 1; rules named, untouched; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete — reviewed: detached main @ a84e6c93a1de70d46630bbacfa16dca18468ef82

The form's design is sound and can be built as written. The FAIL rests on four things, and each one is fixed by the text of Amendment 1 below, before any code: one claim in §1 and §5 that the code contradicts (C-1), and three claims or mutations that the planned tests cannot prove (E-1 to E-3). C-1 is a wording fix, and the form is not the human's wording, so the worker applies those words with no re-gate. For E-1 to E-3, reading Amendment 1 alone is enough to re-gate; no other section needs a second gate.

## Checks

**1. Class: fits.** The full form and both gates are right on four counts under ADV-2026-11-16-06 (a): describe's values change on the wire; refusals change; the piece crosses the engine, kernel and shell seam; and it is over 260 lines (§7 totals 1,899). Under AUTONOMY §21a it also changes how properties now under test are admitted, and it is over the §21c threshold. §21b does not apply.

**2. Rulings carried: one departure.**
- ADV-2026-12-18-51:
  - Items 1 to 6 and 8 are carried: release/v0.2 is out of scope; option (b) with WD-9, invalidator 4 and block-on-sight 3; both arms with WU-1 and the WD-8 gap; option (a) with the order and both texts; the fixture writers behind `fixture` and no SKP version change; §2.7 with its 14-line ceiling and block-on-sight 10; item 8 does not arise (§3).
  - Item 7 is carried only in part. R7 records the lines whole (E2E-1) and block-on-sight 12 is there. The routing is not: a line untrue of the case goes to the advisor, and a wrong reading of the "Fields not shown in this view" line goes to the human before the merge. ADV-2026-12-18-46 item 4, point 5 says the same. This is the departure (Documentation, Amendment 1 item 7).
- ADV-2026-12-18-53 items 2, 3 and 5 are carried. §6 gives each run a time limit, a bound on its log and the ADV-50 item 2 settings. D-8 answers item 3's fact.
- ADV-2026-12-18-46 items 2 to 5 are carried: main only; full form; the human's words; no dependency (invalidator 3, block-on-sight 1); points 1 to 6 of item 4.
- ADV-2026-12-19-01 items 1, 3 and 4 are carried. Item 2 is carried, but the form's sentences that state it are too broad (C-1). For the advisor, paraphrase: the ruling's own sentence has the same reach. It holds only for a file whose `geo` metadata has no `bbox` member. I name it and propose nothing on it.

**3. The human's words: carried.**
- Display: describe `projectable`, the Table, the Feature tab and the hover all depend on projection admission (`type_check`, which calls `admit_attribute_type`).
- Filter: `filterable_column_type` refuses it.
- Style: `admit_match_type` in renderer/src/compiled.rs admits text types only. The live path (kernel/src/session_history.rs) and the publish path (`schema_for_style`) both go through it, and `StylePanel` offers only projected text columns.
- Export: the app exports only the style's match column (`style_attributes`); `publish-bundle --attributes` goes through `resolve_projection`.
- I found no fifth path that reads a column's values: there is no distinct-values or statistics method, the action console is not SQL, and LOD has no product caller (D-8).
- No path of the four lets such a top-level column reach the user as a number.
- A decimal nested in a struct stays inside a struct that is already set aside. Its type line still says Float64. That is a type, not a value, and it is the declared gap S3.
- The header's words equal the human's (b) in ADV-2026-12-18-37 item 1 byte for byte: a contiguous span within one line, with no elision and no qualifier dropped.

**4. Disclosures.**
- D-1 holds: `open_inner` runs in the order stated.
- D-2 is a run fact, not marked (r). I did not check it against run 1 or run 2.
- D-3 holds, with one imprecision: `schema_for_style` names only the publish site. The live `style.set` path builds its own list in session_history.rs, and both paths use `admit_match_type`, not `admit_attribute_type`.
- D-4 holds: `identity::admit_column_type`, and the type check at the end of `check_geometry_column`.
- D-5 holds except for one gloss. "No format rule (a declared CRS)" is wrong for a declared CRS whose axis order the format overrides: `format_semantics` then sets `RULE_COORDINATE_AXIS_ORDER`. The rest holds.
- D-6 does not hold as worded. `StylePanel` filters its chooser with `admitsMatchKeyType(c.arrowType)`, but only over projected columns (the style columns in App.tsx are filtered by the projection), so the piece is not affected.
- D-7 holds: kernel/Cargo.toml has no `parquet`, and engine/Cargo.toml has `fixture = []`.
- D-8 holds: `ParquetRecordBatchReaderBuilder` appears only in `write_tier`, and `build_tiers` is called only from tests.
- D-9 to D-13 all hold against run 3 §5 (P0-1, P0-2, the FLBA(34) part of P0-3) and run 3b §5 (the BYTE_ARRAY part of P0-3, P0-4 and P0-5 (a), (b), the addition and (c)).

**5. The change: buildable.**
- §2.1 is a constant SQL statement inside `cancellable`. Besides `read_file_names`, the only `NameNode` constructor is the test helper `node`.
- §2.3 sits between `check_names_align`, which proves the counts are equal so pairing by position is sound, and `check_geometry_column`, so geometry, covering, sanity and identity all see the recorded type.
- `Decimal256` and `Null` both fall to the final arm of `admit_attribute_type`. Identity admits integers only and geometry admits binary only, and both refusals format the type.
- §2.4: the absent path wins because the new arm runs after the loop, which already scans all four paths and records the first absent one. Ambiguous, misbound and inconsistent paths still refuse inside the loop.
- With no `crs` key, `sanity_check` reaches the covering match when there is no `bbox` member, and the new arm returns before `covering_statistics`.
- No value is read by anything the piece adds. Existing note: the `parquet_metadata` statement in `covering_statistics` already fetches every column's footer statistics and keeps only the covering paths (Amendment 1 item 6).
- Nested fields are untouched as designed, but no test pins that (E-2).
- The §2.5 list is complete. The renderer does not link the engine.

**6. Texts: equal.** I compared §2.4's two texts with ADV-2026-12-18-51 item 4 character by character: equal. My tools are read-only, so I ran no hash script. Each text can be written as one line, with `\` continuations in the source.

**7. Wire and ADR-006: wire values other than the three §1 names also change.**
- In describe: `sanity.level` and `sanity.reason` change for a file whose covering is so declared.
- In refusal payloads:
  - `skp.projection_type_not_admitted` `arrow_type`;
  - the filter's `reason`;
  - the identity's `detail`;
  - the `detail` of `no_covering_bbox` (kernel/src/skp.rs).
- No shape, version or MCP change. `FieldInfo` keeps its four fields.
- The open stays a pure read and no undo class changes.
- This is Documentation (Amendment 1 item 4).

**8. Tests: three gaps.**
- The red-first readings are all reachable on main. WK-5 is red because main publishes a Float64 `d`; WK-6 is red because the refusal names Float64; WD-11 (iii) is green because `Absent` returns before the statistics.
- M1 to M8 and M10 to M14 are each caught by the tests they name.
- E-1: the geometry claim in §1 has no test and no mutation. If the call is placed after `check_geometry_column`, every named test stays green.
- E-2: "no nested field is touched" (§2.3, §5, block-on-sight 4) is not pinned. DM's struct holds no wide leaf, and WD-11 does not assert bbox's type.
- E-3: the "or paired by name" half of M9 cannot be caught. Every fixture name is plain, so pairing by name gives the same result as pairing by position.
- The WD-8 and D-10 gaps are declared as ADV-2026-12-18-51 items 3 and 8 require.

**9. Predictions and invalidators:** each can be tested or recorded. Block-on-sight 9 needs the reading in Amendment 1 item 6, or the existing statistics statement could be "seen" under it.

**10. Runs:**
- R1 to R7 are enough for the assertions.
- Two notes for the build gates, with no amendment, since no template class fits a run added at a form gate:
  - R7p should run the ignored `generate_the_wide_decimal_fixture` to write W.
  - Invalidator 1 covers every existing test, but R3 does not name the cargo tests of frontends/shell/src-tauri, which link the engine. Name that run, or the CI job.

**11. Ceilings:** plausible against §2 and §4. fixture.rs at 180 is the tightest, since it needs `SerializedFileWriter` decimals and four covering shapes. Amendment 1 changes no ceiling.

**12. Span check:** it answers the form's section. I see no hit the record misreads: 21 of 24 branches are in-v02=yes, and the other three are as the record describes them.

**13. §11, §2.7, the Order and the span check section:**
- Their conditions on pull request 454 are now met; no sentence in them is false.
- The status line ("prepared, … not committed") and the two references to a "closing list" that the committed file does not contain need one class-3 line (Amendment 1 item 1).

**14. Three rules:** §10 names lines 20 to 22 and says the piece touches none of them, which is right: no shell product code changes. The first bullet's words differ from line 20 ("when known" against "when that is known"), and none of the three is marked as a paraphrase (Amendment 1 item 8).

**15. Posture**

Posture (a) changes nothing: docs/09 covers grants, threats from data, local sockets and the predicate admission parser. The piece adds footer columns to a constant engine-written statement and parses DuckDB's rendered `logical_type` text, a string of integers. It touches no grant, socket, network, extension, AI path or predicate parser. The new covering texts render the declared path as today's absent-path texts do.
Posture (b) changes nothing: no ticket, origin or session admission is touched (ADR-019 is Proposed, ADR-020 is Accepted); only which columns a batch may carry changes.
Posture (c) changes nothing: no Tauri command, file under capabilities/ or payload shape changes; only describe's values change.
Posture (d) the change reaches the shell app (frontends/shell/src-tauri), `slice-host` (kernel/src/main.rs), `publish-bundle`, kernel/examples time-open and verify-bundle, engine/examples make-fixture, and every cargo integration-test binary of engine, kernel and src-tauri; §9's list is complete, and renderer/Cargo.toml says it never links the engine.

## Findings

**Correctness**
- **C-1 (blocks; words only; not the human's wording).** §1, "The covering", fourth bullet, and §5's fifth declared change claim that a no-`crs` file holding such a covering has sanity NotChecked with the advisor's reason. That is untrue when the file's `geo` metadata carries a `bbox` member, which ordinary GeoParquet writers emit. `sanity_check` (engine/src/dataset.rs) returns from the member before the covering match:

```
    if let Some(bbox) = geo.bbox {
        let reason = format!(
            "read from the `geo` metadata's own `bbox` member [{}, {}, {}, {}] under the format \
             rule {rule}",
            bbox[0], bbox[1], bbox[2], bbox[3]
        );
        return convict_or_record(SanityLevel::Metadata, reason, bbox, convicts);
    }
```

  The replacement words are Amendment 1 item 2. Each clause checked against the code:
  - "no longer judged from that covering's statistics": the new arm returns before `covering_statistics`, and with a member the statistics are never reached.
  - "no `bbox` member … NotChecked with the advisor's reason": the rule is set for the format default; `geo.bbox` is None; the covering match runs the new arm.
  - "carries one … read from that member, as today": the block above.

**Evidence**
- **E-1 (blocks):** the geometry claim in §1 has no test. Fixed by Amendment 1 item 5: DG, WD-13 and M15.
- **E-2 (blocks):** the claim that nested fields are untouched has no pin. Fixed by item 5: DM gains a wide child, and M16.
- **E-3 (blocks):** M9's "paired by name" half cannot be caught. Item 5 withdraws it and states why.

**Documentation (must fix before the build; does not block)**
- D-3, D-5 and D-6 as worded: Amendment 1 item 3.
- The wire sentence in §1: item 4.
- Block-on-sight 9: item 6.
- The routing departure: item 7.
- §10's labels: item 8.
- The status line and the closing list: item 1.
- For the advisor's §2.7 words: item 104's source comment ends by saying the item "is rewritten there when it merges", but ADV-2026-12-18-51 item 6 keeps the present lines and adds a paragraph. The paragraph's own comment may need to say which holds.

## Amendments proposed (exact text, appended at the end of the form)

```
## Amendments

### Amendment 1

Made after the architect's form gate, attempt 1, read at a84e6c93a1de70d46630bbacfa16dca18468ef82 (state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-architect.md); a gate round's findings are its results (round 15 (g)). No build, run or mutation outcome has been seen; no code exists.

1. (class 3) The header's status line and its "closing list" are the prepared draft's. The form was committed at 5dab44953ae761cbf8d37c41e01a5bb4cc87d356 under ADV-2026-12-19-01 item 4; the closing list is the section "Closing list" of state/drafts/2026-12-19-wide-decimal-containment-on-main-full-form-architect-markers-filled.md. Pull request 454 merged before the span check (state/consults/2026-12-19-wide-decimal-containment-on-main-span-check-after-the-form.md); the conditions the Order, §2.7, §11 and the span check section set on it are met.

2. (class 5, narrowed by a gate) §1, "The covering", fourth bullet, reads: "A file with no `crs` key holding such a covering is no longer judged from that covering's statistics. Where its `geo` metadata carries no `bbox` member, its sanity level is NotChecked with the advisor's reason; where it carries one, the level is read from that member, as today." §5's fifth declared change reads: "a file with no `crs` key and no `bbox` member in its `geo` metadata, holding such a covering, which today is refused as `FormatDefaultContradicted` where the covering's statistics, read scaled, leave ±180/±90 (D-13), is no longer refused by the sanity check; its sanity level is NotChecked with the advisor's reason." Proof: `sanity_check` (engine/src/dataset.rs) reads `geo.bbox` and returns through `convict_or_record` before its covering match.

3. (class 5) D-5, item 1, reads: "With no format rule (a caller's assertion, or a declared CRS whose axis order the format does not override), it returns NotChecked "no format rule was applied…" before anything else. A declared CRS whose axis order the format overrides carries a rule (`format_semantics`, engine/src/geoparquet.rs); for such a file with no `bbox` member in its `geo` metadata, a covering so declared gets the advisor's reason." D-6 reads: "The shell shows `arrow_type` verbatim in the field list after @ and reads `projectable`; it compares `arrow_type` with the text types (`admitsMatchKeyType`, renderer/style-ts/src/style.ts) only for projected columns, in `StylePanel`'s Colour by chooser." D-3's last sentence reads: "The style's match is compiled by `spatial_renderer::compile` over `file_schema()`'s types, in `style.set`'s preparation (kernel/src/session_history.rs) and in publish (`schema_for_style`); its `admit_match_type` admits text types only."

4. (class 5) §1, "ADR-006 and the wire", third bullet, reads: "Describe's `arrow_type`, `projectable` and `covering_bbox` values change for such a file, and its `sanity.level` and `sanity.reason` for a file whose covering is so declared; the refusal payloads §5 lists carry the recorded type or the advisor's text. No field, error code or shape changes."

5. (class 4) §4 gains:
   - fixture DG, as D39 with `geo.primary_column` naming `d`; WD-13 `a_decimal_above_precision_38_named_as_the_geometry_column_is_refused_naming_its_declared_type`: DG's open is refused, its text naming `Decimal256(39, 0)`; on main red (it names `Float64`);
   - DM's struct holds a child declared decimal(39); WD-12 holds for the struct unchanged (its type equals DuckDB's export), green on main;
   - M15: the call placed after `check_geometry_column`, turning WD-13 red;
   - M16: a nested field so declared rewritten, turning WD-12 red.
   M9 reads "every top-level field rewritten", turning WD-12 and WD-5 red; its "or paired by name" is withdrawn: the §4 fixtures' names are plain, so no named test tells pairing by name from pairing by position, and §2.3's pairing by position is read at the build gates. Each mutation's failure is recorded by name at R4. No ceiling changes.

6. (class 5) §8 item 9 reads: "A read of any value of such a column added to the open." `covering_statistics`'s statement, unchanged, lists every column's footer statistics and keeps the covering's paths only; §2.4's arm returns before it for a covering so declared.

7. (class 3) §9 also follows ADV-2026-12-18-51 item 7 and ADV-2026-12-18-46 item 4, point 5: a line R7 records that is untrue of the case goes to the advisor; the line beginning "Fields not shown in this view", if R7 shows it reading wrongly for such a column, goes to the human before the merge.

8. (class 3) §10's three bullet heads are labels, not quotations; the human's words are item 5 of state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md.
```

## Files read (all in D:/wt/read-main-a84e6c93)

**Read whole**
- governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md
- state/directives: ADV-2026-12-19-01, ADV-2026-12-18-51, ADV-2026-12-18-53, ADV-2026-12-18-46, ADV-2026-12-18-37
- state/directives/2026-12-18-the-humans-message-adv-2026-12-18-44-approved-v0-2-ships-holding-the-wide-decimal-fault-and-says-so.md
- state/consults/2026-12-18-advisor-draft-adv-2026-12-18-44-for-the-humans-approval-v0-2-ships-holding-the-wide-decimal-fault-and-says-so-not-the-humans-words.md
- state/consults/2026-12-19-wide-decimal-containment-on-main-span-check-after-the-form.md

**Read in part**
- state/directives: ADV-2026-12-18-35 item 6; ADV-2026-12-18-50, item 2 by search only.
- The markers-filled draft, from its §11 to the end (Closing list included).
- Run 3's report: P0-1 to P0-3. Run 3b's report: sections 4 to 6.
- The assessment: sections 1 to 7.
- engine/src/dataset.rs, by symbol: `open_inner`; `covering`, `no_covering_bbox_detail` and `file_schema`; `probe_schema`; `sanity_check`; `convict_or_record`; `CoveringFinding` and `detail`; `NameNode`; `read_file_names`; `check_names_align`; `PathWalk`; `judge_covering`; `field_path_exists`; `cancellable`; `covering_statistics`; the start of `admit_identity`; `check_geometry_column`; `node`, by search.
- engine/src/attributes.rs: `admit_attribute_type`, `type_check`, `admit_projection_column`.
- engine/src/predicate.rs: `namespace_admit`, `filterable_column_type`.
- engine/src/identity.rs: `admit_column_type`.
- engine/src/stream.rs: `resolve_projection`, `admit_projection`.
- engine/src/geoparquet.rs: `format_rule_reference`, by search.
- engine/src/fixture.rs, by headings.
- engine/Cargo.toml and kernel/Cargo.toml, by search.
- kernel/src/skp.rs: `describe_dataset`'s schema and sanity fields; the LOD seam test.
- kernel/src/session_history.rs: the style preparation and `dependencies_json`.
- kernel/src/publish/mod.rs: preflight's projection and style.
- kernel/src/bin/publish-bundle.rs: `--attributes` and `PublishRequest`.
- renderer/src/compiled.rs: `compile`, `admit_match_type`.
- frontends/shell/src-tauri/src/publish.rs: `export_with_progress`, by search.
- frontends/shell/src-tauri/src/commands.rs: `export_inputs`.
- frontends/shell: `FeatureTab.tsx` and `StylePanel.tsx`, by search; `App.tsx`, line search; package.json, by search; the e2e folder, by Glob.
- KNOWN-LIMITATIONS.md: items 85 and 104; item 105, its heading only.
- docs/09_Security_and_Privacy.md: its headings and lines up to "Threats".
- ADR-019 and ADR-020: Status and Context headings.
- governance/AUTONOMY.md §21a to §21c.
- docs/PREREGISTRATION-TEMPLATE.md: the full form and §10's classes.
- Design-direction file: lines 18 to 23.

**Not read**
- docs/01; ADR-006, beyond what the form states; ADV-2026-12-18-40 and the rest of ADV-2026-12-18-50; the reports of run 1 and run 2.
- The 60-minute budget was not exceeded, and checks 1 to 15 were all made whole.

REPORT PATH: state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-architect.md

No call was refused.
