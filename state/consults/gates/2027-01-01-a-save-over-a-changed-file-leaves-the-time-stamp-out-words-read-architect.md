VERDICT: BLOCK - the changed-file save, the commit of words: the finding closed yes; blocking findings 1, of them wording alone 1

Reviewed: the branch of pull request 553 @ dcfe5ea7b168d7f61029614d376f18ffb1146d90, parent 44bd6892. By reading only.

REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-words-read-architect.md

**In short.** The protocol sentences and row AS1 are right. What blocks is one clause of the new limitation, item 135: it is untrue for a project that holds only a filter, or only a Colour by. It errs to the harmless side, promising the line once more where it does not come, and no change passes unsaid. Under AUTONOMY section 31 an untrue clause that ordinary use reaches still blocks. The words are the reviewer's, ruled by the advisor, not the human's.

## The six answers

1. **Your pair.** It stands in both places as I gave it: the "Every save" bullet of 11.3 and the dated note in section 8.
   - Both sentences are now true. `StepRecorder::reopened` alone sets the two marks, and its one product caller is `Projects::open_project`. `recover_session` at a start goes through `adopt_new`, sets no mark, and is no longer covered by the words.
   - The phrase without the command stands nowhere else in SKP-V0.md, nor in another document this piece changes.
   - The note's heading still speaks of an open over a changed file. It is a title and its body now gives the scope: a remark, no finding.

2. **Row AS1.** True, clause by clause.
   - Neither panned nor zoomed by the press: the handler only queues steps.
   - Strip gets shorter: 128 to 66 px in the report. At the smaller size this is inferred from the boxes measured there.
   - Picture can shift up a little: about 31 px in the reviewer's reading of P1 and P5.
   - Button out of sight: so measured in the strip at both sizes, and in Problems at the larger.
   - A person can follow the row at both sizes. At the smaller one Problems was not measured, and the row's "if" covers that.

3. **The new limitation, item 135.**
   - Title, and the two sentences on the strip and on Problems: true by the tester's measurements and P1 to P3.
   - When a save leaves the time stamp out: **untrue in one ordinary case, F1.**
   - Comes again as item 132 says: true where the time was left out.
   - Export: true. `PublishControls` shows the line while `coloursUnanswered` is set and disables nothing for it.
   - Source comment: true. Both window sizes, the development build, `leaves_time_out` and `PublishControls` are as it says. The two reports it names are on main, not yet on the branch.
   - Place: directly after item 132 and its comment, with its own line at column 0. 135 is free here and on the main I was given, which ends at 134.
   - Item 132 stays true beside it.

4. **Nothing else changed.** The diff holds 7 added and 3 removed lines in three files: the two protocol lines, row AS1, and item 135 with its comment, its column-0 line and a blank line. No code, test or code comment.

5. **My finding is closed:** yes. F1 of my build gate is closed in both places.

6. **Posture, for this commit.**
   - docs/09: changes nothing; the file is not touched.
   - How the data plane admits a consumer: changes nothing; only words changed.
   - What the page may call: changes nothing; the protocol text now names the right command and adds none.

## Findings

**F1. Correctness, wording alone, BLOCKS.** `KNOWN-LIMITATIONS.md`, item 135, the sentence on when a save leaves the time stamp out.
- What it says: the time stamp is left out as long as you have not changed or cleared both the filter and the Colour by.
- What the code does: `leaves_time_out` counts a part only if the saved workspace holds it. Take a project with a filter and no Colour by. You change the filter and save. You have not changed both, so by the item the time stamp is left out and the line returns. The code writes the time and the line does not come. The same holds with a Colour by alone.
- Proof: test K2 in `kernel/tests/project_reopen.rs` is this case: a filter, no match, and after the recorded filter step the time is written again.
- The reviewer tried "both" against either part *in force*; those two words did not reach the sentence.
- The reference to item 132 softens it, but I did not let such a reference save my first finding either.

OLD (stands once):
````text
As long as you have neither pressed it nor changed or cleared both the filter and the Colour by, a save
````
NEW:
````text
As long as a filter or a Colour by that the project was opened with is still set and you have not answered for it, with the button or by setting or changing it, a save
````
Clauses checked:
- "still set": the two arguments of `leaves_time_out`, taken from the workspace being saved. A cleared part drops out.
- "or": either part is enough (K3, K4).
- "with the button": its steps go through `record_step`.
- "by setting or changing it": `commitFilterChange` records one whole filter step, also for the same filter applied again; a new match is a `fillColor` step.
- What counts as a change of a card, and that an answer must be kept, is in item 132, which the sentence still names.

With it, the source comment's "whole" is no longer so.

OLD (stands once):
````text
build-gate-reviewer.md, whole, ruled in
````
NEW:
````text
build-gate-reviewer.md, with one clause worded anew after the architect's read of these words, ruled in
````

## To the advisor

The human's item 5 of ADV-2027-01-01-39 says that a gate without a pass stops the piece and returns it to them. AUTONOMY section 31 would otherwise let the worker enter both pairs with no new gate. Which of the two applies is not mine to say. Item 135 was added by ADV-2027-01-01-50 and is no part of what I first blocked: the rest of the commit stands without it.

## What I did not establish

- I ran nothing. That item 135 equals the reviewer's paragraph to the byte is the worker's script; by eye they are the same.
- The runs of ADV-2027-01-01-50 item 4 (clippy, and E-UNANSWERED under K1's mutation): no result lay in my places, and this read does not rest on them.
- Problems at the smaller window size: not measured by anyone.
- I needed no place beyond those named.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
