# The strings piece G-N2: the worker's commit giving W11 the advisor's three-clause span (ADV-2026-12-15-12), published at 0d7e4ebf

*Filed by the custodian. The worker's report (Sonnet), under ADV-2026-12-15-12 items 1 and 2: W11's span replaced by the fence of the ruling's item 1, in one commit on the same branch. Its one departure, the final line feed it saw inside the fence, is the brief's wording ("the text between the two lines"); the span it applied is the reference file, which the custodian's script ties to the fence without that line feed. By the facts script, its first call was at 2026-12-15T10:16:40.350Z and its last at 2026-12-15T10:19:10.677Z, on claude-sonnet-5-5 alone, its calls Bash 12, SubagentHandback 1; the script lists calls naming the main checkout: {"cwd":6} (by the working folder alone). Received before 2026-12-15T10:19:35Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (2559 bytes, sha256 c00efb4735e0c10065d0fe2639305eec9b99959af0276a658bae63277fe1be34). Below the report, the custodian's check of the published head, by its script (check-gn2-w11-1215.mjs, run on 0d7e4ebf57203fd4ed449fddfa116f82333af8fe), its output unchanged.*

---

G-N2 W11 THREE CLAUSES: PUBLISHED 0d7e4ebf57203fd4ed449fddfa116f82333af8fe; against e690db92: +1/-1 over 1 files; against the base: +47/-19 over 10 files; W11 equal the fence: yes; cites exit 0; tests run: none

Checks (logs in D:/wt-data/gn2-w11-1215/w, w-01 to w-11):
- Start: HEAD = e690db92...; status porcelain empty; merge-base with a4e3b2ff = a4e3b2ff (all rc=0).
- Fence check (w-05-ref.cjs): the text between the two ``` lines equals w11-old.txt / w11-new.txt except that the fence text carries the final line feed before the closing fence. Minus that one LF it is byte-equal for both. Sizes and sha256 (fence incl. LF / ref): adv-08 372 5735f32f0cf94f8af3552a30a4e97253856882241943952f8a97671c17f4d7eb / 371 22767030eaef68db155305dde5cf4bc92e6e6001eb6107d36aa99be607350d1b; adv-12 421 f2b3b2033e1671a7eaf9da0ea1e8800c1d452866b4da90261c564da7597e0091 / 420 b0ece84f49f5ce832d4603a7b50c9cb87838bbadd4b8867df544b60657e51cde. I read this as the fence's own line ending and went on (a departure, below).
- Edit (w-06): old bytes occurred once; replaced by the new bytes.
- Verify (w-07): new occurs 1, old 0, CR false (rc=0).
- numstat vs e690db92: `1 1 frontends/shell/MANUAL-WALKTHROUGH.md` (rc=0).
- verify-cites: ends `verify:cites PASS ... (308 loose reference(s) advised above.)` rc=0.
- Diff vs e690db92: one hunk at line 1883, W11's span only. Verbatim hunk text of the changed row is in w-09-diff.log. In substance the old closing text "Two [P6 placeholder] strings are untrue ... (untrue for a refused open)." became "Three clauses of the ask's [P6 placeholder] line are untrue in ordinary use and are to be read at this sitting: its still-running clause (untrue once the run ends while the ask stands), and its new-dataset-opened clause and its open-dataset-closed clause (each untrue for a refused open)."
- Commit message: "docs: G-N2: W11 takes the advisor's three-clause span (ADV-2026-12-15-12)", -s, trailer Co-Authored-By Claude Sonnet 5.5. Push in its own call, no output.
- Porcelain after publish: empty.
- ls-remote: 0d7e4ebf57203fd4ed449fddfa116f82333af8fe refs/heads/cut/strings-g-n2-n2-to-n6-and-the-extent-row
- df: start D 211985 MB, C 42289 MB free; end D 211985, C 42284.
Files read: the ref files via script, MANUAL-WALKTHROUGH.md via script, w logs. Paths needed and not given: none.
Departures: the final-LF difference between fence text and the ref files (above). Nothing else.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-w11-three-clauses-worker-report.md
No call was refused.

---

## The custodian's check

````text
ok   w11-old.txt (371 bytes, sha256 22767030eaef68db155305dde5cf4bc92e6e6001eb6107d36aa99be607350d1b) equals the fence of adv-08.md
ok   w11-new.txt (420 bytes, sha256 b0ece84f49f5ce832d4603a7b50c9cb87838bbadd4b8867df544b60657e51cde) equals the fence of adv-12.md
     adv-08.md sha256 22844ad9236233f4a76792c1f5c41002cc32b1774875e56cf23fb924178303c4; adv-12.md sha256 eb28c128342d67ea9cf2dad607286459557a3d8d13ae8519e7905aa875ec0038
ok   the new head 0d7e4ebf57203fd4ed449fddfa116f82333af8fe has one parent, e690db923ad928abeed27efdb3837d8402e7a178
ok   frontends/shell/MANUAL-WALKTHROUGH.md: the old span occurs once at e690db92 (at byte 333838)
ok   frontends/shell/MANUAL-WALKTHROUGH.md: at the new head 418650 bytes, sha256 85890dc3f37c4cabe24cd2e2f4bf61b60e842601764e76bca6830f6841895fd6; equal to e690db92 with the old span replaced by the new: true
ok   frontends/shell/MANUAL-WALKTHROUGH.md: at the new head the new span occurs once and the old not at all
ok   frontends/shell/MANUAL-WALKTHROUGH.md: no CR at the new head
ok   paths whose blob differs between e690db92 and the new head (5886 paths at the new head): frontends/shell/MANUAL-WALKTHROUGH.md
numstat e690db92..new head:
1	1	frontends/shell/MANUAL-WALKTHROUGH.md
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
