VERDICT: PASS WITH NOTES — v0.2 twin 3 at 79730ba29, architect: beyond the approved piece nothing; rows of 2.2a right 15 of 15; ways to an open 5, round the check 0; the refusal honest under skp/0.14 yes; untrue clauses: the note 0, item 106 1, item 3 0, QUICKSTART 1, engine README 0, SKP-V0 0; other texts made untrue 2 (both known and ruled to stay); sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: `cut/v0-2-a-files-own-row-number-column-is-refused @ 79730ba29d4ade202b73ac7c708282e42d459a9b`, range from b4ce48ea49fb838d2a75999988086c60863b69d7.

I read only. I ran no build, test or script. Results of runs below are the worker's, and I say so each time. **The reports of R5 (the app) and R6 (the suites) were not in the folder given to me.** This verdict is on the code, the tests as written and the words. It does not say that the app was seen to refuse such a file.

## 1. What the human approved
- **Beyond the third piece: nothing.** The range is the refusal, its fixture and readers, the recorded mutations and the owner's index.
- **Every product line is the piece's or ordered by §2.2.**
  - As in the piece: `own_row_number_column`, `row_position_not_readable`, the new argument of `admit_identity`, the check in its no-field arm, and the sentence on `FILE_ROW_NUMBER_COLUMN`.
  - Ordered by §2.2 and different from main: `own_row_number_detail`, and the guarded arm of `EngineError`'s `Display`.
- **Nothing of §2.6 is carried:** no S-2, no S-3 or choice, no `identity_source`, no `rowPositionOffer`, no literal, no line in `commands.rs`, `kernel/src/skp.rs` or `lod_tier_builder.rs`.

## 2. The repair on this branch
**It stands without main's other pieces.** It needs the footer's own names (`read_file_names`, `case_matches`) and the one read spelling (`read_parquet_file_only`). Both are on the branch.

| Row | Right? | What I read |
|---|---|---|
| D1 | yes | one check, in the no-field arm of `admit_identity`, after the `Mapped` refusal and before `new_session_ordinal` |
| D2 | yes | no `set_aside_file_id` on the branch |
| D3 | yes | `case_matches` on the top level; `NameNode` has two members |
| D4 | yes | `read_parquet_file_only` sets `hive_partitioning = 0` |
| D5 | yes | three members; the arm's condition is the detail |
| D6 | yes | three fields; K1 and P1 match |
| D7 | yes | no sentence of SKP-V0 says a file with no `id` always opens (searched whole; §4, §5, §8 and §11.3 read) |
| D8 | yes | `RefusalBlock` shows message and fields; `formFamilyForCode` gives `identity` |
| D9 | yes | `runAdmitPath` gives a reopen no form; `ENGINE_REFUSAL_NOTICE` stands beside the refusal |
| D10 | yes | `candidate_identity_columns` takes `Int64` and `UInt64` only; the form's hint names the other widths |
| D11 | yes | `build_tiers` takes an open dataset and has no product caller |
| D12 | yes | the declared arm still says "the file has no such column" |
| D13 to D15 | yes | words only for D13 and D14; publish is unchanged |

**Every caller that makes a dataset.** `Dataset` is built in one place, `open_inner`, which calls `admit_identity` once. Five constructors reach it:
- `open`, used by the kernel's `Catalog::open` (the slice host in `kernel/src/main.rs`), by `kernel/src/bin/publish-bundle.rs` and by `kernel/examples/time-open.rs`;
- `open_cancellable`, used by `Catalog::open_cancellable`, through `SkpHost::open_under`, for `open_dataset` and for `Projects::open_project`;
- `open_with_asserted_crs`, `open_with_declared_identity` and `open_with_connections`, for tests and tools.

The form's §2.1 table leaves out the slice host and `time-open`. Both go through the check, so this is only a gap in the table.

**A way round the check: none found.** The names checked are the file's own, before any renaming. With two spellings in one file, the first is found and named. A folder named `file_row_number=...` adds no column.

**A file refused that should open: none beyond the declared loss.** A longer name, a field inside a column, a file with an `id`, and a passing declared column all go past the check. A file whose own column equals the row positions is refused at a plain open. The form declares that.

## 3. The wire without a new literal
**Honest under `skp/0.14`.**
- SKP-V0 §4 item 13 asks for a new version string for a field change. No field changes.
- §5 says that the code is the variant's name, that `message` is the `Display` text verbatim, and that `fields` are the variant's own. All three hold: the variant's `Display` itself changed, and `error_of` passes it on.
- `detail` is free text, with no closed set of values that grows. §8 has notes of the same kind with no literal change, for example "open_dataset refuses a name closed during its admission".
- docs/10 lists an error taxonomy and docs/04 speaks of the shared API. Neither is touched, and nothing bulk crosses the control plane.

**A client that knows only the three fields reads it rightly.** It shows `message` and offers `candidate_columns`. W1 passes the fixture through the shell's own `formatRefusal`, `formFamilyForCode` and `splitCandidateColumns`. K1 holds that fixture equal to the host's real `SkpError`. So the seam is proven from the real shape.

**No other detail can reach the new arm.** The others are "the file has no such column", the U+0000 fact, the type text, the negative value and the repeated values. None can equal S-1. A declared name goes into `column`, never into `detail`.

## 4. ADR-016's note
Read against the branch's ADR whole and against main's end from Amendment 3 on.

| Clause (paraphrase) | True? | Symbol or test |
|---|---|---|
| Amendment 1 item 1 identifies by row position, read under that name | true | `IdSource::source_column`, `FILE_ROW_NUMBER_COLUMN` |
| a read of the name returns the file's own column, in any A-to-Z case | true | `read_parquet_file_only` asks for no row number; O1, O2; the worker's R4 |
| DuckDB's own option refuses such a file | true by the worker's R4 | not product code; I did not run it |
| the session tier does not serve it; refused whatever type or values | true | `own_row_number_column` reads neither; O3 |
| the user can declare a column, that one included | true | declared path of `admit_identity`; O6, K1 |
| a serving `id` or a passing declared column opens as before | true | O5, O6 |
| italic line: this branch has neither Amendment 3 nor the Note 2026-11-26 | true | the branch's ADR ends at the Note 2026-11-09 |

- **No contradiction** with the Decision (refusal is the default), with Amendment 1 (it narrows whom the tier serves and changes no rule of it) or with the Note 2026-11-09 (types).
- **Main's note will stand alone.** It holds everything this one says.
- I sign the text fenced in ADV-2026-12-24-44 item 8 as it stands.

## 5. Clause tables
**Item 106**, proposed:

| Clause | True? | Symbol or test |
|---|---|---|
| Item 3 says such a file opens by position | true | item 3's paragraph on v0.2.0 |
| the exception; refused whatever the column holds; in capitals or not | true | O2, O3 |
| because the app reads the row position under that name | true | `IdSource::source_column` |
| the app then asks you to declare | true | `formFamilyForCode`; W1 |
| the list names 64-bit columns only; type a narrower one | true | `candidate_identity_columns`; `IdentityDeclarationForm`, `admit_column_type` |
| that column too, on those terms | true | O6; type, negative and count checks (a missing value lowers the distinct count) |
| no column can serve, no open | true | no other route on this branch |
| **a project saved with no declared column, whose file has such a column, is refused** | **untrue** when the file also has an `id` that serves | that project reopens as `file:id`; O5; `mapped_column` in `dataset_ref.rs` saves nothing for it |
| no form there; open the file, declare, another folder | true | `runAdmitPath`; `skp.project_folder_holds_project`, SKP-V0 §11.3 |
| filter, style and view are not taken over | true | opening a file reads no project |

**Item 3's sentence:** every clause true. It joins its paragraph without contradiction: "This is the one case in which a row position stands in for identity" still holds.

**QUICKSTART:** true for the name in small letters. **Untrue for a file whose column is `FILE_ROW_NUMBER`:** the sentence then says that the file opens, and it does not (O2). "Item 106" is understood there, since the page names `KNOWN-LIMITATIONS.md` in the same section.

**engine/README.md** (landed): all true. The two index pointers name tests that exist, O1 and K1. "In any letter case" means A to Z.

**SKP-V0's dated note:** every clause true. Two points:
- **The place is ambiguous.** "§8, after its last dated note" can be read as before the `skp/0.14` entry, because that entry follows the last note. §8 is append-only, "only added to below" (verbatim). The note belongs at the end of §8, after the `skp/0.14` entry and before section 9.
- **The other notes of §8 say what became of the fixtures and the data plane.** This one should too: a fixture is added.

**Other texts of the branch.** I went through the limitation items for what they say of opening or identity (3, 9, 10, 20, 22, 31, 53, 62, 74, 85, 98 to 103, 107), the walkthrough's rows A, C, I and N on files with no `id` or a refused identity, QUICKSTART whole, README, and the owner's index. **Two general sentences now have an exception:**
- README, "and so does a file with no `id` column" (paraphrase). ADV-2026-12-24-44 item 5 rules it stays.
- the release notes, "A file with no `id` column now opens." They wait for the human's new texts (ADV-2026-12-24-21 item 10).

The walkthrough's rows C2, C3, I4 to I6 and N1 to N3 stay true. Their files have no such column.

## 6. What the user loses
- **The documents say the main loss plainly:** "If no column of the file can serve, the app does not open it."
- **Two parts are in the form and not so directly in the documents.** One is that declaring costs a check of the whole file. The declaration form says so on the screen, so no user meets it unsaid. The other is a file whose own column equals the row positions; "whatever that column holds" covers it.
- **The way out can be followed.** The message names the column in the file's own spelling, and the form appears with nothing picked.
- **A file whose only usable column is narrower than 64 bits:** the list is not drawn at all, only "Or type a column name". The hint there says that other integer widths may be admitted by name. The user must know the column's name, because the panel does not list it. Item 106 says to type it.

## 7. The amendments
There is one.

| Item | Right? | Whole? |
|---|---|---|
| 1, the base | yes: b4ce48ea49fb838d2a75999988086c60863b69d7, as in the brief and in the range | yes |
| 2, the ground | yes by what I read: the places of §2.2a stand at the base as the form has them, and only `KNOWN-LIMITATIONS.md` is shared | yes; I did not run its script again |

## 8. Section 8 at HEAD
**Clear, 1 to 16.** Where a reader might stop:
- **4:** S-1 is written in one product place, `own_row_number_detail`. The test and the fixture hold copies, as they must.
- **5:** no other refusal's words change, and no other detail reaches the arm.
- **8:** no product line of shell, kernel or protocol. SKP-V0 is untouched so far.
- **12:** the OBSERVED lines name 64f99626a, a commit of this branch, where the worker says he saw them.
- **14:** `engine/README.md` landed before a ruling on its words. §9 step 3 orders that commit there, and the sentence is main's.

**Size:** 746 lines in 9 files. No file is over its ceiling; `fixtures.rs` is exactly at 34. The words still to come fit under 861.

## 9. The pull request's body
None was given to me, so I can only say what it must hold. §9 step 6 is right, with these points:
- **Before and after**, with its limit: a file with no `id` column, no declared column and a column of its own named `file_row_number`, in capitals or not.
- **What v0.1.0 did:** it refused every file with no `id` and no declared column. So no release has the fault, if v0.2.0 is still not tagged.
- **The loss,** in the words of section 6.
- **The saved project,** with the corrected condition: and no `id` column.
- **The literal stays `skp/0.14`;** three fields as before.
- **S-2 is not carried.** Its error text is still "the file has no such column".
- **For twins 4 and 5:** the line can still say that all features are shown after a filter and a move made before the first data (twin 4), and after the window is made larger or a saved view is restored (twin 5).
- **What was run and what was not:** no clippy; `verify-mutation` failed for two names; R5 and R6 only if their reports are filed.

## 10. What twins 4 and 5 will meet
**Nothing here makes them harder or wrong.** Neither names a product file of this twin.
- Twin 4's condition holds: this twin changes neither of its two product files.
- Twin 5's row D17 says that the limitations end at item 107, or later. That stays true, because item 106 goes before 107.
- Lines move in `KNOWN-LIMITATIONS.md`. Both forms read their places again at their own base.

## 11. The human's three rules of 2026-12-17
- An operation says which records it will use, beside its button: **kept.** The declaration form still says that the whole dataset is checked. This twin changes no line of it.
- Scrolling never changes a control that is not open: **kept.** Not touched.
- Opening a tool never moves the map: **kept.** Not touched. A refused open puts nothing on the map.

## 12. Posture
Posture (a), docs/09: changes nothing. No statement, engine setting, extension or grant is added. The file's column name goes into a message and not into SQL, and it can only be a case variant of one fixed name.

Posture (b), the data plane's admission of a consumer, ADR-019 and ADR-020: changes nothing. Ticket, token, origin check and loopback bind are not touched. A refused open leaves no dataset to ask a ticket for.

Posture (c), the page's calls, the commands and `capabilities/`: changes nothing. Eight commands with the same members. Fewer files open.

**docs/01, docs/02, ADR-006, docs/08:** no violation. The engine decides, the kernel passes it on, the shell reads it. An open keeps its class. Names already in memory are compared, and no speed is claimed.

## Findings
None blocks.

| # | Class | Finding | What follows |
|---|---|---|---|
| F1 | Correctness, of words not yet on the branch | Item 106's sentence on a saved project is untrue for a file with an `id` that serves. The words are the advisor's, not the human's | the words below, before the words commit |
| F2 | Correctness, of words not yet on the branch | QUICKSTART's exception leaves out the name in capitals. The words are a proposal of the form, not the human's | the words below |
| F3 | Evidence | R5 and R6 were not before me. §9 step 3 puts R5 before the build gates | their reports are filed and read before the merge. If one gives a stop of §5, this verdict does not cover it |
| F4 | Evidence | §5's R7 predicted no miss of `verify-mutation`. The worker's run failed for O2 and W1. The tool looks for the test's name within 500 characters of the word "mutation". Both tests do have recorded mutations with OBSERVED lines, so the mutations are there and the prediction was wrong. No workflow of the branch runs the tool | the closing amendment records the missed prediction. A comment that puts the test's name beside "Mutation" may go with the words commit |
| F5 | Evidence | §5's R2 names `cargo clippy` as CI runs it. No workflow of the branch runs it, and by order it was not run | the closing amendment says so |
| F6 | Documentation, before the merge | The place of SKP-V0's note is ambiguous, and it is silent on the fixture | the words and the place below |
| F7 | Documentation, before the merge | In `engine/src/error.rs`, the doc comment of `LodRefused` still counts ADR-016's causes as four, while `IdentityUnusable` now says five | change the count or drop it, with the words commit |
| F8 | Documentation, note only | O2's comment predicted that M5 is seen on `detail`; the OBSERVED line says `column` | none; the record is honest |

F1 and F2 are untrue sentences, but neither is on the branch, so they do not fail the code at HEAD. Landed as they are, they would.

**Architecture:** no finding, and no new ADR is needed. The note of section 4 is enough.

## Corrected words
**F1, item 106, the one sentence.** Checked by clause: "no `id` column" by the no-field arm of `admit_identity`; "no declaration form" by `runAdmitPath`; "another folder" by SKP-V0 §11.3.

```
A project that was saved with no declared column, and whose file has such a column and no `id` column, is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save a project in another folder.
```

**F2, QUICKSTART, the insertion after "column".** Checked by `case_matches` and O2.

```
(unless it has a column of its own named `file_row_number`, in capitals or not, item 106)
```

**F6, SKP-V0's note, whole**, at the end of §8, after the `skp/0.14` entry and before section 9. The added sentences are checked by the range's list of files: one fixture added, none changed, nothing under `protocol/data-plane/`. The date is the advisor's to set.

```
> **Dated note (2026-12-24; no literal change).** `engine.identity_unusable` has one more cause: an open with no `id` column and no declared column, of a file with a column of its own named `file_row_number`, in any A-to-Z letter case. `detail` names the column and the reason, and `message` is `refused: ` and that `detail`. No code, no key of `fields` and no member of `SkpError` is added, removed or renamed, so the literal stands at `skp/0.14` (§4 item 13). One error fixture is added, `v0-error-identity_unusable-own-row-number-column.json`; no existing fixture changes. `protocol/data-plane/` has an empty diff.
```

ADR-016's note, item 3's sentence and `engine/README.md` stand as proposed or as landed.

## For the advisor, in one place
1. Fence item 106 with F1's sentence, QUICKSTART with F2's, and SKP-V0's note with its place and date (F6).
2. ADR-016's note: signed as fenced.
3. **The later merge into main.** ADV-2026-12-24-44 item 10 names main's note and main's item 106. It does not name SKP-V0's note, item 3's sentence or QUICKSTART's. I propose that main's texts stand for these too. Main's `skp/0.19` entry already describes this cause with one more field, and "the literal stands at `skp/0.14`" would be untrue there.
4. The README line and the release notes: already ruled. Nothing new.

## Files read
**`D:/wt-data/twin3-bgate-1224/a`:** diff.txt, numstat.txt, log.txt and worker-report.md whole; piece-468.diff in part (not the engine test's body, not the fixtures).

**`D:/wt/read-v02-b4ce48ea`:**
- whole: `engine/src/identity.rs`, ADR-016, docs/09, docs/10, QUICKSTART.md, `IdentityDeclarationForm.tsx`, `RefusalBlock.tsx`, `formatRefusal.ts`;
- in part: `engine/src/dataset.rs`, `engine/src/error.rs`, `kernel/src/lib.rs`, `kernel/src/skp.rs`, `kernel/src/dataset_ref.rs`, `protocol/skp/SKP-V0.md`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`, `scripts/plan/verify-mutation.mjs`;
- by search only: README.md, engine/README.md, docs/04, ADR-019, ADR-020, `AdmissionPanel.tsx`, `openProject.ts`, `reopenNotices.ts`, the workflows.

**`D:/wt/read-main-80ba2677`:**
- whole: the twin's form, both form gates, ADV-2026-12-24-21, -34 and -44, ADV-2026-12-17-39, the approval of ADV-2026-12-23-37 and its approved draft;
- in part: twin 4's form, ADR-016 from Amendment 3 on, item 106, the human's message with the three rules;
- by search only: twin 5's form, SKP-V0.

**Folders listed:** the piece's folder `a`; on the branch `docs`, `docs/adr` (by name), `scripts` (by name); on main `governance/forms` (the twins' names), `state/consults` (names with own-row-number), `state/directives` (names of 2026-12-17).

## Not read
- The tester's report, R5 and R6: absent when I looked, at the start and again at the end.
- The body of the pull request: not given.
- docs/01 and docs/02 were not opened in this read; I judged by their digest in the project's instructions.
- Limitation items with no word on opening or identity: read by their headings only.
- `kernel/src/project/mod.rs`: by search only.

## Departures from the brief
- Several prints were over about 200 lines.
- Two reads were turned back for size and one search pattern could not be parsed; I read again in parts and wrote the pattern another way. Two file names I guessed did not exist.
- I did not measure my time.

REPORT PATH: state/consults/gates/2026-12-25-v0-2-twin-3-a-files-own-row-number-column-is-refused-build-gate-architect.md
No call was refused.

---

*Filed by the custodian as it arrived, (20853 bytes, sha256 5de7f808c3010070c8a4f216173540d75457aca783e93b448d1cf3237236852a). Its corrected words go to the advisor with those of the reviewer's build gate; the report of the runs in the app was not in yet when it read.*
