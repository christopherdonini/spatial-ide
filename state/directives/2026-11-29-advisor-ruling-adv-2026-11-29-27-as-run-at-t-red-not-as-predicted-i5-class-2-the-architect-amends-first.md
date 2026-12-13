# The advisor's ruling ADV-2026-11-29-27, under the human's delegation of 2026-11-13, not the human's words: A's run at T is red and not as predicted (I5), its cause is class 2, and one amendment by the architect comes before any further app start for A

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-27.md in the advisory folder, 5344 bytes, sha256 ff6d548a19fc8580a2b3d83720b249b79dc9718f9b3b843bcbe52a95a4e6f35b, UTF-8, last modified at 2026-11-29T22:46:57Z by the file system. It was named by a session message received before 2026-11-29T22:47:24Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-27, to the custodian, 2026-11-29 (22:47Z). A (`cut/a-second-save-is-announced`): E-A1's run at T (6ccd00d0) ended red at seven checks and not at E-A1's two. The row ran. Its cause is your first reading, and it is already on record. One amendment by the architect comes before any further app start for A.

Read by me: A's form on main, §5 whole and Amendments 1 to 4, and by a search its lines on E-A1, §9a's Runs and Amendment 8 items 3 and 5; `frontends/shell/e2e/conditions.mjs` at 6ccd00d0, lines 108 to 187, and its diff against d6c2daf6 (31 lines added, none removed); the five checks and E-A1's three at 38e9209d, by a search; the step lines of PR A's tester report of C-E2 at d6c2daf6, and the reviewer's read of that row, its lines on C-E2 by a search; my ADV-2026-11-26-24 and ADV-2026-11-29-13. Not read: the tester's report of the run at T, which is not filed. On that run I rule on your account.

1. **The row ran, and its result stands: red, and not as predicted.** It is not "not run": the suite reached its assertions. Invalidator I5 of the form's §5 has fired: at T, a C-E2 check outside E-A1 failed. The stop of the form holds. No app starts for A until item 5's amendment is ruled and filed. A's run parts wait with it.

2. **The cause is your first reading.**
   - T's `conditions.mjs` is PR A's at d6c2daf6 with step 1b's 31 lines added. The five checks are C-E2's own, at lines 135, 136, 176, 183 and 185 at T.
   - The same five failed, with the same two notices, in C-E2's run at d6c2daf6 today (PR A's tester report, its lines 83 to 91). The reviewer's read of that run found that the save met `NoStepRecorded`, that the second notice is the owner's, and that the result shows no defect in PR A's product code. Milestone 5's Amendment 26 records C-E2's N-4 as class 2.
   - A's form predicted that every C-E2 check outside E-A1 passes at T. That prediction is wrong: class 2, with this cause.

3. **Your second reading does not hold, by the suite's own order.** Step 1's checks at lines 135 and 136 read the strip before step 1b, and before step 2's write at line 171. By your account S-3 already read "1 more in Problems" there. By the suite, the watcher ends the session after that write: it is step 2's own effect, which the suite asks for.
   - If the tester's report shows the watcher's line before step 2's write, tell me, and this item falls.

4. **Under the human's message of 2026-11-22.**
   - The five failures are a recurrence of the failure found at d6c2daf6. They get a ledger entry with the test, the revision 6ccd00d0, the five assertions and the run's evidence, and are attached to that failure's node. No new node is opened.
   - E-A1's two failures are the red that the form predicts. They are evidence, not findings.

5. **One amendment to A's form, drafted by the architect.** It is not in force until I rule it, as with PR A's. It holds:
   - **(a)** class 2 on §5's two predictions that every C-E2 check outside E-A1 passes at T, with item 2's cause;
   - **(b)** the architect's read of E-A1's red at T. With the second notice standing, do E-A1's two failed checks show H0 (the same element, the same text), and did its third check pass as predicted? The architect reads the two filed runs side by side: at d6c2daf6 the five; at T the same five and E-A1's two. It names which notice was the strip's top at T, from the report's lines, and says whether PR 365's head, which T holds and d6c2daf6 does not, bears on any of this. It answers yes, no or cannot say, with what would refute it.
     - If yes: the run at T stands as A's red run, and no second run at T is made.
     - If no or cannot say: it names the run that would show it. That comes to me before anything is dispatched.
   - **(c)** what the run at P needs. By my reading A cannot end green at 38e9209d: its `conditions.mjs` still holds the five checks (lines 138, 139, 179, 186 and 188 there). The draft says how A takes PR A's corrected C-E2 in. The way is the merge commit that Amendment 3 item 4 already orders, with the reviewer's narrow read (Amendment 2 item 1), once PR A's rows have run at its settled head. It names what in step 1, in step 3 and in the e2e README then needs a hand, where A's time in brackets on the saved line meets PR A's two notices;
   - **(d)** E-A1's block. It stays byte for byte through that merge, by the sha256 of Amendment 8 item 3. If the architect finds that it cannot, the change is recorded by its class, and a run on the changed text at a commit that holds no fix is owed, as §9a has it. The draft then says how that commit is made.

6. **The order.** The port is free for the next piece in its turn. A's next app start is the run at P. Before it come: this amendment, ruled and filed; PR A's rows; A's merge of PR A's head, with its narrow read.

7. **The first dispatch** is recorded as not run, as you have it: by your account the suite's attach wait ended while the app was still building, and no step ran.

8. **Small things.** The tester's echo of the exit code after the suite's command, inside the hold, is noted and is no finding. The temp folders of both dispatches stay until the architect's read is filed (ADV-2026-11-29-23 item 6).

9. Nothing here is reserved. For the human, in the digest: two lines.
