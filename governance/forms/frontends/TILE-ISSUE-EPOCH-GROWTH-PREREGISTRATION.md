# shell: `TileViewportStreamManager`'s `issueEpoch` holds only issues still minting, so it no longer grows with every tile key a dataset session visits, and every pending issue's outcome is as today; full form, both gates

*File: `governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md`. PLAN node `tile-issue-epoch-growth`.*
*Drafted by the architect (claude-opus-5-5) on the custodian's brief, read only, in a detached checkout at main 718c19d2acde25cfad4777fc73e4bc776610fbb5. The custodian commits it as its own commit, on main, before any code, and sets the node's `gate` to this path.*
*Append-only once committed. Self-references are by section, amendment and item, never by line. An amendment made after any outcome has been seen says so in its first line.*

**Authority.** The advisor's ruling ADV-2026-12-04-41 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-41-the-audit-show-piece-goes-next-s3-full-form-both-gates-the-tile-piece-behind-it-the-log-framing-node-closes.md`), made under the human's delegation of 2026-11-13. It is not the human's words. This form carries out its item 9 alone, and nothing of items 1 to 8. Item 9, paraphrased: the node is S2 by its record, of kind (c); it takes the full form and both gates; it lists the map's writes and comparisons from the code; it answers the hazard of a removed entry with tests and recorded mutations; it states today's ceiling; it brings no port run and no e2e suite, only a focused vitest run under 10 minutes; its build follows this form's gate, and its merge follows the audit-show piece's, at the advisor's pace.
**Class.** ADV-2026-11-16-06 item 2 (a): concurrency and cancellation. The map is the manager's counter for superseding a tile's issue. The piece also touches a property under test, per-tile supersede (`governance/AUTONOMY.md` §21a). No five-line form is committed for it (round 25, item 2 (e)). The worker's model is the custodian's choice under ADV-2026-11-18-02 item 2, which the custodian names and this drafter did not read.
**Origin (evidence, not Authority).** `state/cloud/wave1/A5.md`, "Unproven observations", the `issueEpoch` line, and the custodian's field 5 there, which records it as S2.

## §0. Disclosure

- Reasoned from the code at 718c19d2. Nothing has been run for this form. Each cite is by file and symbol. When the dispatch base differs, the tree at the dispatch base is authoritative, and stop I1 checks it.
- **F1. The map.** `TileViewportStreamManager.issueEpoch`, a private `Map<string, number>` (`frontends/shell/src/streaming/tileViewportStreamManager.ts`). Nothing outside the class can read it.
- **F2. The twelve writes.**
  - Eleven are the statement `this.issueEpoch.set(tileKey, (this.issueEpoch.get(tileKey) ?? 0) + 1);` (verbatim, byte-copied, without its indentation), which writes the entry plus one, a missing entry read as 0. Their places:
    - `onCameraChange`'s prune loop, `"queued"` branch and `"issuing"` branch;
    - `clearAll`'s queue loop and `"issuing"` loop;
    - `cancelTile`'s queued branch;
    - `relinquishOutstanding`'s in-flight, queue and `"issuing"` loops;
    - `drainQueueIfRoom`'s drop-at-drain branch;
    - `cancelTileStream`;
    - `stop`'s queue loop, in the form `this.issueEpoch.set(tileKeyToString(key), (this.issueEpoch.get(tileKeyToString(key)) ?? 0) + 1);` (verbatim, byte-copied).
  - The twelfth is in `beginIssue`, where an issue begins. It reads the entry, adds one, writes it, and passes it to `mintAndStart` as `epoch`.
- **F3. The four comparisons,** each in `mintAndStart`:
  - **C1**, in the `viewportQuery` catch, after `logMintRefused` and after the `isSessionEndedRefusal` return: `if (this.issueEpoch.get(tileKey) === epoch) {` gates the bounded requeue, or else the drop (`requeuedTiles`/`tileState` delete, `drainQueueIfRoom`, `onTileDropped`). On a mismatch nothing else happens.
  - **C2**, after the ticket: `if (this.stopped || this.issueEpoch.get(tileKey) !== epoch) {`. This abandons the issue before attach: `logMintAbandoned("mintAndStart(abandoned-pre-attach)", …)`, then `skpCancel` of the ticket, then return.
  - **C3**, in the `dataPlaneAttach` catch: `=== epoch` gates the drop, as in C1. The ticket is cancelled in either case.
  - **C4**, after the attach: the same shape as C2, abandoned after attach.
  - After C4 passes, the tile goes in flight and the map is not read again for that issue. The sink checks `liveTickets` and the handle in `inFlightStreams`.
  - (The quoted lines are verbatim, byte-copied, without indentation.)
- **F4. No removal.** No statement deletes or clears an entry. A search of `frontends/shell/src` for `issueEpoch` finds only this file. The test file does not name it.
- **F5. Session close.**
  - `endSession` latches, invalidates the live tickets and calls `clearAll`, which writes per F2.
  - `stop` (its doc: dataset close) writes per F2 for queued tiles only. It clears `tileState`, and it leaves the entries of tiles that are mid-mint, whose mints abandon on `this.stopped` at C2 or C4.
  - No path removes an entry.
- **F6. Today's growth and its ceiling, by reading.**
  - An entry is created at a key's first issue or first drop, and is never removed. The map's size is therefore the number of distinct tile keys this manager has ever issued or dropped.
  - Keys become tracked only in `onCameraChange`, at most its `capacity` per call (`MAX_IN_FLIGHT_TILE_STREAMS` + `MAX_QUEUED_TILES`, 3 + 512 in `canvas/tileGridConstants.ts`).
  - Grid cells are not limited to the frame: `tileCoverForBbox` enumerates cells at whatever index the camera's bbox reaches, under `MAX_COVERING_TILES` and its window.
  - The ceiling is therefore the number of distinct cells at the session's level that the session tracked, at most 515 per camera change. Nothing else in the file bounds it.
  - The map is released only with the manager object. A5 records that this happens at dataset close; this form did not read the owner's close path. No size in bytes is claimed.
- **F7. Tests that touch issue numbers by behaviour** (`frontends/shell/src/streaming/tileViewportStreamManager.test.ts`), by name:
  - "both epoch-abandon branches log the abandonment"
  - "clearAll sweeps a tile mid-ticket-mint (\"issuing\") -- the old ticket's eventual resolve is abandoned, the tile is re-queryable"
  - "TM-D4: control: a stale-epoch refusal and a stopped manager's refusal call no onTileDropped"
  - "a retryable code (engine.connections_exhausted): one refusal log line, the tile is back in the queue, issued by the next drain, and its recovery is named too"
  - "the same tile refused twice: no more than one requeue per drain, and no spin"
  - "test 8b: a retained queued tile whose cell left the view before the drain is DROPPED at drain -- never issued, the drop reported"
  - "also drops a tile mid-ticket-mint (\"issuing\") -- reported as dropped, never left tracked"

  No test reads the map. The manager is also built in `residency/candidateArmSession.ts` (its one product constructor), in `candidateArmSession.test.ts` and in `table/tableSource.test.ts`.
- **F8. The shell's vitest.** `frontends/shell/vitest.config.ts` uses jsdom and includes `src/**/*.test.ts(x)`. `npm test` is `vitest run`, after a `pretest` build. The test file imports `../App`, and `App.tsx` imports `./notices/NoticesPanel`. The merged form `governance/forms/frontends/APP-KEY-REMOUNT-UNIT-TEST-PREREGISTRATION.md`, in its section 4, records the custodian's fact that such a run needs `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, and one `npm run build` in `frontends/shell` first. That fact is taken from there and not re-checked here. `tsconfig.json` includes `src`, so `npm run typecheck` reads the test file.
- **F9. CI.** The workflow `Product CI — shell` (`.github/workflows/product-ci-shell.yml`) has the job `shell`, named `typecheck · build · vitest · cargo test`, on `windows-2022` with Node 24. It runs `npm ci` and `npm run build` in `renderer/bundle-viewer`, then `npm ci` and `npm run verify` in `frontends/shell`. `verify` runs `typecheck`, `build` and `test` (`vitest run`) among its steps.
- **F10. Comments that the change makes untrue.** In the product file, seven sites:
  - the `liveTickets` doc ("supersede counter");
  - `onCameraChange`'s keep-set paragraph ("epoch-bumped" and "(epoch bumped,");
  - its `"issuing"` branch comment ("bump the epoch");
  - `clearAll`'s doc ("epoch bumped" across a line break, in the sentence beginning "Swept here exactly like");
  - `drainQueueIfRoom`'s doc ("epoch bumped" and "bumps the epoch a second time");
  - the `issueEpoch` doc;
  - `mintAndStart`'s requeue comment ("bumped this tile's epoch").

  In the test file, two comments: in "both epoch-abandon branches log the abandonment" ("its own epoch / bumped by"), and in test 8b ("its epoch was bumped"). Three phrases stay true and are kept: `clearAll`'s account of the bug before its P5f fix ("nothing had bumped its epoch"), `logMintAbandoned`'s doc ("moved this tile's own epoch on"), and the `requeuedTiles` doc ("claims a fresh epoch").
- **F11.** `frontends/shell/RESIDENCY-DEBT-1B.md` and line 194 of `KNOWN-LIMITATIONS.md` (a search hit, cited by search only) mention the epoch. Both stay true and both are untouched.
- **The custodian's facts for the scope** (the custodian's, by the custodian's method, not read by the drafter): at this form's commit, the custodian records which branches with a commit main lacks change either file of §2's scope. Any such branch is stop I8 before dispatch.

## §1. May and may not claim

- **May claim:**
  1. Within a manager's life, `issueEpoch` holds an entry only for a tile whose issue is still minting. While the manager is not stopped that is at most `MAX_IN_FLIGHT_TILE_STREAMS` entries. After `stop()` the map only shrinks. This is by reading (§2); IE-6 and IE-7 sample it.
  2. No issue number is given twice in a manager's life. Removing an entry therefore cannot let a later issue of a tile take a number that a still-pending issue of that tile holds. This is by reading; IE-5 tests it, with M5 and M8.
  3. Each of the four comparisons reads a missing entry as superseded. That is the outcome today's code gives for an entry holding another number (IE-1 to IE-4; M1 to M4).
  4. Every pending issue's outcome is as at the base: for the same sequence of events, each comparison gives the base's result and each branch runs the base's code. This is by reading (§2, the equivalence). It is sampled by the outcome assertions of IE-1 to IE-5, run at the base (P0) and at the head, and by the existing suite, unedited.
- **May not claim:**
  - any memory figure, byte count, measurement or `docs/08` row;
  - anything observed in the app window, or that the growth was ever met in use;
  - that the owner frees the manager at dataset close (not read);
  - anything about `viewportStreamManager.ts`'s `generation`;
  - counter exhaustion beyond arithmetic: one increment per issue, exact to 2^53 − 1;
  - any platform beyond the CI job.
- **Posture, listed so that the gates can read it.** The three sentences are each gate's own, not this form's. Untouched:
  - the wire: `viewport_query`'s arguments and `cancel`, `protocol/**`;
  - every log line's event name and text;
  - every callback (`onBatch`, `onTileSuperseded`, `onTerminal`, `onSessionEnded`, `onTileDropped`) and when it fires;
  - `LiveTicketSet` and its checks;
  - the requeue's six conditions, `requeuedTiles` and `latestMembership`;
  - the constants in `canvas/tileGridConstants.ts`;
  - the order and the operands of the four comparisons, and the `this.stopped` terms;
  - every public member and its type.
  - No operation is added and no ADR-006 class changes.
- **Seams:** none is crossed. The change stays inside one private field and one class. No interface, option, callback, export or accessor is added or changed. The tests read the real private field by bracket access, which adds no item to the class.
- **Operator-visible text:** none changes.

## §2. The change

**The mechanism.**
- Issue numbers come from one manager-wide counter, `issueEpochCounter`, which is incremented once in each `beginIssue` and never reset.
- Every write that today supersedes an issue by adding one to its tile's entry instead deletes the entry.
- `mintAndStart` deletes its own entry through `releaseIssueEpoch` at each exit after its first await, once its issue will make no further comparison. The helper deletes only when the entry still holds that issue's own number.

**Why no number repeats (item 9's hazard).** A later issue's number is `++this.issueEpochCounter`. It is greater than every number this manager has given before, the still-pending issue's number among them. So whatever entry was deleted, a later issue of the same tile never holds a pending issue's number.

**Each comparison with a missing entry.** `epoch` is always a number of 1 or more, so:
- C1: `undefined === epoch` is false. The block is skipped: no requeue, no drop, no `onTileDropped`.
- C2: `undefined !== epoch` is true. The issue is abandoned before attach, and its ticket is cancelled.
- C3: false. The block is skipped. The ticket is still cancelled.
- C4: true. The issue is abandoned after attach, and its ticket is cancelled.

Each is the branch today's code takes when the entry holds another number.

**Why a pending issue's outcome is as today (the equivalence, by reading).**
1. Five places read the map after the change: the four comparisons and `releaseIssueEpoch`.
2. Today a tile's numbers strictly increase, because every write is the entry plus one. So the entry holds a pending issue's number exactly when no write to that tile's entry has happened since the issue's `beginIssue`. After the change numbers are unique in the manager, so the same holds with "write or delete".
3. Each of today's eleven superseding writes becomes a delete at the same place, and `beginIssue`'s write stays a write, of a fresh number. So every event that makes an issue non-current today makes it non-current after, and no other event does.
4. `releaseIssueEpoch` deletes only an entry holding the releasing issue's own number, after that issue's last comparison. No other issue holds that number, so no other issue's comparison changes.
5. Therefore, for any order of camera changes, refusals, resolutions, terminals, clears, relinquishes and stops, every comparison gives the base's result, and every branch runs unchanged code.

**The bound, by reading.**
- An entry is written only in `beginIssue`, which also sets the tile `"issuing"`.
- Every path that takes a tile out of `"issuing"` removes the entry with it:
  - the in-flight transition (release);
  - C1's and C3's blocks (release);
  - the prune's `"issuing"` branch, `clearAll`'s and `relinquishOutstanding`'s `"issuing"` loops, and `endSession` through `clearAll` (delete).
- The one exception is `stop`, which clears `tileState`. Its mid-mint entries are released as their mints reach C2 or C4, or C1 or C3, or the session-ended return.
- So while not stopped, the size equals the number of `"issuing"` tiles, which `activeSlotCount` holds under `MAX_IN_FLIGHT_TILE_STREAMS`. After `stop` no issue begins: `onCameraChange` returns, the queue stays empty, and the requeue needs `!this.stopped`.
- The deletes at the queued sites find no entry after the change, because a queued tile is never mid-issue. They are kept, one for one with today's writes, so that the equivalence reads site by site.
- `mintAndStart`'s `frame === null` return precedes any await, and it is unreachable: `onCameraChange` issues nothing before a frame, and the frame is never reset.

**Every new or changed line.** In comment text the words are binding. Wrapping is the worker's.

1. The eleven statements of F2 become, at the same indentation, `this.issueEpoch.delete(tileKey);`, and in `stop`, `this.issueEpoch.delete(tileKeyToString(key));`.
2. The field and its doc. The base (verbatim, byte-copied):
   ```ts
     /** Bumped every time a tile's own issuance is (re)started or the tile is dropped while its ticket
      * is still minting -- the per-tile analogue of `ViewportStreamManager`'s single `generation`
      * counter, needed because `viewportQuery`/`dataPlaneAttach` cross real awaits a camera change can
      * race ahead of. */
     private issueEpoch = new Map<string, number>();
   ```
   becomes:
   ```ts
     /** The number of each tile's current issue, held only while that issue is still minting -- the
      * per-tile analogue of `ViewportStreamManager`'s single `generation` counter, needed because
      * `viewportQuery`/`dataPlaneAttach` cross real awaits a camera change can race ahead of.
      * `beginIssue` sets the entry to a number drawn from `issueEpochCounter`; dropping the tile
      * deletes it; `mintAndStart` deletes it through `releaseIssueEpoch` once its issue makes no
      * further comparison. An issue is current while its tile's entry holds its number: at all four
      * comparisons in `mintAndStart` a missing entry reads as superseded, exactly as an entry holding
      * another number does. So the map holds only issues still minting -- at most
      * `MAX_IN_FLIGHT_TILE_STREAMS` entries while the manager is not stopped, and after `stop()` only
      * those whose mints have not yet resolved -- never one entry per tile key a session visits. */
     private issueEpoch = new Map<string, number>();
     /** The manager-wide source of issue numbers: incremented once per `beginIssue`, never reset, so
      * no number is given to two issues -- which is why deleting an entry can never let a later
      * issue of a tile take the number a still-pending issue of that tile holds. */
     private issueEpochCounter = 0;
   ```
3. `beginIssue`: `    const epoch = (this.issueEpoch.get(tileKey) ?? 0) + 1;` (verbatim) becomes `    const epoch = ++this.issueEpochCounter;`. The next line, which sets the entry, is unchanged.
4. A new private method, directly after `beginIssue`:
   ```ts
     /** Deletes `tileKey`'s entry only while it still holds `epoch`, this issue's own number: called
      * by `mintAndStart` at each exit after its first await, once its issue makes no further
      * comparison. An entry holding another number belongs to a later issue of the tile and is left
      * as it is. */
     private releaseIssueEpoch(tileKey: string, epoch: number): void {
       if (this.issueEpoch.get(tileKey) === epoch) this.issueEpoch.delete(tileKey);
     }
   ```
5. `mintAndStart` gains six statements, each `this.releaseIssueEpoch(tileKey, epoch);`, at these places:
   - (a) the first statement inside `if (isSessionEndedRefusal(err)) {`, before `this.endSession(...)`;
   - (b) the first statement inside C1's block;
   - (c) the first statement inside C2's block;
   - (d) the first statement inside C3's block;
   - (e) the first statement inside C4's block;
   - (f) directly before `this.tileState.set(tileKey, "in-flight");`.

   Nothing else in `mintAndStart`'s code changes.
6. Comments (F10), word for word:
   - the `liveTickets` doc: `   * supersede counter and an unrelated fact.` (verbatim) becomes `   * supersede record and an unrelated fact.`;
   - the keep-set paragraph: `epoch-bumped` becomes `epoch-cleared`, and `(epoch bumped,` becomes `(epoch entry deleted,`;
   - the `"issuing"` branch: `bump the epoch so the eventual` becomes `delete its epoch entry so the eventual`;
   - `clearAll`'s doc, in the sentence beginning "Swept here exactly like": `epoch` and `bumped` across the line break become `epoch entry deleted`;
   - `drainQueueIfRoom`'s doc: `DROPPED here -- epoch bumped and routed` becomes `DROPPED here -- epoch entry deleted and routed`, and `bumps the epoch a second time` becomes `deletes the already-deleted epoch entry`;
   - `mintAndStart`'s requeue comment: `bumped this tile's epoch` becomes `deleted this tile's epoch entry`;
   - the test file, in "both epoch-abandon branches log the abandonment": the parenthesis becomes `(its own epoch entry deleted by the cover-drop loop's "issuing" branch)`;
   - in test 8b: `(its epoch was bumped and its tracking` becomes `(its epoch entry was deleted and its tracking`.

   The quoted base fragments are verbatim, byte-copied, as sub-line spans.
7. **Regions** (ADV-2026-11-16-06 item 4), by symbol. Product: the `liveTickets` and `issueEpoch` field docs, `onCameraChange`'s prune loop and its comment, `clearAll`, `cancelTile`, `relinquishOutstanding`, `stop`, `beginIssue`, `releaseIssueEpoch`, `drainQueueIfRoom` and `mintAndStart`. Tests: the two comments of item 6 and the new describe block of §4.
8. **Scope.** Changed: `frontends/shell/src/streaming/tileViewportStreamManager.ts` and `frontends/shell/src/streaming/tileViewportStreamManager.test.ts`. Untouched, by name:
   - `residency/candidateArmSession.ts` and its tests;
   - `table/tableSource.ts` and its tests;
   - `streaming/viewportStreamManager.ts`, `liveTicketSet.ts`, `transport.ts`, `adapterWs.ts` and `dataPlaneClient.ts`;
   - `canvas/tileGrid.ts` and `canvas/tileGridConstants.ts`;
   - `App.tsx`;
   - `KNOWN-LIMITATIONS.md` and `frontends/shell/RESIDENCY-DEBT-1B.md`;
   - `package.json` and `package-lock.json`;
   - `protocol/**`, `kernel/**` and `engine/**`.

## §3. Fixtures

None on disk. Each test builds a real `TileViewportStreamManager` through the file's own `makeManager` and mocks only what the file already mocks: `viewportQuery`, `cancel`, `dataPlaneAttach`, `startStream` and `logSessionEvent`. A held mint is a promise returned once by the mock. Terminals are not used.

## §4. Tests and their mutations, declared before code

- The tests go in one new describe block, placed last inside the file's first `describe("TileViewportStreamManager", …)`, so that its `beforeEach` resets the mocks.
- No sleep, no fake timers, and no wait other than the file's `flushMicrotasks`.
- The worker may change only what `tsc` requires of the text below, and lists each such change in the PR body. A change to an assertion or to a mock's value stops the work (I2).
- **P0**, before any product change: a test-only commit adds the block below without its RECORDED MUTATION comments.
  - Predicted: IE-1 to IE-4 fail at their last assertion, `expect(entryAtComparison).toBe(false)`, receiving `true` (the base bumps the entry). Each earlier assertion passes, which shows today's outcomes.
  - Predicted: IE-5 passes.
  - Predicted: IE-6 fails at its keys assertion, receiving ten keys.
  - Predicted: IE-7 fails at (a)'s size assertion, receiving 1.
- **Mutations.** A mutation is observed by applying it at the code commit, running the named test, writing its RECORDED MUTATION comment with `<commit>` filled and the observed failure, and reverting it. The comment is written only if the observed failure is the predicted one; otherwise stop I3. A `verify-mutation` run is not an observation (round 25, item 2).
  - M1: C1 becomes `(this.issueEpoch.get(tileKey) ?? epoch) === epoch`. Fails IE-1 at `expect(onTileDropped).not.toHaveBeenCalled()`.
  - M2: C2's operand becomes `(this.issueEpoch.get(tileKey) ?? epoch) !== epoch`. Fails IE-2 at `expect(dataPlaneAttachMock).not.toHaveBeenCalled()`.
  - M3: as M1, at C3. Fails IE-3 at `expect(onTileDropped).not.toHaveBeenCalled()`.
  - M4: as M2, at C4. Fails IE-4 at `expect(startStreamMock).not.toHaveBeenCalled()`.
  - M5: `beginIssue`'s `++this.issueEpochCounter` becomes `(this.issueEpoch.get(tileKey) ?? 0) + 1` (a per-tile number restarted after a delete). Fails IE-5 at its first `expect(startStreamMock).not.toHaveBeenCalled()`: the first ticket starts a stream.
  - M6: the prune's `"issuing"` branch delete becomes the base's write. Fails IE-6 at its keys assertion.
  - M7: §2 item 5 (f) removed. Fails IE-7 at (a)'s size assertion.
  - M8: `releaseIssueEpoch`'s body becomes `this.issueEpoch.delete(tileKey);` (unguarded). Fails IE-5 at `expect(startStreamMock).toHaveBeenCalledTimes(1)`: the second issue's entry is deleted by the first's abandon.
  - M9: §2 item 5 (b) removed. Fails IE-7 at (b)'s size assertion.
  - M10: §2 item 5 (d) removed. Fails IE-7 at (c)'s size assertion.
  - M11: §2 item 5 (c) removed. Fails IE-7 at (d)'s size assertion.
  - Items 5 (a) and 5 (e) are named and not mutated: their effect needs a stopped manager meeting a session-ended refusal or a post-attach resolve, and they follow the same pattern as 5 (c), which is mutated.
- **The RECORDED MUTATION comments.** Each sits directly above its `it(` line, in the file's convention, and stays under 400 characters so that `verify-mutation` finds the name. For example: `// RECORDED MUTATION for "IE-1" (M1), observed at <commit>: <the mutation>. Failure: <the observed assertion and value>; reverted.` IE-5 carries M5 and M8. IE-7 carries M7, M9, M10 and M11.

```ts
  // -------------------------------------------------------------------------------------
  // tile-issue-epoch-growth (`governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md`
  // §4): `issueEpoch` holds an entry only while its tile's issue is still minting, a missing entry
  // reads as superseded at each of `mintAndStart`'s four comparisons, and no issue number is given
  // twice. The tests read the private map by bracket access: the real field, through no accessor.
  // -------------------------------------------------------------------------------------
  describe("issueEpoch holds only issues still minting (tile-issue-epoch-growth)", () => {
    const EXHAUSTED = new SkpCallError({ code: "engine.connections_exhausted", message: "no admission lease was available", fields: {} });
    const cell = (manager: TileViewportStreamManager, col = 0) => {
      const frame = manager.gridFrame!;
      const cellSize = frame.baseSpan / 16;
      return { xmin: frame.originX + col * cellSize, ymin: frame.originY, xmax: frame.originX + (col + 1) * cellSize, ymax: frame.originY + cellSize };
    };
    const away = (manager: TileViewportStreamManager) => {
      const cellSize = manager.gridFrame!.baseSpan / 16;
      return { xmin: 10_000, ymin: 10_000, xmax: 10_000 + cellSize, ymax: 10_000 + cellSize };
    };
    const issuedKey = (outcome: ReturnType<TileViewportStreamManager["onCameraChange"]>) => (outcome.kind === "planned" ? outcome.issued[0] : "none");
    const epochs = (manager: TileViewportStreamManager) => manager["issueEpoch"];
    const setUp = () => {
      const onTileDropped = vi.fn();
      const { manager } = makeManager({ onTileDropped });
      manager.establishGridFrame(ANCHOR, "metre");
      return { manager, onTileDropped };
    };

    it("IE-1: a refused mint whose tile was dropped meets no entry, and is neither requeued nor reported dropped", async () => {
      const { manager, onTileDropped } = setUp();
      let reject!: (e: unknown) => void;
      viewportQueryMock.mockImplementationOnce(() => new Promise((_, r) => (reject = r)));
      const key = issuedKey(manager.onCameraChange(cell(manager)));
      manager.onCameraChange(away(manager)); // the tile leaves the view while its ticket is minting
      const entryAtComparison = epochs(manager).has(key);
      reject(EXHAUSTED);
      await flushMicrotasks();
      expect(viewportQueryMock).toHaveBeenCalledTimes(2); // the tile's mint and the away tile's: no retry
      expect(manager.queuedCount).toBe(0);
      expect(onTileDropped).not.toHaveBeenCalled();
      expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-mint-refused", expect.stringContaining(`${key}: engine.connections_exhausted`));
      expect(entryAtComparison).toBe(false);
    });

    it("IE-2: a ticket minted for a tile dropped while it minted meets no entry and is abandoned before attach", async () => {
      const { manager } = setUp();
      let resolve!: (v: { stream: string; expires_in_ms: number }) => void;
      viewportQueryMock.mockImplementationOnce(() => new Promise((r) => (resolve = r)));
      const key = issuedKey(manager.onCameraChange(cell(manager)));
      manager.onCameraChange(away(manager));
      const entryAtComparison = epochs(manager).has(key);
      resolve({ stream: "sh_left", expires_in_ms: 30_000 });
      await flushMicrotasks();
      expect(dataPlaneAttachMock).not.toHaveBeenCalled();
      expect(cancelMock).toHaveBeenCalledWith("sh_left");
      expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-mint-abandoned", expect.stringContaining(`mintAndStart(abandoned-pre-attach) ${key} sh_left`));
      expect(entryAtComparison).toBe(false);
    });

    it("IE-3: a failed attach for a tile dropped while it attached meets no entry: the ticket is cancelled and no drop is reported", async () => {
      const { manager, onTileDropped } = setUp();
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_left", expires_in_ms: 30_000 });
      let rejectAttach!: (e: unknown) => void;
      dataPlaneAttachMock.mockImplementationOnce(() => new Promise((_, r) => (rejectAttach = r)));
      const key = issuedKey(manager.onCameraChange(cell(manager)));
      await flushMicrotasks(); // the ticket is minted; the attach is pending
      manager.onCameraChange(away(manager));
      const entryAtComparison = epochs(manager).has(key);
      rejectAttach(new Error("data-plane attach failed"));
      await flushMicrotasks();
      expect(onTileDropped).not.toHaveBeenCalled();
      expect(cancelMock).toHaveBeenCalledWith("sh_left");
      expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-mint-refused", expect.stringContaining(`${key}: unknown`));
      expect(entryAtComparison).toBe(false);
    });

    it("IE-4: an attach that resolves for a tile dropped while it attached meets no entry, and no stream is started", async () => {
      const { manager } = setUp();
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_left", expires_in_ms: 30_000 });
      let resolveAttach!: (v: { url: string; subprotocols: [string, string] }) => void;
      dataPlaneAttachMock.mockImplementationOnce(() => new Promise((r) => (resolveAttach = r)));
      const key = issuedKey(manager.onCameraChange(cell(manager)));
      await flushMicrotasks(); // the ticket is minted; the attach is pending
      manager.onCameraChange(away(manager));
      const entryAtComparison = epochs(manager).has(key);
      resolveAttach({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
      await flushMicrotasks();
      expect(startStreamMock).not.toHaveBeenCalled();
      expect(cancelMock).toHaveBeenCalledWith("sh_left");
      expect(logSessionEventMock).toHaveBeenCalledWith("tile-stream-mint-abandoned", expect.stringContaining(`mintAndStart(abandoned-post-attach) ${key} sh_left`));
      expect(entryAtComparison).toBe(false);
    });

    it("IE-5: a tile that leaves and re-enters the view while its first mint is pending gets a new number: that mint is abandoned even when it resolves first", async () => {
      const { manager } = setUp();
      let resolveFirst!: (v: { stream: string; expires_in_ms: number }) => void;
      let resolveSecond!: (v: { stream: string; expires_in_ms: number }) => void;
      viewportQueryMock
        .mockImplementationOnce(() => new Promise((r) => (resolveFirst = r)))
        .mockImplementationOnce(() => new Promise(() => {})) // the away tile's mint: never resolves
        .mockImplementationOnce(() => new Promise((r) => (resolveSecond = r)));
      const key = issuedKey(manager.onCameraChange(cell(manager)));
      const firstNumber = epochs(manager).get(key);
      manager.onCameraChange(away(manager)); // dropped while minting
      expect(issuedKey(manager.onCameraChange(cell(manager)))).toBe(key); // back in view: a second issue
      const secondNumber = epochs(manager).get(key);
      resolveFirst({ stream: "sh_first", expires_in_ms: 30_000 });
      await flushMicrotasks();
      expect(startStreamMock).not.toHaveBeenCalled();
      expect(cancelMock).toHaveBeenCalledWith("sh_first");
      resolveSecond({ stream: "sh_second", expires_in_ms: 30_000 });
      await flushMicrotasks();
      expect(startStreamMock).toHaveBeenCalledTimes(1);
      expect(startStreamMock).toHaveBeenCalledWith(expect.objectContaining({ ticketHandle: "sh_second" }));
      expect(manager.inFlightCount).toBe(1);
      expect(secondNumber).not.toBe(firstNumber);
    });

    it("IE-6: tiles dropped while minting leave no entry: ten cells visited in turn leave one entry, the mint still pending, and clearAll leaves none", () => {
      const { manager } = setUp();
      let last = "";
      for (let col = 0; col < 10; col++) last = issuedKey(manager.onCameraChange(cell(manager, col)));
      expect(manager.trackedTileCount).toBe(1);
      expect([...epochs(manager).keys()]).toEqual([last]);
      manager.clearAll();
      expect(epochs(manager).size).toBe(0);
    });

    it("IE-7: an issue leaves no entry once it settles: minted after its one requeue, refused, its attach failed, or abandoned after stop()", async () => {
      // (a) a retryable refusal, then the requeued mint goes into a stream
      const a = setUp();
      viewportQueryMock.mockRejectedValueOnce(EXHAUSTED).mockResolvedValueOnce({ stream: "sh_retry", expires_in_ms: 30_000 });
      a.manager.onCameraChange(cell(a.manager));
      await flushMicrotasks();
      expect(a.manager.inFlightCount).toBe(1);
      expect(epochs(a.manager).size).toBe(0);
      // (b) a refusal that is not retried
      const b = setUp();
      viewportQueryMock.mockRejectedValueOnce(new SkpCallError({ code: "skp.filter_too_long", message: "predicate too long", fields: {} }));
      b.manager.onCameraChange(cell(b.manager));
      await flushMicrotasks();
      expect(b.manager.trackedTileCount).toBe(0);
      expect(epochs(b.manager).size).toBe(0);
      // (c) the attach fails
      const c = setUp();
      viewportQueryMock.mockResolvedValueOnce({ stream: "sh_c", expires_in_ms: 30_000 });
      dataPlaneAttachMock.mockRejectedValueOnce(new Error("data-plane attach failed"));
      c.manager.onCameraChange(cell(c.manager));
      await flushMicrotasks();
      expect(c.manager.trackedTileCount).toBe(0);
      expect(epochs(c.manager).size).toBe(0);
      // (d) the manager is stopped while the mint is pending; the ticket resolves after
      const d = setUp();
      let resolve!: (v: { stream: string; expires_in_ms: number }) => void;
      viewportQueryMock.mockImplementationOnce(() => new Promise((r) => (resolve = r)));
      d.manager.onCameraChange(cell(d.manager));
      await d.manager.stop();
      resolve({ stream: "sh_d", expires_in_ms: 30_000 });
      await flushMicrotasks();
      expect(cancelMock).toHaveBeenCalledWith("sh_d");
      expect(epochs(d.manager).size).toBe(0);
    });
  });
```

## §5. Predictions, declared unchanged, invalidators, falsification

- **Predictions** (each a prediction; a wrong one is a result):
  - P0, as §4 gives it.
  - At the head, IE-1 to IE-7 pass, and every test in the file and in the shell's suite passes.
  - M1 to M11 fail as §4 names.
  - On GitHub, the `shell` job passes at the head.
  - §7 holds.
  - A wrong P0 is class 2. A §7 overrun is class 8.
- **Declared unchanged:**
  - every existing test in `tileViewportStreamManager.test.ts`, its assertions and setup byte for byte (the two comments of §2 item 6 excepted);
  - every other test file;
  - every product line of the class outside §2 items 1 to 6;
  - the order and operands of C1 to C4.
- **Invalidators** (each stops the work, and the stop goes to the advisor):
  - I1: P0 goes otherwise than §4 predicts, or an interface or symbol of §0 differs at the dispatch base.
  - I2: a run fails for any other reason, an existing test fails, or a declared test needs a change beyond §4's allowance.
  - I3: a mutation's test passes, or fails other than as predicted.
  - I4: any edit outside §2 item 8's two files, or to a line §2 does not name.
  - I5: a reader of the map other than the five of §2 is found, or an entry is written other than in `beginIssue`.
  - I6: `tsc` refuses the bracket access. No accessor is added; the work goes to the advisor.
  - I7: a run reaches its bound. It is stopped and void.
  - I8: §0's branch fact names a branch that changes either file.
- **Falsification:**
  - any sequence of events in which a comparison gives a different result than at the base;
  - an entry left for a tile that is not mid-issue on a manager that is not stopped;
  - one issue number held by two issues of a manager.

## §6. Instruments and runs

Assertions only; nothing is measured.
1. Call counts, call arguments, `Map.has`, `Map.keys` and `Map.size` on the real field.
2. The reader search: `git grep -n "issueEpoch" -- frontends/shell/src`, read at the head for I5.
3. `verify-cites`, `verify-quotes` (a floor), `verify-test-claims`, `verify-mutation` and `verify:plan`, each named with the tool's commit (round 15 (c)).

**On this machine.** Every run is from `frontends/shell`, inside `hold shared -Project SpatialIDE`, with its start and end taken by `date -u`. A run at its bound is stopped, void, and goes to the advisor.
- **The tree,** once: `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`, then `npm run build` in `frontends/shell` (F8).
- **The focused run,** under 10 minutes: `npx vitest run src/streaming/tileViewportStreamManager.test.ts --reporter=verbose`.
- **The worker runs:**
  - P0 at the test-only commit;
  - the head run;
  - each mutation as the focused command with `-t "<IE-n>"`, each under 10 minutes;
  - `npm run typecheck` once at the head, under 10 minutes.
- **The reviewer repeats** the head run and one mutation of its choice. M5 is recommended.
- **On GitHub:** the job `typecheck · build · vitest · cargo test` of `Product CI — shell` at the head. Its log is read for the line naming `src/streaming/tileViewportStreamManager.test.ts` and its test count, which is compared with the local verbose run.
- **Not run:** no port, no e2e suite, no `npm run verify` locally (the ruling's item 9; CI runs `verify`).

## §7. Declared values and ceilings

- **No new constant.** The counter is a counter, not a bound.
- **Size budget:** at most 420 changed lines, insertions plus deletions, over at most 2 files (`frontends/shell/src/streaming/tileViewportStreamManager.ts` and `frontends/shell/src/streaming/tileViewportStreamManager.test.ts`).
  - Counting: `git diff --numstat <merge-base>...<head> -- . ':!governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'`, at a named commit, with the merge base read as `git merge-base origin/main <head>`.
  - An overrun is class 8, and this line is never edited to match.
- **Estimate:**
  - the product file about 80 (about 50 added, 30 removed);
  - the test file about 200;
  - about 280 in all;
  - this form about 430 lines.

## §8. Block-on-sight

1. A reader or writer of `issueEpoch` other than §2's: a sixth reader, or an entry written outside `beginIssue`.
2. An issue number drawn from anything but `issueEpochCounter`, or the counter reset or decreased.
3. A delete in `mintAndStart` that does not check the issue's own number, or a release placed before any comparison of its issue.
4. A change to C1 to C4's order or operands, the `this.stopped` terms, the requeue's conditions, a log line, a callback or when it fires.
5. A new `pub` or exported item, accessor, option, callback or test-only hook. The tests read the field by bracket access only.
6. An existing test's assertions or setup edited, beyond the two comments of §2 item 6.
7. Any file other than the two, or any line §2 does not name. A wire or `protocol/` change. A dependency or lockfile change.
8. A sleep, fake timers, a port, or an e2e run.
9. Round 25, item 2, by name:
   - a §7 overrun not recorded as class 8, or §7 edited;
   - a scope addition not recorded as class 9, or its code before the amendment that declares it;
   - a record that calls a `verify-mutation` run an observation;
   - a test-text span on an unmerged branch pinned by hash at a branch commit, or named without its commit id.
10. A mutation comment without its commit, or stating a failure that was not observed. A run past its bound reported as valid, or a run outside a shared hold.
11. Record form:
    - a line cite into `governance/DECISIONS-PENDING.md`;
    - a hash reference at a branch commit;
    - a bare self-line;
    - a pin read as current;
    - reproduced text without its reference and hash;
    - quotation marks around text that is not byte-identical to its named source;
    - a correction round without its superseded index;
    - a post-result amendment whose first line does not say so.
12. A squash or rebase merge.

## §9. Gates

- **Architect:**
  - §0's facts against the code at the head's merge base;
  - §2's equivalence, site by site against the diff: all twelve writes, the five readers and the six releases;
  - the hazard (M5, M8) and the bound;
  - each clause of §2 item 2's and item 4's docs and of item 6's words against the code;
  - the caller rule: nothing added that has no product caller;
  - docs/01 and docs/02; ADR-006 (no operation, no class); ADR-018 (the cancel vocabulary unchanged);
  - the posture, with the gate's three sentences;
  - §8, item by item.
- **Reviewer:**
  - the full diff, `origin/main...HEAD`;
  - P0 at the test-only commit;
  - the head run and one mutation, repeated;
  - the other mutations as recorded;
  - §7 recounted;
  - §6 item 2 re-run;
  - the CI log at the head.
- **Suites, green before either gate:** §6's runs, §6 item 3, CI's `node --test` scripts suite, and branch CI read before gating.
- **Operator:** none. Nothing an operator can see changes.
- **Where and in what order:**
  - the branch `cut/tile-issue-epoch-growth`, cut from main at dispatch; the worktree and the folders are the custodian's;
  - this form first, then the test-only commit (P0), then the code commit, then the mutation comments;
  - a worker pushes in a call of its own, and a stop pushes the branch as it stands;
  - no code before this form's gate (the ruling's item 9);
  - the merge request asks for a merge commit, names base B, and waits for the audit-show piece's merge, at the advisor's pace.

## §10. Amendments (opens empty, append-only; classes 1 to 9; each correction round ends with a superseded index)

- **Amendment 1** (class 3, record corrections; made before any code and before any outcome has been seen; words only: no test, assertion, mutation, prediction or code line changes). By ADV-2026-12-05-02 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-02-the-tile-form-gates-the-tree-step-bound-f11-the-reviewer-words-plus-one-sentence-amendment-1-as-described-no-form-re-gate.md`), on the two form gates at `e92ea9f52bb1524d8d3f8a33b71b224bdb3f6137` (`state/consults/gates/2026-12-05-tile-issue-epoch-growth-form-gate-architect.md`; `state/consults/gates/2026-12-05-tile-issue-epoch-growth-form-gate-reviewer.md`). No form gate reads it again. Each build gate reads the other gate's items below against the code at the head, with (c) and (d) (that ruling's item 4).
  - **From the architect's form gate,** its items 1 to 6 and 8, byte-copied from its amendment text; its item 7 is not applied (that ruling's item 2):
    - 1. §2 item 6, the keep-set paragraph: `(epoch bumped,` becomes `(no epoch entry left,`, replacing `(epoch entry deleted,`.
    - 2. §2 item 6, `drainQueueIfRoom`'s doc: `DROPPED here -- epoch bumped and routed` becomes `DROPPED here -- left with no epoch entry and routed`; `bumps the epoch a second time` becomes `deletes an epoch entry that is not there`.
    - 3. §2 item 6, test 8b: `(its epoch was bumped and its tracking` becomes `(its epoch entry absent and its tracking`.
    - 4. §2 item 6 gains: the `onTileDropped` doc in `TileViewportStreamManagerOptions`, where `only while the tile's epoch still matches and the manager is not stopped.` becomes `only when the tile's issue was still current at its comparison and the manager is not stopped.` §2 item 7's regions gain that doc, and F10 counts eight product sites.
    - 5. In §2 item 4's doc, `called` and `by \`mintAndStart\` at each exit after its first await, once its issue makes no further` and `comparison.` become `called by \`mintAndStart\` once its issue makes no further comparison: in the session-ended return, inside each of the four comparisons' blocks, and before the in-flight transition. An exit that skips the requeue-or-drop block of the \`viewportQuery\` or \`dataPlaneAttach\` catch calls nothing: its entry already holds another number or none.` §2's mechanism, third bullet, reads the same.
    - 6. I5 and §8 item 1 read "a product reader, in `tileViewportStreamManager.ts`". §6 item 2's search also finds the test file's `epochs` helper and the `issueEpochCounter` lines; neither is a reader under I5.
    - 8. F2 reads "Ten are the statement …; the eleventh, in `stop`, has the form …". F5's last clause reads "whose mints end at C2 or C4 on `this.stopped`, in C1's or C3's drop on a refusal, or at the session-ended return".
  - **From the reviewer's form gate,** its (a) and (b), byte-copied:
    - (a) §2 item 7, Regions: the product regions also include `cancelTileStream`, whose F2 write becomes the delete of §2 item 1, and the new field `issueEpochCounter` with its doc (§2 item 2).
    - (b) §4, the RECORDED MUTATION comments: the reason for the 400-character limit, stated against `scripts/plan/verify-mutation.mjs` as at e92ea9f52bb1524d8d3f8a33b71b224bdb3f6137 (paraphrase of its header and of `hasMutationMention`): for each new `it(` test the tool takes the test's whole name from that line, and passes when the word "mutation", in any case, lies within 500 characters of an occurrence of that name in the changed test file. A comment under 400 characters directly above the `it(` line puts the word within that window; the comment need not repeat the whole name.
  - **(c) and (d),** as ADV-2026-12-05-02 items 2 and 1 give them, byte-copied:
    - (c) F11: the `KNOWN-LIMITATIONS.md` reference is the one line that `git grep -n "the tile's epoch" e92ea9f52bb1524d8d3f8a33b71b224bdb3f6137 -- KNOWN-LIMITATIONS.md` returns, and carries no line number. That line is an HTML comment in the file's source, not an item's text.
    - (d) §6, The tree: run inside the shared hold, in `renderer/bundle-viewer` and then in `frontends/shell`, under the bound of 20 minutes; at its bound it is stopped, void, and goes to the advisor. "Every run is from `frontends/shell`" reads "every run but the tree's `npm ci` in `renderer/bundle-viewer`".
  - **(e) §4, the RECORDED MUTATION comments** (ADV-2026-12-05-01 item 2; ADV-2026-12-05-02 item 3): once `<commit>` is filled in with the commit's id, the wrap of each such comment is the worker's; its words stay the form's.
  - **The worker's report** files the tree step's start and end (ADV-2026-12-05-02 item 1).
  - **Superseded index:** the reviewer's line, byte-copied: §2 item 7's product-region list, by (a); §4's clause "so that `verify-mutation` finds the name", by (b); F11's line reference, by (c).
    - and the words that the architect's items 1 to 6 and 8 above replace, at the places each names; by (d), §6's words that every run is from `frontends/shell`. (e) and the line on the worker's report add and supersede nothing.
- **Amendment 2** (the custodian, the closing amendment before the merge request; references only, nothing above is edited). By ADV-2026-12-05-05 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-05-n1-section-8-item-10-does-not-reach-the-script-checks-recorded-against-the-hold-instruction-no-rerun-then-the-closing-amendment.md`) and ADV-2026-12-05-04 items 4 to 6.
  1. **The gates:** the architect and the reviewer, both PASS WITH NOTES at `ce66227d41d474c54d12d34fda97e5949e04bf75` (`state/consults/gates/2026-12-05-tile-issue-epoch-growth-build-gate-at-ce66227d-architect.md`, `state/consults/gates/2026-12-05-tile-issue-epoch-growth-build-gate-at-ce66227d-reviewer.md`; gate-log rows 1004 and 1005). No Correctness or Evidence finding. In both, the posture changes nothing on all three counts, and the KNOWN-LIMITATIONS comment naming the tile's epoch still holds (ADV-2026-12-05-02 item 2). Each read the other gate's items of Amendment 1 against the code, with (c) and (d): each stands.
  2. **The architect's N1** (ADV-2026-12-05-05 items 1 to 3): §8 item 10 does not reach §6 item 3's script checks, so no block-on-sight item was met. The worker's starts of the four scripts ran outside a shared hold, against ADV-2026-11-27-33 item 7, which puts the verify scripts in the suites' hold; the cause is in the brief, which called node scripts free. Times by the file system or the worker's own files:
     - t-37, the first batch, no exit code logged: t-37-verify-cites.log last written at 2026-12-05T01:55:36Z; t-37-verify-quotes.log last written at 2026-12-05T01:55:36Z; t-37-verify-test-claims.log last written at 2026-12-05T02:00:41Z; t-37-verify-mutation.log last written at 2026-12-05T02:00:41Z;
     - t-38, the four again with exit codes: t-38-done.txt last written at 2026-12-05T02:07:12Z (verify-cites, verify-test-claims and verify-mutation each exit 0; verify-quotes exit 124 at the bound, void);
     - t-39, 2026-12-05T02:07:32Z to 2026-12-05T02:07:57Z, exit 127, the background process the worker started by mistake and stopped, outside the brief (ADV-2026-12-05-04 item 6);
     - t-40, the diagnostic quotes run, 2026-12-05T02:08:04Z to 2026-12-05T02:14:35Z, exit 0, void (ADV-2026-12-05-04 item 1), the diagnostic under a longer bound, outside the brief (item 6).
     - The worker report's sentence that every run was inside a shared hold is not true of these. Whether another project's run was slowed is not known. No exception is granted.
  3. **The checks of §6 item 3 at the head, each with the tool's own last-change commit at the head** (round 15 (c); the reviewer's D1; ADV-2026-12-05-05 item 6): `verify-cites` at e0c84fe2566f6c21161dbe5f2bca2b4ff46bf7b9, `verify-test-claims` at 494cea7b88cd0f157cb9b74d5bbf0cee3ed605a2 and `verify-mutation` at 7d24ed155a120556d6e726eea68237409270d975, the worker's t-38 runs, each exit 0, the checks of record (ADV-2026-12-05-05 item 4); `verify-quotes` at e46167d52fee65ef2260e5a51e1856ac4946605c, the custodian's run in one shared hold, 2026-12-05T02:29:59Z to 2026-12-05T02:36:15Z (date -u), 376 seconds under the bound of 900, exit 0, at `ce66227d41d474c54d12d34fda97e5949e04bf75`: the worktree's reflog shows no move after that commit (2026-12-05T02:53:45+01:00). `verify:plan` and the scripts' `node --test` suite: Governance CI run 47462935181 on main at the base, success (ADV-2026-12-05-04 item 5); the head cannot differ for these two, as the branch changes two files under `frontends/` and no file that either reads.
  4. **§7 by its own command** (the architect's N2): the merge base read by `git merge-base origin/main` at the head is `2621c8d0f837aba109e98cc6f9c6465edcf9ebca`; 284 changed lines over 2 files, against 420.
  5. **CI at the head:** Product CI — shell, the push run 47466617768 and the pull_request run 47469705727, each success; the reviewer read 66 tests for the file in each, equal to its local run.
  6. **Next:** PR 391 out of draft, then the merge request; the merge is a merge commit.
- **Amendment 3** (the custodian, the closing records; references only, nothing above is edited).
  1. **Merged** by the advisor under the grant, at 2026-12-05T03:47:21Z by GitHub, merge commit `4b6da631c46c05d06e81698137d8d0c68ff40318` (two parents: main `c1d94380` and the branch head `ce66227d`), a merge commit, as the merge request asked. The verdict, MERGE, is filed as `state/consults/merge-checks/PR-391-ce66227d41d4.md`; it records `clearAll`'s doc keeping an older reference by line numbers, left as it is.
  2. **Main's runs at the merge commit,** as read at 2026-12-05T03:53:09Z: 4 runs, all completed with success (Exposure scan 47475167114; Ported notices 47475167131; Pages — plan, site, deploy 47475167057; Product CI — shell 47475167092). The advisor's next merge waits for these runs and for this records commit's runs.
  3. **The closing records,** by literal paths, as logged at 2026-12-05T03:49:11Z (date -u, the hold note): the worktrees D:/wt/tile and D:/wt/tile-p0, with the branch kept on the remote at its head; the read checkouts D:/wt/read-1205d and D:/wt/read-1205e; the data folders D:/wt-data/tile, D:/wt-data/tile-gate and D:/wt-data/tile-fg. No target folder was made for the piece.
  4. **The node is done,** with `{pr: 391}`.
