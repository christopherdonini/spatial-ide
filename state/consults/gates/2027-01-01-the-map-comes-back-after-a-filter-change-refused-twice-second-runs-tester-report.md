THE EMPTY MAP at 013d20085, second runs: E1 pass, E2 pass, E3 pass, E4 pass, E5 pass; regression pass, filter-panel pass, colour pass, failed-first-look pass; whole check 0; VOID 0; windows lost none.

RUNS (2027-01-01, UTC; each once, fresh launch, all exit 0; logs in D:/wt-data/nf2-build-0101/runs2/logs). Long result lines are cut to their verdict.
- E1 09:07:37Z to 09:07:58Z. "E1 as the column head has it". Status "The map couldn’t load data from this file. Reopen the file to try again."; cancel rows ok. Refused-look lines: none. Same as first report.
- E2 09:08:01Z to 09:08:30Z. "E2 as the column head has it". After four failures, that same sentence; fifth not refused; then "Showing 19097 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas." Refused-look lines: none. Same, but one record_step Console row stands in another place.
- E3 09:08:33Z to 09:09:04Z. "E3 as the column head has it". No refusal; "Applied: id >= 1"; field "id >= 1"; status the 19097 sentence. Refused-look lines: none. E3-filter-panel-1798794528.png shows the filter field, Apply, Clear, the applied line, no refusal box. Same.
- E4 09:09:06Z to 09:10:14Z. "E4 as the column head has it". Four tickets given back ok; 2 refused rows; "The map couldn’t load data for this view. Pan or zoom to try again." inside the window; "Applied: id >= 0"; 0 requests in the 5 s. After the pan 22 batch lines; "Filling has finished for this view. 9526 features loaded, including any outside the view. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them." Refused-look lines, two, each:
  candidate-look-refused initial-untiled-look: engine.connections_exhausted {"class":"stream","capacity":"4"} filter=set area=none
  E4-window-refused-1798794557.png: map empty, the sentence in the bottom strip, field id >= 1, applied id >= 0. E4-window-after-pan-1798794557.png: features in the upper part of the map; the two-line status pushes the source-watch line partly below the window's edge. Same.
- E5 09:10:16Z to 09:11:00Z. "E5 as the column head has it". 2 refused rows; the same not-loaded sentence inside the window; no applied line; 0 requests in the 5 s. After the pan one look with no area, 64 batch lines, the 19097 sentence. Refused-look lines:
  candidate-look-refused initial-untiled-look: engine.connections_exhausted {"class":"stream","capacity":"4"} filter=set area=none
  candidate-look-refused initial-untiled-look: engine.connections_exhausted {"class":"stream","capacity":"4"} filter=none area=none
  E5-window-refused-1798794628.png: map empty, the sentence, and a red box starting under Apply and Clear, cut off by the panel so its text is unseen. E5-window-after-pan-1798794628.png: features drawn, the sentence gone, the red box still partly there. Same.
- All five pictures are byte-identical to the first runs' pictures.
- regression 09:11:02Z to 09:16:13Z. 17 steps PASS (A1', A3', A4', A5'/A6', A7', A8', A9', K6, K7, CURSOR', FIND', MP', PT', LN', B2'/B3', ABSENTCRS', C2'/C3'), NET' INFO. Same verdicts; K7's text counts the render trace quiet on 9 of 15 notches, first run 6.
- filter-panel 09:16:21Z to 09:17:16Z. OPEN, PANEL', PANELREFUSE', CLEAR', FIND' PASS. Same.
- colour 09:17:20Z to 09:18:10Z. PB-E1, PB-E5, PB-E2, PB-E3, PB-E4 PASS. Same.
- failed-first-look 09:18:13Z to 09:19:04Z. "8/8 PASS" (E1, E-B1, E2, E-B2, E3, E-B3, E4, E5). Same.
- Window: E1 to E5 each print "the window stayed: true; page errors: 0"; the other four suites print no such line.

WHOLE CHECK, 09:19:08Z to 09:22:44Z, exit 0. Test files 165 passed (165); tests 2071 passed (2071). Residency trace: 76 passed, 0 failed. Citation integrity: 29 citation-adjacent quotes checked across 5 files; 30 passed, 0 failed. Verdict test: 7 tests, 7 pass, 0 fail. Scratch store: 23 tests, 23 pass, 0 fail. HEAD and empty status as ordered afterwards.

BUILD AND HOLD
- npm run build exit 0. Warm-up 09:02:18Z to 09:06:12Z, exit 0. Program time before 05:35:11.961Z (the first runs' build), after 09:05:57.547Z, inside the warm-up; 92760064 bytes both. The list (51 files) names spatial-ide-shell, spatial-engine, spatial-kernel; no libduckdb-sys.
- The program time was the same before and after all nine runs and after the check: the further compile you expected did not happen.
- Hold asked 08:34:49Z, began 09:01:23Z, ended 09:22:47Z, release exit 0. Floor held at every reading (begin, after npm run build, after the warm-up, last).
- Left running: nothing; no spatial-ide-shell and no listener on 9223 or 5180 (09:23:44Z). regression and filter-panel left their apps open; each was ended by the id of its own launch with its children (76064 and 47824, 19 processes each).
- Worktree at 013d20085842380d07acb27167295c3c7468b5ab, status empty. app.log is 0 bytes, so nothing is said of panic lines.

DEPARTURES AND HARNESS
- In my copies, run() was rewritten for your one-compile rule, a VOID re-run and the lost-window reading (none was used), and the body script is new.
- regression's ABSENTCRS' line is not quoted: it prints an account name.
- Model: Sonnet 5.6 (claude-sonnet-5-6), tester-high; no override known to me. Handoff: my context was compacted between the first report and this order.
- Harness: E1, E2, E3 and E5 use replaced or stand-in connections, and E4 and E5 hold tickets with the page's own request; the product is unchanged. Every run reached its verdict line. No results file was written.

NOT SHOWN: the base and R4's twenty changes were not run again; a development build on Windows only; the suites make the failures themselves, so no claim that a user meets them; no speed claim; one run each.

REPORT PATH: state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-second-runs-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
