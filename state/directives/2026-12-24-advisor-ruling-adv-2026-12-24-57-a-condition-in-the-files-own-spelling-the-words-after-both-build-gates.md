Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-57. A condition in the file's own spelling: the words after both build gates, and how the architect's FAIL is closed.

Read by me, on main at b49a7190c156639d8c9bb87f88d59e656c9a50a0: the first lines, the findings and the list for the advisor of each build gate, and the reviewer's paragraph on row AM2; item 109 at the branch's head 48bd432e2352d6e8f971f54ca081f52ad7e10bfd; item 3 of my ruling ADV-2026-12-24-13. Not read: the other sections of both gates; the code; the reviewer's addendum on its own mutation runs, which is not on main yet.

The architect's build gate ended FAIL and the reviewer's PASS WITH NOTES. Both block on words alone and on the same sentence, which is mine, of ADV-2026-12-24-13 item 3 (c). Both find the code clean and no condition answered otherwise than on the base, and both say posture (a), (b) and (c): unchanged.

1. The sentence was untrue, and the miss is mine. Where a column is shown as `id` and another column is declared as the identity, or the file is opened by row position, a condition on `id` is refused as ambiguous, and a message speaks. The piece's own test shows it.

2. Item 109's paragraph takes the architect's end, with the sentence on an empty name in it, since run R1 shows that an empty quoted name does not parse.

   Old: If another column is shown under that name, the name is taken as that column's and no message says so.
   New: If another column is shown under that name, the name is taken as that column's and no message says so, except in one case. If a column is shown as `id`, and another column was declared as the identity or the file was opened by row position, a condition that names `id` and has no other fault is refused as ambiguous. A column whose name in the file is empty cannot be named by that name in a condition.

   The paragraph whole after it, after its four spaces, is 3294 bytes, sha256 c05a69f4d356845c3c07497dc71d06e764fdfec75a7d5c4bbbc385a5e3ec744d; before it, 2994 bytes, the fence of ADV-2026-12-24-13:

```
The app reads a file's top-level columns under names that all differ, also when the case of the letters A to Z is ignored. So in a file that opens, where two columns have the same name, where two names differ only in the case of those letters, or where a name is empty, the app reads one or more columns under another name. Not every such file opens. Item 53 says when one is refused for a name in its `geo` metadata. A file whose third column is its only one with an empty name and whose fourth is called `C2` is refused too. The app then shows the database's own message, which says that `C2` is a duplicate column name and does not say that a column's name in the file is empty. In a file with the columns `name`, `name` and `name_1`, the second is shown as `name_1` and the third as `name_1_1`. Beside such a shown name the app gives the column's own name in the file, or says that it is empty, in these places: a field's name in the Feature tab, the Table's column heads (a long head is cut, and its tooltip has the whole text), the `@` list of the command bar, the Colour by list, the list under Declare an identity column for a file that has opened by row position, and the Schema row of the Source section, which lists at most 20 such columns and says how many more there are. The message that refuses a condition because it uses the file's own name also gives both names, for at most three columns, and says how many more there are. Other places give the shown name alone, or the name as it was typed. Among them are the Feature tab's line on fields not shown, the Identity row, the Coloured by line, the legend's name for a screen reader, the text of the style document, typed conditions and the filter cards, a message that refuses a condition for any other reason, a message that refuses a field, the identity list shown when a file is refused, the line that repeats an identity declaration before the next attempt, the notice that a saved Colour by was not restored, and the Columns published line of an export. That line writes a column's name as it is (item 66), and the name it writes is the shown one. A published bundle carries the shown name too. Fields inside a struct can be renamed in the same way, and no place says so. A filter, a style, an identity declaration and a saved project go by the shown name. A condition that uses the file's own name can therefore be refused, or can read another column that is shown under that name. If no column is shown under that name and the condition has no other fault, the refusal says under which name or names the app reads the column. If another column is shown under that name, the name is taken as that column's and no message says so, except in one case. If a column is shown as `id`, and another column was declared as the identity or the file was opened by row position, a condition that names `id` and has no other fault is refused as ambiguous. A column whose name in the file is empty cannot be named by that name in a condition. If the file is rewritten with other columns or in another order, a name in a saved project can come to mean another column. For a file with a column `ID` before a column `id`, the Source section can say that the dataset has no admissible identity column, because the app reads `id` as `id_1`.
```

   The reviewer's shorter sentence is not taken; the architect's has a row of its table for each clause.

3. The brackets in the engine's README after the new pin: the reviewer's words.

```
(a condition by the file's own name for a column read under another is refused with the name it is read under, where no column is shown under that name)
```

4. The walkthrough's Part AM. The opening is the architect's, with one clause of mine on who wrote AM2:

```
This Part is two rows, with a blank result log: AM1, of `governance/forms/engine/THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md` §3 and §4 (End to end), and AM2, of `governance/forms/engine/A-CONDITION-IN-THE-FILES-OWN-SPELLING-FULL-PREREGISTRATION.md` §9. **No duration appears in the rows or their expected outcomes** (`docs/08_Testing.md`; ADR-018). AM1 is the worker's wording, for the custodian, and not the human's or the advisor's; AM2 was drafted by a worker, written anew by the reviewer at its build gate and fenced by the advisor, and is not the human's. This Part is run on Windows.
```

   The first sentence of "Before AM1" and the two lines of the result log: the architect's words, as its finding D1 gives them. Row AM2 whole is the reviewer's, 885 bytes, sha256 8e131b12eb40846ceb4ff73307a804d660914c04bb10dd1483233406273bc96d:

```
| AM2 | Open `names-seam.parquet` again (AM1 ends with `names-long.parquet` open). In the Inspector's Layer tab, in the Filter section, type the condition `CELL = 1` into the filter panel and click **Apply**. Read the refusal: its code and its message. | A refusal region appears below the filter's controls. It shows the code `skp.filter_unknown_column`, the message (verbatim) `` refused: the file holds `CELL`, but that column is read under the name `CELL_1`, so a condition that names `CELL` does not read it ``, and the field `column` with `CELL`. **Watch:** the message names the column the file holds, `CELL`, and the name the app reads it under, `CELL_1`, and no other name. **The finding:** the message of a column that does not exist, `` refused: `CELL` is not a column this dataset carries ``, in its place, or any other name in the message; record what you saw, and stop. |
```

5. The README's "Last verified at" stamp: the architect's words, as its finding D3 gives them. The recorded comment on M5 and M7: the architect's bracket, which names the tests of each.

6. The dated note for SKP-V0 stands as ruled, true in every clause by both gates. Its place is the end of section 7.5, after the note of 2026-11-05 and before section 7.6.

7. The tests' row at 309 against 300 is class 8. The closing amendment records it as the architect's D5 says, with the figure taken after the last words.

8. The reviewer's own seven mutation runs were made after its gate, by the custodian's account, 7 of 7 red as the form names. I read the addendum on main before the merge check. No further repeat is ordered.

9. How the FAIL is closed. The human's message of 2026-11-13 lets a FAIL on wording alone count as closed without a re-gate when the ruled words are applied exactly and nothing else has changed after the gated head. Here more changes after that head: the other words of this ruling, and main taken in. So I do not use that way. The architect reads the last-words commit narrowly, by reading alone, at the head after main is in: item 109's paragraph clause by clause, the Part's opening and row AM2, the README's brackets, and that nothing else of the range changed but what this ruling names and what main brought. Its verdict there closes its FAIL or does not. The reviewer's blocking findings are closed by items 2 and 3, as its report has it.

10. The last-words worker starts after pull request 481 has merged, as the custodian plans.

Work this ruling orders: the last-words commit with items 2 to 7; the architect's narrow read of item 9; the closing amendment.
