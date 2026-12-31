VERDICT: FAIL — the form of the still recovery list, form gate, reviewer: statements untrue 3; layout rules that hold by reading 2 of 3; ways a button still moves 2; tests buildable 6 of 6; mutations red as named 8 of 8; blocking findings 2; the option: question; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-1.md, sha256 fc0c008d…, against detached @ cdaef906028f8b9d47f29bf31476f4ab2e2227f6. By reading and arithmetic; nothing was run.

**1. Today.** The counts recompute from the report: 272 (193 own, 79 other), 32 Recovers, 501 ms, 28 of 36. The mover table's boxes match. Untrue: section 4 (a) (F1), row 20 (F1), the price at 200 px (F3).

**2. Layout.**
- Rule 1 does not hold as written: no column is named (F2).
- Rules 2 and 3 hold once F2 is cured. The panel is a stretched item of `.app`, so its height is definite: `50%` and an `::after` of `height: 100%` resolve, the content always exceeds the place, the bar always shows and the width is constant.
- `styles.css` loads second, but a selector with `:has(.recovery-place > .recovery-offer)` outweighs `.region-layers`. `.app [hidden]` is `!important`, so a closed panel stays hidden.

**3. Clamp.** The highest scroll position is the lists' own height, whatever the place's height. The Layers row's arrival, an own list leaving and a late-cancel statement leaving therefore clamp only when no remaining entry is in view. One move is left: an answered entry that had Discard alone grows by about 14 px (260) or 20 px (200), because its sentence is taller than one button. Later entries go down. The earlier form says a line can get taller; no Discard comes under a pointer by it.

**4. Top edge.** It holds. Top bar and status bar have fixed heights, the panel spans the attention and Activity rows, and the heading is constant. I get y 404; the form says about 407.

**5. Portal.** A Recover cannot begin before `runPlace` is set: the list comes by a request, and a ref's state update renders before paint. An unmount takes the portal's lines with it. The three renders and all assertions hold, if the tests' `runPlace` stands inside `container` (`.recovery-note` is read there); that needs a line or two of setup.

**6. `keepAnswered`.** Emptying before paint works if the report, its cleanup and the emptying are all layout effects. No loop, if App passes a stable function: an inline arrow, as the project's offer gets today for `onOpenInFlightChange`, would loop with a cleanup that reports `false`. If the start's last answer falls before the own list's reply, the lists' place leaves and comes back with the own list.

**7. Tests.** All buildable, all eight mutations red for the reason given. N1 to N3 can be made (a start's record and a project's record in one store). 1 px is right; 0 is expected. See F6 and F7.

**8. Claims and size.** P-1: F4. P-2 is true of its own case, but it removes the only sentence that warns of F1. Item 130 is missing (F5). No file is missing. Turn 1's suite stays right with the one line: `.recovery-place` always exists, and E1 asserts no side. `recover.mjs` A1 and A2 press inside the visible place, by arithmetic.

**9. The three rules.** Each is answered, and each is so.

**10. Posture.** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.

**11. What a build could get wrong.** Worst first: F1; F2; the inline callback or a passive effect of answer 6.

**12. The option, a Discard asks first.**
- **Cure:** yes, it cures the consequence. `PanelQuestion` reads the control at `pointerdown`, so it takes the Discard that has just come as the pressed one. `placeQuestion` puts the block on the roomier side, at least 8 px from that box. The second press of a double click meets the same Discard and asks anew; it cannot reach the answer. The block stands outside the scroller, so the list does not move for it. If the list moves by itself meanwhile, the second press can meet a Recover, never the answer.
- **Left open:** the buttons still jump, so the S3 node stays. The question must name the entry and hold its record from the press, or a yes can go to the wrong one. A Recover that was not meant: turn 2 asks whenever the view may hold changes, which covers A1 at 260 px (a second Recover over a first). With nothing changed it opens unasked; the data comes on the map and nothing is removed at that moment, but the changes must then be saved.
- **My choice: the question.** It guards the one act with no way back in every case, F1, unmeasured window sizes and scaling included, and leaves the panel whole. The split guards only the layouts that were thought of. The price is one press at each Discard and the human's word. The jumping stays S3.

## Blocking

**F1. Correctness. One project's list is replaced by another's at the same place.** Project P is open with its unanswered list; the user opens project Q, which has one too. P's Discard stays on during the open. At the end P's list leaves, and Q's comes about 100 to 185 ms later (D4's times). In the new layout it stands exactly where P's stood, with the same words, so a press aimed at P's Discard removes Q's changes for good. By arithmetic, on main Q's list stands 29 px higher (Cancel gone) and the same press misses its Discard at both widths: the design brings this fault. It needs no timing inside one round trip; the measured presses reached 501 ms. No case covers it.

Cure: the project's offer turns Discard off while `openInFlight`, as its Recover is today. Add a unit test, and a case N4 (P to Q, with and without a start's list) to parts 1 and 2.
```
OLD: Yes, as after turn 2: the start's Recover is off, Discard is on. With a still list, the Discard a press meets is the one it was aimed at. No change.
NEW: In the start's list yes, as after turn 2: Recover is off, Discard is on, and with a still list the Discard a press meets is the one it was aimed at. In the project's own list no: the next project's list can come at the same place, so both its buttons are off while an open runs.
```
Row 20:
```
OLD: no list button stood there before, and none is left after
NEW: no list button that could be pressed stood there just before, and none is left after
```

**F2. Correctness. The grid has no column.** An implicit `auto` column grows to the least content width of `.layers-row`, whose label is a `nowrap` path. At the first admission the column gets wider than the panel, the entries wrap anew and the buttons move; bar and Zoom to layer are clipped. L3 would catch it, but section 10 then stops the build.
```
OLD: the panel becomes a grid without its own scrolling; rows:
NEW: the panel becomes a grid without its own scrolling; one column `minmax(0, 1fr)`, so that the Layers row's path cannot widen it; rows:
```

## Must be fixed, not blocking

**F3. Evidence.** At 200 px with the bar, the first Recover stands at about 617 to 653 and Discard at 661 to 697. The place ends at 720 with no file open, and at about 682 with the Layers row. Stop 3 should also read the state with a file open.
```
OLD: at 200 px in a 768 window the first entry's buttons are in sight and the second entry's are reached by scrolling; on main both were in sight.
NEW: at 200 px in a 768 window the first entry's buttons are in sight with no file open; with a file open the Layers row cuts its Discard, of which about 21 of 36 px show. The second entry's are reached by scrolling; on main both were in sight.
```
By estimate the reopen's three buttons are not all in sight at 260 px even at 50%, so the condition of ADV-2026-12-31-14 item 1 would not be met.

**F4. Wording, P-1.** "Half" is untrue at a share under 50%. The Recover's Cancel can also lie below the edge, under a standing refusal or form; name that among the prices too (docs/01).
```
OLD: the upper half of the Layers panel and the list below it scroll separately. A long message, question or form can reach below the edge of the upper half, and a refusal of Recover or Discard shows there, not beside its entry: scroll that half to read it.
NEW: the upper part of the Layers panel and the list below it scroll separately. A long message, question or form can reach below the edge of the upper part. The Cancel of a Recover and a refusal of Recover or Discard show there, not beside the entry, and can stand below that edge: scroll that part to reach them.
```
Clauses: two scrollers, section 2 (b); Cancel and refusal, section 2 (c); below the edge, `.recovery-run` is last in `.open-place`.

**F5. Wording. A sentence that becomes untrue is missing:** `KNOWN-LIMITATIONS.md`, item 130. The panel no longer scrolls while a list shows. Not the human's wording, by its own comment.
```
OLD: Where the lists are long, you see it only after scrolling the panel.
NEW: While a recovery list shows, you may see it only after scrolling the list.
```
Clauses: the statement is drawn in `.recovery-place`; that place scrolls by itself.

**F6. Evidence.** P-1 replaces bullet 12, but that bullet's measured case ("Do not open" at 260 px) is not in part 1. Add it at both widths. D4's reading of what the arriving list covers needs a criterion: a Discard over a control that could be pressed is a failure.

**F7. Evidence.** No test holds that `onShownChange` reports `false` at unmount; without it a wholly answered start's list would never leave. Add to T5: an open takes the own list away. Say in section 2 (d) that the callback is stable and the effects are layout effects.

**F8. Size.** 230 lines for a suite of ten cases at two widths, with a two-list store, is likely short: turn 1's suite has 222 for two steps. Raise it before the build, or the ceiling stops the work.

**Not established:** any place in the real app; the widths of the words (estimated); turn 2's code; whether a scroller whose buttons are all off becomes a Tab stop in WebView2, which would add one to section 3's Shift+Tab.

**Files read.** In D:/wt-data/dn-form-1231/in: all eight files and adv-2026-12-31-14.md. In D:/wt/read-ask-cdaef906/frontends/shell: src/App.tsx (parts), src/admission/AdmissionPanel.tsx, src/admission/RefusalBlock.tsx, src/project/RecoveryOffer.tsx and its test, src/App.recover.test.tsx, src/layout (StudioLayout, PanelQuestion, placeQuestion, regionParts, constants), src/look.css, src/styles.css (frame and panel rules), src/feature/OpenDuringExportAsk.tsx, e2e/open-over-changes.mjs, e2e/recover.mjs (parts), e2e/README.md and MANUAL-WALKTHROUGH.md (parts). In the same checkout: KNOWN-LIMITATIONS.md items 76 and 130, AUTONOMY section 40, the human's three rules, the form of the piece before it, the form of the recovery list (by search). docs/01, docs/02, docs/09, ADR-006 and the template were not opened whole; what I say of them rests on the project's digest and the form.

REPORT PATH: state/consults/gates/2026-12-31-the-recovery-list-does-not-move-under-a-pointer-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
