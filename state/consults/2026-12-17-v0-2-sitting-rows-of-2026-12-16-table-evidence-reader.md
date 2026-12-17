V0.2 SITTING ROWS OF 2026-12-16: 18 rows; marked as expected 10; a finding 1; sighted in part 3; read by the advisor 4; no answer 0; not in the list 1; status complete

Notes on form. S = script line, A = answers line. Lines marked "verbatim" are byte-copied. Everything else is paraphrase. In the answers file the lines of the first block start with "(i)" to "(v)", so A:7 to A:11 are R1's five lines. Script rows are single table lines. I read R1, T6, AB11 and a few other rows by line offset because the grep omitted long lines. Item numbers are the ruling's, ADV-2026-12-16-55.

TABLE (id | script | answer | mark | user-visible string)

1. R1 | S:1188 paraphrase: relaunch after closing mid-publish; (i) app starts and draws the 100k file, (ii) one process left, (iii) destination absent and no staging entry, (iv) audit command reads CANCELLED, (v) two distinct session logs. | A:7 verbatim "(i) The relaunched app started with no refusal dialog and drew the 100k file." A:8 verbatim "(ii) Only one spatial-ide-shell.exe is left in Task Manager." A:9 verbatim "(iii) The export folder does not exist, and its parent holds no .<name>.staging-* entry." A:10 verbatim "(iv) 2026-12-16 22:41 — publish to D:/spatial-ide/target/slice-evidence/scale-pass/parcels-5gb/dsdsa — CANCELLED — the operation was stopped before it finished (an operator's own cancel, or a Ctrl-C)". A:11 verbatim "(v) %LOCALAPPDATA%\dev.spatialide.shell\logs holds two different log files for this sitting. session-1797461211 and session-1797461210" | item 2, verbatim "R1: as expected, all five." | no (A:10 is an audit-command line, not an app string)

2. V1 | S:1102 verbatim expected "The map shows features and then holds still." | A:14 verbatim "v1 The map shows features and then holds still." | item 3, verbatim "As expected: V1" | no

3. P6 | S:985 paraphrase: corpus #2 refused with engine.crs_undeclared plus the assertion form; #4 refused with engine.format_default_contradicted; record each code and message verbatim. | A:15 verbatim "p6 engine.format_default_contradicted"; A:16 verbatim "refused: the file declares no CRS, so GeoParquet's absent-key rule supplied OGC:CRS84 — and the file's own coordinates contradict it (at level `metadata`, read from the `geo` metadata's own `bbox` member [2600000, 1199000, 2607992, 1206950] under the format rule geoparquet:1.0.0#crs-absent-default: [2600000, 1199000, 2607992, 1206950] leaves ±180/±90). A coordinate outside ±180/±90 is not longitude/latitude on WGS84. Assert the CRS this file is actually in to open it". A:18-20 give the detail text and the form's "This records a CLAIM…" text. A:22-30 give the form's labels (pinned definitions CH1903+ / LV95 (EPSG:2056) and WGS 84 / Pseudo-Mercator (EPSG:3857), paste field, Identifier). Nothing in the file is labelled #2. | item 3, verbatim "P6 for corpus file 4, with the code the row names and the message recorded word for word" (under "As expected:") | yes: A:16 message (the refusal text above) and A:20 verbatim "This records a CLAIM you are making about this file's coordinate reference system -- recorded with who asserted it and when. Nothing is saved: reopening this file will ask you to assert again."

4. T6 | S:1022 paraphrase: wording row for decision, parts (a) to (e); (c) open the LineString-declared file; expected admitted open, then engine.wkb or possibly engine.no_covering_bbox; verbatim "**Record the code shown and the message verbatim.**" | A:31 verbatim "T6 (c) The data for the map failed to load. Open the file again to retry." A:32 verbatim "[P6 placeholder] source watch: watching". No other T6 part is answered. | item 6, verbatim "Sighted in part, and recorded as that:" with "T6(c)." (the item says no code is recorded) | yes: "The data for the map failed to load. Open the file again to retry." and "[P6 placeholder] source watch: watching"

5. Z0 | S:1120 verbatim "Read the form's section 10, the last amendment first." / "Done before Z1." | A:44-45 verbatim "│ Z0    │ 5          │ Closing record: PR 218 merged 2026-10-14. Part Z merged as it stood and │" and "│       │            │  stays queued for the sitting.                                          │" | item 7, verbatim "The record marks them as read by the advisor for the human, not as the human's own reading." (also "W0, Z0, AA0 and AB0 were read by me at the human's request, on the `release/v0.2` branch, and the table they pasted is mine: last amendments 18, 5, 14 and 13.") | no

6. Z1 | S:1121 paraphrase: open filter-zoned.parquet, Select a feature, reopen the file (ended-selection notice appears in the status bar), click a feature with Select (notice clears). Felt: did the map move or change size when the notice came, and when it cleared? | A:33 verbatim "Z1 [P6 placeholder] The selection ended: 2 selected features were dropped, because a dataset was opened. the notice cleared" | item 6, verbatim "**Z1's second question.** The notice came and cleared. Whether the map moved when it cleared is not said." (counted as sighted in part) | yes: "[P6 placeholder] The selection ended: 2 selected features were dropped, because a dataset was opened."

7. Z2 | S:1122 verbatim "It is two lines tall while it holds one line. **Record** anything that reads as wrong." | A:34 verbatim "Z2 as expected" | item 3, verbatim "Z2" under "As expected:" | no

8. Z3 | S:1123 verbatim "**Record** whether the whole notice is read." (step: with Narrator on, open the file again over a selection) | A:35 verbatim "Z3 it didn't read the status. he said spatial ide window, spatial ide webcontent or something similar." | item 5, verbatim "Z3: a finding." | no

9. Z4 | S:1124 paraphrase: at 1024 × 640 open the file again over a selection and read the bar; expected two lines tall, scrolls inside if needed; verbatim "**Record** whether the notice needed scrolling to be seen." | A:38 verbatim "z4,, two lines." | item 6, verbatim "**Z4.** Two lines tall, as expected. Whether the notice needed scrolling is not said." | no

10. W0 | S:1076 verbatim "Read the form's §10, the last amendment first." / "Record the number of the last amendment you read." | A:41 verbatim " W0    │ 18         │ Closing record: PR 217 merged 2026-10-14, the milestone done. Part W's  │" and A:42 verbatim "│       │            │ rows stay queued for the sitting.                                       │" | item 7 (words as in row 5) | no

11. W1 | S:1077 paraphrase: open filter-zoned.parquet and read the tool switch; expected Navigate and Select with one line each, mode picker absent in Navigate. | A:37 verbatim "ab11 as expected, w1 as expected, they're on the same line the explanations.\" | item 3, verbatim "W1, with their remark that the two explanations stand on the same line, which is recorded and is not a deviation, since the row asks for one line for each tool" | no

12. AA0 | S:1137 verbatim "Record the number of the last amendment you read." | A:47 verbatim "│ AA0   │ 14         │ One test was renamed. A reference only.                                 │" | item 7 (words as in row 5) | no

13. AA1 | S:1138 verbatim "The console shows `viewport_query`, then `record_step`." | A:39 verbatim "aa1 to aa4, everything as desctribed and expected." | item 3, verbatim "AA1, AA2, AA3 and AA4" under "As expected:" | no

14. AA2 | S:1139 verbatim "One `record_step` per release or close. **Felt:** does the console's `record_step` entry read as noise?" | A:39 (same line as row 13) | item 3, same words | no

15. AA3 | S:1140 verbatim "A new `unsaved-` folder under `%LOCALAPPDATA%\spatial-ide\sessions` holds the header and AA1's and AA2's steps, in order." | A:39 (same line) | item 3, same words; also verbatim "AA3 and AA4 are no longer a deviation: with the app ended from the Details tab the folders behaved as the rows say." | no

16. AA4 | S:1141 verbatim "The folder you noted is gone; AA3's folder stays. This row carries E2." | A:39 (same line) | item 3, same words as row 15 | no

17. AB0 | S:1156 verbatim "Record the number of the last amendment you read." | A:49 verbatim "│ AB0   │ 13         │ Closing record: PR 234 merged 2026-10-20, the node done. Part AB joins  │" and A:50 verbatim "│       │            │ the sitting queue.                                                      │" | item 7 (words as in row 5) | no

18. AB11 | S:1168 paraphrase: the P6 sight of every new string of the milestone (bar, commands, cards, Console statement); verbatim expected "Record the wording you approve or replace." | A:37 verbatim "ab11 as expected, w1 as expected, they're on the same line the explanations.\" | item 3, verbatim "AB11"; item 4, verbatim "**AB11's strings are kept as they are.** The human saw them and asked for no other words. That is my ruling on the strings under the delegation, not a word of theirs; they can overturn it." | no (the answer names no string)

LIST 1. Rows in the answers file not among the 18 ids
- A:52-54 "V1's form" row, with the figure "6" and the words verbatim "ruling of 2026-10-11 is recorded: the KNOWN-LIMITATIONS sentences  stay as they are, and you accept that they do not cover a pan made during an Apply or Clear." (A:52 is the line with "V1's", A:53 and A:54 follow.) This is a table fragment of the same kind as W0, Z0, AA0 and AB0. The ruling's items 1 to 8 do not mention it.
- A:56 verbatim "Sitting should be done". The ruling's item 1 reads it as the human writing that the sitting should be done.
- A:3 is the custodian's filing note, not an answer.

LIST 2. Rows among the 18 with no answer
- None. P6 for corpus #2 and T6 parts (a), (b), (d) and (e) have no answer. Z1's clearing question and Z4's scrolling question are not answered in words (see list 4).

LIST 3. The three rows of item 6, with what the item says is not said (verbatim)
- T6(c): "No code is recorded, and the answer does not say whether one was shown or whether the summary appeared."
- Z1's second question: "Whether the map moved when it cleared is not said."
- Z4: "Whether the notice needed scrolling is not said."

LIST 4. Places where answer and mark do not seem to speak of the same thing (paraphrase, no judgment)
- Z3. The mark (item 5) says "the notice was not read; the reader named the window and its content only". A:35 says "it didn't read the status" and names "spatial ide window, spatial ide webcontent or something similar". The answer says "status" and the mark says "notice".
- AA3 and AA4. Item 3 says "with the app ended from the Details tab". A:39 is one line for AA1 to AA4 and does not mention a Details tab or any folder.
- P6. Item 3 speaks of "corpus file 4". The answer line A:15 gives the code only and does not name a corpus number. The script row (S:985) also asks for corpus file #2, and the answers hold nothing for it.
- R1 (iv). Item 2 says the destination "lies under the checkout's target folder, which is a link to the other drive". A:10 gives a D:/ path and the script (S:1188) says to pick a destination under C:\dev\spatial-ide\target\. Item 2 says the human "recorded its line" and A:10 is a line of this kind.
- R1 (v). Item 2 says "two session logs are named". A:11 names session-1797461211 and session-1797461210.
- T6(c). The row expects a code and message. A:31 gives a map message, and A:32 gives a source-watch line that has the form of a P6 placeholder string. Item 6 speaks only of the map's message and the source-watch line, and records that no code is given.
- Z1. Item 6 treats the notice's appearing and clearing as recorded. A:33 reads "the notice cleared" in the same line as the notice string.
- Z4. Item 6 says "Two lines tall, as expected". A:38 says "two lines" and states no window size (the script row S:1124 names 1024 × 640).
- AB11. Item 4 says "The human saw them and asked for no other words". A:37 says only "ab11 as expected" and names no string.
- Item 7. The row words in the ruling ("last amendments 18, 5, 14 and 13") match A:41, A:44, A:47 and A:49. The ruling says the table "they pasted is mine".

FILES READ (all in full unless noted)
- C:/dev/spatial-ide/state/directives/2026-12-16-the-humans-answers-at-the-sitting-of-2026-12-16-r1-and-the-rows-left-of-block-vi.md (whole)
- C:/dev/spatial-ide/state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-55-the-marks-of-the-sitting-r1-as-expected-z3-a-finding-and-a-lead-three-sighted-in-part-the-pieces-for-v0-2-next.md (whole, items 1 to 9)
- C:/dev/spatial-ide/state/drafts/sitting-script-2026-11-24.md (grep for the row ids, then single-line reads at S:1022, S:1168 and S:1188; the other rows were taken from the grep output; not read whole)
- C:/dev/spatial-ide/state/consults/2026-12-07-block-vi-answers-table-evidence-reader.md (lines 1 to 40, layout only)

REPORT PATH: state/consults/2026-12-17-v0-2-sitting-rows-of-2026-12-16-table-evidence-reader.md

No call was refused.
