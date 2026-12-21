COVTRIAL PROBE CHANGE: DONE; old hash match yes; new sha256 07f2bc650a088e2bae901a7329946e7eb7a73cf5a7c1b605ce52e9e5706c7ba6; diff lines 96; porcelain only the probe yes; floors held yes

Not compiled, as before. I ran no cargo, build or test.

Steps run:
- The old hash was 84df960285cb0e7c828c9f6b1739a8d6ec4750df6722e70809656491e2242299 before the change, as ordered. The copy is D:/wt-data/covtrial-1221/logs/t-03-probe-before.rs (cp -n, exit 0, same hash).
- The change was made with Edit, in the probe only.
- diff -u wrote D:/wt-data/covtrial-1221/logs/t-04-probe-change.diff. Exit code 1 (files differ), 96 lines.
- New size: 83200 bytes (it was 82377).

Diff, whole:
```
--- D:/wt-data/covtrial-1221/logs/t-03-probe-before.rs	2026-12-21 09:03:01.066616300 +0100
+++ D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs	2026-12-21 09:03:18.197360400 +0100
@@ -1260,6 +1260,9 @@
     d: Drain,
     read_bytes: u64,
     drain_ms: f64,
+    /// The span before the recording work is taken off, and the amount taken off.
+    drain_raw_ms: f64,
+    drain_taken_ms: f64,
 }
 
 /// One statement on a fresh connection's behalf: `read_bytes` and `drain_ms` span from just before
@@ -1291,7 +1294,9 @@
         None => stop(13, "io_read_bytes returned None"),
     };
     let drain_ms = ms(total.saturating_sub(d.untimed));
-    RunStats { d, read_bytes: r1.saturating_sub(r0), drain_ms }
+    let drain_raw_ms = ms(total);
+    let drain_taken_ms = ms(d.untimed);
+    RunStats { d, read_bytes: r1.saturating_sub(r0), drain_ms, drain_raw_ms, drain_taken_ms }
 }
 
 fn explain_text(conn: &duckdb::Connection, sql: &str, path: &str, area: Option<Bbox>) -> String {
@@ -1342,6 +1347,8 @@
         ("max_mem", st.d.max_mem.to_string()),
         ("read_bytes", st.read_bytes.to_string()),
         ("drain_ms", format!("{:.3}", st.drain_ms)),
+        ("drain_raw_ms", format!("{:.3}", st.drain_raw_ms)),
+        ("drain_taken_ms", format!("{:.3}", st.drain_taken_ms)),
     ]
 }
 
@@ -1777,7 +1784,7 @@
     s
 }
 
-const COLS: [&str; 13] = [
+const COLS: [&str; 15] = [
     "case",
     "setting_used",
     "rows",
@@ -1788,6 +1795,8 @@
     "max_mem",
     "read_bytes",
     "drain_ms",
+    "drain_raw_ms",
+    "drain_taken_ms",
     "minus_count",
     "distinct_count",
     "plan_file",
@@ -1838,6 +1847,7 @@
     let mut first_seen: HashMap<usize, (String, String)> = HashMap::new();
     let mut drain: HashMap<usize, Vec<f64>> = HashMap::new();
     let mut reads: HashMap<usize, Vec<f64>> = HashMap::new();
+    let mut raws: HashMap<usize, Vec<f64>> = HashMap::new();
     for t in 0..TRIALS {
         let order: Vec<usize> = (0..n).map(|p| (p + t) % n).collect();
         println!("{name} ORDER trial {t}: {order:?}");
@@ -1858,21 +1868,23 @@
             }
             drain.entry(ci).or_default().push(res.get("drain_ms").and_then(|v| v.parse().ok()).unwrap_or(f64::NAN));
             reads.entry(ci).or_default().push(res.get("read_bytes").and_then(|v| v.parse().ok()).unwrap_or(f64::NAN));
+            raws.entry(ci).or_default().push(res.get("drain_raw_ms").and_then(|v| v.parse().ok()).unwrap_or(f64::NAN));
             append_line(&table, &table_row(c, t, pos, &res));
         }
     }
     append_line(
         &summary,
-        "cell\tn\trows\tkept\tdrain_p50_ms\tdrain_p95_ms\tdrain_max_ms\tread_p50\tread_p95\tread_max",
+        "cell\tn\trows\tkept\tdrain_p50_ms\tdrain_p95_ms\tdrain_max_ms\tread_p50\tread_p95\tread_max\tdrain_raw_p50_ms\tdrain_raw_p95_ms\tdrain_raw_max_ms",
     );
     for (ci, c) in cells.iter().enumerate() {
         let d = sorted_finite(&drain[&ci]);
         let r = sorted_finite(&reads[&ci]);
+        let w = sorted_finite(&raws[&ci]);
         let (rows, kept) = first_seen.get(&ci).cloned().unwrap_or_default();
         append_line(
             &summary,
             &format!(
-                "{}\t{}\t{rows}\t{kept}\t{:.3}\t{:.3}\t{:.3}\t{:.0}\t{:.0}\t{:.0}",
+                "{}\t{}\t{rows}\t{kept}\t{:.3}\t{:.3}\t{:.3}\t{:.0}\t{:.0}\t{:.0}\t{:.3}\t{:.3}\t{:.3}",
                 c.label(),
                 d.len(),
                 nearest_rank(&d, 50.0),
@@ -1880,7 +1892,10 @@
                 nearest_rank(&d, 100.0),
                 nearest_rank(&r, 50.0),
                 nearest_rank(&r, 95.0),
-                nearest_rank(&r, 100.0)
+                nearest_rank(&r, 100.0),
+                nearest_rank(&w, 50.0),
+                nearest_rank(&w, 95.0),
+                nearest_rank(&w, 100.0)
             ),
         );
     }
```

New columns:
- Per-trial tables: `drain_raw_ms` (the span from just before `prepare` to the end of the iterator, before the recording work is taken off) and `drain_taken_ms` (the recording work taken off). They come right after `drain_ms`.
- R4 and R5 summaries: `drain_raw_p50_ms`, `drain_raw_p95_ms`, `drain_raw_max_ms`, appended after `read_max`.
- `drain_ms` and its summary columns are computed as before: `total.saturating_sub(d.untimed)`. The statement text, the parameters and the timed span are unchanged. Raw plus taken is not the same as total by construction, only raw minus taken equals `drain_ms` (up to saturation).

Two readings of the order:
- The two per-trial columns come from the shared `COLS` list, so the R1, R2 and R3 tables also get them. Cells that produce no such figures (kinds a, p, make) show `-`. R4 and R5 tables are the ones ordered. This changes no timed span. If you want them only in R4 and R5, say so.
- The raw time is summarised by the same nearest-rank function and the same 20 trials as `drain_ms`.

The R6 tables are untouched: `timed_run_r6` and its summary are not in the diff, and their columns are the same as before.

The probe's header comment still describes `drain_ms` as before. It has no mention of the new columns. I left the comment alone to keep the change to the ordered edit.

Post-change checks:
```
porcelain: ?? engine/tests/covtrial_probe.rs
/c above floor
/d above floor
sha256 07f2bc650a088e2bae901a7329946e7eb7a73cf5a7c1b605ce52e9e5706c7ba6  covtrial_probe.rs
size 83200 bytes
```
Files: D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs, D:/wt-data/covtrial-1221/logs/t-03-probe-before.rs, D:/wt-data/covtrial-1221/logs/t-04-probe-change.diff.

REPORT PATH: state/consults/2026-12-21-covering-value-fault-the-trial-run-probe-change-tester-report.md

No call was refused.
