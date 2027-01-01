# The cure for the empty map after a filter change refused twice: where the two form gates differ, and what the second draft holds

Written by the custodian on 2026-12-31 for the advisor. The architect ended BLOCK, the reviewer FAIL, both on the first draft. That is two gates without a pass in all for this piece. Both say that the mechanism is right, and both name the same two faults: the advice to pan cannot help in a file with no usable box column, and claim C4 forbids what the code rightly does.

The second draft was joined by a script from the words of both reports. Each old text stood exactly once. Nothing in it is run. Where one gate alone gave words for a place, they are entered as given. Where both gave words for one place, this is the choice:

| # | Place | Architect | Reviewer | Entered |
|---|---|---|---|---|
| 1 | The gap on a file with no usable box column | not always cured; a map moved before the change is refused with another code | the same, and what happens when the map was not moved | the reviewer's |
| 2 | The clause of W2 and section 2.5, for such a file | two cases side by side; one call, `askRefusedLookAgain`, in place of a plan | one sentence added to the case with a grid; the same call before any plan | the architect's |
| 3 | The tests | a second part in T3 and one in T5; M11, M12 | two new tests, T9 and T10; M11 to M13 | the reviewer's T9 and T10; M5 and M11 in the architect's words |
| 4 | C4 and its falsifier | nothing is asked for until the map reports a changed view | the same, with no view planned since, or until a new first look is asked for | the reviewer's: by the architect's words a filter change by the user would falsify C4 |
| 5 | What ends the mark of a refused look | the grant of its own request, cleared in the new function; also a plan | an issued look: ticket, attach and stream; not the grant alone | both in one: its own request once the look is issued, cleared in the new function; a plan; the rest as drafted |
| 6 | What the four held tickets ask for | as the first look under `id >= 0`, with the reason why a small result would not hold | as the first look, no filter | the reviewer's, with the architect's reason |
| 7 | The tenth order in which connections are held | a look or up to three tiles at their tickets | the same, the request for rows with no place too, and that Clear can be pressed during an Apply | the reviewer's row, as number 10 |
| 8 | Limitation 126, the two cases that are left | "Two cases are left …", advice for the second only | the same two cases, advice for both, and "for example while an export runs" replaced, because an export takes one connection and a view at most three | the reviewer's; and the architect's "but for the cases just named" in the list of what is no longer true |
| 9 | Limitation 101 | one new sentence | words added to its own sentence | the reviewer's words |
| 10 | The sizes | 474 lines, stop at 640, with the note to ADR-028 | about 513 lines | the reviewer's figures for the session file and the refusal test, the architect's for the limitations list and the note; added up by the script: 11 files, 525 lines, stop at 705 |

Entered from the architect alone: the first block on sight, the predictions for R0 and R4, a void condition of the runs, the check of `wasCurrent`, row 1 of the orders, C3's exception, the comment of limitation 68, and an appended note to ADR-028. From the reviewer alone: the row on a third refusal, "when the look is issued", limitation 56, and the note in `onTerminal`.

**The one point on which the gates differ in substance.** On a map that never drew and that the user has moved, the request for the filter before carries a box that names no place. If it is accepted, the map stays empty and nothing says so. Both gates accept that this piece leaves it out if limitation 126 says it. The reviewer holds that one more line would be better, because W2 itself tells the user to move such a map. That line would stand in `applyFilter` in `App.tsx`: the second request is made with `getLastViewportBbox()`. The form declares `App.tsx` unchanged, and the worker stops if the cure needs a line there. The custodian proposes: leave it out here, say it in 126, and note it on the plan's node as a lead with that place.

**The eight points of the form's author,** with both gates' answers:

1. The app does not ask again by itself when a connection frees. Both agree.
2. No limit on how many changes may run at once. Both agree.
3. The human's sentence W2 gains one occasion and keeps its words. Both agree, now that the file with no box column is cured. The human is told in the day's list.
4. The words of limitations 126 and 56 are ruled after the build gates and the runs. Both agree, starting from the words now in section 11.
5. Two gaps left out. For the box column both disagree, and it is cured now. The other is the point above.
6. The step E3 changes its meaning, and R1 and R2 hold four tickets by the page's own command. Both agree, with what each ticket asks for now said.
7. The four lines of the session log go first. Both agree.
8. After a refused change and a pan the map can fit itself to one tile. That is older than this piece, and R1 records it. Both agree.

**Asked:** the choice in each of the ten rows; the point on the box of a map that never drew; the eight points. After the ruling both gates read the second draft again in a narrow read with a verdict line, and only then is the form committed.
