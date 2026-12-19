VERDICT: FAIL — the wide-decimal containment form at ee638476, attempt 2: own findings closed 13 of 14; new sentences hold 21 of 23; quotations equal 6 of 6; figures hold 17 of 17; cites clean; amendments proposed 1; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete — reviewed: detached main @ ee6384769716b315c3cc7f0ba56c2427f72a0621

The FAIL rests on one Correctness finding, C1, and it is about words only. Amendment 1 item 2's sentence on the covering's sanity level, in §1 and again in §5, is untrue for a file opened under a caller's assertion. Ordinary use reaches that case. Exact replacement words are below. These are not the human's words: Amendment 1's header says none of its words is the human's. Under AUTONOMY §31 such words go in with no re-gate, but they are the advisor's ruled words, so under ADV-2026-12-19-03 item 8 the FAIL goes to the advisor. Every other Correctness and Evidence finding of attempt 1 is closed.

## Attempt-1 findings, by number

- **B1 (geometry claim): closed by item 5.**
  - It adds fixture DG, row WD-13 and mutation M15, placed after `check_geometry_column` and before `judge_covering` (lines 480 and 487 of engine/src/dataset.rs).
  - It declares the fallback before any code.
  - The pinned text equals `check_geometry_column`'s format string at line 2372 of engine/src/dataset.rs, rendered for `d` and `Decimal256(39, 0)` (r-09 Q4a and Q4b).
  - A fixture detail is left open: Doc1.
- **B2 (one mutation per test): closed by item 5.**
  - M1 now names WK-1 to WK-6. Each WK row is red on main, and M1 restores main's recorded `Float64`.
  - E2E-1's mutation is its red run on main at R2.
- **B3 (pairing by name): closed by item 5.**
  - WU-2 gains the `x` / `y` against `x_1` / `x` case.
  - M9's "paired by name" now turns WU-2 red.
- **B4 (WD-5's "each file"): closed by item 5.** The ten files are all §4 fixtures, and the five others are too (r-11). A wording note on the second sentence is Doc2.
- **B5 (covering-sanity claim too wide): closed by item 2** for both of the points I raised: the `bbox` member, and the widths that read right. The new sentence has a third gap of its own, which is C1.
- **N1: closed.** ADV-2026-12-19-03 item 3 corrects ADV-2026-12-19-01 item 2's premise.
- **N2: closed by item 10.** fixture.rs goes to 250 and the test file to 640. The kernel file and the e2e suite stay at 380 by ADV-2026-12-19-03 item 5.
- **N3: closed by item 11 and ADV-2026-12-19-03 item 6.** The plan node `recover-replay-of-a-filter-step-naming-a-wide-decimal-column` stands at line 10844 of governance/PLAN.yaml.
- **N4: closed by item 10.** The `frontends/shell/package.json` row is at 3.
- **D1: closed by item 3.** `resolve_projection` is at line 978 of engine/src/stream.rs and is called at line 547 of kernel/src/publish/mod.rs. `schema_for_style` is the local at line 557 of that file.
- **D2: closed by item 3.** D-6 now names `admitsMatchKeyType`.
- **D3: closed by item 5.** WD-12 states that `d` is `Decimal256(39, 0)`.
- **D4: closed by item 5.** WU-1 gets the case where the two arms disagree, giving `Some((41, 2))`. My attempt-1 report quotes §2.2: "Where both hold, the logical type's values are taken".
- **D5: not closed in my read.** ADV-2026-12-19-03 item 7 routes it to one ledger line. I did not read the ledger.

**Where the architect's attempt-1 report bears on mine:**
- Its C-1 is my B5.
- Its E-1 is my B1. The advisor took my words, with the architect's placement before `judge_covering`.
- Its E-3 is my B3. The architect proposed withdrawing the claim; the advisor took my test instead.
- Its E-2, the nested pin, is the DM/M16 part of item 5 and also closes my D3.
- Its note on D-6 is my D2.
- Its check 11 on fixture.rs is my N2.
- Its notes on R7p and R3 are item 9.
- Its D-5 gloss is item 3. I did not raise that at attempt 1.

## Correctness: blocking (words only)

**C1. Amendment 1 item 2's §1 sentence and §5 sentence on the sanity level.**

The sentences say a file with no `crs` key that holds such a covering and has no `bbox` member gets "NotChecked with the advisor's reason". That is untrue when the file is opened under a caller's assertion.

The code:
- `open_inner` admits a caller's assertion over a file with no `crs` key (R-C6, lines 453 to 462 of engine/src/dataset.rs).
- An assertion is recorded as `CrsProvenance::Asserted` (lines 492 to 499 of the same file).
- `sanity_check` then returns NotChecked "no format rule was applied…" before it reads the `bbox` member or the covering (lines 1270 to 1281).

How ordinary use reaches it:
- A file with no `crs` key whose `geo.version` is not 1.0.0 or 1.1.0 (line 37 of engine/src/geoparquet.rs) is refused `CrsUndeclared` (line 450 of dataset.rs; lines 573 to 581 of geoparquet.rs).
- The shell's admission panel answers `engine.crs_undeclared` with the CRS form (line 33 of frontends/shell/src/admission/AdmissionPanel.tsx).
- The user asserts, the file opens, and its reason is "no format rule was applied…", not the advisor's text.
- The covering is parsed whatever the version (lines 453 to 456 and 624 of geoparquet.rs).
- Any SKP client may also send an assertion on a first open.

Where it can be seen:
- The shell shows no sanity field: no non-test file under frontends/shell/src reads it.
- describe carries `sanity.reason` on the wire, which is the value Amendment 1 item 4 says changes.
- I judge it to block because the claim is a stated value on the wire that ordinary use reaches. If the advisor reads "observe" as the shell's own screen only, it is a case to record in the sentence's source comment instead.

Exact replacement words are Amendment 2 item 1 below. Each clause checked against the code:
- **"opened without a caller's assertion"**: without one, an absent-key file opens only under a pinned version, with `CrsProvenance::FormatDefault` and a rule (lines 557 to 571 of geoparquet.rs). An unpinned version is refused at line 450 of dataset.rs.
- **"no longer judged from that covering's statistics or sample"**: §2.4's arm is in the match at line 1316 of dataset.rs, before `covering_statistics` (line 1336) and `covering_sample` (line 1372).
- **"no `bbox` member … NotChecked with the advisor's reason"**: line 1291 is not taken, line 1300 finds the covering, and the new arm returns.
- **"carries one … read from that member, as today"**: lines 1291 to 1298.
- **"Opened under a caller's assertion … "no format rule was applied…", as today"**: lines 1270 to 1281, which come before line 1291. This is unchanged by the piece.

## Evidence

None open.

## Documentation (must fix before the merge; does not block)

- **Doc1. Fixture DG's metadata.** "as D39, with `geo.primary_column` naming `d`" leaves out that `GeoMeta::parse` refuses "`geo.columns.{primary_column}` missing, but it is named as the primary column" (lines 388 to 395 of engine/src/geoparquet.rs) before `check_geometry_column` runs. If `columns.d` is missing, WD-13 stays red after the build for the wrong reason. Words: Amendment 2 item 2.
- **Doc2. WD-5's second sentence** (my own attempt-1 words) implies that WD-10 and WD-11 assert the other columns of DI, DC-A and DC-L. They do not:
  - WD-10 asserts only the refusal of DI's open;
  - WD-11 asserts `k` only for (i) and (ii).

  Words: Amendment 2 item 3.

## Amendment proposed (exact text, appended under "Amendments"; my words, none the human's or the advisor's)

````
### Amendment 2

Made after the reviewer's form gate, attempt 2, read at ee6384769716b315c3cc7f0ba56c2427f72a0621; a gate round's findings are its results (round 15 (g)). The words are the reviewer's; none is the human's. No build, run or mutation outcome has been seen; no code exists.

1. (class 5, narrowed by a gate) §1, "The covering", fourth bullet, reads: "A file with no `crs` key holding such a covering, opened without a caller's assertion, is no longer judged from that covering's statistics or sample. Where its `geo` metadata carries no `bbox` member, its sanity level is NotChecked with the advisor's reason; where it carries one, the level is read from that member, as today. Opened under a caller's assertion, its level is NotChecked with "no format rule was applied…", as today." In §5's fifth declared change, "holding such a covering," reads "holding such a covering and opened without a caller's assertion,". Proof: `open_inner` (engine/src/dataset.rs) admits a caller's assertion over a file with no `crs` key (R-C6), and `sanity_check` returns NotChecked with "no format rule was applied…" for `CrsProvenance::Asserted` before it reads the `bbox` member or the covering.

2. (class 4, as Amendment 1 item 5) Fixture DG's `geo` metadata also carries `columns.d`, a copy of D39's `columns.geometry` entry: `GeoMeta::parse` (engine/src/geoparquet.rs) refuses a `primary_column` with no `columns` entry before `check_geometry_column` runs.

3. (class 3) Amendment 1 item 5's WD-5 bullet, second sentence, reads: "DI's open is refused (WD-10); `k` is asserted for DC-N and DC-T by WD-11 (i) and (ii); no row asserts the other columns of DC-A or DC-L."
````

The class labels are proposals; the advisor rules them, as in ADV-2026-12-19-04.

## New sentences checked (21 of 23 hold)

1. **Item 1:** holds.
   - The status line (line 5 of the form) is the draft's.
   - "Closing list" is at line 489 of state/drafts/2026-12-19-wide-decimal-containment-on-main-full-form-architect-markers-filled.md.
   - Pull request 454's merge (d635c1dd6a4953cb2d2d908aa43b6c51e48abb7a) is an ancestor of the span check's commit, a84e6c93 (r-10 F10).
   - 5dab4495 added the form (r-10 F9b).
2. **Item 2, §1 bullet:** does not hold (C1).
3. **Item 2, §5 fifth change:** does not hold (C1). Its FLBA(17), (24) and (32) widths are D39, D57 and D76 (r-10 F7).
4. **Item 2, Proof:** holds. Lines 1291 to 1298 of engine/src/dataset.rs come before the match at line 1316; `covering_statistics` is at line 1336 and the sample at line 1372.
5. **Item 3, D-5 item 1:** holds.
   - `format_semantics` sets `RULE_COORDINATE_AXIS_ORDER` for a pinned, declared CRS whose axis is not x-first (lines 531 to 538 of engine/src/geoparquet.rs).
   - It sets no rule for an x-first one (line 528).
   - An assertion gets no rule (line 1271 of dataset.rs).
6. **Item 3, D-6:** holds.
   - arrow_type is shown verbatim at line 49 of frontends/shell/src/command/fieldCompletion.ts and line 248 of CommandBar.tsx.
   - The only comparison is line 94 of frontends/shell/src/style/StylePanel.tsx, over the projected columns of line 883 of App.tsx.
   - `admitsMatchKeyType` is at line 45 of renderer/style-ts/src/style.ts.
7. **Item 3, D-3 last sentence:** holds.
   - `style_params` compiles over `file_schema()` types (lines 762 to 769 of kernel/src/session_history.rs).
   - Publish compiles over `schema_for_style` (lines 557 to 565 of kernel/src/publish/mod.rs).
   - `admit_match_type` admits Utf8, LargeUtf8 and Utf8View only (lines 231 to 238 of renderer/src/compiled.rs).
8. **Item 3, D-3 fourth bullet and placements:** holds. `Dataset::resolve_projection` is at line 978 of engine/src/stream.rs and is called inside `preflight_pinless_parts` at line 547 of kernel/src/publish/mod.rs.
9. **Item 4, the wire:** holds. These are values, not fields or codes. The filter reason carries the type: run 1's report shows "type is Decimal128(38, 0)" in it.
10. **Item 5, DG / WD-13 / M15:** holds (Doc1 noted).
11. **Item 5, DM / WD-12 / M16:** holds. A struct child is left as DuckDB exports it.
12. **Item 5, WU-1:** holds against §2.2's rule as quoted above. The `DecimalType(scale=…, precision=…)` form is run 3's (r-09 Q5).
13. **Item 5, WU-2:** holds. Pairing by position records `x_1`; pairing by name would rewrite `x`.
14. **Item 5, M9:** holds.
15. **Item 5, M1 / E2E-1:** holds.
16. **Item 5, WD-5:** holds (Doc2 noted).
17. **Item 5, R4 "M1 to M16":** holds. §4 has M1 to M14, and item 5 adds M15 and M16 (r-10 F5).
18. **Item 6:** holds. The statement at line 1804 of engine/src/dataset.rs reads every column's statistics, and the filter keeps only the covering's paths (lines 1825 to 1831).
19. **Item 7:** holds. The line is at line 65 of frontends/shell/src/feature/FeatureTab.tsx.
20. **Item 8:** holds. Item 5 of the design direction is its lines 18 to 21. The form's first bullet says "when known", where the source says "when that is known", so these are labels, as item 8 says.
21. **Item 9:** holds. frontends/shell/src-tauri/Cargo.toml links `spatial-engine` (its lines 66 and 78).
22. **Item 10:** holds.
    - Total 2,032 over 9 files (r-10 F2 and F3).
    - package.json's e2e lines run from 25 to 50, each ends in a comma, and the next line is a `test:` line. The new line therefore needs only its own comma; a 3 ceiling covers it.
23. **Item 11:** holds. The plan node is at line 10844 of governance/PLAN.yaml.

## Mechanical checks

- **Quotations (r-09, exit 0), 18 checks, all PASS:**
  - The amendment is lines 480 to 514 of the form: 35 lines, 8111 bytes, sha256 27df50f01ea7b7bb9cdb760b46708c9a9dcbdf9709bb87a44e654cc542abc70b. It equals ADV-2026-12-19-04's fence byte for byte.
  - ADV-2026-12-19-03's fence is 7850 bytes, sha256 a141d974…, and differs from it only at fence lines 5, 13 and 27.
  - The form at 5dab4495 is a byte prefix of today's file. What follows is one empty line and the amendment.
  - "Fields not shown in this view", "no format rule was applied…", the geometry text, and the `DecimalType` form all match their sources.
  - Items 1, 4, 6, 7 and 8 equal the architect's items except for the labels ADV-04 changed. Item 3 begins with the architect's item 3 whole.
  - ADV-2026-12-19-03 item 8 as quoted in my brief: equal.
  - No byte of the human's or the advisor's was found different.
- **Figures (r-10, exit 1):** 16 PASS and 1 FAIL. The FAIL, F8, is my instrument's fault: it parsed the table header "File" as a fixture. r-10 was not edited. A new check, r-11 (exit 0), passes F8.
- **Paths (r-12, exit 0):** 16 of 16 resolve. `engine/tests/wide_decimal_set_aside.rs` is marked (new) in §7.
- **verify-cites (r-13, exit 0):** "verify:cites PASS — every rooted (in-tree) path:line reference across 5948 file(s) resolves. (310 loose reference(s) advised above.)" None of its lines names the form (grep count 0).
- **verify-quotes (r-14, exit 0):** "verify:quotes PASS — 456 checked, 424 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 988 ruling cites resolved, 0 ruling-cite errors." None of its lines names the form (grep count 0).

## Posture, in so many words

- **(a) docs/09: changes nothing.** The product change is still one engine-authored statement that selects more of the footer's own schema columns, plus a parse of DuckDB's `logical_type` text. Amendment 1 adds tests, a fixture, one package.json test-script line and two runs. There is no grant, socket, network, extension, AI-path or parser change.
- **(b) ADR-019/020: change nothing.** No ticket, origin or session admission is touched; only which columns a batch may carry changes.
- **(c) What the page may call: changes nothing.** No Tauri command, capabilities file or payload shape changes. The package.json line is an e2e script, not a page call. Describe's values change.
- **(d) Reaches integration binaries; list complete.** They are:
  - the shell app (frontends/shell/src-tauri, whose cargo tests item 9 now runs at R3);
  - `slice-host` (kernel/src/main.rs);
  - `publish-bundle` (kernel/src/bin/publish-bundle.rs);
  - kernel/examples/time-open.rs and kernel/examples/verify-bundle.rs;
  - engine/examples/make-fixture.rs;
  - every cargo integration-test binary of engine, kernel and src-tauri.

## Commands, whole, with exit codes

1. `timeout 30 git -C D:/wt/read-main-ee638476 rev-parse HEAD; timeout 30 wc -l D:/wt/read-main-ee638476/governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md; echo rc=$?` — rc=0
2. `timeout 30 wc -l -c D:/wt/read-main-ee638476/state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-architect.md; echo rc=$?` — rc=0
3. `timeout 30 ls -1 D:/wt-data/wd-formgate-1219/r; echo rc=$?` — rc=0
4. `timeout 30 cat > D:/wt-data/wd-formgate-1219/r/r-09-quotes.mjs <<'EOF' … EOF` then `echo rc=$?` — rc=0
5. `timeout 120 node D:/wt-data/wd-formgate-1219/r/r-09-quotes.mjs 2>&1 | head -c 200000 > D:/wt-data/wd-formgate-1219/r/r-09-quotes.out; echo "exit=${PIPESTATUS[0]}"; timeout 30 cat D:/wt-data/wd-formgate-1219/r/r-09-quotes.out` — exit=0
6. `timeout 30 cat > D:/wt-data/wd-formgate-1219/r/r-10-figures.mjs <<'EOF' … EOF` then `echo rc=$?` — rc=0
7. `timeout 120 node D:/wt-data/wd-formgate-1219/r/r-10-figures.mjs 2>&1 | head -c 200000 > D:/wt-data/wd-formgate-1219/r/r-10-figures.out; echo "exit=${PIPESTATUS[0]}"; timeout 30 cat D:/wt-data/wd-formgate-1219/r/r-10-figures.out` — exit=1
8. `timeout 30 cat > D:/wt-data/wd-formgate-1219/r/r-11-fixtures-recheck.mjs <<'EOF' … EOF` then `echo rc=$?` — rc=0
9. `timeout 30 cat > D:/wt-data/wd-formgate-1219/r/r-12-paths.mjs <<'EOF' … EOF` then `echo rc=$?` — rc=0
10. `timeout 120 node D:/wt-data/wd-formgate-1219/r/r-11-fixtures-recheck.mjs 2>&1 | head -c 200000 > D:/wt-data/wd-formgate-1219/r/r-11-fixtures-recheck.out; echo "exit=${PIPESTATUS[0]}"; timeout 30 cat D:/wt-data/wd-formgate-1219/r/r-11-fixtures-recheck.out` — exit=0
11. `timeout 120 node D:/wt-data/wd-formgate-1219/r/r-12-paths.mjs 2>&1 | head -c 200000 > D:/wt-data/wd-formgate-1219/r/r-12-paths.out; echo "exit=${PIPESTATUS[0]}"; timeout 30 cat D:/wt-data/wd-formgate-1219/r/r-12-paths.out` — exit=0
12. `timeout 600 node D:/wt/read-main-ee638476/scripts/plan/verify-cites.mjs 2>&1 | head -c 200000 > D:/wt-data/wd-formgate-1219/r/r-13-verify-cites.out; echo "exit=${PIPESTATUS[0]}"` — exit=0
13. `timeout 30 wc -l -c D:/wt-data/wd-formgate-1219/r/r-13-verify-cites.out; timeout 30 grep -n -i "WIDE-DECIMAL\|^PASS\|^FAIL\|summary\|checked" D:/wt-data/wd-formgate-1219/r/r-13-verify-cites.out | head -20; timeout 30 tail -n 5 D:/wt-data/wd-formgate-1219/r/r-13-verify-cites.out` — the last command (tail) exited 0
14. `timeout 30 grep -c "WIDE-DECIMAL-ABOVE-PRECISION-38" D:/wt-data/wd-formgate-1219/r/r-13-verify-cites.out; echo "grep-rc=$?"` — count 0, grep-rc=1
15. `timeout 600 node D:/wt/read-main-ee638476/scripts/plan/verify-quotes.mjs 2>&1 | head -c 200000 > D:/wt-data/wd-formgate-1219/r/r-14-verify-quotes.out; echo "exit=${PIPESTATUS[0]}"` — moved to the background by the tool after 180 s; its completion notice gave exit code 0
16. `timeout 30 grep -n "wide-decimal" D:/wt/read-main-ee638476/governance/PLAN.yaml | cut -c1-220 | head -20; echo rc=$?` — rc=0
17. `timeout 60 grep -rln "sanity" D:/wt/read-main-ee638476/frontends/shell/src --include=*.tsx --include=*.ts | grep -v "\.test\." | head -20; echo rc=$?` — rc=0
18. `timeout 60 grep -n "sanity" D:/wt/read-main-ee638476/frontends/shell/src/canvas/extent.ts D:/wt/read-main-ee638476/frontends/shell/src/canvas/offsetFrame.ts | cut -c1-260 | head -12; echo rc=$?` — rc=0
19. `timeout 30 sed -n '18,23p' D:/wt/read-main-ee638476/state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md | cut -c1-200; echo rc=$?; timeout 60 grep -rln "b1-close-nul-names-2" D:/wt/read-main-ee638476/state D:/wt/read-main-ee638476/governance | head -5; echo rc=$?` — rc=0, rc=0
20. `timeout 30 wc -l -c D:/wt-data/wd-formgate-1219/r/r-14-verify-quotes.out; timeout 30 tail -n 4 D:/wt-data/wd-formgate-1219/r/r-14-verify-quotes.out | cut -c1-300; timeout 30 grep -c "WIDE-DECIMAL-ABOVE-PRECISION-38" D:/wt-data/wd-formgate-1219/r/r-14-verify-quotes.out; echo "grep-rc=$?"` — count 0, grep-rc=1

Reads with the Read and Grep tools, all in D:/wt/read-main-ee638476:
- the form's lines 1 to 64, 81 to 103, 144 to 180 and 251 to 514;
- the architect's attempt-1 report, whole;
- ADV-2026-12-19-03 and ADV-2026-12-19-04, whole;
- engine/src/dataset.rs: lines 440 to 507, 1257 to 1406, 1795 to 1845 and 2329 to 2377;
- engine/src/geoparquet.rs: lines 378 to 407 and 505 to 592;
- kernel/src/session_history.rs: lines 726 to 775;
- renderer/src/compiled.rs: lines 231 to 245;
- frontends/shell/package.json: lines 46 to 55;
- my own attempt-1 report: lines 470 to 544, and one search;
- searches by symbol in kernel/src/publish/mod.rs, frontends/shell/src, src-tauri/Cargo.toml, the draft, Cargo.lock, state/consults and the AdmissionPanel.

## Files written

All in D:/wt-data/wd-formgate-1219/r: r-09-quotes.mjs, r-09-quotes.out, r-10-figures.mjs, r-10-figures.out, r-11-fixtures-recheck.mjs, r-11-fixtures-recheck.out, r-12-paths.mjs, r-12-paths.out, r-13-verify-cites.out and r-14-verify-quotes.out. Nothing in the checkout was changed and nothing was committed.

## Departures

- verify-quotes was run in the foreground with the 600000 limit, but the tool moved it to the background after 180 s. I waited for its completion notice and then read only my own log.
- r-10's F8 failed on my parse; r-10 was not edited, and a new check, r-11, ran beside it.
- I read part of my own attempt-1 report (lines 470 to 544), which is not on the read list, to state my findings and the §2.2 sentence they quote.

All steps were made whole within the budget.

REPORT PATH: state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-reviewer-2.md

No call was refused.
