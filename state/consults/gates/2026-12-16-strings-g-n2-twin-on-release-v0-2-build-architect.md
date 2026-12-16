G-N2 TWIN BUILD AT 41462a14b88711b8ce91bece9683b68c01cf6c37, ARCHITECT: PASS WITH NOTES; clauses untrue: 0; D-2 reach: cannot; D-3 reach: cannot; Extent last clause: true; N6 outside the engine: none; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 1, of which before the merge: 1; reviewed: cut/strings-g-n2-twin-on-release-v0-2 @ 41462a14b88711b8ce91bece9683b68c01cf6c37

Gate range B...H, three-dot (B = 768930568a9418002d0bcd0ffae04ab1e39e4e1b). Correctness: closed. Evidence: closed. Documentation: one must-fix finding (F1), words only.

## 1. The clauses of the five strings at H
- **N3 Navigate, "a click on a feature inspects it, unless a feature is pinned":** true. In `feature/clickEffect.ts` `clickEffect`, a feature click in Navigate keeps the pinned pick when one is pinned; otherwise it dispatches `inspect.set`. A click on nothing, a click below the pick resolution and a click after the session ended are early returns, so none of them is a click on a feature.
- **N3 Select, "a click on a feature applies the mode to the selection":** true. Outside Navigate, `clickEffect` always dispatches `selection.apply` with `viewSelectionMode`, and `applySelectionMode` applies it.
- **N4, "No command matches that":** true. In `command/commandDraft.ts`, `resolveDraft` returns `unknown-command` in two cases: a `/word text` where no condition-taking entry has that word (so `/layers x` is covered), and a `/word` that no entry's word starts with. In `CommandBar.tsx`, `noteFor` maps every unresolved draft other than `filter-empty` to `COMMAND_UNKNOWN_NOTE`.
- **N4, "Type ? for the list":** true. `resolveDraft` treats `?` as help over the registry.
- **N5, "It was not sent to the session history":** true. In `workspace/stepRecorder.ts`, `createStepQueue`'s `enqueue` reports `not-sent` and does not push once `waiting.length >= MAX_PENDING_STEP_RECORDS`. In `App.tsx`, `stepQueue`'s `report` shows the result of `stepNoticeText`.
- **N5, "${report.waiting} earlier changes are still waiting to be sent or answered":** true. The head stays in `waiting` until its `send` settles (`drain`'s `finally`). The count is therefore the one in flight plus the unsent ones.
- **N6, "a Point with a NaN coordinate was met":** true. `engine/src/wkb.rs` `PointBuilder::push_wkb` tests `x.is_nan() || y.is_nan()`.
- **N6 parenthesis:** cannot say from the code. This is D-2, as on main.
- **Extent (a), "not established at open":** true. In `kernel/src/skp.rs`, the describe builder sets `Extent { basis: "not-established-at-open", value: None }`.
- **Extent (b), "the map fits itself to the first features that arrive after an open":** true.
  - `WorkingCanvas` is keyed per dataset (`App.tsx`, `key={admitted.dataset}`).
  - The one-shot fit in `pushBatch` and in `pushTileBatch` fires on the first batch whose extent is not null. An empty batch or a null-geometry batch does not spend it.
- **Extent (c), "and again after an Apply or a Clear":** true, and it names only some cases (D-3, item 2).
  - On the candidate arm, `issueQueryRef` is `session.reissueUnrestricted`, which calls `canvas.resetFitForNewGeneration()` before its first await.
  - On both arms, `applyFilter` resets the fit on an issued outcome.
- **Extent (d), "a reopened project shows the view it was saved with, when that view applies":** true.
  - `applyView` runs after the first look's call on both arms and sets `hasAutoFitRef.current = true`.
  - `project/reopenNotices.ts` `VIEW_NOT_APPLIED` covers the case where the saved view does not apply.
- **Extent (e):** true (item 3).

No clause is untrue, so invalidator 1 is not met.

## 2. D-2 and D-3 on the branch
- **D-2: cannot.** The N6 text reaches the operator in ordinary use whenever a file holds a NaN Point; KNOWN-LIMITATIONS item 31 describes that stop. The parenthesis, however, states a convention of the WKB format and claims nothing about what this app does. No use of the app can make it untrue, and nothing in the code contradicts it. Its truth about the format lies outside the code, and D-2 stands as declared. This matches the G-N2 build architect report on main, its section 4.
- **D-3: cannot.**
  - Ordinary use reaches the extra refits:
    - a card change (`changeClauses` goes through `applyFilterWith`, then `issueQueryRef`, then `reissueUnrestricted`);
    - a refused Apply (`applyFilter`'s catch re-issues through the same `requestViewport`);
    - a Colour by change while the status bar shows `ATTRIBUTES_NOT_HELD_TEXT`. The Colour-by effect in `App.tsx` calls `issueQueryRef.current(null, null, filter)`. On the branch `resetFitForNewGeneration()` takes no option and always clears `hasAutoFitRef`. The state is reached once resident attribute bytes pass `canvas/limits.ts` `RESIDENT_ATTRIBUTE_MAX_BYTES` (268,435,456), so a large file reaches it.
  - The row does not say "only", so none of these makes a clause untrue.
  - On the candidate arm I found no Apply or Clear after which arriving features do not refit:
    - an Apply after the session ended returns `session-ended` before the reset, is not applied, and delivers no features;
    - an Apply that no feature with a geometry matches delivers nothing to fit to, and the comment names that case.
  - The baseline arm is selectable only through the dev-gated `setResidencyArm` hook (registered behind `if (!isInstrumentedBuild()) return;` in `App.tsx`). The comment names it.

## 3. The Extent row's last clause beside `bounds`: true
- `kernel/src/bundle/mod.rs` `Manifest::to_json` writes `bounds` with `basis` = `bounds_basis`. `kernel/src/publish/mod.rs` sets that basis to `computed-over-published-rows`.
- The value is `union(bounds, info.xy_bounds)`, taken over the partitions a publish writes in its run loop. That makes it a field of an export's output, computed over the rows written. It is not an operation that gives a dataset's extent.
- Nothing returns it to the shell:
  - `PublishOutcome.bounds` has no reader in `kernel/src` (a Grep for `.bounds` finds only the manifest);
  - `protocol/skp/src` has no publish `bounds`;
  - no shell `publish/` file reads it.
- No describe or command path gives an extent:
  - `skp.rs` C1, and `protocol/skp/src/v0/commands.rs` C1;
  - the shell's Zoom to layer (`WorkingCanvas.tsx` `fitToBounds`) fits `fitAnchorRef`, the union of what this generation received.
- Caveat for the record: for an unfiltered publish of a whole dataset, the manifest box equals the extent of the rows written. It is still a by-product of an export that the app never shows.

## 4. The comments at H
- **`DescribeSummary.tsx`'s JSX comment:** its words equal the twin's text in §2.3, with only the line breaks differing (I read it against the form; the byte check's step 5 passed). Every clause is true on the branch:
  - The A3 line and ADV-2026-12-06-14 item 4: true. Block (iii) holds `A3: yes`. The approved draft's item 4 names the Extent row at A3.
  - "Its third clause names an Apply and a Clear": true.
  - "default (candidate)": true (`residency/residencyArm.ts`, `DEFAULT_RESIDENCY_ARM = "candidate"`).
  - The card change "that the app sends": true. A shell-refused change returns before `applyFilterWith`.
  - The refused Apply's re-issue "resets the fit as an Apply does (`reissueUnrestricted` …)": true.
  - The Colour by case, its guard on "attributes were not held", and that it goes "through the same `reissueUnrestricted`": true.
  - "no feature with a geometry matches leaves the camera": true. The fit needs a non-null extent, and `reissueUnrestricted` moves no camera.
  - The baseline arm "neither … resets": true. `issueViewportQuery` calls `manager.requestViewport` only, and `streaming/` holds no fit reset. This is a dev-only switch, named under §31.
  - "not checked": true.
  - No §31 words are needed.
- **CommandBar header, last sentence:** true. Every other constant keeps its mark, as do `commandFieldMore`, `COMMAND_UNAVAILABLE_MARK`, the input's `aria-label` and its `placeholder`. The words are N4's, and block (ii) of 2026-12-05 holds `N4: yes`.
- **ToolSwitch header span:** true. The two `click` strings of `TOOLS` are N3's words, and `N3: yes` is in block (ii).
- **`wkb.rs` comment:** true. "either coordinate" is the `||`, "refused" is the `Err`, and the parenthesis is D-2.

## 5. The W11 and AB11 New spans
- **W11:** all clauses true.
  - "still-running … untrue once the run ends while the ask stands": the run's `ended` deletes it from `exportRunsRef`, while `asking` changes only in `confirmOpen` and `answerOpenAsk`.
  - "new-dataset-opened" and "open-dataset-closed … each untrue for a refused open": `AdmissionPanel.tsx` `runAdmitPath` returns on `refused` before `onAdmitted`.
  - The ask keeps its mark (`OpenDuringExportAsk.tsx` is unchanged).
  - "two click lines … (N3), with no mark": true at H.
  - The span equals line 16 of ADV-2026-12-15-12 (I read it in MAIN), with the base's closing full stop kept.
- **AB11:** true. Of the listed strings, only `COMMAND_UNKNOWN_NOTE` lost its mark. The `filter/ClauseCards.tsx` constants and `clauseBlockedLine` keep theirs, and so does the `console/surfaceRegistry.ts` `filter.clauseNotSent` statement.

## 6. N6 outside the engine: none
- **First search:** the whole branch for `NaN coordinate|WKB's empty Point|a Point with a NaN|empty Point\)`. Hits outside the engine:
  - walkthrough P7 (a sight list naming "a NaN coordinate"; not the Old);
  - KNOWN-LIMITATIONS item 31 (the human's wording);
  - records under `state/consults` (history).
- **Second search:** non-record paths for `engine\.wkb|wkb: \[P6|P6 placeholder\] a Point`. Hits:
  - engine tests: `point_stream.rs` S-P2 asserts the mark only for the type refusals `s-p2-p6` and `s-p2-p7`; the others are panic text;
  - a doc comment in `kernel/tests/manual_walkthrough_fixtures.rs` about lines;
  - one sentence about codes in `protocol/skp/SKP-V0.md`.
- **Other searches, no matches:**
  - `frontends` for `NaN coord|empty Point|wkb: ` (only P7);
  - `kernel/`, `protocol/`, `renderer/`, `scripts/`, `.github/` and `engine/tests` for the phrases;
  - `kernel/tests` for NaN or placeholder assertions (`publish.rs` asserts the mark on an unrelated publish error).
- The text reaches the shell only through `terminal_detail_of` / `error_of`'s `Wkb` arm, as an existing String.

## 7. The byte check and the mutations
- **w-13 (exit 0, BYTE CHECK ALL PASS).** Its steps:
  - Step 1: Newes from `git show 1b044372…`, plus the check that main's file equals it. The named commit is the script's `MAIN` constant, 5cbcce3fcecd312447abddf03c9ba0a6c458b353 (see F1). The base copy is reported as INFO false; the per-span report for the branch's own copy is in w-05-texts.log, lines 8 to 13, all true. The counts are 61, 55, 45, 115, 86, and 264 with U+2014.
  - Step 2: the product literals.
  - Step 3: the test literals.
  - Step 4: 0 Old-fragment hits in the ten files.
  - Step 5: four comments, W11 and AB11 present, the Olds absent.
  - Step 6: nine files' changed lines equal main's 147b3a0a..7395d5ac diff (DescribeSummary's comment lines dropped on both sides), and the walkthrough equals the base with exactly the two replacements.
- **Why w-12 failed:** two script defects, not code defects.
  - It counted the base-copy comparison as a requirement. The twin's step 1 makes that comparison information (open point 5 (a); Amendment 1 item 8).
  - It searched for the `wkb.rs` fence with its leading `// ` against a text whose `norm` had already stripped every `//` marker.
- **Whether w-13 weakens a step:** it does not. The fence of G-N2's §4.5 step 5 is read "once comment markers and line breaks are read as one space", so dropping the leading marker from the expected text applies that rule. No other line of the script changed in a step the form names.
- **Mutations:** all as predicted.

  | id | must-fail test | where it failed | stay-green tests |
  |---|---|---|---|
  | M-N3 | the hint test | line 71, Select's `toBe` | 4 other ToolSwitch tests green, the two named in §4.3 among them |
  | M-N4 | RC-UNKNOWN | line 309, its first `toBe` with the New | RC8, RC8 case b and both UC1 tests green (28 passed) |
  | M-N5 | R2 | line 62 | R1 green |
  | M-EXT | the new Extent test | line 71 | the four existing tests green |
  | M-N6 | PE-4 | the `assert_eq!` at line 1071 of `wkb.rs` (left: the mutated text) | `each_unreadable_point_row_is_a_typed_refusal_naming_what_was_met` ok (213 passed, 1 failed) |

  - Each file was RESTORED, with its sha256 equal before and after.
  - The record calls these observations made by applying, running and reverting, and calls no `verify-mutation` run an observation.
  - I did not recompute the before-hashes against H's blobs (I have no hashing tool). The worker's report places the runs after the commit.

## 8. Declared unchanged: none changed
- round.diff touches only the ten files in §7.
- Unchanged:
  - `App.tsx`, `WorkingCanvas.tsx`, `candidateArmSession.ts`, `clickEffect.ts`, `commandDraft.ts`, `selection.ts`;
  - `OpenDuringExportAsk.tsx`, `App.selection.test.tsx`, KNOWN-LIMITATIONS and the e2e files;
  - kernel, protocol, `capabilities/`, commands and ADRs.
- In `CommandBar.tsx`, `noteFor` is unchanged; in `stepRecorder.ts`, `createStepQueue` is unchanged. In `push_wkb`, only a literal and a comment changed.
- The only other mark removed is PE-4's old assertion line, which §2.4 provides for.

## 9. Suites, e2e README, P7 and KNOWN-LIMITATIONS
- All are out of the piece, and H makes no sentence of them untrue.
- `e2e/command-bar.mjs` reads `.command-note` only for "Not applied". `selection.mjs` reads the tool buttons by their label, not the hints. The README names the tool switch as read from the DOM, with no text.
- P7 (c) lists the NaN refusal among the sight items. The human has since given its words (N6), so "until then" is met; this is G-N2's §2.6 keep. KL 31 is unchanged and still true.

## 10. Block-on-sight
None seen. Item 14 is not checked by git: I have no git tool. The diff is a single B...H range, and the worker reports one commit.

## 11. Posture
- (a) docs/09: **changes nothing.** Only text changes: literals, comments, tests and two walkthrough spans. No command, capability, approval, audit or data-handling path is touched.
- (b) ADR-019/ADR-020: **changes nothing.** N6 rides `terminal_detail_of`'s existing String detail. No admission-ticket or origin code is touched, and `kernel/` and `protocol/` are not in the diff.
- (c) Page calls: **changes nothing.** Neither `commands.rs` nor `capabilities/` is in round.diff.
- There is no cross-module seam: no `pub` item, callback, option or code path was added.

## 12. Findings
- **F1.** Place: the worker's report ("The sitting script at MAINREF equals…") and w-13-bytecheck.log, line 2. Both name step 1's main commit only as "MAINREF". The twin's §4.5 step 1 asks for "a named main commit", and a record claim about a check names its commit.
  - Class: Documentation. Must fix before the merge: yes. Words only: yes.
  - Not the human's wording. Words for the PR body, or the filing note beside the report: "The sitting script at main 5cbcce3fcecd312447abddf03c9ba0a6c458b353 (the `MAIN` constant of w-13-bytecheck.mjs, line 5) equals the file at 1b044372e6ca140236339e3171a2cc24cb594bfc byte for byte, sha256 98fc2927b2403bf88b27396114cb7a92ecbda92ecac5c8d5c99e2b84cbe502bf (w-13-bytecheck.log, line 2)."
  - Clause check: the commit is from w-13-bytecheck.mjs line 5 (`MAIN=`) and line 13 (`git show MAIN:…`); the equality and the hash are from w-13-bytecheck.log line 2; 5cbcce3f is a main commit (the span-check filing).

## Files read
- **D:/wt-data/gn2twin-g1-1216/ref/:** round.diff, numstat.txt, worker-report.md and SIZES.txt, all whole.
- **D:/wt-data/gn2twin-build-1215/w/:**
  - whole: w-13-bytecheck.log, w-13-bytecheck.mjs, w-12-bytecheck.log, w-20-mut.mjs, w-20-mut-a.log, w-25-mut-b.log, w-21-mut-M-N3.log, w-22-mut-M-N4.log, w-23-mut-M-N5.log, w-24-mut-M-EXT.log, w-05-texts.log;
  - by Grep only: w-21-mut-M-N6.log, w-15-verify.log, w-16-cargo-test.log.
- **BRANCH, D:/wt/gn2twin:**
  - whole: ToolSwitch.tsx, CommandBar.tsx, clickEffect.ts, stepRecorder.ts, DescribeSummary.tsx, OpenDuringExportAsk.tsx.
  - `App.tsx`: lines 300-429, 860-899, 1040-1149, 1250-1324, 1412-1425, 1684-1699, 1780-1849, 1920-2044, 2120-2188, 2355-2384 and 2536-2551.
  - `canvas/WorkingCanvas.tsx`: lines 135-234, 1080-1104, 1570-1669 and 1800-1829.
  - `residency/candidateArmSession.ts`: lines 236-255 and 1710-1779.
  - `canvas/limits.ts`: lines 60-119.
  - `command/commandDraft.ts`: lines 20-74.
  - `admission/AdmissionPanel.tsx`: lines 240-292.
  - `engine/src/wkb.rs`: lines 270-319 and 1040-1084.
  - `engine/tests/point_stream.rs`: lines 170-239.
  - `kernel/src/skp.rs`: lines 1943-1957 and 2060-2149.
  - `kernel/src/bundle/mod.rs`: lines 740-854.
  - `kernel/src/publish/mod.rs`: lines 335-359 and 755-854.
  - `kernel/tests/publish.rs`: lines 1900-1934.
  - MANUAL-WALKTHROUGH.md line 1651 and KNOWN-LIMITATIONS.md line 406.
  - Greps in residencyArm.ts, ClauseCards.tsx, surfaceRegistry.ts, reopenNotices.ts, the e2e files and README, protocol/skp/src, kernel/src, kernel/tests, frontends, and the whole checkout.
- **MAIN, D:/wt/read-klb9-1215:**
  - the twin form and G-N2's form, both whole;
  - Greps in the block (ii) and block (iii) files;
  - the ADV-2026-12-06-14 approved draft (items 4, 6 and 7, by Grep);
  - the ADV-2026-12-15-12 ruling, lines 14-16;
  - `state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-architect.md`, lines 85-104 and a Grep;
  - Greps in docs/09 and the ADR-019 and ADR-020 titles.

## Paths needed and not given
None. Without git I could not confirm H's parent, or that 147b3a0a is the first parent of 7395d5ac. The byte check's step 6 PASS and the worker's report carry both.

## Departures
- The first line adds "reviewed: <branch> @ <commit>" at its end. My agent definition requires it (Round 25 item 2, the human's).
- I read one G-N2 gate report on main, which G-N2's Amendment 4 names, to keep the D-2 and D-3 answers consistent with it.

REPORT PATH: state/consults/gates/2026-12-16-strings-g-n2-twin-on-release-v0-2-build-architect.md

No call was refused.
