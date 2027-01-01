New head 5a0b65460ca235001dfb1ffbe3fc694e0c0ba5a0, parent dfb06dea815f787eb0fdc17a02829989d84983db. One commit of tests, git commit -s, not amended, not published.

git diff --numstat dfb06dea8 HEAD
1	0	frontends/shell/e2e/reopen.mjs
1	0	frontends/shell/src/App.unanswered.test.tsx

Against b73d5386c: 965 lines (941 added, 24 removed), 21 files.

Each line is the ruled one, entered by script on a single exact match. Nothing else changed.

Checks, each once (logs main-in/logs/two-*):
- floor.sh alone at the start: above floor on both.
- node --check e2e/reopen.mjs: exit 0.
- npx tsc --noEmit: exit 0.
- vitest App.unanswered.test.tsx with the line: exit 0, 5 of 5, no skips.
- the same with the test line taken out: exit 1, 4 passed and 1 failed, A5, got [0, false] for [1, true]. The line was put back by the script, byte-equal; the diff before the commit was two added lines.

The suite's line has not been run in the app: only node --check.

Status: empty. No app, build, cargo or hold.

REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-two-test-lines-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
