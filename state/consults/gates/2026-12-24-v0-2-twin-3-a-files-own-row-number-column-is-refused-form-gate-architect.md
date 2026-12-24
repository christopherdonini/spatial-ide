VERDICT: PASS WITH NOTES — v0.2 twin 3, form gate, architect: blocking 2; corrections 10; items of the ruling kept 8 of 8; rows of 2.2a right 14 of 15; the literal stays yes; note's clauses untrue on the branch 0 in the form's cut text (2 in main's whole note); sentences made untrue 4; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-1.md against release/v0.2 at 514f9e11

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-3-a-files-own-row-number-column-is-refused-form-gate-architect.md

All of this is by reading. No test or run was made. Both blocking findings are about words, and pairs A1 to A7 close them. The design, tests, runs and file list stand.

## 1. What blocks

**B1 (Correctness): the form treats v0.2.0 as already released with the fault.** It is not tagged.
- `approved-37.md` item 2 says the human tags when back at the laptop. ADV-2026-12-24-36, filed today, still orders work as "before the tag".
- The clone at `C:/dev/spatial-ide` has a `v0.1.0` tag and no `v0.2.0` tag. I cannot see the remote.
- The five repairs are meant to be in the tagged commit, so v0.2.0 will refuse such a file.
- `KNOWN-LIMITATIONS.md` on the branch is headed as the limits of v0.2.0, and its second part describes v0.2.0.
- These would therefore be false in the release: the last sentence of item 106, the item 3 sentence, the reason given for `README.md`, and two bullets for the PR body. Pairs A2 and A4 to A7.
- v0.1.0 does not have the fault. By item 3's first paragraph and the approved release notes, it needs an integer identity column.

**B2 (Correctness): §2.1 states a loss that is not real.**
- It says a file does not open at all "even when the column's values equal the row positions".
- An integer column with those values is unique, not negative and has no gaps, so it passes the checks of a declared column. The file opens once that column is declared.
- Main's L5 says only that such a column "is refused although nothing would go wrong", which is about the plain open. Pair A1.

## 2. The topics

**Topic 1, the rulings.** Eight of eight kept (ruling-21 items 5 to 12, read with rulings 27 and 34).

| Item | Kept? |
|---|---|
| 5, order | Yes: third of five |
| 6, one at a time | Yes. It shares `KNOWN-LIMITATIONS.md` with twins 1 and 2, says so, and is cut after twin 2 merges. Ruling 34 item 5 allows the drafting now |
| 7, contents | Yes: commits, later commits, table of differences, files, tests, runs. No later commit touches the piece's lines in `dataset.rs`, `error.rs` or `identity.rs` (read in their diffs) |
| 8, gates and merge | Yes |
| 9, the literal | Yes: unchanged, and put to the advisor first |
| 10, words | Yes. The QUICKSTART edit goes a little past "limitation item", and question 5 asks for it |
| 11, machine turn | Yes |
| 12, part C | Does not bear on this twin; nothing of it is taken |

- From ruling 27, two things bear: the ADR note is signed clause by clause at the build gates, and its evidence may point to main if the text says so.
- Nothing goes beyond the third piece.
- Leaving out S-2 is not less than approved. The approved text names the refusal at the open and nothing else.

**Topic 2, the wire.** Way 1 is right.
- SKP-V0 §5 ties the code to the variant's name, the fields to its own members, and the message to its `Display` text. All three hold.
- §4 item 13 asks for a new literal when a member changes. None does.
- No sentence of SKP-V0 or ADR-016 on the branch promises that such a file opens, or fixes the text of `detail` or the message for it. ADR-016 §1 and §2 make refusal the default.
- The branch has added refusals and reworded messages without a new literal before (dated notes of 2026-10-09, 2026-10-26, 2026-12-18).
- Ways 2 to 5 are put aside for true reasons.
- The `Display` arm is sound. One function builds the text, the comparison is for equality, and no other detail can equal it. I found no plainer way that leaves the wire as it is.
- One thing is missing. Each earlier change of that kind left a dated note in `SKP-V0.md`, and the form leaves that file alone. Not blocking; see section 4.

**Topic 3, ADR-016's note.** It may land cut down.
- Each clause kept is true on the branch. The two clauses left out (Amendment 3; the Note 2026-11-26) are untrue there.
- Keep main's heading and date, but add one sentence that says it differs. Two different texts under one heading should not look alike.
- At the later merge into main, git will conflict at the end of the file. The answer is main's note alone, which holds everything the branch's note says. The same goes for item 106: main's words win, because main also has the choice to open by row position.

The words I would fence. All but the italic line's last sentence is main's text, retyped here; the worker takes it from main by script:

```text
## Note 2026-12-22: a file with a `file_row_number` column of its own

*The advisor's words under the human's delegation of 2026-11-13, not the human's. Nothing above this heading is changed. This is the note of that date on `main` without what it says of Amendment 3 and of the Note 2026-11-26, which this branch does not have.*

Amendment 1, item 1 identifies a feature of a single file with no admissible identity and no declaration by its physical row position, read under the name `file_row_number`. When such a file has a column of its own with that name, in any letter case (A to Z), a read of the name returns that column and not the position, and DuckDB's own row-number option refuses such a file. So the session tier does not serve it. The open is refused, whatever the column's type or values. The user can declare a column of the file as its identity, that column included, if it passes the checks every declared column passes.

A file whose own `id` serves, or whose declared column passes, opens as before.
```

**Topic 4, D1 to D15.** 14 of 15 are right. D10 is wrong: main lists every integer width, the branch only 64-bit columns (A8). The count under the table should be thirteen (A9).
- **Layer.** `admit_identity` has one product call, in `open_inner`. All five constructors, the kernel's two opens and `publish-bundle` go through it. The check stands once, in the right place.
- **Column equal to the row positions.** Only the plain open is lost, as on main.
- **A saved project.** A refused reopen shows no form, by `runAdmitPath`. A first save into a folder that already holds `project.spatial` is refused (SKP-V0 §11.3), so the way out needs another folder. A2 says so.
- **A file with no other column that can serve.** It does not open, on main or here.
- **A file whose only usable column is narrower than 64 bits.** The branch lists no candidate, but the form has a field to type a name and its hint says narrower columns may do. A2 says so too.
- **Shell text.** `refusalGuidance` is null for this code, so no untrue guidance appears beside the new message.

**Topic 5, the documents.**
- Number 106 and its place after 103 are right. A line at column 0 before it is the file's own habit.
- Four sentences become untrue for this one kind of file:
  1. Item 3's paragraph on v0.2.0: corrected by the form.
  2. `QUICKSTART.md` §2: corrected by the form.
  3. `README.md`, "so does a file with no `id` column": left as it is.
  4. Release notes, "A file with no `id` column now opens.": the advisor's to bring, by ruling-21 item 10.
- For `README.md` I would leave the line. It is a general one, and the page says every limit is declared in `KNOWN-LIMITATIONS.md`. The form's reason for leaving it is untrue, so A6 replaces the reason.
- The tag message stays true. Item 85 and the walkthrough's rows I found by search (C2, N1 to N3) stay true.
- The planned sentence and two pointers in `engine/README.md` are true. Main's sentence there says "in any letter case"; A to Z is meant, as in the ADR note.

**Topic 6, the runs.**
- The app run on both sides is not owed: ruling-21 item 7 asks for it only where an app run showed the fault on the branch. It is useful, and one launch a side is enough.
- After A2 no user text rests on R5's ground run. Its stop still stands, because the form's header says what a user sees today.
- The order R0 to R7 is right: all of it comes before the build gates, and the words come after them.
- The form does say that R1, R4 and R5 are the first runs on this branch.
- K1 can be built on the branch. `write_hostile_names`, `watch_support::no_watch_arm`, `session_end_channel` and `SkpHost::new` are all there. The fixture, K1 and W1 together are a true seam test.

**Topic 7, order and PR body.**
- The order is right.
- The PR body is complete and plain once A7 is in.
- Twin 4's form may be drafted and gated beside this one. Its branch is cut only after this twin has merged.

**Topic 8, the eight questions.**

| # | My answer | Why |
|---|---|---|
| 1, the literal | Yes, `skp/0.14` stays | No code, field or member changes |
| 2, S-2 | Not carried, and the PR says so | The approval names only the refusal at the open |
| 3, the ADR note | Yes, cut down, with the added sentence | Every clause left is true, and a reader is told it differs from main's |
| 4, item 106 | Yes to number and place; words as in A2 | The draft's last sentence would be false in v0.2.0 |
| 5, item 3 and QUICKSTART | Yes, item 3 as in A5 | Both would otherwise promise an open that is refused |
| 6, the app on both sides | Yes, one launch a side | Cheap, and no app run has been made on this branch for this fault |
| 7, the order | Yes | It matches ruling-21 items 6 to 8 and ruling 34 item 5 |
| 8, the macOS result | Yes, the merge waits | Rust files change on all three platforms |

**Topic 9, posture.**
- (a) docs/09: changes nothing. No predicate, setting or extension, and no new caller text in SQL.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No ticket, frame or field.
- (c) What the page may call, or `capabilities/`: changes nothing. Same commands and members; fewer files open.

Principles, boundaries, class and budget: no violation found. The engine decides, the kernel passes on, the shell reads (docs/02). The open's class is unchanged (ADR-006). No read is added (docs/08).

## 3. The pairs

**A1** — §2.1, what the user loses. BLOCKING

OLD
```text
**What the user loses.** A file with this column and no column that can serve as identity does not open at all. That is so even when the column's values equal the row positions (the piece's form, §5, L5). Before, such a file opened. File A2 of R5 is one.
```
NEW
```text
**What the user loses.** A plain open of such a file no longer works. The user first declares a column, and that costs a check of the whole file. That is so even when the column's values equal the row positions (the piece's form, §5, L5); if it is an integer column, it can itself be declared then, and the file opens. A file with this column and no column that can serve as identity does not open at all. Before, such a file opened. File A2 of R5 is one.
```

**A2** — §2.4, the paragraph of item 106. BLOCKING

OLD
```text
> Item 3 says that a single file with no `id` column opens with its features identified by their position in the file. A file that also has a column named `file_row_number`, in capitals or not, is an exception: it is refused, whatever that column holds, because the app reads the row position under that name. The app then asks you to declare an identity column. You can declare that column too, if it is of an integer type that item 3 admits and holds no negative, missing or repeated value. If no column of the file can serve, the app does not open it. A project saved earlier over such a file with no declared column is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save a project again. The v0.2.0 build opens such a file and takes that column's values as the features' ids, so features can share one id, be missing from the map, and be selected together.
```
NEW
```text
> Item 3 says that a single file with no `id` column opens with its features identified by their position in the file. A file that also has a column named `file_row_number`, in capitals or not, is an exception: it is refused, whatever that column holds, because the app reads the row position under that name. The app then asks you to declare an identity column. The list it offers names 64-bit integer columns only; type the name of a narrower one. You can declare that column too, if it is of an integer type that item 3 admits and holds no negative, missing or repeated value. If no column of the file can serve, the app does not open it. A project saved over such a file with no declared column, by a build from source made before this refusal, is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save a project in another folder. The filter, the style and the view of the old project are not taken over.
```

**A3** — §2.4, the clause row on a saved project. NOT BLOCKING

OLD
```text
| a saved project is refused, no form | `DatasetRef` saves a declaration only for a mapped column; the reopen passes no form family. By reading |
```
NEW
```text
| a saved project is refused, no form; another folder; nothing taken over | `DatasetRef` saves a declaration only for a mapped column; `runAdmitPath` gives a reopen no form family; a first save into a folder that holds `project.spatial` is refused (`SKP-V0.md` §11.3); opening a file reads no project. By reading |
```

**A4** — §2.4, the clause row on the v0.2.0 build. BLOCKING

OLD
```text
| what the v0.2.0 build does | R4 on the ground; the app's part by R5 on the ground. **If R5 does not show it, the words after "ids" are cut to "so features can share one id"** |
```
NEW
```text
| the list names 64-bit columns only; a narrower one is typed | `candidate_identity_columns`; the list's legend and the text field of `IdentityDeclarationForm`. By reading |
| nothing on the fault itself | v0.2.0 is not tagged, and this twin is meant to be in it, so no release has the fault. If the human tags without this twin, the advisor rules this item and item 3's sentence again |
```

**A5** — §2.4, the sentence for item 3. BLOCKING

OLD
```text
> In builds after v0.2.0, a file that also has a column of its own named `file_row_number`, in capitals or not, is refused (item 106).
```
NEW
```text
> A file with no `id` column that has a column of its own named `file_row_number`, in capitals or not, is refused too, until you declare a column that can serve (item 106).
```

**A6** — §2.4, what is not changed. BLOCKING

OLD
```text
**Not changed.** `README.md`'s line on such files says what v0.2.0 does and stays true. Item 85 and the walkthrough's rows on files with no `id` stay true. The tag message and the release notes stay. No item is removed: none describes this fault.
```
NEW
```text
**Not changed.** `README.md` says that a file with no `id` column opens. That is no longer so for a file with this column. The line stays as a general one, since the page says every limit is declared in `KNOWN-LIMITATIONS.md`; the advisor may rule otherwise. The release notes say the same in "A file with no `id` column now opens."; they stay until the advisor brings the human new texts (ADV-2026-12-24-21 item 10). The tag message stays true. Item 85 and the walkthrough's rows on files with no `id` stay true. No item is removed: none describes this fault.
```

**A7** — §9 item 6, the first two bullets for the PR body. BLOCKING

OLD
```text
   - what a user sees before and after, and that v0.2.0 as released has the fault;
   - that a file with this column and no column that can serve does not open any more, though it opened in v0.2.0;
```
NEW
```text
   - what a user sees before and after; that `release/v0.2` had the fault before this twin; and, if v0.2.0 is still not tagged then, that no release has it;
   - that a file with this column and no column that can serve does not open any more, though it opened on the branch before;
```

**A8** — §2.2a, row D10. NOT BLOCKING

OLD
```text
| D10 | The candidate list | `candidate_identity_columns`: 64-bit integers, in schema order, no name with a comma | the same function by name | **Holds** for the tests' files, whose integer columns are 64-bit |
```
NEW
```text
| D10 | The candidate list | `candidate_identity_columns`: 64-bit integers, in schema order, no name with a comma | the same function by name, but it lists every integer width (the Note 2026-11-26) | **Holds** for the tests' files, whose integer columns are 64-bit. A file whose only usable column is narrower gets an empty list; the user types its name in the form's text field, whose hint says so |
```

**A9** — §2.2a, the count under the table. NOT BLOCKING

OLD
```text
Eleven rows differ: D1, D2, D3, D5 to D9, D11, D13, D14. Seven need other lines or words: D1, D3, D5, D6, D8, D13, D14. DuckDB, arrow and parquet have the same versions on both sides.
```
NEW
```text
Thirteen rows differ: all but D4 and D15. Seven need other lines or words: D1, D3, D5, D6, D8, D13, D14. DuckDB, arrow and parquet have the same versions on both sides.
```

**A10** — §2.3, the proposal. NOT BLOCKING

OLD
```text
Proposed: main's heading, its italic line and its first paragraph byte for byte, and of its second paragraph the last sentence alone. The source is `docs/adr/ADR-016-stable-feature-identity-admission.md` on main at 9501f3c9cd28bdae269c42efbfcba06f66eb13b9, the note of 2026-12-22. It is appended after the Note 2026-11-09, as its own commit, once the advisor has ruled it.
```
NEW
```text
Proposed: main's heading, its italic line and its first paragraph byte for byte, and of its second paragraph the last sentence alone. The italic line gains one sentence that says this is main's note without what it says of Amendment 3 and of the Note 2026-11-26, which this branch does not have. The source is `docs/adr/ADR-016-stable-feature-identity-admission.md` on main at 9501f3c9cd28bdae269c42efbfcba06f66eb13b9, the note of 2026-12-22. It is appended after the Note 2026-11-09, as its own commit, once the advisor has ruled it. When `release/v0.2` is merged into main later, main's note stands alone: it holds all that this one says.
```

## 4. For the advisor, in one place

1. **The literal stays at `skp/0.14`**, by way 1. My answer is yes.
2. **S-2 is not carried**, and the PR body says so.
3. **The ADR note**: the fence in topic 3. This is red-line text, so both build gates sign its clauses.
4. **v0.2.0 is not tagged.** Item 106 and item 3 are written for a v0.2.0 that holds this twin. If the human tags without it, they are ruled again.
5. **`README.md`**: leave the general line (my advice), or add an exception. An exception adds a file to §7's table.
6. **Release notes**: "A file with no `id` column now opens." gains an exception, to go in the new texts.
7. **A dated note in `SKP-V0.md`**, or none. The branch's habit is to leave one. If yes, §2.2a D7, §2.6, §7 and §8 items 8 and 10 of the form change by one file. Words I offer:

```text
> **Dated note (2026-12-24; no literal change).** `engine.identity_unusable` has one more cause: an open with no `id` column and no declared column, of a file with a column of its own named `file_row_number`, in any A-to-Z letter case. `detail` names the column and the reason, and `message` is `refused: ` and that `detail`. No code, no key of `fields` and no member of `SkpError` is added, removed or renamed, so the literal stands (§4 item 13).
```

## 5. Files read

- `D:/wt-data/twin3-1224/`: `form-draft-1.md`, `eight-questions.md`; in `a/`: `ruling-21.md`, `ruling-27.md`, `ruling-34.md`, `approved-37.md`, `piece-468.diff`, `the-seven-later-commits-three-files.diff`.
- `D:/wt/read-v02-514f9e11/`, whole: `protocol/skp/SKP-V0.md`, ADR-016, `engine/src/identity.rs`, `QUICKSTART.md`; under `frontends/shell/src/admission`: `AdmissionPanel.tsx`, `RefusalBlock.tsx`, `formatRefusal.ts`, `IdentityDeclarationForm.tsx`.
- The same tree, in part: `engine/src/dataset.rs`, `error.rs`, `fixture.rs`; `kernel/src/skp.rs`; `engine/README.md`; `README.md`; `KNOWN-LIMITATIONS.md` (opening, items 1 to 4, 85, 101 to 105).
- The same tree, by search only: `engine/src/lod.rs`, `kernel/src/dataset_ref.rs`, `kernel/src/publish`, `publish-bundle.rs`, `reopenNotices.ts`, `openProject.ts`, `MANUAL-WALKTHROUGH.md`, and the engine, kernel and shell tests.
- `D:/wt/read-main-97125785/`: the piece's form whole, ADR-016 from line 100, `kernel/tests/own_row_number_column_skp.rs`, `engine/README.md` by search.
- `C:/dev/spatial-ide/`: ADV-2026-12-21-01 (its two fences, but not the licence section), ADV-2026-12-21-02 and -19; by search only: twin 2's form, the 22 December probe report, the directives of 20 to 24 December, and the tag names in `.git`.

## 6. Not read

- `twin-as-git-makes-it.diff`, the two "lacks" diffs and the later commits' stat file.
- `engine/tests/lod_tier_builder.rs`, beyond a search showing it never names the column.
- The app driver of the report's second run.
- The other limitation items, whole.
- Twin 1's form.
- The later commits of main outside the three engine files. §0.3 is confirmed for those three only.
- I did not look for the reviewer's report on this form.

## 7. Departures

- The brief asks for my own words where the note needs them. The ADR fence and the offered SKP note are typed, not copied by script.
- The two blocking findings close by pairs, so the verdict is PASS WITH NOTES and I ask for no second read.

No call was refused.

---

*Filed by the custodian as it arrived, (21642 bytes, sha256 21ea9b233b6507acf41be3818c76ea1841bc910051db945fb390b1588a230d94). The custodian's script finds each of the ten pairs once in the draft; five places are changed by both gates. The draft is not committed as a form. The words of the note and of the items are the architect's proposals and wait for the advisor.*
