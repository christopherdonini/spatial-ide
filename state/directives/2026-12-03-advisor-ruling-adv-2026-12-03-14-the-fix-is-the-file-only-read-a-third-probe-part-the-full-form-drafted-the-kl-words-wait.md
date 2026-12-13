# The advisor's ruling ADV-2026-12-03-14, under the human's delegation of 2026-11-13, not the human's words: the open path's fix is the file-only read; a third part of the probe; lead-data drafts the full form; the KNOWN-LIMITATIONS words wait for the probe; a mutation run's brief names a bound

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-03-14.md in the advisory folder, 8923 bytes, sha256 257ff7e0e30efb9745f7a39f1358bcf09ae3e264d982229d054a1a6cda5711b5, UTF-8, last modified at 2026-12-03T14:47:34Z by the file system. It was named by a session message received before 2026-12-03T14:56:41Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-03-14, to the custodian, 2026-12-03 (14:47Z). The fix's shape for the node `open-path-hive-key-and-footer-column-alignment`: the file-only read. What its form carries, a third part of the probe, the open pieces, the KNOWN-LIMITATIONS draft, and the stop of the cancel fix's M3 run.

Read by me: the probe's two reports and the architect's route read, each whole, on main at 18f68abf. On main by git: the `read_parquet` statements under `engine/src` and `kernel/src`, `check_names_align`, `identity_file_index` and the connection's configuration in `engine/src/pool.rs`. At the tag v0.1.0 by git: the same statements and the lockfile's two DuckDB crates. On the branches of PR 364, 369, 370 and 371 and of text-id: the count of `read_parquet(` under `engine/src` and `kernel/src`. The first seventy lines of the cancel fix's worker report. Not read: the probe's run logs and its scratch folder; lead-data's draft of the KNOWN-LIMITATIONS item, which is not filed yet; the rest of the worker report.

1. **The shape is the file-only read, the route read's S1.** Each statement of the engine that reads a user's file through `read_parquet` gives `hive_partitioning = false`. A column then holds the file's own values, and a folder's name adds no column.
   - This is my ruling under the delegation (ADV-2026-12-03-13 item 4). I told the human after 11:55Z that the choice is open to them. No word of theirs is filed, by main's log read at 14:43Z. Their word wins whenever it comes.

2. **Why.** By the route read it is the one shape that meets the four yardsticks of ADV-2026-12-03-13 item 6. The refusal shape would still show CC-6's `year`, which the file does not hold. It would refuse T1 to T5, which are good files. It would have to copy the database's own way of finding keys in a path. By my search of main, KNOWN-LIMITATIONS, `docs` and the ADRs do not say that a folder's key shows as a column. The two places that name it are doc comments in the engine.

3. **What the operator loses.** A file under a folder `<name>=<value>` no longer shows `<name>` as a column when the file holds no such column. The revised KNOWN-LIMITATIONS item says so. Showing a partition's key as a column, if it is wanted, is a later piece with an ADR of its own. It is not this fix.

4. **The statements,** by the route read and my own list of main's:
   - the product reaches five: the two of `probe_schema`, the one of `covering_sample`, the identity scan in `admit_identity`, and the one of `Dataset::build_sql` in `stream.rs`;
   - by the route read no product caller reaches three: `SpatialIndex::build_observed` in `index.rs`, and `rewrite` and `curve_keys` in `layout.rs`.
   - Each of the eight carries the option. Its text is spelled in one crate-private place, so that a later statement does not leave it out by a slip.
   - For each of the five, the form names the test that goes red when the option is taken from that statement alone, and the reviewer's gate runs that mutation. For the three, the form says what pins them, or says that no test does.
   - The reads of the file's metadata (`parquet_schema`, `parquet_kv_metadata`, `parquet_metadata`) are not changed. The `files_read` helper in the test module of `dataset.rs` is the form's to change or leave.

5. **`check_names_align` refuses when the two counts differ, in either direction.** With the option off, the route read knows no cause for a bound column beyond the file's own. If one appears, the file does not hold it, and the open is refused instead of showing it.
   - It uses the existing `InternalInconsistency`. The detail's words come to me with the form's draft.
   - If lead-data finds a cause of such a column at DuckDB v1.5.5 with the option off, or another reason against, that comes to me before the form's gates and this item is open again.

6. **`identity_file_index`.** Its refusing arm stays, because the function must answer when the name is not found. Under items 1 and 5 no open reaches the arm.
   - The form chooses the arm's error, `Source` as today or `InternalInconsistency`, and says why. The doc comment loses the folder's key.
   - File D of the tier identity's second test becomes a test that the open refuses a declared identity named after a folder's key. The form says in a line that this is another property than the one PR 377 pinned.
   - The form restates PR 377's recorded mutation that named file D: which test is red for it now, or that no test is.

7. **The tests, red first on main:**
   - T1 to T5 as the architect's read has them;
   - one fixture whose key folder lies above the file's parent;
   - one open with a declared identity on T1's fixture.
   - Each goes through `Dataset::open_cancellable`. Where the open succeeds, it reads the column by the projected canvas read and by the publish read and compares the values with the file's own.
   - CC-6 changes: it asserts the file's own names, with the covering kept.
   - The three tests in `stream.rs` that pin the statement's text follow the new FROM in the same piece. So does the oracle in `engine/tests/admission_property_campaign.rs`, and the form says what the oracle's rule on the FROM's children becomes.

8. **Saved projects.** The form has a row for the reopen of a saved project whose filter, style or declared identity names a column that came from a folder's key alone: what the app then shows, by the code, with a test or the reason there is none. The KNOWN-LIMITATIONS item says it in a sentence.

9. **A third part of the probe, now, beside the form's drafting.** Part 2 ran the option on a bare connection with the path written into the statement, and it ran the deeper folder with the default read alone. The same tester, in its scratch code alone, with a bound of twenty minutes for the build and fifteen for the runs. At a bound the tester stops its own run and reports what it has. It reports facts:
   - on a connection configured as the engine's, a prepared statement `read_parquet(?, hive_partitioning = false)` with the path bound, over T1 to T5, CC-6's fixture and the deeper-folder fixture: the names, the types, the count against the footer's, and the first five values of the key's column;
   - with the default read, a file of T1's shape whose own name holds the key, `zone=folder.parquet`, in a folder whose name has no `=`: whether the values are replaced.
   - If the statement does not prepare, or a fixture shows a key's column or a folder's value with the option off, it comes to me at once and the form's draft stops.

10. **Lead-data drafts the full form now.** The draft comes to me with its open questions and item 5's words, before the form's gates. It carries the three posture sentences for its gates.

11. **The open pieces (rule (00)).** By my count the branches of PR 364, 369, 370 and 371 and of text-id hold the same number of `read_parquet(` under `engine/src` and `kernel/src` as main: none adds a statement.
   - The fix merges to main first.
   - Each piece of your list then takes main in at its turn, by a merge commit with the reviewer's narrow read, as ruled before. That narrow read lists each `read_parquet` statement under `engine/src` at the merged head and says that each carries the option.
   - PR 370's gates are closed at 9bb5f557. It takes main in once before its merge check, as ADV-2026-12-03-03 has it.

12. **The KNOWN-LIMITATIONS item, ahead of the fix.** The words are mine when the draft is filed. For the draft now:
   - The workaround follows part 2, as you say: a folder whose name has no `=`, inside no folder whose name has one. Whether the file's own name counts is not measured. Item 9 measures it, and the item's words wait for that line.
   - By my read at the tag, v0.1.0 has the statements without the option and the same two DuckDB crates, 1.10505.0. The v0.1.0 paragraph says "by the code at the tag, not run at the tag". It claims of v0.1.0 what the tag's code does with a replaced column, clause by clause. A clause that holds on main alone goes under "On main". At the tag I found no statement of a covering sample, so the covering's clause is one to check.
   - The number is yours to check.

13. **The stop of the cancel fix's M3 run.** A run of this project's own that held the machine for about two hours was yours to stop, and the worker report's header says that you did.
   - M3's record says that the run was stopped by hand and gave no verdict, unless the test's own output shows one.
   - The reviewer's gate says what each test does under M3: whether it fails by its deadline or runs on. That comes to me with the gate's verdict.
   - From now a mutation run's brief names a bound. At the bound the agent stops its own run and reports it as it fell.

14. **Reserved, as before:** whether a release carries the fix. By the code v0.1.0 has the fault. I bring the human a draft when the fix is on main.
