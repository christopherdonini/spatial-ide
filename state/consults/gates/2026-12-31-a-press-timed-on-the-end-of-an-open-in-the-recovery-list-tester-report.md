A PRESS ON THE END OF AN OPEN, at 088745ee7: cases read 7 of 7; cases in which a Discard covers part of an aimed control that is not that Discard D1 (260: 161.23x6 px; 200: 145x27), D2 (260: 161.23x21; 200: 145x21), D3 (200: 145x25), A1 (200: 153.55x12); presses that discarded a session that was not aimed at 272 of 360 (no trial aimed at a Discard; 79 of the 272 removed another entry's session than the aimed one, 193 the aimed entry's own); latest begin of such a press after the change 501 ms; presses that met another entry's Recover 32 of 360 clicked it (4 more met it on release only); down and up on two sides of the change fired a click 28 of 36, none on a button; windows lost 0.

Windows/WebView2, tauri dev debug app, 1366x768. No claim against docs/08. Model: Sonnet 5.6 (claude-sonnet-5-6); override: none; context: compacted earlier in my run, and I went on from the summary.

PART 1. "Before" = last frame while the request ran. "After" = first frame after it ended. Box as x,y WxH. C = centre covered.
| Case | px | Aimed (before) | What "after" has over it |
|---|---|---|---|
| D1 | 260 | Recover b 20,454 165.69x21 | Discard a 161.23x6 |
| D1 | 200 | Recover b 20,547 160x36 | Discard a 145x27 C |
| D2 | 260 | Recover a 20,378; b 20,507 (165.69x21) | same entry's Discard 161.23x21 C, both |
| D2 | 200 | Recover a 20,441; b 20,621 (145x36) | same entry's Discard 145x21 C; itself 145x7 |
| D3 (Save before, line drawn) | 260 | Recover a 20,404; b 20,533 | a: nothing; b: Zoom to layer 43.13x1 |
| D3 (same) | 200 | Recover a 20,467; b 20,647 (145x36) | same entry's Discard 145x25 C |
| D3 (no Save before, line drawn) | 260 | Recover a 20,351; b 20,480 | only itself 165.69x19 C |
| D3 (same) | 200 | Recover a 20,393; b 20,573 | only itself 160x34 C |
| D4 | 260 | Recover a 20,325; b 20,454 | nothing |
| D4 | 200 | Recover a 20,367; b 20,547 | itself 160x12; nothing once the own offer arrives (104 ms) |
| A1 | 260 | list Cancel 16,483 157.55x21 | Recover b 153.55x16 C |
| A1 | 200 | list Cancel 16,606 157.55x21 | Discard b 153.55x12 C; Recover b 153.55x1 |
| A2, no identity line | 260 | Discard a 20,354; b 20,483 | same entry's Recover 161.23x16 C |
| A2, no identity line | 200 | Discard a 20,411; b 20,591 | same entry's Recover 160x16; itself 160x12 |
| A2, identity line | both | Discard a, b | nothing |
| A3 | 260 | Discard a 20,407; b 20,536 | same entry's Recover 161.23x18 C |
| A3 | 200 | Discard a 20,485; b 20,665 | same entry's Recover 145x27 C |

- No covering control was `disabled` or had `aria-disabled` in "after".
- While an open ran, all four list buttons were enabled. While a Recover ran (A1), all four were disabled and only Cancel was enabled.
- Watched to one second of stillness, only D4 changed after the first "after" frame. Its own offer arrives at 185 ms (260 px, the start list does not move) and at 104 ms (200 px, the list narrows 200 to 185 and moves 21 px down).

PART 2. Real input by the debugger. Each row has 15 trials at 0 to 400 ms (3 per time) and 3 trials begun to land 40 ms before the end. Spots are from the "before" boxes. "disc a" = session a discarded.
| Case/px, aimed | spot | 0, 50, 100, 200, 400 ms | the -40 trials (real down, ms) |
|---|---|---|---|
| D1/260 Rec b | covered 101,457 | 15 disc a | 3 nothing |
| | centre 103,465 | 15 nothing (empty list) | 3 nothing |
| D1/200 Rec b | covered 93,561 | 15 disc a | 2 disc a (-13, -10), 1 nothing |
| | centre 100,565 | 15 disc a | 3 nothing |
| D2/260 Rec a | covered 101,389 | 15 disc a | 3 nothing |
| | centre 103,389 | 15 disc a | 1 disc a (0), 2 nothing |
| D2/260 Rec b | covered 101,518 | 15 disc b | 1 disc b (+70), 2 nothing |
| | centre 103,518 | 15 disc b | 1 disc b (-1), 2 nothing |
| D2/200 Rec a | covered 93,467 | 15 disc a | 1 disc a (-14), 2 nothing |
| | centre 93,459 | 15 disc a | 1 disc a (0), 2 nothing |
| D2/200 Rec b | covered 93,647 | 15 disc b | 1 disc b (-8), 2 nothing |
| | centre 93,639 | 15 disc b | 1 disc b (-3), 2 nothing |
| D3/200 Rec a | covered 93,480 | 15 disc a | 2 disc a (+47, +22), 1 nothing |
| | centre 93,485 | 15 disc a | 2 recovered a (-216, -187: both ends before the change), 1 nothing |
| D3/200 Rec b | covered 93,660 | 15 disc b | 3 disc b (+74, +62, -14) |
| | centre 93,665 | 15 disc b | 2 recovered b (-221, -462), 1 disc b (+89) |
| A1/260 Cancel | covered 97,491 | 15 recovered b | 1 recovered b (-15), 2 no click |
| | centre 95,494 | 15 recovered b | 1 recovered b (+1), 2 no click |
| A1/200 Cancel | covered 97,621 | 15 disc b | 1 disc b (-7), 2 no click |
| | centre 95,617 | 15 disc b | 1 disc b (-16), 2 no click |

- In A1 entry a was recovered by the first press in every trial. Where the second press clicked b's button, the list then left the screen (both entries answered); b's record was gone only for Discard.
- "Nothing" in a two-sided press: the down hit the "before" control, the up hit the "after" one, and the click, if any, went to the list or entry that holds both. A1: no click.
- Each trial's down element, up element, click target, list answers and times are in D:/wt-data/dn-1231/facts/part2.jsonl.

HOW FINE. Times are the page's clock: the press's event time stamp minus the first animation frame that saw the request ended. Real values: "0" 2 to 44 ms (mostly 2 to 4), "50" 47 to 75, "100" 98 to 125, "200" 198 to 223, "400" 397 to 501, "-40" -462 to +89. The -40 press is aimed from the expected length of the request, which varies. Down to up was 82 to 520 ms (80 asked). The layout changes a little before that frame's callback, so a small negative time can already land on the new layout. No trial is thrown away.

PART 3. How long "before" stood, from the request's start to the first "after" frame, ms.
| Case | small file | 100,000 features |
|---|---|---|
| D1 | 82-160 (press runs 59-220, median 90) | not measured: no 100k file brings the identity line |
| D2 | 118-165 (116-787, median 164) | 163-181 |
| D3 | only with the 2,000,000-row file: Save before 315-414 (344-985, median 458); no Save 603, 686 | 105-137, no line drawn, so not D3 |
| D4 | 168, 205 | 233-314, no line drawn |
| A1 | 83-197 (100-214, median 137) | 220-408, line drawn in 1 of 3 |
| A2 | 73-160 | no identity line: 105-137 (the same open) |
| A3 | 116-164 | not measured |
Announced before it comes: nothing says the list will move. In an open, Cancel appears at once (it moves the list down), the button reads "Opening…" or "Opening project…", and after 200 ms a line with a spinner shows. In a Recover, the list's buttons go disabled and its Cancel appears.

PICTURES (all 200 px; all looked at; no person's name or profile path; some cut file paths in a layer row), in D:/wt-data/dn-1231/shots: D1-w200-before.png / -after.png; D2-w200-; A1-w200-; D3b-w200- (D3 with Save). "Before" is a screencast frame 15 to 242 ms before the end; "after" a screenshot. Webview only, without the native title bar.

DEPARTURES
- Opens start by the DEV hooks, not a press. A1 starts by a real press.
- Fresh copy: inside one app run the records were copied again under new `unsaved-` names and the page reloaded, up to 90 trials per run.
- A page listener would have stopped a click on Open, Open project or Save project (to keep a system dialog shut). No press clicked one.
- The driver is new (D:/wt-data/dn-1231/drv.mjs); hold.sh and close.ps1 are adapted or copied from the old folder.
- Hold 1 measured nothing: my preparation step used a column the 100k file lacks. In hold 2, D4 answered "not_found" because my store lacked the project's machine record; those two D4 runs stay in facts/part1.jsonl and are not used. D4 was redone in hold 3.
- The 100k project's record did not become its own offer; its D4 time was taken with three entries in the start list.
- D3 was taken with skp-filter-cancel-late-match.parquet (2M rows). Eight of its opens without Save before drew no line (202-228 ms); they are not counted as D3.

NOT DONE
- No presses where only the same entry's Recover covers an aimed Discard (A2 without identity line, A3): the order's condition is a Discard or another entry's Recover. No presses for D4, D3 without Save, or D3 at 260.
- The 100k times marked "not measured" above.

CHECKS. Harness: the real app and its own controls, opens by DEV hooks (departure above); each claim comes from facts/*.jsonl; each line describes this commit; each trial reached its outcome reading, and setup asserted two entries. e2e/out/app.log was 0 bytes after every launch, so I say nothing of panic lines. No page error. At the end nothing of mine runs, port free, checkout detached at 088745ee7, `git status --porcelain` empty. Debug build in hold 1 compiled no DuckDB.

HOLDS (date -u; load at begin, percent)
- h1 asked 00:45:57, 01:01:35 to 01:18:38, load 100
- h2 asked 01:19:03, 01:27:23 to 01:39:40, load 33
- h3 asked 01:40:28, 02:11:36 to 02:53:13, load 70
- h4 asked 02:55:10, 03:28:14 to 03:33:59, load 96
Floors held.

REPORT PATH: state/consults/gates/2026-12-31-a-press-timed-on-the-end-of-an-open-in-the-recovery-list-tester-report.md
No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
