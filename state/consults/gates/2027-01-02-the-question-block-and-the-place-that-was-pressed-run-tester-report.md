THE RUN at 7c003311e: R1 passed, R2 3 of 3, R3 passed, R4 3 of 3, R5 passed, R6 both buttons in a top-end block of 76 px, the second running 6 px past its lower edge, 2 px above the pressed place and not over it; open-over-changes exit 0, 10 of 10 PASS; recover exit 0, 5 of 5 PASS; stops met none; windows lost none.

Model observed: claude-sonnet-5-6 (Sonnet 5.6), no override. The same context as my earlier orders (compacted before this one); no handoff to another agent.

R1 TO R6. Layers 200 px, two entries. Boxes are left, top, width, height in page px; "max" is the greatest height. Trials are in the order R2, R4, R1, R3, R5, R6. No trial was thrown away or failed to count.

| Row | | window; panel rect | end, block, max | first / second button | pressed button | report (panel/window) | under resting pointer |
|---|---|---|---|---|---|---|---|
| R2 | before | 1366x348; 40-300 | top 8,40,184,196; 196 | 21,162,147,21 / 21,191,158,36 | 20,244,145,36 | 0/0 | Keep |
| R2 | after | 1366x349; 40-301 | top, same; 196 | same | 20,215,145,36 | 1/1 | Keep |
| R4 | before | 1366x348; 40-300 | top 8,40,184,200; 200 | 21,166,147,21 / 21,195,158,36 | 20,248,145,36 | 0/0 | Keep |
| R4 | after | 1366x388; 40-340 | top, same; 200 | same | 20,288,145,36 | 1/1 | b's Recover (pointer at the place) |
| R1 | before | 1366x768; 40-720 | bottom 8,397,184,323; 328 | 21,646,147,21 / 21,675,158,36 | 20,348,160,36 | 0/0 | Keep |
| R1 | after | same | bottom, same; 328 | same | 20,619,145,36 | 1/0 | Keep |
| R3 | before | 1366x768; 40-720 | bottom 8,397,184,323; 328 | as R1 | 20,348,160,36 | 0/0 | a's Discard (the place) |
| R3 | after | same | bottom, same; 328 | same | 20,619,145,36 | 1/0 | the list's box |
| R5 | before | 1366x768; 40-720 | bottom 8,392,184,328; 328 | 21,631,158,36 / 21,675,158,36 | 20,348,160,36 | 0/0 | a's Recover (the place) |
| R5 | after | same | bottom, same; 328 | same | 20,619,145,36 | 1/0 | the panel's ground |

Every trial: the question stood at the click, both record folders stood after it.
R2 #1: click without moving on Keep; the app took Keep; block 8 px from the place.
R2 #2: the same; Keep; 8 px.
R2 #3: the same; Keep; 8 px.
R4 #1: second click at the place met b's Recover; no answer to the question, no discard row; one recover_session row, so that Recover acted, and the question no longer stood; 8 px.
R4 #2: the same.
R4 #3: the same.
R1 #1: Keep under the resting pointer; the app took Keep; 13 px.
R3 #1: click at the place met the list, no button of the question; no answer, the question still stood; 13 px.
R5 #1: click at the place met the panel's ground; no answer, no recover_session row, the question still stood; 8 px.

R1, R3 AND R5 ARE NO EVENT OF THE PRODUCT. The driver put empty boxes of its own into the panel, before the list. At 1366x768 the pressed button (a's Discard at 20,382; with a file open, a's Recover at 20,391) stands below the panel's middle, so the question would start at the top. So before the press a box with a negative margin pulled the list up (34 px for R1 and R3, 43 px for R5) until the button stood at top 348. That box stayed. The move was a second box of 250 px, put in while the question stood; the scroll bar came and the panel reported.
Worked out, not seen, for the old code (placeQuestion on the button as it then stands, panel 40-720, button 619-655): room above 579, below 65, so the top end, max 571.
R1: natural height 323, block 40-363. The other end: the trial counts.
R3: the same block covers the place 348-384 (from 348 to 363): counts.
R5: natural height 328, block 40-368, covers the place: counts.
That the old code fails these three stays worked out.

R2 was made by the earlier run's acts (list wheeled before the press so the button is near the panel's lower edge; wheel 29 over the list; back on Keep; window 1 px higher). R4: b's Discard, pointer to Keep, window 40 px higher, pointer to the place, click.

R6, one reading, window 1366x228, panel 140 px (40-180): block top end, 40-116, max 76; Keep 57-78; Discard 86-122; place of the press 124-160.

The case this piece does not cure (window made lower) was not tried and no trial met it.

THE SUITES, each whole, once.
open-over-changes.mjs, exit 0: E9a, E9b, E1 (26 cells), E2 to E8 all PASS. Its last line says the three fixtures' sha256 are unchanged.
recover.mjs, exit 0: RUN-1, RECOVER, DISCARD, A1, A2 all PASS. Its last line is A2 PASS, window 1366x768, Layers 200.
Neither left an app open (nothing listened on 9223 or 5180 after each). Copies in D:/wt-data/question-build-0101/run/out and logs (standard output and error apart, app.log, the recover results file).

THE BUILD AND THE HOLD
Checkout D:/wt/question-build-0101 at 7c003311ed143ef548ea0c11c316880e36268519, status empty at begin and end. Build folder D:/wt-targets/keep-0101, reused; npm run build, one warm-up start. Program time 2027-01-02T00:50:16Z after the warm-up, unchanged after every later launch.
One hold, asked 00:34:30Z, begun 00:45:22Z, ended 01:19:45Z, work code 0, released with code 0. Floor held at every reading. App free at the end; nothing of mine runs.
Launches: warm-up, my rows driver, and the suites' own; the window stayed in the first two, and no suite reported a lost window.
app.log stayed at 0 bytes, so I say nothing about panic lines. Of my audit files only the one of open-over-changes was written.

DEPARTURES
1. The preparing box with the negative margin, above. The form names a box put in or taken out; this set-up needs one before the press and another for the move.
2. R6 at 228 px window height, my choice for a panel under 150.
Nothing else.

PICTURE (one, looked at; no name or profile path): D:/wt-data/question-build-0101/run/shots/R3-block-over-the-moved-button.png. The block stands at the bottom over the list that the driver's box moved down; the empty space above the list is that box, and the pointer is not drawn. No trial ended otherwise than its row says, so there is no second picture.
Driver and facts: D:/wt-data/question-build-0101/run/tmp/q.mjs and hold.sh; D:/wt-data/question-build-0101/run/facts/part1-main.jsonl.

THE FOUR FAILURE CLASSES. Interface: real mouse and wheel on the product's buttons; the page hook only opened small.parquet for R5; R1, R3, R5 use the driver's boxes as said. Results: the figures are from the logs and facts named above; no results file of the repository was written. Operator-facing lines: none written. Assertions: every trial reached its click and its reading of the Console and the folders, and the counting conditions were tested in the script before a trial was called passed.

WHAT THIS DOES NOT SHOW: that the product itself makes the move of R1, R3 or R5; the old code failing those three; Layers at other widths, other entry counts, other window sizes; a release build; macOS or Linux; other zoom or scale; keyboard or touch; anything about speed.

REPORT PATH: state/consults/gates/2027-01-02-the-question-block-and-the-place-that-was-pressed-run-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
