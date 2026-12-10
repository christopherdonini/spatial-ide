# engine-cancel-test-interrupt-reaches-prepare: the worker's report of the words commit at 47adb348

*The worker's report, not a gate. Filed by the custodian from the worker's hand-back message, below the rule, with the two-space indent the harness adds removed (1330 bytes, sha256 330a1104f66f836b4b58d13172c3626bfdb97c352c12b02a2c0355ea09485b17). Received before 2026-12-03T15:43:16Z (date -u, the hold note). The words are the reviewer's Old and New from its gate at 9d92f07d (`state/consults/gates/2026-12-03-engine-cancel-test-interrupt-reaches-prepare-gate-at-9d92f07d-reviewer.md`); ADV-2026-12-03-17 item 1 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-17-the-cancel-fix-goes-on-the-words-commit-two-items-to-the-first-interrupt-node.md`) rules that the words commit needs no re-gate and that the advisor compares it at the merge check.*

---

PUSHED: 47adb3488cce710948f0b7f0f9e6d35aef597687
- Preconditions: HEAD was 9d92f07d5f01…, and status was clean.
- Script: D:/wt-data/cancelfix/words/apply.mjs, 1255 bytes, sha256 c3ba9b0d2fd5b6ccb75d3dc68439eacdd5305c4b88accc5e48a2fc7708463239. Its size and hash checks on both word files passed, and so did its post-write check ("applied; new size 41040").
- git diff: one hunk in engine/src/cancel.rs, @@ -496,19 +496,22 @@, entirely inside the `///` doc comment. It removed the 13 Old lines and added the 16 New lines, as the brief gave them. I printed the whole diff before committing.
- fmt check: rc=0, log 0 bytes.
- df before and after: C: 43263 MB free, D: 51040 MB free, both unchanged.
- Numstat against 0aa4f9c0: 34 insertions, 6 deletions (`34	6	engine/src/cancel.rs`), which matches the reviewer's count. The commit itself shows 16 insertions and 13 deletions.
- Commit: 47adb3488cce710948f0b7f0f9e6d35aef597687, "docs: engine/src/cancel.rs: the in-flight cancel test's doc comment records the mutations as observed (the reviewer's must-fix at 9d92f07d, AUTONOMY 31)". It was made with `commit -s`.
- Push: `9d92f07d..47adb348  cut/engine-cancel-test-interrupt-reaches-prepare -> cut/engine-cancel-test-interrupt-reaches-prepare`. It was not forced.
- Departures and stops: none. I built nothing and ran no tests.
