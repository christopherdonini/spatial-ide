# The hint line stays in its box, and Save project does not come to stand where Cancel stood

Short form, filed by the custodian before any change, append-only once filed: its draft with the changes of ADV-2026-12-30-14 items 2 to 5. Nodes: `the-hint-line-runs-over-the-layers-button-and-takes-its-click` and `a-click-on-cancel-as-an-open-ends-presses-save-project`. What is said below of the rules was read in the two style sheets; what is measured is named as such. The rest is a reading that no run has checked.

```
Authority: ADV-2026-12-30-14; ADV-2026-12-28-07 items 3 and 4; ADV-2026-12-30-11 items 4 and 8.
Scope: frontends/shell/src/look.css alone; at most 40 lines, added plus removed.
Change: the two lines in the top bar that say what a click does keep their full width, and the command field beside them gives way; Save project gets a larger distance from the block above it.
Tests+mutation: no unit test sees a style; section 3 names what the project's tester measures, with the change that would make each reading fail.
Out-of-scope: ADR, security, wire, guarantee: none touched. No string, element, class, id, role or aria attribute changes.
```

## 1. Why

- **The hint line.** Its words do not wrap, and its box may shrink below them (`min-width: 0` on `.tool-switch`). Measured in the second preview of the looks that tell a state: at 1366 x 768 and at 1280 x 800 the words run past the box and over the lower left part of the Layers button. They cover part of its shortcut, and a click there does nothing.
- **Save project.** Cancel stands under Open project while an open runs. When the open ends, Cancel goes, and Save project moves up to where it stood. A click on Cancel at that moment presses Save project. After a project was opened again, that saves with no folder picker.

## 2. What changes

- **The top bar.** The block with the tool buttons and the hint line does not shrink. What gives way is the command field, which has a least width today, 6rem, and never goes below it. It is the one control of this piece whose size changes, and the pull request's text says so. The bar stays one row of the same height.
- **Where a window is too narrow for both,** the words end at the edge of their own box and never lie over a control. Where this one file can do it, the cut is marked with the browser's own mark for cut text, so that a reader sees that words are missing. If it cannot be done in this file, the writer says so and the cut stays unmarked. A second row in the bar is not taken: it would make the map smaller at every size.
- **Save project** stands so far below the block above it that its box begins below the place where Cancel's box ended. By the rules that is one further distance of 1rem; the writer works it out, the tester measures it.
- **What stays:** the size of every control but the command field; the order; the paint order of the hint line; every colour. No rule on the pointer (ADV-2026-12-28-07 item 3). None of `transform`, `filter`, `contain`, `z-index`.

## 3. What is measured, by the project's tester, at base and head

At 1366 x 768 and 1280 x 800, and once at 1024 x 768. Layers open and closed. Layers at 200 and 260 px for S1 to S4.

| | Registered | It would fail if |
|---|---|---|
| T1 | At the two points of that preview, the element met is the Layers button, and a real click there works it, open and closed | the block could still shrink |
| T2 | At the first two sizes every word of both lines is seen whole and lies inside the box of the hint line, with Navigate active and with Select active and its four modes shown | the box were cut and not widened |
| T3 | At 1024 x 768 no word lies over a control; a cut line carries the browser's mark, or the writer has said why not | the words were free to run on |
| T4 | The command field takes a click and typing at every size; its width at base and head is given; its list and its note open where they do at the base | it were pushed out of the bar |
| T5 | The bar has the same height, and the map the same width and height, in every pair | a line wrapped |
| T6 | The widest window, to the pixel, at which a word of either line is cut: at the base, where cut means over a control or past an edge, and at the head | it is a reading, held to no value: the advisor gives the words for the limitations list from it, before the merge |
| S1 | After an open ends, Save project's box overlaps no part of Cancel's box from before: after Open GeoParquet, after Open project, and with a file open before | the distance were smaller than Cancel's height |
| S2 | The same for every other control that the end of an open brings: the forms for a CRS and for an identity, the question of a reopen, a file not found | a form began higher than today |
| S3 | After Recover, no control stands where the pressed Recover stood, unless it does so at the base: with Save project in the panel before, and without | the larger distance moved the entries under the pointer |
| S4 | No sideways scroll in Layers that is not there at the base | |

**At the final head, once:** `App.layout.test.tsx`, `App.command.test.tsx`, `RecoveryOffer.test.tsx`, `StudioLayout.test.tsx`, and the suites `e2e/command-bar.mjs`, `e2e/layout.mjs`, `e2e/admission-remediation.mjs`, `e2e/recover.mjs`. CI is the full run for the commit.

## 4. The human's three rules of 2026-12-17

- *Which records an operation uses:* both lines on what a click does are seen whole at the two sizes the project measures, which today they are not. In a narrower window they are cut, with a mark where the style sheet can give one, and the limitations list says from which width.
- *Scrolling never changes a control that is not open:* no handler and no control is replaced.
- *Opening a tool never moves the map:* the bar keeps its height and Layers its width; T5 measures it.

## 5. Gate, base and order

One gate, the reviewer. The added agent writes it, with two previews; a third needs the advisor's word.

- **The base of the series and of the previews** is main's tip on the day of the assignment. The recovery list's piece changes no style file, so the series applies to main before and after it.
- **In the previews S3 is a lead only.** The recovery list still stands there as it is today.
- **The pull request opens on the first main that holds the recovery list's piece.** The final captures, S1 to S4 among them, are taken there, and they are the evidence of this piece.
- **While this piece is out no other work changes `look.css`.**

## 6. What stays with the human

The two lines are sentences of the human's. No word of them changes. That they are seen whole at the two measured sizes, and cut in a narrower window, is on the list for the human's next sitting.

## Amendment 1, 2026-12-30: one file more, by a ruling (class 9)

The pull request holds one commit after the two of the series, aa61c12c0, written by the custodian, which changes `KNOWN-LIMITATIONS.md` alone: one new item in the words of ADV-2026-12-30-28 item 3, as its item 4 orders (`state/directives/2026-12-30-advisor-ruling-adv-2026-12-30-28-the-hint-line-series-is-final-and-its-limitation.md`). The line on the style file alone and the 40 lines are those of the series.

## Amendment 2, 2026-12-30 (post-result, closing): pull request 528 at 5a5ca752c9a29b4e97076b8ad435cc96448c7d1d

- **Size:** the series, `frontends/shell/src/look.css` alone, 40 lines added plus removed; `KNOWN-LIMITATIONS.md`, three lines added (Amendment 1).
- **The one gate, the reviewer, at 51f5e7654:** FAIL by words alone, one blocking finding: four clauses of limitation item 129. T1 to T6 and S1 to S4 held. `state/consults/gates/2026-12-30-the-hint-line-and-save-project-build-gate-reviewer.md`.
- **The closing:** the words are not the human's. The reviewer's text for the whole item and the reviewer's sentence for one comment in `look.css` were applied exactly, by AUTONOMY section 31 and ADV-2026-12-30-28 item 3, in commit fdf113303. No rule of style changed after the gated head. The comment stands in the added agent's file and is the custodian's line, by ADV-2026-12-30-36 item 3 (`state/directives/2026-12-30-advisor-ruling-adv-2026-12-30-36-the-hint-line-after-its-gate-and-one-comment-of-its-style-file.md`).
- **One read of those words by the same reviewer, at fdf113303:** PASS WITH NOTES. `state/consults/gates/2026-12-30-the-hint-line-and-save-project-second-read-reviewer.md`. It found one count untrue in the comment under the item; its words for it are in commit 5a5ca752c, the head, by ADV-2026-12-30-37 item 5 with no third read (`state/directives/2026-12-30-advisor-ruling-adv-2026-12-30-37-a-timed-press-that-can-meet-a-discard-gets-a-node-and-does-not-hold-the-hint-line.md`).
- **Changed and not named in section 2:** the three of the gate's report, section "The cascade"; the pull request names them.
- **Presses timed on the end of one request, by calculation from the boxes, none measured:** the gate's report, under S3, and the second read, section 5. In one case new with this piece a press aimed at a Recover can meet a Discard, which removes that session's changes for good; one such case that stood at the base is gone; one stands at both. None holds the piece (ADV-2026-12-30-36 item 1 as ADV-2026-12-30-37 items 1 and 2 correct it). The cases that meet a Discard stand on node `a-press-on-the-instant-an-open-ends-can-meet-a-discard-in-the-recovery-list`, S2 until measured; those that meet a Recover on `a-click-above-the-recovery-list-or-in-its-other-list-brings-a-button-under-the-pointer`.
- **Main taken in:** 86a07714a, which had changed another item of the same limitations file. The piece's own diff is the same before and after.
- **The tester's final captures and suites, at aa61c12c0:** `state/consults/gates/2026-12-30-the-hint-line-and-save-project-final-captures-tester-report.md` and `state/consults/gates/2026-12-30-the-hint-line-and-save-project-captures/`.
- **ADV-2026-12-30-16 item 4:** the delivery page's account of a web view without the newer rule is true, and no sentence naming a system is owed.
- **CI at 5a5ca752c:** 6 rows, all green; the shell's own job: 163627936107. The branch's last commit changes KNOWN-LIMITATIONS.md alone, so the shell's workflow ran for the pull request only.
