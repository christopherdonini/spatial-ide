# A save over a changed file leaves the time stamp out until the user has answered: full preregistration

- **Path when filed:** `governance/forms/kernel/A-SAVE-OVER-A-CHANGED-FILE-LEAVES-THE-TIME-STAMP-OUT-FULL-PREREGISTRATION.md`.
- **Authority:** ADV-2026-12-31-32, redesigned by ADV-2027-01-01-01 as ADV-2027-01-01-02 corrects it; ADV-2026-12-31-89 items 3 and 4. The rule is section 2 of `state/consults/2026-12-31-the-stopped-piece-a-save-keeps-the-earlier-facts-one-page-architect.md` ("the page").
- **Drafted by** lead-data from `main` at 0832f1d21. Read only: no test or build was run.
- **Committed before any code. Append-only once committed.** An amendment made after an outcome was seen says so in its first line.
- **Nothing is built before the human has answered the three points of section 15.**

## 0. Disclosure

**Node:** `a-saved-project-reopened-over-a-renumbered-edition-of-its-file`. **Grade: S2.** FAIL in all on this piece: four. A further gate without a pass stops it and brings it to the human.

**The fault.** `Projects::save` (`kernel/src/project/mod.rs`) builds the dataset entry with `DatasetRef::linked` from the open file. The first save after a reopen over a changed file replaces the facts that differed. The next `DatasetRef::check` finds nothing, and no line stands over a filter or colours that may name other features.

| Shown by a run (`state/consults/gates/2026-12-31-a-saved-project-over-a-renumbered-file-the-runs-tester-report.md`) | Only read |
|---|---|
| Filter, card and colours fall on other features after a renumbered edition | Every "after" in section 2 |
| The general sentence stands at the first reopen, and not at the next one after a save | Cases 11, 13 to 18 and 20 to 26 |
| The renumbered edition differed by its time stamp alone | How L1 looks in the strip |

**Prior art,** the lookup as it came:
```
No prior art recorded for "keep earlier file fingerprint until user confirms changed source data in saved project". Research it before planning an implementation.
```

## 1. What this form does not claim

It does not claim to tell a renumbered file from an honest update, or to see an edition that keeps the recorded size, time stamp and footer. It gives no performance number. It adds no command, no refusal and no OS-dependent feature.

## 2. The cases

**The rule.** After an open whose check names a file difference, a save writes `modified_ns` as the state `not-reported` while it saves a filter with no `filter.apply` step since that open, or a match with no `fillColor` step since.

"Left out": the save writes the open file's facts without its time. "Current": all of them. "Reopen" is over a file whose `observed` differs, unless the row says otherwise. S10 is the human's sentence, S12 the one after a re-link (`reopenNotices.ts`), L1 the new line.

**The last column** is the next open, without a re-link, over the same file unless the row says otherwise. Before the stroke the human has answered no to section 15 item 1, after it yes. S = S10, N = L1, – = neither.

| # | Case | Today; its next open | After | Decided by | No / Yes |
|---|---|---|---|---|---|
| 1 | reopen, save | current; – | left out; L1 stands at both opens | `leaves_time_out` | S N / N |
| 2 | reopen, press, save | as 1 | L1 goes at the press; current | `record_step` | – / – |
| 3 | pressed, not saved | nothing written; S | the same, L1 comes again | `open_project` | S N / N |
| 4 | filter changed or cleared alone, save | current; – | left out if a match in force is unanswered, else current. A change of one card answers for every card, also the removal of a card that is off: each records one step with the whole filter | `record_step`, `leaves_time_out` | S N / N; else – / – |
| 5 | Colour by changed or ended alone, save | current; – | the same, the other way round | same | as 4 |
| 6 | both changed, save | current; – | current; L1 goes with the second | same | – / – |
| 7 | a filter only, or colours only | current; – | 1 and 2 for that part. If the other is added by a recorded step, it is answered | same | as 1, 2 |
| 8 | neither, also cards that are all off | S10; current; – | the same: nothing unanswered is saved | `leaves_time_out` | – / – |
| 9 | two saves, unanswered | current; – | left out both times; a save answers nothing | same | S N / N |
| 10 | zoom, opacity, outline, or a filter or Colour by whose step is refused; save | current; – | left out, unless a step of that kind was already written since the open: then that part is answered. A refused Clear or One colour leaves nothing of that part to save, so nothing is left out for it | `record_step` | S N / N |
| 11 | second folder: a hand copy answered `same` or `copy` | current; – | as 1 | `open_project` | S N / N |
| 12 | same file, new time stamp alone | S10; current; – | as 1. One press and a save end it | `check` | S N / N |
| 13 | changed twice, or the first file put back | compared with the last save; S | compared with what the last save wrote. After a save that left the time stamp out, every file with a time stamp differs, also the first file put back | `check` | S N / N |
| 14 | re-link to another file | S12; current; – | S12 with L1; left out | `open_project` | S N / N |
| 15 | another file chosen while the project is open (piece not built) | no such step | as 14: a reopen with a `relink` and its own `Open` | `open_project` | S N / N |
| 16 | reopen in the same run | S10; current; – | new handle, new `Open`; as 1 | `reopened` | S N / N |
| 17 | the file changes while it is open | session ends; save and steps refused; S | the same | `require_live` | S N / N; no part: S / S |
| 18 | Recover of the project's own record | current; – | where the project file's facts differ from the open file's: L1 stands while a filter or a match in force has had no step since the open, also one that only Recover brought; recovered steps are no answer; the time stamp is left out. Where they do not differ: the same as today until piece 2 | `recovery.rs` never calls `record_step` | S N / N; no difference: – / – |
| 19 | Recover at a start | R-S4 once; current; – | **the same until piece 2** | `adopt_new` | – / – |
| 20 | edition with the recorded size, time stamp and footer | – | the same, **not covered**; after a save that left the time out it is asked about | `check` | – / –; after such a save S N / N |
| 21 | only the CRS or identity claim differs | S10; current; – | the same | `open_project` | – / – |
| 22 | saved Colour by not restored (O-18), or style not shown (W-STYLE) | current; – | colours do not count while no match is in force. A new match without a written step counts: L1 stands and the time stamp is left out | `leaves_time_out`, `standing` | – / –; new match S N / N |
| 23 | an earlier version of the app saves the project | current; – | the same: the trace goes | that version | – / – |
| 24 | Save and an answer's step under way together | current; – | Save first: may be left out, and L1 comes once more. A step recorded while a save sent just before it is under way: that save can write the old filter or match with current facts. Both lie inside one request round trip: AUTONOMY section 31, no test, named in the comments of `save` and `leaves_time_out` | `record_step`, `leaves_time_out` | S N / N; second – / – |
| 25 | **accepted limit:** saved unanswered over a file with a time stamp, then opened over a file of the recorded size and footer that reports none | recorded time against none: `mtime`; S | none against none: nothing is named; **not covered** | `differing_components` | – / – |
| 26 | no time stamp at the save and none at the later open | current; – | the same: the save cannot be marked | `differing_components` | – / – |

**After case 4 or 5 is saved, both parts are asked about again.** The file cannot say which was answered, since that would be a new member. L1 therefore says "or both".

**All cards are one filter.** Any step from a card, the bar, Apply or Clear answers for the whole filter, also when it adds an unrelated card or switches one off. A card that is off is never asked about, also when it is switched on later.

### 2.1 Row 25, the one row where main speaks and the piece does not

It needs all three: the file saved over had a time; the file now open has none; size and footer length agree, and the footer hashes are equal or one was not taken. `SourceDescriptor::of` (`engine/src/descriptor.rs:102`) holds no time when `modified()` fails or the time is before 1970. L1 cannot stand, because both marks are set only at a named difference. A later save in that open records no time either. The next open of a file with a time stamp asks again.

**No other such row exists.** The rule changes one recorded value, the time; the others are compared as in main. Main names `mtime` when the two times differ. After a marked save the piece names it whenever the open file has a time.

ADV-2027-01-01-02 accepts the row: asking for ever where no time is ever given, or writing a time that no file has, is worse.

### 2.2 Why the first rule was given up

The first rule wrote the earlier file's facts back. The page's section 4, whole (A = the earlier file, B = the newer one), where the human's sentence comes today and under that rule did not:

| Row | What the user did over B before that save | Silence |
|---|---|---|
| 1, 9 | nothing; one save or more | right |
| 10 | zoom, opacity or outline | right |
| 10 | a filter or Colour by set, its step refused | hides |
| 4, 5 | one part changed, the other unanswered | hides |
| 7 | the part it held left alone | right |
| 7 | the part it lacked added | hides |
| 11, 16 | second folder; same run | as the rows above |
| 12 | same file, other time stamp | right |
| 13 | the return of A itself | as the rows above |
| 14, 15 | another file chosen, then the first one met again | as the rows above |
| 18 | Recover of changes made over A | right |
| 18 | Recover of changes made over B | hides |
| 20 | a third edition with A's size, time and footer | hides |
| 22 | a new match without a written step | hides, and no line stood |
| 24 | save first, then the answer | right: old values were saved |

Not 2, 6, 8, 19, 21, 23: current facts are written. Not 3 or 17: nothing is written. Under the present rule each of these opens asks when the file has a time stamp.

## 3. The change

### 3.1 `kernel/src/dataset_ref.rs`

1. `pub(crate) fn without_time(self) -> DatasetRef` replaces `observed` by `SourceObservation::recorded` with the same size, footer length and footer hash and `None` for the time. Nothing else changes.
2. The basis text of `NOT_REPORTED` covers both reasons: "no modification time is recorded: the filesystem reported none for this file when it was opened, or a save left it out because a filter or a colour match had not been set since an open that found the file changed". Steps in a session history are written with the same text, and there the first reason applies.
3. The header comment names the exception.

### 3.2 `kernel/src/session_history.rs`

1. `Open` gains `unanswered: Unanswered`, two booleans `filter` and `colours`, memory only, both false in `State::open`.
2. `reopened` gains a last parameter `file_differs: bool` and sets both to it.
3. `record_step`, directly after `rec.reached.note(..)` and so only for a written step: `FilterApply` ends `filter`; `FillColor` or `FillColorMatch` ends `colours`. Nothing else ends a part.
4. `pub(crate) fn leaves_time_out(&self, open: &str, filter: bool, colours: bool) -> bool`: (`unanswered.filter && filter`) or (`unanswered.colours && colours`). The arguments say what the workspace being saved holds. It reads under the recorder's state lock and changes nothing.

Its comment also says: "On a file that reports no time stamp the save cannot be marked: `not-reported` is what such a file records anyway, and the next open of that file names nothing. After a save that left the time out, an open over a file that has a time stamp names `mtime`. An open over a file of the recorded size and footer that reports none names nothing."

### 3.3 `kernel/src/project/mod.rs`

1. `open_project` gives `reopened` whether its one `check` is `RefCheck::Differs` with a non-empty `observed`: the value it also replies. No branch for a re-link, `same`, `copy` or what the file held.
2. `save`, after `DatasetRef::linked`, which keeps its refusals: `leaves_time_out(name, workspace.filter.is_some(), <fill_color is a style::Value::Match>)`; if true, `reference.without_time()`. Then `judge`. The lock order (`saved`, then the recorder's state) is that of `dataset_uri` in the same function.
3. The doc comments of `save` and `reopened` say so.

**The answer** is one `filter.apply` or one `fillColor` step with the value in force, through `record_step`. A script answers in the same way.

### 3.4 The three facts the rule rests on

| Fact | Function | Test |
|---|---|---|
| A time on one side only is a difference; on neither side, none | `differing_components`, `engine/src/descriptor.rs:432` | engine: `an_unobservable_modification_time_degrades_while_an_observable_change_in_it_still_differs`; kernel: **none today; K1 and K6 add both directions** |
| The reader takes the state with another basis text | `expect_state`, `kernel/src/dataset_ref.rs:488`, from `parse_observed` (`:619`) | `a_named_states_basis_is_free_text_and_its_word_is_closed` |
| A project's open makes one check | `open_project`, `kernel/src/project/mod.rs:855` | none today. What matters is that the reply and the mark come from one value: **K1, K4 and K5 assert the reply's check and the save's effect of the same open.** A count of calls would add nothing |

### 3.5 Shell

New file `frontends/shell/src/project/unanswered.ts`: the three strings and four pure functions.

| Function | Rule |
|---|---|
| `unansweredAtReopen(dataset, check)` | `{dataset, filter: true, colours: true}`, or `null` when `check.observed` is empty |
| `afterRecorded(state, dataset, intent)` | ends the part as 3.2 item 3 does; another dataset changes nothing |
| `standing(state, dataset, filter, fillMatch)` | L1 stands when (filter unanswered and a filter in force) or (colours unanswered and a match in force): the kernel's rule at a save |
| `answerSteps(state, filter, applied, style)` | the steps the button sends, for unanswered parts alone: the filter in force unless it is marked as not applied; the match in force, as `styleTransitions` spells it |

`App.tsx`:
1. State `unanswered`, set in `handleReopened`. It holds its dataset, so any other open hides it.
2. The step queue's `send` awaits `recordStep(..)` and then applies `afterRecorded`. This one place serves the button, Apply, Clear, the cards and Colour by. A refused or unsent step leaves L1, and the record notice stands as today.
3. The button enqueues `answerSteps` on the existing queue. It reads `notAppliedMarkRef` at the press. It issues no map request and changes no view value.
4. The button is absent when `answerSteps` is empty or the session has ended. L1 stays.

A filter or Colour by set in such an open shows L1 until its step's reply, also where the project held none: one round trip.

`ConditionView` and `ProblemsTab` gain an optional prop `beside`, a function from a condition to a node, drawn below the condition's text. App gives a node only for the condition of route `reopen-notice`, ordinal 0, of `unanswered.dataset`. `reopenApply` pushes S10 or S12 first, so that is always its element. No route is added and the order does not change: a save's line takes the strip as today, and the pair moves to Problems. `ConditionView`'s head comment, "It adds no remedy and no button but the owner's Dismiss", gains this exception.

`PublishControls` gains `coloursUnanswered`, true while the colours are unanswered and a match is in force, and shows L2 below the selection sentence. It disables nothing.

### 3.6 Recover

The rule does not touch it.
- **The record's header** is built by `DatasetRef::linked` from the open file (`kernel/src/session_history.rs:328`, written at `:508`). Each step's `observed` also comes from the open file (`:323`). A time left out of the project file reaches neither.
- **A record of an unsaved session:** `adopt_new` (`kernel/src/recovery.rs:1074`) compares that header with the file now open (`:1109`). It never reads the project file. The user reads today's changed-file line (R-S4) when they differ.
- **A project's record:** `adopt_bound` (`:1133`) makes no check and replies `opened: None`. `bindable` (`:1169`) compares the project, the dataset identity and existing bindings, never the observation, so it refuses nothing more and nothing less when the time was left out. The line the user reads comes from `open_project`'s check, before Recover.
- **Under the rule:** where that check names a file difference, both marks are set. A filter or match that Recover brings is then unanswered, because `adopt_bound` never calls `record_step`. Where the check names none, the user gets no line: a project file that already records the open file, and row 25.

### 3.7 A file system that gives no time stamp

- **No time at the save and none at the later open** (row 26): the save cannot be marked. Main and the piece both record the size and footer, and both are silent at the next open of that file.
- **A time at the save and none at the later open** (row 25): main names `mtime`, the piece nothing.

### 3.8 Who reads and writes the project file's `observed`

| Place | Effect of a left-out time |
|---|---|
| `open_project`'s `check`, the one product reader that compares it | `mtime` for a file with a time; nothing in row 25 |
| `save`, which reads the existing file for refusals only, and then writes | admitted; the writer is where the rule acts |
| `open_project`'s answer `copy`, which rewrites the file it read | the time stays out |
| `openProject.ts`, `reopenNotices.ts` | read the reply's `check`, not the file |
| `App.tsx`, `handleRecovered` | reads the recovery's check; none |
| `e2e/reopen.mjs`; `kernel/tests/project_save.rs` | none: no save there follows a reopen over a changed file |
| **v0.2.0** | accepts the file, names `mtime` for a file with a time, and its own save wipes the trace. Source: the custodian's comparison by git. `dataset_ref.rs` and `descriptor.rs` are the same blobs at that tag, and its save builds the facts with `DatasetRef::linked`. Not run |

## 4. What the user reads

All three are placeholders until the advisor and then the human have seen them.

| | Where | Proposed words |
|---|---|---|
| L1 | below S10 or S12, strip and Problems | "[P6 placeholder] It is not certain that this project's filter, its Colour by, or both were set for this data file. The app cannot tell whether numbers or codes in the file were given out anew. Check on the map that they still stand for the features you meant. If they do not, change or clear them." |
| button | under L1 | "[P6 placeholder] Use what the map shows with this file" |
| L2 | Export | "[P6 placeholder] It is not certain that this project's Colour by was set for this data file. Check the colours on the map before you export." |

**The human's sentence** stays whole, with L1 below it, unless they say yes. The form holds for both answers:

| | No | Yes: L1 takes its place |
|---|---|---|
| Code | as section 3 | the state of 3.5 then also holds whether the open was a re-link (`relinked`, which `handleReopened` receives); after an open without a re-link, while L1 stands, `ConditionView` leaves out S10's text with its parts. L1 does not repeat the differences |
| After the answer, before a save | S10 stands alone | S10 comes back with its list. After an unconfirmed save it names the time stamp also when the file has not changed since |
| Nothing unanswered in force, or a re-link | S10, or S12 | the same |
| Tests | A1 expects both texts | A1 expects L1 and no S10, and S10 again after the press. C1 gains the case without S10's text; A1 gains an open after a re-link, where S12 stays whole with L1 below it; E-UNANSWERED looks for L1 alone. No other test differs |

## 5. The two opposite errors

**(a) Asked for ever although all is well.** What remains:
- two computers that give one shared file different time stamps ask each other again after each save;
- a session history that cannot be written refuses every answer, also for a filter set a moment ago, and the record notice says so. Clearing the filter and ending Colour by still ends the line;
- cases 4 and 5 ask once more about the part already answered; the first file put back is asked about too.

**(b) The trace is lost without the user's word.** What remains is cases 19, 20 and 23, one changed card in case 4, case 18 where the project file already records the open file, the second order of case 24, rows 25 and 26, and a project that an earlier version already saved over the new file. **They are left to piece 2, without a grade here.**

| Cases | What ends the asking | Why the trace is not lost | Test |
|---|---|---|---|
| 1, 3, 9, 10, 13 | a press and a save | a save ends nothing | K1, A5, E-UNANSWERED |
| 2, 6, 7, 12 | the written step, then a save | only a written step ends a part | K2, A2, E-UNANSWERED |
| 4, 5 | the second answer | the other part still leaves the time out | K3 |
| 8, 21, 22 | nothing is left out; for a new match in 22 see its row | nothing unconfirmed is saved | K4, U1 |
| 11, 14, 15, 16 | the same press | both marks are set at each such open | K5 |
| 17, 18 where the facts differ, 24 first order | the next press | nothing is written, or the time is left out | by reading |
| one card in 4; 18 where they do not differ; 19, 20, 23; 24 second order | never asked | **open** | none |
| 25, 26 | never asked | **open**, the limit of section 2.1 | K6 holds 25 |

## 6. The neighbours

**The question before an open** (`AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md`, second turn) compares cards and style with a baseline. It reads no file facts. **A project with an unanswered line is not "changed"**, and a press changes no view value, so neither brings that question up. If it merges first, this piece's app tests that open over an edit answer its question.

**The project's Recover offer:** a press is a change, so Recover is refused after it and offered again at the next open, as after any edit (`KNOWN-LIMITATIONS.md` item 76). The operator's row says to answer that offer first.

**The saved-here mark:** `differs` compares filter and style only. After a press the steps equal the saved values, so the mark is written. After a crash between a press and a save, the step is offered back: at the project's next open when this run held the project's record, and otherwise at the next start as changes in no project, where Recover opens the data file and not the project (item 76). Either way the project file is unchanged, so its next open over that file asks again.

**`ANOTHER-DATA-FILE-CAN-BE-CHOSEN-WHILE-A-PROJECT-IS-ON-THE-MAP-FULL-PREREGISTRATION.md`:** either may go first. If this piece is first, that one takes in two things: its R11 expects no line at an open after a save over the wrong file, which holds only when nothing unanswered was saved; and its words for item 131 on such a save are read again. If it is first, this piece reads its `open_project` again and changes R11 by an amendment before the edit.

**Order:** before the form of the project lost before a save, which takes in piece 2.

## 7. The amendment to ADR-036

Appended at the end of the file. Nothing above it changes. The number is the one free on that day.

```
## Amendment __ — a save over a changed file leaves out the time stamp until the filter and the colours have been set (____-__-__)

Appended after acceptance. It is read with §5, on `observed`.

1. When a project is opened from its folder and the check names a difference in `observed`, a save of that open writes `modified_ns` as the state `not-reported` if the workspace it saves holds a filter and no `filter.apply` step has been recorded since that open, or holds a fill colour by a match and no `style.set` step on `fillColor` has been recorded since that open. The other members of `observed`, and every other save, are written as §5 says.
2. A step that sets the value already in force counts. A save does not count, and neither does a step that was recorded before that open and recovered in it.
3. `not-reported` then says that no time is recorded here, not that the file system gave none. A later check against a file that has a time stamp names `mtime`, whichever edition that file is. A later check against a file that reports no time stamp does not name it; if that file has the recorded size and footer, nothing in `observed` is named, and there the words of Consequences that no difference passes silently do not hold for the time stamp.
4. No member and no state word is added, and `version` stays 1. A version that does not know this amendment reads the file and names the difference as item 3 says, and its own save writes the observation of the open file.
```

The other amendment that waits, in the form on another data file, speaks of `open.lock`. They share no sentence; the first to land takes the lower number.

## 8. The documents

**Item 132 of `KNOWN-LIMITATIONS.md`.** Its bold clause stays. The rest is replaced by, for the advisor's ruling:

"Open project uses them as they were saved. When the size, the time stamp or the footer of the file is not what the project recorded, a line asks you to check them on the map. If you save before you have said that you use them with this file, or have changed them, the project leaves out the file's time stamp. The line then comes again at each later open of a data file that has a time stamp, also when that file has not changed, until you have answered and saved. An answer, or a new filter or Colour by, counts only once the app has kept it in the session history; when that did not happen, a line says so. If the file opened later reports no time stamp, as on a drive that gives none or with a date before 1970, and its size and footer are those recorded, the line does not come. A change of one filter card, also a card that you add or the removal of a card that is off, counts for the whole filter. The line also comes when only the time stamp differs. It does not come when the new version has the size, time stamp and footer that the project recorded, for a filter card that is off, for a filter or a Colour by that Recover brings back when the app starts or into a project that already records this file, or when an earlier version of the app has already saved the project over the new file. Before you answer, check the filter, the cards and the colours against the new file, and change those that no longer mean what you meant."

Its source comment names the new symbols and carries the last three sentences of the comment in 3.2.

**Item 76** gains, in its bullet on a project's offered changes, after the sentence that says the offer comes again when the project is next opened: "The press that says you use the filter and the colours with this file counts as such a change, although nothing on the map changes: recover first, then press."

**`protocol/skp/SKP-V0.md`:** the bullet "**Every save**" in 11.3 gains: "After an open whose `check` named a difference in `observed`, the recorded time stamp is the state `not-reported` if the saved workspace holds a filter and no `filter.apply` step has been recorded since that open, or holds a `fillColor` match and no `style.set` step on `fillColor` has been recorded since that open (ADR-036 §5 and its amendment on the time stamp)." Section 8 gains a dated note, no literal change, that says the same and that no key, value or command is added.

**docs/09,** if the human agrees, as a dated note at the end of "Threats we design for". No sentence of docs/09 becomes untrue without it.
```
After a save over a changed data file, while the filter or the Colour by is not confirmed, a shared project file leaves out the data file's time stamp. That gap can tell its reader that something was left unconfirmed. The size and the footer facts that such a save writes are those of the data file that is open.
```

**Also:** `frontends/shell/e2e/README.md` (one step) and `frontends/shell/MANUAL-WALKTHROUGH.md` (one row, section 10). The row says to answer a Recover offer that stands beside the line first, and then to press. Item 131 stays true. The worker searches `governance/forms/` and `kernel/RESULTS.md` for S10's words; hits there are records and are not edited.

**The human's, not touched:** S10 and its parts. S12 is the advisor's, approved by the human, and is not touched either.

## 9. Tests

Each is seen red under its mutation and then restored; the worker records both.

| Test | Holds | The one change that turns it red |
|---|---|---|
| **`kernel/tests/project_reopen.rs`** | | |
| **K1, red today** | saved with a filter, file replaced by an edition with another seed, reopened, an opacity step, two saves: the time is `not-reported`, size and footer are the open file's; the next check names `mtime` alone; the first file with its time stamp put back still differs, and `mtime` is among the components named | `save` does not ask `leaves_time_out` |
| K2 | a refused filter step ends nothing; the same filter recorded, save: the time is written, next check silent | the filter part is not ended; second: it is ended before `prepare` |
| K3 | both parts saved, in both orders: the filter's step alone leaves the time out, and the match step as well writes it; the match step alone leaves it out, and the filter's step as well writes it | the filter's step ends both; second: the match step ends both |
| K4 | (i) the saved workspace no longer holds the part, no step: written; (ii) the file held neither, a filter without a step is saved: left out; (iii) an unchanged file, a filter without a step: written | (i) the arguments are ignored; (ii) a mark is set only for what the file held; (iii) the marks are set at every reopen |
| K5 | after a re-link to a file of another name inside the project folder, and after the answer `copy`, the time is left out; after the re-link the saved `project-relative` locator is the new file's | the marks are set only without a `relink`; second: only without an answer; third: `save` writes the file's old dataset entry back whole |
| **K6, row 25** | (i) saved with a time, the file then dated before 1970: the check names `mtime`; (ii) saved unanswered over a changed file, that file then dated before 1970: no change detected | (i) `differing_components` passes over a time that is gone; (ii) `save` does not ask |
| **`engine/src/descriptor.rs`** | | |
| **`unanswered.test.ts`, new** | | |
| U1 | `unansweredAtReopen`: no difference, claims alone, a file difference | the claims are counted |
| U2 | `afterRecorded`: both kinds end their part; opacity and another dataset do not | the dataset is not compared |
| U3 | `standing`: a part answered, a part not in force | what is in force is not read |
| U4 | `answerSteps`: a filter not applied is not sent; a part already answered is not sent; if the other is not applied there is no step; the match is the one in force | the mark is not read; second: what is answered is not read |
| **`App.unanswered.test.tsx`, new** | | |
| A1 | S10 whole with L1 in one element, once in the page; after an unanswered save both are in Problems | `ProblemsTab` does not pass `beside` |
| A2 | the press sends the filter, then the match, on this dataset; L1 goes after the replies, S10 stays; no map request, no fit | L1 goes at the press (the replies are held) |
| A3 | a refused step: L1 stays, with the record notice | `send` ends the part in a `finally` |
| A4 | filter not applied and the only part: no button, L1 stands; with colours: the colours alone are sent; session ended: no button | `App` passes the filter as applied always; second: `sessionEnded` is not read |
| A5 | Clear alone leaves L1 and L2 while colours stand; a refused One colour leaves no L2; a written one ends both; an opacity change ends nothing | `send` does not call `afterRecorded`; second: `coloursUnanswered` does not read the match in force |
| **Existing files** | | |
| C1 `ConditionView.test.tsx` | `beside` stands under the text in both places; without it the element is as it was | `beside` is drawn in the strip only |
| P1 `PublishPanel.test.ts` | L2 shows only when told, and Export stays enabled | the prop is not read |
| **App window, `e2e/reopen.mjs`** | | |
| E-UNANSWERED | section 10; the end-to-end test of the seam | K1's mutation |

That is 17 tests and one window step. **K6 stands, and E1 is not built.** The reviewer's probe gave a file a time before 1970. The engine opened it, and the check named `mtime` against a recorded time and no change against a project file whose time was left out by hand. K6 shows the same with the time left out by `save`. No test holds a step that passes `prepare` and then fails to be written: the build gate reads in `record_step` that the part ends only after the append. No kernel test holds that a difference in the claims alone sets no mark (row 21): the build gate reads that in `open_project` too.

**Existing tests that touch today's behaviour.** None found that saves after a reopen over a changed file, so none pins the fault, and all stay as they are: `a_changed_file_is_reopened_with_each_differing_component_named`, `a_relinked_file_is_checked_against_the_observation_and_each_difference_named`, `a_copy_gets_a_new_identity_in_the_new_folder_and_its_own_links`, `a_save_after_a_reopen_keeps_the_project_and_dataset_identities_and_the_folder` (unchanged file) and, in `project_save.rs`, `a_saved_project_reads_back_in_the_line_oriented_form_from_a_real_open` (first save). No test names the basis text. If one must change, the build stops.

## 10. Evidence in the app's window

**E-UNANSWERED,** after E-REFUSED, in a folder of its own: copy the fixture, open it, apply a filter and a Colour by, save, open another file, move the copy's time stamp 60 s on, open the project. **L1 stands under S10.** Save; in the file `modified_ns` is the state `not-reported` and the other members of `observed` are unchanged. Open the other file, then the project: **L1 stands again.** Press the real button; L1 goes and two new `record_step` rows are `ok`, the filter's and the match's. Save, the other file, the project: **no notice.**

**The edition** is that copy with a later time stamp. In the runs the renumbered edition differed from the first by the time stamp alone, so the check sees the same. K1 uses an edition with really different values.

**Also needed:** one picture each of L1 in the strip, L1 in Problems and L2, for the human's sight; the strip's is taken at 1366 x 768 with Layers and the Inspector open and once more in a window 1024 px wide, and the report says for each whether the button is seen without scrolling the strip; if it is not in the first, the advisor is told before the sight; the whole of `reopen.mjs` and `recover.mjs` once on the final commit. **Not needed:** the six earlier runs again, a timing, a new suite.

**Operator, one walkthrough row, blank log:** two projects, one over an honest update and one over a renumbered edition, without saying which. What does the user look at before pressing? Owed on macOS too.

## 11. What would show the way wrong

| Met | What the project does |
|---|---|
| The trace does not survive: E-UNANSWERED or K1 fails on the final build | the build stops; no merge; the form is read again |
| People press without looking: both projects of the operator's row are pressed alike | the result goes to the advisor; item 132 stays |
| The time stamp alone makes the line routine: synced folders, two computers | the first report opens a piece on the time stamp; nothing is weakened here |
| An edition keeps its old time stamp and footer, or row 25 proves ordinary | the limit is named; a cure is sought in piece 2 |

**Each of these also stops the build:** a new member of the project file or a new literal is needed; a part ends without a written step; `styles.css`, `look.css` or the condition store must change; a sentence of the human's would change; a second row like 25 is found.

## 12. Scope and ceilings

Lines added plus removed, by `git diff --numstat origin/main...HEAD`, without this form.

| File | Lines |
|---|---|
| `kernel/src/dataset_ref.rs`, `session_history.rs`, `project/mod.rs` | 22, 46, 30 |
| `protocol/skp/SKP-V0.md`; `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md`; `docs/09_Security_and_Privacy.md` | 8; 14; 4 |
| `frontends/shell/src/project/unanswered.ts`, new; `App.tsx` | 85; 45 |
| `conditions/ConditionView.tsx`, `ProblemsTab.tsx`; `publish/PublishPanel.tsx` | 16, 5; 14 |
| `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`, `e2e/README.md` | 8, 10, 4 |
| **14 files, product and documents** | **311** |
| `kernel/tests/project_reopen.rs` | 235 |
| `unanswered.test.ts`, `App.unanswered.test.tsx`, new | 70, 230 |
| `ConditionView.test.tsx`, `PublishPanel.test.ts` | 18, 14 |
| `e2e/reopen.mjs` | 60 |
| **6 files, tests** | **627** |

Added twice, by row and by module (kernel 98, documents 48, shell 165; tests 235, 332, 60): 938 lines in 20 files, 19 if the human wants no note in docs/09. With `engine/src/descriptor.rs`, two comment lines (the doc of `SourceObservation::modified_nanos` gains "or, in a recorded observation, when a save left it out"), 940 lines in 21 files. One more file is allowed: `ProblemsTab.test.tsx`, about 15, if A1's mutation cannot be shown through App. **Ceiling: 1,100 lines, 720 of them tests, and 22 files.** Stop at the ceiling with work left, or at a further file.

| Also in open work | Which first |
|---|---|
| `App.tsx`: 547, 546, 477, 469, both turns of the question at an open | whichever is ready; the later takes `main` in. This piece changes `send`, one line of `handleReopened` and three render places, and no line of the map slot |
| `KNOWN-LIMITATIONS.md`: 547, 493, 477, 469, light batch 10, both turns | any; this piece changes items 132 and 76 |
| `MANUAL-WALKTHROUGH.md`: 477, 469, both turns. `e2e/README.md`: those and light batch 10 | any; one row and one step |
| `SKP-V0.md`: light batch 10 | light batch 10; this piece waits for the human and takes `main` in |

No other file of the table is in open work.

## 13. The gate's sentences

| The human's rule of 2026-12-17 | How it is kept |
|---|---|
| "An operation says which records it will use, and how many when that is known, beside its button." | The button computes nothing over records. L1, above it, names what it answers for; the button says that this is what the map shows. No count is known without a read, so none is shown. L2 stands beside Export and changes no scope |
| "Scrolling never changes a control that is not open." | One button is added. It holds no value |
| "Opening a tool never moves the map." | No tool is opened. The press itself sends steps only: no request, no camera (A2). When L1 goes, the strip gets shorter and the map taller, as when any line of the strip goes; the app may then ask for the part that comes into view |

**Posture.** docs/09: no sentence of it changes; that a gap in a shared file can tell something goes to the human as point 3. How the data plane admits a consumer (ADR-019, which is Proposed, and ADR-020): changes nothing. What the page may call: changes nothing; `record_step` with these two intents is sent today.

**ADR-006:** an answer is a recorded workspace step, and nothing here is called undoable. **docs/01, principle 4:** a script answers as the button does.

## 14. Gates

Form: architect and reviewer, each with a verdict. The reviewer probes the three facts of 3.4 and K6's path; the architect says in one line whether it sees a cure for row 25. Build: both, after `cargo test` for the kernel, the engine and the protocol, fmt, clippy, typecheck, vitest, lint, `verify-cites`, the mutations of section 9 and the window runs of section 10.

## 15. What waits for the human

The three texts go to the advisor with both gates' reports, and then to the human. **Until their word nothing of this piece is built.**

1. **The place of their sentence:**
```
Today the app says, when a project's data file has changed: "The project opened with the current data. The data differs from what the project recorded when it was saved." May a new line stand in its place while the filter or the Colour by on the map has not been confirmed for this file, by the new button or by a change? The new line asks the user to check them on the map.
Yes: the new line stands alone, and while it stands the app does not say that the data differs from what the project recorded, or in what. Once they are confirmed, your sentence stands again, with its list, until the next open. After this version saved the project unconfirmed, that is also so at a later open of a file that has a time stamp, even if the file has not changed since that save: your sentence then names the time stamp as a difference because the save left it out. After an open for which the user chose another data file, the sentence for that case stays, with the new line below it.
No: your sentence stays, with the new line below it. After this version saved the project unconfirmed, it then also comes at a later open of a file that has a time stamp, even if the file has not changed since that save, and it names the time stamp as a difference because the save left it out.
With either answer, neither your sentence nor the new line comes when the project was saved unconfirmed over a file that has a time stamp and is then opened over a file with the same size and footer that reports none, for example on a drive that gives none or with a date before 1970; today your sentence comes there.
```
2. **The amendment to ADR-036,** in the words of section 7.
3. **docs/09:** whether the note of section 8 goes in. The two earlier reads differed on the first rule, which wrote facts of an earlier file. This rule writes none.

L1, the button and L2 go to their sight as placeholders.

## 16. Amendments

### Amendment 1, 2027-01-01: the two form gates and their closing

class 3: the form was closed before its first commit, and nothing of it was built.

- **The gates.** Both read the draft and end PASS WITH NOTES, ten findings each, none blocking. The architect: `state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-form-gate-architect.md`. The reviewer, with the probe and its second run: `state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-form-gate-reviewer.md`.
- **The words.** They are entered as ADV-2027-01-01-03 rules (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-03-a-save-over-a-changed-file-the-words-after-both-form-gates.md`), on the custodian's joined paper (`state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-both-form-gates-joined-for-the-advisor.md`). A script found each old text once in the draft and each new one once in this form. By item 3 of that ruling no second form gate is held. The count of gates without a pass on this piece stays at four.
- **K6 stands and the second engine test is not built.** The expected size is 940 lines in 21 files; the ceiling stays.
- **What is built, if the human approves the draft ADV-2027-01-01-04, is the answer "No" of section 15 item 1:** their sentence stays where it is, and the new line stands below it. Whether the new line should take its place they say when they have seen both in the app.
- **Noted, and nothing changed for it:** the architect finds the first sentence of L1 and of L2 misleading in rows 10 and 22, where the user has just set the value and its step could not be kept. Both are placeholders and go to the human's sight.
- **Left to the next piece:** a state word of its own for a time that a save left out, so that the check can tell it from a time never reported. It would close the silent row that section 15 names.

### Amendment 2, 2027-01-01 (post-result, closing): pull request 553 at ddbb5999999854e0efcc38276d10f01cb4c4c56b

*Class 1, written after the results.* No sentence above is edited.

**1. Size.** 965 lines, 941 added and 24 removed, in 21 files, by `git diff --numstat` against cca85ed14, the commit of main that was taken in last; 718 of them tests. The stop is 1,100 lines, 720 of them tests, and 22 files. Four files are over their rows of section 12: `kernel/tests/project_reopen.rs` 285 for 235, `App.unanswered.test.tsx` 289 for 230, `MANUAL-WALKTHROUGH.md` 22 for 10, `session_history.rs` 48 for 46. No other file is over its row. No dependency, no command of the page, no protocol version.

**2. The gates.** Six ended without a pass. Four on the form, before any code: both first form gates and both narrow reads after them, each FAIL. The form was then redesigned and both gates passed it, as Amendment 1 says. At 44bd68926 the reviewer's build gate ended PASS WITH NOTES and the architect's BLOCK, on words alone (`state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-build-gate-reviewer.md`, `state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-build-gate-architect.md`). The architect's read of the corrected words at dcfe5ea7b ended BLOCK once more, on one limitation added there (`state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-words-read-architect.md`). The human then let the piece go on with that limitation taken out again, and counts the architect's read as closed (`state/directives/2027-01-01-the-humans-message-adv-2027-01-01-78-68-and-55-approved.md`, ADV-2027-01-01-55 items 4 to 6). It was taken out in fcccc3bab and follows by a pull request of its own. The reviewer's narrow read at the head, with a verdict: PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-main-tests-and-runs-narrow-read-reviewer.md`).

**3. After the architect's last read** stand four commits: that limitation out; main in at b73d5386c, where git could not join the walkthrough, both sides were kept and this piece's Part became AU; two lines of tests, which answer main's new question before an open, as `state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-83-the-save-over-a-changed-file-two-lines-of-tests-and-the-order-of-the-runs.md` rules; main in at cca85ed14, joined by git alone.

**4. The runs at the head,** on Windows, on the development build (`state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-three-runs-at-the-final-head-tester-report.md`). `reopen.mjs`: 13 of 13 steps, E-UNANSWERED among them. The same suite with K1's one changed line: E-UNANSWERED red at its own check, since the save wrote the time of the moved copy; the other 12 passed. Clippy on the kernel and the engine: no finding in a file of this piece. The run gives no rows of the audit log or the Console; the step cannot pass without a new `ok` row of each of the two steps, but it does not count that there are exactly two, which A2 holds in a page test. `recover.mjs`, which section 10 asks for at the final commit too, was made once the last read had named it: 5 of 5 steps, on a program compiled anew from this head (`state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-the-recovery-suite-at-the-final-head-tester-report.md`). The pictures for the human's sight and the other suites were run at 44bd68926 (`state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-runs-tester-report.md`): at 1366 x 768 with Layers and the Inspector open, the button is not seen without scrolling the strip.

**5. The tests.** The builder saw 27 of 27 changes red by name (`state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-build-worker-report.md`). Two places that this form names have no test, as the reviewer's build gate says in its E2.

**6. Carried on,** each as a line on the plan: a page test with two notices at once; the same Colour by applied again, which records no step; the button that can be out of sight, as a limitation; the 404 that the suite's console shows in each run, not traced; the architect's F4 to F7.

**7. For the human's sight:** the line, the button and the line at an export are placeholders; whether the new line should stand in place of their sentence; the button's place; that the map's picture shifts when the line goes.

**8. Checks.** At the head 20 of 20 rows ended with success; the head of each was read from the job itself on 2027-01-01. The shell's type check, build, vitest and cargo test: 164682720139 and 164682706208. The workspace's tests on Windows: 164682720113 and 164682706180; on Ubuntu: 164682720356 and 164682706481; on macOS: 164682720376 and 164682706628. The installer's build: 164682720517 and 164682706007. Formatting: 164682720049 and 164682705825. The records' checks: 164682719924 and 164682705847. The boundary of the platform code: 164682720130 and 164682705540. Ported notices: 164682719957 and 164682705294. Every commit is signed off: 164682720332. No profile path in the range: 164682719966.

**9. The holds of this piece,** the build's and the runs', all on 2027-01-01: nine. The builder's: 05:37:49Z to 05:48:04Z, 05:52:41Z to 05:53:25Z, 05:53:33Z to 05:59:43Z, 06:24:20Z to 06:53:21Z, 07:12:06Z to 07:29:46Z. The testers': 07:34:58Z to 07:54:20Z, 08:02:11Z to 08:21:59Z, 18:34:08Z to 18:51:33Z, 19:03:24Z to 19:08:25Z. None stood beside another of this project. In the fourth, drive D: fell under its floor after the engine's test build: what was built there was not used and was built again in the fifth. At every other reading the floor held.

**10. Not shown.** The file picker, a release build, another machine, the app on macOS or Linux, Part AU by a person (owed on Windows and macOS), a re-link or a project's Recover while main's question stands (read, not run).

docs/09: changes, by the dated note that the human approved with ADV-2027-01-01-04, word for word. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.
