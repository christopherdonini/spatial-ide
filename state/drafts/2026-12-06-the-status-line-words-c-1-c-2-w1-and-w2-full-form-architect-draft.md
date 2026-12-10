*The architect's full form draft for the status-line words C-1, C-2, W1 and W2 (ADV-2026-12-06-10 item 4), read at main cec27a45 in the read checkout D:/wt/read-1206d; a DRAFT for the advisor, not a committed form, with ten open points of which (A) and (B) come before any commit. Its dispatch is noted at 2026-12-06T02:40:00Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T02:52:53Z (date -u, the hold note), with the harness's two-space indent removed (33890 bytes, sha256 18f2ae3cc505fe30bd3e4b6c199bdae115dd1d22951c756ed5e3e434c238d8fb); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T02:39:53.367Z to 2026-12-06T02:52:43.465Z, the model claude-opus-5-5 only (187 records); tool_use items Glob 7, Read 93, Grep 154 as the script counts them over the records (the completion notice gave 119 tool uses; the script counts 254 over the records, which is not twice that, and the difference is not traced here); no call named the main checkout. No call refused. It is a draft for the advisor, not a gate verdict.*

---

STATUS FORM DRAFT: COMPLETE — main @ cec27a45601bd9ffca411cc3ae3616a723ab0bc4 (read in the read worktree D:/wt/read-1206d). Every section the brief asks for is drafted. Ten questions go to the advisor (item 2). Two of them, (A) and (B), have to be answered before the form can commit.

All text below is paraphrase unless it is marked verbatim. The verbatim spans are byte-copied from my own reads at the commit above. Rulings are cited by id and item, records by path and section, and code by path and symbol. No line numbers are used.

---

## 1. The form draft

# Preregistration: the status-line words, C-1, C-2, W1 and W2 (full form) — DRAFT for the advisor (ADV-2026-12-06-10 item 4), before any gate

- **Proposed path:** `governance/forms/frontends/` plus a name of the custodian's choosing. No line cite.
- **Node:** the custodian's PLAN node for the status-line piece. ADV-2026-12-06-10 item 3 sets it as one piece.
- **Authority:**
  - ADV-2026-12-06-02 items 2 and 3 (C-1 is S2, C-2 is S3, words only) and item 4 (C-3 is a lead).
  - ADV-2026-12-06-08 items 2, 3, 5 and 6 (the Old and New of C-1 and C-2, and the form's work).
  - ADV-2026-12-06-10 item 3 (one piece; the walkthrough is out; held files are out).
  - ADV-2026-12-06-01 item 9 (W1 and W2 are the human's words; no word changes; an untrue clause goes back to the human; curved quotes stay).
  - The human's answers at block (iii): `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`, lines W1 and W2 and the AC12 answer.
- **Class: full, with both gates.**
  - ADV-2026-12-06-08 item 5 and ADV-2026-12-06-02 item 2 for C-1 and C-2.
  - ADV-2026-12-06-01 item 9: W1 and W2 are strings on the state of the user's data.
  - Under AUTONOMY §25 (e), no five-line form is committed for this piece.
- **Committed before any code.** Once committed it is append-only.

### §0 Disclosure: the four strings, Old and New

All four sentences are built in `frontends/shell/src/residency/residencyStatus.ts`, in `residencyStatusText` and two constants. Per branches.txt, no branch changes this file.

**C-1, the within-budget sentence.** Old and New are verbatim from ADV-2026-12-06-08 item 2, fenced blocks 1 and 2.

Old:
````text
Showing all ${status.residentFeatureCount} features in view
````
New:
````text
Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.
````

**C-2, the over-budget sentence, the arm with no total.** Old and New are verbatim from ADV-2026-12-06-08 item 3, fenced blocks 3 and 4.

Old:
````text
Showing ${status.residentFeatureCount} features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail.
````
New:
````text
Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.
````

**W1.** It replaces `FIRST_LOOK_FAILED_NO_FRAME_TEXT`.

Old, verbatim from `residencyStatus.ts` at the commit (the constant's line):
````text
const FIRST_LOOK_FAILED_NO_FRAME_TEXT = "The data for the map failed to load. Open the file again to retry.";
````
New, verbatim: the human's line W1 in the block (iii) filing, the span after "W1: ". The filed line begins with one space before "W1:". The apostrophe is U+2019.
````text
The map couldn’t load data from this file. Reopen the file to try again.
````

**W2.** It replaces `FIRST_LOOK_FAILED_TEXT`.

Old, verbatim from the same file:
````text
const FIRST_LOOK_FAILED_TEXT = "The data for this view failed to load. Pan or zoom to retry.";
````
New, verbatim: the human's line W2, the span after "W2: ". The apostrophe is U+2019.
````text
The map couldn’t load data for this view. Pan or zoom to try again.
````

**The mapping is confirmed** (the custodian's mapping, checked):
- `residencyStatusText`'s first-look case returns `FIRST_LOOK_FAILED_TEXT` when `status.frame` is true and `FIRST_LOOK_FAILED_NO_FRAME_TEXT` when it is false.
- W1's "from this file … Reopen the file" belongs to the frame-less arm.
- W2's "for this view … Pan or zoom" belongs to the arm with a frame.
- The two constants' doc comments already label them W1 (no frame) and W2 (frame).
- Each pair keeps the same action: Open the file again becomes Reopen the file, and Pan or zoom stays.

**Not changed by this piece** (paraphrase):
- the arm with a total;
- the stalled and settled suffixes;
- every other sentence of `residencyStatusText`;
- the event shapes;
- the session's emission logic.

### §1 Claims and class

- **Claim:** the shell's status line shows the four New sentences in place of the four Old ones, under exactly the conditions the Old ones showed under. No condition, count, event or suffix changes.
- **Not claimed:**
  - any new count. The in-view count is the lead of ADV-2026-12-06-02 item 2 and is not in this piece.
  - any change to when a sentence shows.
  - any change to the order in which tiles are issued (ADV-2026-12-06-02 item 3, second bullet).
  - a fix for C-3.
  - any performance number (docs/08).
  - any ADR change.
  - any walkthrough change (ADV-2026-12-06-10 item 3).

### §2 The clause check

Each clause of each New was checked at main @ cec27a45. The places are given by path and symbol. In the table, "author" means the advisor for C-1 and C-2 and the human for W1 and W2.

| string | clause | at main | place |
|---|---|---|---|
| C-1 | "Showing all features in view" | **True when it is sent.** The within-budget event with settled "complete" is sent only at a complete settle. That needs a plan, not over budget, no tracked tiles, the last covering plan not truncated, no failed covering terminals, and every covering tile complete. Two cases are noted below and in open point (C). | `candidateArmSession.ts` `emitResidencyStatus`, `settledState`, `isFillComplete` |
| C-1 | "N features loaded" | **True.** N is the count of distinct resident features: ids admitted after dedupe, minus evictions. The render path draws every resident batch. | `tileResidentSet.ts` total features; `WorkingCanvasHandle.getResidentCounts`; `WorkingCanvas.tsx` `getBatches` / active batches |
| C-1 | "including any outside the view" | **True.** N includes covering-cell overhang, the first look, and tiles a pan left behind. "any" keeps the clause true when there are none. This matches read 1, Q1. | as above; `reissueUnrestricted` clears only on a reissue |
| C-2 | "Showing N features" | **True.** N is resident and drawn. It may include overhang, and the sentence does not say "in view". | as C-1 |
| C-2 | "parts of this view are not drawn" | **True at the grain of a covering tile.** The flag is set by a trimmed batch, and in `handleViewportChange` it is set to `!fits`. `fits` is false when the plan is over budget or any covering tile in view is partial; `INITIAL_TILE_KEY` is excluded. **Not established, back to the advisor:** (i) trimmed rows that lie wholly in a covering cell's overhang outside the view; (ii) C-3. See open point (D). | `ingestAndMaybeEstablishFrame`; `WorkingCanvas.applyTileViewportContext`; `handleViewportChange` |
| C-2 | "to stay within the render budget" | **True when it is sent.** But `handleViewportChange` calls `setOverBudget(!fits)` and then `emitResidencyStatus`, which says nothing until the fill settles. So after a camera change that brings the view back within budget, the over-budget sentence stays up through the fill. The refusal test SR-A3 pins this ("stands through the plan"). Ordinary use reaches it, and the Old had the same gap. Back to the advisor as open point (E). | `handleViewportChange`; `emitResidencyStatus`; `candidateArmSession.refusal.test.ts` SR-A3 |
| C-2 | "Zoom in to see more detail" | **Unchanged and not judged in full.** The tile level is fixed for a session, so one covering cell over the budget could stay over budget at any zoom. This is noted, not established. Open point (F). | not read past the level's fixing |
| W1 | "The map couldn’t load data from this file" | **True.** The frame-less arm is reached only when: the first look is current, not self-cancelled and not ended with the session; its terminal is not Completed; there is no plan; and no batch with an extent was admitted (`establishFrameFromExtent` of a null extent does nothing, and `chooseFitTarget` returns its input). So nothing from the file is drawn. A frame-less reissue (Apply or Clear of a filter) also reaches the arm, and the clause still holds. | the first-look sink's `onTerminal` in `issueUntiledQuery`; `extent.ts` `chooseFitTarget`; `tileGrid.ts` `deriveTileGridFrame` |
| W1 | "Reopen the file to try again" | **True for a file opened directly:** a new admission starts a new session and a new first look (App.tsx's comment on a new `open_dataset`). **Not established for a session opened from a project:** the S1 form §8 asks P4's form to check this clause against that path, and I found no form that did. To the advisor first, as open point (G); the human is the author. | `App.tsx`; the S1 form, `governance/forms/frontends/SHELL-TILED-ARM-STREAM-REFUSAL-SHOWN-TO-THE-USER-PREREGISTRATION.md` §8 and §9; `AdmissionPanel.tsx` Open project |
| W2 | "The map couldn’t load data for this view" | **True.** The framed arm needs `untiledRowsSeen === 0` with a frame. A frame survives only a reissue, and a reissue clears every tile and the plan. The reissue's look is for the current viewport's box. | `reissueUnrestricted`; the first-look sink |
| W2 | "Pan or zoom to try again" | **True.** With a frame, the next `handleViewportChange` plans tiles. Because `firstLookFailureStanding` is set, it sends candidate-fill-progress, which removes the sentence. SR-B2-apply's comment says W2 does not stand through the fill it starts. | `handleViewportChange`; `reissueUnrestricted` |

**The arm with a total** (ADV-2026-12-06-08 item 3). Its words, verbatim from `residencyStatusText`:
````text
`Showing ${status.residentFeatureCount} of ~${status.viewportTotal} features — areas farthest from view are not drawn, to stay within the render budget. Pan or zoom in to see them.`
````
- Read 1 found this arm unreachable, and the code bears that out.
- The only producer of `candidate-over-budget` is `emitResidencyStatus`, which sets `viewportTotal` to null.
- App.tsx's `onResidencyStatusChange` passes each event through `nextResidencyStatus` unchanged in that field.
- The arm keeps its words. **Its clause on direction was not judged.**

**C-3, declared** as ADV-2026-12-06-08 item 5 has it. Per read 1, there is a case in which the over-budget sentence can show while the distinct data would fit: the budget check in `tileIngest.ts` `ingestTileBatch` counts the batch's vertices before duplicates are dropped. This is not established. I did not read `tileIngest.ts`. Under ADV-2026-12-06-02 item 4 it is a lead, and nothing is built on it.

**Cases that §31 c does not count:**
- C-1 between the end of a pan and the session's debounced handler. `onViewportChanged` sets `pendingViewportChange` and calls a trailing-edge `debounce` that resets on each call; the settle time was not read beyond `VIEWPORT_QUERY_MIN_INTERVAL_MS = 120` in `viewportStreamManager.ts`. Until the handler runs, the last sentence stays up.
- I did not read whether the map reports changes during a drag or only at its end. If it reports during a drag, then while the map is dragged "Showing all features in view" stands over newly exposed empty ground. Ordinary use reaches that, so it is open point (C), not an exemption.

### §3 Fixtures

None new. The tests use the shapes they use today.

### §4 Tests and suite lines that compare the sentences, Old and New

The test names below are as I read them. The build resolves each by grep before the form commits, because I did not re-check their bytes after a context break. In the New column, "New (N=…)" is the ruled template with the test's own count put in. It is derived, not a string of mine.

| file (held?) | symbol / test | compares | Old | New |
|---|---|---|---|---|
| `src/residency/residencyStatus.test.ts` (no) | test "candidate, within budget: 'Showing all {N} features in view'" | C-1 | `Showing all 42 features in view` | New (N=42). The test name carries the Old words and is renamed; the name is the worker's words, not final here. |
| same | "candidate-within-budget, settled: 'complete': byte-identical to the pre-existing 'Showing all N' wording …" | C-1 | as above | New (N=42); the name is renamed |
| same | "candidate, over budget, NO honest total known …" | C-2 | C-2 Old (N=900) | New (N=900) |
| same | Item A, "candidate-over-budget, NOT stalled: byte-identical …" | C-2 | C-2 Old | New |
| same | Item A, "candidate-over-budget, stalled: …" | C-2 + paused suffix | Old + suffix | New + suffix |
| same | Item B, "candidate-over-budget, settled: 'partial': …" | C-2 + settled suffix | Old + suffix | New + suffix |
| same | Item B, "if both stalled and settled …" | C-2 + paused suffix | Old + suffix | New + suffix |
| same | RS-F1, "reduces to its status; reads W1 without a frame and W2 with one; …" | W1, W2 (local consts) | the Old constants' text | W1 New, W2 New |
| `src/residency/candidateArmSession.refusal.test.ts` (no) | consts `W1`, `W2`, `OVER_BUDGET` | W1, W2, C-2 | Old texts | New texts |
| same | SR-A3 (`OVER_BUDGET`, stands through the plan); SR-C and SR-C2 (`OVER_BUDGET` + `SETTLED_SUFFIX`) | C-2 | through the const | through the const |
| same | SR-A4, "after a settled view, a pan to one tile refused twice: the same"; SR-A-apply-success | C-1 literal | `Showing all 3 features in view` | New (N=3) |
| same | SR-B2-open (`W1`, %s); SR-B2-apply (`W2`) | W1, W2 | through the consts | through the consts |
| `src/residency/candidateArmSession.test.ts` (no) | U-FL3, "when every covering stream of that plan completes, …" | C-1 template | `` `Showing all ${FEATURES} features in view` `` | New with `${FEATURES}` |
| `src/residency/candidateArmSession.mintWindow.test.ts` (no) | `COMPLETE_TEXT` | C-1, taken from `residencyStatusText` | — | needs no change |
| `src/App.streamFailure.test.tsx` (no) | const `W1`; APP-SR1, "at open, the first look's stream fails before any batch: the status bar reads W1, …" | W1 | Old | New |
| `e2e/open-fills-fit-view.mjs` (no) | `WITHIN_BUDGET_TEMPLATE` and the `WITHIN_BUDGET_PATTERN` built from it | C-1 | Old template | New template; the pattern rebuilt from it |
| `e2e/layout.mjs` (**HELD**, cut/shell-scale-display) | `WITHIN_BUDGET_PATTERN`, used in the FILL check (invalidator I3) | C-1 | anchored regex of the Old | out of this piece; see §8 and open point (A) |
| `e2e/regression.mjs` (**HELD** by four branches) | `FIND_WITHIN_BUDGET_PATTERN`, used in `settledResidencyStatus` and FIND'/settled-partial-under-filter | C-1 | anchored regex of the Old | out of this piece; see §8 and open point (A) |

**Tests that stay as they are:**
- the arm with a total;
- the test for no duration;
- the tests named "never 'Showing all N'" that assert not containing "showing all". They stay true, because the New still begins "Showing all".
- K7 in `regression.mjs`, which compares only the settled-partial sentence;
- `refusal-contract-baseline.mjs`.
- The Table's "[P6 placeholder] Showing all … features" line (`tableScope`, `tableSource`, `TableTab`, `e2e/table.mjs`) is a different sentence and is not in this piece.

**One mutation per New, each putting the Old back.**
- How red is read: the mutation is applied at the head, the named test is run and its failure recorded by name with the commit, and the mutation is reverted (round 25 item 2 (c)).
- A `verify-mutation` run is reported only as a check that the mutations are recorded, never as an observation of a mutation.

| id | mutation | test that must fail |
|---|---|---|
| M-SL1 | the within-budget return in `residencyStatusText` goes back to the C-1 Old template | `residencyStatus.test.ts` "candidate, within budget: …"; also fails: U-FL3, SR-A4, SR-A-apply-success |
| M-SL2 | the no-total over-budget base goes back to the C-2 Old | `residencyStatus.test.ts` "candidate, over budget, NO honest total known …"; also fails: Item A and B, SR-A3, SR-C, SR-C2 |
| M-SL3 | `FIRST_LOOK_FAILED_NO_FRAME_TEXT` goes back to its Old | `App.streamFailure.test.tsx` APP-SR1 (the real App seam); also fails: RS-F1, SR-B2-open |
| M-SL4 | `FIRST_LOOK_FAILED_TEXT` goes back to its Old | `candidateArmSession.refusal.test.ts` SR-B2-apply; also fails: RS-F1 |

### §5 Predictions, declared unchanged, invalidators, falsification

- **Predictions:**
  - every row of §4 that the piece changes is green at the head;
  - each M-SL mutation turns its named test red at an assertion.
- **Declared unchanged:**
  - `candidateArmSession.ts` (held), and so every condition under which a sentence is sent;
  - the event types in `residencyStatus.ts`;
  - the suffixes;
  - the arm with a total;
  - the settled-partial and failure sentences;
  - every other sentence the app shows;
  - the walkthrough;
  - KNOWN-LIMITATIONS;
  - QUICKSTART;
  - every ADR.
- **Invalidators** (each stops the code):
  - (i) a test or script found to compare the walkthrough's quotes with the source (ADV-2026-12-06-10 item 3);
  - (ii) a test that compares one of the four sentences in a file a held branch changes and that `npm run verify` runs;
  - (iii) a gate that finds a clause untrue: it goes to its author before a commit;
  - (iv) `scripts/plan/verify-cites.mjs` failing on main because of the line shift. Bare cites into `residencyStatus.ts` exist in ADR-029, `frontends/shell/RESIDENCY-DEBT-1B.md` and `governance/PLAN.yaml`. I did not read whether that script gates them. KNOWN-LIMITATIONS' cites are pinned at commits.
- **Falsification:** after the build, `residencyStatusText` returns an Old sentence for any event.

### §6 Instruments

Assertions only. There is no measurement and no new accessor.

### §7 Declared values and ceilings (proposed; the custodian sets them)

- **Estimate** (insertions plus deletions):

| part | lines |
|---|---|
| `residencyStatus.ts`: four strings and the doc comments that become untrue | ~60 |
| `residencyStatus.test.ts` | ~40 |
| `candidateArmSession.refusal.test.ts` | ~20 |
| `candidateArmSession.test.ts` | ~10 |
| `App.streamFailure.test.tsx` | ~6 |
| `e2e/open-fills-fit-view.mjs` | ~8 |
| **total** | **~145** |

- **Ceiling (proposed):** at most 300 changed lines over at most 6 files, the form excepted.
- **Scope, exactly:**
  - `frontends/shell/src/residency/residencyStatus.ts`
  - `residencyStatus.test.ts`
  - `candidateArmSession.refusal.test.ts`
  - `candidateArmSession.test.ts`
  - `frontends/shell/src/App.streamFailure.test.tsx`
  - `frontends/shell/e2e/open-fills-fit-view.mjs`
  - Each was checked against branches.txt, and no branch changes any of them.
- **Counting:** `git diff --numstat <base>..<head>`, leaving out the form, PLAN.yaml, CUSTODIAN-QUEUE.*, site/** and state/**, read at a named commit.
- An overrun is class 8, and this line is never edited to match.

**Comments in scope:**

*Comments that change, because the New makes them untrue:*
- In `residencyStatus.ts`:
  - both constants' doc comments, which call W1 and W2 the advisor's wording under the delegation and carry the old clause checks;
  - `residencyStatusText`'s block comment, which calls the strings decisions 24(a)/(b)'s own verbatim wording;
  - the Item B paragraph, which says settled complete renders the same pre-existing text;
  - the `ResidencyStatusEvent` candidate-fill-progress doc, which quotes the full Old with N.
- The describe comment of RS-F1.
- The doc comments of the W1/W2 consts in `candidateArmSession.refusal.test.ts` and `App.streamFailure.test.tsx`.
- In `candidateArmSession.test.ts`: the should-fix 1 comment (present tense, quotes the full Old) and the Piece 2(i) describe comment (quotes the full Old).
- In `e2e/open-fills-fit-view.mjs`: the header comment at (c), if it quotes the Old.
- The new comment words are the worker's, cite the human's block (iii) line or ADV-2026-12-06-08 by item, and are not final here.

*Comments that stay:*
- Comments that name the sentence's class by its first words. Whether "Showing all N" is still such a name is open point (H).
- History comments: the P6b lift comment in `candidateArmSession.test.ts`, and the observed-run comments in `e2e/source-changed.mjs`.
- The record string "(c) .residency-status reads the complete-in-view sentence", which stays true.
- SR-B2-apply's comment on W2.

*Comments out of scope, which stay stale until a later piece:*
- In `candidateArmSession.ts` (held), five comments quote the full Old C-1:
  - the doc of `standingWithinBudgetComplete`, in the present tense;
  - should-fix 1 in the `emitResidencyStatus` doc, which is history;
  - the Defect A paragraph;
  - the Item B inline comment;
  - the `hasPlanned` doc.
- `App.lateResult.test.tsx` (held): one OBSERVED history comment. It stays and is not needed for green.
- `WorkingCanvas.tsx` (held) and `tileViewportStreamManager.ts`: class-name comments only. They stay.

### §8 Base, merge and overlap: held files

- **Base:** main at dispatch.
- **Held files the piece would need for the suites, though not for CI:**
  - `frontends/shell/e2e/layout.mjs` is changed by **cut/shell-scale-display**. Its `WITHIN_BUDGET_PATTERN` is the anchored C-1 Old, and the FILL check throws the I3 message on any other sentence.
  - `frontends/shell/e2e/regression.mjs` is changed by **b2-piece-1c-step-3-recovery-offer, identity-scan-refuses-a-null-by-name, text-id-opens-for-the-session-by-row-position and text-id-reopen-with-a-recorded-declaration**. Its `FIND_WITHIN_BUDGET_PATTERN` is the anchored C-1 Old, used in `settledResidencyStatus` and FIND'/settled-partial-under-filter.
  - Neither file is in `npm run verify`, whose chain is typecheck, the two origin checks, adr-index, build, the two dist checks, vitest, and the residency-trace, citation-integrity, export-elapsed, s5d-verdict and scratch-store scripts. `citationIntegrity.test.mjs` scans only `e2e/residency*.mjs` and `src/instrument/*.ts`. So CI's shell run can be green without them, but both suites fail on their next run after the merge.
  - No single branch holds both files. Open point (A).
- **Held documents** (out of the piece; see the documents section): `frontends/shell/MANUAL-WALKTHROUGH.md` (13 branches) and `KNOWN-LIMITATIONS.md` (14 branches).
- The overlap rows by git are the custodian's to make before the form commits.

### §9 Block on sight

1. Code before this form is committed and open points (A) to (D) are ruled.
2. Any path outside §7.
3. Any change to a condition, event, count or suffix, or to `candidateArmSession.ts`.
4. Any byte of the four New that differs from its source. This includes U+2019 in W1 and W2, and the em dash and spaces in C-2.
5. The arm with a total changed.
6. Any change to `MANUAL-WALKTHROUGH.md`, `KNOWN-LIMITATIONS.md`, `QUICKSTART.md` or an ADR.
7. A record calling a `verify-mutation` run an observation of a mutation.

### §10 Gates, seams, guarantees, operator, posture

- **Seams**, each proven from the real shape:
  - `residencyStatusText` to the status bar, through the real App: APP-SR1 (W1).
  - The session's real emission to the text: U-FL3 (C-1), SR-A3, SR-C and SR-C2 (C-2), and SR-B2-open and SR-B2-apply (W1, W2).
  - At the port: `e2e/open-fills-fit-view.mjs` (C-1).
- **Guarantees:** none changed. ADV-2026-12-06-08 item 5 requires each gate to check each clause of C-1 and C-2 and to say so in so many words. The same applies to W1 and W2 under ADV-2026-12-06-01 item 9.
- **Checks:**
  - the shell's `npm ci` and `npm run verify` in a shared hold on D:;
  - CI's shell run (`.github/workflows/product-ci-shell.yml`, `npm ci` then `npm run verify`);
  - the suite `e2e/open-fills-fit-view.mjs` at the port, in the piece's own port turn, if the advisor wants the New seen in the app (open point (A)).
- **Posture line for the architect's gate:** the piece changes no call, no origin, no config, no wire field and no data-plane path. Nothing that docs/09, ADR-019 (control-plane admission tickets), ADR-020 (data-plane origin admission) or the page's Tauri calls govern is touched. I located these documents but did not read them for this piece. The line rests on the diff's scope in §7, which holds only strings, tests and comments.
- **Posture line for the reviewer's gate:** the same, read against the diff.
- **Operator:** no walkthrough row in this piece (see the walkthrough gap below).

### The walkthrough gap and the other documents

**First: no test or script compares the walkthrough with the source.**
- Of the files in the shell's `npm run verify` chain that I read, none reads the walkthrough. `citationIntegrity.test.mjs` scans only the two globs named in §8.
- A grep of `scripts/` for the walkthrough and the two limitation documents matched only `verify-cites`, `rotate-plan-summaries`, `moved-map` and a test of verify-cites. These handle cites and paths; I did not read them for sentence comparison.
- `.github` has no such step.
- `tools/corpus/MANIFEST.json` cites only fixture-hash lines.

**The gap, declared** as ADV-2026-12-06-10 item 3 asks: from this piece's merge until the walkthrough words piece (ADV-2026-12-06-02 item 6) merges, these rows of `frontends/shell/MANUAL-WALKTHROUGH.md` quote sentences the app no longer shows:
- K2 (C-2 Old; its Judge line quotes the farthest-areas clause);
- K3 (C-1 Old);
- L1 (C-1 Old);
- L6 (C-1 and C-2 Old);
- Part L's "If anything deviates" paragraph ("Showing all N");
- M7 (C-1, C-2 and the arm with a total);
- M15 (C-1 Old);
- M16 (C-1 Old).

The Part K result log is history and stays. AC6 names the Table line. No row quotes W1 or W2.

**Other documents:**

| document | content | branches | ruling |
|---|---|---|---|
| `QUICKSTART.md` §3 | quotes C-1 and C-2 Old | none | stays: it is the v0.1.0 quickstart, true of the build it describes |
| `KNOWN-LIMITATIONS.md` item 7 | quotes C-1 and C-2 Old; the human's approved wording, pinned at the v0.1.0 tag | held by 14 | out of the piece; untrue of main's build after the merge. Open point (I) |
| `KNOWN-LIMITATIONS.md` item 56 | paraphrases W1 and W2 | held by 14 | the paraphrase stays fair; its comment's pins are at 203ceef1, so they are stable |
| ADR-028 | uses "Showing all N…" as a class name | — | accepted and immutable; stays |
| ADR-033 | quotes a 2026-09-14 run | — | history; stays |
| `spikes/residency-debt-fix-live-probe/` | recorded output | — | history; stays |
| `site/data/plan.json` | old W1 and W2, through plan notes | — | history; stays |
| `frontends/shell/RESIDENCY-DEBT-1B.md` | a record using the class name | — | stays |

### May claim and may not claim

- **May claim:**
  - the four sentences now read as ruled (C-1, C-2) and as typed by the human (W1, W2), byte for byte, under the same conditions as before;
  - each New was checked clause by clause at main, with the cases in §2 left open;
  - each mutation that puts an Old back turned its named test red.
- **May not claim:**
  - that the status line shows an in-view count;
  - that "parts of this view are not drawn" is proven where §2 leaves it not established;
  - that the over-budget sentence is fresh during a fill;
  - anything about the arm with a total's clause on direction;
  - that C-3 is fixed or measured;
  - that the walkthrough, KNOWN-LIMITATIONS item 7, `layout.mjs` or `regression.mjs` match the app;
  - that a test was written before its code;
  - any performance number.

### §11 Amendments

None yet.

### Not read

- `tileIngest.ts`; C-3 rests on read 1.
- Whether the map reports changes during a drag.
- The session debounce's settle time.
- The tile level's fixing beyond its use.
- docs/09, ADR-019 and ADR-020 (located only).
- `verify-cites.mjs` and its handling of bare cites.
- The P4 form's text on W1.
- The full walkthrough rows beyond grep and parts.
- The bodies of `layout.mjs` and `regression.mjs` beyond the pattern uses.

---

## 2. Open points for the advisor (none answered)

- **(A) Held suite pins.** `e2e/layout.mjs` (cut/shell-scale-display) and `e2e/regression.mjs` (b2-piece-1c-step-3-recovery-offer, identity-scan-refuses-a-null-by-name, text-id-opens-for-the-session-by-row-position, text-id-reopen-with-a-recorded-declaration) each pin the C-1 Old as an anchored regex. CI stays green without them, but each suite fails on its next run. Does ADV-2026-12-06-10 item 3's "cannot be green without such a file" cover a port suite? If it does, on which branch is the piece built, given that no single branch holds both files? If it does not, is the suite gap declared on the form? (Places: §8; ADV-2026-12-06-10 item 3.)
- **(B) Is the piece built and merged ahead of the walkthrough words piece, with the gap declared?** Or does it wait? KNOWN-LIMITATIONS item 7 (open point (I)) joins the same gap. (Places: the walkthrough gap section; ADV-2026-12-06-02 item 6.)
- **(C) C-1 during a pan and with a filter.**
  - (i) Until the debounced handler runs after a camera change, the last sentence, "Showing all features in view", stays up. If the map reports during a drag, ordinary use reaches this. Does the clause stand, given that the Old had the same gap?
  - (ii) With a filter applied, "all features" means all features that pass the filter. Does the clause stand as worded?
  - (Places: `candidateArmSession.ts` `onViewportChanged`, `debounce.ts`; §2.)
- **(D) C-2 "parts of this view are not drawn".** Two cases are not established: rows trimmed only from a covering cell's overhang outside the view, and C-3. Does the clause stand, given that C-3 is a lead with no slot? (Places: `applyTileViewportContext`, `ingestAndMaybeEstablishFrame`; read 1, C-3.)
- **(E) C-2 "to stay within the render budget" during a fill.** After a camera change back within budget, the over-budget sentence stays up through the fill, and SR-A3 pins that. Ordinary use reaches it, and the Old had the same gap. Does the clause stand, or does this go to a behaviour node? (Places: `handleViewportChange`; SR-A3; the "Not covered" comment for R-P in KNOWN-LIMITATIONS.)
- **(F) "Zoom in to see more detail"** at a tile level fixed per session. This clause is unchanged by the ruling. Is it judged in this piece or noted? (Place: §2.)
- **(G) W1's "Reopen the file to try again" for a session opened from a project.** The S1 form §8 asked P4's form to check this clause against that path, and I found no form that did. Should the human be asked, as W1's author, or is the clause established for that path by another read? (Places: the S1 form §8; `AdmissionPanel.tsx` Open project.)
- **(H) The class label "Showing all N".** The New begins "Showing all features", so the label's N is no longer at the front of the sentence. Under ADV-2026-12-06-08 item 5, do comments in unheld files that name the class "Showing all N" stay or change? (Places: the comments in `residencyStatusText`'s within-budget case, the `candidateArmSession.test.ts` class comments, `tileViewportStreamManager.ts`.)
- **(I) KNOWN-LIMITATIONS item 7.** It quotes the C-1 and C-2 Old, is the human's approved wording, and is held by 14 branches. It is untrue of main's build after the merge. Which piece carries it? (Place: `KNOWN-LIMITATIONS.md` item 7.)
- **(J) The count of one.** "1 features loaded" is grammatically wrong for N = 1, and the Old had the same issue ("Showing all 1 features"). Does it stay as ruled? (Place: `residencyStatusText`.)

---

## Files read

All under D:/wt/read-1206d unless the path says otherwise.

- D:/wt-data/read-1206d/ref: `quoting-files.txt`, `branches.txt`, `SIZES.txt`.
- `state/directives/`: ADV-2026-12-06-01, -02, -08 and -10, whole; the human's block (iii) answers, whole.
- Read 1: `state/consults/2026-12-06-block-iii-read-1-…-reviewer.md`.
- `frontends/shell/src/residency/`:
  - `residencyStatus.ts` (whole);
  - `candidateArmSession.ts` (parts: `emitResidencyStatus`, `settledState`, `isFillComplete`, the first-look sink, `handleViewportChange`, `reissueUnrestricted`, `onViewportChanged`);
  - `residencyStatus.test.ts` (parts);
  - `candidateArmSession.refusal.test.ts` (parts);
  - `candidateArmSession.test.ts` (grep and parts).
- `frontends/shell/src/`:
  - `App.streamFailure.test.tsx`, `App.lateResult.test.tsx`, `AdmissionPanel.tsx` (grep);
  - `App.selection.test.tsx` (RB-S1);
  - `App.tsx` (parts, including `onViewportChanged`);
  - `WorkingCanvas.tsx` (`applyTileViewportContext`, `getBatches`);
  - `tileResidentSet.ts` (total features);
  - `extent.ts` (`chooseFitTarget`);
  - `tileGrid.ts` (`deriveTileGridFrame`);
  - `tileViewportStreamManager.ts` (`establishGridFrame`);
  - `streaming/debounce.ts`;
  - `streaming/viewportStreamManager.ts` (grep).
- `frontends/shell/e2e/`:
  - `layout.mjs`, `regression.mjs`, `open-fills-fit-view.mjs`, `source-changed.mjs`, `README.md`, `refusal-contract-baseline.mjs` (grep and parts);
  - `citationIntegrity.test.mjs` (header);
  - `checkDistClean.mjs`, `residencyTrace.test.mjs` (grep).
- `frontends/shell/package.json` (grep).
- `QUICKSTART.md`, `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md` (grep and parts).
- ADR-028 and ADR-033 (grep); ADR-029, `frontends/shell/RESIDENCY-DEBT-1B.md` and `governance/PLAN.yaml` (grep, for bare cites).
- docs/09, ADR-019 and ADR-020 (located by glob, not read).
- The spikes README (grep).
- The S1 form, `governance/forms/frontends/SHELL-TILED-ARM-STREAM-REFUSAL-SHOWN-TO-THE-USER-PREREGISTRATION.md` (§8, §9).
- `governance/forms/frontends/TEXT-ID-REOPEN-WITH-A-RECORDED-DECLARATION-PREREGISTRATION.md` (header to "Not read", as the model for the full form).
- `governance/AUTONOMY.md` §21a, §25 and §31.
- `tools/corpus/MANIFEST.json` (grep).
- `.github` (grep).
- `scripts/` (grep).

No call was refused.
