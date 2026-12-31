# A clear of the map asks for no tile: full preregistration

*Path when filed: `governance/forms/frontends/A-CLEAR-OF-THE-MAP-ASKS-FOR-NO-TILE-FULL-PREREGISTRATION.md`. Authority: ADV-2026-12-31-13 items 1 to 5; ADV-2026-12-31-11 items 6 to 9 (the advisor's, under the delegation of 2026-11-13; paraphrased here). Drafted by the architect at main da9eaf4193347292d8d1e1d1eae3db441a89e114, by reading; the drafter ran nothing. Committed before any code; append-only once committed. Branch: `cut/a-clear-asks-for-no-tile`, from a main that holds the count piece (`governance/forms/frontends/THE-COUNT-OF-REQUESTS-COUNTS-A-DROPPED-TILE-OUT-PREREGISTRATION.md`). Both form gates PASS WITH NOTES on the first draft, 2026-12-31 (`state/consults/gates/2026-12-31-a-clear-of-the-map-asks-for-no-tile-form-gate-architect.md`, `state/consults/gates/2026-12-31-a-clear-of-the-map-asks-for-no-tile-form-gate-reviewer.md`); their words are in. Both build gates.*

Short names: **manager** = `frontends/shell/src/streaming/tileViewportStreamManager.ts`; **session** = `frontends/shell/src/residency/candidateArmSession.ts`; **look** = the untiled first request of the map after an open or a clear; **needless tile** = a tile asked for during a clear and given up by that same clear.

## 0. Disclosure

**Node:** `an-apply-pressed-while-the-map-fills-can-be-refused-after-requests-that-nobody-needs`, grade **S3**: nothing is lost and nothing untrue is shown. The Apply is refused with words under the field, its text stays, the map shows all features, and no applied change goes unrecorded, since none was applied. Two points stay open in the ruling: what the user sees was read in the code and not looked at; how often it happens away from a loaded machine is not known.

| Grade | What |
|---|---|
| Shown, by code and the log of one launch | During one clear, tiles were asked for that nobody needed: two mints given up, one refused with `engine.connections_exhausted`. |
| Shown, by log and code together | The Apply was refused: the second look carried no filter, and only `applyFilter`'s second request after a refusal fits every line. |
| **Concluded, printed by no run** | The code of the Apply's own refusal, most likely `engine.connections_exhausted`. |
| Only read | The words in the Filter panel at that moment. |

**The cause.** `clearAll` (manager) cancels the running tiles one by one while its queue is full. Each `cancelTileStream` ends in `drainQueueIfRoom`, which starts a queued tile in the slot just freed. With *f* running and *q* queued, min(*f*, *q*) tiles are asked for, at most three; none while the view is over the render budget, which holds the drain. They carry the old filter. Then the queue is emptied and those tickets are given up. The new look leaves in the same turn, behind them (session, `reissueUnrestricted`). The engine has four stream connections (`MAX_STREAM_CONNECTIONS` in `engine/src/pool.rs`), refuses the fifth and queues none.

**Prior art:** none in the project's reuse index. A general lead only: in a common queue library too, an aborted task frees its slot before a later clear of the queue.

**The count piece, built first.** This piece relies on it only as its base. It counts a tile in at its plan, or at its first batch or end; a tile started by a drain inside the clear is never counted in, so the count at a clear is the same with and without this change. None of its tests T-1 to T-5, its note or its comments becomes untrue. Its new read, whether a tile key is tracked, answers as before inside the clear's callbacks (section 2, reason).

## 1. What this may and may not claim

- **May:** a clear asks for no tile, and the first request after it is the look's own. A refused look leaves one line in the session log with its code.
- **May not:** that an Apply can no longer be refused (section 5); that the found refusal had this code; how often it happened; any time or `docs/08` figure; anything on macOS or Linux.
- **No longer wait, no second try, no larger pool.**

## 2. The change

**2.1 `clearAll`, in this order:**
1. Before the first loop: `const dropped = this.queue;` then `this.queue = [];`.
2. The loop over the running tiles, unchanged.
3. The loop over the queue walks `dropped` in place of `this.queue`; its two deletes are unchanged.
4. The later `this.queue = [];` goes. All after it is unchanged.

**Why the queue is taken and the loops are not swapped.** The queued tiles' `tileState` entries stand until the cancels are done, so an owner that reads `trackedTileCount` inside `onTileSuperseded` reads what it reads today. With swapped loops the last cancel at a session's end would read zero, and a status could be sent that is not sent today. `queuedCount` does read zero in those callbacks; its one reader in the session is not reached there with an effect.

**Why not `endSession`'s guard.** `sessionEnded` is a latch that is never taken back. A clear is followed by new work, so a flag would need setting and resetting around the loop. The empty queue does the same with no new state. The latch stays.

**Sentences.**
- `clearAll`'s doc gains one: the queue is taken before the cancels, so that no slot a cancel frees starts a queued tile. Its sentence that the third loop runs after the two above, and the comment at the `"issuing"` guard, stay true and stay.
- The comment at the `sessionEnded` guard in `drainQueueIfRoom` gives as its reason that the drain would refill slots `clearAll` is emptying. That is no longer so. It is reworded: once the session has ended nothing is issued from here, whatever the queue holds. The guard stays.

**`onTileSuperseded`.** `clearAll` reports each running tile with its handle, in map order, then each hinted key with `null`. It reports nothing for a queued tile or one being minted; that is so today and stays. The needless tiles were swept unreported too. Nobody's order changes. `onBeforeTileIssue` is no longer called during a clear; its effect there was to give up the unplaced-rows request, which `reissueUnrestricted` has already done.

**2.2 The log line.** Written in one place, `endRefusedLook` (session), as its first statement, before the generation check, so that a look refused after a newer one began is logged too. Both `catch` blocks of `issueUntiledQuery` pass it the error, the filter and the box.
- Name: `candidate-look-refused`.
- Text, on the model of `logMintRefused`: `initial-untiled-look: <code> <fields> filter=<set|none> area=<set|none>`. The key is `INITIAL_TILE_KEY`. `<code>` is the refusal's code, or `unknown` when the error is no `SkpCallError`. `<fields>` is the JSON of `class` and `capacity` when the code is `engine.connections_exhausted`, else `{}`.
- **Never the message and never the other fields.** `filter_error_of` in `kernel/src/skp.rs` puts what the user typed into them (`column`, `construct`, the binder's `detail`).
- By that one place an open, an Apply, a Clear, a card, a Colour by refill, a Recover and a refused Apply's second request all get it. The baseline arm (`viewportStreamManager.ts`) does not.
- `filter-recovery-failed` and `candidate-unplaced-rows-refused` stay as they are.
- `docs/09` does not name the session log. It says that actions are logged and that secrets are redacted from logs; this line adds a code and no typed text, so it goes against neither. No limitation says that a refused look is absent from the log. In item 67's count of Console entries it is one more entry for each refused look.

**2.3 Every place where a cancel can start a queued tile**

| Place | What guards it today | Needless tile? | Changed |
|---|---|---|---|
| `clearAll` from `reissueUnrestricted` | nothing | **yes, up to three** | **yes** |
| `clearAll` from `endSession` | `sessionEnded`, set first | no | order only, no effect |
| `onCameraChange`, the prune loop | `latestMembership` is replaced before the loop; the drain drops what is out of view | no: it starts only tiles of the new view | no |
| `onCameraChange`, the drain after the prune loop | the queue holds only tiles of the new view | no | no |
| `relinquishOutstanding` | deletes directly, never drains | no | no |
| `stop` | the same; plans nothing after | no | no |
| `cancelTile` at the budget | the over-budget flag is set first and holds the drain | no | no |
| `setOverBudget(false)` | the membership test at the drain | no | no |
| Requeue after a refused mint | needs the tile's epoch, which a clear and a prune delete | no | no |
| Drop after a refused mint that is not asked again | needs the tile's epoch, as above | no: it starts only queued tiles of the view in force | no |
| Drop after a failed attach | the same | no, the same | no |
| Ordinary end of a tile's stream | needs the running stream's entry, which a clear deletes | no, the same | no |
| Late end of a stream the clear cancelled | the queue is empty until the next plan | no | no |

A tile whose ticket was **already being made** when the clear came was asked for before it. It is given up afterwards, as today; it is no needless tile in this form's sense.

**2.4 Who gains.** `clearAll` has two product callers: `reissueUnrestricted` and `endSession`. Through the first:

| Caller | What it asks for right after the clear |
|---|---|
| Apply; a card or its bar | the look, no box, the new filter |
| Clear | the look, no box, no filter |
| Colour by, when attributes were not held | the look, no box, the filter in force, the view kept |
| Recover into the open project | the look, no box, the recovered filter |
| Second request of a refused Apply, Clear or card | the look, the last box, the filter before |
| An open, or a Recover that opens a file | the first look of a new session; nothing to clear, no gain |

## 3. Fixtures

The unit rows use the mocks of the two test files named in section 4. In the app: the recover suite's own fixture; for E3 the file BA that `e2e/failed-connection.mjs` already checks by its sha256.

## 4. Tests, each with the one change that turns it red

| Test | File | What it holds | At the base | Mutation |
|---|---|---|---|---|
| U-1 `clearAll_with_three_running_and_a_full_queue_asks_for_no_tile` | `tileViewportStreamManager.test.ts` | A view of six tiles: three running with handles, three queued. After `clearAll` and a flush: no further `viewportQuery`, three cancels, `queuedCount` 0, `trackedTileCount` 0. The next plan of the same view asks for three again. | **red** (three more queries) | M-1: `this.queue = []` moved back behind the cancels |
| U-2 `the_owner_still_reads_the_queued_tiles_as_tracked_during_the_clear` | same | In the same case, `trackedTileCount` read inside each `onTileSuperseded` is 5, 4, 3. | green, and stays | M-2: the loop over `dropped` moved before the cancels |
| S-1 `the_first_request_after_an_apply_is_the_applys_own` | `candidateArmSession.mintWindow.test.ts` | Real session and manager. The first look ends on a view of at least six tiles, so three run and the rest wait. Then `reissueUnrestricted(null, F)` with its mint held: the first and only `viewportQuery` has no box and carries F; no tile query follows. | **red** (tile queries come first) | M-1 again |
| L-1 `a_refused_look_leaves_one_line_with_its_code_and_no_filter_text` | same | Four rows. (a) Refused with `engine.connections_exhausted`: exactly one line, with code, class, capacity, `filter=set`, `area=none`. (b) Refused by the binder, with the predicate in message and `detail`: one line with the code and `{}`. (c) The first look's mint is held, a reissue begins, then the first is refused: exactly one line for it. (d) The attach fails after the mint: exactly one line, `unknown` and `{}`. In no logged call of any row does the predicate's text occur. | **red** (no line) | M-3a: the call taken away turns (a) red. M-3b: all fields written turns (b) red. M-3c: the call moved behind the generation check turns (c) red. M-3d: the call left out for a failed attach turns (d) red. |

Each mutation is applied alone, turns its test red by name, and is put back with the file's sha256 the same. U-1, S-1 and L-1 are run once with the two product files as at the base.

**Tests that touch the clear and stay as they are.** In the session's files: every test that reissues or ends the session. In the manager's file: the tests that end the session, and: `clearAll cancels every in-flight tile and reports every resident tile hint as superseded with a null handle`; `clearAll sweeps a tile mid-ticket-mint ("issuing") -- the old ticket's eventual resolve is abandoned, the tile is re-queryable`; `clearAll also drops the queue and resets overBudget` (three being minted, one queued, none running, so it never met this fault); `IE-6: tiles dropped while minting leave no entry: ten cells visited in turn leave one entry, the mint still pending, and clearAll leaves none`. The count piece's five tests stay too.

## 5. Predictions, what stays, what it does not cure

**The arithmetic.** Tiles running and tiles being minted are together at most three. At a clear their connections come back only when their cancels land. Three late ones and the look make **four: that fits.** Today up to three needless requests stand before the look for those places. After this change none does. A holder beside those three still leaves the look a fifth, and it is refused as today:

| Not cured | Held by |
|---|---|
| 1. An earlier look that still scans, which a reissue does not cancel, or one whose ticket was still being made and whose place is not back yet | `a-new-filter-is-refused-while-earlier-first-looks-still-scan-and-the-map-can-stay-empty`; item 126 |
| 2. The request for the unplaced rows, just given up | `a-request-refused-for-want-of-a-connection-what-the-shell-does-and-shows`; item 127 |
| 3. The Table's stream | the same node; item 56 |
| 4. An export | the same node; item 56 |
| 5. Tiles that a pan, a zoom, the Cancel button or the render budget cancelled just before the press, beside three newer ones | the same node |

The four connections for checking filters are shared in a like way and are not touched.

**Declared unchanged:** which tiles a plan asks for and in which order; every cancel; every word on the screen; `App.tsx`; the pool; the wire.

**Falsified if** U-1 or S-1 is red at the head. The session log cannot show it: it has no line for a request that is sent.

**The two filed sentences this reading contradicts.** They stay, and the node names them: (i) `state/consults/gates/2026-12-23-covering-piece-p-b-amendment-2-narrow-read-reviewer.md`, point 8, that a later Apply meets three leases and cannot be refused; (ii) `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-architect.md`, that no tile can be minted between a reissue and the next camera change (both paraphrased). With this change (ii) holds for new mints; (i) does not. Searched for their words and near forms: the forms, `KNOWN-LIMITATIONS.md`, the ADRs, the walkthrough. **No standing text found rests on either.** The covering form says the opposite of (i) for its own case: an Apply's first look pressed at that moment may be refused.

**Limitations.** Item 56 says in general that together these streams can leave a request refused, and that the first look's code is shown by name. Both stay true; no clause changes. Most of its words are the human's; they are only named here. Item 127 stays true. Item 126 stays true in what it says the app does. If E3 ends as expected, its words "met in no run" need the advisor's look, and so does its node's rule on the grade, since E3 meets that case with loads the suite holds open. The closing amendment takes both to the advisor. This piece changes no limitation.

**The human's three rules of 2026-12-17:**
- "An operation says which records it will use, and how many when that is known, beside its button." Kept: no operation, button or word beside one changes.
- "Scrolling never changes a control that is not open." Kept: no scroll or wheel handling and no control is touched.
- "Opening a tool never moves the map." Kept: no camera call is added; the clear's `resetFitForNewGeneration` is as today.

**Posture:** (a) `docs/09`: changes nothing. (b) How the data plane admits a consumer, ADR-019 and ADR-020: changes nothing. (c) What the page may call: changes nothing; it calls the same commands, fewer times.

**ADRs.** ADR-010: no change; no frame, origin or boundary is touched. ADR-028: no change; residency still ends at a clear, and the scoped relief, `relinquishOutstanding`, is not touched. ADR-006: no change of class. The change serves `docs/01` principle 7: fewer requests stand before the one the user asked for.

## 6. Instruments: assertions, no measurement

**(a) `e2e/recover.mjs`, once, at the build head, by a tester.** Change in the suite: when `waitForRows` fails, it reads the text of `.filter-refusal` (`null` when absent) and adds it to the error, so that code and words are in the failure text. Nothing else in the suite changes. A pass shows that the suite passes and not that the fault is gone, since it came only sometimes; U-1 and S-1 prove that. If it fails with a refusal, the text prints the code, which is recorded as printed **by that run**, not for the one already found.

**(b) The Filter panel at a refused Apply: a new step E3 in `e2e/failed-connection.mjs`,** head only. As the suite stands it no longer serves: E2 at the head is not refused, because the page now cancels a stream whose connection failed. But `adapterWs.ts` names a case it does not cancel, a connection that neither opens nor fails. E3 makes that case with the suite's own `replaceSocket`: the first four data connections go to a loopback server that the suite opens, which accepts and never answers. The open and three Applies of `id >= 0` then hold all four stream connections, since a reissue does not cancel an earlier look. The fifth press is an Apply of another text, `id >= 1`, so that the text left in the field differs from the filter in force. The panel then also shows "Applied: id >= 0"; in the found case no filter was in force. **No product hook is added.**
- E3 waits on the number of data connections made, not on their failure.
- Read: `.filter-refusal`, `.filter-active`, `.residency-status`, the text left in `input.filter-predicate`; one picture of `.filter-panel`; the `candidate-look-refused` lines of this launch's own log, copied by the suite's existing rule.
- Expected: the refusal holds `engine.connections_exhausted`; the field keeps `id >= 1` while `.filter-active` still names `id >= 0`; two log lines with that code, class `stream` and `filter=set`, neither holding the text `id >=`. The status line is recorded, not predicted.
- VOID when the fifth press comes later than 25 s after the open (a ticket lives 30 s) or fewer than four connections were made, or one of the four closed or failed before the refusal was read, or this launch's log was not copied. The connections are counted in the page, by the suite's own record of sockets, not by accepts at the server. After a VOID it is run once more, and both are reported.
- The step parser and its usage text must take `--e3`, and refuse it with a base build.
- **What it does not show:** the map of the found case. Here the second request is refused too, so the map stays empty (item 126's case). It shows the panel only.
- Not established by reading: that the window leaves an unanswered connection open for those seconds. E3 itself shows it.

**(c) A count of needless mints in the app, base against head: not had.** The `tile-stream-mint-abandoned` and `-refused` lines of one clear also hold tickets that were already being made, and the fault depends on when the press falls, so it would take a series; ADV-2026-12-31-13 item 3 orders none. U-1 gives the count in the unit: three at the base, none at the head.

**Readers of those lines:** `e2e/regression.mjs` puts the counts only in its report, never in a branch; `s5dVerdict.mjs` matches `tile-stream-mint-refused` alone. The new name matches neither.

## 7. Files and ceiling (lines added plus removed)

| File | Estimate |
|---|---|
| `frontends/shell/src/streaming/tileViewportStreamManager.ts` | 14 |
| `frontends/shell/src/residency/candidateArmSession.ts` | 24 |
| `frontends/shell/src/streaming/tileViewportStreamManager.test.ts` | 55 |
| `frontends/shell/src/residency/candidateArmSession.mintWindow.test.ts` | 75 |
| `frontends/shell/e2e/recover.mjs` | 8 |
| `frontends/shell/e2e/failed-connection.mjs` | 60 |

About 236. **Ceiling: 280 lines, these six files,** by `git diff --numstat origin/main...HEAD`, this form excluded. Above either, the worker stops and hands back what it has. An overrun is class 8, and this section is not edited to match. None of the six is a path of pull requests 469, 477, 493 or 530. `App.tsx`, `FilterPanel.tsx`, `styles.css`, `KNOWN-LIMITATIONS.md` and `e2e/README.md` are not touched; E3 is described in the suite's own header; the README's section on this suite, which names only E1 and E2, is owed after pull requests 469 and 477.

## 8. Block on sight

- A wait, a second try, or a change to the pool or to `MAX_IN_FLIGHT_TILE_STREAMS`.
- A log line that holds a message, a field other than `class` and `capacity`, or any text of a filter.
- The loops of `clearAll` swapped, or `endSession`'s latch taken away.
- A product hook for E3.
- A sentence anywhere that an Apply cannot be refused, or that the found refusal's code was seen.

## 9. Gates

- **Worker's checks at the build head:** the type check; the two test files; the count piece's test file; `candidateArmSession.test.ts`, `.refusal.test.ts`, `.refillKeepsView.test.ts`, `.unplacedRows.test.tsx`; `App.reopenNotApplied.test.tsx`. The whole suite and the build run in CI.
- **Reviewer:** makes M-1 and M-3b again; reads every row of 2.3 and says whether a fourteenth place exists; checks the reason given for M-2.
- **Architect:** section 1 against the diff; the line's content against section 2.2; the posture sentences.
- **Tester:** 6 (a) and (b).
- **Operator:** nothing.
- **Turn 1 of the question at an open:** if its recover run fails again in the same way, its gates wait for this merge (ADV-2026-12-31-13 item 4).
- **The node closes** when both gates say that the needless requests are gone. The conclusion on the refusal's code stays recorded as a conclusion until a run prints it.

**What would show the design wrong. The worker stops and hands back when:**
1. U-1 or S-1 is green at the base: the cause is not as read.
2. An existing test of the clear, the mint window, the unplaced rows or the count piece turns red, or would need an edit.
3. After the change a tile query still leaves between a clear and its look, by any path.
4. A reader is found that depends on `queuedCount` during the clear.
5. The log line cannot be written without a filter's text, or `App.tsx` would have to change.
6. The ceiling is passed.

**The tester stops and reports, and nothing is patched, when:** E3 gives no refusal, or one with another code or without words; or the recover suite fails. If it fails with `engine.connections_exhausted`, one of section 5's five cases or a path not found here is at work. If it fails with another code, the node's conclusion was wrong.

## 10. Amendments

None.

### Amendment 1, 2026-12-31 (post-result, closing): pull request 535 at 1f9ce67a5c992b65a42672d8be6c9ab112e05da5

- **Size:** 218 lines added plus removed in six files, by section 7's command; the ceiling was 280.
- **Both build gates read 764ee54a4, each PASS WITH NOTES, no blocking finding:** `state/consults/gates/2026-12-31-a-clear-of-the-map-asks-for-no-tile-build-gate-reviewer.md`, `state/consults/gates/2026-12-31-a-clear-of-the-map-asks-for-no-tile-build-gate-architect.md`. By both, the needless requests are gone and section 2.3's table has no fourteenth place.
- **After the gates, one comment:** the header of `frontends/shell/e2e/failed-connection.mjs`, in the words of the architect's finding W-1, commit 1f9ce67a5. No line of code changed.
- **Mutations:** the worker's six, each red (`state/consults/gates/2026-12-31-a-clear-of-the-map-asks-for-no-tile-worker-report.md`); the reviewer made M-1 and M-3b again, both red as named.
- **The two runs in the app,** once each at 764ee54a4: `state/consults/gates/2026-12-31-a-clear-of-the-map-asks-for-no-tile-the-two-runs-in-the-app-tester-report.md`. E3 ended as section 6 (b) expects. The recover suite passed. The code that E3 printed is E3's own; the found refusal's code stays a conclusion.
- The architect's build gate names a sixth case for the table of section 5, by reading: a stream that the page counts as ended while its ticket still holds its place, beside three newer tiles. The reviewer found none. The piece does not cure it and claims nothing of it.
- **Item 126 and the rule on its node's grade** went to the advisor, as section 5 says, and are ruled in ADV-2026-12-31-26. This piece changes no limitation.
- **CI at 1f9ce67a5:** 8 rows, all green; the shell's type check, build and tests: jobs 163834058399 and 163834043774; the installer's build: jobs 163834057876 and 163834044213.
