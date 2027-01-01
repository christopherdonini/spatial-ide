BUILT, PART ONE. Head 2e19bfe668a7280d0fbec0977a63a9fc87bda272; 5 files, +133 -1; status empty; nothing of mine runs.
REPORT PATH: state/consults/gates/2027-01-01-the-export-panel-says-how-many-rows-build-part-one-worker-report.md

STEP 1. Base 4ebd30797eded8726323379a6a5cdc458673a278, status empty, floor held. No fact of 2.1 to 2.8 was found untrue. Host and kernel facts were read, not run.
- 2.1 true: kernel/src/skp.rs takes row_count from identity.verified_rows(); the page holds admitted.describe.row_count.value; predicted_features reads the same value.
- 2.2 true on the page (radios live while exporting, panel keyed by dataset, selection never staged, a refused summary keeps the button off); the whole file's query has no area, filter or limit.
- 2.3 true as read: null geometry is an error in binary_value; staging is removed on error; source check before the stream and after it; verify_by_heuristic at the end; descriptor taken after the identity count; footer over 8 MiB not read.
- 2.4 true: predicted_features gives none for an area.
- 2.5 true: OUTCOME_SUMMARY is read by the host test, e2e APPROVED' (four nouns, no count) and the fixture in PublishPanel.test.ts; not in the digest.
- 2.6 the page strings it names are as described; ruling ids of strings other than 47 and 49 not checked.
- 2.7 true: the only number grouping found is formatBytesHashed.
- 2.8 true: the summary block has no live region; it sits above the button.
App.tsx and publish/client.ts changed since the form's read head; no fact here depends on a changed part.

USED, ALREADY THERE: describe's row count; App's `sessionEnded` state (the page knows the end as `sessionEnded !== null`, as WatcherStatusItem and TableTab get it); the panel's current-summary test; CSS visibility. No new dependency, field or call.

BUILT (changed lines; section 7: 45 product code, 40 product comments)
- App.tsx: two props. 2 code.
- publish/PublishPanel.tsx: two optional props passed through; `knownRows`; the paragraph above the button (static id publish-known-rows); aria-describedby. 16 added and 1 removed of code, 6 comment lines (they name 2.3's three exceptions).
- styles.css: .publish-known-rows, margin 0, 0.85rem. 5 code (one blank).
- Used 24 of 45 code, 6 of 40 comments. Whole piece: 134 of 460 lines used (tests included), 326 left; 5 of 10 files. I see no sign the whole will pass it.
- Callers: App.tsx:2953 `wholeRowCount={admitted.describe.row_count.value}`, 2954 `sessionEnded={sessionEnded !== null}`.

TESTS (titles "known rows ..."; base / head / mutation, each applied alone at c430a4f56, red by name, reverted, diff empty)
- P1: red (line undefined) / green / M1 `{knownRows}.` to `.`: red, sentence differs (P5 too).
- P2: green / green / M2 `scope === "whole" &&` removed: red, the <p> not null.
- P3: green / green / M3 `summary !== null &&` removed: red at "no summary".
- P4: green / green / M4 typeof check replaced by `String(wholeRowCount)`: red at null.
- P5: red (undefined) / green / M5 `&& !busy` on the paragraph: red, undefined.
- A1: red (no element matches .publish-known-rows) / green / M6 `wholeRowCount={null}`: red, same (A2 too).
- A2: red ("before the end", no element) / green / M7 `sessionEnded={false}` at the pass-through to PublishControls: red, '' expected 'hidden'.
Commits: 400dea7dd tests, c430a4f56 change, 2e19bfe66 mutation records; each with -s.

CHECKS: `npx tsc --noEmit` exit 0. PublishPanel.test.ts and every App test that does not mock the panel: 16 files, 318 passed, exit 0 (nine App tests mock PublishPanel and were not run). Logs in D:/wt-data/rows-build-0101/logs.

PART TWO MUST KNOW
- The old S-11 copy in PublishPanel.test.ts's SUMMARY fixture is unchanged; section 4 changes it, with D4.
- About 34 comment lines remain of 40.
- No cargo, whole suite, app start or e2e ran. verify-quotes/verify-cites not run.

POSTURE: docs/09 changes nothing. How the data plane admits a consumer changes nothing. What the page may call changes nothing.

SELF-CHECK: the seam uses describe's real shape and A1/A2 drive the real App; each completion claim names a test above; the one new message is the ruled N-1 with its mark and states what is implemented; each red reached its intended assertion. Model: Sonnet 5.6 (claude-sonnet-5-6); no override known; no context handoff.

NOT ESTABLISHED: R2/R3 behaviour; limitation texts 30, 31, 90, 107 not read; the line's look and kept height in a real window (jsdom only checks visibility: hidden); nothing about a screen reader. No place outside the order was needed.

LEFT THE ORDER OR FORM: nowhere in substance. PublishControlsProps takes the two props by `Pick` from PublishPanelProps.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
