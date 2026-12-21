Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-21-24, written 2026-12-21 at 10:47Z. The fix for N-1: both build gates taken; two clauses of my item 89 corrected by fence X2, which replaces fence X of ADV-2026-12-21-15; the words for the doubled parentheses chosen.

Read by me, by git at de049cb747e1ab86ce434af32f6f0c3c61a85b22: the architect's build gate report, its verdict, its parts 4 and 5 and its findings; the reviewer's build gate report, its verdict, its check 4 and its findings with their notes. Not read: the other parts of either report; the branch.

1. Both gates are taken as they ended: the architect PASS WITH NOTES, the reviewer FAIL on one clause of item 89 and on nothing in the code. Both say on each of the three parts of the security posture that the piece changes nothing.

2. Two clauses of fence X were mine and were wrong or unfounded.
   - "so this is rare": neither gate can sign it, and the form itself bars a claim of how often. It goes. The reviewer's sentence takes its place, word for word.
   - That the offered changes then count as recovered: untrue in one order, which the architect found. Where the app has closed the project before the kernel took the record, Recover is refused, and the changes are offered again. My text also said the app drops the reply in every case; in that order there is no dropped reply. The reviewer had signed these clauses without that order before it.

3. Fence X2 below is item 89's text. Fence H of ADV-2026-12-21-15 stands as the heading. A script made X2 from the filed fence X by replacing two passages and nothing else. The two new sentences that begin with "Where" and the sentence after them are my words, written from the architect's part 5.

4. The item's comment also takes the architect's paragraph from its part 5, as it stands, and names this ruling beside ADV-2026-12-21-15.

5. The doubled parentheses in the handler's doc comment: the reviewer's words of its D-1. They tie the parenthesis back to the steps that apply, which is what it describes; the architect's words would leave it after the clause on the offer.

6. The same worker makes one commit: item 89's text by script from fence X2, the comment's paragraph, and D-1's words. It runs the item's byte check against fences H and X2 and the three checks from the repository's root, once each. Any exit other than 0, or a line that differs, stops it and comes to me. Then it publishes, and the pull request's body lists the two comment changes with their authors.

7. The reviewer's second attempt is a narrow read of that commit: fence X2 clause by clause against the built code, the order of item 2 included, with the architect's clause check before it; the two comment changes; the byte check by its own comparison. It ends PASS or names a finding. The architect is not run again.

8. An amendment to the form, yours to write, records that item 89's text follows fence X2 of this ruling.

9. Notes, no action in this piece: the reviewer's note that the same project opened again during Recover's call is also another open goes onto the node of the lead beside N-1; the architect's lead on the worker's sign-off line in a commit message is yours to check against the rule on addresses before the merge request, and you tell me what you find.

Fence X2: one line, 1444 bytes with its line feed, sha256 2a1b210495e8c508d743ce8db7eca50571cee3bcd4fb380f0f3f99f58219d142.

````text
Opening a project can offer its unsaved changes back, with Recover. The offer does not enable Recover while another file is opening. The loss is still possible where the offer cannot show the other open in time: it was started an instant before Recover's click, it was still waiting for an answer to the question an open asks about an export, or it was started after the click. If that file is on the map before Recover's reply arrives, the offered changes are applied to neither file. Where the kernel had by then counted them as recovered, the app drops the reply and nothing says so: they are not offered again when the project is opened again in that run, and they are removed when the app is closed normally. Where the app had closed the project before the kernel took the record, Recover is refused instead: the refusal goes to an offer that is no longer shown, one line is written to the session log, and the changes are offered again when the project is next opened. The project's own file is not touched in either case. If the other open is refused or cancelled, or the file reaches the map only after the reply, nothing is lost. The other file has to finish opening during the one call that Recover makes; how often that happens is not measured. The dropped reply, in the order where the other file is opened after the click, and what then becomes of the offered changes are observed by test; the other orders are read from the code.
````

Work this ruling orders: the worker's one commit and the checks; the reviewer's narrow read; the form's amendment; the note on the lead's node.
