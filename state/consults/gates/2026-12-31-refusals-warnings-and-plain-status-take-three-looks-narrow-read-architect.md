VERDICT: PASS WITH NOTES - form-draft-5.md, read against main @ e8e583d06: my findings are closed and nothing blocks; two corrections of words, M1 and M2, are to be entered before the form is committed.

REPORT PATH: state/consults/gates/2026-12-31-refusals-warnings-and-plain-status-take-three-looks-narrow-read-architect.md

M1 and M2 change no design and are not the human's wording. Entered unchanged, they need no further read from me.

## 1. My findings

My report holds F1 to F8. There is no F9.

- **F1:** closed. Section 5 names both paths, the third-path condition and the wait on the status path. The advisor took the first way (ADV-2026-12-31-49 item 1).
- **F2:** closed. The Whole dataset sentence has its row in 2.3.
- **F3:** closed. Section 1 is narrowed, and 2.4 lists the elements not touched.
- **F4:** closed. Section 3 has the edge of the strip's buttons, `.feature-notice`, and each other row of 2.3.
- **F5:** closed. R2 takes the change to another sentence.
- **F6:** closed. Four comments are named.
- **F7:** closed. Section 2.1 speaks of the contrast theme.
- **F8:** closed. Section 0 speaks of every piece merged by then.

## 2. The reviewer's pairs against the code

- **N1, true in substance, one clause too wide (M2).** `bootstrap.tsx` imports `look.css` and then `styles.css`, so a bare class of equal weight loses. Beginning with `html` wins over every single-class rule of 2.3, and two classes for "plain" beat the warning's one. But not every rule of `look.css` begins with `html`: the button defaults and the rings on cards do not.
- **N2, right on the carrier, unclear on two points (M1).** `.attention-strip` does carry the red, and `.canvas-session-ended` has no rule. But `.canvas-refusal` has a ground and a text colour of its own as well, in both places. And "keeps the border it has" can be read as keeping today's colour.
- **N3:** true. `NO_VIEW_NOTICE` in `saveProject.ts`.
- **N4:** true. I found each added class in its component, and each can state what the list says. The piece gives none of them a new look.
- **N5:** true. 2.76 and 3.09 agree with my own figures. The rule for buttons on cards in `look.css` is the same ring. It is a shadow, so no box changes, and it fits inside the strip's padding, so the strip does not clip it. The focus ring is drawn inside the button and is not covered. It meets my F4 and contradicts nothing.
- **N6:** true. `onResize` in `WorkingCanvas.tsx` calls `reportViewport` when a larger map uncovers ground, and that reaches `onViewportChanged`. It is a second beginning of path (a), with the same end after the same wait. It is not a third path, so the ruling on (a) covers it.
- **N7:** true. In `residencyStatusText`, a `settled` that is absent, and facts that count none, both give the whole-view sentence.
- **N8:** sound. It is the only check of my F7.
- **N9:** true. `e2e/colour.mjs` and `Legend.test.tsx` read legend swatches only.
- **N10:** right. `e2e/conditions.mjs` reads the strip and Problems.
- **N11:** right. The first test of `App.viewShown.test.tsx` already takes the whole-view sentence to the not-loaded one with the item standing, which is what R2 needs.
- **N12:** true, and more careful than my own words "gain in strength". See the first note.

None of them undoes one of my words, a rule of docs/01, or an ADR. ADR-010 rule 5 is not touched: no cache and no commit is concerned.

## 3. Two places on one matter

One case, and M1 closes it. Section 2.1 and the row of `.admission-refusal` give a refusal's border the new edge colour. The words of N2 can be read as leaving today's `#a33` on the block inside the session's message. On the new ground that would be about 2.30 to 1 by my computation, against 4.71 for the approved edge.

## 4. Section 7

Files, tests and ceilings are right. The sum is 238 in six files. The ring of N5 and the rules for the strip fit in 90 lines. `App.viewShown.test.tsx` can take R2 within 45.

## Findings

**M1, correctness.** Does not block, since the row of `.admission-refusal` already gives the answer. Enter before the commit.

OLD
```
In the strip the edge is drawn once, on the strip; the refusal block inside the session's message keeps the border it has
```
NEW
```
`.canvas-refusal` has a ground and a text colour of its own today, and both it and the strip take the refusal's. In the strip the edge is drawn once, on the strip; in Problems each `.canvas-refusal` draws its own. The refusal block inside the session's message keeps its border, at the width it has and in the edge colour of section 2.1
```
Clause check: `.attention-strip`, `.canvas-refusal` and `.admission-refusal` in `styles.css`; `ConditionView.tsx`, which draws the same `.canvas-refusal` in both places and puts `RefusalBlock` inside the session's message.

**M2, wording.** Does not block. Enter before the commit.

OLD
```
so each new rule in `look.css` begins with `html`, as that file's other rules do; a bare class there would lose.
```
NEW
```
so each new rule in `look.css` that changes a colour set in `styles.css` begins with `html`, as that file's rules of the same kind do; a bare class there would lose.
```
Clause check: the import order in `bootstrap.tsx`; `html .status-bar` and `html .publish-class-words` in `look.css`, each over a colour set or inherited from `styles.css`.

## Notes, none of them a finding

- **For the advisor.** ADV-2026-12-27-61 item 4 asks that the strength of the Export sentence on a filter's scope does not fall below today's. By the reviewer's figures its text goes from 14.80 to 8.43 to 1, while it gains a warning's colour and a ground of its own. I read the condition as met, because the sentence stands out more from the text around it and stays well above 4.5 to 1. The advisor should say so, or put it on the list for the sitting.
- **For the worker.** The strip scrolls when its message is long. An inset edge on it is painted under its content, so `.canvas-refusal` with an opaque ground can cover the top or bottom line while it is scrolled. The side lines stay. The tester's capture of the strip with more than fits should show it.
- **For the tester.** R7 is best made by the web view's own emulation of a contrast theme, not by changing the machine's setting.
- The form's commit still waits for the filing of the human's approval (ruling, item 6). Its first Authority line names that file.

## What I did not establish

- I ran nothing. How any of this looks, and whether the scrolled strip hides an edge line, is read from the rules and not seen.
- I read the changed places. The rest of the form I read only for contradictions with them.
- I did not try the reviewer's new words for walkthrough rows U9 and K3. The ruling places them before the merge.
- I did not look for another piece in work that touches `App.viewShown.test.tsx` or `look.css`.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
