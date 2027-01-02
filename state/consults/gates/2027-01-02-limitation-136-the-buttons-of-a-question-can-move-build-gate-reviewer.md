VERDICT: PASS WITH NOTES - limitation 136, the buttons of a question can move, pull request 569 at 8b18e5040: bytes as ruled yes; clauses true 11 of 11, of them only read 3; the comment true yes, one place in it short; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

## ANSWERS

**1. The bytes: as ruled. Seen.** I ran the entry script on main's list at 7408404e4 with the filed report and the ruling's number. The result equals the list at the head byte for byte. So both pairs, the one ruled clause and the number are right, and the rest is main's. Git's count: the list two added and two removed, and the form, 15 added. No other path.

**2. Each clause.**

| Clause | Held by |
|---|---|
| the window's size changes, buttons can move | seen, run 2 |
| the panel's size changes, buttons can move | seen, runs 1 and 2 |
| "also when it is not you who changes it" | seen once: a call from outside, 29 px lower, one click, Discard |
| Discard where Keep was | seen: 15 of 15 in run 1; in run 2 every click but the one at 200 px wide in a window of 808 |
| the opening button where the first was | seen, 4 of 4 |
| Discard where you pressed in the list | seen, 2 clicks, low window 40 px higher |
| the opening button where you pressed in the list | by reading |
| the click removes the entry's changes for good | seen: the folder was gone |
| it opens the other data and the filter is gone | seen, 4 of 4 |
| Colour by is gone | by reading, `admit` |
| find your button again | by reading |

The ruled clause, cause by cause:
- **Another program makes the window lower:** seen once. The system doing it (taskbar, restore, scale) is by reading: the block is placed at every `resize`, whoever caused it.
- **A list that arrives, or a line that goes:** neither changes a size that a person sees. If a scroll bar comes or goes with it, the panel's observer reports and the block is placed again. Run 1 saw such reports, and Keep stayed under the pointer each time. See N2.

**3. The ordinary case: no.** The sentence opens with "When … changes its size" and says "can". With nothing changing, it claims nothing. By reading.

**4. Cases.**
- None is named that cannot happen.
- Left out: the scroll bar (N2), and a list button that the block uncovers when it changes ends. In run 1 that was the list's Recover after a wider panel. The advice covers both, and a Discard met there asks first.
- If the pointer itself moves before the click, the person aims anew. The advice is then what they already do.

**5. The neighbours: no contradiction, nothing said twice.** By reading.
- The sentence before is about a click made without reading; the new ones are about a button that has moved.
- Item 76 covers the buttons of the list, this item those of the question. Both give the same kind of advice.
- Item 134 advises making a very low window higher. That act put Discard at the place of the press in run 1. The new sentences cover it, so item 134 needs no change.

**6. What a person does with it.** Looking for the button again avoids the loss in every case seen. It sends nobody the wrong way, at either question. It cannot help if the window changes between the look and the click; no words could.

**7. The comment.** True, clause by clause, against both reports' tables and the code.
- It gives no number of clicks, so none can be wrong.
- Development build on Windows, ordinary height made lower with no scroll, wider panel after a scroll, the outside call: each stands in run 2. The low window made higher stands in run 1.
- `PanelQuestion`, `placeQuestion` and `admit` do what it says: placed at `resize` and at the observer's report, no listener for scrolling.
- One place is short: N1.
- "Do not fit in one row" holds at the widths run: 147 and 161 px beside each other in a panel of 260.
- What it says of page tests I take from the filed report. I did not see those tests.

**8. QUICKSTART.md and the walkthrough: neither says the opposite.** QUICKSTART.md names neither question. Walkthrough rows AI2, AI4 and AI6 press Discard and then answer, with no change of size.

**9. The form's claims: right. Seen.** Script 1,391 bytes and its hash; the base; one file, two lines added and two removed; the form committed before the words. `verify-cites` on the list, `verify-quotes` on the list and `verify-test-claims`: each ended with 0.

**The pull request's text:** no sentence of it is untrue.

**10. Posture.**
(a) docs/09: changes nothing. Only words for a reader change; no grant, check or log does.
(b) How the data plane admits a consumer: changes nothing. No code is touched.
(c) What the page may call: changes nothing. No command or permission is added.

## FINDINGS (none blocks; all Documentation, wording alone; none is the human's wording)
All three are in the source comment. Each OLD stands once in the list, counted by script. The comment was ruled as given, so they go to the advisor.

**N1. The low window.** The comment reads as if a scroll alone did it there, just after saying that a scroll does not place the block. In both runs the window also became 1 px higher.
OLD: `with no scroll, and in a low window after a scroll; Discard there also`
NEW: `with no scroll, and in a low window made 1 px higher after a scroll; Discard there also`

**N2. The scroll bar.** This is the one cause that comes by itself inside the app.
OLD: `and not when the list scrolls; a block at the bottom goes up`
NEW: `and not when the list scrolls; a scroll bar that comes or goes in the panel changes its inner size too, and in the first run Keep stayed under the pointer then; a block at the bottom goes up`

**N3. "By itself".** The ruling took these words out of the item, because the window did not change by itself. The comment still has them.
OLD: `any other way in which a window changes its size by itself.`
NEW: `any other way in which a window changes its size without the person's act.`

## NOT ESTABLISHED
- Anything in the app by my own run. "Seen" rests on the two reports' tables, on git and on my scripts.
- The page tests that the comment names. The checkout has no test tools installed, and the report of those tests was not among my places (`state/consults/gates`, the draft of this sentence from the day before).
- Whether the two labels fit in one row in a much wider Layers panel. Place needed: the style sheets under `frontends/shell/src`.
- The question about an export in the app; a release build; other platforms, scales and text sizes.

**A departure:** my first call of `verify-quotes` used an option it does not have and ended with 1. I ran it again with the file's name alone, and it ended with 0. The check was not edited. I also ran the three checks a first time without a log of my own and did not open that output.

The checkout is at its head, status empty. Nothing of mine runs. My scripts and logs are in D:/wt-data/keep-0101/words/r.

REPORT PATH: state/consults/gates/2027-01-02-limitation-136-the-buttons-of-a-question-can-move-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
