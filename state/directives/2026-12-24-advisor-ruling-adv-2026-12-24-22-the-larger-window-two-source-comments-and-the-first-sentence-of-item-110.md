Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-22. The larger window with main taken in: the two source comments; and the first sentence of its limitation item for the later docs piece.

Read by me, on the branch `cut/the-line-reads-the-view-shown` at 08baf03d06d6a00291a8ee45fb2e28e42704a529: in the session's file, the two comments, where the two values are set and cleared, the function that reads them, and how the look's rows are counted; in the limitations file, item 110's paragraph. Not read: the reviewer's narrow read, which is not yet on main. I rule from the custodian's account of it, and I read the report on main before the merge check and compare each pair with it.

1. Both comments take the reviewer's words. By my reading of the code each Old is untrue in the case the reviewer names, and each New says what the code does: the shown view is set only where the canvas tells a view without a request and is cleared at each view reported for planning; the flag is set from the look's area, its clean end, the count against the limit and the rows let go, and the count holds only rows taken in and duplicates dropped.

D1, New, between the two lines of three backticks:

```
  /** The view last planned; and the view the canvas last told without a request, null once a newer view is reported (view-shown form, section 2.2). */
```

D2, New, between the two lines of three backticks:

```
  /** Whether the first look asked for no area and ended clean with fewer rows counted than its limit (view-shown form, section 2.2); never true in a generation where `lookRowsLetGo` is. A row cut for want of room is not counted. */
```

2. One commit of comments, these two lines and nothing else. No further read: it is a correction of words that matches the gate's report. Then the pull request. The closing amendment says that the two comments were the architect's and were corrected on the reviewer's narrow read.

3. Item 14 of ADV-2026-12-24-21 is answered by the reviewer: cases remain that item 39 does not name, two by reading. So the first sentence of item 110 keeps "and in a few others" and loses its example, which item 39 will name. For the docs piece of ADV-2026-12-24-21 item 13, second commit:

Old, 117 bytes, found once in the paragraph:

```
and in a few others, such as after a new Colour by column has made the map load its features again, a larger map asks
```

New, 38 bytes:

```
and in a few others, a larger map asks
```

The paragraph is 1134 bytes today, sha256 09a2097ecf0f4309ee56ff5dabaa5d90751120482feb0a8e5de756fd34e1aa34, and 1055 bytes after the change, sha256 3059fc9b249a664806504d9b573925afee974109100b80bafba037f4b766540d. The item's comment gains the two cases the reviewer names, as read and not run, with this ruling's id. No example is put in the example's place: neither case is one a user would know by name.

4. This change is no part of the larger window's piece, which merges with the paragraph as it is. The fifth twin keeps the paragraph as it is.

5. Numbers: the larger window holds item 110 since its main-in. The two items on durations and on dates take the next free numbers after it when their piece is made ready.

Work this ruling orders: the commit of the two comments; the pull request; the line in the closing amendment; the reviewer's report on main with the next ledger.
