VERDICT: PASS WITH NOTES — a clear of the map asks for no tile, pull request 535 at 764ee54a4, build gate, reviewer: rows of 2.3 true 13 of 13, a further place no; typed text in the log line no; mutations made 3, red as named 2; E3 as the form has it yes; the needless requests gone yes; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/a-clear-asks-for-no-tile @ 764ee54a48a48a724a3c22284f4ff169d602b920 (branch name from the form). The third mutation is my own and stayed green (answer 5).

**1. The table.** I count 13 rows. `drainQueueIfRoom` is called from eight lines of the manager, and each belongs to a row. `cancelTileStream` has three callers: the prune, `clearAll` and `cancelTile`. Every guard is the one named, and "no needless tile" holds in each row. There is no fourteenth place. Two precisions, no change needed:
- The line behind "Late end of a stream the clear cancelled" also serves streams cancelled by a prune or at the budget. There the membership test or the held drain guards it.
- After `stop`, a tile being made keeps its epoch. What holds then is the empty queue, as the `stop` row says.

**2. The clear, three running and a full queue.**
- `trackedTileCount` reads 5, 4, 3 with three queued, at base and head alike.
- `queuedCount` reads 0 where it read the shrinking queue. Its one session reader, `emitResidencyStatus`, runs there only when nothing is tracked, so nothing is queued either.
- `isTileTracked` is not read inside the callbacks. `countLetGoTilesOut` runs after the clear.
- In `onTileSuperseded` the owner counts the tile out, clears it on the canvas and syncs the scan state. It emits a status only when unguarded and nothing is tracked.
- Order of calls, cancels of running tiles and words on the screen: unchanged. The later cancels of the needless tickets, with their `tile-stream-mint-abandoned` lines, are gone with those tickets.
- M-2's reason is right. `endSession` is the unguarded route, so with swapped loops the last cancel would read zero and emit a status.

**3. Section 0's clause.** True at every moment of a clear. The flag is written only by `setOverBudget` and at the end of `clearAll`. No callback of the clear reaches `setOverBudget`, and the queue is empty before the flag falls, at the base too.

**4. The log line.**
- One place, the first statements of `endRefusedLook`, before the generation check. Both catch blocks pass through it, and one look can reach only one of them.
- Each caller in 2.4 goes through `reissueUnrestricted`, so each refused look is logged exactly once. A refused Apply whose second request is refused gives two lines for two looks.
- Typed text: `filter_error_of` puts it in the message, `detail`, `construct` and `column`, always under a `skp.filter_*` code, for which the line writes `{}`. For `engine.connections_exhausted`, `class` is a `&'static str` and `capacity` a `usize` in the engine. No filter text can enter.
- It cannot hold the words back: `logSessionEvent` is not awaited and handles its own rejection. `isSkpError` requires `fields` to be present.
- Older and outside this piece: `filter-recovery-failed` and `candidate-unplaced-rows-refused` still write a message. The form keeps them.

**5. The tests.** Each holds what its name says. Both files at the head: 84 of 84 passed.

M-1, in `clearAll`: `    this.queue = [];` removed after `const dropped = this.queue;` and put back after the loop over `dropped`. Red, 2 failed and 82 passed:
- `clearAll_with_three_running_and_a_full_queue_asks_for_no_tile`: `the three of the plan, and none by the clear: expected "vi.fn()" to be called 3 times, but got 6 times`
- `the_first_request_after_an_apply_is_the_applys_own`: it received four queries where the look alone was expected.
- File back, sha256 13e21b8b85b1b81a7375ed3b05fbfc522ce8460f88dfc1c5ecaa030d7c1673c9.

M-3b, in `endRefusedLook`: `const fields = err instanceof SkpCallError ? err.skpError.fields : {};`. Red, 1 failed and 14 passed:
- `a_refused_look_leaves_one_line_with_its_code_and_no_filter_text`: `(b): one line: expected [ Array(1) ] to deeply equal [ Array(1) ]`
- File back, sha256 7a4d57fd5f25323fe477da98391015ce0f1fc2dc3265028eb2336b086ef31c2b.

M-2, M-3a, M-3c, M-3d: the worker's messages are what the code must give, so the evidence is enough. I did not repeat them.

`filter=none`: I wrote `filter=set` as a constant, and all 15 tests stayed green (file back, same sha256). So no test holds that word. The form asks for four rows and has them, so none is owed for this merge. See N-1.

**6. The suites.**
- `recover.mjs`: only the failure branch changed. A rejected reading is caught and printed as `not read:`, so the first error stands. A page that never answers would hang the reading until the suite's own deadline, but the poll just before it reads the same page.
- `failed-connection.mjs`, E3: all four VOIDs stand. The 25 s are taken after the click returns. Fewer than four connections is caught by `made` and by `held.length`. An error or close is read in the same page call as the panel. The missing log copy is there too.
- It asserts no less than the form, plus two things more: non-empty words and the exact applied line. Both are sound. E1 and E2 keep their logic, and nothing reads the old field name.

**7. The runs**, read in the kept files.
- E3, exit 0. The refusal holds `engine.connections_exhausted`; the field is `id >= 1`; the applied line is `Applied: id >= 0`. There are two log lines with that code, class `stream` and `filter=set`. The whole copied session log holds no `id >=`. Four connections, no events. The status line is null, recorded only.
- The picture shows the field, the applied line, the code and the sentence. The capacity and class rows are below the scroll.
- Recover suite: five of five passed, exit 0. That shows the suite passes, and not that the fault is gone.
- The tester's report says no more than section 5 allows. The code E3 printed is E3's own. The found refusal's code remains a conclusion.

**8. The comments.** The new sentence in `clearAll`'s doc, the reworded comment at the `sessionEnded` guard and the doc of `endRefusedLook` are true. The third-loop sentence and the `"issuing"` guard comment stay true. One older comment nearby is untrue, but not through this piece: N-2.

**9. Section 5.** The five cases are right, and I found no sixth holder. Items 56 and 127 stay true. In item 126, "met in no run" is no longer true: E3 met both refusals. E3 did not read the map. For the advisor, not this piece:

OLD
```
Found by reading the code; met in no run.
```
NEW
```
Found by reading the code. A test in the app's window has met both refusals, with the earlier loads held open by the test itself; it did not look at the map.
```
Clauses: both refusals are the two log lines; "held open by the test" is `silentPort`; the suite reads no map. The rule on the grade in that item's node also goes to the advisor.

**10. Size and scope.** 218 lines in six files, by numstat. No line is unneeded. Section 8 is kept in the diff and in the three commit messages: no wait, second try or pool change; no message or filter text in the line; loops not swapped; latch kept; no product hook; no forbidden sentence. I did not see the pull request's body.

**11. Yes, the needless requests are gone.** A clear starts no queued tile by any path I found; U-1 and S-1 hold it, and M-1 brings the requests back. A ticket already being made at the clear is still given up afterwards, as the form says. An Apply can still be refused in the five cases.

**12. Posture.** (a) docs/09: changes nothing. (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. (c) What the page may call: changes nothing.

**Findings**
- Correctness: none. Evidence: none blocking.
- **N-1, evidence, does not block.** No test holds `filter=none`. One more row in L-1, a look refused with a null filter, would do it at the next change of that file.
- **N-2, wording, does not block, older than this piece.** The doc of `latestMembership` in the manager says that the queue refills only in `onCameraChange`. The requeue in `mintAndStart` refills it too, after its own membership test. For the next change of that file:

OLD
```
   * the queue, and the queue refills only inside `onCameraChange`, which reassigns this field before
   * its prune loop -- so every tile the drain ever tests was enqueued under the membership it holds
   * (Amendment 5 (e)). */
```
NEW
```
   * the queue, and the queue refills only inside `onCameraChange`, which reassigns this field before
   * its prune loop, and at the requeue in `mintAndStart`, which tests the tile against this field
   * first (Amendment 5 (e)). */
```

**Not established:** the eight CI rows are the order's word; I did not look at them, and I rest on them only for the whole suite and the build. I ran no app and no whole suite. How often the fault occurred is not known.

**Files read:** the form; the diff; both reports; the ruling, part A; the manager, whole but for its head; the session's parts on the clear, the look, the plan, the unplaced rows and the callbacks; `App.tsx` (`applyFilter`, the open); `log.ts`, `client.ts`, `state.rs`; `kernel/src/skp.rs` and `engine/src/error.rs` at the refusals; both suites at the change; both test files at the change; items 56, 67, 126 and 127; the logs, picture and session log copy of the run.

REPORT PATH: state/consults/gates/2026-12-31-a-clear-of-the-map-asks-for-no-tile-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the gate gave it, unchanged.*
