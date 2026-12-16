# G-ST: the status line's words C-1, C-2, W1 and W2 (preregistration, full form)

## Header

- **Authority.**
  - PLAN node `strings-g-st-status-line-words`.
  - The human's approval of ADV-2026-12-06-14 (items 4 to 7) is in the human's message filed at `state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md`. The approved draft is filed at `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md`.
  - The human's W1 and W2 are the lines W1 and W2 of `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`.
  - The advisor's rulings under the human's delegation of 2026-11-13. None of them is the human's words.
    - ADV-2026-12-06-08 (the words of C-1 and C-2): `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-08-read-1-as-filed-the-grades-of-adv-2026-12-06-02-stand-and-the-words-for-c-1-and-c-2-are-ruled-here-for-the-pieces-form.md`.
    - ADV-2026-12-06-19 (W1 and W2 as typed; the in-place rule): `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-19-w1-after-the-architects-read-as-filed-the-humans-w1-and-w2-stand-for-a-file-opened-directly-and-a-session-opened-from-a-project-gets-a.md`.
    - ADV-2026-12-06-40 (the groups, the span checks, the twins): `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-40-the-strings-pieces-the-seven-groups-and-their-order-span-checks-before-each-form-and-the-twins-after-each-merge.md`.
    - ADV-2026-12-12-08 (the refresh, and what G-ST carries): `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-08-the-strings-pieces-the-architect-refreshes-each-draft-what-is-answered-what-g-st-carries-the-sitting-wording-node.md`.
    - ADV-2026-12-12-13 (the refreshed draft taken, its nine points answered, the form may be committed): `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-13-g-st-the-refreshed-draft-taken-its-nine-open-points-answered-the-four-strings-stand-the-form-may-be-committed.md`.
  - **Made from** two filed drafts, under ADV-2026-12-12-13:
    - the architect's refreshed draft at d8e9420c, `state/drafts/2026-12-12-the-status-line-words-g-st-refreshed-architect-draft.md`;
    - the draft it refreshes, whose section 1 is the form draft of 2026-12-06, `state/drafts/2026-12-06-the-status-line-words-c-1-c-2-w1-and-w2-full-form-architect-draft.md`.
- **Grounds.** Architecture (ADV-2026-11-18-02 item 2 (b)). The piece changes what the user is told about the state of their data.
- **Drafted by** the architect agent, on the custodian's brief. It was read at main `074666e7471c8a262f97a6c55ac445fbce37ee0e` in D:/wt/read-1206a. That is the brief's commit; the architect ran no git command to confirm it.
- **Order** (ADV-2026-12-12-13 item 12). The form goes on main. The custodian then runs the span check again at the form's commit. Then the build starts. No code is written before the form is committed and open point 1 is answered.
- **Append-only once committed.** An amendment made after any outcome has been seen says so in its first line, and names what it touches or invalidates.
- **Base.** The piece is cut from main and goes in ahead of the held pieces that change the same files (ADV-2026-12-06-14 item 6; ADV-2026-12-12-08 item 2). Each held piece takes these changes when it next merges main. Where a held piece changes one of these strings, the advisor brings that string to the human before the held piece merges (ADV-2026-12-06-14 item 6).
- **Turn.** No more than two strings pieces are in work at once, and none delays PR 370 or the retry (ADV-2026-12-12-13 item 13).

## §0. Disclosure

### 0.1 The four strings

All four are built in `frontends/shell/src/residency/residencyStatus.ts`, in `residencyStatusText` and two constants. Each Old below is verbatim from that file at the read commit. Each New is verbatim from the filed source it names. The build copies each New into the code by script from this form, byte for byte. That includes the U+2019 apostrophes in W1 and W2 and the em dash (U+2014) in C-2. No word of any New changes (ADV-2026-12-12-13 items 1 and 2).

**C-1, the within-budget sentence.** It is the last return of the case `"candidate-within-budget"`.

Old, verbatim from the source:
````text
Showing all ${status.residentFeatureCount} features in view
````
New, verbatim from ADV-2026-12-06-08 item 2, its second fence:
````text
Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.
````

**C-2, the over-budget sentence with no total.** It is the `viewportTotal === null` arm of `base` in the case `"candidate-over-budget"`.

Old, verbatim from the source:
````text
Showing ${status.residentFeatureCount} features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail.
````
New, verbatim from ADV-2026-12-06-08 item 3, its second fence:
````text
Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.
````

**W1, with no frame.** It is the constant `FIRST_LOOK_FAILED_NO_FRAME_TEXT`.

Old, verbatim from the source:
````text
The data for the map failed to load. Open the file again to retry.
````
New, verbatim from the human's line W1 in the block (iii) filing, the span after "W1: ":
````text
The map couldn’t load data from this file. Reopen the file to try again.
````

**W2, with a frame.** It is the constant `FIRST_LOOK_FAILED_TEXT`.

Old, verbatim from the source:
````text
The data for this view failed to load. Pan or zoom to retry.
````
New, verbatim from the human's line W2 in the same filing, the span after "W2: ":
````text
The map couldn’t load data for this view. Pan or zoom to try again.
````

### 0.2 The mapping

`residencyStatusText`'s case `"candidate-first-look-failed"` returns `FIRST_LOOK_FAILED_TEXT` when `status.frame` is true, and `FIRST_LOOK_FAILED_NO_FRAME_TEXT` when it is false. This piece does not change that.

### 0.3 Not changed by this piece

These are not changed (paraphrase):
- the arm with a total;
- `STALLED_SUFFIX`, `SETTLED_PARTIAL_SUFFIX`, `SETTLED_PARTIAL_FAILURE_TEXT` and `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`;
- the two relinquished texts and the baseline text;
- every type, event and transition in `residencyStatus.ts`;
- every condition under which the session sends a status.

### 0.4 The project's sentence is not in this piece

The sentence of ADV-2026-12-06-19 item 2, for a session opened from a project, is the PLAN node `strings-g-st-project-sentence-after-a-reopen`. That node comes after this piece and is not this piece's (ADV-2026-12-12-08 item 4; ADV-2026-12-12-13 items 9 and 11). It gets no form until this piece has merged. The test of ADV-2026-12-06-19 item 3 belongs to that piece. This piece declares W1's gap in that session (§2.2, S-W1).

### 0.5 The span check

The custodian's script ran the span check of ADV-2026-12-06-40 item 3 at main 232edca2. Its filed record, named by the PLAN node, is `state/consults/2026-12-06-the-strings-pieces-g-st-and-g-n1-the-span-check-by-the-custodians-script.md`. The architect did not read it. The refreshed draft reports that the span check at f2156722 found no G-ST hit in PR 368, 370, 373 or 405. The custodian runs the check again at this form's commit, before the build (ADV-2026-12-12-13 item 12).

A place holding an Old that the check finds and §2 does not name stops the build (§5, invalidator 3). The words on `release/v0.2`, including that branch's KNOWN-LIMITATIONS lines that hold the C-1 Old, belong to the twin (ADV-2026-12-06-40 item 5).

## §1. What this preregistration may and may not claim

- **May claim:**
  - The four sentences read as ruled (C-1 and C-2) and as typed by the human (W1 and W2), byte for byte, under the same conditions as before.
  - Each clause of each New was checked against the code, with the gaps of §5 declared.
  - Each mutation that puts an Old back turned its named tests red, by name, at a named commit.
  - The port suite `frontends/shell/e2e/open-fills-fit-view.mjs` read the New C-1 in the app, in the piece's own series.
- **May not claim:**
  - any change to when a sentence shows, or to any count, event or suffix;
  - an in-view count (the lead of ADV-2026-12-06-02 item 2);
  - that "Showing all features in view" is true during a drag (D-1) or under a filter (D-2);
  - that "parts of this view are not drawn" is established for a trim outside the view (D-3);
  - that the over-budget sentence is fresh through a fill (D-4);
  - anything about "Zoom in to see more detail" (D-5);
  - that W1's second clause is true in a session opened from a project (D-6);
  - anything about the clause on direction in the arm with a total (D-7);
  - that C-3 is fixed or measured (D-8);
  - that `e2e/layout.mjs` or `e2e/regression.mjs` were run by this piece (D-10);
  - anything about `release/v0.2` (D-11);
  - any performance number (docs/08);
  - any ADR change.

## §2. The change, stated before it is applied

### 2.1 The clause check at main

The refreshed draft read the code at d8e9420c. At 074666e7 the architect read again:
- `residencyStatus.ts`, whole (507 lines);
- `streaming/debounce.ts`, whole;
- in `candidateArmSession.ts`: `onViewportChanged`, the `setOverBudget` calls, the untiled sink's terminal block, the `emitResidencyStatus` call sites, `standingWithinBudgetComplete` and `untiledLookGeneration`;
- in `WorkingCanvas.tsx`: the `onViewStateChange` handler's call to `reportViewport`.

The rest rests on the refreshed draft's read. Every commit between d8e9420c and 074666e7 is a docs commit.

| string | clause | at main | place |
|---|---|---|---|
| C-1 | "Showing all features in view" | **True when sent.** It is sent only at `settled-complete`. That needs a plan, no pending viewport change, nothing tracked, no untiled stream, and a fill that is complete: not over budget, the covering set not truncated, no failed covering terminal, and every covering tile complete. Declared gaps: D-1 (a drag) and D-2 (a filter, not judged). | `emitResidencyStatus`, `settledState`, `isFillComplete` |
| C-1 | "N features loaded" | **True.** N is `totalResidentFeatures`: distinct ids after dedupe, minus evictions. | `canvas.getResidentCounts()`; `tileResidentSet.ts` |
| C-1 | "including any outside the view" | **True.** The count takes in covering-cell overhang, the first look, and tiles a pan left behind. "any" keeps the clause true when there are none. | as above |
| C-2 | "Showing N features" | **True.** It is the same N. | as above |
| C-2 | "parts of this view are not drawn" | **True at a covering tile's grain.** The flag comes from a trimmed batch (`ingestAndMaybeEstablishFrame`), or from `setOverBudget(!fits)` in `handleViewportChange`. Declared gap: D-3. | `ingestAndMaybeEstablishFrame`; `handleViewportChange` |
| C-2 | "to stay within the render budget" | **True when sent.** Declared gap: D-4. | `handleViewportChange`; SR-A3 |
| C-2 | "Zoom in to see more detail" | Not changed by the ruling. Noted, not judged (D-5). | — |
| W1 | "The map couldn’t load data from this file" | **True.** The frame-less arm needs a current, not self-cancelled, non-`Completed` first-look terminal before any plan, with `manager.gridFrame` null. So no batch with an extent was admitted, and nothing is drawn. | the untiled sink's `onTerminal` in `issueUntiledQuery` |
| W1 | "Reopen the file to try again" | **True for a file opened directly,** including one saved later: a new `open_dataset` admission starts a new session and a new first look. **Untrue in a session opened from a project** (D-6). | `App.tsx` `handleAdmitted`; `Projects::open_project` |
| W2 | "The map couldn’t load data for this view" | **True.** It needs a frame and `untiledRowsSeen === 0`, so no row of this look. | the untiled sink's `onTerminal` |
| W2 | "Pan or zoom to try again" | **True.** With a frame, `handleViewportChange` plans. `firstLookFailureStanding` then sends `candidate-fill-progress`, which clears the sentence. | `handleViewportChange`; SR-B2-apply |

### 2.2 The three declared sentences (the architect's words)

None of the three is the human's or the advisor's words. Each gate checks each clause of each of them (ADV-2026-12-12-13 item 10), as it checks the four strings.

**S-W1, W1's untrue clause in a session opened from a project** (ADV-2026-12-12-08 item 4; ADV-2026-12-12-13 items 2 and 10). Verbatim from the refreshed draft, §1, its quoted block:

> In a session opened from a project, W1's second clause, "Reopen the file to try again", is not true until the piece that shows ADV-2026-12-06-19's sentence in that session merges: opening the same project again is refused while this session holds it (`skp.project_open_elsewhere`), and opening the data file directly starts a new first look in a window that no longer holds the project. The stream-refusal piece's sentence has the same gap on main today.

- **On the form:** both sentences. The second is the statement ADV-2026-12-06-19 item 3 asks of the form, read at this form's base.
- **In W1's source comment:** the first sentence only, byte for byte. After the merge the stream-refusal piece's sentence is no longer on main, so the second sentence would not be true in the source.
- **The clause check:**
  - "refused while this session holds it": `release_ended` keeps an entry whose dataset is live. `try_lock` returns `Held`, which maps to `OpenFailure::OpenElsewhere` and then to `SkpError::project_open_elsewhere`. The case `"held"` in `kernel/tests/project_reopen_skp.rs` pins it.
  - "a window that no longer holds the project": `heldProject()` returns null once `admittedDatasetRef` no longer matches `held.dataset`.
  - "the same gap on main today": true at 074666e7, where the Old W1 says "Open the file again".

**S-C1, C-1 during a drag** (ADV-2026-12-12-13 items 2 and 3). This is new text of the architect's, given verbatim here. It goes into `residencyStatusText`'s block comment, byte for byte:

> Declared gap (ADV-2026-12-12-13 items 2 and 3): the first clause, "Showing all features in view", stays up through a drag and for the 120 ms debounce after its last camera change, over ground that change newly exposed: `onViewportChanged` only marks the change pending and restarts the debounce, and at a complete settle no stream is outstanding to send another status before the debounced plan runs. The old words had the same gap; a behaviour node is proposed for it.

- **The clause check:**
  - "through a drag": `WorkingCanvas.tsx`'s `onViewStateChange` calls `reportViewport` on every tick, drags included.
  - "120 ms debounce": `debounce` is trailing-edge, and each call restarts its timer. The session builds it with `VIEWPORT_QUERY_MIN_INTERVAL_MS` (120).
  - "only marks the change pending and restarts the debounce": `onViewportChanged` sets `pendingViewportChange` and calls `debounced.call`.
  - "no stream is outstanding": `settledState` reads `settled-complete` only with `trackedTileCount === 0` and no untiled stream. Every other `emitResidencyStatus` call site is an ingest, a terminal, a drop, a supersede or a plan.
  - "the old words had the same gap": the condition is unchanged.
- **The behaviour node** is proposed by ADV-2026-12-12-13 item 3: a standing complete sentence does not outlive a camera change that is accepted for the debounce. It is a full-form piece when it comes. It is not this piece's.

**S-C2, C-2 through a fill** (ADV-2026-12-12-13 items 2 and 4). This is new text of the architect's, given verbatim here. It goes into `residencyStatusText`'s block comment, byte for byte:

> Declared gap (ADV-2026-12-12-13 items 2 and 4): after a camera change that brings the view back within the render budget, the over-budget sentence, its clause "to stay within the render budget" among the rest, stays up through the fill that change starts: `handleViewportChange` clears the budget flag, and `emitResidencyStatus` sends nothing until that fill settles. The old words had the same gap; its behaviour goes to the node that SR-A3's comment names.

- **The clause check:**
  - "clears the budget flag": `manager.setOverBudget(!fits, …)` with `fits` true.
  - "sends nothing until that fill settles": the within-budget branch is not settled. `standingWithinBudgetComplete` is false after an over-budget dispatch, so the branch returns silent.
  - SR-A3 pins it: `expect(p.text()).toBe(OVER_BUDGET); // stands through the plan: the node's notes, not this piece` (verbatim, a sub-line span of `candidateArmSession.refusal.test.ts` at the read commit).

### 2.3 Product files

**`frontends/shell/src/residency/residencyStatus.ts`.** Every change is made in place (ADV-2026-12-06-19 item 5). The file keeps its 507 lines, and every hunk adds as many lines as it deletes. A declaration may lengthen a line but never adds one. If an edit cannot stay in place, it goes to the advisor before the commit.
- The four strings (§0.1).
- `residencyStatusText`'s block comment. Today it calls the candidate strings decisions 24(a)/(b)'s verbatim wording and quotes the C-1 and C-2 Old. It is rewritten to say four things:
  - C-1 and C-2 are now ADV-2026-12-06-08 items 2 and 3, the advisor's words, which go in by item 5 of the human's approved ADV-2026-12-06-14;
  - the arm with a total keeps the words of decisions 24(a)/(b);
  - S-C1, verbatim;
  - S-C2, verbatim.
- The Item B paragraph's "the SAME pre-existing "Showing all N" text" becomes true of the New. The class name stays.
- The doc of `candidate-fill-progress` in `ResidencyStatusEvent` quotes the C-1 Old. It changes to the New, or to the class name.
- The doc comments of both constants change. Each calls its sentence the advisor's S1 wording and carries that wording's clause check. Each becomes:
  - the human's line (block (iii)), approved by ADV-2026-12-06-14 item 4, copied by script from this form;
  - the clause check of §2.1 for its New, in short.
- W1's doc comment carries S-W1's first sentence, verbatim.
- The two "Not covered (AUTONOMY §31)" lines on the fault injector stay. The two on timing inside one request round trip are open point 1.
- The comments in the within-budget case that name the class "Showing all N" stay.

**`frontends/shell/src/residency/candidateArmSession.ts`.** One line, in place: the parenthetical `("Showing all N features in view")` in the doc of `standingWithinBudgetComplete` takes the New, or the class name (ADV-2026-12-12-13 item 5). PR 370 changes this file. If this line meets a conflict with PR 370 or the retry at any merge of main, it goes to the advisor before it is resolved (item 5).

### 2.4 Comments that stay

By ADV-2026-12-12-13 item 5, history comments and the class name stay:
- In `candidateArmSession.ts`:
  - the `hasPlanned` doc ("Before this fix …");
  - should-fix 1 in the `emitResidencyStatus` doc, with its "Showing all 40,000 features in view";
  - the Item B inline comment in `emitResidencyStatus`;
  - every "Showing all N" class name.
- In `candidateArmSession.test.ts`: the class and history comments that quote "Showing all N features in view".
- `App.lateResult.test.tsx`: the OBSERVED comment.
- `e2e/source-changed.mjs`: the observed-run comments.
- `e2e/README.md`: the "complete-in-view sentence".
- `open-fills-fit-view.mjs`: the record name "(c) .residency-status reads the complete-in-view sentence".
- `layout.mjs`: the comment over its pattern.
- Part L's "If anything deviates" paragraph in the walkthrough: "Showing all N".

### 2.5 KNOWN-LIMITATIONS item 7

This is the human's wording. It changes in place (ADV-2026-12-12-13 item 7). The quoted sentences are derived from the ruled strings.

Old, verbatim from `KNOWN-LIMITATIONS.md` at the read commit:
````text
7. **At overview zoom the view is declared partial, in words.** Within the render budget the status
   line reads *"Showing all `<N>` features in view"*; past it, *"Showing `<N>` features — the farthest
   areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*
````
New, verbatim from the refreshed draft's section 3, as ADV-2026-12-12-13 item 7 rules:
````text
7. **At overview zoom the view is declared partial, in words.** Within the render budget the status
   line reads *"Showing all features in view. `<N>` features loaded, including any outside the
   view."*; past it, *"Showing `<N>` features — parts of this view are not drawn, to stay within the
   render budget. Zoom in to see more detail."*
````
The rest of the item stays as it is.

**The note appended to the item's comment.** Verbatim from ADV-2026-12-12-13 item 7's fence:
````text
Revised <date> by <piece>: the two quoted sentences now read as ADV-2026-12-06-08 items 2 and 3 have them. They are the advisor's words, and they go in by item 5 of the human's approved message ADV-2026-12-06-14. The rest of the item is the human's wording as approved. The pins above are of the old words: history, not the current tree.
````
- `<piece>` becomes `strings-g-st-status-line-words` (item 7).
- The note goes after the comment's last word, `ADR-028`. It is joined by a full stop and one space, and ends before ` -->`.
- Nothing else in the comment changes.

**`<date>`** is the merge date (item 7). The same rule fills every `<date>` in §2.6:
- The worker writes it as `date -u +%F` in the last commit before the merge request.
- The custodian checks it against the UTC date of the merge.
- If the merge falls on another date, the worker re-dates every `<date>` place in one words-only commit before the merge.

Item 56 stays as it is. Its paraphrases stay true of the New, and its pins are at 203ceef1. No other KNOWN-LIMITATIONS line holds the old words on main.

### 2.6 The walkthrough (`frontends/shell/MANUAL-WALKTHROUGH.md`)

These are not the human's words. **The tag for a changed row** is the form the walkthrough already uses (its rows L1, L2 and L5 carry it from open-first-look-fills-fit-view). The reviewer checks it (ADV-2026-12-12-13 item 8):
````text
**[CHANGED <date> by strings-g-st-status-line-words, by reading; not sighted since.]**
````

**K2, in place.** The Expected cell begins with the tag and one space. Old spans, verbatim:
````text
*"Showing `<N>` features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*
````
````text
does "the farthest areas of this view are not drawn" read as an honest, specific account
````
New spans:
````text
*"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*
````
````text
does "parts of this view are not drawn" read as an honest, specific account
````

**K3, in place.** The Expected cell begins with the tag and one space. Old spans, verbatim: `*"Showing all `<N>` features in view"*` and `("Showing ALL N features")`. New spans: `*"Showing all features in view. `<N>` features loaded, including any outside the view."*` and `("Showing all features in view")`.

**L6, in place.** The Expected cell begins with the tag and one space.
- Old, as the row has it at the read commit: `Zoomed in: *"Showing all `<N>` features in view"* at settle`. New: `Zoomed in: *"Showing all features in view. `<N>` features loaded, including any outside the view."* at settle`.
- Its over-budget span changes as K2's first span does.

**L1, M7, M15 and M16 keep their words and take a dated note** at the end of the Expected cell, as G3 did at M8 and M10. The notes are the architect's words.
- L1:
  ````text
  **Dated <date>:** on the build after piece `strings-g-st-status-line-words` the complete sentence reads *"Showing all features in view. `<N>` features loaded, including any outside the view."*; the sighted history above keeps the old words.
  ````
- M7:
  ````text
  **Dated <date>:** the sentences quoted above are those of the builds before piece `strings-g-st-status-line-words`. On the build after it, the within-budget sentence reads *"Showing all features in view. `<N>` features loaded, including any outside the view."* and the over-budget sentence with no total reads *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*; the sentence with a total is unchanged.
  ````
- M15 and M16, the same note for each:
  ````text
  **Dated <date>:** the sentences quoted above are those of the builds before piece `strings-g-st-status-line-words`. On the build after it, the within-budget sentence reads *"Showing all features in view. `<N>` features loaded, including any outside the view."*
  ````

The Part K result log is history and stays. No row quotes W1 or W2.

### 2.7 The suites (by ADV-2026-12-06-14 item 6)

Each of the three suites holds an anchored pattern of the C-1 Old. Each changes to the New, and the three stay byte-identical to each other:
- the regex literals in `layout.mjs` and `regression.mjs` are byte-identical;
- the `.source` of the pattern that `open-fills-fit-view.mjs` builds equals them.

The New pattern below is derived from the ruled C-1. It is not a quotation:
````text
/^Showing all features in view\. \d+ features loaded, including any outside the view\.$/
````
- `frontends/shell/e2e/open-fills-fit-view.mjs`: `WITHIN_BUDGET_TEMPLATE` takes the New with `${n}`. `WITHIN_BUDGET_PATTERN` is still built from it; its escaping already covers the full stops. The comment above the template quotes the Old and changes.
- `frontends/shell/e2e/layout.mjs`: `WITHIN_BUDGET_PATTERN`, used in the FILL check (invalidator I3 there).
- `frontends/shell/e2e/regression.mjs`: `FIND_WITHIN_BUDGET_PATTERN`. Its doc comment quotes the Old and changes.

### 2.8 Not changed

- `QUICKSTART.md` §3. It is the v0.1.0 quickstart and true of that build.
- ADR-028 and ADR-033.
- The spikes.
- `site/`.
- `frontends/shell/RESIDENCY-DEBT-1B.md`.
- KNOWN-LIMITATIONS item 56.
- The Table's "[P6 placeholder] Showing all …" lines.
- `candidateArmSession.mintWindow.test.ts`, whose `COMPLETE_TEXT` is taken from `residencyStatusText`.

## §3. Fixtures

None new. The unit tests keep their shapes. `open-fills-fit-view.mjs` uses its existing fixture, unchanged.

## §4. Tests and mutations

### 4.1 Tests that change (names at main)

Where a test's name states the Old words, or says "byte-identical to the pre-existing" wording, the build renames it. The new names are the worker's words, given in the PR body by description.

| file | test or symbol at main | compares | change |
|---|---|---|---|
| `src/residency/residencyStatus.test.ts` | `candidate, within budget: 'Showing all {N} features in view'` | C-1 (N=42) | New; renamed |
| same | `candidate, over budget, NO honest total known (the ordinary case -- viewportTotal: null): the degraded wording, never a guessed figure` | C-2 (N=900) | New |
| same | `candidate-over-budget, NOT stalled: byte-identical to the pre-existing wording -- the ordinary over-budget sentence is unamended` | C-2 | New; renamed |
| same | `candidate-over-budget, stalled: the ordinary sentence PLUS a named freeze, never a duration` | C-2 + paused suffix | New + suffix |
| same | `candidate-over-budget, settled: 'partial': the ordinary sentence PLUS the fill's own quiescence, never a completeness/total claim` | C-2 + settled suffix | New + suffix |
| same | `candidate-within-budget, settled: 'complete': byte-identical to the pre-existing 'Showing all N' wording -- no new string needed for this classification` | C-1 (N=42) | New; renamed |
| same | `if both stalled and settled: 'partial' were present on the same event, stalled's own suffix wins (an event this codebase's own wiring never actually constructs)` | C-2 + paused suffix | New + suffix |
| same | RS-F1, `reduces to its status; reads W1 without a frame and W2 with one; query-issued and candidate-fill-progress each clear it`, with its local `W1` and `W2` and the comment above the describe | W1, W2 | New |
| `src/residency/candidateArmSession.refusal.test.ts` | the consts `W1`, `W2` and `OVER_BUDGET`, with their two doc comments | W1, W2, C-2 | New |
| same | `SR-A4: after a settled view, a pan to one tile refused twice: the same`; `SR-A-apply-success: the tile completes during the look, which then completes: the settled sentence, and the scan ends` | C-1 literal (N=3) | New |
| same | `SR-A3: after a stale over-budget sentence from the first look: the partial sentence replaces it and the scan ends`; `SR-C: control: 0:2 refused twice before the budget fills; the view settles over budget, and the bar does not name the refusal`; `SR-C2: the over-budget batch before 0:2's refusal: the tile is dropped, not queued, and the view settles` | C-2, through `OVER_BUDGET` | through the const |
| same | `SR-B2-open (%s): at open, before any batch: W1, the scan ends, and a pan asks for nothing and leaves W1`; `SR-B2-apply: an Apply's first look fails before any batch: W2; a pan's fill starts by clearing it` | W1, W2 | through the consts |
| `src/residency/candidateArmSession.test.ts` | `U-FL3: when every covering stream of that plan completes, the status settles complete-in-view and residencyStatusText renders that sentence` | C-1 template | New with `${FEATURES}` |
| `src/App.streamFailure.test.tsx` | the const `W1` and its doc; `APP-SR1: at open, the first look's stream fails before any batch: the status bar reads W1, and no Cancel or scan line shows` | W1 | New |

**Unchanged and still green:**
- `no duration/rate/ETA word or figure in any candidate-arm string`;
- the tests that assert another sentence does not contain "showing all";
- the arm with a total;
- `candidateArmSession.mintWindow.test.ts`.

The comment above the first describe of `residencyStatus.test.ts` says the strings are "shipped here unamended". It changes.

### 4.2 Mutations: one per New, each putting the Old back

The worker reads red this way (Round 25, item 2):
1. apply the mutation at the head;
2. run the named tests;
3. record each failure by test name, at an assertion, with the head's commit id;
4. revert.

No record calls a `verify-mutation` run an observation of a mutation. A renamed test is named by its main name plus "renamed by the build", and the PR body gives its new name.

| id | mutation | tests that must fail |
|---|---|---|
| M-SL1 | `residencyStatusText`'s within-budget return goes back to the C-1 Old | `candidate, within budget: 'Showing all {N} features in view'` (renamed by the build); `candidate-within-budget, settled: 'complete': byte-identical to the pre-existing 'Showing all N' wording -- no new string needed for this classification` (renamed by the build); U-FL3; SR-A4; SR-A-apply-success |
| M-SL2 | the no-total over-budget `base` goes back to the C-2 Old | `candidate, over budget, NO honest total known (the ordinary case -- viewportTotal: null): the degraded wording, never a guessed figure`; the two Item A over-budget tests above (one renamed by the build); the Item B `settled: 'partial'` test above; the "if both stalled and settled" test above; SR-A3; SR-C; SR-C2 |
| M-SL3 | `FIRST_LOOK_FAILED_NO_FRAME_TEXT` goes back to its Old | APP-SR1 (the real App seam); RS-F1; SR-B2-open (both cases) |
| M-SL4 | `FIRST_LOOK_FAILED_TEXT` goes back to its Old | SR-B2-apply; RS-F1 |

### 4.3 Seams and the port

- **`residencyStatusText` to the status bar through the real `App`:** APP-SR1 (W1).
- **The session's real emission to the text:**
  - U-FL3, SR-A4 and SR-A-apply-success (C-1);
  - SR-A3, SR-C and SR-C2 (C-2);
  - SR-B2-open (W1) and SR-B2-apply (W2).
- **At the port:** `frontends/shell/e2e/open-fills-fit-view.mjs`, record (c), reads the New C-1 in the app. It runs in the piece's own series, in its own port turn, under the machine rules of the brief.

## §5. Predictions · declared unchanged · invalidators · falsification · declared gaps

**Predicted:**
- every test in §4.1 is green at the head;
- each M-SL mutation turns each of its named tests red at an assertion;
- `open-fills-fit-view.mjs` is green in the piece's series, its record (c) reading the New C-1;
- the shell's `npm run verify` and CI's shell run are green.

**Declared unchanged:**
- every condition under which a sentence is sent;
- the events, types and suffixes;
- the arm with a total;
- every other sentence the app shows;
- every ADR;
- `QUICKSTART.md`.

**Invalidators** (each stops the build):
1. An edit to `residencyStatus.ts` that cannot stay in place. It goes to the advisor before the commit (ADV-2026-12-06-19 item 5).
2. A gate that finds a clause of a New untrue. The words go back before a commit: C-1 and C-2 to the advisor (ADV-2026-12-06-08 item 5); W1 and W2 to the advisor, who brings them to the human (ADV-2026-12-12-08 item 3).
3. The span check at the form's commit finds a place holding an Old that §2 does not name. That place is added by an amendment (class 9) before any code of it.
4. The `candidateArmSession.ts` line of §2.3 meets a conflict with PR 370 or the retry at a merge of main. It goes to the advisor before it is resolved (ADV-2026-12-12-13 item 5).

**Falsification:**
- after the build, `residencyStatusText` returns an Old sentence for any status;
- any New in the code differs by a byte from its source;
- a mutation of §4.2 leaves a named test green.

**Declared gaps:**
- **D-1.** C-1's first clause during a drag and the 120 ms debounce after it: S-C1, in the source and here. A behaviour node is proposed (ADV-2026-12-12-13 item 3).
- **D-2.** C-1 under a filter. "all features" then means those that pass the filter. The clause stands as worded. Noted, not judged (item 3).
- **D-3.** C-2's "parts of this view are not drawn" for a trim that falls only outside the view: a trimmed first-look batch (`INITIAL_TILE_KEY`), or overhang rows. Declared as not established, beside C-3. It joins C-3's proposed node (ADV-2026-12-06-02 item 4; ADV-2026-12-12-13 item 4).
- **D-4.** C-2 standing through a fill once the view is back within budget: S-C2, in the source and here. Its behaviour goes to the node SR-A3's comment names (item 4). KNOWN-LIMITATIONS item 56's comment names it as not covered.
- **D-5.** "Zoom in to see more detail" at a tile level fixed for the session. Noted, not judged (item 4).
- **D-6.** W1's second clause in a session opened from a project: S-W1. It stays until `strings-g-st-project-sentence-after-a-reopen` merges.
- **D-7.** The arm with a total is unreachable: its only producer, `emitResidencyStatus`, sends `viewportTotal: null`. It keeps its words. Its clause on direction is not judged (ADV-2026-12-06-08 item 3).
- **D-8.** C-3 is declared as ADV-2026-12-06-08 item 5 has it. By read 1, there is a case in which the over-budget sentence can show while the distinct data would fit. It is not established; it is a lead (ADV-2026-12-06-02 item 4).
- **D-9.** The count of one reads "1 features loaded". It stays as ruled (ADV-2026-12-12-13 item 6).
- **D-10.** `layout.mjs` and `regression.mjs` change their pattern and are not run in this piece's series. The gates check their pattern against `open-fills-fit-view.mjs`'s, which is run.
- **D-11.** `release/v0.2` keeps the Old until the twin, a node of its own made after this piece merges on main (ADV-2026-12-06-40 item 5).

## §6. Instruments

Assertions only: string equality in the unit tests, and the anchored pattern at the port. Nothing is measured, and nothing goes against docs/08. No accessor is added.

## §7. Declared values and ceilings

- **Ceiling:** at most 320 changed lines over at most 11 files, the form excepted (ADV-2026-12-12-13 item 12). An overrun is class 8, and this line is never edited to match.
- **Counted as** insertions plus deletions against the merge base, by `git diff --numstat $(git merge-base origin/main HEAD) HEAD`, read at a named commit. The form and the records the custodian commits (`governance/PLAN.yaml`, `governance/CUSTODIAN-QUEUE.*`, `site/**`, `state/**`) are left out.
- **The 11 files:**
  1. `frontends/shell/src/residency/residencyStatus.ts`
  2. `frontends/shell/src/residency/candidateArmSession.ts`
  3. `frontends/shell/src/residency/residencyStatus.test.ts`
  4. `frontends/shell/src/residency/candidateArmSession.refusal.test.ts`
  5. `frontends/shell/src/residency/candidateArmSession.test.ts`
  6. `frontends/shell/src/App.streamFailure.test.tsx`
  7. `frontends/shell/e2e/open-fills-fit-view.mjs`
  8. `frontends/shell/e2e/layout.mjs`
  9. `frontends/shell/e2e/regression.mjs`
  10. `frontends/shell/MANUAL-WALKTHROUGH.md`
  11. `KNOWN-LIMITATIONS.md`
- **The in-place rule** for `residencyStatus.ts` (ADV-2026-12-06-19 item 5):
  - 507 lines at the read commit and at the head;
  - in `git diff -U0` against the merge base, every hunk's deleted count equals its added count.
- **The estimate** (insertions plus deletions, from the refreshed draft):

| file | lines |
|---|---|
| `residencyStatus.ts` | ~60 |
| `residencyStatus.test.ts` | ~26 |
| `candidateArmSession.refusal.test.ts` | ~14 |
| `candidateArmSession.test.ts` | ~6 |
| `App.streamFailure.test.tsx` | ~6 |
| `candidateArmSession.ts` | ~2 |
| `open-fills-fit-view.mjs` | ~6 |
| `layout.mjs` | ~4 |
| `regression.mjs` | ~8 |
| `MANUAL-WALKTHROUGH.md` | ~16 |
| `KNOWN-LIMITATIONS.md` | ~8 |
| **total** | **~156** |

## §8. Block-on-sight

1. Code committed before this form is on main, the span check has run again at its commit, and open point 1 is answered.
2. Any path outside §7's 11 files, other than the form and the custodian's records.
3. Any change to a condition, event, count, type or suffix, or any line of `candidateArmSession.ts` other than §2.3's one.
4. Any byte of a New that differs from its source, including U+2019 in W1 and W2 and the em dash and its spaces in C-2.
5. The arm with a total changed.
6. A hunk in `residencyStatus.ts` whose added and deleted counts differ, or a line count other than 507.
7. S-W1's first sentence, S-C1 or S-C2 in the source differing from §2.2 by a byte.
8. The three suite patterns not byte-identical to each other, as §2.7 defines it.
9. A walkthrough tag in a form other than §2.6's, or a changed word in L1, M7, M15 or M16 above the dated note.
10. KNOWN-LIMITATIONS item 7 changed beyond §2.5's Old and New and the note.
11. A record that calls a `verify-mutation` run an observation of a mutation.
12. The project's sentence, or any code of it, in this piece.

## §9. Gates

- **Architect and reviewer, both full** (ADV-2026-12-06-08 item 5; ADV-2026-12-06-19 item 3; ADV-2026-12-12-13 item 12).
  - Each gate checks each clause of the four New strings against the code that lands, and says so in so many words. If a clause is untrue, the words go back to their author before a commit (§5, invalidator 2).
  - Each gate checks each clause of S-W1, S-C1 and S-C2 the same way (ADV-2026-12-12-13 item 10).
  - Each gate checks the in-place rule for `residencyStatus.ts` (§7).
  - The reviewer checks the walkthrough tag's form (ADV-2026-12-12-13 item 8).
- **Posture.** Each gate report states in so many words:
  - (a) **docs/09:** no change to its text, and nothing it governs changes;
  - (b) **ADR-019 and ADR-020:** nothing changes. There is no SKP command, admission ticket, data-plane listener, origin or CSP change;
  - (c) **the page's calls:** no Tauri command, capability or binding call is added, removed or changed. The diff holds strings, tests, suite patterns, comments and documents only.
- **Checks:**
  - the shell's `npm ci` and `npm run verify`;
  - CI's shell run;
  - the four mutations of §4.2;
  - `open-fills-fit-view.mjs` at the port, in the piece's own series.
- **Span check:** run again by the custodian at this form's commit, before the build (ADV-2026-12-12-13 item 12).
- **After the merge on main:** the twin against `release/v0.2` is a node of its own, with its own form of the same class and gates reading the range from `release/v0.2` (ADV-2026-12-06-40 item 5).
- **The project's sentence** is the node `strings-g-st-project-sentence-after-a-reopen`, after this piece, and not this piece's (ADV-2026-12-12-13 item 11). Its form says, for each way an open is admitted at its base, whether W1's second clause is true there (item 9).

## §10. Amendments

(Opens empty.)

## Open points

1. **The timing lines in the doc comments of W1 and W2.**
   - **The finding.** At main, the doc comments of `FIRST_LOOK_FAILED_NO_FRAME_TEXT` and `FIRST_LOOK_FAILED_TEXT` each carry a "Not covered (AUTONOMY §31)" line on timing inside one request round trip. Each says that an earlier first look that fails after a reissue, but before the new look's ticket is minted, is read as current. `candidateArmSession.ts` now says the opposite, and its code bears it out:
     - the untiled sink's `wasCurrent` also compares the look's `lookGeneration` with `untiledLookGeneration`;
     - `reissueUnrestricted` raises `untiledLookGeneration` before any await;
     - the comment over the terminal block says such a terminal emits no status;
     - `candidateArmSession.mintWindow.test.ts` covers that window.
   - **Why it is open.** This piece rewrites both doc comments in place (§2.3), and no ruling covers these lines.
   - **The choice:**
     - (a) In place, W1's line becomes S-W1's first sentence, and W2's becomes a line that names the generation check. The gates check both lines.
     - (b) Both lines stay as they are and go to the docs lane as a lead.
   - **Recommendation:** (a). It adds no line and holds the in-place rule, and a comment the piece rewrites should be true at the head.
   - **Places:** the two constants' doc comments in `residencyStatus.ts`; the untiled sink's terminal block and `reissueUnrestricted` in `candidateArmSession.ts`.

## Amendment 1 — 2026-12-12 — the custodian's, in the form's own commit, under ADV-2026-12-12-14: open point 1 answered (a); S-W1's place; S-C1 and S-C2; the ceiling's exceptions; the date

Written in the commit that puts this form on main, before any code and before any outcome. The ruling is `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-14-g-st-the-form-committed-as-written-with-amendment-1-the-open-point-a-three-readings-taken-the-date-ruled-anew.md`, items 1 to 5; its item 7 orders this amendment. The words below are the custodian's on the ruling's substance, not the advisor's and not the human's. The advisor did not read the form's draft and rules none of its wording. The form above is the architect's, byte for byte as its report gave it; the report is filed at `state/drafts/2026-12-12-g-st-the-status-line-words-form-architect-draft.md`. The worktree the architect read, D:/wt/read-1206a, was at `074666e7471c8a262f97a6c55ac445fbce37ee0e` when this commit was made, by the custodian's script (`git rev-parse HEAD`); the custodian moved it there before the dispatch, and the form names it as the read commit.

1. **Open point 1: (a)** (the ruling's item 1).
   - Both "Not covered (AUTONOMY §31)" lines on timing inside one request round trip are stale. They are the lines in the doc comments of `FIRST_LOOK_FAILED_NO_FRAME_TEXT` and `FIRST_LOOK_FAILED_TEXT`.
   - Each is rewritten in place, as the open point's (a) has it. W1's line becomes S-W1's first sentence (§2.2), and W2's line names the session's generation check.
   - Both gates check each clause of both new lines against the code.
   - `residencyStatus.ts` keeps its 507 lines.
   - A file outside §7's eleven that still holds the stale sentence is a lead for the docs lane, not this piece's.
   - Open point 1 is answered.
2. **S-W1** (item 2). §2.2 stands.
   - Only S-W1's first sentence goes into W1's source comment.
   - Both sentences stay on the form. The second speaks of main at `074666e7471c8a262f97a6c55ac445fbce37ee0e`.
3. **S-C1 and S-C2** (item 3). §2.2 stands.
   - They are the architect's words, each with its clause check, and both gates check each clause.
   - A clause a gate finds untrue goes to the advisor before a commit, and so do words on which the gates differ.
4. **The ceiling** (item 4). §7's count stands: it leaves out the form and the records the custodian commits to main.
5. **`<date>`** (item 5). This replaces "`<date>` is the merge date" of ADV-2026-12-12-13 item 7.
   - Every `<date>` place takes the UTC date on which the worker writes it, by `date -u +%F`. That covers KNOWN-LIMITATIONS item 7's note and every place in §2.6's walkthrough rows.
   - The worker writes it in the piece's last commit before the merge request. It is the day the words were revised.
   - It is not written again if the merge falls on a later day, and no commit follows the merge request for it.
   - §2.5's lines on the custodian checking the date against the merge, and on the worker dating it again, do not apply.
6. **The L6 line's lead** (ADV-2026-12-12-15, `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-15-g-st-the-forms-l6-line-one-change-of-lead-by-script-in-the-forms-commit.md`). In §2.6, the lead of the L6 bullet changes from "- Old, verbatim: " to "- Old, as the row has it at the read commit: ". The custodian's script makes the change in this commit, and the rest of the line is the architect's, byte for byte.
   - **Why:** the commit gate's quotes check failed on the line's New span. The word that led the line put the span under the check, and the New cannot be in the tree before the build puts it there.
   - **The Old is still checked.** The custodian's script counted L6's Old span, from "Zoomed in:" to "at settle", 1 time in `frontends/shell/MANUAL-WALKTHROUGH.md` at the read commit. The reviewer checks it byte for byte at the build.
   - The filed draft keeps the architect's text as received.

## Amendment 2 — 2026-12-12 — the custodian's closing amendment: PR 406 at 6046716c, for the merge request

*References and figures only, the custodian's (ADV-2026-11-18-02 item 2 (b)). Nothing above is edited. Each figure below was taken by the custodian's script from git, gh or the filed record it names, on 2026-12-12.*

1. **The final head** is 6046716c3f314d7b57c86552548af1d21ec41e54, three commits over the merge base 4ce2f3462992ca56ce3f44141eb2483444076cdd: the tests at 94df061e2e4dfdfa3a455b25a1d6597437b2db20, red first; the build at 0d6e07c46206bf552c502fbd3ced77e9657e2a45; line 448 at 6046716c3f314d7b57c86552548af1d21ec41e54.
   - **The gates,** both full, at 0d6e07c4: the architect's, PASS WITH NOTES, the gate log's 1097th row (`state/consults/gates/2026-12-12-strings-g-st-status-line-words-build-architect.md`, sha256 a23c0ccb9172c5a61dcf18d23055fc3727ed79e2f9623179df128083908ee053); the reviewer's, PASS WITH NOTES, the 1098th row (`state/consults/gates/2026-12-12-strings-g-st-status-line-words-build-reviewer.md`, sha256 b71868280bbfd5482e8f5855cb3c593a87cb18007fd522bb68fe897c9de83268).
   - **The build worker's report** is `state/consults/gates/2026-12-12-strings-g-st-status-line-words-build-worker-report.md`. Its first line gives the mutations as predicted, 4 of 4, and `npm run verify` at exit 0; the reviewer read the four mutations in the worker's logs (row 1098, section 7).
2. **Line 448** (ADV-2026-12-12-17 items 1 to 3, `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-17-g-st-the-comment-line-448-the-reviewers-line-one-worker-commit-no-narrow-read-for-it.md`). The commit 6046716c changes `frontends/shell/src/residency/residencyStatus.ts` alone, 1 insertion and 1 deletion by numstat over 0d6e07c4, and its added line equals the line of the ruling's item 1 byte for byte. The worker's report is `state/consults/gates/2026-12-12-strings-g-st-status-line-words-line-448-worker-report.md`. The file stays at 507 lines. By the ruling's items 2 and 3, no re-gate and no narrow read.
3. **The two records of ADV-2026-12-12-17 item 4.**
   - **The architect's F2** (row 1097, section 7): the node that SR-A3's comment names, `shell-tiled-arm-stream-refusal-shown-to-the-user`, exists and is done, so S-C2's last clause is true.
   - **The reviewer's finding 2** (row 1098, section 12): the build worker's report writes the sha256 of `residencyStatus.ts` before the mutations with 63 digits. The full value is b3b7a0c6d2eb1b3ab6763c6011e05fa07147fbe193cae9cd148f618329b43de6; the custodian recomputed it from the blob at 0d6e07c4.
4. **The series** (ADV-2026-12-12-17 item 5; §9): `state/consults/gates/2026-12-12-strings-g-st-status-line-words-e2e-series-at-6046716c-tester-report.md`, sha256 dc26c3c59ed1343345230dde069cb6caa02a57a6e456e9a6267c35541ce75602. Open-fills-fit-view ran 4 of 4 PASS at 6046716c on the measure exe 1f40f17fefbdf709d3d0b0b377fdd6da9795ea1148e416c2d0149d96621573c4, built from the held tree.
5. **§7 at the final head,** by `git diff --numstat 4ce2f346 6046716c`: 11 files, the eleven of §7 and no other; 63 insertions and 62 deletions, 125 lines, under the ceiling of 320. By file: `residencyStatus.ts` 40, `candidateArmSession.ts` 2, `residencyStatus.test.ts` 30, `candidateArmSession.refusal.test.ts` 14, `candidateArmSession.test.ts` 2, `App.streamFailure.test.tsx` 4, `open-fills-fit-view.mjs` 4, `layout.mjs` 2, `regression.mjs` 6, `MANUAL-WALKTHROUGH.md` 14, `KNOWN-LIMITATIONS.md` 7.
   - **The in-place rule:** `residencyStatus.ts` has 507 lines at the final head, and each of its 10 hunks in `git diff -U0` against the merge base deletes as many lines as it adds.
6. **The date** (Amendment 1 item 5). The dated places of KNOWN-LIMITATIONS item 7 and of §2.6's rows were written at 0d6e07c4, committed at 2026-12-12T11:08:41Z. 6046716c, committed at 2026-12-12T11:45:04Z, holds the one line of item 2 and nothing else, by ADV-2026-12-12-17 item 2. Both are on 2026-12-12 by UTC.
7. **The strings table** (ADV-2026-12-06-40 item 4, `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-40-the-strings-pieces-the-seven-groups-and-their-order-span-checks-before-each-form-and-the-twins-after-each-merge.md`): `state/consults/gates/2026-12-12-strings-g-st-status-line-words-strings-table-for-pr-406-worker-report.md`, sha256 17c6868e935a0428e9843f822fc919a921c1ff9f574746d699d4dd3a0b9bcd36. W changes 41 places, all in the four strings of G-ST: 32 equal the form's New, 0 differ, and 9 are comment lines or test names for which the form states no New. One other user-facing line changes: KNOWN-LIMITATIONS item 7's note, an HTML comment. Main changed none of the places after the merge base.
8. **CI at the final head,** read by gh before this amendment: every run completed with success: pull_request DCO sign-off 48970296189; pull_request Exposure scan 48970295934; pull_request Ported notices 48970296080; pull_request Product CI — shell 48970296052; push Ported notices 48970288894; push Product CI — shell 48970289194.
9. **The posture.** The architect's section 6 (row 1097) and the reviewer's section 11 (row 1098), at 0d6e07c4, each give §9's three sentences. They carry to the final head, whose difference from 0d6e07c4 is the one comment line of item 2.
10. **The twin** against `release/v0.2` (§9) is a node of its own after the merge, and it carries the line of ADV-2026-12-12-17 item 1 from its start (that ruling's item 6).
11. **Next:** the merge request to the advisor at the final head, with the strings as main has them and as the branch has them (ADV-2026-12-06-40 item 4). The pull request's body lists 6046716c (ADV-2026-12-12-17 item 2). After the merge: the node done with `{pr: 406}`; the twin's node; the worktree and its build folder removed (ADV-2026-11-14-11). The project's sentence is the node `strings-g-st-project-sentence-after-a-reopen`.

## Amendment 3 — 2026-12-12 — the custodian's, references only: the main-in (ADV-2026-12-12-25) and row M16's two references, a departure from §8 item 9 written after the result was seen (ADV-2026-12-12-27)

*References only (ADV-2026-12-12-25 item 6). Nothing above is edited.*

1. **The main-in.** 6906da9ce58b9f3174d026f9dd634bc4ebde64d6 merges this branch at 6046716c with main at 597d0a32 by git alone (merge base 4ce2f346), by one worker (`state/consults/gates/2026-12-12-strings-g-st-status-line-words-main-in-worker-report.md`; `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-25-g-st-takes-main-in-first-the-scripts-four-checks-the-narrow-read-the-suite-not-again-the-shared-paths-check-before-every-merge-request.md`, item 2). Main had changed three of the piece's paths since its merge base: KNOWN-LIMITATIONS.md, `frontends/shell/MANUAL-WALKTHROUGH.md` and `frontends/shell/src/residency/candidateArmSession.ts`.
2. **The script's four checks** (`state/consults/gates/2026-12-12-strings-g-st-status-line-words-merged-head-checks-by-the-custodians-script.md`): at 6906da9c, output sha256 a9aa557149beec5dc40e4745815ed3810f314b30230b0d016fa72256bca07074; at 1ad8caef, sha256 1117a13c2e8691e7e22284c49da183911ea779b90882f160ea6361ea507a70c4. All four hold at both. By item 5 of that ruling the series at 6046716c carries to the new head, and the suite was not run again.
3. **Written after the result was seen: a departure from §8 item 9** (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-27-g-st-row-m16s-two-references-by-one-worker-a-departure-from-section-8-item-9-recorded-the-cite-check-before-build-gates.md`, items 1 and 2). At 6906da9c, the governance job's cite check (run 49011240351) refused two references in row M16. Each named the POLISH-87-88-89 form by its path before the move at a8ae51d9: one by its path under the shell's folder, the other by its bare file name. 1ad8caefc002e5780fcece5d46af5e86a2da74c0 (`state/consults/gates/2026-12-12-strings-g-st-status-line-words-m16-references-worker-report.md`), one worker commit, gives each the path `governance/forms/frontends/POLISH-87-88-89-PREREGISTRATION.md`, keeping line 63 for the first and line 24 for the second. The two lines hash equal before the move and at 1ad8caef. ADV-2026-12-12-27 rules the change in; §8 item 9 otherwise stands.
4. **The narrow read** (`state/consults/gates/2026-12-12-strings-g-st-status-line-words-main-in-narrow-read-reviewer.md`): gate-log row 1100, PASS WITH NOTES at 1ad8caef, with the departure accepted. Its finding 1 is this amendment. Its posture: docs/09, ADR-019 and ADR-020, and the page's calls each change nothing.
5. **CI at 1ad8caef, all success:** Governance CI — plan, queue, site 49013622141; Ported notices 49013468757; Exposure scan 49013468795; DCO sign-off 49013468738; Product CI — shell 49013468809; Ported notices 49013463732; Product CI — shell 49013463767. The governance job was started by hand (workflow_dispatch), since its path filter does not take this branch. At 6906da9c: Rust fmt 49011240305; Product CI — Rust workspace 49011240358.
6. **Next:** the merge request at 1ad8caef.

## Amendment 4 — 2026-12-16 — the custodian's, words only and with no gate, under ADV-2026-12-16-03 item 8: the line ADV-2026-12-06-18 item 5 asked for, declared late

*Appended with the custodian's records, as item 8 of the ruling has it (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-03-the-covering-form-back-one-round-keep-for-the-map-the-exports-keep-todays-clause-the-g-st-line-declared-late.md`). It changes no line above. The paragraph below is the advisor's text, byte-copied from the ruling's fenced block.*

Declared late, under ADV-2026-12-16-03 item 8: the first clause of C-1, "Showing all features in view", is not covered over a view from which a damaged covering value has left rows out. ADV-2026-12-06-18 item 5 asked for this line when the form was written; it was not written then. The fault is the node covering-value-fault-rows-left-out-of-a-query-with-an-area.

## Amendment 5 — 2026-12-16 — the custodian's, words only and with no gate, under ADV-2026-12-16-24 item 3: D-8's words

*Appended with the custodian's records, as item 3 of the ruling has it (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-24-c3-seam-form-the-six-defaults-and-d8s-words-taken.md`). It changes no line above. The paragraph below is the architect's words as the ruling takes them, byte-copied by script from the ruling's fenced block (413 bytes without a final newline, sha256 `a34ea778cffb769fa1c00c473fc84a46526c3636e69361bfdf774cfed57715a2`). It stands in place of D-8 as §5 of this form gives it.*

D-8. C-3 is declared as ADV-2026-12-06-08 item 5 has it and graded S2 by reading in ADV-2026-12-16-16 items 1 and 2: the budget check counts a tile batch before the rows the map already holds are dropped, so the over-budget sentence can show while the distinct data would fit. It is a fault by reading, not yet observed; its seam test is in the node `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`.
