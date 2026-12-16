COVERING AMENDMENT 1, ARCHITECT GATE: PASS WITH NOTES — P0-D is a test-only diagnostic run inside ADV-2026-12-16-37 items 2 to 4 that changes no tracked code; its predictions follow from the reading; the findings are record and brief fixes; read at f765ab6ea4e25deab4cef923741c2a6ce59644d3; changes 12; inside ADV-2026-12-16-37 yes; diagnosis only yes; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none; findings 6, of which before the run 2

Reviewed: detached checkout D:/wt/read-1216zl @ f765ab6ea4e25deab4cef923741c2a6ce59644d3. Verdict mapped onto AUTONOMY §22: Correctness closed, Evidence closed, Documentation 6 findings, each must-fix.

**Check 1. What the amendment changes** (its own order; the section each one changes)
1. §3: adds P0-D, one diagnostic run by a tester. This is ADV-2026-12-16-34 item 4, bullet 2. Inside the ruling.
2. §3, the test: new functions appended to the untracked test, with the hashed bytes kept as the file's prefix and the prefix shown by script. This is ADV-2026-12-16-37 item 2, and the exception it makes to -34 item 7. The P0 report records what the script needs: 56545 bytes and sha256 d4175c45….
3. §3, the files: N, E and E-P, already written, opened read-only, none written. Inside -34 item 7. Those are three of the sixteen files the P0 report lists.
4. §3, the areas: one q2 area per file. I checked each against a printed P0-3 line in the P0 report (the N, E and E-P q2 lines). The values match, and so do the step-on results.
5. §3: outputs (a) plan, (b) footers and (c) results, on `spatial_engine::fixture::configured_connection`. This is -34 item 4. The extra output is the plans with the step off.
6. §3: a second, fresh connection with the statistics step off. This is -34 item 4 ("if the bundled DuckDB has such a setting") and -37 item 4's last sentence.
7. New, P0-D's own: predictions per file under the account and under H-2 (item 2). It changes no row of §3's table.
8. New: one stop. Step-off results that match neither line go to the advisor and nothing more runs.
9. §6: reuses the P0-B and P0-R bounds (30 and 10 minutes) and raises neither. §6 allows no raise without the advisor.
10. Writes: new names under D:/wt-data/covp0-1216 only, and the build writes P0's target folder. This is -37 item 3. The P0 report names that folder as D:/wt-targets/covp0.
11. Nothing of the files -34 item 7 keeps changes except the append. This is -34 item 7 with -37 item 2. Also: the first failure or refusal stops the run.
12. §3, P0-3: E-MP, E-R3 and E-MPt join P0-3's file list at its next run, not at P0-D. This is -34 item 6, bullet 2. The file names match the P0 report's FILE lines.
Nothing else of the worktree, the sixteen files or the logs is changed. I compared the italic note's claim (lines 96 to 138 of the reading, byte-copied) by reading only: the two texts are identical. I did not recompute the 4478-byte hash, because this brief runs nothing.

**Check 2. The setting for diagnosis only**
- What it does, by reading: `SET disabled_optimizers = 'statistics_propagation'` turns off DuckDB's statistics-propagation optimizer for the database it is set on.
- Reach: `configured_connection` (engine/src/fixture.rs) calls `Connection::open_in_memory()` and then `pool::configure_connection`. So each call has its own in-memory database, and the database-global setting reaches only P0-D's second connection. That function is test support behind `#[cfg(feature = "fixture")]` (engine/src/lib.rs).
- Product code: a Grep over the checkout, `state/` excluded, finds `disabled_optimizers` only in the form. No product path, pool connection or tracked test sets it. The amendment adds no tracked code, so the product's code is unchanged.
- "For diagnosis only" is true in so many words.
- Not verified here: that DuckDB calls it a debug setting, and the setting's name and value. Both rest on DuckDB source outside this checkout. If either is wrong, the SET fails and item 3's first-failure stop applies.

**Check 3. Predictions and stops, against the reading**
- **N, footers:** the account's values match the reading's N footer line. A NaN or unset minimum or maximum refutes the account. The amendment states no consequence (F3).
- **N, plans with the step on:** no scan filter for today (`PropagateTableFilter` erases it); no FILTER for the term (the today branch folds to TRUE, so the OR is TRUE); keep-alone is an empty result. This follows from the reading's Part 1 for N. A scan filter on today, or a FILTER on the term, refutes it. No stated consequence (F3).
- **N, results with the step off:** account [0], [0, 1], [1]. This is the reading's row-by-row result for N at q2 and for keep-alone. H-2's line [0, 1], [0, 1], [] equals the step-on results the P0 report printed. The two lines differ, so the run tells them apart.
- **E and E-P, footers:** they follow from the stored rows: NaN left out, and one NULL struct giving a null count of 1. Refuter: not stated (F3).
- **E, plans:** "ConstantOrNull form (display name not read)" is a weak prediction that a reader cannot hold the plan to. The results (c) are what tell the accounts apart.
- **E and E-P, results with the step off:** account [0], [0], []; H-2 [0], [0, 2], []. Both follow from the reading's E and E-P lines.
- **Stops:** only results that match neither line go to the advisor. These outcomes have no stated consequence in the amendment: a result on H-2's line, for any file, which refutes the account; a footer or plan refutation; and step-on results that differ from P0-3's printed lines. ADV-2026-12-16-37 item 6 still governs all of them: the draft for the term is put aside and the matter goes to the advisor. F3 asks for that before the run.
- **H-2:** still measured as -37 item 1 keeps it. R0 in §3 is untouched by the amendment. What the amendment labels "H-2" is H-2 taken as the only cause of the results; P0-D does not measure pruning (F6).

**Check 4. Against the rest of the form**
- One sentence is made untrue: the "None." under "## Amendments" (F1).
- Not observed: the header's rule that an amendment made after an outcome was seen says so in its first line (F2).
- Nothing else above is made untrue. §0's H-1 ("nothing showed it") holds until P0-D runs, and §5's declared gaps stand.
- No claim is outside §1's may-claim list. There is no word of duration, rate or performance. The timeouts are bounds, not claims (docs/08; §8 item 15).

**Check 5. The constitution**
- Nothing in it is contradicted by docs/01, docs/05, docs/09 or an ADR (the amendment names no ADR).
- CRS: no conversion, no transform. `enable_geoparquet_conversion=false` stays in force through `configure_connection` (docs/01, derived rule "CRS is a type"; docs/05 CRS engine).
- JSON: none on a data path. EXPLAIN and `parquet_metadata` are diagnostic text in an untracked test.
- Extensions: autoload and autoinstall stay off, and `parquet` is compiled in (docs/09, Predicate admission).

**Check 6. Posture**
Posture (a): changes nothing — what docs/09 covers is untouched: a test-only in-memory database, no network, no extension fetch, no grant, no tracked code.
Posture (b): changes nothing — no ticket, consumer admission, token, origin or CSP change (ADR-019, ADR-020).
Posture (c): changes nothing — no command, no file under capabilities/, and no IPC payload changes.
Posture (d): reaches none — no tracked integration binary is changed or run, and the engine library is unchanged. The run builds and runs only its own untracked binary, `--test covering_value_p0`, whose appended functions are the change.

**Findings**
F1. Form, §Amendments, its first line. Documentation. "None." is untrue now that Record lines 1 and 2 and Amendment 1 follow it. The form is append-only, so the fix is a record line. Does not block the run. Old, byte-copied and found once as a line in the form: `None.`

F2. Form, Amendment 1, first line. Documentation. The form's header requires that an amendment made after any outcome was seen says so in its first line. Amendment 1 was made after P0's outcome, and its step-on (c) predictions restate results already seen. The fix is a record line, not an edit. Does not block the run. Old, found once in the form: `### Amendment 1 (draft, lead-data; ADV-2026-12-16-34 item 4; in force only after the advisor's ruling and the architect's gate)`

F3. Form, Amendment 1 item 2, its last bullet. Documentation, before the run. Only results that match neither line are routed to the advisor. These are left with no stated consequence: an account-refuting result on H-2's line, for any one file; a footer or plan refutation; and step-on (c) results that differ from P0-3's printed lines. ADV-2026-12-16-37 item 6 governs them. The tester's brief, or a record line, must carry it before the run so that a refutation is not read as a pass. Does not block the gate. Old, found once in the form: `Results with the step off that match neither line refute both accounts. The report then goes to the advisor, and no further run is made.`

F4. Form, Amendment 1 item 3, its third bullet. Documentation. "item 7" has no ruling id (it is ADV-2026-12-16-34 item 7). The second bullet's "Writes go only to new names under D:/wt-data/covp0-1216" is also stated as absolute, while the append writes into D:/wt/covp0. The record should name the ruling. Does not block the run. Old, found once in the form: `No file of item 7 is removed or changed, except the append to the test that item 1 states.`

F5. Form, Amendment 1 item 1, output (b). Documentation, before the run. The spelling of `path_in_schema` for the struct members is not verified at this checkout. A filter that selects zero rows could be misread as "unset", which item 2 counts as refuting the account. The tester's brief should do three things before the run. First, treat zero rows for a member as a failure, or print every row unfiltered. Second, re-hash the sixteen files after the run against the P0 report's FILE lines, under §3's opening sentence. Third, record HEAD and `git status --porcelain` at the end. Does not block the gate. Old, found once in the form: `(b) the footer statistics: every row of SELECT row_group_id, path_in_schema, stats_min, stats_max, stats_min_value, stats_max_value, stats_null_count FROM parquet_metadata(?) for the paths of bbox.xmin, bbox.xmax, bbox.ymin and bbox.ymax, printed whole.`

F6. Form, Amendment 1 item 2, its first line. Documentation. "Under H-2" means H-2 taken as the only cause. H-2 as stated in §0 is about pruning, which P0-D does not measure. P0-D's record must not call H-2 confirmed or refuted as to pruning: it stays R0's (-37 item 1). Does not block the run. Old, found once in the form: `2. What each output shows, under the advisor's account and under H-2.`

Not recomputed, because this brief runs nothing: the italic note's sha256 5f51c6ba… and Record line 2's sha256 15ef4a14…. I compared Record line 2's quote of ADV-2026-12-16-37 item 5 by reading: it matches the ruling's text byte for byte. I did not read ADV-2026-12-16-03 or ADV-2026-12-16-14 beyond their file names, because the amendment cites neither. Of ADV-2026-12-16-09 I read only its item lines.

**Files read** (all under D:/wt/read-1216zl)
- governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md (whole)
- state/consults/2026-12-16-covering-value-fault-p0-printed-lines-lead-data-reading.md (whole)
- state/consults/2026-12-16-covering-value-fault-p0-and-r0-tester-report.md (by Grep: run facts, FILE lines, P0-3 lines)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-37-covering-reading-taken-a-and-b-yes-amendment-1-as-written-part-2-to-the-record-the-term-drafted-now.md (whole)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-34-the-covering-p0-stop-stands-the-term-does-not-keep-the-rule-lead-data-reads-then-one-diagnostic-run.md (whole)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-09-the-covering-redraft-stands-with-changes-no-skip-the-rule-narrowed-to-null-or-empty-geometry.md (its item lines, by Grep)
- state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-16-the-hung-engine-run-observed-three-times-the-checks-reading-stands-a-fresh-twin-worker.md (by Grep, for posture (d))
- engine/src/fixture.rs (`configured_connection`)
- engine/src/pool.rs (`CONFIGURE_SQL`, `configure_connection`, `apply_configuration`)
- engine/src/lib.rs (the `fixture` module gate)
- engine/Cargo.toml, kernel/Cargo.toml and frontends/shell/src-tauri/Cargo.toml (by Grep for `fixture`)
- docs/01_Principles.md (whole)
- docs/09_Security_and_Privacy.md (by Grep)
- docs/05_Data_Engine.md (by Grep)

REPORT PATH: state/consults/gates/2026-12-16-covering-value-fault-rows-left-out-of-a-query-with-an-area-amendment-1-gate-architect.md

No call was refused.
