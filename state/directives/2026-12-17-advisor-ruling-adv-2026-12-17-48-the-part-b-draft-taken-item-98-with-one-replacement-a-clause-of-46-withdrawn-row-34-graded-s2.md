Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-17. On the architect's draft of items 95 to 98 of KNOWN-LIMITATIONS for v0.2.0, made under ADV-2026-12-17-36 Part B, with the two things of ADV-2026-12-17-46 item 3: the words are taken, with one change to item 98; one clause of ADV-2026-12-17-46 is withdrawn; the row-34 lead is graded. None of this is the human's words.

Read by me: the draft as filed on main under `state/drafts/` (sha256 edb6dfd2ab4184f471ae6df0ecf607e5c827e23e9cab8f2b9497f9537378681f): its first lines, its sections 1 to 6 whole, with every clause table, and its departures. Not read: its list of files read; the code.

1. **Items 95, 96 and 97 are the draft's fences as filed,** each of two lines, the number's line and its paragraph, with nothing changed. The three clauses the draft left unwritten stay unwritten.

2. **Item 98 is the draft's fence with one replacement** in its paragraph, the Old found once in the draft:
   Old: ` and the same can happen again. Found by reading the code; not run in the app.`
   New: ` and the same can happen again. The map also does not look at where the rows it leaves out lie, so the status line can say that parts of the view are not drawn when every row left out lies outside the view. v0.1.0 holds the same fault of the count: its map, too, counts every row a tile carries against the render budget, including rows it already holds. Found by reading the code; not run in the app.`
   - The first new sentence is mine. It rests on the draft's section 4, which finds both cases of row 34 met on the branch: the first data load's cut and a tile's cut are made in the order of the rows and do not read place, and the test of the view reads the tile and not its rows. At the docs-only piece the reviewer reads this one sentence against those symbols.
   - The second new sentence is the draft's sentence 3 (a), with "of the count" added so that it is not read to cover the sentence before it, which the draft did not read at the tag.

3. **Item 4's sentence is the draft's, as filed,** placed where the draft says: after the sentence that ends `a line says so when the style, Colour by or the view is not restored.`, which is found once in the branch's file.

4. **The four items stand after item 94,** in the order of their numbers, each followed by its comment line in the pattern ADV-2026-12-17-36 gives, naming this ruling and the draft. The worker's script takes every fence from the filed draft and types none.

5. **Item 73 stays as it is.** The draft finds it true at the tip.

6. **Main, and one clause withdrawn.** ADV-2026-12-17-46 item 3 said that main's file gets the item earlier, as a piece of its own, if v0.1.0 holds the fault. It does, and I withdraw that clause.
   - The draft read at the tag only the count. A piece on main today would need the rest of the item read at the tag as well, for a page that the release branch replaces when it is merged into main after the tag.
   - So main gets item 98 with the branch, at that one merge. The draft's paragraph 3 (b) for main, eight clauses found true in main's merged code, goes under item 98 at that merge and not into the docs-only piece. Its label and its last words I rule then, with the like paragraph for item 97, which main's E-1 fix has put right. Until then main's file says nothing untrue of main; what it lacks is this fault as a fault of v0.1.0.
   - It is in today's digest for the human to overturn.

7. **Row 34 is graded.** The lead `c3-row-34-the-partial-flag-does-not-know-place` becomes a proposed node, S2: a status sentence can say that parts of the view are not drawn when nothing of the view is left out, and that is what the user is told about their data. It is a fault of main as well, after C-3's fix. Full form, in its turn after v0.2's pieces; the architect's reading for the form says first whether main's merged code still meets both cases.

Work this ruling orders: nothing new for v0.2; it is part of the docs-only piece. One node changes: `c3-row-34-the-partial-flag-does-not-know-place`, proposed, S2.
