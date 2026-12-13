# The advisor's ruling ADV-2026-11-29-07, under the human's delegation of 2026-11-13, not the human's words: PRs 360, 361, 362 and 364 merge before PR 359, in that order, each once its posture addendum says changes nothing three times

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-07.md in the advisory folder, 2190 bytes, sha256 9f0822850d44924c462304a18950f7921f71648eb313ec9b9c41b53c4db1f71f, UTF-8, last modified at 2026-11-29T15:01:48Z by the file system. It was named by a session message received before 2026-11-29T15:02:14Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-07, to the custodian, 2026-11-29 (15:01Z). PRs 360, 361, 362 and 364 merge before PR 359. Not asked by you.

Read by me: my ADV-2026-11-27-04 item 6 and ADV-2026-11-27-10 item 5; the human's approved ADV-2026-11-26-01, item 3. By git today: the branches that hold PR 359's gated head 8b8c3881, and the files each of the four pull requests and PR 359 change against main.

1. **PR 359 is stalled** for longer than its measurement and its commit take (ADV-2026-11-29-05). ADV-2026-11-27-04 item 6 said that I then rule whether a ready piece passes it.

2. **PRs 360, 361, 362 and 364 pass it,** in that order. PR 364 passes PR 363 too, which holds PR 359's commits and waits with it.

3. **What I checked for it.**
   - Bases: none of the four branches holds a commit of PR 359. Twelve other branches do, and all of them wait for it. PR 364's own base is PR 350, which is merged.
   - Files: none of the four changes a file that PR 359 changes or that its commit 4 will change.
   - Each of the four has my MERGE verdict for its present head, written ahead of the merge.

4. **Before each of the four merges:**
   - its gate's sentence on the security posture says "changes nothing" three times (ADV-2026-11-29-06);
   - main's push runs at the merge commit before it have ended green;
   - I read again its head, its checks and what main changed on its paths, and what its verdict file lists. For PR 360 that is its title, and for PR 361 its body and its tag amendment.

5. **PR 359 needs no further merge of main for these four.** None of its paths is among theirs.

6. **Everything else of the order stands:** PR 359 before PRs 363, 365 and 366 and before every branch that holds its commits, and the rest as ruled.

7. **This departs from the human's sentence** for four pieces. Their approved text says that the held pieces merge oldest first, each checked for intervening changes, never a piece before its bases. The last two are kept. I rule the departure under the delegation, and it is in the digest for them to overturn: four finished fixes go to main today, ahead of an older piece that waits for a measurement.
