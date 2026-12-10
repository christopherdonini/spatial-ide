# PR 365, the Colour-by refill piece: the worker's commit of the reviewer's three README pairs (D-1 and D-2 of the narrow read at 08aaa220; ADV-2026-12-10-02 item 1); pushed at 5cf18082

*Filed by the custodian through a script from the final message of the worker (Sonnet); by the facts script its first call was at 2026-12-10T00:56:05.855Z and its last at 2026-12-10T00:59:51.547Z, on claude-sonnet-5-5 alone, its calls Bash 12, Write 4, SubagentHandback 1; the 6 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T01:00:10Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (2429 bytes, sha256 2362b56ab8513629539dcb62150534f0bb644527b2d3af8c43038ed1a884da77). Nothing is changed. This script read the commit, its parent and the branch on origin, and compared the README at the commit with the README at its parent under the three pairs of the filed narrow read: equal, and no other file differs.*

---

PUSHED: 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65

Word diff (git diff --word-diff=porcelain, the changed words; unchanged lines cut):
- D-1 pair 1: `-an app already listens on the debug port,` (the span removed from the "when the fixture is missing, ..." list)
- D-1 pair 2: `+When an app already listens on the debug port, \`lib.mjs\` refuses to attach and the run ends with that error and exit 1, before any check; when \`SPATIAL_E2E_OWN_STORE=1\` or \`SPATIAL_E2E_STARTER_STORE\` is set, \`lib.mjs\` attaches and the suite refuses that app itself, with exit 2.` (replaces `It is operator-run`, which is kept in the following line: the diff shows "It is operator-run and not in CI ..." unchanged)
- D-2: `-\`source-watch-idle\`)` then `+\`source-watch-idle\`, \`colour-refill\`)`

Checks:
- Start: HEAD was 08aaa22017fe1a4cf199621f7513d7f13627a3bd, porcelain empty, README was 117017 bytes with the expected sha256.
- cw-01-apply.mjs: 1802 bytes, sha256 58f26c9ef5b8d90f9c88307e374856837baa44d90de932118ca001f602fde4ed. It printed OK and exited 0. All six spans matched their lengths and sha256s. Each Old stood once and no New was present.
- README is now 117271 bytes, sha256 fc0e26a612201d664991a759548c600f5e94c08cf46ccc5406229d2f654cd4df, as expected.
- `git diff --numstat`: `2	2	frontends/shell/e2e/README.md`, exit 0.
- `verify-cites.mjs` exit 0: "verify:cites PASS - every rooted (in-tree) path:line reference across 4842 file(s) resolves." Log is cw-03-cites.log.
- Message file: cw-02-msg.txt, written with Write.
- Commit 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65, parent 08aaa22017fe1a4cf199621f7513d7f13627a3bd. Subject: docs: frontends/shell/e2e: the Colour-by refill entry says how the run ends when an app already listens, and the store section names the suite among those that read the session log. One file, 2 insertions, 2 deletions.
- Push, its own call: `08aaa220..5cf18082  cut/colour-by-refill-keeps-the-view -> cut/colour-by-refill-keeps-the-view`.
- Porcelain at the end: empty.
- df at the start: C: 47103 MB free, D: 85754 MB free. At the end: C: 47995 MB, D: 85754 MB.

Departures: none. No stops. The word diff above is condensed, not the whole output. The first run's output was too large, because the README's long lines are in the diff context. I did not run the suites.

REPORT PATH: state/consults/2026-12-10-colour-by-refill-keeps-the-view-readme-words-worker-report.md

No call was refused.
