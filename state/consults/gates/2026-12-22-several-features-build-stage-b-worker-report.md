SF BUILD B: STOPPED at step 5 (commit 1 needs the suite to pass whole): E-SF-WHEEL cannot reach its own precondition at either window size, and the fix is a choice the form and brief leave open.

Nothing is committed or pushed. HEAD is still dcd48ac26 (stage A). Uncommitted in D:/wt/sf-build-1222:
- KNOWN-LIMITATIONS.md
- QUICKSTART.md
- docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md
- frontends/shell/MANUAL-WALKTHROUGH.md
- frontends/shell/e2e/several-features.mjs
- frontends/shell/src/canvas/PICKING.md
- frontends/shell/src/canvas/WorkingCanvas.tsx
- kernel/tests/manual_walkthrough_fixtures.rs
No app is left running and ports 9223 and 5180 are free. Floor check: /c above floor, /d above floor.

**Why stopped**
- E-SF-WHEEL fails at both sizes. Log: D:/wt-data/sf-build-1222/wb/b-20-suite.log.
- Message at 1280x801: "the list of 20 does not scroll at 1280 x 801 (scroll height 562, client height 562)".
- Message at 1600x900: "the list of 20 does not scroll at 1600 x 900 (scroll height 562, client height 562)".
- The canvas is 713 and 812 px high at those sizes. The 20-item list takes 562 px and fits inside it, so the wheel has nothing to scroll.
- Passing needs one of three changes: taller list items, a smaller map, or different window sizes. Each is a design or form choice, so I did not choose.
- The WHEEL mutation (`pointer-events: none` on the list) cannot be observed turning a green step red, because the step is red already. Mutations red as named: 0 of 9 observed, and none were started.

**Run results**
- Fixtures: 7 of 7 generated twice; hashes equal twice: yes (b-03-hashes-1.txt equals b-05-hashes-2.txt; `HASHES-EQUAL-TWICE` is in b-04-fixtures.log).
- Typecheck exit 0 and unit tests exit 0 (146 files, 1811 passed, 1 expected fail), logs b-09-typecheck.log and b-09-unit.log.
- Last whole suite, b-20-suite.log: "16 of 18 steps passed" at both sizes. Only E-SF-WHEEL is red, at 1280x801 and 1600x900.
- Earlier whole runs: b-10 0 of 18, b-12 11 of 18, b-14 14 of 18.
- No warm-up was needed; every run attached at the first launch.

**My own driver corrections (4 rounds, all in e2e/several-features.mjs)**
1. The drawing-buffer wait now runs after a file opens. The canvas hook does not exist before the first open, so `capturePixels` was missing.
2. The list-button match is now `^id N( @|$)` because the button text is `id N @ (x, y)`. In E-SF-ALL-SAME the pointer is now aimed at the pixel that reads, because a 0.5 px offset at the fit view grew under the wheel. I also added a diagnostic line on a null hover.
3. E-SF-CLOSE re-opens the file after the wheel step. After a wheel, `e2eSetViewState` no longer moved the picked view.
4. E-SF-CLOSE also re-opens the file after the pan, for the same reason.
Possible product finding for the custodian: after a wheel or drag, the controller keeps its own view and `e2eSetViewState` does not move it. I have not verified that this is a product defect.

**Departures and open points**
- `severalFeaturesCost` is typed by a module augmentation in WorkingCanvas.tsx, not by editing e2e-test-surface.ts, which is outside the section 7 table. Its only intended caller is `e2e/several-features.mjs --cost`; the caller grep is not run yet.
- Section 7 will be over budget. kernel/tests/manual_walkthrough_fixtures.rs is +217 lines against a row of 140. The product code is over the 15% line: stage A's 708 against 640, plus my 60 in WorkingCanvas.tsx. That is a class 8 row for the custodian, not a stop.
- The cost option has never been run. The `--cost --warmup 2 --trials 3` run, the three tester-owned commands and the hold lines are all still to do.
- Documents are drafted but not committed or checked: ADR-028 Amendment 5 is appended byte-exact (4074 bytes, sha256 2e8af781d150e4d413dc1ec9330de00e1e663786603817de33b9e6c2455e0751), after one empty line, with no trailing line break. The KNOWN-LIMITATIONS items 36, 38 and 52 and the new item 106 carry DRAFT comments for the advisor to rule. Item 60 is untouched. QUICKSTART, the walkthrough notes under Parts P and T, a new Part AM and PICKING.md are also written.
- The unchecked steps: verify-cites, verify-quotes, verify-test-claims, verify-mutation, the numstat against section 7 and the section 8 sights. Of the four pre-gate classes only the interface seam is checked, and the unit tests and typecheck ran only once. The generators' RECORDED MUTATION comments are placeholders ("Not yet observed").

**Model and handoffs**
- I ran as claude-sonnet-5-5 with no override.
- I received one context handoff (a compaction summary) and produced none.

**Needed from the custodian:** a ruling on E-SF-WHEEL, or leave to change the list's item height or the window sizes. Then resume from this uncommitted state: commit 1, the nine mutations, the documents commit, the final checks and the push all remain.

REPORT PATH: state/consults/gates/2026-12-22-several-features-build-stage-b-worker-report.md
No call was refused. No output named the audit log.

---

The custodian's note, not the worker's words: filed on 2026-12-22 as it arrived (5008 bytes, sha256 e589a4c508df5c5670eba0c1bdebac60f9bb1d4791b9aed857fa08f99aa874e4). A stop at step 5; nothing of stage B is committed. The stop went to the advisor at once. The worker's possible product finding was read by the custodian: the test hook hands deck a value equal to the last one, and deck ignores it; the product's own fit carries a counter for this case.
