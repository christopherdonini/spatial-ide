SF ROUND: PUBLISHED 310d1cf22a5f310fcb3bf29e8b4c45ac91c18957; commits 4; the camera's mark only when it armed yes; the new case red before the line yes, green after yes; owed mutation red at both sizes yes; pairs applied 14 of 14; fence bytes equal; known limitations and QUICKSTART untouched yes; unit tests exit 0; typecheck exit 0; suite green, step runs 22 of 22; regression exit 0; selection exit 0; cites exit 0; quotes exit 1 (20 "quote not found", all in MANUAL-WALKTHROUGH.md, not edited, see below); test-claims exit 0; verify-mutation exit 0

Start: HEAD was 09bf4cf1470ebda8759ad1df485472cc9546189e, equal to ls-remote, status empty. Floor checks at start and end: both "above floor", exit 0. Pushed in its own call; ls-remote now 310d1cf22a5f310fcb3bf29e8b4c45ac91c18957 = HEAD, status empty.

COMMITS
- f3697528c55ba4e5df599180c424bf6322a50ee1 fix: a camera change that armed nothing no longer makes its settle the camera's (F3 ...)
- d27a121901d48b0e9cd19695270fa236f0638b0b chore: the recorded mutation of E-SF-SAME-PLACE seen red at both sizes (F5 ...)
- 4cc62aaf8560e408f22dfab7650745d47c6aa834 docs: source comments made true of the code as it stands (D8 ...)
- 310d1cf22a5f310fcb3bf29e8b4c45ac91c18957 docs: the architect's words applied, 14 pairs ...

F3 (WorkingCanvas.tsx, scheduleHoverRepick)
- old: `hoverRepick.schedule();`
- new: `hoverRepick.schedule(action === "arm" ? "camera" : "pointer");` plus one comment line: "The settle is the camera's only when this camera change armed it; an answer of "schedule" arms nothing, and leaves what marked a pending settle as it was."
- New `it` beside SF28, name begins "SF28: a camera change that armed nothing leaves its settle a pointer's, so a move over nothing at once after it says nothing (the mounted canvas)": nothing standing, camera to zoom -12, at once a move over empty ground, rest; every emitted readout null; the look asked for depth 1. The existing SF28 (refusal standing, settle refuses before any pick) is unedited and green.
- Red on 09bf4cf14 code with the case added (log d-03-red.log): AssertionError: over nothing after a camera change that armed nothing: nothing, never the refusal: expected false to be true // Object.is equality (1 failed, 1 passed of 2 selected). Green after the line: `npm test -- src/canvas`, 26 files, 434 tests passed (d-06-green.log). The red is recorded beside the test as the mutation (`hoverRepick.schedule()` for both answers), observed at 09bf4cf14.
- Only the line and its comment changed in the scheduler.

F5 (owed mutation)
- Changed line (script d-08-mutate.mjs, diff d-09-mutation.diff), in createHoverRepickScheduler: `: hoverAnswer(readPick({...}, capture.x, capture.y, HOVER_PICK_DEPTH));` became `: (readPick({...}, capture.x, capture.y, HOVER_PICK_DEPTH).features[0]?.pick ?? null);`
- `--only E-SF-SAME-PLACE` on the mutated tree (at f3697528c; d-12-mutated.log): RED at both sizes. Step said (verbatim): `E-SF-SAME-PLACE 1280x801 pair: the hover said {"text":"id 12 @ (2600005.123, 1200005.988)","marker":false,"id":"12","refusal":false}, not "Several features are here."`; same at 1600x900. "0 of 2 steps passed". The tree was reverted by checkout, status empty, then the same command green (d-15-green.log): 2 of 2, both sizes PASS.
- The comment above stepSamePlace in several-features.mjs records this in place of the old one, with commit f3697528c55ba4e5df599180c424bf6322a50ee1 and the words.
- First run was not a warm-up; no VOID.

D8, source comments (30 replacements, words only; full old/new diff in D:/wt-data/sf-build-1222/wd/d-21-comments.diff, too long for this report; each place by symbol, old gist -> new gist)
- clickPick.ts head comment: `pickCandidateAt`/`pickObject`/"the threshold, which refuses by name, first" -> `readPick` via `pickPassAt` at `CLICK_PICK_DEPTH`, answered by `clickAnswer` (polygon below rule refused on a resident object; point or line only at the limit; one feature alone only when ended; several listed).
- pickResolution.ts: module head (callers; "picking already resolved to exactly one candidate"; average is a polygon rule only); threshold constant ("a hover is refused" -> polygon pick only); `averagePointSpacing` ("a hover there names the topmost symbol, KNOWN-LIMITATIONS item 36" and "which the 9 px threshold refuses by name" removed; a point open is not refused by the average); `pickResolutionExtentFor` ("a hover names the topmost line, item 38"; "refusal state and its text are the same for all" removed); `LINE_PICK_RADIUS_PX` and `pickingRadiusFor` (`pickObject` -> `pickMultipleObjects`, radius of deck's own pick and of `pickPassAt`); `reevaluateStandingHoverOnCameraChange` (refuses only where `answersBelow` is false); `HoverPointerCapture` (`deck.pickObject` -> `deck.pickMultipleObjects`); `decideHoverReadoutAtSettle` ("the threshold decides first" -> after a camera change on a polygon open only; outcomes now include several, maybe-several, too-many, the refusal).
- pick.ts: `PickBelowResolution` doc ("on a polygon open only"); `HoverReadout` doc now lists PickSeveral, PickMaybeSeveral, PickTooMany.
- WorkingCanvas.tsx: `onHover` prop doc; `hoverReadoutTraceLabel` doc ("same three states" -> states plus the three naming no id); `emitHoverReadout` ("onHover's own four call sites" -> onHover, the settle, the camera-change re-evaluation, the two cancel sites); K6 comment ("a fresh hover would refuse"); `lastPointerPxRef` (a click's release stores its own pixel); `pointerButtonDownRef` (release of a press that is not a click); `captureHoverPointer` ("onPointerRelease never stores a position" -> it calls it at a click's release, clears at every other); scheduler construction comment ("The SAME two steps onHover takes ... deck.pickObject" -> the settle's one look is `pickPassAt`/`pickMultipleObjects`; onHover takes none, it makes no pick); the comment above the button listeners (up-edge drop applies to every release but a click's).
- Left alone as still true: comment on activeBatches (onTopOf, called from onHover, still uses it).
- Not searched/changed beyond the four files.

STEP 5 (d-13-apply.mjs, d-14-check.mjs; all files LF, no CR)
- 14 of 14 applied, each old text exactly once.
- Printed: "amendment 5 bytes: 4684 (want 4684); sha256 485585f605f7c62288464c8f4983f1783a85e0e689a15c9632f870b26288d3f6 ... ends with line break: false"; ADR prefix before the heading equal to old; walkthrough prefix before the 2026-12-22 note line equal; AM1, AM2, AM6, AM7 rows unchanged (1 row each, equal); KNOWN-LIMITATIONS.md and QUICKSTART.md: porcelain empty and `git diff --stat 09bf4cf14 --` empty.
- The two added Amendment 5 sentences read against the code: `onHover` makes no pick and arms the settle; `standingAfterMove` keeps a standing answer under the marker; `onPointerDown` calls `clearStandingLabelledState`, which clears only a labelled (confirming) state; deck gives no onHover while a button is down (comment at the Deck construction cites deck's own source). Untrue: none found. Row AM8 (rest: id; small moves: id with marker via `standingAfterMove`; off: cleared; click release arms a look at its pixel; drag: the camera change under a held button cancels and clears the labelled state, the release drops the pixel): untrue: none found.

NUMSTAT (d-29-numstat-*.txt), changed lines (ins+del), counted as the form's table groups them (product = source and css; tests = test files, e2e/, package.json, kernel fixtures; documents apart)
- b5c0c7c9dab...HEAD: product 1150 (§7 640), tests 2705 (§7 1530), documents 126.
- 09bf4cf14...HEAD (this round): product 106, tests 28, documents 26. Per file this round: WorkingCanvas.tsx 19/19, pickResolution.ts 27/26, WorkingCanvas.wiring.test.tsx 22/0, clickPick.ts 4/3, pick.ts 5/3, several-features.mjs 1/1, e2e/README.md 2/2, PICKING.md 5/3, MANUAL-WALKTHROUGH.md 8/6, ADR-028 2/2.
- Product 1046 -> 1150, tests 2683 -> 2705. §7 is not edited by me; the overrun is the custodian's class 8 row.

RUNS (PREFIX at the head of each; logs in D:/wt-data/sf-build-1222/wd)
- typecheck exit 0 (d-25); `npm test` exit 0: "Test Files 147 passed (147); Tests 1823 passed | 1 expected fail (1824)" (d-26); build exit 0 (d-27); one hold, floor both ends (d-28).
- `PREFIX timeout 2700 npm run e2e:several-features`: "22 of 22 steps passed", 22 PASS lines, rc 0 (d-31). e2e:regression rc 0 (d-32). e2e:selection "18 PASS, 0 FAIL" rc 0 (d-33). One hold (m-06), floor both ends, series log d-34. No warm-up end, no window lost.
- verify-cites rc 0: "PASS — every rooted (in-tree) path:line reference across 6303 file(s) resolves. (337 loose reference(s) advised above.)" (d-35). verify-test-claims rc 0: "PASS — all 1388 claimed test(s) ... exist or are planned, superseded or withdrawn" (d-37). verify-mutation `--base b5c0c7c9... --head HEAD` rc 0: "PASS — all 41 new test(s) have a recorded mutation naming them" (d-38).
- verify-quotes (the branch's changed files, absolute) rc 1 (d-36): "FAIL — 20 not found, 0 baseline entry error(s), 0 hash-reference error(s) ...". All 20 are "quote not found" in frontends/shell/MANUAL-WALKTHROUGH.md at lines 124, 342 (x3), 499, 612, 613, 615, 683, 899 (x2), 968, 971, 972, 973, 1116, 1266, 1354, 1379, 1487. None lies in a hunk of the branch's walkthrough diff (hunks at 1724, 1778, 2350 of base...HEAD, plus this round's pairs); none is in the verify-quotes baseline file of this branch. I did not edit the check or the file; I could not run the check at b5c0c7c9 or 09bf4cf14 (no checkout allowed), so whether it was red at 09bf4cf14 is not shown by me. Handed back with its output.

APP and LOGS
- Each run: appfree exit 0 first; after each, tasklist and LISTENING rows on 9223/5180 showed the app up; my cleanup listed the three roots (cmd `npx tauri dev --config D:\wt\sf-build-1222\...tauri.e2e.conf.json`, node vite of this worktree, spatial-ide-shell.exe from D:/wt-targets/sf-build-1222) and stopped them; list again "left: 0", tasklist "No tasks". Done in all five app runs. taskkill printed "process not found" for the two children of a killed tree, expected.
- App log folder, names only listed before and after each run inside the logs; no file opened, copied or removed.
- Audit log: no output named SPATIAL_IDE_AUDIT_LOG or publish.jsonl; none did.
- Logs under 125 KB each, verify-cites 70 KB.
- Hold lines: m-01 to m-06 hold files (all MACHINE_HOLD then MACHINE_RELEASED; no 94 to 99 code).

DEPARTURES, AND POINTS THAT COULD BE READ ANOTHER WAY
1. Unit runs of the red and green case used `npm test -- <path> -t SF28` and `npm test -- src/canvas` (the package script with pretest build), not a bare vitest.
2. I wrote my own run wrapper d-11-run.sh (appfree, log-folder names, PREFIX run, cleanup list) and d-30-series.sh; the hold line is the brief's shape and calls them.
3. Ruling part B item 6: "If one of [the architect's corrections] touches a row of the human's sitting or one of the strings they read there, it comes to me before the commit." The 14 pairs change walkthrough Part AM text (AM3, AM4, AM5 steps and outcome, new row AM8, the P2 dated note, the Part AM introduction and estimate). AM rows are what the human sits. The brief ordered the pairs applied and said only an untrue sentence stops me, so I applied them; if you read the ruling as holding those for the advisor first, commit 310d1cf22 is the one to hold. The walkthrough pairs are not the human's own wording (draft rows).
4. In the F3 mutation record I wrote "the line then not yet changed, which is this mutation" instead of "reverted after observing", since the red was seen on the unchanged code, not by applying an edit.
5. D8: I read each symbol; comments I could not make true by reading the code alone I left. The hover trace-label docs and similar were corrected only where a line named the old behaviour.

FOR THE TESTER OF THE COST RUN (changes since 09bf4cf14)
- One product code line changed: scheduleHoverRepick passes "camera" to `hoverRepick.schedule` only when the camera change armed the settle; otherwise "pointer". Everything else in src is comments. The timed hover/click paths (onHover, pickPassAt, the settle's look, the layer filter) are byte-identical in code.
- The e2e several-features.mjs change is a comment only. The dev build for the e2e used the current head.

REPORT PATH: state/consults/gates/2026-12-23-several-features-the-round-after-the-architects-gate-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole, as it arrived (12442 bytes, sha256 5997edc0b5d8729aa830de07eae58748172db2d01ec9b02dae2ad79b04a6fae9). The custodian checked after it: the remote branch equals the head, the tree is clean, one line of product code differs from 09bf4cf14, and the last 4684 bytes of ADR-028 have the sha256 of the fence of ADV-2026-12-23-24. The twenty quotes not found are main's own, in walkthrough parts the branch does not touch. The walkthrough texts of departure 3 went in as drafts on the advisor's word of 2026-12-23; the advisor fences them after both build gates.
