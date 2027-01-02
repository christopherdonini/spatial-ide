VERDICT: PASS WITH NOTES - the exception for two kinds of handles, build gate, architect: wider than the approval no; a document against it none in what it governs, ADR-036 Amendment 2 item 1 by its letter alone; the version stays; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read at 9696418de3603cbd3307b58827a509f0f431f5f4, draft pull request 570, on main 7408404e483cb4e83bbc9a5306b9709924124ee1. By reading and searching only; nothing was run.

**1. Wider than the approval: no**
- **Kind of value:** `DatasetHandle` and `StreamHandle`, the two that the message names.
- **File:** the app's own session log alone. Another client of the protocol gets nothing from it.
- **Log:** "no other log" follows from the message's "only". It narrows.
- **Time:** none is added. "When a fault is looked for" gives the reason, not a period. No handle is used again after a restart, as the message says.

**2. The last sentence of pair 1.** It states the rule and permits nothing. A reader who sees that paragraph alone learns that a cancel key and a session reference may not be written to disk or logged. "The whole rule" points to the paragraph above, but the words after the colon say the part that matters here. The part on reuse after a restart stands for all four kinds in the paragraph above. The sentence makes no claim that the app's code always keeps the rule. That is right for a rule; section 4 of the form names the two ways in which an error's text could hold a cancel key.

**3. Documents against each other**

| Document | Result at this head |
|---|---|
| docs/09, "The session log" | No contradiction. It permits handles in general; §3 says which two. Its exception for the text of an unexpected error is wider than §3, and docs/09 outranks the protocol's text there. |
| docs/10 | None. It lists stable and temporary handles as a topic and has no rule on logs. |
| docs/11 | None. It does not speak of handles. |
| ADR-012, ADR-016 | None. They speak of the token and of the generation. |
| ADR-019 | None. Its sentence is on handles that last across sessions. |
| ADR-029 | None. It forbids a logged operation id, which the exception does not reach. |
| ADR-035 | None. The session reference stays under the whole rule. |
| ADR-036 | None in what it governs. By its letter, Amendment 2 item 1 (an open's name is never written to disk) is not true of the session log, before this piece and after it. The form says so, and it goes to the human. The Context's sentence that no handle may be persisted rests on the module comment that now has the pointer; its conclusion, a lasting reference, is untouched. |
| ADR-037, section 3 (iv) | None. The page-end line still holds counts alone. |

ADR-028 and ADR-036 have additions of 2027-01-01. I read them: none speaks of handles.

**4. The note in section 8.** It is right by the section's own rule.
- It is added at the end, and the diff touches no earlier entry.
- It names the section that it brings current in place, as the notes before it do.
- "No literal change" holds: the diff has no field, code, command or fixture.
- Each clause says what happened and no more. §3 had no exception, lines of the log do hold both kinds, and the rest of the rule stays.
- It leaves one fact out (F1).

**5. No version is raised: still right.** §4 item 13 ties a new literal to a change of a field, and there is none. `SKP_VERSION` is `skp/0.23` in the Rust source and in the shell's `types.ts`, and §4 item 3 states the same.

**6. The pointer.** It points and does not restate. It names the place, the log and "two of these kinds", and sends the reader to §3 for which two. No other comment in `protocol/skp` or in the kernel states the older rule as a whole:
- The comment of `SessionRef` says "never logged", which stays right.
- The comment of `Holder` in `session_history.rs` says that an open's name is never written to disk. That is the same matter as ADR-036, and the form discloses it.
- Outside those two folders, the comment on `PoolPollTasks` quotes the rule. The quoted words are unchanged, and it speaks of its own map.

**7. The form's disclosures and section 14.** I found nothing untrue at this head.
- The worker's diff from the form's base is empty over the code folders, and the counts of section 3 came out again.
- All four lines of section 14 stand.
- The four ADRs that section 8 names for moved line cites are the four that the worker found.
- The closing amendment owes no correction. If F1 is taken, it records the changed words of pair 3.

**8. What the piece leaves open**

| Matter | Where it is named | Enough? |
|---|---|---|
| Standard error | the form; the plan's node `standard-error-and-the-pages-console-hold-handles` | For a reader of item 133, yes: that item is on the session log only. For a reader of the protocol's text, no (F1). |
| The page's own console | the same two places | The same. |
| The text of an error | docs/09, which §3 names; item 133, in its visible text | Yes, for both readers. That a cancel key could stand in such a text is in the form, and for the refused lines its condition is ruled onto the later piece. |

**9. Posture**
(a) docs/09: changes nothing. Its section already let the log hold handles, and no word of it is touched. The protocol's text now agrees with it for two kinds.
(b) How the data plane admits a consumer: changes nothing. Origin, token and single-use ticket are asked for as before.
(c) What the page may call: changes nothing. No command, capability or grant is touched.

**Findings**

**F1. Documentation, wording alone. Does not block.** §3 now says that the exception covers no other log. Two other places hold handles today, and nobody tells a reader of the protocol's text. That reader will take it that the rule is kept everywhere but in the session log. This document names its own shortfalls elsewhere: §4 item 5 on progress, and item 13 on a condition that did not hold. After the merge the note is history and is not rewritten, so this is the time to say it.

Each clause against the code:
- **One line on standard error:** `end_session_if_source_changed` in `kernel/src/lib.rs` prints the dataset's name, which in the app is its handle.
- **The page's own console:** `traceStreamIssued` in `renderTrace.ts` writes a dataset's handle and a stream's.
- **The exception covers neither:** §3, "no other log".
- **The rule is not kept there today:** follows from the three above.

The words of the note are the advisor's, so the pair goes to the advisor. They are not the human's.

OLD (in `protocol/skp/SKP-V0.md`, stands once):
```
§3 gains one exception, for that log and for those two kinds alone (docs/09, "The session log").
```
NEW:
```
§3 gains one exception, for that log and for those two kinds alone (docs/09, "The session log"). It does not cover one line on standard error that holds a dataset's handle, nor the page's own console, which gets both kinds: there §3 is not kept on the day of this note.
```
The pair stays inside one line, so the count of 11 lines does not change. If it is taken, the worker's T1 and T2 need the changed words of pair 3 in the form first, by an amendment. If the advisor leaves it, the piece can merge as it is.

**F2. Documentation, a note. Nothing to change in this piece.** The worker's list of moved line cites stands whole only in the worker's own folder. The report names the documents by section, which is enough for the record. Two of the four ADRs, ADR-029 and ADR-037, cite by line the rule that this piece changes. Those cites were off before this piece too: the lines that they name now lie in other text, and the sentence they mean is found by its words.

**What I did not establish**
- Anything by running: T1 to T4, the faults, the three checks and the format check are the worker's. By eye, the two texts equal the ruling's item 1 and the form's pairs.
- The counts 53, 20, 4 and 12 by a count of my own at this head. The reviewer counts.
- That nothing in `docs` changed since the form's base, by a diff. I searched those documents again and read what came up.
- The framework's words for each command, and what WebView2 keeps of the page's console.
- What CI says of this head.
- I needed no place beyond the order's.

REPORT PATH: state/consults/gates/2027-01-02-the-protocol-text-lets-the-session-log-keep-two-kinds-of-handles-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
