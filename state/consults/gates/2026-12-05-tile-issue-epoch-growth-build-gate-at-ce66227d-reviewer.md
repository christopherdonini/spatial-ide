*The reviewer's build gate for the PLAN node `tile-issue-epoch-growth`, attempt 1, at the branch head `ce66227d41d474c54d12d34fda97e5949e04bf75` (PR 391, a draft; node:tile-issue-epoch-growth@build-gate-reviewer), on the form `governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md` with its Amendment 1, the records read at main `864491dc0034f78b0537f1303dbb5e87f0b92eec`; the other build gate ran beside it, in other folders, and neither saw the other. Its dispatch noted before 2026-12-05T03:02:24Z (the hold note). Filed by the custodian from the agent's final message, received before 2026-12-05T03:11:36Z (date -u, the hold note), with the harness's two-space indent removed (20285 bytes, sha256 701c472ced4c92e33ce3bfa55de1c5d685717a3455c42a36f8fd3989915ffe7d); the agent wrote no record file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T03:02:18.697Z to 2026-12-05T03:09:13.589Z, 92 on claude-opus-5-5.*

---

VERDICT: PASS WITH NOTES. Branch cut/tile-issue-epoch-growth @ ce66227d41d474c54d12d34fda97e5949e04bf75, read in D:/wt/tile, on the base 2621c8d0f837aba109e98cc6f9c6465edcf9ebca. I found nothing under Correctness or Evidence. My repeat of P0, of the head run and of M5 each gave the result §4 and §5 predict. CI at the head counts 66 tests for the file, the same as my local run. All three posture lines say "changes nothing". One Documentation note is for the closing amendment that is still to be written (D1).

## Check 1. The commits and the diff
- Output of `git log --format='%H %P %s' 2621c8d0..HEAD`, newest first:
  - ce66227d (parent 0ecab0a0): the RECORDED MUTATION comments.
  - 0ecab0a0 (parent f57fbfc6): the change.
  - f57fbfc6 (parent 2621c8d0): P0.
  - The order is the one the brief gives. `git merge-base origin/main HEAD` is 2621c8d0. origin/main is at 864491dc.
- **P0 (f57fbfc6) changes the test file only:** 162 insertions and 0 deletions. My script g-02-block.mjs, run on that commit's file, finds the §4 block byte-identical to the form's block (9943 bytes each).
- **0ecab0a0 and ce66227d:** the whole diff `origin/main...HEAD` is the two files of §2 item 8 and nothing else. Every product line maps to an item:
  - **§2 item 1:** ten `this.issueEpoch.delete(tileKey);` statements, plus `stop`'s `this.issueEpoch.delete(tileKeyToString(key));`, which makes eleven. They sit at the F2 sites: the prune's queued and issuing branches, `clearAll`'s two loops, `cancelTile`, `relinquishOutstanding`'s three loops, `stop`, `drainQueueIfRoom` and `cancelTileStream`.
  - **§2 item 2:** the field doc and the counter field with its doc. Equal to the form's text once whitespace is normalized (g-17).
  - **§2 item 3:** `beginIssue` now reads `const epoch = ++this.issueEpochCounter;`. The `set` on the next line is unchanged.
  - **§2 item 4:** `releaseIssueEpoch`, placed directly after `beginIssue`. Its doc is item 4's text with Amendment 1 item 5 applied, equal once whitespace is normalized (g-17).
  - **§2 item 5:** six `this.releaseIssueEpoch(tileKey, epoch);` calls at (a) to (f), each where the item names it. Nothing else in `mintAndStart`'s code changes. C1 to C4 keep their text and their operands.
  - **§2 item 6 and Amendment 1 items 1 to 4:** the comment words, checked in check 10.
- **Lines §2 does not write out:** all of them are rewraps, which §2 leaves to the worker, plus the §4 comments.
  - The `onTileDropped` doc's sentence "Its one product caller is…" moves to the next line, and its text is unchanged.
  - In `clearAll`'s doc, "epoch entry" / "deleted" now break across the line.
  - In `drainQueueIfRoom`'s doc, "idempotent." moves to a line of its own. This is one extra line.
  - In the test file, the comment in "both epoch-abandon branches" rewraps around its new parenthesis.
  - The 11 RECORDED MUTATION comments (35 lines) in ce66227d are §4's.
  - No other line changes. Several added comment lines run past 100 columns. The base file already has 120 such lines, and no length rule applies, so this is not a finding.

## Check 2. P0, repeated in D:/wt/tile-p0 at f57fbfc6
- **The tree (g-01):** one shared hold, 2026-12-05T03:02:34Z to 03:03:32Z (58 s, against the 20-minute bound). rc=0, and the build ended with "✓ built in 4.99s". The porcelain was clean afterwards.
- **THE RUN, full (g-06):** 03:03:49Z to 03:03:57Z, rc=1.
  - Summary lines (verbatim): ` Test Files  1 failed (1)` and `      Tests  6 failed | 60 passed (66)`.
  - The six failures, each first message line verbatim, at the assertion the frame line points to:
    - IE-1 fails at `expect(entryAtComparison).toBe(false)`: "AssertionError: expected true to be false // Object.is equality".
    - IE-2: the same assertion and the same message.
    - IE-3: the same assertion and the same message.
    - IE-4: the same assertion and the same message.
    - IE-6 fails at `expect([...epochs(manager).keys()]).toEqual([last])`: "AssertionError: expected [ '0:0', '0:1', '0:2', '0:3', …(6) ] to deeply equal [ '0:9' ]". That is ten keys received.
    - IE-7 fails at (a)'s `expect(epochs(a.manager).size).toBe(0)`: "AssertionError: expected 1 to be +0 // Object.is equality".
  - IE-5 passes, and so do the other 59 tests.
  - This is exactly §4's prediction.

## Check 3. The head run, repeated in D:/wt/tile at ce66227d
- **g-07:** 03:04:18Z to 03:04:28Z, rc=0.
- Summary lines (verbatim): ` Test Files  1 passed (1)` and `      Tests  66 passed (66)`. IE-1 to IE-7 all pass.
- The count is 66, equal to the 66 expected.
- `node --version` gives v24.18.1.

## Check 4. M5, repeated in D:/wt/tile
- **Copy:** I copied the product file to g-08-product.ts with cp. Both sha256s are 16059203b95dd926890010d64a29296840755a9881c2b236ec81607fbe6cb92f, the same as `git show ce66227d:` of the file.
- **Mutation:** script g-09-m5.mjs. It refuses to write unless the old line occurs exactly once, and it printed "applied: 1 replacement" (rc=0). `git diff` then showed only the one line `const epoch = ++this.issueEpochCounter;` changed to `const epoch = (this.issueEpoch.get(tileKey) ?? 0) + 1;`.
- **Run with `-t "IE-5"` (g-10):** 03:05:02Z to 03:05:08Z, rc=1, with `      Tests  1 failed | 65 skipped (66)`.
  - IE-5 fails at the first `expect(startStreamMock).not.toHaveBeenCalled()`: "AssertionError: expected "vi.fn()" to not be called at all, but actually been called 1 times".
  - The recorded call carries `"ticketHandle": "sh_first"`.
  - This is as §4 records it.
- **Restore:** cp back, then sha256 16059203…cb92f. `git -C D:/wt/tile diff --exit-code HEAD` exited 0, and the porcelain is clean. No node process from this gate is still running (a command-line search found none).

## Check 5. M1 to M11, as recorded
For each comment at the head:
- It sits directly above its `it(` line, or above the next comment of the same test.
- It names 0ecab0a00e584a48b3a8f07285c6fe521b024d72 in full.
- Its mutation text matches §4 and the worker's script, t-11 to t-21. Each script is anchored to a span that occurs exactly once, through t-10-lib.mjs.
- Its failure text is byte-equal to the AssertionError line in the matching t-22 to t-32 log.
- Raw sizes, indentation and newlines counted (g-05): M1 334, M2 350, M3 334, M4 346, M5 382, M8 325, M6 396, M7 309, M9 273, M10 274, M11 274. All are under 400.

In each worker log, the frame line points, at 0ecab0a0's line numbering, to the assertion §4 names:

| Mutation | Test and assertion | Log, time (UTC) |
|---|---|---|
| M1 | IE-1, `onTileDropped` not called | t-22, 01:49:02 to 01:49:08 |
| M2 | IE-2, `dataPlaneAttachMock` not called | t-23 |
| M3 | IE-3, `onTileDropped` not called | t-24 |
| M4 | IE-4, `startStreamMock` not called | t-25 |
| M5 | IE-5, the first `startStreamMock` not called | t-26 |
| M6 | IE-6, the keys assertion | t-27 |
| M7 | IE-7, (a)'s size assertion | t-28 |
| M8 | IE-5, `toHaveBeenCalledTimes(1)`, "got 0 times" | t-29 |
| M9 | IE-7, (b)'s size assertion | t-30 |
| M10 | IE-7, (c)'s size assertion | t-31 |
| M11 | IE-7, (d)'s size assertion | t-32 |

- Each of these runs is "1 failed | 65 skipped (66)" with rc=1, inside one hold pair.
- The text of each failure is stated as observed.

## Check 6. §7 recounted
- The command is §7's, with the merge base 2621c8d0 and the head ce66227d.
- Test file: 200 added, 3 removed. Product file: 54 added, 27 removed.
- That is 284 changed lines over 2 files, against the ceiling of 420 over at most 2 files. It holds, so there is no class 8.

## Check 7. §6 item 2, re-run
`git grep -n "issueEpoch" -- frontends/shell/src`, rc=0, read against I5 as Amendment 1 item 6 reads it:
- **Test file:** the block's header comment, the describe name, the `epochs` bracket-access helper, and the text of the RECORDED MUTATION comments. None of these is a product reader.
- **Product file, comments:** the `TileRequestState` doc, the `liveTickets` doc, the new field doc, and `clearAll`'s history sentence.
- **Product file, fields:** `issueEpoch` and `issueEpochCounter`.
- **Writes:** one `set`, in `beginIssue`, and no other. There are 11 superseding deletes.
- **Readers:** five, which are `releaseIssueEpoch`'s guard and C1 to C4.
- I5 and §8 item 1 hold.

## Check 8. §6 item 3, on this machine with no CI behind it
- **The custodian's quotes run (c-01):**
  - Start 02:29:59Z, end 02:36:15Z, so 376 s against the 900 s bound.
  - Last line before rc (verbatim): "verify:quotes PASS — 218 checked, 186 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 959 ruling cites resolved, 0 ruling-cite errors." Then `rc=0`.
  - Hold lines, masked: `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)` and `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)`.
  - The log does not name its head. The branch and HEAD reflogs of D:/wt/tile show no move after ce66227d's commit at 01:53:45Z, so a run there at 02:29Z was at the head (D1).
- **The worker's t-38 logs:**
  - verify-cites: "verify:cites PASS …", rc=0.
  - verify-test-claims: "verify:test-claims PASS — all 1133 claimed test(s) …", rc=0.
  - verify-mutation: "verify:mutation PASS — all 7 new test(s) have a recorded mutation naming them.", rc=0.
  - The mutation log's `ok` lines name lines 1506, 1535 and 1557 for IE-5, IE-6 and IE-7. Those are the `it(` lines of the head's file and of no earlier commit, so the run was at ce66227d.
  - The t-38 files were written about 02:02Z to 02:07Z, after the head's commit.
  - t-38's own quotes log is rc=124. That is the void run ADV-2026-12-05-04 rules on, and c-01 supersedes it.
- Every log shows PASS with exit 0 at the head, apart from that void run.

## Check 9. CI at the head (Product CI — shell)
- **Push run 47466617768:** head ce66227d, success. Job `typecheck · build · vitest · cargo test` is id 145504900848, success. Log in g-11.
  - Lines (colour codes stripped, by g-15): ` ✓ src/streaming/tileViewportStreamManager.test.ts (66 tests) 826ms`, ` Test Files  127 passed (127)` and `      Tests  1621 passed (1621)`.
- **pull_request run 47469705727:** head ce66227d, success. The same job is id 145515045000, success. Log in g-12.
  - The file's line is ` ✓ src/streaming/tileViewportStreamManager.test.ts (66 tests) 734ms`. The totals are the same as the push run's.
- 66 in each run, equal to my local count. Nothing I copied contains the account name.

## Check 10. The architect's items of Amendment 1, against the code at the head
Checked by g-16 and g-17, counting occurrences with comment line breaks normalized.
- **Item 1:** "(no epoch entry left," appears once. "(epoch bumped," and "(epoch entry deleted," appear 0 times. True: no entry remains after the drop.
- **Item 2:**
  - "DROPPED here -- left with no epoch entry and routed" appears once. The old text and the form's first draft appear 0 times.
  - "deletes an epoch entry that is not there" appears once. "bumps the epoch a second time" and "deletes the already-deleted epoch entry" appear 0 times.
  - True: a queued tile holds no entry, and `Map.delete` on a missing key does nothing.
- **Item 3:** in the test file, "(its epoch entry absent and its tracking" appears once. The old and first-draft texts appear 0 times.
- **Item 4:** "only when the tile's issue was still current at its comparison and the manager is not stopped." appears once (rewrapped), and the old sentence 0 times. True: in C1's and C3's blocks, which run only when the entry equals `epoch`, `onTileDropped` is called after the release, behind `if (!this.stopped)`.
- **Item 5:** `releaseIssueEpoch`'s doc carries the new text once, and the replaced "at each exit after its first await" appears 0 times. True:
  - the six calls sit at the session-ended return, inside C1 to C4's blocks, and before the in-flight transition;
  - the C1 and C3 exits that skip their blocks call nothing.
- **Item 6:** see check 7. The helper and the counter lines are not readers.
- **Item 8:** F2's ten-plus-one split matches the code: 10 deletes of `tileKey` and 1 of `tileKeyToString(key)` in `stop`. F5's clause matches too:
  - after `stop`, a resolving mint ends at C2 or C4 on `this.stopped`;
  - a refused mint finds its entry still matching, so C1's or C3's block runs the drop path, since the requeue needs `!this.stopped`;
  - a session-ended refusal ends at the session-ended return;
  - each of these paths releases the entry.
- **(c):** the search at the head returns the one HTML-comment line in KNOWN-LIMITATIONS.md, and KNOWN-LIMITATIONS.md is unchanged by the diff (`git diff --exit-code` rc=0). See check 11.
- **(d):** the tree ran inside one hold, under the 20-minute bound, in both folders (check 2). The worker's t-01 did the same, from 01:43:14Z to 01:44:09Z.
- The kept phrases "nothing had bumped its epoch", "moved this tile's own epoch on" and "claims a fresh epoch" are each still present and still true.
- Each new text stands once, and no replaced text remains.

## Check 11. The KNOWN-LIMITATIONS.md HTML comment ("the tile's epoch")
It still holds at the head. The requeue test's epoch term is still C1's `this.issueEpoch.get(tileKey) === epoch`, unchanged in text and operands by the diff. The other six terms are untouched. The only statement the diff adds in that block is the release, which runs after the comparison and reads none of those terms.

## Check 12. The worker's departures
- **The test block's placement:**
  - t-02-formblock.txt, t-02-inserted.txt and t-04-inserted.txt are each 9943 bytes, and `cmp` of the form block against the moved block is equal.
  - t-04-move.mjs moves the block by marker and anchor, and refuses to write on a count mismatch.
  - At the head, the block, without its RECORDED MUTATION comments, is byte-identical to §4's block (g-02).
  - It sits last inside the first `describe("TileViewportStreamManager", …)`, before that describe's closing line and ahead of the second top-level describe (boundary 4).
  - t-03, the misplaced run, is void and has no product in any commit.
- **The stop at the quotes check's bound:**
  - ADV-2026-12-05-04 item 1 rules it right and the 391 s run void. Item 4's run (c-01) is the check of record. It is read in check 8: rc=0 in 376 s.
  - I found nothing in the branch from the void runs.

## Check 13. The posture (ADV-2026-11-29-06 item 2), on the whole diff
Posture (a): changes nothing. The diff changes a private map and a private counter inside one shell class, `TileViewportStreamManager`, plus its tests. It adds no network access, grant, socket, token, Origin check, CSP, predicate handling, credential, telemetry or log text, and every log line's event name and text is unchanged.

Posture (b): changes nothing. `viewport_query`'s arguments, `cancel`, `dataPlaneAttach`, the ticket's admission to `LiveTicketSet` and its checks, and `startStream`'s arguments are untouched. No file under `protocol/`, `kernel/` or `engine/` and no ADR-019 or ADR-020 mechanism is in the diff.

Posture (c): changes nothing. Only the two files under `frontends/shell/src/streaming/` change. No Tauri command, no `src-tauri` file and no file under `capabilities/` is in the diff, and no export, public member or accessor is added: both new members are private.

## Findings
Correctness: none. Evidence: none. Architecture: none.

**D1. Documentation, records, words only. Must be fixed before the merge request, in the form's closing amendment that is still to come.** Round 15 (c) requires each tool claim to name the tool's commit and the head it ran at. The custodian's quotes log c-01 shows neither the tool's commit nor the head commit. The closing amendment that records c-01 should state:
- the run's head, ce66227d41d474c54d12d34fda97e5949e04bf75, supported by D:/wt/tile's reflog, which shows no HEAD move after 01:53:45Z;
- verify-quotes' commit, e46167d52fee65ef2260e5a51e1856ac4946605c, its last-change commit at the head;
- the other three checks' commit, e0c84fe2566f6c21161dbe5f2bca2b4ff46bf7b9, which is the last change to any of them;
- the run's time, 376 s (ADV-2026-12-05-04 item 4).

There is no Old/New to give: the amendment does not exist yet. I raise no ruling for the advisor.

## Files read
- D:/wt/read-1205e:
  - the form, whole;
  - ADV-2026-12-04-41 item 9;
  - ADV-2026-12-05-02, whole;
  - ADV-2026-12-05-04, whole;
  - ADV-2026-11-29-06, whole;
  - both form gates, whole;
  - the build worker's report, whole;
  - docs/09_Security_and_Privacy.md, whole;
  - ADR-019's and ADR-020's headings;
  - the one HTML-comment line in KNOWN-LIMITATIONS.md.
- D:/wt-data/tile:
  - c-01-quotes.log (head and tail), c-01-start.txt, c-01-end.txt, c-01-hold.txt;
  - t-04-move.mjs, t-10-lib.mjs, and t-11 to t-21 (each script);
  - the failure lines of t-22 to t-32 and their start and end files;
  - the summary lines of t-05, t-08 and t-34;
  - the hold files t-05, t-08, t-22 to t-32, t-34 and t-36 (counted);
  - the tails of the t-38 logs, and t-38-done.txt;
  - the sizes of t-02 and t-04, by wc and cmp.
- D:/wt/tile:
  - the whole diff `origin/main...HEAD`;
  - the product file's `beginIssue` through the start of the sink in `mintAndStart`, `onCameraChange`'s issue loop, and `activeSlotCount`;
  - greps of the product and test files.

## Commands run (exit codes)
- `git log`, `git status`, `git rev-parse` and `df` (start): 0. df: C: 49832 MB, D: 60399 MB.
- `git diff --stat`, `git merge-base` and `git show --stat` of f57fbfc6: 0.
- **Hold 1 (g-01), the P0 tree:** rc 0; the tree log ends rc=0. Before it, C: 49832 / D: 60399; after it, C: 49831 / D: 60244.
- `git diff origin/main...HEAD` of each file: 0. Greps of the product file: 0.
- g-02-block.mjs: 0. g-03-raw.mjs: 1, a script error on an older comment without "(Mn)"; I did not overwrite it, and g-05-raw.mjs replaces it with rc=0.
- `git show f57fbfc6:` of the test file into g-04, and g-02-block.mjs on it: 0.
- **Hold 2 (g-06), the P0 run:** command rc 0; the vitest log ends rc=1, as predicted. After it: C: 49830 / D: 60223.
- **Hold 3 (g-07), the head run:** rc 0; the log ends rc=0. After it: C: 49829 / D: 60201.
- cp to g-08 and sha256sum: 0. Writing g-09-m5.mjs: 0. Applying g-09: 0.
- **Hold 4 (g-10), M5 with `-t "IE-5"`:** command rc 0; the log ends rc=1, as predicted. After it: C: 49829 / D: 60176 (end).
- Restore by cp: 0. `git diff --exit-code HEAD`: 0. Porcelain clean in D:/wt/tile, D:/wt/tile-p0 and D:/wt/read-1205e.
- tasklist: 0. The PowerShell command-line search for this gate's node processes: 0, none found.
- `git diff --numstat` for §7: 0.
- `gh run view` with `--json jobs` for each run: 0.
- `gh run view --log --job` into g-11 and g-12: 0 each. The grep chain after them exited 1: a grep for the ✓ line counted 0 matches because of colour codes. g-13 found nothing (rc 0), g-14 still matched only the colour-coded lines (rc 0), and g-15 matched the file's line (rc 0).
- **Disclosure:** the g-13 call ended with a stray `gh api user --jq .login`, inside a grep against /dev/null whose output was discarded. It was a read and printed nothing. No account name appears in this report.
- g-16-words.mjs and g-17-docs.mjs: 0.
- `git grep` for "the tile's epoch" at HEAD, and `git diff --exit-code` of KNOWN-LIMITATIONS.md: 0.
- `git reflog` of the branch and of HEAD, and `git log -1` for the tool commits: 0.
- The line-length awk over the diff: 0.
- `node --version`: v24.18.1.

**Hold lines:** the same for each of holds 1 to 4 (g-01, g-06, g-07, g-10), masked. None waited, and none printed a code from 96 to 99.
- `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)`
- `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)`

In each hold, the start date was taken just after the hold was granted, as the first step of the command.

**Files written:** all in D:/wt-data/tile-gate, g-01 to g-17, plus tmp. Nothing went to C:.

REPORT PATH: state/consults/gates/2026-12-05-tile-issue-epoch-growth-build-gate-at-ce66227d-reviewer.md

No call was refused.
