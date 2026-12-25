H0 AGAIN, AT THE CHOSEN LIMITS: PASS — kinds read right 8 of 8; honest keys near the bound read right 2 of 2, at most 1.65 times the message's length (H1, the eight single kinds: at most 1.30); panics 0 in 208,797 inputs (608,797 with my two extra 200,000 families); memory grows other than with the input no; worst run of the whole reader 95.1 ms of one second, shape S1 N=42 (L=393,212), random mix of widths; S4 at the library's own limit 3,232.5 ms (worst of 7, 3-byte characters; 2.2 to 3.2 s for every width but the 1-byte one, which took 0.2 s); the instrument sees the missing limit yes

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no handoff of mine. This is a safety limit and no claim of speed.

**Stops.** None of the three stops came out: no run of the whole reader over one second outside S4's control (worst 95.1 ms); no honest key refused or misread; no panic, and memory grows only with the input. S4's control did exceed one second, so the architect's reading of question 2 was right. The lever is needed, and it is the one that cuts S4.

**The four failure classes.** (1) The harness uses the interface the product exposes: the reader calls only `arrow::ipc` names, with the options made as the architect's section 5 words them, and keys come from `parquet::arrow::ArrowWriter`. (2) Every result claim here points to a log that exists, listed below; there is no results file. (3) Every operator-facing line in the logs says what was measured at this commit (HEAD 07860fe9, untracked probe). (4) Every case asserts after its setup: the shape tests assert at the end (`Ctx::finish`), and the mutation run shows the assertions catch what they were built for.

**1. Before.** HEAD was 07860fe936e7cb0fbf2bc6988612a9e394becf56, and status showed only `?? engine/tests/schema_key_probe.rs`. The floor check printed "/c above floor" and "/d above floor". The probe in the worktree had the same sha256 as the first run's copy in D:/wt-data/types-bound-1224/a, c1f12fad…7902. A copy of the first-run probe is at D:/wt-data/types-h0-1224/w/probe_first_run_copy.rs.

**2. The reader's change.** One change in the reader, and no other. The verifier call `root_as_message(msg)` became `root_limited(msg, limit)`, and the reader takes the limit as a parameter, with `read_bytes` and `read_key` as wrappers that pass 16,777,216. Diff against the first run's probe, the reader part:
```
+const APPARENT_LIMIT: usize = 16_777_216;
+const MAX_TABLES: usize = 1_000_000;
+fn root_limited(msg: &[u8], limit: usize) -> Option<arrow::ipc::Message<'_>> {
+    let mut o = Default::default();
+    let _ = root_as_message_with_opts(&o, &[]);
+    o.max_apparent_size = limit;
+    root_as_message_with_opts(&o, msg).ok()
+}
 fn read_bytes(bytes: &[u8], expect: Expect) -> ... {
+    read_bytes_at(bytes, expect, APPARENT_LIMIT)
+}
+fn read_bytes_at(bytes: &[u8], expect: Expect, limit: usize) -> ... {
-    let m = root_as_message(msg).ok()?;
+    let m = root_limited(msg, limit)?;
 fn read_key(key: &str, expect: Expect) -> ... {
+    read_key_at(key, expect, APPARENT_LIMIT)
+}
+fn read_key_at(key: &str, expect: Expect, limit: usize) -> ... {
-    read_bytes(&bytes, expect)
+    read_bytes_at(&bytes, expect, limit)
```
Tables (1,000,000) and depth (64) are the library's own. The first probe's cases stay. The old `c5_worst_time` test was removed because S0 replaces it, with its shape builders kept.

**3. The new cases.** Twelve new tests are in release in w-06. Each prints a `SHAPE` line with the key text length, the verdict, the limit that cut it, the size and tables reached where it passes, and the seven runs of the whole reader (base64 decode plus verifier plus walk). Each also asserts at the end. A shape that is refused shows "that limit reached" in place of a count. The widths are 1, 2, 3 and 4 bytes, plus a random mix from seed 0xC0DE00025EED0003 (printed by S0; the mix for a string of N bytes is derived from the seed and N). Counts "reached" are by bisection on the verifier's own limits, as in the first run: smallest passing limit.

Counting rule check: S1 N=42 reached apparent 16,517,653, which is exactly 61 + 42 × (64 + 393,212) from section 4 of the architect's read. The rule is confirmed.

**4. Cases 1 to 4 and 7 again, in debug (w-05, rc 0, 11 passed in 170.14 s).**
- Names compile: yes (case 1).
- Kinds: 8 of 8 read right (case 2, each in its own file); the five beside them read as expected.
- No panic over all the first run's families, with the changed reader: cut at every length 657; each byte changed 6,560; random bytes 200,000, seed 0x5eed0001c0ffee01; extras 200,000 and 200,000; crafted 1,563; addresses and prefixes 17; the largest size and its three over-size inputs. Panics 0 in each. The only panic texts the hook saw were the two planted ones of case 7.
- Memory: the most held over three quarters of the key text was 320 bytes in every family (verifier error traces). The largest sound key (1,048,576 bytes) held 786,440 bytes. One byte over and 4 over, and a 4 MiB text, held 0.
- Marks (case 4): bare INT64 and bare INT32 give NULL and NULL in `converted_type` and `logical_type`; the Date32 control gives "DATE" and "DateType()".
- The planted panic (case 7) is seen: the text names vector.rs:96:9 and "assertion failed: idx < self.len()".
- The second writer (case 6) was not re-run. Its finding stands from the first report (none).

**5. The timed cases in release (hold m-06, w-06-release.log, rc 0, 12 passed in 201.91 s).** Nothing of ours ran beside it. The table follows. Each shape row gives the message length m and the key length k, the verdict, and the seven whole-reader runs in ms. The shapes with the 5-width and +5% variants are in the log with all seven figures; this report gives the full seven for S0, S1, S4, S5, S7 and S8, and for S2, S3 and S6 each row's range (all seven figures are in `w-06-release.log` lines starting `SHAPE S2`, `SHAPE S3` and `SHAPE S6`).

S0, the ten shapes of the first run at the new limit (all REFUSED, cut by ApparentSizeTooLarge; m 786,424, k 1,048,576):
- a_fail L393216 N98k, 1-byte: 5.9 5.5 4.5 4.0 4.0 4.2 4.2
- a_pass L262144 N8150, 1-byte: 2.8 2.9 2.8 2.8 2.7 2.5 2.8
- c2, 2-byte: 23.5 20.9 21.9 21.2 20.2 22.5 20.9
- c4, 4-byte: 17.2 18.4 18.8 18.0 19.8 18.1 19.4
- c3, 3-byte: 21.8 21.1 28.1 21.4 23.1 23.6 22.5
- b1 chain-60 bare N190k: 42.5 43.7 44.9 45.6 43.6 47.0 43.6
- b1 chain-60 full N190k: 45.8 47.0 47.3 67.0 50.1 47.4 46.6
- b2 fan-2 depth 40 full: 50.4 54.3 48.4 49.3 51.6 50.3 50.5
- b3 fan-2 depth 40 bare: 50.1 48.6 50.8 48.8 48.1 49.8 50.1
- b4 chain-3 bare N190k: 47.0 46.1 47.3 54.9 46.5 46.8 48.2
- a_fail, mix: 80.8 84.3 84.7 83.8 84.4 83.1 86.1
- a_pass, mix: 93.7 85.5 85.1 86.5 85.1 85.7 85.5

S1, many fields, one name (L = 393,212; N passing 42 by the formula; I added N=63 between A and 2^31; N refused 98,203, which is the most that fits with the rest of the message, where the table says m/8 = 98,303):
- N=42: READ, apparent 16,517,653, tables 86 in all five widths. One-byte 1.8 1.8 2.0 2.5 2.4 1.8 1.9; 2-byte 21.8 19.6 23.8 20.0 20.0 22.5 18.8; 3-byte 20.8 22.9 23.1 23.9 20.9 22.9 20.5; 4-byte 19.0 17.8 17.0 21.3 16.5 17.0 20.5; Mix 86.0 85.8 87.0 84.6 85.0 95.1 84.3.
- N=63: REFUSED (apparent). One-byte 1.9 1.8 1.8 1.8 1.9 1.9 1.8; 2-byte 22.5 20.8 23.5 22.5 18.5 26.4 19.8; 3-byte 20.1 23.9 19.4 22.4 20.6 19.1 23.9; 4-byte 19.7 16.7 18.1 19.4 16.2 19.2 17.2; Mix 85.4 84.3 83.7 85.9 83.1 88.9 83.7.
- N=98,203: REFUSED (apparent). One-byte 4.2 3.4 3.5 4.1 4.2 3.1 3.4; 2-byte 24.5 21.2 22.5 24.8 21.4 31.5 23.0; 3-byte 20.5 24.6 25.7 24.4 21.8 22.5 22.4; 4-byte 17.7 17.8 20.7 17.4 21.9 19.1 16.4; Mix 82.5 85.0 80.3 86.6 84.4 83.2 84.1.

S2, two levels of `children` (C a field with a name only; the table's N = M = floor(sqrt(0.99·A/(30+L))), and 5% larger). All pass-sized rows READ and all +5% rows REFUSED (apparent) in every width, so no row differs from the table:
- L=12: N=M=628, apparent 16,595,589, tables 395,014; +5% = 660. Runs 43.9 to 56.9 ms.
- L=240: N=M=248, apparent 16,618,541, tables 61,754; +5% = 261. Runs 6.9 to 37.7 ms.
- L=4,080: N=M=63, apparent 16,315,801, tables 4,034; +5% = 67. Runs 1.1 to 25.7 ms.
- L=65,520: N=M=15, apparent 14,749,561, tables 242; +5% = 16. Runs 0.7 to 87.3 ms (the Mix rows are the 71.3 to 87.3 ones).

S3, two levels on the field's own metadata (key and value one string; N = M = floor(sqrt(0.99·A/(42+2L)))). All pass-sized rows READ and all +5% rows REFUSED, none differing:
- L=12: N=M=501, apparent 16,593,181, tables 251,504; +5% = 527. Runs 30.1 to 94.8 ms.
- L=240: N=M=178, apparent 16,548,721, tables 31,864; +5% = 187. Runs 5.4 to 40.6 ms.
- L=4,080: N=M=45, apparent 16,611,541, tables 2,072; +5% = 48. Runs 1.0 to 32.4 ms.
- L=65,520: N=M=11, apparent 15,861,577, tables 134; +5% = 12. Runs 0.8 to 83.1 ms.

S4, four levels of ten, then 98 metadata entries on one key and value, L=1,077 (m 1,824, k 2,444). All five widths REFUSED, cut by ApparentSizeTooLarge:
- One-byte 1.3 1.2 1.3 1.3 1.3 1.3 1.2; 2-byte 21.7 25.0 24.9 20.4 20.4 20.6 19.6; 3-byte 20.1 18.0 20.9 20.0 20.4 20.1 20.3; 4-byte 16.9 15.9 17.3 20.7 17.6 24.1 15.9; Mix 18.4 20.6 21.5 17.3 20.3 18.9 17.5.
- Control, the same keys at the library's own limit of 2^31 (the whole reader refuses in all five): One-byte 199.9 185.0 186.2 199.5 204.4 185.7 188.7; 2-byte 2660.3 2706.6 2729.1 3134.6 3037.5 2840.7 2755.2; 3-byte 2826.3 3232.5 2762.2 3043.1 3038.3 2780.8 2752.0; 4-byte 2380.3 2703.7 2261.6 2313.4 2520.0 2212.6 2257.3; Mix 3137.6 2855.4 2839.9 2741.1 2763.5 2662.5 2683.6. Over one second: yes, so the lever is needed.

S5, most tables (a field with a vtable of length 0; two levels, N=1,000):
- M=989, just under T: READ, apparent 13,896,061, tables 990,002; 74.5 78.0 78.9 79.2 94.3 74.4 73.3.
- M=1,010, over T: REFUSED, cut by TooManyTables (tables reached 1,000,000); 76.4 80.6 81.2 80.7 78.8 93.4 77.5.

S6, most strings (S3 with one character; the character is 1, 2, 3 or 4 bytes; the Mix character is one random character, 4 bytes by the seed). Pass-sized rows READ and +5% rows REFUSED (apparent), none differing:
- 1 byte: N=M=614, apparent 16,621,041, tables 377,612; +5% = 645; runs 41.4 to 47.9.
- 2 bytes: N=M=600, apparent 16,592,461, tables 360,602; +5% = 630; runs 43.1 to 55.4.
- 3 bytes: N=M=588, apparent 16,627,525, tables 346,334; +5% = 618; runs 38.9 to 81.0.
- 4 bytes, equal and Mix: N=M=576, apparent 16,619,965, tables 332,354; +5% = 605; runs 35.3 to 90.4.

S7, everything on one string (message, schema and field metadata and the time zone; L=2,000; 100, 100 and 20 metadata entries; N the most that passes by search, then 10% more). All five widths gave N=192 READ (apparent 16,730,665, tables 4,426) and N=212 REFUSED (apparent), m 3,816 and 3,896:
- N=192: One-byte 1.6 1.4 1.3 1.4 1.4 1.6 4.6; 2-byte 22.0 20.1 25.1 21.2 19.6 21.0 20.9; 3-byte 19.7 20.4 19.1 20.2 22.9 24.9 19.5; 4-byte 17.1 16.3 16.4 17.2 16.8 16.7 18.3; Mix 20.4 21.4 22.1 20.5 21.4 20.0 19.8.
- N=212: One-byte 1.5 1.5 2.1 1.7 1.7 1.8 1.6; 2-byte 19.8 21.8 20.2 20.7 22.2 21.0 21.4; 3-byte 19.9 20.3 19.4 20.5 20.5 21.4 27.6; 4-byte 17.0 16.4 16.5 17.7 16.7 16.5 16.7; Mix 21.3 21.8 19.0 22.0 19.6 20.1 22.0.

S8, a tensor message with the dimensions sharing one name (L=2,000; N the most that passes, then 10% more). All five widths gave N=8,248 READ (apparent 16,776,534, tables 8,251, m 35,112) and N=9,073 REFUSED (apparent, m 38,408):
- N=8,248: One-byte 1.3 1.3 1.3 1.4 1.3 1.3 1.6; 2-byte 19.6 20.2 22.4 20.6 20.2 21.4 24.8; 3-byte 20.1 21.2 26.1 22.0 21.2 22.3 22.3; 4-byte 17.5 16.9 18.0 18.1 16.2 17.6 17.1; Mix 20.0 20.1 21.3 19.5 27.5 20.3 19.7.
- N=9,073: One-byte 1.5 1.5 1.5 1.6 1.5 1.5 1.5; 2-byte 20.0 19.1 20.0 19.9 21.5 19.7 20.1; 3-byte 21.7 20.7 22.9 20.0 20.9 19.4 20.2; 4-byte 17.3 17.1 20.7 16.7 17.5 17.6 16.4; Mix 20.1 20.0 18.9 19.5 19.7 20.3 19.4.
- The verifier checks a tensor message and the reader then gives nothing, since the header is not a schema.

H1, an honest key of each of the eight kinds by the Arrow writer (one column each; every key read right):
- DurS key 172, message 120, apparent 143 = 1.19 times; DurMs 160, 112, 137 = 1.22; DurUs 172, 120, 143 = 1.19; DurNs 172, 120, 143 = 1.19; Timestamp(s) no zone 172, 120, 137 = 1.14; Timestamp(s) UTC 172, 120, 156 = 1.30; Date64 160, 112, 137 = 1.22; Time32(s) 172, 120, 143 = 1.19. Each run took under 0.05 ms (printed 0.0).

H2, two honest keys near the bound (read right, whole reader worst of 7 under 10 ms):
- Names of 8 characters, 14,976 columns, kinds cycling through the eight: file D:/wt-data/types-h0-1224/files/h2_names8_more.parquet, 4,230,575 bytes, sha256 d2029310aa8bff6070097b3bff1485f2ac455b86f8f3b026b575a133714d5af7. Key 1,048,432 bytes of the bound; message 786,316; apparent 1,293,611 = 1.65 times the message; 8.0 7.1 6.6 6.4 7.4 9.7 8.5 ms.
- Names of 64 characters and a metadata entry (note: 16 characters) on each field, 4,664 columns: file D:/wt-data/types-h0-1224/files/h2_names64_meta_more.parquet, 2,556,273 bytes, sha256 a25b374680be37c80863578535cf3c30848db3d7c25c365e38012d17b102686c. Key 1,047,968 bytes; message 785,968; apparent 1,009,232 = 1.28 times; 4.4 5.4 5.2 4.6 5.0 4.5 4.5 ms.
- The intermediate files (the `_probe` and the first-fit files) are left in the same folder.

Memory in the shapes: the most held over three quarters of the key text was 1,000 bytes (S5; the result for 1,000 fields). The worst run of the whole reader was 95.1 ms (S1 N=42, Mix); the next ones were S3 L=12 +5% Mix 94.8, S5 94.3, S0 a_pass Mix 93.7, S6 Mix 90.4. Mixed widths cost about 5 ns per counted byte; one-byte strings cost about 0.1 ns.

**6. The second mutation (hold m-07, w-07-mutation.log, rc 101 as expected).** The one changed line, line 100 of the probe, went from `o.max_apparent_size = limit;` to `// M2 mutation: o.max_apparent_size = limit;`. Run on `shape_s1` and `shape_s4` in release, both failed:
- A refused key was read: "S1 N=63 One/Two/Three/Four/Mix: the verifier refused but the reader read" (five of them; the reader read 393,568-byte messages that the verifier had refused at 2^24).
- S4 and the large S1 were slow again: S1 N=98,203 took 3,237.1 ms (2-byte), 2,798.8 (3-byte), 2,063.7 (4-byte) and 10,845.0 ms (Mix) for a run of the whole reader; S4 took 2,409.9 (2-byte), 2,465.8 (3-byte), 1,751.7 (4-byte) and 1,989.5 ms (Mix).
- The line was put back; the probe's sha256 equals the one taken before the mutation (3c646106…52a, below). The S4 control lines are the same in the mutated build (the control sets 2^31 itself), as expected.

**Claims of the architect's sections 2 and 4 that this run bears on.**
- Section 1/2, the counting rule 61 + N(64 + L): confirmed (S1 N=42 exact).
- Section 2, a deeper shape than H0's is worse: confirmed in kind. S4 reaches seconds at the library's own limit with a key of 2,444 bytes of text. Its estimate of about 3 s is confirmed (2.2 to 3.2 s for widths of 2 bytes and more).
- Section 2, random mix of widths may cost more per byte: confirmed (Mix is the slowest width in S0, S1, S2 and S3 at the same counted size, about 5 ns per byte against 1 ns).
- Section 4, no work that grows is uncounted: not contradicted by any of S0 to S8; the cut limit named was ApparentSizeTooLarge in every refusal except S5, which TooManyTables cut.
- Section 4, time of 2^24 at 5 ns a byte, 84 ms plus tables: confirmed (about 85 ms for Mix at 16.6 million counted; tables 79 ms at 990,002).
- Section 4, an honest key counts about 1.9 times for an ordinary short field and at most 5.75: confirmed (H1 at most 1.30, H2 1.65 and 1.28). 16,777,216 is 3.7 times the ceiling 4,521,938: arithmetic, not tested.
- Section 4, the way of setting the limit is sound (safe Rust, no panic on the empty slice, no new crate): confirmed; the probe compiles it and the first call on an empty slice does not panic.
- Section 4, a refused key gives no unit to any column and never delays an open beyond the figures above: confirmed in this probe (all refused rows return None; worst 95.1 ms). The open itself was not tested; it is not the probe's reach.
- Other header kinds: Tensor tested (S8). SparseTensor, dictionary encoding and nested unions: not tested.
- Section 8, the correction (a type number without its type makes the verifier refuse the whole key): confirmed, as in the first run's case 3d (still passing in w-05).
- Defaults (an absent unit reads as the schema's default): confirmed through the writer's own keys (case 2).
- Section 5's prediction "H0 passes": the first run failed it, as the architect recorded; this second run passes at the chosen limits.

**Commands (each started from inside D:/wt/types-h0-1224 as its first line, with the PREFIX of the first brief; each in a shared hold with floor checks before and after; logs under D:/wt-data/types-h0-1224/w/).**
- m-05 and w-05-debug.log: `cargo test --locked -p spatial-engine --features fixture --test schema_key_probe -- --nocapture --test-threads=1 --skip shape_ --skip honest_`, rc 0, 11 passed, 170.14 s; build (incremental) 35.11 s.
- m-06 and w-06-release.log: `cargo test --locked --release ... -- --nocapture --test-threads=1 shape_ honest_`, rc 0, 12 passed, 201.91 s; build 36.87 s.
- m-07 and w-07-mutation.log: the same release command with filters `shape_s1 shape_s4` on the mutated line, rc 101 (the expected failures; both tests failed, with the figures above); build 21.15 s.
- The probe's own runs together came to about 12 minutes. Every build/test command carried a `timeout` (3000, 3000, 1500 s). Logs: 7,944, 34,800 and 8,878 bytes.
- Hold lines: each hold printed `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF` with an "also=" holder, then `MACHINE_RELEASED project=SpatialIDE ... affinity=FFFF (cores 0-15)`. m-05 waited for its turn four times, m-07 once, and m-06 not at all. No exit 96 to 99.
- Floor checks: each run printed "/c above floor" and "/d above floor" before and after (m-05, m-06, m-07), and the check at the end did too (exit 0).
- Builds started elsewhere: none. Every cargo command was started from inside D:/wt/types-h0-1224, including the first run's.

**Departures.**
1. S1: the refused N is 98,203, not m/8 = 98,303, which does not fit with the rest of the message; I added N=63 as a shape between A and 2^31 (it is what the mutation shows).
2. S2: C is a field with a name only. S2 and S3 follow the formulas to the letter; the +5% rows round up.
3. S5: the leaf is a table with a vtable of length 0 (6 counted bytes a visit). Just under T is N=1,000, M=989; over is M=1,010.
4. S6: the one character is 1, 2, 3 or 4 bytes; Mix is one random character, which the seed makes 4 bytes.
5. S7: L=2,000; 100, 100 and 20 metadata entries; N found by search, then 10% more as the refused row. S8: L=2,000, N by search, 10% more as the refused row. S0 has 12 shapes: the ten, plus the two with a string again in Mix.
6. The report gives the full seven figures for S0, S1, S4, S5, S7, S8, H1 and H2; for S2, S3 and S6 it gives each row's range and its counts. The seven figures of every row are in w-06-release.log.
7. Instrument corrections this round: none (0 of 4 rounds). The first build compiled as written.
8. Rule the table says for S4's width list: all five widths were run, and the one-byte control is the quick one.
9. After the mutation I put the line back but did not rebuild; the build folder holds the mutated test binary until the next cargo run. The release timed results are from the unmutated build (m-06).

**The probe.** D:/wt/types-h0-1224/engine/tests/schema_key_probe.rs, 72,291 bytes, sha256 3c646106a199e36ed57f0cc27bf370ab794eb0b3ed90847c7a3ca639cee7152a. It is far over 40,000 characters, so it is named and not pasted. Status shows only that file (`??`, untracked and unstaged), HEAD unchanged at 07860fe9. The probe, the files in D:/wt-data/types-h0-1224/files and the build folder D:/wt-targets/types-h0-1224 are left in place.

REPORT PATH: state/consults/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-run-h0-again-at-the-chosen-limits-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed whole as it arrived, (20119 bytes, sha256 0498c16c10bb7e3940656cee4fa51901d82b172ccc4fd5c55b204f1cc3035687). The custodian read the three logs against it: the counts of tests passed and failed, the seven runs of the shape named as the worst, the slowest run outside the control, and the probe's sha256 are as told. This is a safety limit and no claim of speed.
