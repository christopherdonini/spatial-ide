VERDICT: PASS WITH NOTES - sketch-first, form gate, reviewer: bytes as in the form yes; test as approved 5 of 6, as changed 6 of 6; the two points reach further than accepted no; a gap worse than told 1, 2, 4, 5 and 6; blocking findings 8, of them wording alone 8; posture (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/gates/2027-01-01-one-skill-for-the-custodian-sketch-first-form-gate-reviewer.md

The eight block until their words stand in the form; no file changes. **For the advisor:** by F1 to F3 a sheet can say "none" although the change breaks a standing test, which is what the sheet is for.

## The thirteen answers

**1. Bytes (seen).** Sizes, lines and hashes equal section 2.1. The tests differ on one line, the separator's pattern.

**2. The test (seen).** As approved: T-5 red, the other five green. As changed: six green. The cause is as the form says. The new pattern still catches a folder left in the sheet: M-13 turns T-5 red.

**3. The permission line (seen, but where marked).**
- My own program ran under `setup` and under `checks`.
- `--out` wrote over a file with content, and over a tracked file of my main checkout, without a word.
- A climbing mutation was put back when the run ended. Stopped in the middle, the outside file stayed changed, `git status` was clean, and the next run was not refused.
- A test file outside the worktree ran. So did a `vitest.mjs` outside it, with an option that I put under `paths`.
- Section 2.4 is right in "any command", but not whole (F8).

**4. ADV-2027-01-01-51 item 3.**
- The written-over file: **no**.
- The climbing path: **no**.
- Ground: a program named under `setup` can already write over or change any such file, also for good. But reading `setup` and `checks` alone shows neither point. The second rule, of -51 item 2, is needed beside the human's.

**5. The rule by hand.** It can be kept: two short lists. One harmless-looking value gets round it: the page's own example, `node scripts/generateNotice.mjs`, when the sketch has changed that script. The sketch's version ran (seen). `args` and `paths` are not read by the rule either. Sentence in F8.

**6. The gaps (seen, but where marked).**
- **1: worse** (F1). **2: worse** (F2). **5: worse** (F6). **6: worse** (F7). **4: worse too** (F5).
- **Not told:** exit codes and limits (F3); red without proof (F4).

The added cases:
1. Seen. After a changed helper or `.json`, the broken standing test is listed as "red at the base too", no problem, exit 0. Not told so.
2. Seen. It counts as red, no problem; with `pins` not even a line to read. Not told.
3. Seen. Stopped at its limit after one test passed: "1 tests, 0 red", no problem, exit 0. A node file that ended its own process gave a problem. By reading, no runner looks at a test run's exit code. Not told.
4. Seen. Red in its suite, it is left out: "0 red", exit 0. Not told.
5. Seen. Exit 2, "refused: EBUSY", one file named. All three product files stayed changed and no sheet was written. Not told.
6. Seen. Taken, and its files were written. A gate's checkout is such a worktree. Not told.
7. By reading: yes. `--config` can set a runner or a compiler wrapper. "Any command" covers it; the rule by hand does not.

**7. What the sheet may hold (seen).** The home folder in small letters, as Git Bash writes it, with dashes, or by its last part alone; a folder on another drive; the folder above the worktree. By reading also: any name or address in an error, in a new product text or in `holds`.

**8. "What would make this form wrong".**
- Point 1: brought about (F5).
- Point 2: brought about. A hook threw, the test's body never ran, and it was called red (F4).
- Point 3: brought about (F3, F4).
- Point 4: not by the script itself (by reading). A named program could.
- Point 5: brought about (answer 6).

**9. The changes (seen).** All twenty again, each as section 4 says, M-19 and M-20 green. Nine of mine: one red (every exit code read as 0, by T-3). Eight green:
- the comparison after the putting back;
- the last `git status`;
- a suite's red left out by name;
- an unknown runner;
- a failed setup;
- a setup that changes files;
- a suite that does not run;
- "green at the base".

Owed when the files next change: a suite stopped at its limit, a standing red test whose name holds the sketch's, and a failed or dirty setup.

**10. Sections 2.2 and 2.3.** Two sentences of 2.2 claim too much (F5). One of 2.3 gives the human a text of the advisor's (N1). The page orders nothing that I found forbidden. It leaves out that each of the five is named to the advisor, and the early stop (N2).

**11. Sections 5, 8 and 9.** 66 + 236 + 92 = 394: right. Half of prediction 2 cannot be met (N3). No line of section 8 is missing.

**12. A dependency: none.** Only Node's own modules and the script itself are imported.

**13. Posture.**
- (a) docs/09: the piece changes nothing in what the app exposes, grants or trusts.
- (b) It changes nothing in how the data plane admits a consumer.
- (c) It changes nothing in what the page may call.

## Findings that block, each on wording alone

Each OLD stands once in the form, checked by script.

**F1, gap 1.**
OLD: Where another test's name holds it, that other test's red counts as this row's red.
NEW: Where another test's name holds it, that other test's red counts as this row's red; with node the whole name is asked for. **In a suite it is worse:** a red test whose name holds the name of a test of the sketch is left out. So a standing test that the change breaks, or the sketch's own test that is red only in its suite, gives no line, and the suite says 0 red.

**F2, gap 2, two pairs.**
OLD: or a lockfile stays the sketch's while a test runs "at the base", and the sheet does not say so.
NEW: or a lockfile, every test file, every file under a folder `test`, `tests`, `e2e` or `fixtures`, and a file with an accent in its name stay the sketch's while a test runs "at the base", and the sheet does not say so. **The sheet can then say what is not so:** a standing test that such a change breaks is listed as red at the base too, with no problem and exit 0.
OLD: where the sketch changes such a file, the author is told.
NEW: where the sketch changes such a file, the author is told, and each test that the sheet calls red or green at the base is run once in a checkout of the base.

**F3, a new gap.**
OLD: the worker's brief does.
NEW: the worker's brief does.
10. The exit code of a test run is read nowhere. A node or cargo run that is stopped at its limit, or breaks off after some tests have passed, can show only those: no problem, exit 0. Seen with node at its limit. By reading, cargo ends after the first test program with a red test, so later ones do not run, and a failed documentation test is not seen. By hand: the worker reports one plain run of each suite, with its exit code and its count of tests.

**F4, a new gap, after gap 10.**
NEW: 11. Red under a mutation is no proof that the test can fail. A mutation that changes the test file itself, or makes a hook throw before the test's body runs, is told as red, with no problem. Seen for both. By hand: the author reads each mutation's file and the reason beside each red.

**F5, gap 4 and section 2.2, three pairs.**
OLD: The next run refuses, because the tree is not clean.
NEW: The next run refuses, because the tree is not clean. It does not refuse where the file left changed is one that git ignores, or lies outside the worktree. **A run can also leave files changed when it ends by itself:** if another program holds a file, the script cannot write it back. It then says "refused" with exit 2, writes no sheet and names that one file, while the files after it stay changed too. By hand: after exit 2 and after any stop the custodian reads `git status` there and looks at each file that a mutation names.
OLD: puts every byte back and compares hashes.
NEW: puts every byte back and compares hashes, with the exceptions of gap 4. A file that a mutation names may be any file, not only a product file.
OLD: 1: problems; 2: refused.
NEW: 1: problems; 2: refused, or broken off (gap 4).

**F6, gap 5.**
OLD: The sheet takes the worktree's and the home folder's paths out.
NEW: The sheet takes the worktree's and the home folder's paths out as Node writes them. The home folder in small letters, as Git Bash writes it, with dashes, or by its last part alone, which can be the account's name, stays.

**F7, gap 6.**
OLD: what it started may run on.
NEW: what it started may run on, and may change the sketch's files after the run has ended, with no line that says so. Seen with a program started apart from its parent.

**F8, section 2.4, two pairs.** The second widens the rule by hand, so the advisor rules it.
OLD: such a file is changed and put back.
NEW: such a file is changed and put back; if the run is stopped it stays changed, and the next run does not refuse. A `cwd` and the `file` of a test or suite may climb out too, and what lies there runs. `dir` may name any clean linked worktree on no branch, a gate's checkout among them, and its files are changed and put back. An entry under `args` or `paths` may be an option that names a program or a configuration.
OLD: and that no path of the file climbs out of the worktree.
NEW: and that no path of the file climbs out of the worktree, a `cwd` among them; that `dir` is the worktree made for this sketch; that `args` and `paths` hold no option but `-p` and `--test`; and that the sketch changes no script or configuration that a command under `setup` or `checks` uses, or that they have read that change.

## Findings that do not block

**N1, section 2.3.** ADV-2026-12-31-45 is the advisor's.
OLD: They are the human's text of ADV-2026-12-31-44 and ADV-2026-12-31-45 in a page.
NEW: They put into a page what the human approved in ADV-2026-12-31-44. ADV-2026-12-31-45 is the advisor's and says how the trial runs.

**N2, section 6.** -45 item 6 is missing. The custodian first checks whether ADV-2026-12-31-83 replaced it.
OLD: that a gate would have blocked on.
NEW: that a gate would have blocked on. It also stops if two of the first three forms end FAIL at their first gate (ADV-2026-12-31-45 item 6). The custodian names each of the five to the advisor when its sketch starts (item 2).

**N3, prediction 2.** That file is not in the repository, so CI cannot show it.
OLD: on Windows, and six green on Linux.
NEW: on Windows. It is not in the repository, so nothing is predicted of it on Linux.

**N4, section 5, two pairs.** They follow from F4 and F5.
OLD: changed with no line that says so.
NEW: changed with no line that says so, outside gaps 4 and 6.
OLD: when the test did not run, outside gap 1.
NEW: when the test did not run, outside gaps 1 and 11.

**N5, gap 7.**
OLD: nor that a removed declaration which is named elsewhere gives a line to read (section 4, M-19 and M-20).
NEW: nor that a removed declaration which is named elsewhere gives a line to read (section 4, M-19 and M-20). Nor is any of these tested: a setup that fails or changes files, an unknown runner, a suite that does not run, the comparison after the putting back, the last `git status`, and the line on a test that is green at the base.

**N6, gap 8.**
OLD: Seen for one such value.
NEW: Seen for three such values. `--all` was taken in a repository with one branch, where it means that branch's commit.

## What I did not establish

- The texts of the drafts ADV-2026-12-31-44 and -83. They lie in state/consults of the read checkout, beyond the places named. I need -83 for N2, and -44 to compare the page's nine steps with it.
- Anything of cargo or the real vitest: by reading only.
- Linux.
- What a session with the page loaded is asked, and what the Guardian does.

**State.** Nothing of mine runs. My copies, scripts, repositories and logs stay in the gate's folder `r`. The read checkout is clean.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
