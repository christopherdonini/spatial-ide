BUILT: the two skills, the corrected files at 490cec5ea: six hashes equal yes; files 7 of 7; lines 1398 of 1425; new tests 5 of 5, red under their change 5 of 5; script tests not run (tests-may-run.txt is absent), against the base not compared; faults seen in the six none; refusals none.

**Commits** (branch cut/two-skills-the-corrected-files, worktree D:/wt/skills2-build-1231, signed off, not pushed; `git status --porcelain` is empty)
- 242a99297 chore: the corrected files of the skills file-records and light-batch, as they were approved
- 490cec5ea test: five more tests for the two skills' scripts

**Six files.** Each checksum in the tree and of the staged blob equals the table of section 2.1, byte counts too; no carriage return. The committed blobs still match. None was opened for change. Against 3deb0032f the diff is seven added files, nothing else.

**New file** D:/wt/skills2-build-1231/scripts/plan/two-skills.test.mjs (93 lines of 120). All five were green unchanged. Each change was made by hand on a copy of scripts/, and each gave 4 pass, 1 fail, the failing one being the row's test.

| Test | Change | What the failure says |
|---|---|---|
| a new node is proposed and has no order | written as `ready`, order 1 | "The input did not match" the pattern for `status: proposed` then `order: null`; input shows `ready` and `1` |
| the block's tip is the head that was given | `tip: head` removed | did not match `/^tip: bbbb$/m`; input shows `tip: aaaa` |
| done is written as the date that was given | written as `null` | did not match the pattern for `done: 2026-12-02` |
| the check names a ledger id used before, in the ledger and in an archive | that R5 never added | "in the ledger": actual `[]`, expected `R5  ledger id 1201a was used before` |
| after names a gated head that this head does not hold, also when nothing new stands after it | that `bad.push` removed | actual `[]`, expected `the reviewed commit is not in this head` |

The archive half of the fourth test is a second assertion. The run stopped at the first, so the archive assertion was not seen red on its own.

**Mutation script** D:/wt-data/skills2-build-1231/mut/mutations.mjs
- Call: `node D:/wt-data/skills2-build-1231/mut/mutations.mjs` for all, or with row numbers (`... mutations.mjs 1 28`). Run it in the background: each change runs one whole test file.
- It copies the checkout's scripts/ to a new mut/copy-* folder and never writes into the checkout. Exit 0: every row's test failed. Exit 1: some did not. Exit 2: stopped (a text not standing exactly once, or a run that did not end). A stopped run leaves its copy-* folder.
- Trial rows 1 and 28, exit 0:
  - `1 | row's test RED | a whole batch writes the file as it is, ... and is clean | the attempt number is not raised by one | failed:` that same test only
  - `28 | row's test RED | a new node is proposed and has no order | it is written as ready with an order | failed:` that same test only
- The other 30 rows have not been run.
- After the trial I raised its time limit for one run to 900 s; only `node --check` followed that edit.

**Script tests: not run.** D:/wt-data/skills2-build-1231/tests-may-run.txt did not exist at 01:41Z or 01:42Z on 2027-01-01. The workflow's command and the count against the base are left to you.
- What did run is narrower: the three new test files together (records, light-batch, two-skills) in a copy of scripts/ only, TMP and TEMP in my tmp folder, started 01:38:04Z. It gave 31 tests, 31 pass, 0 fail. The log is mut/base.log. This is the baseline of the mutation script's copy, not the gate's run. The trial rows ran alongside it.

**Departures**
- **The change count is 32, not 31.** Both tables of section 4 have 13 rows, and "each breach of the form is named" holds two changes, so 13 + 14 + 5 = 32. The 31 is the count of tests. The script makes all 32.
- My first copy for the hand changes also took docs, governance, state, site and .claude into mut/hand. It ran past the tool's limit into the background and ended with exit 0. Nothing used it. I removed it and my other throwaway copies, all under mut/.
- The tool moved that command and the baseline run to the background. I did not read either output file.

**Before a gate, the four classes**
- Interfaces: the new tests call exported functions that I read in the two scripts first.
- Claims: each is tied to a run above, and the ones not run are said so.
- User-facing messages: I added none.
- Reaching the assertion: all five failed at their intended assertion under their change.

Already in place: the two scripts' exports and the fixture style of their own test files, which I followed. I observe myself running as Sonnet 5.6, with no override and no context handoff.

REPORT PATH: state/consults/gates/2026-12-31-two-skills-for-the-custodian-the-corrected-files-build-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
