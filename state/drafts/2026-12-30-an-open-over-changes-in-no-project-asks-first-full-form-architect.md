DRAFT: an open over changes in no project asks first — turns 2; files 35, ceiling 1,900 lines; cases in the comparison's table 14; ways past the question cured 13, left open 9; suites that meet it 6; strings as placeholders 10; ADR change none; posture (a) changes nothing (b) changes nothing (c) changes nothing; questions for the advisor 1

# Before an open replaces the data on the map, the app asks if the view may hold changes that are in no project: preregistration (full form)

- **Nodes:** `the-question-asked-at-an-open-during-an-export-can-lie-below-the-window` closes with turn 1. `an-open-over-changes-not-saved-in-a-project-does-not-ask` and `a-second-recover-takes-the-first-recovered-changes-off-the-map-unasked` close with turn 2.
- **Authority:** ADV-2026-12-30-30; ADV-2026-12-30-35; ADV-2026-12-30-24 item 4.
- **Drafted by:** the architect agent on the custodian's brief, by reading main at a711ade4a. Nothing was run.
- **Committed before any code.** Append-only once committed.
- **Built after** pull request 528 merges, from a fresh main. The worker reads each symbol again there.

## 0. Disclosure

**The stopped piece.** The form of the question before a second Recover got four FAIL: two form gates and two second reads, filed as `state/consults/gates/2026-12-30-a-second-recover-keeps-the-first-ones-changes-` with the endings `form-gate-reviewer.md`, `form-gate-architect.md`, `form-second-read-reviewer.md` and `form-second-read-architect.md`. ADV-2026-12-30-30 stopped it and ordered this redesign. This is a new piece. Its count of FAIL begins at none and it stops at three.

**The run on the place.** The tester's report of run (iii), named by ADV-2026-12-30-35 item 4, measured where the export's question stands with three entries. After a press at 1366 x 768 its top is at y 852 (base) or 868 (pull request 528), at 1280 x 800 the same, with Layers 260 px wide at 657 or 673. Neither button was inside the window in any case. The test tool's click reached them by scrolling; the wheel by hand and the keyboard were not measured. The custodian adds the report's path at the commit.

**The order of the turns is turned round.** The brief names the question first and the place second. Turn 1 is the place, because a new question at today's place is one that nobody sees.

**Facts, each by symbol, all by reading:**

| Fact | Where |
|---|---|
| Every open but one awaits `confirmOpen` before it sets any state | `runAdmitPath`, `AdmissionPanel.tsx:337` |
| The one: a project's own Recover opens nothing and does not ask | `recover`, `RecoveryOffer.tsx:202` |
| `confirmOpen` answers true at once when no export run stands; a new call answers the earlier question no | `App.tsx:1414` |
| The export's "go on" calls each run's `cancel()` at once, before the open begins | `answerOpenAsk`, `App.tsx:1429` |
| A later open clears filter and cards, ends Colour by and keeps the other style values | `admit`, `workspaceState.ts:127` |
| The style default is a constant and does not depend on the file | `DEFAULT_STYLE_STATE`, `style/document.ts:88` |
| `styleTransitions(prev, next)` is empty when the two styles are equal. Under a Colour by, a fill colour that is not shown does not count | `viewTransitions.ts:174` |
| A save sends the values held when Save was pressed, also when the folder picker stands long | `save(input)`, `saveProject.ts:106` |
| Each side disables its buttons by its own state only, so an Open and a start's Recover can run at once | `AdmissionPanel.tsx:623`, `RecoveryOffer.tsx:257` |

**Not established, with what settles it:**

| Open fact | Settled by |
|---|---|
| Whether the window takes input while a native picker stands | operator row; no suite drives a native dialog |
| Where the pointer is after a native picker closes | the same row |
| The height of each question at the panel's full width | run E1 |
| Whether an existing unit test opens over an edit | the first vitest run of turn 2 |

**Reuse lookup:** not run by me. The custodian adds its output before the commit.

## 1. What this form may and may not claim

**It may claim:** an open of a file, a project, a re-linked project or a start's entry asks first when the comparison of section 2.3 finds a difference; the question stands inside the Layers panel's visible area; two opens do not run side by side, but for case L9.

**It may not claim:** that no change is ever lost (section 2.7); that the changes can be saved (L5); any time or performance figure; any change of the wire, the kernel, the engine or an ADR.

## 2. The change

### 2.1 Turn 1: the place

`StudioLayout` gets one optional prop, `question`. It is drawn as its own child of `.app`, in the grid area `layers`, over the panel and outside its scroller. It never covers the map.

| Point | Rule |
|---|---|
| Which end | The top or the bottom of the panel: the side of the last pressed control that has more room. Without a press (command bar, keyboard): the bottom |
| Height | At most that room less a margin of 8 px. The text scrolls inside if it must; the two buttons are always shown |
| When | The side is fixed when the question comes. The height is read again when the window or the panel changes size |
| What moves | Nothing: no entry moves and `scrollTop` is not written |
| Layers closed | The question opens it, with the same Console row as its toggle, as `layer.revealExport` opens the Inspector (`StudioLayout.tsx:269`). If the user closes Layers while the question stands, it is hidden and comes back with the panel |

The side and the height come from one pure function, `placeQuestion(panel, pressed)`, in a new file. The last pressed control is read by a `pointerdown` listener on the panel and on the question.

**By arithmetic from the measured boxes** (panel from y 40, 680 px high at 768 and 712 px at 800):

| Pressed | Its top, base / 528 | The question stands |
|---|---|---|
| Open, Open project, one or three entries | near the top | bottom |
| Recover, first entry (also the case of one entry), 200 px | 396 / 412 | top |
| Recover, second entry, 200 px | 576 / 592 | top |
| Recover, third entry, scrolled in, 200 px | 684 / 684 | top |
| Recover, first entry, 260 px | 333 / 349 | bottom |

The least room, for a button at the middle of the panel, is about 310 px. The export's question was 395 px high at a width of 153 px. It is wider here and so lower. Where it is still too high its text scrolls and its buttons do not.

**No control comes under the pointer that pressed:**
- The question never covers the pressed control. A second click meets the same button. The standing question is then answered no and the same one is asked again.
- After an answer with the pointer, the block stays with both buttons disabled until the pointer leaves the pressed button, a press falls elsewhere, a key is pressed or a new question comes. So a second click never meets a Discard below. There is no timer. After an answer by keyboard it goes at once.

**Focus and keys.** The focus goes to the block, not to a button, without scrolling. Tab reaches its first button. Escape in the block is the answer that keeps. After the answer the focus goes back as `leaveBar` does it.

**Turn 1 adds rules to `look.css` and must:** a block outside the scroller has no position without them. They are its grid area, its two ends, its height, its inner scroll and its ground colour. `styles.css` does not change.

**Given up:** a place inside the pressed entry, since run (iii) shows that it does not fit and it would move the entries below.

### 2.2 The timed presses of the hint line's second read, section 5

| Case | Turn 1 | Turn 2 |
|---|---|---|
| Class 1: Cancel in the list meets the second entry's Recover | leaves it | **ends the loss:** that Recover asks first. The part where the press meets a Discard (most of the strip at 200 px) is left |
| Class 2(a): a press aimed at Discard as a file opens meets Recover | leaves it | leaves it: nothing was changed, so nothing is asked, and nothing is lost for good |
| Class 2(b): a press aimed at the second Recover meets the first Discard | leaves it | leaves it: it waits for the human's word on a question before Discard |

None is made worse by reading: no position in the list changes. In turn 2 the start's Recover is disabled while a file opens, so a press before the end does nothing.

### 2.3 Turn 2: the comparison

New file `workspace/savedView.ts`, pure:

`holdsUnsavedChanges(now: SavedView, base: SavedView | null): boolean`

`SavedView` holds the cards, as ordered pairs of text and on or off, and the style. Two are equal when the pairs are equal in order and `styleTransitions(base.style, now.style)` is empty. The filter is not compared by itself: it is always what the cards combine to.

| # | Case | Asks |
|---|---|---|
| 1 | nothing differs | no |
| 2 | base is `null`, also when the view equals the default | yes |
| 3 | a card added | yes |
| 4 | a card switched off | yes |
| 5 | a card removed | yes |
| 6 | the same cards in another order | yes |
| 7 | the same texts and states under other card ids | no |
| 8 | one style value differs | yes |
| 9 | a style value changed and set back | no |
| 10 | a style value equal to the default where base has another | yes |
| 11 | Colour by set | yes |
| 12 | the same Colour by, another hidden fill colour | no |
| 13 | Colour by ended where base had it | yes |
| 14 | a style carried over from the earlier file, not touched since | no |

**Not compared:** filter text typed and not applied, an Apply or a card change whose check has not come back (L2), the camera, the tool, the selection.

**The baseline** is an optional member of `ViewState`. Absent means no cards and the default style, so the first view stays the four-member object that `workspaceState.test.ts` pins. `null` means that what is on the map came from a session in no project. A new reducer action `view.saved {resource, values}` writes it and changes nothing when the view shows another resource.

| Who | Writes | Late | Other data | Fails |
|---|---|---|---|---|
| `admit`, on a rebind | the values that the open begins with, the kept style included | cannot: same step | cannot | no admission, nothing written |
| `handleReopened` | the view after the project's values are applied | same turn | cannot | as above |
| A resolved save | **the values it sent**, through a new optional `saved` in `ProjectSaverDeps` | an edit made since still differs, so it asks | nothing written | refused, cancelled or no view yet: nothing written. Reply lost: nothing written, one question too many |
| A start's Recover, in `handleRecovered` | `null` | same turn | cannot | nothing written |

**Who does not write:** an edit; a project's own Recover, whose steps then differ from the project's values.

`null` was chosen over comparing the recovered values, because a recovered value can equal the one already on the map (section 2.7, W8). The price is a question after a user has reset everything by hand.

### 2.4 Turn 2: the question

`confirmOpen` becomes a loop. It runs after every picker and before the open, as today.

1. A question that stands is answered no. If the other side holds the place of section 2.5, the open is dropped with note S6.
2. If the view holds changes and this call has no answer for these very values: ask about them. Keep ends the call. Open anyway goes to 2.
3. If an export runs that was not marked in this call: ask about it, in today's words. Keep ends the call. Go on marks and cancels the runs, then goes to 2.
4. Take the place and answer true.

**The changes come first,** because the export's "go on" cancels the export at once: in the other order an export would be stopped for an open that the user then drops. After each answer both are read again (ADV-2026-12-30-30 item 7). An answer about changes counts for the values that stood at the press; other values ask again. Left over: if changes come while the export's question stands, the export is already cancelled when the changes are asked about.

| Press | Effect |
|---|---|
| Keep (S2), or Escape | nothing is sent, the view stays, an export goes on |
| Open anyway (S3) | on to step 2, then the open |
| Either | one Console row, `dataset.openOverChanges` |

| While it stands | The question |
|---|---|
| an edit, or a save that resolves | stays; its words stay true (S1) |
| the file's session ends | stays; both answers work |
| the window reloads | goes with the page; nothing was opened |
| Discard is pressed in a start's list | is answered no, then the Discard runs |
| another open is asked for | is answered no; the new open asks for itself |

**Given up:** a third button that saves first. It would open a folder picker inside a waiting open, and each way that a save can fail would need its own answer.

### 2.5 Turn 2: one open at a time

App holds one place, a ref and its state, with the side that holds it: the panel (Open, Open project, re-link, its forms) or the start's list.

| Moment | Rule |
|---|---|
| Taken | in step 4 above, never while a question stands |
| Freed | in a `finally` of `runAdmitPath`: success, refusal and a failure without a type. **A press on Cancel frees it at once.** Only the side that holds it can free it |
| Panel opens | the start's Recover buttons are disabled; Discard stays as today |
| Start's list opens | Open, Open project, re-link, the forms and the copy question are disabled |
| Command bar | Open and Open project answer `busy` and show today's `COMMAND_BUSY_NOTE` |
| A picker's file comes while the other side opens | dropped with S6, shown at the question's place, gone at the next press or key |

An open that hangs does not lock the others for good: Cancel frees the place, and only the hanging side's own buttons stay disabled, as today.

**Crossing opens** (a slow file open, then a Recover that lands, then the file that lands over it unasked) become impossible, but for L9. A project's Recover keeps its own rule and is not part of the place.

### 2.6 The strings

All are placeholders for the advisor, ruled once after the form gates. Turn 1 shows no new string; the export's question keeps the human's words, its buttons and its label.

| | Where | PLACEHOLDER | Each clause, and what makes it true |
|---|---|---|---|
| S1 | question | "When this question came up, the filter or the style of the data on the map could hold changes that are not saved in a project. If the new data opens, its filter and its Colour by are gone from the map. The other style values stay unless what you open sets them." | "came up", "could": the comparison at that moment; also true for `null` and a lost reply. "gone": `admit`. "stay unless": `admit`; `handleReopened` and `handleRecovered` set theirs. "If": the open can be refused |
| S2 | button | "Keep this view" | `confirmOpen` answers false; nothing is sent |
| S3 | button | "Open anyway" | the loop goes on. It does not promise that the open works |
| S4 | group label | "Open while changes may not be saved" | the comparison |
| S5 | Console row | "Answer the question about changes that may not be saved" | one row for each press |
| S6 | note | "Not opened: the app was already opening something else." | step 1; the other side holds the place |
| S7 | item 76, bullet 11 | "Recover asks first when the data on the map may hold changes that are not saved in a project. If you go on, that session's data and changes take their place. A style value that the new session did not set stays, unless it is Colour by. Changes that an earlier Recover brought back are not offered again once the app has been closed normally." | asks: `null` baseline. take their place: `handleRecovered`. stays: `admit`. not offered: `end_session` |
| S8 | item 113 | "The app asks first when the filter or the style may hold changes that are not saved in a project (item N says when it does not). If you go on, they are lost, and only after a crash can the app offer them again (item 76)." | the comparison; the last clause is today's |
| S9 | item 89 | "it was still waiting for an answer to a question that an open asks" | both questions stand before any state is set |
| S10 | new item N | "**The app asks before an open replaces changes that may not be saved in a project, but some losses are not asked about.** It does not ask about a change made after the open has begun, about filter text that is not applied yet, when the app is closed, or when its window is reloaded. When the session of the open file has ended, a project can no longer be saved, so the changes stay only as long as you keep the view. A press made just as an open ends can meet another button of the recovery list than the one you aimed at. After Recover the app asks until a project is saved, also when nothing would be lost." | L1, L2, L4, L3, L5, L7 and L8; `null` |

S1 does not say how to keep the changes, because after a session has ended a save is refused (question 1 below).

**Strings on main that become untrue:**

| String | Clause | Whose words |
|---|---|---|
| Item 76, bullet 11 | "and does not ask about them" | the advisor's |
| Item 113, second quoted case | "and the app does not ask first" | the advisor's |
| Item 89 | "the question an open asks about an export" is no longer the only one | the advisor's |
| The bullet of ADV-2026-12-30-35 item 3, if merged by then | all of it; turn 1 removes it | the advisor's |

The source comments of these items, of `confirmOpen`, of `OpenDuringExportAsk.tsx` (its place) and the dev-only message of the dropped `openPath` change too. The human's question about an export (quoted in item 88) and the human's words of item 4 stay true and stay as they are.

### 2.7 Each way past the question

**Cured:**

| # | Way | By |
|---|---|---|
| W1 | a second Recover over recovered changes | `null` baseline |
| W2 | Open, Open project or re-link over made changes | the comparison |
| W3 | changes that come while the export's question stands | the loop |
| W4 | a save of other data that resolves | `view.saved` compares the resource |
| W5 | a save sent, or its folder picker opened, before the Recover | the same |
| W6 | an edit made after Save was pressed | the baseline is the values sent |
| W7 | a recovered filter cleared, replaced or refused | `null` |
| W8 | a recovered style value equal to the one already shown | `null` |
| W9 | going on while a Discard runs | Discard answers the question no |
| W10 | a second click that meets a button below the answered question | section 2.1 |
| W11 | the question brings the scroll bar and moves the list | it is outside the scroller |
| W12 | the question stands out of sight | section 2.1 |
| W13 | crossing opens | section 2.5 |

**Left open:**

| # | Way | Said in |
|---|---|---|
| L1 | a change made while an open runs | S10 |
| L2 | filter text not applied, or an Apply whose check has not come back | S10 |
| L3 | a reload | S10 |
| L4 | a normal close | S10 |
| L5 | a save refused after the session ended | S10 |
| L6 | a project's Recover in flight when an open begins: its changes land after the last look | source comment; item 89 has the loss |
| L7 | the last entry is answered, the list leaves and another control comes under the pointer | S10 |
| L8 | what section 2.2 leaves | S10 |
| L9 | Cancel is pressed, the open is admitted all the same, and another open began in between | source comment, AUTONOMY section 31: inside one request round trip |

Not a way past, said in a source comment: another client of the kernel is not asked. Before the first data is drawn a save sends nothing and says so (`NO_VIEW_NOTICE`); the changes stay asked about.

**Portability.** Pages only: React, CSS grid, pointer events. No path, shell or platform call. The last operator row is owed on macOS too.

## 3. Cases and predicted outcomes

| # | Step | Today | After |
|---|---|---|---|
| C1 | open a second file, nothing changed | opens | the same, no question |
| C2 | Apply a filter, Open another file | opens, filter lost | asks; Keep sends nothing |
| C3 | set a fill colour, open, go on | opens, colour stays | asks; the colour stays |
| C4 | Recover one, Recover two | replaces unasked | asks |
| C5 | Recover, save, Recover two | replaces | no question |
| C6 | open a project, change nothing, open another | opens | no question |
| C7 | a change and an export, then Open | the export's question | changes first, then the export |
| C8 | C7 with Keep at the first | not reachable | the export runs on |
| C9 | a file opens slowly, press Recover | both run | Recover is disabled |
| C10 | C9, then Cancel | both run | Recover is enabled at once |
| C11 | export runs, three entries, press any Recover | the question is out of sight | both buttons are in the window |

## 4. Tests, each with the mutation that makes it red

**Turn 1:**

| Test | Holds | Mutation |
|---|---|---|
| P1 `placeQuestion.test.ts` | the table of 2.1, no press, a press at the middle | the pressed box is not read |
| P2 `PanelQuestion.test.tsx` | outside `region-layers`; `scrollTop` not written; focus without scrolling; Escape keeps | drawn in the `region.layers` slot |
| P3 same file | after a pointer answer the block stays, disabled, until the pointer leaves the button; after a key it goes | removed at the answer |
| P4 `StudioLayout.test.tsx` | a question opens closed Layers, one row | not opened |

**Turn 2:**

| Test | Holds | Mutation |
|---|---|---|
| Q1 `savedView.test.ts` | the 14 cases | card order ignored; second: compared with the default and not with base |
| Q2 `workspaceState.test.ts` | a save of another resource changes nothing | **the resource is not compared** |
| Q3 same file | a rebind's baseline holds the kept style; the first view keeps four members | no write in `admit` |
| Q4 `saveProject.test.ts` | `saved` gets the values sent, and only after success | called before the reply |
| Q5 new `App.openOverChanges.test.tsx` | C4 | **Recover writes the view as it is** |
| Q6 same | C6, then an edit asks | no write in `handleReopened` |
| Q7 same | an edit after Save was pressed asks | the save writes the view as it is |
| Q8 same | W3 | **the loop ends after the export's answer** |
| Q9 same | C7 and C8: no `cancel()` | the order swapped |
| Q10 same | Keep: no call to the host | Keep answers true |
| Q11 same | C9 and S6 | **the place is not looked at** |
| Q12 `AdmissionPanel.test.ts` | freed on success, refusal, thrown failure and Cancel; the other side cannot free it | freed on success only; second: side not compared |
| Q13 `RecoveryOffer.test.tsx` | W9 | Discard does not answer |

**Existing tests that change:** the row set in `App.selection.test.tsx`. If another existing test opens over an edit, it answers the question by a click; its assertions stay.

**The app-window suite,** new, `e2e/open-over-changes.mjs`, with its own store:

| Step | Turn | Shows |
|---|---|---|
| E1 | 1 | C11 with one and three entries, at 200 and 260 px, at both window sizes, for Open and each Recover: the box, both buttons in the window, no entry moved. For Open the script presses the button with the picker's hook set |
| E2 | 1 | a second click after Keep meets no button |
| E3 | 2 | a second Recover over recovered changes asks; Keep: no `recover_session` was sent |
| E4 | 2 | go on: the outline width that the second session did not set **stays**, read from the style panel |
| E5 | 2 | an Open over a made change asks; Keep: no `open_dataset` was sent |
| E6 | 2 | a slow open: the start's Recover is disabled, and enabled after Cancel |
| E7 | 2 | **recover, then save:** the project file holds the recovered values, and the next open does not ask |

**Suites on main that meet the question,** read from their steps:

| Suite | Step of the open | Why |
|---|---|---|
| `console.mjs` | COPYTRUNC' and LABEL' | CLASSC' and GROUP' set the fill colour. COPYTRUNC' may be refused, and LABEL' then asks again; the run says which |
| `jobs.mjs` | J-E2 | J-E1 applied a filter |
| `regression.mjs` | MP' | FIND' applied a filter |
| `table.mjs` | PC-E2 and PC-E3 | the filters of PC-E1 and PC-E2 |
| `unplaced-rows.mjs` | E5, in a whole run | E4's Apply |
| `unplaced-rows-timing.mjs` | Q5, each trial after one with an Apply | the filter of the trial before |

Each uses one helper in `e2e/lib.mjs`, `openOverChanges`. It starts the open, waits for the question, presses "Open anyway" with a real click and **fails if no question comes**. Only the timing suite may pass "the question may not come", with its reason beside it, since its Apply is not always pressed. A comment at each step says that it opens over changes. No assertion changes and no hook answers for the app. By reading, no other suite meets it; the run of all suites confirms this.

## 5. Predictions, unchanged, invalidators, falsification

**Predictions:** section 3; each test green at the final commit; each mutation red by name; exactly the six suites need the helper.

**Declared unchanged:** kernel, engine, protocol, Tauri commands and `capabilities/`; the project file and the session record; the export's question, its words and its class name while it stands; what an open keeps and clears; Discard; item 88.

**What would show the design wrong. Each stops the build and goes to the custodian:**
1. In E1 a button of a question is outside the window, or an entry moved.
2. Fewer than three lines of the question's text show in any case of E1.
3. The block covers a part of the map.
4. A comparison case needs a value that `ViewState` does not hold.
5. An open is found that replaces the data and does not pass `confirmOpen`.
6. A suite outside the six meets the question, or one of the six does not.
7. An existing assertion would have to change, but for the row set.
8. The place stays held after an open has settled.
9. `styles.css`, the kernel or the wire would have to change.

**Falsification.** The form is wrong if, after turn 2, a user can lose applied changes through an open in a way that is not in the table of L1 to L9.

## 6. Instruments

All are assertions: calls made, rows written, boxes read. The boxes of E1 are recorded for the two window sizes and make no performance claim. No fixture above the suites' own is used.

## 7. Declared values and ceilings

One constant: the margin of 8 px in `placeQuestion`. Lines are added plus removed, counted with `git diff --numstat origin/main...HEAD` without this form. **Stop at a turn's sum;** a single file may pass its line by a third inside it.

| Turn 1 | Lines |
|---|---|
| `layout/placeQuestion.ts`, new | 60 |
| `layout/PanelQuestion.tsx`, new | 110 |
| `layout/StudioLayout.tsx` | 35 |
| `App.tsx` | 20 |
| `feature/OpenDuringExportAsk.tsx` | 10 |
| `look.css` | 40 |
| `placeQuestion.test.ts`, `PanelQuestion.test.tsx`, both new | 70, 130 |
| `StudioLayout.test.tsx`, `App.selection.test.tsx` | 30, 10 |
| `e2e/open-over-changes.mjs`, new | 160 |
| `package.json`, `e2e/README.md` | 2, 8 |
| `KNOWN-LIMITATIONS.md` | 15 |
| **14 files** | **700** |

| Turn 2 | Lines |
|---|---|
| `workspace/savedView.ts`, new; `workspace/workspaceState.ts` | 45, 45 |
| `project/saveProject.ts` | 12 |
| `App.tsx` | 135 |
| `admission/AdmissionPanel.tsx`; `project/RecoveryOffer.tsx` | 40, 25 |
| `feature/OpenOverChangesAsk.tsx`, new; `layout/PanelQuestion.tsx` | 45, 20 |
| `console/surfaceRegistry.ts` | 4 |
| `savedView.test.ts`, new; `workspaceState.test.ts`; `saveProject.test.ts` | 90, 60, 30 |
| `App.openOverChanges.test.tsx`, new; `App.selection.test.tsx` | 260, 5 |
| `AdmissionPanel.test.ts`; `RecoveryOffer.test.tsx` | 40, 30 |
| `e2e/open-over-changes.mjs`; `e2e/lib.mjs` | 200, 40 |
| `console.mjs`, `jobs.mjs`, `regression.mjs`, `table.mjs` | 8, 6, 4, 8 |
| `unplaced-rows.mjs`, `unplaced-rows-timing.mjs`; `e2e/README.md` | 4, 10, 10 |
| `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md` | 16, 8 |
| **27 files, six of them also in turn 1** | **1,200** |

An existing unit test that must answer the question (section 4) is added to the list by an amendment before its edit.

**Shared with other pull requests:** `App.tsx`. 469 holds one import line and two lines in the map slot; 477 holds two import lines and three lines at or near that slot. This form changes `confirmOpen`, the three handlers of section 2.3, the save and the `region.layers` slot, and no line of the map slot. `styles.css` (469, 477, 493) is not touched. `look.css` is free once 528 has merged.

## 8. Block on sight

1. The baseline is written by a start's Recover with anything but `null`, or by an edit.
2. A save writes the baseline without comparing the resource, or with values that it did not send.
3. An open that does not pass the loop, or a loop that ends without reading both again.
4. The export is cancelled before the changes were asked about in the same pass.
5. A question drawn inside the scroller or over the map; a write to `scrollTop`.
6. A place that no Cancel frees, or that the other side can free.
7. An answered block whose buttons work, or that goes while the pointer is still on the pressed button.
8. An assertion weakened; a hook that answers for the app; the "may not come" mode outside the timing suite.
9. A sentence that promises what L1 to L9 break; a sentence of the human's changed.
10. A line in `styles.css`, the kernel, the engine or `protocol/`.
11. The recovery nodes closed with turn 1.

## 9. Gates

Both form gates, then both build gates for each turn. A turn 1 that is merged alone is whole: it cures the export's question and claims nothing about changes.

**Before each build gate:** typecheck, vitest, lint, `verify-cites`, the mutations of section 4, the new suite, `selection.mjs`, `recover.mjs`, `reopen.mjs`; in turn 2 every app-window suite.

**Operator, one walkthrough row for each turn, with a blank log:** a question after a press on Open through the real picker, with a double click in the picker's list; is it seen, and does nothing below answer? Can the window be used while a picker stands?

**The human's three rules of 2026-12-17:**

| Rule | How it is kept |
|---|---|
| "An operation says which records it will use, and how many when that is known, beside its button." | An open uses no records of the map. The question names what is at stake, beside its buttons: the filter and the style. No count is shown, since none is known that would help |
| "Scrolling never changes a control that is not open." | The block's text scrolls and holds no control. The buttons stand outside that scroll |
| "Opening a tool never moves the map." | The block lies over the Layers panel. Where Layers was closed it opens as its toggle opens it. No code of this form sets the map's centre or scale |

**Posture:**
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call: changes nothing.

**ADRs that speak of it, no change to any:** ADR-006 (an open is not called undoable, and no way back is promised); ADR-036 section 9 (the record's life is as it is); ADR-037 (its option of asking at a reload is still not taken; L3 says so); ADR-018 (no duration is shown). docs/01 principle 6: the comparison only decides whether to ask, and the kernel stays the authority on what is saved and kept.

## 10. Amendments

None.

---

**Question for the advisor**
1. S1 leaves out how to keep the changes. "To save them in a project first, keep this view." would help most users, but it cannot be followed once the file's session has ended. I left it out. Do you want it, as you ruled for the stopped piece?

REPORT PATH: state/drafts/2026-12-30-an-open-over-changes-in-no-project-asks-first-full-form-architect.md

No call was refused.
