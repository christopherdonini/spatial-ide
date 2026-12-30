A SECOND RECOVER, design and form draft 1 at cb4e8621a, architect: the last copy goes at the app's normal end, in `StepRecorder::end_session`; ways compared 4; recommended a question inside the pressed entry before a second Recover; persistence changes no; questions 4, for the human 0; ceiling 450 lines in 7 files.

REPORT PATH: state/drafts/2026-12-30-a-second-recover-keeps-the-first-ones-changes-form-draft-1-architect.md

Read at cb4e8621a. Nothing was run. No file was changed.

# PART ONE: THE DESIGN

## 1. The order in which the first session's changes are lost

A is the first record, B the second.

1. **Recover A.** `adopt_new` (kernel, `recovery.rs`) opens A's data, cuts the history to its kept steps, and holds the record locked. `handleRecovered` (`App.tsx`) puts A's filter and style on the map and records no step.
2. **Recover B is pressed.** `runAdmitPath` awaits `confirmOpen`, which asks only while an export runs. Otherwise it answers yes at once.
3. **B is admitted.** `handleAdmitted` drops A's filter, its cards and Colour by. B's style steps go over A's style. **The page's copy goes here.** A style value that B did not set stays.
4. **The page sends `close_dataset` for A.** The record stays on disk, held by this run. `held_names` keeps it out of every later list, so no page call reaches it.
5. **Normal end.** `RunEvent::Exit` calls `end_session`, which removes A's two files and its folder. **The last copy goes here.** After a crash instead, both records are offered again.

## 2. The ways

| | What the user sees | Cost | What it does not cover | Modules |
|---|---|---|---|---|
| (a) A question before a Recover that would replace recovered, unsaved changes, placed below the list as `confirmOpen`'s is | One question, two choices | Small | Other opens. At 1366 x 768 a place below the list can be out of sight (the tester's boxes) | Shell page |
| (b) A's record is kept and offered again until saved or discarded | Nothing now; A again at the next start | Kernel, its tests, an ADR text | The map still changes unasked. Changes the user let go come back | Kernel, shell |
| (c) The other entries' Recover is off, with the reason | Dead buttons and a sentence | Smallest | When no save can be made (no first draw, a filter with no match, a refused save), the only way on is to close the app | Shell page |
| (d) My own: (a), asked inside the pressed entry | The question under the button just pressed | Small, a little more than (a) | Other opens | Shell page |

(b) is a persistence change. ADR-036 section 9 says that a normal end clears every history the run created. (b) would need the human's amendment.

## 3. Recommendation: (d)

**The reason that decides it:** it asks while both copies still exist, and it leaves a way on at every moment, also before a save is possible.

- **docs/01:** "Users are never told something is undoable when it isn't." (Derived rules, last bullet.) The question promises no way back. Principle 6 holds: page only, no kernel rule moved.
- **The three rules:** the question names whose changes are at stake, beside the button. Nothing is scrolled. The map does not move until the choice.
- **Documented behaviour:** undo, a normal end, what is kept and for how long all stay as they are. Nothing written to disk changes. **No persistence change.**
- KNOWN-LIMITATIONS item 76 changes: the bullet that ADV-2026-12-30-24 item 1 adds becomes untrue in part.

## 4. The other ways out, by the code

| Way out | The recovered changes today | Whose |
|---|---|---|
| Open another file | Lost as above: from the map at admission, from disk at the normal end. Item 4 says that an open clears the filter; nothing says that recovered changes go for good | Another node (question 1) |
| Open project, also over a recovered session | The same. A Recover in that project's own list comes after the loss | The same other node |
| Recover on a start's entry, after a Recover in a project's list | The project's recovered changes go the same way | **This node** |
| Closing the window | `end_session`, no question | As documented (item 43; ADR-036 section 9) |
| A reload of the page | By reading, the record stays held and is not listed again | Item 84's subject; not run |

## 5. The facts in the brief

- **The kept style value:** true (`handleRecovered`, the style it starts from).
- **No save before the first draw:** true. `currentView` is null until the first camera write, and `createProjectSaver` then sends nothing.
- **No test recovers and then saves:** true for the page's tests and `recover.mjs`. In `kernel/tests/recovery.rs` I saw a save before a Recover, and searched by pattern only.
- **A name to correct:** `endAdmittedSession` matched nothing in `App.tsx`. The names there are `endSession`, `endSessionForDataset` and `endSessionForReason`.

## 6. Questions, all for the advisor

1. **Are the other opens a node of their own?** Mine: yes, S2 until read, and next. It can use this piece's state inside `confirmOpen`.
2. **The words** of the question, its two buttons, the Console row and item 76's bullet. What each must and must not say is in the form, section 2.4.
3. **The question stands under the entry's own two buttons, and the page does not scroll to it. Taken?** Mine: yes. A scroll would move "go on" under a pointer that is still clicking.
4. **Does a save whose reply withholds the history mark count as saved?** Mine: yes. The project file holds the changes.

# PART TWO: THE FORM

**A second Recover asks before it takes recovered changes off the map. Full form, draft 1.**

Node `a-second-recover-takes-the-first-recovered-changes-off-the-map-unasked`, S2. Drafted by the architect from the custodian's brief, at main cb4e8621a. Committed before any code. Append-only once committed.

## 0. Disclosure

The lookup, byte for byte:

No prior art recorded for "recover second session". Research it before planning an implementation.

No prior art recorded for "confirm before replacing unsaved changes". Research it before planning an implementation.

No prior art recorded for "recovery offer kept session". Research it before planning an implementation.

No prior art recorded for "end session recoverable records". Research it before planning an implementation.

What informed the form: the tester's run of two and three records at 88688eb45; the reviewer's reading at the same commit; ADV-2026-12-30-11, -21 and -24.

Facts, by symbol:

- `recover` in `RecoveryOffer.tsx` runs `runAdmitPath` for the start's list, and `admitRecovered` alone for a project's list.
- `handleRecovered` has two arms: an open of its own, and a project's record on the open already on the map.
- Every admission passes `handleAdmitted`.
- Every save passes the `save` dependency given to `createProjectSaver`.
- `heightOf` reads the button's parent, and `look.css` styles `.recovery-entry > button`. So new buttons are direct children of the entry.

Hypothesis: none. No measurement, so no fixture-drive confound.

## 1. What this may and may not claim

**May:** in the start's list, a Recover that would take recovered, unsaved changes off the map asks first, and does nothing until the user goes on.

**May not:**

- that recovered changes can no longer be lost: other opens and a normal end are unchanged;
- that anything is undoable;
- any time or performance figure;
- anything on macOS or Linux beyond the unit tests that run there.

No wire change, kernel change or ADR change. ADR-006, ADR-036 section 9 and ADR-037 Amendment 1 are cited, not amended.

## 2. The change

**2.1 The state, in `App.tsx`.** One state, `recoveredUnsaved`: `{ dataset, file }` or null.

- **Set** in `handleRecovered`, in both arms, after the steps' dataset is known.
- **Ended** in `handleAdmitted`, so by every admission. `handleRecovered` sets it again after its own.
- **Ended** when `saveProject` resolves for the same dataset, `history_mark` "withheld" included.
- A cancelled picker, a refused save and a save with no view leave it. Later edits leave it.
- It goes to the start's `RecoveryOffer` as a prop. The project's list gets null.

**2.2 The question, in `RecoveryOffer.tsx`.**

- With the prop set, Recover on a start's entry makes no call. The entry's own two buttons stay where they are and are disabled. Under them come the question and two buttons, **Keep first**, then **Go on**.
- **Keep** closes the question. Nothing is sent. The entry's buttons work again.
- **Go on** closes the question and runs today's path once, `confirmOpen` included.
- One question at a time: Recover on another entry moves it there. Discard on other entries stays as today.
- The question is bound to the prop's own object. If the state ends, the question leaves, and a later state does not bring it back.
- After the question has left, the entry keeps at least the height it had with it. So no button takes the place of Keep or Go on, and no entry below moves up.
- Keyboard focus goes to Keep, without scrolling. No timer.

**2.3 The Console.** One gui-action row for each choice, `recovery.replaceRecovered`, as `dataset.openDuringExport` has. A row in `surfaceRegistry.ts`.

**2.4 The words. All are placeholders that the advisor rules, under the P6 marking.**

| Text | Placeholder | Must say | Must not say |
|---|---|---|---|
| The question | `[P6 placeholder] The changes recovered from {file} are on the map and are not saved in a project. If you go on, they are taken off the map, and the app does not offer them again after it has been closed normally.` | Whose changes; not saved; what going on does; that they are not offered again after a normal close | undo; that a save will work now; that every style value goes; that they are already gone from the disk |
| Keep | `[P6 placeholder] Keep them` | Nothing changes | that they are saved |
| Go on | `[P6 placeholder] Go on and recover the others` | It recovers this entry | "OK", "Yes" |
| Console row | `[P6 placeholder] no API equivalent exists -- answering the question asked before a Recover that would replace recovered changes is a choice made in the window; the recover that may follow has its own row.` | A window choice | that something was sent |
| Item 76, the bullet of ADV-2026-12-30-24 item 1 | The advisor's | That Recover asks; that opening a file or a project does not; what a normal close does; the kept style value | that recovered changes are safe |

`{file}` is the bounded name that the entry already holds.

**2.5 Unchanged on purpose.** The kept style value. A project's own list, which holds one record for the open on the map. `OpenDuringExportAsk`. The kernel.

**2.6 Recorded in the source comment, not covered.** A project's save already in flight when Recover is pressed in that project's list can end the state for changes it did not write. It needs both inside one request round trip.

## 3. Cases, with predicted outcomes

| # | Case | Predicted |
|---|---|---|
| C1 | Two records; Recover A, press B | The question names A's file; no second `recover_session`; A's filter and style stand |
| C2 | C1, then Keep | Nothing sent; B's record untouched; B can be pressed again |
| C3 | C1, then Go on | B's data and filter on the map. A's outline width, which B did not set, **stays** |
| C4 | C3, then save | The project file holds B's filter and A's outline width |
| C5 | Recover A, save, press B | No question. A's project file holds A's filter and style |
| C6 | Three records: after C3, press C | The question comes again, for B |
| C7 | Press B while A's recover call is in flight | Not possible: the buttons are off, as today |
| C8 | Press B while A's first data still loads | The question comes. A save at that moment sends nothing and the state stands |
| C9 | Go on, and B is refused or cancelled | A stays on the map; the state stands; B's entry has its two buttons; pressing B asks again |
| C10 | Recover A is itself refused | No state is set; the next Recover does not ask |
| C11 | Recover in a project's list, then press a start's entry | The question comes |
| C12 | Recover A, then open another file or project, then press B | The open asks nothing, as today; the state has ended; B is not asked about |
| C13 | Go on while an export runs | The export's question comes next, as today |
| C14 | Normal end after C3 | No record left, as today |

Fixture: the one `recover.mjs` already uses. Its hash is taken before and after the run.

## 4. Tests

| Test | Asserts | Mutation that turns it red | Before the change |
|---|---|---|---|
| R1 `another_recover_asks_first_and_calls_nothing` | Question with the file name; no recover call; own two buttons disabled; Keep before Go on | The prop is not looked at | red |
| R2 `keep_sends_nothing_and_gives_the_buttons_back` | No call; no question; both buttons enabled; one Console row | Keep runs the recover | red |
| R3 `go_on_recovers_once_through_the_same_path` | One recover call; `confirmOpen` called once and not before the choice; a refusal gives the buttons back | Go on only closes the question | red |
| R4 `with_nothing_unsaved_and_in_a_projects_list_nothing_is_asked` | One call at the press, in both lists | The question is asked whatever the prop is | green |
| R5 `a_question_whose_reason_ended_leaves_and_does_not_come_back` | Gone when the prop is null; still gone with a new object | The question is kept by its record alone | red |
| R6 `the_entry_keeps_the_height_it_had_with_the_question` | Least height after Keep and after the state ends, with a stand-in for the layout | The height is not kept | red |
| P1 `a_second_recover_leaves_the_first_ones_changes_until_go_on` | Through the real App: filter and style stand; after Go on, B's | `handleRecovered` does not set the state | red |
| P2 `a_save_after_a_recover_holds_its_changes_and_ends_the_question` | The save's workspace has the recovered filter and style; then no question | The save does not end the state | green |
| P3 `a_save_not_made_leaves_the_question` | A refused save, and a null view: the next Recover asks | The state ends at the press of Save | red |
| P4 `a_projects_recovered_changes_count_and_another_open_ends_them` | C11 and C12 | (i) Set only for an own open; (ii) `handleAdmitted` does not end it | red |
| P5 `a_style_value_the_second_session_did_not_set_stays_and_is_saved` | C3 and C4 by the workspace the save is given | `handleRecovered` starts from the default style | green |

R tests go in `RecoveryOffer.test.tsx`, P tests in `App.recover.test.tsx`. P2, P3 and P5 need that file's save stand-in to record its arguments and, once, to refuse; and its canvas stand-in to answer a null view. Its recover stand-in must answer two sessions.

The worker runs each red test against the unchanged product files first, and each mutation once. Both logs go in the report, with the changed lines.

## 5. Predictions, unchanged, invalidators, falsification

**Predicted:** the table of section 4, the cases of section 3, and every existing test and step of `recover.mjs` unchanged and green. A2 opens a file by the hook and recovers one entry, so no question comes in it.

**Declared unchanged:** kernel, engine, protocol and renderer; the wire; what is on disk and until when; the project file; the answered entries; the export question; the style kept across opens; every string that exists today.

**Invalidators, each stops the piece:**

- the cure needs a kernel or wire change;
- an admission is found that does not pass `handleAdmitted`;
- a save is found that does not pass the saver's `save`.

**Falsification:** in the real app, a second Recover replaces recovered, unsaved changes without the question; or the question comes after they were saved.

## 6. The run in the real app

By `frontends/shell/e2e/recover.mjs`, twice, both runs whole. Every line is an assertion, none a measurement. The two new steps each end their own app.

**B1, three records.** Made by the suite: one with a filter and an outline width, two with another filter alone. The list's order is the folder names' order, so the step finds its entry by its folder. Window 1366 x 768, Layers at 200 px.

1. Recover the first; its filter and width are on the map.
2. Press the second's Recover, then click the same point again. The question stands; still one `recover_session` row.
3. Record the boxes of the question and its two buttons, and whether they are inside the window. This is a recorded fact, not a pass condition.
4. Press Keep, and click that point again. No new `recover_session` row, no `discard_recoverable` row, three folders.
5. Press again, Go on. The second's filter, **and the first's outline width still there**.
6. Press the third: the question. Keep.
7. Wait for a view, then save by `e2eSaveProjectToFolder`. `project.spatial` holds the second's filter and the first's width.
8. Press the third: no question; it is recovered.

**B2, two records.** Recover the first, save, press the second: no question. The first's `project.spatial` holds its filter and its style.

Mutation for B1: the prop is not passed; step 2 fails at the missing question.

No walkthrough row on paper. The human's sight of the words is under P6.

## 7. Files and ceilings

Insertions plus deletions.

| File | Ceiling |
|---|---|
| `frontends/shell/src/project/RecoveryOffer.tsx` | 70 |
| `frontends/shell/src/project/RecoveryOffer.test.tsx` | 110 |
| `frontends/shell/src/App.tsx` | 20 |
| `frontends/shell/src/App.recover.test.tsx` | 105 |
| `frontends/shell/e2e/recover.mjs` | 125 |
| `frontends/shell/src/console/surfaceRegistry.ts` | 10 |
| `KNOWN-LIMITATIONS.md`, item 76's one bullet and its comment | 10 |
| **In all, 7 files** | **450** |

No CSS change is foreseen, since the new buttons are direct children of the entry. If the run shows that one is needed, that is class 9.

If it must be cut: first the product files, both unit test files and item 76 (325 lines); then `recover.mjs` (125). The node closes, and a version may be cut, only after the second.

**Order with waiting work:**

- **The fifth light batch first:** it adds the bullet that this piece changes.
- **469 and 477:** by their forms they touch the map slot and the `StudioLayout` call in `App.tsx`. This piece touches `handleAdmitted`, `handleRecovered`, the saver's `save`, one state and the start's `RecoveryOffer` element. I see no shared line.
- **493:** I found no record of the parts it touches. The custodian compares them.

## 8. Block on sight

1. A call to the kernel before the choice.
2. A change under `kernel/`, `engine/`, `protocol/` or `renderer/`, or to what is on disk or for how long.
3. A question in a project's own list, or with nothing recovered and unsaved.
4. Go on before Keep, or a button that acts at the point just pressed.
5. A word that promises undo, a save that will work, or safe changes.
6. A question that covers the map, has a timer, or scrolls the page.
7. The state ended by a save that was not made.
8. A string outside the P6 marking or not ruled.
9. Item 76 left saying that Recover does not ask.
10. Way (b) or (c) in the diff.

## 9. Gates and posture

**Gates.** Both, on this form and on the build: AUTONOMY section 40 (ii), what the user is told about the state of their data. Persistence is not touched. The reviewer reads the whole diff; the architect reads section 8 item by item. A tester runs section 6. The changed line of item 76 goes through `verify-cites` before the build gates.

**Class (ADR-006).** What Recover puts on the map is a workspace mutation. The question adds no operation and claims no way back.

**docs/09.** No new permission, network access or file access. The page calls only commands it calls today: `recover_session` and `save_project`. The data plane admits a consumer by a loopback connection, a per-session token and an exact `Origin`; this piece adds no consumer and no stream. A file's name is untrusted text: it is shown bounded, as text, and never run.

**The human's three rules:**

- **"An operation says which records it will use, and how many when that is known, beside its button."** The question names the file whose changes are at stake, under the button pressed.
- **"Scrolling never changes a control that is not open."** Nothing here reads a scroll or causes one.
- **"Opening a tool never moves the map."** The question leaves the map as it is. Go on opens data, as Recover does today.

**No version is cut from main before this has merged** (ADV-2026-12-30-11 item 1; ADV-2026-12-30-21 item 1).

## 10. Amendments

None.

# WHAT I DID NOT READ

- **ADR-028, ADR-037 and ADR-038:** searched for recover, session history and project folder, not read whole. ADR-028's one match is about residency; ADR-038 had none.
- **docs/02 and docs/07:** by search only. ADR-036: section 9 and its closing notes.
- **The offer's own form (B2-1C step 3):** by search.
- **The code of pull requests 469, 477 and 493.** For 469 and 477 I searched their forms; for 493 I found no statement of its parts.
- **`App.tsx`:** the parts named here, not whole. That every admission passes `handleAdmitted` rests on the three paths I read; the worker checks it first (section 5).
- **Assumptions:** a reload keeps the record held; no CSS is needed; focus on Keep without a scroll behaves so in WebView2.
- **Pinned hashes:** none are given. I could not compute any, so every reference is by symbol or section.

No call was refused.
