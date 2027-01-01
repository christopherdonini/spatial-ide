VERDICT: PASS WITH NOTES — main @ e8e583d06, the uncommitted draft form-draft-4.md: no finding blocks; twelve corrections of words, given below, are to be entered before the form is committed.

REPORT PATH: state/consults/gates/2026-12-31-refusals-warnings-and-plain-status-take-three-looks-form-gate-reviewer.md

All of this is by reading, plus one script for the ratios. I ran no test, mutation or app.

## 1. Section 2.3 against the code

Every class stands where its row says, and "Today" is right in every row. The form names no selector, so whether a row loses depends on how the build writes it. `look.css` loads before `styles.css`, so a bare class loses to the equal rule there. That holds for:

- `.residency-status`
- `.scan-incomplete, .selection-ended, .attributes-not-held`
- `.feature-notice`, `.canvas-refusal`, `.attention-strip`
- `.admission-refusal`, `.publish-notice`, `.publish-filter-scope-sentence`
- `.error-banner`, `.origin-mismatch-state`, `.console-entry-unclassified`

With `html` in front (`html .residency-status`), which is that file's own habit, none loses. No rule of `styles.css` on the ground, text or edge of these is stronger than one class. The plain rule must also beat the warning rule on the same element (N1).

The strip's row names the wrong carrier. The red is on `.attention-strip`; `.canvas-session-ended` has no rule in either stylesheet (N2).

"The project was not saved." also exists without a colon (N3).

## 2. What stands in no row

These can state a limit, a failure or something missing, and are in neither 2.3 nor 2.4:

- `HoverReadoutView.tsx`: `.hover-readout-below-resolution`.
- `FeatureTab.tsx`: `.feature-last-click-below-resolution`, `.feature-attributes-unprojected`, `.feature-attributes-none`, `.feature-status`, `.feature-in-view-not-drawn`, `.feature-outside-view`.
- `PublishPanel.tsx`: `.publish-cancelled`, `.publish-class-words`, `.publish-summary-detail`.
- `OpenDuringExportAsk.tsx`: `.late-cancel-detail`.
- `RecoveryOffer.tsx`: `.recovery-answered`.
- `regionParts.tsx`: `.status-scale`, when it gives no scale.
- `ConsolePanel.tsx`: `.console-truncated-reason`.

N4 adds them. The table of the strip's lines in 2.4 leaves out no line of the three notice routes.

## 3. Contrasts

| Pair | Ratio |
|---|---|
| Refusal text on its ground | 11.69 |
| Refusal code, drawn at 0.75 opacity | 7.20 |
| Refusal edge on its own ground | 4.71 |
| Refusal edge beside panel / card / page | 5.28 / 4.82 / 5.81 |
| Refusal edge beside top bar / status bar / field / command surface | 5.44 / 5.50 / 5.72 / 5.22 |
| Warning text on its ground | 8.43 |
| Plain text on the status bar | 8.14 |
| Amber line on the refusal ground | 8.38 |
| Button text on its face | 14.77 |
| Button edge on its own face | 3.09 |
| **Button edge beside the refusal ground** | **2.76** |
| Focus ring beside the refusal ground / the button's face | 8.32 / 9.32 |

The form's four figures are right. One pair misses its floor: section 3 asks 3 to 1 for each button's edge in the strip, and the approved ground gives 2.76. The form names no means to reach it. `look.css` already has one for buttons on cards, a 2 px ring of the panel's colour outside the button (N5). It adds no colour and changes no box.

## 4. The sentence that becomes quiet

**I found no third path.** I read every writer of the status: the arm session's end-of-emit, and in `App.tsx` the reset at a new dataset, the status callback, delivery complete, query issued, and the ceiling. I excluded these:

- a batch that fails to decode, and a tile that failed or was dropped
- a truncated cover, and an evicted row
- Apply, Clear and Cancel inside the wait
- a session that ended, and a first look that failed after tiles

**The two paths.** (b) is as item 90 has it. (a) is as the code has it, but it also begins when the map is made larger: `onResize` in `WorkingCanvas.tsx` reaches `onViewportChanged` too (N6).

For the record only: a lost WebGL context has no handler. The map would go blank and the sentence would stand. It is not a path of the status and not ordinary use.

**The planned tests.**

- R1 turns red if another sentence took the plain look, and if this sentence kept the warning.
- R2 turns red if the class does not reach the element.
- If the class stands but a stylesheet rule loses, no test turns red. Only the tester's captures show it.

**The choice** is made from the kind and its sub-state, not from the text. That is safe. A new kind does not compile, but a new value of `settled` would, so R1 is what holds the two functions together. R1 should name two more cases: `settled` absent, and facts of no unread rows and no more rows. Both return the whole-view sentence today (N7).

## 5. Tests and comparisons

By reading, each of the three named changes turns its test red. A build could still get these wrong with all of them green:

- A rule that loses to `styles.css`: captures only.
- The look under a contrast theme: nothing covers it (N8).

No test of today must change. The suites find these elements by one class, which stays. The one comparison of a whole class string, in `App.command.test.tsx`, is of the command list.

"No suite reads a colour" is not so: `e2e/colour.mjs` and `Legend.test.tsx` read legend swatches (N9).

`e2e/conditions.mjs` reads the strip and Problems, and is missing from section 9's suites (N10).

The test in the app fits 45 lines only in an existing file. `App.viewShown.test.tsx` already takes the whole-view sentence to another one (N11).

## 6. Contrast themes, and people who see no colour

No message is told by colour alone; each has its words. In a contrast theme the grounds and inset edges go. The real borders stay in system colours: `.admission-refusal`, `.console-entry-unclassified`, and the amber line. No existing `forced-colors` rule touches a changed class. The form's sentence on this is right. The build must not use `forced-color-adjust: none` or a gradient for a ground.

## 7. Ceilings

| File | Ceiling | Judgement |
|---|---|---|
| `look.css` | 90 | right |
| `residencyStatus.ts` | 25 | right, tight |
| `App.tsx` | 6 | right |
| `residencyStatus.test.ts` | 60 | right |
| one test file of the app | 45 | right only in an existing file; too low for a new one |
| `MANUAL-WALKTHROUGH.md` | 12 | right; each row is one line |

The sum, 238 in six files, is right.

## 8. Walkthrough rows

- **Still hold:** OVERCEIL', A8, B2, D2, D3, E3, E5, H1, I1, I4 and AH1 describe a red banner or red border, and the edge stays red. E4.5 and M7 say that no red banner appears. K2 names no colour.
- **History, left alone:** the recorded result of K3.
- **No longer hold:** K3 and U9.

I found no entry in `KNOWN-LIMITATIONS.md` that describes one of these colours.

U9, OLD:
```
The banner and its text are legible in both themes. The colours are placeholders: record the colours you want, or "keep". |
```
U9, NEW:
```
The strip has a dark red-brown ground, light text and a red edge, the same in both themes, and its text is legible. Record "keep", or the colours you want. |
```

K3, OLD:
```
**Look at the status line's own background color across both K2 and this step — it has not changed** (same dark red, `.residency-status`, unconditional on which of the two texts is showing). **Judge — the tone question named for this Part:** does an alarm-red background on a state that is telling you everything rendered successfully ("Showing all features in view") read as wrong or alarming — the same visual weight as K2's genuinely-partial state — or does the wording alone carry enough distinction that the shared color doesn't mislead? This was left open at P4 (out of that phase's scope) rather than silently resolved either way.
```
K3, NEW:
```
**Compare the look of the status line in K2 and in this step.** K2's sentence is amber text on a dark brown ground, the look of a warning. This one is plain grey text with no ground of its own. **Judge:** does this line read as calm, and does K2's read as a warning and not as an error? While you move the map, and for a moment after, the plain line can stay over ground that is not loaded yet; that is known and is not a finding.
```

## 9. The human's three rules of 2026-12-17

1. **An operation says which records it will use:** kept. The export sentence keeps its words and its place.
2. **Scrolling changes no closed control:** kept. No handler changes.
3. **Opening a tool does not move the map:** kept. The map's box is compared.

"Gains in strength" is more than the figures show: the text goes from 14.80 to 8.43 to 1, while it gains a warning's colour and ground (N12).

## 10. Security posture

- (a) What the app exposes, docs/09: changes nothing.
- (b) How the data plane admits a consumer, ADR-019 and ADR-020: changes nothing; the origin-mismatch block changes only its colours.
- (c) What the page may call: changes nothing.

These rest on the form's list of files, none of which holds a command, a port, an origin check or a ticket apart from `App.tsx`, where one class is added.

## Findings, with their words

None blocks.

**N1, correctness.** Say how the rules win.
OLD:
```
`styles.css` is not changed.
```
NEW:
```
`styles.css` is not changed. It loads after `look.css`, so each new rule in `look.css` begins with `html`, as that file's other rules do; a bare class there would lose. The rule for "plain" names both classes of the status item, so that it beats the warning's.
```

**N2, correctness.** Name the element that carries the red.
OLD:
```
(`.canvas-refusal`, `.canvas-session-ended`)
```
NEW:
```
(`.attention-strip`, which carries the ground and the text; `.canvas-refusal`, in the strip and in Problems; `.canvas-session-ended`, which has no rule of its own). In the strip the edge is drawn once, on the strip; the refusal block inside the session's message keeps the border it has
```

**N3, wording.**
OLD:
```
| "The project was not saved: …", "This folder
```
NEW:
```
| "The project was not saved: …", "The project was not saved.", "This folder
```

**N4, wording.** Four additions to the lists of 2.4.
OLD:
```
`.recovery-entry-text`, `.recovery-more`.
```
NEW:
```
`.recovery-entry-text`, `.recovery-more`, `.recovery-answered`.
```
OLD:
```
could not be audited, `.late-cancel-statement`.
```
NEW:
```
could not be audited, `.publish-summary-detail`, `.publish-class-words`, `.publish-cancelled`, `.late-cancel-statement`, `.late-cancel-detail`.
```
OLD:
```
`.console-error`, `.jobs-not-cancelled`,
```
NEW:
```
`.console-error`, `.console-truncated-reason`, `.jobs-not-cancelled`,
```
OLD:
```
`.hover-readout-session-ended`, `.status-source-watch`.
```
NEW:
```
`.hover-readout-session-ended`, `.feature-last-click-below-resolution`, `.hover-readout-below-resolution`, `.feature-attributes-unprojected`, `.feature-attributes-none`, `.feature-status`, `.feature-in-view-not-drawn`, `.feature-outside-view`, `.status-source-watch`, `.status-scale` when it gives no scale.
```

**N5, correctness.** The button's edge misses 3 to 1.
OLD:
```
so that no box changes. Under a contrast theme
```
NEW:
```
so that no box changes. A button that stands on a refusal's ground has a ring of 2 px in the panel's colour outside its edge, drawn as a shadow, as buttons on cards have: its edge is 2.76 to 1 beside the refusal's ground and 3.09 beside the panel's colour. Under a contrast theme
```

**N6, correctness.** Path (a) has a second beginning.
OLD:
```
(a) While the view moves, and until
```
NEW:
```
(a) While the view moves or after the map is made larger, and until
```

**N7, evidence.**
OLD:
```
with and without rows that were not placed: the look
```
NEW:
```
`settled` absent among them, with rows that were not placed, without them, and with facts that count none: the look
```

**N8, evidence.**
OLD:
```
the ratios by the reviewer's script, buttons and focus ring in the strip among them (R6).
```
NEW:
```
the ratios by the reviewer's script, buttons and focus ring in the strip among them (R6); at head, one capture under a contrast theme of the strip, a warning and the plain line, each with its words legible (R7).
```

**N9, wording.**
OLD:
```
no suite reads a colour, so none fails on one.
```
NEW:
```
no suite reads the colour of a message, so none fails on one; two read the colours of the legend, which do not change.
```

**N10, evidence.**
OLD:
```
`e2e/selection.mjs`, `e2e/layout.mjs`,
```
NEW:
```
`e2e/conditions.mjs`, `e2e/selection.mjs`, `e2e/layout.mjs`,
```

**N11, wording.**
OLD:
```
| one test file of the app | 45 |
```
NEW:
```
| `frontends/shell/src/App.viewShown.test.tsx` | 45 |
```

**N12, wording.**
OLD:
```
keeps its words and gains in strength;
```
NEW:
```
keeps its words and its place and takes the look of a warning;
```

## What I did not establish

- How any of it looks on a screen, under either theme or a contrast theme.
- The texts that `.console-outcome` can show; the worker should read them for section 0's list.
- Whether the plain look agrees with docs/01 and ADR-010 rule 5 on completeness. I did not read them for this; the form gives that question to the architect.
- I did not open docs/09, ADR-019 or ADR-020 again for point 10.
- Elements added by pieces that merge after this commit.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
