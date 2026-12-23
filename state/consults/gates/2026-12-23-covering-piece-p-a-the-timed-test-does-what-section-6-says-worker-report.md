COVERING P-A, THE TIMED TEST: PUBLISHED 73de59225952b664aeeb2f2da296bac100562ce5; uncounted run in every cell yes; the stand-in run's exit 0; fmt 0, clippy 0; tests 3300 lines with fixtures (3292 without the fixture README), product 545, files 66; floors held yes; tree clean yes

**First check.** D:/wt/pa-build-1222 was at fd813345d1309849162dc180dacf532092831386 with 0 porcelain lines, and both floors were above. The numbers w-100 to w-139 were already taken in `D:/wt-data/pa-build-1222/w`, so I used w-140 to w-143, r-121, m-25 and c-11. Nothing was overwritten, and I did not touch `D:/wt-data/pa-build-1222/t`.

**The advisor's ruling (ADV-2026-12-23-23).** I took it before anything was committed. Change 5 was never in a commit, so there is one new commit, and it follows the published fd813345d. A cancel trial has three outcomes:
- Cancel seen: counted, as before.
- Stream ended before the request: made again, and counted apart.
- Stream ended complete after the request, with no cancel seen: counted, not made again. Its figure is the time from the request to the end, a lower bound.

**The diff** (`engine/tests/unplaced_rows_timing.rs`, 35 lines added, 16 removed, 51 in all; the order said "about 40"):
```
@@ -173,13 +173,18 @@ fn first_batch(ds: &Dataset, area: [f64; 4]) -> f64 {
     let mut buf = Vec::new();
-    let _ = s.next_into(&mut buf);
+    match s.next_into(&mut buf) {
+        Some(Ok(_)) => {}
+        Some(Err(e)) => panic!("the tile over {area:?} gave an error, not a batch: {e}"),
+        None => panic!("the tile over {area:?} ended without a batch"),
+    }
     ms(t.elapsed())
 }
 
 /// One cancel trial: the stream of the statement over `ds`, cancelled `after` its entry was
-/// called. `None` when the stream ended before the request, which is made again by the caller.
-fn cancel_latency(ds: &Dataset, after: Duration) -> Option<f64> {
+/// called. `Ok` is the latency. `Err(None)`: the stream ended complete before the request.
+/// `Err(Some(ms))`: the request was made and it still ended complete, `ms` after it.
+fn cancel_latency(ds: &Dataset, after: Duration) -> Result<f64, Option<f64>> {
@@ -195,17 +200,24 @@ fn cancel_latency(ds: &Dataset, after: Duration) -> Option<f64> {
-    let observed = loop {
+    let (end, cancelled) = loop {
         match s.next_into(&mut buf) {
             Some(Ok(_)) => buf.clear(),
-            Some(Err(EngineError::Cancelled)) => break Some(Instant::now()),
+            Some(Err(EngineError::Cancelled)) => break (Instant::now(), true),
             Some(Err(e)) => panic!("an unexpected end: {e}"),
-            None => break None,
+            None => break (Instant::now(), false),
         }
     };
     asker.join().unwrap();
-    let requested = (*at.lock().unwrap())?;
-    observed.map(|o| ms(o.saturating_duration_since(requested)))
+    let requested = (*at.lock().unwrap()).expect("the request was made");
+    let l = ms(end.saturating_duration_since(requested));
+    if cancelled {
+        Ok(l)
+    } else if end < requested {
+        Err(None)
+    } else {
+        Err(Some(l))
+    }
 }
@@ -299,6 +311,8 @@ fn the_unplaced_rows_timed_series() {
         let (pa, pb) = (pct(&alone, 0.95), pct(&beside, 0.95));
+        let (cell, p50) = (format!("first batch, S, {name}, alone"), pct(&alone, 0.5));
+        table.row(&cell, p50, pa, "no stop", None);
         let met = pb > pa * 1.1 && pb - pa > 50.0;
@@ -306,18 +320,22 @@ fn the_unplaced_rows_timed_series() {
         let after = Duration::from_secs_f64(p50s[name] / 2000.0);
-        let (mut v, mut again) = (vec![], 0);
+        let _ = cancel_latency(ds, after); // the uncounted run
+        let (mut v, mut before, mut late, mut late_max) = (vec![], 0, 0, 0.0_f64);
         while v.len() < f.trials {
             match cancel_latency(ds, after) {
-                Some(l) => v.push(l),
-                None => again += 1,
+                Ok(l) => v.push(l),
+                Err(None) => before += 1,
+                // Ended after the request, cancel never seen: counted, a lower bound.
+                Err(Some(l)) => {
+                    v.push(l);
+                    (late, late_max) = (late + 1, late_max.max(l));
+                }
             }
-            assert!(again < 1000, "the stream always ended before the request");
+            assert!(before < 1000, "the stream always ended before the request");
         }
         let p95 = pct(&v, 0.95);
-        println!(
-            "R1 | cancel {name}: {again} trial(s) ended before the request and were made again"
-        );
+        println!("R1 | cancel {name}: {before} trial(s) ended before the request, made again; {late} ended after it with no cancel seen, counted and not made again, longest {late_max:.3} ms (lower bounds of the cancel's time)");
@@ -329,7 +347,7 @@ fn the_unplaced_rows_timed_series() {
-        let v: Vec<f64> = (0..f.trials)
+        let mut v: Vec<f64> = (0..=f.trials)
@@ -339,6 +357,7 @@ fn the_unplaced_rows_timed_series() {
             .collect();
+        v.remove(0); // the first run is the uncounted one
```
(Unchanged context lines of the hunks are left out of the fence. The commit holds the whole diff, and `git diff HEAD~1 HEAD` shows it.) The stop figures, the areas, the trial counts and product code are unchanged. An error other than the cancel still panics with "an unexpected end".

**Departures:**
- The diff is 51 lines against "about 40". The five changes needed that many, and I cut the first draft (80 lines) down by returning a `Result` in place of a new enum and by taking the lease cell's uncounted run through `0..=trials` plus `v.remove(0)`, so that block was not re-indented.
- The head comment needed no change: "after one uncounted run of each cell" is now true of every cell.
- The "real batch" check in `first_batch` is a batch item (`Some(Ok(_))`). It does not also demand rows above 0.

**Lines of stand-in output** (release build, stand-in files, 3 trials; they mean nothing, and no stop was met):
```
R1 | first batch, S, near quarter, alone | p50 9.786 ms | p95 54.111 ms | no stop | no stop, reported
R1 | first batch, S, near quarter, beside | p50 13.224 ms | p95 72.169 ms | stop when p95 beside 72.169 exceeds p95 alone 54.111 by over a tenth and over 50 ms | stop met: false
R1 | first batch, S, 1/64 a, alone | p50 7.473 ms | p95 8.562 ms | no stop | no stop, reported
R1 | first batch, S, 1/64 a, beside | p50 10.869 ms | p95 10.937 ms | stop when p95 beside 10.937 exceeds p95 alone 8.562 by over a tenth and over 50 ms | stop met: false
R1 | first batch, S, 1/64 b, alone | p50 7.562 ms | p95 9.091 ms | no stop | no stop, reported
R1 | first batch, S, 1/64 b, beside | p50 10.921 ms | p95 12.424 ms | stop when p95 beside 12.424 exceeds p95 alone 9.091 by over a tenth and over 50 ms | stop met: false
R1 | first batch, S, 1/64 c, alone | p50 7.633 ms | p95 9.890 ms | no stop | no stop, reported
R1 | first batch, S, 1/64 c, beside | p50 11.188 ms | p95 13.120 ms | stop when p95 beside 13.120 exceeds p95 alone 9.890 by over a tenth and over 50 ms | stop met: false
R1 | cancel P: 0 trial(s) ended before the request, made again; 0 ended after it with no cancel seen, counted and not made again, longest 0.000 ms (lower bounds of the cancel's time)
R1 | cancel on P | p50 2.980 ms | p95 3.269 ms | stop when p95 at or above 100 ms | stop met: false
R1 | cancel BA: 0 trial(s) ended before the request, made again; 0 ended after it with no cancel seen, counted and not made again, longest 0.000 ms (lower bounds of the cancel's time)
R1 | cancel on BA | p50 3.920 ms | p95 4.146 ms | stop when p95 at or above 100 ms | stop met: false
R1 | lease held, S | p50 13.314 ms | p95 13.561 ms | no stop | no stop, reported
R1 | lease held, P | p50 13.014 ms | p95 13.181 ms | no stop | no stop, reported
R1 | lease held, BA | p50 14.637 ms | p95 15.447 ms | no stop | no stop, reported
```
The three drain lines print before them, with "stop met: false" each:
```
R1 | drain S, no filter | p50 14.647 ms | p95 18.451 ms | stop when p95 above 61.8 ms | stop met: false
R1 | drain P, no filter | p50 18.135 ms | p95 23.231 ms | stop when p95 above 501.3 ms | stop met: false
R1 | drain BA, no filter | p50 19.767 ms | p95 20.712 ms | stop when p95 above 1563.8 ms | stop met: false
```
Both counts of the cancel cell print: 0 ended before the request and 0 ended after it with no cancel seen.

**Uncounted run of each cell** (script `w/w-143-uncounted.mjs`, run over the source at the new head):
```
drain S, P, BA | line 246: drain_statement(ds);
first batch alone and beside, each of the four areas (trial 0 dropped) | line 294: for trial in 0..=f.trials {
  ... dropped here | line 308: if trial > 0 {
cancel on P and BA | line 323: let _ = cancel_latency(ds, after); // the uncounted run
lease held S, P, BA (runs 0..=trials) | line 350: let mut v: Vec<f64> = (0..=f.trials)
  ... first run removed | line 360: v.remove(0); // the first run is the uncounted one
```
Line 246 is the uncounted run in the loop over the three drain cells (it sits before the counted trials). The cancel cell's run is one call with its outcome dropped.

**Commands:**

| command | exit | log |
|---|---|---|
| `rustfmt --edition 2021 engine/tests/unplaced_rows_timing.rs`, then `rustfmt --edition 2021 --check` on the same file (outside the hold, as it is not heavy) | 0, 0 | printed in my shell |
| hold m-25 (shared, one hold, `r-121.sh`; floors first and last "/c above floor" and "/d above floor") | 0, released | `m-25-hold.txt`, `w-140-floor-first.txt`, `w-140-floor-last.txt` |
| `timeout 5400 cargo test --release --locked -p spatial-engine --test unplaced_rows_timing -- --ignored --test-threads=1 --nocapture` | 0 (1 passed, 0 failed) | `w-141-timing-release.log` |
| `timeout 5400 cargo clippy --locked -p spatial-engine --test unplaced_rows_timing` (same setting as my earlier clippy runs: no `-D warnings`) | 0 | `w-142-clippy.log` |

Clippy printed 3 warning lines, all about the library crate's two earlier warnings. None names `unplaced_rows_timing`. No other test was run.

**Lines of the piece** at the new head against main 01998015ea3e686a9807ab581f9bb39f8eb6ba09, by my script `w-112-count-main.mjs`: `{ files: 66, tests: 3300, inline: 286, product: 545, docs: 124 }`.
- Tests with the fixtures counted in: 3,300 of the 3,500 stop. Without the 8 lines of `protocol/skp/tests/conformance/README.md` it is 3,292.
- Product: 545 of 750. Files: 66 of 72 (`git diff --name-only 01998015…...HEAD` gives 66).
- `git diff --numstat` of all 66 files: 3,785 added, 184 removed. The stop was not passed, so I did not stop before the publish.

**Commit and publish.** One commit, 73de59225952b664aeeb2f2da296bac100562ce5, subject `test: engine: the timed series runs each cell once uncounted` (message file `w/c-11-msg.txt`, committed with `git commit -s`, trailers as before). It was made on top of fd813345d, before anything else was published. Push in its own call. `ls-remote origin refs/heads/cut/covering-unplaced-rows` printed 73de59225952b664aeeb2f2da296bac100562ce5, equal to `git rev-parse HEAD`. Porcelain is 0 lines, and both floors printed "above floor" at the end.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-the-timed-test-does-what-section-6-says-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: the report of the second correction of the timed test before its series, whole, as it arrived (11345 bytes, sha256 25ff5e5e58dcd36da5daea1295270793727d5583ce34e758f90a191951149150). The custodian read the whole change: one file, the timed test; no product line, no stop, no area and no number of trials changes. The figures in it are of stand-in files and mean nothing.
