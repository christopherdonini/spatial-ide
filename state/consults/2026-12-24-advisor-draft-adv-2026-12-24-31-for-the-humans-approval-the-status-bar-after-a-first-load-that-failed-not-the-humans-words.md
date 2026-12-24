# The advisor's draft ADV-2026-12-24-31, for the human's approval, not the human's words and not in force: the status bar's sentences after a first load that failed

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session, and the piece it speaks of does not merge before that (ADV-2026-12-24-32 item 5). One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 2401 bytes, sha256 6472e98cc43ac7b33da67a043828e294cc7a9a2b1ea426730309e3b4224a2261).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-24. On the status bar's sentences after a first load that failed. The advisor drafted this; it is mine once I approve it.

What is wrong today, as the architect read it in the code of main, with both reviews of the plan agreeing. None of it was run in the app.
- In a project, when the first load fails before anything is drawn, the status bar shows my sentence "The map couldn’t load data from this file. Reopen the file to try again." Opening the same project again is refused, so the advice cannot be followed.
- After a new filter and a zoom, every area in view can arrive whole and the first load then fail elsewhere in the file. The status bar says "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." Nothing of the view failed.
- When an open ends because its file changed or the watch on it was lost, the map is cleared, and the status bar can still say "Pan or zoom to try again" or "Showing all features in view".

1. In an open that came from a project, the status bar shows this in the place of my sentence: "The map couldn’t load data from this file. To try again, open another file or project, then open this project again." Its first sentence is mine. Its second is the advisor's, of ADV-2026-12-06-19, and stands until I word it otherwise. By the architect's reading, changes not saved are lost on that way.

2. My sentence "Reopen the file to try again" stays, word for word, for every file opened directly, also after such a file is saved as a project.

3. The sentence that part of this view failed to load is no longer shown for a first load that failed, once the view's own areas have been asked for. The status bar then says what those areas say; where all of them arrived, it says "Showing all features in view". Until a later piece, nothing on the map screen then says that the first load failed; the session log and the Console do. Rows that no request for an area finds (items 31 and 90 of KNOWN-LIMITATIONS) can be missing under that sentence, as they can after any pan today.

4. After an open has ended, the status bar shows no sentence on loading until the next file or project is opened.

5. No sentence of mine is reworded. This is for main. `release/v0.2` is not touched by it.

6. The piece may be built meanwhile. It does not merge before I have approved this.
