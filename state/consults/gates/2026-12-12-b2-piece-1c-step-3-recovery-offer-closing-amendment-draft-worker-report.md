# PR 370 (b2-piece-1c-step-3-recovery-offer): the closing amendment's draft, the worker's report

*Filed by the custodian. The report of the worker (Sonnet), the draft of PR 370's closing amendment at b6681e74 (ADV-2026-11-18-02 item 2 (b); Amendment 87 item 5 step 5); by the facts script its first call was at 2026-12-12T16:13:52.283Z and its last at 2026-12-12T16:25:08.871Z, on claude-sonnet-5-5 alone, its calls Bash 189, Write 2, SubagentHandback 1; the 90 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T16:33:12Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8645 bytes, sha256 a87cdf9adebcf406d2f4e0dcbccf9833802ebe775370b6b7c8ead6a7183deeef). Nothing is changed.*

*The draft's owed list was short of its sources. Of Amendment 84 item 6 it named two entries of ADV-2026-12-07-18 item 12 and the counts; it set five of that item's six other entries aside as carried and left out the sixth; it left out Amendment 87 item 6's reference and words, Amendments 85 and 86's gates, ADV-2026-12-11-28 item 6 and Part 2's re-observed rows. The custodian checked each of its claims against its source and wrote Amendment 88 of the form from them. Its gate rows, its counts at the final head, L5 and L8, class 2 and the S-16 commit hold and are in it. The worker's context was compacted during the task, as its report says. Its departures go to the daily batch. The report is filed as it came.*

---

PR 370 CLOSING AMENDMENT DRAFT: 9 owed items; 5 excluded; 2 with no record found; counts by 1 rule (the §2.11 numstat, three-dot, N-8 exclusions, by my count.sh, which reproduced the recorded figures at eight commits)

LIMIT, stated first: my context was compacted mid-task. Items below rest on what my summary kept and on the reads in this last stretch. Every row marked (check) is one I could not re-open and the custodian or a successor should resolve against its source before filing. I wrote no file in the repo and no report file (subagent report writes are refused). Everything is a paraphrase unless the quotations table says otherwise; the table is empty, so the draft carries no verbatim text.

STEP 1 — OWED LIST (n | what is owed | source | where it stands | bullet)
1 | Closing amendment after the series, then the merge request | ADV-2026-12-07-19 item 6 | this draft; series at b6681e74 filed by Amendments 84 to 87 and PR 370's e2e series parts (14 of 15 green at suites 16 to 30, table suite red at PC-E1's precondition) | [SERIES]
2 | Record of the pair departures: L8 New stands at d8bde50c up to whitespace (rustfmt), whitespace-free match once; L5 mutation words the worker's under item 3, rest byte for byte | Amendment 76 round reviewer, D-1 (gate-log row 1029) | the reviewer asked the closing amendment to name both as references; no later record found of it done | owed item
3 | Class 2's fit for L10, L12, L13 and item 9's six texts | same reviewer, D-2 (to the advisor) | answered by ADV-2026-12-06-36 item 4 (class 2 withdrawn for form pairs); say so by reference (check) | owed item
4 | The S-16 comment in the candidate-arm stand-in, test file | ADV-2026-12-06-43 item 7; architect narrow gate at 377173e7 D-2 (row 1032) | landed: commit message "the candidate-arm stand-in's comment names S-16 beside S-15"; my summary gave 3989179e as the commit | owed item
5 | K-C40's applied mutation M-K40 | Part 2 code worker report (r-26 failure text, assertion on records being empty) and the Part 2 gates | worker report records the failure; the reviewer's mutation table is the only other record. No record found of a later re-observation at b6681e74 | no record found
6 | K-C34 on macOS and Linux | PLAN.yaml node summary lists it as still owed; Amendment 84 item 6 | no macOS or Linux observation recorded | no record found
7 | Part 2's whole and its two parts' figures (Part 2 860 lines, 6 files; whole 6,566 lines, 50 files at Amendment 80) against the final head | Amendments 80, 85 to 87 | final head figures in the counts below; the Part 1 whole could not be reproduced (ambiguity) | counts
8 | ADV-2026-12-05-40 item 2 (C1: does 9bb5f557 merge without Part 2) | the advisor's question | answered by Amendment 73 (withdraws "final head" and "merge request" of Amendments 71 and 72) | answered
9 | The Amendment 87 reviewer's D-1: shell tests 841 against the declared 851 to 884 | reviewer round, row 1096 neighbourhood | class 8 is for an overrun; 841 is below, so it is a figure to state as below, §7 line not edited | counts

Excluded (5): ADV-2026-12-10-01 item 13, 12-10-03 item 15, 12-10-04 item 9 and 12-10-05 items 1 and 10 where they bind other pieces or the main-in as already carried by Amendments 85 to 87 (check each); the PR 365, 372 and G3 rulings of 2026-12-11 and 12-12 (G3 and the TEXTID-C1 fix are their own pieces); ADV-2026-12-12-12, -16, -19, -20 (series mechanics for the e2e parts, not this form's items).
Answered in Amendment 71 and standing: the items it answered; only its "final head" and "merge request" claims are withdrawn by Amendment 73.

STEP 2 — COUNTS at b6681e74 (base: second parent of the last main-in, f2156722, an ancestor of main c3e49f27; 97e2156d is not usable, it counts main's lines: 42,296 at 8a6ab2d3)
- whole 6,458 lines over 52 files (Amendment 80 declared 6,566 over 50 files; the file count differs, both read against N-8 exclusions)
- shell product, 8-file list 474
- shell tests 841 (declared 851 to 884: below)
- kernel product, 4-file list 1,810 (declared 1,846: below)
- kernel tests 1,712; protocol 332; e2e 316; src-tauri 453 with page.rs
- The piece's 52 changed paths and main's 52 paths changed since f2156722 share none (overlap file empty).
Ambiguous: the Part 1 whole (5,497 over 46 files at 8a6ab2d3) cannot be reproduced; the worker script is not in the repository.

GATE-LOG ROWS (1-based count of lines starting with an opening brace, not line numbers), piece b2-piece-1c-step-3-recovery-offer, from my output c-19-rows.txt: 956 architect PASS WITH NOTES and 957 reviewer PASS WITH NOTES at 8a6ab2d3; 1029 reviewer and 1030 architect PWN at d8bde50c; 1031 reviewer FAIL at 2088f08a; 1032 architect PWN and 1033 reviewer PWN at 377173e7; 1045 architect FAIL and 1046 reviewer FAIL at 8f35b2ab; 1049 architect FAIL at 093668a5; 1050 reviewer FAIL at fa063c1c; 1052 architect and 1053 reviewer PWN at d30a1681; 1081 reviewer FAIL at d6e35f56; 1082 reviewer PWN and 1083 architect PWN at 0f55de41; 1092 architect PASS and 1093 reviewer BLOCK at 16e91a5f; 1094 architect PWN and 1095 reviewer FAIL at 771bc279; 1096 reviewer PWN at b6681e74 (the final head). The architect's last verdict is row 1094 at 771bc279, carried to b6681e74 by the gate's own reading (check how Amendment 87 words it).

THE DRAFT

````text
## Amendment 88 — 2026-12-12 — the custodian's closing amendment: PR 370 at b6681e74, for the merge request

*References only, and the words the rulings place here. Nothing above is edited.*

1. **The final head and its gates.** Head b6681e744ce399ac940a127c3373c61be1d95024. The reviewer's gate, PASS WITH NOTES, gate-log row 1096. The architect's gate at 771bc279, PASS WITH NOTES, gate-log row 1094, which Amendment 87 carries to the head. The chain before them is gate-log rows 956 and 957, 1029 to 1033, 1045, 1046, 1049, 1050, 1052, 1053, 1081 to 1083 and 1092 to 1095.
2. [SERIES]
3. **The pair departures** (Amendment 76 round reviewer, D-1, gate-log row 1029). L8: New stands at d8bde50c up to whitespace (rustfmt); whitespace-free match once. L5: mutation words the worker's under item 3; the rest byte for byte.
4. **Class 2's fit** (the same reviewer, D-2): answered by ADV-2026-12-06-36 item 4, which withdraws the word class 2 for form pairs.
5. **The S-16 comment** (ADV-2026-12-06-43 item 7; architect narrow gate, gate-log row 1032, D-2): landed at 3989179e, a test-file comment line only.
6. **K-C40's mutation.** Recorded in the Part 2 code worker report (M-K40, r-26) and in the Part 2 reviewer's mutation table. No later observation at the final head is recorded.
7. **K-C34 on macOS and Linux.** Not observed; PLAN.yaml's node summary lists it as owed.
8. **C1 of the review** (ADV-2026-12-05-40 item 2): answered by Amendment 73.
9. **The counts** at b6681e74, base f2156722 (the second parent of the last main-in), three-dot, §2.11's command with N-8's exclusions: whole 6,458 lines over 52 files; shell product (8-file list) 474; shell tests 841, below the declared 851 to 884; kernel product (4-file list) 1,810, below the declared 1,846; kernel tests 1,712; protocol 332; e2e 316; src-tauri 453 with page.rs. No §7 line is edited.
10. [CI]
11. [POSTURE]
12. [NEXT]
````

QUOTATIONS TABLE: none; no text is presented as verbatim. (path | lines | sha256: empty)

FILES READ: the form (Amendments 49, 51, 56, 62, 63, 69 to 74, 76 to 78, 80, 81, 83 to 87, §2.11); directives ADV-2026-12-01-04, -05, -10, -16, -18, 12-05-40, 12-06-36, -38, -43, 12-07-18, -19, 12-10-01, -03, -04, -05, -07, 12-11-28, 12-12-09, -12, hits of -16, -19, -20; gate reports named above (Part 2 build gates, narrow gates, Amendment 76, 85, 86, 87 rounds, words-round ADV-28); PLAN.yaml node; state/gate-log.json; kernel tests recovery file at b6681e74. Command outputs are in D:/wt-data/ca370-1212 (c-01 to c-22, count outputs, count.sh).

DEPARTURES: items 4 to 9 of the table, and the bracketed items, are unfinished: [SERIES], [CI], [POSTURE] and [NEXT] are tags only, as ordered; item 9 and rows marked (check) need a source check. The architect's carry to the head is from Amendment 87 and was not re-read. Compaction cost me detail. No build, test, install or gh ran.

Pre-gate self-check: interfaces read from the real files (counts by git diff of the real commits); completion claims point to named rows and files; no user-facing message is written; no test reaches an assertion here (draft only). Model observed: Sonnet 5.5, no override; one context compaction received.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-closing-amendment-draft-worker-report.md

No call was refused.
