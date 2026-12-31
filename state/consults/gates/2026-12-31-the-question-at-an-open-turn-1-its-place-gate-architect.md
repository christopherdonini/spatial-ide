VERDICT: PASS WITH NOTES — the question at an open, turn 1, at 46ce22a26, architect: whole by itself yes; room for turn 2 yes; promises of turn 2 made early 0; documents now untrue 0; tests owed now 0; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read at 46ce22a26f04aefc63e15c9b6a09eecfab3e7784, base e8e583d06; the order names no branch. Correctness: none. Evidence: none. Documentation: findings 1 to 3, to be fixed before the merge.

## The ten answers

1. **Whole: yes.**
   - The block lies in the grid area `layers`, outside the scroller. A closed Layers opens for each new question id. E1's 26 cells show both buttons inside the window.
   - It is out of sight only if the user closes Layers under it, which is the form's own rule. The next open asks anew and opens Layers.
   - With Layers at 200 px and one entry, the text after a press on Recover scrolls (270 px in 252). The buttons do not.
   - No sentence, comment or name promises the question over changes. The suite's file name is the form's, and its header says E1 and E2 only.

2. **Room: yes. Nothing has to be undone.**
   - A second question fits `PanelQuestionSpec` as it is. App's `askSeqRef` can number every kind.
   - Two additions are needed (finding 4). A following question that stands with its buttons off needs more than the one flag `answered`. S6 takes no focus (Amendment 1 item 3) and has no answer that keeps.

3. **One place for each.**
   - The last press is `lastPressRef` in `PanelQuestion`. The press a question was placed from is `placedRef` there.
   - The id is `asking` in App, numbered by `askSeqRef`. The answered state is `answeredId` in `PanelQuestion`; `answered` is derived from it.
   - "A question stands" is `askRef` with its render mirror `asking`, set and cleared together in `confirmOpen` and `answerOpenAsk`, as before this turn. `openedForRef` and `placedRef` only remember ids. There is no second truth.

4. **The hook is of the same kind.**
   - It is registered only under `isInstrumentedBuild`, and `takeSlot` checks that again, so the slot is always empty in a plain build.
   - One difference, as the form orders it: it only fills the slot, so a file stays there until the next pick. The command bar's `/open` takes it too, through `handlePick`.
   - It adds no host command and no capability.

5. **Superseded words are handled as section 2.1 says.**
   - B3 and its amendments are untouched; the form supersedes them. RB12c's comment moved, with its mutation observed again. The comment in `look.css` names the old one in `styles.css`.
   - Item 76's bullet on this question is removed with its source clause. Bullet 11 and items 88 and 89 stay true.
   - I found no document on main that the turn makes untrue and did not touch. One code comment in a touched file lost its reference (finding 2).

6. **The four small rules**
   - **Dismissed re-link picker:** owed with turn 2; Q20 of Amendment 1 holds it.
   - **A press inside the block:** owed with turn 2. In turn 1 every later question follows a new press or key, so it hardly shows. Q14 should send a real `pointerdown` on the block's button, and go red without the early return for the block in `onPointerDown`.
   - **S6 beside a standing question:** owed with turn 2. No test named so far shows it.
   - **Closing or opening Layers under a question or S6:** owed with turn 2, one test for both in `PanelQuestion.test.tsx`: hidden with the panel, back with it, the focus on the map. By reading, turn 1's half is right: `hidden` follows `state.layers.open`, `.app [hidden]` wins over the block's `display`, and the same id does not reopen Layers. If turn 2 stops, this test is owed on its own.

7. **The human's three rules: kept, by reading.**
   - An open uses no records of the map, and no count is shown.
   - The scrolling text holds no control.
   - A closed Layers opens by its own toggle action. No line of the diff sets the map's centre or scale.

8. **Posture:** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.

9. **Section 8**
   - **Item 5:** clear. The block is outside the scroller and off the map; there is no write to `scrollTop`, and the focus is taken with `preventScroll`.
   - **Item 9:** clear. The question's text is unchanged.
   - **Item 10:** clear. No line in `styles.css`, the kernel, the engine or `protocol/`.
   - **Item 11:** clear. The diff closes no node. The pull request must close only the node of the place.

10. **The worker's readings: none binds turn 2 to something the form does not want.**
    - **2, equal room:** harmless.
    - **3, no Tab stop on the text:** a keyboard press forgets the last press, so the block gets the whole panel's height, and the text is cut only in a very small window. S1 is longer, so turn 2's E1 should read that case.
    - **4, focus back after Escape alone:** this is the form's sentence. After an answer by keyboard the block goes and the focus falls to the page. If a second question follows, Escape there leads to the map, not to the pressed control. Turn 2's gate should know it.
    - **5, focus to the map when Layers closes:** the frame's existing rule.
    - **6, the suite's window size and extra check:** binds nothing.

## Findings

**1. "Beside the button" is not what a user sees. Documentation, words only, not the human's. Does not block.** It names a place, not a limit or a guarantee, and the question is in view either way. After a press on Open the block stood 258 px below the button (report 3, 200 px wide, 768 high). After `/open` there is no such button.
- `KNOWN-LIMITATIONS.md`, item 133
  - OLD: `The question itself now stands beside the button you pressed.`
  - NEW: `The question itself stands in the part of the Layers panel that you see.`
  - Check: "in the part that you see" is the grid area `layers` outside the scroller, and E1's check that the block is inside the panel.
- `MANUAL-WALKTHROUGH.md`, AR1
  - OLD: `the question stands in the Layers panel beside the button, neither over it nor over the map`
  - NEW: `the question stands at the lower end of the Layers panel, neither over the button nor over the map`
  - Check: Open is near the panel's top, so `placeQuestion` gives the bottom. Every Open cell of E1 stood there.

**2. A comment lost its reference. Documentation. Does not block.** The new hook stands between `e2eRelinkFile` and `e2eReadWorkspace` in `e2e-test-surface.ts`, so "same item" now points to this form.
- OLD: `(same item). Reads the applied workspace`
- NEW: `(B2 piece 1c, Amendment 54 item 7 (a)). Reads the applied workspace`

**3. The class 8 record of turn 1 is missing. Documentation. Does not block.** The turn stands at 814 lines against 797 (report 8), and the suite's file at 280 against 170. ADV-2026-12-31-50 item 3 orders the record. The form has none, here or on MAIN, where Amendment 1 is turn 2's. Settled by appending it with the measured figures before the merge; the table of section 7 is not edited.

**4. For turn 2, no change here.** `render(answered)` ties "buttons off" to "the class of a standing question is gone". A following question needs the first without the second, and S6 needs a spec without focus. Both are additions to `PanelQuestionSpec`. Settled in turn 2's gate.

## Not checked
- I ran nothing. The runs and mutations are taken from the reports, chiefly report 9.
- CI: `ci.txt` did not stand when I looked, so I did not rest on it.
- Turn 2's code; the press that got no question (the reviewer's answer); reports 2, 4 and 5; macOS and Linux.
- Of the documents, I did not open ADR-006, and I read ADR-018, ADR-037 and docs/02 in part.
- The node on the block's height in very small windows (ADV-2026-12-31-19) is known and is not counted here.

REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-1-its-place-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
