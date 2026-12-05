*The reviewer's form gate for the PLAN node `lines-class-budget-measurement`, attempt 1, at main `f4b1f09cb8a3aa4cc52945b50a1cbc2a0acf7dc6` (node:lines-class-budget-measurement@form-gate-reviewer), read only in the detached read checkout D:/wt/read-1205q, on the form as committed with its Revision 1 by ADV-2026-12-05-26 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-26-the-lines-form-may-be-committed-with-changes-op1-the-data-paths-half-op2-a-the-results-amendment-alone.md`), the advisor's ruling under the delegation of 2026-11-13. Its dispatch noted at 2026-12-05T14:41:04Z (the hold note). Filed by the custodian from the agent's final message, received at or before 2026-12-05T14:49:01Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T14:40:58.658Z to 2026-12-05T14:47:51.850Z, 71 on claude-opus-5-5; Bash 70, Read 6 only; 35 Bash calls that the facts script marks as naming the custodian's live checkout by their working folder only (via cwd, the harness's start folder), none by a path, and its final message, which names the live checkout's git folder in its own disclosure that its git read commands read the common git directory; the report names its reads in D:/wt/read-1205q and its scripts in D:/wt-data/lines-fg. This fact goes to the advisor with the report. The amendment text in this report is not applied: the two form gates give differing words for one place of the form (§8 item 5), and parts of both turn on the copy question of ADV-2026-12-05-26 item 5; by ADV-2026-11-27-10 item 2 both go to the advisor before any amendment is committed.*

---

VERDICT: PASS WITH NOTES — main @ f4b1f09cb8a3aa4cc52945b50a1cbc2a0acf7dc6. The form is exactly the draft plus Revision 1 and the custodian's two fills. F10 holds, every byte-copy is equal and every named symbol is found. There are four Documentation findings (D1 to D4) and one point for the advisor (A1). No Correctness or Evidence finding.

Gate: form gate, the reviewer, node lines-class-budget-measurement, attempt 1. Read-only checkout D:/wt/read-1205q, detached at f4b1f09cb8a3aa4cc52945b50a1cbc2a0acf7dc6 (git rev-parse HEAD shows the same; git status --porcelain is empty). Scripts and outputs are in D:/wt-data/lines-fg. TMP and TEMP were set to D:/wt-data/lines-fg/tmp.

## Check 1. Is the revision the ruling's?

**Diff.** Script D:/wt-data/lines-fg/c1-diff.mjs, exit 0, output in c1-diff.out. It takes the draft's four-backtick `markdown` fence (343 lines), compares it line by line (LCS) with the committed form (351 lines, LF, no CR) and lists:

| form line(s) | change | what it is |
|---|---|---|
| header, the Revision 1 line | added | Ruling item 1 ("The header gets a Revision 1") |
| Authority, the new ADV-2026-12-05-26 paragraph plus a blank line | added | **None of the named categories.** It follows from items 2 and 3, but Revision 1's own line does not name it (D3) |
| Authority list, "the files that change" | changed: "with OP2" became "(OP2 (a), ADV-2026-12-05-26 item 3)" | Item 3 in substance. Revision 1's line does not name it (D3) |
| Reuse index | `{{REUSE_LINE}}` filled | The reuse line |
| F3, last bullet | "That is OP1." became the OP1 ruling and the canvas node | Item 2 (named) |
| F7, residency-harness bullet | "OP1." became the canvas node pointer | Item 2 (named) |
| F10 | the "or `kernel/RESULTS.md` under OP2 (b)" clause removed, and the custodian's fact appended | Item 3 (F10's words) and F10's branch fact |
| §1 may-not-claim | last bullet's full stop became a semicolon, and one bullet added on the working canvas | Item 2 (named) |
| §2 item 4 | "(under OP2 (b), only after …)" removed | Item 3 (each clause on the other option) |
| §2 item 5 | the "Under OP2 (b) only: …" sentence removed | Item 3 |
| §2 item 6 | the OP2 (b) bullet replaced by "`kernel/RESULTS.md` is not among the files …" | Item 3 (named) |
| §5 Declared unchanged | "(and under OP2 (b), …)" removed | Item 3 |
| §6, three bullets after the run facts | added | Item 4 (named) |
| §7 size budget | second-file clause removed | Item 3 (named) |
| §7 estimate | the OP2 (b) sentence removed | Item 3 |
| §8 item 7 | replaced by "Any change to `kernel/RESULTS.md` …" | Item 3 (named) |
| §9 architect | the copy bullet added | Item 5 (named) |

No change falls outside the ruling and the two fills. Two changes (the Authority rows) are not named in Revision 1's own line.

**Ruling items 2 to 5.** Script c1-items.mjs, exit 1. Its one FAIL was a false positive: the regex hit the Revision 1 header line, which names both F10 and RESULTS.md. Script c1-f10.mjs re-ran that check on the F10 bullet alone, exit 0.
- **Item 2:** OP1 is ruled in F3's last bullet, which names the canvas node "with no slot" carrying "this item's facts by reference". §1 has the working-canvas may-not-claim bullet. Both present.
- **Item 3:** "Under OP2 (b)" occurs 0 times (case-insensitive), and "OP2 (b)" occurs 0 times. §7 does not name RESULTS.md, and its budget reads "over at most 1 file." The F10 bullet has no RESULTS.md words. §2 item 6 has "not among the files". §8 item 7 blocks any change to it.
- **Item 4:** each of the three additions (five phrases checked) occurs exactly once in §6 and once in the whole form.
- **Item 5:** the copy bullet is inside §9's Architect list.

## Check 2. Do the custodian's facts hold at f4b1f09c?

**Placeholders.** Command `grep -o '{{[A-Z_0-9]*}}' … | sort | uniq -c`, exit 0. Found: D_FREE_MB_AT_RUN ×3, D_FREE_MB ×3, FIXTURE_SHA256 ×2, TARGET_DIR ×1, TARGET_GB_EST ×1, WORKTREE ×3. These are exactly the six allowed, and no other `{{` remains.

**F10.**
- `git branch -r --no-merged f4b1f09c…` exits 0 and gives 48 branches, with no origin/HEAD among them.
- Script c2-branches.sh, exit 0, output in c2-branches-check.out. For each branch it runs `git log f4b1f09c..<b> -- kernel/tests/lines_budgets.rs` and `git diff --name-only f4b1f09c...<b> -- …`. Result: branches=48, changing=0. The path is absent at f4b1f09c. Twelve branches drew "multiple merge bases" warnings on the three-dot diff, and the log check covers those branches' own commits.
- At 3415abbc the same listing gives 49. The extra one is origin/main, which now points at f4b1f09c. The other 48 are the identical set (diff of the two lists, exit 1, the only line being origin/main).
- F10's figure (48 branches, none changing the path) holds. The refs read are those in the shared common git directory as they stand now.

**Reuse line.** The form states it as the custodian's fill ("the custodian ran `node tools/reuse.mjs` in the read-only reuse clone at 89bbac37…, … the custodian's line, carried byte for byte"). It names the tool and the three queries, each with its exit code 1 and its printed output. Not rerun.

**PLAN nodes** (awk read of governance/PLAN.yaml):
- lines-class-budget-measurement: `gate: governance/forms/kernel/LINES-CLASS-BUDGET-MEASUREMENT-PREREGISTRATION.md`. Its summary says "This node is the data path's half" (item 2's one line).
- lines-class-canvas-measurement: `status: proposed`, `order: null`, `gate: none`, `budget_minutes: 0`. Its summary has "no slot, not placed" and "It carries F3's facts by reference (… section 0, F3)". This matches Revision 1.

**Triggers** (`on:` blocks read by awk, plus job headers by grep). For a pull request that changes only kernel/tests/lines_budgets.rs:
- These run: Governance CI (`**/*.rs`), Product CI — Rust (`kernel/**`, three matrix entries), rust-fmt.yml (`**/*.rs`), **Product CI — shell** (`kernel/**`; jobs `shell` and `tauri-build`, with no job-level `if`), dco.yml, exposure-scan.yml and ported-notices.yml (every pull request).
- These do not run: Product CI — bundle viewer, the two spike workflows, pages.yml (push to main only) and release-artifacts.yml.
- `verify-mutation` is in no workflow (grep finds nothing). That §6 sentence is true.
- §2 item 2's "three of Product CI — Rust's entries" is true (windows-2022, ubuntu-24.04, macos-latest).
- §6's CI sentence and §9's suites line leave out Product CI — shell (D1).

## Check 3. Byte-copies

Script c3-quotes.mjs, exit 0, output in c3-quotes.out. Context script c3-context.mjs, exit 0. All are equal at f4b1f09c:
1. Authority block, 10 whole lines: ADV-2026-12-05-21, item 1 sub-points. **Equal**, including indentation.
2. Origin, "(A) No measurement (Recommended)": state/directives/2026-10-07-round-63-and-64-rulings.md, the answer after OPEN-4. **Equal.**
3. Origin block: governance/forms/engine/GEOMETRY-LINES-PREREGISTRATION.md, Amendment 1, item 5. **Equal**, whole line.
4. F1 row: docs/08_Testing.md, Benchmark matrix. **Equal**, whole line.
5. F1 sentence ("Feature count alone …"): docs/08, Benchmark matrix. **Equal.**
6. F2 title: governance/PLAN.yaml, the node's title. **Equal.**
7. F3 constant: frontends/shell/src/canvas/limits.ts, `MAX_RESIDENT_VERTICES`. **Equal**, whole line.
8. F9 block: ADV-2026-12-05-20, item 2's third bullet. **Equal**, whole line, and it is the third bullet.
9. F9 sentence ("Budgets are tested on fixed reference hardware profiles …"): docs/08, Performance budgets. **Equal.**
10. §1's four spans (vsync sub-line, first pixels, VRAM, cold open): docs/08, Performance budgets. **Each equal.**

The reuse line's printed outputs could not be resolved, because their source is the reuse clone and was not read.

## Check 4. Mechanics

**§7 counting command.** Script c4-count.sh, exit 0. It ran the command as written, with merge-base 3415abbc and head f4b1f09c. Unfiltered, the commit touches 7 files, all records. Filtered, nothing is listed, so the pathspecs are well formed and exclude what they name. `<merge-base>...<head>` with the merge base on the left is equivalent to the merge-base diff. "Estimate" and "at most 1,300 … over at most 1 file" are stated as an estimate and a cap. The form commit changed no code.

**Paths.** Script c4-paths.mjs, exit 1. Every full path the form names exists, except `kernel/tests/lines_budgets.rs`, which is declared new. The two "ABSENT" lines are the short names `lines_budgets.rs` and `rust-fmt.yml`, not paths; `.github/workflows/rust-fmt.yml` exists. The directives cited by number only (ADV-2026-12-05-10, -17, -20) exist under state/directives.

**Symbols.** Script c4-symbols.mjs, exit 1, output in c4-symbols.out: 77 found.
- Its three "not found" lines were resolved by grep.
  - The resident bound is written with qualified names: `spatial_data_plane::MAX_INFLIGHT_BATCHES + 1) * spatial_data_plane::MAX_FRAME_BYTES` in slice_budgets.rs.
  - `Catalog::open` is `Catalog`'s `pub fn open` in kernel/src/lib.rs, called as `catalog.open(DATASET, path, None)` in `host`.
  - `geometry_encoding` is absent from slice_budgets.rs, as §1's Seams says.
- All §0 and §2 symbols are found. That includes the private `SplitMix64` in fixture.rs ("not public" is true), the `FixtureSpec` default seed 0x5EED_2056_0000_0002, `chunk` 4_096, `row_group_rows` 1_048_576, SNAPPY, `E_LO` and `N_LO`, `encode_linestring`, `RowsWithBounds`, `GeometryEncoding::LineString`, `Dataset::geometry_encoding`, and the slice harness's constants and functions.

**Code drift.** `git diff --stat 81e75924..f4b1f09c -- kernel engine protocol frontends/shell/src docs .github` is empty, so the draft's base and the form's commit have the same code.

**Path-colon-digit cites.** None (c4-paths.mjs: 0 hits for either pattern).

**§8 items.** Each can be checked:
- items 1, 2, 3 (the spec part), 7, 8 and 13: by diff or git log;
- items 3 (H5), 10 and 11: by the log and the run facts;
- items 4, 5, 6, 9 and 12: by reading.

None is uncheckable. Item 5's wording reads against H11 on its face (D2).

## Check 5. §2 item 1, the copy

Sources in kernel/tests/slice_budgets.rs (1153 lines), each found:
- the module doc (`//!`);
- `RECV_DEADLINE`, `DATASET`, `CANCEL_TRIALS`, `STREAM_RUNS`, `SELECTIVITY_RUNS`, `MEMORY_SAMPLE_MS`, `TRACE_POLL`, and the canary's `CANARY_ITERS_SHORT` and `CANARY_ITERS_LONG`;
- the five warm opens (`for _ in 0..5`, `Dataset::open`);
- cancellation cases "mid" and "before-first-batch", with `start_trace` labelled `slice-budgets-cancel-{case}-{trial}`;
- the stream runs and memory;
- the selectivity block (`cols`, `extent = cols * 40.0`, "quarter-extent", "one-sixty-fourth-extent");
- the four canary points and `from_secs(20)`;
- the artifact fields `kind`, `harness`, `command`, `verdict_note`, `hardware_profile`, `canary`, `dataset_class` (with `docs_08_row`), `cancellation` and `free_disk_bytes`;
- the gates `misses` and `not_scored`, the REGRESSION and NOT SCORED strings, and the resident bound;
- `refuse_debug`, `hardware_profile`, `json_escape`, `connect`, `params`, `start`, `grant`, `cancel`, `Collected`, `drain`, `rows_in`, `host`, `evidence_dir`, `procmem` (both arms, `cfg(windows)` and `cfg(not(windows))`) and `MemorySampler`;
- `free_bytes_on_c`, which H9 replaces.

`"not_measured"` does not exist in the source; H11 declares it new.

Top-level items in the source that no H item names: `canary_ms`, `Canary`, `pct` (named only in §8 item 2), `sorted`, `summary`, `json_f64s`, `json_u64s`, `json_opt`, `json_opt_f64s`, `TracedCancel`, `start_trace`, `read_traced_cancel` and `case_scores`. The last four are named in F4 but not in H7. See D4. Whether the copy is right was not judged.

## Findings

No Correctness, Evidence or Architecture finding. Each finding below is Documentation, words only, and must be fixed before the merge. D1, D2 and D4 should also be fixed before code, because §2 item 4 puts a gate correction to §2 or §6 before dispatch. None is the human's wording, so the custodian applies these words with no re-gate and lists them. The fix is one §10 amendment, with the custodian choosing its number after the architect's. Each Old below was found exactly once by D:/wt-data/lines-fg/f-olds.mjs, exit 0.

**D1 (Documentation, before code).**
- §6's CI bullet and §9's suites line leave out Product CI — shell. That workflow runs on this pull request: its `pull_request` paths include `kernel/**`, and it has jobs `shell` and `tauri-build`.
- This is the same gap the slice-budgets form corrected in its Amendment 1, item 5. §6 relies on "the slice-budgets form's F7", whose shell sentence that amendment superseded.

**D2 (Documentation, before code).** §8 item 5 blocks "A `docs/08` row … in the code, the artifact". H11 requires the artifact's `"docs_08_row"` naming the Lines row, and the slice harness carries the same field ("docs_08_row": "Polygons — 100k features / 10M vertices"). A build gate reading item 5 literally would block H11.

**D3 (Documentation, before merge).**
- Revision 1's line does not name two of the committed changes: the Authority paragraph on ADV-2026-12-05-26, and the Authority list's "files that change" row.
- §7's "This form is about 420 lines." does not match the form, which was 351 lines at f4b1f09c (wc -l).

**D4 (Documentation, before code).** §2 item 1 binds "copied" pieces to be byte-identical, and the build gate diffs "each copied piece". Thirteen helpers the harness needs are named by no H item (check 5), so a build gate cannot tell whether they are bound.

**Amendment text (whole):**

### Amendment <n> — the reviewer's form gate, attempt 1, at f4b1f09c; before dispatch, no build, no run, no outcome seen; words only. No prediction, invalidator, bound or budget changes.

1. §6, the CI bullet. "so do Product CI — Rust and `rust-fmt.yml`, as the slice-budgets form's F7 reads their triggers. Not re-read here; I1 covers it at dispatch." is replaced by "so do Product CI — Rust, Product CI — shell (its `pull_request` paths include `kernel/**`; jobs `shell` and `tauri-build`) and `rust-fmt.yml`, and `dco.yml`, `exposure-scan.yml` and `ported-notices.yml` run on every pull request, by their `on:` blocks at f4b1f09c. The viewer workflow does not run."
2. §9, the suites line. "§6's worker runs at A, the custodian's run facts, and Governance CI and Product CI — Rust at the head." is replaced by "§6's worker runs at A, the custodian's run facts, and Governance CI, Product CI — Rust and Product CI — shell at the head."
3. §8 item 5. "5. A `docs/08` row, a verdict on one, or a performance claim, in the code, the artifact, the Results amendment, `kernel/RESULTS.md` or the PR body." is replaced by "5. A new or changed `docs/08` row, a verdict on any `docs/08` row, or a performance claim, in the code, the artifact, the Results amendment, `kernel/RESULTS.md` or the PR body. H11's `\"docs_08_row\"` field, which names the row the fixture is built to, is not such a row."
4. §2 item 1, H13. "`procmem` with both of its `cfg` arms, and `MemorySampler`: all copied," is replaced by "`procmem` with both of its `cfg` arms, `MemorySampler`, `pct`, `sorted`, `summary`, `json_f64s`, `json_u64s`, `json_opt`, `json_opt_f64s`, `canary_ms`, `Canary`, `TracedCancel`, `start_trace` (its label as H7 gives it), `read_traced_cancel` and `case_scores`: all copied,"
5. Record. Revision 1 also added the Authority paragraph on ADV-2026-12-05-26 and changed the Authority list's row "the files that change: §2 item 5, with OP2;" to its committed words, both under that ruling's items 2 and 3. §7's "This form is about 420 lines." reads 351 lines at f4b1f09c (wc -l); the budget line is not edited.

Superseded index: §6's CI sentence (item 1); §9's suites line (item 2); §8 item 5 (item 3); H13's list (item 4); §7's form-size estimate (item 5).

**Clause check of these words against the code at f4b1f09c:**
- Item 1: the trigger paths and job names are as quoted from product-ci-shell.yml's `on:` block and its jobs `shell` (windows-2022) and `tauri-build`. dco, exposure-scan and ported-notices have `pull_request` with no paths. The viewer's paths do not match kernel/tests.
- Item 3: the field is in slice_budgets.rs's artifact template, and H11 keeps it.
- Item 4: each name is a top-level item of slice_budgets.rs (fn, struct or const by grep). `start_trace`'s label is the H7 change.
- Item 5: 351 by wc -l.

Nothing here needs timing, a dev-only switch or an instrumented build.

**A1 (to the advisor; no choice made here).** The node lines-class-budget-measurement keeps its title "Measure docs/08's Lines class … for the working canvas, once lines are drawn". ADV-2026-12-05-26 item 2 says that while the canvas node is open, no record says the Lines class is measured for the working canvas. The question is whether the title, read beside a later `done` status, is such a record. F2 quotes that title verbatim, so changing it affects F2's quote as a historical pin. This needs a ruling.

## Files read
- governance/forms/kernel/LINES-CLASS-BUDGET-MEASUREMENT-PREREGISTRATION.md (whole)
- state/drafts/2026-12-05-lines-class-budget-measurement-form-lead-data-draft.md (whole)
- ADV-2026-12-05-26, -21 and -20 under state/directives (whole)
- state/directives/2026-10-07-round-63-and-64-rulings.md (by grep context)
- governance/forms/engine/GEOMETRY-LINES-PREREGISTRATION.md (by script, the Amendment 1 item 5 line and its heading)
- docs/08_Testing.md (by script, spans and their headings)
- frontends/shell/src/canvas/limits.ts (by script)
- governance/PLAN.yaml (the two nodes)
- .github/workflows/*: each `on:` block, plus job headers of the shell, Rust, governance and fmt workflows
- kernel/tests/slice_budgets.rs: by grep, plus host, evidence_dir and free_bytes_on_c, the module head, and start_trace
- engine/src/fixture.rs, engine/src/geoarrow.rs, engine/src/dataset.rs, engine/src/lib.rs, kernel/Cargo.toml and kernel/src/lib.rs (by grep for symbols)
- governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md: F7, §8 item 5, Amendment 1 items, and amendment headings
- the amendment headings of governance/forms/kernel/SLICE-BUDGETS-VERDICT-SECTION-PREREGISTRATION.md
- docs/PREREGISTRATION-TEMPLATE.md: the amendment classes

Disclosure: git read commands in the checkout read its common git directory, which is C:/dev/spatial-ide/.git. The brief's ordered git checks need this. No file under C:/dev/spatial-ide was opened otherwise.

## Scripts (D:/wt-data/lines-fg)
c1-diff.mjs, c1-items.mjs, c1-f10.mjs, c2-branches.sh, c3-quotes.mjs, c3-context.mjs, c4-paths.mjs, c4-symbols.mjs, c4-count.sh and f-olds.mjs. Their outputs are the *.out files beside them. Nothing was written in the checkout.

## Disk at start (df -m)
C: 486679 total, 436118 used, 50562 available (90%). D: 476923 total, 416212 used, 60712 available (88%).

REPORT PATH: state/consults/gates/2026-12-05-lines-class-budget-measurement-form-gate-reviewer.md

No call was refused.
