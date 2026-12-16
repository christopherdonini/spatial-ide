Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-16. On the replacement words for the status module's second "Declared gap" line, as ADV-2026-12-16-30 item 3 left them. None of this is the human's words.

Read by me: the architect's redraft as filed under `state/drafts/` (55951 bytes, sha256 19f5013ebf010568b1e108743fb08f3c36554d263414880711694be92d78cd5d, equal to your figures), in these parts: its first lines, its section on the three cases, its section on the new open points with the replacement words and their clause check, and its ceiling by section; the line the words replace, in the status module on main. Not read: the form inside the redraft; its other sections. The form gates read those.

1. **The words are taken as the architect proposes them.** The second "Declared gap" line of the status module's doc comment becomes this one line, byte-copied by script from this file:

````text
 * Declared gap (ADV-2026-12-12-13 items 2 and 4; narrowed by E-1's fix, ADV-2026-12-16-23 item 2): after a camera change that brings the view back within the render budget while an Apply's, Clear's or refill's first look is still streaming, and whose plan leaves no tile to fetch, the over-budget sentence, its clause "to stay within the render budget" among the rest, stays up until the session next sends a status: `handleViewportChange` sends `candidate-fill-progress` at that change only when its plan leaves tiles tracked, and `emitResidencyStatus` sends nothing within budget while that look runs. Its behaviour goes to the node over-budget-sentence-stays-up-through-a-fill.
````

   - It is 681 bytes without a final newline, sha256 6176da0c68434389af1aa677fd1f9995c9a6797fbbd8ebdb823fb86b65c2ec97. It replaces the line of 461 bytes, sha256 63061c1d5150f93906015985e7e662d35252b3d03c165e63cbe9bb49df7ea98a, which stands once in that file on main. No other line of the module changes.
   - They are the architect's words, checked by it clause by clause against the fix as the form has it. The build reviewer signs each clause against the built code; a clause it cannot sign comes to me with its words before any correction is committed.

2. **The three cases are taken as the redraft has them.** A is carried by the fix; B is no gap; C is left. The node `over-budget-sentence-stays-up-through-a-fill` stays open and S3, with case C named in its record.

3. **The form is committed now,** with ADV-2026-12-16-30 items 1 and 2 and this ruling entered in its body by the architect: the status module named among the files with its one comment line, the refusal test file with SR-A3's one assertion, the block-on-sight line of ADV-2026-12-16-30 item 2, and the ceiling, which is the redraft's 360 lines over 3 files plus 2 for the module, 362 over 4 files. Entering them is words in place, not a new draft for me; the architect's first line says that nothing else changed. If entering them opens a point, it comes to me before the commit. Then the form gates.

Work this ruling orders: the form's commit and its form gates, in E-1's fix node. No new node.
