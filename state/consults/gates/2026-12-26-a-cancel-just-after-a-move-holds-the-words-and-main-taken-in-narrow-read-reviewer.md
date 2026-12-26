VERDICT: PASS WITH NOTES — a Cancel inside the wait, the words and main taken in, narrow read at fa1ab5099, reviewer: words as ruled 3 of 3; clauses signed: item 64 2 of 2, item 68 3 of 3, the note 23 of 24; code or test lines changed after c7ad69ef7 0; the piece's change the same yes; meeting places agree 4 of 4; words' lines 8 of 14; still open 6; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: `cut/a-cancel-inside-the-wait @ fa1ab50993c1023deb4bc7f7f848fdcccecc6554`

"Session" is `frontends/shell/src/residency/candidateArmSession.ts`; "manager" is `frontends/shell/src/streaming/tileViewportStreamManager.ts`. I read and compared; I built nothing and ran no test. What tests and app runs showed is taken from the filed gate reports.

## What blocks
Nothing. One clause of the ADR-028 note is too wide (row 18 below). It goes to the advisor before the merge request.

- **Why it does not block:** it speaks of the manager's own queue. In both cases where it fails, what a user can see is as the note says: those tiles are not asked for, and the line names the render budget.
- **Whose words:** the architect's under the advisor's ruling, not the human's. An ADR note is a red-line text, so no worker applies my words unasked.

## 1. The words: as ruled
`n-01-words.mjs`, rc=0, every line OK.

| Text | Result |
|---|---|
| Item 64 | 206 bytes, sha256 f3f6962d…a3cf8, as ruled; once in W and H, under item 64; the old text once in G, gone in W |
| Item 68 | the ruling's new text, by bytes, once in W and H, under item 68; the old text once in G, gone in W (the ruling gives no hash) |
| The note | 2910 bytes, sha256 d08fc629…06b87, as ruled; its heading as ruled; it is the end of the file |

- The last heading before the note is the one of 2026-12-25 on the cause of a failed load. ADR-028 in W begins with all of G.
- `KNOWN-LIMITATIONS.md` in W is G with the two replacements and nothing else. W changes only these two files.

## 2. The clauses, signed at H

**Item 64, source comment**

| Clause | Word | What shows it |
|---|---|---|
| a waiting view is dropped with its wait | true | `cancelViewportDebounce`, first statement of `relinquishFill`; H1, H2, P8 |
| a move after the press, with no tile frame, is not planned if its wait ends before the look does | true | `onCameraChange` answers "no-frame"; at the look's end `!relinquishClearPending` is false |

**Item 68, source comment**

| Clause | Word | What shows it |
|---|---|---|
| "that reissue is an Apply which the kernel then refuses" | true | It points to "a Cancel between a reissue and its mint", the reissue inside whose round trip the press falls. The comment uses the word so throughout: a run of `reissueUnrestricted`, begun before its mint. There is no nearer one |
| the request `applyFilter` sends to bring the last view back is a new look | true | its `catch` calls `requestViewport` with the last box and the active filter; that reaches `reissueUnrestricted`, then `issueUntiledQuery` |
| so filling starts again although Cancel was pressed | true | `reissueUnrestricted` sets `relinquishClearPending` false, so the new look's clean end plans |

- It holds with or without a frame. It stands under the comment's words on timing inside one request round trip, which is right.
- A refused card change takes the same way (`changeClauses`). The clause does not deny it; no change is needed.

**The note of ADR-028**

| # | Clause (paraphrase) | Word | What shows it |
|---|---|---|---|
| 1 | the note of 2026-12-23 left this case | true | its part on what is left |
| 2 | that plan was not stopped; with a frame, filling started again | true | R1; tests red on the base |
| 3 | the piece is the answer | true | the node is in the plan |
| 4 | a Cancel drops a waiting move or fitted view | true | H1, H2, P8 |
| 5 | a later fit starts no plan unless a later view was planned or waits | true | the two terms at the fit; `relinquishFill` leaves both false |
| 6 | the stopped sentence stands until a later plan, a new first look or the session's end | true | `nextResidencyStatus`; `standingWithinBudgetComplete` is false after a press. Left out by ruling, item 7: a new look inside the round trip that fails before any row |
| 7 | Amendment 2 (a) says future planning is unaffected | true | its text |
| 8 | views reported and looks asked for after the press are planned as before | true | `onViewportChanged` and `handleViewportChange` unchanged; H3 |
| 9 | what is dropped is the plan of a view that was waiting | true | as 4 |
| 10 | it does not say such a plan fills its view | true | row 16 |
| 11 | what does not change | true | one line of code in the whole piece |
| 12 | a first look that still runs plans nothing at its end, as before | true | the end needs `!hasPlanned` and `!relinquishClearPending`; one is false, also after a later plan |
| 13 | a later move with no frame | true | as item 64 |
| 14 | a move after the look has ended is planned, if the look left a frame | true | `establishFrameFromExtent` returns on a null extent |
| 15 | a map still moving reports further views; the last is planned as a later move is | true | `reportViewport`; the last box wins in `debounced` |
| 16 | a stopped tile with rows sets the over-budget latch at a later plan over it | true, in this file's sense; see below | `markTilePartial`, `isTileCutShort`, `anyPartialInView`, `setOverBudget` |
| 17 | at most as many tiles as may load at once are asked for | true | `MAX_IN_FLIGHT_TILE_STREAMS`; the run shows 3 |
| 18 | "any others stay queued and are not asked for while the latch stands" | **untrue as wide: "stay queued"**; the rest true | below |
| 19 | the line gives the render budget as the reason, also within it | true | `emitResidencyStatus`; the run and its control |
| 20 | stood before; not repaired | true | the diff |
| 21 | the run shows the outcome; the cause is read; the node holds it | true | the report: 3 requests, about 120 queued; the plan's node |
| 22 | a view already whole | true | order 22; `emitResidencyRelinquished` |
| 23 | the consequences | true | nothing on the wire; no figure; Amendment 3, consequence 5 reads so |
| 24 | the reopen condition | true | no order I found at H meets it; a refused Apply's recovery is a new look |

**Row 18.** Two ordinary states leave tiles that are not queued:
- **More new tiles than the queue holds** (512, plus the free slots), as after a wide zoom out: `onCameraChange` drops the farthest.
- **The latch already stood and the map is at least nine tenths full** (`hasHeadroom` false): the plan passes over every new tile and queues none.

I signed this clause at the build gate; that was too generous. Old and new words:

```
any others stay queued and are not asked for while the latch stands
```
```
any others are not asked for while the latch stands
```

Clause check:
- a queued tile waits, because `drainQueueIfRoom` returns under the flag;
- a dropped or passed-over tile has no request, because only a later plan asks for it.

The note is then 2894 bytes, sha256 6f1c5772fc0567fe3766034988a1456b7da072ba39a8de2f9a3814e298b164af. The line count stays 8.

**Row 16, an optional second pair.** A tile failed after bringing rows, was asked for again, and that new stream was stopped. The code does not mark it (`tilesEndedShort`), and the second note of 2026-12-22 says so. Read with that note, "whose latest stream had not failed" is right. Read alone, it could mean the stream that was stopped, and would then be wrong. Plainer, in that note's own idiom:

```
and whose latest stream had not failed,
```
```
and of which no failure stood,
```

With both pairs: 2885 bytes, sha256 526759cde45eb7f490575d990fe36aa73798ad4f9f86fb2f2454654e6d45f30f.

If the advisor takes either pair, one more commit of words follows. The checks here then need only the new hash and the one replaced place.

## 3. Code and tests
No code line and no test line changed after c7ad69ef7. `git diff` of the session file and of `candidateArmSession.fitAfterMove.test.tsx` between G and H is 0 bytes.

## 4. The merge
- H has the parents W and M, in that order; their merge base is B.
- The piece's change, B to W against M to H, has one hash once `index ` lines and hunk line numbers are left out (670c1d90…0d24). Main's own changed lines, B to M against W to H, also have one hash.
- No changed line stands in neither parent. Only `KNOWN-LIMITATIONS.md` differs from both.

## 5. The meeting places
- **KNOWN-LIMITATIONS.md: agree.** 96 numbered items, none twice; 64, 68 and 112 each once. Item 112's text speaks of no Cancel, filling or wait.
- **The end of ADR-028: agrees.** Main did not touch the file since B; nothing above the new note is edited.
- **The session file: agrees.** The same blob at B and M, and so is its test file. Main changed nothing under `residency/`, `streaming/`, `canvas/`, nor `App.tsx`.
- **Main's new sentences: agree.** Outside the records my search found 18 hits, all code of tests; none states a behaviour. In the records:
  - I read the hits in the plan, the queue file and four other files, each cut to its first few hundred characters. I counted the hits in the other gate reports and did not read them again.
  - The v0.2 twin's form says that a Cancel in the wait does not stop the plan. It speaks of the release branch, which this piece does not touch.
  - A search of H outside `state/` and `site/` for the old behaviour found it only in forms and in ADR-028's note of 2026-12-23, which the new note answers.

## 6. The figures, H against M

| Part | Added + removed | Ceiling |
|---|---|---|
| Session | 4 + 3 = 7, one of code | 28, one of code |
| Test file | 102 + 4 = 106 | 200 |
| Words | 8: limitations 2 + 2, ADR-028 4 + 0 | 14 |

Four files in all. No class 8 is owed; without item 68 the words are 6.

## 7. Still open before the merge request
1. **The advisor's word on row 18**, and on the optional pair of row 16.
2. **The closing amendment.** The form at H ends with Amendment 2 and names no class 9. It owes:
   - the class 9 line for item 68, naming ADV-2026-12-26-01;
   - order 24 since pull request 489;
   - section 1's sentence as the architect words it;
   - the refused Apply, and claim C1's exception;
   - both gates' answer that order 17's second half is true;
   - mutation MD's four messages;
   - the worker's count of 113, put right as 7 and 106;
   - the note on my bounds script;
   - the architect's conditions for the larger map, sent to that piece's gates;
   - the count of the words.
3. **The line in the plan** (ruling, item 6): at M the summary of the node on a move after a Cancel before the first load has ended names no test.
4. **The custodian's four document checks at H.** I did not see their results.
5. **CI at the final head.** No remote-tracking ref in the checkout holds H, so I take it as not pushed; I did not ask the remote.
6. **The pull request**, its body naming the reference to this read.

Not due before this merge: the larger map's form takes the turned-round points (ADV-2026-12-24-67, items 2 and 7) before its own commit; row L3 waits for the next piece.

## 8. Posture
- Posture (a) docs/09: changes nothing.
- Posture (b) how the data plane admits a consumer, ADR-019 and ADR-020: changes nothing.
- Posture (c) what the page may call, `capabilities/`: changes nothing.

None of these files is in M to H.

## Findings, by class
- **Correctness:** none that blocks.
- **Evidence:** none.
- **Documentation, before the merge:** row 18 of the note; items 2 and 3 of check 7.

## Departures
- Several `git` reads, `status` among them, ran without the option that forbids optional locks, so the index's time stamps may have been refreshed. The tree was clean at start and end, with HEAD at H.
- One needless `git ls-remote --version` call, output discarded; it named no remote.
- One output was longer than the tool shows. I cut it and ran it again, and did not open the saved copy.

Scripts in D:/wt-data/cancel-narrow-1226/r, each rc=0:
- `n-01-words.mjs`, sha256 c55a15f61b06ab526b465538d4ef9f77648d6bcf6a482ab867a4c6f8b2a00d2e
- `n-02-main.mjs`, sha256 ac03302b1a37092d7f751af4860fb26dc87f5660b2d321ce990e31ce2f903f31
- `n-03-repair.mjs`, sha256 823d757182105568d1ec7a68b8bf373ff1a718d01e861410945c3d6f820ce998

REPORT PATH: state/consults/gates/2026-12-26-a-cancel-just-after-a-move-holds-the-words-and-main-taken-in-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. ADV-2026-12-26-02 took both pairs of words after it.**
