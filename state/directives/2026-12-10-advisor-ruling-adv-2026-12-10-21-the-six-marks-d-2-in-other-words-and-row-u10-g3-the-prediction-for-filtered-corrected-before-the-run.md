# The advisor's ruling ADV-2026-12-10-21, under the human's delegation of 2026-11-13, not the human's words: the six marks, D-2 in other words and row U10 in the piece; G3, the prediction for FILTERED′ corrected before the run

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-21.md in the advisory folder, 6275 bytes, sha256 03bb3923520a056e891f423d849393314e779b814160445012488bb7509ed91c, UTF-8, last modified at 2026-12-10T12:14:00Z by the file system. It was named by a session message received before 2026-12-10T12:14:34Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-21, to the custodian, 2026-12-10 (12:14Z). The six marks after the reviewer's gate: D-2 takes other words than the reviewer's, and row U10 changes in this piece. G3: the prediction is corrected by an amendment before the tester's run; the two test names stay; the workflow's comment stays out of the piece and waits for the human's word.

Read by me: your message; the reviewer's gate of the six marks at 54e788e2 as filed, whole; the header of the new test file at 54e788e2; row U10 of the walkthrough on main and, by hash, the same row on nine held branches; the human's approved ADV-2026-12-06-14 and ADV-2026-12-06-11 as I drafted them, whole, and the head of the human's filed message that approves both; in G3's form: the table of section 3 with the prediction for FILTERED′, the row E-FILTERED′ by search, and the paragraph of Amendment 2 on the timing script; the FILTERED′ step of the publish suite by its assertion lines, at 92647def and on main at 96dbeb13; in the host's `publish.rs` at 92647def: `row_scope_sentence`, the lines that set `filter_scope`, the names of its two unit tests and the two test names that say prepare; the commit a68e08ed by its file list and the test names it changes; the change to the shell's `package.json` from 66b0a9fb to 92647def, whole; the comment above the `verify` step in the shell's workflow file. Not read: the commits 359d4234 and 92647def beyond what is named here; R16; the other suites; the worker's reports of these commits.

**A. The six marks, pull request 399**

1. **D-2: not the reviewer's New. The record is stronger than the reviewer found, and the line says so.**
   - The reviewer rests on ADV-2026-12-06-06 item 3, where the yes is my reading. After that ruling the human approved ADV-2026-12-06-14. Its item 4 says that the twenty strings of block (v) go in "without their mark". The six are among the twenty. So the human's yes is in their own approved words, and my ruling ADV-2026-12-10-20 should have named that message; it did not.
   - Old, one line, with its leading space:

````text
 * The six strings of `StudioLayout` that the human approved as they stand are shown as approved, with no draft mark.
````

   - New, one line, with its leading space:

````text
 * The six strings of `StudioLayout` are among the twenty strings of block (v), which go in "without their mark" by item 4 of the human's approved ADV-2026-12-06-14; they have no draft mark.
````

   - It is one comment line for one. The test's title stays.

2. **D-1: row U10 changes in this piece, with the reviewer's pair as the gate report has it.**
   - Item 6 of the same approved message says that these pieces go in on main now, ahead of the held pieces that change the same files, and that this covers the walkthrough rows that hold the old words. I read row U10 as such a row: it says of the six that each starts with the mark. That reading is mine, and it is named to the human in the digest.
   - So ADV-2026-12-06-10 item 3 is not the pattern here. It was ruled before the human's message.
   - By my check the row is the same line on main and on the nine branches I compared, so no held branch changes it, and each takes the new row when it next merges main in.
   - The walkthrough is the piece's third file. With it the piece has 85 changed lines of its 90.

3. **The order.** One amendment to the five-line form first, in a records commit: the two pairs, the third file with the human's item 6 as its ground, the search that missed the row, and the human's approved message as the ground of the piece beside ADV-2026-12-06-06. Then one words commit with the two pairs and nothing else, with no read after it. Then the merge request. I compare both pairs by script.

4. **v0.2.** Item 7 of that message answers what ADV-2026-12-10-20 item 4 left open: these strings go into v0.2, each group as a piece of its own against `release/v0.2`. That piece is placed with the other string groups for v0.2, not now.

**B. G3 at 92647def**

5. **The prediction for FILTERED′: yes, one amendment before the tester's run. It takes class 3.**
   - It is a correction of the record. The suite does not change. The step asserts at 92647def what it asserts on main: under the whole-file scope with a filter on, no filter sentence, a manifest that says whole-file, and all 2000 rows.
   - Its first line says which outcomes were seen before it was written: the piece's unit tests and their mutations, and that the standing step has asserted this on main since before the piece. It says that no suite has run in the app on this piece.
   - It names where the sentence is carried and tested: under the current view with a filter on, in the host's two unit tests and, by your account, in the export-view suite.
   - **One thing for the build gates, by name.** The first condition of the human's item 1 says that what will be exported is shown before the click, and names "whether my filter is included". Under the whole-file scope with a filter on, the summary shows the row-scope line for the whole file and no sentence about the filter. Each build gate says in so many words whether that condition is met in this case, and where. If a gate cannot say that it is met, it goes to the human under their item 11. I do not rule it.

6. **The two test names that say prepare: they stay,** and the closing amendment names them with the reason. If a build gate asks for the rename, it is made then, with the gate's words.

7. **The comment in the workflow file stays out of the piece.** A workflow file changes only with the human's word, comment or not, in any piece. So it is no lead for the docs lane either. My draft for the human is ADV-2026-12-10-22; until they approve it, no workflow file changes. The closing amendment says that the comment names a step that no longer exists.
   - The change to `package.json` is what Amendment 2 allows and no more, by my reading of the diff: the one script line goes and its entry in the `verify` line goes.
   - It also means that CI runs one check fewer. The PR body says so in plain words, with the reason, and I name it to the human in the digest.

8. Reserved here: the workflow file, by the draft of item 7. Nothing else.
