VERDICT: PASS WITH NOTES - read at main @ 98bdc4fd5 (the form of 22691 bytes): every clause C1 to C20 comes out as the form says, nothing is untrue beyond C6 and C11, and seven findings, none blocking, correct the form's own sentences.

REPORT PATH: state/consults/gates/2027-01-01-the-session-log-gets-its-section-in-the-security-document-form-gate-architect.md

All of this is by reading and searching. Nothing was run.

**1. Every clause**

| Clause | My verdict | Symbol | Difference from the form |
|---|---|---|---|
| C1 | true with a limit | `SessionLog::open`, `append`; `refuse_to_start_before_log` | none |
| C2 | true with a limit | `app_log_dir` and its fallback, `setup` | none |
| C3 | true, by reading | answer 4 | none |
| C4 | true of the app | no removal of a log in product code | none |
| C5 | true with a limit | answer 6 | none |
| C6 | not true today | the 31 lines | none; C16 says so |
| C7 | true as a permission | `describeError`, `one_line`, `refusalForLog`, `endRefusedLook` | one fact missing, F7 |
| C8 | true | docs/09, "Threats we design for" | none |
| C9 | true with a limit | `Session`; `upgrade` in `server.rs` | none. My search for password, key and secret words in the product sources found only the redaction lists and the session token |
| C10 | true | `binding_log_session_event`, `append_redacted` | none |
| C11 | not true today | `on_page_load`, `OriginError::NoHost` | none; C17 says so |
| C12 | true, by reading | `setup`: `serve` comes after the refusals | none |
| C13 | true | `Session::redact`, an exact replacement | none |
| C14 | true | `append_redacted`, `one_line` | none |
| C15 | true | order of the paragraphs | none |
| C16 | true | section 4 | none |
| C17 | true | as C11 | none |
| C18 | true with a limit | item 133 | true in full only with the sentence of section 5 |
| C19 | a promise | section 7 | none |
| C20 | true | no retention rule found | none |

No clause of the section is missing from the table.

**2. As a whole.** Yes, with its date and read to its end, the section is true. I found nothing untrue beyond C6 and C11, so nothing goes to the human as a new untrue clause. The form is right about the reader who stops after Secrets.

**3. The counts.** They come out again: 55 hits less 2 is 53 page calls; 10 and 2 are 12 host calls; 31 and 22; 10 and 2. I found no line among the 22, or among the ten of the host, that breaks the rule. `tile-stream-mint-refused` was the one to doubt, since a changed source can carry a path; `refusalForLog` withholds that cause.

Two kinds I would move from the 31 to the lines that keep the rule:
- `canvas-refusal`: written only for the two ceiling errors of `canvas/limits.ts`, whose texts are fixed words and counts.
- the warning in `skp/events.ts`: its decoder's texts name the payload's kind, its keys or its reason, never the session value. The host alone makes that payload.

Both moves make 31 smaller (29), so C16 stays true. The form may leave them for P2; no change is needed.

**4. "The app sends it nowhere".** Both searches repeated. Page: one sender, the socket in `streaming/adapterWs.ts`. Kernel, engine, data plane, renderer and host: one listener on 127.0.0.1 in `server.rs`, and no outgoing connection. Other ways out:
- Crash report: no reporter in the product code. The web view's own diagnostics are not established.
- Web view's traffic: no page code reads the log back, so nothing of the file is there to send.
- Update check: none found.
- Published bundle: publish does not touch the log.
- A copy by the app: none. The Console's copy button writes a Console entry to the clipboard, on the user's act, not the log.
- The bug report form asks the user to paste lines, with a warning. That is the user's act.

**5. C7 as a permission.** The text bears it. The sentence stands under "What it may hold" and opens as an exception to a prohibition, so it says what is allowed. Read as a promise it would be untrue: five lines write only `unknown`, and an `error` event with no error object writes only `null`. A user is misled at most into expecting a cause that the line lacks, never into thinking that less is kept than is.

**6. D1**

*Facts.*
- The conflict is real. SKP-V0 section 3 forbids all four kinds in a log, and the module comment of `handles.rs` repeats it. The human's section allows "handles".
- For stream and dataset handles it is as wide as the form says. 24 of the 53 page calls can write one; no host line does.
- *Stream handle, 20 calls.* `App.tsx`: `stream-terminal-failure`. `candidateArmSession.ts`: `candidate-tile-terminal`, `candidate-untiled-terminal`, `candidate-unplaced-rows-terminal`, `candidate-unplaced-rows-gave-way`, `candidate-unplaced-rows-cut` (two calls), `candidate-unplaced-rows-cancel-rejected`, `untiled-stream-cancel-rejected`, `untiled-stream-relinquish-cancelled`. `tileViewportStreamManager.ts`: `tile-stream-cancel-rejected`, `tile-stream-relinquish-cancelled`, `tile-stream-mint-abandoned`, `tile-stream-mint-recovered`. `viewportStreamManager.ts` (development arm): `stream-batch-dropped-not-live`, `session-ended`, `stream-terminal-self-cancelled`. `tableSource.ts`: `table-cancel-failed`, `table-terminal-self-cancelled`, `table-stream-failure`.
- *Dataset handle, 4 calls, all in* `candidateArmSession.ts` *or the canvas:* `canvas-ref-null-at-capture`, `candidate-session-ended-source-changed`, `candidate-grid-frame-established`, `candidate-covering-truncated`.
- An error's own text can also quote a stream handle, for example in `stream-sink-onterminal-threw`.
- Session reference and cancel key: no line found writes one.
- After the session, a handle read from the log gives nothing. The registries live in memory and end with the process.
- Within the session, without the token: nothing over the socket. The origin is checked, then the token, before the upgrade.
- Within it, with the token: the socket takes no dataset handle. A stream handle works only while its ticket is unused, once, for at most 30 seconds. Few lines are written in that window (`tile-stream-mint-recovered`, `tile-stream-mint-abandoned`, `candidate-unplaced-rows-gave-way`), and the last two go with a cancel.
- The page's commands accept handles, but only from the page, which holds them already. The token is not in the page's log lines in its exact text.
- docs/README.md states no order between documents. The rule that the lower number wins stands in CLAUDE.md and `governance/AI_DEVELOPMENT.md`. By it docs/09 stands above docs/10, and SKP-V0 is the protocol text under docs/10.
- SKP-V0's stated reason for the ban is that no handle may address a dataset in a later session. It is not that a handle is a secret.

*Advice.* A piece of its own, after the human's word, is right: a stated guarantee changes and no code does. The exception should name this log only, and stream and dataset handles only. The ban on reuse after a restart stays whole. Session reference and cancel key stay forbidden; the protocol says itself that the session reference is no handle, so the human's word does not reach it. Until that piece lands, two documents disagree, and docs/09 governs. If the human decides against handles, the section's own word must change, which F4 makes a stop.

**7. The sentence for item 133**
- "When data stops loading": true by the eight stream lines. It names no error for "that error's" to point to, and it also fits a user's own cancel.
- "or when the app meets an error that it did not expect": true by `installGlobalErrorHandlers` and `refuse`.
- "can get that error's own text": true by `classify` and `terminal_detail_of`.
- "the same things": it means the column name, file value and typed text of the sentence on refused opens, but another sentence stands between if it is entered later. A value is shown by code: the engine's error for a too-large feature names its id. Typed text is possible by code, since DuckDB's text is passed on; no run shows it through the app. The form's proof row overstates this (F5).
- "or a full path": true by `post_check_source`. Ordinary use reaches it when the file becomes unreadable during a load.

Kinds still said neither by item 133 nor by its comment: a refused list or discard of recoverable changes, the canvas refusal, and handles (F6). Other items of KNOWN-LIMITATIONS mention the first. My whole sentence is in F5. It is not the human's wording; the advisor rules it.

**8. Other documents.** I found no sentence made untrue that the form does not name. Three more touch D1 and stay true: ADR-035 (session reference), ADR-037 (its own line carries no handle), and the comment on `PoolPollTasks` in `pool_poll.rs`, which quotes the ban (F3).

**9. How "kept" will be found.** The three parts catch a new call, an error text passed directly, and an address line without removal. These would pass all three:
- a variable whose value was filled elsewhere with an error's text or a value;
- text given as the level;
- a caller through an injected function;
- a field added to the helper's list;
- a host line, other than the address lines, that takes formatted text;
- a typed refusal that reaches the global pair;
- any change made after the gate read the lines once.

Bounds are seen by the third part alone. As a proposal for later pieces this is enough, since the form says itself what a text search cannot prove.

**10. Tests, scope, ceilings, stops**
- T1 to T5 show what they claim. T1 to T3 are shown to fail; T4 and T5 are not (F2).
- No standing test is right: it would guard a paragraph meant to be removed.
- Ceiling: 12 and 4 lines are 16, under 20.
- One stop is missing (F4). None stops the piece for nothing.
- The worker finds the moved cites. I searched too: the section enters before line 45 of docs/09, and the cites I found at or below it are three, in two records of `state/consults`, each with its commit. I searched only the form with a colon and a line number.

**11. The human's three rules.** All three are kept: no operation, control, tool or map behaviour changes.

**12. Posture**
- (a) What the app exposes: changes nothing in what it exposes; docs/09 gains a rule for the log and narrows the credential line for it, by the human's own words.
- (b) How the data plane admits a consumer: changes nothing.
- (c) What the page may call: changes nothing.

**Findings**

**F1. Does not block.** Evidence. The six refused lines are written only for a typed refusal; the form says the opposite of what `admitDataset`, `admitProject` and `RecoveryOffer.tsx` do.

OLD:
```
The six refused lines do so when the error is no typed refusal.
```
NEW:
```
The six refused lines are written for a typed refusal alone: any other error is thrown again, or, for the list of recoverable changes, writes no line.
```

**F2. Does not block.** Evidence. T4 and T5 are not shown to fail.

OLD:
```
the line of T3 left as it was (T3 red).
```
NEW:
```
the line of T3 left as it was (T3 red); one letter changed elsewhere in docs/09 (T4 red); the sentence of section 5 left out of item 133, and then one letter changed in another item (T5 red both times).
```

**F3. Does not block.** Evidence. D1 lacks three places and the source of the order.

OLD:
```
ADR-019 calls its two kinds non-persistable.
```
NEW:
```
ADR-019 calls its two kinds non-persistable; it and ADR-029 are Proposed and bind nothing. ADR-035 puts the session reference under the same rule, ADR-037 keeps its own line free of handles, and the comment on `PoolPollTasks` in `pool_poll.rs` quotes the rule; these three stay true.
```
OLD:
```
docs/09 is the constitution and the protocol text is a module's, so docs/09 stands.
```
NEW:
```
By the rule in CLAUDE.md that the lower number wins, docs/09 stands above docs/10 and above the protocol text under it. docs/README.md states no order.
```

**F4. Does not block.** Correctness of the process. The human's word on D1 comes before the merge and could touch the section.

OLD:
```
7. Any refusal by a hook or a check.
```
NEW:
```
7. Any refusal by a hook or a check.
8. The human's word on D1 is that no handle is logged, or it changes what the section says of handles.
```

**F5. Does not block.** Wording, and evidence in the third pair. Each clause of my sentence:
- loading fails: the eight stream lines;
- the unexpected error: `installGlobalErrorHandlers`, `refuse`;
- own text: `classify`, `terminal_detail_of`;
- column name and typed text: DuckDB's text, passed on by `classify`;
- file value: `FeatureTooLarge` in `engine/src/error.rs`;
- path: `post_check_source`.

OLD:
```
"When data stops loading, or when the app meets an error that it did not expect, the log can get that error's own text, which can hold the same things or a full path."
```
NEW:
```
"When loading fails with an error, or when the app meets an error that it did not expect, the log can get that error's own text, which can hold the name of a column, a value from the file, text that the user typed, or a full path."
```
OLD:
```
| When data stops loading | the eight stream lines of section 4 |
```
NEW:
```
| When loading fails with an error | the eight stream lines of section 4 |
```
OLD:
```
| the same things | DuckDB's text repeated the whole filter in five of eight tried cases and a file's values in two (the run named in section 0) |
```
NEW:
```
| a column's name, a value, typed text | By the code: `classify` passes DuckDB's text on, and `FeatureTooLarge` in `engine/src/error.rs` names a feature's id. In the run named in section 0, DuckDB alone repeated the whole filter in five of eight cases and a file's values in two; the engine's check refused six of the eight, and the other two gave the fixed out-of-range text and a path. So typed text by this way is possible and not shown by a run |
```

**F6. Does not block.** Wording. Kinds that neither item 133 nor its comment names; the form's last line of section 10 makes this a sign of a wrong piece.

OLD:
```
The source comment of item 133 gains one sentence that names these symbols and this form.
```
NEW:
```
The source comment of item 133 gains one sentence that names these symbols and this form, and that says which kinds the item leaves out: a refused list or discard of recoverable changes, `canvas-refusal`, and the handles of streams and datasets.
```

**F7. Does not block.** Evidence. One more case for reading C7 as a permission.

OLD:
```
Five lines write only `unknown` for such an error.
```
NEW:
```
Five lines write only `unknown` for such an error, and an `error` event that carries no error object writes only `null`.
```

**What I did not establish**
- Anything by running: no build, no test, no log opened.
- The form's hash, and by script the equality of block 2.1 with the filed draft. By eye they are equal; T1 decides.
- The web view's own crash or diagnostic traffic, and what the uninstaller removes.
- Whether a typed refusal can reach the global pair.
- Whether ordinary use can bring typed text into a stream line.
- `docs/PREREGISTRATION-TEMPLATE.md` was not read, and section 40 of `governance/AUTONOMY.md` only in part.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
