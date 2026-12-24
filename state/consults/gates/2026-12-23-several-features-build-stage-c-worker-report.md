SF BUILD C: STOPPED at step 8: `e2e:table` is red (PC-E1 fails because `SPATIAL_E2E_FILTER_ZONE_COUNTS` is not set; PC-E2 to PC-E4 pass), so by the brief's rule the series ended there. Nothing was pushed. The details below carry the figures the format asks for.

Summary of the figures: head 09bf4cf1470ebda8759ad1df485472cc9546189e, local only; commits 8; the filter asked in the picking pass yes; unit tests exit 0; new unit tests 8 of 7 (see departure 1); suite green at 22 of 22 step runs; mutations red as named 25 of 25; cost option ends yes, answers as declared 22 of 22, equal with every layer drawn yes; fence bytes equal; item 60 untouched yes; suites green 3 of 7 (selection, regression, attributes); typecheck exit 0; cites exit 0; quotes exit 1 (see 11); test-claims exit 0; verify-mutation exit 0 at the head (it was exit 1 once, see 12).

Remote: `git ls-remote origin refs/heads/cut/several-features-under-the-pointer` still names the starting head 16a68645f1093fa3bac778fc93a03264796e2878. The worktree D:/wt/sf-build-1222 holds all 8 commits unpushed and its status is clean. The push in its own call is for the custodian to order. Nothing of mine is running.

Model: Sonnet 5.5.

### 1. Departures and points that can be read another way

1. "New unit tests n of 7": I added SF23 to SF30, which is 8 tests. SF28 has two places: `WorkingCanvas.test.ts` for the scheduler, and the mounted canvas in `WorkingCanvas.wiring.test.tsx`.
2. The first mutation-driver hold line (m-08) was started without the PREFIX at the head. The driver sets the same six variables in the env of each `npm test` child. Every later hold line carries it at the head.
3. SF30-b (keep the stored pixel after a drag, K6 case (v)) stayed green on the committed SF30 test and on three stronger uncommitted tries. The brief said to strengthen once; I made four uncommitted tries and one committed. It went red only on the count of `camera-settle-repick` trace lines (commit 9403710).
4. The cost option's driver (`e2e/several-features.mjs`) needed three corrections of my own harness (the form allows four):
   - Round 1: the click answer waits for the list when the last-click line already says "several features there" (race, in commit c30dc18).
   - Round 2: the hook-presence check moved after the first file opens, because `severalFeaturesCost` is registered only once a canvas is mounted.
   - Round 3: a click waits up to 30 s for its change, because the unfiltered every-layer clicks are slow and had given false "different" answers. A place that declares "nothing" waits 1.5 s.
   - Rounds 2 and 3 are commit 1d38247. The nine older steps are unedited. They passed unedited in every whole run.
5. Readings in the cost option:
   - The click figure uses a fixed 1000 ms window from the end of the look the release arms (on main, from the release).
   - Rests are classed first or second look by passes <=2 or >2.
   - The centre-of-grid click on lines is recorded, not declared.
   - On main the rest window ends at the readout.
   - No figure of any cost run is given here.
6. Files outside section 7's two tables:
   - `pickReach.ts` and `pickReach.test.ts`: the form's Amendment 3 names them (part A item 1, SF25).
   - `hoverRepickConstants.ts` is a comment-only change (4 lines in, 4 out). It is not in the form copy I hold. The paper's list of the piece's files (`in/paper.md`, "In the piece:") names it. I read that as in scope and did not stop on it. The custodian should rule if that reading is wrong.
7. Numstat (`git diff --numstat b5c0c7c9dab386e415b81835494516b2bfee50f4...HEAD`, saved in `wc/c-75-numstat.txt`) covers stages A, B and C together, as the base is the same.
   - Product files: 924 inserted, 1046 inserted plus deleted, against about 915 expected. That is within 15 per cent.
   - Test files, with e2e, `package.json` and the kernel fixture test: 2634 inserted, 2661 inserted plus deleted, against about 2,140 expected. That is about 24 per cent over, reported and not a stop. The e2e file alone is +1015.
   - Docs: `KNOWN-LIMITATIONS.md` 15/7, `QUICKSTART.md` 8/4, ADR-028 24/0, the walkthrough 47/0, `e2e/README.md` 16/0, `PICKING.md` 14/3.
8. `PICK_REACH_MARGIN_PX` is exported and used in `pickReach.ts` and its test, but not by another product file. The other `pickReach` exports (`drawnReachPx`, `mayLieAt`, `placeAtPixel`) are called in `WorkingCanvas.tsx`.
9. MEMORY.md grew a line after compaction ("floor.sh first in each hold, exit 95"). It was not in my brief, so I ran no `floor.sh`, only the brief's `df` floor check.
10. Neither a script named `e2e:source-changed` nor another script that runs `source-changed.mjs` exists in `frontends/shell/package.json`. The file `e2e/source-changed.mjs` exists and `e2e/lib.mjs`, `e2e/s5dVerdict.mjs` and `e2e/selection.mjs` refer to it (selection ran its "source change" step inside E-GEN, passed). I did not invent a script. The series ended before it would have been reached.
11. verify-quotes (exit 1):
    - It reported 20 "quote not found" failures, all in `frontends/shell/MANUAL-WALKTHROUGH.md` at lines 124 to 1487.
    - The branch's hunks in that file are at 1724, 1778 and 2350 and after. None of the 20 is in a line I touched, and none is in the baseline file.
    - I did not run it on the base. Whether it fails the same on base is unchecked.
    - I did not edit the check or the quotes. Log: `c-80-quotes.log`.
12. verify-mutation (the first run, `c-82`) exited 1: four new tests had no recorded mutation naming them. Each of the four now has one, observed:
    - The scheduler restart test.
    - Two `pickReach` tests.
    - The mounted-canvas SF28, whose comment I corrected to the full title.
    - The second run (`c-88`) exited 0: "all 40 new test(s) have a recorded mutation naming them". The changes are comments only (commit 09bf4cf).
13. `e2e:table`: the README for `e2e/table.mjs` says PC-E1 needs `SPATIAL_E2E_FILTER_ZONE_COUNTS`, the oracle's `zone_counts` printed by `generate_the_filter_fixture`. It was not given to me and the suite says the count is not to be guessed, so I did not run the generator or set it. This is an unset input, not a finding about the product. PC-E2, PC-E3 and PC-E4 pass.

### 2. Commits (in order from the start head 16a68645f1093fa3bac778fc93a03264796e2878)

- 45046beec711a631c95add41a56525257ea6fe93: feat: a look draws only the batches at the pointer; the hover answers when the pointer rests
- 9403710308094b219b5f7b82ade62763a9eff050: test: SF30 sees the pixel kept after a drag
- c147de619d4b8c4afe472bebf4cfc0af4bdc54e0: test: the recorded mutations of the several-features tests, observed
- c30dc1831c5cdc8d189f9dfe415a780ec75e1e76: test: E-SF-MOVE, E-SF-DRAWN and the cost option that aims at the pile
- cfa63a1a41dfe3aa4cbf14b8b16b76a26632a198: test: the observed mutations of E-SF-MOVE and E-SF-DRAWN
- 1d382472c8ced2ef69db1df77dbf31ab5bdb6a91: test: the cost option's driver waits for the hook and for slow clicks
- 4d4479f53bb33c62f933924192ac520282c62ee9: docs: when a hover answers; ADR-028's Amendment 5 as the advisor's fence of ADV-2026-12-23-15
- 09bf4cf1470ebda8759ad1df485472cc9546189e: test: the recorded mutations of four tests that verify-mutation named, observed

### 3. Step 2 (accepted earlier, ADV-2026-12-23-15 item 6), as recorded

- Probe on `points-cost-1m.parquet` at 1280x801, a pile of 1 at zoom 3, canvas-centre pixel (334, 356.5), 162 batches.
- A, no filter: found 1, 324 calls (2 passes of 162 layers), 0 refused.
- B, a layer refused: found 0, 162 calls (1 pass), asked once, 1 refused.
- C: found 1 again. Exit 0.
- Log: `c-02-probe.log`.
- The hold waited behind pids 82852 and 22840, then affinity FFFF.
- New session log session-1798004236.log; not opened, hash not taken.

### 4. Runs (logs in D:/wt-data/sf-build-1222/wc; heavy runs each in a shared hold)

All lines below have exit code as stated; a log is "log" with its c-NN name.

| Run | Command | Exit | Log, hold | Summary lines |
|---|---|---|---|---|
| typecheck | `npm --prefix frontends/shell run typecheck` | 0 | c-72, m-21 | `tsc --noEmit` clean |
| unit tests | `npm --prefix frontends/shell test` | 0 | c-73, m-22 | "Test Files  147 passed (147)", "Tests  1822 passed \| 1 expected fail (1823)" |
| build | `npm --prefix frontends/shell run build` | 0 | c-89, m-27 | "built in 7.91s" (the build tool's own line; I make no speed claim) |
| e2e several-features, whole | `bash c-48-run-suite.sh e2e:several-features` | 0 | c-78 (the 4th try), m-24 | "[several-features] 22 of 22 steps passed" |
| cost, short, declared answers | `e2e:several-features --cost --warmup 2 --trials 3` | 0 | c-67, m-19 | 22 of 22 places as declared, each equal with every layer drawn; the whole-file piles 40.1 px from the grid and 66.8 px apart |
| cost, main path | `e2e:several-features --cost --main --warmup 1 --trials 1` | 0 | c-79, m-25 | "every place gave its declared answer (or was recorded, on main) and every row was held" |
| selection | `e2e:selection` | 0 | c-90, m-28 | "[selection] 18 PASS, 0 FAIL" |
| regression | `e2e:regression` | 0 | c-91, m-29 | every step PASS (K6 and K7 among them); NET' INFO |
| attributes | `e2e:attributes` | 0 | c-93, m-30 | "[attributes] 2 PASS, 0 FAIL" |
| table | `e2e:table` | 1 | c-94, m-30 | "[table] 3 PASS, 1 FAIL: PC-E1=FAIL PC-E2=PASS PC-E3=PASS PC-E4=PASS" |
| command-bar, wide-decimal, source-changed | not run | - | - | the series stopped at table; `source-changed` has no script (see 1.10) |
| verify-cites | `node scripts/plan/verify-cites.mjs` | 0 | c-77 | "verify:cites PASS ... 6303 file(s) ... (337 loose reference(s) advised)" |
| verify-quotes | with the branch's changed files and `--show-cites` | 1 | c-80 | "verify:quotes FAIL — 20 not found" (see 1.11) |
| verify-test-claims | `node scripts/plan/verify-test-claims.mjs` | 0 | c-81 | "PASS — all 1388 claimed test(s) across 399 file(s)" |
| verify-mutation | `--base b5c0c7c9dab386e415b81835494516b2bfee50f4 --head HEAD` | 1, then 0 | c-82, c-88 | first run 4 of 40 missing (see 1.12), second PASS 40 of 40 |

The whole e2e suite also ran earlier at the first and second whole runs (c-49: 21 of 22, with one harness race in E-SF-DRAWN fixed in round 1; c-53: 22 of 22). The final whole run (c-78) is at the final state of `several-features.mjs`. The one e2e console error entry (a 404 "Failed to load resource") appears in every run; I believe it is unrelated and did not chase it.

The first whole e2e attempt of this resumption (c-74) and a first `--main` attempt (c-68) ended at the script's ABORT (exit 7) because another agent's app was running (`D:\wt-targets\fit-build-1223\debug\spatial-ide-shell.exe`, listening rows 2). I started nothing and stopped nothing of that agent's. Each retry ran when the check was clean.

### 5. Mutations (all reverted, status empty after each; run by test file with the PREFIX; changed lines)

Observed at 45046beec (the product code), except where stated.

- SF14-a: red (SF14, SF26). SF14-b2: `isPointerOnCanvas(capture) || true` in both places, red: "and after the settle: expected [ { kind: 'several' } ] to deeply equal [ null ]".
- SF4b: `void kind; return true;` red (SF4, SF29, SF7). SF29: red (SF4, SF29).
- SF23-a2: `... || true` red: "six pixels beyond its box: not drawn there". SF23-b, -c, -d: red.
- SF24-a2: `void isPicking;` red: "drawing the map: every layer, wherever the pointer is". SF24-b: red.
- SF25: `return 0 * (drawn + pick + PICK_REACH_MARGIN_PX);` red.
- SF26: red (SF14, SF26, SF28).
- SF27-a, -b, -c: red.
- SF28-a2: `armedByCamera || true` red: "the look is made, for one object: expected "vi.fn()" to be called with arguments: [ 120, 340, 1 ]". SF28-b: `hoverRepick.schedule()` in place of `hoverRepick.schedule("pointer")`, the mounted canvas red.
- SF30-a: red. SF30-b: red only on the count of `camera-settle-repick` trace lines ("expected 2 to be 1"; commit 9403710).
- Five first drafts did not compile (TS6133 unused name); I re-made them in compiling form (SF14-b2, SF4b, SF23-a2, SF24-a2, SF28-a2, all red).
- E-SF-MOVE: `return standing;` in place of `return isPickConfirming(standing) ? standing : confirmingReadout(standing);` in `standingAfterMove`: FAIL at both sizes.
- E-SF-DRAWN: (1) `return true;` for `if (!isPicking) return true;`: FAIL ("a look with the filter drew every layer it asked about"); (2) `draws = place === null || layerMayDrawAt(layer.id, place) || true;`: FAIL.
- At verify-mutation's request, observed at 45046beec:
  - ARM: `if (armedBy === "camera" || !armedByCamera) debounced.call();` in place of `debounced.call();` in the scheduler: FAILED "the pointer's move restarted the timer: no look yet: expected "vi.fn()" to not be called at all, but actually been called 1 times".
  - POLY: `: 1;` for `: 0;` in `drawnReachPx`: "expected 3 to be 2".
  - YSIGN: `+` for `-` in `placeAtPixel`'s y: "expected { x: 2600012, y: 1199981 } to deeply equal { x: 2600012, y: 1199979 }".

### 6. Document changes

- ADR-028 Amendment 5 is replaced from its heading to the end by the ruling-15 item 3 fence. My script (`c-70-adr-am5.mjs`) checked 4574 bytes and sha256 7b2826caf2f094ca7f8e55b42b6d9f9ad7cc4c1fe59fa826c248acd70b042931 before writing, and compared the head (48482 bytes) and the tail byte for byte after. No line above the heading changed. I read each clause against the code. None is untrue. In particular: clause 8's "the first look asks for one" is `readPick` on a polygon open below the rule; the consequence on when a hover answers is the pointer-armed settle, the release's arming and the standing answer marked as not confirmed.
- `KNOWN-LIMITATIONS.md`: item 106 (the piece's own; it takes its number again at the last main-in). Item 60 is untouched (the diff has one hunk at line 654). One sentence added, followed by the old text of the next sentence:
  ```
  A hover answers when the pointer moves over the map and comes to rest, and after a click on the map; after a drag of the map it answers once the pointer has moved again, and while the pointer moves no look is made.
  ```
  The draft comment now says it was updated in stage C and that the number is given again at the last main-in.
- `QUICKSTART.md`, section 3, after "...L7 and L8)." adds: "A hover answers when the pointer comes to rest over the map and after a click on it; after a drag of the map it answers once the pointer has moved again, and while the pointer moves no look is made."
- `frontends/shell/src/canvas/PICKING.md` adds four lines: a look draws only the batches that lie at the pixel (`pickReach.ts`, asked through `layerFilter`); the hover is looked at when the pointer rests and after a click, after a drag once the pointer has moved again, and no look while it moves.
- `frontends/shell/MANUAL-WALKTHROUGH.md`, Part AM intro: one sentence that a hover answers when the pointer comes to rest and after a click; after a drag of the map once the pointer has moved again; while it moves no look is made and the answer given last may stand, marked as not confirmed.

### 7. Section 8 sights (named from the diff and greps; yes means the rule holds)

1. Bare id after a pick that did not end: no, unchanged (`hoverAnswer`).
2. The hover reading deck's `info.index` or `info.layer`: only in `pickPassAt` (the one shared pick, relocated) and in the function behind `standingAfterMove` (part H exception, comment says so). Yes within the exception.
3. A second way to pick: no. The only call is in `pickPassAt`.
4. A count after a pick that did not end: no, unchanged.
5. A screen pixel passed to App: no. The `App.tsx` diff is `choiceConsequence` and `choiceLine`.
6. Text in a canvas file saying what a choice does: no, not touched in stage C.
7. A list standing after a camera change, refill or open: no, E-SF-CLOSE passes at both sizes.
8. A choice handled other than by `handleClickPick`: no, not touched.
9. An existing polygon expectation changed: no. The only changed assertions are a deps-keys list in `clickPick.test.ts` (`"belowPickResolutionNow", "kind", "pickPassAt", "resolveCandidate"` for `"belowPickResolutionNow", "pickCandidateAt", "resolveCandidate"`) and an unused import.
10. A pick on a timer other than the settle: no new `setTimeout`, `setInterval` or `requestAnimationFrame` added. The settle is now armed by a pointer move and by a click's release (part H).
11. A speed claim outside section 6: no (documents state no figure).
12. A new prop, export or hook without a product caller: one point (1.8).
13. A string differing from section 2.9: no string literal changed in the stage C product commit.
14. A change to item 60 or another human's wording: no.

### 8. App, hold, floor, log folder

- Before each app run: tasklist and the listening rows were counted inside the hold by `c-48-run-suite.sh` (it aborts with exit 7 if either is present). After each run I stopped only the exe under `D:\wt-targets\sf-build-1222`, the `cmd.exe` whose command line holds `npx tauri dev --config D:\wt\sf-build-1222`, and the vite node of this worktree (`c-54-kill-mine.ps1`, "stopped: 3" each time), then re-counted: 0 and 0 at the end.
- SPATIAL_IDE_AUDIT_LOG (`D:/wt-data/sf-build-1222/audit-c/publish.jsonl`): no output named it.
- New session logs in the app's log folder were listed by name only and not opened or hashed. For example session-1798031129.log, session-1798033528.log and session-1798034272.log appear in the later logs.
- Holds m-02 to m-30 (hold files in `wc`); each waited behind other agents' holds, then affinity FFFF. All holds were released. No hold output gave exit 96 to 99.
- Floor checks (the brief's one `df` command): after steps 3, 5, 7 and at the end: both above the floor.
- No log of mine passes 20 MB (largest about 127 KB).

### 9. What the tester of the next cost run must know

- The option is `npm run e2e:several-features -- --cost --warmup 10 --trials 100`. `--main` records without checking and reports "not reported" for passes, layers and every-layer answers; it runs (c-79).
- The declared limits are judged only for the declared series 10/100: rest first look 50 ms p95, second look (passes >2) 100 ms, click 100 ms.
- Watch "polygons whole / centre of the grid" in the series. A click-gap there was far larger than the others in one earlier short run (c-65) and not in the clean one (c-67). The main-path run also shows one long frame gap at "lines whole / pile of 20" in a one-trial run. I give no figure and make no claim.
- The harness's own readings (1.5) are choices; the click window is fixed rather than detected, because identical repeated answers cannot be seen in the DOM.
- The hook `severalFeaturesCost` is registered only after a canvas is mounted; the driver checks after the first open.
- Main's half (`--main`): points 1M, lines 100k and polygons 100k each open on main with the same fixtures; "looks during the path" and "with every layer drawn" are not reported there.
- Unrun: `e2e:command-bar`, `e2e:wide-decimal`, and `e2e:source-changed` (no script of that name exists). `e2e:table` needs the generator's `zone_counts` as `SPATIAL_E2E_FILTER_ZONE_COUNTS`.

### 10. Pre-gate self-check

I checked these four things:
- Quotes and cites: verify-cites and verify-test-claims pass; verify-quotes fails outside my lines (1.11) and I did not touch it.
- Every new export and hook has a product caller (one point, 1.8).
- The seam against deck is written to deck's real `layerFilter` and `pickMultipleObjects` behaviour, shown by the step-2 probe.
- Every claim above is tied to a log or a diff. Paraphrase is labelled; quoted text is byte-copied from logs and files.

REPORT PATH: state/consults/gates/2026-12-23-several-features-build-stage-c-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: the report of stage C of the build, whole, as it arrived (19706 bytes, sha256 4546cf5edae5b22aa9afb94a411556291a2936f7efd8dea72450ce69e9c0f9e1). The run of the piece's own app suite that began at 08:56:37Z on this day started under the floor of drive D:, and its launcher built the shell there (ADV-2026-12-23-18 item 2). The stop at the table suite is the custodian's fault: the order did not give the suite the count it asks for, which is on record since 2026-10-24. The order also named a suite that has no script. The worker finishes the series and publishes; that report is a file of its own. The custodian ran the quote check on main's own copy of the walkthrough: it names the same twenty quotes there, so none is this piece's. The head and the clean tree were checked by command.
