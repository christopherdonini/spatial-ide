AC10 WORDING 5 TWIN BUILD: PUBLISHED 1672a45cad5adf3f11901c230cd9663e854e4577; first commit 7832de4c2da94590d08b8e9741d9a0165b88cdf1; base 8a3f6cf1487fb15b2f986e407f90f062eea76091; +7/-5 over 3 files (12 changed lines; ceiling 30); M-1 as predicted yes; build exit 0; tsc exit 0; vitest exit 0; cites exit 0

M = c7efca8677a3ce51b512c5a45841197bb7d48423 (form present, cat-file rc 0). origin/release/v0.2 = the stated 8a3f6cf1. Worktree D:/wt/w5twin, branch cut/strings-ac10-wording-5-twin-on-release-v0-2. Two commits: 7832de4c (the change), 1672a45c (the M-1 record). No pull request opened.

NUMSTAT (base..HEAD): KNOWN-LIMITATIONS.md 2/2; frontends/shell/src/App.attributes.test.tsx 3/1; frontends/shell/src/App.tsx 2/2.

STEP 2 (script s-02-texts.mjs; log w-02-texts.log; all in D:/wt-data/w5twin-build-1217/w). My first run stopped on a bug in my own fence cut (it took one byte too many); I fixed the script and reran. No source was changed. Final run, STEP2 RESULT: ALL SOURCE CHECKS PASS.
- t-w5.txt: 133 B, sha256 181898034bcc20a20913d5f09ae7437799b3897d8578e33f9d84d434b9d12c9f, no code point above U+007F. The stated value matches (wording 5's form, the line after its fence).
- t-oldend.txt: 459 B, 79f41542250863cd43d8fdc25237dc0ef740a1942576f4d80698831944683caf, none above U+007F. Matches the stated value (the form's Old-end section).
- t-three.txt: 740 B, 8b8af83d01eaabfa4754e4de5bbb3f02a0a34e1372c53d8b36b2565d4be6a9dc, none above U+007F. Matches ADV-2026-12-16-20 item 1.
- t-newend.txt: 3709 B, 64d1d5e31229c6903f538a8e9fb3207eb7d54307c64480b9d6748e1921800053, none above U+007F. Matches ADV-2026-12-16-20 item 2.
- t-anchor.txt (Change line (3)): 65 B, 8ce56cad...8319. It occurs once on line 477.
- No size or hash is stated for these, so I print them. All have no code point above U+007F except as noted:
  - t-comment-plus.txt: 529 B, dceb54ff313c9b9d2eb0ecb5d4d922057af71f74c86bc61f7abfc5dd35d4f92e
  - t-const-plus.txt: 169 B, a7ab8281...afc9f
  - t-test-plus.txt: 193 B, c3ef07e0...a314
  - t-mut1.txt: 201 B, 6c93735c...31fc
  - t-mut2-pr427.txt: 332 B, 4abde67d...d0e5. It has two U+2026, from the "…" in the error text.
  - base line 477: 1384 B, 52c42e12...9b11
  - base line 478: 8465 B, 80ebad67...98ac, with two U+00A7.
- Source checks, all pass:
  - Line 834 holds ATTRIBUTES_NOT_HELD_TEXT and equals the diff's minus line.
  - Line 828 equals the diff's comment minus line, and test line 216 equals the diff's test minus line.
  - Line 477 holds the anchor once.
  - Line 478 ends with the Old end, once.
  - The diff's constant plus line equals the constant built from wording 5, and the test plus line carries wording 5.

STEP 5 (s-05-checks.mjs, rc 0 both runs; w-06-checks-wt.log before the commits and w-10-checks-head.log against base..HEAD with both commits). Each run printed the same 13 PASS lines and "STEP5 RESULT: ALL PASS":
PASS the numstat gives the three files alone
PASS changed lines 12 within 30
PASS wording 5 once in App.tsx
PASS wording 5 once in the test
PASS the new comment sentence once in App.tsx
PASS the three sentences once in KNOWN-LIMITATIONS.md
PASS the three sentences on line 477
PASS line 477 with the space and the three sentences out equals base line 477
PASS the New end once, at the end of line 478
PASS KNOWN-LIMITATIONS.md with line 477 and the end of 478 put back equals the base byte for byte
PASS App.tsx with its two lines put back equals the base byte for byte
PASS the RECORDED MUTATION first line once in the test
PASS the test with its two comment lines out and its assertion line back equals the base byte for byte
(The last two checks are my additions, on the test file.) Vitest on src/App.attributes.test.tsx before the first commit: rc 0, 1 file, 3 tests passed (w-07-vitest-attr.log).

DIFF base..HEAD. Hunks verbatim, with the long lines cut to 200 characters (I did the cut). The test file hunk, the App.tsx constant line and the three code lines are in full below; the comment, the KNOWN-LIMITATIONS lines and the RECORDED MUTATION lines are cut.
KNOWN-LIMITATIONS.md at 477/478:
-    The Feature tab shows ... [cut]
-    <!-- The advisor's wording under the human's delegation of 2026-11-13 (state/directives/...-the-advisor-merge [cut]
+    The Feature tab shows ... [cut]  (line 477 is the base's plus one space and the three sentences after the anchor)
+    <!-- The advisor's wording ... [cut]  (line 478 ends with the New end)
Test file:
+  // RECORDED MUTATION for "shows a status item when the canvas keeps a batch without attributes, and not for the next open": M-1, one character of `ATTRIBUTES_NOT_HELD_TEXT`'s value (App.tsx) change [cut]
+  // Observed at 7832de4c2da94590d08b8e9741d9a0165b88cdf1: the run failed at the exact-match assertion on the `.attributes-not-held` text (line 218 of this file at that commit), with the error: Asser [cut; the line's full text is in the second commit, see the M-1 section]
-    expect(q(".attributes-not-held")?.textContent).toContain("not held");
+    expect(q(".attributes-not-held")?.textContent).toBe("Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.");
App.tsx:
- * The status item for batches kept without attributes (a P6 placeholder; milestone 4 PR A, section 2.2 (d)): it states the canvas's fact only.
+ * The status item for batches kept without attributes (milestone 4 PR A, section 2.2 (d)); the line's words hold on the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 it [cut]
-const ATTRIBUTES_NOT_HELD_TEXT = "[P6 placeholder] Some features' attributes were not held since this dataset was opened: the resident attribute limit was reached.";
+const ATTRIBUTES_NOT_HELD_TEXT = "Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.";

COMMENT'S OTHER SENTENCES (the three sentences of the "Not covered" block, App.tsx lines 830-832 on the branch, all unchanged) against the branch code with wording 5 in place:
- "the baseline arm, which only the dev-gated setResidencyArm switch selects, reports before its vertex-ceiling check": TRUE. setResidencyArm is registered at the dev hook in App.tsx. The pushBatch path calls withinAttributes before addBatch.
- "pushBatch runs withinAttributes, which calls onAttributesNotHeld, and only then residentRef.current.addBatch, which can refuse the batch (ResidentVertexCeilingExceeded)": TRUE. In WorkingCanvas.tsx, pushBatch decodes through withinAttributes first. ResidentVertexCeilingExceeded is in canvas/limits.ts and is imported by residentSet.ts.
- "So a batch that check then refuses can still set this item": TRUE, from that order.
- "the candidate arm's pushTileBatch ... withinAttributes runs on the decoded batch before ingestTileBatch evicts, trims or deduplicates it ... judged against the bytes held before that call's evictions": TRUE. In WorkingCanvas.tsx, pushTileBatch calls withinAttributes with tileResidentRef.current.getBatches() before ingestTileBatch. In tileIngest.ts, ingestTileBatch does planTileEviction, evictTile, trimBatchToVertexBudget, then addBatch.
- The new first sentence's symbols: the pushed comment names onAttributesNotHeld, "which withinAttributes calls when it changes a batch". TRUE: withinAttributes in WorkingCanvas.tsx calls onAttributesNotHeldRef.current when kept !== decoded.
No untrue sentence; no stop.

ROW AC12 of frontends/shell/MANUAL-WALKTHROUGH.md (Part at the AC rows) and its "Before AC1" text. Row AC12 names the status bar's words in three places and quotes none of them: "while the status bar says that some features' attributes were not held", "wait until the status bar says that some features' attributes were not held", and "the status bar still says that some features' attributes were not held". With wording 5 in place these are TRUE as descriptions of the fact (wording 5 says the app could not keep attribute values for some features); they are not literal quotes of the line. The "Before AC1" text on AC12 names the 268,435,456-byte limit and item 51 and no status-bar words: TRUE. Nothing changed there. If the custodian reads "names the status bar's words" as requiring the literal words, those three would be untrue; I read them as the fact, not the text, and said so rather than stop.

M-1 (s-07-m1.mjs, log w-08-m1.log, one hold, hold exit 0 since the script's own exit is separate): App.tsx sha256 before and after c00e570900589e1c4ce874913df33662926edde13501731032cfd85c83753517 (identical). Mutation: `= "Since this` to `= "Sinse this` in the constant line, found once. vitest exit 1; 1 failed, 2 passed. Failing test: "App: the open's projection set and the inspected feature's attributes (milestone 4 PR A), through the real App > shows a status item when the canvas keeps a batch without attributes, and not for the next open". Verbatim lines from the log:
AssertionError: expected 'Sinse this dataset was opened, the ap…' to be 'Since this dataset was opened, the ap…' // Object.is equality
 ❯ src/App.attributes.test.tsx:218:52
The second commit (script s-08-second.mjs) byte-copies the error and the 218 from that log into the comment's second line. The log's first line was written before the test commit, so the comment's first-commit second line read "Predicted, not yet observed: the run fails at the exact-match assertion on the `.attributes-not-held` text." Porcelain was empty after M-1.

OTHER HEAVY RUNS, all in holds with their own logs, all rc 0:
- npm ci in renderer/bundle-viewer (w-01-ci-bv.log).
- npm ci in frontends/shell (w-03-ci-shell.log).
- npm run build at the base (w-04-build-base.log).
- npm run build at the head, "built in 6.24s" (w-11-build-head.log).
- npx tsc --noEmit at the head (w-12-tsc.log).
- npx vitest run, whole, at the head: Test Files 123 passed (123), Tests 1573 passed (1573) (w-13-vitest-all.log).
Porcelain empty after the installs and the build.

CITE CHECK (w-14-cites.log, foreground): "verify:cites PASS — every rooted (in-tree) path:line reference across 3901 file(s) resolves. (268 loose reference(s) advised above.)" and rc=0.

LS-REMOTE: 1672a45cad5adf3f11901c230cd9663e854e4577	refs/heads/cut/strings-ac10-wording-5-twin-on-release-v0-2. Porcelain at the end: empty. The push printed GitHub's "create a pull request" hint; I opened none.

DF (MB free, D: / C:): before step 1, 186846 / 98486; after the base build, 186561 / 98450; at the end, 186389 / 98460. All above the floors (30,720 / 35,840).

CALLER GREP / CROSS-MODULE: none. The change is a status-line string, a doc comment, a test assertion and two lines of KNOWN-LIMITATIONS item 51. No pub item, callback or option was added. The one seam read is App.tsx's ATTRIBUTES_NOT_HELD_TEXT against the test's `.attributes-not-held` text, proven end to end by the test (App.attributes.test.tsx, through the real App) and by the M-1 failure.

PRE-GATE SELF-CHECK (the four classes): (1) cross-module use: no cross-module interface was written; the status line and the test sit in the same module. (2) completion claims: each points to a log in w. (3) user-facing message: the status line is the only one, and it is the human's own wording as the form binds it. (4) required tests: the changed test reaches its exact-match assertion, as the M-1 failure at line 218 shows.

MODEL: Sonnet 5.5 (claude-sonnet-5-5), by the harness note; no override; no context handoff received or produced. No usage figures at hand.

FILES READ: the twin form, wording 5's form with its Amendments 1 to 3 and ADV-2026-12-16-20 (all by git show at M), PR 427's diff, the three files at the base, the MANUAL-WALKTHROUGH.md AC12 row and Before AC1 line, and WorkingCanvas.tsx, tileIngest.ts and residencyArm.ts by grep or sed. I did not read the architect's draft (sections 3 to 6); the form and the checks above carried the work. PATHS NEEDED AND NOT GIVEN: none.

DEPARTURES FROM BRIEF OR FORM: (a) The step-2 script was run twice; the first run stopped on my own off-by-one (the files in w were overwritten by the correct run). (b) Step 5 and the second-commit check run the same script with a "head" mode; I added the test-file reversal check, which the brief did not list. (c) The M-1 script ran vitest through node's spawnSync inside the one hold, and the run's exit code is in the log, not the hold's exit code. (d) I read row AC12 as true, as said above. (e) The first-commit RECORDED MUTATION second line was my own typed prediction sentence, as the brief and Amendment 1 ask. (f) The hold queue was occupied by another project's turn for the first hold; the waits are not counted against the 60 minutes.

REPORT PATH: state/consults/gates/2026-12-17-strings-ac10-wording-5-twin-on-release-v0-2-build-worker-report.md

No call was refused.
