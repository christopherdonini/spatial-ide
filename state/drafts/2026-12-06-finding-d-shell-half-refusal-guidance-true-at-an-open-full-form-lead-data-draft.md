*Lead-data's draft of the full preregistration form for the PLAN node `finding-d-shell-half-refusal-guidance-true-at-an-open` (ADV-2026-12-06-35 item 8, `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-35-no-second-start-in-the-sitting-folder-its-start-void-finding-d-the-three-ways-the-shell-half-its-own-node.md`), read only. It is a draft: not a form, not in force, not under governance/forms. The advisor rules its open points, and the form is committed only after that. By its report it read main in the detached checkout D:/wt/read-1206h at `6baa20330dc45459eceec047e955860ea9285517` and the custodian's list of the open pull requests' shell source files in D:/wt-data/fd-shell-1206. Filed by the custodian from the agent's final message, received before 2026-12-06T10:04:28Z (date -u, the hold note), with the harness's two-space indent removed (31014 bytes, sha256 4961ae43e0421624e0e4fdba98ca7c63942dac392af84c891311a1c78ebdf13b); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T09:56:19.937Z to 2026-12-06T10:03:00.826Z, the model claude-opus-5-5 only (71 records); tool_use items Grep 44, Read 46, Glob 2, SubagentHandback 1 as the script counts them over the records; the script lists no entry against the main checkout. No call refused. Its statement that ADV-2026-12-06-37 is not on main was true of the checkout it read; that draft is on main from the commit before this one (`state/consults/2026-12-06-advisor-draft-adv-2026-12-06-37-for-the-humans-approval-whether-rule-4-of-the-watcher-brief-is-narrowed-so-the-open-is-tried-once-more-not-the-humans-words.md`). Its OP-4, the first held branch, goes to the advisor with the open pull requests it names, as ADV-2026-12-06-38 asks, and its other open points go with it.*

---

FINDING D SHELL HALF, FULL FORM DRAFT. The rule withholds the guidance of two codes, engine.source_changed and engine.source_coverage_lost, at every open of a file or a project, in AdmissionPanel and in the Console's open rows. It is keyed on the code and the open's kind only, and holds under C, A, D and "keep". 5 files. The base branch is open for the advisor: by PR number it is cut/relink-after-refusal (#363). ADV-2026-12-06-37 is not on main.

---

# Preregistration: at an open, the refusal shows no guidance line that is untrue of it (`finding-d-shell-half-refusal-guidance-true-at-an-open`)

## Header

- **Title.** At an open of a file or a project, the refusal shows no guidance line that is untrue of it. Finding D's shell half.
- **Authority.** These are the advisor's rulings under the delegation of 2026-11-13, not the human's words. They are cited by id and item and not reproduced.
  - ADV-2026-12-06-35 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-35-no-second-start-in-the-sitting-folder-its-start-void-finding-d-the-three-ways-the-shell-half-its-own-node.md`):
    - item 8: the node, the full form, both gates, lead-data drafts by reading only, and built on the first held branch that changes one of its files;
    - item 5: the three ways;
    - item 7: the choice between them is the human's.
  - ADV-2026-12-06-09 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`), item 2, second bullet: the shell half is needed in every case.
  - The architect's consult `state/consults/2026-12-06-finding-d-the-three-ways-read-again-with-the-labs-leads-architect.md`, §1 (the way D) and §5. Its claims are the architect's. §0 says which of them this form rests on and checks them against the code.
- **Drafted by** lead-data, reading only, on the custodian's brief. It reads main at `D:/wt/read-1206h`, a detached checkout at or after the commit that files ADV-2026-12-06-36; the custodian names the commit when filing. References are by path, symbol and section. None carries a line.
- **Committed before any code.** Nothing is built before both form gates close.
- **Append-only once committed.** An amendment written after any outcome has been seen says so in its first line, and states what work it touches or invalidates.
- **ADV-2026-12-06-37 is not on main.** A Glob of `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-37-*` in MAIN finds no file. This form names no way, and §2e checks each clause against C, A, D and against the human keeping rule 4 as written.

## §0. Disclosure

1. **What the form rests on, checked against MAIN:**
   - **The guidance and its one dispatcher.**
     - `RefusalBlock` (`frontends/shell/src/admission/RefusalBlock.tsx`) computes its guidance in one line, verbatim:
       ```
       const guidance = reopen && ASSERTION_GUIDANCE_CODES.has(refusal.code) ? null : refusalGuidance(refusal.code);
       ```
     - `ASSERTION_GUIDANCE_CODES` holds `engine.crs_assertion_conflict` alone.
     - `refusalGuidance` (`frontends/shell/src/admission/formatRefusal.ts`) is a `switch` on `code` alone.
     - The guidance therefore depends on the code and on `reopen`, and on nothing else: not the message, not the fields, and nothing from the kernel.
   - **Where an open's refusal is shown.** A Grep for `RefusalBlock` in `frontends/shell/src` finds two open surfaces:
     - `AdmissionPanel`'s one render, verbatim:
       ```
       <RefusalBlock refusal={state.refusal} reopen={state.options.reopen !== undefined} owner={state.owner ?? null} />
       ```
       Every refusal it renders is an open's refusal: Open GeoParquet, a remediation resubmit, or Open project.
     - `ConsolePanel`'s `ConsoleRow`, class-a, verbatim:
       ```
       <RefusalBlock refusal={formatRefusal(vm.refusal)} reopen={vm.commandLabel === "open_project"} />
       ```
       It renders the refusal of any recorded call, an `open_dataset` or `open_project` row among them.
   - **The renders that are not an open's:**
     - App's session-ended slot, `"attention.sessionEnded": admitted && sessionEnded && (`, renders `<RefusalBlock refusal={sessionEnded} />` with no props.
     - `FilterPanel`, `ClauseCards`, `TableTab`, `PublishPanel` and `CommandBar` each render `<RefusalBlock refusal={...} />` with no props. Each shows the refusal of a query, a filter or a publish, never an open's.
   - **What a refused open leaves, by the kernel.** A refused open mints no session and no generation and sends no event. Pinned by `kernel/tests/source_watch_ordering.rs::a_signal_between_arming_and_admission_refuses_the_open` (no event, no catalog entry; this draft's own kernel-half draft, §0 item 1 and §4 K6) and `kernel/tests/source_watch_ordering.rs::coverage_loss_refuses_with_its_own_code_never_source_changed` (the kernel's owner's index, the watcher-arming row).
   - **The architect's detail.** The architect's consult §3 quotes the pre-admission detail, verbatim as it quotes it from `engine_error_of_pre_admission_signal`: "[P6 placeholder] a notification arrived for this source before admission". This draft did not re-read it, because the kernel is outside this brief's sources.
2. **"The two lines" (ADV-2026-12-06-09 item 2: "an open refused before admission shows two lines that are untrue of it", verbatim; the architect's consult §1: "the two lines that are untrue at an open are withheld", verbatim).**
   - The sources read do not say which two lines are meant. Three readings fit the code:
     1. the two guidance strings, one for each of the two codes in §2a;
     2. the two sentences of the `engine.source_changed` guidance;
     3. that guidance shown in two places, the admission panel and the Console row.
   - The piece withholds both codes' guidance on both surfaces, so it satisfies every reading. OP-1 asks which reading is meant.
3. **Nothing is measured, and nothing is run on a real online-only file** (ADV-2026-12-06-34 item 6, as the brief and the architect's consult cite it; this draft did not read that ruling). The lab's leads are not used.
4. **Fixture-drive confound: none.**

## §1. What this may and may not claim

- **May claim:**
  - At an open, the refusal block shows no guidance line for `engine.source_changed` or `engine.source_coverage_lost`. This holds in `AdmissionPanel`, and in the Console's `open_dataset` and `open_project` rows.
  - Every other code keeps its guidance at an open, as today.
  - App's session-ended block, and every block that is not an open's, keeps its guidance, byte for byte as today.
  - The decision reads the refusal's code and the open's kind, and nothing else.
- **May not claim:**
  - anything about why an open is refused, or how often;
  - anything about a download, OneDrive or any way of Finding D;
  - any timing or `docs/08` row;
  - that the engine's message at an open is true (it is the kernel's, the human's question OP-2 of the kernel-half draft);
  - anything of the owner line's words (string 15, ADV-2026-12-06-34 item 2, as the architect's consult §3 cites it).
- **Wire change: none.** `protocol/`, `kernel/`, `engine/` and `frontends/shell/src-tauri/` have empty diffs. MCP is unchanged.
- **User-visible strings: none added, none reworded.** `formatRefusal.ts` has an empty diff. One existing line stops showing in two places. No "try again" line is proposed (OP-3).
- **ADRs: none amended, none cited as constraining.**
- **Left by this piece, named:**
  - the engine's message and the pre-admission detail shown at an open;
  - the owner line at Open project;
  - the hover readout's session-ended text (`canvas/HoverReadoutView.tsx`, untouched);
  - the session-ended block's guidance when a session ends on a notification alone after admission (the consult §3 order (c)). That block is not an open's, and is unchanged.

## §2. The change

### §2a. The lines withheld at an open, verbatim as they stand on main

Each text is from `frontends/shell/src/admission/formatRefusal.ts`, `refusalGuidance`, byte-copied as the source literals stand.

**`engine.source_changed`** (the human's sentence, round 5 item 1, asserted verbatim by `formatRefusal.test.ts`):
```
        "The source file changed while it was open. What this canvas had read from it has been " +
        "cleared, and features here can no longer be identified; reopen the dataset to continue."
```

Why it is untrue at an open, by the code:
- "while it was open": a refused open was never admitted. No session was minted and no event was sent (§0 item 1).
- "The source file changed": at a refusal before admission, the kernel's detail says only that a notification arrived (§0 item 1, as the architect quotes it). A change is not established.
- "What this canvas had read from it has been cleared, and features here can no longer be identified":
  - The clearing this sentence claims is done only on the session-ended route. That route is named in the doc comment of `refusalGuidance`'s case (paraphrase: the source-changed branch of `ViewportStreamManager`, `endCandidateSession`, and App's `latchedHoverReadout`).
  - It is reached through `handleSessionEnded`, which the open's refusal path does not call. An open's refusal goes to `AdmissionPanel`'s `refused` state.
- "reopen the dataset": it presupposes an open dataset.

**`engine.source_coverage_lost`** (a marked P6 placeholder, not asserted verbatim):
```
        "[P6 placeholder] The advisory watch on this source lost coverage of it while it was open " +
        "-- this is not a statement that the file changed, only that this session can no longer " +
        "tell. Reopen the dataset to continue."
```

Why it is untrue at an open: "while it was open", "this session" and "Reopen" presuppose an admitted session. A coverage loss before admission refuses the open with this code (the kernel test named in §0 item 1).

**Every other guidance case, read at an open, is true of it, and is kept:**
- `engine.identity_ordinal_partitioned_unsupported` and the two axis-order codes describe the open's own refusal.
- `engine.crs_assertion_conflict` is true at a dataset open. It is already withheld at a reopen.
- `engine.internal_inconsistency` comes from the open path's provenance arm (`protocol/skp/SKP-V0.md`, the paragraph that introduces the three new `engine.` codes) and says only that nothing was changed.
- `publish.geographic_crs_not_publishable` never reaches an open.

### §2b. Shell (`frontends/shell/src/`)

1. `admission/RefusalBlock.tsx`:
   - It gains one optional prop, `atOpen?: boolean`, defaulting to `false`.
   - It gains one set, `SESSION_ENDED_GUIDANCE_CODES: ReadonlySet<string> = new Set(["engine.source_changed", "engine.source_coverage_lost"])`. Its doc comment says these are the codes whose guidance speaks of an admitted session that has ended.
   - Guidance is withheld when `reopen && ASSERTION_GUIDANCE_CODES.has(code)`, or when `atOpen && SESSION_ENDED_GUIDANCE_CODES.has(code)`.
   - With `atOpen` absent or false, the block renders byte for byte as before.
   - The top doc comment's "At a reopen" paragraph gains the prop.
2. `admission/AdmissionPanel.tsx`: its one `RefusalBlock` render passes `atOpen`, true for every refusal it renders. This is a product caller.
3. `console/ConsolePanel.tsx`: `ConsoleRow`'s class-a render passes `atOpen={vm.commandLabel === "open_project" || vm.commandLabel === "open_dataset"}`. This is the second product caller. OP-2 asks whether the Console is in scope.
4. **Unchanged:**
   - `formatRefusal.ts` (an empty diff; every string, and the human's sentence);
   - `App.tsx` and its session-ended block;
   - `FilterPanel`, `ClauseCards`, `TableTab`, `PublishPanel` and `CommandBar`;
   - `reopenNotices.ts` and `ENGINE_REFUSAL_NOTICE`;
   - `HoverReadoutView`.

### §2c. Keyed on the code alone

- The new condition reads `refusal.code` and the caller's `atOpen`, which is fixed by the surface (`AdmissionPanel`) or by the call's command label (the Console). It reads no `fields`, no `message`, no detail, no event and no kernel trace.
- The trace line (OP-7 of the kernel-half draft; ADV-2026-12-06-09 item 2, third bullet) belongs to the kernel half. Nothing here reads it or waits on it. This agrees with the architect's consult §5.

### §2d. KNOWN-LIMITATIONS

- No item is added or changed. A Grep of `KNOWN-LIMITATIONS.md` for `online-only` finds item 75 alone (Cancel during Open project before an online-only file has downloaded). This piece does not touch it, and it stays true.
- The item on Finding D's refusal is the advisor's words on `release/v0.2` (ADV-2026-12-06-09 item 2, fourth bullet), not this piece's.

### §2e. Under each way: what the user sees at the open after this piece

The block at a refused open always shows the code, the engine's message and the fields (the detail). At Open project it also shows the owner line. Under every way, it shows no guidance line for the two codes, in the panel and in the Console row.

| Way | When the open is refused | What the user sees |
|---|---|---|
| C, the single retry | A `Change` on both attempts gives `engine.source_changed` (the consult §3: the second refusal is returned as it is). A `CoverageLost` before admission, which is not retried, gives `engine.source_coverage_lost`. A first-attempt `Change` that is followed by admission shows nothing. | the block, with no guidance line |
| A, bring the file back first | A record after arming refuses as today (the consult §1, A fails safe), with `engine.source_changed` or `engine.source_coverage_lost`. | the block, with no guidance line |
| D, refuse as now with true words | The kernel is unchanged: each refused open, as today. | the block, minus the guidance line |
| Rule 4 kept as written (A or D) | as A or D | as A or D |

**Which clause would become untrue if the human chooses differently: none.**
- No clause of §1, §2 or §5 names a way, a frequency, a cause, or the kernel's order.
- The one dependency is that a refused open uses one of the two codes.
  - By the consult §1 and §3, no way of the three adds a code.
  - If a later choice gave a pre-admission refusal a new code, `refusalGuidance`'s `default` returns `null` for it. No untrue line could then show, but this piece's tests would not name that code. That is invalidator 4 in §5, not an untrue clause.
- If the human gives a "try again" line, it is a scope addition (class 9), and no clause here becomes untrue.

## §3. Fixtures, with outcomes predicted before any run

| Fixture | Use | Predicted |
|---|---|---|
| `protocol/skp/tests/data/v0-error-source_changed.json`, read only, by the path `RefusalBlock.test.tsx` already uses | S-1, S-2 | its code is `engine.source_changed`; at an open, no `.admission-refusal-guidance` |

Inline `SkpError` values serve the other codes, `engine.source_coverage_lost` and the kept codes. The guidance is keyed on the code alone. The fixture is hash-verified before and after. No corpus file is edited.

## §4. Tests and their mutations

| Id, file, name | Asserts | Red-first at the base | Mutation, and the failure expected |
|---|---|---|---|
| S-1, `admission/RefusalBlock.test.tsx`: "at an open the session-ended guidance of engine.source_changed and engine.source_coverage_lost is withheld" | `markup(fixture, { atOpen: true })` and `markup(coverageLost, { atOpen: true })` hold no `admission-refusal-guidance` | fails at the first assertion (the prop is ignored, so the guidance shows) | the set holds `engine.source_changed` alone: fails at the coverage-lost assertion |
| S-1b, same file: "at an open every other code keeps its guidance, and without atOpen the block is as before" | with `atOpen: true`, `engine.axis_order_unestablished`, `engine.crs_assertion_conflict`, `engine.identity_ordinal_partitioned_unsupported` and `engine.internal_inconsistency` each hold their guidance; `markup(fixture)` holds it (as App's session-ended block renders it); `markup(x, { atOpen: false })` equals `markup(x)` | none: a guard row, green at the base by design | guidance withheld at an open for every code: fails at the axis-order assertion |
| S-2, `App.reopen.test.tsx`: "an Open project refused as engine.source_changed or engine.source_coverage_lost shows no guidance and keeps the owner's line" | through the real App, `reopen(refusedWith(<fixture>))`: `.admission-refusal-code` is `engine.source_changed`, `.admission-refusal-guidance` is null, the owner line is `[ENGINE_REFUSAL_NOTICE]`; the same with `engine.source_coverage_lost` | fails at the absent-guidance assertion | `AdmissionPanel` passes no `atOpen`: fails at that assertion |
| S-3, `App.reopen.test.tsx`: "an Open GeoParquet refused as engine.source_changed shows no guidance, and one refused as engine.axis_order_unestablished keeps its own" | the mocked client's `openDataset` gains a refusal queue (a `mocks` field; it throws `SkpCallError` when one is queued); the file comes from `mocks.files`; the button is the panel's "Open GeoParquet…"; asserts as S-2 for the dataset open, with no owner line, and the axis-order guidance kept | fails at the absent-guidance assertion | `AdmissionPanel` passes `atOpen={state.options.reopen !== undefined}`: fails at the dataset open's absent-guidance assertion |
| S-4, `admission/RefusalBlock.test.tsx`, beside T-11's Console case: "the Console's open_dataset and open_project rows withhold the session-ended guidance, and keep another code's" | `consoleRecorder` rows refused with `engine.source_changed`, one `open_dataset` and one `open_project`: no `.admission-refusal-guidance` on either; an `open_dataset` row refused with `engine.axis_order_unestablished` keeps it | fails at the `open_dataset` row | `ConsolePanel` passes `atOpen` for `open_project` only: fails at the `open_dataset` row |

**Unchanged and green:**
- In `RefusalBlock.test.tsx`: "the rendered refusal states the engine's fact and the owner's sentence, and no consequence the shell did not perform" (it renders with no props), and both T-11 tests.
- In `App.reopen.test.tsx`: T-11.
- `formatRefusal.test.ts`: "engine.source_changed: says only what is true at this commit", and the coverage-lost placeholder test.
- `App.lateResult.test.tsx`: the `.canvas-session-ended` assertions.
- `App.test.ts`: the session-ended tests.

**Caller grep for the PR body:** `atOpen`, `SESSION_ENDED_GUIDANCE_CODES`.

## §5. Predictions, what is declared unchanged, invalidators and falsification

- **Predictions:**
  - P-1: every §4 row passes at the head, and fails by name under its mutation.
  - P-2: at the base, S-1, S-2, S-3 and S-4 fail at the assertions named in §4, and S-1b passes.
- **What holds the old behaviour, which stays and is not edited:**
  - Tests: as §4, "Unchanged and green".
  - e2e, by a Grep of MAIN for `admission-refusal-guidance`:
    - `frontends/shell/e2e/source-changed.mjs` and `frontends/shell/e2e/source-watch-idle.mjs` read the guidance on the session-ended block (`ended?.querySelector`). Unchanged.
    - `frontends/shell/e2e/admission-remediation.mjs`'s AXISTRAP' and CONFLICT' steps read the axis-order and conflict guidance at a dataset open. They are kept by S-1b's rule.
  - Walkthrough (`frontends/shell/MANUAL-WALKTHROUGH.md`):
    - Part N row N6 quotes the guidance on the session-ended block. Unchanged.
    - Part N row N7 is the hover readout. Untouched.
    - Part AD row AD2 expects the project to open, and names no guidance line. Its text is unchanged.
  - KNOWN-LIMITATIONS: item 75, unchanged.
- **Declared unchanged:** §2b item 4; `protocol/`, `kernel/`, `engine/` and `src-tauri/` have empty diffs; both lockfiles; the Tauri capabilities.
- **Invalidators** (any one stops the piece):
  1. a string added or reworded, or `formatRefusal.ts` changed;
  2. `App.tsx`, or the session-ended block, needs a change;
  3. the decision needs a field, the message, the detail or any kernel output;
  4. on the base branch at build time, `refusalGuidance` has a case this piece does not list whose text is untrue at an open, or a code other than the two reaches an open with such a text. The branches that change `formatRefusal.ts` are #366, #368, #369, #370 and #371. The worker re-reads `refusalGuidance` on the base, and on each merge-in, and stops and reports.
  5. S-3's harness cannot drive the dataset open through the real App without a change outside the two test files;
  6. T-11, or any test in "Unchanged and green", needs an edit.
- **Falsification:** an open's refusal can be shown, on either surface, with a guidance line whose words presuppose an admitted session; or a non-open surface loses a guidance line.

## §6. Instruments

Assertions only: rendered elements and their text, and codes. No measurement and no duration.

## §7. Declared values and ceilings

- No constant is added.
- `SESSION_ENDED_GUIDANCE_CODES` holds exactly 2 codes, declared at its own site.

**Budget, §21c counting (insertions plus deletions over non-generated code and tests), declared ranges:**

| File | Lines |
|---|---|
| `frontends/shell/src/admission/RefusalBlock.tsx` | 8 to 16 |
| `frontends/shell/src/admission/AdmissionPanel.tsx` | 2 to 4 |
| `frontends/shell/src/console/ConsolePanel.tsx` | 2 to 4 |
| **Product** | **12 to 24** |
| `frontends/shell/src/admission/RefusalBlock.test.tsx` | 40 to 60 |
| `frontends/shell/src/App.reopen.test.tsx` | 30 to 50 |
| **Tests** | **70 to 110** |
| **Total** | **82 to 134 across 5 files**; the final figure is `<final §21c figure>` |

- The piece is full form by ruling (ADV-2026-12-06-35 item 8), whatever its size.
- An overrun is recorded as class 8, and this section is never edited.

## §8. Block-on-sight

1. A string added or changed; any diff in `formatRefusal.ts`.
2. Guidance withheld on App's session-ended block, or on any surface that is not an open's (filter, clause cards, table, publish, command bar).
3. Guidance withheld for a code other than the two at an open, or withheld outside an open.
4. The decision made from a field, the message, the detail or any kernel output.
5. A prop or set without a product caller.
6. Any diff in `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `KNOWN-LIMITATIONS.md`.
7. Any text saying why an open is refused, naming a download or a way, or claiming a frequency or a timing.
8. A "try again" line, or any line not given by the human.
9. An existing test edited to pass.

## §9. Gates

- **Architect form gate:**
  - §8 one by one;
  - docs/01 (no blocking change; the render only);
  - docs/02 and docs/10 (no wire change);
  - the seam rule: S-1 and S-2 from the wire fixture's bytes, and the product callers `AdmissionPanel` and `ConsolePanel`;
  - the operator-visible rule "Engine messages state engine facts; owners state consequences" (`.claude/agents/architect.md`): the piece removes an owner consequence line where that consequence did not happen.
- **Reviewer form gate:** the form against the code at the base commit, every §4 name and mutation, and §2a's verbatim texts byte for byte.
- **Build gates, both:** the full diff, and every §4 mutation observed by name.
- **Posture, each gate:**
  - (a) docs/09: changes nothing. The diff is render conditions in three React files and their tests. It adds no input, output, file, process, network call or permission. This draft did not read docs/09 (outside its sources); the gates read it whole.
  - (b) ADR-019 and ADR-020: changes nothing. No data-plane code and no consumer admission are touched.
  - (c) the app's commands and capabilities: changes nothing. `src-tauri/` and `capabilities/` have empty diffs, and no command is called anew.
- **Suites, green first:** `npm run verify` for the shell; `verify-mutation` over §4; CI's `node --test` scripts suite. Whether `e2e/admission-remediation.mjs` is run once as end-to-end evidence that kept guidance still shows at a dataset open is the gates' to decide (OP-6).
- **Operator:** no walkthrough row is proposed (OP-5).
- **Order:** built on the base named in "The base branch" below. It merges after that branch.
- **Classes this piece may need:**
  - 1, post-result;
  - 2, a deviation from P-1 or P-2;
  - 3, cite fixes;
  - 4, a mutation corrected after a gate finding;
  - 5, a scope narrowed by a ruling (for example the Console or the coverage-lost code taken out);
  - 8, budget overrun;
  - 9, scope addition (for example a line the human gives).
  - Class 6 is short-form only. Class 7 applies only if a sight row is added.
- **Declared gaps:**
  - nothing is run on a real online-only file by this project (ADV-2026-12-06-34 item 6);
  - no test drives a refusal before admission through the real kernel and the real shell together; the seam is the fixture's code;
  - macOS and Linux record no signal before admission (the kernel-half draft §2d, KNOWN-LIMITATIONS item 24), so the two codes do not arise at an open there; the rule is the same on every platform;
  - `release/v0.2` is not read; whether it carries this piece is the human's.
- **After the merge:** none of the engine's or kernel's owner's-index pointers changes. The shell's index, if it has one, is not lead-data's.

## §10. Amendments

*(opens empty; append-only)*

## The base branch (ADV-2026-12-06-35 item 8; the human's rule of 2026-11-23, which this draft did not read)

**The open PRs that change one of the piece's files,** from `D:/wt-data/fd-shell-1206/open-prs-shell-src-files.txt`:
- #373 `cut/a-second-save-is-announced` (draft): `AdmissionPanel.tsx`, `ConsolePanel.tsx`
- #372 `cut/shell-migration-milestone-5-pr-a` (draft): `AdmissionPanel.tsx`, `ConsolePanel.tsx`
- #371 `cut/identity-scan-refuses-a-null-by-name` (draft): `AdmissionPanel.tsx`, `RefusalBlock.test.tsx`, `ConsolePanel.tsx`
- #370 `cut/b2-piece-1c-step-3-recovery-offer` (draft): `AdmissionPanel.tsx`, `RefusalBlock.test.tsx`
- #369 `cut/text-id-reopen-with-a-recorded-declaration` (draft): `AdmissionPanel.tsx`, `RefusalBlock.test.tsx`, `ConsolePanel.tsx`
- #368 `cut/shell-scale-display` (draft): `AdmissionPanel.tsx`, `RefusalBlock.test.tsx`, `ConsolePanel.tsx`
- #366 `cut/partitioned-ordinal-refusal-opens-the-identity-form` (not draft): `AdmissionPanel.tsx`, `ConsolePanel.tsx`
- #365 `cut/colour-by-refill-keeps-the-view` (draft): `AdmissionPanel.tsx`
- #363 `cut/relink-after-refusal` (not draft): `AdmissionPanel.tsx`

**Files and PRs with no overlap:**
- No open PR changes `RefusalBlock.tsx` or `App.reopen.test.tsx`.
- #364 lists no file under `frontends/shell/src`.
- `formatRefusal.ts`, which this piece does not change, is changed by #366, #368, #369, #370 and #371 (invalidator 4).

**"First":**
- No source in MAIN that this draft read gives a turn.
- Read by PR number, the first is #363, `cut/relink-after-refusal`.
- If "held" counts only PRs in draft, it is #365, `cut/colour-by-refill-keeps-the-view`.
- The sources do not settle either reading, so this draft does not choose (OP-4).

---

## Open points

1. **(advisor; ADV-2026-12-06-09 item 2, the architect's consult §1 D):** which "two lines" are meant (§0 item 2)? The piece covers all three readings. If the advisor means fewer, the narrowing is class 5.
2. **(advisor):** are the Console's `open_dataset` and `open_project` rows "the refusal at an open"? This draft includes them, after T-11's precedent. If they are out, `ConsolePanel.tsx` and S-4 leave the piece, and the row is named as left.
3. **(advisor, for the human at P6):** the architect's consult §1 D names a "try again" line, which would be a new string. No words are proposed. The piece is whole without it, and a line given later is class 9.
4. **(advisor):** "the first held branch": by PR number (#363, `cut/relink-after-refusal`), by draft-held only (#365, `cut/colour-by-refill-keeps-the-view`), or by a turn this draft cannot read?
5. **(advisor):** what the user is told at a refusal changes (a line is removed, no string is added). Is a P6 sight row wanted, or does AD2 sat again by the human suffice?
6. **(gates):** is `e2e/admission-remediation.mjs` run once for this piece?
7. **(custodian, then advisor):** the kernel-half draft (`state/drafts/2026-12-05-open-tried-once-more-after-a-notification-before-admission-form-lead-data-draft.md`) still carries the shell parts: its §2b, S-R1, S-R2, the shell rows of §7, §8 items 7 and 8, OP-6 and OP-10. They move to this node, and that draft should drop them when it is next drafted. Its §2b withheld `engine.source_changed` alone; this form also takes OP-10's coverage-lost case.
8. **(advisor):** ADV-2026-12-06-37 is not on main. When it is, does any word of it bear on a clause here? This draft finds none that could, by §2e.

## Files read

**MAIN, `D:/wt/read-1206h`:**
- `kernel/README.md` and `engine/README.md`: the Owner's index sections.
- `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-35-...`: whole.
- `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-...`: whole.
- `state/consults/2026-12-06-finding-d-the-three-ways-read-again-with-the-labs-leads-architect.md`: whole.
- `state/drafts/2026-12-05-open-tried-once-more-after-a-notification-before-admission-form-lead-data-draft.md`: whole.
- `docs/PREREGISTRATION-TEMPLATE.md`: whole.
- `.claude/agents/architect.md`: whole (the checks the architect gates against, required by lead-data's definition).
- `frontends/shell/src/admission/RefusalBlock.tsx`, `formatRefusal.ts` and `RefusalBlock.test.tsx`: whole.
- `frontends/shell/src/admission/AdmissionPanel.tsx`: a Grep for refusal, owner and reopen; the render section from `handlePick` through the refused block.
- `frontends/shell/src/console/ConsolePanel.tsx`: `ConsoleRow`.
- `frontends/shell/src/App.tsx`: the `handleSessionEnded` doc and the attention strip's session-ended slot.
- `frontends/shell/src/App.reopen.test.tsx`: the mocks, the helpers and T-10 to T-12.
- `frontends/shell/src/command/CommandBar.tsx`: a Grep for refusal.
- `frontends/shell/src`: Greps for `RefusalBlock`, for the two codes and the guidance class, and for `pickFile`.
- `frontends/shell/src/admission/AdmissionPanel.test.ts`: its test names.
- `KNOWN-LIMITATIONS.md`: a Grep for `online-only`; item 75.
- `protocol/skp/SKP-V0.md`: Greps for the two codes; the paragraphs that introduce `engine.source_changed` and `engine.source_coverage_lost`.
- MAIN outside `frontends/shell/src`: a Grep for `admission-refusal-guidance` and the two guidance texts (to name the holders in item 5).
- `frontends/shell/e2e/admission-remediation.mjs`: a Grep for guidance.
- `frontends/shell/MANUAL-WALKTHROUGH.md`: headings; rows N6 to N9 by search; Part AD rows AD1 to AD3.
- Glob for `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-37-*`: no file.

**`D:/wt-data/fd-shell-1206/open-prs-shell-src-files.txt`:** whole.

REPORT PATH: state/drafts/2026-12-06-finding-d-shell-half-refusal-guidance-true-at-an-open-full-form-lead-data-draft.md (sha256 not computed: no file was written; the custodian hashes the filed bytes)

Refusals: none
