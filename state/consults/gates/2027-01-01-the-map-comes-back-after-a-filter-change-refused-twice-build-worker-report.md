STOPPED at the last check. Head b56abdc85f05c9b74b818e6d4ba282cdeccda064; 10 files, 560 lines (493 added, 67 removed) against BASE. The work is all built and committed and the tree is clean. The whole vitest run is red in 7 notice tests, most likely from my run order (see Checks). By the brief's rule I made no second run.

REPORT PATH: state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-build-worker-report.md

Commits: 43fd69147 (tests), 8b67196bd (change), 9c565d048 (suite), b56abdc85 (mint-window comments).
Worktree D:/wt/nf2-build-0101. Logs D:/wt-data/nf2-build-0101/logs. Below, `session.ts` is frontends/shell/src/residency/candidateArmSession.ts.

## Read again at BASE (6f69b18e6)
All named symbols stood as the form has them. Pull request 546 added `residencyStatusLook` and changed no kind.
- session.ts: `CandidateArmSessionDeps` ~115-209; `onTileRequestIssued` ~200-206; `reissueUnrestricted` doc ~240-260, body 2069; `lookDeliveredAll` ~517; `untiledStreamHandle` ~518-525; `untiledLookGeneration` ~529; `selfCancelledUntiledStreams` ~541; `firstLookFailureStanding` ~573; `shownViewIsPlanned` ~707; `emitResidencyStatus` ~822; `endCandidateSession` 1227; `cancelUntiledStream` 1418; `issueUntiledQuery` 1427; `endRefusedLook` 1692; `askUnplacedRowsIfDue` ~1712; `issueUnplacedRows` 1738; `handleViewportChange` 1830; `stop` 2143.
- residency/residencyStatus.ts: kinds 119 and 159; `nextResidencyStatus` 186 (case 213); W1 463, W2 470, project W1 474; `residencyStatusText` 499 (case 535); `residencyStatusLook` 543.
- streaming/tileViewportStreamManager.ts: `onCameraChange` 535; `endSession` 767; `notifySessionEnded` 796.
- App.tsx: `toWireBbox` 154; `requestViewportWithSingleRetry` 288; `ApplyFilterDeps` 322; `applyFilter` 383; `onTileRequestIssued` wiring 1951.
- kernel/src/skp.rs `StreamRegistry` 159, `cancel` 330; protocol/data-plane/src/adapter_ws.rs `drive` 72; engine/src/pool.rs `acquire` 361; engine/src/dataset.rs `Dataset` 156; frontends/shell/src-tauri/src/commands.rs `export_inputs` 575.

## Already there, and used
`cancelUntiledStream` and its self-cancel mark; `lookMintingGeneration`; `untiledLookGeneration`; `currentFilter`; `issueUntiledQuery`; `endRefusedLook`; `firstLookFailureStanding` and its clear at the next plan; the `candidate-first-look-failed` event and W2; `isSessionEndedRefusal`, `refusalDetailOf`, `manager.notifySessionEnded` (the course of `issueUnplacedRows`); `onTileRequestIssued`; `manager.gridFrame`; `deps.hasUsableCovering`. Tests: the real `applyFilter`, `makeProbe`. Suite: `refusedPanel`, `consoleRows`, `replaceSocket`, `canvasRect`.

## Built (lines added plus removed, against section 7's estimate / ceiling)
- session.ts 92 (81 / 110): the cancel in `reissueUnrestricted` (:2113); the `refusedLookStanding` mark (:573), cleared at :1229, :1718, :1904, :2172, :2178; the refused emission in `endRefusedLook` (:1699-1703); `askRefusedLookAgain` (:1712-1728); its call in `handleViewportChange` (:1863-1866); the log condition (:1554); the comments of 2.10.
- residencyStatus.ts 16 (14 / 20): `refused?: true` on event and status; W2 for `frame` or `refused` (:538); docs and clause checks.
- streaming/tileViewportStreamManager.ts 4 (2 / 4): the caller list.
- residency/candidateArmSession.refusal.test.ts 260 (about 280 / 350): T1-T7, T9-T11.
- residency/residencyStatus.test.ts 18 (14 / 20): T8.
- App.viewShown.test.tsx 14 (15 / 24): T12.
- residency/candidateArmSession.test.ts 10 (10 / 16): comments.
- residency/candidateArmSession.mintWindow.test.ts 14 (10 / 20): comments.
- e2e/failed-connection.mjs 128 (130 / 175): E3 at base and head; E4 (R1 with R3's picture); E5 (R2).
- e2e/README.md 4 (8 / 12).
App.tsx, kernel, engine, protocol: no line.

The dataset's handle: by reading the code, yes. skp/client.ts `call()` records the very request it sends, and the Console shows it as JSON, so the look's `viewport_query` row carries `dataset`. The suite sends that request four times with the page's own `invoke`, which the Console does not record. No capability changes. Not yet run in the app.

## Table 2.3 (session.ts)
1. Replaced looks: cancelled at each change, :2113 (T1).
2. Look and three tiles: look :2113, tiles `manager.clearAll` :2128; refused twice gives W2, :1699.
3. Tiles and the rows with no place: unchanged, :2116 and :2128.
4. Table reading: no line.
5. Export: no line.
6. Table requests replaced before tickets: no line.
7. Stream ended for the page, ticket still held: no line.
8. Connection that neither opens nor fails: freed at the change for a look (:2113) or a tile (:2128); not for the Table.
9. Second window or command line: no line.
10. Replaced before tickets: a replaced look's ticket is cancelled on arrival (:1475-1478, unchanged); tiles and unplaced unchanged.

## Questions of 2.5 (session.ts)
- How often: once per settled move (:1863-1866); none while a look is outstanding (:1713).
- What ends it: its look issued (:1718), a plan (:1904), a new change (:2172), `stop` (:2178), session end (:1229).
- Third refusal or failed attach: the mark and W2 stay; one log line; the rejection handler acts only on a session end (:1724-1726); a connections refusal sends the event again (:1699).
- New change meanwhile: :2172.
- Cancel meanwhile: nothing runs, so no button; seen in code only.
- Session ended: `notifySessionEnded` (:1725).

## Tests (base reading, then mutation; all green at the head)
Base run: 3 files, 9 failed, 90 passed; App.viewShown ran green (T12). Refusal file lines are `candidateArmSession.refusal.test.ts`.

| Test | Base | Mutation: changed line | Failing line under it |
|---|---|---|---|
| T1 (3 cases) | red :707 | M1: `cancelUntiledStream();` removed, :2113 | :707 |
| T1 and S-1 | S-1 green | M2: log condition cut to `!wasSelfCancelled`, :1554 | :718; candidateArmSession.test.ts:3413 |
| T2 | red :726 | M3: emission removed, :1702 | :726 |
| T3 | red :743 | M4: `status.frame` alone, residencyStatus.ts:538 | :743 |
| T8 | red residencyStatus.test.ts:633 | M4 | residencyStatus.test.ts:633 |
| T3 | | M5: call of `askRefusedLookAgain` removed, :1864 | :747 |
| T3 | | M6: `onTileRequestIssued` call removed, :1721 | :750 |
| T4 | red :770 | M7: `lookMintingGeneration` guard removed, :1713 | :781 |
| T4 | | M14: mark cleared at ticket grant, added :1449 | :781 |
| T5 | green (guard) | M8: code comparison removed, :1699 | :791 |
| T6 | green (guard) | M9: mark not cleared at reissue, :2172 | :806 |
| T7 | red :816 | M10: `notifySessionEnded` call removed, :1725 | :816 |
| T9 | red :824 | M11: `hasUsableCovering` term removed, :1863 | :829 |
| T10 | green (guard) | M12: emission moved above the generation return, :1697-1703 | :847 |
| T10 | | M13: `!hasPlanned` removed, :1699 | :862 |
| T11 | green (guard) | M15: `lookDeliveredAll = false;` removed, :2151 | :901 |
| T12 | green (guard) | M16: App.tsx takes the class from the last status with `settled` | App.viewShown.test.tsx:354 |

All M1-M16 turned red as the form says. R2 of App.viewShown stayed green under M16.

## Older mutations (three files run each time: mintWindow, candidateArmSession, refusal)
| Mutation | Changed line (session.ts) | Seen now |
|---|---|---|
| M-1 | generation term off `wasCurrent`, :1517 | FINDING: nothing red (MW1, MW2, MW3, MW5 were red) |
| M-2 | generation term off `onBatch`, :1490 | FINDING: nothing red (MW4 was red) |
| M-3 | mint-time check removed, :1475-1478 | MW6 (a), (b) :343; MW7 :383; FE2 :455 |
| M-4 | generation captured after the `viewportQuery` await | the same four |
| M-5 | generation conjunct off the frame condition, :1595 | FE1 (a) :402; FINDING: FE1 (b) now green |
| M-6 | mint check moved below `startStream`, :1682 | MW6 (a), (b) :345; FE2 :457 |
| M-7 | self-cancel term narrowed, :1595 | FE3 :473 |
| M-FE3b | M-2 with M-5 | FE1 (a) :402 only; FINDING: FE3 (b) and MW4 now green |
| dropped `wasCurrent &&` | :1664 | FINDING: nothing red, U-FL2 (d) included |

- Comments corrected in mintWindow.test.ts at :229, :246, :269, :303 (M-1), :291 (M-2), :412 (M-5), :478 (FE3 (b)).
- U-FL2 (d): I ran one extra mutation that also drops `!wasSelfCancelled &&`, and it turns red (1 failed). So term (ii) now holds that case, since the reissue cancels the orphan. No comment claims otherwise, so none changed.
- FE2's comment names M-6 only, though M-3 and M-4 fail it too, as the mint-window form already records. Left.
- Extra check: S-C's recorded re-emit mutation (:1625) is still red (candidateArmSession.test.ts:3455).
- My first M-6 edit put the check into `issueUnplacedRows` by a wrong anchor. The row above is the corrected second run.

## The human's three rules (2.7)
1. An operation says which records it applies to: no operation or control is added or changed.
2. Scrolling never changes a control that is not open: no control is added; a zoom asks for data, as before.
3. Opening a tool never moves the map: no tool and no canvas line changes. The first rows of a new look still fit the map as before, also after a pan.

## Section 8, block on sight
1. No ask by timer, stream end or refusal: `askRefusedLookAgain` has one caller, a settled move. Kept.
2. No generation term removed. Kept.
3. Cancel is synchronous, right after the raise, before the new request, not awaited. Kept.
4. The new W2 send is under the `engine.connections_exhausted` comparison (:1699). Kept.
5. The ask without a grid passes no area. Kept.
6. The mark is set only by a refusal, never by a failed look. Kept.
7. No word of W1, W2 or the project's W1 changed. Kept.
8. The log line's text is unchanged; no filter text. Kept.
9. No comment or document says a cancel frees the connection at once. Kept.
10. Tests use the real `applyFilter`. Kept.
11. No test sets the status or `lookDeliveredAll` by hand in place of a session's look (T8 tests the text function alone). Kept.

## Section 11, clause by clause ("by code" means not run in the app)
Not cured:
- Refusal while stopped loads give connections back: true, by code.
- Export or Table keeps a connection: true, neither is touched.
- No usable box column, view moved before: true, by code; no test of this case.
- Never-drawn map that was moved stays empty when granted: true, by code; no test.
- Map can fit to the first tile after a pan: true, by code (canvas/WorkingCanvas.tsx:1865); not under a Colour by refill.

Limitation 126, proposed:
- Heading: true.
- A change stops running loads and starts a new first load: true (T1 for the look).
- The connection returns a moment later: true by engine code; not measured.
- Few loads at once, shared with Table and export: true.
- So Apply or Clear can be refused: true.
- Status bar says it and that pan or zoom tries again: true when both refusals are for want of a connection (T2, T3).
- The app does not ask by itself: true (T2).
- Pan or zoom asks for the applied filter: true (T2, T3).
- It can be refused again: true (T4).
- No usable box column case (no sentence, pan does not help): true, by code. Note: "Zoom to layer" records a view too; the automatic fit records none.
- Never-drawn, moved case: true, by code.
- Apply the change again: true as advice, if connections are free then.

No longer true of the old item 126: that a change does not stop the earlier load (now stops), that a pan can load nothing beyond the named cases, and that Cancel leaves a replaced load running. All three are rightly dropped. The "met in no run" part is history, not something this build shows.

Other items: 56 stays true. 113's new cause of W2 exists. 95 stays true. 101's proposed exception is true (T9). 68's comment correction is true: no replaced load is left for Cancel to stop. The closing sentence on R1, R2, R4 cannot be judged: no run.

## Checks (on b56abdc85)
- `npm run typecheck`: exit 0 (typecheck.log).
- Touched and importing vitest files: exit 0; 21 files, 406 tests passed (vitest-touched.log).
- The one hold (hold.log): floor before exit 0; **whole vitest exit 1**; `npm run build` exit 0; floor after exit 0; release exit 0.
- Whole vitest (vitest-whole.summary.log): 4 files failed, 158 passed; **7 tests failed**, 2044 passed. All in the `notices-cargo` project; my diff touches no notice file:
  - duckdbAmalgamation.test.ts:317
  - noticeByteIdentity.test.ts:95, :113 (the provisional bootstrap text), :118 (no `dist-metafile.json`), :133
  - noticeDeterminism.test.ts:67 and portedNotices.test.ts:69 (no `dist-metafile.json`)
- Likely cause, not shown by a run: `package.json` gives `npm test` a `pretest` of `npm run build`. I ran `npx vitest run` before the build, which skips it. After the build in the same hold, the metafile exists and NOTICE.txt has no bootstrap line. The custodian decides whether the suite is run again, build first; CI runs the full suites.
- `node --check` on the suite: exit 0.
- `git diff --numstat` BASE...HEAD: 10 files, 560 lines; ceiling 752.
- verify-quotes on the whole tree: PASS, exit 0 (verify-quotes-all.log). With the changed files named, it exits 1 on four older lines of residencyStatus.test.ts (:11, :75, :91, :125) that my diff does not touch.

## Posture
- docs/09: changes nothing.
- How the data plane admits a consumer: changes nothing.
- What the page may call: changes nothing.

## Where I left the form or the brief
- Commit messages: a Claude-Session line stands before Co-Authored-By, and `-s` adds its sign-off after it, so Co-Authored-By is not the last line.
- b56abdc85's message is wrong in one clause: removing both M-2's and M-5's terms does turn FE1 (a) red. It no longer turns FE3 (b) or MW4 red. Not amended.
- T11 has one step beyond the form's wording: after the second run's whole-view sentence, a larger shown view must give the partial sentence. M15 turns red only on that assertion.
- R2: I read "then as R1" as hold four, apply `id >= 1`, wait, give back, pan, with no first fill.
- R4 has no suite step; the form marks only `--e4` and `--e5` as new. The tester makes R4 as its run A was made.
- The suite waits 2 s after giving the tickets back, and reads the 25 s limit after the page settles, so as an upper bound.
- Two logs exceeded 200 kB: the first base run (redone quieter, same tests) and the whole vitest log (about 7 MB, cut afterwards to its last 150000 characters).
- The first base run could not load two App test files because NOTICE.txt was not yet made; I ran `pretypecheck` and ran again.
- Temporary files went to my task folder, not the harness scratchpad.
- Model observed: claude-sonnet-5-6, the high-effort worker variant; no other override seen. My context was compacted twice and I continued from summaries.

## Not shown, and what the tester should look at first
- No app was started. The suite is only syntax-checked.
- First, as the form asks: that E4 can read the look's request from the Console and gets four tickets.
- Then unproven in the page: the refused rows showing the code, a pan on a never-drawn map reaching the session (E5), and the 1280 by 800 inner window.
- E4's base column expects no status line at all; another line there would read as "NOT as" and needs a look.
- E3 at head: four `cancel` rows at ok before the fifth look, no refused-look line, applied `id >= 1`.
- Nothing on timing, macOS or Linux.

Refusals by a hook or a permission: none.

---

*Filed by the custodian as the worker gave it, unchanged.*
