A SECOND CLICK AFTER DISCARD ON THE RECOVERY LIST: Discard asks nothing before it removes a record, and nothing brings the record back; a second click while the first is under way does nothing; a second click right after it can remove the next record. Read in the code, not run.

By the custodian, 2026-12-28, as ADV-2026-12-28-16 item 2 orders it. No app was started and no test was run for this page. Files of main at 47bc22f073c652e1ebfb1de013283708ba53e972.

**What stands under the pointer** is measured, not read: in the first preview of Layers, at the base and at both panel widths, after Discard of the first of two entries the Discard of the other entry has exactly the pressed button's box (x 40, y 397.8, 161.2 x 21 at 260 px; x 40, y 461.8, 160 x 36 at 200 px).

**Does Discard ask first? No.**
- The button's click goes straight to `discard(entry)` in `frontends/shell/src/project/RecoveryOffer.tsx`, and that function calls the kernel's `discard_recoverable` at once. There is no question, no second step and no undo in either.
- The kernel (`discard_recoverable` in `kernel/src/recovery.rs`) deletes the record's two files and then its folder. For a saved project's record it deletes the matching unsaved records too. It keeps no copy.
- What is lost is the kept filter and style changes of that session (item 43 of `KNOWN-LIMITATIONS.md`). The data file is not touched.

**What does a second click do?**
1. **While the first Discard is under way: nothing.** `discard` sets `busy` before it calls the kernel, and every Recover and Discard of the list is switched off while `busy` stands.
2. **From the moment the first has ended: it discards the next record.** The two changes, `busy` off and the entry gone, are made one right after the other with no wait between them. React 18, which the shell uses, puts such changes on the screen together. So the first picture without the first entry already has the next entry's Discard switched on, in the same place.
3. **There is no pause and no check between the two.** Nothing in the code asks how long ago the last click was, or whether the pointer has moved.

**Can a double click do it?** By the code, yes, if the kernel answers before the second click of the pair. How long it takes to answer was not measured. The work is the removal of two small files, so an answer inside a double click is likely, but no run has shown it.

**By keyboard** the same does not follow from the code: the pressed button leaves the page with its entry, and nothing moves the focus to the next Discard. Not tried.

**Recover, for comparison.** At a start, Recover opens the session's file, and the buttons are off until that has ended. A second click right after it, on the next entry's Recover, would open the next session's file in its place. The app asks before that only while an export runs (`confirmOpen` in `frontends/shell/src/App.tsx`). What then becomes of the changes just recovered was not read. Which control stands at that point after Recover is preview 2's to measure.

**No test has it.** One test of `RecoveryOffer.test.tsx` presses the first Discard of two entries and sees that the first alone is discarded and one entry is left. None presses a second time.

**Roads to a cure, for the advisor to choose from; none is built:**
- **a.** After a Discard the list stays switched off until the pointer has moved, or for a short fixed time. No layout changes.
- **b.** The line of a discarded entry stays in its place, without buttons, until the list is next asked for. The buttons below never move. It needs one new sentence on the screen.
- **c.** Discard asks once before it removes. It is the surest and costs a click every time. It needs new words, and it changes how the offer works, so I would not take it without the human's word.

I would take **b**: it also answers the same matter for Recover, and it needs no time limit that someone would have to choose.

REPORT PATH: state/consults/2026-12-28-a-second-click-after-discard-on-the-recovery-list-custodian-reading.md

---

*Filed by the custodian on 2026-12-28, ledger 1228m, whole (sha256 of the text above (4036 bytes, sha256 389d0d080f6db1cc495c1d47a68b874d32b333874d2962a84ff279bee7b79dc1)).*
