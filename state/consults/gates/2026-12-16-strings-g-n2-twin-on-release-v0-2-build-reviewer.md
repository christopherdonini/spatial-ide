G-N2 TWIN BUILD AT 41462a14b88711b8ce91bece9683b68c01cf6c37, REVIEWER: PASS WITH NOTES; byte check: 6 of 6 steps; clauses untrue: 0; Extent last clause: true; N6 outside the engine: none; 10 files, 65 lines; mutations as the form: 5 of 5; CI: pending (Product CI — Rust workspace: macOS and Windows jobs in progress in both events; every other check green, Governance CI among them); posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 2, of which before the merge: 2 — cut/strings-g-n2-twin-on-release-v0-2 @ 41462a14b88711b8ce91bece9683b68c01cf6c37

Folder: D:/wt-data/gn2twin-g1-1216/rv. Preflight (r-01-preflight.txt, exit 0): HEAD is H; ls-remote prints H for the branch; porcelain is empty. The gate range B...H holds one commit (parent B) and no merges. PR 424 has head H, base release/v0.2, and is a draft (r-12-pr-view.txt).

## 1. The byte check, my own
Scripts: r-02-bytecheck.mjs, then r-03 and r-04 (log r-04-bytecheck.log, exit 0; the make step's log is r-04-make.log). r-02 crashed and r-03 had 3 FAILs. All of them were defects in my script, not in the code: a wrong item heading for the Extent row, a fence regex that missed indented fences, and the JSX comment taken from the first `{/*` in the file. r-04 fixes them under a new name. Nothing was overwritten.
- **Step 1.**
  - Main's sitting script equals the same file at 1b044372, both as the working file and by `git show` at 7e89c22a. All three sha256 are 98fc2927b2403bf88b27396114cb7a92ecbda92ecac5c8d5c99e2b84cbe502bf.
  - Each New was found once, by its item heading and its `Replacement words:` marker. Navigate is 61 bytes and Select 55 (line 170), N4 45 (line 174), N5 115 (line 180), N6 86 (line 185), and Extent 264 (line 244). Only Extent holds a code point above U+007F, one U+2014.
  - For information: the branch's own copy differs from 1b044372 (sha256 f34de333…), and it holds each of the six spans once.
- **Step 2:** 9 of 9 PASS.
  - Navigate and Select: the `click` literals equal the Newes, and the template line holds no mark.
  - N4: the literal, parsed as JSON, equals the New.
  - N5: the template after `${applied} ` equals the New.
  - N6: the literal is the one `Err` in the one NaN branch, on one line, with no backslash.
  - Extent: the `<dd>` lines, trimmed and joined by one space, equal the New, with no `{`. There is one Extent `<dt>`.
- **Step 3:** 6 of 6 PASS: both ToolSwitch `toBe`, R2 with 64, PE-4's `assert_eq!`, RC-UNKNOWN, and the new DescribeSummary literal.
- **Step 4:** 0 hits of 12 Old fragments in the ten files.
- **Step 5:** 7 of 7 PASS.
  - ToolSwitch's header ends with "(Amendment 1 A11); " followed by ADV-03 item 5's fence 2.
  - CommandBar's first paragraph ends with fence 3.
  - The `wkb.rs` comment equals G-N2's §2.3 New without its `// ` marker, line breaks read as one space.
  - The `DescribeSummary.tsx` JSX comment (lines 50 to 61) sits directly before `<dt>Extent</dt>` and equals the twin's §2.3 text (1089 bytes, sha256 eb123db0…). The file holds exactly one JSX comment more than at B.
  - W11 holds ADV-2026-12-15-12's line 16 once and not the Old. That line's sha256 with its newline is f2b3b2033e1671a7eaf9da0ea1e8800c1d452866b4da90261c564da7597e0091, which equals Amendment 1 item 5.
  - AB11 holds fence 5 once and not the Old.
- **Step 6:** 12 of 12 PASS.
  - In each of the ten files, the removed and added lines of B...H equal `git diff 147b3a0a 7395d5ac` byte for byte. The one exception is DescribeSummary.tsx's comment lines: 12 on the twin, 13 on main.
  - W11 and AB11 at H each equal the base line with exactly one replacement.
- **Total:** 42 PASS, 0 FAIL.

**Against the worker's w-13-bytecheck.log:** the same results, ALL PASS, with the same sha256 for the six Newes and the same W11 hash.

**Why w-12 failed (two FAILs), from the diff of w-12 and w-13:**
- w-12 made "the sitting script at the build base equals 1b044372" a requirement. The branch's copy differs, so that step failed.
- w-12 compared the `wkb.rs` comment with its leading `// ` still on.

w-13 makes the first an INFO line and strips `// ` before the second comparison. It also changes one INFO line about main's W11.

**Does w-13 weaken a step the form names? No.**
- Twin §4.5 step 1 and Amendment 1 item 8 compare *main's* file at a named main commit with 1b044372; w-13 does that at 5cbcce3f. The branch copy is "for information" (open point 5 (a)).
- G-N2 §4.5 step 5 reads comment markers as space.

Two notes on w-13, neither a weakening. It ran on the working tree at 15:26, before the commit at 16:30; r-04 confirms the result at H. Its step-5 comment checks are containment, not position; r-04 checks position.

## 2. Each clause of the five strings, on the branch
- **N3, Navigate:** "a click on a feature inspects it, unless a feature is pinned". **True.** In `clickEffect` (feature/clickEffect.ts), Navigate with a pin returns `keptPinned` and no transition; otherwise it dispatches `inspect.set`. `viewTransitions.ts` `inspect.pin` cannot pin with nothing inspected. A click on nothing, below the pick resolution, or after the session ended returns early and is not a click on a feature.
- **N3, Select:** "a click on a feature applies the mode to the selection". **True.** Outside Navigate, `clickEffect` always dispatches `selection.apply` with the mode, through `applySelectionMode`.
- **N4:** "No command matches that". **True.** `resolveDraft` (command/commandDraft.ts) returns `unknown-command` in two cases: a `/word text` where no entry that takes a condition has that word, and a `/word` that no entry's word starts with. `noteFor` (CommandBar.tsx) maps both to `COMMAND_UNKNOWN_NOTE`.
- **N4:** "Type ? for the list". **True.** A draft starting with `?` resolves to `help` over every entry (`resolveDraft`).
- **N5:** "It was not sent to the session history". **True.** `createStepQueue` `enqueue` reports `not-sent` at `waiting.length >= MAX_PENDING_STEP_RECORDS` and does not queue. App.tsx shows it through `stepNoticeText`.
- **N5:** "${report.waiting} earlier changes are still waiting to be sent or answered". **True.** In `drain`, the head stays in `waiting` until its `send` settles (`finally` shift).
- **N6:** "a Point with a NaN coordinate was met". **True.** `PointBuilder::push_wkb` tests `x.is_nan() || y.is_nan()`.
- **N6, the parenthesis:** **cannot say from the code** (D-2, item 4).
- **Extent (a), "not established at open":** **True.** `describe_dataset` in kernel/src/skp.rs sets `extent` with basis `not-established-at-open` and `value: None`.
- **Extent (b), "the map fits itself to the first features that arrive after an open":** **True.**
  - `WorkingCanvas` is keyed per dataset, and `hasAutoFitRef` starts false.
  - `pushBatch` and `pushTileBatch` fit once, to the first batch whose extent is not null.
  - On the default arm, `clearAllTiles` and `resetFitForNewGeneration` (which clears `fitAnchorRef`, the tile path's `priorExtent`) keep an empty or null-geometry batch from spending the fit.
- **Extent (c), "and again after an Apply or a Clear":** **True, and it names only some cases** (D-3, item 4).
  - In `applyFilter`, the candidate `requestViewport` goes to `reissueUnrestricted`, which calls `canvas?.resetFitForNewGeneration()` before its first await. `applyFilter` resets again on an `issued` outcome.
  - After the session has ended, `reissueUnrestricted` returns `session-ended` before any reset, and no features arrive. The clause still holds: it speaks of features that arrive.
- **Extent (d), "a reopened project shows the view it was saved with, when that view applies":** **True.**
  - In App.tsx's `[admitted]` effect, `savedView` is taken from `reopenViewRef` and applied by `canvas?.applyView?.(savedView)` after the first look's call, on both arms.
  - `applyView` sets `hasAutoFitRef` true.
  - `VIEW_NOT_APPLIED` covers the other case.
- **Extent (e):** see item 3.

**Untrue clauses: 0.** Nothing goes to the advisor under invalidator 1.

## 3. The Extent row's last clause beside the `bounds` field
**"a dataset-extent operation is not part of this build": true.**
- kernel/src/bundle/mod.rs writes `bounds` (with `bounds_basis`) into a published bundle's manifest. kernel/src/publish/mod.rs computes it as a union over the rows the publish stream writes, under the publish request's query, with basis `computed-over-published-rows`.
- It is a by-product of an export, written to the bundle and read by the bundle viewer (renderer/bundle-viewer/src/main.ts shows `bounds: <basis>`). It is not an operation that returns a dataset's extent.
- No SKP command returns one. The protocol's describe doc says that no `Dataset::bounds()` accessor exists. `describe` gives `not-established-at-open`.
- The shell reads no publish `bounds`: Grep finds `bounds` in no file under `frontends/shell/src/publish`.
- An unfiltered publish of a whole dataset does write a box over all its geometry rows into the manifest. That is the published rows' box in a file the app does not read back, not an extent operation of the app.

## 4. D-2 and D-3 on the branch
- **D-2 (N6's parenthesis).** Ordinary use reaches the message: a user file with a NaN Point row. The parenthesis states a convention of the format: WKB writes an empty Point as NaN coordinates, the encoding GeoParquet prescribes. It does not say the Point met is empty. **It does not read as an untrue clause.** The code cannot prove it, as declared.
- **D-3 (widened by Colour by).**
  - On the default arm the map also fits again after a card change (`changeClauses`, then `applyFilterWith`, then `applyFilter`) and after a refused Apply (the catch re-issues through the same `requestViewport`, so `reissueUnrestricted` resets).
  - It also fits again after a Colour by change while `attributesNotHeld === dataset`. That effect in App.tsx calls `issueQueryRef.current(null, null, activeFilterRef.current)`, which on this arm is `session.reissueUnrestricted`. That resets with no option: `resetFitForNewGeneration` takes none here, and Grep finds no `keepCamera`.
  - `attributesNotHeld` is set when `withinAttributeCeiling` (canvas/limits.ts) drops attributes in `WorkingCanvas`. Ordinary use with a large file reaches it; I did not measure how often.
  - The row does not say "only". An operator who sees a re-fit after a Colour by sees nothing the row denies. **It does not read as untrue.**
  - The source comment names the case. This is behaviour that main has fixed (colour-by-refill-keeps-the-view) and the branch has not: information for the advisor, not this piece's.

## 5. The comments and the walkthrough spans, clause by clause
**`DescribeSummary.tsx` comment (the architect's words, not the human's):**
- "the sitting script's replacement words": true (step 2).
- "said yes to at the sitting's row A3 (block (iii), filed 2026-12-06; approved with ADV-2026-12-06-14 item 4)": true. The block (iii) file holds `A3: yes`, and item 4 of the approved draft names "the Extent row at A3".
- "Its third clause names an Apply and a Clear": true.
- "default (candidate) residency arm": true (`DEFAULT_RESIDENCY_ARM` is `"candidate"`).
- "fits again … after a filter card change that the app sends": true (item 4).
- "after a refused Apply, whose re-issue … resets the fit as an Apply does (`reissueUnrestricted` …)": true.
- "after a Colour by change that reloads the features while the status bar says attributes were not held, whose reload goes through the same `reissueUnrestricted`": true. The guard is `attributesNotHeld !== dataset`, and the status bar shows `ATTRIBUTES_NOT_HELD_TEXT` under the same condition.
- "An Apply or a card change that no feature with a geometry matches leaves the camera where it stands": true on the default arm (item 2 (b)).
- "Not covered: the baseline arm, which only a dev build can select": **not exact.**
  - `setResidencyArm` is reached only through `registerE2eHook("setResidencyArm")`. That call sits in an App.tsx effect that returns when `!isInstrumentedBuild()`, and `registerE2eHook` itself returns when `!isInstrumentedBuild()`.
  - `isInstrumentedBuild()` is `import.meta.env.DEV || import.meta.env.VITE_MEASURE_BUILD === "1"`. Its doc calls the measure build "release-optimized-but-instrumented", a third build class besides dev and plain production.
  - So a measure build can select the baseline arm too. The shipped app cannot. Under AUTONOMY §31 this is an instrumented-build case: it does not block, and it is to be recorded in the source comment. Words are in finding 1.
- "where neither a refused Apply's re-issue nor a Colour by's reload resets the fit": true. On baseline, `issueQueryRef.current` is `issueViewportQuery`, which resets nothing. `applyFilter` resets only after an `issued` outcome, and the refused path returns before that.
- "which was not checked": true; I did not check it either.

**CommandBar header, last sentence (ADV-03 fence 3, the advisor's words):** true.
- Every other operator string in CommandBar.tsx keeps its mark: the notes, `COMMAND_UNAVAILABLE_MARK`, `commandFieldMore`, the input's `aria-label` and its `placeholder`.
- `N4: yes` is in the block (ii) file.
- Item 4 names N2 to N6.

**ToolSwitch comment (ADV-03 fence 2, the advisor's words):** true. The two `click` strings of `TOOLS` are the N3 Newes; `N3: yes`; item 4.

**`wkb.rs` comment (G-N2's §2.3, the architect's words):** true. "Either coordinate" is the `||`. "Refused" is the `Err`. The parenthesis is D-2's convention.

**W11 New (ADV-2026-12-15-12 item 1, the advisor's words):** true on the branch, clause by clause.
- The ask keeps its mark and its Old (OpenDuringExportAsk.tsx is unchanged).
- "still-running … untrue once the run ends while the ask stands": `report.ended` deletes the run from `exportRunsRef`, but `asking` changes only in `confirmOpen` and `answerOpenAsk`.
- "new-dataset-opened" and "open-dataset-closed … each untrue for a refused open": `runAdmitPath` (AdmissionPanel.tsx) returns on `refused` before `onAdmitted`, so nothing is opened or closed.
- "two click lines … (N3), with no mark": true at H.

**AB11 New (ADV-03 fence 5, the advisor's words):** true. Of the bar's lines only `COMMAND_UNKNOWN_NOTE` is unmarked. The `ClauseCards.tsx` constants and `clauseBlockedLine`, the bar's `aria-label` and `placeholder`, and the `filter.clauseNotSent` console statement keep their mark.

No clause of the advisor's texts is untrue.

## 6. N6 outside the engine
**None.** Searches at H (r-05-n6-search.txt, r-06-n6-search2.txt, r-07-n6-search3.txt; each exit 0):
- `git grep` for "NaN coordinate", "WKB's empty Point", "empty-Point convention", "a Point with a NaN" and "NaN (WKB" over frontends/shell/src, frontends/shell/e2e, frontends/shell/src-tauri/src, the walkthrough, kernel, protocol, renderer/bundle-viewer/src, KNOWN-LIMITATIONS.md, engine/tests and docs. The only hits are walkthrough P7 and KNOWN-LIMITATIONS item 31, both prose the form keeps.
- `engine.wkb` and "wkb: " across the same non-engine trees: two prose hits, a kernel/tests doc comment and SKP-V0.md. Neither holds the text or the mark.
- "[P6 placeholder] a Point" over the whole tree outside engine/, state/ and governance/: 0.
- `starts_with("[P6 placeholder]")` assertions in kernel and protocol tests: four, all for other refusals (publish encoding, redaction, a data-plane cancel), not N6.
- An earlier Grep-tool search with a glob stopped at its time limit, so I re-ran it with `git grep`.

## 7. The ceiling
r-08-ceiling.txt, exit 0. `git diff --numstat B...H` gives 10 files, all of them among §7's ten: 46 added and 19 removed, 65 in all, within 130. The form's own count, from the merge base with origin/release/v0.2 (which is B), gives the same. round.diff and numstat.txt in ref match my own diff by sha256 (508c4adf…, c159a459…).

## 8. Declared unchanged, and the places
- **Changed in round.diff:** none of `OpenDuringExportAsk.tsx`, `App.selection.test.tsx`, `App.tsx`, `WorkingCanvas.tsx`, `candidateArmSession.ts`, `clickEffect.ts`, `applySelectionMode`, `commandDraft.ts`/`resolveDraft`, `noteFor`, `createStepQueue`, `push_wkb`'s logic, KNOWN-LIMITATIONS, the e2e files, any command, `capabilities/`, kernel, protocol or ADR. None changed.
- **Each hunk is a place §2 changes:**
  - `wkb.rs`: comment, literal and PE-4.
  - Walkthrough: W11 and AB11.
  - `App.command.test.tsx`: the import and RC-UNKNOWN.
  - `DescribeSummary.test.tsx`: the new test.
  - `DescribeSummary.tsx`: the comment and the `<dd>`.
  - `CommandBar.tsx`: the header and the constant.
  - `ToolSwitch.test.tsx`: two literals.
  - `ToolSwitch.tsx`: the header, `TOOLS` and the template.
  - `stepRecorder.ts` and its test: one literal each.
- **The places §2.6 keeps are unchanged:** walkthrough A3 (still quotes "not established at open…"), P7 and W3; KNOWN-LIMITATIONS; the ToolSwitch RECORDED MUTATION comment; PE-4's doc; RB1; surfaceRegistry; point_stream.rs; geometry_admission.rs; the UC1 tests; RC8; the four DescribeSummary tests; the `noticeText` doc and `DescribeSummary`'s doc.
- **[P6 placeholder] marks removed:** only the N6 literal, PE-4's `starts_with` line (§2.4), `COMMAND_UNKNOWN_NOTE` and the hint template (matches w-14-checks.log).

## 9. Tests and mutations
- **§4.1 and §4.2:** the three changed literals and the two added tests are as stated, and step 6 shows them equal to PR 421's lines. Each added test carries a RECORDED MUTATION comment with no commit id. No other assertion changed and no test was removed.
- **Mutations** (w-20-mut.mjs; w-20-mut-a.log rc=0; w-25-mut-b.log rc=0). Each found its Old once, ran, and restored.
  - M-N3: Select's literal becomes the 2026-10-23 words. The hint test fails at line 71, Select's `toBe`; the other two named ToolSwitch tests pass (4 passed, 1 failed).
  - M-N4: the Old is restored. RC-UNKNOWN fails at line 309, column 76, the equality with the New. RC8, RC8 case b and both UC1 tests pass (28 passed, 1 failed).
  - M-N5: " or answered" is dropped. R2 fails at line 62, its `toBe`; R1 passes.
  - M-EXT: the Old `<dd>` is restored. The new test fails at line 71; the four existing tests pass.
  - M-N6: the literal is the form's text. PE-4 panics at the `assert_eq!` (wkb.rs line 1071, which at H is that `assert_eq!`), and `each_unreadable_point_row_is_a_typed_refusal_naming_what_was_met` passes (213 passed, 1 failed, rc=101).
  - The sha256 before and after are equal for all five. Each equals the blob at H and the file on disk (r-13-mut-hashes.txt). **5 of 5 as the form.**
- **The cut:** the M-N6 log was written at 16:37:46 local (15:37:46Z) and w-25's RESTORED line at 16:37:46.30 (r-17-mtimes.txt). The log ends with the full cargo result and rc=101. The run finished before the cut, and nothing the report claims rests on an unfinished run. The only file written after the resume is w-30-diff.txt (2026-12-16 09:02), whose sha256 equals round.diff.
- **`npm run verify`** (w-15-verify.log): Test Files 123 passed (123), Tests 1573 passed (1573), rc=0.
- **Engine cargo tests** (w-16-cargo-test.log): 55 result lines, 502 passed, 0 failed, rc=0. PE-4 and the stay-green test both pass (r-09-logs.txt).
- **fmt:** w-11-fmt1.log and w-17-fmt2.log are empty files with no rc line. Empty output is consistent with a pass, but the exit code was not logged. CI's Rust fmt job is green at H in both events, which closes it.
- **Cite check** (w-19-cites.log): verify:cites PASS, rc=0.
- **Worker's checks** (w-14-checks.mjs and its log): only the §7 files changed, at 65 lines. The §8 item 3 files and KNOWN-LIMITATIONS.md are equal at B and in the tree. The mark counts are as reported. The N6 literal is on one line (line 304).
- **No record calls a `verify-mutation` run an observation.** The worker's report says the opposite in so many words.
- **Worker report spot-checks, all true:** +46/−19; the w-01 hashes; the blob for `wkb.rs` equals main's a67aeac5 (r-16-blobs.txt); every number above.

## 10. Suites, e2e README, walkthrough P7, KNOWN-LIMITATIONS
- All four are out of the piece; none is in the numstat.
- In r-14-suites-kl.txt (exit 0), no e2e suite or README holds an Old or a New of the five. `command-bar.mjs` reads `.command-note` only for the Not-applied line.
- KNOWN-LIMITATIONS holds none of the five. Item 31 ("An empty Point (WKB's NaN coordinates)") stays true.
- P7 (c) lists the NaN refusal among the "new [P6 placeholder] strings" of its Part. I read it, as §2.6 and main's gates did, as the record of that Part's sight, whose words the human has since given, and not as made untrue in ordinary use. Invalidator 6 is not raised.
- Walkthrough A3 stays true (r-15-walkthrough-related.txt).

## 11. CI
`gh pr checks 424` gives exit 8, meaning checks are pending (r-10-pr-checks.txt). Names and states by workflow and event are in r-11-pr-checks-json.txt (exit 0), read at 2026-12-16T08:21:46Z. The run URLs name <owner>.
- **Governance CI — plan, queue, site:** "test · verify:plan · queue/site drift" SUCCESS (pull_request and push); "cfg boundary (PORTABILITY R2)" SUCCESS (both).
- **Product CI — shell:** "typecheck · build · vitest · cargo test" SUCCESS (both); "tauri build (NSIS, build-only, no signing)" SUCCESS (both).
- **Rust fmt:** "cargo fmt --check (workspace and src-tauri)" SUCCESS (both).
- **Product CI — Rust workspace:**
  - "L1 portable correctness · cargo test --workspace (ubuntu-24.04)": SUCCESS (both).
  - "L1 portable correctness · cargo test --workspace (macos-latest)": IN_PROGRESS (both).
  - "cargo test --workspace (windows-latest)": IN_PROGRESS (both).
- **DCO sign-off:** SUCCESS. **Exposure scan:** SUCCESS. **Ported notices:** SUCCESS (both).

The pending jobs are the Rust workspace tests on the macOS and Windows runners, started 08:02 to 08:06Z. From their names they rest on the workspace's cargo tests, not on this branch's records. None is red.

## 12. Block-on-sight
None seen, items 1 to 16.
- Item 1: the form is on main at 91994f2a (13:42), the span check was filed at 5cbcce3f (14:01, 0 open PRs into release/v0.2), and the build was committed at 16:30. No form gate is required.
- Item 14: no merge commit in B...H.
- Item 16: the comment equals §2.3's twin text. A change by finding 1's §31 words is allowed by item 16.

## 13. Posture
- (a) What docs/09 covers: **changes nothing.** The diff touches four display literals, one template mark, one engine refusal text, comments, two walkthrough spans and tests. It touches no command, grant, approval, audit or network path.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.** No kernel, protocol, data-plane or admission file changed. N6's text rides the terminal's existing String detail.
- (c) What the page is allowed to call: **changes nothing.** No `commands.rs`, no src-tauri file and no `capabilities/` file is in the diff (r-08's diff names; my grep for those paths found none).

## 14. Findings
1. **`frontends/shell/src/admission/DescribeSummary.tsx`, the JSX comment before `<dt>Extent</dt>`, its last sentence.**
   - Class: Documentation. It is non-blocking under AUTONOMY §31, as an instrumented-build case (invalidator 7, §31 path).
   - Before the merge: yes. Words only: yes. Not the human's wording; these are the architect's words (twin §2.3, Amendment 1 item 6), so the worker applies them with no re-gate and the PR body lists them.
   - Old, the comment's words with line breaks read as one space: "Not covered: the baseline arm, which only a dev build can select, where neither a refused Apply's re-issue nor a Colour by's reload resets the fit; and what the map fits to after a refused Apply whose re-issue is refused too, which was not checked."
   - New: "Not covered: the baseline arm, which only a dev build or a measure build can select, where neither a refused Apply's re-issue nor a Colour by's reload resets the fit; and what the map fits to after a refused Apply whose re-issue is refused too, which was not checked."
   - Clause check of the New:
     - (i) "which only a dev build or a measure build can select": `setResidencyArm` is reached only through `registerE2eHook("setResidencyArm")` in App.tsx. The enclosing effect returns when `!isInstrumentedBuild()`, and so does `registerE2eHook`. `isInstrumentedBuild()` is `DEV || VITE_MEASURE_BUILD === "1"`, and its doc names these the dev build and the measure build. A plain production build cannot select it. True.
     - (ii) "neither a refused Apply's re-issue nor a Colour by's reload resets the fit": baseline's `issueViewportQuery` resets no fit, and `applyFilter` resets only on `issued`. True.
     - (iii) "which was not checked": true.
   - Information for the advisor: main's comment at 7395d5ac carries the same "only a dev build" clause. That is main's matter and belongs with open point 9's declared difference.
2. **CI on PR 424 at H.**
   - Class: Evidence. Before the merge: yes, the merge request waits for green. Words only: no. No change is asked of the build.
   - The Rust workspace jobs on macOS and Windows were in progress in both events at 08:21:46Z. Form §5 predicts this CI green, so it is not yet observed.

**Files read:**
- In MAIN:
  - the twin's form and G-N2's form, both whole;
  - main's sitting script (lines 150 to 246);
  - `git show` at 1b044372 and 7e89c22a of the sitting script;
  - ADV-2026-12-15-03 and ADV-2026-12-15-12, both whole;
  - the directive list (names only) for -03, -04, -08, -12 and -15;
  - the block (ii) and block (iii) files (grep for the yes lines);
  - the ADV-2026-12-06-14 draft (item 4 line);
  - the span check record (grep);
  - docs/09 (head);
  - the ADR-019 and ADR-020 heads;
  - `git diff 147b3a0a 7395d5ac` for the ten files;
  - blob ids at 7395d5ac.
- On BRANCH, at H:
  - clickEffect.ts; viewTransitions.ts (grep); commandDraft.ts (`resolveDraft`); CommandBar.tsx; stepRecorder.ts;
  - App.tsx (`applyFilter`, the ask and `confirmOpen`, the hook gate, the `[admitted]` effect's saved view, `issueViewportQuery`, Colour by, `changeClauses`, the status bar);
  - WorkingCanvas.tsx (the fit, `applyView`, `resetFitForNewGeneration`, `clearAllTiles`, the attributes ceiling);
  - candidateArmSession.ts (`reissueUnrestricted`); residencyArm.ts; limits.ts (grep); isInstrumentedBuild.ts; e2e-test-surface.ts (`registerE2eHook`);
  - OpenDuringExportAsk.tsx; AdmissionPanel.tsx (grep); ClauseCards.tsx constants; surfaceRegistry.ts (grep); skp/types.ts (part); tileIngest.ts (grep);
  - kernel/src/skp.rs (describe); kernel/src/bundle/mod.rs; kernel/src/publish/mod.rs (bounds); protocol (grep);
  - renderer/bundle-viewer/src/main.ts (grep);
  - kernel/tests/publish.rs, typed_terminal_codes.rs and protocol/data-plane/tests/candidate_a.rs (excerpts);
  - KNOWN-LIMITATIONS.md line 406 and the walkthrough's lines 162 and 1651 (excerpts);
  - the ten changed files, by `git show`.
- In ref: SIZES.txt, numstat.txt, round.diff and worker-report.md.
- In w:
  - w-01-cmp.mjs and its log; w-05-texts.mjs; w-06-apply.mjs (grep);
  - w-10-apply.log; w-12 and w-13 bytecheck .mjs and .log; w-14-checks.mjs and its log;
  - w-15-verify.log; w-16-cargo-test.log; w-11 and w-17 (size); w-18-commitmsg.txt; w-19-cites.log (tail);
  - w-20-mut.mjs; w-20-mut-a.log; w-21-mut-M-N3.log; w-21-mut-M-N6.log; w-22-mut-M-N4.log; w-23-mut-M-N5.log; w-24-mut-M-EXT.log; w-25-mut-b.log;
  - w-refusal-1.txt. No m-* file was read.
- gh: `pr checks 424` (text and JSON) and `pr view 424` (head, base, draft).

**Paths needed and not given:** none.

**Departures from the brief:**
- I used `cd <given path> &&` in several Bash calls; the brief says no cd. Every path was one I was given.
- My code reads (sed, grep) went to the console, not to files in my folder. The checks proper are r-01 to r-17.
- Two extra read-only gh calls: `gh pr checks 424 --json` (r-11) and `gh pr view 424` (r-12).
- My byte-check script needed two corrected runs: r-02 and r-03 hold my script's defects and r-04 is the result.
- My `ls` of the w folder listed m-* names before a grep filter; none was opened.
- The first line adds `<branch> @ <commit>` after the brief's format, as my standing instructions require.

REPORT PATH: state/consults/gates/2026-12-16-strings-g-n2-twin-on-release-v0-2-build-reviewer.md

No call was refused.
