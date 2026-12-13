OPERATOR PART DRAFT: PART AI, 6 ROWS; NOT BY ORDINARY USE: none; OPEN: P-1 how to end the app as a crash, P-2 the operator's own session store, P-3 OP6 and OP-R1 are the same steps, P-4 OP-R5 holds only for a project with no saved filter, P-5 a project reopened, changed and crashed before a save is offered at a start, P-6 no amendment row and no P6 row, P-7 the P6 mark in the strings, P-8 OP-R3 goes past its label to reach R-S10

Read at 5c1ad536 (the branch, D:/wt/read-p2bg) and df7b24a6 (main's records, D:/wt/read-1207e). Reading only: nothing was built or run, and no file was written, so there is no sha256 to give. Every outcome below comes from the code and the test texts, not from a run.

**Most important for the ruling: P-4 and P-5.** In both, the code does something the ruled KNOWN-LIMITATIONS words do not say.

---

## 1. The Part

````text
## Part AI — after a crash the app offers your changes back: Recover, Discard, a saved project, data that was moved, and a project with nothing unsaved (b2-piece-1c-step-3-recovery-offer)

This Part is the Operator gate of `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md` §9, run only on a build with that piece merged, with a blank result log. Its rows are OP-R1 to OP-R5, and OP6, which moved here from `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` §9. **No duration appears in any row or expected outcome** (`docs/08_Testing.md`; ADR-018). Every sentence in it is a draft for the human's sight (P6) and none is the human's wording. This Part is run on Windows. **If anything deviates:** stop, record the exact step, and report it, as in every earlier Part.

**Before AI1:** read the form's §10, the last amendment first, and record its number in the log. Then have ready:

- **The data:** a copy of `filter-zoned.parquet`, with the same name, in an empty folder that you make (the data folder). The fixture is in Part E's table; regenerate it with `cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored --nocapture`. Every row opens this copy.
- **Three more empty folders,** outside the data folder: one for AI3's project, one for AI5's project, and one to move the copy into in AI4.
- **An empty session store.** With every window of the app closed, look in File Explorer at `%LOCALAPPDATA%\spatial-ide`. If it holds a folder named `sessions`, rename it to `sessions-before`. Sessions kept from earlier runs would otherwise be listed beside the ones you make here, or in place of them. After AI6, close the app, delete the new `sessions` folder if there is one and it is empty, and rename `sessions-before` back to `sessions`. If the new folder is not empty, leave both and record it.

**To end the app as a crash,** where a row says so: open Task Manager, go to its **Details** tab, select `spatial-ide-shell.exe`, click **End task** and confirm. Do not close the window, and do not use End task on the Processes tab: either can be a normal close, and a normal close removes the changes these rows look for. **To close the app normally,** use the window's own close button. If a row expects an offer and none shows, record how you ended the app.

**To change the fill colour,** where a row says so: in the Inspector's Style tab, open **▸ Style** if it is closed, pick a **Fill colour** you can tell from the one shown, and close the picker.

In the strings below, `{file}` stands for the data file's name and `{time}` for a date and a time.

| # | Step | Expected outcome |
|---|---|---|
| AI1 | OP-R1. Start the app, click **Open GeoParquet…** and select the copy. In the Inspector's Filter section (Layer tab), type `"zone" = 'residential'` into the input and click Apply. Press Ctrl+K, type `/filter "zone" IS NOT NULL` and press Enter, so that the Filter section holds two cards. Change the fill colour. Zoom in on one corner of the map. End the app as a crash and start it again. Read the Layers region, then click `[P6 placeholder] Recover`. When you have looked at the result, close the app normally. | At the start no dataset is open, and the Layers region shows the heading `[P6 placeholder] Unsaved changes from a session that did not close normally`. Under it is one entry, `[P6 placeholder] {file}, last change {time}`, where the file is `filter-zoned.parquet` and the time is that of your last change, with the buttons `[P6 placeholder] Recover` and `[P6 placeholder] Discard`. After Recover the data opens; a button `[P6 placeholder] Cancel` may show while it does. The map shows the filtered data in the colour you picked. The Filter section reads `Applied: ("zone" = 'residential') AND ("zone" IS NOT NULL)` and holds one card with that whole text, not the two you made. The map is not zoomed in on the corner you left: the view is not restored. The heading and the entry are gone. **Felt:** did you know what the offer was about and what Recover would do; was anything missing that you expected back? **Strings for sight (P6):** the heading, the entry and the buttons. |
| AI2 | OP-R2. Start the app, open the copy, type `"zone" = 'residential'` into the Filter input and click Apply. End the app as a crash and start it again. Click `[P6 placeholder] Discard`. Then close the app normally and start it once more. | After the crash the offer shows as in AI1. After Discard the heading and the entry are gone, and no dataset opens. At the next start the Layers region shows no offer. **Felt:** was it clear that Discard removes the changes for good? |
| AI3 | OP-R3. **(a)** Start the app, open the copy, apply `"zone" = 'residential'`, click Save project in the Layers region and choose AI3's empty folder. In the same run, change the fill colour and do not save again. End the app as a crash. **(b)** Start the app and read the Layers region. Click **Open project…** and choose that folder. Read the Layers region, and click nothing in the offer. **(c)** Change the fill colour to a third colour, then click `[P6 placeholder] Recover`. **(d)** Do not save. Close the app normally, start it, and open the project again. Click `[P6 placeholder] Recover` before you change anything. When you have looked at the result, close the app normally. | **(b)** The start shows no offer. After the open, the map shows the project as you saved it, with the filter and the colour from before your last change. The Layers region shows `[P6 placeholder] This project has changes that were not saved before an earlier session of the app ended, last at {time}.` with `[P6 placeholder] Recover` and `[P6 placeholder] Discard`, and no heading. **(c)** Recover is refused: a block shows the code `skp.recoverable_record_not_for_this_open` and, as its last line, `[P6 placeholder] These changes can be recovered only right after the project is opened, before any change is made, and only when they were recorded for the data this project now opens. If Recover is refused again right after an open, they can only be discarded.` The third colour stays on the map, and the offer stays. **(d)** The start shows no offer. The project opens as you saved it, and the same offer shows again. After Recover the map has the colour you picked in (a) after the save, the filter still reads `Applied: "zone" = 'residential'`, and the offer is gone. Record whether the map moved. **Felt:** was it clear that the offer is about this project; after the refusal, did you know what to do next? **Strings for sight (P6):** the project's line, and the last line of the refusal. |
| AI4 | OP-R4. Start the app, open the copy with **Open GeoParquet…**, change the fill colour, and do not save a project. End the app as a crash. In File Explorer, move the copy out of the data folder into the empty folder you made for this row. Start the app and read the Layers region. Click `[P6 placeholder] Discard`. Then close the app and move the copy back. | The heading of AI1 shows. Under it is one entry, `[P6 placeholder] {file} cannot be found or read, so these changes cannot be recovered. Discard removes them from this computer.`, where the file is `filter-zoned.parquet`. Its only button is `[P6 placeholder] Discard`: there is no Recover, and nothing offers to choose the file where it is now. After Discard the heading and the entry are gone. **Felt:** did you know why these changes cannot be recovered? **Strings for sight (P6):** the entry. |
| AI5 | OP-R5. Start the app, open the copy and apply no filter. Change the fill colour, click Save project and choose AI5's empty folder. Make no other change. End the app as a crash. Start the app, click **Open project…** and choose that folder. Read the Layers region. Then change the fill colour once and click Save project. Read the strip above the map. When you are done, close the app normally. | The first save shows `The project was saved.` After the crash, neither the start nor the project's open shows an offer, and the project opens in the colour you saved. The second save opens no folder picker. The strip shows `The project was saved.` and no button reading `1 more in Problems`. If that button shows, click it and record the lines that Problems lists: `The session history holds no saved-here mark for this save.` is not expected after either save. **Felt:** was it right that nothing was asked? |
| AI6 | OP6. Start the app, open the copy, type `"zone" = 'residential'` into the Filter input and click Apply. End the app as a crash and start it again. Read the offer before you click anything. Then click `[P6 placeholder] Discard`, so that nothing is left for a later start, and close the app normally. | The app starts as usual with no dataset open, and the Layers region shows the offer: the heading and the one entry of AI1, with `[P6 placeholder] Recover` and `[P6 placeholder] Discard`. Nothing is opened or removed until you click. After Discard the offer is gone. **Felt:** did you notice the offer without looking for it; does it say enough for you to choose? |

## Result log

Fill in after running the rows above (the b2-piece-1c-step-3-recovery-offer Part AI).

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **Before AI1 (whether a `sessions` folder was there and was renamed; whether it was put back after AI6):**
- **AI1 (the heading and the entry; the filter, the one card and the colour after Recover; where the map was; felt):**
- **AI2 (the offer gone after Discard; the next start; felt):**
- **AI3 (the start; the project's line; the refusal's code and last line; the offer at the second open; what Recover brought back; whether the map moved; felt):**
- **AI4 (the entry; which buttons showed; felt):**
- **AI5 (whether anything was offered; the lines after each save; felt):**
- **AI6 (the offer as you found it; felt):**
- **Strings (for each one named for sight: the wording you want in its place, or "keep"):**
````

---

## 2. Table of strings

Files are under `frontends/shell/src/`. Each string is verbatim from the code at 5c1ad536.

| String | Symbol | File | Row |
|---|---|---|---|
| `[P6 placeholder] Unsaved changes from a session that did not close normally` | R-S1, `OFFER_HEADING` | `project/RecoveryOffer.tsx` | AI1, AI2, AI4, AI6 |
| `[P6 placeholder] {file}, last change {time}` | R-S2, `ENTRY_TEXT` | same | AI1, AI2, AI6 |
| `[P6 placeholder] Recover` | R-S3, `RECOVER_LABEL` | same | AI1, AI3, AI6 |
| `[P6 placeholder] Discard` | R-S3, `DISCARD_LABEL` | same | all but AI5 |
| `[P6 placeholder] Cancel` | R-S13, `CANCEL_LABEL` | same | AI1, "may show" |
| `[P6 placeholder] {file} cannot be found or read, so these changes cannot be recovered. Discard removes them from this computer.` | R-S5, `NOT_FOUND_TEXT` | same | AI4 |
| `[P6 placeholder] This project has changes that were not saved before an earlier session of the app ended, last at {time}.` | R-S6, `PROJECT_OFFER_TEXT` | same | AI3 |
| `[P6 placeholder] These changes can be recovered only right after the project is opened, before any change is made, and only when they were recorded for the data this project now opens. If Recover is refused again right after an open, they can only be discarded.` | R-S10, `refusalGuidance` for `skp.recoverable_record_not_for_this_open` | `admission/formatRefusal.ts` | AI3 (c) |
| `The project was saved.` | `SAVED_NOTICE` | `project/saveProject.ts` | AI5 |
| `The session history holds no saved-here mark for this save.` | `MARK_WITHHELD_NOTICE` | same | AI5, not expected |
| `1 more in Problems` | `moreInProblemsText(1)` | `conditions/conditionsConstants.ts` | AI5, not expected |
| `Applied: ` and the predicate | `FilterPanel` (`.filter-active`); the joined text is from `combineClauses` | `filter/FilterPanel.tsx`; `workspace/filterClauses.ts` | AI1, AI3 |
| `Save project` | `actionEntry("project.save").label` | `layout/actionRegistry.ts` | AI3, AI5 |
| `Open project…` | `OPEN_PROJECT_IDLE` | `admission/AdmissionPanel.tsx` | AI3, AI5 |
| `Open GeoParquet…` | literal in `AdmissionPanel` | same | AI1, AI4 |

- **No row shows** R-S4 (`CHANGED_TEXT`), R-S7 (`MORE_TEXT`), R-S8, R-S9, R-S11 (`UNREADABLE_TEXT`) or R-S12 (`LATER_VERSION_TEXT`). The operator does not sight them in this Part.
- **In AI3 (c) the block also shows** the kernel's message (`[P6 placeholder] `, the record's folder name, ` is not the record for this open`) and a `record` row. They come from `recoverable_record_not_for_this_open` in `protocol/skp/src/v0/error.rs`. The row asks only for the code and the last line.

---

## 3. Row by row: the code and the tests

**Common to every row**
- A record is made at the first recorded step: `StepRecorder::record_step`, `kernel/src/session_history.rs`.
- A normal close removes this run's records: `end_session`, called on `tauri::RunEvent::Exit` in `frontends/shell/src-tauri/src/lib.rs`. An end forced from outside never reaches it (that handler's own comment).
- The offer sits in the Layers region, below Save project: `App.tsx`, the `region.layers` slot.

**AI1 (OP-R1)**

| Clause | Code | Test |
|---|---|---|
| Offered at a start, with file and time | `list_recoverable`, `kernel/src/recovery.rs`; `entryOf`, `RecoveryOffer.tsx` | K-C1 `a_crashed_unsaved_record_is_listed_with_its_dataset_and_time` (`kernel/tests/recovery_crash.rs`); S-1 `the_offer_names_the_file_and_the_time`; e2e `recover.mjs` RUN-1 and RECOVER |
| Recover brings back filter and colour | `handleRecovered`, `App.tsx` | S-4 `recover_applies_the_steps_and_records_none`; e2e RECOVER |
| One card, not two | `commitFilterChange` records the combined filter; the `filter.apply` case in `workspace/viewTransitions.ts` leaves one clause | None found that recovers a filter made of two cards |
| The view is not restored | `handleRecovered` sets no view (only `handleReopened` sets `reopenViewRef`) | None found |
| The entry goes | `drop`, `RecoveryOffer.tsx` | S-7 `an_entry_leaves_the_list_once_recover_succeeds`; e2e RECOVER |
| The normal close leaves nothing | `end_session` | K-C13 `a_normal_end_after_recovery_clears_the_record` |

**AI2 (OP-R2)**

| Clause | Code | Test |
|---|---|---|
| Discard removes the entry | `discard_recoverable`; `discardEntry` | K-C2 `declining_removes_the_record`; S-2 `discard_calls_the_kernel_and_drops_the_entry`; e2e DISCARD (the folder is gone) |
| The next start offers nothing | `RecoveryOffer` returns `null` with no entries and `more` false | K-C2 lists again in the same run. The e2e makes no start after Discard, so the later start is the operator's alone |

**AI3 (OP-R3)**

| Clause | Code | Test |
|---|---|---|
| No offer at a start, offered at the open | `adopt_project` moves the record under the project at the save; `at_open`, `recovery.rs` | K-C4 `a_projects_record_is_offered_at_its_open_not_at_start`; K-C29; S-5 `a_reopen_asks_for_its_projects_record` |
| No heading | `RecoveryOffer` renders `OFFER_HEADING` only when `projectDataset` is `null` | None found for its absence |
| (c) refused, the offer stays | `bindable`; `recover` calls `drop` only for an `applied` outcome | K-C12 `recovering_into_an_open_that_has_a_step_is_refused` |
| (c) the last line is R-S10 | `RefusalBlock` renders `refusalGuidance` last | None found that pins R-S10's text |
| (d) offered again after a normal close | `end_session` removes only this run's own record | K-C12 lists the record again after the refusal, in the same run; no test makes the close and the second open |
| (d) Recover applies to the open project | `adopt_bound`; `handleRecovered` with `next` null | K-C19 `recovering_at_a_projects_open_binds_the_open_and_its_next_step_continues_that_record`; S-14 `recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none` |

- No e2e step covers a project's record.
- "Record whether the map moved": the recovered filter's query goes out through `issueQueryRef` with no `keepCamera`, so a re-fit is likely. I did not trace it to the camera, so the row asks and does not assert.

**AI4 (OP-R4)**

| Clause | Code | Test |
|---|---|---|
| Not found at a start | `entry`, `recovery.rs` (the start's arm reads `metadata`) | K-C5 `the_offer_states_found_or_not_found_data` (the file is removed, not moved) |
| Discard only, no re-link | `entryOf`'s `not-found` branch; `RecoveryOffer` has no file picker | S-3 `a_not_found_entry_offers_discard_only` |
| Discard works with the data gone | `discard_recoverable` | None found for a not-found record |

No e2e step covers this row.

**AI5 (OP-R5)**

| Clause | Code | Test |
|---|---|---|
| The first save writes the mark | `mark_saved_here`; `differs`, `kernel/src/project/mod.rs` | K-C9's setup asserts the mark |
| No offer at the open | `clearable` and `at_open` | K-C9 `a_project_record_with_nothing_after_its_saved_mark_is_cleared_at_its_open_with_no_offer` |
| The next change and save write the mark | `adopt_project` (the project's folder is free), then `mark_saved_here` | K-C9, whose workspace has no filter (see P-4) |
| No picker at the second save | `projectSaver.adopt` in `handleReopened` | T-10 in `App.reopen.test.tsx` |
| Where a withheld line would show | `handleSaveProject` raises one batch: the saved line is on top, the other is in Problems | C-A6 in `App.conditions.test.tsx` |

The row starts with a colour change because without a recorded step there is no record, and the row would prove nothing. No e2e step covers it.

**AI6 (OP6)**
- Code and tests as for AI1's first line and AI2's first line.
- "Nothing is opened or removed until you click": a start's list removes nothing. K-C10 and K-C7 assert that for records that cannot be offered and for a twin.

---

## 4. Where it lands

- File: `frontends/shell/MANUAL-WALKTHROUGH.md`, at its end. Put a blank line, then the Part, after the file's last line, which is Part AH's last log line (verbatim):

````text
- **AH8 (the number of the last amendment you read; the refusal's code; the `column` and `identity_source` rows; the line beside the refusal; whether a button or a form showed under it; whether `project.spatial` still held your three lines; felt):**
````

- The letter is AI because AH is the last Part at 5c1ad536. It is read again at the merge-in (ADV-2026-12-10-01 item 16).
- In Part AD's opening paragraph, item 15's sentence then reads: `OP6 is run in Part AI, the recovery offer's Part, and not in this one.`

---

## 5. OPEN

**P-1. How to end the app as a crash. Part AA's way does not serve as worded.**
- AA3 says only (verbatim) `End the app from Task Manager.` ADV-2026-12-07-06 item 13 finds that the row does not say how to avoid a normal close, and that it gets those words. On the branch it still has the old ones.
- The draft uses the Details tab. That End task there is a forced end, and that the Processes tab may post a normal close, is knowledge of Windows. It is also the view of `state/consults/2026-12-07-block-vi-aa3-aa4-and-v3-read-worker.md`. No code here shows it and nobody has observed it.
- The way the repository's own e2e uses is `killTree` in `frontends/shell/e2e/lib.mjs`: `taskkill` with `/T /F /PID`. If you prefer it, the sentence could be: in a terminal, run `taskkill /F /T /IM spatial-ide-shell.exe`.
- Should AA3 take the same words in this commit, or separately?

**P-2. The operator's own session store.**
- The human counted 553 folders there (ADV-2026-12-07-01 item 3). How many are `unsaved-` and how many are projects' is not known to me.
- A start examines at most 64 `unsaved-` folders, in name order (`MAX_RECOVERABLE_RECORDS`). Past 256 project records it withholds every unsaved one (`MAX_DEDUPE_RECORDS`; K-C23). On such a store AI1, AI2, AI4 and AI6 could show no entry for the session just made, with no fault in the app.
- The draft has the operator rename `sessions` aside and put it back. A missing folder lists nothing (K-C43, step 1), and `create` makes it again.
- It asks the human to move their own data by hand, so it is yours to rule. The alternative is to leave the store alone and accept that these rows may not be runnable on that machine.

**P-3. OP6 and OP-R1 are the same steps.**
- The 1c form's line is (verbatim) `OP6: crash, then the recovery offer.` ADV-2026-11-23-16 item 8 and the 1c form's Amendment 78 move it and say nothing of a difference.
- As the labels stand, AI1 goes through Recover, and AI6 stops at reading the offer and then clears it.
- If you want AI6 to show something of its own, it could close normally with the offer unanswered and start again. The offer should still be there (item 43's "until you answer, it stays"). No other row shows that. I did not draft it.

**P-4. OP-R5's "no withheld mark" holds only when the project has no saved filter, or when the next change is itself a filter change.**
- `differs` compares the filter always. Its doc says (verbatim) "a workspace with a filter that no step applied differs".
- A reopen applies the saved filter and records no step (`handleReopened`), and the open's new record starts from `Reached::default()`. So after reopening a project saved with a filter, a colour change and a save give `Withheld(WorkspaceDiffers("filter"))`, and the withheld line shows. No crash is needed for this.
- K-C9 does not see it, because its workspace has no filter. The kernel comparison is asserted, without a reopen, in `a_workspace_the_steps_do_not_reach_is_saved_and_the_mark_is_withheld` (`kernel/tests/project_save.rs`).
- AI5 therefore says "apply no filter". That keeps the row true to its label, but it also steps around this case, so I name it here.
- **The larger consequence, by reading only:** that save writes no mark. If the app then crashes, the project's record holds a step and no mark, so `clearable` is false and the next open offers it. R-S6 then says the project has changes that "were not saved", although they were. Item 70's ruled words (ADV-2026-11-23-39 item 4) have the same gap: they say changes that were not saved are offered, and they name only two causes of the withheld line.
- Question: is this a correction, a KNOWN-LIMITATIONS sentence, or a node of its own?

**P-5. A project reopened in a later run, changed, and crashed before any save in that run is offered at a start, not at the project's open.**
- A reopened open is not bound to its project until a save (`StepRecorder::reopened`), so its first step makes an `unsaved-` record. K-C47 and K-C48 rely on this: their helper `a_project_and_a_record_left_by_its_reopen` asserts the `unsaved-` record, and both tests assert that the next start lists it.
- These ruled words do not cover it:
  - ADV-2026-12-10-01 item 4 (bullet 2): "A saved project's changes are offered when the project has been opened".
  - Item 43's new sentence: "or, for a saved project, when that project is next opened".
- By reading, Recover at that start opens the data file and not the project. It applies only the steps made after the reopen, so the project's own saved filter and style do not come back with it. Bullet 1 ("restores the applied filter and each style value") is then not exact either.
- AI3 avoids the case by changing the colour in the same run as the save, and its step says so. No row shows the case.
- Question: do bullets 1 and 2 and item 43 need other words before they land?

**P-6. Six rows, so no amendment row and no P6 row.**
- Other Parts have a row 0 for reading the last amendment, and AF, AG and AH have a row for the strings. The brief gives six rows. The draft puts the amendment in the Before line and the log, and the strings in each row's **Strings for sight (P6)** and one log line.
- The strings no row shows (section 2) are then not sighted at all. A row that reads them in the code, as AF6 does, would be a seventh.

**P-7. The P6 mark is in the strings.**
- The app shows `[P6 placeholder] ` on screen, so the rows carry it byte for byte. If the mark is removed before the Part is run, the rows change in the same commit.

**P-8. AI3 goes past OP-R3's label.**
- The label ends at the offer. Steps (c) and (d) are added because ADV-2026-12-06-27 item 12 says Part 2's walkthrough rows take R-S10's new words, and this is where ordinary use reaches them. They also show the new item's bullet 3.
- If you want the label alone, drop (c), and in (d) drop the close and the second open, so that Recover follows (b) directly.
- The last sentence of bullet 3 (refused right after an open, before any change) is not shown. The form's Amendment 74 item 7 says it is not known whether ordinary use reaches it.

REPORT PATH: state/drafts/2026-12-10-b2-piece-1c-step-3-recovery-offer-operator-part-draft-lead-data.md

No call was refused.
