VERDICT: PASS WITH NOTES — the click's answer at 235b8ce85, architect: constitution kept; clauses of the six strings untrue 0; clause 5 of Amendment 5 at the base kept; the ruling of 2026-10-09 kept; rules one, two, three kept (three for the click and the answer only); the button as section 2.3 says; sights clear; words changed for the fence: rows 3, note 0, limitation 1; the bar's scroll bar when the answer needs a line that begins below the bar's second line; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/a-click-is-answered-in-the-status-bar @ 235b8ce857d95c5789af21638542698eda1365b3

I read only and ran nothing. Every size below is the worker's measurement or my arithmetic from the stylesheet, and is labelled as such. One Evidence item (F1) stays open for the runs: three named e2e suites have not been run at the head.

## 1. Constitution

- **docs/01 principle 4: kept.** `revealFeature` in `layout/StudioLayout.tsx` goes through `apply`, so a press leaves the existing console rows `layout.toggleInspector` and `layout.selectInspectorTab`. Both stand in `console/surfaceRegistry.ts`, which the diff does not touch.
- **docs/01 principle 7: kept.** There is no new asynchronous work, request or timer. `clickAnswerOf` is a pure function read at render.
- **docs/01 principle 8: kept, and improved.** A refused pick, "several" and "too many" can now be read with the Feature tab out of sight. No refusal is hidden.
- **docs/02: kept.** App hands the frame a fact (`text`, `more`), as it already does for `attentionOthers`. The frame draws it and owns the layout state. No kernel, engine, protocol or renderer file is touched.
- **ADR-006: kept.** The piece changes view state only. There is no workspace step, no external effect, and nothing is called undoable.
- **ADR-010 rule 1: kept.** `clickAnswerOf` carries the id alone, with no coordinate and no pixel.
- **ADR-010 rule 2: kept.** The id is the resolved `pick.id`, never the GPU ordinal.
- **ADR-010 rule 5: kept.** The sentences are about the last click, and are in the past tense where a later pin, pan or zoom would change what is true. No earlier state is given as the current one.

## 2. The seams, both sides read

| Seam | Giving side | Taking side | Test from the real shape |
|---|---|---|---|
| App to frame | `App.tsx`: prop `clickAnswer`, null without an open, without a click, or after the session ended | `StudioLayout`: optional `clickAnswer` of `text` and `more`, or null | `E-CA-CLOSED`, real app and real pick; `CA6` through App |
| Last click to words | `LastClick`, set by `handleClickPick` from `clickEffect` | `clickAnswerOf`, which switches over all six kinds | `E-CA-CLOSED`, `E-CA-TAB`; `CA1` by kind |
| Button to layout state | `.click-answer-button` calls `revealFeature` | the layout reducer, through `apply` | `E-CA-OPEN` |

- Each seam has a product caller. None is written to an imagined interface.
- **Layout imports nothing from `feature/`.** The import list of `StudioLayout.tsx` has none, and a search of `layout/` found none.
- `ClickAnswer` is exported from `feature/FeatureTab.tsx` and nothing imports it (F6).

## 3. Section 2.1 against the code

Every row is built as stated:

- **`clickAnswerOf`:** six kinds. The short form is used when nothing is kept pinned or the kept id is the clicked id. `session-ended` gives null.
- **`lastClickLine`:** renders the same text as before. The two "several" sentences are held once, in `SEVERAL_TEXT` and `MAYBE_SEVERAL_TEXT`.
- **`StudioLayout`:** the prop, `featureShown`, `revealFeature`, the focus effect, and the group as the footer's last child, with the region always mounted.
- **`styles.css`:** three rules (`.click-answer-group`, the same with an empty answer, `.click-answer-button`). The bar's height is unchanged.
- **Untouched, by the numstat:** `canvas/`, the layout state file, the contributions, `clickEffect.ts`, both registries, `src-tauri`.

**Writers of `lastClick`: two.** `handleClickPick` (which also takes a choice from the list, as a `feature`) and `handleAdmitted`, which clears it. Reopening, and a recovery that opens anew, go through `handleAdmitted`. A recovery applied to the open already on the map does not clear it.

**Events after which an answer stands while the map has changed**

- Named in section 1 of the form: pan, zoom, a filter, Clear, a tool switch, an unpin.
- Not named there:
  - a change of style or of Colour by;
  - data leaving the map or being loaded again;
  - a recovery applied to the current open;
  - a refused open;
  - a pin made afterwards;
  - a change of mode.
- In every one of these the sentence stays true, because it speaks of the last click. This is a note (F7), not an untruth.

## 4. The six strings, clause by clause

- **S1**, "Last click: id N.": true. `click.pick.id`.
- **S2**, first sentence: true. The same symbol.
- **S2**, "Id M was pinned and stayed inspected.": true. `keptPinned` is set only for a Navigate click under a pin that makes no transition. The past tense survives a later unpin.
- **S3a**, "nothing was picked": true. That kind resolves no feature.
- **S3a**, "At that zoom the features the map holds were, on average, too small on the screen.": true. `averageFeatureExtent` over the resident batches, compared in `isBelowPickResolution` at the zoom of the click. Polygon opens only, by `answersBelowPickResolution`.
- **S3a**, "Zooming in helps.": true. The compared value grows with the zoom.
- **S3b**, "too many features or parts were drawn there for the app to list them": true. The pass reached its limit. "Or parts" covers a feature of many parts.
- **S3b**, "Zooming in can help where they lie apart.": true. It makes no promise for features at one place.
- **S4**, the button "Open the Feature tab": true. `revealFeature`.
- **S5**, the two "several" sentences reused from the tab: true. `click.found >= 2` separates "several" from "may be several".
- **S6**, "no drawn feature was found there": true. The `n = 0` branch of `clickAnswer` in `canvas/pickedHere.ts`. "Drawn" and "found" keep it from being a statement about the file.

**One instant for S6 does not block.** Between a batch leaving the map and the next draw, a feature still on the screen can give S6. `pickedHere.ts` records that instant at `hoverAnswer`; the comment of the bar's sentence does not (F2).

## 5. The sentence for a click on nothing, and clause 5 of Amendment 5

**Clause 5, as the base holds it, is kept.** Its last sentence, verbatim: "A pick that found no feature the map holds says nothing."

- I read this as a rule about the pick. It names no feature, and claims nothing about further ones. S6 says only that none was found there.
- The Feature tab already shows its own sentence for such a click.
- Read word by word, "says nothing" sits badly with both shipped sentences. I suggest to the advisor that the last fence say "names no feature".

**This one clause is not finally signed here.** It is signed only by my later short second word, after the advisor's last fence of that amendment is on main and this branch has taken main in. To be read again then:

- clause 5's last sentence, and clauses 1 and 7 of the amendment;
- its consequences on the features drawn at that moment and on the smaller drawing buffer;
- `clickAnswer` (the branch for none) and the comment of `hoverAnswer` in `canvas/pickedHere.ts`;
- S6, and item 106 of `KNOWN-LIMITATIONS.md`;
- whether any answer of a click changed in the two later commits of the several-features piece.

## 6. The human's words

- **The ruling of 2026-10-09: kept.** Neither `handleClickPick` nor `clickEffect` touches the layout. `RB14` is unedited. `CA6`, `E-CA-CLOSED` and `E-CA-TAB` hold it.
- **Rule one of 2026-12-17: kept.** The bar names what was clicked, and the button is beside its answer. Nothing depends on a record or a document.
- **Rule two: kept.** No wheel handler and no field.
- **Rule three: kept for the click and the answer only.** The bar's height is fixed. No size variable and no camera value changes.
- **The button does what section 2.3 says and nothing more.** It opens the Inspector if closed, selects Feature if another tab is in front, and puts focus on that tab's head. The map becomes narrower, as with Ctrl+I. I claim nothing about rule three for it, as ruled.
- **The direction of 2026-09-23, item (d): kept.** Nothing is placed over the map. The answer stands in a bar that already exists. The ledger line that section 7.1 lists is the custodian's to add.

## 7. The words waiting for the fence

- **Rows: all three changed.** The fixture is `polygons-overlap.parquet`. Its rows 0 and 1 overlap, so "one feature" can lead the person to a place that answers "several". The square that lies apart must be named. AN3 as drafted does not say whether the Inspector is open or closed, nor that the map narrows; the person would report that as a fault.
- **Note under Part W: true as drafted, unchanged.** `filter-zoned.parquet` holds polygons, so the refusal applies there, and `clickEffect` makes no change of selection.
- **Limitation item: four clauses true, one tightened, one added.** The clause that the answer stands below the two lines and is not seen until the bar is scrolled is not exact. Where the next line begins just inside the bar's lower edge, the answer is cut and not wholly hidden.

| Clause of the proposed words | Checked against |
|---|---|
| AN1: named by its id, button beside it | `clickAnswerOf`, kind `feature`; `more` true |
| AN1: Inspector stays closed, map stays | `handleClickPick` touches no layout; bar height fixed |
| AN2: each click answered, no button for the second | S1, then S6 with `more` false |
| AN2: Style stays in front | no layout call on a click |
| AN3: opens on Feature, shows that feature | `revealFeature`; in Navigate with no pin the click inspects |
| AN3: answer and button leave the bar | `answerText` is empty once `featureShown` |
| AN3: map narrower | the Inspector takes its width, as with Ctrl+I |
| Item: when it answers | `featureShown` and `sessionEnded` in the two conditions |
| Item: at the end of the bar | the group is the footer's last child |
| Item: two lines, then cut or out of sight | 48 px, wrap, `overflow-y: auto` |
| Item: when | the render-budget and attributes sentences, the ended notice; section 8 |
| Item: the scroll bar's width | by reading only; section 8 |
| Item: the Feature tab says it too | `lastClickLine` |

- **At the main-in:** the item number 107 and the Part letter AN can both be taken by another piece. Change the item, the Part's heading, its rows, its result log and the note's last sentence together. Then run verify-cites.
- **No sentence of `KNOWN-LIMITATIONS.md`, `QUICKSTART.md` or the walkthrough is made untrue by the piece,** in the parts I read or searched. W7 is qualified by the note. The Part's own introduction says the rows are the architect's and that the Part is a draft; that must change when the fence is in.

## 8. The bar's vertical scroll bar

**When.** The bar has about 42 px inside its padding and border, which holds two lines. The answer makes it scroll when its group needs a line that begins below the second. By my arithmetic from estimated character widths, at 1280 wide:

| State of the bar | Effect of the answer |
|---|---|
| after a plain open | never |
| an ended-selection notice standing | a refusal (S3a, S3b) newly makes it scroll; S1, S2 and S6 fit |
| over the render budget, or attributes not held | the bar already scrolls before any click; the answer lands cut off or out of sight |

**Does it take width?** By reading, yes: about 15 px, by an older comment in `styles.css`. Nothing in the diff proves it. An item that was whole can then be pushed to the next line, but only if its line was full to within that width. The fixtures' sizes do not reach it.

**The margin is thin.** The worker measured the button's bottom edge at 798.5, in a bar whose content ends at about 798.6 (1280 x 801).

**Narrow windows.** Below about 770 px wide the longest refusal is wider than the bar. A horizontal scroll bar can then appear inside the 48 px. That is under the declared floor of 1024 x 640, so it does not block.

**Only a person at the window can settle:**

- whether the scroll bar takes width or lies over the content;
- whether the second line is whole at their display scale and font;
- whether they notice the answer at all.

## 9. Section 8, the sights at HEAD

1 clear. 2 clear. 3 clear. 4 clear. 5 clear. 6 clear. 7 clear. 8 clear: the strings equal the ruling's; the limitation item and the Part are labelled drafts, and must not merge before the fence. 9 clear.

## 10. Live region and focus, by reading

- **The region stays in the accessibility tree while empty.** The span with the status role is always mounted. The empty rule sets `position: absolute` on the group, not `display: none` and not `visibility: hidden`. No screen reader was run.
- **The button is outside the region,** a sibling of the span.
- **After the press** the effect on `featureShown` puts focus on `#inspector-tab-feature`, once the frame has rendered it.
- **Focus is lost to the page** when the focused button leaves for another reason: a next click whose answer has no button, a new open, the session's end, or Ctrl+I opening on Feature. Section 1 names this.
- **Not named:** when the Feature tab goes out of sight again, the old answer returns to the region and can be spoken with no new click (F7).

## 11. What the next pieces meet

- In `App.tsx` the change is one import name and one prop at the end of the `StudioLayout` call. A new call for the larger window, or one member for the covering fix, meets it at most as a neighbouring line at a merge.
- The line width control works in the Style tab and shares nothing with this piece.
- None of the three is made harder.
- Any piece that lengthens a status sentence makes the out-of-sight case more frequent, and must read the fit of the `E-CA` steps again.

## 12. Posture

Posture (a): changes nothing. docs/09: no permission, origin, credential or network matter is in the diff.
Posture (b): changes nothing. ADR-019 and ADR-020: no ticket, stream or origin is touched.
Posture (c): changes nothing. No command, no call from the page, no file of `src-tauri` or its `capabilities/`.

## Findings

**F1. Evidence. Open; does not block this verdict, and must be closed before the merge request.** Section 9 item 4 and H2 name the selection, layout and command-bar suites at the head. The worker reports them not run, because of hard-coded fixture paths. By reading H2 holds: the group is the last child, so readers of the footer's first child are unchanged, and with no click there is no button, so the Tab walk in `E-FOCUS` (`e2e/layout.mjs`) is unchanged. Reading does not replace the runs. The reviewer's runs, or one run at the final head, close it.

**F2. Documentation, must-fix.** The S6 instant is not in the sentence's source comment (AUTONOMY section 31). Add to the doc comment of `clickAnswerOf` in `feature/FeatureTab.tsx`:
```
 * Not covered (AUTONOMY section 31): between a batch leaving the map and the next draw, a feature still on the screen can give the sentence for nothing (the comment of `hoverAnswer`, canvas/pickedHere.ts).
```
Clause check: `hoverAnswer`'s comment records that in this instant every object a pick returns can belong to a layer with no resident batch, so the pick finds none.

**F3. Documentation, must-fix.** The limitation item's clause on standing below the two lines is not exact. Words below.

**F4. Documentation, must-fix.** The three walkthrough rows. Words below. The introduction's sentence on who wrote the rows changes with the fence.

**F5. Documentation, must-fix.** Three per-file line figures are passed by the worker's count: `FeatureTab.tsx` 37 of 28, `styles.css` 18 of 14, `several-features.mjs` 118 of 110. The sum, 394, is under the ceiling of 495. Name the three in the closing amendment and do not edit section 7.

**F6. Architecture, optional.** `ClickAnswer` in `feature/FeatureTab.tsx` is exported with no importer. Drop `export`, or leave it: it is a type and acts on nothing.

**F7. Documentation, for the closing amendment, one line each.** The events of section 3 that the form does not name; the old answer that can be spoken again when the Feature tab goes out of sight; the horizontal scroll bar in a window narrower than about 770 px.

**F8. Documentation, must-fix.** The head comment of `e2e/several-features.mjs` still says eleven steps and twenty-two step runs. The table `STEPS` now holds the three `E-CA` steps too, and the suite's README gives fourteen steps and twenty-eight runs. Proposed: after the list of steps in the head comment, add "and three for the click's answer in the status bar (E-CA-CLOSED, E-CA-TAB, E-CA-OPEN; see the comment above them), each at the two sizes: fourteen steps, twenty-eight step runs in all".

## The words for the fence

Row AN1:
```
| AN1 | In Navigate, with nothing pinned, close the Inspector (Ctrl+I). Click the square that lies apart from the others. | The status bar names the clicked feature by its id, with the button **Open the Feature tab** beside it. The Inspector stays closed and the map stays where it was. **Record:** did you see the answer? Where did you look first? |
```

Row AN2:
```
| AN2 | Open the Inspector (Ctrl+I) and choose Style. Click the square that lies apart, then an empty place on the map. | The status bar answers each click: first the feature's id, with the button beside it, then that no drawn feature was found there, with no button. Style stays in front. **Record:** did you see each answer? Where did you look first? |
```

Row AN3:
```
| AN3 | Close the Inspector again (Ctrl+I). In Navigate, with nothing pinned, click the square that lies apart, then press the button beside the answer. | The Inspector opens on the Feature tab and shows that feature, and the answer and its button leave the status bar. The map becomes narrower, as it does when you open the Inspector with Ctrl+I. **Record:** did you see the button without looking for it? If you have a screen reader at hand: was the answer spoken after the click? |
```

The dated note under Part W, unchanged from the draft:
```
**Dated note, 2026-12-24 (the click's answer in the status bar, `governance/forms/frontends/A-CLICK-IN-NAVIGATE-ANSWERS-WHERE-THE-USER-LOOKS-PREREGISTRATION.md`; appended under this result log, not edited into W7).** From that piece's merge, at row W7, with the Feature tab out of sight, the click's answer comes in the status bar, and the selection does not change. Part AN runs the new behaviour.
```

The limitation item:
```
107. **A click's answer in the status bar can be out of sight, because it comes after the bar's other items.**
    While the Feature tab is not in sight and the dataset's session has not ended, the app answers a click on the map at the end of the status bar. The bar is two lines high. When its other items leave no room for the answer on those two lines, the answer comes on the next line down, cut off or out of sight, and you read it by scrolling the bar. This can happen while the bar says that filling has finished because the render budget is full, that attribute values could not be kept, or that a selection ended, and more easily in a narrow window. When the answer makes the bar scroll, the scroll bar can take some of the bar's width, and another item can then move to the next line. The Feature tab also says what the last click was.
```

None of these is the human's wording, and none is a red-line text.

## For the advisor, in one place

1. The fence: three rows changed, the note unchanged, the limitation item changed.
2. Clause 5's last sentence: "names no feature" in place of "says nothing", in the last fence of Amendment 5. That amendment's approval is the human's.
3. F1: whether the three suites must exit clean before the merge request. I read section 9 item 4 as requiring it.
4. The limitation's sentence on the scroll bar's width rests on reading only. If you want no unmeasured clause there, strike that one sentence; the item stays true without it.
5. AN3 now states that the map narrows. That is an observation, not a verdict on rule three for the button, which stays with the pin question.

## Files read

**Whole:**
- From D:/wt-data/click-bgate-1224/a: diff.txt, numstat.txt, log.txt, worker-report.md.
- On main, in D:/wt/read-main-964a7617: the form with its Amendment 1; ADV-2026-12-23-09, -14 and -31; the human's message of 2026-12-17; entry 119 of the directive of 2026-09-23; the reviewer's narrow read; ADR-006.
- In the checkout D:/wt/click-build-1223: docs/01; `feature/clickEffect.ts`; `canvas/pickedHere.ts`; `layout/layoutState.ts`, `layoutBoundary.test.ts`, `layoutConstants.ts`, `StudioLayout.tsx`.

**In part or by search:**
- On main: both form gates; the joined list; the directive of 2026-10-09; the node in `governance/PLAN.yaml`; docs/09, and the headings of ADR-019 and ADR-020.
- In the checkout, `frontends/shell/src`: `App.tsx`, `App.selection.test.tsx`, `styles.css`; in `feature/`, `FeatureTab.tsx`; in `layout/`, `StudioLayout.test.tsx`, `regionParts.tsx`, `contributions.ts`, `statusItems.ts`, `scaleBar.ts`; in `canvas/`, `WorkingCanvas.tsx`, `pickResolution.ts`; `residency/residencyStatus.ts`; `console/surfaceRegistry.ts`.
- In the checkout, elsewhere: `several-features.mjs`, `layout.mjs`, `selection.mjs` and the README of the e2e folder; the walkthrough; `KNOWN-LIMITATIONS.md`; `QUICKSTART.md`; ADR-010 (rules 1 to 6); ADR-028 Amendment 5; docs/02; the kernel's fixture generator; `tauri.conf.json`.

**Folders listed:** state/directives, state/consults/gates and docs on main; file searches in the checkout.

## Not read

The worker's own run logs; the bodies of ADR-019 and ADR-020; the rest of the walkthrough and of `KNOWN-LIMITATIONS.md`. The worker's results (1831 unit tests, 28 of 28 step runs, 16 of 16 mutations red) are the worker's report; I did not check them.

## Departures from the brief

- I read several files that the diff touches in the checkout as well as in the diff, while the reviewer may have been changing them there. What I read agreed with the diff, and the diff is what I judge.
- I read docs/01, docs/02 and ADR-010 in the checkout and not on main.
- Some prints passed about 200 lines: the architect's form gate and `StudioLayout.tsx`.
- One read used a wrong file name for ADR-010 on main and found nothing; I then read it in the checkout.

REPORT PATH: state/consults/gates/2026-12-24-a-click-in-navigate-answers-where-the-user-looks-build-gate-architect.md

No call was refused.

---

*Filed by the custodian, whole, as it arrived (22733 bytes, sha256 f00deec546ded4e5f431cc416316512f6b5867987cd6cb0200e1f56ce9b0d640). The three suites its finding F1 names are run at the same head by the custodian's order; their report is filed on its own.*
