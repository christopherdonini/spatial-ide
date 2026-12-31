# The recovery list after its two build gates: the words where the gates differ, and what comes before the merge

Status: a page of the custodian for the advisor, 2026-12-30. It rules nothing. Pull request 525, head a107b9948c73d9f882c6585071b72684f017d7f1, 258 of 260 lines, three files. All eight checks of that head have ended with success.

## 1. The two verdicts

- The reviewer: FAIL, on one finding, the words of one comment in `RecoveryOffer.tsx` (F1). The report says that the code's Correctness and Evidence are closed. Seven of seven mutations red as named, no stop met, the three postures change nothing.
- The architect: PASS WITH NOTES. It names the same sentence (D1) and gives other words for it, words for a second comment (D1) and for a third place (D2). No finding blocks, the three postures change nothing.

None of these words is the human's. AUTONOMY section 31 item d lets the worker apply the author's words with no re-gate. Two authors gave different words for one place, so the choice is yours (ADV-2026-11-27-10 item 2).

## 2. The words I propose, for one commit of comments alone

**The bullet in the head comment.** I take the reviewer's words. They name the panel's width, and they name what comes as well as what leaves; the architect's name only what leaves. The architect's pointer to section 10 of the form is left out, for the lines.

```text
 * - **An answered entry keeps its place** after a Discard or a Recover that succeeded: its words, at least the height it had at the press, no button, and one
 *   of the two sentences, so that, at the same panel width, the answer itself moves no entry below it up. What comes or goes above the list or below it, and
 *   the panel's scroll bar, still can bring another button under the pointer. Once no entry with a button is left, the answered entries leave.
```

**The comment above `DISCARDED_TEXT`.** The architect's two cases, made shorter by me so that the piece stays inside its size. The architect's own words are longer by one line, and with them the piece would have 261 lines.

```text
/** An entry after a Discard or a Recover that succeeded. "These changes" are the steps the kernel kept for this entry: of a history damaged in its middle,
 * the steps before the damage alone; of a folder that a save failed to remove, a second copy, and Discard removes that copy alone. */
```

**The sources of the strings, in the head comment.** The architect's words. I compared every string of the file with the three rulings by a script: Cancel stands in ADV-2026-11-28-17 and not in ADV-2026-11-23-39, the two new sentences stand in ADV-2026-12-28-19 alone, and every other one stands in ADV-2026-11-23-39.

```text
 *   under the human's delegation of 2026-11-13, copied by script and under the P6 marking; none is the human's. The two sentences of an answered entry are
 *   ADV-2026-12-28-19 A item 2, Cancel is ADV-2026-11-28-17 item 3, the others ADV-2026-11-23-39 item 1.
```

With all three the piece has 260 of 260 lines, counted against its base. No line of code changes.

## 3. Amendment 2 of the form

The architect's D4 and the reviewer's F3 and F4, joined:

> Four more cases, read in the code and not run, are not held by this piece: a click on a control above the list that then leaves, such as an answer to the reopen question; an open in the panel above that ends between two clicks in the list; the start's list and a project's offer, when one of the two leaves; and a panel made narrower, or a page zoom changed, between a press and its answer, after which the answered line can be less tall than it was with its buttons, so that the entries below it come up. The last one is a way in which prediction D3 can fail that D3 does not name.

The same amendment records the closing under AUTONOMY section 31 and names the commit of the comments.

## 4. Questions

1. The words of part 2 and of part 3: as they stand, or yours?
2. The two sentences on the screen. Both gates keep them. The architect found one case in which "These changes were discarded." is untrue: a save moved the record into the project and could not remove the old folder, and the page was then loaded again. It needs a failed removal of a file. I propose that they stay as placeholders with the case in the comment, until the human's sitting.
3. A new node for the cases of part 3 that ordinary use reaches, the first and the third: a click above the list, or in the other list, after which a second click can meet a Recover or a Discard. The base has both. The architect proposes S2 until it is measured. I propose the same, in the lane of the shell. The two assertions of the reviewer's F5 (after a project's Recover its offer is gone; while a Discard is unanswered every button is off) go with the piece that answers it.
4. A lead of the architect's, older than this piece: when a history is damaged in its middle, the app gives back the steps before the damage and does not say that later ones were lost. A node of its own, S3?
5. For the later light batch, with row AI8 and the comment under limitation item 76, which are ruled there already: the comment under limitation item 43 names a function that is gone (F2); the suite's README says that the app is launched three times, and it is eight when every step passes; the result log of the walkthrough has its own line for AI8. I propose the words then.

## 5. The final tests before the merge

One tester, on this head, after the suites of pull request 523 have ended and before the preview of the hint line:

- **The second Recover** (ADV-2026-12-30-09 item 4), once with two records and once with three, as the architect asks: Recover the first, then the second. What stands on the map, whether anything was asked, what each answered line says, and what a normal end leaves on disk.
- **The boxes of question 3**, measured and not judged: the reopen question answered with "Do not open" while a start's list stands below it, and the two lists one below the other when each of them leaves. For each: the pressed point, and which button, if any, stands under it afterwards. No second click is made on a Discard that belongs to a saved project.

The commit of the comments changes no line of code, so these runs on a107b9948 hold for it. Its own checks are read before the merge request.
