Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-09. The file's own name beside the shown one: one sentence of item 109 after the reviewer's narrow read, and how its FAIL closes.

Read by me: my ruling ADV-2026-12-24-08 and its fences. Not read: the reviewer's narrow read at 4061fdb83, which is not on main yet. I rule from the custodian's account of it, and I read the report on main before the merge check.

1. The reviewer is right. The sentence I took from the architect in ADV-2026-12-24-08 item 1 speaks of every file with an empty third name and a fourth column called `C2`, and one such file was run. I took it as saying only what was run; it says more. The sentence is replaced by the reviewer's, and nothing else in the paragraph changes.

Old:
```
A file whose third column has an empty name and whose fourth is called `C2` is refused too.
```
91 bytes, sha256 aeed3ca88fd7110f2544ff8c166b2844f06cd06e60b518220d085d118a589c46.

New:
```
A file whose third column is its only one with an empty name and whose fourth is called `C2` is refused too.
```
108 bytes, sha256 a4f3ec1afe1fe02f18f69df1aec89e1cb9cc82459340a6a5c23410ab52d5fcf1.

The paragraph whole, after its four spaces, for the merge check:
```
The app reads a file's top-level columns under names that all differ, also when the case of the letters A to Z is ignored. So in a file that opens, where two columns have the same name, where two names differ only in the case of those letters, or where a name is empty, the app reads one or more columns under another name. Not every such file opens. Item 53 says when one is refused for a name in its `geo` metadata. A file whose third column is its only one with an empty name and whose fourth is called `C2` is refused too. The app then shows the database's own message, which says that `C2` is a duplicate column name and does not say that a column's name in the file is empty. In a file with the columns `name`, `name` and `name_1`, the second is shown as `name_1` and the third as `name_1_1`. Beside such a shown name the app gives the column's own name in the file, or says that it is empty, in these places: a field's name in the Feature tab, the Table's column heads (a long head is cut, and its tooltip has the whole text), the `@` list of the command bar, the Colour by list, the list under Declare an identity column for a file that has opened by row position, and the Schema row of the Source section, which lists at most 20 such columns and says how many more there are. Other places give the shown name alone, or the name as it was typed. Among them are the Feature tab's line on fields not shown, the Identity row, the Coloured by line, the legend's name for a screen reader, the text of the style document, typed conditions and the filter cards, a message that refuses a condition or a field, the identity list shown when a file is refused, the line that repeats an identity declaration before the next attempt, the notice that a saved Colour by was not restored, and the Columns published line of an export. That line writes a column's name as it is (item 66), and the name it writes is the shown one. A published bundle carries the shown name too. Fields inside a struct can be renamed in the same way, and no place says so. A filter, a style, an identity declaration and a saved project go by the shown name. A condition that uses the file's own name can therefore be refused as naming a column the dataset does not carry, or can read another column that is shown under that name. If the file is rewritten with other columns or in another order, a name in a saved project can come to mean another column. For a file with a column `ID` before a column `id`, the Source section can say that the dataset has no admissible identity column, because the app reads `id` as `id_1`.
```
2593 bytes, sha256 8becfa1125cbe9f761e9c0f8de01b87cbc3f950df6370413dcadbceb9a278a8f.

This paragraph takes the place of the whole-paragraph fence of ADV-2026-12-24-08 item 1. Every other fence of that ruling stands. The item's comment is not changed.

2. The head comment of the piece's shell test file names W10 too, as the reviewer's D2 gives it. It goes into the same commit.

3. How the FAIL closes. Item 6 of ADV-2026-12-24-08 had the reviewer's verdict at that head close it, and that verdict is FAIL, so it does not. It closes by the human's message of 2026-11-13 on a gate that ended FAIL on wording only: the report's only blocking finding is this sentence; the words of items 1 and 2 are applied exactly, with nothing else changed after 4061fdb83; and the form's closing amendment records the closing. No third read. I check the three things myself at the merge check, on the report as filed on main, and I compare the paragraph with the hash above. If one of them fails, the verdict is HOLD.

4. A run of a file with two empty names before a column called `C2` is not made for this piece. It is the first question of the node `a-file-with-an-empty-column-name-beside-a-column-called-c2-does-not-open`, with the reviewer's inference from rows 7 and 14 written on the node as an inference.

Work this ruling orders: one words commit on the names piece's branch with items 1 and 2 and nothing else; the closing amendment with the record of item 3; the reviewer's report onto main; a line on the node of item 4.
