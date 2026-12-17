# G-AC10 shell's twin on release/v0.2: AC10's wordings 1 to 4 and 7 to 12 (preregistration, full form)

## Header
- **Authority.**
  - PLAN node `strings-g-ac10-shell-wordings-twin-on-release-v0-2`.
  - It rests on four rulings:
    - ADV-2026-12-06-40 item 5;
    - ADV-2026-12-15-07 item 25 (the twin's draft searches release/v0.2 for its Olds first);
    - the human's approval of ADV-2026-12-06-14, item 7 (its text is in `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md`; cited by item and not reproduced);
    - ADV-2026-12-17-30 item 3 (its place: after the sitting's result logs). I did not read this ruling; it is cited from the brief, in paraphrase.
- **The human's words and approvals, and the advisor's rulings:** as G-AC10 shell's Header and its Amendment 1. They are block iii, ADV-2026-12-06-14 items 4, 6 and 7, ADV-2026-12-15-07, ADV-2026-12-12-08, ADV-2026-12-06-40, ADV-2026-12-06-01 item 9, ADV-2026-12-13-28 items 1 and 3, and ADV-2026-12-15-14.
- **What "G-AC10 shell's form" means here:** `governance/forms/frontends/G-AC10-SHELL-WORDINGS-1-TO-4-AND-7-TO-12-PREREGISTRATION.md` on main at 22df9c59011d2ab7101ae5b07237f556e763c5ed, with Amendment 1. I read it from the custodian's copy, `gac10s-form-at-22df9c59.md` (sha256 e5dc8ac6… by SIZES.txt). "PR 422's diff" means `pr422-net.diff`, which is e6f0d361 against 8084bce7.
- **Grounds:** as G-AC10 shell's.
- **Base.**
  - Cut from `origin/release/v0.2` at its head when cut. That is fb6e881f today. The PR body names the head.
  - No merge of main and no record path. The form and its amendments go on main.
  - The advisor checks and merges (ADV-2026-11-26-21 item 1). The sitting folder is not touched (ADV-2026-12-06-40 item 5).
- **Order.**
  1. The form goes on main.
  2. The custodian runs the span check for release/v0.2 at the form's commit, with the open PRs into release/v0.2. I cannot see those PRs.
  3. Then the build. No form gate is recommended (open point 4).
- **Append-only, Turn:** as G-AC10 shell's.
- **What this piece does not carry:** as G-AC10 shell's. That is wording 5 (it has its own twin), wording 6, and 13 to 20 (their own twin).

## §0. Disclosure

### 0.1 Conventions
As G-AC10 shell's §0.1:
- The News are copied into code and tests by script from the filed block iii.
- No New carries a mark.
- The value slots are filled as the branch's code fills them.
- The folder is `frontends/shell/src/`.

### 0.2 The ten strings on the branch
- **The Olds.** For each wording, the branch's Old is G-AC10 shell's §0.2 Old of the same number, at the same file and symbol. I compared them by reading, not by script; the span check of Order step 2 confirms by script. **No Old on the branch differs from main's Old before PR 422.**
- **The News.** Each New is copied from G-AC10 shell's §0.2, verbatim. Amendment 1 changes no New. I copied them from the read tool's display, not by script, so the advisor's script should check them.

1. `NO_COLUMN_PROJECTED_TEXT`, `feature/FeatureTab.tsx`. New, verbatim: `No attribute fields are shown for this dataset.`
2. `NOT_HELD_TEXT`, `feature/FeatureTab.tsx`. New, verbatim: `This feature’s attributes aren’t available in this view. The app reached its memory limit for attributes.` It holds two U+2019 apostrophes.
3. The line `unprojectedLine` builds: its two parts and its join, `feature/FeatureTab.tsx`. New, verbatim: `Fields not shown in this view: {columns}.` For the count, when present: `Additional fields left out: {n}. The map can show up to 32 attribute fields at a time.` Parts, slots and join are as G-AC10 shell's §0.2 item 3.
4. `ATTRIBUTE_NULL_MARKER`, `attributes/values.ts`. New, verbatim: `No value recorded`
7. The `aria-label` of the Attributes section, in `attributesSection` (`feature/FeatureTab.tsx`). New, verbatim: `Attributes`
8. The message of `UnexpectedProjectionError`, `canvas/decodeBatch.ts`. New, verbatim: `Cannot read this batch safely. Its attribute list is {…}, its fields are {…}, and this view requested {…}. The lists do not match; the app will not guess which field is which from its position.` The slots are filled as in G-AC10 shell's §0.2 item 8.
9. The column-type throw in `copyAttributes`, `canvas/decodeBatch.ts`. New, verbatim: `Cannot read attribute field {name}: the map does not support its type ({type}).`
10. The throw in `readCell`, `attributes/values.ts`. New, verbatim: `Cannot read this attribute value: the map does not support type {type}.`
11. `HOVER_SESSION_COVERAGE_LOST_TEXT`, `canvas/HoverReadoutView.tsx`. New, verbatim: `The app could no longer monitor the source file. The map was cleared, and its features can no longer be identified. Reopen the dataset to continue.`
12. `ENDED_BECAUSE["coverage-lost"]`, `feature/FeatureTab.tsx`. New, verbatim: `the app could no longer monitor the source file`

**What differs on the branch around the strings.** The Olds themselves are the same; these three things are not:
- (a) **The frame of `noticeText` keeps its mark on the branch.** The branch returns `[P6 placeholder] The selection ended: …, because <reason>.`. Main's frame has no mark (PR 422's diff, the notice test literal). So New 12 shows inside a marked frame in two places: the Feature tab's notice and the status bar's ended-selection item. This is D-7 and open point 2.
- (b) **The header of `FeatureTab.tsx` differs.** The paragraph on labels ends "Everything else is a P6 placeholder." on the branch. Main's ends with the sentence on marked strings and on ADV-2026-12-06-10 item 1. See §2.2 and open point 1.
- (c) **The engine admits more types on the branch.** `admit_attribute_type` (`engine/src/attributes.rs`) still admits `LargeUtf8` and `Utf8View`; main narrowed that under PR 364. See D-1 and open point 3.

Every place of every wording exists on the branch.

### 0.3 The span check, read on the branch
I searched with Grep for the Old fragments and the Old spans across `frontends/`, KNOWN-LIMITATIONS and the milestone-4 form. I counted 24 places in 11 files that hold an Old, or a test assertion on an Old's words. Every one is a place PR 422 changed on main.

**Product files (13 places):**
- `FeatureTab.tsx`: `NO_COLUMN_PROJECTED_TEXT`, `NOT_HELD_TEXT`, the two parts and the return of `unprojectedLine`, the `aria-label`, and `ENDED_BECAUSE`'s coverage-lost value.
- `values.ts`: `ATTRIBUTE_NULL_MARKER` and the throw in `readCell`.
- `decodeBatch.ts`: the two lines of the message of `UnexpectedProjectionError`, and the throw in `copyAttributes`.
- `HoverReadoutView.tsx`: `HOVER_SESSION_COVERAGE_LOST_TEXT`.

**Tests (11 places):**
- `FeatureTab.test.tsx`, five places: the notice literal; `toContain("lost coverage")`; the literal for 3; `toContain("not held")`; `toContain("No attribute column is projected")`.
- `HoverReadoutView.test.tsx`: `toContain("lost coverage")`.
- `App.lateResult.test.tsx`: `toContain("lost coverage")` on the notice.
- `App.attributes.test.tsx`: the line in PA-R2.
- `TableTab.test.tsx`: the cell literal.
- `decodeBatch.test.ts`: the regex in PA-U3.
- `e2e/attributes.mjs`: `NULL_MARKER`.

**Places that stay:**
- Walkthrough row AC10, which names the strings by subject and by constant (§2.5).
- The RECORDED MUTATION comments that quote Olds, in `FeatureTab.test.tsx`, `HoverReadoutView.test.tsx` and `App.lateResult.test.tsx`. They are history.

**No branch file holds an Old that main's did not.**
- Other hits for "lost coverage" are not AC10's strings. Some are comments: `App.tsx`, `liveTicketSet.ts`, `pick.ts`, `selection.ts`, `workspaceState.ts`, `terminalShapes.ts`. One is the string in `formatRefusal.ts`, "The advisory watch on this source lost coverage of it while it was open", which main holds too.
- The custodian's span check at 3155382e read release/v0.2 at 53067778 and found the same places.

### 0.4 No other disclosure
- As G-AC10 shell's §0.4. On the branch, 11 and 12 stay true by the same code (§2.1).

## §1. May and may not claim
As G-AC10 shell's §1, read for release/v0.2, with these changes:
- "anything about release/v0.2 before its twin" is struck.
- **Added to may not claim:**
  - that the notice and the status bar's ended-selection item read without a mark on the branch (D-7);
  - anything about main.

## §2. The change

### 2.1 Each clause against the branch's code
Each verdict below is on the branch's own code, by file and symbol.

- **1. True.**
  - The text shows when the row is `null` (`attributesSection`).
  - `readRow` (`attributes/values.ts`) gives `null` only for a `null` block.
  - `copyAttributes` (`canvas/decodeBatch.ts`) returns `null` only when the projection is `null`.
  - `projectionFor` (`attributes/projection.ts`) gives `null` when no column is projectable.
  - The inspected row is `readRow`'s result at the click (`canvas/clickPick.ts`, `resolveClickPick`; `feature/clickEffect.ts`, the `inspect.set` transition).
- **2. True.**
  - `readRow` gives "not-held" for a "not-held" block or one with `kept: "match"`.
  - Both arise only past `RESIDENT_ATTRIBUTE_MAX_BYTES` (`canvas/limits.ts`, `withinAttributeCeiling`).
  - "aren’t available in this view": true. KNOWN-LIMITATIONS item 51 on the branch says a batch loaded again is read again.
- **3. True.**
  - (a) `notProjected` (`projectionSummary`) is the columns that are not projectable, other than the geometry and identity columns. They are not shown.
  - (b) `leftOut` is the projectable columns past the cap, and `ATTRIBUTE_PROJECTION_MAX` is 32, per open.
  - Each part shows only when it applies.
- **4. True.** `displayValue` returns the marker for a `null`-kind value. It is used by the Feature tab (`attributesSection`) and the Table's cells (`table/TableTab.tsx`).
- **7. True.** It is the section's accessible name.
- **8. True.**
  - It is thrown when `attribute_columns` or the field names are not the open's list, in order, after `id` and the geometry column. The batch is then refused, not read by position.
  - "this view requested": ADV-2026-12-15-07 item 3.
- **9. True.**
  - It is thrown when `isReadableAttributeType` is false for a projected column.
  - The Table decodes with the same `decodeBatch` (`table/tableSource.ts`, `add`).
  - A throw there becomes a `SinkPoisoned` terminal (`streaming/adapterWs.ts`). The Table's `terminal` shows it through `formatTerminalRefusal`.
- **10. True.** `readCell` throws it for a type outside the same readable set.
- **11 and 12. True.** The same chain as G-AC10 shell's §2.1, each link checked on the branch:
  - **The shell side.** `sessionEndReasonOf` (`App.tsx`) maps everything but `engine.source_changed` to "coverage-lost". `isSessionEndedTerminal` and `isSessionEndedRefusal` (`streaming/liveTicketSet.ts`) admit only the two codes. `buildSessionEndedOwnerDetail` (`App.tsx`) maps "observed-change" or anything else to those two codes. `skp/events.ts` refuses any reason outside "observed-change" and "coverage-lost".
  - **The kernel side.** `reason_of_signal` (`kernel/src/skp.rs`) maps `WatchSignal::CoverageLost` to `SessionEndReason::CoverageLost`. The watch sink's `LatchState::Admitted` arm alone ends the generation with it. `SkpHost::end_generation` and `end_session_if_source_changed` (`kernel/src/lib.rs`) pass `ObservedChange` only. The other `CoverageLost` sources in `skp.rs` are in `#[cfg(test)]` fixtures.
  - **The engine side.** `watch_thread` (`engine/src/watch.rs`) raises `CoverageLost` on a read error other than the disarm's abort, on a 0-byte completion, and on a failed re-issue, and then returns.
  - **"The map was cleared."** `DEFAULT_RESIDENCY_ARM` is "candidate" (`residency/residencyArm.ts`), and `endCandidateSession` calls `clearAllTiles` (`residency/candidateArmSession.ts`). On the baseline arm, `endSession` goes through `clearResidency` (`streaming/viewportStreamManager.ts`).
  - **The latch.** `handleSessionEnded` and `endSessionForDataset` (`App.tsx`) hold the latch until a reopen.
  - **In the frame.** New 12 is also true inside the branch's marked frame (§0.2 (a)).

**Untrue clauses among the ten News: none.**

**D-1 to D-6 on the branch:**
- **D-1 holds, but on a different ground than main's.**
  - `projectionFor` projects only what describe marks projectable.
  - The branch's `admit_attribute_type` still admits `LargeUtf8` and `Utf8View`, which `isReadableAttributeType` does not read.
  - So the branch's code alone cannot show that the engine emits only types the shell reads. That rests on PR 364's finding on main: the product connection exports text only as plain `Utf8`.
  - The branch's `Cargo.lock` holds the same `duckdb` 1.10505.0, with the same checksum as main's.
  - Clause 9 is true either way. Only D-1's sentence changes (open point 3).
- **D-2 holds.** Every block `readRow` reads comes from `copyAttributes`, or from `keepMatchColumn` over a block that was already checked.
- **D-3 holds.**
  - KNOWN-LIMITATIONS item 57 on the branch is the same.
  - Row AC10 says no step provokes 11 or 12.
  - Off Windows, `watch.rs` arms as `ChecksOnly`.
- **D-4 holds** on the branch for wordings 5 and 6.
- **D-5 is struck.** It is what the twin does.
- **D-6 holds.** `SESSION_END_EVENT_QUEUE_BOUND` is 64, and the session-end event is sent with `try_send` (`kernel/src/skp.rs`).
- **New D-7.** On the branch, New 12 is shown inside the marked frame of `noticeText`. The twin does not remove that mark (§8 item 6).

### 2.2 Product files
As G-AC10 shell's §2.2, with these differences:
- **`feature/FeatureTab.tsx`.**
  - The attribution line of G-AC10 shell's §2.2 goes after the header paragraph that ends "Everything else is a P6 placeholder.", as a paragraph of its own (F5).
  - That sentence is untrue after the twin: 1, 2 and 3 become the human's words, and 7 stands unmarked. The architect's replacement words, for the comment only, are in open point 1.
  - "Stays" also covers the marked frame of `noticeText`.
- **`attributes/values.ts`, `canvas/decodeBatch.ts`, `canvas/HoverReadoutView.tsx`:** as G-AC10 shell's §2.2, byte for byte. Each Old comment is the same on the branch, and each clause of each New comment is true against the branch's code.

### 2.3 Test-file comments
As G-AC10 shell's §2.3. The Old describe doc of `HoverReadoutView.test.tsx` is the same on the branch.

### 2.4 The e2e suite's literal
As G-AC10 shell's §2.4. The branch's `e2e/attributes.mjs` reads `NULL_MARKER` only in PA-E1, and `tab.unprojected.includes("d32")` stays true.

### 2.5 The walkthrough, KNOWN-LIMITATIONS and the e2e README on the branch: unchanged
- **Rows that show a wording:**
  - **AC2** names the marker and the line of left-out columns by subject. It quotes no Old.
  - **AC10** names them by subject and by constant: `UnexpectedProjectionError`, `HOVER_SESSION_COVERAGE_LOST_TEXT`, `ENDED_BECAUSE`, and "the source watch lost coverage of the file" as the cause. It quotes no Old literal, so there is no Old/New pair for it. Each sentence stays true, as in G-AC10 shell's §2.5.
  - **AC12** is wording 5's row and is not touched.
- The last amendment AC10 points to is milestone-4's Amendment 30, the last on the branch too. A Grep finds no AC10 string in that form.
- KNOWN-LIMITATIONS items 51 and 57, and the attributes entry of the e2e README, stay true.
- **None becomes untrue.**

## §3. Fixtures
As G-AC10 shell's §3.

## §4. Tests and mutations

### 4.1 Tests that stay
As G-AC10 shell's §4.1. Every name exists on the branch: PA-U4, PA-A1, `shows a status item when the canvas keeps a batch without attributes, and not for the next open`, and the other tests of the named files.

### 4.2 Lines that change, and tests added
As G-AC10 shell's §4.2, and as PR 422's diff, test by test, with one difference:
- **The notice literal** in `the notice and the last-click line name each end reason in their own words`.
  - Old on the branch: `[P6 placeholder] The selection ended: 2 selected features were dropped, because the source watch lost coverage of the file.`
  - After: the same frame, mark included, with New 12 as the reason.
  - PR 422's literal, which has no mark, would fail on the branch.

The two tests added are the same, by name:
- `PA-U3b: a projected column of a type the shell does not read is refused with its name and its type`;
- `readRow refuses a value of a type it does not read, naming the type`.

Two facts make them carry over:
- The branch's `BatchAttributes` has `kept`, so the block literal of the readRow test compiles.
- The branch's `apache-arrow` is 21.2.0, as main's, so `Float16` renders as on main.

The `float16` kind goes into `testUtils/attributeBatchIpc.ts` as in the diff.

### 4.3 Mutations
- M-1 to M-12, as G-AC10 shell's §4.3, each naming the same test, every name present on the branch.
- Each is observed at the twin's build commit, by the four steps of that section, and recorded with the commit.
- No record calls a `verify-mutation` run an observation.

### 4.4 Byte check
As G-AC10 shell's §4.4, with these changes:
- Step 2 compares the notice literal as the branch's frame with New 12 in the reason slot.
- Step 3 reports any `[P6 placeholder]` left in the ten places. The mark of the frame is outside them and is reported as kept, not as a failure.

### 4.5 The e2e suite: once, at the twin's head (open point 6)
- **The suite:** `frontends/shell/e2e/attributes.mjs`, by `npm run e2e:attributes`, which is in the branch's `package.json`. It runs once at the twin's head, in its own port turn.
- **The step that reads the change:** PA-E1 compares a NULL with New 4. PA-E3 reads no NULL marker.
- **The environment, as the branch's e2e folder has it:**
  - **`SPATIAL_E2E_CDP_PORT`:** `CDP_PORT` in `lib.mjs`, default 9223. Set it only if the port is not 9223.
  - **The launch:** `attachOrLaunch` spawns `npx tauri dev` with `env: process.env`, so inherited values reach the app as they are.
  - **`SPATIAL_IDE_AUDIT_LOG`:** set by the brief to an absolute path under the run's own folder on D:, made before launch (ADV-2026-12-13-28 item 1).
  - **`LOCALAPPDATA`:** the suite does not set it. Grep finds no `SPATIAL_E2E_OWN_STORE` on the branch. Which store the app runs under is open point 6.
  - **`CARGO_TARGET_DIR`:** read in `lib.mjs` only for an exe path. The `tauri dev` build uses the target the brief names.
- **Fixtures:**
  - The path is fixed in the suite at `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\`.
  - The files are `attributes-multitype.parquet`, its oracle, and `filter-zoned.parquet`, made by the cargo test the README entry names.
  - The suite records each fixture's sha256 before and after.
- **The log-folder lines:** ADV-2026-12-13-28 item 3.

## §5. Predictions, unchanged, invalidators, gaps
As G-AC10 shell's §5, with these changes:
- **Predicted:** CI on the PR into release/v0.2 is green:
  - `product-ci-shell` runs, by `frontends/shell/**`;
  - `governance-ci` does not run, since the twin touches no `.rs` file and no PREREGISTRATION file;
  - `product-ci-rust` does not run.
- **Declared unchanged (added):**
  - the frame of `noticeText` and its mark;
  - `admit_attribute_type`;
  - every engine and kernel file.
- **Invalidators:**
  - 2 is read on release/v0.2 and its open PRs.
  - 5's base is the twin's base.
  - 6 is replaced by: any commit that merges main, and a conflict with release/v0.2's movement since the base.
- **Gaps:**
  - D-1 restated as in §2.1;
  - D-5 struck;
  - D-7 added.

## §6. Instruments
As G-AC10 shell's §6.

## §7. Ceiling
- **Ceiling:** open point 5. Recommended: at most 140 changed lines over at most 13 files, the form excepted. An overrun is class 8, and this line is never edited to match.
- **Counted by** `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD`, read at a named commit.
- **The 13 files:** PR 422's 13, by `pr422-net-numstat.txt`. `testUtils/attributeBatchIpc.ts` is now certain.

## §8. Block-on-sight
G-AC10 shell's items 1 to 12 stand, with Amendment 1's sentence for item 9, read for the twin. Item 1's span check is release/v0.2's. New items:
- 13: any commit that merges main;
- 14: the mark removed from the frame of `noticeText`, or from any string that is not one of the ten;
- 15: a header sentence in `FeatureTab.tsx` other than open point 1's ruled words;
- 16: any engine or kernel file touched.

## §9. Gates
- **Form gate:** none recommended (open point 4).
- **Build gates: architect and reviewer, both full.**
  - Each reads `origin/release/v0.2...HEAD` (three-dot), from the merge base of the twin's branch with origin/release/v0.2.
  - Each does, against the branch's code:
    - every clause of the ten News;
    - D-1, with PR 364's ground, D-2, D-3, D-6 and D-7;
    - the comments of §2.2 and §2.3, and the header sentence of open point 1;
    - §2.5's texts;
    - the byte check and the mutations' record.
  - The reviewer also checks the ceiling.
- **Posture.** Any sentence other than "changes nothing" goes to the advisor before the merge request.
  - (a) What docs/09 covers: **changes nothing.** The twin touches display literals, thrown messages, comments and test literals. It touches no command, capability, approval or audit path.
  - (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.** Messages 8 and 9 are decode errors inside the shell. Inside the Table route, 9 reaches the Table as the detail of an existing `SinkPoisoned` terminal. No admission code, wire schema or kernel file is touched.
  - (c) What the page may call: **changes nothing.** `commands.rs` and `capabilities/` are not touched.
  - **Integration binary: none reached.** No Rust source or Cargo file changes, so no cargo integration-test binary changes. The shell's built page changes, and the app embeds it.
- **Checks:**
  - `npm ci` and `npm run verify` in `frontends/shell`, both scripts present on the branch;
  - the CI that starts on the PR;
  - M-1 to M-12;
  - the byte check;
  - the attributes suite once (§4.5).
- **No merge of main.** The advisor merges.

## §10. Amendments
(Opens empty.)

## Open points
1. **The `FeatureTab.tsx` header sentence "Everything else is a P6 placeholder."** After the twin it is untrue of 1, 2, 3 and 7.
   - Choices:
     - (a) replace it with the architect's words: `Every string here still marked [P6 placeholder] is a P6 placeholder.`, with the mark in code marks, as in the first clause of main's own sentence (PR 422's diff, context);
     - (b) leave it, which leaves a comment clause untrue;
     - (c) cut it.
   - Clause check of (a): each marked string in the file is a placeholder, and the sentence says nothing of the unmarked ones. True. It costs 1 line in and 1 out.
   - Recommendation: **(a).** These are not the human's or the advisor's words, and ADV-2026-12-15-14 item 2 allows another true sentence in the comment.
2. **D-7, New 12 inside a marked frame.**
   - Choices:
     - (a) declare it a gap. The frame keeps its mark, because unmarking it is not this twin's (§8 item 6).
     - (b) bring it to the advisor as a v0.2 matter.
   - Recommendation: **(a).** The advisor names whether the strings unmarked on main under ADV-2026-12-06-10 item 1 have a twin.
3. **D-1's ground.** The branch's engine admits `LargeUtf8` and `Utf8View`.
   - Choices:
     - (a) restate D-1 on PR 364's finding, with the same duckdb crate;
     - (b) bring it to the advisor as an engine difference of the branch.
   - Recommendation: **(a).** No clause of a New depends on it.
4. **Form gate.**
   - Choices:
     - (a) none, with both build gates full, as the twins before;
     - (b) the reviewer alone, as main's piece had.
   - Recommendation: **(a).** The only new text is open point 1's sentence and D-7.
5. **Ceiling.**
   - Choices:
     - (a) 140 over 13 files;
     - (b) 140 over 14 files, as ruled for main (ADV-2026-12-15-07 item 23).
   - Recommendation: **(a).**
6. **The e2e run and its store.**
   - Choices:
     - (a) `attributes.mjs` once at the twin's head. The reason of ADV-2026-12-15-07 item 22 holds, since the suite's literal changes.
     - (b) none, as the G-Y4 and G-N2 twins had.
   - Recommendation: **(a).**
   - The store: the branch's suite sets no `LOCALAPPDATA`, so the app runs under the inherited store. I recommend the brief sets a fresh `LOCALAPPDATA` under the run's folder on D:, made before launch. The advisor names it.
7. **The final merge of release/v0.2 into main.**
   - After the twin, the ten texts and every changed test line equal main's.
   - These still differ:
     - the frame of the notice, its mark and its test literal;
     - the header sentence of `FeatureTab.tsx` (equal to main's first clause if point 1 is (a));
     - the engine's admission list.
   - Recommendation: declare it, to be settled at that merge, as the other twins did.

**Estimate.** PR 422's numstat is 79 in and 35 out, so 114, over 13 files. The notice literal keeps its mark at the same line count. Point 1 (a) adds 1 in and 1 out. **About 80 in and 36 out, about 116, over 13 files.**

## Amendment 1 — 2026-12-17 — the custodian's, in the form's own commit, under ADV-2026-12-17-32: the draft taken; its seven open points answered; the ten News made by script from main's form; the branch's tip now; the three rules

*Made in the form's own commit, before any outcome. Everything above this amendment is the section of the architect's filed draft (`state/drafts/2026-12-17-ac10-shell-wordings-1-to-4-and-7-to-12-g-ac10-shell-twin-on-release-v0-2-architect-draft.md`) that begins at its title and ends before the separator above its list of files read, byte for byte, but for one change, ruled: in section 0.2 each of the ten News is put in from main's form by script (item 8 below). Where the text above leaves a choice open, the answer below binds. The ruling is filed at `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-32-the-two-twin-drafts-ruled-wording-5-first-the-shell-wordings-second-one-twin-for-the-block-v-marks.md`; each item below names the ruling's item, in paraphrase.*

1. **G-AC10 shell's form.** Wherever this form says "G-AC10 shell's", it names `governance/forms/frontends/G-AC10-SHELL-WORDINGS-1-TO-4-AND-7-TO-12-PREREGISTRATION.md` as it stands on main at 4ad0773bcc7bd5445ac499012e975c391d9d74de, with its Amendment 1. That file has not changed since 22df9c59, the commit the draft read. A later amendment to it changes nothing of this one.
2. **Open point 1: (a)** (item 1). The header sentence of `feature/FeatureTab.tsx` becomes the architect's words, `Every string here still marked [P6 placeholder] is a P6 placeholder.`, with the mark in code marks as the draft has it.
3. **Open point 2: (a), a declared gap** (item 2). The frame of the notice keeps its mark in this twin. The gap closes with a twin of its own, the node `strings-block-v-the-twenty-marks-twin-on-release-v0-2` (the ruling's item 12).
4. **Open point 3: (a)** (item 3). D-1 is restated on the finding of pull request 364.
5. **Open point 4: (a)** (item 4). No form gate. Both build gates, the reviewer's and the architect's, full.
6. **Open point 5: (a)** (item 5). At most 140 changed lines over at most 13 files, the form excepted, counted as §7 says.
7. **Open point 6: (a)** (item 6). The attributes suite runs once at the twin's head, under a store of its own. The tester's brief sets `LOCALAPPDATA` for the suite's command to a new folder under the run's own folder on D:, made before the launch, and the audit variable as the draft has it. The report says where the app wrote its store and its session log. If the suite then does not find something it reads, the tester stops and quotes it, and it goes to the advisor; there is no second run under the inherited store.
8. **Open point 7: declared** (item 7), as the draft has it.
9. **The ten News** (item 8). The draft typed them from a display. Each is now taken by the custodian's script from main's form at 4ad0773bcc7bd5445ac499012e975c391d9d74de, from the line that begins `New, verbatim (block iii, wording <n>` (for 3, the line inside the fence under it), and put in place of the draft's text. The script compared the two first: all ten were the same bytes, so section 0.2 above is the draft's bytes. Their sizes, in UTF-8: New 1, 47 bytes; New 2, 109 bytes; New 3, 161 bytes (the whole line, its two spans in code marks with the words between them); New 4, 17 bytes; New 7, 10 bytes; New 8, 199 bytes; New 9, 79 bytes; New 10, 71 bytes; New 11, 147 bytes; New 12, 47 bytes. The build worker still copies each New into the code and the tests from the filed block iii, as G-AC10 shell's §0.1 says, never from this form.
10. **The base** (item 11). Wording 5 has merged into `release/v0.2`, so the branch is cut from its tip when the build starts; at this commit that tip is 1f83f81147233820faea920d8aec206c0e62b279. Since the draft read fb6e881f, the branch has moved by `KNOWN-LIMITATIONS.md` +2/-2, `frontends/shell/MANUAL-WALKTHROUGH.md` +863/-123, `frontends/shell/src/App.attributes.test.tsx` +3/-1, `frontends/shell/src/App.tsx` +2/-2. Of these, `frontends/shell/src/App.attributes.test.tsx` is among the 13 files of pull request 422. The span check of the Header's Order, step 2, runs at this form's commit against 1f83f811. A place that it does not find as the draft names it goes to the advisor before the build.
11. **The three rules** (ADV-2026-12-17-39 item 4, `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-39-the-design-message-item-3-noted-at-the-migration-plans-end-three-rules-on-shell-forms-the-finishing-pass.md`). The human's three rules, lines 20 to 22 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`, byte-copied, sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9:

```text
- An operation says which records it will use, and how many when that is known, beside its button.
- Scrolling never changes a control that is not open.
- Opening a tool never moves the map.
```

   - **Rule 1** (an operation says which records it will use, beside its button): not touched. The piece changes ten strings the user reads, their doc comments and the tests and the e2e literal that compare them. No operation and no button changes.
   - **Rule 2** (scrolling never changes a control that is not open): not touched. No control and no scroll handling changes. Wording 7 is the Attributes section's `aria-label`, whose text stands.
   - **Rule 3** (opening a tool never moves the map): not touched. No tool, camera or fit code changes. Wording 11 is the text shown when the map is cleared; what clears the map does not change.
   Both build gates read this item and say whether each claim holds at the head.
