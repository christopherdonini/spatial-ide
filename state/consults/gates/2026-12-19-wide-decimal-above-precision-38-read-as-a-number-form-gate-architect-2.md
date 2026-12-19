VERDICT: FAIL — the wide-decimal containment form at ee638476, attempt 2: own findings closed 14 of 14; new sentences hold 20 of 22; amendments proposed 1; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete — reviewed at main (detached checkout) @ ee6384769716b315c3cc7f0ba56c2427f72a0621

The FAIL is on Correctness only, and it is words only. Item 2's two narrowed sentences are still wider than the code in one ordinary-use case: a file opened under a caller's assertion. My attempt-1 words had the same gap, so this is my own miss; I did not find it in attempt 1. The exact replacement words are under C-2 below. They are not the human's wording.

# Attempt-1 findings: closed or not

1. **C-1 (covering sanity claim, the `geo` `bbox` member). Closed by item 2.** The architect's two sentences plus the reviewer's width sentence (ADV-2026-12-19-03 item 2). The `bbox` member case now holds: see the sentence checks. A residual case not covered by C-1, the caller's assertion, is the new C-2.
2. **E-1 (geometry claim untested). Closed by item 5:** fixture DG, WD-13, M15, and the fallback declared before any code. The reviewer's wording was taken (ADV-03 item 2).
3. **E-2 (nested fields not pinned). Closed by item 5:** DM's struct child decimal(39), WD-12's assertion, M16.
4. **E-3 (M9's "paired by name" half not catchable). Closed by item 5:** the reviewer's new WU-2 case, and M9 now names WU-2. This replaces my proposed withdrawal, as ADV-03 item 2 rules.
5. **D-3 wording (`schema_for_style`, publish's entry). Closed by item 3.**
6. **D-5 gloss "(a declared CRS)". Closed by item 3.**
7. **D-6 "parses no type". Closed by item 3.**
8. **The §1 wire sentence was incomplete. Closed by item 4.**
9. **Block-on-sight 9 against `covering_statistics`. Closed by item 6.**
10. **Routing not carried (ADV-2026-12-18-51 item 7; ADV-2026-12-18-46 item 4 point 5). Closed by item 7.** This was also my one rulings departure.
11. **§10's labels paraphrased the human's words. Closed by item 8.** The human's item 5 opens at line 19 of state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md; line 20 is the first rule.
12. **Status line and closing list. Closed by item 1.**
13. **Item 104's source comment, the advisor note. Closed by ruling, not by amendment:** ADV-2026-12-19-03 item 7, third bullet.
14. **Run notes (R7p generator; R3 and the src-tauri tests). Closed by item 9.**

# Where the reviewer's attempt-1 report bears on my findings (state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-reviewer.md)

- **Their B5/A5 is my C-1.** They classed it Evidence; I classed it Correctness. ADV-03 item 2 merged the two. Their width sentence (FLBA 24/32) is now in item 2's §5 text.
- **Their B1/A1 is my E-1**, and the ruling took their wording.
- **Their B3/A3 is my E-3**, and the ruling took their WU-2 case over my withdrawal.
- **Their D1, D2 and A6 overlap my D-3 and D-6 findings.** Item 3 carries my sentences with their correction of where publish's entry stands (`Dataset::resolve_projection` in engine/src/stream.rs).
- **Their N1 (true convictions at FLBA 24/32)** is now ADV-03 item 3 and item 2's last §5 sentence.
- **Their N2 and N4 (ceilings, `package.json`)** are item 10.
- **Their N3 (the Recover gap)** is item 11.
- **Neither gate named the assertion case of C-2.**

# Each new sentence against the code

1. **Item 1 (status, closing list, pull request 454): holds.**
   - The draft carries a "Closing list" block (its line 489).
   - Line 9 of state/consults/2026-12-19-wide-decimal-containment-on-main-span-check-after-the-form.md says pull request 454 merged before the check ran.
2. **Item 2, §1 "The covering" fourth bullet: does NOT hold (C-2).**
   - The "no `bbox` member" and "carries one, as today" halves hold, for an open under the format's default:
     - lines 1291–1298 of engine/src/dataset.rs (`sanity_check`, the `geo.bbox` return through `convict_or_record`);
     - lines 1316–1333 (the covering match, where §2.4's arm goes);
     - line 1336 (`covering_statistics`).
   - They fail for a no-`crs` file opened under a caller's assertion:
     - lines 458–459 of engine/src/dataset.rs drop the format default when an assertion is given;
     - lines 494–498 set `CrsProvenance::Asserted`;
     - `sanity_check` then takes `rule = None` (line 1271) and returns at lines 1274–1281 with "no format rule was applied…", before the new arm.
   - So the level is NotChecked, but the reason is not the advisor's.
   - **Ordinary use reaches this case.** `formFamilyForCode` (lines 33–34 of frontends/shell/src/admission/AdmissionPanel.tsx) offers the CRS assertion form on `engine.crs_undeclared` and `engine.format_default_contradicted`. Two refusals lead there:
     - an unpinned-version no-`crs` file is refused `CrsUndeclared` at lines 445–451 of engine/src/dataset.rs (`format_semantics`, lines 572–581 of engine/src/geoparquet.rs);
     - today's FLBA(17) refusal leads the same way.
   - **Where the reason is observable.** It is recorded on the describe wire (`reason` from the admission record, near line 2220 of kernel/src/skp.rs). The shell does not render `sanity` (only `SanityInfo` in frontends/shell/src/skp/types.ts). I hold that it still blocks: an assertion is ordinary use, not one of the timing, dev-switch or instrumented-build cases. The advisor may weigh this point.
3. **Item 2, §5's fifth declared change, first sentence: does NOT hold, for the same reason (C-2).** Its other two sentences hold once the first is qualified.
4. **Item 2's "Proof" sentence: holds.** It cites lines 1291–1298, 1316–1333 and 1336 of engine/src/dataset.rs, and §2.4's arm.
5. **Item 3, D-5 item 1: holds.**
   - `Asserted` gives None at line 1271 of engine/src/dataset.rs.
   - A Declared x-first CRS and a Declared unpinned CRS carry `format_rule_reference: None` (lines 528 and 549 of engine/src/geoparquet.rs).
   - A Declared non-x-first pinned CRS is `FormatOverride` with `RULE_COORDINATE_AXIS_ORDER` (lines 531–538). A Declared file is never `Asserted` (lines 531–538 of engine/src/dataset.rs take the semantics' class), so it reaches the new arm.
6. **Item 3, D-6: holds.**
   - The "@" field list shows `arrow_type` verbatim: `fieldCompletion` at line 49 of frontends/shell/src/command/fieldCompletion.ts, rendered at line 248 of frontends/shell/src/command/CommandBar.tsx.
   - The only type comparison is `admitsMatchKeyType` (line 45 of renderer/style-ts/src/style.ts), called at line 94 of frontends/shell/src/style/StylePanel.tsx.
   - That call runs over the projected columns only (line 883 of frontends/shell/src/App.tsx).
   - No other non-test shell file reads `arrow_type`.
7. **Item 3, D-3's last sentence: holds.**
   - `style_params` (line 726 of kernel/src/session_history.rs) compiles over `file_schema()` (lines 763–769).
   - Publish's `schema_for_style` and its `compile` call are at lines 557–565 of kernel/src/publish/mod.rs.
   - `admit_match_type` (line 231 of renderer/src/compiled.rs) admits Utf8, LargeUtf8 and Utf8View (line 233).
8. **Item 3, D-3's fourth bullet and its locator sentence: hold.**
   - `Dataset::resolve_projection` is at line 978 of engine/src/stream.rs.
   - It is called at line 547 of kernel/src/publish/mod.rs, in `preflight_pinless_parts` (line 482).
9. **Item 4 (the wire bullet): holds.**
   - `arrow_type` comes from `to_string()` (line 2186 of kernel/src/skp.rs).
   - `projectable` comes from `admit_projection_column` (line 2191).
   - `covering_bbox` is `ds.covering().is_some()` (line 2199).
   - The refusal codes are existing ones.
   - "No … error code … changes" holds on its natural reading: no code is added or removed. A given file's outcome does change, as §5 declares.
10. **Item 5, DG / WD-13 / M15: holds.**
    - The text comes from the format at lines 2371–2374 of engine/src/dataset.rs (`check_geometry_column`), which renders `geom.data_type()`.
    - On main that type is Float64. After the call placed before line 480, it is `Decimal256(39, 0)`.
11. **Item 5, DM / WD-12 / M16: holds.** §2.3 touches no nested field, and DuckDB exports a nested decimal(39) as `Float64` (D-9).
12. **Item 5, WU-1's added case: holds** against §2.2: "Where both hold, the logical type's values are taken".
13. **Item 5, WU-2 / M9: holds.**
    - `check_names_align` (lines 1545–1556 of engine/src/dataset.rs) checks counts only, so two nodes beside two resident fields pass.
    - Pairing by position records `x_1`. Pairing by name would rewrite `x`, so WU-2 goes red under it.
14. **Item 5, M1 extended, and E2E-1's mutation: holds.** Under M1, `d` stays Float64 and admitted, so WK-2 to WK-6 go red, as the reviewer reads it.
15. **Item 5, WD-5's list: holds.** DI is refused at open; DC-N and DC-T are refused on main (D-13). All are excluded.
16. **Item 5, R4 (M1 to M16): holds.**
17. **Item 6: holds.**
    - The SELECT at line 1804 of engine/src/dataset.rs reads every column's statistics.
    - The `extreme` filter at lines 1824–1841 keeps the covering's paths only.
    - §2.4's arm returns before line 1336.
18. **Item 7 (routing): holds.** It is a declaration with no code; the two rulings it names are those ADV-2026-12-19-04 item 1 reads.
19. **Item 8: holds.** The directive's lines 19–20 are its item 5, and line 20 carries "when that is known".
20. **Item 9: holds.**
    - `spatial-engine` is a dependency at line 66 of frontends/shell/src-tauri/Cargo.toml.
    - The generator writes W (§4's fixtures table).
21. **Item 10: holds.**
    - The sum is 300 + 250 + 640 + 380 + 50 + 380 + 15 + 14 + 3 = 2,032, over 9 files.
    - The `e2e:` script lines sit at lines 25–50 of frontends/shell/package.json.
    - There is no overrun and no §7 line is edited, so the Round 25 class-8 rule is not engaged.
22. **Item 11: holds.** WK-4 and E2E-1's E-REOPEN exist in §4, and the Recover gap stays in §5's declared gaps.

# C-2: Correctness, words only (not the human's wording)

This is ADV-03's and the amendment's text ("none is the human's"). Under the wording-blocks rule the worker applies these words with no re-gate, and the PR body lists them. Under the first brief, they go to the advisor before any commit. Proposed as one appended Amendment 2 item, class 5:

```
1. (class 5, on the architect's form gate, attempt 2) §1, "The covering", fourth bullet, reads: "A file with no `crs` key holding such a covering, opened under the format's absent-key default and not under a caller's assertion, is no longer judged from that covering's statistics or sample. Where its `geo` metadata carries no `bbox` member, its sanity level is NotChecked with the advisor's reason; where it carries one, the level is read from that member, as today. Opened under a caller's assertion, its sanity level is NotChecked "no format rule was applied…", as today." §5's fifth declared change begins: "a file with no `crs` key and no `bbox` member in its `geo` metadata, holding such a covering and opened under the format's absent-key default and not under a caller's assertion, is no longer judged by the sanity check from that covering: its sanity level is NotChecked with the advisor's reason." Its other sentences stand as Amendment 1 item 2 has them.
```

Each clause checked against the code:
- **"opened under the format's absent-key default":** `format_semantics`, lines 556–571 of engine/src/geoparquet.rs, gives `FormatDefault` and `RULE_CRS_ABSENT_DEFAULT` for a pinned version. An unpinned version with no assertion is refused at lines 445–451 of engine/src/dataset.rs, so it never reaches `sanity_check`.
- **"not under a caller's assertion":** lines 458–459 and 494–498 of engine/src/dataset.rs.
- **"no `bbox` member … advisor's reason" and "carries one … as today":** lines 1291–1298 and 1316–1336 of engine/src/dataset.rs, with §2.4's arm.
- **"Opened under a caller's assertion … "no format rule was applied…", as today":** lines 1270–1281 of engine/src/dataset.rs. This holds the same today and after the change.

# Posture, in so many words

- **(a) docs/09: changes nothing.** One engine-authored statement selects more of the footer's own schema columns. The engine parses DuckDB's rendered `logical_type` text. There is no change to caller text, grants, sockets, network, extensions, the predicate parser or telemetry.
- **(b) ADR-019/020: change nothing.** Only which columns a batch may carry changes.
- **(c) What the page may call: changes nothing.** No command, capability file or payload shape changes; describe's values change. Item 10's `package.json` script line is not product code (ADV-03 item 5).
- **(d) List complete.** The change reaches:
  - the shell app (frontends/shell/src-tauri);
  - `slice-host` (kernel/src/main.rs);
  - `publish-bundle`;
  - kernel/examples time-open and verify-bundle;
  - engine/examples/make-fixture.rs;
  - every cargo integration-test binary of the engine, the kernel and src-tauri.

  The renderer does not link the engine.

# Every file read (all in D:/wt/read-main-ee638476)

- **The form:**
  - lines 1–12, 81–110, 144–180, 183–218, 251–339, 340–479 and 478–515 (Amendment 1, whole).
- **The two rulings, whole:**
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-03-…;
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-04-….
- **The reviewer's attempt-1 report, whole.**
- **engine/src/dataset.rs:**
  - lines 240–251, 440–509, 510–579, 1257–1346, 1481–1585, 1795–1844 and 2329–2378;
  - Grep hits.
- **engine/src/geoparquet.rs:** lines 508–591, plus Grep.
- **By Grep:**
  - engine/src/attributes.rs, engine/src/predicate.rs, engine/src/stream.rs and engine/src/crs.rs;
  - kernel/src/skp.rs, kernel/src/session_history.rs and kernel/src/publish/mod.rs, plus a Grep of kernel/src for "assertion" and of kernel/src publish and bundle for "sanity";
  - renderer/src/compiled.rs and renderer/style-ts/src/style.ts;
  - frontends/shell/src (`arrow_type`, `arrowType`, `sanity`, `CallerAsserted`), frontends/shell/src/admission/AdmissionPanel.tsx and frontends/shell/src/command/fieldCompletion.ts;
  - frontends/shell/src-tauri/Cargo.toml and frontends/shell/package.json;
  - the human's 2026-12-17 directive (lines 19–20);
  - the span-check consult (line 9);
  - the markers-filled draft (line 489).

# Departures

- I read form sections that Amendment 1 names only in passing: §2.1–§2.4 for the WU and §2.4 checks; D-4, D-7 and D-8 lines inside the D-3 to D-6 read; §11 and the span check lines inside the §5 to end read. None of them was judged.
- I compared Amendment 1 with ADV-2026-12-19-04's fence by eye only. No script was run and no hash was taken; byte fidelity is not certified here.
- I read shell files for C-2 (AdmissionPanel, the shell's use of `sanity`) beyond what the amendment's own sentences name, to judge whether ordinary use reaches the case.
- I proposed an amendment item. The brief's report format asks for a count; the words go to the advisor first.
- I report a new finding (C-2) that is not among my attempt-1 findings; ADV-03 item 8 asks only about those and the new sentences. It sits under the new sentences of item 2.
- I added the branch and commit to the first line (Round 25, item 2), after the format the brief gives.
- Budget: within 40 minutes by my estimate; every check named above was made whole.

No call was refused.
