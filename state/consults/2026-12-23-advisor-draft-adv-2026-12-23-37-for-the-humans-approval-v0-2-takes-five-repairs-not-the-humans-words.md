# The advisor's draft ADV-2026-12-23-37, for the human's approval, not the human's words and not in force: v0.2 takes five repairs

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session, and nothing it names is done before that. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 4317 bytes, sha256 bc501e36a9b4b1c7c65c4fc59babcaca5959c7b60030695ddf6374cd8cbaeb10). By the advisor's message of the same day it replaces the draft ADV-2026-12-23-20, which is withdrawn; should the human approve that number instead, the advisor reads it as their word on the four pieces it names, and the fifth waits.*

Draft for `<user>`'s approval.

To the custodian, 2026-12-23. On four faults that v0.2 holds, and on what v0.2 does about them. The advisor drafted this; it is mine once I approve it. It replaces the advisor's draft ADV-2026-12-23-20, which I did not answer and which is withdrawn, as is ADV-2026-12-22-19 before it.

What was found, as the advisor read it in the testers' reports filed on main, and for the engine of `release/v0.2` in the second point by your reading of one run's log:

- The status line can say "Showing all features in view." while features in the view are missing. In a probe of the map's own code in one process, with the renderer replaced and a lowered render budget, this showed three ways, on main and on the tip of `release/v0.2`: after the map is moved while tiles are still loading, with a feature across the edge of two tiles; at a full render budget; and after a tile's load that failed part-way. The third was later shown in a run of the app on main's code as well. The advisor graded all three S1.
- A file with no usable `id` column that holds a column of its own named `file_row_number` opens with that column's values as the features' ids. In a run of the app on main's code, on such a file of 4096 features with one value in that column, 537 of the 3008 in the opening view were drawn, selecting one feature outlined every drawn one in view, and adding a second emptied the selection. The advisor graded it S1. By your reading, the engine on the tip of `release/v0.2` opens such a file the same way; the app of that branch was not run on it.
- After a filter is applied and the map is moved before the first results are drawn, the map fits itself to those results after asking only for the area it was moved to, and the status line says "Showing all features in view." over a view that was not all asked for. In a run of the app built from the tip of `release/v0.2`, a debug build, on one made file, this showed in 8 of 8 attempts: between 11,601 and 12,595 of the 25,600 cells in view were not drawn, and one small move of the map drew them all. That run ended after 8 of its 22 attempts because the app's window was gone, and the cause of that is not known. The same run on main's code showed the sentence in all 20 of its attempts with a drag or a zoom. The advisor graded it S1.
- After a file is opened and the map has fitted itself, making the window larger asks for nothing new, as item 39 of `KNOWN-LIMITATIONS.md` says, and the status line goes on saying "Showing all features in view." over the added area, which was never asked for. In a run of the app on main's code and in one on the code of the tip of `release/v0.2`, both debug builds, on one of the project's test files, this showed in 3 of 3 attempts each: 34,219 of the 72,593 features in the larger view were not drawn, and one small move of the map drew them all. By the architect's paper it needs a file whose first look stops at its limit of 10,000 rows. The advisor graded it S1.

1. v0.2 takes five more pieces, each as its own pull request against `release/v0.2`, made after the piece on main has passed its gates, gated on that branch's range, checked and merged by the advisor as my approval ADV-2026-11-26-21 item 1 has it:
   - the repair of the first two ways to the false sentence;
   - the repair of the third way;
   - the refusal, at the open and with a word, of a file whose own column is named as the engine's row-number column;
   - the repair of the fit after a move, so that the view the map fits itself to is asked for;
   - the repair of the status line where the map shows more than was asked for after a fit, so that it does not say all features in view are shown there: a window made larger, and the two other ways the architect's paper names, a saved project's view and a refill after Colour by, which were read and not run. It adds no request, so item 39 stays as I wrote it.

2. I tag when I am back at the laptop. If a piece is not on the branch by then, I decide then whether to wait for it or to tag without it; if I tag without it, the release notes say so, and the advisor brings me that text first.

3. The tag message and the release notes I approved in ADV-2026-12-21-01 stand as they are until the advisor brings me new texts.

4. Nothing else of main goes into `release/v0.2`.
