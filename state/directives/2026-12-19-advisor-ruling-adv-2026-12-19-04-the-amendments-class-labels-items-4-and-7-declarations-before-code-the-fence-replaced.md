Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-04. The amendment of ADV-2026-12-19-03: the class labels of four items. It replaces that ruling's fence and the fence's figures in its item 1, and nothing else of it.

Read by me, on main at d8b6554d: the template's amendments section, its opening lines and its list of classes 1 to 9. In my folder: ADV-2026-12-14-08, ADV-2026-12-10-26 and ADV-2026-12-07-16, the lines where an item that fits no class was ruled before. Not read: the rest of the template.

1. **The custodian's reading of items 4 and 7 is right, and no class is invented.** Item 4 states a change on the wire more fully and narrows nothing. Item 7 adds a routing that a ruling of this piece orders; it is neither a pointer fixed nor work added by a standing rule. Each is a declaration made before any code, on a gate's finding, as ADV-2026-12-10-26 and ADV-2026-12-07-16 had such items. Their labels say so and claim no class.

2. **Items 9 and 10 stand as they are.** They claim no class and say on which item of my ruling they rest. The template sends an item that fits no class to the human. Under the delegation that finding came to me, and it is ruled here and in ADV-2026-12-19-03: four declarations before code, each on a gate's finding or note, none a class of its own for later use.

3. **The other labels stand:** items 2, 3, 6 and 11 class 5; item 5 class 4; items 1 and 8 class 3.

4. **The fence below replaces the fence of ADV-2026-12-19-03.** It differs from it in three places only: the labels of items 4 and 7, and the header's sentence, which now names both rulings. 35 lines, 8111 bytes, sha256 27df50f01ea7b7bb9cdb760b46708c9a9dcbdf9709bb87a44e654cc542abc70b. The custodian appends it as ADV-2026-12-19-03 item 1 has it.

5. **The order of the second attempts is the custodian's:** the architect first and the reviewer when a place frees is fine.

Work this ruling orders: the amendment's commit with this fence; nothing else beyond ADV-2026-12-19-03.

The amendment, byte for byte:

````
## Amendments

### Amendment 1

Made after the two form gates, attempt 1, each FAIL, read at a84e6c93a1de70d46630bbacfa16dca18468ef82 (state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-architect.md and state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-reviewer.md); a gate round's findings are its results (round 15 (g)). The words are the ones ADV-2026-12-19-03 and ADV-2026-12-19-04 rule from the two gates' proposals; none is the human's. No build, run or mutation outcome has been seen; no code exists.

1. (class 3) The header's status line and its "closing list" are the prepared draft's. The form was committed at 5dab44953ae761cbf8d37c41e01a5bb4cc87d356 under ADV-2026-12-19-01 item 4; the closing list is the section "Closing list" of state/drafts/2026-12-19-wide-decimal-containment-on-main-full-form-architect-markers-filled.md. Pull request 454 merged before the span check (state/consults/2026-12-19-wide-decimal-containment-on-main-span-check-after-the-form.md); the conditions the Order, §2.7, §11 and the span check section set on it are met.

2. (class 5, narrowed by both gates) §1, "The covering", fourth bullet, reads: "A file with no `crs` key holding such a covering is no longer judged from that covering's statistics or sample. Where its `geo` metadata carries no `bbox` member, its sanity level is NotChecked with the advisor's reason; where it carries one, the level is read from that member, as today." §5's fifth declared change reads: "a file with no `crs` key and no `bbox` member in its `geo` metadata, holding such a covering, is no longer judged by the sanity check from that covering: its sanity level is NotChecked with the advisor's reason. Where today it is refused as `FormatDefaultContradicted` on the covering's statistics, it opens; that refusal was seen at FLBA(17), on statistics read scaled (D-13). At a width whose values read right or nearly so, such as FLBA(24) or FLBA(32) (D-2), a refusal or a level that today comes from the covering's statistics or sample no longer comes; today's level at those widths was not run." Proof: `sanity_check` (engine/src/dataset.rs) reads `geo.bbox` and returns through `convict_or_record` before its covering match, and §2.4's arm returns before `covering_statistics` and the sample.

3. (class 5) D-5, item 1, reads: "With no format rule (a caller's assertion, or a declared CRS whose axis order the format does not override), it returns NotChecked "no format rule was applied…" before anything else. A declared CRS whose axis order the format overrides carries a rule (`format_semantics`, engine/src/geoparquet.rs); for such a file with no `bbox` member in its `geo` metadata, a covering so declared gets the advisor's reason." D-6 reads: "The shell shows `arrow_type` verbatim in the field list after @ and reads `projectable`; it compares `arrow_type` with the text types (`admitsMatchKeyType`, renderer/style-ts/src/style.ts) only for projected columns, in `StylePanel`'s Colour by chooser." D-3's last sentence reads: "The style's match is compiled by `spatial_renderer::compile` over `file_schema()`'s types, in `style.set`'s preparation (kernel/src/session_history.rs) and in publish (`schema_for_style`); its `admit_match_type` admits text types only." D-3's fourth bullet reads: "publish (`Dataset::resolve_projection`, engine/src/stream.rs, called from publish's preflight in kernel/src/publish/mod.rs)". `schema_for_style` is a local of that preflight; the app's `style.set` compiles its match in `style_params` (kernel/src/session_history.rs); `admit_match_type` is in renderer/src/compiled.rs.

4. (a declaration before any code, on the architect's finding; no class of the template's list is claimed, ADV-2026-12-19-04 item 1) §1, "ADR-006 and the wire", third bullet, reads: "Describe's `arrow_type`, `projectable` and `covering_bbox` values change for such a file, and its `sanity.level` and `sanity.reason` for a file whose covering is so declared; the refusal payloads §5 lists carry the recorded type or the advisor's text. No field, error code or shape changes."

5. (class 4) §4 gains, and its rows read:
   - fixture DG: as D39, with `geo.primary_column` naming `d` and the `geometry` column kept. WD-13 `a_decimal_above_precision_38_named_as_the_geometry_column_is_refused_naming_its_declared_type` in `engine/tests/wide_decimal_set_aside.rs`: DG's open is refused as `EngineError::Source` with the text "geometry column `d` is Decimal256(39, 0); WKB must be a binary column"; on main red (the text names `Float64`). M15: the call moved after `check_geometry_column` and before `judge_covering`; turns WD-13 red. If DG cannot be written within §2.6 and §7 as item 10 has it, §1's words "or a primary geometry column" are withdrawn, the geometry case joins §5's declared gaps, and the worker's report says so;
   - DM's struct holds a child declared decimal(39). WD-12 asserts that every field's type equals DuckDB's export, that struct with its child included, except `d`, which is `Decimal256(39, 0)`; on main red at `d` only. M16: a nested field so declared rewritten; turns WD-12 red;
   - WU-1 also asserts: a converted (39, 0) beside a logical `DecimalType(scale=2, precision=41)` gives `Some((41, 2))`;
   - WU-2 also asserts: nodes `x` (declaring (39, 0)) and `y`, beside resident fields `x_1` (Float64) and `x` (Int64) in that order, record `x_1` as `Decimal256(39, 0)` and leave `x` as Int64;
   - M9 reads: "every top-level field rewritten" turns WD-12 and WD-5 red; "paired by name" turns WU-2 red;
   - M1 turns red WD-2, WD-3, WD-4 and WK-1 to WK-6. E2E-1's mutation is its red run on main at R2, its failure recorded by name at E-OPEN; it is not run again under R4;
   - WD-5's "each file" is D38, D39, D57, D76, DB39, DB40, DS, D80, DB80 and DM. The other columns of DI, DC-N, DC-T, DC-A and DC-L are WD-10's and WD-11's;
   - R4 reads "M1 to M16, each on its named tests". Each mutation's failure is recorded by name at R4.

6. (class 5) §8 item 9 reads: "A read of any value of such a column added to the open." `covering_statistics`'s statement, unchanged, lists every column's footer statistics and keeps the covering's paths only; §2.4's arm returns before it for a covering so declared.

7. (a declaration before any code, on the architect's finding; no class of the template's list is claimed, ADV-2026-12-19-04 item 1) §9 also follows ADV-2026-12-18-51 item 7 and ADV-2026-12-18-46 item 4, point 5: a line R7 records that is untrue of the case goes to the advisor; the line beginning "Fields not shown in this view", if R7 shows it reading wrongly for such a column, goes to the human before the merge.

8. (class 3) §10's three bullet heads are labels, not quotations; the human's words are item 5 of state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md.

9. (ruled before any code, ADV-2026-12-19-03 item 4; no class of the template's list is claimed) §6: R7p also runs the ignored `generate_the_wide_decimal_fixture`, which writes W. R3 also runs the cargo tests of frontends/shell/src-tauri once, which link the engine.

10. (ruled before any code, ADV-2026-12-19-03 item 5, on the reviewer's estimate and this amendment's added tests; not class 8, no overrun exists) §7's ceilings read: `engine/src/dataset.rs` 300; `engine/src/fixture.rs` 250; `engine/tests/wide_decimal_set_aside.rs` 640; `frontends/shell/package.json` 3, for one `e2e:wide-decimal` script line beside the other suites' lines and the comma it needs, and nothing else of that file; the other five files as §7 has them. Total 2,032 over 9 files. An overrun of any of them is class 8, as §7 says.

11. (class 5) §5's sixth declared change reads: "a saved filter naming it is refused when its project is reopened (WK-4, E-REOPEN)." What the Recover path's replay of a recorded filter step naming it does is not run and not claimed; the declared gap stands under ADV-2026-12-19-03 item 6.
````
