# Milestone 5's PR A: the architect's draft of one amendment for rows C-E1 and C-E2, under ADV-2026-11-29-13 item 5, not in force

*Filed by the custodian: the architect's draft, dispatched at 2026-11-29T18:11:41Z, read at main c2d16c07c2251948cb5b0cad66dcd4c7edb6f187 in the detached read checkout D:/wt/read-1129i and the code at d6c2daf69eb500027197945f5a4302f0508e0f69 in D:/wt/m5a, with nothing run. By the facts script, the architect (claude-opus-5-5)'s records run from 2026-11-29T18:11:31.794Z to 2026-11-29T18:28:24.866Z (158 on claude-opus-5-5); its tool calls were 137 Read, 80 Grep, 1 SubagentHandback; its calls that name the main checkout, by how the script finds them: none. It goes to the advisor before any code and any start (ADV-2026-11-29-13 item 5). Nothing in it is in force until the advisor rules it, and the form is not amended by this filing: the draft's heading takes the form's next number when it is filed there. Its hand-back, with the harness indent removed, is 21123 bytes, sha256 3fc2424f853822858f558d1cf0ab677c7606aac10f738e37b60874cb5afe1117. Two disclosed rewrites: two rooted paths name no tracked file on main, and each is de-rooted to its file name at its one cite, because verify-cites reads a rooted cite and would fail it on main: `frontends/shell/src/conditions/conditions.ts` to `conditions.ts`; `frontends/shell/e2e/colour-refill.mjs` to `colour-refill.mjs`. The draft read both files at d6c2daf6. The text below is 21072 bytes, sha256 1415de12f2b984e31c2012ff2bd6accba9da349270830e8afe1a9f40f88eb500.*

---

DRAFT, cut/shell-migration-milestone-5-pr-a @ d6c2daf69eb500027197945f5a4302f0508e0f69 (head d6c2daf6), read against main c2d16c07c2251948cb5b0cad66dcd4c7edb6f187. For C-E2, the draft records N-4 as class 2, keeps the advisor's two-notice direction, and gives five check lines new values (class 9). For C-E1, it records H3 as class 2, replaces step 2's pan with a click on the Filter panel's Clear so that S-5's {n} is exactly 2 (class 9), and points step 3's session-log read at the app's own log folder, with a positive marker (class 9).

**Verdict: block (Evidence)** on rows C-E1 and C-E2 as they are built at d6c2daf6, until the amendment's test code lands and each row runs once. I found no Correctness finding in PR A's product code.

```text
## Amendment 26 — 2026-11-29 — the architect's, under ADV-2026-11-29-13 item 5: C-E2's N-4 and C-E1's H3 are class 2; C-E2's step 1 to 3 values, C-E1's step 2 action and its step 3 session-log read are class 9, recorded before their code

Every code reference below is read at d6c2daf6, PR A's unmerged head. Each names that commit and carries no hash (round 25, item 2). Form passages are cited by section, amendment and item. Rulings are cited by id and item. No prediction below is taken from what a run printed.

C-E2

C-E2-1 (class 2). Amendment 4's N-4 predicted the save notices as exactly SAVED_NOTICE. That is a wrong prediction. By reading, a save made after an open with no step between it and the open always answers `history_mark` `withheld`:
- no step is queued, because the only enqueue sites are frontends/shell/src/App.tsx:1096 and :2190 @ d6c2daf6, and an open records none (App.tsx:1085, :1204 @ d6c2daf6);
- `mark_saved_here` returns NoStep when there is no record or no `last_step` (kernel/src/session_history.rs:417-422 @ d6c2daf6), and an adopt failure maps to HistoryUnwritable (kernel/src/project/mod.rs:463-464 @ d6c2daf6);
- Written is reached only at kernel/src/project/mod.rs:470 @ d6c2daf6;
- every withheld case is sent as `withheld` (kernel/src/project/mod.rs:445-448 @ d6c2daf6).
The copy is outside the save folder: the copy is made under the run's scratch store, and the save goes to a new folder `spatial-conditions-save-<ts>` beside it (frontends/shell/e2e/conditions.mjs:127 @ d6c2daf6). The locator is therefore Outside (kernel/src/project/resolver.rs:71-75, kernel/src/project/mod.rs:1182 @ d6c2daf6), which adds no notice. No click is made, so no selection notice is added (frontends/shell/src/project/saveProject.ts:102 @ d6c2daf6). The notices are therefore exactly [SAVED_NOTICE, MARK_WITHHELD_NOTICE], in that order (saveProject.ts:113-121 @ d6c2daf6). This holds whenever the canvas holds a camera at the save. The open's settle comes before the save (conditions.mjs:124 @ d6c2daf6). With no camera, the answer is [NO_VIEW_NOTICE] (saveProject.ts:101 @ d6c2daf6), and step 1's wait then ends the run VOID, never as a false PASS. ADV-2026-11-29-13 item 2 holds as read.

C-E2-2 (class 9). The sequence stays as it is, as ADV-2026-11-29-13 item 5 directs, and no action is added. A recorded step before the save would not serve the row better. It would add an Apply, its scan and the record-step round trip. It would also make the mark depend on the kernel's workspace comparison, because Written needs `differs` to be None (kernel/src/session_history.rs:410-435 @ d6c2daf6). And it would take the row away from the two-notice batch that Amendment 4's A4-1 corrected and Amendment 6's C-A6 proves in the App, which this row puts through the real app on WebView2.

The store's rules for two notices, at the replaceBatch dispatch (App.tsx:2250-2257 @ d6c2daf6): each notice gets ordinal = its position and its own seq, SAVED first (conditions.ts:187-203, :167 @ d6c2daf6). Both have urgency 3 (conditions.ts:51 @ d6c2daf6), and the list is ordered by urgency, then seq (conditions.ts:216-218 @ d6c2daf6). `others` = n − 1 (conditions.ts:221-224 @ d6c2daf6). The strip comes before Activity in the DOM (frontends/shell/src/layout/StudioLayout.tsx:388, :449 @ d6c2daf6). The Problems panel is always rendered, and only hidden by attribute (StudioLayout.tsx:457-467 @ d6c2daf6). Its row 0 is the top's placeholder, and each further row renders its own condition (frontends/shell/src/conditions/ProblemsTab.tsx:15-33 @ d6c2daf6).

New expected values:
- Step 1, conditions.mjs:133 and :134 @ d6c2daf6: unchanged (the top is the SAVED notice, with the alert role).
- Step 1, conditions.mjs:135 @ d6c2daf6: saveNotices is exactly [SAVED_NOTICE, MARK_WITHHELD_NOTICE] in DOM order. MARK_WITHHELD_NOTICE's text is read from saveProject.ts by its exported name, as SAVED_NOTICE's is (conditions.mjs:77-83 @ d6c2daf6).
- Step 1, conditions.mjs:136 @ d6c2daf6: S-3 is present with {n} = 1 (StudioLayout.tsx:392-395, App.tsx:2264 @ d6c2daf6).
- Step 2, conditions.mjs:145 @ d6c2daf6: S-3 with {n} = 2 (the three conditions are session ended, SAVED and WITHHELD). The wait at :143 and the checks at :144 and :146 are unchanged.
- Step 3, conditions.mjs:152 @ d6c2daf6: rows.length is 3. Row 0 is the top placeholder: not an owner, with S-10's text. Rows 1 and 2 are not the top, and each holds one `.save-notice`: SAVED in row 1, then WITHHELD in row 2.
- Step 3, conditions.mjs:154 @ d6c2daf6: saveNotices is exactly [SAVED_NOTICE, MARK_WITHHELD_NOTICE], each once in the DOM. The checks at :151 and :153 are unchanged.
- Step 4: unchanged, because the reopen ends every condition of the old generation (conditions.ts:184-186 @ d6c2daf6).
The suite's header (conditions.mjs:12-15 @ d6c2daf6) is changed to match.

C-E1

C-E1-1 (class 2). H3 (§0.4, as Amendment 2 sets it on the baseline arm), §3 row 1's pan re-raise, and §4's C-E1 row's S-5 after the pan are a wrong prediction. By reading, a pan's stream starts on an emptied canvas: it supersedes the current stream and its residency (frontends/shell/src/streaming/viewportStreamManager.ts:191, :389-403, :414-421; App.tsx:611-612; frontends/shell/src/canvas/WorkingCanvas.tsx:1616-1623 @ d6c2daf6). It asks only for the view's box (WorkingCanvas.tsx:1116-1119, :2135-2218; App.tsx:1993-2013 @ d6c2daf6). Whether that box crosses MAX_RESIDENT_VERTICES (frontends/shell/src/canvas/limits.ts:73 @ d6c2daf6) depends on the window, the fit and the map. Nothing in the code or the fixture bounds it from below. The answer to ADV-2026-11-29-13 item 3's question is that the pan's request is for the view's box, and its refusal is not derivable.

C-E1-2 (class 9). Step 2's action changes from the pan to one click on the Filter panel's `button.filter-clear`, a pointer action on the product path.

Derivation:
- The click calls `submit("")` (frontends/shell/src/filter/FilterPanel.tsx:70-73, :56-59 @ d6c2daf6), then `handleApplyFilter`, `applyFilterWith` and `applyFilter` (App.tsx:1169-1171, :1131-1165, :362-367 @ d6c2daf6). The primary attempt is `requestViewport(null, null)`, issued as `issueViewportQuery(null, null, null)`. That is the same request as the open's first look (App.tsx:2087 @ d6c2daf6).
- The step 1 settle comes before the click, so the 120 ms throttle does not apply (viewportStreamManager.ts:181-182 @ d6c2daf6). A throttled answer is retried once (App.tsx:367 @ d6c2daf6).
- The new stream starts on a cleared canvas (the same lines as C-E1-1). Unrestricted, it carries the copy's whole vertex total, which the fixture generator asserts is above 2,000,000 (kernel/tests/manual_walkthrough_fixtures.rs:135-140 @ d6c2daf6). Step 1's refusal in the same run rests on the same total.
- Some batch is therefore refused (WorkingCanvas.tsx:1541-1547 @ d6c2daf6). The kind is the vertex ceiling: a batch's pick parts are at most a quarter of its vertices, far below DECKGL_PICK_INDEX_CEILING (limits.ts:30 @ d6c2daf6).
- The raise has the same key as step 1's: route canvas-ceiling, code CEILING_CODE[kind], ordinal null, `viewTargetNow()`, and `admitted.dataset` (App.tsx:2471-2487, :952-955 @ d6c2daf6). The view id and the dataset handle do not change. canvas-ceiling ends only by Dismiss or the next open (conditions.ts:47, :181-183 @ d6c2daf6), so the step 1 condition still stands.
- `occurrences` goes to 2 (conditions.ts:151-152 @ d6c2daf6), and S-5 shows with {n} = 2 (frontends/shell/src/conditions/ConditionView.tsx:33-45 @ d6c2daf6).
- It is exactly 2. The refusal cancels its stream in the same turn (App.tsx:2493; viewportStreamManager.ts:461-471 @ d6c2daf6), and later batches are dropped (viewportStreamManager.ts:273-289 @ d6c2daf6). A self-cancelled stream raises no terminal (viewportStreamManager.ts:360-365 @ d6c2daf6). No other query follows: the auto-fit does not notify (WorkingCanvas.tsx:1584-1599 @ d6c2daf6), the reset sets `lastQueriedRef` to null (WorkingCanvas.tsx:1667-1671 @ d6c2daf6), and a resize asks nothing (WorkingCanvas.tsx:2123-2126 @ d6c2daf6).
- The choice rests on neither the map's size nor a box's vertex count.
- Rejected alternatives: the `queryWithFilter` hook (App.tsx:2023-2050 @ d6c2daf6) is the same seam but not a pointer action; Zoom to layer's box depends on the canvas's aspect (WorkingCanvas.tsx:1625-1641 @ d6c2daf6); a wheel zoom-out depends on the map's size.

Step 2's checks:
- conditions-baseline.mjs:136 @ d6c2daf6 becomes exactly RAISED_TIMES(2).
- :137 and :142 are unchanged.
- One check is added: no `.record-notice` stands.
- Before the step 3 write, the suite waits within WAIT_TIMEOUT_MS for the session store's folder under the run's scratch store, `spatial-ide/sessions` (kernel/src/session_history.rs:254-255, :484-487; engine/src/app_dirs.rs:80-82 @ d6c2daf6). It then settles, as after step 1. At the bound, the run is VOID.

C-E1-3, the Clear's side effects and their reach:
- (a) It queues one `filter.apply` step with a null filter (App.tsx:398-401, :1096 @ d6c2daf6). The kernel admits it (kernel/src/session_history.rs:696-697 @ d6c2daf6) while the copy is live (:298), and it is written under the scratch store. A record notice is raised only on a refusal (frontends/shell/src/workspace/stepRecorder.ts:54-57, :70-72; App.tsx:883-897 @ d6c2daf6), and none is predicted. One would add 1 to S-3, and step 2's new check or step 3's exact count FAILs on it.
- (b) The fit is reset, and the camera re-fits to the Clear stream's first batch (WorkingCanvas.tsx:1667-1671, :1584-1599 @ d6c2daf6).
- (c) The canvas is cleared and refilled up to the refused batch.
- (d) The scan goes from issued to failed (App.tsx:662-674 @ d6c2daf6).
- H2's write and pan in step 3 are unaffected, because a pan always reports its view (WorkingCanvas.tsx:2135-2218 @ d6c2daf6).
- Step 3's checks do not read S-5, so a further raise by the pan's stream changes only `occurrences`.
- Step 4 is unchanged.

C-E1-4 (class 9). Step 3's session-log read. LOG_DIR (conditions-baseline.mjs:30 @ d6c2daf6) is under the overridden LOCALAPPDATA (:29). The app writes its session log under Tauri's `app_log_dir()` (frontends/shell/src-tauri/src/lib.rs:326-329 @ d6c2daf6), and the run's kept artefacts found it there, not in the scratch store. `sourceChangedTerminals()` (:78-84) therefore reads 0. Amendment 4's E-2 (i) two-way count is one-sided as built: S-3 at 2 can only FAIL.

The new read:
- capture the inherited LOCALAPPDATA before :29;
- resolve `<inherited>/dev.spatialide.shell/logs`, as residency-harness.mjs:106-107 @ d6c2daf6 does;
- take the launch instant before `attachOrLaunch` (:209), and pick the file with `newestSessionLogSinceLaunch` (frontends/shell/e2e/residencyTrace.mjs:207-224 @ d6c2daf6);
- require a positive marker: that file holds a `canvas-refusal` line (WorkingCanvas.tsx:1546 @ d6c2daf6). With no such file, or no such line, the run is VOID and never counts 0;
- take a line baseline at the write, and count only the lines after it, as E-2 (i)'s "from the write on" asks.
The read is made after session ended shows and a settle. That Tauri's resolver ignores the variable is an inference: its dependency code was not read. The marker turns a wrong inference into a VOID.

C-E1-5. C-E1 now proves the following in the real app: one ceiling refusal from a pointer action re-raised as one condition, with S-5 and {n} = 2, and Problems with one row; the session-ended block over the standing refusal, with E-2 (i)'s count taken from both sides; and step 4 as Amendment 12 item 2 leaves it. It no longer claims that a pan re-raises the refusal.

Timing cases, named and not predictions:
- the step's record-step round trip and the session-log write (App.tsx:1931 @ d6c2daf6) each land within one request round trip after the DOM shows;
- a stream in flight when the session ended can raise stream-terminal after the step 3 read (viewportStreamManager.ts:338-367 @ d6c2daf6). A late row FAILs step 4's count or its wait. It never passes silently.

Not PR A's. The S3 node `saved-here-line-shows-at-a-plain-open-and-save` (ADV-2026-11-29-13 item 6). Nothing here changes it or rests on a change to it. C-E2-1 reads the code at d6c2daf6.

§7. Predicted changes:
- frontends/shell/e2e/conditions.mjs: about 15 to 20 lines, inside A-E;
- frontends/shell/e2e/conditions-baseline.mjs: about 30 to 40 lines. Any overrun of its §7 line is class 8 at the count, and §7 is not edited;
- no product file.

After the ruling. A worker makes the code changes of C-E2-2, C-E1-2 and C-E1-4 in one commit, with the Documentation lines below. The reviewer reads the changed test lines (a narrow read). Then each row runs once, at the head that holds them, in the port's order (ADV-2026-11-29-13 item 1).
```

**Clause checks (code facts, at d6c2daf6)**
1. The only step enqueue sites are App.tsx:1096 (`commitFilterChange`) and :2190 (`handleStyleCommit`). An open records nothing (App.tsx:1085, :1204).
2. NoStep is returned at kernel/src/session_history.rs:417-422. Written is reached only at kernel/src/project/mod.rs:470. Adopt maps to Unwritable at :463-464, and the wire value is at :445-448.
3. The notices are built at saveProject.ts:113-121: SAVED, then WITHHELD when withheld, then the locator notices only for no-canonical-spelling or through-link. Outside maps at resolver.rs:72/:75 and mod.rs:1182. The save folder is conditions.mjs:127, and the copy is under SCRATCH.
4. replaceBatch runs at App.tsx:2250-2257 and conditions.ts:187-203, with the ordinal at :196 and seq at :167. Ordering is at conditions.ts:216-218, and `others` = n−1 at :221-224.
5. The strip comes before Activity: StudioLayout.tsx:388 versus :449. The panels are always rendered (:457-467). The S-3 button is at :392-395.
6. A Clear goes through FilterPanel.tsx:70-73 → :59 → App.tsx:1169-1171 → :1143-1149 → applyFilter :367. On issued, it commits and resets (:398-401).
7. canvas-ceiling ends only by Dismiss or the next open: conditions.ts:47. ownerClear checks routeEnds (:181-183).
8. The raise key is at App.tsx:2479-2487, with the view target at :952-955. The same-key raise does `occurrences+1` (conditions.ts:151-152).
9. A refusal calls `logSessionEvent("canvas-refusal")`, then `onCanvasRefusal`: WorkingCanvas.tsx:1546-1547. The cancel is at App.tsx:2493.
10. The session store resolves from the LOCALAPPDATA variable: engine/src/app_dirs.rs:80-82, :108-110. Its root is session_history.rs:254-255. The folder is made at :484-487. So the scratch override holds the session and project stores.
11. The session log lives under `app_log_dir()`: lib.rs:326-329. Its line format is `<ms> <level> <message>` (state.rs:76) and its file name is `session-<secs>.log` (state.rs:43-47).
12. The suite only launches, never attaches: conditions-baseline.mjs:209-214.

**Findings**
- **F1, Evidence, changes test code (class 2 and then class 9):** C-E2's N-4. See C-E2-1 and C-E2-2. PR A's product code shows no defect.
- **F2, Evidence, changes test code (class 2 and then class 9):** C-E1's H3 cannot be derived. See C-E1-1 and C-E1-2. PR A's product code shows no defect.
- **F3, Evidence, changes test code (class 9):** the LOG_DIR finding. See C-E1-4. No result was affected, because the run went VOID at step 2.
- **F4, Documentation, must be fixed before the merge, changes test text:** the "kept" lines are untrue (conditions-baseline.mjs:224, conditions.mjs:209). They are the worker's text, not the human's. Replacement words:
  - conditions-baseline.mjs:224: `the scratch store (the app's data store) is kept: ${SCRATCH}; the session log read: ${sessionLogPath ?? "none found"}`. Clause checks: data store, app_dirs.rs:80-82; log path, C-E1-4's resolution.
  - conditions.mjs:209: `the scratch store (the app's data store) is kept: ${SCRATCH}; this suite reads no session log`. Clause check: conditions.mjs reads no log anywhere.
- **F5, Documentation, must be fixed before the merge, no code:** MANUAL-WALKTHROUGH.md AF2 (:2084) and AF3a (:2086). The Part's own header says none of these rows is the human's wording. The edits, applied by the worker without a re-gate and listed in the PR body:
  - AF2's Step column: replace "Pan the map once." with "In the Inspector's Filter section, click **Clear**."; replace "Pan once more." with "Pan the map once.".
  - AF2's Expected column: replace "After the first pan" with "After **Clear** the map is cleared and draws again until the refusal, and"; replace "is 2 or more" with "is 2"; replace "After the touch and the second pan" with "After the touch and the pan". Clause checks: C-E1-2, and FilterPanel.tsx:114-115 for the label Clear.
  - AF3a's Expected column: replace the sentence that begins "After the save the strip shows" (up to "one higher.") with "After the save the strip shows `The project was saved.` and the button `1 more in Problems`."; in the next two sentences, change the button's number from 1 to 2, in the Step column too; after "the line `The project was saved.`" insert "and then the line of `MARK_WITHHELD_NOTICE`". The worker byte-copies that line by script from saveProject.ts:29. Also change "with no Dismiss button" to "neither with a Dismiss button". Clause checks: C-E2-1 and C-E2-2. Save notices have no dismissed end (conditions.ts:51), and the Dismiss button exists only on dismissable routes (ConditionView.tsx:54-69). The saved-line text is SAVED_NOTICE, saveProject.ts:27, as the row already has it. The case an operator can reach without these words being true is the S3 node, if it is changed later. That is outside PR A, so it is recorded in the row's source comment.
- **F6, Documentation, must be fixed before the merge:** e2e/README.md:929 and :931 (the worker's draft, per :927). The edits:
  - :929: "with the owner's saved notice and no S-3" becomes "with the owner's saved notice, then its withheld-mark notice, and S-3 at 1"; "with S-3 at 1" becomes "with S-3 at 2"; "and the `.save-notice` row" becomes "and the two `.save-notice` rows".
  - :931: "pans and checks that the same refusal is raised again as one condition (S-5, Problems with one row)" becomes "clicks the Filter panel's Clear, which asks for the open's unrestricted look again, and checks that the same refusal is raised again as one condition (S-5 with {n} 2, no record notice, Problems with one row)"; "when the session log holds" becomes "when this launch's session log, in the app's own log folder, holds after the write"; append "The run is VOID when no session log of this launch holds its own canvas-refusal line."
  - Clause checks: C-E1-2 to C-E1-4 and C-E2-2.
- **F7, Documentation:** the suites' header comments (conditions.mjs:12-15, conditions-baseline.mjs:13-15) change with the code. Each changed line cites Amendment 26.
- **F8, Evidence, not PR A's, a node:** colour-refill.mjs:32 builds a session-log folder under a scratch LOCALAPPDATA in the same way. I did not read its checks here. If it counts log lines, it reads an empty folder.
- **F9, Documentation:** the amendment's line references point at a branch-only head. Before filing it on main, the custodian should check that verify-cites accepts `path:line @ d6c2daf6` with no hash. Round 25 item 2 forbids hashing test text at a branch commit.
- **Architecture:** none. No seam changes; no product code changes.

**Ruled-text clauses the draft makes untrue (no words proposed)**
- ADV-2026-11-29-13 item 4 (b): its premise that the session log is in the scratch store is untrue (lib.rs:326-329; F3).
- Amendment 12 item 2 (ruled as drafted by ADV-2026-11-24-16): its argument, paraphrased, that a second raise needs a pan. In general that is untrue, because a Clear, an Apply or Zoom to layer also issues a stream (C-E1-2), and step 2 now rests on the contrary. It still holds inside step 4's own sequence, so step 4 is unchanged.
- §0.4 H3, §3 row 1, §4's C-E1 and C-E2 rows, and Amendment 4's N-4 are predictions. They are superseded as class 2 by Amendment 26, not edited.

Files: D:/wt/m5a/frontends/shell/e2e/conditions.mjs, D:/wt/m5a/frontends/shell/e2e/conditions-baseline.mjs, D:/wt/m5a/frontends/shell/e2e/README.md, D:/wt/m5a/frontends/shell/MANUAL-WALKTHROUGH.md, D:/wt/read-1129i/governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md (Amendment 26 is appended after Amendment 25).
