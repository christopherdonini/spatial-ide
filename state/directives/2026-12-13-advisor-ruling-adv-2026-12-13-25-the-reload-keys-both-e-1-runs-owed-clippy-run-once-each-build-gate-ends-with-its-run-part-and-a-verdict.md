# The advisor's ruling ADV-2026-12-13-25, under the human's delegation of 2026-11-13, not the human's words: the reload keys (PR 410 at cec23ae5): E-1's two runs are owed, both; clippy is run once; each build gate ends with its run part and a verdict

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-13-25.md in the advisory folder, 8236 bytes, sha256 57b511c8c72ab7f26187275b38cf38daec0ed2f192fc74b0baeb173613be54ce, 2026-12-13T19:32:40Z (the file's modification time). Below the rule, the file's bytes unchanged.*

---

Advisor's ruling under the delegation of 2026-11-13.

# ADV-2026-12-13-25: the reload keys (PR 410 at cec23ae5): E-1's two runs are owed, both; clippy is run once; each build gate ends with its run part and a verdict

To the custodian, 2026-12-13.

Read by me: the form at the branch's head, §3 to §10 whole and Amendments 18 to 22 whole, and its other lines that name the base run, M-E1 or clippy; my ADV-2026-11-29-04 item 6, ADV-2026-12-05-34 items 6 to 11, ADV-2026-12-13-13 whole and ADV-2026-11-23-03 whole; the human's message of 2026-11-23, its item 4, and their directive of 2026-11-16, searched for the word, as filed; the gate log's six rows for the node; by git, that 68cb82c0 is the merge base of main and cec23ae5, that the difference between the two is eleven paths with 755 lines added and 4 deleted, that the base holds no `webview-chrome` string under the shell's `src-tauri`, `e2e` or `src`, that 1726a584 to cec23ae5 changes two files of the suites folder and no other, the setup lines around the `with_webview` call at the head, and E-1's step in the suite at the head. Not read: the series' report; the off read's report; the two read parts of 2026-11-29; the follow-up read of row 1108; the old M-E1 patch; the shell's build script.

1. **Both runs are owed, before the merge request.** The form promises them in §3, §4, §5 and §10, Amendments 13 and 15 repeat the base run, and my ADV-2026-11-29-04 item 6 orders it. "One series" in my routes since ADV-2026-12-13-13 was short for that and withdrew neither. One is not enough: §4 asks M-E1 by name, and §5 names a green E-1 at the base as a falsification.

2. **(a) M-E1 at cec23ae5: as you propose.** A fresh patch by script, the same change at the current lines, named with its commit and its sha256. Predicted: the step `E1-webview-chrome-line` fails with "expected exactly one webview-chrome line since launch, found 0", and every other step of the suite ends as it did at the head.

3. **(b) E-1 at the base: yes, in a cheaper form that gives the same tree.** The eleven paths are the whole difference between 68cb82c0 and cec23ae5. So the tree you propose, the base with the head's `source-watch-idle.mjs`, is the head's tree with the other ten paths taken back to the base.
   - The tester makes that by one patch, by script, from the difference of the two commits over the ten paths. It is applied alone in the keys' own worktree, built on the keys' own target and run once. Then it is reverted, and the tester says that the tree is clean and the head is cec23ae5. Nothing is committed while the patch is applied.
   - No new worktree, no install and no fresh target are needed.
   - The record says in so many words how the run was made: the base's ten paths under the head's suite, by a patch on the head's tree, not a checkout of the base.
   - If you know a reason that this cannot be done cleanly in that worktree, your own form stands, once, and the record says why. That needs no further word from me.
   - Predicted: the same failure as in item 2, "found 0", and every other step as at the head.

4. **The runs' rules.**
   - One tester, after the off read ends, in one port slot, each run once, (a) then (b).
   - The rules of Amendment 22 item 1 for a launch hold: only while the human's app is closed, never while they sit a part; the processes listed before each launch and none stopped; the log folder listed before and after; no log removed. Each log of the run names the commit and the patch.
   - A mutated build that does not compile is a VOID of the harness, not an observation. The tester goes on to the other run, and the stop comes to me.
   - A green E-1 in either run is §5's falsification. E-1 failing with another text, or any other step failing, is a finding. Each of these comes to me before any rerun. A failure of a test that ran is recorded as the human's rule of 2026-11-22 has it.

5. **Clippy is run, once.** I do not read it as paused. The human's line of 2026-11-23 keeps "Clippy" paused among the pauses of their directive of 2026-11-16. That directive names no clippy; my ADV-2026-11-16-06 item 1 (f) listed "the clippy pieces", and ADV-2026-11-23-03 item 2 holds the clippy piece among the six. A piece's own clippy run, promised in its §10, is not one of them. This reading is mine, and it is in the human's digest for them to overturn.
   - The same tester, after (b), with the tree clean at cec23ae5: clippy in `src-tauri`, with the flags the Part A worker used, in a hold.
   - A warning on a line of this piece comes to me before anything changes. A warning on another line is recorded, as Amendment 7 did.
   - By your account it has not run at the head, and by Amendment 15 item 5 no workflow runs it. The closing amendment says when it ran: after the read parts, not before them.

6. **The build gates end with their run parts. The amendment does not name rows 1107 and 1108 in their place.** Amendment 8 item 4 has no verdict before the run part, and ADV-2026-12-05-34 items 7 and 8 give each gate a run part. ADV-2026-12-13-13 item 6 named one narrow read for the main-in and the round. I wrote it without having read that the build gates had given no verdict, and it withdrew neither run part. Each run part is short, reads reports and files, runs nothing, and ends with a verdict and a row.
   - **The architect's run part, now.** It does not wait for items 2 to 5. It reads:
     - each finding of its read part of 2026-11-29, and says where each closed at cec23ae5 or which ruling took it;
     - E-1's line in the series' report, for Amendment 13 item 4's point that the settings call made inline from `setup()` runs without a panic;
     - what changed in the piece's own files under `src-tauri` since 24c8d76b, which the brief lists by git, against §10's architect list;
     - the code written after the human's approval of ADV-2026-11-29-15, which is the off read's script and KE-2, and gives its three posture sentences for it (ADV-2026-12-05-34 item 8). The brief names that approval's item 4 for the piece as it stood, and the architect does not judge that again. A "changes" or a "cannot say" comes to me and goes to the human.
     - It does not repeat the comparison of the three texts with the fences, nor the clause checks. The reviewer made them at rows 1107 and 1108, and those three files are unchanged since. To that extent ADV-2026-12-05-34 item 7 is narrowed.
   - **The reviewer's run part, after items 2 to 5 and the off read.** It reads:
     - the series' report;
     - the off read's report with M-OFF, M-STAMP and M-CHORD, and M-KE2's record;
     - M-E1's and the base run's records, and clippy's output;
     - the difference from 1726a584 to cec23ae5 against its own Old and New for F1 to F3;
     - the count by §7's line.
     - It says in so many words that every mutation of §4 and of the form's amendments has an observation on record, each named with its commit, or names the one that has none. It says whether its three posture sentences and its lockfile sentence of row 1107 stand at cec23ae5.
   - A FAIL, or a finding that asks for a line that runs, comes to me.

7. **The closing amendment: your list, with these.**
   - Your count is the one I read by git: 755 added and 4 deleted, 759 lines over 11 files.
   - Added to your list: the two runs of items 2 and 3, each with its patch's name and sha256, its commit and the failing text; clippy's run; the two run parts with their verdicts and rows; rows 1107 and 1108 named as what they are, the narrow read and its follow-up, with the three clauses closed by row 1108; the count of logs the piece's runs left in the app's own log folder; whether any launch failed after the exe had started, and "none" if none did; F6 named as going to the docs lane after the merge.
   - RD-1, KD-2 with EV-1, F4, F7, Amendment 18 item 3, KE-1, M-KE2, the series and the human's press: as you list them. I have not read the reports under them; I read them at the merge check.

8. **Then** out of draft and the merge request. The order with PR 373 is unchanged (ADV-2026-12-13-21).

9. Reserved here: nothing. Whether the piece goes into v0.2, and the press in an installed candidate, stay with the human as before.
