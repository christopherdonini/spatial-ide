*Committed by the custodian as the form, from the text of lead-data (agent accf09183b8d6feb9, handed back 2026-12-06T11:25:19Z), under ADV-2026-12-06-42. The records were read on main at `a9660b48d9884c97fe662e3f3dae53e744cc350f`; the code at `4e422392454b1c1129dddf8401797b3597d759d8` on PR 363's branch. Below the rule the text is lead-data's, byte for byte, up to the opening line of its section 10. The other sections of its message (the changes from the filed draft, BASE against main, one open point, the files read) are filed at `state/consults/2026-12-06-finding-d-shell-half-the-forms-text-lead-datas-changes-from-the-draft-base-against-main-and-one-open-point.md`. That open point, on the second bullet of invalidator 4, goes to the advisor before the form gates.*

---

# Preregistration: at an open, the refusal shows no guidance line that is untrue of it (`finding-d-shell-half-refusal-guidance-true-at-an-open`)

## Header

- **Title.** At an open of a file or a project, the refusal shows no guidance line that is untrue of it. This is Finding D's shell half.
- **Authority.** These are the advisor's rulings under the delegation of 2026-11-13, not the human's words. Each is cited by id and item. Words are reproduced only where marked verbatim.
  - ADV-2026-12-06-42 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-42-finding-d-shell-half-the-draft-committed-as-the-form-with-the-advisors-answers-on-pr-363s-branch.md`):
    - items 1 to 8 answer the draft's open points; the answers are written in at §0 item 6;
    - item 4 and item 10 set the base and the order (§9a).
  - ADV-2026-12-06-39 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-39-pr-370s-c-1-is-code-the-query-issued-once-after-the-last-filter-step-and-the-first-held-branch-by-the-turn-to-merge.md`), item 7: "the first held branch" is read by the ledger's turn to merge.
  - ADV-2026-12-06-35 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-35-no-second-start-in-the-sitting-folder-its-start-void-finding-d-the-three-ways-the-shell-half-its-own-node.md`):
    - item 8: the node, the full form, both gates, lead-data drafting by reading only, and the build on the first held branch that changes one of the piece's files (read as ADV-2026-12-06-39 item 7 has it);
    - item 5: the three ways;
    - item 7: the choice between them is the human's.
  - ADV-2026-12-06-09 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`), item 2, second bullet: the shell half is needed in every case.
  - The architect's consult `state/consults/2026-12-06-finding-d-the-three-ways-read-again-with-the-labs-leads-architect.md`, §1 (the way D) and §5. Its claims are the architect's. §0 says which of them this form rests on, and checks them against the code.
- **ADV-2026-12-06-37 is not authority.** It is on main as the advisor's draft for the human, and it is not in force (`state/consults/2026-12-06-advisor-draft-adv-2026-12-06-37-for-the-humans-approval-whether-rule-4-of-the-watcher-brief-is-narrowed-so-the-open-is-tried-once-more-not-the-humans-words.md`). No word of it makes a clause of this form untrue (ADV-2026-12-06-42 item 7). This form's own read of it agrees (§2e).
- **Drafted by** lead-data, reading only, on the custodian's brief. It is lead-data's draft (`state/drafts/2026-12-06-finding-d-shell-half-refusal-guidance-true-at-an-open-full-form-lead-data-draft.md`) with the advisor's answers written in.
  - Records and rulings were read on main, in a detached checkout at the commit that files ADV-2026-12-06-39 to -42. The custodian names its id when committing.
  - The code, the tests and every other file this form quotes were read at `4e422392454b1c1129dddf8401797b3597d759d8` on PR 363's branch, `cut/relink-after-refusal`.
  - References are by path, symbol and section. None carries a line.
- **Base.** The base is PR 363's branch at `4e422392454b1c1129dddf8401797b3597d759d8`, by the ledger's turn to merge (ADV-2026-12-06-39 item 7; ADV-2026-12-06-42 item 4). The piece merges after PR 363 (§9a).
- **Committed before any code.** Nothing is built before both form gates close.
- **Append-only once committed.** An amendment written after any outcome has been seen says so in its first line, and states what work it touches or invalidates. §10 opens empty.

## §0. Disclosure

1. **What the form rests on, checked at 4e422392 on PR 363's branch:**
   - **The guidance and its one dispatcher.**
     - `RefusalBlock` (`frontends/shell/src/admission/RefusalBlock.tsx`) computes its guidance in one line, verbatim:
       ```
       const guidance = reopen && ASSERTION_GUIDANCE_CODES.has(refusal.code) ? null : refusalGuidance(refusal.code);
       ```
     - `ASSERTION_GUIDANCE_CODES` holds `engine.crs_assertion_conflict` alone.
     - `refusalGuidance` (`frontends/shell/src/admission/formatRefusal.ts`) is a `switch` on `code` alone. It has 8 case labels, 7 texts, and a `default` that returns `null`.
     - The guidance therefore depends on the code and on `reopen`, and on nothing else: not the message, not the fields, and nothing from the kernel.
   - **Where an open's refusal is shown.** A Grep for `<RefusalBlock` in `frontends/shell/src` finds 8 product renders. Two of them are an open's:
     - `AdmissionPanel`'s one render, verbatim:
       ```
       <RefusalBlock refusal={state.refusal} reopen={state.options.reopen !== undefined} owner={state.owner ?? null} />
       ```
       Every refusal it renders comes from `runAdmitPath`, so every one is an open's refusal. The routes are:
       - Open GeoParquet (and the command bar's `/open`, which calls the same pick);
       - a remediation resubmit;
       - Open project, with its question's choices and S11's re-link;
       - at 4e422392, the re-link after a refusal at the recorded place (PR 363, KNOWN-LIMITATIONS item 73, `relinkOffer`). This is an Open project run through `reopenPath`.
     - `ConsolePanel`'s `ConsoleRow`, class-a, verbatim:
       ```
       <RefusalBlock refusal={formatRefusal(vm.refusal)} reopen={vm.commandLabel === "open_project"} />
       ```
       It renders the refusal of any recorded call, including an `open_dataset` row or an `open_project` row.
   - **The 6 renders that are not an open's:**
     - App's session-ended slot, `"attention.sessionEnded": admitted && sessionEnded && (`, renders `<RefusalBlock refusal={sessionEnded} />` with no props.
     - `FilterPanel`, `ClauseCards`, `TableTab`, `PublishPanel` and `CommandBar` each render a `RefusalBlock` with the `refusal` prop alone. Each shows the refusal of a query, a filter or a publish, never an open's. `CommandBar`'s is `/filter`'s refusal.
   - **What a refused open leaves, by the kernel.** A refused open mints no session and no generation, and sends no event. This is pinned by two kernel tests, both present at 4e422392:
     - `kernel/tests/source_watch_ordering.rs::a_signal_between_arming_and_admission_refuses_the_open` (no event and no catalog entry; lead-data's kernel-half draft, §0 item 1 and §4 K6);
     - `kernel/tests/source_watch_ordering.rs::coverage_loss_refuses_with_its_own_code_never_source_changed` (the kernel's owner's index, the watcher-arming row).
   - **The kernel's detail and the engine's message at an open, read at 4e422392:**
     - In `kernel/src/skp.rs`, `engine_error_of_pre_admission_signal` turns a `WatchSignal::Change` before admission into `EngineError::SourceChanged`. Its detail is, verbatim: `[P6 placeholder] a notification arrived for this source before admission`.
     - The same function turns a `WatchSignal::CoverageLost` into `EngineError::SourceCoverageLost`, with the cause as its detail.
     - `engine/src/error.rs`, in the `Self::SourceChanged` arm of `EngineError`'s `Display`, begins verbatim: `refused: the source file changed while it was open ({detail})`.
     - The architect's consult §3 quotes the same detail.
2. **"The two lines."**
   - ADV-2026-12-06-09 item 2 says, verbatim: "an open refused before admission shows two lines that are untrue of it".
   - The architect's consult §1 says, verbatim: "the two lines that are untrue at an open are withheld".
   - The draft found three readings that fit the code (OP-1). ADV-2026-12-06-42 item 1 settles the scope, verbatim: "The scope stands as drafted: the guidance of both codes, withheld at an open on both surfaces."
3. **Nothing is measured, and nothing is run on a real online-only file** (ADV-2026-12-06-34 item 6, as the architect's consult cites it; this form's drafter did not read that ruling). The lab's leads are not used.
4. **Fixture-drive confound: none.**
5. **Where 4e422392 differs from what the draft read on main.**
   - **`AdmissionPanel.tsx`.** PR 363 adds the re-link choice (`relinkOffer`, `RELINK_CHOICE`) as a sibling after the refused block. The render line this piece changes is byte-identical on both.
     - The choice is offered only when the owner place is `REOPEN_LOCATOR_REFUSAL_NOTICE`. `reopenRefusalPlace` (`frontends/shell/src/project/openProject.ts`) gives that place only to `skp.project_target_unresolvable` with a `locator`.
     - Every `engine.` code except `engine.cancelled` gets `ENGINE_REFUSAL_NOTICE`. So the choice never shows beside either of the two codes.
     - A re-link's own call is an Open project run, so its refusal is an open's refusal. Item 1 above lists it.
   - **`frontends/shell/src/project/reopenNotices.ts`.** PR 363 rewords `REOPEN_LOCATOR_REFUSAL_NOTICE`. That is not one of this piece's files, and `ENGINE_REFUSAL_NOTICE` is byte-identical.
   - **No count or clause moves.** The file count, the budget, the tests, the mutations, the predictions and the invalidators are as drafted, apart from the rewrites in §7 and §5 that the base requires.
6. **The draft's open points, and the advisor's answers (ADV-2026-12-06-42).**
   - **OP-1, which "two lines" are meant.** Item 1: the advisor narrows nothing. Verbatim: "The scope stands as drafted: the guidance of both codes, withheld at an open on both surfaces."
   - **OP-2, whether the Console's `open_dataset` and `open_project` rows are in scope.** Item 2, verbatim: "in scope, as drafted. They show an open's refusal, and the same line is untrue there." `ConsolePanel.tsx` and S-4 stay in the piece.
   - **OP-3, a "try again" line.** Item 3, verbatim: "not in this piece. No string is added. If the human gives one at a sitting, it is a scope addition then."
   - **OP-4, the base.** Item 4, verbatim: "PR 363's branch, by the ledger's turn to merge, as ADV-2026-12-06-39 item 7 has it. The form says so and names the commit of that branch it was read against. The form gates read the piece's files at that commit." The base is set out in §9a.
   - **OP-5, a sight row.** Item 5, verbatim: "none is added. A line is removed and no word is new. The human sees the block when AD2 is sat again."
   - **OP-6, whether `e2e/admission-remediation.mjs` is run once for this piece.** Item 8: it "stays the gates'" (verbatim). See §9.
   - **OP-7, the kernel-half draft's shell parts.** Item 6, verbatim: "yes. The draft of the kernel half drops its shell parts when it is next drafted, and names this node for them."
     - The draft listed those parts in `state/drafts/2026-12-05-open-tried-once-more-after-a-notification-before-admission-form-lead-data-draft.md`: its §2b, S-R1, S-R2, the shell rows of its §7, its §8 items 7 and 8, its OP-6 and its OP-10.
     - That draft's §2b withheld `engine.source_changed` alone. This form also takes OP-10's coverage-lost case.
   - **OP-8, ADV-2026-12-06-37.** Item 7, verbatim: "no word of it makes a clause of this form untrue. Under either answer of the human the piece is the same." What it leaves is named under §1, "Left by this piece".

## §1. What this may and may not claim

- **May claim:**
  - At an open, the refusal block shows no guidance line for `engine.source_changed` or `engine.source_coverage_lost`. This holds in `AdmissionPanel`, and in the Console's `open_dataset` and `open_project` rows.
  - Every other code keeps its guidance at an open, as today.
  - App's session-ended block, and every block that is not an open's, keeps its guidance byte for byte as today.
  - The decision reads the refusal's code and the open's kind, and nothing else.
- **May not claim:**
  - anything about why an open is refused, or how often;
  - anything about a download, OneDrive, or any way of Finding D;
  - any timing, or any `docs/08` row;
  - that the engine's message at an open is true (see "Left by this piece");
  - anything about the owner line's words (string 15, ADV-2026-12-06-34 item 2, as the architect's consult §3 cites it).
- **Wire change: none.** `protocol/`, `kernel/`, `engine/` and `frontends/shell/src-tauri/` have empty diffs. MCP is unchanged.
- **User-visible strings: none added and none reworded.** `formatRefusal.ts` has an empty diff. One existing line stops showing, on two surfaces. No "try again" line is added (ADV-2026-12-06-42 item 3).
- **ADRs: none amended, and none cited as constraining.**
- **Left by this piece, named:**
  - **The engine's own message at an open.** ADV-2026-12-06-42 item 7, verbatim: "the engine's own message at an open still says that the file changed while it was open. Those words are not this piece's. If the human keeps rule 4 as written, I place a piece for them after their answer."
    - At 4e422392 the message begins `refused: the source file changed while it was open ({detail})` (`engine/src/error.rs`, the `Self::SourceChanged` arm, verbatim).
    - Its detail at an open is the kernel's pre-admission placeholder (§0 item 1).
  - the owner line at Open project;
  - the hover readout's session-ended text (`canvas/HoverReadoutView.tsx`, untouched);
  - the session-ended block's guidance when a session ends on a notification alone after admission (the consult §3, order (c)). That block is not an open's, and it is unchanged.

## §2. The change

### §2a. The lines withheld at an open, verbatim at 4e422392 on PR 363's branch

Each text below is from `frontends/shell/src/admission/formatRefusal.ts`, `refusalGuidance`, byte-copied as the source literals stand.

**`engine.source_changed`** (the human's sentence, round 5 item 1, asserted verbatim by `formatRefusal.test.ts`):
```
        "The source file changed while it was open. What this canvas had read from it has been " +
        "cleared, and features here can no longer be identified; reopen the dataset to continue."
```

Why it is untrue at an open, by the code:
- "while it was open": a refused open was never admitted. No session was minted, and no event was sent (§0 item 1).
- "The source file changed": at a refusal before admission, the kernel's detail says only that a notification arrived (§0 item 1). A change is not established.
- "What this canvas had read from it has been cleared, and features here can no longer be identified":
  - The clearing this sentence claims happens only on the session-ended route. The doc comment of `refusalGuidance`'s case names that route. Paraphrase: `ViewportStreamManager`'s source-changed branch, `candidateArmSession`'s `endCandidateSession`, and App's `latchedHoverReadout`.
  - That route is reached through `handleSessionEnded`, which an open's refusal path does not call. An open's refusal goes to `AdmissionPanel`'s `refused` state.
- "reopen the dataset": this presupposes an open dataset.

**`engine.source_coverage_lost`** (a marked P6 placeholder, not asserted verbatim):
```
        "[P6 placeholder] The advisory watch on this source lost coverage of it while it was open " +
        "-- this is not a statement that the file changed, only that this session can no longer " +
        "tell. Reopen the dataset to continue."
```

Why it is untrue at an open: "while it was open", "this session" and "Reopen" presuppose an admitted session. A coverage loss before admission refuses the open with this code (the second kernel test in §0 item 1).

**Every other guidance case is true when read at an open, and is kept:**
- `engine.identity_ordinal_partitioned_unsupported` and the two axis-order codes describe the open's own refusal.
- `engine.crs_assertion_conflict` is true at a dataset open. It is already withheld at a reopen.
- `engine.internal_inconsistency` comes from the open path's provenance arm (`protocol/skp/SKP-V0.md`, the paragraph that introduces the three new `engine.` codes). It says only that nothing was changed.
- `publish.geographic_crs_not_publishable` never reaches an open.

### §2b. Shell (`frontends/shell/src/`)

1. `admission/RefusalBlock.tsx`:
   - It gains one optional prop, `atOpen?: boolean`, defaulting to `false`.
   - It gains one set, `SESSION_ENDED_GUIDANCE_CODES: ReadonlySet<string> = new Set(["engine.source_changed", "engine.source_coverage_lost"])`. Its doc comment says these are the codes whose guidance speaks of an admitted session that has ended.
   - Guidance is withheld when `reopen && ASSERTION_GUIDANCE_CODES.has(code)`, or when `atOpen && SESSION_ENDED_GUIDANCE_CODES.has(code)`.
   - With `atOpen` absent or false, the block renders byte for byte as before.
   - The top doc comment's "At a reopen" paragraph gains the prop.
2. `admission/AdmissionPanel.tsx`: its one `RefusalBlock` render passes `atOpen`, true for every refusal it renders. This is a product caller. PR 363's re-link choice beside the block is unchanged.
3. `console/ConsolePanel.tsx`: `ConsoleRow`'s class-a render passes `atOpen={vm.commandLabel === "open_project" || vm.commandLabel === "open_dataset"}`. This is the second product caller, in scope by ADV-2026-12-06-42 item 2.
4. **Unchanged:**
   - `formatRefusal.ts`: an empty diff, covering every string and the human's sentence;
   - `App.tsx` and its session-ended block;
   - `FilterPanel`, `ClauseCards`, `TableTab`, `PublishPanel` and `CommandBar`;
   - `reopenNotices.ts` and `ENGINE_REFUSAL_NOTICE`;
   - `HoverReadoutView`.

### §2c. Keyed on the code alone

- The new condition reads `refusal.code` and the caller's `atOpen`. `atOpen` is fixed by the surface (`AdmissionPanel`) or by the call's command label (the Console).
- It reads no `fields`, no `message`, no detail, no event and no kernel trace.
- The trace line (OP-7 of the kernel-half draft; ADV-2026-12-06-09 item 2, third bullet) belongs to the kernel half. Nothing here reads it or waits on it. This agrees with the architect's consult §5.

### §2d. KNOWN-LIMITATIONS

- No item is added or changed.
  - At 4e422392, a Grep of `KNOWN-LIMITATIONS.md` for `online-only` matches 3 lines, all in item 75, the file's last item.
  - Item 75 begins, verbatim: "Whether a Cancel stops Open project before an online-only file has finished downloading has not been observed." This piece does not touch it, and it stays true.
- The item on Finding D's refusal is in the advisor's words on `release/v0.2` (ADV-2026-12-06-09 item 2, fourth bullet). It is not this piece's.

### §2e. Under each way: what the user sees at the open after this piece

A block at a refused open always shows the code, the engine's message and the fields (the detail). At Open project it also shows the owner line. Under every way, it shows no guidance line for the two codes, in the panel and in the Console row.

| Way | When the open is refused | What the user sees |
|---|---|---|
| C, the single retry | A `Change` on both attempts gives `engine.source_changed` (the consult §3: the second refusal is returned as it is). A `CoverageLost` before admission is not retried, and gives `engine.source_coverage_lost`. A first-attempt `Change` followed by admission shows nothing. | the block, with no guidance line |
| A, bring the file back first | A record after arming refuses as today (the consult §1: A fails safe), with `engine.source_changed` or `engine.source_coverage_lost`. | the block, with no guidance line |
| D, refuse as now, with true words | The kernel is unchanged: each refused open is refused as today. | the block, minus the guidance line |
| Rule 4 kept as written | as D: ADV-2026-12-06-37 item 5 says, verbatim, "Rule 4 stays as written and the kernel does not change." | as D |

**Which clause would become untrue if the human chooses differently: none.**
- No clause of §1, §2 or §5 names a way, a frequency, a cause, or the kernel's order.
- The one dependency is that a refused open uses one of the two codes.
  - By the consult §1 and §3, no way of the three adds a code.
  - Suppose a later choice gave a refusal before admission a new code. `refusalGuidance`'s `default` returns `null` for it, so no untrue line could show, but this piece's tests would not name that code. That case is invalidator 4 in §5, not an untrue clause.
- If the human gives a "try again" line at a sitting, it is a scope addition then (ADV-2026-12-06-42 item 3; class 9). No clause here becomes untrue.

**ADV-2026-12-06-37, read whole against this form.** It is the advisor's draft for the human, and it is not in force. ADV-2026-12-06-42 item 7 rules that no word of it makes a clause here untrue, and this read finds none. Each of its words that bears on this form:
- Item 1, verbatim: "A signal in the second attempt refuses the open, as rule 4 has it." It also says, verbatim: "Not tried again: coverage lost before admission, and an open I cancelled." Both match row C.
- Item 2, verbatim: "When the second attempt succeeds, the window says nothing of the first." This matches row C.
- Item 2 also says, verbatim: "When the second is refused too, the refusal shows as today." That item speaks of the kernel's refusal. Item 6 settles the shell's words, verbatim: "Either way the piece that makes the refusal's words true at an open goes on." This piece is that shell half. Without its guidance line, the block keeps the code, the message and the fields.
- Item 2's trace of two attempts belongs to the kernel half (§2c).
- Item 3's KNOWN-LIMITATIONS words are the advisor's on v0.2 (§2d).
- Item 4's sitting of AD2 matches ADV-2026-12-06-42 item 5 (§9).
- Item 5's `keep` is the last row above.

## §3. Fixtures, with outcomes predicted before any run

| Fixture | Use | Predicted |
|---|---|---|
| `protocol/skp/tests/data/v0-error-source_changed.json`, read only, through the path `RefusalBlock.test.tsx` already uses | S-1, S-2 | its code is `engine.source_changed`; at an open, no `.admission-refusal-guidance` |

Inline `SkpError` values serve the other codes: `engine.source_coverage_lost` and the kept codes. The guidance is keyed on the code alone. The fixture is hash-verified before and after. No corpus file is edited.

## §4. Tests and their mutations

| Id, file, name | Asserts | Red-first at the base | Mutation, and the failure expected |
|---|---|---|---|
| S-1, `admission/RefusalBlock.test.tsx`: "at an open the session-ended guidance of engine.source_changed and engine.source_coverage_lost is withheld" | `markup(fixture, { atOpen: true })` and `markup(coverageLost, { atOpen: true })` hold no `admission-refusal-guidance` | fails at the first assertion (the prop is ignored, so the guidance shows) | the set holds `engine.source_changed` alone: fails at the coverage-lost assertion |
| S-1b, same file: "at an open every other code keeps its guidance, and without atOpen the block is as before" | with `atOpen: true`, `engine.axis_order_unestablished`, `engine.crs_assertion_conflict`, `engine.identity_ordinal_partitioned_unsupported` and `engine.internal_inconsistency` each keep their guidance; `markup(fixture)` keeps it (as App's session-ended block renders it); `markup(x, { atOpen: false })` equals `markup(x)` | none: a guard row, green at the base by design | guidance withheld at an open for every code: fails at the axis-order assertion |
| S-2, `App.reopen.test.tsx`: "an Open project refused as engine.source_changed or engine.source_coverage_lost shows no guidance and keeps the owner's line" | through the real App, `reopen(refusedWith(<fixture>))`: `.admission-refusal-code` is `engine.source_changed`, `.admission-refusal-guidance` is null, and the owner line is `[ENGINE_REFUSAL_NOTICE]`; the same with `engine.source_coverage_lost` | fails at the absent-guidance assertion | `AdmissionPanel` passes no `atOpen`: fails at that assertion |
| S-3, `App.reopen.test.tsx`: "an Open GeoParquet refused as engine.source_changed shows no guidance, and one refused as engine.axis_order_unestablished keeps its own" | the mocked client's `openDataset` gains a refusal queue (a `mocks` field; it throws `SkpCallError` when one is queued); the file comes from `mocks.files`; the button is the panel's "Open GeoParquet…"; asserts as S-2 for the dataset open, with no owner line, and the axis-order guidance kept | fails at the absent-guidance assertion | `AdmissionPanel` passes `atOpen={state.options.reopen !== undefined}`: fails at the dataset open's absent-guidance assertion |
| S-4, `admission/RefusalBlock.test.tsx`, beside T-11's Console case: "the Console's open_dataset and open_project rows withhold the session-ended guidance, and keep another code's" | `consoleRecorder` rows refused with `engine.source_changed`, one `open_dataset` and one `open_project`: no `.admission-refusal-guidance` on either; an `open_dataset` row refused with `engine.axis_order_unestablished` keeps it | fails at the `open_dataset` row | `ConsolePanel` passes `atOpen` for `open_project` only: fails at the `open_dataset` row |

**Unchanged and green:**
- In `RefusalBlock.test.tsx`: "the rendered refusal states the engine's fact and the owner's sentence, and no consequence the shell did not perform" (it renders with no props), and both T-11 tests.
- In `App.reopen.test.tsx`: T-11.
- In `formatRefusal.test.ts`: "engine.source_changed: says only what is true at this commit", and the coverage-lost placeholder test.
- In `App.lateResult.test.tsx`: the `.canvas-session-ended` assertions.
- In `App.test.ts`: the session-ended tests.

**Caller grep for the PR body:** `atOpen`, `SESSION_ENDED_GUIDANCE_CODES`.

## §5. Predictions, what is declared unchanged, invalidators and falsification

- **Predictions:**
  - P-1: every §4 row passes at the head, and fails by name under its mutation.
  - P-2: at the base (4e422392 on PR 363's branch), S-1, S-2, S-3 and S-4 fail at the assertions §4 names, and S-1b passes.
- **What holds the old behaviour, which stays and is not edited:**
  - Tests: as §4, "Unchanged and green".
  - e2e, by a Grep at 4e422392 for `admission-refusal-guidance`:
    - `frontends/shell/e2e/source-changed.mjs` and `frontends/shell/e2e/source-watch-idle.mjs` read the guidance on the session-ended block (`ended?.querySelector`). Unchanged.
    - `frontends/shell/e2e/admission-remediation.mjs`'s AXISTRAP' and CONFLICT' steps read the axis-order guidance and the conflict guidance at a dataset open. S-1b's rule keeps both.
    - Outside `frontends/shell/src` and `frontends/shell/e2e`, the same Grep, together with the two guidance texts, finds `frontends/shell/MANUAL-WALKTHROUGH.md` alone.
  - Walkthrough (`frontends/shell/MANUAL-WALKTHROUGH.md`):
    - Part N, row N6, quotes the guidance on the session-ended block (`.canvas-session-ended`). Unchanged.
    - Part N, row N7, is the hover readout. Untouched.
    - Part AD, row AD2, expects the project to open, and names no guidance line. Its text is unchanged.
  - KNOWN-LIMITATIONS: item 75, unchanged.
- **Declared unchanged:**
  - everything in §2b item 4;
  - `protocol/`, `kernel/`, `engine/` and `src-tauri/` (empty diffs);
  - both lockfiles;
  - the Tauri capabilities.
- **Invalidators** (any one stops the piece):
  1. a string is added or reworded, or `formatRefusal.ts` is changed;
  2. `App.tsx`, or the session-ended block, needs a change;
  3. the decision needs a field, the message, the detail or any kernel output;
  4. the guidance or the piece's files have moved under the form. Each of these stops the worker, who reports:
     - At 4e422392, `refusalGuidance` has the 8 case labels §2a lists. The worker re-reads it on PR 363's branch at build time, and again at each merge-in of main. It stops if it finds a case §2a does not list whose text is untrue at an open, or a code other than the two that reaches an open with such a text. The branches that change `formatRefusal.ts` are #366, #368, #369, #370 and #371 (§9a).
     - The code is built on PR 363's branch as it then stands (ADV-2026-12-06-42 item 10). The worker also stops if, at that point, one of the 5 files or `formatRefusal.ts` differs from 4e422392 in a place this form quotes or changes.
  5. S-3's harness cannot drive the dataset open through the real App without a change outside the two test files;
  6. T-11, or any test in "Unchanged and green", needs an edit.
- **Falsification:**
  - an open's refusal can be shown, on either surface, with a guidance line whose words presuppose an admitted session; or
  - a surface that is not an open's loses a guidance line.

## §6. Instruments

Assertions only: rendered elements and their text, and codes. No measurement, and no duration.

## §7. Declared values and ceilings

- No constant is added.
- `SESSION_ENDED_GUIDANCE_CODES` holds exactly 2 codes, declared at its own site.

**Budget, by §21c counting (insertions plus deletions over non-generated code and tests), as declared ranges:**

| File | Lines |
|---|---|
| `frontends/shell/src/admission/RefusalBlock.tsx` | 8 to 16 |
| `frontends/shell/src/admission/AdmissionPanel.tsx` | 2 to 4 |
| `frontends/shell/src/console/ConsolePanel.tsx` | 2 to 4 |
| **Product** | **12 to 24** |
| `frontends/shell/src/admission/RefusalBlock.test.tsx` | 40 to 60 |
| `frontends/shell/src/App.reopen.test.tsx` | 30 to 50 |
| **Tests** | **70 to 110** |
| **Total** | **82 to 134, across 5 files** |

- The final figure is recorded in §10 by the closing amendment. This section is never edited.
- The piece is full form by ruling (ADV-2026-12-06-35 item 8), whatever its size.
- An overrun is recorded as class 8.

## §8. Block-on-sight

1. A string added or changed, or any diff in `formatRefusal.ts`.
2. Guidance withheld on App's session-ended block, or on any surface that is not an open's (filter, clause cards, table, publish, command bar).
3. Guidance withheld at an open for a code other than the two, or withheld outside an open.
4. The decision made from a field, the message, the detail or any kernel output.
5. A prop or a set without a product caller.
6. Any diff in `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `KNOWN-LIMITATIONS.md`.
7. Any text that says why an open is refused, names a download or a way, or claims a frequency or a timing.
8. A "try again" line, or any line not given by the human (ADV-2026-12-06-42 item 3).
9. An existing test edited to pass.

## §9. Gates

- **Architect form gate:**
  - §8, item by item;
  - docs/01 (no blocking change; the render only);
  - docs/02 and docs/10 (no wire change);
  - the seam rule: S-1 and S-2 from the wire fixture's bytes, and the product callers `AdmissionPanel` and `ConsolePanel`;
  - the operator-visible rule from `.claude/agents/architect.md`, verbatim: "Engine messages state engine facts; owners state consequences." The piece removes an owner's consequence line where that consequence did not happen.
- **Reviewer form gate:**
  - the form against the code at 4e422392 on PR 363's branch, where the form gates read the piece's files (ADV-2026-12-06-42 item 4);
  - every §4 name and mutation;
  - §2a's verbatim texts, byte for byte.
- **Build gates, both:** the full diff, and every §4 mutation observed by name.
- **Posture, at each gate:**
  - (a) docs/09: changes nothing. The diff is render conditions in three React files and their tests. It adds no input, output, file, process, network call or permission. This form's drafter did not read docs/09; the gates read it whole.
  - (b) ADR-019 and ADR-020: changes nothing. No data-plane code and no consumer admission are touched.
  - (c) the app's commands and capabilities: changes nothing. `src-tauri/` and `capabilities/` have empty diffs, and no command is newly called.
- **Suites, green first:**
  - `npm run verify` for the shell;
  - `verify-mutation` over §4;
  - CI's `node --test` scripts suite.
  - Whether `e2e/admission-remediation.mjs` is run once, as end-to-end evidence that kept guidance still shows at a dataset open, is the gates' decision (ADV-2026-12-06-42 item 8).
- **Operator:** no walkthrough row is added (ADV-2026-12-06-42 item 5). The human sees the block when AD2 is sat again.
- **Order:** the code is built on PR 363's branch as it then stands, and the piece merges after PR 363 (§9a; ADV-2026-12-06-42 item 10).
- **Classes this piece may need:**
  - 1, post-result;
  - 2, a deviation from P-1 or P-2;
  - 3, cite fixes;
  - 4, a mutation corrected after a gate finding;
  - 5, a scope narrowed by a ruling or a gate;
  - 8, a budget overrun;
  - 9, a scope addition (for example, a line the human gives at a sitting, ADV-2026-12-06-42 item 3).
  - Class 6 is for the short form only. Class 7 applies only if a sight row is added.
- **Declared gaps:**
  - this project runs nothing on a real online-only file (ADV-2026-12-06-34 item 6);
  - no test drives a refusal before admission through the real kernel and the real shell together; the seam is the fixture's code;
  - macOS and Linux record no signal before admission (the kernel-half draft §2d; KNOWN-LIMITATIONS item 24, "The advisory source-change watch runs on Windows only."), so the two codes do not arise at an open there; the rule is the same on every platform;
  - `release/v0.2` is not read; whether it carries this piece is the human's decision.
- **After the merge:** none of the engine's or the kernel's owner's-index pointers changes. The shell's index, if it has one, is not lead-data's.

### §9a. The base branch

- **The base.** The base is PR 363's branch, `cut/relink-after-refusal`, at `4e422392454b1c1129dddf8401797b3597d759d8`.
  - It is chosen by the ledger's turn to merge. ADV-2026-12-06-39 item 7, verbatim: "it is read by the turn to merge that the ledger holds, not by pull request number or by draft state." ADV-2026-12-06-42 item 4 applies it.
  - The form gates read the piece's files at that commit.
  - ADV-2026-12-06-42 item 10, verbatim: "the form committed, both form gates, the code on PR 363's branch as it then stands. It merges after PR 363."
- **The other held branches** (ADV-2026-12-06-39 item 7, verbatim): "The other held branches that change its files take it with main at their own merge-in. Where one of them changes a line the piece changes, you tell me at that merge-in." So:
  - the other held branches that change the piece's files take the piece with main, each at its own merge-in;
  - where one of them changes a line the piece changes, the custodian tells the advisor at that merge-in.
- **The open PRs that change one of the piece's files.** This list is as the draft read it from the custodian's list of the open pull requests' shell source files; it was not read again for this form.
  - #373 `cut/a-second-save-is-announced` (draft): `AdmissionPanel.tsx`, `ConsolePanel.tsx`
  - #372 `cut/shell-migration-milestone-5-pr-a` (draft): `AdmissionPanel.tsx`, `ConsolePanel.tsx`
  - #371 `cut/identity-scan-refuses-a-null-by-name` (draft): `AdmissionPanel.tsx`, `RefusalBlock.test.tsx`, `ConsolePanel.tsx`
  - #370 `cut/b2-piece-1c-step-3-recovery-offer` (draft): `AdmissionPanel.tsx`, `RefusalBlock.test.tsx`
  - #369 `cut/text-id-reopen-with-a-recorded-declaration` (draft): `AdmissionPanel.tsx`, `RefusalBlock.test.tsx`, `ConsolePanel.tsx`
  - #368 `cut/shell-scale-display` (draft): `AdmissionPanel.tsx`, `RefusalBlock.test.tsx`, `ConsolePanel.tsx`
  - #366 `cut/partitioned-ordinal-refusal-opens-the-identity-form` (not draft): `AdmissionPanel.tsx`, `ConsolePanel.tsx`
  - #365 `cut/colour-by-refill-keeps-the-view` (draft): `AdmissionPanel.tsx`
  - #363 `cut/relink-after-refusal` (not draft): `AdmissionPanel.tsx`. This is the base.
- **Files and PRs with no overlap:**
  - No open PR changes `RefusalBlock.tsx` or `App.reopen.test.tsx`.
  - #364 lists no file under `frontends/shell/src`.
  - `formatRefusal.ts`, which this piece does not change, is changed by #366, #368, #369, #370 and #371 (invalidator 4).
- **The lines the piece changes, for the merge-in reads:**
  - in `AdmissionPanel.tsx`, the one `RefusalBlock` render;
  - in `ConsolePanel.tsx`, `ConsoleRow`'s class-a `RefusalBlock` render;
  - in `RefusalBlock.tsx`, the component's signature, its guidance line, the new set and the "At a reopen" paragraph;
  - and the two test files.

## §10. Amendments

*(opens empty; append-only)*

### Amendment 1 — 2026-12-07 — the two form gates' words as ADV-2026-12-07-03 chooses them. Items 1 to 3 and 10 are cite fixes, class 3. The other items are changes to the form's own declarations, written before any code and before any outcome, on a gate's finding

Made before any code, build or run, on the two form gates of this form at 232edca284edb5fbee231b45c9009c79ebd0a34a: the architect's report `state/consults/gates/2026-12-06-finding-d-shell-half-refusal-guidance-true-at-an-open-form-gate-architect.md` (gate-log row 1034, FAIL) and the reviewer's `state/consults/gates/2026-12-06-finding-d-shell-half-refusal-guidance-true-at-an-open-form-gate-reviewer.md` (row 1035, PASS WITH NOTES). The words are those the advisor's ruling ADV-2026-12-07-03 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-03-finding-d-shell-halfs-amendment-1-the-architects-nine-items-the-reviewers-item-2-and-an-eleventh.md`) chooses; no outcome has been seen. Items 1 to 9 are the architect's items 1 to 9, copied by script from its report, each Old checked by script to stand once in this form. Item 10 is the reviewer's item 2, copied by script from its report, its Old checked the same way. The reviewer's item 1 is not taken (the ruling's item 1). Item 11 is the custodian's, on the ruling's item 3. It touches §0 item 1, §2a, §3, §4 (S-3, S-4), §5 (its Grep and invalidators 1 and 4) and §8 items 1 and 6. No code exists, so it invalidates no work. Each New reads in place of its Old. The architect reads this amendment narrowly, whole, before code (the ruling's item 5).

1. §0 item 1. Old: «A refused open mints no session and no generation, and sends no event. This is pinned by two kernel tests, both present at 4e422392:» New: «A refused open mints no session and no generation, and sends no event: in `kernel/src/skp.rs`, `SkpHost::open_dataset` returns the refusal on its `Watching` arm and on its `ChecksOnly` arm before `SessionRef::mint` and `mint_for_open` run. Kernel tests present at 4e422392 pin the refusal's code, the absent event and the absent catalog entry; none pins the absent generation, which the first test's own doc comment says stays unproven:»
2. §0 item 1. Old: «`kernel/tests/source_watch_ordering.rs::coverage_loss_refuses_with_its_own_code_never_source_changed` (the kernel's owner's index, the watcher-arming row).» New: «`kernel/tests/source_watch_ordering.rs::a_signal_recorded_before_a_checks_only_outcome_refuses_the_open` and `kernel/tests/source_watch_ordering.rs::a_coverage_loss_recorded_before_a_checks_only_outcome_refuses_with_its_own_code` (a `Change` or a `CoverageLost` recorded before a `ChecksOnly` outcome refuses the open with its own code, and leaves no catalog entry and no event). No test at 4e422392 records a `CoverageLost` before admission on the `Watching` arm; that arm builds its refusal with the same function, `engine_error_of_pre_admission_signal`, by the code.»
3. §2a. Old: «A coverage loss before admission refuses the open with this code (the second kernel test in §0 item 1).» New: «A coverage loss before admission refuses the open with this code (`a_coverage_loss_recorded_before_a_checks_only_outcome_refuses_with_its_own_code`, §0 item 1 as this amendment's item 2 reads it).»
4. §3. Old: «Inline `SkpError` values serve the other codes: `engine.source_coverage_lost` and the kept codes.» New: «The `engine.source_coverage_lost` value that S-1 and S-2 use takes its code and its message from `REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL` in `frontends/shell/src/testUtils/terminalShapes.ts`, the kernel's bytes pinned by `kernel/tests/typed_terminal_codes.rs::a_coverage_lost_pre_check_refusal_carries_its_typed_code_and_exact_text`, split at its first `": "`; its `fields` are empty, since the decision reads the code alone. Neither its code nor its message is typed by hand. Inline `SkpError` values serve the kept codes.»
5. §4, S-3. Old: «the mocked client's `openDataset` gains a refusal queue (a `mocks` field; it throws `SkpCallError` when one is queued)» New: «the mocked client's `openDataset` gains a refusal queue (a `mocks` field, emptied in `beforeEach`'s existing reset line, which is the harness and not a test under §8 item 9 or invalidator 6; it throws `SkpCallError` when one is queued)»
6. §4, S-4. Old: «| fails at the `open_dataset` row | `ConsolePanel` passes» New: «| fails at the `open_dataset` row, whose assertion runs first; each row is found by its command and its refusal code, since `consoleRecorder` still holds T-11's rows | `ConsolePanel` passes»
7. §5, invalidator 1. Old: «1. a string is added or reworded, or `formatRefusal.ts` is changed;» New: «1. a user-visible string is added or reworded, or `formatRefusal.ts` is changed;»
8. §8 item 1. Old: «1. A string added or changed, or any diff in `formatRefusal.ts`.» New: «1. A user-visible string added or changed, or any diff in `formatRefusal.ts`. The two code literals of `SESSION_ENDED_GUIDANCE_CODES` and its doc comment are not user-visible strings.»
9. §8 item 6. Old: «6. Any diff in `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `KNOWN-LIMITATIONS.md`.» New: «6. Any diff in `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `KNOWN-LIMITATIONS.md` made by the piece's own commits: read from the PR 363 commit the code is built on to the piece's head until PR 363 merges, and as `origin/main...HEAD` after it.»
10. §5's Grep also finds two records. Read "Outside `frontends/shell/src` and `frontends/shell/e2e`, the same Grep, together with the two guidance texts, finds `frontends/shell/MANUAL-WALKTHROUGH.md` alone." as "Outside `frontends/shell/src` and `frontends/shell/e2e`, the same Grep, together with the two guidance texts, finds `frontends/shell/MANUAL-WALKTHROUGH.md` and two records under `state/consults/` (`2026-11-24-shell-migration-milestone-5-pr-a-re-sweep-at-the-base-architect.md`, `2026-11-21-b2-piece-1c-save-and-reopen-p6-strings-inventory-evidence-reader-report.md`), which hold no behaviour and are not edited."
11. **§5, invalidator 4, its second bullet, and the steps after a stop** (ADV-2026-12-07-03 item 3, reading with ADV-2026-12-06-43 item 6; the custodian's words). The stop holds for every file this form quotes or changes, not for the five files and `formatRefusal.ts` alone: the worker also stops if, when the code is built on PR 363's branch as it then stands, any file listed below differs from 4e422392 in a place this form quotes or changes. After such a stop, lead-data reads the form against the new commit, the difference is an appended amendment, and both gates read that amendment narrowly before the code goes on. The list is made by script from this form at 232edca284edb5fbee231b45c9009c79ebd0a34a: every name in backticks that ends in a file extension, resolved against the tree at 4e422392, a bare name when exactly one path in that tree ends with it (24 files):
    - `.claude/agents/architect.md`
    - `KNOWN-LIMITATIONS.md`
    - `engine/src/error.rs`
    - `frontends/shell/MANUAL-WALKTHROUGH.md`
    - `frontends/shell/e2e/admission-remediation.mjs`
    - `frontends/shell/e2e/source-changed.mjs`
    - `frontends/shell/e2e/source-watch-idle.mjs`
    - `frontends/shell/src/App.lateResult.test.tsx`
    - `frontends/shell/src/App.reopen.test.tsx`
    - `frontends/shell/src/App.test.ts`
    - `frontends/shell/src/App.tsx`
    - `frontends/shell/src/admission/AdmissionPanel.tsx`
    - `frontends/shell/src/admission/RefusalBlock.test.tsx`
    - `frontends/shell/src/admission/RefusalBlock.tsx`
    - `frontends/shell/src/admission/formatRefusal.test.ts`
    - `frontends/shell/src/admission/formatRefusal.ts`
    - `frontends/shell/src/canvas/HoverReadoutView.tsx`
    - `frontends/shell/src/console/ConsolePanel.tsx`
    - `frontends/shell/src/project/openProject.ts`
    - `frontends/shell/src/project/reopenNotices.ts`
    - `kernel/src/skp.rs`
    - `kernel/tests/source_watch_ordering.rs`
    - `protocol/skp/SKP-V0.md`
    - `protocol/skp/tests/data/v0-error-source_changed.json`
  Names the script could not resolve to one file at 4e422392 (the count of paths found in brackets), which the worker reads by hand at the same point: `state/consults/2026-12-06-finding-d-shell-half-the-forms-text-lead-datas-changes-from-the-draft-base-against-main-and-one-open-point.md` (0), `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-42-finding-d-shell-half-the-draft-committed-as-the-form-with-the-advisors-answers-on-pr-363s-branch.md` (0), `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-39-pr-370s-c-1-is-code-the-query-issued-once-after-the-last-filter-step-and-the-first-held-branch-by-the-turn-to-merge.md` (0), `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-35-no-second-start-in-the-sitting-folder-its-start-void-finding-d-the-three-ways-the-shell-half-its-own-node.md` (0), `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md` (0), `state/consults/2026-12-06-finding-d-the-three-ways-read-again-with-the-labs-leads-architect.md` (0), `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-37-for-the-humans-approval-whether-rule-4-of-the-watcher-brief-is-narrowed-so-the-open-is-tried-once-more-not-the-humans-words.md` (0), `state/drafts/2026-12-06-finding-d-shell-half-refusal-guidance-true-at-an-open-full-form-lead-data-draft.md` (0), `state/drafts/2026-12-05-open-tried-once-more-after-a-notification-before-admission-form-lead-data-draft.md` (0).

### Amendment 2 — 2026-12-07 — a declaration before code, written before any code and before any outcome on a gate's finding: the architect's four pairs from its narrow read of Amendment 1, as ADV-2026-12-07-07 rules them

Made before any code, build or run, on the architect's narrow read of Amendment 1, `state/consults/gates/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-amendment-1-narrow-read-architect.md` (gate-log row 1036, FAIL), and the advisor's ruling ADV-2026-12-07-07, `state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-07-finding-d-shell-halfs-amendment-2-the-architects-four-pairs-a-declaration-before-code-and-g3s-commit-as-read.md`. Items 2 to 5 are the architect's findings E-A (its two pairs), F-2 and F-3, copied by the custodian's script from that report as it gives them; the same script checked that each Old stands once in this form above, and found the item of Amendment 1 it stands in. They are the architect's wording, not the human's. In item 4's New, the words this amendment, item 4 and item 6 name Amendment 1 and its items, as the architect wrote them of it. No outcome has been seen. Nothing above is edited.

1. **The label** (ADV-2026-12-07-07 item 2). Items 1, 2 and 10 of Amendment 1 are read under this amendment's label, as declarations before code, written before any code and before any outcome on a gate's finding, and not as class 3. Amendment 1's heading stands as it landed.
2. Amendment 1 item 1 (E-A). Old: «none pins the absent generation, which the first test's own doc comment says stays unproven:» New: «the absent generation is pinned on the `Watching` arm for a `CoverageLost` alone, by the in-crate test `kernel/src/skp.rs`, `tests::a_coverage_loss_racing_admission_refuses_with_its_own_code_and_leaves_no_mark` (K15), which also pins the code, the absent catalog entry, the absent invalidated mark and the absent event; for a `Change`, and on the `ChecksOnly` arm, no test pins it, and the first test's own doc comment says that clause stays unproven there:»
3. Amendment 1 item 2 (E-A). Old: «No test at 4e422392 records a `CoverageLost` before admission on the `Watching` arm; that arm builds its refusal with the same function, `engine_error_of_pre_admission_signal`, by the code.» New: «On the `Watching` arm, K15 (§0 item 1) records a `CoverageLost` before admission and pins its code; that arm builds a recorded signal's refusal with the same function, `engine_error_of_pre_admission_signal`, and with no signal recorded it refuses as `engine.source_coverage_lost` with a detail of its own, by the code.»
4. Amendment 1 item 11 (F-2). Old: «(24 files):» New: «(24 files), and with them three the form names by symbol or that this amendment adds, `frontends/shell/src/console/recorder.ts` (`consoleRecorder`, §4 S-4, item 6), `frontends/shell/src/testUtils/terminalShapes.ts` and `kernel/tests/typed_terminal_codes.rs` (item 4), 27 in all:»
5. Amendment 1 item 11 (F-3). Old: «which the worker reads by hand at the same point:» New: «which are records and rulings on main that no path at 4e422392 holds, so PR 363's branch moving cannot change them and the stop does not compare them:»
6. **What follows** (ADV-2026-12-07-07 item 3). The architect reads this amendment narrowly, its four pairs alone, before any code: its last verdict on this form, gate-log row 1036, is a FAIL, which cannot stand when the code starts. If the read holds, the code starts on PR 363's branch at once, built on this form with Amendments 1 and 2; the stop of Amendment 1 item 11, as items 4 and 5 read it, runs at the build's start.

### Amendment 3 — 2026-12-07 — post-result amendment, written after the piece's first red run, on the architect's finding D-1 in its narrow read of Amendment 2: one pair in Amendment 2 item 3's New, as ADV-2026-12-07-08 item 4 rules it

A post-result amendment: it is written after an outcome of the piece was seen (the first red run of S-1 to S-4, at commit c503455e on the piece's branch), on the architect's finding D-1 in its narrow read of Amendment 2, `state/consults/gates/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-amendment-2-narrow-read-architect.md` (gate-log row 1037, PASS WITH NOTES), and the advisor's ruling ADV-2026-12-07-08, `state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-08-finding-d-shell-halfs-red-run-void-for-s-2-and-s-3-one-run-after-the-generator-and-d-1-as-amendment-3.md`. It touches no test, prediction, invalidator or code. The pair is the architect's wording, not the human's, copied by the custodian's script from that report as it gives it; the same script checked that its Old stands once in this form above, in Amendment 2 item 3's New. It has no narrow read (ADV-2026-12-07-08 item 4): both build gates read the form whole. Nothing above is edited.

1. Amendment 2 item 3's New (D-1). Old: «and with no signal recorded it refuses as» New: «and when it refuses with no signal recorded after the watch is dropped, it refuses as»

### Amendment 4 — 2026-12-07 — post-result amendment, written after the piece's outcomes were seen (its red and green runs and both build gates at 8e90e4cd), on the architect's finding D-3 in its build gate: one pair in §2e's first paragraph, as ADV-2026-12-07-15 item 6 rules it

A post-result amendment: it is written after the piece's outcomes were seen (S-1 to S-4 red at c503455e, commit C 8e90e4cd green, and both build gates' reports at 8e90e4cd), on the architect's finding D-3 in its build gate, `state/consults/gates/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-build-gate-architect.md` (gate-log row 1040, PASS WITH NOTES), and the advisor's ruling ADV-2026-12-07-15, `state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-15-g3-a-map-of-size-0-way-a-pr-397s-comment-words-and-pr-363-first.md`, item 6. It touches no test, prediction or code. The Old is the form's text as committed; the New is the architect's words, not the human's.

1. §2e, its first paragraph (D-3). Old: «At Open project it also shows the owner line.» New: «At Open project the panel's block also shows the owner line; the Console's `open_project` row shows none.»

### Amendment 5 — 2026-12-07 — the closing amendment, after both build gates (PASS WITH NOTES) and the merge-in of main: references and hashes only, with the record ADV-2026-12-07-08 item 3 and ADV-2026-12-07-10 item 4 ask for

*Written by the custodian after the piece's outcomes were seen: a post-result amendment (class 1). References and hashes only, under the record cap; nothing in §1 to §9 changes.*

1. **The commits** on `cut/finding-d-shell-half-refusal-guidance-true-at-an-open`, over the base `4e422392454b1c1129dddf8401797b3597d759d8` (§9a):
   - S-1 to S-4, red first, with S-1b: `c503455e0ff073778ff66b4195422f2e32f2ecaf`;
   - the change, commit C: `8e90e4cd6b34c4a24daff7cec76f063ac5fe0da8`;
   - the build gates' comment words (ADV-2026-12-07-15 items 3 to 5), with no gate read: `3e94e6686c4288d7a35c3a1e59ec5e7d5398e26c`;
   - main at `844811e7c34d32065303fbdbbb7c5515d92250ab` taken in after PR 363 merged, with no conflict: `7a1ee0d8b14ec0ab4c5e9c9e1bd5e5a4821fc22a`.
2. **The final figure (§7)**, by `git diff --numstat 4e422392 3e94e668`, insertions plus deletions: `RefusalBlock.tsx` 13; `AdmissionPanel.tsx` 2; `ConsolePanel.tsx` 2; product 17; `RefusalBlock.test.tsx` 59; `App.reopen.test.tsx` 42; tests 101; total 118 across 5 files. Each is inside its declared range; no class 8.
3. **The first red run and the two stops (ADV-2026-12-07-08 item 3; ADV-2026-12-07-10 item 4).** The first red run at `c503455e` did not load one file, `App.reopen.test.tsx`, because `src/generated/NOTICE.txt` was missing, so S-2 and S-3 ran nothing there; S-1 and S-4 were red and S-1b green, and those stand as the first run of those rows. The notice generator, run alone next, failed for want of the viewer's build. The two stops are one harness fault of the brief in two steps, with no test outcome in either. S-2 and S-3 were first run at `c503455e` after the preparation of ADV-2026-12-07-10 item 2, and each failed at its named assertion. The first and third code worker reports give both runs' lines (item 7).
4. **The mutations:** M1 to M5 each made its test fail at `8e90e4cd` (the third code worker report); the reviewer's build gate observed each failing its row by name there and ran `verify-mutation`: PASS.
5. **The gates:** the architect's build gate, PASS WITH NOTES (gate-log row 1040), and the reviewer's, PASS WITH NOTES (row 1041), both at `8e90e4cd`; their words as ADV-2026-12-07-15 chooses them (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-15-g3-a-map-of-size-0-way-a-pr-397s-comment-words-and-pr-363-first.md`): in `3e94e668`, and D-3 as Amendment 4; D-4 a note; no e2e run (item 7). The merge-in's narrow read at `7a1ee0d8`: HOLDS (row 1044).
6. **The checks at `7a1ee0d8`:** the pull request's 10 checks, each completed with success (gh, read before 2026-12-07T06:52:32Z): cfg boundary (PORTABILITY R2); every commit is signed off; no profile path in the range; ported-notices; ported-notices; tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing); tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing); test · verify:plan · queue/site drift; typecheck · build · vitest · cargo test; typecheck · build · vitest · cargo test.
7. **The evidence**, each by its path, the commit that filed it, and the sha256 of its bytes as filed:
   - `state/consults/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-code-worker-report.md`, filed at `4d456ab44b5fb5a3cbfeb50f6bbfe3ba2e3331a9`, sha256 `43740e55fd3ecf1b8d1ced721d506ef90969b2a0a9a3e10e493ca5d19d043915`;
   - `state/consults/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-code-worker-report-2.md`, filed at `4d456ab44b5fb5a3cbfeb50f6bbfe3ba2e3331a9`, sha256 `dd38a3f0ed9f5f0f9904e6e5ea5eb7e9cc2683d7e8e912533aa27f2dc44159a1`;
   - `state/consults/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-code-worker-report-3.md`, filed at `4d456ab44b5fb5a3cbfeb50f6bbfe3ba2e3331a9`, sha256 `b7aaf8de2dec06fb4d7c7d5703d074a413e0c7d1ceac7716f48d71c5594bf769`;
   - `state/consults/gates/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-build-gate-architect.md`, filed at `722b2804c279ca21b38da6723ad9155918070a0e`, sha256 `c3f424823d1b7c8793be5734ba7e14a8ffe9593bc006cf3bfe504f6e0b244962`;
   - `state/consults/gates/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-build-gate-reviewer.md`, filed at `722b2804c279ca21b38da6723ad9155918070a0e`, sha256 `1d79aa1726260b395543e08e7cba1a957a08e38fe908d148858c5387b8b8b48d`;
   - `state/consults/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-comment-words-worker-report.md`, filed at `722b2804c279ca21b38da6723ad9155918070a0e`, sha256 `f83d40b4615027373862960a8a6f3d07567f9a58d9c39f4322f3f0c5420e88a8`;
   - `state/consults/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-main-in-844811e7-worker-report.md`, filed at `c2a9a88fc958251266e4a6aebc5e1af387a6586d`, sha256 `b4dc6ee8f1cb6b4d24789d41d86e608a7f0378a30f39347ec53a5b9ad147660c`;
   - `state/consults/gates/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-main-in-7a1ee0d8-reviewer-narrow-read.md`, filed at `c2a9a88fc958251266e4a6aebc5e1af387a6586d`, sha256 `a1a33ce7684859b23ed2ce9fe59d611dc0fc0fa8e4e19d836d9b5771446e5a43`.

Read the last amendment first.

Nothing above is edited.
