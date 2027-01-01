BUILT 2643d54918f76d8e7596a71793ae3f6bd86e391b (test) and 7bb77434b8f9581e9df194b281a5c01755fb0712 (words). Head 7bb77434b, tree clean. Against main at 17d7f2abe: 11 files, +554 -11, 565 lines. Not pushed.
REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-a-test-and-the-ruled-words-worker-report.md

THE TEST (viewShown test file, +20 lines)
Title "move, C14: a view whose first tile is whole and a later one is not takes the line away at once, and it is complete again at rest", under one comment line naming the mutation.
Set-up: after a settled open, the fitted view is shifted east by half its width. Before the move it asserts that the first tile of the new view's list is whole, that a later one is not, and that the view has a tile outside the last plan.
At the head it is green. With "only the first tile of the view is asked" in isBoxWhole (cover.keys.every becomes cover.keys.slice(0, 1).every), alone, the four files give 1 failed, 107 passed of 108, the failure C14's: "AssertionError: the line goes before the wait ends: expected 'Showing all features in view. 2 featu…' to be '(the status line shows nothing)'". The product file was put back by git restore and its diff was empty (logs/mutation.log, mutation-diff.log).

THE PAIRS (script, logs/words.log, exit 0): each of the five OLD was once in its file before and is absent after, each NEW once after.
- Comment at completeSentenceStands: the architect's two N1 pairs.
- Row AT1: the reviewer's first pair, then the architect's second and third of N2.

THE ADR: one blank line and "The words of the consequences above are ruled in ADV-2027-01-01-66." appended with the Edit tool; no check refused it. By script, the file equals the old blob and those bytes: old 88711 bytes, added 69, new 88780, sha256 2cabac83dc0761a6f4849d3542b560e5b5140a76abfe9f404c51a5b67f660179 (logs/prove-adr.log).

CHECKS at 7bb77434b, each exit code in its log under D:/wt-data/cs2-0101/words75/logs
- npx tsc --noEmit 0.
- vitest on the four files 0: 4 files, 108 passed.
- npm run verify:adr-index 0 (36 ADRs).
- verify-cites --files MANUAL-WALKTHROUGH.md 0 (1 loose advisory, not gated); the ADR file 0.
The whole suite is CI's. No hold, no app, no build, no cargo.

SIZE by share (against 680 lines and 13 files)
Product code 22 of 45; comments 18 and 1 blank, of 40; unit tests 312 of 330; suite and its README line 194 of 235; documents 18 of 30. 11 files, 565 lines.

WHERE I LEFT THE PAGE, OR WHAT DIFFERS
- The wrap: the first pair itself lengthens the comment's first line, so wrapping the added sentence alone would not do. I also moved "`true` while no complete sentence stands: ask" to the second line, by line breaks alone. The comment's lines are now 222, 113 and 178 characters; the longest before was 255.
- Both messages carry a Claude-Session line, and git commit -s puts the sign-off after the Co-Authored-By line.
- Not shown: row AT1 as now worded was not tried in the app.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
