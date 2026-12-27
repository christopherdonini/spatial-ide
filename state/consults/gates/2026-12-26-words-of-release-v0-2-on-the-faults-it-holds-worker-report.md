THE WORDS ON THE FAULTS OF V0.2.0: PUBLISHED a671a97729ccb57ff5a16e9e76a07949ae62a2a1; every document as given yes; items 116 to 126 each once and under its number yes; code lines changed 0; cites 0, test-claims 0, verify-mutation 0; size 76 lines in 3 files; floors held yes

Commit a671a9772, `docs: v0.2.0 says the faults it is known to hold: items 117 to 126 and their pointers (words-of-v0-2-0-on-an-area-cut-at-the-render-budget)`; remote head equals local; status empty; no pull request opened.
w-01 (write): all three `before` values held; after the write each has the `after` bytes and sha256, CR 0.
w-04 (by characters): 6 hunks take a line out, 0 with text lost, CHECK-OK. Put in, bytes by new line: KNOWN-LIMITATIONS 557 (59), 574 (52), 644 (133); QUICKSTART 27-30 (144), 83-85 (225); walkthrough 750 (306, the sentence with its space). Full texts in w-04-check.log.
w-03, held: the three files only; items 116-126 once each, in order, each behind its column-0 line naming it; no `____`; no named item number is missing from the file; `git diff --check` 0; numstat 76.
Before the commit again: numstat 62/3 KNOWN-LIMITATIONS.md, 7/2 QUICKSTART.md, 1/1 frontends/shell/MANUAL-WALKTHROUGH.md; `diff --check` 0. `--shortstat` of base...HEAD: 3 files, 70 insertions, 6 deletions.
At the commit: verify-cites PASS, 3910 files (265 loose references advised); verify-test-claims PASS, 998 claims in 302 files (110 planned, 16 superseded, 17 withdrawn); verify-mutation PASS, 0 new tests.
Departures: (1) w-03, my first check, ended CHECK-FAILED 4: KNOWN-LIMITATIONS lines 554, 570, 639 (whole words with punctuation attached) and QUICKSTART line 27 (split over four lines); I stopped, and on your message (ADV-2026-12-18-19 item 4) wrote w-04, leaving w-03 and its log as they are. (2) The commit message has a `Claude-Session:` line after `Co-Authored-By: Claude Sonnet 5.6`, per the harness attribution note and the branch's other commits; your brief named one line. `-s` added the sign-off. (3) verify-cites went to the background after 180 s; waited for its notice, read its own log.
Scripts and logs: D:/wt-data/words2-1226/w (w-01 to w-08).
REPORT PATH: state/consults/gates/2026-12-26-words-of-release-v0-2-on-the-faults-it-holds-worker-report.md
No call was refused.

---

**Filed by the custodian as the worker gave it, unchanged. The worker first stopped, as it says: its check compared whole words with the punctuation attached, and the brief named the wrong line as the exception. The custodian compared the same six places by characters before the worker went on: each line that is taken out stands whole in what takes its place. By comparison, the three files at the head are the documents that the custodian's script laid out.**
