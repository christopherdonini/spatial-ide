**A lead, not gate evidence:** the human's message of 2026-12-05, item 5, says of these reports that they are leads, not gate evidence.
*Custodian's filing note (2026-12-06): a Claude Platform session's report, filed as a consult under the human's message to the custodian and the advisor of 2026-12-05 (`state/directives/2026-12-05-the-humans-message-to-the-custodian-and-the-advisor-six-platform-runs-items-1-and-2-run-now-for-their-reports-only.md`, item 5) and the advisor's ruling ADV-2026-12-05-31, item 1 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-31-the-platform-reports-filed-now-the-two-nodes-close-on-their-reports-the-code-review-trial-runs-before-the-gates.md`); a reading and not Authority. Until the advisor has read it, no brief of a gate, a worker or a tester names it or carries a line of it (ADV-2026-12-05-31 item 2). Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-05/CONSULT-WEAKENED-ASSERTIONS-AND-REPEATING-FINDINGS-2026-12-05.md` (30728 bytes, sha256 cb7ff6acc898d37c6b6e1c2e7a2ba03eaaadefd541e51862165cf1ad50ed4e50; modified 2026-12-05T19:01:07Z), named in that folder's INDEX.md (2872 bytes, sha256 3eef9e62783b0251b8e5929bb23dea1eeaa9b46cc6130cdd4aa920270b70adf7) as run 4: session sesn_01CsHvVKPfvP6yK5pBYwg995, agent spatial-ide-drift-sweeper (claude-fable-5-2, effort high), US$ 7.40, 848 s active, ended on end_turn. Main was at 710cfbc4 and release/v0.2 at 7402b645 when the runs started (INDEX.md); the commits it read are those its own first lines name. The file's own provenance paragraph comes first under its title; below the rule the file is unchanged, byte for byte. Its consult node closes on it by the advisor's ruling after the advisor has read it, done with this path if it gives what the item asks for, or kept proposed with what is left (ADV-2026-12-05-31 item 3). No node is written from it alone. Its 9 rooted path:line cites all hold on main by my script's count, by line bounds; what they point to on main may differ from the commits it read.*

---

# Consult: weakened assertions in the shell migration's tests, and repeating gate findings, 2026-12-05 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-drift-sweeper` version 2, system prompt replaced for the session (SYSTEM-OVERRIDE in REQUESTS.md)) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 710cfbc4 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01CsHvVKPfvP6yK5pBYwg995) through the platform API at 2026-12-05T18:23Z at the human's request and fetched the agent's one final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$7.40 of a US$28.00 limit, 848 active seconds. The request is in `REQUESTS.md` (run 4). The report below the rule: 29662 bytes, sha256 8765c398c2ca38885024241640011abaffb34fad014cff686c0c461a97d30445. It is a reading and a lead, not a gate and not a ruling.

---

Checked out: `710cfbc4f9bbf02f0dbc3b9ffd125d543fdbaaf4` (head of main, 2026-12-05). Read-only; nothing was pushed, opened, built or run.

# Consult: weakened assertions in the shell migration's tests, and repeating gate findings

## Summary

- **Part 1.** The eight milestone merges on main deleted no test file and renamed none. They changed 92 existing test files, which I split into 94 pairs (`regression.mjs` is three). Of these, 2 are weakened (one clear, one slight and a judgement call), 12 strengthened and 80 equivalent. Both weakened pairs are in milestone 1's ruled re-aims.
- **Milestone 5.** Main holds none of it: `origin/cut/shell-migration-milestone-5-pr-a` (260d81f1) and `-pr-b` (c903e6b3) are not ancestors of main, and no jobs or conditions file exists under `frontends/shell` at 710cfbc4. I did not read the two open branches.
- **Part 2.** Thirteen finding classes repeat on two or more pieces. Eleven could be caught by a script or grep of the kind already in `scripts/plan/`; two would need ESLint, which is not installed, so those are yours.

## Part 1. The pairs

### Method and limits

- For each merge I diffed its first parent against it with rename detection, over `frontends/shell/e2e/*.mjs`, `*.test.ts(x)`, `kernel/tests/*.rs` and `renderer/tests/*.rs`.
- I read every hunk that removes a line, in full for milestones 1 to 3 and with one-argument mechanical changes collapsed by script for milestone 4. I scanned added lines for skips, mocks, timeouts and loose matchers.
- I compared test names and counted `expect(` and `throw new Error(` on both sides. No name disappeared without a renamed successor in the same file, and no count fell in any file.
- No pair needed pairing by name or by assertion across files, because no file moved.
- Not covered: test files a milestone added, and test edits made by other pieces between the milestones.
- "Weakened" here means the successor passes on some product behaviour the old test failed on, whether or not a ruling allowed it.

### Deleted with no successor

None. `git diff -M --name-status --diff-filter=DR` gives nothing for test files in any of the eight merges.

### Weakened pairs and proposed nodes

**W1. `regression.mjs`, the refusal steps (`stepRefusal`, `ABSENTCRS′`). Confirmed by reading.**
- Old: no `.describe-summary` anywhere in the page after a refusal (`frontends/shell/e2e/regression.mjs:2293-2294` and `:2349-2350` @ 2bbc9fe4).
- New: none inside `.admission-panel` only (`frontends/shell/e2e/regression.mjs:2385-2386` and `:2441-2442` @ e7086242). It is the same at the head (`:2416-2417`, `:2504-2505` @ 710cfbc4).
- Kind: an assertion narrowed (your "assertion or case dropped").
- It was ruled: OPEN-1 (A) lets the Inspector keep the earlier dataset's summary (`governance/forms/frontends/SHELL-MIGRATION-MILESTONE-1-PREREGISTRATION.md:191` and `:429` @ 710cfbc4).
- Milestone 1 added a unit test of the new behaviour through the real App in jsdom (`frontends/shell/src/App.layout.test.tsx:457-465` @ e7086242).
- What is lost: on real WebView2, nothing checks what the Inspector's summary shows after a refusal.
- **Proposed node.** Title: "e2e regression: after a refused open, the summary outside the Layers region is the earlier dataset's, or absent". File: `frontends/shell/e2e/regression.mjs`, in `stepRefusal` and `stepAbsentCrs`. Assertion to restore: read the text of `.describe-summary` outside `.admission-panel` before the refused open and again after; the two must be equal, and null when there was none before. Keep the Layers-region check.

**W2. `pan-anchor.mjs`, paint-vs-event at the small window. Facts confirmed by reading; the class is a judgement call.**
- Old: drags of ±250 px at both window sizes (`frontends/shell/e2e/pan-anchor.mjs:189` @ 2bbc9fe4).
- New: `Math.min(250, …)`, which is 85 px at the 328 px box and 250 px at the large one (`frontends/shell/e2e/pan-anchor.mjs:236-237` @ e7086242).
- The tolerance is 4.0 px on both sides (`:45`). The same 4 px is now 4.7% of the drag at the small window, against 1.6% before.
- Kind: a tolerance widened in effect, at one of two window sizes.
- Decision A allowed a re-aim to change a distance (`state/directives/2026-10-08-decisions-a-b-c.md:8-9` @ 710cfbc4). The recorded mutation (a 10% trace scale) still fails at 85 px, by the file's own comment.
- **Proposed node, only if you read this as weakened.** Title: "pan-anchor: state the paint-vs-event bound as a share of the drag at the small window". File: `frontends/shell/e2e/pan-anchor.mjs`. Assertion to restore: the old sensitivity, a residual of at most 1.6% of the drag; or a recorded sentence that 4 px over 85 px is accepted. I could not run it, so whether the centroid read is steady enough for a tighter bound is not known.

### Changes of your six kinds that I did not class as weakened

All confirmed by reading; listed so you can overrule.

| Kind | Where | Why I classed it equivalent |
|---|---|---|
| Tolerance | FIND′ floor: `filter-panel.mjs:374` @ 2bbc9fe4 → `:387-390` @ e7086242 | 0.5% became about 0.08% on the 668 × 730 map. The floor keeps the same ratio (0.354) to the pixel count the canvas width predicts, and a blank canvas still fails by its recorded mutation. |
| Retry | A9′: `regression.mjs:823-826` and `:856-872` @ 2bbc9fe4 → `:875-877` @ e7086242 | The stop after two declines is gone, and the search goes to the next zoom notch only when the product shows its named refusal. It still passes only on a confirmed id. Ruled by Decision A. |
| Timeout lengthened | `pan-anchor.mjs:103` @ e7086242 | `setCam` waits up to 5 s more for the view-state line. It is a harness wait, not an assertion's bound. |
| Skip added | EXPORT-TODAY: `selection.mjs:66` @ 8b045446 → `:800-801` @ 71fd2c4f | The step now prints SKIP and runs only with `SELECTION_EXPORT_TODAY=1`. It recorded and asserted nothing; E-ASK and E-ASK-STATEMENT assert the behaviour that replaced it. |
| Ignored test added | `kernel/tests/manual_walkthrough_fixtures.rs` @ 1b6b04a6 | One new `#[ignore]` fixture generator, 21 → 22, in the file's existing pattern. No existing test was changed. |
| Exemption list grew (not one of the six) | `soleCaptureSite.test.ts:60` @ e7086242; `surfaceCompleteness.test.ts:270` @ b8c19acf → `:272` @ 1d2d4af9 | One file joins the record-site allow-list; the style rows allowed outside class A go from 1 to 3. Both stay exact lists. |
| Fake replacing the real producer | none found | No changed file gained a new `vi.mock`, and no fixture loaded from a file was swapped for a hand-built one. |

### The table

Each pair is the same path on both sides: old at the merge's first parent, new at the merge. `E/` is `frontends/shell/e2e/`, `S/` is `frontends/shell/src/`. "tests" counts `it`/`test`/`describe` names and "expect" counts `expect(` calls, both by script.

**Milestone 1, PR #195: old @ 2bbc9fe4, new @ e7086242**

| Pair | Class | Kind | Evidence |
|---|---|---|---|
| `E/console.mjs` | equivalent | none | +9 −0: one click on the Style tab before CLASSC′'s fill, one click back |
| `E/filter-panel.mjs` (FIND′) | equivalent | tolerance rescaled | see the table above |
| `E/pan-anchor.mjs` | weakened (slight) | tolerance widened in effect | W2 |
| `E/regression.mjs` (A9′) | equivalent | retry across notches | see the table above |
| `E/regression.mjs` (K6) | strengthened | none | case (v) also fails on any camera-settle re-pick line (`:1673`); case (ii) zooms in two more notches first (`:1079`) |
| `E/regression.mjs` (refusal steps) | weakened | assertion narrowed | W1 |
| `E/source-changed.mjs` | equivalent | none | selector `.canvas-status-stack` → `.attention-strip`; the pan now crosses the whole dataset; throws 38 → 38 |
| `E/source-watch-idle.mjs` | equivalent | none | the same one-selector rename (`:248`) |
| `E/style.mjs` | equivalent | none | +3 −0: one click on the Style tab |
| `S/console/soleCaptureSite.test.ts` | equivalent | allow-list +1 | `:60` |
| `S/publish/PublishPanel.test.ts` | equivalent | none | exact string "Publish…" → "Export interactive map…" (`:458`) |

**Milestone 2 phase A, PR #212: old @ 3bd13994, new @ 6670f4fb.** No existing test file was changed, deleted or renamed; every test file in it is new.

**Milestone 2 phase B, PR #217: old @ 8b045446, new @ 71fd2c4f**

| Pair | Class | Kind | Evidence |
|---|---|---|---|
| `E/selection.mjs` | equivalent | skip added to a record-only step | see the table above; expect 0 → 86 |
| `S/App.layout.test.tsx` | equivalent | none | three exact arrays each gain the Feature tab |
| `S/admission/AdmissionPanel.test.ts` | equivalent | none | +26 −0; tests 41 → 43 |
| `S/canvas/pickResolution.test.ts` | equivalent | none | +29 −0; tests 68 → 71 |
| `S/layout/actionRegistry.test.ts` | strengthened | none | exact id list 4 → 8; tests 29 → 42 |
| `S/workspace/viewTransitions.test.ts` | strengthened | none | union test: 2 exact names → 9, each also applied |
| `S/workspace/workspaceState.test.ts` | equivalent | none | +67 −0; tests 8 → 14 |

**Milestone 3 PR A, PR #233: old @ 6b829c08, new @ 116ecb3e**

| Pair | Class | Kind | Evidence |
|---|---|---|---|
| `S/layout/actionRegistry.test.ts` | strengthened | none | exact id list 8 → 11; the "letter outside" probe moves from k to x because K became a chord (`:50` → `:51`) |

**Milestone 3 PR B, PR #234: old @ 07bb9085, new @ 45a5a5cd**

| Pair | Class | Kind | Evidence |
|---|---|---|---|
| `E/command-bar.mjs` | equivalent | none | removed lines are header comment and import only; throws 31 → 62 |
| `S/App.command.test.tsx` | equivalent | none | the 14 old tests stay; existing mocks gain switches; tests 14 → 25, expect 66 → 121 |
| `S/command/commandDraft.test.ts` | equivalent | none | UC1's loop is limited to words that take nothing (`:28`); `/filter` gets its own test |
| `S/layout/actionRegistry.test.ts` | strengthened | none | exact id list 11 → 12 |
| `S/workspace/viewTransitions.test.ts` | strengthened | none | union 9 → 10 exact names |
| `S/workspace/workspaceState.test.ts` | equivalent | none | +17 −0 |

**Milestone 4 PR A, PR #246: old @ 33578f46, new @ 1b6b04a6.** All 22 are equivalent, kind none.

| Pair | Evidence |
|---|---|
| `S/App.command.test.tsx` | 2 lines: the click payload gains `row: null` |
| `S/App.selection.test.tsx` | 1 line, the same |
| `S/canvas/WorkingCanvas.wiring.test.tsx` | one `decodeBatch` call gains a trailing `null` |
| `S/canvas/buildLayers.test.ts` | three `decodeBatch` calls gain `null`; expect 117 → 117 |
| `S/canvas/clickPick.test.ts` | +18 −0; tests 15 → 16 |
| `S/canvas/decodeBatch.test.ts` | every call gains `null`; tests 13 → 15, expect 91 → 102 |
| `S/canvas/highlightLayers.test.ts` | +3 −0: fixtures gain `attributes: null` |
| `S/canvas/limits.test.ts` | +42 −0; tests 4 → 6 |
| `S/canvas/pick.test.ts` | three calls gain `null`; expect 60 → 60 |
| `S/canvas/residentSet.test.ts` | +1 −0: fixture field |
| `S/canvas/tileIngest.test.ts` | imports; tests 31 → 33 |
| `S/canvas/tileResidentSet.test.ts` | imports; tests 56 → 60 |
| `S/feature/FeatureTab.test.tsx` | fixture gains `row: null`; tests 10 → 11 |
| `S/residency/candidateArmSession.test.ts` | every session start gains `columns`; two exact-argument assertions gain a sixth `null`; tests 100 → 101 |
| `S/skp/client.test.ts` | calls gain two `null`s; one test renamed with the same two assertions; tests 12 → 13 |
| `S/streaming/tileViewportStreamManager.test.ts` | +13 −0; tests 68 → 69 |
| `S/streaming/viewportStreamManager.test.ts` | constructors gain `columns: null`; two exact-argument assertions gain a sixth `null`; tests 48 → 49 |
| `S/workspace/scope.test.ts` | 1 line: `row: null` |
| `S/workspace/selection.test.ts` | 2 lines, the same |
| `S/workspace/viewTransitions.test.ts` | 3 lines; one exact `toEqual` gains `row: null` |
| `kernel/tests/manual_walkthrough_fixtures.rs` | +82 −0: the new ignored generator noted above |
| `renderer/tests/style_shell_agreement.rs` | a doc comment only; asserts 6 → 6 |

**Milestone 4 PR C, PR #253: old @ 7228b715, new @ edf6bfa9.** All 28 are equivalent, kind none.

| Pair | Evidence |
|---|---|
| `S/App.attributes.test.tsx` | canvas stand-in gains `residentIdsStreamedUnder`; one call gains `null` |
| `S/App.command.test.tsx` | the same stand-in line; two click payloads gain `filter: null` |
| `S/App.lateResult.test.tsx` | the stand-in line; `onBatch` gains a fourth argument |
| `S/App.layout.test.tsx` | +1 −0: the stand-in line |
| `S/App.recording.test.tsx` | +1 −0: the stand-in line |
| `S/App.selection.test.tsx` | the stand-in line; one click payload gains `filter: null` |
| `S/App.test.ts` | `onBatch` calls gain `null`; one exact `pushBatch` assertion gains the argument; tests 88 → 89 |
| `S/App.workspace.test.tsx` | +1 −0: the stand-in line |
| `S/attributes/values.test.ts` | two calls gain `null` |
| `S/canvas/WorkingCanvas.wiring.test.tsx` | calls gain `null`; tests 19 → 21 |
| `S/canvas/buildLayers.test.ts` | fixtures gain `filter: null`; expect 117 → 117 |
| `S/canvas/clickPick.test.ts` | the same; tests 16 → 17 |
| `S/canvas/decodeBatch.test.ts` | every call gains a second `null`; expect 102 → 102 |
| `S/canvas/highlightLayers.test.ts` | three fixtures gain `filter: null` |
| `S/canvas/limits.test.ts` | one call gains `null` |
| `S/canvas/pick.test.ts` | fixture and two calls gain `null` |
| `S/canvas/residentSet.test.ts` | one fixture line |
| `S/canvas/tileIngest.test.ts` | fixtures gain `filter: null`; tests 33 → 35 |
| `S/canvas/tileResidentSet.test.ts` | the same; tests 60 → 61 |
| `S/feature/FeatureTab.test.tsx` | one call gains `null` |
| `S/feature/clickEffect.test.ts` | calls gain `null`; tests 2 → 3 |
| `S/layout/StudioLayout.test.tsx` | +1 −0: fixture key `"activity.table": null` |
| `S/residency/candidateArmSession.test.ts` | two exact `pushTileBatch` assertions gain a fifth `null`; tests 101 → 102 |
| `S/streaming/tileViewportStreamManager.test.ts` | two exact `onBatch` assertions gain `null`; tests 69 → 70 |
| `S/streaming/viewportStreamManager.test.ts` | the same; tests 49 → 50 |
| `S/workspace/scope.test.ts` | one helper line gains `row: null, filter: null` |
| `S/workspace/selection.test.ts` | a member is now `{bounds, row, filter}`; UB1 reads `.bounds` (`:62` → `:66`), and the new PC-U3 asserts row and filter (`:291-297`); tests 18 → 20 |
| `S/workspace/viewTransitions.test.ts` | one sample gains the two fields |

**Milestone 4 PR B, PR #327: old @ b8c19acf, new @ 1d2d4af9**

| Pair | Class | Kind | Evidence |
|---|---|---|---|
| `S/App.lateResult.test.tsx` | equivalent | none | the events mock now keeps its listener; tests 23 → 24 |
| `S/App.test.ts` | strengthened | none | hover `{kind}` → `{kind, reason}` in two exact assertions; tests 89 → 90 |
| `S/attributes/values.test.ts` | equivalent | none | import only; tests 3 → 5 |
| `S/canvas/HoverReadoutView.test.tsx` | strengthened | none | new test pins words of both session-ended sentences; old tests gain the reason field |
| `S/canvas/WorkingCanvas.test.ts` | equivalent | none | one fixture gains `fillMatch: null` |
| `S/canvas/buildLayers.test.ts` | equivalent | none | imports only; tests 36 → 40 |
| `S/canvas/limits.test.ts` | equivalent | none | three calls gain `null`; tests 6 → 7 |
| `S/canvas/pick.test.ts` | strengthened | none | the latch takes and returns the reason; tests 16 → 17 |
| `S/console/surfaceCompleteness.test.ts` | equivalent | exemption list 1 → 3 | `:270` → `:272` |
| `S/feature/FeatureTab.test.tsx` | equivalent | none | compares with `sessionEndedText("source-changed")` in place of the old constant; tests 11 → 12 |
| `S/feature/clickEffect.test.ts` | equivalent | none | two calls: `false` → `null` |
| `S/layout/StudioLayout.test.tsx` | equivalent | none | +67 −0; tests 10 → 13 |
| `S/layout/actionRegistry.test.ts` | strengthened | none | exact id list 13 → 15 |
| `S/streaming/viewportStreamManager.test.ts` | strengthened | none | `setHover` asserted with `reason: "coverage-lost"` (`:921`) |
| `S/style/document.test.ts` | strengthened | none | `.literal` → whole `fill_color` object; "never a match" is renamed and scoped to no `fillMatch` (`:66` → `:67`) because the shell now writes a match; the new PB-U1 pins the literal document byte for byte |
| `S/workspace/selection.test.ts` | equivalent | none | actions gain `reason`; tests 20 → 21 |
| `S/workspace/viewTransitions.test.ts` | equivalent | none | one fixture gains `fillMatch: null`; tests 11 → 15 |
| `S/workspace/workspaceState.test.ts` | equivalent | none | one action gains `reason`; tests 16 → 18 |
| `renderer/tests/style_agreement.rs` | equivalent | none | +49 −0: one new test; its data file `renderer/tests/data/style-agreement.json` is +12 −0 |

## Part 2. Finding classes that repeat on two or more pieces

### What I read

- All 604 architect and reviewer reports dated 2026-10-11 or later, by script: it pulled 2,373 finding lead lines from 454 of them.
- I read about 250 of those leads myself, most recent first, and every line cited below.
- I did not read each report whole. 150 reports gave no lead under my pattern; some have no findings, and some may use a layout the pattern missed.
- The 77 worker and tester files in the folder are not gate reports and were not read.
- Every cited finding is confirmed by reading its lead lines. How far a class reaches beyond the cited pieces is only suspected.
- Product-logic findings (lock order, a wrong branch) repeat too, but share no mechanical shape, so they are not listed.

`G/` is `state/consults/gates/`; every cite is @ 710cfbc4. The existing checks I build on are `verify-cites`, `verify-quotes`, `verify-test-claims` and `verify-mutation` under `scripts/plan/` (`.github/workflows/governance-ci.yml:154-161`). ESLint is not among the shell's dev dependencies (`frontends/shell/package.json:72-78`).

### The list

1. **A count stated in words differs from the tree.**
   - Pieces: shell-e2e-publish-audit-log-follows-app-dirs (`G/2026-12-04-shell-e2e-publish-audit-log-follows-app-dirs-build-gate-at-08023d87-reviewer.md:120`), table-max-attribute-bytes-measurement (`G/2026-12-05-table-max-attribute-bytes-measurement-form-gate-architect.md:160`), lines-class-budget-measurement (`G/2026-12-05-lines-class-budget-measurement-form-gate-reviewer.md:133`), slice-budgets-cancel-cells-on-trace-pair (`G/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-form-gate-reviewer.md:131`).
   - Check: CI script, no new tool. A form writes a checkable count as a command with its expected number, for example "callers of X: `git grep -c …` = 3". The script runs each tagged command at the head and fails on a mismatch. "This form is about N lines" becomes `wc -l` by the same script.

2. **A §7 ceiling is passed, or a file is outside Scope, and no class 8 line records it.**
   - Pieces: text-id-opens-for-the-session-by-row-position (`G/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-reviewer-run-part.md:214`), b2-piece-1c-step-3-recovery-offer (`G/2026-12-01-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-reviewer-run-part.md:184`), milestone 5 PR A (`G/2026-11-30-shell-migration-milestone-5-pr-a-build-gate-reviewer-attempt-2.md:253`), reload-asking-first-or-off-in-the-installed-build (`G/2026-11-28-reload-asking-first-or-off-in-the-installed-build-form-gate-architect.md:156`).
   - Check: CI script, no new tool. Parse the form's §7 rows, run `git diff --numstat <base>...HEAD`, and fail when a file or group is over its row, or has no row, unless an amendment line names it as class 8 or 9.

3. **A doc comment is made untrue by the change, often on a line the diff does not touch.**
   - Pieces: tile-issue-epoch-growth (`G/2026-12-05-tile-issue-epoch-growth-form-gate-architect.md:124`), e2e-suites-scratch-store (`G/2026-11-30-e2e-suites-scratch-store-correction-2-gate-at-dbe28c41-reviewer.md:131`), console-stream-lane (`G/2026-11-29-console-stream-lane-code-commit-f2788aa5-reviewer-narrow-read.md:99`), partitioned-ordinal-refusal-opens-the-identity-form (`G/2026-11-23-partitioned-ordinal-refusal-opens-the-identity-form-build-gate-reviewer.md:51`), publish-session-tier-identity (`G/2026-11-06-publish-session-tier-identity-gate1-architect.md:42`).
   - Check: only in part, and advisory; CI grep, no new tool. For each function whose body the diff changes, list its doc comment when that comment is unchanged. List every comment in the touched files that names a changed symbol in backticks. The output is a reading list for the worker's hand-back, not a pass or fail.

4. **A line cite goes stale when the cited file grows, or a cite has no commit and no hash.**
   - Pieces: e2e-readme-security-posture-measure-build (`G/2026-11-06-e2e-readme-security-posture-measure-build-gate1-architect.md:32`), reload-ends-the-old-pages-opens (`G/2026-11-26-reload-ends-the-old-pages-opens-form-gate-reviewer.md:131`), stream-cancel-returns-left-unmarked (`G/2026-11-03-stream-cancel-returns-left-unmarked-gate1-architect.md:28`).
   - Check: extend `verify-cites`, no new tool. When a diff adds or removes lines in file F, list every unpinned `F:line` cite elsewhere in the tree whose line is at or after the first changed line. In a form, fail a bare cite into `state/directives/` that carries no pin.

5. **The PR body is stale against the head.**
   - Pieces: recentre-crossing-view-displaced-fix (`G/2026-11-13-recentre-crossing-view-displaced-fix-gate-reviewer-attempt-2.md:17`), b1-shell-half-pr-c (`G/2026-10-24-b1-shell-half-pr-c-gate2-architect.md:59`), audit-show-invalid-utf8-whole-refusal (`G/2026-12-04-audit-show-invalid-utf8-whole-refusal-build-gate-at-9c89ae51-reviewer.md:121`).
   - Check: CI script on the pull request, reading the body through the token the governance workflow already uses for `gh api`; no new tool. Fail when a "Built at <id>" line names a commit that is not the head, when the body says the gates "run next" after a gate row exists, or when a list the form requires in the body is absent.

6. **A mutation or assertion that cannot fail the way the form says.** It fails at compile, has a known pass case, fails another test, or the assertion is vacuous in the state it runs in.
   - Pieces: reload-asking-first-or-off (`G/2026-11-28-reload-asking-first-or-off-in-the-installed-build-form-gate-architect.md:121` and `:126`), recovery-offer (`G/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect-attempt-2.md:39`), milestone 5 PR A (`G/2026-11-24-shell-migration-milestone-5-pr-a-build-gate-reviewer.md:51`), e2e-launched-app-webview-data-folder (`G/2026-12-04-e2e-launched-app-webview-data-folder-build-gate-at-23b3c973-reviewer.md:88`), text-id-opens (`G/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-reviewer-run-part.md:191`), text-id-reopen (`G/2026-11-27-text-id-reopen-with-a-recorded-declaration-form-gate-reviewer.md:154`).
   - Check: a test helper, no new tool. For an absence assertion, an `expectAbsent(selector, { after: positiveControl })` in `e2e/lib.mjs` that first requires the positive control to be seen in the same state. For mutations, have `verify-mutation` record which tests failed and compare that set with the form's predicted set.
   - A mutation written in a form before any code exists cannot be checked by script; that part stays the gate's.

7. **A test's name differs from its preregistered name, or a test and its §4 row do not match up.**
   - Pieces: a-second-save-is-announced (`G/2026-11-27-a-second-save-is-announced-build-gate-reviewer-read-part.md:115`), text-id-opens (`G/2026-11-24-text-id-opens-for-the-session-by-row-position-form-gate-architect-attempt-2.md:26`), recovery-offer (`G/2026-11-23-b2-piece-1c-step-3-recovery-offer-form-gate-architect-attempt-2.md:63`), e2e-started-suites-attach (`G/2026-12-01-e2e-started-suites-attach-build-gate-at-d1476eb7-reviewer.md:157`).
   - Check: extend `verify-test-claims`, no new tool. Every backticked test name in a form's §4 table must exist byte-equal in the file the row names. Every `it(` or `#[test]` the diff adds must have a row. A row must name a file.

8. **A span called verbatim or byte-copied is not.**
   - Pieces: slice-budgets-cancel-cells-on-trace-pair (`G/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-build-gate-at-f4155f00-reviewer.md:168`, and the form gate's `:131` above), identity-declaration-route-for-session-tier (`G/2026-11-29-identity-declaration-route-for-session-tier-commit-50a6b0f5-reviewer-narrow-read.md:38`).
   - Check: extend `verify-quotes`, no new tool. Compare without trimming leading whitespace. Flag backslash-backtick pairs inside a span marked byte-copied. When a form says "item N's k sub-points, verbatim", count the sub-points in the source.

9. **A README, walkthrough or KNOWN-LIMITATIONS sentence is left describing the old behaviour.**
   - Pieces: console-stream-lane (`G/2026-11-22-console-stream-lane-build-gate-architect.md:198`), shell-filter-panel-says-applied-after-a-refused-reopen (`G/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-gate-at-e2873c29-architect.md:188`), walkthrough-stale-cites-l5-degrees-p1 (`G/2026-11-01-walkthrough-stale-cites-l5-degrees-p1-gate1-reviewer.md:34`), b2-piece-1b-recording (`G/2026-10-16-b2-piece-1b-recording-gate1-architect.md:95`), b1-shell-half-pr-a (`G/2026-10-23-b1-shell-half-pr-a-gate1-reviewer.md:23`).
   - Check: CI grep, in part, no new tool. Compare the step ids each suite runs (`runStep("ID"`) with the ids its `e2e/README.md` entry names. Give a KNOWN-LIMITATIONS item that states a constant's value a tag naming the constant, and compare the number with the source.

10. **A string literal or comment gets its backslashes wrong.**
    - Pieces: e2e-launched-app-webview-data-folder (`G/2026-12-04-e2e-launched-app-webview-data-folder-narrow-read-at-211ca157-reviewer.md:28`), e2e-harness-scratch-store-follow-ups-first-part (`G/2026-12-04-e2e-harness-scratch-store-follow-ups-first-part-gate-at-4e2df619-reviewer.md:164`).
    - Check: a lint rule. ESLint's `no-useless-escape` catches the literal case. **It needs ESLint installed in CI: yours.**
    - Without a new tool: a node grep over `.mjs` and `.ts` string literals for a backslash followed by a character that is not a valid escape.

11. **A test double is typed by its own shape, or a fixture is one the real producer cannot make (gate ruling 7: `state/directives/2026-11-05-main-architect-gate-rounds-part-1-rulings-review-packet-design-part-3-additions.md:58-62`).**
    - Pieces: b1-shell-half-pr-c (`G/2026-10-24-b1-shell-half-pr-c-gate1-architect.md:23`, `G/2026-10-24-b1-shell-half-pr-c-gate1-reviewer.md:29`), recentre-crossing-view-displaced-fix (`G/2026-11-12-recentre-crossing-view-displaced-fix-gate-architect.md:14`), text-id-reopen (`G/2026-11-27-text-id-reopen-with-a-recorded-declaration-build-gate-reviewer-read-part.md:194`), reload-ends-the-old-pages-opens (`G/2026-11-26-reload-ends-the-old-pages-opens-form-gate-architect.md:35`).
    - Check: CI grep plus the installed `tsc`, no new tool. In each `*.test.ts(x)`, a `vi.mock("./x", …)` factory must take `importOriginal` or type its return with `satisfies` against the real module's types. Flag `Promise<unknown>` and `as unknown as` inside a mock factory.
    - A stricter version as a `@typescript-eslint` rule **needs a new tool: yours.**
    - For wire fixtures: a test that regenerates each `protocol/skp/tests/data/*.json` error fixture from the engine at the head and diffs it.

12. **An e2e step has no readiness wait, or a timeout hides a failure.**
    - Pieces: a-second-save-is-announced (`G/2026-11-26-a-second-save-is-announced-form-gate-architect.md:66`), milestone 5 PR B (`G/2026-11-28-shell-migration-milestone-5-pr-b-build-gate-architect.md:27`), engine-cancel-before-execute-siblings (`G/2026-11-01-engine-cancel-before-execute-siblings-gate1-reviewer.md:36`).
    - Check: CI grep plus a helper, no new tool. Flag a bare `sleep(` in `e2e/*.mjs` outside `lib.mjs` unless its line carries a reason. In `lib.mjs`, a `waitFor` used after a step's precondition has held throws a failure, never VOID.

13. **A form's internal reference points at the wrong section or item.**
    - Pieces: cancel-requested-stamp-order (`G/2026-11-22-cancel-requested-stamp-order-form-gate-architect.md:232`), text-id-reopen (`G/2026-11-27-text-id-reopen-with-a-recorded-declaration-form-gate-architect.md:167`), identity-scan-refuses-a-null-by-name (`G/2026-11-26-identity-scan-refuses-a-null-by-name-form-gate-reviewer-attempt-2.md:127`), table-max-attribute-bytes-measurement (`G/2026-12-05-table-max-attribute-bytes-measurement-form-gate-architect.md:159`), reload-ends-the-old-pages-opens (`G/2026-11-26-reload-ends-the-old-pages-opens-form-gate-reviewer.md:139`).
    - Check: extend `scripts/plan/forms-layout.mjs`, no new tool. Every `§N.M`, "Amendment N item M" and `OPEN-N` a form names must resolve to a heading or item that exists in that form. Flag "as above" in a table's first row. It checks that the target exists, not that it is the right one.

## Where I stopped

- Part 1 is complete for the eight merges on main. Milestone 5 is not covered because none of it is merged.
- Part 2 covers the whole date range by script and by lead line, not by whole-report reading. I stopped widening it to stay near the cost guide.
- The gaps: the 150 reports that gave no lead, the body text below each lead, and the true spread of each class beyond the pieces cited.
