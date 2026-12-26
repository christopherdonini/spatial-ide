Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-09. After a Cancel and a move on `release/v0.2`: the words after the reviewer's signing and the run of Apply again. It follows ADV-2026-12-26-06 and replaces its item 4 on the place of item 68's pointer.

Read by me, on main at 78af7eea77e0840ce90435f624259f78e81602ae: the architect's draft, the reviewer's signing and the tester's report of Apply again on the branch, each whole; on the branch at 63a616b3615f6f4a2af74d543ffbda8e5a89dc96, the start of items 39 and 45 and the two sentences of item 68 named below. Not read: the runs' logs, and the code. The reviewer ran nothing of the app; what it calls a run is the tester's.

Nothing here goes onto the branch before the human's answer is filed. Whether v0.2 says the fault, takes a repair, or both is the human's, and my draft for them is ADV-2026-12-26-10.

1. Clauses 5, 7 and 14: the reviewer's words are taken, as its point 8 gives them.

2. The sentence on filter cards is taken, after "an empty box applies no filter.": "Apply replaces the filter cards with one card for that filter (item 45)."

3. One word of mine: after clause 14's new sentence, "can leave it as it is" becomes "can leave the view as it is", because "it" no longer has the view before it.

4. The new item, number 115, then reads as follows. The title, 146 bytes, sha256 a0922f41e6f67d3d0ca78bd8eb6d792d91bf86f0a01a93ca6bb7a96e9f2e37c4:

```
**After a Cancel, moving the map can leave part of the view unfilled, while the status line names the render budget though it is not the reason.**
```

The paragraph, 1657 bytes, sha256 9140f5e86f8b0af6803cb84b477a29f0cdc060ce3b0c1670fa440ee2cd332544:

```
If you press **Cancel** in the Filter section while areas of the map are loading, what is drawn stays and those areas stop loading. If an area stopped that way had already brought some of its features, and you then pan or zoom with that area still in view, the map asks for only a few areas of the new view and leaves any others waiting. The status line then says *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*, at times followed by a sentence on filling, though the render budget need not be the reason. The **Cancel** button can stay on the screen while nothing loads. Waiting does not load the areas left waiting. Zooming out, or moving the map further while such an area is in view, can leave the view as it is. Zooming in can fill the view you then see, when no such area is in it; zooming out again can bring the unfilled view and the line back. To load the view again, press **Apply** in the Filter section with the filter you want in its box; an empty box applies no filter. Apply replaces the filter cards with one card for that filter (item 45). The map is then loaded from the start and fits itself to the first features that arrive, so you may have to move back to where you were. A view that needs more than the render budget shows the same line after that too (item 7). Met on a test build of this release's branch in 6 of 10 tries of a script that pressed Cancel while the map loaded and then dragged it, with one test file and one filter; in the other four the view filled. The script chose the moment of the Cancel, so how often a user meets this is not known.
```

It is laid out as items 97 and 98 are. Behind it stand the architect's clause table and the reviewer's signing: 34 clauses as written, two as the run changed them, and three in the reviewer's words. The cards sentence and my word of item 3 have no row of their own yet; the read of item 8 signs them.

5. The pointers, each as the architect's draft gives it and the reviewer signs it, with 115 for the number: the note in row L3 of the walkthrough; the last sentence of item 97; the paragraph of its own under item 7 that begins "**In v0.2.0.**", with the human's text of that item untouched; the sentence in QUICKSTART's paragraph on the status bar.

6. Item 68. The pointer "After a Cancel, a pan or a zoom can leave tiles of its view waiting instead (item 115)." goes one sentence later than ADV-2026-12-26-06 had it: after the sentence that begins "So zooming in on the unfilled part" and ends "unfilled again.".

7. Item 39. On main that item is the human's wording, and I have not read whose it is on the branch; it is treated as the human's. No sentence goes inside it. The fifth twin changes what the app does when the map is made larger, so the pointer is settled at the read of item 8: the reviewer says whether item 39 as the fifth twin leaves it is still untrue in this state, and if so signs one sentence for a paragraph of its own under the item that begins "**In v0.2.0.**", as item 7 has it.

8. After the fifth twin has merged, the reviewer reads again the clauses it named (3, 10, 11, 12, 14, 17, 20, 26, 27, 35 and 37), the two sentences of items 2 and 3 here, and item 39. One line for each. A clause not signed then comes back to me.

9. The source comment: the architect's draft, with the reviewer's two corrected sentences, the bound of three areas for each plan, and the two cases the reviewer adds (a map made larger after the Cancel and the move, and a Cancel pressed just after a move or in the wait after an automatic fit). It names the report of Apply again on the branch, which is on main. The architect writes it out whole when the human has answered, and the piece's narrow read signs every clause.

10. The six of ten. The tester's report says that the view stood unfilled in one of the four starts of its own run. The item's count of 6 of 10 is the reviewer's, over both logs by script, and it stands.

Work this ruling orders: the read of item 8 after the fifth twin; nothing else before the human's answer.
