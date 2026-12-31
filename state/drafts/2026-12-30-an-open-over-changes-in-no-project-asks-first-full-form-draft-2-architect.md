DRAFT 2: an open over changes in no project asks first — turns 2; files 41, ceiling 2,270 lines (draft 1: 35, 1,900); blocking findings taken 8 of 8; notes taken 19, not taken 1; tests 31, each with its mutation yes; ways left open 10; places with differing words 5; posture (a) changes nothing (b) changes nothing (c) changes nothing; questions for the advisor 1

# Before an open replaces the data on the map, the app asks if the view may hold changes that are in no project: preregistration (full form)

- **Nodes:** `the-question-asked-at-an-open-during-an-export-can-lie-below-the-window` closes with turn 1. `an-open-over-changes-not-saved-in-a-project-does-not-ask` and `a-second-recover-takes-the-first-recovered-changes-off-the-map-unasked` close with turn 2.
- **Authority:** ADV-2026-12-30-30; ADV-2026-12-30-35; ADV-2026-12-30-24 item 4.
- **Drafted by:** the architect agent on the custodian's brief, by reading main at a711ade4a; draft 2 after both form gates. Nothing was run.
- **Committed before any code.** Append-only once committed. An amendment made after any outcome has been seen says so in its first line.
- **Built after** pull request 528 merges, from a fresh main. The worker reads each symbol again there.

## 0. Disclosure

**The stopped piece.** The form of the question before a second Recover got four FAIL, filed as `state/consults/gates/2026-12-30-a-second-recover-keeps-the-first-ones-changes-` with the endings `form-gate-reviewer.md`, `form-gate-architect.md`, `form-second-read-reviewer.md` and `form-second-read-architect.md`. ADV-2026-12-30-30 ordered this redesign. It is a new piece: its count began at none and it stops at three. Both form gates of draft 1 ended FAIL, so the count is two.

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
| Last press | Read by `pointerdown` on panel and block; forgotten at a key or a press outside the panel |
| Height | At most that room less 8 px. The text scrolls inside; the buttons are always shown |
| What moves | Nothing; `scrollTop` is not written. The height is read again when window or panel change size |
| Identity | Each question has its own id. A new id places, focuses and enables anew, also when a question replaces a question |
| Layers closed | The question opens it, with its toggle's Console row, and it stays open after the answer |

One pure function, `placeQuestion(panel, pressed)`, gives side and height. By arithmetic from the measured boxes (panel from y 40, 680 or 712 px high):

| Pressed | Its top, base / 528 | Question |
|---|---|---|
| Open, Open project | near the top | bottom |
| Recover at 200 px: first (also a lone entry), second, third scrolled in | 396 / 412, 576 / 592, 684 / 684 | top |
| Recover at 260 px: first | 333 / 349 | bottom |

The least room is about 310 px. The export's question was 395 px high at 153 px width and is wider, so lower, here.

**A standing question** never covers the pressed control. A second click meets that control again: the question is answered no and asked anew.

**When an answered block goes.** After an answer with the pointer the block stays, with its buttons off and without the class `open-during-export-ask`, which goes on to mean "a question stands". It goes when the pointer has left the block, by a move or a press outside it, or at a key. This is heard on the document. The buttons are off by `aria-disabled` and a handler that does nothing, since a disabled button may report no move. There is no timer. After an answer by keyboard it goes at once.

**A question that follows while an answered block stands** (turn 2) takes its place: the same end, at least the same height, so that the pressed spot stays covered. Its buttons are off until the pointer has left the box of the pressed button or a key is pressed.

**Focus.** It goes to the block, not to a button, without scrolling. Tab reaches the first button. Escape is the answer that keeps. After it the focus goes back as `leaveBar` does it.

**Styles.** `look.css` gets rules, and turn 1 needs them: a block outside the scroller has no position without them. `styles.css` does not change; its comment above `.open-during-export-ask` names the old place, and the new comment in `look.css` says so.

**A slot for Open.** A dev-only hook, `e2eSupplyOpenFile`, puts one path in a slot of `AdmissionPanel`; the next real press on Open takes it once through `takeSlot`, as the project folder's slot is taken. It is always empty in a plain build.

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

1. If any run holds the place (section 2.5), drop the open with note S6. Else answer a standing question no.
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
| S6 | shown at the question's place, gone after the next press or key |

A hang does not lock the other side for good: Cancel frees it. **Crossing opens** (a slow open that lands over a Recover unasked) become impossible but for L9. A project's Recover is no part of the place.

### 2.6 The strings

All are placeholders for the advisor. Turn 1 shows no new string. The export's question keeps the human's words.

| | Where | PLACEHOLDER | Clause check |
|---|---|---|---|
| S1 | question | "When this question came up, the filter or the style of the data on the map could hold changes that are not saved in a project. If the new data opens, the filter and the Colour by of the data now on the map are gone, and the app has no Undo for that. The other style values stay unless what you open sets them." | "could": the comparison, `null` and a lost reply too. "gone": `admit`. No Undo: `viewTransitions.ts`. "stay unless": `admit`, `handleReopened`, `handleRecovered` |
| S2, S3 | buttons | "Keep this view", "Open anyway" | false, nothing sent; the loop goes on, no success promised |
| S4 | group label | "Open while changes may not be saved" | the comparison |
| S5 | Console row | "no API equivalent exists -- answering the question about changes that may not be saved is a choice made in the window; an open that follows has its own rows" | one row per answer; nothing is sent by it |
| S6 | note | "Not opened: another open had not ended yet." | step 1; also a cancelled run not yet settled |
| S7 | item 76, bullet 11 | "Recover asks first when the data on the map may hold changes that are not saved in a project (item N says when it does not). If you go on, that session's data and changes take their place. A style value that the new session did not set stays, unless it is Colour by. Changes that an earlier Recover brought back are not offered again once the app has been closed normally." | `null`; L10; `handleRecovered`; `admit`; `end_session` |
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

**Fixtures:** `filter-zoned.parquet`, `100k-happy-path.parquet`, and `slow-filter-scan.parquet` for the slow open, all under `target/fixtures/manual-walkthrough/`. The new suite reads each one's sha256 before and after and fails on a difference. No timing is measured.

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
| Q11 same | C9, C10, S6 | **the place is not looked at** |
| Q12 `openPlace.test.ts`, new | only the run frees; a cancelled run that settles late does not free a later one; its own side waits for it | the token is not compared; second: its side is free at the Cancel |
| Q13 `RecoveryOffer.test.tsx` | W9 | Discard does not answer |
| Q14 `PanelQuestion.test.tsx` | a following question: same end, spot covered, off until the pointer has left the spot | live at once |
| Q15 `App.openOverChanges.test.tsx` | C13: the start's Recover stays disabled until the first run ends | only the other side is looked at |
| Q16 `AdmissionPanel.test.ts` | `runAdmitPath` frees its key on success, refusal and a throw; a dropped call frees nothing | freed on success only; second: freed when dropped |
| Q17 `App.openOverChanges.test.tsx` | C15; the list's own Cancel frees the place | the panel does not read the place |
| **App window** | `e2e/open-over-changes.mjs`, new, with its own store | |
| E1, turn 1 | C11 with one and three entries, 200 and 260 px, both window sizes, for a real press on Open (with the slot) and each Recover: boxes, both buttons in the window, no entry moved | the question drawn in `region.layers` |
| E2, turn 1 | a second click after Keep meets no button; the block goes when the pointer leaves it | removed at the answer |
| E3 | C4; Keep: no `recover_session` sent | Recover writes the view as it is |
| E4 | go on: the outline width that the second session did not set **stays** | `admit` resets the style |
| E5 | C2; Keep: no `open_dataset` sent | Keep answers true |
| E6 | C9, C10 | the place is not looked at |
| E7 | **recover, then save:** the file holds the recovered values and the next open does not ask | the save writes no baseline |
| E8 | C14 | live at once |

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

Each uses one helper in `e2e/lib.mjs`, `openOverChanges`: it starts the open, waits for the question, presses "Open anyway" with a real click and **fails if no question comes**. Only the timing suite may pass "it may not come", with the reason beside it. A comment at each step says that it opens over changes. No assertion changes and no hook answers for the app.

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
| `layout/StudioLayout.tsx`, `App.tsx`, `feature/OpenDuringExportAsk.tsx`, `look.css` | 35, 27, 10, 40 |
| `admission/AdmissionPanel.tsx`, `e2e-test-surface.ts` | 12, 8 |
| `placeQuestion.test.ts`, `PanelQuestion.test.tsx`, new | 70, 160 |
| `StudioLayout.test.tsx`, `App.selection.test.tsx` | 30, 10 |
| `e2e/open-over-changes.mjs`, new; `package.json`; `e2e/README.md` | 160, 2, 8 |
| `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md` | 15, 8 |
| **17 files** | **780** |

| Turn 2 | Lines |
|---|---|
| `workspace/savedView.ts`, `admission/openPlace.ts`, `feature/OpenOverChangesAsk.tsx`, new | 45, 40, 45 |
| `workspace/workspaceState.ts`, `project/saveProject.ts`, `App.tsx` | 45, 12, 140 |
| `AdmissionPanel.tsx`, `RecoveryOffer.tsx`, `PanelQuestion.tsx`, `console/surfaceRegistry.ts` | 45, 25, 35, 5 |
| `savedView.test.ts`, `openPlace.test.ts`, `App.openOverChanges.test.tsx`, new | 90, 50, 330 |
| `workspaceState.test.ts`, `saveProject.test.ts`, `AdmissionPanel.test.ts` | 60, 30, 40 |
| `RecoveryOffer.test.tsx`, `PanelQuestion.test.tsx`, `App.selection.test.tsx` | 30, 40, 5 |
| `App.workspace.test.tsx`, `App.colour.test.tsx`, `App.recording.test.tsx` | 12, 6, 6 |
| `open-over-changes.mjs`, `lib.mjs`, `console.mjs`, `jobs.mjs`, `regression.mjs` | 230, 40, 8, 6, 4 |
| `table.mjs`, `unplaced-rows.mjs`, `unplaced-rows-timing.mjs`, `e2e/README.md` | 8, 4, 10, 10 |
| `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md` | 22, 12 |
| **33 files, nine of them also in turn 1** | **1,490** |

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

Both form gates, then both build gates for each turn. Turn 1 alone is whole: it cures the export's question and claims nothing about changes. Until both turns have merged, a request for a version goes to the advisor first.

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

---

**1. Every finding and note, and where it is taken**

| Finding | Section |
|---|---|
| Reviewer F1 | 2.1 follower rule; C14; Q14; E8; 8 item 7 |
| Reviewer F2, architect F1 | 2.3 case 14; L10; C12; S10; S7 too; falsification |
| Reviewer F3, architect F2 | 2.4 steps 1 and 4; 2.5; C13; Q12, Q15, Q16; stop 8; 8 item 6 |
| Reviewer F4 | 2.1 slot for Open; E1; 7 |
| Reviewer F5 | Q8, second case |
| Reviewer F6 | `openPlace.ts`; Q12, Q16, Q17; C15 |
| Reviewer N1 | 2.1 last press; P6 |
| Reviewer N2, N3; architect N7 | 2.1 "When an answered block goes"; P3; E2; stop 2 |
| Reviewer N4, architect N1 | 7, turn 1 |
| Reviewer N5, N6, N7, N11 | 2.1 Styles, Unchanged, Superseded |
| Reviewer N8 | 4 existing tests; 7 |
| Reviewer N9 | 1 and 9 |
| Reviewer N10 | 4, E1 to E8 |
| Architect N2 | 9, operator |
| **Architect N3** | **not taken,** by the order; S10 says it, with W6 |
| Architect N4 | 2.4 |
| Architect N5 | 2.1 |
| Architect N6 | 9 |
| Architect N8 | L9 |
| Architect N9 | header; 0 by symbol; 3 fixtures |
| Architect answer 12 (ii), (iii) | 2.1 identity; P5; `aria-disabled` |

**Lines.** 370 more. Turn 1, 80: the slot 20, the walkthrough 8, ids, guard and forgotten press with their tests 52. Turn 2, 290: product 66 (`openPlace.ts` 40, the follower 15, the rest 11), unit tests 184, the suite 30, documents 10.

**2. Places where the two gates' words differ**

| Place | Reviewer's, with check | Architect's, with check | Draft 2 |
|---|---|---|---|
| S1, second sentence | draft 1's stands: "If the new data opens, its filter and its Colour by are gone from the map." Found true | "If the new data opens, the filter and the Colour by of the data now on the map are gone, and the app has no Undo for that." `admit` clears both; `viewTransitions.ts` has no undo; "its" read as the new data's | the architect's |
| S5 | draft 1's stands: "Answer the question about changes that may not be saved". Found true | "no API equivalent exists -- answering the question about changes that may not be saved is a choice made in the window; an open that follows has its own rows". The answer sends nothing | the architect's: it matches the row beside it |
| S8, last sentence | "If you go on and then open this project again, they are lost, and only after a crash can the app offer them again (item 76)." Kept style values are lost only at the reopen | draft 1's stands: "If you go on, they are lost, and only after a crash can the app offer them again (item 76)." Found true | the reviewer's: `admit` keeps those values |
| S10, carried style | "A style value that stayed on the map from an earlier file counts as belonging to the file opened next, so a project or a recovered session that sets it replaces it without a question. The question does not look at the selection or at where the map stands." | "A style value that you set earlier and that stayed when you opened other data counts as that data's own: a later open that sets it can replace it without a question." Case 14, `admit` | the architect's first half; "a project or a recovered session" from the reviewer, since a plain file sets no style; the reviewer's second sentence |
| S10, after Recover | "After Recover the app asks until a project is saved or other data opens, also when nothing would be lost. It also asks when only a style value that would stay was changed, and again at each further try of the same open." | "After a Recover from the list shown at a start, the app asks until a project is saved or other data is opened, also when nothing would be lost." Only `handleRecovered` writes `null` for that list | the architect's sentence, then the reviewer's second |

Words from the architect alone, all in S10: W4 (Discard removes for good) and W5's filter change still being checked, taken as given; W6, changed: it says "the export is stopped", but an export can finish before the cancel reaches it, as the late-cancel statement says, so mine is "has already been asked to stop".

My own changes: S6, because of the wait after a Cancel; S7 gains "(item N says when it does not)", because L10 makes its first sentence untrue without it.

**3. The look for a third way of the same kind**

| Looked at | Found |
|---|---|
| A value lost unasked: all four baseline writers, both save orders, a filter without cards, a Colour by that a project cannot apply, a refused open after "Open anyway" | no further way. S7 was untrue in L10's case; mended |
| A run that is not the one named: Cancel, late settling, dropped calls, the export's marks, Discard | two, both mended. **(i)** After Cancel, a picker of the same side that still stood could start a second run; the first run's late settling then writes "Open cancelled" over the second one's state in `runAdmitPath`, and its Cancel button is gone. So the same side waits until the run has settled (2.5, Q12). **(ii)** In draft 1 a Discard answered any question, also the panel's; now only its own list's |
| A button that comes alive under a pointer: both sides' buttons as the place is freed, forms, the copy question, S6, Layers opened by a question, a second Enter | the start's Recover, as an open ends: it asks if anything was changed, else nothing is lost for good (L8). A second Enter meets the block, not a button |

**4. My doubts.** No blocking finding is untrue by the code.
- The wait of the same side after a Cancel goes beyond "by its own Cancel, frees it". It keeps today's behaviour of that side's buttons. If it is not wanted, (i) needs a guard in `runAdmitPath`'s cancelled branch.
- Outside the block, a move onto a disabled button of the panel may be reported only at the next element. The block then goes a little later, never too early. E2 shows whether it goes.
- `e2eSupplyOpenFile` only fills the slot, where the project folder's hook also runs the handler: E1 needs the real press to do that.

**5. Question for the advisor**
1. S1 still leaves out how to keep the changes. "To save them in a project first, keep this view." would help most users, but it cannot be followed once the file's session has ended. Do you want it?

REPORT PATH: state/drafts/2026-12-30-an-open-over-changes-in-no-project-asks-first-full-form-draft-2-architect.md

No call was refused.
