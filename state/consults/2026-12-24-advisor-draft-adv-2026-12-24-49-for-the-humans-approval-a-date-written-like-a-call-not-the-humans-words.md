# The advisor's draft ADV-2026-12-24-49, for the human's approval, not the human's words and not in force: a date in a filter, in every spelling the library reads as the one construct

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session. Until then the form of the dates filtered stays as it is and nothing of that step is built. One word of the file as received, the human's first name on its first line, is masked here to `<user>`, the only change of a word (the file as received: 3442 bytes, sha256 633b58a2032185c52d87409fac0162a61da7c68eb3fea7882d4cf2895314a59b).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-24. On a date in a filter, after the first runs of the piece. The advisor drafted this; it is mine once I approve it. It adds to item 3 of my approval ADV-2026-12-24-25 and changes how one sentence of it is read.

What was found, as the advisor read it in the architect's and the reviewer's reads filed on main:

- In item 3 I approved one way to write a date in a filter, `DATE '2024-03-15'`, with two other spellings that the database library reads as the same thing, and I said that every function stays refused.
- The library reads more spellings as that same thing: `date('2024-03-15')`, which looks like a function call; the same with a schema name before it; and `TREAT('2024-03-15' AS DATE)`. What the app's check gets from the library is the same for all of them in every field, so the check cannot tell them apart. No function is looked up or run for them: the library turns the text into the approved cast while it reads it.
- Only a second reader of the filter's text, beside the library's own, could refuse these spellings. ADR-021 admits no second SQL grammar, and the reviewer names the texts such a reader would misjudge.
- In the spelling written like a call, the library drops some parts without a word: a schema name before `date`, whether it exists or not, and clauses written inside or after the call, such as `ORDER BY` or `FILTER (WHERE …)`. A filter `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` would run as `d >= date('2024-03-15')`, and the user is not told. In the reviewer's run a file named in a dropped part was never opened, and unknown functions, columns and tables in one were never looked up.
- Both reads say that nothing more becomes reachable than with `DATE '2024-03-15'`. The reviewer gives three conditions for that: the first stage of the filter's check stays in front, the bundled version of the library, and the parser's options as they are. It says this is not proof over all texts; it rests on the library's source and on about 106 texts that were run.
- On docs/09 the two differ. The reviewer: nothing changes in what a filter can reach. The architect: the reach does not change, but the stated rule does, because "every function call is refused" stays true of what the library reads and is no longer true of how a text is spelled.

1. A filter takes a date in every spelling that the library reads as the one construct of item 3: the three I named, the same with a schema name before `date`, the spelling written like a call, and `TREAT`. The date itself is still held to item 3: four digits, two and two, a year from 0001 to 9999 and a day that exists.

2. The sentence of item 3 "Every other cast, every function, and plain text beside a date stay refused." holds for what the library reads, not for how the text is spelled. docs/09, ADR-021 and section 7.4 of SKP-V0 say that plainly and name the spellings, in words the advisor rules from the gates.

3. `KNOWN-LIMITATIONS.md` says that parts written inside or after a date written like a call are ignored without a message, with an example, in the advisor's words.

4. The piece's tests hold a text of each kind named here, the dropped parts among them, so that a library which reads one of them differently fails a test. A change to any of the three conditions comes back to me, and so does any text a gate finds that reaches more.

5. The rest of ADV-2026-12-24-25 stands.
