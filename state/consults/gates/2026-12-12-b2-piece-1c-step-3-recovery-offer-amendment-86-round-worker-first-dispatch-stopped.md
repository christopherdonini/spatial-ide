# PR 370 (b2-piece-1c-step-3-recovery-offer): Amendment 86's round, the first dispatch, stopped at H1's type check before publishing: a stopped attempt

*Filed by the custodian beside the round's report (`state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-worker-report.md`) as a stopped attempt. The report of the first worker (Sonnet, worker-high), the first dispatch of PR 370's Amendment 86 round; by the facts script its first call was at 2026-12-12T07:58:48.782Z and its last at 2026-12-12T08:09:21.974Z, on claude-sonnet-5-5 alone, its calls Read 60, Bash 40, Write 4, Grep 22, Edit 62, SubagentHandback 1; the 20 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T08:09:57Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (6847 bytes, sha256 b836808fc9bdddecf55345a4f9741d002dbd47f57757558e39fb1ebabae57589). Nothing is changed. Its report's REPORT PATH line names the round's path, which both dispatches shared; it is filed at this path instead. Its two local commits were never published. The custodian kept them as refs/keep/r86-stop-t (9959def5) and refs/keep/r86-stop-h1 (027689c4) in the worktree, reset the worktree to 16e91a5f, and sent a second dispatch to rebuild the round in the amendment's three-commit order from them, with the one test line typed. It has no gate-log row.*

---

STOP: step 5 red. `npx tsc --noEmit` at H1 exits 2 on one type error in my own test (T, App.recover.test.tsx). I stopped before the mutations, F2, the verify scripts and the publish. The vitest set at H1 is green, but T and H1 cannot be fixed under the git limits, so the round needs a fresh dispatch.

STATE LEFT (D:/wt/recov)
- HEAD is H1 = 027689c456357efc0eb360f4b5f1e6cc4b095fce; T = 9959def5ebde925e801dcf2e28c1264c8c226489. Neither is pushed.
- `git ls-remote` still prints C1 (16e91a5f885a354e3dc1f233d30b633d4196a44f); the porcelain is empty.
- Steps 6 to 10 were not run. No mutation was run (mutations red 0 of 3). F2's commit H does not exist. The verify scripts were not run. Nothing was published.

THE TSC ERROR
- From w-08-h1-tsc.log, verbatim: `src/App.recover.test.tsx(529,55): error TS2345: Argument of type '{ predicate: string; }' is not assignable to parameter of type 'Filter'.` The next line says the property `dialect` is missing. Exit code 2.
- It is the only error. The cause is `first.onTileRequestIssued?.(mocks.requests.at(-1)!)` in T7. `mocks.requests` is typed `{ predicate: string }`, and the seam takes `Filter`.
- The fix is to cast that argument to `Filter`, for example `mocks.requests.at(-1) as Filter`. I did not apply it: the fix needs a change to T, and amend, reset and a fourth commit are all barred. A fresh worker should type that one line correctly in T before H1.

RESULTS SO FAR
- T5 at T: red as predicted, at the not-applied line. First failing assertion, verbatim: `AssertionError: the issued tile request ends the not-applied line: expected [ Array(1) ] to deeply equal []`. The received array was `"Recovered, not applied to the map: zone = 'a'"`. Log: w-06-at-T.log.
- T6 and T7 at T: green. That run had 13 tests, 12 passed and 1 failed (T5).
- H1: `npx vitest run src/App.recover.test.tsx src/App.reopenNotApplied.test.tsx src/residency src/streaming src/filter` exits 0, with 19 files passed and 363 tests passed. T5 is green there. Log: w-07-h1-vitest.log.
- Counts so far (`git diff --numstat f21567224223d8616399c9b3a2d0548c1e33b6f6...HEAD`, before F2): shell product 472 and shell tests 829, both inside item 7's ranges (469 to 496 and 790 to 885). F2 adds 0 to the product count. The diff against C1 touches only App.recover.test.tsx, App.tsx and candidateArmSession.ts (under frontends/shell/src).

THE SEAM, BY FILE AND SYMBOL
- candidateArmSession.ts: `CandidateArmSessionDeps` gains an optional `onTileRequestIssued?: (filter: Filter | null) => void`, with its doc comment.
- Where a tile request counts as issued: the session calls the seam in the `TileViewportStreamManager` construction's `onBatch` (with that batch's `filter` argument) and in its `onTerminal` (with `currentFilter`).
  - Why this is the kernel's admission: the manager makes a stream's sink only after `viewportQuery` and `dataPlaneAttach` succeeded. A refused mint goes to `logMintRefused`, the requeue or `onTileDropped`. A cancelled stream's terminal is swallowed as self-cancelled. The plan-time `outcome.issued` loop is not the point.
  - `currentFilter` at a terminal: `onTerminal` carries no filter. `currentFilter` is the filter of every stream that can still reach a terminal, because `reissueUnrestricted` sets it and cancels the earlier streams.
- App.tsx: the session construction passes `onTileRequestIssued: (filter) => { if (admitted.dataset === admittedDatasetRef.current) endMarkIssued(filter, admitted.dataset); }`. The doc on `endMarkIssued` and the mark's `useState` doc were brought to the code.
- No request, timing or filter changes, and the line's words are untouched.
- Note (a delay, never a false end): I could not touch tileViewportStreamManager.ts (not in item 7), so admission is seen at the first batch or terminal, not at the ticket. A tile that is admitted but has produced neither ends nothing yet.
- Note (coverage gap): neither the T5 to T7 tests nor mutations cover the `onTerminal` call site separately. T5 ends the mark on a batch.
- Comments checked: my grep found no comment in the changed places claiming the tile site is "not hooked". That claim exists only in row C5 of the reopen line's form, which is not amended.

T'S HARNESS (App.recover.test.tsx only)
- Real session: the `candidateArmSession` mock factory now delegates to the real `startCandidateArmSession` when `mocks.realSession` is true, and records each construction's `deps`. Otherwise it returns the unchanged stand-in.
- Kernel boundary: `viewportQuery` (tile request = null row limit), `dataPlaneAttach` and `startStream` are mocked. The canvas stand-in keeps `onViewportChanged`, returns a non-null `fitAnchor` and reports `applyTileViewportContext` as true.
- Helper widening: `reopenedWith` now takes `Filter | null` and an optional dataset.
- T5 and T6 use the real session: an open with a frame, a refused untiled look for the recovered filter, then a camera change. T5's tile is issued and T6's every tile request is refused.
- T7 uses the stand-in with `deps` captured. Case (a) reports an equal-valued but distinct filter object. Case (b) reports the marked object from a first open's session after a second open (dataset ds_...03) has replaced it.

w-01 WHOLE
The file is D:/wt-data/recov-f1-1212/w/w-01-plan.md. It is my plan, written before the code. It gives the items 3, 5 and 6 reading, the seam and the harness sequence. It matches the seam and harness described above.

DEPARTURES FROM THE BRIEF
- Extra vitest run: I ran `npx vitest run src/App.recover.test.tsx` once on the uncommitted tests to debug the harness (w-05-debug-run.log, 1 failed and 12 passed, T5 red). The run at T is w-06-at-T.log.
- Hold line: the H1 vitest summary grep sat at the head of the tsc hold's command line, which broke the "nothing else on the hold line" shape. It changed no result.
- Worker definition: read in the worktree copy (D:/wt/recov/.claude/agents/worker.md), since the main checkout is off limits.
- Edit tool: it twice refused with "not been read yet" after background holds. I re-read a few lines and the edits then applied.
- Commit trailer: the `Signed-off-by` line comes from `commit -s` and its address comes from the repo's git config.

FILES READ
- D:/wt-data/recov-f1-1212/ref/{SIZES.txt, amendment-86.md, narrow-read.md, ruling-11.md}, all whole.
- In D:/wt/recov/frontends/shell/src: App.tsx (the mark, `handleRecovered`, `reissue`, the `[admitted]` effect and the canvas props); residency/candidateArmSession.ts (most of it); streaming/tileViewportStreamManager.ts (the mint, `clearAll` and the options); App.recover.test.tsx whole; the head of residency/candidateArmSession.refusal.test.ts; package.json.

PATHS NEEDED AND NOT GIVEN: none.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-worker-report.md

No call was refused.
