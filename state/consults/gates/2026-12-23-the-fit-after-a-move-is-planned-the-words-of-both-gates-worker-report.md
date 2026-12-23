THE FIT AFTER A MOVE, WORDS OF BOTH GATES: PUBLISHED 6aa0b8edf98b5caf086fb57c81990e2f3d1b1613; comment lines only yes; the bracket's and the block's bytes equal yes; typecheck 0, tests 0; cites 0, quotes 0, test claims 0; session file 21 of 26; tree clean yes

Before: HEAD 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2, porcelain empty. The commit is 6aa0b8edf98b5caf086fb57c81990e2f3d1b1613 `docs: shell: the comments of the fit after a move in both gates' words`, body of two plain sentences, then the Co-Authored-By and Claude-Session lines (`-s` added the Signed-off-by line; I typed none). I staged the two files by path. `git diff --numstat HEAD~1 HEAD`: 1 1 KNOWN-LIMITATIONS.md; 7 5 frontends/shell/src/residency/candidateArmSession.ts. `git diff --name-only 1ebb48a2a HEAD` names those two files only.

THE MAKING (`w-50-apply.py`, output `w-51-apply.log`, rc 0)
- It read both input files and checked size and sha256 first: item-64-bracket.txt 219 bytes, sha256 0764143218de1001f88beb71789ce53a7f6d6edc7af67c29cef49c5fca37656b, no final line break; block-comment.txt 529 bytes, sha256 01d3e90078ca2654604513b0bd22d857a9622d7c951d27849a54bb3a1991481e, no final line break. Each old text was counted to stand exactly once before it was replaced (the bracket's opening, the second comment line, the two older lines, the anchor above `emitResidencyStatus();`, the `relinquishFill` sentence, the top comment's words); the old bracket was 179 bytes, one line, one opening and one closing bracket.
- Change 1 replaced the bracket in the source comment of item 64; change 2 replaced the second comment line of the block by the three lines (four leading spaces each, as in the file); change 3 moved the two older lines to directly above `emitResidencyStatus();`; changes 4 and 5 are the two word replacements.

THE DIFF (candidateArmSession.ts, whole; lines cut at 400 characters only on display, the file itself is unchanged by that)
```
@@ -73,7 +73,7 @@
- * still delivering). Tile-keyed planning therefore begins at the first of two moments
+ * still delivering). Tile-keyed planning therefore begins at the first of these moments
@@ -321,7 +321,7 @@ export interface CandidateArmSession {
-   * It does not stop the plan of a fitted view that is waiting (the fit after a move, `ingestAndMaybeEstablishFrame`): a Cancel inside that wait leaves the wait running, and the plan comes when it ends.
+   * It does not stop the plan of a fitted view that is waiting (the fit after a move, `ingestAndMaybeEstablishFrame`): a Cancel inside that wait leaves the wait running, and the plan comes when it ends, if a tile frame then exists.
@@ -1254,10 +1254,10 @@
     evictedTileCountSession += outcome.evictedTileKeys.length;
-    // Viewport-residency cut P4: every ingest may have moved `manager.overBudget` or the resident
-    // feature count -- recompute and forward the declared-partial-view status after each one.
     // The automatic fit just replaced the view a move planned or is waiting to plan (`hasPlanned`: planned; `pendingViewportChange`: waiting): the view now shown goes into the ordinary wait, the last box wins.
-    // A Cancel (`relinquishFill`) inside that wait does not stop it: the debounce is not cancelled there, and its plan comes when the wait ends.
+    // A Cancel (`relinquishFill`) inside that wait does not stop it: the debounce is not cancelled there, and its plan comes when the wait ends, if a tile frame then exists.
+    // A later move or a new look takes its place. A canvas of no size gives no box, and this block then plans nothing. After a Cancel between a reissue and its mint, or a first look that fails, the fitted view may stay
+    // unplanned until the next move; the line then says that filling stopped or that loading failed, and never the complete sentence.
     if (outcome.cameraFitted === true && (hasPlanned || pendingViewportChange)) {
       ... (unchanged code lines)
@@ -1265,6 +1265,8 @@
       }
     }
+    // Viewport-residency cut P4: every ingest may have moved `manager.overBudget` or the resident
+    // feature count -- recompute and forward the declared-partial-view status after each one.
     emitResidencyStatus();
     syncScanLiveness(); // P5f should-fix 3: establishing the frame can start tile planning downstream
```
Note on the fence: the two sentences that begin "A Cancel (`relinquishFill`)" and "A later move..." are the lines of the input file; the third line of the block begins `// unplanned`. The diff is shown with the unchanged code lines of the block elided; every other line is as `git diff` printed it.

KNOWN-LIMITATIONS.md (one line, word diff of the bracket, from `git diff --word-diff=porcelain`): the old bracket "(the exception: a Cancel pressed while a fitted view waits, after an automatic fit replaced a move, leaves that view to be planned when its wait ends, if a tile frame then exists)" is replaced by "(the exception: a Cancel pressed while a view waits to be planned, a move's or the fitted view that replaced it, leaves that wait running, and the view it then holds is planned when it ends, if a tile frame then exists)" (the 219-byte input).

THE PROOF (`w-52-proof.py`, rc 0, output `w-53-proof.log`; each pass line printed from its comparison)
```
PASS only these two files changed against the base: ['KNOWN-LIMITATIONS.md', 'frontends/shell/src/residency/candidateArmSession.ts'] == ['KNOWN-LIMITATIONS.md', 'frontends/shell/src/residency/candidateArmSession.ts']
PASS no CR in the diff: count of CR bytes = 0
PASS every added and removed line of candidateArmSession.ts is a comment line: 7 added, 5 removed, 0 not comment lines
     (blank lines among added or removed: 0)
PASS the session file with comment lines and blank lines taken out is the same bytes as at the base: 26900 == 26900 bytes, sha256 e8cc71faa996ab3c == e8cc71faa996ab3c
PASS KNOWN-LIMITATIONS.md: bytes before the bracket equal: 250935 == 250935
PASS KNOWN-LIMITATIONS.md: bytes after the bracket equal: 117598 == 117598
PASS KNOWN-LIMITATIONS.md: the new bracket is the 219 bytes of the input, sha256 0764143218de1001f88beb71789ce53a7f6d6edc7af67c29cef49c5fca37656b, 219 bytes
PASS KNOWN-LIMITATIONS.md: the old bracket opens and closes as named and holds no line break: 179 bytes
PASS no CR in either KNOWN-LIMITATIONS.md: old 0, new 0
PASS no CR in either candidateArmSession.ts: old 0, new 0
PASS the block comment (3 lines, 529 bytes) stands once in the session file, sha256 01d3e90078ca2654604513b0bd22d857a9622d7c951d27849a54bb3a1991481e
PASS the two older lines stand once, directly above emitResidencyStatus();
numstat against main (working tree), the form's own counting command with the base replaced by main 93120d8cd:
   1	1	KNOWN-LIMITATIONS.md
   4	0	docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md
   7	3	frontends/shell/src/canvas/WorkingCanvas.tsx
   25	0	frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx
   468	0	frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx
   19	2	frontends/shell/src/residency/candidateArmSession.ts
PASS candidateArmSession.ts: 19 added + 2 removed = 21 of 26
   piece sum (insertions plus deletions) = 530 of 579; stop at 600
FAILS: 0
```
Departure on the count: the form's §7 counts `git diff --numstat <base> HEAD` and its base is 00fc7dc1f; the head now has the merge of main, so I replaced the base by main 93120d8cd (the merge's second parent), against the working tree before the commit. The piece's own change against main is the same six files as in the main-in report.

THE CHECKS
- Hold (`m-19-hold.txt`, 0 MACHINE_WAITING lines; the script `w-54-words-run.sh`, `-Minutes 20 -MaxWaitMinutes 120`): `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:69288 also=bash.exe:78600 (commands started from now on inherit it; release when done)`; `hold rc=0`; `/c above floor`; `/d above floor`; after the runs `/c above floor`, `/d above floor`, `floor at end rc=0`; `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:69288 affinity=FFFF (cores 0-15)`. No exit 95 to 99.
- Typecheck (`w-55a-words-tsc.log`): no output, rc=0. Tests: `npx vitest run src/residency/candidateArmSession.fitAfterMove.test.tsx src/canvas/WorkingCanvas.wiring.test.tsx` (`w-55b-words-vitest.log`): "Test Files  2 passed (2)", "Tests  34 passed (34)", rc=0. Both with the PREFIX, run on the working tree before the commit.
- Outside a hold, from the worktree (the tool's cwd is another folder; I gave absolute paths for the quotes check): `node scripts/plan/verify-quotes.mjs` with the six changed files of the branch as absolute paths, rc 0 (`w-56-words-quotes.log`): "verify:quotes PASS — 1 checked, 1 verified, 0 baselined, 0 advisory, 0 baseline entry errors, 0 hash-reference errors (0 hash-baselined), 0 hash-baseline entry errors, 15 ruling cites resolved, 0 ruling-cite errors." `node scripts/plan/verify-test-claims.mjs` rc 0 (`w-57-words-test-claims.log`): "verify:test-claims PASS — all 1456 claimed test(s) across 410 file(s) exist or are planned, superseded or withdrawn (60 planned, 67 superseded, 17 withdrawn, advisory)." `node scripts/plan/verify-cites.mjs` rc 0 (`w-58-words-cites.log`; the tool moved it to the background after 180 s and I waited for its notice): "verify:cites PASS — every rooted (in-tree) path:line reference across 6455 file(s) resolves. (339 loose reference(s) advised above.)"

THE PUBLISH
- `git -C D:/wt/fit-build-1223 push -q origin cut/the-fit-after-a-move-is-planned` in a call of its own: no output. Then `git ls-remote origin refs/heads/cut/the-fit-after-a-move-is-planned` printed 6aa0b8edf98b5caf086fb57c81990e2f3d1b1613, equal to `git rev-parse HEAD`; porcelain empty (0 lines); floors "/c above floor", "/d above floor". The pull request was not touched.

Departures: (1) the count's base as stated above; (2) the checks ran on the working tree before the commit, as the order lists them first; the commit is those same bytes (the commit's numstat is 1 1 and 7 5, the proof's changed-line counts). No app started, no process of mine left running.

REPORT PATH: state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-the-words-of-both-gates-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: the worker's report of the comment words, whole, as it arrived (10229 bytes, sha256 151465530f118db6a9ce3938d6c5a94a10c875b8b34db5f6b793d05691d76117). The custodian checked by command that the commit changes comment lines only, that both texts stand in it byte for byte, and that the lines are as counted.
