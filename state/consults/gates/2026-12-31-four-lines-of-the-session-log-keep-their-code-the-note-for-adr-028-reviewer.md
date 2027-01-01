THE NOTE FOR ADR-028: the note holds word for word; no clause fails, and no other place of the ADR needs the like.
REPORT PATH: state/consults/gates/2026-12-31-four-lines-of-the-session-log-keep-their-code-the-note-for-adr-028-reviewer.md

I read the ruling (its size and hash are as you gave them), the ADR and the code at main @ 4e7c3a5a306d6f63b54af3e034fb39d4d05382d1. I ran no build, test or app. Clauses about the log after the piece are judged on what the form says will be built, since no code of it exists yet.

## 1. The clauses

ADR lines are in `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`. Code is in `frontends/shell/src/residency/candidateArmSession.ts` unless another file is named.

| Clause | Result | Place |
|---|---|---|
| The date, the ruling and the delegation | True | ADV-2026-12-31-73, item 2 |
| "Under "What it narrows" the note added on 2026-12-28" | True. The date and the heading are right. | Line 676 opens with "Added on 2026-12-28", the only such date in the file. The bold "What it narrows." is at line 682. The note of 2026-12-27 has the same bold words at line 654, so the date is needed, and it is given. |
| "says of this statement" | True and clear enough (see below) | Line 682 |
| The quoted words | Byte for byte the ADR's, with the full stop. They stand once in the file, by script. | Line 682 |
| The name of the piece | True. It is the form's title, without its capital and without "full preregistration". | Title line of the form |
| "that no longer holds as written" | True (see below) | `issueUnplacedRows` |
| "the session log has a message" | True. A stream that starts and then fails is written with its kind of end and its detail. This does not change. | `onTerminal` in `issueUnplacedRows` |
| "a code with no message" | True after the piece, for a typed refusal | The catch in `issueUnplacedRows`, through `refusalForLog` |
| "or only the word `unknown`" | True after the piece, when `viewportQuery` or `dataPlaneAttach` fails with no typed refusal | The same catch |

**"This statement".** The new note stands under the ADR's last heading, on rows whose stored box cannot place them. The first paragraph there says what the statement is: one that reads such rows of the whole file. The note of 2026-12-28 uses "this statement" in the same way, in the paragraph just above. A reader who sees only the new paragraph has to go up to the heading, as with the note before it.

**"No longer holds as written", for each way in:**
- **A stream that fails:** the old sentence still holds. Its message is in the session log.
- **A typed refusal:** it no longer holds. The log has the code, and the Console's row for the request has the message.
- **A failure that is no typed refusal:** it no longer holds. The log has no cause.

The old sentence speaks of every failure of the statement, so as a general sentence it fails. "As written" is the right measure.

**Failures that end the session.** The note says "where this statement fails" with no exception, and it holds here too:
- **A refusal for a changed source:** the log gets the code through the helper. The session-ended line, which this piece does not change, also writes the message.
- **A stream that ends for that reason:** the session-ended line has its message.

**Item 127.** The three cases are the same three, in the same words. The case that both leave out, a stream that ends as completed without its count, is the one that the ruling does not record.

## 2. Other places of ADR-028

None stays untrue because of this piece. I searched the whole file for the session log and for "cause".

| Place | Finding |
|---|---|
| Line 632, note of 2026-12-25: the cause of a tile refused before its stream starts "is told only in the session log" | No note is owed. `logMintRefused` writes a code and fields today, never the message, and `unknown {}` for any other failure. After the piece the code stays, and so do the fields on the list. What goes is a field such as the name of a refused column. The code is what the line told of the cause, and it is still told. |
| Line 632: a later failure with a code already told, and a first look that failed after a newer one | Both speak of a stream that failed. Those lines do not change. |
| Line 628, note of 2026-12-24 on a failed first look, and line 644, which repeats it | They speak of a first look that fails. Its lines do not change. |
| Lines 367, 438 and 446 | The log as evidence of trials. Not touched. |

The "only" in line 632 is not exact today: the Console also shows a typed refusal of a tile. That is older than this piece and is not made worse by it.

## 3. The place and the form

The end of the file is right, for two reasons:
- The last heading there is the one that the note belongs to.
- The paragraph it corrects is the last one in the file.

The form is that of the note of 2026-12-28: no heading of its own, a bold "Added on" with the date, then the ruling in round brackets. The one before it is followed by a blank line and separate paragraphs. This one goes on in the same paragraph, which suits its length.

The file ends with one line feed and has no carriage return. So the worker appends one blank line, then the paragraph on one line, then one line feed. The ADR's status line does not change, so its row in `docs/README.md` stays as it is.

## 4. OLD and NEW

None. The note holds word for word.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
