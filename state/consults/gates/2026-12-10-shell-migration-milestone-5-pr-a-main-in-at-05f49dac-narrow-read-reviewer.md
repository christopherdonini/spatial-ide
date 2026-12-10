# PR 372, milestone 5's PR A: the reviewer's narrow read of the merge of main at 05f49dac (ADV-2026-11-30-15 item 3 (a)): HOLDS WITH NOTES

*Filed by the custodian. The final message of the reviewer (Opus) on the merge of main into the branch of PR 372; by the facts script its first call was at 2026-12-10T04:22:58.260Z and its last at 2026-12-10T04:30:17.913Z, on claude-opus-5-5 alone, its calls Bash 137, SubagentHandback 1; the 65 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T04:31:06Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14646 bytes, sha256 d5d281e05506959f8ace8ab0d133d9cd682d78334baa12ee3e0e5b3d449d05a0). Nothing is changed. This script read the result lines of its unit test, typecheck and scratch-store runs in its logs. The custodian read its finding D-1 in the code at that commit, and it holds. Its words go in the one words commit that follows the push (ADV-2026-12-10-09 item 1).*

---

NARROW READ: HOLDS WITH NOTES — the merge 05f49dac keeps both sides whole, the runs are green, and no Correctness or Evidence finding; one words-only Documentation finding (D-1: the exit code of the two new suites when an app already listens) — cut/shell-migration-milestone-5-pr-a @ 05f49dacb5e9c47457c458bba0646a34482572d2
Suites for the series: conditions, conditions-baseline, colour-refill, refusal-contract-baseline, reopen, console, publish, selection

Nothing in this report is a quotation unless it is marked verbatim.

## 1. The resolution: HOLDS
- HEAD is 05f49dac. Its parents are 260d81f1 (PIECE) and ebb04c7c (MAIN).
- `git merge-tree --write-tree --name-only PIECE MAIN` gives tree 5eb2a8504f72b3b7f6db92fb13c1d3b1d5b11a67 with rc 1. Its one conflict is `frontends/shell/e2e/README.md`.
- The diff from that tree to HEAD lists only that README.
- By my own script (rn-01), the README at HEAD (120666 bytes) is, byte for byte, MAIN's whole file (117271), one LF, and the piece's section. That section is 3394 bytes, sha256 24f79fff5974c6e7a1f77f79529fef85f2302e2722b348056b4094add287ace4. There is no CR and no conflict marker.

## 2. The piece's own change: UNCHANGED, all 27 files
- For each of the 27 files, the added and removed lines of 6bc40126...260d81f1 and of ebb04c7c..05f49dac are identical. Both total 2518 insertions and 140 deletions.
- The files that differ between MAIN and HEAD are exactly those 27, and no other.
- 20 files have PIECE's blob. The other 7 differ from PIECE only by main's own lines: KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md, e2e/README.md, package.json, App.tsx, WorkingCanvas.tsx and styles.css.
- **Section 7, by its command, MAIN...HEAD:** 24 files, 2458 added and 140 deleted, sum **2,598 against 3,094**. The worker's count before the merge is the same.

| Group | Count | At most |
|---|---|---|
| A-P (limits.ts included) | 651 | 994 |
| A-T | 1,452 | 1,480 |
| A-E | 495 | 620 |

- Three files are over their own line: App.conditions 562 of 480, conditionsConstants 26 of 20, and package.json 2 of 1. Files with no line of their own (Amendments 2, 4, 9 and 12) count against 0. All of this stood at 260d81f1. The merge adds nothing to it, and it belongs to the closing amendment as class 8.

## 3. Behaviour where both sides changed: HOLDS, by reading
**Where each condition goes**
- Every raise and clear site in App.tsx is the piece's. Main added no new strip state or block that the conditions do not know.
- The "not applied to the map" mark is FilterPanel state. It raises and ends no condition. In the candidate arm, `reissue` returns the session's own promise and the mark's end rides beside it, so `reportViewportOutcome` still receives every rejection.
- RefusalBlock's `atOpen` is set only by AdmissionPanel and the Console's open rows. `ConditionView` leaves it unset, so session ended keeps its guidance line.
- Admission refusals, the partitioned refusal among them, are not conditions (OPEN-6 (a)), so main's new words there do not reach the strip.

**Left standing, or ended too early**
- **Reopen:** `opened` ends every condition of another generation, and the reopen notice is raised after it.
- **Refused reopen:** `describeOpened` closes the new handle and `handleAdmitted` does not run, so the standing conditions stay. C-A3 tests this.
- **Colour by refill:** a refusal adds one occurrence to the same condition, and a resolve owner-clears it.
- **Cancelled or late stream:** App's generation guards and the store's generation check drop late calls. A session-ended refusal at a tile mint still reaches `endSession`, where the first call wins.
- I found no condition that ends too early.
- **Note N-1, no defect.** On the candidate arm, when a reopen's first look is refused, a later successful Clear, Apply or card change does not end that viewport refusal. Only Dismiss, the next open or a resolved Colour by refill does. MAIN behaves the same, the route's declared ends say it, and KNOWN-LIMITATIONS item 85 already tells the operator.

**Comments and test names**
- The merge makes none untrue in the files both sides changed.
- **Note N-2, from before the merge.** Five comment lines in App.tsx still name the former states `recordNotice`, `viewportRefusal` or `canvasRefusal`. There are five at 260d81f1 too.

## 4. Words
- **KNOWN-LIMITATIONS items 77 to 79:** still true beside main's changes. No item number stands twice.
- **Walkthrough Part AF:** still true. Its letter stands once and no AF row id repeats. Main changed only row AC12. Part headings E to N and P, and row P1, stand more than once in that file, the same at MAIN, at PIECE and at HEAD, so the merge did not cause it.
- **README:** no second-level heading stands twice. One sentence of "Conditions spec" is now untrue: D-1 below.
- **The list of session-log suites:** I agree that it lacks `conditions-baseline`. The suites whose code builds the log folder are regression, residency-harness, source-changed, source-watch-idle, colour-refill and conditions-baseline.

**The pair of ADV-2026-12-10-08 item 3: THE PAIR HOLDS.**
- The Old stands once in `frontends/shell/e2e/README.md` at HEAD, in the section on the store of a launched app. The New stands 0 times.
- The sentence with the New is true by the code:
  - conditions-baseline.mjs takes `INHERITED_LOCALAPPDATA` before it sets its own folder. It builds `APP_LOG_DIR` from the inherited one and reads this launch's session log there.
  - conditions.mjs reads no session log, so it is rightly not in the list.

## 5. Suites for the port
**The list**
- **Own file changed by the merge:** colour-refill, console, publish, reopen, selection.
- **Named by the ruling:** conditions, conditions-baseline, colour-refill, refusal-contract-baseline.
- **Changed files that are not suites:** lib.mjs, on which every listed suite rests; and scratchStore.test.mjs, a unit test that I ran in 6 (c). console starts regression and admission itself, in REGRESS'.

**conditions.mjs and conditions-baseline.mjs against main's lib.mjs**
- **Store: I find the same as the advisor.**
  - Each suite makes its own folder, named `spatial-conditions-…` or `spatial-conditions-baseline-…`, and sets it as LOCALAPPDATA before it imports lib.mjs.
  - `storeForLaunch` keeps a folder whose name begins `spatial-`. `launchEnv` reads the environment at the launch.
  - The two suites and main's scratch store do not clash.
- **Start:** unchanged, `tauri dev` with the overlay.
- **Session log:** still read under the inherited LOCALAPPDATA. The tester's command must therefore not set LOCALAPPDATA for conditions-baseline.
- **An app already listening: changed.** lib.mjs now refuses the attach, and the run ends with **exit 1** before any check, not exit 2 (D-1). **For the tester:** exit 1 with lib.mjs's line about an app already listening on the CDP port is no run, not a failed check.

**Selectors**
- The piece keeps `.canvas-refusal`, its Dismiss button, `.canvas-session-ended`, `.save-notice`, `.reopen-notice` and `.attention-strip`, with each condition's element once in the DOM.
- In the eight suites I found no selector, text or step that the piece moved or renamed so that it would fail without a defect. This is by reading; no suite was run.

## 6. Runs at 05f49dac, each in its own hold
| Run | Exit | Result lines (verbatim) |
|---|---|---|
| (a) `npm run build` | 0 | `✓ built in 7.26s` |
| (b) whole vitest suite | 0 | `Test Files  134 passed (134)`; `Tests  1701 passed (1701)` |
| (c) `npm run typecheck` | 0 | `typecheck exit 0` |
| (c) `npm run test:scratch-store` | 0 | `ℹ tests 23`, `ℹ pass 23`, `ℹ fail 0`; `test:scratch-store exit 0` |

No test failed and no run was repeated. After the runs the porcelain is empty and HEAD is unchanged.

## 7. The posture (ADV-2026-11-29-06 item 2), for the merge
I read these as what HEAD adds to main. That is the piece's 27 files, none of them under src-tauri/, capabilities/, protocol/, kernel/, engine/, `src/streaming/` or `src/skp/`.
- **(a) What docs/09 covers (read whole): changes nothing.**
- **(b) How the data plane admits a consumer (ADR-019 and ADR-020): changes nothing.**
- **(c) What the page is allowed to call (the app's commands and the files under capabilities/): changes nothing.** The added product lines hold no `invoke(`, `@tauri-apps`, `fetch(`, WebSocket or e2e hook (count 0).

What the merge brings to the branch from main is main's own, through its own pull requests. In src-tauri it is test code only (commands.rs and publish.rs). No file under capabilities/ or protocol/ changes, and tauri.conf.json does not change.

**The posture sentences of the piece's build gate ("changes nothing", three times, at 260d81f1) still stand for HEAD,** because the piece's own diff is unchanged (check 2).

## Findings
### Correctness: none. Evidence: none. Architecture: none.

### Documentation
**D-1. The two new suites' exit code when an app already listens.** Must be fixed before the merge. Words only, in three places. It does not stop the end-to-end runs.

- **Evidence:**
  - In lib.mjs, `attachOrLaunch` calls `refuseAttach`. That throws unless `SPATIAL_E2E_OWN_STORE=1` or `SPATIAL_E2E_STARTER_STORE` is set.
  - Both suites call `attachOrLaunch()` in `main()` outside any try, under a top-level `await main()`. Node ends a rejected top-level await with exit 1 (rn-04).
  - Each suite's own `!session.launched` branch, with exit 2, is reached only with one of those two words set.
  - A launch that fails also throws there and exits 1. That was so before the merge, and the present words ("or a fatal error") do not say it.
- **Whose words:** not the human's. The README's comment says that PR A's build worker drafted the section, and the other two places are code comments. Under AUTONOMY section 31 the worker can apply these words with no re-gate.
- **For the advisor:** the words commit of ADV-2026-12-10-08 item 3 is limited to its one pair, so D-1 needs the advisor's word on which commit carries it. No pair below touches that pair's sentence.

Each Old stands once in its file at HEAD.

**Pair 1,** `frontends/shell/e2e/README.md`, section "Conditions spec"
- Old:
```
any other `throw new Void` in the suite, an app already listening on the CDP port, or a fatal error. Neither is in CI
```
- New:
```
any other `throw new Void` in the suite, or a fatal error while the steps run. When an app already listens on the CDP port, `lib.mjs` refuses to attach and the run ends with that error and exit 1, before any check; when `SPATIAL_E2E_OWN_STORE=1` or `SPATIAL_E2E_STARTER_STORE` is set, `lib.mjs` attaches and the suite refuses that app itself, with exit 2. A launch that fails also ends the run with exit 1, before any check. Neither is in CI
```

**Pair 2,** `frontends/shell/e2e/conditions.mjs`, header comment, the line that begins "Exit 0 all PASS"; **and pair 3,** the same line in `frontends/shell/e2e/conditions-baseline.mjs`, with the same Old and New
- Old:
```
any other `throw new Void` below, an app already listening on the CDP port, or a fatal error).
```
- New:
```
any other `throw new Void` below, a fatal error while the steps run, or an app already listening on the CDP port that `lib.mjs` attached to because `SPATIAL_E2E_OWN_STORE=1` or `SPATIAL_E2E_STARTER_STORE` is set). Without either word `lib.mjs` refuses that app and the run ends with exit 1, before any check, as it does when the launch fails.
```

Clause check of the New words:

| Clause | Code |
|---|---|
| a fatal error while the steps run is exit 2 | `main()`'s catch around `run()` sets `voided`, then `process.exit(2)` |
| refusal to attach is exit 1, before any check | `refuseAttach` throws before `run()` |
| with either word set, exit 2 | `attachRefusal` returns null, `launched` is false, then the suite's `process.exit(2)` |
| a failed launch is exit 1 | `attachOrLaunch` throws on a spawn error or when the port never comes up |

### Notes, nothing owed for this merge
- N-1 (the standing viewport refusal) and N-2 (former state names in App.tsx comments) are in check 3.
- N-3, a nit of the piece: in App.tsx's slots, the Milestone 4 PR C comment about the table now stands above the Problems comment and slot.

## What was read, and the limits
**Read whole**
- The rulings ADV-2026-11-30-15, ADV-2026-11-24-08, ADV-2026-11-30-11 and ADV-2026-11-29-06.
- docs/09_Security_and_Privacy.md and ADR-019.
- Main's non-test shell src diff from 6bc40126.
- In `frontends/shell/src/conditions/`: conditions.ts, conditionsConstants.ts, ConditionView.tsx and ProblemsTab.tsx.
- In `frontends/shell/e2e/`: conditions.mjs and conditions-baseline.mjs.
- `frontends/shell/src-tauri/capabilities/default.json`.

**Read in part**
- ADR-020: its status, context and decision, and its consequences up to "If accepted". Its later part was not read.
- The milestone 5 form: header, sections 0 to 2.3 and 2.5 to 9a. Of its amendments I read only previews, the lines that name section 7 or a ceiling, and parts of Amendments 26 and 27, not the whole text.
- The piece's diff against MAIN of App.tsx, WorkingCanvas.tsx, limits.ts, StudioLayout.tsx, contributions.ts, surfaceRegistry.ts, styles.css, package.json, KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md and e2e/README.md.
- lib.mjs: its diff and its launch functions.
- Main's diffs of colour-refill, console, publish, selection and reopen (e2e), and of the App.command, App.layout, App.reopen and App.selection tests.
- Test names of App.reopenNotApplied, App.conditions and App.lateResult.
- By grep: refusal-contract-baseline.mjs, s5dVerdict.mjs (a helper of source-changed that reads no session log) and tileViewportStreamManager.ts.
- Main's src-tauri diff, and the piece's earlier gate reports in state/consults/gates/ (posture and old-name passages).
- The worker's files ma-01, ma-04, ma-06, ma-07 and ma-08 in D:/wt-data/m5a-mainin-1210.

**Commands**
- git, read only: rev-parse, log, status, merge-base, merge-tree (rc 1, the expected conflict), diff, show, ls-files. All others rc 0.
- Text tools: grep, sed, awk, wc, ls and df. Some greps ended rc 1 where nothing matched.
- My scripts: `node rn-01-check.mjs` rc 0; `node rn-04-exit.mjs` rc 1, as intended.
- The three heavy runs: rc 0 each, every hold released.
- Not run: the app, any e2e suite, any dev server, cargo, any install.
- My logs and scripts are in D:/wt-data/m5a-nr-1210: rn-01 to rn-07 and h-01 to h-03.

**Free space:** C: 47848 MB at the start and 47842 MB at the end; D: 81089 MB and 81026 MB.

REPORT PATH: state/consults/gates/2026-12-10-shell-migration-milestone-5-pr-a-main-in-at-05f49dac-narrow-read-reviewer.md

No call was refused.
