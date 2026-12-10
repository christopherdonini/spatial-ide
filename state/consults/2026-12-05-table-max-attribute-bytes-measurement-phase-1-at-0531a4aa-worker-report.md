*The build worker's final message for the PLAN node `table-max-attribute-bytes-measurement`, phase 1, at its branch head `0531a4aa73ea1956aad8a5b07ba0e3da3b156b18` (commit T), dispatched at 2026-12-05T05:50:37Z (the hold note). Filed by the custodian from the agent's final message, received before 2026-12-05T05:54:02Z (date -u, the hold note), with the harness's two-space indent removed (6219 bytes, sha256 0c5971a3395e607423b1d5be52f0680b3d9ecf182a794d0aa38951fb116fe716); the agent wrote no file. A worker's report, not a gate: its claims are the gates' to check. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T05:50:32.170Z to 2026-12-05T05:53:20.834Z, 48 on claude-sonnet-5-5; Bash, Read and Write; 21 Bash calls began in the main checkout's folder, the harness's start folder, matched by working folder alone, and the main checkout's tracked files were unchanged after.*

---

PUSHED T: 0531a4aa73ea1956aad8a5b07ba0e3da3b156b18

COMMIT: 0531a4aa "test: frontends/shell: TM-1 to TM-3, what the table source keeps up to its attribute ceiling, recorded (table-max-attribute-bytes-measurement T)". diff 42f36e36 HEAD --stat: tableCeilingMeasurement.test.ts | 197 +, 1 file changed, 197 insertions. New file 9964 bytes, sha256 9f32f640a35ca90c96224b2e505c5ce684203110e45421a901572cd9ad239d98. Built by script (t-02-assembled.ts): tableSource.test.ts lines 1-2, a blank line, then form lines 161-354 (the ts block), LF only. Phase-1 checks as briefed: HEAD, clean porcelain, tableSource.ts and tableConstants.ts sizes and hashes all matched; the new file was absent.

TSC-REQUIRED CHANGES: none made. No typecheck was run (phase 1 forbids it), so none is known. No assertion, dataset or field was touched.

RUNS (all in a shared hold, TMP/TEMP at D:/wt-data/tmab/tmp, logs in D:/wt-data/tmab):
- Tree (t-01): npm ci x2 plus build, rc=0, 2026-12-05T05:50:46Z to 05:51:47Z. Porcelain clean after.
- Focused run 1 (t-04): rc=0, 05:52:05Z to 05:52:10Z. TM-1, TM-2, TM-3 each passed (337, 293 and 81 ms). Test Files 1 passed (1); Tests 3 passed (3).
- Focused run 2 (t-05): rc=0, 05:52:17Z to 05:52:23Z. Same three passes; 1 file, 3 tests passed.
- M1 run (t-10): rc=1, 05:52:37Z to 05:52:42Z. Test Files 1 failed (1); Tests 3 failed (3).
  - TM-1: AssertionError "expected +0 to be 67276080 // Object.is equality" at expect(held).toBe(counted), line 180.
  - TM-2: "expected +0 to be 65706800", line 187.
  - TM-3: "expected +0 to be 684560", line 194.
  - Each fails at that assertion and receives 0, as §4 predicted. I3 not triggered.

RECORD LINES (run 1, byte-copied from t-04-run.log, verbatim; run 2's are the same):
TMAB-RECORD dataset=D1 rowsPerBatch=100 offeredBatches=10 phase=stopped rows=900 keptBatches=9 ceiling=67108864 held=60548472 counted=60548472 firstBatchBytes=6727608 stopBatchBytes=6727608 attributeBufferBytes=60548472 idBytes=7200 idBufferBytes=7200 parseViewBytes=60512256 parseCopiedBytes=0 idSetSize=900 snapshotIdsSize=900
TMAB-RECORD dataset=D2 rowsPerBatch=100 offeredBatches=10 phase=completed rows=1000 keptBatches=10 ceiling=67108864 held=65706800 counted=65706800 firstBatchBytes=6570680 stopBatchBytes=null attributeBufferBytes=65706800 idBytes=8000 idBufferBytes=8000 parseViewBytes=65666560 parseCopiedBytes=0 idSetSize=1000 snapshotIdsSize=1000
TMAB-RECORD dataset=D3 rowsPerBatch=100 offeredBatches=10 phase=completed rows=1000 keptBatches=10 ceiling=67108864 held=684560 counted=684560 firstBatchBytes=68456 stopBatchBytes=null attributeBufferBytes=684560 idBytes=8000 idBufferBytes=8000 parseViewBytes=647040 parseCopiedBytes=0 idSetSize=1000 snapshotIdsSize=1000
- Extracted with `grep -a '^TMAB-RECORD'`.
- t-04-run.log: 4953 bytes, sha256 4df3957b2e64c26fffb804536cbc3e0f5b2c265075d4b12d5a8734d142edb78b.
- t-05-run.log: 4953 bytes, sha256 8e0935bf8b04f99b371e84229882d14959d4cc2a9b01d8b367ab0eb145b395b5. The logs differ only in vitest's printed durations and times.
- Extracts t-06-extract1.txt and t-07-extract2.txt: both sha256 9f222ead056c1aaa95c05010866f9855e0e94163b9eaf071a004d9249f5e3bf7. cmp exit code 0, so P10 holds at T.
- Observations against §5, not adjudicated here: P5 first batch 6,727,608 is 17,208 over 6,710,400. P2, P3 and P4 hold on the figures (attributeBufferBytes equals counted; idBytes equals idBufferBytes equals 8 x rows; parseCopiedBytes is 0). P6 to P9 match.

M1: script t-09-m1.mjs, 438 bytes, sha256 694bb95885f377b97e386b4ebe9b214a08cc103d3d4f03770b89128ef08bf8b3. It checks `this.held += bytes;` occurs exactly once, then replaces it with `this.held += 0;`.
- Diff --stat under it: tableSource.ts | 2 +-, 1 file changed, 1 insertion, 1 deletion.
- Original copy t-08-tableSource.orig.ts: sha256 2581e5ed9d0ff05f2e98c30613c16a719cc1b0fad67b958cc40877d826728aab.
- After the cp back: sha256 2581e5ed…8aab (equal), `git diff --exit-code` rc 0, porcelain empty.
- The M1 record lines in t-10-run.log are not results.

I1 READ: all match §0.
- tableSource.ts: `blocks` line 94, `idSet` line 96, `held` line 98, `add` line 220 (`this.held += bytes;` line 236, check line 224).
- decodeBatch.ts: BatchAttributes line 101 (`data: Uint8Array`, `bytes: number`); decodeBatch signature line 198 (7 parameters as the test calls it); ENCODING_POLYGON line 28.
- testUtils/attributeBatchIpc.ts: attributeBatchIpc(ids, columns, partsPerFeature?) returns { ipc, encoding }; AttributeColumn kinds utf8, int64, uint64, float32, float64, bool.
- The transport mocks (viewportQuery, cancel, dataPlaneAttach, startStream, logSessionEvent) have the shapes tableSource.test.ts lines 8-17 use.

§7 NUMSTAT at T: base 42f36e36 (git merge-base origin/main HEAD, local origin/main); `git diff --numstat <base>...HEAD -- . <§7 excludes>` gives 197 0 tableCeilingMeasurement.test.ts. 197 of 300; no overrun.

PUSH: `git push -u origin cut/table-max-attribute-bytes-measurement`, a new branch at https://github.com/<owner>/spatial-ide.git; no PR opened.

HOLD LINES (masked): each of t-01, t-04, t-05, t-10 shows "MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)" then "MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)". All four holds were granted at once.
DF (C: / D: available MB, before; after each hold read at the next step):
- tree: before 49726 / 60990; after 49726 / 60741.
- run 1: before 49726 / 60741; run 2: before 49725 / 60740.
- M1: before 49725 / 60739; after the push 49725 / 60739.
Both stayed above the floors.

DEPARTURES: none. I wrote and committed the test file before the focused runs, as step 3 says. No tsc or typecheck was run, as phase 1 requires. The local origin/main was not fetched; it read as 42f36e36.

OFF-SCOPE, NOT DONE: none noticed.

State left: branch cut/table-max-attribute-bytes-measurement at 0531a4aa, pushed, porcelain empty, tableSource.ts restored to its original hash. Logs and scripts are in D:/wt-data/tmab (t-01 to t-10).

Refusals: No call was refused.

Model: Sonnet 5.5 (claude-sonnet-5-5), no override. No context handoff received or produced.
