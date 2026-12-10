# PR 365, the Colour-by refill piece: the reviewer's narrow read of its merge of main at 08aaa220 (ADV-2026-12-07-19 item 8; ADV-2026-12-07-20): HOLDS WITH NOTES

*Filed by the custodian through a script from the final message of the reviewer (Opus); by the facts script its first call was at 2026-12-10T00:43:54.012Z and its last at 2026-12-10T00:53:41.157Z, on claude-opus-5-5 alone, its calls Bash 98, Read 2, SubagentHandback 1; the 49 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T00:54:44Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (19245 bytes, sha256 2ff9cd6484398c65282148d68092f63cca7da389b9fd6ba68b29ca19b6f42a2c). Nothing is changed. The result lines of its four vitest runs were read in its logs by the custodian and are as the report says, and the checkout was clean after it. D-1 was checked against the code by the custodian and by the advisor; D-2 by the custodian.*

---

NARROW READ: HOLDS WITH NOTES — cut/colour-by-refill-keeps-the-view @ 08aaa22017fe1a4cf199621f7513d7f13627a3bd: the resolution is what the two rulings order, the refill reaches the canvas with the option, the mark ends as on main, and three notes are words only
Option removed, every test green: L1 no; L2 no; L3 no

There is no Correctness, Evidence or Architecture finding. D-1 and D-2 are README words that the merge made untrue. D-3 is two comment lines in a file outside the form's Scope.

**First checks.** HEAD is the hash above, `git ls-remote` prints it, and the porcelain was empty. The parents are 129fe697 (PIECE) and df7b24a6 (MAIN). The three ref files match ref/SIZES.txt in size and sha256.

## 1. The resolution holds

- **git's own merge.** `merge-tree --write-tree` gives tree 60956f57165d6287ab47b22a4d19511349041466 (exit 1, the two conflicts). `git diff --name-only <tree> HEAD` lists only frontends/shell/e2e/README.md and frontends/shell/src/App.tsx.
- **App.tsx** (my script rn-02, fences read from the ruling file itself):
  - The hunk has MAIN's nine lines. Exactly three differ, and each equals its fence in ADV-2026-12-07-20 item 2 byte for byte.
  - The only other call of the wrapper, the first look's `reissue(null, activeFilterRef.current)`, is as MAIN has it.
  - Outside the hunk the file is git's own merge.
- **README** (rn-04): HEAD is MAIN with the piece's section (10 lines with its leading blank) put before main's section (8 lines with its blank), each as written. Outside the hunk it is git's own merge.
- **One FAIL line of my own.** rn-02 exits 1 on the README hunk. `merge-tree` factors out the blank line both insertions start with, so joining the two marker regions lacks that blank. That was my script's assumption, not a defect. rn-04 compares whole files and is the proof.

## 2. The piece's own change is unchanged, but for the ruled lines

| File | `MAIN..HEAD` against `e4e6493d..639a96cc` |
|---|---|
| KNOWN-LIMITATIONS.md | identical, context included |
| frontends/shell/MANUAL-WALKTHROUGH.md | identical |
| frontends/shell/e2e/README.md | same 10 lines added; the diff shows the blank line at the other end because main's section follows |
| frontends/shell/e2e/colour-refill.mjs | identical |
| frontends/shell/src/App.colourRefill.test.tsx | identical |
| frontends/shell/src/App.tsx | differs at the candidate binding only |
| frontends/shell/src/canvas/WorkingCanvas.test.ts | identical |
| frontends/shell/src/canvas/WorkingCanvas.tsx | identical |
| frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx | identical |
| frontends/shell/src/residency/candidateArmSession.refillKeepsView.test.ts | identical |
| frontends/shell/src/residency/candidateArmSession.ts | identical |
| kernel/tests/manual_walkthrough_fixtures.rs | identical |

- **The App.tsx difference.** The piece's one changed line bound the ref straight to `session.reissueUnrestricted`. Main put the wrapper there, so the piece's change is now the ruling's three lines.
- **No other file** differs between MAIN and HEAD. The total is 927 added and 20 deleted, 947 lines over 12 paths, under the ceiling of 980.
- **Items 51 and 61 and row AC12 still say what HEAD does.** They rest on `reissueUnrestricted`, `resetFitForNewGeneration` and the terminal block that plans the shown box. Both files are byte-identical to 639a96cc.
- **AC12 on main** is unchanged since e4e6493d, so Amendment 4 item 1's merge check leaves the piece's third cell as it is.
- **Numbers and ids.** No KNOWN-LIMITATIONS number stands twice (71 items), and AC12 stands once. In the walkthrough, "Part P" and row P1 stand twice, but they do so on MAIN and on PIECE too; the merge did not cause it.

## 3. The two standing lists

**A. `read_parquet` under engine/src at HEAD**
- **The one spelling:** dataset.rs `read_parquet_file_only`.
- **Its callers:** dataset.rs `probe_schema` (twice), `covering_sample` and `admit_identity`; index.rs `build_observed`; layout.rs `rewrite` and `curve_keys`; stream.rs `build_sql`.
- **Literal spellings in test modules:**
  - dataset.rs `files_read`
  - pool.rs `a_configuration_failure_is_a_typed_error_and_leaks_no_capacity`
  - stream.rs `the_where_composition_matrix_matches_the_declared_rule_exactly` (twice)
  - stream.rs `the_predicate_text_rides_verbatim_never_rewritten_or_case_folded`
  - stream.rs `the_projected_select_prefix_places_declared_columns_after_geometry_and_leaves_where_verbatim`
- **Equal to MAIN:** yes; the whole engine tree is the same object.
- **The scan test:** push run 47789008823 (Product CI — Rust workspace, head 08aaa220, success). `the_engine_source_reads_a_users_file_through_one_spelling ... ok` on macOS, Ubuntu and Windows. The log is rn-07.

**B. Regions**

| File | Main, 02ea3e0a to MAIN | The piece | Both |
|---|---|---|---|
| KNOWN-LIMITATIONS.md | items 85 (new), 69, 73 | items 51, 61 | none |
| MANUAL-WALKTHROUGH.md | Part AE (new) | row AC12 | none |
| e2e/README.md | the debug-session intro, the publish entry, the reopen entry, the new store section | the new refill section | the end of the file (the conflict) |
| App.tsx | see below | see below | the candidate arm's `issueQueryRef.current` binding (the conflict) |
| the other eight | nothing | as in check 2 | none |

- **Main in App.tsx:**
  - the docs of `ApplyFilterDeps` and `applyFilter`
  - `activeFilterRef`'s comment
  - the mark (`notAppliedMark`, `writeMark`, `endMarkIssued`)
  - `commitFilterChange`, `handleAdmitted`, `handleReopened`
  - the candidate binding and the first look's call
  - the baseline `issueViewportQuery`
  - the `notAppliedToMap` prop of `FilterPanel`
- **The piece in App.tsx:** `issueQueryRef`'s doc and type, the candidate binding, the Colour-by effect's comment and its call.

## 4. The behaviour of the hunk, by the code

- **The refill.** The Colour-by effect calls `issueQueryRef.current(null, null, activeFilterRef.current, { keepCamera: true })`. That goes through L3, then L1, then L2 to the session's `reissueUnrestricted`, which calls `canvas?.resetFitForNewGeneration(options)`. There `hasAutoFitRef` is left as it stands, and the anchor and the last-queried box are cleared.
- **The others pass no option.**
  - An Apply, a Clear, a card change and the refusal recovery go through `applyFilterWith`, which calls the ref with three arguments.
  - The dev hook `queryWithFilter` also calls it with three.
  - The open calls `reissue` with two.
  - The canvas then gets `undefined` and re-arms the fit, as on MAIN.
- **The mark.** The `.then` body, its dataset guard, `endMarkIssued` and the filter passed to it are MAIN's bytes. It ends only on an issued outcome of a request that carries the marked object, for the refill and for the others.
- **A rejection** reaches the caller alone: the beside-chain has the no-op handler, and the session's own promise is returned.
- **The piece's comments are still true.** `issueQueryRef`'s doc says the candidate binding passes the option to `reissueUnrestricted`; it does so through the wrapper. The effect's comment does not depend on the wrapper.
- **The recorded mutations are still true.**
  - M-A2 is L3's mutation, observed red below with the recorded failure.
  - M-A1 and M-A3 are true by the code and were not run. Both places they name still exist. Under M-A3 the session's reset for an Apply would carry the option, which RK-A2 refuses.

## 5. The tests on each line, and the runs

**Through L1 and L2** (every call of `reissue`): 19 tests, the red set of run (c).
- App.colourRefill.test.tsx: RK-A1, RK-A2
- App.reopenNotApplied.test.tsx: T-R2 to T-R6 (the candidate halves where a test runs both arms)
- App.reopen.test.tsx: "a reopen's saved view is written once, …"
- App.streamFailure.test.tsx: APP-SR1, APP-SR2
- App.lateResult.test.tsx, candidate arm: nine tests, named in full under run (c)

**Through L3.** The assignment runs in the same 19. The bound function is called, by my reading, in nine:
- RK-A1, RK-A2, T-R4, T-R5, T-R6
- in App.lateResult.test.tsx, "A's late ERROR …", "A's ended -> reopen sequence …" and the two that begin "the human's full ended -> reopen"

**Asserting on the option through these lines:** RK-A1 (present) and RK-A2 (absent), both in App.colourRefill.test.tsx. RK-S1 and the RK-C tests assert on it below App and do not pass through the three lines.

| Run | vitest exit | Result lines (verbatim) | tsc exit |
|---|---|---|---|
| (a) `npm run build` at HEAD | – | exit 0 | (in the build) |
| (b) HEAD | 0 | `Test Files  130 passed (130)` / `Tests  1640 passed (1640)` | – |
| (c) L1 | 1 | `Test Files  5 failed \| 125 passed (130)` / `Tests  19 failed \| 1621 passed (1640)` / `Errors  1 error` | 2 |
| (d) L2 | 1 | `Test Files  1 failed \| 129 passed (130)` / `Tests  1 failed \| 1639 passed (1640)` | 2 |
| (e) L3 | 1 | `Test Files  1 failed \| 129 passed (130)` / `Tests  1 failed \| 1639 passed (1640)` | 2 |

**(c) L1: removing the option there does not leave every test green.** The red is not the option missing at the canvas. It is a name no longer declared: `ReferenceError: options is not defined`, thrown at L2 on every candidate-arm open.
- tsc: `error TS2552: Cannot find name 'options'. Did you mean 'Option'?` and `error TS2554: Expected 2 arguments, but got 3.`
- Failing tests (names verbatim, describe titles left out):
  - App.colourRefill.test.tsx
    - RK-A1: with the not-held fact standing, a Colour by on a new column clears the tiles, resets the canvas with keepCamera, and issues one new untiled look under the active filter
    - RK-A2: an Apply and a Clear each reset the canvas plain, the session's reset included
  - App.lateResult.test.tsx
    - A's ended -> reopen sequence: the late filter-Apply completion (reissueUnrestricted) does not contaminate B -- B's own Apply still works (candidate arm)
    - A's late ERROR (reissueUnrestricted's own refusal-recovery re-issue) through the candidate arm's own dev hook, delivered after ended -> reopen, does not reach B's own session (candidate arm)
    - A's late onResidencyStatusChange/applyScanEvent callbacks, firing in the real pre-cleanup window, do not write B's state (candidate arm)
    - App threads describe's unit to the canvas and the candidate session
    - a late old-generation REJECTION from the candidate arm's own reissueUnrestricted after a reopen does not write the new generation's refusal
    - a late old-generation SUCCESS from the candidate arm's own reissueUnrestricted after a reopen does not clear the new generation's standing refusal
    - an engine.source_changed rejection issued FOR the live candidate-arm generation still ends it
    - the human's full ended -> reopen -> old SUCCESS sequence through reportViewportOutcome does not clear B's standing refusal (candidate arm)
    - the human's full ended -> reopen -> old engine.source_changed REJECTION sequence through reportViewportOutcome does not write or end B (candidate arm)
  - App.reopen.test.tsx
    - a reopen's saved view is written once, after the first look's call resets the fit, and no reset follows it (Amendment 60 item 4)
  - App.reopenNotApplied.test.tsx
    - T-R2 (candidate arm): the same, through the session's first look
    - T-R3 (both arms): the not-applied line stands while the first look is in flight, and its issued outcome turns it into Applied
    - T-R4 (candidate arm): after a refused first look, Clear, a valid Apply and a card change each leave no not-applied line
    - T-R5 (both arms): a refused Apply's recovery re-issue of the saved filter, when issued, turns the line into Applied; when refused, the line stands
    - T-R6 (both arms), the falsification's mirror: no filter whose map request was issued shows the not-applied line
  - App.streamFailure.test.tsx
    - APP-SR1: at open, the first look's stream fails before any batch: the status bar reads W1, and no Cancel or scan line shows
    - APP-SR2: case A: the last tracked tile refused twice: the status bar reads the partial sentence, and Cancel goes

**(d) L2: removing the option there does not leave every test green.** RK-A1 alone fails, and the cause is the option missing at the canvas: the reset's recorded argument is `undefined` where `{ keepCamera: true }` is expected. tsc: `error TS6133: 'options' is declared but its value is never read.`

**(e) L3: removing the option there does not leave every test green.** RK-A1 alone fails, with the same difference at the canvas. tsc gives the same TS6133 at L3's own `options`.

Each mutation was reverted by the permitted checkout, and the porcelain was empty after each.

## 6. The posture

This is for what the merged branch adds to MAIN. What main brought into the branch is already on main.
- **(a)** What docs/09_Security_and_Privacy.md covers, read whole: the merge changes nothing.
- **(b)** How the data plane admits a consumer (ADR-019, ADR-020): the merge changes nothing. protocol/, kernel/src and src-tauri are the same trees as MAIN's.
- **(c)** What the page is allowed to call: the merge changes nothing. capabilities/ is the same tree on PIECE, MAIN and HEAD, and no added product line makes a command call, a fetch or a socket.

## Findings

**D-1. Documentation, words only, must be fixed before the merge.** frontends/shell/e2e/README.md, the section "Colour by refill keeps the view spec".
- **The defect.** The entry says the run exits 2 when an app already listens on the debug port. Main's `attachOrLaunch` in lib.mjs now throws in that case (`refuseAttach`), before the suite's own check. `main()` in colour-refill.mjs does not catch it, so the exit is 1. The entry says exit 1 means a check failed, so a leftover app would read as an E-RK1 failure.
- **Evidence.** By the code, and by a small probe (rn-15) showing that a rejection from a top-level `await main()` exits 1. The suite itself was not run.
- **Pair 1**
  - Old: ``when the fixture is missing, an app already listens on the debug port, the open is not admitted,``
  - New: ``when the fixture is missing, the open is not admitted,``
- **Pair 2**
  - Old: ``or the fixture's sha256 changes during the run. It is operator-run``
  - New: ``or the fixture's sha256 changes during the run. When an app already listens on the debug port, `lib.mjs` refuses to attach and the run ends with that error and exit 1, before any check; when `SPATIAL_E2E_OWN_STORE=1` or `SPATIAL_E2E_STARTER_STORE` is set, `lib.mjs` attaches and the suite refuses that app itself, with exit 2. It is operator-run``
- **Clause check.**
  - "refuses to attach": `attachRefusal` is non-null unless one of the two variables is set.
  - "exit 1, before any check": the throw comes before `run` and outside the `try`.
  - "attaches … exit 2": `launched` is false, and the suite's own branch exits 2.

**D-2. Documentation, words only, must be fixed before the merge.** The same file, main's section "The store of a launched app (scratch store)".
- **The defect.** Its list of the suites that read the session log from the inherited `LOCALAPPDATA` leaves out colour-refill.mjs, which is now beside it and does the same (`PROFILE_LOCALAPPDATA`, `LOG_DIR`). The list matters to a tester: a command that sets `LOCALAPPDATA` makes such a suite look in the wrong folder.
- Old: ``(`regression`, `residency-harness`, `source-changed`, `source-watch-idle`)``
- New: ``(`regression`, `residency-harness`, `source-changed`, `source-watch-idle`, `colour-refill`)``
- The section says its sentences are not the human's or the advisor's wording.

**D-3. Documentation, words only, the advisor's choice.** frontends/shell/src/App.reopenNotApplied.test.tsx, the top comment and the comment on the candidate stand-in.
- **The defect.** Both say App calls `reissueUnrestricted(bbox, filter)`. With L2 it calls it with `options` as well. No assertion depends on this, because the stand-in ignores the argument and no test there drives a refill.
- **Scope.** The file is main's and outside the form's Scope, so a fix is a scope addition (class 9). I would leave it to a later documents piece.
- **If it is taken:**
  - Old: ``and the candidate session's `reissueUnrestricted(bbox, filter)`.`` New: ``and the candidate session's `reissueUnrestricted(bbox, filter, options)`.``
  - Old: ``and the session's `reissueUnrestricted(bbox, filter)`, as App.tsx calls them.`` New: ``and the session's `reissueUnrestricted(bbox, filter, options)`, as App.tsx calls them.``

Each Old stands once in its file at HEAD (rn-16).

**For the custodian, not findings**
- **Order.** D-1 and D-2 change a file outside state/, governance/ and site/, so commit them before the series runs, or the series is not at the final head.
- **E-RK1 at this head.** It has not run here, and §4's six no-regression suites do not include it. WorkingCanvas.tsx and candidateArmSession.ts are byte-identical to c60660bd, and the App step between them is what RK-A1 proves in runs (b), (d) and (e). I do not ask for a run; whether the series should include one is the advisor's call.
- **The PR body** still describes the head at 2095a7ac and Amendments 1 to 7. It needs its update before the PR leaves draft.

## Read and run

**Files read**
- ref/: the three files and SIZES.txt, whole.
- The form: from its title to the end of §12, and Amendments 2, 4 and 7 to 14.
- D:/wt-data/colour-mainin-1207: mi-12, mi-13-whole-readme (the hunk), mi-14, mi-15 (script and output), mi-16. Not opened: mi-11, mi-13-whole-app, mi-17.
- At HEAD, whole: docs/09_Security_and_Privacy.md, capabilities/default.json, engine/tests/read_parquet_file_only_scan.rs, App.colourRefill.test.tsx, e2e/colour-refill.mjs (long lines cut).
- At HEAD, in part: App.tsx, candidateArmSession.ts, WorkingCanvas.tsx, candidateArmSession.refillKeepsView.test.ts, App.reopenNotApplied.test.tsx, App.lateResult.test.tsx, App.reopen.test.tsx, App.streamFailure.test.tsx, e2e/lib.mjs (with its diff), e2e/README.md, KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md, package.json, tsconfig.json, ADR-019 and ADR-020 (their first parts).
- One overflow file in which the harness kept the output of one of my own calls. It is not a transcript or a background task's output.

**Commands and exit codes**
- git, read only: rev-parse, ls-remote, status, branch, merge-base, merge-tree (exit 1, as expected with conflicts), diff, show, log, grep, ls-tree. Besides these, three checkouts of App.tsx as reverts. I recorded exit codes only where this report gives one.
- gh, read only: `run list`, `run view` (47789008823 with its log, exit 0; 47789009008), `pr view 365`. All 12 runs at 08aaa220 are completed, success.
- My scripts: rn-02 exit 1 (explained in check 1); rn-15 exit 1 (the probe's answer); rn-13 applied each mutation once (L1, L2, L3). rn-04, rn-08, rn-12 and rn-16 printed their results.
- Heavy runs, each in its own shared hold, each released: build exit 0; vitest at HEAD exit 0; L1, L2 and L3 each vitest exit 1 and tsc exit 2. No exit code from 96 to 99.

**Free space.** Before the first run: C: 47831 MB, D: 85868 MB. At the end: C: 47100 MB, D: 85754 MB. The checkout ends at 08aaa220 with an empty porcelain.

REPORT PATH: state/consults/gates/2026-12-10-colour-by-refill-main-in-narrow-read-at-08aaa220-reviewer.md

No call was refused.
