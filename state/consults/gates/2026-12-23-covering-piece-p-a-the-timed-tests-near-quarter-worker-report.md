COVERING P-A NEAR QUARTER: PUBLISHED fd813345d1309849162dc180dacf532092831386; lines changed 7 (4 added, 3 removed, one file); timed test on stand-ins 0; fmt 0; cells of section 6 measured as the form says 4 of 6 (the other two differ, not corrected; see the table); tests at the new head 3281 with fixtures; the eight lines explained

**Before.** HEAD of D:/wt/pa-build-1222 was 40683dbe30d4801222e4fde617a8766f5116cd5f, porcelain was empty, and both drives were above their floors.

**The diff** (`engine/tests/unplaced_rows_timing.rs`, `git diff --numstat` 4 added, 3 removed):
```
-    // The tile's first batch on S, alone and beside the statement: near a quarter, three of 1/64.
+    // The tile's first batch on S, alone and beside the statement: the near quarter (the quarter at
+    // the corner of xmin and ymin, as in the trial) and three of 1/64.
-    let quarter = [x0 + w * 0.5, y0 + h * 0.5, x1, y1];
+    let quarter = [x0, y0, x0 + w * 0.5, y0 + h * 0.5];
-        ("quarter", quarter),
+        ("near quarter", quarter),
```
The three 1/64 lines (`small(0.1, 0.1)`, `small(0.5, 0.3)`, `small(0.7, 0.8)`, each 1/8 by 1/8 of the extent) are unchanged. No other tracked file names the old label. I did not open the trial's probe `covtrial_probe.rs`, because it is not in this worktree. The near quarter follows your description: the corner of xmin and ymin.

**Section 6, cell by cell** (form lines: the table under "The timed series R1"; test: `the_unplaced_rows_timed_series` and its helpers):

| # | Cell of section 6 | What the test measures | Same? |
|---|---|---|---|
| 1 | drain, S, no filter; the entry called to the end; stop p95 above 61.8 ms | `drain_statement(&s)` starts its clock before `stream_unplaced_rows_with_cancel(None, None, None, ..)` and stops when `next_into` returns None. One uncounted run first, then 20 trials. Verdict `p95 > 61.8`. | yes |
| 2 | drain, P; 501.3 ms | The same code with limit 501.3 and `p95 > limit`. | yes |
| 3 | drain, BA, 100,000 rows decoded; 1,563.8 ms | The same code with limit 1563.8. The entry's `limit` is None, so the row limit is `UNPLACED_ROWS_ROW_LIMIT` (100,000) and the stream is in counted mode. The same file's end is printed (count and limit reached, for P4). | yes |
| 4 | tile's first batch on S, alone and beside the statement, near quarter and three 1/64; stop when p95 beside is above p95 alone by more than a tenth and more than 50 ms | `first_batch` runs from before `stream_with_cancel` to the first `next_into`, on an ordinary viewport query. It runs alone and beside, in one series, with one uncounted trial (trial 0 is dropped). The areas are the near quarter (now) and three 1/64. The stop is `pb > pa * 1.1 && pb - pa > 50.0`. The beside case drains the statement in a loop on a second `Dataset::open` of S in another thread, with 5 ms of start-up, so the tile and the statement are on two handles of the same file, not on one handle's connection pool. | the area was wrong (corrected), the rest as the form says; the two-handle point is reported below |
| 5 | cancel on P and BA, requested at half of the same series' p50 drain, counted from the call of the entry; a stream that ended before the request is reported and made again; cancel requested to cancel observed; stop p95 at or above 100 ms | `t0` is taken before the entry's call. `after` is that file's p50 drain divided by 2 (the `p50s` map from this run's cell 1 to 3). The asker thread records its instant just before `cancel()`. The observed instant is the `Cancelled` item. A stream that ends with None counts as "again", and the number is printed. The verdict is `p95 >= 100.0`. | yes |
| 6 | lease held, S, P, BA; lease acquired to producer finished; no stop, reported | The clock starts before the entry's call (not at the lease's acquisition) and stops when `ds.connections().active_leases()` is 0 after the drain (the lease given back, not "producer finished"). Printed with "no stop". The test's own comment says "the entry called, to the lease given back". | no: start and end differ |

Reported, not corrected:
- Cell 6 starts at the entry's call and ends at the lease given back, not at the acquisition and the producer's end.
- Cell 4's statement runs on a separate `Dataset` handle of S. Whether the trial's "beside" shared one handle I cannot say without its probe. One handle would share the 4-stream lease pool, and this does not.
- Cell 4 says "alone and beside" for four areas. The test runs trial 0 uncounted in each of them, which fits "one uncounted run of each cell".

**Runs** (hold `m-24-hold.txt`, one shared hold, rc=0, released; `r-120.sh`; the floor line first and last: "/c above floor" and "/d above floor", in `w-136-floor-first.txt` and `w-136-floor-last.txt`):

| command | exit | log | summary |
|---|---|---|---|
| `cargo test --locked -p spatial-engine --test unplaced_rows_timing -- --ignored --nocapture` (debug, stand-in files, 3 trials) | 0 | w-137-timing.log | 1 passed, 0 failed. The cell lines print `first batch, S, near quarter, beside` and the three 1/64 labels. Every stop is printed `stop met: false`, and the log says "the stops mean nothing" for stand-ins. |
| `cargo fmt --all --manifest-path D:/wt/pa-build-1222/Cargo.toml -- --check` | 0 | w-138-fmt.log | clean |

**Commit and publish.** One commit, fd813345d1309849162dc180dacf532092831386, subject `test: engine: the timed series takes the near quarter the form names`, with the trailer lines of the first brief (message file `w/c-10-msg.txt`, committed with `git commit -s`; I typed no sign-off line). Push in its own call: `git -C D:/wt/pa-build-1222 push -q origin cut/covering-unplaced-rows`. `ls-remote origin refs/heads/cut/covering-unplaced-rows` printed `fd813345d1309849162dc180dacf532092831386`, the same as `git rev-parse HEAD`. `git diff --name-only 01998015ea3e686a9807ab581f9bb39f8eb6ba09...HEAD` is still 66 files. Porcelain is empty (0 lines) and the floor line printed "/c above floor" and "/d above floor" at the end.

**The two figures for the tests.** My counting command was `w-46-count.mjs` (the script of the third report). Its base is `b47de7625`, two-dot, and I ran it with the head replaced:
- At 8e5e6abaf (the head the third report published): `{ files: 66, tests: 3280, inline: 286, product: 545, docs: 124 }`.
- At 4f0abd950, 3196. At 2254f9463, 3280. So the figure was already 3280 at the commit before 8e5e6abaf and unchanged by it.
- The 3,272 of the third report is the sum of three parts counted by path at 8e5e6abaf against b47de7625: 2,765 lines in 29 Rust and shell test files (`/tests/*.rs`, `*.test.ts(x)`, `__tests__`, `e2e/console.mjs`), plus 221 lines in 15 JSON fixtures under `/tests/`, plus 286 inline test lines in source files. 2765 + 221 + 286 = 3272.
- The script counts every tracked path with `/tests/` in it as a test, and one more file lies there that is neither `.rs` nor `.json`: `protocol/skp/tests/conformance/README.md`, 8 lines added. 3272 + 8 = 3280. So the eight lines are that README's, the third report's figure leaves them out, and the script counts them. No line changed because of it.
- At the new head the script, with its base set to main's 01998015ea3e686a9807ab581f9bb39f8eb6ba09, prints `{ files: 66, tests: 3281, inline: 286, product: 545, docs: 124 }`. Tests with fixtures are 3,281 of 3,500, and product is 545 of 750. The one line more than 3,280 is the net of this commit's 4 added and 3 removed lines against main. Without the README's 8 lines, the figure is 3,273.

**Departures.** None from the order, beyond the two reported differences in cells 4 and 6 and the debug (not release) build of the stand-in run, as in my third report. My first tree-wide `grep -rn` for other uses of the label ran past the tool's timeout and was moved to the background. I did not open its output file, and I redid the search with `git grep` on tracked files, which found only the comment line.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-the-timed-tests-near-quarter-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: the correction of one line of the timed test and the comparison of each cell with section 6, whole, as it arrived (8053 bytes, sha256 560ba6380fcef3e8e273361d7b2ff35dc65e15da778b21dbfbb78481fe120ca4). The custodian checked by command: the remote has the head and the tree is clean. The custodian read the trial's probe and the engine's pool for the point the worker could not settle: each lease opens its own DuckDB in memory, so the second handle beside the tile changes only the pool's limit of leases, which two streams do not reach. The cell on the lease measures a longer span than the form names; it has no stop, and it went to the advisor before the series.
