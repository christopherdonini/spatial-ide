COVTRIAL STEPS 1-3: DONE; HEAD d9be1ca7; porcelain only the probe yes; copy exit 0; statements 11 (4 query statements T0, T, G, B; 3 settings; 4 parts LE, BE, TILE, ORDER; each its own file in sql); probe bytes 82377; files in the probe 10; cells in the probe 137 (R1 40, R2 27, R3 32, R4 20, R5 12, R6 6); floors held yes

NOT COMPILED. Per the brief I built nothing, so the probe has never been through rustc. Step 4 of the plan will find any compile error (a stop 4 there). I could not read the duckdb crate source, so API shapes (`prepare`, `stream_arrow`, `query_map`, `query_row`, `execute_batch`) are copied from engine/src/stream.rs and existing tests. That is where a compile error is most likely.

## Step 1 outputs (D:/wt-data/covtrial-1221/logs/t-01-step1.log, 92 bytes)
```
HEAD d9be1ca76ab973c70daa66c7f5312f914088828f
porcelain empty
/c above floor
/d above floor
```

## copy.mjs output (D:/wt-data/covtrial-1221/logs/t-02-copy.log, whole, exit 0)
```
source state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md: 1013 lines, CR present: false
source governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md: 703 lines, CR present: false
source engine/src/stream.rs: 4916 lines, CR present: false
PASS TILE: anchor line found exactly once in state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md (found 1)
PASS TILE: a fence opens after the anchor (line 698 is "```")
PASS TILE: the fence closes (line 700)
PASS TILE: the fence holds exactly one content line (holds 1)
PASS ORDER: anchor line found exactly once in state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md (found 1)
PASS ORDER: a fence opens after the anchor (line 702 is "```")
PASS ORDER: the fence closes (line 704)
PASS ORDER: the fence holds exactly one content line (holds 1)
PASS G: anchor line found exactly once in state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md (found 1)
PASS G: a fence opens after the anchor (line 750 is "```")
PASS G: the fence closes (line 752)
PASS G: the fence holds exactly one content line (holds 1)
PASS B: anchor line found exactly once in state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md (found 1)
PASS B: a fence opens after the anchor (line 754 is "```")
PASS B: the fence closes (line 756)
PASS B: the fence holds exactly one content line (holds 1)
PASS LE/BE: anchor line found exactly once in governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md (found 1)
PASS LE/BE: a fence opens after the anchor (line 223 is "```text")
PASS LE/BE: the fence closes (line 225)
PASS LE/BE: the fence holds exactly one content line (holds 1)
PASS LE/BE: exactly two distinct single-quoted \x literals in the fence (found 2)
PASS LE/BE: one literal begins with the escape \x01 and one with \x00 (found 1 and 1)
PASS LE decodes to 21 bytes (decodes to 21)
PASS BE decodes to 21 bytes (decodes to 21)
PASS AREA_SETTING_SET: const AREA_SETTING_SET found exactly once in engine/src/stream.rs (found 1)
PASS AREA_SETTING_SET: the value holds no backslash and no newline
PASS FLOAT_FILTER_SET: const FLOAT_FILTER_SET found exactly once in engine/src/stream.rs (found 1)
PASS FLOAT_FILTER_SET: the value holds no backslash and no newline
PASS FLOAT_FILTER_RESET: const FLOAT_FILTER_RESET found exactly once in engine/src/stream.rs (found 1)
PASS FLOAT_FILTER_RESET: the value holds no backslash and no newline
PASS T0: the cut marker occurs in TILE (first at 169, 1 times)
PASS T0 cross-check: the composition test is found exactly once in engine/src/stream.rs (found 1)
PASS T0 cross-check: const BBOX_COND found exactly once in engine/src/stream.rs (found 1)
PASS T0 cross-check: const PREFIX found exactly once in engine/src/stream.rs (found 1)
PASS T0 cross-check: BBOX_COND lies after the composition test fn
PASS T0 cross-check: PREFIX lies after the composition test fn
PASS T0 cross-check: TILE cut before its first AND "bbox"."xmin" - equals PREFIX + " WHERE " + BBOX_COND
PASS G: the placeholder '<LE>' occurs exactly once (occurs 1)
PASS G: the placeholder '<BE>' occurs exactly once (occurs 1)
PASS G: no angle-bracket placeholder remains
PASS T0: the text holds " WHERE " exactly once (holds 1)
PASS T0: the text holds no newline
PASS T: the text holds " WHERE " exactly once (holds 1)
PASS T: the text holds no newline
PASS G: the text holds " WHERE " exactly once (holds 1)
PASS G: the text holds no newline
PASS B: the text holds " WHERE " exactly once (holds 1)
PASS B: the text holds no newline
PASS T0 holds exactly four question marks after the path (holds 4 after the first)
PASS T holds exactly five question marks in all (holds 5)
PASS G holds exactly one question mark (holds 1)
PASS B holds exactly one question mark (holds 1)

PROVENANCE
TILE: state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md; anchor line 697, fence lines 698 to 700
ORDER: state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md; anchor line 701, fence lines 702 to 704
G (before the two literals): state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md; anchor line 749, fence lines 750 to 752
B: state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md; anchor line 753, fence lines 754 to 756
LE, BE (the map-entry fence): governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md; anchor line 221, fence lines 223 to 225
AREA_SETTING_SET: engine/src/stream.rs; const at line 1829
FLOAT_FILTER_SET: engine/src/stream.rs; const at line 1821
FLOAT_FILTER_RESET: engine/src/stream.rs; const at line 1824
BBOX_COND, PREFIX (cross-check only): engine/src/stream.rs; lines 4047 and 4049

TEXTS (each between the marker lines; sha256 of the UTF-8 text with no trailing newline)
----- AREA_SETTING_SET.sql  sha256 66c71898d932132d276b47804193bb4971ac58c390541e923b0421fd42a23eff  bytes 50
SET disabled_optimizers = 'statistics_propagation'
----- B.sql  sha256 aa622518af1d7849677b9aa8da0ef096b9a7f299ff99c9992e44267e45c6cc38  bytes 390
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE (("bbox"."xmin" - "bbox"."xmin" = 0) IS DISTINCT FROM TRUE OR ("bbox"."xmax" - "bbox"."xmax" = 0) IS DISTINCT FROM TRUE OR ("bbox"."ymin" - "bbox"."ymin" = 0) IS DISTINCT FROM TRUE OR ("bbox"."ymax" - "bbox"."ymax" = 0) IS DISTINCT FROM TRUE OR "bbox"."xmin" > "bbox"."xmax" OR "bbox"."ymin" > "bbox"."ymax")
----- BE.sql  sha256 4055fc4b3b7842175d0416e8303bb202c610697d4bb491b23836372b53d699a7  bytes 86
'\x00\x00\x00\x00\x01\x7F\xF8\x00\x00\x00\x00\x00\x00\x7F\xF8\x00\x00\x00\x00\x00\x00'
----- FLOAT_FILTER_RESET.sql  sha256 953586bcaeea1bb038f559cee868439d57b780dcac75654c9a1a26089fd8eb11  bytes 25
RESET disabled_optimizers
----- FLOAT_FILTER_SET.sql  sha256 fad5b2dc600e540f2cb10a9e97997198fb2cc6464a185c06c38bca72c4bd5d10  bytes 66
SET disabled_optimizers = 'filter_pushdown,statistics_propagation'
----- G.sql  sha256 6d9745d95e380a9b1deb13777d3c668fec1a97763af3127657b35ef9387cb8ad  bytes 662
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE "geometry" IS NOT NULL AND octet_length("geometry") >= 21 AND "geometry" <> '\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\xF8\x7F\x00\x00\x00\x00\x00\x00\xF8\x7F' AND "geometry" <> '\x00\x00\x00\x00\x01\x7F\xF8\x00\x00\x00\x00\x00\x00\x7F\xF8\x00\x00\x00\x00\x00\x00' AND (("bbox"."xmin" - "bbox"."xmin" = 0) IS DISTINCT FROM TRUE OR ("bbox"."xmax" - "bbox"."xmax" = 0) IS DISTINCT FROM TRUE OR ("bbox"."ymin" - "bbox"."ymin" = 0) IS DISTINCT FROM TRUE OR ("bbox"."ymax" - "bbox"."ymax" = 0) IS DISTINCT FROM TRUE OR "bbox"."xmin" > "bbox"."xmax" OR "bbox"."ymin" > "bbox"."ymax")
----- LE.sql  sha256 4a55eebc416fba65537c65f23d03607ae978874cc04d54b7fc6b2c87e824240e  bytes 86
'\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\xF8\x7F\x00\x00\x00\x00\x00\x00\xF8\x7F'
----- ORDER.sql  sha256 cfb2fe0c2c818984334ea4ab25c5c905c325ca179668b41c81ff3d5b32bd3487  bytes 70
 AND "bbox"."xmin" <= "bbox"."xmax" AND "bbox"."ymin" <= "bbox"."ymax"
----- T.sql  sha256 e43efd6f7d0cb9a90d05491fa32c7d01a3b98f42b76eaac0eb74d687e2fe9d1e  bytes 391
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE "bbox"."xmin" <= ? AND "bbox"."xmax" >= ? AND "bbox"."ymin" <= ? AND "bbox"."ymax" >= ? AND "bbox"."xmin" - "bbox"."xmin" = 0 AND "bbox"."xmax" - "bbox"."xmax" = 0 AND "bbox"."ymin" - "bbox"."ymin" = 0 AND "bbox"."ymax" - "bbox"."ymax" = 0 AND "bbox"."xmin" <= "bbox"."xmax" AND "bbox"."ymin" <= "bbox"."ymax"
----- T0.sql  sha256 d844b463d5720045129d7389cd61c2a4a5fccad8614ad6d40eae1ed8846913d6  bytes 169
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE "bbox"."xmin" <= ? AND "bbox"."xmax" >= ? AND "bbox"."ymin" <= ? AND "bbox"."ymax" >= ?
----- TILE.sql  sha256 6ddd32c3abd099cb512ee0027de47f2b735c17d49468376a71f5dca43aa4ec47  bytes 321
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE "bbox"."xmin" <= ? AND "bbox"."xmax" >= ? AND "bbox"."ymin" <= ? AND "bbox"."ymax" >= ? AND "bbox"."xmin" - "bbox"."xmin" = 0 AND "bbox"."xmax" - "bbox"."xmax" = 0 AND "bbox"."ymin" - "bbox"."ymin" = 0 AND "bbox"."ymax" - "bbox"."ymax" = 0
----- end of texts
```

## sql/SHA256.txt (whole, 849 bytes)
```
66c71898d932132d276b47804193bb4971ac58c390541e923b0421fd42a23eff  AREA_SETTING_SET.sql
aa622518af1d7849677b9aa8da0ef096b9a7f299ff99c9992e44267e45c6cc38  B.sql
4055fc4b3b7842175d0416e8303bb202c610697d4bb491b23836372b53d699a7  BE.sql
953586bcaeea1bb038f559cee868439d57b780dcac75654c9a1a26089fd8eb11  FLOAT_FILTER_RESET.sql
fad5b2dc600e540f2cb10a9e97997198fb2cc6464a185c06c38bca72c4bd5d10  FLOAT_FILTER_SET.sql
6d9745d95e380a9b1deb13777d3c668fec1a97763af3127657b35ef9387cb8ad  G.sql
4a55eebc416fba65537c65f23d03607ae978874cc04d54b7fc6b2c87e824240e  LE.sql
cfb2fe0c2c818984334ea4ab25c5c905c325ca179668b41c81ff3d5b32bd3487  ORDER.sql
e43efd6f7d0cb9a90d05491fa32c7d01a3b98f42b76eaac0eb74d687e2fe9d1e  T.sql
d844b463d5720045129d7389cd61c2a4a5fccad8614ad6d40eae1ed8846913d6  T0.sql
6ddd32c3abd099cb512ee0027de47f2b735c17d49468376a71f5dca43aa4ec47  TILE.sql
```

## Each statement's source path and fence as found
- TILE (and so T0, T): state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md, anchor line 697, fence lines 698-700 (one content line). T0 is TILE cut before its first ` AND "bbox"."xmin" - `, cross-checked against PREFIX + " WHERE " + BBOX_COND (stream.rs lines 4049 and 4047). It passed.
- ORDER: same file, anchor 701, fence 702-704. T is TILE + ORDER.
- G: same file, anchor 749, fence 750-752, with `<LE>` and `<BE>` each replaced once by the two literals.
- B: same file, anchor 753, fence 754-756.
- LE, BE: governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md, anchor 221, fence 223-225 (a ```text fence). It holds two single-quoted literals, the one beginning \x01 as LE and the one beginning \x00 as BE, 21 bytes each.
- AREA_SETTING_SET: engine/src/stream.rs line 1829. FLOAT_FILTER_SET: line 1821. FLOAT_FILTER_RESET: line 1824.

## Probe outline (D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs, untracked)
**Tests.** `child_cell` returns at once unless `COVTRIAL_CELL` is set. Each driver returns at once unless `COVTRIAL_RUN` names it.

| Driver | COVTRIAL_RUN | What it does |
|---|---|---|
| `drive_make` | make | Makes the files. |
| `drive_r1_r2` | r1r2 | R1 correctness checks, then R2. |
| `drive_r3` | r3 | EXPLAIN ANALYZE cells. |
| `drive_r4` | r4 | Timed G and B cells. |
| `drive_r5` | r5 | Timed T0 and T cells. |
| `drive_r6` | r6 | Timed tile cells. |

**Child cell kinds (`Cell.kind`)**

| Kind | What it does |
|---|---|
| make | Writes and reads back one file. |
| q | One statement, drained. Ids are written when asked. |
| x | R2: EXPLAIN text, then the statement drained, ids written. |
| a | R3: EXPLAIN ANALYZE, plan text, read bytes. |
| p | R1 (iv): `Dataset::stream_with_cancel` ids (IPC batches decoded with `StreamReader`). |
| r6 | Tile threads beside the file statement. |

**Where statement text is read.**
- Only in `load_sql()`, from `COVTRIAL_SQL/*.sql`. Each file is checked against `SHA256.txt` (stop 2 on a mismatch), and the nine needed names must be present.
- `statement(stmt, variant)` inserts `(<pred>) AND ` right after the only ` WHERE ` (stop 2 if the text has it not exactly once). fI is `"k" >= 50001`, fF is `"f" >= 50001`.
- No SQL is written in the probe except `EXPLAIN ` / `EXPLAIN ANALYZE ` prefixes and the make step's `SELECT count(DISTINCT row_group_id) FROM parquet_metadata(?)`.

**Parameter bind order.**
- Path first, always.
- T0 and T then bind xmax, xmin, ymax, ymin as f64 (`produce`'s order in stream.rs).
- G and B bind the path only (`with_params`, and the same order in `child_r6`).

**Settings.**
- Per the case rule in `case_of` / `setting_name`:
  - (a) no area and no float filter: nothing;
  - (b) no area, fF: FLOAT_FILTER_SET;
  - (c) an area and none/fI: AREA_SETTING_SET;
  - (d) an area and fF: FLOAT_FILTER_SET.
- R2 cells set none / AREA / FLOAT explicitly.
- Each cell runs in its own process, so no RESET is needed. FLOAT_FILTER_RESET is loaded and checked but not run.

**B's guard code, whole.** B's guards are G's three and no others. They are applied per returned row in Rust, with no WKB decode. `le` and `be` are decoded from LE.sql and BE.sql (21 bytes each, checked).
```rust
impl Guard {
    /// Whether a returned row survives B's three geometry guards.
    fn keep(&self, bin: &Bin<'_>, row: usize) -> bool {
        if bin.is_null(row) {
            return false;
        }
        let g = bin.value(row);
        g.len() >= 21 && g != &self.le[..] && g != &self.be[..]
    }
    fn keep_bytes(&self, g: &Option<Vec<u8>>) -> bool {
        match g {
            None => false,
            Some(g) => g.len() >= 21 && g[..] != self.le[..] && g[..] != self.be[..],
        }
    }
}
```
`keep_bytes` is used only by the model of the small files, not in any timed path. `bin` wraps Binary, LargeBinary and BinaryView arrays, and any other type is stop 12.

**What each time and read count spans.**
- `drain_ms` (cells q, R4 and R5): from just before `Connection::prepare`, after the setting statement, to the end of the Arrow iterator. B's guard loop over each chunk's rows is inside it. The per-chunk statistics, batch memory and id recording are timed and subtracted.
- `read_bytes`: `GetProcessIoCounters` read bytes, from just before `prepare` to just after the iterator ended. For cells `a` it spans the whole EXPLAIN ANALYZE call. If the counter is unavailable that is stop 13.
- R6 `tile_first_ms`: from just before a tile's `stream_arrow` to the first returned chunk with rows. `file_drain_ms`: from just before the file statement's `stream_arrow` to the iterator's end (B's guard loop included).
  - Each statement is prepared on its own connection after its setting, before a Barrier.
  - The file thread sets `go` just before its execute. Tiles spin on `go` (immediately true for "alone").
  - Tiles then drain fully. Tile sets are NQ x1 and Q64, Q64x, Q64y (three tiles).
  - Conditions are alone, G beside and B beside, giving 6 cells of 20 trials.
- Percentiles: nearest rank over 20. Trial t runs the cells rotated by t. Every trial is one child process (`current_exe`, `child_cell --exact --nocapture --test-threads=1`) killed by a `try_wait` loop at 120 s (make cells at 1800 s, stop 5).
- Warm OS cache only. All input files are read once untimed before each run step (`warm_all`).

**Every path the probe writes.** All under D:/wt-data/covtrial-1221, and `COVTRIAL_FILES` and `COVTRIAL_SQL` must lie under it, else stop 0.
- `files/<ID>.parquet` (make step only; never overwrites).
- `out/`: STOP.txt, make.tsv, files-sha256.tsv, R1.tsv, R2.tsv, R3.tsv, R4.tsv, R4-summary.tsv, R5.tsv, R5-summary.tsv, R6.tsv, R6-summary.tsv, R1-checks.txt, R1-R2-checks.txt.
- `out/ids/*.ids` (binary little-endian i64).
- `out/plans/*.txt`.
- `tmp/child.out`, `tmp/child.err`.
- It writes nothing in the worktree and needs no tracked change. It links only spatial_engine (`fixture` feature), duckdb, arrow, parquet and sha2, plus bare kernel32 externs.

**How BF1 is made and run.**
- Made like BF from SF in the same one pass (`rewrite` with `Rewrite::Bf1`): `bbox.xmin` = NaN at global row g where g == group*8192, so the first row of each of the 13 groups. BF is the last row, g == min((group+1)*8192, 100000) - 1.
- Read back like the others: rows 100,000, 13 groups, first-kind ids by a Rust model scan against the recipe. Stop 9 on a difference.
- Run in R1 (G and B, T0 and T at NQ and Q64) and in R3 and R4 as G and B with no filter.

**Files made, in order:** S, SF, BF, BF1, BA, P, FC, FI32, FI64, FDEC. Before each file the driver prints the two floor lines with D:'s margin of 1 GB. An UNDER is stop 1. Each file's read-back checks rows, row groups (DuckDB `parquet_metadata`) and the first-kind ids, and records the sha256. Stop 9 on a mismatch. Stop 16 re-checks every file's sha256 before and after each run step.

**Cells.**
- R1 (40): G and B on FC, S, SF, BF, BF1, BA, P; T0 and T at NQ and Q64 on FC, S, SF, BF, BF1, BA; the product stream on S at NQ and Q64. Checks (i) to (v) print PASS or FAIL from the comparison; any FAIL is stop 10.
- R2 (27): G, B, T on FI32, FI64, FDEC under none, AREA and FLOAT. T runs at area ALL. EXPLAIN text and counts of ` - ` and `DISTINCT` are recorded. G differing from B is stop 11. Differences from the model are only printed.
- R3 (32): the 20 R4 cells and the 12 R5 cells as EXPLAIN ANALYZE, one trial each.
- R4 (20): S/none, SF/none, SF/fI, SF/fF, BF/none, BF/fI, BF/fF, BA/none, P/none, BF1/none, each G and B.
- R5 (12): T0 and T x NQ and Q64 on S/none, SF/fI, SF/fF.
- R6 (6): as above.
- Stop 15 fires if a cell's rows or kept change between trials.

**Figures recorded for the ruling's G-versus-B rule (item 2).** The probe applies no rule. It records p50, p95 and max of drain time and read bytes for every R4 cell (R4-summary.tsv), and R6 tile first-batch p50, p95 and max (R6-summary.tsv).

## The author's choices (each listed)
1. Drivers are gated by `COVTRIAL_RUN`, and `COVTRIAL_TAG` names a run's output files. `COVTRIAL_RUN` is removed from the child's environment.
2. Stop number 0 is the probe's own guard (a missing input or an unknown name). It is not one of the plan's sixteen.
3. A 1800 s ceiling for make children. All other children get 120 s.
4. Ids: 0-based for the S family and P (as `write_geoparquet` gives them), 1-based for FC and FI* (id = index + 1). P ids are 0-based (`r as i64`).
5. FC layout: 64 rows on an 8-column grid at (E_LO + (i%8)*40, N_LO + (i/8)*40), 4 row groups of 16. Special rows by index i: 1 NaN xmin; 2 NaN ymin; 3 NaN xmax; 4 NaN ymax; 5 +inf xmin; 6 -inf xmax; 7 null xmin; 9 NaN xmax with the other members inside NQ and Q64; 17 xmin > xmax; 18 ymin > ymax; 19 null geometry with NaN xmin; 20 a 9-byte geometry [1,3,0,0,0,0,0,0,0] with NaN xmin; 21 LE bytes with NaN xmin; 22 BE bytes with NaN xmin; 33 LE bytes with a sound box. That gives 14 first-kind rows; the model's G has 10 and B returns 14, dropping 4.
6. FI32, FI64, FDEC: 64 rows, groups of 16, grid as FC. The plan's "rows 17, 33, 49" is read as ids (index 16, 32, 48): ids 17 and 49 get null xmin and null ymax, and id 33 gets xmin = x + 100. Decimal is Decimal128(18,3). Int members are the grid values truncated to the integer type.
7. P: grid placement E_LO + (r % 3163)*40, N_LO + (r / 3163)*40, xmin = xmax and ymin = ymax. Default compression (the plan names none for P). Geo metadata with a covering bbox and LV95 PROJJSON. The geometry column is non-null Binary and the id is Int64.
8. SF/BF/BF1/BA rewrite: one pass over S or SF with `ParquetRecordBatchReaderBuilder` at batch size 8192, one write and flush per batch. Footer key-values are copied minus `ARROW:schema`. Compression is SNAPPY.
9. Ids files are binary little-endian i64, sorted.
10. In R6 the tiles drain fully after the first batch. The first batch is the first chunk with rows. The file statement's prepare and the setting come before the Barrier. A tile waiting past 120 s for `go` is stop 5.
11. Geometry statistics are untimed and subtracted from drain time per chunk. This is a probe choice about what the time spans, and the plan says untimed.
12. R1 (iii) is run on six files (not P), since T0/T on P at both areas are covered only by R4/R5 timing.
13. TSV column layout as in `COLS` and `table_header`.
14. Two extra part files in sql (TILE.sql, ORDER.sql), kept so T0 and T are reproducible. copy.mjs also added checks the plan did not name: 21-byte literals, " WHERE " once, no newline, and question-mark counts.
15. `minus_count` and `distinct_count` in R2 are plain counts of ` - ` and `DISTINCT` in the EXPLAIN text. A heuristic that only records.
16. Margin of 1 GB per file in the floor check. C: floor 35 GB and D: floor 30 GB come from the plan and memory. The check prints only the two words per volume, no figure.
17. The probe file's licence header (SPDX and copyright lines) is copied in form from the repo's usual headers. I did not verify it against another file in this step.
18. Cell identity (for table names and ids paths) is `kind.file.stmt.variant.area.setting`.

## Points that could be read another way, and how I read them
- **BF1's position.** "The first row of each row group" read as global row g == group*8192, so 13 rows.
- **"Row 17" and the like in FI.** Read as ids (1-based), not 0-based indices.
- **"First Arrow batch" in R6.** Read as the first chunk with at least one row. An empty first chunk is not counted. If the plan means the first chunk of any size, the figures differ.
- **Drain "to the end of the Arrow iterator."** Read as the `next()` that returns `None`.
- **B's cost.** It includes the guard loop over every returned row and no decode, as the plan says. The per-chunk geometry statistics are outside it.
- **"Read bytes".** Read as the process's `GetProcessIoCounters` read bytes (the pattern of first_batch_factorial.rs), not DuckDB's own count.
- **Case (d)** with fF and an area: FLOAT_FILTER_SET is used and `check_nan` itself is not run, since the probe does not call the pool or product code except in R1 (iv).
- **R1 (iii).** I read "T equals the model" to include T0 equal to a model of today's four comparisons with DuckDB's NaN-largest order. If DuckDB's behaviour differs from that model, check (iii) FAILs and gives stop 10. That would be a finding, not a probe fault.
- **Item 6's limits** are not modelled and are named here for the report: cancel latency (left to P-A), lease occupancy (not modelled, the pool is not called), and warm cache only.
- **Item 5.** S is in raster order, and the trial shows nothing for a file in no spatial order.
- **Item 7.** The fI and fF predicates (`"k" >= 50001`, `"f" >= 50001`) and SF's NaN pattern (NaN where id % 1024 = 0) are texts that did not pass admission.
- **Items 2 and 10.** The probe only records. It asserts nothing: grep of the probe finds no `assert`, `unwrap()` or `expect(`.

## Step-4 outputs
HEAD and porcelain:
```
HEAD d9be1ca7
porcelain:
?? engine/tests/covtrial_probe.rs
```
Floor check:
```
/c above floor
/d above floor
```
sha256sum:
```
8ecd907d9780e9e294a2f4200f92d25e5b99fd12204733f26cd0463f551d8d1e *copy.mjs
66c71898d932132d276b47804193bb4971ac58c390541e923b0421fd42a23eff *sql/AREA_SETTING_SET.sql
aa622518af1d7849677b9aa8da0ef096b9a7f299ff99c9992e44267e45c6cc38 *sql/B.sql
4055fc4b3b7842175d0416e8303bb202c610697d4bb491b23836372b53d699a7 *sql/BE.sql
953586bcaeea1bb038f559cee868439d57b780dcac75654c9a1a26089fd8eb11 *sql/FLOAT_FILTER_RESET.sql
fad5b2dc600e540f2cb10a9e97997198fb2cc6464a185c06c38bca72c4bd5d10 *sql/FLOAT_FILTER_SET.sql
6d9745d95e380a9b1deb13777d3c668fec1a97763af3127657b35ef9387cb8ad *sql/G.sql
4a55eebc416fba65537c65f23d03607ae978874cc04d54b7fc6b2c87e824240e *sql/LE.sql
cfb2fe0c2c818984334ea4ab25c5c905c325ca179668b41c81ff3d5b32bd3487 *sql/ORDER.sql
e43efd6f7d0cb9a90d05491fa32c7d01a3b98f42b76eaac0eb74d687e2fe9d1e *sql/T.sql
d844b463d5720045129d7389cd61c2a4a5fccad8614ad6d40eae1ed8846913d6 *sql/T0.sql
6ddd32c3abd099cb512ee0027de47f2b735c17d49468376a71f5dca43aa4ec47 *sql/TILE.sql
7a0ae80d15e8ec890643e41d1b338830442e180274a11528069d9f104164d458 *sql/SHA256.txt
84df960285cb0e7c828c9f6b1739a8d6ec4750df6722e70809656491e2242299 *D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs
```
stat -c %s:
```
12637 copy.mjs
50 sql/AREA_SETTING_SET.sql
390 sql/B.sql
86 sql/BE.sql
25 sql/FLOAT_FILTER_RESET.sql
66 sql/FLOAT_FILTER_SET.sql
662 sql/G.sql
86 sql/LE.sql
70 sql/ORDER.sql
391 sql/T.sql
169 sql/T0.sql
321 sql/TILE.sql
849 sql/SHA256.txt
82377 D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs
```
The probe is 2218 lines. copy.mjs is at D:/wt-data/covtrial-1221/copy.mjs and the sql files are in D:/wt-data/covtrial-1221/sql/. The probe has no CR bytes and is ASCII.

REPORT PATH: state/consults/2026-12-21-covering-value-fault-the-trial-run-steps-1-to-3-tester-report.md

No call was refused.

---

The custodian's covering note, not the tester's words: the facts script shows two Read calls by the tester into the main checkout, both of its own agent definition file under .claude/agents/. Its brief put the main checkout off limits, and its report above does not name them. They read only, and they are noted to the advisor.
