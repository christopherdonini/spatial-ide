COVERING Q5 READ: done; ADR-021 D4 unchanged; D9 unchanged; ADR-023 unchanged; P1 kept; P3 kept; SPLIT default stands; DOCS/09 changes nothing; NOTES 5
Read at: detached main @ 36107e0c8d90d13bf8e69312dc8106b52ecf3181 (D:/wt/read-cov-1216g). This is a narrow read, not a form gate. It approves nothing. NOTES counts the four notes under answer 8 plus the one recommendation in answer 4.

**1. ADR-021 decision 4: no, the guarantee is unchanged.**
- What decision 4 fixes (paraphrase): the predicate gets exactly two transformations, one added paren pair and the leftmost place, and its text is never rewritten. Every condition the plan adds is AND-appended after it. The plan's own condition appears only as a placeholder; the decision never says it is four comparisons.
- What the §2.2 term does: it is one parenthesised conjunct appended after `(predicate)`. The predicate's text and its paren pair are untouched.
- I counted the term's parens as §2.2 writes it. They balance, and the outer pair spans the whole OR. That outer pair is what stops the OR from reassociating with the predicate.
- In the ranges and index-narrowed arms, the ranges stay where `Dataset::build_sql` puts them today, between the predicate and the area condition. That is not the redraft's change.
- What does change is what the area slot selects on the map entries: it now also keeps rows with an unsound box. That is engine-authored and declared in §1 and §5. It is not a change to how the WHERE is composed.
- The rule stays tested as a string, by O-1.
- This holds only if the one helper writes the outer pair at all four arms. §8 item 4 covers that.

**2. ADR-021 decision 9: no, unchanged.**
- The probe (`wrap_with` in engine/src/predicate.rs) puts `AND <sentinel>` right after `(<predicate>)`. Its soundness rests on the predicate's right edge only: both probes must agree on everything before their own sentinel.
- The term arrives in the same place, after the same ` AND `. Parenthesised, it binds like the comparison the sentinel is. Because DuckDB flattens an n-ary AND, the predicate's operands are still followed by one conjunct, just as in the probe.
- A predicate cannot forge or swallow the term. The term carries the four `?` parameters, and the predicate's operands must carry none (P1(a)'s parameter check, and admission refuses placeholders).

**3. ADR-023's rule: unchanged.**
- Status as found: Proposed. Its status line says it binds nothing and is not architect-blockable. Its Record line says the human accepted the decision text as drafted on 2026-09-14, with the Status held until B1's close. A Proposed ADR does not bind this read.
- On the merits, the rule holds anyway:
  - The term sits in WHERE only.
  - The split keys on the entry (map or publish), not on whether there is a projection. `stream_with_cancel` and `stream_projected_with_cancel` both carry `KeepUnsoundBoxes`, so they get the same WHERE (CV-9a, M7, §8 item 4).
  - The publish entry's WHERE is the same with or without its projection.
  - So a projection still changes the SELECT list only. The same is true under the `RowOrdering` alternative.

**4. P1 and P3: kept.**
- **P1(a): kept.**
  - Today `check_composed` requires the top-level AND to end in the four comparisons, the LIMIT to be intact and exactly 5 parameters.
  - O-2 requires the last child to be an OR of the four comparisons, in today's order, and the guarded keep-disjunct, compared node by node. The predicate's operands are the children before it, and the parameter count stays 5.
  - A predicate still cannot remove, forge or reassociate the engine's area condition, and the LIMIT stays. The comparison has to be whole-subtree equality, not shape only.
- **P1(b): kept.**
  - The per-row intersection check in `stream_check` stays. The fixtures stay sound (§8 item 16), so a delivered row outside the viewport still fails.
  - Recommendation (note 1): keep today's four comparisons in the count oracle instead of "taking the term". On sound fixtures the expected count is the same. The oracle then stays independent of the engine's term, so it would also catch a keep-disjunct that fires on a sound row, and O-2 changes one assertion less.
- **P3: kept, with open point 3's exemption as drafted.**
  - P3 bounds what an admitted predicate can reach. `octet_length` is engine-authored.
  - The exemption covers only the last child, and P1(a) pins that child node by node. A case fails on any P1 or P3 violation, so no node the predicate supplies can sit under the exemption.
  - The predicate-operand check is unchanged. The keep-disjunct has no `?`, so the total stays 5.
  - If DuckDB serializes `-1.7976931348623157e308` as a unary `-`, that operator is already in `ADMITTED_OPERATOR_FUNCTIONS`. If it gives any other forbidden class, O-2 already stops the build.

**5. The split: neither way changes a guarantee. The drafter's default is the crate-private enum `CoveringAreaRule`, carried in `StreamPlan`, and it stands.**
- `RowOrdering`'s own doc in engine/src/stream.rs says the two paths' reasons do not compromise with each other: ordering exists for publish determinism (the ADR-017 §12 check in `stream_inner`). Switching the area rule on ordering would silently change the WHERE of any future ordered map plan or unordered publish plan.
- All seven plan sites (six literals plus `StreamPlan::for_publish`) name every field and none uses `..`. A new field is therefore enforced by the compiler at every plan.
- The enum lets O-1 test `BoxOnly` under `Unordered`, and it makes M6 and M7 one-field mutations.
- The enum is crate-private, with product callers (both map entries and `for_publish`), and adds no `pub` item. The existing `match ordering` for ORDER BY is not a switch on the area rule, so ruling item 2's limit of one switch reads only the new helper's match.

**6. Dated note to an ADR: none.**

**7. docs/09: changes nothing.**
- Grants: the map shows more rows of the same granted dataset. No grant widens.
- Export and publish approvals: both routes keep today's clause, so the extent an approval names is unchanged.
- Predicate admission: caller text, the parser and its static linking are untouched.
- `octet_length` is engine-authored and runs on connections where autoload and autoinstall are off (ADR-021, Amendment 2026-09-15). If it were not built in, it would fail closed; it could not cause a fetch.
- This rests in part on D-2, which I checked by Grep only:
  - the kernel's publish calls `stream_for_publish` (kernel/src/publish/mod.rs);
  - `open_engine_stream` calls the two map entries (kernel/src/lib.rs);
  - frontends/shell/src-tauri/src makes no direct engine stream call.

**8. Anything else (notes 2 to 5):**
- (2) O-2 says the last child is "compared … with the engine's own text". `build_sql` is private, so an integration test cannot read that text without a new `pub` item, which §8 item 5 blocks. The comparison can only be against the campaign's own restatement of the term, tied to the engine's text through O-1's pinned string. The redraft should say so; as written, the seam describes an interface the engine does not have.
- (3) O-2 does not name the campaign's module doc (the P1 and P3 statements: the four comparisons; no non-operator function) or `composed_sql`'s doc. Both stop being true under O-2 and should change with it.
- (4) Ruling item 3 (no area query that ends cleanly on main may stop), not an ADR: P0-1 checks binding over the covering leaf types only. `octet_length` also binds over the geometry column. The open admits WKB only, and `binary_value` reads Binary, LargeBinary and BinaryView. One P0-1 row over the geometry column's types would show that no WKB column fails to bind where today an area query that matches no row ends clean.
- (5) ADR-034 decision 5 (accepted): a repeated id is dropped and counted in `duplicatesDropped`. Every map tile now returns each kept unsound row, so that count grows by about one per extra tile. §2.3's cost line names the dedupe but not the count.
- Open point 1, the skip: for a row of a type the engine does not read, a silent pass-over is neither of ADR-034 decision 4's two treatments (refused by name, or counted as unread and shown). It needs a count, or the human's word that a row main's WHERE already left out is outside the rider. Either way of building it also changes P1(a)'s select-list count or P3's count of 5 parameters.
- Open point 1, the narrowing: a stop by name is ADR-034 decision 4's treatment (a) and KNOWN-LIMITATIONS item 31's reading. No ADR guarantee changes. It narrows the advisor's own rule (ruling item 3), which is the advisor's to rule.

**Files read (all under D:/wt/read-cov-1216g):**
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-03-the-covering-form-back-one-round-keep-for-the-map-the-exports-keep-todays-clause-the-g-st-line-declared-late.md
- state/drafts/2026-12-16-covering-value-fault-rows-left-out-of-a-query-with-an-area-full-form-redraft-lead-data-draft.md (whole)
- docs/adr/ADR-021-row-filter-on-viewport-query.md (the Status line and lines 1 to 237, plus Grep)
- docs/adr/ADR-023-attribute-projection-on-viewport-query.md (the Status and Record lines, plus Grep)
- docs/adr/ADR-034-geometry-type-admission-and-geoarrow-encoding-selection.md (the Status line and decision 4, plus Grep)
- docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md (Status, and one Grep hit, not relevant)
- docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md (Grep only)
- docs/09_Security_and_Privacy.md (whole)
- engine/src/stream.rs (`RowOrdering`, `StreamPlan`, `StreamPlan::for_publish`, `stream_for_publish`, `stream_inner`, `Dataset::build_sql`, `binary_value`, `filter_composition`, and Grep for the plan literals)
- engine/src/predicate.rs (Grep: the sentinels and `wrap_with`)
- engine/src/geoparquet.rs (encoding read), engine/src/dataset.rs (Grep: WKB-only open)
- engine/tests/admission_property_campaign.rs (the module doc; `composed_sql` to `stream_check`)
- kernel/src (Grep: the engine stream calls); frontends/shell/src-tauri/src (Grep)

REPORT PATH: state/consults/2026-12-16-covering-value-fault-redraft-term-and-split-architect-narrow-read.md
No call was refused.
