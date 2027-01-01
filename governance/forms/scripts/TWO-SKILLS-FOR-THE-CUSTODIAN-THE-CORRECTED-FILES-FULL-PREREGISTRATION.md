# Two skills for the custodian, `file-records` and `light-batch`, the corrected files: full preregistration

**Authority.** The plan node two-skills-for-the-custodian-the-corrected-files; the human's third message of 2026-12-31 to the advisor (`state/directives/2026-12-31-the-humans-third-message-to-the-advisor-the-corrected-files-for-the-two-skills.md`); the human's approval of ADV-2026-12-31-64 (`state/directives/2026-12-31-the-humans-message-adv-2026-12-31-79-and-adv-2026-12-31-64-approved.md`); ADV-2026-12-31-65 item 3, ADV-2026-12-31-66 item 4 and ADV-2026-12-31-68, each filed under `state/directives/`.

**The human approved ADV-2026-12-31-64 on 2026-12-31, before this form went to a gate.** Nothing is copied under `.claude/` or into `scripts/plan/` of any checkout before that approval is filed on main and this form is committed.

**Drafted by** the architect, 2026-12-31, from the corrected files, the gates' list of faults, both gate reports on the first form, the light lane's standing form and `docs/PREREGISTRATION-TEMPLATE.md`, read at main 443a6bc9c. Committed before any of the files enters a branch. Append-only once committed. An amendment made after a result has been seen says so in its first line.

**The class.** Full form, both form gates and both build gates (`governance/AUTONOMY.md` section 40 (ii)): over 260 changed lines, and each page carries a permission line.

---

## 0. Disclosure

- A chat that the human worked with wrote the files. By the human's message its results are readings. The gates check the files like any other code.
- **The files are approved by their bytes.** This piece enters them or stays out. It cannot correct them. A fault goes to the advisor, and a changed file needs the human's word.
- The first version's piece rests and keeps its one FAIL on record. This is another piece, and its stop rule counts from nothing.
- The author read all six files whole and ran nothing. What this form says of the code is by reading until a gate has run it, except where gap 12 names a trial.
- The reuse index holds no prior art.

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

Six new files, 1305 lines, counted by a search for every start of a line. The custodian compared sizes and hashes with the human's table, and all were equal. The test file of section 4 is a seventh new file. No existing file changes.

### 2.2 What `records.mjs` does

- `apply <batch.json>` works the batch out in memory: copied documents, gate-log rows, edited and new plan nodes, the ledger line, the continuity block. It tries the new plan with `scripts/plan/queue.mjs` and `scripts/plan/site.mjs` in a temporary folder and runs its own check on the result. A refusal or a finding there writes nothing. Then it writes, makes the queue and the site, and checks again. An error while it writes puts every file back.
- `--dry-run` stops before the writing and prints the paths, the rows with their attempt numbers, and the findings.
- `check` reads the working tree against HEAD, or a past commit with `--rev`. Its findings are R1 to R7, explained in the file's head. A `LOOK` is a document that the new text does not name, or a report whose verdict it cannot read.
- It refuses unknown keys and flags, and wrong dates, counts and evidence.
- It commits, publishes and fetches nothing, and writes over no filed document that it can read. It deletes only its temporary folder and, when it puts back, what it made. Section 2.7 names the one call of `check` that empties another file.

### 2.3 What `light-batch.mjs` does

- `check` reads a branch against main: the bounds, the kind of each item, the paths that never enter, changed old tests, merges, and other branches that hold the same file, of this clone and of origin as last fetched. It takes each commit as one item.
- It reads the whole file to tell whether a line is a comment.
- `body` prints the pull request's list and the message that declares the tests, without closing lines that hold an address.
- `after --reviewed <commit>` says whether only reverts of whole items and merges of main stand after the gated head, and counts those reverts.
- It changes no tracked file, nothing staged and no branch. Its check of a merge leaves unreferenced objects in git's store.

### 2.4 The list of the gates, point by point

**Corrected:**
- Pages 1, `Read` and `Write` with no path (the `allowed-tools` lines).
- Records 1, writes before it refuses (`tryGenerated`, `writeAll`; a stopped process remains, gap 1); 2, the late closing check (`main`, `checkTree`); 3, an id taken twice (`inArchive`); 5, a misspelt `--dry-run` (`main`); 11, page and script on a verdict (page, step 1 and "gates").
- Light 1, code as a comment (`commentLines`; gaps 12 and 14 remain); 2, binary file and file mode (`filesOf`); 3, `taken_out` (`after`); 4, a name with an accent (`reader`, `filesOf`); 6, other branches (`othersOn`, `lastFetch`; gap 18); 8, sign-off in the body (`bodyOf`; gap 20); 9, no test of the bounds (section 4); 10, the page on revert and CI (page, "After the gate").

**In part:**
- Records 4, dropped keys are now refused (`only`, `evidenceText`), but a `proposed` node can still be placed (`editNode`, gap 4); 6, a person's name (`clean`, gap 6); 7, a bare verdict (`verdictOf`, `roleOf`, gaps 2 and 3); 8, a wrong count (`planBatch`, `findings`, gap 5); 9, append-only (R7 in `findings`, gap 7); 10, no test of `apply` (section 4).
- Light 5, merges are read (`mergeFault`), two items of one kind are not seen (`check`, gap 16); 7, paths and old tests (`NEVER`, `MAY_RULE`, `oldTests`, gaps 13 and 15).

**Unchanged, and meant by the human:** Pages 2, a session loads a page by itself.

### 2.5 The gaps known before the merge

**Of `records.mjs`**

1. **A stopped process.** An error puts the files back. A process that is killed, crashes or runs into a time limit between two writes does not. Some files are then new and some old, and the next run is refused or builds on half a batch. If the last check, after the writing, cannot read something, the script says that nothing is written although all is. **By hand:** after any end but exit 0 the custodian reads `git status`. Where files were written, they restore them with `git restore`, the queue's and the site's too, remove the copied new ones after looking at each, and run again. **Before each `apply`** the custodian stages what is not committed yet in the files that it writes: an earlier batch, an edit by hand. `git restore` then goes back to exactly that. **After a half-written batch nothing is staged before the restore,** since the half would be staged with it. If an earlier batch or an edit was not staged, the custodian first copies the changed files to a folder outside the repository, restores all of them, removes the new files of both batches after looking at each, and runs both batch files again in their order. An edit by hand is made again from the copy. A file that the script could not put back is named under NOT PUT BACK. Putting back removes a folder that the script made, with all that lies in it. An edit by another process during the run is lost: only one session files.
2. **A verdict read wrongly.** The script takes the first verdict word after a colon, so a first line that names an earlier FAIL before its own verdict can be read as that FAIL. "PASS with notes" in small letters is read as PASS. Nothing warns of it, and the batch cannot put the row right, since another `verdict` is refused. A verdict given by hand, where the script reads none, need only stand in the first twelve lines that are not blank, even about another gate. **By hand:** the custodian compares each row of the dry run with its report. A batch with a misread verdict is filed by hand, and the untrue R2 that `check` then prints is noted.
3. **A report whose name does not end in its role,** `-architect.md` or `-reviewer.md`, with a number or without. `…-reviewer-second-attempt.md` is one. A FAIL filed so with no row, or with a wrong one given by hand, ends clean. At most a LOOK says that the document is not named. Reports outside `state/consults/gates/` are not read for a verdict. A new row of the same role and verdict that names no report can answer for another piece's report. The custodian counts one row for each gate report, by its path.
4. **A `proposed` node can still be placed.** `ready` and `blocked` are refused. `in-progress` and `done` are taken, and `ready` after them, even in one batch with two entries for the node. Only the human places a node (`governance/AUTONOMY.md` section 1). The custodian keeps that, and gives a node one entry in a batch.
5. **Wrong counts that no one names:** too low a count in a new ledger line that is not the last; the block's count when the batch has no row; a count written another way than the script's, or in a summary or a note. A second old count in the block stops every batch with rows until the field is given whole.
6. **Personal matter.** A person's name is not looked for. A profile path in its flattened form, a folder name with dashes, passes, and the commit hook refuses it only after the batch is written. The names of paths, and the values of `gate` and `evidence`, are not looked at. An address inside a harmless text is refused. The custodian's reading and the screen stay, and come before the batch.
7. **What `check` does not guard:** a filed document that was changed or removed, the content of an archive, the order of ledger lines, lines set in under one, and the plan: a node taken out, an order or a lane's priority changed, an old summary rewritten or cut away. After the writing it misses a new file whose name has an accent.
8. **A foreign report in the tree.** An untracked gate report of another piece, with a verdict and no row, stops every batch with R1. The custodian files both together.
9. **Values taken as they come:** a misspelt `gate` starts its attempts at 1; an `attempt` given by hand may repeat a number; a node may be `done` with no date; of a key written twice the last one counts. These end clean too: a row on another node of the plan than its report is about; a row that says architect for a reviewer's report; two rows for one report; a PASS given by hand in a row that names no report; a closed node that is opened again; an `evidence` path or a `gate` that does not exist; a ledger id of another day. A `tip` or a time given in `flush` is dropped without a word. The custodian compares each row of the dry run, its node, gate and verdict, with the report.
10. **In every batch, also the first after a rotation,** the id in `position` is renewed only where the last id stands there exactly once, with a full stop behind it. Else R5 stops the batch, nothing is written, and the custodian gives `position`.
11. **A path that does not exist yet,** or stands on another branch, stops the batch. If it must be named, the custodian files by hand and says so.

**Of `light-batch.mjs`**

12. **A changed product line can end clean as a text of the app. This is the worst one.** In a Rust, script or HTML file three things compare as equal: what stands in quotes; what stands between a `>` and the next `<` on a line, with no brace between; and lines that change places, also into or out of a condition. Quotes are taken by their sign alone: the code inside `${...}` of a template on one line, and all code between two apostrophes that are no quotes, such as two lifetimes in Rust, compare as equal too. The `>` may be the end of an arrow, so a changed return type before a `<`, or a changed condition in a short function, is not seen. A changed limit between two comparisons, a changed type between two generics, a changed command name, wire code or SQL text, a changed import path, `cfg` or EPSG code, the source of a script in an HTML file, and two code lines in another order each give the kind "String", exit 0 and only the LOOK that every such item gets. An old test changed the same way in one commit with such an item is only a LOOK too. The custodian tried a changed condition, a changed command name and two lines in another order on the two functions, not on a run of the script on a branch: each was called a text. **By hand:** the custodian reads the whole diff of every item of that kind before the batch is made, whatever the script says. If it changes anything but a ruled text, it is out. The lane's reviewer reads every item's diff and gives the five answers as before. Nothing of the standing form or of the merge check rests on the script (ADV-2026-12-31-68 item 4).
13. **An old test weakened by added lines alone,** such as an early `return` or a condition around it, is neither a finding nor a LOOK. An old test inside a Rust source file is not known as a test: where only its texts change, the item is called a text. The custodian and the reviewer read each change to an old test, wherever it stands.
14. **Comments that something reads.** A comment that one of our own tests reads, and a changed line inside a code example of a Rust comment, end clean with no LOOK. A text line in JSX that begins with `//`, and the first line `#!` of a shell script outside the barred folders, count as comments. **So do these product lines, clean and with no LOOK:** a blank line put into or taken out of a text of several lines; in a script file, code between a `/*` that stands in JSX text, or in a regex right after a closing bracket, and the next `*/`; in an HTML file, code between a `<!--` that stands in a script's text and the next `-->`; in a PowerShell file, a `#Requires` and a line with `#` in front inside a text of several lines. The reviewer's form gate tried each on the script's functions. **By hand:** the custodian reads the whole diff of every item of the kind Comment too.
15. **Paths that the standing form keeps out and that end clean, with no LOOK:** a document that sets a rule and is not on the script's two lists, such as a README in a module's folder; a licence text under another spelling, `engine/compat-corpus/LICENCES.md`; a filed `.md` record under `state/`, also a message of the human's; and a fixture outside a folder named `fixtures`. Most fixtures of main lie under `tests/data/`. There a new file, or lines added to an old one, is an item of the kind Test, and clean once the batch declares its tests. The custodian compares every path of the batch with the standing form's "What never enters".
16. **What a diff does not show:** two items of one kind in one commit; a changed recorded result in a walkthrough; captures owed; whether a declared test is the one that was added; who may build a batch; whether a change of style hides, moves or resizes something or touches the map, since every change of a `.css` file is a look and gets no LOOK. No line speaks of them.
17. **`after` compares a revert without white space and line numbers.** A revert that leaves other white space, or puts lines back in another place, counts as whole. The last line says "less whole items" also when main was taken in; a line above says that. An item taken out because it leans on another counts in `taken_out`.
18. **Work it cannot see:** what is not committed, and commits with no branch. The time of the last fetch may be that of one branch alone. The custodian fetches all of origin first.
19. **Stricter than the form.** A new test inside a Rust source file is a finding, though the form admits it. An item of captures alone is one too, and so is a look made in a `.tsx` file, unless only what stands in quotes changes. Generated files count towards the bounds, and the whole of docs/08 is barred, not its budgets alone. There the standing form governs, and the custodian says so to the reviewer.
20. **The body** still carries a name that stands in the declaring message without an address. The custodian reads it before it goes out.

**Of both**

21. **Values that stand twice.** The light lane's bounds and its list of what never enters, the eight evidence pointers, the verdicts, the names of the queue's and the site's files, and the printed 6,144 are written into the scripts a second time. When their source changes, the scripts go on with the old value and no test turns red. A piece that changes one of these sources says whether the scripts change with it. The block's cap, the ledger's limit, the plan's rules and the path scan are taken from their own files and follow them.

Once this form has passed its gates, these gaps go to the human as one page for the files' author, with the seven places where the code does less than the message says (gaps 1, 4, 5, 6 and 13, and sections 2.3 and 2.7).

### 2.6 What a batch cannot do, and who does it

The custodian does these by a script of their own in the same commit, as today: append to a filed form; change of a node anything that the page does not name, such as `needs_human`, `generation` or `merge`, and `order` only on the word of the one who places the node; add to the quote check's baseline; file captures, files that are not `.md`, or anything under `state/questions/`. A filing line under a report is added before the batch. The custodian also counts the FAILs for the stop rule, stages the named paths, runs the quote and cite checks, and commits. The stop rule counts the FAILs of all gates of a piece. `attempt` counts the rows of one node and one gate and stays that number, although step 3 of the page speaks of the stop rule there. A rotation of the ledger is run before a batch, since its script refuses while a tracked file is changed. The page has no step for it, and the note that `records.mjs` prints names the next session start. `governance/AUTONOMY.md` section 33 (ii) asks for it before the first records commit of each week, and before any other while the file is over its limit. The custodian follows the rule and not the note: where a dry run prints the note, the rotation comes first.

### 2.7 What a page lets a session do

- `file-records` names `Bash(node scripts/plan/records.mjs *)`, and `light-batch` names `Bash(node scripts/plan/light-batch.mjs *)`. Neither names Read, Write or Grep. **That is less than the first version gave.** It is more than today, when `.claude/skills/` does not exist and the tracked settings hold no permission line.
- With `file-records` loaded, any call of its script with any arguments needs no question. It can read any file that the batch names and copy it into a filing folder as `.md`, and can change the plan, the gate log, the ledger, the queue and the site. **It can also empty any file that the account may write.** `check --rev` hands its value to git unread. With `--rev --output=<path>` git opens that path for writing and leaves a second, empty file beside it, and the script then ends with exit code 2. The reviewer's form gate saw it on a file of its own. The custodian gives `--rev` a commit id and nothing else.
- With `light-batch` loaded, the same holds for a script that reads git.
- The path is relative: the call runs the script of the checkout in which the shell stands, also a changed one on a branch. The line fixes the path and not the bytes: whoever may change that file decides what runs without a question. The custodian calls it from the main checkout, or from the branch only for that branch's batch.
- What the line gives for a command joined with others, or for one whose output is sent to a file, has not been observed. The page asks for neither.
- A session can load a page by itself, which is meant. No agent definition lists the Skill tool, so by this form the custodian's session alone uses them.

### 2.8 Portability

Node's standard library and git; the merge check needs git 2.38 or later. The tests make their folders in the system's temporary folder and remove them. CI runs them on Linux, the records gate on Windows. macOS is not run and not claimed.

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
| a verdict is read bare, after a filing note and after a title; one that the report does not give is refused | a verdict given by hand is not compared |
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

**The two tests owed since the first form.** The bounds of a batch stand whole in "each breach of the form is named": three items of 101 lines, and three items of five files. `apply` as a command stands in the last three records tests. They do not hold two things that the first form asked for: a new node stands as `proposed` with `order: null`, and the block's `tip` is the head.

**The reviewer's nine changes at the first form's gate, by reading.** Five still turn no test red: the changes of the next table. The two bounds are now held. The count of late reverts alone is now the code itself, and its reverse turns a test red. The limit of 21 days is gone. The build gate runs all nine again and says which turn a test red.

**Ordered: one new file, `scripts/plan/two-skills.test.mjs`, with five tests,** never in one of the six (allowed by ADV-2026-12-31-68 item 5):

| Test | The change |
|---|---|
| a new node is proposed and has no order | it is written as `ready` with an order |
| the block's tip is the head that was given | the tip is not written |
| done is written as the date that was given | it is written as null |
| the check names a ledger id used before, in the ledger and in an archive | that R5 is never added |
| after names a gated head that this head does not hold, also when nothing new stands after it | that line is taken out |

They use the exported functions, and a small git folder where one is needed. No test is ordered for a gap of section 2.5, since it would pin a fault.

## 5. Predictions, what stays unchanged, what stops the piece

**Predicted.** The human's message already gives results of the chat's own runs for 1, for 2 and for the 26 tests. They are readings (section 0), so each is run here again:
1. `records.mjs check --rev` on every records commit on main from ledger 1231a on gives no R finding that is untrue when a person reads it.
2. `light-batch.mjs check` exits 0 on each light batch merged before this form's commit, at its last head and against main as it stood before its merge.
3. The script-test command of the records gate passes with 31 tests more than at the base: 26 and 5.
4. `git diff --stat` against the base shows seven files, all new.
5. Of the reviewer's nine changes, the five turn a test of the new file red, and the two bounds turn "each breach of the form is named" red.

The reviewer's form gate has run 1 on the 21 records commits of 1231a to 1231v, all clean, and 2 on the nine light batches merged by 2d81c6d14, none with a finding; it did not make git's trial of the three merges in them. For those, 1 and 2 are no predictions. The build gate also runs `check --rev` on 18c3125f0 and 0fa28e09a: each gives one LOOK, which shows that a clean answer is not a blind one.

A miss is recorded as one. The prediction is not edited.

**Declared unchanged:** every existing file; every rule; the count and the order of gates; every step of the records gate; the hooks, the settings and the dependencies.

**What stops the piece:** any point of section 8; a test that is red with no change made; a write by `records.mjs` to anything but the batch's documents, `governance/PLAN.yaml`, `state/gate-log.json`, `state/CUT-STATE.md`, the files of the queue and the site, and its temporary folder, outside the call that section 2.7 names; a gate that finds that a page lets a session do more than section 2.7 says; a refusal by the Guardian.

**What would make this form wrong:**
1. An `apply` that ends by itself in a refusal or a finding and leaves a file of the repository changed, outside gap 1.
2. An `apply` that writes over a filed document that it could read.
3. A run of `light-batch.mjs` that changes a tracked file, what is staged, or a branch.
4. A changed line of code that `check` calls a comment, in a way that gap 14 does not name.
5. A gap of section 2.5 with a worse case than its text tells.

**What was not tried, and who tries it:**
- **Windows:** the records gate runs all script tests there before the build gates. The custodian also runs one dry run and one `check` in a scratch checkout.
- **The Guardian:** the scripts are called by `node` from a shell call. The Guardian reads that command and not what a script writes. The custodian's calls before the build gates are the first trial. A refusal is quoted whole.
- **A real session with a page loaded:** only after the merge, by the custodian, at the first batch. What asked a question and what did not goes into the tally.

## 6. Instruments

Assertions only: hashes, exit codes, names of failing tests, counts. No measurement against docs/08.

**The trial's tally** counts:
- the batches that went through each skill, and those that did not, with the reason; among them those filed by hand because the script refused or misread;
- what each caught;
- what each got wrong, in two counts: a finding that was not true, and a fault that the records gate, the reviewer, the advisor or the custodian found after the script had said clean;
- the cases of section 2.5, by number; the times that files were put back; the items wrongly called a text;
- the LOOK lines, and how many were real; the LOOK of gap 12 always counts as real;
- the lines of our rules that the skills make unnecessary.

**These counts of the first form fall away,** since the gap is gone: batches refused after the writing by the site's rule; keys dropped without a word; misspelt flags; binary files, file modes and accents in a light batch; too high a `taken_out`; sign-off lines cut by hand.

## 7. Values and ceilings

- The six files: 1305 lines, by `git diff --numstat` against the merge base. The bytes are fixed, so it can be no other figure.
- `scripts/plan/two-skills.test.mjs`: at most 120 lines. In all seven files and at most 1425 lines.
- Standing values in the scripts: the block's 6,144 bytes; the ledger's rotation above 153,600 bytes; the light lane's 8 items, 300 lines and 12 files, and 150 lines and 8 files for one item. Each gate compares them with the text they come from. The scripts' own: twelve opening lines for a verdict given by hand, and 300 days within which an archive's id counts as used.

## 8. Block on sight

1. One of the six files differs by a byte from section 2.1.
2. A path in the diff beside the seven.
3. A new dependency, or a change in a lockfile, a hook, a setting or a workflow.
4. A sentence that says a check or a gate is replaced.
5. `records.mjs` or `light-batch.mjs` commits, publishes or fetches, or deletes or empties anything but what sections 2.2 and 2.7 name.
6. A use of either skill for a real filing before the merge.
7. A commit of this piece made before the human's word on ADV-2026-12-31-64 is filed.

## 9. Gates

- **Form gates:** the architect and the reviewer, both on this text, before it is committed.
- **Build gates:** both again, on the pull request. Each says: whether the six hashes are the human's; whether a dependency comes in; what the `allowed-tools` lines give, against section 2.7; whether the gaps are told rightly and fully; which further test is owed; and whether security posture changes in what the app exposes, how the data plane admits a consumer, or what the page may call.
- **The reviewer** also runs the nine changes of section 4 again and some of their own, tries gap 12 on a line of the product, reads both scripts against `scripts/plan/plan.mjs`, `scripts/hooks/flush.mjs` and the light lane's form, and tries `check` on past commits.
- **CI** green at the gated head, and the records gate's whole script-test command green on Windows.
- **No operator part.** Nothing the app shows changes.
- **Before the merge:** no further word of the human is needed if the files in the pull request equal the hashes that their approval names. The advisor compares them at the merge check (ADV-2026-12-31-68 item 5).
- **After the merge:** before the first batch a field of the continuity block is shortened, and one line is put into the block: before each batch with either skill, read section 2.5 of this form. Neither page names this form. The line stays until the human has decided. The trial week starts on the day of this piece's merge, and both skills are used for every batch they fit. The tally goes to the advisor for the human, who decides whether they stay. Until then both stay in use, and the tally says up to which day it counts. **The trial of a skill stops, and the advisor is told at once,** if `file-records` brings a wrong record to main, or if an item that `light-batch` called clean goes to the gate with a changed product line that is no ruled text, or with a path that the standing form keeps out. The page then stays on main and can still be loaded, so the line in the block says that this skill is not used, until the advisor has ruled.

## 10. Amendments

None. Append only.

## 11. The two form gates and their closing

Both gates read the draft once. The architect: PASS WITH NOTES, nothing blocking (`state/consults/gates/2026-12-31-two-skills-for-the-custodian-the-corrected-files-form-gate-architect.md`). The reviewer: PASS WITH NOTES, with ten findings that blocked until their words stood here, all of them wording (`state/consults/gates/2026-12-31-two-skills-for-the-custodian-the-corrected-files-form-gate-reviewer.md`). FAIL in all on this piece: none. ADV-2026-12-31-86 (`state/directives/2026-12-31-advisor-ruling-adv-2026-12-31-86-the-corrected-files-of-the-two-skills-after-both-form-gates.md`) rules the places where the two reports give two wordings, and no second form gate is owed. Entered by a script, which then put the old texts back and found the draft again byte for byte: every finding of both reports with these exceptions.
- **Gap 12:** the reviewer's F5 and F6 stand. The architect's F6 is not entered, since F5 holds what it says.
- **Gap 7:** the architect's F11 stands, with "an old summary rewritten or cut away" for "an old summary rewritten". The reviewer's F10 is closed by these words and is not entered a second time.

**What binds the piece beyond the sections above:**
- **The fault that section 2.7 tells of is before the human,** as the draft ADV-2026-12-31-85: `check --rev` hands its value to git unread. The build and its gates may run. Until the human has answered, no session loads either page and nothing merges. This goes before section 9's line on the merge. If they approve the draft, an amendment names the changed file and its hash. If they do not, the files go in as approved.
- **A later change to `records.mjs` or `light-batch.mjs`** is of the full class with both gates, since the permission line fixes the path and not the bytes. As long as the files stand as the human approved them by hash, a change to their bytes, or to a page under the repository's skills folder, also needs the human's word.

### Amendment 1, 2027-01-01: one change to `records.mjs`, by the human's word

scope addition, on ADV-2026-12-31-85, which the human approved on 2027-01-01 (`state/directives/2027-01-01-the-humans-message-adv-2026-12-31-87-85-and-83-approved.md`). Section 11 says that an amendment then names the changed file and its hash; this is it. The change was built on the branch after the approval and before this amendment stood on `main`; no gate has read it yet.

1. **The changed file.** `scripts/plan/records.mjs` is now 29,073 bytes, sha256 fa6bdb2ec5d4be461913a7d54184bd8a8a05e864aedb816f724e0c1496b9b71f, in place of the hash that ADV-2026-12-31-64 approved. The other five files stay as approved there.
2. **The change.** `check --rev` takes a commit that git knows and nothing else. A value that begins with a dash is refused before git is called. A value that git does not know as a commit is refused, an empty one among them. git reads the value itself in one question alone; every later call gets the full id that git gave. **The call that the reviewer's F1 made, which emptied a file, is refused now.** Section 2.7's fault is closed by it.
3. **The test,** the sixth of `scripts/plan/two-skills.test.mjs`: `check takes a commit that git knows and nothing else, and writes no file`. Two changes turn it red: both refusals of a dash value taken out (the file is emptied), and the question to git taken out. The first refusal alone taken out leaves it green, because the second then refuses the same value.
4. **The declared changes are 34 and not 31:** the form's tables give 32, since one test has two of them, and the two of item 3 come to them.
5. **Sizes.** Seven files and 1,425 lines, which is the form's stop. No room is left: one more line is a budget record first.
6. **Unchanged:** section 11's two rules. Until this change is on `main` with both build gates passed, no session loads either page and nothing of the piece merges.

### Amendment 2: what the architect's build gate found

Made after that gate's result was seen. No file changes by it.

1. **Gap 4 is wider than its text.** `status`, `gate` and `depends_on` of a node, and `lane`, `phase`, `kind`, `gate` and `depends_on` of a new node, are written into the plan without a look for a line break. A value with one can add lines: a verdict in the human's name, with which a node that only the human closes is written as done, or a second node with an order. A plain `done` on such a node is refused. By hand: no value of a node holds a line break, and the custodian reads the plan's diff before each commit.
2. **Values that nobody gave.** A row without `date` gets the day of its filing in UTC, not the day of its gate. A new node is written as needing no human, with no felt verdict, 0 minutes, kind task and phase prototype, unless the batch says otherwise; that it needs the human can only be written by hand. The custodian gives `date` where the gate was on another day, and sets these values of each new node on purpose.
3. **What Amendment 1 puts out of force:** in section 2.7 the sentences on an emptied file and on the unread value; the last sentence of section 2.2; the exception for that call in section 5. In section 8, point 1 is read with the new hash of `records.mjs`, and point 5 without the emptied file. Prediction 3 is 32 tests and not 31: 26 and 6.
4. **The line in the continuity block** stands there before any session loads a page, and names sections 2.5 to 2.7 and both amendments. A `flush` value replaces its whole field, so each new text of that field carries the line on.
5. Item 2 of Amendment 1 has one exception: a name with a caret in front comes back from git with the caret. The next calls fail on it, the exit code is 2 and nothing is written.
6. Gap 18 also: `light-batch.mjs` does not see that a batch is for a release branch. The custodian keeps that.
7. Gap 1 also: a file named under NOT PUT BACK may be unchanged, for example when it is read-only. `git status` tells.

### Amendment 3, 2027-01-01 (post-result, closing): pull request 550 at 995b042ad4ab6c090aff48acdf9d21270184ad81

- **Size:** seven files and 1,425 lines added plus removed, which is the form's stop and not past it.
- **FAIL in all: none.** Both build gates end PASS WITH NOTES, nothing blocking; what the architect's found stands in Amendment 2. The second gap of `records.mjs` went to the human, who lets the piece merge with it (`state/directives/2027-01-01-the-humans-message-adv-2027-01-01-13-approved.md`).
- **Checks at the head:** eight rows, all completed with success. Merged into main at 8fa168694.
- **The trial week** begins with the merge and runs to 2027-01-08. At each batch the custodian writes down what it caught, what it got wrong, its `LOOK` lines and how many were real, and the lines of the rules that it makes unnecessary. A fault found after a clean answer is a lower bound of what the skill missed.
- **Before a page is loaded** the line of Amendment 2, item 4, stands in the continuity block. It is written there by the ledger that files this amendment.
