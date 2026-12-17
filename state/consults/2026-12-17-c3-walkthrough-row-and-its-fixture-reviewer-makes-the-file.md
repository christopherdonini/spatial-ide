C-3 FILE: MADE D:/wt/c3row/target/fixtures/manual-walkthrough/ten-large-rings.parquet; 22973718 bytes; sha256 c3b8e9d9d02b858f20bce97dff39273d326794b3109d0082cf07acb8f3bd7a37; rows from the footer 10; row groups 1; entry printed 10 features and 1900000 vertices; test passed; build exit 0; run exit 0
Made from cut/c3-walkthrough-row-and-its-fixture @ 92e1342d54f4e37fde2f174c72e872358cc2bb2b (checkout D:/wt/c3row). This run is not the gate.

The file was made once and the entry passed. The entry printed 1900000 vertices, but that figure is the entry's own count of the rings it built before it wrote them. Nothing counted vertices on the write, and the total as read from the file was not taken.

## Step 2: before the run
```
92e1342d54f4e37fde2f174c72e872358cc2bb2b
rc=0
rc=0
ls: cannot access 'D:/wt/c3row/target': No such file or directory
rc=2
ls: cannot access 'D:/wt-targets/c3row': No such file or directory
rc=2
Filesystem     1M-blocks   Used Available Use% Mounted on
D:                476923 290535    186389  61% /d
C:                486679 388225     98455  80% /c
rc=0
```
- **HEAD:** matches the branch head.
- **Porcelain:** printed nothing (the first `rc=0` after the rev-parse).
- **Folders:** neither D:/wt/c3row/target nor D:/wt-targets/c3row existed.
- **Disk:** both drives were above their floors.

## Hold notes: last lines
m-r1 (the build):
```
MACHINE_WAITING shared: turn of SpatialIDE held by pid 35564 since 2026-12-17T15:48:42.307Z
MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:48920 also=bash.exe:71932 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:48920 affinity=FF (cores 0-7)
```
m-r2 (the run):
```
MACHINE_WAITING shared: turn of SpatialIDE held by pid 25728 since 2026-12-17T16:14:23.778Z
MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:81112 also=bash.exe:12120 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:81112 affinity=FF (cores 0-7)
```
No exit code from 96 to 99.

## Step 3: the build log's last 15 lines (r-02-build.log)
```
   Compiling arrow-arith v58.4.0
   Compiling arrow-ord v58.4.0
   Compiling arrow-ipc v58.4.0
   Compiling arrow-string v58.4.0
   Compiling spatial-data-plane v0.0.0 (D:\wt\c3row\protocol\data-plane)
   Compiling parquet v58.4.0
   Compiling arrow-cast v58.4.0
   Compiling arrow v58.4.0
   Compiling spatial-renderer v0.0.0 (D:\wt\c3row\renderer)
   Compiling duckdb v1.10505.0
   Compiling spatial-engine v0.0.0 (D:\wt\c3row\engine)
   Compiling spatial-kernel v0.0.0 (D:\wt\c3row\kernel)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 11m 02s
  Executable tests\manual_walkthrough_fixtures.rs (D:/wt-targets/c3row\debug\deps\manual_walkthrough_fixtures-14c7e04e1a73ad55.exe)
rc=0
```
The elapsed time on the `Finished` line is cargo's own output, quoted as a whole line. It is not a claim of mine.

## Step 4: the run log's last 20 lines (r-06-run.log, the whole log)
```
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.68s
     Running tests\manual_walkthrough_fixtures.rs (D:/wt-targets/c3row\debug\deps\manual_walkthrough_fixtures-14c7e04e1a73ad55.exe)

running 1 test
wrote D:\wt\c3row\kernel\../target/fixtures/manual-walkthrough\ten-large-rings.parquet (10 features, 1900000 vertices, 22973718 bytes)
test generate_the_ten_large_rings_fixture ... ok

test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 24 filtered out; finished in 3.76s

rc=0
```
- **What ran:** only `generate_the_ten_large_rings_fixture`, and it passed. The other 24 tests were filtered out.
- **The command:** Part AL's command with PREFIX and the two lock flags (`--locked --offline`) added. It was run from D:/wt/c3row, under `timeout 900`.
- **Elapsed times:** as in step 3, those on the `Finished` and `test result` lines are cargo's and libtest's own output.

## Step 5: the file

Path, size and sha256 (r-09-file.txt; the OS user name in the listing's owner column masked as <user> by the custodian when filing):
```
-rw-r--r-- 1 <user> 197609 22973718 Dec 17 17:29 ten-large-rings.parquet
path: D:/wt/c3row/target/fixtures/manual-walkthrough/ten-large-rings.parquet
stat -c %s: 22973718
c3b8e9d9d02b858f20bce97dff39273d326794b3109d0082cf07acb8f3bd7a37 *D:/wt/c3row/target/fixtures/manual-walkthrough/ten-large-rings.parquet
rc=0
```

The line the entry printed (r-10-printed.txt):
```
wrote D:\wt\c3row\kernel\../target/fixtures/manual-walkthrough\ten-large-rings.parquet (10 features, 1900000 vertices, 22973718 bytes)
rc=0
```

From the file's footer, read by D:/wt-data/c3row-1217/r/r-03-footer.mjs (output r-11-footer.txt). These are the lines other than the geo key's raw value:
```
file size by fstat: 22973718
magic at start: "PAR1" hex 50415231
magic at end: "PAR1" hex 50415231
footer length (last eight bytes, first four, LE): 3966
footer bytes consumed by the decoder: 3966 of 3966
version (field 1): 1
num_rows (field 3): 10
row groups (field 4, list length): 1
  row group 0: num_rows 10, total_byte_size 30400599, column chunks 6
sum of row groups num_rows: 10
schema elements (field 2): 8
  [0] name "arrow_schema", num_children 3
  [1] name "id", physical type 2
  [2] name "bbox", num_children 4
  [3] name "xmin", physical type 5
  [4] name "ymin", physical type 5
  [5] name "xmax", physical type 5
  [6] name "ymax", physical type 5
  [7] name "geometry", physical type 6
key_value_metadata keys: ["geo","ARROW:schema"]
created_by: parquet-rs version 58.4.0
geo version: 1.1.0; primary_column: geometry
geo geometry column encoding: WKB
geo geometry_types: ["Polygon"]
geo bbox: absent
geo covering: {"bbox":{"xmin":["bbox","xmin"],"ymin":["bbox","ymin"],"xmax":["bbox","xmax"],"ymax":["bbox","ymax"]}}
geo crs present: true
rc=0
```
- **Physical types:** 2 is INT64, 5 is DOUBLE and 6 is BYTE_ARRAY.
- **The geo value:** its raw text runs to 47 lines in r-11-footer.txt. That file holds the whole value; this report leaves it out.
- **The CRS:** a PROJJSON ProjectedCRS named `CH1903+ / LV95`, ending with this line:
```
  "id": { "authority": "EPSG", "code": 2056 }
```
- **The geo bbox:** absent. The `bbox` key is not written, because `with_geo_bbox` defaults to false.

The total of vertices as read from the file was not taken. That needs a reader of the geometry column's pages, and I built none; the custodian puts this to the advisor.

## An inference from the footer, not a count of vertices
This was not asked for. A second read-only footer script, D:/wt-data/c3row-1217/r/r-12-chunks.mjs (output r-13-chunks.txt), prints each column chunk's metadata:
```
group 0 column id: physical type 2, num_values 10, total_uncompressed_size 122, total_compressed_size 94
group 0 column bbox.xmin: physical type 5, num_values 10, total_uncompressed_size 79, total_compressed_size 74
group 0 column bbox.ymin: physical type 5, num_values 10, total_uncompressed_size 51, total_compressed_size 55
group 0 column bbox.xmax: physical type 5, num_values 10, total_uncompressed_size 79, total_compressed_size 74
group 0 column bbox.ymax: physical type 5, num_values 10, total_uncompressed_size 51, total_compressed_size 55
group 0 column geometry: physical type 6, num_values 10, total_uncompressed_size 30400217, total_compressed_size 22969016
rc=0
```
- **The arithmetic:** one-ring WKB Polygon is 13 + 16 × positions bytes. Ten rows of 190,000 positions give 30,400,130 bytes, plus 40 bytes of PLAIN length prefixes, which is 30,400,170. That leaves 47 bytes for the page headers and definition levels.
- **What it shows:** the geometry column's size fits about 1,900,000 positions, assuming PLAIN encoding and an overhead of under 16 bytes per position.
- **What it does not show:** it is not a read of the vertex total, and it cannot tell 1,900,000 from a total a position or two away. Do not record it as the total "as read from the file".

## The entry's asserts as I read them (kernel/tests/manual_walkthrough_fixtures.rs, `generate_the_ten_large_rings_fixture`)
1. **Vertices between half the budget and the whole:** `vertices > MAX_RESIDENT_VERTICES / 2 && vertices < MAX_RESIDENT_VERTICES`, with the bound 2_000_000 declared inside the entry. It held: the test passed, and the printed value is 1900000.
2. **One row larger than the room left:** `largest > MAX_RESIDENT_VERTICES - vertices`, that is 190000 > 100000. It held: the test passed.
3. **The write succeeded:** `write_geoparquet(...).expect(...)`. It held, and the file exists.

What the asserts do not cover, for the gate:
- **The vertex total is an input count, not a write count.** Both vertex asserts run before the write. The printed vertex total is the entry's local `vertices`, which sums the rings it built, and not `facts.vertices`.
- **The generator counts no vertices on this path.** In engine/src/fixture.rs, `write_geoparquet_cancellable` adds to `facts.vertices` only in the `GeometryMode::Polygon` arm (line 1382). On the `RowsWithBounds` path the generator's own vertex fact stays 0, so "entry printed" is the entry's count of its own input.
- **Features are not asserted.** `facts.features` is printed (10) and matches the footer's num_rows; this run read num_rows from the footer as 10.
- **Unchecked doc-comment figures.** The entry's doc comment gives `estimate_bytes` 3,800,012 bytes and `UNTILED_FIRST_LOOK_ROW_LIMIT` 10,000. This run did not check either; they are for the gate.

## Disk at each check
- **Before (step 2):** D: 186389 MB, C: 98455 MB free.
- **After the build:**
```
D:                476923 292954    183970  62% /d
C:                486679 388248     98432  80% /c
```
- **After (step 6, r-14-after.txt):**
```
Filesystem     1M-blocks   Used Available Use% Mounted on
D:                476923 292976    183948  62% /d
C:                486679 388273     98407  80% /c
df rc=0
porcelain:
status rc=0
92e1342d54f4e37fde2f174c72e872358cc2bb2b
head rc=0
```
Porcelain still prints nothing, and HEAD is unchanged. Both floors held at every check.

## Every file read
- governance/forms/frontends/C3-WALKTHROUGH-ROW-AND-ITS-FIXTURE-PREREGISTRATION.md, whole, in D:/wt/c3row.
- frontends/shell/MANUAL-WALKTHROUGH.md, lines 2322 to 2340 (Part AL whole, through its last line, which is the file's line 2340; the file has 2343 lines). I copied them by sed into r-01-partal.txt and read that copy, because the whole file is over the Read limit.
- kernel/tests/manual_walkthrough_fixtures.rs, lines 1 to 60 and 880 to 982.
- engine/src/fixture.rs, lines 828 to 885, 1060 to 1189 and 1295 to 1394, plus grep hits for the spec defaults and the facts counters.
- My own files in D:/wt-data/c3row-1217/r.
- I ran the machine script and did not read it.

## Paths not given
None.

## Departures from the brief
1. **An extra footer script.** I added r-12-chunks.mjs and r-13-chunks.txt, a second read-only footer script for the column chunks' metadata. It reads the footer only, builds no page reader, and is marked above as an inference only.
2. **Part AL read through a copy.** I read it from a sed copy in r because the walkthrough is over the Read tool's size limit.
3. **CRS lines.** The footer script also prints the geo key's CRS.
4. **First line.** It has the brief's form. The branch and commit are on the second line rather than beside the verdict, since this run is not a gate verdict.

REPORT PATH: state/consults/2026-12-17-c3-walkthrough-row-and-its-fixture-reviewer-makes-the-file.md
No call was refused.
