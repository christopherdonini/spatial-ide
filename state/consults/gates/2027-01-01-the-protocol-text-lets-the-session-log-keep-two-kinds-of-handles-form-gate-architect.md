VERDICT: PASS WITH NOTES - the protocol's exception for the session log, form gate, architect: wider than the approval no; the last sentence goes; a document that contradicts it ADR-036 Amendment 2 item 1, by its letter alone; standard error a later piece; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: main @ 4ebd30797eded8726323379a6a5cdc458673a278, and draft.md. By reading and searching only; nothing was run.

**1. Against the human's message (ADV-2027-01-01-20, items 3 and 4)**

| Clause of pair 1 | Against the message |
|---|---|
| for the app's own session log alone | the same; it also keeps any other SKP client out (docs/02) |
| may hold a `DatasetHandle` and a `StreamHandle` | the same two kinds |
| so that one stream can be followed | item 3, the same reason |
| no other file and no other log | follows from "only"; not wider |
| no handle is used again after a restart | the same |
| the whole rule stays for the other two | the same |
| no line of the app is written to hold one | weaker than the message, which says never logged; this speaks of intent only |
| the last sentence | not in the message (answer 2) |

Nothing that item 4 says is left out. The counts and the worth of a handle (item 2) stand in the form and do not belong in the rule.

**2. The last sentence: it goes.** In effect it grants nothing new. docs/09 already lets the text of an unexpected error be written as it came, and docs/09 outranks the protocol. But §3 is a rule, and there the sentence reads as leave for a cancel key or a session reference to stand in the log. The message says that these are never logged. What it tells stays told: in docs/09, in the visible text of item 133, and in sections 1, 4 and 14 of the form. With it goes the clause on intent, so that §3 states the rule and no fact about the app's code. See F1.

**3. Where it stands**
- §3 is the right place and the only one. §4 item 10 points to §3, and its sentence on `SessionRef` stays true.
- The pointer in `handles.rs` is enough. It follows directly on the full rule, names the log, and does not state the exception a second time.
- The comment on `PoolPollTasks` stays right. Its quoted words do not change, its remark on the parenthesis stays true, and it speaks of its own map and of a line with three counts. A reader who follows it to `handles.rs` meets the pointer. It counts three handle types where there are four; that is older and not this piece's.

**4. The document's own rules**
- No literal is raised, rightly: §4 item 13 ties one to a change of a field, and there is none.
- The note is owed by practice. §8's preamble lets §§1 to 7 be updated in place where a note says so, and the last three notes do the same.
- Its place, last in §8, is right. Each of its sentences is true at this head.
- Its date should be the day of the commit that adds it. The worker sets it if the build falls on a later day.

**5. ADRs and documents**
- **ADR-036, Amendment 2, item 1:** the draft's reason is not enough. The item says that an open's catalog name "is never written to disk". In `open_attempt` (`kernel/src/skp.rs`) that name is the dataset's handle, and the session log writes it today. Read for what it governs, the recorder and its files, the sentence holds. By its letter it does not, and did not before this piece. The comment of `Holder` in `session_history.rs` says the same. No addition is needed for this piece, but the form should say it, and the human should see it, since an ADR's words are theirs. See F2.
- **ADR-036, Context:** it says that no handle may be persisted, and gives this as the reason for a lasting reference. That reason stands.
- **ADR-019, ADR-029, ADR-035:** stand as the draft says. ADR-029 also keeps its own operation id out of any log.
- **ADR-037, section 3 (iv):** stands. It cites §3 for a line that carries no handle, and the line still carries none.
- **ADR-012, ADR-016, docs/10, docs/11:** stand.
- **Left out:** ADR-027 cites §3 on other matters and needs nothing. No other document was found.

**6. Standard error: a later piece.** By the text of the rule it is a log: the rule says "logged" beside "written to disk", so a file is not needed. The code reads it so too. The watcher's line in `open_attempt` names no dataset handle, on purpose, and its comment says so. The line in `end_session_if_source_changed` is the exception to that practice.
- Not a word here: the message allows the session log only, so covering it would be wider.
- Not nothing: after this piece §3 says "no other log", and one line would break it.
- The later piece takes the handle out and keeps the opening words, since `source-changed.mjs` and an older form name them.

**The draft misses a second such writer.** `renderTrace.ts` writes both kinds to the page's own console with `console.debug`. `traceStreamIssued` is called without a condition in both stream managers. The file calls this not persisted. The suite on the filter panel uses these lines, so taking the handles out costs more there. I advise that the same later piece decides both. See F3.

**7. The cancel key in a typed refusal.** The way is the right one; the form should say one thing more. The three lines write code and message, and the message of `cancel_key_in_use` holds the key. So does a field of that refusal. A later line that drops the message but writes the fields would still log it. `refusalForLog` leaves out every field that it does not know, so a line through it is closed. The plan's node for the later lines speaks of typed text and does not name the key. See F4.

**8. The form as a form**
- **Claims:** sound, but for section 6 (F3), the row on ADR-036 (F2) and one word in section 13 (F5).
- **Stops:** none is missing. Stop 3 speaks of disk, so neither standard error nor the console triggers it.
- **Scope and ceiling:** right. With F1 the count is 9 lines of 16.
- **Tests:** T1 to T4 are sound, and each has a fault that turns it red. Pairs 1 and 2 keep their OLD inside NEW, so T1 rightly asks for OLD at the base only.
- **No standing test:** the reason holds. A check on the spelling of §3 would not notice a new line that logs a key.
- **Section 12:** holds. **Section 13:** holds in its three verdicts. **Section 14:** holds with F2 and F3 added.

**9. Posture**
(a) docs/09: changes nothing. The section already permits handles in the log, and no word of it is touched.
(b) How the data plane admits a consumer: changes nothing. Origin, token and single-use ticket are asked for as before.
(c) What the page may call: changes nothing. No command, capability or grant is touched.

**Findings.** None blocks. Every OLD is in draft.md.

**F1. Architecture, wording alone.** Ground: the message, item 4; docs/09, "The session log".

OLD
```
For a `CancelKey` and a `SessionRef` the whole rule stays: no line of the app is written to hold one.
The text of an error that the app did not expect is written as it came (docs/09), and is not searched
for either of them.
```
NEW
```
For a `CancelKey` and a `SessionRef` the whole rule stays: neither may be written to disk or logged.
```
What follows from it in the form: the last three rows of the table in 2.1 go, and so does the sentence under pair 1 on ruling the last sentence out.

OLD `NEW says the first and names the second.`
NEW `NEW states the rule alone; docs/09 and section 14 tell the second.`

OLD `10: six in §3, four in §8`
NEW `8: four in §3, four in §8`

**F2. Evidence.** Ground: ADR-036 Amendment 2 item 1; `open_attempt`; `Holder`.

OLD
```
| ADR-036 | Stands. Its rule is on project and step files, which the exception does not cover. |
```
NEW
```
| ADR-036 | Stands for what it governs, the recorder and its files. Amendment 2 item 1 says that an open's name is never written to disk. In the app that name is the dataset's handle, and the session log holds it, before this piece and after it. The comment of `Holder` in `session_history.rs` says the same. |
```
OLD `No accepted ADR needs an addition.`
NEW `No accepted ADR needs an addition for this piece. Whether ADR-036 gets a dated note on that one sentence is the human's (section 14).`

**F3. Evidence.** Ground: `renderTrace.ts`; `traceStreamIssued` in `viewportStreamManager.ts` and `tileViewportStreamManager.ts`.

OLD
```
| Measuring build | No file of its own. Its two lines go to the session log and hold counts. |
```
NEW
```
| Measuring build | No file of its own. Its two lines go to the session log and hold counts. |
| **The page's own console** | **Yes, both kinds.** `renderTrace.ts` writes them with `console.debug`, for the live developer tools. The file calls this not persisted. NEW does not cover it. |
```
OLD `- Nothing about standard error, which the exception does not cover (section 6).`
NEW `- Nothing about standard error or the page's own console, which the exception does not cover (section 6).`

OLD
```
- The one line on standard error that names a dataset's handle, and what the advisor rules on it.
```
NEW
```
- The line on standard error that names a dataset's handle, the page's own console, which gets both kinds, and what the advisor rules on them.
- The sentence of ADR-036, Amendment 2 item 1, that is not true of the session log by its letter.
```

**F4. Security.** Ground: `cancel_key_in_use` in `protocol/skp/src/v0/error.rs`; `refusalForLog`.

OLD `The later piece on the refused lines closes this way.`
NEW `The later piece on the refused lines closes this way, if its lines write neither the message nor the field `cancel_key` of these refusals; its gates check that.`

The custodian adds the same condition to the plan node `the-session-log-may-hold-text-that-a-user-typed`.

**F5. Documentation, wording alone.** The protocol's text is not narrowed; its rule is loosened.

OLD `the protocol's text is narrowed to agree with it for two kinds.`
NEW `the protocol's text now permits there, for two kinds, what it forbade.`

**What I did not establish**
- Anything by running.
- The counts 20 and 4, line by line; they add up to the 24 of the message. The reviewer counts.
- A full list of the console lines that hold a handle, and whether WebView2 keeps console text in its own folder. That folder is outside my places.
- Whether the order "before every later change of the protocol's text" is ruled. I did not find it in this piece's plan node.
- That no other suite reads the line on standard error. I searched for its words in `kernel`, `frontends`, `engine`, `docs`, `protocol`, `scripts` and `governance`.
- One search output was saved by the tool under a profile. I did not open it and searched again more narrowly.

REPORT PATH: state/consults/gates/2027-01-01-the-protocol-text-lets-the-session-log-keep-two-kinds-of-handles-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
