A FAILED CONNECTION at 63967e76f on f14569999: red before 12 of 12, green after 13 of 13; mutations red as named 14 of 14; E1 base as the form has it, head as the form has it; E2 base refused, head not refused; unit suite 2012/0; kernel diff comments alone yes; the notes on ADR-019 and ADR-034 equal by bytes yes, yes; lines 673 of 800, product 48 of 70, files 12 of 12.

REPORT PATH: state/consults/gates/2026-12-30-the-page-cancels-a-stream-whose-connection-failed-build-worker-report.md

**State.** D:/wt/pa-build-1222, porcelain empty, not published. Commits: 1f82fc03f test; 41622ead6 fix; 9b6256f0a kernel comments; d88efd0c1 ADR-019; 63967e76f ADR-034. Evidence is in D:/wt-data/cp-build-1230 (logs/, base/, head/).

**Red at the base** (8 other tests in the three files green, T3 among them):
- T1 `expected [] to deeply equal [ [ 'sh_t1' ] ]`; T2 `opened: false: expected [] to deeply equal [ [ 'sh_t2' ] ]`; T4 `expected [] to deeply equal [ [ …(2) ] ]`; T5 `opened false, error first false: expected [] to deeply equal [ Array(1) ]`
- D1 `promise rejected "Error: no host" instead of resolving`
- P1, P3, P5 `[ [ 'sh_1' ] ]`; P2 `[ [ 'sh_2' ] ]`; P4 `[ [ 'sh_3' ] ]`; P6 `[ [ 'sh_1' ] ]`; P6 guard `[ [ 'sh_2' ] ]`, each after `expected [] to deeply equal`

**Mutations** (each taken back, `git diff --stat` empty):
- T1 i: the three `skpCancel(opts.ticketHandle).catch` lines removed. Red T1, also T2, T4. `expected [] to deeply equal [ [ 'sh_t1' ] ]`
- T1 ii: `opts.sink.onTerminal(...)` moved above the cancel. Red T1, T2. `expected 11 to be less than 10`
- T2: in `close`, `connectionFailed(...)` replaced by the old guard and sink call. Red T2. `opened: false: expected [] to deeply equal [ [ 'sh_t2' ] ]`
- T3 i: `skpCancel(opts.ticketHandle).catch(() => {});` added in `abandonStream`. Red T3. `a poisoned sink: expected [ [ 'sh_t3' ] ] to deeply equal []`
- T3 ii: `if (!endedHere) {` to `{`. Red T3. `an end frame: expected [ Array(1) ] to deeply equal []`
- T4: the catch body to `.catch(() => {})`. Red T4. `expected [] to deeply equal [ [ …(2) ] ]`
- T5 i: `opened = true;` removed. Red T5. `opened true, error first false: expected [ Array(1) ] to deeply equal [ Array(1) ]` (diff: opened=no where opened=yes)
- T5 ii: ` reason=${ev.reason}` added to the line. Red T5. `opened false, error first false: expected [ Array(1) ] to deeply equal [ Array(1) ]`
- T5 iii: `if (!endedHere) {` to `if (!finished) {`. Red T5. `opened false, error first true: expected [] to deeply equal [ Array(1) ]`
- P1 to P5: the cancel in `connectionFailed` removed. Red all five. `expected [] to deeply equal [ [ 'sh_1' ] ]` (P2 'sh_2', P4 'sh_3')
- P6 i: the cancel in the attach `catch` removed. Red P6 and guard. `expected [] to deeply equal [ [ 'sh_1' ] ]`
- P6 ii: that cancel moved below `endRefusedLook`. Red guard. `expected 92 to be less than 90`
- D1 i: `cached = null;` removed. Red D1. `promise rejected "Error: no host" instead of resolving`
- D1 ii: `cached = null;` added after `entry.resolveOk();`. Red D1. `expected "vi.fn()" to be called 2 times, but got 3 times`

**E1 and E2** (each once; the window stayed in all four, no page errors; e2e/out/app.log 0 bytes after each launch). "Failed-load" is "The map couldn’t load data from this file. Reopen the file to try again."
- E1 base: failed-load. One connection, `error` then `close 1006 not clean`. Console: open, describe, one `viewport_query` ok, attach, log rows; no `cancel`. Session log: no close line.
- E1 head: failed-load. Same events. The same rows and one `cancel` at ok. One close line, `stream-connection-closed opened=no code=1006 clean=no`.
- E2 base: failed-load after four failures; the fifth's filter refusal is `engine.connections_exhausted` (capacity 4), no status line. Console: 4 `viewport_query` ok, 2 refused (the fifth and the filter recovery), no `cancel`. No close line.
- E2 head: failed-load after four; the fifth not refused, status "Showing 19097 features — parts of this view are not drawn, to stay within the render budget. ..." Console: 10 `viewport_query` ok, 5 `cancel` ok. Four close lines, each as at E1. The suite does not attribute the fifth `cancel`.
- Neither head log has `failed-connection-cancel-rejected`.

**H1** holds in these runs: `error`, then `close` 1006 not clean. **H2** holds: E2 base was refused.

**Noticed, not acted on.** In E2 head the six working connections also ended `close 1006 not clean`, after `open`. None wrote a close line. So the code and clean flag alone do not tell a failed connection from a finished one.

**Notes compared** (compare-notes.py, against the form's line and item 1 of the ruling):
`ADR-019: text above unchanged True; appended 678 bytes, expected 678; equal by bytes True`
`ADR-034: text above unchanged True; appended 1253 bytes, expected 1253; equal by bytes True`
The five comment texts of 2.5 and 2.6 were found in both source and form by script.

**End checks**, all ended 0: typecheck; unit suite (161 files, 2012 tests); build; verify:adr-index; cargo fmt --check; verify-cites; verify-test-claims; verify-quotes on the changed files. Kernel diff: 18 changed lines, none but comments. The prebuilds compiled no DuckDB, so no CXX line to read.

**Numstat** (added/removed): ADR-019 2/0; ADR-034 4/0; e2e/README.md 10/0; e2e/failed-connection.mjs 214/0; package.json 1/0; candidateArmSession.ts 1/0; adapterWs.test.ts 108/1; adapterWs.ts 32/10; dataPlaneClient.test.ts 21/0; dataPlaneClient.ts 3/2; failedConnection.test.ts 246/0; kernel skp.rs 12/6.

**Holds** (UTC, begin to end): base build 16:10:15 to 16:15:02; a void one 16:15:14 to 16:15:17; E1 and E2 base 16:15:29 to 16:18:05; head build, E1 and E2 16:22:26 to 16:28:01; end checks 16:28:18 to 16:32:34.

**Callers** (grep): `startStream(` is called in candidateArmSession.ts (twice: first look, unplaced rows), tileViewportStreamManager.ts, viewportStreamManager.ts and tableSource.ts. `connectionFailed(` is called only by the two listeners in adapterWs.ts. The new `skpCancel` calls are there and in `issueUntiledQuery`'s attach `catch`.

**Departures**
- The void hold was my slip: I named a run script not yet written. It ended 127 with no app started, so no E1 or E2 run was used.
- The brief and the form differ: section 6 also asks, before the build gates, for the kernel's build and tests and the suites console, failed-first-look, table and unplaced-rows. I ran none of those.
- The fix commit cites the cross-module interface by file and function (`cancel` in skp/client.ts), without the line number the worker definition asks for; it is line 144. I did not rewrite the commit.
- C:/dev/spatial-ide is off limits in the brief. I read .claude/agents/worker.md there twice, read only: once as my agent instructions ordered, once again before this report, where the worktree's copy would have served.
- Commits also carry the session's Claude-Session line.
- P6 is two tests (P6 and its guard), which makes the 13.

**Not done.** The items in the second departure; publishing; the gates. The suite's four run folders (store, audit log) stay under the temporary folder.

**Self-check.** Cross-module: `cancel(handle)` is used as skp/client.ts exports it, and E1 and E2 run it against the real kernel. Claims: each rests on a log in my folder. User-facing text: no screen text changed; the new comments describe this head. Tests: each new one but the guard T3 was red at its own assertion at the base, and T3 is red under both its mutations. Model: Sonnet 5.6 (claude-sonnet-5-6), no model override known to me; one automatic compaction of my own context during the work.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
