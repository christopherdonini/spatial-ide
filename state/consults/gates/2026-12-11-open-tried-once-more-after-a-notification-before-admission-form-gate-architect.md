# The retry's form: the architect's form gate at b84c7674: FAIL, words only; the trace's place proposed (Q-1), Q-3, Q-4 and Q-7 answered

*Filed by the custodian. The report of the architect (Opus), the form gate, attempt 1, on the form `governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md` as committed at b84c7674 (ADV-2026-12-11-02 item 1); read only, in a read worktree of main at b84c7674; its words go to the advisor before any commit (ADV-2026-12-11-02 items 6 and 7; ADV-2026-11-27-10 item 2); by the facts script its first call was at 2026-12-11T01:19:49.329Z and its last at 2026-12-11T01:30:21.258Z, on claude-opus-5-5 alone, its calls Read 111, Glob 12, Grep 80, SubagentHandback 1. Received before 2026-12-11T01:31:57Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (23446 bytes, sha256 f6cccc85fd7b4a84bd41f4ea52bfd2757c9ffa49f74d73ef17ffedcad6e9845d). Nothing is changed.*

*Gate-log row 1067, FAIL. Its proposed Amendment 1, its words for Amendment 8 and for the note on WATCH-GRANDPARENT-SPAWN-SIGNAL's form, and the trace's line are proposals; none is committed before the advisor's word.*

---

VERDICT: FAIL — main @ b84c7674f7182131dc144e556aae253baac4ab5b (the form's commit, b84c7674). Two points block, both on Evidence or Correctness: K-R4's arm count cannot hold as written; and the trace as declared (standard error only, with §8 items 10 and 11 in force) is kept in no file in any build and reaches nothing in a release build. Both are fixed by words, in one appended amendment before code.
Q-1 PLACE: the shell's session log. SessionLog::append("info", ..) is called from a closure in lib.rs `setup`, reached through one kernel `pub` builder on SkpHost. The kernel keeps its eprintln. A §10 amendment comes first, because the place changes what §1, §5 and §8 items 10 and 11 declare.

**Check 1 — the class: met.**
- ADV-2026-11-16-06 item 2 (a), read whole: concurrency, a piece across a module seam, and over 260 lines each require the full form and both gates.
- AUTONOMY §21a, read: the piece alters "a stated guarantee or invariant" (rule 4, case (e)).
- AUTONOMY §21c, read: the form's §7 estimates about 585 to 840 lines, over the 150-line bound.
- ADV-2026-12-10-39 item 2 also grades the piece full form.
- The header is right.

**Check 2 — the rulings, clause by clause.**
ADV-2026-12-11-02:
- Item 1: met. The form is committed and this gate is next. Note: §9's first Order bullet still states ADV-2026-12-10-39's order for the form gates. Item 1 replaces that order, and item 1 also forbade any change other than items 2 to 5, so the bullet stays. The closing amendment should name item 1.
- Item 2: met. Number 86; the words are marked not ruled; both directions are recorded in §2b; and §2b carries the on-main condition.
- Item 3: met. The rule and the list are stated; G3 counts and PR 396 does not; the count is 8.
- Item 4: met (§9 Order, the base).
- Item 5: met (§9 Operator and §1a).
- Item 6: answered below (check 4).
- Item 7: answered below (check 5). The words go to the advisor.
- Item 8: met. Nothing is reserved, and the piece is not in v0.2.

The approved draft ADV-2026-12-06-37:
- Item 1, the narrowing: met in §2 and §8, and in Amendment 8 items 1 and 4, subject to finding A3.
- Item 2, "The app's trace records that two attempts were made": NOT met as declared (finding C1).
- Item 3, main and not v0.2: met.
- Item 4, the gap and AD2: met. I resolved §1a's block against the draft's item 4 byte for byte, and it matches. The attribution above it is wrong (finding D1).

Other rulings:
- ADV-2026-12-05-53 item 3, the trace in the smallest place the shell's own process can record it, with no new member in a reply: the session-log place meets it.
- ADV-2026-12-05-49 item 4, the KNOWN-LIMITATIONS item says what the session log holds for an open tried twice: not met by item 86's draft (finding D3).
- ADV-2026-12-10-36 item 3, a test and a mutation for each claim: met, except C6 once its place moves (finding C1).
- I did not resolve against its source the quotation in §0 marked verbatim from ADV-2026-12-05-49 item 2 ("fits the observation of the sitting of 2026-12-05"). It is the advisor's text, not the human's. The reviewer resolves it.

**Check 3 — §9's architect items.**
- **ADR-035, read whole:** it does not constrain the second attempt, so lead-data's reading HOLDS.
  - Decision 4 gives one SessionRef per successful open, and only the admitted attempt reaches `mint_for_open`.
  - Decision 3: a refused attempt has no live generation, so it has no end.
  - Its "What this ADR does not decide" list carries "re-arm, reload or a restored generation". I checked the form's quote against the source and it matches.
- **Rule 4 and case (e):**
  - The narrowing holds only if Amendment 8 reads, per attempt, every SOURCE-WATCHER sentence that says "per open". Item 4 names case (e), §7's re-arms row and §8 item 6.
  - It does not name §2b's "Watch lifetime" bullet ("One watch per open, never re-armed; a reopen is a new open") or §7's "Handles and threads per open | 2 and 2" row. Both are read as current unless named (finding A3).
  - §8 item 6 ("an in-open re-arm") is honoured by the form's §8 item 7 and §7's "Watches standing per open call | at most 1". The first watch is dropped, and its threads joined (`SourceWatch::drop` in engine/src/watch.rs), before the second `arm()`.
- **§8, item by item:**
  - Items 1, 2, 4 to 7, 9, 13 and 14 can be enforced by reading the diff of `open_under`/`open_attempt` and the tests. Items 1, 2, 5 and 6 are also pinned by K6, K-R1, K-R2, K-R2b, K-R2c and K-R3.
  - Item 3 can be enforced by reading only. The form says so in §4.
  - Item 8 can be enforced by K-T1's assertions and a reading.
  - Items 10 and 11 can be enforced, but they block the only place that meets approved item 2 (finding C1).
  - Item 12 can be enforced by a reading. K-T1's channel wait meets it (check 5).
  - Item 15 can be enforced by the diff of SOURCE-WATCHER's form.
- **docs/01, principle 7:**
  - Both attempts run under one `CancelToken` from `begin_open`.
  - The second attempt is taken only when `!cancel.is_cancelled()` (K-R3), and `open_cancellable` observes the token in each attempt.
  - There is no blocking wait: `arm()`'s handshake `await_first_read` is the existing one, bounded by the watch thread's first read, and it is unchanged.
  - The project route maps a cancelled token to `OpenFailure::Cancelled` after either attempt (`Projects::open_project`).
- **docs/02 and docs/10:** no wire change as declared. With the Q-1 place there is still no SKP member, no command and no MCP surface. The session log is a shell-local file. docs/02 and docs/10 were not re-read this session; I relied on the form's declaration and on the code read (cannot say beyond that).
- **ADR-006:** an open stays outside the three classes, as ADR-035 Decision 7 says of the event. Nothing becomes undoable or an external side effect. Unchanged.
- **ADR-018:** cancellation stays observed by the worker that owns the attempt. The retry adds no new cancel instant, and no figure is claimed (§8 item 14). Unchanged.
- **Seam rule:**
  - W-R1 is from the real shape: `PlatformWatch` through `SkpHost`, with the product `SourceWatchArm`, `ArmedWatch::resolves_unchanged` and `WatchSignal::Change{action}`, as engine/src/watch.rs has them.
  - K-R4 is from the real shape through `open_project_command`, but its assertions are wrong (finding E1).
  - Product callers:
    - `open_attempt` and `AttemptRefusal` are private, called by `open_under`. `open_under` is called by `open_dataset` and `Projects::open_project`, so the callers are real.
    - `fire_on_next_arms` and `arm_count` are test-module functions, not crate items. They are allowed.
    - The Q-1 builder's product caller is lib.rs `setup`.
  - K-R2b's double breaks `ArmedWatch`'s contract on purpose, to reach the fallback that `open_under` really has (`resolves_unchanged()` false with no signal). That is legitimate as an imagined failure of the real interface, not an imagined interface.
- **Operator-visible rule:**
  - The trace's draft words state an engine fact and a kernel fact (a notification arrived, and the open was tried again), with no consequence owned by another module.
  - The refusal's detail stays `engine_error_of_pre_admission_signal`'s.
  - No string the app shows changes (§8 item 9).

**Check 4 — Q-1, as ADV-2026-12-11-02 item 6 directs.**

Which builds keep a standard-error line:
- **Debug builds are console processes** (main.rs `cfg_attr(not(debug_assertions), windows_subsystem = "windows")` is off). These are `npm --prefix frontends/shell run tauri dev` and `npx tauri build --debug --no-bundle` run from a console.
  - The line shows in the launching terminal only.
  - No file keeps it, and it is gone when the terminal closes.
- **Release builds have no console**, so the line reaches nothing. These are the installed NSIS artifact (Part M), `measure-build`, and any build without debug_assertions. `refuse_to_start`'s doc in lib.rs says this.
- **cargo test** shows it only under `--nocapture`.
- **The session log** (`SessionLog::open` in `setup`, both build modes, at `%LOCALAPPDATA%\dev.spatialide.shell\logs\session-*.log`) is kept in every build.

The build the human sits with:
- The dev build: state/drafts/sitting-script-2026-11-24.md runs `npm --prefix frontends/shell run tauri dev`.
- Its terminal shows the line, but nothing keeps it.
- Sittings already read the session-log file, which is the place a sitting reads.

Smallest place that keeps the line in the sitting build and in every other build: the shell's session log.
- **Kernel:**
  - One `pub` builder on SkpHost, for example `pub fn with_open_retry_trace(self, trace: Arc<dyn Fn(&str) + Send + Sync>) -> Self`, stored as an `Option`.
  - `open_under` calls it with the same line it writes by eprintln, at the single point where it takes the second attempt.
- **Shell:** in lib.rs `setup`, a closure over `app.handle().clone()`:
  - it calls `try_state::<SessionLog>()` and `append("info", line)`. The lookup is lazy because `setup` manages the log after it builds the host.
  - When there is no log, the line goes to standard error only.
  - The precedent is `setup`'s existing `session_log.append("info", &origin_line)`.
  - K-4's scan reads commands.rs only, so it is unaffected.

Cost:
- One kernel `pub` item, with its product caller in `setup`.
- One or two files under frontends/shell/src-tauri: lib.rs, plus a shell test.
- No wire member, no command, no capability, no lockfile change, no user-visible string.
- The three posture sentences change nothing (check 7).
- §7's budget grows by an estimated 40 to 80 lines across 2 or 3 files.

The cheaper alternative is the terminal, which costs nothing.
- It shows the line at the dev sitting, but no file keeps it, and it is absent from every release build.
- ADV-2026-12-11-02 item 6 reads "A line written only where the build the human sits with keeps nothing does not meet that sentence". Whether the terminal "keeps" the line goes to the advisor. The session-log place meets either reading.

Line words, proposed and unchanged from the draft: an open was tried once more: a change notification ({action}) arrived for its source before admission
- Clause check:
  - "tried once more": `open_under` takes the second attempt only on `AttemptRefusal::ChangeBeforeAdmission` under an uncancelled token.
  - "a change notification ({action})": `WatchSignal::Change{action}`, whose `action` is a fixed label (engine/src/watch.rs).
  - "before admission": the latch is `PreAdmission` when the signal was recorded.
- The line holds no path, handle, reference or cause.
- These are not the human's words. They go to the advisor.

Nothing reserved is needed: no red line, no ADR status, no security posture change.

**Check 5 — Q-3, Q-4, Q-7.**
- **Q-3:** proposed, a one-item appended note to WATCH-GRANDPARENT-SPAWN-SIGNAL's form, written after its results were seen and after its merge (f3426ba8), class 5.
  - That form's §1 (i) says a signal recorded before a ChecksOnly outcome "refuses the open".
  - Its §2c defines InjectedArm's fire-and-remove.
  - GS1's assertions change (2 arms).
  - Amendment 8 sits in another file, so a reader of that form would read §1 (i) as current.
  - The note's words: "§1 (i), for a `Change` only, is read with `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` Amendment 8: the open is tried once more, and a `Change` in the second attempt refuses it. GS1 queues its `Change` on two arms. Nothing else changes."
  - It sits outside the budget. Words to the advisor.
- **Q-4:**
  - Amendment 8 is class 5, a scope narrowed on a ruling: the human's approval of ADV-2026-12-06-37 item 1.
  - Its first line says it was written after the results were seen and after the merge, per docs/PREREGISTRATION-TEMPLATE.md's Header rule.
  - Class 9 does not fit, because Amendment 8 narrows SOURCE-WATCHER's refusal and adds no work to that piece.
  - The drafted heading is right. Fill in `<date>`, and replace the angle-bracket class line with "Class 5, a scope narrowed on a ruling."
  - Amendment 8's text needs finding A3.
- **Q-7, W-R1's repeats:** 5.
  - Each repeat runs on a fresh file in its own folder under the tests' own temp folder (`temp_dir`, as watcher_first_read_windows.rs does), with no folder shared between repeats.
  - `BOUNDED_WAIT` makes at least 25 s a harness cost, not a claim.
  - The in-place rewrite writes the same bytes, calls `sync_all` and closes its handle before the wait on the channel. This is the consult of 2026-12-06's §4 condition, that the second watch must not see the test's own rewrite.
  - A miss is class 2 with the run named, as §5 already says.
- **Q-7, K-T1:** the wait meets §8 item 12.
  - A single `recv_timeout(CHILD_WAIT)` on a channel that the reader thread sends at EOF, then `child.wait()`, or kill and wait at the ceiling, is a wait on a signal, not a poll.
  - K-T1 must not copy session_history_crash.rs's `try_wait`/`sleep(50 ms)` loop.
  - The child prints handles on standard output, so standard output must be drained on its own reader thread as well. Otherwise a full pipe can stall the child (finding E3).

**Check 6 — §4 to §8.**
- **Predictions:** P-1 to P-3 are complete and fit the tests, except K-R4's count (E1). P-2's K6/GS1 "1 where 2" holds only if the count is asserted before K6's later clean open (E2).
- **Invalidators:** complete. The §5 invalidator "a `pub` item … is needed. For the trace this goes to the advisor" is now triggered by Q-1. That is the directed route (item 6), not a stop of the piece.
- **Runnable:** yes, with these points for the reviewer:
  - K-R1c rewrites a fixture after the first attempt's `Dataset` is removed. Whether the engine still holds the parquet open (a Windows sharing violation) is not established by my reads. K-R1c must use a fixture name of its own.
  - K-R2c's code for a directory path with no identity declared: I did not read `Dataset::open_inner`, so I cannot say.
  - K-R3 is feasible: `resolves_unchanged` is called after `open_cancellable` returns Ok, and `SkpHost::cancel(CancelRequest)` is `pub`, routing a non-stream handle to `opens.cancel`.
- **§7:** the ceilings are right as harness ceilings. `<W-R1 repeats>` is 5 by Q-7. The Q-1 place changes the budget and the file count before code, which is declared by amendment, not by a class 8 overrun (finding C1).

**Check 7 — posture.**
- Posture (a): docs/09, read whole, changes nothing. A local session-log line carrying an action label is an attributable, logged local trace. It holds no secret, and nothing is collected externally.
- Posture (b): ADR-019 and ADR-020 change nothing. No data-plane admission or origin is touched, either as declared or at the Q-1 place. Both ADRs were not re-read this session; I relied on the code read.
- Posture (c): page calls, commands and capabilities change nothing. The Q-1 place adds no command, no binding and no file under `capabilities/`.

**Findings**

**C1 — Correctness. Must be fixed before code; words only, by §10 amendment.**
- Approved item 2 and C6 are delivered only by an eprintln in the kernel (§2a items 5 to 7 and K-T1). That line is kept in no file in any build and reaches nothing in a release build. The evidence is main.rs's `cfg_attr` and `refuse_to_start`'s doc.
- §5 ("`frontends/` have empty diffs") and §8 items 10 and 11 forbid the place that meets the item.
- Per ADV-2026-12-11-02 item 6, an appended amendment comes first, its words to the advisor (proposed Amendment 1 below).

**E1 — Evidence. Must be fixed before code; words only.**
- K-R4 asserts "`arm_count` for the data file is 2", but §4 defines `arm_count(path)` as counting "every `arm()` call for `path`".
- The rig's `saved()` (project_reopen_skp.rs) opens the same data path through the same arm before the save, so the count at the end is 3.
- The queue and the count must also be keyed on the exact path string that the reopen passes in `OpenDatasetRequest.path`. InjectedArm keys on an exact PathBuf, so a different spelling never fires: K-R4 would then pass at the base and P-2 would fail. The reviewer confirms that string.

**E2 — Evidence. Must be fixed before code; words only.** K6 runs a later signal-free open, which today uses the same fixture. Its "`arm_count` is 2" must be asserted before that open.

**E3 — Evidence. Must be fixed before code; words only.** K-T1 must drain the child's standard output too, on its own reader thread.

**A3 — Architecture (a record of a guarantee). Must be fixed before Amendment 8 is committed; words only. Not the human's wording.**
- Amendment 8 item 4 omits §2b's "Watch lifetime" bullet and §7's "Handles and threads per open" row.
- Its line "It changes no code of this piece and reopens none of its gates" is untrue: `open_under` is SOURCE-WATCHER's code.

**D1 — Documentation, must-fix before the merge; words only, not the human's wording.**
- §1a says "The human's words, byte-copied and marked verbatim. The quotation names the cloud client, as the human typed it:".
- The human typed "approved ADV-2026-12-06-37". The text is the advisor's draft, which the human approved.

**D2 — Documentation, must-fix before the merge; words only.** The form's opening note still says "It is not committed." That is stale at b84c7674.

**D3 — Documentation, must-fix before the merge.**
- Item 86's draft says nothing of what the session log holds for an open tried twice (ADV-2026-12-05-49 item 4).
- For the advisor's words at the worker's head: one clause, that the app's session log records one line when an open is tried a second time.

**Operator note, to the advisor.** sit-v02 is `release/v0.2` and the piece is not in v0.2. The AD2 sitting after the merge needs a checkout based on main, and §9's Operator line does not name one.

**Proposed text, whole, appended to §10 (words to the advisor before any commit; the class is the advisor's):**

```
### Amendment 1 — <date>, declared before any code, after the architect's form gate (state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-architect.md): the trace's place (ADV-2026-12-11-02 item 6), and the tests' words

<Class: 9, a scope addition on the human's approved ADV-2026-12-06-37 item 2, if the advisor reads that item as the standing rule; otherwise the advisor names it.> It adds work before code; §7 is not edited.

1. The trace (C6) is written in two places by one call. The kernel keeps its standard-error line. SkpHost gains one `pub` builder, `with_open_retry_trace(self, trace: Arc<dyn Fn(&str) + Send + Sync>) -> Self`, that `open_under` calls with the same line, once, where it takes the second attempt. Its product caller is `setup` in `frontends/shell/src-tauri/src/lib.rs`, whose closure looks up the managed `SessionLog` and calls `append("info", line)`; with no log, nothing more is written. §5's "frontends/ have empty diffs" and §8 items 10 and 11 are read with this item: the builder and the `setup` closure are the only `pub` item and the only `frontends/` change allowed.
2. New test, shell crate, from the real shape: a real `SkpHost` built with the builder over a closure that appends to a real `SessionLog` in a test folder, a local `SourceWatchArm` that delivers one `Change { action: "added" }` inside its first `arm()` only, and one open. Asserts: `Ok`; the log file holds exactly one line with the trace's words and `added`, and no line holds the fixture's path or the returned handle. Mutation: the builder's call in `open_under` removed — fails at the count (0).
3. Budget added, estimated: `kernel/src/skp.rs` 10 to 20 more; `frontends/shell/src-tauri/src/lib.rs` 10 to 20; the shell test 30 to 50. About 635 to 930 across 7 or 8 files.
4. K-R4: "`arm_count` for the data file is 2" is read as "`arm_count` for the data file rises by 2 across `open_project_command`"; the queue and the count are keyed on the exact path string the reopen passes in `OpenDatasetRequest.path`.
5. K6 and GS1: the arm count is asserted before any later open of the same fixture.
6. K-T1: the child's standard output and standard error are each drained on their own reader thread; the channel is sent when both reach their end.
7. W-R1: `<W-R1 repeats>` is 5, each on a fresh file in its own folder under the tests' own temp folder; the rewrite writes the same bytes, calls `sync_all` and closes its handle before the wait on the channel.
8. §1a's line above the quotation is read as: "The words of the approved draft ADV-2026-12-06-37, item 4, which the human approved; byte-copied and marked verbatim:". The opening note's "It is not committed." is superseded: the form is committed at b84c7674.
```

Amendment 8, proposed words in place of the draft:
- Old (found once, in the Amendment 8 draft block): "It changes no code of this piece and reopens none of its gates."
- New: "It changes no code itself: the code is that form's piece's, under that form's gates, and none of this piece's gates reopens."
- Old (found once): "4. The brief's case (e), §7's row on re-arms per open and §8 item 6 hold for the second attempt:"
- New: "4. The brief's case (e), §2b's \"Watch lifetime\" bullet, §7's rows on re-arms per open and on handles and threads per open, and §8 item 6 are read per attempt, with at most one watch standing, and hold for the second attempt:"

Files read (all at D:/wt/read-1211s, main b84c7674):
- **Whole:**
  - the form;
  - ADV-2026-12-11-02;
  - the human's approval directive of 2026-12-10, and the approved draft ADV-2026-12-06-37;
  - ADV-2026-12-10-36, ADV-2026-12-10-39, ADV-2026-12-06-35, ADV-2026-11-21-24, and the Part AD answers directive of 2026-12-05;
  - docs/09; ADR-035; docs/PREREGISTRATION-TEMPLATE.md; docs/01;
  - frontends/shell/src-tauri/src/main.rs, state.rs; frontends/shell/src/diagnostics/log.ts;
  - kernel/tests/injected_watch/mod.rs, watcher_first_read_windows.rs.
- **In part:**
  - ADV-2026-12-05-53 items 3 and 7; ADV-2026-12-05-49 items 2 and 4; ADV-2026-12-05-50 item 1; ADV-2026-11-16-06 item 2; ADV-2026-11-26-22 (by search);
  - AUTONOMY §21a to §21c;
  - kernel/src/skp.rs: `CoverageOutcome` through `open_under`, `cancel`, `close_dataset`'s head, and the host_minted functions;
  - kernel/src/project/mod.rs, around `open_project`;
  - engine/src/watch.rs: the traits, `PlatformWatch`, `SourceWatch`, `await_first_read`, `spawn_watch_thread` and `arm`'s head;
  - frontends/shell/src-tauri/src/lib.rs (head through `setup`); commands.rs: the open commands, `binding_log_session_event` and K-4;
  - MANUAL-WALKTHROUGH.md: the head, Prerequisites and Part AD;
  - the sitting script, by search;
  - SOURCE-WATCHER's form: §2b, §7 to §10 and its amendments;
  - WATCH-GRANDPARENT's form: §1 to its Amendment 1;
  - the 2026-12-06 finding-d architect consult: §3, §4 and §6;
  - source_watch_ordering.rs, session_history_crash.rs, project_reopen_skp.rs;
  - ADR-018 (to Decision 2); ADR-006;
  - KNOWN-LIMITATIONS.md: items 23 to 26 and the item index by search.
- **Not read (cannot say where a finding rests on them):** docs/02, docs/10, docs/README; ADR-019 and ADR-020 (whole); engine/src/error.rs; `Dataset::open_inner`; .claude/agents/architect.md; the Part AD architect read of 2026-12-05.

REPORT PATH: state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-architect.md

No call was refused.
