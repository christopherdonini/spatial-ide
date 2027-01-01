WHAT THE SESSION LOG MAY HOLD: one page for the human's draft, by the architect, on main at 443a6bc9c

REPORT PATH: state/consults/2026-12-31-what-the-session-log-may-hold-one-page-architect.md

All of this is by reading; I ran nothing. "The three lines" are those of a refused open, reopen and recover.

**1. What docs/09 lacks**

(a) **What the log may hold.** Today: every action is logged and attributable, and secrets are redacted from logs. Missing: any word on typed text, file values, column names or paths. Choices:
- A1: say that all four can stand there.
- A2: keep all four out, with named exceptions.
- A3: keep out typed text and file values only.

(b) **How long a log stays.** Today: only audit-log retention is named, as still open. Missing: the session log. Each start adds a file; I found no code that deletes one. Choices:
- B1: say so.
- B2: keep a fixed number of starts.
- B3: keep by age.

ADR-010 rule 7 needs the log to outlive its session, so at least the previous one must stay.

(c) **What the credential line covers.** Today it is unconditional and also names lineage. The code removes one secret, the app's token, in its exact text. Choices:
- C1: every secret, typed ones too. The app cannot recognise a password in a filter, and a saved project keeps the filter as typed, so C1 is untrue beyond the log as well.
- C2: secrets the app holds as secrets: its token, and any credential a later feature takes. A password typed into a filter then counts as filter text.

**2. The three refused lines**

| Way | Can still stand in the log | A bug report loses | Size |
|---|---|---|---|
| As today | typed CRS or column name, file values, column names, full path | nothing | none |
| Code and safe fields | the app's own words and numbers | which file, column or value; for `engine.source`, the cause too, since many causes share that code and it has no fields | small, shell only |
| Message with replacements | file values, the file's column names, a path spelled otherwise; at a reopen or recover, names the page never received | little | medium, shell only; cannot carry a promise |
| Code, safe fields, and a fixed cause word from the kernel | as the second way | which file, column or value | larger: a new protocol field, full gating |

The screen stays as it is in all four: the refusal block gets its text apart from the log.

Two cautions:
- The reading lists `identity_source` as a safe field. It is not: for a declared column its value is `mapped:` and the column's name. Only the part before the colon is safe. Safe by reading: `limit`, `saw`, `ceiling`, `class`, `capacity`.
- The lines `recover-describe-refused`, `recover-list-refused` and `discard-refused` are built the same way and must change with the three.

**3. Recommendation**

- **(a) A2,** with one named exception: the text of an error the app did not expect, which ADR-010 rule 7 wants kept. Reason: a refusal is on the screen and can be repeated, so its log line is worth less than what it exposes. Wrong if: real reports were solved only by a logged message that the reporter had not given. *A new guarantee.* It may stand in docs/09 only once every line keeps it, the stream lines and the two lines with bounds included. A1 would only write down what the code does.
- **(b) B1 now, then B2.** Reason: a count keeps the log of the last crash however long the app stood unused. I suggest ten starts; no measurement stands behind ten. Wrong if: a needed log was already gone, or a second running window lost its file. *B1 writes down the code; B2 is a new guarantee and new code.*
- **(c) C2,** saying plainly that a typed password is not recognised. Reason: it is the only reading the app can keep. Wrong if: a field that asks for a credential already exists; the reading found none. *It narrows a stated guarantee as literally read, so it needs the human's express word.*
- **The three lines: code and safe fields.** Reason: it is the only small way that can carry A2. The bug-report form already asks for the app's wording and the key columns, so the reporter chooses what to publish. Wrong if: `engine.source` reports keep arriving without the message; then add the cause word. *It changes what the code does, no stated guarantee.* Limitation item 74 says this log takes the message; it and the new item of ADV-2026-12-31-58 need correcting in the same piece. Tests in three files assert the present text (`openProject.test.ts`, `RecoveryOffer.test.tsx`, `App.reopen.test.tsx`), so it is not light-lane work.

**4. Where the words would stand**

docs/09 alone, as a short section on the session log. docs/README.md marks docs/09 as evolving, and ADR-020 records that such an addition needs no ADR. An ADR is needed only if kernel or engine messages, or the protocol, are to change. Security posture is always the human's (AI_DEVELOPMENT.md, §B) and keeps the human's typed words (AUTONOMY.md, §31). A changed guarantee takes both gates (§21a).

**5. What the owed run must answer**

Marked word: ZQXMARK. For each filter, note DuckDB's own text and what the engine passes on: the whole filter, a part, the marked word, a column's name, a file value or a path.

1. Parse: `name = 'ZQXMARK` (quote left open)
2. Parse: `name = 'ZQXMARK' AND AND id = 1`
3. Parse: as 2, with some 300 characters between mark and error (whole text or a window?)
4. Bind: `ZQXMARK = 1`
5. Bind: `id = 'ZQXMARK'`, an ordinary mistake
6. Run time: an integer product that overflows, beside `name <> 'ZQXMARK'`
7. Run time: `CAST(name AS INTEGER) = 1 OR name = 'ZQXMARK'`, straight to DuckDB, as the engine refuses that cast
8. Run time: `name <> 'ZQXMARK'`, with the file cut short after the open

What would change my view: if what the engine passes on for 6 or 8 repeats the filter, the eight stream lines must change before A2 can be written. If it never does, only paths and file values remain to weigh there, and their DuckDB text could be a second named exception. The run does not touch the three lines: I found no filter checked at an open, reopen or recover.

**6. What I did not establish**

- What DuckDB's messages quote.
- Whether a refusal reaches the global error handlers uncaught.
- Whether the free `rule` text of a refused project file can repeat a value from it.
- Whether uninstalling removes the logs, and whether deleting is safe with two windows open.
- How many bug reports ever used a log line.
- The reviewer's count of 65 lines, which I did not repeat.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
