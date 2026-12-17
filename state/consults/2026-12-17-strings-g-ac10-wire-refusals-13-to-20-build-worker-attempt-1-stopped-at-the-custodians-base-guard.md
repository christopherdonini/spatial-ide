G-AC10 WIRE BUILD: STOPPED: WHERE check, the base-versus-main diff. `git -C C:/dev/spatial-ide diff --quiet c943ade863a73eb2f14e8adc8f27a17c46036cde M -- engine kernel protocol` exited 1, not 0. I made no worktree, no branch and no change, and ran no build.

M = 44e286809e54445c1332b9f9f1f4d86382922c9a (origin/main after fetch).
Amendment 2 line check: `grep -c` printed 1, as required.
clang-cl: found at /c/Program Files/LLVM/bin/clang-cl.
df -m at the start: D: 168060 MB free, C: 99993 MB free. Both are above the floors.

The only file that differs between c943ade8 and M in engine, kernel and protocol is the following (`git diff --stat`, 1 file changed, 85 insertions):
```
 kernel/tests/manual_walkthrough_fixtures.rs | 85 +++++++++++++++++++++++++++++
```
Main added 85 lines to that kernel test file after the form's base commit. The form's §7 file list may not name it. I do not know whether a branch cut at c943ade8 is still the intended base. I did not decide this myself, as the brief says to stop. Please either confirm that c943ade8 is still the base despite that file or give a new base.

REPORT PATH: state/consults/gates/2026-12-17-strings-g-ac10-wire-refusals-13-to-20-build-worker-report.md
No call was refused.
