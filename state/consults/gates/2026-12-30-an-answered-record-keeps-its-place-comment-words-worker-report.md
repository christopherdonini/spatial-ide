THE RECOVERY LIST'S COMMENTS at 88688eb45: places changed 3 of 3; clauses true of the code yes; code same with comments out yes; lines 260 of 260; typecheck 0; the test file 16 of 16.

**Clauses and the code they rest on**
- Sources: the two sentences are found in ADV-2026-12-28-19 alone, Cancel in ADV-2026-11-28-17 (also in `CANCEL_LABEL`'s comment), the other strings in ADV-2026-11-23-39 (Recover and Discard under its R-S3).
- Words, least height, no button, one sentence: the entry's `li` in RecoveryOffer.tsx keeps `entry.text`, takes `minHeight` from the height read at the press, and renders the two buttons only while `answered` is unset.
- At one width the answer moves no entry below up: that least height.
- Above, below and the scroll bar can still move a button: nothing in the file holds them.
- Answered entries leave: `answer` empties the entries once every one is answered; each unanswered entry has a Discard.
- Damaged in its middle: in kernel/src, the reader in session_history.rs returns at the first failing line with the lines before it; `judge` in recovery.rs still offers it if a step is kept; `recover_session` cuts to those lines.
- A folder a save failed to remove: `adopt_project` copies the lines under the project and ignores a failed removal; `discard_recoverable` searches for twins only for a project's record, so it removes that copy alone.
These are read in the code, not run.

**One remark, not a stop:** "copied by script" is an old clause that now also covers the two new sentences. I wrote them into my edit script and compared them with the form byte for byte; no script copied them from the ruling.

**Checks:** no-code-change printed `10172 10172 CODE-SAME`, exit 0; before.tsx matched the head's file; floor.sh exit 0; typecheck exit 0; RecoveryOffer.test.tsx `Tests 16 passed (16)`. The diff holds comment lines only.

**Numstat against 822beb6e7:** recover.mjs 120+6, RecoveryOffer.test.tsx 85+3, RecoveryOffer.tsx 33+13.

**Commit:** 88688eb45 on a107b9948, signed with -s, not published. `git status --porcelain` empty. Nothing of mine runs.

**Departures:** none.

REPORT PATH: state/consults/gates/2026-12-30-an-answered-record-keeps-its-place-comment-words-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
