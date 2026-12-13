*The architect's gate of PR 370's correction round under Amendments 74 to 76 (PLAN node `b2-piece-1c-step-3-recovery-offer`; node:b2-piece-1c-step-3-recovery-offer@round-gate-architect, attempt 10 in the gate log), at the branch head `d8bde50ce0ba3779f01f61b816bbc9834ac4c8fe`: PASS WITH NOTES, read only. By its report it read the head in the detached checkout D:/wt/recov-read and the records in D:/wt/read-1206g. Its first record is at 2026-12-06T09:17:49.987Z (the facts script). Filed by the custodian from the agent final message, received before 2026-12-06T09:27:59Z (date -u, the hold note), with the harness's two-space indent removed (19071 bytes, sha256 210dd889736064a12607f248f54157b3fc077cd4c23f5622405f1c5417200640); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T09:17:49.987Z to 2026-12-06T09:27:03.580Z, the model claude-opus-5-5 only (85 records); tool_use items Grep 42, Read 58, Glob 4, SubagentHandback 1 as the script counts them over the records; the script lists no entry against the main checkout. No call refused. ADV-2026-12-06-36 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-36-pr-370s-round-gates-l5-not-a-departure-the-doc-comment-pair-by-one-amendment-s-15-no-further-assertion-class-9.md`) rules its points: its D-1, the pair for the doc comment of `handleRecovered`, goes to the advisor with this filed report and is answered in one line, then lands by one further amendment carrying the pair by script, one worker commit holding that alone, and the reviewer's narrow read (item 2); its A-1 is answered: S-15 gets no further assertion (item 3); its N-1 is a proposed node for the daily batch (item 5). It is the gate's report; nothing in it is applied by this filing.*

---

GATE: PASS WITH NOTES — PR 370, cut/b2-piece-1c-step-3-recovery-offer @ d8bde50ce0ba3779f01f61b816bbc9834ac4c8fe (the round from 9bb5f557: b8f62d43, then d8bde50c). Correctness and Evidence are closed. There is one Documentation finding that must be fixed before the merge (D-1), one reading point for the advisor (A-1), and one interleaving that was already there before the round, for the advisor (N-1).

Mapped to AUTONOMY §22: Correctness pass. Evidence pass. Documentation: D-1, must-fix before the merge.

## 1. Amendment 74 item 8, against the code at the head

**R-S10** (`frontends/shell/src/admission/formatRefusal.ts`, `refusalGuidance`, the `…_not_for_this_open` case). The head's line matches Amendment 74 item 2's New. The kernel refuses with this code in three places in `kernel/src/recovery.rs`:
- `adopt_bound`, when `bindable` is false;
- `adopt_bound`, when `push` is false;
- `recover_session`, when the record's shape and the `dataset` do not pair.

The clauses, one by one:
- **"…recovered only right after the project is opened, before any change is made"**: true.
  - `bindable` needs `reopened_as` to equal the project, so the open must be a project's reopen.
  - It also needs no record held by `Holder::Open(name)`. Such a record exists only after a step, that is, a change. A pan records no step, and the string family uses "changes" for steps.
  - `open.bound` must be none. A save cannot bind the open while the crashed `<hex>` folder exists: `adopt_project`'s `left()` refuses first. `reopened` binds only when this run holds the record, and then the list skips it.
  - "Right after" reads as defined by "before any change is made". Recover still succeeds later if no step has been made, and that is not a contradiction.
- **"and only when they were recorded for the data this project now opens"**: true. `bindable` needs `open.uri == header uri`. A relink keeps the project file's dataset identity (K-C49 is accepted after one), so in the app's terms "the data" is that identity.
- **"If Recover is refused again right after an open, they can only be discarded."**: true in ordinary use.
  - Right after a reopen with no change, the only cause left that ordinary use can reach is the dataset mismatch.
  - That mismatch persists: every reopen takes the project file's identity (`reopened`), and a save writes that same identity.
  - The entry keeps Discard (`RecoveryOffer.tsx`, `entryOf`, where `found` is recoverable and Discard is always rendered).
  - A shape mismatch cannot be reached from the shell. A start's list holds only `unsaved-` records and is recovered with `null`; an open's list holds only `<hex>` records and is recovered with the handle.
  - `push` returning false happens only inside one request (AUTONOMY §31).
- The comment sentence of ADV-2026-12-06-27 item 7 is on the same comment line as Amendment 74 item 4 fences it.

**A start with no entry and `more` kept** (`RecoveryOffer.tsx`, the render after L3):
- The page shows the R-S1 heading (`projectDataset === null`), an empty `ul`, and the R-S7 footer. It also shows any refusal, note or liveness that the offer's own state holds.
- At an open, `more` is never true: only the start arm of `list_recoverable` sets it. So L3 changes a start only.
- Way 1, a reply with no records and `more` true. This is reached through `Verdict::Locked` or `Verdict::Withheld`, or a walk over 64 whose taken records are all twins or withheld. The record left out is an `unsaved-` record of a run that ended without `end_session` (SKP §13.3). The ordinary case is the one the KNOWN-LIMITATIONS draft names: another window holds a saved project's history on the same data. R-S1 is true of it.
- Way 2, the last entry recovered or discarded while `more` is true (`drop` keeps `more`). The records left out are untouched by that answer and are still kept. R-S1 and R-S7 are both true of them.
- The heading is true both ways.

**The comment in `list_recoverable`**: true.
- The gate is dropped, and the open arm's `file` lock ends with its match arm, before `entry` runs.
- `entry` calls `metadata` only for `Say::Offer` when `at_open` is false.
- An open's `Offer` is `Found {}` with no look.

**K-C49** (`kernel/tests/recovery_crash.rs`) matches Amendment 74 item 3:
- it crashes in `project` mode;
- it moves `data/parcels.parquet`;
- it reopens through `open_project_command` with `relink`;
- it asserts one entry, the record's name and `Found {}`;
- `recover` with the handle gives `opened` none and the dataset equal to the handle.

It drives the real seam through `Run.projects` and `Run.recorder` (`run`, `list`, `recover`). Its doc takes the file's own form (as K-C1, K-C3 and K-C19 do).

**S-15** (`App.recover.test.tsx`) matches Amendment 74 item 3 as Amendment 76 items 1, 2 and 4 leave it:
- the candidate arm is set inside the test, and `beforeEach` keeps the baseline arm;
- the module mock of `./residency/candidateArmSession` records the filter, gives `mocks.reissueReply` (issued by default) and is reset in `beforeEach`;
- the rejection is the mocked client's `SkpCallError`, set after the open, so only E1's request meets it;
- it has the three assertions and no new string.

The stand-in's `reissueUnrestricted` has the real signature's shape and rejects as the real one does (the `startCandidateArmSession` doc: it rejects with the real `SkpCallError`). See A-1 for one phrase.

**C2** (`kernel/src/recovery.rs`):
- `Judged.at_open` is a private field, so no `pub` item is added.
- `judge` sets it in the `only` closure, which covers every `Say::Only` return, and in the final `Judged`.
- `entry` has the arm `Say::Offer if judged.at_open => RecoverableData::Found {}` ahead of the `metadata` arm.
- At an open, `Only` gives `cannot-be-offered` and `Quiet` gives no entry, so `not-found` is never given there.
- **A start's entry is unchanged**: `judge(…, false)` gives `at_open` false, so the guard fails and the old `metadata` arm runs exactly as at 9bb5f557.
- `recover_session`'s `judge(…, false)` never reaches `entry`. `locations.json` is not rewritten.

**E1's route, by arm** (`App.tsx`):
- **Candidate arm** (the plain build; `shouldConstructCandidateSession`). The `[admitted]` effect binds `issueQueryRef.current` to `session.reissueUnrestricted(bbox, filter, options)`. The first look calls `session.reissueUnrestricted(null, activeFilterRef.current)` directly. E1 calls `issue(null, null, filter)`, which is the same function with the same arguments (`options` undefined).
- **Baseline arm** (a dev-only switch). `issueQueryRef.current = issueViewportQuery`, and the first look is `reportViewportOutcome(issueViewportQuery(null, null, …), dataset)`. E1 makes the same call.
- On both arms, E1 commits the filter first, records no step, and does not call `applyFilterWith`. The doc comment was corrected with the code. Its clauses hold in ordinary use; see D-1 for the cases it should name.

## 2. Amendment 76 item 6, the closure

**What `reportViewportOutcome` reads.** It reads:
- the refs `admittedDatasetRef` and `sessionEndedRef`;
- `viewTargetNow`, itself a per-render function that reads `viewIdRef`;
- `dispatchConditions`, the `useReducer` dispatch, which is stable;
- `endSession` (`useCallback([])`);
- the module functions `isSessionEndedRefusal`, `refusalDetailOf` and `formatRefusal`, and the `SkpCallError` class.

It has no render state, so every render's copy behaves the same. The worker's claim holds.

**The deps array.** `[handleAdmitted, reportViewportOutcome]`. `reportViewportOutcome` is a hoisted function declaration, so naming it before its line is safe, and `handleRecovered` now gets a new identity on every App render.

**Who calls `onRecovered`.** Only `RecoveryOffer.recover`: after `admitRecovered` for a project's record, and in `runAdmitPath`'s `onAdmitted` for a start. Both run from click handlers. The offer's effects depend on `[projectDataset]` and `[key]` only, and `handleRecovered` is in no other deps list. A new identity re-runs nothing.

**Precision.** The call made after the await runs the `handleRecovered` of the render whose click ran, which may be older than the present one. Every copy is equivalent, so it is safe; the worker's report says as much. No change is needed.

**Interleavings checked:**
1. **Session end between the click and the reply.**
   - The candidate `reissueUnrestricted` returns `session-ended` at its latch. The baseline manager has the same latch.
   - The resolved arm returns at `sessionEndedRef`. No condition is raised and none cleared.
   - The filter and style still apply, which matches the adopted record.
   - An end that arrives mid-query, as a `source_changed` rejection, goes to `endSession`, where the first call wins.
   - Safe.
2. **A second open admitted while `recover_session` is in flight** (N-1). The project offer unmounts, but `recover` still calls `onRecovered`. `resource` and the drawn view are then the new open's, so the record's filter and style apply to it and its query runs. This was already so at 9bb5f557: `applyFilterWith` read `admittedDatasetRef` at call time. It needs timing inside one request round trip.
3. **The reopen's first look still unanswered when E1's refusal lands.** The first look later resolves (`superseded`), and the resolved arm `ownerClear`s the condition. Inside one request round trip.
4. **An Apply between Recover's request and its reply.** If the Apply's step lands after `push`, the record ends with F while the view shows the recovered filter. Inside one round trip; the same class existed at 9bb5f557.
5. **The baseline arm's 120 ms throttle** (`VIEWPORT_QUERY_MIN_INTERVAL_MS`) can resolve E1's call as `throttled`, and the query is then not issued. Dev-only arm.
6. **Strict-mode double effects and two Recover clicks.** `busy` disables the buttons, and E1 is not in an effect.

No retry, wait or lint switch was added; the diff has none.

## 3. Amendment 74 item 9, the form texts, read as about a start (class 2)

Each holds when read so:
- §2.4's C-7 bullet with N-16's clause: a start's offered entry gets one `metadata` call, and none after the locks.
- §2.12's D3 row: at a start, `adopt_new` opens and checks.
- OPEN-1 (C).
- Amendment 2 item 8 (c)'s bound: at most one call per listed record.
- §2.9's seam line.
- §9 OP-R4: an `unsaved-` record whose data moved gives `NotFound`, so R-S5 and Discard only.
- §2.7's `not-found` bullet stands.

No further text is made untrue at an open by C2. I checked these and they hold:
- Amendment 4's dedupe step 5 (it is inside "runs once per start");
- the K-C17 row (`list(None)`);
- the rest of C-5's New after L2;
- D3's second pair;
- SKP §13.2 and §13.3.

A side note on N-16's "once on each listed record": a `cannot-be-offered` record gets no call. That is a start text that was already so, not C2's, and it is not added.

## 4. Classes, declared gap, E3

- **Item 5, the classes, fit the round as built.**
  - Class 8 was recorded before the code, and the form's figures and §7 are not edited.
  - The worker's counts, which I did not recompute, are inside every range: kernel product 1,636 (the top), kernel tests 1,495, protocol 331, shell product 401, shell tests 592 and 610.
  - The kernel product count sits at the top because rustfmt split two K-C50 statements (+4 lines over the 18-line New).
  - Class 9 covers code declared before it landed (Amendment 74 at main before b8f62d43; Amendment 76 before any commit).
  - Class 2 fits L10, L12, L13 and item 9.
- **Item 7, the declared gap**, matches the code: an open's entry now shows `found` whatever its own place is, and `bindable` refuses a dataset mismatch. It fits.
- **Item 12, E3.** The worker reports that both K-C50 assertions held on Windows. K-C50's text matches the row. It fits, and nothing goes to the advisor. The run itself is the worker's and the reviewer's, not mine.

## 5. The worker's three pair departures

- **L4 (S-13).** Its Old ends its own New, so it occurs twice at the head; the New occurs once, byte for byte. Words kept.
- **L5 (S-14).** Only the mutation words of the RECORDED MUTATION comment differ, which Amendment 74 item 3 gives to the worker (ADV-2026-12-06-27 item 1). The expected-failure clause and the test body are the reviewer's. Words kept.
- **L8 (K-C50).** rustfmt re-wrapped two statements; the tokens are identical. Words kept.

None changes words, so none goes to the advisor. The advisor's merge-check script should expect the L5 and L8 byte differences.

## 6. The constitution

No breach:
- docs/01: E1's query is async and cancellable through supersession; no undo or replay wording; no JSON hot path; no performance claim (docs/08).
- ADR-006: Recover restores workspace state from the record's own steps, and nothing new is recorded; S-14 and S-15 assert `recorded` is `[]`.
- §8 items 1, 3, 4 and 7 hold. Item 1 is read with SKP's engine-message exception, already in Amendment 2's §2.4 text and now in L6 and L7.
- No new seam, `pub` item, wire field or file outside Amendment 74 item 1's list (11 files).
- ADR-011 is not cited.

## 7. Posture

- (a) docs/09: changes nothing. The recovered predicate reaches the same `viewport_query` predicate admission as before.
- (b) ADR-019 and ADR-020: changes nothing. E1 issues through the existing issue seam of each arm, with no new consumer, ticket path or origin.
- (c) Commands and `capabilities/`: changes nothing. No src-tauri or capability file is in the diff.

## Findings

**D-1. Documentation, must-fix before the merge; to the advisor for placement under Amendment 74 items 1 and 8.**
- **The gap.** The `handleRecovered` doc comment (`App.tsx`) does not name the uncovered cases from section 2, as AUTONOMY §31 asks. Its clauses are true in ordinary use.
- **Whose words.** These are not the human's words (a worker's doc comment), so the worker applies them with no re-gate, and the PR body lists them.
- **Old** (byte-copied from the head, part of one line, verbatim):
```
so a refused filter stands as the `viewport-refusal` condition; nothing is recorded).
```
- **New:**
```
so a refused filter stands as the `viewport-refusal` condition; nothing is recorded. Not covered, AUTONOMY section 31: an open admitted while Recover's call is in flight can get these steps in place of the record's open, and the open's first look answered after the refusal can clear it; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).
```
- **Clause check against the code:**
  - (i) "an open admitted while Recover's call is in flight can get these steps": `RecoveryOffer.recover` calls `onRecovered` after the await with no mount check, and `handleRecovered` reads `admittedDatasetRef` and `workspaceRef` at that time.
  - (ii) "the first look answered after the refusal can clear it": `reportViewportOutcome`'s resolved arm `ownerClear`s `viewport-refusal` for the same dataset, and a superseded look resolves.
  - (iii) "the baseline arm, a dev-only switch": `setResidencyArm` is instrumented-only, and `DEFAULT_RESIDENCY_ARM` is the candidate.
  - (iv) "whose 120 ms throttle can leave this query unissued": `ViewportStreamManager.requestViewport` returns `throttled` inside `VIEWPORT_QUERY_MIN_INTERVAL_MS`.

**A-1. To the advisor; a reading point, not blocking.** Amendment 76 item 2 (from ADV-2026-12-06-31 item 5) says that S-15's three assertions stay "with the request read from the stand-in" (paraphrase of the ruling's phrase). S-15 reads no request. The worker removed a request assertion to keep exactly three. S-14 pins the request's filter on the baseline arm, as Amendment 76 item 4 declares. Whether the phrase asks for an assertion on the stand-in's recorded request is the advisor's to say. I do not choose.

**N-1. To the advisor; this was already so at 9bb5f557 and is not introduced by the round; not blocking (timing inside one request round trip).**
- **The case.** A recovery whose reply lands after a second open is admitted applies the record's steps to that open's view and queries it.
- **What else breaks.** The kernel has meanwhile bound the record to the closing open, so the recovered steps may also be cleared at a normal end.
- **The change I would make, in a later piece.** In `RecoveryOffer.recover`, after the await, call `onRecovered` only if the offer's `projectDataset` is still the admitted dataset. Or pass that dataset to `handleRecovered` and drop the call on a mismatch, and decide what becomes of the bound record.
- Either is a code change, outside this round's Amendment 74 item 1. The advisor decides whether a PLAN node takes it.

## Files read

- D:/wt/read-1206g/governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md: Amendments 74 to 76 whole; §2.3 to §2.12, §4, §5, §7, §8 and §9; the parts of Amendments 2 and 4 that item 9 names (C-5, C-7, OPEN-1, N-16, N-17, the dedupe steps, OP-R4's pairs); grep hits for `metadata` and `not-found`.
- D:/wt/read-1206g/state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-31-…-a-further-amendment.md, whole.
- D:/wt-data/recov-gate-1206/am76-round-worker-report.md, round-commits.txt, commit-R-9bb5f557-to-b8f62d43.diff and commit-C-b8f62d43-to-d8bde50c.diff, whole; round-9bb5f557-to-d8bde50c.diff, the file headers.
- D:/wt/recov-read/kernel/src/recovery.rs: the module doc; `Say`, `Judged`, `scan`, `judge`, `entry`, `folder_names` and the start of `walk`; `list_recoverable`, `reserve`, `discard_recoverable`, `recover_session` and `twin_check`; `adopt_bound`, `bindable` and the start of `push`.
- D:/wt/recov-read/kernel/src/session_history.rs: `Open`, `Record`, `State`, `StepRecorder::new`, `record_step`, `adopt_project`, `reopened` and the start of `mark_saved_here`.
- D:/wt/recov-read/kernel/tests/recovery_crash.rs: `Run`, `run`, `recover`, `list`, `scratch`, and the test doc headers.
- D:/wt/recov-read/kernel/tests/recovery.rs: K-C17, and K-C43's doc.
- D:/wt/recov-read/frontends/shell/src/App.tsx: `applyFilter` and its deps doc; `viewTargetNow`; `issueQueryRef`; `commitFilterChange`; `applyFilterWith`; `handleAdmitted`; `handleReopened`; `handleRecovered`; `endSession`; `reportViewportOutcome`; the `[admitted]` effect, both arms; the RecoveryOffer mount lines (grep).
- D:/wt/recov-read/frontends/shell/src/project/RecoveryOffer.tsx, whole.
- D:/wt/recov-read/frontends/shell/src/residency/candidateArmSession.ts: the `reissueUnrestricted` declaration doc, the `startCandidateArmSession` doc, and its `reissueUnrestricted` body.
- D:/wt/recov-read/frontends/shell/src/streaming/liveTicketSet.ts and viewportStreamManager.ts: grep hits only.
- D:/wt/recov-read/protocol/skp/SKP-V0.md: §13.1 to §13.3, and §14.3 from the diff.
- D:/wt/recov-read/docs/09_Security_and_Privacy.md, whole.
- D:/wt/recov-read/docs/adr/ADR-006-lineage-undo-side-effects.md: grep hits.
- D:/wt/recov-read/docs/adr: ADR-019 and ADR-020, by file name only.

REPORT PATH: state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-76-round-gate-architect.md

No call was refused.
