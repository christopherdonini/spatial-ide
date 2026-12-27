Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-27-40, to the custodian, 2026-12-27 (11:30Z). `publish-approval-kernel-parity`: the words of items 66 and 109 of KNOWN-LIMITATIONS, as ADV-2026-12-27-36 items 5 and 6 leave them to me.

Read by me, whole, on main: your paper on the two items (3740 bytes, sha256 49a8c46818caad9e84219bc771e94a4c1b513fb34db1d013127f600dbd3cf16d); item 66 with its comment and item 109's text; the human's filed approval of ADV-2026-12-27-35; in the committed form (20941 bytes, sha256 80ef3beb6af7b82c99753058d1f28cf3469472a4a527cd74cf61b4a5d4f42f76) section 9's paragraph on posture and the names of the four reports in section 0. Not read: the code. The words are mine, not the human's. They are entered with the piece's records commit and hold only for the piece as built.

1. **Item 66, the title.** OLD
```
shows a column's name as it is, so a name
```
NEW
```
shows a column's name as it is, except for 79 characters that it replaces, so a name
```

2. **Item 66, the body, one sentence replaced.** OLD
```
The line writes the names after the word and, separated by a comma and a space, and writes each name as it is, with no quotes.
```
NEW
```
The line writes the names after the word and, separated by a comma and a space, and writes each name with no quotes. It writes a name as it is, except that 79 characters are each written as the replacement character U+FFFD: the control characters, the marks that set the direction of text, and the line and paragraph separators.
```

3. **Item 66, the body, added after its last sentence,** in the same line of the file:
```
 Two names that differ only in those 79 characters look the same in the line. The approval prompt of the command-line tool `publish-bundle` shows the same line, and there it can name up to 32 columns. A name can still mislead in other ways: by a sign that looks like a comma, by characters that draw nothing and are not among the 79, by letters of a right-to-left script, and, in the prompt, by words that imitate one of its rows or by a long line that wraps. The tool's bundle carries the columns that were asked for, however the line reads.
```
This answers the question of ADV-2026-12-27-36 item 6: the list says it here, in the changed line, and gains no line.

4. **Item 66, the comment:** dated sentences in the worker's words, saying four things and no more: where the composer now stands; that the clauses on tabs, newlines and directional marks no longer hold, since those are replaced; that the words on a run of plain spaces stay; and that the clause "the line shows one name at most" is true of the app's line and not of the prompt. They name this ruling for items 1 to 3.

5. **Item 109, one sentence.** OLD
```
That line writes a column's name as it is (item 66), and the name it writes is the shown one.
```
NEW
```
That line writes a column's name as item 66 says, and the name it writes is the shown one.
```
Its comment is not touched.

6. **At the build's gates.** The reviewer reads items 1 to 3 clause by clause against the built code and says of each clause that it is true, or gives OLD and NEW; a clause found untrue comes to me before the merge request. It also names every other place in the repository that quotes the title or a changed sentence of item 66. The four lines stay inside the form's ceiling for the file.

Work this ruling orders: the entry of these words in the piece's records commit; the reviewer's reading of item 6.
