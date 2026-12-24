Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-09, written 2026-12-22 at 14:32Z. The three leads beside row 34, a complete sentence with rows missing: graded, placed, and one run on the release branch.

Read by me, on main at 3e6e5ffc: of the tester's probe report, part one (cases A1, A2, A3 and B1, what an ordinary person would do, what the probe does not show) and part two (the common setup and cases C1 to C4, with the opening line on B1g); the test files' text not read. Not read: the two run-lines files beside it; the architect's stop draft; the code. By my own diff, the canvas and status files these leads pass through differ between the release branch and main.

What the probe is: the real session, stream manager, canvas, decode and ingest in one process, with the renderer, the kernel's boundary and the data plane replaced, and a lowered cap. It is not the app. Each case ran once. The grades below stand on that and are graded again if a run of the app shows otherwise.

1. Leads B and C, one node: S1. On a sound file, by ordinary acts, the app says that all features in view are shown while rows whose boxes meet the view are not resident, and nothing asks for them again or tells the user.
   - C needs no full budget: two tiles still loading, one feature across their shared edge, and a pan that takes the first tile out of the view (C1, C4). The control without a shared row loses nothing (C2), and where the tile sends no further batch the line settles honestly as partial (C3).
   - B needs a full budget: the owner of a row is evicted while the tile in view still streams, and that tile's own clean end clears its partial mark (B1, and B1g with true geometry).

2. Lead A, its own node: S2. After a tile's stream that delivered rows and then failed, the line first says that part of the view failed to load and to pan or zoom to retry; the next camera change that keeps the same tiles does not ask for the tile again and the line then says that all features in view are shown (A2). It is one grade lower because a sound file does not give such a stream. Its record notes that the limit file of the wrong-values group is one ordinary way to it, and that the probe did not show which terminal the engine's real refusal maps to.

3. Placement. The repair of B and C is first among the faults: the architect's full form, already begun, as a draft to me before its gates. Lead A's repair follows as its own piece. Choice 1 for row 34 and P-A's form keep their places behind the B and C form as ADV-2026-12-22-07 and -08 have them.

4. One run on the release branch, now: the same probe file as filed, both parts, on a worktree at the release branch's tip, by a tester, once, nothing asserted, nothing changed on that branch and nothing pushed. If the file does not build there, the tester stops and says why, and the architect reads instead whether each of the three leads holds at that tip. The result comes to me, filed. What v0.2 contains and what its notes say are the human's, and I bring them what this shows.

5. Nothing here changes what is on the release branch, and nobody prepares a change for it before the human's word.

Work this ruling orders: the grades and sentences onto the two nodes; the form for the repair of B and C; the one run on the release branch.
