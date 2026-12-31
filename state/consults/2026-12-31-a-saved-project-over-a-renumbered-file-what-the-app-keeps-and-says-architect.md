DESIGN PAGE: a saved project over a renumbered file — ways compared 5, recommended b; stored anew nothing; lines on the screen 2; pieces 2, about 26 files and 900 lines; ADR change ADR-036, one appended amendment; protocol literal unchanged; before the neighbours the second only; posture (a) changes nothing (b) changes nothing (c) changes nothing; questions for the advisor 2

REPORT PATH: state/consults/2026-12-31-a-saved-project-over-a-renumbered-file-what-the-app-keeps-and-says-architect.md

Read at d402c87577dbadb3e0c2bc3058e9fdb30b26ccb6. Nothing was run for this page.

## The recommendation

**A save stops overwriting the trace.** After a reopen over a changed file, a save writes back the file facts the project already held. It does so until the user says that the filter and colours are meant for this file. A line says so at each open until then.

No new member is needed. The project file's `observed` keeps its shape and is not refreshed too early. Today `Projects::save` refreshes it at every save (`kernel/src/project/mod.rs:352`).

**The answer needs no new command.** The press records the filter in force and the Colour by again, through `record_step`. Each step already carries the facts of the file it was made on (`kernel/src/session_history.rs:316`). So the history says truly that the user set them over this file.

## 1. What can be known

| Way | Catches | Misses | Cost |
|---|---|---|---|
| (a) only say more at the reopen | M1, M2, M3, M5 at the first open | all of them after one save | none |
| **(b) the trace survives a save** | the same, at every open until answered; M5 with piece 2 | an edition with no compared fact changed | none: facts already held |
| (c) how many named ids were found, or features per value | M2 | M1, M3: each key still finds one feature | the named columns, whole, at save and open; the filter's text must be taken apart |
| (d) fingerprint of the key column | M2 | M1, M3: both editions hold the same set of keys. A fingerprint by row order also changes on a mere re-sort | the key column, whole, at save and open |
| (e) mine: count and bounding box of what each stored key finds | M1, M2, M3 | keys swapped between features with one box | the named columns and the boxes, whole, at save and open; puts places from the data into the project |

- M4 stores nothing that names a feature, so no way has a filter or colour to speak of. With a filter on `id` it is M1.
- None reads every column. (c), (d) and (e) read whole columns.
- A reopen already reads one column whole: the declared one, or the file's own `id` (`engine/src/dataset.rs:2414`). It takes counts, minimum and maximum, which are equal in E1 and E2. It never reads `code` of M3.

## 2. The false alarm

- **(a) and (b)** warn at every change of a compared fact while a filter or Colour by is saved. A file only copied or touched counts. They cannot tell a renumbered file from an honest update, and the line must say so.
- The time stamp cannot be left out: in M1, M3, M4a and M5 it was the only difference.
- **(c) and (d)** also warn at honest updates that add or remove features. **(e)** warns when a boundary is corrected, and at nearly every update for a filter such as `zone = 'civic'`.
- A warning that is always there teaches people not to read it. So (b) is silent with no filter in force and no Colour by, and one press and a save end it. (a) has no end to offer.
- **A weak point:** if two computers share a project and their copies of the data carry different time stamps, each save by one asks the other again. The general sentence has this fault today, before any save.

## 3. The worst part

I agree. At the first open the user is at least told that the data differs. After a save, another feature stands under "Applied: id = 8" and nothing says so, to this user or to anyone who opens the project later. (a) does not end that. (e) is the only way that sees the fault itself, but it costs reads at every save. It is the next step only if (b) proves to be ignored.

## 4. What the user would meet

**At the reopen.** One line, L1, in the strip and in Problems. It means:
- the filter and colours of this project were saved over an earlier version of the file, and these facts differ;
- the app cannot tell whether numbers or codes were given out anew;
- check them on the map.

One button beside it means "use these with this file". The filter and colours are applied as saved.

**What ends L1:** the button; or the user changing or clearing both the filter and Colour by; or the next open. A zoom, an opacity or a save does not end it.

**At a save, not answered.** The save goes through and keeps the earlier facts. The save's own line takes the strip, and L1 stays in Problems, by the present order of notices.

**At the next open.** Not answered: L1 again. Answered and saved: nothing. Answered but not saved: L1 again.

**At a Recover** (piece 2). The line R-S4 as today, with L1 beside it. The first save then keeps the earlier facts too.

**In Export.** There is one export. It does not use the filter, but it sends the colours. While the colours are unanswered, a second line, L2, stands in the panel: these colours were saved over an earlier version of the file. It refuses nothing.

**What the app does not do.** It never changes, drops or switches off a filter, a card or a colour. It never says that a key was renumbered.

**Whose sentences.**
- By the head comment of `reopenNotices.ts`, the general sentence (S10) and its two parts are the human's words, and so are the lines for a lost Colour by and an unreadable style. The re-link sentence (S12) is an advisor's draft the human approved. None is changed.
- S10 has a problem under (b). At the open after an unanswered save it says that the data differs from what was recorded "when it was saved", though the file has not changed since that save. So L1 should stand in S10's place, with S10's parts, wherever L1 stands. Elsewhere S10 stays. S12 stays, with L1 below it. See question 2.

## 5. Where it is held

- **The project file,** in `observed`. It travels with the project. A file of this computer alone would not reach a colleague and would need its own format.
- **In memory,** on the recorder's `Open`: the earlier facts, and whether filter and colours are each unanswered. `reopened` sets it. A recorded `filter.apply` or `fillColor` step ends its part. A refused step does not, so a failure asks again.
- **The save** keeps the earlier facts only if an unanswered part is still in the workspace it writes. Locators and admission claims are written as today.
- **An older version** reads such a project, shows S10, and drops the trace at its next save, as today.
- **This version on an older project:** nothing is missing. A trace lost before cannot come back.
- **ADR-036 needs an amendment.** Section 5 calls `observed` the observation "of the open that the reference was bound to". The amendment says when a save writes back the earlier one. No version step.
- **The literal** stays `skp/0.23`: no member, command or word changes. `SKP-V0.md` gains a sentence in 11.3 and a dated note.

**Two points for the form**
- While the filter is marked as not applied (item 95), the button must not send it: the step would be refused under a notice that begins "Filter applied."
- If only one of the two was answered, the next open names both again. L1 must say "at least one".

## 6. Neighbours and size

- **First neighbour (the saved filter): it goes first.** Both pieces change `Open`, `reopened` and `Projects::save`'s surroundings. The mark is not disturbed: the answer's step holds the same filter, so the save matches it.
- **Second neighbour (lost before a save): it goes after piece 1.** A record's header is built from the open file (`kernel/src/session_history.rs:321`). With the earlier facts on `Open`, the header can carry them, and Recover's present comparison then finds the difference. Its form still names both comparisons and tests the second, as ruled.

| Piece | Holds | Size, roughly |
|---|---|---|
| 1 | kept facts, L1 and its button, L2, the amendment, item 132's new words | 20 files, 700 lines, over half of them tests |
| 2 | the header's facts, L1 after Recover, the first save after it | 6 files, 200 lines, inside the second neighbour's form |

Piece 1 cannot be cut into kernel and shell. Kept facts with no way to answer would warn for ever.

## 7. The human's three rules

- "An operation says which records it will use, and how many when that is known, beside its button." The button reads no feature. L1 names what it confirms: the filter and the colours. It claims no count, since none is known. L2 adds to what Export says and removes nothing.
- "Scrolling never changes a control that is not open." No control reacts to scrolling.
- "Opening a tool never moves the map." No tool opens. The press sends no map request and leaves the camera.

## 8. Posture

- (a) docs/09: changes nothing.
- (b) ADR-019 and ADR-020: changes nothing.
- (c) What the page may call: changes nothing.

By docs/01, principle 4, a script answers as the button does, through `record_step`. By ADR-006 the answer is a workspace mutation.

## 9. What would show it wrong

1. **The trace does not survive.** Run M1a again: open over E2, Save, open: L1 must stand. Press, Save, open: nothing. This is the smallest run.
2. **People press without looking.** One operator walk with two projects, one over an honest update and one over E2, without saying which. If both are pressed alike, (b) fails and (e) is due.
3. **The time stamp alone makes it routine.** One project in a synced folder, saved in turn on two computers. Not settled here.
4. **An edition that keeps the old time stamp and footer.** By the code nothing is said. Not run. If such editions are ordinary, only a way that reads columns helps.

## 10. Left out on purpose

- Saying which id is gone (M2): it needs the filter's text taken apart.
- A card that is off: L1 does not stand for it alone. Item 132 keeps saying so.
- Ids in the Feature tab after a renumbering (M4): nothing saved names them.
- The trace of a changed admission claim: it still goes at a save.
- A mark at the filter card or in the legend: wait for run 2 of section 9.
- Refusing or delaying a save.
- A replacement while the project is open: the session ends, as today.
- The saved zoom drawn at another scale, seen in the runs: another matter.
- Other programs' behaviour: not checked, so not named.

## Questions for the advisor

1. **The order.** ADV-2026-12-31-07 item 2 says: "The renumbering question is settled inside that form, not before it." I recommend piece 1 before that form and piece 2 inside it, because the form needs the facts piece 1 keeps. Do you change the order?
2. **The human's sentence S10.** May L1 stand in its place wherever L1 stands, with S10's words unchanged everywhere else? I recommend yes. If not, S10 also stands at an open after an unanswered save, where it can be read as saying that the file changed since that save.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
