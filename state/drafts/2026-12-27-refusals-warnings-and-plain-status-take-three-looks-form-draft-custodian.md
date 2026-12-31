# Refusals, warnings and plain status take three looks, and "Showing all features in view" no longer looks like a warning

Draft of a form, by the custodian, 2026-12-27, ordered by ADV-2026-12-27-59 item 5. Not in force. **Its colours are the human's:** the values below are the study's recommendation, standing as placeholders until their answer to the draft ADV-2026-12-27-60 is filed. Nothing is built before that, before the advisor's ruling on this form, and before its two gates. Node: `finishing-pass-the-shell-brought-to-the-reference-look`.

**The full form and both gates** (AUTONOMY section 40, (ii)): the piece changes how the user is told about the state of their data. This draft gives its substance; the template's sections are filled when the questions of section 7 are ruled.

## 1. What is wrong today

- One look serves every message of the status item. "Showing all features in view", which is good news, stands in the same red as "parts of this view are not drawn".
- The human asked twice, as the study gives it in its decision H2: that the banner "gets better colours" (`O-07-WALKTHROUGH-2026-10-05.md`), and of that status item "maybe yellow might be a better color?" (the walkthrough's result for row K3).
- The strip and the status items still follow the system's theme, in a window that is dark for everyone.

## 2. The three looks

| Look | Ground | Text | Edge | Where |
|---|---|---|---|---|
| Refusal | `#3b1f22` | `#f7dedb` (11.69 to 1) | `#d9736b` (5.28 to 1 on the panel) | the attention strip and `.canvas-refusal`, `.admission-refusal`, `.publish-notice`, `.error-banner`, `.origin-mismatch-state`, `.console-entry-unclassified` |
| Warning | `#33291a` | `#f5bd75` (8.43 to 1) | none | `.residency-status` where anything is missing or unsure, `.scan-incomplete`, `.selection-ended`, `.attributes-not-held`, `.feature-notice`, `.publish-filter-scope-sentence` |
| Plain | none | muted `#a8b2c0` (8.14 to 1 on the status bar) | none | `.residency-status` where the view is whole |

- A warning's ground is 1.22 to 1 on the status bar: the colour of its text and its words tell it, not the ground. No message is told by colour alone, since each one is a sentence.
- `.origin-mismatch-state` keeps its amber line and stands above the error banner, as today.

## 3. Which message is plain

**The rule stands in one place:** a function beside `residencyStatusText`, over the same state, with a `switch` that names every kind, so that a new kind does not compile until somebody has decided its look.

- **Plain** only where the sentence shown is "Showing all features in view." with its count, and nothing else is said beside it that takes something back.
- **Warning** for all else: over the budget, a ceiling reached, paused, part failed, given up, a first look that failed. In doubt, warning.
- **It is written on the state as it is after pull request 474,** which changes `residencyStatus.ts` and lets the line speak of rows that were read and not placed. A view with such rows is not plain.

The element keeps the class `residency-status`, which 53 lines of the app suites name; a plain message has a second class beside it.

## 4. Files

`frontends/shell/src/look.css`; `frontends/shell/src/residency/residencyStatus.ts` and its test; `frontends/shell/src/App.tsx` (one attribute) and one test; `frontends/shell/MANUAL-WALKTHROUGH.md` (row U9, new words by the advisor). About 170 lines. `styles.css` keeps its four variables and its theme block; the piece that takes out what `look.css` outweighs removes them. Two comments in `look.css` say that the strip and the status items follow the system's theme and that the strip can be light: both become untrue here and are corrected in the same commit.

## 5. What must not change

- **Every word,** and which message stands when. No message is hidden, moved, shortened or given another place in the order.
- **The size of the map and of every item:** in the strip, the refusals and the status items no font, weight, padding, margin or border width. An edge is an inset shadow where no border stands today.
- `role="status"` and `role="alert"` as they are.
- Refusals stay red-edged, as rows of the walkthrough say.
- The exported page is not touched.

## 6. Tests and what is measured

| | Registered | The mutation or change that fails it |
|---|---|---|
| R1 | A unit test over every kind and every sub-state of the status: plain for the whole view alone, warning for each other one | "partial" is treated as whole |
| R2 | A unit test in the app: the second class stands on the element while the whole-view sentence stands, and is gone in the same commit as the sentence | the class is taken from the last settled state and not from the one shown |
| R3 | A unit test: with a row read and not placed the message is not plain | the rule reads the budget alone |
| R4 | Every text pair at 4.5 to 1, and the refusal's edge at 3 to 1, on each ground where it can stand; the buttons and the focus ring inside the strip too | by the reviewer's script |
| R5 | Every box of the strip, the items and the map as at the base, with one and with several messages standing | a border in place of the inset line |
| R6 | Captures of each kind, under both system themes: the pairs are the same | a theme block that still wins |

The suites `e2e/selection.mjs`, `e2e/layout.mjs`, `e2e/publish.mjs`, `e2e/admission-remediation.mjs` once at the final head. CI is the full run for the commit.

**The human's three rules of 2026-12-17:** no scope sentence changes its words or its strength below today; no control and no handler changes; the map's size is measured (R5).

## 7. Questions for the advisor

1. "Selection ended" and "attributes not held" are neither a refusal nor something missing on the map. Warning, as here, or plain? Recommended: warning, since each says that something the user had is gone.
2. The sentence on a filter's scope at Export has a red ground today. Warning, as here? Recommended: yes; it warns of what will be exported and refuses nothing.
3. Is the piece held for pull request 474? Recommended: yes, for section 3's sake; the drafting is not.
4. The strip holds refusals and other conditions in one box. May it stay one look, the refusal's, until its lines have kinds of their own? Recommended: yes.
