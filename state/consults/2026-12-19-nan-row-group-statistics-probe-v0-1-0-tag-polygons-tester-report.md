**A consult, not gate evidence:** The tester's run of the NaN probe at the v0.1.0 tag's source with polygons in place of the points, ordered by ADV-2026-12-19-08 item 3 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-08-the-nan-fault-is-s1-item-105-replaced-on-main-by-a-docs-piece-one-more-run-at-the-v0-1-0-tag-on-polygons.md`) on node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column`: the probe's three files written with polygon geometry in place of the points, as that item orders, after the run on points at the tag opened none of them (`state/consults/2026-12-19-nan-row-group-statistics-probe-v0-1-0-tag-tester-report.md`), in the worktree D:/wt/nanprobe-v010-b391e436 at the v0.1.0 tag b391e43622056324c56d35cc33065305140a8415, uncommitted.

*Custodian's filing note (2026-12-19): the tester's hand-back, whole, as it arrived (14592 bytes, sha256 dac8ca060217896bff6eed248fa170918f7f4fa17ad6b2dee66bd1646d03f21e); claude-sonnet-5-5 alone by the facts script, its calls on the main checkout by working folder only. By the facts script it made 8 Edit calls; the report shows the one change they make as its last diff, p-03-diff.txt, and calls it the edit. I read its run log `D:/wt-data/nanprobe-v010p-1219/p-05-run.log` for its end (10050 bytes, one test passed, rc=0) and its compare file `D:/wt-data/nanprobe-v010p-1219/p-07-compare.txt` for its last line, `differ 20`. Its report names no report path, as its brief's last rule asks; the path is its brief's. Nothing in it is a ruling.*

---

NAN PROBE v0.1.0 POLYGONS at b391e436: same as main no; one group's NaN rows left out where another's kept yes; stats hold NaN no; Float32 same no; area or limit changes the ids no

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5, from the environment note; I opened no file to confirm). No override and no context handoff. Token usage: not at hand.

Four failure classes for this harness:
- The harness uses the product interface. It calls Dataset::open, AdmittedPredicate::admit and Dataset::stream_with_cancel from the engine built from the tag.
- Every result claim points to a file that exists in D:/wt-data/nanprobe-v010p-1219: p-05-run.log and p-07-compare.txt.
- Operator-facing lines describe this commit only (b391e436 plus the one untracked test file).
- The probe asserts nothing, so "ok" in the log means only that it ran to the end. The tables are read from the printed ids, not from a pass.

## Step 1 (p-01-before.txt, verbatim)
```
b391e43622056324c56d35cc33065305140a8415
rc=0
?? engine/tests/nan_row_group_statistics_probe.rs
rc=0
13461 D:/wt/nanprobe-v010-b391e436/engine/tests/nan_row_group_statistics_probe.rs
90aaccb3b569c6351e5072980843c362c9436d88b19e09dba922f1585576a1e2 *D:/wt/nanprobe-v010-b391e436/engine/tests/nan_row_group_statistics_probe.rs
rc=0
/c above floor
/d above floor
rc=0
```

## p-02-copy.txt (verbatim)
```
rc=0
13461 D:/wt-data/nanprobe-v010p-1219/before.rs
90aaccb3b569c6351e5072980843c362c9436d88b19e09dba922f1585576a1e2 *D:/wt-data/nanprobe-v010p-1219/before.rs
```

## Changed test file
Final size is 13756 bytes. Final sha256 is 335cac6985fe26e5391cc54f8c2c7b2ac596f52b3377f5052ceb48ce99e40900. It is the original file plus the diff below. The full text is on disk in the worktree, and before.rs holds the original. Three edits, built once, no rebuild.

Last diff, p-03-diff.txt, verbatim:
```
--- before.rs	2026-12-19 05:09:12.516910500 +0100
+++ D:/wt/nanprobe-v010-b391e436/engine/tests/nan_row_group_statistics_probe.rs	2026-12-19 05:09:16.889089200 +0100
@@ -41,15 +41,19 @@
         .collect()
 }
 
-fn wkb_point(x: f64, y: f64) -> Vec<u8> {
+fn wkb_polygon(x: f64, y: f64) -> Vec<u8> {
     let mut v = vec![1u8];
+    v.extend_from_slice(&3u32.to_le_bytes());
     v.extend_from_slice(&1u32.to_le_bytes());
-    v.extend_from_slice(&x.to_le_bytes());
-    v.extend_from_slice(&y.to_le_bytes());
+    v.extend_from_slice(&5u32.to_le_bytes());
+    for (px, py) in [(x, y), (x + 0.5, y), (x + 0.5, y + 0.5), (x, y + 0.5), (x, y)] {
+        v.extend_from_slice(&px.to_le_bytes());
+        v.extend_from_slice(&py.to_le_bytes());
+    }
     v
 }
 
-/// Points all inside x 2600000..2600010, y 1200000..1200010 (EPSG:2056).
+/// Polygons all inside x 2600000..2600010, y 1200000..1200010 (EPSG:2056).
 fn batch_for(schema: &Arc<Schema>, first_id: i64, values: &[f64], f32col: bool) -> RecordBatch {
     let n = values.len();
     let ids: Vec<i64> = (0..n as i64).map(|i| first_id + i).collect();
@@ -58,7 +62,7 @@
     for id in &ids {
         let x = 2_600_000.0 + *id as f64;
         let y = 1_200_000.0 + *id as f64;
-        geoms.append_value(wkb_point(x, y));
+        geoms.append_value(wkb_polygon(x, y));
         xs.push(x);
         ys.push(y);
     }
@@ -69,8 +73,8 @@
         vec![
             Arc::new(Float64Array::from(xs.clone())) as ArrayRef,
             Arc::new(Float64Array::from(ys.clone())),
-            Arc::new(Float64Array::from(xs)),
-            Arc::new(Float64Array::from(ys)),
+            Arc::new(Float64Array::from(xs.iter().map(|v| v + 0.5).collect::<Vec<f64>>())),
+            Arc::new(Float64Array::from(ys.iter().map(|v| v + 0.5).collect::<Vec<f64>>())),
         ],
         None,
     );
@@ -113,7 +117,7 @@
                     \"xmax\":[\"bbox\",\"xmax\"],\"ymax\":[\"bbox\",\"ymax\"]}}";
     let geo = format!(
         "{{\"version\":\"1.1.0\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
-          \"encoding\":\"WKB\",\"geometry_types\":[\"Point\"],\"covering\":{covering},\"crs\":{}}}}}}}",
+          \"encoding\":\"WKB\",\"geometry_types\":[\"Polygon\"],\"covering\":{covering},\"crs\":{}}}}}}}",
         LV95_PROJJSON
     );
     let props = WriterProperties::builder()
```

## Files written (p-06-files.txt) and row groups
Opens were Ok for all three files. Statistics for `f` are verbatim from p-05-run.log (v0.1.0 polygons), beside main's log.

| File | Path | Size | sha256 | Row groups |
|---|---|---|---|---|
| S1 | D:/wt-data/nanprobe-v010p-1219/files/s1.parquet | 5251 | 412a1b28b84a938ad1f5ee9a00251f32b9f5bcfb80beda4a2d2529baa1870701 | 1 |
| S2 | D:/wt-data/nanprobe-v010p-1219/files/s2.parquet | 7077 | 9833fe10bfcb41406003dae3b956ea47bfd6c439fa39b51d6e0bfd0305588118 | 2 |
| S3 | D:/wt-data/nanprobe-v010p-1219/files/s3.parquet | 7007 | 13b486963127d65e0280059ee66de0cf97415bc240acdb3da168dd53c44f8bab | 2 |

Main's files differ in size and hash because main's geometries are points. Main's sizes are 4858, 6363 and 6293.

Statistics of `f` (this run first, then main):

S1 group 0 has 3 rows.
- This run: `min=-2.0 (bits 0xc000000000000000, is_nan=false) max=-1.0 (bits 0xbff0000000000000, is_nan=false) null_count=Some(0) distinct=None`
- Main: identical.

S2 group 0 has 2 rows.
- This run: `min=-2.0 (bits 0xc000000000000000, is_nan=false) max=-2.0 (bits 0xc000000000000000, is_nan=false) null_count=Some(0) distinct=None`
- Main: identical.

S2 group 1 has 3 rows.
- This run: `min=1.0 (bits 0x3ff0000000000000, is_nan=false) max=3.0 (bits 0x4008000000000000, is_nan=false) null_count=Some(0) distinct=None`
- Main: identical.

S3 group 0 has 2 rows, FLOAT.
- This run: `min=-2.0 (bits 0xc0000000, is_nan=false) max=-2.0 (bits 0xc0000000, is_nan=false) null_count=Some(0) distinct=None`
- Main: identical.

S3 group 1 has 3 rows, FLOAT.
- This run: `min=1.0 (bits 0x3f800000, is_nan=false) max=3.0 (bits 0x40400000, is_nan=false) null_count=Some(0) distinct=None`
- Main: identical.

## Tables
Each cell is the delivered ids, then the set it matches, from the log's "=> matches" text. Expected sets are A = NaN above all numbers and equal to NaN, B = IEEE. Plain, bbox and limit had the same ids in every row. Each stream ended `ended Ok (None)`.

**S1** (open Ok, f is Float64; rows 1:-2, 2:NaN, 3:-1)

| Filter | Plain | Bbox | Limit | expectedA | expectedB |
|---|---|---|---|---|---|
| f > 0 | [] matches B | [] matches B | [] matches B | [2] | [] |
| f >= 0 | [] matches B | [] matches B | [] matches B | [2] | [] |
| f > 1e200 | [] matches B | [] matches B | [] matches B | [2] | [] |
| NOT (f > 0) | [1,2,3] matches B | [1,2,3] matches B | [1,2,3] matches B | [1,3] | [1,2,3] |
| f <> 1 | [1,2,3] matches A and B | same | same | [1,2,3] | [1,2,3] |

**S2** (open Ok, f is Float64; rows 1:-2, 2:NaN | 3:1, 4:NaN, 5:3)

| Filter | Plain | Bbox | Limit | expectedA | expectedB |
|---|---|---|---|---|---|
| f > 0 | [3,4,5] matches NEITHER | [3,4,5] matches NEITHER | [3,4,5] matches NEITHER | [2,3,4,5] | [3,5] |
| f >= 0 | [3,4,5] matches NEITHER | [3,4,5] matches NEITHER | [3,4,5] matches NEITHER | [2,3,4,5] | [3,5] |
| f > 1e200 | [] matches B | [] matches B | [] matches B | [2,4] | [] |
| NOT (f > 0) | [1] matches A | [1] matches A | [1] matches A | [1] | [1,2,4] |
| f <> 1 | [1,2,4,5] matches A and B | same | same | [1,2,4,5] | [1,2,4,5] |

**S3** (open Ok, f is Float32)

| Filter | Plain | Bbox | Limit |
|---|---|---|---|
| all five filters | admit refused, so no variant ran | not run | not run |

Verbatim refusal for each of the five filters, where `<text>` is the filter text:
```
S3 FILTER `<text>` admit refused: refused: `f` cannot be filtered on — refused: `f` cannot be published as an attribute — type is Float32. The bundle carries doubles; widening f32 to f64 is exact but it is still a conversion this engine was not asked to perform, and a consumer reading `float64` would be told the source held one. Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids
```

Same as main: no
- S1 and S2 are identical to main: all 30 lines, with no difference.
- S3 differs in all 20 of its lines (15 on main, 5 here).
- Main delivered S3 ids for all five filters.
- v0.1.0 refuses all five at admit because f is Float32.

## p-07-compare.txt
The script is compare.mjs. The two `FILE` and statistics lines are not compared by the script. Main's 15 S3 lines are the same as main's S2 lines (S3 matched S2 on main). They are therefore the same as this run's S2 table, apart from the S3 tag. Each is the form `MAIN-ONLY S3 FILTER <text> [<variant>] delivered=.. expectedA=.. expectedB=.. => matches ..`. The 5 `V010P-ONLY` lines are the refusal above, one per filter. The script's last line:
```
differ 20
```
The 20 lines are 15 `MAIN-ONLY S3 FILTER` lines and 5 `V010P-ONLY S3 FILTER` lines (admit refused). The whole file is on disk.

NaN-row-left-out line: yes. In S2, under `f > 0` and `f >= 0` (plain, bbox and limit), id 2 (NaN, group 0) is left out while id 4 (NaN, group 1) is kept. Under `NOT (f > 0)` it is the other way: id 4 is left out and id 2 is kept.

## Reading (labelled as my reading)
- The tag's engine, on polygons, shows the same S2 pattern as main. Group 0 has max -2.0, so `f > 0` prunes the whole group and its NaN (id 2). Group 1 is kept, and its NaN (id 4) is delivered.
- Statistics hold no NaN in either group. They are plain finite min and max, and null_count is 0.
- `f > 1e200` prunes both groups and delivers nothing, where A expects [2,4].
- S1 has only one group, and its max of -1.0 means `f > 0` prunes everything.
- Bbox and limit never change the ids.
- Float32 differs from main, because v0.1.0 refuses to filter a Float32 column. That is a refusal, not a different set of ids.
- With the polygons the opens succeed, so the earlier all-refused run was due to the geometry type alone.

## Builds and runs
Build, p-04, exit code 0:
```
cd D:/wt/nanprobe-v010-b391e436 && powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "nan probe v0.1.0 polygons: build" -Minutes 60 -MaxWaitMinutes 60 >> D:/wt-data/nanprobe-v010p-1219/m-04-hold.txt 2>&1 && CARGO_TARGET_DIR=D:/wt-targets/nanprobe-v010-1219 TMP=D:/wt-data/nanprobe-v010p-1219/tmp TEMP=D:/wt-data/nanprobe-v010p-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 NANPROBE_FILES=D:/wt-data/nanprobe-v010p-1219/files timeout 3600 cargo test --locked -p spatial-engine --test nan_row_group_statistics_probe --no-run > D:/wt-data/nanprobe-v010p-1219/p-04-norun.log 2>&1 ; rc=$? ; powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 release -Project SpatialIDE >> D:/wt-data/nanprobe-v010p-1219/m-04-hold.txt 2>&1 ; echo "rc=$rc" >> D:/wt-data/nanprobe-v010p-1219/p-04-norun.log
```
- Build ended about 04:09:38Z, and the build was 9.06s.
- The start time is not recorded in the hold file. The step 3 files carry a local timestamp of 05:09 +0100, so the whole session was around 04:09Z.

Run, p-05, exit code 0:
```
cd D:/wt/nanprobe-v010-b391e436 && powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "nan probe v0.1.0 polygons: run" -Minutes 15 -MaxWaitMinutes 60 >> D:/wt-data/nanprobe-v010p-1219/m-05-hold.txt 2>&1 && CARGO_TARGET_DIR=D:/wt-targets/nanprobe-v010-1219 TMP=D:/wt-data/nanprobe-v010p-1219/tmp TEMP=D:/wt-data/nanprobe-v010p-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 NANPROBE_FILES=D:/wt-data/nanprobe-v010p-1219/files timeout 900 cargo test --locked -p spatial-engine --test nan_row_group_statistics_probe -- --nocapture --test-threads=1 > D:/wt-data/nanprobe-v010p-1219/p-05-run.log 2>&1 ; rc=$? ; powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 release -Project SpatialIDE >> D:/wt-data/nanprobe-v010p-1219/m-05-hold.txt 2>&1 ; echo "rc=$rc" >> D:/wt-data/nanprobe-v010p-1219/p-05-run.log
```
- The run ended about 04:09:51Z. The test reported `1 passed ... finished in 0.31s`.
- Both rc were 0, so there are no last-30-lines to give.

## Hold lines (masked)
Neither hold file has a waiting or granted line or a time, only these. No other project's name appeared.
- m-04: `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:48924 also=bash.exe:66660 (commands started from now on inherit it; release when done)`, then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:48924 affinity=FFFF (cores 0-15)`.
- m-05: `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:83748 also=bash.exe:33132 (commands started from now on inherit it; release when done)`, then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:83748 affinity=FFFF (cores 0-15)`.

## Floors
The floor held at all four checks: before step 1, after the edit, after the build, and after step 8. Each gave `/c above floor` and `/d above floor`.

## Step 8 (p-08-after.txt)
- HEAD is b391e43622056324c56d35cc33065305140a8415.
- Porcelain is exactly `?? engine/tests/nan_row_group_statistics_probe.rs`.
- The test file's sha256 is 335cac69...0900.
- The only process whose command line held `nanprobe-v010` was `powershell.exe` pid 49804. That was my own listing query, and I did not stop it.
- I stopped no process.
- The test file, parquet files and target are left in place.

## Files I wrote
- Folder D:/wt-data/nanprobe-v010p-1219: before.rs, compare.mjs, m-04-hold.txt, m-05-hold.txt, p-01-before.txt, p-02-copy.txt, p-03-diff.txt, p-04-norun.log, p-05-run.log, p-06-files.txt, p-07-compare.txt, p-08-after.txt, and files/s1.parquet, s2.parquet, s3.parquet.
- tmp/ was created and used as TMP.
- In the worktree I changed only D:/wt/nanprobe-v010-b391e436/engine/tests/nan_row_group_statistics_probe.rs.
- The report file named as REPORT PATH is not written by me. The report is this message.

## Departures
- I also changed the doc comment above batch_for from "Points" to "Polygons". That was not in the brief, and it affects nothing printed.
- The comment text still says "x 2600000..2600010", which is unchanged.
- The hold files carry no waiting and granted times, only the hold and release lines.
- Times are approximate from the file times (+0100 local) and `date -u`, not from the hold files.
- The brief's PREFIX env block was spelled out in full, as asked.
- p-07-compare.txt carries the step 7 output, so the p- numbers run 04, 05, 06, 07 and 08, not the NN the brief left open.

No call was refused.
