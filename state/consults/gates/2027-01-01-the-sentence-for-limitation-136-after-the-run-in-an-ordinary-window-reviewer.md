THE SENTENCE FOR ITEM 136 AFTER THE RUN: When the window or the Layers panel changes its size, also by itself, the buttons of a question that stands in the panel can move: Discard, or the button that opens the other data, can then lie where the button that keeps was, or where you pressed in the list. A click there removes the entry's changes for good, or opens the other data and your filter and Colour by are gone: find your button again before you click.; the question before an open in it; a sentence beside it untrue none
Code read at b3abb2063. Not a gate, no verdict.

**1. The words.** Two sentences, 417 characters, shorter than my first draft. "In a low window" and "if you had scrolled the list" are gone: the run makes the first untrue as a condition, and the second is needed only in some windows. A change of size is the one thing that every seen case has in common, so it carries the sentence, and the advice follows from it.

**2. The question before an open** needs words, and they fit in the same sentence, since the cause and the advice are the same.
- **Lost, by the run:** the click opened the other file, and the view and filter that stood were gone.
- **Lost, by the code:** `admit` in workspaceState.ts clears the filter, its cards and Colour by. The app has no Undo for it. The run set no Colour by.
- **Not lost:** the other style values, unless what opens sets them; the data file; a project already saved.
- **The question about an export:** its second button also opens the other data, and it first asks the export to stop. That was seen in page tests only, so the comment says it and the visible words do not.

**3. Without the user's hand.** The words must cover it. A call from outside the app made the window lower, and the click on Keep removed the record. Without "also by itself", a reader who touched nothing would think himself safe. Two words do it. They name no cause, because only that one was tried.

**4. Each clause, with only one thing happening**

| What happens | Result | The words |
|---|---|---|
| Only a scroll | block stays, Keep stays (page test, code) | claim nothing |
| Only the window lower, question at the bottom | Discard, or "Open anyway", where the first button was (run 2) | true |
| Only the window lower, question at the top | buttons stay, or the block changes sides (run 2) | true: "can" |
| Only the window higher | no case put Discard where Keep was; Discard came where the list was pressed (run 1) | true |
| Only the panel's width | buttons can move; Discard under Keep not seen (run 1) | true, but broader than this case alone |
| Scroll, then window or width | Discard where Keep was (runs 1 and 2) | true |
| The click removes, or opens | seen in both runs; "Open anyway" four of four | true |
| Find your button again | by reading: nothing else guards the click | advice |

- "Where you pressed in the list" was seen in the app for a Discard. For an open's question it was seen in page tests only.
- No doubt was left that a page test could settle, so I ran none.

**5. Neighbours.** None is untrue or doubled.
- **Item 136:** the sentence before it speaks of a click made without reading, the new one of a button that has moved since. "After you answer this question" still follows the sentences on an open's question.
- **Item 134:** its advice to make a very low window higher stays right, but that act can move the buttons. The new words cover it.
- **Item 76:** a Discard that is met still asks first. Its advice has the same form.
- **The last comment sentences of 76 and 136:** still true by the code. They tell of the block growing over the pressed point in a small window; the ordinary window's fault is another movement, the block going up with the panel's edge. They can stay.

**6. The comment** is in the pair below.
- The ruling's number is left open as ADV-2027-01-02-00.
- Both tester's reports must be on main before the comment cites them; I did not look for them there.
- **When the final labels go in, read this again.** The run's boxes confirm that Discard stands below Keep: the two do not fit side by side with the placeholder mark. By reading, the bare "Keep" and "Discard" would fit in one row, and "where the button that keeps was" would then fail for a Discard. I cannot say this for the open's longer labels.

**7. Pairs.** Each OLD stands once in list-main.md.

Visible text, OLD:
```
the changes of the entry whose Discard you pressed last are then removed for good.
```
NEW:
```
the changes of the entry whose Discard you pressed last are then removed for good. When the window or the Layers panel changes its size, also by itself, the buttons of a question that stands in the panel can move: Discard, or the button that opens the other data, can then lie where the button that keeps was, or where you pressed in the list. A click there removes the entry's changes for good, or opens the other data and your filter and Colour by are gone: find your button again before you click.
```
Comment, OLD:
```
the click made without reading is then one aimed at a button of the question it replaced.
```
NEW:
```
the click made without reading is then one aimed at a button of the question it replaced. The two sentences after that one, on a change of size, are the reviewer's, ruled in ADV-2027-01-02-00: PanelQuestion in frontends/shell/src/layout/PanelQuestion.tsx places the block again, by placeQuestion, when the window or the panel changes size, and not when the list scrolls; a block at the bottom goes up with the panel's edge. Seen in the app, on a development build on Windows: Discard, and Open anyway, where the first button was, in a window of ordinary height made lower, with no scroll, and in a low window after a scroll; Discard there also after a scroll and a wider panel, and when a call from outside the app made the window lower; and Discard where it was pressed in the list, in a low window made higher (state/consults/gates/2027-01-01-a-click-on-keep-while-the-list-moves-and-two-short-runs-tester-report.md and state/consults/gates/2027-01-01-a-click-on-keep-in-an-ordinary-window-one-short-run-tester-report.md). Seen only in page tests, with boxes worked out from a model: the question about an export, whose second button also asks the export to stop, and the second button of an open's question where the list was pressed. That Colour by goes with the filter is read in admit in frontends/shell/src/workspace/workspaceState.ts. Not shown: a release build, another platform, scale or text size, and any other way in which a window changes its size by itself. Discard lies below Keep because the two labels, with their placeholder mark, do not fit in one row.
```

**Not established**
- Discard under Keep by the panel's width alone, with no scroll. The first run tried it and did not see it; by the code a low window may allow it.
- The question about an export in the app, and a Colour by lost in the app.
- What the comment itself lists as not shown.

Nothing was changed in the checkout: it is at its head, status empty. Nothing of mine runs. A small script that counts the anchors is in D:/wt-data/keep-0101/r2.

REPORT PATH: state/consults/gates/2027-01-01-the-sentence-for-limitation-136-after-the-run-in-an-ordinary-window-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
