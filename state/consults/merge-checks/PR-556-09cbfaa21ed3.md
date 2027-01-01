Merge check: PR #556 at 09cbfaa21ed3fa6774d9ad7762f530adf8e5c84e
Verdict: MERGE

The piece: the command line prints a file's text without its hidden characters. Plan node `a-refusal-of-the-command-line-prints-a-files-column-names-with-their-control-characters`, grade S3. Form: `governance/forms/kernel/THE-COMMAND-LINE-PRINTS-A-FILES-TEXT-WITHOUT-ITS-HIDDEN-CHARACTERS-FULL-PREREGISTRATION.md`.

What I read. The facts sheet of the merge-check skill, made at 10:03Z with main at d6e507857: no STOP, one line to read and judge. The four gate reports under `state/consults/gates/`, each whole, each hash computed on the copy on main: the reviewer's form gate (6adfcedb…), the architect's form gate (096426a7…), the architect's build gate (5d030184…) and the reviewer's build gate (df424d5d…). My rulings ADV-2027-01-01-28, -35 and -41 as filed under `state/directives/`, each hash equal to my own copy. The whole diff of the seven files that are not tests, from the base b6c682128 to the head. The diff of the one commit after the gated head. Amendment 1 of the form on main. The plan's two nodes by name.

What I did not read. The three test files line by line; I rest on the reviewer's build gate for them (seven ordered mutations red, none passing for a wrong reason). The form as joined after the form gates, beyond its Amendment 1. I ran nothing.

1. The pull request is the custodian's own, from a branch of this repository (`cut/the-command-line-prints-without-hidden-characters`), based on `main`, open, out of draft and mergeable.

2. The last gates passed f76b5aad1. After it stands one commit, 09cbfaa21, which changes two files and no line of code or of a test: the module comment of `kernel/src/shown.rs` and one row of `kernel/README.md`. I compared it with the reports. The comment's new sentence is the reviewer's build-gate finding F1, word for word. Its new paragraph is the architect's build-gate finding D1, word for word. The README row gains the architect's D3, word for word. ADV-2027-01-01-41 items 3, 6 and 8 rule these entries and that no gate reads them again.

3. Four gates, all PASS WITH NOTES, none with a blocking finding. Gates without a pass on this piece in all, a BLOCK counted: none. The findings are closed. Those of the form gates were entered by ADV-2027-01-01-35 before the build. Of the build gates: the architect's D1 and D3 are in the commit of check 2, and its D2 is in Amendment 1. The reviewer's F1 is in that commit and in Amendment 1; F2 and F3 are in Amendment 1; F4 falls away, because no limitation is written; F5 is the new node `the-verifier-of-a-bundle-can-end-by-a-panic-and-print-no-failed-row`, which is on the plan. Security posture: both build gates and both form gates say of each of the three points that the piece changes nothing, and of the row for the audit record by name; ADV-2027-01-01-35 item 1 and ADV-2027-01-01-41 item 1 rule so on those words.

4. Nothing on the piece waits for a ruling. The rulings it rests on are filed and equal to my copies. The diff holds no ruled wording of a limitation, a shown string or an ADR: by ADV-2027-01-01-41 item 2 no limitation is written, and `KNOWN-LIMITATIONS.md` is not in the diff. One of the human's sentences passes through changed code: the line "Columns published: …" of the approval prompt. Its words are unchanged. The replacing of hidden characters in its column names moved into the new function with the same set and the same replacement character, so the line is shown as before; the reviewer's build gate says that the unchanged test over the whole of Unicode is green at the head. So nothing of the human's is shown differently, and nothing went to them before this merge.

5. Ten files, 327 lines added and 26 removed, all under `kernel/`, each named in the form's list; the stop was 480 lines and ten files. No dependency, lockfile, CI workflow, licence or mod file.

6. The piece does what was ruled. The rows the form names are cleaned where they are printed: the refusal and the row for the audit log in `publish-bundle`, both prints of its audit display, the FAILED row of `verify-bundle`, and the `crs` and `geoparquet` rows of `slice-host`. No error type, no `Display`, no reader of the log and no text sent over SKP is touched. The refusal of a wrong confirmation stays cleaned, as ADV-2027-01-01-35 item 5 has it, and the comparison of the typed name is not in the diff. The approval prompt's other rows stay as they were; they are a node of their own, graded S2 today.

7. CI: 20 of 20 checks passed at the head. Main has changed none of the ten files since the branch's base, so main was not taken in.

Read again at 10:07Z, before the merge: the head is still 09cbfaa21ed3fa6774d9ad7762f530adf8e5c84e, open, out of draft and mergeable; 20 of 20 checks passed; main is at d6e507857 and its four push runs are completed with success.

What the skill's sheet missed, for the trial: main's Governance run was in progress and it raised nothing; it named no ruling.
