Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-20-15, to the custodian, 2026-12-20 (14:38Z). Item 90 (node `item-90-area-comparisons-a-row-whose-stored-box-holds-nan`): the two build gates' findings, my corrected clause, draft ADV-2026-12-20-11 item 3, the worker's and the tester's words, and the route to the pull request.

Read by me: both build-gate reports, whole, from main (the architect's, 30866 bytes as filed; the reviewer's, 48508 bytes as filed, its two scripts included); ADV-2026-12-20-14 as filed, which holds my bytes. At the branch's head e70f4ef32307f608c7cefd01faa2b5e866ac35e0: `prepare_float_filter` and its doc, whole; the doc of `Dataset::float_filter`; `produce` from its first mark to its `SQL_PREPARED` mark; the module doc of engine/tests/nan_box_area_rows.rs and, by search, every call of `open_file` in it; by search, the manifest assertions of kernel/tests/nan_box_area_rows_skp.rs; the first seven lines of the harness and the first lines of its two siblings; by script, the first three lines of every .rs file under kernel/tests and engine/tests, of which the harness alone has no licence header; by script, that each old text named below occurs once in its file. On main: the template's rule "Quote by reference" with what rounds 14 and 15 add to it, and its amendment classes 1 to 3; the form's section 3, change 3, and its Amendment 7. The entry in kernel/RESULTS.md I read whole for ADV-2026-12-20-14. Not read: the gates' run files and logs; the words worker's report; the second span check, which I read at the merge check. I ran no build and no test.

1. **Both gates are taken.** PASS WITH NOTES from each at e70f4ef32307f608c7cefd01faa2b5e866ac35e0, with no correctness finding and no blocking finding. Each says of posture (a), (b) and (c), in so many words, that the piece changes nothing, so the piece does not go to the human on posture. ADV-2026-12-20-12 item 4 did not fire. The documentation findings are answered below, one by one; nothing else is open on the gates.

2. **Fence B (the architect's D2, the reviewer's Doc-1). The gates are right.** K3 reads its manifest for the operation's kind only; a Whole dataset export has no extent. Fence B2 replaces fence B's line whole, in the same place. It takes the gates' words for the clause, and its opening says that one clause of the comment was corrected here. Nothing else of KNOWN-LIMITATIONS changes.

Fence B2 (1 line, 2509 bytes, sha256 6098ee2e70cfd2e96bcd9e008f7c0c4499a2e5ba4e1036b5d289550d86b08cd7):

```text
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-20-14, with one clause of this comment corrected in ADV-2026-12-20-15, for the merge of the piece item-90-area-comparisons-a-row-whose-stored-box-holds-nan (governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md): the three sentences that follow the sentence on a box the wrong way round, the sentence on a filter that item 105 says is decided row by row, the clause on which files were exported, and the four sentences from "Before this change" to "in no release". The comment above stands for the item's other sentences and for `main` before this piece. Evidence: the piece's tests, engine/tests/nan_box_area_rows.rs (E1 to E9; E3 for a stored largest value with no filter, E5 for both kinds under a filter on a column that holds NaN) and kernel/tests/nan_box_area_rows_skp.rs (K1 and K4 through the kernel's viewport_query, K2 and K5 through publish_unguarded with a Current view's query, K3 with the Whole dataset's; K2's and K5's manifests read for their operation and extent, K3's for its operation), and, for the setting itself, the unit tests beside the code in engine/src/stream.rs; the trial run on `main` before the piece, state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md, for what was read before the change and for the plans DuckDB printed with and without the setting. Where the code does it, by symbol, in engine/src/stream.rs: AREA_SETTING_SET, the area field of FloatFilter, set by Dataset::float_filter, and prepare_float_filter. The change in what an export of the Current view carries was put to the human as the advisor's draft ADV-2026-12-20-11 (state/consults/2026-12-20-advisor-draft-adv-2026-12-20-11-for-the-humans-approval-item-90s-change-to-what-a-current-view-export-carries-not-the-humans-words.md), and the piece does not merge without the human's approval of it. Not covered: files written by other programs; a file of more than four groups of rows; a stored value that is infinite; the app, publish-bundle and slice-host, none of them run on such a file; the v0.2 branch and v0.1.0, since the trial run and the tests ran on `main` only; a stored largest value that is not a number in an area the feature lies in; a stream whose second setting, made after a check finds no NaN in a filter's column, fails, which then runs under both of item 105's names with no message and which no test reaches. -->
```

3. **Draft ADV-2026-12-20-11, item 3 (the reviewer's Doc-7; the architect holds the sentence).** No new draft, and the draft as put stays the one question.
   - The sentence is mine, so I do not rule it true against the reviewer. I record both readings. Read as the whole manifest, "the same record" is untrue: the row count, the bundle's hash and the bounds can differ, as the reviewer reads the manifest's members. Read as the manifest's record of the operation, its kind and its extent, it holds, and that is how the form's section 3, change 3, uses the word.
   - The reviewer's own words for it are what KNOWN-LIMITATIONS item 90 says in fence A: the records of the two bundles name the same operation and the same extent.
   - The human has not answered. I add the reviewer's reading to the question's page, once, with no notification, so that their yes is given with it in front of them. If they want the sentence changed, they say so in their own words, and their message wins.
   - Item 4's "since the fix is not yet built" is true at its date, as both gates say, and stays.
   - Nobody reminds the human, and nobody else puts anything to them.

4. **`produce`'s comment above its call of `prepare_float_filter` (D3 and Doc-3).** Both gates' words are true of the code. The architect's are whole lines, so they are taken: fence P replaces the three comment lines that begin "The float-filter setting and, where they are made".

Fence P (4 lines, 382 bytes, sha256 c655d6ca846bd87cbe0a7bdcd06e5595311809be2944dedbab8ccce33876b20b):

```text
    // The float-filter setting and, where they are made, the NaN check and the RESET, when the
    // filter names a float column not known to hold no NaN (section 2.4), with `AREA_SETTING_SET`
    // in place of the RESET when the statement carries an area; `AREA_SETTING_SET` alone when the
    // statement carries an area and no such column is named; nothing at all otherwise.
```

5. **The doc of `Dataset::float_filter` (Doc-2).** The reviewer's words, wrapped to the file's width: fence Q replaces the one line that begins with the words "(`q.bbox` is `Some`)". My clause check: `FLOAT_FILTER_SET` names `statistics_propagation` too; where a named column holds NaN the check leaves that setting in force; where `AREA_SETTING_SET` fails after the check, the result is dropped and the two names stay.

Fence Q (3 lines, 253 bytes, sha256 2709f24f85a902476857f171bd5bef579efabd520255ee42215d08d3ad02bfd0):

```text
    /// (`q.bbox` is `Some`), so that a statement with an area also runs with
    /// `statistics_propagation` off: under `AREA_SETTING_SET`, or under `FLOAT_FILTER_SET` where a
    /// named float column holds NaN or the setting after the check fails.
```

6. **The module doc of engine/tests/nan_box_area_rows.rs (Doc-6).** The reviewer's words: fence R replaces the one line that begins "producer, on one open dataset per test". Every dataset in that file is opened by `open_file`, once per file written, and E9 writes one file for each axis.

Fence R (2 lines, 130 bytes, sha256 7445f0bb08f8ef4a1e3a866993d90306603301e53aa19acca58a2b97303f4938):

```text
//! producer, on one open dataset per file written (`open_file`), so a later stream on that file
//! runs on a reused connection.
```

7. **The harness's licence header (Doc-5).** It is added: the first three lines of kernel/tests/nan_box_area_rows_skp.rs at the head, byte for byte, placed above the harness's first line, checked by a script that compares bytes. The gap is not left recorded instead: every other test file of the engine and the kernel carries the header. No third machine turn is run for it. The header changes no compiled line, and the entry names the bytes that ran by their commit (item 8). Amendment 8 records it: fence M is appended at the form's end on main, byte for byte, in a commit of its own, before the corrections start. It opens no gate; the reviewer's narrow read of item 9 reads it.

Fence M (6 lines, 1146 bytes, sha256 62cdba3c8ed30d047988b4317ea9e989b527b51188556273783a43c26c00dc14):

```text
### Amendment 8

Made after the piece's results and both build gates were seen (class 1), and before the corrections those gates ask for. It edits no prediction, no ceiling and no word of §6, and it invalidates no result. The ruling is the advisor's (ADV-2026-12-20-15); it is not the human's.

1. What it records. §6 has the harness built on both builds as "the same file byte for byte", and Amendment 7 item 2 gives the second turn's reason as figures "of the harness the branch holds, byte for byte". Both hold for the bytes R6 ran, which commit fafe33bc5cdc234b05f156f4b24d93457fc515e7 holds (sha256 0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446). From the corrections on, the branch's harness differs from those bytes by its licence header: the three lines its sibling kernel/tests/nan_box_area_rows_skp.rs begins with, two comment lines and an empty one, which the reviewer's build gate found missing (its Doc-5).
2. Why no third turn is run. The header changes no line that is compiled, and kernel/RESULTS.md names the harness that ran by that commit and that sha256, so the entry says of which bytes its figures are.
```

8. **The R6 entry in kernel/RESULTS.md (D1 and Doc-4).** The architect's reading of the template's rule is taken: a passage is referenced, and reproduced only as that rule has it, so the entry cites its two passages and reproduces neither. Three replacements, each of a text that occurs once:
   - In the entry's first paragraph, the sentence that begins "Harness:" and ends "in both builds." is replaced by fence S0's sentence. The words are mine.
   - The line that begins "docs/08's first-pixels line", the empty line after it and the quoted line after that are replaced by fence S1's one line. The words are mine; the empty line that follows the quoted line stays.
   - The line that begins "The form's section 2.4", the empty line after it and the quoted line after that are replaced by fence S2's one line. The words are the architect's, and they carry the reading the reviewer's Doc-4 asks for.

Fence S0 (1 line, 308 bytes, sha256 d0c7192edf295cd96d6d6efb39c2f37a4de739c03dd80afadb1f6ac9e3c7fb9b):

```text
Harness: `kernel/tests/nan_box_area_cost.rs` as commit `fafe33bc5cdc234b05f156f4b24d93457fc515e7` holds it, sha256 `0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446` after formatting, the same bytes in both builds; the file's licence header was added after the run and is not in those bytes.
```

Fence S1 (1 line, 243 bytes, sha256 a2908e8b59181bc049647dc6f14084caf2e30c008a934cf03d44ebc70c2600a9):

```text
These figures are set beside docs/08's first-pixels line (docs/08_Testing.md, section "Performance budgets", its first-pixels bullet; in paraphrase: first pixels in under 100 ms after the query starts), which is cited here and not reproduced.
```

Fence S2 (1 line, 363 bytes, sha256 3c3ef972910b8b5b8b2ae765b9a56cb02db9177819326d326d45c6237e9093db):

```text
The form's section 2.4, its second sentence as its Amendment 2 item 8 reads it (paraphrase): the area's SET runs after the `PRODUCER_STARTED` mark and before `SQL_PREPARED`, inside `SPAN_STATEMENT_PREPARE`, for every stream with an area under which `AREA_SETTING_SET` runs, case (c) and case (d) at step 4; both R6 measures carry an area and no filter, case (c).
```

9. **The route.** As you propose, with one change.
   - Amendment 8 on main first (item 7).
   - One corrections worker on the branch, two commits: the first holds fence B2 alone; the second holds items 4 to 8. A script compares each replacement with this ruling as filed, byte for byte, and shows that nothing else changed. Then the format check and the cite check. No build and no test run: only comment, doc and record lines change, and CI builds at the pull request. Every ceiling of section 7 still holds; the script prints the numstat.
   - Then the reviewer's narrow read of the corrections' difference, and nothing wider. I ask for it because the opening clause of fence B2, fences S0, S1 and M, and the wrapping of fences Q and R are my words and not a gate's. It checks the difference against this ruling byte for byte, clause-checks those words, and checks that the header is the sibling's three lines and that no compiled line changed. No architect read.
   - Then the pull request, as a draft, its body naming the CI run of the frontends/shell/src-tauri Rust tests (the reviewer's Ev-1) and listing the words applied.
   - The merge waits for the human's "approved ADV-2026-12-20-11" in `state/directives/`. Nothing else of the piece waits for them.

10. **Notes taken, nothing owed for them:** the reviewer's Ev-2 and Ev-3; the architect's and the reviewer's notes that ask no change; the span check's new hit, which is the piece's own branch; your brief fault on where `PublishScope::to_query` lives.

Work this ruling orders: none that the plan does not already hold. On node item-90-area-comparisons-a-row-whose-stored-box-holds-nan: Amendment 8 on main, one corrections worker on the piece's branch, and the reviewer's narrow read of the corrections.
