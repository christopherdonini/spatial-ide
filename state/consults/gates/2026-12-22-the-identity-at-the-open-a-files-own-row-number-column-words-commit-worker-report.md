NAMES PIECE 1, WORDS COMMIT: PUBLISHED da095165136815d9cfa1f881c9f87d74c26f58e7; files 3; code lines changed 0; lines of the protocol list 6 of 6; fmt 0; cites 0 (PASS line; rc echo went to the background notice, which gave exit 0); quotes 0 (same); test-claims 0; the piece now 1291 of 1322

Start checks held: HEAD 020dacee..., porcelain empty. All three old texts occurred exactly as given (once; protocol 3+3).

diff -U0 (numstat: dataset.rs 2/1, skp.rs 3/3, SKP-V0.md 6/6):
```
@@ -2216 +2216,2 @@ engine/src/dataset.rs
-/// value. A usable or unusable `id` and a declared column never reach it.
+/// value. A declared column never reaches it, nor does a column read as `id`, usable or not, on
+/// an open without the choice.
@@ -2369,3 +2369,3 @@ kernel/src/skp.rs
-                // engine built it; a third value, `session-ordinal:file_row_number`, for a file whose
-                // own column takes the place of the row number. Passed through as `column` is; the
-                // kernel composes nothing.
+                // engine built it; from `skp/0.19`, a third value,
+                // `session-ordinal:file_row_number`, for a file whose own column takes the place of
+                // the row number. Passed through as `column` is; the kernel composes nothing.
@@ SKP-V0.md lines 1367, 1422, 1480: "...`skp/0.17` and `skp/0.18` entries)." -> "...`skp/0.17`, `skp/0.18` and `skp/0.19` entries)." (long lists; the 1422 and 1480 lines likewise with their own starts)
@@ SKP-V0.md lines 1552, 1594, 1641: "(§8's `skp/0.18` entry)." -> "(§8's `skp/0.18` and `skp/0.19` entries)."
```
(The two Rust diffs are shown whole; the six protocol lines are summarised, the full -U0 text was in my run.) Every changed Rust line is a comment line.

Checks (last lines):
- cargo fmt --all -- --check: rc=0.
- verify-cites: "verify:cites PASS — every rooted (in-tree) path:line reference across 6329 file(s) resolves. (338 loose reference(s) advised above.)"
- verify-quotes: "verify:quotes PASS — 491 checked, 459 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors ..."
- verify-test-claims: rc=0, "verify:test-claims PASS — all 1424 claimed test(s) across 403 file(s) exist or are planned, superseded or withdrawn (...)"
- Form count vs c10de447: sum 1291 (added 1138, removed 153), taken on the working tree before the commit. Own rows: dataset.rs 2/1 and skp.rs 3/3 as above, SKP-V0.md 6/6.

Commit: da0951651 (-s, message file as given). Publish: ls-remote prints da095165136815d9cfa1f881c9f87d74c26f58e7 refs/heads/cut/a-files-own-row-number-column = HEAD; porcelain empty.

Departures:
- Edits made by a Node script file (D:/wt-data/p1-words-1222/edit.mjs) with exact-count guards, not the Edit tool.
- The cites and quotes runs were moved to the background by the tool after 180s; their rc lines went to the notice, so the PASS lines are the evidence; I read only the logs, never the task output file.
- The form count was 1291 of 1322 before commit; the commit itself did not change it.

REPORT PATH: state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-words-commit-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: the report of the commit of words after both build gates of names piece 1, as it arrived, its lines without the two-space indent the message frame adds (3201 bytes, sha256 7bc229cd6da3ba96ed9f6e2399a1ab6e0db044ada5bda68075c58ca2d1b40684).
