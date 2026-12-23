VERDICT: PASS WITH NOTES — covering P-A at d63d2fc16; own bounds check FAIL (1 line, my check's own fault, no finding: see check 1); ceilings held for product and files, tests over 2,000 by 1,495 (class 8, known) and under the 3,500 stop by 5; sights clear; the human's terms 4 of 4 hold; ruled texts 6 of 6 equal; clauses 25 of 26 signed (the Note's clause 5 is not yet built); rows lost without a word in the model 0; the literal skp/0.20, right; head green; mutations 10 of 10 as named; the series confirmed, 3 stops met in the first run, 2 marks met in the second; posture (a) changes nothing (b) changes nothing (c) changes (one member and one refusal, no command, no capability)
`cut/covering-unplaced-rows @ d63d2fc16f000b4e95a81e3792bd8de5541dc799`, base 01998015ea3e686a9807ab581f9bb39f8eb6ba09, main read at e9d80ef0580261bbd34d91743aa4e7101c7869ca.
REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-build-gate-reviewer.md

I had rulings 26 to 29 (ADV-2026-12-23-26, -27, -28, -29) as copies the custodian had checked by sha256. I read all four and questions-2.md.

No finding blocks. Six notes follow check 10.

# Check 1. Bounds

Command: `node D:/wt-data/pa-gate-1222/r/r-03-bounds.mjs`, once, exit 1, output r-03-bounds.log (12534 bytes, sha256 3898bb2ab4eb7eccf3a64fdfe7dda14b2c87971be40b8b621cb8c1de33b90c72). Script: 17729 bytes, sha256 959cabf3f45a076b9bdd0c050e8542372c80e73f6bd1106f76c8f815549d9aa6; given whole at the end.

**The one FAIL is my check's own fault, and I neither edited it nor ran it again.** It counted any quoted old literal outside the records as left behind. The one line it met is in protocol/skp/tests/fixtures.rs, in the doc comment of `skp_version_is_skp_0_20`: the recorded mutation "the literal back to `"skp/0.19"`". That line is right as it stands. The diff of that file shows every compared literal moved.

Output whole:

```
== 1. files and lines ==
OK   | the merge base is BASE | 01998015ea3e686a9807ab581f9bb39f8eb6ba09
OK   | files at most 72 | 68 files
note | product file | engine/src/lib.rs: 8 product, 0 in tests inside it
note | product file | engine/src/stream.rs: 265 product, 35 in tests inside it
note | product file | engine/src/wkb.rs: 52 product, 119 in tests inside it
note | product file | frontends/shell/src/skp/client.ts: 4 product, 0 in tests inside it
note | product file | frontends/shell/src/skp/types.ts: 6 product, 0 in tests inside it
note | product file | kernel/src/lib.rs: 92 product, 58 in tests inside it
note | product file | kernel/src/skp.rs: 40 product, 2 in tests inside it
note | product file | protocol/data-plane/src/adapter_ws.rs: 16 product, 0 in tests inside it
note | product file | protocol/data-plane/src/lib.rs: 4 product, 0 in tests inside it
note | product file | protocol/data-plane/src/pump.rs: 14 product, 0 in tests inside it
note | product file | protocol/data-plane/src/transport.rs: 19 product, 0 in tests inside it
note | product file | protocol/data-plane/src/wire.rs: 14 product, 29 in tests inside it
note | product file | protocol/skp/src/v0/commands.rs: 6 product, 42 in tests inside it
note | product file | protocol/skp/src/v0/mod.rs: 6 product, 0 in tests inside it
note | area | D documents: 7 files, 181 lines, section 7 says 214
note | area | P data-plane/src: 5 files, 67 lines, section 7 says 132
note | area | P engine/src: 3 files, 325 lines, section 7 says 242
note | area | P kernel/src: 2 files, 132 lines, section 7 says 115
note | area | P protocol/skp: 3 files, 54 lines, section 7 says 106
note | area | P shell: 2 files, 10 lines, section 7 says 28
note | area | R the form itself: 1 files, 39 lines
note | area | T data-plane tests: 1 files, 185 lines, section 7 says 110
note | area | T engine/tests: 2 files, 2011 lines, section 7 says 750
note | area | T fixtures, JSON: 15 files, 221 lines
note | area | T fixtures, README: 1 files, 8 lines
note | area | T fixtures, their test: 1 files, 33 lines
note | area | T kernel tests, the member and K6: 17 files, 194 lines, section 7 says 120
note | area | T kernel/tests/unplaced_rows_skp.rs: 1 files, 490 lines, section 7 says 300
note | area | T shell tests: 7 files, 68 lines, section 7 says 60
note | area | T tests inside product files: 285 lines, section 7 says 150
OK   | product at most 750 lines | 588
note | tests against section 7's 2,000 | 3495 with the JSON fixtures, 3274 without: over by 1495 (class 8, known)
OK   | tests at most the advisor's 3,500, fixtures counted in | 3495
note | total | 4119 added, 184 removed
OK   | no area of product outside section 7 | P engine/src; P shell; P kernel/src; P data-plane/src; P protocol/skp
== 2. unchanged code ==
OK   | engine/src/stream.rs fn build_sql( byte for byte as at BASE | 18631 and 18631 characters
OK   | engine/src/stream.rs pub fn stream_for_publish( byte for byte as at BASE | 533 and 533 characters
OK   | engine/src/stream.rs fn prepare_float_filter( byte for byte as at BASE | 1251 and 1251 characters
OK   | engine/src/stream.rs fn check_nan( byte for byte as at BASE | 1302 and 1302 characters
OK   | engine/src/stream.rs fn flush( byte for byte as at BASE | 5749 and 5749 characters
OK   | engine/src/stream.rs fn classify( byte for byte as at BASE | 388 and 388 characters
OK   | engine/src/stream.rs fn classify_fetch_panic( byte for byte as at BASE | 209 and 209 characters
OK   | engine/src/stream.rs fn column_u64( byte for byte as at BASE | 4051 and 4051 characters
OK   | engine/src/stream.rs fn binary_value( byte for byte as at BASE | 618 and 618 characters
OK   | engine/src/stream.rs fn cut_reason( byte for byte as at BASE | 375 and 375 characters
OK   | engine/src/stream.rs fn single_run_retention( byte for byte as at BASE | 190 and 190 characters
OK   | engine/src/stream.rs pub fn publish() byte for byte as at BASE | 736 and 736 characters
OK   | engine/src/stream.rs fn for_publish( as at BASE but for the one field and comments | the field stands 1 time(s)
OK   | engine/src/stream.rs pub fn stream_with_cancel( as at BASE but for the one field and comments | the field stands 1 time(s)
OK   | engine/src/stream.rs pub fn stream_projected_with_cancel( as at BASE but for the one field and comments | the field stands 1 time(s)
OK   | engine/src/stream.rs pub fn stream_indexed_experimental( as at BASE but for the one field and comments | the field stands 1 time(s)
OK   | engine/src/stream.rs pub fn stream_budgeted_experimental( as at BASE but for the one field and comments | the field stands 1 time(s)
OK   | engine/src/stream.rs pub fn stream_rowgroup_pruned_experimental( as at BASE but for the one field and comments | the field stands 1 time(s)
OK   | engine/src/stream.rs pub fn stream_rowgroup_pruned_budgeted_experimental( as at BASE but for the one field and comments | the field stands 1 time(s)
OK   | exactly one plan has the limit | 1 line(s) in the whole file, tests included
== 3. the wire ==
OK   | codes and tags of BASE stand unchanged | pub const TAG_OPEN: u8 = 0x0f; pub const TAG_BATCH: u8 = 0x10; pub const TAG_PROGRESS: u8 = 0x11; pub const TAG_TERMINAL: u8 = 0x12; pub const TAG_CREDIT: u8 = 0x01; pub const TAG_CANCEL: u8 = 0x02; pub const TAG_START: u8 = 0x03; pub const TERM_COMPLETED: u8 = 0; pub const TERM_CANCELLED: u8 = 1; pub const TERM_PRODUCER_FAILED: u8 = 2; pub const TERM_TRANSPORT_FAILED: u8 = 3; pub const TERM_DECODE_FAILED: u8 = 4;
OK   | one code is new and it is 6 | pub const TERM_COMPLETED_COUNTED: u8 = 6;
OK   | no terminal constant is 5 | 6 terminal constants
OK   | protocol/data-plane/src/wire.rs pub fn frame( byte for byte as at BASE | 277 and 277 characters
OK   | protocol/data-plane/src/wire.rs pub fn terminal_payload( byte for byte as at BASE | 184 and 184 characters
OK   | protocol/data-plane/src/wire.rs pub fn progress_payload( byte for byte as at BASE | 265 and 265 characters
OK   | protocol/data-plane/src/wire.rs pub fn patch_len( byte for byte as at BASE | 401 and 401 characters
OK   | protocol/data-plane/src/wire.rs pub fn payload_len( byte for byte as at BASE | 152 and 152 characters
OK   | protocol/data-plane/src/wire.rs pub fn parse_start( byte for byte as at BASE | 458 and 458 characters
OK   | the subprotocol name is as at BASE | pub const SUBPROTOCOL: &str = "spatial-dp.v0";
== 4. the literal ==
OK   | the literal is the next after main's now | BASE skp/0.19, main now skp/0.19, HEAD skp/0.20
OK   | the shell and the host carry the same literal | skp/0.20
note | lines with a quoted literal change in | 78a3b9c9c: 23 files, 16 of them fixtures
OK   | every fixture that carries the literal changed in one commit | 78a3b9c9c
note | files with the quoted literal of BASE at BASE | 23
FAIL | no file outside the records carries the quoted old literal at HEAD | protocol/skp/tests/fixtures.rs
note | files with the quoted new literal at HEAD | 23: frontends/shell/src/admission/RefusalBlock.test.tsx frontends/shell/src/admission/admitDataset.test.ts frontends/shell/src/project/saveProject.test.ts frontends/shell/src/skp/client.test.ts frontends/shell/src/skp/types.ts protocol/skp/SKP-V0.md protocol/skp/src/v0/mod.rs protocol/skp/tests/conformance/fixtures/refusals-any-layer.json protocol/skp/tests/conformance/fixtures/refusals-at-deserialize.json protocol/skp/tests/conformance/fixtures/requests-accept.json protocol/skp/tests/data/v0-cancel-request.json protocol/skp/tests/data/v0-close_dataset-request.json protocol/skp/tests/data/v0-describe-request.json protocol/skp/tests/data/v0-open_dataset-request-set-aside.json protocol/skp/tests/data/v0-open_dataset-request-with-crs_assertion-and-identity.json protocol/skp/tests/data/v0-open_dataset-request.json protocol/skp/tests/data/v0-record_step-request-filter-apply.json protocol/skp/tests/data/v0-record_step-request-style-set-fill-match.json protocol/skp/tests/data/v0-record_step-request-style-set.json protocol/skp/tests/data/v0-viewport_query-request-with-columns.json protocol/skp/tests/data/v0-viewport_query-request-with-filter.json protocol/skp/tests/data/v0-viewport_query-request.json protocol/skp/tests/fixtures.rs
OK   | every file that carried the old one carries the new one | none left behind
== 5. commands, tickets, admission ==
OK   | no path under a capabilities folder | 0 of 68
OK   | no path under src-tauri | 0
OK   | the data plane's server and session files are untouched | none
OK   | the control plane's types are the same set | 73 types
OK   | kernel/src/skp.rs pub fn mint( byte for byte as at BASE | 1380 and 1380 characters
OK   | kernel/src/skp.rs pub fn redeem( byte for byte as at BASE | 1984 and 1984 characters
OK   | kernel/src/skp.rs pub fn cancel(&self, handle byte for byte as at BASE | 2263 and 2263 characters
OK   | kernel/src/skp.rs pub fn cancel_all_for_dataset( byte for byte as at BASE | 1438 and 1438 characters
OK   | kernel/src/skp.rs fn build_viewport_query( byte for byte as at BASE | 2404 and 2404 characters
OK   | kernel/src/skp.rs pub(crate) fn require_live( byte for byte as at BASE | 979 and 979 characters
OK   | kernel/src/skp.rs fn viewport_query_resolve( byte for byte as at BASE | 987 and 987 characters
OK   | kernel/src/skp.rs fn viewport_query_attribute( byte for byte as at BASE | 2268 and 2268 characters
OK   | kernel/src/skp.rs pub(crate) fn check_version( byte for byte as at BASE | 167 and 167 characters
OK   | kernel/src/skp.rs pub fn error_of( byte for byte as at BASE | 8667 and 8667 characters
OK   | the host's public functions are the same set | 33 functions
== 6. added product lines that hold a string ==
note | string | engine/src/stream.rs | detail: self.no_covering_bbox_detail(""),
note | string | engine/src/stream.rs | let mut projection = format!("{source_column} AS {id}, {geom}");
note | string | engine/src/stream.rs | projection.push_str(", ");
note | string | engine/src/stream.rs | "SELECT {projection} FROM {} WHERE ",
note | string | engine/src/stream.rs | crate::dataset::read_parquet_file_only("?")
note | string | engine/src/stream.rs | sql.push_str(&format!("({}) AND ", f.sql_text()));
note | string | engine/src/stream.rs | "(({xmin} - {xmin} = 0) IS DISTINCT FROM TRUE OR \
note | string | engine/src/stream.rs | {xmin} > {xmax} OR {ymin} > {ymax})"
note | string | frontends/shell/src/skp/types.ts | export const SKP_VERSION = "skp/0.20";
note | string | kernel/src/lib.rs | const COUNT_MISSING_DETAIL: &str = "the read ended without its count of unread rows";
note | string | kernel/src/skp.rs | "unplaced_rows_with_bbox",
note | string | kernel/src/skp.rs | "[P6 placeholder] refused: `unplaced_rows` is true and `bbox` is not null. `unplaced_rows` asks for the rows whose stored bounding box is missing, not finite or out of order, and those rows are not chosen by an area. To request them, send `bbox` as null.",
note | string | protocol/skp/src/v0/mod.rs | pub const SKP_VERSION: &str = "skp/0.20";
== 7. the ruled texts ==
OK   | Text A has the ruled size and hash | 4264 d86c416c3afecc8b03cf2dca847e60142857477eb06e956d3989f3f7ef5838ed
OK   | the Note has the ruled size and hash | 1849 467e8bfb93e6367ee2a007129f536e279cb62d013f85a12c73c399fea1d2cbba
OK   | ADR-038 is Text A and one line break | 4265 bytes
OK   | ADR-034's old bytes begin the new file | 22449 of 24300 bytes
OK   | what follows them is the Note between line breaks | 1851 bytes
OK   | the refusal stands once in the host, behind the mark | 236 bytes 74acfa436db7f2dd7b3eac9c168c1a93cebbc5777edac716147075c3eb60f7a2
OK   | the failure's detail stands whole in kernel/src/lib.rs, with no mark | 47 bytes b0c2866849fbb42510f51e9bee9f6cca69c2f1a39cb6dd967ef88086601e26db, 1 time(s)
OK   | statement B of the form stands in Section D and in V1 | 390 bytes aa622518af1d7849677b9aa8da0ef096b9a7f299ff99c9992e44267e45c6cc38; in Section D true, in V1 true
== 8. the merge and main since ==
OK   | the merge takes BASE in | 8e5e6abafbd142dbfc79f4622a821dcfee20099f and 01998015ea3e686a9807ab581f9bb39f8eb6ba09
note | files that differ from both sides | engine/README.md frontends/shell/e2e/README.md
OK   | engine/README.md holds every word both sides added or took away | 2503 different words compared
note | lines one side changed that are not whole in the merge | 2:   - preregistrations in this module: `engine/ADMISSION-PRERE ||   - preregistrations in this module: `engine/ADMISSION-PRERE
OK   | no file of this range changed on main after BASE | 32 files changed on main; shared: none
BOUNDS FAIL | 1 failed
```

**Ruled texts counted as six:** ADR-038; the Note; ADR-034's old bytes kept; the refusal; the failure's detail; statement B.

**The merge of engine/README.md:** no line of either side is lost. The two lines reported as not whole are both sides' version of one line, the preregistration list, and the merged line holds the words of both.

**Product areas over their §7 line:** engine/src is 325 against 242 and kernel/src is 132 against 115. The product total is under its ceiling.

**Size, my count of tests:** 3,495 with the JSON fixtures, 3,274 without them (221 lines).

# Check 2. The change against the form, by reading

- **§2.1:** `build_unplaced_rows_sql` gives statement B; V1 compares it with a filter, without one and with attributes. Sight 1 clear.
- **§2.2:** in `produce`, a row meets the cancel check, the guard (`left_out_by_a_guard`), the limit, the batch cut and the decoder, in that order. Only `EngineError::Wkb` is counted; every other error ends the stream. Sights 2 and 3 clear.
- **§2.3:** all five builders in engine/src/wkb.rs refuse as `EngineError::Wkb`, and a refused row leaves nothing appended. Sight 5 clear.
- **§2.4:** `EngineSource::completion`, the pump's `PumpItem::Completed` and `Terminal::CompletedCounted` give code 6 in 10 bytes. `discard_queued` turns a completion left after a cancel into `ProducerFailed`. Sight 7 clear.
- **§2.5:** the refusal stands in `viewport_query_mint` after `require_live` and before `build_viewport_query`. Sight 9 clear.
- **§2.6 and §2.7:** see check 6. `UNPLACED_ROWS_ROW_LIMIT` caps the request's limit. Sight 11 clear.
- **§2.8:** the outcome is recorded just before `Ok(())`. A stop at the limit drops the lease and does not release it as healthy.
- **§2.9:** the Note and ADR-038 are in the range, before the code.

**Is a row neither delivered, nor left out by a named guard, nor counted?** None by reading, and none in the model, below the limit. A NULL or negative id fails its whole chunk by name before the guards and the limit are asked. The form declares this in U8, and it is not silent.

**Is there a clean end that says nothing?** No. `EngineSource::next_into` turns it into the failure `the read ended without its count of unread rows`.

**Is there an end that is not clean and says a count?** Not on the wire. In the engine the outcome can stand beside a source-changed end; that is note 1.

# Check 3. The model

Command: `node D:/wt-data/pa-gate-1222/r/r-04-model.mjs`, exit 0, sha256 2494146a4a0451551b8834ce87edd6f153cbe17fa6b5612a60240416fc36ba10, given whole at the end. Every order of up to six rows, limits 0 to 4, chunks of 1, 2, 3 and 6 rows, batch cuts of 1, 2 and none. Output whole:

```
cases 327660
disagreements with 2.2 and 2.8, ids read a chunk at a time (U8): 0
batches whose attributes are not their ids' own: 0
counts on an end by name: 0
rows lost without a word: 0
against a row-by-row reading of a NULL id: 24732 differ, 0 of them end clean; first ones:
  DN limit 0 chunk 2 batch 1 built named, row by row clean
  DN limit 0 chunk 2 batch 2 built named, row by row clean
  DN limit 0 chunk 2 batch 99 built named, row by row clean
  DN limit 0 chunk 3 batch 1 built named, row by row clean
  DN limit 0 chunk 3 batch 2 built named, row by row clean
  DN limit 0 chunk 3 batch 99 built named, row by row clean
  DN limit 0 chunk 6 batch 1 built named, row by row clean
  DN limit 0 chunk 6 batch 2 built named, row by row clean
MODEL OK
```

The last comparison is not a disagreement with the form. It shows that a NULL id past the limit, in the same chunk, ends the stream by name.

# Check 4. The human's four terms

1. **No command added or removed: holds.** No path under src-tauri changed, the control plane's types are the same 73, and the host's public functions are the same 33.
2. **No file under capabilities/ changed: holds.** 0 of 68 paths.
3. **The member reaches only rows of an already open file, under the same filter checks: holds.** In `viewport_query_mint`, `require_live` stands before it, `build_viewport_query` (unchanged) admits the filter and the columns, and `open_unplaced_rows_stream` takes the resolved `Dataset`.
4. **Nothing changes in who may connect to the data channel or how a consumer is admitted: holds.** The data plane's server and session files are untouched, and `mint` and `redeem` are byte for byte as at BASE.

# Check 5. The ruled texts, clause by clause

**The refusal, 4 clauses:**
- `unplaced_rows` true and `bbox` not null: holds, `viewport_query_mint`, K3.
- The three kinds of box: holds, `build_unplaced_rows_sql`, U1.
- Those rows are not chosen by an area: holds, `stream_unplaced_rows_with_cancel` takes none.
- Send `bbox` as null: holds for this refusal. K3's last line gets a ticket. A file with no usable covering is then refused by its own name (U13).

**The failure's detail, 1 clause:** holds, `EngineSource::next_into` and the kernel's unit test.

**ADR-038, Decision:**

| Item | Result | Held by |
|---|---|---|
| 1 | holds | `StreamStats::unplaced_rows_outcome`, K1 |
| 2 | holds | `completed_counted_payload`, D1, K1 |
| 3 | holds | no terminal constant is 5; the shell reads the code by its place in `TERMINAL_KINDS` |
| 4 | holds | D2, K2 |
| 5 | holds on the wire | U11, D3, K4; for a source change, `EngineSource::next_into`'s error arm, by reading |
| 6 | holds | K1 (both facts zero), the kernel's unit test, M21 |
| 7 | holds | pump.rs and adapter_ws.rs only carry the two facts |
| 8 | holds | K6 |
| 9 | holds | `SUBPROTOCOL` unchanged; the shell's `parseFrame` path gives an unknown code as malformed |

**ADR-038, Consequences, 5:** all hold. The first two bind P-B's reader; the raw-parameter server opens no counted stream.

**The Note for ADR-034:**

| Clause | Result | Held by |
|---|---|---|
| 1 | holds | U5, by the count of all 31 refusals |
| 2 | holds | U14 for the tile, the first look and the projected entry; an export by code only, `for_publish` has `unplaced_rows_limit: None` |
| 3 | holds | U7, U9 |
| 4 | holds | K1; `describe` is unchanged |
| 5 | not yet built | P-B's T1, `no status line claims every feature while a row is unread or more rows exist than are held` |
| 6 | holds | no part becomes a row |
| 7 | holds | nothing else changed |

No clause goes to the advisor as unsigned, apart from the known clause 5.

# Check 6. The literal

skp/0.20 is the next after the one main has now, skp/0.19. By my own search 23 files carried the quoted old one, and the same 23 carry the new one. All moved in 78a3b9c9c. Mentions that name the version that brought a command (`skp/0.12`, `skp/0.13`, `skp/0.14`, `skp/0.17`, `skp/0.18`, the §8 entry of `skp/0.19`) are unchanged. The fixture for the next unsupported version moved to skp/0.21.

§2.6's four pairs:
1. **Old request, new host:** true. The member has no serde default; fixture `rej-viewport-unplaced-rows-missing`.
2. **New request, old host:** true. `deny_unknown_fields`.
3. **Old reader, code 6:** true. frontends/shell/src/streaming/wire.ts gives "unknown terminal code".
4. **New reader, code 0:** true of what the host sends. It never sends code 0 for such a request; what the new reader does is P-B's.

# Check 7. My runs

One shared hold took all of them. `bash D:/wt-data/pa-gate-1222/r/r-01-runs.sh`: exit 0, 6177 bytes, sha256 09d843c5abf74c5a284f85e7dd13bfe3cb2f1fd407489c39b8e25114a407d9ca, given whole at the end. Summary r-02-runs.log. No log is over 20 MB. The floor held at the start and end of the hold.

| Log | Exit | Result, as predicted |
|---|---|---|
| r-10-statement.log | 0 | 15 passed: U1 to U15, each by name |
| r-11-v1v2.log | 0 | 2 passed: V1, V2 |
| r-12-skp.log | 0 | 5 passed: K1 to K5 |
| r-13-candidate-a.log | 0 | 19 passed, D2 and D3 among them |

Every mutation run exited 101 at its named test. After each restore, porcelain was empty and `git diff --exit-code HEAD` gave 0.

| Mutation | Test, red | What the assertion said |
|---|---|---|
| M1 | U1, V1 | ids 4 and 12 absent; the text differs |
| M3 | U1, V1 | ids 2 to 6 absent; the text differs |
| M5 | V2, U5 | polygon builder keeps rows; columns of different length |
| M7 | U6 | the attribute has 6 rows, 10 found |
| M9 | U14 | "a tile: None" |
| M11 | U9 | limit 6: reached true, expected false |
| M13 | U10 | the same physical connection, 1 and 1 |
| M17 | D3 | code 6, expected 2 |
| M19 | K3 | a ticket was minted |
| M21 | U9, K1 | outcome None; code 2, expected 6 |

Under M21, K1 went red at the terminal's code. The missing count became the named failure and not a plain end.

Changed lines:

```
M1  engine/src/stream.rs
-             ({ymin} - {ymin} = 0) IS DISTINCT FROM TRUE OR \
M3  engine/src/stream.rs
-            "(({xmin} - {xmin} = 0) IS DISTINCT FROM TRUE OR \
-             ({xmax} - {xmax} = 0) IS DISTINCT FROM TRUE OR \
-             ({ymin} - {ymin} = 0) IS DISTINCT FROM TRUE OR \
-             ({ymax} - {ymax} = 0) IS DISTINCT FROM TRUE OR \
+            "(({xmin} - {xmin} = 0) = FALSE OR \
+             ({xmax} - {xmax} = 0) = FALSE OR \
+             ({ymin} - {ymin} = 0) = FALSE OR \
+             ({ymax} - {ymax} = 0) = FALSE OR \
M5  engine/src/wkb.rs
-        if result.is_err() {
+        if false {
M7  engine/src/stream.rs
-                    pending.push_attr_run(&chunk_attrs, run_start, row);
-                    run_start = row + 1;
M9  engine/src/stream.rs
-                    unplaced_rows_limit,
+                    Some(unplaced_rows_limit.unwrap_or(u64::MAX)),
M11 engine/src/stream.rs
-            row_limit_reached,
+            row_limit_reached: row_limit_reached || Some(rows_to_decoder) == unplaced_rows_limit,
M13 engine/src/stream.rs
-                    Ok(()) if stopped_at_the_limit => drop(lease),
+                    Ok(()) if stopped_at_the_limit => lease.release_healthy(),
M17 protocol/data-plane/src/adapter_ws.rs
-                Some(PumpItem::Completed(_)) | None => return Terminal::ProducerFailed(
+                Some(PumpItem::Completed(c)) => return Terminal::CompletedCounted(c),
+                None => return Terminal::ProducerFailed(
M19 kernel/src/skp.rs
-        if req.unplaced_rows && req.bbox.is_some() {
+        if false && req.unplaced_rows && req.bbox.is_some() {
M21 engine/src/stream.rs
-    if unplaced_rows_limit.is_some() {
+    if false && unplaced_rows_limit.is_some() {
```

# Check 8. The others' runs

- **The worker's suites, read from their logs:** w-98-engine, w-99-kernel, w-100-dp, w-101-skp, w-103-shell-build, w-104-shell-typecheck, w-105-shell-test (1817 passed, 1 expected fail), w-107-fmt, w-108-clippy-ek and w-109-clippy-pp each end rc=0. After the main-in 40683dbe3, only engine/tests/unplaced_rows_timing.rs, kernel/RESULTS.md and the form changed.
- **Not read:** a clippy or fmt run of the timing test after 8de979f6e. CI decides that.
- **The other twelve mutations,** M2, M4, M6, M8, M10, M12, M14, M15, M16, M18, M20 and M22, read from their summaries: each exit 101, red at its named test with an assertion that fits. M16's first run left K1 green; K1 was made stricter in 4f0abd950 and then went red.
- **The timed series:** `node D:/wt-data/pa-gate-1222/r/r-05-series.mjs`, exit 0, "SERIES OK | 0 failed | rules met in the second run: 2", sha256 77771c2700d9e879f223fa8f2ccbcf55392f4d3ad2a38d02caded9f2b667e0a7, output r-05-series.log. All 16 rows of the first table equal t-04-series.log. The 28 printed rows of the second section equal t-13-run.log line by line.

| Rule recomputed | p95 over by | Result |
|---|---|---|
| first run, near quarter | 65.668 ms, 62.8 per cent | stop met |
| first run, 1/64 a | 50.496 ms, 60.1 per cent | stop met |
| first run, 1/64 b | 49.548 ms, 62.6 per cent | not met |
| first run, 1/64 c | 52.740 ms, 61.8 per cent | stop met |
| second run, (a) near quarter, 1/64 a, b, c | 19.085, 6.362, 11.037, 7.648 ms | none met |
| second run, (b) P | 77.920 ms | mark met |
| second run, (b) BF | 72.347 ms | mark met |

The drain and cancel stops were not met.

- **The departures:** none weakens the evidence. The lease span and the repeated statement are both told in the record. Departure 12(a), the outcome beside a source-changed end, is behind note 1.

# Check 9. The tests' power

| Claim | Red if untrue |
|---|---|
| C1 | U1, U3, U4 |
| C2 | U2 |
| C3 | U5, by count; it does not prove which of the 31 refusal texts fired |
| C4 | U5, U6, V2 |
| C5 | U11, U12, D3, K1, K4 |
| C6 | U9 |
| C7 | U10, U11, K4, K5, and the cancel cells |
| C8 | U14, U15; not an export with an unreadable row |
| C9 | K2, D2 |

**Cases a user can meet that no test of the piece holds:**
- **An export over a file with an unreadable row.** C8 says every export, and U14 has no publish stream. By code it is as before: `for_publish` has no limit, and only a plan with a limit counts. The form does not say this gap.
- **A request made at once after a CANCEL frame, while all stream leases are out** (question 7). The form does not say it is untested.
- **A NULL id past the limit in the same chunk.** U8 holds the guarded-row case only. The form declares the rule.
- **A cancel that lands inside a database fetch.** Only the timed cancel cells reach it.
- **Refusals other than one kind through the socket.** U5 holds them in the engine.

**The unit test the form does not name,** `a_counted_stream_that_ends_without_its_count_ends_as_a_failure_never_a_plain_end`: it holds its path. It wraps an ordinary stream as counted, so the clean end has no outcome, and it asserts the code and the detail. An integration test could not have reached the path: `wrap_unplaced_rows_for_data_plane` is crate-private, and the product's only counted entry always records an outcome. K1 reaches it only under M21.

Size: no test of engine/tests/unplaced_rows_statement.rs repeats another whole. The nearest pair is U5 and V2: both fail under M5, but V2 asks two builders directly and U5 sends all 31 refusals through the stream. U11 and K4 test a cancel at two layers.
Size: the piece was still readable as one gate at this size, because the product part is 588 lines. The tests took most of the reading, and I would not want them larger.

# Check 10. Posture and the three rules

Posture (a): changes nothing. No outgoing request, AI path or permission is touched.
Posture (b): changes nothing. Server and session files are untouched; adapter_ws.rs changes only how an admitted stream ends.
Posture (c): changes. `ViewportQueryRequest` gains `unplaced_rows` (commands.rs, types.ts, client.ts) and `skp.unplaced_rows_with_bbox` is new. No call, no command and no file under capabilities/ changed. The shell sends `false`.
Posture (d): the change reaches integration binaries. 14 existing kernel test files take the new member, wire_bytes_invariant.rs gains K6, and two engine files and one kernel file are new.
Three rules: kept. The shell change is one literal and one member sent as `false`; no layout, string or control in the app changes.

# The questions

**Lease span:** yes in substance. The first section calls it a recorded departure and an upper bound. In the second section the rows are labelled "(c) lease held", but each names its span and the closing paragraph says upper bound. See note 3.

**Two handles:** the pool's code holds it, the test does not. Each lease opens its own database in memory (`configure_new`, `Connection::open_in_memory`), so a second handle leaves out only the pool's limit. The timed test asserts nothing about it.

**Cells:** what each time starts and ends at in the code:
- Drain S, P, BA: just before the entry is called, to `next_into` returning None. As the form.
- Tile alone, near quarter, 1/64 a, b and c (first test): query built, just before `stream_with_cancel`, to the first real batch. As the form.
- Tile beside, the same four: the same span, while a thread starts the statement again and again on a second handle. **Not the form's words**; told. There is also no wait for the previous trial's dropped tile to stop.
- Cancel on P and on BA: just before `cancel()`, to the consumer's `Err(Cancelled)`. As the form.
- Lease cell S, P, BA: the entry called, to `active_leases()` at 0. **Not the form's span**; told.
- (a) S, four extents, alone and beside: from the flag raised just before the tile's entry, to the first real batch, with no lease out before each start. As Amendment 2.
- (a) and (b), the statement's own time: the entry called, to its end. As Amendment 2.
- (b) P and BF, alone and beside: as (a). As Amendment 2.
- (c) S, P, BA, first span: the entry called, to the lease given back. As Amendment 2.
- (c) S, P, BA, second span: the end seen by the consumer, to the lease given back, the stream dropped first. As Amendment 2.
- (d) P and BA: the cancel seen by the consumer, to the lease given back, the stream still held. As Amendment 2.

**The loop told:** yes in the first results section, which has every part of the sentence. The test's header says the statement was started again and again. The form tells it in Amendment 2 and its Corrections. The second results section says it and points to the first section, without repeating the part about the worker report. I count that as told.

**The new cells:** built as registered. One statement and the tile start together at a barrier, the start is quiet, and each pair is one trial. BF's size and sha256 are equal to the registered ones; the tester checked them, the test does not. The rule is met in both (b) cells and in no (a) cell, so it decides that **P-B makes the statement give way to tiles**.

**Lease at the end:** yes, it is given back first. The producer thread decides the lease, runs the post-check and only then lets the consumer see the end. A request made at once cannot be refused for want of that lease. It can be refused if the other leases are all taken.

**Lease after a cancel:** yes, it can be refused, on one path.
- By the engine's consumer and by the SKP `cancel`, the lease is back before the cancel is seen. There the custodian's reading holds, and (d) is near zero by construction.
- By a CANCEL frame, which is what the shell's `RunningStream.cancel` sends, `drive` answers code 1 at once and does not wait for the producer. The client can read the terminal while the lease is still out, as pool.rs's head doc says.
- The next `viewport_query` is then refused with the typed `engine.connections_exhausted`, fields `class` and `capacity`, and no ticket. P-B should take that refusal as one to ask again after.

**Interrupt panic:** the places a cancel can reach:
- The fetch, `arrow.next()` in `produce`: `catch_unwind`, then `classify_fetch_panic`.
- `conn.prepare`: a returned error, `classify`.
- `stream_arrow` inside `execute_guarded`: a returned error, `classify`. The guard does not catch a panic.
- `prepare_float_filter`, its settings: a returned error. `check_nan`'s own query: a returned error, no `catch_unwind`. **Cannot say** whether the crate could panic there, since I may not read its source. If it did, the thread would end, the lease would be dropped, and the missing count would end the stream as a named failure.
- Admission of the filter at the mint, and the pool's verify after `detach`: no cancel reaches them.

**Cancel cell's end:** yes. It ends at the consumer's sight of the cancelled terminal, and the lease is back before that, so each trial's time bounds that trial's lease. 7.700 ms and 23.097 ms are p95 figures of 20 trials, not ceilings. For the shell's CANCEL frame they cover the engine's part from the cancel on, not the frame's travel.

**Panic line:** the fetch in `produce`, of a tile's stream on P. The test drops a tile after its first batch, and `BatchStream`'s drop interrupts the read. The database crate panics when the interrupt lands inside a fetch; the default hook prints before the panic is caught. It came once because the interrupt usually lands outside a fetch, where the flag or the closed channel ends the stream. The log does not say whether it was a trial alone or beside.

**More than measured:** no. The figures, spans and gaps are as measured. "Lease held" as a row label is the one loose word (note 3).

# Findings

None blocks.

1. **Correctness, wording, not blocking; fix before the merge.** engine/src/stream.rs, the doc of `StreamStats`'s field `unplaced_rows_outcome` and of the method of that name. Both say `None` on every end that was not clean. That is untrue where the source changed: `produce` has already recorded the outcome when the post-check finds the change. No operator can observe it, and the wire carries no count there. Not the human's wording; no re-gate. Words:
   - Field: "What the unplaced-rows statement stated when its read was done: set on the producer thread just before `produce` returns `Ok` in counted mode, and `None` on every other stream and wherever `produce` returned an error. A source change is found after that, so a stream that ends for it can hold an outcome; that end is an error and no completion is sent for it."
   - Method, first sentence: "What the unplaced-rows statement stated when its read was done, or `None` (every other stream, and every read that ended in an error); a stream that ends because its source changed can still hold one."
   - Clause check: set just before `Ok` (`produce`, its last block); `None` elsewhere (only `record_unplaced_rows_outcome` writes it, called there only); the change is found after (`stream_inner`, the post-check after the lease is decided); no completion sent (`EngineSource::next_into`'s error arm; the pump asks for a completion only after None).
2. **Evidence, not blocking.** C8 says every export, and no test of the piece sends an unreadable row through `stream_for_publish`. The code path is unchanged and closed by its plan. Either one row in U14, or one sentence in the closing amendment naming the gap.
3. **Documentation, before the merge.** kernel/RESULTS.md, second section: the printed label "(c) lease held" stands for the span from the entry called. The rows are the log's own bytes and should stay. Add this to the sentence ADV-2026-12-23-29 item 3 orders: "The rows printed as 'lease held' give the time from the entry called, or from the end of the stream, to the lease given back; neither is the time a lease is held." Not the human's wording.
4. **Documentation, before the merge.** kernel/tests/unplaced_rows_skp.rs, K3's doc says no ticket is pending after; the test asserts only that no lease is held. Words: "No lease of either class is held after, and a pending ticket would hold one." Clause check: `active_leases() == 0` is asserted, and `viewport_query_mint` opens the leased stream before the ticket is minted.
5. **Documentation, for the closing amendment.** The §7 overrun is class 8: 3,495 lines of tests with fixtures, 3,274 without. Five lines are left before the 3,500 stop, so a test added for note 2 would very likely pass it and needs the advisor's word.
6. **For P-B, no finding here.** A CANCEL frame's terminal can arrive before the lease is back, and the mark in (b) decides that the statement gives way to tiles.

# Files read

**In the tree at the head, whole or in part:** the form; docs/adr ADR-038 and ADR-034's Note; engine/README.md; frontends/shell/e2e/README.md (merge part); engine/src stream.rs, wkb.rs (first 620 lines), cancel.rs, pool.rs, dataset.rs (part), lib.rs (diff); engine/tests unplaced_rows_statement.rs, unplaced_rows_timing.rs, lod_tier_builder.rs (part); kernel/src lib.rs and skp.rs (parts); kernel/tests unplaced_rows_skp.rs, wire_bytes_invariant.rs (diff) and the other kernel tests' diffs; kernel/RESULTS.md (its two new sections); protocol/data-plane src adapter_ws.rs, pump.rs, wire.rs, transport.rs, lib.rs, its README and candidate_a.rs (diffs); protocol/skp SKP-V0.md, commands.rs, mod.rs, fixtures.rs and the JSON fixtures (diffs; JSON grouped with the literal masked); frontends/shell/src skp/client.ts, skp/types.ts, streaming/adapterWs.ts, streaming/wire.ts, streaming/transport.ts (by search) and the shell tests' diffs.

**On main:** rulings ADV-2026-12-22-14 and -35; the human's approval and the approved draft; the form gate report of the architect (by search); build worker report 3; the P-B form and the trial draft (by search).

**In D:/wt-data/pa-gate-1222/a:** questions.md, questions-2.md, ruling-26 to ruling-29, reports 1 to 5 (report 4 in parts).

**Leads:** the worker's mutation summaries and suite logs under D:/wt-data/pa-build-1222/w, and t-04-series.log and t-13-run.log under /t.

**Not read:** the form gate report of the reviewer, the joined list and its narrow read, build worker reports 1 and 2 as filed on main.

**Mine:** everything under D:/wt-data/pa-gate-1222/r, among it x-skp.rs, a copy of kernel/src/skp.rs at the head.

# My scripts, whole

The files under D:/wt-data/pa-gate-1222/r with the hashes given above are the authority if a character differs here.

**r-01-runs.sh**

```bash
#!/bin/bash
# Reviewer's build gate, check 7: the head's runs, then ten mutations. One hold takes all of it.
WT=D:/wt/pa-build-1222
R=D:/wt-data/pa-gate-1222/r
ST=engine/src/stream.rs
WKB=engine/src/wkb.rs
WS=protocol/data-plane/src/adapter_ws.rs
SKP=kernel/src/skp.rs
U1=the_unplaced_rows_statement_returns_every_first_kind_row_and_no_other
U5=a_refused_row_is_counted_and_the_next_row_arrives_whole_for_every_refusal
U6=a_counted_or_left_out_row_moves_no_attribute_to_another_row
U9=the_row_limit_stops_the_unplaced_rows_and_says_so_and_a_file_of_exactly_the_limit_does_not
U10=a_statement_stopped_at_its_limit_gives_up_its_connection_and_the_next_query_runs
U14=every_other_stream_still_stops_at_a_row_it_cannot_read
V1=the_unplaced_rows_statement_is_the_measured_text
V2=a_refused_polygon_or_multipolygon_row_appends_nothing
D3=a_completion_left_in_the_queue_after_a_cancel_is_never_completed
K1=the_unplaced_rows_and_their_count_arrive_through_a_ticket_and_a_real_socket
K3=unplaced_rows_with_an_area_are_refused_by_name_before_any_ticket

run() {
  local name=$1; shift
  local log=$R/r-$name.log
  if [ -e "$log" ]; then echo "$name: log exists, refused"; exit 7; fi
  TMP=D:/wt-data/pa-gate-1222/tmp TEMP=D:/wt-data/pa-gate-1222/tmp CARGO_TARGET_DIR=D:/wt-targets/pa-build-1222 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 timeout 5400 cargo test --locked --manifest-path $WT/Cargo.toml "$@" > "$log" 2>&1
  local rc=$?
  echo "rc=$rc" >> "$log"
  echo "RUN $name: cargo test $* : rc=$rc size=$(stat -c %s "$log")"
  grep -E '^test |^test result|^error' "$log" | cut -c1-260
}
want() {
  # want FILE COUNT TEXT : the text occurs on COUNT lines, or stop
  local got; got=$(grep -c -F -- "$3" "$WT/$1")
  echo "ANCHOR $1 lines=$got want=$2 : $3"
  if [ "$got" != "$2" ]; then echo "ANCHOR MISMATCH, stop"; exit 8; fi
}
clean() {
  local p; p=$(git -C $WT status --porcelain)
  git -C $WT diff --exit-code HEAD > /dev/null; local d=$?
  echo "TREE after $1: porcelain=[$p] diff --exit-code HEAD rc=$d"
  if [ -n "$p" ] || [ $d -ne 0 ]; then echo "TREE NOT CLEAN, stop"; exit 9; fi
}
changed() { echo "DIFF $1"; git -C $WT diff -U0 HEAD | grep -E '^[-+@]'; }

echo "HEAD $(git -C $WT rev-parse HEAD)"; clean start
run 10-statement -p spatial-engine --test unplaced_rows_statement
run 11-v1v2 -p spatial-engine --lib -- $V1 $V2
run 12-skp -p spatial-kernel --test unplaced_rows_skp
run 13-candidate-a -p spatial-data-plane --test candidate_a

# M1
want $ST 1 '             ({ymin} - {ymin} = 0) IS DISTINCT FROM TRUE OR \'
perl -0pi -e 's/^             \(\{ymin\} - \{ymin\} = 0\) IS DISTINCT FROM TRUE OR \\\n//m' $WT/$ST
changed M1; run 20-m1-u1 -p spatial-engine --test unplaced_rows_statement -- --exact $U1
run 21-m1-v1 -p spatial-engine --lib $V1
git -C $WT show HEAD:$ST > $WT/$ST; clean M1
# M3
want $ST 4 ' = 0) IS DISTINCT FROM TRUE OR \'
perl -pi -e 's/ = 0\) IS DISTINCT FROM TRUE OR \\$/ = 0) = FALSE OR \\/' $WT/$ST
changed M3; run 22-m3-u1 -p spatial-engine --test unplaced_rows_statement -- --exact $U1
run 23-m3-v1 -p spatial-engine --lib $V1
git -C $WT show HEAD:$ST > $WT/$ST; clean M3
# M5: the first of the two is PolygonBuilder's
want $WKB 2 '        if result.is_err() {'
perl -0pi -e 's/        if result\.is_err\(\) \{/        if false {/' $WT/$WKB
changed M5; run 24-m5-v2 -p spatial-engine --lib $V2
run 25-m5-u5 -p spatial-engine --test unplaced_rows_statement -- --exact $U5
git -C $WT show HEAD:$WKB > $WT/$WKB; clean M5
# M7
want $ST 1 '                    unread_rows += 1;'
perl -0pi -e 's/(                    unread_rows \+= 1;\n)                    pending\.push_attr_run\(&chunk_attrs, run_start, row\);\n                    run_start = row \+ 1;\n/$1/' $WT/$ST
changed M7; run 26-m7-u6 -p spatial-engine --test unplaced_rows_statement -- --exact $U6
git -C $WT show HEAD:$ST > $WT/$ST; clean M7
# M9: produce itself is put in counted mode for every plan, at its one call
want $ST 1 '                    unplaced_rows_limit,'
perl -pi -e 's/^                    unplaced_rows_limit,$/                    Some(unplaced_rows_limit.unwrap_or(u64::MAX)),/' $WT/$ST
changed M9; run 27-m9-u14 -p spatial-engine --test unplaced_rows_statement -- --exact $U14
git -C $WT show HEAD:$ST > $WT/$ST; clean M9
# M11: at the clean end the limit is said when exactly n rows reached the decoder
want $ST 1 '            row_limit_reached,'
perl -pi -e 's/^            row_limit_reached,$/            row_limit_reached: row_limit_reached || Some(rows_to_decoder) == unplaced_rows_limit,/' $WT/$ST
changed M11; run 28-m11-u9 -p spatial-engine --test unplaced_rows_statement -- --exact $U9
git -C $WT show HEAD:$ST > $WT/$ST; clean M11
# M13
want $ST 1 'Ok(()) if stopped_at_the_limit => drop(lease),'
perl -pi -e 's/Ok\(\(\)\) if stopped_at_the_limit => drop\(lease\),/Ok(()) if stopped_at_the_limit => lease.release_healthy(),/' $WT/$ST
changed M13; run 29-m13-u10 -p spatial-engine --test unplaced_rows_statement -- --exact $U10
git -C $WT show HEAD:$ST > $WT/$ST; clean M13
# M17
want $WS 1 'Some(PumpItem::Completed(_)) | None => return Terminal::ProducerFailed('
perl -pi -e 's/Some\(PumpItem::Completed\(_\)\) \| None => return Terminal::ProducerFailed\(/Some(PumpItem::Completed(c)) => return Terminal::CompletedCounted(c),\n                None => return Terminal::ProducerFailed(/' $WT/$WS
changed M17; run 30-m17-d3 -p spatial-data-plane --test candidate_a -- --exact $D3
git -C $WT show HEAD:$WS > $WT/$WS; clean M17
# M19
want $SKP 1 'if req.unplaced_rows && req.bbox.is_some() {'
perl -pi -e 's/if req\.unplaced_rows && req\.bbox\.is_some\(\) \{/if false && req.unplaced_rows && req.bbox.is_some() {/' $WT/$SKP
changed M19; run 31-m19-k3 -p spatial-kernel --test unplaced_rows_skp -- --exact $K3
git -C $WT show HEAD:$SKP > $WT/$SKP; clean M19
# M21
want $ST 1 '    if unplaced_rows_limit.is_some() {'
perl -pi -e 's/^    if unplaced_rows_limit\.is_some\(\) \{$/    if false \&\& unplaced_rows_limit.is_some() {/' $WT/$ST
changed M21; run 32-m21-u9 -p spatial-engine --test unplaced_rows_statement -- --exact $U9
run 33-m21-k1 -p spatial-kernel --test unplaced_rows_skp -- --exact $K1
git -C $WT show HEAD:$ST > $WT/$ST; clean M21
echo "ALL DONE"
```

**r-03-bounds.mjs**

```js
// The form's bounds for piece P-A, read from git objects only. Every OK or FAIL is printed from
// the comparison beside it.
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
const TREE = 'D:/wt/pa-build-1222';
const BASE = '01998015ea3e686a9807ab581f9bb39f8eb6ba09';
const HEAD = 'd63d2fc16f000b4e95a81e3792bd8de5541dc799';
const MAIN = 'e9d80ef0580261bbd34d91743aa4e7101c7869ca';
const MERGE = '40683dbe30d4801222e4fde617a8766f5116cd5f';
const git = (...a) => execFileSync('git', ['-C', TREE, ...a], { maxBuffer: 1 << 28 });
const text = (...a) => git(...a).toString('utf8');
const show = (rev, p) => text('show', `${rev}:${p}`);
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
let fails = 0;
const say = (name, ok, detail) => { if (!ok) fails += 1; console.log(`${ok ? 'OK  ' : 'FAIL'} | ${name} | ${detail}`); };
const note = (name, detail) => console.log(`note | ${name} | ${detail}`);

// ---- 1. files and lines
console.log('== 1. files and lines ==');
const rows = text('diff', '--numstat', `${BASE}...${HEAD}`).trim().split('\n').map((l) => {
  const [a, d, p] = l.split('\t'); return { a: +a, d: +d, p };
});
const names = rows.map((r) => r.p);
const mb = text('merge-base', BASE, HEAD).trim();
say('the merge base is BASE', mb === BASE, mb);
say('files at most 72', rows.length <= 72, `${rows.length} files`);
function testRanges(src) {
  const L = src.split('\n'), out = [];
  for (let i = 0; i < L.length; i++) {
    if (L[i] !== '#[cfg(test)]') continue;
    let j = i + 1; while (/^#\[/.test(L[j])) j++;
    if (!/^(pub(\(crate\))? )?(mod|fn|impl) /.test(L[j])) continue;
    let k = j; while (k < L.length && L[k] !== '}') k++;
    out.push([i + 1, k + 1]);
  }
  return out;
}
const inR = (R, n) => R.some(([a, b]) => n >= a && n <= b);
function inlineTests(p) {
  const h = testRanges(show(HEAD, p)), b = testRanges(show(BASE, p));
  let n = 0, o = 0, nw = 0;
  for (const l of text('diff', '-U0', `${BASE}...${HEAD}`, '--', p).split('\n')) {
    const m = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(l);
    if (m) { o = +m[1]; nw = +m[2]; continue; }
    if (/^(\+\+\+|---) /.test(l)) continue;
    if (l[0] === '+') { if (inR(h, nw)) n++; nw++; }
    if (l[0] === '-') { if (inR(b, o)) n++; o++; }
  }
  return n;
}
const area = {};
const put = (k, n) => { area[k] = area[k] || { files: 0, lines: 0 }; area[k].files += 1; area[k].lines += n; };
let inline = 0;
for (const r of rows) {
  const n = r.a + r.d, p = r.p;
  if (p.endsWith('.json')) put('T fixtures, JSON', n);
  else if (p === 'protocol/skp/tests/conformance/README.md') put('T fixtures, README', n);
  else if (p === 'protocol/skp/tests/fixtures.rs') put('T fixtures, their test', n);
  else if (/^engine\/tests\//.test(p)) put('T engine/tests', n);
  else if (p === 'kernel/tests/unplaced_rows_skp.rs') put('T kernel/tests/unplaced_rows_skp.rs', n);
  else if (/^kernel\/tests\//.test(p)) put('T kernel tests, the member and K6', n);
  else if (/^protocol\/data-plane\/tests\//.test(p)) put('T data-plane tests', n);
  else if (/\.test\.tsx?$|e2e\/console\.mjs$/.test(p)) put('T shell tests', n);
  else if (p.endsWith('SKP-V0.md')) put('P protocol/skp', n);
  else if (p.startsWith('governance/')) put('R the form itself', n);
  else if (p.endsWith('.md')) put('D documents', n);
  else {
    const t = p.endsWith('.rs') ? inlineTests(p) : 0; inline += t;
    const k = p.startsWith('engine/') ? 'P engine/src' : p.startsWith('protocol/data-plane') ? 'P data-plane/src'
      : p.startsWith('protocol/skp') ? 'P protocol/skp' : p.startsWith('kernel/src') ? 'P kernel/src'
      : p.startsWith('frontends/') ? 'P shell' : 'P other';
    put(k, n - t);
    note('product file', `${p}: ${n - t} product, ${t} in tests inside it`);
  }
}
const plan = { 'P engine/src': 242, 'P data-plane/src': 132, 'P protocol/skp': 106, 'P kernel/src': 115, 'P shell': 28,
  'T engine/tests': 750, 'T kernel/tests/unplaced_rows_skp.rs': 300, 'T data-plane tests': 110,
  'T kernel tests, the member and K6': 120, 'T shell tests': 60, 'D documents': 214 };
for (const k of Object.keys(area).sort()) note('area', `${k}: ${area[k].files} files, ${area[k].lines} lines${plan[k] ? `, section 7 says ${plan[k]}` : ''}`);
note('area', `T tests inside product files: ${inline} lines, section 7 says 150`);
const sum = (f) => Object.keys(area).filter(f).reduce((s, k) => s + area[k].lines, 0);
const product = sum((k) => k[0] === 'P'), testsAll = sum((k) => k[0] === 'T') + inline;
const json = area['T fixtures, JSON'].lines;
say('product at most 750 lines', product <= 750, `${product}`);
note('tests against section 7\'s 2,000', `${testsAll} with the JSON fixtures, ${testsAll - json} without: over by ${testsAll - 2000} (class 8, known)`);
say('tests at most the advisor\'s 3,500, fixtures counted in', testsAll <= 3500, `${testsAll}`);
note('total', `${rows.reduce((s, r) => s + r.a, 0)} added, ${rows.reduce((s, r) => s + r.d, 0)} removed`);
say('no area of product outside section 7', !area['P other'], Object.keys(area).filter((k) => k[0] === 'P').join('; '));

// ---- 2. unchanged code
console.log('== 2. unchanged code ==');
const body = (src, sig) => {
  const L = src.split('\n'); const i = L.findIndex((l) => l.trimStart().startsWith(sig));
  if (i < 0) return null; const ind = /^ */.exec(L[i])[0];
  let k = i; while (k < L.length && L[k] !== `${ind}}`) k++;
  return L.slice(i, k + 1).join('\n');
};
const ST = 'engine/src/stream.rs';
const [sb, sh] = [show(BASE, ST), show(HEAD, ST)];
const same = (file, b, h, sig) => {
  const x = body(b, sig), y = body(h, sig);
  say(`${file} ${sig} byte for byte as at BASE`, x !== null && x === y, `${x === null ? 'absent' : x.length} and ${y === null ? 'absent' : y.length} characters`);
};
for (const s of ['fn build_sql(', 'pub fn stream_for_publish(', 'fn prepare_float_filter(', 'fn check_nan(', 'fn flush(', 'fn classify(', 'fn classify_fetch_panic(', 'fn column_u64(', 'fn binary_value(', 'fn cut_reason(', 'fn single_run_retention(', 'pub fn publish()']) same(ST, sb, sh, s);
const strip = (s) => s.split('\n').filter((l) => l.trim() !== 'unplaced_rows_limit: None,').join('\n');
const noDoc = (s) => s.split('\n').filter((l) => !l.trimStart().startsWith('//')).join('\n');
for (const s of ['fn for_publish(', 'pub fn stream_with_cancel(', 'pub fn stream_projected_with_cancel(', 'pub fn stream_indexed_experimental(', 'pub fn stream_budgeted_experimental(', 'pub fn stream_rowgroup_pruned_experimental(', 'pub fn stream_rowgroup_pruned_budgeted_experimental(']) {
  const x = body(sb, s), y = body(sh, s);
  say(`${ST} ${s} as at BASE but for the one field and comments`, x !== null && noDoc(x) === noDoc(strip(y)), `the field stands ${y.split('\n').filter((l) => l.trim() === 'unplaced_rows_limit: None,').length} time(s)`);
}
const someCount = sh.split('\n').filter((l) => l.includes('unplaced_rows_limit: Some(')).length;
say('exactly one plan has the limit', someCount === 1, `${someCount} line(s) in the whole file, tests included`);

// ---- 3. the wire
console.log('== 3. the wire ==');
const WI = 'protocol/data-plane/src/wire.rs';
const [wb, wh] = [show(BASE, WI), show(HEAD, WI)];
const consts = (s) => s.split('\n').filter((l) => /^pub const (TERM_|TAG_)/.test(l));
const cb = consts(wb), ch = consts(wh);
say('codes and tags of BASE stand unchanged', cb.every((l) => ch.includes(l)), cb.join(' '));
const more = ch.filter((l) => !cb.includes(l));
say('one code is new and it is 6', more.length === 1 && more[0] === 'pub const TERM_COMPLETED_COUNTED: u8 = 6;', more.join(' '));
say('no terminal constant is 5', !ch.some((l) => /TERM_.*= 5;/.test(l)), `${ch.filter((l) => l.includes('TERM_')).length} terminal constants`);
for (const s of ['pub fn frame(', 'pub fn terminal_payload(', 'pub fn progress_payload(', 'pub fn patch_len(', 'pub fn payload_len(', 'pub fn parse_start(']) same(WI, wb, wh, s);
const sub = (rev) => text('grep', '-h', 'SUBPROTOCOL: &str', rev, '--', 'protocol/data-plane/src').trim();
say('the subprotocol name is as at BASE', sub(BASE) === sub(HEAD), sub(HEAD));

// ---- 4. the literal
console.log('== 4. the literal ==');
const lit = (rev) => /SKP_VERSION: &str = "([^"]+)"/.exec(show(rev, 'protocol/skp/src/v0/mod.rs'))[1];
const shellLit = (rev) => /SKP_VERSION = "([^"]+)"/.exec(show(rev, 'frontends/shell/src/skp/types.ts'))[1];
const [lb, lh, lm] = [lit(BASE), lit(HEAD), lit(MAIN)];
const next = (l) => { const m = /^(skp\/\d+\.)(\d+)$/.exec(l); return m[1] + (+m[2] + 1); };
say('the literal is the next after main\'s now', lh === next(lm), `BASE ${lb}, main now ${lm}, HEAD ${lh}`);
say('the shell and the host carry the same literal', shellLit(HEAD) === lh, shellLit(HEAD));
const commits = text('rev-list', '--reverse', `${BASE}..${HEAD}`).trim().split('\n');
const touched = {};
const isFix = (p) => /^protocol\/skp\/tests\/(conformance\/fixtures|data)\//.test(p) || p === 'protocol/skp/tests/fixtures.rs';
for (const c of commits) {
  if (text('rev-list', '--parents', '-n', '1', c).trim().split(' ').length > 2) continue;
  let p = '';
  for (const l of text('show', '--format=', '-U0', c).split('\n')) {
    if (l.startsWith('+++ b/')) { p = l.slice(6); continue; }
    if (/^[+-]/.test(l) && !l.startsWith('---') && (l.includes(`"${lb}"`) || l.includes(`"${lh}"`))) (touched[c.slice(0, 9)] ||= new Set()).add(p);
  }
}
for (const c of Object.keys(touched)) note('lines with a quoted literal change in', `${c}: ${touched[c].size} files, ${[...touched[c]].filter(isFix).length} of them fixtures`);
const fixCommits = Object.keys(touched).filter((c) => [...touched[c]].some(isFix));
say('every fixture that carries the literal changed in one commit', fixCommits.length === 1, fixCommits.join(' '));
const carriers = (rev, v) => { try { return text('grep', '-l', '-F', `"${v}"`, rev, '--', '.').trim().split('\n').map((l) => l.slice(rev.length + 1)); } catch { return []; } };
const oldIn = carriers(BASE, lb).filter((p) => !/^(state|governance)\//.test(p)), stillOld = carriers(HEAD, lb).filter((p) => !/^(state|governance)\//.test(p));
note('files with the quoted literal of BASE at BASE', `${oldIn.length}`);
say('no file outside the records carries the quoted old literal at HEAD', stillOld.length === 0, stillOld.join(' ') || 'none');
const newIn = carriers(HEAD, lh).filter((p) => !/^(state|governance)\//.test(p));
note('files with the quoted new literal at HEAD', `${newIn.length}: ${newIn.join(' ')}`);
const notMoved = oldIn.filter((p) => !newIn.includes(p));
say('every file that carried the old one carries the new one', notMoved.length === 0, notMoved.join(' ') || 'none left behind');

// ---- 5. commands, tickets, admission
console.log('== 5. commands, tickets, admission ==');
say('no path under a capabilities folder', !names.some((p) => p.includes('capabilities/')), `${names.filter((p) => p.includes('capabilities/')).length} of ${names.length}`);
say('no path under src-tauri', !names.some((p) => p.includes('src-tauri/')), `${names.filter((p) => p.includes('src-tauri/')).length}`);
const admission = names.filter((p) => /data-plane\/src\/(server|session|origin|auth|token|admission)/.test(p));
say('the data plane\'s server and session files are untouched', admission.length === 0, admission.join(' ') || 'none');
const reqs = (rev) => show(rev, 'protocol/skp/src/v0/commands.rs').split('\n').filter((l) => /^pub (struct|enum) /.test(l)).join('|');
say('the control plane\'s types are the same set', reqs(BASE) === reqs(HEAD), `${reqs(HEAD).split('|').length} types`);
const KS = 'kernel/src/skp.rs'; const [kb, kh] = [show(BASE, KS), show(HEAD, KS)];
for (const s of ['pub fn mint(', 'pub fn redeem(', 'pub fn cancel(&self, handle', 'pub fn cancel_all_for_dataset(', 'fn build_viewport_query(', 'pub(crate) fn require_live(', 'fn viewport_query_resolve(', 'fn viewport_query_attribute(', 'pub(crate) fn check_version(', 'pub fn error_of(']) same(KS, kb, kh, s);
const pubs = (s) => s.split('\n').filter((l) => /^\s*pub (async )?fn /.test(l)).map((l) => /fn (\w+)/.exec(l)[1]).sort().join(' ');
say('the host\'s public functions are the same set', pubs(kb) === pubs(kh), `${pubs(kh).split(' ').length} functions`);

// ---- 6. strings in the product lines
console.log('== 6. added product lines that hold a string ==');
for (const r of rows) {
  if (!/\.(rs|ts|tsx)$/.test(r.p) || /tests?\/|\.test\./.test(r.p)) continue;
  const h = r.p.endsWith('.rs') ? testRanges(show(HEAD, r.p)) : []; let nw = 0;
  for (const l of text('diff', '-U0', `${BASE}...${HEAD}`, '--', r.p).split('\n')) {
    const m = /^@@ -\d+(?:,\d+)? \+(\d+)/.exec(l); if (m) { nw = +m[1]; continue; }
    if (l.startsWith('+++')) continue;
    if (l[0] === '+') { if (!inR(h, nw) && l.includes('"') && !/^\+\s*\/\//.test(l)) note('string', `${r.p} | ${l.slice(1).trim()}`); nw++; }
  }
}

// ---- 7. the ruled texts
console.log('== 7. the ruled texts ==');
const fence = (src, marker) => {
  const L = src.split('\n'); let i = L.findIndex((l) => l.startsWith(marker)); if (i < 0) return null;
  while (L[i] !== '```') i++; let k = i + 1; while (L[k] !== '```') k++;
  return Buffer.from(L.slice(i + 1, k).join('\n'), 'utf8');
};
const D = 'state/directives/';
const ruling = text('ls-tree', '--name-only', MAIN, D).split('\n').find((p) => p.includes('adv-2026-12-22-35-'));
const R35 = show(MAIN, ruling);
const gate = show(MAIN, 'state/consults/gates/2026-12-22-covering-piece-p-a-form-gate-architect.md');
const adr38 = fence(gate, '# Text A. ADR-038 whole'), noteB = fence(R35, '6. The Note for ADR-034.');
const refusal = fence(R35, '3. The refusal of an area'), failure = fence(R35, '4. The detail of the failure');
say('Text A has the ruled size and hash', adr38.length === 4264 && sha(adr38) === 'd86c416c3afecc8b03cf2dca847e60142857477eb06e956d3989f3f7ef5838ed', `${adr38.length} ${sha(adr38)}`);
say('the Note has the ruled size and hash', noteB.length === 1849 && sha(noteB) === '467e8bfb93e6367ee2a007129f536e279cb62d013f85a12c73c399fea1d2cbba', `${noteB.length} ${sha(noteB)}`);
const f38 = git('show', `${HEAD}:docs/adr/ADR-038-a-completed-stream-may-carry-a-count.md`);
say('ADR-038 is Text A and one line break', f38.equals(Buffer.concat([adr38, Buffer.from('\n')])), `${f38.length} bytes`);
const P34 = 'docs/adr/ADR-034-geometry-type-admission-and-geoarrow-encoding-selection.md';
const [o34, n34] = [git('show', `${BASE}:${P34}`), git('show', `${HEAD}:${P34}`)];
say('ADR-034\'s old bytes begin the new file', n34.subarray(0, o34.length).equals(o34), `${o34.length} of ${n34.length} bytes`);
const tail = n34.subarray(o34.length);
say('what follows them is the Note between line breaks', tail.equals(Buffer.concat([Buffer.from('\n'), noteB, Buffer.from('\n')])), `${tail.length} bytes`);
const once = (hay, needle) => hay.split(needle).length - 1;
const kl = show(HEAD, 'kernel/src/lib.rs');
say('the refusal stands once in the host, behind the mark', once(kh, `"[P6 placeholder] ${refusal}"`) === 1, `${refusal.length} bytes ${sha(refusal)}`);
say('the failure\'s detail stands whole in kernel/src/lib.rs, with no mark', once(kl, `"${failure}"`) >= 1 && !kl.includes(`[P6 placeholder] ${failure}`), `${failure.length} bytes ${sha(failure)}, ${once(kl, `"${failure}"`)} time(s)`);
const form = show(HEAD, 'governance/forms/engine/COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md');
const formB = fence(form, '### 2.1 The statement');
const measured = show(MAIN, 'state/consults/2026-12-16-covering-value-fault-term-proposal-lead-data-draft.md').includes(formB.toString());
const v1 = body(sh, 'fn the_unplaced_rows_statement_is_the_measured_text()');
say('statement B of the form stands in Section D and in V1', measured && v1.includes(formB.toString()), `${formB.length} bytes ${sha(formB)}; in Section D ${measured}, in V1 ${v1.includes(formB.toString())}`);

// ---- 8. the merge, and main since
console.log('== 8. the merge and main since ==');
const [, p1, p2] = text('rev-list', '--parents', '-n', '1', MERGE).trim().split(' ');
say('the merge takes BASE in', p2 === BASE, `${p1} and ${p2}`);
const both = text('show', '--format=', '--name-only', '--cc', MERGE).trim().split('\n').filter(Boolean);
note('files that differ from both sides', both.join(' ') || 'none');
const ER = 'engine/README.md', mb2 = text('merge-base', p1, p2).trim();
const words = (s) => { const m = new Map(); for (const w of s.split(/[\s,]+/)) if (w) m.set(w, (m.get(w) || 0) + 1); return m; };
const [w0, w1, w2, wm] = [words(show(mb2, ER)), words(show(p1, ER)), words(show(p2, ER)), words(show(MERGE, ER))];
const wrong = [];
for (const w of new Set([...w0.keys(), ...w1.keys(), ...w2.keys(), ...wm.keys()])) {
  const g = (m) => m.get(w) || 0; const want = g(w1) + g(w2) - g(w0);
  if (g(wm) !== want) wrong.push(`${w}: want ${want}, has ${g(wm)}`);
}
say('engine/README.md holds every word both sides added or took away', wrong.length === 0, wrong.join('; ') || `${wm.size} different words compared`);
const lines3 = (s) => new Set(s.split('\n'));
const [l0, l1, l2, lmm] = [lines3(show(mb2, ER)), lines3(show(p1, ER)), lines3(show(p2, ER)), lines3(show(MERGE, ER))];
const lostLines = [...l1, ...l2].filter((l) => !l0.has(l) && !lmm.has(l));
note('lines one side changed that are not whole in the merge', `${lostLines.length}: ${lostLines.map((l) => l.slice(0, 60)).join(' || ')}`);
const since = new Set(text('diff', '--name-only', BASE, MAIN).trim().split('\n'));
const shared = names.filter((p) => since.has(p));
say('no file of this range changed on main after BASE', shared.length === 0, `${since.size} files changed on main; shared: ${shared.join(' ') || 'none'}`);

console.log(`BOUNDS ${fails === 0 ? 'OK' : 'FAIL'} | ${fails} failed`);
process.exit(fails === 0 ? 0 : 1);
```

**r-04-model.mjs**

```js
// A model of `produce` in counted mode as built at d63d2fc16, against a reference written from the
// form's 2.2 and 2.8. Row kinds: D decodes, G left out by a guard, R the decoder refuses, N NULL id.
const KINDS = ['D', 'G', 'R', 'N'];

// As built: chunk by chunk. A NULL id fails the whole chunk (column_u64) before its rows are read.
// Then per row: guard, limit, cut before appending, decoder, cut after appending.
function built(rows, limit, chunkSize, batchMax) {
  const sent = [];
  let ids = [], runs = [], toDecoder = 0, unread = 0, reached = false;
  const pushRun = (chunk, base, a, b) => { for (let i = a; i < b; i++) runs.push(base + i); };
  const flush = () => { sent.push({ ids, attrs: runs }); ids = []; runs = []; };
  outer: for (let base = 0; base < rows.length; base += chunkSize) {
    const chunk = rows.slice(base, base + chunkSize);
    if (chunk.includes('N')) return { end: 'named', sent, outcome: null };
    let start = 0;
    for (let r = 0; r < chunk.length; r++) {
      if (chunk[r] === 'G') { pushRun(chunk, base, start, r); start = r + 1; continue; }
      if (toDecoder >= limit) { pushRun(chunk, base, start, r); reached = true; break outer; }
      if (ids.length > 0 && ids.length + 1 > batchMax) { pushRun(chunk, base, start, r); start = r; flush(); }
      toDecoder += 1;
      if (chunk[r] === 'R') { unread += 1; pushRun(chunk, base, start, r); start = r + 1; continue; }
      ids.push(base + r);
      if (batchMax < 99 && ids.length >= batchMax) { pushRun(chunk, base, start, r + 1); start = r + 1; flush(); }
    }
    pushRun(chunk, base, start, chunk.length);
  }
  if (ids.length > 0) flush();
  return { end: 'clean', sent, outcome: { unread, reached }, leftRuns: runs.length };
}

// The reference, row by row from the form's words. chunkRule: U8's "ids are read a chunk at a time
// before the guards": a NULL id ends the read by name when its chunk is read.
function reference(rows, limit, chunkSize, chunkRule) {
  const passing = [];
  for (let i = 0; i < rows.length; i++) if (rows[i] === 'D' || rows[i] === 'R') passing.push(i);
  const guardsOnly = rows.map((k, i) => [k, i]);
  // the row at which reading stops for the limit: the first row past the guards after n have gone
  let seen = 0, stopAt = -1;
  for (const [k, i] of guardsOnly) {
    if (k === 'D' || k === 'R') { if (seen === limit) { stopAt = i; break; } seen += 1; }
  }
  const lastRead = stopAt < 0 ? rows.length - 1
    : chunkRule ? Math.min(rows.length, (Math.floor(stopAt / chunkSize) + 1) * chunkSize) - 1 : stopAt;
  const nullAt = rows.indexOf('N');
  if (nullAt >= 0 && nullAt <= lastRead) return { end: 'named' };
  const read = passing.slice(0, limit);
  return {
    end: 'clean', sent: read.filter((i) => rows[i] === 'D'),
    unread: read.filter((i) => rows[i] === 'R').length, reached: passing.length > limit,
  };
}

function* orders(max) {
  let level = [[]];
  yield [];
  for (let n = 1; n <= max; n++) {
    const next = [];
    for (const o of level) for (const k of KINDS) { const p = [...o, k]; next.push(p); yield p; }
    level = next;
  }
}

let cases = 0, bad = 0, lost = 0, attrBad = 0, countOnNamed = 0, strictDiff = 0, strictSilent = 0;
const strictShown = [];
for (const rows of orders(6)) for (let limit = 0; limit <= 4; limit++)
  for (const chunkSize of [1, 2, 3, 6]) for (const batchMax of [1, 2, 99]) {
    cases += 1;
    const b = built(rows, limit, chunkSize, batchMax);
    const e = reference(rows, limit, chunkSize, true);
    const s = b.sent.flatMap((x) => x.ids);
    const tag = `${rows.join('') || '(empty)'} limit ${limit} chunk ${chunkSize} batch ${batchMax}`;
    const same = b.end === e.end && (b.end === 'named' ||
      (JSON.stringify(s) === JSON.stringify(e.sent) && b.outcome.unread === e.unread && b.outcome.reached === e.reached));
    if (!same) { bad += 1; console.log('DISAGREES ' + tag + ' built ' + JSON.stringify(b) + ' form ' + JSON.stringify(e)); }
    for (const x of b.sent) if (JSON.stringify(x.ids) !== JSON.stringify(x.attrs)) { attrBad += 1; console.log('ATTRIBUTES ' + tag + ' ' + JSON.stringify(x)); }
    if (b.end === 'named' && b.outcome !== null) { countOnNamed += 1; console.log('COUNT ON A NAMED END ' + tag); }
    if (b.end === 'clean') {
      // Rows neither sent, nor guarded, nor in the count, while the end does not say the limit.
      const notSent = rows.filter((k, i) => k !== 'G' && !s.includes(i)).length;
      if (!b.outcome.reached && notSent !== b.outcome.unread) { lost += 1; console.log('LOST ' + tag); }
    }
    const t = reference(rows, limit, chunkSize, false);
    if (t.end !== b.end) {
      strictDiff += 1; if (b.end === 'clean') strictSilent += 1;
      if (strictShown.length < 8) strictShown.push(tag + ' built ' + b.end + ', row by row ' + t.end);
    }
  }
console.log(`cases ${cases}`);
console.log(`disagreements with 2.2 and 2.8, ids read a chunk at a time (U8): ${bad}`);
console.log(`batches whose attributes are not their ids' own: ${attrBad}`);
console.log(`counts on an end by name: ${countOnNamed}`);
console.log(`rows lost without a word: ${lost}`);
console.log(`against a row-by-row reading of a NULL id: ${strictDiff} differ, ${strictSilent} of them end clean; first ones:`);
for (const x of strictShown) console.log('  ' + x);
const ok = bad === 0 && attrBad === 0 && countOnNamed === 0 && lost === 0 && strictSilent === 0;
console.log('MODEL ' + (ok ? 'OK' : 'FAIL'));
process.exit(ok ? 0 : 1);
```

**r-05-series.mjs**

```js
// Each figure of the two new sections of kernel/RESULTS.md against the two logs; each rule recomputed.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const HEAD = 'd63d2fc16f000b4e95a81e3792bd8de5541dc799';
const res = execFileSync('git', ['-C', 'D:/wt/pa-build-1222', 'show', `${HEAD}:kernel/RESULTS.md`], { maxBuffer: 1 << 28 }).toString();
const s1 = res.slice(res.indexOf('## Piece P-A, R1: the timed series'), res.indexOf('## A tile beside one statement, and the lease'));
const s2 = res.slice(res.indexOf('## A tile beside one statement, and the lease'));
const read = (p) => fs.readFileSync(p, 'utf8').replace(/\r/g, '').split('\n').map((l) => { const i = l.indexOf('R1 | '); return i < 0 ? null : l.slice(i); }).filter(Boolean);
const L1 = read('D:/wt-data/pa-build-1222/t/t-04-series.log'), L2 = read('D:/wt-data/pa-build-1222/t/t-13-run.log');
let bad = 0; const say = (n, ok, d) => { if (!ok) bad++; console.log(`${ok ? 'OK  ' : 'FAIL'} | ${n} | ${d}`); };
const fig = (l) => { const m = /p50 ([\d.]+) ms \| p95 ([\d.]+) ms/.exec(l); return m && [m[1], m[2]]; };
const get = (L, start) => fig(L.find((l) => l.startsWith('R1 | ' + start + ' |')) || '');
const map = [['drain S', 'drain S, no filter', 61.8], ['drain P', 'drain P, no filter', 501.3], ['drain BA (100,000 rows decoded)', 'drain BA, no filter', 1563.8],
  ['cancel on P', 'cancel on P', 100], ['cancel on BA', 'cancel on BA', 100], ['lease cell S (entry called, to lease given back)', 'lease held, S'], ['lease cell P', 'lease held, P'], ['lease cell BA', 'lease held, BA']];
for (const e of ['near quarter', '1/64 a', '1/64 b', '1/64 c']) {
  map.push([`first batch S, ${e}, alone`, `first batch, S, ${e}, alone`]);
  map.push([`first batch S, ${e}, beside the statement started again and again`, `first batch, S, ${e}, beside`, 'pair', `first batch, S, ${e}, alone`]);
}
const T1 = s1.split('\n').filter((l) => l.startsWith('| ')).map((l) => l.split('|').map((c) => c.trim()));
say('rows of the first table', T1.length - 1 === map.length, `${T1.length - 1} rows, ${map.length} cells in the log`);
for (const [row, cell, rule, alone] of map) {
  const r = T1.find((c) => c[1] === row), f = get(L1, cell);
  say(`1: ${row}`, !!r && !!f && r[2] === f[0] && r[3] === f[1], `log ${f}, record ${r && [r[2], r[3]]}`);
  if (rule === 'pair') {
    const a = get(L1, alone), d = +f[1] - +a[1], met = +f[1] > 1.1 * +a[1] && d > 50;
    say(`1: ${row}: the stop`, met === /yes/.test(r[5]), `p95 over by ${d.toFixed(3)} ms and ${(100 * d / +a[1]).toFixed(1)} per cent: ${met ? 'met' : 'not met'}`);
  } else if (rule) say(`1: ${row}: the stop`, (rule === 100 ? +f[1] >= rule : +f[1] > rule) === /yes/.test(r[5]), `${f[1]} against ${rule}`);
}
for (const f of ['S', 'P', 'BA']) { const a = +get(L1, `lease held, ${f}`)[1], b = +get(L1, `drain ${f}, no filter`)[1]; const longer = a > 1.1 * b; const m = new RegExp(`${f} ${a.toFixed(3)} against ${b.toFixed(3)} \\((not )?longer`).exec(s1); say(`1: lease against drain, ${f}`, !!m && !m[1] === longer, `${a} against ${b}, longer by over a tenth ${longer}`); }
const fence2 = s2.split('```')[1].trim().split('\n'), rows2 = L2.slice(1);
say('2: the printed rows equal the log line by line', JSON.stringify(fence2) === JSON.stringify(rows2), `${fence2.length} lines and ${rows2.length}`);
let i = 0;
for (const c of ['(a) first batch, S, near quarter', '(a) first batch, S, 1/64 a', '(a) first batch, S, 1/64 b', '(a) first batch, S, 1/64 c', '(b) first batch, P, near quarter', '(b) first batch, BF, near quarter']) {
  const a = get(L2, `${c}, alone`), b = get(L2, `${c}, beside one statement`), d50 = (+b[0] - +a[0]).toFixed(3), d95 = (+b[1] - +a[1]).toFixed(3);
  const met = +b[1] > 1.1 * +a[1] && +b[1] - +a[1] > 50;
  const r = s2.split('\n').find((l) => l.startsWith(`| ${c} |`)).split('|').map((x) => x.trim());
  say(`2: ${c}`, r[2] === d50 && r[3] === d95 && (/ not met/.test(r[4]) === !met), `p50 +${d50}, p95 +${d95}, rule ${met ? 'met' : 'not met'}`);
  if (met) i++;
}
const e = ['S', 'P', 'BA'].map((f) => +get(L2, `(c) lease held, ${f}, end of stream to lease given back`)[0]);
say('2: no end-to-lease p50 above 20 ms', e.every((x) => x <= 20), e.join(', '));
for (const f of ['P', 'BA']) { const l = L2.find((x) => x.startsWith(`R1 | (d) ${f}: requested`)); const m = /at ([\d.]+) ms \(half of \(c\)'s p50 drain ([\d.]+)/.exec(l); say(`2: (d) ${f} asked at half the drain`, Math.abs(+m[1] * 2 - +m[2]) < 0.0021, `${m[1]} and ${m[2]}`); }
console.log(`SERIES ${bad ? 'FAIL' : 'OK'} | ${bad} failed | rules met in the second run: ${i}`);
process.exit(bad ? 1 : 0);
```

# The end

Floor check, `bash D:/wt-data/tools/floor.sh`, exit 0:

```
/c above floor
/d above floor
```

Final tree, D:/wt/pa-build-1222: `git status --porcelain` empty, exit 0; `git diff --exit-code HEAD` empty, exit 0; HEAD d63d2fc16f000b4e95a81e3792bd8de5541dc799. Nothing of mine still runs.

No call was refused.

---

*Filed by the custodian: the reviewer's build gate on piece P-A of the covering fix, at d63d2fc16, whole, as it arrived (73749 bytes, sha256 ffdd052a96158b0e30fe0b882516a798c40c30e0454ce3187e7b666c568f9018), its scripts and their output with it. The one FAIL in its bounds check is of its own script and is told there.*
