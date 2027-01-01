VERDICT: PASS WITH NOTES - what draft 2 says of the files is true. It can be committed once the eleven texts below (W1 to W11) are entered. They are findings on words alone, and I ask for no second form gate.

REPORT PATH: state/consults/gates/2026-12-31-two-skills-for-the-custodian-form-gate-reviewer.md

Reviewed: form-draft-2.md (18070 bytes, no branch, no commit) against main @ e8e583d06 and the six package files.

- **Correctness:** no blocking finding.
- **Evidence:** no blocking finding. The two owed tests are the right two. The second needs two more assertions (W10).
- **Documentation:** W1 to W11, to be entered before the commit. None of them is the human's wording.

**For the advisor first:**
- **The number for `taken_out` can be wrong.** `light-batch.mjs after` counts every revert on the branch, also one made before the gate. The page tells the session to put that number in the gate log.
- **A binary file can pass as a comment.** A replaced app icon reads as a comment of no lines, and the check ends clean.
- **A ledger id can be taken twice.** After a rotation the script accepts an id that stands in the archive.
- **Where my words differ from the architect's:** gap 4 (W3) and the second owed test (W10).

## 1. The bytes

All six files equal the human's table in size and sha256, compared by a script. All use bare line feeds, and the line counts of section 2.1 are right. The four scripts in my checkout are the same bytes.

## 2. The tests

**With no change made:** `records.test.mjs` exit 0, 5 of 5. `light-batch.test.mjs` exit 0, 6 of 6.

**The form's eleven changes:** each turned its named test red, and no other.

| Test, as section 4 names it | Failing line in the test file |
|---|---|
| records: a whole batch | 58 |
| records: each refusal | 68, called from 69 |
| records: the check names what is wrong | 85 |
| records: an unnamed document | 99 |
| records: small readers and writers | 109 |
| light-batch: a clean batch and its body | 38 |
| light-batch: each breach | 53 |
| light-batch: after the review | 73 |
| light-batch: another branch | 84 |
| light-batch: a changed text, a changed old test | 95 |
| light-batch: kinds and paths | 105 |

I made the light-batch changes in a copy of that pair in my own folder, because the script loads nothing of the repository. Every change was taken back by copying from the input folder and compared.

**My own nine changes turned nothing red.** Each is a finding on the tests:
- A new node is written as `ready` with an order.
- The check does not name a ledger id used before.
- The block's `tip` is not written.
- `done` is written as null.
- `after` does not name a gated head that is not in the branch.
- `after` counts only the reverts made after the gated head. This is the right number, and no test tells the two apart.
- The 21 days are not read.
- The batch's bound on lines is not read (the form knows this one).
- The batch's bound on files is not read (the form knows this one).

## 3. `apply` against the real records

**A good batch.**
- The dry run changed nothing. The apply ended with exit 0 and clean, and so did `check` after it.
- The report is byte for byte.
- The gate log is equal up to the end of its last row, one row is added, and its ending is kept.
- The plan has one changed line, with its old text whole at the end.
- The ledger has four changed lines in the block (time, tip, id, count) and one added line.
- `queue.mjs --check` and `site.mjs --check` exit 0. Seven files changed and one was new.

**Refused with exit 2 and nothing written:** an existing document; two paths that leave the folder; a path under `state/questions/`; an unknown key; a block over 6,144 bytes; a status that carries a second line.

**Gap 1 is as told.** The dry run was not tried for this case. The apply wrote the document, the log, the plan, the ledger and the queue's two files, then `site.mjs` refused, exit 1. The second try was refused because the document was there, not because of the id (W1).

**Gap 2 is as told.** A document with a made-up first name was filed without a word.

**What the form does not tell yet:**
- A new node's `felt_verdict: true` and `budget_minutes` are dropped too (W3).
- `evidence` as an object without `pr` is written as a broken value, and the script ends clean. The plan check's own function names it for a closed node (W3).
- A `proposed` node can be given `ready`, and the script ends clean (W6).
- After a rotation, worked out in memory: without `position` the first batch ends in R5, as the architect says. With it the batch is clean, and so is the next one. The used id 1231a is accepted again (W2).
- A report whose first line has the bare verdict: `apply` asks for `verdict`. A FAIL filed with no row, or with a PASS row given by hand, ends clean in the check (W4, item 9).
- A wrong count typed into the entry is not named when the block's count is right. That is the architect's F6, seen now.

After each trial everything was put back, and the checkout showed no change.

## 4. `check --rev`

I ran it on all 42 records commits since 2026-12-28. All ended clean, with two LOOK lines. My six:

| Commit | Result | Read by hand |
|---|---|---|
| f7d50c3bd (1231p) | clean | true, no gate report in it |
| 2dc0e5de1 (1231o) | clean | its one gate report has its row, but the script never read that report: its first line lacks the word `VERDICT:` |
| 5c599b5e2 (1231l) | clean | true, one gate report and one new row |
| b85214a12 (1231b) | clean | true, three gate reports and three new rows; a fourth report gives words and no verdict |
| 18c3125f0 (1230g) | one LOOK | true, no added line names that worker's report |
| 0fa28e09a (1230f) | one LOOK | true, the same |

There was no R finding to judge. Of 606 architect and reviewer reports filed in December, one has the bare verdict.

## 5. `light-batch.mjs`

The commits were made on a detached head, so no branch is left behind.

| Case | What it did | Does the form tell it truly? |
|---|---|---|
| Three clean items with a declared test | clean, one true LOOK | yes |
| `body` on it | the list, then the declaring commit's whole message with its sign-off line, a name and an address | not told (W5) |
| A changed code line with `*` in front (engine/src/cancel.rs:384) | kind Comment, clean, no LOOK | yes, gap 5 |
| One item of 160 lines; 303 lines in three items; 13 files in two | one finding each | yes |
| A hook and a script | two findings | yes |
| A capability text and the preregistration template | clean, one LOOK on the first | yes, gap 6 |
| A new test inside a Rust source file | a finding | yes, gap 6 |
| A whole item reverted after the gate | clean, `taken_out` 1 | yes |
| Then a merge of another line that changes a product line | `after` calls it main taken in, `check` is clean | yes, section 2.3 |
| An item reverted before the gate | `after` gives 1 where the reviewer took out none, and 2 where they took out one | not told (W4, item 7) |
| A replaced icon; a changed file mode | Comment, 0 lines, clean | not told (W4, item 8) |
| A product file with an accent in its name | beside a document: not listed, clean; alone: exit 2 | not told (W4, item 8) |

## 6. Draft 2, sentence by sentence

**True as seen:** sections 0, 1, 2.1, 2.2, 2.7, 3, 6, 7 and 8. Section 2.3 is true and leaves out one thing. Gaps 1 to 6 are true. Gaps 1, 3 and 4 are not whole.

**The two owed tests.**
- They are the right two. I wrote a trial version of both: 63 lines with the two added assertions, so 90 is enough.
- The four named changes turn them red by name. So do three more: the two following scripts not run, a new node written as `ready`, and the tip not written.
- The folder needs seven scripts of `scripts/plan/` and four of `scripts/hooks/`, not the plan's alone.

**A third test is not owed.** A test of the `taken_out` number would pin a fault. A gated head outside the branch was also named by its extra commits in my run. So prediction 2, thirteen tests, stands.

**Section 5.** The stops are right, and none stops the piece for nothing. Prediction 1 has now been seen for the sixteen commits 1231a to 1231p (W11).

**Section 9.** It does not say whether the skills stay in use between the week's end and the human's decision. That is the advisor's to say, and it does not hold the commit.

## 7. What the pages tell a session to do

**No step leaves out a gate or a check.** The records gate, the one gate of the lane and the form's five answers all stand in the pages. These places rub against a rule:
- **`light-batch`, after the gate, step 2:** the number for `taken_out` is wrong when an item came out before the gate (section 39 and the lane's form).
- **`light-batch`, after the gate, step 1:** it names `git revert` without a sign-off. By my reading of the commit hook, such a commit is refused, so nothing gets past.
- **`light-batch`, after the gate:** it does not name CI at the new head. The lane's form does, and the page sends the reader there first.
- **`file-records`, step 1:** it forbids giving a verdict, while the script asks for one when the first line has it bare.
- **`file-records`, step 3:** it lets `attempt` carry the count for the stop rule. The log's number counts one gate's rows. Section 39 (ii) counts all of a piece's FAILs.
- **The ledger's rotation** (section 33, and ADV-2026-12-31-41 item 2): the page has no step for it. The rotation script refuses once a batch has been written, so it runs before (W6).
- **Placing a `proposed` node** is the human's (section 1). Neither the page nor the script holds that back (W6).

**What `allowed-tools` gives.** With `file-records` loaded, Read and Write of any file, and the script, need no question. The script also reads any file that a batch names as `from`. With `light-batch` loaded, the same holds for Read, Grep and its script. On 2026-12-31 no tracked setting allows a call beforehand, so a Write without a question is new. No key in either page keeps its loading to the human, and the description tells the session when to use it. The section 5 stop is not met, because the human approved these bytes. The advisor should tell them before the merge (W7).

## 8. Dependency

None. The scripts and tests load Node's own library and files of this repository. Git is already used.

## 9. Security posture

- (a) What the app exposes, docs/09: changes nothing.
- (b) How the data plane admits a consumer, ADR-019 and ADR-020: changes nothing.
- (c) What the page may call: changes nothing.

## The words

Each OLD text stands exactly once in draft 2. I entered all eleven in a copy, and `verify-cites` passes on it.

**W1, gap 1.** Seen in the second try.

OLD
```
and the same batch cannot be run again because its ledger id is used.
```
NEW
```
and the same batch cannot be run again: its document is there already, or, where it files none, its ledger id is used.
```

**W2, gap 3.** `planBatch` reads the living ledger only.

OLD
```
For that batch the custodian gives `position` whole in `flush`.
```
NEW
```
For that batch the custodian gives `position` whole in `flush`. The script also looks for a used ledger id in the living ledger alone. After a rotation it takes an id that stands in the archive again, and ends clean. The custodian picks the next id by hand.
```

**W3, gap 4.** The architect's list is not whole. Also, their F2 says every other unknown key is refused by name, and that is not so for a file's keys.

OLD
```
4. **Some keys are dropped without a refusal:** any key of a gate row that the page does not name, such as `record`, and in a new node `needs_human`, `order` and `status`.
```
NEW
```
4. **Some keys are dropped without a refusal:** any key of a gate row that the page does not name, such as `record`; any key of a file but `from` and `to`; and in a new node every key that the script does not take, among them `needs_human`, `order`, `status`, `felt_verdict` and `budget_minutes`. A new node that waits for the human's felt verdict therefore says `false` there until the custodian sets it by hand. An `evidence` given as an object without `pr` is written as a broken value, and the script ends clean. For a closed node the plan check of the records gate names it.
```

**W4, three more gaps.** Seen in answers 3 and 5.

OLD
```
All of them go to the advisor with the gates' reports. The files stay as they are until the human has said otherwise. The reviewer's five answers for each item stay the guard for 5 and 6.
```
NEW
```
7. **`after` counts every revert on the branch, also one made before the gate.** The log's `taken_out` is what the reviewer took out. Where an item came out before the gate, the number that `after` prints is too high. The custodian then counts the lines that `after` prints with "takes out", one for each revert after the gated head.
8. **`light-batch.mjs check` is blind to a change that git shows without lines.** A replaced binary file, such as the app's icon, and a changed file mode read as a comment of no lines, and the check ends clean. A file whose name git puts in quotes, such as one with an accent, is not listed: beside another file its lines count for that one, and alone in the first item it ends the script with exit code 2.
9. **A report's verdict is read only behind the word `VERDICT:`.** For a first line that begins with the bare verdict, `apply` asks for `verdict` in the row, and `check` says nothing when the report has no row or a row with another verdict. The report of pull request 536 in 2dc0e5de1 is such a one. There the first line does give a verdict, so the custodian gives it in the row as it stands and compares the two by eye.

All of them go to the advisor with the gates' reports. The files stay as they are until the human has said otherwise. The reviewer's five answers for each item stay the guard for 5, 6 and 8.
```

**W5, section 2.3.**

OLD
```
- `body` prints the list for the pull request.
```
NEW
```
- `body` prints the list for the pull request. Under it stands the whole message of the commit that declares the tests, its closing lines too. One of those holds a name and an address, and the custodian cuts them before the text goes into a pull request.
```

**W6, section 2.5.**

OLD
```
- It stages nothing. The custodian stages the named paths.
```
NEW
```
- It stages nothing. The custodian stages the named paths.
- It does not rotate the ledger. `scripts/plan/rotate-cut-state.mjs` refuses while a tracked file is changed, so the custodian runs it before a batch and not after one (ADV-2026-12-31-41, item 2). The note that `records.mjs` prints about it still names the next session start.
- It lets a batch give a `proposed` node another status. To place such a node is the human's (`governance/AUTONOMY.md` section 1), and the custodian keeps that.
```

**W7, section 2.6.**

OLD
```
and the advisor tells the human in plain words that `Write` has no path.
```
NEW
```
and the advisor tells the human in plain words, before the merge, that `Write` has no path and that neither page keeps its loading to the human.
```

**W8, section 2.6.**

OLD
```
The custodian's session alone uses them.
```
NEW
```
By this form the custodian's session alone uses them. Nothing in the pages holds another main session of this repository back.
```

**W9, section 4.**

OLD
```
the case of section 2.4 item 1; `apply` as a command, with its writing and its two following scripts.
```
NEW
```
the case of section 2.4 item 1; `apply` as a command, with its writing and its two following scripts. The reviewer's own changes at the form's gate turned no test red in seven more places: a new node is always `proposed` with `order: null`; the block's `tip` is written; `done` is written as given; the check names a ledger id used before; `after` names a gated head that is not in the branch; the number that `after` gives for `taken_out`; the 21 days of section 2.3.
```

**W10, section 4, the second owed test.** It adds to the architect's W5. The placing of a node is the human's, so a test should hold it.

OLD
```
- records: apply as a command, in a small git folder that the test makes, with copies of the plan's scripts. A refused batch and a dry run leave every file as it was. A good batch ends with exit code 0, and the document, the row, the ledger line, the queue and the site are there. The changes that turn it red: the dry run does not return before the writing; the loop that writes the files is left out.
```
NEW
```
- records: apply as a command, in a small git folder that the test makes, with copies of the scripts it runs and of those they load. A refused batch and a dry run leave every file as it was. A good batch ends with exit code 0, and the document, the row, the ledger line, the queue and the site are there. The good batch also brings a new node that asks for `ready` and an order, and the plan has it as `proposed` with `order: null`. The block's `tip` is the folder's head. The changes that turn it red: the dry run does not return before the writing; the loop that writes the files is left out; the two following scripts are not run; a new node is written as `ready`; the tip is not written.
```

**W11, section 5.** A result now seen may not stand as a prediction alone.

OLD
```
- `records.mjs check --rev` on f7d50c3bd and on 2dc0e5de1 ended clean.
```
NEW
```
- `records.mjs check --rev` on f7d50c3bd and on 2dc0e5de1 ended clean. The reviewer's form gate ran it on the sixteen records commits 1231a to 1231p, and all ended clean with no LOOK. For those sixteen, prediction 1 below is no prediction.
```

## Faults in the files, for the advisor and the human

The architect's F1 to F6 stand; F2 needs the correction in W3. New:
- **R1, `light-batch.mjs`:** `after` gives a `taken_out` that is too high when an item came out before the gate. It goes into the gate log, so I would correct it first, together with F1.
- **R2, `light-batch.mjs`:** a replaced binary file and a changed mode pass as a comment. A quoted file name is not seen, or it ends the script.
- **R3, `records.mjs`:** a used id in an archived ledger is not found.
- **R4, `records.mjs`:** a bare verdict on a report's first line is not read, and the check is silent about it.
- **R5, `records.mjs`:** `evidence` without `pr` is written broken.
- **R6, `light-batch.mjs`:** `body` prints the sign-off line.
- **R7, `records.mjs`, by reading only:** an unknown flag is not refused, so a misspelt `--dry-run` would write.

## What I did not establish

- I did not run the whole script-test command, so prediction 2 is not seen.
- `verify-quotes` was not run on the form. My two calls used options it does not have, and both ended in an error.
- What Claude Code does with `allowed-tools`, and that a session can load a page by itself, I know in general and did not observe.
- The rotation case was worked out in memory with the rotation script's own function, not by a real rotation.
- The plan node and the messages that the form names are not at e8e583d06. They come with the ledger and have to be on main before the form is committed.
- macOS and Linux were not run.

One search loop of mine was still running at the end. I stopped that one process, and nothing here rests on it. My made commits belong to no branch.

No permission refused a call. In one trial git did not complete a merge I had made without a sign-off, and it did not say why. I made the merge again with a sign-off, as the brief asks for commits.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
