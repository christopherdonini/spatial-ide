# Layers takes the finishing pass's form look: insets, spacing, cards, and the spinner while a file opens

Short form, filed by the custodian before any change, append-only once filed: its draft with the changes of ADV-2026-12-27-61 items 1 and 3. Node: `the-spinner-in-layers-draws-nothing-while-a-file-opens` for the spinner, `finishing-pass-the-shell-brought-to-the-reference-look` for the rest.

```
Authority: ADV-2026-12-27-61 items 1, 3 and 5; ADV-2026-12-27-59 item 5; ADV-2026-12-27-23 items 4 and 6; piece 8 and point A5 of the study of 2026-12-27.
Scope: frontends/shell/src/look.css alone; at most 150 lines, added plus removed.
Change: the blocks of Layers that have no rule of style get an inset, a distance to their neighbours and the card look, and the spinner that stands beside "opening" is drawn.
Tests+mutation: no test is added, since no unit test sees a style; section 3 names what is measured, with the change that would make each reading fail.
Out-of-scope: ADR, security, wire, guarantee: none touched. No string, element, class, id, role or aria attribute changes.
```

## 1. Why it is not of the light lane

- An inset or a distance moves a button, and the lane moves none (ADV-2026-12-27-23 item 4).
- The spinner shows something that is not shown today (item 6 there).

## 2. What changes

**Which blocks.** Without any rule today: `.save-project`; `.recovery-offer` and its parts; `.admission-open-liveness` with its spinner; `.admission-open-cancelled-note`; `.admission-declare-identity` with its first line; `.admission-reopen-question` and `.admission-reopen-not-found`; `.admission-row-position`; the parts of `.crs-assertion-form` and `.identity-declaration-form` but for their scroll boxes. With a rule today, colours only: `.layers-row`, `.admission-carried-option`, `.open-during-export-ask`, `.late-cancel-statement`.

**What they get**
- *Inset:* a block that stands at the panel's edge gets the 1rem that `.admission-panel` and `.layers-row` have.
- *Distance:* 0.5rem between a block's lines and its buttons, and between buttons that stand side by side.
- *Card:* a question, an offer and a form get the ground, line and radius that batch 3 gives the cards of the Inspector.
- *Spinner:* `.admission-open-liveness-spinner` takes the look of `.scan-liveness-spinner`, its twin in the filter panel, the turning included. Neither style sheet has a rule for the system's setting for reduced motion today: the twin turns under that setting, and this spinner turns too.

**What stays**
- *The size of every control:* width and height, at the panel widths of 200 px, 260 px and the default. A control moves; it does not grow, shrink or wrap where it does not wrap today.
- *The order:* no `order`, no reversed direction, no placement by grid lines. What is read first and reached first by Tab is what is seen first.
- *The CRS definition* stays whole behind its scroll (ADR-026): the three `max-height` with their `overflow-y` are not touched, and no line is clamped or cut.
- *`.admission-refusal` and its parts,* and every ground that marks a refusal or a warning: piece 11.
- *Buttons and fields* keep the look of batch 1. `.region-heading` belongs to the piece on tabs and headings.
- Barred on the region: `transform`, `filter`, `opacity`, `isolation`, `contain`, `will-change`, `z-index`. The spinner alone turns.

**What the spinner says.** That an open is under way, which the words beside it say already. It shows no share and no time (ADR-018). It stands only while its element does: from the open's first notice until it ends.

## 3. What is measured, by the project's tester, at base and head

States: nothing open; a file open; an open in flight; a recovery offer with two entries; a missing CRS; a missing identity, with and without the choice by row position; a reopen's question; a file not found; an open while an export runs. Each at 200 px, 260 px and the default width, at 1366 x 768 and 1280 x 800.

| | Registered | It would fail if |
|---|---|---|
| L1 | Every button, field and `summary` keeps its width and height | an inset made a button's text wrap at 200 px |
| L2 | No block of Layers touches the panel's edge, and none runs past it: no sideways scroll that is not there today | an inset were added to a fixed width |
| L3 | **After a click on either Open button, no other control stands where the pointer is.** The box of Cancel, once it appears, overlaps neither Open button's box from before the click | the new distances pushed Cancel under the pointer, so that a double click opened and cancelled |
| L4 | The same for the reopen's question and for Recover and Discard: no answer comes to stand where the control pressed before it stood, unless it does so at the base | a shorter block above moved Discard to where Recover was |
| L5 | The whole CRS definition can be scrolled to its last line at 200 px | the card cut its box |
| L6 | The spinner is drawn, and turns, while an open is in flight; it is gone in every other state | its rule named another class |
| L7 | The map has the same width and height in every pair of captures | a rule reached the region itself |

**At the final head, once:** `App.layout.test.tsx` (R5, R8), `RecoveryOffer.test.tsx`, `StudioLayout.test.tsx` (SB1, SB2), and the suites `e2e/admission-remediation.mjs`, `e2e/reopen.mjs`, `e2e/recover.mjs`, `e2e/second-open.mjs`. CI is the full run for the commit.

## 4. The human's three rules of 2026-12-17

- *Which records an operation uses:* no sentence is hidden, cut or dimmed below today; the lines on a carried choice and on identity stay beside their button.
- *Scrolling never changes a control that is not open:* no handler and no control is replaced.
- *Opening a tool never moves the map:* Layers has its own scroll and its width does not follow its content; L7 measures it.

## 5. Gate and order

- One gate, the reviewer (AUTONOMY section 40, (iii)): routine product code in one module, under 260 lines. The reviewer reads the captures, computes each pair of colours (4.5 to 1 for text, 3 to 1 for an edge that a control needs and for a mark of state), and says for each registered line whether it held.
- The reviewer searches the walkthroughs for rows that describe a look this piece changes, lists them, and says for each whether it still holds. A row that no longer holds gets its new words from the advisor before the merge (ADV-2026-12-27-61 item 1).
- It is written after the piece on the looks that tell a state and from that piece's last series, since both change `look.css`; its pull request opens after that one has merged.
- No file of pull requests 469, 477, 474 or 493 is touched.

## 6. As ruled (ADV-2026-12-27-61 item 3)

1. Astra writes it, in an assignment of its own, with two previews.
2. A fault of L3 or L4 that stands at the base, and that the piece neither makes nor worsens, is written down as a lead of its own and does not hold the piece.

## Amendment 1, 2026-12-30 (post-result, closing): pull request 521 at 761c293f45ee34b9ecea2835e8a1196f92a8f363

- **Size:** `frontends/shell/src/look.css` alone, 149 lines added, none removed.
- **The one gate, the reviewer:** FAIL, one blocking finding, F1, classed as correctness: `state/consults/gates/2026-12-30-layers-insets-cards-and-the-spinner-build-gate-reviewer.md`. L1 to L3 and L5 to L7 held. L4 did not hold in two cases, both at 200 px with Save project in the panel before; one was ruled before (ADV-2026-12-28-18 item 4), the other is F1.
- **The ruling:** ADV-2026-12-30-11: F1 does not hold the piece, on three conditions; the words of five places in the pull request's text; one read by the same reviewer. No line of the series changed after the gate.
- **That read:** PASS WITH NOTES: `state/consults/gates/2026-12-30-layers-insets-cards-and-the-spinner-second-read-reviewer.md`.
- **Changed and not named in §2:** the six of the gate's report, section "The cascade"; the pull request names them.
- **The tests of the final head:** `state/consults/gates/2026-12-30-layers-insets-cards-and-the-spinner-final-tests-tester-report.md`.
- **The captures:** `state/consults/gates/2026-12-30-layers-insets-cards-and-the-spinner-captures/`.
- **Walkthrough row I6** has its words by item 5 of that ruling and gets them in a light batch after the merge. It was untrue at the base too.
- **CI at that head:** eight rows, all green; the shell's own job twice, 163179252654 and 163178978838.
