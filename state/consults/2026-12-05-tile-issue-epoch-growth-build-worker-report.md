*The build worker's final message for the PLAN node `tile-issue-epoch-growth`, at its branch head `ce66227d41d474c54d12d34fda97e5949e04bf75`. Filed by the custodian from the agent's final message, received before 2026-12-05T02:17:25Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. A worker's report, not a gate: its claims are the gates' to check. Its stop is ruled in ADV-2026-12-05-04; the branch was pushed by the custodian as it stood.*

---

STOP: step 7, `node scripts/plan/verify-quotes.mjs` under `timeout 300` exited 124 (the bound), so by the brief nothing was pushed. Head ce66227d41d474c54d12d34fda97e5949e04bf75 is committed locally on cut/tile-issue-epoch-growth in D:/wt/tile and is not on the remote. Everything else passed. A diagnostic re-run of the same command under timeout 1500 exited 0 in 391 s (02:08:04Z to 02:14:35Z): "verify:quotes PASS — 218 checked, 186 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors". That is not the brief's command, so I did not treat it as the check. Whether to push is your call. The push command is `git -C D:/wt/tile push -u origin cut/tile-issue-epoch-growth`, in its own call.

**Commits**
- f57fbfc6f4c103b36e4bc0aa5fc22e433be9ebca: test: frontends/shell: IE-1 to IE-7 for the tile issue epoch, before the change (tile-issue-epoch-growth P0)
- 0ecab0a00e584a48b3a8f07285c6fe521b024d72: fix: frontends/shell: the tile issue epoch keeps only issues still minting, from one manager-wide counter (tile-issue-epoch-growth). This is the `<commit>` in every RECORDED MUTATION comment.
- ce66227d41d474c54d12d34fda97e5949e04bf75: test: frontends/shell: the recorded mutations M1 to M11 of the tile issue epoch tests (tile-issue-epoch-growth)
- Product file sha256 at the code commit: 16059203b95dd926890010d64a29296840755a9881c2b236ec81607fbe6cb92f. The head is the three commits on 2621c8d0, and only the two files changed.
- §7 count at the head, `git diff --numstat 2621c8d0f837...HEAD`: test file 200 added, 3 removed; product file 54 added, 27 removed. That is 284 lines against the limit of 420. I used 2621c8d0 as the base; I did not run `git merge-base origin/main HEAD`.
- Diff `2621c8d0...HEAD`, not pasted whole (departure 6). Run `git -C D:/wt/tile diff 2621c8d0f837aba109e98cc6f9c6465edcf9ebca HEAD` for it. By site:
  - **Product, comments:** the `onTileDropped` doc, `liveTickets` doc, `issueEpoch` doc plus the new `issueEpochCounter` field and doc, the keep-set paragraph, the prune `"issuing"` comment, `clearAll`'s doc, `drainQueueIfRoom`'s doc and the requeue comment, all per Amendment 1.
  - **Product, code:** the eleven writes became `this.issueEpoch.delete(...)`. `beginIssue` now uses `const epoch = ++this.issueEpochCounter;`. `releaseIssueEpoch` follows `beginIssue` with the doc from Amendment 1 item 5. Six calls `this.releaseIssueEpoch(tileKey, epoch);` went in `mintAndStart`, at (a) to (f).
  - **Test file:** the 161-line §4 block plus its blank line (162 added lines) is byte-identical to lines 231-391 of the form, checked with cmp. It sits as the last thing inside the first `describe("TileViewportStreamManager")`, before its closing `});`. The two comments of §2 item 6 are changed. 11 RECORDED MUTATION comments are added (35 lines).

**Runs** (every run inside a shared hold with rc=0 for the hold; start and end are UTC from the t-NN files)
- Tree (t-01): `npm ci` in renderer/bundle-viewer, `npm ci` in frontends/shell, `npm run build`. Start 2026-12-05T01:43:14Z, end 01:44:09Z, rc=0. NOTICE.txt exists and the porcelain stayed empty.
- P0, first attempt (t-03), 01:45:10 to 01:45:17, rc=1: 6 failed, 60 passed. Invalid by placement (departure 2). The result had the same shape as the prediction.
- P0 run of record (t-05), 01:46:18 to 01:46:25, rc=1, 6 failed and 60 passed of 66, exactly §4's prediction:
  - IE-1 to IE-4 each fail at `expect(entryAtComparison).toBe(false)` with "AssertionError: expected true to be false // Object.is equality", Received `true`.
  - IE-5 passes.
  - IE-6 fails at `expect([...epochs(manager).keys()]).toEqual([last])`: "expected [ '0:0', '0:1', '0:2', '0:3', …(6) ] to deeply equal [ '0:9' ]", ten keys received.
  - IE-7 fails at (a)'s `expect(epochs(a.manager).size).toBe(0)`: "expected 1 to be +0 // Object.is equality".
  - Every existing test passes.
- Code head run (t-08), 01:48:01 to 01:48:08, rc=0: 66 passed of 66, IE-1 to IE-7 among them.
- Head run after the comment commit (t-34), 01:53:28 to 01:53:36, rc=0: 66 passed of 66.
- Per-test lines are in D:/wt-data/tile/t-05-run.log, t-08-run.log and t-34-run.log. I did not paste all 66 per run.
- Typecheck (t-36, `npm run typecheck`), 01:53:52 to 01:54:13, rc=0. tsc accepted the bracket access, and no accessor was added.
- Checks from D:/wt/tile at the head:
  - Porcelain empty; neither package-lock.json changed (no diff).
  - verify-cites rc=0 ("verify:cites PASS — every rooted (in-tree) path:line reference across 4542 file(s) resolves"). Tool commit e0c84fe2566f6c21161dbe5f2bca2b4ff46bf7b9.
  - verify-quotes rc=124 under timeout 300 (t-38 rerun, and the first run's log was empty). Tool commit e46167d52fee65ef2260e5a51e1856ac4946605c. Diagnostic under timeout 1500: rc=0, as above.
  - verify-test-claims rc=0 ("all 1133 claimed test(s) across 326 file(s) exist or are planned, superseded or withdrawn"). Tool commit 494cea7b88cd0f157cb9b74d5bbf0cee3ed605a2.
  - verify-mutation `--base 2621c8d0... --head HEAD` rc=0 ("all 7 new test(s) have a recorded mutation naming them"). Tool commit 7d24ed155a120556d6e726eea68237409270d975.
  - The tool commits above are each script's last-change commit in my worktree.

**Mutations** (each applied at 0ecab0a0 by its script, run with `-t "IE-n"`, restored by cp)
- Every restore gave product sha256 16059203…cb92f, and porcelain was empty after each.
- Every run was `npx vitest run src/streaming/tileViewportStreamManager.test.ts --reporter=verbose -t "IE-n"`, with "1 failed | 65 skipped (66)" and rc=1. Each script exits non-zero without writing unless its target text occurs exactly once; all printed "applied: 1 replacement". Each diff --stat was one line, except M7, M9, M10 and M11 which were one deletion.

| Mut | Script bytes / sha256 | Change | Test: failed assertion and message | Run (UTC) |
|---|---|---|---|---|
| M1 | 424 / d05dfdb1fb4dd4eea8097282af1eaa4b071b0f026cb9fa14a064386817e57056 | C1 test becomes `(this.issueEpoch.get(tileKey) ?? epoch) === epoch` | IE-1: `expect(onTileDropped).not.toHaveBeenCalled()`, "expected "vi.fn()" to not be called at all, but actually been called 1 times" (Received ["0:0"]) | 01:49:02-01:49:08 (t-22) |
| M2 | 476 / f3528bdfff2369178e425dda8241c88c23427d99d5b966e93483ba75bb36f470 | C2 operand uses `?? epoch` | IE-2: `expect(dataPlaneAttachMock).not.toHaveBeenCalled()`, same message, 1 call | 01:49:24-01:49:30 (t-23) |
| M3 | 406 / 196586bee5e36ae1252a71e657fb4422897bb95913f3ef92af817e4ecd43e4ba | C3 as M1 | IE-3: `expect(onTileDropped).not.toHaveBeenCalled()`, same message | 01:49:42-01:49:49 (t-24) |
| M4 | 478 / 9aa9b1230c934f8da4b0e778d472e37db6c0037323f7827158d9657aa64f4dcb | C4 operand as M2 | IE-4: `expect(startStreamMock).not.toHaveBeenCalled()`, same message, with the `sh_left` start call | 01:50:01-01:50:08 (t-25) |
| M5 | 227 / d089444c4a8b01bda42fa4a1b7e4b70db4d5358975ec3ad5d471b7f35008004a | `beginIssue` uses `(this.issueEpoch.get(tileKey) ?? 0) + 1` | IE-5: the first `expect(startStreamMock).not.toHaveBeenCalled()`, same message, `sh_first` started | 01:50:21-01:50:27 (t-26) |
| M6 | 412 / c18464fbc51cc6fe3130721c649e5e150853be94ab317f00f45965f4951f7754 | prune `"issuing"` delete becomes the base's `set(...+1)` | IE-6: keys assertion, "expected [ '0:0', '0:1', '0:2', '0:3', …(6) ] to deeply equal [ '0:9' ]" | 01:50:38-01:50:44 (t-27) |
| M7 | 281 / c060e354cd6be076455d3045fcd9e6a1a18049ddee369c706050fce4103a7a6b | item 5 (f) removed | IE-7 (a): `expect(epochs(a.manager).size).toBe(0)`, "expected 1 to be +0 // Object.is equality" | 01:50:56-01:51:02 (t-28) |
| M8 | 255 / 06103eb3377712832b2349c33f3e904ef340833cf0f25c53a1991f5ba4a1b9c3 | `releaseIssueEpoch` body is an unguarded delete | IE-5: `expect(startStreamMock).toHaveBeenCalledTimes(1)`, "expected "vi.fn()" to be called 1 times, but got 0 times" | 01:51:13-01:51:20 (t-29) |
| M9 | 277 / 7daf21aa525fb9021c51049e1305710ac7cfa2bcc04f00c7d6f06fff06d95b35 | item 5 (b) removed | IE-7 (b) size assertion, expected 1 to be +0 | 01:51:33-01:51:40 (t-30) |
| M10 | 260 / 14589f580d8456556a19848c9605f84098b33c364fe9430d71e172cd67053876 | item 5 (d) removed | IE-7 (c) size assertion, expected 1 to be +0 | 01:51:51-01:51:58 (t-31) |
| M11 | 294 / 51b14aa67cbb3451aa5b4e9a2eef173abd0fc57dc96d57558dd8d49da9159ce6 | item 5 (c) removed | IE-7 (d) size assertion, expected 1 to be +0 | 01:52:09-01:52:15 (t-32) |

- The shared helper is t-10-lib.mjs.
- The 11 RECORDED MUTATION comments each carry the full 40-character code hash and a byte-copied failure message from these logs. Each is under 400 characters (273 to 396 by script, indentation and newlines counted). IE-5 carries M5 and M8; IE-7 carries M7, M9, M10 and M11. I did the wrapping.

**Reader search** (`git grep -n "issueEpoch" -- frontends/shell/src`, taken at the code commit before the comment commit, file t-07-readers.txt)
- Test file lines 1398, 1402 and 1414: a comment, the describe name, and the `epochs` bracket-access helper. Under Amendment 1 item 6 none of these is a reader.
- Product file:
  - Doc mentions: 343, 356, 393, 701.
  - Field and counter: 400 (field), 404 (counter), 894 and 895 (`beginIssue`).
  - Deletes: 593, 603, 718, 728, 801, 837, 848, 861, 879, 951, 1150.
  - Readers: 906 (`releaseIssueEpoch`) and the four comparisons at 995, 1035, 1056, 1068.
  - Only `beginIssue` writes an entry. I5 and §8 item 1 hold.

**tsc-required changes to the form's text:** none.

**Hold lines and df**
- Every hold printed the same pair, with the process ids masked:
  - `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=<masked> (commands started from now on inherit it; release when done)`
  - `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)`
- The hold files are t-01, 03, 05, 08, 22 to 32, 34 and 36; each shows one pair. The hold never waited and printed no 96 to 99 code.
- df before each hold, at the start and again before each run: C: 49,871 to 49,872 MB free, D: 61,261 MB falling to 60,737 MB. All above the limits (40,960 and 30,720), so I did not stop for disk.

**Departures and stops**
1. The main checkout is off-limits, so I read the worker definition from D:/wt/tile/.claude/agents/worker.md and worker-high.md.
2. P0 placement.
   - I first appended the §4 block at the end of the file, which put it in the second top-level describe (the boundary-4 one). That run (t-03) is invalid, and nothing from it was committed.
   - I moved the block into the first describe before its closing `});` with a node script (t-04-move.mjs) rather than the Edit tool. I confirmed with cmp that the block is byte-identical to the form, and that the diff was 162 insertions and 0 deletions. t-05 is the run of record.
3. Two phases of verify runs. The first batch (t-37) did not log rc. I re-ran all four with rc logged (t-38): cites 0, test-claims 0, mutation 0, quotes 124.
4. The stop: verify-quotes is non-zero under the brief's 300 s bound (step 7, no push). The 1500 s diagnostic gave rc=0.
5. I started a nested background node process for the diagnostic by mistake (t-39). I stopped that one process, which I had started, and re-ran the diagnostic properly as t-40. No other process was stopped.
6. I did not paste the whole diff or every test line into this report. The logs and `git diff` hold them.
7. The Read/Edit tools raised "File has not been read yet" several times after earlier edits or commits. I re-Read a few lines and retried; nothing was lost.
8. I wrapped the Amendment 1 words in the product file's comments myself, as the form allows. For `releaseIssueEpoch`'s doc I used the item 5 text as written: "called by `mintAndStart` once its issue makes no further comparison: in the session-ended return, …".
9. The Amendment 1 sentence for each build gate (whether the KNOWN-LIMITATIONS HTML comment still holds at the head) is not mine to give. The diff leaves the order and operands of C1 to C4 unchanged.

Refusals: No call was refused by a hook, the Guardian or the permission system. The only errors were the harness's own "File has not been read yet. Read it first before writing to it." on Edit calls (item 7).
