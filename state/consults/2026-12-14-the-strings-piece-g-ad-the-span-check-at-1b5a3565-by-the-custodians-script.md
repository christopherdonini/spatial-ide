# The strings piece G-AD: the span check at 1b5a3565 by the custodian's script

*The custodian's span check for G-AD (ADV-2026-12-06-40 item 3; ADV-2026-12-12-08, the check runs by the custodian's script from the refreshed draft's section 0), read only, run at main 1b5a35658b8559c6d92840d95930be635a58275c, after the refresh. A script written fresh for this check (5240 bytes, sha256 f218d9388debede9db92e332e8ac68c07f227d1d7a82c6017335cae7da12fd93, not filed): git grep on the trees of main and release/v0.2 for the 23 fragments the draft's section 0 gives by string number, the records (state, governance, site and spikes) left out; the timed first line of string 25 (ADV-2026-12-13-28 item 5) by its call; and, for each open pull request, the hit lines' text in its own files at its head against main (there was none). The output follows byte for byte (7309 bytes, sha256 a3491ea04bca363331bd8259806c6e26bec54487ebfbfd40d9d8332f1663991c). Line numbers are leads; the form names each place.*

---

# Span check, G-AD (the Part AD strings, with S-8). main 1b5a35658b8559c6d92840d95930be635a58275c; release/v0.2 4c7f9dd553866f8291b9780634bd23f614168ed1; generated 2026-12-14T11:34:42.093Z
Fragments: the refreshed draft's section 0, by string number. Product places exclude state/, governance/, site/, spikes/. Line numbers are leads.

## main (1b5a3565)

### The timed first line of string 25, "timed(failure.code === FOLDER_HOLDS_PROJECT_CODE": 1 product lines
- frontends/shell/src/project/saveProject.ts: line 131

### 1, "which stays as it is.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 30

### 2, "The project was opened on the data as it is now.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 34

### 3, "The file you chose differs from what the project recorded": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 41

### 3, "The project was opened on the file you chose, and it records that file's place when you save it.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 41

### 3 (v0.2), "On this machine the project now finds its data at the file you chose.": 0 product lines

### 4, "In the file:": 2 product lines
- frontends/shell/e2e/reopen.mjs (1): lines 401
- frontends/shell/src/project/reopenNotices.ts (1): lines 42

### 5, "In its admission": 2 product lines
- frontends/shell/e2e/reopen.mjs (1): lines 402
- frontends/shell/src/project/reopenNotices.ts (1): lines 43

### 6, "data file was not found where this machine recorded it": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 68

### 6, 7, "Choose the file to re-link it.": 2 product lines
- frontends/shell/src/project/reopenNotices.ts (2): lines 68, 69

### 7, "This machine records no location for the project's data.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 69

### 9, "A history file found for this project, in its folder or on this machine": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 79

### 10, "A save of this project will be refused.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 81

### 12, "it was saved in another coordinate space than the one the data is in now": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 94

### 15, "if any. None was typed here.": 3 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 2201
- frontends/shell/e2e/admission-remediation.mjs (1): lines 103
- frontends/shell/src/project/reopenNotices.ts (1): lines 106

### 15 (v0.2), "The claims this refusal names are the ones the project file recorded for the data.": 0 product lines

### S-8, "and with the choice you made here to open it by row position.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 108

### 18, "The open failed inside the application": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 114

### 19, "Saved text holds characters that do not show": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 116

### 20, "Colour by was not restored: the data does not offer the column": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 123

### 20, 21, "A save now replaces the saved style with the one shown.": 2 product lines
- frontends/shell/src/project/reopenNotices.ts (2): lines 123, 131

### 21, "The saved style was not applied: this version cannot show it.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 131

### 23, "the path it was opened by reaches it through a link": 2 product lines
- frontends/shell/src/project/saveProject.ts (2): lines 36, 37

### 25, "The folder already holds a project.": 1 product lines
- frontends/shell/src/project/saveProject.ts (1): lines 41

## release/v0.2 (4c7f9dd5)

### The timed first line of string 25, "timed(failure.code === FOLDER_HOLDS_PROJECT_CODE": 0 product lines

### 1, "which stays as it is.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 30

### 2, "The project was opened on the data as it is now.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 34

### 3, "The file you chose differs from what the project recorded": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 35

### 3, "The project was opened on the file you chose, and it records that file's place when you save it.": 0 product lines

### 3 (v0.2), "On this machine the project now finds its data at the file you chose.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 35

### 4, "In the file:": 2 product lines
- frontends/shell/e2e/reopen.mjs (1): lines 368
- frontends/shell/src/project/reopenNotices.ts (1): lines 36

### 5, "In its admission": 2 product lines
- frontends/shell/e2e/reopen.mjs (1): lines 369
- frontends/shell/src/project/reopenNotices.ts (1): lines 37

### 6, "data file was not found where this machine recorded it": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 62

### 6, 7, "Choose the file to re-link it.": 2 product lines
- frontends/shell/src/project/reopenNotices.ts (2): lines 62, 63

### 7, "This machine records no location for the project's data.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 63

### 9, "A history file found for this project, in its folder or on this machine": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 73

### 10, "A save of this project will be refused.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 75

### 12, "it was saved in another coordinate space than the one the data is in now": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 88

### 15, "if any. None was typed here.": 0 product lines

### 15 (v0.2), "The claims this refusal names are the ones the project file recorded for the data.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 100

### S-8, "and with the choice you made here to open it by row position.": 0 product lines

### 18, "The open failed inside the application": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 106

### 19, "Saved text holds characters that do not show": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 108

### 20, "Colour by was not restored: the data does not offer the column": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 115

### 20, 21, "A save now replaces the saved style with the one shown.": 2 product lines
- frontends/shell/src/project/reopenNotices.ts (2): lines 115, 123

### 21, "The saved style was not applied: this version cannot show it.": 1 product lines
- frontends/shell/src/project/reopenNotices.ts (1): lines 123

### 23, "the path it was opened by reaches it through a link": 2 product lines
- frontends/shell/src/project/saveProject.ts (2): lines 33, 34

### 25, "The folder already holds a project.": 1 product lines
- frontends/shell/src/project/saveProject.ts (1): lines 38

## Open PRs: in the PR's own files (gh pr diff --name-only), hit lines whose text differs between the head and main

No open pull request.
