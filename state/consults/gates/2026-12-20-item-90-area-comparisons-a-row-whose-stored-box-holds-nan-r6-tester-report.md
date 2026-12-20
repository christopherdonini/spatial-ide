ITEM 90 R6: STOPPED at step 7: the head's fmt check exited 1 on the harness (predicted 0); nothing committed or published

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5, from the environment note). No override and no context handoff. Usage figures are not at hand. The report-path file was not written, since the final message is the report.

WHY I STOPPED
- `cargo +1.100.0 fmt --all --manifest-path D:/wt/i90-build-1220/Cargo.toml -- --check` exited 1 (output in D:/wt-data/i90-r6-1220/r-26-fmt.txt).
- The only diff is one line of my harness, the `println!("S path=...")` call, which rustfmt wants on several lines.
- The brief and ADV-2026-12-18-10 item 6 say a failed check is not edited and run again. Reformatting would also change the bytes that were measured: the sha256 is 40ff0495..., and both builds ran those bytes.
- So I committed nothing and pushed nothing. The branch head is still 63f8b9f3d185da89107db2d6f54f75e30e0db43a.
- In WT, the harness is untracked and kernel/RESULTS.md carries my 43 appended lines, uncommitted.
- Unrun: the numstat check, verify-cites, both commits, the publish, and the ls-remote.
- Decision for the custodian: either accept a rustfmt-only change to the harness (the timed series would then be of different bytes, so a rebuild and re-run would be the clean answer), or rule otherwise. The figures below are complete and valid for the bytes measured.

STEP 1 (r-01-before.txt)
- WT head is 63f8b9f3..., and its porcelain was empty.
- After the fetch, origin/cut/item-90-area-comparisons-a-row-whose-stored-box-holds-nan is the same hash.
- WB head is cb861719c4c6825e0b8808fe700f181a13b47e73, and its porcelain was empty.
- S in both worktrees is 151629665 bytes with sha256 fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a, equal to the cost run's S. I printed each result from `stat` and `sha256sum`, with no comparison logic.
- The floor check printed "/c above floor" and "/d above floor". It did so at every step boundary and again at the end.
- clang-cl is at /c/Program Files/LLVM/bin/clang-cl.
- The machine status printed "holds none" and "bookings none", but the `timeout 60` command ended with rc=124 each of the three times I read it: before the first series, before the second series, after the series. Output was complete each time, so I took the status as read. This is a departure, flagged for you.

HARNESS
- D:/wt/i90-build-1220/kernel/tests/nan_box_area_cost.rs, 244 lines (ceiling 500), 8872 bytes, sha256 40ff04953cf3eec4b992568667fffebac8a0ad505a17181dcad63ae9714fa671.
- The copy in WB has the same sha256, and WB's porcelain shows it untracked.
- The first version had sha256 89fef734bedb6b89bac418455aa6a617ab10bc9d198e4d590c3f1abaedda5086. Its attempt-1 series panicked in setup: `spatial_renderer::sha256_hex` returns a "sha256:" prefix, so my S hash assertion failed before any timing (logs r-06-series1-before.log and r-06-series2-after.log, rc=101). I fixed it with `strip_prefix`, rebuilt both, and re-ran into new logs, as the brief allows.
- The harness whole is the file at that path; I did not paste it into this report.
- It restates FEATURES, CELL_M, E_LO and N_LO from first_batch_factorial.rs. S's size and sha256 are asserted in the test.
- The open and content pin are untimed.
- Trial 0 is the warm-up. The 31 timed trials follow.
- It panics if a count changes within a series.
- It prints a SERIES-ROWS line and computes the FIG lines from the logged values.

AREA AND ROWS
- The area is xmin 2600000, ymin 1206320, xmax 2606340, ymax 1212660.
- (i) delivered 25108 rows and (ii) carried 25108 features, in every warm-up and trial of all four series. The SERIES-ROWS line was equal between series 1 and series 2 (r-14-compare.txt, ROWS-EQUAL).

FIGURES (ms; nearest rank over 31, median is the 16th and p95 the 30th)

| Series | Build | Measure | Median | p95 | Min | Max |
|---|---|---|---|---|---|---|
| 1 | before | stream_first_batch | 62.525 | 70.181 | 54.431 | 75.977 |
| 1 | before | stream_drain | 123.576 | 138.323 | 110.256 | 160.003 |
| 1 | before | export_whole | 4947.867 | 5037.314 | 4864.894 | 5135.722 |
| 1 | before | export_build_millis | 2263.475 | 2319.254 | 2226.346 | 2362.669 |
| 2 | after | stream_first_batch | 62.651 | 69.899 | 55.126 | 69.948 |
| 2 | after | stream_drain | 121.534 | 136.739 | 112.820 | 137.492 |
| 2 | after | export_whole | 4934.352 | 5196.934 | 4861.723 | 5335.686 |
| 2 | after | export_build_millis | 2266.837 | 2353.072 | 2212.847 | 2364.642 |
| 3 | before | stream_first_batch | 60.419 | 71.293 | 56.773 | 74.463 |
| 3 | before | stream_drain | 120.781 | 133.955 | 111.198 | 136.056 |
| 3 | before | export_whole | 4973.525 | 5193.994 | 4858.933 | 5215.859 |
| 3 | before | export_build_millis | 2268.242 | 2327.283 | 2230.348 | 2367.754 |
| 4 | after | stream_first_batch | 62.768 | 69.231 | 56.586 | 78.371 |
| 4 | after | stream_drain | 121.176 | 142.060 | 110.552 | 142.161 |
| 4 | after | export_whole | 4921.253 | 5068.515 | 4848.249 | 5200.600 |
| 4 | after | export_build_millis | 2255.343 | 2290.786 | 2219.076 | 2304.501 |

- The drain medians are about 121 to 124 ms and the export's whole medians about 4.9 to 5.0 s, both over docs/08's 100 ms line. The form's section 6 says every such figure goes to the advisor before the build gates. Sending it is the custodian's.
- My reading, labelled as such: the first-batch medians of 60 to 63 ms and the drain medians do not differ between before and after by more than the spread across the two same-build series. The export is dominated by the operation itself, and its whole time includes the source's content re-hash. I claim nothing from this, and a p95 of 31 trials is coarse.

RESULTS ENTRY
- The entry is 43 lines. It is the file D:/wt-data/i90-r6-1220/r-25-entry.txt, and it is appended and uncommitted at the end of D:/wt/i90-build-1220/kernel/RESULTS.md. `git diff --numstat` shows 43 added lines, 0 deleted, against the ceiling of 120.
- It holds the file facts, the area, the builds by commit, the rows, the table above, the docs/08 line and the form's section 2.4 second sentence (both byte-copied by script and marked as theirs), and the no-claim and coarse-p95 sentences.
- One statement in it is untested at this commit: it names the harness as "in its first commit", which has not happened. The entry must be corrected or the commit made before it is used.

BUILDS AND RUNS (UTC; each in a hold from machine.ps1, with no waiting line in any m- file)

| Step | Log | Exit | Notes |
|---|---|---|---|
| Build after, v1 | r-03-build-after.log | 0 | `cargo test --locked --release ... -p spatial-kernel --test nan_box_area_cost --no-run`, 11m05s, PREFIX-A |
| Build before, v1 | r-04-build-before.log | 0 | 10m36s, PREFIX-B |
| Series attempt 1 | r-05-series.log | 3 | Panic in S's sha256 check before any timing; started 11:22:42Z, ended about 11:22:46Z |
| Build after, v2 | r-11-build-after.log | 0 | |
| Build before, v2 | r-12-build-before.log | 0 | |
| Series attempt 2 | r-13-series.log | 0 | Series 1 11:24:44Z to 11:27:30Z, series 2 to 11:30:16Z, series 3 to 11:33:03Z, series 4 to 11:35:48Z |

- Each series log in r-14-series*.log ends with rc=0, and each is about 5.2 KB.
- The series script is r-13-series.sh, and each series ran `timeout 1500 cargo test ... -- --ignored --exact cost_series --nocapture --test-threads=1`.
- The fmt check (r-26-fmt.txt) exited 1, as described above.
- The m- hold files hold HOLD and RELEASED lines only. m-01 to m-06 are builds, build attempts and series attempts, in order.

FILES I WROTE
- In WT: kernel/tests/nan_box_area_cost.rs, and the appended lines of kernel/RESULTS.md.
- In WB: the harness copy, untracked.
- In D:/wt-data/i90-r6-1220: r-01 to r-26 files, m-01 to m-06, r-05-series.sh, r-13-series.sh, and the tmp folder. The tmp folder is empty of bundles; the harness removed each bundle it made.

DEPARTURES AND READINGS
- The WB build holds `cd`'d into WB instead of WT, because that is where its manifest is.
- The machine status command exited 124, as above.
- The warm-up (trial 0) also runs the count check, so a changed count there would also panic. It was constant.
- The brief's time limit was not exceeded.
- I read the 'first batch with rows' as the first batch with rows > 0, and 'features carried' as `PublishOutcome.rows`. S's attributes list is empty and the style is literal-only, since S has no attribute columns.
- I read "hash... 31" to mean no pooling across series. Nothing differs between the form's wording and this brief that I noticed.

No call was refused.

---

*Custodian's filing note (2026-12-20): the tester's hand-back above, whole as it arrived, its lines without the two-space indent the message frame adds (8581 bytes, sha256 ba6d26e36501d12731f78cd70b4b7326d16ff7f71768b0d3b17ee804c47e0326). The tester ade92bcbb020f8a41, claude-sonnet-5-5 alone by the facts script, its calls from 2026-12-20T10:57:16Z to 2026-12-20T11:37:54Z; the main checkout appears only as the recorded starting folder of 30 Bash calls, the shell's own. Checked by the custodian, each printed passed: the branch still at 63f8b9f3d185da89107db2d6f54f75e30e0db43a here and on the remote; the worktree holds the modified kernel/RESULTS.md and the untracked harness; the harness in both worktrees has sha256 40ff04953cf3eec4b992568667fffebac8a0ad505a17181dcad63ae9714fa671; the format check's file ends exit 1 on one statement of the harness. The stop, the whole report and every figure over docs/08's first-pixels line went to the advisor at once; a second start waits for the advisor's word. The machine status reads that ended 124 are the custodian's brief fault: it gave that command a time limit shorter than the custodian's own.*
