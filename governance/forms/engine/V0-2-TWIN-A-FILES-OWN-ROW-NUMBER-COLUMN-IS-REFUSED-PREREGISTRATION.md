# A file's own `file_row_number` column is refused at the open, the twin on release/v0.2 (preregistration, full form)

## Header

- **What a user sees first.** Today, on `release/v0.2`, a file with no `id` column that has a column of its own named `file_row_number` opens. The app takes that column's values as the features' ids, so several features can share one id: features are missing from the map, and selecting one selects others. With this twin the app refuses such a file when it is opened, names the column, and asks the user to declare an identity column.
- **Authority.** PLAN node `twin-v0-2-a-files-own-row-number-column-is-refused`. The human approved ADV-2026-12-23-37 on 2026-12-24. ADV-2026-12-24-21 items 5 to 11 say how the twins are made. ADV-2026-12-24-34 item 5 lets this form be drafted and gated now. This is the third of the five.
- **The piece on main**, called "the piece" below: pull request 468, node `file-column-named-as-the-engines-row-number-column`. Its form is `governance/forms/engine/THE-IDENTITY-AT-THE-OPEN-A-FILES-OWN-ROW-NUMBER-COLUMN-FULL-PREREGISTRATION.md`, called "the piece's form".
- **Twins 1 and 2:** `governance/forms/frontends/V0-2-TWIN-A-TILE-THAT-LOSES-ROWS-READS-INCOMPLETE-PREREGISTRATION.md` and `governance/forms/frontends/V0-2-TWIN-A-FAILED-TILE-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md`.
- **Grounds** (ADV-2026-11-18-02 item 2): architecture. On main the refusal was written over a wire and an identity route this branch does not have. Main's literal was `skp/0.18` before the piece and `skp/0.19` after it. The branch has `skp/0.14`, and the member the piece gave a new value to, `identity_source`, does not exist there.
- **Drafted by** the architect, by reading. Nothing was run for this form.
- **Gates and ruling** (the custodian's line, filled in before the commit). Both form gates read the draft before this commit: `state/consults/gates/2026-12-24-v0-2-twin-3-a-files-own-row-number-column-is-refused-form-gate-reviewer.md` and `state/consults/gates/2026-12-24-v0-2-twin-3-a-files-own-row-number-column-is-refused-form-gate-architect.md`, each PASS WITH NOTES. ADV-2026-12-24-44 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-44-the-third-v0-2-twin-the-one-ruling-after-both-form-gates.md`) takes their pairs; where both gave a pair for one place, the architect's stands, in item 106 with one sentence of the advisor's, in the clause row on builds before this one with the reviewer's fact on v0.1.0. The reviewer's pairs on `README.md` fall: that file is not changed. It answers the eight questions this draft asked, each as both gates answer. Five things it says stand beside the words below:
  - **Every text is written for a v0.2.0 that refuses such a file.** v0.2.0 is not tagged. If it is tagged without this twin, these words are not on the branch and nothing of them is owed.
  - **ADR-016's note** is fenced whole in its item 8, 1021 bytes, sha256 51a1e7cfebbfebd59eda7d344807d9ddee5db21780bfad2c1703fc821a867666. It is appended after the Note 2026-11-09 as its own commit, and both build gates sign its clauses on the branch.
  - **The words of item 106, item 3 and the dated note in the protocol document** are proposals. The advisor fences them after the build gates, from the clause tables of both; each build gate signs each clause.
  - **The merge** waits for the result of the macOS job.
  - **When `release/v0.2` is merged into main after the tag,** main's note and main's item 106 stand alone.
- **Base.** The branch is cut from the tip of `release/v0.2` after twin 2 has merged there. An amendment names that commit before any code is written. "The ground" below is that tip. It was read as 514f9e11f640ec9a53b3dcfa6528020263ee4bed. Twins 1 and 2 change no file of the engine's or the protocol's product code. If anything on the tip differs from 514f9e11 in `engine/src`, `kernel/src`, `protocol/`, `frontends/shell/src/admission` or `frontends/shell/src/skp`, stop.
- **Where things go.** This form, its amendments and the reports go on main. The branch carries code, tests and words only. Main is never merged into it.
- **Append-only**, with the amendment classes of `docs/PREREGISTRATION-TEMPLATE.md`.

## §0 Disclosure

### 0.1 Known before this form
- The piece's results on main are known (the piece's form, §11 Amendment 1).
- The fault was seen by a probe of the engine and by one run of the app, both on main's code: `state/consults/2026-12-22-a-files-own-row-number-column-the-engine-probe-and-one-run-of-the-app-tester-report.md`, called "the report". The probe file is `state/consults/2026-12-22-a-files-own-row-number-column-the-engine-probe-file-as-run.rs.txt`. Its lines are in `state/consults/2026-12-22-a-files-own-row-number-column-run-lines-engine-and-app.txt`.
- In the app, a file of 4096 squares with the value 7 in every row of that column showed 537 of the 3008 squares in view. Selecting one outlined every drawn one. Adding a second emptied the selection.
- **No run has shown the fault on this branch's code.** That it is there is a reading: the branch has the same open, the same read of the row number and the same DuckDB version. R1, R4 and R5 are the first runs.

### 0.2 The piece's commits

| Commit | What it holds | In the twin |
|---|---|---|
| 00117bba3 | the refusal in the engine, with its tests | in part, with other lines (§2.2): not the set-aside parts, not S-2 |
| 6e6634335 | `skp/0.19` with every fixture and the shell's constant; the protocol and shell tests | **not** the literal and nothing that carries it. The new refusal's fixture and its tests are made in the branch's three-field shape |
| 968a198b8 | ADR-016's note, limitation item 106, `engine/README.md` | in part, with other words (§2.3, §2.4) |
| cec910379 | the recorded mutations | the comments' form, yes. The OBSERVED lines are made new on the branch |
| 020dacee3 | a test uses `set_max_row_group_row_count` | yes |
| da095165136815d9cfa1f881c9f87d74c26f58e7 | one doc sentence in `dataset.rs`; words in `skp.rs` and `SKP-V0.md` | the `dataset.rs` sentence only, without what it says of the choice |

### 0.3 Later commits of main in the same files
03fff03f4, 9f8549bf3, 01998015e, 74b97b361, 43d732556, 7e042390b and 8ae6d5e8c. None corrects a line of this piece, and none is carried. The reviewer's form gate compared b47de7625 with 971257859: `own_row_number_column`, `row_position_not_readable`, the no-field arm of `admit_identity`, the guarded `Display` arm, `identity.rs`, the piece's two new test files and its fixture, ADR-016's note and item 106 are the same in both. Later commits outside this list also touch the shell's `fixtures.test.ts`, the protocol's `fixtures.rs`, `SKP-V0.md` and `KNOWN-LIMITATIONS.md`; none changes the piece's own lines there.

## §1 Claims

May be claimed once the runs of §5 are filed. C3 and C6 of the piece are not claims here: the branch has no choice to set an `id` aside, and S-2 is not carried.

- **C1.** As the piece's form, §1. *Falsified by* O1, O2 or O4, or by any open of such a file that ends as `session-ordinal:file_row_number`.
- **C2.** As the piece's form, §1. *Falsified by* O3.
- **C4.** The refusal reads no value and issues no statement. *Falsified by* U1.
- **C5.** A file with a usable `id`, or with a declared column that passes its checks, opens as before; the declared column may be this one. A file whose `id` cannot serve is refused for its `id`, as before. *Falsified by* O5, O6 or B1.
- **C7, on this branch.** The refusal reaches the wire as `engine.identity_unusable` with the three fields this code already has, under `skp/0.14`. At a direct open the shell shows the declaration form with the file's candidate columns. *Falsified by* K1, P1, W1 or R5.

**Not covered:** the names S-2 speaks of (D12); letter case outside A to Z; a test of a project's reopen, or of `publish-bundle`, over such a file (both read, §2.1).

**May not be claimed:** any speed; that such a file can always be opened after a declaration (§2.1, last paragraph); that a test passed before its run is filed; the results of main's runs as this branch's.

## §2 The change

### 2.1 What a user sees, on this branch

"The column" is a top-level column named `file_row_number` in any A-to-Z letter case. "The message" is the text of §2.2.

| The way to the open | Before | After |
|---|---|---|
| Plain, no `id`, the column holds whole numbers | opens, with wrong ids | **the message**, the fields, and the declaration form with the file's 64-bit integer columns, none picked |
| Plain, no `id`, the column holds text, a negative or a missing value | opens; the map gets no feature | **the same refusal** |
| With a CRS given by the user | as above, after the CRS is accepted | **the same refusal**. The CRS given is kept and sent again with the declaration |
| With an identity column chosen | the chosen column is checked | the same; the new check is not reached |
| `id` beside the column | `id` is used, or refused for itself | the same |
| A project saved over such a file with no declared column | opens, with wrong ids | **the message**, with the shell's existing notice for a refusal at a reopen. No declaration form is shown there. The user opens the file itself, declares a column and saves again |
| A project saved with a declared column | the declared column is checked | the same |
| Opened again after the source changed | an ordinary open | an ordinary open, so refused as above |
| Publish from the app | works on a dataset already open; the session tier is refused there | such a dataset can no longer be open |
| `publish-bundle` on the command line | opens the file, then refuses the session tier | **refused at the open, with the message.** No bundle is written in either case |
| The tier builder | no command calls it | the same; it takes an open dataset, and such a file no longer opens on the session tier |

By reading, every open goes through `open_inner`, which calls `admit_identity` once. So no way goes round the check.

**What the user loses.** A plain open of such a file no longer works. The user first declares a column, and that costs a check of the whole file. That is so even when the column's values equal the row positions (the piece's form, §5, L5); if it is an integer column, it can itself be declared then, and the file opens. A file with this column and no column that can serve as identity does not open at all. Before, such a file opened. File A2 of R5 is one.

### 2.2 The product change

**The wire: how the branch says it without a new literal.** On the ground `IdentityUnusable` has three members, `column`, `detail` and `candidate_columns`. The kernel sends them as three fields under the code `engine.identity_unusable`, with the error's `Display` text as the message. The literal is compared by equality.

| Way | What the user gets | Honest on this branch? |
|---|---|---|
| **1, chosen.** The same variant, code and fields. `detail` is S-1. `Display` writes this one detail without the general sentence round it | a true message and the declaration form | **Yes.** `detail` is free text, so no closed set of values grows. No field, code or member is added |
| 2. A new engine variant sent under the old code | the same | No. `protocol/skp/SKP-V0.md` §5 says the code is the variant's own name |
| 3. A fourth member kept inside the engine and not sent | the same | No. §5 says the fields are the variant's own. It also brings in part of another piece of main |
| 4. The old `Display` round S-1 | a message that says the column cannot serve as identity | No. A unique column of that name can be declared. The sentence on a row ordinal is beside the point too |
| 5. The code `engine.source` | a true message and no form | No. The user is not offered what would help |

A new literal would change about 21 files (the piece's form, §7), and `skp/0.15` here would mean something other than main's `skp/0.15`. It is not needed.

**The message**, `refused: ` and then S-1. S-1 is the advisor's (ADV-2026-12-22-38), byte-copied from main's `engine/src/dataset.rs`, where `{own}` is the file's own spelling of the column:

``the file holds a column of its own named `{own}`, and a read of `file_row_number` returns that column in place of the row position, so the file cannot be identified by row position``

| Clause | Code on the ground |
|---|---|
| the file holds a column of its own named so | `read_file_names` lists the footer's own names; `case_matches` compares the top level without regard to A-to-Z case |
| a read of `file_row_number` returns that column in place of the row position | the session tier reads that name through `read_parquet_file_only`, with no option for DuckDB's row number; R4 shows it on the branch |
| so the file cannot be identified by row position | the no-field arm of `admit_identity` has only the row position left |
| what the user can do | not in the message (engine messages state engine facts). The shell shows the form, by `formFamilyForCode` |

**The lines, in three files:**
1. `engine/src/identity.rs`: one sentence on `FILE_ROW_NUMBER_COLUMN`, as in the piece; and `pub(crate) fn own_row_number_detail(own: &str) -> String`, the one place that writes S-1.
2. `engine/src/dataset.rs`: `own_row_number_column` as in the piece. `row_position_not_readable` as in the piece, without `identity_source` and with its detail from `own_row_number_detail`. `admit_identity` takes `file: &NameNode` after `schema`, and `open_inner` passes `&file_names`. The check stands in the no-field arm, after the `Mapped` refusal and before `new_session_ordinal`. The doc comment says so. The comment in that arm which says that a single file without a key is never refused there gains the exception.
3. `engine/src/error.rs`: one arm of `Display` before the present one, for an `IdentityUnusable` whose `detail` equals `own_row_number_detail(column)`. It writes `refused: {detail}`. The doc comment of the variant gains the new cause.

Every other detail keeps today's text byte for byte. No other place that builds or takes apart the variant changes.

### 2.2a What the repair stands on: the branch against main

"Main" is main with the piece.

| # | Place | On the ground | On main | Does the twin hold? |
|---|---|---|---|---|
| D1 | How the open chooses the identity | `admit_identity(conn, path, schema, declared, cancel)`: the file's `id`, a declared column, else the row position | one more argument and one more arm, for the choice to set the `id` aside | **Needs other lines.** One check at one place |
| D2 | Ways to give an identity | `identity` in `open_dataset`; no `set_aside_file_id` | both | **Holds without them.** S-3, main's O8, O9, O11 and K2, and M3, M8, M10 and M14 fall away. Carried, they would speak of a choice that is not there |
| D3 | The check of the footer's names, and letter case | `NameNode` with `name` and `children`; `case_matches`; `check_names_align` | the same, and `NameNode` has `declared_decimal` | **Holds.** U1 builds a node with two members |
| D4 | Reads with hive keys | `read_parquet_file_only` sets `hive_partitioning = 0` in every product read | the same | **Holds.** A folder's name cannot bring in the column |
| D5 | The identity error's shape | three members; `Display` written by hand | four members | **Needs other lines:** the arm's condition (§2.2) |
| D6 | The wire | three fields, `skp/0.14` | four fields, `skp/0.19` | **Needs other lines:** the fixture, K1 and P1 have three fields; K1's request has no `set_aside_file_id` |
| D7 | `protocol/skp/SKP-V0.md` | no sentence says that a file with no `id` always opens (§1, §4, §5 and two entries of §8 were read) | sentences on the choice | **Needs one dated note** (§2.4); no other line changes. The piece's sentences would be untrue here |
| D8 | The app's text and form for it | `RefusalBlock` shows message and fields; `formFamilyForCode` gives `identity`; no `rowPositionOffer` | the same, and the offer | **Holds; no product line of the shell changes.** W1 needs other lines |
| D9 | Reopen and Recover | a refused reopen shows the notice and no form; the app offers no Recover (item 43) | an offer at the reopen, and Recover | **Holds,** and is simpler |
| D10 | The candidate list | `candidate_identity_columns`: 64-bit integers, in schema order, no name with a comma | the same function by name, but it lists every integer width (the Note 2026-11-26) | **Holds** for the tests' files, whose integer columns are 64-bit. A file whose only usable column is narrower gets an empty list; the user types its name in the form's text field, whose hint says so |
| D11 | The tier builder's own file | `build_tiers` names a tier's id column after the source's. No command calls it. No test builds from a source with this column | `identity_file_index` finds the id column and refuses a session-ordinal source; the branch has neither. Main changed that refusal's test | **Holds.** A tier of a source whose declared column is `file_row_number` is itself a file with that column and no `id`. Opened plain it is refused, truly; declared, it opens. `engine/tests/lod_tier_builder.rs` is not touched, and M18 falls away |
| D12 | A declared name the file holds, but that is read under another name | refused with "the file has no such column" | S-2 | **Not carried** (§2.6). The new refusal does not lead there |
| D13 | `KNOWN-LIMITATIONS.md` and `QUICKSTART.md` | item 3's paragraph on v0.2.0 and one sentence of QUICKSTART say such a file opens; no item 106 | item 106 | **Needs other words** (§2.4). Two of main's sentences would be untrue here |
| D14 | ADR-016 | Amendment 1 and the Note 2026-11-09 | also Amendments 2 and 3 and the Notes 2026-11-23 and 2026-11-26 | **Needs other words** (§2.3) |
| D15 | Publish | refuses the session tier; the command line opens by `Dataset::open` | the same | **Holds** |

Thirteen rows differ: all but D4 and D15. Eight need other lines or words: D1, D3, D5 to D8, D13, D14. DuckDB, arrow and parquet have the same versions on both sides.

### 2.3 ADR-016's note
Proposed: main's heading, its italic line and its first paragraph byte for byte, and of its second paragraph the last sentence alone. The italic line gains one sentence that says this is main's note without what it says of Amendment 3 and of the Note 2026-11-26, which this branch does not have. The source is `docs/adr/ADR-016-stable-feature-identity-admission.md` on main at 9501f3c9cd28bdae269c42efbfcba06f66eb13b9, the note of 2026-12-22. It is appended after the Note 2026-11-09, as its own commit, once the advisor has ruled it. When `release/v0.2` is merged into main later, main's note stands alone: it holds all that this one says.

| Clause of main's note (paraphrase) | On the branch |
|---|---|
| Amendment 1 item 1 identifies a feature by row position, read as `file_row_number` | true; the amendment is there |
| A column of that name, in any A-to-Z case, is what a read returns | true (R4) |
| DuckDB's own option refuses such a file | true by the same version; R4 prints it again |
| The session tier does not serve it; the open is refused whatever type or values | true with this twin (O1 to O3) |
| The user can declare a column, this one included, if it passes | true (O6, K1) |
| The same holds for an open that sets aside the `id` (Amendment 3, its Decision 2) | **untrue here:** no such amendment, no such choice |
| The candidate list of the Note 2026-11-26, less the column set aside | **untrue here:** no such note |
| A file whose `id` serves, or whose declared column passes, opens as before | true (O5, O6) |

### 2.4 The user's documents and the owner's index
Words are proposals. The advisor rules them after the build gates (ADV-2026-12-24-21 item 10).

**A new item, number 106**, as on main. It stands after item 103 and before twin 2's item 107, below one line at column 0 in the file's own form, so that it renders as 106; 107 keeps its own such line. The bold line is main's. The paragraph:

> Item 3 says that a single file with no `id` column opens with its features identified by their position in the file. A file that also has a column named `file_row_number`, in capitals or not, is an exception: it is refused, whatever that column holds, because the app reads the row position under that name. The app then asks you to declare an identity column. The list it offers names 64-bit integer columns only; type the name of a narrower one. You can declare that column too, if it is of an integer type that item 3 admits and holds no negative, missing or repeated value. If no column of the file can serve, the app does not open it. A project that was saved with no declared column, and whose file has such a column, is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save a project in another folder. The filter, the style and the view of the old project are not taken over.

| Clause | Code on the ground, or test |
|---|---|
| Item 3 says so | item 3's paragraph on v0.2.0 |
| in capitals or not; refused whatever it holds | `case_matches`; O2, O3 |
| the app reads the row position under that name | `IdSource::source_column` |
| asks to declare | `formFamilyForCode`; W1, R5 |
| that column too, on those terms | O6; the checks of a declared column in `admit_identity` |
| no column can serve, no open | `open_dataset` offers no other way here; R5 |
| a saved project is refused, no form; another folder; nothing taken over | `DatasetRef` saves a declaration only for a mapped column; `runAdmitPath` gives a reopen no form family; a first save into a folder that holds `project.spatial` is refused (`SKP-V0.md` §11.3); opening a file reads no project. By reading |
| the list names 64-bit columns only; a narrower one is typed | `candidate_identity_columns`; the list's legend and the text field of `IdentityDeclarationForm`. By reading |
| nothing on the fault itself | v0.2.0 is not tagged, and this twin is meant to be in it; v0.1.0 refused a file with no `id` and no declared column (item 3). So no release has the fault. If the human tags without this twin, the advisor rules this item and item 3's sentence again |

Main's sentences on opening by choice and on unsaved changes of an earlier version are left out: this branch has neither.

**Item 3**, one sentence at the end of its paragraph on v0.2.0:

> A file with no `id` column that has a column of its own named `file_row_number`, in capitals or not, is refused too, until you declare a column that can serve (item 106).

**`QUICKSTART.md`**, in "A file with no `id` column opens", after "column":

> (unless it has a column of its own named `file_row_number`, item 106)

**`protocol/skp/SKP-V0.md`**, §8, after its last dated note, one more (ADV-2026-12-24-44 item 9). The literal does not change. The architect's words, a proposal:

> **Dated note (2026-12-24; no literal change).** `engine.identity_unusable` has one more cause: an open with no `id` column and no declared column, of a file with a column of its own named `file_row_number`, in any A-to-Z letter case. `detail` names the column and the reason, and `message` is `refused: ` and that `detail`. No code, no key of `fields` and no member of `SkpError` is added, removed or renamed, so the literal stands (§4 item 13).

**Not changed.** `README.md` says that a file with no `id` column opens. That is no longer so for a file with this column. The line stays as a general one, since the page says every limit is declared in `KNOWN-LIMITATIONS.md`; ADV-2026-12-24-44 item 5 rules so. The release notes say the same in "A file with no `id` column now opens."; they stay until the advisor brings the human new texts (ADV-2026-12-24-21 item 10). The tag message stays true. Item 85 and the walkthrough's rows on files with no `id` stay true. No item is removed: none describes this fault.

**`engine/README.md`:** the Identity bullet gains main's sentence, the one that begins "Such a source with a column of its own named". The rows "Open and admission" and "Typed refusals" of the owner's index gain a pointer to O1 and to K1.

### 2.5 Class, posture, the three rules
- ADR-006: an open stays what it was; no class changes. docs/02: the engine decides, the kernel passes it on, the shell reads it.
- docs/08: names already in memory are compared. No statement, read or connection is added. No speed is claimed.
- **Posture (a), docs/09:** changes nothing. No predicate, engine setting or extension is touched, and no caller's text newly reaches SQL.
- **Posture (b), the data plane (ADR-019, ADR-020):** changes nothing.
- **Posture (c), what the page may call:** changes nothing. `open_dataset` keeps its members; fewer files open.
- Both build gates say (a), (b) and (c) in their own words.
- The human's three rules of 2026-12-17: no product line of the shell changes, so no control, tool or map move is touched.

### 2.6 Not carried
S-2 with main's O10, M12 and M13 (the advisor's question 2); S-3 and everything of the choice; `identity_source` with M9; `rowPositionOffer` with M20; the literal and its files; main's sentences in `SKP-V0.md` (this branch gets the one dated note of §2.4); `commands.rs`, `kernel/src/skp.rs`; `lod_tier_builder.rs` with M18. The branch's words "mapped from `file_row_number`" in a projection refusal have their own node, `b1-session-ordinal-refusal-wording`.

## §3 Fixtures

- **Engine tests:** the piece's local writer, as the piece's form, §3. Every integer column is 64-bit.
- **K1:** `fixture::write_hostile_names`, on the branch with the shape K1 uses: ten features, the identity-shaped column `UInt64`.
- **The wire fixture** `protocol/skp/tests/data/v0-error-identity_unusable-own-row-number-column.json`: main's file without the member `identity_source`, so the code, the message, and `column`, `detail` and `candidate_columns` (`file_row_number,parcel_key`).
- **The probe's files F0 to F8, A1 and A2:** written by the probe itself. On main A1 had sha256 7cbf4f3edf3d313bfcefd34caf62ac29bb8324ea78e4f177673834b3b5dcf394 and A2 8978d2f388fbab806ac33f6088674f07ae4aabc5bd1c8a25c51b459546f87619. The branch's are compared and recorded. Another hash is not a stop.
- Nothing is added to `engine/src/fixture.rs`. No test uses a helper the branch lacks.

## §4 Tests

### 4.1 The tests
Three names stand in plain type because they exist on the release branch only.

| Id | Test | Against main | On the ground |
|---|---|---|---|
| O1 to O4 | main's four, in `engine/tests/own_row_number_column.rs` (new) | same names, files and assertions, without `identity_source`. O2's declared open keeps "the file has no such column" | red: the open succeeds |
| O5, O6, O7 | main's three | the same, without `identity_source`. O6 gains one assertion: the message of its declared refusal, the sevens, begins ``refused: `file_row_number` cannot serve as stable feature identity``. Without it a `Display` arm chosen by the column's name passes every test | green |
| B1 | an_id_that_cannot_serve_beside_it_is_refused_for_itself | new: an integer `id` that repeats, sevens in the column. Refused, `column` is `id`, the detail begins `10 rows carry only` | green |
| U1 | `the_row_number_refusal_issues_no_statement`, in `engine/src/dataset.rs` | other lines: D1, D3 | does not compile |
| K1 | `the_row_number_refusal_reaches_the_wire_as_the_fixture_and_a_declared_column_opens`, in `kernel/tests/own_row_number_column_skp.rs` (new) | the same, without the choice's member in the request | red: the open succeeds |
| P1 | the_row_number_refusal_fixture_carries_its_three_fields, in `protocol/skp/tests/fixtures.rs` | other lines: exactly three fields; `column` is `file_row_number`; the message is `refused: ` and the `detail` | green with the fixture |
| W1 | the_row_number_refusal_opens_the_declaration_form_with_its_candidates, in `frontends/shell/src/skp/__tests__/fixtures.test.ts` | other lines: through `formatRefusal`, `formFamilyForCode` gives `identity`, and `splitCandidateColumns` gives the two names | green with the fixture |

**The seam:** K1 holds the fixture to what the host really answers, and W1 runs the shell's own functions on that fixture. R5 shows it in the app.

### 4.2 Existing tests
One changes: `a_cancel_inside_the_identity_scans_execute_window_ends_the_admission_cancelled` gets the new argument. No other test on the branch, by search, opens a file with its own such column.

### 4.3 Mutations
Each alone, observed, then reverted. The report gives each changed line. The reds are my walk through the branch's code. "As main" means the line of the piece's form, §4.

| Id | The line changed | Red |
|---|---|---|
| M1 | as main: the check deleted | O1, O2, O3, O4, K1, U1 |
| M2 | as main: a byte-equal search | O2 at its first file; U1, whose column is `File_Row_Number` |
| M4 | as main: the check at the head, for every open | O5, O6, O2 and O4 and K1 at their declared open, B1 |
| M5 | as main: a refusal at the head when the declared name equals the column's | O6 at its first open, O2 at the declared open |
| M6 | as main: "contains" | O7 (a) |
| M7 | as main: `children` walked too | O7 (b) |
| M11 | the new arm of `Display` deleted | O1 at the message, K1 |
| M15 | as main: a statement before the check | U1, with `Query` |
| M16 | as main: `last` for `first` | O4 at `column` |
| M17 | as main: only for an integer column | O3 at the text file |
| M19 | the fixture's `column` set to `id` | P1, K1 |
| M21 | as main: the check before the `Mapped` refusal | O2 at the declared open |
| N1 | the `identity` line of `formFamilyForCode` deleted | W1, and the branch's own test of it in `AdmissionPanel.test.ts` |
| N2 | `own_row_number_column` returns the constant and not the file's spelling | O2 at `column`; U1 at its spelling |

Another red test is recorded by name and is not a stop. A predicted red that stays green is a stop.

## §5 Predictions, runs, invalidators

Every run is inside the shared machine hold, with the floor check first in each hold. Each has its start and end by `date -u`, its exit code, and the brief's time limit and log bound. The order is R0 to R7.

**R0, preparation.** A worktree cut from the base; `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, from the lockfiles; the shell's `npm run build`; a debug build of the app's crate with `--locked`. No lockfile changes.

**R1, red on the ground.** The new test files and the fixture, with the three product files at the base, so without U1. Predicted red: exactly O1, O2, O3, O4 and K1, each because the open succeeds. Predicted green: O5, O6, O7, B1, P1, W1.

**R2, the head.** The whole tests of the engine, the kernel and the protocol crate; `npx vitest run`, `npx tsc --noEmit` and `npm run verify` in the shell; `cargo fmt --all -- --check`; `cargo clippy` as CI runs it. Each exit 0. No existing test is predicted red, and `error_of` needs no line for K1. No count of tests is predicted.

**R3.** The fourteen mutations.

**R4, the engine's probe, made again on the ground and on the head** (ADV-2026-12-24-21 item 7). The file of §0.1, unchanged, as an untracked file of `engine/tests`, removed after. If it does not compile on the branch, stop. It asserts nothing; its lines are read.

| Case | On the ground | On the head |
|---|---|---|
| F0, F8 | opens; ids 0 to 9 | the same |
| F1, F3 | opens as `session-ordinal:file_row_number`; ten ids of 7 | **the message**; for F3 it names `FILE_ROW_NUMBER` |
| F2, F7 | opens; ids 9 down to 0 | **the message** |
| F4, F5, F6 | opens; the stream ends with an error and no batch: Utf8, a negative value, a null | **the message** |
| APP, file A2 | opens; 4096 rows, 1 distinct id | **the message** |
| DuckDB's own option on F1 to F7, F3 in either spelling | a binder error that names the column | the same: the lines `SQL` do not go through the product |

**R5, the app, on the branch's ground and on its head**, with A1 and A2 from R4. No run has shown the fault in this branch's app, and one launch a side answers it. It uses the driver of the report's second run if the custodian still has it. The report stands on main; the driver's own file was not read here.
- **Ground:** A1 opens and all its squares in view are drawn. A2 opens and far fewer are drawn; one id stands for all. On main it was 537 of 3008. Another number is recorded and is not a stop. **All squares drawn is a stop.**
- **Head:** A2 is refused. The panel shows the message and the declaration form, which lists `file_row_number` alone. Declaring it is refused again, because its 4096 rows carry 1 distinct value. A1 then opens as on the ground.
- If the driver does not run on the branch, its place is taken by the open through the `openPath` hook, the panel's text and a picture. The drawn count is then read from the picture as "far fewer" or not at all, and the report says which.

**R6, the suites beside**, one at a time, on the head, each after a check of the ports: `npm run e2e:admission`, `npm run e2e:regression`, `npm run e2e:selection`. They show that nothing else broke. The first drives the declaration form over other files. None reaches this refusal. Their fixtures are checked to be there first.

**R7, the records' checks:** `verify-cites`, `verify-quotes` and `verify-test-claims`, each exit 0. `verify-mutation` with the base and the head: predicted no miss among the twelve tests. That run is not an observation of a mutation.

**On the pull request.** Rust files change, so `cargo test --workspace` runs on Windows, Ubuntu and macOS. **The merge waits for the macOS job's result at the head that merges.** A job that ends with no machine and no step run is not a result.

**The reviewer's build gate repeats** R1, the new tests at the head, M1, M2, M4, M11, M15, M17, M21, N2 and R4 on the head, and reads R5's reports.

**What stops the work and goes to the advisor**
1. R1 gives another set of reds.
2. The twin needs another change of main, a product line outside §2.2's three files, or a new literal, code, field or member.
3. O4's second column is read under a name other than `FILE_ROW_NUMBER_1`.
4. An existing test must change that §4.2 does not name.
5. The probe does not compile, or a line of R4's table comes out otherwise.
6. R5's two stops: all squares of A2 drawn on the ground, or A2 open on the head.
7. A suite of R6 fails at the head. It is not run a second time before the answer.
8. The stop of §4.3.

**No timed series is owed.** No statement or read is added, and no speed is claimed.

## §6 Instruments

Assertions, and the printed lines of the probe. R5 reads the panel's text, the app's session log and a picture. All are there already. No measurement.

## §7 Declared values and ceilings

- **No new constant.** No bound changes.
- **Size**, added plus removed, comments and tests counted, by `git diff --numstat` from the base to the head:

| File | Expected | At most |
|---|---|---|
| `engine/src/dataset.rs`, with U1 | 100 | 125 |
| `engine/src/error.rs` | 16 | 24 |
| `engine/src/identity.rs` | 16 | 22 |
| **Product, 3 files** | **132** | **171** |
| `engine/tests/own_row_number_column.rs` | 400 | 460 |
| `kernel/tests/own_row_number_column_skp.rs` | 95 | 120 |
| `protocol/skp/tests/data/v0-error-identity_unusable-own-row-number-column.json` | 9 | 10 |
| `protocol/skp/tests/fixtures.rs` | 28 | 34 |
| `frontends/shell/src/skp/__tests__/fixtures.test.ts` | 18 | 24 |
| **Tests, 5 files** | **550** | **648** |
| `docs/adr/ADR-016-stable-feature-identity-admission.md` | 8 | 10 |
| `KNOWN-LIMITATIONS.md` | 7 | 12 |
| `engine/README.md` | 8 | 12 |
| `QUICKSTART.md` | 3 | 4 |
| `protocol/skp/SKP-V0.md` | 2 | 4 |
| **Words, 5 files** | **28** | **42** |
| **In all, 13 files** | **710** | **861** |

An overrun is recorded as class 8, and this section is not edited. Past 900 in all, stop.

**Shared with twins 1 and 2:** `KNOWN-LIMITATIONS.md`, and no other file. So the branch is cut after twin 2 has merged, and item 106 is placed before twin 2's item 107. No line of 107 changes.

## §8 Block on sight

1. Another change of main than this piece's, or anything §2.6 leaves out.
2. A merge of main into the branch, or a base other than the commit the first amendment names.
3. A change of the protocol's literal, or a new variant, code, field, member or `pub` item. `pub(crate)` for `own_row_number_detail` is the one new visibility.
4. S-1 written in more than one product place, or with other words.
5. A changed word in any other refusal, or an arm of `Display` that another detail can reach.
6. A new statement, read or connection at the open; DuckDB's row-number option asked for; the column's type or values read to decide.
7. The check reached by an open with an `id` or a declared column, or made on names after renaming.
8. A product line of the shell, the kernel or the protocol crate; a change of `protocol/skp/SKP-V0.md` other than the one dated note of §2.4.
9. A dependency, a lockfile, a workflow or an installed version changed.
10. A file outside §7's table; an edit above the end of ADR-016; an edit of `engine/tests/session_identity.rs`, `engine/tests/lod_tier_builder.rs` or item 107.
11. A changed assertion in an existing test.
12. An OBSERVED line copied from main, or one that names a commit at which the mutation was not observed.
13. The probe, its files or a git conflict marker in the diff.
14. Words of §2.3 or §2.4 that the advisor has not ruled for this branch, or a sentence there on a choice to open by row position or on Recover.
15. A changed tag message or changed release notes.
16. A claim of speed.

## §9 Order and gates

1. **Form gates:** the architect and the reviewer each read the whole draft, §2.2 and §2.2a against the branch's code first.
2. This form is committed on main before any code. After twin 2 has merged, an amendment names the base.
3. **One worker builds.** Commits, in order: the product change with the engine's tests; the fixture with K1, P1 and W1; the OBSERVED lines; `engine/README.md`; ADR-016's note, once ruled. R0 to R5 come before the build gates.
4. **R6 and R7**, then **both build gates.** Each reads the whole range `origin/release/v0.2...HEAD`. Each says posture (a), (b) and (c) in its own words, that the literal stands, and that no way to an open goes round the check. Each brings a clause table for §2.3 and §2.4.
5. **The words.** The advisor rules them. They go in as one commit of words only, which the reviewer reads narrowly.
6. **The closing amendment** goes on main: references and hashes. **The pull request's body** says in plain words, near its top:
   - what a user sees before and after; that `release/v0.2` had the fault before this twin; and, if v0.2.0 is still not tagged then, that no release has it;
   - that a file with this column and no column that can serve does not open any more, though it opened on the branch before;
   - that a project saved over such a file with no declared column is refused, and what to do;
   - that the literal is unchanged;
   - that a declared name which the file holds, but which is read under another name, is still refused with "the file has no such column";
   - which false sentences of the status line twins 4 and 5 have yet to answer.
7. **The merge** is a merge commit into `release/v0.2`, on the advisor's check, after the macOS job has given its result. The next twin's branch is cut from the tip after it.

- **Turn:** one worker on the machine at a time (ADV-2026-12-24-21 item 11).
- **Operator:** no new walkthrough row. R5 shows it in the app.

## §10 Amendments

*Opens empty; append-only.*

### Amendment 1, 2026-12-24 (before any code; it names the base, as the Base line of this form's head orders)

1. **The base** is `b4ce48ea49fb838d2a75999988086c60863b69d7`, the tip of `release/v0.2`: the merge of the second twin, pull request 487 (`state/consults/merge-checks/PR-487-d3461de2f905.md`). Its first parent is `d1769d5cc11063c04f0d6bf8fdf111ebdc01d922`, the merge of the first twin, so nothing else came onto the branch.
2. **The ground is as this form read it.** By a script: from `514f9e11f640ec9a53b3dcfa6528020263ee4bed` to the base, no file differs in `engine/src`, `kernel/src`, `protocol/`, `frontends/shell/src/admission` or `frontends/shell/src/skp`. The two twins before this one changed 14 files; of the files that §7 lists for this one they changed `KNOWN-LIMITATIONS.md` alone, as §7 says of them. One of the 14 is a test file of the kernel, `kernel/tests/manual_walkthrough_fixtures.rs`, which gained the generator of the second twin's fixture; this form names no line of it.

### Amendment 2, 2026-12-25 (the closing amendment, written after the results were seen; pull request 490 at `97de090b1b510fc33ca0d4a2dfa8236a9cea407e`)

References and hashes only. No code and no test changes with this amendment.

- **The commits,** on the base `b4ce48ea49fb838d2a75999988086c60863b69d7`: 4c2da0fb4 the refusal with its tests, 64f99626a the wire fixture and what reads it, a41e5e62f the lines of the observed mutations, 79730ba29 the engine's index, be12f5da1 the ruled words with four comment lines, 3d84a1731 the note at ADR-016, 97de090b1 three pairs of words in one source comment. Both build gates read the range up to 79730ba29.
- **The words.** ADV-2026-12-25-08 (`state/directives/2026-12-25-advisor-ruling-adv-2026-12-25-08-the-third-v0-2-twin-the-words-after-both-build-gates.md`) rules item 106 and one sentence of item 3 in `KNOWN-LIMITATIONS.md`, the exception in `QUICKSTART.md`, the note in `protocol/skp/SKP-V0.md` and the comment lines; ADV-2026-12-24-44 rules the note at ADR-016. ADV-2026-12-25-10 (`state/directives/2026-12-25-advisor-ruling-adv-2026-12-25-10-the-third-v0-2-twin-three-pairs-for-the-comment-under-item-106.md`) rules the three pairs for the source comment under item 106; they replace the comment in the fence of item 1 of ADV-2026-12-25-08. The comment line is 836 bytes, sha256 977a6cfe838e52739477fc87b36ccbe7a661d7d9f5a8d2f6b9b5412195bc64ec. That ruling asks for no second narrow read.
- **The gates.** Architect: PASS WITH NOTES (`state/consults/gates/2026-12-25-v0-2-twin-3-a-files-own-row-number-column-is-refused-build-gate-architect.md`). Reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-25-v0-2-twin-3-a-files-own-row-number-column-is-refused-build-gate-reviewer.md`). The reviewer's narrow read of the words at 3d84a1731: PASS WITH NOTES (`state/consults/gates/2026-12-25-v0-2-twin-3-a-files-own-row-number-column-is-refused-words-narrow-read-reviewer.md`). No finding blocked.
- **The runs.** R0 to R4 and R7: the worker's report (`state/consults/gates/2026-12-24-v0-2-twin-3-a-files-own-row-number-column-is-refused-build-worker-report.md`). R5 and R6, in the app: the tester's report (`state/consults/gates/2026-12-25-v0-2-twin-3-a-files-own-row-number-column-is-refused-the-apps-runs-tester-report.md`); no stop of §5 was met. The app was not run again after 79730ba29, since only words and comments changed.
- **Two predictions of §5 missed.** R7 predicted that `verify-mutation` misses no test; at 79730ba29 it missed two, whose recorded mutations stand further from the test's name than the tool looks. Two comment words in be12f5da1 put that right, and at the head the tool finds all 12. R2 names a clippy run "as CI runs it"; no workflow of the branch or of main runs one, and none was run.
- **The size,** added plus removed from the base to the head: product 124, tests 616, words 30, in all 770 in 13 files. Every file is within its row of §7.
- **The checks at the head.** All 12 jobs are green, macOS among them (run 51747411769). The runs: DCO sign-off 51747411879; Exposure scan 51747411807; Governance CI — plan, queue, site 51747411761; Ported notices 51747386083; Ported notices 51747411755; Product CI — Rust workspace 51747411769; Product CI — shell 51747412489; Rust fmt 51747411951.
- **For the later merge** of `release/v0.2` into main: main's texts stand for the note at ADR-016, for items 106 and 3, for `QUICKSTART.md` and for the note in SKP-V0, by ADV-2026-12-24-44 item 10 and ADV-2026-12-25-08 item 9.
