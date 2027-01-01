# One skill for the custodian, `sketch-first`, with its script and test: full preregistration

**Authority.** The plan node one-skill-for-the-custodian-sketch-first; the human's approval of ADV-2026-12-31-44 (`state/directives/2026-12-31-the-humans-message-adv-2026-12-31-44-approved.md`); ADV-2026-12-31-45 (`state/directives/2026-12-31-advisor-ruling-adv-2026-12-31-45-the-humans-second-message-a-sketch-before-the-form-its-parts.md`); the human's approval of ADV-2026-12-31-83 (`state/directives/2027-01-01-the-humans-message-adv-2026-12-31-87-85-and-83-approved.md`), which says how the trial is judged; and the human's approval of ADV-2026-12-31-64 (state/directives/2026-12-31-the-humans-message-adv-2026-12-31-79-and-adv-2026-12-31-64-approved.md), for the page, which replaces the first one; and the human's approval of ADV-2027-01-01-22 (`state/directives/2027-01-01-the-humans-message-adv-2027-01-01-46-39-30-22-and-20-approved.md`), for the test's one change and the rule by hand.

**This form goes to no gate before the human's word on ADV-2027-01-01-22 is filed on main.** Nothing is copied under `.claude/` or into `scripts/plan/` of any checkout before that and before this form is committed.

**Drafted by** the custodian, 2027-01-01, from the three files, the rulings above and the form of the two other skills, read at main e65fe7d8d. Append-only once committed. An amendment made after a result has been seen says so in its first line.

**The class.** Full form, both form gates and both build gates (`governance/AUTONOMY.md` section 40 (ii)): over 260 changed lines, and the page carries a permission line.

---

## 0. Disclosure

- A chat that the human worked with wrote the files. Its results are readings. The gates check the files like any other code.
- **The files are approved by their bytes,** the test file with the one change of ADV-2027-01-01-22 item 2. This piece enters them or stays out. A fault goes to the advisor, and a changed file needs the human's word.
- **Runs were made before this form was written,** by the custodian on 2027-01-01, in a folder outside any checkout: the six tests as first approved (five green, one red, three times out of three, on Windows), the six tests with the one change (all green), and twenty single changes of the script under the changed test (section 4). So section 4 tells what was seen and predicts nothing of it. No session has loaded the page, and the script has run on no sketch of this project.
- The same twenty changes ran first under the test as first approved. Its red test hid two of them, so they were made again.
- The custodian will use the skill and wrote this form. Both form gates and both build gates are made by others.

## 1. What this form may and may not claim

- It may claim that the three files are in the repository byte for byte, that the six tests pass on Windows and Linux, and that each turns red under its changes in section 4.
- It claims no fewer failed gates and no saving of time or tokens. The trial of five pieces counts.
- **It changes no rule.** A clean sheet stands in for no check and no gate, and it says nothing of the design.
- No product code, no string the app shows, no wire, no CRS, no ADR, no performance number, no docs/08 row.

## 2. The change

### 2.1 The files

| Path | Bytes | Lines | sha256 |
|---|---|---|---|
| `.claude/skills/sketch-first/SKILL.md` | 4820 | 66 | b91b5d184ccb3f886a8dea0365163b015ab228702650e9d5b35a06e9ac3e7164 |
| `scripts/plan/sketch-facts.mjs` | 19569 | 236 | 2e525729082d34929a9879e3cceee2a9ec4d088932896e421bece48e2982b917 |
| `scripts/plan/sketch-facts.test.mjs` | 7348 | 92 | 6829238769628fd379599a2ec27b72d2d5af8d99841878d34613086c33d6ea41 |

Three new files, 394 lines. No existing file changes. The test file as first approved has 7343 bytes and the sha256 457b88ee92bfa5dabd11fc62bf20674e53b4533c35237768ce4391425f6b57fe; the two differ on one line, in the test on a product file, where the pattern of a separator takes one or two in place of one. Node's test printer writes the separator of a Windows path twice.

### 2.2 What the script does

- It reads `sketch.json`, and refuses a main checkout, a branch, uncommitted work, a base that is not below the sketch, a sketch that changes nothing, a missing key and an unknown runner.
- It runs the commands under `setup`; each test at the sketch, with the product files of the base, and under each of its mutations; each suite, and again with the files of the base when something is red; and the commands under `checks`.
- It reads the rest from the diff: files and sizes, new texts, where an old text or a removed declaration still stands, and new public names that no product code calls.
- It changes product files in the sketch's worktree while it runs, puts every byte back and compares hashes, with the exceptions of gap 4. A file that a mutation names may be any file, not only a product file. By itself it commits, publishes and fetches nothing; a program that it starts writes its build output, and cargo may fetch a crate that is missing.
- It writes one sheet, to the screen or to the file after `--out`. Exit 0: no problem; 1: problems; 2: refused, or broken off (gap 4).

### 2.3 What the page orders

Nine steps, from the worktree to its removal. They put into a page what the human approved in ADV-2026-12-31-44 and ADV-2026-12-31-64. ADV-2026-12-31-45 is the advisor's and says how the trial runs. Where the page and a ruling differ, the ruling holds: the worktree is made by the custodian and only that one is removed (-45 item 4); the trial counts five pieces that -45 item 2 describes; the build's worker is not given the sketch and is not the agent that made it; the page is used for the five pieces alone, each named to the advisor when its sketch starts, and not after the fifth or a stop until the human decides; a gate may run again whatever the sheet tells.

### 2.4 What the page lets a session do

- The page names `Bash(node scripts/plan/sketch-facts.mjs *)`. With it loaded, any call of the script needs no question.
- **That gives, in effect, any command.** The script starts every program that `sketch.json` names under `setup` and `checks`, and runs the test files and the cargo arguments that it names. The Guardian reads the call of the script and not that file.
- The file after `--out` is written over without a question, whatever it held, wherever the account may write.
- A mutation's file is taken relative to the worktree, and a path that climbs out of it is not refused: such a file is changed and put back; if the run is stopped it stays changed, and the next run does not refuse. A `cwd` and the `file` of a test or suite may climb out too, and what lies there runs. `dir` may name any clean linked worktree on no branch, a gate's checkout among them, and its files are changed and put back. An entry under `args` or `paths` may be an option that names a program or a configuration.
- The path is relative: the call runs the script of the checkout in which the shell stands, also a changed one on a branch. The line fixes the path and not the bytes.
- **The rule by hand for the trial of five,** by ADV-2027-01-01-22 item 3: before each run the custodian reads `setup` and `checks` of that file. They name only this project's own build and check programs. A file that names anything else is not run and goes to the advisor. The custodian also reads that the file after `--out` is a new name outside the repository, and that no path of the file climbs out of the worktree, a `cwd` among them; that `dir` is the worktree made for this sketch; that `args` and `paths` hold no option but `-p` and `--test`; and that the sketch changes no script or configuration that a command under `setup` or `checks` uses, or that they have read that change. The script runs from the main checkout, never from a branch.
- A session can load a page by itself, which is meant. No agent definition lists the Skill tool, so by this form the custodian's session alone uses it.

### 2.5 The gaps known at this writing

None is cured here; the files are fixed. Those not tried are by reading.
1. A test is found by a part of its name. Where another test's name holds it, that other test's red counts as this row's red; with node the whole name is asked for. **In a suite it is worse:** a red test whose name holds the name of a test of the sketch is left out. So a standing test that the change breaks, or the sketch's own test that is red only in its suite, gives no line, and the suite says 0 red. By hand: a sketch gives each test a name that no other test's name holds.
2. Only files that end in `.rs`, `.ts`, `.tsx`, `.js`, `.mjs` or `.css` are put back to the base. A changed `Cargo.toml`, `.json`, `.html` or a lockfile, every test file, every file under a folder `test`, `tests`, `e2e` or `fixtures`, and a file with an accent in its name stay the sketch's while a test runs "at the base", and the sheet does not say so. **The sheet can then say what is not so:** a standing test that such a change breaks is listed as red at the base too, with no problem and exit 0. By hand: where the sketch changes such a file, the author is told, and each test that the sheet calls red or green at the base is run once in a checkout of the base.
3. `--out` with no path runs everything first and is refused at the end.
4. A run that is stopped from outside may leave a changed file in the sketch's worktree. The next run refuses, because the tree is not clean. It does not refuse where the file left changed is one that git ignores, or lies outside the worktree. **A run can also leave files changed when it ends by itself:** if another program holds a file, the script cannot write it back. It then says "refused" with exit 2, writes no sheet and names that one file, while the files after it stay changed too. By hand: after exit 2 and after any stop the custodian reads `git status` there and looks at each file that a mutation names.
5. The sheet takes the worktree's and the home folder's paths out as Node writes them. The home folder in small letters, as Git Bash writes it, with dashes, or by its last part alone, which can be the account's name, stays. Any other folder of the machine, a build folder on another drive among them, can stand in the text of an error. By hand: the custodian reads the sheet before it is filed.
6. A command with a limit is stopped by itself; what it started may run on, and may change the sketch's files after the run has ended, with no line that says so. Seen with a program started apart from its parent. By hand: suites that need the machine run in its hold, and what is left is ended by the id of its launch.
7. Nothing tests that the commands under `setup` run, nor that a removed declaration which is named elsewhere gives a line to read (section 4, M-19 and M-20). Nor is any of these tested: a setup that fails or changes files, an unknown runner, a suite that does not run, the comparison after the putting back, the last `git status`, and the line on a test that is green at the base.
8. A value for `base` that begins with a dash is not refused by the script. In an empty repository git gave such a value back unread, and its next call refused it, so the script ends there with exit 2. Seen for three such values. `--all` was taken in a repository with one branch, where it means that branch's commit.
9. The commit that the worker makes in the worktree carries its sign-off line (ADV-2027-01-01-23 item 4). The page does not say so; the worker's brief does.
10. The exit code of a test run is read nowhere. A node or cargo run that is stopped at its limit, or breaks off after some tests have passed, can show only those: no problem, exit 0. Seen with node at its limit. By reading, cargo ends after the first test program with a red test, so later ones do not run, and a failed documentation test is not seen. By hand, for gaps 1 and 10: the worker reports one plain run of each suite, for cargo with `--no-fail-fast`, at the sketch's last commit, with its exit code, its count of tests and the name of each red test; the form's author gets it with the sheet.
11. Red under a mutation is no proof that the test can fail. A mutation that changes the test file itself, or makes a hook throw before the test's body runs, is told as red, with no problem. Seen for both. By hand: each mutation changes product code, and the author reads its file and the reason beside each red.

### 2.6 Portability

Node's standard library and git; cargo and vitest where a sketch uses them. The tests make their folders in the system's temporary folder and remove them. CI runs them on Linux, the records gate on Windows. macOS is not run and not claimed.

## 3. Fixtures

None. The test file carries its inputs.

## 4. Tests

Six tests, in `scripts/plan/sketch-facts.test.mjs`. Seen on 2027-01-01 on Windows, as section 0 tells. "Red" names the test that the change turned red.

| Test | Changes of the script that turned it red, each alone |
|---|---|
| T-1 `a test that is green, and red at the base and under its mutation, gives a clean sheet and leaves every byte` | M-1, the files are not put back; M-18, a public name that nothing calls is not looked for |
| T-2 `each way in which a test or a mutation proves nothing is a problem by name` | M-1; M-2, a test green under its mutation is no problem; M-3, an old text that does not stand once; M-4, a run that the mutation breaks; M-5, a test with no mutation; M-6, a test that does not exist at the sketch |
| T-3 `a standing test that the change turns red is a problem; a suite red at the base is not` | M-1; M-7 and M-8, the two sides of red at the base; M-9, a check that ends with another code than 0 |
| T-4 `an old text that still stands elsewhere, and a new text, are both listed` | M-10 and M-11, either is not looked for |
| T-5 `a test inside a product file is not tried on the base, and no folder of the machine stands in the sheet` | M-12, it is tried; M-13, the folders stay |
| T-6 `it refuses a main checkout, a branch, uncommitted work and a base that is not below` | M-14 to M-17, each of the four is taken |
| none | M-19, a removed declaration named elsewhere is not looked for; M-20, the setup is not run: **green, gap 7** |

The list of the twenty changes, each with its old and its new text, goes to the reviewer with the order of its gate.

## 5. Predictions, what stays unchanged, what stops the piece

**Predicted.**
1. The script-test command of the records gate passes on Windows with six tests more than at the base, and the same command in CI on Linux.
2. The test file as first approved gives five green and one red on Windows. It is not in the repository, so nothing is predicted of it on Linux.
3. `git diff --numstat` against the merge base shows three files, all new, 394 lines.

A miss is recorded as one. The prediction is not edited.

**Declared unchanged:** every existing file; every rule; the count and the order of gates; every step of the records gate; the hooks, the settings and the dependencies.

**What stops the piece:** any point of section 8; a test that is red with no change made; a gate that finds that the page lets a session do more than section 2.4 says; a refusal by the Guardian.

**What would make this form wrong:**
1. A run that ends by itself and leaves a file of the sketch's worktree changed with no line that says so, outside gaps 4 and 6.
2. A sheet that calls a test red under its mutation when the test did not run, outside gaps 1 and 11.
3. A sheet with no problem for a test that cannot fail, outside section 2.5.
4. A run in which the script by itself commits, publishes, fetches, or changes a branch.
5. A gap of section 2.5 with a worse case than its text tells.

## 6. Instruments

Assertions only: hashes, exit codes, names of failing tests, counts. No measurement against docs/08.

**What the custodian keeps for each of the five pieces** (ADV-2026-12-31-45 item 7, ADV-2026-12-31-83 item 3): the verdicts of its form gates and their blocking findings, each plan reading apart; the length of its form; the time from the sketch's start to the form's pass; what the sheet found before a gate did; what a gate still found that a run could have shown. Also: the sketch's lines beside the merged lines, amendments for size, the worker's and the machine's time, and PROBLEMs that were none. Each is written down on its day; the advisor says whether a gate would have blocked. The blocking findings stand beside 2.1 on average for 27 to 31 December. It goes to the advisor after the fifth piece. After three pieces the trial stops if the sheets have shown no fault that a gate would have blocked on.

## 7. Values and ceilings

- Three files, 394 lines, by `git diff --numstat` against the merge base. The bytes are fixed, so it can be no other figure.
- Standing values in the files: the sketch stops at 400 lines; a command has 15 minutes unless the file says another limit; a declaration named in more than 25 other files is not listed.

## 8. Block on sight

1. One of the three files differs by a byte from section 2.1.
2. A path in the diff beside the three.
3. A new dependency, or a change in a lockfile, a hook, a setting or a workflow.
4. A sentence that says a check or a gate is replaced, or that the build starts from the sketch.
5. The script by itself commits, publishes or fetches, or writes anything but the sheet, its temporary reports, and the files that it puts back, outside gap 4.
6. The page loaded by a session, or the script run in a checkout, before the merge, but for the runs of the test file that sections 5 and 9 order, and the gates' own trials in folders outside any checkout.
7. A commit of this piece made before the human's word on ADV-2027-01-01-22 is filed.

## 9. Gates

- **Form gates:** the architect and the reviewer, both on this text, before it is committed. The reviewer runs the test file as first approved and as changed and says what each shows, and tries gaps 1, 2, 5 and 6 and the climbing path of section 2.4 in a folder of its own.
- **Build gates:** both again, on the pull request. Each says: whether the hashes are those of section 2.1; whether a dependency comes in; what the page's permission line gives, against section 2.4; whether the gaps are told rightly and fully; which further test is owed; and whether security posture changes in what the app exposes (docs/09), how the data plane admits a consumer (ADR-019, ADR-020), or what the page may call.
- **The reviewer** also makes at least six of the twenty changes again and some of its own, and the call with a leading dash once.
- **CI** green at the gated head, and the records gate's whole script-test command green on Windows.
- **No operator part.** Nothing the app shows changes.
- **Before the merge:** no further word of the human is needed if the files equal section 2.1. The advisor compares them at the merge check.
- **After the merge:** the count of five begins (ADV-2026-12-31-45 item 2). One line goes into the continuity block: the page is for the five pieces alone; before each use, read sections 2.3 to 2.5 of this form. The line is carried over at each flush, and after the fifth piece or a stop it says that the page is not loaded. The page does not name this form. Where ADV-2026-12-31-86 item 6 binds a later change of a skill's files to the full class, both gates and the human's word, it binds these three as well.

## 10. Amendments

None. Append only.

### Amendment 1, 2027-01-01: four more gaps, which the build gates found

Class 1: written after results were seen, those of both form gates, of both build gates of pull request 560 at da0efb4c9, of the six tests and of CI at that head. No file of section 2.1 changes. Gaps 12 to 15 are read before each use as those of section 2.5.

**Gap 7, further.** The six tests use the node runner alone and call the script's function. Nothing tests the cargo runner, the vitest runner, the command line, the file after `--out`, the exit codes, a sketch that changes nothing, a missing key, or the list of the exact mutations. By hand: the first sheet with cargo and the first with vitest are compared line by line with the plain runs of gap 10 before the author relies on them.

12. **The sheet's list of new texts is not whole.** It holds only texts of three words or more that stand in quotes or between two tags on one line of a `.rs`, `.ts`, `.tsx`, `.js` or `.mjs` file. A label of one or two words, a text on a line of its own, and every text in `.html`, `.json` or another file are left out, also where the list says "None.". The same holds for an old text that still stands elsewhere. Seen. By hand: the author takes the new and the changed texts from the sketch's diff and not from the list.
13. The script looks for a branch only at its start. A branch that a started program makes gives no line. Seen. By hand: before the worktree is removed, the custodian reads that it is on no branch.
14. An error in the sheet can hold a file with a line number. `verify-cites.mjs` reads every tracked `.md` file, and that line may not exist on main. By reading. By hand: the custodian runs that check on the sheet before the commit that files it.
15. The sheet's list of exact mutations shows one text for each id. Where two mutations share an id, the second text is left out with no line that says so. By reading. By hand: no two mutations of a sketch share an id.

Where the page says that a clean sheet makes the tests and the sizes facts, sections 2.4 and 2.5 and this amendment hold. So they do where the script's header says that it puts every byte back, never touches work that counts, and runs from any checkout.

### Amendment 2, 2027-01-01 (post-result, closing): pull request 560 at da0efb4c9c005b8d07732439badef69d10e66866

*Class 1, written after the results. It opens no gate route.* No sentence above is edited.

**1. Bytes and size.** Three files, all new: 66, 236 and 92 lines, 394 in all, by `git diff --numstat` against the merge base e8b97a0d1. Size and hash of each, read from git at the head, equal section 2.1. Nothing stands beside them.

**2. The gates.** None without a pass in all. Both form gates ended PASS WITH NOTES (`state/consults/gates/2027-01-01-one-skill-for-the-custodian-sketch-first-form-gate-architect.md`, `state/consults/gates/2027-01-01-one-skill-for-the-custodian-sketch-first-form-gate-reviewer.md`), and so did both build gates, at this head, with no blocking finding (`state/consults/gates/2027-01-01-one-skill-for-the-custodian-sketch-first-build-gate-architect.md`, `state/consults/gates/2027-01-01-one-skill-for-the-custodian-sketch-first-build-gate-reviewer.md`). Their findings are Amendment 1 and words of the pull request's text, ruled in ADV-2027-01-01-71 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-71-the-skill-sketch-first-after-both-build-gates.md`).

**3. The predictions of section 5.** All three held.
- The first: the script-test command of the records gate, whole, passed 668 of 668 on Windows at this head, from 15:29:10Z to 15:31:32Z, and 668 of 668 in CI on Linux at this head (job 164608426617). Main without these files has 662, by the records gate of ledger 0101q.
- The second: the reviewer's form gate saw it.
- The third: item 1.

**4. Checks.** Eight rows at this head, each completed with success, the head read from each job: 164608429473, 164608427018, 164608426889, 164608426617, 164608426469, 164608365683, 164608365540, 164608364836.

**5. Not shown.** The cargo runner, the vitest runner, the command line with `--out` and its exit codes, and macOS. The tests for the first three go on the page after the fifth piece (ADV-2027-01-01-71 item 5).

**6. Carried on.** The line of the continuity block that section 9 orders names Amendment 1 as well. The order of each sketch carries the four points of ADV-2027-01-01-71 item 4: the packages, the build folder, the head of the form, and the end of the worktree.

docs/09: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.
