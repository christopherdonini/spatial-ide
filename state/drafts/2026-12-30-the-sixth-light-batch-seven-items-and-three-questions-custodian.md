# The sixth light batch: seven items and three questions (custodian)

Draft of the custodian for the advisor, 2026-12-30. It is made after pull request 528 has merged, because items 3 and 4 stand in `KNOWN-LIMITATIONS.md` and read the boxes of that piece. Standing form: `governance/forms/root/LIGHT-LANE-STANDING-FORM.md`.

| Item | Kind | File | What changes | Words |
|---|---|---|---|---|
| 1 | document | `frontends/shell/RESULTS.md`, the timed runs of 2026-12-28, Q4 | what a frame time holds after the view has stopped | ruled, ADV-2026-12-30-25 item 2 |
| 2 | document | `frontends/shell/RESULTS.md`, the G4 parts of three older sections | the same, for the older runs | **question 1** |
| 3 | limitation | `KNOWN-LIMITATIONS.md` | the export's question can stand below the window's edge | ruled, ADV-2026-12-30-35 item 3, with one clause and one sentence open: **question 2** |
| 4 | limitation | `KNOWN-LIMITATIONS.md`, item 76 | a press timed on the end of an open can meet another button | ruled, ADV-2026-12-30-37 item 4; the bullet before it is read again: **question 2** |
| 5 | walkthrough | `frontends/shell/MANUAL-WALKTHROUGH.md`, coverage table, row `CANCELOPEN'` | the row says how row I6 ends otherwise | proposed below |
| 6 | document | `governance/forms/root/LIGHT-LANE-STANDING-FORM.md`, the part on captures | what "filed with the batch" means | proposed below |
| 7 | string of the app | `frontends/shell/src/console/surfaceRegistry.ts` | the Console's row for the command that attaches the data channel | **question 3** |

## Item 5: proposed words

They are the words of the reviewer of the fifth batch (`state/consults/gates/2026-12-30-light-lane-batch-5-gate-reviewer.md`, N1), for the row's last cell.

OLD
```
I6's own "was the window even reachable, over RustDesk" judgment
```
NEW
```
I6's return to the refused panel, with no note (the script's open does not start from one); I6's own "was the window even reachable, over RustDesk" judgment
```

## Item 6: proposed words

ADV-2026-12-27-51 orders one sentence in the words of its item 4, which ADV-2026-12-27-71 item 6 has changed since. A new paragraph after the line that begins "Both captures show the same window size":

```
Filed in the repository, at the batch's base and at its head: every capture taken at 1366 x 768, the close-ups of controls and of keyboard focus among them, the comparison of the boxes, and the tester's page. Pictures with equal bytes are filed once, with a list of the names that share them. Captures at a second window size and enlarged copies stay outside, and a filed list gives each of their names with its hash. A fault seen only at the second size is a finding like any other, and its capture is filed too.
```

## Question 1: the older sections of the results file

ADV-2026-12-28-12 item 3 wants the sentence there once someone has seen in the code that the stamps are the same. **They are:** `frameTimeStatsMs` in `frontends/shell/e2e/residency-harness.mjs` takes the differences of `frameTimestamps`, and `frontends/shell/e2e/unplaced-rows-timing.mjs` reads the same field of the same instrument.

**But the ruled NEW may be untrue of those builds.** It says that a batch with no new row asks for no drawing. That rule is the function `shouldScheduleTileRender`, which entered the shell on 2026-08-31 (26c5aa50e). The sections are "Baseline arm, 2026-08-31", "Dual-arm campaign, 2026-08-31/09-01" and the re-measure of 2026-09-01, whose own title calls it the paint fix. I have not read which build each of them measured.

I propose one sentence for all three that does not depend on that rule:

```
A frame time here is the time from one drawing of the map to the next within a step, so a wait for data that was still arriving can be inside it.
```

Do you take it, or do you want the builds read first?

## Question 2: words that only a reader of the boxes can give

In the light lane only a revert may follow the reviewed head, so the reviewer's own words must be there before the gate. Two places need them:

- **Item 3.** The ruled bullet says "no line of the question was inside the window after the press" for 200 px and for 260 px. The tester's table has 0 px at 200, but 63 px at the base and 47 at the head of 528 at 260, all of it text and no button. And the sentence on how the buttons are reached is the reviewer's to write.
- **Item 4.** The bullet before the new one says that in no measured case did a Discard come to stand under the pointer, "the nearest standing 3.5 px away". Pull request 528 moves the list, so the figure may no longer hold.

I propose that the reviewer who read 528 writes these three places first, from the filed boxes, in one short read; I commit them as given; and the batch's gate, by another reviewer, checks them like every other clause. Is that right?

## Question 3: the Console's row

The row says today:

```
attaches this client to the local data-plane WebSocket endpoint and session token, once per process at startup; never re-requested per viewport query.
```

`dataPlaneAttach` in `frontends/shell/src/streaming/dataPlaneClient.ts` asks at the page's first stream, keeps the answer for the page, and asks again at the next stream if the attempt was rejected. I propose:

```
gives this page the address and the session token of the local data channel; asked once per page, at its first stream, and again at a later stream only if that attempt failed.
```

No test and no script holds the old text; the search over the shell, the kernel and the suites found it in the registry alone. The words are yours.

## What stays out of this batch

- The rows L5 and L6 of the walkthrough, the README's missing entries, and the mark on the six kept messages: each needs a reading of its own first.
- One comment in `App.tsx` that waits for pull requests 469 and 477.

## The open pull requests

469 and 477 change the results file, the limitations list, the walkthrough and the suites' README; 493 changes the limitations list. None changes the registry or the standing form. Each shared file is read by section or by item before the batch is declared, and the batch's text says what was found.
