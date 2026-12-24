Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-06, written 2026-12-23 at 03:33Z. The failed tile stream, lead A, pull request 470: the limitation item again, whole. It replaces the fence of ADV-2026-12-22-37 item 3; the rest of that ruling stands.

Read by me, on main at d1ea8d1b: of the architect's build gate, its first line, its table of the item's sentences with the reason and the words for sentence 1, its list of what can put the new ask off, and its words for the comment; of the reviewer's build gate, its first line, its row on that sentence and its finding D-4; item 31 of KNOWN-LIMITATIONS on main, its heading and first paragraph. Not read: the rest of both gates, the diff.

1. The item's first sentence. The gates differ: the reviewer signs "Item 31 says which rows stop a stream.", the architect finds it untrue as a list, since the engine also stops at rows item 31 does not name, this piece's own cut row among them. I take the architect's reading and its two sentences: a reader who follows the pointer must not conclude that a cut row does not stop a stream.

2. The item, at the next free number when the branch last takes main in, laid out as the file does it: the text between the two lines of three backticks below, with no line break at its end, 821 bytes, sha256 ac41946a4e7414991c52f0f4c3b058ae67283d1f3076a4eb9ecb6636dc16ff0e. Nothing else in it is changed.

```
**When a row that cannot be read stops the loading of an area of the map, rows that come before it can be missing from the map too.**
    Item 31 names rows that stop a stream. A row whose stored geometry is cut short stops it too. The rows of an area are sent in batches, and those collected for the next batch when such a row is met are not sent. So a feature that can be read can be missing because it lies in the same area as one that cannot. When loading comes to rest after such a stop, with that area in view and within the render budget, the status line says *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* A later pan or zoom over that area asks for it again. That sentence is not shown while the area loads, and it comes back when the same row stops it again.
```

3. The last sentence of the comment under the item, in the architect's words, 188 bytes, sha256 6dd2d6fa99a3e4c8a3df83e8f2cead4767d32dd690a32ece70bb743af72d52c4:

```
The new ask for the area can be put off when the queue of tiles to fetch is full, or while the view is over its render budget with no room left; the area is then asked for at a later plan.
```

   Both gates found that the over-budget flag without headroom can put the new ask off as the full queue can; their two wordings say the same, and this one uses the words the item itself uses.

4. Item 31 stays untouched, as before. The note for ADR-028 stands as ADV-2026-12-22-37 fenced it; both gates signed every clause.

5. The other corrections of the two gates are comments and one sentence of a README in the gates' own words: one worker applies them with this fence in one commit after pull request 468 is on main, then the reviewer's narrow read of that commit.

6. The reviewer's model was completed with a new script after its own fault; its report is read by me on main before the merge check. The node it proposes is graded then.

Work this ruling orders: the one commit of words on pull request 470 and the reviewer's narrow read of it.
