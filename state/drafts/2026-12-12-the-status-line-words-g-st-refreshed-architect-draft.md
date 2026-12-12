# The status line's words (G-ST): the architect's refreshed draft at d8e9420c

*Filed by the custodian. The report of the architect (Opus), the refresh of the G-ST draft to today's rulings and to main at d8e9420c, under ADV-2026-12-12-08 item 1; by the facts script its first call was at 2026-12-12T08:54:41.173Z and its last at 2026-12-12T09:02:30.144Z, on claude-opus-5-5 alone, its calls Read 72, Grep 82, SubagentHandback 1. Received before 2026-12-12T09:03:46Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (26270 bytes, sha256 c0d53d9cce0f87ca0129d8bb803eb9679fdf6ce827ddb1e69d158b1930ba9d8f). A draft, not a gate verdict. It goes to the advisor once before any form is committed (ADV-2026-12-12-08 item 1). The draft it refreshes is `state/drafts/2026-12-06-the-status-line-words-c-1-c-2-w1-and-w2-full-form-architect-draft.md`.*

---

G-ST REFRESHED AT d8e9420c: strings 4; untrue clauses 3; the project's sentence in G-ST: no (a piece after G-ST); open points 9; full form: yes

Read at main @ d8e9420cf4d61490b08b6518092100cf2ed018df in D:/wt/read-1206a, read only. I could not confirm the commit myself: the worktree's `.git` file points into the main checkout's git folder, which is off limits. The commit is the one the brief gives.

This is a draft for the advisor, not a gate verdict. Everything below is paraphrase unless it is marked verbatim. Rulings are cited by id and item, code by path and symbol. ADV-2026-12-12-08 item 2 has already answered points (A), (B), (G) and which piece carries item 7 in (I), so they are not restated.

---

## §0 The strings: Old (main, by file and symbol) and New (as ruled)

All four are built in `frontends/shell/src/residency/residencyStatus.ts`. G-ST changes nothing else in `residencyStatusText`: the arm with a total, the three suffixes and constants, and the relinquished texts all stay. ADV-2026-12-06-19 item 5 still binds: each changed line of that file is replaced in place, every hunk adds as many lines as it deletes, and the file keeps its 507 lines (it has 507 at d8e9420c).

**C-1.** Old: `residencyStatusText`, the case `"candidate-within-budget"`, its last return. Verbatim from the source:
````text
Showing all ${status.residentFeatureCount} features in view
````
New: verbatim from ADV-2026-12-06-08 item 2, its second fence.
````text
Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.
````

**C-2** (the over-budget arm with no total). Old: `residencyStatusText`, the case `"candidate-over-budget"`, the `viewportTotal === null` arm of `base`. Verbatim:
````text
Showing ${status.residentFeatureCount} features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail.
````
New: verbatim from ADV-2026-12-06-08 item 3, its second fence.
````text
Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.
````

**W1** (no frame). Old: the constant `FIRST_LOOK_FAILED_NO_FRAME_TEXT`, verbatim:
````text
The data for the map failed to load. Open the file again to retry.
````
New: the human's line W1, verbatim from `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`, the span after "W1: ". The apostrophe is U+2019, which I checked by Grep. The human's approval of ADV-2026-12-06-14 (item 4) keeps it as typed.
````text
The map couldn’t load data from this file. Reopen the file to try again.
````

**W2** (with a frame). Old: the constant `FIRST_LOOK_FAILED_TEXT`, verbatim:
````text
The data for this view failed to load. Pan or zoom to try again.
````
That fence is a mistake and is corrected here. The Old W2, verbatim:
````text
The data for this view failed to load. Pan or zoom to retry.
````
New: the human's line W2, verbatim from the same filing, the span after "W2: ". The apostrophe is U+2019.
````text
The map couldn’t load data for this view. Pan or zoom to try again.
````

**The project's sentence.** It has no Old (ADV-2026-12-12-08 item 4). Its New is verbatim from ADV-2026-12-06-19 item 2, the fence; U+2019 checked by Grep:
````text
The map couldn’t load data from this file. To try again, open another file or project, then open this project again.
````
It does not go into G-ST (§1).

The mapping is unchanged at main. `residencyStatusText`'s case `"candidate-first-look-failed"` returns `FIRST_LOOK_FAILED_TEXT` when `status.frame` is true and `FIRST_LOOK_FAILED_NO_FRAME_TEXT` when it is false.

The span check at f2156722 found no G-ST hit in PR 368, 370, 373 or 405. So no table under ADV-2026-12-06-40 item 4 is owed for G-ST. The words on `release/v0.2`, including that branch's KNOWN-LIMITATIONS lines that hold the C-1 Old, belong to the twin (ADV-2026-12-06-40 item 5).

## §1 The project's sentence: how the status line learns that a session is a project's

**Where the fact lives at main** (paraphrase):
- `App.tsx` `handleReopened` runs only for an open admitted through Open project (`AdmissionPanel`'s `onReopened`).
- It calls `handleAdmitted` first, then `projectSaver.adopt` and sets `heldProjectRef`.
- No state that the render reads records "this open came from a project". `residencyStatusText(residencyStatus)` in the `"status.residency"` slot has no input for it.
- `heldProjectRef` / `heldProject()` is **not** that fact. The `projectSaver` save callback in `App.tsx` also sets `heldProjectRef` after a first save of a file opened directly.
- `startCandidateArmSession` receives no project input.

**Where W1 shows:** `candidateArmSession.ts`, the untiled sink's `onTerminal` in `issueUntiledQuery`. Before any plan, a non-`Completed` terminal of the current look emits `candidate-first-look-failed` with `frame: manager.gridFrame !== null`, unless a frame exists and `untiledRowsSeen > 0`.

**What the sentence needs:**
1. In `App.tsx`:
   - a rendered fact (state, not a ref), set in `handleReopened` after `handleAdmitted`'s reset and cleared by any other admission;
   - passing that fact to the frame-less arm, either as a second input to `residencyStatusText` or as a field that `onResidencyStatusChange` adds to the status.
2. In `residencyStatus.ts`: a third constant and its choice in the frame-less arm.
3. The test of ADV-2026-12-06-19 item 3, which drives route 3 through the kernel's real open:
   - a project reopened, another open made, the first handle closed as the shell's close effect does (`close_dataset` hands `Projects::release_ended` to a thread, per `src-tauri/src/commands.rs`), then `open_project` on the same folder, expecting `opened`;
   - `open_project` runs `release_ended` itself before `ProjectLock::try_lock` (`kernel/src/project/mod.rs`);
   - its place is `kernel/tests/` (for example beside `project_reopen_skp.rs`, whose case `"held"` stays as it is), or a port suite;
   - a Grep of kernel test function names found no such test today; that search was not exhaustive.
4. An App-level test from the real shape: an open through `onReopened` whose first look fails before any batch reads the project's sentence, and an open through `onAdmitted` still reads W1.

**Answer:** it needs `App.tsx`, a shell file G-ST would not otherwise change, and a file outside the shell (`kernel/tests/`). By ADV-2026-12-12-08 item 4 it is **a piece of its own after G-ST**.

**G-ST's sentence on W1's untrue clause**, for the form and for W1's source comment. These are my words, not the human's or the advisor's:

> In a session opened from a project, W1's second clause, "Reopen the file to try again", is not true until the piece that shows ADV-2026-12-06-19's sentence in that session merges: opening the same project again is refused while this session holds it (`skp.project_open_elsewhere`), and opening the data file directly starts a new first look in a window that no longer holds the project. The stream-refusal piece's sentence has the same gap on main today.

Each clause against main:
- "refused while this session holds it" is **true**: `Projects::open_project`'s `release_ended` keeps an entry whose dataset is live; `try_lock` returns `Held`, which maps to `OpenFailure::OpenElsewhere` and then `SkpError::project_open_elsewhere`; `project_reopen_skp.rs` case `"held"`.
- "a new first look in a window that no longer holds the project" is **true**: `handleAdmitted` dispatches `dataset-changed`, the `[admitted]` effect starts a new session, and `heldProject()` returns null because it compares `held.dataset` with `admittedDatasetRef`.
- "the same gap today" is **true**: the Old W1 says "Open the file again".

## §2 Each clause against main's code

| string | clause | at d8e9420c | where |
|---|---|---|---|
| C-1 | "Showing all features in view" | True when it is sent: only `settled === "settled-complete"` emits it, which needs `hasPlanned`, no pending viewport change, no tracked tile, no untiled stream, not over budget, a covering set that is not truncated, no failed covering terminal, and every covering tile complete. **Untrue in one window that ordinary use reaches:** `WorkingCanvas.tsx`'s view-state callback calls `reportViewport` on every tick, drags included. `onViewportChanged` only sets `pendingViewportChange` and resets a trailing 120 ms debounce (`debounce.ts`), so a standing sentence stays over newly exposed ground for the whole drag and 120 ms after. The Old had the same gap. Open point 1. With a filter, "all features" means those that pass it: cannot say. Open point 1. | `emitResidencyStatus`, `currentSettledState`, `isFillComplete`; `onViewportChanged`; `WorkingCanvas.tsx` `reportViewport` |
| C-1 | "N features loaded" | True: N is `TileResidentSet.totalResidentFeatures`, distinct ids after dedupe and minus evictions. | `canvas.getResidentCounts()`; `tileResidentSet.ts` |
| C-1 | "including any outside the view" | True: the count takes in covering-cell overhang, the first look and tiles a pan left behind; "any" holds when there are none. | as above |
| C-2 | "Showing N features" | True, same N. | as above |
| C-2 | "parts of this view are not drawn" | True at a covering tile's grain: the flag comes from a trimmed batch (`ingestAndMaybeEstablishFrame`) or from `setOverBudget(!fits)` in `handleViewportChange`. **Cannot say** for a trim that falls only outside the view: a trimmed first-look batch (`INITIAL_TILE_KEY`) or overhang rows. C-3 is still the lead of ADV-2026-12-06-02 item 4; I did not read `tileIngest.ts`. Open point 2. | `ingestAndMaybeEstablishFrame`; `handleViewportChange` |
| C-2 | "to stay within the render budget" | True when it is sent. **Untrue while it stands through a fill after a camera change brings the view back within budget:** `setOverBudget(false)`, then `emitResidencyStatus` goes silent until the fill settles. SR-A3 pins this: `expect(p.text()).toBe(OVER_BUDGET); // stands through the plan: the node's notes, not this piece` (verbatim). KNOWN-LIMITATIONS item 56's comment names it as not covered. Ordinary use reaches it, and the Old had it too. Open point 3. | `handleViewportChange`; `candidateArmSession.refusal.test.ts` SR-A3 |
| C-2 | "Zoom in to see more detail" | Unchanged by the ruling. Cannot say in full: the tile level is fixed for the session. Open point 4. | not read past the level's fixing |
| W1 | "The map couldn’t load data from this file" | True: the frame-less arm needs a current, not self-cancelled, non-`Completed` first-look terminal before any plan, with `manager.gridFrame` null after `establishFrameFromExtent(latestUnionedExtent)`. So no batch with an extent was admitted and nothing is drawn. | the untiled sink's `onTerminal` |
| W1 | "Reopen the file to try again" | True for a file opened directly, including one saved later: a new `open_dataset` admission starts a new session and first look. **Untrue in a session opened from a project**, as ruled (ADV-2026-12-06-17 item 2, ADV-2026-12-06-19 items 1 and 3), declared by §1's sentence until the piece after G-ST. | `handleAdmitted`; `Projects::open_project` |
| W2 | "The map couldn’t load data for this view" | True: frame present and `untiledRowsSeen === 0`, so no row of this look. | the untiled sink's `onTerminal` |
| W2 | "Pan or zoom to try again" | True: with a frame, `handleViewportChange` plans, and `firstLookFailureStanding` sends `candidate-fill-progress`, which clears it. SR-B2-apply: `expect(p.text()).toBeNull(); // W2 does not stand through the fill it started` (verbatim). | `handleViewportChange` |
| project | first sentence | True, as W1's. | as W1 |
| project | "To try again, open another file or project, then open this project again." | True by reading, not run. The other open's admission closes the old handle through the `App.tsx` close effect (`selectClosable`, `closeDataset`). `close_dataset` starts `release_ended`, and `open_project` runs it again before locking, so the reopen gets the lock and `handleReopened` starts a new first look. The window between the close and its release is inside one request round trip (§31). The test of ADV-2026-12-06-19 item 3 will run it. | `App.tsx`; `commands.rs`; `kernel/src/project/mod.rs` |

**The arm with a total:** still unreachable. The only producer, `emitResidencyStatus`, sends `viewportTotal: null`. It keeps its words, and its clause on direction was not judged (ADV-2026-12-06-08 item 3).

**C-3:** declared as ADV-2026-12-06-08 item 5 has it. Not established and not read by me.

**Untrue clauses for the advisor (3):**
1. W1's second clause in a session opened from a project. This is already ruled and is declared, not new.
2. C-1's first clause during a drag, before the debounced plan.
3. C-2's "to stay within the render budget" standing through a fill once the view is back within budget.

Items 2 and 3 are the advisor's sentences, and the Old words have each gap too. I propose no new words.

## §3 The files G-ST changes

**Product**
- `frontends/shell/src/residency/residencyStatus.ts`, all in place:
  - the four strings;
  - the comments the New makes untrue: `residencyStatusText`'s block comment (the list that calls the strings decisions 24(a)/(b)'s verbatim wording and quotes the C-1 and C-2 Old); its Item B paragraph ("the SAME pre-existing "Showing all N" text"); the `candidate-fill-progress` doc in `ResidencyStatusEvent` (which quotes the C-1 Old); the doc comments of both constants (which call them the advisor's S1 wording and carry the S1 clause checks; W1's carries §1's sentence).
  - Class-name comments in the within-budget case stay.
- `frontends/shell/src/residency/candidateArmSession.ts`: one line, only if open point 5 is ruled my way (the parenthetical in the `standingWithinBudgetComplete` doc). PR 370 changes this file; by ADV-2026-12-06-14 item 6 it takes the change when it next merges main.

**Tests**
- `residencyStatus.test.ts`:
  - "candidate, within budget: 'Showing all {N} features in view'" (its name and N=42);
  - "candidate, over budget, NO honest total known …" (N=900);
  - Item A "NOT stalled" and "stalled";
  - Item B "settled: 'partial'", "settled: 'complete'" (its name and N=42) and "if both stalled and settled …";
  - RS-F1's local `W1` and `W2`.
  - The no-duration test and the "never 'Showing all N'" tests stay green as they are.
- `candidateArmSession.refusal.test.ts`:
  - the consts `W1`, `W2` and `OVER_BUDGET` and their doc;
  - the literals in SR-A4 and SR-A-apply-success (N=3).
  - SR-A3, SR-C, SR-C2 and SR-B2 change through the consts.
- `candidateArmSession.test.ts`: U-FL3's template. Its history and class comments stay (open point 5).
- `App.streamFailure.test.tsx`: the const `W1` and its doc (APP-SR1).
- `App.lateResult.test.tsx`: the OBSERVED comment is history and stays.

**Suites** (by ADV-2026-12-06-14 item 6)
- `e2e/open-fills-fit-view.mjs`: `WITHIN_BUDGET_TEMPLATE` and its comment. The pattern is rebuilt from it, and its escaping already covers the New's full stops.
- `e2e/layout.mjs`: `WITHIN_BUDGET_PATTERN` (the FILL check, I3).
- `e2e/regression.mjs`: `FIND_WITHIN_BUDGET_PATTERN` and its doc.
- The three anchored patterns stay byte-identical to each other, as layout's comment says.
- `source-changed.mjs`'s observed-run comments and `e2e/README.md`'s "complete-in-view sentence" stay.

**Mutations, one per New, each putting the Old back.** Red is read by name at the head and then reverted. A `verify-mutation` run is never called an observation of a mutation.
- M-SL1: C-1 return. Fails the "within budget" test, U-FL3, SR-A4 and SR-A-apply-success.
- M-SL2: C-2 base. Fails the "NO honest total" test, Items A and B, SR-A3, SR-C and SR-C2.
- M-SL3: `FIRST_LOOK_FAILED_NO_FRAME_TEXT`. Fails APP-SR1 (the real App seam), RS-F1 and SR-B2-open.
- M-SL4: `FIRST_LOOK_FAILED_TEXT`. Fails SR-B2-apply and RS-F1.

The port seam for C-1 is `open-fills-fit-view.mjs`, run at the port in the piece's own turn.

**KNOWN-LIMITATIONS.md**

Item 7, the human's wording; the quoted sentences are derived from the ruled strings. Old, verbatim:
````text
7. **At overview zoom the view is declared partial, in words.** Within the render budget the status
   line reads *"Showing all `<N>` features in view"*; past it, *"Showing `<N>` features — the farthest
   areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*
````
New:
````text
7. **At overview zoom the view is declared partial, in words.** Within the render budget the status
   line reads *"Showing all features in view. `<N>` features loaded, including any outside the
   view."*; past it, *"Showing `<N>` features — parts of this view are not drawn, to stay within the
   render budget. Zoom in to see more detail."*
````
Appended to its comment (my words): "Revised <date> by <piece>: the two quoted sentences now read as ADV-2026-12-06-08 items 2 and 3 rule them, the advisor's words under the human's delegation of 2026-11-13, not the human's; the rest of the item is the human's wording as approved, and the pins above are of the old words, at the v0.1.0 tag and at e0a4810d, authoritative as history, not as the current tree." How item 7 is changed is open point 7.

Item 56 stays. Its paraphrases ("the data for the map, or for this view, failed to load"; "that areas are not drawn to stay within the render budget") stay true of the New. Its pins are at 203ceef1 and so are stable. No other KNOWN-LIMITATIONS line holds the old words.

**MANUAL-WALKTHROUGH.md** (not the human's words; the walkthrough's own tags; open point 8)

K2. Old spans, verbatim:
````text
*"Showing `<N>` features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*
````
````text
does "the farthest areas of this view are not drawn" read as an honest, specific account
````
New: the Expected cell begins with `**[CHANGED <date> by <piece>, by reading; not sighted since.]** `. The spans become:
````text
*"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*
````
````text
does "parts of this view are not drawn" read as an honest, specific account
````

K3. Old, verbatim: `*"Showing all `<N>` features in view"*` and `("Showing ALL N features")`. New: the same tag, then `*"Showing all features in view. `<N>` features loaded, including any outside the view."*` and `("Showing all features in view")`.

L1. Its C-1 Old sits inside "**As sighted before the change:**", which is history and stays. New: after "is for the next sitting to record." insert `**[CHANGED <date> by <piece>, by reading; not sighted since.]** The complete sentence now reads *"Showing all features in view. `<N>` features loaded, including any outside the view."*`

L6. Old, verbatim: `Zoomed in: *"Showing all `<N>` features in view"* at settle`, and the over-budget sentence as in K2. New: the tag, then both sentences replaced as in K3 and K2.

Part L's "If anything deviates": "Showing all N" is a class name. It stays (open point 5).

M7, M15, M16 record the packaged v0.1.0 build. Their words stay, and a dated sentence is appended, as G3 did at M8 and M10:
- M7: `**Dated <date>:** the above records the packaged v0.1.0 build. On the build after piece `<piece>` the within-budget sentence reads *"Showing all features in view. `<N>` features loaded, including any outside the view."* and the over-budget sentence with no total reads *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*; the sentence with a total is unchanged.`
- M15 and M16: the same, with the within-budget sentence only.

The Part K result log is history and stays. No row quotes W1 or W2.

**Not changed:**
- `QUICKSTART.md` §3: the v0.1.0 quickstart, true of that build, and not in ADV-2026-12-06-14 item 6's list.
- ADR-028 and ADR-033.
- The spikes.
- `site/`.
- `RESIDENCY-DEBT-1B.md`.

## §4 Line count and form

| file | lines (insertions plus deletions, approximate) |
|---|---|
| `residencyStatus.ts` | 60 |
| `residencyStatus.test.ts` | 26 |
| `candidateArmSession.refusal.test.ts` | 14 |
| `candidateArmSession.test.ts` | 6 |
| `App.streamFailure.test.tsx` | 6 |
| `candidateArmSession.ts` (open point 5) | 2 |
| `e2e/open-fills-fit-view.mjs` | 6 |
| `e2e/layout.mjs` | 4 |
| `e2e/regression.mjs` | 8 |
| `MANUAL-WALKTHROUGH.md` | 14 |
| `KNOWN-LIMITATIONS.md` | 8 |
| **total** | **~154, over 11 files (10 without point 5)** |

- Proposed ceiling: 320 lines over 11 files, the form excepted. An overrun is class 8, and the §7 line is never edited to match.
- **Full form: yes.** This follows ADV-2026-12-06-40 item 2 and ADV-2026-12-06-08 item 5, both gates. The size is also past the five-line form's line and file bounds.

## §5 Open points (not answered by ADV-2026-12-12-08 item 2)

1. **C-1 during a drag, and under a filter.**
   - Place: `onViewportChanged` and `debounce.ts`; `WorkingCanvas.tsx` `reportViewport`.
   - Choice: the clause stands in G-ST with the gap recorded in the source comment and on the form; or a behaviour change (clear a standing complete claim when a change is accepted for debouncing) in its own node; or other words from the advisor.
   - Recommendation: it stands, the gap is declared, and a behaviour node is proposed. G-ST changes words only (ADV-2026-12-06-02 item 2). Under a filter: the clause stands as worded.
2. **C-2 "parts of this view are not drawn" for a trim outside the view** (first-look or overhang rows).
   - Place: `ingestAndMaybeEstablishFrame`.
   - Recommendation: it stands, declared as not established, beside C-3.
3. **C-2 standing through a fill once the view is back within budget.**
   - Place: `handleViewportChange`; SR-A3.
   - Recommendation: it stands in G-ST with the gap declared (the Old had it, and KNOWN-LIMITATIONS item 56's comment names it). The behaviour goes to the node SR-A3's comment names.
4. **"Zoom in to see more detail"** at a tile level fixed for the session.
   - Recommendation: noted on the form, not judged.
5. **Comments that quote the full C-1 Old.**
   - Recommendation: change the present-tense ones in place: those in `residencyStatus.ts` (§3) and the one parenthetical in `candidateArmSession.ts`'s `standingWithinBudgetComplete` doc. Keep history comments and the class name "Showing all N", which still begins the New (ADV-2026-12-06-08 item 5).
6. **The count of one** ("1 features loaded"; the Old said "Showing all 1 features").
   - Recommendation: it stays as ruled.
7. **KNOWN-LIMITATIONS item 7: how it changes.**
   - Choice: in place, as items 5 and 8 were revised for main; or a new item under "On main since v0.1.0".
   - Recommendation: in place, with the comment note in §3. The item's last sentence ("the declared-partial-view contract of v0.1.0") stays true of the contract.
8. **Walkthrough rows.**
   - Recommendation: K2, K3 and L6 change in place with a CHANGED tag. L1's sighted history and Part M's v0.1.0 records (M7, M15, M16) keep their words and take a dated note (the G3 precedent at M8 and M10).
9. **The project piece's signal** (for the piece after G-ST).
   - Choice: a fact set only by a reopen (`handleReopened`), or `heldProject()` (which a save also sets).
   - Recommendation: reopen only. W1 is true in a directly opened file after a save, and the advisor's sentence is ruled for "a session opened from a project".

---

**Files read** (all under D:/wt/read-1206a unless noted):
- the 2026-12-06 G-ST draft, whole;
- ADV-2026-12-12-08, ADV-2026-12-06-08, ADV-2026-12-06-19, ADV-2026-12-06-40 and ADV-2026-12-06-17, whole;
- the human's message approving ADV-2026-12-06-14, whole;
- the ADV-2026-12-06-14 draft in `state/consults/` (items 4, 6 and 7 by Grep);
- the human's block (iii) answers (W1 and W2 lines by Grep);
- `state/consults/2026-12-06-status-line-w1-reopen-the-file-in-a-session-opened-from-a-project-architect-read.md`, whole;
- D:/wt-data/gst-refresh-1212/ref/span-gst-gn1-1212.txt, whole;
- `frontends/shell/src/residency/residencyStatus.ts`, whole;
- `candidateArmSession.ts` (`isFillComplete`, `currentSettledState`, `emitResidencyStatus`, the ingest's over-budget branch, the untiled sink's terminal block, `handleViewportChange`, `onViewportChanged`; Grep);
- `App.tsx` (`handleAdmitted` tail, `handleReopened`, `heldProject`, the candidate construction, the status slot, the close effect; Grep);
- `canvas/tileResidentSet.ts` (head); `canvas/WorkingCanvas.tsx` (`reportViewport` and the view-state callback); `streaming/debounce.ts` (Grep);
- the tests `residencyStatus.test.ts`, `candidateArmSession.refusal.test.ts`, `candidateArmSession.test.ts`, `App.streamFailure.test.tsx` and `App.lateResult.test.tsx` (Grep and parts);
- the suites `e2e/layout.mjs`, `open-fills-fit-view.mjs`, `regression.mjs`, `source-changed.mjs`, `table.mjs`, `refusal-contract-baseline.mjs` and `README.md` (Grep);
- `KNOWN-LIMITATIONS.md` (header, items 6 to 8 and 56, the "On main since" heading, Grep);
- `QUICKSTART.md` (header, §3);
- `MANUAL-WALKTHROUGH.md` (K1 to K3, L1 to L9, M4 to M17, the Part K log, Grep);
- `kernel/src/project/mod.rs` (`release_ended`, `save`, Grep); `kernel/tests/project_reopen_skp.rs` (the refusal cases and w-8); `kernel/tests/project_reopen.rs` (K-O4); a Grep of kernel test names;
- `frontends/shell/src-tauri/src` (Grep for `release_ended`);
- the worktree's `.git` file.

**Paths needed and not given:**
- the PLAN node name for G-ST and for the piece after it (written as `<piece>` above);
- the merge date (written as `<date>`).

**Departures from this brief:**
- I read the ADV-2026-12-06-14 draft in `state/consults/`, found through the path its approval filing names, because item 6's text is not in `state/directives`.
- The Grep of `governance/DECISIONS-PENDING*` found nothing.
- I found and read the 2026-12-06 architect's W1 read by a Grep of `state/`.
- I read kernel and `src-tauri` files beyond "the shell's code" for §1.
- I could not confirm HEAD = d8e9420c (see the top of this report).

REPORT PATH: state/drafts/2026-12-12-the-status-line-words-g-st-refreshed-architect-draft.md

No call was refused.
