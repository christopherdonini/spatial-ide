# PR 370, the recovery offer: the architect's narrow gate at 093668a5 (ADV-2026-12-07-18 item 18; ADV-2026-12-10-01 item 19): FAIL on Evidence

*Filed by the custodian through a script from the final message of the architect (Opus; by the facts script its first call was at 2026-12-10T01:41:36.015Z and its last at 2026-12-10T01:51:34.942Z, on claude-opus-5-5 alone, its calls Glob 6, Read 106, Grep 116, SubagentHandback 1. Received before 2026-12-10T01:52:50Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (21529 bytes, sha256 52f5fb43dc4d866a4fda681313f28fa5e64070ec563e2041498ad08107410444). Nothing is changed. E-1 was checked against the code by the custodian and holds; its remedy, ruled beforehand, is the commit fa063c1c.*

---

**FAIL (Evidence)**: cut/b2-piece-1c-step-3-recovery-offer @ 093668a59e17226615bef1a67ffcc774b88ee9e2

PR 370, narrow gate, architect. Read only, no runs. It covers 5c1ad536a71e1035434a44ab977f9ea33d491c65 and 093668a59e17226615bef1a67ffcc774b88ee9e2. Grounds: concurrency and persistence (ADV-2026-11-18-02 item 2).

**In short**
- One finding fails the gate. K-C51's green can still fail on a correct build. ADV-2026-12-07-18 item 4 already rules the remedy: one commit removes K-C51 and `HELD_FOR`.
- The product code has no finding.
- Two sentences outside the new items are untrue because of this piece (KNOWN-LIMITATIONS items 4 and 10). Both have replacement words below.
- Four smaller word findings go to the advisor, and two source comments are stale.

Everything marked Old is byte-copied from the checkout. The rest is paraphrase, except where marked verbatim.

## 1. K-C51 at 5c1ad536

**Can its green still fail on a correct build? Yes.** The new look is sound. The loop before it is not, and that loop did not change.

**The look.** It finds the gate not taken first, then finds a twin's folder still there. `adopt_bound` drops `gate` only after `remove_twins` has returned. So a correct build never gives both findings, whenever the look starts.

**The loop before the look** (in `recover_runs_a_projects_twin_search_only_under_the_gate`) leaves only when `state.reserved` contains the record's name. The order that fails:
1. The test thread starts the call. It polls before the reservation is made, or has not polled yet, and is then not scheduled.
2. The call takes the gate, reserves, probes and reads, and passes `bindable`. It runs `remove_twins`, drops the gate, cuts, pushes and returns. `Reservation::drop` takes the name out of `reserved`.
3. The test thread runs again. The name is gone for good, so the loop turns until `SEEN_WITHIN` (10 s) has passed. Then it panics with `the call reaches its reservation` (verbatim).

The call did reach its reservation; the test missed it. Nothing holds the call between its reservation and its return, because the test takes the state lock only for each poll. I judge this rare, and I did not observe it.

A call thread that gets no time for 10 s fails the same way. K-C44a, K-C45 and K-C46 share that second limit, and `SEEN_WITHIN`'s doc says so. Those three cannot miss their window, because their test holds the state lock before the call starts.

**ADV-2026-12-07-18 item 4 applies.**
- K-C51 and `HELD_FOR` are removed by one commit. The rule then rests on review and on the guard `adopt_bound` takes by value, and the record says so.
- Item 4 says no further ruling is needed.
- Item 5's record line (green certain by its shape) cannot be written.

My 2026-12-07 gate named only the window after `bindable`. The ruling's reasoning followed it and covers the first assertion alone. The miss is mine.

**What the removal leaves.** Nothing unused that I can see:
- `SEEN_WITHIN`, `gate_is_taken`, `ONE_AT_A_TIME`, `Duration` and `Instant` are used by the other three tests.
- No other source file names K-C51, `HELD_FOR` or M-K51.

**The docs.**
- `HELD_FOR`'s doc says what items 2 and 3 ask and no more, and it is true of the look.
- K-C51's doc says `The green does not depend on how the threads fall` (verbatim). That is true of the look and untrue of the test.
- "at each run" is gone from M-K51. The red is said not to be certain, with what it depends on.

**Did the test change in its look alone?** Yes: the look's loop, `freed` renamed `early`, and the first assertion's message. The fixture, the reservation loop and the last assertions stand.

## 2. The earlier findings

| Finding | State |
|---|---|
| E-1 (K-C51) | **Open**; see section 1 |
| C-1 and reviewer 2 | Closed as ruled |
| C-2 and reviewer 1 | Closed as ruled |
| C-3 and reviewer 3 | Closed as ruled |
| C-4 | Superseded by ADV-2026-12-07-18 items 2 and 3 |
| D-1, D-5 | Records. Amendment 81 carries items 11 and 12; the closing amendment still owes its list |
| D-2 and reviewer 4b | Closed as ruled |
| D-3, D-4 | Closed as ruled |
| Reviewer 1b, 4 | Closed as ruled |

Against the code:
- **`GATE`'s doc** HOLDS: each entry point takes the gate before its state lock; `adopt_new` runs after the drop; `adopt_bound` keeps the gate through `remove_twins`.
- **`remove_record`'s doc** HOLDS.
- **SKP-V0 §13.3 and §14.3** HOLD, §14.3's Twins bullet among them (twins removed after the check of the open and before the cut; a held record left; a refused cut leaves them removed). §15.3 also HOLDS.

## 3. KNOWN-LIMITATIONS, clause by clause

**Item 43**
- Title: HOLDS. `StepRecorder::end_session` and `list_recoverable`.
- A crash leaves the file: HOLDS. `end_session` runs only on the exit event in `frontends/shell/src-tauri/src/lib.rs`.
- Offered at the next start, or at the saved project's next open, except as items 70 and 76 say: HOLDS once finding W-3 is fixed, since item 43 relies on item 76 for that case.
- Discard removes it: HOLDS. `discard_recoverable`.
- "until you answer, it stays": already ruled.

**Item 70**
- Title: HOLDS. `at_open`, `clearable`.
- Kept under the project's identity: HOLDS. `adopt_project`, `copy_under`.
- The folder stays after a crash: HOLDS. `end_session`.
- A later run's open reads it: HOLDS. `reopened`, `list_recoverable`.
- Offered with Recover and Discard: HOLDS. `judge`, `entry`, `entryOf`.
- Cleared with no question when nothing is unsaved: HOLDS. `clearable`, `at_open`.
- While unanswered, a record of its own, and the line at a save: HOLDS. `reopened`, `adopt_project`'s two refusals, `Projects::history`, `MARK_WITHHELD_NOTICE`.
- Discard only: HOLDS. `Say::Only`.
- The same run continues its history: HOLDS. `reopened` binds only when this recorder holds the record.
- The last three sentences: HOLD, and are already ruled. `differs`, `Reached::note`.

**Item 76**
- Title: HOLDS.
- Bullet 1: HOLDS. `read_kept_intents`, `handleRecovered`, `applyViewTransition`.
- Bullet 2: HOLDS as written. `entry`, `bindable`. One ordinary case is missing: finding W-5.
- Bullet 3: **finding W-3** on "with no save of it in that run". The rest HOLDS. `record_step`, `adopt_new`.
- Bullet 4: HOLDS. `bindable`, `adopt_bound`, `push`, `refusalGuidance`.
- Bullet 5: HOLDS. `walk`, `MAX_RECOVERABLE_RECORDS`.
- Bullet 6: HOLDS. `verdict_of`, `candidate`, `remove_twins`.
- Bullet 7: **finding W-4** on its first case. The rest HOLDS. `hex_folders`, `MAX_DEDUPE_RECORDS`, `at_open`.
- Bullet 8: HOLDS. `remove_twins`, `is_twin`, and `Taken`, which keeps the walk's locks.
- Bullet 9: HOLDS. The list effect in `RecoveryOffer`.
- Bullet 10: HOLDS. `admitRecovered`, `describeOpened`, `runAdmitPath`, `held_names`, `end_session`.

**The comments of 43, 70 and 76.** Each says the words are the advisor's and not the human's, and each names the right rulings. Every symbol I checked does what the comment says. Two clauses of 76's comment follow W-3 and W-4.

## 4. ADR-036's note

- Items 1, 2 and 3 HOLD clause by clause. `at_open`, `clearable`, `clear_folder`, `remove_twins`, `is_twin`, `same_places`, `candidate`, `hex_folders`, and the reply's `more`.
- It is appended. The patch only adds lines at the file's end, and nothing above changed.
- Two cases do not block (AUTONOMY §31 (c)). No twin is searched for when the project's own history cannot be read at Discard. A project's record this run holds is no candidate.

## 5. Part AI and Part AD's sentence

**The start, crash and restart lines**
- `npm run tauri dev` resolves: the `tauri` script is in `frontends/shell/package.json`.
- The store follows `LOCALAPPDATA`: `engine/src/app_dirs.rs`, `absolute_value`.
- The crate and so the image are named `spatial-ide-shell`.
- `taskkill /F` skips the exit event, so the record stays.
- I ran none of this; the tester tries the lines (ADV-2026-12-10-04 item 8).

**The rows, by the code**
- AI1: as written. `"zone" IS NOT NULL` is a simple form (`SIMPLE_FORMS`), so there are two cards before the crash and one after Recover.
- AI2: as written.
- AI3: as written. In (c) the third colour makes a record held by the open, so `bindable` is false. `RefusalBlock` shows the code first and the guidance last.
- AI4: as written.
- AI5: as written. The open clears the project's record, so the second save moves and marks. `reopenApply` raises no notice for unchanged data. `#4285f4` is the default blue.
- AI6: as written. `end_session` removes only this run's records.
- AI7: the outcome is as written. The step omits opening the panel: finding W-6.
- AI8: as written. The six strings match the source.

**Part AD's new sentence** (OP6 is run in Part AI): true.

## 6. What is now untrue elsewhere

- KNOWN-LIMITATIONS item 4, last sentence of its "On main" paragraph: untrue. **W-1**
- KNOWN-LIMITATIONS item 10, "On main" paragraph: untrue. **W-2**
- `kernel/src/session_history.rs`, module doc: stale. **S-1**
- `frontends/shell/src/style/document.ts`, module doc: stale. **S-2**

No finding in `README.md`, `QUICKSTART.md`, docs/07, `kernel/README.md`'s session history line, SKP-V0 §10, Part AA or the e2e README's recovery section. This was a search by words such as crash, recover and session history, not a whole read of those files.

The piece as a whole makes these four untrue; the two commits leave them standing.

## 7. Seams

- Neither commit adds a `pub` item, a wire field, a literal or a shell surface.
- docs/01 and ADR-006: nothing is called undoable. "Recover" is said of recorded workspace steps only, and the limits say the project file is not changed.
- `session_history::recover` is `pub`, and only tests call it now. Its consumer reads through `recover_bytes` and `recover_head` on the locked handle. It is read-only and landed earlier, so it does not block; S-1 gives it the doc the exemption for instrument accessors asks for.

## 8. Posture

- (a) docs/09: changes nothing, because neither commit touches a trust boundary, a path, a permission or a network use.
- (b) ADR-019 and ADR-020: changes nothing, because no publish, audit or approval code or text is in either patch.
- (c) The app's commands and capabilities: changes nothing, because no command, handler, capability file or dependency is in either patch.

## 9. Verdict and findings

- **Evidence: FAIL** (E-1).
- **Correctness:** no finding in the code. W-1 to W-4 are untrue claims of a limit, so they are Correctness in words. AUTONOMY §31 covers them: exact words are below, and no re-gate is needed once they are ruled and applied.
- **Documentation:** W-5, W-6, S-1 and S-2, to be fixed in this PR before the merge.

After the commit that removes K-C51, I need only a short confirming read of that diff for the Evidence verdict to move. None of the sentences below is the human's wording: W-1 to W-6 are the advisor's, S-1 and S-2 a worker's.

**E-1. Evidence. Must be fixed before the merge.** Place: `kernel/src/recovery.rs`, the test module. Remedy: ADV-2026-12-07-18 item 4, one commit that only deletes K-C51 (doc and test) and `HELD_FOR` (doc and constant), and the record says what the rule rests on.

**W-1. Correctness in words. Must be fixed. TO THE ADVISOR.** KNOWN-LIMITATIONS item 4 (ADV-2026-11-21-06 item 16).
- The code: `recover_session` returns the kept filter and style steps, and `handleRecovered` applies them.
- The text says nothing restores the filter, cards, style or view from the session record. A user would believe a crash loses them, against items 43 and 76.
- Old: `Nothing restores them from the session record.`
- New: `After a crash, Recover brings back the filter, as one card, and the style values that were set from the session record, but not the view (item 76).`
- Clauses: one card, `applyViewTransition`; style values, `read_kept_intents` and `styleTransitions`; no view, `handleRecovered` sets none.
- The comment, Old: `The session record is unchanged. -->`
- The comment, New: `The paragraph's last sentence is replaced since b2-piece-1c-step-3-recovery-offer, the advisor's wording and not the human's; where the code does it: read_kept_intents in kernel/src/recovery.rs and handleRecovered in frontends/shell/src/App.tsx. -->`

**W-2. Correctness in words. Must be fixed. TO THE ADVISOR.** KNOWN-LIMITATIONS item 10 (ADV-2026-11-21-06 item 17).
- The code: `adopt_new` opens the data at the path in `locations.json`, with the header's CRS assertion and identity declaration, and asks nothing.
- The text says nothing reads them back. A user would not know that a kept assertion is used again. That matters under the CRS rule (docs/01).
- Old: `Nothing reads them back.`
- New: `After a crash, Recover at a start of the app (item 76) opens the file at that path with that assertion and that declaration, without asking.`
- The sentence after it, on Open GeoParquet, stays true.
- The comment, Old: `which replaces the admitted dataset as every open does). -->`
- The comment, New: `which replaces the admitted dataset as every open does). The sentence on Recover is the advisor's wording since b2-piece-1c-step-3-recovery-offer, not the human's; where the code does it: StepRecorder::adopt_new in kernel/src/recovery.rs. -->`

**W-3. Correctness in words. Must be fixed. TO THE ADVISOR.** Item 76, bullet 3.
- The code: while the project's earlier offer is unanswered, its folder is there, so `adopt_project` fails at each save and the run's record stays an `unsaved-` one.
- After a crash, that record is offered at a start under the data file's name, although the run did save the project. The text limits this to runs with no save.
- Ordinary use reaches it: open, ignore the offer, change, save, crash. The user would look for the offer at the project's open. Nothing is lost.
- Old: `, with no save of it in that run, counts`
- New: `, with no save of it in that run or only saves made while its earlier offer was unanswered, counts`
- The comment, Old: `(give such an open a record of its own, an unsaved- one);`
- The comment, New: `(give such an open a record of its own, an unsaved- one), which StepRecorder::adopt_project there cannot move at a save while the project's folder of an earlier run is there;`

**W-4. Correctness in words. Must be fixed. TO THE ADVISOR.** Item 76, bullet 7.
- The code: `candidate` goes on to the lock only when the two `locations.json` files are equal byte for byte. `locations_to_bytes` writes the dataset's identity as well as its path, and each plain open gets a new identity.
- So a session made by opening the same file with Open GeoParquet is listed, although another window holds a project's history from that file. The text says it is not listed, which overstates the limit.
- Old: `while another window of the app holds a saved project's session history made from the same data at the same place,`
- New: `while another window of the app holds the session history of the saved project that the session was opened from or was moved into, with its data at the same place,`
- The comment, Old: `Verdict::Locked when probe finds the project record's history locked by another handle,`
- The comment, New: `only for a project record whose locations file, which holds the dataset's identity and its path, equals the session's byte for byte, as a copy of the project can also have: Verdict::Locked when probe finds the project record's history locked by another handle,`

**W-5. Documentation. Must be fixed. TO THE ADVISOR.** Item 76, bullet 2: a limit that is not stated.
- The code: a file opened by the row position choice (item 3) keeps nothing of that choice. `adopt_new` sends `set_aside_file_id: false`, so the engine refuses the `id` column (`engine.identity_unusable`). `RecoveryOffer` shows the refusal without the choice.
- The entry shows Recover, and it is refused every time. Test K-7 (`a_project_saved_after_a_set_aside_open_refuses_on_reopen_and_opens_only_when_asked_again`) shows the same refusal at a project's reopen. No test I found covers it for a start's Recover.
- Old: `can only be discarded, and no re-link is offered.`
- New: `can only be discarded, and no re-link is offered. A session whose file was opened by row position because its id column cannot serve (item 3) is listed with Recover, but Recover is refused for that column and does not offer the choice, so its changes can only be discarded.`
- The comment, Old: `whichever place the open found the data at).`
- The comment, New: `whichever place the open found the data at); StepRecorder::adopt_new in recovery.rs (opens with set_aside_file_id false, so a file opened by the row position choice is refused) and RecoveryOffer (shows the refusal and no choice).`
- Whether the app should offer the choice there is the advisor's question for a later piece, not this one.

**W-6. Documentation. Must be fixed. TO THE ADVISOR.** Part AI, row AI7.
- The code: `StylePanel` starts closed at each start, so **Fill opacity** is not visible. The Part's general line on opening the panel covers the fill colour only.
- Old: `In the Inspector's Style tab, move **Fill opacity** to a value you can tell from the one shown, and do not save.`
- New: `In the Inspector's Style tab, open **▸ Style** if it is closed, move **Fill opacity** to a value you can tell from the one shown, and do not save.`

**S-1. Documentation. Must be fixed.** `kernel/src/session_history.rs`, module doc. The consumer it waits for has landed, and it does not call `recover`.
- Old (two lines):
```
//! [`recover`] and `locations.json` are a producer ahead of its consumer,
//! `b2-piece-1c-save-and-reopen`'s recovery offer (the human's round 8 exemption).
```
- New:
```
//! The recovery offer (`crate::recovery`) reads `locations.json`, and reads a history through its
//! locked handle with `recover_bytes`. [`recover`] reads a history by its folder; only tests call
//! it, for example `an_aborted_process_keeps_every_step_it_was_told_was_recorded` in
//! `kernel/tests/session_history_crash.rs`, which must read what the shipped writer left on disk.
```

**S-2. Documentation. Must be fixed.** `frontends/shell/src/style/document.ts`, module doc. The style values a session sets can be recovered now.
- Old:
```
 * and no `localStorage` or session-recoverable copy of it exists.
```
- New:
```
 * and no `localStorage` copy of it exists. The style values a session sets are recorded as steps in the
 * kernel's session history, and Recover brings them back after a crash (`App.tsx`'s `handleRecovered`).
```

**How I checked that each Old stands once.** I searched for each Old, or a distinctive part of it, in its own file with matches printed one by one; each gave one match. For S-1, each of its two lines gave one match over the checkout's Rust and TypeScript files.

**Order I suggest:** the deletion commit of E-1; the advisor's ruling on W-1 to W-6; one words commit with those, S-1 and S-2; my confirming read of the deletion. Under §31 the words need no re-gate.

## Files read

In `D:/wt-data/recov-fg-1210/read`:
- Both patches, whole.
- The architect's and the reviewer's build gates of 2026-12-07, whole.
- ADV-2026-11-23-38, ADV-2026-11-23-39, ADV-2026-11-28-17, ADV-2026-12-07-18, ADV-2026-12-10-01, ADV-2026-12-10-03 and ADV-2026-12-10-04, whole.
- `form-82.md`: Amendments 79 to 82; the rest by search only.

In `D:/wt/read-p2bg`:
- `kernel/src/recovery.rs`, whole.
- `kernel/src/session_history.rs`: from its start to the reader section, and `recover`, `read_through`, `recover_head` and the start of `recover_bytes`.
- `kernel/src/project/mod.rs`: save, history, open and `differs`.
- `kernel/src/project/store.rs`: `locations_to_bytes`.
- `kernel/tests/text_id_set_aside_not_saved_or_published.rs`: K-4 to K-7.
- `kernel/tests/session_history_crash.rs`, `engine/src/app_dirs.rs`: by search.
- `kernel/README.md`: the index lines around the session history.
- `protocol/skp/SKP-V0.md`: §10 and §13 to §15, by search and in the patch.
- `KNOWN-LIMITATIONS.md`: items 3, 4 and 10 in part, 43, 62, 64 to 76; the rest by search.
- `docs/07_Roadmap.md`: the Notebooks line.
- `frontends/shell/MANUAL-WALKTHROUGH.md`: Part AA, Part AI, and Part AD's changed paragraph.
- `frontends/shell/e2e/README.md`: the recovery offer section and the scratch store section.
- `frontends/shell/src`, whole: `project/RecoveryOffer.tsx`, `project/saveProject.ts`, `workspace/viewTransitions.ts`, `admission/formatRefusal.ts`, `admission/admitDataset.ts`, `admission/RefusalBlock.tsx`, `style/StylePanel.tsx`, `filter/FilterPanel.tsx`, `filter/ClauseCards.tsx`.
- `frontends/shell/src`, in part: `App.tsx` (recording, admit, reopen, recover, style, save, the Layers slot), `project/openProject.ts` (`reopenApply`), `style/document.ts` (module doc, default style).
- `frontends/shell/src`, by search: `admission/AdmissionPanel.tsx`, `workspace/filterClauses.ts`, `conditions/conditionsConstants.ts`.
- `frontends/shell/src-tauri/src/lib.rs`: recorder set-up, handlers, exit. `commands.rs`: by search.
- `frontends/shell/package.json`, `src-tauri/Cargo.toml`, `src-tauri/tauri.conf.json`: by search.
- `state/directives`, ADV-2026-11-21-06: items 16 and 17.

REPORT PATH: state/consults/gates/2026-12-10-b2-piece-1c-step-3-recovery-offer-narrow-gate-at-093668a5-architect.md

No call was refused.

Three calls gave a tool error that is not a refusal: one read of `form-82.md` was over the tool's size limit and was repeated in parts; one search had a file pattern the search tool could not parse and was repeated with another; one search named `frontends/shell/README.md`, which does not exist.
