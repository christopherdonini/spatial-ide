VERDICT: PASS WITH NOTES — the words of the hint line's gate at fdf113303, reviewer: item 129 equal yes; its comment true no; the style comment true yes; rules unchanged yes; readings changed none; cites 0 quotes 0; blocking findings 0

Read: `cut/the-hint-line-stays-clear-of-layers @ fdf1133033ddbb6e97e37bce818e33aa73d02138`, one commit after 51f5e7654, two files, tree clean.

**1. Item 129.** Equal to my text byte for byte (1,152 bytes, by script). Its comment is true but for the count "four clauses". I found four untrue, but my text also changed the sentence on what was not measured ("and a window with the Inspector closed or Activity open"). Documentation, not blocking. Replace "with four clauses in the words of" by "with the clauses that were corrected in the words of". The report it names is not yet in this head or in main as fetched here; file it before or with the merge.

**2. The style comment.** My sentence is in, the rest is unchanged, and every rule outside comments is identical (by script). Read as a claim, all of it is true:
- The modes keep the right-hand place: they do at 1024 (wrapped) and at 1040 to 1056 (one row).
- "Keep their original flex width": the mode buttons' sizes equal the base.
- "borrow a column from the field": the field goes to 6rem, and Navigate and its hint start further left.

**3. Readings.** None of T1 to T6 or S1 to S4 changes: only a comment and a document changed.

**4. Checks.** verify-cites exit 0; verify-quotes exit 0.

**5. The two timing classes.** Calculated from filed boxes, not measured. Neither Recover nor Discard asks "are you sure" (Recover asks only while an export is running). Each needs a press in the instant a request ends.

**Class 1, Cancel in the recovery list.** The user has pressed Recover on the first of two unsaved sessions, with no file open before, and presses Cancel just as that Recover finishes; the second session's Recover is pressed instead, its data replaces the first's on the map, and the first session's changes are lost for good once the app is closed, because they are not offered again.
- *At the base:* the same press did harm of another kind. At 260 px it met the second session's Discard, which deletes that session's changes at once.
- *Weighed:* one session's changes are lost either way, the first's now, the second's before. The new press can still be cancelled while it runs; a Discard cannot. But the pressed strip is 16 px high (13 before), and its upper 8 px did nothing at the base. At 200 px it is still mostly Discard, on a smaller strip (12 px, was 21).

**Class 2, a button in the start's list while a file is being opened.** It has two cases, and my gate report did not say that the second one loses data.

- **(a) Aimed at Discard.** The user opens a file with none open before, and presses Discard on an old session just as the open finishes (within 200 ms); that session's Recover is pressed instead, so its data replaces the file just opened, and nothing is lost for good: the file can be opened again and the recovered changes are on the map.
  - *At the base:* no harm. The press met the Discard that was meant.
- **(b) Aimed at the second session's Recover, where the opened file brings the identity line.** The user presses Recover on the second session at that same instant; in a strip 6 px high the first session's Discard is pressed instead, and the first session's changes are deleted for good.
  - *At the base:* this press met nothing, so this loss is new.
  - *Weighed:* the base had the same kind of harm in a neighbouring case, now gone. With "Opening…" shown and no identity line, an aim at Recover met the same session's Discard over 10 px, at 200 and 260 px; now it meets none. With Save project standing before and no identity line, an aim at Recover meets Discard over 21 px at base and head alike.

**Weight.** Case (b) is the one to record first: a small strip, but a deletion without a question. It does not block, because it needs a press timed inside one request. All three cases belong in the open node on a click above the recovery list, with a tester's box reading owed. The lasting cure is there too: the list must not move under a press, or Discard must ask.

REPORT PATH: state/consults/gates/2026-12-30-the-hint-line-and-save-project-second-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
