# The advisor's draft ADV-2026-12-22-19, for the human's approval, not the human's words and not in force: v0.2 takes three repairs found today

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session, and nothing it names is done before that. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 2372 bytes, sha256 d0252d8ad6310e52adae2d856baa0becc8b264ded4764ad42c32bd9b44d04143). By the advisor's message of the same day it replaces the draft ADV-2026-12-22-10, which was never put to the human and is withdrawn.*

---

Draft for <user>'s approval.

To the custodian, 2026-12-22. On two faults found today that v0.2 holds, and on what v0.2 does about them. The advisor drafted this; it is mine once I approve it. It replaces the advisor's draft ADV-2026-12-22-10, which was never put to me and is withdrawn.

What was found, as the advisor read it in the testers' reports filed today, and for the last point by your reading of one run's log:

- The status line can say "Showing all features in view." while features in the view are missing. In a probe of the map's own code in one process, with the renderer replaced and a lowered render budget, this showed three ways, on main and on the tip of `release/v0.2`: after the map is moved while tiles are still loading, with a feature across the edge of two tiles; at a full render budget; and after a tile's load that failed part-way. The advisor graded the first two S1 and the third S2. No installed build was run on it.
- A file with no usable `id` column that holds a column of its own named `file_row_number` opens with that column's values as the features' ids. In a run of the app on main's code, on such a file of 4096 features with one value in that column, 537 of the 3008 in the opening view were drawn, selecting one feature outlined every drawn one in view, and adding a second emptied the selection. The advisor graded it S1. By your reading, the engine on the tip of `release/v0.2` opens such a file the same way; the app of that branch was not run on it.

1. v0.2 takes three more pieces, each as its own pull request against `release/v0.2`, made after the piece on main has passed its gates, gated on that branch's range, checked and merged by the advisor as my approval ADV-2026-11-26-21 item 1 has it:
   - the repair of the first two ways to the false sentence;
   - the repair of the third way;
   - the refusal, at the open and with a word, of a file whose own column is named as the engine's row-number column.

2. I tag when I am back at the laptop. If a piece is not on the branch by then, I decide then whether to wait for it or to tag without it; if I tag without it, the release notes say so, and the advisor brings me that text first.

3. The tag message and the release notes I approved in ADV-2026-12-21-01 stand as they are until the advisor brings me new texts.

4. Nothing else of main goes into `release/v0.2`.
