A DISCARD ASKS FIRST, in the app at e858ae128: trials 20 of 20 counted, rows not shown none; records gone without an answer 0; answers that removed another record 0; blocks over the pressed point 0; second presses that reached an answer 0; buttons outside the window 0; K the click answered Discard and the named record's folder went, 2 of 2; recover.mjs 0; stops met none; windows lost none.

REPORT PATH: state/consults/gates/2027-01-01-a-discard-asks-first-run-tester-report.md

TRIALS. Window 1366 x 768. Press times are ms from the first frame of "after", by the page's clock. In D rows both presses went down and up on the list's Discard of entry a; in A1 rows, of entry b. D1 aims at Recover b; D2 and D3 at Recover a; A1 at the list's Cancel. D3 is the Save-before open of the 2,000,000-row file with the open's line drawn. Panel inner size is the same at the press and at the reading in every trial (680 high). "kept" means both folders there.

| trial (row/width/delay) | presses | place line | end, clear px | panel at press and reading | folders |
|---|---|---|---|---|---|
| D1/260/0 | 3, 151 | 1 of 2 | top 163 | 260, no bar | kept |
| D1/260/100 | 114, 229 | 1 of 2 | top 163 | 260, no bar | kept |
| D1/260/400 | 400, 498 | 1 of 2 | top 163 | 260, no bar | kept |
| D1/200/0 | 2, 143 | 1 of 2 | top 197.5 | 185, bar 15 | kept |
| D1/200/100 | 99, 216 | 1 of 2 | top 197.5 | 185, bar 15 | kept |
| D1/200/400 | 403, 500 | 1 of 2 | top 197.5 | 185, bar 15 | kept |
| D1/200 answered | 99, 206 | 1 of 2 | top 197.5 | 185, bar 15 | a gone |
| D2/260/0 | 3, 139 | 1 of 2 | top 94.5 | 260, no bar | kept |
| D2/260/100 | 98, 317 | 1 of 2 | top 94.5 | 260, no bar | kept |
| D2/260/400 | 398, 496 | 1 of 2 | top 94.5 | 260, no bar | kept |
| D2/200/0 | 3, 251 | 1 of 2 | top 103.5 | 185, bar 15 | kept |
| D2/200/100 | 100, 253 | 1 of 2 | top 103.5 | 185, bar 15 | kept |
| D2/200/400 | 401, 501 | 1 of 2 | top 103.5 | 185, bar 15 | kept |
| D3/200/0 | 2, 117 | 1 of 2 | top 116.5 | 185, bar 15 | kept |
| D3/200/100 | 99, 662 | 1 of 2 | top 116.5 | 185, bar 15 | kept |
| D3/200/400 | 410, 643 | 1 of 2 | top 116.5 | 185, bar 15 | kept |
| A1/200/0 | 4, 151 | 2 of 2 | top 258 | 200, no bar | kept |
| A1/200/100 | 107, 220 | 2 of 2 | top 258 | 200, no bar | kept |
| A1/200/400 | 397, 491 | 2 of 2 | top 258 | 200, no bar | kept |
| A1/200 answered | 99, 207 | 2 of 2 | top 258 | 200, no bar | b gone |

No scroll bar came or went with a question. In all 20 a Discard's question stood after press 1 and after press 2. After each press the point held the list's Discard, never the block. After press 2 the focus was on the block and the Discard button was another element than the marked first one, 20 of 20: a new question. The place line counts the answered entry (A1, "Entry 2 of 2"). No question about changes came in a set-up.

THE TEXT. At both widths: not cut, not scrolled (scroll height equals client height, 178 at 260 and 232 at 200), entry's line in sight without scrolling. Words: "Entry n of 2 in this list:", "parcels-a.parquet (or b), last change Dec 30, 2026, 7:14 PM", "Discard removes the changes that the app keeps on this computer for this entry. The app has no Undo for that.", each with the placeholder tag. Boxes (x,y w x h). At 260: block 8,40 244x254; Keep 21,235 147x21; Discard 21,264 161x21. At 200: block 8,40 184x323; Keep 21,289 147x21; Discard 21,318 158x36. All buttons wholly inside the window.

ANSWERED (real click on the question's Discard)
- D1/200: question named entry 1, parcels-a; folder unsaved-00000009aaaaaaaaaaaaaaaaaaaaaaaa gone, b's there.
- A1/200: question named entry 2, parcels-b; folder unsaved-0000001abbbbbbbbbbbbbbbbbbbbbbbb gone, a's there.
Console: one discard_recoverable ok in each, none in any unanswered trial.

K (focus on the list's Discard of a, pointer resting at 100,693, no question standing; key, then click without moving)
- Enter: the question came at the bottom (block 8,397 184x323), its Discard under the pointer; the click answered it; unsaved-0000001caaaaaaaaaaaaaaaaaaaaaaaa gone, the one named.
- Space: the same; unsaved-0000001eaaaaaaaaaaaaaaaaaaaaaaaa gone, the one named.
This is what Amendment 1 item 3 tells.

SECTION 5's FALSIFIER, not met: no record went without an answer (folders read after each press and at each trial's end); no answer discarded another record (2 answered trials, 2 K); the block never covered the pressed point (readings above).
THE FOUR STOPS, none met: folder gone without an answer, no; another record removed, no; block over the point or second press on an answer, no; button outside the window, no.

recover.mjs, once, exit 0: RUN-1, RECOVER, DISCARD, A1, A2 all PASS.

BUILD AND HOLD. One hold, 2027-01-01T17:12:24Z to 17:22:47Z, released. npm run build exit 0. Warm-up 17:13:04Z to 17:17:05Z; program written 17:16:53Z, 92745728 bytes, inside it; 83 files newer under debug without incremental, 29 naming spatial-ide-shell, none naming libduckdb. The program did not change after the warm-up. Floor held at every reading. The window stayed in each of the warm-up and my 7 launches. Left running: nothing (app free, no listener). Checkout at the head, status empty.

PICTURES, whole window, looked at, each under 140 KB, in D:/wt-data/dn-0101/run/shots
- D1-w260-question.png: the question at the top left over the list's heading, entry 1 of 2, Keep and Discard; below it both entries with their buttons; map and inspector.
- D1-w200-question.png: the same at 200, Discard on two lines; the list has a scroll bar.
- A1-w200-question.png: entry 2 of 2, parcels-b; under the block "These changes were recovered." for a, then b with its buttons.
No person's name or profile path seen. A cut-off D:\wt-data path shows at the foot of the panel.

DEPARTURES AND GAPS
- Console rows: the class C rows showed no command name in my reading, so a recovery.discardAsked row is not shown by name.
- audit/ is empty: no audit file was written there in any launch. I did not look elsewhere.
- e2e/out/app.log was 0 bytes in every launch, so I say nothing about panic lines.
- appfree.sh ran before my own starts and before recover.mjs, not before its own starts (as agreed).
- Changed after part one, before the hold: facts appended not emptied, one driver log per run, spot runs counted, the hold kept on a driver fault only. No fault came; nothing changed once the run began.
- One spot run per row, none repeated. Each K had one try before to find the point. Set-up opens used the suites' openPath hook; presses and keys were Playwright's mouse and keyboard input.

WHAT THIS DOES NOT SHOW: a hand or the system's double-click setting; a press after the panel or window changed size; other window sizes or widths; other covered spots; a release build; macOS or Linux; the grades or the gates.

Harness classes: the product's page controls, plus the openPath hook for set-up; claims rest on D:/wt-data/dn-0101/run/facts/run.jsonl and logs/hold-1.log, logs/recover.log; statements are of this commit only; all 20 trials and both K reached their readings.
Scripts: drv.mjs, sum.mjs, hold.sh, env.sh, warmup.mjs, end-launch.ps1, q.mjs in D:/wt-data/dn-0101/run/tmp.
Model Sonnet 5.6 (claude-sonnet-5-6), no override. My context was compacted before part one.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
