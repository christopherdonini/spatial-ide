# Two skills for the custodian, `file-records` and `light-batch`, with their scripts and tests: full preregistration

**Authority.** The plan node `two-skills-for-the-custodian-file-records-and-light-batch`. The human's approval ADV-2026-12-31-39, item 2 (`state/directives/2026-12-31-the-humans-message-adv-2026-12-31-39-approved.md`), and part 3 of the human's message to the advisor (`state/directives/2026-12-31-the-humans-message-to-the-advisor-seven-decisions-and-one-question.md`). ADV-2026-12-31-40, item 3.

**Drafted by** the custodian on 2026-12-31, from the package itself, the two filed messages, `governance/forms/root/LIGHT-LANE-STANDING-FORM.md` and `docs/PREREGISTRATION-TEMPLATE.md`, read at main e8e583d06. **Committed before the six files enter a branch.** Append-only once committed. An amendment made after a result has been seen says so in its first line.

**The class.** Full form and both gates, by `governance/AUTONOMY.md` section 40 (ii): the piece is over 260 changed lines, and each page carries a permission line. It also changes what a session of this project loads, which the human keeps to their own word.

---

## 0. Disclosure

- The six files are written already. A chat that the human worked with wrote them, and a second chat repeated their tests. By the human's message both are readings and no evidence. The gates check them like any other code.
- **The files are approved by their bytes.** The human's message lists the size and the sha256 of each, and a file that differs is not used. So this piece can enter them or stay out. It cannot correct them. What a gate finds in them goes to the advisor, and a changed file needs the human's word.
- The custodian has read all six whole and tried the two scripts before writing this form, in a checkout of their own at e8e583d06. What was seen stands in section 5 and is marked as seen before. Two gaps were found then, and the form's gate named more. All stand in section 2.4.
- The one source of a file's right content is the table in the human's message. The custodian compared the six hashes on 2026-12-31, and all were equal.

## 1. What this form may and may not claim

- It may claim that the six files are in the repository byte for byte, that their tests pass, that each test turns red under the change section 4 names, and what the scripts did in the runs of section 5.
- It claims no saving of time and no saving of tokens. The trial week counts. This form does not.
- **It changes no rule.** The records gate, `governance/AUTONOMY.md` and the standing form of the light lane stay as they are. A clean line from either script stands in for no check and no gate.
- No product code, no string the app shows, no wire, no CRS, no ADR, no dependency. No duration, no performance number, no docs/08 row.
- No ADR is amended here.

## 2. The change

### 2.1 The files

| Path | Bytes | Lines | What it is |
|---|---|---|---|
| `.claude/skills/file-records/SKILL.md` | 4047 | 61 | the page a session loads when records are filed |
| `.claude/skills/light-batch/SKILL.md` | 2288 | 31 | the page a session loads when a batch of the light lane is made |
| `scripts/plan/records.mjs` | 18851 | 304 | writes one batch of records, or checks one |
| `scripts/plan/records.test.mjs` | 7361 | 115 | its five tests |
| `scripts/plan/light-batch.mjs` | 12908 | 192 | reads a branch against the light lane's form |
| `scripts/plan/light-batch.test.mjs` | 5961 | 107 | its six tests |

Six new files, 810 lines added, none taken out. Nothing else in the repository changes but for the one test file of section 4. `.claude/skills/` does not exist today.

### 2.2 What `records.mjs` does

- `apply <batch.json>` works a whole batch out in memory: the copied documents, the gate-log rows, the edits of plan nodes, new proposed nodes, the ledger line and the continuity block. It checks them, then writes. Then it runs `scripts/plan/queue.mjs` and `scripts/plan/site.mjs`, and then its own `check`.
- `apply … --dry-run` prints what it would write and the rows with their attempt numbers. It writes nothing.
- `check` reads the working tree against HEAD, or a past commit with `--rev`. Its findings are named R1 to R6 in the file's head. A `LOOK` line is a filed document that the new text does not name.
- It commits nothing, publishes nothing, fetches nothing, deletes nothing and writes over no filed document.
- It takes its parts from the repository: `yamlSubset.mjs`, `plan.mjs`, `rotate-cut-state.mjs` for the size limit, and `scripts/hooks/flush.mjs` for the block's writer and its cap.

### 2.3 What `light-batch.mjs` does

- `check` reads a branch against main: items, lines and files against the form's bounds, the kind each item looks like, a list of paths that never enter, and the branches of `origin` that change the same file, as last fetched and only where their last commit is at most 21 days old. It takes each commit as one item. It cannot see that a commit holds two.
- `body` prints the list for the pull request. Under it stands the whole message of the commit that declares the tests, its closing lines too. One of those holds a name and an address, and the custodian cuts them before the text goes into a pull request.
- `after --reviewed <commit>` says whether after the gated head stand only reverts of whole items and merge commits. It calls every merge commit main taken in. It does not read what was merged, nor whether a conflict was solved by hand. The custodian and the gate read that.
- It changes nothing. It reads git alone.

### 2.4 The gaps known before the merge

1. **A case in which `apply` has written before it is refused.** The page and the script's head say that a refusal writes nothing. That holds for every check made in memory. It does not hold for a rule that only `site.mjs` knows, such as a plan summary with a number and its unit. Then the dry run passes, `apply` writes the documents, the log, the plan and the ledger, `queue.mjs` writes its two files, and `site.mjs` refuses. A write that fails half-way, on a full disk or a locked file, leaves the same state. The script ends with exit code 1 and an error that is not one of its own, and the same batch cannot be run again: its document is there already, or, where it files none, its ledger id is used. Seen on 2026-12-31 in the custodian's trial. **What the custodian does in that case:** takes the written files back with `git restore`, the queue's two files among them, removes the copied new ones after looking at each, corrects the text and runs again. So that this takes nothing else back, an edit by hand for the same commit is made after the batch has ended clean, or is staged before it. Each such case is counted in the trial.
2. **Nothing in the script looks for a personal matter.** It copies a document as it is. The custodian's own reading before a filing (ADV-2026-11-26-07) and the screen of names, addresses and paths stay, and they run before the batch is written.

3. **The findings R1 and R3 to R5 come after the writing.** The dry run does not run `check`. A report with no row, a path that does not exist, a wrong count or a ledger id that the block does not carry is named only when the batch is written, with exit code 1. The custodian corrects the written files before the commit. In a batch with gate rows, a wrong count typed into the ledger line is not named when the block's count is right. The custodian types no count there, as the page says. **The first batch after a rotation of the ledger is such a case:** the new ledger has no line with an id, so the script cannot renew the id in `position`. For that batch the custodian gives `position` whole in `flush`. The script also looks for a used ledger id in the living ledger alone. After a rotation it takes an id that stands in the archive again, and ends clean. The custodian picks the next id by hand.
4. **Some keys are dropped without a refusal:** any key of a gate row that the page does not name, such as `record`; any key of a file but `from` and `to`; and in a new node every key that the script does not take, among them `needs_human`, `order`, `status`, `felt_verdict` and `budget_minutes`. A new node that waits for the human's felt verdict therefore says `false` there until the custodian sets it by hand. An `evidence` given as an object without `pr` is written as a broken value, and the script ends clean. For a closed node the plan check of the records gate names it.
5. **`light-batch.mjs` can call a changed code line a comment.** Every changed line that begins with `*`, or with `#` but not `#[`, counts as one. A Rust assignment through a reference begins with `*`. An item of such lines alone reads as a comment, and the check ends clean.
6. **Its list of paths is not the whole of the standing form's.** It does not name the shell's `tauri.conf.json` and `capabilities/`, the checking scripts under `frontends/shell/`, or a document that sets rules and is not on its list, such as `docs/PREREGISTRATION-TEMPLATE.md`. A changed old test is a LOOK and no finding. `check` says nothing of a merge commit. The other way round, a new test inside a Rust source file is a finding, though the form admits it: there the standing form governs, and the custodian says so to the reviewer.

7. **`after` counts every revert on the branch, also one made before the gate.** The log's `taken_out` is what the reviewer took out. Where an item came out before the gate, the number that `after` prints is too high. The custodian then counts the lines that `after` prints with "takes out", one for each revert after the gated head.
8. **`light-batch.mjs check` is blind to a change that git shows without lines.** A replaced binary file that is no picture, such as `icon.ico`, and a changed file mode of a source file read as a comment of no lines, and the check ends clean. A picture, such as a `.png` icon of the app, is taken for a capture: beside another file it adds no kind and is not counted, and alone in an item it is a finding. A file whose name git puts in quotes, such as one with an accent, is not listed: after another file of its commit its lines count for that one, and as the first file of its commit, with changed lines, it ends the script with exit code 2.
9. **A report's verdict is read only behind the word `VERDICT:`.** For a first line that begins with the bare verdict, `apply` asks for `verdict` in the row, and `check` says nothing when the report has no row or a row with another verdict. The report of pull request 536 in 2dc0e5de1 is such a one. There the first line does give a verdict, so the custodian gives it in the row as it stands and compares the two by eye.
10. **Neither script refuses a flag that it does not know.** With a misspelt `--dry-run`, `apply` writes the batch. With a misspelt `--rev`, `check` reads the working tree. With a misspelt `--base` or `--head`, `light-batch.mjs` takes its default. The custodian reads the command before it runs, and takes back what was written by mistake as in 1.

All of them go to the advisor with the gates' reports. The files stay as they are until the human has said otherwise. The reviewer's five answers for each item stay the guard for 5, 6 and 8.

### 2.5 What a batch cannot do, and who does it

- It cannot append to a filed form, change a node's `needs_human`, `generation`, `order` or `merge`, or add a line to the quote check's baseline. It files only `.md` documents under `state/consults/`, `state/directives/`, `state/drafts/` and `governance/forms/`, so no captures and nothing under `state/questions/`. The custodian does these by a script of their own in the same commit, as today.
- It does not count a piece's FAILs for the stop rule (`governance/AUTONOMY.md` section 39 (ii)). It numbers the rows of the same node and gate. The custodian counts.
- It stages nothing. The custodian stages the named paths.
- It does not rotate the ledger. `scripts/plan/rotate-cut-state.mjs` refuses while a tracked file is changed, so the custodian runs it before a batch and not after one (ADV-2026-12-31-41, item 2). The note that `records.mjs` prints about it still names the next session start.
- It lets a batch give a `proposed` node another status. To place such a node is the human's (`governance/AUTONOMY.md` section 1), and the custodian keeps that.
- It adds no filing line under a report. A report that needs one gets it before the batch.

### 2.6 What a session may do through the pages

Each page has a line `allowed-tools`. For `file-records` it names Read, Write and `node scripts/plan/records.mjs`; for `light-batch` it names Read, Grep and `node scripts/plan/light-batch.mjs`. In a session that loads the page, these calls need no question to the human. `Read` and `Write` stand there with no path, so this holds for any file, not only for the batch file; the page asks for one JSON file outside the repository and for no other. The repository's tracked settings hold no permission line on 2026-12-31, so this is the first one. The human approved the pages with these lines in them, and the advisor tells the human in plain words, before the merge, that `Write` has no path and that neither page keeps its loading to the human. No hook in the repository's settings reads a tool call. The Guardian reads the command as before, and it does not read what a script writes. None of the eight agent definitions lists the Skill tool, so those agents load neither page. By this form the custodian's session alone uses them. Nothing in the pages holds another main session of this repository back. Each gate says in so many words whether such a line lets a session do something that it could not do on 2026-12-31.

### 2.7 Portability

Both scripts use Node's standard library and git, and no path of one system. `light-batch.test.mjs` makes git folders in the system's temporary folder, with their hooks turned off through `core.hooksPath=/dev/null`, and removes them at its end. The test file that section 4 orders makes such a folder too and removes it. CI runs all three test files on Linux. The records gate runs them on Windows. macOS is not run and is not claimed.

## 3. Fixtures

None. Both test files carry their inputs in themselves.

## 4. Tests, each with one change that turns it red

The piece changes none of these eleven tests, and it writes the two that are ordered below. The changes, those of the two among them, are made by the custodian before the gates, one at a time in a copy, and by the reviewer again as they see fit. **A change that does not turn its test red by name is a finding on that test.**

| Test | The change |
|---|---|
| records: a whole batch writes the file, the row, the summary, the ledger line and the block | the attempt number is not raised by one |
| records: each refusal is by name | a document that exists is not refused |
| records: the check names what is wrong | R1 is never added |
| records: an unnamed document is a LOOK | the LOOK is never added |
| records: small readers and writers | the log's line ending is always a bare line feed |
| light-batch: a clean batch and its body | the body leaves out the declared tests |
| light-batch: each breach is named | the bound on one item's lines is never read |
| light-batch: after the review | a commit added after the review is not named |
| light-batch: another branch is a LOOK | the other branch is never listed |
| light-batch: a changed text and a changed old test | the LOOK on a changed text is never added |
| light-batch: kinds and paths that never enter | the published page is taken off the list |

**What no test holds,** found by reading: the bounds on a whole batch, 300 lines and 12 files; the case of section 2.4 item 1; `apply` as a command, with its writing and its two following scripts. The reviewer's own changes at the form's gate turned no test red in seven more places: a new node is always `proposed` with `order: null`; the block's `tip` is written; `done` is written as given; the check names a ledger id used before; `after` names a gated head that is not in the branch; the number that `after` gives for `taken_out`; the 21 days of section 2.3. The form's gate finds two tests owed before the merge. They stand in one new file, `scripts/plan/two-skills.test.mjs`, never in one of the six:

- light-batch: the bounds on a whole batch. Three items of 101 lines each give a finding on 300 lines, and two items with 13 files between them give a finding on 12 files. The changes that turn it red: the bound on the batch's lines is never read; the bound on its files is never read.
- records: apply as a command, in a small git folder that the test makes, with copies of the scripts it runs and of those they load. A refused batch and a dry run leave every file as it was. A good batch ends with exit code 0, and the document, the row, the ledger line, the queue and the site are there. The good batch also brings a new node that asks for `ready` and an order, and the plan has it as `proposed` with `order: null`. The block's `tip` is the folder's head. The changes that turn it red: the dry run does not return before the writing; the loop that writes the files is left out; the two following scripts are not run; a new node is written as `ready`; the tip is not written.

For the case of section 2.4 item 1 no test is owed: it would pin a fault. It comes with the fix, if the human orders one.

## 5. Predictions, what stays unchanged, what stops the piece

**Seen before this form was committed,** so no predictions:
- `records.mjs check --rev` on f7d50c3bd and on 2dc0e5de1 ended clean. The reviewer's form gate ran it on the sixteen records commits 1231a to 1231p, and all ended clean with no LOOK. For those sixteen, prediction 1 below is no prediction.
- `light-batch.mjs check` on the ninth light batch: seven items, 43 lines, four files, clean, five LOOK lines. Four were branches that share the limitations list and were known. One was the item that changes a sentence of the app, and was right.
- One `apply` with a report wrote the document, one row, the ledger line and the block, and ended clean.

**Predicted:**
1. `check --rev` on every records commit on main from ledger 1231a on ends without an R finding, or names one that is true when a person reads it. A finding that is not true is written down as one the script got wrong.
2. The whole script-test command of the records gate passes with thirteen tests more than at the base: eleven of the two test files and two of section 4's.
3. `git diff --stat` against the base shows seven files, all new.

**Declared unchanged:** every existing file; every step of the records gate; the hooks and the settings; the count and the order of gates.

**What stops the piece:** a file whose bytes differ from the human's table; a dependency; a test that is red with no change made; a write by `records.mjs` to anything but the batch's own documents, `governance/PLAN.yaml`, `state/gate-log.json`, `state/CUT-STATE.md` and the files that `queue.mjs` and `site.mjs` write; a write to the repository by `light-batch.mjs`; a gate that finds that a page lets a session do what the human has not approved.

**What would make this form wrong:** a refusal made in memory that has nevertheless written something, or an `apply` that writes over a filed document.

## 6. Instruments

Assertions only: hashes, exit codes, names of failing tests, counts. No measurement against docs/08.

The trial's tally is a count and no measurement of speed: batches that went through each skill, and those that did not, with the reason; what each caught; what each got wrong, in two counts: a finding that was not true, and a fault that the records gate, the reviewer, the advisor or the custodian found after the script had said clean; the cases of section 2.4, by item; the LOOK lines and how many were real; the lines of our rules that they make unnecessary.

## 7. Values and ceilings

- Six files, 810 lines, by `git diff --numstat` against the merge base. The figure can be no other, since the bytes are fixed.
- The script's own values are the standing ones: the block's 6,144 bytes, the ledger's rotation size, and the light lane's bounds of 8 items, 300 lines, 12 files, and 150 lines and 8 files for one item. Each gate compares them with the text they come from.
- Tests owed by section 4 come on top, in a file of their own, at most 90 lines. Past that the piece stops.

## 8. Block on sight

1. One of the six files differs by a byte from the human's table.
2. A seventh path in the diff, other than a test file ordered by a gate.
3. A new dependency, or a change in a lockfile, a hook, a setting or a workflow.
4. A sentence anywhere that says a check or a gate is replaced.
5. `records.mjs` or `light-batch.mjs` commits, publishes, fetches or deletes. The test files commit and delete only in folders that they make themselves.
6. A use of either skill for a real filing before the merge.

## 9. Gates

- **Form gates:** the architect and the reviewer, both on this text, before it is committed.
- **Build gates:** the architect and the reviewer, both on the pull request. Each says: whether the six hashes are the human's; whether the piece adds a dependency; what the `allowed-tools` lines give; for each thing that section 4 says no test holds, whether a test is owed; whether the gaps of section 2.4 are told rightly and fully; and whether security posture changes in what the app exposes, how the data plane admits a consumer, or what the page may call.
- **The reviewer** also makes changes of their own in the scripts, reads both against `scripts/plan/plan.mjs`, `scripts/hooks/flush.mjs` and the light lane's form, and tries `check` on past commits of their choice.
- **CI** green at the head that is gated, and the records gate's whole script-test command green on Windows.
- **No operator part.** Nothing the app shows changes.
- **Before the merge:** the merge waits for a word of the human. The advisor tells them in plain words that with `file-records` loaded a session may read and write any file without a question, and that a session can load either page by itself. The pull request is not merged before their answer is filed (ADV-2026-12-31-51, item 4). If they do not accept it, the piece stops, since only they can give a changed file.
- **After the merge:** before the first batch a field of the continuity block is shortened, as part 3 of the human's message asks. For one week from the day of the merge, both skills are used for every batch they fit. The tally goes to the advisor for the human. The human decides then whether they stay. Until that decision both stay in use, and the tally says up to which day it counts (ADV-2026-12-31-51, item 6). If `file-records` writes a wrong record that reaches main, or `light-batch` ends clean on a changed product line or on a path that the standing form keeps out, the trial of that one stops and the advisor is told at once.

## 10. Amendments

None. Append only.
