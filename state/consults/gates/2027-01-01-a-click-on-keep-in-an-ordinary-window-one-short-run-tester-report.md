ONE RUN in the app at ddbb59999: in an ordinary window, Discard under a pointer on Keep seen at both (at 200 not in 768, only in a higher window), by 20, 25, 29, 33 px (260, window 768) and 20, 25, 29, 33, 40 px (200, window 868); clicks that answered Discard 13 of 14; with the real window made lower same; after the panel's width seen; an open's question seen in windows 768 (260), 886 (200), 348 (both); stops met one (my own window script, part 1 step C, exit 3; run again in a second hold); windows lost none.

Model observed: claude-sonnet-5-6 (Sonnet 5.6), no override. Context was compacted in earlier orders and once after I read this order; no handoff to another agent.

PART 1. Panel top 40. Keep is 147x21 at left 21. Discard at left 21 is 161x21 (260) or 158x36 (200). "y" is the top edge. The list's top was 146 in every reading here.

Which entry: at 260, 768, entry a puts the question at the bottom (block y466 h254; a's Discard was y325); b puts it at the top. At 200, 768, both a (button y382 h36) and b (y562 h36) put it at the top (block y40 h323, panel 40 to 720). Nearest height for a at the bottom: 808.

Step A (before -> after; readings without a click):
260, window 768. Before: bottom, block 466, Keep 661, Discard 690, under Keep.
d10: bottom, 456/651/680, Keep
d20: bottom, 446/641/670, DISCARD
d25: bottom, 441/636/665, DISCARD
d29: bottom, 437/632/661, DISCARD
d33: bottom, 433/628/657, DISCARD
d40: bottom, 426/621/650, block text
d60: bottom, 406/601/630, status bar
29 higher: bottom, 495/690/719, block text

200, window 808 (nearest). Before: bottom, block 437 h323, Keep 686, Discard 715.
d10, 20, 25, 29, 33, 40, 60: each flips to top, 40/289/318; under the panel, not a button
29 higher: bottom, 466/715/744, block text

200, window 868 (60 above nearest; added by me). Before: bottom, block 497 h323, Keep 746, Discard 775.
d10: bottom, 487/736/765, Keep
d20: 477/726/755, DISCARD
d25: 472/721/750, DISCARD
d29: 468/717/746, DISCARD
d33: 464/713/742, DISCARD
d40: 457/706/735, DISCARD
d60: 437/686/715, block text
29 higher: 526/775/804, block text

Worked out, not run (px lower, from-to): pointer in Keep's middle / upper edge / lower edge.
260, window 768: 19-39 / 29-49 / 9-29.
200, window 868: 19-54 / 29-60 / 9-44. Beyond 60 the window is under 808 and the question flips to the top. For the same reason, a 29 px lowering at 200 needs a window of about 837 or more beforehand (worked out).

Step B (one click, pointer not moved; every trial counted, the question stood; answer read from the Console's answer row and the discard_recoverable row):
260/768, 29 #1: Discard; entry a's folder gone
260/768, 29 #2: Discard; gone
260/768, 29 #3: Discard; gone
260/768, 25 #1: Discard; gone
260/768, 25 #2: Discard; gone
260/768, 25 #3: Discard; gone
200/808, 29 #1: no answer, question still stood (panel under pointer); folder kept
200/868, 29 #1: Discard; gone
200/868, 29 #2: Discard; gone
200/868, 29 #3: Discard; gone
200/868, 25 #1: Discard; gone
200/868, 25 #2: Discard; gone
200/868, 25 #3: Discard; gone

Step C, the real window, 260, page 1366x768, no page-size call in that launch: the window made 29 px lower from outside (SetWindowPos). Page height 739; boxes the same as above (437/632/661); Discard under the pointer.
260 real window, 29 #1: Discard; gone

PART 2, 1366x348, entry a, wheel 29 over the list, back onto Keep (top block y40 h211 at 260, h196 at 200), then one key step of the width:
260 ArrowLeft (244 wide): block h224, Keep y205; under block text. No click.
260 ArrowRight (276): h182, Keep y163, Discard y192; DISCARD. #1, #2, #3: Discard; folder gone.
200 ArrowLeft: 200 did not change (minimum); Keep stays under.
200 ArrowRight (216): h146, Keep y127, Discard y156; DISCARD. #1, #2, #3: Discard; folder gone.
In the app the block's height changes with the width, unlike the model page in the words report.

PART 3. Set-up: small.parquet opened, filter zone = 'residential' applied; the open was begun by entry a's Recover.
260/768, no scroll: bottom, block 410 h310, first button y661, other y690; 29 lower: 381, 632, 661; under "Open anyway". One click: opened.
200/768, no scroll: top side; 29 lower: under block text. No click.
200/826 (nearest height): 29 lower flips to top; not under a button.
200/886: bottom, first button y749 -> 720, other 793 -> 764; under "Open anyway". One click: opened. Worked out for the middle: 26-60 px. At 260/768: 19-39 px.
260/348, wheel 29, back, 1 px taller: top, Keep y192 -> 163; under "Open anyway". One click: opened.
200/348, the same: Keep y147 -> 118; under "Open anyway". One click: opened.
"Opened" means, for all 4: one recover_session row, the panel outside the list names parcels-a.parquet and no longer small.parquet, so small's view and filter are gone. The filter seen afterwards is the record's own, which has the same words as the one I set.

IN PLAIN WORDS. A user presses the Discard of an entry in the upper half of the panel, rests on Keep, the window becomes some 20 to 39 px lower, and the user clicks. Then the click discards.
Ways to change the height with the pointer on Keep (from what I know; none tried except the outside call of step C, no machine setting changed): dragging the bottom edge up and coming back to Keep (a drag of the top edge leaves the bottom-anchored buttons where they are on the screen); restore, maximise or snap shortcuts, if the two heights differ by an amount in the range; a taskbar that appears or changes size under a maximised window; a display or scale change, or docking. The keyboard's window-size mode moves the pointer itself, so the user would have to bring it back. A program or the system can do it without any act of the user; step C is a program doing so.
Tried without result: 10, 40, 60 px lower and 29 higher at 260; every amount at 200/808; one step narrower at both widths; the open's question at 200 in 768 and 826.

THE RUN
Checkout D:/wt/ed-build-0101 at ddbb5999999854e0efcc38276d10f01cb4c4c56b, status empty at begin and end of both holds. Build folder D:/wt-targets/keep-0101, new; npm run build and one warm-up start. No compiler-line check was run.
Program time: 2027-01-01T22:14:50Z after the warm-up; 2027-01-01T22:17:54Z after the first launch of part 1 (the one allowed change); unchanged after that.
Hold 1: 21:57:35Z to 22:21:39Z (work code 3). Hold 2: 22:22:21Z to 22:26:10Z (code 0). Both released with code 0. Floor held at every reading. App free at the end; nothing of mine runs.
Launches: part 1, part c (failed), part c, part 2, part 3, plus the warm-up; the window stayed in each. app.log stayed at 0 bytes, so I say nothing about panic lines.

DEPARTURES
1. My window script found two visible windows of the launch and refused. I changed it to take the one whose client area has the page's size. The second hold was for that fault, not for lack of time, which is the case the order names.
2. The window is found among descendants of my driver's process id, with that size as a second criterion.
3. Added: step A and B at 868, part 3 at 826 and 886, because at the nearest height any lowering flips the side.
4. The floor after the program's change was read when part 1's app ended, not directly after its start.
5. Two pictures of 200/808 moved to tmp/ so that at most four remain (three remain).

PICTURES, in D:/wt-data/keep-0101/run/shots (looked at; no name or profile path): w260-768-question-before-pointer-on-keep.png; w260-768-window-29-lower.png (Discard where Keep was; the pointer is not drawn); w260-low-window-open-question.png.
Driver and facts: D:/wt-data/keep-0101/run/tmp/k2.mjs, win.ps1; D:/wt-data/keep-0101/run/facts.

THE FOUR FAILURE CLASSES. Interface: real mouse and keys on the product's buttons; the page hook only opened small.parquet for the set-up; parts 1 to 3 size the page, step C the real window. Results: the figures here are from the logs and facts files named above; no results file of the repository was written. Operator-facing lines: none written. Assertions: each click trial checked that the question stood and read the answer rows and the folders.

WHAT THIS DOES NOT SHOW: a release build; other platforms, scales or text sizes; that a hand does any of the ways above; amounts marked worked out; heights or widths not listed. Two entries only. No grade, sentence or cure offered.

REPORT PATH: state/consults/gates/2027-01-01-a-click-on-keep-in-an-ordinary-window-one-short-run-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
