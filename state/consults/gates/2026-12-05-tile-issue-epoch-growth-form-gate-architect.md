*The architect's form gate for the PLAN node `tile-issue-epoch-growth`, attempt 1, on the full form `governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md` as committed at main `e92ea9f52bb1524d8d3f8a33b71b224bdb3f6137` (node:tile-issue-epoch-growth@form-gate-architect), read in a detached read checkout; the other form gate ran beside it, and neither saw the other. Its dispatch noted at 2026-12-05T00:40:33Z (the hold note). Filed by the custodian from the agent's final message, received before 2026-12-05T00:49:44Z (date -u, the hold note), with the harness's two-space indent removed (15405 bytes, sha256 e2d28d10dd7bd1156f9ffa5571c93b57bfe949992c4f6a067107e7b78f4da4b1); the agent wrote no record file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T00:40:27.429Z to 2026-12-05T00:48:54.866Z, 74 on claude-opus-5-5.*

---

VERDICT: PASS WITH NOTES — main @ e92ea9f52bb1524d8d3f8a33b71b224bdb3f6137 (detached checkout D:/wt/read-1205c), form `governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md`. The equivalence and the bound are sound, and every P0 and mutation prediction holds by reading. There are 7 Documentation findings, all words only. They are must-fix before the merge, best fixed before the build as one §10 amendment (text below).

Under governance/AUTONOMY.md §22: Correctness is closed, Evidence is closed, Documentation has 7 findings (D1 to D7), all must-fix before the merge. Nothing blocks.

## Check 1. The class
The class reading is correct. ADV-2026-12-04-41 item 9 (first sub-item, paraphrase) places the piece under ADV-2026-11-16-06 item 2 (a), concurrency and cancellation: the full form and both gates. §21a's "any property currently under test" also applies, because per-tile supersede is tested. No five-line form exists. Nothing in item 9 asks for a red-line decision.

## Check 2. Item 9, clause by clause
- **The writes.** I confirm twelve `set`s.
  - Ten have the plain statement form, at these places: the prune's `"queued"` and `"issuing"` branches; `clearAll`'s queue loop and `"issuing"` loop; `cancelTile`'s queued branch; `relinquishOutstanding`'s in-flight, queue and `"issuing"` loops; `drainQueueIfRoom`'s drop-at-drain branch; `cancelTileStream`.
  - The eleventh, in `stop`'s queue loop, uses `tileKeyToString(key)` (D6).
  - The twelfth is in `beginIssue`.
- **The comparisons.** I confirm four, all in `mintAndStart`: C1 in the `viewportQuery` catch, C2 before the attach, C3 in the `dataPlaneAttach` catch, C4 after the attach.
- **No removal.** Confirmed. A search of frontends/shell/src finds `issueEpoch` in this file only.
- **The hazard.** Answered. Issue numbers come from one counter that only goes up, so no number is ever given twice (true up to 2^53, which the form discloses). M5 and M8 test it.
- **Missing entry at each comparison.** Each case has a test and a recorded mutation: IE-1 to IE-4 with M1 to M4.
- **Today's ceiling.** Stated by reading in F6, and correct.
- **Runs.** No port run and no e2e suite. The focused vitest run is bounded at 10 minutes.

## Check 3. §0's facts
- F1, F3, F4, F6, F7, F8 and F9 are correct against the code. All seven test names exist. The constructors are found in the four files F7 lists. The `shell` job, Node 24, windows-2022 and `verify` match.
- F2 is correct in substance (D6).
- F5 is incomplete. After `stop`, a mint that is refused ends in C1's or C3's drop, or at the session-ended return; it is not abandoned at C2 or C4 (D6).
- F10 misses one site (D1).
- F11 carries a bare line number (D5). Also, `RESIDENCY-DEBT-1B.md` says "bump `issueEpoch`". That is acceptable only because the file is a historical preregistration.
- Every span marked verbatim is byte-equal to its source. I checked:
  - the F2 statement and the `stop` form;
  - C1 and C2;
  - §2 item 2's base block, equal once the 3-space list indentation is removed;
  - §2 item 3's line;
  - every sub-line fragment in §2 item 6;
  - F10's three kept phrases;
  - the elided `logMintAbandoned(` span.

## Check 4. §2's equivalence
The argument is sound. I checked every path that reads or writes the map:
- `onCameraChange`'s prune, including the drain nested inside it.
- `clearAll`, and `endSession` and `notifySessionEnded` through it.
- `cancelTile`, `relinquishOutstanding` (its in-flight loop finds no entry after the change), `stop`, `drainQueueIfRoom`, `cancelTileStream`, `setOverBudget` (through the drain) and the sink's `onTerminal` (through the drain and `endSession`).
- Every await in `mintAndStart`:
  - `viewportQuery` and `dataPlaneAttach`: every comparison comes after these.
  - The `skpCancel` awaits in the C2, C3 and C4 blocks: each comes after that block's release, and no comparison follows it.
- `stop` mid-mint: C1 and C3 still enter their blocks when the entry matches, and the release in each block handles it.

No path is missed. The guard in `releaseIssueEpoch` together with the unique numbers means a release can never change another issue's comparison.

## Check 5. §2's bound
The bound holds. Every path that takes a tile out of `"issuing"` removes its entry. I traced every exit of `mintAndStart` after its first await:
- the session-ended return: release (a);
- C1's block, on both the requeue path and the drop path: release (b);
- C2's block: release (c);
- C3's block: release (d);
- C4's block: release (e);
- the in-flight transition: release (f);
- the C1 and C3 exits that skip their blocks: these hold no entry of their own.

No exit keeps its own entry. Two edge cases leave a tile `"issuing"` with its entry, exactly as the base does, so the "size equals the `"issuing"` count" bound still holds:
- an exception thrown synchronously before the first await, from `traceViewportQuery` or `tileBbox`;
- the unreachable `frame === null` return.

Release (a) matters only on a stopped manager: there `clearAll` finds `tileState` already empty. The form says so correctly.

## Check 6. §2's new and changed text
- **§2 item 2's field doc and counter doc:** every clause is true. "At most `MAX_IN_FLIGHT_TILE_STREAMS` while not stopped" holds because entries equal the `"issuing"` tiles, and those are bounded by the `activeSlotCount` checks at both `beginIssue` callers.
- **§2 item 4's doc:** one clause is untrue (D3).
- **§2 item 6's words:** three replacements state that an epoch entry was deleted for a tile that holds none, a queued tile. This contradicts the form's own sentence in §2's bound paragraph that the deletes at the queued sites find no entry (D2).
- **One doc made untrue but not listed:** after the change, the `onTileDropped` option doc is no longer true at the moment of the call, because release (b) or (d) has already deleted the entry (D1).
- **Kept as true, and I agree:** "moved this tile's own epoch on", "claims a fresh epoch", "nothing had bumped its epoch", "epoch still current" (in the test file).

## Check 7. §4's tests and mutations, by reading
Every test sets up its case against the real manager.
- **The geometry.** ANCHOR gives baseSpan 200 and cell size 12.5 at medium. `cell(col)` covers the single cell "0:col". `away` covers the single cell "804:804", outside every `cell` membership.
- **`flushMicrotasks`** is a `setTimeout(0)`, so whole microtask chains complete, the requeue's re-issue included.
- **tsc.** `noUncheckedIndexedAccess` is off. TypeScript permits bracket access to a private member.

P0 predictions:
- At the base, IE-1 to IE-4 each fail only at their last assertion, which receives `true`.
- IE-5 passes at the base. The base numbers are 1 and then 3.
- IE-6 receives ten keys.
- IE-7 (a) receives 1.

Mutations:
- **M1:** the requeue is declined because the latest membership is `away`'s, so `onTileDropped` fires.
- **M2:** the attach is called.
- **M3:** `onTileDropped` fires.
- **M4:** `startStream` is called.
- **M5:** both issues get number 1, so A passes C2 and C4 and starts `sh_first`.
- **M6:** ten keys remain.
- **M7:** (a) has size 1.
- **M8:** A's release at C2 deletes B's entry, so `startStream` is called 0 times.
- **M9:** (a) still passes, because the requeue's `beginIssue` overwrites the entry; (b) has size 1.
- **M10:** (c) has size 1.
- **M11:** (d) has size 1.

Each fails where the form says. No test passes or fails for another reason. The new describe block is placed under the first describe's `beforeEach`, which resets the mocks. The `setUp` and `issuedKey` names shadow nothing in scope.

## Check 8. §1, §5, §7, §8 and §9
- **§1's claims:** within what the reading and the tests support. The 2^53 limit is disclosed.
- **Invalidators:** complete, except that I5 as written fires on the form's own test helper (D4).
- **§7 budget:** credible. I estimate about 75 to 85 product lines and about 190 to 200 test lines, against a ceiling of 420.
- **§8:** enforceable, except item 1's "sixth reader" (D4).
- **Run bounds:** the one-time tree setup in §6 (`npm ci` and `npm run build`) has no bound. I note this only; it is not a numbered finding, and the bound is the custodian's or the advisor's to set.

The posture in three sentences:
1. §2 as written leaves untouched the wire, every log line, every callback and when it fires, `LiveTicketSet`, the requeue's six conditions, the constants, the operands and `this.stopped` terms of C1 to C4, and every public member.
2. I found no change to any of these in §2's text.
3. At the form stage I can say there is none in the plan; confirming it on the diff is the build gates' job.

## Check 9. docs/01, docs/02, ADR-006, ADR-018
No breach.
- docs/01 principle 7: nothing new blocks or queues.
- docs/02: the change stays in one private field of one shell class, and no seam is crossed.
- ADR-006: no operation is added and no class changes.
- ADR-018: no cancel path changes, and the new text does not use "acknowledged".
- The caller rule: `releaseIssueEpoch` and `issueEpochCounter` are private and have a product caller, `mintAndStart` and `beginIssue`.

## Findings
Every finding below is Documentation and words only. None blocks. Each must be fixed before the merge, and I recommend doing so before the build, as the single §10 amendment below.

- **D1.** The `onTileDropped` option doc on `TileViewportStreamManagerOptions` ("only while the tile's epoch still matches") becomes untrue: releases (b) and (d) delete the entry before the call. F10 and §2 item 6 omit it.
- **D2.** Three of §2 item 6's replacements say an epoch entry was "deleted" for a queued tile, which has none: the keep-set's `(epoch entry deleted,`, `drainQueueIfRoom`'s doc (both phrases), and test 8b's comment.
- **D3.** §2 item 4's doc and §2's mechanism (third bullet) say `releaseIssueEpoch` is called "at each exit after its first await". The C1 and C3 exits that skip their blocks call nothing.
- **D4.** As written, I5, §8 item 1 and §6 item 2 would treat the test file's `epochs` helper (`manager["issueEpoch"]`) as a sixth reader, which would stop the work spuriously.
- **D5.** F11 cites "line 194 of `KNOWN-LIMITATIONS.md`" as a bare line with no pin. That line is a source comment, not an item.
- **D6.** F2's "Eleven are the statement" is wrong for `stop`'s form. F5 names only C2 and C4 for mints that end after `stop`.
- **D7.** The other §2 item 6 replacements are true as drafted and need no change. I checked the `"issuing"` branch, `clearAll`'s doc, the requeue comment, the `liveTickets` doc and `epoch-cleared`.

The wording rule: all of these words are the drafter's, not the human's. The worker applies them with no re-gate, and the PR body lists them. None is red-line text.

### Amendment text for §10 (append whole; the custodian records its class)

Amendment 1. Made before any outcome has been seen, on the architect's form gate, attempt 1. Words only: no test, assertion, mutation, prediction or code line changes.
1. §2 item 6, the keep-set paragraph: `(epoch bumped,` becomes `(no epoch entry left,`, replacing `(epoch entry deleted,`.
2. §2 item 6, `drainQueueIfRoom`'s doc: `DROPPED here -- epoch bumped and routed` becomes `DROPPED here -- left with no epoch entry and routed`; `bumps the epoch a second time` becomes `deletes an epoch entry that is not there`.
3. §2 item 6, test 8b: `(its epoch was bumped and its tracking` becomes `(its epoch entry absent and its tracking`.
4. §2 item 6 gains: the `onTileDropped` doc in `TileViewportStreamManagerOptions`, where `only while the tile's epoch still matches and the manager is not stopped.` becomes `only when the tile's issue was still current at its comparison and the manager is not stopped.` §2 item 7's regions gain that doc, and F10 counts eight product sites.
5. In §2 item 4's doc, `called` and `by \`mintAndStart\` at each exit after its first await, once its issue makes no further` and `comparison.` become `called by \`mintAndStart\` once its issue makes no further comparison: in the session-ended return, inside each of the four comparisons' blocks, and before the in-flight transition. An exit that skips the requeue-or-drop block of the \`viewportQuery\` or \`dataPlaneAttach\` catch calls nothing: its entry already holds another number or none.` §2's mechanism, third bullet, reads the same.
6. I5 and §8 item 1 read "a product reader, in `tileViewportStreamManager.ts`". §6 item 2's search also finds the test file's `epochs` helper and the `issueEpochCounter` lines; neither is a reader under I5.
7. F11: `line 194 of` is deleted, and the citation reads "a source-comment hit for `tile's epoch`, cited by search only".
8. F2 reads "Ten are the statement …; the eleventh, in `stop`, has the form …". F5's last clause reads "whose mints end at C2 or C4 on `this.stopped`, in C1's or C3's drop on a refusal, or at the session-ended return".

Each clause checked against the code:
- Item 1: after the prune's and the drain's drops, no entry remains, whether it was deleted or never existed.
- Item 2: the drain-dropped tile is queued, and the delete finds nothing. `Map.delete` on an absent key is a no-op.
- Item 3: same as item 2.
- Item 4: `drainQueueIfRoom()` comes before `onTileDropped` in both blocks. The blocks are gated by `=== epoch`, and the call by `if (!this.stopped)`.
- Item 5: all six release sites are named. The C1 and C3 blocks are skipped exactly when the entry is not this issue's number.

None needs the advisor's ruling.

## Files read (under D:/wt/read-1205c)
- **Whole:**
  - governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md
  - frontends/shell/src/streaming/tileViewportStreamManager.ts
  - frontends/shell/src/canvas/tileGridConstants.ts
  - frontends/shell/vitest.config.ts
  - state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-41-….md
- **In part:**
  - frontends/shell/src/streaming/tileViewportStreamManager.test.ts: the mocks, `flushMicrotasks`, `makeManager`, `ANCHOR`, `beforeEach`, the planning test, "both epoch-abandon branches…" through the end of the first describe (the onTileDropped TM-D1 to TM-D4 tests and tests 5, 8a and 8b), the names of the F7 tests, and the epoch and bump matches.
  - frontends/shell/src/canvas/tileGrid.ts: `deriveTileGridFrame` through `coverMembershipFor`.
  - state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-….md: items 1 (e) to 8.
  - governance/AUTONOMY.md: §21 and §21a, and the start of §21b.
  - docs/01_Principles.md: the principles and the derived rules.
  - docs/02_Architecture.md: a search for "shell".
  - docs/adr/ADR-006-lineage-undo-side-effects.md: its headings.
  - docs/adr/ADR-018-what-cancellation-acknowledged-means.md: its Decision.
  - frontends/shell/RESIDENCY-DEBT-1B.md: the first 60 lines.
  - KNOWN-LIMITATIONS.md: by search.
  - frontends/shell/package.json: its scripts.
  - .github/workflows/product-ci-shell.yml: by search, plus the `shell` job's header.
  - frontends/shell/tsconfig.json: by search.
- **By search only:** frontends/shell/src/App.tsx (the NoticesPanel import), the existence of governance/forms/frontends/APP-KEY-REMOUNT-UNIT-TEST-PREREGISTRATION.md, and `new TileViewportStreamManager` across src.
- **Not read:** docs/README.md's index.

REPORT PATH: state/consults/gates/2026-12-05-tile-issue-epoch-growth-form-gate-architect.md

No call was refused.
