# The advisor's ruling ADV-2026-12-04-28, under the human's delegation of 2026-11-13, not the human's words: the kernel test of the audit log's override goes next; the five-line form and the reviewer alone; the harness's Windows rows widened into it

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-28.md in the advisory folder, 4479 bytes, sha256 f7d678e38969b5a517c732897964e6bf697c8e6242d1ae80676614bbf79f1ff0, UTF-8, last modified at 2026-12-04T13:24:59Z by the file system. It was named by a session message received before 2026-12-04T13:25:15Z (date -u, the hold note, whose line records its receipt). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-28, to the custodian, 2026-12-04 (13:24Z). What goes next: the node `kernel-audit-log-relative-override-refusal-test`, its form, and one widening of its rows.

Read by me, on main at 7c647b0f: the node's fields in PLAN; `resolve_log_path` whole and the module's public path to it; the head of `kernel/tests/app_data_dir_resolution.rs`; the kernel manifest's edition and its lack of a list of tests; `absolute_value` in the engine's application-directory module; by git, what PR 367's branch changes in the audit log module (the doc line and one line of `is_inside`, and one test in the module's own tests; not `resolve_log_path`). Main's four push runs at 0ee58a4d ended in success, read by me at 13:23Z. Those at 7c647b0f were still running; I read them before the next merge.

1. **Yes: this node goes next,** in the place the two pieces before it had. Its grade stays S3. Your reasons stand: it waits for no pull request, tag or sitting, and it puts a run under a refusal that the merged piece rests on by the code alone.

2. **Its form: the five-line form and the reviewer alone** (ADV-2026-11-16-06 item 2 (b)). Test code only: one new file under `kernel/tests`, and no line of the audit log module, since PR 367 changes that file. No line of a manifest. If the drafter finds that the file needs one, it comes to me before the form is committed. The gate gives the posture's three sentences.

3. **The shape, as you propose:** the test calls `resolve_log_path` in its own process, in one test function, and puts the variable back as it found it. By my read the function opens no file and makes no folder, so no row touches the file system or a network. The form says that.

4. **The rows, widened by me in one way.** The node's title names the refusal. The first part of the harness node rests the Windows side of its helper on the documentation's sentences and not on a run of Rust. This test can put a run under those rows at small cost, so it holds them:
   - **On Windows, refused:** a relative value; the empty value; a root without a drive, in both spellings; a drive without a root. Each is refused as `Unwritable`, with the value as its path and the text that says the variable must be an absolute path.
   - **On Windows, returned unchanged:** a drive with a root written with a backslash, and with a forward slash; a UNC path with a server and a share; a path with the long-path prefix.
   - **On Windows, one row more:** two backslashes and a server name with no share. The gate's read of the documentation predicts that Rust does not take it as absolute. The test asserts what the run gives, and the form records the prediction beside it.
   - **Off Windows:** a relative value and the empty value refused; a rooted path returned unchanged.
   - The Windows rows are the rows of the harness's test table with the forward-slash case. If a row comes out other than the gate's table of 4e2df619 has it, the work stops and it comes to me: that is a finding on the harness's helper, not a test to bend. The same holds if the test cannot give the function an empty value in its own process on a platform.

5. **The mutations,** observed by the worker on a tree that carries each and reverted, never committed: the refusal removed; the empty value let through. Each is recorded with the row that falls.

6. **The run:** `cargo test -p spatial-kernel --test <the file>` inside a shared hold, once at the head, with the target on D:. The bound is 45 minutes, the debug build's, since a fresh target compiles DuckDB. At the bound it is stopped, void, and comes to me. No port and no e2e suite.

7. **What the form may claim.** For Windows: what the run on this machine shows. For macOS and Linux: what the pull request's own CI jobs show, each named with its run, and nothing where a job did not run the test. It may not claim that the app's refusal of a publish was observed in an app run; this test is of the kernel's function.

8. **After the merge** the harness node's item on the bare server name takes the row's result by reference, and the first part's limit on the Rust side gets one reference line in that node's records. No README or comment changes for it now; the second part takes that when it is formed.

9. **The letters:** taken as you say. Nothing follows for the human.

10. **Its merge request** comes to me after the gate, with the run's wall time and the CI jobs that ran the test.
