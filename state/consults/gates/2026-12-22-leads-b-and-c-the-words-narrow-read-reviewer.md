VERDICT: PASS WITH NOTES — leads B and C, narrow read of the words: files 5 of 5; code lines changed 0; note equal to the fence yes; clauses of the changed text true 3 of 3; comments true 6 of 6; findings of the gates still open 1; checks green 6, still running 6, red 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/a-tile-that-loses-rows-reads-incomplete @ 3eb59a7d19ba4d9c9f90fbe789a030ea5c6176c2`, that one commit against its parent bed07fd1f286ae8adca07930bd3ce436e4f50d53.

**Correctness:** none. **Evidence:** none. **Documentation:** two points, both in closing-draft.md and none in the commit (topic 4). Fix them before the merge. No re-gate is needed. The architect's finding 1 is closed.

## 1. The commit

- **Files:** five and no others: ADR-028, `WorkingCanvas.tsx`, `tileResidentSet.ts`, `candidateArmSession.ts` and `candidateArmSession.lostRows.test.tsx`. Eleven insertions, eight deletions.
- **Comments only:** my script parsed the four source files at the parent and at the head with the repository's own TypeScript and compared every token outside comments. String literals and test names count as tokens. The lists are equal in all four files.
- **Nothing else moved:** the parent's text with the six replacements of pairs.json applied equals the head byte for byte in all four files. No string, test or code line changed.
- **Whitespace:** `git diff --check` exits 0. The checkout was clean at the end, with HEAD unchanged.

## 2. The note

**Bytes, by script**
- The fence in ruling.md is 3421 bytes, sha256 47d26c835058a19267d262abaadf9fc9f8a96f0399e0a35f1094cad2d86ed342, as the ruling says.
- The head holds it once, followed by one line feed and nothing more.
- All 48481 bytes of the base begin the head unchanged. One line feed stands between them and the note.
- Against the parent, exactly one sentence differs: the second of "What is left".

**The changed sentence, clause by clause** (the advisor's wording under the delegation, not the human's)

| Clause (paraphrase) | Word | By |
|---|---|---|
| A suppressor in the new view and outside the last one is not protected | true | `clearTile` passes `currentViewportTileKeysRef`. It still holds the last plan's view, because `handleViewportChange` runs `manager.onCameraChange` before `applyTileViewportContext` replaces it. |
| It is let go whole with the superseded tile | true | `evictTile`: an unprotected suppressor joins `cascadeTiles` and is evicted in the same call. A tile that only shares a row and owns it is not touched, which was the old sentence's fault. |
| It is a candidate in the same plan | true | The prune loop of `onCameraChange` runs before its loop over the cover. The tile is then neither tracked nor complete, so it goes into `newCandidates`. |

**One limit of the third clause, named and not blocking.** The candidate loop runs over the enumerated cover, which `MAX_COVERING_TILES` bounds at 65,536 cells. In a view larger than that, a suppressor in view but outside the enumerated window is not a candidate in that plan.
- To reach it, one camera change must both go past that bound and put the streaming neighbour out of view.
- The plan is then marked truncated, so the view does not read complete.
- The old sentence had the same clause. I propose no new words.

## 3. The six comments

Each new text stands once at the head, byte for byte, and each old text is gone. None is the human's wording.

| Comment | Word | Against the code |
|---|---|---|
| `evictTile`, above `const evicted` | true | The protected branch adds the id to `lostIds` and does not touch `cascadeTiles`. |
| `TileEntry.partial`, the end | true | `isTilePartial` reads the mark and `lostIds`. Nothing sets the mark for a lost row. |
| `emitResidencyStatus`, the structural invariant | true | There are two assignments to `true`, one above and one below, as it says. `settledState` gives neither state without `hasPlanned`, and `relinquishFill` resets that. |
| `standingWithinBudgetComplete`, the end | true | See below. |
| `applyTileViewportContext`, the interface comment | true | The latch reads `isTileCutShort`, and `handleViewportChange` sets the over-budget flag from it at every plan. |
| `runC1` | true | Two deliveries, one move to S, then the return. All three callers go on from there. |

**For the fourth comment** I followed every other send of a status in the session. Each one happens with the flag already false, or resets it. At a session end no status is sent, so flag and sentence stay together.

**Beside the fifth comment, older words not in this commit.** The rest of that sentence says the state clears only once every covering tile is "evicted-and-refetched-whole or was never trimmed to" begin with (quoted from `WorkingCanvas.tsx`). It leaves out the tile completed in place by `markTileComplete`. The base has the same words, and neither gate raised them. I do not ask for another commit; it can go to a later comment change.

## 4. What the gates asked for

| Finding | State |
|---|---|
| Architect 1 (the note's sentence) | closed by this commit |
| Architect 2, reviewer D1 (`evictTile`) | closed, in the reviewer's words |
| Architect 3, reviewer D2 (the flag, two comments) | closed, in the reviewer's words |
| Architect 4 (`applyTileViewportContext`) | closed, in the architect's words |
| Reviewer D3 (`TileEntry.partial`), D4 (`runC1`) | closed |
| Architect 5, reviewer D5 (class 8) | named in the draft, with the right new total |
| Architect 6 (§2.5, fourth bullet) | named |
| Architect 7, reviewer N2 (row L5) | named, and the plan node exists on main |
| Reviewer N3 (a failed stream) | not in the draft; the form's §2.5 and the note both name it |
| **Reviewer N1 (the latch with a truly cut-short tile)** | **neither closed nor named** |

The architect's section 7 also lists two uncovered cases that it says the form does not name. They are not numbered findings, so I do not count them, but the draft does not name them either.

**Documentation 1, words for the closing draft, one new bullet:**
> **Not covered by a new test.** The over-budget latch in `applyTileViewportContext` with a tile that is truly cut short; a suppressor in the new view and outside the last one; and the first look as owner or suppressor of a lost row at a supersede. Both build gates name these and neither blocks on them.

If you use these words, change the last sentence to "The build gates name these": N1 is the reviewer's, the other two are the architect's.

**Documentation 2, the one untrue sentence of closing-draft.md.** The first bullet says the note takes the place of the fence that §0.1 and Amendment 1 name. They name two different fences: §0.1 the one of 3420 bytes, Amendment 1 the one of 3414. The next sentence, that one sentence differs, is true only against Amendment 1's. Replace both with:
> It takes the place of the fence Amendment 1 names, which had taken the place of the one §0.1 names. Against Amendment 1's fence one sentence differs, the second of its paragraph "What is left", after the architect's build gate.

Check of these words: Amendment 1 says it corrects §0.1's size and hash. My script found one differing sentence between the parent's note, which is Amendment 1's fence, and the head.

**The rest of the draft is true by what I read:**
- Sizes: 613 against 520 is over by 93. The five files are 731 against 744, by `git diff --numstat` against the base.
- Six comments in four files.
- R1 to R5, the eight mutations and the gate's repeats, by the filed worker report and the reviewer's gate.
- The three suites and K7, by the tester's report.
- Both verdicts, and the node for row L5.

**Two things to mind when it is filed**
- The reviewer's build gate that the draft cites is not on origin/main as this checkout has it (5527c7124). It must land with or before the amendment.
- `<NVERDICT>` is PASS WITH NOTES. `<NARROW>` is this report. `<R44>`, `<CI>` and `<CITIME>` stay yours.

## 5. The checks

Read once, shortly before 21:49 UTC on 2026-12-22. The head read is 3eb59a7d19ba4d9c9f90fbe789a030ea5c6176c2. Twelve entries, six names listed twice or once each as shown.

- **Green, 6 entries:** every commit is signed off; no profile path in the range; ported-notices (twice); cfg boundary (PORTABILITY R2) (twice).
- **Still running, 6 entries:** test, verify:plan, queue/site drift (twice); typecheck, build, vitest, cargo test (twice); tauri build, NSIS (twice).
- **Red:** none.

This verdict does not cover the six that were still running.

## 6. Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, its commands or `capabilities/`: changes nothing.

## Files read

- **In r/:** ruling.md, pairs.json, worker.md and closing-draft.md whole. gate-architect.md whole. gate-reviewer.md: check 1, the start of check 2, checks 4 to 9 and the findings.
- **At the head, in part:** `tileResidentSet.ts`, `WorkingCanvas.tsx`, `candidateArmSession.ts`, `candidateArmSession.lostRows.test.tsx`, `tileViewportStreamManager.ts`, `residencyStatus.ts`, `tileGridConstants.ts`, `App.tsx`, and rows L5 and L6 of `MANUAL-WALKTHROUGH.md`.
- **On origin/main, by git from the checkout:** the form's §0.1, §2.4 to §2.10 and §5 to §10; the tester's report in part; the worker's build report by search and its last steps; two entries of PLAN.yaml.

## Not read

- The rest of the branch's diff; the reviewer's model and its scripts in the build gate; any run's log.
- The body of the pull request. The architect's gate asks that it list the comment words applied without a re-gate. I did not check that it does.
- I built, tested and started nothing.

## Departures

- Several of my prints were longer than the 200 lines allowed. None was cut by the tool, and no saved copy was opened.
- I wrote one script, D:/wt-data/bc-words-1222/r/w/check.mjs, and nothing else.

REPORT PATH: state/consults/gates/2026-12-22-leads-b-and-c-the-words-narrow-read-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's narrow read of the one commit of words, ordered by ADV-2026-12-22-44 item 4, as it arrived, its lines without the two-space indent the message frame adds (10069 bytes, sha256 c8947831526dfb7fbf72fa7d372b01de2830514cc4bc36c7cd5abd6df7fc8e66). Both notes are on the custodian's draft of the closing amendment and are taken into it. The six checks that still ran when it was read were green when the custodian read them at 2026-12-22T21:50:58Z.*
