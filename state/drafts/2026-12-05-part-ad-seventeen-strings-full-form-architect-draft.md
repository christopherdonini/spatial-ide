*The architect's full form draft for the seventeen strings of Part AD. Its dispatch is noted at 2026-12-05T20:55:06Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-05T21:05:52Z (date -u, the hold note), with the harness's two-space indent removed (29467 bytes, sha256 496492d62a2acf4d177b4ddb64f4871118fef3200f7492ac3ac64bc1205b90c9); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T20:55:01.586Z to 2026-12-05T21:04:15.289Z, the model claude-opus-5-5 only (110 records); tool_use items Glob 6, Read 74, Grep 62 as the script counts them over the records (the completion notice figure was not recorded in the hold note, so the counts stand as the script gives them); no call named the main checkout. No call refused. It is a draft for the advisor, not a gate verdict.*

---

P4 FORM: MAPPED 17 OF 17; TWO-CANDIDATE NUMBERS none on main (15 at the build base only: ENGINE_REFUSAL_NOTICE, with its S-8 sibling on the text-id branches); UNTRUE CLAUSES 15 (second sentence); 19 (second sentence, in one named case); WAITS ON 10 BRANCHES

Read at main 4c949646 (the read checkout D:/wt/read-1205m). This is a draft for the advisor. It is not committed, and it is not a gate verdict.

---

# P4: the seventeen reopen strings the human reworded at the sitting of 2026-12-05 (Part AD), full form (DRAFT)

## Header

- **Authority:** the human's typed answers for Part AD, 2026-12-05, filed at <filed path of the human's Part AD message, not yet on main>. The advisor's rulings under the delegation of 2026-11-13, all paraphrased here: ADV-2026-12-05-43 item 5 (the piece's content); ADV-2026-12-05-47 items 3, 6 and 7 (the class is the full form with both gates; the literal-only test rule; what the piece waits for); ADV-2026-12-05-50 item 3 (the map, to be confirmed by the human). PLAN node: <node id>.
- **Drafted by:** the architect agent, on the custodian's brief, read only, at main 4c949646.
- **Committed before any code.** Nothing of P4 is committed before the human names the copy of the script they sat with, or confirms the map (ADV-2026-12-05-50 item 3). Nothing is committed while the human sits.
- Append-only once committed.

## §0. Disclosure

- The script on main (state/drafts/sitting-script-2026-11-24.md, §3 Block (i) (d)) lists 11 strings in a table and 26 in unnumbered bullets. The human's numbers 1 to 25 are not in it.
- **Hypothesis (paraphrase), with its discriminator:** the human's copy numbered the 26 bullet strings in source-file order. That is reopenNotices.ts from OPEN_ELSEWHERE_OWN_NOTICE to STYLE_NOT_APPLIED_NOTICE (1 to 21), then saveProject.ts's NO_CANONICAL_SPELLING, THROUGH_LINK, SELECTION, FOLDER_HOLDS_PROJECT and NO_VIEW (22 to 26). This order gives the same constant for all seventeen as the meaning does. The numbers the human left out (8, 11, 13, 14, 16, 17, 22, 24) then fall on strings that stand. The discriminator is the human's own copy.
- ADV-2026-11-27-22 item 1 has already replaced the second sentence of ENGINE_REFUSAL_NOTICE on the unmerged text-id branches, and item 2 added an S-8 sibling there. So the Old for 15 on the build base will not be main's Old (see §2 row 15 and open point 2).

## §1. What this form may and may not claim

Paraphrase. Strings and their whose-words comments only. No behaviour change. No wire, kernel, engine or protocol change. No ADR amended. No performance figure. No duration or cancellation wording (ADR-018): no New holds a duration. The wording is the human's. This form records the human's words and does not settle them.

## §2. The change: the map (TO BE CONFIRMED BY THE HUMAN, as a whole)

Each Old is byte-copied from main 4c949646, as its whole declaration line (verbatim). Each New is byte-copied from human-part-ad-answers-2026-12-05.md, the text after "<n>: " (verbatim). The custodian's filing script byte-copies each New from the filed message (ADV-2026-12-05-43 item 5). Unless a row says otherwise, the file is frontends/shell/src/project/reopenNotices.ts.

**1. OPEN_ELSEWHERE_OWN_NOTICE (S9-own).** Old:
```
export const OPEN_ELSEWHERE_OWN_NOTICE = "It is the project open in this window, which stays as it is.";
```
New:
```
This project is already open in this window. It was left unchanged.
```
Non-ASCII: none.

**2. CHANGED_FILE (S10, built by changedFileNotice).** Old:
```
const CHANGED_FILE = "The data differs from what the project recorded when it was saved.{parts} The project was opened on the data as it is now.";
```
New:
```
The project opened with the current data. The data differs from what the project recorded when it was saved.{parts}
```
Non-ASCII: none.

**3. RELINKED_FILE (S12, built by relinkedFileNotice).** Old:
```
const RELINKED_FILE = "The file you chose differs from what the project recorded when it was saved.{parts} On this machine the project now finds its data at the file you chose.";
```
New:
```
On this machine, the project will now look for its data at the file you chose. That file differs from what the project recorded when it was saved.{parts}
```
Non-ASCII: none.

**4. FILE_PART (a part of {parts}).** Old:
```
const FILE_PART = " In the file: {observed}.";
```
New:
```
File differences: {observed}.
```
Non-ASCII: none. The Old begins with a space, which joins it to the sentence before. The New as typed has none (open point 4).

**5. ADMISSION_PART (a part of {parts}).** Old:
```
const ADMISSION_PART = " In its admission: {admission}.";
```
New:
```
Differences in how the data was opened: {admission}.
```
Non-ASCII: none. Same leading-space point as 4.

**6. NOT_FOUND (S11, built by fileNotFoundNotice).** Old:
```
const NOT_FOUND = "The project's data file was not found where this machine recorded it: {file_name}. Choose the file to re-link it.";
```
New:
```
The data file was not found at its recorded location on this machine: {file_name}. Choose the data file to reconnect it to the project.
```
Non-ASCII: none.

**7. NOT_FOUND_NONE (S11-none, built by fileNotFoundNotice).** Old:
```
const NOT_FOUND_NONE = "This machine records no location for the project's data. Choose the file to re-link it.";
```
New:
```
This machine has no recorded location for the project’s data. Choose the data file to reconnect it to the project.
```
Non-ASCII: one, U+2019 (typographic apostrophe) in "project’s". The Old has an ASCII apostrophe there.

**9. LINEAGE_NOT_RECORDED_NOTICE (S16).** Old:
```
export const LINEAGE_NOT_RECORDED_NOTICE = "A history file found for this project, in its folder or on this machine, is not the one the project file records. It was not read as this project's history.";
```
New:
```
A history file was found in the project folder or on this machine. It does not match the history recorded in the project file, so it was not read as this project’s history.
```
Non-ASCII: one, U+2019 in "project’s". The Old has ASCII.

**10. LINEAGE_NOT_KEPT_NOTICE (S17).** Old:
```
export const LINEAGE_NOT_KEPT_NOTICE = "The project file records a history, which this version does not keep. A save of this project will be refused.";
```
New:
```
This version cannot preserve the history recorded in the project file. You cannot save this project in this version.
```
Non-ASCII: none.

**12. VIEW_NOT_APPLIED (S19, built by viewNotAppliedNotice, which appends a space and `basis`).** Old:
```
const VIEW_NOT_APPLIED = "The saved view was not applied: it was saved in another coordinate space than the one the data is in now. The view was fitted to the data instead.";
```
New:
```
The saved view was not restored because it uses a different coordinate space from the current data. The view was fitted to the data instead.
```
Non-ASCII: none.

**15. ENGINE_REFUSAL_NOTICE (R-ENG).** Old on main:
```
export const ENGINE_REFUSAL_NOTICE = "The project was not opened in this window. The claims this refusal names are the ones the project file recorded for the data. None was typed here.";
```
New:
```
The project was not opened in this window. The statements about the data named in this refusal came from the project file. None were entered in this window.
```
Non-ASCII: none. Two candidates at the build base only: on the text-id branches R-ENG's Old is the advisor's ADV-2026-11-27-22 item 1 text, and S-8 stands beside it. The human's copy showed main's text (open point 2).

**18. OPEN_PANICKED_NOTICE (S-PANIC).** Old:
```
export const OPEN_PANICKED_NOTICE = "The open failed inside the application, and this window did not receive the project. The project may stay held until the application is closed.";
```
New:
```
An application error prevented the project from opening in this window. The application may still be holding the project open until you close it.
```
Non-ASCII: none.

**19. WORKSPACE_TEXT (W-TEXT, built by workspaceTextNotice).** Old:
```
const WORKSPACE_TEXT = "Saved text holds characters that do not show, or that change the direction of text, in: {members}. It was applied as saved, and what you see of it may not be all of it.";
```
New:
```
Saved text in {members} contains invisible characters or characters that change the direction of text. The text was applied exactly as saved, so what you see may not show everything it contains.
```
Non-ASCII: none.

**20. COLOUR_BY_NOT_RESTORED (O-18, built by colourByNotRestoredNotice).** Old:
```
const COLOUR_BY_NOT_RESTORED = "Colour by was not restored: the data does not offer the column {column} for it now. The rest of the saved style was applied. A save now replaces the saved style with the one shown.";
```
New:
```
Colour by was not restored because the column {column} is no longer available for colouring. The rest of the saved style was applied. If you save now, the style shown will replace the saved style.
```
Non-ASCII: none.

**21. STYLE_NOT_APPLIED_NOTICE (W-STYLE).** Old:
```
export const STYLE_NOT_APPLIED_NOTICE = "The saved style was not applied: this version cannot show it. The default style is shown. A save now replaces the saved style with the one shown.";
```
New:
```
This version cannot display the saved style. The default style is shown instead. If you save now, the default style will replace the saved style.
```
Non-ASCII: none.

**23. THROUGH_LINK_NOTICE (O-9), frontends/shell/src/project/saveProject.ts.** Old:
```
export const THROUGH_LINK_NOTICE = "The data is inside the project folder, but the path it was opened by reaches it through a link. The project will not find that file on another machine.";
```
New:
```
The data file is inside the project folder, but it was opened through a link. The project will not find that file on another machine.
```
Non-ASCII: none. NO_CANONICAL_SPELLING_NOTICE (S18) is the only other "inside the project folder" string. By meaning, 23 is the link string.

**25. FOLDER_HOLDS_PROJECT_NOTICE (S7), saveProject.ts.** Old:
```
export const FOLDER_HOLDS_PROJECT_NOTICE = "The folder already holds a project.";
```
New:
```
This folder already contains a project.
```
Non-ASCII: none.

### §2a. Each new clause against the code at main (paraphrase; places are named by symbol)

- **1.** (a) "already open in this window": true. reopenRefusalPlace shows it only for skp.project_open_elsewhere when the refusal's `project` equals App's heldProject. heldProject is the identity of the current admitted open, set from the save response or from opened.project; Projects::open_project refuses OpenElsewhere at ProjectLock::try_lock. (b) "left unchanged": true. runAdmitPath's refused branch sets only the panel's state and calls neither onAdmitted nor onReopened. open_project refuses at the lock, before its folders.json write and before a copy's replace. Placeholders: none, before or after.
- **2.** (a) "opened with the current data": true. The data step opens the file at its location now (data_at, host.open_under). (b) "differs from what the project recorded when it was saved": true. DatasetRef::check compares the reference bound at save with the reopened dataset. reopenApply shows the notice only when the check is non-empty and there was no re-link. {parts} is filled by changedFileNotice and partsOf. Nothing dropped.
- **3.** (a) "will now look for its data at the file you chose": true on main. A re-link is offered only after not_found, and data_at returns not_found only on the machine-store path, so the project carries no project-relative locator. open_project then writes locations.json with the re-link path, and the next reopen's data_at reads it. Cannot say at the build base: if cut/relink-after-refusal offers a re-link where a project-relative locator exists, data_at prefers that locator next time (open point 7). (b) "That file differs…": true. The check runs against the re-linked dataset. When only the admission differs, "file differs" covers the admission, as the Old did. {parts} is filled. Nothing dropped.
- **4.** "File differences": true. `observed` holds the descriptor's components that differ (size, mtime, footer-length, footer-hash; ObservedChange). {observed} is filled by partsOf and joined by a comma and a space.
- **5.** "Differences in how the data was opened": true. `admission` names `crs` and/or `identity` where the recorded claims differ from the reopened dataset's admitted CRS and identity source (DatasetRef::check). {admission} is filled by partsOf.
- **6.** (a) "not found at its recorded location on this machine": true. data_at gives NotFound with the last name of the locations.json path when that path's metadata is NotFound. {file_name} is filled by fileNotFoundNotice; it is the bounded last name, not a path. (b) "Choose the data file to reconnect it": true. RELINK_CHOICE opens the file picker, then the re-link call, which writes locations.json.
- **7.** (a) "no recorded location": true. data_at gives NotFound(None) when locations.json is absent or has no entry for the dataset. A recorded path with no last name would also give None; that is outside ordinary use. (b) True, as in 6.
- **9.** (a) "A history file was found in the project folder or on this machine": true. lineagePlaces shows it on `not-the-recorded-one` for the folder's `.spatial/lineage.jsonl` or the machine folder's `previous-lineage.jsonl` (read_lineage). (b) "does not match the history recorded in the project file": true. The hash and step count against the member (read_lineage, is_member). (c) "not read as this project's history": true. Neither such file is returned as the lineage.
- **10.** (a) "cannot preserve the history recorded": true. Shown only when the member is Kept (read_lineage gives previous_file only then), and Projects::save always writes Lineage::NotKept. (b) "You cannot save this project in this version": true. The saver adopts the reopened open, and a later save reads the folder's file and refuses with SaveFailure::LineageNotKept.
- **12.** (a) "not restored because it uses a different coordinate space from the current data": true. view_state gives SavedInAnotherSpace when space_of(ds) differs from the saved space. A difference of provenance or definition alone counts as different, as in the Old, and the appended `basis` names both spaces. (b) "fitted to the data instead": true. reopenApply returns view null, so App's admitted effect takes no saved view and the first look's fit runs. The appended basis is kept, because the builder is unchanged.
- **15.** (a) "not opened in this window": true (the refused outcome; the lock is freed on return). (b) "The statements about the data named in this refusal came from the project file": **UNTRUE** where the refusal names a fact of the file. reopenRefusalPlace puts R-ENG beside every `engine.*` code except engine.cancelled. One is engine.source_changed, whose detail comes from engine_error_of_pre_admission_signal in kernel/src/skp.rs: a notification about the source, not a statement from the project file. The human met that case at AD2, in ordinary use. ADV-2026-11-27-22 items 1 and 2 already found the same substance untrue for a refusal naming the file's own id column. (c) "None were entered in this window": true on main. OpenProjectRequest has no claim member, and a reopen refusal opens no form (runAdmitPath, formFamily null).
- **18.** (a) "An application error prevented the project from opening in this window": true. The open_project command in src-tauri commands.rs maps a spawn_blocking join error (a panic) to skp.open_project_panicked. (b) "may still be holding the project open until you close it": true if "it" is read as the application. That is hedged, as the Old was, and the doc's "promises no free lock" still holds. If "it" is read as the project, the window offers no way to close it (open point 11).
- **19.** (a) "invisible characters or characters that change the direction of text": true as the Old's "do not show". holdsHiddenText matches Cc and Bidi_Control (shownText.ts). {members} is filled by workspaceTextNotice. (b) "The text was applied exactly as saved": true for the filter and the clauses, which apply whole (handleReopened; item 5 (k)). **UNTRUE in one named case:** the style member when O-18 or W-STYLE shows beside it. readStyleDocument then does not apply the Colour by column text, or applies none of the style, yet W-TEXT names `style`, because hiddenTextMembers scans every string of the saved style. Reached when data has a column name holding a control or bidi character, Colour by is set on it, and the column is gone at the reopen. The Old's "It was applied as saved" had the same reach (open point 3). (c) "may not show everything it contains": true.
- **20.** (a) "{column} is no longer available for colouring": true. readStyleDocument sets colourByNotRestored when the column is not among projectionFor(describe), the columns offered for Colour by. "No longer" holds for a style this version wrote. {column} is filled. (b) "The rest … was applied": true (readStyleDocument). (c) "If you save now, the style shown will replace the saved style": true. handleSaveProject sends the current style, and Projects::save rewrites project.spatial whole.
- **21.** (a) "cannot display the saved style": true. readStyleDocument answers null, and the writer always writes what it reads, so this is met only by a style this version did not write. (b) "default style is shown instead": true (DEFAULT_STYLE_STATE). (c) "If you save now, the default style will replace the saved style": true at "now".
- **23.** (a) "inside the project folder, but it was opened through a link": true. judge gives Why::ThroughLink only after containment and the canonical-spelling check pass, when reached_through_link holds. (b) "will not find that file on another machine": true. The reference carries machine-recorded alone, so another machine has no locations.json entry for it.
- **25.** "This folder already contains a project": true as the Old. Projects::save refuses a first save when anything at all is at project.spatial's name (symlink_metadata). That is the 1c form's Amendment 76 item 5 (b) case, outside ordinary use and routed to the docs lane.
- **Placeholders:** every placeholder a New holds ({parts} in 2 and 3, {observed}, {admission}, {file_name}, {members}, {column}) is filled at that constant by its builder. No Old placeholder is dropped. Each New holds each placeholder once, and String.replace replaces the first match.

## §3. What changes, and nothing else

On main the piece touches four files.
1. reopenNotices.ts: the fifteen literals of rows 1 to 21, and the header comment that says whose words they are (they become the human's, typed 2026-12-05, filed at <path>).
2. saveProject.ts: the literals of 23 and 25, and the header bullet that says whose words its strings are.
3. reopenNotices.test.ts, test "the changed-file notice names each component", the assertion whose message is "an empty list is not named". Its literal alone changes (open point 6). Verbatim:
```
    expect(changedFileNotice({ observed: ["mtime"], admission: [] }), "an empty list is not named").not.toContain("admission");
```
   With the New, the word "admission" is no longer in any part, so the assertion could never fail. The literal is replaced by a span of New 5.
4. frontends/shell/e2e/reopen.mjs, function stepChanged, its two literals (open point 5). Verbatim:
```
  if (!text.includes("In the file: mtime.")) throw new Error(`the notices read ${JSON.stringify(notices)}, expected S10 naming mtime`);
  if (text.includes("In its admission")) throw new Error(`the notices read ${JSON.stringify(notices)}, expected no admission part`);
```

Not changed:
- Every other unit test reaches these strings through the exported constants and builders: App.reopen.test.tsx, openProject.test.ts, saveProject.test.ts, document.test.ts. stepR4 in reopen.mjs reads OPEN_ELSEWHERE_OWN_NOTICE from the source by name.
- openProject.ts and AdmissionPanel.tsx hold no literal of the seventeen on main.

Elsewhere on main:
- **Walkthrough:** no row of MANUAL-WALKTHROUGH.md quotes an old text of the seventeen. Part AD's AD5 quotes OPEN_ELSEWHERE_OTHER_NOTICE, which stands. Rows at the build base are to be searched again and listed (open point 8).
- **Kernel, protocol and KNOWN-LIMITATIONS:** none holds an old text. The kernel's SaveFailure and lineage Display texts and SKP-V0's refusal table are the kernel's own facts in other words, and they stay. KNOWN-LIMITATIONS.md has no match.
- **e2e:** reopen.mjs, as above. This widens the piece beyond the file set in the custodian's branch list, so it goes to the advisor.

## §4. Tests, and the mutation per new test

No test is added. Two tests change in their literal alone, as listed in §3. Mutations: none owed. Paraphrase: the reviewer checks that each changed assertion still fails when its part is wrongly present, by applying a one-line change to partsOf and reverting it, recorded as an observation only if it is actually run.

## §5. Predictions, declared unchanged, invalidators, falsification

- **Predicted:** the shell's verify passes with only §3's changes. The T-6 sentence split holds only if 4 and 5 keep a separating space (open point 4). The reopen e2e suite's stepChanged passes with §3's literal changes. Wrong is a result.
- **Declared unchanged:** every builder, every routing (reopenRefusalPlace, lineagePlaces, reopenApply), every other string, every kernel file.
- **Invalidators** (stop and go to the advisor):
  - an Old at the build base that differs from main's (expected for 15);
  - a clause untrue at the base (re-read 3 and 15);
  - a test that fails for a reason other than a listed literal;
  - any other file holding an old text at the base.
- **Falsification:** the human names a copy whose numbers map otherwise.

## §6. Instruments

Assertions only. No measurement.

## §7. Declared values and ceilings

No constant is added. Line budget, as **estimates**:
- reopenNotices.ts about 19 lines changed (15 literals plus the header), about 38 by insertions plus deletions;
- saveProject.ts about 4, about 8;
- reopenNotices.test.ts 1, 2;
- e2e/reopen.mjs 2, 4.
- **Total about 52, across 4 files on main**, plus <n> walkthrough lines at the base, counted apart under the 1c form's Amendment 75 item 3 reading. This is inside §21c's bounds; the class is full by ADV-2026-12-05-47 item 3. Declared ceiling: <ceiling>.

## §8. Block-on-sight

1. Any byte of a New that differs from the filed message, U+2019 in 7 and 9 included (none normalised to ASCII).
2. A placeholder dropped or doubled.
3. A change outside §3's list.
4. A test assertion changed beyond its literal.
5. A walkthrough row at the base that quotes an old text and is left as it is.
6. The leading space of 4 and 5 handled other than as the advisor rules.
7. A clause found untrue that is reworded rather than sent to the advisor.

## §9. Gates

- **Gates.** The architect and the reviewer each gate the form, then the build (ADV-2026-12-05-47 item 3). Each reads each new clause against the code at the base. A clause found untrue goes to the advisor unreworded.
- **Posture.** Each gate says, for each of the three, "changes nothing", "changes" (with where) or "cannot say":
  - (a) what docs/09 covers;
  - (b) how the data plane admits a consumer (ADR-019, ADR-020);
  - (c) what the page may call: the app's commands and the files under capabilities/.
- **Expected (paraphrase):** all three "changes nothing", because only literals and comments change.
- **Suites and Operator.** The shell's verify, and the reopen e2e suite once at the head. The human's sight of the seventeen is the sitting already held; no new row.

## §10. Amendments

Opens empty.

**The 1c form's record (not this form's):** the 1c form records, with the result log, that step 2's sight of its strings was held on 2026-12-05 for the strings the human answered on (ADV-2026-12-05-43 item 6; ADV-2026-11-21-14 item 8).

**What it waits for (ADV-2026-12-05-47 item 7).** One piece, not split. It is built on the last of these held branches to merge, and merges after it (from the custodian's branch file, AD-17 entries):
1. cut/a-second-save-is-announced
2. cut/b2-piece-1c-step-3-recovery-offer
3. cut/colour-by-refill-keeps-the-view
4. cut/identity-declaration-route-for-session-tier
5. cut/relink-after-refusal
6. cut/shell-migration-milestone-5-pr-a
7. cut/shell-migration-milestone-5-pr-b
8. cut/shell-scale-display
9. cut/text-id-opens-for-the-session-by-row-position
10. cut/text-id-reopen-with-a-recorded-declaration

Add any unmerged branch whose own commits change e2e/reopen.mjs. On release/v0.2, nothing goes without the human's word.

---

## Open points

1. The whole map is for the human to confirm, or the human names their copy (ADV-2026-12-05-50 item 3). The source-order hypothesis is in §0.
2. 15's second sentence is untrue where an engine refusal names a fact of the file (engine.source_changed at AD2; engine_error_of_pre_admission_signal). ADV-2026-11-27-22 items 1 and 2 already replaced that substance, and added S-8, on the text-id branches, so the base's Old differs from what the human saw. To the human (ADV-2026-12-05-47 item 3).
3. 19's second sentence is untrue for the style member when O-18 or W-STYLE shows beside it (readStyleDocument, hiddenTextMembers). The Old had the same reach. The advisor judges the reach (ADV-2026-12-05-47 item 3; AUTONOMY §31).
4. 4 and 5 were typed without the Old's joining leading space. Without it, the notices run together ("saved.File differences") and T-6's sentence split fails. The advisor rules whether the space stays as code outside the human's words (ADV-2026-12-05-43 item 5, "each character as typed").
5. e2e/reopen.mjs's stepChanged holds two old fragments. This widens the piece beyond the branch list's file set, and its branches must be added (ADV-2026-12-05-47 items 6 and 7).
6. reopenNotices.test.ts's literal "admission" would go vacuous. Confirm it counts as a test line holding an old text, changed in that literal alone (ADV-2026-12-05-47 item 6).
7. 3's first sentence cannot be judged at the base. cut/relink-after-refusal may offer a re-link where data_at prefers a project-relative locator next time. The base gates re-read it (ADV-2026-12-05-47 item 3).
8. On main no walkthrough row quotes any of the seventeen. P4 touches the walkthrough only through rows the held branches add. The waits rest on that (ADV-2026-12-05-47 item 7).
9. Of the 10 branches, by main's own file set only 4 change P4's source files (a-second-save-is-announced, relink-after-refusal and the two text-id branches). The list's wider file set (saveProject.test.ts, AdmissionPanel.*, openProject.ts) is not changed by P4 on main (ADV-2026-12-05-45 item 5; ADV-2026-12-05-47 item 7).
10. reopenNotices.ts's header claims a text "repeats no engine or kernel fact". The gates check whether that holds under 9 and 15 (Documentation).
11. 18's "until you close it" has two possible referents (the application or the project). It is true only as the application (Documentation; the human's wording, so it goes to the advisor).
12. I could not check trailing whitespace or line endings in the answers file. The filing script asserts them (ADV-2026-12-05-43 item 5).

## Files read

- D:/wt-data/p4form-1205/ref: human-part-ad-answers-2026-12-05.md, ADV-2026-12-05-43.md, ADV-2026-12-05-45.md, ADV-2026-12-05-47.md, ADV-2026-12-05-50.md, own-commit-branches-strings-pieces.txt, SIZES.txt: each whole.
- Under D:/wt/read-1205m, whole:
  - frontends/shell/src/project/reopenNotices.ts
  - frontends/shell/src/project/saveProject.ts
  - frontends/shell/src/project/openProject.ts
  - frontends/shell/src/project/shownText.ts
  - frontends/shell/src/project/reopenNotices.test.ts
  - docs/PREREGISTRATION-TEMPLATE.md
- Under D:/wt/read-1205m, in part:
  - frontends/shell/src/App.tsx: the reopen and save state, handleReopened, heldProject, handleSaveProject, the notice strip, the reopen-view effect.
  - frontends/shell/src/admission/AdmissionPanel.tsx: runAdmitPath to handleRelink.
  - frontends/shell/src/skp/types.ts: the reopen types, by search.
  - frontends/shell/src/style/document.ts: readStyleDocument, by search.
  - frontends/shell/src-tauri/src/commands.rs: the open_project command.
  - frontends/shell/e2e/reopen.mjs: noticeText, stepR4 to stepChanged.
  - kernel/src/project/mod.rs: SaveFailure, save, the reopen types, open_project, open_error_of, opened_of, asks, data_at, view_state.
  - kernel/src/project/resolver.rs: header to judge.
  - kernel/src/dataset_ref.rs: header, Admission, RefCheck, check.
  - kernel/src/session_history.rs: the lineage types and read_lineage.
  - kernel/src/skp.rs: engine_error_of_pre_admission_signal.
  - state/drafts/sitting-script-2026-11-24.md: §3 Block (i), and the headings by search.
  - frontends/shell/MANUAL-WALKTHROUGH.md: Part AD's rows, and searches.
  - governance/AUTONOMY.md: §21c.
  - governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md: Amendments 73 to 77.
  - state/directives ADV-2026-11-27-22: items 1 to 3.
  - governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md: its posture paragraph.
- By search only: KNOWN-LIMITATIONS.md, kernel/tests, protocol, engine, frontends/shell e2e and test files.

REPORT PATH: state/drafts/2026-12-05-part-ad-seventeen-strings-full-form-architect-draft.md

No call was refused.
