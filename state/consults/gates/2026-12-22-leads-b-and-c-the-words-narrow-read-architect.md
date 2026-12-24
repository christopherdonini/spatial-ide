VERDICT: PASS WITH NOTES — leads B and C at 3eb59a7d1, architect's narrow read of the words: note equal to the fence yes; the corrected sentence 3 of 3 clauses true, the fault of the build gate gone; the two probe clauses true; code lines changed 0; findings of the build gate still open 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/a-tile-that-loses-rows-reads-incomplete @ 3eb59a7d19ba4d9c9f90fbe789a030ea5c6176c2, that one commit against its parent bed07fd1f286ae8adca07930bd3ce436e4f50d53.

**Correctness: none. Evidence: none. Documentation: none in the commit.** This verdict replaces the FAIL of my build gate. The notes are two limits of one clause (part 2), one older comment (part 4) and one thing to check at the merge (part 5). None asks for another commit.

I read only and ran nothing. That the checkout is at this commit, and every statement about bytes or hashes, rests on the custodian and on the reviewer's script.

## 1. The note against the fence

**Equal, by reading.** I compared the heading, the italic line and the seven paragraphs of note-at-head.md with the fence in ruling-44.md. I found no difference in words, punctuation or emphasis marks.

- **At the start:** one line feed stands before the heading, as the custodian says.
- **At the end:** the ADR file closes with one line feed after the last sentence, by my search. The fence has none, as ADV-2026-12-22-44 item 2 says. The reviewer names this line feed; the brief's description leaves it out. It is an ordinary file ending.

**Head against parent: exactly one difference.** It is the second sentence of "What is left". commit.diff agrees: one line removed and one added in the ADR, and nothing above the note touched. A search of the head's ADR finds the old sentence nowhere.

## 2. The corrected sentence

The wording is the advisor's, under the delegation, not the human's. "Suppressor" is explained under Protection in the same note, and "the superseded tile" is the tile whose row it gave up.

| Clause (paraphrase) | Result | What makes it so |
|---|---|---|
| A suppressor in the new view and outside the last one is not protected | true | `WorkingCanvas.clearTile` passes `currentViewportTileKeysRef`. `handleViewportChange` runs `manager.onCameraChange`, with its prune, before `applyTileViewportContext` replaces that ref. During the prune it therefore still holds the last plan's view. |
| It is let go whole with the superseded tile | true | `TileResidentSet.evictTile`: an unprotected tile in `suppressorsOf` joins `cascadeTiles` and is evicted in the same call. Its entry, rows and totals all go. |
| It is a candidate in the same plan | true | In `onCameraChange` the prune comes before the loop over `covering`. The tile is not in `tileState`, because the last prune kept only tiles of the last view. `isTileComplete` is now false for it, so it goes into `newCandidates`. |

**The fault I named is gone.** The old sentence said that any tile sharing a row with the superseded tile is let go whole. A tile that shares the row and owns it stays, because `evictTile` lets go only the suppressors of rows the superseded tile owned. The new sentence speaks of a suppressor only.

**Two limits of the third clause.** Neither blocks, and neither makes a status sentence untrue.

1. **A view above the enumeration bound.** Only tiles the plan enumerates can be candidates.
   - Above `MAX_COVERING_TILES`, a suppressor in view but outside the centred window is let go and is not a candidate in that plan.
   - The reviewer names this too, but gives too narrow a way to reach it. A pan inside a view already above the bound reaches it as well; the camera change need not cross the bound.
   - It still needs three things at once: a very far zoom, a neighbour that is still streaming, and view edges that pass between the two tiles.
   - `lastCoveringTruncated` then keeps `isFillComplete` false, so the view never reads complete. ADR-028's notes of 2026-09-09 and 2026-09-13 already state that the enumerated window decides what is planned.
2. **The first look.** `INITIAL_TILE_KEY` is not a grid tile, so it is never a candidate.
   - After a filter reissue on an existing frame, a grid tile can deliver first, and the first look can then be a suppressor.
   - If it is let go, the grid tiles of the view bring its rows back. Any that are not complete are themselves candidates.
   - I did not establish that the whole scene can be reached. No test covers it, as my build gate said.

By item 2 of the human's direction of 2026-10-11, such cases are named and recorded. ADR text has no source comment, so the piece's closing record is the place. The head need not change.

## 3. The two clauses I could not say

| Clause (paraphrase) | Result | Place in probe-report.md |
|---|---|---|
| Cases B1g and C1 showed the complete sentence over a view with a delivered row missing | true | Part two, the run lines under **C1** and **B1g** |
| It ran the real session and resident set in one process, with the kernel's boundary replaced and the vertex cap lowered; not a run of the app | true | Part two, the "Interface" bullet, "Setup common to all cases", and "What the probe does not show" |

**On the first clause**
- **C1:** the status line shows the complete sentence with rows 2 and 3 missing. Both had been delivered, and both boxes meet the shown view.
- **B1g:** the same sentence with row 2 missing. Its box meets the shown view.
- **The note's two causes match these cases.** In B1g the tile's clean end clears the partial mark. In C1 the camera change that cancels A also removes T.
- **B1g is the right case to cite.** Part one's B1 had a missing row that did not lie in the view, and B1g closes that caveat.

**On the second clause**
- The report names the real `startCandidateArmSession` and `TileResidentSet`, one jsdom process and a cap of 15 vertices. It says "It is not the app."
- The probe also replaced deck's `Deck`, the data plane client, the session log and the residency instrument. The note does not list these. That is a shortening and not an untruth, because the note claims no drawing and no app run.

## 4. No code line changed

I read commit.diff whole: five files, 11 insertions and 8 deletions, equal to numstat.txt. In the four source files every changed line is a comment. No string, test name or statement is touched.

| File | Only comments | Each new comment against the code |
|---|---|---|
| `canvas/WorkingCanvas.tsx` | yes | True. The latch in `applyTileViewportContext` reads `isTileCutShort`, and `handleViewportChange` sets the over-budget flag from it at every plan. |
| `canvas/tileResidentSet.ts`, `TileEntry.partial` | yes | True. `isTilePartial` reads the mark, then `lostIds`. The mark is set in `markTileResidentEmpty` and `markTilePartial` only, and no caller of either does so for a lost row. |
| `canvas/tileResidentSet.ts`, `evictTile` | yes | True. The protected branch adds the id to `lostIds` and does not touch `cascadeTiles`. |
| `residency/candidateArmSession.ts`, `standingWithinBudgetComplete` | yes | True. The flag is set true with the complete and the "not loaded" sentences only. |
| `residency/candidateArmSession.ts`, `emitResidencyStatus` | yes | True. There are two assignments to true, one above and one below. `settledState` gives neither reading without `hasPlanned`, and `relinquishFill` resets that. |
| `residency/candidateArmSession.lostRows.test.tsx`, `runC1` | yes | True. A sends 2 and 5, T sends 2 and 3, the view moves to S, and all three callers go on from there. |

**An older comment, not in this commit.** I agree with the reviewer that the rest of the `applyTileViewportContext` sentence leaves out a tile completed in place by `markTileComplete`. The base has the same words. A later comment change can take it.

## 5. My build gate's findings

| Finding | State |
|---|---|
| 1. The note's sentence | closed by this commit |
| 2. The comment in `evictTile` | closed, in the reviewer's words, which are true |
| 3. The comment in `emitResidencyStatus` | closed, in the reviewer's words, which are true |
| 4. The comment on `applyTileViewportContext` | closed, in my words |
| 5. The overrun of the test file, class 8 | named in the form's closing amendment |
| 6. The form's §2.5, fourth bullet | named in the form's closing amendment |
| 7. Row L5 of the walkthrough | named in the form's closing amendment; its plan node is on main |

**Findings 5 to 7 rest on the reviewer's narrow read, topic 4, and not on my own reading.** The reviewer read the custodian's draft of the amendment, not the filed text. At the merge check, confirm that the filed Amendment 2 still carries all three. By the filing note, the reviewer's two corrections to that draft were taken in, among them the list of cases no new test covers.

## 6. Posture, for this one commit

(a) docs/09: changes nothing
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing
(c) What the page may call, its commands or `capabilities/`: changes nothing

No new ADR is needed. This commit crosses no module seam.

## Files read

**In D:/wt-data/bc-words-1222/a/, whole:** ruling-44.md, ruling-46.md, gate-architect.md, narrow-read-reviewer.md, note-at-head.md, note-at-parent.md, commit.diff, numstat.txt, probe-report.md.

**In D:/wt/bc-repair-1222/**
- `frontends/shell/src/canvas/tileResidentSet.ts`: whole.
- `frontends/shell/src/streaming/tileViewportStreamManager.ts`: whole.
- `frontends/shell/src/residency/candidateArmSession.ts`: in part (`lastEmittedRelinquishedUntiled` to the manager's construction; `cancelUntiledStream` to `relinquishFill`), and by search.
- `frontends/shell/src/canvas/WorkingCanvas.tsx`: in part (the tile methods of the handle's interface, the pure functions after it, `pushTileBatch` to `applyTileViewportContext`), and by search.
- `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx`: from `makeScene` to the end.
- `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`: from within Amendment 3 to the end.
- By search only: `residency/residencyStatus.ts`, `canvas/tileGrid.ts`, `canvas/tileGridConstants.ts`, and the shell's sources for the writers of the mark. One of those searches returned a line of `command/CommandBar.tsx`.
- `.git`, the worktree's one-line pointer file.

## Not read

- The form and its Amendment 2, the reviewer's build gate, the pull request's body and its checks.
- The rest of the branch's diff, any run's log, and the probe's filed run lines.
- ADR-019, ADR-020 and docs/09. The posture lines rest on the commit being comments and one ADR sentence.

## Departures

- Two reads were longer than the tool shows at once, probe-report.md and the stream manager. I read the rest of each in a second part.
- The worktree's `.git` pointer file was not on the list. It holds one path and nothing else.

REPORT PATH: state/consults/gates/2026-12-22-leads-b-and-c-the-words-narrow-read-architect.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's narrow read ordered by ADV-2026-12-22-46 item 2, as it arrived, its lines without the two-space indent the message frame adds (11015 bytes, sha256 c017d5d349cf6262f98a29190e0b7a3d578b85e5f06c873d2559a4790b9057d0). The custodian read the filed Amendment 2 of the piece's form: it carries the architect's findings 5, 6 and 7. The two limits of part 2 are named in Amendment 3 of that form.*
