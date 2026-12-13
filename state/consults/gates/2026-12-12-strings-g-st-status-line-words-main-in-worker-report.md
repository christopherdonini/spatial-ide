# G-ST (strings-g-st-status-line-words) takes main in, the worker's report

*Filed by the custodian. The report of the worker (Sonnet), the main-in of ADV-2026-12-12-25 item 2; by the facts script its first call was at 2026-12-12T18:38:18.652Z and its last at 2026-12-12T18:39:08.454Z, on claude-sonnet-5-5 alone, its calls Bash 12, SubagentHandback 1; the 6 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T18:39:25Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (2398 bytes, sha256 40d856ad7177cbad6b8bddfab194468f60c8b3c0d6975b87bfbe13adc095e09c). Its brief named this path; the report carries no REPORT PATH line, since the worker wrote no file there. Nothing is changed.*

---

G-ST MAIN-IN: MERGED 6906da9ce58b9f3174d026f9dd634bc4ebde64d6 over 6046716c and origin/main 597d0a32; conflicts 0; lines in neither side 0; published yes

W = 6046716c3f314d7b57c86552548af1d21ec41e54
M = 597d0a32f690703bd33b929b49122e7c2591529c
H = 6906da9ce58b9f3174d026f9dd634bc4ebde64d6
Merge base = 4ce2f3462992ca56ce3f44141eb2483444076cdd (as expected)

Step 1: entry HEAD = W and porcelain empty; fetch rc=0. Path lists: branch side 11 paths, main side 82 paths, shared 3 (KNOWN-LIMITATIONS.md, frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/src/residency/candidateArmSession.ts). All as expected.
Step 2: merge rc=0, no CONFLICT in output (grep count 0). Commit message has Co-Authored-By trailer plus one --signoff line.
Step 3: H^1 = W, H^2 = M. The commit body holds 1 Signed-off-by line.
w-05 script rc=0, total 0 lines in neither side. All 136 lines of w-05-neither.out end in 0 (135 paths plus TOTAL). Every path is 0, including the 3 shared ones. The script's stderr showed "fatal: path ... exists on disk, but not in W". That is `git show` on paths that are new on main and absent at W. The script treats those as empty, as the brief says, so this is expected.
Stat vs main (M..H): 11 files changed, 63 insertions, 62 deletions. This is the piece's own 11 paths.
Stat vs W (W..H): 91 files changed, 9363 insertions, 258 deletions.
Step 4: push rc=0 (6046716c..6906da9c). ls-remote prints 6906da9ce58b9f3174d026f9dd634bc4ebde64d6 for refs/heads/cut/strings-g-st-status-line-words, which is H. The worktree porcelain is empty after the push.

Files I wrote, all in D:/wt-data/gst-mainin-1212/w/: w-01-entry.txt, w-02-paths.txt, w-03-merge.txt, w-05-neither.mjs, w-05-neither.out, w-06-stat-vs-main.txt, w-07-stat-vs-W.txt. There is no w-04, because there was no conflict. I wrote no report file, because subagent report-file writes are refused. The report path named in the brief was not written; this message is the report.

Departures from the brief:
- The brief's main-side list was not given a count. It has 82 paths.
- One stray `git diff --stat M H` call ran with unset shell variables. It printed nothing and wrote nothing. The real stats were then run with full revs.
- Step 1's paths and step 3's H^ check each failed once on a literal `W`/`H^1` token typo in my command. I re-ran them with full revs, and the results above come from those runs.

No call was refused.
