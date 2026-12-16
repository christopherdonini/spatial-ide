# G-ST's twin on release/v0.2, the status line's words C-1, C-2, W1 and W2 (preregistration, full form)

## Header
- **Authority.** PLAN node `strings-g-st-twin-on-release-v0-2`. The node is made under ADV-2026-12-06-40 item 5. From its start it carries ADV-2026-12-12-17 item 6 (line 448 in the reviewer's words) and ADV-2026-12-12-27 item 6 (row M16's two references). All other authority is as G-ST's Header: ADV-2026-12-06-08, -19, ADV-2026-12-12-13 and -14, cited by round and item. None of it is the human's words, except W1 and W2.
- **Grounds.** Architecture (ADV-2026-11-18-02 item 2 (b)): the piece changes what the user is told about the state of their data.
- **Drafted by** the architect, from the reads named above.
- **Base.** The twin's branch is cut from `origin/release/v0.2` at 68e6997b, or at its head when it is cut; that head is named in the PR body. The twin makes no merge of main and has no record path. The form and its amendments go on main. The advisor checks and merges the twin (ADV-2026-11-26-21 item 1, as the node has it).
- **Order.** The form goes on main. The custodian runs the span check again for release/v0.2 at the form's commit (open point 8). Then the build. No code is written before that.
- **Append-only:** as G-ST's.
- **Turn:** as G-ST's (ADV-2026-12-12-13 item 13).

## §0. Disclosure

### 0.1 The four strings
They are built in the branch's `frontends/shell/src/residency/residencyStatus.ts`: in `residencyStatusText` and in the two constants. That file has 507 lines on the branch. Its hunk contexts and its span-check lines (353, 357, 358, 452, 459, 487, 492) sit at the same numbers as main's file before G-ST, by my read. I did not prove the two files byte-identical; no hash was run. **No Old differs from main's Old before G-ST.**

**C-1.** This is the last return of case `"candidate-within-budget"`.
- Old, verbatim from the branch:
````text
Showing all ${status.residentFeatureCount} features in view
````
- New, verbatim from G-ST's form §0.1 at main:
````text
Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.
````

**C-2.** This is the `viewportTotal === null` arm of `base` in case `"candidate-over-budget"`.
- Old, verbatim from the branch:
````text
Showing ${status.residentFeatureCount} features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail.
````
- New, verbatim from G-ST's form §0.1:
````text
Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.
````

**W1.** This is the constant `FIRST_LOOK_FAILED_NO_FRAME_TEXT`.
- Old, verbatim from the branch:
````text
The data for the map failed to load. Open the file again to retry.
````
- New, verbatim from G-ST's form §0.1 (U+2019):
````text
The map couldn’t load data from this file. Reopen the file to try again.
````

**W2.** This is the constant `FIRST_LOOK_FAILED_TEXT`.
- Old, verbatim from the branch:
````text
The data for this view failed to load. Pan or zoom to retry.
````
- New, verbatim from G-ST's form §0.1 (U+2019):
````text
The map couldn’t load data for this view. Pan or zoom to try again.
````

### 0.2 to 0.4
- §0.2 and §0.3 are as G-ST's. The mapping is unchanged on the branch: `status.frame` picks W2 or W1.
- §0.4 is as G-ST's, with one addition: whether the project's sentence gets a twin on this branch is open point 3.

### 0.5 The span check
This is the custodian's script record, section "release/v0.2 (68e6997b)". The places on the branch that differ from main's places before G-ST:
- KNOWN-LIMITATIONS.md holds 3 C-1 hits where main held 1: item 7 (line 106), plus item 68 (lines 538 and 539). Item 68 paraphrases the sentence; it does not hold the Old (§2.5).
- `App.lateResult.test.tsx` has its hit at line 1290, not 1377. It is the OBSERVED comment, which stays.
- In `candidateArmSession.ts` the hits sit at lines 350, 528, 650, 663 and 787. They are the same comments as main's, at shifted numbers.
- No branch file holds the old words where main's did not.
- The script's open-PR section reads PRs against main only. Branches based on release/v0.2 were not checked (open point 8).

## §1. What this preregistration may and may not claim
As G-ST's §1, with these differences:
- "The port suite" means a build of the twin's head on the branch.
- The "May not" list drops D-11.
- The "May not" list adds:
  - that C-1's first clause is true inside the mint window on this branch (D-12);
  - that W1's or W2's first clause is true in that window (D-13);
  - anything about main.

## §2. The change, stated before it is applied

### 2.1 The clause check on release/v0.2 (68e6997b)
| string | clause | on the branch | place (branch symbol) |
|---|---|---|---|
| C-1 | "Showing all features in view" | **True when sent**, as on main. It is sent only at `settled-complete`. Declared gaps: D-1 (a drag), D-2 (a filter, not judged), and, **on the branch only, D-12: untrue inside the mint window** (§31; KNOWN-LIMITATIONS item 68). | `emitResidencyStatus`, `currentSettledState`, `isFillComplete`; the untiled sink's `onTerminal` |
| C-1 | "N features loaded" | **True.** N is `totalResidentFeatures`. | `canvas.getResidentCounts()` in `emitResidencyStatus` |
| C-1 | "including any outside the view" | **True**, as on main. I did not read `tileResidentSet.ts` on the branch. | as above |
| C-2 | "Showing N features" | **True.** It is the same N. | as above |
| C-2 | "parts of this view are not drawn" | **True at a covering tile's grain.** Declared gap: D-3. | `ingestAndMaybeEstablishFrame`; `manager.setOverBudget(!fits, …)` in `handleViewportChange` |
| C-2 | "to stay within the render budget" | **True when sent.** Declared gap: D-4. | `handleViewportChange`; SR-A3 |
| C-2 | "Zoom in to see more detail" | Not judged (D-5). | — |
| W1 | "The map couldn’t load data from this file" | **True when current.** The S1 branch needs `wasCurrent && !wasSelfCancelled && !relinquishedReEmitted`, a non-`Completed` terminal, `!hasPlanned`, and `manager.gridFrame === null`. **Untrue inside the mint window** (D-13): the existing timing line records it. | the untiled sink's `onTerminal` in `issueUntiledQuery` |
| W1 | "Reopen the file to try again" | **True for a file opened directly.** The `[admitted]` effect in `App.tsx` stops the old session and starts `startCandidateArmSession` again. **Untrue in a session opened from a project** (D-6). The branch has projects: `heldProject` in `App.tsx`, and `Projects::open_project` in `kernel/src/project/mod.rs`. The branch has no recovery route in the shell. | `App.tsx`; `kernel/src/project/mod.rs` |
| W2 | "The map couldn’t load data for this view" | **True when current.** It needs a frame and `untiledRowsSeen === 0`; with rows it is `partial-failure` instead. **Untrue inside the mint window** (D-13). | `onTerminal` |
| W2 | "Pan or zoom to try again" | **True.** `handleViewportChange` plans, and `firstLookFailureStanding` then sends `candidate-fill-progress`. | `handleViewportChange` |

**Untrue clauses for the advisor (6).**
- Three are as on main, declared and ruled (ADV-2026-12-12-13 item 2): W1's second clause in a project's session, C-1's first clause during a drag, and C-2's "to stay within the render budget" through a fill.
- Three are on the branch only, each inside one request round trip, so §31 applies: C-1's first clause, W1's first clause and W2's first clause in the mint window.
- None of the six changes a word of the four strings.
- There is also one untrue **comment line** from PR 406's diff: W2's generation-check line. The twin does not carry it.

### 2.2 The declared sentences
- **S-C1 and S-C2:** as G-ST's §2.2, byte for byte, into the same block comment. Clause check on the branch:
  - every clause holds as on main: `onViewportChanged` sets `pendingViewportChange` and calls `debounced.call`; `debounce` is trailing-edge; `VIEWPORT_QUERY_MIN_INTERVAL_MS` = 120; `WorkingCanvas.tsx`'s `onViewStateChange` calls `reportViewport` on every tick; `settledState` needs `!untiledStreamRunning` and `trackedTileCount === 0`; `setOverBudget(!fits, …)` holds; `standingWithinBudgetComplete` is false after an over-budget dispatch;
  - SR-A3's comment "stands through the plan: the node's notes, not this piece" is at release/v0.2 68e6997b, named by commit and not pinned by hash (Round 25 item 2);
  - the node it names, `shell-tiled-arm-stream-refusal-shown-to-the-user`, is `done` in the branch's PLAN.yaml.
- **S-W1:** G-ST's two sentences are on the form verbatim, by reference to G-ST §2.2.
  - Its clauses hold on the branch: `release_ended` keeps a live dataset's entry; `try_lock` `Held` gives `OpenFailure::OpenElsewhere`, which gives `SkpError::project_open_elsewhere`; case "held" is in `kernel/tests/project_reopen_skp.rs`; `heldProject` returns null once `admittedDatasetRef` no longer matches `held.dataset`.
  - Exception: "until the piece … merges" has no event on this branch unless the project's sentence gets a twin (open point 3).
  - The second sentence speaks of main. Its counterpart for the branch is open point 4.
- **New on the branch: S-C1-v02, the architect's words, not the human's or the advisor's** (open point 2). Proposed text, for `residencyStatusText`'s block comment:
  > Not covered (AUTONOMY §31), timing inside one request round trip (KNOWN-LIMITATIONS item 68): a first look's Completed terminal that arrives after a reissue but before the new look's ticket is minted is read as current and can plan the view shown then, so at the new look's terminal the first clause can be sent while the view then shown is only partly filled.

  Clause check:
  - **"read as current":** true. `wasCurrent = untiledStreamHandle === stream`. `reissueUnrestricted` neither cancels the earlier look nor clears `untiledStreamHandle`. `issueUntiledQuery` sets the handle only after `viewportQuery` and `dataPlaneAttach` return.
  - **"can plan the view shown then":** true. The `onTerminal` block after S1's, with terms (i) to (viii) and a frame, calls `handleViewportChange(shownViewportBbox)`, which sets `hasPlanned`.
  - **"the first clause can be sent":** true. With `hasPlanned` set, the new look's terminal takes S1's `emitResidencyStatus()` branch, which can send `settled: "complete"`.
  - **"only partly filled":** this rests on item 68's comment and the reviewer's probe it cites, which ordered the events by hand. It has not been seen in the app.
- **The W1 and W2 timing lines stay byte for byte** (open point 1). Their clauses hold on the branch:
  - Apply, Clear and the Colour by refill reach `reissueUnrestricted` through `issueQueryRef` (`App.tsx`).
  - The S1 branch reads `hasPlanned`, which the reissue has reset, so a failed earlier look emits `candidate-first-look-failed`.
  - That status stands until the next emit.

### 2.3 Product files
**`residencyStatus.ts`.** It stays at 507 lines, and every change is made in place. The changes are G-ST's hunks of the diff, with these differences:
- Lines 444 and 445 (W1's header) and lines 453 and 454 (W2's header): byte-identical to main's lines after G-ST (open point 7).
- **Line 448**: Old ` * frame, so nothing is drawn; its second holds because opening the file again stops the old session`. New, verbatim from ADV-2026-12-12-17 item 1:
  ` * frame, so nothing is drawn; its second holds for a file opened directly, because opening the file again stops the old session`
- **Line 449**: lengthened, not added to. S-W1's first sentence goes after "without a frame." with one space (open point 1).
- **Lines 451 and 458 (the timing lines): unchanged.** Main's replacements of these two lines are not carried.
- Lines 131 and 132, the block at 351 to 358, line 389, lines 452, 459, 487 and 492: as the diff.
  - Line 357 (S-C1) takes S-C1-v02 after it, with one space, if open point 2 is (a).

**`candidateArmSession.ts`.** Line 528 takes main's line from the diff, byte for byte. That one line is all that changes in the file.

### 2.4 Comments that stay
As G-ST's §2.4, at the branch places in §0.5. G-ST §2.8's bullet on `candidateArmSession.mintWindow.test.ts` does not apply, because that file does not exist on the branch.

### 2.5 KNOWN-LIMITATIONS (D-11)
- **Item 7** (lines 105 to 107 and its comment at line 112): Old is byte-identical to G-ST §2.5's Old, by my read against the diff's minus lines. New is G-ST §2.5's New. The note is ADV-2026-12-12-13 item 7's fence, placed as G-ST's (after `ADR-028`, before ` -->`):
  - `<piece>` is open point 5;
  - `<date>` follows Amendment 1 item 5 of G-ST (ADV-2026-12-12-14 item 5).
- **Item 68** (lines 538 and 539) holds a paraphrase ("say that all features in view are shown"), not the Old. That paraphrase stays true of the New's first clause, so the item is not changed (open point 6). It is the advisor's wording.
- Item 56 and item 64: unchanged, as on main.

### 2.6 The walkthrough (branch rows)
Each row's Old is the branch row, byte-identical to the diff's minus line by my read. Each New is the diff's plus line with the tag, notes and dates per open point 5:
- **K2** (line 749): the tag, the over-budget span and the Judge span, as G-ST §2.6.
- **K3** (line 750): the tag and two spans, as G-ST §2.6.
- **L6** (line 826): the tag, C-1 and C-2 spans, as G-ST §2.6.
- **L1** (line 821), **M7** (line 887), **M15** (line 895), **M16** (line 896): the dated note, as G-ST §2.6.
- **M16's two references** (ADV-2026-12-12-27 item 6), from the start, not as a departure:
  - the reference to line 63 of the old form, under the shell's folder, takes the path `governance/forms/frontends/POLISH-87-88-89-PREREGISTRATION.md` and keeps its line number;
  - the bare-name reference to line 24 takes the same path and keeps its line number.
  - The form is at that path on the branch, and is not under `frontends/shell`. Its lines 24 and 63 hold the quoted spans.
- M18's bare references are not touched.

### 2.7 The suites
As G-ST's §2.7. On the branch the places are `open-fills-fit-view.mjs` lines 68 to 71, `layout.mjs` line 424, and `regression.mjs` lines 2006 to 2011. The Old is identical at each.

### 2.8 Not changed
As G-ST's §2.8, less the mintWindow bullet. Also not changed: KNOWN-LIMITATIONS item 68.

## §3. Fixtures
As G-ST's.

## §4. Tests and mutations
- **4.1.** All of G-ST's §4.1 rows exist on the branch under the same names:
  - `residencyStatus.test.ts`: lines 10, 19, 31, 76, 83, 126, 153, 162 and 582 to 589;
  - the refusal test: lines 51 to 58, 256, 272, 317, 337, 359, 378 and 507;
  - U-FL3 at line 4008;
  - APP-SR1 at line 212, its W1 at lines 159 and 160.
  - The renamed tests take main's new names from the diff, byte for byte.
  - "Unchanged and still green" drops `candidateArmSession.mintWindow.test.ts`.
- **4.2.** M-SL1 to M-SL4 apply unchanged, with the same tests. The reading is as Round 25 item 2. No record calls a `verify-mutation` run an observation of a mutation.
- **4.3.** As G-ST's. The port run of `open-fills-fit-view.mjs` record (c) is on a build of the twin's head.

## §5. Predictions, invalidators, gaps
As G-ST's §5, with these differences:
- **Invalidator 4** reads: "a conflict with release/v0.2's movement".
- **New invalidator 5:** main's W2 generation-check line, or the removal of either timing line, appears on the branch.
- **D-11** is replaced: main holds the New since e72edf1c.
- **D-12:** C-1's first clause in the mint window. Recorded by S-C1-v02 and KNOWN-LIMITATIONS item 68. Reached only by hand ordering (§31).
- **D-13:** W1's and W2's first clauses in the same window. Recorded by the kept timing lines.
- **Not examined:** an earlier look's failure in the window also records `failedCoveringTerminals` for the new generation.

## §6. Instruments
As G-ST's.

## §7. Ceiling
- 320 lines over 11 files, as G-ST's, the form excepted. An overrun is class 8, and this line is never edited to match.
- Counted by `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD`, read at a named commit.
- The same 11 paths.
- The in-place rule: 507 lines, and every hunk in `-U0` deletes as many lines as it adds.
- Estimate:

| file | lines |
|---|---|
| `residencyStatus.ts` | ~38 |
| `candidateArmSession.ts` | 2 |
| `residencyStatus.test.ts` | 30 |
| `candidateArmSession.refusal.test.ts` | 14 |
| `candidateArmSession.test.ts` | 2 |
| `App.streamFailure.test.tsx` | 4 |
| `open-fills-fit-view.mjs` | 4 |
| `layout.mjs` | 2 |
| `regression.mjs` | 6 |
| `MANUAL-WALKTHROUGH.md` | 14 |
| `KNOWN-LIMITATIONS.md` | 7 |
| **total** | **~123** (about 62 in, 61 out) |

`residencyStatus.ts` is 40 as on main, less 2 for each timing line kept, plus 2 for line 449.

## §8. Block-on-sight
As G-ST's 1 to 12, with these differences:
- Item 1: "on main" means the twin's form; the span check is release/v0.2's.
- Item 7 adds S-C1-v02, if it is ruled in.
- Item 9 allows M16's two path changes.
- 13: main's W2 generation-check line on the branch, or either timing line changed.
- 14: any commit that merges main.

## §9. Gates
- **Architect and reviewer, both full.** Each reads the range `origin/release/v0.2...HEAD`, the three-dot form, from the twin branch's merge base with origin/release/v0.2.
- Each gate checks each clause of the four New strings, of S-W1, S-C1 and S-C2, of S-C1-v02, and of the two kept timing lines against the branch code. Each checks the in-place rule. The reviewer checks the tag's form.
- **Posture:** (a), (b) and (c), as G-ST's.
- **Checks:**
  - `npm ci` and `npm run verify` in `frontends/shell` on the branch;
  - the worker runs `node scripts/plan/verify-cites.mjs` in the foreground, with its exit code, before the build gates (ADV-2026-12-12-27 item 6; the script exists on the branch);
  - the CI that runs on a PR into release/v0.2 (open point 9);
  - the four mutations;
  - `open-fills-fit-view.mjs` at the port, in the twin's own series.
- No merge of main. The advisor merges.

## §10. Amendments
(Opens empty.)

## Open points
1. **The timing lines and S-W1's place.**
   - **Place:** `residencyStatus.ts` lines 449, 451 and 458.
   - **The choice:**
     - (a) Keep both timing lines byte for byte, and lengthen line 449 with S-W1's first sentence.
     - (b) Replace line 451 with S-W1, as main did. This loses a true §31 record that the wording rule requires.
     - (c) Add a line, making the file 508 lines. This departs from ADV-2026-12-06-19 item 5.
   - **Recommendation:** (a).
2. **D-12 in the source.**
   - **Place:** the S-C1 line of the block comment.
   - **The choice:**
     - (a) S-C1-v02, as drafted, appended after S-C1.
     - (b) On the form only.
   - **Recommendation:** (a). The §31 rule says the case is recorded in the sentence's source comment.
3. **S-W1's "until the piece … merges" on the branch.**
   - **Place:** line 449; §2.2.
   - **The choice:**
     - (a) If the advisor rules a twin of `strings-g-st-project-sentence-after-a-reopen` on release/v0.2, S-W1 stays byte for byte.
     - (b) If not, the branch takes the architect's alternative: "In a session opened from a project, W1's second clause, "Reopen the file to try again", is not true: opening the same project again is refused while this session holds it (`skp.project_open_elsewhere`), and opening the data file directly starts a new first look in a window that no longer holds the project." Its clause check is as §2.2's.
   - **Recommendation:** the advisor rules the twin question first. Absent a twin, (b).
4. **S-W1's second sentence at the twin's base.**
   - **Place:** the form, §2.2.
   - **Recommendation:** add one sentence of the architect's on the form only: "On release/v0.2 at 68e6997b the stream-refusal piece's sentence has the same gap: its W1 says "Open the file again to retry"." This is true at `FIRST_LOOK_FAILED_NO_FRAME_TEXT` on the branch.
5. **The piece name in the KNOWN-LIMITATIONS note, the K2, K3 and L6 tags, and the L1, M7, M15 and M16 notes.**
   - **The choice:**
     - (a) `strings-g-st-twin-on-release-v0-2`;
     - (b) G-ST's name, to keep the text the same on both lines.
   - **Recommendation:** (a). The notes say "the build after piece …", and on the branch that piece is the twin.
6. **KNOWN-LIMITATIONS item 68.**
   - **Recommendation:** unchanged. Its paraphrase is true of the New, and it is the advisor's wording.
7. **The form's place, and the comments that name G-ST's form.**
   - The twin's form is proposed at `governance/forms/frontends/G-ST-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md` on main. The branch carries no form.
   - The W1 and W2 headers name "the form of strings-g-st-status-line-words", which is not on the branch.
   - **Recommendation:** keep the headers byte-identical to main's. Both statements are true: the New was copied from that form, and its §2.1 summary holds on the branch.
8. **The span check again.**
   - **Recommendation:** the custodian reruns the release/v0.2 section at the form's commit, and adds the open PRs whose base is release/v0.2, which the filed check did not read.
9. **CI and the series on a PR into release/v0.2.** Which workflows run there is not known to me. The port series needs a build of the twin's head.
   - **Recommendation:** the custodian names the runs in the brief. One series of `open-fills-fit-view.mjs`, as G-ST had.

## Amendment 1 — 2026-12-12 — the custodian's, in the form's own commit, under ADV-2026-12-12-30: the draft taken; its nine open points answered; G-ST's form named; the twin's merge waits for the human's answer to ADV-2026-12-12-31

*Made in the form's own commit, before any outcome. Everything above this amendment is the section of the architect's filed draft (`state/drafts/2026-12-12-the-status-line-words-g-st-twin-on-release-v0-2-architect-draft.md`) that begins at its title and ends before its list of files read, byte for byte, but for one change: the title drops the words "The draft: ". Where the text above leaves a choice open, the answer below binds. The ruling is filed at `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-30-g-st-twin-the-draft-taken-nine-open-points-answered-the-form-may-be-committed-its-merge-waits-for-the-human.md`; each item below names the ruling's item.*

1. **G-ST's form** (item 10). Wherever this form says "as G-ST's", "G-ST's §", "G-ST §" or "G-ST's form", it names `governance/forms/frontends/G-ST-STATUS-LINE-WORDS-PREREGISTRATION.md` as it stands on main at e72edf1cb3271fd6e4e3c4a043e4686107f35d5b, with its Amendments 1 to 3. A later amendment to that form changes nothing of this one.
2. **The finding** (item 1). On release/v0.2 an earlier first look is still read as current in the moment before the new look's ticket is minted. Main's W2 timing line that names the generation check is untrue there, and it is not carried.
3. **The four strings** (items 2 and 10) go in as §0.1 has them; no word changes. The twin's worker writes the four News by a script that copies them from G-ST's form, never by typing. Both gates also compare them with the filed sources: the human's lines W1 and W2 of block (iii), and the fences of ADV-2026-12-06-08.
4. **The six untrue clauses** (item 3). The three that main has stand as ADV-2026-12-12-13 item 2. C-1's first clause in the mint window (D-12) stands. W1's and W2's first clauses in the mint window (D-13) are the human's words; they go to the human by the advisor's draft ADV-2026-12-12-31.
5. **The merge** (item 3). The advisor does not merge the twin before the human's answer to that draft is filed. The form, the build, the gates and the series do not wait for it. If the human answers otherwise than the draft, the twin goes back to the advisor before anything else is done with it.
6. **Point 1: (a)** (item 4). Both timing lines stay byte for byte. Line 449 is lengthened with the sentence of point 3 (b), after "without a frame." with one space. The file keeps its 507 lines.
7. **Point 2: (a)** (item 5). S-C1-v02 goes into the source after S-C1, with one space, byte for byte as §2.2 has it. Both gates check each of its clauses; a clause a gate finds untrue, or cannot say, goes to the advisor before a commit.
8. **Point 3: (b)** (item 6). The project's sentence gets no twin: whether that piece goes into v0.2 is the human's. Line 449 takes the architect's alternative sentence, byte for byte as point 3 (b) has it, and not S-W1's first sentence. §2.2's S-W1 bullets and §2.3's line 449 bullet are read with this; under §8 item 7, that sentence stands where S-W1's first sentence stood. If the human later names that piece for v0.2, its twin changes this line.
9. **Point 4: yes** (item 7). Point 4's one sentence stands on the form only.
10. **Point 5: (a)** (item 8). The tags, the notes and the KNOWN-LIMITATIONS note name `strings-g-st-twin-on-release-v0-2`; each date is the day the twin's worker writes it (ADV-2026-12-12-14 item 5). Declared: these lines, and lines 357, 449, 451 and 458 of `residencyStatus.ts`, will differ from main's at the final merge of release/v0.2 into main. That is settled then, not now.
11. **Point 6: yes** (item 9). KNOWN-LIMITATIONS item 68 on the branch is not changed.
12. **Point 7: yes** (item 10). This form is on main at this path; the branch carries no form. The W1 and W2 header lines stay byte-identical to main's.
13. **Point 8: yes** (item 11). The custodian's span check runs again for release/v0.2 at this form's commit, with the open pull requests into release/v0.2; the script says at its run how many are open.
14. **Point 9: yes** (item 12). The custodian names in the worker's brief the runs that start on a pull request into release/v0.2. Where the governance job does not start, the worker's own run of the cite check before the build gates stands for it (ADV-2026-12-12-27 item 6). One series: `open-fills-fit-view.mjs` on a measure build of the twin's head, under the series' standing rules.
15. **The gates** (item 13). Both full, each reading the range from release/v0.2, each with the three posture sentences in so many words. §8 and §9 stand, with §8's items 13 and 14. Row M16's two references are in this form from its start and are no departure.
16. **Base.** At this commit release/v0.2 is at 68e6997b8624cb3645a283df4820e643539afbec (git rev-parse, after a fetch).

## Amendment 2 — 2026-12-12 — the custodian's, under ADV-2026-12-12-33: line 356 of `residencyStatus.ts` in the reviewer's words, by one worker commit before the twin's series; the authority for C-1 and C-2 in v0.2

*Records only. Nothing above is edited.*

1. **The line** (ADV-2026-12-12-33 items 2 and 3). Line 356 of `frontends/shell/src/residency/residencyStatus.ts` reads at 7f1c4312d2801fbab55f53c33bdb9fff9e642bdf, verbatim:
   ` * Declared gaps of C-1 and C-2, each with its clause check in the form of strings-g-st-status-line-words (section 2.2), but for the timing sentence after the first, whose check is in the form of strings-g-st-twin-on-release-v0-2 (section 2.2):`
   At 6442c3ad0f1ec13f63def480344295d015ed71c6 it read, verbatim:
   ` * Declared gaps of C-1 and C-2, each with its clause check in the form of strings-g-st-status-line-words (section 2.2):`
   - The commit is 7f1c4312d2801fbab55f53c33bdb9fff9e642bdf, one line changed, its parent 6442c3ad0f1ec13f63def480344295d015ed71c6; the file keeps its 507 lines. The worker copied the line by script from the reviewer's filed report. Its report is `state/consults/gates/2026-12-13-strings-g-st-twin-on-release-v0-2-line-356-worker-report.md`.
   - No re-gate and no narrow read: a comment line, in a gate's own words (ADV-2026-12-12-33 item 3).
2. **The gates' findings.** Both full gates found line 356 not true at 6442c3ad, and gave different words for it:
   - the architect's F1, in `state/consults/gates/2026-12-12-strings-g-st-twin-on-release-v0-2-build-architect.md` (gate-log row 1102);
   - the reviewer's finding 2, in `state/consults/gates/2026-12-12-strings-g-st-twin-on-release-v0-2-build-reviewer.md` (gate-log row 1103).
   - The ruling takes the reviewer's words (ADV-2026-12-12-33 items 1 and 2; `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-33-g-st-twin-line-356-in-the-reviewers-words-one-worker-commit-before-the-series-the-authority-for-v0-2-confirmed.md`).
3. **The lines that will differ** (ADV-2026-12-12-30 item 8). Line 356 of `residencyStatus.ts` joins the lines that Amendment 1 item 10 declares will differ from main's at the final merge of release/v0.2 into main. That is settled then, not now.
4. **The architect's F4, the authority** (ADV-2026-12-12-33 item 4). The twin carries C-1 and C-2 into v0.2 under the human's approved ADV-2026-12-06-14, items 5 and 7 (`state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md`, approved in `state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md`). ADV-2026-12-06-40 item 5 makes the twins under that item 7 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-40-the-strings-pieces-the-seven-groups-and-their-order-span-checks-before-each-form-and-the-twins-after-each-merge.md`).
5. **The order** (ADV-2026-12-12-33 items 3 and 6). The twin's one series runs at 7f1c4312, the head that merges, after CI at that head. The merge stays held for the human's answer to ADV-2026-12-12-31.

## Amendment 3 — 2026-12-13 — the custodian's closing amendment: the head that merges, its series and CI, the human's answer to ADV-2026-12-12-31, the span check's record

*Records only: references and hashes. Nothing above is edited.*

1. **The head that merges:** 7f1c4312d2801fbab55f53c33bdb9fff9e642bdf (Amendment 2 item 1), PR 408 into release/v0.2. The merge base with release/v0.2 is 68e6997b8624cb3645a283df4820e643539afbec (Amendment 1 item 16), and release/v0.2 is still there. The twin changes 11 paths and shares none with release/v0.2 since the merge base. PR 408 is the one open pull request into release/v0.2. All three by the custodian's script (git and gh, at this filing; ADV-2026-12-12-25 item 8).
2. **The series** (§9; Amendment 1 item 14; Amendment 2 item 5; the architect's F3; the reviewer's finding 3): `open-fills-fit-view.mjs` on a measure build of 7f1c4312, green, its assertions (a) to (d) 4/4 PASS, record (c) passed, in `state/consults/gates/2026-12-13-strings-g-st-twin-on-release-v0-2-e2e-series-at-7f1c4312-tester-report.md`.
3. **CI at 7f1c4312** (§9; the architect's F3). All six runs ended in success (gh run list, at this filing):
   - on the pull request: 49041116188 (Ported notices), 49041116152 (Exposure scan), 49041116159 (DCO sign-off) and 49041116154 (Product CI — shell);
   - on the branch's push event: 49041111649 (Ported notices) and 49041111667 (Product CI — shell).
4. **The human's answer to ADV-2026-12-12-31** (Amendment 1 item 5): approved, filed verbatim at `state/directives/2026-12-13-the-humans-message-adv-2026-12-12-31-approved.md`. The draft is filed beside it at `state/consults/2026-12-12-advisor-draft-adv-2026-12-12-31-for-the-humans-approval-w1-and-w2-into-v0-2-as-typed-not-the-humans-words.md`. Both are on main at a4a216e6c85c530de7cf7d08058e7f99f76b3160. The answer is the draft's, so nothing goes back to the advisor under item 5.
5. **The span check's record** (Amendment 1 item 13; the reviewer's finding 1; ADV-2026-12-12-33 item 5): `state/consults/2026-12-12-g-st-twin-the-span-check-for-release-v0-2-at-the-forms-commit-by-the-custodians-script.md`, on main at 2ea1438b7ea0fb57a1b9eb5b749f3a5123525f7e.
6. **The mutations** (the architect's F2): 4 of 4 as the rows, in the reviewer's report, its section 9 (`state/consults/gates/2026-12-12-strings-g-st-twin-on-release-v0-2-build-reviewer.md`, gate-log row 1103).
7. **The authority** (the architect's F4): Amendment 2 item 4.

## Amendment 4 — 2026-12-16 — the custodian's, words only and with no gate, under ADV-2026-12-16-08 item 4 point 8: the line declared late

*Appended with the custodian's records, as point 8 of the ruling's item 4 has it (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-08-the-v0-2-known-limitations-item-for-the-covering-fault-number-77-its-merge-waits-for-the-humans-word.md`). It changes no line above. The paragraph below is the advisor's text, byte-copied from the ruling's fenced block.*

Declared late, under ADV-2026-12-16-08 item 4: the first clause of C-1, "Showing all features in view", is not covered over a view from which a damaged covering value has left rows out. The same line was appended to the status-line form for main under ADV-2026-12-16-03 item 8. The fault is the node covering-value-fault-rows-left-out-of-a-query-with-an-area.
