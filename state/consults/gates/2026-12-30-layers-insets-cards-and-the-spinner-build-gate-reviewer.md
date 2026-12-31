VERDICT: FAIL — Layers, insets, cards and the spinner at 761c293f4, reviewer: series equal to the delivery yes; L1 held L2 held L3 held L4 not held L5 held L6 held L7 held; safe at the base and no longer safe 3; elements changed that the form does not name 6; pairs under a floor 0; walkthrough rows found 25, no longer true 1; blocking findings 1; captures read 182; lines 149; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: cut/layers-takes-insets-cards-and-a-spinner @ 761c293f4. The one blocking finding, F1, needs a ruling and three sentences of pull request text. I ask for no change to the series.

**First checks**
- Each commit's diff equals its patch (script; `index` lines left out). Only `look.css` changes, +149 / -0.
- `look.css` at the head is blob 7bc5350b3, the same as at b7530f051. Nothing under frontends, renderer, kernel, engine or protocol differs between b7530f051 and the head, or between 727326f75 and e5dca51bc. The captures stand for this head.
- Each commit has one sign-off line and one AI-agent line.

## L1 to L7
- **L1 held.** 646 boxes, 622 moved, 0 resized; my sums over the table agree. Not measured: `.recovery-cancel`, the project's offer, entries with Discard alone.
- **PAIRS.tsv.** It has 183 lines: a header and 182 pictures.
  - By my check only line 1, the header, has no picture. Its two words, "head" and "base", are probably the two failures; I did not see the tester's check.
  - Four spinner lines have "-" for a base, as the page says. No reading rests on any of these.
- **L2 held.** At 200 px the sideways scroll is 214/185 (CRS form) and 223/185 (identity forms) on both sides. It is nowhere new or larger. The blocks that touched the edge (`.save-project`, `.recovery-offer`) now stand 16 and 8 px in. The fieldsets that run past the edge at 200 px do so by the same amount at the base.
- **L3 held.** The boxes alone carry it: Cancel stands 8 px below Open project's old box in all eight cases. At the head, both old centres were also read while Cancel stood, and each held a disabled Open button. The pull request says that no real click was made.
- **L4 not held,** at 200 px with Save project in the panel before: Recover (ruled) and Discard (F1). The question's three answers and the relink button held: only the panel stands there afterwards. The other Recover and Discard cases are clear or the same at the base.
- **L5 held,** vertically. The last line ends at 704.6 in a panel ending at 720, equal at both sides. Long lines run over the card's right edge onto the panel; both grounds are readable, so the card costs a reader nothing.
- **L6 held.** 18 x 18 px at both widths; the arc's place differs between the two pictures at each width.
  - What decides it: `.admission-open-liveness-spinner` exists only while `openLivenessMessage` is set, 200 ms after an open starts until it ends.
  - An open started by Recover shows words in `.recovery-liveness` and has no spinner element.
- **L7 held.** Equal map size in all 104 views. Outside Layers, 121 of 140 whole-window pairs are identical. The rest are open-in-flight and export frames, and s6d, where another file lay behind (4,000,000 rows at base, 2,000,000 at head).

## The question of ADV-2026-12-28-18 item 5
**Yes: two things in the recovery list that were safe at the base are no longer safe.** Both are at 200 px, with Save project in the panel before, in the 1366 x 768 window.

What stands where the second click lands:

| Case | Base | Head |
|---|---|---|
| Recover twice, 200, no Save | other Recover on the lower 13 of 36 px | clear by 1 px: safer |
| Recover twice, 260, no Save | clear by 2 px | clear by 16 px |
| **Recover twice, 200, Save** | other **Discard** on the top 8 px; other 28 px safe | other Recover on the whole box |
| Recover twice, 260, Save | other Recover, whole box | same |
| Discard twice, 200 or 260, no Save | other Discard, whole box | same |
| **Discard twice, 200, Save** | **clear of the other Discard by 28 px** | **other Discard, whole box** |
| Discard twice, 260, Save | other Discard, whole box | same |

- **How the Discard rows with Save are known.** They are computed, not pressed. With Save there before and after, the list after a Discard is the list after a Recover, which was measured. The pressed Discard is one button step below the pressed Recover: y 548.8 at the base, 419 at the head. The other Discard then stands at 484.8 and at 419.
- **Why the base was safe.** At 1366 x 768 its panel scrolled, and the scrollbar went with the entry. At 1280 x 800 the base's content is about 737 px high and its panel ends at 752. By that computation it has no scrollbar, and both cases are at the base too.
- **A click just as the list changes.** Where the other entry's buttons stood there is afterwards nothing, or at 260 px Zoom to layer: harmless, at both sides.
- **The third** is outside the list: F2.
- **The pull request's text** is true for Recover as read. Its sentence on Discard is untrue for the case above.

## The cascade
- **Reach.** Every class selected is rendered only in Layers. Nothing outside is reached.
- **What it beats.** `styles.css` loads later but has no rule for these properties on these classes. The new rules beat browser defaults, the `:where()` rules of batch 1, and, by `html`, the divider of `.layers-row`. No rule beats them.
- **Changed and not named in the form's section 2** (none is barred; the pull request names 1 and 2):
  1. The two Opens and Cancel each take a row.
  2. `.recovery-heading` goes from the h2 size to the panel's.
  3. List markers move inside the text.
  4. The words beside the spinner go from 16 to 13.6 px.
  5. A 2 px ring of panel colour surrounds controls on cards.
  6. `overflow-wrap: anywhere` on the entry text and the not-found line.
- **What stays, one by one.** All hold: control sizes; no `order`, reversed direction or grid placement; the three `max-height` with `overflow-y`; `.admission-refusal` and its parts; refusal and warning grounds; `.region-heading`; the face, edge and radius of buttons and fields; no barred property on the region.
- **Refusal on a card.** `.recovery-offer:has(> [role="alert"])` gives the offer the panel's ground, so no refusal box lies on a card. The red border is 2.58 to 1 on the panel, as at the base: not worse. `.crs-assertion-definition-validation` is plain ink, 13.50 to 1 on the card.
- **Focus.** The ring is drawn 2 px inside the control; no card or inset cuts it.
- **Contrast themes.** Card ground, card line and the 2 px ring are dropped; system edges remain. The spinner's four sides take one system colour, so its turn cannot be seen. Its twin does the same.
- **Reduced motion.** The spinner turns, as its twin does and as the form says.
- **Pairs.** The lowest text is the disabled label, 4.66 to 1. Control edge on panel 3.09; field edge on field 3.35; arc on track 3.02; focus ring on card 8.52.
- **The 2.83 to 1.** It is right against the card alone, but the edge never meets the card. In L4-s4-recover-w200-1366-light-before.png the pixels run card, 2 px panel, 2 px edge, panel face. The floor is met where the eye reads the edge.
- **Comments.** Each holds, two with a limit. "Save plus its gap must clear…" works only when Save appears with the answer. "The default h2 forces a scrollbar" was true at 200 px with two entries.

## The walkthrough rows
`frontends/shell/MANUAL-WALKTHROUGH.md` is the only operator walkthrough in the tree.
- **Still hold (24):** A1, A4, B2, I1, I4, U2, W8a, AD1, AD2, AD3, AD4, AE1, AE2, AG1, AG2, AG3, AH1, AI1, AI2, AI3, AI4, AI6, AI7, AI8.
- **AI2 and AI6, by name:** both hold. Neither gives a place or a size.
- **AG1** says "beside the Open buttons". The disclosure stands under them, as at the base.
- **Does not hold: I6.** It puts Cancel next to "Declare this column" and the liveness line beside Cancel. Cancel stands under Open project, and the line under Cancel. It was untrue at the base too; the series did not cause it.

## The other answers
- **The three rules of 2026-12-17.** Records: no sentence hidden, cut or dimmed. Scrolling: no handler, no control replaced. The map: L7.
- **Posture.** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing. The rules hold no import and no address.
- **474, 469, 477, 493.** None adds an element or rule in Layers that these selectors reach. For 474 and 469 I read the style and `App.tsx` diffs on local refs; for 477 and 493 the file lists only.
- **The hint line over the Layers button:** not worse. No rule touches the top bar.
- **Tests that could fail through this series:** `e2e/recover.mjs` (Recover, Discard) and `e2e/reopen.mjs` (the same project), since they click by place. `second-open.mjs` clicks nothing, `admission-remediation.mjs` clicks inside the page, and the three unit files read no style.
- **States no capture shows, from the rules:**
  - Recover in flight: `.recovery-cancel` takes one row and should fit at 200 px.
  - Refusal in an offer: panel ground.
  - The project's offer, entries with Discard alone, more than two entries: the same card.
  - `.recovery-more`, `.recovery-note`, the cancelled note, the validation line, the identifier hint: 0.5rem above.
  - The relink button under a refusal: no rule reaches it, so it still touches the red box, as at the base.
  - Row position alone at a reopen: a card. The late-cancel statement: unchanged.
- **Scripts.** Cites and quotes both end in their PASS line, which neither prints on a path that sets exit code 1. The printed codes went to a background output file that I may not open, so I did not read them.
- **CI at the head.** Product CI — shell ended in success for push and pull request, as did Ported notices; DCO sign-off and Exposure scan ended in success for the pull request.
- **Pictures.** I saw no path under a profile, account or person's name. The layer row shows only the start of a project or data path.

## The findings

**F1. Blocks (Correctness).** After Discard of the first of two entries, the other entry's Discard covers the pressed box whole.
- *Where:* `.recovery-entry > button`; 200 px; Save project there before; 1366 x 768; either theme. Pictures: L4-save-there-recover-w200-1366-light-before.png and -after.png, in ly-base-2 and ly-head-2.
- *Why it blocks:* a second click discards another record, which nothing brings back. At the base that click missed. The series makes the case, neither the page nor the text names it, and ADV-2026-12-28-18 item 4 rules on Recover alone. The pull request says the opposite.
- *How far it weighs:* the same danger is at the base in every other measured layout, and the next piece cures it. Whether the kernel answers inside a double click is not measured.
- *What settles it:* the advisor's ruling on this case, and the words below. No new series and no re-gate.

Words for the pull request; the sentences are not the human's:
1. For the line on Discard: "After Discard, the other entry's Discard covers the pressed box whole at both widths. It does so at the base too, but for one case: at 200 px, with Save project in the panel before, in a window of 1366 x 768. There the base leaves 28 px between them, so this is new. It is computed from the measured boxes, not pressed." *(Clauses: table rows 5 to 7.)*
2. To add to the line on Recover: "At 1280 x 800 the base covers it too, by computation." *(Clause: 737 against 752.)*
3. For "None of the three holds this piece (ADV-2026-12-28-18 item 4)": the ruling that answers F1 is named beside it.

**F2. Does not block (timing).** Save project comes to stand where Cancel stood when an open ends.
- *Where:* `.save-project` at y 146 to 167, Cancel at 138 to 159, x 16, both widths. Pictures: s2-open-w260-1366-light.png, L3-geo-w200-1366-light-first-frame.png.
- *What it does:* a click on Cancel just as the open ends presses Save project. After a reopen, that saves with no folder picker. At the base the click met nothing, or Open project after Open GeoParquet at 260 px.
- *What settles it:* a line in the pull request, and a lead for the next piece.

**F3. Documentation, before the merge.** PAIRS.tsv calls the L3 pictures "first picture with Cancel". Eight of the 16 plain ones show none:
- base: geo-w200-1280, project-w260-1280, project-w200-1366, project-w200-1280;
- head: geo-w260-1280, geo-w200-1280, project-w200-1366, project-w200-1280.

Their LINES-DRAWN copies are the same. L3 rests on the boxes, not on these. Say so where the captures are filed.

**F4. Documentation.** The pull request does not name changes 3 to 6 of the list under The cascade. One line settles it.

**F5. Documentation.** Row I6 needs the advisor's words.

## What I did not check
- No app, build or test was run. F1 and the 1280 x 800 statement are computed.
- The raw readings behind the page: I listed the tester's run folder once by name, which was outside the folders you named, and opened nothing in it.
- What a second Recover does to the first record's kept changes.
- How I read the pictures: panel crops in light; dark against light, and 1280 against 1366, by pixel script. Five whole windows by eye.

REPORT PATH: state/consults/gates/2026-12-30-layers-insets-cards-and-the-spinner-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
