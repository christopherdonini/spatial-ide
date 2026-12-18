**A consult, not gate evidence:** the second run of the wide-decimal question, ordered by ADV-2026-12-18-40 item 1 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-40-one-more-run-at-v0-1-0-with-polygon-files-and-the-same-files-at-release-v0-2.md`), at v0.1.0's commit b391e43622056324c56d35cc33065305140a8415 and at the tip of release/v0.2, on the same polygon files; filed as a consult, as the first run was (`state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md`).
*Custodian's filing note (2026-12-18): the tester's hand-back, whole, as it arrived (16739 bytes, sha256 43c7c37226b6eec1ac85ee5cf7913791f9d95724872e420b3707c0773f7e0416); the tester aadb9388db7d5e2e5, resumed, claude-sonnet-5-5 alone by the facts script, its hits on the main checkout in this resume by the working folder alone. Checked by script before filing: the two probe copies as they stand in D:/wt/widedec-v02 and D:/wt/widedec-v010 at the sizes and sha256 the report gives; the four polygon files at the sizes and sha256 of its table (d38 4485 B sha256 959f1a791ccd0e5025361ada5b12f5a3b9cb31ebadc1e5e4090c7d0f80fc92d4; d39 4515 B sha256 c64b0586c8b25ed0eaa7bed90944de1a507b64ec8498907fe2fec265ffb87e8d; d57 4586 B sha256 95ced0c9e399aed3e8113fd8c7184a8521d2c94367b0214c9b548de6c0d7dfc6; d76 4668 B sha256 d32bcb9e464573fef733106c5d0f54953cab01d0b3cebd6e5845d991b2fb5ea1); both run logs ending rc=0 with four opens Ok each. No released binary was run; the probe was built from source at both commits, uncommitted.*

---

WIDE DECIMAL RUN 2 at b391e436 and 7f366ca6c, polygon files: opens at the tag D38 Ok D39 Ok D57 Ok D76 Ok; at the tag d reported D38 Decimal128(38, 0), D39 Float64, D57 Float64, D76 Float64; attribute gate at the tag D38 sets aside (AttributeUnpublishable), D39 admits, D57 admits, D76 admits; F1 at the tag seen at 39; F2 at the tag seen at 57 and 76; equality ids at the tag D38 all three refused (ColumnNotFilterable), D39 {} {} {} (none, -500 included), D57 {1,2} {1,2} {4}, D76 {1,2} {1,2} {4}; the branch on the same files as on the point files yes; no released binary was run

Model: Claude Sonnet 5.5 (named by the harness note; I opened no file to check). No override, no handoff.

## Checks before anything else (p-13-checks2.txt, verbatim)
```
== git -C D:/wt/widedec-v010 rev-parse HEAD
b391e43622056324c56d35cc33065305140a8415
rc=0
== git -C D:/wt/widedec-v010 status --porcelain
?? engine/tests/wide_decimal_probe.rs
rc=0
== sha256sum D:/wt/widedec-v010/engine/tests/wide_decimal_probe.rs
3760cdd7d43f8c74417fec7b8c623f31356e1752656bc0a293c03c89b8f735a9 *D:/wt/widedec-v010/engine/tests/wide_decimal_probe.rs
rc=0
== git -C D:/wt/widedec-v02 rev-parse HEAD
7f366ca6c2423c1c96e935acf405cc5b39f17f74
rc=0
== git -C D:/wt/widedec-v02 status --porcelain
?? engine/tests/wide_decimal_probe.rs
rc=0
== sha256sum D:/wt/widedec-v02/engine/tests/wide_decimal_probe.rs
58d9db9b19b45061ad500af30e8deec9cf07f95afc2a13892e92148da42f31be *D:/wt/widedec-v02/engine/tests/wide_decimal_probe.rs
rc=0
== files-poly holds .parquet?
ls: cannot access 'D:/wt-data/widedec-1218/files-poly': No such file or directory
rc=2
== floor check
/c above floor
/d above floor
rc=0
```
Every expected value matched. The folder files-poly did not exist (so it held no .parquet file); the test created it.

## The probe changes, whole
Both copies got the same three edits, made with the Edit tool. The copies before the change are saved as p-14-w2-probe-before-poly.rs (sha256 58d9db9b…31be) and p-15-w1-probe-before-poly.rs (sha256 3760cdd7…35a9). The W1 copy keeps its three changes for the tag's own calls (resolve_projection, stream_for_publish, the unit-returning admit_attribute_type arm) from the first report.

W2 diff (p-16-w2-poly-diff.txt):
```
--- p-14-w2-probe-before-poly.rs
+++ D:/wt/widedec-v02/engine/tests/wide_decimal_probe.rs
@@ -71,18 +71,32 @@
-fn point_wkb(x: f64, y: f64) -> Vec<u8> {
+/// Little-endian ISO WKB for a Polygon: one closed counter-clockwise ring, a square of half-side 10
+/// around (x, y).
+fn polygon_wkb(x: f64, y: f64) -> Vec<u8> {
+    let h = 10.0;
+    let ring = [
+        [x - h, y - h],
+        [x + h, y - h],
+        [x + h, y + h],
+        [x - h, y + h],
+        [x - h, y - h],
+    ];
     let mut out = vec![1u8];
+    out.extend_from_slice(&3u32.to_le_bytes());
     out.extend_from_slice(&1u32.to_le_bytes());
-    out.extend_from_slice(&x.to_le_bytes());
-    out.extend_from_slice(&y.to_le_bytes());
+    out.extend_from_slice(&5u32.to_le_bytes());
+    for p in ring {
+        out.extend_from_slice(&p[0].to_le_bytes());
+        out.extend_from_slice(&p[1].to_le_bytes());
+    }
     out
 }
 
@@ ... @@ fn write_file
-        geoms.append_value(point_wkb(
+        geoms.append_value(polygon_wkb(
@@ ... @@
-          \"encoding\":\"WKB\",\"geometry_types\":[\"Point\"],\"crs\":{}}}}}}}",
+          \"encoding\":\"WKB\",\"geometry_types\":[\"Polygon\"],\"crs\":{}}}}}}}",
```
(The hunk headers in the file are `@@ -71,18 +71,32 @@`, `@@ -144... @@`-style; the three hunks above are the whole diff, and the file is p-16-w2-poly-diff.txt.)

W1 diff (p-17-w1-poly-diff.txt): the same three hunks, byte for byte, against p-15-w1-probe-before-poly.rs. Its lines are the same as the W2 diff's, with the same line numbers (71 and so on).

New copies:
- W2: size 22504, sha256 dbd1421256e8818eeb5a5308e985c8449b7993a307d5a6271d88bc3d8885bc59.
- W1: size 22531, sha256 b9d659457c5404a0f212a62aa569eaa55514c1a14b53dbfe0067846894fcc9c1.

The polygon is one closed counter-clockwise ring, a square of half-side 10 around each row's point (x = 2600000 + 100 i, y = 1200000 + 100 i), little-endian WKB type 3. The decimal columns, precisions, values, `k`, projections and filters did not change. Neither copy had a build error of mine.

## The four new files (files-poly; written by the W2 run, read by the W1 run, never rewritten)
| file | size | sha256 |
|---|---|---|
| d38 | 4485 | 959f1a791ccd0e5025361ada5b12f5a3b9cb31ebadc1e5e4090c7d0f80fc92d4 |
| d39 | 4515 | c64b0586c8b25ed0eaa7bed90944de1a507b64ec8498907fe2fec265ffb87e8d |
| d57 | 4586 | 95ced0c9e399aed3e8113fd8c7184a8521d2c94367b0214c9b548de6c0d7dfc6 |
| d76 | 4668 | d32bcb9e464573fef733106c5d0f54953cab01d0b3cebd6e5845d991b2fb5ea1 |

The probe prints these figures in both logs, and they are the same in both. Column `d`, verbatim from the probe:
- d38: `physical=FIXED_LEN_BYTE_ARRAY type_length=16 logical=Some(Decimal { scale: 0, precision: 38 }) converted=DECIMAL precision=38 scale=0`
- d39: `type_length=17 ... precision: 39 ... precision=39 scale=0`
- d57: `type_length=24 ... precision: 57`
- d76: `type_length=32 ... precision: 76`

Values as written: `id=1 d=9007199254740992 k=1`, `id=2 d=9007199254740993 k=2`, `id=3 d=1 k=3`, `id=4 d=-500 k=4`, `id=5 d=null k=5`. The probe confirmed each file's sha256 was unchanged by its run. The first run's files folder (files) was not touched; its five sha256 values after the runs are as in the first report (p-22-after2.txt).

## At the tag (b391e436), from p-21-run-v010-poly.log
Log header: `PROBE manifest dir: D:\wt\widedec-v010\engine`, "the folder holds .parquet files; reading them, writing none", `test result: ok. 1 passed`, rc=0. All four opens are `OPEN: Ok`, `duckdb_version: v1.5.5`. The geometry gate no longer refuses: the unprojected stream delivers ids [1, 2, 3, 4, 5] (5 rows) with geometry decoded as `List(non-null List(non-null FixedSizeList(2 x non-null Float64 ...` for every file.

**D38**
- Open reports `d`: `type Decimal128(38, 0)`.
- Attribute gate: `attribute admission: SET ASIDE, Display=refused: `d` cannot be published as an attribute — type is Decimal128(38, 0), which is not in the admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, float64). Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids`.
- Projection `d` and `d,k`: `projection REFUSED` with that text, Debug `AttributeUnpublishable { column: "d", detail: "type is Decimal128(38, 0), which is not in the admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, float64)" }`. The `k` projection streams (ids 1 to 5, values 1 to 5 EQUAL).
- Values delivered: none, since `d` is refused.
- The three equality filters: each `admission REFUSED Display: refused: `d` cannot be filtered on — refused: `d` cannot be published as an attribute — ...` (Debug begins `ColumnNotFilterable { column: "d", reason: ...`, whole text in the log). No ids. The `k = 3` filter delivers {3}, SAME AS written.

**D39** (17 bytes)
- Open reports `d`: `type Float64`. Gate: `admitted (this commit's admit_attribute_type returns unit)`.
- Values (projection d,k), written against delivered:
```
id 1: written=9007199254740992 delivered=649037107316853453566312041152512 [Float64 bits=0x46c0000000000000 exact_int=649037107316853453566312041152512] DIFFERENT
id 2: written=9007199254740993 delivered=649037107316853453566312041152512 [Float64 bits=0x46c0000000000000 exact_int=649037107316853453566312041152512] DIFFERENT
id 3: written=1 delivered=72057594037927936 [Float64 bits=0x4370000000000000 exact_int=72057594037927936] DIFFERENT
id 4: written=-500 delivered=-35956739424926040064 [Float64 bits=0xc3ff300000000000 exact_int=-35956739424926040064] DIFFERENT
id 5: written=null delivered=null [Float64] EQUAL
```
`k` was EQUAL at all five ids.
- Filters: `d = 9007199254740992` ids delivered {} (written [1]); `d = 9007199254740993` {} (written [2]); `d = -500` {} (written [4]). All three are DIFFERENT FROM the ids written, each stream ended normally after 0 items. `k = 3` {3}.

**D57** (24 bytes)
- Open reports `d`: `type Float64`. Gate: admitted.
- Values:
```
id 1: written=9007199254740992 delivered=9007199254740992 [Float64 bits=0x4340000000000000 exact_int=9007199254740992] EQUAL
id 2: written=9007199254740993 delivered=9007199254740992 [Float64 bits=0x4340000000000000 exact_int=9007199254740992] DIFFERENT
id 3: written=1 delivered=1 [Float64 bits=0x3ff0000000000000 exact_int=1] EQUAL
id 4: written=-500 delivered=-500 [Float64 bits=0xc07f400000000000 exact_int=-500] EQUAL
id 5: written=null delivered=null [Float64] EQUAL
```
- Filters: `d = 9007199254740992` {1, 2} (written [1]), `d = 9007199254740993` {1, 2} (written [2]), both DIFFERENT FROM the ids written; `d = -500` {4} (written [4]) SAME AS; `k = 3` {3}.

**D76** (32 bytes): identical to D57 line for line (I compared the d57 and d76 sections of this log mechanically with `diff`, after dropping the file header lines, the column `d` line and the read-back type line; no difference, rc 0). Gate: admitted. Equality ids {1, 2}, {1, 2}, {4}.

## At the tip of release/v0.2 (7f366ca6c), same files, from p-19-run-v02-poly.log
Log: "the folder holds no .parquet file; writing the files", `test result: ok. 1 passed`, rc=0. All four opens `OPEN: Ok`, `duckdb_version: v1.5.5`.
- D38: `d` Decimal128(38, 0); gate SET ASIDE (`AttributeUnpublishable`, text as at the tag); live projection `d` and `d,k` refused (`TypeNotAdmitted`, "...not supported for live attribute display..."); `k` streams; the three `d` filters refused (`Filter(ColumnNotFilterable ...`); `k = 3` {3}.
- D39: `d` Float64, admitted; the same wrong values as at the tag (649037107316853453566312041152512, 72057594037927936, -35956739424926040064, null); equality filters {} {} {}.
- D57 and D76: `d` Float64, admitted; 992 EQUAL, 993 delivered as 9007199254740992 DIFFERENT, 1 and -500 EQUAL; equality ids {1, 2}, {1, 2}, {4}.

**Comparison of W2's lines with its lines on the point files.** I extracted each log from "=== FILE d38" to "PROBE: done" (357 lines each; the point run had no X section in the extract because I took it to the line before "=== FILE x") and ran `diff` (output saved: s-cmp-v02-poly-vs-point.diff). Every difference is one of two kinds: the file's path, size and sha256 lines, and the decoded geometry type in the "schema as decoded" lines (a point FixedSizeList against the polygon List of rings). No line for `d` differs: types, gate lines, values, hex bits and filter ids are the same. So the branch gives the same on the polygon files as on the point files: yes.

**Tag against branch on the same files** (`diff` of the two polygon extracts, s-cmp-v02-vs-v010-poly.diff): the opens, the types reported for `d`, every delivered value and every filter id are the same. The lines that differ are wording only:
- W2 prints `admitted, emitted as <type>`; the probe's W1 copy prints `admitted (this commit's admit_attribute_type returns unit)`.
- For D38 the projection refusal is W2's `TypeNotAdmitted` "not supported for live attribute display" sentence; the tag's is the publish `AttributeUnpublishable` sentence, quoted above.
- The filter refusal's Debug has the wrapper `Filter(ColumnNotFilterable ...` at W2 and `ColumnNotFilterable ...` at the tag; the Display text is the same.

## Readings (mine, not quotes)
- **F1 at the tag:** seen at precision 39 (17 bytes, not a multiple of 8). Each non-null value comes back multiplied by 72057594037927936 (2 to the 56th, by my arithmetic), and the equality filters return no row at all.
- **F2 at the tag:** seen at 57 and 76 (24 and 32 bytes, widths that decode right). 9007199254740993 comes back as 9007199254740992, and both big-integer equality filters return two ids where one was written.
- **D38 at the tag:** the open reports Decimal128(38, 0), the gate sets it aside, and no value or filter on `d` is delivered.
- The tag therefore behaves as the branch does on these files, for the open, the gate, the values and the ids.

No released binary was run. Everything above was built from source in the two worktrees. The tag's projected stream is the one for a publish: `stream_for_publish` (ordered by identity, with the publish batch policy), the only projected stream at that commit, and `resolve_projection` for the projection.

## Builds and runs
Command shape, as before: `cd D:/wt/<worktree> && powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "wide decimal probe: <build|run>" -Minutes <60|15> -MaxWaitMinutes 30 >> <m-file> 2>&1 && CARGO_TARGET_DIR=<target> TMP=D:/wt-data/widedec-1218/tmp TEMP=D:/wt-data/widedec-1218/tmp WIDEDEC_FILES=D:/wt-data/widedec-1218/files-poly timeout <3600|900> cargo test --locked -p spatial-engine --test wide_decimal_probe <--no-run | -- --nocapture --test-threads=1> > <p-log> 2>&1 ; rc=$? ; <machine.ps1 release -Project SpatialIDE >> <m-file> 2>&1> ; echo "rc=$rc" >> <p-log>`. No WIDEDEC_X was set.

| step | target | log | hold file | rc | end (UTC, file mtime) |
|---|---|---|---|---|---|
| W2 build | widedec-v02 | p-18-norun-v02-poly.log | m-08-hold.txt | 0 (cargo 11.18 s) | 18:43:58 |
| W2 run | widedec-v02 | p-19-run-v02-poly.log | m-09-hold.txt | 0 (test 0.33 s) | 18:44:10 |
| W1 build | widedec-v010 | p-20-norun-v010-poly.log | m-10-hold.txt | 0 (cargo 12.07 s) | 18:44:38 |
| W1 run | widedec-v010 | p-21-run-v010-poly.log | m-11-hold.txt | 0 (test 0.31 s) | 18:44:52 |

One build per worktree, one run each. No nonzero end.

Hold lines (each m-08 to m-11 file holds exactly these two lines; no "waiting" or "granted" lines were printed; no other project is named):
```
MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)
```
Floors: held at every check: before the changes (p-13), after the probe changes, after each build, and after the runs (p-22-after2.txt: "/c above floor", "/d above floor").

After state (p-22-after2.txt): W2 HEAD 7f366ca6c2423c1c96e935acf405cc5b39f17f74 and W1 HEAD b391e43622056324c56d35cc33065305140a8415, each with porcelain exactly `?? engine/tests/wide_decimal_probe.rs`, and an empty `git diff --stat`. No process of mine from this run remained (the only matches for the probe's name in a command-line search were the shells running my own query). I stopped none.

## Files I wrote
- Probe copies, edited: D:/wt/widedec-v02/engine/tests/wide_decimal_probe.rs and D:/wt/widedec-v010/engine/tests/wide_decimal_probe.rs.
- D:/wt-data/widedec-1218: files-poly/d38.parquet, d39.parquet, d57.parquet, d76.parquet (written by the W2 run); m-08-hold.txt to m-11-hold.txt; p-13-checks2.txt; p-14-w2-probe-before-poly.rs; p-15-w1-probe-before-poly.rs; p-16-w2-poly-diff.txt; p-17-w1-poly-diff.txt; p-18-norun-v02-poly.log; p-19-run-v02-poly.log; p-20-norun-v010-poly.log; p-21-run-v010-poly.log; p-22-after2.txt.
- Scripts and extracts there: s-13-checks2.sh, s-22-after2.sh, s-cmp-v02-poly.txt, s-cmp-v010-poly.txt, s-cmp-v02-poly-vs-point.diff, s-cmp-v02-vs-v010-poly.diff, s-d57-v010.txt, s-d76-v010.txt, s-d57-v02.txt, s-d76-v02.txt.
- Nothing committed, pushed, stashed, installed or changed in a lockfile or Cargo.toml. No git write of any kind. No build outside the two named targets. Nothing under /tmp.

## Departures from the message, the brief or the ruling
1. My first six Edit calls on the two probe copies were rejected by the tool because I had not read the files in this turn ("File has not been read yet"). That is a tool precondition, not a hook or permission check. I read the two files and made the same edits; none was a refusal by a hook or permission check.
2. files-poly did not exist before the first run (the message says it must hold no .parquet file; it held nothing because it was absent), and the W2 run created it.
3. The comparison extracts and a few scripts carry s- names, not p- numbers.
4. The W1 refusal Debug lines in this report are shortened where I wrote "(whole text in the log)"; the log has them whole.
5. The ruling asks the report to give the tag's d "by exact comparison": the probe compares exact canonical text with a printed Float64 bit pattern, as in the first run. No separate exact-arithmetic tool was used.
6. The message's budget was 90 minutes; the work took far less.

REPORT PATH: state/consults/2026-12-18-wide-decimal-run-at-v0-1-0-with-polygon-files-tester-report.md

No call was refused.
