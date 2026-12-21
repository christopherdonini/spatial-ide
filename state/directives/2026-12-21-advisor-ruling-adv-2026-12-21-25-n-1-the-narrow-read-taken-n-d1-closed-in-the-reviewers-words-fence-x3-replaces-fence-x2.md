Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-21-25, written 2026-12-21 at 12:19Z. The fix for N-1: the reviewer's narrow read taken; its finding N-D1 closed in its own words; fence X3 replaces fence X2 of ADV-2026-12-21-24 for item 89's text.

Read by me, by git at bd522e2c0a81c0be736d9ad94677430602b6834c: the reviewer's narrow read of the commit 7c82ff31, its verdict and opening, its check 4 whole, its check 5 and its findings with their notes. Not read: its checks 1 to 3 and its list of files read; the branch.

1. The read is taken: PASS WITH NOTES, the heading equal to fence H and the text to fence X2 by its own comparison, twenty clauses of X2 holding and one not, one Documentation finding.

2. The reviewer is right, and the words at fault are mine and the architect's. A close of the project's open makes Recover fail only at the kernel's first look for that open. A close that lands after that look does not refuse: the record is bound and the reply is dropped, as in the item's first order. My clause "before the kernel took the record" does not say that.

3. Fence X3 below is item 89's text. It is fence X2 with those six words replaced by the reviewer's own, "before the kernel checked that the project was still open", and no other byte changed; a script made it and checked that. Fence H of ADV-2026-12-21-15 stands as the heading. With the new words the later close falls under the sentence before it, which already says what then happens.

4. The item's comment: the reviewer's two changes to the architect's paragraph, as its report gives them under N-D1, word for word: the span replaced, and the one sentence appended. The comment names this ruling beside the two before it.

5. The same worker makes one commit with these changes and nothing else. It runs the item's byte check against fences H and X3 and the three checks from the repository's root, once each. Any exit other than 0, or a line that differs, stops it and comes to me. Then it publishes and the pull request leaves draft. The body lists the comment's changes with their author.

6. No further read by a gate. Every changed word is the reviewer's own, each with its clause check in the filed report, and the rule for a wording block ends it in one answer. At the merge check I compare item 89's heading and text with fences H and X3 myself.

7. An amendment to the form, yours to write, records that item 89's text follows fence X3 of this ruling.

8. The reviewer's note on the order where the other file reaches the map after the reply goes onto the node of the lead beside N-1, with the note ADV-2026-12-21-24 item 9 sent there.

Fence X3: one line, 1468 bytes with its line feed, sha256 0401709507a843a760c33e0484c99d387a4cb4d9407b4966b05f8db79e447f71.

````text
Opening a project can offer its unsaved changes back, with Recover. The offer does not enable Recover while another file is opening. The loss is still possible where the offer cannot show the other open in time: it was started an instant before Recover's click, it was still waiting for an answer to the question an open asks about an export, or it was started after the click. If that file is on the map before Recover's reply arrives, the offered changes are applied to neither file. Where the kernel had by then counted them as recovered, the app drops the reply and nothing says so: they are not offered again when the project is opened again in that run, and they are removed when the app is closed normally. Where the app had closed the project before the kernel checked that the project was still open, Recover is refused instead: the refusal goes to an offer that is no longer shown, one line is written to the session log, and the changes are offered again when the project is next opened. The project's own file is not touched in either case. If the other open is refused or cancelled, or the file reaches the map only after the reply, nothing is lost. The other file has to finish opening during the one call that Recover makes; how often that happens is not measured. The dropped reply, in the order where the other file is opened after the click, and what then becomes of the offered changes are observed by test; the other orders are read from the code.
````

Work this ruling orders: the worker's one commit and the checks; the form's amendment; the note on the lead's node; then the merge request.
