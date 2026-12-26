Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-25-07. Repair B, a failed load says its cause: the three pairs of the reviewer's finding W1 are ruled as they stand, and no second narrow read is needed.

Read by me, on main at 4d671585bb549eba05f4aa34911ac04140f3b39b: the reviewer's narrow read of the words at the head 019b1d8d80c774a099486bfaac8ab7179e766bae, whole but for its scripts. Read at that head: item 113 of KNOWN-LIMITATIONS and the last note of ADR-028. Not read: the code.

1. The pairs W1a and W1b for the note at ADR-028 and W1c for item 113 go in exactly as the reviewer's report gives them. By my script each Old stands once in its file at the head and each sentence once in the report. With them:
- the note with its heading is 1862 bytes, sha256 71b098f8bdea21baaa1a5604a55d4af595cd95d390aee4591fbdac63258e9639, counted without the file's last line end;
- item 113 is 5109 bytes in nine lines, sha256 e912d8b2dd1f512ca0bf66ad9001f49755d76946aeb4a88bf47049e8cb158ebe, its third line 1616 bytes.
These replace the two figures of ADV-2026-12-25-04 items 1 and 3. Nothing else of that ruling changes.

2. The comment line under item 113 changes at its end, in my words:

Old:
```
from both build gates of the form governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md. -->
```
New:
```
from both build gates of the form governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md; the clause on a first load replaced by a newer one is from the reviewer's narrow read of 2026-12-25, ruled in ADV-2026-12-25-07. -->
```
The comment line is then 2215 bytes, sha256 4a688419f08289849afe08e525a8d1ded079591fa7294f30f175deacf65e21e2, counted without its line end.

3. No second narrow read. The three sentences are the reviewer's own, each with its check against the code in the report, and they change words only. The checks run green at the new head before the merge request, and I compare the head with this ruling by script at my merge check.

4. The behaviour stands as it is: a first load that the app has replaced with a newer one is not reported when it fails, and the session log holds it.

5. The body's four pairs B1 to B4 go in as the reviewer gives them. The body says that one clause was found incomplete at the narrow read and was corrected by this ruling.

6. The closing amendment names this ruling beside ADV-2026-12-25-04.

Work this ruling orders: one commit of words with the three pairs and the comment's clause; the body's four pairs; the closing amendment; then the merge request.
