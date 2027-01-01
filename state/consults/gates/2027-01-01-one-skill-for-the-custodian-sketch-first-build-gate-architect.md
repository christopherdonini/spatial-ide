VERDICT: PASS WITH NOTES - sketch-first, pull request 560 at da0efb4c9, build gate, architect: what stands there is what the form tells yes; the permission as section 2.4 tells it yes; a rule on main that it makes untrue none; section 8 met none; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read at the head only; I ran nothing. F1 and F2 go in before the merge.

**1. Form and repository.** Yes. I read all three files whole. The page has 66 lines, the script 236, the test 92, as section 2.1 has it. All three read as the files I saw at the form gate. The one changed pattern in the test is the approved one. No hash computed.

**2. Dependency.** None that I can see. The script imports six Node built-ins, the test the same kind and the script. The Claude settings hold hooks only, as before. I did not see the diff, so "no lockfile, hook, setting or workflow in it" is the reviewer's.

**3. Permission line.** Not more than section 2.4 tells. It lets a session with the page loaded call this one script unasked, and through it, in effect, any program. The two other pages each name their own script; nothing adds up across the three. The settings have no permission rule that narrows it. The Guardian's README says that it does not read work done from code. So a push or a merge started from `sketch.json` would pass G1 and G7 unseen; the form's sentence on the Guardian covers that. The rule by hand is the only barrier, and it is stricter than item 3.

**4. Gaps.** The eleven are told rightly. Not fully:
- None of the six tests runs the cargo or the vitest kind, `main`, `--out` or an exit code. They call `facts` with the node kind only. The five pieces will mostly use cargo and vitest. Gap 7 does not say so (F1).
- The sheet's list of exact mutations keeps one text for each id. Two rows that both use `M-1` show the first text only, with no line about it (F1).

**5. The page beside main.** No sentence becomes untrue and no list lacks it.
- AI_DEVELOPMENT names the plan scripts by a pattern. CLAUDE.md's layout names the agents and never named a skill.
- Standing beside it, by the human's leave for five pieces: the template's header line "Committed before any code", and AUTONOMY section 40 (v) on tests declared before code.
- AUTONOMY section 40 (vii) lets a reviewer reuse a run of the exact commit only. A sheet is of another commit, so it can never serve a build gate that way.
- The page's last sentence and the script's header say more than the script does (F1).

**6. Further test owed.** Three: the cargo kind, the vitest kind, and `main` with `--out` and its three exit codes. Not before the five pieces. The test is fixed by its bytes, and gap 10's plain run of each suite is the check meanwhile. Put them on the page after the fifth piece. The first sheet with cargo and the first with vitest are each compared with that plain run, line by line, before the author relies on them.

**7. The trial: what nobody has said yet** (F3).
- How a fresh tree gets its node packages. An install is no build or check program, so the rule by hand keeps it out of `setup`.
- Which build folder cargo uses. AI_DEVELOPMENT wants both target folders named on each cargo call; the script passes its surroundings on and names none. A cold build may not end inside the page's 15 minutes. A variable set before `node` may also take the call out of the permission line; I cannot say.
- The header of each of the five forms. It should say that a sketch stood before the form and that no line of the build did.
- The end of the tree when a piece is dropped or its form never passes. AI_DEVELOPMENT's step "inspect before removing" holds for it too.

**8. The pull request's text.** Each sentence is true as far as I can see. The first paragraph is stale once both gates are in. One thing is missing: it says no setting changes and does not say that the page carries a permission (F2). "On main before the first line" rests on the records at the head; I did not see the history.

**9. Section 8.**
1. Not met, by reading; the hashes are the reviewer's.
2. Not met by what I see; the path list is the reviewer's.
3. Not met, as in answer 2.
4. Not met. Step 8 of the page comes near; section 2.3 settles it.
5. Not met. The script's only git calls are reads.
6. Cannot say for other sessions. I saw no sign of it.
7. Not met by the records: the human's message is filed at the head, and the ledger has the form after it.

Section 9 also asks for the whole script-test command green on Windows. CI shows it on Linux. The log I was given holds this one file's six tests only. That run is due before the merge.

**10. Posture.**
(a) changes nothing: the app opens, stores and sends what it did.
(b) changes nothing: token, origin and loopback rules are untouched.
(c) changes nothing: the app's own page gets no new call.
My "changes" at the form gate was about the skill's page, and that stands: a custodian session gains a permission. In effect it is as wide as item 3 of human-22.md, neither wider nor narrower. It has more ways in than the two keys item 3 names (`args`, `paths`, a `cwd`, a test's file), but they give no more power, the form tells them, and its rule by hand closes them.

**FINDINGS.** None blocks.

F1, evidence; on the form. An appended amendment, entered on main and not in this pull request, since a fourth path would meet section 8 line 2. Words:
`### Amendment 1 (2027-01-01, made after both form gates, the six tests and CI at da0efb4c9 were seen)`
`1. Gap 7, further: the six tests use the node runner alone and call the script's function. Nothing tests the cargo runner, the vitest runner, the command line, "--out" or the exit codes. By hand: the first sheet with cargo and the first with vitest are compared line by line with the plain runs of gap 10 before the author relies on them.`
`2. Gap 12: the sheet's list of exact mutations shows one text for each id. Where two mutations share an id, the second text is left out with no line that says so. By hand: no two mutations of a sketch share an id.`
`3. Where the page says that a clean sheet makes the tests and the sizes facts, sections 2.4 and 2.5 hold. So they do where the script's header says that it puts every byte back, never touches work that counts, and runs from any checkout.`

F2, documentation; on the pull request's text. Two changes.
OLD: `No existing file changes, no dependency comes in, and no rule, gate, hook or setting changes.`
NEW: `No existing file changes, no dependency comes in, and no rule, gate, hook or setting changes. The page carries a permission line: a session that has loaded it runs the script with no question, and through it any program that the sketch's file names. The human accepted that for the five pieces (ADV-2027-01-01-22, item 3). Before each run the custodian reads that file, by section 2.4 of the form.`
Described: the first paragraph is replaced by the two gates' verdicts when they are filed.

F3, for the advisor, before the first sketch and not before the merge: the four points of answer 7. The first two need a word; the last two can stand in the first brief.

**NOT ESTABLISHED**
- Hashes, the diff's path list, commit order, any run.
- The whole script-test command on Windows at this head.
- How the permission line treats a joined, redirected or prefixed call, and the session's permission mode.
- Cargo and vitest under this script on Windows. The reviewer's form gate has them by reading only too.

REPORT PATH: state/consults/gates/2027-01-01-one-skill-for-the-custodian-sketch-first-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
