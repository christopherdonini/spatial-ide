Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-63. The second v0.2 twin (a failed tile is asked for again): its words, after both build gates. The branch takes item 107, rows L5 and L6, and the reviewer's words for the README sentence.

Read by me, on main at 98164aae131f51742cacd781dfbb4ed952fccdd8: the form's section 2.4 and its Amendment 1; the reviewer's build gate in its verdict, its check 7, its findings and its list for the advisor; the architect's build gate in its verdict and its lines on item 107, item 97 and item 98; the first lines of the tester's report. By my script: the branch at 5615a541d301f35889fdf291fcca11a4df56daca holds the limitations file and the walkthrough as its base d1769d5cc11063c04f0d6bf8fdf111ebdc01d922 does; each Old below stands once; each New of rows L5 and L6 stands once in the form. Not read: the product diff and the gates' other checks, which wait for the merge check.

Both build gates ended PASS WITH NOTES at that head with nothing blocking. Both find no untrue clause in the note, item 107, rows L5 and L6. Both say posture (a), (b) and (c): changes nothing.

1. Item 107 for the branch. The bold line and the paragraph are main's at 8b6226adb3cc338e4f024a8057f2e84ea21baf89, byte for byte, with the form's two sentences added at the paragraph's end. Main's later words for the item do not go in. The comment's words are mine; its last sentence names the three ways both gates ask for. The four lines stand at the end of the file, after one empty line, and the file ends with one line end. They are 1987 bytes, sha256 c80d37e014585aa9e8979d5ca00ab9a135b61a25bd4db162ed21aa0901a93ed3; without the first line and the comment, 1041 bytes.

```
<!-- A line at column 0, so that item 107 starts its own list and renders as 107 (as for item 42, PR #215 gate 1, D-2). -->
107. **When a row that cannot be read stops the loading of an area of the map, rows that come before it can be missing from the map too.**
    Item 31 names rows that stop a stream. A row whose stored geometry is cut short stops it too. The rows of an area are sent in batches, and those collected for the next batch when such a row is met are not sent. So a feature that can be read can be missing because it lies in the same area as one that cannot. When loading comes to rest after such a stop, with that area in view and within the render budget, the status line says *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* A later pan or zoom over that area asks for it again. That sentence is not shown while the area loads, and it comes back when the same row stops it again. Near the render budget the map can cut that new load short before it reaches the row. The status line then says that parts of the view are not drawn, and it can go on saying so while that area is in view (item 98).
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words. The bold line, and the paragraph but for its last two sentences, are item 107 of main at 8b6226adb, ruled in ADV-2026-12-22-37 (item 3) and ADV-2026-12-23-06 (items 2 and 3). The last two sentences came with the second v0.2 twin on this branch (PLAN node twin-v0-2-a-failed-tile-is-asked-for-again), ruled in ADV-2026-12-24-63 from both of its build gates (state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-build-gate-architect.md and the reviewer's gate beside it, both on main). The new ask for the area can be put off when the queue of tiles to fetch is full, while the view is over its render budget with no room left, or by the pan of item 97; the area is then asked for at a later plan. -->
```

2. Row L5 of the walkthrough.

   Old: while the complete status or the partial one (string 6) it sent last is still standing
   New: while the complete status, the partial one (string 6) or the failed-load one (string 5) it sent last is still standing

3. Row L6 of the walkthrough.

   Old: is NOT reachable on demand without fault injection and is deliberately not staged here; it is ruled and unit-pinned.
   New: is reachable with a file that holds a row the app cannot read, as `npm run e2e:broken-row` does with `broken-last-row.parquet`, and is deliberately not staged here; it is ruled and unit-pinned.

4. The README of the suites, the reviewer's words of its finding D1, since the sentence as it stands is not true of a built exe that listens on the port. The second half rests on reading and not on a run; the closing amendment says so.

   Old: When an app already listens on the debug port, `lib.mjs` attaches to it and the suite refuses that app itself, with exit 2, before any check.
   New: When an app started by `tauri dev` already listens on the debug port, `lib.mjs` attaches to it and the suite refuses that app itself, with exit 2, before any check; when a built exe listens there, `lib.mjs` finds no page of the dev app within 60 s and the run ends with that error and exit 1.

5. Item 98 is not changed. The body of the pull request says what both gates name: other tiles that wait are held while a tile cut short by the budget is in view.

6. ADR-028's note stays as fenced. The nit on the comment at the clearing of the tiles that ended short is left, as the reviewer says.

7. One commit of words, by a worker. Then the reviewer's narrow read at the new head: the comment of item 1 clause by clause, since its words are mine, the four texts against these fences, and nothing else changed after 5615a541d. Then the closing amendment and the pull request against `release/v0.2`. The merge waits for the macOS job's result.

8. At the later merge of `release/v0.2` into main, main's item 107 stands, as its row L6 does by ADV-2026-12-24-52.

Work this ruling orders: the words commit on the twin's branch; the reviewer's narrow read; the closing amendment; the pull request.
