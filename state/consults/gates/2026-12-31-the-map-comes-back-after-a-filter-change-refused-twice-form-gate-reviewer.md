VERDICT: FAIL — form read at sha256 096e9f07…a672132 against main @ 6d760972ccadb665208074353e2cb4f907b35798: the mechanism is right, but W2's advice fails for one kind of file, and C4 and the words for limitation 126 say more than the code will do; three small corrections close it.

REPORT PATH: state/consults/gates/2026-12-31-the-map-comes-back-after-a-filter-change-refused-twice-form-gate-reviewer.md

All by reading; nothing was run.

## Answers

1. **The cancel.** Yes, in every state. A look with a stream has a handle, and the new call reaches it. A look still at its ticket has none; `issueUntiledQuery` cancels it later, after the ticket and also after the answer of `dataPlaneAttach`. Late batch: dropped. Late end: no frame, plan, status or report; one log line by 2.2. The fit and row count belong to `onBatch` and are not reached. The end can still mark the first look's key partial at the row limit, as today; harmless, the new look's own limit decides the same. The not-applied mark ends on an issued request only. I found no counterexample. It is also right before a first grid exists: the generation test stands first, so a cut-off look freezes no grid.
2. **The order.** Nothing starts between the cancel and the new request; `clearAll` empties its queue first. Open, Recover, Colour by, Apply, Clear, a card and the second request all come through this function, and each is right. A reopen stops the old session first. I found no Discard that asks for map data in `App.tsx`. The Table is not stopped, rightly. The scan reads idle until the new ticket; the Table reads that as a trigger to recount and sends no request.
3. **The orders.** Rows 2 to 9 are true. Row 1 is true only for looks that have a stream. There is a tenth order: F6.
4. **W2.** True in a project and on a map that never drew; false for a file with no usable box column that was not moved (F1). It stands until an issued look, a plan or a new change. Readers of the kind: `candidateArmSession.ts` and `residencyStatus.ts`; six test files (`App.lateResult`, `residencyStatus`, `failedConnection`, and `loadFailed`, `refusal`, `viewShown` of the session); no suite. After pull request 546 its look is the warning. `nextResidencyStatus` builds the status member by member, so `refused` must be copied there. Narrow, for the source comment only: a pan and a Cancel inside the look's own ticket round trip let W2 replace the sentence on stopped filling.
5. **The move.** One settled move gives one handler run, so not two looks. A move during a ticket is lost, but either W2 still stands or the granted look fits the map. A larger map area asks too, once a view was reported after the change; before that it asks nothing. Zoom to layer reports a view and asks; the automatic fit does not. My search found no zoom button. No area is right on a map that never drew.
6. **Claims.** C1 and C2 hold. C3 holds in letter, but not in use for the file of F1. C4 says too much (F2).
7. **Tests.** M1 and M3 to M10 bite where named. M2 also turns S-1 red, and T6 is green at the base (F5). By reading, M-1 of the mint-window form no longer turns MW1, MW2, MW3 and MW5 red, M-2 no longer MW4, and M-5 no longer FE1 (b); M-3, M-4, M-6 and M-7 still bite. What all eight let through: F1, F4 and F7.
8. **Runs.** Yes: the page's `invoke` goes through Tauri's own object in the window, and a suite can call the same command with the request `client.ts` builds; the dataset's handle is in the `[render-trace] viewport_query` line. A ticket holds its connection from the moment it is made. It ends at 30 s, but only when a later call sweeps it, or earlier if its reading ends. The 25 s fit. What the four ask for must be said (F8). C1 without held connections: R4 can show it, since the Console lists `cancel` before the next `viewport_query`. In R2 no filter is in force before the Apply, so nothing is named as applied there.
9. **Gaps.** The third (box column) is named wrongly and makes W2 false (F1). The fourth (meaningless box) makes a kept sentence of 126 false (F3). The others are true.
10. **Texts.** Missing: one note in `onTerminal`, and a clause of limitation 101 (F9). I found nothing more in the walkthrough (L4 speaks of the current load and stays true), `kernel/README.md`, `docs` or the ADRs.
11. **Limitation 126:** heading true. Stops the loads and starts a new one: true. Connection back a moment later: true. Few loads, shared with the Table and an export: true. Can be refused in that moment: true. The status bar says so: true for this code. Not by itself: true. Asks for the filter named as applied: true. "For example while an export runs": false as an example, because an export takes one connection and a view at most three. No usable box column: false if the map was not moved. Kept sentence, that an accepted second request fills the map: false for a moved map that never drew. **Limitation 56:** true in substance, but "that request" points at a granted request. Words in F3.
12. **Class, ceilings, stops, blocks.** Full form is right. No stop is idle. With F1 and F7 I count about 81 lines in the session file, 235 in the refusal test, 14 and 14 in the status file and its test, 2, 10, 10, 130, 8 and 9 in the rest: about 513, under 624.
13. **The three rules** are kept.
14. (a) What the app exposes: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.
15. **The eight points.** 1 agree. 2 agree. 3 agree, once F1 is in. 4 agree, with F3's words. 5 disagree in part: the box column needs F1 now; the meaningless box may stay out if 126 says it, though the one line is better, because W2 itself tells the user to move such a map. 6 agree, with F8. 7 agree. 8 agree.

## Findings

**F1. BLOCKS. Correctness. W2's advice cannot help in a file with no usable box column.**
The form says the second refusal there always has another code. If the user has not moved the map since the open, the last view is null, so the second request has no area and can be refused for want of a connection. W2 stands. A pan then plans tiles, each is refused with `engine.no_covering_bbox`, W2 goes and the map stays empty. The session already knows the case (`deps.hasUsableCovering`). Not the human's wording.

OLD:
```
- that a file with no usable box column is cured. Its second refusal has another code (limitation 101).
```
NEW:
```
- that a file with no usable box column is cured in every case. If the map was panned or zoomed before the change, the second refusal has another code and no sentence follows (limitation 101). If not, the second request has no area, and 2.4 and 2.5 apply.
```
OLD:
```
without one, section 2.5 asks for the look |
```
NEW:
```
without one, or in a file with no usable box column, section 2.5 asks for the look |
```
OLD:
```
and that plan takes W2 away.
```
NEW:
```
and that plan takes W2 away. In a file with no usable box column (`deps.hasUsableCovering === false`) every tile would be refused, so while the mark of a refused look stands, `handleViewportChange` calls `askRefusedLookAgain` before any plan, and returns.
```
OLD:
```
- For a file with no usable box column, the second request
```
NEW:
```
- For a file with no usable box column whose map was panned or zoomed before the change, the second request
```
OLD:
```
| **T8** in `residencyStatus.test.ts` | the text for each of `frame`, `refused` and opened from a project | M4 |
```
NEW:
```
| **T8** in `residencyStatus.test.ts` | the text for each of `frame`, `refused` and opened from a project | M4 |
| **T9** `a_file_without_a_usable_box_column_asks_for_the_look_again` | a grid, `hasUsableCovering` false, no move before: two refusals; W2; a pan gives one request with no area and no tile request; when the look is issued, W2 goes | M11: drop the `hasUsableCovering` branch |
| **T10** `a_look_refused_late_says_nothing` | an older look refused after a newer one began; a look refused after a view was planned: no W2 in either | M12: move the emission above the generation return. M13: drop the `hasPlanned` condition |
```

**F2. BLOCKS. Wording (an untrue guarantee). C4 is false as written.**
`applyFilter`'s second request, the plan at a first look's end, a tile asked for again and the request for unplaced rows all go out without an act. Not the human's wording. Clause check: with no view planned, none of those four runs after the second refusal; the handler runs once for each wait of 120 ms.

OLD:
```
- **C4.** Nothing asks without an act of the user. One settled move starts at most one plan or one look.
```
NEW:
```
- **C4.** After the second refusal, with no view planned since, the map asks for nothing until its view changes (a pan, a zoom, Zoom to layer, or a larger map area once a view was reported) or a new first look is asked for (a filter change, Colour by, Recover). One settled change of the view starts at most one look.
```
OLD:
```
- **C4 is false** if a request goes out with no act of the user, or one settled move starts two looks.
```
NEW:
```
- **C4 is false** if, after the second refusal and with no view planned since, the map sends a request before its view changes or a new first look is asked for, or if one settled change starts two looks.
```

**F3. BLOCKS. Wording (untrue limits). Three clauses for limitation 126, one for 56.**
The reasons are in answer 11. Not the human's wording; the words go to the advisor. Clause check of the new words: refusal while other loads hold the connections, `acquire`; the moved map with no box column, `applyFilter` sends the last view and `build_sql` refuses it; the moved map that never drew, the box names no place, the look ends with no row, no grid and no status event, and a pan answers `no-frame` with no mark; applying again sends no area.

OLD:
```
It can be refused too, for example while an export runs. If the file has no usable box column, no such sentence stands and a pan does not help (item 101).
```
NEW:
```
It can be refused too, while other loads still hold the connections. If the file has no usable box column and you had panned or zoomed before the change, the second request is refused for another reason: no such sentence stands, and a pan or a zoom does not help (item 101). If the map had drawn nothing yet and you had panned or zoomed it, the second request can be accepted and bring nothing: the map then stays empty, nothing says so, and a pan or a zoom does not help. In both cases, apply the change again.
```
OLD:
```
| the last sentence | the code is then another one |
```
NEW:
```
| no usable box column, moved before | the code is then another one |
| nothing drawn yet, moved before | the last gap but one above |
```
OLD:
```
"If that request is refused for want of a connection, and nothing was asked for after it, the status bar
```
NEW:
```
"If the first look's request is itself refused for want of a connection, and the map asks for nothing after it, the status bar
```

**F4. Does not block. Correctness, narrow. When the mark ends.**
A ticket can be granted and the attach then fail; `endRefusedLook` gets the code "unknown". If the mark ended at the grant, W2 would be gone and nothing would ask again. A third refusal with another code must keep the mark too. T4 should refuse once with each.

OLD:
```
| What ends it? | a granted request, a new change,
```
NEW:
```
| What ends it? | an issued look (its ticket granted, the attach answered, its stream started), a new change,
```
OLD:
```
| A third refusal? | W2 stays,
```
NEW:
```
| A third refusal, or a failed attach? | whatever the code, unless it ends the session: no new event, the mark and W2 stay,
```
OLD:
```
When the request is granted, W2 goes and
```
NEW:
```
When the look is issued, W2 goes and
```

**F5. Does not block. Evidence. Two predictions of section 4 are wrong.**
S-1's older look is now one the session cancelled. Without the new term its line is not written, and S-1 asserts that line. T6 asserts no W2 and no request, which is so at the base.

OLD:
```
(S-1 stays green, T1 goes red)
```
NEW:
```
(T1 goes red, and S-1 with it)
```
OLD:
```
except T5, which guards today's course.
```
NEW:
```
except T5, T6 and T10, which guard today's course.
```

**F6. Does not block. Documentation; must be in before the merge. The tenth order.**
Clear is not disabled while an Apply is being asked for, so looks can be replaced at their tickets. Each then holds a connection past its ticket. The course for the user is that of row 2.

OLD:
```
| 9 | A second window, or the command line, on the same file |
```
NEW:
```
| 10 | Looks, tiles or the request for rows with no place, replaced before their tickets arrived (Clear can be pressed while an Apply is being asked for) | each holds one until its cancel lands | unchanged | as row 2 |
| 9 | A second window, or the command line, on the same file |
```

**F7. Does not block. Evidence. No test guards the two silent cases of `endRefusedLook`.**
A build that sends W2 for a replaced look, or after a plan, passes T1 to T8. T10 in F1's block closes it.

**F8. Does not block. Evidence. What the four held tickets ask for.**
A reading whose rows fit the producer's queue of two batches ends and gives its connection back though nobody redeems it. The tester's held run shows that a look's own request holds on this file.

OLD:
```
does not redeem them, and gives them back with `cancel`.
```
NEW:
```
does not redeem them, and gives them back with `cancel`. Each asks as the first look does: no area, no filter, at most 10,000 rows.
```

**F9. Does not block. Documentation; must be in before the merge.**
The section 31 note in `onTerminal` says a Cancel between a reissue and its ticket stops the earlier look, which the session still holds. It holds none any more. Limitation 101 says a pan brings no more rows; after F1 it can, while W2 stands.

OLD:
```
and the notes in `onBatch` and `onTerminal` that a reissue leaves the look alone.
```
NEW:
```
and the notes in `onBatch` and `onTerminal` that a reissue leaves the look alone, with the section 31 note there on a Cancel between a reissue and its ticket.
```
OLD:
```
**Limitations 95 and 101** stay as they are.
```
NEW:
```
**Limitation 95** stays as it is. **Limitation 101:** to its sentence that a pan or a zoom brings no more rows, the words "except after a change refused twice (item 126)" are proposed.
```

## Not established

That every old test stays green: I searched the session's tests for assertions on cancels and on this refusal and found none that must turn red. Which mutations bite: by reading only. How often a second refusal happens. Whether W2 is painted between the two refusals.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
