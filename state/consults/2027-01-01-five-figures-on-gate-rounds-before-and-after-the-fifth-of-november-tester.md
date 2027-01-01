Figures, BEFORE (10-22 to 11-04) then AFTER (11-05 to 11-18): (1) failing rows whose blockers are all sentences, 14 of 29 and 8 of 15. (2) Passes marked WORDS-ONLY, 0 of 59 (no mark existed) and 13 of 76. (3) Failing rows on what a correction added, 3 of 29 and 2 of 15. (4) Re-gate run time, 3.43 h and 5.36 h. (5) Median failing run to next attempt, 76 min and 128 min.

REPORT PATH: state/consults/2027-01-01-five-figures-on-gate-rounds-before-and-after-the-fifth-of-november-tester.md

Read at main ed490f159. Row counts match yours (94 and 107; 29 and 15 failing).

| Figure | BEFORE | AFTER |
|---|---|---|
| 1. sentences only (S) | 14/29 | 8/15 |
| 1. both kinds (B) | 3/29 | 2/15 |
| 1. none about words (N) | 12/29 | 5/15 |
| 1. by round (node and head): S, B, N | 7, 5, 7 of 19 | 6, 2, 3 of 11 |
| 2. WORDS-ONLY, of PASS WITH NOTES | 0/59 | 13/76 |
| 3. yes / no / cannot say | 3 / 26 / 0 | 2 / 13 / 0 |
| 4. re-gate hours, summed (overlaps removed) | 3.43 (2.91), 22 runs of 94 rows | 5.36 (4.80), 21 runs of 107 rows |
| 4. re-gate runs with no time | 0 | 0 |
| 5. values / failing rows | 17/29 | 10/15 |
| 5. median; longest; sum | 76 min; 957 min; 52.79 h | 128 min; 3526 min; 95.72 h |

**Rows per figure** (gate-log row, counting from 1 as the consult does; ? = row marked doubtful)
- F1 S, before: 585 593? 594? 595 596 599 600 602 615? 621 622 624 642? 665. After: 688 693 694 725 726 736 749 767.
- F1 B, before: 601 641? 651. After: 718 763.
- F1 N, before: 581 582 586 588? 609 616 617? 618? 644? 650? 656? 659?. After: 719 731 769 770 772.
- F2, after: 680 681 682 683 689 691 697 714 715 723 727 737 738.
- F3 yes, before: 593 594 (doubtful for F3) and 659. After: 749 769. Every other failing row is "no".

**Choices where the method was open**
1. A failing round is one gate-log row with FAIL, as you count; rounds by node and head are given beside it for figure 1.
2. Blocking means Correctness and Evidence findings, and anything under a "blocks" heading; Documentation findings and notes are left out.
3. A wrong line that the product shows on screen (617, 618) is what code does, not words; the consult called these two "sentence", and on that label S before would be 16.
4. A test, mutation or run that was not done counts as not words.
5. S, B and N stand for the consult's target "sentence" alone, sentence with another target, and no sentence; C and E in the ids are its classes. I did not fill its other columns (origin, mechanical, code_changed_after and the rest).
6. A piece is a node and its PR; a first attempt with no earlier head is "no"; rows added after a passing round (593, 594) count as a correction.
7. Next attempt is the first later row with the same node, gate and PR and a higher attempt number.
8. Run times come from the note, else from the report's first line; a time without a date takes the dispatch date, else the row's date.
9. A mark is WORDS-ONLY in the verdict, or in the note of a PASS WITH NOTES row that does not say it was withheld or absent (698 and 704 are therefore not counted).

**Figure 2's start.** The mark was ordered on 11-05 and first appears on row 680, dated 11-06, so the zero before is no finding. Only 6 of the 13 carry it in the verdict field; the other 7 carry it in the note.

**Failing rows** (a = architect, r = reviewer, with attempt; dates are 2026; paths are `state/consults/gates/<name>.md:line`; "doubtful 1" or "3" says which figure's class)

| row | node | gate | date | F1 | F3 | blocking ids | report:line | certainty |
|---|---|---|---|---|---|---|---|---|
|581|bundle-redaction-scan-not-in-product-publish|a1|10-22|N|no|C1 C2 C3|2026-10-22-bundle-redaction-scan-not-in-product-publish-gate1-architect:10,25,34|sure|
|582|bundle-redaction-scan-not-in-product-publish|r1|10-22|N|no|C1 C2 C3 E-1|2026-10-22-bundle-redaction-scan-not-in-product-publish-gate1-reviewer:8,18,24,31|sure|
|585|verify-quotes-round-item-cites|a1|10-22|S|no|C-1|2026-10-22-verify-quotes-round-item-cites-gate1-architect:10|sure|
|586|verify-quotes-round-item-cites|r1|10-22|N|no|E-1|2026-10-22-verify-quotes-round-item-cites-gate1-reviewer:23|sure|
|588|stale-assertion-messages-and-product-comments|r1|10-22|N|no|E-1 (CI job, API 503s)|2026-10-22-stale-assertion-messages-and-product-comments-gate1-reviewer:10|doubtful 1|
|593|walkthrough-row-f7-cli-refusal|a2|10-23|S|yes|C1|2026-10-23-walkthrough-row-f7-cli-refusal-gate2-architect:10|doubtful 3|
|594|walkthrough-row-f7-cli-refusal|r2|10-23|S|yes|C1|2026-10-23-walkthrough-row-f7-cli-refusal-gate2-reviewer:10|doubtful 3|
|595|questions-mirror-item-count|a1|10-23|S|no|C-1 C-2|2026-10-23-questions-mirror-item-count-gate1-architect:8,30|sure|
|596|questions-mirror-item-count|r1|10-23|S|no|C1 C2|2026-10-23-questions-mirror-item-count-gate1-reviewer:9,34|sure|
|599|verify-cites-pin-resolution-and-line-zero|a1|10-23|S|no|C1|2026-10-23-verify-cites-pin-resolution-and-line-zero-gate1-architect:8|sure|
|600|verify-cites-pin-resolution-and-line-zero|r1|10-23|S|no|C-1 C-2 C-3|2026-10-23-verify-cites-pin-resolution-and-line-zero-gate1-reviewer:8,26,42|sure|
|601|flush-crlf-field-rewrite|a1|10-23|B|no|C1 E1|2026-10-23-flush-crlf-field-rewrite-gate1-architect:9,30|sure|
|602|flush-crlf-field-rewrite|r1|10-23|S|no|C1|2026-10-23-flush-crlf-field-rewrite-gate1-reviewer:9|sure|
|609|guardian-parity-git-timeout-under-load|a1|10-24|N|no|E1|2026-10-24-guardian-parity-git-timeout-under-load-gate1-architect:9|sure|
|615|stream-evaluation-failure-fixed-detail|a1|10-24|S|no|W1|2026-10-24-stream-evaluation-failure-fixed-detail-gate1-architect:14|doubtful 1|
|616|stream-evaluation-failure-fixed-detail|r1|10-24|N|no|C1 E1|2026-10-24-stream-evaluation-failure-fixed-detail-gate1-reviewer:8,28|sure|
|617|b1-shell-half|a1|10-24|N|no|C1 E1|2026-10-24-b1-shell-half-pr-c-gate1-architect:8,23|doubtful 1|
|618|b1-shell-half|r1|10-24|N|no|C1 E1|2026-10-24-b1-shell-half-pr-c-gate1-reviewer:8,29|doubtful 1|
|621|stream-evaluation-failure-fixed-detail|a2|10-25|S|no|X1|2026-10-25-stream-evaluation-failure-fixed-detail-gate2-architect:19|sure|
|622|stream-evaluation-failure-fixed-detail|r2|10-25|S|no|C2(a) C2(b)|2026-10-25-stream-evaluation-failure-fixed-detail-gate2-reviewer:17|sure|
|624|verify-cites-out-of-range-line-count|r1|10-25|S|no|C1|2026-10-25-verify-cites-out-of-range-line-count-gate1-reviewer:9|sure|
|641|admitted-integer-overflow-silent-wraparound|r1|10-28|B|no|C-1 E-1|2026-10-28-admitted-integer-overflow-silent-wraparound-gate1-reviewer:10,32|doubtful 1|
|642|corpus-line-files|a1|10-28|S|no|E-1..E-7|2026-10-28-corpus-line-files-gate1-architect:12,19,23,27,30,31,35|doubtful 1|
|644|admitted-integer-overflow-silent-wraparound|r2|10-28|N|no|E-1|2026-10-28-admitted-integer-overflow-silent-wraparound-gate2-reviewer:24|doubtful 1,3|
|650|governance-f-tidy-repository-in-place|a1|10-29|N|no|C1|2026-10-29-governance-f-tidy-repository-in-place-gate1-architect:10|doubtful 1|
|651|governance-f-tidy-repository-in-place|r1|10-29|B|no|C1 C2 C3 E1 E2|2026-10-29-governance-f-tidy-repository-in-place-gate1-reviewer:12,20,28,45,49|sure|
|656|engine-cancel-before-execute-siblings|a1|11-01|N|no|E1|2026-11-01-engine-cancel-before-execute-siblings-gate1-architect:11|doubtful 1|
|659|engine-cancel-before-execute-siblings|a2|11-01|N|yes|E1-r|2026-11-01-engine-cancel-before-execute-siblings-gate2-architect:11|doubtful 1|
|665|adr-017-note-product-redaction-gate|a1|11-03|S|no|clauses 1.1 1.4 3.4 4.4 4.5|2026-11-03-adr-017-note-product-redaction-gate-gate1-architect:11|sure|
|688|kl-undeclared-behaviours-u1-to-u17|r1|11-06|S|no|C-1 C-2 C-3|2026-11-06-kl-undeclared-behaviours-and-graded-items-gate1-reviewer:12,30,47|sure|
|693|e2e-readme-security-posture-measure-build|a1|11-06|S|no|K1 K2|2026-11-06-e2e-readme-security-posture-measure-build-gate1-architect:10,18|sure|
|694|e2e-readme-security-posture-measure-build|r1|11-06|S|no|CR-1 CR-2 CR-3|2026-11-06-e2e-readme-security-posture-measure-build-gate1-reviewer:16,25,30|sure|
|718|b2-piece-1c-save-and-reopen|a1|11-11|B|no|C-1..C-5|2026-11-11-b2-piece-1c-save-and-reopen-gate1-architect:11,16,31,36,51|sure|
|719|b2-piece-1c-save-and-reopen|r1|11-11|N|no|C1 C2|2026-11-11-b2-piece-1c-save-and-reopen-gate1-reviewer:9,32|sure|
|725|adr-035-close-races-note|a1|11-12|S|no|C1|2026-11-12-adr-035-close-races-note-gate-architect:9|sure|
|726|adr-035-close-races-note|r1|11-12|S|no|C1|2026-11-12-adr-035-close-races-note-gate-reviewer:9|sure|
|731|recentre-crossing-view-displaced-fix|a1|11-12|N|no|E-1|2026-11-12-recentre-crossing-view-displaced-fix-gate-architect:14|sure|
|736|known-limitations-first-look-partial-view|r1|11-13|S|no|C1|2026-11-13-known-limitations-first-look-partial-view-gate-reviewer:10|sure|
|749|second-open-history-before-1c-step-3|r2|11-14|S|yes|C1 (two clauses)|2026-11-14-second-open-history-before-1c-step-3-c3-gate-reviewer:17,24|sure|
|763|b1-shell-half|a1|11-15|B|no|C1 C2 C3|2026-11-15-b1-shell-half-pr-b-gate1-architect:20,29,39|sure|
|767|known-limitations-item-56-tile-refusal-record|r1|11-16|S|no|C1|2026-11-16-known-limitations-item-56-tile-refusal-record-gate-reviewer:106|sure|
|769|b1-shell-half|a2|11-18|N|yes|C-1|2026-11-18-b1-shell-half-pr-b-gate2-architect:24,32|sure|
|770|shell-tiled-arm-stream-refusal-shown-to-the-user|r1|11-18|N|no|C-1|2026-11-18-shell-tiled-arm-stream-refusal-shown-to-the-user-gate-reviewer:11|sure|
|772|shell-tiled-arm-stream-refusal-shown-to-the-user|a1|11-18|N|no|C-1|2026-11-18-shell-tiled-arm-stream-refusal-shown-to-the-user-gate-architect:17|sure|

Basis for figure 3's "yes": the quoted text or flag is absent at the earlier head and present at the later one (593, 594, 749, 769, checked with git), or the finding is on a row the correction added (659, from its report). 593 and 594 are doubtful because rows added after a pass may not count as a correction.

**Figure 4, each run in minutes** (r = time taken from the report)
- Before: 583 3.6, 584 23.9, 589 4.5, 590 18.9, 593 5.0, 594 10.6, 603 6.8, 604 2.0, 605 4.8, 611 1.5, 619 5.5, 620 16.0, 621 4.5, 622 30.3, 644 18.8, 645 2.5, 652 18.3, 653 2.9, 659 4.5, 660 1.1, 669 6.0, 670 14.2.
- After: 713 8.2, 720 5.3, 721 26.7, 722 10.8, 723 12.1, 727 40.8, 732 2.4, 734 6.2, 735 21.1, 737 4.3, 749 26.4, 750 8.9r, 751 19.1r, 754 2.8r, 755 18.8r, 756 20.1r, 769 15.0r, 771 6.9r, 773 40.2r, 774 6.6r, 775 19.1r.

**Figure 5, failing row > next attempt, minutes**
- Before: 581>583 90, 582>584 46, 585>589 90, 586>590 76, 601>604 47, 602>605 32, 609>611 227, 615>621 957, 616>622 911, 617>619 40, 618>620 27, 641>644 286, 644>645 16, 651>652 23, 656>659 77, 659>660 15, 665>669 208.
- After: 718>720 137, 719>721 106, 725>732 1323, 731>734 143, 736>737 124, 749>751 35, 763>769 3526, 769>771 112, 770>775 132, 772>774 105.
- No later attempt of the same gate: before 588 593 594 595 596 599 600 621 622 624 642 650; after 688 693 694 726 767.

**Sonnet reviewer trial.** Nothing shows it ran, so it has no rows. I searched `state/directives`, the gate-log notes for both windows, `governance/PLAN.yaml` and the names in `.claude/agents`. It was ordered on 10-28, paused by ADV-2026-11-16-06, and its PLAN node (`a-trial-of-a-sonnet-reviewer-on-ten-small-pieces`) says nothing is built or sent for it without the human's word.

**Not established**
- The kind of pieces in each window.
- For the classes, I read the gate-log notes and the reports' finding headings and blocking passages, not every report through. Rows 10-22 to 10-24 I also compared with the consult's settled classes.
- All the doubtful rows are in the BEFORE window, so figure 1's earlier side is the softer one.
- All-run hours are 24.91 before (94 of 94 rows timed) and at least 41.22 after (99 of 107 timed).

The figures are evidence and do not show what caused any difference. The records show other things that changed between the windows: distinct nodes went from 38 to 46 (node and PR pairs from 39 to 52); the 11-05 directive itself brought new gate rules, among them the WORDS-ONLY mark, a closing condition on each blocking finding and a review packet; and ADV-2026-11-16-06 changed which pieces get both gates and which get one.

**Run report.** Model observed: Sonnet 5.6 (`claude-sonnet-5-6`); no override was stated to me and there was no context handoff.
- **Interface:** the script reads the gate log and the reports as filed.
- **Claims:** each figure points to the table here and to the files below.
- **Operator-facing lines:** they describe main at ed490f159.
- **Reaching the result:** two runs of `figures.mjs` gave equal output, and its check of the table against the log reported no errors. The script has no tests of its own.

Files:
- D:/wt-data/gate-figures-0101/out/figures.mjs (argument: the gate log's path)
- D:/wt-data/gate-figures-0101/out/classes.csv (edit a class and run again; it has a `row` column ahead of the ones you listed)
- D:/wt-data/gate-figures-0101/out/table.mjs (prints the table above)
- D:/wt-data/gate-figures-0101/out/run1.txt and run2.txt

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
