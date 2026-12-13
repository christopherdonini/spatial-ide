# Milestone 5's PR B: the main-in of main at e2777980, the worker's report (two hand-backs)

*Filed by the custodian. The worker (by the facts script, claude-sonnet-5-5 (39)) ran the main-in under ADV-2026-12-13-10 items 1 to 4; its dispatch was logged at 2026-12-13T07:16:18Z. It stopped at its step 6 and handed back; that first message was saved before 2026-12-13T07:26:31Z (date -u, the hold note), saved by the Write tool with the harness indent removed (3439 bytes, sha256 a6e578982307922cb213c41113d46de49a5f0c9d7b7acae2eb46e29cc822be9e). It resumed under ADV-2026-12-13-11 and handed back a second time; that message was saved before 2026-12-13T07:49:54Z, saved by the Write tool with the harness indent removed (2269 bytes, sha256 dbb639a3f09d7dc048b16f1c5825d071cf658f3f29a85b5dc3bd613d4080e6ba). By the facts script its records run from 2026-12-13T07:16:13.127Z to 2026-12-13T07:29:16.285Z; its calls: Bash 36, Read 8, Write 8, SubagentHandback 2; the facts script lists 18 calls with the main checkout only as the Bash tool's starting folder, and none that names it otherwise. Nothing is changed.*

---

## The first hand-back

M5B MAIN-IN AT c903e6b3: STOPPED at step 6: the typecheck errors are in a second file, src/App.jobs.test.tsx, besides StudioLayout.words.test.tsx, so this is not the known case of ruling item 3. No slot line added, no further runs, nothing pushed.

Step 1: HEAD = c903e6b359c9877d22825530daf95a15ab8babc3; porcelain empty; branch cut/shell-migration-milestone-5-pr-b; ls-remote = S; cat-file M = commit, T = tree. The ruling file matched its size and sha256 (5855, d9b17ca0...). The disk check showed C: 44153 MB and D: 226445 MB available. The three ref files matched SIZES.txt.
Step 2: merge exit 1; the conflict list was exactly KNOWN-LIMITATIONS.md and frontends/shell/e2e/README.md. Index check, verbatim:
diff vs T lists exactly two files: KNOWN-LIMITATIONS.md,frontends/shell/e2e/README.md OK
KL sha OK
README sha OK
no unmerged OK
no lockfile OK
Step 3: HEAD / HEAD^1 / HEAD^2 = 3e1748ab78390b0b3f6853f63fd47cd79edfb6e4 / c903e6b359c9877d22825530daf95a15ab8babc3 / e2777980f891396db66049c4247e490e934810c0.
Step 4: dated script output: "occurrences 1", then "74905ec45311c8e189f75a4b291ecaaf36a519538d3e3e34f5c0b4629fe4255c MATCH". Numstat: 2 0 frontends/shell/src/App.lateResult.test.tsx. Dated commit D = fd4f7fb96f53c6442a0a5928453b40b2b14cedc7 (parent 3e1748ab).
Step 5: cite check exit 0; last line: verify:cites PASS — every rooted (in-tree) path:line reference across 5230 file(s) resolves. (311 loose reference(s) advised above.)
Step 6: verify exited 2 (rc=2, last line of w-08-verify.log) at its typecheck. The typecheck error lines, with the long type lists cut where marked:
src/App.jobs.test.tsx(308,68): error TS2322: Type '"unknown-attempt"' is not assignable to type '"refused" | "success" | "succeeded-unaudited" | "picker-cancelled" | "cancelled" | "name-taken" | "export-running" | "summary-changed" | "name-refused"'.
src/App.jobs.test.tsx(322,37): error TS2353: Object literal may only specify known properties, and 'phase' does not exist in type 'ExportRunEnd'.
src/App.jobs.test.tsx(325,66): error TS2322: Type '"unknown-attempt"' is not assignable to type '"refused" | "success" | ... "name-refused"'. (same list as the first line)
src/layout/StudioLayout.words.test.tsx(19,7): error TS2322: ... is not assignable to type 'Slots'. Property '"activity.jobs"' is missing ... (this is the known case)
No test, build or later part of verify ran. Step 7 did not run, and neither did step 8 or the push.
Porcelain after the run: empty (checked). The branch is local only, with two commits ahead of S (merge 3e1748ab, dated fd4f7fb9). Remote still at S.
Likely cause (my reading, not tested): App.jobs.test.tsx uses export-end types ('unknown-attempt', 'phase' on ExportRunEnd) that main's changes since 260d81f1 no longer have. The ruling's item 3 says a second file that needs a line goes to the advisor with the lines.
Files written in D:/wt-data/m5b-mainin-1213/w: w-00-ruling.mjs, w-01-entry.txt, w-01b-disk.txt, w-02-sizes.mjs, w-02-merge.txt, w-03-check.mjs, w-04-check.txt, w-05-dated.mjs, w-06-dated.txt, w-07-cites.txt, w-08-verify.log, m-01-hold.txt, f-msg-merge.txt, f-msg-dated.txt.
Departures: I wrote w-00-ruling.mjs and w-02-sizes.mjs, which are extra node checks. I read RULINGS-SIZES.txt in the ref folder with cat. The dated script reads and writes the file as latin1 so its bytes are kept. The report file at the REPORT PATH was not written, per the no-report-file rule.
No call was refused.

## The second hand-back

M5B MAIN-IN RESUMED: PUBLISHED 4e10e64d0b94a9249e67c5415cec7976129eb554; slot e145868b413faf2e3617775ff30e6ac93abe6600; lines 4e10e64d0b94a9249e67c5415cec7976129eb554; verify exit 0; build exit 0; cite check exit 0

R1: the ruling-11 files matched SIZES-11.txt (ruling-11.md 4589 bytes, app-jobs-lines.json 736 bytes). HEAD was fd4f7fb9 and the porcelain was empty.
R2: the slot script found 1 occurrence and added the line. Numstat: 1 0 frontends/shell/src/layout/StudioLayout.words.test.tsx. Commit e145868b (parent fd4f7fb9).
R3: the lines script found each old line whole at its line number and unique, and the read-back showed 308, 322 and 325 OK. Numstat: 3 3 frontends/shell/src/App.jobs.test.tsx. Commit 4e10e64d. HEAD / HEAD^ / HEAD^^ = 4e10e64d0b94a9249e67c5415cec7976129eb554 / e145868b413faf2e3617775ff30e6ac93abe6600 / fd4f7fb96f53c6442a0a5928453b40b2b14cedc7.
R4: cite check exit 0. Last line: verify:cites PASS — every rooted (in-tree) path:line reference across 5230 file(s) resolves. (311 loose reference(s) advised above.)
R5: verify exit 0 (rc=0 as the log's last line). Vitest: Test Files 141 passed (141); Tests 1756 passed (1756). Other parts: "== 76 passed, 0 failed ==", "== 30 passed, 0 failed ==", node:test parts "tests 7, pass 7, fail 0" and "tests 23, pass 23, fail 0". I read these from a grep of the log and did not inspect every part. There was no third start.
R6: build exit 0. Last build line: "✓ built in 5.46s", then rc=0. Porcelain after the build: empty.
R7: pushed c903e6b3..4e10e64d. The ls-remote line is `4e10e64d0b94a9249e67c5415cec7976129eb554	refs/heads/cut/shell-migration-milestone-5-pr-b`.

Files I wrote after w-13, in D:/wt-data/m5b-mainin-1213/w: w-14-sizes11.mjs, w-15-slot.mjs, w-16-slot.txt, w-17-lines.mjs, w-18-lines.txt, w-19-cites.txt, w-20-verify.log, w-21-build.log, m-02-hold.txt, m-03-hold.txt, f-msg-slot.txt, f-msg-lines.txt.

Departures:
- The build call began with a grep of the verify log inside the same background call.
- w-14-sizes11.mjs is an extra node check I wrote, to run the size and sha256 check.
- The scripts read and write the files as latin1, to keep every other byte.
- The earlier report, from the stop at step 6, stands for steps 1 to 5, which are unchanged.

No call was refused.
