*Filed by the custodian: the hand-back of the architect's build gate of the scale piece (`shell-scale-display`), its run part (the form's Amendment 18 item 5; Amendment 19 item 3), at 56897cb477be31fed65a898a38dde8a3b3936de1, read in D:/wt/scale and at main 5bfa515e9e7ff87c2d0bb447e03609ebd369d2fa in the read checkout D:/wt/read-1130f. Its read part, with no verdict, is `state/consults/gates/2026-11-27-shell-scale-display-build-gate-architect-read-part.md` (Amendment 15). The architect (claude-opus-5-5) was dispatched as logged at 2026-11-30T12:06:34Z and received at 2026-11-30T12:17:42Z (date -u). By the facts script, its records run from 2026-11-30T12:06:27Z to 2026-11-30T12:11:51Z, 85 on claude-opus-5-5; its calls: Grep 40, Read 62, Glob 8, SubagentHandback 1; none of its calls names the main checkout as its starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 11779 bytes, sha256 f7d3e084a63fe166e13424b450b6c57b8657f0b9cc96752f354894a182a43e90. Its words are the architect's.*

---

RUN PART: scale at 56897cb4 (architect): PASS WITH NOTES; correction settles; series bears out; dPR 1 decides that (iv) stands: item 80's last sentence stays and nothing goes to the advisor; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 1
cut/shell-scale-display @ 56897cb477be31fed65a898a38dde8a3b3936de1. The form, the rulings and the series report were read at main 5bfa515e9e7ff87c2d0bb447e03609ebd369d2fa (D:/wt/read-1130f), and the logs in D:/wt-data/scale/es-1130.

Code cites are at 56897cb4 and form or ruling cites at 5bfa515e. Everything is paraphrase unless marked verbatim. The files I read showed no mutation: `App.tsx:1010` has the original `readZoom`, and `scaleBar.ts` and `scaleBar.test.ts` match the ruling.

## 1. The correction (ADV-2026-11-27-29 items 1 to 5; Amendments 17 and 18)

The head carries every place, each New once and each Old gone:

| Ruling item | Place at the head | Kind of line |
|---|---|---|
| 1 | `scaleBar.ts:6`, header span | doc |
| 1 | `scaleBar.ts:11`, doc above `SCALE_BAR_MIN_PX` | doc |
| 1 | `export const SCALE_BAR_MAX_PX` removed from `scaleBar.ts` | **code** |
| 1 | `scaleBar.test.ts:11-18`, import name removed | **code** |
| 1 | `scaleBar.test.ts:20`, doc | doc |
| 1 | `scaleBar.test.ts:21`, local constant | **code** |
| 2 | `e2e-test-surface.ts:198-200`, wrapped; the joined text matches the New | comment |
| 3 | `regionParts.tsx:233`, doc line | doc |
| 3 | `regionParts.tsx:254`, `role="img"` on the bar's div | **code**, product |
| 3 | `scaleBar.ts:34`, S-2's doc | doc |
| 3 | `App.scale.test.tsx:167`, message | test text |
| 3 | `App.scale.test.tsx:168`, assertion now expects `"img"` | **test code** |
| 3 | `layout.mjs:563`, assertBar's message | test text |
| 4 | `e2e/README.md:746`, both clauses | doc |
| 5 | `KNOWN-LIMITATIONS.md:576`, comment span | doc |
| 5 | `MANUAL-WALKTHROUGH.md:2144`, row AI1 | doc |

- **S-3 and S-4** (`regionParts.tsx:250-251`) have no role and no label, as item 3 says.
- **The count.** My tally of these places is 16 insertions and 13 deletions over 9 files. That equals Amendment 18 item 1, so nothing else is in the commit.
- **M1, M3 and M4 are untouched.** The correction does not touch the code or test bodies of M1 (`readingAtPxPerUnit:56`, U-SB1), M3 (`scaleLabel`, U-SB3) or M4 (`scaleReading:68`, U-SB4). Amendment 17 item 5's condition for them therefore holds.

**My read part's findings:**
- **F1** is settled by another way out (ruling item 1). `SCALE_BAR_MAX_PX` now appears only in `scaleBar.test.ts` (:21, :45, :46, :54), so §8 item 9 no longer holds.
- **F2** is settled at `e2e-test-surface.ts:199-200`. Only `reopen.mjs` and `layout.mjs` call the hook under `e2e/`.
- **F3** is settled: the comment is now conditional, and this part reads the record (§3 below).
- **F5** is settled at AI1.
- **F6** is settled at `:254`, with the R-SC1 assertion at `:168`.
- **F4** stays as ruled (ruling item 5). **F7** is the reviewer's. **F8** stays a note.

**Answers that change at the head:**
- §8 item 9 goes from held to not held.
- §8 item 1: `e2e-test-surface.ts` is in scope by class 9 (Amendment 17 item 3).
- §7 is now 496 of 760 lines over 11 files, by the worker's count. The overrun is recorded as class 8 in Amendment 17 item 3, and §7 still reads 10 files at main.
- Line shifts: the snapshot is now `regionParts.tsx:247`, `scaleReading` is `scaleBar.ts:66-70`, the U4 doc is at `scaleBar.ts:64` and `regionParts.tsx:234`, and `e2eSetViewState` is `e2e-test-surface.ts:337`.

That Amendment 17 came before the code is by the record's order; I did not check it with git.

## 2. §9's list for the architect, at 56897cb4

- **§0's departures and OPEN-1.** Stand.
  - The only edit under `canvas/` is the comment at `WorkingCanvas.tsx:149`.
  - No new handle method: `currentView?()` is at `:151`, with its body at `:1647`.
  - `ScaleItem` subscribes (`regionParts.tsx:247`), and `StudioLayout.tsx` is not edited.
- **docs/01 :21 and ADR-010 rules 1 and 6.** Stand.
  - A bar is shown only for `"metre"` (`scaleBar.ts:68`). Nothing is reprojected; the width is `2 ** zoom` (`:69`).
  - The zoom is read only while the store holds a box (`regionParts.tsx:247`).
  - The bounds are declared (`scaleBar.ts:12-17`; §7).
  - `role="img"` changes none of this.
- **Seams, against their actual interfaces.** Stand.
  - `currentView?()`: `WorkingCanvas.tsx:151`, `:1647`.
  - The report props and their call sites: the correction did not touch the file.
  - `createViewBoxStore`: `get` and `subscribe` at `FeaturePanel.tsx:30` and `:35-38`.
  - `CrsUnit`: assigned to `unit: string` (`regionParts.tsx:242`).
  - `STATUS_ITEMS`, `Slots` and the footer: `contributions.ts:52-58`, `:87`.
  - `e2eSetViewState`: `e2e-test-surface.ts:337`.
  - `doWheel`: `lib.mjs`.
  - `e2eReadWorkspace`: `App.tsx:1501-1508`.
  - The end-to-end proof from the real shape is now delivered: E-SCALE is green in run 1.
- **The caller rule.** Stands.
  - `scaleReading` is called at `regionParts.tsx:248`, and `scaleLabel` at `:252`.
  - `ScaleItem` is called at `App.tsx:2638`.
  - `readZoom` is defined at `App.tsx:1010`, passed at `:2638` and called at `regionParts.tsx:247`.
  - No export is left without a product caller (same-module reading, Amendment 2 item 4).
- **§8, item by item.**
  - 1: not held (class 9).
  - 2: not held.
  - 3: not held.
  - 4: not held. In product code, "ground" appears only at `scaleBar.ts:36`, in S-2's negation.
  - 5: not held (`:247`).
  - 6: not held. App has only `useCallback`.
  - 7: not held. `role="img"` is not a live region, and there is no timer and no await.
  - 8: not held. The correction adds no shown string.
  - 9: not held.
  - 10: not held.
  - 11: not held. The worker's report says verify-mutation runs none, and M6 was applied with a recorded diff and sha256 before and after (es-17, es-18, es-22).
  - 12: not held. The overrun is recorded as class 8, and §7 is unedited.
  - 13: not held.
  - 14: not applicable before the merge.

## 3. The series

**Run 1 at the head** (es-13, :19). Each row against §3:

| Row | Observed | Against §3 |
|---|---|---|
| Z1 | 100 m, 100.00 px | matches |
| Z2 | 500 m, 62.50 px | matches |
| Z3 | 20 m, 113.13 px | 113.137 within 1 px |
| Z4 | 100,000 m, 97.66 px | matches |
| Z5 | 0.1 m, 102.39 px | matches |
| Z6 | S-4, no bar | matches |
| W | zoom 0.930, 50 m (CRS), 95.25 px | equals 50 × 2^0.930 |
| D | S-3, no bar | matches |

- **What each bar row also checked:** the rect inside `.status-bar`, the title and the aria-label (`layout.mjs:558-564`).
- **The corpus hash** is checked against the manifest during the run (`:600-602`).
- **The other steps** (OPEN to BURST, and FIXTURES) all PASS, as §5 declares.
- **FILL's rows** differ between runs: 3877 at P0 against 3072 at the head. FILL's loop stops at its first 200 ms poll that has rows (`layout.mjs:477-487`) and asserts only that at least 1 arrived (`:492`). So the count is a timing sample, not a deviation.

**Runs 2 and 3:**
- **Run 2 (M6)** fails at Z2 and reads "100 m (CRS)" (es-19 :19), as §4 predicts. Z1 passes, because a zoom of 0 is Z1.
- **Run 3 (P0)** fails at Z1 because `.status-scale` is null (es-26 :19). That is the first assertion, and the only cause is a missing item, so I4 does not fire.
- **The red's commit id** is recorded: f9604f29505105b36b563ae435456cf035b36e04, in the tester's report (:15, :106) and in Amendment 19 item 1. It is not in the log itself; the checkout was verified by HEAD.

**What the dPR record decides.** By Amendment 13 item 5 (iv) and ADV-2026-11-27-25 item 5 (iv), the record of 1 means:
- (iv) stands;
- item 80's last sentence stays;
- the condition in the comment at `KNOWN-LIMITATIONS.md:576` is met;
- nothing goes to the advisor.

**Warm-up, warm start and the stopped apps.** None of them changes what a run shows.
- The warm-up ended at attach before any step (es-06).
- The warm start ran no step, and it used its own LOCALAPPDATA.
- Each of runs 1 to 3 launched its own app (log :35 in each).
- Every app left by a run was stopped, and nothing remained before the next run (report :69, :100, :111).
- The fixtures are identical before and after the series (es-03 and es-32).

## 4. The posture (ADV-2026-11-29-06 item 2)

- **(a) docs/09, read whole: changes nothing.** The piece adds:
  - no network access, grant, log, credential or socket;
  - no change to predicate admission;
  - no dataset text in what it shows: S-1 to S-4 are built from the zoom and the unit only (`scaleBar.ts:33-40`).
- **(b) ADR-019 and ADR-020: changes nothing.** There is no change to the data plane, src-tauri, the engine or the protocol, and the correction's file set has none.
- **(c) What the page may call: changes nothing.**
  - No file under `src-tauri/` or `capabilities/` changes, and no new command is called. `ScaleItem` and `scaleBar.ts` import no Tauri API (`regionParts.tsx:4-11`; `scaleBar.ts` has no imports).
  - The only change in `e2e-test-surface.ts` is a doc comment on an existing DEV seam (`:198-200`).

## 5. Verdict: PASS WITH NOTES

**N1. Evidence, a note. It blocks nothing and changes no code.**
- **What the record shows.** The record of 1 shows the page's ratio while E-SCALE ran. It is not independent evidence of the tester's display scaling.
- **Why.** The earlier steps call `page.setViewportSize` (`layout.mjs:248`, `:283`). Playwright 1.62.1's `_updateViewport` then sends `Emulation.setDeviceMetricsOverride` with `deviceScaleFactor: options.deviceScaleFactor || 1` (`frontends/shell/node_modules/playwright-core/lib/coreBundle.js:37731`, verbatim span). A context from `connectOverCDP` (`lib.mjs:159`, `:224`) sets no factor, so the override's factor is 1. That override is set again on E-FLOOR's call.
- **The clears** are sent on a new CDP session and swallow errors (`layout.mjs:264`, `:324`).
- **What the logs cannot tell apart.** After E-FLOOR, RESIZEQ and FILL measure the map at 480x552 and 758x552 (es-13 :15, :17). That is the 1024x640 floor's geometry, not native 1280x800's 668x712. It fits both of these readings:
  - the override persisted, in which case the ratio of 1 is emulated;
  - Playwright resized the window (`coreBundle.js:37738-37755`) and the clear worked, in which case the 1 is the display's.
- **Why it does not block.**
  - The condition the form and the comment set is a record of 1, and it is met in their own words.
  - The sentence the condition guards is a limit, and it rests on `canvas/viewportBbox.ts:16-22`'s measurement at the host's ratio of 1.0.
  - E-SCALE measures no map, and the README says so (`:746`).
  - No record at main calls the 1 the display's scaling.
- **Action.** None in this PR. Row AI5 stays the check at the human's own scaling, and later records should not describe this 1 as the display's scaling.

**Unchanged from the earlier parts.** F4 stands as ruled, and F8 stays a note. There is no Documentation finding, no unruled wording, and no Correctness or Architecture finding.

Files:
- D:/wt/scale/frontends/shell/src/layout/scaleBar.ts
- D:/wt/scale/frontends/shell/src/layout/scaleBar.test.ts
- D:/wt/scale/frontends/shell/src/layout/regionParts.tsx
- D:/wt/scale/frontends/shell/src/App.scale.test.tsx
- D:/wt/scale/frontends/shell/src/e2e-test-surface.ts
- D:/wt/scale/frontends/shell/e2e/layout.mjs
- D:/wt/scale/frontends/shell/e2e/README.md
- D:/wt/scale/KNOWN-LIMITATIONS.md
- D:/wt/scale/frontends/shell/MANUAL-WALKTHROUGH.md
- D:/wt/scale/frontends/shell/node_modules/playwright-core/lib/coreBundle.js
- D:/wt-data/scale/es-1130/es-13-run1-head.log
- D:/wt-data/scale/es-1130/es-19-run2-m6.log
- D:/wt-data/scale/es-1130/es-26-run3-p0.log
- D:/wt/read-1130f/governance/forms/frontends/SHELL-SCALE-DISPLAY-PREREGISTRATION.md
