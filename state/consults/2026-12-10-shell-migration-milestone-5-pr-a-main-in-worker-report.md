# PR 372, milestone 5's PR A: main at ebb04c7c taken in by the merge commit 05f49dac, not pushed, the worker report

*Filed by the custodian. The report of the worker (Sonnet) that merged main into the branch of PR 372; by the facts script its first call was at 2026-12-10T04:19:03.403Z and its last at 2026-12-10T04:20:37.884Z, on claude-sonnet-5-5 alone, its calls Bash 32, Write 2, SubagentHandback 1; the 16 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T04:21:11Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (5569 bytes, sha256 078bafb386743dbaf2476c01dce4363e01c7472af39ff40deee244317934a36b). Nothing is changed. This script read the count on both sides of the merge and the README at the commit: both are as the report says.*

---

MERGED at 05f49dacb5e9c47457c458bba0646a34482572d2, not pushed; checks (a) to (f) all pass

Parents are PIECE 260d81f1a44a5060122ee2f843ff383988ff0c19 and MAIN ebb04c7c795427c77d7d3cf4d8cb0217b6264ec8 (ma-08-a-head.txt).

Preconditions: HEAD was PIECE, porcelain empty, origin's branch was PIECE, MAIN is a commit. Disk: C: 47852 MB free, D: 81080 MB free.

**Counts (step 1, ma-01):** mine is 24 files, 2458 added, 140 removed, sum 2598. The custodian's count is the same.
After the merge, the same 24 paths from MAIN to the tree are 24 files, 2458, 140, 2598 (check d). The whole diff MAIN to HEAD is 27 files, 2518 insertions, 140 deletions. The extra 3 files are KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md and e2e/README.md.

**Conflicts (steps 2 and 3, ma-02 and ma-03):**
- One conflict only, frontends/shell/e2e/README.md, as expected. The merge-tree tree was 5eb2a850. The merge stopped on that file alone.
- Shape as briefed: HEAD side held PIECE's section "Conditions spec", the other side held MAIN's "The store of a launched app (scratch store)", and both were additions at the end of the file (conflict markers at lines 918, 935 and 943 of ma-04-conflict.md).
- Resolution (ma-05-resolve.mjs): MAIN's whole README, then one blank line, then PIECE's section cut from its heading to the end of the file. Both are byte-copied from git show, with the heading checked to be unique and MAIN checked to end in a newline. Then git add on the file.

**Check output, verbatim (ma-06-check.txt):**
```
tree e7869abccd2ac7d1a35a72e83654f147ec0cf0ec step2 tree 5eb2a8504f72b3b7f6db92fb13c1d3b1d5b11a67
(a) PASS
(b) PASS
(c) PASS (24 paths equal)
(d) files 24 added 2458 removed 140 sum 2598
(e) main 0 tree 1 PASS
(f) added marker lines 0 tree count 21 main count 21 PASS
```
Departure: the first version of ma-06-check.mjs called merge-tree itself. That call exits 1 on a conflict, so the script threw before any check ran. I kept that run as ma-06-check-v1-failed.mjs.txt. The final script reads step 2's tree id from ma-02 instead. It also still holds one unused line, the computation of j.

**Commit (step 6):** `git commit -s -F` ran with ma-07-msg.txt, as briefed. git added the Signed-off-by line itself from the configured user. That line carries an email, so ma-07-msg.txt is clean but the commit message has an address from git config. I typed none.

**Step 7:** ma-08-a-head.txt, ma-08-b-stat.txt, ma-08-c-cc.txt (50 lines, the README hunk only), ma-08-d-e2e-diff.txt. Files under frontends/shell/e2e that differ between PIECE and HEAD: README.md, colour-refill.mjs, console.mjs, lib.mjs, publish.mjs, reopen.mjs and selection.mjs are modified, and scratchStore.test.mjs is added.

**Step 8 (words main may have made untrue; changed nothing):**
- KNOWN-LIMITATIONS: the piece's items 77 to 79 sit after main's item 75. Item 76 is absent from this file as merged (not looked into). Nothing in them is made untrue by main. Nothing is said twice.
- MANUAL-WALKTHROUGH: Part AF is added at the end, and main has no Part AF. Its launch lines (`npm run tauri dev`, DevTools) do not touch the e2e store. No untrue sentence.
- e2e README: the two sections do not contradict each other. PIECE's "Conditions spec" says that neither suite is in CI and that C-E1 pins the arm. It says nothing on the store, so MAIN's section does not make it untrue. The "scratch store" section lists the suites that read the session log (`regression`, `residency-harness`, `source-changed`, `source-watch-idle`, `colour-refill`). It does not list `conditions` or `conditions-baseline`. conditions-baseline does read the session log, through `INHERITED_LOCALAPPDATA`. That section's list is therefore incomplete. It is a gap, not a falsehood: the section names its own suites and does not claim to be exhaustive.
- The suites' own code: both conditions.mjs and conditions-baseline.mjs make `mkdtempSync(join(TEMP_BASE, "spatial-conditions-"))` (or "spatial-conditions-baseline-") and set `process.env.LOCALAPPDATA` to it before importing lib.mjs. In lib.mjs, `storeForLaunch` keeps a `LOCALAPPDATA` whose last name begins `spatial-`. Neither suite is refused, and neither runs on another store. Both launch on their own scratch folder, kind "kept", and MAIN's section describes that case. Both set no `SPATIAL_E2E_OWN_STORE`.
- If an app is already listening on the CDP port, lib's `refuseAttach` now throws first, from `attachRefusal`. The suites' own message ("an app is already listening … started with another LOCALAPPDATA") is then reached only if the launcher's word or the starter's word is set. That is a dead branch in the common case, not an untrue sentence. The suites' own comments say the same thing twice, but no sentence is false. In both, the reading is from the code, not a run.

**End state (step 9):** HEAD is 05f49dacb5e9c47457c458bba0646a34482572d2, porcelain is empty, and origin/cut/shell-migration-milestone-5-pr-a is still 260d81f1a44a5060122ee2f843ff383988ff0c19.

**Files read:** the run files in D:/wt-data/m5a-mainin-1210 (ma-01 to ma-08), the e2e README, KNOWN-LIMITATIONS.md and MANUAL-WALKTHROUGH.md as merged, and conditions.mjs, conditions-baseline.mjs, lib.mjs and residencyTrace.mjs under frontends/shell/e2e, all through git -C D:/wt/m5a or paths in that worktree. Nothing from the main checkout, from sit-v02 or from any transcript or temp file.

No build or test was run. Nothing other than the one merge commit was changed.

REPORT PATH: state/consults/2026-12-10-shell-migration-milestone-5-pr-a-main-in-worker-report.md

No call was refused.
