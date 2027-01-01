VERDICT: PASS WITH NOTES — amendment 2 of the question at an open, the entered text, 10713 bytes, architect: entered as ruled yes; blocking findings of the first read closed 3 of 3; sentences made untrue by an entry 0; new cases 1; blocking findings 0, of them wording alone 0; posture changes nothing thrice

REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-the-placing-rule-amendment-the-entered-text-architect.md

Code read at 46ce22a26 in D:/wt/gate-ask1-a; form read in D:/wt/read-main-3deb0032. I only read and ran nothing. The byte count is the order's, and I compared draft and result by eye, not by script.

**1. Entry**

| Finding | Place | Entered |
|---|---|---|
| Mine, F1 | item 3 | as written |
| Mine, F2 | item 2, "Given up" | as written |
| Mine, F3 | item 4, row P9 | as written |
| Mine, F4 | item 7, "about 47" | as written |
| Mine, F5 | item 1, whole, as ADV-2027-01-01-06 item 1 rules | as written |
| Mine, F6 | item 9 | as written |
| Mine, F7 | item 5, E9b | as written |
| Reviewer, F1 | item 4, first sentence | as written |
| Reviewer, F3 | item 5, first sentence | as written |
| Ruling, item 3 | 940 in items 7 and 9; 18 files kept | as ruled |
| Ruling, item 4 | item 10, after its first sentence | as written |

The reviewer's F2 is rightly absent, because the ruling closes it by my F5. I saw no other change against the draft.

**2. My three blocking findings**
- **F1, closed.** The Escape handler is on the block's `div`, so it works while the focus is inside. A press on the ground, the map or the splitter takes the focus away. The text going before the buttons is now said.
- **F2, closed.** The width of Layers and the scroll bar are named, and the scroll bar counts as a change of size. Stop 9 and the code's `ResizeObserver` now agree.
- **F3, closed.** The second case of P9 is the only test that goes red if the panel is not observed.

**3. The joined text**
- **Items 1 and 2:** they agree. Item 1 calls the two sentences too wide, and item 2 says why. All four quoted spans stand in the form.
- **Items 2 and 3:** they agree. "The buttons are shown wherever that room holds them" points to the limit, and the limit now also tells of the lost text.
- **Item 4, first sentence:** true beside P8. "Each of the four" is P7 to P10, and each has a mutation. On the old code P9 already stops at its first case, so its second case will not be seen red there by itself. The sentence speaks of the test, so it stays true.
- **Item 5:** `e2e/README.md` is one of the 18 files. Its entry does name only E1 and E2 today.
- **Items 7 and 9:** both say 940 and 18. 814 plus the estimates is 899. The line or two for `e2e/README.md` is not in the estimates, and there is room for it.
- **Item 10 and item 1:** the gate's FAIL is the third and my first read the fourth. They agree. The further stop in item 10 repeats its first sentence but adds turn 2, so it is not merely double.

**4. P9's second case**

It can be written in the test file as it is. Worked out again from the rule, with a button 25 px high and the panel from 40:

| Step | Room above | Room below | Result |
|---|---|---|---|
| button 333 to 358, panel to 720 | 293 | 362 | bottom, 354 px |
| panel to 432, `resize` | 293 | 74 | top, 285 px |
| panel to 720, `resize` | 293 | 362 | bottom, 354 px |
| button 396 to 421, observer alone | 356 | 299 | top, 348 px |

Mutations: with the end kept, 74 less 8 gives bottom, 66 px. With the panel not observed, the last reading stays at bottom, 354 px. All are as the table says.

For the builder, no change of the text:
- jsdom has no `ResizeObserver`, and the code looks for it when the question comes. The stand-in must therefore be set before `ask`.
- The stand-in must report only for an element handed to `observe`. Otherwise the second mutation would stay green.
- `SPANS` is shared by all tests in the file, so changed boxes must be put back. `vi.restoreAllMocks` does not remove a stubbed global; `vi.unstubAllGlobals` does.

**5. A case I did not name before**

Content above the pressed button can grow under a standing question, for instance when "declare identity" is opened, without a scroll bar coming or going. The question rightly stays, since nothing changed size. The pressed button can then be pushed under it without any scrolling.

**It does not block.** The rule answers the case, both buttons stay shown, and no press is misled. Item 1 says when the old sentence ends but does not say that scrolling is the only way. N1 below is a better word and may be left out; nothing waits for it.

**6. Posture and the human's rules**
- docs/09: changes nothing. No new surface, and nothing leaves the page.
- How the data plane admits a consumer: changes nothing. No stream, ticket or consumer is touched.
- What the page may call: changes nothing. No command or capability is added.
- The human's three rules: the question uses no records and shows no count, its scrolling text holds no control, and nothing sets the map's centre or scale.

**Findings**

**N1. item 1: scrolling is not the only way the pressed button gets under the question** Does not block: the rule covers the case, and the sentence is not untrue.
OLD:
```
which end when the user scrolls the panel (item 2)
```
NEW:
```
which end when the user scrolls the panel (item 2) or when something above the button grows
```

**Not checked**
- The byte count, the order's checksum and the entry by script.
- Anything in the running app; whether the window takes a click while the picker stands.
- The reviewer's probes, taken from that report.
- The human's message behind ADV-2026-12-31-87, which ADV-2027-01-01-06 item 7 asks to see filed before any merge.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
