BUILT at dcfe5ea7b168d7f61029614d376f18ffb1146d90: 7 added, 3 removed, 3 files; lines of the piece 967 of 1,100, files 21 of 22
REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-words-worker-report.md

One commit on the branch, parent 44bd6892677ed5670291b167ac637cefdc9a4b95, made with git commit -s, not amended, not published; status empty. No code, test or code comment changed. Model observed: claude-sonnet-5-6.

Entries, by one script (D:/wt-data/ed-build-0101/words/entries.py, log entries.log):
1. SKP-V0.md: old sentence opening 2 before, 0 after; new stands 2.
2. Walkthrough AS1, "does not move" text: 1 before, 0 after; new 1.
   "press the button" text: 1 before; 1 after, only as the start of the new text, which stands 1.
3. KNOWN-LIMITATIONS.md: no item 135 before; one now, after item 132 and its source comment; 4 lines added.
Item 135 against the reviewer report's paragraph, without its outer quotation marks: equal (by script). The source comment was taken from the order by the same script.

Checks (before = at 44bd68926, after = staged; logs in the same folder, compare.log):
- verify-cites: exit 0 and 0, outputs identical.
- verify-quotes on SKP-V0.md and KNOWN-LIMITATIONS.md: exit 0 and 0, identical.
- verify-quotes on the walkthrough: exit 1 and 1 (standing lines); the two lists are equal, 20 FAIL lines each, whole outputs identical.
- verify-test-claims: exit 0 and 0, identical.
- floor.sh at start: exit 0.

To know:
- The commit message has a Claude-Session line above the Co-Authored-By line, as this session's attribution instruction asks; the order's last line stays last before the sign-off that -s adds.
- The source comment names two reports by path (build-gate-reviewer, runs-tester-report). Neither file is on this branch; they are newer than its merge base. verify-cites raised nothing.
- I did not open the human's message in D:/wt/read-main-3c097753; the order does not name it among its places.
- I did not check the source comment's statements about what the runs saw; the tester's report is outside my places.

Left open: no build, test or start of the app (ordered). If another piece takes 135 first, the number changes when main is next taken in. The walkthrough's Part AS and the app runs named in earlier reports stay not run by me.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
