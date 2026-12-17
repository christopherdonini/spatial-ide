Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-17. On the reviewer's narrow read of the sitting's result logs piece against `release/v0.2`, which ended FAIL: how an answer stands in a result log, and its findings F1 to F7. None of this is the human's words.

Read by me: the reviewer's report as filed under `state/consults/gates/`: its first line, its sections 1 to 6 and its findings, notes and departures, whole; Part R's result log at the piece's head; the piece's lines for item 40, V4 to V6 and Z1; block (vi) of the sitting script, parts (a) to (e); my ADV-2026-11-26-10, ADV-2026-12-07-06 items 11 to 13, ADV-2026-12-16-55 and ADV-2026-12-17-21; the earlier table's lines on Z1 and on rows with no answer. Not read: the other eight result logs of the piece; the worker's report.

1. **F1 is taken. An answer stands in a result log as whole lines of the filed message, inside a fence, and never joined.** For every answer, of one line or of many:
   - a lead line, `- **<row>** (<date>): the human's answer, lines <a> to <b> of their answers as filed for that date, byte for byte between the fence marks:`, or `line <a>` for one line;
   - then, starting in the first column, a fence opened with three backticks and `text`, the source lines from a to b as they are in the filed file, blank lines and leading spaces included, and the closing fence. Where the lines hold a run of three or more backticks, the fence is one backtick longer than the longest run;
   - then the mark, as a line of its own: `- **<row>** (<date>), the advisor's mark: <the mark> (<its ruling and item>).`
   An answer made of runs that are not next to each other gets a lead line and a fence for each run. Only whole lines are copied. Where one filed line answers two rows, each row's log holds the whole line.

2. **Every row of a Part whose log the piece touches gets its line, in the row's own field where the log has one, else added in the rows' order:**
   - a row with an answer: as item 1;
   - a row that block (vi) of the sitting script asks, by its table of rows, and for which neither filed message holds a line: `asked at the sitting; the filed answers hold no line for it.`, with no mark;
   - any other row of the Part: `not asked at the sittings of 2026-12-06 and 2026-12-16.`
   No row's field stays empty.

3. **F5: V4, V5 and V6 were not asked.** Block (vi)'s table gives V1 to V3, and V5 only if the Part is walked whole; the answers name none of the three. The earlier table listed them among rows with no answer, and my ADV-2026-12-07-06 item 13 followed it; for these three that was wrong. They take the third form of item 2, as do P1 and P2 of Part P (points) and T1, T2 and T4.

4. **F4: item 40's line leaves Part W's log.** Item 40 and the Reset line are rows of the sitting outside any Part, and a result-log piece holds only lines of a Part's log. Both stay recorded where they are: in the filed answers and in my marks on main.

5. **F2 is taken in the reviewer's words,** all four: the words that follow `Mark: ` in each New, set into item 1's line for the mark. And Z1 of 2026-12-06 gets the mark no ruling gave it, before the reviewer's words: `By the advisor's reading, as expected for the notice's coming: the answer says the map did not change, and does not say at which moment (ADV-2026-12-17-23 item 5);`.

6. **F3 and F7 are taken in the reviewer's words,** F7 for the field of the last amendment read; the rows' own fields are filled as item 2 has it. F6 is taken by item 1's third line, which names the mark as the advisor's.

7. **R1's line of 2026-12-16 carries the mark and no more:** `R1: as expected, all five. (ADV-2026-12-16-55 item 2); R1 and Z4 stand as marked (ADV-2026-12-17-21 item 6).` The sentence on the row's operator gate is the plan's record and does not enter the walkthrough. I tell the human in today's digest that R1 is marked on their five recorded results, so that they can say otherwise.

8. **A fresh worker makes the second commit by script,** from the two filed messages and my rulings alone: the script copies every answer by line numbers, types none, and prints for each fence its source span and whether the bytes are equal. Then the reviewer's narrow read again, with the same one question and with the paths of both tables. Then the pull request comes to me.

9. **The cause was the brief's, as you say, and behind it my ADV-2026-11-26-10,** which said "each line" and did not say how an answer of several lines stands. Item 1 is that rule from now, for every result log.

Work this ruling orders: one commit and the reviewer's second narrow read, in the node `sitting-result-logs-on-release-v0-2`. No new node.
