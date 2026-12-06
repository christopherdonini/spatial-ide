*The lead-data's form draft for finding D, an open tried once more after a notification before admission. Its dispatch is noted at 2026-12-05T20:41:34Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-05T20:54:21Z (date -u, the hold note), with the harness's two-space indent removed (41110 bytes, sha256 1891599b2aacb840cb74e220d9fd9d11f03152ed34b3b5a1c4fd163fc19d8525); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T20:41:28.544Z to 2026-12-05T20:51:46.509Z, the model claude-opus-5-5 only (146 records); tool_use items Glob 10, Grep 110, Read 80 as the script counts them over the records (the completion notice figure was not recorded in the hold note, so the counts stand as the script gives them); no call named the main checkout. No call refused. It is a draft for the advisor, not a gate verdict.*

---

FINDING D FORM: WAITS ON 11 BRANCHES; ADR-035 does not constrain; OPEN POINTS: OP-1 to OP-4 (ADV-2026-12-05-49 item 6, for the human), OP-5 (brief rule 4, case (e), SOURCE-WATCHER §7 and §8 item 6), OP-6 (the Console's row), OP-7 (no trace in the session log), OP-8 (the wait count), OP-9 (the KNOWN-LIMITATIONS number), OP-10 (the coverage-lost guidance at an open), OP-11 (the grandparent form's GS1), OP-12 (the amendment's class)

---

# Preregistration: an open is tried once more after a notification before admission (`<node-id>`)

## Header

- **Title.** An open is tried once more after a notification before admission. The shell does not show the session-ended guidance at an open's refusal.
- **Authority.** These are the advisor's rulings under the delegation of 2026-11-13, not the human's words. They are cited by id and item and not reproduced. Each is cited by its filed path, `<filed path of each ruling>`, once filed on main. No tracked file may cite an untracked one as Authority, so the form is committed only after they are filed.
  - ADV-2026-12-05-49: items 2, 3, 4 and 5; item 6 is reserved for the human.
  - ADV-2026-12-05-50 item 1: one piece, and its order.
  - ADV-2026-12-05-43 item 4: finding D placed for a read.
  - The architect's read of finding D, `state/consults/2026-12-05-part-ad-finding-d-online-only-open-refused-architect-read.md`, once filed. Its claims are the architect's. §0 says which ones this form rests on and checks them against the code.
- **Drafted by** lead-data, by reading only, on the custodian's brief. It reads main at 4c949646 (`D:/wt/read-1205m`). References are by path, symbol, section and test name, and none carries a line.
- **Committed before any code.** Nothing is built before both form gates close. The draft goes to the advisor before it is committed.
- **Append-only once committed.** An amendment written after any outcome has been seen says so in its first line, and states what work it touches or invalidates.
- **The cause is not established** (ADV-2026-12-05-49 item 2). Every text of this piece says that the refusal "fits the observation of the sitting of 2026-12-05" (verbatim, ADV-2026-12-05-49 item 2). No text says the refusal is caused by a download.

## §0. Disclosure

1. **What the form rests on, checked against main at 4c949646:**
   - **The refusal's source.** `SkpHost::open_under` (kernel/src/skp.rs) arms before `catalog.open_cancellable`. At admission it refuses on a recorded signal. A `Change` refuses through `engine_error_of_pre_admission_signal`, whose detail is, verbatim: "[P6 placeholder] a notification arrived for this source before admission". This happens in the `Watching` arm and in the `ChecksOnly` arm (a signal recorded before a `ChecksOnly` outcome). No other code produces that detail; a search of both read checkouts finds it only there and in tests.
   - **The project route.** `Projects::open_project` (kernel/src/project/mod.rs) calls `host.open_under(req, &cancel)`. It maps any error to `OpenFailure::Cancelled` once the token is cancelled, and to `OpenFailure::Open(e)` otherwise.
   - **The guidance.** `RefusalBlock` renders `refusalGuidance(refusal.code)` and withholds it only for `engine.crs_assertion_conflict`, and only when `reopen` is set. `AdmissionPanel` renders the open's refusal through it, and App's session-ended block renders `<RefusalBlock refusal={sessionEnded} />` with no props.
   - **Main and the branch.** On both, the parts read are the same as the architect's read says.
2. **Not established, and not claimed:**
   - whether the platform raises a notification under the parent filter when the cloud client downloads a file that is held online only;
   - which action fired at the sitting;
   - whether a download that goes on after admission can end a session.

   No probe is made (ADV-2026-12-05-49 item 4, third bullet). Whether a probe is made, or AD2 is sat again with the fix, is the human's.
3. **Hypothesis H-W, for the Windows test only.** An in-place rewrite of the test's own file, with the same bytes, yields a `Change` on the first attempt's watch. The precedents are SOURCE-WATCHER A1 and A13. The discriminator is the test's own assertion that the first attempt's sink received a `Change` (§4, W-R1).
4. **Fixture-drive confound: none.** Nothing is measured.

## §1. What this may and may not claim

- **May claim:**
  - An open (Open GeoParquet, or Open project's data step) that records a `Change` before admission, and is not cancelled, is attempted once more from arming onward. The attempt that is admitted had its own watch standing from before its own open to its own admission.
  - A second `Change` refuses as today.
  - A `CoverageLost`, the coverage-lost fallback and a cancelled open are not attempted again.
  - The shell's open refusal does not show the session-ended guidance, and the session-ended block keeps it.
- **May not claim:**
  - that a download by the cloud client raises a notification, or caused the refusal of 2026-12-05;
  - anything about a download after admission;
  - any timing, latency or `docs/08` row;
  - any cost of the second attempt (ADR-018);
  - anything off Windows beyond what KNOWN-LIMITATIONS item 24 says.
- **Wire change: none.** No SKP code, member, literal or fixture changes. `protocol/` has an empty diff. MCP is unchanged (docs/10).
- **User-visible strings: none added, none reworded.** The human's sentence, `refusalGuidance("engine.source_changed")`, keeps its words. Only where it shows changes (ADV-2026-12-05-49 item 5).
- **ADRs: none amended.** Cited: ADR-035 (Decisions 2, 3 and 4, and "What this ADR does not decide"), ADR-006, ADR-010 rule 6, ADR-016 Amendment 1, ADR-018, ADR-019, ADR-020.
- **Left by this piece, named:**
  - a `CoverageLost` before admission refuses as today, with no second attempt (ADV-2026-12-05-49 item 4, second bullet);
  - two `Change` signals in a row refuse;
  - the engine's message, "changed while it was open", stays for a refusal on a notification alone (OP-2);
  - the owner line `ENGINE_REFUSAL_NOTICE` stays (OP-1);
  - the Console's row (OP-6);
  - the coverage-lost guidance at an open (OP-10).

## §2. The change

### §2a. Kernel (`kernel/src/skp.rs`)

1. **Shape.**
   - Today's body of `open_under`, from `DatasetHandle::mint()` to the end, becomes a private method, `open_attempt(&self, path: &str, assertion: Option<spatial_engine::CrsAssertion>, identity: Option<spatial_engine::IdentityDeclaration>, cancel: &CancelToken) -> Result<OpenDatasetResponse, AttemptRefusal>`.
   - `open_under` keeps its signature and its callers: `open_dataset`, and `Projects::open_project`. It:
     1. mints the assertion and the identity once (`host_minted_crs_assertion` and `host_minted_identity_declaration`; both engine types derive `Clone`);
     2. calls `open_attempt`;
     3. on `Err(AttemptRefusal::ChangeBeforeAdmission(_))`, when `!cancel.is_cancelled()`, calls `open_attempt` once more with clones of the same assertion and identity;
     4. otherwise maps the refusal to its `SkpError`.
   - A refusal from the second attempt is returned as it is, whatever its kind.
2. **The typed internal result** (no matching on message text). This is a private enum, no `pub` item:
   ```
   enum AttemptRefusal { ChangeBeforeAdmission(SkpError), Other(SkpError) }
   ```
   - `ChangeBeforeAdmission` is built at exactly two sites, both from a `WatchSignal::Change` read from the latch:
     - the `Watching` arm's refusal path, when the signal settled after the watch's drop is `Some(WatchSignal::Change { .. })`;
     - the `ChecksOnly` arm's refusal, when the recorded signal is a `Change`.
   - Every other refusal is `Other`: a recorded `CoverageLost`; the fallback when no signal is recorded (Amendment 5 item 1 of the source-watcher form); an `open_cancellable` error; and `skp.unknown_dataset` from the close race.
   - The `SkpError` each carries is the one today's code returns, byte for byte.
3. **What each attempt is.** Each attempt has its own `DatasetHandle`, latch, sink and watch. A refused attempt does exactly what today's refusal does:
   - its catalog entry is removed;
   - its watch is dropped (which joins its threads) before the method returns;
   - it mints no `SessionRef` and no generation;
   - it inserts no `OpenRecord`;
   - it sends no event.

   So the second `arm()` is called only after the first attempt's watch has been dropped. One call never holds two watches at once.
4. **What the order of arming and admitting guards** (ADV-2026-12-05-49 item 4, first bullet, in so many words):
   - The admitted attempt's own watch was armed before its own `open_cancellable` began. That watch recorded nothing, and reported `resolves_unchanged()` true, up to its own admission.
   - Nothing the refused attempt read is kept. The admitted open's `Dataset`, its descriptor and its admission record are read wholly by the admitted attempt.
   - An admitted open has one watch, armed once and never re-armed.
   - A `ChecksOnly` attempt that is admitted holds the checks-only guarantee it holds today.
5. **The session log for an open tried twice:**
   - The session log is written only by the shell, through `logSessionEvent` and the `log` command. The kernel writes nothing to it, and this piece adds no line anywhere: no stderr line, no event, no field.
   - On main, the open path calls `logSessionEvent` only on a refusal: `admitDataset`'s `admission-refused` and `admitProject`'s `reopen-refused`.
   - **Admitted on its second attempt:** the session log holds what it holds for an open admitted at the first try. Nothing in it names the first attempt.
   - **Refused on its second attempt:** it holds one line, `reopen-refused` (Open project) or `admission-refused` (Open GeoParquet), with the code `engine.source_changed` and the same message a single refusal carries today.
   - The Console holds one row for the call in either case.
   - So the session log cannot tell an open tried twice from an open tried once (OP-7).
6. **Unchanged:**
   - `engine/` (an empty diff) and `protocol/`;
   - the watch's filter, mapping and constants;
   - `engine_error_of_pre_admission_signal` and every code and detail;
   - the descriptor's pre-check and post-check;
   - the sink's `Admitted` arm and every route after admission;
   - `close_dataset`;
   - `begin_open` and the cancel key's lifetime (one key per call; both attempts run under it);
   - KNOWN-LIMITATIONS item 75, which still holds for each attempt.
7. **Cost, stated and not measured.** On the retry path only, the open's reads before admission, the identity work among them, run twice. No `docs/08` claim is made.
8. **SOURCE-WATCHER-PREREGISTRATION §2b,** admission step 1, is amended by an appended amendment, read beside it. Its text is given at the end of this form.

### §2b. Shell (`frontends/shell/src/admission/`)

1. `RefusalBlock` gains one optional prop, `atOpen?: boolean`, defaulting to `false`, and one set, `SESSION_ENDED_GUIDANCE_CODES = new Set(["engine.source_changed"])`. Guidance is withheld when `reopen && ASSERTION_GUIDANCE_CODES.has(code)`, or when `atOpen && SESSION_ENDED_GUIDANCE_CODES.has(code)`. With neither prop given, the block renders as before.
2. `AdmissionPanel` passes `atOpen` on its one `RefusalBlock` render. Every block it renders is an open's refusal, whether a dataset open or a reopen. This is the prop's product caller.
3. **Unchanged:**
   - App's session-ended block, which passes no prop and keeps the guidance;
   - the filter panel, the clause cards, the Table, the Publish panel, the command bar and the Console;
   - `refusalGuidance` and `formatRefusal.ts`, an empty diff;
   - `reopenRefusalPlace` and `ENGINE_REFUSAL_NOTICE`.

   No string is added and no word is changed.

### §2c. KNOWN-LIMITATIONS

One item, appended after the last item in the file (item 75, in "On main since v0.1.0"). Its number is `<KL-N>` (OP-9), and its words are the draft given at the end of this form, for the advisor to make theirs (ADV-2026-12-05-49 item 4, fourth bullet).

### §2d. Portability (the template's conditional section)

- **Owning boundary:** the kernel's admission, over the engine's `PlatformWatch`.
- **Windows:** the second attempt applies.
- **macOS and Linux:** `PlatformWatch::arm` returns `ChecksOnly` and records no signal (item 24), so no `Change` is recorded before admission and the second attempt never runs.
- **Tests:** the Tier-1 tests are platform-neutral, on the CI entries that run GS1 and GS2 (the grandparent form's §4). W-R1 is `#[cfg(windows)]`.

No deferral, and no new user-visible reduction.

## §3. Fixtures, with outcomes predicted before any run

| Fixture | Use | Predicted |
|---|---|---|
| `write_geoparquet` output in `target/fixtures/source-watch-ordering/` (that file's `fixture` helper) | K6, GS1, K-R1, K-R1b, K-R2, K-R3 | as §4 |
| `write_geoparquet` output in a per-test folder under the tests' own temporary folder, as `watcher_first_read_windows.rs` does; never a cloud-synced folder | W-R1 | the rewrite writes the file's own bytes back; sha256 equal before and after |
| `protocol/skp/tests/data/v0-error-source_changed.json`, read only | the shell's App test | the block's code is `engine.source_changed`; no guidance |

Every fixture is hash-verified before and after. No corpus file is edited.

## §4. Tests and their mutations

**Kernel, Tier 1, `kernel/tests/source_watch_ordering.rs`.**

A test-implemented `SourceWatchArm`, `QueueOnArms`, is local to this file. It wraps the existing `injected_watch::InjectedArm`. It queues a given signal (through `fire_on_next_arm`) before each of the first *n* `arm()` calls it serves, counts its `arm()` calls, and delegates. `kernel/tests/injected_watch/mod.rs` is unchanged.

| Test | Asserts | Mutation, and the failure expected |
|---|---|---|
| K6 `a_signal_between_arming_and_admission_refuses_the_open` (changed) | A `Change` is queued on both attempts. Refused: `engine.source_changed`, with today's `fields.detail`; `arm()` called exactly 2 times; no event; no catalog entry; a third, signal-free open admits. | The retry repeats while a `Change` is recorded (no bound). Fails at `expect_err("refused before admission")`: the third attempt admits. The existing recorded mutations stand. |
| GS1 `a_signal_recorded_before_a_checks_only_outcome_refuses_the_open` (helper changed for the `Change` case) | A `Change` is queued on both attempts of a `ChecksOnly` path. Refused: `engine.source_changed`; 2 arms; no event; no entry. | The existing one stands. |
| K-R1 `one_change_before_admission_is_tried_once_more_and_the_second_attempt_is_admitted` (new) | A `Change` is queued on the first attempt only. `open_dataset` is `Ok`; `arm()` called 2 times; `catalog().names()` holds exactly the returned handle; no event (`recv_timeout` 100 ms is `Err`); `describe.coverage.state` is `Watching`; `viewport_query` is `Ok`. | (1) `open_under` returns the first attempt's refusal: fails at `expect("admitted on the second attempt")`. (2) On a `ChangeBeforeAdmission`, the catalog entry is not removed: fails at the one-entry assertion. |
| K-R1b `one_change_before_a_checks_only_outcome_is_tried_once_more_and_admitted_checks_only` (new; shares K-R1's helper) | The same on a `ChecksOnly` path. `Ok`; 2 arms; one entry; no event; `coverage.state` is `ChecksOnly`. | The `ChecksOnly` arm's `Change` refusal is built as `Other`: fails at the `expect`. |
| K-R2 `a_coverage_loss_before_admission_is_not_tried_again` (new) | A `CoverageLost` is queued on the first attempt only. Refused: `engine.source_coverage_lost`; `arm()` called exactly once; no entry; no event. | The second attempt is taken on any recorded signal: fails at `expect_err` (the second attempt admits). |
| K-R3 `a_change_before_admission_of_a_cancelled_open_is_not_tried_again` (new) | A local arm delivers a `Change` inside `arm()`. Its watch's `resolves_unchanged()` cancels the open's key through the host's `cancel` (`SkpHost::cancel` with a `CancelRequest`; the host is reached through a `OnceLock<Weak<SkpHost>>` set after construction), then returns `false`. Refused: `engine.source_changed`; `arm()` called exactly once. | The `!cancel.is_cancelled()` condition is dropped: fails at the arm-count assertion (the second attempt runs and refuses as `engine.cancelled`). |

**Kernel, the real watch on Windows: new file `kernel/tests/pre_admission_retry_windows.rs`, `#![cfg(windows)]`** (ADV-2026-12-05-49 item 4, third bullet; this is the engine-to-kernel seam from the real shape).

| Test | Asserts | Mutation, and the failure expected |
|---|---|---|
| W-R1 `a_file_rewritten_between_arming_and_admission_is_opened_on_the_second_attempt` | The test's `SourceWatchArm` delegates to `PlatformWatch`. On its first `arm()` only, it does three things: it wraps the sink so that each signal is forwarded and also reported to the test; it rewrites the file in place with the file's own bytes once `PlatformWatch::arm` has returned; and it waits, within `REWRITE_SIGNAL_WAIT`, until the wrapped sink has been called (a panic on the ceiling). Asserts: the first attempt's sink received a `WatchSignal::Change` (H-W); `open_dataset` through `SkpHost` is `Ok`; `arm()` called 2 times; one catalog entry; `describe.coverage.state` is `Watching`; no event within `BOUNDED_WAIT`; the file's sha256 is unchanged. No probe, no sleep or poll, and no cloud folder. | `open_under` returns the first attempt's refusal: fails at `expect("admitted on the second attempt")` with `engine.source_changed`. |

**Shell (vitest).**

| Test | Asserts | Mutation, and the failure expected |
|---|---|---|
| S-R1, in `frontends/shell/src/admission/RefusalBlock.test.tsx`: "at an open's refusal the session-ended guidance is withheld, the session-ended block keeps it, and another code keeps its own" | `engine.source_changed` with `atOpen` renders no `admission-refusal-guidance`. The same refusal with no props, as App's session-ended block renders it, holds `refusalGuidance("engine.source_changed")`. `engine.axis_order_unestablished` with `atOpen` keeps its guidance. | (1) Withhold at an open for every code: fails on the axis-order assertion. (2) Withhold `engine.source_changed` with no `atOpen` condition: fails on the session-ended assertion. |
| S-R2, in `frontends/shell/src/App.reopen.test.tsx`: "an Open project refused as engine.source_changed shows no session-ended guidance and keeps the owner's line" | Through the real App: a reopen refused with the fixture `v0-error-source_changed.json`. `.admission-refusal-code` is `engine.source_changed`; `.admission-refusal-guidance` is absent; the owner line is `[ENGINE_REFUSAL_NOTICE]`. This is the kernel-to-shell seam, from the fixture's real bytes; the guidance is keyed on the code alone. | `AdmissionPanel` renders `RefusalBlock` without `atOpen`: fails at the absent-guidance assertion. |

**Unchanged and green:**
- K15, `a_coverage_loss_racing_admission_refuses_with_its_own_code_and_leaves_no_mark` (in-crate; `CoverageLost`, no second attempt);
- GS2;
- K1 to K5 and K7 to K14;
- the close-race tests in `kernel/src/skp.rs`;
- `formatRefusal.test.ts`, whose verbatim assertion on the human's sentence is byte-unchanged;
- T-11 in both files;
- `e2e/source-changed.mjs` and `e2e/source-watch-idle.mjs`, which read the guidance on the session-ended block.

**Caller grep for the PR body:** `AttemptRefusal`, `ChangeBeforeAdmission`, `open_attempt`, `atOpen`, `SESSION_ENDED_GUIDANCE_CODES`.

## §5. Predictions, what is declared unchanged, invalidators and falsification

- **Predictions:**
  - P-1: every §4 test passes at the head, and each fails by name under its mutation.
  - P-2: at the base, with only §4's kernel tests applied, K-R1 and K-R1b fail at their `expect` (the open is refused), and K6 still passes. This is the discriminator that the second attempt is what admits.
  - P-3: W-R1's first attempt receives a `Change` within `REWRITE_SIGNAL_WAIT` (H-W).
  - P-4: S-R2 fails at the base on the absent-guidance assertion.
- **Declared unchanged:** §2a item 6 and §2b item 3; `engine/`, `protocol/` and `frontends/shell/src-tauri/` have empty diffs; both lockfiles; Tauri capabilities.
- **Invalidators** (any one stops the piece):
  - a `pub` item, or a test-only `pub` item, is needed;
  - a change in `engine/` or `protocol/`, a wire member, an SKP code or a string is needed;
  - the decision needs a match on an error's code or text;
  - a second attempt needs the latch held across attempts, or two watches standing at once;
  - the descriptor checks need a change;
  - W-R1 cannot get its `Change` before admission without a probe, a sleep, a poll or a cloud folder;
  - W-R1's second watch receives a notification from the test's own rewrite and ends the session. This is recorded as class 2 with the run named, and the assertion is not weakened silently.
- **Falsification:** an admitted open can be shown to hold a read made before its own watch was armed, or by a refused attempt.

## §6. Instruments

Assertions only: codes, details, arm counts, catalog names, events, `describe` values and rendered elements. No measurement, no duration, no `docs/08` row.

## §7. Declared values and ceilings (ADR-010 rule 6)

| Value | Declared | Bounds |
|---|---|---|
| Attempts per open call | at most 2: one second attempt, only after a `Change` recorded before admission, when not cancelled | fixed by `open_under`'s shape; no named constant |
| Watches standing per open call | at most 1 at a time | the first is dropped before the second arm |
| `REWRITE_SIGNAL_WAIT` | 10 s, tests only, after `WATCH_TEST_WAIT`'s precedent | a harness ceiling, not a claim |
| `BOUNDED_WAIT` in W-R1 | 5 s, as `watcher_first_read_windows.rs` | a harness ceiling, not a claim |

**Budget, §21c counting (insertions plus deletions over non-generated code and tests). Estimates, marked as such:**

| File | Lines, estimate |
|---|---|
| `kernel/src/skp.rs` | 60 to 90 (estimate) |
| `kernel/tests/source_watch_ordering.rs` | 170 to 200 (estimate) |
| `kernel/tests/pre_admission_retry_windows.rs` (new) | 100 to 130 (estimate) |
| `frontends/shell/src/admission/RefusalBlock.tsx` | about 10 (estimate) |
| `frontends/shell/src/admission/AdmissionPanel.tsx` | about 2 (estimate) |
| `frontends/shell/src/admission/RefusalBlock.test.tsx` | about 25 (estimate) |
| `frontends/shell/src/App.reopen.test.tsx` | about 20 (estimate) |
| **Total** | **about 390 to 480 across 7 code and test files (estimate)**; final figure `<final §21c figure>` |

Outside §21c's count: `KNOWN-LIMITATIONS.md` (one item and its comment), this form, and SOURCE-WATCHER's appended amendment. The piece is full-form on §21a (a stated guarantee, the opening race), whatever its size. An overrun is recorded as class 8. This section is never edited.

## §8. Block-on-sight

1. A second attempt after anything other than a `Change` recorded before admission: a `CoverageLost`, the fallback, an `open_cancellable` error, `skp.unknown_dataset`, or a cancelled open.
2. More than one second attempt per open call.
3. The decision made by matching an `SkpError`'s code or message, or an `EngineError`'s `Display`.
4. Anything of a refused attempt kept: its catalog entry, handle, latch, watch or `Dataset`.
5. A `SessionRef` or a generation minted, or an event sent, for a refused attempt.
6. A second `arm()` before the first attempt's watch is dropped.
7. A string added or changed; the human's sentence reworded; the session-ended block's guidance withheld.
8. Guidance withheld on any block other than `AdmissionPanel`'s open refusal.
9. Any diff in `engine/`, `protocol/` or `src-tauri/`, or in the descriptor checks.
10. A `pub` item, or a prop or option without a product caller.
11. A test-only `pub` item; a sleep or poll in a test; a probe; any file in a cloud-synced folder.
12. Any text saying the refusal is caused by a download, or that the cause is established.
13. Any timing or `docs/08` claim.
14. SOURCE-WATCHER's form changed other than by an appended amendment.

## §9. Gates

- **Architect form gate.**
  - It reads ADR-035 whole and says whether it constrains the second attempt. Lead-data's finding: it does not constrain. Decision 4's one `SessionRef` per successful open holds, since only the admitted attempt mints. Decision 3's "no live generation, no end" holds for a refused attempt. The ADR's "What this ADR does not decide" lists "re-arm, reload or a restored generation" (verbatim). The constraint on arming again lies in the source-change brief's rule 4 and case (e), and in SOURCE-WATCHER §7 and §8 item 6 (OP-5). If the ADR needs a note, its words go to the advisor.
  - It checks §8 items 1 to 14 one by one; docs/01 (never block: both attempts stay cancellable); docs/02 and docs/10 (no wire change); ADR-006 (the open's class is unchanged); ADR-018; the seam rule (W-R1, and S-R2 from the fixture's bytes).
- **Reviewer form gate:** the form against the code at 4c949646, every test name and mutation, and the amendment's text.
- **Build gates, both:** the full diff; the observation of every §4 mutation by name.
- **Posture, each gate** (ADV-2026-11-29-06 item 2). Each says "changes nothing", "changes" (with what) or "cannot say" for:
  - (a) what docs/09 covers, read whole;
  - (b) how the data plane admits a consumer (ADR-019, ADR-020);
  - (c) what the page may call: the app's commands and the files under `capabilities/`.

  This draft expects "changes nothing" for all three. The gates decide.
- **Suites, green first:** `cargo test` for `spatial-kernel` (W-R1 on Windows); `npm run verify` for the shell; `verify-mutation` over §4; CI's `node --test` scripts suite.
- **Operator:** no walkthrough row. Whether AD2 is sat again with the fix is the human's (OP-3).
- **Order** (ADV-2026-12-05-50 item 1): on main, it is built on the last held branch that changes one of its files, and it merges after that branch (see "What it waits for" below). `release/v0.2` is the human's (OP-4).
- **After the merge:** the owner's-index pointers in `kernel/README.md` (the watcher-arming row, this form in the list of kernel halves, the declared limit), drafted by lead-data.

## §10. Amendments

*(opens empty; append-only)*

---

## The appended amendment to `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` (draft text)

```
### Amendment 8 — <date>, written after this piece's results were seen and after its merge (PR #127): §2b's admission step 1 for a `Change`, amended by `governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md`

Class 1, a post-result amendment. It changes no code of this piece and reopens none of its gates. The ruling is ADV-2026-12-05-49 item 4, its first and second bullets, the advisor's under the delegation of 2026-11-13, cited and not reproduced; the piece is PLAN node `<node-id>`, whose form is named in this amendment's heading.

1. §2b, "Open and admission", step 1, for a `Change` only, is read with that form's §2a. A `Change` recorded before admission, on an open that is not cancelled, refuses the attempt as step 1 says: the catalog entry is removed, the watch is dropped, nothing is minted and nothing is emitted. Then arming, `catalog.open_cancellable` and admission run once more, under a new `DatasetHandle`, a new latch and a new watch. A `Change` recorded in that second attempt refuses the open as step 1 says. A `CoverageLost`, the fallback of Amendment 5 item 1, and a cancelled open refuse as step 1 says, with no second attempt.
2. What step 1's order guards is kept for the attempt that is admitted: its own watch was armed before its own open began and recorded nothing up to its own admission. Nothing a refused attempt read is kept.
3. §7's row on re-arms per open and §8 item 6's in-open re-arm are read as about an admitted open: it has one watch, armed once and never re-armed. A second attempt arms a new watch for an open not yet admitted, after the first attempt's watch has been dropped.
4. K6 keeps its refusal by firing on both attempts. The tests of the second attempt are that form's §4.
5. Not changed: §2a; every code and detail; the descriptor's checks; the sink's admitted arm and every route after admission.
```

## The KNOWN-LIMITATIONS item (draft words, for the advisor to make theirs)

```
<KL-N>. **On Windows, an open is refused as changed when the watch reports a change to the file in each of two tries.**
    When you open a file, or Open project opens its data, the app starts watching the file before it reads it. If the watch reports a change to the file before the open is complete, the app sets that try aside and opens the file once more from the start, with a new watch. If the watch reports a change during that second try too, the open is refused with the code `engine.source_changed`; opening it again is the way to try once more. If instead the watch reports that it lost coverage before the open is complete, the open is not tried again and is refused with the code `engine.source_coverage_lost`. A file that the cloud client keeps online only is downloaded when the app first reads it. A refusal of an open on 2026-12-05 fits the observation of the sitting of 2026-12-05 that such a download was going on during the open; whether such a download makes the watch report a change has not been established. Whether a download that goes on after the file has opened can end the session has not been established either.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in <ADV id> on lead-data's draft (state/drafts/2026-12-05-open-tried-once-more-after-a-notification-before-admission-form-lead-data-draft.md) under ADV-2026-12-05-49 item 4, fourth bullet; the number is the last, so that no other number moves. Where the code does each clause, by symbol: SkpHost::open_under and open_attempt in kernel/src/skp.rs (arming before catalog.open_cancellable; the second try on AttemptRefusal::ChangeBeforeAdmission when the token is not cancelled; a refusal from the second try returned as it is); engine_error_of_pre_admission_signal (the code and detail of a change before admission; a coverage loss refuses with its own code). Pinned by, in kernel/tests/source_watch_ordering.rs: a_signal_between_arming_and_admission_refuses_the_open, one_change_before_admission_is_tried_once_more_and_the_second_attempt_is_admitted, a_coverage_loss_before_admission_is_not_tried_again; in kernel/tests/pre_admission_retry_windows.rs: a_file_rewritten_between_arming_and_admission_is_opened_on_the_second_attempt. Not covered: no test downloads an online-only file, and no record observes whether a download raises the watch's notification (ADV-2026-12-05-49 items 2 and 4); a download after the open was not run. -->
```

## What it waits for (ADV-2026-12-05-50 item 1)

**On main.** These are the files the form changes that `own-commit-branches-per-file.txt` lists, with the branches it gives for each, as it gives them:
- `kernel/src/skp.rs`: cut/b1-close-nul-names (15078450), cut/identity-declaration-route-for-session-tier (50a6b0f5), cut/kernel-ticket-drop-followups-p1-base (7ba142da), cut/text-id-opens-for-the-session-by-row-position (aac98c7a), cut/text-id-reopen-with-a-recorded-declaration (f7770e1a)
- `kernel/tests/source_watch_ordering.rs`: cut/text-id-opens-for-the-session-by-row-position (aac98c7a), cut/text-id-reopen-with-a-recorded-declaration (f7770e1a)
- `frontends/shell/src/admission/RefusalBlock.tsx`: none
- `frontends/shell/src/admission/RefusalBlock.test.tsx`: cut/b2-piece-1c-step-3-recovery-offer (9bb5f557), cut/identity-declaration-route-for-session-tier (50a6b0f5), cut/text-id-opens-for-the-session-by-row-position (aac98c7a), cut/text-id-reopen-with-a-recorded-declaration (f7770e1a)
- `frontends/shell/src/admission/AdmissionPanel.tsx`: cut/identity-declaration-route-for-session-tier (50a6b0f5), cut/relink-after-refusal (4e422392), cut/text-id-opens-for-the-session-by-row-position (aac98c7a), cut/text-id-reopen-with-a-recorded-declaration (f7770e1a)
- `KNOWN-LIMITATIONS.md`: cut/colour-by-refill-keeps-the-view (129fe697), cut/identity-declaration-route-for-session-tier (50a6b0f5), cut/partitioned-ordinal-refusal-opens-the-identity-form (79f4380b), cut/relink-after-refusal (4e422392), cut/reload-asking-first-or-off-in-the-installed-build (bed1709a), cut/shell-migration-milestone-5-pr-a (260d81f1), cut/shell-migration-milestone-5-pr-b (c903e6b3), cut/shell-scale-display (56897cb4), cut/text-id-opens-for-the-session-by-row-position (aac98c7a), cut/text-id-reopen-with-a-recorded-declaration (f7770e1a)
- `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md`: none
- `engine/src/watch.rs`: none (not changed by this piece)

Two branches are left out of the count. One is cut/b1-close-nul-names. The other is cut/kernel-ticket-drop-followups-p1-base, which I take to be "the leftover base of a node that is done" in ADV-2026-12-05-50 item 1; the custodian confirms.

That leaves 11 branches: identity-declaration-route-for-session-tier, text-id-opens-for-the-session-by-row-position, text-id-reopen-with-a-recorded-declaration, b2-piece-1c-step-3-recovery-offer, relink-after-refusal, colour-by-refill-keeps-the-view, partitioned-ordinal-refusal-opens-the-identity-form, reload-asking-first-or-off-in-the-installed-build, shell-migration-milestone-5-pr-a, shell-migration-milestone-5-pr-b, shell-scale-display. Without `KNOWN-LIMITATIONS.md`'s branches the count is 5: the identity route, the two text-id branches, b2-piece-1c-step-3-recovery-offer and relink-after-refusal (OP-8).

The file does not list `frontends/shell/src/App.reopen.test.tsx`, which the form changes (OP-8). The new files have no branches.

**`release/v0.2` at 7402b645** (the human's; I say only whether the files differ):
- `KNOWN-LIMITATIONS.md` differs: 70 numbered items on the branch against 71 on main, and item 85 is not on the branch.
- For `kernel/src/skp.rs`, `kernel/tests/source_watch_ordering.rs`, `RefusalBlock.tsx`, `RefusalBlock.test.tsx`, `AdmissionPanel.tsx`, `App.reopen.test.tsx` and the source-watcher form, every marker I searched is present on the branch as on main: the arm call, `engine_error_of_pre_admission_signal`, the catalog read-guard comments, K6's second recorded mutation, `ASSERTION_GUIDANCE_CODES`, the `AdmissionPanel` render line, both T-11 tests, and eight amendment and withdrawn-test markers.
- Whether those files are byte-identical is not established, because no diff was run.

## Open points, one line each

- OP-1 (for the human; ADV-2026-12-05-49 item 6): whether this refusal gets an owner line of its own, with words the advisor proposes.
- OP-2 (for the human; ADV-2026-12-05-49 item 6): whether the engine's sentence that the file changed while it was open stays for a refusal on a notification alone.
- OP-3 (for the human; ADV-2026-12-05-49 item 6 and item 4, third bullet): whether AD2 is sat again, or a probe is made.
- OP-4 (for the human; ADV-2026-12-05-49 item 6, ADV-2026-12-05-50 item 1): v0.2, the fix as a piece against the branch or a limitation that says it.
- OP-5 (advisor or human; an altered guarantee, sent as a question): the second attempt changes the source-change brief's rule 4, "the watcher is armed before the descriptor is read; any signal between arming and admission refuses the open." (verbatim, `state/briefs/source-change-watcher-brief.md`, the human's accepted direction of 2026-09-18, sighted 2026-09-24), and its case (e), "Signal between arm and admission → open refused." (verbatim). It also reads against SOURCE-WATCHER §7's re-arms row and §8 item 6, "Automatic reload, an in-open re-arm, or a restored generation." (verbatim). ADV-2026-12-05-49 says it did not read that form. Is the advisor's ruling enough, or is this the human's?
- OP-6 (advisor; ADV-2026-12-05-49 item 5; `ConsolePanel`'s `ConsoleRow`): the Console's row for a refused `open_project` or `open_dataset` also renders the session-ended guidance. Should the piece add `ConsolePanel.tsx` (not in the branch list), or name the row as left?
- OP-7 (advisor; ADV-2026-12-05-49 item 4, first bullet; §2a item 5): with the fix, the session log cannot show that a first attempt was refused. An AD2 sat again that opens could not tell whether a notification came. A trace needs a seam outside engine/ and kernel/ (a wire member or the shell) and a string.
- OP-8 (custodian, then advisor; ADV-2026-12-05-50 item 1 and the rule of 2026-11-23): does `KNOWN-LIMITATIONS.md`'s list count toward the wait (11 if it does, 5 if not)? The branches that change `frontends/shell/src/App.reopen.test.tsx` by their own commits are not yet listed.
- OP-9 (advisor; `KNOWN-LIMITATIONS.md`): the item's number. On main at 4c949646 the highest number is 85 (in the v0.1.0 section), the last item in the file is 75, and numbers 76 to 84 are not on main. Held branches may take numbers I cannot read.
- OP-10 (advisor; `formatRefusal.ts`'s `engine.source_coverage_lost` placeholder): at an open refused for a coverage loss, that placeholder guidance speaks of "this session". The piece leaves it, since the ruling names only `engine.source_changed`.
- OP-11 (architect form gate; `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md` §2 (i) and GS1): that form says a `Change` recorded before a `ChecksOnly` outcome refuses the open. With this piece it refuses only on a second `Change`. Does that form also take an appended note, or is SOURCE-WATCHER's Amendment 8 enough?
- OP-12 (architect form gate; `docs/PREREGISTRATION-TEMPLATE.md` §10): Amendment 8 is drafted as class 1, a post-result amendment to a merged form made by a later piece, with Amendment 7 as precedent. If no class fits, it goes to the human.

## Files read

**`D:/wt-data/findd-form-1205/ref/`** (all whole): finding-d-architect-read.md, ADV-2026-12-05-49.md, ADV-2026-12-05-50.md, ADV-2026-12-05-43.md, human-part-ad-answers-2026-12-05.md, own-commit-branches-per-file.txt, SIZES.txt.

**Main, `D:/wt/read-1205m`:**
- kernel/README.md: the Owner's index section.
- engine/README.md: the Owner's index section.
- docs/PREREGISTRATION-TEMPLATE.md: whole.
- .claude/agents/architect.md: whole.
- governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md: whole.
- docs/adr/ADR-035-dataset-session-ended-control-plane-event.md: whole.
- kernel/src/skp.rs: `OpenRecord` through `open_under`'s end and `describe`'s head; `host_minted_crs_assertion` and `host_minted_identity_declaration`; `SkpHost::cancel` and the open registry's `cancel`; K15's fixture and test; searches for test names, `record_step` and markers.
- kernel/src/project/mod.rs: `open_project` around its `open_under` call; a search for the cancel mapping and `open_error_of`.
- kernel/src/lib.rs: a search for `open_cancellable`'s signature.
- kernel/tests/source_watch_ordering.rs: the head through GS2; a search for the rest.
- kernel/tests/injected_watch/mod.rs, kernel/tests/watch_support/mod.rs and kernel/tests/watcher_first_read_windows.rs: whole.
- engine/src/watch.rs, engine/src/error.rs and engine/src/cancel.rs: searches. engine/src/crs.rs and engine/src/identity.rs: searches for derives.
- frontends/shell/src/admission/RefusalBlock.tsx, RefusalBlock.test.tsx and formatRefusal.ts: whole.
- frontends/shell/src/admission/AdmissionPanel.tsx and AdmissionPanel.test.ts: searches.
- frontends/shell/src/project/openProject.ts: whole.
- frontends/shell/src/console/ConsolePanel.tsx: `ConsoleRow`. consoleViewModel.ts: a search.
- frontends/shell/src/App.reopen.test.tsx: the client mock, the harness and T-11 to T-12.
- frontends/shell/src: searches for `RefusalBlock` uses, `refusalGuidance`, `logSessionEvent` and the session log. frontends/shell/src-tauri/src (commands.rs, lib.rs, state.rs): a search for the session log.
- KNOWN-LIMITATIONS.md: items 23 to 28, 56 to 58, 74 and 75; the tail of the v0.1.0 section with item 85; numbering by search.
- governance/AUTONOMY.md: §21c.
- state/briefs/source-change-watcher-brief.md: its first 20 lines, found by search.
- state/directives/2026-09-24-watcher-sight.md: a search, with no match.
- governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md: a search.
- governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md: the Gates and Posture lines.
- governance/forms/frontends/TEXT-ID-REOPEN-WITH-A-RECORDED-DECLARATION-PREREGISTRATION.md and governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md: the posture lines found by search.

**`release/v0.2`, `D:/wt/read-1205r`** (marker searches only): kernel/src/skp.rs, kernel/tests/source_watch_ordering.rs, KNOWN-LIMITATIONS.md, frontends/shell/src/admission/RefusalBlock.tsx, RefusalBlock.test.tsx, AdmissionPanel.tsx, frontends/shell/src/App.reopen.test.tsx, governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md.

REPORT PATH: state/drafts/2026-12-05-open-tried-once-more-after-a-notification-before-admission-form-lead-data-draft.md

No call was refused.
