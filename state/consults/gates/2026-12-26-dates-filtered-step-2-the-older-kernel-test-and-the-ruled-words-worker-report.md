DATES FILTERED, STEP 2, THE OLDER KERNEL TEST AND THE RULED WORDS: PUBLISHED 962ca46acf7a26e5c2c1271df82cffee29bd0c57; commits 2; A: files 1, lines added plus removed 32; B: files 4, lines added plus removed 10; the test's file five times 5 of 5 green; kernel suite 0, fmt 0, clippy 0 (exit codes); MK red MW red N2 red; the year before Christ refused, the unknown catalogue refused; pairs applied 6 of 6; verify-mutation 0, cites 0, quotes 0

A is 8a6d3858791b3b7908434fc2051ec5a39d24d80e, B is 962ca46acf7a26e5c2c1271df82cffee29bd0c57, parent of A 8ba8e8ed36ac6aa33710e97a730097d3139a5b29. ls-remote shows B on cut/dates-filtered-step-2; `status --porcelain` is empty. Five green runs show that the test runs; they do not prove that the race is gone.

**The cause (Amendment 5 item 2) holds in the code, by reading**
1. `describe_projectable_agrees_with_viewport_query_admission_for_every_column` (kernel/tests/skp_projection.rs) asks for one stream per projectable column, cancels, and did not wait.
2. `viewport_query` builds the engine stream before it returns: `lease_for_stream` calls `acquire(LeaseClass::Stream)`, and the lease moves into the producer's thread (engine/src/stream.rs).
3. `acquire` refuses with `ConnectionsExhausted` at `MAX_STREAM_CONNECTIONS`, which is 4.
4. `StreamRegistry::cancel` on a `Pending` ticket (this test redeems none) marks it `CancelledBeforeRedeem` and drops the retired source; `BatchStream`'s `drop` calls `cancel_for_drop`. Nothing joins the thread. I did not open `wrap_for_data_plane`; that the source holds the stream is from its call.
5. The producer's thread decides the lease after `produce` returns: `release_healthy` (which reaches `return_healthy`) or `drop(lease)`. `discard` lowers the count on the drop path; I read that from the `Lease` doc comment, not its `Drop` body.
6. More than four: by the fixture's doc, the first file has seven attribute columns, `text` the last.

**The way taken:** the wait on `active_leases` (all three lease classes), never a second request. So every refusal still fails at once, which satisfies ADV-35 item 3.

**Diff of A, whole** (copied from `git show`; the commit is the authority). One file, kernel/tests/skp_projection.rs:
```
 // ..." (message elided). Reverted.
+// Seen red again, on the working tree over 8ba8e8ed36ac6aa33710e97a730097d3139a5b29, with the wait
+// for the connection in place. Reverted.
+//
+// RECORDED MUTATION (observed on the working tree over 8ba8e8ed36ac6aa33710e97a730097d3139a5b29,
+// before the commit that adds the wait): in `engine/src/pool.rs`, `ConnectionPool::return_healthy`
+// and `discard` do not lower the count of the class when the class is `LeaseClass::Stream`.
+// Observed: this test fails by name -- "column `zone`: after 30s, 1 lease(s) still active after
+// the stream was cancelled". Reverted.
 #[tokio::test(flavor = "multi_thread")]
 async fn describe_projectable_agrees_with_viewport_query_admission_for_every_column() {
+    /// A bound of this test on the wait for a cancelled stream's connection. It is no claim of
+    /// speed.
+    const LEASE_RETURN_LIMIT: Duration = Duration::from_secs(30);
+
     async fn check_one(
...
                 (true, Ok(resp)) => {
                     tickets.cancel(resp.stream.as_str());
+                    // ADV-2026-12-26-35. A cancelled stream's connection comes back from its own
+                    // producer thread, after the cancel has returned. A dataset has four
+                    // connections for streams and this test asks for more than four, so it waits
+                    // for the connection before it goes on. The limit is a bound of the test and
+                    // no claim of speed.
+                    let dataset = catalog
+                        .get(handle.as_str())
+                        .expect("the dataset is in the catalog");
+                    let pool = dataset.connections();
+                    let started = std::time::Instant::now();
+                    while pool.active_leases() != 0 {
+                        assert!(
+                            started.elapsed() < LEASE_RETURN_LIMIT,
+                            "column `{}`: after {LEASE_RETURN_LIMIT:?}, {} lease(s) still active \
+                             after the stream was cancelled",
+                            field.name,
+                            pool.active_leases()
+                        );
+                        tokio::time::sleep(Duration::from_millis(5)).await;
+                    }
                 }
```

**Diff of B, by file** (the long prose lines are given by pair id of pairs38.json, not retyped)
- docs/09_Security_and_Privacy.md (+1 -1): pair F1, `o` to `n`.
- KNOWN-LIMITATIONS.md (+1 -1): pairs F5a and F5b, both in item 112's source comment, which is one line.
- engine/tests/admission_property_campaign.rs (+1 -1): pair F3.
- engine/tests/date_filter.rs (+4 -0): the row `"-949-07-11",` after `"10000-01-01",` (F2); the row `("CAST('2024-03-15' AS nosuchcat.main.date)", binder),` after the `pg_catalog.date` row (T10); and above T1:
  - `// RECORDED MUTATION (N2, this form, Amendment 6): in `is_calendar_date_text`, read the year from after a leading hyphen, `number(&bytes[usize::from(bytes[0] == b'-')..4]),`. Expected failure: the `-949-07-11` row.`
  - `// OBSERVED on the working tree over 8a6d3858791b3b7908434fc2051ec5a39d24d80e (N2, applied alone, run, reverted): red: "1 of 73 rows answered otherwise:" with the row `d >= DATE '-949-07-11'`, and no other.`

A script confirmed that each new text stands once, that the old texts of F1, F3, F5a and F5b are gone, and that the diff against A names these four files only. F1's `n` equals the fenced block of ADV-38 (417 bytes, the ruled hash). The whole edited note, with `<date>` put back, is 1929 bytes and hashes to the ruled 3ac9d6d8…9ba7.

**Runs** (logs in D:/wt-data/dates2-build-1224/w3; cargo ran with the full PREFIX)
| Command | rc | Log | Summary |
|---|---|---|---|
| `cargo test --locked -p spatial-kernel --test skp_projection`, five times | 0 each | w-04-skp_projection-run1 to 5 | 18 passed, 0 failed, each |
| `cargo test --locked -p spatial-kernel` (the workflow gives this crate no features) | 0 | w-05-kernel-suite.log | every `test result` line ok, 0 failed |
| `cargo fmt --all … -- --check` | 0 | w-06-fmt.log | no output |
| `cargo clippy --locked -p spatial-kernel --all-targets` | 0 | w-07-clippy.log | warnings, none naming the changed file |
| skp_projection again after the record lines; fmt | 0, 0 | w-19, w-20 | 18 passed |
| `cargo test --locked -p spatial-engine --features fixture --test date_filter --test admission_property_campaign`, new rows, before commit B | 0 | w-29-rows.log | 5 passed and 4 passed |
| the same after the N2 record; fmt; engine clippy | 0, 0, 0 | w-35, w-36, w-37 | 5 and 4 passed; no clippy warning naming the changed files |

**The mutations** (each applied alone, run, undone by `git checkout --` of its one file; none committed)
- **MK** (w-12-MK.diff, w-13-MK.log, rc 101). In `describe_dataset` of kernel/src/skp.rs, `projectable:` became `spatial_engine::attributes::admit_attribute_type(f.name(), f.data_type()).is_ok(),`. Red: `describe_projectable_agrees_…` and `projectable_and_admission_agree_on_a_nul_named_column`, both with "column `id` marked projectable, but viewport_query refused it: SkpError { code: "skp.projection_column_is_identity", …" (16 passed, 2 failed).
- **MW** (w-14-MW.diff, w-15-MW.log, rc 101). In engine/src/pool.rs, `*st.active_mut(class) -= 1;` in `return_healthy` and in `discard` was wrapped in `if !matches!(class, LeaseClass::Stream)`. Red: `describe_projectable_agrees_…` alone, with "column `zone`: after 30s, 1 lease(s) still active after the stream was cancelled" (17 passed, 1 failed). `zone` is the first projectable column, as expected.
- After each, status named kernel/tests/skp_projection.rs alone, and its sha256 was the one noted before (c406ea07761ab8cb12e67f6eabc77faec5c8b40b092ebeefd20b8e5aa3ae93fa, copy w-09).
- **N2** (w-30-N2.diff, w-31-N2.log, rc 101). In `is_calendar_date_text` of engine/src/predicate.rs, `number(&bytes[0..4]),` (count 1) became `number(&bytes[usize::from(bytes[0] == b'-')..4]),`. Red: `one_table_of_date_texts_admitted_and_refused` alone, "1 of 73 rows answered otherwise:", the row `d >= DATE '-949-07-11'`, "got admitted". Every other test of the two files was green. predicate.rs has the same hash before and after the undo.

**Checks** (at A: w-23, w-24, w-25; at B: w-41, w-43, w-42)
- verify-mutation: rc 0 at both heads, "all 12 new test(s) have a recorded mutation naming them". It checks that a record exists and runs no mutation.
- verify-cites: rc 0 at both heads.
- verify-quotes: rc 0; 1 file scanned at A, 4 at B; 0 verbatim quotations checked; 14 ruling cites resolved at B.

**Lines, added plus removed**
- A: skp_projection.rs 32.
- B: KNOWN-LIMITATIONS.md 2, docs/09 2, admission_property_campaign.rs 2, date_filter.rs 4.
- Both against 8ba8e8ed3: 5 files, 42. The test files' part is 38 (32 and 6), to be added to the 1532 counted before.

**Holds and floor checks**
- Five shared holds, m-01 to m-05, each with MACHINE_HOLD and MACHINE_RELEASED. m-02, m-03 and m-04 show MACHINE_WAITING lines first.
- floor.sh printed both drives above the floor at the start, before and after each hold's command, and after the push.
- No log of mine passes 50 MB. Nothing was installed or removed.

**Departures and things noticed**
- My first edit script stopped on its own count guard, before any write: the anchor stood twice in the file. The second script (w-02) confines the edit to the one test.
- Both commit messages carry a `Claude-Session:` line beside the Co-Authored-By trailer, as the harness's attribution asks and the branch's commits do. Your template showed only the latter.
- The tool moved the first verify-cites run to the background despite the long time limit; I waited for its notice.
- Step 5's checks ran in full after both commits, verify-mutation twice.
- The full verify-quotes output at B was too long for the tool; I narrowed it on my own log and did not open the saved copy.
- Noticed, not changed: skp_projection.rs already holds comment cites into its own line numbers (the `ca3d7ae` one among them). verify-quotes lists them as showing unrelated lines today, and A's insertion shifts lines further.

**Self-check**
- Cross-module interfaces used as they are: `Catalog::get`, `Dataset::connections`, `ConnectionPool::active_leases`, all compiled and run by the test.
- Completion claims point to the logs above.
- No product line and no user-facing message changed.
- Each new row and the wait reaches its assertion, shown by N2 and MW.
- Model: Claude Sonnet 5.6, no override. No context handoff.

REPORT PATH: state/consults/gates/2026-12-26-dates-filtered-step-2-the-older-kernel-test-and-the-ruled-words-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as handed back, unchanged. The custodian compared by command the two commits and their lines by file, the head on the remote, the empty status, the result lines of the five runs of the test's file, of the kernel suite and of the three mutations, and the message of each red one: each as the report says.


