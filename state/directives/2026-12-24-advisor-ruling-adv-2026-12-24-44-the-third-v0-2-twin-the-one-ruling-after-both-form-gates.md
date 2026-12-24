Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-44. The third twin on `release/v0.2`, a file's own `file_row_number` column is refused at the open: the one ruling after both form gates. The form may be committed with it. The branch is cut only after the second twin has merged.

Read by me, on main at 588832631382dbd18440021b4c3a351e96af877d: the form's draft in its section 2.4 to 2.6; the architect's form gate in what blocks, its topics and its pairs A2, A5, A6 and A10 with its notes for the advisor; the reviewer's form gate in what blocks, its topics 7 to 9, its pairs R1, R3 and R4 and its notes for the advisor; item 3 and the README's line as `release/v0.2` holds them; ADR-016's note of 2026-12-22 on main. Not read: the form's other sections; the other pairs one by one, which I take on the custodian's account, with its comparison of the two trees for row D10.

Both gates ended PASS WITH NOTES, with words alone blocking. Both say the design, the tests, the runs and the file list stand, and posture (a), (b) and (c): changes nothing.

1. v0.2.0 is not tagged, and by the human's approval of ADV-2026-12-23-37 it takes this twin before its tag. Every text of the twin is written for a v0.2.0 that refuses such a file. I know of no build of v0.2.0 that was handed to a user; the human's own sitting was on a build of the branch. If the human tags without this twin, these words are not on the branch, and nothing of them is owed.

2. The pairs. All ten of the architect and all fourteen of the reviewer are taken, except as items 3 to 6 say. A8 stands for row D10, and the count under the table is thirteen, as A9 has it.

3. Item 106, at the first shared place: the architect's A2, with one sentence of mine in place of its sentence on a saved project, because the cause named there leaves out a data file that was replaced:

```
A project that was saved with no declared column, and whose file has such a column, is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save a project in another folder.
```

A2's next sentence, on the filter, the style and the view, follows it. Each build gate signs each clause. I fence the item after the build gates.

4. The clause row on v0.2.0: A4, with the reviewer's fact that v0.1.0 refused a file with no `id` and no declared column. Item 3's sentence: the architect's A5. The paragraph it joins is my wording, by the docs piece of ADV-2026-12-17-52.

5. The README is not changed and does not join the twin: A6, not R4, and so R6 and R7 fall. The line is a general one, the page sends the reader to the limitations, and item 3 there now names the exception.

6. The two bullets of the pull request's body: A7.

7. The eight questions. Yes to each as both gates answer: the literal stays `skp/0.14`; S-2 is not carried, and the body says so; ADR-016's note lands cut down; item 106 keeps its number and place; QUICKSTART takes its exception; the app is run on both sides, one launch a side; the base is named by an amendment after the second twin has merged; the merge waits for the result of the macOS job, as item 3 of the human's approval of ADV-2026-12-22-16 has it.

8. ADR-016's note. Main's heading, main's first paragraph and the last sentence of main's second paragraph, byte for byte, and main's italic line with one sentence added before its closing mark. By my script this equals the text the architect gives in its topic 3. 1021 bytes, sha256 51a1e7cfebbfebd59eda7d344807d9ddee5db21780bfad2c1703fc821a867666:

```
## Note 2026-12-22: a file with a `file_row_number` column of its own

*The advisor's words under the human's delegation of 2026-11-13, not the human's. Nothing above this heading is changed. This is the note of that date on `main` without what it says of Amendment 3 and of the Note 2026-11-26, which this branch does not have.*

Amendment 1, item 1 identifies a feature of a single file with no admissible identity and no declaration by its physical row position, read under the name `file_row_number`. When such a file has a column of its own with that name, in any letter case (A to Z), a read of the name returns that column and not the position, and DuckDB's own row-number option refuses such a file. So the session tier does not serve it. The open is refused, whatever the column's type or values. The user can declare a column of the file as its identity, that column included, if it passes the checks every declared column passes.

A file whose own `id` serves, or whose declared column passes, opens as before.
```

It is appended after the Note 2026-11-09 as its own commit. Both build gates sign its clauses on the branch.

9. A dated note in the branch's SKP-V0, with no literal change: yes. The form carries the architect's words as its proposal, and its sections 2.2a, 2.6, 7 and 8 gain the one file. I fence the note after the build gates.

10. When `release/v0.2` is merged into main after the tag, main's note and main's item 106 stand alone.

Work this ruling orders: the form brought up to date and committed; after the second twin has merged, the amendment that names the base, the branch and the build.
