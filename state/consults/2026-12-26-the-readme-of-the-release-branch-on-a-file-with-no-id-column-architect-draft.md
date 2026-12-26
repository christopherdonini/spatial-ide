DRAFT: the README of release/v0.2 on a file with no id column; pairs 2; the sentence is the advisor's; other sentences too wide 0; main's README untrue too

Read at: the worktree the brief names at bad0096c2fe36a06fbbfd59cecf48e741f650b39; main at e843048b. I have no shell, so I took both commits from the brief and did not check them.

REPORT PATH: state/consults/2026-12-26-the-readme-of-the-release-branch-on-a-file-with-no-id-column-architect-draft.md

## 1. The change for the branch

`README.md`, section "What works today", first point. The OLD line stands once.

OLD
````text
  file with no `id` column;
````
NEW
````text
  file with no `id` column, unless it has a column of its own named `file_row_number`, in capitals
  or not;
````
The first new line is 98 columns by my count; the section already has lines that long.

Clauses against the code (`engine/src/dataset.rs`, `engine/src/identity.rs`):

| Clause | Check |
|---|---|
| a file with no `id` column opens | True. In `admit_identity`, no field `id` and no declared column ends in `DatasetIdentity::new_session_ordinal`. |
| unless it has a column of its own named `file_row_number` | True. The same arm first calls `own_row_number_column` and returns `row_position_not_readable`, an `IdentityUnusable` error. It compares names only, so the values do not matter. |
| in capitals or not | True. `case_matches` uses `eq_ignore_ascii_case`. Without these words the sentence stays untrue for a file that spells the name in capitals. |

- The words are those of item 3's last sentence and of the QUICKSTART.
- "Unless" does not say that such a file can never open. It opens once a column that can serve is declared, and item 106 says so. I left that out to keep the change small.

## 2. Whose sentence it is

The advisor's, under the delegation; not the human's.
- ADV-2026-12-17-34, item 1, holds the sentence in its fence with the same line breaks. Its opening says: "The words are mine. None of this is the human's words."
- ADV-2026-12-17-40 corrected other spans of that fence and left this one.
- The human's message filed on 2026-12-17 leaves the README to the advisor: "that you can do by yourself".
- The clause check of ADV-2026-12-17-34 marked the clause true (row 1.7). The third repair (pull request 490) came later and made it too wide.

## 3. The other public sentences of the branch

- **README, "First five minutes"** ("if it has an `id` column, one that can identify its features"): true as it stands. It lists what the QUICKSTART covers and does not say that every file without `id` opens. The ground given for these words in the clause check (row 3.3, in paraphrase: such a file needs nothing for identity) no longer holds for every file. The words themselves do not claim it.
- **QUICKSTART, section 2, the identity point:** true as it stands. The bold heading is short, but the second sentence after it carries the exception, the capitals and item 106.
- **KNOWN-LIMITATIONS, the opening:** true as it stands. It says nothing on identity or on which files open.
- **KNOWN-LIMITATIONS, item 3:** true as it stands. The v0.2.0 paragraph opens with the wide sentence, and its last sentence gives the exception and names item 106.
- **KNOWN-LIMITATIONS, item 106:** true as it stands. It repeats item 3's rule and states the exception next.

## 4. Main

Untrue there too. "What comes next" lists what the build of `release/v0.2` adds "As that branch stands", with files with no `id` column among them and no exception. The third repair is recorded done on that branch. These words are also the advisor's (ADV-2026-12-18-15, first in ADV-2026-12-17-34 item 10). The OLD line stands once.

OLD
````text
  no `id` column;
````
NEW
````text
  no `id` column, unless they have a column of their own named `file_row_number`, in capitals or
  not;
````
The first new line is 96 columns by my count. The same three code checks carry it. The rest of main's README speaks of v0.1.0 here and asks for an identity column, so it needs no change.

## To the advisor

1. Rule the branch pair, and whether it goes with the words piece. The records show no need for the human's word: the sentence is not theirs, and they left the README to you. Under `governance/AUTONOMY.md` §31 a worker then applies it with no re-gate, and the pull request's body lists it.
2. Rule the main pair, for the next words on main.
3. **A second exception in the same README sentence, outside this order.** It also says that a file of version 1.0.0 or 1.1.0 with no `crs` key opens. The engine refuses such a file when its coordinates cannot be longitude and latitude (`FormatDefaultContradicted`). Item 2 and the QUICKSTART declare this. The clause check knew of it and still marked the clause true (row 1.6). Once the sentence names one exception, a reader may take the other as absent. I drafted no pair. If you want one, it goes in the same edit, and main's line needs the same.
4. The release texts of v0.2.0 (ADV-2026-12-26-22 and -23) may repeat the wide sentence. I did not read them.

## Files read

- Branch: `README.md` lines 10 to 103; `QUICKSTART.md` lines 1 to 62; `KNOWN-LIMITATIONS.md` lines 1 to 84 and item 106; the parts of `engine/src/dataset.rs` and `engine/src/identity.rs` named above. Searches of all three documents for `id` and `file_row_number`, and of `engine/src` and `kernel/src` for `file_row_number` (none in `kernel/src`).
- Main: `README.md` lines 70 to 89 and searches; item 106; the plan's entry of the third repair.
- `state/`, in the main checkout, because the main worktree has no `state/directives`: ADV-2026-12-17-40 whole; the human's message of 2026-12-17 whole; searches in ADV-2026-12-17-34, ADV-2026-12-18-15, ADV-2026-12-26-24, the clause check of ADV-2026-12-17-34 and the first worker report of the docs-only piece.

## Not read

- The rest of these files; the shell's code; the engine's tests. Nothing was run.
- The other rulings of 2026-12-17 to 2026-12-19, beyond their names and search hits.
- Any other document on the branch.

No call was refused. Two searches gave no result (one pattern the tool rejected, one that ran past its time), and nothing above rests on them.

---

**Filed by the custodian as the architect gave it, unchanged. The checkout of main it was given was incomplete; it had been made under a time limit of 110 seconds, the likely cause. By a comparison of hashes, its README.md, KNOWN-LIMITATIONS.md and QUICKSTART.md were those of main at e843048b7. The checkout was removed after the report.**
