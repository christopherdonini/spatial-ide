Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-19. On the NaN containment: my ruling under the form's §3 on R6's figures for the first stream, and my words for `KNOWN-LIMITATIONS.md` and for ADR-021's Note, which the form orders before the build gates. No run and no change is owed. None of this is the human's words.

Read by me: the tester's second report as filed on main at 4444d0b3eca6c3c0b6ec20ad811fa00d73a35044, whole; the form on main, which equals the form with five amendments plus Amendment 6 by my comparison, its §2.10 and §7, §6's part on R6, and the parts of §3, §4 and §11 on the cost, the tests and the words; the build worker's second report as filed, its first lines and its section on R1 to R5; on the branch at fee324647226dbed50842f8eda3c240c824073bb, the row tests' file, its filters, its cases and its tests T2 and T7, and the names and call sites of the fix's new items in the two engine sources; the names of the files changed from that commit to b931653c20e03d6d8fad308c03ab59f497dd28cc, two; `KNOWN-LIMITATIONS.md` on main, items 90 and 105 whole and every other line that names NaN or a floating-point number; ADR-021 on main, decisions 3, 4 and 6, the Consequences' sentence on replay and the last two Notes; in the deciding probe's report, the statistics lines of its file from DuckDB's COPY. Not read: the harness; the fix's code beyond those names; the run's logs; the rest of the two reports named in part.

**Part A. R6.**

1. **R6 is the second series, and its report is taken as filed.** The machine was alone by the tester's status readings, and no records gate ran, by your account. The rows delivered equal the independent counts in every stream.

2. **No further run and no change is owed before the merge.** At the reference size, the first stream after an open, which pays the check, gave its first batch about 9.5 ms later than a later stream at the median on the file with no NaN (71966 against 62423 µs), and about 10.4 ms later on the file that holds NaN (115225 against 104845 µs). The traced span was about 8 ms on a first stream and under 1 ms on a later one, in both files. That is inside the spread of the first batch itself. The two files are not compared with each other: they differ in size, filter and rows, and the cost of the whole-file read is the cost run's finding, not R6's.

3. **What R6 does not show stays declared,** as the form's §3 and §5 have it: a file larger than the reference file; first streams cancelled before the check completes; several first streams at once; the map. The accepted risk of §3 stands as accepted. One lead node is added, S3, no slot: the NaN check's cost on a larger file and under pans, to be read before any run is proposed for it.

**Part B. The words.** They go into the piece's branch by a worker, by script from these fences as filed, nothing typed, in one commit of words only.

4. **Item 105 is rewritten.** Its three lines on main, the last three of the file, are replaced by these three (3 lines, 5118 bytes, sha256 d1633a7f9447a20e80b5cb5dff84120941d95742c6fd01835f27c303e3aad4a5):

````text
105. **A filter on a column of floating-point numbers that holds NaN counts NaN as larger than every number, and each area then reads the whole file. The v0.2 branch and v0.1.0 do not have this change: there the same filter can return the wrong rows, with no message.**
    A column of 64-bit or 32-bit floating-point numbers can hold NaN, a value that is not a number; for a 64-bit column the Feature tab and the Table show it as `NaN`. On `main`, when a filter names such a column and that column holds NaN in the open file, the engine has DuckDB decide the filter row by row, and DuckDB orders NaN above every number and equal to itself. So `f > 0` and `f > 1e200` keep every NaN row, `f < 0` and `NOT (f > 0)` keep none, and `f <> 1` keeps every one, whichever part of the file a row is stored in. This is DuckDB's rule, not the usual rule for floating-point numbers, under which `f > 0` keeps no NaN row. The price is in reading: for such a filter each area the map loads reads every row of the file, where it otherwise reads only the rows whose stored box meets the area, so a large file can draw more slowly under it; the app was not timed on such a file. A filter on a floating-point column that holds no NaN in the open file is decided as before. To find out, the first filter that names a floating-point column after a file is opened reads that column, the whole of it where it holds no NaN, before its first rows come. This is shown by tests of the engine, two of them through the kernel's query, on files written by the arrow-rs writer and on one written by DuckDB, with `>`, `>=`, `<`, `<=`, `=`, `<>`, `NOT`, a range, a list and a comparison of two columns, with infinite values, with an area that holds every row, an area that holds part of them and a row limit; the app was not run on such a file. Before this change on `main`, and still on the v0.2 branch, the same filter could keep the NaN rows of one part of a file and leave out those of another, with no message: in a file of two groups of rows, `f > 0` left out the NaN row of the group whose largest stored value is below 0 and kept the NaN row of the group whose largest stored value is above 0. The engine built from v0.1.0's source gave those rows too for a 64-bit column, and refused every filter on a 32-bit column. No released installer was run. The change is in no release.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-19-38 for the merge of the piece nan-rows-returned-by-a-greater-than-filter-on-a-float-column (governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md); it replaces the item's words of ADV-2026-12-19-08, ADV-2026-12-19-09, ADV-2026-12-19-12 and ADV-2026-12-19-13, which described main before that piece. Evidence for main after the piece: its tests, engine/tests/nan_filter_rows.rs (the rows under each filter, on files of one to six groups, a 32-bit column, a column with no NaN and a file written by DuckDB's COPY), kernel/tests/nan_filter_rows_skp.rs (two tests through the kernel's viewport_query) and the unit tests beside the code in engine/src/stream.rs; the deciding probe, state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md; the cost run, state/consults/2026-12-19-nan-containment-cost-run-tester-report.md, for the whole-file read; the measured run R6 in kernel/RESULTS.md, which times one area query on the engine's own stream and no app. Where the code does it, by symbol, as read on the piece's branch at fee324647226dbed50842f8eda3c240c824073bb: in engine/src/stream.rs, Dataset::float_filter, and prepare_float_filter, which produce calls, with check_nan (a SELECT with isnan and LIMIT 1), FLOAT_FILTER_SET (disabled_optimizers with filter_pushdown and statistics_propagation) and FLOAT_FILTER_RESET; in engine/src/dataset.rs, Dataset::nan_facts, which keeps what a check found for as long as the file is open. Evidence for main before the piece, for release/v0.2 and for v0.1.0: state/consults/2026-12-19-nan-row-group-statistics-probe-tester-report.md (main at c9f2e3544fbc501473f7590e623cbde5ff2d41b1, files S1, S2 and S3), state/consults/2026-12-19-nan-row-group-statistics-probe-release-v0-2-tester-report.md (release/v0.2 at 23730b73d63f448380cf5ee03deb9edd7febb505) and state/consults/2026-12-19-nan-row-group-statistics-probe-v0-1-0-tag-polygons-tester-report.md (the v0.1.0 tag, polygon files; each filter on the Float32 column refused at admission). Not covered: 16-bit floats; what a 32-bit NaN shows as; the app, the map and the Table's Filtered scope on such a file; how long the map takes under such a filter, and how long the first read of a column takes on a file larger than R6's; a file whose stored statistics are wrong in another way than leaving NaN out, of which the piece promises nothing; a stream whose reset of the setting fails, which no test reaches and which then also runs a filter on a column with no NaN under the setting (the form's Amendment 2, item 5); whether anything in the window says which rule a filter follows. -->
````

5. **Item 90 takes one sentence in its body and one in its comment.** In the body, straight after this sentence, which stands once in the file:

````text
A feature with a stored value that is not a number can be left out of an area it lies in, and can be read for an area it does not meet.
````

   this is inserted, with its leading space (1 line, 209 bytes with the final newline, which is not inserted; sha256 30a48f9a0081fcc3a6ba6c7e5a9193e7c5bd0829376dafe76ba207798cbc5398):

````text
 Under a filter that item 105 says is decided row by row, the area's comparisons are decided row by row as well, so such a feature can be read for other areas than without that filter; no run has shown which.
````

   In the comment, straight after these words, which stand once in the file, and before the comment's closing mark:

````text
whether v0.1.0 does the same was not read.
````

   this is inserted, with its leading space (1 line, 319 bytes with the final newline, which is not inserted; sha256 24a08e165ede6a31ce44bb119e2744597c7ce013fabfe99621c9bf324a1a2413):

````text
 The sentence on a filter that item 105 says is decided row by row is the advisor's, ruled in ADV-2026-12-19-38 for the merge of the piece nan-rows-returned-by-a-greater-than-filter-on-a-float-column, from that piece's form, section 2.10, its item 90 fact; no file with such a stored value was run under such a filter.
````

   That is ten changed lines of `KNOWN-LIMITATIONS.md`, inside its ceiling of 12. No item is added and no number changes.

6. **ADR-021's Note.** These eight lines are appended at the end of the file, the first of them blank (8 lines, 2285 bytes, sha256 799b3e7dfe40dee1dabddf23a73b0269ca31559890099fab7d045237621e377a). Nothing above them changes.

````text

## Note 2026-12-19 — a filter that names a float column holding NaN is decided row by row

*Appended under the advisor's ruling ADV-2026-12-19-38, under the human's delegation of 2026-11-13, not the human's words. The text above is unchanged, the Status line and the earlier Notes included. Implementation: `governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md`.*

1. **The scope and the rows.** A stream statement whose admitted filter names a `Float32` or `Float64` column that holds NaN in the open file runs with two of DuckDB's optimizers turned off, `filter_pushdown` and `statistics_propagation`, set before the statement and undone after it, on the bundled DuckDB (libduckdb-sys 1.10505.0, v1.5.5). Its rows follow DuckDB's ordering, in which NaN is above every number and equal to NaN, not the IEEE rule. So a saved filter on such a column can return other rows than it did before this Note, from the same text. An upgrade of DuckDB reads the two names and `isnan` again.
2. **What is unchanged.** Decision 3: this is not a second dialect. What `duckdb-expr/0` means is not changed; DuckDB's own evaluation of it is made to hold where its shortcuts from a file's statistics contradicted it. Decisions 4 and 6: the predicate's text and the composed WHERE string are untouched, and admission is not touched. A float column that holds no NaN in the open file keeps its plan; the first stream that names it reads the column once to find that out. The one case apart, which no test reaches, is a stream whose reset of the setting fails.
3. **The cost, and why.** Such a statement reads the whole file for each area; no `docs/08` claim is made for it. The arrow-rs writer's statistics leave NaN out of a row group's smallest and largest values; DuckDB's own `COPY` wrote neither for the float column. Before this Note, on a file whose statistics leave NaN out, the rows of a filter on such a column depended on those stored values and not on the text and the rows alone, so the Consequences' words "fully replayable from its own predicate text" did not hold for it. Evidence: `state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md` and `state/consults/2026-12-19-nan-containment-cost-run-tester-report.md`.
````

7. **If the merge is not made on 2026-12-19 (UTC), the Note's date stays.** It is the date of the words, as the earlier Notes of mine have theirs.

**Part C. The build gates.**

8. **They go now,** after the words' commit: the reviewer and the architect, on the branch's head then. The reviewer's brief holds, in plain form, the three questions of ADV-2026-12-19-34 item 4, the worker's and the tester's departures as findings, and one more question: the comment above T7 in the row tests' file says that DuckDB's writer keeps NaN in its statistics, while the form's D-14 and the deciding probe's own lines say that DuckDB's COPY wrote no smallest or largest value for the float column. The reviewer says which holds. If the comment is wrong, its correction is words only.

9. **Both gates read my words against the code and the tests,** clause by clause, as they read any ruled wording, and say of each sentence of item 105, of item 90's two and of the Note whether it holds at the head. A clause that is untrue, or that a gate cannot say, comes to me before the merge request. Each gate gives the three posture sentences.

Work this ruling orders: one commit of words on the piece's branch (items 4 to 6), by script from the fences; one lead node, S3, no slot (item 3); both build gates on the head after that commit, with the reviewer's brief as item 8 has it; then the merge request to me.
