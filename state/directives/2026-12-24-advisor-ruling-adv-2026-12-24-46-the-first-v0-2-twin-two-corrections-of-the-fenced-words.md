Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-46. The first twin on `release/v0.2` (pull request 482): the reviewer's two corrections of words fenced in ADV-2026-12-24-38 are taken. It replaces that ruling in these two places and nowhere else.

Read by me: my fences in ADV-2026-12-24-38, with each pair applied by my script. Not read: the reviewer's narrow read at 3dac5b343, not yet on main. I rule from the custodian's account of it and read the report on main before the merge check.

1. D1, item 98's comment. The count was my mistake: the architect's W1 is four sentences, and I wrote three, in the comment and in the ruling. One pair, found once in my fence.

Old:

```
The three sentences that begin "When a feature goes from the view in this way"
```

New:

```
The four sentences that begin "When a feature goes from the view in this way"
```

Item 98 with its comment is then 3362 bytes, sha256 c6c97be58b6947f5d8c3c6a14bcc12da885a20e99c107b97fc5d81cc911a74c7. The item's text without the comment does not change.

2. D2, the header of the new test file. The reviewer corrects its own first clause, which was too wide. One pair, found once in my fence.

Old:

```
It is 24 where the scene tests a camera change and must not meet the budget:
```

New:

```
It is 24 where a scene that must not meet the budget would meet it at 19:
```

The fenced words are then 323 bytes, sha256 5f5638e5b255a456499beae63d4741ff74a33dfb20bd36283b68ccd7031e84cf, with the lines broken as the comment has them.

3. Both go in by script as one commit of words. No second read is owed: both stand in comments, each pair is the reviewer's own with its check in the report, and no assertion, cap value or sentence of an item changes. The closing amendment says four, and names the header's change as outside the form's list of lines that differ.

Work this ruling orders: the one commit of words; the closing amendment; the reviewer's report on main; then the merge request against `release/v0.2`.
