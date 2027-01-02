A SENTENCE FOR ITEM 136: When the window's size changes, the buttons of the question before a Discard can move. In a low window, Discard can then lie where Keep was, if you had scrolled the list while the question stood, or where you pressed Discard in the list, if the window became higher: a click there removes the changes of the entry that the question names for good, so find your button again before you click.; the second click in the sentence; clauses tried 5, seen 4, by reading 1; a sentence beside it untrue none
Read at main b3abb2063. Not a gate, no verdict.

**FIRST, FOR THE ADVISOR: the fault in a window of ordinary height.** In a page test with boxes from a model, a window of 768 made 29 px lower brought Discard under a pointer on Keep, at both widths, with no scroll. The click answered Discard. It needs the question at the bottom of the panel, whose edge carries the buttons up. It is the user's act, and it was not seen in the app: the tester lowered by 40 px and saw the buttons move with the edge, past the pointer. Item 1 of the ruling names an ordinary window as what would raise the grade.

**1. What item 136 tells today**
- A press just as an open ends: about a press that meets the list's Discard. It touches neither fault.
- A click made without reading: about another question standing, or a key. It touches neither. Here the user may have read the question and aimed at Keep.
- The comment's last sentence: the block growing over the pressed point is the second click's mechanism, but with another cause (a scroll bar) and only in the comment. So the second click is not told yet.

**2. The draft** is the first line: two sentences. Its first clause is general, so that nobody reads "low window" and "scrolled" as the only way. The run supports it: the buttons moved in the ordinary window too.

What it may claim from your two facts:
- **Question at the bottom, window made lower:** only that the buttons can move, and the advice. Discard under Keep without a scroll is a page test's result, so it stands in the comment.
- **Second click at both widths:** the sentence need name no width. That it took a higher window must be said.

**3. The clauses**

| Clause | Result |
|---|---|
| The buttons can move when the size changes | seen, run and page test |
| Low window, scroll, then size: Discard where Keep was | seen, run and page test |
| Window higher: Discard where it was pressed | seen, run and page test |
| A click there removes that entry's changes | seen in the run; that the question names the entry is read |
| Find your button again | by reading: nothing else guards the click |

The page test used the real layout, block and three questions. Heights were 348, 420 and 768, natural block heights were the tester's, with 1, 2 and 6 entries.
- **Only the scroll:** Keep stayed under the pointer in every cell. The block is not placed again at a scroll.
- **Only the size:** a higher window never put Discard under Keep. A lower one did, with the question at the bottom. The second click needs only the higher window, with the list at its end.
- **Wheel, scroll bar, key:** the same result for each.
- **Larger or smaller by 1 px after the scroll:** both do it.
- **Panel width after the scroll:** does it in the model, which does not wrap text anew. The app run did not try that pair, so the sentence does not claim it.
- **One entry:** does it too, if the list has room to scroll.
- **An open's question:** the same moves bring "Open anyway", or "Cancel the export and go on", under the first button. The sentence speaks of a Discard only, as ruled; the comment names the rest.

**The labels matter.** Discard lies below Keep only because both labels carry the placeholder mark and wrap. By reading, the bare words "Keep" and "Discard" fit in one row, and a vertical move then cannot put one in the other's place. The Keep half must be read again when the final labels go in. The second click does not depend on this.

**4. Place and neighbours**
- It stands directly after the sentence on a click made without reading. Nothing there becomes untrue or doubled; the new one shows that reading once is not enough.
- "After you answer this question" still follows the sentences on the open's question.
- Item 134 stays true. Its advice to make a very low window higher is the very act of the second click; the new sentence covers that.
- Item 76 stays true; its advice has the same form.

**5. The comment.** Its last sentence is not contradicted: by the code, a list that moves down with a size report lets the block grow. The run saw this after a higher window, not from a scroll bar. It can stay, here and in item 76, with the new words before it.

**6. Pairs.** Each OLD stands once in the file.

Visible text, OLD:
```
the changes of the entry whose Discard you pressed last are then removed for good.
```
NEW:
```
the changes of the entry whose Discard you pressed last are then removed for good. When the window's size changes, the buttons of the question before a Discard can move. In a low window, Discard can then lie where Keep was, if you had scrolled the list while the question stood, or where you pressed Discard in the list, if the window became higher: a click there removes the changes of the entry that the question names for good, so find your button again before you click.
```
Comment, OLD:
```
the click made without reading is then one aimed at a button of the question it replaced.
```
NEW:
```
the click made without reading is then one aimed at a button of the question it replaced. The two sentences after that one, on a window whose size changes, are the reviewer's, ruled in ADV-2027-01-01-00: PanelQuestion in frontends/shell/src/layout/PanelQuestion.tsx places the block again, by placeQuestion, when the window or the panel changes size, and not when the list scrolls. Both cases were seen in the app, on a development build on Windows, in a window 348 px high with the Layers panel 260 px and 200 px wide (state/consults/gates/2027-01-01-a-click-on-keep-while-the-list-moves-and-two-short-runs-tester-report.md). Seen only in page tests, with boxes worked out from a model: the same with an open's question, whose second button then lies where its first was; a change of the panel's width after the scroll; and a question at the bottom of the panel in a window made lower, also one of ordinary height, where Discard comes to lie where Keep was with no scroll. Discard lies below Keep because the two labels, with their placeholder mark, do not fit in one row.
```
- ADV-2027-01-01-00 is an open number, to be filled in with the ruling's.
- The words are mine, not the human's.
- The tester's report is not in the tree at b3abb2063; it must be on main before the comment cites it.

**Not established**
- The ordinary-window case, the panel's width after a scroll, and an open's question, each in the app. One short run could settle the three.
- A release build, touch, macOS, Linux. That the final labels fit in one row was read, not measured.
- My first sweep ran out of memory in its last group: the export's question at 200 px and height 768 is missing. All the Discard's cells are complete. The scroll routes and single cases ran after it, in a second run that passed.

**Departure.** I listed the file names of my own earlier trial's folder, D:/wt-data/small-0101/try/r, which is outside the order's places. I opened nothing there and used nothing from it.

The test and facts are kept in D:/wt-data/keep-0101/r. The checkout is at its head, status empty; nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-a-sentence-for-limitation-136-on-the-click-on-keep-drafted-and-tried-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
