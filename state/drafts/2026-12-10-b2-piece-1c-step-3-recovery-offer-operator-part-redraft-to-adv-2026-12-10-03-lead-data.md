OPERATOR PART REDRAFT: PART AI, 8 ROWS; OPEN: Q-1 AI7 as ruled cannot show that the project's own style does not come back, Q-2 two kept sentences the added rows make untrue, Q-3 what `npm run tauri dev` does after the kill is not observed, Q-4 R-S9's words do not fit every refusal that shows them

Read at 5c1ad536 (the branch, D:/wt/read-p2bg), with ADV-2026-12-10-03 and my first draft from D:/wt-data/recov-part-1210/ref/. Reading only: nothing was built or run, and no file was written, so there is no sha256 to give. No outcome below has been observed.

---

## 1. The Part

````text
## Part AI — after a crash the app offers your changes back: Recover, Discard, a saved project, data that was moved, and a project with nothing unsaved (b2-piece-1c-step-3-recovery-offer)

This Part is the Operator gate of `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md` §9, run only on a build with that piece merged, with a blank result log. Its rows are OP-R1 to OP-R5, and OP6, which moved here from `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` §9. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). Every sentence in it is a draft for the human's sight (P6) and none is the human's wording. This Part is run on Windows. **If anything deviates:** stop, record the exact step, and report it, as in every earlier Part.

**Before AI1:** read the form's §10, the last amendment first, and record its number in the log. Then have ready:

- **The data:** a copy of `filter-zoned.parquet`, with the same name, in an empty folder that you make (the data folder). The fixture is in Part E's table; regenerate it with `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored --nocapture`. Every row opens this copy.
- **Three more empty folders,** outside the data folder: one for AI3's project, one for AI5's project, and one to move the copy into in AI4.
- **An empty folder for what the app keeps,** so that your own sessions and projects are not touched. Close every copy of the app. Open a PowerShell terminal in `frontends\shell` (the start terminal) and type these two lines in it:
  - `New-Item -ItemType Directory C:\dev\spatial-ide\target\part-ai-store`. Type it once, before AI1. If it says that the folder already exists, use another name, in this line and the next.
  - `$env:LOCALAPPDATA = 'C:\dev\spatial-ide\target\part-ai-store'`. It holds only in that terminal. If you ever need a new start terminal, type this line again there, with the same folder.

**To start the app,** wherever a row says to start it, or to start it again: type `npm run tauri dev` in the start terminal, and start it in no other way. Every row and every start uses the same folder, because a later start must find what the crash left there. If the very first start of AI1 already shows an offer, the app is not using the empty folder: stop and type the second line again. After AI7, close the start terminal; you can then delete the folder.

**To end the app as a crash,** where a row says so: in a second PowerShell terminal, type `taskkill /F /T /IM spatial-ide-shell.exe`. It ends every running copy of the app, so have only the one under test open. Do not close the window first: a normal close removes the changes these rows look for. **To close the app normally,** use the window's own close button. If a row expects an offer and none shows, record how you ended the app. **Each time the app has ended,** look at the start terminal before you start the app again. An error line there after a crash is no deviation. If the terminal is not back at its prompt, click in it and press Ctrl+C until it is.

**To change the fill colour,** where a row says so: in the Inspector's Style tab, open **▸ Style** if it is closed, pick a **Fill colour** you can tell from the one shown, and close the picker.

In the strings below, `{file}` stands for the data file's name and `{time}` for a date and a time.

| # | Step | Expected outcome |
|---|---|---|
| AI1 | OP-R1. Start the app, click **Open GeoParquet…** and select the copy. In the Inspector's Filter section (Layer tab), type `"zone" = 'residential'` into the input and click Apply. Press Ctrl+K, type `/filter "zone" IS NOT NULL` and press Enter, so that the Filter section holds two cards. Change the fill colour. Zoom in on one corner of the map. End the app as a crash and start it again. Read the Layers region, then click `[P6 placeholder] Recover`. When you have looked at the result, close the app normally. | At the start no dataset is open, and the Layers region shows the heading `[P6 placeholder] Unsaved changes from a session that did not close normally`. Under it is one entry, `[P6 placeholder] {file}, last change {time}`, where the file is `filter-zoned.parquet` and the time is that of your last change, with the buttons `[P6 placeholder] Recover` and `[P6 placeholder] Discard`. After Recover the data opens; a button `[P6 placeholder] Cancel` may show while it does. The map shows the filtered data in the colour you picked. The Filter section reads `Applied: ("zone" = 'residential') AND ("zone" IS NOT NULL)` and holds one card with that whole text, not the two you made. The map is not zoomed in on the corner you left: the view is not restored. The heading and the entry are gone. **Felt:** did you know what the offer was about and what Recover would do; was anything missing that you expected back? **Strings for sight (P6):** the heading, the entry and the buttons. |
| AI2 | OP-R2. Start the app, open the copy, type `"zone" = 'residential'` into the Filter input and click Apply. End the app as a crash and start it again. Click `[P6 placeholder] Discard`. Then close the app normally and start it once more. | After the crash the offer shows as in AI1. After Discard the heading and the entry are gone, and no dataset opens. At the next start the Layers region shows no offer. **Felt:** was it clear that Discard removes the changes for good? |
| AI3 | OP-R3. **(a)** Start the app, open the copy, apply `"zone" = 'residential'`, click Save project in the Layers region and choose AI3's empty folder. In the same run, change the fill colour and do not save again. End the app as a crash. **(b)** Start the app and read the Layers region. Click **Open project…** and choose that folder. Read the Layers region, and click nothing in the offer. **(c)** Change the fill colour to a third colour, then click `[P6 placeholder] Recover`. **(d)** Do not save. Close the app normally, start it, and open the project again. Click `[P6 placeholder] Recover` before you change anything. When you have looked at the result, close the app normally. | **(b)** The start shows no offer. After the open, the map shows the project as you saved it, with the filter and the colour from before your last change. The Layers region shows `[P6 placeholder] This project has changes that were not saved before an earlier session of the app ended, last at {time}.` with `[P6 placeholder] Recover` and `[P6 placeholder] Discard`, and no heading. **(c)** Recover is refused: a block shows the code `skp.recoverable_record_not_for_this_open` and, as its last line, `[P6 placeholder] These changes can be recovered only right after the project is opened, before any change is made, and only when they were recorded for the data this project now opens. If Recover is refused again right after an open, they can only be discarded.` The third colour stays on the map, and the offer stays. **(d)** The start shows no offer. The project opens as you saved it, and the same offer shows again. After Recover the map has the colour you picked in (a) after the save, the filter still reads `Applied: "zone" = 'residential'`, and the offer is gone. Record whether the map moved. **Felt:** was it clear that the offer is about this project; after the refusal, did you know what to do next? **Strings for sight (P6):** the project's line, and the last line of the refusal. |
| AI4 | OP-R4. Start the app, open the copy with **Open GeoParquet…**, change the fill colour, and do not save a project. End the app as a crash. In File Explorer, move the copy out of the data folder into the empty folder you made for this row. Start the app and read the Layers region. Click `[P6 placeholder] Discard`. Then close the app and move the copy back. | The heading of AI1 shows. Under it is one entry, `[P6 placeholder] {file} cannot be found or read, so these changes cannot be recovered. Discard removes them from this computer.`, where the file is `filter-zoned.parquet`. Its only button is `[P6 placeholder] Discard`: there is no Recover, and nothing offers to choose the file where it is now. After Discard the heading and the entry are gone. **Felt:** did you know why these changes cannot be recovered? **Strings for sight (P6):** the entry. |
| AI5 | OP-R5. Start the app, open the copy and apply no filter. Change the fill colour, click Save project and choose AI5's empty folder. Make no other change. End the app as a crash. Start the app, click **Open project…** and choose that folder. Read the Layers region. Then change the fill colour once and click Save project. Read the strip above the map. When you are done, close the app normally. | The first save shows `The project was saved.` After the crash, neither the start nor the project's open shows an offer, and the project opens in the colour you saved. The second save opens no folder picker. The strip shows `The project was saved.` and no button reading `1 more in Problems`. If that button shows, click it and record the lines that Problems lists: `The session history holds no saved-here mark for this save.` is not expected after either save. **Felt:** was it right that nothing was asked? |
| AI6 | OP6. Start the app, open the copy, type `"zone" = 'residential'` into the Filter input and click Apply. End the app as a crash and start it again. Read the offer and click nothing in it. Close the app normally and start it once more. Read the Layers region. Then click `[P6 placeholder] Discard`, so that nothing is left for a later start, and close the app normally. | After the crash the app starts as usual with no dataset open, and the Layers region shows the offer: the heading and the one entry of AI1, with `[P6 placeholder] Recover` and `[P6 placeholder] Discard`. At the start after the normal close, the same heading and the same entry show again, with the same time. After Discard the offer is gone. **Felt:** did you notice the offer without looking for it; does it say enough for you to choose; was it right that it was still there after you closed the app without answering? |
| AI7 | Not one of the form's rows: it was added by ADV-2026-12-10-03 item 15. Start the app, click **Open project…** and choose AI5's folder. Change the fill colour and do not save. End the app as a crash, start it again and read the Layers region. Click `[P6 placeholder] Recover` and look at the map. Click Save project, and cancel the folder picker if one opens. Close the app normally. Start it once more and read the Layers region. Open the project in AI5's folder, look at the map, and close the app normally. | The project opens in the colour you saved last in AI5, with no offer. After the crash, the offer shows at the start, before any project is opened: the heading of AI1 and one entry, `[P6 placeholder] {file}, last change {time}`, with `[P6 placeholder] Recover` and `[P6 placeholder] Discard`. The file is `filter-zoned.parquet`: the entry names the data file, not the project. After Recover the data file is open and has the colour you picked in this row. It is not open as the project: Save project asks for a folder, as it does for data that was never saved. The last start shows no offer. The project opens with no offer, in the colour you saved last in AI5: the project file was not changed. **Felt:** did you know that the offer was about the changes you made in the project; did you expect Recover to open the project? |
| AI8 | P6 sight of the strings that no row shows. They need changed data, many kept sessions, a second copy of the app, or changes that cannot be read, which this Part does not provoke, so read them where they are written. In `frontends/shell/src/project/RecoveryOffer.tsx`: R-S4 (`CHANGED_TEXT`), `[P6 placeholder] {file} has changed since then: {components}.`, shows in the strip above the map after a Recover at a start, when the data file differs from what it was when the changes were made; `{components}` stands for the words for what differs, such as `size`. R-S7 (`MORE_TEXT`), `[P6 placeholder] More unsaved sessions are kept than are shown here.`, shows under the offer at a start, when some kept sessions are not listed. R-S11 (`UNREADABLE_TEXT`), `[P6 placeholder] These unsaved changes cannot be read. Discard removes them from this computer.`, shows as an entry with Discard only, when what was kept cannot be read. R-S12 (`LATER_VERSION_TEXT`), `[P6 placeholder] These unsaved changes were made by a later version of the app, which this version cannot recover. Discard removes them from this computer.`, shows as an entry with Discard only, when a later version of the app kept the changes. In `refusalGuidance`, in `frontends/shell/src/admission/formatRefusal.ts`: R-S8 (the code `skp.recoverable_record_locked`), `[P6 placeholder] These changes are in use in another window of the app.`, shows as the last line of the refusal, when you click Recover or Discard and another running copy of the app holds the changes. R-S9 (the codes `skp.recoverable_record_unknown` and `skp.recoverable_record_refused`), `[P6 placeholder] These changes can no longer be read.`, shows as the last line of the refusal, when you click Recover or Discard and the changes are gone, or cannot be read or removed. | For each string, the log records either the wording you want in its place, or "keep". None of them is the human's wording. |

## Result log

Fill in after running the rows above (the b2-piece-1c-step-3-recovery-offer Part AI).

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AI1 (the heading and the entry; the filter, the one card and the colour after Recover; where the map was; felt):**
- **AI2 (the offer gone after Discard; the next start; felt):**
- **AI3 (the start; the project's line; the refusal's code and last line; the offer at the second open; what Recover brought back; whether the map moved; felt):**
- **AI4 (the entry; which buttons showed; felt):**
- **AI5 (whether anything was offered; the lines after each save; felt):**
- **AI6 (the offer after the crash; whether the same offer was there after the normal close; felt):**
- **AI7 (the entry at the start; what Recover opened, and its colour; whether Save project asked for a folder; the project's colour at the last open; felt):**
- **AI8 (R-S4, R-S7, R-S8, R-S9, R-S11, R-S12, for each: the wording you want in its place, or "keep"):**
- **Strings (for each one named for sight: the wording you want in its place, or "keep"):**
````

---

## 2. The changed places

1. **Before AI1, third bullet** (item 13). `An empty session store`, with the renaming of `sessions`, is replaced by the empty folder and its two lines.
2. **A new paragraph, `To start the app`** (item 13). It gives the third line, `npm run tauri dev`. It says that every row and every start uses the same folder, and what to do with the folder at the end.
3. **`To end the app as a crash`** (item 12). The ruling's command replaces Task Manager, and the paragraph says that the command ends every running copy. The words on closing normally, and the sentence after them, are kept. The sentences from `Each time the app has ended` are new.
4. **AI6** (item 14), step and outcome.
5. **AI7** (item 15), new.
6. **AI8** (item 16), new.
7. **The log:**
   - The `Before AI1 (whether a sessions folder…)` line is gone (item 13).
   - AI6's line is changed (item 14).
   - AI7's and AI8's lines are added (items 15 and 16).
   - The `Strings` line stays. It serves the strings named for sight in AI1, AI3 and AI4, and AI8's line takes the other six.

**Not changed:** the heading, the opening paragraph, the data, the three folders, the fill colour, the note on `{file}` and `{time}`, AI1 to AI5 and their log lines.

**Folders:** the list needs no other folder for the added rows. AI7 uses AI5's, and AI8 uses none.

**The kept rows against this start:** AI1 to AI5 each say only to start the app, and the new `To start the app` paragraph covers every such place. Nothing in them depends on another way of starting.

---

## 3. The strings that are new in this draft

Each is verbatim from the code at 5c1ad536. Files are under `frontends/shell/src/`.

| String | Symbol | File | Row |
|---|---|---|---|
| `[P6 placeholder] {file} has changed since then: {components}.` | R-S4, `CHANGED_TEXT` | `project/RecoveryOffer.tsx` | AI8 |
| `[P6 placeholder] More unsaved sessions are kept than are shown here.` | R-S7, `MORE_TEXT` | same | AI8 |
| `[P6 placeholder] These unsaved changes cannot be read. Discard removes them from this computer.` | R-S11, `UNREADABLE_TEXT` | same | AI8 |
| `[P6 placeholder] These unsaved changes were made by a later version of the app, which this version cannot recover. Discard removes them from this computer.` | R-S12, `LATER_VERSION_TEXT` | same | AI8 |
| `[P6 placeholder] These changes are in use in another window of the app.` | R-S8, `refusalGuidance` for `skp.recoverable_record_locked` | `admission/formatRefusal.ts` | AI8 |
| `[P6 placeholder] These changes can no longer be read.` | R-S9, `refusalGuidance` for `skp.recoverable_record_unknown` and `skp.recoverable_record_refused` | same | AI8 |

`size` in AI8 is a wire word of the check (`check_of`, `kernel/src/recovery.rs`), shown as it is. AI6 and AI7 use only strings of the first draft's table.

---

## 4. The code and the tests

### The Before lines: the start

- **The way to start** is the walkthrough's own: its Prerequisites say to run `npm run tauri dev` from `frontends/shell`, and Parts AF and AG start the same way. Part R runs a built executable instead, but for a reason of its own: it needs two copies at once.
- **The suites start it alike:** `recover.mjs` sets `LOCALAPPDATA` to a fresh folder, and `attachOrLaunch` in `e2e/lib.mjs` spawns `npx tauri dev` with it. Its three launches share the one folder.
- **The shell is PowerShell,** as in Parts N and AF. `$env:` lines do not work in cmd.
- **The path must be absolute and not empty,** or it counts as not set (`absolute_value`, `engine/src/app_dirs.rs`). The line gives an absolute one.
- **An empty folder lists nothing:** a store that is not there lists no record (`folder_names`, `kernel/src/recovery.rs`; K-C43, step 1). `create` makes the store at the first step.
- **`target/` is in the repository's `.gitignore`.** That `New-Item` without `-Force` refuses a folder that exists is knowledge of PowerShell.

| What | Moves with `LOCALAPPDATA`? | Code or text |
|---|---|---|
| The session store, `spatial-ide\sessions` | Yes | `default_root`, `kernel/src/session_history.rs`, through `data_dir` |
| The projects' store, `spatial-ide\projects` | Yes | `projects_root`, `kernel/src/project/store.rs`, the same resolver (doc of `data_dir`, `kernel/src/permission/audit/log.rs`) |
| The publish audit log | Yes, unless `SPATIAL_IDE_AUDIT_LOG` is set | `resolve_log_path`, same file. No row publishes. The suites hold this log at the user's own place; these lines do not |
| The engine's tier cache root | Yes | `tier_cache_dir`, `engine/src/app_dirs.rs` |
| The app's session log | No. It stays in the operator's own `dev.spatialide.shell\logs` | `app_log_dir()` in `src-tauri/src/lib.rs`; `e2e/README.md`, "The store of a launched app (scratch store)", says it does not read the variable |
| The WebView2 data folder | By my knowledge of Tauri, no; no repository text I read shows it | The shell's own source holds no `localStorage`, `sessionStorage` or `indexedDB` use, so nothing of these rows lies there |

- **The projects' store is a second reason to keep one folder.** The data of AI3 and AI5 lies outside their project folders, so its place is recorded there.
- **npm may put files of its own in the folder** (its cache and logs). That is knowledge of npm.

### Ending the app

- `/T` ends the app and its children. Under `npm run tauri dev` the dev server and the command line tool are not the app's children, so the command does not end them itself.
- The dev server has a fixed port (`strictPort`, `vite.config.ts`), so a second start while the first still runs would fail. Part R says the same.
- The suites do not show this case: their `killTree` ends the tree from the process they spawned, the dev server included. See Q-3.

### AI6

| Clause | Code | Test |
|---|---|---|
| Offered after the crash | `list_recoverable` | K-C1; e2e `recover.mjs` RECOVER |
| Reading the offer removes nothing | a start's list removes nothing (`walk`, `dedupe`) | K-C43 lists the same record twice; K-C44b lists it many times in one run |
| A normal close leaves what another run left | `end_session` removes only the records in this run's state | K6, `end_session_clears_this_runs_records_only` (`kernel/tests/session_history.rs`) |
| The unanswered offer is there at the next start | the three above | **None found** that lists an offer, leaves it unanswered, ends normally and lists it again. K6 shows the record outliving a normal end, but it makes no list. The e2e harness cannot close the app normally (`e2e/README.md`, `recording`) |
| The same time | `last_at` is the last step's own time (`scan`) | K-C1 for the time; none found for two starts |
| Discard | `discard_recoverable` | K-C2; e2e DISCARD |

### AI7

**The state it starts from:**
- AI5 ends with a second save and a normal close, so its project file holds no filter and AI5's last colour, and its record is removed.
- AI6 ends with Discard.
- The session store therefore holds no record when AI7 starts.

| Clause | Code | Test |
|---|---|---|
| The project opens with no offer | `at_open` finds no folder | K-C40 |
| The change makes a record of its own | `reopened` binds the open only when this run holds the project's record | the helper `a_project_and_a_record_left_by_its_reopen` (`kernel/tests/recovery.rs`) asserts one `unsaved-` record |
| Offered at the next start | `walk`, `dedupe` | K-C47 and K-C48, at R2's first list |
| Under the data file's name | `judge` takes the last name of the data's place; `entryOf` uses `ENTRY_TEXT` at a start | S-1; none found for a record a reopen left |
| Recover opens the data file | `adopt_new` opens the record's place; `push` is given no project | K-C47 asserts only that Recover is accepted |
| Only the later change comes back | the reply holds the record's own steps; `handleRecovered` starts from `DEFAULT_STYLE_STATE` when no view is there | S-4; none found after a reopen |
| Save project asks for a folder | `handleRecovered` does not call `projectSaver.adopt`, and `handleReopened` does | T-10 for the reopen; none found after a Recover |
| A cancelled picker saves nothing | `save` returns no notice when the folder is `null` | not looked for |
| Nothing is left after the normal close | `end_session` | K-C13 |
| The project file is not changed | no save is made, and neither `adopt_new` nor `push` writes a project file | none found |

- **The Save project step is mine, not the ruling's.** Without it the operator has no sign that the data file, and not the project, is open. It can be dropped with its one sentence in the outcome.
- **The last start and open** show that the project file is unchanged and that nothing is left behind.

### AI8

| String | When, in the code | Test |
|---|---|---|
| R-S4 | `handleRecovered`, when the check names a difference. The check is `null` for a project's record, so only a Recover at a start shows it | S-6 `recover_shows_the_check_it_returns`; K-C14 |
| R-S7 | `more`: over 64 unsaved records, over 256 project records, or one withheld | S-13 `an_empty_list_with_more_shows_the_footer`; K-C23; K-C26; none found for the 65th unsaved record |
| R-S11 | `entryOf`, for the reasons `no-step` and `locations-refused`, at a start or a project's open | S-8 `a_cannot_be_offered_entry_offers_discard_only`; K-C15; K-C30 |
| R-S12 | `entryOf`, for `later-version`, at a start or a project's open | S-8; K-C15; K-C36 |
| R-S8 | Recover or Discard when another run holds the record; Recover also when another run holds its twin | K-C6; K-C37; none found that pins the text |
| R-S9 | the two codes, from `unknown` and `refused` | K-C11; K-C15; K-C21; none found that pins the text |

---

## 5. OPEN

**Q-1. AI7 as ruled cannot show one clause of item 5.**
- The clause is (verbatim) "the filter and style the project file holds do not come with them". It holds by the code.
- AI5's project holds no filter, and the fill colour is the only style value it changed. AI7 changes that same value, so the recovered colour hides what did not come back.
- **Proposal:** AI7 changes **Fill opacity** (the label in `StylePanel.tsx`) and not the colour. The data then opens with the new opacity and the app's starting colour, not the project's.
- The words would be:
  - Step, in place of `Change the fill colour and do not save.`: `In the Inspector's Style tab, move **Fill opacity** to a value you can tell from the one shown, and do not save.`
  - Outcome, in place of `After Recover the data file is open and has the colour you picked in this row.`: `After Recover the data file is open with the opacity you set in this row, and in the colour the app gives to newly opened data, not the project's colour.`
  - Outcome, the last open, in place of `in the colour you saved last in AI5`: `in the colour you saved last in AI5 and with the opacity it had then`.
  - Log, in place of `and its colour`: `its colour and its opacity`. In place of `the project's colour at the last open`: `the project's colour and opacity at the last open`.
- The filter half would still not be shown. It needs a project saved with a filter, and item 11 keeps AI5 without one.

**Q-2. Two kept sentences are made untrue by the added rows.** Item 19 keeps them, so the fence has the old words.
- **The opening paragraph.**
  - Old: `Its rows are OP-R1 to OP-R5, and OP6, which moved here from `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` §9.`
  - New: `Its rows are OP-R1 to OP-R5; OP6, which moved here from `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` §9; and two added by ADV-2026-12-10-03: AI7 (item 15) and AI8 (item 16).`
- **The data.**
  - Old: `Every row opens this copy.`
  - New: `Every row but AI8 uses this copy.`
- The heading stays true. It does not name AI7's case, but it does not say that it names every row.

**Q-3. What the start terminal does after the command is not observed.**
- By my knowledge of the Tauri command line tool, it ends itself and the dev server when the app ends, and the prompt comes back with an error line. No text or test here shows it.
- The draft is written to hold either way: look for the prompt, and press Ctrl+C if it is not there.
- The native file and folder pickers with `LOCALAPPDATA` moved are also not shown by any suite I read: `recover.mjs` and `second-open.mjs` both say that they do not prove the pickers. I know of no reason why they would fail.
- Question: should someone try one start, one kill and one restart with these lines before the human runs the Part?

**Q-4. R-S9's words do not fit every refusal that shows them.**
- `[P6 placeholder] These changes can no longer be read.` is also the last line when Discard could read the changes and could not remove a file (`discard_recoverable`, the rule that begins `the file could not be removed`).
- It also shows for a Recover that is withheld because the check against the projects' records could not be completed (`twin_check`).
- AI8's line on when it shows says `or cannot be read or removed`, so that it is true of the first case. The app's string is untouched.
- Question: do the words stay, with the human's sight in AI8 as the place to change them?

REPORT PATH: state/drafts/2026-12-10-b2-piece-1c-step-3-recovery-offer-operator-part-redraft-to-adv-2026-12-10-03-lead-data.md

No call was refused.
