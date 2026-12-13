*Filed by the custodian: the hand-back of the reviewer's build gate of milestone 5's PR A, attempt 2, at 84de1443e0a7eff97bfbe8ee2c7dbc064ec680c5 over the base 6bc401267d2ea4532215397b79264869b4c83570, read in D:/wt/m5a and at main 0f90777be062a54ff6011e1386a776bba96061c4 in the read checkout D:/wt/read-1130a. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-11-30T00:37:38Z and received at 2026-11-30T01:08:41Z (date -u). By the facts script, its records run from 2026-11-30T00:37:24Z to 2026-11-30T01:07:23Z, 196 on claude-opus-5-5; its calls: Bash 188, Read 48, SubagentHandback 1; 88 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 21835 bytes, sha256 33fc0ff9cb703871c81a24c520082395f4402c479ee1dd4458676740fe4d8304. Its words are the reviewer's.*

---

Verdict: PASS WITH NOTES (cut/shell-migration-milestone-5-pr-a @ 84de1443e0a7eff97bfbe8ee2c7dbc064ec680c5)

I read the form, rulings and reports at main 0f90777be062a54ff6011e1386a776bba96061c4, in D:/wt/read-1130a. The code is at 84de1443, in D:/wt/m5a, with a recorded base of 6bc401267d2ea4532215397b79264869b4c83570. The rulings cited are the advisor's under the delegation of 2026-11-13, not the human's. Nothing below is a quotation unless it is marked as byte-copied output. Logs are in D:/wt/m5a-logs/, every name containing r2. D:/wt/m5a's `git status --porcelain` was empty after every step.

## Checks

**1. Attempt 1's C-1, E-1 and D-1, and the architect's notes**
- **C-1 is closed.**
  - Commit 18697749 (2026-11-24T03:20:58+01:00) adds C-A7, red at 12a9aa98.
  - Commit 7c18e29f (03:24:46) changes the record-notice site from `raise` to `replaceBatch` (the site is now App.tsx:888-895).
  - Amendment 10 item 5 records this as class 9, filed at 4630fa09, 03:18:45, before the code.
  - I applied C-A7's mutation again at the head (check 4): it fails C-A7 at its own assertion "its owner replaced it: no occurrence count".
  - The test raises from the real report, not a hand-made event. Its mock `recordStep` throws `SkpCallError` with `skp.session_history_stopped`, a code the kernel really emits (kernel/src/session_history.rs:99; SKP-V0.md:1332).
- **E-1 is closed as a record.**
  - Amendment 11 files the re-sweep as post-result (`state/consults/2026-11-24-shell-migration-milestone-5-pr-a-re-sweep-at-the-base-architect.md`).
  - The comparison is filed (`...-comparison-of-the-re-sweep-with-the-head-architect.md`), and ADV-2026-11-24-08 rules on it.
  - Its e2e runs at the base are still owed (see check 6).
- **D-1 still stands for the closing amendment.** The register's predicted sets do not match what fails at the head (check 4).
- **Where the architect's notes landed:**
  - D-1 to D-3 at c62940ab.
  - D-4 through Amendment 12 items 2-4, at d3557b86.
  - ER-1/Q1 through ADV-2026-11-24-14 item 4, then Amendment 12.
  - Check 3 case 3 became C-U6b (Amendment 12 item 5, at d3876534/daea233c).
  - The plan-rules and ADR-texts gap went to its own narrow read (`state/consults/gates/2026-11-24-shell-migration-milestone-5-pr-a-narrow-read-plan-rules-and-adr-texts-architect.md`).
  - The class 9 order and App.layout questions are answered in check 7.

**2. Scope**
- Command: `git diff --numstat 6bc40126...84de1443` (saved as r2-numstat.txt).
- 27 files, all in §2.6 as Amendments 2, 4, 9, 12 and 26 amend it.
- No path under protocol/, kernel/, engine/, src-tauri/, residency/, streaming/ or skp/ (grep rc=1).
- The lock diff is 0 bytes. There is no .rs or Cargo file.
- package.json changes only the two script lines `e2e:conditions` and `e2e:conditions-baseline`.
- No file goes to the advisor.

**3. §7 count (base 6bc40126, add+del)**

| Group | Count | Ceiling | Notes |
|---|---|---|---|
| A-P | 651 | 994 | 641 in files with a ceiling, plus limits.ts 10 |
| A-T | 1,430 | 1,480 | 1,255 in files with a ceiling, plus 175 in files with no ceiling |
| A-E | 495 | 620 | conditions.mjs 230, conditions-baseline.mjs 265 |
| PR A | 2,576 | 3,094 | identical at 4caf319d and 093a5c6d |

- Files over their own row (class 8): App.conditions.test.tsx 562/480, conditionsConstants.ts 26/20, package.json 2/1.
- Files with no row (class 8 against 0): limits.ts 10, limits.test.ts 19, WorkingCanvas.wiring.test.tsx 51, App.lateResult.test.tsx 99, App.table.test.tsx 2, App.test.ts 4, conditions-baseline.mjs 265.
- Records outside the count: KNOWN-LIMITATIONS 12/50, MANUAL-WALKTHROUGH 31/120, e2e/README 17/40.
- §7 has not been edited: §7's block hashes to the same sha256 (45ee2c45…) at all 30 commits of the form.

**4. Mutations, applied again at the head**
- Driver: r2-driver.mjs with r2-mutations.mjs and r2-mutations-b.mjs. Run log: r2-mut-run.log. Per-mutation results: r2-mut-<id>.json.
- Procedure:
  - Each Old stands exactly once (the driver stops otherwise) and is replaced once.
  - Vitest 5.0.1 runs the mutation's named files, in one shared hold.
  - The file is reverted with `git -C D:/wt/m5a checkout --`; its sha256 equals the head's and porcelain is empty after each.
  - Baseline first, unmutated: 8 files, 120/120 pass.
- **All 28 fail at their own test's assertion.** There are no load or compile errors.
- **Mutation lines:** the line beside each test describes the register's mutation.
- **Observed failures, with the register's prediction:**
  - C-U1: C-U1 and C-U6 (predicted C-U1 and C-U3; C-U3 does not fail, as the dated line at conditions.test.ts:45 records).
  - C-U2: C-U2, plus C-U3, C-U7, C-R2 ×2, C-A6 and three lateResult tests (predicted C-U2 alone).
  - C-U3: C-U3, C-A1 and 19 others.
  - C-U4: C-U4, as predicted.
  - C-U5: C-U5 ×2 and C-A2 ×2, plus C-U6b and C-R1.
  - C-U6: C-U6 and C-U7a (predicted C-A3, which does not fail: App's `visibleFor` generation filter hides the old open's conditions).
  - C-U6a: C-U6a and C-U7b, as predicted.
  - C-U7, C-U7a, C-U7b, C-U7c: each its own test, as predicted.
  - C-U8: C-U8, plus C-A6.
  - M12-1: C-U6b at its new-id assertion. M12-4: C-U6b at its dismissal assertion. Both as predicted.
  - C-R1: C-R1, as predicted.
  - C-R2: C-R2 ×2, plus C-A1, C-A2, C-A3 and C-A6.
  - C-R3: C-R3, plus C-A1.
  - C-K1: C-K1, plus C-K2.
  - C-K2: C-K2, as predicted.
  - C-A1: C-A1, plus C-A3.
  - C-A2, C-A3, C-A4, C-A6, C-A7: each its own test, as predicted.
  - C-A5: C-A5, plus three lateResult tests.
  - M12-2: N8-G at assertion T. M12-3: N8-G at assertion C. Both as predicted.
- C-E1 and C-E2 need the app. They were observed at the port at 4caf319d; I did not run them.

**5. Suites at the head that start no app (shared hold; r2-all-run.log)**
- `npm run verify` in frontends/shell: rc 0; 132 test files, 1669 tests passed. It waited 38 times on a cargo package-cache lock held elsewhere; the wait is not a failure.
- `cargo fmt --all -- --check`: rc 0.
- verify-cites: rc 0, PASS over 3743 files.
- verify-quotes: rc 0, PASS (159 checked, 944 ruling cites resolved).
- verify.mjs (plan): rc 0, PASS.
- verify-test-claims: rc 0, PASS (901 claims).
- `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"`: rc 0, 623/623.
- `verify-mutation.mjs --base 6bc40126… --head HEAD`: **rc 1**, 2 of 44 new tests MISS.
  - The two MISS rows are `conditions.test.ts:285` (C-U6b) and `App.lateResult.test.tsx:877` (N8-G).
  - Their RECORDED MUTATION lines name them by id (M12-1 to M12-4), not by the full test name the heuristic looks for.
  - This is a check for the name only, not an observation; their mutations were observed in check 4.
- Every tool ran from the tree at 84de1443; verify-mutation.mjs was last changed at 7d24ed15.
- CI (`gh run list --branch cut/shell-migration-milestone-5-pr-a`): at 84de1443, "Product CI — shell" and "Ported notices" both succeeded. Every push back to 1b38e62c is green.

**6. §9's e2e suites (none run by me)**
- **Filed:**
  - C-E1 and C-E2 at d6c2daf6: VOID and FAIL (Amendment 24).
  - C-E1 and C-E2 at 4caf319d: PASS, each 12/12 (Amendment 31; the tester's report).
  - The statement on 84de1443: no code line of either suite differs. I confirmed it: `git diff 4caf319d 84de1443` changes one comment line in each suite's header (conditions.mjs:19, conditions-baseline.mjs:20) and one README line (933). I checked both comments against the code: the `class Void`, `process.exit(2)` on a listening CDP port (conditions.mjs:199-201; conditions-baseline.mjs:234-236) and the fatal error leading to exit 2.
- **Owed, with no filed record found by grep of state/consults, state/directives and governance/PLAN.yaml:**
  - (a) Every existing e2e suite at the base 6bc40126, the re-sweep's 27 (re-sweep line 231; comparison part 6 and line 144; ADV-2026-11-24-04 item 3).
  - (b) Every e2e suite at the head plus the two new ones (§9 as Amendment 4 amends it, form line 1430).
  - (c) The result of the `refusal-contract-baseline.mjs` assertion at the head that reads the status after the Dismiss (ADV-2026-11-24-08 item 3's condition), with the comparison's three likely breaks watched (item 4).
- By ADV-2026-11-26-19 item 4, the piece is not complete before these are made.

**7. ADV-2026-11-24-14 item 7**

(i) Each class 9 amendment, filed on main by `git -C D:/wt/read-1130a log -S`, against the first branch commit carrying its code. All amendments are on main's first-parent line. **Every one comes before its code.**

| Amendment | Filed on main | First code commit |
|---|---|---|
| 2 | caea224a, 2026-11-23T17:07:04+01:00 | e572348b, 23:51:08 (conditions-baseline.mjs, limits.test.ts); a17db128, 2026-11-24T01:12:05 (limits.ts) |
| 4 | a12ab7e2, 18:22:06 | e572348b, 23:51:08 (WorkingCanvas.wiring.test.tsx) |
| 9 | 4c278842, 2026-11-24T00:59:56 | a17db128, 01:12:05 (App.table, App.test, App.lateResult) |
| 10 (C-1) | 4630fa09, 03:18:45 | 18697749, 03:20:58 |
| 12 | 4b17d9da, 07:49:19 | d3557b86, 2026-11-27T01:47:30 |
| 26 | 9973f019, 2026-11-29T20:34:03 | f1a32558, 20:45:25 |
| 27 | 9b7a3a10, 21:37:34 | 093a5c6d, 21:49:42 |
| 30 | 1730c21c, 23:38:36 | 4caf319d, 23:45:45 |

(ii) Why `App.layout.test.tsx` needed no edit. It is unchanged over 6bc40126...84de1443 (`git diff --stat` is empty). The re-sweep (line 178) names four strip reads: 372, 383, 387 and 394. Each still holds at the head:
- **:372** `q(".attention-strip")`: the class stands at StudioLayout.tsx:388.
- **:383** the tag is SECTION: still `<section>` at :388.
- **:387** the DOM order header, layers, attention, map: unchanged. The `<aside>` is at :381, the strip at :388, `<main>` at :399, the Inspector `<aside>` at :404 and the footer at :470.
- **:394** the empty strip is hidden: `hidden={!attentionHasItems && attentionOthers === 0}` (:388).
  - `attentionHasItems` reads the ATTENTION slots (:315), now the single `attention.top` (contributions.ts).
  - With no condition, App's `attentionOf` gives null (conditions.ts), so the slot is null and `attentionOthers` is 0 (App.tsx:2264, :2541). The strip is therefore hidden.
- The file passes in the 1669-test run.

**8. §8, item by item (no hit unless I say so)**
1. No file is outside §2.6 and no protected path is touched (check 2).
2. There is no dependency or lock change.
3. `git grep -E '\.text (===|!==)'` over src/conditions/ gives rc 1 (the pattern self-tests at 1). The stream-terminal code comes from the kernel's typed `engine.*` prefix through `formatTerminalRefusal`, which exists at the base (formatTerminalRefusal.ts:33-45).
4. `raise` ends nothing; my C-U3 mutation, which adds such an end, is caught. `replaceBatch` ends only routes declared replaced-by-owner (urgency 3).
5. The top's element is in the strip. Problems' top row is S-10 text with no owner class (ProblemsTab.tsx:21-30).
6. Only the owner's Dismiss is added, gated by `routeEnds(route, "dismissed")`. C-R1 guards this.
7. and 8. Jobs is PR B's; src/jobs/ is absent at the head and FilterPanel is untouched.
9. The caller grep over exports of conditions.ts, conditionsConstants.ts and limits.ts finds a product caller for every value except `CONDITION_ROUTES`. That export is read outside its own file only by tests, but product reads it inside conditions.ts (`declarationOf`). The other items with no outside caller are types. Read against the C-1 fix: `replaceBatch` now has product callers for both replaced-by-owner routes (App.tsx:888, :2250). No App site calls `raise` for record-notice or save-notice. The store's `raise` does not itself refuse those routes; see note N-1.
10. No module states another's consequence. The surfaceRegistry statements name the shell's own store.
11. The new strings are the ruled words, without the mark (ADV-2026-11-24-04 item 4); sight is in the Part's step 6.
12. C-A7 starts from the real client shape (check 1).
13. The round 25 items:
    - The class 8 overruns are not yet recorded (owed to the closing amendment, D-4); §7 is not edited.
    - Class 9 order holds (check 7).
    - Among the amendments I read (10-13 and 24-33), none calls a verify-mutation run an observation.
    - I did not check pinned test-text spans beyond those amendments; that verdict is carried by ADV-2026-11-24-04 item 6.
14. verify-quotes PASS (tool at 84de1443); otherwise carried.
15. Carried from attempt 1 (ADV-2026-11-24-04 item 6).

**9. §4's text checks and the strings, byte for byte at the head (r2-strings.mjs, r2-kl.mjs)**
- S-3, S-4, S-5, S-6 and S-10 each stand once, in conditionsConstants.ts, as the template literals of ADV-2026-11-23-30 item 1.
  - S-5 is `Raised ${n} times in all. The latest:` with `n` = occurrences.
  - S-1 `Problems` is `PROBLEMS_LABEL`.
- KNOWN-LIMITATIONS items 77, 78 and 79 (lines 560, 564, 568) are byte-equal to KL-A, KL-D and KL-E once the file's bold markers and line break are removed. KL-B and KL-C are absent, as Amendment 9 places them in PR B.
- S-12 and S-13: surfaceRegistry.ts changes only the names (`dismiss(id)` for the two old setters; "Problems" added to the tab list).
- No Old is left:
  - no `setCanvasRefusal` setter in surfaceRegistry;
  - S-5 has no placeholder mark;
  - the `.text ===`/`.text !==` check is clean;
  - src/jobs/ is absent.

**10. The security posture sentence (ADV-2026-11-29-06 item 2), for PR A's diff over 6bc40126**
- **(a) What docs/09 covers (read whole, 63 lines): changes nothing.**
  - The diff adds no network access, grant or export/publish path (lines 5-21).
  - It adds no path from data-borne text to a tool call, no plugin and no credential (lines 23-28).
  - It touches no socket, origin or CSP: src-tauri/ is untouched, so tauri.conf.json's `"csp": null` is unchanged (lines 30-43).
  - It touches no predicate admission (lines 45-53) and no telemetry (lines 55-59).
  - Attribution is unchanged: the Dismiss still records `gui-action` (App.tsx:940, as at the base's :2487).
- **(b) How the data plane admits a consumer (ADR-019 read whole; ADR-020 lines 1-150 read): changes nothing.**
  - There is no change under protocol/, kernel/, streaming/ or src-tauri/.
  - No ticket, `viewport_query`, `binding_data_plane_attach` or origin code is touched.
  - App's terminal handler only raises into the view store, after the existing `logSessionEvent` and generation guard (App.tsx:1931-1950).
- **(c) What the page may call (the app's commands and the files under capabilities/): changes nothing.**
  - No file under src-tauri/ (and so none under capabilities/) is in the diff.
  - In product src (tests excluded), the count of added `invoke(`, `@tauri-apps` and `__SPATIAL_E2E__` lines is 0.
  - The tests and suites use only E2E hooks that exist at the base: openPath, e2eOpenProjectFolder (e2e-test-surface.ts), e2eSaveProjectToFolder, getResidencyArm and setResidencyArm.

## Findings

**Correctness:** none.

**Evidence:** none that this gate holds open. The e2e runs of check 6 are owed by the rulings' own order (ADV-2026-11-24-04 item 3, ADV-2026-11-24-08 item 3, ADV-2026-11-26-19 item 4); they are conditions of the merge, not results this gate certifies. If the advisor reads §9's "Suites, green first" as binding on this gate itself, this verdict would be FAIL on Evidence for those runs.

**Documentation (each must be fixed before the merge):**

- **D-1. Register class 2 (attempt 1's D-1, now with what fails at 84de1443).** The closing amendment records the observed sets of check 4 against the predictions: C-U1, C-U2, C-U3, C-U5, C-U6 (C-A3 never fails), C-U8, C-R2, C-R3, C-K1, C-A1 and C-A5. This changes no code.

- **D-2. ADV-2026-11-24-08 item 3 (a), F-4: replacement words for `frontends/shell/src/App.test.ts`, comments only.**
  - First, an amendment must name the class-3 exception before the edit. ADV-2026-11-24-08 is not yet carried on the form: `grep 'F-4\|ADV-2026-11-24-08'` on the form gives 0.
  - These are not the human's words; they are a test comment. The worker applies them with no re-gate, and the PR body lists them.
  - Each Old stands once at 84de1443 and each New stands 0 times before and once after (r2-f4-words.mjs). The file goes from 1452 to 1454 lines and App.test.ts's count from 4 to 26, so A-T becomes 1,452 of 1,480 and PR A 2,598.
  - **Pair 1** (lines 337-339).
    Old:
    ```
      // own event union (TypeScript itself refuses one) -- App.tsx's Dismiss button calls
      // `setCanvasRefusal(null)` directly and never reaches `nextResidencyStatus`/`setResidencyStatus`
      // at all, which is the actual mechanism proving survival: see `App.tsx`'s own Dismiss `onClick`.
    ```
    New:
    ```
      // own event union (TypeScript itself refuses one). Since milestone 5, App.tsx's Dismiss calls
      // `dismissCondition`, which dispatches the condition store's `dismiss` and, by reading, reaches no
      // setter of the residency status; the proof in the app is `e2e/refusal-contract-baseline.mjs`'s read
      // of `.residency-status` after the Dismiss.
    ```
  - **Pair 2** (lines 342-347).
    Old:
    ```
    // Survival-through-dismiss, proven the way App.tsx actually wires it: `canvasRefusal` and
    // `residencyStatus` are two independent `useState` cells, and only the `.canvas-refusal` Dismiss
    // button's `onClick` (`() => setCanvasRefusal(null)`) exists in the component -- there is no code
    // path from that click to `setResidencyStatus` at all. Modelled here with two independent state
    // cells (no DOM) driven by the same setter functions `admitAndResetStaleUiState`/`App.tsx` use, so
    // this is an assertion about the actual wiring, not a restatement of `nextResidencyStatus`'s type.
    ```
    New:
    ```
    // Survival-through-dismiss, as App.tsx held it before milestone 5: `canvasRefusal` and
    // `residencyStatus` were two independent `useState` cells, and the `.canvas-refusal` Dismiss
    // button's `onClick` recorded the action and called `setCanvasRefusal(null)`. Modelled here with two
    // independent state cells (no DOM): a model of that earlier wiring, not of the app at this head. Since
    // milestone 5 the Dismiss goes to the condition store (`dismissCondition` in App.tsx dispatches `dismiss`) and, by
    // reading, reaches no setter of the residency status; the proof in the app is the assertion of
    // `e2e/refusal-contract-baseline.mjs` that reads `.residency-status` after the Dismiss.
    ```
  - **Pair 3** (line 366).
    Old:
    ```
        // Dismiss: App.tsx's button onClick is `() => setCanvasRefusal(null)` -- nothing else.
    ```
    New:
    ```
        // Dismiss, as App.tsx's button was before milestone 5: it recorded the action and called `setCanvasRefusal(null)` -- nothing else.
    ```
  - **Clause check:**
    - "two independent useState cells" before milestone 5: base App.tsx:944 and :974.
    - "recorded the action and called setCanvasRefusal(null)": base App.tsx:2483-2488. I also dropped the old claim of "the same setter functions admitAndResetStaleUiState… use": at the head App passes `setCanvasRefusal: () => undefined` (App.tsx:1208).
    - "Dismiss calls dismissCondition": ConditionView's Dismiss calls `onDismiss`, which App wires to `dismissCondition` (App.tsx:2541).
    - "dispatches dismiss": App.tsx:941.
    - "reaches no setter of the residency status": `dismissCondition` (App.tsx:939-942) calls only `recordNamed` and `dispatchConditions`. The `setResidencyStatus` sites are at :262, :1821, :1960, :2009 and :2499, and none is reached from it; the reducer is pure.
    - "the proof is refusal-contract-baseline.mjs's read after the Dismiss": refusal-contract-baseline.mjs:268-282 at 84de1443.
  - The assertions and the test names are unchanged.

- **D-3. The closing amendment carries ADV-2026-11-24-08 whole**, by reference:
  - F-1 and F-2 superseded lines; the Part letter; F-4 (b)'s three e2e comments left owed; N-1's three points; item 5's late files and lateResult lines; item 6's pins.
  - It also carries the result of the F-4 condition (check 6 (c)).
  - Words only.

- **D-4. Class 8, in the closing amendment.**
  - The files over their row: App.conditions.test.tsx, conditionsConstants.ts, package.json.
  - The files with no row: limits.ts, limits.test.ts, WorkingCanvas.wiring.test.tsx, App.lateResult.test.tsx, App.table.test.tsx, App.test.ts, conditions-baseline.mjs.
  - The figures are those of check 3, read by §7's command at the final head.
  - Amendment 10 item 4 names only three files.

- **D-5. verify-mutation rc 1.** The closing amendment records the rc and its two MISS rows (C-U6b, N8-G), naming the tool's commit: the tree at 84de1443, script last changed at 7d24ed15. It does not call the run an observation; check 4 observed both tests' mutations.

- **D-6. The e2e order.** ADV-2026-11-24-04 item 3 puts the base runs before any e2e run at the head. Rows C-E1 and C-E2 ran at the heads d6c2daf6 and 4caf319d, and I found no filed base run. The closing amendment records this as it happened, and it goes to the advisor. The two new suites cannot run at the base, so their results are not affected. The base runs must still come before any existing suite runs at the head.

**Note (no finding):**
- **N-1.** Amendment 4's A4-1 reading, that replaced-by-owner routes are never raised by `raise`, holds through App's callers only. The store's `raise` (conditions.ts:138-170) accepts any route. C-A6 and C-A7 guard the two App sites.

None of the corrections above changes code; D-2 changes comments in a test file only.

Files: D:/wt/m5a-logs/r2-mut-run.log, D:/wt/m5a-logs/r2-mut-summary.json, D:/wt/m5a-logs/r2-all-run.log, D:/wt/m5a-logs/r2-verify.log, D:/wt/m5a-logs/r2-verify-mutation.log, D:/wt/m5a-logs/r2-numstat.txt, D:/wt/m5a-logs/r2-f4-words.mjs, D:/wt/m5a-logs/r2-strings.mjs, D:/wt/m5a-logs/r2-kl.mjs. Disk at the end: C: 41357 MB, D: 45892 MB.
