A CANCEL INSIDE THE WAIT, BUILD: PUBLISHED c7ad69ef74df30353077de9fe800177eb17d77eb; base 57f01c4c4; commits 2; files 2; lines added plus removed session 113, of them code 1 (6 comment lines more in the session file), tests 106; tests red on the base as named yes; mutations red as named 4 of 4; vitest exit 0, tsc 0, verify 0; R2 valid tries 3 of 3, a request after a valid press none; R3 green; cites 0 (PASS, rc 0), quotes 0 (PASS, rc 0), test-claims 0 (PASS, rc 0), verify-mutation 0 (PASS, rc 0)

**Commits**
- c7837dc46 `fix: shell: a Cancel pressed just after a move or a fit holds`: the line, the three comments, tests H1 to H4, P8.
- c7ad69ef7 `docs: shell: the recorded mutations of the tests on a Cancel inside the wait`: the OBSERVED lines.
- Pushed. `ls-remote` shows c7ad69ef74df30353077de9fe800177eb17d77eb on `refs/heads/cut/a-cancel-inside-the-wait`. Status was empty before and after. No pull request opened.

**Start**
- HEAD at 57f01c4c4e883b4a7debac10c01b276e309581b8 and status empty at the start.
- sha256 of `drive-r1.mjs` and `H.parquet` matched the brief. clang-cl was on PATH.
- Both `npm ci` runs and the shell build ran (exit 0). Status showed no lockfile change.

**Step 2, facts 1 to 7: all hold at my HEAD, by symbol**
1. `relinquishFill` (session) touches neither `debounced` nor `pendingViewportChange`.
2. `handleViewportChange` sends `candidate-fill-progress` when `relinquishClearPending` is set.
3. The fit in `ingestAndMaybeEstablishFrame` reads `hasPlanned || pendingViewportChange`.
4. `handleCancelScan` (App.tsx) calls `relinquishFill` only when `isScanInFlight`.
5. `cancelViewportDebounce` exists and is used by `cancelPendingViewportChange`, `reissueUnrestricted` and `stop`.
6. The look's end plans only if `!relinquishClearPending` (condition (vii)).
7. `nextResidencyStatus` refuses to replace `candidate-relinquished` with a within-budget or over-budget event.

**Step 3, red on the base (`w-02-base.log`: 4 failed, 8 passed)**
- P8: "no plan came after the Cancel: expected 1 to be +0".
- H1: "no plan after the press: expected 1 to be +0", also the no-query, no-event and nothing-outstanding assertions.
- H2: "no plan: expected 1 to be +0".
- H4: "no plan after the press: expected 1 to be +0". Its second assertion also failed: no over-budget event after the press.
- H3 was green. P1 to P7 stayed green and unedited.
- Head: 12 of 12 pass (`w-03-head.log`).

**Mutations**
All were run on this one test file at head c7837dc46f24c2dd7a6dc036f2fb64f183702c06, each reverted, and status was empty after each.

| Mutation | Changed line (in `relinquishFill`, or `onViewportChanged` for MC) | Red, by name, first message |
|---|---|---|
| MA | `-      cancelViewportDebounce();` | P8 "no plan came after the Cancel: expected 1 to be +0"; H1 "no plan after the press: expected 1 to be +0"; H2 "no plan: expected 1 to be +0"; H4 "no plan after the press: expected 1 to be +0". Four red. |
| MB | `-cancelViewportDebounce();` replaced by `+debounced.cancel();` | H2 only: "no plan: expected 1 to be +0". |
| MC | `+      if (relinquishClearPending) return;` added before the first statement of `onViewportChanged` | H3 "exactly one plan after the press: expected +0 to be 1"; P8 "the move was planned, once: expected +0 to be 1"; P4 at its set-up line "setup: the move to V was planned, once: expected 1 to be 2" (not counted, as the form says). |
| MD | replaced by `+pendingViewportChange = false;` | P8, H1, H2, H4. Four red. |

- **Departure:** my first script for MB and MD used a range-addressed sed that changed `reissueUnrestricted`, not `relinquishFill`. Both stayed green. I took that for my script's fault, not a stay-green. I re-ran both with an anchored sed (`w-05-*`), and they came out as predicted. The mis-aimed runs are `w-04-MB.log` and `w-04-MD.log`.
- The OBSERVED lines in commit 2 come from the MA, MB and MC runs.

**Step 6: checks**
- `vitest run`: 155 files, 1923 tests passed, exit 0.
- `tsc --noEmit`: exit 0.
- `npm run verify`: exit 0, its vitest also 1923 passed.
- The `noticeDeterminism` duration is not printed in the logs, and nothing ran past a limit.

**R2, head c7837dc46 (after the docs commit c7ad69ef7 only the test comments differ)**
- **Build:** the shell's debug cargo build, from the worktree's `frontends/shell`, exit 0.
- **Driver:** `w/drive-r2.mjs`, new sha256 3f3b1aaa2756321b8b61f9ae87644002d41f45aac9db386094be15259229b99a.
- **Diff from `drive-r1.mjs`:**
  - SHELL, T, H.parquet path and the process filter name set to `cancel-build-1224`.
  - mode `r2`, with `r1Valid < 3`.
  - one added block after the press analysis: one wheel notch, 3.5 s of watching, requests and sentences printed.
- **Launch:** the first launch went straight through, so there was no warm-up end. The case M run is that launch, 3 starts, all in `w-08-r2a.log`.
- **Tries (page clock):**

| Try | Click | Last view-state line | Gap | Area requests in the 3 s after | Stopped sentence first seen | After the wheel notch |
|---|---|---|---|---|---|---|
| s01 | 29143.7 | 29097.7 | 46.0 ms | 0 | +102.4 ms ("Filling stopped — showing 10000 features…"), never replaced | notch at 32818.5: 3 area requests, first +164.4 ms, sentence gone (null) at +178 |
| s02 | 28119.5 | 28077.6 | 41.9 ms | 0 | +144.4 ms | notch at 31803.2: 9 requests, first +182.7 ms, null at +193.6 |
| s03 | 29045.7 | 29004.7 | 41.0 ms | 0 | +107.3 ms | notch at 32701.8: 16 requests, first +182.9 ms, null at +196 |

- **Validity:** each try was valid: the button was present, the gap was under 120 ms, the stopped sentence was seen, and there was no view-state line or canvas size change in the 3 s after the press.
- **End sentence:** the sentence list after the notch ends in null within the 3.5 s, with no later text. I do not report an end sentence.
- **After the run:** no process with `cancel-build-1224` in its command line was left, and I stopped nothing.
- **Copies:** stderr, `app.log`, pictures and the driver's own process log are in `w/r2`.

**R3:** `npm run e2e:jobs -- --slow <fixtures>/slow-filter-scan.parquet --fixture <fixtures>/100k-happy-path.parquet`, with both paths in `C:/dev/spatial-ide/target/fixtures/manual-walkthrough`. Its header names no other input. Exit 0, 11 of 11 PASS (`w-09-r3.log`).

**Step 10: numstat added plus removed against §7**

| File | Count | Ceiling |
|---|---|---|
| `candidateArmSession.fitAfterMove.test.tsx` | 106 (102+4) | 200 |
| `candidateArmSession.ts` | 7 (4+3) | 28, 1 of code |

- No row is over, and no other file changed. The ADR-028 and item 64 row is not mine; the advisor lands it.
- `git diff --check` is clean.
- Product code that is not a comment: one line.
- Every string the app shows: none new, none gone. The diff touches no string literal in the app.

**§8 sights**
1. Code beside the one line: no.
2. A test of a standing Cancel at the wait's end or in `onViewportChanged`: no (MC is a mutation, never committed).
3. A string or a stopped sentence changed: no.
4. The first look stopped while no frame exists: no. H2 asserts the look runs (`untiledStreamStillRunning`).
5. A change to the latch, `markTilePartial` or `tilesEndedShort`: no.
6. A test edited other than P8: no. The only removed lines are P8's two recorded lines and two expectations.
7. ADR-028 edited: no.
8. A claim of speed: no.
9. The line committed before R1 was recorded: no. R1's report was already in `state/`.

**The words that are not yours (item 64 comment, §2.6 text)**
- "A view that waits to be planned when Cancel is pressed is dropped with its wait": holds. `relinquishFill` calls `cancelViewportDebounce` first; H1 and P8 prove it.
- "A move made after the press is not planned either, if its wait ends before the first look does": holds only where no tile frame exists. `handleViewportChange` gets `no-frame` from `onCameraChange` (`tileViewportStreamManager.ts`, `frame === null`) and returns. With a frame (an Apply's look) the later move is planned, as in H3. The clause is true as a statement about the first look of an open, and could be read wider.

**ADR-028 note (the architect's text that Amendment 2 names), clause by clause**
- Trigger, the fault: held on the base (red tests). The piece answers it.
- "A Cancel now also drops the view that waits to be planned": holds (H1, H2, P8).
- "A fit that comes after the Cancel starts no plan unless a later move was planned or waits": holds. After the call `hasPlanned` and `pendingViewportChange` are both false (H2).
- "The stopped sentence then stands until a later change of the view is planned or a new first look begins": holds. `handleViewportChange` consumes `relinquishClearPending` and `reissueUnrestricted` sends `query-issued`; R2 shows it standing 3 s.
- Amendment 2 (a) read as "which views are planned": holds. H3 and P8 plan a later move. "It does not say that such a later plan fills its view": holds in the sense that nothing in this build claims it.
- "What does not change: the first look of an open that it does not stop": holds (gate `manager.gridFrame !== null && untiledStreamHandle !== null` in `relinquishFill`; H2).
- "A move while no tile frame exists is not planned if its wait ends before the look does; a move after that look has ended is": holds by code (`no-frame`, and condition (vii) at the look's end). No test of this build moves after the look's end.
- "After a Cancel stopped a tile that had delivered rows, a later plan … sets the over-budget latch … status line gives the render budget": holds by reading (`relinquishFill`'s `markTilePartial` loop is unchanged). No test of this build runs that later plan; H4 shows only that none comes by itself. R2 does not show it either, because the end sentence is null.
- "Where the view shown was already whole, the stopped sentence still says that the rest was not loaded": holds by code (`relinquishedText` is fixed). No test.
- Consequences and Reopen: statements. R2's 0 requests in the 3 s after each valid press agree with the Reopen condition.

**Items and rows**
- Items 39, 68, 110 and 113 stay true. None is touched: size change after a fit, set-aside of the earlier load by an Apply, the larger-map sentence, and the failed-load report.
- Rows L2 to L4 and AF4 stay true. L3 ("Filling resumes" after a pan) is still true, and more exactly so. L4's sticky pre-frame sentence is kept.

**Order 17, second half**
- The second half reads "that load is not stopped (the press reaches the one before it); no plan follows its end. A move that waits is dropped too; today it is planned … stopped with the count of the press, while that load delivers and after its end, until the next act: untrue; as today."
- It is true by reading, not run. `relinquishFill` cancels `untiledStreamHandle` at the press, and during the mint of the new look that handle is still the earlier one (the new one is set after the mint in `issueUntiledQuery`).
- The new look's end is then refused a plan by `!relinquishClearPending` (condition (vii)), and `cancelViewportDebounce` drops the waiting move.
- The stopped sentence, with the press's count, stands while the new look delivers: `relinquishClearPending` is set after `reissueUnrestricted` cleared it. It stands until a move, an Apply, a Clear or an open.

**Other points**
- Step 5: H2's recorded comments carry MA and MB lines; H1, H4 and P8 carry MA lines and H3 carries MC. MD's red tests are not recorded in the file; they are in `w-05-MD.log`.
- Hold lines: one shared hold per heavy run (`w/m-01` to `w/m-09`). Floor checks:
  - Each hold's own floor check passed (`/c` and `/d` "above floor").
  - Holds `m-07`, `m-08` and `m-09` (cargo, R2, R3) also had the floor check as the last command before the release.
  - I ran one more floor check after the push (exit 0).
  - No exit code 94 to 99 occurred.
- Holds `m-01` to `m-06` did not have the floor check as their last command. Nothing there built or ran the app except the shell build in `m-01`, and floor was checked after the push.
- I started one background `echo` early by mistake; it ran nothing.
- Logs in `D:/wt-data/cancel-build-1224/w` (`w-01` to `w-13`, `s-*.sh`, `r2/`). Largest log is under 200 KB.
- Models: I run as Sonnet 5.5 (by the environment note). No model override. No context handoff received or produced.

REPORT PATH: state/consults/gates/2026-12-25-a-cancel-just-after-a-move-holds-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it came. The custodian compared the head, the two commits, the files and their counts, the one line of product code and the published branch with git, and the exit codes and test counts of every run named with the worker's logs: they are equal.
