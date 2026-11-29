Read: the branch cut/shell-migration-milestone-5-pr-a at f1a32558196209a0e276726501a261fcd5c94cde, in D:/wt/m5a, by git alone, with the form and the rulings at main 9973f0196fff455c41c1d449ee964941f648c80e in the read checkout D:/wt/read-1129k, read only. This is the custodian's filing note, 2026-11-29: the reviewer's narrow read of the worker's commit against the milestone 5 form's Amendment 26, with §7's count (ADV-2026-11-29-18 item 8); dispatched at 2026-11-29T19:53:18Z and received at 2026-11-29T20:02:28Z; its run from the facts script only (ADV-2026-11-26-02): 2026-11-29T19:53:09Z to 2026-11-29T20:01:19Z, 66 records on claude-opus-5-5; Bash 66, Read 2, SubagentHandback 1; the main checkout only as the shell's starting folder, in 33 calls, with no path in it. It is no gate verdict and takes no gate-log row (Amendment 27). Below the rule, the reviewer's report as handed back (saved by Write with the harness's indent removed; 18950 bytes, sha256 04d5cbde4481dd25256bf4441b925856b13a12fb0a0829bbcae6beab35fa7f5e), byte for byte.

---

NARROW READ: f1a32558 against Amendment 26: held; section 7 class 8 at the count; findings 8 — cut/shell-migration-milestone-5-pr-a @ f1a32558196209a0e276726501a261fcd5c94cde

I read the branch by git alone. At the start, HEAD was f1a32558196209a0e276726501a261fcd5c94cde, its parent was d6c2daf69eb500027197945f5a4302f0508e0f69, `git status --porcelain` printed nothing, and I made no git write. Main's records I read in D:/wt/read-1129k at 9973f0196fff455c41c1d449ee964941f648c80e. Each code line I cite is a line at f1a32558, unless I say otherwise. Nothing in this report is a quotation unless it is marked verbatim. Everything else is paraphrase.

## 1. The commit's shape

Output of `git show --numstat f1a32558`:
- frontends/shell/MANUAL-WALKTHROUGH.md: 2 added, 2 removed
- frontends/shell/e2e/README.md: 2 added, 2 removed
- frontends/shell/e2e/conditions-baseline.mjs: 51 added, 20 removed
- frontends/shell/e2e/conditions.mjs: 28 added, 16 removed

These are the four named files and nothing else. `git diff --stat d6c2daf6 f1a32558 -- frontends/shell/src` is empty, so no product file changed. saveProject.ts is the same at both commits.

## 2. Amendment 26, item by item (diff d6c2daf6..f1a32558)

**C-E2-2: done.**
- What the code does:
  - The function `noticeText(name)` (conditions.mjs:79-84) reads the text of the constant whose exported name it is given.
  - Step 1 compares the save notices, in DOM order, with exactly `[saved, withheld]` (:137). S-3 must read `MORE_IN_PROBLEMS(1)` (:138).
  - Step 2 requires `MORE_IN_PROBLEMS(2)` (:147). The wait at :145 and the checks at :146 and :148 are unchanged.
  - Step 3 requires 3 rows (:155). Row 0 must be the top, not an owner, with the S-10 text. Rows 1 and 2 must not be the top, must each hold one `.save-notice`, and must hold SAVED and then WITHHELD.
  - Step 3 also requires `open.saveNotices` to be exactly `[saved, withheld]` (:158). Step 4 is unchanged (:160-180): its wait needs `saveNotices.length === 0`, which holds for two notices as well as one.
  - The destructuring of the three rows cannot throw: `rows.length === 3` is tested first and short-circuits.
- Node check: I ran the suite's own `noticeText` function text, taken from `git show f1a32558:…/conditions.mjs`, by eval over `git show f1a32558:…/saveProject.ts`. Output, verbatim:
  - suite reads SAVED: "The project was saved."
  - suite reads WITHHELD: "The session history holds no saved-here mark for this save."
  - SAVED matches L27 literal: true  WITHHELD matches L29 literal: true
  - missing name throws Void: true
- So the texts the suite compares are the ones saveProject.ts:27 and :29 export.
- What would refute it: the app showing any other notice list, or another S-3 value, at steps 1 to 3.

**C-E1-2: done.**
- What the code does:
  - Step 2 is `page.click("button.filter-clear")` (conditions-baseline.mjs:142). The pan is gone. FilterPanel.tsx:114 renders the button with no `disabled`. command-bar.mjs, filter-panel.mjs and selection.mjs already click the same selector.
  - The record at :144 requires exactly `RAISED_TIMES(2)`. The old parse of the count, which accepted 2 or more, is removed. :145 and :150 are the old :137 and :142, unchanged.
  - The `.record-notice` check is at :156, and the wait for the session store's folder is at :153 (`SESSION_STORE`, :36, which is `<scratch>/spatial-ide/sessions`). The folder name matches session_history.rs:254-255. The only code that makes the folder is `StepRecorder::create` (:485), which runs at the first `record_step`, so the folder's appearing shows that a step's record was opened.
- The wait after the Clear (:143):
  - It waits for `occurrencesLine !== null`. Its bound is WAIT_TIMEOUT_MS, 90,000 ms (:48).
  - At the bound, waitFor throws Void (:78). Its message carries the last full reading of the strip and of Problems.
- Can a miss be told apart from a reading? Yes:
  - A miss (no second raise) ends VOID, and its message shows `occurrencesLine` null.
  - A second raise with any count other than 2 is a reading, and it FAILs at :144.
  - A missing button ends in a Playwright timeout, which the suite reports as a "fatal" VOID with a different message.
- Note, not a defect of this commit: a miss is VOID, not FAIL. The derivation's central claim, that the Clear raises the refusal again, therefore cannot end the row as a FAIL. Amendment 26 leaves this wait unchanged, and ADV-2026-11-29-18 item 8 sends a VOID to the advisor.
- What would refute it: S-5 reading something other than 2, a second refusal in the DOM, S-3 showing, or no second raise (VOID).

**C-E1-4: done.**
- The folder:
  - The suite keeps `INHERITED_LOCALAPPDATA` (:30) before the scratch is made and the variable is overridden (:33-35).
  - It builds `APP_LOG_DIR` as `<inherited>/dev.spatialide.shell/logs` (:31). That is the same build as residency-harness.mjs:106-107.
  - The app opens its log under `app_log_dir()` (lib.rs:326-329) as `session-<secs>.log` (state.rs:43-47).
  - That Tauri does not read the variable is still the amendment's inference. The marker turns a wrong inference into a VOID.
- "This launch":
  - `launchAtMs = Date.now()` is taken just before `attachOrLaunch` (:230-231).
  - `sessionLogLines()` (:87-91) picks the file with `newestSessionLogSinceLaunch(listing, launchAtMs)`: the newest `session-<digits>.log` whose epoch is at least the launch second minus the module's tolerance.
- The baseline: `logAtWrite` is read at :159, after the Clear's wait, settle and check, and just before `utimesSync` (:163). `lineBaseline = logAtWrite.length` (:161).
- Only lines after it are counted: `sourceChangedTerminals(logLines.slice(lineBaseline))` (:171). Both reads drop empty lines the same way, so the line indices match.
- The paths to VOID, all reachable:
  - (a) :160: there is no log of this launch at the write. This covers LOCALAPPDATA unset (`APP_LOG_DIR` null), a missing folder, and no file at or after the threshold.
  - (b) :170: there is no file at the second read, or the file has no `canvas-refusal` line. The level written by WorkingCanvas.tsx:1546 is `canvas-refusal`, and state.rs's line form is `<ms> <level> <message>`, so the marker regex meets the product's line.
  - (c) `readFileSync` throwing ends the run as a "fatal" VOID.
- None of these paths counts 0: 0 is reached only with a file that holds the marker.
- See finding E-1 on the file being chosen twice.
- What would refute it: the log found under the scratch store and not under the inherited folder. That case ends VOID at (a) or (b).

**C-E-K: done, with the bound in finding D-5.**
- Both suites write `{ renderTrace: consoleHandle.renderTrace() }` to `frontends/shell/e2e/out/<suite>-render-trace-<ms>.json` in the `finally` of `main` (conditions.mjs:209-218; conditions-baseline.mjs:244-252). This is the same structure as console.mjs:1265-1276. A failure to write is logged, never thrown, and nothing asserts on the file.
- `e2e/out/` is git-ignored (frontends/shell/.gitignore:1).
- The ends that write no trace:
  - the fixture is missing (exit 2 before launch);
  - an app is already listening (exit 2);
  - `attachOrLaunch` rejects, as at an attach timeout or in the warm-up case. This one is outside any try, so the rejection is unhandled and node exits 1;
  - `attachConsole` throws;
  - the process is killed.
- Departure (iv) names only the first two. All of them come before the console handle exists. Where there is no handle there is no trace to write, so (iv) is inside the item in substance.

**F4 to F7.** I compared the words by node over `git show`:
- F4: same. Each new kept line occurs once (conditions-baseline.mjs:255, conditions.mjs:220), and the old "with the session log, is kept" occurs in neither file.
- F5: same.
  - AF2 Step column: "Pan once more." is replaced by "Pan the map once.". "Pan the map once." now occurs once, at the second step.
  - AF2 Expected column: "After the first pan", "is 2 or more" and "After the touch and the second pan" are gone, and each replacement is present.
  - AF3a: the new first sentence is present, and the hedge "every count below is then one higher" is gone. The step button reads `2 more in Problems`. "neither with a Dismiss button" is present.
  - The inserted line holds the WITHHELD text as the suite reads it, in backticks. It is byte-equal to saveProject.ts:29's string.
- F6: same. README:929 and :931 hold every new phrase once, and none of the old phrases, which were each present at d6c2daf6. The appended sentence is present once.
- F7: applied, except baseline line 15 (finding D-3).

## 3. Nothing else changed

These lines also changed. Each is required by an item:
- imports (`mkdirSync`, `writeFileSync`, `newestSessionLogSinceLaunch`);
- `OUT_DIR`, `launchAtMs` and `sessionLogPath`;
- `LOG_DIR` replaced by `APP_LOG_DIR` and `SESSION_STORE`;
- the new `recordNotices` field in the baseline suite's `read` (:107);
- `sourceChangedTerminals` taking its lines as an argument. Its regex is unchanged.

Departure (iii) changes which reading `ended` is: it is now the read after the settle (:166-168), not waitFor's first hit. That reading feeds the unchanged step 3 checks (:173-175) and step 4's Dismiss wait (:182, `ended.refusals - 1`).

The step 3 record name at :174 changed. It now says "this launch's session log … after the write", which follows C-E1-4.

No other check, step or wait changed in what it asserts.

## 4. The worker's departures

- **(i) The S-3 renames: inside the amendment.** The names follow C-E2-2's values. The name "S-3 reads 1 more in Problems" now belongs to step 1, where at d6c2daf6 it was step 2's. Any comparison with the d6c2daf6 tester report should go by step, not by check name.
- **(ii) The `.record-notice` check after the folder wait and settle: inside the amendment.**
  - The amendment lists the check under step 2 and the wait "before the step 3 write". It fixes no order between them.
  - Placing the check after the settle lets a refusal notice that arrives after the record-step round trip be caught as a FAIL, which C-E1-3 (a) asks for.
  - In one case it does not help (finding E-2).
- **(iii) The DOM re-read after the settle, together with the log: inside the amendment, which says "the read" is made after session ended and a settle.**
  - It can change a row's outcome.
  - A stream-terminal row landing between the first session-ended reading and the end of the settle was a FAIL before (the DOM showed 1, the log showed 1 terminal, so 2 was expected). Now both sides read 2 and the step passes.
  - Any other late condition FAILs either way.
  - So it changes the outcome only toward agreement between the DOM side and the log side of E-2 (i)'s count.
- **(iv) Inside the amendment.** See C-E-K above and finding D-5.
- **(v) Inside the amendment.** F5 itself orders the line byte-copied by script from saveProject.ts:29, and the constant's name in parentheses adds nothing untrue. The draft's F5 asks that the S3 case be recorded in the row's source comment, and the HTML comment at the end of AF3a's Expected cell does that.

## 5. §7's count

**The base.** PR A's base is 6bc401267d2ea4532215397b79264869b4c83570. The form names it in Amendment 9 item 1, from the build worker's stop-1 report, and in Amendment 11's heading and item 7. Amendment 4 item 11 places PR A on `cut/relink-after-refusal`.
- 6bc40126 is an ancestor of f1a32558 and is not on main (`git merge-base --is-ancestor` against 9973f019 failed).
- `git log --merges 6bc40126..f1a32558` is empty, so the branch has taken nothing from main in since that base. The three-dot and two-dot numstats of the two suites agree.

**§7's command, run:** `git diff --numstat 6bc40126...f1a32558 -- frontends/shell ':(exclude)frontends/shell/MANUAL-WALKTHROUGH.md' ':(exclude)frontends/shell/e2e/README.md'`
- conditions.mjs: 230 added, 0 removed, against its ceiling of 480. It holds.
- conditions-baseline.mjs: 264 added, 0 removed. It has no ceiling of its own; Amendment 12 item 7 already records it as class 8 against 0.
- A-E (both suites; no other e2e file is in the numstat): 494 against 620. It holds.
- PR A, every file: 2,445 added and 130 removed, 2,575 in all, against 3,094. It holds.

**The commit's own numstat against Amendment 26's predictions:**
- conditions.mjs: 28 added and 16 removed (44 in all), against "about 15 to 20".
- conditions-baseline.mjs: 51 added and 20 removed (71 in all), against "about 30 to 40".

**Which reading of "lines":**
- Amendment 26 does not say which reading its predictions use.
- The form's only stated reading of the numstat count is Amendment 15's item on App, where a 70-line move counts about 140 under numstat. That is added plus removed.
- The commit message uses the added-lines reading.
- Under either reading, both suites exceed their Amendment 26 lines.
- conditions-baseline.mjs is class 8 at the count, by Amendment 26's own sentence and ADV-2026-11-29-18 item 8.
- conditions.mjs stays inside its §7 ceiling and inside A-E. Its miss is against Amendment 26's prediction, which ADV-2026-11-29-18 item 8 reads as class 8 at the count. The worker recorded it as class 8, which is the safe reading.
- §7 is not edited by this commit.

## 6. The light checks

From D:/wt/m5a/frontends/shell, with the tree equal to f1a32558 (status empty):
- `node --check e2e/conditions.mjs`: rc=0
- `node --check e2e/conditions-baseline.mjs`: rc=0

Nothing else was built, tested, run or started.

## Findings

### Correctness
None.

### Evidence (neither blocks: each concerns the diagnosis of a run, not a pass that could be false)

**E-1. "This launch" is chosen twice, independently.** Changes code.
- `sessionLogLines()` picks the newest file since the launch at the write (:159) and again after session ended (:169), and the suite does not check that both reads chose the same file.
- If an app with the same identifier opens a newer `session-*.log` in the shared folder between the two reads, the slice indexes a different file. If that file holds a `canvas-refusal` line, the count can be wrong rather than VOID.
- This is unreachable while the port runs one app at a time. Pinning the file closes it.
- Old (verbatim, occurs once): `const lineBaseline = logAtWrite.length;`
  New: `const lineBaseline = logAtWrite.length;` followed by a new line `  const logPathAtWrite = sessionLogPath;`
- Old (verbatim, occurs once): `if (logLines === null || !logLines.some((line) => /canvas-refusal/.test(line)))`
  New: `if (logLines === null || sessionLogPath !== logPathAtWrite || !logLines.some((line) => /canvas-refusal/.test(line)))`

**E-2. The folder wait's VOID shows no reading of the strip.** Changes code.
- If `record_step` is refused before `create` (for example `require_live` or `prepare`), the folder never appears. The run then ends VOID at :153, and the last reading printed is only `false`.
- A standing `.record-notice`, which C-E1-3 (a) predicts absent, would then not show in the VOID message.
- Old (verbatim, occurs once): `await waitFor("the session store's folder", async () => existsSync(SESSION_STORE), (found) => found === true);`
  New: `await waitFor("the session store's folder", async () => ({ found: existsSync(SESSION_STORE), recordNotices: (await read(page)).recordNotices }), (r) => r.found === true);`

### Documentation (each must be fixed before the merge; none is the human's wording, so the worker applies the words with no re-gate and the PR body lists them)

**D-1. conditions.mjs:127 is now untrue: the save gives two notices.** No code change.
- Old (verbatim, occurs once): `  // 1. The save: a notice, and nothing else.`
- New: `  // 1. The save: SAVED_NOTICE then MARK_WITHHELD_NOTICE, and nothing else (Amendment 26, C-E2-1).`
- Clause check: :137.

**D-2. The two headers' line 5 does not name Amendment 26.** No code change.
- conditions.mjs. Old (verbatim, occurs once): `C-E2 as Amendments 2, 4 and 12 leave it`. New: `C-E2 as Amendments 2, 4, 12 and 26 leave it`.
- conditions-baseline.mjs. Old (verbatim, occurs once): `C-E1 as Amendments 2, 3, 4 and 12 leave it`. New: `C-E1 as Amendments 2, 3, 4, 12 and 26 leave it`.

**D-3. F7 asks that each changed header line cite Amendment 26, and conditions-baseline.mjs:15 does not.** Its cite is on :16. No code change.
- Old (verbatim, occurs once): `3. write to the copy (mtime touch, sha256 unchanged) and pan:`
- New: `3. write to the copy (mtime touch, sha256 unchanged) and pan (Amendment 26, C-E1-4):`

**D-4. Step 4's wording still speaks of one save notice.** No code change.
- conditions.mjs:17. Old (verbatim, occurs once): `for session ended and the save notice to go; if either still stands`. New: `for session ended and the save notices to go; if any still stands`.
- e2e/README.md. Old (verbatim, occurs once): `for session ended and the save notice to go, fails if either still stands`. New: `for session ended and the save notices to go, fails if any still stands`.
- Clause check: conditions.mjs:166 waits for `saveNotices.length === 0`.
- I propose no change to the record name at :179.

**D-5. A ruled clause in C-E-K cannot hold in full.** No code change.
- The ruled text says the trace is written at the end of every run, whatever the run's end. A run that ends before the console handle exists writes no trace: a missing fixture, an app already listening, an `attachOrLaunch` rejection, or an `attachConsole` throw.
- The worker's (iv) names the first two ends. The closing record should name all four.
- This is a clause of a ruled text (ADV-2026-11-29-18 item 3). I report it and propose no words.

**D-6. The commit message's §7 reading differs from the form's only stated reading.** No code change.
- The commit message counts added lines. The form, in Amendment 15's App item, counts added plus removed.
- The conclusion, class 8 for both suites, holds under either reading.
- PR A's closing amendment should give both figures for each suite: conditions.mjs 28 added and 44 in all; conditions-baseline.mjs 51 added and 71 in all.

## Notes, outside the items (no change asked of this commit)

- At the time of this commit, an `attachOrLaunch` rejection leaves an unhandled rejection, so node exits 1. By the suites' own header convention, 1 means a check failed, though no check ran. This is how the suites behaved before this commit; the diff does not change it.

Files:
- D:/wt/m5a/frontends/shell/e2e/conditions.mjs
- D:/wt/m5a/frontends/shell/e2e/conditions-baseline.mjs
- D:/wt/m5a/frontends/shell/e2e/README.md
- D:/wt/m5a/frontends/shell/MANUAL-WALKTHROUGH.md
- D:/wt/read-1129k/governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md
- D:/wt/read-1129k/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-18-milestone-5s-pr-a-the-architects-draft-taken-with-two-additions-the-workers-one-commit-next.md
- D:/wt/read-1129k/state/consults/2026-11-29-shell-migration-milestone-5-pr-a-rows-c-e1-and-c-e2-amendment-architect-draft.md
