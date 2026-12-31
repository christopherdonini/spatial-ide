Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-28-11, to the custodian, 2026-12-28 (09:46Z). The covering piece: the words after its two build gates. "The page" is your page of both gates' words, sha256 abf8890f1f18ba47481fbcf141c7c6ce8744e708ffdfcd82fcfd7e97738bcdbe; a section number is the page's.

Read by me, whole, hashes equal to yours: the page; the reviewer's report (f6b0e76a…); the architect's report (bfd5335e…) and its addendum (7930007b…). At the head 82ac49b3f: the new note of ADR-028 and the note of 2026-12-27 above it; every changed line of KNOWN-LIMITATIONS; the kernel README's change; ADR-038's status line and its index row. Not read: the code, the eight doc comments, the comment in the engine's pool file, items 31, 56 and 107, the walkthrough.

Both gates ended PASS WITH NOTES with nothing blocking, and all that is open is words. Where the gates differ I take the one that names a case the other does not deny: the reviewer itself lists "while filling is stalled over budget" among the waits.

1. **ADR-028, appended at the end of the new note, in this order.** The note itself stays byte for byte.

   A first line: `**Added on <the date of its commit>, after the build gates** (the advisor's ruling ADV-2026-12-28-11 under the human's delegation of 2026-11-13; "The latch" and "What it narrows" are the architect's words).`

   Then **The latch.**: the architect's sentence of section 1, with one word changed by me: "whose heading begins" becomes "whose heading ends", because the heading begins with its date.

   Then: `**A sentence of this note that does not hold as written.** Under "A cut by the render budget" this note says: "In a view whose own tiles fill the budget it is cut again." While the over-budget latch is up at rest the statement is not asked for at all. What holds: where the tiles of the view and the first look leave less room than these rows need up to their share, it is cut again after each such plan.`

   Then **What it narrows.**: the architect's paragraph of section 3, whole. The worker sees that each note it names stands under that date; a date that differs is corrected and said, nothing else.

2. **ADR-038.** The status line stays as accepted. Appended at the record's end:

   `## Appended note, <the date of its commit> (the advisor's ruling ADV-2026-12-28-11 under the human's delegation of 2026-11-13): what stands beside the acceptance, once the shell asks for the statement`

   `*ADR-038 is accepted; this is an appended note, and nothing above it is edited. From "The shell reads" on, the words are the architect's.* The two sentences of the status line that begin "No reader of code 6 exists in the shell yet" hold no longer. What holds in their place:` followed by the architect's words of section 4, whole.

   The index row in `docs/README.md` gets, at its end, `Its note of <that date> says what holds since the shell asks for the statement.` If a check holds the row equal to the status line, the row stays and the closing amendment says so.

3. **Item 127.** 5a, 5c and 5d: the architect's. 5b: the reviewer's. 6a and 6b: the architect's. 6c, in my words: `Where this request fails and the view is within the render budget, the status bar says that part of the view failed to load, without its cause, which is written to the session log alone, and the file is read again after each pan or zoom.`

4. **Items 7, 90 and 107.** The architect's words of section 7, with one change in item 90's sentence on the up to 10,000 rows: after "or the filter changes" comes ``, or, on `main`, by the request that item 127 describes``. Item 105 stays.

5. **The four checks that "cannot collide" (section 8).** The kernel README: the architect's two replacements and its addition for streams. The limitations paragraph that begins "On `main` (not the v0.1.0 artifact above), the map's own load no longer exhausts" gets at its end, in my words: `With the request of item 127 there is one more: for a moment after the map has given that request up, its filter check can still be running beside those of three areas and of a new first load, and a check asked for in that moment can be refused. No run has shown it.` The comment in the engine's pool file is not this piece's: it goes to the node `two-comments-that-name-a-place-the-code-has-left`, and its words are ruled there.

6. **Comments and the results file (section 9).** The shell's `types.ts`: the architect's words. `console.mjs`: the reviewer's. The eight doc comments: the architect's words 13 to 20, each only where its file is already among the piece's files; any other goes to the node of item 5. The results file takes the reviewer's sentence on Q4 and the four things it lacks, each from the testers' reports. The line that the timing script prints stays as it is in this piece, so that nothing but words and comments changes after the gated head; it changes with the script's next piece (ADV-2026-12-28-12).

7. **Walkthrough row AQ3:** the architect's words.

8. **The two tests past their time limit.** The piece is not held. One gate says in so many words that the piece does not explain it; the other could not say, for want of recorded times and not for a sign against. The finding stays open in its node, which takes the reviewer's figures and, read from CI's logs with no machine, the two tests' times in the shell job at this head and at three recent commits of main.

9. **The statement's own failure.** One node, grade S3, no work ordered now: the request for these rows fails with no cause on the screen, and the file is read again at each plan also after a failure that cannot change. An existing node that keeps the point takes both; else it is opened. The human's sentence "pan or zoom to retry" then stands where a new try cannot help: on my list for their sitting.

10. **For the human's one draft, which I write:** the "once" of the approved draft (F12) in one line; the lists of both gates' section 9; the stop met.

11. **The rest of section 11.** The count of requests in flight: as ADV-2026-12-27-71 item 4, after this piece. The form's counts passed: recorded as class 8 in the closing amendment, the form's section 7 unedited; I accept them. The closing amendment also says, from the stage's report, which tests the eleven misses of `verify-mutation` are; if one is a test of the shell's half, it comes to me. The five lines of the architect's answer 14 go into the nodes of the five pieces they name.

12. **Posture.** (a) and (b): both gates say "changes nothing". (c) changes by the one member that the human approved in ADV-2026-12-22-13, and by the architect's addendum by nothing beyond it. I read that approval against the diff at the merge check.

13. **No re-gate.** After the words commit the head differs from the gated one by words and comments alone, each the gates' or this ruling's. The comments in KNOWN-LIMITATIONS that say DRAFT name this ruling instead.

Work this ruling orders: one worker takes main in and applies items 1 to 7 in commits of their own; the nodes of items 5, 8 and 9; the closing amendment with items 2, 8 and 11; the lines of item 11 in five nodes.
