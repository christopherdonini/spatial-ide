*The architect's build gate for the PLAN node `tile-issue-epoch-growth`, attempt 1, at the branch head `ce66227d41d474c54d12d34fda97e5949e04bf75` (PR 391, a draft; node:tile-issue-epoch-growth@build-gate-architect), on the form `governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md` with its Amendment 1, the records read at main `864491dc0034f78b0537f1303dbb5e87f0b92eec`; the other build gate ran beside it, in other folders, and neither saw the other. Its dispatch noted before 2026-12-05T03:02:24Z (the hold note). Filed by the custodian from the agent's final message, received before 2026-12-05T03:09:08Z (date -u, the hold note), with the harness's two-space indent removed (17670 bytes, sha256 0a6cf034762fd498b0fd8dfd65c27e2ee2cfadcfe3aa46514eadd09d42dae225); the agent wrote no record file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T03:02:18.644Z to 2026-12-05T03:08:03.905Z, 67 on claude-opus-5-5.*

---

VERDICT: PASS WITH NOTES — cut/tile-issue-epoch-growth @ ce66227d41d474c54d12d34fda97e5949e04bf75 (read detached in D:/wt/read-1205d; base, form and records in D:/wt/read-1205e at 864491dc0034f78b0537f1303dbb5e87f0b92eec). The equivalence and the bound hold site by site on the diff. Every §2 and Amendment 1 word is in the code and true. The posture changes nothing on all three counts. There are two Documentation items for the closing amendment.

Under governance/AUTONOMY.md §22: **Correctness: closed. Evidence: closed** for what this gate reads (the runs are the reviewer's to repeat). **Documentation: 2 findings** (N1, N2), both words only and both must be fixed before the merge request. Nothing blocks.

## Check 1. §0's facts at the base (D:/wt/read-1205e)
- **F1:** holds. `issueEpoch` is a private `Map<string, number>`.
- **F2, as Amendment 1 item 8 reads it:** holds. There are twelve writes at the base:
  - ten plain statements: the prune's queued and issuing branches; `clearAll`'s queue and issuing loops; `cancelTile`'s queued branch; `relinquishOutstanding`'s in-flight, queue and issuing loops; `drainQueueIfRoom`'s drop; `cancelTileStream`;
  - the eleventh, in `stop`, in the `tileKeyToString(key)` form;
  - `beginIssue`.
- **F3:** holds. C1 to C4 are in `mintAndStart`, in the stated order. C1 comes after `logMintRefused` and after the `isSessionEndedRefusal` return. C3's ticket is cancelled on both branches. After C4 the sink reads only `liveTickets` and `inFlightStreams`.
- **F4:** holds. The base has no `issueEpoch.delete` or `issueEpoch.clear`. The map is named only in this file.
- **F5, as amended:** holds.
- **F6:** holds. `MAX_IN_FLIGHT_TILE_STREAMS` is 3 and `MAX_QUEUED_TILES` is 512 in `canvas/tileGridConstants.ts`.
- **F7:** holds. All seven test names are present. The four constructor files are `candidateArmSession.ts`, `candidateArmSession.test.ts`, `tableSource.test.ts` and the test file.
- **F8 and F9:** not re-read. Both form gates checked them, and nothing outside governance/, state/ and site/ changed up to 864491dc.
- **F10's three kept phrases** are still at the head: "nothing had bumped its epoch", "moved this tile's own epoch on" and "claims a fresh epoch".

## Check 2. §2's equivalence, site by site
- **The eleven superseding writes are now eleven deletes** at the same places. The head has `this.issueEpoch.delete(tileKey);` ten times and `this.issueEpoch.delete(tileKeyToString(key));` once, in `stop`. These are the prune's two branches, `clearAll` ×2, `cancelTile`, `relinquishOutstanding` ×3, `stop`, `drainQueueIfRoom` and `cancelTileStream`.
- **The twelfth write.** `beginIssue` now takes `const epoch = ++this.issueEpochCounter;` (verbatim) and keeps the next line, `this.issueEpoch.set(tileKey, epoch);`.
- **The five readers.** By `Grep` over the product file, the only reads are C1, C2, C3, C4 and `releaseIssueEpoch`'s guard. Every C1 to C4 line is the same as at the base, byte for byte: `if (this.issueEpoch.get(tileKey) === epoch) {` and `if (this.stopped || this.issueEpoch.get(tileKey) !== epoch) {` (verbatim). The field is not aliased anywhere.
- **The six releases** are at (a) to (f):
  - (a) the first statement of the session-ended branch;
  - (b) to (e) the first statement inside each comparison's block;
  - (f) directly before `this.tileState.set(tileKey, "in-flight");`.
  - Nothing else in `mintAndStart` changed. `epoch` is used only in the comparisons and the releases, and no log line carries it.
- **Each comparison, for every pending issue.**
  - At the base, a tile's numbers strictly increase, so an entry equals an issue's number exactly when there has been no write since that issue's `beginIssue`.
  - At the head, numbers are unique in the manager. So an entry equals an issue's number exactly when there has been no write and no delete since its `beginIssue`.
  - The events that supersede an issue are the same at the same sites.
  - A release deletes only an entry that holds the releasing issue's own number. When it does, every other issue of that tile is already superseded, at the base and at the head. The release also runs after the releasing issue's last comparison: in (b) it runs before the requeue's `drainQueueIfRoom` → `beginIssue`, which then sets a fresh number.
  - Re-entry through `onTileDropped`, `drainQueueIfRoom` or `endSession` → `clearAll` reads the map only through those comparisons.
  - So C1 to C4 give the base's result for any order of events. Every branch runs the base's code plus a release that has no other reader.
- **`stop()` mid-mint.** C1 and C3 still enter their blocks on a match. The requeue is refused on `!this.stopped`, and `onTileDropped` is suppressed, as at the base.

## Check 3. The hazard and the bound
- **The hazard (M5, M8).**
  - `issueEpochCounter` is written only by `++` in `beginIssue`. `Grep` finds three hits: the doc mention, the field initialiser `= 0`, and the `++`. It is never reset or decreased, so no number is given twice.
  - IE-5 tests this.
  - M5 (a per-tile number restarted after a delete) gives both issues the number 1, so the first mint passes C2 and C4.
  - M8 (an unguarded delete) lets the first issue's abandon at C2 delete the second issue's entry.
  - Both are recorded at 0ecab0a00e584a48b3a8f07285c6fe521b024d72.
- **The bound.**
  - An entry is set only together with `"issuing"`.
  - Every way out of `"issuing"` removes it:
    - the prune's, `clearAll`'s and `relinquishOutstanding`'s issuing loops: delete;
    - C1's block (on both the requeue and the drop paths) and C3's block: release;
    - the in-flight transition: release;
    - `endSession`, through `clearAll`.
  - `beginIssue`'s two callers check `activeSlotCount() < MAX_IN_FLIGHT_TILE_STREAMS`, so while the manager is not stopped there are at most 3 entries.
  - After `stop()` nothing issues: `onCameraChange` returns, the queue is empty, and the requeue needs `!this.stopped`. Each pending mint releases at C2, C4, C1, C3 or (a) when it resolves.
- **The base's edge cases are unchanged.**
  - A synchronous throw before the first await (`tileBbox`, `toWireBbox`, `traceViewportQuery`) leaves the tile `"issuing"` with its entry.
  - The `frame === null` return is unreachable.
  - Neither breaks the "size ≤ issuing count" bound.

## Check 4. The words, as Amendment 1 amends them, against the head
- **The `issueEpoch` doc (§2 item 2):** byte-equal to the form, rewrapped the same. Each clause is true by checks 2 and 3. "After `stop()` only those whose mints have not yet resolved" is true. "Never one entry per tile key" is true.
- **The `issueEpochCounter` doc:** true. Observation, not a finding: the clause "no number is given to two issues" holds up to 2^53 issues. §1 records that limit, and ordinary use cannot reach it.
- **The `releaseIssueEpoch` doc (Amendment 1 item 5):** every clause matches the six call sites. Both skip-exits (C1 and C3 on a mismatch) call nothing. "Belongs to a later issue" is true: only a later `beginIssue` can have overwritten the entry.
- **Item 6, as amended:**
  - the `liveTickets` doc: "supersede record";
  - the keep-set: "epoch-cleared" and "(no epoch entry left,";
  - the issuing branch: "delete its epoch entry so the eventual";
  - `clearAll`: "epoch entry / deleted";
  - `drainQueueIfRoom`: "left with no epoch entry and routed" and "deletes an epoch entry that is not there";
  - the requeue comment: "deleted this tile's epoch entry";
  - the `onTileDropped` doc: "only when the tile's issue was still current at its comparison and the manager is not stopped.";
  - in the test file: "(its own epoch entry / deleted by the cover-drop loop's "issuing" branch)" and "(its epoch entry absent and its tracking".
  - All are present, and each is true against the code. None of the superseded phrasings is left.
- **§4 placement.** The block is the last item inside the first `describe("TileViewportStreamManager", …)`, directly before that describe closes, so it inherits the `beforeEach` that resets the mocks.
  - The worker's first placement was in the second describe. Its run was void and nothing of it was committed.
  - The block was then moved by a script, checked by cmp to be byte-identical to the form.
  - §4's words stand at the head.

## Check 5. The caller rule
- `releaseIssueEpoch` is private, and its only caller is `mintAndStart` (product).
- `issueEpochCounter` is private and is used in `beginIssue`.
- No export, public member, accessor, option or callback is added. The tests use bracket access, `manager["issueEpoch"]`.

## Check 6. docs/01, docs/02, ADR-006, ADR-018
- **docs/01 principle 7:** nothing new blocks. An abandoned issue still cancels its ticket at the same three sites.
- **docs/01 principle 8:** every log call and its text are unchanged.
- **docs/02:** the change is private bookkeeping inside one `frontends` client class. The control/data-plane split is untouched, and no seam is crossed.
- **ADR-006:** no operation is added and no class changes.
- **ADR-018:** the `skpCancel` sites, their context strings and their order are unchanged. Neither file contains "acknowledg".
- **docs/08:** no perf or memory figure is claimed.

## Check 7. Amendment 1's reviewer items, read against the head
- **(a) stands.** `cancelTileStream`'s write is now the delete, and the `issueEpochCounter` field and its doc are added. Every edit at the head falls inside §2 item 7's regions plus (a) and Amendment 1 item 4's `onTileDropped` doc.
- **(b) stands.**
  - Read at 864491dc: `MUTATION_WINDOW = 500`, and `hasMutationMention` matches the paraphrase. The last-change commit is 7d24ed155a120556d6e726eea68237409270d975 by both the form gate's and the worker's reports; I did not run git.
  - Each IE test's nearest RECORDED MUTATION comment sits directly above its `it(` line.
  - The worker's script measured 273 to 396 characters, and its `verify-mutation` exited 0.
- **(c) stands.** `Grep` finds the phrase once, at both the base and the head (the diff does not touch the file). That line is an HTML comment, opened and closed on itself.
- **(d) stands, by the worker's report.** The tree step ran inside a hold, `renderer/bundle-viewer` first: 01:43:14Z to 01:44:09Z, rc 0, under the 20-minute bound.

## Check 8. The comment in KNOWN-LIMITATIONS.md
The comment still holds at the head. The requeue test is still gated by the unchanged C1, `if (this.issueEpoch.get(tileKey) === epoch) {` (verbatim), so "the tile's epoch" is still its first term, ahead of the same six conditions. Release (b) runs inside that block, after the comparison, and changes no term the comment names. `onTileDropped` still reaches `candidateArmSession.ts` on the same drop paths.

## Check 9. §8, item by item
1. **Met.** There are five product readers. The only write is in `beginIssue`.
2. **Met.** Numbers come only from `++this.issueEpochCounter`, and the counter is never reset.
3. **Met.** The guard checks the issue's own number. Release (a) comes earlier in the code than C1, but that path returns without any comparison. §2 item 5 (a) puts it there, so no release comes before a comparison its own issue then makes.
4. **Met.** The order and operands of C1 to C4, the `this.stopped` terms, the requeue's six conditions, the log lines and the callbacks, with when each fires, are all as at the base.
5. **Met.** No new public or exported item and no hook.
6. **Met, by the worker's numstat.** The test file has 3 removed lines, and they are exactly the two §2 item 6 comments (2 + 1 lines). The 200 added lines are the 162-line block, 35 mutation-comment lines and 3 replacement comment lines. The reviewer recounts §7.
7. **Met.** Only two files changed. The product file's 54/27 reconciles line by line with §2 and Amendment 1. No wire, `protocol/` or lockfile change.
8. **Met.** No sleep, no fake timers, no port and no e2e run. `flushMicrotasks` is the file's own.
9. **Met.**
   - 284 lines against 420, unedited.
   - No scope addition.
   - No record calls a `verify-mutation` run an observation.
   - No test-text span is pinned by hash.
10. **Partly mine.**
    - Each comment carries the full code commit 0ecab0a0…. Whether each stated failure was observed is the reviewer's to read in the logs.
    - The run past its bound was reported as a stop, not as valid.
    - The worker's list of hold files does not include the verify runs (t-37 and t-38) or the diagnostic (t-40): see N1.
11. **Met for the diff.** The source comments carry no line cite or hash.
12. **Future:** the merge request asks for a merge commit.

## Check 10. The posture (ADV-2026-11-29-06 item 2), on the whole diff
Posture (a): changes nothing. No grant, capability, network, filesystem, credential, socket, predicate-admission or telemetry behaviour is touched; log texts are unchanged.
Posture (b): changes nothing. `viewportQuery`, `dataPlaneAttach()`, `liveTickets.admit` and `startStream({… ticketHandle …})` are called with the same arguments, at the same points and under the same comparisons, and abandoned tickets are cancelled as before.
Posture (c): changes nothing. Only two `.ts` files under `frontends/shell/src/streaming/` change; no app command and no file under `capabilities/` is touched.

## Findings
- **N1. Documentation, must be fixed before the merge request, words only (record).**
  - The worker's report lists its hold files as t-01, 03, 05, 08, 22 to 32, 34 and 36. It does not say whether `verify-cites`, `verify-test-claims` and `verify-mutation` (t-37 and t-38) and the diagnostic quotes run (t-40) ran inside a shared hold.
  - ADV-2026-12-05-04 item 6 already orders the closing amendment to say so.
  - If the amendment records any of them outside a hold, whether §8 item 10 ("a run outside a shared hold") reaches §6 item 3's script checks goes to the advisor. I do not choose between the readings.
- **N2. Documentation, must be fixed before the merge request, words only (record).** The worker counted §7 with `2621c8d0...HEAD` and did not run `git merge-base origin/main <head>`, which §7 names. The closing amendment gives §7's count by the form's own command, at a named commit. The reviewer's recount can supply it.
- **No Correctness, Evidence or Architecture finding.** No Old/New text is proposed. None of my findings needs a ruling, apart from the conditional advisor point in N1.

## Files read
**Whole:**
- D:/wt/read-1205e/governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md (with §10 Amendment 1)
- D:/wt/read-1205e/state/consults/2026-12-05-tile-issue-epoch-growth-build-worker-report.md
- D:/wt/read-1205e/state/consults/gates/2026-12-05-tile-issue-epoch-growth-form-gate-architect.md
- D:/wt/read-1205e/state/consults/gates/2026-12-05-tile-issue-epoch-growth-form-gate-reviewer.md
- D:/wt/read-1205e/state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-02-the-tile-form-gates-the-tree-step-bound-f11-the-reviewer-words-plus-one-sentence-amendment-1-as-described-no-form-re-gate.md
- D:/wt/read-1205e/state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-04-the-tile-build-stop-was-right-one-local-quotes-run-at-the-head-under-a-bound-then-the-draft-pr-and-both-build-gates.md
- D:/wt/read-1205e/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-06-every-build-gate-says-the-security-posture-sentence-addenda-for-pieces-gated-before-pr-367-waits.md
- D:/wt/read-1205d/frontends/shell/src/streaming/tileViewportStreamManager.ts
- D:/wt/read-1205e/docs/README.md
- D:/wt/read-1205e/docs/09_Security_and_Privacy.md
- D:/wt/read-1205e/docs/adr/ADR-006-lineage-undo-side-effects.md

**In part:**
- D:/wt/read-1205e/frontends/shell/src/streaming/tileViewportStreamManager.ts: the `onTileDropped` doc, the field docs, the prune loop, `clearAll`, `stop` through `mintAndStart`'s in-flight transition, and every epoch/bump/`issueEpoch` hit.
- D:/wt/read-1205d/frontends/shell/src/streaming/tileViewportStreamManager.test.ts: the mocks, helpers, `makeManager` and the first `beforeEach`; "both epoch-abandon branches…"; test 8b's tail; the whole IE block with its comments; the describe boundaries.
- The state/directives/ ADV-2026-12-04-41 ruling: item 9.
- D:/wt/read-1205e/KNOWN-LIMITATIONS.md: the comment with "the tile's epoch" and the paragraph and comments beside it. Also D:/wt/read-1205d/KNOWN-LIMITATIONS.md, by search count.
- D:/wt/read-1205e/docs/01_Principles.md: the principles and derived rules.
- D:/wt/read-1205e/docs/02_Architecture.md: by search for "frontends".
- D:/wt/read-1205e/docs/adr/ADR-018-what-cancellation-acknowledged-means.md: its Decision.
- D:/wt/read-1205e/docs/adr/ADR-019-control-plane-admission-tickets.md: its Decision.
- D:/wt/read-1205e/docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md: its Decision.
- D:/wt/read-1205e/scripts/plan/verify-mutation.mjs: `MUTATION_WINDOW`, `JS_TEST` and `hasMutationMention`.
- D:/wt/read-1205e/frontends/shell/src/canvas/tileGridConstants.ts: the two constants.

**By search:**
- `issueEpoch` and `issueEpochCounter` across D:/wt/read-1205d/frontends/shell/src.
- `new TileViewportStreamManager(` across D:/wt/read-1205e/frontends/shell/src.
- The F7 test names.
- "acknowledg" in the two changed files.

REPORT PATH: state/consults/gates/2026-12-05-tile-issue-epoch-growth-build-gate-at-ce66227d-architect.md

Refusals: No call was refused. One Grep was rejected by ripgrep for a look-ahead pattern ("regex parse error … look-around, including look-ahead and look-behind, is not supported"), given by the Grep tool's ripgrep. This was a pattern error, not a hook or permission refusal, and I re-ran it with a plain character class.
