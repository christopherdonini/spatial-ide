THE SESSION LOG AGAINST docs/09: the document does not say; 16 of 65 lines can hold text a user typed; grade S3.

Read at main @ 443a6bc9c (443a6bc9c2004121c59145dfe25612afcdcf43f1), clean before and after. 65 = 53 page calls of `logSessionEvent` + 12 host `append` calls. Of the 16, 6 have a route I could name and 10 rest on reading alone.

Paths: `S/` = frontends/shell/src/, `T/` = frontends/shell/src-tauri/src/. (a) typed text, (b) a value from the file, (c) column name, (d) path or file name, (e) address with a secret.

**Two facts under the table**
- A refusal's message and fields are built from the same error (kernel/src/skp.rs:2317 `error_of`, :2501 `filter_error_of`). A filter refusal names the typed column or function, or carries DuckDB's own text (engine/src/predicate.rs:376, 1152, 544-632, 1536). Logging the fields without the message removes nothing.
- The only redaction is the session token (T/state.rs:86-98). `append` sets no length bound.

**Lines with a named route for typed text**

| Line | Writes | Can hold | Route |
|---|---|---|---|
| `tile-stream-mint-refused` S/streaming/tileViewportStreamManager.ts:285-293 | code + all fields | a, c | Recover on an open project brings back a filter that is now refused; the next pan sends it once per tile, one line each. RUN |
| `candidate-unplaced-rows-refused` S/residency/candidateArmSession.ts:1754 | code + message | a, c | same state, after those tiles are refused. RUN |
| `filter-recovery-failed` S/App.tsx:406 | message | a, c | a saved filter is refused at a reopen, then an Apply is refused: the saved filter is sent again. RUN |
| `admission-refused` S/admission/admitDataset.ts:77 | code + message | a, b, c, d | see below |
| `reopen-refused` S/project/openProject.ts:82 | code + message, cut at 1,024 | a, b, c, d | saved CRS name or identity column that the user typed; the engine's open messages; folder and file names |
| `recover-refused` S/project/RecoveryOffer.tsx:94 | same | a, b, c, d | same saved claims (kernel/src/recovery.rs:1088) |

`admission-refused` is the widest and needs only ordinary use:
- (a) An identity column typed by hand that the file lacks (engine/src/dataset.rs:2354). A typed CRS name, if the file declares one by then (engine/src/crs.rs:282).
- (b) The smallest negative id (dataset.rs:2449). The four bounds of a file whose coordinates contradict the default CRS (dataset.rs:1476).
- (d) The full path of an unreadable file, so the profile's account name too (dataset.rs:391). DuckDB's open errors name the path as well (recorded in engine/ADMISSION-RESULTS.md, M-2).

**By reading only: typed text if DuckDB's or an error's text carries it**

| Lines | Can hold | Why |
|---|---|---|
| `candidate-tile-terminal` :1122, `candidate-untiled-terminal` :1559, `candidate-unplaced-rows-terminal` :1797 (candidateArmSession.ts); `table-terminal-self-cancelled` :242, `table-stream-failure` :255 (S/table/tableSource.ts); `stream-sink-onterminal-threw` (S/streaming/adapterWs.ts:97); development arm only: `stream-terminal-failure` (App.tsx:2052), `stream-terminal-self-cancelled` (S/streaming/viewportStreamManager.ts:361) | a, b, c, d | The running query has the filter in its SQL. engine/src/stream.rs:3087 `classify` passes DuckDB's text on, except out-of-range errors, which are withheld because they name row values. I found no ordinary route with a filter in it. |
| `error`, `unhandledrejection` (S/diagnostics/errorHandlers.ts:60, 66) | a-d | the stack of any uncaught error; a refusal nobody catches would be whole. No such route found. |

**No typed text, but a value or name from the file**
- `candidate-grid-frame-established` (candidateArmSession.ts:1389): (b), exact bounds of the features read; for a one-point file, that point. Written in ordinary use.
- `candidate-first-look-view-planned` (:1675): (b) in part, the view box fitted to them.
- `step-record-*` (App.tsx:907): (c); (b) only if a style repeats a category (renderer/src/style.rs:259), which I did not find the app doing.
- `recover-list-refused`, `discard-refused`: at most a record's name or a store error.
- Session-ended lines: component names, or an operating-system error.

**The rest** write fixed words, handles, tile keys, counts, codes or the app's own origin. That covers all 12 host lines; two (T/lib.rs:251, 748) take only fixed literals by type.

**(e)** The app opens local files only, so no line gets an address by design. A secret typed into a filter falls under (a).

**`candidate-look-refused`** (:1692-1702) confirmed: code, `class` and `capacity` for one code, and whether a filter was set. No filter text. RUN.

**What RUN means.** I cut six real functions out of the checkout by script into D:/wt-data/logt-1231/probe/run.ts and ran them in Node with a marked word in a refusal. The first three lines held the word; `candidate-look-refused` did not. The refusal was built by me in the shape of predicate.rs:376, not taken from a running kernel. The routes to these states are by reading. Everything not marked RUN is by reading.

**Narrowest changes** (each keeps the code, which the e2e suites read)

| Line | Change | A maintainer loses |
|---|---|---|
| `tile-stream-mint-refused` | Write fields only for `engine.connections_exhausted`, as `candidate-look-refused` does; else the code alone. | which column or construct was refused |
| `candidate-unplaced-rows-refused` | Code alone; the session-ended call keeps its own detail. | the sentence, mostly implied by the code |
| `filter-recovery-failed` | Code for a typed refusal; the message only for other errors. | the refused name |
| `admission-refused`, `reopen-refused`, `recover-refused` | Code plus a short list of safe fields (limits, counts, `identity_source`). | most: which file, column or value. These are the lines a bug report needs, so this is a real trade. |
| the 8 stream lines | For `engine.query`, keep code and phase and withhold DuckDB's text, at the log call and not in the engine, so the screen keeps it. | DuckDB's reason for a failed read, often the only clue |
| `error`, `unhandledrejection` | For a typed refusal, log its code and the stack without its message line. | little |
| `candidate-grid-frame-established`, `candidate-first-look-view-planned` | Write level and span, not origin and bounds. | the means to replay a wrong grid from a log |
| `step-record-*` | Code instead of message. | little |

**Do docs/09 and the code agree?** docs/09 never names the session log. It speaks of logs in general twice. Its first paragraph says every action is attributable and logged. Its credential line says secrets are redacted from logs. Its closing list leaves audit-log retention open, and that is the audit log only. Nothing says whether a log may hold a filter, a cell's value, a column's name or a path. So there is no sentence for the code to break on typed text or file values: the document does not say. One place comes close to a disagreement. The credential line is unconditional, while the code redacts one secret, its own token. A password typed into a filter would be written as typed. The app has no field that asks for a credential, so I read this as a gap and not a breach; that reading is the human's to confirm. Missing: a sentence on what the session log may hold, one on how long it stays (I found no code that deletes one; each start adds a file), and a bound on what the credential line covers. I propose no words.

**Elsewhere**
- ADR-010:83 requires the log to outlive the session and says nothing of its content.
- ADR-037:59 forbids a path or project identity, for its own line only.
- KNOWN-LIMITATIONS.md:600 discloses that a refused Open project puts the message in the log. No other line has such a disclosure.
- .github/ISSUE_TEMPLATE/bug-report.yml:88-98 asks for session-log lines in a public issue and does not warn that they can hold a path, an account name, a typed name or a value. This is how the text would leave the machine.

**Grade: S3.** The file is local, nothing sends it, and its reader normally owns the data. Typed text needs a refusal, and usually only a name from the filter is written. Not S4: paths and file values are written in ordinary use, the files stay, and the public form asks for them. It would be S2 if the app took credentials or sent logs. **A limitation item is owed**, covering typed names, file values and paths. A warning on the bug-report form is the cheapest protection and needs no code.

**Not read or not settled**
- What DuckDB's parse, bind and run-time messages quote. The library was not at hand and nothing was built. This decides whether the 8 stream lines are real, and how much of a filter a parse refusal carries.
- Whether any typed refusal reaches the global handlers uncaught.
- No log, store or audit file was opened, and the app was not started.
- The Console panel, stderr and the audit log were outside the question.

REPORT PATH: state/consults/2026-12-31-the-session-log-read-against-the-posture-document-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
