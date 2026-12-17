Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-17. On finding D-1 of the reviewer's gate on N2's piece on main (`strings-n2-the-ask-while-an-export-runs`): the bold first sentence of KNOWN-LIMITATIONS item 88. None of this is the human's words.

Read by me: the reviewer's report as filed on main at a7548a6c: its verdict, its first check, its third check whole (the 36 clauses), its fourth check, its posture, its eighth check and its findings; my ADV-2026-12-16-05 as it stands in my folder, item 1 with its fence and item 3. Not read: the report's second, fifth and sixth checks, which I read at the merge check; the code.

1. **(a): the bold first sentence takes the condition, in the gate's words, which I take as mine.** The reviewer is right. The body says "while no export of the second dataset is running", and my item 3 of ADV-2026-12-16-05 kept those words because without them the ask's first sentence is true. The bold sentence said the same thing without them, and a reader who reads only the bold line is told something untrue of one case.

2. **Item 88 as it now stands,** in place of the fence of ADV-2026-12-16-05 item 1. Only the first line differs:

```
88. **An open asked for before an export cancelled by the previous open has ended asks about that export again, and while no export of the dataset on the map is running, the question's first sentence and last clause are then untrue.**
    You open a second dataset while an export of the first is running, choose Cancel the export and go on, and the second dataset is opened. The export has been asked to stop, but the app treats it as running until it has ended, and it stays listed in Jobs until then. If you ask to open a third dataset in that time, while no export of the second dataset is running, the same question comes up. Its first sentence, "An export of the open dataset was running when this open was asked for.", is then untrue: the export is of the first dataset, not of the second, which is the one on the map. If you choose Cancel the export and go on and the third dataset is opened, the second dataset is closed as soon as the third has opened, and not once the export has ended, as the question's last clause, "the dataset it replaces is closed once the export has ended", says. If you choose Keep exporting, the third dataset is not opened, the second stays on the map, and the earlier request to stop the export is not taken back. Whichever you choose, the first dataset is closed when its export has ended. This is read from the code.
```

   - As it stands above it is 1356 bytes without a final newline, sha256 b1d9bd12222f171afe0c99a4d6ea7b4a7611c28ca9e0a8eb0968238cf2d49a80. The fence it replaces was 1302 bytes, sha256 b852ecf4e81a8e292f36e3835358a40f88a18028757b54f036199fdb4a30eec3.
   - The item's comment, its number and its place between items 87 and 90 are unchanged.

3. **On the branch: one commit more, by script, that replaces the item's first line with the first line above and changes nothing else.** The form takes an amendment that names this ruling and gives the new size and hash for its byte check. No further read by the reviewer: the sentence is the gate's own, and the report checks each of its clauses against the code. My merge check compares the item with the fence above by my own script.

4. **The pull request's body** says that the head differs from the gated commit by this one line, and names the finding and this ruling.

5. **The twin on `release/v0.2`** takes the item as it stands here, if its draft finds the case on the branch.

Work this ruling orders: one commit on N2's branch and one amendment to its form, in the node `strings-n2-the-ask-while-an-export-runs`. No new node.
