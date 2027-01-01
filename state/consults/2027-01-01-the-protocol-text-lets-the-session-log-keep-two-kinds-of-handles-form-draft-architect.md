DRAFT READY. Three pairs. The exception stands in one place: `protocol/skp/SKP-V0.md` §3, after the sentence on sessions.

REPORT PATH: state/consults/2027-01-01-the-protocol-text-lets-the-session-log-keep-two-kinds-of-handles-form-draft-architect.md

Read at `main @ 4ebd30797eded8726323379a6a5cdc458673a278`, by Read, Grep and Glob. I ran nothing.

**For the advisor**
1. **The last sentence of pair 1.** It says that an unexpected error's text is not searched for a cancel key or a session reference. It repeats docs/09's own exception and grants nothing new. I recommend it. Without it, pair 1 ends at the word "one." (section 2.1).
2. **One line outside every exception.** When a source changes during use, the kernel writes the dataset handle to standard error (`EngineSource::end_session_if_source_changed`, `kernel/src/lib.rs`). That is neither the session log nor a file, and a release build on Windows has no console. If standard error counts as a log, the rule is already broken there. I did not widen the exception. Is a small later piece wanted that takes the handle out of that line?
3. **Cancel keys in refusals.** Two typed refusals name the key, and three lines write a refusal's whole message. Ordinary use does not reach this, and the later piece on the refused lines closes it. Is that enough?
4. **The note of pair 3.** Are its words and its date right? I took the date of today.

**In doubt**
- "Never logged" holds for what the app writes by its own hand. It is no guarantee about the text of an error.

**Not checked**
- How the framework words a refusal. I rely on the run of 2027-01-01 that item 133's comment records.
- What WebView2 keeps in its own profile folder. It is outside the checkout and I did not look there.
- Whether CI is green on these changes. Only a run shows it.

# The protocol's text lets the session log keep two kinds of handles: full preregistration

**Authority.** The human's approval of 2027-01-01 (`state/directives/2027-01-01-the-humans-message-adv-2027-01-01-46-39-30-22-and-20-approved.md`), which puts ADV-2027-01-01-20 in force (`state/consults/2027-01-01-advisor-draft-adv-2027-01-01-20-for-the-humans-approval-handles-in-the-session-log-not-the-humans-words.md`, "the filed draft" below), items 2 to 5.
**Drafted by** the architect on the custodian's order, from the code at main 4ebd30797eded8726323379a6a5cdc458673a278.
**Committed before any change. Append-only once committed.**
**Class:** full, both form gates and both build gates.
**Order.** This piece goes before every later change of the protocol's text.

## 0. Disclosure

- Every fact about the code is a read at the commit above. Nothing was run. The worker and the gates find each site again by its symbol.
- One fact comes from a run of another piece: the framework repeated what was sent in three of four malformed calls (the comment of item 133 in `KNOWN-LIMITATIONS.md`).
- No measurement is made, so no fixture drive matters.
- The words of section 2 are proposals. The advisor rules them.

## 1. What this form does not claim

- Not that a cancel key can never reach the log inside the text of an error (section 4).
- Not that the log is safe to publish. Item 133 keeps its warning.
- Not that any line of the log changes. No code, message, field or version changes.
- Nothing about standard error, which the exception does not cover (section 6).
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
For a `CancelKey` and a `SessionRef` the whole rule stays: no line of the app is written to hold one.
The text of an error that the app did not expect is written as it came (docs/09), and is not searched
for either of them.
```

If the advisor rules the last sentence out, NEW ends at "to hold one." and is two lines shorter.

| Clause of NEW | Ground |
|---|---|
| the app's own session log alone | filed draft, item 4 |
| a `DatasetHandle` and a `StreamHandle` | filed draft, items 3 and 4; section 3 here |
| so that one stream can be followed | filed draft, item 3 |
| no other file and no other log | filed draft, item 4; section 6 here |
| no handle is used again after a restart | filed draft, item 4; section 5 here |
| the whole rule stays for the other two | filed draft, item 4 |
| no line is written to hold one | section 4 here |
| an unexpected error's text, as it came | docs/09, "The session log", "What it may hold" |
| not searched for either | `SessionLog::append_redacted` in `frontends/shell/src-tauri/src/state.rs` removes the session token alone |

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
### Note: the app's session log may hold two kinds of handles (2027-01-01; no literal change)

`skp/0.23` stands; no literal is bumped and no fixture changes. §3 said without exception that no handle may be written to disk or logged, while lines of the app's session log hold the handles of streams and datasets. §3 gains one exception, for that log and for those two kinds alone (docs/09, "The session log"). The rest of the rule stays, and no request, reply or refusal changes. §3 is brought current in place.

## 9. Attribute projection on `viewport_query`
```

**Why no version is raised, and why a note is owed.** §4 item 13 ties a new version string to a change of a field. None changes here. §8 calls §§1 to 7 the live description, updated in place, and itself the dated history. Its last notes record changes of words under "no literal change" and say which section was brought current. This note follows them. No earlier entry is touched.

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
1. **A typed refusal.** `SkpError::cancel_key_in_use` and the refusal `malformed_cancel_key` (`parse_cancel_key`) name the key. The lines admission-refused, reopen-refused and recover-refused write a refusal's whole message. The page makes a new random key for each call (`newCancelKey`), so neither refusal is expected. A fallback, for a page without `crypto.randomUUID`, makes a key with a dot. The protocol refuses that key, and the line would hold it. The later piece on the refused lines closes this way.
2. **The framework's refusal of a call.** It can repeat what was sent. `call` in `skp/client.ts` throws it on, and the handlers of `errorHandlers.ts` write it if nothing catches it. The page sends the key as a string and the request takes a string, so no product path to such a refusal was found. Only a run could show the framework's words for each command.

**A near case.** A publish's cancel key is "prepare:" and the dataset's handle (`prepare_cancel_key` in `publish.rs`). It is not a protocol `CancelKey`, whose alphabet has no colon. A dataset handle in the log lets a reader work it out. Only the app's page can send it.

**The answer.** "Never logged" is true as a rule for what the app writes by its own hand. It is not a promise about every error's text. NEW says the first and names the second.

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
| **Standard error** | **Yes, one line:** `end_session_if_source_changed` in `kernel/src/lib.rs` names the dataset, which in the app is its handle. |

Standard error is not a file, and a release build on Windows has no console for it. The approval does not name it, so NEW does not cover it. Whether that line changes is a question for the advisor. It is not settled by silence here.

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
| ADR-036 | Stands. Its rule is on project and step files, which the exception does not cover. |
| ADR-037, section 3 (iv) | Stands. It speaks of the page-end line, which holds counts. |
| §4 item 10; the doc of `SessionRef` | Stand. |
| Comment on `PoolPollTasks` | Stands. It speaks of its own map, and its quote stays true. |
| `protocol/data-plane/README.md`; `kernel/README.md` | Stand. Each speaks of the data-plane crate. |
| `KNOWN-LIMITATIONS.md` item 133 | Visible text stands; it does not speak of handles. Its comment already says that lines hold these two kinds. |
| The console's standing header and its walkthrough line | Stand. "Session-scoped" stays true. |

No accepted ADR needs an addition.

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
| `protocol/skp/SKP-V0.md` | 10: six in §3, four in §8 |
| `protocol/skp/src/v0/handles.rs` | 1 |

**Ceiling: 2 files, 16 lines.** This form, the plan and the ledger are not counted. Over the ceiling is a stop.

**Out of scope:** every line of code; the later pieces that bring other log lines to docs/09's section; the removal of the token from the address lines; the line on standard error; any check in code; every document of section 7.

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

- **The architect:** Is any word wider than the human's message? Does the last sentence of pair 1 only repeat docs/09, or does it permit something? Does any document of section 7 now contradict §3? Is the note right by §8's own rule?
- **The reviewer:** Do 53, 20, 4 and 12 come out again? Is there a third way for a cancel key, or any way for a session reference? Does a writer of section 6 hold a handle? Does a script of the reviewer's own give T1 to T4?

## 12. The human's three rules

- **An operation says which records it will use.** Not touched: no operation and no screen text changes.
- **Scrolling changes no control.** Not touched: no control changes.
- **Opening a tool never moves the map.** Not touched: no code changes.

## 13. Posture

1. **docs/09:** changes nothing; its section already lets the log hold handles, and the protocol's text is narrowed to agree with it for two kinds.
2. **How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing; origin, token and ticket are asked for as before.
3. **What the page may call:** changes nothing; no command, capability or grant is added or widened.

## 14. For the human's sight

- The words of pair 1, as the advisor's words under their approval and not theirs.
- That "never logged" holds for what the app writes by its own hand, and that an error's text is not searched.
- The one line on standard error that names a dataset's handle, and what the advisor rules on it.

No string of the app changes, so no placeholder waits.

## 15. Amendments

Empty when committed. Append-only.

REFUSALS: none by any hook or check. Four searches named a path or a pattern that did not exist or was not accepted by the search tool; I searched again with the right one.

---

*Filed by the custodian as the architect gave it, unchanged.*
