# Milestone 5's PR A at d6c2daf6: the rows C-E1 and C-E2, the reviewer's read (ADV-2026-11-29-13 item 4)

*Filed by the custodian: the reviewer's hand-back for the read that ADV-2026-11-29-13 item 4 asks for (`state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-13-milestone-5-pr-a-rows-c-e1-and-c-e2-stand-a-reviewers-read-then-one-amendment-the-saved-here-line-an-s3-node.md`), made by reading in D:/wt/m5a at d6c2daf69eb500027197945f5a4302f0508e0f69 with the two runs' kept artefacts, and with main's records read at 465dcd23. Nothing was built or run. It is no gate verdict and has no gate-log row. By the facts script, the reviewer (claude-opus-5-5)'s records run from 2026-11-29T17:22:38.227Z to 2026-11-29T17:37:53.753Z (156 on claude-opus-5-5); its tool calls were 172 Bash, 18 Read, 1 SubagentHandback; its calls that name the main checkout, by how the script finds them: 86 by cwd (cwd: the main checkout only as the working folder its shell started in). Its hand-back is below as received, with the harness indent removed: 14392 bytes, sha256 84b7b0d3b73853649e5afdecbc421cb7aee835dd8540c688a493a595d65cdedb.*

---

READ DONE: C-E2 no; C-E1 no — cut/shell-migration-milestone-5-pr-a @ d6c2daf69eb500027197945f5a4302f0508e0f69

The worktree D:/wt/m5a was checked first: HEAD is d6c2daf69eb500027197945f5a4302f0508e0f69 and `git status --porcelain` printed nothing. All code lines below are at d6c2daf6. Main's records were read at 465dcd23. **[R]** means I established it by reading code, an artefact or a folder listing. **[I]** means I inferred it.

## (a) C-E2

**Which case the run's save met: `NoStepRecorded`. [R]** It comes from a folder listing, not from a log line.
- The app's LOCALAPPDATA in this run was `%TEMP%\spatial-conditions-B0tc3y` (ce-15 line 1; the `locations.json` there names the copy inside it).
- Under it, `spatial-ide/` holds only `projects/6434ec27…/`, which holds `folders.json`, `locations.json` and `open.lock`, all created at the save (17:30:51.33 local). There is no `spatial-ide/sessions/` folder.
- The session recorder's root is `<data dir>/spatial-ide/sessions` (session_history.rs:254-255, lib.rs:454). It resolves through the same environment-read data dir as `projects` (app_dirs.rs:108-110, store.rs:68-70).
- That folder is created only when a record is created (session_history.rs:485-486; `copy_under` at :551 needs an existing record). No code removes it: `end_session` removes record folders only (:442-446), and :491 and :569 remove `dir` only.
- So no record ever existed. `adopt_project` then had no record of its own to move. Its `left()` test found `sessions/<hex>` NotFound and returned no error (:362-365, :379). `mark_saved_here` returned `NoStep` at :417-418, which maps to `Withheld::NoStepRecorded` (project/mod.rs:471).

**Item 2, clause by clause:**
1. **"`save` answers `SAVED_NOTICE` and then `MARK_WITHHELD_NOTICE` whenever the reply has `withheld`." Holds. [R]**
   - Rests on saveProject.ts:115-117, on every save whose `deps.save` resolves (:113). The wire value `"withheld"` comes from protocol/skp/src/v0/commands.rs:748-752.
   - App passes every text, in order, as one `replaceBatch` (App.tsx:2249-2257). The e2e hook runs that same `handleSaveProject` (App.tsx:1484-1488).
   - Would refute it: a withheld reply giving a list without `MARK_WITHHELD_NOTICE` second, or App dropping a text.
2. **"The kernel answers `withheld` in three cases." Holds. [R]**
   - There are three variants (project/mod.rs:159-166), reached by four routes (:459-477): an `adopt_project` error (:463-464) and a `mark_saved_here` error (:475) both give `HistoryUnwritable`. `save_project` folds all three into one wire value (:445-448).
   - Small point: `mark_saved_here` checks the project's record, not the open's (session_history.rs:416-422). For a first save this is the same thing, because `adopt_project` moves the open's own record under the project (:366-378).
   - The ruling's quoted words are at session_history.rs:405-406, split across a comment line break between "no" and "step". The words match, but the bytes do not run unbroken.
   - Would refute it: a fourth way to withhold, or `Written` for a record with no step.
3. **"No step between open and save; an open records no step." Holds. [R]**
   - The suite runs `openPath`, a settle, `mkdir`, then `e2eSaveProjectToFolder` (conditions.mjs:122-129).
   - The shell has exactly two places that queue a step: App.tsx:1096 (filter commits only; :1085 says a dataset-change reset records nothing) and :2190 (`handleStyleCommit`, reached only from StylePanel's commit events, StylePanel.tsx:158-159 and :212).
   - The artefacts agree: no `sessions` folder (above), and the saved workspace is filter `null`, clauses `[]` and the default style (`project.spatial`).
   - Would refute it: a `spatial-ide/sessions/<hex>/` history holding a step line, or a third place that queues a step.
4. **"The second notice is what the app is built to show; exactly one cannot hold; the four later failures count from it." Holds. [R]**
   - `replaceBatch` raises each display with its own ordinal, so two displays make two conditions (conditions.ts:187-202, :196).
   - Both are resource-targeted and so both visible (:208-213). `others` is n − 1 (:221-224), and S-3 shows when `others > 0` (StudioLayout.tsx:392-395).
   - The session-ended raise ends nothing (conditions.ts:138-170; ends come only from dismiss, ownerClear, opened and replaceBatch).
   - Would refute it: a store rule merging the two, or a failed check that depends on something other than the count.
5. **"N-4 predicted wrongly, class 2; no defect of PR A's code." Holds. [R]**
   - Verbatim, `governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md:1478` @ 465dcd23: "- **N-4: adopted now.** The later counts assume exactly one notice. A different count is a wrong prediction, class 2."
   - `saveProject.ts` and `kernel/src` are unchanged by PR A (`git diff --quiet` over merge-base 0bcf5434...HEAD was clean).

**The five failed checks: each fails on the count of notices alone. [R]** The step lines are in ce-15.
- **:135 "exactly one notice"** — `[0] === saved` holds ("The project was saved.", saveProject.ts:27); only `length === 1` fails.
- **:136 "S-3 is absent"** — two visible conditions make `others` 1, so the strip shows "1 more in Problems".
- **:145 "S-3 reads 1"** — session ended plus two notices makes `others` 2. The H7 check found 0 plain refusals, so nothing else contributes.
- **:152 "Problems lists the top row and the .save-notice row"** — `rows[0]` is top, not owner, with the SHOWN_ABOVE text, and `rows[1]` is not top and holds 1 save notice. All of that holds; only `rows.length === 2` fails (3).
- **:154 "each .save-notice is once in the DOM"** — `[0] === saved` holds; only `length === 1` fails. In the reading each notice is in fact once in the DOM, so the assertion is stricter than its name.

## (b) C-E1

**What the pan did. [R]** From ce-14 (the tester's copy; the scratch store holds no session log, see below) and ce-10:
- First look: lines 5-11 show a pool lease active from 1795969485523 to 1795969491570. Verbatim, ce-14:12: `1795969491751 canvas-refusal accepting this batch would carry 2012436 resident vertices, above the declared ceiling of 2000000 (MAX_RESIDENT_VERTICES) -- the stream is cancelled rather than silently evicting or tiling`. Line 13 is the self-cancel.
- From line 14 (1795969492573) to line 105 (1795969584203) there are only `producer-pool-poll active=0 live=1 idle=1` lines, about one per second. The poll records active leases every 1,000 ms (pool_poll.rs:9-16).
- There is no second `canvas-refusal` line. The canvas logs every refusal right before it raises (WorkingCanvas.tsx:1546-1547). There is no terminal, session-ended or step line either.
- The VOID came after the 90 s wait (conditions-baseline.mjs:133). The log ends at 584.203, so the pan ended at about 494.2 [I], and the polls cover the whole window after it.
- **Whether a request was issued, the kept artefacts cannot show.** The render trace that would show it (`viewport_query` and `stream-issued`, renderTrace.ts:23-35) is held in memory by the suite's console handle and was not kept.
- By reading, a baseline pan does issue one [R]:
  - WorkingCanvas.tsx:2135-2217 calls `reportViewport` (:1116-1118);
  - App.tsx:2507-2517 passes it to the debounce at :2064-2076, then `issueViewportQuery` (:1993-1998);
  - `requestViewport` (viewportStreamManager.ts:167-196) is not throttled (120 ms, :25; the last issue was about 10 s earlier), not session-ended and not stopped;
  - it first clears the first look's batches from the canvas (:389-403, :414-421, App.tsx:611-612).
- PR A changes no line of that chain (three-dot diff).
- **How it ended:** with no second refusal and no lease seen. Two readings remain:
  - (R1) the box stream ran and completed under the ceiling, which logs nothing on baseline (App.tsx:626-633);
  - (R2) no stream produced after the pan.
- R1 is in tension with the polls [I]. A box of the size estimated below, at the first look's pace (about 1.96M vertices in about 6 s), would hold a lease for several seconds and show in at least one poll. None does. The artefacts do not settle R1 against R2.

**Why no second raise came. [R]**
- A raise needs a refused batch (WorkingCanvas.tsx:1541-1547), and none came after line 12.
- Within the first look's stream, Amendment 12 item 2's argument still holds at d6c2daf6: the refusal cancels the stream in the same turn (App.tsx:662-674, :2493; viewportStreamManager.ts:461-464).
- So the cause is "no later stream crossed the ceiling": either none produced (R2), or the pan's box held fewer vertices than the ceiling (below).

**Item 3: does the pan's request stay under the ceiling? Yes, by inference. [R] for each input, [I] for the result.**
- The first look asks with no box (App.tsx:2087); a pan asks for the view's box (:2066-2067, :2517).
- The canvas starts the pan's stream empty (above). The fixture has 2,508,699 vertices on a row-major grid of 317 × 316 cells of 40 m (manual_walkthrough_fixtures.rs:97; fixture.rs:93, :958-962, :1405-1412).
- The camera auto-fits once, to the first data batch's extent (WorkingCanvas.tsx:1584-1598), with a 10% margin (extent.ts:126-149). The refusing batch carried 51,187 vertices (manual_walkthrough_fixtures.rs:103), so batches are about 2,000 rows. The first batch is then a strip about 6 rows high across the full width at the bottom edge of the data. The fitted view is about 15.85 km wide and centred on that strip.
- With the 1280×800 window (ce-12-out-tauri.e2e.conf.json) and the default panels (layoutConstants.ts:27-38: Layers 260, Inspector 340, top bar 40, status bar 48, strip up to 128; Activity closed, layoutState.ts:51), the map is about 650 px wide and 545-673 px high.
- After the 120×60 px pan, the box holds about 60-73% of the rows' features, roughly 1.5-1.85M vertices [I]. A refusal needs at least 2,000,000, about 79.7%. Nothing is refused. No artefact records the canvas size, so this is an estimate, not a measurement.

**Actions that raise the same refusal again, pinned baseline, same view and open. Several exist.** The condition key is the route, code, view target and generation (conditions.ts:142-153). A second refused raise increments `occurrences`, and S-5 shows (ConditionView.tsx:37-39).
1. **Filter panel Clear, or Apply with an empty predicate.** These are pointer actions (FilterPanel.tsx:66-73, :111-116; App.tsx:1169-1171 and :1131-1165). The first attempt asks with no box (`applyFilter`, App.tsx:367), which repeats the first look. Its batches are the same, in file order, so it is refused at the same cumulative point [R; the identical batches are I]. Side effects: it queues a `filter.apply` step (:1096) and resets the fit (:400).
2. **The `queryWithFilter("")` hook** (App.tsx:2024-2050). It is the same `applyFilter` seam, with the same result [R].
3. **Zoom to layer**, the Layers row button (StudioLayout.tsx:384; App.tsx:2266; WorkingCanvas.tsx:1625-1640).
   - It fits to `fitAnchorRef`, the union of the first look's admitted batches (:1588), and it reports the view, so a query follows.
   - The box holds the 1,961,249 vertices that were resident at the refusal, plus the margin's rows above. By my estimate that is at least about 30 more rows, over the ceiling [I].
4. **A wheel zoom-out** (lib.mjs:642-645 `doWheel`) far enough that the box holds at least about 80% of the vertices [I; the amount depends on the map size].
- The `e2eSetViewState` hook exists, but its own doc limits it to the identity mode (WorkingCanvas.tsx:2374-2381).
- None of these is a pan as H3 words it. Choosing among them is the architect's.

## (c)

- **C-E2: the result shows no defect in PR A's product code.** The second notice is the owner's (saveProject.ts:115-117, unchanged by PR A). Every count is what the store's rules give for two notices, and the reopen check passed.
- **C-E1: the result shows no defect in PR A's product code.** The first raise, the top, no S-3 and no S-5 matched the prediction for one refusal. No second refusal happened, so there was nothing to count. H3's premise fails by reading. If R2 holds (the pan produced no stream), that is a question about the baseline pan path, whose lines PR A does not change. R2 is not established.

## Found on the way (test code and records, not product)

- **The suite's session-log reader reads nothing.** conditions-baseline.mjs:30 sets `LOG_DIR` to `SCRATCH/dev.spatialide.shell/logs`. But the app writes its log through Tauri's `app_log_dir` (src-tauri/src/lib.rs:326-329), not the environment-read data dir. Neither scratch folder has a `dev.spatialide.shell` folder [R, listing]; the tester found ce-14 in the app's own log folder (tester report line 116).
  - So `sourceChangedTerminals()` (:78-84) always reads 0 in this setup [R]. Step 3's two-way count (Amendment 4 E-2 (i)) cannot see a stream-terminal row. This bears on the amendment.
  - That Tauri's resolver ignores the environment variable is inferred from the listing [I].
- **The "kept" lines are untrue.** conditions.mjs:209 and conditions-baseline.mjs:224 print "the scratch store, with the session log, is kept"; the scratch stores hold no session log [R]. Ruling item 4 (b)'s "session log in the scratch store" rests on the same premise.

## Departures from the brief

1. I wrote one file: a copy of the form from `git show 465dcd23:…` into my session scratchpad, to read it in parts. The brief said no file is written anywhere.
2. My first recursive `find` over the three scratch folders walked into their `npm-cache` folders: `spatial-conditions-B0tc3y\npm-cache` and `spatial-conditions-baseline-OzQEwH\npm-cache`. It enumerated names only, and I filtered those lines out of the output. I read no file there.
3. I read `project.spatial`, `locations.json` and `folders.json` in the scratch folders. They contain a profile path, which is not reproduced here.
4. I ran read-only git commands in the worktree (`rev-parse`, `status`, `merge-base`, `diff`, `log`, `show`). There was no git write.
5. I read files beyond the brief's minimum, as the questions needed: fixture.rs, manual_walkthrough_fixtures.rs, layout constants and styles.css, lib.mjs, pool_poll.rs, state.rs, src-tauri lib.rs, FilterPanel.tsx and the ce-12 config.
6. The first line also names the branch and commit, as the reviewer definition requires.

No Guardian refusal occurred. Nothing was built or run.
