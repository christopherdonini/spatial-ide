# The strings piece G-N2: the worker's commit taking N2 out of the piece (ADV-2026-12-15-08 item 2), published at e690db92

*Filed by the custodian. The worker's report (Sonnet), under ADV-2026-12-15-08 item 2 and the form's Amendment 3 (class 5): the two N2 files returned to the base's blobs and W11 to the advisor's text, in one commit on cut/strings-g-n2-n2-to-n6-and-the-extent-row (draft PR 421). By the facts script, its first call was at 2026-12-15T09:46:58.541Z and its last at 2026-12-15T09:49:23.261Z, on claude-sonnet-5-5 alone, its calls Bash 12, SubagentHandback 1; the script lists calls naming the main checkout: {"cwd":6} (by the working folder alone). Received before 2026-12-15T09:50:02Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (3550 bytes, sha256 6f3ae26d8efbea55a39e1d01191a39ee717f1f128abd74ea06c588d4e4e41d9b). Below the report, the custodian's check of the published head, by its script (check-gn2-rev-1215.mjs, run on e690db923ad928abeed27efdb3837d8402e7a178), its output unchanged.*

---

G-N2 N2 LEAVES: PUBLISHED e690db923ad928abeed27efdb3837d8402e7a178; against 3dc446a6: +4/-8 over 3 files; against the base: +47/-19 over 10 files; two files equal the base: yes; W11 equal the fence: yes; cites exit 0; tests run: none

Checks (all logs in D:/wt-data/gn2-rev-1215/w):
- Start checks: HEAD was 3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1, porcelain was empty, merge-base was a4e3b2ff5eb9f82aa483b270a6619e5d6fb784ad, all rc=0. w11-old.txt is 154 bytes with sha256 dc29bee8...92e7. w11-new.txt is 371 bytes with sha256 22767030...0d1b. Both match.
- Step 1: the checkout of the two files from the base ran with rc=0. I edited neither file.
- Step 2: the script w-05.mjs found w11-old.txt's bytes once, at offset 333838, and replaced them with w11-new.txt's bytes. rc=0.
- Numstat against 3dc446a6 (rc=0), which lists only the three files:
  - 1/1 frontends/shell/MANUAL-WALKTHROUGH.md
  - 0/2 frontends/shell/src/App.selection.test.tsx
  - 3/5 frontends/shell/src/feature/OpenDuringExportAsk.tsx
- Numstat against the base (rc=0), 10 files:
  - 4/4 engine/src/wkb.rs
  - 2/2 frontends/shell/MANUAL-WALKTHROUGH.md
  - 10/1 frontends/shell/src/App.command.test.tsx
  - 5/0 frontends/shell/src/admission/DescribeSummary.test.tsx
  - 15/2 frontends/shell/src/admission/DescribeSummary.tsx
  - 2/2 frontends/shell/src/command/CommandBar.tsx
  - 2/2 frontends/shell/src/feature/ToolSwitch.test.tsx
  - 5/4 frontends/shell/src/feature/ToolSwitch.tsx
  - 1/1 frontends/shell/src/workspace/stepRecorder.test.ts
  - 1/1 frontends/shell/src/workspace/stepRecorder.ts
- Blob check (w-08.mjs, rc=0): hash-object equals rev-parse of the base blob for both files, so both equal the base. OpenDuringExportAsk.tsx is 0959c22c..., App.selection.test.tsx is ff294e51.... w11-new.txt occurs once in the walkthrough and w11-old.txt occurs 0 times.
- Cite check (`node scripts/plan/verify-cites.mjs` from D:/wt/gn2): "verify:cites PASS — every rooted (in-tree) path:line reference across 5397 file(s) resolves. (308 loose reference(s) advised above.)" rc=0.

The diff against 3dc446a6 is in D:/wt-data/gn2-rev-1215/w/w-07-diff.log, 53 lines, and I read it. It has three hunks:
- The walkthrough has one hunk, which changes W11's span alone (old text removed, advisor's text added).
- App.selection.test.tsx removes the M-N2 recorded-mutation comment line and the expect on ".open-during-export-text".
- OpenDuringExportAsk.tsx restores the doc-comment line "Its explanatory line is a P6 placeholder; the two labels are the form's." and restores the paragraph "[P6 placeholder] An export of the open dataset is still running. ..." over two lines.
The three files' hunks undo the piece's hunks in them.

Publish: the push ran in its own call with rc=0. Porcelain after the push is empty. ls-remote: `e690db923ad928abeed27efdb3837d8402e7a178	refs/heads/cut/strings-g-n2-n2-to-n6-and-the-extent-row`.

df -m: D: had 211985 MB free at the start and at the end. C: had 42516 MB at the start and 42509 MB at the end. Both are above the floors.

Files read: the three files in the diff log, the two ref texts (by script), the check logs, and the commit message through git log.
Paths needed and not given: none.

Departures: none. The commit body ends with a blank line and the Co-Authored-By trailer, as the brief says. `git commit -s` then added its own Signed-off-by line, from the configured git identity. I typed no such line.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-n2-leaves-worker-report.md

No call was refused.

---

## The custodian's check

````text
ok   w11-old.txt 154 bytes, sha256 dc29bee81d949d7196e2f4eefcc46bb5f6946b83f2b35c2eff057312905d92e7
ok   w11-new.txt 371 bytes, sha256 22767030eaef68db155305dde5cf4bc92e6e6001eb6107d36aa99be607350d1b
ok   the new head e690db923ad928abeed27efdb3837d8402e7a178 has one parent, 3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1
ok   frontends/shell/src/feature/OpenDuringExportAsk.tsx: at the new head 0959c22cbdcb5983967051118de87664b694745c, at the base 0959c22cbdcb5983967051118de87664b694745c
ok   frontends/shell/src/App.selection.test.tsx: at the new head ff294e513ac2e8554a53c079c95433f69707ec50, at the base ff294e513ac2e8554a53c079c95433f69707ec50
ok   frontends/shell/MANUAL-WALKTHROUGH.md: W11's old span occurs once at 3dc446a6 (at byte 333838)
ok   frontends/shell/MANUAL-WALKTHROUGH.md: at the new head 418601 bytes, sha256 ef3a44d590ddea218bed38912328e10c467a98a333cb60d34bfd2dfdecf9bff4; equal to 3dc446a6 with the span replaced by the fence text: true
ok   paths whose blob differs between 3dc446a6 and the new head (5886 paths at the new head): frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/src/App.selection.test.tsx, frontends/shell/src/feature/OpenDuringExportAsk.tsx
numstat 3dc446a6..new head:
1	1	frontends/shell/MANUAL-WALKTHROUGH.md
0	2	frontends/shell/src/App.selection.test.tsx
3	5	frontends/shell/src/feature/OpenDuringExportAsk.tsx
numstat base..new head:
4	4	engine/src/wkb.rs
2	2	frontends/shell/MANUAL-WALKTHROUGH.md
10	1	frontends/shell/src/App.command.test.tsx
5	0	frontends/shell/src/admission/DescribeSummary.test.tsx
15	2	frontends/shell/src/admission/DescribeSummary.tsx
2	2	frontends/shell/src/command/CommandBar.tsx
2	2	frontends/shell/src/feature/ToolSwitch.test.tsx
5	4	frontends/shell/src/feature/ToolSwitch.tsx
1	1	frontends/shell/src/workspace/stepRecorder.test.ts
1	1	frontends/shell/src/workspace/stepRecorder.ts
CHECK-OK
````
