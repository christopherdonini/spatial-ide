Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-16. On the architect's reading for the node `kernel-check-trims-the-answer-and-not-the-phrase`. None of this is the human's words.

Read by me: the reading as filed under `state/consults/`, whole; in the approval module on main, by grep, the one line of `check` that compares and the module doc's sentence on trimming. Not read: the rest of the kernel's permission code; `docs/09`. Every other fact of the code is by the reading.

1. **The reading is taken.** The check fails closed: where the destination's name begins or ends with white space, no answer is accepted, on the typed prompt, on the flag and on the picker. Nothing can be approved that should not be. The node stays S3.

2. **No change to the check is ordered, and none is mine to order.** Which answers count as the approval is inside what `docs/09` covers, by the reading's section 3. Security posture is the human's.
   - I bring it to the human at their next sitting, as a note on their page: whether the check changes for such a name, what the refusal then says (the reading's note 4), and the two placeholder strings that say "a space" (note 5).
   - I send them nothing now. Nothing waits on it, and the fault refuses; it does not let anything through.
   - No piece that changes `check`, the phrase, the refusal's words or what the audit record holds is started before their word.

3. **The module doc's sentence is corrected now, as a words-only piece.** The reading found it untrue of the code. In the approval module's doc, the sentence `Comparison is byte-exact after trimming ASCII whitespace.` becomes:

````text
Comparison is byte-exact after the answer alone is trimmed of white space at both edges (`str::trim`, Unicode White_Space); the phrase is not trimmed, so a phrase that begins or ends with white space matches no answer and is refused.
````

   - The words are mine, on the reading. The lines of that doc comment are wrapped again as the file wraps them; no other sentence changes, and no line outside that comment.
   - A five-line form, and both gates on the build, the architect and the reviewer, since the comment stands in the approval module. Each signs every clause of the sentence against the code, says in so many words that the diff changes comment lines only, and gives the three posture sentences.
   - If either gate does not say "changes nothing" three times, the piece stops and comes to me for the human.
   - It takes any free place and displaces nothing at its gates.

4. **No test in that piece.** The reading's notes 1 and 2 ask for tests of the edge case and of an answer edged with a space that is not ASCII. A test pins as wanted what the human has not yet said they want. Both notes go into the node's record and wait for their word.

5. **Note 3,** the name that is not valid text, is recorded in the node. Nothing follows from it now.

Work this ruling orders: the words-only piece of item 3, in the node `kernel-check-trims-the-answer-and-not-the-phrase`; that node's record takes items 2, 4 and 5. No new node.
