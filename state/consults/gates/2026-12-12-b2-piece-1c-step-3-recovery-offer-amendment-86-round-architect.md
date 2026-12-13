# PR 370 (b2-piece-1c-step-3-recovery-offer): the architect's read of Amendment 86's round at 771bc279, PASS WITH NOTES

*Filed by the custodian. The report of the architect (Opus), the read of PR 370's Amendment 86 round alone at 771bc279 (ADV-2026-12-12-11 item 7); by the facts script its first call was at 2026-12-12T08:28:21.513Z and its last at 2026-12-12T08:34:54.882Z, on claude-opus-5-5 alone, its calls Read 40, Grep 36, SubagentHandback 1. Received before 2026-12-12T08:35:35Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14305 bytes, sha256 86dba132cda475f52f4d104e52f7d0456b599a6c2dda51b63d57da900f374630). Nothing is changed. Gate-log row 1094.*

---

AMENDMENT 86 ROUND AT 771bc2791d95d81fea1895df8da452a4fa964335, ARCHITECT: PASS WITH NOTES; a reopen reaches the tile site with a frame: no; the issued point is the kernel's admission: yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 4, of which before the merge: 1 (cut/b2-piece-1c-step-3-recovery-offer @ 771bc2791d95d81fea1895df8da452a4fa964335)

There is no Correctness or Evidence finding that blocks. One Documentation finding must be fixed before the merge: F1, a code comment that is not the human's wording. My replacement words for it are below, so the worker can apply them with no re-gate. One "no" goes to the advisor: row C5, in F4.

**1. Can a reopen reach the tile site with a frame?**
- **With a marked filter and a frame: no.**
  - `handleReopened` calls `handleAdmitted`, which dispatches `resource.admitted`.
  - The `[admitted]` effect then stops the old session and runs `startCandidateArmSession`. That builds a new `TileViewportStreamManager` with no frame (`candidateArmSession.ts`, the `manager` constant).
  - The frame has one setter: `establishFrameFromExtent` calls `manager.establishGridFrame`. Only the untiled sink's `onTerminal` in `issueUntiledQuery` reaches it, and only for a look of the current generation, which needs a look that was issued.
  - Every untiled look in a reopened session goes through App's `reissue` wrapper, and each issued look ends the reopen's mark first:
    - The first look, the Colour by refill, and `applyFilter`'s recovery re-issue all carry `activeFilterRef.current`, which is the marked object. The wrapper's `.then` calls `endMarkIssued`.
    - An issued Apply, Clear or card change commits: `applyFilter`, then `commitActiveFilter`, then `commitFilterChange`, then `writeMark(null)`.
    - A Recover on the project's record replaces the mark with a "recovery" one. That is this piece's arm, and H covers it.
  - The `.then` is a microtask. The look's terminal arrives later, on a data-plane event.
  - If a reopen returned the same dataset handle, the old session (which has a frame) could still deliver tiles until its cleanup. But those tiles carry the old filter objects. The reopen's mark is a fresh object (`reopened.workspace.filter` or `combineClauses`), so the `===` test ends nothing.
- **If yes, would the fix at H cover it?** The question does not arise. The hook sits on every candidate session, however its open came about, and its only tests are the dataset and object identity. So H would cover such a case too.
- **Is row C5 still true of main after this piece? No.** This goes to the advisor.
  - Its premise ("A frame follows an issued first look, which has already cleared the mark") still holds for a reopen's own mark.
  - Its decision ("not hooked: this site never carries a marked filter") is false on both halves: the site is now hooked through `onTileRequestIssued`, and it carries a Recover's mark on a project's record.
  - For the same reason, §2.5's closing "Nothing else clears it" and C6's "not hooked, as C5" are stale.
  - ADV-2026-12-12-11 item 4 and Amendment 86 item 2 already rule that the form is not amended, and they name what is hooked. On a pin-against-tree reading, the tree is authoritative. See F4.

**2. The issued point.**
- **Is the seam's point the kernel's admission? Yes.**
  - The manager passes `onBatch` and `onTerminal` only for a stream that `mintAndStart` started. To get there, `viewportQuery` must have returned a ticket (the admission; the control plane mints the ticket under ADR-019, as docs/02's ADR list summarises it), both epoch checks must have passed, and `liveTickets.admit` and `startStream` must have run.
  - A refused mint (the `catch`, including `engine.connections_exhausted`), a planned tile and a queued tile never reach `startStream`.
  - So every report follows an admission. It never comes before one.
- **Does seeing admission at the first batch or terminal change the rule? It only delays its effect, with one narrowing.**
  - The narrowing: a stream the client starts and then cancels before its first batch or terminal is never reported. The cancel can come from `cancelTileStream` (the view leaves the tile), `relinquishOutstanding` (Cancel), `clearAll` (a reissue) or `stop`. The sink's `onTerminal` drops such a stream's terminal through `selfCancelledHandles`.
  - Nothing of such a request is drawn. The report comes before `ingestAndMaybeEstablishFrame` in `onBatch`, so no batch can draw without first ending the mark. The line therefore stays true.
  - The untiled site already ends nothing for a ticket it abandons before the stream starts (`superseded`, `stopped`, `session-ended`). The only difference is a stream that started and was then cancelled before its first byte. That needs timing inside one request round trip. See F1.
- **Is `currentFilter` the filter that request carried, at every terminal that can still arrive? Yes.**
  - `currentFilter` is written only in `reissueUnrestricted`. The same synchronous turn calls `manager.clearAll()`, which marks every in-flight stream self-cancelled and deletes the mid-mint epochs. Those mints are then abandoned at `mintAndStart`'s epoch checks.
  - `clearAll` also empties the queue. A requeue in `mintAndStart`'s `catch` needs its epoch, which `clearAll` deleted. So no tile can be minted between a reissue and the next `onCameraChange`.
  - That next `onCameraChange` sets the manager's filter from the session's `currentFilter`, which is its only caller's argument.
  - The mint captures `this.currentFilter` before its first await.
  - So every terminal that is passed on belongs to a stream minted under the present `currentFilter`, and it is the same object.
  - The `source_changed` terminal is passed on after `endSession`'s `clearAll`, with its own filter.

**3. The bounds.**
- **Amendment 86 item 3 is kept.** No request, timing or filter changes.
  - The round adds two synchronous calls, before ingest and before the end count.
  - App's callback writes only `notAppliedMarkRef` and the `notAppliedMark` state. A Grep finds them read only by `endMarkIssued` and by the panel's `notAppliedToMap` and `notAppliedOrigin`. No issue site reads them.
  - The cost is one closure call and one reference comparison per batch. There is no docs/08 risk and no performance claim.
  - The changes to the WorkingCanvas mock are in the test file only.
- **The seam is allowed.**
  - Both files are in `frontends`, which docs/02's module map lists as "Clients only — no logic". The mark is App UI state, with no workspace step: ADR-006 class 1, unchanged.
  - The callback carries a `Filter` and no tile key. That fits ADR-028's rule that tile keys never cross a boundary, which I found by Grep and did not read in full.
  - The session states a fact (a request was issued, with its filter). App, which owns the mark, states the consequence. This is the round-7 rule on operator-visible text.
  - `onTileRequestIssued` has its product caller: App's candidate branch.
  - T5 is the end-to-end proof from the real shape: the real App, real session and real `TileViewportStreamManager`, with only the kernel and transport boundary mocked.

**4. Posture at H** (ADV-2026-11-29-06), against C1, where all three were "changes nothing" (row 1092, and the Amendment 85 round).
- **docs/09: changes nothing.** The round adds no grant, socket, credential, log line, log path or stored data.
- **ADR-019 and ADR-020: change nothing.** Ticket minting, `dataPlaneAttach`, origin admission and the data plane are untouched. The session only reads the sink callbacks it already had. `dataPlaneClient` and `adapterWs` are mocked in the test alone.
- **The page's calls to the host: change nothing.** There is no new `invoke` and no new command. The piece's three commands are as at C1. F2 changes only a doc comment's count. I did not check "eleven" against the registry: it is a words commit with no re-gate.

**5. Findings.**
- **F1.** Place: `App.tsx`, the comment above `onTileRequestIssued` in the `[admitted]` effect's candidate branch.
  - Class: Documentation. It does not block. Words only. Not the human's wording, so the worker applies these words with no re-gate and the PR body lists them.
  - "A tile request the kernel admitted ends the mark" is too broad. A stream that was admitted and then cancelled or abandoned by the client before its first batch or terminal ends nothing.
  - The case needs timing inside one request round trip, so it does not block. It is named in the new words.
  - Replacement words, verbatim:
    `// A tile request the kernel admitted ends the mark of the filter it carried, once the session sees that request's first batch or its terminal, as `reissue` below does for an untiled one at its issued outcome (same guard as the callbacks above). Not covered, AUTONOMY section 31 (timing inside one request round trip): a tile request the session cancels or abandons before its first batch or terminal (the view leaves the tile, Cancel, a reissue) ends nothing.`
  - Each clause checked against the code:
    - "ends the mark of the filter it carried": `onBatch` passes the mint-time `filter`, `onTerminal` passes `currentFilter` (the same object, item 2), and `endMarkIssued` tests `===` and the dataset.
    - "once the session sees … first batch or its terminal": the two added calls. Later calls are no-ops because the mark is already null.
    - "as `reissue` … at its issued outcome": the wrapper's `.then` checks `outcome.kind === "issued"`.
    - "same guard": `admitted.dataset === admittedDatasetRef.current`.
    - "Not covered": `cancelTileStream`, `relinquishOutstanding` and `clearAll` mark the handle self-cancelled and its terminal is dropped. Batches are dropped by the `inFlightStreams` check. The abandoned branches of `mintAndStart` start no stream.
- **F2.** Place: `candidateArmSession.ts`, the `onTerminal` report `deps.onTileRequestIssued?.(currentFilter)`.
  - Class: Evidence. It does not block. Not words only. Not before the merge.
  - No test covers this arm. T5 drives `onBatch` only, T6 has no stream, and T7 uses the stand-in. So removing this line alone would leave T5 to T7 green. I reasoned this and did not run it.
  - Ordinary use reaches it: a tile with no rows under a recovered filter ends only on its terminal.
  - It is correct by reading (item 2). Amendment 86 item 5 asks for no such test, and T5 already proves the seam. A T5 variant whose tile ends without a batch would prove it; whether to add one is the advisor's call.
- **F3.** Place: `App.recover.test.tsx`, T7.
  - Class: Evidence. It does not block. Not words only. Not before the merge.
  - T7 calls `first.onTileRequestIssued?.(…)` through a test-local `Seam` cast from `mocks.deps: unknown[]`. If the dependency were renamed on both product sides, both of T7's "ends nothing" cases would pass without testing anything.
  - Mutation 3, as the worker reports it, proves the test at H.
  - A hardening, not required: type `mocks.deps` as `Parameters<typeof startCandidateArmSession>[0][]` and call through a non-null assertion.
- **F4.** Place: the reopen line's form, §2.4 rows C5 and C6, and §2.5's "Nothing else clears it".
  - Class: Documentation. It does not block. Words only. It goes to the advisor.
  - These are stale against main after this piece (item 1).
  - ADV-2026-12-12-11 item 4 already rules that the form is not amended, and Amendment 86 item 2 names the row. So I do not count it as before the merge unless the advisor rules otherwise.

Also checked:
- Amendment 86's verbatim spans: both row C5 spans match `reopen-form.md` §2.4 byte for byte, and "an issued map request that carries that filter" occurs in `form.md`.
- Class 8: by my count of `round.diff`, the product lines are about 18 (`candidateArmSession.ts` 8, `App.tsx` 8, `surfaceRegistry.ts` 2) and the test lines 160. Both are inside item 7's ranges. The worker gives 474 and 829, and the reviewer records the form's own count.
- Class 9 order (the amendment on main before T): not checked by git. I had no git access.

**Files read:**
- `D:/wt-data/recov-g86-1212/ref/`:
  - whole: SIZES.txt, amendment-86.md, ruling-11.md, round.diff, addendum.md, worker-2.md;
  - `reopen-form.md`: §2.4 and §2.5, and the invalidators and falsification part;
  - `form.md`: one Grep count.
- `h-App.tsx`:
  - the mark's state, `writeMark` and `endMarkIssued`, and the `activeFilterRef` comment block;
  - `commitFilterChange` and `commitActiveFilter`;
  - `handleAdmitted`, `handleReopened` and `handleRecovered`;
  - `applyFilter`;
  - the candidate branch of the `[admitted]` effect, from the session construction to its cleanup, and the baseline effect's tail;
  - Greps for the mark, `issueQueryRef`, `reissueUnrestricted` and `establishGridFrame`.
- `h-candidateArmSession.ts`:
  - `establishFrameFromExtent`, `cancelUntiledStream` and `issueUntiledQuery` whole;
  - `handleViewportChange` up to the plan;
  - the returned object's `reissueUnrestricted`, `stop` and `relinquishFill`;
  - Greps for `currentFilter`, frame setters and `firstLookFailureStanding`.
- `h-tileViewportStreamManager.ts`:
  - `onCameraChange`, `clearAll`, `endSession`, `notifySessionEnded`, `cancelTile`, `relinquishOutstanding`, `stop`, `beginIssue`, `drainQueueIfRoom`, `mintAndStart` and `cancelTileStream`.
- `h-App.recover.test.tsx`: read through `round.diff` (its whole change).
- `D:/wt/recov`:
  - `docs/README.md`, by Grep for 09, ADR-019 and ADR-020;
  - `docs/02_Architecture.md`, by Grep for headings and `frontends`;
  - `docs/adr/ADR-028*`, by Grep for "never cross".

**Paths needed and not given:** none were needed. The kernel's `open_project` would say whether a reopen can return the same dataset handle. I did not look for it: item 1's answer holds either way, by object identity.

**Departures from the brief:**
- The first line also names the branch and the commit, as Round 25 item 2 requires.
- I did not read adv-11-28.md, narrow-read.md, worker-1-stopped.md, or `surfaceRegistry.ts`.
- I did not recompute the hashes in SIZES.txt, because I have no hashing tool.
- I used no Glob.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-architect.md

No call was refused.
