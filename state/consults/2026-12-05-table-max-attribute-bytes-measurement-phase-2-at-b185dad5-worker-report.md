*The build worker's final message for the PLAN node `table-max-attribute-bytes-measurement`, phase 2, at its branch head `b185dad5acdd98c944646506579b2438a12373f5` (commit C). Filed by the custodian from the agent's final message, received before 2026-12-05T06:36:39Z (date -u, the hold note), with the harness's two-space indent removed (6350 bytes, sha256 6476ab1971f2039464188711959a7ba593a4882b14e57b8dea7ab54efaefa477); the agent wrote no file. A worker's report, not a gate: its claims are the gates' to check. Its two departures (the comments inserted by a node script, not the Edit tool; one Edit call repeated after the Edit tool's own read check) go to the build gates and to the advisor. Its run over both phases, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T05:50:32.170Z to 2026-12-05T06:36:03.876Z, 89 on claude-sonnet-5-5; Bash, Read, Write, Edit; 40 Bash calls began in the main checkout's folder, the harness's start folder, matched by working folder alone, and the main checkout's tracked files were unchanged after.*

---

PUSHED C: b185dad5acdd98c944646506579b2438a12373f5

COMMITS
- T 0531a4aa73ea1956aad8a5b07ba0e3da3b156b18 (phase 1): test: frontends/shell: TM-1 to TM-3, ... (table-max-attribute-bytes-measurement T).
- C b185dad5acdd98c944646506579b2438a12373f5: docs: frontends/shell: the table's attribute ceiling comment, and the recorded mutation of TM-1 to TM-3 (table-max-attribute-bytes-measurement C). Two files, 13 insertions, 2 deletions.
- `git diff T HEAD`: three 2-line RECORDED MUTATION comments, one directly above each `it("TM-n` line of the test file. Each names T's full hash and says: in `add` (tableSource.ts) `this.held += bytes;` became `this.held += 0;`. Failure: `expect(held).toBe(counted)` received 0; reverted. In tableConstants.ts the two F1 lines are replaced by the Amendment 1 words: 7 lines added, 2 removed, the constant's value unchanged. The "At the ceiling..." sentences are untouched. I compared the words with ref lines 485-491 of the form (each line's leading star and space set aside, joined): byte-equal.

RUNS (all in shared holds, bounded; start to end by date -u)
- Head run, `npx vitest run src/table/tableCeilingMeasurement.test.ts --reporter=verbose` (t-13), rc=0, 06:26:34Z to 06:26:39Z. TM-1, TM-2 and TM-3 each passed. Test Files 1 passed (1); Tests 3 passed (3).
- Head log: 4953 bytes, sha256 ee993b877856a909ae55132f70ca5e044abbadacd4c03100b4b98982e5aeb1e7.
- Head run's TMAB-RECORD lines, byte-identical to phase 1's (t-14-extract.txt sha256 9f222ead056c1aaa95c05010866f9855e0e94163b9eaf071a004d9249f5e3bf7; cmp against t-06-extract1.txt exit 0, so P10 holds at C). Lines verbatim:
TMAB-RECORD dataset=D1 rowsPerBatch=100 offeredBatches=10 phase=stopped rows=900 keptBatches=9 ceiling=67108864 held=60548472 counted=60548472 firstBatchBytes=6727608 stopBatchBytes=6727608 attributeBufferBytes=60548472 idBytes=7200 idBufferBytes=7200 parseViewBytes=60512256 parseCopiedBytes=0 idSetSize=900 snapshotIdsSize=900
TMAB-RECORD dataset=D2 rowsPerBatch=100 offeredBatches=10 phase=completed rows=1000 keptBatches=10 ceiling=67108864 held=65706800 counted=65706800 firstBatchBytes=6570680 stopBatchBytes=null attributeBufferBytes=65706800 idBytes=8000 idBufferBytes=8000 parseViewBytes=65666560 parseCopiedBytes=0 idSetSize=1000 snapshotIdsSize=1000
TMAB-RECORD dataset=D3 rowsPerBatch=100 offeredBatches=10 phase=completed rows=1000 keptBatches=10 ceiling=67108864 held=684560 counted=684560 firstBatchBytes=68456 stopBatchBytes=null attributeBufferBytes=684560 idBytes=8000 idBufferBytes=8000 parseViewBytes=647040 parseCopiedBytes=0 idSetSize=1000 snapshotIdsSize=1000
- Table folder, `npx vitest run src/table --reporter=verbose` (t-16), rc=0, 06:26:47Z to 06:26:53Z. Test Files 5 passed (5); Tests 21 passed (21). It includes PC-U13 (tableSource.test.ts), PC-U1, PC-U5, PC-U2, PC-U14, PC-R1, PC-R2, PC-U6, PC-U16, and TM-1 to TM-3.
- Typecheck, `npm run typecheck` (t-17), rc=0, 06:27:00Z to 06:27:12Z. Its pretypecheck rebuilt the viewer and generated NOTICE; the porcelain stayed empty. tsc refused nothing, so there are no tsc-required changes.

SCRIPT CHECKS (from D:/wt/tmab; each tool's own last-change commit)
- verify-cites (tool commit e0c84fe2566f6c21161dbe5f2bca2b4ff46bf7b9, t-18, 06:27:21Z to 06:28:40Z, rc=0): "verify:cites PASS — every rooted (in-tree) path:line reference across 4559 file(s) resolves. (411 loose reference(s) advised above.)"
- verify-test-claims (tool commit 494cea7b88cd0f157cb9b74d5bbf0cee3ed605a2, t-19, 06:28:49Z to 06:28:55Z, rc=0): "verify:test-claims PASS — all 1133 claimed test(s) across 327 file(s) exist or are planned, superseded or withdrawn (163 planned, 16 superseded, 17 withdrawn, advisory)."
- verify-mutation (tool commit 7d24ed155a120556d6e726eea68237409270d975, t-20, 06:29:04Z to 06:29:05Z, rc=0), `--base 42f36e36bc6b8feca3b0ced317b4661208de2c88 --head HEAD`: "verify:mutation PASS — all 3 new test(s) have a recorded mutation naming them." This is a check that a mutation is recorded, not an observation of one. The observation was phase 1's M1 run (t-10).
- verify-quotes (tool commit e46167d52fee65ef2260e5a51e1856ac4946605c, t-21, 06:29:13Z to 06:35:28Z, under timeout 900, rc=0): "verify:quotes PASS — 219 checked, 187 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 962 ruling cites resolved, 0 ruling-cite errors." No failure on the two tableConstants.ts lines pinned at 087fc4c6.

§7 AT C (merge base 42f36e36bc6b8feca3b0ced317b4661208de2c88 from `git merge-base origin/main HEAD`, three-dot, §7's pathspecs): 203 0 tableCeilingMeasurement.test.ts; 7 2 tableConstants.ts. That is 212 changed lines over 2 files, under 300.

PUSH: `git push origin cut/table-max-attribute-bytes-measurement` printed "To https://github.com/<owner>/spatial-ide.git   0531a4aa..b185dad5  cut/table-max-attribute-bytes-measurement -> cut/table-max-attribute-bytes-measurement". No force, no PR. Porcelain empty after.

HOLDS: seven holds (t-13, t-16, t-17, t-18, t-19, t-20, t-21), each with the lines "MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)" and "MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)". Each was granted at once.
DF (C: / D: available MB), before each hold:
- t-13: 51005 / 60739
- t-16: 51004 / 60738
- t-17: 51004 / 60737
- t-18: 51003 / 60737
- t-19: 51003 / 60737
- t-20: 51003 / 60737
- t-21: 51003 / 60737
After the last hold: 51002 / 60737. Both stayed above the floors.

DEPARTURES
- The three RECORDED MUTATION comments were inserted by a node script (t-11-c.mjs, anchored on each `  it("TM-n:` line, checked once each), not by the Edit tool as the brief said. The Edit tool was used for tableConstants.ts. The result is the diff above; the comments are two lines each, under 400 characters.
- Phase 2 touched nothing else. No stops.
- Phase-1 hold lines for t-01, t-04, t-05 and t-10 were reported in phase 1.

Model: Sonnet 5.5 (claude-sonnet-5-5), no override; no context handoff received or produced.

Refusals: No call was refused. (One Edit call returned "File has not been read yet. Read it first before writing to it." from the Edit tool's own read check; I read the file and repeated it.)
