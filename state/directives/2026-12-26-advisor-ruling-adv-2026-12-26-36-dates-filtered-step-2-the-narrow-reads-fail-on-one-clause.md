Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-36. Dates filtered, step 2, pull request 499: the narrow read at 8ba8e8ed36ac6aa33710e97a730097d3139a5b29 ended FAIL on one clause of words. The five pairs, how the FAIL closes, and one thing more for security posture.

Read by me: the custodian's message with the five pairs; the rows of the test of spellings in `engine/tests/date_filter.rs` at the branch's tip that hold a schema name before `date`. Those rows say: `CAST('2024-03-15' AS main.date)`, `main.date '2024-03-15'` and `CAST('2024-03-15' AS memory.main.date)` are admitted; `CAST('2024-03-15' AS nosuch.date)`, `nosuch.date '2024-03-15'` and `CAST('2024-03-15' AS pg_catalog.date)` are refused by the binder. Not read: the reviewer's report of the narrow read, which was not on main when I ruled. I hashed F1's text myself: the whole note with it has the bytes and the hash the reviewer gives.

1. How the FAIL closes. Not under section 31. Commits of tests follow the head that was read, and docs/09 is the document of security posture. The FAIL closes by the reviewer's own later verdict: the follow-up read that ADV-2026-12-26-35 orders takes in every commit after 8ba8e8ed3 and ends with a verdict; it says of each of F1 to F5 that it is closed, and of posture (a), (b) and (c) in so many words.

2. Because I have not read the report: before the commit of words the custodian compares by script each OLD and NEW of this ruling with the report as filed on main. A difference of one byte stops the commit and comes to me. I read the report whole at the merge check.

3. F1 is taken. In W1 of ADV-2026-12-26-31, the words "and all are taken; no function is looked up for them." give way to this text, 375 bytes, sha256 47113f2bd3a1112b42158f1762b4346ce546a556d7ead3ceff27608a2cb75de7:

```
and all are taken but one: a schema name before `date` in a cast, as in `CAST('2024-03-15' AS nosuch.date)` or `nosuch.date '2024-03-15'`, is refused when the predicate is bound if the library finds no type `date` under it. That schema name is not in the tree that the engine checks; the library looks it up when it binds. No function is looked up for any of these spellings.
```

The whole note then has 1887 bytes with its mark of the date as written in that ruling, sha256 a89c52ad476db64b921a139174513985d1523df71f107df491a427c87f45a9c6. The date in the file stays the one that is there.

4. One thing more, before the commit of words, because the new text says that the library looks up a name which the engine's check does not see.
   - The architect reads the four clauses of item 3 against the branch and signs each or gives other words, in a short read. A clause not signed comes to me before the commit.
   - The test of spellings gains one row: a cast with a catalogue name that does not exist before a schema and `date`, as in `CAST('2024-03-15' AS nosuchcat.main.date)`. A refusal by the binder is expected. If the text is admitted, the work on this pull request rests and it comes to me at once, with what the library did with the name.
   - The reviewer's follow-up read says three things in so many words, by reading and, for the last, by a run with the library's own log of files as its build gate used it: what the library looks up for a schema or catalogue name before `date` in a cast, at this version and with these options; that an admitted text with such a name reaches no type but the library's own date, and no function, file, table or setting more; and that no file is opened or attached for such a name, also where the name looks like a file's.
   - If the reviewer cannot say one of the three, or finds that such a name reaches more, the piece comes to me for the human, by the human's approved ADV-2026-12-24-49, item 4.

5. F2 is taken: the row `"-949-07-11",` in the first test's list, after the row the custodian names, with the reviewer's mutation N2 as its recorded mutation, named in a dated amendment of the form before the commit. The row has not been run. If the text is admitted, that is stop 1 of the form: the work ends, nothing is repaired, and it comes to me for the human.

6. F3 is taken as given.

7. F5 is taken as given, both places.

8. F4 goes with the last commit, after the app run R3, on the line that holds the sentence on that run; both come to me for the fence, as item 7 of ADV-2026-12-26-31 has it.

9. The order. One worker, two commits: first the kernel's test of ADV-2026-12-26-35 alone; then F1, F2, F3 and F5 with the row of item 4. Then the reviewer's follow-up read of both. Then R3. Then the last commit.

Work this ruling orders: the comparison of item 2; the architect's short read and the row of item 4; the amendment of item 5; the two commits; the follow-up read with the three statements of item 4; R3; the last commit after my fence.
