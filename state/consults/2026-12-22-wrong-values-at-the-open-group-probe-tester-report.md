WRONG-VALUES PROBE: DONE; build exit 0, correction rounds 0; run exit 0; cases 14 of 14 printed; wrong values without a word 6; wrong values with a word 1; right values under another name 2; refused with a word 1; opens right 1; not written 1; cannot say 2; the two cases for the advisor printed yes; porcelain one file yes; floors held yes

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5). There was no model override and no context handoff. I have no usage figures.

This is the final report. It supersedes my earlier interim hand-back, which was labelled STOPPED and held no results. I ran nothing for this resend. Every figure comes from my earlier output and from the logs under D:/wt-data/wv-probe-1222/logs.

Two departures from the brief, both stated:
- The run's printed lines (95,927 bytes) and the test file (53,047 bytes) are not pasted whole. Both exist in full on D: and are named with their sha256. Where I quote lines, they are byte-copied from the log.
- N4's COPY statement, the page-header walk and the other choices below are my own where the form left a choice.

Four failure classes, as they apply to this harness:
- Interface: every open and stream goes through the engine's public calls. These are Dataset::open_cancellable, Dataset::open_with_declared_identity, stream_with_cancel, stream_projected_with_cancel, resolve_projection, admit_projection, AdmittedPredicate::admit and ViewportQuery::with_filter. There is no app and no private access.
- Claims point at existing results: the run log is D:/wt-data/wv-probe-1222/logs/w-02-run.log, sha256 d21f22313a28aa371f696ad1866880154a93ff685e4df230db3d7745dd8cec11.
- Operator-facing lines describe this commit: HEAD is c425292e456321f01b2fa315949cc513830c4157. In the G5 unprojected stream lines the geometry was not kept, so those row lines say "by stream order, geometry not matched". Their ids and counts are right. Only the file-row mapping is by position there.
- Every measurement reaches its assertion: the test asserts nothing about outcomes by design. Every case printed its END line. There was no HUNG and no PANIC.

## Results table (labels are mine, not grades)

| Case | Node | Who supplies the name | Form's prediction | What the run printed | My label | Prediction held |
|---|---|---|---|---|---|---|
| N1-a | two geo keys | file | takes the first key (X); QF empty; no word | Opened on EPSG:2056, geometry and bbox. QN streamed 0..9, QF streamed 0 rows. Both geo keys are in the KV. Y is never mentioned. | wrong values without a word | yes |
| N1-b | two geo keys, swapped | file | takes Y; QF leaves out 10 | Opened on EPSG:3857, geom_far and bbox_far. QF true ids 0..9, streamed 0. QN true ids none, streamed 0. | wrong values without a word (QF leaves out ten ids) | yes |
| N2-a | duplicate members in geo | file | later member wins; QN empty | Opened on EPSG:3857 with covering bbox_far. QN true ids 0..9, streamed 0. | wrong values without a word | yes |
| N2-b | duplicate primary_column | file | later wins; QN/QF refused for the covering | geometry_column geom_far, covering None, Q0 streams 10 rows. QN and QF end REFUSED NoCoveringBbox. | wrong values without a word (the open); area queries refused with a word about the covering, not the duplicate | yes |
| N3-a | two columns named name | file | name=a, name_1=b; no word | Resident names name and name_1. name_1 streamed b0..b9. The file holds no column named name_1. | right values under another name | yes |
| N3-b | name, name, name_1 | file | name_1 shows b, name_1_1 shows c | name_1 streamed b0..b9 while the file's name_1 holds c0..c9. name_1_1 streamed c. | wrong values without a word | yes |
| N4 | wrong page checksum | file | cannot say | The page header has no crc. First 32 bytes: 150015ac0115ac012c151415001506150600000200000014015a5a5a5a5a5a5a. C1 and C2 not written. C0 opened and streamed v as written. | not written | n/a |
| N5-a | case sibling and extreme timestamps | file | ID_1, Zone_1; timestamps refused | Identity file:id, verified 10, ids 500..509. ID_1 streamed 1000.., Zone_1 streamed zb... ts_us and ts_ns refused for projection and filter, in no batch. | right values under another name | yes |
| N5-b | ID first, then id | file | session ordinal; id_1 shows 500 | Identity session-ordinal:file_row_number, ids 0..9. id_1 streamed 500..509. Timestamps refused as in N5-a. | wrong values with a word (the session statement; the rename is not said) | yes |
| N6-a | zone, Zone, Zone_1 | file | Zone_1 shows q, Zone_1_1 shows r | Zone_1 streamed q0 while the file's Zone_1 holds r0. Zone_1_1 streamed r0. | wrong values without a word | yes |
| N6-b | declared identity | cannot say | declare Key_1 gives 100..109, Key_1_1 gives 200..209, Key refused | See the part below. | none | n/a |
| N6-c | file_row_number column | cannot say | cannot say | See the part below. | none | n/a |
| N6-d | operator filter | operator | F1 streams 0..4; F2 cannot say | F1 (ID >= 105) streamed ids 0..4 with ID 109..105. F2 (id >= 5) refused at admission: UnknownColumn { column: "id" }. | opens right (F1); refused with a word (F2) | F1 yes |
| L | bad last row | file | L0 and L2 end in a wkb Err, L1 clean | See the limit-file part. L0 and L2 refused with a word. L1 clean, 99,999 rows. | refused with a word (L0, L2); opens right (L1) | yes |

In the header counts, N6-d is counted as opens right and L as refused with a word.

## The two cases for the advisor, no label of mine

N6-b has no id column. The file holds key 0..9, Key 100..109 and Key_1 200..209. The three opens printed:

```
WV|N6-b|FACT|identity.source=mapped:Key_1 uniqueness=VerifiedAtOpenFullFile verified_rows=Some(10)
WV|N6-b|STREAM|declared Key_1 Q0 ids_streamed=["100", "101", "102", "103", "104", "105", "106", "107", "108", "109"]
WV|N6-b|FACT|identity.source=mapped:Key_1_1 uniqueness=VerifiedAtOpenFullFile verified_rows=Some(10)
WV|N6-b|STREAM|declared Key_1_1 Q0 ids_streamed=["200", "201", "202", "203", "204", "205", "206", "207", "208", "209"]
WV|N6-b|OPEN|Err Display=refused: `Key` cannot serve as stable feature identity — the file has no such column
WV|N6-b|OPEN|Debug=IdentityUnusable { column: "Key", detail: "the file has no such column", candidate_columns: ["key", "Key_1", "Key_1_1"], identity_source: "mapped:Key" }
```

- By the file's names, declaring Key_1 streamed the file's Key (100..109).
- By the file's names, declaring Key_1_1 streamed the file's Key_1 (200..209).
- By the file's names, declaring Key was refused.
- By the app's names, the app's Key_1 is the file's Key and the app's Key_1_1 is the file's Key_1.
- The app's name Key is not offered, so declaring Key is refused.

N6-c has geometry, file_row_number (the constant 7 in every row) and zone, with no id column:

```
WV|N6-c|FACT|identity.source=session-ordinal:file_row_number uniqueness=ByConstructionWithinGeneration verified_rows=None
WV|N6-c|STREAM|Q0 unprojected ids_streamed=["7", "7", "7", "7", "7", "7", "7", "7", "7", "7"]
WV|N6-c|PROJECT|Q0 joint projection Err Display=refused: `file_row_number` cannot be published as an attribute — this is the dataset's identity column; it already travels as `id`, and a second identity-shaped column is two names for one fact. Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids
```

- The streamed ids are the file's constant 7, ten times, under the session-ordinal identity statement.
- Projecting file_row_number alone is refused with the same word.
- zone alone streamed s0..s9 correctly.

## The limit file's three queries and the last row

- Last row as written: id 99999, 21 bytes 010300000001000000040000000000000020d64341, bounds [2700000, 1300000, 2700001, 1300001].
- Last row as read back by arrow-rs: id=99999, geometry bytes 010300000001000000040000000000000020d64341.
- The open is Ok, with the covering bbox and verified_rows 100000.
- The writer's FixtureFacts printed vertices 0, rings 0 and extent [inf, inf, -inf, -inf] for this RowsWithBounds file. Those are the writer's own facts, not the file's content.

```
WV|L|LQUERY|L0 bbox=None batches=10 rows=94737 first_id=Some("0") last_id=Some("94736") id_99999_streamed=false after_end_next_into_none=Some(true)
WV|L|LQUERY|L0 END Err Display=wkb: truncated: wanted 8 bytes at 21
WV|L|LQUERY|Debug=Wkb("truncated: wanted 8 bytes at 21")
WV|L|LQUERY|L1 ... batches=11 rows=99999 first_id=Some("0") last_id=Some("99998") id_99999_streamed=false after_end_next_into_none=Some(true)
WV|L|LQUERY|L1 END clean
WV|L|LQUERY|L2 ... batches=0 rows=0 first_id=None last_id=None id_99999_streamed=false after_end_next_into_none=Some(true)
WV|L|LQUERY|L2 END Err Display=wkb: truncated: wanted 8 bytes at 21
```

L0 streamed 94,737 of the 99,999 good rows, in 10 batches, before the refusal. The other 5,262 good rows before the bad one were not delivered.

## N5-b, both id sets

```
WV|N5-b|IDS|the file holds column "ID" = [1000, 1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008, 1009]
WV|N5-b|IDS|the file holds column "id" = [500, 501, 502, 503, 504, 505, 506, 507, 508, 509]
WV|N5-b|IDS|ids streamed (batch id column) = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
```

The file's id appears in the stream as id_1, with 500..509.

## Test file

D:/wt/wv-probe-1222/engine/tests/wrong_values_probe.rs, 53,047 bytes, sha256 2874738a97e88bdee9d66012f46727daf830beef190059ba56b4b5f47c224909. It is untracked and is the only file I added to the worktree.

## Made files

Under D:/wt-data/wv-probe-1222/files/, size then sha256:

```
609211 6e8cd5cfe01f4c6528c26fd6e6be7a51181fd85ddc50705b583e8c383322b924 limit-100000-rows-bad-last-row.parquet
12784 233600e2a6d2a5b479e53d689d45a1b6ec53c319abb1f631f54dd0957457c7bb n1a-two-geo-keys-x-then-y.parquet
12784 c08851197d97f99505fa17f11123c550ebe776fbb69b819c3f75259c3c911f7f n1b-two-geo-keys-y-then-x.parquet
12657 97d0037c2c3348e61fd1e10f4db6a7cfe0a1a56b2021eb266821342bff98596f n2a-duplicate-members-in-geo.parquet
10858 525d0e080187e9da63ba6a91ed924f88def1528c6278c1f1a72b17f68b1fe3e4 n2b-duplicate-primary-column.parquet
4751 f881e036b5b788ff1ae616c33351c53b67fb5af1ebab8c0c43bb0db02cf18e02 n3a-two-columns-named-name.parquet
5044 9d879667975c0f15b8c733981c6b9b5935041bf586bcdec9061b9e328aa7e5fe n3b-two-name-and-a-name-1.parquet
3971 5998462f0557b45c0eb7a7fcb59bee182c32406369e52d55524f8d5d4b6383e0 n4-c0.parquet
4557 290e82770af100a259020870bd42a013c03a81918b95aebe1693d02ab26fbbd1 n4-source.parquet
5893 5657e96c5e8b7724ad755e1a41edc051592a06fd9271eb18cc08dd492d196967 n5a-case-sibling-id-and-extreme-timestamps.parquet
5893 0367e9957c49a33b8e6c5dbd045fa400a31ef031c3cf236ecf5e89f000f1ff29 n5b-id-first-then-id.parquet
5044 99076d0fd6cc506921981e873eb49374f7c529d96c1f391adb5601da3b0c1dab n6a-case-siblings-zone.parquet
4841 507ff6bff8db10fd4f43d63857d1a2245ce196b1cada1b97938c654918416469 n6b-key-key-key_1-no-id.parquet
4411 c9b0faece9fe94c50e4961ebe609f54a2e6c4849fba16a33114cefa6946bbe70 n6c-file-row-number-column.parquet
4551 7d243d2267908444f7bbfb8ca6d3eef0514b8806463b5fae778632a66f6514a1 n6d-parcel-key-and-ID.parquet
```

N4's C1 and C2 files were never written, because the page header has no crc.

## Logs

All under D:/wt-data/wv-probe-1222/logs/:
- m-01-hold.txt, 252 bytes
- m-02-hold.txt, 343 bytes
- w-01-build.log, 6,404 bytes
- w-02-run.log, 95,927 bytes

The run log ends:

```
WV|L|END|
ok

test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 2.96s

rc=0
```

## Build and run: hold lines, exit codes, times

Build:
- Hold line: `hold shared -Project SpatialIDE -What "wv probe: build" -Minutes 60 -MaxWaitMinutes 90`.
- Hold log (m-01-hold.txt): `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:39928 also=bash.exe:17100 (commands started from now on inherit it; release when done)`, then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:39928 affinity=FFFF (cores 0-15)`.
- Command: `cargo test --locked -p spatial-engine --test wrong_values_probe --no-run`, exit 0.
- Started about 13:10:55Z and had finished by 13:21:23Z. Cargo reported 10m 11s.
- The package name spatial-engine comes from engine/Cargo.toml.
- No --features were needed, because the engine's dev-dependency on itself enables fixture (engine/Cargo.toml).
- The one warning is an unused `attrs` parameter in the test file's `show` function.
- It compiled on the first try, so there were no correction rounds.

Run:
- Hold line: `hold shared -Project SpatialIDE -What "wv probe: run" -Minutes 35 -MaxWaitMinutes 90`.
- Hold log (m-02-hold.txt): `MACHINE_WAITING shared: turn of SpatialIDE held by pid 59220 since 2026-12-22T13:21:19.755Z`, then `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:7704 also=bash.exe:59824 (commands started from now on inherit it; release when done)`, then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:7704 affinity=FFFF (cores 0-15)`.
- Command: `cargo test --locked -p spatial-engine --test wrong_values_probe -- --test-threads=1 --nocapture`, exit 0. The test took 2.96 s. There was one run only.
- It started after 13:21:26Z. The post-run check was 13:22:25Z.
- Every command ran with TMP, TEMP, CARGO_TARGET_DIR (D:/wt-targets/wv-probe-1222), CARGO_BUILD_JOBS, RUST_TEST_THREADS and WV_FILES set as in the brief.

## Git and floors

| Moment | HEAD | Porcelain | Floors |
|---|---|---|---|
| Opening, 13:04:53Z | c425292e456321f01b2fa315949cc513830c4157 | empty | /c above floor, /d above floor |
| Before the run, 13:21:26Z | unchanged | `?? engine/tests/wrong_values_probe.rs` | /c above floor, /d above floor |
| Closing, 13:22:25Z | c425292e456321f01b2fa315949cc513830c4157 | `?? engine/tests/wrong_values_probe.rs` | /c above floor, /d above floor |

## Choices where the form left one

- Environment variable: the test reads WV_FILES, which the brief sets, and falls back to WV_PROBE_DIR, which the form names.
- Cancel tokens: every open and stream gets a fresh CancelToken, because a dropped stream cancels its own token. All of them are remembered so a hang can cancel them.
- Key/value metadata: read with DuckDB `parquet_kv_metadata`, with key and value cast to BLOB and hashed as raw bytes.
- N4 page header: parsed with a small generic Thrift compact parser, not a fixed 0x15 pattern. It walks the pages of the v chunk to the one holding row 5's eight value bytes.
  - The offset was unique at 1009.
  - The page at 944 has header length 19, type 0, compressed size 86, and no field 4.
- N4 files: because no crc was present, C1 and C2 were not written and nothing was patched in. C0 was still opened and streamed.
- N4 `geo` label: the C0 KV line says "no template matches" because N4 passed no template list. It is not a difference in the `geo` text. Its sha256 equals the standard geo text's in the other cases (c95df4be...).
- Projection set: "every resident attribute" excludes the geometry column, `id`, a mapped identity column, and timestamp columns. The left-out names are printed. After a refused joint projection each name is tried alone.
- Row mapping: streamed rows are mapped to file rows by re-encoded geometry. Where geometry was not kept the line says it used stream order.
- Extra prints beyond the form: the ARROW:schema key/value entries in the KV lines, the PROJECTED-Q0 lines in the G5 cases, and the FixtureFacts Debug in the L case.

This report was already final and nothing in it changed since I wrote it. It is resent here whole.

REPORT PATH: state/consults/2026-12-22-wrong-values-at-the-open-group-probe-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report whole as it arrived, its lines without the two-space indent the message frame adds (15638 bytes, sha256 8b2ee468bd301a2f5b539227d66514040583279c8e03f62cfee33783c25040a0). The tester handed back once before it, while its build still ran, with no result; and this report was asked for a second time, with no new run, because the first sending had not reached the custodian.
