# The protocol's text lets the session log keep two kinds of handles: full preregistration

**Authority.** The human's approval of 2027-01-01 (`state/directives/2027-01-01-the-humans-message-adv-2027-01-01-46-39-30-22-and-20-approved.md`), which puts ADV-2027-01-01-20 in force (`state/consults/2027-01-01-advisor-draft-adv-2027-01-01-20-for-the-humans-approval-handles-in-the-session-log-not-the-humans-words.md`, "the filed draft" below), items 2 to 5.
**Drafted by** the architect on the custodian's order, from the code at main 4ebd30797eded8726323379a6a5cdc458673a278.
**Committed before any change. Append-only once committed.**
**Class:** full, both form gates and both build gates.
**Order.** After the section on the session log in docs/09, which is merged (item 5 of the filed draft). Stop 4 guards §3 and the end of §8.
**Gates of this form.** The architect and the reviewer, each PASS WITH NOTES, nothing blocking, on 2027-01-01 (`state/consults/gates/`, the two reports whose names end in form-gate-architect and form-gate-reviewer). Their words, and one sentence on which they differed, are ruled by ADV-2027-01-02-07 (`state/directives/2027-01-02-advisor-ruling-adv-2027-01-02-07-the-protocols-exception-for-handles-its-words-after-both-form-gates.md`) and stand in the text below.

## 0. Disclosure

- Every fact about the code is a read at the commit above. Nothing was run. The worker and the gates find each site again by its symbol.
- One fact comes from a run of another piece: the framework repeated what was sent in three of four malformed calls (the comment of item 133 in `KNOWN-LIMITATIONS.md`).
- No measurement is made, so no fixture drive matters.
- The words of section 2 are ruled by the advisor (ADV-2027-01-02-07).

## 1. What this form does not claim

- Not that a cancel key can never reach the log inside the text of an error (section 4).
- Not that the log is safe to publish. Item 133 keeps its warning.
- Not that any line of the log changes. No code, message, field or version changes.
- Nothing about standard error or the page's own console, which the exception does not cover (section 6).
- Nothing about what WebView2 keeps in its own folder.
- No performance claim.

## 2. The change

**2.1 Pair 1, `protocol/skp/SKP-V0.md` §3. The one place of the exception.** OLD stands once.

OLD
```
block are both unsatisfied, so no handle may address a feature or dataset across sessions.
```
NEW
```
block are both unsatisfied, so no handle may address a feature or dataset across sessions.

**One exception, for the app's own session log alone (docs/09, "The session log"):** its lines may
hold a `DatasetHandle` and a `StreamHandle`, so that one stream can be followed when a fault is
looked for. It covers no other file and no other log, and no handle is used again after a restart.
For a `CancelKey` and a `SessionRef` the whole rule stays: neither may be written to disk or logged.

```

The exception is a paragraph of its own: NEW holds an empty line before it, and ends with one.

| Clause of NEW | Ground |
|---|---|
| the app's own session log alone | filed draft, item 4 |
| a `DatasetHandle` and a `StreamHandle` | filed draft, items 3 and 4; section 3 here |
| so that one stream can be followed | filed draft, item 3 |
| no other file and no other log | filed draft, item 4; section 6 here |
| no handle is used again after a restart | filed draft, item 4; section 5 here |
| the whole rule stays for the other two: neither may be written to disk or logged | filed draft, item 4; §3's own words |

The rule's own sentence stays word for word. The comment on `PoolPollTasks` quotes its twin in `handles.rs` and stays true.

**2.2 Pair 2, `protocol/skp/src/v0/handles.rs`, the module comment.** OLD stands once.

OLD
```
//! "stability across reopen" OPEN block are both unsatisfied).
```
NEW
```
//! "stability across reopen" OPEN block are both unsatisfied).
//! SKP-V0.md §3 states the one exception: the app's session log, for two of these kinds.
```

Ground: the comment repeats the rule in full, so without a pointer it would contradict §3. It points and does not restate.

**2.3 Pair 3, `SKP-V0.md` §8, a dated note at the end of the section.** OLD stands once.

OLD
```
## 9. Attribute projection on `viewport_query`
```
NEW
```
### Note: the app's session log may hold two kinds of handles (<the day of the commit>; no literal change)

`skp/0.23` stands; no literal is bumped and no fixture changes. §3 said without exception that no handle may be written to disk or logged, while lines of the app's session log hold the handles of streams and datasets. §3 gains one exception, for that log and for those two kinds alone (docs/09, "The session log"). The rest of the rule stays, and no request, reply or refusal changes. §3 is brought current in place.

## 9. Attribute projection on `viewport_query`
```

**Why no version is raised, and why a note is owed.** §4 item 13 ties a new version string to a change of a field. None changes here. §8 calls §§1 to 7 the live description, updated in place, and itself the dated history. Its last notes record changes of words under "no literal change" and say which section was brought current. This note follows them. No earlier entry is touched. The worker writes the day of the commit, by `date -u`, in the place that NEW leaves open.

## 3. The lines that write a handle

**Method.** A search for calls of `logSessionEvent` under `frontends/shell/src`, without test files, less its definition in `log.ts` and a comment in `renderTrace.ts`, gives **53**. Each call's arguments were read. For the host, a search for `.append(` under `frontends/shell/src-tauri/src`, less tests, comments, the file's own opening and the page's redacted path, gives **12**.

**Streams: 20.**

| File | Lines |
|---|---|
| `candidateArmSession.ts` (9) | candidate-tile-terminal; candidate-unplaced-rows-gave-way; untiled-stream-cancel-rejected; candidate-untiled-terminal; candidate-unplaced-rows-cancel-rejected; candidate-unplaced-rows-cut (two); candidate-unplaced-rows-terminal; untiled-stream-relinquish-cancelled |
| `tileViewportStreamManager.ts` (4) | tile-stream-cancel-rejected; tile-stream-relinquish-cancelled; tile-stream-mint-abandoned; tile-stream-mint-recovered |
| `viewportStreamManager.ts` (3) | stream-batch-dropped-not-live; session-ended; stream-terminal-self-cancelled |
| `tableSource.ts` (3) | table-cancel-failed; table-terminal-self-cancelled; table-stream-failure |
| `App.tsx` (1) | stream-terminal-failure |

**Datasets: 4.** candidate-session-ended-source-changed, candidate-grid-frame-established and candidate-covering-truncated in `candidateArmSession.ts`; canvas-ref-null-at-capture in `App.tsx`.

**The same two kinds inside a text.** `StreamRegistry::redeem` names the ticket in its refusals, and `SkpError::unknown_dataset` names the dataset's handle. The exception covers both, since it speaks of what a line may hold.

**Host: none of 12.** Ten are in `lib.rs` and two in `pool_poll.rs`. They hold fixed words, counts, origins, or a failed check's error. The page-end line holds three counts (`page.rs`).

These counts agree with the counts of record.

## 4. Session references and cancel keys

**On purpose: none.** None of the 65 calls passes either value as its own argument.

**A session reference: no way in was found.**
- No command accepts one (§3, its third minting rule), so the page sends none and a refusal of a call has none to repeat.
- `routeDatasetSessionEndedEvent` in `App.tsx` builds its line from the reason alone.
- The decoder in `skp/events.ts` writes the kind of fault, key names or an unknown reason, never the payload.
- The host's emitter writes a failed emit's error to standard error, never the event.

**A cancel key: two ways, neither reached in ordinary use as far as the code shows.**
1. **A typed refusal.** `SkpError::cancel_key_in_use` and the refusal `malformed_cancel_key` (`parse_cancel_key`) name the key. The lines admission-refused, reopen-refused and recover-refused write a refusal's whole message. The page makes a new random key for each call (`newCancelKey`), so neither refusal is expected. A fallback, for a page without `crypto.randomUUID`, makes a key with a dot. The protocol refuses that key, and the line would hold it. The later piece on the refused lines closes this way, if its lines write neither the message nor the field `cancel_key` of these refusals; its gates check that.
2. **The framework's refusal of a call.** It can repeat what was sent. `call` in `skp/client.ts` throws it on, and the handlers of `errorHandlers.ts` write it if nothing catches it. The `cancel` command carries the key too, in `handle`, and `requestOpenCancel` catches no rejection of it. The page sends the key as a string and each request takes a string, so no product path to such a refusal was found. Only a run could show the framework's words for each command.

**A near case.** A publish's cancel key is "prepare:" and the dataset's handle (`prepare_cancel_key` in `publish.rs`). It is not a protocol `CancelKey`, whose alphabet has no colon. A dataset handle in the log lets a reader work it out. Only the app's page can send it.

**The answer.** "Never logged" is true as a rule for what the app writes by its own hand. It is not a promise about every error's text. NEW states the rule alone; docs/09 and section 14 tell the second.

## 5. What a handle in the log is worth

| Clause | Ground |
|---|---|
| After the session, nothing. | The ticket registry and the catalog are in the process's memory (`StreamRegistry`, `Catalog`). |
| During it, without the token, nothing on the data plane. | `upgrade` in `protocol/data-plane/src/server.rs` checks origin and token before a ticket can be redeemed. |
| With the token, a stream's handle works once. | `StreamRegistry::redeem` refuses a second use. |
| And for at most 30 seconds after it was made. | `TICKET_TTL` in `kernel/src/skp.rs`; `redeem` sweeps expired tickets first. |
| And only before the app has used or cancelled it. | The same function. |
| A dataset's handle gives nothing on the data plane. | The shell's data plane takes tickets only (`EngineSourceFactory::ticket_only`). |
| On the control plane, either serves only the app's own page. | The commands are reached by Tauri's invoke alone (§4 item 2). |

## 6. Other writers

| Writer | Holds a handle today? |
|---|---|
| Audit log (`IntentRecord`, `OutcomeRecord`) | No. No field for one; the source's name comes from the file's name. |
| Step record (`session_history.rs`) | No. It carries the lasting dataset reference; the open's name stays in memory (`Holder`). |
| Recovery store (`recovery.rs`) | No writer of its own was found outside tests. It reads the step record. |
| Project file and the machine's records (`kernel/src/project/`) | No. They carry the same lasting reference and paths. |
| Published bundle | No. `dataset_name_for` takes the file's name. |
| Level-of-detail cache (`engine/src/lod.rs`) | No. Its key is the file's content. |
| Measuring build | No file of its own. Its two lines go to the session log and hold counts. |
| **The page's own console** | **Yes, both kinds.** `renderTrace.ts` writes them with `console.debug`, for the live developer tools. The file calls this not persisted. NEW does not cover it. |
| **Standard error** | **Yes, one line:** `end_session_if_source_changed` in `kernel/src/lib.rs` names the dataset, which in the app is its handle. |

Standard error is not a file, and a release build on Windows has no console for it; whoever starts the app can lead it into a file, as the suites' launcher is written to do. The page's own console also gets handles: nine functions of `renderTrace.ts` write one or both kinds, at 21 calls, in every build, and `emitDecodeLine` in `stallTrace.ts` writes a stream's in instrumented builds. It is no file either. The approval names neither, so NEW covers neither, and §3's rule is not kept there today. Those lines are one later piece with a node of its own (ADV-2027-01-02-07); no word of this piece widens the exception to them.

## 7. Other documents and comments

| Place | Verdict |
|---|---|
| docs/09, "The session log" | Stands. The human's words say "handles"; §3 now says which kinds. |
| docs/10 | Stands. It lists stable and temporary handles as a topic and has no rule on logging. |
| docs/11 | Stands. ResourceRef is still not met. |
| ADR-012 | Stands. It speaks of the token. |
| ADR-016 | Stands. It speaks of a generation, not a handle. |
| ADR-019 (Proposed) | Stands. It speaks of a handle that lasts past a restart. |
| ADR-029 (Proposed) | Stands. Its operation id is no handle of the two kinds, and the exception does not reach it. |
| ADR-035 | Stands. The reference stays under the whole rule. |
| ADR-036 | Stands for what it governs, the recorder and its files. Amendment 2 item 1 says that an open's name is never written to disk. In the app that name is the dataset's handle, and the session log holds it, before this piece and after it. The comment of `Holder` in `session_history.rs` says the same. |
| ADR-037, section 3 (iv) | Stands. It speaks of the page-end line, which holds counts. |
| §4 item 10; the doc of `SessionRef` | Stand. |
| Comment on `PoolPollTasks` | Stands. It speaks of its own map, and its quote stays true. |
| `protocol/data-plane/README.md`; `kernel/README.md` | Stand. Each speaks of the data-plane crate. |
| `KNOWN-LIMITATIONS.md` item 133 | Visible text stands; it does not speak of handles. Its comment already says that lines hold these two kinds. |
| The console's standing header and its walkthrough line | Stand. "Session-scoped" stays true. |

No accepted ADR needs an addition for this piece. Whether ADR-036 gets a dated note on that one sentence is the human's (section 14).

## 8. Tests

**No existing check holds these words.** `verify-quotes.mjs` finds a marked quote somewhere in the tree. `verify-cites.mjs` proves that a line exists. No test was found that reads either file as text.

**No standing test is proposed.** It would guard the spelling of a few lines and would not notice a new line that logs a cancel key. Instead the worker makes one comparison by script, and each build gate makes it again with a script of its own. It is not committed; its text and output stand in the report.

- **T1.** Each OLD stands once in its file at the base. Each NEW, as ruled, stands once at the head.
- **T2.** With each NEW turned back into its OLD, both files equal the base, byte for byte.
- **T3.** The added part of pair 1 stands in §3, and the note stands last in §8.
- **T4.** No other file differs from the base but this form and the custodian's records.

**Shown to fail, on copies outside the tree:** one letter of NEW changed (T1 red); one other line changed (T2 red); the note put before the one above it (T3 red); a third file changed (T4 red).

**Also run by the worker:** `verify-cites.mjs`, `verify-quotes.mjs` and `verify-test-claims.mjs` under `scripts/plan/`, and `cargo fmt --check`. Pairs 1 and 3 move later lines of `SKP-V0.md` down. The worker lists each unpinned line cite into that file which now points elsewhere. ADR-023, ADR-029, ADR-033 and ADR-037 hold such cites. They are reported, not edited.

**What CI runs.** Pair 2 changes a comment in a `.rs` file, so by their path rules these start: the Rust workspace, the shell, the format check and the governance checks. The exposure scan has no path rule.

**Expected:** T1 to T4 green at the first try, and no product test changes its result, since no code changes.

## 9. Scope and ceiling

| File | Lines, added plus removed |
|---|---|
| `protocol/skp/SKP-V0.md` | 10: six in §3, two of them empty; four in §8 |
| `protocol/skp/src/v0/handles.rs` | 1 |

**Ceiling: 2 files, 16 lines.** This form, the plan and the ledger are not counted. Over the ceiling is a stop.

**Out of scope:** every line of code; the later pieces that bring other log lines to docs/09's section; the removal of the token from the address lines; the line on standard error and the page's own console; any check in code; every document of section 7.

## 10. Stops

1. A gate finds the exception wider than the human's message. It goes back to them.
2. A line is found that writes a cancel key or a session reference on purpose, or in ordinary use.
3. A writer to disk other than the session log is found to hold a handle.
4. An OLD does not stand exactly once, or main has changed §3 or the end of §8.
5. Main changed a log line since this form's commit. The worker names it; the advisor says whether sections 3 and 4 are read again.
6. A third file is needed.
7. Any refusal by a hook or a check.

**What would show this piece wrong:** a third kind of value that NEW lets into the log, or a second file that it lets a handle into.

## 11. The gates' questions

Both form gates and both build gates try every clause of NEW against the code at their own head, and give the three sentences on posture.

- **The architect:** Is any word wider than the human's message? Does the last sentence of pair 1 state the rule for the other two kinds and permit nothing? Does any document of section 7 now contradict §3? Is the note right by §8's own rule?
- **The reviewer:** Do 53, 20, 4 and 12 come out again? Is there a third way for a cancel key, or any way for a session reference? Does a writer of section 6 hold a handle? Does a script of the reviewer's own give T1 to T4?

## 12. The human's three rules

- **An operation says which records it will use.** Not touched: no operation and no screen text changes.
- **Scrolling changes no control.** Not touched: no control changes.
- **Opening a tool never moves the map.** Not touched: no code changes.

## 13. Posture

1. **docs/09:** changes nothing; its section already lets the log hold handles, and the protocol's text now permits there, for two kinds, what it forbade.
2. **How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing; origin, token and ticket are asked for as before.
3. **What the page may call:** changes nothing; no command, capability or grant is added or widened.

## 14. For the human's sight

- The words of pair 1, as the advisor's words under their approval and not theirs.
- That "never logged" holds for what the app writes by its own hand, and that an error's text is not searched.
- The line on standard error that names a dataset's handle, the page's own console, which gets both kinds, and that the advisor has ruled one later piece for both.
- The sentence of ADR-036, Amendment 2 item 1, that is not true of the session log by its letter.

No string of the app changes, so no placeholder waits.

## 15. Amendments

Empty when committed. Append-only.

### Amendment 1, 2027-01-02 (post-result)

*Written by the custodian on main, after both build gates and before the commit that it orders. Words alone.*

Both build gates at 9696418de ended PASS WITH NOTES with nothing blocking (`state/consults/gates/2027-01-02-the-protocol-text-lets-the-session-log-keep-two-kinds-of-handles-build-gate-architect.md`, `state/consults/gates/2027-01-02-the-protocol-text-lets-the-session-log-keep-two-kinds-of-handles-build-gate-reviewer.md`). ADV-2027-01-02-10 (`state/directives/2027-01-02-advisor-ruling-adv-2027-01-02-10-the-protocols-exception-after-both-build-gates-one-sentence-for-the-note.md`) takes the architect's F1 letter for letter.

**Pair 3 of section 2.3 changes in one line of its NEW,** and in nothing else. That line held this sentence, once:

```
§3 gains one exception, for that log and for those two kinds alone (docs/09, "The session log").
```

It now holds in its place:

```
§3 gains one exception, for that log and for those two kinds alone (docs/09, "The session log"). It does not cover one line on standard error that holds a dataset's handle, nor the page's own console, which gets both kinds: there §3 is not kept on the day of this note.
```

- The change goes in by one commit of words on the branch, with no second read. The four comparisons of section 8 run once more, T1 and T2 against pair 3 as it now stands.
- The ceiling of section 9 holds: two files, eleven lines by git's count, as before, since the sentence stands within its line.
- The moved line cites that the worker lists are not whole. The reviewer names two more, both stale before this piece: one in the comment on the wire code in `impl PublishError` (`kernel/src/publish/error.rs`), which goes to the next light batch, and one in section 8 of the protocol's text, which stays, as an earlier form left it there on purpose.

### Amendment 2, 2027-01-02 (post-result, closing): pull request 570 at d504d488a75a97a91466a00594531c4f41358d3c

*Class 1, written after the results.* No sentence above is edited.

**1. Size.** Eleven lines added and none removed in two files, by `git diff --numstat` against 7408404e4: `protocol/skp/SKP-V0.md` 10, `protocol/skp/src/v0/handles.rs` 1. The ceiling is two files and 16 lines. No line of code.

**2. The gates.** Both form gates and both build gates passed, the build gates with notes and nothing blocking; Amendment 1 names their reports. No gate of this piece ended without a pass. Neither build gate finds the exception wider than the human's message.

**3. After the gated head 9696418de** stands one commit, d504d488a: the one sentence that Amendment 1 gives, entered by a script from that amendment. Nobody reads it again, by ADV-2027-01-02-10 item 2. The four comparisons of section 8 ran once more at d504d488a, T1 and T2 against pair 3 as amended: all four green, each of the four faults red, and a copy without the sentence red (`state/consults/gates/2027-01-02-the-protocol-text-lets-the-session-log-keep-two-kinds-of-handles-build-worker-report-2.md`).

**4. Checks at d504d488a:** fifteen of fifteen rows ended with success, the head of each read from the job itself: every commit is signed off 164845629835, no profile path in the range 164845628889, ported-notices 164845628496 and 164845617203, cfg boundary 164845628928, the format of the Rust code 164845628796, the plan's checks 164845628766, the shell's checks 164845629027, the build of the installer 164845629345, the tests of the workspace on Windows 164845629400 and 164845617224, on Ubuntu 164845629132 and 164845617431, on macOS 164845629253 and 164845617472.

**5. Stops.** None was met. The line cites into `protocol/skp/SKP-V0.md` that this piece moves are listed in the worker's first report and, two more, in Amendment 1. They are reported and not edited.

**6. Carried on,** each on the plan: the line on standard error and the page's own console; the refused lines of the session log, the other lines and the address lines; one cite in `kernel/src/publish/error.rs`.

**7. The holds of this piece:** none. Nothing was built on the laptop and the app was not started.

**8. Not shown.** That no error's text can ever carry a cancel key: section 4 names two ways, neither reached in ordinary use as far as the code shows, and neither was run.

docs/09: changes nothing in the document; the protocol's own rule gets the exception that its section already supposes, as the human approved with ADV-2027-01-01-20. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.
