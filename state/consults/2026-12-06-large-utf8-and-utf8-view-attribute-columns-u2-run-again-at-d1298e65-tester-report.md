*The tester's run again of U2 under ADV-2026-12-05-58 item 1 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-58-pr-364-after-its-merge-of-main-at-d1298e65-which-of-its-filed-runs-is-run-again.md`), at PR 364 head d1298e65eb25347bb003fbb1bc8a615e90567cec in a detached worktree on D:, with its build output on D:. The earlier run is `state/consults/2026-11-16-large-utf8-and-utf8-view-attribute-columns-probes-u1-u2-tester-report.md`. Its report goes to the advisor, who rules what PR 364 takes from it. Its dispatch is noted at 2026-12-06T02:00:47Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T02:21:24Z (date -u, the hold note), with the harness's two-space indent removed (6637 bytes, sha256 71677f9f5c2ca5b966818926d1480176a7e69b006bdf3c8dcca504be62e24b91); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T02:00:41.046Z to 2026-12-06T02:20:53.917Z, the model claude-sonnet-5-5 only (50 records); tool_use items Bash 48, Grep 2, Read 2 as the script counts them over the records (the completion notice gave 26 tool uses; the counts here are twice that); 24 Bash calls had the main checkout as their starting folder, the shell default; the facts script does not show their commands. Its two probe programs stay untracked in its worktree; nothing of them is committed. It is a run for the advisor, not a gate verdict.*

---

U2: AS FILED at d1298e65. All three files describe as Utf8 with projectable true. Each streams a first batch whose `zone` column and IPC field are Utf8. No LargeUtf8 or Utf8View reached the description, the batch or the IPC schema.

I ran as Sonnet 5.5 (claude-sonnet-5-5), with no model override and no context handoff.

**Four failure classes for this harness**
- **Interface:** the probe goes through the kernel's own `SkpHost` and the stream registry's `redeem` and `next_into`, with the IPC bytes decoded by the arrow IPC stream reader. I did not run it through the WebSocket.
- **Results table:** the table below is the one my report points to, and it is built from `D:/wt-data/u2r/run/r-06-run-probe.log`.
- **Operator-facing lines:** they describe this run at d1298e65.
- **Assertion reached:** the probe reads the first batch and its IPC schema. It asserts nothing and only prints, so the verdict comes from my reading of the printed types.

**Table**

| file | intended | read back from file | described arrow_type / projectable | batch column type | IPC field type |
|---|---|---|---|---|---|
| o3-utf8.parquet | Utf8 | Utf8 | Utf8 / true | Utf8 | Utf8 |
| o3-large-utf8.parquet | LargeUtf8 | LargeUtf8 | Utf8 / true | Utf8 | Utf8 |
| o3-utf8-view.parquet | Utf8View | Utf8View | Utf8 / true | Utf8 | Utf8 |

- The IPC schema fields are the same for all three files:
  - `id` UInt64.
  - `geometry` List("rings": List("vertices": FixedSizeList("xy": Float64, 2))).
  - `zone` Utf8.
- Each first batch had 10 rows.
- Describe also shows `id` as UInt64 and `geometry` as Binary, both projectable false. The first line of the o3-utf8 describe output was cut off by my 20-line tail, but that file's `zone` line is intact.

**Files** (in `D:/wt-data/u2r/files`; all four are 4594 bytes)

| file | sha256 |
|---|---|
| o3-base-fixture.parquet | aa797b1aa49e6834a5721377700b0c16bb54be10f64cb905f62079a68bfe7a75 |
| o3-utf8.parquet | aa797b1aa49e6834a5721377700b0c16bb54be10f64cb905f62079a68bfe7a75 |
| o3-large-utf8.parquet | 3c2c0cbcf402d5495f47e6daf260a8b6d318dbef0570289f3e0729499351af8a |
| o3-utf8-view.parquet | 59aa93ff0837fe8dee9161448e112aad916ee0d0f1b702e906e99451bb446e51 |

These hashes are byte-identical to the 2026-11-16 filed report's.

**Programs** (copies in `D:/wt-data/u2r/prog/`; the originals stay in the worktree)
- **o3_probe_write.rs:** 2846 bytes, sha256 2ed3ddf8ed18ab20a27b5c55405206939b6b64f5c5d695229ea590bb1619e835.
  - APIs: `spatial_engine::fixture::{write_hostile_names, HostileColumn}`, `ParquetRecordBatchReaderBuilder`, `ArrowWriter`, `WriterProperties::set_key_value_metadata`, `parquet::file::metadata::KeyValue`, `StringArray`, `LargeStringArray`, `StringViewArray`, `Field::new("zone", ty, true)`.
  - It copies the `geo` key-value metadata and reads each file's schema back.
- **o3_probe.rs:** 2707 bytes, sha256 72faf8fdde10cadb4902ff3f91f9a7a12c7788f8f18da3c9ee700d9506ac76ce.
  - APIs: `SkpHost::new`, `Catalog::new`, `StreamRegistry::new`, `session_end_channel`, `open_dataset`, `describe`, `viewport_query` with `columns: Some(["zone"])`, `StreamRegistry::redeem(stream.as_str())`, `BatchSource::next_into`, and `arrow::ipc::reader::StreamReader`.
- **Departure 1:** the `NoWatchArm` type is `#[cfg(test)]` and private at this head, so the probe defines its own `SourceWatchArm` that returns `ChecksOnly`.
- **Departure 2:** request types are built with `SKP_VERSION` (skp/0.14), `OpenDatasetRequest` takes `crs_assertion: None` and `identity: None`, and the tickets come from `StreamRegistry::new()`, which returns an `Arc`.
- **Departure 3:** the writer's `KeyValue` import was first the wrong type (`parquet::format::KeyValue`) and was changed to `parquet::file::metadata::KeyValue`.
- **Departure 4:** the writer's geo key is filtered by name from the base file's footer.
- I did not write the old `run.sh`. I ran the cargo commands directly under holds.

**Builds and runs** (all debug profile; all exit code 0 except build attempt 1; holds from `r-NN-hold.txt`)

| step | exit | start to end (UTC) | elapsed | notes |
|---|---|---|---|---|
| Writer build, attempt 1 | 101 | 02:01:37 to 02:10:34 | 537 s | Three compile errors in my own program |
| Writer build, attempt 2 | 0 | 02:10:43 to 02:10:53 | 10 s | Last line: `Finished dev profile ... in 5.65s` |
| Probe build | 0 | 02:10:59 to 02:19:49 | 530 s | Last line: `Finished dev profile ... in 8m 47s` |
| Writer run | 0 | 02:19:54 to 02:19:58 | 4 s | Prints the intended and read-back types |
| Probe run | 0 | 02:20:03 to 02:20:07 | 4 s | Output shown above |

- **Build attempts:** 3 in total, 2 for the writer and 1 for the probe. The 3 attempts took about 1077 s, under the 30-minute bound. The 2 runs took about 8 s in total.
- **Failed attempt 1, errors in my own program:**
  - E0277 on `collect`, because the `KeyValue` type was wrong.
  - E0599, `len` not found, because the `Array` trait was not imported.
  - E0308, `KeyValue` type mismatch.
- **Last lines of the writer run (verbatim):**
  - `base geo key present: true`
  - `o3-utf8.parquet: intended Utf8 read-back Utf8`
  - `o3-large-utf8.parquet: intended LargeUtf8 read-back LargeUtf8`
  - `o3-utf8-view.parquet: intended Utf8View read-back Utf8View`
- **Probe run output:** the probe's printed lines are the 20-line tail I read (`r-06-run-probe.log`), summarised in the table above.
- **Holds:** each of the 5 hold files shows one `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF ...` line and one `MACHINE_RELEASED project=SpatialIDE ... affinity=FF (cores 0-7)` line. Each hold was granted at once, and there were no exit codes 96 to 99.
- **Wait:** the long wall time of the two builds was compile time. I saw no sign of waiting on another project.

**df -m (MB available)**

| point | C: | D: |
|---|---|---|
| start | 50624 | 55699 |
| after writer build | 50623 | 54073 |
| after probe build | 50637 | 52354 |
| after writer run | 50637 | 52354 |
| after probe run (end) | 50637 | 52354 |

Both floors held at every boundary (C: over 40960, D: over 30720).

**Step 6**
- HEAD is d1298e65eb25347bb003fbb1bc8a615e90567cec.
- The porcelain shows exactly two untracked files and nothing else: `engine/examples/o3_probe_write.rs` and `kernel/examples/o3_probe.rs`.

**Departures and stops**
- The program departures are listed above.
- There were no stops.
- I did not run U1 or any suite.
- Logs are in `D:/wt-data/u2r/run`: `r-01-before.txt`, the `r-02` to `r-07` files, and `r-02-build-writer.log` for the failed first attempt.
- The claims are for Windows and this head only, and cover only the files the probe made.

No call was refused.
