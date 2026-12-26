V0.2 TWIN 2, THE WORDS:
New head: d3461de2f90578251a1d913ef7e5add9566fa89b (was 5615a541d301f35889fdf291fcca11a4df56daca, clean at start). Pushed in its own call; ls-remote shows the remote head equals it.

The four places (script D:/wt-data/twin2-words-1224/w/apply.mjs; every Old found once, no line of the limitations file began with "107. ", checked before any write; every line below printed PASS from its comparison):
1. KNOWN-LIMITATIONS.md 325157 bytes, sha256 1ed524ef27f048da02d9d0a6682a71feff3b2237bb505fd00f18a3d886ca227b
2+3. frontends/shell/MANUAL-WALKTHROUGH.md (rows L5 and L6) 425760 bytes, sha256 469b86de648b85d118a6026b6f6fc401141b232f73ecf89ee62b800efefe8c41
4. frontends/shell/e2e/README.md 109515 bytes, sha256 ce806939ec4ff01ad86e3d09ade56092625e20e75d7e2df36909ae6f2c3c7254
Note: f-01-item107.txt is 1988 bytes on disk (1987 plus its line end); the script accepted its ruled hash on the 1987-byte span.

Checks, each foreground with its exit code:
- verify-cites: exit 0. "verify:cites PASS — every rooted (in-tree) path:line reference across 3905 file(s) resolves. (265 loose reference(s) advised above.)"
- verify-quotes: exit 0 (it was moved to the background after 180 s; I read its own log). "verify:quotes PASS — 167 checked, 136 verified, 30 baselined, 1 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 950 ruling cites resolved, 0 ruling-cite errors."
- verify-test-claims: exit 0. "verify:test-claims PASS — all 998 claimed test(s) across 302 file(s) exist or are planned, superseded or withdrawn (110 planned, 16 superseded, 17 withdrawn, advisory)."
- git diff --check: exit 0.

Counts of the words commit (git diff --stat showed exactly the three files): KNOWN-LIMITATIONS.md +5 -0; MANUAL-WALKTHROUGH.md +2 -2; e2e/README.md +1 -1; total 8 insertions, 3 deletions.

Whole twin at head, d1769d5cc11063c04f0d6bf8fdf111ebdc01d922...HEAD: 10 files changed, 843 insertions(+), 19 deletions(-) (862 added plus removed).
numstat (added, removed):
5 0 KNOWN-LIMITATIONS.md
16 0 docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md
2 2 frontends/shell/MANUAL-WALKTHROUGH.md
10 0 frontends/shell/e2e/README.md
188 0 frontends/shell/e2e/broken-row.mjs
1 0 frontends/shell/package.json
533 0 frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx
32 15 frontends/shell/src/residency/candidateArmSession.ts
2 2 frontends/shell/src/streaming/tileViewportStreamManager.ts
54 0 kernel/tests/manual_walkthrough_fixtures.rs

Commit message: subject as ordered, one paragraph naming ADV-2026-12-24-63 and saying no code line and no test changes, the two trailers; the flag added the sign-off; I typed none.

What I did not do: no code line or test touched, no test run, no build, no app, no pull request opened or touched, no stash, amend, rebase or merge. One background call I made only to wait was a mistake (it printed one word); nothing else was run to pass time. The message file and script are in D:/wt-data/twin2-words-1224/w.

No call was refused.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-words-worker-report.md

---

The custodian's note, not the worker's words: filed as it arrived, (3187 bytes, sha256 e758a35fa318739c4e4ba4be9344ee263f7ed2d10705e73013fd37fdb9b49a59). The head, the clean tree and the remote branch were read again by the custodian.
