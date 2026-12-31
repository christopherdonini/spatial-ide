VERDICT: PASS WITH NOTES — a Discard asks first, narrow read of the changed places: changes right 42 of 42; two entries that can be read as one none; T4, T6, T10 red under each mutation yes, for T4 and T10 on a condition that N1 and N2 write down; the clash gone yes; counts right yes; blocking findings 0

Reviewed: `out/form-draft-3.md` (hash equal), against detached @ b638665dc15ca93dc1a49b6d8420ce088ebd116a, clean. By reading; nothing was built or run. My script rebuilt draft 3 from draft 2 and the 42 changes: equal, each OLD once.

**The four places beyond the table**
1. **Section 0: true.** Since cdaef906, only `look.css` changed among the product's files (`box-sizing: border-box`, `scrollbar-gutter: stable`); the other file is an e2e suite. The dropped bullet (text cut at the first question) is cured by the second rule, by its commit message; I did not see it run. Section 2.6's "at least 8 px clear" is true only since the first rule.
2. **2.4, the not-found sentence:** true of `entryOf`, but the kernel never sends that state for a project's record (N3).
3. **Row 3: yes to both.** The OLD stands once at 0dccea82. With the NEW, the bullet says all that my F5 asked: Recover meets a Discard that asks and names; Cancel meets another entry's Discard or Recover; Discard meets the same entry's Recover. Every other sentence stays true after this piece, the advice too. Its source comment says "with no question", which becomes untrue (N6).
4. **2.9 items 5 and 6, rows 16 to 20:** true. Each OLD stands once in its file at turn 1's head.

**1. The changes.** "Bytes": the gate's or the ruling's words, compared by script.

| Changes | Result |
|---|---|
| header, three | right; the approval itself was not in my folder, only its draft |
| 0 | right |
| 1 (A-F4) | bytes; right |
| 2.2 (R-F6, Q13, identity) | id sentence bytes; right; N4 |
| 2.3 | right: a failed lock or removal is `refused`, same line |
| 2.4 order | right |
| 2.4 (R-F1) | bytes; last sentence N3 |
| 2.5 row (A-F1) | bytes; right |
| 2.5 last sentence | the page's words; right |
| 2.6 (R-F2) | bytes; right; N5 |
| 2.7 who ruled; Q1, Q1b | Q1b bytes; right |
| 2.7 Q2 | bytes of the ruling; right |
| 2.7 clauses | right |
| 2.8 where the words go | right |
| 2.8 row 3; what stays of bullet 13 | right |
| 2.8 row 5 | right; N6 |
| 2.8 rows 6 and 9 | right |
| 2.8 rows 16 to 20 | right |
| 2.9 item 4, items 5 and 6, last line | A-F5, A-F7 bytes; right |
| 4 red at the base | right: the base discards at the press and has no such question |
| T3, T5 | right |
| T4 (R-F1) | bytes; N1 |
| T6 (R-F3) | bytes; right |
| T10 (A-F1) | right; N2 |
| `recover.mjs` (R-F4) | right |
| 5: StudioLayout; Q2's words and A-F6; the clash | A-F6 bytes; right |
| 6: T1 to T10; how a trial counts | right |
| 7, three | right |
| 9; end | right |

**2. Q1b.** The whole question, without the P6 marks. U: "These unsaved changes cannot be read. Discard removes them from this computer." L: "These unsaved changes were made by a later version of the app, which this version cannot recover. Discard removes them from this computer." N: "{file} cannot be found or read, so these changes cannot be recovered. Discard removes them from this computer."

| Kind | Start's list, alone | Start's list, with others | Project's list |
|---|---|---|---|
| ordinary | "{file}, last change {time}" + Q2 | "Entry {n} of {count} in this list:" + the same | "The entry of the project that is open:" + "This project has changes that were not saved before an earlier session of the app ended, last at {time}." + Q2 |
| not found | N + Q2 | Q1 + N + Q2 | cannot occur |
| damaged | U + Q2 | Q1 + U + Q2 | Q1b + U + Q2 |
| later version | L + Q2 | Q1 + L + Q2 | Q1b + L + Q2 |

No two are the same text: within the start's list the number differs, and only a project's entry begins with Q1b. A project's list holds three of the four kinds, one entry at most: `entry` in `recovery.rs` answers `Found` for every offerable record at a project's open.

**3. Q2** is true for each kind. Recoverable, not found, later version: the kept steps go. Damaged: what is kept goes, readable or not. A project's twins hold only steps that this record holds. No call restores any of them.

**4. The tests**
- **T4.** Entry's words left out: red. Q1 left out: red, two equal texts. Q1b left out: red only if the start's later-version entry is alone in its list; with others Q1 already makes the two differ. My own words of F1 left that out: N1.
- **T6.** Red. `confirmOpen` has run before the press, so only the `drop` at the unmount takes the question away.
- **T10, through `answerOpenAsk`:** red, by its loop `void run.cancel()`, and by its row.
- **T10, object for id:** red if the handler keeps the object of the ask, since `handleExportRunning` replaces `askRef.current`. If the handler reads `askRef.current` at each render, `setExportJobs` renders App again, it holds the new object, and the test stays green; but that code has no fault either. The mutation must name the first form: N2.
- **T3, T5.** T3's new mutation (no row written) is red. T5's addition is an assertion, not a mutation; its own mutation stays red.

**5. Counts.** Tests 10, strings 7, files 12, lines 588, rows 20, shared with turn 2: 7. 600 is enough by estimate, with 12 lines to spare. The tight file is `App.recover.test.tsx`, which must also mock `publish/client` for T10 (N7).

**6. The clash is gone.** 2.6 and 2.9 item 5 admit the case; 5 limits its sentence to the window of section 6; 8's stop is the tester's, who runs only in that window.

**7. Changed against unchanged: three left, none blocking.** N4 (2.2, "before anything else"), N5 (2.1, the second press), N8 (T9 beside turn 2's own "no"; T8 beside `drop`).

**8. What none of the ten would show**
- A second question that reuses the first one's id: not placed or focused anew. Only `recover.mjs` A1 shows it.
- A place that does not count answered entries: "Entry 1 of 1" for the second of two. T2 could assert Q1's words.
- The entry's words scrolled out of sight while the buttons are live: only the app run.

**Notes.** None is the human's wording.

N1, T4. OLD
```
a start's and a project's later-version entry give two different questions;
```
NEW
```
a later-version entry alone in the start's list and a project's later-version entry give two different questions, and the project's begins with Q1b;
```

N2, T10. OLD
```
the handlers compare the object, not the id |
```
NEW
```
the handlers keep the question's object from the ask and compare it, not the id |
```

N3, 2.4. OLD
```
The sentence for a record whose file is not found is one for both lists too, in `entryOf`.
```
NEW
```
The sentence for a record whose file is not found is one for both lists too, in `entryOf`, but the kernel never sends that state for a project's record (`entry` in `recovery.rs`).
```

N4, 2.2. OLD
```
calls `ask` before anything else, with no wait before it.
```
NEW
```
calls `ask` before anything else but turn 2's own "no", with no wait before it.
```

N5, 2.1. OLD
```
| second press at the same point, by mouse | meets the uncovered Discard: the first question is answered no and a new one is asked |
```
NEW
```
| second press at the same point, by mouse | meets the uncovered Discard, unless the list has moved (section 2.6): the first question is answered no and a new one is asked |
```

N6, row 5. OLD
```
the case of section 2.6 in a very small window, and the ruling that words them |
```
NEW
```
the case of section 2.6 in a very small window, and the ruling that words them; in bullet 13's comment "with no question" goes |
```

N7, section 3. OLD
```
whose `discardRecoverable` gets a log of its records.
```
NEW
```
whose `discardRecoverable` gets a log of its records. T10 also needs `publish/client` mocked there, as `App.selection.test.tsx` mocks it.
```

N8, T9 and T8. Turn 2's "no" answers a start's Recover before `ask` is reached, so a mutation placed in `ask` would leave T9 green for the start's list. For T8, a project's question also goes by `drop` once the open is admitted. T9 OLD
```
it answers that question yes; `recover_session` is then called |
```
NEW
```
the line that answers it first (turn 2's "no" in the list whose own Recover asked) answers yes; `recover_session` is then called |
```
T8 OLD
```
`an_open_that_begins_answers_a_standing_discard_question_no` |
```
NEW
```
`an_open_that_begins_answers_a_standing_discard_question_no` (a question of the start's list) |
```

N9, section 8. 2.8 stops the worker if pull request 534 has not merged; section 8 does not list it. OLD
```
- turn 2 as merged cannot take a third kind
```
NEW
```
- pull request 534 has not merged (section 2.8, row 3);
- turn 2 as merged cannot take a third kind
```

**To the advisor, in one place:** the NEW words of rows 1 to 4, 6 to 9, 19 and 20, which I find true; notes N1 to N9 for entry before the filing.

**Not established:** anything in the running app; turn 2's code, read only as its form; that a test of T10's shape fits its lines; the filing of the human's approval of ADV-2026-12-31-20.

REPORT PATH: state/consults/gates/2026-12-31-a-discard-asks-first-narrow-read-of-the-form-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
