VERDICT: PASS WITH NOTES - main @ 98bdc4fd5ed20e5729ad010d92e7eb77a18989f9 (form sha 2a193c50…): the human's section is true as a whole on its day, and nothing in it is untrue beyond C6 and C11. Ten findings on the form's own text, none blocking; F1 and F2 should be entered before the sentence for item 133 is ruled.

REPORT PATH: state/consults/gates/2027-01-01-the-session-log-gets-its-section-in-the-security-document-form-gate-reviewer.md

Correctness: F1. Evidence: F2, F3, F5, F6. Wording: F4, F7 to F10. By reading, searches and one script; nothing was built or run.

**1. The clauses**

| # | My verdict | Shown by | Differs from the form |
|---|---|---|---|
| C1 | true with a limit | `SessionLog::open`, `append` | no |
| C2 | true with a limit | `app_log_dir` and its fallback in `setup` | no |
| C3 | true, by reading | answer 4 | no |
| C4 | true of the app | no removal in `state.rs` or `lib.rs` | no |
| C5 | true as a rule | `candidate-tile-terminal`, `candidate-covering-truncated` | the line named as proof writes no handle (F5) |
| C6 | not true today; C16 says so | `admission-refused`, `candidate-grid-frame-established` | 30 lines, not 31 (F6) |
| C7 | true as a permission | `installGlobalErrorHandlers`, `one_line` | some unexpected errors write no line at all (answer 5) |
| C8 | true | docs/09, "Credential leakage" | no |
| C9 | true | the other random values are handles, record and project names, temporary names | no |
| C10 | true | `binding_log_session_event` is the only way in for the page; the three named tests exist | no |
| C11 | not true today; C17 says so | the MISMATCH and UNVERIFIABLE arms of `on_page_load` | no |
| C12 | true | the other host calls; `serve` comes after the last refusal to start | no |
| C13 | true | `Session::redact`, an exact replacement | no |
| C14 | true | `append_redacted` is the only removal | no |
| C15 | true | the order of the paragraphs | no |
| C16 | true | answer 3 | the figure only |
| C17 | true | as C11 | no |
| C18 | true once the sentence for item 133 is in | item 133 | no |
| C19 | a promise | no check exists | no |
| C20 | true | no code deletes a log | no |

No clause of the section is missing from the form's table.

**2. As a whole.** True on its day, read to its end. Nothing is untrue beyond C6 and C11. C18 leans on item 133, so the section and the sentence must land together.

**3. The counts.** They come out again: 53 page calls; 12 host calls (10 in `lib.rs`, 2 in `pool_poll.rs`); 31 and 22; 10 and 2.
- None of the 22 and none of the ten is wrongly placed. The watchdog's phase names are all fixed words.
- I would move one kind: `canvas-refusal`. `ceilingKindOf` lets only two classes through, and their messages are fixed words and numbers. That gives 30 and 23.
- Three more are there only out of caution. `discard-refused` and `recover-list-refused` hold a record's name and the system's or store's text. The warning for a malformed `dataset_session_ended` holds the decoder's words, the payload's key names and its reason.

**4. "The app sends it nowhere."**
- Page: one sender, the WebSocket in `streaming/adapterWs.ts`. The one clipboard call, in `ConsolePanel.tsx`, copies a Console entry, and the recorder keeps the log's own call by name alone.
- Kernel, engine, data plane, renderer, host: no outgoing connection. The data plane only listens on 127.0.0.1.
- No updater, no crash reporter, no code that reads the log back or puts it into a bundle.
- Two things beside it. The capability `opener:default` is granted, but no page code uses it. What WebView2 or Windows sends after a crash is theirs and was not established; it is not a sending by the app.

**5. C7 as a permission.** The text bears it: the sentence stands under "What it may hold", as an exception to what the log does not hold. A user is not misled in the direction that matters, since the reading warns of more, not less. Alone, the words can make a maintainer expect every such error in the log. Beside the five `unknown` lines, a list of recoverable records that fails untyped writes nothing, and a panic in the host goes to stderr.

**6. D1.** Facts:
- The conflict is real. SKP-V0 section 3 and `handles.rs` forbid writing a handle to disk and logging it. The log does both today, whatever the section says.
- 24 page lines write a handle; no host line does.
  - Stream handle, 20 calls: `candidate-tile-terminal`, `candidate-untiled-terminal`, `candidate-unplaced-rows-terminal`, `-gave-way`, `-cut` (two) and `-cancel-rejected`, `untiled-stream-cancel-rejected`, `untiled-stream-relinquish-cancelled`, `tile-stream-cancel-rejected`, `-relinquish-cancelled`, `-mint-abandoned` and `-mint-recovered`, `table-cancel-failed`, `table-terminal-self-cancelled`, `table-stream-failure`; development arm: `stream-terminal-failure`, `stream-batch-dropped-not-live`, `session-ended`, `stream-terminal-self-cancelled`.
  - Dataset handle, 4 calls: `candidate-session-ended-source-changed`, `candidate-grid-frame-established`, `candidate-covering-truncated`, `canvas-ref-null-at-capture`.
  - A refusal's message can also repeat a handle, for example `redeem`'s. No line writes a session reference or a cancel key.
- After the session a handle is worth nothing: the registries and the token live in the process's memory.
- Within the session, without the token: nothing. The data plane refuses at the upgrade, and the control plane answers only the app's own page.
- Within the session, with the token: a stream handle works once, for at most 30 seconds after its mint, if it is used before the app uses it. Then that one stream goes to the other party and the app's own request is refused. Nearly every line is written after the ticket was used or while it is being cancelled. `tile-stream-mint-recovered` is written just before the app's own use. The token alone starts no stream (`ticket_only`). A dataset handle gives nothing on the data plane.
- Rank: docs/README.md ranks no protocol text and states no order between documents. CLAUDE.md does: the lower number wins, so docs/09 stands above docs/10. But docs/09 here gives a permission. The stricter text can still be kept beside it, so rank alone does not settle D1.
- ADR-019 and ADR-029 are Proposed and bind nothing. The form misses ADR-037 (Accepted), section 3, 2 (iv), which rests its own log line's rule against handles on this protocol sentence. That line keeps the rule.

Advice: a piece of its own after the human's word is right. They should hear that there are two ways: an exception in the protocol for stream and dataset handles in this log, or 24 lines without handles. The second costs the means to follow one stream through a log. I advise the exception: the risk is small and needs the token, which is not logged.

**7. The sentence for item 133.**
- "When data stops loading": true by the eight stream lines. After a Cancel it also stops, with no error, so "that error" has nothing to point at.
- "an error that it did not expect": true, `installGlobalErrorHandlers` and `refuse` in `tableSource.ts`.
- "can get that error's own text": true, `classify` and `terminal_detail_of`.
- "the same things": by its place it names a column's name, a value and typed text. A value is reachable in ordinary use: `FeatureTooLarge` names the feature's id, which can be the file's own. I found no ordinary route for typed text or a column's name. The form's proof does not carry it: the engine refused filters 1 to 5 and 7 before a stream began, and it withheld 6.
- "or a full path": true, the cause inside `SourceChanged`.

My wording, if it is taken whole: "When data stops loading because of an error, or when the app meets an error that it did not expect, the log can get that error's own text. That text can hold the full path of a file or a value from it, and the app does not check it for the name of a column or for text that the user typed." Last clause: `append_redacted` removes the token alone, and `classify` withholds only DuckDB's out-of-range class. This is not the human's wording.

Said by neither the item nor its comment then: `discard-refused`, and `candidate-first-look-view-planned` by name (F9).

**8. Other documents.** No sentence is made untrue and left unnamed. Missing from the table: ADR-037 (F4), and the other limitation items that speak of this log (F10). The Console's own text sends a user to the session log for a host error's details; P2 should read that beside the errors that write nothing.

**9. How "kept" will be found.** The parts catch a new kind and an error's text written in the call itself. These pass parts 1 and 2: a value first put in a variable or a field (today `detail`, `fact`, `line`, `message`), a direct `invoke` of the command, and a new host `append` outside the address lines. A line added after part 3's one reading passes all three. F8 closes two of these.

**10. Tests, scope, stops.** My script:
- The human's block and the form's are equal (1378 bytes, 9 lines, no carriage return).
- On the changed copy T1 to T4 are green. One letter changed: only T1 red. Section after "Predicate admission": only T2 red. T3's line left: only T3 red.
- The form shows no fault for T4 or T5 (F3). I showed both: another line of docs/09 changed, T4 red; another visible word of KNOWN-LIMITATIONS changed, T5 red.

The decision against a standing test is right. The ceiling fits: 12 and 4 lines. No stop is idle; one is missing (F7). The worker finds the moved cites. Outside `state/`, my search found one unpinned line cite below the insertion's neighbourhood, in `governance/RELEASE-0.1.md` to line 43 of docs/09. It stays, since the section goes in at line 45.

**11. The three rules.** Each is kept: no operation, control, tool or map code changes.

**12. Posture.**
- (a) docs/09: it gains a rule for the session log, narrows the credential line for this log and permits handles in it; what the app exposes changes nothing.
- (b) How the data plane admits a consumer: changes nothing.
- (c) What the page may call: changes nothing.

**Findings**

**F1. Does not block.** Correctness. The six refused lines sit behind a test for a typed refusal, so they never write another error.
OLD:
```
The six refused lines do so when the error is no typed refusal.
```
NEW:
```
The six refused lines never do: each writes only a typed refusal. Any other error is thrown on from five of them, and where the list of recoverable records fails so, nothing is written.
```

**F2. Does not block.** Evidence. The proof speaks of texts that never reached a stream.
OLD:
```
"When data stops loading, or when the app meets an error that it did not expect, the log can get that error's own text, which can hold the same things or a full path."
```
NEW:
```
"When data stops loading because of an error, or when the app meets an error that it did not expect, the log can get that error's own text. That text can hold the full path of a file or a value from it, and the app does not check it for the name of a column or for text that the user typed."
```
OLD:
```
| When data stops loading | the eight stream lines of section 4 |
```
NEW:
```
| When data stops loading because of an error | the eight stream lines of section 4 |
```
OLD:
```
| the same things | DuckDB's text repeated the whole filter in five of eight tried cases and a file's values in two (the run named in section 0) |
```
NEW:
```
| a value from it | `FeatureTooLarge` in `engine/src/error.rs` names the feature's id, which can be the file's own |
| does not check it for a column's name or typed text | `append_redacted` removes the token alone; `classify` withholds only the out-of-range class. No ordinary route for typed text was found: in the run named in section 0 the engine refused six of the eight filters before a stream began |
```
OLD:
```
| or a full path | the cause of a source that changed, in the same run |
```
NEW:
```
| the full path of a file | the cause of a source that changed, in the same run |
```

**F3. Does not block.** Evidence. T4 and T5 have no fault.
OLD:
```
the line of T3 left as it was (T3 red).
```
NEW:
```
the line of T3 left as it was (T3 red); another line of docs/09 changed (T4 red); another visible word of `KNOWN-LIMITATIONS.md` changed (T5 red).
```

**F4. Does not block.** Wording. The quotation stops before its qualifier about a restart, ADR-037 is missing, and the remedy is given as the only one.
OLD:
```
Section 3 says of all four kinds that none may be "written to disk, logged, or reused". ADR-019 calls its two kinds non-persistable.
```
NEW:
```
Section 3 forbids for all four kinds that they are written to disk, logged, or used again after a restart. ADR-019, which is Proposed, calls its two kinds non-persistable. ADR-037, which is accepted, rests the rule that its own log line carries no handle on section 3; that line keeps it.
```
OLD:
```
The protocol text needs an exception for this log, for stream and dataset handles only.
```
NEW:
```
The section permits handles and does not require them, so the human chooses: an exception in the protocol text for this log, for stream and dataset handles only, or the 24 page lines without their handles.
```

**F5. Does not block.** Evidence. The named line writes a tile's key and a code.
OLD:
```
| `tile-stream-mint-refused` and the other lines of section 4 |
```
NEW:
```
| `candidate-tile-terminal` (a stream handle), `candidate-covering-truncated` (a dataset handle) and the other lines of section 4 |
```

**F6. Does not block.** Evidence. "Probably" can be settled.
OLD:
```
an error's own text; for `canvas-refusal` probably only the app's words and numbers
```
NEW:
```
an error's own text; for `canvas-refusal` only the app's words and numbers (`ceilingKindOf` in `canvas/limits.ts`), so it keeps the rule today: 30 lines go beyond it without this one
```

**F7. Does not block.** Wording. ADV-2027-01-01-18, items 2 and 4, set two conditions that no stop holds.
OLD:
```
7. Any refusal by a hook or a check.
```
NEW:
```
7. Any refusal by a hook or a check.
8. The advisor has not ruled the sentence of section 5: no build. The advisor's draft on D1 has not gone to the human: no merge.
```

**F8. Does not block.** Wording of a proposal.
OLD:
```
outside the helper and the lines that the exception names.
```
NEW:
```
outside the helper and the lines that the exception names. It also fails when `binding_log_session_event` is called outside `diagnostics/log.ts`.
```
OLD:
```
holds that the address lines pass `append_redacted`.
```
NEW:
```
holds that the address lines pass `append_redacted`, and lists every other `append` call of the host against a table.
```

**F9. Does not block.** Wording of item 133's comment.
OLD:
```
The source comment of item 133 gains one sentence that names these symbols and this form.
```
NEW:
```
The source comment of item 133 gains one sentence that names these symbols and this form, and one that names `candidate-first-look-view-planned` beside the bounds and says that `discard-refused` and `recover-list-refused` hold a record's name and the system's or the store's own text.
```

**F10. Does not block.** Wording.
OLD:
```
| Item 127 of KNOWN-LIMITATIONS | Stands. |
```
NEW:
```
| Items 56, 67, 74, 76, 84, 86, 87, 89, 101, 113 and 127 of KNOWN-LIMITATIONS | Stand. Item 74 says that the log takes the refusal's message; P1 changes that and words it again. |
```

**Not established:** what WebView2 or Windows sends after a crash; whether a typed refusal can reach the global handlers; whether DuckDB can put typed text or a value into a running stream's error for an admitted filter; what an uninstall removes; anything on macOS or Linux. No log was opened.

**Script:** D:/wt-data/logsec-0101/r/check.mjs, with `calls.mjs` and `handles.mjs` for the counts. Every OLD above stands once in the form, checked by script.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
