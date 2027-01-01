VERDICT: PASS WITH NOTES (cut/the-session-log-gets-its-section @ 20625377e164476b2649367ff9c864dce008a17f) - the session log's section, build gate, reviewer: a clause untrue beyond C6 and C11 none; T1 to T5 all green, faults red 6 of 6; item 133 true yes; the comment true yes (one sentence is not complete, F1); the framework's text told yes; blocking findings 0, of them wording alone 0; posture (a) changes (b) changes nothing (c) changes nothing.

Order: size and digest as given. Head, branch and a clean checkout confirmed from git before and after.

## 1. The clauses at this head

No host file, no file of the data plane and no log call's text changed since the form gates. The engine changed in one comment.

| Clause | Verdict | Shown by |
|---|---|---|
| C1 a log of each session | true with a limit: two starts in one second share a file, a failed write is silent | `SessionLog::open`, `append` (`state.rs`) |
| C2 user's own folder | true with a limit: fallback to the temp folder | `app_log_dir` in `setup` (`lib.rs`) |
| C3 sent nowhere | true, by reading. Searched again: one `WebSocket` (`adapterWs.ts`), one clipboard write (`ConsolePanel.tsx`, a Console entry). The only outgoing connections in Rust are in the bake-off program, not in the app | the searches |
| C4 deletes none | true of the app | `SessionLog`; no product line removes one |
| C5 words, codes, numbers, handles | true as the rule | answers 2 and 7 |
| C6 no typed text, value, column, path | not true today; C16 says so | the 30 lines |
| C7 an unexpected error as it came | true as a permission; the token, line breaks and control characters are replaced, and some lines write only `unknown` | `installGlobalErrorHandlers`, `one_line`, `refusalForLog` |
| C8 how the older line is read | true | docs/09 |
| C9 one secret | true with a limit (handles, as the form has it) | `Session` |
| C10 token out of page lines | true | `binding_log_session_event`, `append_redacted` |
| C11 token out of address lines | not true today; C17 says so | `on_page_load` uses `append` |
| C12 other lines | true: fixed words, counts, settings, configured origin | the other ten host calls |
| C13 another case or encoding | true | `Session::redact` |
| C14 a typed password | true | no other removal on the way |
| C15 the paragraph before | true | docs/09 |
| C16 not every line on that date | true, and still so | the 30 lines |
| C17 address lines without the removal | true | `on_page_load` |
| C18 KNOWN-LIMITATIONS says | true with a limit: handles and the address lines stand only in the item's comment | item 133 |
| C19 taken out by a gate | a promise; no check for it yet | form, section 7 |
| C20 retention | true: nothing decides it | C4 |

What main changed:
- **The asked-again look** (`askRefusedLookAgain`) is a new way into `candidate-look-refused` (code and two fields) and the session-ended lines. They write what they wrote.
- **The questions before an open and a Discard**, and `unanswered.ts`, add no log line. Steps still go through `refusalForLog`.
- **The save over a changed file** adds no log line.
- No clause became untrue and no limit is gone.

## 2. The counts

55 hits less the definition and one comment: **53 page calls**. 10 in `lib.rs` and 2 in `pool_poll.rs`: **12 host calls**. **30 and 23 stand.** No line changed its kind. One line is written more often: `candidate-untiled-terminal` now also comes for a replaced look that the app cancelled itself. 24 page lines write a handle (20 stream, 4 dataset), as the approved text says.

## 3. T1 to T5

Own script (`gate/r/check.mjs`), reading the committed files: all five green. Each fault on a copy turned only its own test red: one letter of the section (T1); section after "Predicate admission" (T2); retention line left (T3); one letter elsewhere in docs/09 (T4); sentence left out (T5); one word of item 134 (T5). **6 of 6.** The base file is red for T1, T2, T3 and T5. `verify-cites` and `verify-quotes` pass on both files.

## 4. The two sentences of item 133

| Clause | Verdict |
|---|---|
| data stops loading because of an error | true in ordinary use: the stream lines, and the session-ended lines when the file was replaced or removed |
| or an error that it did not expect | true: the global handlers, `refuse` in `tableSource.ts` |
| can get that error's own text | true; "can" covers `unknown` and the withheld out-of-range text |
| can hold the full path of a file | true: `post_check_source`, `refuse_if_changed_or_unreadable`; seen in the DuckDB run |
| or a value from it | true: `FeatureTooLarge` names the id |
| does not check it for a column's name or typed text | true: `append_redacted` removes the token alone |

Only one of two present: a text with a path and no value, or the reverse, fits the "or". For an unexpected error alone, no run shows a path or a file's value. The sentence says "can" of both cases together, so it is not untrue. A load that the user cancels is rightly outside "because of an error".

## 5. The comment

The old text stands whole before the new. The worker's twelve sentences:
- **1, 2, 3, 5, 6, 7, 9, 11, 12: true.** Proof as the worker lists it, each read again.
- **4: true, not complete** (F1).
- **8: true.** In the run, the filters whose DuckDB text repeated typed text or a column's name (1 to 5 and 7) were all refused before a stream. It speaks only of errors that end a stream, so the new run does not touch it.
- **10: true, and the worker is right against ruling 19, item 2.** `discard_recoverable` names the record in its refusals (`refused`, `unknown`, `recoverable_record_locked`). `list_recoverable` refuses for the version, an unknown dataset handle, a folder it cannot read (`unreadable_store`) or a missing store (`session_store_unusable`). None names a record.

Needed: all are ordered by the ruling or are proof rows. No older sentence becomes untrue. Twice in it: that `append_redacted` takes out the token, and that `classify` withholds the out-of-range text. Each second time it is the proof of another claim; I ask for no change.

## 6. The framework's refusal

**The section holds.** Such a text is an error that the app did not expect. In `call` (`skp/client.ts`) it is no typed refusal and is thrown on. It is then written by `refuse` in `tableSource.ts` or, when nothing catches it, by the global handlers. That is the section's one exception. A page line also passes the removal of the token, so C10 holds for it. The four lines that write `unknown {}` do not write it.

**Item 133 tells the user: yes.** An unexpected error's own text can be in the log, and the app does not check it for typed text. What was sent and matters to a user is a typed text, a path or a value, and all three are named. The run needed malformed calls, which ordinary use does not make, so a stronger visible sentence is not owed. No pair for the visible text. The comment can carry the run: F1's pair holds it.

## 7. The stops

1. Not met: no clause untrue beyond C6 and C11; C16 and C17 true.
2. Not met: draft, form and docs/09 are equal, 1378 bytes.
3. Not met: the other piece's note is in main; both places are as the form takes them.
4. **Touched by its letter** (F2).
5. Not met: two files. 6. Not met. 7. Not met: the worker reports no refusal.
8. Both halves satisfied: the sentence was ruled before the build; the draft on D1 went to the human and is approved.
9. Not met: the approval keeps stream and dataset handles.

**Against ADV-2027-01-01-20:** the section says "handles" without a kind; the approval allows two kinds and keeps session references and cancel keys out. Its item 6 lets the section merge as it was approved, so the section says nothing that the approval does not carry. The code agrees: no line writes the other two on purpose. For the later protocol piece: an unexpected error's text could repeat any sent value, so its "never logged" needs to be read beside the section's exception.

## 8. Nothing else changed

One commit. docs/09 11 added and 1 removed, KNOWN-LIMITATIONS 2 and 2: **16 of 20**. No other visible text (T5). The worker's list of moved line cites **is not whole** (F3).

## 9. A reader who knows nothing of the code

- **After the whole section:** the log stays on this computer and is never deleted by the app; it is meant to hold no typed text, value, column or path; this is not yet so for every line; the limitations say more. So it is.
- **Stopping after "Secrets":** they believe that the rule and the removal hold already. Not so; the last paragraph says it. Known to the human.
- **After item 133:** they believe that a log can hold paths, values, column names and what they typed, and that they must read it before sharing. So it is. They do not learn from visible text that handles are in it; the approved draft says what those are worth.

## 10. Posture

(a) docs/09: changes. It gains a rule for the session log and narrows the credential line for that log, by the human's own words and no further.
(b) How the data plane admits a consumer: changes nothing. No line of token, origin or ticket handling is touched.
(c) What the page may call: changes nothing. No command, capability or grant is touched.

## Findings

Security, Correctness, Evidence: none. None below blocks.

**F1, Documentation, wording alone, before the merge.** The comment's sentence on the unexpected error names two places and reads as the whole list. Eight more lines write such an error's text, by the form's own section 4. The comment is the worker's; not the human's wording; no re-gate needed. It stays one line, so the count stays 16. OLD stands once.

OLD: `An error that the app did not expect: installGlobalErrorHandlers in frontends/shell/src/diagnostics/errorHandlers.ts, and refuse in tableSource.ts.`

NEW: `An error that the app did not expect: installGlobalErrorHandlers in frontends/shell/src/diagnostics/errorHandlers.ts, and refuse in tableSource.ts; also tile-stream-cancel-rejected, untiled-stream-cancel-rejected, candidate-unplaced-rows-cancel-rejected, table-cancel-failed, failed-connection-cancel-rejected, the two dataset_session_ended warnings that write an error's message (App.tsx and frontends/shell/src/skp/events.ts), and deckgl-error in frontends/shell/src/canvas/WorkingCanvas.tsx. The app's framework refuses an argument that it cannot read with a text that can repeat what was sent: in a run on 2027-01-01 it did so for three of four malformed calls. refuse writes such a text when the table's request gets it, and the global handlers do when nothing catches it.`

Clauses tried: each of the eight calls writes `err.message` or its string form; three of four is part 3 of the tester's report (a, b, d); `refuse` is called from the catch of the table's `viewportQuery`; `unhandledrejection` writes the reason's text.

**F2, Documentation (record).** Stop 4 asks that the worker name a changed line of the log and that the advisor say whether section 3 is read again. The worker named `candidate-untiled-terminal`, whose condition changed and whose text did not. I find no answer of the advisor in the places I have. I read section 3 whole again at this head and nothing moved, so the substance is met. The merge request should name the change and get the advisor's word.

**F3, Documentation (record).** One more unpinned cite points elsewhere: the architect's run part of the identity-declaration build gate, 2026-11-29, line 71 of that record, cites docs/09 lines 55 to 59, then the telemetry section, now the end of this section and the start of "Predicate admission". Records are not edited; it belongs in the list. Also, the worker's "line 63, now 73" counts only this piece's ten lines; with the earlier notes the retention line is now line 77, and "3-63" is now 3 to 77.

## Not established

- Whether the advisor answered on stop 4.
- Whether a typed refusal can reach the global handlers; whether DuckDB can put typed text into the error of a stream whose filter was admitted.
- What the web view or Windows sends after a crash; what an uninstall removes; macOS and Linux.
- Nothing was run in the app and no log was opened. One cite check that I had started on both files at once in the background gave me no result I may read; I ran it again on each file in turn.
- No place beyond the order's was needed.

REPORT PATH: state/consults/gates/2027-01-01-the-session-log-gets-its-section-in-the-security-document-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
