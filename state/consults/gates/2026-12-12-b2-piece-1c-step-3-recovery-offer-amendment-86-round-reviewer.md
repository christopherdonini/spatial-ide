# PR 370 (b2-piece-1c-step-3-recovery-offer): the reviewer's read of Amendment 86's round at 771bc279, FAIL

*Filed by the custodian. The report of the reviewer (Opus), the read of PR 370's Amendment 86 round alone at 771bc279 (ADV-2026-12-12-11 item 7); by the facts script its first call was at 2026-12-12T08:28:21.508Z and its last at 2026-12-12T08:36:00.538Z, on claude-opus-5-5 alone, its calls Bash 78, SubagentHandback 1; the 39 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T08:36:55Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (18204 bytes, sha256 4fb1f1d637f9c4de8e9945bf4cb2fd5ebfd51559d023e588184b9f2d0b46b727). Nothing is changed. Its E1, and its D1 beside the architect's F1 (two gates' words for one comment), go to the advisor with the architect's F2 to F4. Gate-log row 1095.*

---

AMENDMENT 86 ROUND AT 771bc279, REVIEWER: FAIL; F1 closed yes; ADV-2026-12-11-28 item 5: yes (a tile request still goes out under the refused filter, which ruling 11 item 3 keeps; the mark now ends at that request's first batch or terminal, before any batch reaches the canvas); posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings 2, of which before the merge 2

Reviewed: cut/b2-piece-1c-step-3-recovery-offer @ 771bc2791d95d81fea1895df8da452a4fa964335

The FAIL rests on one finding, E1 (Evidence). The round added a call in the session's tile `onTerminal`. It ends the mark with a filter the session infers, and no test exercises it. F1 itself is closed in the code, and T5 and the mutations prove the batch path.

Entry checks: HEAD, porcelain and ls-remote printed H, empty and H (n-15 at the end; the same at the start). SIZES matched for all 14 files, rc=0 (n-01).

## 1. F1 at H

**The two tests.** The new App callback is `onTileRequestIssued: (filter) => { if (admitted.dataset === admittedDatasetRef.current) endMarkIssued(filter, admitted.dataset); }`. It is the same guard and the same call as `reissue`:
- `endMarkIssued` tests that the filter is the marked object (`===`) and that the dataset is the mark's;
- the guard tests that the dataset is the admitted one.

There are exactly three callers of `endMarkIssued` at H: `reissue`, the baseline's `issueViewportQuery` and `onTileRequestIssued`.

**The seam's point.** The seam is the manager's `onBatch` and `onTerminal` in `startCandidateArmSession`. A batch or a terminal exists only for a stream that `mintAndStart` started. That happens after `viewportQuery` returned a ticket (the kernel admitted it) and after `dataPlaneAttach` succeeded.
- **Refused tiles:** a refused mint goes to `logMintRefused` and then the requeue or `onTileDropped`, with no sink. So a refused tile ends nothing.
- **Planned and queued tiles:** these have no sink either, so they end nothing. My run of mutation 2 shows it (below).
- **Cancelled streams:** a cancelled stream's terminal is swallowed through `selfCancelledHandles`, and its late batches fail the `inFlightStreams` check.
- **Ordering:** `onBatch` calls the seam before `ingestAndMaybeEstablishFrame`, so the mark ends before any batch under F reaches the canvas.

The point is later than the untiled site's "issued" (ticket, attach and `startStream`). See the first worker's first note below.

**Once per generation, with the carried filter.**
- A batch carries its stream's own mint-time filter, `const filter = this.currentFilter` in `mintAndStart`.
- A terminal carries the session's `currentFilter`. By reading, that equals the stream's own filter:
  - `currentFilter` is assigned only in `reissueUnrestricted`, after its `sessionEnded` return;
  - `reissueUnrestricted` always runs `manager.clearAll()`. That self-cancels every in-flight stream, empties the queue and deletes the epochs of mints still in progress. `issueEpochCounter` is never reset, so those mints abandon their tickets and no requeue happens;
  - the manager's own `currentFilter` changes only in `onCameraChange`, whose one caller (`handleViewportChange`) passes the session's `currentFilter`.
- So every terminal that reaches `onTerminal` comes from a stream minted under the session's current `currentFilter`.
- Every admitted stream that is not cancelled delivers a batch or a terminal. So the session tells App at least once for each admitted, uncancelled tile in a generation.

**The first worker's three notes:**
- **(1) Admission is seen at the first batch or terminal, not at the ticket.** Not a finding of Correctness. The difference is a tile that is admitted and then cancelled before it delivers anything (an ordinary quick pan). Such a tile ends nothing, but it also draws nothing, so the line stays true. The point is late, never early. Item 3's "issued" holds in the direction that bears on the line. One comment states the point too broadly: that is D1.
- **(2) `onTerminal` reports `currentFilter`.** Not a Correctness finding. The invariant holds by the reading above, and the session's doc states it truly.
- **(3) No test or mutation covers the `onTerminal` call.** A finding: E1, Evidence, blocking.
  - The only terminal any test sends is `sh_1`'s, which is the untiled look's own sink (`openWithFrame`). T5 delivers a batch only; T6 has no stream; T7 calls `deps` directly.
  - `onTileRequestIssued` appears in no other test file (my grep of `frontends/shell/src`).
  - The case is reachable in ordinary use. A recovered filter that matches no rows in the view gives tile streams that complete with no batch (entry 84's zero-row terminal). There only this call ends "Recovered, not applied to the map", while the map in fact shows that filter's empty result.

**F1 is closed.** An issued tile request that carries the marked filter ends the mark before any of its rows are drawn. T5 proves this, and mutations 1 and 2 are each red at their expected assertion (my run of mutation 2 below; the worker's w-26 and w-27). E1 is the proof of the terminal half, not a reopening of F1.

## 2. The question of ADV-2026-12-11-28 item 5, at H

**Yes, a later tile request is still issued under the refused filter.**
- `reissueUnrestricted` still sets `currentFilter` before the untiled request, and a refusal does not undo it.
- `clearAll` keeps the frame.
- `handleViewportChange` calls `manager.onCameraChange(bbox, currentFilter)`, and `mintAndStart` mints with it.
- Ruling 11 item 3 keeps exactly this.

**The mark still stands at the moment of issue.** The mark now ends at that request's first batch or its terminal, through `onTileRequestIssued`.
- In between, nothing of the filter is drawn.
- A tile cancelled before either point ends nothing and draws nothing.
- No batch under the refused filter reaches the canvas while the mark stands.

I do not count this yes as a finding: ruling 11 decided it.

## 3. Nothing else changes (n-07, n-08)

- **The diff:** `git diff C1 H` is byte-identical to round.diff (cmp rc=0). It touches 4 files: App.recover.test.tsx, App.tsx, surfaceRegistry.ts and candidateArmSession.ts.
- **Non-comment product lines:** only the App callback (three lines), the optional dep's type, and the two `deps.onTileRequestIssued?.(...)` calls.
- **What the mark feeds:** its ref is read only by `endMarkIssued`, and its state only by the panel props (`notAppliedToMap`, `notAppliedOrigin`). So no request, timing or filter decision depends on the new calls.
- **Which requests go out, when and under which filter:** unchanged.
- **The three lines:** "Recovered, not applied to the map:", the reopen's "Saved with the project, not applied to the map:" and "Applied:" are all in `frontends/shell/src/filter/FilterPanel.tsx`. That file's blob is d6270433 at both C1 and H, so all three are byte for byte the same.

## 4. The tests

- **At H:** App.recover.test.tsx gave 13 passed of 13, rc=0 (n-02; hold m-01).
- **Mutation 2,** the report moved from the issue to the plan (n-04 applied, diff in n-05):
  - the two seam calls were removed and one was added inside `handleViewportChange`'s `outcome.issued` loop;
  - result: 1 failed, 12 passed, rc=1 (n-06; hold m-02). The failure is `tile_requests_that_are_all_refused_leave_the_not_applied_line_standing` at the assertion "no tile was issued: the line stands" (expected [] to deeply equal [ Array(1) ]), test file line 504. That is item 5's expected failure, "the line is gone";
  - undone by `git show H:<path> >`, rc=0, and the porcelain is empty.
- **The worker's run at T** (w-23-at-T.log): 1 failed, 12 passed, rc=1.
  - T5 is red at line 493, "the issued tile request ends the not-applied line", with the received line "Recovered, not applied to the map: zone = 'a'". So its setup assertions (the line after the refusal; the tile query under the filter) passed. This is as predicted.
  - T6 and T7 are among the 12 passed, as predicted.
- **Each test asserts what item 5 describes:**
  - T5: an open with a frame (asserted), the recovered filter refused with `engine.connections_exhausted`, a camera change whose tile request carries the filter (asserted), and that tile's batch. Then no not-applied line, and "Applied: zone = 'a'".
  - T6: the same with every tile refused. The tile queries are more than 0, the line stands, and there is no Applied line.
  - T7 (a): an equal-valued other filter object ends nothing.
  - T7 (b): the first open's session reports the second open's marked object (the stand-in records App's `activeFilterRef.current`, which is the mark's own object) for a dataset no longer admitted, and it ends nothing.
  - For T5 an issued request means a delivered batch, which matches the seam.

## 5. The comments, clause by clause, against H

- **The mark's `useState` doc in App.tsx:** "until a map request carrying it is issued (an untiled request's outcome, or a tile request the candidate session reports, `endMarkIssued`), a filter change commits or another open is admitted". True.
- **The `endMarkIssued` doc:**
  - "Its callers are the untiled requests' outcomes (`reissue`, the baseline's `issueViewportQuery`) and … `onTileRequestIssued`" is true. The three callers are exactly these, and `issueViewportQuery` sits after the candidate branch's `return`, so it is the baseline's.
  - The `===` and dataset clauses are true.
- **The App comment above `onTileRequestIssued`:**
  - "A tile request the kernel admitted ends the mark" is untrue for an admitted tile cancelled before its first batch or terminal. That case is reachable in ordinary use (a quick pan): see D1.
  - "as `reissue` below does for an untiled one" is true.
  - "(same guard as the callbacks above)" is true: the same `admitted.dataset` against `admittedDatasetRef.current` test.
- **The `CandidateArmSessionDeps.onTileRequestIssued` doc:**
  - "the kernel admitted it" is true as an implication: a batch or a terminal needs a granted ticket.
  - "(a request that is only planned, queued or refused delivers neither)" is true.
  - "called for each batch and each terminal" is true of each batch and terminal the manager passes on.
  - "the batch's own" is true.
  - "for a terminal, `currentFilter`, which is that of every stream that can still reach one (`reissueUnrestricted` sets it and cancels the earlier streams, whose terminals are not passed on)" is true, by the reading in answer 1.
  - "Subscribed by `App.tsx` …" is true.
  - "Optional, so every pre-existing … call site … unchanged" is true: the call is `?.()`, and App is the only caller that passes it.
- **Stale comments:** no comment in the changed places says the tile site is not hooked or that only an untiled outcome ends the mark (grep).
- **Other mark docs:** `handleRecovered`'s and `handleReopened`'s docs say "a map request carrying that filter is issued". Both are now true of the tiles too.

## 6. F2 (n-09, n-10, n-11)

My script took Old and New from narrow-read.md's single Old and New fences.
- Old: 1 at C1, 0 at H. New: 0 at C1, 1 at H.
- H's surfaceRegistry.ts is exactly C1's with that one replacement: 24696 B to 24697 B.

## 7. The rebuild (n-03)

- T differs from refs/keep/r86-stop-t by the one line `mocks.requests.at(-1)!` becoming `mocks.requests.at(-1)! as Filter`. Both have parent C1.
- At H1, App.tsx (2dce165d) and candidateArmSession.ts (fc4a3de1) equal refs/keep/r86-stop-h1's blobs, and they are unchanged at H.
- T to H1 touches only those two files. H1 to H touches only surfaceRegistry.ts.

**The second worker's departures:**
- **It did not read ruling-11.md.** Not a finding. Its product bytes are the first worker's, byte for byte, and that worker read the ruling. Its tests are the kept T plus one typed line. Amendment 86 carries the ruling's substance.
- **It inferred verify-quotes' exit code from the PASS line.** Not a finding of this round's code. It is a record claim, disclosed in its own first line ("see caveat"). The summary "verify 3 of 3 exit 0" should be read as 2 read and 1 inferred. The custodian's own run, or CI at H, settles it.

## 8. Counts (n-12, n-13, n-14)

From `git diff --numstat f2156722...<rev>`, insertions plus deletions.

| Group | At C1 | At H | Range |
|---|---|---|---|
| Shell product: §2.11's list, plus FilterPanel.tsx (Amendment 85) and candidateArmSession.ts (Amendment 86) | 458 | 474 | 469 to 496 |
| Shell tests: §2.11's list | 710 | 829 | 790 to 885 |

- Both counts at H are within range.
- **Product by file at H:** RecoveryOffer 250, App 92, client 24, types 59, surfaceRegistry 15, formatRefusal 8, FilterPanel 18, candidateArmSession 8. §2.11's own six files alone sum to 448.
- **The round's product change is +16 against an estimate of +22.** F2 counts 2 by numstat, where the estimate gave 0 for "one line for one". It is within the range; this is a note, not a finding.
- **Tests by file at H:** RecoveryOffer.test 276, App.recover.test 533, client.test 10, surfaceCompleteness.test 10.
- **The whole, by `--shortstat`:** at C1, 51 files, 6,078 insertions and 233 deletions. At H, 52 files, 6,211 insertions and 235 deletions (6,446 lines). The one added file is candidateArmSession.ts, as declared.

## 9. Posture at H

- **(a) docs/09: changes nothing.** There is no capability, socket, grant, credential, telemetry or stored-data change. The change is two TS callbacks into React state.
- **(b) ADR-019 and ADR-020: change nothing.** No request, predicate, data-plane path or admission route changes (answer 3). The calls only observe the existing batch and terminal callbacks.
- **(c) The page's calls to the host: change nothing.** No `invoke` or command is added or changed. The new callback calls only `endMarkIssued`.

## Findings

**E1**
- **Place:** `frontends/shell/src/residency/candidateArmSession.ts`, `startCandidateArmSession`, the manager's `onTerminal` and its call `deps.onTileRequestIssued?.(currentFilter)`; and `frontends/shell/src/App.recover.test.tsx`.
- **Class:** Evidence.
- **What goes wrong:**
  - No test or mutation exercises the terminal half of the seam. That is also the half whose filter is inferred.
  - By reading, removing the call, or passing a filter other than the request's, leaves all 13 tests green. I did not run that mutation; it is outside the brief.
  - The half is reachable in ordinary use: a recovered filter that matches no rows in the view after the refused look gives tile streams that complete with no batch. There only this call ends the line and shows "Applied:".
- **Blocks:** yes.
- **Fix:** a test only, with no product change. Beside T5, with the same arrangement, the tile stream sends `onTerminal({ kind: "Completed", detail: "" })` with no batch. Assert no "Recovered, not applied to the map:" line, and "Applied: zone = 'a'".
  - Mutation: the terminal call removed. Expected failure: the line still stands.
  - Declaring it is the custodian's and the advisor's (Amendment 86 item 5 fixes the tests at three).

**D1**
- **Place:** `frontends/shell/src/App.tsx`, the `[admitted]` effect's candidate-session construction, the comment above `onTileRequestIssued`.
- **Class:** Documentation.
- **What goes wrong:** it says an admitted tile request ends the mark, but one cancelled before its first batch or terminal ends nothing.
- **Blocks:** no. It must be fixed before the merge.
- **Whose wording:** not the human's (a code comment). The worker applies it with no re-gate, and the PR body lists it.
- **Old and New:** the Old occurs once at H and the New not at all (n-16).

Old:
````text
        // A tile request the kernel admitted ends the mark of the filter it carried, as `reissue` below does for an untiled one (same guard as the callbacks above).
````
New:
````text
        // A tile request the kernel admitted ends the mark of the filter it carried when the session reports it (its stream's first batch or its terminal; one cancelled before either ends nothing), as `reissue` below does for an untiled one (same guard as the callbacks above).
````

**Clause check of the New:**
- "when the session reports it (its stream's first batch or its terminal" matches the `onBatch` and `onTerminal` calls.
- "one cancelled before either ends nothing" matches `cancelTileStream`, which adds the handle to `selfCancelledHandles`; the sink's `onTerminal` then returns before `opts.onTerminal`, and late batches fail the `inFlightStreams` check.
- The remaining clauses are unchanged and true (answer 5).

**Notes, not findings:**
- After a refused Recover, the viewport-refusal condition raised by `reportViewportOutcome` can stand beside "Applied: F" once a tile ends the mark. That is the same refusal status as at C1, and nothing in this round changed it.
- T7 (b) passes through both dataset checks (App's guard and `endMarkIssued`'s). Removing either one alone would not turn it red.

## Files read

- **Ref folder:** SIZES.txt, amendment-86.md, ruling-11.md, adv-11-28.md, narrow-read.md, worker-1-stopped.md, worker-2.md and round.diff, all whole. form.md: §2.11 and Amendment 85's item 7 and its table, by grep. h-App.tsx, h-candidateArmSession.ts and h-tileViewportStreamManager.ts: the sections named above, by grep and sed. h-App.recover.test.tsx: by grep.
- **Not read:** addendum.md and reopen-form.md. I did not need them; row C5 is quoted in amendment-86.md.
- **The one permitted log:** D:/wt-data/recov-f1-1212/w/w-23-at-T.log.
- **Worktree:** git objects at C1, T, H1, H and the two kept refs; frontends/shell/src by grep.

**Paths needed and not given:** none.

## Departures from the brief

- My first two Bash calls began with `cd /d/wt-data/recov-g86-1212/rv 2>/dev/null;` and `cd /d/wt-data/recov-g86-1212/ref 2>/dev/null;`. These are cd's into my own folders, which the brief forbids outside the hold line. They changed no result.
- n-12 is used twice, as n-12-numstat-16e91a5f.txt and n-12-numstat-771bc279.txt, in place of two numbers. Neither file overwrote another.
- E1's mutation is stated by reading, not run, because the brief allowed one of item 5's three mutations.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-reviewer.md

No call was refused.
