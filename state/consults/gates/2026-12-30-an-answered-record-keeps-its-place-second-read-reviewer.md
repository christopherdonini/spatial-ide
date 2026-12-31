VERDICT: PASS WITH NOTES — the recovery list's comments at 88688eb45, reviewer: F1 answered yes; D1's shorter words true no: "a second copy", in one case outside ordinary use; D2's sources right yes; code same yes; lines 260 of 260; blocking findings 0

cut/an-answered-record-keeps-its-place @ 88688eb454b4a4f03d4cba2a318cda44c2148736

**1. The commit.** `git diff a107b9948..HEAD`: RecoveryOffer.tsx alone, 6 added, 4 removed, all comment lines. My run of no-code-change.mjs on the two versions: `10172 10172 CODE-SAME`, exit 0. `cmp` finds all three places equal to words.txt.

**2. F1: answered whole.** The bullet is my replacement, word for word. The false guarantee is gone and its limits are named.

**3. D2: right for all 13 strings.** I took each string out of the file and searched the three rulings for its fixed text.
- The two new sentences stand whole in ADV-2026-12-28-19 alone (A item 2).
- Cancel stands whole in ADV-2026-11-28-17, item 3, and not in ADV-2026-11-23-39.
- The other ten stand in ADV-2026-11-23-39, item 1, which gives them without the placeholder mark.

**4. D1, clause by clause** (code read, not run).
- **"the steps the kernel kept for this entry": true.** `judge` and `read_kept_intents` use only the lines the reader accepted.
- **"of a history damaged in its middle, the steps before the damage alone": true of what the entry offers and Recover gives back.** `recover_bytes` stops at the first failing line and `cut` removes the rest. The shortening lost the architect's "gives back". Discard removes the whole history file, later steps included, and the words no longer show that.
- **"a second copy": true after a reload in the same run, not always.** The lost condition is "listed after a reload of the page". If the save's removal fails and the app then ends normally, `end_session` removes the project's record but not the leftover folder. A later start finds no twin and lists it. It is then the only step record left, though the save wrote those changes to the project file.
- **"Discard removes that copy alone": true.** `discard_recoverable` searches for twins only for a project's record.

**N1, Documentation, does not block.** It needs a failed file removal, so ordinary use does not reach it. It is not the human's wording. For the later light batch, not for this head:
- Old: `the steps before the damage alone; of a folder that a save failed to remove, a second copy, and Discard removes that copy alone.`
- New: `Recover gives back the steps before the damage alone; a folder that a save failed to remove holds a copy of steps the save moved, and Discard removes that copy alone.`
- Clauses: `cut`; `adopt_project`, which copies the lines under the project; `discard_recoverable`.

**5. Anything else made untrue: nothing by this commit.**

**N2, Documentation, does not block, older than this commit.** The head comment says that every string was "copied by script". By the worker's report, the two new sentences were typed into its edit script and compared byte for byte. The bytes are right; only the account of how they came there is not. Same batch.

**6. Size.** Against 822beb6e7: recover.mjs 120+6, RecoveryOffer.test.tsx 85+3, RecoveryOffer.tsx 33+13. That is 260 of 260, three files.

**State:** I changed nothing in the checkout; porcelain empty, read 2026-12-30T17:30:43Z. I ran no test and did not read this head's CI. My string list is strings.txt in D:/wt-data/dsc-build-1230/gate/r. Nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-30-an-answered-record-keeps-its-place-second-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
