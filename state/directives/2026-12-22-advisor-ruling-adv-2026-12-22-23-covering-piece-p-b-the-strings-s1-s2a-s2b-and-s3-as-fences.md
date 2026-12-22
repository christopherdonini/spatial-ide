Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-23, written 2026-12-22 at 16:30Z. Piece P-B of the covering fix: the three strings owed by ADV-2026-12-22-21 item 3, as fences for the form gates.

Read by me, on main at b6050e8a: part 4 of the architect's form draft for P-B (the table of what is shown, the order of the readings and the table of strings owed); and, in the shell's status module, the sentences shown today for a complete view, a view with areas not loaded, a view with a failed part, and the over-budget readings with their endings. Not read: the rest of the draft; the rest of the code.

1. The words. In each fence `<n>` stands for a number the code supplies; the fence is the text between the two lines of three backticks, with no line break at its end.

S1, the new reading that stands in place of the complete sentence:
```
Filling has finished for this view. <n> features loaded, including any outside the view.
```

S2a, the count, when it is 1:
```
1 row could not be read and is not drawn.
```

S2b, the count, when it is above 1:
```
<n> rows could not be read and are not drawn.
```

S3, the limit fact:
```
More rows with a missing or broken bounding box were found than the map can hold. The rest are not loaded; panning or zooming does not load them, a narrower filter may.
```

2. How they stand. S2 and S3 each follow the sentence before them after one space. Where both stand, S2 comes first. S1 never stands alone: by the draft's table it is shown only with a count above 0, or with the limit fact, or both.

3. What the reviewer's form gate checks and says for each fence, clause by clause, against the form's table of what is shown and against P-A's form:
   - S1: that in every state where it stands, every tile of the view has ended complete, and that it nowhere says or implies that all features are shown;
   - S2: that the counted rows are rows whose geometry the engine could not read, that none of them is drawn, and that no counted row is of another kind; and whether, where the limit was reached, the sentence can be read as a count of the whole file;
   - S3: each of its four clauses, and above all "a narrower filter may": if no filter a user can set narrows what this statement reads, the clause goes and the gate gives the sentence without it;
   - for S2 and S3 after each of the four sentences they can follow: that the joined text reads true as a whole.
   A clause found untrue comes back to me with the gate's words; the fence then changes by a ruling of mine, not in the form.

4. These fences are not committed anywhere before P-B's form is. They stand in the briefs of P-B's form gates beside the draft.

Work this ruling orders: nothing now; the fences go into the briefs of P-B's form gates when those start.
