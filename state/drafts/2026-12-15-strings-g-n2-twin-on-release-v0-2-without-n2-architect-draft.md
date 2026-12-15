# N3 to N6 and the Extent row on release/v0.2, without N2, the twin of G-N2: the architect's draft at 53067778

*Filed by the custodian. The report of the architect (Opus), the draft of the form of G-N2's twin (PLAN node strings-g-n2-twin-on-release-v0-2), made after PR 421 merged into main as 7395d5ac (ADV-2026-12-06-40 item 5; ADV-2026-12-15-08 item 8), read on a worktree of release/v0.2 at 53067778973c9ea0cf23896239be59f558d0e6ec and one of main at 7395d5acf9d4de552fc1968e66b143d2cf6eec60. By the facts script its first call was at 2026-12-15T11:04:19.395Z and its last at 2026-12-15T11:13:51.544Z, on claude-opus-5-5 alone, its calls Read 114, Grep 128, SubagentHandback 1, none of them into the main checkout. Received before 2026-12-15T11:15:42Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (36637 bytes, sha256 e2c6a122437b01d83e8645d72b41b34b1fdf780ac4d12e5fc9ee399a20da4528). A draft, not a gate verdict. Its two untrue clauses are two clauses of main's `DescribeSummary.tsx` comment, read on the branch, not clauses of the human's strings. It goes to the advisor once, before any form is committed (the advisor's message after the merge of PR 421, paraphrase).*

---

G-N2 TWIN DRAFTED ON release/v0.2 53067778: places 5; untrue clauses 2; files 10; lines about 66; open points 9

Read at release/v0.2 53067778973c9ea0cf23896239be59f558d0e6ec (D:/wt/read-twin-gn2-rel-1215) and main 7395d5acf9d4de552fc1968e66b143d2cf6eec60 (D:/wt/read-twin-gn2-main-1215). I ran no git command. On untrue clauses: the 2 are both in main's `DescribeSummary.tsx` source comment, which is the architect's and the reviewer's words, read as if it stood on the branch. No clause of the five strings is untrue, and no clause of the advisor's texts is.

---

# G-N2's twin on release/v0.2: N3, N4, N5, N6 and the Extent row at A3, without N2 (preregistration, full form) — ARCHITECT DRAFT

## Header
- **Authority.**
  - PLAN node `strings-g-n2-twin-on-release-v0-2`, proposed 2026-12-15. It is made under ADV-2026-12-06-40 item 5 and ADV-2026-12-15-08 item 8. ADV-2026-12-15-10 item 6 makes N2 a piece of its own, with its own twin, so N2 is not carried here.
  - **The human's words and approvals:** as G-N2's Header. They are the lines `N3: yes` to `N6: yes` of block (ii) and `A3: yes` of block (iii), with ADV-2026-12-06-14 item 4. Item 7 of ADV-2026-12-06-14 (approved by the human) sends each group to v0.2 as a piece of its own. Recommendation: quote item 7 by script at the form's commit, as G-Y4's twin did under ADV-2026-12-15-02 item 9.
  - **The advisor's rulings:** as G-N2's Header, plus:
    - ADV-2026-12-15-04 item 4 (the `bounds` field beside the Extent row's last clause);
    - ADV-2026-12-15-08 (N2 leaves the piece);
    - ADV-2026-12-15-12 item 1 (the W11 span main holds; open point 2).
    - None of them is the human's words.
  - **"G-N2's form"** means `governance/forms/…` for G-N2 as main has it at 7395d5ac, with Amendments 1 to 3. I read it from the custodian's copy, `gn2-form-at-7395d5ac.md` (sha256 eb7b38d9… by SIZES.txt).
- **Grounds:** as G-N2's. On the branch the piece changes five strings the user reads, across the shell and the engine.
- **Base.**
  - Cut from `origin/release/v0.2` at its head when it is cut; that is 53067778 today, the same commit G-N2's span check read. The PR body names the head.
  - No merge of main and no record path. The form and its amendments go on main. The advisor checks and merges (ADV-2026-11-26-21 item 1). The sitting folder is not touched (ADV-2026-12-06-40 item 5).
- **Order.**
  1. The form goes on main.
  2. The custodian runs the span check for release/v0.2 at the form's commit, with the open PRs into release/v0.2.
  3. Then the build. No form gate is recommended (open point 7).
- **Append-only, Turn:** as G-N2's.

## §0. Disclosure

### 0.1 The strings
**Common to all five:** as G-N2's §0.1, except the source of the copy (open point 5).
- **The branch's own copy of the sitting script differs from main's.** On the branch, `state/drafts/sitting-script-2026-11-24.md` holds the six `Replacement words` lines two lines earlier than main's copy does. On my read the backtick spans are the same.
- **Characters and byte counts:** as G-N2's §0.1 without N2: Navigate 61, Select 55, N4 45, N5 115, N6 86, and Extent 264 with one U+2014.

**N2 is out** (ADV-2026-12-15-08 items 2, 5 and 8). The branch's `OpenDuringExportAsk.tsx` still holds the N2 Old with its mark, as main does.

**N3, the tool hints.** `frontends/shell/src/feature/ToolSwitch.tsx`: the `TOOLS` entries, and the hint template in `ToolSwitch`. The place is the same as main's, at the same position.

Old, verbatim from the branch at 53067778:
````text
  { tool: "navigate", action: "tool.navigate", click: "a click inspects the feature." },
  { tool: "select", action: "tool.select", click: "a click changes the selection, by the mode." },
````
````text
              {`[P6 placeholder] ${entry.label} (${entry.bareKey?.letter.toUpperCase()}): ${click}`}
````
New, verbatim from G-N2's form §0.1 (Navigate first, then Select):
````text
a click on a feature inspects it, unless a feature is pinned.
````
````text
a click on a feature applies the mode to the selection.
````

**N4.** `frontends/shell/src/command/CommandBar.tsx`, `COMMAND_UNKNOWN_NOTE`. Same as main's place.

Old, verbatim from the branch:
````text
export const COMMAND_UNKNOWN_NOTE = "[P6 placeholder] No command has that name. Type ? for the list.";
````
New, verbatim from G-N2's form §0.1:
````text
No command matches that. Type ? for the list.
````

**N5.** `frontends/shell/src/workspace/stepRecorder.ts`, `noticeText`. Same as main's place.

Old, verbatim from the branch:
````text
    : `${applied} It was not sent to the session history: ${report.waiting} earlier changes are still waiting to be sent.`;
````
New, verbatim from G-N2's form §0.1:
````text
It was not sent to the session history: ${report.waiting} earlier changes are still waiting to be sent or answered.
````

**N6.** `engine/src/wkb.rs`, `PointBuilder::push_wkb`, the NaN refusal. Same as main's place.

Old, verbatim from the branch:
````text
                "[P6 placeholder] a Point with a NaN coordinate (WKB's empty Point) was met".into(),
````
New, verbatim from G-N2's form §0.1:
````text
a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)
````

**The Extent row at A3.** `frontends/shell/src/admission/DescribeSummary.tsx`, `DescribeSummary`, the `<dd>` after `<dt>Extent</dt>`. On the branch it stands one line earlier than on main: the branch's import list lacks `setAsideChoiceLine`.

Old, verbatim from the branch:
````text
          not established at open — the canvas fits to features as they stream in (a
          dataset-extent operation is not part of this build)
````
New, verbatim from G-N2's form §0.1:
````text
not established at open — the map fits itself to the first features that arrive after an open, and again after an Apply or a Clear; a reopened project shows the view it was saved with, when that view applies (a dataset-extent operation is not part of this build)
````

- **The branch's Olds against main's Olds before G-N2:**
  - every Old line is the same text, by my read against the removed lines of `pr421-net.diff`;
  - only positions differ: the Extent row is one line earlier; W11 and AB11 stand earlier in the walkthrough; `App.command.test.tsx`'s context is two lines later.
- **Places missing on the branch:** none of the five.
- **One case named by main's comment does not exist on the branch.** There is no Recover of a project's record: `App.tsx` has no `handleRecovered`, and Grep finds no `RecoveryOffer`. The case is listed in §2.1 and in open point 3.

### 0.2 The span check, checked on the branch
- G-N2's §0.2 and §9 say that the Olds are in the same files on release/v0.2, with the Extent row at another line. That holds.
  - The custodian's record (`state/consults/2026-12-15-the-strings-piece-g-n2-the-span-check-at-4a517459-by-the-custodians-script.md`, its release/v0.2 section) read release/v0.2 at 53067778, today's head.
  - My own Grep over the branch (governance and state left out) for the eight Old fragments agrees.
- **No branch file holds a G-N2 Old that main's did not.**
  - The hits outside the ten files are walkthrough P7 and KNOWN-LIMITATIONS item 31 ("NaN coordinates"). Both stay, as in G-N2's §2.6.
  - No suite under `frontends/shell/e2e/` and no sentence of its README holds an Old.
- **Open PR 413** changes 0 hit lines (the same record). It shares one file with the twin (open point 1).

### 0.3 No other disclosure
No test was run and nothing was measured. docs/09, ADR-019, ADR-020 and `capabilities/` were not opened.

## §1. May and may not claim
As G-N2's §1, with these changes:
- "six" becomes "five";
- N2, D-1 and invalidator 2 are struck;
- "anything about `release/v0.2`" becomes "anything about main";
- added under may-not-claim: that a New was seen in the running app on the branch.

## §2. The change

### 2.1 Each clause against the branch's code
**Read on the branch, by symbol:**
- in `App.tsx`: `applyFilter`, `applyFilterWith`, `handleApplyFilter`, `changeClauses`, `issueQueryRef`, the candidate binding (`session.reissueUnrestricted`), the baseline `issueViewportQuery`, the first look and `savedView`, `handleReopened`, the Colour-by effect, `attributesNotHeld`, the step queue's `report`, `confirmOpen` and `answerOpenAsk` (for W11);
- in `WorkingCanvas.tsx`: `pushBatch` and `pushTileBatch` (the one-shot auto-fit), `applyView`, `resetFitForNewGeneration`, which takes no options on the branch;
- in `candidateArmSession.ts`: `reissueUnrestricted`;
- `clickEffect.ts`'s `clickEffect`;
- `commandDraft.ts`'s `resolveDraft`, and `CommandBar.tsx`'s `noteFor`;
- `actionRegistry.ts`'s `layout.toggleLayers` and `filter.addClause`;
- `stepRecorder.ts`;
- `wkb.rs`'s `push_wkb` and `point_refusal`;
- `AdmissionPanel.tsx`'s `runAdmitPath`;
- `residencyArm.ts`'s `DEFAULT_RESIDENCY_ARM`, and the doc in `limits.ts`;
- `reopenNotices.ts`'s `VIEW_NOT_APPLIED`;
- `kernel/src/skp.rs`: the describe extent basis `not-established-at-open`, `error_of`'s `Wkb` arm and `terminal_detail_of`;
- `kernel/src/bundle/mod.rs`'s `bounds` and `bounds_basis`, with `kernel/src/publish/mod.rs`'s `computed-over-published-rows`.

| string, clause | branch | file, symbol |
|---|---|---|
| N3 "a click on a feature inspects it, unless a feature is pinned" | **True.** Navigate with a pin keeps the pinned pick; otherwise it dispatches `inspect.set`. A click on nothing, below resolution or after the session ended is not a click on a feature. | `clickEffect.ts` `clickEffect` |
| N3 "a click on a feature applies the mode to the selection" | **True.** Outside Navigate it always dispatches `selection.apply` with the mode. | `clickEffect`; `applySelectionMode` |
| N4 "No command matches that" | **True.** There are two `unknown-command` cases: `/word text` where no condition entry has that word, and `/word` that starts no command word. `noteFor` maps both to `COMMAND_UNKNOWN_NOTE`. `/layers x` is the first case, since `layers` takes nothing. | `resolveDraft`; `noteFor`; `actionRegistry.ts` |
| N4 "Type ? for the list" | **True.** A draft starting with `?` is help. | `resolveDraft` |
| N5 "It was not sent to the session history" | **True.** At `waiting.length >= MAX_PENDING_STEP_RECORDS` it reports and does not queue. `App.tsx` shows it through `stepNoticeText`. | `createStepQueue` `enqueue`; `App.tsx` `stepQueue` |
| N5 "…still waiting to be sent or answered" | **True.** The head stays in `waiting` until its call settles. | `drain` |
| N6 "a Point with a NaN coordinate was met" | **True** (`x.is_nan() \|\| y.is_nan()`). | `push_wkb` |
| N6 parenthesis | **Cannot say from the code.** D-2, as on main. | — |
| Extent (a) "not established at open" | **True.** Describe gives basis `not-established-at-open` with no value. | `skp.rs` describe builder |
| Extent (b) "the map fits itself to the first features that arrive after an open" | **True.** `WorkingCanvas` is keyed per dataset. The one-shot auto-fit fires on the first batch with an extent, and an empty or null-geometry batch does not spend it. | `pushBatch`; `pushTileBatch` |
| Extent (c) "and again after an Apply or a Clear" | **True, and it names only some cases** (D-3, wider on the branch; open point 4). | `applyFilter`; `reissueUnrestricted` |
| Extent (d) "a reopened project shows the view it was saved with, when that view applies" | **True.** `applyView` runs after the first look's call and marks the fit spent; `VIEW_NOT_APPLIED` covers the other case. | `App.tsx` first look; `applyView`; `reopenNotices.ts` |
| Extent (e) "a dataset-extent operation is not part of this build" | **True on my read.** No describe or command path returns a dataset extent. The bundle's `bounds` has basis `computed-over-published-rows`: a box over the published rows, written into the manifest, not an operation that gives the dataset's extent. Each build gate answers ADV-2026-12-15-04 item 4 on the branch. | `bundle/mod.rs`; `publish/mod.rs` |

The other cases of clause (c), on the branch:
- **On the candidate arm, which is the default,** the map also fits again after:
  - a card change (`changeClauses` goes through `applyFilterWith`);
  - a refused Apply (the recovery re-issues through `reissueUnrestricted`, which resets the fit before its first await);
  - **a Colour by change that reloads the features while the status bar says attributes were not held.** The Colour-by effect calls `issueQueryRef.current(null, null, filter)` with no option, and on the branch `resetFitForNewGeneration()` always clears `hasAutoFitRef`. Main differs: its `{ keepCamera: true }` (colour-by-refill-keeps-the-view) is not on the branch. `attributesNotHeld` is set when the canvas keeps batches without attributes past `limits.ts`'s ceiling, and ordinary use with a large file reaches that. I did not check how often.
- **A Recover case does not exist** on the branch.
- **On the baseline arm,** which only the dev-gated `setResidencyArm` selects, neither a refused Apply's re-issue nor a Colour-by reload resets the fit (`issueViewportQuery`).

**Untrue clauses of the five strings: none.** Nothing goes to the human.

- **G-N2's §5 gaps on the branch:**
  - D-1 left with N2.
  - D-2 holds.
  - D-3 holds, and is wider by the Colour-by case.
  - D-4 is replaced: main has held the Newes since 7395d5ac, and the branch keeps its Olds until the twin merges. N2's Old stays on both branches.
- **N6's text, as it reaches the page:** as G-N2's §2.7.
  - `EngineError::Wkb` displays as `wkb: {d}`.
  - `error_of` maps it to `wkb`, and `terminal_detail_of` exists, with no schema change.
  - `formatTerminalRefusal.ts`, `tableSource.ts` and `candidateArmSession.ts` exist.
  - No file outside the engine and the records holds the N6 Old, except P7 and KL 31.
  - `engine/tests/point_stream.rs` asserts the mark only for the type refusals (`s-p2-p6`, `s-p2-p7`).

### 2.2 Product files
As G-N2's §2.2 without the `OpenDuringExportAsk.tsx` row. The only different text is the `DescribeSummary.tsx` comment (§2.3). The formatter sentence is as in Amendment 1 part 2: `frontends/shell/package.json` on the branch has no format script.

### 2.3 Comments
- **`ToolSwitch.tsx` and `CommandBar.tsx`:**
  - the Old spans are byte-identical on the branch by my read, at the same positions;
  - the Newes are ADV-2026-12-15-03 item 5's second and third fences, as G-N2's §2.3;
  - clause check on the branch: true. Every other `CommandBar.tsx` constant, `commandFieldMore`, the input's `aria-label` and its `placeholder` keep their mark.
- **`wkb.rs`:** the same Old, and G-N2's §2.3 New, with the same two-line layout as the diff.
- **`OpenDuringExportAsk.tsx`:** out.
- **`DescribeSummary.tsx`, a new JSX comment before `<dt>Extent</dt>`:** this is open point 3. Main's text, as amended by Amendment 1, holds two clauses that are untrue on the branch. Each is quoted verbatim from G-N2's form, §2.3 and Amendment 1:
  1. "A Colour by that reloads the features keeps the camera where it stands, unless the map is still waiting to fit." This is **untrue on the branch** (§2.1).
  2. "and after a Recover of a project's record whose steps hold a filter, whose query goes through the same `reissueUnrestricted` (`handleRecovered` in `App.tsx`)". This is **untrue on the branch**: there is no such path.

  The twin's text, recommended, is the architect's words and not the human's:
````text
The Extent row's words are the sitting script's replacement words, which the human said yes to at the sitting's row A3 (block (iii), filed 2026-12-06; approved with ADV-2026-12-06-14 item 4). Its third clause names an Apply and a Clear. On the default (candidate) residency arm the map also fits again to the first features that arrive after a filter card change that the app sends; after a refused Apply, whose re-issue of the filter in force resets the fit as an Apply does (`reissueUnrestricted` in `residency/candidateArmSession.ts`); and after a Colour by change that reloads the features while the status bar says attributes were not held, whose reload goes through the same `reissueUnrestricted` (the Colour by effect in `App.tsx`). An Apply or a card change that no feature with a geometry matches leaves the camera where it stands. Not covered: the baseline arm, which only a dev build can select, where neither a refused Apply's re-issue nor a Colour by's reload resets the fit; and what the map fits to after a refused Apply whose re-issue is refused too, which was not checked.
````
  Clause check on the branch:
  - "the sitting script's replacement words": true once the byte check passes.
  - "…row A3 (block (iii), filed 2026-12-06; approved with … item 4)": true. The filed source is on main only; the comment names it and does not cite its path.
  - "default (candidate)": `DEFAULT_RESIDENCY_ARM` is `"candidate"`. True.
  - "card change": `changeClauses` goes to `applyFilterWith`, then to `issueQueryRef`, which is `reissueUnrestricted` and resets the fit. True.
  - "refused Apply … re-issue": `applyFilter`'s catch re-issues through the same `requestViewport`. True.
  - "Colour by change … attributes were not held … same `reissueUnrestricted`": the effect's guard is `attributesNotHeld === dataset`, and it calls `issueQueryRef.current(null, null, …)`, which resets the fit with no option. True.
  - "no feature with a geometry … leaves the camera": the auto-fit needs a batch with a non-null extent. True.
  - "baseline … neither … resets": `issueViewportQuery` resets no fit, and `applyFilter` resets only on an issued outcome. True. This is a dev-only switch, named here under AUTONOMY §31.
  - "not checked": true of this form.
- **The `stepRecorder.ts` doc and `DescribeSummary`'s doc comment:** as G-N2's: no New, and they stay true.

### 2.4 Test literals
As G-N2's §2.4 without RB12a. The branch's `ToolSwitch.test.tsx`, `stepRecorder.test.ts` and PE-4 Old lines are byte-identical, at the same positions, by my read.

### 2.5 The walkthrough on the branch (`frontends/shell/MANUAL-WALKTHROUGH.md`)
**W11 changes, even without N2.** After N3 lands, the Old's third item ("the tool switch's click-inspects clause … pinned") is untrue: the hints lose their mark and that clause.
- Main's W11 rests on two things: N3, and ADV-2026-12-15-12 item 1. Its fence replaced ADV-2026-12-15-08 item 3's after both gates' second readings. G-N2's form at 7395d5ac records only -15-08's fence (Amendment 3); open point 2.
- **W11 Old span**, verbatim from the branch. It runs from after "are read again here. " to before the row's closing full stop, and occurs once:
````text
Three [P6 placeholder] strings are untrue in ordinary use and are to be read at this sitting: the ask's still-running clause (untrue once the run ends while the ask stands), the ask's new-dataset-opened clause (untrue for a refused open) and the tool switch's click-inspects clause (untrue while a feature is pinned)
````
- **W11 New span**, verbatim from ADV-2026-12-15-12 item 1's fence (the advisor's words):
````text
Three clauses of the ask's [P6 placeholder] line are untrue in ordinary use and are to be read at this sitting: its still-running clause (untrue once the run ends while the ask stands), and its new-dataset-opened clause and its open-dataset-closed clause (each untrue for a refused open). The tool switch's two click lines carry the replacement words the human said yes to at the sitting of 2026-12-05 (N3), with no mark
````
- **Clause check on the branch:**
  - The ask keeps its mark and Old (`OpenDuringExportAsk`).
  - "still-running … untrue once the run ends while the ask stands": the run's `ended` deletes it from `exportRunsRef`, but `asking` changes only in `confirmOpen` and `answerOpenAsk`. True.
  - "new-dataset-opened" and "open-dataset-closed … untrue for a refused open": `runAdmitPath` returns on `refused` before `onAdmitted`, so nothing is opened or closed. True.
  - "two click lines … (N3), with no mark": true after the build.
- **AB11:** the Old is byte-identical to G-N2's §2.5 Old, and the New is ADV-2026-12-15-03 item 5's fifth fence, as G-N2's.
  - Clause check on the branch: of the bar's lines, only `COMMAND_UNKNOWN_NOTE` loses its mark. The `ClauseCards.tsx` constants and `surfaceRegistry.ts`'s `filter.clauseNotSent` statement keep theirs. True.
  - I did not locate the "sentences OPEN-9 drafts". The twin leaves the row's claim about them as it is.
- **The Extent row at A3** (walkthrough row A3) quotes "not established at open…", which stays. P7, W3 and KNOWN-LIMITATIONS 31 stay, as G-N2's §2.6.

### 2.6 and 2.7
As G-N2's §2.6 and §2.7, read on the branch, without the N2 and RB12 entries. RB1's name and the RECORDED MUTATION comments exist on the branch.

### 2.8 Suites and README
As G-N2's §2.8. On the branch, `command-bar.mjs` reads `.command-note` only for the `Not applied` line.

## §3. Fixtures
None new. `protocol/skp/tests/data/v0-describe-response.json` exists on the branch (`extent` basis `not-established-at-open`).

## §4. Tests and mutations

### 4.1 Literals that change
- `states in one line what a click does in each tool, and each button points at its own line`
- `R2: at its bound, sends nothing and reports the change as not sent`
- `a_point_with_a_nan_in_either_coordinate_is_refused`

### 4.2 Tests added
Their names and bytes equal PR 421's added lines.
- `App.command.test.tsx`: `RC-UNKNOWN: Enter on a word no command matches shows the sitting script's line for it`, with its RECORDED MUTATION comment, and `COMMAND_UNKNOWN_NOTE` added to the import. `runBar` and `text` exist on the branch.
- `DescribeSummary.test.tsx`: `the Extent row holds the sitting script's replacement words`. `rows` and `describeWith` exist.

### 4.3 Tests that stay (names on the branch)
- the ToolSwitch tests `shows the active tool as pressed, labelled from the registry, with the key it is chosen by` and `a click on a tool button hands that tool to onSelectTool`;
- the RC8 tests, `RC8: /open calls the picker once, …` and `RC8 case b: …`;
- both `UC1:` tests of `commandDraft.test.ts`;
- `R1: sends one record at a time, in commit order`;
- `each_unreadable_point_row_is_a_typed_refusal_naming_what_was_met`;
- the four `DescribeSummary.test.tsx` tests, the same names as main's.

### 4.4 Mutations on the branch
| id | mutation | must fail | stay green |
|---|---|---|---|
| M-N3 | Select's `click` becomes `a click on a feature changes the selection, by the mode.` | the hint test, at Select's `toBe` | the other two ToolSwitch tests of 4.3 |
| M-N4 | the N4 Old restored | RC-UNKNOWN, at its equality with the New | RC8, RC8 case b, UC1 |
| M-N5 | ` or answered` dropped | R2 | R1 |
| M-N6 | the literal becomes `a Point with a NaN coordinate (WKB's empty Point) was met` | PE-4, at its `assert_eq!` | `each_unreadable_point_row_is_a_typed_refusal_naming_what_was_met` |
| M-EXT | the Extent Old restored in the `<dd>` | the new DescribeSummary test | the four existing DescribeSummary tests |

How each is read: G-N2's §4.4 steps 1 to 4, at the twin's build commit. A record names any test text on the unmerged branch by the build commit's id. No record calls a `verify-mutation` run an observation of a mutation.

### 4.5 Byte check
As G-N2's §4.5 without N2, with these changes:
- **Step 1.**
  - The Newes are read from main by `git show 1b044372e6ca140236339e3171a2cc24cb594bfc:state/drafts/sitting-script-2026-11-24.md`, plus Amendment 2's comparison: main's file at a named main commit equals 1b044372.
  - The script also reports, for information, whether each span is equal in the branch's own copy (open point 5).
  - Counts: 61, 55, 45, 115, 86, and 264 with one U+2014.
- **Step 5.**
  - The two advisor comment fences, from ADV-2026-12-15-03 item 5 read from main at the named commit.
  - The `wkb.rs` comment, from G-N2's §2.3.
  - The `DescribeSummary.tsx` comment, from the twin's form.
  - W11's span, from ADV-2026-12-15-12 item 1.
  - AB11's span, from ADV-2026-12-15-03 item 5, its fifth fence.
- **New step 6.**
  - In each of the ten files, the twin's removed and added lines equal `git diff 147b3a0a5c787e512d4bd8af4a12573bdcd35491 7395d5acf9d4de552fc1968e66b143d2cf6eec60` for that file, byte for byte. The one exception is `DescribeSummary.tsx`'s comment lines.
  - W11's and AB11's lines each equal the base's line with exactly one replacement.

### 4.6 No e2e series
No suite on the branch holds any of the five strings, and no behaviour changes. No environment variables are named because no suite runs.

## §5. Predictions, unchanged, invalidators, gaps
As G-N2's §5, with these changes:
- N2, D-1 and invalidator 2 are struck.
- **Predicted:** the byte check passes all six steps, and the CI that starts on a PR into release/v0.2 is green: `product-ci-shell`, `product-ci-rust`, `rust-fmt` and, by `**/*.rs`, `governance-ci` (open point 8).
- **Declared unchanged** (added): `OpenDuringExportAsk.tsx`, `App.selection.test.tsx`, `App.tsx`, `WorkingCanvas.tsx`, `candidateArmSession.ts`, KNOWN-LIMITATIONS and the e2e files.
- **Invalidators:**
  - invalidator 3 is read on release/v0.2 and its open PRs;
  - invalidator 5's base is the twin's base;
  - invalidator 7 covers the twin's `DescribeSummary.tsx` comment (a §31 path);
  - new: any commit that merges main, and a conflict with release/v0.2's movement, PR 413 included.
- **Gaps:**
  - D-2 as main's;
  - D-3 widened by the Colour-by case (§2.1);
  - D-4 replaced (§2.1).

## §6. Instruments
As G-N2's.

## §7. Ceiling
- **Ceiling:** open point 6. Recommended: at most 130 changed lines over at most 10 files, the form excepted. An overrun is class 8, and this line is never edited to match. An eleventh file enters only by an amendment (class 9) before any code of it.
- **Counted by** `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD`, read at a named commit.
- **The 10 files:** PR 421's ten, by `pr421-net-numstat.txt`:
  - `engine/src/wkb.rs`
  - `frontends/shell/MANUAL-WALKTHROUGH.md`
  - `frontends/shell/src/App.command.test.tsx`
  - `frontends/shell/src/admission/DescribeSummary.test.tsx`
  - `frontends/shell/src/admission/DescribeSummary.tsx`
  - `frontends/shell/src/command/CommandBar.tsx`
  - `frontends/shell/src/feature/ToolSwitch.test.tsx`
  - `frontends/shell/src/feature/ToolSwitch.tsx`
  - `frontends/shell/src/workspace/stepRecorder.test.ts`
  - `frontends/shell/src/workspace/stepRecorder.ts`
- **Estimate** (in/out): wkb.rs 4/4; walkthrough 2/2; App.command.test 10/1; DescribeSummary.test 5/0; DescribeSummary.tsx about 15/2; CommandBar 2/2; ToolSwitch.test 2/2; ToolSwitch 5/4; stepRecorder.test 1/1; stepRecorder 1/1. **About 47 in and 19 out, so about 66.** That is PR 421's figure, give or take the comment's wrap.

## §8. Block-on-sight
G-N2's items 1 to 13 stand, read for the twin, with these changes:
- item 1: the form is the twin's, and the span check is release/v0.2's;
- item 3 adds `OpenDuringExportAsk.tsx` and `App.selection.test.tsx`;
- item 10: "other words proposed for N2" stays.

New items:
- 14: any commit that merges main;
- 15: KNOWN-LIMITATIONS or any e2e file touched;
- 16: a `DescribeSummary.tsx` comment whose words differ from §2.3's twin text, or from a gate's §31 words.

## §9. Gates
- **No form gate** (open point 7).
- **Build gates: architect and reviewer, both full.**
  - Each reads `origin/release/v0.2...HEAD` (three-dot), from the twin branch's merge base with origin/release/v0.2.
  - Each checks against the branch's code:
    - every clause of the five strings;
    - D-2 and D-3 in ordinary use;
    - the `bounds` question of ADV-2026-12-15-04 item 4;
    - every clause of the `DescribeSummary.tsx` comment and of the two advisor comments;
    - W11's and AB11's spans;
    - the byte check and the mutations' record;
    - whether the suites, the README, P7 and KNOWN-LIMITATIONS stay out.
  - The reviewer checks the ceiling.
- **Posture.** Each gate states "changes nothing", "changes" with where, or "cannot say" for each of these. Any sentence other than "changes nothing" goes to the advisor before the merge request.
  - (a) What docs/09 covers. The piece changes four display literals, one test-facing template mark, one engine refusal text, four comments, two walkthrough spans and test literals. It touches no command, capability, approval or audit path.
  - (b) How the data plane admits a consumer (ADR-019, ADR-020). N6's text rides the terminal's existing String detail, with no schema change. No admission code is touched.
  - (c) What the page may call: `commands.rs` and `capabilities/`. Neither is touched.
- **Checks:**
  - `npm ci` and `npm run verify` in `frontends/shell` on the branch (the script exists there);
  - the engine crate's cargo tests;
  - the CI that starts on the PR;
  - M-N3 to M-EXT;
  - the byte check;
  - the worker's foreground `node scripts/plan/verify-cites.mjs` with its exit code. The script exists on the branch, and the walkthrough is not in Governance CI's paths there.
- **No e2e series. No merge of main.** The advisor merges.

## §10. Amendments
(Opens empty.)

## Open points
1. **PR 413 shares one file with the twin**, `frontends/shell/MANUAL-WALKTHROUGH.md`.
   - Its other four files are not the twin's. Its rows are G8 by ADV-2026-12-15-02's read, not W11 or AB11. It changes no line holding these strings (span check: 0).
   - The choices:
     - (a) cut now. Whichever of the twin and PR 413 merges second takes origin/release/v0.2 in first, by one worker's merge commit, then the custodian's script, a narrow read of the shared path, and CI at that head. This is the way of ADV-2026-12-15-02 item 3.
     - (b) the human's rule of 2026-11-23 item 5, third bullet (paraphrase: build on the held branch and merge after it).
     - (c) cut after PR 413 merges.
   - Recommendation: **(a).** The shared rows are disjoint, and ADV-2026-12-15-10 item 4 already sends PR 413 through a release-in. The advisor chooses.
2. **The source of W11's New.**
   - Main holds ADV-2026-12-15-12 item 1's span, but G-N2's form at 7395d5ac records only ADV-2026-12-15-08 item 3's.
   - The choices:
     - (a) the -15-12 fence, named in the twin's Header;
     - (b) the -15-08 fence, which lacks the open-dataset-closed clause;
     - (c) W11 unchanged, which is untrue after N3.
   - Recommendation: **(a)**, so that W11 equals main's line at the final merge.
   - Information: main's form carries no record of the -15-12 span. That is a record matter on main, not the twin's to fix.
3. **The `DescribeSummary.tsx` comment.**
   - The choices:
     - (a) the twin's text of §2.3, the architect's words, checked clause by clause on the branch;
     - (b) main's text byte for byte, which carries the 2 untrue clauses;
     - (c) main's text with those two sentences cut, which leaves the Colour-by case unnamed.
   - Recommendation: **(a).** The comment then differs between the branches at the final merge (point 9).
4. **D-3 is wider on the branch.**
   - A Colour by change that reloads the features re-fits the map on the default arm. Main's colour-by-refill-keeps-the-view is not on the branch.
   - The Extent row does not say "only", so no clause is untrue.
   - The choices:
     - (a) name it in the comment, as ADV-2026-12-15-03 item 3 did on main;
     - (b) bring it to the human as a gap of the branch.
   - Recommendation: **(a).** Whether the human hears of it is the advisor's call.
5. **The copy source.**
   - The branch's sitting-script copy differs from main's: the lines stand two lines earlier, and the spans look equal.
   - The choices:
     - (a) copy from main at 1b044372 by `git show`, and report the branch copy's spans;
     - (b) copy from the branch copy.
   - Recommendation: **(a)**, Amendment 2's pin.
6. **Ceiling.**
   - The choices:
     - (a) 130 over 10;
     - (b) 130 over 12, as G-N2's line stands;
     - (c) 100 over 10.
   - Recommendation: **(a).** It is the ruled line ceiling, with the files reduced to the ten that remain. The estimate is about 66.
7. **Form gate.**
   - The choices:
     - (a) none, with both build gates full and invalidator 7's §31 path for the comment;
     - (b) the reviewer alone on the form.
   - Recommendation: **(a)**, as the twins before it. The only new text is the architect's, and a gate can correct it without a re-gate.
8. **Governance CI runs on this PR.**
   - The branch's `governance-ci.yml` `pull_request` paths take `**/*.rs`, and the twin changes `wkb.rs`. G-Y4's twin PR touched no such path.
   - Whether it is green against the branch's own records: cannot say.
   - Recommendation: the custodian names its result. A red run that rests on the branch's records and not on the twin's files goes to the advisor.
9. **The final merge of release/v0.2 into main.**
   - After the twin, every twin line equals main's except the `DescribeSummary.tsx` comment, if point 3 is (a).
   - The walkthrough rows differ in position only.
   - Recommendation: declare it, to be settled at that merge, as the other twins did.

---

**Files read**
- D:/wt-data/twin-gn2-1215/ref: `gn2-form-at-7395d5ac.md`, `pr421-net.diff`, `pr421-net-numstat.txt`, `merge-first-parent.txt`, `pr413-files.txt`, `SIZES.txt`.
- Main worktree:
  - `state/directives/`: ADV-2026-12-15-03, -15-04, -15-08, -15-12, -12-12-07, -12-12-08 and -12-06-40, each whole; ADV-2026-12-15-02 and -15-10, whole, named by the brief;
  - the human's answers, block (ii) and block (iii), whole;
  - `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-…`, whole;
  - G-N2's span-check record at 4a517459, its sections;
  - `governance/forms/frontends/G-Y4-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md`, whole;
  - `frontends/shell/src/admission/DescribeSummary.tsx`, its first 50 lines;
  - a Grep of `keepCamera` in `frontends/shell/src`;
  - a Grep of the sitting script's `Replacement words` lines.
- Branch worktree:
  - shell: `ToolSwitch.tsx`, `DescribeSummary.tsx`, `stepRecorder.ts` and `OpenDuringExportAsk.tsx`, whole; `clickEffect.ts`, whole;
  - shell, in part: `CommandBar.tsx`, `commandDraft.ts`, `App.tsx` (the ranges and Greps of §2.1), `AdmissionPanel.tsx` (`runAdmitPath`), `WorkingCanvas.tsx` (handle doc, `pushBatch`, `applyView`, `resetFitForNewGeneration`, `pushTileBatch`), `candidateArmSession.ts` (`reissueUnrestricted`);
  - shell, by Grep: `actionRegistry.ts`, `ClauseCards.tsx`, `surfaceRegistry.ts`, `reopenNotices.ts`, `residencyArm.ts`, `limits.ts`;
  - shell tests: `App.command.test.tsx` (its head to RC9), and Greps of `ToolSwitch.test.tsx`, `DescribeSummary.test.tsx` (its first 75 lines read), `stepRecorder.test.ts`, `App.selection.test.tsx` and `commandDraft.test.ts`;
  - engine: `engine/src/wkb.rs` (the `push_wkb` range and the tests range); Greps of `engine/src/error.rs` and `engine/tests/`; part of `engine/tests/point_stream.rs`;
  - kernel: Greps of `kernel/src/skp.rs`, `kernel/src/bundle/mod.rs` (a range) and `kernel/src/publish/mod.rs`;
  - a Grep of `frontends/shell/src-tauri/src/publish.rs`;
  - e2e: Greps of `frontends/shell/e2e/`;
  - `frontends/shell/MANUAL-WALKTHROUGH.md`: rows A3, P7, W3, W10 to W11 and AB9 to AB11;
  - Greps of `KNOWN-LIMITATIONS.md`;
  - `protocol/skp/tests/data/v0-describe-response.json` (Grep);
  - `frontends/shell/package.json` (Grep);
  - `.github/workflows/rust-fmt.yml` (part), `governance-ci.yml` (part) and the `product-ci-*.yml` (Grep);
  - a Grep of `scripts/plan/verify-cites.mjs`;
  - a Grep of `state/drafts/sitting-script-2026-11-24.md`;
  - a whole-tree Grep for the Old fragments (governance and state left out).

**Paths needed and not given**
- PR 413's diff against release/v0.2, to confirm that its walkthrough hunks are row G8 only. I relied on ADV-2026-12-15-02's read.
- G-N2's build-gate reports and their second readings at e690db92, for the gates' own words on the `bounds` question and on W11.
- The other three twin forms (G-ST, G-N1, G-AD) were available and not opened. I took G-Y4's as the model.

**Departures**
- I read ADV-2026-12-15-12, which neither G-N2's form nor the brief names, because main's W11 rests on it.
- I read main's code: the head of `DescribeSummary.tsx`, a `keepCamera` Grep, and the sitting-script Grep. The brief lists main's rulings, forms and records, not its code. I needed this to compare the branch with main.
- I read branch files outside the strings' code: the workflows, `package.json`, the `scripts/plan` check, and the branch's sitting script, for §9 and the copy source.

REPORT PATH: state/drafts/2026-12-15-strings-g-n2-twin-on-release-v0-2-without-n2-architect-draft.md

No call was refused.
