REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-the-note-for-adr-028-the-declaring-sentence-reviewer.md

cut read at 3af4bb813ece7cc8729f3ca017234933c8db1d57. Read only, nothing run.

1. TRUE. `onViewportChanged` (`candidateArmSession.ts`) now takes the sentence away at the report; at the base it went after the 120 ms wait, in `handleViewportChange`. It differs at a reported drag, zoom out, fit or map growth onto ground that none of the three conditions calls whole. Out and back within one wait, the line goes and returns where the base shows no change. It does not differ on whole ground.

2. YES, it leaves one out: a comparison of builds.
- `candidate-complete`: no match in e2e, src or `renderer`. The sentence and its events: none in `renderer`; in src only the app's own code.
- `unplaced-rows-timing.mjs` is the only suite that ends a measurement by the line: Q2 and Q2b take the time of its last change; Q3 prints such a time in its note. Its cells are `--label head|base`: two builds, not two arms. Q2b and Q3's note can differ, by the out-and-back case. Q2 times an open, without a camera move of its own; I found no difference there.
- `complete-sentence-on-a-move.mjs` orders the line's going against the last view report, per build, and counts changes. It is this piece's own proof.
- `residency-harness.mjs`, which compares the arms, prints the line after rest and times nothing by it.
- The other suites wait for quiet or poll the text; they give no time.
- Not timed by the line: Q4's frame times. `isBoxWhole` can run at a report while the sentence stands. No effect is measured, so I propose no words on it.

3. ONE PAIR. "Arms" alone misses the one comparison in the repository that the line does time.
OLD: A later comparison of arms that is timed by the status line declares this change.
NEW: A later comparison of arms or of builds that is timed by the status line declares this change.
Clauses: "arms": only the candidate arm shows this sentence; "builds": Q2b and Q3's note; "timed by the status line": point 1.

4. The part as it would stand:
**Consequences.** ADR-006 class 1; no wire change. No request, plan, cover, protection or wording changes. A view that changes without a report is judged as before, without the third condition. The order in which the map and the line are painted is not shown. No claim of performance is made. A later comparison of arms or of builds that is timed by the status line declares this change.

Not established: how large any difference is.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
