Merge check: PR #489 at 3aedffd7b0a49ddc498d8dd0362a08196d8a66dd
Verdict: MERGE

Repair B, "a failed load says its cause": a load of the map that started and then stopped with a failure raises a report in the attention strip and in Problems, with one of two sentences, the error's code and the message that came with it.

What I read. The pull request's state, checks, file list and body from GitHub at 2026-12-25T07:14Z. On main at 8882178c8f0064665b683240d9705829828d69a5: the form's sections 7 to 13 with its two amendments; the verdict lines of both form gates; the verdict lines and the findings of both build gates; the reviewer's narrow read of the words at 019b1d8d8, whole but for its scripts; the worker's report on the last commit of words. At the head: the product hunks of all six product files, whole; the three documents, by my script. Not read: the tests and the two app suites line by line, which I take on the gates.

1. The pull request is the custodian's own, from the branch cut/a-failed-load-says-its-cause of this repository, based on main, and out of draft. GitHub gives it as mergeable.

2. The head. Both build gates passed 0158ad4ac. After them main was taken in at 73832f48f and one commit of words and comments followed, 019b1d8d8, which the reviewer read narrowly. The head differs from 019b1d8d8 by one commit that changes three lines in two documents. By my script these are exactly the three pairs of the reviewer's finding W1 and the comment's clause, as ADV-2026-12-25-07 rules them, which also rules that no second narrow read follows.

3. The gates. Both form gates ended PASS WITH NOTES, and ADV-2026-12-24-53 is the one ruling after them. Both build gates ended PASS WITH NOTES at 0158ad4ac with no blocking finding; all their findings are of documents, and each is closed: row AN3 of the walkthrough, the two comments in the session file, the sentence added to the comment of tellLoadFailure and the two mutation comments by 019b1d8d8, which the narrow read confirms; the overrun and the count of files by the closing amendment and the body. The reviewer's narrow read ended PASS WITH NOTES, with one clause incomplete in two texts; ADV-2026-12-25-07 corrects it in the reviewer's own words. Each build gate says of posture (a), (b) and (c) that the piece changes nothing, and the narrow read says that nothing after the gates changes what they said.

4. Nothing on the piece waits for a ruling. By my script:
- KNOWN-LIMITATIONS at the head equals main's file with the pairs of ADV-2026-12-25-04 items 1 and 2 and of ADV-2026-12-25-07 applied, byte for byte. Item 113 is 5109 bytes in nine lines, sha256 e912d8b2dd1f512ca0bf66ad9001f49755d76946aeb4a88bf47049e8cb158ebe; its comment line is 2215 bytes, sha256 4a688419f08289849afe08e525a8d1ded079591fa7294f30f175deacf65e21e2.
- ADR-028 at the head equals main's file, one empty line and the note, which is 1862 bytes, sha256 71b098f8bdea21baaa1a5604a55d4af595cd95d390aee4591fbdac63258e9639. Nothing above the note is changed.
- The walkthrough at the head differs from main's by Part AP as fenced (3639 bytes, sha256 23964c8d9ef45a369e10527582ded5910d104bf1c153a01baeb69bbae7407302) with two empty lines, and by the one pair of row AN3.
- The two messages in the source are the bytes of ADV-2026-12-24-53 item 2: 184 bytes and 91 bytes, each found once in that ruling.
The three rulings are filed on main under state/directives/ with my bytes.

5. Seventeen files: the fourteen that the form's section 7 expects (six of the product, five of unit tests, three under the app suites' folder) and the three documents of its section 10. No dependency, lockfile, workflow, licence or mod file. The unit tests are 825 lines against "at most 800", under the stop of 1,000; the closing amendment records it as class 8 and leaves section 7 as it is.

6. The piece does what was ruled. The session tells the App the cause of a failed first look or tile once for each code until a new first look is asked for; never for a stream the app cancelled, a look that a newer one replaced, or the end of the session. The App raises it on the route of the stream, and clears it when a new first look is asked for. The line above the code is one of the two ruled sentences, chosen by the code alone. The text is bounded and its hidden characters are replaced before it is shown. No status sentence is changed, and the file that builds the status line is not in the diff. The shared view of a report gains one optional line above the code; a report without it is drawn as before. So no string of the human's sitting is shown differently. The two messages are the advisor's words and are listed for the human's sight at the next sitting.

7. The checks. All 10 jobs at the head are green. The Rust workflow does not run at the head, whose commit changes two documents; the piece changes no Rust, Cargo or workflow file. At the commit before it, 019b1d8d8, the Rust run 51729918057 is green in all three of its jobs, the macOS job among them, with 12 steps each. Main since the merge base 73832f48f has changed files under state/, governance/ and site/ only, so no path of the piece changed on main.

The pull request's body holds the reviewer's four corrected sentences, and none of the four old ones; it names both rulings and the 825 lines.

Read again at 2026-12-25T07:19:13Z, before the merge: the head is the same, the pull request is open, out of draft and mergeable, its 10 checks are green, and the four push runs of main at 8882178c8f0064665b683240d9705829828d69a5 are completed and green.
