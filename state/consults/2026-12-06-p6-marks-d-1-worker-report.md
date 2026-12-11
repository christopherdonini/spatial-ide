*The worker's report on the marks gate finding D-1, applied under ADV-2026-12-06-12 item 1 and the form's Amendment 1 on PR 395, branch cut/p6-marks-feature-tab-and-tool-switch, from 80cab27c38c592fa946e53c98baf0b5fa2ac20a6; its references were copied from main 4ecfbc89 into D:/wt-data/marks14-d1/ref. Its dispatch is noted at 2026-12-06T03:25:50Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T03:26:43Z (date -u, the hold note), with the harness's two-space indent removed (1785 bytes, sha256 bdedb9d1600d55d5d0da78b27177520af082211ece62ac8193a03293016d6854); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T03:25:43.601Z to 2026-12-06T03:26:23.796Z, the model claude-sonnet-5-5 only (15 records); tool_use items Bash 12, Grep 2, Read 2, Write 6 as the script counts them over the records (the completion notice gave 11 tool uses; the counts here are twice that); 6 Bash calls had the main checkout as their starting folder, the shell default; the facts script does not show their commands. No call refused. The custodian read the pushed head d848590f against 80cab27c: one line changed in FeatureTab.tsx, 1 added and 1 deleted. It is a worker report, not a gate verdict; under the ruling no narrow read follows, and the advisor compares the line with the gate New by script at the merge check.*

---

MARKS D-1: COMMITTED d848590f3e851542983bdd3c05487f2abbd2a862

Steps:
- Pre-check: HEAD was 80cab27c, porcelain empty. The sha256 of ref files matched SIZES.txt. Exit 0.
- Step 1: d-01-edit.mjs exited 0 (d-02-edit.log: "whole-line hits 1 substring hits 1", "replaced line 33"). The script is 1176 bytes, sha256 1f82a3aeff31c938958d0342db4163166f0ec6e60e069e29e1f0894d3bc13dbe.
- Step 2: d-03-check.mjs exited 0. The script is 1412 bytes, sha256 fcb5797770c018c4d4a3184f8e52abc408acb7a301e623db4b77a24c0fa520eb. d-04-check.log, all true:
  - numstat only FeatureTab 1/1: true
  - one changed line, same line count: true
  - new equals gate New: true
  - replaced equals gate Old: true
  - marker count base 6 now 7 rises by one: true
  - no CR: true, ends LF: true
- Step 3: nothing was run (no npm, tsc, vitest, cargo, app or e2e).
- Step 4: commit exit 0, after one departure (below). `git show --numstat HEAD` gives 1 added, 1 deleted, frontends/shell/src/feature/FeatureTab.tsx. The message is as briefed, with a Signed-off-by line added by `-s`.
- Step 5: porcelain empty. The numstat from 02405a3b to HEAD:
  - App.selection.test.tsx 1/1
  - FeatureTab.test.tsx 8/8
  - FeatureTab.tsx 13/13
  - ToolSwitch.tsx 2/2
  - Total 24 added, 24 deleted.
- Step 6: `git push -q origin cut/p6-marks-feature-tab-and-tool-switch` in its own call, exit 0, no output. No PR was opened or changed.

Departure: the first commit attempt (exit 1) failed because I had not staged the file ("no changes added to commit"). The attempt changed nothing. I then ran `git add frontends/shell/src/feature/FeatureTab.tsx`, and the commit followed in a separate Bash call. Files touched: only FeatureTab.tsx in the worktree. The logs and scripts are in D:/wt-data/marks14-d1.

Refusals: No call was refused.
