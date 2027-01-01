# A Discard asks first: full preregistration

**Path when filed:** `governance/forms/frontends/A-DISCARD-ASKS-FIRST-FULL-PREREGISTRATION.md`
**Drafted by** the architect, by reading, at cdaef906028f8b9d47f29bf31476f4ab2e2227f6 (it holds turn 1 of the question at an open). Committed before any code. Corrected by the custodian on 2026-12-31 from both form gates, by the table of the stop rule's page (state/consults/gates/2026-12-31-a-discard-asks-first-the-stop-rules-page-architect.md) as ADV-2026-12-31-19 item 3 takes it.
**Gates:** architect and reviewer, on the form and on the build (AUTONOMY section 40 (ii): undo classes, and what the user is told about their data).
**Authority:** ADV-2026-12-31-15, items 3 to 7; ADV-2026-12-31-19, item 3; ADV-2026-12-31-20, approved by the human. It replaces the still recovery list, whose draft is spent.
**Built after** turn 2 of `AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md` ("turn 2"), which is not built. What is said of turn 2 is read from that form.

## 0. Disclosure

- Read, not run: no build, test or app run was made for this draft.
- Known before it: the tester's timed presses at 088745ee7. 272 of 360 removed a record, and 32 clicked another entry's Recover.
- The reuse index holds no prior art for four queries of 2026-12-31.
- Turn 1's branch has moved since, to b638665dc. Of the product's files only `look.css` changed, in the rules of the block: its greatest height counts its padding and its edge, and its text keeps room for its scroll bar. `PanelQuestion.tsx`, `placeQuestion.ts`, `App.tsx` and `RecoveryOffer.tsx` are the same.

## 1. Claims

**May claim, once built and run:** in the app's window no press on a Discard of a recovery list removes a record without an answer to a question that names its entry, and the answer removes the record of the press; a project's record takes its twins with it, as today.

**May not claim:**
- that a press always meets the button it was aimed at; buttons still move;
- anything for other window sizes, display scaling, touch, macOS or Linux;
- any performance;
- that another client of the kernel is asked. The kernel does not ask.

## 2. The change

### 2.1 The press and the answer

A press on Discard, in either list and on either kind of entry (with Recover, or Discard alone), sends nothing. It draws a question in turn 1's block, `PanelQuestion`. The buttons are **Keep, then Discard**. The focus goes to the block itself, not to a button.

| Act | Result |
|---|---|
| Keep, or Escape in the block | nothing is sent; the entry is as it was. Escape also returns the focus to the button that was pressed |
| Discard in the block | the record of the press is discarded, as today |
| second press at the same point, by mouse | meets the uncovered Discard, unless the list has moved (section 2.6): the first question is answered no and a new one is asked |
| second Enter or Space | the focus is on the block, so nothing happens. Tab reaches Keep first |
| second click on an answered block | its buttons are off: nothing |

### 2.2 How it is built

- **App owns the one question.** It gives `RecoveryOffer` one new required prop with two functions: `ask(list, words): Promise<boolean>` and `drop(list): void`. `list` is `projectDataset` (`null` for the start's list).
- **`discard(entry, height)`** calls `ask` before anything else but turn 2's own "no", with no wait before it. At no it returns. At yes it runs today's code on the `entry` it was called with. `setShown(null)` and `setBusy(true)` move after the yes. The height is still read at the press.
- **An answer settles only its own question:** each handler holds the id of the question it was drawn for and does nothing if another id stands. An export reported while a Discard's question stands changes nothing of it.
- **Turn 2's own "no"** at a press on Discard, with its test Q13, stays, and `ask` comes after it.
- **`ask` and `drop` keep their identity** between renders; otherwise an unmount effect that depends on them would drop the question early.
- **`drop(projectDataset)`** answers no. It is called when an offer unmounts and first of all in the project's own Recover, because that one does not pass `confirmOpen`. Every other open does, a start's Recover included.
- **`src/project/DiscardAsk.tsx`,** new, follows `OpenDuringExportAsk.tsx`: a labelled group, a text part that scrolls, two buttons outside it.

The larger design, not taken: a question inside the entry. It would move the entries below it.

### 2.3 Which record

The record is fixed at the press.

| Meanwhile | What an answer does; what the user reads |
|---|---|
| the list is asked for again | happens only at a new mount or a page reload. The question goes, nothing is removed |
| the record is gone, or this run holds it | the kernel refuses; the list shows today's "These changes can no longer be read." |
| another window has it in use | the kernel refuses; today's "These changes are in use in another window of the app." |
| the record cannot be locked or removed | the kernel refuses (`refused`); the list shows "These changes can no longer be read." again |
| another window recovered it, added steps and crashed | it is removed as it then is: `discard_recoverable` compares nothing. A source comment says so |
| another entry of the same list is answered | cannot happen under a standing question: its Discard replaces the question, its Recover answers no |
| an entry of the other list is answered | another Discard replaces the question. A project's Recover leaves a start's question standing; its record is another one |
| the project is replaced by another open | `confirmOpen` answers no when that open begins. A question asked while it runs goes when the project's list unmounts |
| Layers is closed and opened | the block is hidden and comes back; same question, same record |
| the app is closed or reloaded | nothing is removed |

Both quoted lines are shown today with the P6 mark (`refusalGuidance`). **No refusal line is new.**

### 2.4 Which entry the user reads

The question shows, in this order: for an entry of the start's list its place, when the list has more than one entry (Q1), and for a project's entry always Q1b; the entry's own words, unchanged; then what Discard does (Q2).

Two records of one file in the same minute have the same words, since the time is shown without seconds. **The place tells them apart:** "Entry 2 of 3". It is stable: the list is asked for once for each mount, and an answered entry keeps its place and is counted. A project's list has at most one entry. A damaged or later-version record has the same words in both lists, so the question on a project's entry always begins with Q1b: "[P6 placeholder] The entry of the project that is open:". The sentence for a record whose file is not found is one for both lists too, in `entryOf`, but the kernel never sends that state for a project's record (`entry` in `recovery.rs`).

**What is left:** for two such entries the number is the only difference, and the list shows no numbers, so the user counts. Larger designs, not taken: a mark on the entry in the list; seconds.

### 2.5 One block, several questions

One question stands at a time. A new one answers the standing one no.

| Stands | Comes | Result |
|---|---|---|
| a question at an open (export, or turn 2's) | a press on Discard | the open's question is answered no, then the Discard asks |
| a Discard's question | an open or a start's Recover reaches `confirmOpen` | answered no; the open goes on by its own rules |
| a Discard's question | turn 2 drops an open with its note S6 | the question stays, as turn 2 has it |
| a Discard's question | an export begins, or runs on | the question stands and can be answered; neither answer cancels an export or writes `dataset.openDuringExport` |

A Discard may ask while the panel's open runs, and the question stands on when that open ends: a start's entry is still there, and a replaced project's list has dropped its own. While a list's own Recover runs, its Discard is disabled, as today.

By pointer it never replaces another question under a pointer that is on the block. By key it can, harmlessly.

### 2.6 The place

The block reads the control at `pointerdown`. A Discard that has just come under the pointer is therefore the pressed control, and the block stands at least 8 px clear of it, on the side with more room (`placeQuestion`). So in the tester's cases D1 to D4 and A1 to A3 the second press of a double click does not land on the block.

If the list moves while the question stands, the block stays at its end, but its height is read again when the panel's inner size changes. A second press can then meet another button of the list: a Discard asks anew, a Recover acts as a Recover. In a window so small that the question's text is cut, a list that moves down as its scroll bar comes can let the block grow over the pressed point. The cap on the height that would end this is the node `the-question-in-the-panel-can-grow-over-the-pressed-point-in-a-very-small-window`, S3, built directly after this piece. By key there is no pressed box: the block stands at the panel's bottom and may cover the entry, which it names.

### 2.7 The strings

Placeholders, ruled in ADV-2026-12-31-19 item 3; they wait for the human's sight.

| | Where | Draft | What makes it true |
|---|---|---|---|
| Q1 | first line in the start's list, only with more than one entry | "[P6 placeholder] Entry {n} of {count} in this list:" | the index and length of `listed.entries`, answered ones counted |
| Q1b | first line on a project's entry, always | "[P6 placeholder] The entry of the project that is open:" | App draws that list only while `projectOffer === admitted.dataset`, and the question goes at its unmount |
| Q2 | after the entry's words | "[P6 placeholder] Discard removes the changes that the app keeps on this computer for this entry. The app has no Undo for that." | see below |
| Q3 | first button | "[P6 placeholder] Keep" | nothing is sent |
| Q4 | second button | "[P6 placeholder] Discard" | `discardEntry` |
| Q5 | group label | "[P6 placeholder] Question before a Discard" | — |
| Q6 | Console row `recovery.discardAsked`, one for either answer | "[P6 placeholder] no API equivalent exists -- answering the question asked before a Discard is a choice made in the window; a discard that follows is recorded by its own row." | the answer sends nothing itself; `discard_recoverable` is a class A row |

**Q2, clause by clause.** "removes": `discard_recoverable` removes the record's history and locations files, then its folder. "the changes": the kept steps, also in a folder that a failed save left, where the copy alone goes (the comment above `DISCARDED_TEXT`). "on this computer": the recorder's `root`. "no Undo for that": no call restores a record. A removal that fails is refused and shown. For a project's record the kernel also removes its twins, which hold only steps that this record holds (`is_twin`); a twin it leaves behind is item 76's bullet on more than 256 sessions.

A question replaced or dropped writes no Console row, as `confirmOpen` does today.

### 2.8 Sentences that become untrue

By their source comments, the limitation words are the advisor's under the delegation of 2026-11-13, not the human's. The walkthrough and README words are the project's. The NEW words of rows 1 to 4, 6 to 9, 19 and 20 go to the advisor after the reviewer's read.

| # | Where | OLD | NEW |
|---|---|---|---|
| 1 | item 76, bullet 10 | "but in that run Recover and Discard on it only say that the changes can no longer be read" | "but in that run Recover on it, and Discard once its question is answered with Discard, only say that the changes can no longer be read" |
| 2 | item 76, bullet 12 | "A second press at the same place can then answer an entry that was not meant." | "A second press at the same place can then recover an entry that was not meant. If it meets a Discard, the app asks first and names the entry." |
| 3 | item 76, bullet 13, as ADV-2026-12-31-22 words it (pull request 534) | "A Discard met in this way removes its entry's changes for good, whichever entry you aimed at, and does not ask." | "A Discard met in this way asks before it removes anything, and its question names its entry." |
| 4 | turn 2's new item, its S10 | "if that is a Discard, that session's changes are removed for good" | "if that is a Discard of the recovery list, the app asks before it removes anything" |
| 5 | source comments of 1 to 4 | — | the symbols of this change, the case of section 2.6 in a very small window, and the ruling that words them; in bullet 13's comment "with no question" goes |
| 6 | walkthrough AI2, step | "Click `[P6 placeholder] Discard`. Then close the app normally and start it once more." | "Click `[P6 placeholder] Discard`, read the question that comes, and click `[P6 placeholder] Keep`. Click `[P6 placeholder] Discard` again, and then `[P6 placeholder] Discard` in the question. Then close the app normally and start it once more." |
| 6 | AI2, outcome | "After Discard the heading and the entry are gone, and no dataset opens." | "The question shows the entry's words, says what Discard removes and that the app has no Undo for that, and has two buttons (P6 sight of its sentence and of both buttons). After Keep the entry is as it was. After Discard in the question the heading and the entry are gone, and no dataset opens." |
| 7 | AI4, step | "Click `[P6 placeholder] Discard`. Then close the app and move the copy back." | "Click `[P6 placeholder] Discard`, and then `[P6 placeholder] Discard` in the question. Then close the app and move the copy back." |
| 8 | AI6, step | "Then click `[P6 placeholder] Discard`, so that nothing is left for a later start, and close the app normally." | "Then click `[P6 placeholder] Discard`, and `[P6 placeholder] Discard` in the question, so that nothing is left for a later start, and close the app normally." |
| 9 | AI8 | "when you click Recover or Discard and" (at R-S8 and at R-S9) | "when you click Recover, or answer a Discard's question with Discard, and". Q1, Q1b, Q5 and Q6 are added, since no row shows them |
| 10 | `e2e/README.md`, `DISCARD` | "(a third start offers the record; Discard; the folder is gone from the store)" | "(a third start offers the record; Discard asks, and the folder is still in the store; the answer Discard; the folder is gone from the store)" |
| 11 | `e2e/README.md`, `A1` | "the first entry's Discard is pressed, and once the page shows the answer the same point is pressed again;" | "the first entry's Discard is pressed twice at one point, and each press only asks; the question is answered with Discard, and once the page shows the answer the same point is pressed again and brings no question;" |
| 12 | `RecoveryOffer.tsx`, header | "- **Discard** is `discardEntry`." | "- **Discard** asks first (`DiscardAsk.tsx`, by `App.tsx`'s one question) and is then `discardEntry`, on the record of the press." |
| 13 | `recover.mjs`, header | "Discard removes it." | "Discard asks, and its answer removes it." |
| 14 | `recover.mjs`, `stepSecondClick`'s comment | "Expected failure: a second row of the pressed command." | "Expected failure: A2, a second row of the pressed command; A1, a question after the last press." |
| 15 | `App.tsx`, comments of the standing question | as turn 2 leaves them | say that a Discard is a third kind |
| 16 | `e2e/README.md`, the first sentence on `recover.mjs` | "and Discard removes it, on real WebView2" | "and Discard removes it once its question is answered, on real WebView2" |
| 17 | `recover.mjs`, `stepSecondClick`'s comment | "a mouse press on the first entry's button, and once the page shows its answer a second one at the same point." | "A1, two mouse presses on the first entry's Discard, each of which asks, then the answer, then a press at the same point; A2, a mouse press on the first entry's Recover, and once the page shows its answer a second one at the same point." |
| 18 | `StudioLayout.tsx`, the comment on `question` | "Consumer: App, with the ask of an open during an export." | "Consumer: App, with the one question that stands." |
| 19 | walkthrough, AI2's line of the result log | "(the offer gone after Discard; the next start; felt)" | "(the question, its sentence and its buttons; the entry after Keep; the offer gone after Discard; the next start; felt)" |
| 20 | walkthrough, AI8's line of the result log | "`DISCARDED_TEXT`, `RECOVERED_TEXT`, for each:" | "`DISCARDED_TEXT`, `RECOVERED_TEXT`, Q1, Q1b, Q5, Q6, for each:" |

**Of bullet 13 there stays true** every other sentence: which button a late press met or can meet, and what to do while an open or a Recover runs and when it has ended. With them the bullet holds all that finding F5 of the reviewer's form gate asks for. If pull request 534 has not merged when this is built, the worker stops. Bullet 14 is removed by turn 1. Item 43, "Discard removes it, and until you answer, it stays.", stays true.

Turn 2's form is not edited. This piece overtakes three places in it: section 2.2's row for class 2(b), section 2.4's row "Discard in the list whose own Recover asked", and L8 with S10.

### 2.9 What it leaves open

1. Buttons still jump under a pointer as an open ends or a line above the list goes: the S3 node `a-click-above-the-recovery-list-or-in-its-other-list-brings-a-button-under-the-pointer`.
2. An answered entry that had only Discard grows by its sentence and moves what is below it: the same node.
3. A Recover that was not meant: turn 2, which asks when the data on the map may hold unsaved changes, and its own node.
4. A press made at the instant this question goes or is replaced (a project's list unmounts; an open's question comes after its picker) can meet what then stands there. A Discard there asks; an open's question that takes this one's place has live buttons at once, since turn 2 holds them off only after an answered block.
5. In a very small window the block can grow over the pressed point (section 2.6): the node named there.
6. A Discard leaves no lasting audit record, before this piece and after it: the node `a-discard-in-the-recovery-list-leaves-no-lasting-audit-record`, S4.

A user can also answer Discard without reading. At the merge the S2 node `a-press-on-the-instant-an-open-ends-can-meet-a-discard-in-the-recovery-list` closes, and with it the standing condition on a version that names it (ADV-2026-12-31-15 item 6).

## 3. Fixtures and predicted outcomes

Unit tests use the mocks of `App.recover.test.tsx`, whose `discardRecoverable` gets a log of its records. T10 also needs `publish/client` mocked there, as `App.selection.test.tsx` mocks it. The app runs use `filter-zoned.parquet`, unchanged.

Predicted: every press on a Discard gives one question and no `discard_recoverable` row; each answer Discard gives one row, for the named record.

## 4. Tests, each with the one change that turns it red

By reading, all ten are red at the base.

| # | File | Name | Mutation |
|---|---|---|---|
| T1 | `RecoveryOffer.test.tsx` | `a_press_on_discard_calls_the_kernel_for_nothing_before_the_answer` (with Recover, and Discard alone) | the ask is not awaited |
| T2 | `App.recover.test.tsx` | `the_answer_discards_the_record_of_the_press_after_the_list_has_changed` (entry 1 discarded, then entry 2 asked and answered while the page changes under it) | the record is read at the answer, as the list's first entry |
| T3 | same | `keep_and_escape_discard_nothing_and_leave_the_entry_as_it_was` (Keep and Discard each write one `recovery.discardAsked` row) | Keep answers yes; the row is not written |
| T4 | same | `two_entries_with_the_same_words_are_told_apart_by_their_place` (and one entry alone shows no place; a later-version entry alone in the start's list and a project's later-version entry give two different questions, and the project's begins with Q1b; each question holds its entry's words and Q2) | Q1 is left out; Q1b is left out; the entry's words are left out |
| T5 | same | `a_second_press_on_the_same_discard_asks_anew_and_discards_nothing` (then one yes, one call; the replaced question writes no `recovery.discardAsked` row) | a second press counts as yes |
| T6 | same | `a_projects_discard_question_goes_when_another_project_takes_its_place` (the press comes while the other project's open is held in flight) | no `drop` at unmount |
| T7 | same | `a_projects_recover_answers_its_standing_discard_question_no` | no `drop` in the project's Recover |
| T8 | same | `an_open_that_begins_answers_a_standing_discard_question_no` (a question of the start's list) | `confirmOpen` leaves this kind standing |
| T9 | same | `a_press_on_discard_answers_the_question_of_an_open_no_and_then_asks` | the line that answers it first (turn 2's "no" in the list whose own Recover asked) answers yes; `recover_session` is then called |
| T10 | same | `an_export_reported_while_a_discards_question_stands_leaves_it_to_be_answered` (ask, report an export, answer Discard: one discard, no cancel) | the answer goes through `answerOpenAsk`; the handlers keep the question's object from the ask and compare it, not the id |

**Existing tests:** the renders in `RecoveryOffer.test.tsx` get the new prop, with a stand-in that answers yes. No name and no assertion changes.

**`recover.mjs`:** DISCARD checks that the folder still stands after the press, then answers. A1 presses twice at one point (two questions one after the other, no row, two folders). Both questions have the same words in the same element, so after the second press it reads that `document.activeElement` is the block: the press gives the focus to the list's button, and only a new question takes it back. It then answers Discard, then presses the point again: no question, one row, one folder. A2 does not change.

## 5. Predictions, unchanged, falsification

**Unchanged:** the kernel, the wire, `PanelQuestion.tsx`, `placeQuestion.ts`, `StudioLayout.tsx` but for one comment, `styles.css`, the lists' order and boxes, the answered entry, Recover (but for the `drop` in the project's), both refusal lines.

**ADR-006.** For an external side effect it asks: "Audit log; explicit approval; declared **reversible / compensatable / irreversible**". docs/09: "Class-3 side effects (ADR-006) always require approval." The question is the explicit approval, and "The app has no Undo for that." declares the act irreversible to the user. The record of the act stays as today, and it is no lasting audit record: a Console row for the command, and a session log line only when it is refused. This piece adds the row of the answer. No ADR changes.

**The human's three rules of 2026-12-17:**

| Rule | How it is kept |
|---|---|
| "An operation says which records it will use, and how many when that is known, beside its button." | one entry, named above the button that discards it |
| "Scrolling never changes a control that is not open." | only the question's text scrolls; it holds no control, and nothing listens to the scrolling |
| "Opening a tool never moves the map." | the block lies over Layers and changes no region's size |

**Posture:**
- (a) docs/09: this piece changes nothing in what docs/09 grants or forbids; it adds an approval before a call that exists.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): this piece changes nothing.
- (c) What the page may call: this piece changes nothing. It adds no command and no permission.

**The design is wrong if** a record goes without an answer, if an answer discards another record than the named one, or if, in the window of section 6, the block covers the pressed point.

## 6. Instruments

**vitest** carries the proof: `discardEntry` is the only caller of `discardRecoverable`, and T1 to T10 stand before it.

**The app run** (tester, at the build head, 1366 x 768) shows only what vitest cannot: that real late presses meet a Discard and get a question clear of the pointer.

| Row (case / Layers width, aimed at) | Trials |
|---|---|
| D1/260 Recover b, at its covered spot | 3 |
| D1/200 Recover b | 3 |
| D2/260 Recover | 3 |
| D2/200 Recover | 3 |
| D3/200 Recover | 3 |
| A1/200 Cancel | 3 |

Each trial is a double press at the spot, at 0, 100 and 400 ms, made as in the tester's report. Two more trials, one in D1/200 and one in A1/200, answer Discard. **20 trials in all.** Three for each row are enough because at 088745ee7 every trial of these rows from 0 to 400 ms met a Discard. A trial counts only if a Discard's question came, told from an open's by its group label (Q5), and the second question from the first by the focus, which is on the block. A row with no such trial is reported as not shown and supports no claim for that row. The spots are read anew from the boxes at the build head. Two records can have equal words, so each place is matched to its record's folder. The series of the first draft is not owed.

After each trial: the record folders, the Console's rows, the question's words, the boxes of the block and its buttons, and whether the text is cut, at both widths. Then `recover.mjs` once.

**Portability:** page code only, nothing that depends on the operating system. The operator's walkthrough row is owed on macOS as for the rest of Part AI.

## 7. Declared values and ceilings

| File (under `frontends/shell` but for the limitations) | Lines, added plus removed | Shared with |
|---|---|---|
| `src/project/DiscardAsk.tsx`, new | 45 | — |
| `src/project/RecoveryOffer.tsx` | 47 | turn 2 |
| `src/layout/StudioLayout.tsx`, one comment | 2 | 469, 477 |
| `src/App.tsx` | 50 | turn 2; 469, 477 |
| `src/look.css` | 12 | — |
| `src/console/surfaceRegistry.ts` | 7 | turn 2 |
| `src/project/RecoveryOffer.test.tsx` | 50 | turn 2 |
| `src/App.recover.test.tsx` | 255 | — |
| `e2e/recover.mjs` | 80 | — |
| `e2e/README.md` | 8 | turn 2; 469, 477 |
| `KNOWN-LIMITATIONS.md` | 16 | turn 2; 469, 477 |
| `MANUAL-WALKTHROUGH.md` | 16 | turn 2; 469, 477 |
| **12 files** | **588; ceiling 600** | **7 with turn 2** |

Seven files are shared with turn 2, so this is built after it merges. No new dependency, no new timer.

## 8. Block on sight

**The worker stops if:**
- a file outside the table must change, `PanelQuestion.tsx`, `styles.css` and the kernel among them;
- an assertion of an existing test must change, turn 2's among them;
- pull request 534 has not merged (section 2.8, row 3);
- turn 2 as merged cannot take a third kind of question without a change to its rules;
- the ceiling is reached, or a suite is red for a cause outside this piece.

**The tester stops if:**
- a record folder is gone without an answer to a question that named it;
- a Discard answer removes another record than the named one;
- the block covers the pressed point, or a second press reaches an answer;
- a button of the question is outside the window.

## 9. Gates

Both form gates read the second draft: the architect PASS WITH NOTES, the reviewer FAIL on one sentence of section 2.4. With the two FAIL of the still list that is three in all, and the human let the piece go on (ADV-2026-12-31-20). The reviewer read the changed places of the third draft once and passed them with nine notes, which are entered here (state/consults/gates/2026-12-31-a-discard-asks-first-narrow-read-of-the-form-reviewer.md); the advisor rules the NEW sentences of section 2.8 once. Architect and reviewer then read this form and the build whole, once each. If a gate ends FAIL, the piece stops and goes back to the human.

ADV-2026-12-31-15 replaces the second sentence of ADV-2026-12-28-17 item 8. It is on the human's list, and the human can overturn it.

## 10. Amendments

None. Append only.

No call was refused.

### Amendment 1, 2027-01-01: the form brought to main after turn 2

*Class 1, the nearest: written after turn 2's results and merge (pull request 555), not after a result of this piece, of which none exists; it invalidates nothing, and no prediction of section 3 changes. In item 6, the number of row 4's item is class 3; rows 21 and 22 add work and go with class 1. Item 7 goes with class 1: no gate found its mutations, the reading against main did. T11 and T12 are ordered by ADV-2027-01-01-58, items 4 and 5. Item 9 prepares a class 8 record. It stands on ADV-2026-12-31-15, -19, -20 (approved by the human) and -29, and on ADV-2027-01-01-58 items 4 and 5.* No sentence above is edited; where this amendment differs, it holds. Written before any code. The design does not change, and no word that the user reads is new.

**1. The fourth stop of section 8 is answered: yes.** Turn 2 as merged takes a third kind with no change to its rules. The stop on pull request 534 is spent: its words are on main. Turn 2 has merged; what the head and section 7 say of it is history.

**2. Where the question lives** (2.2). In `App.tsx`'s `askRef` and `asking`, as kind "discard", with its number, its list and its words, `run: null`, no runs and an empty `marked` set.
- `ask` answers any standing question no and puts this one there, in the same click. `drop(list)` answers only a Discard's question of that list.
- It has its own branch in the `question` prop and its own answer handler, which compares the number; Escape goes to that handler too. `answerOpenAsk` returns when a Discard's question stands.
- `handleExportRunning`, `dropOpen`, `openPlace.ts` and `PanelQuestion.tsx` do not change.
- `App.tsx` gives `DiscardAsk` the question's number as its `key`, so that a press begun on one question never ends on the next.

**3. Presses between two questions** (2.5, last line; 2.9 item 4).
OLD: "By pointer it never replaces another question under a pointer that is on the block. By key it can, harmlessly."
NEW: "It comes only by the user's own press on a Discard of a list. A second press at that point does not answer it while the panel stays open and keeps its inner size, which a scroll bar that comes or goes also changes (section 2.6). It is live at once. So a later press aimed from memory at a button of the question it replaced, or a mouse click where the pointer rested while a key pressed the Discard, can answer Discard. Then the entry whose Discard was pressed last loses its changes, and the question names it."
2.9 item 4 holds in this direction too. The comment at `ask` in `App.tsx` names both (AUTONOMY section 31).

**4. The place** (2.6; 2.9 item 5).
OLD: "If the list moves while the question stands, the block stays at its end, but its height is read again when the panel's inner size changes."
NEW: "When the window or the panel's inner size changes, or Layers is closed and opened again, while the question stands, its end and its height are both worked out anew, from the box of the pressed Discard as it is then. The block is then clear of that button, not of the point of the press. If the list has moved too, a button of the question can come under a resting pointer, in a window of any size. The entry at stake is the one of that press."
"The control at `pointerdown`" is the last pressed button. Section 5's falsifier and the tester's stops stand for every trial in which the tester itself changed neither the window nor the panel between the press and the reading. A change of the panel's inner size that comes with no act of the tester, as by a scroll bar that comes with the question, is inside them. The tester reads the window's and the panel's inner size at the press and at the reading. A trial in which the tester itself changed one is recorded and is no stop.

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

The rest that item 3 tells is not yet in item 136. One sentence for it, the reviewer's, follows by a pull request of words when this piece has merged (ADV-2027-01-01-76, item 5).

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

**9. Section 7** is not edited. `PanelQuestion.test.tsx` is the 13th file. Expected: 652 lines. Stop: **720 lines added plus removed, 13 files** (ADV-2027-01-01-73, item 3; a fourteenth file stops the worker). A class 8 record gives the final figure. Before the build, main's changes to shared files are taken in.

docs/09: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.

### Amendment 2, 2027-01-01 (post-result, closing): pull request 564 at 79394070045bb1cda8529e8351422f47f0ee14f8

*Class 1, written after the results; item 1 is the class 8 record that Amendment 1 item 9 asks for (budget overrun, §7 not edited). It opens no gate route.* No sentence above is edited.

**1. Size.** 538 lines, 492 added and 46 removed, in 13 files, by `git diff --numstat` against 61cda97bf, the commit of main that was taken in last. The stop is 720 lines and 13 files. Four files are over their rows of section 7: `App.tsx` 68 for 50, `App.recover.test.tsx` 264 for 255, `DiscardAsk.tsx` 46 for 45, `look.css` 13 for 12. The reason for the first is the wiring and the comments of a third kind of question in turn 2's own state; for the second, the cases that Amendment 1 item 7 added; the other two are over by one line each. `PanelQuestion.test.tsx`, which section 7 does not list, has 15. No other file is over its row. No dependency, no request, no timer.

**2. The gates.** Three ended FAIL, all on the form, on 2026-12-31: the reviewer's first, the architect's first and the reviewer's second. The human then let the piece go on (ADV-2026-12-31-20). The architect's second form gate and the reviewer's read of the corrected form ended PASS WITH NOTES. Both build gates ended PASS WITH NOTES at 96a148ab4, nothing blocking (`state/consults/gates/2027-01-01-a-discard-asks-first-build-gate-architect.md`, `state/consults/gates/2027-01-01-a-discard-asks-first-build-gate-reviewer.md`). After them came one commit of three comments, c243fd621, in the architect's words, by `state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-84-a-discard-asks-first-after-both-build-gates.md`, and main by a merge commit with nothing resolved by hand. The reviewer's narrow read of both at the head: PASS, no finding (`state/consults/gates/2027-01-01-a-discard-asks-first-main-taken-in-narrow-read-reviewer.md`).

**3. The run in the app** was made once, at e858ae128, on Windows, before main was taken in (`state/consults/gates/2027-01-01-a-discard-asks-first-run-tester-report.md`). Six rows ran: D1 and D2 at 260 and at 200 px, D3 and A1 at 200 px. In 20 of 20 trials each press gave a question, and no record went without an answer. In 16 of them the second press came 94 to 153 ms after the first, in the other four 219, 233, 248 and 563 ms. Section 5's falsifier and the four stops: none met. The two answered trials and the two of the key with the pointer at rest removed the record that the question named, and no other. `recover.mjs` passed each step, once. By reading and by comparing the code, the reviewer finds that the run holds at this head.

**4. The tests.** T1 to T10 were red before the change because a record went at the press; T11 and T12 were green there, as Amendment 1 says. The builder saw each red under its own change (`state/consults/gates/2027-01-01-a-discard-asks-first-build-worker-report.md`); the reviewer made them again but T4's three.

**5. Corrections to this form.** Section 5 says that the act's record is a line of the session log only when it is refused. That is not so: `discard_and_log` in `frontends/shell/src-tauri/src/commands.rs` writes a line on a success as well, `recovery-discarded` with its kind. This piece does not change it. The line "No call was refused." in section 10 is a left-over of the drafting report and no part of the form.

**6. Carried on,** each as a line on the plan: a test for one of the three guards of Amendment 1 item 2 that no test holds, the list that `drop` compares, the only one of them that ordinary use can meet; and the header of `PanelQuestion.tsx`, which should also name a press on a Discard, both with the next piece on these files, the block in a very small window; whether an open that is dropped beside a standing question should get a word. One sentence for limitation 136 follows by its own pull request when this piece has merged, and before any version that holds it (ADV-2027-01-01-76 item 5).

**7. The holds of this piece.** Two: the builder's, 16:48:11Z to 16:50:22Z, and the tester's, 17:12:24Z to 17:22:47Z. The floor held at every reading in both.

**8. Checks.** At the head ten of ten rows ended with success; the head of each was read from the job itself on 2027-01-01. The shell's type check, build, vitest and cargo test: 164668106272 and 164668089262. The installer's build: 164668106492 and 164668089573. The records' checks: 164668089243. The boundary of the platform code: 164668089487. Ported notices: 164668105949 and 164668088843. Every commit is signed off: 164668106086. No profile path in the range: 164668106245.

**9. Not shown.** In the app: the rows D4, A2, A3, and D3 at 260 px; anything at a head with main in, `recover.mjs` with the launcher as main now has it among it; the Console's row `recovery.discardAsked` by name; a press after a change of size; a press held from one question to the next. Anywhere: a hand's double click, touch, other window sizes, a release build, macOS, Linux, a screen reader. The strings are placeholders until the human has seen them.

docs/09: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.
