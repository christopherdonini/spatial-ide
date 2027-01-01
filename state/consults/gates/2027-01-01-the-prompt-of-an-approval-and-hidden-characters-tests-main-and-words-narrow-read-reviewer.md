VERDICT: PASS - pull request 558 at b602e2657, tests, words and main taken in twice, narrow read, reviewer: tests as ordered yes; each mutation seen red yes; the five pairs as given yes; each clause true yes; merges as git gives them but for the named place yes; anything untrue by main no; the kernel run stands yes; blocking findings 0, of them wording alone 0; posture (a) changes (b) changes nothing (c) changes nothing

Reviewed: cut/the-approval-prompt-shows-its-hidden-characters @ b602e26571c694b817bb9a318d5af328731c8076

All by reading, with git and one node script of mine. I built and ran nothing of the product. Where I name a run, it is the worker's log that I read.

## The eight answers

**1. The tests: as ordered.**
- 84bd2a7e0 changes approval.rs alone. Its product part, everything before the test module, is the same before and after.
- P1 has the path of item 1 and the count 3. P4 is my pair, byte for byte.
- The only other lines are the two "RECORDED MUTATION" comments, which name the added mutations. The amendment does not order them, but they belong to it.
- P1 is red on the code from before the piece for the form's reason: the left side holds the path with its raw characters and no count line. P4 is green there. Both are green at the head.

Each of the seven mutations that the two comments name is red by name, with its changed line in a diff file:

| Test | Mutation | What the log shows |
|---|---|---|
| P1 | destination raw | red, P2 too |
| P1 | second line whenever the count is above zero | the second line printed, none wanted |
| P1 | side by side counted once | 2 printed, 3 wanted |
| P1 | control characters left out | 2 printed, 3 wanted |
| P4 | count line at zero | a line with 0; the grantor's test red too |
| P4 | number from the U+FFFD | a line with 1, none wanted |
| P4 | second line on a U+FFFD in the name | the second line printed, none wanted |

None is missing. So my earlier findings F1 and F2 are closed.

**2. The words: the five pairs, byte for byte.** By script, KNOWN-LIMITATIONS.md at 6ba472136 equals its parent with my four pairs applied, pair 3 with ADV-2027-01-01-59. approval.rs equals its parent with the architect's F1 applied and the one line break the worker names. There is no other byte.

Each clause at this head:
- **Title,** one folder's path can still look like another's: true.
- **Three rows, each of the 79, and their kinds:** true (`render`, `shown_text`, `is_hidden`).
- **How many it replaced, and the second line:** true. Marks in the parent folder alone: the count line, no second line. Marks in the last name alone: both lines, since the path holds that name too. Marks in the grantor alone: replaced with no line, and the item promises a line only under a path.
- **Two folders that differ only in which of these they hold:** true. Look-alike letters and others outside the 79: true, as "can".
- **Comment on `render`:** true. **Pair 3:** true. I ran again at dae453bdb the cases it lists, and the product code of the kernel differs since then by one comment alone. **Pair 4:** true, and now dated before the change.
- **The architect's F1:** true with a limit, which is its own condition (the grant made from the same `--out`). `check` compares the last name alone, and the grant follows `--out`. With `--approve` nobody reads the path. If the new parent already holds that name, the publish refuses because it exists; that is not a check of the parent.

Every file that the item's comment names with its full path exists at this head, and so does the ruling.

**3. The two merges**
- 0dd4e9207: its tree is the one git joins from its two parents, with no conflict.
- b602e2657: git reports one conflict, in KNOWN-LIMITATIONS.md. The tree differs from git's own in that file alone.
- KNOWN-LIMITATIONS.md there has as many lines as main's file. Two lines differ, item 135 and its comment, and both stand as at 6ba472136. No conflict mark is left and no carriage return.
- **A line at column 0 before 136 is not owed.** 135 starts a list of its own, nothing at column 0 stands between, and 136 follows as its next item, so it renders as 136. Items 127 to 129 stand the same way. This is by the rules of the format; I rendered nothing. Main's own file has no such line either.

**4. What main brought: nothing becomes untrue, either way.**
- From 3c097753b to 17d7f2abe main changed no file under kernel, engine, protocol or renderer, and neither Cargo file. It changed none under the shell's src-tauri, so what the comment says of `export_with_progress` stands.
- Item 136 speaks of the app's question before an open; item 135 of a command-line prompt and the app's export. They do not touch. Item 136's sentence on an export that was asked to stop contradicts nothing in 135.
- The walkthrough gained one general line and Part AS, both on that question. Its rows that use `publish-bundle` give no text of the prompt's three rows, and none calls the name exact.

**5. The runs: the whole kernel run stands for this head.** kernel, engine, protocol, renderer, Cargo.toml and Cargo.lock are equal by tree between 6ba472136 and b602e2657, and so are .cargo and .gitattributes. The kernel's manifest names no path outside those folders, and I found no kernel test that reads a file of the shell, the documents or the scripts. The log: 691 passed, 0 failed, 60 ignored, 84 result lines, all ok; the seven tests of the piece are green by name.

**6. The bounds: kept.** Against 17d7f2abe, which is the merge base: 220 added and 18 removed, 238 of 350, in 6 of 6 files.

| File | Added and removed |
|---|---|
| kernel/src/permission/approval.rs | 98 |
| kernel/tests/publish_cli.rs | 96 |
| kernel/src/permission/error.rs | 28 |
| kernel/src/shown.rs | 6 |
| kernel/README.md | 6 |
| KNOWN-LIMITATIONS.md | 4 |

**7. Posture at this head**
(a) docs/09: changes. It is still as wide as items 2, 3 and 6 of the approved ADV-2027-01-01-46, no wider and no narrower. The four commits move no product line except a comment, so they add nothing to it.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call: changes nothing. The shell files in the second merge are main's own and were gated there.

**8. What I rest on, and what I do not know**
- I rest on the worker's logs for every test result, and on my own runs at dae453bdb for how the program behaves.
- I do not know how the seven tests and `the_audit_log_row_prints_its_path_without_hidden_characters` end on macOS and Linux, nor any CI result at this head. I looked at none; the custodian reads those jobs (ADV-2027-01-01-59 item 8).
- I did not see the new prompt in a terminal, nor the list as a page renders it.
- No place beyond the order's was needed.

## Findings

None.

## How I worked

The floor check ended 0. It was my second command, not the first: I had read the order and listed its folder before it. To see what git joins, my script let `git merge-tree` write its objects into my own folder r, not into the repository. The checkout is at b602e26571c694b817bb9a318d5af328731c8076 with an empty status. Nothing of mine runs. My script and its log are D:/wt-data/prompt-0101/final59/read/r/check.mjs and D:/wt-data/prompt-0101/final59/read/r/check.log.

REPORT PATH: state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-tests-main-and-words-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
