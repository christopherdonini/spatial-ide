*Filed by the custodian: the hand-back of the reviewer's build gate of the scale piece (`shell-scale-display`), its run part (the form's Amendment 18 item 5; Amendment 19 item 3), at 56897cb477be31fed65a898a38dde8a3b3936de1, read in D:/wt/scale and at main 5bfa515e9e7ff87c2d0bb447e03609ebd369d2fa in the read checkout D:/wt/read-1130f. Its read part, with no verdict, is `state/consults/gates/2026-11-27-shell-scale-display-build-gate-reviewer-read-part.md` (Amendment 16). The reviewer (claude-opus-5-5) was dispatched as logged at 2026-11-30T12:06:34Z and received at 2026-11-30T12:31:53Z (date -u). By the facts script, its records run from 2026-11-30T12:06:27Z to 2026-11-30T12:30:43Z, 116 on claude-opus-5-5; its calls: Bash 116, Read 18, SubagentHandback 1; 58 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 18773 bytes, sha256 7254d81bdd3015510a73494ad9287d16263d924b7ba423b32bbd64dfac180c33. Its words are the reviewer's.*

---

RUN PART: scale at 56897cb4 (reviewer): PASS WITH NOTES; mutations M2, M5 observed; checks all green; series meets the form; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 1; cut/shell-scale-display @ 56897cb477be31fed65a898a38dde8a3b3936de1

The build gate's run part, by the reviewer, for shell-scale-display (draft PR #368).
- **Code:** read and run in D:/wt/scale. HEAD was 56897cb477be31fed65a898a38dde8a3b3936de1 on cut/shell-scale-display. `git status --porcelain` printed nothing at the start, after each revert and at the end.
- **Records:** read in D:/wt/read-1130f at main 5bfa515e9e7ff87c2d0bb447e03609ebd369d2fa.
- **Quoting:** everything below is my paraphrase unless it is marked verbatim. No ruling is quoted. Rulings are cited by id and item.

## 1. The correction (cbea7d4e..56897cb4)

`git diff --stat cbea7d4e 56897cb4` lists 9 files, 16 insertions and 13 deletions. One commit, as Amendment 18 item 1 says.

**The ruling's words, by script.** D:/wt-data/scale/tmp-rp/words.py took the six ````text fences of ADV-2026-11-27-29 from the filed ruling and counted them in the head files (e2e-test-surface.ts with its doc-comment wraps joined):
- each of the 11 Olds occurs 0 times;
- each of the 11 News occurs once;
- each of the 3 added lines occurs once.

This agrees with Amendment 18 item 2.

**Each place, against the ruling:**
- **Item 1 (way (b)).**
  - scaleBar.ts:6 is the header span's New, and :11 is the doc line's New.
  - `export const SCALE_BAR_MAX_PX = 150;` is gone. `SCALE_BAR_MAX_PX` occurs nowhere under frontends/shell/src or e2e except scaleBar.test.ts:21, :45, :46 and :54.
  - In scaleBar.test.ts the import name is gone from :11-18, and :20-21 are the ruling's two lines.
  - U-SB2's title (:46), its assertions (:53-58) and M2's comment (:45) are unchanged.
- **Item 2.** e2e-test-surface.ts:198-200 holds the New, wrapped. The clause check holds: `grep -rln e2eReadWorkspace e2e src` finds only reopen.mjs and layout.mjs under e2e/, and layout.mjs:590-591 reads `.view.zoom` after the notch.
- **Item 3.**
  - regionParts.tsx:233 is the added doc line, directly after the `role="status"` line (:232). :254 gains `role="img"` on the bar's div only. The S-3 and S-4 divs (:250-251) carry no role and no label.
  - scaleBar.ts:34 is S-2's doc New.
  - App.scale.test.tsx:167-168 are the two News.
  - layout.mjs:563 is the message New.
- **Item 4.** e2e/README.md:746 holds both News.
- **Item 5.** The KNOWN-LIMITATIONS.md:576 comment span is F3's New, and MANUAL-WALKTHROUGH.md:2144 row AI1 is F5's New. Nothing changed for F4, as the ruling has it.

**Which changed lines are code** (not a comment, doc or test text), and which mutation each bears on:
- scaleBar.ts: the removed `export const SCALE_BAR_MAX_PX = 150;`. It bears on M2, whose test read that name. Lines :6, :11 and :34 are docs.
- scaleBar.test.ts: the removed import name and the new `const SCALE_BAR_MAX_PX = 150;` (:21). These are file-level test code that U-SB2 reads, so they bear on M2. :20 is a doc.
- regionParts.tsx:254: `role="img"` in `ScaleItem`'s render, product code. It bears on M5, in the same component and test. :233 is a doc.
- App.scale.test.tsx:167-168: R-SC1 case (ii)'s expectations, M5's test. :168 changes an assertion (the role is now expected to be `"img"`); :167 changes a message only.
- layout.mjs:563: an error message in `assertBar`. That is test text, bearing on M6 only in what the message says.
- e2e-test-surface.ts, README, KNOWN-LIMITATIONS and the walkthrough: comments and docs only.

**M1, M3 and M4: not touched.**
- M1's line (`readingAtPxPerUnit`, scaleBar.ts:56), M3's function (`scaleLabel`, :43-46) and M4's line (`scaleReading`, :68) are outside the diff's hunks, which are :3-16 and :31-37.
- The bodies of U-SB1 (:25-43), U-SB3 (:63-76) and U-SB4 (:79-90) are unchanged. Their line numbers moved by +2, so M1's recorded assertion, :25 at cbea7d4e, is now :27.
- So M1, M3 and M4 stand as observed at cbea7d4e (Amendment 17 item 5). None was re-observed.

**Anything else changed:** nothing outside the ruling's items 1 to 5.

**Order.** Amendment 17, which declares the class 9 and class 8 of these items, is on main at b6f8d680 (committed 2026-11-27T16:23:00+01:00). That is before 56897cb4 (2026-11-27T16:24:57+01:00).

## 2. The mutations at 56897cb4

- **Means.** Applied by `python3 D:/wt/scale-logs/mutate.py Mn`. The driver's sha256 is a7ec5f85…dae, the same as the read part's.
- **Revert.** By `python3 D:/wt-data/scale/tmp-rp/revert.py Mn` (sha256 b750c609…be20). It reads the same table from mutate.py, asserts that the New occurs once, and writes the Old back.
- **Runs.** Each run was one shared hold, from frontends/shell, with TMP and TEMP set to D:/wt-data/scale/tmp-rp.
- **Bytes before.** scaleBar.ts was 3cee7d95…841c and regionParts.tsx 8d2eae0f…122a. Each blob equals `git rev-parse HEAD:<path>`.

| Mutation | Command, log | rc | Fails at | Revert |
|---|---|---|---|---|
| M2 (`[1, 2, 5]` becomes `[1, 5]`) | `npx vitest run src/layout/scaleBar.test.ts -t "the bar is never shorter"`, rp-01-M2.log | 1 | U-SB2, scaleBar.test.ts:54:87. Verbatim: `AssertionError: zoom -18.34375: the width stays under SCALE_BAR_MAX_PX: expected 150.29724551276078 to be less than 150`. 1 failed, 3 skipped. | scaleBar.ts sha256 3cee7d95…841c again; porcelain empty |
| M5 (the `useSyncExternalStore` call becomes one read) | `npx vitest run src/App.scale.test.tsx`, rp-02-M5.log | 1 | R-SC1 case (ii), App.scale.test.tsx:164:62. Verbatim: `AssertionError: (ii) the label for zoom 0: expected undefined to be '100 m (CRS)' // Object.is equality`. 1 failed of 1. | regionParts.tsx sha256 8d2eae0f…122a again; porcelain empty |

- **M2.** It fails at the first sweep width of 150 or more, the same value as at cbea7d4e. That is §4's set as Amendment 2 item 11 has it. The -t filter skipped U-SB1, which also failed at cbea7d4e and was not run here.
- **M5.** It fails at (ii) (Amendment 2 item 11). The assertion is above the lines the correction changed.
- Both failures are at the test's own assertion, not a compile or import error.

## 3. The checks that start no app, at 56897cb4

Disk before each heavy command: C: from 42532 down to 42521 MB, D: from 46277 down to 46207 MB. Every command was in its own shared hold. Logs are in D:/wt-data/scale/rp-1130.

| Check | Command | rc | Summary |
|---|---|---|---|
| Format check | none | — | frontends/shell/package.json has no format script, and product-ci-shell.yml runs none. Not run and not counted (D4, Amendment 16 item 4). |
| Typecheck | `npm run typecheck` (frontends/shell), rp-03 | 0 | pretypecheck built the viewer and NOTICE; `tsc --noEmit` printed no error |
| Tests | `npm test` (pretest builds), rp-04 | 0 | Verbatim: `Test Files  134 passed (134)` / `Tests  1688 passed (1688)` |
| node --test | `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"` (repo root, as governance-ci.yml:150), rp-05 | 0 | tests 623, pass 623, fail 0 |
| verify-cites (tool e0c84fe2) | `node scripts/plan/verify-cites.mjs`, rp-06 | 0 | Verbatim: `verify:cites PASS — every rooted (in-tree) path:line reference across 3747 file(s) resolves. (221 loose reference(s) advised above.)` |
| verify-quotes (e46167d5) | `node scripts/plan/verify-quotes.mjs`, rp-07 | 0 | PASS: 159 checked, 128 verified, 30 baselined, 0 hash-reference errors, 944 ruling cites resolved, 0 ruling-cite errors |
| verify-test-claims (494cea7b) | `node scripts/plan/verify-test-claims.mjs`, rp-08 | 0 | PASS: 901 claimed tests across 293 files |
| verify-mutation (7d24ed15) | `node scripts/plan/verify-mutation.mjs --base 530d7b0eff587cce7c71da26295c5dfa2602b63c --head HEAD`, rp-09 | 0 | Verbatim: `verify:mutation PASS — all 5 new test(s) have a recorded mutation naming them.` This is a check, not an observation. |
| verify:plan (494cea7b) | `node scripts/plan/verify.mjs`, rp-10 | 0 | PASS against the branch's PLAN.yaml |

Notes on the runs:
- During `npm test`, the existing noticeDeterminism test's `cargo metadata` printed 36 lines of "Blocking waiting for file lock on package cache", as at cbea7d4e. It passed, and I ran no cargo command.
- verify-quotes and verify-test-claims waited for the hold past 180 s and went to the background, each in its own hold. verify-mutation and verify:plan were granted shared holds while the verify-quotes hold was still open. Each command ran in a hold of its own.

## 4. §7's count at 56897cb4

Command (§7, with Amendment 8 item 6's base): `git diff --numstat 530d7b0e...56897cb4 -- frontends/shell ':!frontends/shell/MANUAL-WALKTHROUGH.md' ':!frontends/shell/e2e/README.md'`. `git merge-base 530d7b0e HEAD` printed 530d7b0e. Summed by awk, verbatim: `ins 491 del 5 total 496 files 11`.

| File | Lines | Ceiling |
|---|---|---|
| scaleBar.ts | 70 | 90 |
| regionParts.tsx | 38 | 45 |
| App.tsx | 7 | 20 |
| contributions.ts | 1 | 3 |
| styles.css | 15 | 25 |
| WorkingCanvas.tsx | 2 | 3 |
| scaleBar.test.ts | 91 | 180 |
| StudioLayout.test.tsx | 1 | 2 |
| App.scale.test.tsx | 184 | 240 |
| layout.mjs | 84 | 150 |
| e2e-test-surface.ts | 3 | none (class 8, Amendment 17 item 3) |

- **Outside the count:** KNOWN-LIMITATIONS 4 of 10, walkthrough 29 of 45, README 2 of 20.
- **Against Amendment 18 item 3:** it gives 496 of 760 over 11 files, every file under its ceiling. That is equal.
- **§7 not edited:** lines 1-323 of the form hash be9bcb52… at b42c0ed7 and at main.
- **Append-only:** the form at d0602902 (1271 lines) is a byte prefix of main's form (sha256 938118df… for both).

## 5. §2 item 7's clause checks at 56897cb4

- **"not known to be in metres" holds for degree, other and unestablished.** It holds:
  - `CrsUnit` is four values (skp/types.ts:114);
  - scaleReading returns `not-metre` for any unit but `metre` (scaleBar.ts:68);
  - U-SB4 asserts it for all three (scaleBar.test.ts:81);
  - the engine records a single unit only when both axes name it, and Unestablished otherwise (engine/src/geoparquet.rs:815-832).
- **"at the map's current zoom" is the zoom of the last reported box.** It holds:
  - the snapshot is `getBox() === null ? null : readZoom()` through `useSyncExternalStore` (regionParts.tsx:247);
  - readZoom is `canvasRef.current?.currentView?.()?.zoom ?? null` (App.tsx:1010);
  - the slot passes the store's get and subscribe (App.tsx:2638).
- **S-4 is shown exactly when k is out of range.** It holds:
  - `out-of-range` comes back for k below the minimum (scaleBar.ts:56), past the maximum (:59), or where 2^zoom is 0 or Infinity (:50);
  - S-4 renders only for `out-of-range` (regionParts.tsx:251).
- **The strings.** S-1 to S-4 are unchanged by the correction (scaleBar.ts:33, :36, :38, :40). Only S-2's doc comment changed.

## 6. The branch's CI at 56897cb4

`gh run list --branch cut/shell-scale-display` shows nine runs with headSha 56897cb4, all completed with success:
- on push: Ported notices and Product CI — shell;
- on pull_request: Ported notices, Product CI — shell, DCO sign-off, Rust fmt, Exposure scan, Product CI — Rust workspace and Governance CI — plan, queue, site.

`gh pr checks 368` exited 0. Each of its 14 checks is pass, the L1 cargo tests on macOS, Ubuntu and Windows among them. The PR's headRefOid is 56897cb4, it is a draft, and its base is main (ADV-2026-11-28-10).

## 7. The series (filed report, and the logs in D:/wt-data/scale/es-1130)

**Run 1 (es-13, rc 0), against §3 and §4 row by row.**
- The E-SCALE line, verbatim: `[E-SCALE] PASS (4417ms): Z1 100 m 100.00px; Z2 500 m 62.50px; Z3 20 m 113.13px; Z4 100,000 m 97.66px; Z5 0.1 m 102.39px; Z6 SHELL-SCALE-DISPLAY S-4; Z1 100 m 100.00px; W zoom 0.930 50 m (CRS) 95.25px (Z1 was 100 m (CRS)); D SHELL-SCALE-DISPLAY S-3, no bar; devicePixelRatio 1`
- Z1 to Z5 match §3's L and widths within 1 CSS px (100, 62.5, 113.137, 97.656, 102.4).
- Z6 shows S-4 and no bar.
- W's zoom is not 0. Its label and width are `scaleReading`'s: 50 × 2^0.930 is about 95.3, and 20 × 2^0.930 is under 60. The width check passed in `assertBar`.
- D shows S-3 and no bar. It ran after the I5 hash check, which passed.
- The rect check and the title and aria-label check are inside `assertBar` (layout.mjs:558-564), so they passed at every bar row.
- The other 11 steps PASS (the declared-unchanged steps), and FIXTURES are unchanged.
- es-03 and es-32 diff empty.
- The series meets the form.

**Run 2 (M6, es-19, rc 1).**
- E-SCALE fails at Z2, verbatim: `E-SCALE Z2: .status-scale reads "100 m (CRS)" within 30000ms, expected "500 m (CRS)"`. That is the place §4 and Amendment 2 item 11 predict.
- The mutation is recorded with its diff (es-18) and with App.tsx's sha256 equal before and after (es-17 and es-22, both c8a9db31…7874).
- Its commit, the head 56897cb4, is recorded in the report and in Amendment 19 item 1.

**Run 3 (P0 f9604f29, es-26, rc 1).**
- E-SCALE fails at Z1, its first assertion, verbatim: `E-SCALE Z1: .status-scale reads null within 30000ms, expected "[P6 placeholder] 100 m (CRS)"`.
- `null` means no `.status-scale` element (layout.mjs:540-557; ScaleItem at f9604f29 returns null for `none`). So the failure is the one I4 allows, and the placeholder in the expected text does not bear on it.
- The commit id is not in the log or the results JSON. It is recorded in the report (the checkout verified as f9604f29…) and in Amendment 19 item 1. That meets §4's "recorded with the commit id" at the record.

**Do any of these change what a run shows? No.**
- **The warm-up launch** failed at the 300 s attach wait before any step, so it is no run of the suite.
- **The warm start** built and launched the app and closed it, with no leftover. Run 1's log says it launched the app itself (layout.mjs:678, the `launched` flag), so run 1 is not an attach to the warm-start app.
- **The apps stopped after each run:** without the stops, runs 2 and 3 would have attached to the previous build. Each of their logs says this run launched the app, so each ran its own code. The stops are what make the M6 and P0 reds valid.
- **The FILL figure** is 3072 rows in runs 1 and 2 at the head and 3877 in run 3 at P0. FILL asserts at least one stream and one row (layout.mjs:492) and records the count, and every map size and cell count in the line is the same. I did not establish the cause. No result of this piece rests on it.

**Notes, not findings:**
- At f9604f29, layout.mjs's corpus paths had single backslashes (fixed at 1d613b04, by `git diff f9604f29 56897cb4`). Run 3 stops at Z1 and never reaches D, so this touches nothing.
- M6's further cases in Amendment 2 item 11's table (W, and R-SC1 (iii)) are not observed. No record calls them observed.

## 8. The posture (ADV-2026-11-29-06 item 2)

- **(a) docs/09, read whole: changes nothing.**
  - The piece adds a status-bar display (App.tsx:1010 and :2638; regionParts.tsx:236-259; scaleBar.ts:1-70, pure with no I/O; styles.css) and one DEV-seam doc comment (e2e-test-surface.ts:198-200).
  - A grep of the added lines under frontends/shell/src and e2e for invoke, `__TAURI`, fetch(, WebSocket, capabilit, localStorage and console. found nothing (rc 1).
  - No grant, socket, credential, log, predicate or telemetry line. S-2 carries only `scaleLabel`'s digits, no dataset text.
- **(b) ADR-019 and ADR-020: changes nothing.**
  - `git diff --name-only 530d7b0e...56897cb4 -- engine protocol kernel` is empty.
  - No file under src-tauri, and no data-plane client file under src/skp or src/streaming, is in the 14-file list.
- **(c) what the page may call: changes nothing.**
  - No file under src-tauri or capabilities/, and no lockfile, package.json or workflow is touched (the name-only grep found nothing, rc 1).
  - No invoke is added. The DEV seam changed a comment only.
- **My read part's statement.** It made no posture statement, because it predates the ruling. Its nearest statement, §8 item 3 (no dependency, lockfile, workflow, wire, kernel, engine or src-tauri change), still stands at 56897cb4.

## 9. The verdict: PASS WITH NOTES

- **No Correctness or Evidence finding.**
  - C1 is closed: `SCALE_BAR_MAX_PX` is no longer exported, and §8 item 9 is now untrue.
  - E1 stands as class 2 (Amendment 17 item 5).
  - The DPR record that KNOWN-LIMITATIONS item 80's last sentence, and its comment, rest on is 1 (es-13). So the sentence stands and nothing goes to the advisor under ADV-2026-11-27-28 item 2.
- **§8 at the head:**
  - item 1: e2e-test-surface.ts is in by class 9, before its code;
  - item 7: `role="img"` is not `role="status"`, and is class 9 before its code;
  - item 12: the 11th file is class 8, and §7 is not edited.
  - All other items are as the read part found them.

**D-RP1. Documentation, must-fix before the merge. No code change. PR 368's body is stale after the series.**
- These are the custodian's words, not ruled.
- Each Old was counted once in `gh pr view 368 --json body` (saved as rp-11-pr368-body.txt).
- The changes:
  1. Old: `Amendments 1 to 18 are on main:`
     New: `Amendments 1 to 19 are on main:`
  2. Old: `Amendment 18, the correction, at d0602902.`
     New: `Amendment 18, the correction, at d0602902; Amendment 19, the E-SCALE series at 56897cb4, at 5bfa515e.`
  3. Old: `  - E-SCALE by the tester at the port, last in the port's order;` followed by its newline.
     New: `  - E-SCALE by the tester at the port, done: run 1 green, M6 red at Z2, P0 red at Z1, devicePixelRatio 1 (the form's Amendment 19);` followed by a newline.
  4. Old: `  - then the gates' run parts, each reading the correction; the reviewer observes M2 and M5 again at 56897cb4.` followed by its newline.
     New: `  - then the gates' run parts, each reading the correction and the series; the reviewer's observed M2 and M5 again at 56897cb4.` followed by a newline.
  5. Old: ``  - the correction's, at `state/consults/gates/2026-11-27-shell-scale-display-correction-29-worker-report.md`.``
     New: ``  - the correction's, at `state/consults/gates/2026-11-27-shell-scale-display-correction-29-worker-report.md`;`` then the new line ``  - the E-SCALE series, at `state/consults/gates/2026-11-30-shell-scale-display-e-scale-series-at-56897cb4-tester-report.md`.``

**Carried, not new findings:**
- D2: one reference owed at the closing amendment.
- D4: recorded in Amendment 16 item 4.
- The architect's F-items stand as Amendments 15 to 17 have them.

## Files

- **Logs (new, none overwritten):** D:/wt-data/scale/rp-1130/rp-01-M2.log to rp-10-verify-plan.log, and rp-11-pr368-body.txt.
- **Helpers:** D:/wt-data/scale/tmp-rp/revert.py and D:/wt-data/scale/tmp-rp/words.py.
- **The worktree:** no build output shows in porcelain. HEAD is unchanged. Last disk reading: C: 42524 MB, D: 46207 MB.
