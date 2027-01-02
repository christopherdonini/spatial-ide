AT ONCE (step 3 (c), test C3): with no failure, reached by moves alone, the line stays at rest on "the render budget is full" over areas that are all loaded. A view inside V (within budget, reads all features), then back over A and T; T is asked for, ends clean, and A and T are whole. One more move puts it right. This is a page test with the cap at 40, not the app.

BUILT: bb802fc7c; case 4 happens, case 5 happens, the rest of case 1 happens, case 3 failed happens, clean after a failure happens, clean with no failure happens; lines 155 of 200
REPORT PATH: state/consults/gates/2027-01-02-the-budget-sentence-two-page-tests-worker-report.md

**Line words.** BL(n) = "Showing n features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." FULL(n) = BL(n) + " Filling has finished for this view — the render budget is full; pan or zoom to see other areas." FAILED = "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." ALL(n) = "Showing all features in view. n features loaded, including any outside the view."

**Group one** (filter reissue, look held open and not cancelled; the look sends row 1 first):
- A filled (1 ask, 16 held, flag down). View over A and T: T cut, flag up, 36 held, BL(9).
- Back inside A: flag down, 0 tracked, asks A 1 and T 1 (none new): BL(9). Case 4 happens.
- B2: a look batch cut outside the view: flag stays down, no over-budget event, BL(9). T is let go and 16 vertices are held, so the line still says 9 features over 4 held. Case 5 happens.
- B3: move into V (1 ask, flag down): BL(9) while V streams, BL(9) after V ends, ALL(6) after the look ends. The rest of case 1 happens.

**Group two** (view over A, T, V: 40 held, T cut; T's asks counted from the first):
- C1: view with room (asks 2, flag down); T fails: FAILED. View over A and T (36 in those areas): asks 3, flag up, BL(10). T fails again: FULL(10). One more move: asks 3, FULL(10).
- C2: the same, T's third stream ends clean: A and T whole, FULL(10) at rest, asks 3. One move: flag down, ALL(10).
- C3: view inside V: flag down, ALL(10), asks 1. Back over A and T: asks 2, flag up. T ends clean: FULL(10) at rest. One move: flag down, asks 2, ALL(10).

**Otherwise than the architect's steps.**
- Case 4's view B has to include A. A cut happens only after everything outside the view has been let go, so a B apart from A would drop A and the return would ask for it.
- In case 3 the failing stream sends only rows T already holds. New rows would evict A.
- Group two does not use `theCut`. It needs A 4 rows and V 1 so that T's rest fits under 40.
- The rest of the read showed as written.

**Tests.** All are in `candidateArmSession.cutArea.test.tsx`, each named "budget sentence, Xn: today, and wrongly, ..." with the form and node in a comment. Product changes are in `candidateArmSession.ts`. Each was applied, seen red, and put back by the exact old text.
- BS1, in `handleViewportChange`: `if (manager.trackedTileCount > 0 || unplaced.kind === "running") {` becomes `if (true) {`. Red:
  - B1 "back over a loaded area while a reissue's look runs the line still names the render budget": "the budget line stands over the loaded area".
  - B2 "a look batch cut outside the view then leaves the line on the render budget": "the budget line still stands".
  - B3 "the line names the render budget through the fill of a later move, until the look ends": "the budget line over a view that is filling".
  - All three got '(the status line shows nothing)' where the budget line was expected.
- BS2, the session's `onTerminal`: `failedCoveringTerminals.set(...)` on a failed end gains `, manager.setOverBudget(false)`. Red:
  - C1 "after a cut area fails again the line says the render budget is full, and the next move does not ask for it": "after T failed again" got FAILED.
- BS3, the same callback: `manager.setOverBudget(false);` added after `canvas?.markTileComplete(tileKey);`. Red:
  - C2 "after a failure a cut area that then ends clean leaves the render budget full at rest".
  - C3 "with no failure a return to a cut area leaves the render budget full over areas all loaded".
  - Both: "the line at rest over areas that are all loaded" got ALL(10).

**Checks,** each from its log:
- File as at base: exit 0, 10 passed. With the new tests: exit 0, 16 passed.
- BS1 exit 1, 3 failed and 13 passed. BS2 exit 1, 1 and 15. BS3 exit 1, 2 and 14. No old test went red or changed.
- `tsc --noEmit` exit 0. `npm run build` exit 0. Whole `vitest run` exit 0, 170 files, 2162 tests.
- Hold asked 00:55:02Z, HOLD BEGIN 01:19:46Z, HOLD END 01:24:10Z, released with exit 0. The floor held at all three readings: first, after the build, last.

**Files.** One file, 154 added and 1 removed, commit bb802fc7c (`git commit -s`). `git status --porcelain` is empty. Rig additions: a later look gets its own handle, plus `reissue` and `fail`. Reused: the file's rig, scene, `answer` and `showExactly`, and the failure terminal from the failed-tile file.

**Where I left the order or the form.**
- I did not run the untouched file before editing. I ran it afterwards by putting the HEAD text in place for one run, then restoring mine.
- One extra run used a temporary print in the test to read the words above; my text was then restored.
- Mutations ran as one whole-file run each, not one run per test (the form says each test). I ran them twice, the second time after adding set-up lines; the messages were the same.
- The AT ONCE finding stands above the `BUILT` line, since both rules asked for first place.
- The `OBSERVED AT` lines name 53ca5f6fc, the product code; the test text was not yet committed then.

**Not established.**
- Whether the app reaches any of these states, or for how long.
- I did not run `verify-test-claims`, `verify-quotes` or `verify-cites`.
- I wrote no limitation sentence and left the architect's two comments alone.

**Self-check.** No new cross-module code: the tests drive the real session, manager and canvas. Each claim above rests on a named test or log. No user-facing text changed. Each test reached its final assertion on the green run, and under its change failed at a behaviour assertion, not at set-up. Model: Sonnet 5.6 (claude-sonnet-5-6), no override, no context handoff.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
