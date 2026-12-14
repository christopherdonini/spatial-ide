# G-AD's twin on release/v0.2, the Part AD strings (preregistration, full form)

## Header
- **Authority.**
  - PLAN node `strings-g-ad-twin-on-release-v0-2`, proposed 2026-12-14, made under ADV-2026-12-06-40 item 5 and ADV-2026-12-14-03 item 11.
  - The human's words and approvals are as in G-AD's Header: source A (the human's answers at the sitting of 2026-12-05, Part AD), and the human's message for string 15 (ADV-2026-12-06-34 item 2).
  - Item 7 of ADV-2026-12-06-14 is the human's: the advisor's draft that the human approved in their message filed at `state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md`. Verbatim, the whole item, one line, copied by script from `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md` at cac0047a6351c7a2f5222729dfc47cca371d42e0 (sha256 of the line with its newline 1dc77cef14a98c69cfa5931a570048661d8a8e28b1c9e540baaeef0c557e4872):

````text
7. **They go into v0.2,** as my ruling of 2026-10-23 has it for the strings sighted at the sitting: each group as a piece of its own against `release/v0.2`, with its form and gates, changing those strings and what holds their words, and nothing else. AC10's 13 to 20 are the kernel's own refusal messages, so in v0.2 they change what the kernel sends as well as what the app shows. The advisor checks and merges each piece as ADV-2026-11-26-21 item 1 has it.
````

  - The other rulings are as in G-AD's Header and amendments: ADV-2026-12-14-03, -14-05, -14-08, -12-12-08, -12-06-40, -12-13-28 and -12-12-25. None of them is the human's words.
- **Grounds.** Architecture (ADV-2026-11-18-02 item 2 (b)). On the branch the piece changes fifteen strings the user is shown at a reopen and a save, most of them in the human's own words.
- **Drafted by** the architect, from the reads listed at the end of this report.
- **Base.**
  - The branch is cut from `origin/release/v0.2` at 4c7f9dd5, or at its head when it is cut. The PR body names that head.
  - No merge of main and no record path. The form and its amendments go on main, and the branch carries no form.
  - The advisor checks and merges the twin (ADV-2026-11-26-21 item 1). The sitting folder is not touched (ADV-2026-12-06-40 item 5).
- **Order.**
  1. The form goes on main.
  2. The custodian runs the span check again for release/v0.2 at the form's commit, with the open PRs into release/v0.2.
  3. Then the build. No code is written before steps 1 and 2 are done.
- **Append-only** and **Turn:** as in G-AD's Header.

## §0. Disclosure

### 0.1 The strings
- **Conventions:** as in G-AD's §0.1. Each Old below is the whole declaration line, verbatim from the branch at 4c7f9dd5. Each New is verbatim from G-AD's form §0.1 at 7c769820, which copies it from its filed source.
- **What is the same.** Every Old but string 15's is byte-identical to G-AD's §0.1 Old, by my read. No hash was run.
- **What differs from main.**
  - **S-8 has no place on the branch.** No `SET_ASIDE_REFUSAL_NOTICE`, no `setAsideFileId`, and no row-position choice (Grep: no hit in product files, tests, suites, the walkthrough or KNOWN-LIMITATIONS).
  - **The timed first line of string 25 is absent** (G-AD §0.3 does not arise). `createProjectSaver`'s `save` returns `FOLDER_HOLDS_PROJECT_NOTICE` as it is.
  - **String 15's Old** is the text the human sat with, not main's text-id wording. Its doc comment is the one-line text in §2.2.
  - **Strings 3 and 19** are not the twin's (G-AD §0.2 and Amendment 1). Their lines stay as the branch has them.

**1. S9-own, `OPEN_ELSEWHERE_OWN_NOTICE`.** Old, verbatim:
````text
export const OPEN_ELSEWHERE_OWN_NOTICE = "It is the project open in this window, which stays as it is.";
````
New, verbatim:
````text
This project is already open in this window. It was left unchanged.
````

**2. S10, `CHANGED_FILE`.** Old, verbatim:
````text
const CHANGED_FILE = "The data differs from what the project recorded when it was saved.{parts} The project was opened on the data as it is now.";
````
New, verbatim:
````text
The project opened with the current data. The data differs from what the project recorded when it was saved.{parts}
````

**4. `FILE_PART`.** Old, verbatim:
````text
const FILE_PART = " In the file: {observed}.";
````
New, verbatim. The literal is one space followed by this text (G-AD §0.1):
````text
File differences: {observed}.
````

**5. `ADMISSION_PART`.** Old, verbatim:
````text
const ADMISSION_PART = " In its admission: {admission}.";
````
New, verbatim, with one space before it as in 4:
````text
Differences in how the data was opened: {admission}.
````

**6. S11, `NOT_FOUND`.** Old, verbatim:
````text
const NOT_FOUND = "The project's data file was not found where this machine recorded it: {file_name}. Choose the file to re-link it.";
````
New, verbatim:
````text
The data file was not found at its recorded location on this machine: {file_name}. Choose the data file to reconnect it to the project.
````

**7. S11-none, `NOT_FOUND_NONE`.** Old, verbatim:
````text
const NOT_FOUND_NONE = "This machine records no location for the project's data. Choose the file to re-link it.";
````
New, verbatim, with U+2019:
````text
This machine has no recorded location for the project’s data. Choose the data file to reconnect it to the project.
````

**9. S16, `LINEAGE_NOT_RECORDED_NOTICE`.** Old, verbatim:
````text
export const LINEAGE_NOT_RECORDED_NOTICE = "A history file found for this project, in its folder or on this machine, is not the one the project file records. It was not read as this project's history.";
````
New, verbatim, with U+2019:
````text
A history file was found in the project folder or on this machine. It does not match the history recorded in the project file, so it was not read as this project’s history.
````

**10. S17, `LINEAGE_NOT_KEPT_NOTICE`.** Old, verbatim:
````text
export const LINEAGE_NOT_KEPT_NOTICE = "The project file records a history, which this version does not keep. A save of this project will be refused.";
````
New, verbatim:
````text
This version cannot preserve the history recorded in the project file. You cannot save this project in this version.
````

**12. S19, `VIEW_NOT_APPLIED`.** Old, verbatim:
````text
const VIEW_NOT_APPLIED = "The saved view was not applied: it was saved in another coordinate space than the one the data is in now. The view was fitted to the data instead.";
````
New, verbatim:
````text
The saved view was not restored because it uses a different coordinate space from the current data. The view was fitted to the data instead.
````

**15. R-ENG, `ENGINE_REFUSAL_NOTICE`.**
- The Old differs from main's Old before G-AD. It equals G-AD §0.1's "Old the human sat with", by my read.
- Old, verbatim:
````text
export const ENGINE_REFUSAL_NOTICE = "The project was not opened in this window. The claims this refusal names are the ones the project file recorded for the data. None was typed here.";
````
- New, verbatim. It is the human's message for string 15, as G-AD §0.1 copies it:
````text
The project was not opened in this window. Any statements about the data came from the project file. None were entered in this window.
````

**S-8.** It has no place on the branch, so the twin has no S-8 string.

**18. S-PANIC, `OPEN_PANICKED_NOTICE`.** Old, verbatim:
````text
export const OPEN_PANICKED_NOTICE = "The open failed inside the application, and this window did not receive the project. The project may stay held until the application is closed.";
````
New, verbatim:
````text
An application error prevented the project from opening in this window. The application may still be holding the project open until you close it.
````

**20. O-18, `COLOUR_BY_NOT_RESTORED`.** Old, verbatim:
````text
const COLOUR_BY_NOT_RESTORED = "Colour by was not restored: the data does not offer the column {column} for it now. The rest of the saved style was applied. A save now replaces the saved style with the one shown.";
````
New, verbatim:
````text
Colour by was not restored because the column {column} is no longer available for colouring. The rest of the saved style was applied. If you save now, the style shown will replace the saved style.
````

**21. W-STYLE, `STYLE_NOT_APPLIED_NOTICE`.** Old, verbatim:
````text
export const STYLE_NOT_APPLIED_NOTICE = "The saved style was not applied: this version cannot show it. The default style is shown. A save now replaces the saved style with the one shown.";
````
New, verbatim:
````text
This version cannot display the saved style. The default style is shown instead. If you save now, the default style will replace the saved style.
````

**23. O-9, `THROUGH_LINK_NOTICE`, in `saveProject.ts`.** Old, verbatim:
````text
export const THROUGH_LINK_NOTICE = "The data is inside the project folder, but the path it was opened by reaches it through a link. The project will not find that file on another machine.";
````
New, verbatim:
````text
The data file is inside the project folder, but it was opened through a link. The project will not find that file on another machine.
````

**25. S7, `FOLDER_HOLDS_PROJECT_NOTICE`, in `saveProject.ts`.** Old, verbatim:
````text
export const FOLDER_HOLDS_PROJECT_NOTICE = "The folder already holds a project.";
````
New, verbatim:
````text
This folder already contains a project.
````

### 0.2 Strings 3 and 19
- Both are out of the twin, as on main.
- **String 3.** `RELINKED_FILE` on the branch is the text the human sat with, byte-identical to G-AD §0.2's "Old the human sat with", by my read. It has no doc comment of its own.
- **String 19.** W-TEXT's literal and its builder's doc are as on main before G-AD. `hiddenTextMembers` is the same code as main's, so the same untrue clause stands in the same two cases.
- Open point 8 has one fact for the advisor about string 3.

### 0.3 The span check
- **Places on the branch that hold a G-AD Old.** I searched by Grep for one fragment of each Old over the branch's tree, with `governance/`, `state/` and `site/` left out as records:
  - `reopenNotices.ts`: the thirteen constants;
  - `saveProject.ts`: the two constants, and the doc comment above string 23 (a known hit, as G-AD §2.5);
  - `e2e/reopen.mjs`: the two literals in `stepChanged`.
- **No branch file holds a G-AD Old that main's did not.**
- **Places that main had and the branch does not:**
  - `e2e/admission-remediation.mjs`'s R-ENG copy: on the branch the suite has no reopen step;
  - walkthrough Part AH: the branch has Parts AA to AD only;
  - the comments over C-A8: there is no C-A8 on the branch;
  - S-8 and test `a_reopen_refused_after_the_choice_names_the_choice`;
  - the KNOWN-LIMITATIONS lines that main's span check named.
- **KNOWN-LIMITATIONS on the branch** holds no Old.
  - Item 71's "a line says that a save of it will be refused" is a paraphrase, and it stays true of New 10.
  - The hive-key item quotes only R-ENG's first sentence, which does not change.
- **Open PRs.** The custodian's rerun reads the open PRs into release/v0.2 (as in the G-ST twin's Amendment 1 item 13).

### 0.4 No other disclosure
- No test was run.
- Not read on the branch: the kernel (`kernel/src/project/`, `session_history.rs`), the protocol, and the CI workflows. The clauses that rest on them are marked in §2.1.

## §1. What this preregistration may and may not claim
As G-AD's §1, with these differences:
- **May claim:**
  - "the sixteen literals" becomes "the fifteen literals of §0.1".
  - The e2e bullet becomes: `e2e/reopen.mjs` read New 1, and the spans of New 4 and New 5, in the running app.
- **May not claim:**
  - drop the clauses on strings 3, 19 and S-8 (none is the twin's);
  - add: that any suite reads New 15 in the running app on the branch (D-8);
  - "anything about release/v0.2" becomes "anything about main".
- **The piece changes** strings, two comments, one test literal and one suite's two literals, and nothing else. It makes no walkthrough change.

## §2. The change, stated before it is applied

### 2.1 Each clause against the branch's code
Marks used in the table:
- **read:** I read the symbol on the branch.
- **KL n:** the branch's KNOWN-LIMITATIONS item n states it, and its comment names the kernel symbol.
- **carried:** G-AD's reading at main. The kernel and protocol were not read on the branch.

| string | clause | on the branch | place |
|---|---|---|---|
| 1 | "already open in this window" | True. Given only when the refusal's `project` equals `heldProject` (read). | `reopenRefusalPlace` |
| 1 | "It was left unchanged" | True. T-18 asserts that the window's open is kept, and R4 asserts the open and its clauses (read). The lock comes before any write (carried). | `App.reopen.test.tsx`; `e2e/reopen.mjs` R4 |
| 2 | "The project opened with the current data" | True. Shown only after an `admitted` outcome (read). The data is opened as it is now (carried). | `reopenApply`; `admitProject` |
| 2 | "The data differs … when it was saved" | True. Shown for a non-empty check without a re-link (read). | `reopenApply` |
| 4 | "File differences: {observed}" | True. `ObservedChange` lists file components (read). | `partsOf`; `skp/types.ts` |
| 5 | "Differences in how the data was opened: {admission}" | True. `AdmissionChange` is `crs` or `identity` (read). | `partsOf` |
| 4, 5 | the joining space | T-6's sentence split holds with both the branch's `RELINKED_FILE` and New 2 (read against the test). | `reopenNotices.test.ts` |
| 6 | "not found at its recorded location on this machine: {file_name}" | True. NotFound arises only in the machine-location arm (KL 73). `file_name` is bounded and passed (read). | `admitProject`; `fileNotFoundNotice` |
| 6, 7 | "Choose the data file to reconnect it to the project" | True. `RELINK_CHOICE` → `handleRelink` → `reopenPath` with `relink` (read). An open after a re-link writes `locations.json` (KL 62). | `AdmissionPanel.tsx` |
| 7 | "no recorded location for the project’s data" | True: "or no path is recorded" (KL 73). | `data_at` (carried) |
| 9 | all three clauses | True. S16 is shown on `not-the-recorded-one` for either file (read). The rest is carried. | `lineagePlaces`; `read_lineage` |
| 10 | both clauses | True (KL 71: the save is refused with `LineageNotKept`, and the file is left as it was). | `lineagePlaces` (read); `Projects::save` (carried) |
| 12 | "not restored because it uses a different coordinate space …" | True. `ReopenView` has only `applies` and `saved-in-another-space` (read). | `reopenApply`; `skp/types.ts` |
| 12 | "fitted to the data instead" | True. `view` is null when the state is not `applies` (read). | `reopenApply` |
| 15 | "not opened in this window" | True: the refused outcome (read). | `admitProject` |
| 15 | "Any statements about the data came from the project file" | True. `openProject` sends folder, key, answer and relink only (read). A saved identity is passed from the file (KL hive-key item's comment). | `admitProject`; `open_project` (carried) |
| 15 | "None were entered in this window" | True. A reopen refusal opens no form (`runAdmitPath`: `formFamily` is null for a reopen; T-11, read). The branch has no row-position choice. R-ENG shows for every `engine.*` code but `engine.cancelled` (read). | `reopenRefusalPlace`; `AdmissionPanel.tsx` |
| 18 | "An application error prevented the project from opening in this window" | True. In `commands.rs`, `open_project` maps a failed `spawn_blocking` join to `SkpError::protocol("open_project_panicked", …)` (read). The `skp.` prefix rests on the protocol (carried). | `open_project` command; `reopenRefusalPlace` |
| 18 | "may still be holding … until you close it" | As G-AD's (D-2). | — |
| 20 | all three clauses | True. The clause on the column is read at the call. A save sends `toStyleDocument(input.style)`, the style shown (`workspaceOf`, read). | `reopenApply`; `saveProject.ts` |
| 21 | all three clauses | True. The reader answers null and `DEFAULT_STYLE_STATE` is applied (read). | `reopenApply` |
| 23 | both clauses | True. The notice is shown on `project_relative: "through-link"` (read). A link makes no project-relative locator (KL 69). | `createProjectSaver`; `judge` (carried) |
| 25 | "This folder already contains a project" | True. Shown on `skp.project_folder_holds_project` (read). The kernel's refusal is carried (D-4). The shown line is the New exactly: there is no timed suffix on the branch. | `createProjectSaver` |
| all | placeholders | Each New holds each placeholder its Old holds, once. | the builders (read) |

**Untrue clauses of the News: none.** Nothing goes to the human.

### 2.2 Product files

**`frontends/shell/src/project/reopenNotices.ts`.**
- **The thirteen literals** of strings 1, 2, 4, 5, 6, 7, 9, 10, 12, 15, 18, 20 and 21: Old to New.
- **The file header.**
  - The branch's Old (lines 1 to 5 of the header text) is byte-identical to G-AD §2.2's Old, by my read.
  - **G-AD's New, with Amendment 1, is untrue on the branch in three clauses:**
    - "S-8's are those of ADV-2026-12-11-01 item 3": the branch has no S-8.
    - "S12's words are named in its own doc comment": `RELINKED_FILE` has no doc comment on the branch.
    - "R-CODE's for the data's locator as its own doc comment names": that constant's doc on the branch names no source.
  - The New is open point 1. Proposed, in the architect's words, not a quotation:
    ````text
     * B2 piece 1c, Amendment 54 item 12: the owner's places for a reopen, and the builders that fill their slots. The texts of S9-own, S10, the file's
     * part and the admission's part of `{parts}`, S11, S11-none, S16, S17, S19, S-PANIC, O-18 and W-STYLE are the human's words, typed at the
     * sitting of 2026-12-05 (Part AD) and approved with ADV-2026-12-06-14 item 4, which keeps the space that joins each part to the sentence before it.
     * R-ENG's words are the human's of 2026-12-06 (ADV-2026-12-06-34 item 2). Each of these is copied by script from the filed source that the form
     * of the strings piece G-AD names for it (`strings-g-ad-part-ad-seventeen-strings`). Every other text is the advisor's wording under the human's
     * delegation of 2026-11-13: S8's by the human's approval of ADV-2026-11-21-12, filed at
     * state/directives/2026-11-21-the-humans-message-four-drafts-approved-s8s-words-to-the-advisor-the-ci-change-v0-2-without-the-console-and-mint-window-nodes-the-stop-alarms-check-d.md;
     * and the rest from ADV-2026-11-20-05 item 2, which ADV-2026-11-21-14 item 2 takes as the app's words.
    ````
  - Clause check:
    - The list matches the twin's twelve human strings in this file (strings 1 to 21 above, less 15).
    - "item 4": ADV-2026-12-06-14 item 4.
    - R-ENG: the human's message and ADV-2026-12-06-34 item 2.
    - "copied by script from the filed source …": true only if the worker copies from the filed sources (open point 3).
    - "S8's …" and "the rest from ADV-2026-11-20-05 item 2": **cannot say**. They are carried from the branch's own Old header. That Old names ADV-2026-11-20-05 item 2 for every text, and I did not read that ruling. On the branch "the rest" covers S12, R-CODE, R-CODE locator, S9-other, S20, S21, W-TEXT, S17's refused line and `RELINK_CHOICE`.
    - Lines 1 to 3 are byte-identical to main's New, which keeps the merge difference small.
- **R-ENG's doc comment.**
  - Branch Old, verbatim:
    ````text
    /** R-ENG: beside every `engine.*` refusal at a reopen but `engine.cancelled`. */
    ````
  - It is true after the twin (`reopenRefusalPlace`, read).
  - G-AD's New is untrue on the branch in two clauses. "for a reopen attempt that carries no choice to open the file by row position" and "An attempt that carries it takes `SET_ASIDE_REFUSAL_NOTICE`" both speak of something that does not exist there.
  - Open point 2. My recommendation is that it stays.
- **Not changed:** every builder, `partsOf`, `RELINKED_FILE`, W-TEXT and its doc, and every other constant and doc.

**`frontends/shell/src/project/saveProject.ts`.**
- The literals of strings 23 and 25.
- **The header bullet.**
  - The branch's Old (the two lines of the "Every string here is the advisor's wording" bullet) is byte-identical to G-AD §2.2's Old.
  - **G-AD's New, as Amendment 3 item 1 corrects it, holds on the branch byte for byte.** It is the four added lines of PR 412's `saveProject.ts` hunk.
  - The branch has no time bullet, so there is nothing to keep.
  - Clause check:
    - O-9 and S7 are strings 23 and 25 of source A, approved by item 4.
    - "Every other string … the worker of step 1" is carried from the branch's Old bullet.
- **Not changed:** `FOLDER_HOLDS_PROJECT_CODE`, the refused branch, and every other line.

### 2.3 The test literal and the suite's literals
- **`reopenNotices.test.ts`**, test `the changed-file notice names each component`, the assertion "an empty list is not named".
  - The Old line is byte-identical to G-AD §2.3's Old.
  - The New is PR 412's added line byte for byte.
- **`e2e/reopen.mjs`**, `stepChanged`.
  - The two Old lines are byte-identical to G-AD §2.3's Olds.
  - The News are PR 412's two added lines byte for byte.
- **`e2e/admission-remediation.mjs`** is not changed. The branch's copy holds no R-ENG copy and drives no reopen.

### 2.4 The walkthrough
- Not changed. The branch has no Part AH, and no row quotes a G-AD Old.
- Part AD's AD5 quotes S9-other, which this piece does not change.

### 2.5 Places that stay
As G-AD's §2.5, at the branch's places:
- the doc comment above string 23 (a known hit; G-AD §5 invalidator 3 applies);
- the doc comments that describe a condition;
- the tests that reach the strings by constant or builder (§4.1);
- R4's `noticeText` read;
- KNOWN-LIMITATIONS items 71 and 73 and the hive-key item, each true as it stands;
- the records.

C-A8 does not exist on the branch.

### 2.6 The e2e README
Out, on my read.
- The Reopen spec's R4, R9 and E-CHANGED sentences stay true: S9's own-window place, S11 naming the file, and the notice naming `mtime` alone.
- The procedure is as in G-AD's §2.6.

## §3. Fixtures
None new.
- `reopen.mjs` reads `filter-zoned.parquet` at its `FIXTURE` path, read only, and copies it into its own folders. That path is in the main checkout's `target\fixtures\manual-walkthrough` folder.
- See open point 6.

## §4. Tests and mutations

### 4.1 Tests that stay (names on the branch)
- **`reopenNotices.test.ts`:**
  - `the changed-file notice names each component` (its one literal changes);
  - `the slots are filled as given: a file name, a member list`;
  - `replaces hidden characters, then cuts past 1,024 units on a code-point boundary with the kernel's mark`.
  - The branch has no S-8 test.
- **`saveProject.test.ts`:** `a refused save shows the owner's notice with the kernel's message`; `T-16: a through-link save shows its notice`.
- **By constant or builder, unchanged:** `App.reopen.test.tsx` (T-11 and T-18 among them), `openProject.test.ts` and `style/document.test.ts`. On the branch, `AdmissionPanel.test.ts` and `App.conditions.test.tsx` do not name these strings.
- No test is added.

### 4.2 and 4.3 The mutations
- **M-AD1 and M-AD2** are as in G-AD's §4.3, on the branch's `partsOf`, which holds the same `check.admission.length > 0`.
- **What stays green:** under M-AD1, "the other two tests of the file"; under M-AD2, "all three".
- **How they are read** (Round 25 item 2):
  1. Apply the mutation to the twin's build commit tree.
  2. Run `reopenNotices.test.ts` with vitest.
  3. Record each failure by test name at its assertion, with the build commit's id.
  4. Revert.
- No record calls a `verify-mutation` run an observation of a mutation.
- A record names any test text on the unmerged branch by the build commit's id.

### 4.4 The byte check
As G-AD's §4.4 with Amendment 4, with these differences:
- **Step 1** reads fifteen constants. It also reports that W-TEXT's line and `RELINKED_FILE`'s line each equal the base's.
- **Step 2** reads the test's literal and `stepChanged`'s two literals as spans, as Amendment 4's step 2 says. It reads no `admission-remediation.mjs` const.
- **Step 3** as G-AD's: the branch's `noticeText` regex is the same.
- **Step 4** does not arise: there is no walkthrough span.
- **New step 5:** the `saveProject.ts` bullet equals PR 412's four added lines byte for byte.

### 4.5 The e2e series
- **`frontends/shell/e2e/reopen.mjs`** (`npm run e2e:reopen`, in the branch's `package.json`), once, at the twin's head, in its own port turn.
  - R4 compares the shown owner line with New 1, read from the source.
  - E-CHANGED reads New 4's span with `mtime`, and checks that New 5's span is absent.
  - R9 reads that S11 names the file.
  - The suite stops its own app at its end (`session.stop()`).
- **`admission-remediation.mjs` is not run.** It reads no string of the twin on the branch (D-8).
- **The environment, as the branch's e2e folder has it:**
  - `LOCALAPPDATA`: the suite sets it itself to a fresh scratch folder under the OS temp folder before launch, and refuses an app already listening. The command does not set it.
  - `SPATIAL_E2E_CDP_PORT`: `lib.mjs`'s `CDP_PORT`, default 9223. Set it only if the port is not 9223.
  - `SPATIAL_E2E_DEADLINE_MS`: the suite's watchdog, default 1200000. It is not set.
  - `SPATIAL_IDE_AUDIT_LOG`:
    - The branch's `lib.mjs` has no `launchEnv`.
    - `attachOrLaunch` spawns `npx tauri dev` with `env: process.env`, so an inherited value reaches the app as it is.
    - The brief sets it under ADV-2026-12-13-28 item 1.
    - The suite prints the store line and no line naming the audit log, so the report says so and gives the value (ADV-2026-12-14-08 item 10).
  - There is no `SPATIAL_E2E_OWN_STORE` or `SPATIAL_E2E_STARTER_STORE` on the branch (Grep: no hit).
  - `CARGO_TARGET_DIR` is read in `lib.mjs` only by `attachSecondApp`. The `tauri dev` build takes the cargo target the brief names.
- **The log-folder lines:** ADV-2026-12-13-28 item 3, as in G-AD's §4.5.

## §5. Predictions, declared unchanged, invalidators, falsification, gaps
As G-AD's §5, with these differences:
- **Predicted:**
  - `reopen.mjs` passes, R4, R9 and E-CHANGED included;
  - no `admission-remediation.mjs` run.
- **Declared unchanged:**
  - every builder;
  - `partsOf`, `reopenRefusalPlace`, `lineagePlaces`, `reopenApply`, `admitProject` and `hiddenTextMembers`;
  - `createProjectSaver`'s branches;
  - strings 3 and 19 and their lines;
  - R-ENG's doc comment (if open point 2 is (a));
  - every command and `capabilities/`;
  - the kernel, engine and protocol;
  - every ADR;
  - the walkthrough, KNOWN-LIMITATIONS and the e2e README.
- **Invalidators:**
  - 1, 3, 5 and 6 as G-AD's.
  - 2 is read on release/v0.2 and the open PRs into it.
  - 4 as G-AD's.
  - New: any commit that merges main; a conflict with release/v0.2's movement.
- **Falsification:** as G-AD's, with R4 or E-CHANGED only.
- **Gaps:**
  - **D-1:** string 19 is out. The branch's W-TEXT carries the same untrue clause in both named cases.
  - **D-2 and D-4:** as G-AD's.
  - **D-3:** string 3 is out. The branch shows the text the human sat with.
  - **D-5:** does not arise (no S-8).
  - **D-6:** replaced. Main holds the News since 7c769820.
  - **D-7, new:** the kernel and protocol clauses rest on the branch's KL items 62, 69, 71 and 73, the hive-key item's comment, and G-AD's reading. Neither was read on the branch.
  - **D-8, new:** no suite reads New 15 in the running app on the branch. The routing is pinned by T-11 and `openProject.test.ts` by constant, and the literal by the byte check.

## §6. Instruments
As G-AD's.

## §7. Declared values and ceilings
- **Ceiling:** at most 80 changed lines over at most 4 files, the form excepted. An overrun is class 8, and this line is never edited to match. The e2e README may enter only as G-AD's §2.6 says, by an amendment before any code of it, within the same 80.
- **Counted** by `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD`, read at a named commit.
- **The 4 files:** `reopenNotices.ts`, `saveProject.ts`, `reopenNotices.test.ts` and `e2e/reopen.mjs`.
- **Estimate:**

| file | in | out | lines |
|---|---|---|---|
| `reopenNotices.ts` (header 8/5; thirteen literals 13/13) | 21 | 18 | 39 |
| `saveProject.ts` (two literals 2/2; bullet 4/2) | 6 | 4 | 10 |
| `reopenNotices.test.ts` | 1 | 1 | 2 |
| `e2e/reopen.mjs` | 2 | 2 | 4 |
| **total** | **30** | **25** | **~55** |

## §8. Block-on-sight
G-AD's items 1, 3, 4, 5, 7 and 10 to 12 stand. The rest of the list changes as follows:
- **Item 1:** the form is the twin's, and the span check is release/v0.2's.
- **Item 2:** any path outside §7's four files.
- **Item 6:** string 3 or 19, `RELINKED_FILE`, or W-TEXT's literal or doc changed.
- **Item 8:** any walkthrough change.
- **Item 9:** the doc comment above string 23 edited.
- **New items:**
  - 13: any commit that merges main;
  - 14: R-ENG's doc comment changed (if open point 2 is (a));
  - 15: any S-8, row-position or timed-line code added;
  - 16: `admission-remediation.mjs` or KNOWN-LIMITATIONS touched.

## §9. Gates
- **Build gates: architect and reviewer, both full.**
  - Each reads `origin/release/v0.2...HEAD` (three-dot), from the twin branch's merge base with origin/release/v0.2.
  - Each checks, against the branch's code, case by case as §2.1:
    - each clause of each New;
    - the header's New;
    - the `saveProject.ts` bullet;
    - the doc above string 23 (as G-AD's §2.5).
  - Each says whether the e2e README is out.
  - The reviewer checks the ceiling, the byte check and the mutations' record.
- **Posture.** Each build gate states, in so many words, "changes nothing", "changes" with where, or "cannot say", for each of:
  - (a) what docs/09 covers. The piece changes display text and comments only. It touches no command, no capability, and no approval or audit path.
  - (b) how the data plane admits a consumer (ADR-019, ADR-020). No data-plane code is touched.
  - (c) what the page is allowed to call: the app's commands (`commands.rs`) and the files under `capabilities/`. Neither is touched.

  Any sentence other than "changes nothing" goes to the advisor before the merge request.
- **Checks:**
  - `npm ci` and `npm run verify` in `frontends/shell` on the branch;
  - the CI that runs on a PR into release/v0.2 (open point 7);
  - M-AD1 and M-AD2;
  - the byte check;
  - `reopen.mjs` in the twin's series.
- **No merge of main.** The advisor merges.

## §10. Amendments
(Opens empty.)

## Open points
1. **The header of `reopenNotices.ts`.**
   - The choice:
     - (a) §2.2's branch New (8 lines);
     - (b) G-AD's New byte for byte, which carries three untrue clauses;
     - (c) the branch's Old, whose "Every text is the advisor's wording" is untrue after the twin.
   - Recommendation: (a). These are not the human's words. Two clauses are carried from the branch's Old, and the gates read them.
2. **R-ENG's doc comment.**
   - The choice:
     - (a) the branch's one line stays (true);
     - (b) G-AD's New (two untrue clauses);
     - (c) the branch's line plus "Its words are the human's of 2026-12-06 (ADV-2026-12-06-34 item 2)."
   - Recommendation: (a). The header carries the provenance.
3. **The copy source for the News.**
   - The choice:
     - (a) the worker's script copies from the filed sources that G-AD's form names: source A, and the message for string 15. The byte check also compares with G-AD's fences;
     - (b) from G-AD's form.
   - Recommendation: (a). The header's "copied by script from the filed source" is then true on the branch.
4. **`admission-remediation.mjs` and the walkthrough** are declared out of the twin. Neither holds an Old on the branch (§2.3, §2.4). Recommendation: as declared, with §8 items 8 and 16.
5. **The ceiling.**
   - The choice:
     - (a) 80 lines over 4 files;
     - (b) G-AD's 110 over 6.
   - Recommendation: (a). The estimate is about 55.
6. **The series.**
   - `reopen.mjs` once at the twin's head, through the suite's own launch (`npx tauri dev`, a debug build).
   - The tester's brief carries ADV-2026-12-13-28 items 1 and 3, names the cargo target, and allows one warm-up launch on a fresh target.
   - The suite reads its fixture from the main checkout's `target` folder, read only. The custodian says whether that stands for a twin run, or names the fixture's place in the brief.
   - Recommendation: as described.
7. **CI and the cite check.**
   - The twin touches no KNOWN-LIMITATIONS, walkthrough or docs file, so ADV-2026-12-12-27 item 6's foreground cite check is not owed.
   - The custodian names the CI runs that start on a PR into release/v0.2, as in the G-ST twin's Amendment 1 item 14.
8. **String 3 on the branch: information for the advisor, no action in the twin.**
   - The route that makes the human's string 3's first sentence untrue on main does not exist on the branch. There is no `relinkOffer`. The branch's KL 73 says that a refused project with a project-relative locator is offered no re-link, and that re-linking is offered only on the machine-location not-found route.
   - String 3 stays out (ADV-2026-12-14-03 item 12 reserves its words).
   - Recommendation: the advisor tells the human, beside ADV-2026-12-14-02, that the v0.2 case differs.
9. **The lines that will differ at the final merge of release/v0.2 into main:** the `reopenNotices.ts` header (§2.2), and R-ENG's doc comment, which differed before the twin. Recommendation: declare them, to be settled at that merge, as in the other twins.
10. **Form gates.**
    - The choice:
      - (a) none, as both twin models had: the build gates read the carried clauses (D-7);
      - (b) both form gates.
    - Recommendation: (a).

## Amendment 1 — 2026-12-14 — the custodian's, in the form's own commit, under ADV-2026-12-14-11: the draft taken; its ten open points answered; gap D-7 closed at the build gates; item 7 quoted; G-AD's form named

*Made in the form's own commit, before any outcome. Everything above this amendment is the section of the architect's filed draft (`state/drafts/2026-12-14-the-part-ad-strings-g-ad-twin-on-release-v0-2-architect-draft.md`) that begins at its title and ends before the separator above its list of files read, byte for byte, but for two changes, both ruled: (a) in §2.2's clause check of the header, the cite of "item 4" names ADV-2026-12-06-14, not ADV-2026-12-14-08 (the ruling's item 1); (b) in the Header, the bullet that paraphrased item 7 of ADV-2026-12-06-14 is replaced by that item, copied by script from the filed draft, and named as the human's (item 13). Where the text above leaves a choice open, the answer below binds. The ruling is filed at `state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-11-g-ads-twin-ten-open-points-as-recommended-d-7-closes-at-the-build-gates-the-authority-quotes-item-7.md`; each item below names the ruling's item.*

1. **G-AD's form.** Wherever this form says "as G-AD's", "G-AD's §" or "G-AD's form", it names `governance/forms/frontends/G-AD-PART-AD-STRINGS-PREREGISTRATION.md` as it stands on main at b02f32e9f58db413a421e63f4af8a259b4cbb8d5, with its Amendments 1 to 5. A later amendment to that form changes nothing of this one.
2. **Open point 1: (a)** (item 1). The header of `reopenNotices.ts` takes the eight lines §2.2 gives. Both build gates read its two carried clauses on the branch.
3. **Open point 2: (a)** (item 2). R-ENG's doc comment stays as the branch has it; block-on-sight item 14 applies.
4. **Open point 3: (a)** (item 3). The worker's script copies each New from the filed sources that G-AD's form names. The byte check also compares each with G-AD's fences.
5. **Open point 4: as declared** (item 4). `admission-remediation.mjs` and the walkthrough are out of the twin, with block-on-sight items 8 and 16.
6. **Open point 5: (a)** (item 5). At most 80 changed lines over at most 4 files.
7. **Open point 6: as described** (item 6). `reopen.mjs` runs once at the twin's head, in its own port turn. The suite reads its fixture in place, read only, and the tester's brief names the path. The brief carries items 1 and 3 of ADV-2026-12-13-28. One warm-up launch on a fresh target is allowed, and the report says whether it was used. Where the suite prints no audit line, the report says so, gives the value set and says whether the audit folder holds a file.
8. **Open point 7: agreed** (item 7). No cite check is owed. By the workflow files on release/v0.2 at 4c7f9dd553866f8291b9780634bd23f614168ed1, a pull request into release/v0.2 with the four files starts DCO sign-off, Exposure scan, Ported notices and Product CI — shell. Governance CI, Rust fmt, Product CI — Rust workspace and Product CI — bundle viewer do not start: their path filters take none of the four files.
9. **Open point 8: nothing goes to the human** (item 8). String 3 stays out of the twin. When the human's answer to ADV-2026-12-14-02 is filed, string 3's piece for v0.2 checks each clause of the answer's words against the branch's code.
10. **Open point 9: declared** (item 9). The header of `reopenNotices.ts` and R-ENG's doc comment will differ at the final merge of release/v0.2 into main, and are settled at that merge.
11. **Open point 10: (a)** (item 10). No form gate. The full form, and both build gates, each full.
12. **Gap D-7 closes at the build gates** (item 11). It does not stay a declared gap. Each build gate reads, on the branch, the kernel and protocol code that every clause marked "carried" in §2.1 and §2.2 rests on. Each gate's brief gives the paths the draft lists as needed and not given. A clause of a New found untrue on the branch goes to the advisor unreworded, and the advisor brings it to the human before it changes anywhere. §5's D-7 is read with this.
13. **Gap D-8 stands as declared** (item 12).
14. **The Authority quotes item 7** (item 13). Done in the Header above, by change (b).
15. **The rest of the draft stands** (item 14). Fifteen strings, each Old and New; strings 3 and 19 out; no S-8, no timed line and no walkthrough change; the `saveProject.ts` bullet as G-AD's; the mutations; the byte check with its step 5; the three posture sentences from each build gate. Nothing is merged from main into the branch, and the advisor checks and merges the twin (ADV-2026-11-26-21 item 1).
16. **Base.** At this commit release/v0.2 is at 4c7f9dd553866f8291b9780634bd23f614168ed1 (git rev-parse, after a fetch). The span check of the Order's step 2 reads it, with the open pull requests into release/v0.2.

## Amendment 2 — 2026-12-14 — the custodian's closing amendment: the head that merges, its gates, the reviewer's finding, the series and CI

*Records only: references and hashes. Nothing above is edited.*

1. **The head that merges:** e76f4d736703e1cd465ae4ad73d01d089776d057, PR 414 into release/v0.2, one commit. The merge base with release/v0.2 is 4c7f9dd553866f8291b9780634bd23f614168ed1 (Amendment 1 item 16), and release/v0.2 is still there. The twin changes 4 paths. The open pull requests into release/v0.2 are #413 and #414, and #413 shares none of its paths with #414. All by the custodian's script (git and gh, at this filing; ADV-2026-12-12-25 item 8).
2. **The build gates** (§9): the architect, PASS WITH NOTES, `state/consults/gates/2026-12-14-strings-g-ad-twin-on-release-v0-2-build-architect.md` (sha256 a2b64f03ce0d56ab6a99393242f0973272349e210b1c99bf8350911b2abe8a1e), gate-log row 1124; the reviewer, PASS WITH NOTES, `state/consults/gates/2026-12-14-strings-g-ad-twin-on-release-v0-2-build-reviewer.md` (sha256 f2c75b5ee317944afbcf455b5cbd95ca855af8a25b1c5a6d51ebd5c69acd3fa3), row 1125. Both on main at 16a298a828f91b35b4bba237d6f8df5ab5cea85a. Each first line counts no clause untrue and says D-7 closed (Amendment 1 item 12), and each gives "changes nothing" for the three posture sentences.
3. **The reviewer's finding 1** (words only, before the merge): met in PR 414's body as edited (sha256 of the body ef65ee95b99c8de7f3739b0a1c231327c18c6eed62a54929f6712dda1f55ea7f), which says the worker's added-lines line is a print, not a check, and rests the 30 lines added on the numstat from the base to the head.
4. **The series** (§4.5, §9; Amendment 1 item 7): `reopen.mjs` once at e76f4d73, PASS, in `state/consults/gates/2026-12-14-strings-g-ad-twin-on-release-v0-2-e2e-tester-report.md` (sha256 de24364f83aff508ad046afd52e6c6afd19d5d1b974ba3f0ce41c99ce283150e), on main at 16a298a828f91b35b4bba237d6f8df5ab5cea85a.
5. **CI at e76f4d73** (§9; Amendment 1 item 8). All six runs ended in success (gh run view, at this filing):
   - on the pull request: 49374808821 (DCO sign-off), 49374809198 (Exposure scan), 49374808687 (Ported notices), 49374808979 (Product CI — shell);
   - on the branch's push event: 49373650591 (Ported notices), 49373650653 (Product CI — shell).
6. **The worker's report:** `state/consults/gates/2026-12-14-strings-g-ad-twin-on-release-v0-2-build-worker-report.md` (sha256 c86482c3545496938203528d3402d2bcd32ffb3ec3da7b326036a864c0d6a3ff), on main at 36ac496e22406bd47c6fb64beb92654f005f1f47.
