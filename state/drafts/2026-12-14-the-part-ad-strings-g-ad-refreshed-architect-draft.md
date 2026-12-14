# The Part AD strings (G-AD): the architect's refreshed draft at 299e5caa

*Filed by the custodian. The report of the architect (Opus), the refresh of the G-AD draft to today's rulings and to main at 299e5caa, under ADV-2026-12-12-08 item 1; by the facts script its first call was at 2026-12-14T11:17:30.240Z and its last at 2026-12-14T11:25:17.002Z, on claude-opus-5-5 alone, its calls Read 64, Grep 52, SubagentHandback 1. Received before 2026-12-14T11:26:37Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (28978 bytes, sha256 f3e1de270e18110c4b34a7216ee340c117990ee6dffa2bedadc15e18c912842b). A draft, not a gate verdict. It goes to the advisor once, with the span check, before any form is committed (ADV-2026-12-12-08 item 1). The draft it refreshes is `state/drafts/2026-12-05-part-ad-seventeen-strings-full-form-architect-draft.md`; the span check run from its section 0 is filed at `state/consults/2026-12-14-the-strings-piece-g-ad-the-span-check-at-1b5a3565-by-the-custodians-script.md`.*

---

G-AD REFRESHED AT 299e5caa: strings 18; untrue clauses 2; places on main 25; open points 7; full form: yes

Read at main @ 299e5caabdd2b7cf296a8aa47fe612c790578e20, in the read worktree D:/wt/read-gad-1214. This is a draft for the advisor, not a gate verdict. The counts in the first line:
- **Strings, 18.** The seventeen of Part AD, plus S-8 (SET_ASIDE_REFUSAL_NOTICE). S-8 is in G-AD because the human approved ADV-2026-12-11-01, and its item 3 says "the strings piece" gives S-8 new words after text-id. I read that piece as the one that carries string 15, which is G-AD.
- **Untrue clauses, 2.**
  - One is open: the first sentence of string 3, on the re-link-after-refusal route (open point 1).
  - One is answered: the second sentence of string 19, in its named style case. ADV-2026-12-06-14 item 3 keeps it as typed, and the form records the case as not covered.
- **Places on main, 25.** 24 change and 1 is kept (§3).

---

## §0. The strings: Old, New and span fragments

Conventions:
- Each Old is the literal's value as main has it, byte-copied from the worktree file and named by file and symbol (verbatim).
- Each New is byte-copied from its filed source and marked verbatim.
- Source A is state/directives/2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-part-ad.md. Each New from it is the text after "<n>: " on the string's own line.
- Unless a row says otherwise, the file is frontends/shell/src/project/reopenNotices.ts.
- Fragments are for the custodian's span check. Each one is verbatim, holds no placeholder, and was searched on main by Grep.
- No string's Old equals its New on main.

**1. S9-own, OPEN_ELSEWHERE_OWN_NOTICE**
- Old (verbatim): `It is the project open in this window, which stays as it is.`
- New (verbatim, source A, string 1): `This project is already open in this window. It was left unchanged.`
- Fragment (verbatim): `which stays as it is.`
- The declaration must stay one double-quoted `export const` literal. stepR4 in e2e/reopen.mjs reads this constant by name, through noticeText's regex.

**2. S10, CHANGED_FILE (built by changedFileNotice)**
- Old (verbatim): `The data differs from what the project recorded when it was saved.{parts} The project was opened on the data as it is now.`
- New (verbatim, source A, string 2): `The project opened with the current data. The data differs from what the project recorded when it was saved.{parts}`
- Fragment (verbatim): `The project was opened on the data as it is now.`

**3. S12, RELINKED_FILE (built by relinkedFileNotice)**
- **Main moved here since 2026-12-05.** Main's Old is now the wording of ADV-2026-11-22-44 item 2, which came with the re-link-after-refusal piece. It is not the text the human sat with.
- Old on main (verbatim): `The file you chose differs from what the project recorded when it was saved.{parts} The project was opened on the file you chose, and it records that file's place when you save it.`
- Old as the 2026-12-05 draft's §2 row 3 has it, read at 4c949646, which is presumably what release/v0.2 shows (verbatim from that draft): `The file you chose differs from what the project recorded when it was saved.{parts} On this machine the project now finds its data at the file you chose.`
- New (verbatim, source A, string 3): `On this machine, the project will now look for its data at the file you chose. That file differs from what the project recorded when it was saved.{parts}`
- Fragments (verbatim):
  - `The file you chose differs from what the project recorded`
  - `The project was opened on the file you chose, and it records that file's place when you save it.`
  - for release/v0.2: `On this machine the project now finds its data at the file you chose.`

**4. FILE_PART (a part of {parts})**
- Old (verbatim): ` In the file: {observed}.`
- New (verbatim, source A, string 4): `File differences: {observed}.`
- The code literal is one space followed by the New. ADV-2026-12-06-14 item 4 keeps the joining space.
- Fragment (verbatim): `In the file:`

**5. ADMISSION_PART (a part of {parts})**
- Old (verbatim): ` In its admission: {admission}.`
- New (verbatim, source A, string 5): `Differences in how the data was opened: {admission}.`
- The code literal is one space followed by the New, as in 4.
- Fragment (verbatim): `In its admission`

**6. S11, NOT_FOUND (built by fileNotFoundNotice)**
- Old (verbatim): `The project's data file was not found where this machine recorded it: {file_name}. Choose the file to re-link it.`
- New (verbatim, source A, string 6): `The data file was not found at its recorded location on this machine: {file_name}. Choose the data file to reconnect it to the project.`
- Fragments (verbatim):
  - `data file was not found where this machine recorded it`
  - `Choose the file to re-link it.` (shared with 7)

**7. S11-none, NOT_FOUND_NONE**
- Old (verbatim): `This machine records no location for the project's data. Choose the file to re-link it.`
- New (verbatim, source A, string 7, with U+2019 in "project’s"): `This machine has no recorded location for the project’s data. Choose the data file to reconnect it to the project.`
- Fragment (verbatim): `This machine records no location for the project's data.`

**9. S16, LINEAGE_NOT_RECORDED_NOTICE**
- Old (verbatim): `A history file found for this project, in its folder or on this machine, is not the one the project file records. It was not read as this project's history.`
- New (verbatim, source A, string 9, with U+2019): `A history file was found in the project folder or on this machine. It does not match the history recorded in the project file, so it was not read as this project’s history.`
- Fragment (verbatim): `A history file found for this project, in its folder or on this machine`

**10. S17, LINEAGE_NOT_KEPT_NOTICE**
- Old (verbatim): `The project file records a history, which this version does not keep. A save of this project will be refused.`
- New (verbatim, source A, string 10): `This version cannot preserve the history recorded in the project file. You cannot save this project in this version.`
- Fragment (verbatim): `A save of this project will be refused.`
- The kernel text "which this version does not keep" in kernel/src/project/mod.rs and in SKP-V0.md is the kernel's own fact. It is not this string, and it stays.

**12. S19, VIEW_NOT_APPLIED (built by viewNotAppliedNotice, which appends a space and `basis`)**
- Old (verbatim): `The saved view was not applied: it was saved in another coordinate space than the one the data is in now. The view was fitted to the data instead.`
- New (verbatim, source A, string 12): `The saved view was not restored because it uses a different coordinate space from the current data. The view was fitted to the data instead.`
- Fragment (verbatim): `it was saved in another coordinate space than the one the data is in now`

**15. R-ENG, ENGINE_REFUSAL_NOTICE**
- On main the line holds text-id's words until G-AD (ADV-2026-12-12-06 item 4; ADV-2026-12-11-01 item 2).
- Old on main (verbatim): `The project was not opened in this window. The open was tried with the claims the project file recorded for the data, if any. None was typed here.`
- Old the human sat with, from the 2026-12-05 draft's §2 row 15 (verbatim from that draft): `The project was not opened in this window. The claims this refusal names are the ones the project file recorded for the data. None was typed here.`
- New (verbatim, from state/directives/2026-12-06-the-humans-message-for-string-15-of-adv-2026-12-06-14-other-words.md, the text after "For string 15 I want instead: "; the same text is the fence of ADV-2026-12-06-34 item 2): `The project was not opened in this window. Any statements about the data came from the project file. None were entered in this window.`
- Fragments (verbatim):
  - `if any. None was typed here.`
  - for release/v0.2: `The claims this refusal names are the ones the project file recorded for the data.`

**15b. S-8, SET_ASIDE_REFUSAL_NOTICE (added by ADV-2026-12-11-01 item 3, approved)**
- Old (verbatim): `The project was not opened in this window. The open was tried with the claims the project file recorded for the data, if any, and with the choice you made here to open it by row position.`
- New (verbatim, from state/consults/2026-12-11-advisor-draft-adv-2026-12-11-01-for-the-humans-approval-string-15-and-text-id-pr-400-not-the-humans-words.md, item 3, its second indented paragraph without its indent; approved in state/directives/2026-12-11-the-humans-message-adv-2026-12-11-01-and-adv-2026-12-10-42-approved.md): `The project was not opened in this window. Any statements about the data came from the project file. You chose in this window to open the file by row position.`
- Fragment (verbatim): `and with the choice you made here to open it by row position.`
- S-8 is not on release/v0.2, which does not hold text-id (ADV-2026-12-11-01 item 2).

**18. S-PANIC, OPEN_PANICKED_NOTICE**
- Old (verbatim): `The open failed inside the application, and this window did not receive the project. The project may stay held until the application is closed.`
- New (verbatim, source A, string 18): `An application error prevented the project from opening in this window. The application may still be holding the project open until you close it.`
- Fragment (verbatim): `The open failed inside the application`

**19. W-TEXT, WORKSPACE_TEXT (built by workspaceTextNotice)**
- Old (verbatim): `Saved text holds characters that do not show, or that change the direction of text, in: {members}. It was applied as saved, and what you see of it may not be all of it.`
- New (verbatim, source A, string 19): `Saved text in {members} contains invisible characters or characters that change the direction of text. The text was applied exactly as saved, so what you see may not show everything it contains.`
- Fragment (verbatim): `Saved text holds characters that do not show`

**20. O-18, COLOUR_BY_NOT_RESTORED (built by colourByNotRestoredNotice)**
- Old (verbatim): `Colour by was not restored: the data does not offer the column {column} for it now. The rest of the saved style was applied. A save now replaces the saved style with the one shown.`
- New (verbatim, source A, string 20): `Colour by was not restored because the column {column} is no longer available for colouring. The rest of the saved style was applied. If you save now, the style shown will replace the saved style.`
- Fragments (verbatim):
  - `Colour by was not restored: the data does not offer the column`
  - `A save now replaces the saved style with the one shown.` (shared with 21)

**21. W-STYLE, STYLE_NOT_APPLIED_NOTICE**
- Old (verbatim): `The saved style was not applied: this version cannot show it. The default style is shown. A save now replaces the saved style with the one shown.`
- New (verbatim, source A, string 21): `This version cannot display the saved style. The default style is shown instead. If you save now, the default style will replace the saved style.`
- Fragment (verbatim): `The saved style was not applied: this version cannot show it.`

**23. O-9, THROUGH_LINK_NOTICE (frontends/shell/src/project/saveProject.ts)**
- Old (verbatim): `The data is inside the project folder, but the path it was opened by reaches it through a link. The project will not find that file on another machine.`
- New (verbatim, source A, string 23): `The data file is inside the project folder, but it was opened through a link. The project will not find that file on another machine.`
- Fragment (verbatim): `the path it was opened by reaches it through a link`

**25. S7, FOLDER_HOLDS_PROJECT_NOTICE (saveProject.ts)**
- Old (verbatim): `The folder already holds a project.`
- New (verbatim, source A, string 25): `This folder already contains a project.`
- Fragment (verbatim): `The folder already holds a project.`
- **The timed first line (ADV-2026-12-13-28 item 5).** It is built in saveProject.ts by `timed` (with saveTimeText), in createProjectSaver's `save`, in the refused branch: `timed(failure.code === FOLDER_HOLDS_PROJECT_CODE ? FOLDER_HOLDS_PROJECT_NOTICE : …)`. PR 373 left it so.
- **What G-AD changes in it:** the constant's literal only. `timed`, saveTimeText and the branch stay as they are. The shown line becomes the human's words, one space, then the time in brackets, as the approved ADV-2026-12-13-27 items 1 and 2 have it.

## §1. Each new clause against main's code

All of this section is paraphrase. Where the 2026-12-05 draft's §2a reading still stands on main, it is restated in one line.

- **1.**
  - (a) True: reopenRefusalPlace gives S9-own only when the refusal's `project` equals heldProject.
  - (b) True: the refusal comes at ProjectLock::try_lock in Projects::open_project, before any write.
- **2.** Both clauses true: the data step opens the file as it is now (data_at, open_under), and reopenApply shows S10 only for a non-empty check without a re-link.
- **3.**
  - **(a) UNTRUE on the re-link-after-refusal route, which ordinary use reaches.**
    - relinkOffer (admission/AdmissionPanel.tsx) offers the re-link when the owner is REOPEN_LOCATOR_REFUSAL_NOTICE. That happens on a `skp.project_target_unresolvable` refusal of a project-relative locator.
    - open_project then opens the chosen file and writes locations.json.
    - At the next open, data_at in kernel/src/project/mod.rs takes the project-relative locator first and never reaches the machine location. Until a save, the project therefore looks at the recorded place in the folder, not at the file chosen. Projects::save re-judges the locators (resolver::judge).
    - KNOWN-LIMITATIONS item 73 states exactly this.
    - S12 shows on this route whenever the chosen file differs from the saved record (reopenApply with relinked true), for example a newer copy of the data chosen at its new place.
    - On the not-found route the clause is true. That route arises only in data_at's machine-location arm, and open_project writes locations.json there.
  - (b) True: the check runs against the re-linked dataset.
- **4, 5.** True: partsOf fills {observed} and {admission}. With the joining space kept, T-6's sentence split holds; I checked it against reopenNotices.test.ts by reading.
- **6, 7.** True: data_at gives NotFound(name) or NotFound(None), and RELINK_CHOICE opens the picker and then the re-link.
- **9.**
  - (a) and (b) true: read_lineage in kernel/src/session_history.rs gives NotTheRecordedOne on a hash or step mismatch, and lineagePlaces shows S16.
  - (c) True: such a file is never returned as the lineage.
- **10.** Both clauses true: Projects::save always writes Lineage::NotKept, and a later save is refused with SaveFailure::LineageNotKept (KNOWN-LIMITATIONS item 71).
- **12.** Both clauses true: view_state gives SavedInAnotherSpace, and reopenApply returns view null.
- **15.** All three clauses true on main.
  - R-ENG shows only for `engine.*` refusals other than engine.cancelled (reopenRefusalPlace), and only for an attempt without the set-aside choice (admitProject).
  - The open's claims are the project file's: crs_assertion and identity come from `file.dataset.admission()` in open_project.
  - OpenProjectRequest (protocol/skp/src/v0/commands.rs) has no claim member, and a reopen opens no form (formFamily null in AdmissionPanel.tsx).
  - This agrees with ADV-2026-12-06-34 item 2.
- **S-8.**
  - Sentence 2 true, as in 15. The set-aside flag is the caller's choice, not a recorded claim (commands.rs doc of `set_aside_file_id`), and sentence 3 names it on its own.
  - Sentence 3 true: admitProject gives S-8 only when the place is R-ENG and `options.setAsideFileId === true`. That flag is set only by the row-position choice's click (the AdmissionPanel.tsx helper whose doc names that click as its only caller).
- **18.**
  - (a) True: in commands.rs, open_project maps a spawn_blocking join error to `open_project_panicked`.
  - (b) True, hedged by "may". The referent was answered by ADV-2026-12-06-14 item 4 (as typed).
- **19.**
  - (a) True: holdsHiddenText.
  - (b) Untrue in the named case only. hiddenTextMembers scans every string of the style, while readStyleDocument may not apply the Colour by, or may apply no style at all. **Answered** by ADV-2026-12-06-14 item 3: the case is recorded as not covered in the form and in the source comment.
  - (c) True.
- **20.** All three clauses true: readStyleDocument sets colourByNotRestored when the column is not among `columns`, and handleSaveProject sends the style shown.
- **21.** All three clauses true: readStyleDocument answers null, and DEFAULT_STYLE_STATE is applied.
- **23.** Both clauses true: judge gives ThroughLink, and the reference is machine-recorded alone.
- **25.** True: Projects::save refuses a first save when anything is at project.spatial's name. The timed suffix is outside the human's words, as approved.
- **Placeholders.** Each New holds each Old placeholder once. None is dropped.

**The map of the 2026-12-05 draft's §2 still holds on main.** Every constant still exists under the same name and file. Where main moved under it:
- **Row 3:** a new Old (ADV-2026-11-22-44 item 2). That draft's §2a row 3, "true on main", is now untrue on the refusal route.
- **Row 15:** a new Old (text-id), with S-8 now beside it on main.
- **Row 25:** now shown with the time (PR 373, merge 905da067). The constant is unchanged.
- **§10's ten waiting branches:** superseded by ADV-2026-12-06-14 item 6.

## §3. The files G-AD changes

**Product: frontends/shell/src/project/reopenNotices.ts.**
- Sixteen literals: strings 1 to 7, 9, 10, 12, 15, S-8, 18 to 21.
- Comments that name the source of the words:
  - the file header, which says whose words the strings are; its "repeats no engine or kernel fact" sentence is open point 6;
  - RELINKED_FILE's doc comment, whose "The last sentence is true for both routes…" no longer applies to any New;
  - the docs of ENGINE_REFUSAL_NOTICE and SET_ASIDE_REFUSAL_NOTICE, which name ADV-2026-11-27-22 as the source of the second sentence.
- Since 2026-12-05: S-8, R-ENG's Old and S12's Old are new or moved.

**Product: frontends/shell/src/project/saveProject.ts.**
- The two literals of 23 and 25.
- The header bullet that says every string is the advisor's.
- PR 373's `timed`, saveTimeText and the header bullet on the time are new since 2026-12-05. They are not changed.

**Tests.**
- reopenNotices.test.ts, test "the changed-file notice names each component". The assertion with the message "an empty list is not named" (verbatim) asserts `.not.toContain("admission")` (verbatim), which goes vacuous with New 5 (open point 3).
- Unchanged, because they reach the strings by constant: App.reopen.test.tsx, openProject.test.ts, AdmissionPanel.test.ts, saveProject.test.ts (lineAt(FOLDER_HOLDS_PROJECT_NOTICE)).
- **Kept:** App.conditions.test.tsx, the comment "OBSERVED AT 12f326aa…" above test C-A8. It holds S19's old prefix (`The saved view was not applied: it wa…`, verbatim) as an observation recorded at its commit (open point 5).

**Suites.**
- e2e/reopen.mjs, stepChanged. Its two literals, Old (verbatim): `"In the file: mtime."` and `"In its admission"`. Proposed New: `"File differences: mtime."` and `"Differences in how the data was opened"`. This place stands since 2026-12-05.
- e2e/admission-remediation.mjs. The const ENGINE_REFUSAL_NOTICE holds text-id's R-ENG words, and TEXTID-C1 (5) compares the shown owner line with it. This place is new since 2026-12-05 (text-id). The New is string 15's New. Its comment names R-ENG by symbol and needs no change.

**Walkthrough (frontends/shell/MANUAL-WALKTHROUGH.md).** Both rows are new since 2026-12-05 (text-id). The New words are mine, not the human's (open point 4).
- **AH7, step column.**
  - Old span (verbatim): `Seen in AH6: the line beside the refusal, whose second sentence is new, "The open was tried with the claims the project file recorded for the data, if any." (S-5, the line a remediation attempt shows when it carries the choice, and S-8, the reopen's refusal after the choice, are not reached by these rows.)`
  - New (draft): `Seen in AH6: the line beside the refusal, "The project was not opened in this window. Any statements about the data came from the project file. None were entered in this window." (S-5, the line a remediation attempt shows when it carries the choice, is not reached by these rows.) S-8 is not reached by these rows either, so read it where it is written: in frontends/shell/src/project/reopenNotices.ts, SET_ASIDE_REFUSAL_NOTICE, "The project was not opened in this window. Any statements about the data came from the project file. You chose in this window to open the file by row position.", shown beside an engine refusal at a reopen, other than a cancel, when the attempt carried your choice to open the file by row position.`
  - Clause check:
    - AH6's first refusal carries no choice, so R-ENG shows (admitProject).
    - S-8's condition is admitProject's.
    - "Other than a cancel" is from reopenRefusalPlace.
- **AH7, expected column.**
  - Old (verbatim): `For each string, the log records either the wording you want in its place, or "keep". None of them is the human's wording.`
  - New (draft): `For S-1, S-2 and S-3, the log records either the wording you want in its place, or "keep"; none of them is the human's wording. For the line beside the refusal and for S-8, both in your words, the log records whether each reads as you meant it.`
  - Clause check: S-1 to S-3 are the advisor's (ADV-2026-11-23-36 item 3, as e2e/admission-remediation.mjs's comment names it). 15 and S-8 are the human's by their words and their approval.
- **AH8, expected column.**
  - Old span (verbatim): `The line beside the refusal reads "The project was not opened in this window. The open was tried with the claims the project file recorded for the data, if any. None was typed here."`
  - New (draft): `The line beside the refusal reads "The project was not opened in this window. Any statements about the data came from the project file. None were entered in this window."`
  - Clause check: AH8 makes no choice, so R-ENG shows.

**KNOWN-LIMITATIONS.md.** No line holds old words of any of the 18 strings.
- Items 71 and 73 and the line on the hive-key fix that says "begins *"The project was not opened in this window."*" paraphrase or quote parts that stay true. No Old/New is owed.
- Item 73 is the evidence for open point 1.

**Not changed: records.** Kernel and protocol texts (the kernel's own facts) and governance forms hold old words. They are records, and they stay. A span-check hit there is expected.

**Line estimate.**
| File | Lines changed | Insertions plus deletions |
|---|---|---|
| reopenNotices.ts | about 26 | |
| saveProject.ts | about 4 | |
| reopenNotices.test.ts | 1 | |
| reopen.mjs | 2 | |
| admission-remediation.mjs | 1 | |
| walkthrough | 2 | |
| **Total** | **about 36, in 6 files** | **about 72** |

**Full form: yes,** by ADV-2026-12-06-40 item 2. Main gives no reason against it, and two reasons for it: an untrue clause of the human's words, and two suites in the piece.

## §4. The open points

1. **The first sentence of string 3 is untrue on the re-link-after-refusal route** (§1 row 3).
   - Where: RELINKED_FILE; data_at; KNOWN-LIMITATIONS item 73.
   - Also: main's Old is ADV-2026-11-22-44 item 2's wording, not what the human sat with. Nothing I read shows that ADV-2026-12-06-14 item 6's last sentence was applied to it, as ADV-2026-12-11-01 applied it to 15.
   - Choices:
     - (a) the advisor brings the clause to the human (ADV-2026-12-12-08 item 3), and G-AD waits;
     - (b) the human accepts it as it stands, and the gap goes in the source comment and on the form;
     - (c) G-AD goes with string 3 left at main's words, and 3 follows in a later piece.
   - Recommendation: (a) now. If the answer would hold the other seventeen past the next keyboard day, (c). No words of mine are proposed for the human's sentence.
2. **S-8's sight.** In the approved ADV-2026-12-11-01 item 3 the human says "I see both lines at a sitting" (verbatim). No walkthrough row reaches S-8.
   - Choices: (a) AH7 reads it where it is written, as in my draft; (b) a new row that provokes a reopen refused after the choice.
   - Recommendation: (a).
3. **The literal "admission" in reopenNotices.test.ts** goes vacuous. This is the 2026-12-05 draft's point 6; no ruling closed it.
   - Choices: (a) replace the literal alone with a span of New 5 (`how the data was opened`); (b) leave it as it is.
   - Recommendation: (a). A test that cannot fail does not stay.
4. **AH7 and AH8's New words** (§3) are mine, not the human's. They are for the advisor's ruling (ADV-2026-12-06-40 item 3; ADV-2026-12-12-08 item 3).
5. **App.conditions.test.tsx's observed-failure comment** holds S19's old prefix.
   - Choices: (a) keep it, as the record of an observation at 12f326aa; the form names it as a known span-check hit; (b) change it.
   - Recommendation: (a). Changing it would falsify a recorded observation.
6. **reopenNotices.ts's header sentence** "A text states the owner's consequence and repeats no engine or kernel fact: engine messages state engine facts, owners state consequences." (verbatim, joined across its comment line break). It is untrue of S10, S16 and S17, old or new. They state the kernel's reported facts: the check and the lineage read.
   - This is the 2026-12-05 draft's point 10. It is not the human's wording.
   - Proposed New: the sentence is deleted, and nothing replaces it. A deletion makes no claim.
   - Recommendation: delete it, in G-AD.
7. **The build gate's suites.** TEXTID-C1 (5) now holds string 15's text.
   - Choices: (a) reopen.mjs and admission-remediation.mjs each run once at the head, with ADV-2026-12-13-28 items 1 and 3 in the brief; (b) reopen.mjs alone, as the 2026-12-05 draft had it.
   - Recommendation: (a).

**The 2026-12-05 draft's open points, and what closed each:**
1. Closed by ADV-2026-12-06-14 item 1 and ADV-2026-12-12-08 item 2.
2. Closed by ADV-2026-12-06-14 item 2, the human's message of 2026-12-06 on string 15, ADV-2026-12-06-34 item 2 and ADV-2026-12-11-01 items 1 and 2.
3. Closed by ADV-2026-12-06-14 item 3.
4. Closed by ADV-2026-12-06-14 item 4.
5. Closed by ADV-2026-12-06-14 item 6, ADV-2026-12-06-34 item 3 and ADV-2026-12-12-08 item 2.
6. Not closed. It is point 3 above.
7. The base question is closed by ADV-2026-12-06-14 item 6 (the base is main). The clause, judged on main, is point 1 above.
8. Closed by ADV-2026-12-06-14 item 6. Main's rows are in §3, and their words are point 4.
9. Closed by ADV-2026-12-06-14 item 6 and ADV-2026-12-06-34 item 3.
10. Not closed. It is point 6 above.
11. Closed by ADV-2026-12-06-14 item 4.
12. Needs no ruling. ADV-2026-12-05-43 item 5 has the script byte-copy each New from the filed message.

## Files read (all under D:/wt/read-gad-1214)

**Whole:**
- state/drafts/2026-12-05-part-ad-seventeen-strings-full-form-architect-draft.md
- the six state/directives files named whole
- the four state/consults files named
- frontends/shell/src/project/reopenNotices.ts
- frontends/shell/src/project/saveProject.ts
- frontends/shell/src/project/openProject.ts
- frontends/shell/src/project/reopenNotices.test.ts

**Items only:** ADV-2026-12-12-06, ADV-2026-12-12-07 and ADV-2026-12-13-28. I opened each whole file but rely only on the named items.

**In part:**
- kernel/src/project/mod.rs: open_project with its doc, data_at, and save's doc
- kernel/src/session_history.rs: read_lineage
- e2e/reopen.mjs: stepChanged
- e2e/admission-remediation.mjs: its constants
- MANUAL-WALKTHROUGH.md: AF0 to AF6, AH2 to AH8, AI1 to AI9
- KNOWN-LIMITATIONS.md: items 70 to 73, and the hive-key fix paragraph with its comment

**By Grep only:**
- AdmissionPanel.tsx
- style/document.ts
- src-tauri/src/commands.rs
- protocol/skp/src/v0/commands.rs
- App.conditions.test.tsx
- saveProject.test.ts
- e2e/README.md
- other shell tests and suites
- the whole worktree outside state/, for the old fragments

## Paths I needed and was not given by name

These are all in the worktree, read under its first bullet ("You may read its files"):
- kernel/src/project/mod.rs
- kernel/src/session_history.rs
- protocol/skp/src/v0/commands.rs
- frontends/shell/src-tauri/src/commands.rs
- frontends/shell/src/admission/AdmissionPanel.tsx
- frontends/shell/src/style/document.ts
- frontends/shell/e2e/admission-remediation.mjs
- frontends/shell/src/App.conditions.test.tsx

## Departures

- I read kernel and protocol files that the brief did not name, to check clauses. They are in the worktree, but outside "the shell's code".
- I made no listing, used no Glob, ran nothing, and read release/v0.2 and the open branches not at all. The span check covers those.
- The first line keeps the brief's form. Branch and commit are on the second line.

REPORT PATH: state/drafts/2026-12-14-the-part-ad-strings-g-ad-refreshed-architect-draft.md

No call was refused.
