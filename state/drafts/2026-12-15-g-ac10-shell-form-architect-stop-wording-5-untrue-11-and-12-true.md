# The strings piece G-AC10, the shell part: the form's writer stopped before the form under ADV-2026-12-15-07 item 4: wording 5 untrue, wordings 11 and 12 true

*Filed by the custodian. The architect's report (Opus), a draft and no ruling, read in a worktree at main c06f2f507e0f86e8dcec847e43ece28fbd9a3c55. By the facts script, taken after this stop, its first call was at 2026-12-15T09:20:50.882Z and its last at 2026-12-15T09:24:56.392Z, on claude-opus-5-5 alone, its calls Read 48, Grep 28, SubagentHandback 1; the script lists no call into the main checkout. Received before 2026-12-15T09:26:03Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (11748 bytes, sha256 080f5e7c948450eadf7e71c2f1462691d48b270e7a6e66a5d7136d4227b1cd6c). Its REPORT PATH line names the path the shell form's draft takes; this stop is filed apart, so that path stays for the form. Its finding went to the advisor unreworded; the advisor's ruling ADV-2026-12-15-10 holds wording 5 out (`state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-10-g-ac10-wording-5-held-out-the-shell-form-may-be-committed-the-four-approvals-placed.md`). The sentence it offers for wording 5 is its own and is not used (ruling item 2).*

---

STOP: item 4: 5 untrue; 11 and 12 true

main @ c06f2f507e0f86e8dcec847e43ece28fbd9a3c55, read-only, in the worktree D:/wt/read-gac10s-1215. I did not write the form. The brief says to stop when any clause of item 4 is untrue or still cannot be said. Under ADV-2026-12-15-07 item 4 (paraphrase), an untrue clause goes to the advisor before any form, that wording is held out like wording 6, and the rest go on.

## Item 4's three settlements

**Wording 5: untrue, in a case ordinary use reaches by the code.** I reached this by reading. I have no observation of it.
- Clause: "could not keep attribute values for some features", read with "the app reached its memory limit for attributes". The source is `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`, wording 5.
- **The arm the app ships with is the candidate arm.** The comment on `ATTRIBUTES_NOT_HELD_TEXT` in `frontends/shell/src/App.tsx` says the baseline arm is selected "only" by "the dev-gated `setResidencyArm` switch". KNOWN-LIMITATIONS item 51's source comment names `DEFAULT_RESIDENCY_ARM` as the candidate arm, the shipped default. I did not open `residencyArm.ts`; see the paths below.
- **The order of operations.** In `frontends/shell/src/canvas/WorkingCanvas.tsx`, `pushTileBatch` calls `withinAttributes(decodeBatch(...), tileResidentRef.current.getBatches())` before `ingestTileBatch`. `withinAttributes` calls `onAttributesNotHeldRef.current?.()` whenever `withinAttributeCeiling` returns a changed batch. In `App.tsx`, the `onAttributesNotHeld` prop then sets `attributesNotHeld` for the admitted dataset, and the item stays until the next open.
- **What is counted.** `withinAttributeCeiling` (`frontends/shell/src/canvas/limits.ts`) compares `heldBytes + block.bytes` with `RESIDENT_ATTRIBUTE_MAX_BYTES`. `block.bytes` is the whole decoded batch's bytes, duplicates included. `heldBytes` is `residentAttributeBytes` over the batches already resident.
- **What happens after.** `ingestTileBatch` (`frontends/shell/src/canvas/tileIngest.ts`) hands the batch to `TileResidentSet.addBatch` (`tileResidentSet.ts`). That drops every row whose id is already in `knownIds`, and returns `accepted: null` when every row was a duplicate. `TileBatchIngestResult.rowsAdmitted` says, verbatim: "`0` when every row was either a cross-tile duplicate (item C) or trimmed away by the budget boundary (item D)". A feature that crosses a tile boundary is delivered by each tile it meets (the `TileResidentSet` doc comment on the owner and its suppressors).
- **The case.** A tile batch made up entirely of features already resident from other tiles arrives while the held bytes plus that batch's bytes pass 268,435,456. The status line is set, but every one of those features keeps its values through the resident copy. If that is the first such batch, and no later batch is marked, the status line says something did not happen.
- **What reaching it needs.** No dev switch, no instrumented build, and no timing inside one round trip. It needs ordinary opening and panning of a dataset whose resident attribute bytes come near 268,435,456 and whose features cross tile boundaries. Whether a given real dataset brings it about is a matter of the data. I have not observed it.
- **Main already records the gap for the Old.** The comment on `ATTRIBUTES_NOT_HELD_TEXT` says, verbatim: "The candidate arm's `pushTileBatch` has no vertex-ceiling refusal, but the same order holds there: `withinAttributes` runs on the decoded batch before `ingestTileBatch` evicts, trims or deduplicates it, so a batch that the vertex budget then trims to nothing, or whose every feature is already resident from another tile, can still set this item, and a batch is judged against the bytes held before that call's evictions." KNOWN-LIMITATIONS item 51's source comment records the same as "Not covered". The human's New inherits the gap.
- **Two weaker cases, not relied on for the answer.**
  - A batch the vertex budget trims to nothing (`trimBatchToVertexBudget`): none of its features reach the map, so no feature on the map is missing values. Whether "could not keep attribute values for some features" is untrue there depends on the reading.
  - A batch judged against the bytes held before that call's evictions: its values really are not kept, but after the evictions the batch would have fitted. "could not keep" is arguable there.
- **A case that does not block:** the baseline arm's refused batch. Only the dev-gated switch reaches it.
- **One possible replacement, my words, not the human's.** The brief does not ask for words. This is offered for the advisor's use only.
  - Words: `Since this dataset was opened, the app has reached its memory limit for attributes. Some features may be shown without their attribute values.`
  - Clause "has reached its memory limit for attributes": true on every route that sets the item, because `withinAttributeCeiling` changes a batch only when `heldBytes + block.bytes > RESIDENT_ATTRIBUTE_MAX_BYTES`.
  - Clause "Some features may be shown without their attribute values": true in every case, the all-duplicate one included, because it does not claim that a loss happened.
  - It is the human's wording at stake. Under §31 they may answer yes, give their own words, or accept it as it stands, with the gap recorded in the source comment and on the form.

**Wordings 11 and 12: true.** "could no longer monitor the source file" holds on every route that reaches the coverage-lost reason.
- **The shell sees only two codes.** `sessionEndReasonOf` (`App.tsx`) maps every code but `engine.source_changed` to `coverage-lost`. But every product route into `endSession` lets through only two codes:
  - `isSessionEndedTerminal` and `isSessionEndedRefusal` (`frontends/shell/src/streaming/liveTicketSet.ts`) match `engine.source_changed` or `engine.source_coverage_lost` and nothing else. They are called from `viewportStreamManager.ts`, `tileViewportStreamManager.ts` (a tile's terminal, and the mint refusal in its catch), `candidateArmSession.ts`'s untiled `onTerminal`, `tableSource.ts`, and `reportViewportOutcome`'s catch in `App.tsx`.
  - The event route: `buildSessionEndedOwnerDetail` builds the code from `EndReason`. `frontends/shell/src/skp/events.ts` refuses any reason outside `"observed-change" | "coverage-lost"`, and `protocol/skp/src/v0/commands.rs` `EndReason` has only `ObservedChange` and `CoverageLost`.
  - So in the product the only code that reaches the `coverage-lost` branch is `engine.source_coverage_lost`. The branch's other inputs are test inputs (`App.test.ts`, `engine.source_changed_later`).
- **The kernel sends `engine.source_coverage_lost` only from the watch.**
  - `kernel/src/skp.rs`: `reason_of_signal` maps `WatchSignal::CoverageLost` to `SessionEndReason::CoverageLost`. `invalidator.end_generation(&dataset_name, reason)` is called with it only in the watch sink's `LatchState::Admitted` arm. `SkpHost::end_generation` (the pre-check) always passes `ObservedChange`.
  - In `kernel/src/lib.rs`, `end_session_if_source_changed` always passes `ObservedChange`. `liveness_refusal`'s `EndedByCoverageLoss` arm answers only for a generation the watch ended.
  - The other place that mints `SourceCoverageLost`, the conservative fallback in `open_dataset`, refuses the open itself. That is not the end of an open session, and it does not route into `endSession`.
  - `engine/src/watch.rs` raises `WatchSignal::CoverageLost` only when the watch can tell nothing more. In `watch_thread`, that is a read that fails with an error other than the disarm's abort, a 0-byte completion (overflow), or a failed re-issue. The thread then returns.
  - Off Windows, `PlatformWatch` never arms (`ChecksOnly`), so the code is never sent there.
- **Wording 12 follows the same reason.** It is `ENDED_BECAUSE["coverage-lost"]` in `frontends/shell/src/feature/FeatureTab.tsx`, keyed by the same `SessionEndReason` (`canvas/pick.ts`; `workspace/selection.ts` `GenerationEndReason`).

## Where this departs from my first draft
- **Wording 5:** the draft could not say. It is now untrue in a case ordinary use reaches, for the reasons above.
- **Wordings 11 and 12:** the draft could not say. They are now true. The draft had not traced which codes reach `sessionEndReasonOf`; they are listed above.
- **No form was written, so there are no other departures from the draft.** For the advisor, if wording 5 is held out: by the draft's section 2, `App.tsx` holds no other of these eleven strings. It would drop out of the shell piece's files, with its comment on `ATTRIBUTES_NOT_HELD_TEXT`. The Grep at main finds no shell test that pins wording 5's Old (`were not held` appears only in `App.tsx`, `MANUAL-WALKTHROUGH.md` and the e2e README).

## Files read
- `state/drafts/2026-12-15-g-ac10-wordings-and-kernel-refusals-architect-draft.md` (whole)
- `state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-07-g-ac10-two-pieces-shell-and-wire-wording-6-held-out-for-the-human-full-forms.md` (whole)
- `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md` (the AC10 line and wordings 1 to 12)
- `frontends/shell/src/App.tsx`: `sessionEndReasonOf` through `ATTRIBUTES_NOT_HELD_TEXT`, the `setSessionEnded` binding in `handleAdmitted`, and the `onAttributesNotHeld` prop
- `frontends/shell/src/canvas/limits.ts`: `RESIDENT_ATTRIBUTE_MAX_BYTES` through `withinAttributeCeiling`
- `frontends/shell/src/canvas/WorkingCanvas.tsx`: `withinAttributes` and `pushTileBatch`
- `frontends/shell/src/canvas/tileIngest.ts` (whole)
- `frontends/shell/src/canvas/tileResidentSet.ts` (Grep)
- `frontends/shell/src/streaming/tileViewportStreamManager.ts`: the `TileResidencyAccessor` doc, planning in `onCameraChange`, `endSession`, `notifySessionEnded`, and the mint catch
- `frontends/shell/src/streaming/liveTicketSet.ts`: `isSessionEndedTerminal` through `refusalDetailOf`
- `frontends/shell/src/residency/candidateArmSession.ts`: `endCandidateSession` and the untiled `onTerminal`
- Grep only: `frontends/shell/src` (session-end routes, `ENDED_BECAUSE`, the `"coverage-lost"` sites) and `frontends/shell` (the wording-5 Old)
- `kernel/src/skp.rs`: Grep, the watch sink's `LatchState::Admitted` arm, and the `open_dataset` fallback
- `kernel/src/lib.rs`: `liveness_refusal`, plus Grep
- `engine/src/watch.rs`: the module doc, `WatchSignal`, `PlatformWatch`, and `watch_thread`
- `engine/src/error.rs` (Grep)
- `protocol/skp/src/v0/commands.rs`: Grep for `EndReason`
- `KNOWN-LIMITATIONS.md`: item 51 and its source comment
- Not read, because I stopped before the form: the other rulings, the approved ADV-2026-12-06-14 draft, the span check, the two model forms, the PLAN node, docs/09, ADR-019, ADR-020, ADR-027, `capabilities/default.json`, `tableSource.ts`, SKP-V0.md, the walkthrough's Part AC, `e2e/README.md` and `e2e/attributes.mjs`.

## Paths needed and not given
- `frontends/shell/src/residency/residencyArm.ts` (`DEFAULT_RESIDENCY_ARM`). I relied on the `App.tsx` comment and KNOWN-LIMITATIONS item 51's source comment instead, and did not open it.

## Departures from this brief
- I read shell files the first draft had not read, to settle wording 5: `tileIngest.ts`, `tileResidentSet.ts` (Grep), `candidateArmSession.ts` and `liveTicketSet.ts`.
- For wordings 11 and 12 I Read parts of the files my Grep found (`engine/src/watch.rs`, `kernel/src/skp.rs`, `kernel/src/lib.rs`), not Grep alone.
- I offered replacement words for wording 5 that the brief did not ask for. They are marked as mine and are for the advisor's use only.
- I ran no git command and computed no hashes.

REPORT PATH: state/drafts/2026-12-15-g-ac10-shell-wordings-1-to-5-and-7-to-12-form-architect-draft.md
No call was refused.
