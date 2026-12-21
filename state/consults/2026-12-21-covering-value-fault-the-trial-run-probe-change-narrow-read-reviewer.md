COVTRIAL PROBE CHANGE READ: PASS; columns written yes; drain_ms as before yes; timed spans unmoved yes; outside the change none; old hash match; new sha256 07f2bc650a088e2bae901a7329946e7eb7a73cf5a7c1b605ce52e9e5706c7ba6

The change does what ADV-2026-12-21-16 item 3 orders and nothing else. R4 and R5 now write the raw drain time and the amount taken off, and their summaries give the raw time's p50, p95 and max. `drain_ms` is computed as before, and no timed span moved. The two new columns also reach the R1, R2 and R3 tables, but they are not in any timed span and the rule reads none of them.

## Diff check (D:/wt-data/covtrial-1221-rv)

r-18-hashes.txt, whole:
```
84df960285cb0e7c828c9f6b1739a8d6ec4750df6722e70809656491e2242299 *D:/wt-data/covtrial-1221/logs/t-03-probe-before.rs
07f2bc650a088e2bae901a7329946e7eb7a73cf5a7c1b605ce52e9e5706c7ba6 *D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs
27c84d4eb92b807b3129f4ed4beb08cdd6f6ef687c79f7027b016e18454c4aed *D:/wt-data/covtrial-1221/logs/t-04-probe-change.diff
exit 0
```
- The probe before hashes to the old value given, and the probe now hashes to the tester's value.
- My `diff -u` of the two files is r-19-own.diff; diff exited 1, which means the files differ.
- r-20-cmp.txt, whole:
```
cmp exit 0
27c84d4eb92b807b3129f4ed4beb08cdd6f6ef687c79f7027b016e18454c4aed *D:/wt-data/covtrial-1221-rv/r-19-own.diff
exit 0
d9be1ca76ab973c70daa66c7f5312f914088828f
?? engine/tests/covtrial_probe.rs
exit 0
```
- `cmp` exits 0, so my diff and the tester's t-04-probe-change.diff are byte-identical, and they hash the same.
- The diff has seven hunks. All of them are listed under the three points below, so nothing else in the file changed.
- HEAD is still d9be1ca7 and porcelain shows only the probe.

## Point 1: the two columns are written — yes

```rust
    drain_ms: f64,
+    /// The span before the recording work is taken off, and the amount taken off.
+    drain_raw_ms: f64,
+    drain_taken_ms: f64,
 }
```
```rust
         ("drain_ms", format!("{:.3}", st.drain_ms)),
+        ("drain_raw_ms", format!("{:.3}", st.drain_raw_ms)),
+        ("drain_taken_ms", format!("{:.3}", st.drain_taken_ms)),
     ]
```
```rust
-const COLS: [&str; 13] = [
+const COLS: [&str; 15] = [
```
```rust
     "drain_ms",
+    "drain_raw_ms",
+    "drain_taken_ms",
     "minus_count",
```
- **Per trial.** `stats_pairs` puts both figures on each `q` child's result line. `table_row` writes every name in `COLS`, so out/R4.tsv and out/R5.tsv get `drain_raw_ms` and `drain_taken_ms` on every trial row.
- **Summaries.** `timed_run` collects `raws` from `drain_raw_ms` and appends p50, p95 and max to out/R4-summary.tsv and out/R5-summary.tsv:
```rust
+            raws.entry(ci).or_default().push(res.get("drain_raw_ms").and_then(|v| v.parse().ok()).unwrap_or(f64::NAN));
```
```rust
-        "cell\tn\trows\tkept\tdrain_p50_ms\tdrain_p95_ms\tdrain_max_ms\tread_p50\tread_p95\tread_max",
+        "cell\tn\trows\tkept\tdrain_p50_ms\tdrain_p95_ms\tdrain_max_ms\tread_p50\tread_p95\tread_max\tdrain_raw_p50_ms\tdrain_raw_p95_ms\tdrain_raw_max_ms",
```
```rust
+        let w = sorted_finite(&raws[&ci]);
```
```rust
-                "{}\t{}\t{rows}\t{kept}\t{:.3}\t{:.3}\t{:.3}\t{:.0}\t{:.0}\t{:.0}",
+                "{}\t{}\t{rows}\t{kept}\t{:.3}\t{:.3}\t{:.3}\t{:.0}\t{:.0}\t{:.0}\t{:.3}\t{:.3}\t{:.3}",
```
```rust
-                nearest_rank(&r, 100.0)
+                nearest_rank(&r, 100.0),
+                nearest_rank(&w, 50.0),
+                nearest_rank(&w, 95.0),
+                nearest_rank(&w, 100.0)
```
The new summary columns come after the existing ten, so the place of every column the rule reads (`drain_p50_ms`, `drain_p95_ms`, `read_p50`, `read_p95`) is unchanged.

## Point 2: drain_ms is computed as before — yes

```rust
     let drain_ms = ms(total.saturating_sub(d.untimed));
-    RunStats { d, read_bytes: r1.saturating_sub(r0), drain_ms }
+    let drain_raw_ms = ms(total);
+    let drain_taken_ms = ms(d.untimed);
+    RunStats { d, read_bytes: r1.saturating_sub(r0), drain_ms, drain_raw_ms, drain_taken_ms }
```
- The `drain_ms` line is unchanged; it is a context line of the diff.
- The raw figure is the same `total` before the subtraction, and the amount taken off is the same `d.untimed`.
- The written figures are rounded to three decimals. So `drain_raw_ms` minus `drain_taken_ms` equals `drain_ms` up to that rounding.

## Point 3: no timed span moved — yes

- No hunk touches `t0`, `with_params`'s closure, `drain_loop`, `Instant::now()` or `s.elapsed()`, or any R6 code.
- The two new `let` lines in `run_statement` run after the closure has returned `total` and after `r1` is read. The extra formatting happens in `stats_pairs`, after the run.
- So neither the drain clock nor the read-count window holds any new work.

## Outside the ruled change — none that matters for the rule

- **The R1, R2 and R3 tables.** The diff has no change outside the ruled lines. Its only spill-over is the one the tester names: `COLS` is shared, so out/R1.tsv, out/R2.tsv and out/R3.tsv gain the two columns. The tester's note is not exact, though:
  - **R1 and R2 get real values, not "-".** `child_q` (R1) and `child_x` (R2) both emit through `stats_pairs`.
  - **Only R3 shows "-".** `child_a` does not emit the two keys, and `table_row` writes "-" for a missing key.
- **What this does not touch.** None of those figures is timed differently, and the rule in item 2 reads none of them. In those three tables, `minus_count`, `distinct_count` and `plan_file` move two columns to the right, but nothing in the probe reads the tables back by position.
- **R6 is unchanged.** It has its own header and is not in the diff.

REPORT PATH: state/consults/2026-12-21-covering-value-fault-the-trial-run-probe-change-narrow-read-reviewer.md

No call was refused.
