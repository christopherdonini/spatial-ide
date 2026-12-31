# The advisor's draft ADV-2026-12-28-13, for the human's approval, not the human's words: the covering piece, six things to accept before it merges

*Filed by the custodian with the message that approves it, `state/directives/2026-12-30-the-humans-message-adv-2026-12-28-13-approved.md`; it is in force from that message. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 4887 bytes, sha256 7a0ca4204654d1e7ce41774aa7c8e9e431c7c1b0f213915c9d95ba89bbf5fa94).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-28. ADV-2026-12-28-13. On the covering piece (pull request 474): features whose stored bounding box is missing or broken are now loaded and drawn, and the status line counts the rows that could not be read. The advisor drafted this; it is mine once I approve it.

Both gates passed the piece with nothing blocking. Its form asks that I see six things before it merges. I accept all six as they are built, and the piece may merge once the advisor's check holds.

1. **The status line.** My sentences keep their words. One or two new sentences can follow them: the count, "<u> rows could not be read and are not drawn." (for one row, "1 row could not be read and is not drawn."), and the limit, "More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them." The six lines, each with the count:
   - "Filling has finished for this view. <n> features loaded, including any outside the view. <u> rows could not be read and are not drawn." Its first sentence stands where "Showing all features in view." would stand with no such rows.
   - "Showing <n> features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. <u> rows could not be read and are not drawn."
   - "Showing <n> features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom. <u> rows could not be read and are not drawn."
   - "Showing <n> features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas. <u> rows could not be read and are not drawn."
   - "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry. <u> rows could not be read and are not drawn."
   - "Filling has finished for this view — some areas were not loaded; pan or zoom to load them. <u> rows could not be read and are not drawn."

2. **After a Cancel that stops only the request for these rows,** the line reads "Filling stopped — showing <n> features already loaded; the rest of this view was not loaded.", though every area of the view was loaded.

3. **An exception to my rule in ADR-034,** that a row the engine does not read is refused by name or counted and the count shown, never silently dropped. The count is not shown in these cases:
   - the render budget cut the request: the fourth line above, without the count;
   - a Cancel: the line of item 2;
   - the request failed: the fifth line above, without the count, and without the cause, which is in the session log alone;
   - a pan or zoom that loads an area stops the request: no count until it has been asked again and has ended;
   - a count already shown, then a Cancel of later work: the line of item 2, until the map has come to rest after the next pan or zoom;
   - beyond the first 100,000 such rows nothing is read, so a row there is neither refused nor counted; the limit sentence stands.

   Limitation item 127 names each case. After my word the advisor appends a note to ADR-034 that records the exception.

4. **Limitation items 31 and 56 hold sentences of mine that are not true of this one request.** They stay as they are. After each, one sentence of the advisor's follows.
   - Item 31: "On `main`, the map's request of item 127 is the exception to what this item says of a stream that stops: it does not stop at a row it cannot read. It counts the row, or leaves it out without a count, and goes on."
   - Item 56: "On `main`, the map has one more stream, the request of item 127. It is asked for only while no area is loading, but for a moment after a pan or zoom has stopped it, it can still hold its connection beside three areas; the Table, an export, an area or an Apply asked for in that moment can be refused."

5. **One stop of the timed runs was met.** The form asked that none be. On the file S, from opening to the first sentence at rest, the 95th percentile with the piece was 161.0 ms above the one without it (3465.6 against 3304.6 ms); the stop was 150 ms. A further reading of sixty opens a side did not show it again (3373.8 with the piece, 3815.4 without), and without the piece the figure moved between 3304.6 and 4088.3 ms over four series. The stop stays recorded as met and nothing was tuned or run to replace it.

6. **"Once."** In ADV-2026-12-22-13 I accepted that the fix reads those rows once for the open file and filter. That holds when nothing interrupts the read. It is read again after a pan or zoom stopped it, after a Cancel, after a failure, after a cut by the render budget, and when a row it brought was lost from the map.

The new sentences come before me at my next sitting.
