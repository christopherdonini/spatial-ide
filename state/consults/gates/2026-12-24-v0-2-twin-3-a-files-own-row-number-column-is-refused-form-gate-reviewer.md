VERDICT: PASS WITH NOTES — v0.2 twin 3, form gate, reviewer: blocking 1; corrections 14; rows of 2.2a right 12 of 15, a place missed 1; ways round the check 0; wrong versions the tests let through 1; mutation sets right 12 of 14; probe cases right 11 of 11; clauses untrue 4; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-1.md (sha256 211bdaab3c306c8c4f737b14e014f47ee6ff223f3384fdbb2071c275a4330584, 34927 bytes) against release/v0.2 at 514f9e11.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-3-a-files-own-row-number-column-is-refused-form-gate-reviewer.md

**Every test or mutation outcome below is a PREDICTION from reading. I ran no build and no test.** "Paraphrase" is meant wherever there are no quotation marks.

## What blocks (one finding, five pairs, words only)

**B1 (Correctness, untrue words for the user). The form treats v0.2.0 as a released build that has the fault. It is neither tagged nor released, and it takes this twin before its tag.**
- `git ls-remote --tags origin` for v0 tags gives v0.1.0 alone. The list of releases gives v0.1.0 alone.
- ADV-2026-12-23-37 item 1 puts the five repairs on `release/v0.2`. Item 2 has the human tag afterwards.
- If the human tags without this twin, the words are not on the branch at all. So in either case no v0.2.0 carries both the fault and these words.
- On that branch `KNOWN-LIMITATIONS.md` says it is cut for v0.2.0. The user of v0.2.0 would read four untrue things:
  1. Item 106's last sentence: that the v0.2.0 build opens such a file with wrong ids.
  2. Item 3's added sentence: that builds after v0.2.0 refuse it. v0.2.0 itself refuses it.
  3. `README.md`, left unchanged as staying true. It lists what v0.2.0 does, "and so does a file with no `id` column", with no exception.
  4. The pull request's body: that v0.2.0 as released has the fault, and that such a file opened in v0.2.0.
- Ordinary reading and use reach the first three. Exact words are in R1 to R5; R6 and R7 follow from R4. None of the replaced sentences is the human's wording; they are the architect's proposals.

| Replacement clause | Checked against |
|---|---|
| R3: does not open this way, it is refused, in capitals or not | the no-field arm of `admit_identity`; `case_matches` uses `eq_ignore_ascii_case`; O1, O2 |
| R4: unless it has a column of its own named so | the same; O1 to O3 |
| R2: v0.1.0 refused a file with no `id` and no declared column | item 3's paragraph on v0.2.0: such a file "opens instead of being refused" |
| R5: the branch has the fault until this twin | a reading; R1, R4 and R5 of the form are its first runs |

The design does not change. The form can be committed with the pairs.

## Topic 1. The commits
- All six commits of the piece are placed.
- None of the seven later commits corrects a line of the piece's product code, tests or words.
- I compared b47de7625 with 971257859. These are the same in both: `own_row_number_column`, `row_position_not_readable`, the no-field arm, the guarded `Display` arm, `identity.rs`, both new test files, the fixture, ADR-016's note and item 106.
- 9f8549bf3 adds `names_in_file` beside them. 74b97b361 and 8ae6d5e8c change other doc comments of `error.rs`.
- R8 puts the result into §0.3.

## Topic 2. The wire
- **The branch.** `IdentityUnusable` has `column`, `detail` and `candidate_columns`. The kernel maps it in one exhaustive match (`kernel/src/skp.rs`), with the message taken from `Display`.
- **Way 1 is honest under `skp/0.14`, also for a client that is not the shell.** SKP-V0 §5 promises that the code is the variant's name, the fields are the variant's own and the message is `Display`. All three stay true. The document names no closed set of details.
- **Can another detail reach the new arm? No.** A declared name goes into `column`, never into `detail`. Every other detail is written by the engine: no such column, U+0000, the type, a negative value, repeated values. A stored project supplies a column name only.
- **Equality with the same builder is sound.** I found no plainer way that adds nothing to the wire. A test on the column's name would be wrong (topic 5).
- **What the user sees.** The code `engine.identity_unusable`. Then: "refused: the file holds a column of its own named `file_row_number`, and a read of `file_row_number` returns that column in place of the row position, so the file cannot be identified by row position". Then the fields `candidate_columns`, `column` and `detail`, so S-1 stands twice. Then the declaration form.
- **Not blocking, for the advisor.** Where behaviour or a message changed under an unchanged literal, the document has recorded it by a dated note in §8 or §9.5 (2026-10-09, 2026-10-26, 2026-11-14, 2026-12-18). D7 says no line changes, which departs from that practice.

## Topic 3. The table 2.2a

| Row | Result |
|---|---|
| D1 | right: one `admit_identity`, called once, in `open_inner` |
| D2 | right |
| D3 | right: `case_matches` is the same; main's `NameNode` has one more member |
| D4 | right: `read_parquet_file_only` is the same text on both sides |
| D5, D6 | right |
| D7 | right that no sentence becomes untrue; see topic 2 for the note |
| D8 | right |
| D9 | right: a refused reopen shows the engine-refusal notice and no form; no command recovers |
| D10 | right, and stronger: `candidate_identity_columns` is the same text on both sides |
| D11 | "holds" is right; **the cell on main is wrong**. Main has `identity_file_index`, which refuses a session-ordinal source. The branch has neither, nor that test (R9) |
| D12 | right |
| D13 | **`README.md` is missing** (R7) |
| D14 | **incomplete**: main also has Amendment 2 and the Note 2026-11-23 (R10) |
| D15 | right: `kernel/src/publish/mod.rs` refuses the session tier; `publish-bundle` uses `Dataset::open` |

- **A sixteenth place: the stored index and row-group files.** They are keyed by the file's hash and `source_column()`. The session tier and a declared `file_row_number` give the same key. It holds without a line: for such a file both tiers read the same column's values, and no session-tier open of it is left.
- **Ways to an open:** `Catalog`'s two openers, `SkpHost::open_dataset`, the project reopen, `publish-bundle`, and the tests' helpers. All reach `open_inner`. **No way goes round the check.**

## Topic 4. The order in `admit_identity` (branch, with the twin)

| File | Outcome |
|---|---|
| a repeating `id` beside the column | refused for `id`: "10 rows carry only …" |
| a declared column that is absent | "the file has no such column" |
| a declared column that is present | its own checks |
| a partitioned folder | `engine.identity_ordinal_partitioned_unsupported`, before any read |
| this column declared | its own checks; opens if it passes |
| a declared name in another case | "the file has no such column" |
| two columns that differ in case | the new refusal, naming the first; candidates `file_row_number`, `FILE_ROW_NUMBER_1` |
| the column nested in a struct | opens on the session tier |

`ID` in capitals with no `id` counts as no `id`.

## Topic 5. Tests and mutations
- **Every test can be written on the branch, and each reaches its assertion.** Present there: `SkpHost::new` with four arguments, `session_end_channel`, `StreamRegistry`, `watch_support::no_watch_arm`, `write_hostile_names`, `ViewportQuery::all`, `next_into`, `set_max_row_group_row_count`, `formatRefusal`, `formFamilyForCode`, `splitCandidateColumns`. W1 needs new imports.
- **U1:** what it needs is there, `run_identity_scan` for M15 included. Its nodes have two members, and it passes five arguments and the name tree.
- **Existing tests:** none opens a file with its own such column. `renderTruth.test.ts` picks up request fixtures only, so the new error fixture does not touch it.
- **One wrong version passes all twelve tests:** a `Display` arm chosen by the column's name and not by the detail. A declared `file_row_number` holding sevens would then lose the general sentence. O6 checks `detail` only. R11 adds one assertion.
- **Mutations, as predicted:**

| Id | Set |
|---|---|
| M1, M4, M5, M6, M7, M11, M15, M16, M17, M19, M21, N1 | right |
| M2 | also U1, whose column is `File_Row_Number` (R12) |
| N2 | also U1, for the same reason (R13) |

The form records another red and does not stop on it, so these two do not block.

## Topic 6. The runs
- **R1:** the predicted sets are right.
- **R4 compiles, as predicted.** Every engine function and constant the probe calls is on the branch with the same shape, and duckdb, arrow and parquet are the same versions. `set_max_row_group_size` may give a deprecation warning, which is not a stop.

| Case | Form's row on the branch |
|---|---|
| F0, F8 | right |
| F1, F3 | right |
| F2, F7 | right: 9 down to 0 |
| F4, F5, F6 | right: Utf8, a negative value, a null; no batch |
| APP, A2 | right: 4096 rows, 1 distinct id |
| DuckDB's own option | right for the files named. F3 is left out; main's lines show the same binder error there, in both spellings (R14) |

- **R5.** `formFamilyForCode` and `RefusalBlock` give what the form says. A2's only integer column is `file_row_number`, so the list holds it alone. The `openPath` hook is on the branch. A1 and A2 declare no `covering.bbox`; by item 101 the first look still brings all 4096 rows, and refusals of the map's other requests in the Console are expected on both sides.
- **R6.** The three commands exist. Their fixtures are read by fixed paths under the main checkout's `target/fixtures/manual-walkthrough`, not under the worktree. The admission suite also needs `slow-filter-scan.parquet`, and the selection suite `filter-zoned.parquet`. None opens such a file.
- **The stops** are each reachable and decidable. In R5's fallback "far fewer" stays a judgement; the report has to say so, as the form orders.

## Topic 7. The words

| Words | Result |
|---|---|
| ADR-016: heading, italic line, paragraph 1, last sentence of paragraph 2 | true on the branch |
| Item 106: exception, any case, any value, asks to declare | true |
| "of an integer type that item 3 admits" | **right.** The list offers 64-bit columns alone, but the form's typed-name field and `admit_column_type` take all eight widths |
| negative, missing or repeated | true: a null is refused through the distinct count |
| no column serves, no open; reopen without a form | true |
| Item 106's last sentence | **untrue** (R1) |
| Item 3's added sentence | **untrue** (R3) |
| QUICKSTART's exception | true |
| `README.md` "stays true" | **untrue** (R4) |
| the pull request's two bullets | **untrue** (R5) |
| `engine/README.md`, main's sentence and the pointers | true |

- Items 3, 43, 85 and 101 stay true, and so do the walkthrough's rows on files with no `id`, by search of their fixtures.
- **Where item 106 stands:** after item 103's comment line, a blank line, one comment line at column 0 in the file's form ("so that item … starts its own list"), then `106.`, a blank line, then twin 2's own column-0 line and `107.`. Then each renders with its own number.

## Topic 8. Size
The sums in §7 are right. Against the piece's own numbers on main (`dataset.rs` 177, `error.rs` 25, the engine test 551, the kernel test 162, the fixture 10) the estimates are plausible. R4 adds `README.md`; R6 gives 711 expected and 861 at most, under the stop at 900.

## Topic 9. The eight questions
1. **Yes:** nothing SKP-V0 promises becomes untrue. I recommend the dated note as well.
2. **Yes:** the new refusal names the first such column, which keeps its own name, so it leads nobody to S-2.
3. **Yes:** every kept clause is true on the branch and the dropped ones are not.
4. **Yes to number and place; the words only with R1 to R3,** because v0.2.0 will hold the repair.
5. **Yes, and `README.md` as well,** for the same reason.
6. **Yes:** no run has shown the fault on this branch. It now serves the pull request's body and not item 106.
7. **Yes:** the only shared file is `KNOWN-LIMITATIONS.md`, and the header's stop covers the code.
8. **Yes:** Rust files change, and a job with no machine is no result.

## Topic 10. Posture
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer: changes nothing.
- (c) What the page may call, or `capabilities/`: changes nothing.

## The pairs
Output of the check script:
```
R1 lines 151-151 count 1 OK
R2 lines 162-162 count 1 OK
R3 lines 168-168 count 1 OK
R4 lines 174-174 count 1 OK
R5 lines 347-348 count 1 OK
R6 lines 312-314 count 1 OK
R7 lines 126-126 count 1 OK
R8 lines 36-36 count 1 OK
R9 lines 124-124 count 1 OK
R10 lines 127-127 count 1 OK
R11 lines 206-206 count 1 OK
R12 lines 224-224 count 1 OK
R13 lines 236-236 count 1 OK
R14 lines 261-261 count 1 OK
pairs 14, headings 14, bad 0
```
The same pairs stand in D:/wt-data/twin3-1224/r/w/pairs.md, sha256 c6ad570d744444f4fa896f7e7b79de9fdc18e54ff9e66846e51a65ae0fd35785.

**R1** — §2.4, item 106's paragraph. BLOCKING

OLD
````
> Item 3 says that a single file with no `id` column opens with its features identified by their position in the file. A file that also has a column named `file_row_number`, in capitals or not, is an exception: it is refused, whatever that column holds, because the app reads the row position under that name. The app then asks you to declare an identity column. You can declare that column too, if it is of an integer type that item 3 admits and holds no negative, missing or repeated value. If no column of the file can serve, the app does not open it. A project saved earlier over such a file with no declared column is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save a project again. The v0.2.0 build opens such a file and takes that column's values as the features' ids, so features can share one id, be missing from the map, and be selected together.
````
NEW
````
> Item 3 says that a single file with no `id` column opens with its features identified by their position in the file. A file that also has a column named `file_row_number`, in capitals or not, is an exception: it is refused, whatever that column holds, because the app reads the row position under that name. The app then asks you to declare an identity column. You can declare that column too, if it is of an integer type that item 3 admits and holds no negative, missing or repeated value. If no column of the file can serve, the app does not open it. A project saved earlier over such a file with no declared column is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save a project again.
````

**R2** — §2.4, item 106's clause table, last row. BLOCKING

OLD
````
| what the v0.2.0 build does | R4 on the ground; the app's part by R5 on the ground. **If R5 does not show it, the words after "ids" are cut to "so features can share one id"** |
````
NEW
````
| nothing is said of builds before this one | v0.2.0 is not tagged and takes this twin first (ADV-2026-12-23-37 items 1 and 2); v0.1.0 refused a file with no `id` and no declared column (item 3). So no released build has the fault. R4 and R5 show it on the ground, for the records and the pull request |
````

**R3** — §2.4, item 3's added sentence. BLOCKING

OLD
````
> In builds after v0.2.0, a file that also has a column of its own named `file_row_number`, in capitals or not, is refused (item 106).
````
NEW
````
> A file that also has a column of its own named `file_row_number`, in capitals or not, does not open this way: it is refused (item 106).
````

**R4** — §2.4, README and what is not changed. BLOCKING

OLD
````
**Not changed.** `README.md`'s line on such files says what v0.2.0 does and stays true. Item 85 and the walkthrough's rows on files with no `id` stay true. The tag message and the release notes stay. No item is removed: none describes this fault.
````
NEW
````
**`README.md`**, in "so does a file with no `id` column", after "column". That list says what v0.2.0 does, and v0.2.0 takes this twin before its tag:

> (unless it has a column of its own named `file_row_number`, in capitals or not: `KNOWN-LIMITATIONS.md`, item 106)

**Not changed.** Item 85 and the walkthrough's rows on files with no `id` stay true. The tag message and the release notes stay. No item is removed: none describes this fault.
````

**R5** — §9 item 6, the first two bullets. BLOCKING

OLD
````
   - what a user sees before and after, and that v0.2.0 as released has the fault;
   - that a file with this column and no column that can serve does not open any more, though it opened in v0.2.0;
````
NEW
````
   - what a user sees before and after, and that the branch has the fault until this twin, which v0.2.0 takes before its tag;
   - that a file with this column and no column that can serve does not open any more, though it opened on this branch before;
````

**R6** — §7, the size table (goes with R4). NOT BLOCKING

OLD
````
| `QUICKSTART.md` | 3 | 4 |
| **Words, 4 files** | **26** | **38** |
| **In all, 12 files** | **708** | **857** |
````
NEW
````
| `QUICKSTART.md` | 3 | 4 |
| `README.md` | 3 | 4 |
| **Words, 5 files** | **29** | **42** |
| **In all, 13 files** | **711** | **861** |
````

**R7** — §2.2a, D13 (goes with R4). NOT BLOCKING

OLD
````
| D13 | `KNOWN-LIMITATIONS.md` and `QUICKSTART.md` | item 3's paragraph on v0.2.0 and one sentence of QUICKSTART say such a file opens; no item 106 | item 106 | **Needs other words** (§2.4). Two of main's sentences would be untrue here |
````
NEW
````
| D13 | `KNOWN-LIMITATIONS.md`, `QUICKSTART.md` and `README.md` | item 3's paragraph on v0.2.0 and one sentence each of QUICKSTART and `README.md` say such a file opens; no item 106 | item 106 | **Needs other words** (§2.4). Two of main's sentences would be untrue here |
````

**R8** — §0.3. NOT BLOCKING

OLD
````
03fff03f4, 9f8549bf3, 01998015e, 74b97b361, 43d732556, 7e042390b and 8ae6d5e8c. By their titles none repairs a line of this piece, and none is carried. Their changes were not read line by line for this draft. The reviewer's form gate checks this against `own_row_number_column`, `row_position_not_readable`, the no-field arm of `admit_identity` and the guarded `Display` arm.
````
NEW
````
03fff03f4, 9f8549bf3, 01998015e, 74b97b361, 43d732556, 7e042390b and 8ae6d5e8c. None corrects a line of this piece, and none is carried. The reviewer's form gate compared b47de7625 with 971257859: `own_row_number_column`, `row_position_not_readable`, the no-field arm of `admit_identity`, the guarded `Display` arm, `identity.rs`, the piece's two new test files and its fixture, ADR-016's note and item 106 are the same in both. Later commits outside this list also touch the shell's `fixtures.test.ts`, the protocol's `fixtures.rs`, `SKP-V0.md` and `KNOWN-LIMITATIONS.md`; none changes the piece's own lines there.
````

**R9** — §2.2a, D11. NOT BLOCKING

OLD
````
| D11 | The tier builder's own file | `build_tiers` names a tier's id column after the source's. No command calls it. No test builds from a source with this column | the same; main changed one such test | **Holds.** A tier of a source whose declared column is `file_row_number` is itself a file with that column and no `id`. Opened plain it is refused, truly; declared, it opens. `engine/tests/lod_tier_builder.rs` is not touched, and M18 falls away |
````
NEW
````
| D11 | The tier builder's own file | `build_tiers` names a tier's id column after the source's. No command calls it. No test builds from a source with this column | `identity_file_index` finds the id column and refuses a session-ordinal source; the branch has neither. Main changed that refusal's test | **Holds.** A tier of a source whose declared column is `file_row_number` is itself a file with that column and no `id`. Opened plain it is refused, truly; declared, it opens. `engine/tests/lod_tier_builder.rs` is not touched, and M18 falls away |
````

**R10** — §2.2a, D14. NOT BLOCKING

OLD
````
| D14 | ADR-016 | Amendment 1 and the Note 2026-11-09 | also Amendment 3 and the Note 2026-11-26 | **Needs other words** (§2.3) |
````
NEW
````
| D14 | ADR-016 | Amendment 1 and the Note 2026-11-09 | also Amendments 2 and 3 and the Notes 2026-11-23 and 2026-11-26 | **Needs other words** (§2.3) |
````

**R11** — §4.1, O5 to O7. NOT BLOCKING

OLD
````
| O5, O6, O7 | main's three | the same, without `identity_source` | green |
````
NEW
````
| O5, O6, O7 | main's three | the same, without `identity_source`. O6 gains one assertion: the message of its declared refusal, the sevens, begins ``refused: `file_row_number` cannot serve as stable feature identity``. Without it a `Display` arm chosen by the column's name passes every test | green |
````

**R12** — §4.3, M2. NOT BLOCKING

OLD
````
| M2 | as main: a byte-equal search | O2 at its first file |
````
NEW
````
| M2 | as main: a byte-equal search | O2 at its first file; U1, whose column is `File_Row_Number` |
````

**R13** — §4.3, N2. NOT BLOCKING

OLD
````
| N2 | `own_row_number_column` returns the constant and not the file's spelling | O2 at `column` |
````
NEW
````
| N2 | `own_row_number_column` returns the constant and not the file's spelling | O2 at `column`; U1 at its spelling |
````

**R14** — §5, R4's last row. NOT BLOCKING

OLD
````
| DuckDB's own option on F1, F2 and F4 to F7 | a binder error that names the column | the same: the lines `SQL` do not go through the product |
````
NEW
````
| DuckDB's own option on F1 to F7, F3 in either spelling | a binder error that names the column | the same: the lines `SQL` do not go through the product |
````

## For the advisor
1. **Is v0.2.0 to be tagged after this twin, as I read ADV-2026-12-23-37?** R1 to R7 rest on it. If you know of a v0.2.0 build that was handed to a user, tell the architect: item 106 would then have to name that build, and not the release.
2. **`README.md` joins the twin** (R4, R6, R7). No ruling I read names it.
3. **A dated note in SKP-V0 §8.** I recommend it. Proposed words: "Under `skp/0.14`, `open_dataset` refuses, with `engine.identity_unusable`, a single file with no `id` column and no declared column that has a top-level column named `file_row_number`, in any A-to-Z letter case. Its message and its `detail` are new text. No key and no code is added, and no value domain widens, so the literal does not move." If you agree, D7, §2.6 and §7 each need a line for `protocol/skp/SKP-V0.md`, and §7 goes to 14 files. No pair of mine does that.
4. **Item 106's sentence on a project saved earlier.** It is true. With no released build at fault, a user reaches it only when the data file is replaced or the project came from an unreleased build. I left it in.

## Files read
- **Whole:** the form; the eight questions; ruling-21; ruling-34; approved-37; the probe file; O1 to O7, U1 and ADR-016's note on main.
- **On the branch, in the parts that bear on the form:** `engine/src` (`dataset.rs`, `error.rs`, `identity.rs`, `lod.rs`, `stream.rs`, `fixture.rs`), `kernel/src` (`skp.rs`, `lib.rs`, `dataset_ref.rs`, `publish/mod.rs`, `bin/publish-bundle.rs`), SKP-V0, the shell's admission and project code, the three suites, `KNOWN-LIMITATIONS.md`, `README.md`, `QUICKSTART.md`, `engine/README.md`, ADR-016.
- **On main:** the piece's diff, its form's §4, the probe's run lines, and the later commits' diffs of the piece's files.

## What I did not read
- ruling-27, and the first two twins' forms, beyond searches.
- `twin-as-git-makes-it.diff` and the two diffs on what the branch lacks. I compared the two trees directly instead.
- The driver of main's app run.
- The three suites beyond their fixtures and refusal checks.
- The bodies of the walkthrough's rows.

## Departures
- I made two read-only looks at the remote, for its tags and branches and for its list of releases. The blocking finding depends on whether v0.2.0 exists.
- Several prints passed about 200 lines. I opened no saved copy of a print.
- I wrote three small files, all in D:/wt-data/twin3-1224/r/w: `mk.mjs`, `check.mjs` and `pairs.md`. I changed one phrase of R5 in `mk.mjs` after its first pass and ran both scripts again. The check script gave no FAIL and was not edited.
- One earlier command had a mistyped commit id, and git called it a bad revision. I ran it again with the right id.

No call was refused.

---

*Filed by the custodian as it arrived, (24382 bytes, sha256 aa256a79f777c46dfdb123da6ab1dd7a3f7c35b51851610ad63ecb13098dc542); its fourteen pairs are taken byte for byte from the file the reviewer names, at the hash given there. The custodian's script finds each once in the draft; five places are changed by both gates. On row D10 of the draft's table this report says that the list of candidate columns is the same text on both sides; the custodian compared the two trees and it is not: main lists every integer width, the release branch 64-bit columns only, as the architect's gate says.*
