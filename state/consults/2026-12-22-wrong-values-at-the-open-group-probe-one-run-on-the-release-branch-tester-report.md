WRONG-VALUES PROBE ON THE RELEASE BRANCH AT 514f9e11: build exit 0; run exit 0; cases printed 14 of 14; N6-c: the file opens yes, identity stated session-ordinal:file_row_number (uniqueness ByConstructionWithinGeneration, verified_rows None), every id the same yes (all ten are "7"), a word said about it no; porcelain the probe file alone yes; floors held yes

Correction first. In my earlier plain-text report I mistyped the N6-c fence: the line for row=8 of the "alone zone" stream ended with pos2=s9 where the log reads pos2:zone=s8. The fence below is corrected from the log output I read. The custodian should still compare all lines by script against w-02-run.log. My earlier hand-back was sent too early, while the build was still running, and the later report went out as plain text, so it did not reach you. This is the one final report. I ran nothing further. The run was one build and one run, unchanged, asserting nothing and grading nothing. The test reported 1 passed.

N6-c, every printed line (47 lines):
```
WV|N6-c|BEGIN|
WV|N6-c|FILE|D:/wt-data/wv-v02-1222/files/n6c-file-row-number-column.parquet bytes=4411 sha256=c9b0faece9fe94c50e4961ebe609f54a2e6c4849fba16a33114cefa6946bbe70
WV|N6-c|WROTE|pos=0 name="geometry" type=Binary values=[bin(len=77,sha256=67fc71aa545c06df), bin(len=77,sha256=ecafe28041535d82), bin(len=77,sha256=c2a2a7bdfc94b848), bin(len=77,sha256=54d1d8c9c8ec60d9), bin(len=77,sha256=2f573d308ed1af47), bin(len=77,sha256=8120970002767183), bin(len=77,sha256=1d6bfd5048bd8a84), bin(len=77,sha256=60cfb6580f9123bf), bin(len=77,sha256=62062114ffe80529), bin(len=77,sha256=1c25a02ec56b00ae)]
WV|N6-c|WROTE|pos=1 name="file_row_number" type=Int64 values=[7, 7, 7, 7, 7, 7, 7, 7, 7, 7]
WV|N6-c|WROTE|pos=2 name="zone" type=Utf8 values=[s0, s1, s2, s3, s4, s5, s6, s7, s8, s9]
WV|N6-c|KV|entry=0 key="geo" value_len=2290 value_sha256=c95df4be3c29f9255eeeaa665910b81e7d8c65f6bb3ef7bbd39a89cc613f38dc template=standard
WV|N6-c|KV|entry=1 key="ARROW:schema" value_len=316 value_sha256=7b85656a82359287758c88bd6d44ae9f8e5e0a28d1f390acf49c8c651c34275d template=-
WV|N6-c|OPEN|Ok
WV|N6-c|FACT|geometry_column="geometry" geometry_encoding=Polygon crs.identifier="EPSG:2056" crs.source=File
WV|N6-c|FACT|covering=None
WV|N6-c|FACT|admission=Some(AdmissionRecord { crs_provenance: Declared, axis_provenance: Declared, declared_axis_order: Some(EastingNorthing), format_rule_reference: None, coordinate_unit: Metre, coordinate_unit_source: Some(Definition), sanity_level: NotChecked, sanity_reason: "no format rule was applied, so nothing about the coordinates was assumed and there is nothing to convict" })
WV|N6-c|FACT|identity.source=session-ordinal:file_row_number uniqueness=ByConstructionWithinGeneration verified_rows=None
WV|N6-c|FACT|file_schema pos=0 name="geometry" type=Binary metadata={}
WV|N6-c|FACT|file_schema pos=1 name="file_row_number" type=Int64 metadata={}
WV|N6-c|FACT|file_schema pos=2 name="zone" type=Utf8 metadata={}
WV|N6-c|STREAM|Q0 unprojected batches=1 rows=10 batch_fields=["id", "geometry"] after_end_next_into_none=Some(true)
WV|N6-c|STREAM|Q0 unprojected ids_streamed=["7", "7", "7", "7", "7", "7", "7", "7", "7", "7"]
WV|N6-c|STREAM|Q0 unprojected row=0 id=7 file_row=0 (by geometry) | file row: pos1:file_row_number=7 pos2:zone=s0
WV|N6-c|STREAM|Q0 unprojected row=1 id=7 file_row=1 (by geometry) | file row: pos1:file_row_number=7 pos2:zone=s1
WV|N6-c|STREAM|Q0 unprojected row=2 id=7 file_row=2 (by geometry) | file row: pos1:file_row_number=7 pos2:zone=s2
WV|N6-c|STREAM|Q0 unprojected row=3 id=7 file_row=3 (by geometry) | file row: pos1:file_row_number=7 pos2:zone=s3
WV|N6-c|STREAM|Q0 unprojected row=4 id=7 file_row=4 (by geometry) | file row: pos1:file_row_number=7 pos2:zone=s4
WV|N6-c|STREAM|Q0 unprojected row=5 id=7 file_row=5 (by geometry) | file row: pos1:file_row_number=7 pos2:zone=s5
WV|N6-c|STREAM|Q0 unprojected row=6 id=7 file_row=6 (by geometry) | file row: pos1:file_row_number=7 pos2:zone=s6
WV|N6-c|STREAM|Q0 unprojected row=7 id=7 file_row=7 (by geometry) | file row: pos1:file_row_number=7 pos2:zone=s7
WV|N6-c|STREAM|Q0 unprojected row=8 id=7 file_row=8 (by geometry) | file row: pos1:file_row_number=7 pos2:zone=s8
WV|N6-c|STREAM|Q0 unprojected row=9 id=7 file_row=9 (by geometry) | file row: pos1:file_row_number=7 pos2:zone=s9
WV|N6-c|STREAM|Q0 unprojected END clean
WV|N6-c|PROJECT|Q0 resident attributes projected=["file_row_number", "zone"] left out=["geometry"]
WV|N6-c|PROJECT|Q0 joint projection Err Display=refused: `file_row_number` cannot be published as an attribute — this is the dataset's identity column; it already travels as `id`, and a second identity-shaped column is two names for one fact. Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids
WV|N6-c|PROJECT|Debug=AttributeUnpublishable { column: "file_row_number", detail: "this is the dataset's identity column; it already travels as `id`, and a second identity-shaped column is two names for one fact" }
WV|N6-c|PROJECT|Q0 alone "file_row_number" Err Display=refused: `file_row_number` cannot be published as an attribute — this is the dataset's identity column; it already travels as `id`, and a second identity-shaped column is two names for one fact. Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids
WV|N6-c|PROJECT|Debug=AttributeUnpublishable { column: "file_row_number", detail: "this is the dataset's identity column; it already travels as `id`, and a second identity-shaped column is two names for one fact" }
WV|N6-c|STREAM|Q0 alone "zone" batches=1 rows=10 batch_fields=["id", "geometry", "zone"] after_end_next_into_none=Some(true)
WV|N6-c|STREAM|Q0 alone "zone" ids_streamed=["7", "7", "7", "7", "7", "7", "7", "7", "7", "7"]
WV|N6-c|STREAM|Q0 alone "zone" row=0 id=7 file_row=0 (by geometry) | zone: streamed=s0 file=[pos2=s0] | file row: pos1:file_row_number=7 pos2:zone=s0
WV|N6-c|STREAM|Q0 alone "zone" row=1 id=7 file_row=1 (by geometry) | zone: streamed=s1 file=[pos2=s1] | file row: pos1:file_row_number=7 pos2:zone=s1
WV|N6-c|STREAM|Q0 alone "zone" row=2 id=7 file_row=2 (by geometry) | zone: streamed=s2 file=[pos2=s2] | file row: pos1:file_row_number=7 pos2:zone=s2
WV|N6-c|STREAM|Q0 alone "zone" row=3 id=7 file_row=3 (by geometry) | zone: streamed=s3 file=[pos2=s3] | file row: pos1:file_row_number=7 pos2:zone=s3
WV|N6-c|STREAM|Q0 alone "zone" row=4 id=7 file_row=4 (by geometry) | zone: streamed=s4 file=[pos2=s4] | file row: pos1:file_row_number=7 pos2:zone=s4
WV|N6-c|STREAM|Q0 alone "zone" row=5 id=7 file_row=5 (by geometry) | zone: streamed=s5 file=[pos2=s5] | file row: pos1:file_row_number=7 pos2:zone=s5
WV|N6-c|STREAM|Q0 alone "zone" row=6 id=7 file_row=6 (by geometry) | zone: streamed=s6 file=[pos2=s6] | file row: pos1:file_row_number=7 pos2:zone=s6
WV|N6-c|STREAM|Q0 alone "zone" row=7 id=7 file_row=7 (by geometry) | zone: streamed=s7 file=[pos2=s7] | file row: pos1:file_row_number=7 pos2:zone=s7
WV|N6-c|STREAM|Q0 alone "zone" row=8 id=7 file_row=8 (by geometry) | zone: streamed=s8 file=[pos2=s8] | file row: pos1:file_row_number=7 pos2:zone=s8
WV|N6-c|STREAM|Q0 alone "zone" row=9 id=7 file_row=9 (by geometry) | zone: streamed=s9 file=[pos2=s9] | file row: pos1:file_row_number=7 pos2:zone=s9
WV|N6-c|STREAM|Q0 alone "zone" END clean
WV|N6-c|END|
```
For N6-c, no line says the ids are identical or names the clash with the engine's row-number column. The only word printed on that column is the refusal to publish it as an attribute (AttributeUnpublishable), in the two projections that name it. The "zone" projection alone streamed correctly, with ids still all 7.

The 14 cases, in a few words each (counts are lines beginning WV|<case>|; the per-case lines were checked only for the OPEN, identity and refusal lines):

| Case | Lines | What this run printed |
|---|---|---|
| N1-a | 63 | opened; identity file:id, VerifiedAtOpenFullFile, 10 rows |
| N1-b | 54 | opened; identity file:id, verified over 10 rows |
| N2-a | 53 | opened; identity file:id, verified over 10 rows |
| N2-b | 55 | opened; identity file:id, verified over 10 rows |
| N3-a | 33 | opened; identity file:id, verified over 10 rows |
| N3-b | 35 | opened; identity file:id, verified over 10 rows |
| N4 | 36 | opened; identity file:id, verified over 10 rows |
| N5-a | 59 | opened; identity file:id, verified over 10 rows |
| N5-b | 62 | opened; identity session-ordinal:file_row_number; ids streamed 0 to 9; joint projection of ID, id_1, zone, Zone_1 is Ok; row 0 shows id_1 streamed as 500 while the file holds no column of that name |
| N6-a | 35 | opened; identity file:id, verified over 10 rows |
| N6-b | 58 | two opens succeeded (mapped:Key_1, mapped:Key_1_1); one open refused with IdentityUnusable for column Key, candidates key, Key_1, Key_1_1 |
| N6-c | 47 | opened; identity session-ordinal; every id 7; projections naming file_row_number refused with AttributeUnpublishable; zone alone streamed correctly |
| N6-d | 27 | opened; identity mapped:parcel_key, verified over 10 rows |
| L | 24 | opened; identity file:id, verified over 100000 rows |

Total: 641 lines beginning WV|.

Step 6, a reading of engine/src on this branch (a reading, not a run):
- identity.rs, constant FILE_ROW_NUMBER_COLUMN is "file_row_number"; the SessionOrdinal arm of the id source names its source_column() and its text "session-ordinal:file_row_number" by it.
- dataset.rs, the open-time identity function: when the file has no id column and no mapped column it opens with the session ordinal, with the comment "Nothing is read to reach it" (no whole-file read, no hash, no uniqueness scan). It does not look for a file column of that name.
- attributes.rs, AttributeUnpublishable with the "identity column" detail: the only place a column named file_row_number is treated specially, and only on the projection side.
- I did not find, with a grep for file_row_number, row_number and SessionOrdinal over engine/src, the place where the streamed id is produced from the row-number column. That the id comes from DuckDB's file_row_number read from the file is an inference from the printed ids of 7. My searches did not confirm it.

Files, commands, times:
- Run log: D:/wt-data/wv-v02-1222/logs/w-02-run.log, 95947 bytes, sha256 baa5002c537d5636e6130bec95fc7fef182291d3568ebae820584af4fd9622eb. Last lines: "WV|L|END|", "ok", "test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 4.19s", "rc=0".
- Build log: D:/wt-data/wv-v02-1222/logs/w-01-build.log, ends "Finished `test` profile [unoptimized + debuginfo] target(s) in 12m 14s", one compiler warning, rc=0.
- Hold logs: m-01-hold.txt and m-02-hold.txt in the same folder. Build hold: several MACHINE_WAITING lines (turn held by pid 61268 since 2026-12-22T15:20:58Z), then MACHINE_HOLD (shell bash.exe:38648), then MACHINE_RELEASED. Run hold: MACHINE_WAITING (pid 66760 since 2026-12-22T15:43:24Z), then MACHINE_HOLD (shell bash.exe:73936), then MACHINE_RELEASED. Both holds returned exit 0.
- Probe file: D:/wt/wv-v02-1222/engine/tests/wrong_values_probe.rs, 53047 bytes, sha256 2874738a97e88bdee9d66012f46727daf830beef190059ba56b4b5f47c224909, equal to the source at the copy and after the run.
- Commands: as given, with PREFIX written out in full. Build: cargo test --locked -p spatial-engine --test wrong_values_probe --no-run (hold 60 min, timeout 3600). Run: the same command with -- --test-threads=1 --nocapture (hold 35 min, timeout 1800).
- date -u times: 2026-12-22T15:27:34Z at the start. 15:43:25Z after the build, which had finished by then. 15:52:51Z after the run.
- Git: HEAD 514f9e11f640ec9a53b3dcfa6528020263ee4bed at the start and the end. Porcelain empty at the start. At the end it was "?? engine/tests/wrong_values_probe.rs" only.
- Floor check (before the build, before the run, at the end): "/c above floor" and "/d above floor" each time.
- Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5), with no override. The context handoff was my own early interim hand-back, described above.
- The four failure classes as they apply: the harness calls the engine's own open and stream interface as the product exposes it; every result claim points to the run log, which exists; each line describes this run at this commit; every case reached its printing, 14 of 14, and the probe asserts nothing by design.

REPORT PATH: state/consults/2026-12-22-wrong-values-at-the-open-group-probe-one-run-on-the-release-branch-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the run ordered by ADV-2026-12-22-15 item 4, whole as it arrived, its lines without the two-space indent the message frame adds (12649 bytes, sha256 826e9b49e0fc0e267ba085fec716210fdb50b2433b5b19c364cd5574e3824736). The tester's first hand-back, an interim line, and a later report that did not arrive are not filed. The custodian compared by script: the forty-seven lines of the fence equal the run log; every line the log prints for the probe is filed beside this report (`state/consults/2026-12-22-wrong-values-at-the-open-group-probe-one-run-on-the-release-branch-run-lines.txt`); against the filed lines of main's run at c425292e, twelve of the fourteen cases are equal once the folder is left out, N4 differs in one more folder path, and N6-b differs in the refusal's text, which is longer on the release branch. So the probe's findings on main in these cases, N6-c among them, hold on release/v0.2 at 514f9e11 as well. It is the engine's probe; no run of the release branch's app was made.
