Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-25-16. Dates shown, step 1, at 4d9f1a0c0e4a759fcb4c69870dacd4e80f7360ff: three notes of the reviewer's narrow read, and one question.

Read by me, at that head: the two places in `protocol/skp/SKP-V0.md`; the function `namespace_admit` in `engine/src/predicate.rs`, in its loop over the filter's columns; item 112 of KNOWN-LIMITATIONS and its comment line; what the piece changes in `protocol/skp/src/v0/commands.rs`; the form's section 7. Not read: the reviewer's narrow read, which is not on main yet. I take its verdict, its three notes and its words from the custodian's account, and read it on main before the merge check.

1. The gap in my pairs 3a and 3b: yes, the reviewer's words. I read the loop: each column the filter names is checked in turn and the first one that fails is refused, so a filter that also names a column the file does not have can be refused for that one. Nobody ran it, and the words do not need a run: "another reason" claims less than "its form".

In the note of section 7.3 the clause stands across a line break. Old, once:
```
unless it is refused first for its
> form,
```
New:
```
unless it is refused first for another
> reason,
```
In the entry of section 8. Old, once:
```
unless it is refused first for its form,
```
New:
```
unless it is refused first for another reason,
```
One commit of words, before run R3, with no other byte changed. It asks for no further read: the words are the reviewer's own, and my merge check compares the bytes.

2. The older clause of item 112's source comment: yes to the correction, and the comment line is mine to fence. I fence its clause together with the sentence for the paragraph "Confirmed 2026-12-24", after run R3, from R3's report on main. The list in the clause names only what R3 itself shows on a date column; a part of the reviewer's list that R3 does not show is left out of it and stays under "reading alone". Until then the comment stays as it is.

3. The product part and the seventh file. This is my doing: I ordered pair 4c of ADV-2026-12-25-13 without reading the form's section 7, where a seventh product file is a hard stop.
- The stop does not hold the piece. What the piece changes in that file is one doc comment, two lines out and three in, with no code line; the words are the architect's from its build gate. The stop is there to catch product code that spreads to a file the form did not name, and none did.
- The closing amendment holds two lines. Class 8: the product part's figure against its ceiling of 170, below the stop of 200, with the note that the lines over the ceiling are comments ordered in ADV-2026-12-25-13. Class 9: `protocol/skp/src/v0/commands.rs` joins the form's list for that one comment, with this ruling named. Section 7's table is not edited.
- At my merge check I read that file's whole diff again, and it must hold nothing but that comment.

4. The reviewer's question: yes, the human has been told. Both points, that a dictionary over dates stays refused and how a day outside the years 1 to 9999 is shown, stand in my digest for the human under 2026-12-24, in the line on ADV-2026-12-24-37, as rulings of mine that they can overturn. The digest is not a file of the repository, which is why the records do not show it. No word of the human has come on either.

5. After R3 the only text still to come from me is that of item 2: the sentence for the paragraph "Confirmed 2026-12-24" and the comment's clause, in one commit of words.

Work this ruling orders: the commit of item 1 before R3; run R3 at the head it makes; the two lines of item 3 in the closing amendment.
