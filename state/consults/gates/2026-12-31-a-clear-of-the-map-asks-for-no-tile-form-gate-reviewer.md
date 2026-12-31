VERDICT: PASS WITH NOTES — the form of the clear that asks for no tile, form gate, reviewer: statements untrue 2; places missing in the table 1; tests buildable 4 of 4; mutations red as named 4 of 4; the new step buildable yes; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form draft 1, sha256 582714a92eb7a09334b23ec6e760b24630ec47f6dbb0f6d9105bf71769c5060d, read against main @ da9eaf4193347292d8d1e1d1eae3db441a89e114. Everything below is by reading. "Red" and "green" are predictions; I ran nothing.

**1. Facts.** The cause, the line cites, the order clear-then-look in one turn, the pool of four, the callers, the table of refusals in the app, the two contradicted filed sentences and the docs/09 statement are true. Two statements are untrue: W1 and W2. Two are inexact:
- Section 0's min(f, q) is zero while the view is over the render budget, because the drain is held.
- Section 5's case 5 also arises from a Cancel or a budget cut just before the press.

**2. The clear.** "Tracked" and "queued" are read inside each callback.

| Case | Tracked | Queued today / after | Asked today / after |
|---|---|---|---|
| 3 running, 3 queued | 5, 4, 3 | 3, 2, 1 / 0, 0, 0 | 3 / 0 |
| 2 running, 1 minting, 3 queued | 5, 4 | 3, 2 / 0, 0 | 2 / 0 |
| 3 minting, 3 queued | no callback | none | 0 / 0 |

Each running tile is reported with its handle, in map order. Queued and minting tiles, and today's needless ones, go unreported. Tracked is 0 at the end. U-2's 5, 4, 3 is right, today and after. The changed `queuedCount` has no effect: the session reads it only in the over-budget branch.

**3. Late answers.** None does harm.
- A late ticket finds no epoch entry, or another number, and is given up and cancelled.
- A late refusal requeues nothing and reports no drop. A late source-changed refusal still ends the session, as it should.
- A late terminal of a cancelled stream at most drains the new view's queue within the three slots. Nothing is counted twice.

**4. Table 2.3.** Every "no" is right. One place is missing (E4). Three further drain sites follow no cancel: the drop after a refused mint, the drop after a failed attach, and the ordinary terminal. None starts a needless tile.

**5. Tests.** All four can be built, and M-1, M-2, M-3a and M-3b turn red what they name.
- U-1: red at the base. M-1 also turns S-1 red, as the form says.
- U-2: M-2 gives 2, 1, 0.
- S-1: needs a box of at least six cells, since `SHOWN_BOX` covers two. It must not use `firstLookWithFrame`, which completes the tiles. `answeringUnplaced` hides the unplaced-rows request, so the test must say that it is excluded.
- L-1: M-3a turns both rows red, not only (a). The order that 2.2 asks for has no test (E1).

**6. The log line.** It can be built for every error. An error that is no `SkpCallError` gives `unknown {}`; that includes a failed attach, as `logMintRefused` already does. No predicate, column or path can enter: the code, class and capacity are kernel constants. A refused Apply writes one line, or two when its second request is refused too. Item 67 stays true. The new name matches no pattern in `regression.mjs`, `s5dVerdict.mjs`, `source-changed.mjs`, `colour-refill.mjs` or `unplaced-rows-timing.mjs`. The `kept` pattern in `failed-connection.mjs` must gain it.

**7. E3.** It can be built. `csp` is null, so loopback sockets are allowed, and a 25 s bound inside a 30 s ticket holds. It could pass and show little in three ways (E2, E3). In `recover.mjs`, `waitForRows` has a single throw, so code and words are printed at every failure of that wait. Guard the read of `.filter-refusal`, so that a dead page does not replace the first error.

**8. Size and scope.** Six files and 280 lines are plausible, and none of the six is in the shared-files list. The stops are right. Sentences that become untrue: item 126's last (W2) and the README's section on this suite (W3). I found neither suite named in the walkthrough.

**9. The human's three rules of 2026-12-17.** Kept. No control, scroll or camera is touched. The three lines in the filed design message match, byte for byte, the texts I compared.

**10. Posture.**
- (a) docs/09: changes nothing.
- (b) What the data plane admits (ADR-019, ADR-020): changes nothing.
- (c) What the page may call: changes nothing. The commands are the same, with fewer calls.

**11. What a build could get wrong, worst first.**
1. It writes the line after the generation check. All tests stay green, and a refused look that a newer one replaced stays silent.
2. E3 exits 0 with no log read, or its text check compares a text with itself.
3. E3 counts accepts at the server and not sockets in the page, or misses that one of the four closed.

## Findings

None blocks: the product change is right as written, and no fault is left or brought in. E1 to E3 and W1 to W3 go into the form before its commit.

**E1. Evidence, not blocking. L-1 lacks the order's row.** Add to L-1:
```
(c) A first look's mint is held, a second reissue begins, then the first is refused: exactly one line for it. M-3c: the call moved behind the generation check turns (c) red.
```
"Two rows" becomes "Three rows".

**E2. Evidence, not blocking. The fifth press shows nothing of its own.** Applies 2 to 4 already applied `id >= 0`. With the same text, "the field keeps its text" and `.filter-active` cannot tell the refused text from the applied one.

OLD:
```
The fifth press is an Apply.
```
NEW:
```
The fifth press is an Apply of another text, `id >= 1`.
```
OLD:
```
the field keeps its text; at least one log line with that code and `filter=set`.
```
NEW:
```
the field keeps `id >= 1` while `.filter-active` still names `id >= 0`; two log lines with that code, class `stream` and `filter=set`, neither holding the text `id >=`.
```

**E3. Evidence, not blocking. Runs that must not count.** The suite's copy rule yields null when it does not find exactly one log, and the existing check then passes.

OLD:
```
or fewer than four connections were made.
```
NEW:
```
or fewer than four connections were made, or one of the four closed or failed before the refusal was read, or this launch's log was not copied. The connections are counted in the page, by the suite's own record of sockets, not by accepts at the server.
```
The step parser and its usage text must take `--e3`, and refuse it with a base build.

**E4. Correctness of the record, not blocking. One table row to add:**
```
| `onCameraChange`, the drain after the prune loop | the queue holds only tiles of the new view | no | no |
```

**W1. Wording, not blocking. Section 4 says the tests are all in the manager's file.** That is untrue. In `candidateArmSession.test.ts`, `a tile key issued in one generation is counted AGAIN when the same key is issued in a later generation` runs the clear, as do the tests of `candidateArmSession.mintWindow.test.ts`. The session-end tests of both files run it through `endSession`.

OLD:
```
**Tests that touch the clear and stay as they are,** all in the manager's file:
```
NEW:
```
**Tests that touch the clear and stay as they are.** In the session's files: every test that reissues or ends the session. In the manager's file: the tests that end the session, and:
```
The two shortened names, whole:
```
clearAll sweeps a tile mid-ticket-mint ("issuing") -- the old ticket's eventual resolve is abandoned, the tile is re-queryable
IE-6: tiles dropped while minting leave no entry: ten cells visited in turn leave one entry, the mint still pending, and clearAll leaves none
```

**W2. Wording, not blocking here. Item 126 ends "Found by reading the code; met in no run."** The form itself says that E3 makes item 126's case, so after E3 that sentence is untrue.

OLD:
```
Items 126 and 127 stay true.
```
NEW:
```
Item 127 stays true. Item 126 stays true but for its last sentence, because E3 makes its case. New words for that sentence go to the advisor and are owed in a later piece, since the file is shared with open pull requests.
```
Proposed for the item. These are the advisor's words to give, not a worker's:
```
Found by reading the code; made in a test that holds the connections open, and met in no ordinary use.
```
Clause check: the first clause is unchanged. The second is E3's design and holds only once E3 has run. The third rests on the records I was given, not on a search of all runs.

**W3. Wording, not blocking. `e2e/README.md`.** Its section on `failed-connection.mjs` names only E1 and E2, and says the connections go to a port the suite opened and closed. E3's port stays open. Section 7 keeps the file out.

OLD:
```
E3 is described in the suite's own header.
```
NEW:
```
E3 is described in the suite's own header; the README's section on this suite, which names only E1 and E2, is owed after pull requests 469 and 477.
```

## Not established
- That any test or mutation behaves as predicted.
- That WebView2 leaves an unanswered connection open for those seconds.
- How the browser orders several handshakes to one address. That is why E3 should count in the page.
- That no suite beyond those named above reads the session log by name.
- That the found case is cured in the app. The form rightly claims this from U-1 and S-1 only.

## Files read
- Whole: the form and its companion inputs (the two rulings, the log reading, the session log's head, the count piece's form, the shared-files list); `tileViewportStreamManager.ts`; `candidateArmSession.mintWindow.test.ts`; `testUtils/unplacedAnswer.ts`; `e2e/failed-connection.mjs`; `e2e/recover.mjs`.
- In part: `candidateArmSession.ts` and its tests; `tileViewportStreamManager.test.ts`; `App.tsx`; `adapterWs.ts`; `FilterPanel.tsx`; `RefusalBlock.tsx`; `engine/src/pool.rs`; `kernel/src/skp.rs`; `e2e/regression.mjs`; `e2e/s5dVerdict.mjs`; `e2e/README.md`; `tauri.conf.json`; KNOWN-LIMITATIONS items 56, 67, 126 and 127; AUTONOMY section 40; the preregistration template's headings; the design message of 2026-12-17; the two contradicted gate reports.
- By search only: docs/09; the walkthrough; the other suites named in answer 6.

The first and last commands were the floor script, exit 0. I changed nothing and wrote no file.

REPORT PATH: state/consults/gates/2026-12-31-a-clear-of-the-map-asks-for-no-tile-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
