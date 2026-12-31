DRAFT: a Discard asks first — files 11, ceiling 520 lines; strings 6; tests 9; sentences that change 15; what it leaves open 4 cases; files shared with turn 2 7; ADR change none; posture (a) unchanged (b) unchanged (c) unchanged; questions for the advisor 0

# A Discard asks first: full preregistration

**Path when filed:** `governance/forms/frontends/A-DISCARD-ASKS-FIRST-FULL-PREREGISTRATION.md`
**Drafted by** the architect, by reading, at cdaef906028f8b9d47f29bf31476f4ab2e2227f6 (it holds turn 1 of the question at an open). Committed before any code.
**Gates:** architect and reviewer, on the form and on the build (AUTONOMY section 40 (ii): undo classes, and what the user is told about their data).
**Authority:** ADV-2026-12-31-15, items 3 to 7. It replaces the still recovery list, whose draft is spent.
**Built after** turn 2 of `AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md` ("turn 2"), which is not built. What is said of turn 2 is read from that form.

## 0. Disclosure

- Read, not run: no build, test or app run was made for this draft.
- Known before it: the tester's timed presses at 088745ee7. 272 of 360 removed a record, and 32 clicked another entry's Recover.
- The reuse index holds no prior art for four queries of 2026-12-31.
- Known and not cured here: the first question of a launch is drawn once at height 0, so a line or two of its text is cut. A change to `PanelQuestion.tsx` for it is on its way before turn 1's gates.

## 1. Claims

**May claim, once built and run:** in the app's window no record is discarded without an answer to a question that names its entry, and the answer discards the record of the press.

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
| second press at the same point, by mouse | meets the uncovered Discard: the first question is answered no and a new one is asked |
| second Enter or Space | the focus is on the block, so nothing happens. Tab reaches Keep first |
| second click on an answered block | its buttons are off: nothing |

### 2.2 How it is built

- **App owns the one question.** It gives `RecoveryOffer` one new required prop with two functions: `ask(list, words): Promise<boolean>` and `drop(list): void`. `list` is `projectDataset` (`null` for the start's list).
- **`discard(entry, height)`** calls `ask` before anything else, with no wait before it. At no it returns. At yes it runs today's code on the `entry` it was called with. `setShown(null)` and `setBusy(true)` move after the yes. The height is still read at the press.
- **An answer settles only its own question:** each handler holds the question it was drawn for and does nothing if another one stands.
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
| another window recovered it, added steps and crashed | it is removed as it then is: `discard_recoverable` compares nothing. A source comment says so |
| another entry of the same list is answered | cannot happen under a standing question: its Discard replaces the question, its Recover answers no |
| an entry of the other list is answered | another Discard replaces the question. A project's Recover leaves a start's question standing; its record is another one |
| the project is replaced by another open | `confirmOpen` answers no when that open begins. A question asked while it runs goes when the project's list unmounts |
| Layers is closed and opened | the block is hidden and comes back; same question, same record |
| the app is closed or reloaded | nothing is removed |

Both quoted lines are shown today with the P6 mark (`refusalGuidance`). **No refusal line is new.**

### 2.4 Which entry the user reads

The question shows, in this order: the entry's place in its list, when the list has more than one entry; the entry's own words, unchanged; then what Discard does.

Two records of one file in the same minute have the same words, since the time is shown without seconds. **The place tells them apart:** "Entry 2 of 3". It is stable: the list is asked for once for each mount, and an answered entry keeps its place and is counted. A project's list has at most one entry, with other words.

**What is left:** for two such entries the number is the only difference, and the list shows no numbers, so the user counts. Larger designs, not taken: a mark on the entry in the list; seconds.

### 2.5 One block, several questions

One question stands at a time. A new one answers the standing one no.

| Stands | Comes | Result |
|---|---|---|
| a question at an open (export, or turn 2's) | a press on Discard | the open's question is answered no, then the Discard asks |
| a Discard's question | an open or a start's Recover reaches `confirmOpen` | answered no; the open goes on by its own rules |
| a Discard's question | turn 2 drops an open with its note S6 | the question stays, as turn 2 has it |

A Discard may ask while the panel's open runs, and the question stands on when that open ends: a start's entry is still there, and a replaced project's list has dropped its own. While a list's own Recover runs, its Discard is disabled, as today.

This question comes only from a press on a Discard, so it never replaces another question under a pointer that is on the block.

### 2.6 The place

The block reads the control at `pointerdown`. A Discard that has just come under the pointer is therefore the pressed control, and the block stands at least 8 px clear of it, on the side with more room (`placeQuestion`). So in the tester's cases D1 to D4 and A1 to A3 the second press of a double click does not land on the block.

If the list moves while the question stands, the block does not follow. A second press can then meet another button of the list: a Discard asks anew, a Recover acts as a Recover. It does not meet an answer. By key there is no pressed box: the block stands at the panel's bottom and may cover the entry, which it names.

### 2.7 The strings

Placeholders. The reviewer tries each; the advisor rules them once.

| | Where | Draft | What makes it true |
|---|---|---|---|
| Q1 | first line, only with more than one entry | "[P6 placeholder] Entry {n} of {count} in this list:" | the index and length of `listed.entries`, answered ones counted |
| Q2 | after the entry's words | "[P6 placeholder] Discard removes what the app keeps for this entry from this computer. There is no Undo for it." | see below |
| Q3 | first button | "[P6 placeholder] Keep" | nothing is sent |
| Q4 | second button | "[P6 placeholder] Discard" | `discardEntry` |
| Q5 | group label | "[P6 placeholder] Question before a Discard" | — |
| Q6 | Console row `recovery.discardAsked`, one for either answer | "[P6 placeholder] no API equivalent exists -- answering the question asked before a Discard is a choice made in the window; a discard that follows is recorded by its own row." | the answer sends nothing itself; `discard_recoverable` is a class A row |

**Q2, clause by clause.** "what the app keeps for this entry": `discard_recoverable` removes the record's history and locations files, then its folder. It does not say "your changes", because a folder that a save failed to remove holds a copy alone (the comment above `DISCARDED_TEXT`). "from this computer": the store is local. "no Undo": nothing in the app restores a removed record. A removal that fails is refused and shown. For a project's record the kernel also removes its twins; a twin it leaves behind is item 76's bullet on more than 256 sessions.

A question replaced or dropped writes no Console row, as `confirmOpen` does today.

### 2.8 Sentences that become untrue

By their source comments, the limitation words are the advisor's under the delegation of 2026-11-13, not the human's. The walkthrough and README words are the project's. The NEW words of rows 1 to 4 and 6 to 9 go to the advisor with the strings.

| # | Where | OLD | NEW |
|---|---|---|---|
| 1 | item 76, bullet 10 | "but in that run Recover and Discard on it only say that the changes can no longer be read" | "but in that run Recover on it, and Discard once its question is answered with Discard, only say that the changes can no longer be read" |
| 2 | item 76, bullet 12 | "A second press at the same place can then answer an entry that was not meant." | "A second press at the same place can then recover an entry that was not meant. If it meets a Discard, the app asks first and names the entry." |
| 3 | item 76, bullet 13 | "By calculation from measured boxes, not by a measured press, a press aimed at an entry's Recover can then meet a Discard, which removes the changes of the entry it belongs to for good and does not ask." | "A press aimed at an entry's Recover can then meet a Discard, which asks before it removes anything and names its entry, or the Recover of another entry." |
| 4 | turn 2's new item, its S10 | "if that is a Discard, that session's changes are removed for good" | "if that is a Discard of the recovery list, the app asks before it removes anything" |
| 5 | source comments of 1 to 4 | — | the symbols of this change, and the ruling that words them |
| 6 | walkthrough AI2, step | "Click `[P6 placeholder] Discard`. Then close the app normally and start it once more." | "Click `[P6 placeholder] Discard`, read the question that comes, and click `[P6 placeholder] Keep`. Click `[P6 placeholder] Discard` again, and then `[P6 placeholder] Discard` in the question. Then close the app normally and start it once more." |
| 6 | AI2, outcome | "After Discard the heading and the entry are gone, and no dataset opens." | "The question shows the entry's words and says that there is no Undo. After Keep the entry is as it was. After Discard in the question the heading and the entry are gone, and no dataset opens." |
| 7 | AI4, step | "Click `[P6 placeholder] Discard`. Then close the app and move the copy back." | "Click `[P6 placeholder] Discard`, and then `[P6 placeholder] Discard` in the question. Then close the app and move the copy back." |
| 8 | AI6, step | "Then click `[P6 placeholder] Discard`, so that nothing is left for a later start, and close the app normally." | "Then click `[P6 placeholder] Discard`, and `[P6 placeholder] Discard` in the question, so that nothing is left for a later start, and close the app normally." |
| 9 | AI8 | "when you click Recover or Discard and" (at R-S8 and at R-S9) | "when you click Recover, or answer a Discard's question with Discard, and". Q1, Q5 and Q6 are added, since no row shows them |
| 10 | `e2e/README.md`, `DISCARD` | "(a third start offers the record; Discard; the folder is gone from the store)" | "(a third start offers the record; Discard asks, and the folder is still in the store; the answer Discard; the folder is gone from the store)" |
| 11 | `e2e/README.md`, `A1` | "the first entry's Discard is pressed, and once the page shows the answer the same point is pressed again;" | "the first entry's Discard is pressed twice at one point, and each press only asks; the question is answered with Discard, and once the page shows the answer the same point is pressed again and brings no question;" |
| 12 | `RecoveryOffer.tsx`, header | "- **Discard** is `discardEntry`." | "- **Discard** asks first (`DiscardAsk.tsx`, by `App.tsx`'s one question) and is then `discardEntry`, on the record of the press." |
| 13 | `recover.mjs`, header | "Discard removes it." | "Discard asks, and its answer removes it." |
| 14 | `recover.mjs`, `stepSecondClick`'s comment | "Expected failure: a second row of the pressed command." | "Expected failure: A2, a second row of the pressed command; A1, a question after the last press." |
| 15 | `App.tsx`, comments of the standing question | as turn 2 leaves them | say that a Discard is a third kind |

**Of bullet 13 there stays true:** its first sentence (such a press can meet a different button) and its last (wait until an open has ended). Bullet 14 is removed by turn 1. Item 43, "Discard removes it, and until you answer, it stays.", stays true.

Turn 2's form is not edited. This piece overtakes three places in it: section 2.2's row for class 2(b), section 2.4's row "Discard in the list whose own Recover asked", and L8 with S10.

### 2.9 What it leaves open

1. Buttons still jump under a pointer as an open ends or a line above the list goes: the S3 node `a-click-above-the-recovery-list-or-in-its-other-list-brings-a-button-under-the-pointer`.
2. An answered entry that had only Discard grows by its sentence and moves what is below it: the same node.
3. A Recover that was not meant: turn 2, which asks when the data on the map may hold unsaved changes, and its own node.
4. A press made at the instant this question goes or is replaced (a project's list unmounts; an open's question comes after its picker) can meet what then stands there. A Discard there asks; an open's question has turn 2's rules.

A user can also answer Discard without reading. At the merge the S2 node `a-press-on-the-instant-an-open-ends-can-meet-a-discard-in-the-recovery-list` closes.

## 3. Fixtures and predicted outcomes

Unit tests use the mocks of `App.recover.test.tsx`, whose `discardRecoverable` gets a log of its records. The app runs use `filter-zoned.parquet`, unchanged.

Predicted: every press on a Discard gives one question and no `discard_recoverable` row; each answer Discard gives one row, for the named record.

## 4. Tests, each with the one change that turns it red

| # | File | Name | Mutation |
|---|---|---|---|
| T1 | `RecoveryOffer.test.tsx` | `a_press_on_discard_calls_the_kernel_for_nothing_before_the_answer` (with Recover, and Discard alone) | the ask is not awaited |
| T2 | `App.recover.test.tsx` | `the_answer_discards_the_record_of_the_press_after_the_list_has_changed` (entry 1 discarded, then entry 2 asked and answered while the page changes under it) | the record is read at the answer, as the list's first entry |
| T3 | same | `keep_and_escape_discard_nothing_and_leave_the_entry_as_it_was` | Keep answers yes |
| T4 | same | `two_entries_with_the_same_words_are_told_apart_by_their_place` (and one entry alone shows no place) | Q1 is left out |
| T5 | same | `a_second_press_on_the_same_discard_asks_anew_and_discards_nothing` (then one yes, one call) | a second press counts as yes |
| T6 | same | `a_projects_discard_question_goes_when_another_project_takes_its_place` | no `drop` at unmount |
| T7 | same | `a_projects_recover_answers_its_standing_discard_question_no` | no `drop` in the project's Recover |
| T8 | same | `an_open_that_begins_answers_a_standing_discard_question_no` | `confirmOpen` leaves this kind standing |
| T9 | same | `a_press_on_discard_answers_the_question_of_an_open_no_and_then_asks` | it answers that question yes; `recover_session` is then called |

**Existing tests:** the renders in `RecoveryOffer.test.tsx` get the new prop, with a stand-in that answers yes. No name and no assertion changes.

**`recover.mjs`:** DISCARD checks that the folder still stands after the press, then answers. A1 presses twice at one point (two questions one after the other, no row, two folders), answers Discard, then presses the point again: no question, one row, one folder. A2 does not change.

## 5. Predictions, unchanged, falsification

**Unchanged:** the kernel, the wire, `PanelQuestion.tsx`, `placeQuestion.ts`, `StudioLayout.tsx`, `styles.css`, the lists' order and boxes, the answered entry, Recover (but for the `drop` in the project's), both refusal lines.

**ADR-006.** For an external side effect it asks: "Audit log; explicit approval; declared **reversible / compensatable / irreversible**". docs/09: "Class-3 side effects (ADR-006) always require approval." The question is the explicit approval, and "There is no Undo for it." declares the act irreversible to the user. The record of the act stays as today: a Console row for the command, and a session log line only when it is refused. This piece adds the row of the answer. No ADR changes.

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

**The design is wrong if** a record goes without an answer, if an answer discards another record than the named one, or if the block covers the pressed point.

## 6. Instruments

**vitest** carries the proof: `discardEntry` is the only caller of `discardRecoverable`, and T1 to T9 stand before it.

**The app run** (tester, at the build head, 1366 x 768) shows only what vitest cannot: that real late presses meet a Discard and get a question clear of the pointer.

| Row (case / Layers width, aimed at) | Trials |
|---|---|
| D1/260 Recover b, at its covered spot | 3 |
| D1/200 Recover b | 3 |
| D2/260 Recover | 3 |
| D2/200 Recover | 3 |
| D3/200 Recover | 3 |
| A1/200 Cancel | 3 |

Each trial is a double press at the spot, at 0, 100 and 400 ms, made as in the tester's report. Two more trials, one in D1/200 and one in A1/200, answer Discard. **20 trials in all.** Three for each row are enough because at 088745ee7 every trial of these rows from 0 to 400 ms met a Discard. A trial counts only if a question came; a row with none is reported as not shown. The series of the first draft is not owed.

After each trial: the record folders, the Console's rows, the question's words, the boxes of the block and its buttons, and whether the text is cut, at both widths. Then `recover.mjs` once.

**Portability:** page code only, nothing that depends on the operating system. The operator's walkthrough row is owed on macOS as for the rest of Part AI.

## 7. Declared values and ceilings

| File (under `frontends/shell` but for the limitations) | Lines, added plus removed | Shared with |
|---|---|---|
| `src/project/DiscardAsk.tsx`, new | 45 | — |
| `src/project/RecoveryOffer.tsx` | 45 | turn 2 |
| `src/App.tsx` | 50 | turn 2; 469, 477 |
| `src/look.css` | 12 | — |
| `src/console/surfaceRegistry.ts` | 7 | turn 2 |
| `src/project/RecoveryOffer.test.tsx` | 50 | turn 2 |
| `src/App.recover.test.tsx` | 190 | — |
| `e2e/recover.mjs` | 70 | — |
| `e2e/README.md` | 6 | turn 2; 469, 477 |
| `KNOWN-LIMITATIONS.md` | 16 | turn 2; 469, 477 |
| `MANUAL-WALKTHROUGH.md` | 14 | turn 2; 469, 477 |
| **11 files** | **505; ceiling 520** | **7 with turn 2** |

Seven files are shared with turn 2, so this is built after it merges. No new dependency, no new timer.

## 8. Block on sight

**The worker stops if:**
- a file outside the table must change, `PanelQuestion.tsx`, `styles.css` and the kernel among them;
- an assertion of an existing test must change, turn 2's among them;
- turn 2 as merged cannot take a third kind of question without a change to its rules;
- the ceiling is reached, or a suite is red for a cause outside this piece.

**The tester stops if:**
- a record folder is gone without an answer to a question that named it;
- a Discard answer removes another record than the named one;
- the block covers the pressed point, or a second press reaches an answer;
- a button of the question is outside the window.

## 9. Gates

Architect and reviewer read this form once each, before code, and the build once each. The reviewer tries each string and each NEW sentence against the code. The advisor rules the words once.

ADV-2026-12-31-15 replaces the second sentence of ADV-2026-12-28-17 item 8. It is on the human's list, and the human can overturn it.

## 10. Amendments

None. Append only.

REPORT PATH: state/drafts/2026-12-31-a-discard-asks-first-full-form-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged. The piece is stopped (ADV-2026-12-31-18): nothing of it is built.*
