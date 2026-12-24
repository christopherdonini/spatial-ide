Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-08. The file's own name beside the shown one: the limitation's clause after both build gates, one more test, and the node.

Read by me, on main at c0d225355b510f68ff90ab6f2e5fdac378f2a713: of the architect's build gate the verdict, sections 6 to 11, the findings, the corrected words and its part to the advisor; of the reviewer's build gate the verdict, checks 1, 4, 8 and 9, the findings and its part to the advisor. On the piece's branch at f764e991d5f0b57b1b9d76547162db90453a6bc6: item 109 and item 53 of the limitations file. Not read: the diff, the worker's reports, the reviewer's runs and scripts.

The architect ended PASS WITH NOTES and the reviewer FAIL, on the same one clause of item 109 and on nothing else. Each says of posture (a), (b) and (c) that the piece changes nothing.

1. Item 109. One sentence of the paragraph is replaced by five, and nothing else in the paragraph changes. The first two of the five are the reviewer's, the last two the architect's with the one word "too" added by me, and the sentence on item 53 between them is mine: I read item 53's title for it. I take the architect's two sentences over the reviewer's general one because they say only what was run. Each clause has its row in one of the two gates' tables but mine, which the reviewer reads in item 6.

Old, the sentence as the branch has it:
```
So where two columns have the same name, where two names differ only in the case of those letters, or where a name is empty, the app reads one or more columns under another name.
```
178 bytes, sha256 36d02a9e8f19d231cd9898cd54876f2d2f231332a83cfe7d9e826f9b96ffcaf6.

New, in its place:
```
So in a file that opens, where two columns have the same name, where two names differ only in the case of those letters, or where a name is empty, the app reads one or more columns under another name. Not every such file opens. Item 53 says when one is refused for a name in its `geo` metadata. A file whose third column has an empty name and whose fourth is called `C2` is refused too. The app then shows the database's own message, which says that `C2` is a duplicate column name and does not say that a column's name in the file is empty.
```
541 bytes, sha256 f555e04640608e347ce8fe76c6c4c3762839a12d957d8e10766687a99fc5f114.

The paragraph whole, after its four spaces, for the merge check:
```
The app reads a file's top-level columns under names that all differ, also when the case of the letters A to Z is ignored. So in a file that opens, where two columns have the same name, where two names differ only in the case of those letters, or where a name is empty, the app reads one or more columns under another name. Not every such file opens. Item 53 says when one is refused for a name in its `geo` metadata. A file whose third column has an empty name and whose fourth is called `C2` is refused too. The app then shows the database's own message, which says that `C2` is a duplicate column name and does not say that a column's name in the file is empty. In a file with the columns `name`, `name` and `name_1`, the second is shown as `name_1` and the third as `name_1_1`. Beside such a shown name the app gives the column's own name in the file, or says that it is empty, in these places: a field's name in the Feature tab, the Table's column heads (a long head is cut, and its tooltip has the whole text), the `@` list of the command bar, the Colour by list, the list under Declare an identity column for a file that has opened by row position, and the Schema row of the Source section, which lists at most 20 such columns and says how many more there are. Other places give the shown name alone, or the name as it was typed. Among them are the Feature tab's line on fields not shown, the Identity row, the Coloured by line, the legend's name for a screen reader, the text of the style document, typed conditions and the filter cards, a message that refuses a condition or a field, the identity list shown when a file is refused, the line that repeats an identity declaration before the next attempt, the notice that a saved Colour by was not restored, and the Columns published line of an export. That line writes a column's name as it is (item 66), and the name it writes is the shown one. A published bundle carries the shown name too. Fields inside a struct can be renamed in the same way, and no place says so. A filter, a style, an identity declaration and a saved project go by the shown name. A condition that uses the file's own name can therefore be refused as naming a column the dataset does not carry, or can read another column that is shown under that name. If the file is rewritten with other columns or in another order, a name in a saved project can come to mean another column. For a file with a column `ID` before a column `id`, the Source section can say that the dataset has no admissible identity column, because the app reads `id` as `id_1`.
```
2576 bytes, sha256 e69a1ac67d5a580bb4bd854fdb0525e452b809c485fba4c39af6633f13b242d3.

2. The item's comment, its end. The added sentences after mine are the architect's.

Old:
```
Item 53 is not edited. -->
```
26 bytes, sha256 5fc21b9c38c9af4bc2a1b389302b5c10e72dee062ff68f69fc0da17c1126f735.

New:
```
Item 53 is not edited. The sentences on a file that does not open were ruled in ADV-2026-12-24-08. The refusal of the file with an empty third name and a fourth column called `C2` was seen in a run of the engine (engine/tests/name_in_file.rs, row 7); that the app shows its message whole was read in the code, and the app was not run on such a file. Another place than the third, and an own name that differs from the given one only in case, were not run. -->
```
459 bytes, sha256 a4e9c3dd7e60e78d71554121136d4f3ece21b42ac478dd78b8e36edbd632a913.

3. The project's own words, in the same commit, as the gates give them: the architect's W-2, W-3 and W-4, and the reviewer's D4. On W-3 I take the architect's, the narrower claim. For the merge check:

W-2:
```
and the `describe` reply has no row here (only `describe` requests have), so no row is added.
```
93 bytes, sha256 397cdeef15a108e3a61c8db0abdc5ee3ac646e6e104c2f833f1d6d09b62dd6df.

W-3:
```
is new, and its `schema` is what the host answers for a file with renamed columns; its other blocks are copied from `v0-describe-response.json`.
```
144 bytes, sha256 9f3a0694b844a437330baffdf94362a88e71ec19430689a9f2e45eb41a5cb6e8.

W-4:
```
In the second file the second long name is the long name with `_1` after it, and the text in brackets beside it gives the long name. In the Feature tab the text in brackets wraps; the shown name before it has no place to break and can run past its column, as a long name did before this Part. In the Table's head the whole is cut.
```
330 bytes, sha256 c44c40dfca1e0737e641eb3aab9c5cc26dc0e902e3cfcb7abe0b90b0fa7734d4.

D4 has no fence: in the six sentences of SKP-V0.md that the reviewer names, the compared literal becomes `skp/0.20` and each closing list of section 8 entries gains it, by script, as the earlier literal rounds did.

4. The two questions of ADV-2026-12-24-03. Both gates say that `write_names_seam_file` is compiled into no shipped binary and that item 10 of section 8 is clear on that ground. Taken. Both say what the user is shown for the file of row 7: the code `engine.source` and the database's text, by reading; the app was not run on such a file.

5. The node `a-file-with-an-empty-column-name-beside-a-column-called-c2-does-not-open`: graded S3. The open is refused and nothing wrong is shown as right; the message is the database's own, it misleads about the cause, and no guidance follows it; the shape of file is rare. It is placed in class (b), behind the pieces now in work. Its repair is a refusal that names the empty name, and whether such a file should open at all is that piece's first question.

6. One more test, the reviewer's S1: yes. Opening the seam file and then a file with nothing renamed shows no note in the Feature tab or in the Table's heads. It comes in a commit of its own, with one mutation seen red, a lookup that is not refreshed at the second open. Its lines go into the class 8 line. The reviewer then reads narrowly, at that head, and gives a verdict there: every clause of item 1's New, the sentence on item 53 among them; the comment of item 2; the words of item 3; the test and its mutation; and that nothing else changed since f764e991d. That verdict closes its FAIL. The architect is not asked again: no product line changes after the head it read.

7. S2, a clippy run over the kernel's tests: not ordered. No check of the form and no workflow asks for it, and the clippy piece waits for the tag. S3 and the nit are left; the closing amendment names S3.

8. The closing amendment follows the words commit, with what F5 and D1 to D3 list.

9. The trap at the covering fix's main-in, the architect's topic 10, is taken as written: a clean merge of two equal literal lines is no proof. ADV-2026-12-23-40 stands: at its main-in that branch takes the next literal free on main, in every place and in one commit, and P-B's build gates read the literal in every place.

Work this ruling orders: one test commit and one words commit on the names piece's branch, the test run under a hold with its mutation; the reviewer's narrow read with a verdict at that head; the closing amendment; the node of item 5 graded S3 in the plan.
