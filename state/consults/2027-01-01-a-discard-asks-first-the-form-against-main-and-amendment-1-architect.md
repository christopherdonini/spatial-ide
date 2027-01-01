A DISCARD ASKS FIRST AGAINST MAIN: a third kind of question fits turn 2's rules yes; cases in which a press meant for another question answers Discard (a), (b) and (d), only by a later, separate press and only for the entry whose Discard was pressed last, closed by the built rule no (yes for every second press at the same point while the panel keeps its size); a change of the design needed no; OLD texts that no longer stand 0 of 19; lines 652 of 600.

REPORT PATH: state/consults/2027-01-01-a-discard-asks-first-the-form-against-main-and-amendment-1-architect.md

main @ e8b97a0d. By reading only; nothing was run. This is a draft with no verdict. `PanelQuestion.tsx` stays unchanged.

**For the advisor before the commit:**
- The ceiling (answer 7).
- The two rests that the amendment now tells: items 3 and 4 of the draft.
- The light batch that will change two comments this piece also changes (answer 3).

## 1. A third kind: yes, with no change to a rule
- **Where it lives.** In `askRef` and `asking`, as `kind: "discard"`. It carries its number, its list and its words, `run: null`, no runs and its own empty `marked` set.
- **What follows unchanged.**
  - `confirmOpen` answers it no and goes on.
  - S6 stays back while it stands.
  - `dropOpen` never matches it, since its run is `null`.
  - `handleExportRunning` copies the object and adds a run that nothing reads. So handlers compare the number, never the object.
- **What has to know of it.** The two types, the branch in `question`, and `answerOpenAsk`.
- **The one trap.** `answerOpenAsk` treats every kind but "changes" as the export's: it writes the export's row, can cancel exports, and ends in `ask.answer(cancelAndGo)`. Given a Discard's question, "go on" would discard. So the Discard has its own handler, and `answerOpenAsk` returns when a Discard's question stands.
- **`openPlace`** is not touched. A Discard takes no place and stays enabled while the panel's open runs.

## 2. The six cases
A Discard's question never comes by itself. Only the user's own press on a Discard in a list brings it. That press swaps the question inside one click, so the old buttons are gone when it ends.

| | Events; what the block does | Can lose | Built rule closes it | 2.9 item 4 |
|---|---|---|---|---|
| (a) | An open's question stands; the pointer presses a list's Discard. The open is answered no, and the new block stands 8 px clear of that Discard, live at once | Same point: nothing. Later, a press aimed from memory at the old "Open anyway" can meet "Discard": that entry's changes | same point yes; later press no | does not tell it |
| (b) | The same by key. The last press is forgotten: bottom end, focus on the block, live. A second Enter does nothing | A mouse click where the pointer rested on the old question's button can meet "Discard": that entry's changes | keyboard alone yes; that click no | does not tell it; 2.5's "harmlessly" is too strong |
| (c) | A Discard's question stands; a picker returns. It is answered no; the open's question is live at once | A press aimed at "Discard" can meet "Open anyway" (the filter and Colour by) or the export's cancel. Never a record | no | tells it rightly |
| (d) | The Discard of another entry is pressed. First question no, second as in (a) or (b) | As (a) or (b): the second entry, whose Discard was pressed last | as (a), (b) | does not tell it |
| (e) | To press a list's Discard the pointer leaves the answered block, or a key is used. Either ends block and spot, so the question is placed afresh. A click sent by a script inherits box, height and dead spot | nothing | yes | not needed |
| (f) | The list unmounts, `drop` answers no, and the block goes at once. Another question needs a new open | The press meets what lies beneath: a Discard asks, a Recover acts. Never "Discard" in a question | not needed | tells it rightly |

**What is left** in (a), (b) and (d) needs a press on a Discard and then a press without reading the new question. The entry at stake is always the one just pressed, and the question names it. That is the form's "A user can also answer Discard without reading", so the smallest cure is words: 2.5, 2.9 item 4 and the source comment. Holding the buttons off after an unanswered question would change turn 2's rule and `PanelQuestion.tsx`; I do not propose it.

**One line closes a corner of (d).** Two Discard questions would share their button elements. A mouse button held on the first while a key brings the second would then answer the second. `key` with the question's number on `DiscardAsk` ends that.

## 3. What no longer stands
**Section 2.8:** all 19 OLD texts stand on main, each once. Row 9's stands twice, as the form says. Rows 5 and 15 have no OLD text. The NEW words need no change.

| Place | The form | Main | Read |
|---|---|---|---|
| 2.8 row 3; 8 | stop if 534 has not merged | its words are in bullet 13 | spent |
| 2.8 row 4 | "turn 2's new item" | item 136, clause as quoted | item 136 |
| 2.8 row 5 | "with no question" goes | stands three times in that comment | only the one after "in RecoveryOffer.tsx" |
| 2.8 row 15 | as turn 2 leaves them | four comments | draft, item 5 |
| 2.8 row 18 | OLD stands today | a light batch is to change it (ADV-2027-01-01-58 item 6), and `confirmOpen`'s comment | take main's words then |
| 2.8, missing | none | README `A2`: "the same on the first entry's Recover"; untrue once `A1` changes | new row 21 |
| 2.8, missing | none | `recover.mjs`, comment of RUN-3 | new row 22 |
| 2.8, after the table | "Bullet 14 is removed by turn 1" | done | history |
| 2.5, last line | "By key it can, harmlessly." | see answer 2 | draft, item 3 |
| 2.6, first sentence | "reads the control at `pointerdown`" | the last pressed button; a press on the ground changes nothing; a key or a press outside forgets it | so read |
| 2.6 | "the block stays at its end, but its height is read again" | **untrue:** end and height are both worked out anew, from the button's box as it is then | draft, item 4 |
| 2.9 item 4 | one direction | two | draft, item 3 |
| 2.9 item 5 | only a very small window | any window, if the list moved and the panel changes size | draft, item 4 |
| 4 | "the mocks of `App.recover.test.tsx`" | `discardRecoverable` has no log there, `pickFile` gives null | T9's second case opens a project |
| 5 | `PanelQuestion.tsx` unchanged | its test file changes | 13th file |
| 8, fourth stop | open | answered: yes | spent |
| Head; 7 "Shared with" turn 2 | not built | merged | history |

Sections 2.1 to 2.4 and 2.7 stand.

**The 2.6 row is the one of weight.** After a size change the block is clear of the button, not of the point of the press. If the list has moved as well, a second press at that point could reach an answer. The record at stake is still the entry of that press. It is turn 1's ruled behaviour, not a new one. The tester's stop "a second press reaches an answer" and section 5's falsifier already watch it.

## 4. The two tests of ADV-2027-01-01-58
Both are green at the base: they hold turn 2's code.
- **T11,** `PanelQuestion.test.tsx`, "Q14, fourth case: a tap on the spot leaves the buttons off, a tap elsewhere makes them live". It uses `LOW_SPOT`: press `low`, question, click Keep at 650, following question. `pointerdown` at 650: both off. `pointerdown` on `high` at 100: both live. No `pointermove` is sent. Mutation: the off effect does not listen for `pointerdown`. Failure: still off after the second tap.
- **T12,** `App.recover.test.tsx`, `after_a_recover_at_a_start_that_changes_no_value_the_next_open_asks`. The reply's one step sets `fillOpacity` to its default; then Open project. The question about changes stands and no project was asked for. Mutation: `handleRecovered` does not write the `null` baseline. Failure: no question, and the project is opened.

## 5. T1 to T10
T1, T3, T4, T6, T7, T8 and T10 stand. T10's second mutation bites only while `handleExportRunning` copies the object, so that function stays as it is. Three change:
- **T2** also reads "Entry 2 of 2" after the first was answered. Second mutation: answered entries are not counted.
- **T5** also reads that the second question's Discard button is another element. Mutations: no `key`; the number is used again.
- **T9** needs a second case. Its mutation touches only turn 2's own "no", so nothing holds that `ask` answers the question of a panel's open no. This is case (a).

Case (c) is T8. For the later press of (a), (b) and (d) no test is owed: it is no fault of the code.

## 6. The app run
- The follower rule does not enter a trial: both presses are on the list, so no block was answered. In the two trials that answer, leaving the block ends its state before the next press.
- Focus on the block still tells the second question from the first.
- **What changes:** the end, not only the height, can change between the presses. So the block's end and boxes are read after each press and at the end, with whether the point is covered.
- Where turn 2's question about changes comes in the set-up, it is answered before the timed press and the trial counts from there.
- The rows were measured before turn 2. A row that no longer meets a Discard is "not shown", as the form has it.

## 7. The ceiling
600 is too small. Added to 588: `App.tsx` 4 (the return, `key`, comments); `App.recover.test.tsx` 42 (T9's case 20, T12 16, T2 and T5 6); `PanelQuestion.test.tsx` 16; `recover.mjs` 2. That makes **652 lines in 13 files**, estimates.

I propose a stop of **720 lines and 13 files**. Turn 2's two largest test files passed their lines by more than half, and 12 lines of room would stop the worker for no fault.

**Drafts on the same files:** by your order 553 (`App.tsx`, walkthrough, limitations); by the form 469 and 477 (`StudioLayout.tsx`, `App.tsx`, `e2e/README.md`, limitations, walkthrough). I could not check either. The light batch takes `StudioLayout.tsx` and `App.tsx`, one comment each.

## 8. Posture
(a) docs/09: changes nothing.
(b) How the data plane admits a consumer: changes nothing.
(c) What the page may call: changes nothing.

## The draft

### Amendment 1, 2027-01-01: the form brought to main after turn 2

*Class 1, post-result: written after turn 2's results and merge (pull request 555); no result of this piece exists, and no prediction of section 3 changes. Item 6 is class 3. Item 7 is class 4 for T2, T5 and T9: no gate found these, the reading against main did, and no run has been made. Item 9 prepares a class 8 record. It stands on ADV-2026-12-31-15, -19, -20 (approved by the human) and -29, and on ADV-2027-01-01-58 items 4 and 5.* No sentence above is edited; where this amendment differs, it holds. Written before any code. The design does not change, and no word that the user reads is new.

**1. The fourth stop of section 8 is answered: yes.** Turn 2 as merged takes a third kind with no change to its rules. The stop on pull request 534 is spent: its words are on main. Turn 2 has merged; what the head and section 7 say of it is history.

**2. Where the question lives** (2.2). In `App.tsx`'s `askRef` and `asking`, as kind "discard", with its number, its list and its words, `run: null`, no runs and an empty `marked` set.
- `ask` answers any standing question no and puts this one there, in the same click. `drop(list)` answers only a Discard's question of that list.
- It has its own answer handler, which compares the number. `answerOpenAsk` returns when a Discard's question stands.
- `handleExportRunning`, `dropOpen`, `openPlace.ts` and `PanelQuestion.tsx` do not change.
- `App.tsx` gives `DiscardAsk` the question's number as its `key`, so that a press begun on one question never ends on the next.

**3. Presses between two questions** (2.5, last line; 2.9 item 4).
OLD: "By pointer it never replaces another question under a pointer that is on the block. By key it can, harmlessly."
NEW: "It comes only by the user's own press on a Discard of a list. A second press at that point does not answer it while the panel keeps its size (section 2.6). It is live at once. So a later press aimed from memory at a button of the question it replaced, or a mouse click where the pointer rested while a key pressed the Discard, can answer Discard. Then the entry whose Discard was pressed last loses its changes, and the question names it."
2.9 item 4 holds in this direction too. The comment at `ask` in `App.tsx` names both (AUTONOMY section 31).

**4. The place** (2.6; 2.9 item 5).
OLD: "If the list moves while the question stands, the block stays at its end, but its height is read again when the panel's inner size changes."
NEW: "When the window or the panel changes size while the question stands, its end and its height are both worked out anew, from the box of the pressed Discard as it is then. The block is then clear of that button, not of the point of the press. If the list has moved too, a button of the question can come under a resting pointer, in a window of any size. The entry at stake is the one of that press."
"The control at `pointerdown`" is the last pressed button. Section 5's falsifier and the tester's stops stand and cover this.

**5. Comments** (2.8, rows 5, 15 and 18). In `App.tsx`:
- `OpenAsk` and `askRef` say that a Discard's question stands there too.
- `confirmOpen`: a standing question is answered no, and a Discard's then removes nothing.
- `answerOpenAsk`: a Discard's question has its own handler.

In item 76's comment only the "with no question" after "in RecoveryOffer.tsx" goes. If the light batch of ADV-2027-01-01-58 item 6 has changed the comment in `StudioLayout.tsx` or that of `confirmOpen`, main's words then are the OLD text. Row 18's NEW: "Consumer: App, with the one question that stands, or the note of a dropped open."

**6. Section 2.8.** Each OLD text stands on main, once; row 9's twice, as it says. Turn 2's item of row 4 is item 136. Two rows more, the project's words:

| # | Where | OLD | NEW |
|---|---|---|---|
| 21 | `e2e/README.md`, `A2` | "(the same on the first entry's Recover, with Layers at 200 px and a file open before;" | "(two records, Layers at 200 px and a file open before: the first entry's Recover is pressed, and once the page shows the answer the same point is pressed again;" |
| 22 | `recover.mjs`, comment of RUN-3 | "RUN-3: Discard removes the record's folder." | "RUN-3: Discard asks, and its answer removes the record's folder." |

**7. Tests.** T1, T3, T4, T6 to T8 and T10 stand.

| # | File | Added | Mutation |
|---|---|---|---|
| T2 | `App.recover.test.tsx` | the second question reads "Entry 2 of 2" after the first entry was answered | answered entries are not counted |
| T5 | same | the second question's Discard button is another element | no `key`; the number is used again |
| T9, second case | same | two entries; one is recovered; Open project asks about changes; Discard on the other: that question goes, the Discard's comes, no project is opened | `ask` answers the standing question yes; the project is then opened |
| T11 | `PanelQuestion.test.tsx` | "Q14, fourth case: a tap on the spot leaves the buttons off, a tap elsewhere makes them live"; by `pointerdown` alone | the off effect does not listen for `pointerdown`; still off |
| T12 | `App.recover.test.tsx` | `after_a_recover_at_a_start_that_changes_no_value_the_next_open_asks`: the one step sets `fillOpacity` to its default; Open project asks | `handleRecovered` does not write the `null` baseline; no question |

T11 and T12 hold turn 2's code (ADV-2027-01-01-58 items 4 and 5) and are green at the base; the others are red there. No existing assertion changes.

**8. The app run** (section 6). After each press and at the end of a trial the block's end, its boxes and whether it covers the point are read. A question about changes that the set-up brings is answered before the timed press. Rows, number of trials and the sign of a second question stay.

**9. Section 7** is not edited. `PanelQuestion.test.tsx` is the 13th file. Expected: 652 lines. Stop: **720 lines added plus removed, 13 files** [the advisor's to rule]. A class 8 record gives the final figure. Before the build, main's changes to shared files are taken in.

docs/09: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.

*(End of the draft.)*

## Not established
- Which files pull requests 469, 477, 553 and 559 change: drafts are not in the checkout.
- Whether a click can fall through a closing native picker onto a Discard's question left standing under it.
- How often, in the app, the end changes between two presses.
- T11's and T12's readings: by reading, not run.
- I made one search outside your list, in governance/PLAN.yaml, for the piece's nodes. It gave node names only, and nothing here rests on it.
- I need no further place.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
