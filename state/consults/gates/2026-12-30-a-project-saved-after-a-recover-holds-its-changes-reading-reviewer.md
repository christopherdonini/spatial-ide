READING at 88688eb45, reviewer: a project saved after the first Recover holds the recovered filter with a condition and style with a condition; the bullet's last sentence stands with words; untrue clauses in the source sentence 2; in the two bullets 2.

(Both bullet clauses are in bullet 11; its last sentence is counted apart. All from the code. Nothing was run.)

**QUESTION 1**

The way to the file, with what could lose or replace the value:
1. `handleRecovered` (App.tsx): dispatches `filter.apply` and `styleTransitions`. The view's filter becomes one card, by `applyViewTransition`. Style values the session did not set stay as an earlier open left them; `admit` in workspaceState.ts drops only Colour by.
2. `handleSaveProject`: reads filter, clauses and style from the view, and `currentView()` from the canvas. It does not read the not-applied mark.
3. `createProjectSaver.save`: **with no view it sends nothing and says "The project was not saved."** A cancelled picker saves nothing and says nothing.
4. `toStyleDocument`: writes all style properties, Colour by included.
5. Kernel `save_project`, `workspace_of`, `Projects::save`, `write_project`: the filter must equal its enabled clauses combined, and one card always does. The filter is not run. A refused save is shown with the kernel's message.

The condition: `currentView` is null until the canvas's first camera write. For a start's entry that is the fit to the first data drawn. The canvas is new for each dataset.

Cases:
- **Session with no project:** saved once its data is drawn; the save asks for a folder.
- **Session of a saved project:** offered when that project is opened. Saved to that project's own folder with no picker. The reopen has normally written the saved view, so a view exists.
- **Filter marked "not applied to the map", start's entry:** the refused first look draws nothing, so the save is not made and says so. By the code, a drag or zoom of the empty map writes a camera; a save then holds the filter and style, with that view. **Project's entry:** saved, though the mark shows.
- **Style alone, filter alone, both:** same way, all saved. A filter that matches no row draws nothing, so it meets the same condition.
- **History damaged in its middle:** `read_kept_intents` takes the steps before the damage. Those are recovered and saved. The notice says only that the project was saved, so nothing lost is called saved.
- **Save while the query runs:** before the first data is drawn, not saved and said so; after it, saved whole. On a large file this is more than one round trip, so ordinary use reaches it.

The last sentence is true with a condition.
```
OLD: To keep them, save a project before recovering another entry.
NEW: To keep them, save a project once the first session's data is on the map, before recovering another entry.
```
Clause check: data drawn means a camera is written (`fitToExtent`), so `currentView` answers and filter and style are sent.

**Recover on the second entry leaves the saved file as it is.** `adopt_new` opens a new dataset and writes only its own record; no save is sent. The second dataset's first save asks for a folder, and one that holds a project is refused.

Tests of the parts:
- `recover_applies_the_steps_and_records_none`
- `a_recovery_that_opens_its_own_data_shows_a_refused_first_look_as_not_applied`
- "with no view from the canvas a save sends nothing and shows the not-saved notice"
- `a_saved_project_reads_back_in_the_line_oriented_form_from_a_real_open`

My search found no test that recovers and then saves.

**QUESTION 2**

- `recover` in RecoveryOffer: true.
- "admits the second session's data as any open": true (`handleAdmitted`).
- **"with no question before it": untrue while an export runs.** `recover` passes `confirmOpen` to `runAdmitPath`, which then asks about the export. Nothing asks about the changes on the map.
- `StepRecorder::end_session` "as for bullet 10": true. It takes all of this run's records on the exit event, with no question, as item 76's comment says.
- **"an answered entry keeps its height": true only until the last entry with a button is answered.** Then all entries leave (`the_answered_lines_leave_with_the_last_entry_that_has_a_button`). Until then it is a minimum height.
- "nothing holds what stands above the list": true.

```
OLD: (admits the second session's data as any open, with no question before it)
NEW: (admits the second session's data as any open, with no question about the changes on the map, only confirmOpen's about a running export; keeps the style values the second session did not set, Colour by excepted)
OLD: (an answered entry keeps its height, and nothing holds what stands above the list)
NEW: (an answered entry keeps at least its height until the last entry with a button is answered, then all leave; nothing holds what stands above the list)
```
The tester's report it names is not on origin/main as I have it; it must land with or before the sentence.

**QUESTION 3**

Bullet 11:
- "puts that session's data and changes on the map": shown by code and tester.
- **"in place of the first one's" and "are then no longer on the map": untrue for a style value the first session set and the second did not.** `handleRecovered` starts from the style on the map and drops only Colour by. Example: the first set the outline width, the second only a filter; the width stays, and a project saved then holds it. The tester's records all held a filter and a fill, so this was not met. Item 4 already says style is kept across opens.
- **"asks nothing": untrue while an export runs**, as above.
- "once the app has been closed they are not offered again": shown, for a normal close.

```
OLD: in place of the first one's and asks nothing. The changes that the first Recover brought back are then no longer on the map, and once the app has been closed they are not offered again.
NEW: in place of the first one's, and does not ask about them. The changes that the first Recover brought back are then no longer on the map, except a style value that the second session did not set, which stays unless it is Colour by. Once the app has been closed, the first session's changes are not offered again.
```
Clause check: `confirmOpen`; `current` in `handleRecovered`; `admit`; `end_session`.

Bullet 12: no untrue clause.
- The figures agree with the tester's report: Recover of the second entry under the pointer after "Do not open", nearest Discard 3.5 px, 1366 x 768.
- The first was seen with the Layers panel at 260 px, not at 200 px. Optional: add "with the Layers panel 260 px wide".
- "in another recovery list above it" rests on the code. In the four measured presses of that kind the pointer met no control; the bullet says "can", so it stands.

The ten older bullets: none is untrue beside these two. Bullets 3 and 10 agree with them.

**Not checked**
- Nothing was run: the save on an empty map after a drag, the kept style value and the export question are read from code.
- Whether a project's saved view is set aside for another CRS, beyond noting that the first data drawn then gives the view.
- A save still in flight when the second Recover is pressed.
- macOS and Linux.

The worktree is unchanged; the floor held at start and end.

REPORT PATH: state/consults/gates/2026-12-30-a-project-saved-after-a-recover-holds-its-changes-reading-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
