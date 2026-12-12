# The retry (open-tried-once-more-after-a-notification-before-admission): the architect's build gate at f98fcdbb, PASS WITH NOTES

*Filed by the custodian. The report of the architect (Opus), the build gate at the words head under ADV-2026-12-11-29 items 3 to 5; by the facts script its first call was at 2026-12-11T22:41:20.010Z and its last at 2026-12-11T22:50:17.543Z, on claude-opus-5-5 alone, its calls Glob 10, Read 62, Grep 36, SubagentHandback 1. Received before 2026-12-11T22:50:26Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (22454 bytes, sha256 03e102d367ed5376470bf4db2868b9d2e580616a1d0191bfdce4d092c9e9f269). The report's path line carries no REPORT PATH label; the custodian checked the path against it.*

---

RETRY ARCHITECT BUILD GATE AT f98fcdbb: PASS WITH NOTES; findings 6 (cut/open-tried-once-more-after-a-notification-before-admission @ f98fcdbbd72805c3756f7a4d3f6a92b67de045f6)

All six findings are Documentation. None is Correctness or Evidence. Under the proportional-gates rule each one is must-fix before the merge, and none needs a re-gate. Finding 6 goes to the advisor, with no New from me.

## 1. §9's architect items, read against the code at K

**§8, item by item (`kernel/src/skp.rs`; `frontends/shell/src-tauri/src/lib.rs`)**
1. **Pass.**
   - A second attempt is taken only on `Err(AttemptRefusal::ChangeBeforeAdmission { .. }) if !cancel.is_cancelled()` in `open_under`.
   - These all return `Other`:
     - a recorded `CoverageLost`, in both arms;
     - the no-signal fallback;
     - the `open_cancellable` error, where the latch is never read;
     - both `unknown_dataset` close-race returns.
2. **Pass.** There are two sequential calls to `open_attempt`. The second result is returned through `map_err(AttemptRefusal::into_error)`. There is no loop.
3. **Pass.** No sleep, timer, `Instant` or poll is added to either function. The only blocking points are today's:
   - the latch and catalog locks;
   - `drop(watch)`, which joins the watch's threads (§2a item 3).

   The trace closure adds one file append and flush under `SessionLog`'s mutex. No host lock is held at that point.
4. **Pass.** The decision matches on the `AttemptRefusal` and `WatchSignal` variants only.
5. **Pass.**
   - The catalog entry is removed in both arms, and the `Arc<Dataset>` that `remove` returns is discarded.
   - The handle and latch are locals, and the watch is dropped.
   - The second attempt calls `open_cancellable` again, and `Catalog::open_cancellable` builds a new `Dataset` (H-C).
6. **Pass.** `SessionRef::mint` and `mint_for_open` run only after every refusal return. The latch never reaches `Admitted` on a refused attempt, so the sink's `Admitted` arm cannot run for it.
7. **Pass.** On every refusal path that holds a watch, the watch is dropped before `open_attempt` returns:
   - the `Watching` arm;
   - the `open_cancellable` error path, through `drop(arm_outcome)`;
   - the close race.

   `ChecksOnly` holds no watch.
8. **Pass.**
   - One `format!` builds the line, which carries only the `&'static str` action. The engine's labels are fixed (`action_label`, or `"directory-renamed"` in `engine/src/watch.rs`).
   - The line goes to standard error and to the closure. It is written once per call, and only on the retry path. It names no cause.
   - The session-log form is `<unix-ms> info <line>`: a timestamp, not a duration.
9. **Pass.** No string the window shows is added or changed.
10. **Pass.**
    - `engine/` and `protocol/` have empty diffs (numstat).
    - Under `frontends/`, only `src-tauri/src/lib.rs` and `src-tauri/src/state.rs` change, as Amendments 1 to 3 declare. Nothing changes under `frontends/shell/src`.
    - The descriptor checks are untouched.
11. **Pass.** One `pub` item, `SkpHost::with_open_retry_trace`, as Amendment 1 and ADV-2026-12-11-04 allow. `fire_on_next_arms` and `arm_count` are test-module functions (§4).
12. **Pass.** The tests wait only on channels with declared ceilings: `REWRITE_SIGNAL_WAIT`, `BOUNDED_WAIT`, `CHILD_WAIT`, and the form's 100 ms no-event checks. Each test uses a folder under the tests' own temporary folder or `target/fixtures`.
13. **Pass.** See question 3.
14. **Pass.** No timing claim, and no `docs/08` claim.
15. **Pass.** SOURCE-WATCHER changes by 11 added lines and 0 removed, appended only.

The invalidators and block-on-sight items Amendment 1 item 6 adds also hold. There is no command, dependency or feature, and the line's text is built in one place.

**docs/01 (never block, cancellable).**
- Both attempts run under the one token that `begin_open` registered for the whole call: `OpenGuard` in `open_dataset`, or the project route's own guard. Each `open_cancellable` observes that token.
- No blocking wait is added.
- One window does not observe the token: after the guard check and before the second `open_cancellable` (the line, the append, the second `arm()`). A Cancel landing there is observed by the second `open_cancellable`. No cancellation figure is claimed, so ADR-018 is not engaged. This is not a finding.

**docs/02 and docs/10.** No wire change. `OpenDatasetResponse` keeps its shape, and there is no new command and no MCP surface. The trace stays in the host. Control plane only.

**ADR-006.** The open's class is unchanged. The source is read twice and written never, and the session-log line is an instrument surface, not a side-effect operation.

**ADR-018.** Each constant is declared in the code as a harness ceiling and never as a claim. No figure is published.

**ADR-035.**
- Decision 4 holds: only the admitted attempt reaches `SessionRef::mint`.
- Decision 3's "no live generation, no end" holds for a refused attempt: no generation is minted, the latch is never `Admitted`, and no watch thread outlives the drop.
- Re-arming sits in "What this ADR does not decide" and is untouched after admission.

**SOURCE-WATCHER §7 and §8 item 6, with Amendment 8 as appended at D.**
- Each attempt arms once, at most one watch stands, and the admitted open keeps its one watch, never re-armed.
- §8 item 1 holds: there is no poll or timer.
- Amendment 8 item 4's per-attempt reading matches the code.

**The seam rule.**
- W-R1 runs from the real shape: the product `PlatformWatch`, wrapped only to report and rewrite, through a real `SkpHost::open_dataset`.
- K-R4 runs from the real shape: a real `SkpHost`, `StepRecorder` and `Projects`, with the request decoded from wire JSON. Its arm is `InjectedArm`, and W-R1 covers the real watch.
- The kernel-to-shell seam has a product caller, `setup`. Its test drives a real `SkpHost` into a real `SessionLog` through the same `append_open_retry_trace`.
- `setup`'s wiring is pinned only by a scan of the text, as Amendments 2 and 3 declare.

**C3's "no wait and no timer".** In `open_under` I read:
- the mint of the assertion and identity;
- one `open_attempt`;
- the match with the cancel guard;
- one `format!`, one `eprintln!`, and the optional closure call;
- one more `open_attempt`.

In `open_attempt` I read today's body, with `path` and `set_aside_file_id` passed as parameters. Its only blocking points are the locks and the join inside `drop(watch)`, both present before this piece. There is no loop, sleep, timer, `Instant` or poll.

## 2. The recorded mutations

Every `RECORDED MUTATION` comment in diff.txt words its row's mutation in §4 and the amendments. The labels below are the form's.

| Row | Comment matches | Can be built at K |
|---|---|---|
| K6 (a) and (b) | yes, and it keeps the two older ones | yes |
| GS1 | yes; its old mutation stands | yes |
| K-R1, mutations (1) and (2) | yes | yes |
| K-R1b `one_change_before_a_checks_only_outcome_is_tried_once_more_and_admitted_checks_only` | yes | yes |
| K-R1c `the_admitted_open_holds_what_its_own_attempt_read_after_its_own_arming` | yes, with Amendment 2 item 12's rewrite branch | yes, see below |
| K-R2 | yes | yes |
| K-R2b | yes | yes |
| K-R2c | yes | yes, see below |
| K-R3 | yes, as Amendment 2 item 9 reads it | yes |
| K-R4 | yes | yes |
| K-T1 (a), (b) and (c) | yes | yes |
| W-R1 | yes | yes |
| `a_second_attempt_appends_one_trace_line_to_the_session_log` | yes (Amendment 1 item 4) | yes |
| `setup_passes_the_open_retry_trace_over_the_managed_session_log` | yes (Amendment 2 item 2) | yes |

The three rows the reviewer builds:

- **K6 (b): can be built.**
  - Wrap the second attempt's return in `open_under`, `map_err(AttemptRefusal::into_error)`, so that it puts another `detail` into `SkpError.fields`. That field is a `pub BTreeMap<String, String>` in `protocol/skp/src/v0/error.rs`.
  - K6 then fails at its detail assertion, which comes before its arm count. GS1 asserts the code only and stays green.
- **K-R2c: can be built.**
  - In `open_attempt`'s `if let Err(e) = outcome` arm, after `drop(arm_outcome)` (which joins the threads), read the latch. `latch` is in scope there. When the latch holds a `Change { action }`, return `ChangeBeforeAdmission { action, error: error_of(&e) }`.
  - The second attempt meets the same directory with nothing queued, since the queue holds one. The code and detail assertions pass, and the test fails at its arm count: 2 where 1 is expected.
- **K-R1c: can be built**, all inside `kernel/src/skp.rs` and with no `pub` item. The build needs three things:
  - (i) In the `Watching` arm's refusal, keep the `Arc<Dataset>` that `self.catalog.remove(handle)` returns instead of discarding it.
  - (ii) Carry it to `open_under`, either as a field on `ChangeBeforeAdmission` or as a parameter of `open_attempt`.
  - (iii) In the second attempt, keep the `arm()` call but replace `open_cancellable` with an insert of the kept `Dataset` under the new handle. The insert goes through `Catalog`'s crate-private `lock_write`, which `skp` can reach, as it already reaches `lock_read`.

  `describe`'s `row_count` comes from `identity.verified_rows()`, which the open sets. The test therefore fails at `row_count` (40 against 25), or at the rewrite if the kept pool holds the file.

  The worker found it "hard to build". It is not impossible, so ADV-2026-12-11-29 item 5's fallback is not triggered by this reading. The reviewer's build decides.

## 3. Item 86 at K

**Clauses, each checked against `open_under` and `open_attempt`:**
- **Bold title, and "starts watching ... before it reads":** signed. `self.arm.arm` runs before `open_cancellable`. Off Windows, `ChecksOnly` records no signal.
- **"sets that try aside, keeps nothing ... once more from the start, with a new watch":** signed, read with the clause on the exceptions.
- **"If the watch reports a change during the second try too ... `engine.source_changed` ... message still says ...":** signed. The second error is returned as it is, and the engine's `SourceChanged` arm in `engine/src/error.rs` holds the message. There is a named case under finding 6.
- **"There is no third try":** signed.
- **"lost coverage ..., when the open was cancelled, or when the engine itself refuses ... not tried again":** signed, with a named case under finding 6. The fallback refuses as coverage lost.
- **"shows nothing of the first ... read twice ... not measured":** signed. There is no event, the catalog holds one entry, and the response comes from the second attempt.
- **"it writes one line to its session log ... no path, no name and no duration ... admitted at once writes none":** signed.
  - `SessionLog` is managed in `setup`, and if it cannot be opened the app refuses to start.
  - The closure looks the log up at call time.
  - The line's form is `<ms> info <line>`.
- **The sitting's clauses:** signed against the human's answers of 2026-12-05, Part AD, row AD2: online-only, and `engine.source_changed` with the before-admission detail. "In a OneDrive folder" rests on the form's §2b, where ADV-2026-12-11-02 item 2 says AD2's row names OneDrive. I was not given the walkthrough row. The answers row that the comment points to says "online-only" and does not name OneDrive. This is an observation, not a finding.
- **Rule 5 and the download-after-open clauses:** signed. The sink's `Admitted` arm in `open_attempt` calls `end_generation` and nothing reloads.

**The comment, symbol by symbol.** Each symbol exists where it says, with the role it says:
- `open_under` and `open_attempt` in `kernel/src/skp.rs`;
- `AttemptRefusal::ChangeBeforeAdmission`;
- `engine_error_of_pre_admission_signal`;
- `SourceChanged` in `engine/src/error.rs`;
- the sink's `Admitted` arm in `open_attempt`;
- `with_open_retry_trace`, with the line written in `open_under`;
- `append_open_retry_trace` and `setup`'s closure in `frontends/shell/src-tauri/src/lib.rs`.

The ten tests the comment lists stand in the files it names. Its sentence on replacing the v0.2 item drops the form's condition "if this piece is on main by then" (§2b). That sentence is the advisor's ruled wording, and ADV-2026-12-11-02 item 2 governs that merge, so I sign it.

**Amendment 4 item 2's reading holds.** No text of the piece says the refusal is caused by a download. That covers item 86 and its comment, Amendment 8, the grandparent note, the code comments, the test docs and the PR body. Item 86 says that whether the download was the change reported "is not established".

## 4. The shell and its cycle

- `append_open_retry_trace` is private, writes only on `Some`, and calls `SessionLog::append`.
- `setup` builds `SkpHost::new(..).with_open_retry_trace(Arc::new(move |line: &str| ..))` over `app.handle().clone()`.
- **Amendment 2 item 8: no teardown relies on `SkpHost` being dropped.**
  - `SkpHost` has no `Drop` impl. The only `Drop` impls in `kernel/src` belong to other types.
  - The emitter thread's comment already places the end of its `recv()` loop at process teardown.
  - `RunEvent::Exit` ends the session history by an explicit `recorder.end_session()`, and the file's own comment says the process ends straight after it.
  - The host was not dropped before the process ended before this change either.
- **Amendment 3 item 5: yes.** `append_open_retry_trace(handle.try_state::<SessionLog>().as_deref(), line)` stands on one line inside `setup`. Rust fmt and Product CI for the shell are green at b4ba7257 (ci-push.txt).

## 5. The overrun

No line over the budget does anything the form and Amendments 1 to 4 do not declare. Every added line belongs to one of:
- the split, the typed refusal and the trace;
- the builder, its field and its closure;
- the two test-support counters and their private helper;
- the §4 tests and those of Amendments 1 and 2, with their local arms and helpers;
- the `state.rs` doc.

I made no recount. ADV-2026-12-11-29 item 4 counts 41 of 329 comment lines in `source_watch_ordering.rs`, and Amendment 4 item 1 counts 42. That is recorded size, not scope.

## 6. The texts appended at D

- **SOURCE-WATCHER Amendment 8** equals the form's draft with Amendment 1 item 13's two replacements and its class line, and with the date filled in. Items 1 to 3, 5 and 6 are unchanged from the draft.
- **The grandparent note's item** equals Amendment 1 item 14's words, and its class is 5. Its heading omits that it was written after that piece's results and merge. That form's Header requires it in the first line (finding 1).

## 7. The worker's departures

Named in the custodian's header:
- the report-form departures;
- the `Claude-Session` trailer on two of the three commits;
- `<ADV id>` left in place, which f98fcdbb resolved.

All three are process, outside the form, and none is a finding.

From the report's own list:
- **`open_attempt`'s extra `set_aside_file_id`:** needed to keep today's body (ADR-016 Amendment 3; §2a item 7, "unchanged"), and private. It departs from §2a item 1's signature without an amendment (finding 2).
- **The machine-use items** (rustfmt outside a hold, the `--no-run`, the foreground calls, the log edits, the hold minutes): outside the form, no finding.
- **The two stand-in mutations and K6 (b):** Amendment 4 item 3 covers them.

Not named by the worker: K-R4 carries out the rig's `inside()` steps inline (finding 2).

## 8. The pull request's body

The merge order matches §9's Order with Amendment 3 item 4: after PR 370 and after the held branches the form names, nine with Amendment 3 item 4's addition. It takes main in first, per ADV-2026-12-11-25 item 2, which keeps ADV-2026-12-11-02 item 4. The body omits two things (findings 4 and 5):
- §9's "its item stays the last of the file";
- that Open GeoParquet takes the retry as well as Open project.

## 9. Posture

- **(a) docs/09, read whole: changes nothing.**
  - The added log line is local, attributable and token-free. `state.rs`'s doc records it among the host's lines that take no token.
  - No grant, socket, credential or telemetry changes.
- **(b) Data-plane admission (ADR-019, ADR-020): changes nothing.**
  - The first attempt's `DatasetHandle` is never returned, and its catalog entry is removed.
  - No ticket, generation or `StreamHandle` is minted for a refused attempt.
  - The `CancelKey` is the same across both attempts.
  - `protocol/` and the origin and token path are untouched.
- **(c) What the page may call: changes nothing.** No command, binding or file under `capabilities/` changes (numstat), and nothing changes under `frontends/shell/src`.

## Findings

**1. Documentation: `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md`, the heading of Amendment 2.**
- **What goes wrong:** that form's Header requires an amendment written after an outcome to say so in its first line, and this heading does not. These are the worker's words, not the human's, so they are applied with no re-gate.
- **Old:** `### Amendment 2 — 2026-12-11, a note read with `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` Amendment 8 and `governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md` (Amendment 1 item 14)`
- **New:** `### Amendment 2 — 2026-12-11, written after this piece's results were seen and after its merge (PR #173, merge commit f3426ba8): a note read with `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` Amendment 8 and `governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md` (Amendment 1 item 14)`
- **Check:** PR #173 and f3426ba8 are that form's Amendment 1.

**2. Documentation: `SkpHost::open_attempt` (`kernel/src/skp.rs`) and K-R4 (`kernel/tests/open_project_retry.rs`).**
- **What goes wrong:** two departures from §2a item 1 and from Amendment 2 item 11 / §4 are undeclared. The closing amendment names each, by reference.
- **New line for the closing amendment:** "`SkpHost::open_attempt` takes `set_aside_file_id: bool`, the request field today's body reads (ADR-016 Amendment 3); K-R4 carries out `project_reopen_skp.rs`'s `Rig::inside` steps inline, since that rig is private to its own test binary."

**3. Documentation: §3's "Every fixture is hash-verified before and after."**
- **What goes wrong:** only W-R1, K-R1c and `a_second_attempt_appends_one_trace_line_to_the_session_log` hash their fixtures. K6, GS1, K-R1, K-R1b, K-R2, K-R2b, K-R2c (a directory), K-R3, K-R4 and K-T1 do not. No claim among C1 to C8 rests on those hashes, and no record may say they were made.
- **New line for the closing amendment:** "§3's before-and-after hash is made by W-R1, K-R1c and `a_second_attempt_appends_one_trace_line_to_the_session_log` only."

**4. Documentation: pr-405-body.md, the first sentence.**
- **What goes wrong:** it narrows the retry to projects, but `open_dataset` takes it too (K-R1). These are not the human's words.
- **Old:** "An open of a project is tried once more when the watch reports a change between arming and admission; a change in the second attempt refuses the open as today."
- **New:** "An open (Open GeoParquet, and Open project's data step) is tried once more when the watch reports a change between arming and admission; a change in the second attempt refuses the open as today."
- **Check:** `open_under`'s callers are `open_dataset` and `Projects::open_project` (§0 item 1), pinned by K-R1 and K-R4.

**5. Documentation: pr-405-body.md, "Merge order".**
- **What goes wrong:** the body omits §9's condition that the item stays last. These are not the human's words.
- **Old:** "It takes main in before its merge request (ADV-2026-12-11-25);"
- **New:** "It takes main in before its merge request, and item 86 stays the last item of `KNOWN-LIMITATIONS.md` (§9's Order; ADV-2026-12-11-25);"

**6. Documentation, for the advisor, with no New: item 86's comment in `KNOWN-LIMITATIONS.md`.**
- **What goes wrong:** two cases fall outside the item's sentences. Each needs timing inside one `open_dataset` round trip, so neither blocks. By the wording-blocks rule they are named for the item's source comment:
  - (i) A change reported during the second try, whose read the engine refuses or the operator cancels, is refused with that refusal's code (`Other`, from the `open_cancellable` error path), not `engine.source_changed`.
  - (ii) A Cancel that lands after `open_under`'s `!cancel.is_cancelled()` check and before the second `open_cancellable` starts the second try. That try then refuses as cancelled.
- **Next step:** the advisor rules the comment's words before any commit changes them.

## Files read

- **Given, D:/wt-data/retry-gates-1211/ref:**
  - read whole: form.md, ruling-29.md, ruling-28.md, code-worker-report.md, kl86-worker-report.md, diff.txt, numstat.txt, SIZES.txt, pr-405-body.md, ci-push.txt.
- **The checkout D:/wt/read-retry-1211:**
  - `kernel/src/skp.rs`: `OpenRegistry` through `describe`'s head, and greps;
  - `kernel/src/lib.rs`: `Catalog`, and a grep;
  - `kernel/tests/project_reopen_skp.rs`: the rig, and a grep;
  - `kernel/tests/source_watch_ordering.rs`: greps;
  - `engine/src/watch.rs`: the label mapping, and a grep;
  - `engine/src/error.rs`: a grep;
  - `protocol/skp/src/v0/error.rs`: a grep;
  - `frontends/shell/src-tauri/src/lib.rs`: `setup`'s head, and greps;
  - `frontends/shell/src-tauri/src/state.rs`: `SessionLog`;
  - SOURCE-WATCHER form: §2b, §7 and §8, and a grep;
  - grandparent form: Header and §10, and a grep;
  - ADR-035: Decision through "What this ADR does not decide";
  - ADR-018: Decision;
  - ADR-006: whole;
  - ADR-019: Decision;
  - ADR-020: headings;
  - `docs/09_Security_and_Privacy.md`: whole;
  - the human's answers of 2026-12-05, Part AD: whole;
  - the ADV-2026-12-11-25 directive: whole.

**Paths needed and not given:** `frontends/shell/MANUAL-WALKTHROUGH.md`, row AD2, to resolve "in a OneDrive folder" against its row rather than against the form's record.

**Departures from the brief:**
- My first line adds the branch and the commit after the brief's form, as my definition's Round 25 item 2 rule requires.
- A grep over `protocol/` also matched `protocol/skp/SKP-V0.md`, a protocol document and not code.
- I read only the headings of ADR-020, and answered posture (b) from ADR-019's Decision, ADR-035 and the diff.

state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-build-gate-architect.md

No call was refused.
