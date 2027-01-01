# The session log gets its section in the security document: full preregistration

**Authority.** The human's approval of 2027-01-01 (`state/directives/2027-01-01-the-humans-message-adv-2027-01-01-04-and-adv-2026-12-31-70-approved.md`), which puts ADV-2026-12-31-70 in force (`state/consults/2026-12-31-advisor-draft-adv-2026-12-31-70-for-the-humans-approval-what-the-session-log-may-hold-not-the-humans-words.md`, "the filed draft" below), items 2, 3, 5 and 6.
**Drafted by** the architect on the custodian's brief, from the code at main 24eb9f0809fd6c1c10ea4c970600539def331ea3.
**Committed before any change. Append-only once committed.**
**Class:** full, both form gates and both build gates (item 6 of the filed draft).
**Order.** The piece on a save over a changed data file merges first. It adds a dated note at the end of "Threats we design for". This piece takes main in after it.

## 0. Disclosure

- Every fact about the code is a read at the commit above. Nothing was run. The worker and the gates find each site again by its symbol.
- No prior art is recorded for either question asked of the lookup.
- In the tree: the reviewer's reading of the log (`state/consults/2026-12-31-the-session-log-read-against-the-posture-document-reviewer.md`) and the run on DuckDB's messages (`state/consults/gates/2026-12-31-what-duckdbs-messages-repeat-of-a-filter-tester-report.md`).
- No measurement is made, so no fixture drive matters.

## 1. What this form does not claim

- Not that the log keeps the rule today. It does not (section 3).
- Not that any line of the log changes. No code changes.
- Not that the log is safe to publish. The bug report form and item 133 keep their warnings.
- Nothing on macOS or Linux, and nothing on what the uninstaller removes.
- No performance claim. No ADR is amended. `docs/README.md` marks docs/09 as evolving.

## 2. The change

**2.1** docs/09 gets this section after "Local listening sockets" and before the heading that begins "Predicate admission". The words are the human's. Nobody changes one.

```
## The session log

The app writes a log of each session into the user's own folder on this computer. The app sends it nowhere and deletes none of the earlier ones.

**What it may hold.** The app's own words, codes, numbers and handles. It does not hold text that the user typed, a value from a file, the name of a column, or a path. One exception: the text of an error that the app did not expect is written as it came, so that a fault can be found.

**Secrets.** The line on credential leakage above is read so for this log. The one secret that the app holds as a secret today is its session token. The app removes the token, in its exact text, from the lines that the page writes and from the lines that record the main window's address. Its other lines are not made from the token. The token written another way, in another case or encoding, is not recognised. A password or key that a user types into a filter or another open field is not recognised as a secret either; it is typed text, and the paragraph before this one covers it.

**Not yet kept.** On 2026-12-31 not every line of the log keeps the paragraph on what it may hold, and the lines that record the main window's address are written without the removal of the token. Until both paragraphs are kept, KNOWN-LIMITATIONS says what the log can hold. This paragraph is taken out when a gate has found that they are.
```

**2.2** In "To be specified", `Audit-log retention` becomes `Audit-log and session-log retention`. The rest of that line stays.

**2.3** Item 133 of `KNOWN-LIMITATIONS.md` gets one sentence, and its source comment the proof, if the advisor rules it in (section 5).

## 3. Each clause against the code

Host files are under `frontends/shell/src-tauri/src/`, page files under `frontends/shell/src/`.

| # | Clause | What the code does | Verdict | Proof |
|---|---|---|---|---|
| C1 | writes a log of each session | One file per start, named by the second. Two starts in one second share a file. A failed write is silent. If the file cannot be opened, the app does not start. | true with a limit | `SessionLog::open`, `SessionLog::append` in `state.rs`; `refuse_to_start_before_log` in `lib.rs` |
| C2 | into the user's own folder | The framework's log folder for this app. If that lookup fails, a folder under the system's temp folder. | true with a limit | `app_log_dir` and its fallback in `setup`, `lib.rs` |
| C3 | The app sends it nowhere | A search of the page finds one network sender, the data-plane socket in `streaming/adapterWs.ts`. A search of kernel, engine, data plane, renderer and host for outgoing connections finds none. No product code found reads the log back. | true, by reading | the two searches, which each gate repeats |
| C4 | deletes none of the earlier ones | Nothing in `state.rs` or `lib.rs` removes a log. What an uninstall removes is not shown. | true of the app | `SessionLog` in `state.rs` |
| C5 | own words, codes, numbers and handles | This is the rule. Bounds of a file are numbers too, but they are values from a file, so the next sentence rules them out. A protocol document forbids handles in a log (section 6, D1). | true with a limit | `tile-stream-mint-refused` and the other lines of section 4 |
| C6 | It does not hold text that the… | 31 page lines can go beyond the rule; 2 of them are the exception. | **not true today**; C16 says so | section 4 |
| C7 | is written as it came | `error` and `unhandledrejection` write the error's stack or text. The token is taken out, line breaks and control characters are replaced. Five lines write only `unknown` for such an error. So the clause holds as a permission, not as a promise for every such error. | true with a limit | `installGlobalErrorHandlers` in `diagnostics/errorHandlers.ts`; `one_line` in `state.rs`; `refusalForLog` in `diagnostics/refusalForLog.ts`; `endRefusedLook` in `residency/candidateArmSession.ts` |
| C8 | credential leakage above is read so | The line stands above, under "Threats we design for". The clause is a rule of reading and the human knows that it narrows the line (item 3 of the filed draft). | true | docs/09 |
| C9 | The one secret that the app holds | A search finds no keychain, password field or stored key. Stream and dataset handles are values that nobody can guess, and they let data flow. They are not held as secrets, and the data plane also asks for the token and the origin. | true with a limit | `Session` in `protocol/data-plane/src/session.rs`; the checks before the upgrade in `protocol/data-plane/src/server.rs`; SKP-V0 section 3 |
| C10 | from the lines that the page writes | Every page line passes one command, which removes the exact token from level and message. | true | `binding_log_session_event` in `commands.rs`; `SessionLog::append_redacted`; tests `a_token_in_the_pages_message_never_reaches_the_session_log`, `a_token_in_the_pages_level_never_reaches_the_session_log`, `the_session_log_binding_calls_append_redacted_and_no_other_line_here_calls_append` |
| C11 | from the lines that record the… | The lines of the origin self-check call `append`, with no removal. MISMATCH writes the address's scheme, host and port; UNVERIFIABLE can write the whole address. A token stands there only after a page script sent the window to an address that holds it. | **not true today**; C17 says so | `on_page_load` in `lib.rs`; `OriginError::NoHost` in `origin.rs` |
| C12 | other lines are not made from the… | The nine other host calls write fixed words, counts, settings and the configured origin. A refusal to start is written before the token is made. | true, by reading | section 4, host lines; `setup` in `lib.rs`, where `serve` comes after them |
| C13 | another case or encoding, is not recognised | The removal is an exact replacement. | true | `Session::redact` |
| C14 | is not recognised as a secret either | No other removal exists in the log's path. | true | `append_redacted`, `one_line` |
| C15 | the paragraph before this one covers it | "What it may hold" stands directly before and names typed text. | true | section 2.1 |
| C16 | On 2026-12-31 not every line of… | 31 page lines. | true | section 4 |
| C17 | are written without the removal of the… | As C11. | true | as C11 |
| C18 | KNOWN-LIMITATIONS says what the log can hold | Item 133 does, but one kind of line is missing. | true with a limit; true with the sentence of section 5 | item 133 |
| C19 | taken out when a gate has found | A promise. No check for it exists today. | true with a limit | section 7 |
| C20 | `Audit-log and session-log retention` | Nothing in the code or docs decides how long a log is kept. | true | C4 |

**As a whole, with its date, is it true on the day it lands?** Yes, if it is read to its end. C6 and C11 are not true alone. The last paragraph names both and says that they do not hold yet.

**A reader who stops after Secrets** believes that no typed text, value, column or path is in the log, and that the token is already removed from the address lines. Both are untrue today. This goes to the human's knowledge through the advisor. No other words are proposed: the human chose the shape. What shortens the time is that the later pieces land soon.

If these pieces land before this one, C16 and C17 stay true because they carry their date. The worker stops and tells the custodian if any line of section 4 has changed.

## 4. The kinds of line

**How to count.** Search `logSessionEvent\(` in `frontends/shell/src`, without test files: 55 hits. Take off the definition in `diagnostics/log.ts` and the comment in `diagnostics/renderTrace.ts`: **53 page calls**. Search `.append(` in the host's `src`: take the calls on a session log in `lib.rs` (10) and `pool_poll.rs` (2); leave out `state.rs`, whose hits are the file option and the inner call, and the tests: **12 host calls**. In all 65 calls.

**Page lines that can go beyond the rule: 31.**

| Kind | Calls | File | Beyond the rule | Brought to the rule by |
|---|---|---|---|---|
| `admission-refused`; `reopen-refused`; `recover-refused`, `recover-describe-refused`, `recover-list-refused`, `discard-refused` | 6 | `admission/admitDataset.ts`; `project/openProject.ts`; `project/RecoveryOffer.tsx` | the refusal's message: typed text, a file's value, a column's name, a path; the last two lines at most a record's name or a store's error | P1, the six refused lines (item 4 of the filed draft) |
| `table-failed` | 1 | `table/tableSource.ts`, `refuse` | the text of an untyped error of a call that carries the filter | P2, first (ADV-2027-01-01-08 item 1) |
| `candidate-tile-terminal`, `candidate-untiled-terminal`, `candidate-unplaced-rows-terminal`; `table-stream-failure`, `table-terminal-self-cancelled`; `stream-sink-onterminal-threw`; `stream-terminal-failure`; `stream-terminal-self-cancelled` | 8 | `residency/candidateArmSession.ts`; `table/tableSource.ts`; `streaming/adapterWs.ts`; `App.tsx`; `streaming/viewportStreamManager.ts` | the engine's detail, with DuckDB's own text: values, paths, parts of a filter or all of it | P2; the helper needs an entry for one string |
| `candidate-session-ended-source-changed`; `tile-session-ended-source-changed`; `session-ended` (development arm) | 3 | `residency/candidateArmSession.ts`; `streaming/tileViewportStreamManager.ts`; `streaming/viewportStreamManager.ts` | a full path | P2, same entry |
| `candidate-grid-frame-established`, `candidate-first-look-view-planned` | 2 | `residency/candidateArmSession.ts` | bounds read from the file, or a view fitted to them | P2 |
| `tile-stream-cancel-rejected`, `untiled-stream-cancel-rejected`, `candidate-unplaced-rows-cancel-rejected`, `table-cancel-failed`, `failed-connection-cancel-rejected`; two warnings on `dataset_session_ended` | 7 | the files of the streams and the table; the warnings in `App.tsx` and `skp/events.ts` | an error's own text beside a handle or nothing | P2 |
| `canvas-refusal`, `deckgl-error` | 2 | `canvas/WorkingCanvas.tsx` | an error's own text; for `canvas-refusal` probably only the app's words and numbers | P2, last |
| `error`, `unhandledrejection` | 2 | `diagnostics/errorHandlers.ts` | anything | none: this is the exception. Whether a typed refusal can arrive here is not shown; P2 reads it |

**Page lines that keep the rule: 22.** All other calls of the same search.

**Host lines: 12.** Two can go beyond the rule: MISMATCH and UNVERIFIABLE in `on_page_load`. P3, the removal of the token from the address lines, treats them, and its form says what an address may still hold. Ten keep it: the self-check's ok line, the refusal to start, the page's end, the open tried once more, `write_host_line`, the configured origin, the web view's settings, `log_fixed_line`, and two in `pool_poll.rs` (debug and measure builds only).

**What the exception covers today.** The global pair writes an unexpected error as it came, and so do `table-failed`, the seven lines with an error's text, and `deckgl-error`. The six refused lines do so when the error is no typed refusal. P2 says for each whether it keeps the exception.

## 5. Item 133 of KNOWN-LIMITATIONS

Its words are the advisor's, not the human's. They name bounds, the path of a file that cannot be read, the message of a refused open, reopen or recover, the code of a refused filter, the token's removal, and that nothing is sent or deleted. Each was found true. Missing is the text of a load that failed while it ran, and of an error the app did not expect. Ordinary use can reach the first.

**Proposed, after the sentence that ends "or text that the user typed.":**

"When data stops loading, or when the app meets an error that it did not expect, the log can get that error's own text, which can hold the same things or a full path."

| Clause | Proof |
|---|---|
| When data stops loading | the eight stream lines of section 4 |
| or an error that it did not expect | `installGlobalErrorHandlers`; `refuse` in `table/tableSource.ts` |
| can get that error's own text | `classify` in `engine/src/stream.rs` passes DuckDB's text on; `terminal_detail_of` in `kernel/src/skp.rs`. "Can", since some lines write only `unknown` and an out-of-range text is withheld |
| the same things | DuckDB's text repeated the whole filter in five of eight tried cases and a file's values in two (the run named in section 0) |
| or a full path | the cause of a source that changed, in the same run |

The source comment of item 133 gains one sentence that names these symbols and this form.

**Not proposed:** a visible sentence on the address lines. Ordinary use cannot put the token there, and the item's comment already says it.

## 6. The other documents

| Document | Finding |
|---|---|
| D1. `protocol/skp/SKP-V0.md` section 3; module doc of `protocol/skp/src/v0/handles.rs`; ADR-019 and ADR-029 | **Conflict.** Section 3 says of all four kinds that none may be "written to disk, logged, or reused". ADR-019 calls its two kinds non-persistable. The code logs stream and dataset handles, and the human's section allows it. docs/09 is the constitution and the protocol text is a module's, so docs/09 stands. The protocol text needs an exception for this log, for stream and dataset handles only. A session reference is not logged and stays so. Whose words: the advisor's draft, the human's approval, since a stated guarantee changes. Which piece: one of its own after this, not here. |
| docs/09, "Credential leakage" | Stands. The new section narrows it for this log only, as the human accepts. |
| `kernel/src/bundle/redaction.rs`, `kernel/src/permission/error.rs` | Stand. They read that line for bundles and audit records. |
| `protocol/data-plane/src/session.rs` | Its doc says that the token is never logged. This is the intent; C11 is the one gap, and P3 closes it. |
| ADR-012's threat model; ADR-020; docs/02 | Stand. The self-check's logging is described there, not what a line may hold. |
| `.github/ISSUE_TEMPLATE/bug-report.yml` | Stands. It warns of more than the rule allows, which is right until the later pieces land. |
| `QUICKSTART.md` | Stands. It speaks of the audit log and of result logs only. |
| `frontends/shell/MANUAL-WALKTHROUGH.md` | Stands. The row that reads bounds from `candidate-grid-frame-established` needs new words in P2. |
| Item 127 of KNOWN-LIMITATIONS | Stands. |
| ADR-028's note of 2026-12-31 | Stands. |
| ADR-024 and `kernel/PERMISSION-BOUNDARY.md` | Stand. They point to audit-log retention, which stays open under its longer name. |
| docs/03, docs/10, docs/13 | A search finds no sentence on logs in docs/03 or docs/10. docs/13 names secrets and points to docs/09. Nothing to change. |

## 7. How "kept" will be found

A proposal; the later pieces decide. Three parts:

1. A unit test reads the page's source. It lists every call of `logSessionEvent` against a table of kinds. It fails on a call that is not in the table, and on an error's message, detail or text as an argument outside the helper and the lines that the exception names.
2. A test in the host, built like the scan in `commands.rs` that C10 names, holds that the address lines pass `append_redacted`.
3. A gate reads each of the 65 lines once. A search of text cannot prove where a value comes from, and it does not see bounds.

The last of P1, P2 and P3 brings the gate's finding. The paragraph "Not yet kept" then goes out, item 133 is worded again, and no further word of the human is needed (item 5 of the filed draft).

## 8. Tests

**No existing check holds the section to its text.** `verify-quotes.mjs` finds a marked quote somewhere in the tree; it does not say that docs/09 holds it. `verify-cites.mjs` proves that a line exists.

**No standing test is proposed.** It would cost about 35 lines and guard words that are to lose a paragraph. It would then be changed by the piece it should judge. Instead one comparison is made by script, by the worker, and again by each build gate with a script of its own. It is not committed; its text and output stand in the report.

- **T1.** Cut the section from docs/09: from its heading to the line before the heading "Predicate admission", without the last empty line. Cut the block of item 2 from the filed draft, and take three spaces from the start of each line that is not empty. Cut the block of section 2.1 here. The three are equal, byte for byte.
- **T2.** The heading stands once, directly after the end of "Local listening sockets".
- **T3.** `Audit-log retention` stands no longer in docs/09; `Audit-log and session-log retention` stands once.
- **T4.** With the added lines taken out and the line of T3 turned back, docs/09 equals the file of the base, byte for byte.
- **T5.** The sentence of section 5, as ruled, stands once in item 133, and no other visible text of `KNOWN-LIMITATIONS.md` changed.

**The comparison is shown to fail.** On a copy, never in the tree: one letter of the section changed (T1 red); the section put after "Predicate admission" (T2 red); the line of T3 left as it was (T3 red).

**Also run:** `verify-cites.mjs`, `verify-quotes.mjs` and `verify-test-claims.mjs` under `scripts/plan/`. The section moves later lines of docs/09 down; the worker searches for unpinned line cites into docs/09 and reports each that now points elsewhere. Records are not edited.

**Expected:** T1 to T5 green at the first try. No test of the product changes its result, since no code changes.

## 9. Scope and ceiling

| File | Lines, added plus removed |
|---|---|
| `docs/09_Security_and_Privacy.md` | 12: ten added for the section, one line of 2.2 replaced |
| `KNOWN-LIMITATIONS.md` | 4: the item's line and its comment line, each replaced; 0 if the advisor rules the sentence out |

**Ceiling: 2 files, 20 lines.** This form, the plan and the ledger are not counted. Over the ceiling is a stop.

**Least words.** No second explanation of the section stands in any other file.

**Out of scope:** the lines of P1, P2 and P3; the protocol text of D1; every line of code; every other document of section 6.

## 10. Stops

1. A clause of section 3 is found untrue beyond C6 and C11, or C16 or C17 is found untrue. Nobody changes the words. It goes to the advisor and from there to the human.
2. The filed draft and the block of 2.1 differ by one byte.
3. The other piece's note is not in main, or main brings another text to the two places of docs/09.
4. Main changed a line of the log since the commit of this form. The worker names it; the advisor says whether section 3 is read again.
5. A third file is needed.
6. Any change of posture beyond the human's message.
7. Any refusal by a hook or a check.

**What would show this piece wrong:** a clause that a gate finds untrue and that the last paragraph does not cover; or a kind of line that neither item 133 nor its comment names.

## 11. The gates' questions

Both form gates and both build gates try **every** clause, C1 to C20, against the code at their own head, and give the three sentences on posture.

- **The architect:** Is the section true as a whole on its day? Is D1 rightly left to its own piece, and does docs/09 stand above the protocol text? Does the section promise more than ADR-019 and ADR-020 give? Is the reading of C7 as a permission right?
- **The reviewer:** Do the counts 53 and 12 come out again? Is one of the 22 kept lines wrongly placed? Do the two searches of C3 come out empty but for the one socket? Is each clause of section 5 true in ordinary use? Does a script of the reviewer's own give T1 to T5?

## 12. The human's three rules

- **An operation says which records it will use.** Not touched: no operation and no screen text changes.
- **Scrolling changes no control.** Not touched: no control changes.
- **Opening a tool never moves the map.** Not touched: no code changes.

## 13. Posture

1. **docs/09:** it gains a rule for the session log that it did not have and narrows the line on credential leakage for this log, both by the human's own words; nothing beyond their message changes.
2. **How the data plane admits a consumer (ADR-019, ADR-020):** unchanged; token, origin and ticket are asked for as before.
3. **What the page may call:** unchanged; no command, capability or grant is added or widened.

## 14. For the human's sight

- That C6 and C11 are not true alone, and what a reader believes who stops after Secrets.
- D1: the protocol text forbids what their section allows, for handles.
- The new sentence of item 133, as the advisor's words and not theirs.
- The human's draft on D1 comes before the merge (ADV-2027-01-01-18, items 2 and 6).

Nothing here is a string of the app, so no placeholder waits.

## 15. Amendments

Empty when committed. Append-only.

### Amendment 1, 2027-01-01: the two form gates and their closing

class 3, and class 4 for the faults of T4 and T5: entered after both form gates and before any build.

- **The gates.** Both read this form at main 98bdc4fd5 and end PASS WITH NOTES, nothing blocking: the reviewer with ten findings (`state/consults/gates/2027-01-01-the-session-log-gets-its-section-in-the-security-document-form-gate-reviewer.md`), the architect with seven (`state/consults/gates/2027-01-01-the-session-log-gets-its-section-in-the-security-document-form-gate-architect.md`). Neither finds a clause of section 2.1 untrue beyond C6 and C11. The words below are entered as ADV-2027-01-01-19 rules (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-19-the-sentence-for-item-133-and-the-forms-words-after-both-form-gates.md`).
- **The sentence of section 5 is this one,** after the sentence that ends "or text that the user typed." and before "When a filter is refused":

  `When data stops loading because of an error, or when the app meets an error that it did not expect, the log can get that error's own text. That text can hold the full path of a file or a value from it, and the app does not check it for the name of a column or for text that the user typed.`

  Its proof rows are those of the reviewer's F2.
- **The comment of item 133** holds what item 2 of that ruling lists. The worker writes it; the reviewer's build gate reads each of its sentences against the code.
- **Entered as the reviewer's report gives them, each in place of its old text:** F1 (the six refused lines), F4's second pair (the two ways for D1), F5 (the proof of C5), F6 (`canvas-refusal`), F8 (both pairs, a proposal for later pieces), F10 (the other limitation items). With F6 the counts of page lines are 30 that can go beyond the rule and 23 that keep it, wherever sections 3 and 4 say 31 and 22.
- **Entered as the architect's report gives them:** F2 (the faults that T4 and T5 must show red, two of them for T5), F3's second pair (where the order between documents is written), F7 (the `error` event without an error object).
- **The sentence on the ADRs under D1 in section 6 reads:** Section 3 forbids for all four kinds that they are written to disk, logged, or used again after a restart. ADR-019, which is Proposed, calls its two kinds non-persistable. ADR-037, which is accepted, rests the rule that its own log line carries no handle on section 3; that line keeps it. ADR-035 puts the session reference under the same rule, and the comment on `PoolPollTasks` in `pool_poll.rs` quotes it; both stay true.
- **Section 10 gets two more stops:**
  - 8. The advisor has not ruled the sentence of section 5: no build. The advisor's draft on D1 has not gone to the human: no merge.
  - 9. The human's word on D1 is that no handle is logged, or it changes what the section says of handles.
- **Where this stands.** The first half of stop 8 is met by the ruling above. The draft on D1, ADV-2027-01-01-20, waits for the human's word, and the merge waits for it. The build begins after the piece on a save over a changed file has merged.
- **The ceiling stays:** 2 files, 20 lines.

### Amendment 2, 2027-01-01 (post-result, closing): pull request 568 at ac8f1ea312efd51cd2c0c7dbe526d58b876c46e5

*Class 1, written after the results.* No sentence above is edited.

**1. Size.** 16 lines, 13 added and 3 removed, in 2 files, by `git diff --numstat` against b3abb2063: `docs/09_Security_and_Privacy.md` 12, `KNOWN-LIMITATIONS.md` 4. The ceiling is 2 files and 20 lines. No line of code.

**2. The gates.** Both form gates: PASS WITH NOTES, as Amendment 1 says. Both build gates, at 20625377e, each over all twenty clauses: PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-01-the-session-log-gets-its-section-in-the-security-document-build-gate-architect.md`, `state/consults/gates/2027-01-01-the-session-log-gets-its-section-in-the-security-document-build-gate-reviewer.md`). No gate of this piece ended without a pass. No clause of the section is untrue beyond C6 and C11, which its last paragraph names as not yet kept.

**3. After the reviewed head** stands one commit of words, ac8f1ea31: one sentence of the source comment of item 133 names eight further lines of the log that write an error's own message, and what the app's framework writes when it refuses an argument. Both gates found the gap; the reviewer's words are the ones entered, as `state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-96-the-session-logs-section-after-both-build-gates.md`, item 1, rules. Nobody reads them again, by the same item.

**4. Stop 4, a changed line of the log.** The line is `candidate-untiled-terminal`: its text is what it was, and since the commit of this form it is also written for a replaced look that the app cancelled itself. Both build gates read section 3 whole again and nothing moved. The same ruling, item 2, says that this is enough. The second half of stop 8 is met: the human approved the draft on the handles, ADV-2027-01-01-20, and by its item 6 the section merges as it was approved. No other stop was met.

**5. The comment on the refused lines.** `state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-19-the-sentence-for-item-133-and-the-forms-words-after-both-form-gates.md` says in its item 2 that `discard-refused` and `recover-list-refused` both hold a record's name. By the code only `discard-refused` can. The comment says it so, both gates agree, and item 3 of the ruling on this pull request corrects the clause.

**6. Line cites into the security document that now point elsewhere.** All stand without a commit in filed records, which are not edited. The builder lists five places in four reports (`state/consults/gates/2027-01-01-the-session-log-gets-its-section-in-the-security-document-build-worker-report.md`, step 5). One is missing there: `state/consults/gates/2026-11-29-identity-declaration-route-for-session-tier-build-gate-architect-run-part.md`, its line 71, which names lines 55 to 59, then the section on telemetry, now the end of this section and the start of "Predicate admission". The builder's new numbers count this piece's ten lines alone: with the notes that came before it, the line on retention is line 77 now, and the span from line 3 to it ends there.

**7. Checks.** At the head 4 of 4 rows ended with success; the head of each was read from the job itself on 2027-01-01. Every commit is signed off: 164741815909. No profile path in the range: 164741816843. Ported notices: 164741816713 and 164741803062. `verify-cites` and `verify-quotes` ran on both files at 20625377e in the reviewer's gate and again on `KNOWN-LIMITATIONS.md` with the words of ac8f1ea31, by the custodian before that commit: no finding.

**8. The holds of this piece:** none. Nothing was built and the app was not started.

**9. Carried on,** each on the plan: the lines of the log that do not keep the section yet, in three pieces, the last of which takes the paragraph "Not yet kept" out and words item 133 again; the exception for handles in the protocol's text.

**10. Not shown.** That the log is sent nowhere and deleted by nothing was read, not run. What the web view or Windows sends after a crash, what an uninstall removes, macOS and Linux.

docs/09: changes, by the section that the human approved with ADV-2026-12-31-70, word for word, and by the line on retention of the same message. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.
