# Before an open replaces the data on the map, the app asks if the view may hold changes that are in no project: preregistration (full form)

- **Nodes:** `the-question-asked-at-an-open-during-an-export-can-lie-below-the-window` closes with turn 1. `an-open-over-changes-not-saved-in-a-project-does-not-ask` and `a-second-recover-takes-the-first-recovered-changes-off-the-map-unasked` close with turn 2.
- **Authority:** ADV-2026-12-30-30; ADV-2026-12-30-35; ADV-2026-12-30-24 item 4; ADV-2026-12-30-40, the words.
- **Drafted by:** the architect agent on the custodian's brief, by reading main at a711ade4a; draft 2 after both form gates; draft 3 is draft 2 with the words of ADV-2026-12-30-40; the form: draft 3 with the notes of both second reads. Nothing was run.
- **Committed before any code.** Append-only once committed. An amendment made after any outcome has been seen says so in its first line.
- **Built after** pull request 528 merges, from a fresh main. The worker reads each symbol again there.

## 0. Disclosure

**The stopped piece.** The form of the question before a second Recover got four FAIL, filed as `state/consults/gates/2026-12-30-a-second-recover-keeps-the-first-ones-changes-` with the endings `form-gate-reviewer.md`, `form-gate-architect.md`, `form-second-read-reviewer.md` and `form-second-read-architect.md`. ADV-2026-12-30-30 ordered this redesign. It is a new piece: its count began at none and it stops at three. Both form gates of draft 1 ended FAIL, so the count is two. Both second reads, of draft 3, ended PASS WITH NOTES.

**The run on the place.** Run (iii) is the last part of `state/consults/gates/2026-12-30-the-hint-line-and-save-project-final-captures-tester-report.md`. With three entries the export's question began at y 852 (base) or 868 (pull request 528) at 1366 x 768 and 1280 x 800, and at 657 or 673 with Layers 260 px wide. No button of it was inside the window. The test tool's click reached them by scrolling; the wheel and the keyboard were not measured.

**The order of the turns is turned round against the brief:** the place comes first, because a new question at today's place is one that nobody sees.

**Facts, by reading, each by its symbol:**

| Fact | Symbol |
|---|---|
| Every open but one awaits `confirmOpen` before it sets any state | `runAdmitPath` |
| The one, a project's own Recover, opens nothing | `recover` in `RecoveryOffer.tsx` |
| With no export run it answers true at once; a new call answers the earlier question no | `confirmOpen` in `App.tsx` |
| The export's "go on" sends each run's cancel at once | `answerOpenAsk` |
| A later open clears filter and cards, ends Colour by, keeps the other style values | `admit` in `workspaceState.ts` |
| The style default does not depend on the file | `DEFAULT_STYLE_STATE` |
| No transition means equal styles; a fill colour hidden by Colour by does not count | `styleTransitions` |
| A save sends the values held when Save was pressed | `save` in `saveProject.ts` |
| Each side disables its buttons by its own state only | `AdmissionPanel`, `RecoveryOffer` |
| The pickers of Open and Open project have no parent window, and a second pick can start while one stands | `binding_pick_file`, `binding_pick_project_folder`; `requestPick` |

**Not established:**

| Open fact | Settled by |
|---|---|
| Whether the window takes input under a native picker, and where the pointer is after it. The rules hold either way | operator row |
| The height of each question at the panel's width | E1 |
| Whether more unit tests than the four of section 4 open over an edit | the first vitest run of turn 2 |
| How long after a Cancel an open can still be admitted | not needed: L9 |

**Reuse lookup,** run by the custodian on 2026-12-30 with three searches (a confirmation before unsaved changes are replaced; a comparison with a saved view; the place of a block beside a pressed control): no prior art is recorded for any of them.

## 1. What this form may and may not claim

**It may claim:** an open of a file, a project, a re-linked project or a start's entry asks first when the comparison of section 2.3 finds a difference; the question stands inside the visible Layers panel; two opens do not run side by side, whichever buttons began them, but for L9.

**It may not claim:** that no change is ever lost (section 2.7); that the changes can be saved (L5); any time or cancellation figure; any change of the wire, the kernel, the engine or an ADR.

## 2. The change

### 2.1 The place (turn 1; the follower rule in turn 2)

`StudioLayout` gets an optional prop `question`, drawn as a child of `.app` directly after the Layers aside, so that focus order stays DOM order. It lies in the grid area `layers`, outside the scroller, never over the map.

| Point | Rule |
|---|---|
| Which end | Top or bottom of the panel: the side of the last pressed control that has more room. No press, or a press forgotten: the bottom |
| Last press | Read by `pointerdown` on the panel; forgotten at a key or a press outside the panel. A press inside the block changes nothing of it: side and height are measured from the control pressed before the question came |
| Height | At most that room less 8 px. The text scrolls inside; the buttons are always shown |
| What moves | Nothing; `scrollTop` is not written. The height is read again when window or panel change size |
| Identity | Each question has its own id. A new id places, focuses and enables anew, also when a question replaces a question |
| Layers closed | The question opens it, with its toggle's Console row, and it stays open after the answer. S6 (turn 2) opens it the same way, because S6 is the only word that the chosen file was not opened. If the user closes Layers while a question stands, it is hidden with the panel and comes back with it |

One pure function, `placeQuestion(panel, pressed)`, gives side and height. By arithmetic from the measured boxes (panel from y 40, 680 or 712 px high):

| Pressed | Its top, base / 528 | Question |
|---|---|---|
| Open, Open project | near the top | bottom |
| Recover at 200 px: first (also a lone entry), second, third scrolled in | 396 / 412, 576 / 592, 684 / 684 | top |
| Recover at 260 px: first | 333 / 349 | bottom |

The least room is about 310 px. The export's question was 395 px high at 153 px width and is wider, so lower, here.

**A standing question** never covers the pressed control. A second click meets that control again: the question is answered no and asked anew.

**When an answered block goes.** After an answer with the pointer the block stays, with its buttons off and without the class `open-during-export-ask`, which goes on to mean "a question stands". The box keeps its size when answered: its look stands on the new block's own class. It goes when the pointer has left the block, by a move or a press outside it, or at a key. This is heard on the document. The buttons are off by `aria-disabled` and a handler that does nothing, since a disabled button may report no move. There is no timer. After an answer by keyboard it goes at once.

**A question that follows while an answered block stands** (turn 2) takes its place: the same end, at least the same height, so that the pressed spot stays covered. Its buttons are off until the pointer has left the box of the pressed button or a key is pressed.

**Focus.** It goes to the block, not to a button, without scrolling. Tab reaches the first button. Escape is the answer that keeps. After it the focus goes back as `leaveBar` does it.

**Styles.** `look.css` gets rules, and turn 1 needs them: a block outside the scroller has no position without them. `styles.css` does not change; its comment above `.open-during-export-ask` names the old place, and the new comment in `look.css` says so.

**A slot for Open.** A dev-only hook, `e2eSupplyOpenFile`, puts one path in a slot of `AdmissionPanel`; the next real press on Open takes it once through `takeSlot`, as the project folder's slot is taken. It is always empty in a plain build. The comment in `console/surfaceRegistry.ts` that says Open's own pick has no slot changes with it.

**Superseded:** the place "beneath AdmissionPanel" in B3 of `SHELL-MIGRATION-MILESTONE-2-PREREGISTRATION.md` and in its amendments, Amendment 8 item 2 among them. RB12c's comment moves with the render. **Unchanged:** the late-cancel statement stays below the lists and can be out of sight.

**Given up:** a place inside the pressed entry; it does not fit and would move the entries below.

### 2.2 The timed presses of the hint line's second read, section 5

| Case | Turn 1 | Turn 2 |
|---|---|---|
| Class 1: Cancel meets the second Recover | leaves it | **ends the loss:** it asks. The part that meets a Discard is left |
| Class 2(a): aimed at Discard, meets Recover | leaves it | leaves it; nothing is lost for good |
| Class 2(b): aimed at Recover, meets Discard | leaves it | leaves it: a question before Discard waits for the human's word |

None is made worse, by reading: no position in the list changes.

### 2.3 Turn 2: the comparison

`workspace/savedView.ts`, new and pure: `holdsUnsavedChanges(now: SavedView, base: SavedView | null): boolean`. A `SavedView` is the cards, as ordered pairs of text and on or off, and the style. Equal means equal pairs in order and no `styleTransitions`. The filter is what the cards combine to.

| # | Case | Asks |
|---|---|---|
| 1 | nothing differs | no |
| 2 | base is `null`, also when the view equals the default | yes |
| 3, 4, 5 | a card added, switched off, removed | yes |
| 6 | the same cards in another order | yes |
| 7 | the same cards under other ids | no |
| 8 | one style value differs | yes |
| 9 | a style value changed and set back | no |
| 10 | a value equal to the default where base has another | yes |
| 11 | Colour by set | yes |
| 12 | the same Colour by, another hidden fill colour | no |
| 13 | Colour by ended where base had it | yes |
| 14 | a style carried over from the earlier file, not touched since | no |

**Case 14 is ruled:** a value carried from an earlier file counts as the later file's own, and a later open that sets it replaces it unasked (L10).

**Not compared:** filter text not applied, a filter change still being checked (L2), camera, tool, selection.

**The baseline** is an optional member of `ViewState`. Absent means no cards and the default style, so the first view keeps its four members. `null` means: from a session in no project. A new action `view.saved {resource, values}` writes it, and changes nothing when the view shows another resource.

| Writer | Writes | Late, other data, failure |
|---|---|---|
| `admit`, on a rebind | what the open begins with, kept style included | same step; no admission, nothing written |
| `handleReopened` | the view with the project's values applied; a filter without cards is one card | same turn; as above |
| A resolved save | **the values it sent**, by a new optional `saved` in `ProjectSaverDeps` | a later edit still differs; other data: nothing; refused, cancelled, no view, reply lost: nothing |
| A start's Recover, `handleRecovered` | `null` | same turn |

The two handlers build their values themselves, since their dispatches are not yet in `workspaceRef`. An edit and a project's own Recover write nothing. `null` was chosen because a recovered value can equal the one on the map (W8); the price is a question too many after a reset by hand.

### 2.4 Turn 2: the question

`runAdmitPath` makes its cancel key first; **that key is the run's token.** `confirmOpen(run)` becomes a loop, after every picker and before the open:

1. If any run holds the place, or a cancelled run of the same side has not settled (section 2.5), drop the open with note S6. Else answer a standing question no.
2. If the view holds changes and this call has no answer for these very values, ask. Keep ends the call. Open anyway: to 2.
3. If an export runs that this call has not marked, ask in today's words. Keep ends the call. Go on marks and cancels the runs: to 2.
4. Take the place for this run and answer true.

**Changes come first,** because the export's "go on" cancels at the press: the other order would stop an export for an open that is then dropped. One rest stays and S10 says it: changes made while the export's question stands are asked about after the cancel was sent.

The question comes again after "copy" or "same", after a re-link and at each resubmit of a refused form, since each is a new run.

| Event | Effect |
|---|---|
| Keep (S2), Escape | nothing is sent; an export goes on |
| Open anyway (S3) | to step 2 |
| either answer | one Console row, `dataset.openOverChanges` |
| an edit, a resolved save, the session's end | the question stays; its words and answers hold |
| a reload | it goes with the page; nothing was opened |
| Discard in the list whose own Recover asked | answered no, then the Discard runs |
| another open | answered no; the new one asks for itself. `/open` still opens the picker (RC8 case b) |

**Given up:** a button that saves first. Each way a save can fail would need its own answer inside a waiting open.

### 2.5 Turn 2: one open at a time

New file `admission/openPlace.ts`: a small object that knows which **run** holds the place. The run's side (panel, or the start's list) only decides what is disabled. App holds one.

| Moment | Rule |
|---|---|
| Taken | in step 4, by the run |
| Dropped | any open, of either side, while a run holds it |
| Freed | only by that run: in a `finally` that begins after the yes (success, refusal, untyped failure), or by its own Cancel at the press. A dropped call frees nothing, and a cancelled run that settles late frees nothing of a later run |
| After a Cancel | free for the other side at once; for the same side when the run has settled, as its own buttons work today |
| Panel's run | the start's Recover buttons are disabled; Discard stays |
| List's run | Open, Open project, re-link, forms and the copy question are disabled; the command bar answers `busy` with today's `COMMAND_BUSY_NOTE` |
| S6 | shown at the question's place; it never replaces a standing question; gone after the next press or key |

A hang does not lock the other side for good: Cancel frees it. So that the Cancel button stays, a dismissed re-link picker sets nothing while a run of the panel holds the place or has not settled. **Crossing opens** (a slow open that lands over a Recover unasked) become impossible but for L9. A project's Recover is no part of the place.

### 2.6 The strings

Ruled by ADV-2026-12-30-40 items 1 to 3, but for two changes from the second reads: S1's first sentence is draft 2's again, for the case that item 2 foresees (a save while the question stands), and S7 says "at a start". All stay marked for the human's sight. Turn 1 shows no new string. The export's question keeps the human's words.

| | Where | Words | Clause check |
|---|---|---|---|
| S1 | question | "When this question came up, the filter or the style of the data on the map could hold changes that are not saved in a project. If the new data opens, the filter and the Colour by of the data now on the map are gone, and the app has no Undo for that. The other style values stay unless what you open sets them. To keep the changes, choose Keep this view and save a project while the file is still open." | "When this question came up", "could": the comparison at that moment, `null` and a lost reply too. "gone": `admit`. No Undo: `viewTransitions.ts`. "stay unless": `admit`, `handleReopened`, `handleRecovered`. "while the file is still open": a save needs the file's session (L5) |
| S2, S3 | buttons | "Keep this view", "Open anyway" | false, nothing sent; the loop goes on, no success promised |
| S4 | group label | "Open while changes may not be saved" | the comparison |
| S5 | Console row | "no API equivalent exists -- answering the question about changes that may not be saved is a choice made in the window; an open that follows has its own rows" | one row per answer; nothing is sent by it |
| S6 | note | "Not opened: another open had not ended yet." | step 1; also a cancelled run not yet settled |
| S7 | item 76, bullet 11 | "Recover at a start asks first when the data on the map may hold changes that are not saved in a project (item N says when it does not). If you go on, that session's data and changes take their place. A style value that the new session did not set stays, unless it is Colour by. Changes that an earlier Recover brought back are not offered again once the app has been closed normally." | "at a start": `recover` calls `runAdmitPath` only without a project's dataset; `null`; L10; `handleRecovered`; `admit`; `end_session` |
| S8 | item 113 | "The app asks first when the filter or the style may hold changes that are not saved in a project (item N says when it does not). If you go on and then open this project again, they are lost, and only after a crash can the app offer them again (item 76)." | kept style values go only when the project sets them; last clause is today's |
| S9 | item 89 | "it was still waiting for an answer to a question that an open asks" | both questions stand before any state is set |
| S10 | new item N | below | below |

S10: "**The app asks before an open replaces changes that may not be saved in a project, but some losses are not asked about.** It does not ask about a change made after the open has begun, about filter text that is not applied yet or a filter change that is still being checked, when the app is closed, or when its window is reloaded. It does not look at the selection or at where the map stands. A style value that you set earlier and that stayed when you opened other data counts as that data's own: a project or a recovered session that sets it replaces it without a question. When the session of the open file has ended, a project can no longer be saved, so the changes stay only as long as you keep the view. If you change the filter or the style while the question about an export stands and then go on, the export has already been asked to stop when the app asks about that change. A press made just as an open or a Recover ends can meet another button than the one you aimed at; if that is a Discard, that session's changes are removed for good. After a Recover from the list shown at a start, the app asks until a project is saved or other data is opened, also when nothing would be lost. It also asks when only a style value that would stay was changed, and again at each further try of the same open."

Clause check, in order: L1; L2; L4; L3; the comparison's inputs; L10; L5; step 3; L7 and L8, Discard removes the record; `null`, ended by `view.saved`, `admit` or `handleReopened`; case 8; section 2.4.

**Strings on main that become untrue,** all the advisor's words: item 76 bullet 11, "and does not ask about them"; item 113, "and the app does not ask first"; item 89, "the question an open asks about an export"; the bullet of ADV-2026-12-30-35 item 3 if merged, removed by turn 1. The source comments of these items, of `confirmOpen` and of `OpenDuringExportAsk.tsx`, and the dev-only text of a dropped `openPath`, change too. The human's words of items 4 and 88 stay true and stay.

### 2.7 Each way past the question

**Cured:**

| # | Way | By |
|---|---|---|
| W1 | a second Recover over recovered changes | `null` |
| W2 | Open, Open project, re-link over made changes | the comparison |
| W3 | changes that come while the export's question stands | the loop |
| W4, W5 | a save of other data; a save or its picker begun before the Recover | the resource is compared |
| W6 | an edit after Save was pressed | the values sent |
| W7, W8 | a recovered filter cleared, replaced or refused; a recovered value equal to the shown one | `null` |
| W9 | going on while a Discard runs | section 2.4 |
| W10 | a second click that meets a button below, or on a following question | section 2.1 |
| W11, W12 | the question moves the list, or is out of sight | section 2.1 |
| W13 | crossing opens, two of the same side too | section 2.5 |

**Left open:**

| # | Way | Said in |
|---|---|---|
| L1 | a change made while an open runs | S10 |
| L2 | filter text not applied, or its check not back | S10 |
| L3, L4 | a reload; a normal close | S10 |
| L5 | a save refused after the session ended | S10 |
| L6 | a project's Recover in flight when an open begins | source comment; item 89 has the loss |
| L7 | the last entry is answered, the list leaves, another control comes under the pointer | S10 |
| L8 | what section 2.2 leaves, and a Recover that comes alive under the pointer as an open ends | S10 |
| L9 | after Cancel the open is admitted all the same, and the other side began an open: from the kernel's last look at the cancel to the reply to `describe`, which the key does not cancel | source comment, AUTONOMY section 31 |
| L10 | a style value carried over from earlier data, replaced by a later open that sets it | S10 |

A source comment says that another client of the kernel is not asked. **Portability:** page code only; the operator row is owed on macOS too.

## 3. Cases and predicted outcomes

| # | Step | Today | After |
|---|---|---|---|
| C1 | open a second file, nothing changed | opens | the same |
| C2 | Apply a filter, Open another file | filter lost | asks; Keep sends nothing |
| C3 | set a fill colour, open, go on | colour stays | asks; colour stays |
| C4 | Recover one, Recover two | replaces | asks |
| C5 | Recover, save, Recover two | replaces | no question |
| C6 | open a project, change nothing, open another | opens | no question |
| C7 | a change and an export, then Open | the export's question | changes first, then the export |
| C8 | C7 with Keep at the first | not reachable | the export runs on |
| C9, C10 | a slow open, press Recover; then Cancel | both run | Recover disabled; enabled at once |
| C11 | an export, three entries, press a Recover | out of sight | both buttons in the window |
| C12 | set a colour, open B and go on, open a project with another colour | replaced | no question at the second, replaced (L10) |
| C13 | two picks from the panel both return a file | both run | the second is dropped, S6 |
| C14 | C7 with a double click on Open anyway | not reachable | the export's question stands, unanswered |
| C15 | the list's Recover runs, press Open or `/open` | both run | disabled; busy |

**Fixtures:** `filter-zoned.parquet`, `100k-happy-path.parquet`, and `slow-filter-scan.parquet` for the slow open, all under `target/fixtures/manual-walkthrough/`. The new suite reads each one's sha256 before and after and fails on a difference. No timing is measured. E1, E6 and E8 need an export or a slow open that still runs: if it ended before the reading, the step is inconclusive and never a pass, as `startExportThenOpen` in `e2e/selection.mjs` has it. The slow open declares its identity column, as `stepCancelOpen` in `e2e/admission-remediation.mjs` does.

## 4. Tests, each with the mutation that makes it red

| Test | Holds | Mutation |
|---|---|---|
| **Turn 1** | | |
| P1 `placeQuestion.test.ts`, new | the table of 2.1, no press, a press at the middle | the pressed box is not read |
| P2 `PanelQuestion.test.tsx`, new | outside `region-layers`; no `scrollTop`; focus without scrolling; Escape | drawn in the `region.layers` slot |
| P3 same | an answered block stays, off and without its class, until the pointer has left the block; a key ends it | removed at the answer |
| P4 `StudioLayout.test.tsx` | closed Layers opens, one row | not opened |
| P5 `PanelQuestion.test.tsx` | another control pressed while a question stands: side, focus and buttons anew | the id is not compared |
| P6 same | after a key or a press outside the panel: the bottom | the last press is kept |
| **Turn 2** | | |
| Q1 `savedView.test.ts`, new | the 14 cases | card order ignored; second: compared with the default |
| Q2 `workspaceState.test.ts` | a save of another resource changes nothing | **the resource is not compared** |
| Q3 same | a rebind's baseline holds the kept style; the first view keeps four members | no write in `admit` |
| Q4 `saveProject.test.ts` | `saved` gets the values sent, after success only | called before the reply |
| Q5 `App.openOverChanges.test.tsx`, new | C4 | **Recover writes the view as it is** |
| Q6 same | C6, then an edit asks | no write in `handleReopened` |
| Q7 same | an edit after Save was pressed asks | the save writes the view as it is |
| Q8 same | W3; second case: changes answered, the export's question stands, another edit, go on: asked again | **the loop ends after the export's answer**; second: the answer kept without its values |
| Q9 same | C7, C8: no `cancel()` | the order swapped |
| Q10 same | Keep: no call to the host | Keep answers true |
| Q11 same | C9, C10, S6; Recover is enabled after a refused open | **the place is not looked at** |
| Q12 `openPlace.test.ts`, new | only the run frees; a cancelled run that settles late does not free a later one; its own side waits for it | the token is not compared; second: its side is free at the Cancel |
| Q13 `RecoveryOffer.test.tsx` | W9 | Discard does not answer |
| Q14 `PanelQuestion.test.tsx` | a following question: same end, spot covered, off until the pointer has left the spot | live at once |
| Q15 `App.openOverChanges.test.tsx` | C13: one open reached the host, S6 shows, and the start's Recover stays disabled until the first run ends; second case: the panel's first run is cancelled and has not settled, a second pick returns, and it is dropped with S6 | only the other side is looked at; second: only the holder is looked at |
| Q16 `AdmissionPanel.test.ts` | `runAdmitPath` frees its key on success, refusal and a throw; a dropped call frees nothing | freed on success only; second: freed when dropped |
| Q17 `App.openOverChanges.test.tsx` | C15; the list's own Cancel frees the place | the panel does not read the place |
| **App window** | `e2e/open-over-changes.mjs`, new, with its own store | |
| E1, turn 1 | C11 with one and three entries, 200 and 260 px, both window sizes, for a real press on Open (with the slot) and each Recover: boxes, both buttons in the window, no entry moved | the question drawn in `region.layers` |
| E2, turn 1 | at a second click after Keep the block still stands and still covers the spot, and the click meets no button; the block goes when the pointer leaves it | removed at the answer |
| E3 | C4; Keep: no `recover_session` sent | Recover writes the view as it is |
| E4 | go on: the outline width that the second session did not set **stays** | `admit` resets the style |
| E5 | C2; Keep: no `open_dataset` sent | Keep answers true |
| E6 | C9, C10 | the place is not looked at |
| E7 | **recover, then save:** the file holds the recovered values and the next open does not ask | the save writes no baseline |
| E8 | C14; straight after the first click both buttons are off and the block lies under the pointer | live at once |

**Existing tests.** The row set in `App.selection.test.tsx` gets the new row. Four tests open over an edit through `openPath` and would hang: RA1 and RA2 (`App.workspace.test.tsx`), PB-R5 (`App.colour.test.tsx`), A1 (`App.recording.test.tsx`). Each answers the question by a click; its name and assertions stay. Further ones the first run finds are added by an amendment before their edit. RB12a to RB12g, UB13 and both RC8 keep names and assertions.

**Suites on main that meet the question,** read from their steps:

| Suite | Step of the open | Why |
|---|---|---|
| `console.mjs` | COPYTRUNC' and LABEL' | CLASSC' and GROUP' set the fill colour; if COPYTRUNC' is refused, LABEL' asks again |
| `jobs.mjs` | J-E2 | J-E1's filter |
| `regression.mjs` | MP' | FIND' applied a filter |
| `table.mjs` | PC-E2, PC-E3 | the filters of PC-E1, PC-E2 |
| `unplaced-rows.mjs` | E5, in a whole run | E4's Apply |
| `unplaced-rows-timing.mjs` | Q5, each trial after one with an Apply | the trial before |

Each uses one helper in `e2e/lib.mjs`, `openOverChanges`: it starts the open, waits for the question, presses "Open anyway" with a real click, moves the real pointer out of the block and **fails if no question comes**. Only the timing suite may pass "it may not come", with the reason beside it. A comment at each step says that it opens over changes. No assertion changes and no hook answers for the app. In `e2e/selection.mjs`, which meets the export's question more than once, `startExportThenOpen` begins with the same move of the pointer, so that no question there follows an answered block.

## 5. Predictions, unchanged, invalidators, falsification

**Predictions:** section 3; each test green at the final commit, each mutation red by name; exactly the six suites need the helper.

**Unchanged:** kernel, engine, protocol, Tauri commands, `capabilities/`; the project file and the session record; the export's question and the moment of its cancel; what an open keeps and clears; Discard; item 88.

**Each of these stops the build and goes to the custodian:**
1. In E1 a button is outside the window, an entry moved, or fewer than three lines of text show.
2. In E2 the answered block does not go when the pointer has left it.
3. The block covers a part of the map.
4. A comparison case needs a value that `ViewState` does not hold.
5. An open replaces the data and does not pass `confirmOpen`.
6. A suite outside the six meets the question, or one of the six does not.
7. An existing assertion would have to change, but for the row set.
8. The place stays held after its run has settled, or is freed by another run.
9. `styles.css`, the kernel or the wire would have to change.

**Falsification.** The form is wrong if, after turn 2, a user can lose applied changes through an open in a way that is not among L1 to L10.

## 6. Instruments

All are assertions: calls, rows, boxes. The boxes of E1 are recorded and claim no performance.

## 7. Declared values and ceilings

One constant: 8 px in `placeQuestion`. Lines are added plus removed, by `git diff --numstat origin/main...HEAD` without this form. **Stop at a turn's sum;** a file may pass its line by a third inside it.

| Turn 1 | Lines |
|---|---|
| `layout/placeQuestion.ts`, `layout/PanelQuestion.tsx`, new | 60, 125 |
| `layout/StudioLayout.tsx`, `App.tsx`, `feature/OpenDuringExportAsk.tsx`, `look.css` | 35, 27, 10, 45 |
| `admission/AdmissionPanel.tsx`, `e2e-test-surface.ts`, `console/surfaceRegistry.ts` | 12, 8, 2 |
| `placeQuestion.test.ts`, `PanelQuestion.test.tsx`, new | 70, 160 |
| `StudioLayout.test.tsx`, `App.selection.test.tsx` | 30, 10 |
| `e2e/open-over-changes.mjs`, new; `package.json`; `e2e/README.md` | 170, 2, 8 |
| `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md` | 15, 8 |
| **18 files** | **797** |

| Turn 2 | Lines |
|---|---|
| `workspace/savedView.ts`, `admission/openPlace.ts`, `feature/OpenOverChangesAsk.tsx`, new | 45, 40, 45 |
| `workspace/workspaceState.ts`, `project/saveProject.ts`, `App.tsx` | 45, 12, 140 |
| `AdmissionPanel.tsx`, `RecoveryOffer.tsx`, `PanelQuestion.tsx`, `console/surfaceRegistry.ts` | 48, 25, 35, 5 |
| `savedView.test.ts`, `openPlace.test.ts`, `App.openOverChanges.test.tsx`, new | 90, 50, 355 |
| `workspaceState.test.ts`, `saveProject.test.ts`, `AdmissionPanel.test.ts` | 60, 30, 40 |
| `RecoveryOffer.test.tsx`, `PanelQuestion.test.tsx`, `App.selection.test.tsx` | 30, 40, 5 |
| `App.workspace.test.tsx`, `App.colour.test.tsx`, `App.recording.test.tsx` | 12, 6, 6 |
| `open-over-changes.mjs`, `lib.mjs`, `console.mjs`, `jobs.mjs`, `regression.mjs` | 242, 42, 8, 6, 4 |
| `table.mjs`, `unplaced-rows.mjs`, `unplaced-rows-timing.mjs`, `selection.mjs`, `e2e/README.md` | 8, 4, 10, 2, 10 |
| `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md` | 22, 12 |
| **34 files, ten of them also in turn 1** | **1,534** |

**Shared with other pull requests:** `App.tsx`: 469 holds one import line and two lines in the map slot, 477 two import lines and three lines at or near it. This form changes no line of the map slot.

## 8. Block on sight

1. A baseline written by a start's Recover with anything but `null`, or by an edit, or read from `workspaceRef` before the dispatches are in it.
2. A save that writes it without comparing the resource, or with values it did not send.
3. An open that does not pass the loop, or a loop that ends without reading both again.
4. An export cancelled before the changes were asked about in the same pass.
5. A question inside the scroller or over the map; a write to `scrollTop`.
6. A place that its own Cancel does not free, that another run can free, or that lets a second run of any side through.
7. An answered block whose buttons work or that goes while the pointer is in it; a following question that is live, or uncovers the pressed spot, before the pointer has left it.
8. An assertion weakened; a hook that answers for the app; "it may not come" outside the timing suite.
9. A sentence that promises what L1 to L10 break; a sentence of the human's changed.
10. A line in `styles.css`, the kernel, the engine or `protocol/`.
11. The recovery nodes closed with turn 1.

## 9. Gates

The form has had its gates (section 0); both build gates follow for each turn. Turn 1 alone is whole: it cures the export's question and claims nothing about changes. Until both turns have merged, a request for a version goes to the advisor first.

**Before each build gate:** typecheck, vitest, lint, `verify-cites`, section 4's mutations, the new suite, `selection.mjs`, `recover.mjs`, `reopen.mjs`; in turn 2 every app-window suite.

**Operator, one walkthrough row for each turn, with a blank log:** a press on Open through the real picker with a double click in it. Is the question seen, and does nothing below answer? Can the window be used while the picker stands? Turn 2 also adds one sentence to the walkthrough's Prerequisites: a row that opens over a filter or style meets the question and answers "Open anyway" (AC6, AC7 and M7 at least).

| The human's rule of 2026-12-17 | How it is kept |
|---|---|
| "An operation says which records it will use, and how many when that is known, beside its button." | An open uses no records of the map. The question names what is at stake beside its buttons, and shows no count |
| "Scrolling never changes a control that is not open." | The scrolling text holds no control |
| "Opening a tool never moves the map." | The block lies over Layers. A closed Layers opens as its toggle opens it, which narrows the map; no code here sets its centre or scale |

**Posture,** the same for both turns: (a) docs/09: changes nothing. (b) How the data plane admits a consumer (ADR-019, which is Proposed, and ADR-020): changes nothing. (c) What the page may call: changes nothing.

**ADRs that speak of it, no change to any:** ADR-006 (no way back is promised); ADR-018 (no cancellation figure is given; a Cancel counts as requested, not as observed); ADR-036 section 9 (the record's life); ADR-037 (asking at a reload is still not taken). docs/01 principle 6: the comparison only decides whether to ask; the kernel stays the authority on what is saved.

## 10. Amendments

None.

### Amendment 1 (turn 2)

*Class 1: written after the build's first unit run was seen (697 passed, 19 failed, at 47df49fd3). Item 5 is class 3. Item 6 prepares a class 8 record.* No sentence above is edited; where this amendment differs, it holds. No word that the user reads changes.

**1. What the run showed.** The build stopped at section 5, stop 7. The assertion stays and a step is added (item 4), so stop 7 is not used up and stands for the rest of the build. No prediction of section 3 is invalidated.

**2. An edit while the question stands** (2.4, events table).
OLD: "| an edit, a resolved save, the session's end | the question stays; its words and answers hold |"
NEW: "| an edit, a resolved save, the session's end | the question stays and its words hold. Its answer counts for the values read when it came up: after Open anyway, step 2 reads the view again and asks again if it now holds other unsaved changes |"

**3. Two further sentences.**
2.5, OLD: "| S6 | shown at the question's place; it never replaces a standing question; gone after the next press or key |"
NEW: "| S6 | shown at the question's place; it never replaces a standing question; it takes no focus, since it asks nothing; gone after the next press or key |"
2.6, OLD: "The source comments of these items, of `confirmOpen` and of `OpenDuringExportAsk.tsx`, and the dev-only text of a dropped `openPath`, change too."
NEW: "The source comments of these items and of `confirmOpen`, and the dev-only text of a dropped `openPath`, change too."

**4. Existing tests, named before their edit** (section 4). Names and assertions stay.

| Test | Step added | Prediction |
|---|---|---|
| `App.recover.test.tsx`, "N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover" | the list's Cancel before Open project; one comment line says why | green; red at its disabled assertion under each of its recorded mutations M2, M4 and M6, observed anew |
| same file, "a_tile_request_under_another_filter_object_or_for_a_dataset_no_longer_admitted_ends_nothing" | Open anyway after the second Open project | green |
| `App.conditions.test.tsx`, C-A3 "a successful open clears everything, and Problems says so" | the second open is started, answered, then awaited | green |
| `App.reopenNotApplied.test.tsx`, T-R4 | Open anyway at the second and third reopen | green |
| same file, T-R6 | Open anyway at the third reopen, both arms | green |

In the last file `reopenTo` is told when a question is expected, and the click fails if none comes. The ten failures that followed a hung test in their file are predicted green.

**New tests,** all in `App.openOverChanges.test.tsx`:

| Test | Holds | Mutation |
|---|---|---|
| Q18 | a filter is applied and an open asks; the outline is changed while the question stands; Open anyway: asked again, no further open reached the host; Open anyway: it opens | in `confirmOpen`, `agreed` is read after the answer |
| Q19 | the focus is in a text field when S6 comes and stays there; S6 goes at a press | S6 takes the focus as a question does; second: no listener for the press |
| Q20 | while the list's run holds the place, re-link and the copy question's buttons are off; a re-link picker dismissed while a run of the panel holds leaves that run's Cancel button | the list's hold is not read there; second: the dismissed picker writes its note always |

Predictions: each green; each red by name under each of its mutations. The forms' disabled state has no unit test.

**5. Test text (class 3).** `PanelQuestion.test.tsx`, P5's last message, line 132 at 47df49fd3. OLD: "a question that follows an answered one has live buttons". NEW: "a question that follows an answered one has live buttons when the pointer is not on the pressed spot". The assertion stays.

**6. Section 7.** Its table is not edited. Added files: the three test files of item 4. Turn 2 now stops at **1,660 lines and 37 files**, by the same count. At 47df49fd3 it stands at 1,340 lines and 20 files. Past their line by more than a third: `openPlace.ts` 72 of 40 (it also holds the hook that reads the holder), `PanelQuestion.tsx` 76 of 35 (the whole follower rule), `AdmissionPanel.tsx` 71 of 48 (the run's key and the disabled controls). `App.openOverChanges.test.tsx`, 451 of 355, will pass it too, and `PanelQuestion.tsx` grows by about 6. At the final commit a class 8 record gives the measured figures.

### Amendment 2 (turn 1)

*Class 1: written after turn 1's build gate was read (the reviewer, FAIL at 46ce22a26: a press on the empty ground of the Layers panel gives the question no height). It redesigns one rule of section 2.1 by ADV-2026-12-31-84. Item 7 prepares a class 8 record.* No sentence above is edited; where this amendment differs, it holds. It was written before any code of it.

**1. What the gate and the architect's page showed.** That FAIL is the third of the piece. The code took any pressed element for the control, and section 2.1 does not say what a press on no control does. The page found two more cases with too little room, both when the window is made lower while the question stands: the end chosen at first is kept (R1), and the height is not held to the panel's (R2). No prediction of section 3 was missed by this. Untrue are "the buttons are always shown" in section 2.1 and "The rules hold either way" in section 0. Too wide are "never covers the pressed control" in section 2.1, with the sentence after it, which end when the user scrolls the panel (item 2), and "the question stands inside the visible Layers panel" in section 1, which holds only above the limit of item 3. All of this is by reading and by unit probes. Not shown by a run: any of it in the app, and whether the window takes a click while the file picker stands.

**2. The rule** (section 2.1, for a standing question):

> The last pressed control is the last button pressed in the panel. A press on anything else in it changes nothing. The question stands on the side of that button with more room, worked out anew when window or panel change size, and is never higher than the panel.

| Row of 2.1 | Now |
|---|---|
| Which end | The side of the last pressed button that has more room; as much on each side, no press, or a press forgotten: the bottom |
| Last press | Read by `pointerdown` on a button in the panel. A press on the panel's ground, its scrollbar, a gap, a text, a heading or a field changes nothing. A key, or a press outside the panel, forgets it, as before; a press inside the block changes nothing, as before |
| Height | At most that room, and at most the panel's height, less 8 px. The text scrolls inside. The buttons are shown wherever that room holds them (item 3) |
| What moves | Nothing in the panel, as before. End and height are both worked out again when window or panel change size, from the button the question was placed from: its box then, or its old one if it is gone or out of view |

In the code: `onPointerDown` in `PanelQuestion.tsx` takes the nearest `button` and returns if there is none; `placeQuestion` loses its argument `kept` and holds each side's room to the panel's height. **Given up:** the question may change ends while the user changes the size of the window or the width of Layers, and when a scroll bar comes or goes in the panel, which counts here as a change of its size. A button of the question can then come to lie under a pointer that rests in Layers; only a further click presses it.

**Unchanged:** identity, the opening of a closed Layers, the answered block, the focus, the styles, the slot for Open; and that scrolling the panel under a standing question does not move the question, so that the pressed button can then pass under it. The rule for a following question is turn 2's and gets its own amendment.

**3. The limit.** In a window too low for the block's two buttons on either side, they cannot both be shown inside it. By the page's arithmetic from the styles, which is no measurement, the buttons need about 91 px and the limit lies at a window about 330 px high. The app sets no least window size. Escape still keeps while the focus is in the block; after a press elsewhere it does not. A higher window brings the buttons back. A little above the limit the buttons show with few or no lines of the text. The source comment of `placeQuestion` says so. Whether the limitations list needs a sentence is the reviewer's to say at the build read; its words then go to the advisor first.

**4. Unit tests,** each written before the code; all but P8 seen red on 46ce22a26's code, and each of the four red under its mutation at the new head. In `PanelQuestion.test.tsx` the panel's box runs from 40 to 720.

| Test | Holds | Mutation, and what is then read |
|---|---|---|
| P7 `PanelQuestion.test.tsx` | a press on the button at 576, then one on the panel's ground: top, 528 px | any element counts, as before: bottom, 0; second: a press on no button forgets the press: bottom, 672 px |
| P8 same | Layers is closed while a question stands: the block is hidden and nothing is answered; opened again: the same block at the same place | `hidden={false}` in `StudioLayout.tsx`: the block shows while Layers is closed |
| P9 same | a press on a button at 333: bottom, 354 px; the panel then ends at 432 and the window says `resize`: top, 285 px; second case: the panel ends at 720 again and the window says `resize`: bottom, 354 px; then the button stands at 396, as in a narrower Layers, and only a stand-in for the panel's `ResizeObserver` reports it: top, 348 px | the end is kept: bottom, 66 px; second: the panel is not observed: bottom, 354 px |
| P10 `placeQuestion.test.ts` | a button at 576 and a panel from 40 to 432: top, 384 px | the panel's height is not looked at: 528 px |

P8 is green on 46ce22a26's code: it closes a gap in the tests and cures nothing. P1 to P6 keep their names, their assertions and their results.

**5. Two new steps in the app's window, E9a and E9b,** in `e2e/open-over-changes.mjs` (E3 to E8 are turn 2's); the suite's entry in `e2e/README.md` names both. Each has its own start: one entry in the start's list, Layers 260 px, window 1280x800, a whole-file export that runs. "Shown" is here: both buttons inside the window and inside the block.
- **E9a, the window is made lower.** A real press on Recover: the question at the bottom. The window goes to 1280x480: the buttons shown, the block inside the panel and not over the map, at the top. Back to 800: at the bottom, the buttons shown. Keep.
- **E9b, the ground.** A real press on Recover, the question, Keep. Then a press at a point where the panel itself is the topmost element and which does not scroll it; if there is none, the step fails and says so. Then `openPath`: the question comes at the same end with the same greatest height as at the first press, the buttons shown. Keep: the file is not opened.

If the export ended before a reading, the step is inconclusive and never a pass. **Each runs twice:** once on 46ce22a26's code, predicted red (E9a: at 480 a button outside the block; E9b: another greatest height); once at the new head, predicted green. If a first run is not red, the work stops and the report goes to the advisor: the case is then not what the reading says.

**6. The evidence at the one new head:** typecheck; the whole vitest; `verify-cites`; P1 to P10, with the mutations of P7 to P10; E1 and E2 whole, E9a, E9b and `selection.mjs`, once each; CI green, with the commit named. The mutated runs of E1 and E2, `recover.mjs` and `reopen.mjs` are not run again: their logs stand, since no line that they rest on changes. **Then two narrow reads:** the reviewer the changed lines, the tests and the words; an architect this amendment and `placeQuestion`.

**7. Section 7.** Its table is not edited. Turn 1 now stops at **940 lines and the same 18 files**, by the same count; at 46ce22a26 it stands at 814. Expected on top of that: the suite about 32, the two test files about 47, the code about 4, the words about 2; estimates. The suite was past its line by more than a third already (280 of 170). At the final commit a class 8 record gives the measured figures.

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

**9. Stops.** Those of section 5 stand, 7 among them: an existing assertion that would have to change stops the build. Added: a button is not shown in E9a or E9b at the new head; a first run of the two is not red (item 5); a line past 940 or a nineteenth file; the block changes size or end with neither the window nor the panel changing size. **This amendment is wrong** if at the new head, in a window above the limit of item 3, a press that item 2 names or a change of the size of the window or of Layers leaves a button of the question outside the window or outside the block.

**10. Gates and posture.** A read of this amendment, or of the build, that ends without a pass stops the piece, and it goes to the human (ADV-2026-12-31-84 item 4). The architect's first read of this amendment ended so, the fourth in all. By ADV-2026-12-31-87 the piece goes on once more, with the words of both reads entered; a further gate without a pass, in either of its two turns, stops it and it goes to the human again. The human's three rules are kept as section 9 has them: the question shows no count; the scrolling text holds no control; nothing sets the map's centre or scale. docs/09, how the data plane admits a consumer, and what the page may call: changes nothing. No dependency, no ADR, no line of `styles.css`, the kernel, the engine or `protocol/`.

### Amendment 3 (turn 1), 2027-01-01: pull request 552 at 11a5f5ab2b614cc5e9c36dddf93b3c1a0208b4ad

*Class 8, budget overrun, §7 not edited; with it class 1, post-result, closing for turn 1. It opens no gate route. Turn 2 is not closed by it.*

- **Size.** Section 7 declares 797 lines in 18 files for turn 1; amendment 2 set the stop at 940 and the same 18 files. Measured at 11a5f5ab2, added plus removed against main at 98bdc4fd5: **934 lines in 18 files.** The figure was 934 at 28c2e314e too, before main was taken in.
- **Files above their line:** `open-over-changes.mjs` 335 of 170; `PanelQuestion.tsx` 154 of 125; `PanelQuestion.test.tsx` 208 of 160; `look.css` 50 of 45; `OpenDuringExportAsk.tsx` 13 of 10; the walkthrough 10 of 8. Only the first is past its line by more than a third.
- **Why the suite is so long.** Its first commit had 221 lines: the estimate had counted the cells and not what each cell prints, so that a red one can be read. 35 came while it was first run, among them the end of its own export, a small window in each cell and the count of answers. 24 print what the page holds when a start of the app fails (ADV-2026-12-31-50, item 2). 55 are E9a and E9b with their printed readings and the named conditions under which each is inconclusive and never a pass.
- **Why the unit tests and the block are longer:** P7 to P9 came by amendment 2; the block listens to the window and to the panel.
- **FAIL in all: four.** Both form gates of draft 1; the reviewer's build gate at 46ce22a26; the architect's first read of amendment 2. By ADV-2026-12-31-87 the piece went on once more. Since then every read has passed: the architect's of the entered amendment; both narrow reads of the build at 28c2e314e (`state/consults/gates/2027-01-01-the-question-at-an-open-turn-1-the-placing-rule-build-read-reviewer.md`, `state/consults/gates/2027-01-01-the-question-at-an-open-turn-1-the-placing-rule-build-read-architect.md`), nothing blocking; the reviewer's of main taken in (`state/consults/gates/2027-01-01-the-question-at-an-open-turn-1-main-taken-in-narrow-read-reviewer.md`), PASS without a finding.
- **The evidence of amendment 2, item 6,** at 28c2e314e (`state/consults/gates/2027-01-01-the-question-at-an-open-turn-1-the-placing-rule-build-worker-report.md`): typecheck; the whole vitest, 2036 of 2036; P1 to P10, and six mutations red as named; on 46ce22a26's code E9a and E9b red as foretold. The app's runs count as they were made on one program (`state/consults/gates/2027-01-01-the-question-at-an-open-turn-1-the-app-built-once-by-the-suites-own-start-worker-report.md`): E1 in 26 of 26 cells, E2, E9a, E9b and `selection.mjs`, all passed. `recover.mjs` and `reopen.mjs` passed at 46ce22a26.
- **After 28c2e314e:** main taken in once, at 98bdc4fd5, by one merge commit, d24f7f8b8. Its one conflict was in `KNOWN-LIMITATIONS.md`, where main had taken number 133: **turn 1's new item is 134.** Then one commit of words alone, 11a5f5ab2: item 134 and its source comment as ADV-2027-01-01-16 gives them, with the sentence on a very low window that item 3 of amendment 2 left open, and the architect's words in the comment of `placeQuestion`. The reviewer finds that the app's runs still speak for this head and that none is owed.
- **Checks at 11a5f5ab2:** 14 rows, all completed with success, the whole test run of the shell among them.
- **No run has shown:** whether the window takes a click while the file picker stands; the scroll bar as ground; a window lower than 420 px; a button that is gone or out of view when the place is worked out again; row AR1 by hand.
- **Carried to turn 2's own amendment:** a test that a press inside the block changes nothing, and the architect's four points in answer 6 of its narrow read.
- **No stop** of section 5 or of amendment 2, item 9, was met at the final head.

### Amendment 4 (turn 2), 2027-01-01: where a following question stands, and how high, under turn 1's placing rule

*Class 1, post-result: written after both builds of turn 2 and all results of turn 1 were seen, and corrected once from a trial, `state/consults/2027-01-01-the-question-at-an-open-turn-2-second-amendment-trial-tester.md`, whose changed lines were tried again, `state/consults/2027-01-01-the-question-at-an-open-turn-2-second-amendment-second-trial-tester.md`; it invalidates no prediction of section 3. Not class 9: `state/directives/2026-12-31-advisor-ruling-adv-2026-12-31-84-the-question-at-an-open-its-placing-rule-redesigned.md`, item 7, which orders it, rules on this piece and is no standing rule. Item 8 prepares a class 8 record.* No sentence above is edited; where this amendment differs, it holds. Written before any code of it on the branch. No word that the user reads in the app changes.

**1. The rule** (section 2.1).
OLD: "**A question that follows while an answered block stands** (turn 2) takes its place: the same end, at least the same height, so that the pressed spot stays covered. Its buttons are off until the pointer has left the box of the pressed button or a key is pressed."
NEW: "**A question that follows while an answered block stands** (turn 2) stands where that one stood. It is placed from the same box, that of the button pressed before the answered question, as it was last read there, whatever has been pressed, scrolled or taken away since. Until its buttons are live it is also at least as high as the answered block was, within its greatest height. If the pointer stands in the box of the button that answered when it comes, its buttons are off until the pointer is seen outside that box, or a key is pressed; until then a click on that spot presses nothing, whatever lies there, also when that question has gone. A question that comes before then stands where that one stood, under the same rule. The note S6 counts as a question here. When window or panel change size, end and height are worked out anew from the same box."

Section 8, item 7.
OLD: "a following question that is live, or uncovers the pressed spot, before the pointer has left it."
NEW: "a following question that is live before the pointer has left the pressed spot (or a key is pressed), or that uncovers it before then with no change of the size of window or panel; a click on that spot that presses anything before then."

**2. The code, in `PanelQuestion.tsx` alone.** (a) to (d) answer the four points of the turn 1 build read.
- (a) *Third argument.* It goes; main's `placeQuestion` with two arguments stays. `placedRef` also keeps the box last used, with the panel's top then. A follower takes that box with no element, so `pressedSpan` answers by its last two lines.
- (b) *Least height.* It is kept in `off`, beside the spot, and drawn only while `off` is not null, as the lesser of it and `place.maxHeight`. It is not kept in `place`, which `read` replaces at the observer's first report.
- (c) *Size change while the buttons are off.* End and height are worked out anew, and the spot can then lie open. So the effect that turns the buttons off also stops, on the document, every click inside the spot; the block's own stop stays.
- (d) *A pressed button that is gone.* A follower asks nothing of the button. The first question uses main's rule: the old box under the panel's top.
- (e) *Going live moves no button.* At the bottom end the block shrinks from above, so its content lies at its lower edge (`justifyContent: "flex-end"`, inline); at the top end nothing is set.
- (f) *The off state belongs to the spot, not to one question.* `off` carries no question's number. It ends only when the page sees the pointer outside the spot, or a key:
```
const [off, setOff] = useState<Answer | null>(null);
const offSpot = off?.spot ?? null;
// a new question, in the placing effect
placedRef.current = { id, press: followed === null && off === null ? lastPressRef.current : (placedRef.current?.used ?? null), used: null };
read();
if (followed !== null) setOff(within(followed.spot, pointerRef.current) ? followed : null);
// the off effect: again for each question, since its buttons can be new elements
}, [offSpot, id]);
```
- (g) *Limit.* A click that a script or an assistive tool sends, with no pointer and no key before it, does not end the off state. So if Layers is closed that way, or such a click carries a position in the spot, a click on the spot still does nothing. The same holds for a second tap of a finger on the same spot, and when the pointer goes from the spot straight out of the window, or a picker comes up under it, and it returns to the spot with no move seen outside it. Once the question has gone, nothing shows that the spot is still dead; the source comment says so. The user loses nothing by it: nothing is pressed, and a move or a tap outside the spot, or any key, ends it.
- (h) *Focus, left as it is.* After an answer by pointer, a follower of the other kind has new buttons, so the focus held before is no longer known: Escape there gives it to the map.

**3. Tests, written before the code.** "Merged" is main's `onPointerDown`, `pressedSpan`, `read` and `placeQuestion`, with turn 2's follower lines less the third argument. Readings are end, greatest height, least height. All were read as named, Q24 in the second trial.

| Test | Holds | Merged | Mutation and its reading |
|---|---|---|---|
| Q14 as built, no assertion changed | the button has moved to 300 to 320 meanwhile: top | **red**: bottom | the follower reads the button's box now: bottom |
| Q14, second case: another button pressed while the first question stands | `low`, question, press `high`, answer, follower: top, 528 | **red**: bottom, 597 | placed from the last press: bottom, 597 |
| Q14, third case: least height only while off | 212; 212 after a `resize` that changes nothing; none once the pointer has left the spot | **red**: none after the `resize` | two places each: (a) kept in `place`: none after the `resize`; (b) kept when live: 212 at the end |
| Q22: size change while off | panel 40 to 500, button 90 to 115, block 242 high, spot 440 to 460: bottom, 377, 242, content at the lower edge. Panel to 300: 177, 177. Panel to 720: 597, 242; a click at 450 on a panel button does nothing, buttons off. Pointer leaves: live, no least height | **red**: no least height after the first change | (a) not capped: 242 at 300; (b) no stop on the document: pressed once; (c) no `justifyContent`: empty |
| Q23: the button is gone | `low` removed under the first question and its box empty, `resize`: top, 528; follower: top, 528; panel ends at 432: top, 384 | green, closes a gap | `pressedSpan` always reads the box now: bottom, 672 |
| Q24: a follower is replaced, then goes, the pointer unmoved | third question: top, 528, 212, buttons off, a click on the spot answers nothing. It goes: a click on the spot presses no panel button. After the pointer has left: pressed once | **red**: bottom, 597, none, live | (a) `off` cleared by a question that follows no answer: no least height, live; (b) that question placed from the last press: bottom, 597; (c) the off effect not run again: live; (d) the spot held only while a question stands: pressed once too early |
| Q24, second case: the note after an answer | `low`, question, press `high`, answer, note: top, 528, 212. A press on the note and a click on the spot press no panel button. A question that comes then: top, 528, 212, buttons off | **red**: bottom, 597 | the off state is not set for a note: no least height |
| P11: a press inside the block changes nothing (from turn 1) | `low`, question, press in the block, Keep, pointer leaves, new question: top, 528 | green, closes a gap | the early return for the block in `onPointerDown` gone: bottom, 672 |
| Q21, `App.openOverChanges.test.tsx`: S6 beside a standing question | a panel run cancelled but not settled; the list's Recover asks; the panel's second pick returns: the question stands, no note, no further open | green, closes a gap | the note is set whatever stands: the question is gone |

Q14's two new cases are tests of their own.

**4. Amendment 2's stop** on size and end. One thing is excepted: a follower's height may fall, once, when its buttons come alive. Its end and its greatest height do not change then, and no button of it moves. A follower is a new question, so its own height at its coming is no change in the sense of the stop. The rest holds, for a follower too.

**5. Owed cases.** The dismissed re-link picker: Q20, second half, covers it. S6 beside a standing question: Q21. S6 after an answer: Q24, second case. A follower replaced: Q24. These two are not left as limits, since a click there could open over changes or discard a record.

**6. Main is taken in** by a merge, before any code of this amendment.
- In `PanelQuestion.tsx`, `placeQuestion.ts`, their tests and this form, main's lines stand where both changed them.
- Limitations: the branch's copy of turn 1's item goes. S10 takes the next free number at the merge, and both references to it (S7 in item 76, S8 in item 113) follow it. In item 76, S7 replaces main's bullet whose sentence ends "and does not ask about them."; main's later bullets stay. In that item's source comment the words on bullet 11 are the branch's, and those on bullets 12 and 13 are main's. S9 goes into item 89. S10 gains at its end, by ADV-2027-01-01-32 item 4: "After you answer this question, a second one can come at the same place. Its buttons do nothing until the pointer has left the button you pressed, or you press a key. On a touch screen, tap somewhere else first." Its source comment says that the third of these sentences is read in the code and was not tried on a touch screen.
- Walkthrough: turn 2's part takes the next free letter at the merge. Its row takes AR1's words, ruled by ADV-2026-12-31-84 item 5, for where the question stands and for what is done in the window.
- Files of both turns: `App.tsx`, `AdmissionPanel.tsx`, `PanelQuestion.tsx` and its test, `surfaceRegistry.ts`, `App.selection.test.tsx`, `open-over-changes.mjs`, `e2e/README.md`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`. Main has also changed `unplaced-rows-timing.mjs` and `App.reopenNotApplied.test.tsx` since the branch began. No change of main's outside a conflict is dropped.
- The suite: E9a and E9b run first, since they need exactly one entry. `withApp` waits for at least its count of entries; E1 checks its own count. E8 gets two cells: Open (bottom end; the follower's buttons stand at the same place before and after they go live), and the first Recover at 200 px (top end; the least height covers the spot). Each gets a mutated run: without `justifyContent` the buttons move; without the least height the spot lies open.

**7. Evidence, at one new head.** `npm run typecheck`; the whole unit run; `verify-cites`; the mutations of item 3, and again every recorded mutation in `PanelQuestion.tsx` or `placeQuestion.ts` (P3, P5 to P9, Q14, Q19 among them). P9's first mutation is written anew at the two listeners, since `read` now also places a new question. Other mutation logs stand unless the merge changed their line. `open-over-changes.mjs` whole, with the mutated runs of section 4 for E3 to E8; every suite in the app's window once (section 9). E1, E2, E9a and E9b run again: the placing, the click and the leaving of the block in `PanelQuestion.tsx`, and `confirmOpen` in `App.tsx`, all change. CI green, its commit named. T-R6: if it is red at the usual limit in the full run on the final candidate, turn 2 goes to no gate and the matter goes to the advisor (ADV-2026-12-31-48 item 2); neither limit nor test is changed.

**8. Size.** Section 7 is not edited. 1,586 lines and 37 files stand. By section 7's count, against main, the trial's code adds 29 in `PanelQuestion.tsx` (55 lines of its own diff), and its tests add 112. With 2 (f) and Q24 the second trial measured 28 and 135, with no mutation comments; these add 8 to 16. Q24's second case adds about 12, three comments put right about 3, the suite 17 to 35 and its README 3: 1,792 to 1,818, no new file. The merge itself can move the 1,586. Stop: **1,850 lines added plus removed, 37 files**, ruled by ADV-2027-01-01-32 item 3 in place of the 1,790 of ADV-2027-01-01-21 item 1 and the 1,660 before it. A class 8 record gives the final figure.

**9. Gates and stops.** The reviewer and an architect who did not write this read it narrowly; then the build; then both build gates, each asked in so many words what ADV-2026-12-31-43 item 4 and ADV-2026-12-31-48 items 3 and 4 order. Four gates of this piece ended FAIL; by ADV-2026-12-31-87 one more without a pass, in this turn too, stops it and it goes to the human. The stops of section 5 and of amendments 1 and 2 stand, the last as item 4 says. Added: a test of item 3 that is not red, or not green, on the merged code as named; a line past the stop or a 38th file; E8's Recover cell leaves the spot open.

**10. Wrong if**, once a question or the note has followed an answered block and with no change of the size of window or panel, it stands at another end than the question it follows, or if any click on the pressed spot presses something before the pointer has left it or a key is pressed.
The human's three rules (the question shows no count; no control lies in the scrolling text; nothing sets the map's centre or scale): changes nothing. docs/09: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing. No dependency, no ADR, no line of `styles.css`, `look.css`, kernel, engine or `protocol/`.

*Both narrow reads before this commit ended PASS WITH NOTES, nothing blocking: `state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-second-amendment-read-reviewer.md` and `state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-second-amendment-read-architect.md`. What changed after them is entered as `state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-32-turn-2s-amendment-after-both-reads-its-stop-and-a-second-tap.md` has it.*

### Amendment 5 (turn 2), 2027-01-01: what the suites showed in the app's window, and step E8's order

*Class 1, post-result: written after the suites had run at bcc429ce3f7fc41f92ac769d0c176b57beb76a54 (`state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-suites-tester-report.md`). Ordered by ADV-2027-01-01-52 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-52-the-question-before-an-open-turn-2-its-runs-are-not-yet-whole-enough.md`), item 3, and ADV-2027-01-01-53 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-53-the-question-before-an-open-turn-2-one-line-of-the-suites-readme.md`). It invalidates no prediction of section 3. No sentence above is edited; where this amendment differs, it holds. No line of product code changes with it, and no word that the user reads in the app.*

**1. Amendment 4, item 6, its last sentence on E8.**
OLD: "without the least height the spot lies open."
NEW: "without the least height the following block is lower than the answered one; the pressed spot stayed covered when this was run."
In the whole run at 200 px the following block was 364 px high with its least height and 361 px without it. So the Recover cell shows the height and not the covering. The words "the least height covers the spot", in the sentence before it, are read the same way. That the least height covers the spot rests on the unit tests that hold it in numbers, Q14, Q22 and Q24 of Amendment 4, item 3. Item 9's stop, "E8's Recover cell leaves the spot open", was not met in any run.

**2. Two heights of one answered block.** In the Recover cell it was 364 px high in the whole run and 385 px in the mutated run without the least height. Why is not established.

**3. The order of E8's checks.** With "live at once" (section 4, the mutation of E8) the step ended inconclusive, twice: its first reading had both buttons live, but it asked about the export's end at both readings before it looked at the buttons, and the second click had by then pressed the live Cancel. From here on the step judges the first reading whole (the export still runs; both buttons are off; the spot is covered) before it asks at the second whether the export had ended. No check becomes weaker, and an inconclusive step is no pass. This is one commit in `e2e/open-over-changes.mjs`, 7b8ccd352e792431bb71d668f47ba1b855ed6839. A second commit, bb509440b40fc77a2854ef9dae7c41fd4aa66965, changes one line of `e2e/README.md` to the same words as the suite's comment: the following block is as high as the answered one.

**4. The timing suite.** `unplaced-rows-timing.mjs`, Q5 on the file P, ended at its limit of trials with none counted. All its opens were admitted. It is the one suite that may pass "it may not come" (section 4), and its output does not say whether the question came: that is not shown. Its own log holds one line of a panic in the engine's stream after an interrupt; which trial it belongs to is not established. The branch changes no file of the kernel, the engine or the protocol.

**5. The cut-off run.** The first run of `command-bar.mjs`, begun at 11:35:12Z, was stopped from outside after six steps, each passed, and with it the script that held the machine. It has no verdict and is no red. The reason is the one that the tester's tool stated, low memory; nobody verified it. The second run, at the same head, passed whole with exit 0 and stands as that suite's run.

**6. Evidence at two heads.** At 7b8ccd352 ran again, in one hold (`state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-suites-again-tester-report.md`): `open-over-changes.mjs` whole, ten steps of ten passed; E8 three times with one line of the product changed, each red by the reading that names it, "live at once" by its own condition, both buttons live at the first reading; `command-bar.mjs` whole, passed. In the Recover cell the answered block was 364 px high with and without the least height, the following one 364 and 361 px, and the pressed spot stayed covered. Every other run stands from bcc429ce3, and these stand for the last head: the comparison of bcc429ce3 with bb509440b shows `e2e/open-over-changes.mjs` and `e2e/README.md` and no other file.

**7. Size.** At bb509440b40fc77a2854ef9dae7c41fd4aa66965 the turn stands at 1,847 lines added plus removed (1,714 and 133) against main as taken in, 7c23e5d35, without the form, in 37 files; the stop is 1,850 lines and 37 files (Amendment 4).

docs/09: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.

### Amendment 6 (turn 2), 2027-01-01 (post-result, closing): pull request 555 at e507fd10c5a857ef9025893a526c61b6b2949627

*Class 1, post-result; with it class 8, budget overrun, §7 not edited; item 2 corrects one sentence of Amendment 5, item 3 one clause of S10. It opens no gate route. Ordered by ADV-2027-01-01-58 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-58-the-question-before-an-open-turn-2-after-both-build-gates.md`), items 1, 4 and 7.* No sentence above is edited; where this amendment differs, it holds.

**1. Size.** 1,846 lines added plus removed (1,713 and 133) in 37 files, against main as taken in, bc1e8fcf1, without this form. Section 7 declares 1,534 lines in 34 files for turn 2; the stop is 1,850 lines and 37 files (Amendment 4, item 8). Past their own line of section 7 by more than a third: `App.openOverChanges.test.tsx` 546 of 355, `PanelQuestion.test.tsx` 209 of 40, `PanelQuestion.tsx` 122 of 35, `AdmissionPanel.tsx` 73 of 48, `openPlace.ts` 72 of 40, `unplaced-rows.mjs` 8 of 4, `e2e/README.md` 15 of 10. Without a line there: `App.reopenNotApplied.test.tsx` 13, `App.conditions.test.tsx` 8, `App.recover.test.tsx` 3. The reasons: the cases that the build's first unit run showed (Amendment 1), and the place, the height and the covered spot of a following question, which turn 1's new placing rule asked for (Amendment 4).

**2. Amendment 5, item 1, one sentence.**
OLD: "That the least height covers the spot rests on the unit tests that hold it in numbers, Q14, Q22 and Q24 of Amendment 4, item 3."
NEW: "That the spot stays covered follows from the end and the least height, which Q14, Q22 and Q24 of Amendment 4, item 3, hold in numbers; no run has shown a case in which the least height was needed for it."

**3. S10, its first clause** (section 2, the table of words), by ADV-2027-01-01-58 item 1. In the limitation as it is built the clause reads as the reviewer gave it in D1 of its build gate; the source comment there names S10 and its first ruling alone, and this item completes it.
OLD: "about a change made after the open has begun"
NEW: "about a change made while the new data is being opened"

**4. The gates.** Four without a pass in all: both form gates of draft 1; the build gate of turn 1 by the reviewer at 46ce22a26; the first read of Amendment 2 by the architect (Amendment 3). Turn 2 added none. Both build gates at bb509440b ended PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-build-gate-architect.md`, `state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-build-gate-reviewer.md`). The narrow read of the two later commits by the reviewer, at e507fd10c, ended PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-main-taken-in-narrow-read-reviewer.md`): no change can be lost unasked by what main brought, and no run is owed again.

**5. After the build gates.** One commit of words, beb023eb8: five pairs as the gates gave them (ADV-2027-01-01-58 items 1 to 3), no line of code. Main taken in at e507fd10c, with one conflict, in `KNOWN-LIMITATIONS.md`; the limitation of this form, S10, is item 136 there, and items 76 and 113 point to it.

**6. The touch sentence of that item** rests on the code and on a probe of the reviewer: a tap on the covered spot leaves the buttons off, a tap elsewhere makes them live. No test holds it yet; the test goes with the piece "a Discard asks first" (ADV-2027-01-01-58 item 4).

**7. Checks at e507fd10c:** all fourteen rows completed with success. The shell on Windows, jobs 164571891091 and 164571880202: 2,114 of 2,114 unit tests in 168 files, and 131 host tests. The workspace on three systems: jobs 164571880630 (macOS), 164571880678 (Linux), 164571880449 (Windows). The type check of the shell ended 0 on the laptop too.

**8. Not shown:** whether the question came in the timing suite; touch on a real screen; a release build; a case in the app in which the least height is what covers the spot; the gap between the freed place and the render, which was read in the code and not provoked; macOS and Linux in the app's window.

**9. Carried on:** the two tests of ADV-2027-01-01-58 items 4 and 5 to the piece "a Discard asks first", one to the piece on another data file at a re-link; the comment in `StudioLayout.tsx` and the gap of item 8 in the comment of `confirmOpen` to the first light batch after the merge.

**10. Holds.** Each hold of this turn was asked for through the machine's script; one ended with the cut-off run of Amendment 5, item 5, and was taken back by the script itself. The floor held at every reading; that one hold gave no reading at its end, and the next, before anything else was started, held.

docs/09: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.
