VERDICT: PASS WITH NOTES - the exception for two kinds of handles, build gate, reviewer: wider than the approval no; a clause untrue none; counts 53, 20, 4, 12; T1 to T4 all green, faults red 4 of 4; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: the detached checkout D:/wt/handles-build-0102 @ 9696418de3603cbd3307b58827a509f0f431f5f4, on main 7408404e483cb4e83bbc9a5306b9709924124ee1. Kernel, engine, frontends, renderer, docs and the data plane are the same bytes here as at 4ebd30797, where I read them for the form gate. I made the counts again at this head.

## 1. Wider than the approval?

No, in no word.
- **Kind of value:** the two that items 3 and 4 name, and no third.
- **File and log:** the app's session log alone; "no other file and no other log".
- **Time:** no use after a restart, as item 4 says.
- **The other two kinds:** the whole rule, as item 4 says.

Pair 1 in the form equals the advisor's ruling byte for byte, and the head holds it.

## 2. Every clause

| Clause | Verdict | Shown by |
|---|---|---|
| **Pair 1** | | |
| for the app's own session log alone | as approved | item 4; docs/09 has the named heading |
| its lines may hold the two kinds | true; either one alone is covered too | the 24 calls |
| so that one stream can be followed | as approved | item 3 |
| no other file | true today | answer 4 |
| no other log | true as a rule; not kept today on standard error and the page's console | `end_session_if_source_changed`; `renderTrace.ts` |
| no handle is used again after a restart | true | `StreamRegistry`, `Catalog`: memory only |
| for the other two the whole rule stays | as approved | item 4 |
| neither may be written to disk or logged | a rule, and it permits nothing | §3's own sentence |
| **Pair 2** | | |
| §3 states the one exception | true | pair 1 |
| the session log, for two of these kinds | true; the module defines four | `handles.rs` |
| **Pair 3** | | |
| the literal stands, no fixture changes | true | `SKP_VERSION`; the diff |
| §3 said it without exception | true | §3 at the base |
| lines of the log hold both kinds of handle | true | the 24 calls |
| one exception, that log, those two kinds | true | pair 1 |
| the rest stays; no request, reply or refusal changes | true | two files of words |
| §3 brought current in place | true | the diff |

**The last sentence of pair 1** states the rule for a `CancelKey` and a `SessionRef` and opens no door. It makes no claim about what the code can do by accident, so the two rare ways of section 4 do not make it untrue.

## 3. Counts

A new script gives 53 page calls. Of these, 20 write a stream's handle (9, 4, 3, 3 and 1, as in the form's table) and 4 a dataset's. The host has 12 calls, ten in `lib.rs` and two in `pool_poll.rs`, none with a handle.

- No call passes a cancel key or a session reference.
- There is no third way for a cancel key. The two are the typed refusals and the framework's refusal; neither is reached in ordinary use.
- There is no way for a session reference.

## 4. Other writers

No writer of a file holds a handle. I searched the file writers of kernel, engine, protocol and host again.
- The audit records have no field for one. Their source name comes from the data file's name.
- The step record, project and machine files carry the lasting reference and paths.
- The level-of-detail folder is named by the file's content.
- The bundle takes the file's name.

The console count stands: nine functions, 21 calls. Standard error has one line. Both are on the plan node `standard-error-and-the-pages-console-hold-handles`.

## 5. T1 to T4

By my own script, from the two commits: all green. Each fault was made on a copy in my folder:

| Fault | Red |
|---|---|
| one letter of NEW | T1, T2, T3 |
| one other line of §3 | T2 |
| the note put before the one above it | T1, T2, T3 |
| a third file | T4 |

## 6. Nothing else changed

- Two files: 10 lines and 1 line added, none removed. That is 11 of 16.
- Line ends are LF before and after.
- Every line of both base files stands at the head, in its old order. No word moved within the text or was lost.
- `verify-cites` and `verify-quotes` on SKP-V0.md both pass.
- The worker's list of line cites is not whole: two are missing (F1). For the rest outside `state/`, my search gives the same documents. The records under `state/` I only counted: 161 against the worker's 144. My pattern is wider, and I did not sort the difference.

## 7. The note in §8

- Its day is the day of the commit: 2027-01-02, by local time and by UTC.
- It stands last in the section, directly before §9. The earlier notes are untouched and in order.
- No clause says more than happened.

## 8. A reader who writes another client

They believe that their client may write none of the four kinds to disk or to a log. The exception is for one named log of one app, which docs/09 describes. That is what the rule means.

They could also believe that the app keeps the rule everywhere else. That is not so today on standard error and the console. The plan node and the form say it; the protocol's text does not. For a text that states a rule I accept that, and the later piece removes the gap.

§3 says "the app", while the rest of the document mostly says "the shell". The reference to docs/09 makes clear which app is meant.

## 9. Stops

1. Wider than the message: unmet.
2. A line that writes a cancel key or a session reference on purpose or in ordinary use: unmet.
3. Another writer to disk with a handle: unmet.
4. An OLD not standing once, or a change of §3 or the end of §8 on main: unmet. Each OLD stands once at the base.
5. A changed log line since the form's commit: unmet. The diff over the code is empty.
6. A third file: unmet.
7. A refusal: none reached me, and the worker reports none.

## 10. Posture

- (a) docs/09: changes nothing. Its section already lets the log hold handles; the protocol now agrees for two kinds.
- (b) How the data plane admits a consumer: changes nothing. Origin, token and ticket are asked for as before.
- (c) What the page may call: changes nothing. No command, capability or grant is touched.

## Findings

None blocks.

**F1, Documentation: the worker's list of moved cites misses two.** Both cite line 266 of SKP-V0.md with words between the name and the number, which the worker's search could not see; the worker says so under "not established".
- The comment on the wire code in `impl PublishError`, `kernel/src/publish/error.rs`.
- SKP-V0.md itself, in §8, in the passage on three new typed refusal codes.

This piece did not break them. At the base that line already speaks of the version literal and not of the `engine.` prefix, so both were stale before. An earlier form, GENERATION-CLOSE-RACES-FOLLOWUPS, moved two sister cites in `kernel/src/skp.rs` to "§5's `code` rule" and left the one in §8 on purpose. No change belongs in this piece, whose ceiling and scope exclude it. The two should join the worker's list in the record, and the one in `error.rs` can go to a later batch of comments.

There is no correction pair, since no clause is untrue.

## Not established

- How the framework words a refusal of each command; only a run shows it.
- What WebView2 keeps in its own profile folder. That place is outside my order; I did not look.
- CI on this head; no run was named to me.
- The difference of 17 documents under `state/` in answer 6.

One departure of mine: my first script was copied from my own folder of the form gate, D:/wt-data/handles-0101/gate/r, which this order does not name. I read that one file, then wrote a new script over the copy. No count above rests on it.

REPORT PATH: state/consults/gates/2027-01-02-the-protocol-text-lets-the-session-log-keep-two-kinds-of-handles-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
