Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-13. A condition in the file's own spelling: my one ruling on its two form gates.

Read by me, on main at bc570c408093884641ce6a2ace77aaa13efa44df: the custodian's joined list, whole; the architect's form gate, whole; the reviewer's form gate, whole; the draft form inside lead-data's paper, whole. On the names piece's branch at 1dfeebb983e1173e5ef73c382e17d914264bb939, which main now holds by the merge of pull request 476: item 109 of the limitations file and row AM1 of the walkthrough. Not read: the code the form names, the reviewer's scripts, the form with the pairs applied.

Both gates ended PASS WITH NOTES. Each says of posture (a), (b) and (c), in so many words, that the piece changes nothing. Today's words of this refusal are the project's, not the human's, and they stay byte for byte wherever the file does not hold the typed name; no string the human has sat changes.

1. The pairs. The architect's eight and the reviewer's eleven are taken, with the joined total J1 as changed by item 5 below. The three blocking findings of the reviewer are closed by its pairs; no second gate is asked.

2. The strings F-1 to F-3, as drafted. Both gates found every clause true and neither proposes a change. No advice is added and the sentence does not say who reads the column: the engine's messages state engine facts. The three lines between the two lines of three backticks below, F-1 to F-3 in that order, with the two line breaks between them:

```
refused: the file holds `<typed>`, but that column is read under the name `<shown>`, so a condition that names `<typed>` does not read it
refused: the file holds `<typed>`, but those columns are read under the names `<shown>`, `<shown>`, so a condition that names `<typed>` does not read them
, and <m> more
```
307 bytes, sha256 f64296b97877a02268c7f6888dfed551f352ddf109f660f9ecc3fca721c78a72.

The words in angle brackets are filled by the code. In F-2 the shown names are parted by a comma and a space, at most three of them, and F-3 follows the third only where there are more.

3. Item 109, three places, as the architect counts them. The words below go into the piece's own pull request. Both build gates say of every clause true or not, and a clause found untrue comes back to me before the merge.

(a) After the list of the places that give both names. The added sentence is the architect's.

Old:
```
which lists at most 20 such columns and says how many more there are.
```
69 bytes, sha256 c2f2d92959e0548c9979402b4c922134dbac18f0da245a8cd56975152b4d8210.

New:
```
which lists at most 20 such columns and says how many more there are. The message that refuses a condition because it uses the file's own name also gives both names, for at most three columns, and says how many more there are.
```
226 bytes, sha256 7271f5ccc7c622ce167ff5ca3e1ec35a3d1c7d8da1f617c4394c6d6f12943644.

(b) In the list of places that give one name alone. The architect's words.

Old:
```
a message that refuses a condition or a field
```
45 bytes, sha256 ca6492fcf3c020d3e4f01e18373fec5e7c0e8671bcdc9549d839577d150ee4a5.

New:
```
a message that refuses a condition for any other reason, a message that refuses a field
```
87 bytes, sha256 81399f2b242da224aebd5507a7acf44d3bccac33efa7674bcc75e38f179bc3c7.

(c) The sentence on a condition. The first two sentences of the New are the reviewer's, each with its row in the reviewer's table. The third is mine. The reviewer's third said that the condition "is taken", which is not so of a condition that has another fault; mine says only what the exact find of the name does, and that no message speaks of it. The reviewer's sentence on the count is left out, since (a) holds it.

Old:
```
A condition that uses the file's own name can therefore be refused as naming a column the dataset does not carry, or can read another column that is shown under that name.
```
171 bytes, sha256 f5cbbe2ce689851482d65021cf6b3dc0a34debd3bd3bfb4237165879b5bd24ab.

New:
```
A condition that uses the file's own name can therefore be refused, or can read another column that is shown under that name. If no column is shown under that name and the condition has no other fault, the refusal says under which name or names the app reads the column. If another column is shown under that name, the name is taken as that column's and no message says so.
```
373 bytes, sha256 02d25ab86a712f262a962d53fa9ccfe5670f8f4e867e98613cc1e621f79a438a.

The paragraph whole after the three, after its four spaces, for the merge check:
```
The app reads a file's top-level columns under names that all differ, also when the case of the letters A to Z is ignored. So in a file that opens, where two columns have the same name, where two names differ only in the case of those letters, or where a name is empty, the app reads one or more columns under another name. Not every such file opens. Item 53 says when one is refused for a name in its `geo` metadata. A file whose third column is its only one with an empty name and whose fourth is called `C2` is refused too. The app then shows the database's own message, which says that `C2` is a duplicate column name and does not say that a column's name in the file is empty. In a file with the columns `name`, `name` and `name_1`, the second is shown as `name_1` and the third as `name_1_1`. Beside such a shown name the app gives the column's own name in the file, or says that it is empty, in these places: a field's name in the Feature tab, the Table's column heads (a long head is cut, and its tooltip has the whole text), the `@` list of the command bar, the Colour by list, the list under Declare an identity column for a file that has opened by row position, and the Schema row of the Source section, which lists at most 20 such columns and says how many more there are. The message that refuses a condition because it uses the file's own name also gives both names, for at most three columns, and says how many more there are. Other places give the shown name alone, or the name as it was typed. Among them are the Feature tab's line on fields not shown, the Identity row, the Coloured by line, the legend's name for a screen reader, the text of the style document, typed conditions and the filter cards, a message that refuses a condition for any other reason, a message that refuses a field, the identity list shown when a file is refused, the line that repeats an identity declaration before the next attempt, the notice that a saved Colour by was not restored, and the Columns published line of an export. That line writes a column's name as it is (item 66), and the name it writes is the shown one. A published bundle carries the shown name too. Fields inside a struct can be renamed in the same way, and no place says so. A filter, a style, an identity declaration and a saved project go by the shown name. A condition that uses the file's own name can therefore be refused, or can read another column that is shown under that name. If no column is shown under that name and the condition has no other fault, the refusal says under which name or names the app reads the column. If another column is shown under that name, the name is taken as that column's and no message says so. If the file is rewritten with other columns or in another order, a name in a saved project can come to mean another column. For a file with a column `ID` before a column `id`, the Source section can say that the dataset has no admissible identity column, because the app reads `id` as `id_1`.
```
2994 bytes, sha256 378b970324d8f5bbf003f74b8552fb02ed9532533fa64d56684136a38a6aa2cb.

The item's comment gains one sentence before its closing mark, in the same commit: that the sentences on a condition in the file's own spelling were ruled in ADV-2026-12-24-13.

The reviewer's sentence on an empty name waits for run R1. If R1 shows that an empty quoted name does not parse, it is added at the end of (c)'s New in the words commit after the build gates, as the reviewer wrote it:
```
A column whose name in the file is empty cannot be named by that name in a condition.
```
85 bytes, sha256 04b73d12436f9bbd0e85e30df1253f2e0715823c92103617ee42d64d94ac1d9b.
If R1 shows otherwise, invalidator I-2 has fired and the piece is with me anyway.

4. The dated note for the protocol document: yes, after the table of section 7.5, with no change of literal. The precedent of 2026-12-17 holds, and the note tells a client where to read the pair of names. The words are the architect's with one change of mine: "the name typed" becomes "the name given in `column`", since a condition can hold several names and the message speaks of one. The date is filled with the date of the commit that adds it.

```
> **Dated note (<the build commit's date>; no literal change).** The `message` of `skp.filter_unknown_column` says more in one case: where the file itself holds a column of the name given in `column` and that column is read under another name, the message gives the name it is read under, or, for several such columns, at most three of those names and how many more there are. The code, the field `column` and the message in every other case are unchanged. A client reads the same pairs from `name_in_file` in `describe`'s `schema`, not from the message.
```
554 bytes, sha256 5d5326ad487c13b509995dd3e03c40f2510e431fc2d6e0a914ce658254bc9726.

5. One row for the operator: yes. It is new text a user sees, and the seam file of row AM1 is there. The row is the next one in the Part that holds AM1. Its purpose: with `names-seam.parquet` open, apply the condition `CELL = 1` in the filter panel and read the refusal, its code and F-1 with `CELL` and `CELL_1`, verbatim; the finding is today's words in its place, or any other name in it. The worker drafts the row from this purpose; both build gates read every clause of it; I fence it with the other words after the build gates. The form's sentence that no operator row is owed is replaced. In section 7 the documents row gains the walkthrough: four files and 35 lines, and the total is 12 files and 405 lines.

6. The order. The two-keys piece goes first, as ADV-2026-12-23-40 has it. This piece may be built beside it. The rule of one piece at a time under `protocol/` is there for the literal and the fixtures that carry it; a dated note of one paragraph with no literal is not a turn under that rule. Two terms: the note is added in this piece's last words commit and not before; and of the two pieces the later one takes main in, runs its suites again and has a narrow read, as the form says. Section 10 of the form says so in place of the architect's sentence that waits for this answer.

7. One new node: yes. Proposed, S3, no work ordered: the refusal of a field's name in a projection and in a publish says that no such field or column is there, also where the file holds the name typed. No value is wrong by it. The projection's words are the human's, so new words for it would be a draft for them when the node is taken up, and not before.

8. The suffix without a bound (the reviewer's R11): declared in the form and not repaired. It takes a made file. A spelling the file does not hold, such as `Id` for `ID`: today's words stay.

9. The plan's node for this piece takes its gate line and its dependence on names piece 3 in the commit that files the form.

Work this ruling orders: the form committed once with the pairs, items 2 to 6 in it and the plan's lines of items 7 and 9, before any code; run R1; then the build beside the two-keys piece.
