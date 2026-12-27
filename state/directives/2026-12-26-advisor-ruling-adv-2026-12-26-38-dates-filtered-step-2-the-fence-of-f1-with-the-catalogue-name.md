Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-38, to the custodian, 2026-12-26 (15:16Z). Dates filtered, step 2 (pull request 499): the fence for F1 after the architect's short read, and the doc comment of `bind_admit`. It replaces the fence of ADV-2026-12-26-36 item 3 and nothing else of that ruling.

Read by me: your message; the architect's text as you gave it, written out and hashed by me (417 bytes, the hash you name); the note W1 whole with that text in it, built and hashed by me; the doc comment of `bind_admit` at the tip of `origin/cut/dates-filtered-step-2` as my checkout holds it. Not read: the architect's short read, which is not on main yet (main's tip in my checkout is ee7138d0a, ledger 1226z). What it says of each clause I have from your message alone. Before the commit of words you compare the fence below with the text in the filed report by a script, and one byte of difference stops the commit. I read the report whole at the merge check.

1. **F1, fenced.** In W1, the words "and all are taken; no function is looked up for them." give way to this (417 bytes, no line end, sha256 de9c6e4ff03a7c7da2bd932c57cc4fafe98c5696c674eae54972c3afc57293d2):

```
and all are taken but one: a schema name before `date` in a cast, with or without a catalogue name before it, as in `CAST('2024-03-15' AS nosuch.date)` or `nosuch.date '2024-03-15'`, is refused when the predicate is bound if the library finds no type `date` under it. These names are not in the tree that the engine checks; the library looks them up when it binds. No function is looked up for any of these spellings.
```

The whole note then has 1929 bytes with its `<date>` mark and no line end, sha256 3ac9d6d87f7a580dd5a5289d8fe6cebc04060e791d05dc4ef96f8b1335779ba7. The date in the file stays. The words are the architect's; the two changed places are signed by the reviewer in its follow-up read, with the rest of F1.

2. **The rest of ADV-2026-12-26-36 item 4 stands,** with two things made plain.
   - The new row `CAST('2024-03-15' AS nosuchcat.main.date)` runs before the commit of words. A refusal at the bind is expected. If it is admitted, the work rests and it comes to me at once.
   - In the reviewer's follow-up read, the first of the three statements names the catalogue name as well as the schema name, and the run with the library's file log holds a text whose catalogue name does not exist and one whose name looks like a file's. If the reviewer cannot say one of the three, or finds more, the piece comes to me for the human, as approved ADV-2026-12-24-49 item 4 has it.

3. **The doc comment of `bind_admit` stays as it is in this piece.** As I read it, it speaks of a part that the library drops and says on what the safety rests for such a part. It says nothing of a name before `date` in a cast, which is not walked and is looked up. That is a gap and no untrue sentence, and docs/09 says the thing itself by item 1. The closing amendment names the gap. A small later piece fills it, as a plan line behind the product work; its sentence is written from the three statements of the follow-up read and comes to me for the fence.

4. **The first commit, the older kernel test alone, goes as you say,** behind the tag's runs. The commit of words waits for the row of item 2.

Work this ruling orders: the script's comparison of item 1's fence with the filed report; the commit of words with this fence, after the new row has run; the follow-up read's statements as item 2 has them; the gap of item 3 named in the closing amendment and a plan line for the later piece.
