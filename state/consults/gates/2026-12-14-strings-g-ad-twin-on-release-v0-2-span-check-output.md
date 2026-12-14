# G-AD's twin on release/v0.2: the span check's output at the form's commit 60b94640

*Filed by the custodian, with no gate-log row. Part 1 is the output of the custodian's span check (a scratch script: git grep on release/v0.2 for one fragment of each of the twin's fifteen Olds in product places, and gh pr list for open pull requests whose base is release/v0.2), run once after the form's commit 60b9464033c3a1870820be61d80759ab25aadf4d was on main; it printed SPAN-OK with no fragment unmatched. 2875 bytes, sha256 8239352812f6268260faeff5d4794117a11e027009cacdbe3b3eaaa6d2057681, unchanged below the rule. Part 2 is the custodian's addendum, run next: git grep for the filled spans that the placeholders in three fragments cannot match, and for PR 412's test and suite Olds. 2643 bytes, sha256 cf8b727518e5de0da66795f2acf8c228ff810bc29408f53f364037e6467d6595; below, each of its 12 git grep lines is shown as path, line N: text instead of git's path:N:text, and nothing else is changed. Every place found is one of the four files the form names. Line numbers are leads only.*

---

## Part 1

# Span check, G-AD's twin. release/v0.2 4c7f9dd553866f8291b9780634bd23f614168ed1; main 60b9464033c3a1870820be61d80759ab25aadf4d (the form's commit); generated 2026-12-14T18:38:15.223Z
Product places exclude state/, governance/, site/, spikes/. One fragment of each of the twin's fifteen Olds, read on release/v0.2 alone. Line numbers are leads only.

## release/v0.2 (4c7f9dd5)

### String 1 S9-own, "It is the project open in this window, which stays as it is.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 30

### String 2 S10, "The project was opened on the data as it is now.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 34

### String 4 FILE_PART, "In the file: {observed}.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 36

### String 5 ADMISSION_PART, "In its admission: {admission}.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 37

### String 6 S11, "where this machine recorded it: {file_name}. Choose the file to re-link it.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 62

### String 7 S11-none, "This machine records no location for the project's data.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 63

### String 9 S16, "It was not read as this project's history.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 73

### String 10 S17, "which this version does not keep. A save of this project will be refused.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 75

### String 12 S19, "it was saved in another coordinate space than the one the data is in now.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 88

### String 15 R-ENG, "The claims this refusal names are the ones the project file recorded for the data.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 100

### String 18 S-PANIC, "The open failed inside the application, and this window did not receive the project.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 106

### String 20 O-18, "the data does not offer the column {column} for it now.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 115

### String 21 W-STYLE, "The saved style was not applied: this version cannot show it.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 123

### String 23 O-9, "but the path it was opened by reaches it through a link.": 1 product lines
- frontends/shell/src/project/saveProject.ts (1): lines 34

### String 25 S7, "The folder already holds a project.": 1 product lines
- frontends/shell/src/project/saveProject.ts (1): lines 38

## Open pull requests whose base is release/v0.2 (gh pr list --base release/v0.2): 0
None is open.

---

## Part 2

# Filled-span addendum, G-AD's twin: git grep -n -F on release/v0.2 4c7f9dd553866f8291b9780634bd23f614168ed1, product places only (state/, governance/, site/, spikes/ excluded); generated 2026-12-14T18:38:32Z

## " In the file: "
frontends/shell/src/project/reopenNotices.ts, line 36: const FILE_PART = " In the file: {observed}.";
(rc 0)

## " In its admission: "
frontends/shell/src/project/reopenNotices.ts, line 37: const ADMISSION_PART = " In its admission: {admission}.";
(rc 0)

## "Choose the file to re-link it."
frontends/shell/src/project/reopenNotices.ts, line 62: const NOT_FOUND = "The project's data file was not found where this machine recorded it: {file_name}. Choose the file to re-link it.";
frontends/shell/src/project/reopenNotices.ts, line 63: const NOT_FOUND_NONE = "This machine records no location for the project's data. Choose the file to re-link it.";
(rc 0)

## "reaches it through a link"
frontends/shell/src/project/saveProject.ts, line 33: /** O-9 (B2 piece 1c, Amendment 54 item 12): the data is inside the project folder, and the path it was opened by reaches it through a link (`project_relative: "through-link"
frontends/shell/src/project/saveProject.ts, line 34: export const THROUGH_LINK_NOTICE = "The data is inside the project folder, but the path it was opened by reaches it through a link. The project will not find that file on ano
(rc 0)

## "already holds a project"
frontends/shell/src/project/saveProject.ts, line 37: /** S7: the first save went to a folder that already holds a project. */
frontends/shell/src/project/saveProject.ts, line 38: export const FOLDER_HOLDS_PROJECT_NOTICE = "The folder already holds a project.";
(rc 0)

## "None was typed here."
frontends/shell/src/project/reopenNotices.ts, line 100: export const ENGINE_REFUSAL_NOTICE = "The project was not opened in this window. The claims this refusal names are the ones the project file recorded for the data. None wa
(rc 0)

## "In the file: mtime." (PR 412's test and suite Olds)
frontends/shell/e2e/reopen.mjs, line 368:   if (!text.includes("In the file: mtime.")) throw new Error(`the notices read ${JSON.stringify(notices)}, expected S10 naming mtime`);
(rc 0)

## "text.includes("In its admission")" (PR 412's test and suite Olds)
frontends/shell/e2e/reopen.mjs, line 369:   if (text.includes("In its admission")) throw new Error(`the notices read ${JSON.stringify(notices)}, expected no admission part`);
(rc 0)

## ""an empty list is not named").not.toContain("admission")" (PR 412's test and suite Olds)
frontends/shell/src/project/reopenNotices.test.ts, line 31:     expect(changedFileNotice({ observed: ["mtime"], admission: [] }), "an empty list is not named").not.toContain("admission");
(rc 0)
