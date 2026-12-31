RESULT: both arms end; every ordered figure printed and kept yes (several only in the saved output, not the kept file); plain build clean yes — the receive path at 02250966d, part 1: built, counted, both short runs ended against the real app, series.sh written and dry-run; part 2 not started.
REPORT PATH: state/consults/gates/2026-12-31-the-time-from-a-received-batch-piece-1-the-series-part-1-tester-report.md

Model: Sonnet 5.6 (claude-sonnet-5-6); no override; no context handoff. Folder below: D:/wt-data/rn-1231/series.

**The four points of ADV-2026-12-31-82**
1. Both arms ended by themselves against the real app.
2. Every ordered figure is printed and kept (section 3).
3. `check:dist-clean` passed at 02250966d (exit 0, after the plain `npm run build`).
4. No figure of the short runs is a measurement.

**1. The exe** (D:/wt-targets/rn-build-1231/release/spatial-ide-shell.exe)
Commit 02250966df01e57c78267e16d6e57297e5af83d8; built 2026-12-31T22:10:48Z. SHA-256 is fa5c39ec32e3652864254101b0ae6ed4ddbebdd8b3065627686665939ca63e12.
Compiler: `Some(clang-cl)`, never `None`, for both database builds (shell and host). The lines are in the libduckdb-sys build-script output files, not in the build logs.

**2. The file**
151,812,642 bytes; SHA-256 equals section G. Count: 100,000 rows, 10,467,093 vertices, completed, not dropped, exit 0. Its times are not reported.

**3. Short runs** (logs/short-on.log, logs/short-off.log, short-on/, short-off/)
- Per arm: warm-up and 2 counted opens; none thrown out, none made again; no refusal, failed first connection or limit line; no `NaN`, `Infinity` or `undefined`.
- On-arm: rows 2a, 2b, 3a, 3b, 4, R1, R2, R3 and 1 are above 0 in both counted opens; R4 is 0. The real lines reach the split.
- Off-arm: the instrument is never enabled, so the in-flight count reads 0 and rest stands on the queue and 3000 ms.
- App output copies: written, 3 lines each, no panic line. Session logs: no `SinkPoisoned`, no `DecodeFailed`.
- Shares and times are not results.

**The first complete picture is not every feature of the file.** In each open 10,960 features are held, 12,241 rows and 1,282,546 vertices decoded, under the 2,000,000 limit. The status says all features in view are shown. Section D expected the budget to bound it; it did not. Any share from this series concerns the view's tiles at the opening view, not 100,000 rows.

**Figures against section 5 of gate 2**
- Printed and in `q6-receive.json`: open call to first stream (both arms), whole, each row (from kept), batches, rows, vertices, rows added per batch, layers, long-task times, `prevEmitMs` (only span lines carry it, all kept), control, arm, trial, counted.
- Printed only, so kept only in the saved output: status text, vertices held, tiles let go, batches over limit, origin moves, sizes, thrown-out reasons.
- Made from kept or printed: row 3, row 1 plus R3, pooled control, off-cell spread; part-or-all is my reading of status, held and count.
- Written by series.sh in part 2: cell number, hashes, commit, command, load, start and end, display rate, pointer, file checks. Shown only in the dry run.

**4. from-kept.mjs** (copy in my folder; logs/from-kept.log)
It agrees with the printed figures to the printed decimal: on-arm control median, median shares of 2a, 2b, 3a, 3b, 4, R1, R2, R3, 1, R4 and row 2, and open call to first stream per trial; off-arm control median and open call. Row 3 and row 1 plus R3 have no printed median to compare.

**5. series.sh** (D:/wt-data/rn-1231/series/series.sh)
SHA-256 is d2c528a5b031eff1f2e901e001442f20c482ee2b3338cf710b40cce268170c10.
- Dry run (logs/dry-series.log): exit 0, no hold, no app start. Head, exe, file, floor and app-free checks passed. The four conditions passed one made-up good reading and failed five bad ones (average, peaks, second hold, no hold, booking).
- Display rate: from the video driver per cell; it printed `59,` (one value, one empty).
- Pointer: parked at screen point 0,0 before each cell, read back after, `MOVED` if it differs. Nobody touches the machine.
- Not exercised: parking, the real hold, the post-cell copy and greps, and my hold-line match against a real status.
- It makes no thrown-out cell again; part 2 decides that.
- Likely length: about 20 minutes if every reading passes first time, plus the wait for quiet. Estimate from short runs of 31 and 36 s for 3 opens, a 3-sample reading of about 4 s and the 120 s gaps.

**6. Holds and app starts**
- One hold: 2026-12-31T21:49:29Z to 22:28:02Z, released (exit 0), floor above at both ends. The dry run took none.
- Two app starts (short on, short off): each window stayed to the script's own stop (exit 0, no closed-page answer); afterwards no shell process and port 9223 free. The count used a headless browser, not the app.

**7. Beyond the reviewer's list:** only the part-picture finding and the `59,` reading above.

**Four failure classes, this harness**
- Interface: the measure build's own hooks and real socket, frame and draw calls, wrapped in the script's page.
- Result claims: point to the files named above; no results table is filled.
- Operator lines: series.sh's words describe this head; its real mode has not run.
- Assertions: both short runs reached rest and the split; the series' cells have not run.

**8. Not shown**
No timed cell, no load-qualified figure, no share or latency claim; no macOS or Linux. The checkout is at 02250966d with no tracked change. Builds wrote ignored output inside it (target, dist folders, canvas-probe node_modules, e2e/out).
Refusals: no call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
