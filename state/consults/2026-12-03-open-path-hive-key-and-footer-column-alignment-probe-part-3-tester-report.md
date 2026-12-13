*The probe's third part on the node open-path-hive-key-and-footer-column-alignment, under the advisor's ruling ADV-2026-12-03-14 item 9 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-14-the-fix-is-the-file-only-read-a-third-probe-part-the-full-form-drafted-the-kl-words-wait.md`), run by the tester of parts 1 and 2 in its scratch code alone. Filed by the custodian from the tester's hand-back message, its text byte for byte with the harness's two-space indent removed (5189 bytes, sha256 6112f034fbd42c9683e9833f6ef9e7ad5affd1165b2d658755dfcc2b85c5455f); the tester wrote no file. Received before 2026-12-03T15:12:03Z (date -u, the hold note). Its facts went to the advisor by message before this filing. Facts only; nothing in it is a ruling.*

---

PROBE 3: PREPARED; HIVE OFF: file's own in all; OWN NAME (default): own; OWN NAME (hive off): own

I am Sonnet 5.5 (claude-sonnet-5-5). There was no model override and no context handoff. The run reached no bound. Every fact below is from the logs named at the end, which exist in D:/wt-data/probe-openpath.

**Versions**
- DuckDB `SELECT version()`: v1.5.5.
- The read checkout is the detached worktree D:/wt/read-1203d at 9770826330b7ed72539641bb4b0f69a70e7996c5. The engine there is as main had it at 0aa4f9c01238b7b07a509ebd62a33e1bf45ebd28, apart from the PR 377 change in lod.rs, which the open does not use. I did not move the checkout.

**Failure classes as they apply to this probe**
1. **Interface:** I could not reach the engine's own connection setup, because `configure_connection` in engine/src/pool.rs is `pub(crate)`. I therefore copied its statement. This is a departure from using the engine's connection, so the configured connection is a copy of the engine's setup, not the engine's own connection.
2. **Results exist:** p-07-run3.log.
3. **Lines describe this commit:** the checkout above.
4. **Assertions:** the probe prints facts and asserts nothing. It reached every printing step.

**(d) Bound path with hive_partitioning = false on a configured connection**
- The copied statement, `CONFIGURE_SQL`, byte for byte from engine/src/pool.rs (it is split across lines in the source), verbatim: `SET autoinstall_known_extensions=false; SET autoload_known_extensions=false; SET enable_geoparquet_conversion=false`.
- The statement prepared was `SELECT * FROM read_parquet(?, hive_partitioning = false)`, with the path bound as a parameter through `query_arrow`.
- Because `enable_geoparquet_conversion=false`, geometry binds as Binary, which is the engine's own bind.

| Fixture | Prepared | Bound columns (names and types, in order) | Bound count vs footer | Key column's first five |
|---|---|---|---|---|
| T1 `zone=folder` | ok | id UInt64, geometry Binary, zone Utf8 | 3 vs 3 | `col0-row0 | ... | col0-row4`, equal to the file's own |
| T2 `ZONE=folder` | ok | same as T1 | 3 vs 3 | same, equal to the file's own |
| T3 `id=7` | ok | id UInt64, geometry Binary | 2 vs 2 | `0 | 1 | 2 | 3 | 4`, equal to the file's own |
| T4 `geometry=a` | ok | id UInt64, geometry Binary | 2 vs 2 | WKB hex `010300000001000000040000000000000020d64341...`, equal to the file's own |
| T5 `bbox=a` | ok | id UInt64, geometry Binary, bbox Struct(xmin, ymin, xmax, ymax Float64) | 3 vs 3 | the struct `{xmin: 2600000.0, ymin: 1200000.0, xmax: 2600001...`, equal to the file's own |
| CC-6 `kv/year=2024` | ok | id UInt64, geometry Binary, bbox Struct | 3 vs 3 | no `year` column appears in the bound result; the file has none |
| DEEP `kv-deep/zone=folder/sub` | ok | id UInt64, geometry Binary, zone Utf8 | 3 vs 3 | `col0-row0 | ... | col0-row4`, equal to the file's own |

No fixture read with `hive_partitioning = false` showed a key's column or a folder's value, so the stop rule did not fire.

**(e) The file's own name: ownname/zone=folder.parquet** (T1's shape; the folder `ownname` has no `=`)
- Default read, bound path with no option: prepared ok. Bound count 3 against footer 3: id UInt64, geometry Binary, zone Utf8. First five of zone are `col0-row0 | ... | col0-row4`, equal to the file's own. Not replaced.
- With `hive_partitioning = false`: prepared ok, with the same names, types and count. The first five of zone are again `col0-row0 | ... | col0-row4`. Not replaced.

**Logs and exit codes**
- p-05-build3.log: exit 101. A backslash typo in my own part3.rs, E0762 (a character literal `'\'` came out unterminated). I fixed it in the scratch crate alone.
- p-06-build3b.log: exit 0, cargo reports 5.66s.
- p-07-run3.log: exit 0.
- Hold durations: not recorded. Neither the build nor the run was wrapped in `time`.

**Bounds**
- The build line ran under `timeout -s KILL 1200` and the run line under `timeout -s KILL 900`.
- Neither bound was reached. The only recorded cargo time is the successful build's 5.66s, and the failed build's own time is also well inside 20 minutes.
- So no process list was needed, and I stopped no process.

**df**

| Moment | C: free (MB) | D: free (MB) |
|---|---|---|
| Before the first build | 43287 | 51161 |
| After the successful build, before the run | 43286 | 51161 |
| After the run | 43286 | 51058 |

Both are above the floors.

**Departures**
1. The connection is a copy of the engine's setup statement, not the engine's own connection setup, because `configure_connection` is `pub(crate)`.
2. The build and run each took one hold with an extra step for the failed build, so I used one more hold than minimum. Nothing was run another way.
3. part3.rs is a new scratch binary in D:/wt-data/probe-openpath/probe/src/bin/part3.rs. Its fixtures are in fixtures3, and parts 1 and 2 and their logs and fixtures were not changed. Cargo.toml needed no change.

**Stops:** none. No git writes. Nothing in or under C:/dev/spatial-ide was opened. No transcript or background output file was read. No messages were sent.

REPORT PATH: state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md
