# Preregistration: an open is tried once more after a change notification before admission (`open-tried-once-more-after-a-notification-before-admission`), the kernel half

*Committed by the custodian on 2026-12-11 under ADV-2026-12-11-02 item 1 (`state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-02-the-retrys-form-committed-the-architects-form-gate-next-q-2-q-5-q-6-and-q-8-answered-a-direction-for-q-1.md`), from lead-data's draft as filed at 83c90bd0 (`state/drafts/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-lead-data-draft-to-the-approved-words.md`): the draft's text from its heading to the end of its list of files read. The changes of that ruling's items 2 to 5 are put in by the custodian and no other, each citing its item: in §1a, the line on AD2's row; in §2b, the item's number and place, its words not ruled now with the advisor's two directions, and the merge of `release/v0.2`; in §9, the Operator line, the base in the Order and the line on the owner's index; the item's heading and number; the branches the code waits for; and the answers under Q-2, Q-5, Q-6 and Q-8. The draft's notes on its own state, that it is a draft and not committed and that it goes to the advisor first, speak of the draft as filed. By item 1 of the same ruling the architect's form gate goes out now, which replaces the first line of §9's Order for the form gates only; the reviewer's form gate follows it; no code is written before both have closed and the advisor has confirmed the base. Append-only from this commit.*

*Proposed path: `governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md`. This is a draft for the advisor (ADV-2026-12-10-36 item 3). It is not committed.*

## Header

- **Title.** When a change notification arrives between arming the watch and admission, the open is tried once more from the start. A notification in the second attempt refuses the open, as today.
- **Authority.** The human's approval and the advisor's rulings are cited by id and item and not reproduced. Each ruling is the advisor's under the delegation of 2026-11-13, not the human's words.
  - **The human's approval.** `state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md`, whose text holds, verbatim, "approved ADV-2026-12-06-37".
  - **The approved draft.** `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-37-for-the-humans-approval-whether-rule-4-of-the-watcher-brief-is-narrowed-so-the-open-is-tried-once-more-not-the-humans-words.md`, items 1 to 4.
  - **The rulings that place it:**
    - ADV-2026-12-10-36 item 3;
    - ADV-2026-12-10-39 items 2 and 4;
    - ADV-2026-12-05-49 items 2 to 5;
    - ADV-2026-12-05-50 item 1;
    - ADV-2026-12-05-53 items 1 to 7;
    - ADV-2026-12-06-09 item 2;
    - ADV-2026-12-06-35 items 7 and 8.
  - **The human's rule of 2026-11-23**, item 5, its line on a new piece that touches a file a held piece changes (`state/directives/2026-11-23-the-humans-message-never-idle-product-first-what-to-build-now-the-pauses-lifted-for-product-pieces-what-does-not-change.md`).
  - **The architect's reads**, whose claims are the architect's:
    - `state/consults/2026-12-05-part-ad-finding-d-online-only-open-refused-architect-read.md`;
    - `state/consults/2026-12-06-finding-d-the-three-ways-read-again-with-the-labs-leads-architect.md`, §3, §4 and §6.
  - **Leads, not Authority.** The human's lab results are leads (approved draft, item 4). Nothing in this form rests on them.
- **The shell half** is a node of its own (ADV-2026-12-06-35 item 8). Its form is `governance/forms/frontends/FINDING-D-SHELL-HALF-REFUSAL-GUIDANCE-TRUE-AT-AN-OPEN-PREREGISTRATION.md`. It is done (PLAN, PR 397). This form changes nothing under `frontends/`.
- **Drafted by** lead-data, by reading only, on the custodian's brief. It reads main at 38682569 (`D:/wt/read-1211r`). References are by path, symbol, section and test name, and none carries a line number.
- **Committed before any code.** The draft goes to the advisor with its open points before it is committed. Nothing is built before both form gates close and the advisor names the branch the code is built on (ADV-2026-12-10-39 item 2).
- **Append-only once committed.** An amendment written after any outcome has been seen says so in its first line, and states what work it touches or invalidates.
- **The cause is not established** (ADV-2026-12-05-49 item 2). Every text of this piece says only that the refusal "fits the observation of the sitting of 2026-12-05" (verbatim, ADV-2026-12-05-49 item 2). No text says the refusal is caused by a download or a fetch.
- **Not in v0.2** (approved draft, item 3; ADV-2026-12-10-39 item 2). It is a piece on main, with the full form and both gates.

## §0. Disclosure

1. **What the form rests on, checked at 38682569:**
   - **`SkpHost::open_under` (`kernel/src/skp.rs`)** mints a `DatasetHandle`, a latch and a sink. It arms through `self.arm.arm` before `catalog.open_cancellable`. At admission it refuses on a recorded signal, in two arms:
     - **the `Watching` arm** refuses when a signal is recorded or `resolves_unchanged()` is false. It removes the entry, drops the watch, reads the settled signal, and refuses by its kind. When no signal is recorded, it falls back to `SourceCoverageLost`;
     - **the `ChecksOnly` arm** refuses on a signal recorded before the outcome.
   - **A `Change` refuses through `engine_error_of_pre_admission_signal`.** Its detail is, verbatim: "[P6 placeholder] a notification arrived for this source before admission".
   - **The action label is dropped there.** `WatchSignal::Change { action }` (`engine/src/watch.rs`) carries the label, and `engine_error_of_pre_admission_signal` matches `Change { .. }` and discards it.
   - **Other refusals.** An `open_cancellable` error returns at once, after the arm outcome is dropped. A close race returns `skp.unknown_dataset`.
   - **The project route.** `Projects::open_project` (`kernel/src/project/mod.rs`) calls `host.open_under(req, &cancel)`. It maps any error to `OpenFailure::Cancelled` once the token is cancelled, and to `OpenFailure::Open(e)` otherwise. So Open project takes the retry with no change in that file.
   - **The shell half is on main.**
     - `RefusalBlock` withholds guidance when `atOpen` is set and the code is in `SESSION_ENDED_GUIDANCE_CODES`, which holds `engine.source_changed` and `engine.source_coverage_lost`.
     - `AdmissionPanel` passes `atOpen`, and `ConsolePanel` passes it for its `open_dataset` and `open_project` rows.
     - So this half carries none of my draft's old §2b.
   - **The session log is written by the shell alone.** It goes through `SessionLog` (`frontends/shell/src-tauri/src/state.rs`), `binding_log_session_event` and `logSessionEvent`. The open path logs only refusals: `admission-refused` in `admitDataset.ts`, and `reopen-refused` in `openProject.ts`.
   - **What the kernel writes.** Its only always-on record is its standard error, through `eprintln!`. The precedents are the sink's line in `open_under` and the post-check line in `kernel/src/lib.rs`.
   - **No console in a release build.** `frontends/shell/src-tauri/src/main.rs` sets `windows_subsystem = "windows"` under `not(debug_assertions)`. Nothing in `frontends/shell/src-tauri/src` redirects standard error (a search finds no match).
2. **Rule 4, narrowed by the human's choice** (ADV-2026-12-05-53 item 1; the architect's consult of 2026-12-06, §6).
   - The source-change watcher brief's rule 4 reads, verbatim (`state/briefs/source-change-watcher-brief.md`, rule 4, its words after the bold label): "the watcher is armed before the descriptor is read; any signal between arming and admission refuses the open."
   - Its case (e) reads, verbatim: "(e) Signal between arm and admission → open refused."
   - The human approved ADV-2026-12-06-37, whose item 1 narrows rule 4 in one way: the open is tried once more.
3. **Not established, and not claimed:**
   - whether the platform raises a notification under the parent filter when the cloud client downloads a file it holds online only;
   - which action fired at the sitting;
   - whether the engine's read brings the whole file to the machine, or only part of it;
   - whether a download that goes on after admission can end a session.

   No probe is made (approved draft, item 4).
4. **Hypothesis H-W, for the Windows test only.** An in-place rewrite of the test's own file, with the same bytes, yields a `Change` on the first attempt's watch. The precedents are SOURCE-WATCHER A1 and A13. The discriminator is W-R1's own assertion that the first attempt's sink received a `Change`.
5. **Hypothesis H-C.** Each attempt reads the file anew, and nothing read by the first attempt is held by the engine for the second. By the code, `Dataset::open_inner` builds a new `ConnectionPool` for every open. The gates check it. The discriminator is K-R1c.
6. **Fixture-drive confound: none.** Nothing is measured.

## §1. What this may and may not claim

- **May claim** (approved draft, items 1 and 2):
  - An open that records a `Change` before admission, and is not cancelled, is thrown away whole and made once more from the start, with a new watch armed before anything is read. This holds for Open GeoParquet and for Open project's data step.
  - Nothing is admitted from an attempt that met a signal. What is admitted was read after its own watch was armed.
  - A signal in the second attempt refuses the open, and the refusal is today's. There is no third attempt, no wait and no timer.
  - A `CoverageLost` before admission, the coverage-lost fallback, an engine refusal, the close race and a cancelled open are not tried again.
  - After admission, rule 5 stands: a signal ends the generation, and nothing reloads by itself.
  - When the second attempt succeeds, the reply and the events are those of an open that succeeded at once. The kernel writes one trace line when a second attempt is made (see Q-1 for where it goes).
- **May not claim:**
  - that a download by the cloud client raises a notification, or caused the refusal of 2026-12-05;
  - anything about a download after admission;
  - that the retry was run on a real online-only file (§1a);
  - any timing, latency, cost or `docs/08` row (ADR-018);
  - anything from the human's lab results, which are leads;
  - anything off Windows beyond what KNOWN-LIMITATIONS item 24 says.
- **Wire change: none.** No SKP code, member, literal or fixture changes. `protocol/` has an empty diff. MCP is unchanged.
- **User-visible strings: none added, none reworded.**
  - The trace line goes to standard error and is not shown in the window. Its words are the advisor's (ADV-2026-12-05-53 item 3).
  - The engine's message stays: a refusal on the second attempt shows as today (approved draft, item 2). It begins, verbatim (`engine/src/error.rs`, the `Self::SourceChanged` arm): "refused: the source file changed while it was open ({detail})".
- **ADRs: none amended.** Cited: ADR-035 (Decisions 3 and 4, and "What this ADR does not decide"), ADR-006, ADR-010 rule 6, ADR-016 Amendment 1, ADR-018, ADR-019, ADR-020.
- **Left by this piece, named:**
  - two `Change` signals in a row, one in each attempt, refuse;
  - a `CoverageLost` before admission refuses with no second attempt (ADV-2026-12-05-49 item 4);
  - a record that arrives after the first attempt's admission ends the session, as today (the architect's consult of 2026-12-06, §3 (c));
  - partial hydration by the engine's read can give a second refusal (the same consult, §3 (a));
  - the engine's message at an open, as above;
  - a Cancel while the cloud client downloads: KNOWN-LIMITATIONS item 75, unchanged and true for each attempt.

### §1a. The gap, declared (approved draft, item 4)

The human's words, byte-copied and marked verbatim. The quotation names the cloud client, as the human typed it:

```
4. **What is not shown.** My lab's results are leads. This project makes no run in a OneDrive folder, so the piece declares as a gap that the retry was not run on a real online-only file. I sight AD2 again at a sitting after it merges.
```

- The human sights AD2 again at a sitting after the merge. AD2's row is on main's `frontends/shell/MANUAL-WALKTHROUGH.md`. This piece changes no walkthrough row: AD2's row already expects the open to end with the map shown, so it stays true (Q-8, answered by ADV-2026-12-11-02 item 5).
- No probe and no run in a folder the cloud client syncs.

## §2. The change

### §2a. Kernel (`kernel/src/skp.rs`)

1. **Shape.**
   - Today's body of `open_under`, from `DatasetHandle::mint()` to its end, becomes a private method:
     ```
     fn open_attempt(&self, path: &str, assertion: Option<spatial_engine::CrsAssertion>, identity: Option<spatial_engine::IdentityDeclaration>, cancel: &CancelToken) -> Result<OpenDatasetResponse, AttemptRefusal>
     ```
   - `open_under` keeps its signature, its `pub(crate)` visibility and its two callers, `open_dataset` and `Projects::open_project`. It:
     1. mints the assertion and the identity once;
     2. calls `open_attempt`;
     3. on `Err(AttemptRefusal::ChangeBeforeAdmission { action, .. })` with `!cancel.is_cancelled()`, writes the trace line (item 5), then calls `open_attempt` once more with clones of the same assertion and identity;
     4. on any other refusal, maps it to its `SkpError`.
   - The second attempt's result is returned as it is, whatever its kind. There is no loop, no sleep, no timer and no wait.
2. **The typed internal result.** The decision never matches an error's code, message or `Display`. The type is private, with no `pub` item:
   ```
   enum AttemptRefusal { ChangeBeforeAdmission { action: &'static str, error: SkpError }, Other(SkpError) }
   ```
   - `ChangeBeforeAdmission` is built at exactly two sites, both from a `WatchSignal::Change { action }` read from the latch:
     - the `Watching` arm's refusal, when the signal settled after the watch's drop is a `Change`;
     - the `ChecksOnly` arm's refusal, when the recorded signal is a `Change`.
   - Every other refusal is `Other`:
     - a recorded `CoverageLost`;
     - the fallback when no signal is recorded (SOURCE-WATCHER Amendment 5 item 1);
     - an `open_cancellable` error;
     - `skp.unknown_dataset` from the close race.
   - Each `SkpError` is the one today's code returns, byte for byte.
3. **What each attempt is.** Each attempt has its own `DatasetHandle`, latch, sink and watch. A refused attempt does what today's refusal does:
   - its catalog entry is removed;
   - its watch is dropped, which joins its threads, before `open_attempt` returns;
   - it mints no `SessionRef` and no generation;
   - it inserts no `OpenRecord`;
   - it sends no event.

   So the second `arm()` runs only after the first attempt's watch is dropped, and one call never holds two watches.
4. **What the order of arming and admitting keeps** (ADV-2026-12-05-49 item 4; ADV-2026-12-05-53 item 1, in so many words). No open is admitted with a signal between that attempt's arming and its admission:
   - The admitted attempt's own watch was armed before its own `open_cancellable` began. That watch recorded nothing, and `resolves_unchanged()` was true, up to its own admission.
   - Nothing the refused attempt read is kept. The admitted `Dataset`, its descriptor and its admission record are read wholly by the admitted attempt (H-C).
   - An admitted open has one watch, armed once and never re-armed.
5. **The trace line** (approved draft, item 2; ADV-2026-12-05-53 item 3; ADV-2026-12-06-09 item 2).
   - **Shape.** One `eprintln!` line, written when a second attempt is made and before its `arm()`. This follows the sink's line in `open_under` and the post-check line in `kernel/src/lib.rs`.
   - **What it carries.** The first attempt's action label, and nothing else: no path, handle, session reference, user name or duration (round 21 rider (b); ADR-018).
   - **Its words** are a placeholder, `<TRACE-LINE>`, for the advisor. The draft:
     ```
     an open was tried once more: a change notification ({action}) arrived for its source before admission
     ```
   - **What it does not reach.** A release build has no console, so the line does not reach the session log or any file there (Q-1).
6. **What the window sees.**
   - When the second attempt is admitted, `OpenDatasetResponse` is `{ dataset, session }` from that attempt, the same type as an open admitted at once. No event is sent, the catalog holds one entry, and nothing names the first attempt.
   - When the second attempt is refused, its `SkpError` is today's, byte for byte.
   - The session log holds what it holds today: nothing for an admitted open, and one `admission-refused` or `reopen-refused` line for a refused one.
7. **Unchanged:**
   - `engine/` and `protocol/`: empty diffs;
   - `frontends/`: an empty diff, the shell half included;
   - `kernel/src/project/mod.rs` and `kernel/src/session_history.rs`;
   - the watch's filter, mapping and constants;
   - `engine_error_of_pre_admission_signal`, and every code and detail;
   - the descriptor's pre-check and post-check;
   - the sink's `Admitted` arm and every route after admission;
   - `close_dataset`;
   - `begin_open` and the cancel key (one key per call; both attempts run under it).
8. **Cost, stated and not measured.** On the retry path only, the open's reads before admission run twice, the identity work among them. The architect's consult of 2026-12-06 (§6) reports a lead that this path runs on every first open of an online-only file. That is a lead and is not claimed. No `docs/08` claim is made.
9. **SOURCE-WATCHER-PREREGISTRATION §2b**, admission step 1, takes an appended amendment, read beside it. Its text is given at the end of this form.

### §2b. KNOWN-LIMITATIONS (on main)

- One item, number 86, the last item of the file: it is appended after item 79, in the section of what is on main and in no release (Q-2, answered by ADV-2026-12-11-02 item 2). ADV-2026-12-05-53 item 5 ruled 86, and the advisor found it free on main and on each of the nine waiting branches it read. At 38682569 the highest number is 85, in the v0.1.0 section, the last item is 79, and 86 is not used.
- The words given at the end of this form are a draft for the advisor, who makes them theirs (ADV-2026-12-05-49 item 4). They say what is left after the retry.
- **Its words are not ruled now** (ADV-2026-12-11-02 item 2). The form carries them as lead-data drafted them, marked as a draft. The advisor rules them at the worker's head, before the build gates, so that both build gates read ruled words against code that exists. The advisor's two directions for them meanwhile:
  - the draft's sentence on the sitting says that a refusal at the sitting fits the observation of the sitting, which says nothing; what fits is that an open is refused when a change is reported before the open is complete;
  - the item names OneDrive, as AD2's row and the v0.2 item do.
- **Its relation to the v0.2 item** (ADV-2026-12-10-39 items 2 and 4):
  - The v0.2 item, number 76 on `release/v0.2`, is ruled and is not drafted here.
  - When `release/v0.2` is merged into main, and if this piece is on main by then (ADV-2026-12-11-02 item 2), this item takes that item's place: the merge keeps this item and does not carry v0.2's item 76 onto main.
  - The form names no number for that merge: the advisor rules the numbers at that merge, with the file's state then (ADV-2026-12-11-02 item 2).

### §2c. Portability (the template's conditional section)

- **Owning boundary:** the kernel's admission, over the engine's `PlatformWatch`.
- **Windows:** the second attempt applies.
- **macOS and Linux:** `PlatformWatch::arm` returns `ChecksOnly` and records no signal (item 24), so no `Change` is recorded before admission and the second attempt never runs in the product.
- **Tests:**
  - The Tier-1 tests are platform-neutral. They run on the CI entries that run GS1 and GS2 (the grandparent form, §4).
  - K-T1 is platform-neutral.
  - W-R1 is `#[cfg(windows)]`.
- No deferral, and no new user-visible reduction.

## §3. Fixtures, with outcomes predicted before any run

| Fixture | Use | Predicted |
|---|---|---|
| `write_geoparquet` output in `target/fixtures/source-watch-ordering/` (that file's `fixture` helper) | K6, GS1, GS2, K-R1, K-R1b, K-R1c, K-R2, K-R2b, K-R2c, K-R3 | as §4 |
| K-R1c's second fixture, written with another `features` value to the same path inside the second `arm()` | K-R1c | `describe.row_count` is the second fixture's |
| `write_geoparquet` output in a per-test folder under the tests' own temporary folder, as `watcher_first_read_windows.rs` does; never a folder the cloud client syncs | W-R1, K-T1, K-R4 | W-R1 writes the file's own bytes back, so sha256 is equal before and after |

Every fixture is hash-verified before and after. No corpus file is edited.

## §4. Tests and their mutations

**Test support, `kernel/tests/injected_watch/mod.rs`.**
- `fire_on_next_arms(path, signal, n)` queues `signal` for each of the next `n` `arm()` calls for `path`, in both the `Watching` and the `ChecksOnly` branch.
- `fire_on_next_arm` becomes `n = 1`, with the same behaviour.
- `arm_count(path)` counts every `arm()` call for `path`.
- These are test-module functions, not crate items.

**Kernel, Tier 1, `kernel/tests/source_watch_ordering.rs`.** Each row is a claim (C1 to C8).

| Test | Claim | Asserts | Mutation, and the failure expected |
|---|---|---|---|
| K6 `a_signal_between_arming_and_admission_refuses_the_open` (changed) | C3 no third attempt; C8 a second refusal shows as today | A `Change` is queued on 2 arms. Refused with `engine.source_changed`, and `fields.detail` byte-equal to today's literal; `arm_count` is 2; no event within 100 ms; no catalog entry; a later signal-free open admits. | (a) Retry while a `ChangeBeforeAdmission` comes back, in a loop or up to 3 attempts: fails at `expect_err`, because the third attempt admits. (b) A second refusal returned with another detail: fails at the detail assertion. Today's two recorded mutations stand. |
| GS1 `a_signal_recorded_before_a_checks_only_outcome_refuses_the_open` (its helper changed for the `Change` case only) | C3 on the `ChecksOnly` path | A `Change` is queued on 2 arms. Refused with `engine.source_changed`; `arm_count` is 2; no entry; no event. | Its recorded mutation stands. |
| K-R1 `one_change_before_admission_is_tried_once_more_and_the_second_attempt_is_admitted` (new) | C1 one more attempt; C2 nothing admitted from the met attempt; C7 the window says nothing of the first | A `Change` is queued on 1 arm. `open_dataset` is `Ok`; `arm_count` is 2; `catalog().names()` is exactly the returned handle; no event within 100 ms; `describe.coverage.state` is `Watching`; `viewport_query` is `Ok`. | (1) `open_under` returns the first attempt's refusal: fails at `expect("admitted on the second attempt")`. (2) On a `ChangeBeforeAdmission`, the first attempt's catalog entry is not removed: fails at the one-entry assertion. |
| K-R1b `one_change_before_a_checks_only_outcome_is_tried_once_more_and_admitted_checks_only` (new) | C1 on `ChecksOnly` | The same on a `ChecksOnly` path. `Ok`; 2 arms; one entry; no event; `coverage.state` is `ChecksOnly`. | The `ChecksOnly` arm's `Change` refusal is built as `Other`: fails at the `expect`. |
| K-R1c `the_admitted_open_holds_what_its_own_attempt_read_after_its_own_arming` (new) | C2 everything admitted was read after its own watch was armed | A local arm wraps `InjectedArm`. Arm 1 has a `Change` queued. Inside arm 2, after delegating, it rewrites the file with the second fixture. Asserts `Ok`, and `describe.row_count` is the second fixture's. | The second attempt reuses the first attempt's `Dataset` instead of calling `open_cancellable`: fails at the `row_count` assertion. |
| K-R2 `a_coverage_loss_before_admission_is_not_tried_again` (new) | C4 | A `CoverageLost` is queued on 1 arm. Refused with `engine.source_coverage_lost`; `arm_count` is 1; no entry; no event. | The second attempt is taken on any recorded signal: fails at `expect_err`, because the second attempt admits. |
| K-R2b `the_coverage_lost_fallback_is_not_tried_again` (new) | C4 | A local `ArmedWatch` returns `false` from `resolves_unchanged()` and delivers nothing. This is the fallback of Amendment 5 item 1, and the double breaks `ArmedWatch`'s contract on purpose; the architect's gate judges it under the seam rule. Refused with `engine.source_coverage_lost` and the fallback detail; `arm_count` is 1. | The fallback is built as `ChangeBeforeAdmission`: fails at the arm count. |
| K-R2c `an_open_the_engine_refuses_is_not_tried_again_even_with_a_change_recorded` (new) | C4 | A `Change` is queued on 1 arm for a path that is a directory. Refused with the engine's own code for it (`EngineError::IdentityOrdinalPartitionedUnsupported` by `Dataset::open_inner`); `arm_count` is 1. | Any refusal is retried once a `Change` is recorded: fails at the arm count. |
| K-R3 `a_change_before_admission_of_a_cancelled_open_is_not_tried_again` (new) | C4, an open the user cancelled | A local arm delivers a `Change` inside `arm()`. Its watch's `resolves_unchanged()` cancels the open's key through `SkpHost::cancel`, with a `CancelRequest` naming the open's cancel key, then returns `false`. The host is reached through a `OnceLock<Weak<SkpHost>>` set after construction. Refused with `engine.source_changed`; `arm_count` is 1. | The `!cancel.is_cancelled()` condition is dropped: fails at the arm count, because the second attempt runs and refuses with `engine.cancelled`. |

**Rule 5 (C5)** is unchanged and pinned by K1, K3, K9 and K10, and by the sink's `Admitted` arm (§2a item 7). The mutation that would break it is K10's recorded one. No new test is needed.

**C3's "no wait and no timer"** has no test that can observe it. The gates read `open_under` and `open_attempt`, and §8 item 3 blocks on sight.

**Kernel, the project route: new file `kernel/tests/open_project_retry.rs`.**

| Test | Claim | Asserts | Mutation |
|---|---|---|---|
| K-R4 `an_open_project_whose_data_step_meets_one_change_before_admission_opens_on_the_second_attempt` | C1 and C7 through Open project, the AD2 route | Built on `project_reopen_skp.rs`'s rig, with `InjectedArm` in place of `watch_support::no_watch_arm()`. After a save and a close, a `Change` is queued on 1 arm, then `open_project_command` runs. The reply is the opened project; `arm_count` for the data file is 2; no event. | `open_under` returns the first attempt's refusal: fails at the reply's `expect`, with `engine.source_changed`. |

**Kernel, the trace: new file `kernel/tests/open_retry_trace.rs`.**

| Test | Claim | Asserts | Mutation |
|---|---|---|---|
| K-T1 `a_second_attempt_writes_one_trace_line_carrying_the_first_attempts_action` | C6, the trace's record of two attempts | The test runs again as a child process with `--exact`, `--nocapture`, `--test-threads=1` and an environment variable, as `session_history_crash.rs::an_aborted_process_keeps_every_step_it_was_told_was_recorded` does. The child makes four opens: one clean; one with `Change { action: "added" }` on 1 arm (admitted); one with `Change { action: "removed" }` on 2 arms (refused); one with `CoverageLost` on 1 arm (refused). It prints each returned handle on standard output. The parent reads the child's standard error to its end on a reader thread, and waits for it on a channel within `CHILD_WAIT`, killing the child at the ceiling. It asserts exactly two `<TRACE-LINE>` lines, in order, carrying `added` then `removed`, and that no line holds the fixture's path or a returned handle. | (a) The line is deleted: fails at the count (0). (b) The line is written at every open: fails at the count. (c) A fixed action label: fails at the action assertion. |

**Kernel, the real watch on Windows: new file `kernel/tests/pre_admission_retry_windows.rs`, `#![cfg(windows)]`.** This is the engine-to-kernel seam from the real shape (ADV-2026-12-05-49 item 4).

| Test | Claim | Asserts | Mutation |
|---|---|---|---|
| W-R1 `a_file_rewritten_between_arming_and_admission_is_opened_on_the_second_attempt` | C1 and C2 through `PlatformWatch` | The test's `SourceWatchArm` delegates to `PlatformWatch`. On its first `arm()` only, it: wraps the sink so that each signal is forwarded and also reported on a channel; once `PlatformWatch::arm` has returned, rewrites the file in place with its own bytes; and waits on the channel within `REWRITE_SIGNAL_WAIT`, panicking at the ceiling. Asserts: the first attempt's sink received a `Change` (H-W); `open_dataset` is `Ok`; 2 arms; one catalog entry; `coverage.state` is `Watching`; no event within `BOUNDED_WAIT`; the file's sha256 is unchanged. The sequence repeats `<W-R1 repeats>` times on fresh files (Q-7). No probe, no sleep or poll, and no folder the cloud client syncs. | `open_under` returns the first attempt's refusal: fails at `expect("admitted on the second attempt")`, with `engine.source_changed`. |

**Unchanged, expected green:**
- GS2;
- K15 (in-crate, `CoverageLost`, no second attempt);
- K1 to K5 and K7 to K14;
- the close-race tests in `kernel/src/skp.rs`;
- `watcher_first_read_windows.rs`;
- the shell half's tests;
- `e2e/source-changed.mjs` and `e2e/source-watch-idle.mjs`.

**Caller grep for the PR body:** `AttemptRefusal`, `ChangeBeforeAdmission`, `open_attempt`, `fire_on_next_arms`, `arm_count`.

## §5. Predictions, what is declared unchanged, invalidators and falsification

- **Predictions** (a wrong one is a result):
  - P-1: every §4 test passes at the head, and each fails by name under its mutation.
  - P-2: at the base, with only §4's tests applied:
    - K-R1, K-R1b, K-R1c, K-R4 and W-R1 fail at their `expect`, because the open is refused;
    - K6 and GS1 fail at their arm count (1 where 2 is asserted);
    - K-T1 fails at its count (0);
    - K-R2, K-R2b, K-R2c and K-R3 pass.

    This shows that the second attempt is what admits.
  - P-3: W-R1's first attempt receives a `Change` within `REWRITE_SIGNAL_WAIT` (H-W).
- **Declared unchanged:**
  - §2a item 7;
  - `engine/`, `protocol/` and `frontends/` have empty diffs;
  - both lockfiles and the Tauri capabilities.
- **Invalidators** (any one stops the piece):
  - a `pub` item, a test-only `pub` item, a wire member, an SKP code or a user-visible string is needed. For the trace this goes to the advisor before the form gates close (ADV-2026-12-05-53 item 3);
  - the decision needs a match on an error's code or text;
  - a second attempt needs the latch held across attempts, or two watches standing at once;
  - the descriptor checks need a change;
  - W-R1 cannot get its `Change` without a probe, a sleep, a poll or a cloud-synced folder;
  - W-R1's second watch receives a record from the test's own rewrite, refusing the second attempt or ending the session (the architect's consult of 2026-12-06, §4). This is recorded as class 2 with the run named, and no assertion is weakened.
- **Falsification:** an admitted open can be shown to hold a read made before its own watch was armed, or made by a refused attempt.

## §6. Instruments

Assertions only: codes, details, arm counts, catalog names, events, `describe` values, a child process's standard-error lines. No measurement, no duration, no `docs/08` row.

## §7. Declared values and ceilings (ADR-010 rule 6)

| Value | Declared | Bounds |
|---|---|---|
| Attempts per open call | at most 2: one second attempt, only after a `Change` recorded before admission, on an open not cancelled | fixed by `open_under`'s shape; no named constant |
| Watches standing per open call | at most 1 at a time | the first is dropped before the second arm |
| Trace lines per open call | at most 1 | written only when a second attempt is made |
| `REWRITE_SIGNAL_WAIT` | 10 s, tests only, after `WATCH_TEST_WAIT` (SOURCE-WATCHER §7) | a harness ceiling, not a claim |
| `BOUNDED_WAIT` in W-R1 | 5 s, as in `watcher_first_read_windows.rs` | a harness ceiling, not a claim |
| `CHILD_WAIT` in K-T1 | 60 s, the ceiling of `session_history_crash.rs`, held as a channel wait with no poll | a harness ceiling, not a claim |
| `<W-R1 repeats>` | the architect's form gate proposes it (Q-7) | — |

**Budget, by §21c's counting (insertions plus deletions over non-generated code and tests). Every figure is an estimate:**

| File | Lines (estimate) |
|---|---|
| `kernel/src/skp.rs` | 70 to 110 |
| `kernel/tests/injected_watch/mod.rs` | 25 to 40 |
| `kernel/tests/source_watch_ordering.rs` | 170 to 240 |
| `kernel/tests/open_project_retry.rs` (new) | 120 to 170 |
| `kernel/tests/open_retry_trace.rs` (new) | 90 to 130 |
| `kernel/tests/pre_admission_retry_windows.rs` (new) | 110 to 150 |
| **Total** | **about 585 to 840 across 6 code and test files**; final figure `<final §21c figure>` |

- **Against §21c:** the bound is 150 lines across 8 files, so the piece is over the line bound.
- **Full form either way:** it alters a stated guarantee, rule 4 and case (e), so §21a's full form applies whatever its size.
- **Outside the count:** this form, SOURCE-WATCHER's amendment, `KNOWN-LIMITATIONS.md` and `kernel/README.md`'s owner's index.
- **An overrun** is recorded as class 8. This section is never edited.

## §8. Block-on-sight

1. A second attempt after anything other than a `Change` recorded before admission: a `CoverageLost`, the fallback, an `open_cancellable` error, `skp.unknown_dataset`, or a cancelled open.
2. More than one second attempt per open call, or a loop.
3. A wait, a sleep, a timer, an `Instant` or a poll in `open_under` or `open_attempt`.
4. The decision made by matching an `SkpError`'s code or message, or an `EngineError`'s `Display`.
5. Anything kept from a refused attempt: its catalog entry, handle, latch, watch or `Dataset`.
6. A `SessionRef` or a generation minted, or an event sent, for a refused attempt.
7. A second `arm()` before the first attempt's watch is dropped.
8. A trace line holding a path, handle, session reference, user name or duration; more than one per open call; one on an open admitted at once; any text of it naming a download or a cause.
9. A user-visible string added or changed.
10. Any diff in `engine/`, `protocol/`, `frontends/`, or the descriptor checks.
11. A `pub` item, or a test-only `pub` item.
12. A sleep or poll in a test in place of a signal or an order, a probe, or any file in a folder the cloud client syncs.
13. Any text saying the refusal is caused by a download, or that the cause is established.
14. Any timing or `docs/08` claim.
15. SOURCE-WATCHER's form changed other than by an appended amendment.

## §9. Gates

- **Architect form gate:**
  - It reads ADR-035 whole and says whether it constrains the second attempt. Lead-data's finding is that it does not:
    - Decision 4 mints one reference per successful open, and only the admitted attempt mints;
    - Decision 3's rule of no live generation, no end, holds for a refused attempt;
    - its "What this ADR does not decide" lists, verbatim, "re-arm, reload or a restored generation".
  - The constraint lies in rule 4 and case (e), which the human narrowed, and in SOURCE-WATCHER §7 and §8 item 6 (Amendment 8).
  - It proposes where the trace line is written (ADV-2026-12-05-53 item 3; Q-1).
  - It answers Q-3, Q-4 and Q-7.
  - It checks §8 one by one, and: docs/01 (both attempts stay cancellable, no blocking wait); docs/02 and docs/10 (no wire change); ADR-006 (the open's class is unchanged); ADR-018; the seam rule (W-R1 and K-R4 from the real shape).
- **Reviewer form gate:** the form against the code at the base the advisor names, every test name and mutation, the amendment's text, and the item's comment, symbol by symbol.
- **Build gates, both:** the full diff, and each §4 mutation applied, run, recorded by name at a named commit, and reverted.
- **Posture, each gate** (ADV-2026-11-29-06 item 2). Each gate says "changes nothing", "changes" (with what) or "cannot say" for:
  - (a) what docs/09 covers, read whole;
  - (b) how the data plane admits a consumer (ADR-019, ADR-020);
  - (c) what the page may call: the app's commands and the files under `capabilities/`.

  This draft expects "changes nothing" for all three. The gates decide.
- **Suites, green first:** `cargo test` for `spatial-kernel` (W-R1 on Windows); `verify-mutation` over §4; CI's `node --test` scripts suite.
- **Operator:** the human sights AD2 again at a sitting after the merge (approved draft, item 4). This piece changes no walkthrough row: AD2's row already expects the open to end with the map shown, so the row stays true. What the human records at AD2 at that sitting goes on that sitting's own sheet, in the advisor's words, ruled when that sitting is prepared and Q-1 is settled (ADV-2026-12-11-02 item 5).
- **Order** (the human's rule of 2026-11-23, item 5; ADV-2026-12-10-39 item 2):
  - The form gates go out when a gate slot is free behind PR 369, G3, the reload piece and PR B of milestone 5.
  - The code starts after PR 369 is on main, and after PR 371, because the two share files.
  - The base (ADV-2026-12-11-02 item 4). When PR 369 and PR 371 are on main: if PR 370's branch, `cut/b2-piece-1c-step-3-recovery-offer`, is still not on main, the code is cut from that branch's head and takes main in by git; of the held branches left then, it is the one that changes both code files, `kernel/src/skp.rs` and `kernel/tests/source_watch_ordering.rs`. If PR 370 is on main by then, the code is cut from main. The custodian tells the advisor the heads at that time and the advisor confirms in one line. Before its merge request the piece takes main in, and its item stays the last of the file.
  - The piece merges after every held branch that changes one of its files (see "What it waits for").
- **After the merge:** `kernel/README.md`'s owner's index, pointers only, drafted by lead-data, in the piece's PR:
  - the watcher-arming row gains this form and K-R1 and W-R1;
  - this form joins the list of preregistrations in this module;
  - item 86 joins the declared limits.

## §10. Amendments

*(opens empty; append-only)*

---

## The appended amendment to `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` (draft text)

The form ends with Amendment 7 at 38682569, so this is Amendment 8.

```
### Amendment 8 — <date>, written after this piece's results were seen and after its merge (PR #127, merge commit 9a42af2): §2b's admission step 1 for a `Change`, narrowed by the human's approval of ADV-2026-12-06-37 and read with `governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md`

<Class, by the architect's form gate: the draft proposes class 5, a scope narrowed on a ruling, with class 1's first line.> It changes no code of this piece and reopens none of its gates. The approval is `state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md`, of the draft `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-37-for-the-humans-approval-whether-rule-4-of-the-watcher-brief-is-narrowed-so-the-open-is-tried-once-more-not-the-humans-words.md`, items 1 and 2, cited and not reproduced; the piece is PLAN node `open-tried-once-more-after-a-notification-before-admission`.

1. §2b, "Open and admission", step 1, for a `Change` only, is read with that form's §2a. On an open that is not cancelled, a `Change` recorded before admission refuses the attempt as step 1 says: the catalog entry is removed, the watch is dropped, nothing is minted and nothing is emitted. The open is then made once more from the start, under a new `DatasetHandle`, a new latch and a new watch, armed before anything is read. A signal recorded in that second attempt refuses the open as step 1 says. There is no third attempt, no wait and no timer. A `CoverageLost`, the fallback of Amendment 5 item 1, an engine refusal, the close race and a cancelled open refuse as step 1 says, with no second attempt.
2. Kept: no open is admitted with a signal between that attempt's arming and its admission. Everything admitted was read after its own watch was armed, and nothing a refused attempt read is kept.
3. Rule 5 of the brief stands: after admission a signal ends the generation, and nothing reloads by itself.
4. The brief's case (e), §7's row on re-arms per open and §8 item 6 hold for the second attempt: a signal in it refuses the open, and an admitted open has one watch, armed once and never re-armed. A second attempt arms a new watch for an open not yet admitted, after the first attempt's watch has been dropped.
5. K6 keeps its refusal with a signal on both attempts. The tests of the second attempt are that form's §4.
6. Not changed: §2a; every code and detail; the descriptor's checks; the sink's admitted arm and every route after admission.
```

## The KNOWN-LIMITATIONS item on main, number 86 (draft words, not ruled: the advisor rules them at the worker's head, before the build gates; ADV-2026-12-11-02 item 2)

```
86. **On Windows, an open is refused as changed when the watch reports a change to the file in each of two tries.**
    The app starts watching a file before it reads it. When the watch reports a change to the file before the open is complete, the app sets that try aside, keeps nothing it read, and opens the file once more from the start, with a new watch. If the watch reports a change during the second try too, the open is refused with the code `engine.source_changed`, as an open was refused before the second try was added, and its message still says that the source file changed while it was open. There is no third try. When the watch reports instead that it lost coverage of the file before the open is complete, or when the open was cancelled, the open is not tried again. When the second try opens the file, the window shows nothing of the first, and the file was read twice before it was shown; how long that takes is not measured. A refused Open project at the human's sitting of 2026-12-05, for a project whose data file the cloud client held online-only, fits the observation of the sitting of 2026-12-05; whether the file's download made the watch report a change is not established, and the second try has not been run on a real online-only file. A change the watch reports after the file has opened ends the session, and nothing reloads by itself; whether a download that goes on after the file has opened makes the watch report one is not established.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in <ADV id> on lead-data's draft under ADV-2026-12-05-49 item 4 and ADV-2026-12-10-39 item 2, on the human's approval of ADV-2026-12-06-37 (state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md). It takes the place of the v0.2 item of ADV-2026-12-10-39 item 4 when release/v0.2 is merged into main. The number is the last, so that no other number moves. Where the code does each clause, by symbol: SkpHost::open_under and open_attempt in kernel/src/skp.rs (arming before catalog.open_cancellable; the second try on AttemptRefusal::ChangeBeforeAdmission when the token is not cancelled; a refusal from the second try returned as it is; every other refusal not tried again); engine_error_of_pre_admission_signal (the code and detail of a change before admission); the SourceChanged arm of the engine's message in engine/src/error.rs; the sink's Admitted arm in open_under (an end after admission, no reload). Pinned by, in kernel/tests/source_watch_ordering.rs: a_signal_between_arming_and_admission_refuses_the_open, one_change_before_admission_is_tried_once_more_and_the_second_attempt_is_admitted, the_admitted_open_holds_what_its_own_attempt_read_after_its_own_arming, a_coverage_loss_before_admission_is_not_tried_again, a_change_before_admission_of_a_cancelled_open_is_not_tried_again; in kernel/tests/open_project_retry.rs: an_open_project_whose_data_step_meets_one_change_before_admission_opens_on_the_second_attempt; in kernel/tests/pre_admission_retry_windows.rs: a_file_rewritten_between_arming_and_admission_is_opened_on_the_second_attempt. Not covered: no test downloads an online-only file, and no record observes whether a download raises the watch's notification (approved draft ADV-2026-12-06-37 item 4); a download after the open was not run; the time of the second read is not measured. -->
```

## Files, and the held branches that change them (from `own-commit-branches-per-file.txt`, main at 38682569, `release/v0.2` left out)

| File the piece changes | Held branches with their own commits on it |
|---|---|
| `kernel/src/skp.rs` | b1-close-nul-names (15078450, does not count), b2-piece-1c-step-3-recovery-offer (e42bb55a), identity-scan-refuses-a-null-by-name (73f95dd8), kernel-ticket-drop-followups-p1-base (7ba142da, does not count), text-id-opens-for-the-session-by-row-position (13ef1a77), text-id-reopen-with-a-recorded-declaration (8fc701bd) |
| `kernel/tests/source_watch_ordering.rs` | b2-piece-1c-step-3-recovery-offer, identity-scan-refuses-a-null-by-name, text-id-opens-for-the-session-by-row-position, text-id-reopen-with-a-recorded-declaration |
| `KNOWN-LIMITATIONS.md` | b2-piece-1c-step-3-recovery-offer, g3-export-of-a-new-local-folder (95b5f2b3), identity-scan-refuses-a-null-by-name, reload-asking-first-or-off-in-the-installed-build (bed1709a), shell-migration-milestone-5-pr-b (c903e6b3), shell-scale-display (56897cb4), text-id-opens-for-the-session-by-row-position, text-id-reopen-with-a-recorded-declaration, v0-2-open-path-hive-key-and-footer-column-fix (774bdb32) |
| `kernel/tests/injected_watch/mod.rs`, `kernel/README.md`, `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` | none (each is under the listing's scopes and not listed) |
| the three new test files and this form | none |

All branch names above carry the `cut/` prefix.

- **What the code waits for: 8 branches,** by the rule of ADV-2026-12-11-02 item 3 (Q-5): a held piece is one with a branch against main whose node is not done, in its gates or waiting to merge. They are, each with the `cut/` prefix: b2-piece-1c-step-3-recovery-offer (PR 370), g3-export-of-a-new-local-folder, identity-scan-refuses-a-null-by-name (PR 371), reload-asking-first-or-off-in-the-installed-build, shell-migration-milestone-5-pr-b, shell-scale-display, text-id-opens-for-the-session-by-row-position (PR 400) and text-id-reopen-with-a-recorded-declaration (PR 369). When a listed branch merges, nothing in this form changes: the closing amendment says what the piece waited for.
  - The two old branches do not count (ADV-2026-12-05-50 item 1).
  - `KNOWN-LIMITATIONS.md` counts (ADV-2026-12-05-53 item 4).
  - The four that change the code files are b2-piece-1c-step-3-recovery-offer, identity-scan-refuses-a-null-by-name (PR 371), text-id-opens-for-the-session-by-row-position and text-id-reopen-with-a-recorded-declaration.
  - That 8fc701bd is PR 369's head comes from the brief and main's commit subjects, not from a file I read. Whether 13ef1a77 is an ancestor of 8fc701bd is not established.
  - G3 counts. The branch of PR 396, v0-2-open-path-hive-key-and-footer-column-fix, does not: it is merged into `release/v0.2` and reaches main only by the one merge after the tag, which this piece does not wait for (ADV-2026-12-11-02 item 3).
  - `cut/a-second-save-is-announced` does not count. Its diff from a merge base with main shows a change to `KNOWN-LIMITATIONS.md`, and it has two merge bases with main. The custodian's script at main 83c90bd0 finds no commit of its own, merges left out, that changes any of the piece's three listed files, and every line its `KNOWN-LIMITATIONS.md` adds to that of PR 365's head, which it merged in, is a line of main's (items 77 to 79); it removes none.
- **Shares a file with PR 371 (`cut/identity-scan-refuses-a-null-by-name`, 73f95dd8): yes.** The shared files are `kernel/src/skp.rs`, `kernel/tests/source_watch_ordering.rs` and `KNOWN-LIMITATIONS.md`. So the code starts after PR 369 and PR 371 are on main, and its base is as §9's Order says (ADV-2026-12-10-39 item 2; ADV-2026-12-11-02 item 4).
- **Not in the listing's scopes:** `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md`, in case Q-3 brings it in. Its held branches are not read.

---

## What changed from my draft of 2026-12-05, and why

1. **Authority.** It adds the human's approval, the approved draft, ADV-2026-12-10-36 item 3, ADV-2026-12-10-39 items 2 and 4, ADV-2026-12-05-53, ADV-2026-12-06-09 item 2, ADV-2026-12-06-35 items 7 and 8, and the architect's consult of 2026-12-06. The architect's read of 2026-12-05 is now cited by its filed path (the consult, §6).
2. **Read at main 38682569, not 4c949646** (ADV-2026-12-10-36 item 3; the consult, §6, on §0 item 1).
3. **The shell half is dropped.** The title's second sentence, §2b, S-R1, S-R2, the shell rows of §7, the shell items of §8, OP-6 and OP-10 all go. The authority is ADV-2026-12-06-35 item 8, and ADV-2026-12-06-42 item 6 as the shell form quotes it. The shell half is done as PR 397, and the code on main confirms it.
4. **The claims are items 1 to 4 of the approved draft,** each with its test and mutation. The new tests are K-R1c, K-R2b, K-R2c, K-R4 and K-T1. K6 now queues 2 arms and asserts the arm count and today's detail (ADV-2026-12-10-36 item 3).
5. **The trace line** replaces "adds no line anywhere" (ADV-2026-12-05-53 item 3; ADV-2026-12-06-09 item 2; approved draft, item 2). `ChangeBeforeAdmission` carries the action label (the consult, §6).
6. **The arm counts move into `kernel/tests/injected_watch/mod.rs`** (`fire_on_next_arms`, `arm_count`), in place of a local `QueueOnArms`, so that three test files share them. That file has no held branch.
7. **§1's list of what is left** adds a record after the first admission and partial hydration (the consult, §6). It drops the owner line, the engine's sentence, the Console row and the coverage-lost guidance, which are answered below.
8. **The gap is declared in the human's words** of item 4, with AD2 sighted after the merge and no probe (approved draft, item 4).
9. **Not in v0.2** (approved draft, item 3). My old `release/v0.2` section is removed, since v0.2's item is ruled (ADV-2026-12-10-39 item 4).
10. **The KNOWN-LIMITATIONS item now says what is left after the retry,** says how it relates to v0.2's item 76 (ADV-2026-12-10-39 item 2), proposes number 86 (ADV-2026-12-05-53 item 5), and names the cloud client only as "the cloud client".
11. **Amendment 8's authority is the human's approval.** Case (e) and §8 item 6 are read as approved item 1 has them. The proposed class changes from 1 to 5, the gate's call (Q-4).
12. **The wait is recounted from the new listing:** 9 branches, where there were 11. Branches since merged have dropped out, and new ones are listed. The order follows ADV-2026-12-10-39 item 2.
13. **The cost sentence names the lead** as a lead, not a claim (the consult, §6).
14. **W-R1** gains late records against the second watch as the class-2 invalidator, and a repetition count (the consult, §4 and §6; Q-7).
15. **The posture sentences** and "Not in v0.2" are stated in §9 and the Header (ADV-2026-12-10-36 item 3).

## My old open points OP-1 to OP-12

- **OP-1, an owner line of its own: answered for this piece.** Approved item 2 says the second refusal "shows as today" (verbatim), and no string is added (ADV-2026-12-05-49 item 4). The owner line's words are not this piece's.
- **OP-2, the engine's sentence: answered.** It stays, because the refusal "shows as today" (approved item 2). The KNOWN-LIMITATIONS item says so.
- **OP-3, AD2 or a probe: answered.** There is no probe and no run in a folder the cloud client syncs. The human sights AD2 after the merge (approved item 4).
- **OP-4, v0.2: answered.** The piece is not in v0.2 (approved item 3). v0.2's item is ruled in ADV-2026-12-10-39 item 4.
- **OP-5, rule 4: answered.** The human approved the narrowing (approved item 1). This was ruled the human's in ADV-2026-12-06-35 item 7.
- **OP-6, the Console row: answered.** It went to the shell half (ADV-2026-12-05-53 item 2; ADV-2026-12-06-35 item 8). On main, `ConsolePanel` passes `atOpen`.
- **OP-7, the trace: answered in principle.** A line is written, carrying the action, with no wire member, and its words are the advisor's (ADV-2026-12-05-53 item 3; ADV-2026-12-06-09 item 2; approved item 2). Where it is written stays open as Q-1.
- **OP-8, the wait count: answered.** `KNOWN-LIMITATIONS.md` counts (ADV-2026-12-05-53 item 4), which gives 9 now. Q-5 stays on two branches.
- **OP-9, the item's number: partly answered.** It is 86 (ADV-2026-12-05-53 item 5). Its place, its words and the number at the v0.2 merge stay open as Q-2.
- **OP-10, the coverage-lost guidance at an open: answered** by the shell half, which withholds both codes (ADV-2026-12-05-53 item 6; `SESSION_ENDED_GUIDANCE_CODES` on main).
- **OP-11, the grandparent form's GS1: stays open** as Q-3, for the architect's form gate (ADV-2026-12-05-53 item 7).
- **OP-12, Amendment 8's class: stays open** as Q-4, for the architect's form gate (ADV-2026-12-05-53 item 7).

## Open points, one line each

- **Q-1** (architect's form gate, then the advisor; ADV-2026-12-05-53 item 3; approved item 2): a release build has no console (`main.rs`, `windows_subsystem` under `not(debug_assertions)`), so the kernel's standard-error line is not kept there, and AD2 sat on such a build would not show it. A session-log line would need a kernel `pub` seam with a product caller in `frontends/shell/src-tauri` (a contract change, the custodian's question), though no wire member. The line's words are also the advisor's.
- **Q-2** (advisor; ADV-2026-12-05-53 item 5; ADV-2026-12-10-39 items 2 and 4): the item's number (86, free on main at 38682569, though held branches may take it), its place after item 79, and its words. Also the numbering when `release/v0.2`'s item 76 is replaced at the merge into main, while 76 on main is held for an unmerged piece (ADV-2026-12-05-53 item 5). **Answered** by ADV-2026-12-11-02 item 2: number 86, the last item, after item 79; the words ruled at the worker's head; the numbers at the merge of `release/v0.2` ruled at that merge.
- **Q-3** (architect's form gate; ADV-2026-12-05-53 item 7): whether `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md`, §2 (i) and GS1, takes an appended note, or Amendment 8 is enough.
- **Q-4** (architect's form gate; ADV-2026-12-05-53 item 7; `docs/PREREGISTRATION-TEMPLATE.md` §10): Amendment 8's class (class 5 proposed, with class 1's first line) and its heading.
- **Q-5** (custodian, then the advisor; the human's rule of 2026-11-23 item 5): whether `cut/g3-export-of-a-new-local-folder` and `cut/v0-2-open-path-hive-key-and-footer-column-fix` are held pieces on main. Their bases are not established by my reads. The count is 9 if they are and 7 if they are not. **Answered** by ADV-2026-12-11-02 item 3: G3 counts and the branch of PR 396 does not; 8 (see the branches the code waits for).
- **Q-6** (advisor; ADV-2026-12-10-39 item 2): the branch the code is built on, after PR 369 and PR 371. **Answered** by ADV-2026-12-11-02 item 4 (see §9's Order).
- **Q-7** (architect's form gate; the consult of 2026-12-06, §4): `<W-R1 repeats>`, and whether K-T1's channel wait on its child, with a 60 s ceiling, meets the no-poll item of §8.
- **Q-8** (advisor; approved item 4): whether AD2's row in `frontends/shell/MANUAL-WALKTHROUGH.md` gets a line for the sitting after the merge. That file has 8 held branches. **Answered** by ADV-2026-12-11-02 item 5: no change to the walkthrough in this piece (see §9's Operator).

## Files read

- `D:/wt/read-1211r` (main at 38682569):
  - `kernel/README.md`: the Owner's index section;
  - `engine/README.md`: the Owner's index section;
  - `state/drafts/2026-12-05-open-tried-once-more-after-a-notification-before-admission-form-lead-data-draft.md`: whole;
  - `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-37-for-the-humans-approval-whether-rule-4-of-the-watcher-brief-is-narrowed-so-the-open-is-tried-once-more-not-the-humans-words.md`: whole;
  - `state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md`: whole;
  - the directives of ADV-2026-12-10-36, ADV-2026-12-10-39, ADV-2026-12-05-49, ADV-2026-12-05-50, ADV-2026-12-06-35 and ADV-2026-12-05-53: whole;
  - the directive of ADV-2026-12-06-09: a search for its numbered items;
  - `state/directives/2026-11-23-the-humans-message-never-idle-product-first-what-to-build-now-the-pauses-lifted-for-product-pieces-what-does-not-change.md`: whole;
  - `state/directives/2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-part-ad.md`: whole;
  - `state/consults/2026-12-06-finding-d-the-three-ways-read-again-with-the-labs-leads-architect.md`: from §2's end through §6, and a search for "trace";
  - `state/consults/2026-12-05-part-ad-finding-d-online-only-open-refused-architect-read.md`: found by a file search only, not read;
  - `docs/PREREGISTRATION-TEMPLATE.md`: whole;
  - `.claude/agents/architect.md`: whole;
  - `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md`: whole, Amendments 1 to 7 included;
  - `state/briefs/source-change-watcher-brief.md`: whole;
  - `governance/forms/frontends/FINDING-D-SHELL-HALF-REFUSAL-GUIDANCE-TRUE-AT-AN-OPEN-PREREGISTRATION.md`: its §0 item 6 through §2e, and searches;
  - `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md`: a search;
  - `governance/PLAN.yaml`: searches for this node and the shell half's node;
  - `kernel/src/skp.rs`: `CoverageOutcome` through `open_under`'s end (`OpenRecord`, `LatchState`, `reason_of_signal`, `engine_error_of_pre_admission_signal`, `SkpHost::new`, `open_dataset`, `begin_open`, `open_under`), and searches for `eprintln!`, `cancel`, test-module names and `WatchSignal::Change`;
  - `kernel/src/project/mod.rs`: `open_project` around its `open_under` call;
  - `kernel/src/session_history.rs`: a search for opens;
  - `kernel/src/lib.rs`: the post-check `eprintln!` and `Catalog::names`;
  - `kernel/tests/source_watch_ordering.rs`: the head, K4, K5, K6, GS1, GS2, and a search for test names;
  - `kernel/tests/injected_watch/mod.rs`: whole;
  - `kernel/tests/session_history_crash.rs`: its test body;
  - `kernel/tests/project_reopen_skp.rs`: the head and its rig;
  - `kernel/tests/watcher_first_read_windows.rs`: a search;
  - `engine/src/watch.rs`: searches for `WatchSignal`, `ArmedWatch` and the derives;
  - `engine/src/error.rs`: searches for `SourceChanged` and `SourceCoverageLost`;
  - `engine/src/dataset.rs`: `open_cancellable` and the head of `open_inner`;
  - `engine/src` (all files): a search for cache settings, with no match;
  - `protocol/skp/src/v0/commands.rs`: `DescribeResponse`'s head;
  - `frontends/shell/src/admission/RefusalBlock.tsx`: from the doc comment to the end;
  - `frontends/shell/src/admission` (the other files): searches for `refusalGuidance`, `engine.source_changed` and `atOpen`;
  - `frontends/shell/src/console/ConsolePanel.tsx`: a search for `atOpen`;
  - `frontends/shell/src/diagnostics/log.ts`: whole;
  - `frontends/shell/src` (all files) and `frontends/shell/src/App.tsx`: searches for `logSessionEvent`;
  - `frontends/shell/src-tauri/src/lib.rs`: the head through `setup`'s session log;
  - `frontends/shell/src-tauri/src/commands.rs` and `state.rs`: searches;
  - `frontends/shell/src-tauri/src/main.rs`: a search;
  - `frontends/shell/MANUAL-WALKTHROUGH.md`: a search for AD2;
  - `KNOWN-LIMITATIONS.md`: items 23 to 26, 75, 77, 78 and 79, the section headings, and the item numbering by search;
  - `governance/AUTONOMY.md`: §21a's end through §21c;
  - `docs/09_Security_and_Privacy.md`: its headings and a search for "log";
  - `docs/adr/ADR-035-dataset-session-ended-control-plane-event.md`: Decision 3 through "What this ADR does not decide".
- `D:/wt-data/retry-form-1211/ref`: `SIZES.txt` and `own-commit-branches-per-file.txt`, both whole.

### Amendment 1 — 2026-12-11, declared before any code, after the architect's form gate (`state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-architect.md`, gate-log row 1067): scope addition, the trace's place; the tests' words; the words of the two texts appended to other forms

Class 9, a scope addition on a standing directive: the human's approval in `state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md`, of the approved draft's item 2, cited and not reproduced. The class and the words are the advisor's, on the architect's proposal (ADV-2026-12-11-04); they are not the human's words. Nothing above is edited, and §7 is not edited. No code of the piece exists.

1. **The place (§2a item 5).** The trace (C6) is written in two places by one call. The kernel keeps its standard-error line. `SkpHost` gains one `pub` builder, `with_open_retry_trace(self, trace: Arc<dyn Fn(&str) + Send + Sync>) -> Self`, kept as an `Option`. `open_under` calls it with the same line, once, where it takes the second attempt. Its product caller is `setup` in `frontends/shell/src-tauri/src/lib.rs`: a closure that looks up the managed `SessionLog` and calls `append("info", line)`. With no log, nothing more is written. So every build keeps the line in the shell's session-log file.
2. **The line's words,** in place of `<TRACE-LINE>` wherever this form has it:
   `an open was tried once more: a change notification ({action}) arrived for its source before admission`
3. **What is read with item 1.** The builder is the only `pub` item. The closure in `setup` and the test of item 4 are the only changes under `frontends/`, and none is under `frontends/shell/src`. With that are read: the Header's sentence that this form changes nothing under `frontends/`; §1's sentence that the trace line goes to standard error; §2a item 5's "What it does not reach"; §2a item 6's sentence on what the session log holds; §2a item 7's and §5's empty diff for `frontends/`; §8 items 10 and 11. §7's row "Trace lines per open call" and §8 item 8's "more than one per open call" are read for each place.
4. **New test (§4), C6 at the place:** `a_second_attempt_appends_one_trace_line_to_the_session_log`, in the shell's host crate, where `SessionLog` is in scope with no further `pub` item. From the real shape: a real `SkpHost` built with the builder over a closure that appends to a real `SessionLog` in a test folder; a local `SourceWatchArm` that delivers one `Change { action: "added" }` inside its first `arm()` only; one open. Asserts: `Ok`; the log file holds exactly one line with the words of item 2 and `added`; no line holds the fixture's path or the returned handle. Mutation: the builder's call in `open_under` removed; fails at the count (0).
5. **Not pinned by a test:** that `setup` builds the host with the builder, and that its closure reaches the managed log. The gates read both in the diff. The reviewer's form gate says whether a test can pin either with no new dependency and no new feature of one. If one can, it is added by a further amendment before code. If none can, the human's sighting of AD2 after the merge is the only run of that wiring, and the closing amendment says so.
6. **§5, §8 and §9 with the addition.** Declared unchanged: no wire member, no command, no binding, no file under `capabilities/`, no lockfile, no string the window shows. Invalidators added: the place needs a second `pub` item, a command, a dependency or a feature of one, or a change under `frontends/shell/src`. Block-on-sight added: a session-log line of the trace that holds a path, a handle, a session reference, a user name or a duration; such a line for an open admitted at once; the line's text built in two places. §9: both build gates read the closure in `setup`, and say the three posture sentences with the addition in view.
7. **Budget added, estimated:** `kernel/src/skp.rs` 10 to 20 more lines; `frontends/shell/src-tauri/src/lib.rs` 10 to 20; the shell test 30 to 50. About 635 to 930 lines across 7 or 8 files.
8. **K-R4:** "`arm_count` for the data file is 2" is read as "`arm_count` for the data file rises by 2 across `open_project_command`". The queue and the count are keyed on the exact path string that the reopen passes in `OpenDatasetRequest.path`.
9. **K6 and GS1:** the arm count is asserted before any later open of the same fixture.
10. **K-T1:** the child's standard output and standard error are each drained on their own reader thread, and the channel is sent when both have reached their end. The wait is one wait on that channel within `CHILD_WAIT`, with no poll.
11. **W-R1:** `<W-R1 repeats>` is 5, each on a fresh file in its own folder under the tests' own temporary folder. The rewrite writes the same bytes, calls `sync_all` and closes its handle before the wait on the channel.
12. **Two sentences of this form.** §1a's line above the quotation is read as: "The words of the approved draft ADV-2026-12-06-37, item 4, which the human approved; byte-copied and marked verbatim:". The opening note's "It is not committed." is superseded: the form is committed at b84c7674.
13. **SOURCE-WATCHER's Amendment 8,** whose draft stands at the end of this form, is class 5, a scope narrowed on a ruling. Its line in angle brackets is replaced by "Class 5, a scope narrowed on a ruling." Its text is read with two replacements. "It changes no code of this piece and reopens none of its gates." becomes "It changes no code itself: the code is that form's piece's, under that form's gates, and none of this piece's gates reopens." And "4. The brief's case (e), §7's row on re-arms per open and §8 item 6 hold for the second attempt:" becomes "4. The brief's case (e), §2b's "Watch lifetime" bullet, §7's rows on re-arms per open and on handles and threads per open, and §8 item 6 are read per attempt, with at most one watch standing, and hold for the second attempt:".
14. **A note on `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md`,** class 5, one item: "§1 (i), for a `Change` only, is read with `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` Amendment 8: the open is tried once more, and a `Change` in the second attempt refuses it. GS1 queues its `Change` on two arms. Nothing else changes." Amendment 8 and this note are appended to their forms in this piece's pull request, with the code they describe, and not before.

### Amendment 2 — 2026-12-11, declared before any code, after the architect's re-read of Amendment 1 (`state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-architect-re-read-of-amendment-1.md`, gate-log row 1068) and the reviewer's form gate (`state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-reviewer.md`, gate-log row 1069): scope addition, Amendment 1 completed; the wiring's pin; the tests' words; one reading

Class 9 for items 1 to 8, which complete Amendment 1's scope addition on the directive it cites, cited there and not reproduced. Items 9 to 16 are the tests' and the record's words, and item 17 is a reading; all are declared before any code. The class and the words are the advisor's, on the two gates' proposals (ADV-2026-12-11-05); they are not the human's words. Nothing above is edited, and §7 is not edited. No code of the piece exists.

1. **The closure's body, one function.** `frontends/shell/src-tauri/src/lib.rs` gains one private function, `fn append_open_retry_trace(log: Option<&SessionLog>, line: &str)`, which calls `append("info", line)` on the log when it is `Some` and does nothing otherwise. The closure `setup` passes to `with_open_retry_trace` calls it with the managed log looked up by `try_state::<SessionLog>()`, and does nothing else. Amendment 1 item 4's test builds its closure over the same function, with `Some` of its own `SessionLog`. No `pub` item is added. The function calls `SessionLog::append` itself: it does not go through `write_host_line`, which `cut/b2-piece-1c-step-3-recovery-offer` adds for literal text alone.
2. **The wiring's pin (Amendment 1 item 5's question).** New test, in the module of item 4: `setup_passes_the_open_retry_trace_over_the_managed_session_log`. It reads `src/lib.rs` from `CARGO_MANIFEST_DIR`, as `tests/sole_caller_scan.rs::the_shell_crates_own_publish_seam_calls_the_permission_boundary` reads `src/publish.rs`. It looks only at the lines above the file's `#[cfg(test)]` module, as the scan in `commands.rs` does, and among them only at the lines that do not start with `//` after leading spaces. It asserts: exactly one line holds `.with_open_retry_trace(`; exactly one line holds both `append_open_retry_trace(` and `try_state::<SessionLog>()`. Mutation: the `.with_open_retry_trace(..)` call removed from `setup`; fails at the first count (0). It is a line-oriented text scan with the limits that file states for its own scan: it pins the text of `setup`, not a run of it. No run of `setup` is possible without tauri's `test` feature, which the crate does not enable.
3. **Amendment 1 item 5, its last sentence,** is read as: "That wiring has no run of record. The human's sitting at AD2 after the merge runs it only if that sitting's open is tried a second time, which this form does not claim (§0 item 3; §1), and shows it only if that sitting's sheet reads the session-log file. The closing amendment says that the wiring has no run of record; the sitting's record says whether its session-log file holds the line."
4. **The place of the shell tests.** Amendment 1 item 4's test and item 2's test are in one `#[cfg(test)] mod` at the end of `frontends/shell/src-tauri/src/lib.rs`, the crate where `SessionLog` (in the private module `state`) is in scope with no further `pub` item; a test under `tests/` could not name it. The fixture of Amendment 1 item 4's test is `write_geoparquet` output (the crate's dev-dependency on `spatial-engine` with `fixture`), in a folder of its own under the tests' own temporary folder, hash-verified before and after as §3 says.
5. **One more change under `frontends/`, a doc comment only.** In `SessionLog`'s doc (`frontends/shell/src-tauri/src/state.rs`), the sentence whose words, joined across its comment lines, are "The host's own lines are composed in this crate and take no token, with one exception that ordinary use does not reach:" becomes "The host's own lines take no token. They are composed in this crate, but for the open-retry trace, which `SkpHost::open_under` (`kernel/src/skp.rs`) composes from fixed words and the engine's fixed action label and hands to the closure that `setup` (`lib.rs`) gives `SkpHost::with_open_retry_trace`. There is one exception that ordinary use does not reach:". Amendment 1 item 3's list of the changes under `frontends/` is read with items 1, 2 and 4 and with this item. No other file under `frontends/` changes.
6. **Budget added, estimated:** `frontends/shell/src-tauri/src/lib.rs` 25 to 45 more lines; `frontends/shell/src-tauri/src/state.rs` 3 to 6. About 663 to 981 lines across 8 files.
7. **Read with Amendment 1 item 1, besides the sentences Amendment 1 item 3 names:**
   - §1's "The kernel writes one trace line when a second attempt is made": one line in each place, by one call;
   - §5's first invalidator: its trace case went to the advisor before the form gates closed and is answered by ADV-2026-12-11-04 item 1, so the builder of Amendment 1 item 1 does not stop the piece; any other `pub` item still does;
   - §5's P-2: at the base the two shell tests do not compile, since the builder they name does not exist there, so they are not run at the base; their discriminator is their mutation, under P-1;
   - §6: the instruments add the lines of a session-log file;
   - §4's caller grep for the PR body adds `with_open_retry_trace` and `append_open_retry_trace`, and the PR body names the builder's product caller, `setup`;
   - §9's "Suites, green first" adds `cargo test --manifest-path frontends/shell/src-tauri/Cargo.toml --locked` on Windows, as CI's `product-ci-shell.yml` runs it, with both shell tests named in its output, and `verify-mutation` over both.
8. **For the build gates (§9), added.** The closure holds a clone of the app's handle inside a host that the app manages. Both build gates read that cycle and say whether any teardown relies on `SkpHost` being dropped.
9. **K-R3:** its arm count is asserted before the refusal's code. Its mutation, "The `!cancel.is_cancelled()` condition is dropped: fails at the arm count, because the second attempt runs and refuses with `engine.cancelled`.", is read as: the condition dropped; fails at the arm count (2), asserted first; the second attempt's open refuses with `engine.cancelled`.
10. **K-T1:** the child asserts nothing about its four opens and prints each outcome on standard output; the parent asserts the count of trace lines before any other assertion, the child's exit status included. So "K-T1 fails at its count (0);" in §5 P-2 is where it fails.
11. **K-R4:** the project is saved by the rig's `inside()`. The key for `fire_on_next_arms` and `arm_count` is the path `check_inside` (`kernel/src/project/resolver.rs`) builds: `std::fs::canonicalize` of the project folder, with `data` and then `parcels.parquet` pushed as two segments; on Windows it begins `\\?\`, as `kernel/tests/project_reopen.rs::on_windows_a_reopened_project_relative_open_is_watched` asserts of the engine's path. The rig keeps its `session_end_channel` receiver for the no-event assertion.
12. **K-R1c, K-R2b, K-R2c and K-R3, their words.** K-R1c's fixture is `kr1c`, written first by `fixture("kr1c")` (40 features) and rewritten inside its second `arm()` with `features: 25` and the helper's other values; "Asserts `Ok`, and `describe.row_count` is the second fixture's." is read as: `describe.row_count.value` is 25, on the basis `identity-uniqueness-scan-full-file`; its after-hash is the second fixture's. Its mutation fails at the `row_count` assertion (40); if the kept first `Dataset` holds the file so that the rewrite fails, it fails at the rewrite instead, and the run records which. K-R2c's path is a directory `kr2c-dir` in the same folder; "Refused with the engine's own code for it (`EngineError::IdentityOrdinalPartitionedUnsupported` by `Dataset::open_inner`); `arm_count` is 1." is read as: refused with `engine.identity_ordinal_partitioned_unsupported`, its detail ending "is a directory"; `arm_count` is 1. K-R2b's and K-R3's local arms count their own `arm()` calls for the path, read as `arm_count`.
13. **§4's two e2e scripts** are read as `frontends/shell/e2e/source-changed.mjs` and `frontends/shell/e2e/source-watch-idle.mjs`.
14. **Files.** The per-file listing of held branches is run again with `frontends/shell/src-tauri/src/lib.rs`, `frontends/shell/src-tauri/src/state.rs` and `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md` added, and filed as a consult before code; the "Files" table, §9's Order and the base are read with it. If it names a branch outside the eight, that comes to the advisor before code. The grandparent form's note (Amendment 1 item 14) is outside the count, as SOURCE-WATCHER's amendment is.
15. **§2b's directions for item 86's words** gain ADV-2026-12-11-04 item 7: the words say what the session log holds for an open tried twice.
16. **§2b's directions gain one more:** the words say that an open the engine itself refuses is not tried again, even when a change was reported first (item 17).
17. **An open the engine refuses (C4, K-R2c).** An open whose `open_cancellable` refuses is not tried again, whether or not a `Change` was recorded before the refusal: the latch is not read on that path. The approved draft's item 1 is read as narrowing rule 4's refusal on a signal at admission, and not the engine's own refusals. K-R2c pins this reading. The reading is the advisor's (ADV-2026-12-11-05 item 1), named to the human.

### Amendment 3 — 2026-12-11, declared before any code, after both gates' re-reads of Amendment 2 (`state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-architect-re-read-of-amendment-2.md`, gate-log row 1070; `state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-reviewer-re-read-of-amendment-2.md`, gate-log row 1071; both PASS WITH NOTES): scope addition, three sentences of Amendment 2 in the gates' words; the listing's result

Class 9, as Amendment 2's items 1 to 8 are: a scope addition on the human's approval in `state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md`, of the approved draft's item 2, cited and not reproduced. Items 1 to 3 are the two gates' words, taken as written by the advisor (ADV-2026-12-11-06); items 4 and 5 are the advisor's. None is the human's wording. Nothing above is edited, and §7 is not edited. No code of the piece exists.

1. Amendment 2 item 2's last sentence, "No run of `setup` is possible without tauri's `test` feature, which the crate does not enable.", is read as: "None of the piece's tests runs `setup`, and the crate does not enable tauri's `test` feature. Every launch of the app runs `setup`; no launch of record makes a second attempt (§0 item 3; Amendment 2 item 3)."
2. Amendment 2's class 9 is on the directive Amendment 1 cites, `state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md`, cited and not reproduced.
3. **Amendment 2 item 5, its New.** "The host's own lines take no token. They are composed in this crate, but for the open-retry trace, which `SkpHost::open_under` (`kernel/src/skp.rs`) composes from fixed words and the engine's fixed action label and hands to the closure that `setup` (`lib.rs`) gives `SkpHost::with_open_retry_trace`. There is one exception that ordinary use does not reach:" is read as: "The host's own lines are composed in this crate, but for the open-retry trace, which `SkpHost::open_under` (`kernel/src/skp.rs`) composes from fixed words and the engine's fixed action label and hands to the closure that `setup` (`lib.rs`) gives `SkpHost::with_open_retry_trace`. Those lines, that trace among them, take no token, with one exception that ordinary use does not reach:". The Old in state.rs and the rest of the doc are unchanged.
4. **The listing of Amendment 2 item 14** is filed: `state/consults/2026-12-11-open-tried-once-more-after-a-notification-before-admission-held-branches-per-file-again-amendment-2-item-14.md`, made at main b3889c6b. `frontends/shell/src-tauri/src/state.rs` and the grandparent form: no held branch. `frontends/shell/src-tauri/src/lib.rs`: four branches, three of them among the eight, and one outside them, `cut/reload-ends-the-old-pages-opens`, whose node is in progress. It counts under the rule this form states, so the piece waits for nine branches (ADV-2026-12-11-06 item 6). It changes neither `kernel/src/skp.rs` nor `kernel/tests/source_watch_ordering.rs`, so the base of §9's Order does not move. The branch of PR 401 does not count, as the branch of PR 396 does not: it is merged into `release/v0.2`.
5. **For the worker and the build gates, from the reviewer's notes N1 and N2.** The test module of Amendment 2 item 4 is `mod tests`, so that the pin's bound finds its pair as the scan in `commands.rs` finds its own. The closure's call of `append_open_retry_trace(` and its lookup `try_state::<SessionLog>()` stand on one line after `cargo fmt`.

### Amendment 4 — 2026-12-11, written after the code's results were seen and before the build gates (`state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-code-worker-report.md`): budget overrun, §7 not edited; a reading of the Header for item 86; three mutations the worker ran in versions of its own

Class 8 for item 1, with the template's first-line words above. Items 2 and 3 record the advisor's ruling ADV-2026-12-11-29 (`state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-29-the-retry-item-86s-words-by-four-pairs-amendment-4-class-8-the-recorded-mutations-built-a-draft-pr-against-main.md`), items 2 and 5; they are the advisor's under the delegation of 2026-11-13, not the human's words. Nothing above is edited, and §7 is not edited.

1. **The overrun.** The declared figure is about 663 to 981 lines across 8 code and test files (§7; Amendment 1 item 7; Amendment 2 item 6). The final figure, by §21c's counting (insertions plus deletions, `git diff --numstat` from b4d174974c1c4641a182c85e053d4ae7c4538046 to b4ba72578c1b0ad2098e0bd8dc2b2281e1916c33), is 1195 across the same 8 files:
   - `kernel/src/skp.rs`: 136 (121 added, 15 removed), against 80 to 130, over by 6;
   - `kernel/tests/injected_watch/mod.rs`: 42 (37 added, 5 removed), against 25 to 40, over by 2;
   - `kernel/tests/source_watch_ordering.rs`: 364 (358 added, 6 removed), against 170 to 240, over by 124;
   - `kernel/tests/open_project_retry.rs`: 126 (126 added, 0 removed), against 120 to 170, within;
   - `kernel/tests/open_retry_trace.rs`: 172 (172 added, 0 removed), against 90 to 130, over by 42;
   - `kernel/tests/pre_admission_retry_windows.rs`: 170 (170 added, 0 removed), against 110 to 150, over by 20;
   - `frontends/shell/src-tauri/src/lib.rs`: 178 (172 added, 6 removed), against 65 to 115, over by 63;
   - `frontends/shell/src-tauri/src/state.rs`: 7 (5 added, 2 removed), against 3 to 6, over by 1;

   Nothing is trimmed to fit. The reason is given only as far as a count shows it: of the added lines that are not blank, the comment lines number `kernel/src/skp.rs` 31 of 117; `kernel/tests/injected_watch/mod.rs` 9 of 34; `kernel/tests/source_watch_ordering.rs` 42 of 329; `kernel/tests/open_retry_trace.rs` 22 of 160; `kernel/tests/pre_admission_retry_windows.rs` 29 of 158; `frontends/shell/src-tauri/src/lib.rs` 29 of 158; `frontends/shell/src-tauri/src/state.rs` 5 of 5, in each file over its range. The branch changes 11 paths; the other 3 are outside the count (§7). The words commit of ADV-2026-12-11-29 item 3 changes no counted file; if a later commit changes one, the closing amendment gives the final figure. Each build gate says in one sentence whether any line over the budget does something this form and its amendments do not declare.
2. **A reading, the advisor's (ADV-2026-12-11-29 item 2).** The Header's sentence on what every text of the piece says of the refusal (ADV-2026-12-05-49 item 2) is read, for item 86, with §2b's first direction: the item says what the sitting's refusal fits, names no cause, and need not carry the Header's quoted words. No text says the refusal is caused by a download.
3. **Three mutations, run by the worker in versions of its own (ADV-2026-12-11-29 item 5).** P-1 for these three rows rests on the build gates' runs of the mutations as recorded:
   - K-R1c `the_admitted_open_holds_what_its_own_attempt_read_after_its_own_arming`: recorded, the second attempt reuses the first attempt's `Dataset` instead of calling `open_cancellable`; the worker ran a version in which the file is read before its own watch is armed. The gates try it as recorded first, with Amendment 2 item 12's reading; if it cannot be built as a mutation, ADV-2026-12-11-29 item 5 says what follows.
   - K-R2c `an_open_the_engine_refuses_is_not_tried_again_even_with_a_change_recorded`: recorded, any refusal is retried once a `Change` is recorded; the worker ran a version in which every engine refusal is retried.
   - K6 `a_signal_between_arming_and_admission_refuses_the_open`, its mutation (b): recorded, a second refusal returned with another detail; the worker ran a version in which the second refusal is returned with another code.

   The worker's report gives two rows other labels than this form's. The record uses this form's: K-R1b is `one_change_before_a_checks_only_outcome_is_tried_once_more_and_admitted_checks_only`, and K-R1c is the test named above.

### Amendment 5 — 2026-12-13 — the closing amendment, after the main-in, its narrow read and its one series: references and hashes only, for the merge request

*References only, and the words the rulings place here. Nothing above is edited.*

1. **The merged head** (ADV-2026-12-12-26 item 8; `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-26-the-retry-takes-main-in-after-pr-406-items-86-then-87-at-the-files-end-lib-rs-main-then-tests-the-narrow-read-the-one-series.md`). The main-in is the merge commit 96da54360a431f72e24d2b8de357504e39cd5af1 (H), of R = 55a0bb768dea84d060f5ca41d81a006c271b9a1a, the branch's head before it, and M = e72edf1cb3271fd6e4e3c4a043e4686107f35d5b, main's merge of PR 406; the merge base of R and M is B = b4d174974c1c4641a182c85e053d4ae7c4538046. F = 8fa6b7e3837e793fe03bb32bae6395bc6232a7f1, one commit on H, changes one sentence of item 86's comment in `KNOWN-LIMITATIONS.md` (ADV-2026-12-12-32 item 3). The head that goes to the merge request is I = d5c29f27d40d4ce2153ab9ab8717888170220f06, one commit on F that changes the Owner's index section of `kernel/README.md` alone, four lines, from lead-data's third draft (ADV-2026-12-13-01 item 2; ADV-2026-12-13-03; ADV-2026-12-13-04). Stands in `state/consults/gates/2026-12-12-open-tried-once-more-after-a-notification-before-admission-merge-commit-checks-by-the-custodian.md` (the last lines of its check output, B, R, M and H) and in `state/consults/gates/2026-12-12-open-tried-once-more-after-a-notification-before-admission-f1-words-worker-report.md` (its headline, F, and its step 1). I stands in `state/consults/gates/2026-12-13-open-tried-once-more-after-a-notification-before-admission-owners-index-commit-worker-report.md` (its headline and its commit heads). The narrow read of I is `state/consults/gates/2026-12-13-open-tried-once-more-after-a-notification-before-admission-owners-index-narrow-read-reviewer.md`, PASS, findings 0; its row in `state/gate-log.json` is the row for node `open-tried-once-more-after-a-notification-before-admission`, gate reviewer, attempt 5, date 2026-12-13 (row 1104). CI at I, by gh at this filing: 10 runs, each completed in success: 49047623678 (Governance CI — plan, queue, site, on the pull request); 49047623753 (Product CI — shell, on the pull request); 49047623640 (Ported notices, on the pull request); 49047623657 (DCO sign-off, on the pull request); 49047623687 (Rust fmt, on the pull request); 49047623668 (Exposure scan, on the pull request); 49047623658 (Product CI — Rust workspace, on the pull request); 49047619568 (Product CI — shell, on the push event); 49047619569 (Ported notices, on the push event); 49047619602 (Product CI — Rust workspace, on the push event). The series at F stands for I and is not run again (ADV-2026-12-13-01 item 2).

2. **The script's output with its hash** (ADV-2026-12-12-26 item 8). Stands in the header of `state/consults/gates/2026-12-12-open-tried-once-more-after-a-notification-before-admission-merge-commit-checks-by-the-custodian.md`, one paragraph, which carries together the check script (10727 bytes, sha256 4a8febd9b3bbba9b72f59650b3bc794967cdacdebc7835b6296f94663ddfd6fb), the exit code of the custodian's own call at H (0), and the output (26562 bytes, sha256 3958ceba717abfbfb810ac2129abfd28abe7a77c0e897a015bfa69d379c162c2), whose last line is `RESULT: ALL HOLD`. The resolution script is 4876 bytes, sha256 1f08f16ad57e704638018328163fa60fbd3c2e82287b842d340fa17b2f67b17a, in the same header. The cite check at H ended with exit code 0 (the last two lines of that file); the cite check at F ended with exit code 0 (the F1 worker's report above, its line "Cite check: rc=0").

3. **The runs' exit codes** (ADV-2026-12-12-26 items 5 and 8). Stands in `state/consults/gates/2026-12-12-open-tried-once-more-after-a-notification-before-admission-runs-at-the-merge-worker-report.md`, its step 2, at H, each run in its own hold, each with exit code 0 (rc=0 in the report's own lines) — (a) the shell crate's cargo test, with both shell tests named in its output as ok, 121 passed; (b) cargo fmt --check, workspace and shell crate; (c) npm run verify, 136 test files and 1736 tests passed, the node runner 23 of 23; (d) the kernel's cargo test, 211 passed in its first result line and 1 ignored, with W-R1 `a_file_rewritten_between_arming_and_admission_is_opened_on_the_second_attempt` named ok. The push at the report's step 3 made H the branch's head.

4. **The narrow read's row** (ADV-2026-12-12-26 items 6 and 8). Stands in `state/consults/gates/2026-12-12-open-tried-once-more-after-a-notification-before-admission-main-in-narrow-read-reviewer.md`, verdict PASS WITH NOTES at H; its row in `state/gate-log.json` is the row for node `open-tried-once-more-after-a-notification-before-admission`, gate reviewer, attempt 4, date 2026-12-12 (the filed report's header numbers it 1101). Its F1 is ruled by ADV-2026-12-12-32 and made at F (item 1); its F2 and F3 are items 12 and 13.

5. **The series report** (ADV-2026-12-12-26 items 7 and 8). Stands in `state/consults/gates/2026-12-12-open-tried-once-more-after-a-notification-before-admission-e2e-series-at-8fa6b7e3-tester-report.md`, its headline, at N = F (its CONDITIONS section): 28 of 28 suites green, red none, VOID none, not run none, the debug instrument exit 0, the residency-harness instrument exit 0, the tree held at every boundary.

6. **CI at F** (ADV-2026-12-12-26 item 8). The custodian's reading by gh on 2026-12-13, every check pass — run 49028005059, three cargo test jobs (windows-latest, ubuntu-24.04, macos-latest); run 49028005066, cargo fmt --check; run 49028005058, cfg boundary, and test, verify:plan and queue/site drift; run 49028005072, every commit is signed off; run 49028005166, no profile path in the range; runs 49027998961 and 49028005127, ported-notices; run 49028005108, typecheck, build, vitest and cargo test; and the tauri build (NSIS, build-only, no signing).

7. **The form gates' slot** (ADV-2026-12-11-02 item 1; the architect's form gate asks the closing amendment to name it, `state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-architect.md`, its Item 1 line). The form gates went out in the free gate slot under `state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-02-the-retrys-form-committed-the-architects-form-gate-next-q-2-q-5-q-6-and-q-8-answered-a-direction-for-q-1.md` item 1, which replaces the order of ADV-2026-12-10-39 item 2 for the form gates only (paraphrase). The form's §9 Order, its first bullet, is not edited.

8. **What the piece waited for** (ADV-2026-12-11-02 item 3). The list and the rule are in `governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md`, the section "Files, and the held branches that change them", its bullet "What the code waits for: 8 branches". The piece waits for nine: the eight of that bullet and `cut/reload-ends-the-old-pages-opens` (Amendment 3 item 4; ADV-2026-12-11-06 item 6). As of 2026-12-13, by the custodian's script at main e17a25c722994f3dd902c8bb242daa0f71f35876 (gh and git, at this filing), six of the nine are on main, each merge commit an ancestor of main: PR 370 (`cut/b2-piece-1c-step-3-recovery-offer`) b4f743140be51980dbf969d78416aca59d536c25; PR 402 (`cut/g3-export-of-a-new-local-folder`) 4f36985ccd6a746746ff3442b1f6bf6b53e96c98; PR 371 (`cut/identity-scan-refuses-a-null-by-name`) 3c984c089757ceed0bcf6ebb3906bd5fc7e7c95d; PR 400 (`cut/text-id-opens-for-the-session-by-row-position`) d2ddf04c988cd73e932c7cf71085448c69692db4; PR 369 (`cut/text-id-reopen-with-a-recorded-declaration`) 47f489d57a9ddae6c0ce6377814aa52a04db9fb5; PR 403 (`cut/reload-ends-the-old-pages-opens`) 06fd9313c3f5f95bb80e85e8f42979d15aa849cf. Three are not, each given with its head and the files of the piece that it changes from its merge base with main: `cut/reload-asking-first-or-off-in-the-installed-build` at bed1709a720b611903a833a60728b52905778d05, `KNOWN-LIMITATIONS.md` and `frontends/shell/src-tauri/src/lib.rs`; `cut/shell-migration-milestone-5-pr-b` at c903e6b359c9877d22825530daf95a15ab8babc3, `KNOWN-LIMITATIONS.md`; `cut/shell-scale-display` (PR 368) at 56897cb477be31fed65a898a38dde8a3b3936de1, `KNOWN-LIMITATIONS.md`. None of the three changes `kernel/README.md`. The human approved ADV-2026-12-13-02, that the piece may merge ahead of the three (`state/directives/2026-12-13-the-humans-message-adv-2026-12-13-02-approved.md`; the draft, `state/consults/2026-12-13-advisor-draft-adv-2026-12-13-02-for-the-humans-approval-pr-405-may-merge-ahead-of-the-three-held-pieces-not-the-humans-words.md`); each of the three takes the piece in when it next merges main in (ADV-2026-12-13-01 item 4). The form is not changed by any of this.

9. **The wiring has no run of record** (ADV-2026-12-11-04 item 5; ADV-2026-12-11-05 item 3; the reviewer's re-read of Amendment 2 says the closing amendment can say it, `state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-reviewer-re-read-of-amendment-2.md`, its Check 3). The sentence, byte-copied by script from the form's Amendment 2, item 3:
`That wiring has no run of record.`
Stands in the form's Amendment 2 item 3 and Amendment 1 item 5; the test `setup_passes_the_open_retry_trace_over_the_managed_session_log` pins the text of `setup` and ran ok at H (item 3 above, its part (a)); the series report of item 5 lists in its section SESSION LOGS only warn and error lines, and claims no launch that made a second attempt. Whether the sitting's session-log file holds the line is the sitting's record, not this amendment's.

10. **The final figure** (ADV-2026-12-11-29 item 4; Amendment 4 item 1 gives its counting rule and figures, and says a later commit that changes a counted file gets the final figure here). The rule is `git diff --numstat` over the same 8 counted files, insertions plus deletions, B to b4ba72578c1b0ad2098e0bd8dc2b2281e1916c33. At F, taken three-dot from M, so that main's changes are not counted — `git diff --numstat M...F` over those 8 paths, with M and F as in item 1 — the figure is 1195, and each of the 8 per-file figures of Amendment 4 item 1 is unchanged. The same count from B to R equals the count from B to b4ba72578c1b0ad2098e0bd8dc2b2281e1916c33, so no commit of the piece after the latter changes a counted file; the F1 commit changes `KNOWN-LIMITATIONS.md` only. Taken three-dot from B, which is an ancestor of F, `frontends/shell/src-tauri/src/lib.rs` reads 211 and not 178, since main's changes come in with the main-in; that count includes main's lines and is not the piece's.

11. **The architect's findings 2 and 3, and the reviewer's row of its F3, of the build gates of 2026-12-11** (ADV-2026-12-11-32 item 5, `state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-32-the-retry-item-86s-comment-two-replacements-the-architects-words-where-the-gates-differ-one-words-commit.md`), as written. Amendment 4 is not edited. Byte-copied by script from `state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-build-gate-architect.md` (the line "New line for the closing amendment" under its finding 2, and under its finding 3), and from `state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-build-gate-reviewer.md` (the "New row" under its finding F3, whose recount is the reviewer's):
Finding 2 —
```
`SkpHost::open_attempt` takes `set_aside_file_id: bool`, the request field today's body reads (ADR-016 Amendment 3); K-R4 carries out `project_reopen_skp.rs`'s `Rig::inside` steps inline, since that rig is private to its own test binary.
```
Finding 3 —
```
§3's before-and-after hash is made by W-R1, K-R1c and `a_second_attempt_appends_one_trace_line_to_the_session_log` only.
```
Reviewer F3 —
```
Amendment 4 item 1's comment-line counts, recounted with an added non-blank line counted as a comment when its text after leading whitespace starts with `//` (`git diff b4d174974c1c4641a182c85e053d4ae7c4538046 b4ba72578c1b0ad2098e0bd8dc2b2281e1916c33`): `kernel/tests/injected_watch/mod.rs` 7 of 34, `kernel/tests/source_watch_ordering.rs` 41 of 329, `kernel/tests/open_retry_trace.rs` 20 of 160, `kernel/tests/pre_admission_retry_windows.rs` 28 of 158; the other figures stand.
```

12. **The narrow read's F2** (ADV-2026-12-12-32 item 4, `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-32-the-retrys-f1-the-reviewers-new-in-one-worker-commit-after-the-report-is-filed-the-cite-check-then-the-series-at-that-head.md`), as the reviewer gives it, byte-copied by script from the "New" of its F2 in `state/consults/gates/2026-12-12-open-tried-once-more-after-a-notification-before-admission-main-in-narrow-read-reviewer.md`:
`§2b first bullet and §9 Order, the item's place: ADV-2026-12-12-26 item 2.`

13. **The narrow read's F3** (ADV-2026-12-12-32 item 4; the reviewer's F3 asks that the closing amendment name where the run's exit code is recorded, beside the output's hash). It is recorded in the header of `state/consults/gates/2026-12-12-open-tried-once-more-after-a-notification-before-admission-merge-commit-checks-by-the-custodian.md`, in the one paragraph that gives the output's hash (item 2 above); the output file the reviewer read has no exit-code line, and this header is where the code is.

14. **The builder's pointer** (ADV-2026-12-13-03 item 4; ADV-2026-12-13-04 item 4; `state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-03-the-retrys-owners-index-the-builder-gets-its-pointer-now-in-the-same-commit.md`; `state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-04-the-retrys-owners-index-the-builders-pin-is-the-shells-test-alone.md`). A fourth pointer beside §9's three, by ADV-2026-12-13-03, on lead-data's finding; its pin is the shell's test alone, by ADV-2026-12-13-04 item 2. Both stand in I (item 1): `spatial_kernel::skp::SkpHost::with_open_retry_trace`, pinned by `frontends/shell/src-tauri/src/lib.rs::tests::a_second_attempt_appends_one_trace_line_to_the_session_log`.

### Amendment 6 — 2026-12-13 — the form's path in nine comments (ADV-2026-12-13-05): references only, for the merge request

*References only. Nothing above is edited.*

1. **The ruling.** `state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-05-the-retrys-nine-comments-cite-the-form-at-governance-forms-one-worker-commit-before-the-merge.md`, items 1 to 6.
2. **The commit.** N = 253b0ae5e8aa9a7c761df5987dd3cba1f2e67c8f, one commit on I = d5c29f27d40d4ce2153ab9ab8717888170220f06 (Amendment 5 item 1), puts `governance/forms/` before the form's path in nine comment lines of six files: `kernel/src/skp.rs` three; `frontends/shell/src-tauri/src/lib.rs` two; `kernel/tests/open_project_retry.rs`, `kernel/tests/open_retry_trace.rs`, `kernel/tests/pre_admission_retry_windows.rs` and `kernel/tests/source_watch_ordering.rs` one each. The worker's report is `state/consults/gates/2026-12-13-open-tried-once-more-after-a-notification-before-admission-form-path-in-comments-worker-report.md` (its headline: both format checks exit 0, the cite check exit 0).
3. **The custodian's script** (ADV-2026-12-13-05 item 3). `state/consults/gates/2026-12-13-open-tried-once-more-after-a-notification-before-admission-form-path-in-comments-check-by-the-custodian.md`: the six files alone, nine lines, each a `//` line, each its old line with `governance/forms/` put in; exit code 0.
4. **CI at N,** by gh at this filing: 12 runs, each completed in success: 49051998670 (Product CI — shell, on the pull request); 49051998651 (Rust fmt, on the pull request); 49051998578 (DCO sign-off, on the pull request); 49051998583 (Ported notices, on the pull request); 49051998668 (Exposure scan, on the pull request); 49051998629 (Governance CI — plan, queue, site, on the pull request); 49051998706 (Product CI — Rust workspace, on the pull request); 49051995725 (Product CI — shell, on the push event); 49051995714 (Ported notices, on the push event); 49051995771 (Rust fmt, on the push event); 49051995756 (Governance CI — plan, queue, site, on the push event); 49051995768 (Product CI — Rust workspace, on the push event).
5. **The paths check** (ADV-2026-12-12-25 item 8). The merge base of N with main at 28ad3ca0d552b014acbe115ee6e658d571f8676d is e72edf1cb3271fd6e4e3c4a043e4686107f35d5b; the piece changes 12 paths from it; none is among the paths main changes from it.
6. **The head.** N replaces I as the head that Amendment 5 item 1 names for the merge request. No narrow read and no re-gate (ADV-2026-12-13-05 item 4); the series at F and the runs at H stand for N (item 5).
