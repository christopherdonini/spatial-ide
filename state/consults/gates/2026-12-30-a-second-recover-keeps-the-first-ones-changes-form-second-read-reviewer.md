VERDICT: FAIL — the form of the question before a second Recover, draft 3, second read, reviewer: own findings closed 9 of 10; ruled clauses untrue 2; new sentences untrue 1; blocking findings 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

The one blocking finding is wording: two clauses of item 76's bullet. It closes by the words in answer 2, with no third read. By reading only; nothing was run. The question and the bullet in the form match ADV-2026-12-30-27 byte for byte.

**1. My findings**
- **F1, F2:** closed in section 2.4 by the ruled words, but see answer 2 for the bullet.
- **F3:** closed in section 4. **F4:** closed in section 2.2, R3, C16 and section 8 item 11.
- **F5:** closed in section 2.2 and R6. **F6:** closed in section 2.2, R1 and P3. **F7:** closed in section 6.
- **Section 3:** closed in section 2.6; every condition is kept. My "Zoom to layer", which stands below the list, was dropped: "a button above it" is one of two cases.
- **Section 5:** closed in section 2.1 and P6.
- **Section 8:** closed in part. The long file name is in. Still without a test: a withheld mark, later edits (C17), the question moving to another entry. Not blocking; one assertion each in P2, P1 and R1.

**2. The ruled words**

**The question: every clause true.**
- "The changes recovered from {file}, and any made since, are not saved in a project." The state stands until a save resolves; cleared, replaced and refused filters are covered. The lost-reply case is in section 2.6.
- "Recovering this entry replaces them, though some style values may stay": `handleAdmitted` resets the filter; `admit` keeps the style.
- "they are not offered again once the app has been closed": `end_session` removes the record, which also holds the later changes.
- "To keep them, first save a project once their data is on the map." True; it promises no save.

**The bullet: two clauses untrue in ordinary use. Blocking, wording** (the advisor's words, not the human's).

First: Recover does not ask when another file was opened after the earlier Recover (C12), nor in step 8 of B1, though the first session's changes are saved in no project.

OLD:
```
when an earlier Recover brought changes back and they, and any made since, are not saved in a project.
```
NEW:
```
when an earlier Recover brought changes back to the data that is still open, and they, and any made since, are not saved in a project.
```
Clause check: every admission ends the state, and a reload empties it. The sense does not change.

Second: changes made after a Recover are not recovered ones, yet Recover does ask about them, as the bullet's own first sentence says. The fault is in my words of the first gate.

OLD:
```
and Recover replaces changes that were made in the session and not recovered without asking.
```
NEW:
```
and in every other case such a Recover replaces changes made in the session without asking about them.
```
Clause check: with no state set, Recover runs at the press, and only `confirmOpen` can ask, about an export. "Such a Recover" is one in the start's list; a project's own list refuses it after a change. The sense does not change.

The other clauses are true, the one on the window's edge included.

**3. What draft 3 adds**
- **The rule can be built where the saver is made once.** Its `save` closure is fixed at the first render, so it must read a ref, written in the same places as the state, just before `saveProject`. It then ends the state only if it is still that object.
- **P6 is red before the change** (no question exists) and red by its mutation, in both halves.
- **One gap in the rule. Not blocking, correctness.** The folder picker is opened with no parent window, so by the code the app can be used while it stands.
  - Save is pressed for the first data, a start's entry is recovered, then the folder is chosen. The save goes out for the first data while the state is already the second's.
  - The kernel normally refuses it, since that data is closed. While an export still holds that data open, the save can succeed and end the wrong state. Comparing the dataset too closes it.

OLD:
```
and the state is still the object that stood when that save was sent.
```
NEW:
```
the save was of the state's own dataset, and the state is still the object that stood when that save was sent.
```
- **One new sentence is untrue. Not blocking, documentation; fix before the merge.** The bullet's comment says that a save that resolved for that dataset ends the state. One sent before the Recover does not (C19).

OLD:
```
handleAdmitted or a save that resolved for that dataset ends;
```
NEW:
```
handleAdmitted, or a save of that dataset that was sent after it and resolved, ends;
```
- **The ceilings:** the sums hold (475; 350 and 125).
- **C15 to C22:** true. C15 holds until the last entry is answered, which C22 says.
- **Section 2.6:** true, with the remark on "Zoom to layer".

**4. Posture**
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer: changes nothing.
- (c) What the page may call: changes nothing.

**Not established:** anything by a run; whether Windows lets the app be used while the folder picker stands; the scroll-bar case in an app; the claims on pull requests 469, 477 and 493.

The checkout is unchanged; the floor held at start and end.

REPORT PATH: state/consults/gates/2026-12-30-a-second-recover-keeps-the-first-ones-changes-form-second-read-reviewer.md

No call was refused.

---

*Filed by the custodian as it was given, unchanged.*
