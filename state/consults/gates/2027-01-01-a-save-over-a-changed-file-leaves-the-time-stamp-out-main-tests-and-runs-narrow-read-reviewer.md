VERDICT: PASS WITH NOTES - pull request 553 at ddbb59999, main taken in twice, two lines of tests and the three runs, narrow read, reviewer: merges as git gives them yes, but for the walkthrough, which git could not join; the two lines as ruled yes; the form's claims hold yes; the button and limitation 132 as said yes; anything untrue by main no; runs as reported yes; blocking findings 0, of them wording alone 0; posture (a) changes (b) changes nothing (c) changes nothing

Reviewed: pull request 553's branch @ ddbb5999999854e0efcc38276d10f01cb4c4c56b

**1. The merges (seen).**
- ddbb59999: git's own join of the two parents gives exactly the commit's tree, no conflict.
- dfb06dea8: one conflict, `frontends/shell/MANUAL-WALKTHROUGH.md`. The commit keeps both sides, main's Parts first. The piece's Part AS became AU, its rows and log with it. Every other file is git's own join.
- The piece's diff against cca85ed14, beside its diff at dcfe5ea7b, over 21 files: 17 are the same line for line. Four differ:
  - `KNOWN-LIMITATIONS.md`: the added limitation is out.
  - The walkthrough: the letter only.
  - `e2e/reopen.mjs`: one line more.
  - `App.unanswered.test.tsx`: one line more.

**2. The two lines (seen).** Each is what ADV-2027-01-01-83 rules, in one commit of tests. No assertion, product line or claim moved.
- A5: hides nothing. The press throws if no question stands. Without the line, A5 is red at its next check (tried in a copy).
- The suite: R's filter was cleared and not saved, so main's question is right there. The line saves R only and never touches folder U, whose checks are unchanged. It hides nothing (by reading; run A went through it).

**3. The form's claims with main's questions: they hold.**
- Section 6, an unanswered line and a press bring no question: seen in a page test, for an open after each.
- Cases 1, 2 and 16 (reopen, save, press, reopen): run A and my page test.
- A question kept: the line and its button stay, and the open is not sent (seen). While it stands, the button still works (seen).
- Cases 14 and 15 (re-link), 18 and 19 (Recover): main's question stands before the open is sent. It changes neither the check nor the marks, and `handleRecovered` sets none (by reading).
- A1 to A5: 5 of 5 pass (seen). Only A5's second reopen meets a question.
- Suite: R1 to E-UNANSWERED pass. After each save in E-UNANSWERED the next open met no question, or it would not have ended.
- The Discard question touches no claim. AU1 tells the operator to answer a Recover offer first; a Discard there now asks once more, and the row stays true.

**4. The button (seen, throwaway page test, 4 of 4, removed).**
- Press, no save, reopen: no question, the open is sent, and the line and button stand again.
- Press, save, reopen: no question.
- That the project's file stays as it was after a press alone: by reading. The press sends steps only, and the page test has no kernel.
- Limitation 132, each sentence against this head (by reading): true. Main's changes touch none of its cases.
- One phrase stays unclear, as known: "a new filter or Colour by" does not say that the same Colour by applied again records nothing. It has its own plan node. Not a finding here.

**5. The worker's answers: all right.**
- (a) Seen for the button and for Open project; by reading for Save.
- (b) Seen by search: none of the piece's tests names Discard or Recover.
- (c) Seen: both handlers are byte for byte the same before and after 564.
- (d) By reading.
- (e) Seen: main's ADR-036 ends at Amendment 4, and the two documents have not moved.

**6. Main against the piece: nothing made untrue, either way (by reading).**
- 132 and 76 agree. 76 keeps the piece's sentence on the press.
- 136 speaks of some losses. An unsaved press is not in its list, but it does not call the list complete, and 132 says the line comes until you have answered and saved.
- Part AU and the README paragraph are true. The README does not mention the new save of R.

**7. The runs (from the logs).**
- A: exit 0, 13 of 13, E-UNANSWERED PASS. The hold log shows head and empty status as ordered around it, and a program built in the warm-up before it.
- B: exit 1, the other 12 PASS. E-UNANSWERED is red at its own check of `observed`: the time was written, 60 s later than before, with the other members equal. The change is one line in `kernel/src/project/mod.rs`. The program was rebuilt during the run, and the line was taken back.
- Clippy: exit 0, 16 warnings by my count, none in the piece's five Rust files.
- The 20 GitHub rows are all success. The tester's report says what the logs say.
- **Without the audit log and Console rows, the PASS still carries what section 10 asks, but for one word.** The step reads the rows from the page. It cannot pass without a new `ok` row of the filter's step and one of the match's since the press. It does not count that there are exactly two; A2 holds that in the page test.
- Not shown: the file picker, more than one run, another machine, a release build, the cause of the 404, Clippy on the shell's crate.

**8. Bounds (seen).** 941 added, 24 removed: 965 of 1,100. 21 of 22 files.

**9. Posture.**
- (a) docs/09: changes, by the dated note alone. It is word for word the line in the approved draft (seen).
- (b) Admitting a consumer: changes nothing. No file of the data plane, `protocol/` or the engine moved with main.
- (c) What the page may call: changes nothing. `record_step` was sent before, and the shell's Rust side is untouched.

**10. For the closing amendment, not yet said in one place:**
- The walkthrough's conflict, and the letter AU.
- The two lines of tests and their ruling; limitation 135 as first added is out and follows by itself.
- The three runs with their commit; no audit or Console rows; the count of two not asserted by the suite.
- `recover.mjs`: see N1.
- 965 lines, 21 files, and the per-file shares that were passed.
- From my build gate: the two places no test holds.
- Part AU not run on Windows, owed on macOS. The 404 not traced.
- The program in the tester's build folder was built under K1.

**FINDINGS**
- **N1, Evidence, not blocking.** Section 10 asks for the whole of `recover.mjs` once on the final commit. It did not run at this head. ADV-2027-01-01-83 item 3 names the runs there and leaves it out. What stands for it: 5 of 5 at 44bd68926 with the piece in, and a pass at e858ae128 in main's Discard piece. The piece's kernel code and `unanswered.ts` have not moved since the first. The closing amendment must say this and not claim the run, unless it is made.
- **N2, documentation, optional.** The README paragraph could name the save of R, and why it stands there.

**Not established**
- No app run or cargo by me.
- A reopen with a re-link, and a project's Recover, with the question standing: by reading only.
- The two app runs' commit is not printed in the hold log, only that it was as ordered.
- No place beyond the order was needed. The checkout is clean at this head, and nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-main-tests-and-runs-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
