RECENTRE WORDS: PUBLISHED 9d002d69eb969f8962aee71aa2692354b50e7dfc; from N a6a43966; replacements 4 of 4; files 3; comment-only yes; numstat 4/4 (git per-file below: 1/1, 2/2, 1/1... total added 4, deleted 4); branch lines 967 of 1,050; branch files 13 of 13; reader test exit 0 at 9d002d69

Commit 9d002d69eb969f8962aee71aa2692354b50e7dfc, subject "docs: shell: the stall tests' and reader's headers name Amendment 3's tests and mutations (recentre-stall-three-observations)". Numstat as git prints it:
1	1	frontends/shell/e2e/stallObserverRead.mjs
2	2	frontends/shell/e2e/stallObserverRead.test.mjs
1	1	frontends/shell/src/diagnostics/stallTrace.test.ts

Diff from N (git diff -U0 N HEAD, w-03-diff.txt):
```
-// section 5 ... It is proven by `node e2e/stallObserverRead.test.mjs` (T12 to T28), run at the commit that holds this file.
+// section 5 ... It is proven by `node e2e/stallObserverRead.test.mjs` (T12 to T28 and T30 to T32), run at the commit that holds this file.
(stallObserverRead.test.mjs line 5)
-// T12 to T28 and T30 to T32 of RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 4: the reader (stallObserverRead.mjs) on synthetic JSONL with a known answer.
+// T12 to T28 of RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 4 and T30 to T32 of its Amendment 3, item 4: the reader (stallObserverRead.mjs) on synthetic JSONL with a known answer.
(line 8)
-// The mutation each test is aimed at (M12 to M28 and M30 to M32) is the form's section 4 table. A page time is in ms; `Run` writes the records the harness writes.
+// The mutation each test is aimed at is in the form's tables: M12 to M28 in section 4, M30 to M32 in Amendment 3, item 4. A page time is in ms; `Run` writes the records the harness writes.
(stallTrace.test.ts line 4)
-/** T5 to T8 and T29 of ...PREREGISTRATION.md section 4: the two instrument lines' shape. ... */
+/** T5 to T8 of ...PREREGISTRATION.md section 4 and T29 of its Amendment 3, item 4: the two instrument lines' shape. ... */
```
(Elisions "..." are mine for brevity; full lines are in D:/wt-data/recentre-words-1220/w-03-diff.txt.) The four new texts stand as in the brief's copy; the replaced texts are the "-" lines above.

Commands and results (all exit 0):
- Step 1: HEAD was a6a43966d4f0045885d6becd84f488a3a9334d60, status empty; f-01, f-02, f-03 taken from 8b557428b and read.
- s-01-apply.mjs (timeout 120): log w-01-apply.log: "counts 3 1", "pair 1..4 equals copy: true", each "old occurrences 1", "applied 4", rc=0.
- s-02-check.mjs (w-02-check.log), verbatim:
PASS pair 1 old 0 new 1 / PASS pair 2 old 0 new 1 / PASS pair 3 old 0 new 1 / PASS pair 4 old 0 new 1
PASS names frontends/shell/e2e/stallObserverRead.mjs frontends/shell/e2e/stallObserverRead.test.mjs frontends/shell/src/diagnostics/stallTrace.test.ts
PASS comment-only changed lines 8 non-comment 0
numstat 1/1, 2/2, 1/1; bad 0; rc=0
- Commit by git commit -s -q -F c-01-msg.txt (rc 0); status after: empty.
- §7 count (s-03-count.mjs over w-04-numstat.txt): stallObserverRead.mjs 220, stallObserverRead.test.mjs 218, stallTrace.test.ts 87, e2e/README.md 4, recentre-crossing.mjs 40, watchdog.test.ts 60, stallTrace.ts 55, watchdog.ts 25, checkDistClean.mjs 5, pan-anchor.mjs 15, stallObserver.mjs 114, WorkingCanvas.stallObservation.test.tsx 116, WorkingCanvas.tsx 8; "lines 967 <= 1050 holds"; "files 13 <= 13 holds".
- Reader test, in a shared hold (MACHINE_HOLD ... MACHINE_RELEASED in m-01-hold.txt), folder frontends/shell, `node e2e/stallObserverRead.test.mjs`, log w-05-reader-test.log. Summary line verbatim: "20/20 passed"; log's last line "rc=0". Log size 1751 bytes.
- Push (own call) rc 0 silent. ls-remote: "9d002d69eb969f8962aee71aa2692354b50e7dfc	refs/heads/cut/recentre-stall-three-observations". status --porcelain after: empty.
- Floor checks (before step 2, before step 6, end): each "/c above floor" and "/d above floor".

Departures from this brief: none. (My first-line numstat wording: added 4, deleted 4 in total, sum of the three per-file rows.)

REPORT PATH: state/consults/gates/2026-12-20-recentre-stall-three-observations-words-worker-report.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the words worker's report (ADV-2026-12-20-22 item 2), whole as it arrived, its lines without the two-space indent the message frame adds (4147 bytes, sha256 1bea439fa0d13068ff72028978809e3ab544ad7d87b999b16f71b814d9ecae69). Agent a3c0560d5cfb74cfc (worker), claude-sonnet-5-5 alone by the facts script, its calls from 2026-12-20T21:25:05Z to 2026-12-20T21:26:15Z; dispatched at 2026-12-20T21:24:25Z with a brief of 13042 bytes, sha256 3f9af4ba632e1fa711bba71beb7c429ecb1b5ad1b22a0ba0cd1b7a225e2fe599. The main checkout appears only as the recorded starting folder of 11 Bash calls, the shell's own. Its diff fence is shortened with its own elisions, and each of its labels names the change after it, the first change, in stallObserverRead.mjs, having none; git gives the change as one commit, 9d002d69eb969f8962aee71aa2692354b50e7dfc, on a6a43966d4f0045885d6becd84f488a3a9334d60, with no merge: 3 files, 4 added and 4 deleted (`git diff --numstat`, summed by script), the branch on origin at that commit and the worktree clean.*
