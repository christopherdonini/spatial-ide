THE RULED WORDS TRIED at 117209188, no verdict: clauses 30, true 22, true with a limit 6, untrue 2: T1 "a change of the map's size", T3 "Nothing then asks by itself", not shown 0; the draft for the human true no: item 3, for a filter from a project or a Recover the Filter section says it is not applied, not that it is in force; the strip's line named in an item none

REPORT PATH: state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-the-ruled-words-tried-reviewer.md

Correction of my gate report, answer 10: I wrote there that a change of the map's size reports a view. Alone, it does not.
P9 to P11 below are three throwaway tests at session level that I added and ran now, outside the checkout (one vitest file, exit 0). They are not runs of the app.

**1. The clauses**

T1 (item 126)

| Clause | Result |
|---|---|
| New heading | True |
| "stops the loads of the map that still run" | True: first look, tiles and the unplaced-rows request |
| Starts a new first load | True |
| The stopped load's connection is free a moment later | True, by reading |
| Few loads, shared with Table and export | True |
| Apply or Clear can be refused in that moment | True; filter cards and command-bar conditions too, not named |
| Code shown, the filter before stays in force | True |
| The map is already emptied | True |
| Asks once more; if accepted, fills by itself | Limit: not in the nothing-drawn case the text names later |
| Refused too: stays empty | True |
| Filter section names the filter, refusal below it | True (pictures) |
| Status bar sentence | True (E4, E5) |
| Nothing asks after the second refusal | True: 0 requests in 5 s, both runs |
| A pan asks, for the filter named as applied | Limit: a project's or Recover's filter that reached no request is named as not applied |
| That request can be refused too | True |
| Changes of the view: pan, zoom, Zoom to layer, Zoom to selection | True |
| Changes of the view: the map's size | **Untrue** |
| No usable box column | True, by reading: refused before a connection is taken, other code, no sentence, a pan does not help |
| Nothing drawn yet | Limit: P9 shows the second request accepted and empty, no sentence, a pan asks nothing. Only a pan or zoom can be the move there. With a project's saved view, rows can come |
| Applying again helps | True: its first request carries no area; it can be refused again |
| Two held runs: sentence stood, a pan filled the map | True (head R1, R2) |
| Twenty changes, twelve during an earlier load, none refused | Limit: twelve as the page saw it. In three the kernel had already produced the whole load; nine were stopped while reading |

What reports a view, in WorkingCanvas.tsx:
- Pan and zoom: lines 2281 and 2500 call `reportViewport`. I did not re-read which is which today; one of them is the dev-only test seam.
- Zoom to layer and Zoom to selection: lines 1680 and 1685, through line 1500.
- Size change: line 2199, only if a view was reported before. Otherwise line 2204 tells the shown box only, and the second request then carries no area.

No member is missing. The app's own fit (1639, 1868), a project's saved view (1696) and the window's first size report none.

Exact pairs for T1, each OLD found once:
- OLD `layer, Zoom to selection` NEW `layer or Zoom to selection`
- OLD ` or a change of the map's size` NEW nothing (the leading space goes too)

Optional, for the twenty changes: after "twelve of them", `before the app had seen the earlier load end`.

T2 (item 101): both clauses true. The exception asks for the whole look again, at most 10,000 rows, and can be refused again.

T3 (ADR-028 note)

| Clause | Result |
|---|---|
| A change stops the look, also before a frame | True |
| Only the current look may set the frame | True |
| A refused look is named while no plan stands | True |
| "Nothing then asks by itself" | **Untrue**: after the first refusal the app itself asks once for the filter before (P11: 2 requests, no move) |
| Next settled change plans where frame and box both exist | Limit: a size change before any reported view is not such a change |
| Whole look where either is missing | Limit: a second move while that request's answer is out asks nothing (P10: still 1); timing inside one round trip |

The last sentence, both halves: never both. None only in that round trip, or after the session has ended.

Exact pair for T3, OLD found once:
- OLD `Nothing then asks by itself`
- NEW `But for the one request that a refused change of the filter sends for the filter before, nothing then asks by itself`

T3 is ADR text, so the pair is material for whoever rules on it.

**2. The strip's line**

No item says it. The nearest:
- Item 113, "The report stays until you dismiss it": of a load that failed, not one refused.
- Item 85, "Doing so does not remove the strip": of a saved filter's missing column.

Only Dismiss, a later accepted Colour by or Recover of that kind, or another open ends the line. A pan that brings the map back does not, nor does an Apply or a Clear.

My sentence, for item 113, end of its second paragraph:
"When a first load is refused for want of a connection at an open, after a Recover that changes the open on the map, or in the Colour by case that item 56 names, the attention strip or Problems shows the refusal, and it stays when a later pan or zoom has brought the map back: until you dismiss it, a later Recover or Colour by of that kind is accepted, or another file or project is opened. An Apply or a Clear does not remove it."

**3. The draft for the human**

- Item 2: true, with two gaps.
  - After a pan, the second refused request asks for the last view only, not the whole map.
  - Filter cards and command-bar conditions behave as Apply and Clear do and are not named.
- Item 3: the empty map, the sentence, no asking by itself and the help of a pan or zoom are true. The Filter section part is **untrue** in two cases:
  - After a refused first load of a project with a saved filter, or a refused Recover, the section says the filter is not applied to the map.
  - With no filter there is no line.
  - OLD `the filter that is in force` (found once) NEW `the filter that the app will ask for, if there is one: named as applied, or as not applied where it came with the project or a Recover`
- Item 4: true. Both window runs were an Apply; a Clear refused twice was not run in the window either, and the item does not say so. It takes the same code path.

**4. Source comments on main**

Item 126, clauses that stop being true:
- "reissueUnrestricted empties the map and does not": it now cancels the earlier load.
- "applyFilter in frontends/shell/src/App.tsx asks once for": its end, that the second refusal goes to the session log alone. The status bar names it now.
- "The words from "Found by reading the": describes text that goes.
- "A third run, in which the test held": true only of the build before.

Two more stay true of the code but no longer support the item: "relinquishFill can cancel only the load named", and "onCameraChange in" (a pan after a refused look no longer reaches it).

Item 113:
- "A further sentence, "The map couldn’t load": its condition is no longer whole. The sentence now also shows after a refusal for want of a connection, on a map that never loaded, and after Colour by, Recover or an open.
- "its advice does make a new request": stays true.

Item 68:
- "when no tile is tracked, an earlier look's": untrue, the reissue itself resets the scan.
- "and with a frame, a Cancel between a": untrue, no earlier look is left to cancel.
- "and if that reissue is an Apply": stays true, for a Cancel pressed while a move's tiles run.

The architect's replacement (D4), each clause true:
- No look is held after the reissue.
- The scan is idle.
- Cancel is offered only once a move has planned tiles.
- That Cancel stops those tiles and not the new look.

**5. Other texts**

I found no other item, docs/ sentence or e2e README line that this piece makes untrue. Items 101 and 133 stay true. This rests on searches by word and on the items read, not on a reading of every item. Item 15's closing sentences speak of the unplaced-rows request beside a new first load and were not tried here.

**Not established:** the no-box-column clause and the twice-refused Clear in a run of the app.

The checkout is clean at 1172091880b; nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
