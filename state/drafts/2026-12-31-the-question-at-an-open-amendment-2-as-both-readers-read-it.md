*A draft and nothing more: the text of the amendment as the architect and the reviewer read it on 2026-12-31. It is not in force and stands in no form. Filed by the custodian so that both reports can be read beside it.*

### Amendment 2 (turn 1)

*Class 1: written after turn 1's build gate was read (the reviewer, FAIL at 46ce22a26: a press on the empty ground of the Layers panel gives the question no height). It redesigns one rule of section 2.1 by ADV-2026-12-31-84. Item 7 prepares a class 8 record.* No sentence above is edited; where this amendment differs, it holds. It was written before any code of it.

**1. What the gate and the architect's page showed.** That FAIL is the third of the piece. The code took any pressed element for the control, and section 2.1 does not say what a press on no control does. The page found two more cases with too little room, both when the window is made lower while the question stands: the end chosen at first is kept (R1), and the height is not held to the panel's (R2). No prediction of section 3 was missed by this. Untrue are "the buttons are always shown" in section 2.1 and "The rules hold either way" in section 0. All of this is by reading and by unit probes. Not shown by a run: any of it in the app, and whether the window takes a click while the file picker stands.

**2. The rule** (section 2.1, for a standing question):

> The last pressed control is the last button pressed in the panel. A press on anything else in it changes nothing. The question stands on the side of that button with more room, worked out anew when window or panel change size, and is never higher than the panel.

| Row of 2.1 | Now |
|---|---|
| Which end | The side of the last pressed button that has more room; as much on each side, no press, or a press forgotten: the bottom |
| Last press | Read by `pointerdown` on a button in the panel. A press on the panel's ground, its scrollbar, a gap, a text, a heading or a field changes nothing. A key, or a press outside the panel, forgets it, as before; a press inside the block changes nothing, as before |
| Height | At most that room, and at most the panel's height, less 8 px. The text scrolls inside. The buttons are shown wherever that room holds them (item 3) |
| What moves | Nothing in the panel, as before. End and height are both worked out again when window or panel change size, from the button the question was placed from: its box then, or its old one if it is gone or out of view |

In the code: `onPointerDown` in `PanelQuestion.tsx` takes the nearest `button` and returns if there is none; `placeQuestion` loses its argument `kept` and holds each side's room to the panel's height. **Given up:** the question may change ends while the user changes the window's size.

**Unchanged:** identity, the opening of a closed Layers, the answered block, the focus, the styles, the slot for Open; and that scrolling the panel under a standing question does not move the question, so that the pressed button can then pass under it. The rule for a following question is turn 2's and gets its own amendment.

**3. The limit.** In a window too low for the block's two buttons on either side, they cannot both be shown inside it. By the page's arithmetic from the styles, which is no measurement, the buttons need about 91 px and the limit lies at a window about 330 px high. The app sets no least window size. Escape still keeps, and a higher window brings the buttons back. The source comment of `placeQuestion` says so. Whether the limitations list needs a sentence is the reviewer's to say at the build read; its words then go to the advisor first.

**4. Unit tests,** each written before the code and seen red on 46ce22a26's code, and each red again under its mutation at the new head. In `PanelQuestion.test.tsx` the panel's box runs from 40 to 720.

| Test | Holds | Mutation, and what is then read |
|---|---|---|
| P7 `PanelQuestion.test.tsx` | a press on the button at 576, then one on the panel's ground: top, 528 px | any element counts, as before: bottom, 0; second: a press on no button forgets the press: bottom, 672 px |
| P8 same | Layers is closed while a question stands: the block is hidden and nothing is answered; opened again: the same block at the same place | `hidden={false}` in `StudioLayout.tsx`: the block shows while Layers is closed |
| P9 same | a press on a button at 333: bottom, 354 px; the panel then ends at 432 and the window says `resize`: top, 285 px | the end is kept: bottom, 66 px |
| P10 `placeQuestion.test.ts` | a button at 576 and a panel from 40 to 432: top, 384 px | the panel's height is not looked at: 528 px |

P8 is green on 46ce22a26's code: it closes a gap in the tests and cures nothing. P1 to P6 keep their names, their assertions and their results.

**5. Two new steps in the app's window, E9a and E9b,** in `e2e/open-over-changes.mjs` (E3 to E8 are turn 2's). Each has its own start: one entry in the start's list, Layers 260 px, window 1280x800, a whole-file export that runs. "Shown" is here: both buttons inside the window and inside the block.
- **E9a, the window is made lower.** A real press on Recover: the question at the bottom. The window goes to 1280x480: the buttons shown, the block inside the panel and not over the map, at the top. Back to 800: at the bottom, the buttons shown. Keep.
- **E9b, the ground.** A real press on Recover, the question, Keep. Then a press at a point where the panel itself is the topmost element; if there is none, the step fails and says so. Then `openPath`: the question comes at the same end with the same greatest height as at the first press, the buttons shown. Keep: the file is not opened.

If the export ended before a reading, the step is inconclusive and never a pass. **Each runs twice:** once on 46ce22a26's code, predicted red (E9a: at 480 a button outside the block; E9b: another greatest height); once at the new head, predicted green. If a first run is not red, the work stops and the report goes to the advisor: the case is then not what the reading says.

**6. The evidence at the one new head:** typecheck; the whole vitest; `verify-cites`; P1 to P10, with the mutations of P7 to P10; E1 and E2 whole, E9a, E9b and `selection.mjs`, once each; CI green, with the commit named. The mutated runs of E1 and E2, `recover.mjs` and `reopen.mjs` are not run again: their logs stand, since no line that they rest on changes. **Then two narrow reads:** the reviewer the changed lines, the tests and the words; an architect this amendment and `placeQuestion`.

**7. Section 7.** Its table is not edited. Turn 1 now stops at **900 lines and the same 18 files**, by the same count; at 46ce22a26 it stands at 814. Expected on top of that: the suite about 32, the two test files about 42, the code about 4, the words about 2; estimates. The suite was past its line by more than a third already (280 of 170). At the final commit a class 8 record gives the measured figures.

**8. The words,** by the ruling's item 5. None is the human's.

| Place | OLD | NEW |
|---|---|---|
| `KNOWN-LIMITATIONS.md`, turn 1's new item, last sentence | `The question itself now stands beside the button you pressed.` | `The question itself stands at the top or the bottom of the visible Layers panel.` |
| `MANUAL-WALKTHROUGH.md`, AR1, the doing | `try to click in the app's window.` | `click once on the map; then do the row again and click once on the empty part of the Layers panel instead.` |
| AR1, the watching | `the question stands in the Layers panel beside the button, neither over it nor over the map, and nothing below it has answered.` | `the question stands at the bottom of the Layers panel, its text and both its buttons in the window, neither over the button nor over the map, and nothing below it has answered.` |
| `PanelQuestion.tsx`, first comment | `in the visible Layers panel, beside the pressed control and never over it (` | `in the visible Layers panel, at the end away from the last button pressed in it, or at the bottom when no press is held (` |
| `OpenDuringExportAsk.tsx`, comment | `beside the pressed control in the Layers panel, never over the map (rule 11)` | `at the top or the bottom of the visible Layers panel, never over the map (rule 11)` |
| `look.css`, comment | `stands in the Layers panel, beside the pressed control (` | `stands at the top or the bottom of the Layers panel (` |
| `e2e-test-surface.ts`, a comment that lost its reference | `(same item). Reads the applied workspace` | `(B2 piece 1c, Amendment 54 item 7 (a)). Reads the applied workspace` |

**9. Stops.** Those of section 5 stand, 7 among them: an existing assertion that would have to change stops the build. Added: a button is not shown in E9a or E9b at the new head; a first run of the two is not red (item 5); a line past 900 or a nineteenth file; the block changes size or end with neither the window nor the panel changing size. **This amendment is wrong** if at the new head, in a window above the limit of item 3, a press that item 2 names or a change of the window's size leaves a button of the question outside the window or outside the block.

**10. Gates and posture.** A read of this amendment, or of the build, that ends without a pass stops the piece, and it goes to the human (ADV-2026-12-31-84 item 4). The human's three rules are kept as section 9 has them: the question shows no count; the scrolling text holds no control; nothing sets the map's centre or scale. docs/09, how the data plane admits a consumer, and what the page may call: changes nothing. No dependency, no ADR, no line of `styles.css`, the kernel, the engine or `protocol/`.
