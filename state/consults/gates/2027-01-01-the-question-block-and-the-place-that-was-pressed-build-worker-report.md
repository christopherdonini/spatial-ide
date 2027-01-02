BUILT 7c003311ed143ef548ea0c11c316880e36268519: 277 lines added plus removed (253 + 24), 5 files, against base 7408404e483cb4e83bbc9a5306b9709924124ee1. Tree clean, nothing of mine running, nothing published.
REPORT PATH: state/consults/gates/2027-01-01-the-question-block-and-the-place-that-was-pressed-build-worker-report.md

Commits: 29ca2a1092c1a0d0a661424b0c24e0ca90ba9429 (tests), 11da4e75b67521edf3ee15994d363e6321452ec0 (change), 7c003311ed143ef548ea0c11c316880e36268519 (18 OBSERVED lines, comments only).

**Step 1.** HEAD as named, status empty, floor.sh 0. Every fact of sections 2.1, 2.2, 2.6, 4.3 and 4.4 that I read against the code at the base was so. Item 136's user text holds no sentence on the Keep fault (stop 5 foresees either).

**There already and used.** `placeQuestion` takes a box or null, signature unchanged. The press already stored a copied box and panel top. The test helpers of both files. No new export.

**Built** (added+removed, beside section 7's expected)
- `layout/PanelQuestion.tsx` 10+15 = 25 (24): points 1 to 4; C1, C2, C3, C3a, C3b, C4. By my diff 6+6 are comment lines and the code is 4 added, 9 removed.
- `layout/placeQuestion.ts` 2+2 = 4 (4): C5, C6.
- `App.tsx` 1+1 = 2 (2): C7.
- `layout/PanelQuestion.test.tsx` 175+6 = 181 (170): new group with T-1 to T-4, T-6 to T-9, T-11; P8's step; P9's last expectation and message; the recorded changes section 4.4 moves or rewrites.
- `App.recover.test.tsx` 65+0 = 65 (76): T-5, T-10.
- `KNOWN-LIMITATIONS.md` 0 (6, not mine).
A script found each of C1 to C7, C3a and C3b of section 2.6 as a substring of its file (C1 with both forms' file names). `placeQuestion`'s code, the listeners and the off state are unchanged.

**Tests.** At the head all are green. Base = unchanged code with the new tests: 8 failed, 48 passed. Change L (the stored box in `onPointerDown` reads `control.getBoundingClientRect()` at each reading, the form's text): 12 failed, 44 passed.

| Test | Base | Under its change: failing assertion |
|---|---|---|
| T-1 | red, as L | L: "205 uncovered: block 40 to 213" |
| T-2 | red, as L | L: "the button has moved down": top 325, not bottom 339 |
| T-3 | red, as L | L: "588 uncovered: block 113 to 720" |
| T-4 | red, as L | L and L2: top 592, not top 528 |
| T-5 | red, as L | L and L2: "Keep still lies under the pointer": 'discard-ask-go' |
| T-6 | red, as L | L: "362 uncovered: block 40 to 424" |
| P8 new step | red, as L | L: "the button has moved while Layers was closed": top 568, not 528 |
| P9 last | red, as L | L: "...observer reports: nothing changes": top 348, not bottom 354 |
| Q14 first | green | L: "the same end": bottom, not top |
| Q23 | green | L: "the button is gone": bottom 672, not top 528 |
| T-7 | green | `const shift = 0`: top 468, not 528 (under L: top 588) |
| T-8 | green | `keydown` listener not added: top 528, not bottom 672 (P6 also red) |
| T-9 | green | `(placedRef.current?.press ?? null)` to `lastPressRef.current`: bottom 597, not top 528 (under L, after the report: bottom 607) |
| Q14 second | green | the same edit, the same run: bottom 597 (both Q24 also red) |
| T-10 | green | `drop` without `\|\| ask.list !== list`: "the question stands": null |
| T-11 | green | `observer?.observe(panel)` removed: top 528, not 452 |
| P9 first | green | both listeners call a function that keeps the block's end and works out its height: "the window is lower": bottom 66, not top 285 |

L2 (the form's text), run on both files whole: 7 red, namely T-4, T-5, T-9, P8, P9, Q14 first, Q23; T-1 to T-3 and T-6 green. The form saw L2 on six tests alone.
Each change was applied alone on 11da4e75b and the saved bytes written back; `git diff` and status were empty after each. Q14's other recorded changes and P8's first were not run again.

**Checks** (logs in D:/wt-data/question-build-0101/logs)
- Red first, base-red.log: exit 1, 8 failed, 48 passed. Both files after the change, green.log: exit 0, 56/56.
- Changes: mutations-1.log, mutations-2.log, mut-*.json.
- `npx tsc --noEmit`, tsc.log: exit 0.
- Layout folder and the 11 other test files that name a question or a recovery list (App colour, command, conditions, openOverChanges, recording, recover, reopenNotApplied, selection, unanswered, workspace; RecoveryOffer), files.log: exit 0, 20 files, 268/268.
- In the hold: `npm run build` exit 0 (build.log); whole `npx vitest run` exit 0, 170 files, 2167/2167 (vitest-all.log). One run, no second.

**Holds.** One: asked 2027-01-02T00:22:01Z, begun 00:22:04Z, ended 00:26:09Z, released (exit 0). The floor held at the first reading, directly after the build and at the last.

**Line cites (step 7).** No line of `App.tsx` or `placeQuestion.ts` moved; one and two lines are reworded. Cites whose range covers `App.tsx` line 1512, by file:
- `KNOWN-LIMITATIONS.md` (pinned to a commit)
- `governance/forms/root/KNOWN-LIMITATIONS-ITEM-23-WATCHER-IDLE-END-PREREGISTRATION.md` (first one pinned)
- in `state/consults`: `2026-10-17-known-limitations-item-23-watcher-idle-end-architect-draft.md`, `2026-11-16-shell-tiled-arm-stream-refusal-shown-to-the-user-test-step-tester-report.md`
- in `state/consults/gates`: `2026-10-18-known-limitations-item-23-watcher-idle-end-reviewer.md`, `2026-11-06-walkthrough-rows-stale-against-main-sweep-area-b-gate1-architect.md`

One cite of a moved line, `PanelQuestion.test.tsx:280`, in `state/consults/gates/2027-01-01-the-question-block-and-the-place-that-was-pressed-second-run-of-the-sketch-worker.md`. I found no `path:line` cite of `PanelQuestion.tsx`. I did not run verify-cites.

**For the build gate.** In item 136's source comment the last sentence ("a list that moves down as its scroll bar comes can let the block grow over the pressed point") and "comes clear of the pressed Discard" are what section 2.6 names for pairs. I changed nothing there.

**Posture.** docs/09: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.

**Not established**
- Anything in the app: no app was started, and jsdom has no layout, so all boxes are given ones. R1 to R6 are the tester's.
- e2e suites were not run. By reading, `open-over-changes.mjs` measures the pressed box before the click, so its 8 px check still means the same.
- Item 76's comment I did not read. I needed no place beyond the order's.

**Where I left this page or the form**
- The rulings and the two reviewer reports under READ FIRST I read after building, not before. Nothing in them changed the build.
- A `git grep "press place"` over this piece's gate reports printed test-name lines from two sheets of the thrown-away sketch, which the order told me not to look for. I did not open the sheets. The names match the form's table, and I wrote the tests from the form. The second reviewer report, which the order has me read, also speaks of the sketch.
- The form gives names "after 'press place'" with no separator; mine is "press place: ", so T-1 and T-2 have two colons.
- Section 2.2 says five lines added and nine removed, two of each comments. My count for the file is above; it does not match that sentence, and I built points 1 to 4 and no other code.
- A third commit holds the observation lines; the order names two commits and asks for the recording.

Model observed claude-sonnet-5-6, override none; my context was summarized during the piece.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
