THE EMPTY MAP, the entry (parts one and two): done, all checks exit 0. Model: Sonnet 5.6 (claude-sonnet-5-6). One context summary, no override.

HEAD 7593fcc07e03fa0e1bab2a40ed28c79609f18630 in D:/wt/nf2-build-0101, tree clean, nothing pushed, nothing of mine running.
Commits on 2367274f5: 43065588f the two tests; 0b69ccf4b code comments; c3b74520e KNOWN-LIMITATIONS.md; 7593fcc07 ADR-028.

TESTS (refused change's describe of candidateArmSession.refusal.test.ts; 37/37 at head, 36/37 under each change; each change run alone, source restored)
- a_replaced_ask_for_the_look_takes_nothing_away. O1: `if (outcome.kind !== "issued") return;` removed from askRefusedLookAgain. First failure: `expect(p.text()).toBe(W2)`, got null (line 918).
  Also tried: issueUntiledQuery's mint-time generation check block removed. Red at `expect(cancelMock.mock.calls).toEqual([["sh_old"]])`, got [] (line 917).
- a_look_refused_after_the_end_says_nothing, two cases. O2, the condition in endRefusedLook: without `&& !sessionEnded` only "the session ended" is red; without `&& !stopped` only "the session stopped". Both at `expect(failedLooks(p)).toEqual([])`, got one event (line 936).

CODE COMMENTS: the reviewer's three pairs, each OLD 1 before and 0 after, each NEW 1 after; the architect's sentence once, at the end of endRefusedLook's comment.

TEXTS (first 16 hex of SHA-256 of the line or lines with LF, before -> after)
- 126 heading and body: 0f60cc98aebb97d6 -> 4d0f79a8e0821c9f; equal to T1
- 101 body: fb5d3f4e8ed2bb94 -> 49d95cf8c2ed0480; T2 NEW once
- 113 second paragraph: a58ba0a9f3bbc67d -> 01ca3c54a31a6ab1; T4 at its end after one space
- ADR-028 whole file: 24c2c4a3f47fde3e -> a3f4fb2754d3fb96; it equals the old file, one empty line, T3
- comments: 126 026f70e7871b84e4 -> 9865a26efe7131b5; 113 8894f43278a7e81e -> a4d2e3803ebc6a11; 68 f7ea2eb4d8927c05 -> 2ff2509d0cbcea22

NEW SOURCE COMMENTS, for the reviewer

126, whole:
<!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-27-15 and, for the text as it stands, in ADV-2027-01-01-25 as ADV-2027-01-01-29 changes it; the number is that of v0.2.0's list. The sentence on what the Filter section can still name is the reviewer's, ruled in ADV-2026-12-31-74, item 5. Where the code does this, by symbol, in frontends/shell/src/residency/candidateArmSession.ts unless another file is named: reissueUnrestricted empties the map and stops what still runs, the first load by cancelUntiledStream (a ticket that is still being made is cancelled by issueUntiledQuery when it arrives), the tiles by manager.clearAll and the request for the unplaced rows by cancelUnplacedRows; onBatch in issueUntiledQuery drops the rows of a replaced load, and its end sets no tile grid; acquire in engine/src/pool.rs refuses and does not queue; applyFilter in frontends/shell/src/App.tsx sends the second request, for the filter before, and writes its refusal to the session log; endRefusedLook marks a current look refused for want of a connection while no plan stands (refusedLookStanding) and has the status bar say so; handleViewportChange asks again at the next settled pan or zoom, by a plan where there is a tile frame and a usable box column, and by askRefusedLookAgain where there is not. The tests are frontends/shell/src/residency/candidateArmSession.refusal.test.ts. The runs in the app's window on Windows, with both requests refused on a filled map and on one that had drawn nothing, and with twenty changes and none refused, are in state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-runs-tester-report.md. The two cases the item names after a change of the view were read in the code and not run in the app. -->

113, the changed part:
A further sentence, "The map couldn’t load data for this view. Pan or zoom to try again.", shows after an Apply or a Clear when no row arrived and the map had loaded before, and it also stands after a load of the map was refused for want of a connection while no plan stood: after an Apply or a Clear refused twice, or a Colour by, a Recover or the first load of an open refused once, also on a map that never loaded; its advice does make a new request. The two sentences at the end of the second paragraph, from "When a first load is refused", are the reviewer's, ruled in ADV-2027-01-01-29; they were read in the code and not run.

68, the changed part:
Not covered (AUTONOMY §31 (c)), timing inside one request round trip: between a reissue and its mint the session holds no look, so the scan reads as idle and Cancel is not offered, unless a move has planned tiles in that time; a Cancel pressed then stops those tiles and not the new look, which has no handle yet. If that reissue is an Apply which the kernel then refuses, the request that applyFilter in frontends/shell/src/App.tsx sends to bring the last view back is a new look, so filling starts again although Cancel was pressed.

CHECKS
- npx tsc --noEmit: exit 0
- vitest, one at a time, each exit 0: refusal 37, mintWindow 16, candidateArmSession 98, residencyStatus 59, App.viewShown 6
- comments stripped, 2367274f5 against head: candidateArmSession.ts and residencyStatus.ts the same, the only product files changed
- npm run verify:adr-index: exit 0 (36 ADRs)
- verify-cites --files, KNOWN-LIMITATIONS.md and ADR-028: exit 0, 0. verify-quotes on each: exit 0, 0 (each lists 4 unmatched baseline entries of other files)

LINES against main 8ec5557f6 (added plus removed): 612 of 780, 12 files.
KNOWN-LIMITATIONS.md 14; ADR-028 2; e2e/README.md 4; failed-connection.mjs 128; App.viewShown.test 14; mintWindow.test 14; refusal.test 295 (of 350); candidateArmSession.test 10; candidateArmSession.ts 93; residencyStatus.test 18; residencyStatus.ts 16; tileViewportStreamManager.ts 4.

OTHERWISE THAN ORDERED
- O1: the order calls it the generation check after the ask; the reviewer's O1 is the "issued" check. I used the reviewer's and ran the mint-time one too.
- 68: the architect's sentence ends with a period, so the kept clause "and if that reissue is an Apply" now opens "If that reissue".
- Each commit message has the Claude-Session line before the trailer, and -s puts Signed-off-by after it, so the trailer is not the last line.
- The cite and quote checks ran once in the background, then again in the foreground (seconds) to record each exit code; I did not open the task's saved output.

REPORT PATH: state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-entry-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
