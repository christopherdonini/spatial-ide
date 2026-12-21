COVTRIAL PROBE READ SUPPLEMENT: raw drain kept no; keep inside timed span yes; keep in untimed no; hash match

The probe's hash still matches. r-17-hash.txt, whole:
```
84df960285cb0e7c828c9f6b1739a8d6ec4750df6722e70809656491e2242299 *D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs
exit 0
```

## (a) The raw drain time is not kept

The probe neither prints nor writes the raw drain time, before the subtraction, for any trial. The raw figure exists only as the local `total` in `run_statement`. It is used once, to compute `drain_ms`, and then dropped:
```rust
    let (d, total) = with_params(path, area, |params| {
        let mut prepared = ok(conn.prepare(text), 12, "prepare");
        let mut arrow = ok(prepared.stream_arrow(params), 12, "execute");
        let d = drain_loop(&mut arrow, is_b, geom_stats, collect, guard);
        (d, t0.elapsed())
    });
```
```rust
    let drain_ms = ms(total.saturating_sub(d.untimed));
    RunStats { d, read_bytes: r1.saturating_sub(r0), drain_ms }
```
- **Not in `RunStats`.** It has fields `d`, `read_bytes` and `drain_ms` only.
- **Not in the trial's printed line.** `stats_pairs` emits only the subtracted figure, on the child's `COVTRIAL-RESULT` line:
```rust
        ("drain_ms", format!("{:.3}", st.drain_ms)),
```
- **Not in `d.untimed`'s output either.** `d.untimed` is a `Drain` field that `stats_pairs` does not emit, so raw = `drain_ms` + untimed cannot be rebuilt from the output.
- **Where the subtracted figure goes.** The tables take the columns listed in `COLS`. `table_row` writes them to out/R4.tsv and out/R5.tsv (and R1, R2 and R3.tsv), one row per trial. `timed_run` builds out/R4-summary.tsv and out/R5-summary.tsv (`drain_p50_ms`, `drain_p95_ms`, `drain_max_ms`) from `drain_ms` alone. `COLS` has no raw or untimed column:
```rust
const COLS: [&str; 13] = [
    "case",
    "setting_used",
    "rows",
    "kept",
    "geom_sum",
    "geom_max",
    "batches",
    "max_mem",
    "read_bytes",
    "drain_ms",
    "minus_count",
    "distinct_count",
    "plan_file",
];
```
- **R6 does keep a raw time.** `file_drain_ms` in out/R6.tsv and out/R6-summary.tsv is `ms(t0.elapsed())`, with nothing subtracted. But R6's file statement runs `drain_loop` with `geom_stats` and `collect` both false. This does not touch R4 or R5.

## (b) `keep` runs inside the timed span, and none of it is in `d.untimed`

These are the lines of `drain_loop` that start and stop the untimed clock, with `keep` in its place between them:
```rust
        if is_b {
            let col = match chunk.column_by_name("geometry") {
                Some(c) => c,
                None => stop(12, "the result has no geometry column"),
            };
            let bin = bin_of(col);
            let mut kept = 0u64;
            for row in 0..n {
                if guard.keep(&bin, row) {
                    kept += 1;
                }
            }
            d.kept += kept;
        } else {
            d.kept += n as u64;
        }
        let s = Instant::now();
        d.max_mem = d.max_mem.max(chunk.get_array_memory_size() as u64);
```
```rust
        d.untimed += s.elapsed();
    }
```
- **The timed call.** In each chunk, B's guard loop (`guard.keep(&bin, row)` over every returned row, with the geometry column lookup and `bin_of`) runs before `let s = Instant::now();`. That puts it inside the span from `t0` to `t0.elapsed()` that `run_statement` times, and outside `d.untimed`.
- **The second call, R1 only.** A second `guard.keep` sits in the `collect` branch, which runs between `s` and `d.untimed += s.elapsed()` and so is counted in `d.untimed`. `collect` is the cell's `ids` flag, and that is true only in R1 cells and in `child_x` (R2). `r4_cells` and `r5_cells` build every cell with `ids` false. So in R4 and R5 that second call never runs, and nothing of `keep` is in `d.untimed`.
- **What is in `d.untimed` in R4 and R5:** `get_array_memory_size` and the geometry length loop only. The geometry length loop runs for G and B alike, since `geom_stats` is true for both.

REPORT PATH: state/consults/2026-12-21-covering-value-fault-the-trial-run-probe-narrow-read-reviewer-supplement.md

No call was refused.
