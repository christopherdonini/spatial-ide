Merge check: PR #476 at 1dfeebb983e1173e5ef73c382e17d914264bb939
Verdict: MERGE

The piece: names piece 3, the file's own name beside the shown one. Branch `cut/the-files-own-name-beside-the-shown-one`, base `main`, merge base c404ae812b8042bcc3ae33245c4949116c408906. Records read on main at bc570c408093884641ce6a2ace77aaa13efa44df.

Read by me: the pull request's own data; the reviewer's narrow read at 4061fdb83, whole; the worker's report on the last commit, whole; of the two build gates at f764e991d, the verdict lines, the findings, the architect's sights and posture and the reviewer's bounds check; the form's head, sections 1, 2.5 to 2.9 and 7 to 11 with its three amendments; the diff of the twelve shell product files and of the commit after 4061fdb83; my rulings ADV-2026-12-23-07, -23-11, -24-08 and -24-09. Not read: the Rust diff line by line, the test files, the workers' logs.

1. The pull request. Opened by the custodian's account from a branch of this repository, on `main`, out of draft, mergeable. Twelve commits, 57 files, 1851 lines added and 161 removed.

2. The head. The last gate read 4061fdb835e9cad79b1d62516af04e4937f52626. The head differs from it by one commit that changes one line in each of two files: the sentence of item 109 that ADV-2026-12-24-09 item 1 rules, and the head comment of `App.nameInFile.test.tsx` that its item 2 rules from the reviewer's D2. No product line changed after f764e991d, the head both build gates read.

3. The gates. Architect's build gate at f764e991d: PASS WITH NOTES. Reviewer's build gate at f764e991d: FAIL on one clause of item 109 and on nothing else. Reviewer's narrow read at 4061fdb83: that clause is cured; FAIL on one new sentence of item 109, a sentence of mine. That FAIL is closed under the human's message of 2026-11-13 on a gate that ended FAIL on wording only. The three things, checked by me:
- The report's only blocking finding is wording: C2, the one sentence. Its Evidence section says none blocks and its Architecture section says none.
- The ruled words are applied exactly and nothing else changed after the gated head. The paragraph of item 109 at the head, after its four spaces, is 2593 bytes, sha256 8becfa1125cbe9f761e9c0f8de01b87cbc3f950df6370413dcadbceb9a278a8f, the figure of ADV-2026-12-24-09 and of the reviewer's report. A word diff of the commit shows "has" replaced by "is its only one with" and nothing more in that file. The test file's head comment reads "W2 to W6 and W8 to W10", the reviewer's words. The commit touches no other file.
- The form records the closing: Amendment 3 on main, under "How the FAIL is closed".
The item is not red-line text: its words are the advisor's.

Every other finding is closed. The architect's F2 to F4 are its words W-2 to W-4, each found once at the head. F5 and the reviewer's D1 to D3 are in Amendment 3: the class 8 overrun, the class 2 file, the literal, E2's names, the two hypotheses that proved wrong, the two walkthrough files, W8's reference strings. D4 is applied: six sentences of the protocol document compare `skp/0.20`. S1 is the test W10, green and red under its mutation in the reviewer's own runs. S2 was not ordered (ADV-2026-12-24-08 item 7). S3 is left and named in the amendment. The narrow read's D1, on the cite check, and its nit on the label M20 are in the amendment.

4. Rulings and wordings. Nothing on the piece waits for a ruling. Checked by my own script against the head:
- item 109: its title and paragraph equal the fence of ADV-2026-12-23-11 item 1 with the one sentence replaced as ADV-2026-12-24-08 item 1 has it and the one sentence of ADV-2026-12-24-09 after that; the comment's end is the New of ADV-2026-12-24-08 item 2, at its line's end;
- the note for ADR-023: 858 bytes, sha256 3058aff1fd0f8170c361c21d510d5a48ca5dc6b52f452a6196f20c0bf8fc72f0, once, at the file's end;
- the strings S-1 to S-4 each once in `fileName.ts`; the reviewer's script found the five as composed equal to the fence of ADV-2026-12-23-07 item 2;
- W-2, W-3 and W-4 once each.
Item 109 is free on main: main's highest item is 108. The literal on main is `skp/0.19` and the piece takes `skp/0.20`.

The human's strings. The sentence on fields not shown is not touched: `unprojectedLine` and the paragraph that draws it are unchanged in the diff, and both build gates say so. In the six places that change, a note is drawn only for a column read under another name; for any other file no element, class, title or character is added, which test W8 holds against the base's markup. No declaration of a sat string changes.

5. Files. The reviewer's bounds script finds each group of the form's section 7 at its file count, and one file outside the table, `engine/src/fixture.rs`, taken as a class 2 departure in ADV-2026-12-24-03 and recorded in Amendment 3. No Cargo file, lockfile, workflow, licence, mod or `capabilities/` file is in the list of 57.

6. What was ruled. `describe` gives each top-level column's own name in the file where the app reads it under another; six places show it; keys, values, inserted and submitted names stay the shown name. The diff of the shell does that and no more. Posture (a), (b) and (c): each gate says "changes nothing" in so many words, the narrow read too.

7. CI and main. All 14 checks pass at the head, among them the Rust tests on macOS, Linux and Windows. No path of the piece has changed on main since the merge base: the two lists of paths have none in common.

Read again at 07:21Z on 2026-12-24, before the merge: the pull request is open, out of draft, at the same head, with 14 of 14 checks passed. Main is at bc570c408093884641ce6a2ace77aaa13efa44df and its four push runs there are completed and green.
