VERDICT: PASS WITH NOTES - every finding of mine is closed and the design holds; one sentence of rule 2 would leave the wait standing after a refused save, and Q1 must be entered before the form is committed.

REPORT PATH: state/consults/gates/2026-12-31-another-file-can-be-chosen-while-a-project-is-on-the-map-narrow-read-reviewer.md

Reviewed: the second draft (32,500 bytes, the hash of the order), against `main @ e8e583d06` and turn 2 at `58114a101`. By reading alone. Words cure everything below; nothing needs another design.

## 1. My findings

- F1: closed. P3 and its Cancel, 2.4 rule 2 and 2.5; S5 (a). What is left of the endless wait is new, and is Q1.
- F2: closed. 2.4 rule 2 (any later open or re-link that passes the first step), block 5, S5 (b) and (c).
- F3: closed. 2.4, the bullet on the press; the class of its own; S2.
- F4: closed. 2.6 (b), the bullets on the save, on the selection and filter text, and on the earlier run's changes.
- F5: closed. 2.6 (c) and 2.7.
- F6: closed. Item 131 in 2.5 has my words as I gave them.
- F7: closed. P1 and P2, in the ruling's words.
- F8: closed. 2.1, first row, and the list of comments.
- F9: closed. 2.2 item 1.
- F10: closed. 2.3.
- F11: closed. S2 to S5 and K5.
- F12: closed. Section 7. For the ceiling see answer 6.
- F13: closed. 2.8, first row, and 2.5 on item 76.

## 2. What the author chose alone

- **The wait for the new baseline: right, but its words are not (Q1).** The need is real. `saved` only dispatches, and `workspaceRef` is written at the next render, so a pass begun as the save answers reads the old baseline and asks about saved work. But a refused save, or one that had no view to send, never calls `saved`. As written, the pass then waits for values that never come, and P3 stays. A project folder that cannot be written is enough. The same holds when the data has left the map, since the reducer ignores `view.saved` for other data. It is buildable with Q1.
- **The mark at the press by row position: right and buildable.** `rowPositionOptions` keeps the re-link, and the panel has `standing`, the folder and the data on the map to decide. Without it, Save would be on during the retry.
- **S5 (b) with a refused open: right.** An admitted one would change the data on the map, and (d)'s comparison would hide the mutation.

## 3. Rule 2, P3 and its Cancel, in every order I could make

- **The wrong file opened:** no order found. A later open that is refused, answered no or admitted has passed the first step, so the waiting run is gone. Of two re-links, the second one's file opens. A later open that is itself blocked drops nothing, and S6 tells the user so. Other data opened behind the picker is caught by the comparison.
- **A mark left on the place:** no order found. A waiting run has not taken it. A run that has taken it is freed by `settle` or by its own Cancel.
- **A save begun while the question stands, or a second save begun as the first one ends:** the next pass looks again and waits.
- **P3 left after the wait:** yes, after a refused save, as in answer 2. Q1 ends it.
- **P3 over other data:** one narrow case. A Recover from the start's list that was cancelled can still be admitted during the wait. P3 then stands until the save answers, and the re-link is dropped. Nothing is lost. It lies inside one request's round trip, so it goes in the source comment (Q4).

## 4. The tests

By reading, each mutation turns its named assertion red.

- S2: yes; the dismissed picker has its own mutation.
- S3: yes, in the second case only, as it says. Its new clause on the question has no mutation of its own, and no test covers a refused save. Q2 adds both.
- S4: yes, both. The hook's effect keeps the first render's function, so a rendered value would let the save out.
- S5: yes, (a) to (d), each for its own reason. (d) needs a picker that can be held open; the suite's picker answers at once today.
- K3: yes. `release_ended` is public, so the test can call it directly.
- K5: yes, both mutations. With a kept clone, only the last clause fails.

## 5. Item 131

Every clause is true of the code read and of this design. No new words.

- Nothing asks: `confirmOpen` knows changes and exports only.
- The offer and its exception: `standingRelink` beside `relinkOffer`.
- The save, the view and the style: `DatasetRef::linked` and `handleSaveProject`.
- The lost Colour by: `readStyleDocument`.
- The choice kept at the open, for every folder: `locations.json` is written before the reply, and is kept by identity.
- No save while the file opens: rule 3. The moment after its own Cancel is in 2.7.
- No choice for a file that cannot be opened: the engine's refusal gives none.

## 6. Two places that differ, and the counts

- I found no two changed places that contradict each other.
- The rows add up to 843, in 18 files. With the two files changed in comments alone, it is 20.
- `docs/README.md` needs no change: its row for ADR-036 carries the status line alone.
- **`look.css`:** the control works without it. But every block of the panel gets its margin and card from lists of class names there, and a new class is on none of them. So a line there is likely. Twenty files leave no room for it, so I would make the ceiling 21 (Q3). The number is the ruling's, so the advisor decides.

## 7. ADR-036, item 1

It says what the design does, no more and no less. It has the ruling's words byte for byte. Only the one reason for a refusal is lifted. A later refusal drops the call's own share, both entries hold the lock after a success, and each finds its project at a save. Where the earlier open's session has ended, there is no earlier open to keep the lock, so the sentence stays true.

## 8. Security posture

- (a) What the app exposes, docs/09: changes nothing.
- (b) How the data plane admits a consumer, ADR-019 and ADR-020: changes nothing.
- (c) What the page may call: changes nothing; one case of a call it has today gets another answer.

## The pairs

Q1 is needed. Q2 to Q4 do not block. None is the human's wording.

**Q1, section 2.4, correctness.**
OLD
```
If a save runs, it waits for it and starts the pass again, once the values that save sent can be read as the view's baseline: no question comes up for what was just saved.
```
NEW
```
If a save runs, it waits for it and starts the pass again. After a save that was written, the pass starts once the values it sent can be read as the view's baseline, so no question comes up for what was just saved. After a save that was refused or wrote nothing, or when the data of the press is no longer on the map, the pass starts at once.
```
Clause check: `saved` is called only after a reply that resolved; `save()` resolves in every case; the reducer drops `view.saved` for other data, and the pass then drops the run.

**Q2, section 4, evidence.**
OLD
```
and what was saved brings up no question | `running` is looked at only before the first question | the count of re-link calls before the release, second case: expected none |
```
NEW
```
and what was saved brings up no question. A held save that is then refused ends the wait too: P3 goes, and the question about the changes comes up | `running` is looked at only before the first question; for the saved values, the pass starts as soon as the save answers; for the refused save, the wait ends only at a new baseline | the count of re-link calls before the release, second case: expected none; for the saved values, that no question is on the screen; for the refused save, that P3 is gone |
```

**Q3, section 7, wording.**
OLD
```
**Ceiling: 1,010 lines and 20 files.**
```
NEW
```
**Ceiling: 1,010 lines and 21 files.** The 21st is `frontends/shell/src/look.css`, if the new block needs a line there.
```

**Q4, section 2.7, wording.**
OLD
```
which is asked about the new one;
```
NEW
```
which is asked about the new one; when a cancelled Recover of the start's list is admitted during the wait, P3 stands over that data until the save has answered, and the re-link is then dropped;
```

Each OLD was counted by a script and stands once.

## Not established

- Nothing was built or run. Every mutation, and React's order of render and wait, was judged by reading.
- How P1, P3 and the two buttons look at the panel's width.
- Whether the native picker lets other data be opened behind it.
- Turn 2 is unmerged; all of this holds for 58114a101 alone.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
