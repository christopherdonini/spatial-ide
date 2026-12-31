VERDICT: PASS WITH NOTES — an open over changes in no project asks first, second read, architect: own findings closed 2 of 2; reviewer's findings taken rightly 4 of 4; new faults brought in 4; blocking turn 1 0, turn 2 0; notes on words 2; posture (a) nothing (b) nothing (c) nothing
Reviewed: main @ a711ade4a9600e4394c14fdf2d61250266b058d8, form-3.md (sha256 begins b2ba2888, as ordered, not recomputed). All by reading; nothing was run or changed.

## 1. My two findings

- **F1, the carried style value: closed.** Case 14 and its ruling (2.3), L10 (2.7), C12 (3), S10 and S7 (2.6), the falsification sentence (5), item 9 of section 8. The behaviour rests on Q1 case 14 and Q3.
- **F2, the place held by a side: closed.** Steps 1 and 4 (2.4), the run as holder (2.5), W13, C13, Q12, Q15, Q16, stop 8, item 6 of section 8. One test of it needs a word more: N3 below.
- **Counts:** both sums (780; 1,490), both file counts (17; 33, nine shared) and the total of 41 are right as declared. N4 adds one file.

## 2. The notes and the reviewer's findings

- **Mine:** N1, N2, N4 to N9 are taken rightly. N3 is settled, and S10 says it.
- **Reviewer's F1** (a question that follows an answer): right. Same end, at least the same height, buttons off until the pointer has left the pressed spot; C14, Q14, E8.
- **F4** (a real press on Open): right. `takeSlot` serves a slot only in an instrumented build.
- **F5** (the answer counts for its values): right, Q8's second case.
- **F6** (the list's side untested): right. `openPlace.ts` makes it testable; Q12, Q16, Q17.

## 3. What draft 2 brought in, against the code

**The token of a run:**
- **Two pickers:** the second return is dropped at step 1. Right.
- **Re-link, "copy", "same", a refused form sent again:** each is a new run and asks anew. Right. One gap: N2.
- **Cancel:** frees by key. `openCancelKey` gives the run's own key on both sides. Right.
- **Late settle:** frees nothing of a later run. Right.
- **A failure without a type:** the `finally` frees the place. That side's buttons stay off, as today.
- **Unmount:** App holds the place and the `finally` is in `runAdmitPath`, so it is freed whatever is mounted. Right.
- **Key made before `confirmOpen`:** no test on main that I found forbids it; UB13 does not look at the key.

**The id of a question:**
- **A second press on another control:** a new id, so side, focus and buttons anew (P5). Right.
- **A key press:** forgets the last press, and ends an answered block or enables a following question. A second Enter meets the block. Right.
- **An export that ends while its question stands:** the question stays, and "go on" gives the late-cancel statement as today. If it ends while the changes question stands, step 3 finds none. Right.

**Notes, none blocking:**

- **N1, correctness, missing case, turn 1.** Draft 1 said what happens when the user closes Layers while a question stands. Draft 3 has lost it. The block is no longer inside the aside, and the closed column is 0 px wide (`layoutState.ts`), so a build could leave it hanging over the map. Stop 3 would catch that. *Change:* put back in 2.1, row "Layers closed": "If the user closes Layers while a question or S6 stands, it is hidden with the panel and comes back with it." Say also whether S6 opens Layers.
- **N2, correctness, turn 2.** A dismissed re-link picker sets the panel's state to idle without looking (`handleRelink`). If an open began while that picker stood, its Cancel button disappears. On main that is all. With the place, the start's Recover also stays disabled until that open settles, so "Cancel frees it" fails there. No change is lost, and it needs a window that takes input under a picker. *Change:* one sentence in 2.5: a dismissed re-link picker sets nothing while a run holds the place or has not settled.
- **N3, evidence, turn 2.** Q15 names as its proof that the start's Recover stays disabled. Under its mutation the second run takes the place over, the first run's token no longer matches, and Recover may stay disabled all the same. *Change:* Q15 also asserts that one open reached the host and that S6 shows.
- **N4, documentation, turn 1.** A comment in `console/surfaceRegistry.ts` says "Open's own pick (handlePick) has no slot." The new slot makes it untrue. *Change:* add the file to turn 1's table with 2 lines: 18 files, sum 782, and ten files shared.

## 4. The ways left open

The table is whole: I found no eleventh way. I looked again at the identity declaration, a project whose style cannot be read, a hidden fill colour, a refused open after "Open anyway", and a project's Recover.
A user can read L1 to L5, L7, L8 and L10 in S10, and L6's loss in item 89. L9 is in a source comment, rightly under AUTONOMY section 31.
Turn 1 is still whole when merged alone. It cures the export's question, claims nothing about changes, and has no part that waits for turn 2.

## 5. The words

**W1, S1, first sentence: the case the ruling asks about exists.** The question does not block the window. A user can save the project while it stands, by the Save control or the command bar. When the save resolves, the view equals the project, and the app knows it. "may hold changes that are not saved in a project" is then untrue as of that moment. Setting an edit back by hand does the same. Draft 2's sentence stays true. The row "a resolved save" in 2.4 says the words hold, which is so only with draft 2's sentence.

```text
OLD: The filter or the style of the data on the map may hold changes that are not saved in a project.
NEW: When this question came up, the filter or the style of the data on the map could hold changes that are not saved in a project.
```
Check: "came up", "could": the comparison at that moment, also for `null` and a lost reply. The rest of S1 stands: "gone", `admit`; no Undo, `viewTransitions.ts`; "stay unless", the two handlers; "while the file is still open", a save needs the session.

**W2, S7.** Item 76 also speaks of a project's own Recover. That one does not ask: after a change it is refused.

```text
OLD: Recover asks first when the data on the map may hold changes that are not saved in a project (item N says when it does not).
NEW: Recover at a start asks first when the data on the map may hold changes that are not saved in a project (item N says when it does not).
```
Check: `recover` in `RecoveryOffer.tsx` calls `runAdmitPath` only without a project's dataset; item 76's fourth bullet has the refusal.

S2 to S6, S8, S9 and S10 are true, clause by clause, of the behaviour that the form describes.

## 6. Posture, the same for turn 1 and turn 2

- (a) docs/09: changes nothing. The new slot is filled only in an instrumented build.
- (b) Admission to the data plane (ADR-019, ADR-020): changes nothing.
- (c) What the page may call: changes nothing.

## 7. What a build could still get wrong, worst first

1. **A following question that is live for one frame, or whose buttons lie elsewhere.** E8's second click could then meet text, and its mutation stay green. Let E8 also read, straight after the first click, that both buttons are off and that the block lies under the pointer.
2. **The place is freed but the buttons do not follow.** The place is an object and the disabling is React state. Q16 looks at the key only, and C10 at Cancel only. Let Q11 also read that Recover is enabled after a refused open.
3. **N1:** the block over the map when Layers is closed under it.

## 8. The wait after a Cancel

The fault is real by the code: when a cancelled run settles, `runAdmitPath` returns "Open cancelled" without comparing its key with the run now shown, so it would overwrite a second run of that side.

For the advisor: "The wait changes one thing that a user can see: if a second picker of the same side was already standing when Cancel was pressed, and a file is chosen in it before the cancelled open has ended, that file is not opened and the note S6 says so, where today it would open; that side's buttons are off during the wait exactly as they are today."

## 9. The tests added for the findings

Yes, by one: Q15 can become a case of Q12 (`openPlace.test.ts`, a second run of the same side is refused; the same mutation goes red there), while Q14 with E8, Q16, Q17, P5, P6 and Q8's second case each hold a mutation or a proof that no other test holds.

## Read, and not established

- **Read:** the order; form-3.md whole; the author's five parts; ADV-2026-12-30-40; the four reports. In the checkout, again for this read: `AdmissionPanel.tsx`, `RecoveryOffer.tsx`, `workspaceState.ts`; `App.tsx`, `StudioLayout.tsx`, `viewTransitions.ts`, `surfaceRegistry.ts`, `e2e-test-surface.ts`, `styles.css`, `AdmissionPanel.test.ts`, `App.command.test.tsx` and KNOWN-LIMITATIONS (items 75, 76, 89, 113) in part.
- **Ordered reading in part only:** draft 1 was not opened again; I compared from my first read and its report. The text of draft 2's form was not compared line by line with draft 3.
- **Not established:** anything by a run; whether the window takes input under a picker; the boxes and heights in the app; that exactly six suites meet the question (the reviewer read them, I did not); that no other unit test opens over an edit.

REPORT PATH: state/consults/gates/2026-12-30-an-open-over-changes-in-no-project-asks-first-form-second-read-architect.md

No call was refused.
