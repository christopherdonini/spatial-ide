VERDICT: FAIL — on the form's text alone: section 2.3 claims checks that `light-batch.mjs` does not make, section 2.4 leaves gaps untold, and section 2.6 is untrue on hooks and silent on an open Write; fences B1 to B3 close it, and I ask for no second form gate.

REPORT PATH: state/consults/gates/2026-12-31-two-skills-for-the-custodian-form-gate-architect.md

Reviewed: form-draft-1.md (no commit), against main @ e8e583d06 and the six package files. I read by eye alone. I ran nothing and recomputed no hash.

**Correctness:** B1, B2, B3, all words of the form and none of them the human's. By AUTONOMY section 31 (d) they are entered as given. **Evidence:** two tests are owed before the merge (answer 6, W5). **Documentation:** W1 to W9.

**For the advisor and the human:** the faults in the package files are F1 to F6, near the end. None of them stops the piece from entering if the form tells them.

## 1. The class

Right: full form, both gates. The reason is partly wrong. "It changes what a session loads" is not one of the grounds in section 40 (ii). The grounds there are over 260 changed lines, and permissions, because each page carries a permission line. W1.

## 2. Is every sentence true?

**Section 2.1:** the line counts and their sum of 810 are right. The byte counts equal the human's table.

**Section 2.2:** true. It leaves out that a batch can also add new proposed nodes (W2).

**Section 2.3:** not true in three places.
- **One item to a commit.** The script takes every non-empty commit as one item (`readBatch`). A commit that holds two items is not seen.
- **Main taken in.** `after` prints that a merge takes main in for any commit with two parents. It never looks at the second parent or at a conflict solved by hand. `check` prints nothing at all about merges.
- **Other branches.** Only `origin`'s branches are read, as last fetched, and only if their last commit is at most 21 days old.

**Gap 1:** told rightly in substance, but not wholly.
- `queue.mjs` runs first and has rewritten its two files by the time `site.mjs` refuses. They have to go back too.
- `site.mjs` is the only place that refuses *by a rule* after something was written. `queue.mjs` repeats only the parse and the validation that `planBatch` already made on the same text, so it cannot refuse by a rule.
- Anything can still *fail* after the first write: a full disk, a locked file, a path that is too long. A `done` date that is not a date also makes `site.mjs` throw, because nothing checks that value earlier.
- **The recovery has a trap.** Section 2.5 has the custodian make hand edits to the plan for the same commit. A `git restore` of the plan would throw those away if they were not staged.

**The `check` at the end is a third gap.** The dry run does not run it. R1 and R3 to R5 can therefore first appear after everything is written, with exit 1, and the batch cannot be run again.
- **This will happen at once.** The first batch after a ledger rotation ends in R5 unless `position` is given by hand. The new ledger has no line with an id (the first ledger line after the October rotation has none). The script then finds no last id and leaves the block's `position` as it was.
- ADV-2026-12-31-40 item 2 orders a rotation at the next session start, so it falls beside the trial.

**Other gaps the form does not tell:** F2 to F5 below.

**Gap 2:** true. It holds for the ledger line and the notes as well as for the documents.

**Sections 2.5, 2.6, 5, 7, 8, 9:** see W3, B3 and W6 to W9. Section 2.7 is true.

## 3. The standing rules

I found no step in either script that a rule forbids. By rule:

- **Gate log (section 39, the light lane's form):** the row form, the key order, `taken_out` and the append are right, and every earlier byte is kept. The key `record`, which `health.mjs` counts, is dropped without a word (F2).
- **Ledger line (sections 17, 39 (v)):** right. The time is the machine's clock in UTC.
- **Continuity block (sections 30, 33):** it uses `flush.mjs`'s own writer, so the cap holds, and `flushed_at` moves in the same commit. One difference: a block refused for the cap is not also written to a scratch file, as `flush.mjs`'s own command does. Nothing is lost, because the batch file stays.
- **Append-only (section 22):** `apply` keeps it. `check` does not guard it. A gate-log row or ledger line that was removed is not named, and a changed row reads as a new one. The script does not claim otherwise.
- **Masking of names, personal matter:** nothing in the script does it. Gap 2 says so.
- **The stop rule (section 39 (ii)):** the script numbers the rows of the same node and gate. It does not count a piece's FAILs in all. The page says the count stays with the custodian. The form should say it too (W3).
- **The plan (section 1):** the script does not hold back a status change that places a `proposed` node, which is the human's to do. This is as it is today.
- **Filing note (section 25 (b)):** a report whose first line is a filing note gives no verdict. `apply` then asks for one by hand, and `check` passes over the report in silence. The notes of these weeks stand at the end of a report, so this does not bite today.
- **Which branch:** neither the page nor the script asks that a filing be made on main. The custodian keeps that.

## 4. `allowed-tools`

- **On main today** the tracked settings hold hooks and no permission entry at all. No tracked file pre-approves a call.
- **What the lines give:** while a page is loaded, the named calls need no question. No new tool comes with it. What goes away is the question.
- **The point to put before the human:** `file-records` names `Write` and `Read` with no path. The pre-approval covers any file, not only the one batch file that the page asks for.
- **The section 5 stop is not met.** The human approved these pages by their bytes, and those lines are in the bytes. The advisor should still tell the human in plain words that the Write is open.
- **"The hooks of the repository … read a call"** is untrue. No hook in the settings reads a tool call (section 38 (vii) says there is no such entry). The Guardian reads the command. By its own README it does not read what a script writes.
- **Agents:** none of the eight agent definitions lists the Skill tool, so those agents load neither page.

Section 2.6 is therefore neither right nor enough. B3.

## 5. `light-batch.mjs` against the standing form

**Equal:** 8 items, 300 lines, 12 files; 150 lines and 8 files for one item; looks in a batch of their own; an empty first commit where there is a test.

**The script is stricter:**
- Generated files count. The form does not count them.
- All of docs/08 is out. The form names its budgets only.
- All of `scripts/` and all of `.claude/` are out.
- A new test inside a Rust source file is a FINDING, because the file is not a test path. The form admits it as kind 6. The page then says to take the item out and not to argue.
- A look made in a `.tsx` file is a FINDING unless only quoted text changes.

**The script is looser:**
- **A changed code line can pass as a comment.** Any line that begins with `*`, or with `#` but not `#[`, counts as a comment. A Rust assignment through a reference begins with `*`; engine/src/cancel.rs:384 is one. Such a change reads as kind Comment, and `check` ends clean with no LOOK. This is the worst fault I found.
- **Settings and permissions** outside its list are not named: `tauri.conf.json` and `capabilities/default.json` under `frontends/shell/src-tauri/`. If only a quoted value changes, it reads as a string of the app, with a LOOK.
- **Checking scripts** under `frontends/shell/scripts/` and `frontends/shell/e2e/` are not on the never-enter list.
- **A document that sets rules** but is not on its list, such as `docs/PREREGISTRATION-TEMPLATE.md`, reads as a plain Document.
- **An old test changed** is a LOOK, not a FINDING.
- **Merges** of another line of work, and a release branch, are not named.
- **Not seen at all:** the rule that a wire item's batch is the only piece on the wire, Astra's own batch, the captures of a look, and the names of the declared tests.

**ADV-2026-12-31-41 item 2.** I had only your brief's account of it. The script will give a FINDING that `governance/AUTONOMY.md` never enters, and exit 1. By the standing form the script is right: its second exclusion names AUTONOMY, with no exception for a dated note. Either the advisor makes the exception in so many words, or the note travels outside the lane: the five-line form and the reviewer by section 40 (iii), or the human's word if it changes a rule. The page forbids arguing the finding away in the body.

## 6. Section 4

**The eleven changes:** by my reading each one turns its named test red. I followed each to its assertion.

**The three things that no test holds:**
- **The whole-batch bounds (300 lines, 12 files): a test is owed before the merge.** The page tells its reader that a clean check means the bounds hold. Today two of the five bounds could be removed and every test would stay green.
- **`apply` as a command: a test is owed before the merge.** Its claim is that it refuses before it writes. The tests stop at the plan in memory, so nothing holds the writing itself. `main` takes a root folder as its second argument, so a small git folder with copies of the five plan scripts is enough.
- **Gap 1: no test is owed now.** It would pin a fault. It comes with the fix, if the human orders one.

A file of their own is right, because the six are fixed by their bytes. Both tests are declared now, before any code. W5.

## 7. Sections 5, 7, 8 and 9

- **Missing stop:** section 9 stops a trial on a wrong record. `light-batch` writes no record, so nothing would ever stop it. It needs one for a false clean. W9.
- **Missing step:** the human's part 3 asks that a field of the block be shortened before the first batch. The form does not say so. W9.
- **A stop for nothing:** section 8 item 5. Read as written, `light-batch.test.mjs` commits and deletes in its own temporary folders. W8.
- **A stop that cannot be checked:** section 5 points to "the paths of section 2.2", and that section lists no paths. W6.
- **The tally** is not quite enough to decide on. It needs what the gate or a person found after a script had said clean, the batches made without the skill and why, and the cases of section 2.4. W7.
- **Section 7:** the values equal their sources. The 90 lines are enough for the two tests.

## 8. Dependency

None. Both scripts and both tests import Node's standard library and files of this repository.

## 9. Security posture

- (a) What the app exposes, docs/09: changes nothing.
- (b) How the data plane admits a consumer, ADR-019 and ADR-020: changes nothing.
- (c) What the page may call: changes nothing.

## The blocking findings, with their words

### B1. Section 2.3 (correctness)

OLD
```
- `check` reads a branch against main: items, lines and files against the form's bounds, one item to a commit, the kind each item looks like, paths that never enter, and other branches that change the same file.
```
NEW
```
- `check` reads a branch against main: items, lines and files against the form's bounds, the kind each item looks like, a list of paths that never enter, and the branches of `origin` that change the same file, as last fetched and only where their last commit is at most 21 days old. It takes each commit as one item. It cannot see that a commit holds two.
```

OLD
```
- `after --reviewed <commit>` says whether after the gated head stand only reverts of whole items, or main taken in.
```
NEW
```
- `after --reviewed <commit>` says whether after the gated head stand only reverts of whole items and merge commits. It calls every merge commit main taken in. It does not read what was merged, nor whether a conflict was solved by hand. The custodian and the gate read that.
```
Clause check: `readBatch` (one item for each non-empty commit; two parents make a merge), `othersOn` (origin's refs, 21 days), `after` (the words on a merge).

### B2. Section 2.4 (correctness)

OLD
```
### 2.4 Two gaps, known before the merge

1. **One case in which `apply` has written before it is refused.**
```
NEW
```
### 2.4 The gaps known before the merge

1. **A case in which `apply` has written before it is refused.**
```

OLD
```
Then the dry run passes, `apply` writes the documents, the log, the plan and the ledger, and `site.mjs` refuses.
```
NEW
```
Then the dry run passes, `apply` writes the documents, the log, the plan and the ledger, `queue.mjs` writes its two files, and `site.mjs` refuses. A write that fails half-way, on a full disk or a locked file, leaves the same state.
```

OLD
```
takes the written files back with `git restore`, removes the copied new ones after looking at each, corrects the text and runs again.
```
NEW
```
takes the written files back with `git restore`, the queue's two files among them, removes the copied new ones after looking at each, corrects the text and runs again. So that this takes nothing else back, an edit by hand for the same commit is made after the batch has ended clean, or is staged before it.
```

OLD
```
Both go to the advisor with the gates' reports. The files stay as they are until the human has said otherwise.
```
NEW
```
3. **The findings R1 and R3 to R5 come after the writing.** The dry run does not run `check`. A report with no row, a path that does not exist, a wrong count or a ledger id that the block does not carry is named only when the batch is written, with exit code 1. The custodian corrects the written files before the commit. **The first batch after a rotation of the ledger is such a case:** the new ledger has no line with an id, so the script cannot renew the id in `position`. For that batch the custodian gives `position` whole in `flush`.
4. **Some keys are dropped without a refusal:** any key of a gate row that the page does not name, such as `record`, and in a new node `needs_human`, `order` and `status`.
5. **`light-batch.mjs` can call a changed code line a comment.** Every changed line that begins with `*`, or with `#` but not `#[`, counts as one. A Rust assignment through a reference begins with `*`. An item of such lines alone reads as a comment, and the check ends clean.
6. **Its list of paths is not the whole of the standing form's.** It does not name the shell's `tauri.conf.json` and `capabilities/`, the checking scripts under `frontends/shell/`, or a document that sets rules and is not on its list, such as `docs/PREREGISTRATION-TEMPLATE.md`. A changed old test is a LOOK and no finding. `check` says nothing of a merge commit. The other way round, a new test inside a Rust source file is a finding, though the form admits it: there the standing form governs, and the custodian says so to the reviewer.

All of them go to the advisor with the gates' reports. The files stay as they are until the human has said otherwise. The reviewer's five answers for each item stay the guard for 5 and 6.
```
Clause check:
- **3:** in `main`, the dry run returns before `checkTree`. In `planBatch`, `last` is undefined when no earlier line has an id.
- **4:** the named keys are taken apart in `planBatch` and `newNode`, and the rest is never read.
- **5:** `COMMENT` and `kindOf`.
- **6:** `NEVER`, `isTest` and `check`.

Two sentences elsewhere follow from this.

OLD
```
Two gaps were found. They stand in section 2.4.
```
NEW
```
Two gaps were found then, and the form's gate named more. All stand in section 2.4.
```

OLD
```
whether the two gaps of section 2.4 are told rightly and fully
```
NEW
```
whether the gaps of section 2.4 are told rightly and fully
```

### B3. Section 2.6 (correctness)

OLD
```
In a session that loads the page, these calls need no question to the human. The human approved the pages with these lines in them. The hooks of the repository and the Guardian read a call as before.
```
NEW
```
In a session that loads the page, these calls need no question to the human. `Read` and `Write` stand there with no path, so this holds for any file, not only for the batch file; the page asks for one JSON file outside the repository and for no other. The repository's tracked settings hold no permission line on 2026-12-31, so this is the first one. The human approved the pages with these lines in them, and the advisor tells the human in plain words that `Write` has no path. No hook in the repository's settings reads a tool call. The Guardian reads the command as before, and it does not read what a script writes. None of the eight agent definitions lists the Skill tool, so those agents load neither page. The custodian's session alone uses them.
```

## Findings on words alone, to be entered with the same commit

**W1, the class**

OLD
```
the piece is over 260 changed lines, and it changes what a session of this project loads.
```
NEW
```
the piece is over 260 changed lines, and each page carries a permission line. It also changes what a session of this project loads, which the human keeps to their own word.
```

**W2, section 2.2**

OLD
```
the edits of plan nodes, the ledger line and the continuity block.
```
NEW
```
the edits of plan nodes, new proposed nodes, the ledger line and the continuity block.
```

**W3, section 2.5**

OLD
```
- It cannot append to a filed form, change `needs_human`, or add a line to the quote check's baseline. The custodian does these by a script of their own in the same commit, as today.
```
NEW
```
- It cannot append to a filed form, change a node's `needs_human`, `generation`, `order` or `merge`, or add a line to the quote check's baseline. It files only `.md` documents under `state/consults/`, `state/directives/`, `state/drafts/` and `governance/forms/`, so no captures and nothing under `state/questions/`. The custodian does these by a script of their own in the same commit, as today.
- It does not count a piece's FAILs for the stop rule (`governance/AUTONOMY.md` section 39 (ii)). It numbers the rows of the same node and gate. The custodian counts.
```

**W4, section 2.1**

OLD
```
Six new files, 810 lines added, none taken out. Nothing else in the repository changes.
```
NEW
```
Six new files, 810 lines added, none taken out. Nothing else in the repository changes but for the one test file of section 4.
```

**W5, section 4: the owed tests, declared before code**

OLD
```
The custodian's trial covers the last with a run, not with a test. Each gate says for each of the three whether a test is owed. An owed test goes into a file of its own, never into one of the six.
```
NEW
```
The form's gate finds two tests owed before the merge. They stand in one new file, `scripts/plan/two-skills.test.mjs`, never in one of the six:

- light-batch: the bounds on a whole batch. Three items of 101 lines each give a finding on 300 lines, and two items with 13 files between them give a finding on 12 files. The changes that turn it red: the bound on the batch's lines is never read; the bound on its files is never read.
- records: apply as a command, in a small git folder that the test makes, with copies of the plan's scripts. A refused batch and a dry run leave every file as it was. A good batch ends with exit code 0, and the document, the row, the ledger line, the queue and the site are there. The changes that turn it red: the dry run does not return before the writing; the loop that writes the files is left out.

For the case of section 2.4 item 1 no test is owed: it would pin a fault. It comes with the fix, if the human orders one.
```

**W6, section 5**

OLD
```
2. The whole script-test command of the records gate passes with eleven tests more than before.
3. `git diff --stat` against the base shows six files, all new.
```
NEW
```
2. The whole script-test command of the records gate passes with thirteen tests more than at the base: eleven of the two test files and two of section 4's.
3. `git diff --stat` against the base shows seven files, all new.
```

OLD
```
a write outside the paths of section 2.2 in any run;
```
NEW
```
a write by `records.mjs` to anything but the batch's own documents, `governance/PLAN.yaml`, `state/gate-log.json`, `state/CUT-STATE.md` and the files that `queue.mjs` and `site.mjs` write; a write to the repository by `light-batch.mjs`;
```

**W7, section 6**

OLD
```
batches that went through each skill; what each caught; what each got wrong; the LOOK lines and how many were real; the lines of our rules that they make unnecessary.
```
NEW
```
batches that went through each skill, and those that did not, with the reason; what each caught; what each got wrong, in two counts: a finding that was not true, and a fault that the records gate, the reviewer, the advisor or the custodian found after the script had said clean; the cases of section 2.4, by item; the LOOK lines and how many were real; the lines of our rules that they make unnecessary.
```

**W8, section 8**

OLD
```
5. A script that commits, publishes, fetches or deletes.
```
NEW
```
5. `records.mjs` or `light-batch.mjs` commits, publishes, fetches or deletes. The test files commit and delete only in folders that they make themselves.
```

**W9, section 9**

OLD
```
- **After the merge:** one week from the day of the merge, both skills are used for every batch they fit.
```
NEW
```
- **After the merge:** before the first batch a field of the continuity block is shortened, as part 3 of the human's message asks. For one week from the day of the merge, both skills are used for every batch they fit.
```

OLD
```
If one of them writes a wrong record that reached main, the trial of that one stops and the advisor is told at once.
```
NEW
```
If `file-records` writes a wrong record that reaches main, or `light-batch` ends clean on a changed product line or on a path that the standing form keeps out, the trial of that one stops and the advisor is told at once.
```

## Faults in the package files, for the advisor and the human

- **F1, `light-batch.mjs`:** a code line that begins with `*` or `#` counts as a comment, and the check ends clean. The first to correct if the human reopens the files.
- **F2, `records.mjs`:** unknown keys of a gate row and of a new node are dropped, although every other unknown key is refused by name.
- **F3, `records.mjs`:** `site.mjs`'s rule on figures is not asked before the writing. `findMetricViolations` is exported and could be asked in `planBatch`.
- **F4, `records.mjs` and its page:** after a rotation the block's id is not renewed, although the page says that the script keeps it.
- **F5, `light-batch.mjs`:** every merge is called main taken in; the never-enter list has the holes of answer 5.
- **F6, `records.mjs`, small:** R4 compares only the last count it finds, so a wrong count in the ledger line is not named when the block's count is right. Its head says it reads both.

## What I did not establish

- I ran no script, test or mutation. Answer 6 is a reading.
- I did not recompute the six hashes. The byte counts are the form's, equal to the human's table. My tools gave me the line counts.
- What Claude Code does with `allowed-tools` I know in general and did not observe. That covers an unscoped `Write`, a combined command line and the auto-mode check.
- I did not read the machine's local settings.
- I did not see ADV-2026-12-31-41. Answer 5 rests on the brief's account of it.
- The runs that section 5 marks as seen before are taken from the form.

No call was refused. One search failed because my pattern used a form the search tool does not support. I did not repeat it, and nothing here rests on it.

---

*Filed by the custodian as the architect gave it, unchanged.*
