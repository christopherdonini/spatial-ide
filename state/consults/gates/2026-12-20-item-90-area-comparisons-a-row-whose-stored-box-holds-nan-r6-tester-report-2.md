ITEM 90 R6 turn 2: PUBLISHED 3987712cf8d3240a9fa472a9f8165ea7a40bbc07; rows (i) 25108, (ii) 25108, equal across builds yes; medians ms, series 1 to 4: (i) first batch 63.276/62.551/63.378/61.672; (i) drain 121.119/120.869/122.469/122.289; (ii) whole 4967.144/4983.073/4977.830/4991.632; ceilings held yes; fmt exit 0; cites exit 0

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5), with no override and no handoff. Usage figures are not at hand. I wrote no report file; this message is the report.

STEP 1 (r-27-before.txt)
- WT head and origin/cut/... are both 63f8b9f3d185da89107db2d6f54f75e30e0db43a.
- WT porcelain printed exactly ` M kernel/RESULTS.md` and `?? kernel/tests/nan_box_area_cost.rs`.
- WB head is cb861719c4c6825e0b8808fe700f181a13b47e73, and its porcelain printed exactly `?? kernel/tests/nan_box_area_cost.rs`.
- The harness had sha256 40ff0495...fa671 in both worktrees.
- S in both: 151629665 bytes, sha256 fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a, printed from `stat` and `sha256sum`.
- Floor check at every boundary: "/c above floor" and "/d above floor". clang-cl is at /c/Program Files/LLVM/bin/clang-cl.
- Machine status, `timeout 90`: rc 0 with complete output.
  - Before the series it read "holds none", "bookings none", "reading quiet=False ... others=none since-last-end=66s because: last heavy run ended 66 s ago". That was my own build, not another project.
  - After the series it read "holds none", "bookings none", "quiet=False ... others=none since-last-end=69s", again from my own series.
  - At the end it read "holds none", "bookings none", "quiet=False ... average 10.7% not under 10% ... others=none".

STEP 2
- r-25-entry.txt is kept. `git checkout -- kernel/RESULTS.md` returned 0, and `diff --quiet` returned 0 (r-30-entry-out.txt).

STEP 3: THE HARNESS FORMAT
- Only `cargo +1.100.0 fmt --all --manifest-path D:/wt/i90-build-1220/Cargo.toml` changed it (rc 0).
- Porcelain afterwards was exactly `?? kernel/tests/nan_box_area_cost.rs`.
- sha256 before: 40ff04953cf3eec4b992568667fffebac8a0ad505a17181dcad63ae9714fa671.
- sha256 after: 0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446. The file is 248 lines and 8902 bytes.
- WB's copy has the same sha256, printed by `sha256sum` on both paths.
- r-29-harness-diff.txt, whole (`diff` exit 1 means the files differ, as expected):
```
--- r-28-harness-before.rs	2026-12-20 13:13:24.620453500 +0100
+++ D:/wt/i90-build-1220/kernel/tests/nan_box_area_cost.rs	2026-12-20 13:13:26.684693100 +0100
@@ -180,7 +180,11 @@
     assert_eq!(meta.len(), S_BYTES, "S's size");
     let sha = spatial_renderer::sha256_hex(&std::fs::read(&path).unwrap());
     let sha = sha.strip_prefix("sha256:").unwrap_or(&sha).to_string();
-    println!("S path={} bytes={} sha256={sha}", path.display(), meta.len());
+    println!(
+        "S path={} bytes={} sha256={sha}",
+        path.display(),
+        meta.len()
+    );
     assert_eq!(sha, S_SHA256, "S's sha256");
 
     let area = far_quarter();
diff exit=1
sha256 after: 0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446 *D:/wt/i90-build-1220/kernel/tests/nan_box_area_cost.rs
```

BUILDS AND RUNS
- Every build used the first brief's step 3 or 4 command; the harness's reading of the area and rows is as in the first report.
- Build after: PREFIX-A, hold m-07, log r-32-build-after.log, exit 0.
- Build before: PREFIX-B, hold m-08, log r-33-build-before.log, exit 0.
- Series: hold m-09, `timeout 5400 bash D:/wt-data/i90-r6-1220/r-34-series.sh`, exit 0, with logs r-35-series1-before.log to r-35-series4-after.log. Each log is 5.2 KB and ends with rc=0.
  - Series 1 ran 12:15:12Z to 12:17:59Z, series 2 to 12:20:46Z, series 3 to 12:23:34Z, series 4 to 12:26:21Z.
- The script's comparison after series 2 printed ROWS-EQUAL: the turn-1 line from r-14-series1-before.log, series 1's line and series 2's line were all `SERIES-ROWS stream_rows=25108 export_features=25108`. Series 3 and 4 also equal it (ROWS-EQUAL-3-4, r-35-compare.txt).
- Hold lines (m-07, m-08, m-09): only MACHINE_HOLD and MACHINE_RELEASED lines, with no waiting line and no 96 to 99 code.

THE AREA AND ROWS
- The area is xmin 2600000, ymin 1206320, xmax 2606340, ymax 1212660.
- Every warm-up and trial in all four series gave stream_rows=25108 and export_features=25108, with the count constant inside each series.

TURN 2 TABLE (ms; the harness computed each figure from its logged trial values)

| Series | Build | Measure | Median | p95 | Min | Max |
|---|---|---|---|---|---|---|
| 1 | before | first batch | 63.276 | 69.878 | 57.965 | 70.957 |
| 1 | before | drain | 121.119 | 135.008 | 113.022 | 137.865 |
| 1 | before | export whole | 4967.144 | 5266.071 | 4860.009 | 5280.146 |
| 1 | before | build_millis | 2260.219 | 2395.916 | 2222.412 | 2441.472 |
| 2 | after | first batch | 62.551 | 69.826 | 55.556 | 73.942 |
| 2 | after | drain | 120.869 | 133.699 | 110.028 | 136.974 |
| 2 | after | export whole | 4983.073 | 5223.766 | 4871.255 | 5301.480 |
| 2 | after | build_millis | 2265.545 | 2348.085 | 2220.205 | 2365.771 |
| 3 | before | first batch | 63.378 | 70.420 | 58.026 | 70.754 |
| 3 | before | drain | 122.469 | 135.146 | 109.970 | 136.058 |
| 3 | before | export whole | 4977.830 | 5212.398 | 4884.040 | 5350.385 |
| 3 | before | build_millis | 2269.290 | 2371.789 | 2225.681 | 2383.362 |
| 4 | after | first batch | 61.672 | 67.342 | 56.498 | 72.212 |
| 4 | after | drain | 122.289 | 132.986 | 109.931 | 135.467 |
| 4 | after | export whole | 4991.632 | 5173.305 | 4875.677 | 5222.280 |
| 4 | after | build_millis | 2273.372 | 2370.809 | 2232.755 | 2378.471 |

TURN 1 AGAINST TURN 2, MEDIANS (ms, unpooled; claims nothing)

| Series | Build | First batch t1 / t2 | Drain t1 / t2 | Export whole t1 / t2 | build_millis t1 / t2 |
|---|---|---|---|---|---|
| 1 | before | 62.525 / 63.276 | 123.576 / 121.119 | 4947.867 / 4967.144 | 2263.475 / 2260.219 |
| 2 | after | 62.651 / 62.551 | 121.534 / 120.869 | 4934.352 / 4983.073 | 2266.837 / 2265.545 |
| 3 | before | 60.419 / 63.378 | 120.781 / 122.469 | 4973.525 / 4977.830 | 2268.242 / 2269.290 |
| 4 | after | 62.768 / 61.672 | 121.176 / 122.289 | 4921.253 / 4991.632 | 2255.343 / 2273.372 |

- The drain medians, about 121 to 122 ms, and the export medians, about 5.0 s, exceed docs/08's 100 ms line. The form's section 6 sends such figures to the advisor before the build gates. Sending them is the custodian's.
- My reading, labelled as such: the turn-2 differences between before and after are no larger than the differences between the two same-build series, and the two turns' medians agree to within a few ms on the stream and about 70 ms on the export. A p95 of 31 trials is coarse. I claim nothing from this.

THE ENTRY
- It is 43 lines, the file r-40-entry.txt, appended to kernel/RESULTS.md and committed in 3987712c.
- It holds turn-2 figures only, and names the harness by its path and its sha256 after formatting (0ece8062...e4446).
- It points to the first report by its path, state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-r6-tester-report.md, and holds no figure of turn 1.
- "In its first commit" is gone. It says the after build was the branch head before the entry and harness were committed.
- It holds docs/08's line 6 and the form's section 2.4 second sentence, both byte-copied by script and marked, and the sentences that nothing is claimed and that a p95 of 31 is coarse.
- The table is the 16-row table above.

COMMITS (the second contains RESULTS.md only; each trailer line was added by `git commit -s`, which supplies it automatically; I typed none)
- fafe33bc5cdc234b05f156f4b24d93457fc515e7  test: kernel: item 90's cost harness, R6 (item-90-area-comparisons-a-row-whose-stored-box-holds-nan)
- 3987712cf8d3240a9fa472a9f8165ea7a40bbc07  docs: kernel: R6's figures for item 90 (item-90-area-comparisons-a-row-whose-stored-box-holds-nan)
- Pushed in its own call. ls-remote shows refs/heads/cut/item-90-... at 3987712cf8d3240a9fa472a9f8165ea7a40bbc07, and WT porcelain is empty.

CHECKS
- fmt `--check`: exit 0 (r-41-fmt.txt), run after the entry was appended and before the commits.
- numstat against merge base cb861719...:

| File | Added / deleted | Ceiling |
|---|---|---|
| engine/src/stream.rs | 372 / 17 (389) | 450 |
| engine/src/trace.rs | 5 / 0 | 12 |
| engine/tests/nan_box_area_rows.rs | 757 / 0 | 800 |
| kernel/tests/nan_box_area_rows_skp.rs | 429 / 0 | 600 |
| kernel/tests/nan_box_area_cost.rs | 248 / 0 | 500 |
| kernel/RESULTS.md | 43 / 0 | 120 |

  - Nothing else is in the diff.
- verify-cites: "verify:cites PASS ... 6086 file(s)", exit 0 (r-45-cites.txt).

FILES WRITTEN
- In D:/wt-data/i90-r6-1220, new this turn: r-27 to r-46 (r-34-series.sh the script, r-35 the series logs, start and end files, and the compare file), m-07 to m-09. Turn-1 files untouched.
- In WT: the harness (formatted) and the RESULTS.md entry, both committed.
- In WB: the formatted harness copy, still untracked. WB, S and both targets are left in place.

DEPARTURES AND READINGS
- The WB build hold cd's into WB, not WT, for its manifest, as in turn 1.
- `git commit -s` adds a Signed-off-by line from the repo's git user; the brief required -s. I quote no address.
- The status calls ran at rc 0 this turn with `timeout 90`. In turn 1 they exited 124 at 60 s.
- In the turn-2 comparison I also checked series 3 and 4 against the turn-1 line after the fact. The script could not stop there, since the runs were already done.
- The after-series log of the first turn's series 1 (r-14-series1-before.log) was my reference for the turn-1 rows line, as the brief says.

No call was refused.

---

*Custodian's filing note (2026-12-20): the tester's second hand-back, whole as it arrived, its lines without the two-space indent the message frame adds (9694 bytes, sha256 b04903a563b8446a01bac47a58c435cfbb959819763f47c349035fc9abca8898). The same tester ade92bcbb020f8a41, resumed for the second machine turn by ADV-2026-12-20-13 and Amendment 7; claude-sonnet-5-5 alone by the facts script over both turns, its calls from 2026-12-20T10:57:16Z to 2026-12-20T12:31:25Z; the main checkout appears only as the recorded starting folder of 43 Bash calls, the shell's own. Checked by the custodian, each printed passed: the branch at 3987712cf8d3240a9fa472a9f8165ea7a40bbc07 here and on the remote, the worktree clean; two new commits on the build head, fafe33bc5cdc234b05f156f4b24d93457fc515e7 holding the harness alone and 3987712cf8d3240a9fa472a9f8165ea7a40bbc07 holding kernel/RESULTS.md alone; the harness at the head and its copy at the merge-base build both sha256 0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446; the numstat against the merge base six files, each within its ceiling of the form's §7; the committed entry names no first commit and points to the first report, `state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-r6-tester-report.md`. This report goes to the advisor whole, for its word on the figures over docs/08's first-pixels line, with the KNOWN-LIMITATIONS words for items 90 and 105 and the ADR-021 Note, in one ruling before the build gates.*
