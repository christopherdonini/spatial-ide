Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-38, written 2026-12-22 at 18:48Z. The names group, piece 1, a file's own row-number column: the one ruling before its form is committed. The corrections, the strings, the protocol entry, the note for ADR-016, and what the piece refuses.

Read by me, on main at 00a94080: of the architect's joined list, its first lines, the first rows of the table of differences, part 3 whole (the six strings, the sentence for the protocol document, the note, each with its clause check), and parts 4 to 7; of the reviewer's narrow read, its first lines, what blocks, part 1, and part 5 from S-3 on with the note's table and its three remarks; the first line and the posture lines of each of the two form gates. Not read: pairs J1 to J35; the narrow read's parts 2 to 4 and its corrections N1 to N6; the two form gates beyond those lines; lead-data's form draft; the code.

1. The corrections are the thirty-five pairs of the architect's joined list with the reviewer's six, N1 to N6. The form is committed once, so corrected; no further read is needed.

2. The words. Each fence is the text between its two lines of three backticks, with no line break at its end. Names in braces are filled by the code. They are the joined list's proposals, which the narrow read found true clause by clause; S-5 has the one sentence the narrow read adds.

S-1, 180 bytes, sha256 06947fed5c12c47eb1d2e30a5b5158ec10907511e1c6b4597a419d8515879cf2:

```
the file holds a column of its own named `{own}`, and a read of `file_row_number` returns that column in place of the row position, so the file cannot be identified by row position
```

S-2, one column and several, 251 bytes, sha256 59977ae046eba4a1d350efc6712be5d590c2de7ec5552a36a61fae05070b8411:

```
the file holds `{declared}`, but that column is read under the name `{read}`, so the declared name does not read it
the file holds `{declared}`, but those columns are read under the names `{read 1}`, `{read 2}`, so the declared name does not read them
```

S-3, one column and several, 253 bytes, sha256 6c84f00345680f2b0d9d5c559cb4011234a99c9e176ad5c157e89de5a362e1ac:

```
the file holds `id`, but that column is read under the name `{read}`, so there is no column read as `id` to set aside
the file holds `id`, but those columns are read under the names `{read 1}`, `{read 2}`, so there is no column read as `id` to set aside
```

S-4, an item of its own in KNOWN-LIMITATIONS, at the next free number when the branch last takes main in, 1116 bytes, sha256 b1dd60278cf9956819d3a19c1b5c7368bf2718d166683f19c9f473c1f800686c:

```
**A file with a column of its own named `file_row_number` does not open by row position.**
Item 3 says that a single file with no `id` column opens with its features identified by their position in the file, and that a file whose own `id` column cannot serve can be opened that way by choice. A file that also has a column named `file_row_number`, in capitals or not, is an exception to both: it is refused, whatever that column holds, because the app reads the row position under that name. The app then asks you to declare an identity column. You can declare that column too, if it is of an integer type that item 3 admits and holds no negative, missing or repeated value. If the file has an `id` column that cannot serve, the app still offers to open it by row position, and then refuses that open. A project saved earlier over such a file with no declared column is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save a project again. Unsaved changes that an earlier version left over such a file, opened with no declared column, cannot be recovered.
```

S-5, the entry for the new version in the protocol document, where the literal is written in at the last main-in, 1543 bytes, sha256 a6d3c09769373bd104460ff56bf23d5b503b4092b55152fa653daf20df4f72a2:

```
### <literal> — a file's own `file_row_number` column (ADR-016, its note on such a file)

**The version's full field set: one new value and three message changes. No command, no request member, no reply member, no error code and no field.**

- **`engine.identity_unusable`'s field `identity_source` gains a third value, `session-ordinal:file_row_number`,** beside `file:id` and `mapped:<column>`. The engine had no identity from the file's own `id` and no declaration, so it would have used the row position, and it refused because the file has a column of its own named `file_row_number`, in any letter case (A to Z). `column` gives that column's name as the file spells it. On an open with `set_aside_file_id`, `candidate_columns` leaves out `id`. The value is one `describe.identity.source` already has (§1).
- **With that value the message is `refused: ` and the detail,** without the words on stable feature identity that the other causes have. With either other value the form is unchanged.
- **A declared name that the file holds, and that no column is read under,** is refused with the name its column is read under, where the message said the file has no such column.
- **`engine.identity_set_aside_refused` can state a fourth fact:** the file holds `id`, but that column is read under another name.
- **For a client.** As before, the row-position choice is offered beside `file:id` only, so it is not offered beside the new value.

§1's `open_dataset` block is brought current in place.

`protocol/data-plane/` has an empty diff.
```

The sentence for the protocol document's first section and for the doc comment of the member, 265 bytes, sha256 9f4e8783e4f149ab1de9d74e96edc6de20f667dd5d67900fc214902d679b267e:

```
Over a file with a top-level column of its own named `file_row_number`, in any ASCII letter case, the choice is refused as `engine.identity_unusable` once the file's own `id` has been refused, because a read of that name returns the column and not the row position.
```

S-6, 166 bytes, sha256 fc3bcb2a6077eae22c9fd98b9a95f44c0e2e5a1ca8eb442d18bbcad9a9cbd781:

```
Such a source with a column of its own named `file_row_number`, in any letter case, is refused by name instead, because that column takes the place of the row number.
```

3. The note for ADR-016, the joined list's text with the date written in:

The note, 1176 bytes, sha256 2964ee1a8ce9a7e401fbfdad868ee1904cde290fa5562a03db92953902f8e053:

```
## Note 2026-12-22: a file with a `file_row_number` column of its own

*The advisor's words under the human's delegation of 2026-11-13, not the human's. Nothing above this heading is changed.*

Amendment 1, item 1 identifies a feature of a single file with no admissible identity and no declaration by its physical row position, read under the name `file_row_number`. When such a file has a column of its own with that name, in any letter case (A to Z), a read of the name returns that column and not the position, and DuckDB's own row-number option refuses such a file. So the session tier does not serve it. The open is refused, whatever the column's type or values. The user can declare a column of the file as its identity, that column included, if it passes the checks every declared column passes.

The same holds for an open that sets aside the file's own `id` (Amendment 3): once the checks of its Decision 2 have refused the `id`, the open is refused for this reason too. The refusal carries the candidate list of the Note 2026-11-26, less the column set aside when that choice was made. A file whose own `id` serves, or whose declared column passes, opens as before.
```

   - It is mine to rule. The human's message of 2026-11-13, item 2, makes a ruling of the advisor stand as theirs on everything in the project except its item 4, which lists neither ADR notes nor which files the app opens. That answers the reviewer's question.
   - It is appended in the piece's own pull request. Both build gates check each clause, and each string of item 2, against the code. A clause found untrue comes back to me before the merge.
   - The phrase the narrow read calls loose stays: it is not untrue, and the second paragraph covers the open that sets the id aside.

4. The new protocol literal is needed, by both gates. The form names no number: it is taken at the last main-in, as ADV-2026-12-22-29 item 2 has it.

5. What the piece refuses, as my known choice. After it, a file that would open by row position and holds a column of its own named as the engine's row-number column is refused, whatever the column holds. A project saved earlier over such a file with no declared column is refused when it is opened, and unsaved changes an earlier build left over such a file cannot be recovered. Both gates hold that right: those sessions were bound to ids that were not the row position. The user opens the file itself and declares a column. S-4 says all of it; the day's entry names it to the human.

6. KNOWN-LIMITATIONS item 3: its sentences that S-4 follows are the human's wording and are not touched; S-4 contradicts none of them, by the narrow read.

7. The smaller points: the limit the joined list calls L9 joins the node on the offer of ADV-2026-12-22-29 item 4. No item for the fault as it stands is written now; if the piece is not on main when 2026-12-29 begins, tell me and I rule one. This piece is built before P-A.

8. Posture: both form gates say in so many words that the piece changes nothing of the three posture matters, with the third value in view. I rule so for the form; the build gates say it again of the code.

9. Nothing of this goes to the release branch without the human's word on the draft ADV-2026-12-22-19.

Work this ruling orders: the form's one commit; the worker.
