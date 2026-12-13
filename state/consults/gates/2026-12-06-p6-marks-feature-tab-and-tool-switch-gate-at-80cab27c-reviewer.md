*The reviewer's gate on the node p6-marks-feature-tab-and-tool-switch, the five-line form's one gate, attempt 1 (node:p6-marks-feature-tab-and-tool-switch@gate-reviewer), at the branch head 80cab27c38c592fa946e53c98baf0b5fa2ac20a6 on PR 395, reading only, with its references copied from main 02405a3b into its own folder. Its dispatch is noted at 2026-12-06T02:47:26Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T02:54:49Z (date -u, the hold note), with the harness's two-space indent removed (14127 bytes, sha256 6f9b17c1e8133cdd29e182e49402b76c621286de750a8b87b0f17f097270504f); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T02:47:22.084Z to 2026-12-06T02:53:09.889Z, the model claude-opus-5-5 only (62 records); tool_use items Bash 54, Read 14 as the script counts them over the records (the completion notice gave 34 tool uses; the counts here are twice that); 27 Bash calls had the main checkout as their starting folder, the shell default; the facts script does not show their commands. No call refused. It is the gate report of that node, filed with its gate-log row.*

---

VERDICT: PASS WITH NOTES. Read at cut/p6-marks-feature-tab-and-tool-switch @ 80cab27c38c592fa946e53c98baf0b5fa2ac20a6. The diff is the form's bytes and nothing else: no character beyond the mark changed. One Documentation finding, a doc comment the diff makes untrue, must be fixed before the merge (words only).

Start: HEAD was 80cab27c38c592fa946e53c98baf0b5fa2ac20a6, the porcelain was empty, and the branch was cut/p6-marks-feature-tab-and-tool-switch. The same checks at the end gave the same results. Each ref/ file's size and sha256 matched ref/SIZES.txt and matched its `git show 02405a3b…:<path>` blob.

## Check 1: the form's facts at the base (02405a3bea7b0ac266b303768bc57cdf5d506d9c)
All confirmed, by g-01-check.mjs (output in g-02-check.log).
- **The fourteen rows.** Each row's Old (165–167, 170–180) stands exactly once as a whole line in its base file. It also stands once as a substring, and it holds the mark once. Each sits at the line the form gives:
  - FeatureTab.tsx: lines 52, 53, 54, 101, 118, 122, 156, 158, 171, 174, 177 and 192.
  - ToolSwitch.tsx: lines 46 and 65.
- **Marks per file at the base:** FeatureTab.tsx 18, ToolSwitch.tsx 3.
- **The nine test lines.** Each sits where the form says:
  - FeatureTab.test.tsx: lines 134, 168, 169, 193, 206, 209, 212 and 224.
  - App.selection.test.tsx: line 622.

  With its leading indentation (spaces only) removed, each base line equals the form's verbatim block, line for line. Each holds the mark once.

## Check 2: scope and size
- The diff `02405a3b..80cab27c` is one commit, whose parent is 02405a3b.
- `--name-only` gives exactly the four files, and `--numstat` gives 1/1 (App.selection.test.tsx), 8/8 (FeatureTab.test.tsx), 12/12 (FeatureTab.tsx) and 2/2 (ToolSwitch.tsx). That is 23 lines added and 23 deleted.
- Each file has the same line count at the base and the head (1209, 260, 197 and 93).
- The lines that differ are exactly the 23 named. No other line, file, comment or test is touched.

## Check 3: the bytes (g-01-check.mjs → g-02-check.log: 161 true, 0 false)
**How the script works.** It reads each file at the base and the head with `git show` (execFileSync) and parses the listing's rows from ref/twenty-strings-listing.md with a regex over its `### Row N` / Old / New fences. It takes the nine test lines from the form's fenced verbatim block. It then checks, printing true or false for each:
- **Bytes and encoding:** no BOM, no CR, a final LF, and the UTF-8 round-trip is identical.
- **Each New** equals its Old with the one `[P6 placeholder] ` (the mark and one space) removed. The lengths differ by exactly 17.
- **Each head line** at the row's place equals New byte for byte. New stands once at the head and Old stands zero times.
- **Each of the nine test lines** at the head equals its base line with the mark and one space removed, and no mark is left.
- **Whole-file reconstruction:** the base with the mark and one space removed on exactly the 23 lines equals the head blob byte for byte, for all four files.
- **Marks left at the head:** 6 and 1. All true.

**Tampered control.** g-03-control.mjs is the same script with HEAD set to the base. It gave 113 true and 48 false (g-04-control.log), so the checks can fail.

## Check 4: the comparisons
- **The nine changed test lines** compare the new strings for rows 170 (twice), 171, 172 (three times), 176, 177 and 178. Rows 165–167, 173–175, 179 and 180 have no exact comparison. The form does not claim one.
- **No test, e2e suite, document or script outside state/ still expects one of the fourteen with its mark** (g-05-grep.log, `git grep -F` at the head for each marked string). The remaining hits are of two kinds:
  - **Recorded-mutation comments**, each headed "OBSERVED AT <commit>" (historical records, true as written):
    - FeatureTab.test.tsx: the comments above "states Zoom to selection's scope…", above "the notice names the count dropped…" and above "the notice and the last-click line name each end reason…";
    - App.selection.test.tsx: the RB17 and RB-DRAWN blocks;
    - App.lateResult.test.tsx: the SE-R1 block.
  - **The form's own verbatim block**, which records the base.
- **No aria-label of the four is queried** by a test, an e2e suite or a script (g-07-grep.log).
- **No generic check on the mark** (a regex or a count) covers the Feature tab or the tool switch. The remaining generic uses are other strings (g-06-grep.log). scripts/ has none.
- **The two toContain checks still hold.** In FeatureTab.test.tsx, `.feature-empty` toContain "No feature is inspected" and `.feature-status` toContain "Drawn in the view" are both substrings of the new strings.

## Check 5: the worker's runs
| Run | Start (Z) | End (Z) | Hold | Result |
|---|---|---|---|---|
| m-01 | 02:39:38 | 02:39:50 | MACHINE_HOLD shared, then MACHINE_RELEASED | rc=0, npm ci, 31 packages |
| m-02 | 02:39:56 | 02:40:19 | MACHINE_HOLD shared, then MACHINE_RELEASED | rc=0, npm ci, 198 packages |
| m-03 | 02:40:25 | 02:42:42 | MACHINE_HOLD shared, then MACHINE_RELEASED | rc=0, see below |
| m-04 | n/a | n/a | n/a | not a run: sha-before 12539a1f9eeb19db05e77ce8b16f0a73af4806ed9d7cb4192297c0c722f87d13 for FeatureTab.tsx, file time 02:42:47Z |
| m-05 (M-1) | 02:42:52 | 02:43:01 | MACHINE_HOLD shared, then MACHINE_RELEASED | rc=1 |

**m-03 (npm run verify).** `tsc --noEmit` printed nothing (typecheck pass). Vitest: "Test Files  128 passed (128)" / "Tests  1624 passed (1624)", started 03:41:42 local, which is inside the run. The later steps pass, ending rc=0.

**m-05 (M-1)** failed exactly two tests out of 43, both with `Received: "[P6 placeholder] Last click: no feature there."`:
- App.selection.test.tsx "RB13: a click on nothing leaves the selection unchanged…", at that file's line 622;
- FeatureTab.test.tsx "the last-click line names the clicked feature, the pinned one it kept…", at line 134.

**My answers:**
- **Inside shared holds:** yes, every run.
- **Within the 30-minute bound:** yes. The shell checks took 3 min 4 s, and 3 min 23 s with M-1.
- **At the head's content:** FeatureTab.tsx, yes, by hash. The sha-before equals the head blob's sha256, and the worktree file hashes the same now.

  For the other three files the worker's records hold no hash. The worker's records are consistent with the head: m-edit.mjs was written at 02:39:30Z, before m-01, and the commit came at 02:43:11Z. Independently, the head's own `Product CI — shell` run 47599664084 (whose job includes `npm run verify`) concluded success.
- **M-1 shows the two named tests failing:** yes.
- **The sha256 returning:** the worker's record does not show it, because no after-revert hash was written. I close it independently:
  - the committed FeatureTab.tsx blob (git hash 772fa253…) has sha256 12539a1f…, equal to sha-before;
  - the commit (02:43:11Z) follows M-1's end (02:43:01Z);
  - the committed row 170 line has no mark (check 3);
  - the porcelain is empty.

  See finding D-2.

**The departures.** None weakens the evidence.
- M-1 ending with exit 0: the run's rc=1 is in m-05.log, and the hold was released.
- The interim report has no bearing on the evidence.
- The missing quote check: the gate's byte script resolves each New against the listing and the head. The quote check still applies to any lines the merge request byte-copies.
- The calls that named the live checkout: I cannot check them, since no transcript reads are allowed. The worktree's base, its clean state and its four-file diff show no effect.
- m-01 and m-02 do not name their folder. Their package counts fit bundle-viewer and then shell.

**Paraphrase note:** the commit carries a Signed-off-by trailer that m-msg.txt lacks, so it was added at commit time and not typed into the message file. The DCO sign-off run passed.

## Check 6: CI at the head (gh run list, g-08-runs.json)
`Product CI — shell`: run 47599664084, head 80cab27c38c592fa946e53c98baf0b5fa2ac20a6, completed, success. A second run, 47599900903 (same head), was in_progress when read.

Also at the head: DCO sign-off 47599900869 success; Ported notices 47599663998 and 47599900960 success; Exposure scan 47599900856 success.

## Check 7: the posture
Posture (a): changes nothing. The diff alters only display strings and accessible names in four shell UI and test files, and touches nothing docs/09 covers: grants, network, logging, the loopback socket, predicate admission or telemetry.
Posture (b): changes nothing. No path under protocol/, kernel/, engine/ or src-tauri/ is touched, and the origin and token admission of ADR-020 and the tickets of ADR-019 are untouched.
Posture (c): changes nothing. No command, invoke call or file under frontends/shell/src-tauri/capabilities/ is touched (default.json holds core:default, opener:default and dialog:default, unchanged).

None of the three is "changes" or "cannot say", so nothing here brings the piece to the human.

## Findings (by AUTONOMY §22's verdicts)
**Correctness:** none.
**Evidence:** none open. The M-1 return is closed by check 5's comparison.
**Architecture:** none.
**Documentation (must be fixed before the merge):**

**D-1.** frontends/shell/src/feature/FeatureTab.tsx, the module doc comment, the "Labels:" paragraph's last sentence.
- **What is wrong:** at the base all twelve of this file's rows carried the mark, so "Everything else is a P6 placeholder" held. At the head twelve unmarked strings are no longer placeholders, so the sentence is untrue. This is words only, in a worker's doc comment, not the human's wording, and not operator-visible.
- **How to land it:** under the wording-blocks paragraph the worker applies these words with no re-gate, and the PR body lists them. The record must name that this one line departs from the form's Change line ("no other character changes") and its Out-of-scope ("no wording beyond the mark"). The size becomes 47 changed lines (24 inserted, 24 deleted), within the budget of 50. The ToolSwitch.tsx comment ("the lines are P6 placeholders") stays true, because it does not cover the aria-labels.

Old (stands once at the head):
```
 * HoverReadoutView's own constants. Everything else is a P6 placeholder.
```
New:
```
 * HoverReadoutView's own constants. Every string here still marked `[P6 placeholder]` is a P6 placeholder; the twelve unmarked under ADV-2026-12-06-10 item 1 are read as the human's yes to each as it stands (ADV-2026-12-06-06 item 3).
```
Clause check against the code:
- **"Every string here still marked `[P6 placeholder]` is a P6 placeholder":** six marks remain at the head (script: 6). They are on NO_COLUMN_PROJECTED_TEXT, NOT_HELD_TEXT, unprojectedLine's template, the Attributes aria-label and the two feature-click last-click templates. The last two are rows 168 and 169, which stay in set B under ADV-2026-12-06-06 item 3.
- **"the twelve unmarked under ADV-2026-12-06-10 item 1":** FeatureTab.tsx has exactly 12 changed lines (rows 165–167 and 170–178), each losing only the mark. Item 1 gives the yes for those rows.
- **"read as the human's yes to each as it stands (ADV-2026-12-06-06 item 3)":** that item reads the move as the human's yes to each string as it stands, without its mark (paraphrase).

**D-2.** The merge request or closing record, at the M-1 clause.
- **What is wrong:** the form says the file is reverted with its sha256 equal to the head's, but the worker's files hold only the sha-before.
- **What to write:** any statement that the hash returned should cite this gate's check 5 (the head blob's sha256 12539a1f… equals m-04-sha-before, and the commit follows M-1). It should not present the return as recorded by the worker. Words only.

Note (not a finding): the merge request names `Product CI — shell` by id. Run 47599664084 is the completed success. Run 47599900903 was still running when read.

## Files read and commands run (df -m at the start: C: 486679 total, 436114 used, 50565 available, 90%; D: 476923 total, 425008 used, 51916 available, 90%)
**Read:**
- ref/: SIZES.txt, form-at-main.md, ADV-2026-12-06-10.md, ADV-2026-12-06-06.md, twenty-strings-listing.md (all whole).
- The diff, whole.
- In the head:
  - FeatureTab.tsx (comment lines 20–48 and the body 49–197);
  - ToolSwitch.tsx (header comment);
  - FeatureTab.test.tsx, App.selection.test.tsx and App.lateResult.test.tsx (the recorded-mutation comment lines);
  - docs/09_Security_and_Privacy.md (whole), ADR-019 (whole), ADR-020 (whole);
  - frontends/shell/src-tauri/capabilities/default.json;
  - .github/workflows/product-ci-shell.yml (grep);
  - KNOWN-LIMITATIONS.md and frontends/shell/MANUAL-WALKTHROUGH.md (grep).
- The worker's folder: every file (m-03.log by grep and sed ranges plus its tail).

**Commands (each exit 0 unless stated):**
- the HEAD, porcelain, branch, df and listing checks;
- the ref size and hash checks;
- four `git show | sha256sum` runs;
- git log, merge-base, diff with --name-only, --numstat and in full;
- g-01-check.mjs → g-02-check.log (node rc 0);
- g-03-control.mjs → g-04-control.log (rc 0, 48 false as intended);
- the g-05 per-string git grep (each git grep rc 0 on a hit and 1 on none, as logged; the call rc 0);
- the g-06 grep and two awk filters;
- the g-07 grep;
- two sed reads of FeatureTab.tsx and ToolSwitch.tsx;
- the worker folder listing and hashes;
- cat of the worker files;
- two grep/sed reads of m-03.log;
- the sha256 and hash-object comparisons, the commit log and the stat;
- `gh run list` → g-08-runs.json (rc 0; g-08-runs.err empty);
- the workflow grep;
- the ADR and capabilities listing with `git diff --name-only` on src-tauri, protocol, kernel, engine and docs (empty);
- the KNOWN-LIMITATIONS and walkthrough grep;
- the comment reads;
- `grep -c` of D-1's Old (1);
- the final HEAD and porcelain re-check and the gate file listing.

**Logs in D:/wt-data/marks14-gate:** g-01-check.mjs, g-02-check.log, g-03-control.mjs, g-04-control.log, g-05-grep.log, g-06-grep.log, g-07-grep.log, g-08-runs.json, g-08-runs.err.

REPORT PATH: state/consults/gates/2026-12-06-p6-marks-feature-tab-and-tool-switch-gate-at-80cab27c-reviewer.md

No call was refused.
