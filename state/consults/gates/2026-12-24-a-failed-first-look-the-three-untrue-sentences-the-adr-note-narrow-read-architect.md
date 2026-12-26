VERDICT: PASS WITH NOTES — ADR-028's note on a failed first look, read at 01afe060e; clauses 20, true 19, untrue 0, open 1; contradicts the ADR no; pairs 4, blocking 0

Reviewed: cut/a-failed-first-look @ 01afe060e58bee6ba591b4a8e2011f816f011c13 (the brief's id; my tools cannot read a commit id).

By reading only. Text in quotation marks is copied; the rest is paraphrase. "Session" is `candidateArmSession.ts`; "sink" is the `onTerminal` in its `issueUntiledQuery`.

## 1. The clauses, in the note's order

| # | Clause | At H | Shown by |
|---|---|---|---|
| 1 | Heading: once a plan has run, no failed-load sentence from the look | true | Session: the sink writes nothing into `failedCoveringTerminals` |
| 2 | Trigger: the sentence could stand over whole tiles | true | Main at d6792c344 still has the write under `INITIAL_TILE_KEY` |
| 3 | Not Amendment 2's reopen condition (2) | true | That condition needs a completeness claim; this sentence says a part failed |
| 4 | The form's piece is the answer | true | The form, section 2.2 |
| 5 | The look's failure is not counted among the covering tiles' | true | The only writer left is the manager's `onTerminal` |
| 6 | The sentence then needs a failed tile of that plan | true | `currentSettledState` reads `failedCoveringTerminals.size > 0`; each plan clears the map |
| 7 | "where a load failed" means such a tile | true | As 6; the words stand in the note above |
| 8 | Tiles, cover, view shown and budget decide | true | `isFillComplete`, `shownViewIsPlanned`, `emitResidencyStatus` |
| 9 | A look failing before any plan keeps its own sentences | true | Sink, the arms with `hasPlanned` false. One of them is the failed-load sentence itself, where rows had come |
| 10 | The project's sentence, with no tile frame | true | `residencyStatusText`, case `candidate-first-look-failed`; `App.tsx` passes `projectOffer === admitted.dataset` |
| 11 | After an end, no sentence until the next admission | true of the residency line only (pair 1) | `shownResidencyStatus`; `admitAndResetStaleUiState` |
| 12 | Five things unchanged | true, all five | The latch, `coverMembershipFor`, the order in `emitResidencyStatus`, the manager's `onTerminal`, the log line `candidate-untiled-terminal` |
| 13 | No rest while the look runs | true | `settledState` needs `!input.untiledStreamRunning` |
| 14 | After a plan or a Cancel, told only in the session log | true | Sink: the log call, then `emitResidencyStatus` or `emitResidencyRelinquished`; neither names the look |
| 15 | The Console shows a line was written, not what it says | true | `logSessionEvent` records the command's name alone; `ConsolePanel`'s `class-b` row shows effect, citation and outcome |
| 16 | Rows no area request finds; items 31 and 90 | true | Both items read at H; item 90 quotes the complete sentence |
| 17 | Class 1, no wire change, no performance claim | true | Only derived status changes |
| 18 | Later comparisons of arms declare it | true | Amendment 3, consequence 5 |
| 19 | Reopen: complete over a tile that failed or is not whole | **open: wider than the code and the note above** (pair 3) | `isFillComplete` tests `lastCoveringTileKeys`, the last plan's cover |
| 20 | Reopen: failed-load after a plan where only the look failed | true, read as in pair 2 | As 5 and 6 |

**On 19.** I signed this clause as true in my build gate, and I correct that.
- The note above accepts the complete sentence over ground never asked for, where the first look ended clean and holds every row. `shownViewIsPlanned` does so through `lookDeliveredAll`.
- Amendment 3 calls a cell "never requested at all" a tile. Read literally, the clause would reopen that accepted case after a small file is opened and its window enlarged.
- It is a trigger and not a statement about the code, so it does not block.

**Timing inside one request round trip.** These do not block. The sink's comment already names the Cancel between a reissue and its mint; it can add the other two effects.
- After that Cancel, the new look can still fail with no row and show its own sentence (against 14).
- With a frame, tiles planned and finished before the new look's mint can bring rest before that look starts (against 13).

**A look refused before its stream starts** raises a `viewport-refusal` condition in the attention strip. It never ran, and the code does not call it failed, so 14 stands.

## 2. Against the ADR

- **The Decision, and Amendments 1, 3 and 4:** no conflict. Protection, eviction, the cover and the scope to one generation are untouched.
- **Amendment 2 (b):** kept. Rest still needs a plan, no waiting change, no tracked tile and no running look.
- **Amendment 2 (c):** not contradicted, but narrowed without being named. It says "failures feed typed, generation-gated accounting rather than silence". Until this piece the look's failure fed that accounting too. The note says so in substance and discloses the silence under "What is left", but does not name the clause. Pair 4 names it.
- **The notes above:** the 2026-12-24 note is narrowed openly, by clause 7. The two notes of 2026-12-22 speak of tiles and stand. The note of 2026-12-23 stands.
- **Note or amendment:** a note is right. It changes which failure feeds an existing sentence. The notes of 2026-12-22 changed what the latch counts in the same form and under the same delegation. No accepted rule is withdrawn.
- **Placement:** last in the file, after one empty line. The words equal the ruling's fence by eye; I computed no hash.

## 3. Against docs/01, and ADR-006's class

- **docs/01:** no violation. Principle 8 is served by removing an untrue sentence, and the remaining silence is disclosed. Principle 7 is untouched.
- **ADR-006:** class 1 holds, in the sense Amendment 2 uses, "class-1/derived-state only". Nothing is mutated and nothing external is done.

## 4. What main brought

**No clause becomes untrue.**
- The branch was cut at the merge of pull request 478.
- By their merge checks, 480 and 483 each change `KNOWN-LIMITATIONS.md` alone.
- 484 is the words piece on item 107 and walkthrough rows. I judge that by its commit titles and form name, and by item 107's text at H.
- Items 31 and 90, which the note cites, still bear clause 16.
- Items 107 and 113 at H agree with the note. Item 113 says the same of the Console.
- Main's session file still holds the old write, so nothing on main anticipates this piece.
- I found no code from main in this range, but I cannot run a diff to prove it.

## 5. A reader who has only the ADR

Most sentences can be followed: "first look" from Amendment 2 (a), "failed-load sentence" from the notes of 2026-12-22, "tile frame" from the note of 2026-12-23. Four places need a word. None blocks. Each is a Documentation finding to settle before the merge, because an accepted ADR's note is not edited afterwards. Each Old stands once in the file. The words are the advisor's, so the pairs go to the advisor.

**Pair 1. Does not block.** In this ADR "Status line" means the line at its own top (three places). In the app, the attributes-not-held sentence shares the slot and stays after an end. The clause is true only of the residency line, which is what the project's texts call the status line.
- Old: `After an open has ended, the status line shows no sentence until the next open is admitted.`
- New: `After an open has ended, this ADR's persistent status shows no sentence until the next open is admitted.`
- Check: `shownResidencyStatus` is null while `sessionEnded` is set; an admission clears both states. "persistent status" is the term of Amendments 3 and 4.

**Pair 2. Does not block.** Open a file, pan, press Apply, and let the new load draw rows and then fail. The failed-load sentence shows, rightly, although a plan ran earlier in that open. A reader could take that for a breach of clauses 5, 6 and 20. The code counts plans from the start of the look, and Amendment 2 (b) uses "a plan has run" in the same sense, so the clauses are true.
- Old: `**What changes.** Once a plan has run, a failure of the first look`
- New: `**What changes.** Each open, Apply or Clear begins a new first look, and a plan counts here only if it ran after that look began. Once a plan has run, a failure of the first look`
- Check: `reissueUnrestricted` begins each of them and sets `hasPlanned = false`; only `handleViewportChange` sets it true.

**Pair 3. Does not block.** For clause 19.
- Old: `The complete sentence at rest over a tile that failed or is not whole, or`
- New: `The complete sentence at rest over a tile of the last plan's cover that failed or is not whole, or`
- Check: `isFillComplete` goes through `lastCoveringTileKeys` with `isTileWhole`, and refuses a cut cover.

**Pair 4. Does not block.** For Amendment 2 (c).
- Old: `it means such a tile. The plan's tiles,`
- New: `it means such a tile; so does "failures" in Amendment 2 (c), once a plan has run. The plan's tiles,`
- Check: as clauses 5 and 6.

## Files read

- **At H, whole:** ADR-028, `residencyStatus.ts`, docs/01, `diagnostics/log.ts`.
- **At H, in part:** `candidateArmSession.ts` (the state, the status functions, the manager's callbacks, the sink, the plan, the reissue, the Cancel), `App.tsx` (session end, admission, reopen, the status slots), `ConsolePanel.tsx`, `surfaceRegistry.ts`, `adapterWs.ts`, items 31, 51, 90, 107 and 113 of `KNOWN-LIMITATIONS.md`, and by search ADR-006 and `tileGrid.ts`.
- **The ruling:** whole.
- **On main:** the form and both build gates whole; by search, the plan, the merge checks of 479, 480 and 483, the session file, ADR-028.

## Departures

- One search of main's `state/CUT-STATE.md` printed more than the tool shows. I did not open the saved copy and rest nothing on it.
- I did not read the tests, and I did not compute the note's hash.

REPORT PATH: state/consults/gates/2026-12-24-a-failed-first-look-the-three-untrue-sentences-the-adr-note-narrow-read-architect.md

No call was refused.

---

*Filed by the custodian as it arrived, (9962 bytes, sha256 cd65af046364d484d8d667775e69eef6a58899293557d6248e29dab8bc7691ca). Its four pairs of words go to the advisor before the merge, together with what the reviewer's narrow read brings.*
