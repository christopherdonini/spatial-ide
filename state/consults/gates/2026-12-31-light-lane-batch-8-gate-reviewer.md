VERDICT: PASS WITH NOTES — the eighth batch of the light lane at 21448e7eb, reviewer: items IN <6 of 7>, OUT <d>; words equal <3 of 3>; untrue clauses <1>; lines <29> in <4> files; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: cut/light-lane-batch-8 @ 21448e7eb9cf895f99d028f247387a292d3b9b8e. Head right and tree clean at start and end.

**Correctness: none. Evidence: none.** The untrue clause is in d's source comment, which no user sees: Documentation. The standing form asks that every clause is true, so d goes out by one revert (compare ADV-2026-12-31-10 item 1).

## a. Limitation 76, bullet 13 (55e827394): IN
1. Kind 2, none of the ten.
2. One Markdown bullet and its HTML comment.
3. Equal by script: both OLD fences occur once in the parent, and the parent with both NEW fences and the ruling's number is the commit's file. It is the thirteenth bullet.
4. True. RecoveryOffer, AdmissionPanel, App.tsx, look.css and kernel/src are unchanged since the measured commit 088745ee7.
   - **Just as an open or a Recover ends, or shortly after:** part 2, presses from just before the end to about 500 ms after it.
   - **Recover met a Discard at both widths:** at 260 px D1 and D2; at 200 px D1, D2 and D3.
   - **Cancel of a running Recover (A1):** 200 px, b discarded; 260 px, b recovered. Entry a was the one being recovered, so "another entry's" holds.
   - **Aimed at a Discard:** A2 and A3 from the boxes; "NOT DONE" says no presses.
   - **Removes for good, whichever entry:** `discard` asks nothing; `discard_recoverable` deletes the history and its locations file. In 79 trials the lost session was not the aimed one. A refused Discard removes nothing and says so, and bullet 8's left-behind twin stays declared there.
   - **The advice:** a user in the middle of a Recover can follow it. The list's Recover and Discard buttons are disabled then and only Cancel is live, so they wait. "Stands still" covers D4's late move. The price, no cancel by mouse, is ruled.
   - **Bullets 11, 12, 14 and item 43:** none says otherwise. Bullet 12 is about a press above the list.
5. IN. Nothing leans on it.

## b. Comment on `isTileComplete` (85d68bfd5): IN
1. Kind 3, none of the ten.
2. With comments stripped, the file equals its parent.
3. Equal by script: the file of 4743619ab with exactly the two sentences replaced is this file, byte for byte.
4. True at this head:
   - **"No cut of its rows stands, and no row it lost is missing":** `partial` false, and every `lostIds` id in `knownIds`. For a tile cut, let go and loaded again, `evictTile` deletes the entry and the new one starts unmarked.
   - **"Reads partial until":** `addBatch` never clears the mark; only `markTileComplete` does. After `evictTile` or `clear`, `isTilePartial` answers false and `isTileComplete` false too, so "reads partial" is the right verb. A tile with a lost row can read partial after the mark is cleared; the sentence does not deny it.
   - **A failed or stopped tile reads complete here:** `onTerminal` and `relinquishFill` write `tilesEndedShort` and no mark.
   - **`isTileWhole`** adds that set. **`isFillComplete`** returns false on `trackedTileCount > 0` before its tile loop. **The first look's key** is read in `shownViewIsPlanned` after `lookDeliveredAll`. **The unplaced rows' key** is read in `unplacedRowLost` only when `answered`. **Planning** tests `tileState` before residency.
   - **Pull request 533** changed the measuring count and added `isTileTracked`. It touched none of these.
   - **Pull request 535 (a note):** its form and pushed code take the queue before the cancels and add a log line for a refused look. No clause becomes untrue.
5. IN. Nothing leans on it.

## c. Comment beside 130 (fe159f44b): IN
1. Kind 3, none of the ten.
2. Inside an HTML comment.
3. Says the two cases the seventh gate named, no more and no less.
4. True:
   - **Session ended:** `clickEffect` returns `session-ended` with no transition, and `lastClickLine` shows `sessionEndedText`.
   - **120 ms:** `VIEWPORT_QUERY_MIN_INTERVAL_MS` in streaming/viewportStreamManager.ts, given to `debounce` in candidateArmSession.ts. `onViewportChanged` only marks the change and restarts the wait, so the sentence stands.
   - **Note, not blocking:** the wait restarts at each camera change. If a drag pauses for 120 ms, the plan runs inside it and the sentence can go earlier. The clause is the seventh gate's own and its code is unchanged. Sharper, if it is touched again:

OLD
```
the status bar's sentence stands through a drag and for 120 ms after it
```
NEW
```
the status bar's sentence stands while the view moves and for 120 ms after its last move
```
5. IN. Nothing leans on it.

## d. Comment beside 131 (e47604fca): OUT
1. Kind 3, none of the ten.
2. Inside an HTML comment.
3. The case is the one asked for, but its last clause is not. The seventh gate wrote that the choice "lasts only once saved"; here it "is recorded only when the project is saved".
4. **One clause untrue.**
   - **True:** with the file inside the folder, `judge` gives a project-relative place at the save. After the rename `data_at` ends in `TargetRefused`, item 73's refusal, and `relinkOffer` gives the same choice.
   - **Untrue: "recorded only when the project is saved".** `open_project` writes `locations.json` for every re-link, inside the open, whatever the project's file holds. What waits for the save is the project's file. Until then `data_at` returns on the project's own place and never reads this computer's record. The same comment says, a few lines earlier, that the choice "is written inside the open".
5. OUT. Nothing leans on it. A trial merge in git's object store alone takes it out cleanly: one line changes, and the rest equals this head. The words are not the human's. For the next batch:

OLD
```
and the right file chosen there is recorded only when the project is saved.
```
NEW
```
and the right file chosen there is opened by the next Open project only once the project has been saved: until then it is in this computer's record alone, which data_at does not read while the project's file holds a place.
```
Clause check: "in this computer's record" is the `LOCATIONS` write in `open_project`; "does not read" is the early return in `data_at`; "once saved" is `judge` and both writes in `Projects::save`.

## e. Comment beside 132 (8e263b96f): IN
1. Kind 3, none of the ten.
2. Inside an HTML comment.
3. Says what was asked: where the calls are, and where the type is.
4. True. `DatasetRef`, `linked` and `check` are defined in kernel/src/dataset_ref.rs. `Projects::save` calls `linked` and `open_project` calls `check`, both in kernel/src/project/mod.rs. Session history and recovery call them too; the comment does not claim to be a full list.
5. IN. Nothing leans on it.

## f. Doc comment of the second folder's test (0beeae8b4): IN
1. Kind 3, none of the ten.
2. Three `///` lines, no code.
3. Names the two files, as asked, and no more.
4. True. The test reads `FOLDERS` and `LOCATIONS` (`folders.json`, `locations.json`) of the original before and after the copy's open and asserts them equal. It compares nothing else of that machine folder. "By it" is right: the reading comes after the `same` answer.
5. IN. Nothing leans on it.

## g. RESULTS, Q4 of 2026-12-28 (21448e7eb): IN
1. Kind 1, none of the ten. No new figure.
2. Prose only.
3. Equal by script: OLD occurs once in the parent, and nothing else changes.
4. True. The table above it gives P at the head alone: 241.0 and 537.5 ms. The base stands further down, under "Two further readings": 225.7 and 499.5 ms. The target is one vsync interval, 16.9 ms there, and that part says the same of both sides.
5. IN. Nothing leans on it.

## The batch
- **Count:** 14 added, 15 removed, 29 in four files. An empty first commit and seven more, one item each. Every changed line belongs to its item.
- **What reads the files:** `verify-cites` and `verify-quotes` read the text; both are green. `rotate-plan-summaries.mjs` looks in the limitations list for item numbers; none changed. The source-scanning shell tests, `noCoordinateLeak.test.ts` among them, read tileResidentSet.ts and passed in CI. Neither the site nor the bundle reads any of the four.
- **Line references:** I ran `git grep` outside state/ for each file name followed by a line number.
  - Only tileResidentSet.ts changes length, one line shorter below the comment. The other three keep theirs.
  - Of the unpinned references into it, the one in FILTER-84-85's form still lands on this method's comment. Those further down (RESIDENCY-DEBT-1B, RESULTS, ENTRY-66B, the 1a spike) were already stale at the base. The rest are pinned to a commit or stand above the change.
  - This batch breaks none that I found.
- **Open pull requests,** each against its own merge base:
  - 530 changes items 66 and 109; 493 changes item 108.
  - 469 and 477 change items 36 and 38, a line near 52, and new items; in RESULTS each adds one block above Q4.
  - None touches 76, 130, 131 or 132, and none touches the other two files. The body's sentences on them are true.
  - Its sentence on the first turn of the question at an open agrees with ADV-2026-12-31-11 item 10. That branch has not removed bullet 14 yet.
- **Posture:** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.
- **Checks:** I rest on checks.log: four cite runs and one quote run, all exit 0.
- **CI:** the pushed branch stands at this head, and all twenty rows pass. The longest is "cargo test --workspace (windows-latest)", pass, 22m24s. I did not read end times.
- **Commit messages:** each of the eight has one sign-off line and one model trailer; no email in the text.

**Documentation, before the merge**
- Revert e47604fca. In the body, say that d is out and why, and correct "seven items", "Five comments" and "29 lines" (27 after the revert).
- The body still says "Not gated yet" and has empty answer cells.

**Not checked:** no app, build, test or mutation was run. I did not run the cite and quote checks again, open part2.jsonl, or read every pinned reference. The trial merge left one loose object in the repository's store and changed no file or branch.

REPORT PATH: state/consults/gates/2026-12-31-light-lane-batch-8-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
