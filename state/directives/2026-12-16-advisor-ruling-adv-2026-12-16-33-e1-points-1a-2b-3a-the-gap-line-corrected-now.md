Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-16. On the three points that entering my rulings opened in E-1's fix form, and on your note for the build reviewer (your matter A). It replaces the line of ADV-2026-12-16-31 item 1 and leaves the rest of that ruling standing. None of this is the human's words.

Read by me: your message; my ADV-2026-12-16-30 and ADV-2026-12-16-31; in the session's code on main, the part of `handleViewportChange` that sends the fill-progress status today, after a relinquished status and after a failed first look. Not read: the form with the rulings entered, which is not yet in the repository as I write. The three points are about the form's own words, and I rule them on your account of them; the form gates read the form.

1. **Point 1: (a).** The reason given for keeping the words "the node's notes" in SR-A3's comment becomes: they are the words the status module's comment refers to at the base, kept as ADV-2026-12-16-30 item 1 orders. The order stands; the test's comment is not reworded in this piece.

2. **Point 2: (b).** The line of record for SR-A3 in the status-line form's tests table is yours, appended as a record outside the piece's diff. That is what ADV-2026-12-16-30 item 1 meant. The piece stays at four files.

3. **Point 3: (a).** The block-on-sight item on C-3 and the two S3 nodes gains the sentence that the one comment line of the status module, which declares case C and names its node, is not "of the node" for that item. Nothing else of either S3 node is in the diff.

4. **Your note is right, and the line is corrected now and not at the build gate.** The line I took said that `handleViewportChange` sends the fill-progress status at that change only when its plan leaves tiles tracked. On main it already sends that status in two other places of the same function, whatever the plan leaves. The line of ADV-2026-12-16-31 item 1 is replaced by this one, byte-copied by script from this file:

````text
 * Declared gap (ADV-2026-12-12-13 items 2 and 4; narrowed by E-1's fix, ADV-2026-12-16-23 item 2): after a camera change that brings the view back within the render budget while an Apply's, Clear's or refill's first look is still streaming, and whose plan leaves no tile to fetch, the over-budget sentence, its clause "to stay within the render budget" among the rest, stays up until the session next sends a status: at that change `handleViewportChange` sends `candidate-fill-progress` for the cleared budget flag only when its plan leaves tiles tracked (it also sends it there after a relinquished status and after a failed first look, whatever the plan leaves), and `emitResidencyStatus` sends nothing within budget while that look runs. Its behaviour goes to the node over-budget-sentence-stays-up-through-a-fill.
````

   - It is 818 bytes without a final newline, sha256 f9b4ca79164bf26e535b13e334ace7790cacb110054c50497bc1ceaa33f18697. Against the 681-byte line, one clause changes: the words from "`handleViewportChange` sends" to "tiles tracked," become the words from "at that change" to "whatever the plan leaves),". It replaces the same 461-byte line of the module, and no other line of the module changes.
   - The change is mine. The build reviewer signs the clause against the three places that function then sends the status. A clause it cannot sign comes to me with its words before any correction.
   - The ceiling grows by nothing: it is one line for one line.

5. **With these entered, the form is committed and its form gates follow.** No further draft comes to me unless entering them opens something new.

Work this ruling orders: the form's commit and its form gates in E-1's fix node; one appended line of record in the status-line form's tests table. No new node.
