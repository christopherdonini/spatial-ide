THE FORM FOR THE CORRECTED SKILLS, draft 1: the six corrected files answer most of the gates' list, but `light-batch.mjs` can still end clean on a changed product line, so the form tells that gap first and orders one new test file with five tests.

REPORT PATH: state/consults/2026-12-31-two-skills-for-the-custodian-the-corrected-files-form-draft-architect.md

I am the author of this draft and not its gate. Everything below is by reading. I ran nothing.

## Where the code differs from the message

1. **Open file access is gone, but a page still reaches far.** The three `allowed-tools` lines are as the message says. With `file-records` loaded, `records.mjs apply` runs without a question on any batch file. The script reads any file on the disk that the batch names as `from`, and copies it to a `.md` path in the filing folders. That is less than the first version gave, and more than "each names only its own script" suggests.
2. **"A `proposed` node cannot be made `ready`" can be passed.** `editNode` looks only at the status that stands at that moment. `proposed` to `in-progress` is taken, and `in-progress` to `ready` after it. Two entries for the same node do this in one batch, because the plan is checked only at the end.
3. **"If a write fails later, every file is put back"** holds for an error. It does not hold when the process itself is stopped between two writes. If the last check after the writing fails to read, the script also says that nothing is written, although all is.
4. **"The check names each wrong count"** is not whole. Of several new ledger lines, an earlier one with too low a count is not named. The block's count is compared only when the batch has rows.
5. **"A changed or skipped old test is a finding"** is not whole. `oldTests` needs a line that was taken out, or one of its skip words. An old test weakened by an added line alone, such as an early `return`, gives neither a finding nor a LOOK.
6. **A profile path** is refused in its usual form. The flattened form, a folder name with dashes, passes, because `clean` calls `scanText` without the account's name. The commit hook refuses it later, after the batch is written.
7. **The head of `light-batch.mjs` says that it changes nothing.** `git merge-tree --write-tree` leaves unreferenced objects in git's store. No tracked file, staged content or branch changes. The form's stop line is worded for that.

## The worst thing I found

**`light-batch.mjs check` can call a changed line of product code a text of the app, and end clean with exit 0.** The functions are `blankTexts` and `onlyTexts`. Three things compare as equal:
- Whatever stands between a `>` and a later `<` on one line. In `if (n > 5 && m < 3)` the 5 and the `&&` may change. The loop condition in `drainQueueIfRoom` in `frontends/shell/src/streaming/tileViewportStreamManager.ts` has this shape today.
- Any value in quotes: a command name, a wire code, a piece of SQL, an import path.
- Two lines of code that change places, because the lines are sorted before they are compared.

The only sign is the LOOK that every item of that kind gets. This is the old worst fault, a code line passing as something harmless, in another kind. It is not on the gates' list or among the message's open points.

Second worst: **a verdict can be read wrongly and cannot be put right in the batch.** `verdictOf` takes the first verdict word that follows a colon.
- "Narrow read after gate 1: FAIL closed; PASS WITH NOTES" reads as FAIL.
- "PASS with notes" in small letters reads as PASS.
- A `verdict` given in the row that says otherwise is refused. Such a batch is filed by hand.
- I built the first example. I found no filed architect or reviewer report on main that is misread that way. The small-letter spelling does occur in filed reports of December.

## Questions that need a ruling, each with my answer

1. **May a seventh file, `scripts/plan/two-skills.test.mjs`, stand beside the six?** Yes. ADV-2026-12-31-51 item 3 had it so for the first version. Five of the reviewer's nine changes would still turn no test red.
2. **Do the files go in with the gap on product lines?** Yes, told as section 2.5 item 12 tells it: the custodian reads the whole diff of each such item and takes it out where no ruled text changed. The gap goes on the list to the human, who alone can give a corrected file. If the human would rather correct first, the piece waits.
3. **Does the merge need one more word of the human on the pages?** No, once ADV-2026-12-31-64 is filed. The pages give less than the ones already approved. I have not seen the text of that draft, so the advisor should confirm that it covers the merge.
4. **Do the node's by-pass and the weakened old test hold up the merge?** No. Both are told, and both go on the same list to the human.

## The two owed tests

- **The two bounds of a batch:** there, and whole, in the light-batch test "each breach of the form is named".
- **`apply` as a command:** there, in three records tests, but not whole. The first form also asked that a new node stands as `proposed` with `order: null`, and that the block's `tip` is the folder's head. No test holds either. The new file does.

## My own conditions, tried against the code

- **A refusal or finding that wrote something:** the order in `main` holds. Two exceptions exist, and both are named in section 2.5 item 1.
- **A filed document written over:** `planBatch` refuses it. `disk` takes a file it cannot read, such as a locked one, for an absent one, so the condition says "that it could read".
- **`light-batch.mjs` writes to the repository:** my first wording would have fired at once, because of the merge objects. It is reworded.
- **A line of code called a comment:** this fires for JSX text that begins with `//` and for a script's first line `#!`. Both are named, and the condition is limited to what is not named.
- **"Less whole items" while something else changed:** `git patch-id` leaves out white space and line numbers. The case is named as a gap.

## What I did not establish

- Nothing was run: no test, no change, no script. The hashes and sizes are the custodian's.
- The message's own figures (its counts of tests, reports, lines and batches) are its readings. The form uses none of them as evidence.
- I have not seen the texts of ADV-2026-12-31-64, -52 and -40, except through other documents.
- I did not observe what `allowed-tools` does with a combined command line or a redirection. I also did not observe Windows, the Guardian or a real session.
- I do not know the laptop's git version. The merge check needs git 2.38 or later. The Windows run of the test on merges will show it.
- **For the custodian to enter before the commit:** the plan node's id (I propose one), and the filed paths of the human's word, of the third message and of ADV-2026-12-31-65 and -66.
- I could not count the form's bytes. Please count them against the 24,000.

=== FORM BEGINS ===
# Two skills for the custodian, `file-records` and `light-batch`, the corrected files: full preregistration

**Authority.** The plan node two-skills-for-the-custodian-the-corrected-files. The human's third message of 2026-12-31 to the advisor, and the human's word on ADV-2026-12-31-64. ADV-2026-12-31-65 item 3 and ADV-2026-12-31-66 item 4 order this form. The custodian enters the filed path of each before the commit.

**This form is committed, and the piece is built, only after the human's word on ADV-2026-12-31-64 is filed.** Until then nothing is copied under `.claude/` or into `scripts/plan/` of any checkout.

**Drafted by** the architect on the custodian's brief, 2026-12-31, from the corrected files, the list of what the gates found, both gate reports on the first form, the light lane's standing form and `docs/PREREGISTRATION-TEMPLATE.md`, read at main 443a6bc9c. **Committed before any of the files enters a branch.** Append-only once committed. An amendment made after a result has been seen says so in its first line.

**The class.** Full form, both form gates and both build gates, by `governance/AUTONOMY.md` section 40 (ii): over 260 changed lines, and each page carries a permission line.

---

## 0. Disclosure

- A chat that the human worked with wrote the files. By the human's message its results are readings. The gates check the files like any other code.
- **The files are approved by their bytes.** This piece can enter them or stay out. It cannot correct them. A fault goes to the advisor, and a changed file needs the human's word.
- They follow a first version, whose form went through both form gates and whose piece rests. That piece keeps its one FAIL on record. This is another piece, and its stop rule counts from nothing.
- The author of this form read all six files whole and ran nothing. Every statement on what the code does is by reading, until a gate has run it.
- The reuse index holds no prior art for such a page.

## 1. What this form may and may not claim

- It may claim that the six files are in the repository byte for byte, that their tests pass, that each test turns red under its change in section 4, and what the scripts did in the runs of section 5.
- It claims no saving of time or tokens. The trial week counts.
- **It changes no rule.** A clean line from either script stands in for no check and no gate.
- No product code, no string the app shows, no wire, no CRS, no ADR, no dependency, no performance number, no docs/08 row.

## 2. The change

### 2.1 The files

| Path | Bytes | Lines | sha256 |
|---|---|---|---|
| `.claude/skills/file-records/SKILL.md` | 5007 | 62 | 44ef855e008c8e44bd9f8843b5a5328dc569d883bb4de92b57e9e81f2e579dfd |
| `.claude/skills/light-batch/SKILL.md` | 2723 | 32 | 9da787a134afe460f5375791a8c3f9b9a88a41cb43c51bf7cdb4dab3442be1c7 |
| `scripts/plan/records.mjs` | 28673 | 422 | d16fafa065530a88a33a5ab20be88e7da79ad115267318318169b1c63d6ecff6 |
| `scripts/plan/records.test.mjs` | 16655 | 248 | 988f509385a184d7d0cde41a01a114b0ec7df23115054fe93840aa1162419234 |
| `scripts/plan/light-batch.mjs` | 22937 | 324 | c07405f0ab079063adcd5302a6360f649fe3fb23e487526b8e80d05c2ed7a0d2 |
| `scripts/plan/light-batch.test.mjs` | 13976 | 217 | c629ca6ee2c1b23246c866c7dd69dd2854c4b425c3e03a51b325821e71fbdbb4 |

Six new files, 1305 lines. The lines were counted by a search for every start of a line. The custodian compared sizes and hashes with the human's table, and all were equal. One more new file is the test file of section 4. No existing file changes.

### 2.2 What `records.mjs` does

- `apply <batch.json>` works the batch out in memory: copied documents, gate-log rows, edited and new plan nodes, the ledger line, the continuity block. It runs `scripts/plan/queue.mjs` and `scripts/plan/site.mjs` on the new plan in a temporary folder. It runs its own check on the result. A refusal or a finding at that point writes nothing. Then it writes, makes the queue and the site, and checks again. If an error comes while it writes, it puts every file back.
- `--dry-run` stops before the writing and prints the paths, the rows with their attempt numbers, and the findings.
- `check` reads the working tree against HEAD, or a past commit with `--rev`. Its findings are R1 to R7, explained in the file's head. A `LOOK` is a document that the new text does not name, or a report whose verdict it cannot read.
- It refuses unknown keys and flags, and wrong dates, counts and evidence.
- It commits, publishes and fetches nothing. It writes over no filed document that it can read. It deletes only its own temporary folder and, when it puts back, what it made.

### 2.3 What `light-batch.mjs` does

- `check` reads a branch against main: the bounds, the kind of each item, the paths that never enter, changed old tests, merges, and other branches that hold the same file, both of this clone and of origin as last fetched. It takes each commit as one item.
- Whether a line is a comment is read from the whole file.
- `body` prints the list for the pull request and the message of the commit that declares the tests, without closing lines that hold an address.
- `after --reviewed <commit>` says whether after the gated head stand only reverts of whole items and merges of main, and counts those reverts.
- It changes no tracked file, nothing staged and no branch. Its check of a merge leaves unreferenced objects in git's own store.

### 2.4 The list of the gates, point by point

| Point | Now | Where in the code |
|---|---|---|
| Pages 1, `Read` and `Write` with no path | corrected | the `allowed-tools` lines |
| Pages 2, a session loads a page by itself | unchanged, meant by the human | |
| Records 1, writes before it refuses | corrected; a stopped process remains, gap 1 | `tryGenerated`, `writeAll` |
| Records 2, the closing check comes late | corrected | `main`, `checkTree` |
| Records 3, an id taken twice | corrected | `inArchive` |
| Records 4, keys dropped; `proposed` made `ready` | keys corrected; the node in part, gap 4 | `only`, `evidenceText`, `editNode` |
| Records 5, a misspelt `--dry-run` | corrected | `main` |
| Records 6, a person's name | in part: paths and addresses only, gap 6 | `clean` |
| Records 7, a bare verdict | in part, gaps 2 and 3 | `verdictOf`, `roleOf` |
| Records 8, a wrong count | in part, gap 5 | `planBatch`, `findings` |
| Records 9, append-only | in part, gap 7 | `findings`, R7 |
| Records 10, no test of `apply` | in part, section 4 | |
| Records 11, page and script on a verdict | corrected | page, step 1 and "gates" |
| Light 1, code as a comment | corrected for that kind; gaps 12 and 14 | `commentLines` |
| Light 2, binary file, file mode | corrected | `filesOf` |
| Light 3, `taken_out` | corrected | `after` |
| Light 4, a name with an accent | corrected | `reader`, `filesOf` |
| Light 5, two items; merges | merges corrected; items in part, gap 16 | `mergeFault`, `check` |
| Light 6, other branches | corrected; gap 18 | `othersOn`, `lastFetch` |
| Light 7, paths and old tests | in part, gaps 13 and 15 | `NEVER`, `MAY_RULE`, `oldTests` |
| Light 8, sign-off in the body | corrected; gap 20 | `bodyOf` |
| Light 9, no test of the bounds | corrected | section 4 |
| Light 10, the page on revert and CI | corrected | page, "After the gate" |

### 2.5 The gaps known before the merge

**Of `records.mjs`**

1. **A stopped process.** An error puts the files back. A process that is killed, runs into a time limit or crashes between two writes does not. Some files are then new and some old, and the next run is refused or builds on half a batch. If the last check, after the writing, cannot read something, the script says that nothing is written although all is. **By hand:** after any end but exit 0 the custodian reads `git status`, restores the written files with `git restore`, the queue's and the site's among them, removes the copied new ones after looking at each, and runs again. `git restore` also takes back an earlier batch and any edit by hand that is not staged, so those are staged first. Putting back removes a folder that the script made, with all that lies in it. An edit that another process makes to the same files during the run is lost: only one session files.
2. **A verdict read wrongly.** The script takes the first verdict word after a colon. A first line that names an earlier FAIL before its own verdict can be read as that FAIL. "PASS with notes" in small letters is read as PASS. No word warns of it. The row cannot be put right in the batch, since another `verdict` is refused. A verdict given by hand, where the script reads none, need only stand somewhere in the first twelve lines that are not blank, also where they speak of another gate. **By hand:** the custodian compares each row of the dry run with the report. A batch with a misread verdict is filed by hand, and the R2 that `check` then prints is noted as untrue.
3. **A report whose name does not end in its role.** The role is read from the file's end, `-architect.md` or `-reviewer.md`, with a number or without. A name such as `…-reviewer-second-attempt.md` has none. A FAIL filed so with no row, or with a wrong one given by hand, ends clean. At most a LOOK says that the document is not named. Reports outside `state/consults/gates/` are not read for a verdict. **By hand:** the custodian counts one row for each gate report.
4. **A `proposed` node can still be placed.** The script refuses `ready` and `blocked` for it. It takes `in-progress` or `done`, and `ready` after that, even in one batch with two entries for the node. Only the human places a node (`governance/AUTONOMY.md` section 1). The custodian keeps that, and gives a node one entry in a batch.
5. **Wrong counts that no one names:** too low a count in a new ledger line that is not the last; the block's count when the batch has no row; a count written another way than the script's, or in a summary or a note. A second old count in the block stops every batch with rows, until the field is given whole.
6. **Personal matter.** A person's name is not looked for. A profile path in its flattened form, a folder name with dashes, passes, and the commit hook refuses it only after the batch is written. The names of paths, and the values of `gate` and `evidence`, are not looked at. An address inside a harmless text is refused. The custodian's reading and the screen stay, and come before the batch.
7. **What `check` does not guard:** a filed document that was changed or removed, the content of an archive, the order of ledger lines, and lines set in under a ledger line. After the writing it does not see a new file whose name has an accent.
8. **A foreign report in the tree.** An untracked gate report of another piece, with a verdict and no row, stops every batch with R1. The custodian files both together.
9. **Values taken as they come:** a misspelt `gate` starts its attempts at 1; an `attempt` given by hand may repeat a number; a node may be `done` with no date; of a key written twice in the JSON the last one counts. The custodian reads the dry run's rows.
10. **After a rotation** the id in `position` is renewed only where the last id stands there exactly once, with a full stop behind it. Else R5 stops the batch, nothing is written, and the custodian gives `position`.
11. **A path that does not exist yet,** or stands on another branch, stops the batch. If it must be named, the custodian files by hand and says so.

**Of `light-batch.mjs`**

12. **A changed product line can end clean as a text of the app. This is the worst one.** For a Rust, script or HTML file, three things compare as equal: all that stands in quotes, all that stands between a `>` and a later `<` on a line, and lines that only change places. So a changed limit between two comparisons, a changed type between two generics, a changed command name, wire code or SQL text, and two code lines in another order each give the kind "String", exit 0, and only the LOOK that every such item gets. **By hand:** for each item of that kind the custodian reads the whole diff. If it changes anything but a ruled text, the item is out. The reviewer's five answers for each item stay.
13. **An old test weakened by added lines alone,** such as an early `return` or a condition around it, is neither a finding nor a LOOK. The custodian and the reviewer read each change to an old test file.
14. **Comments that something reads.** A comment that one of our own tests reads, and a changed line inside a code example of a Rust comment, end clean with no LOOK. A text line in JSX that begins with `//`, and the first line `#!` of a shell script outside the barred folders, count as comments.
15. **A document that sets a rule and is not on the script's two lists,** such as a README in a module's folder, gets no LOOK. The custodian reads each document item for that.
16. **Items and rules of the form that a diff does not show:** two items of one kind in one commit; a changed recorded result in a walkthrough; captures owed; whether a declared test is the one that was added; who may build a batch. No line speaks of them.
17. **`after` compares a revert without white space and line numbers.** A revert that leaves other white space, or puts lines back in another place, counts as whole. The last line says "less whole items" also when main was taken in; a line above says that. An item taken out because it leans on another counts in `taken_out`.
18. **Work it cannot see:** what is not committed, and commits with no branch. The time of the last fetch may be that of one branch alone. The custodian fetches all of origin first.
19. **It is stricter than the form in places.** A new test inside a Rust source file is a finding, though the form admits it. An item of captures alone is one too. There the standing form governs, and the custodian says so to the reviewer.
20. **The body** still carries a name that stands in the declaring message without an address. The custodian reads it before it goes out.

All of them go to the advisor with the gates' reports.

### 2.6 What a batch cannot do, and who does it

The custodian does these by a script of their own in the same commit, as today: append to a filed form; change `needs_human`, `generation`, `order` or `merge`; add to the quote check's baseline; file captures, files that are not `.md`, or anything under `state/questions/`; add a filing line under a report, which is done before the batch. The custodian also counts the FAILs for the stop rule, stages the named paths, runs the quote and cite checks, and commits. A rotation of the ledger is run before a batch, since its script refuses while a tracked file is changed.

### 2.7 What a page lets a session do

- `file-records` names `Bash(node scripts/plan/records.mjs *)`. `light-batch` names `Bash(node scripts/plan/light-batch.mjs *)`. Neither names Read, Write or Grep. **That is less than the first version gave.** It is more than today, when `.claude/skills/` does not exist and the tracked settings hold no permission line.
- With `file-records` loaded, any call of that script with any arguments needs no question. Such a call can read any file that the batch names and copy it into a filing folder as `.md`, and can change the plan, the gate log, the ledger, the queue and the site.
- With `light-batch` loaded, the same holds for a script that reads git.
- The path is relative. The call runs the script of the checkout in which the shell stands, also a changed one on a branch. The custodian calls it from the main checkout, or from the branch only for that branch's batch.
- What the line gives for a command joined with others has not been observed. The page asks for none.
- A session can load a page by itself. That is meant. No agent definition lists the Skill tool, so by this form the custodian's session alone uses them.

### 2.8 Portability

Node's standard library and git; the merge check needs git 2.38 or later. The tests make their folders in the system's temporary folder and remove them. CI runs them on Linux, the records gate on Windows. macOS is not run and is not claimed.

## 3. Fixtures

None. The test files carry their inputs.

## 4. Tests, each with one change that turns it red

The custodian makes each change alone, in a copy, before the build gates. The reviewer makes them again as they see fit. **A change that does not turn its test red by name is a finding.**

| Test of records | The change |
|---|---|
| a whole batch writes the file as it is, the row, the summary, the ledger line and the block, and is clean | the attempt number is not raised by one |
| each refusal is by name | a document that exists is not refused |
| the check names a report without a row, a wrong verdict, a missing path, a wrong count and a missing ledger line | R1 is never added |
| an unnamed document is a LOOK; one named by its ruling id or its folder is not | that LOOK is never added |
| small readers and writers | the log's line ending is always a bare line feed |
| no key is dropped in silence, and no date, count or evidence of the wrong shape is written | an unknown key of a row is let through |
| a verdict is read bare, after a filing note and after a title; one that the report does not give is refused | a verdict given by hand is not compared with the report |
| a profile path or a mail address is refused by its place and never printed | no profile path is looked for |
| after a rotation an id of the archive is refused, and the block still finds the last id | the archive is not asked for an id |
| the check names a wrong count beside a right one, and a row or a line that is changed or gone | only the last count is compared |
| apply writes a clean batch with its queue and its page, and the check agrees | the loop that writes the files is left out |
| apply writes nothing when the page refuses the plan, when a finding would stand, or when a flag is misspelt | a finding does not stop the write |
| when a later step fails, every file is put back | the files are not put back |

| Test of light-batch | The change |
|---|---|
| a batch of comments, words and a declared test is clean, and its body lists every item | the body leaves out the declared tests |
| each breach of the form is named | the bound on lines is 400; and, alone, the bound on files is 20 |
| after the review only a revert of a whole item, or main taken in, may stand | a commit added after the review is not named |
| taken_out counts the reverts after the review and not one made before it | every revert is counted |
| another branch that changes the same file is a LOOK, at origin or here, however old; one inside this head is not | the branches of this clone are left out |
| a line of code that looks like a comment is no comment | a leading star makes a comment |
| a binary file, a file mode and an empty file are of no kind | a file mode is not looked at |
| a name with an accent or a blank is read like any other | git escapes the names |
| a merge of main alone passes; another line of work and a merge changed by hand do not | a second parent off main passes |
| an old test changed or skipped is a finding; a new one, an import and the test of a changed text are not | a changed old test is only a LOOK |
| a comment that a tool reads and a document that may set a rule are each a LOOK | a comment for a tool is not named |
| the body leaves out the names and addresses at a message's end, and a misspelt flag is refused | the sign-off stays in the body |
| kinds and never-enter paths | the capability files may enter |

**The two tests owed since the first form.** The bounds of a batch stand whole in the light-batch test "each breach of the form is named": three items of 101 lines, and three items of five files. `apply` as a command stands in the last three records tests. Those three do not hold two things that the first form asked for: that a new node stands as `proposed` with `order: null`, and that the block's `tip` is the head.

**The reviewer's nine changes at the first form's gate, by reading.** Still no test turns red for five: a new node written as `ready` with an order; the tip not written; `done` written as null; the check silent on a ledger id used before; `after` silent on a gated head that is not in this head. Two are now held, the two bounds. The count of late reverts alone is now the code itself, and its reverse turns a test red. The limit of 21 days is gone. The build gate runs all nine again and says which turn a test red.

**Ordered: one new file, `scripts/plan/two-skills.test.mjs`, with five tests,** never in one of the six:

| Test | The change |
|---|---|
| a new node is proposed and has no order | it is written as `ready` with an order |
| the block's tip is the head that was given | the tip is not written |
| done is written as the date that was given | it is written as null |
| the check names a ledger id used before, in the ledger and in an archive | that R5 is never added |
| after names a gated head that this head does not hold, also when nothing new stands after it | that line is taken out |

They use the exported functions, and a small git folder where one is needed. No test is ordered for a gap of section 2.5, since it would pin a fault.

## 5. Predictions, what stays unchanged, what stops the piece

**Predicted:**
1. `records.mjs check --rev` on every records commit on main from ledger 1231a on gives no R finding that is untrue when a person reads it.
2. `light-batch.mjs check`, on each light batch merged before this form's commit, at its last head and against main as it stood before its merge, exits 0.
3. The script-test command of the records gate passes with 31 tests more than at the base: 26 and 5.
4. `git diff --stat` against the base shows seven files, all new.
5. Of the reviewer's nine changes, the five named above turn a test of the new file red, and the two bounds turn "each breach of the form is named" red.

A miss is recorded as one. The prediction is not edited.

**Declared unchanged:** every existing file; every rule; the count and the order of gates; every step of the records gate; the hooks, the settings and the dependencies.

**What stops the piece:** a file whose bytes differ from section 2.1; a dependency; a test that is red with no change made; a write by `records.mjs` to anything but the batch's documents, `governance/PLAN.yaml`, `state/gate-log.json`, `state/CUT-STATE.md`, the files of the queue and the site, and its temporary folder; a gate that finds that a page lets a session do more than section 2.7 says; a refusal by the Guardian.

**What would make this form wrong:**
1. An `apply` that ends by itself in a refusal or a finding and leaves a file of the repository changed, outside gap 1.
2. An `apply` that writes over a filed document that it could read.
3. A run of `light-batch.mjs` that changes a tracked file, what is staged, or a branch.
4. A changed line of code that `check` calls a comment, in a way that gap 14 does not name.
5. A gap of section 2.5 with a worse case than its text tells.

**What was not tried, and who tries it:**
- **Windows:** the records gate runs all script tests there before the build gates. The custodian also runs one dry run and one `check` in a scratch checkout.
- **The Guardian:** the scripts are called by `node` from a shell call. The Guardian reads that command and not what a script writes. The custodian's calls before the build gates are the first trial. A refusal stops the work and is quoted whole.
- **A real session with a page loaded:** only after the merge, by the custodian, at the first batch. What asked a question and what did not goes into the tally.

## 6. Instruments

Assertions only: hashes, exit codes, names of failing tests, counts. No measurement against docs/08.

**The trial's tally** counts:
- the batches that went through each skill, and those that did not, with the reason; among them those filed by hand because the script refused or misread;
- what each caught;
- what each got wrong, in two counts: a finding that was not true, and a fault that the records gate, the reviewer, the advisor or the custodian found after the script had said clean;
- the cases of section 2.5, by number; the times that files were put back; the items wrongly called a text;
- the LOOK lines, and how many were real;
- the lines of our rules that the skills make unnecessary.

**These counts of the first form fall away,** since the gap is gone: batches refused after the writing by the site's rule; keys dropped without a word; misspelt flags; binary files, file modes and accents in a light batch; too high a `taken_out`; sign-off lines cut by hand.

## 7. Values and ceilings

- The six files: 1305 lines, by `git diff --numstat` against the merge base. The bytes are fixed, so it can be no other figure.
- `scripts/plan/two-skills.test.mjs`: at most 120 lines. Seven files and at most 1425 lines in all.
- The scripts' own values are standing ones: the block's 6,144 bytes; the ledger's rotation above 153,600 bytes; the light lane's 8 items, 300 lines and 12 files, and 150 lines and 8 files for one item. Each gate compares them with the text they come from. Two are the scripts' own: twelve opening lines for a verdict given by hand, and 300 days within which an archive's id counts as used.

## 8. Block on sight

1. One of the six files differs by a byte from section 2.1.
2. A path in the diff beside the seven.
3. A new dependency, or a change in a lockfile, a hook, a setting or a workflow.
4. A sentence that says a check or a gate is replaced.
5. `records.mjs` or `light-batch.mjs` commits, publishes or fetches, or deletes anything but what section 2.2 names.
6. A use of either skill for a real filing before the merge.
7. A commit of this piece made before the human's word on ADV-2026-12-31-64 is filed.

## 9. Gates

- **Form gates:** the architect and the reviewer, both on this text, before it is committed.
- **Build gates:** the architect and the reviewer, both on the pull request. Each says: whether the six hashes are the human's; whether a dependency comes in; what the `allowed-tools` lines give, against section 2.7; whether the gaps are told rightly and fully; which further test is owed; and whether security posture changes in what the app exposes, how the data plane admits a consumer, or what the page may call.
- **The reviewer** also runs the nine changes of section 4 again and some of their own, tries gap 12 on a line of the product, reads both scripts against `scripts/plan/plan.mjs`, `scripts/hooks/flush.mjs` and the light lane's form, and tries `check` on past commits.
- **CI** green at the gated head, and the records gate's whole script-test command green on Windows.
- **No operator part.** Nothing the app shows changes.
- **Before the merge:** the human's word on ADV-2026-12-31-64 is filed, and the advisor has told the human of gap 12 in plain words.
- **After the merge:** before the first batch a field of the continuity block is shortened. The trial week starts on the day of this piece's merge, and both skills are used for every batch they fit. The tally goes to the advisor for the human, who decides whether they stay. Until then both stay in use, and the tally says up to which day it counts. **The trial of a skill stops, and the advisor is told at once,** if `file-records` brings a wrong record to main, or if an item that `light-batch` called clean goes to the gate with a changed product line that is no ruled text, or with a path that the standing form keeps out.

## 10. Amendments

None. Append only.
=== FORM ENDS ===

## Files read

In `D:/wt-data/skills2-form-1231/in`, whole:
- the-humans-third-message.md, adv-2026-12-31-65.md, -66.md, -51.md and -45.md, found-by-the-gates.md, MUTATIONS.md
- repo/scripts/plan/records.mjs, records.test.mjs, light-batch.mjs, light-batch.test.mjs
- repo/skills/file-records/SKILL.md and repo/skills/light-batch/SKILL.md; of the `sketch-first` page only its `allowed-tools` line was used
- first/form-of-the-first-six.md, first/rep-skills-fgate-reviewer-1231.md, first/rep-skills-fgate-architect-1231.md, first/rep-skills-narrow-architect-1231.md

In `D:/wt/read-main-443a6bc9`, in whole or in part:
- docs/PREREGISTRATION-TEMPLATE.md, from the full form to its end
- governance/AUTONOMY.md, sections 1, 33, 39 and 40; governance/forms/root/LIGHT-LANE-STANDING-FORM.md
- scripts/plan/plan.mjs, queue.mjs, site.mjs, rotate-cut-state.mjs, yamlSubset.mjs; scripts/hooks/flush.mjs and profile-path-scan.mjs
- by search only: state/gate-log.json, state/CUT-STATE.md, the first lines of the filed gate reports, .github/workflows/governance-ci.yml, .gitattributes, .gitignore, the tracked `.claude` settings and agent definitions, scripts/plan/health.mjs and forms-layout.mjs, and the product sources for the examples of gaps 12 and 14

No call was refused, by a hook, a check or a permission.

---

*Filed by the custodian as the architect gave it, unchanged.*
