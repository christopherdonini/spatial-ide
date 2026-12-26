VERDICT: FAIL — v0.2 twin 7, the opening, narrow read at 4fe10fb94, reviewer: one line changed as ruled yes; the opening true no; items under a wrong number 0; size 220 of 230; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/v0-2-the-canvas-gives-its-memory-back @ 4fe10fb946372431128dae9248fa2ff232076e38`, that commit alone.

**The commit does exactly what ADV-2026-12-26-59 orders. The fault is in the words, and they are mine.** My pair for C-1 missed that items 104 and 105, two known faults, stand in the first part of the file. The sentence speaks of the second part only. The only blocking finding is the words of one sentence, so the exact replacement is below. Under the wording rule it goes in without a re-gate, once the advisor rules it.

By AUTONOMY §22:
- **Correctness:** one finding, F-1, which blocks.
- **Evidence:** none.
- **Documentation:** none.

## 1. The commit
`o-01-line.mjs`:
- One file, KNOWN-LIMITATIONS.md, 1 added and 1 removed. The number of lines is the same, and exactly one line differs.
- The new line is the ruling's fence byte for byte (118 bytes, sha256 7ad1bcbdd6806bd4e4d30367fd8e2fed96d4348be61b715b3108014885a3483c). It stands once.
- The comment under the opening is unchanged. `git diff --check`: 0.
- The ruling's file has the size and the sha256 that you gave.

## 2. The opening, read whole

| Clause | True at this head? | Shown by |
|---|---|---|
| declared rather than discovered; cut for v0.2.0; two parts | yes | the heading "In v0.2.0, since v0.1.0" parts the file |
| the first part began as v0.1.0's list; its installer; Part M over two builds | yes | run 1 of the clause check of 2026-12-17 (1.1, 1.3) and ADV-2026-12-17-49; unchanged since |
| a paragraph whose first words name v0.2.0 holds; a line without one was not found to differ | unchanged | I lean on ADV-2026-12-17-49 and did not check it again |
| the second part holds items declared after v0.1.0 | yes | it does not say "all of them", by the choice of ADV-2026-12-17-49 |
| **and with them the faults that v0.2.0 is known to hold and does not fix, save one** | **no** | F-1 |
| that the release notes name | yes, of that one | the notes' entry on bounding-box columns |
| what the operator sat is in the result logs; the answers are on `main` | yes | ADV-2026-12-17-49; unchanged |
| each line carries its source in a comment | yes | by script: none of the 103 items lacks one |
| no line states a speed, a duration or a rate | yes, as read before | item 30 names a wait limit of 30 seconds, twice. It is a declared limit and no measurement; both mentions stood at 8a3f6cf1, where the clause was checked |

## F-1, Correctness, blocks
**What.** The sentence says that the second part holds the known faults, all but one. By script, the first part holds items 1 to 16, 29, 42, 44, 85, 104 and 105. The approved notes list items 104 and 105 under "Faults this release is known to hold". So at least three known faults stand outside the second part, and not one: the boxes, the wide decimals and the NaN filter.

**Why it matters.** A reader who goes by the sentence and looks for the faults in the second part misses two that give wrong values or wrong rows with no message. The file itself shows this, so no special timing or build is needed.

**How it came.** The sentence was checked on 2026-12-17. Items 104 and 105 came later, and ADV-2026-12-19-23 item 2 placed 105 before the heading on purpose. The older form was untrue in the same way. "Save one" now adds a count that is wrong. My C-1 table checked that one fault stands outside the file, but not outside the second part.

**Whose words.** The advisor's, on my pair. Not the human's.

OLD (one whole line, stands once)
```
hold and does not fix, save one that the release notes name. What the operator sat for v0.2.0 is in the result logs of
```
NEW
```
hold and does not fix, save those told in the first part, such as items 104 and 105, and one that the release notes name. What the operator sat for v0.2.0 is in the result logs of
```

| Clause of the new words | Shown by |
|---|---|
| save those told in the first part | items 104 and 105 stand before the heading of the second part, by script |
| such as items 104 and 105 | both are in the notes' list of faults. "Such as" leaves room for others there, item 85 for example |
| and one that the release notes name | the boxes fault, which has no item in either part |

- **Size.** It changes the same line in place. KNOWN-LIMITATIONS.md stays at 13 of 13 and the range at 220 of 230.
- **Numbers.** No line moves, and no item's number changes.
- **The approved texts stay true.** The new words do not name the boxes fault.

## 3. The README, the notes and the tag message
All three stay true beside the opening, with the line as it is now and with the NEW line:
- **The README's clause** speaks of the whole file, not of one part. One fault only stands outside the file, so it holds. README.md is unchanged since 68ae24aa9.
- **The notes:** "it is not named in KNOWN-LIMITATIONS" holds, since no item tells the boxes fault and the opening does not name it. "with one more named below." holds.
- **The tag message:** "with one more in the release notes." holds.

**Do they agree with the opening as it stands?** On the one fault outside the file, yes. On where the other faults stand, only the opening is wrong.

## 4. The numbers
`o-02-count.mjs`, exit 0: 103 items, **0** under a wrong number. pandoc's `gfm` reader, its `commonmark` reader and my own reading agree.

## 5. The size
fffcfb9e8b6d6f5147782959b85dafe3ef40c486...HEAD:

| File | Added + removed | At most |
|---|---|---|
| WorkingCanvas.tsx | 12 | 14 |
| WorkingCanvas.release.test.tsx | 186 | 195 |
| KNOWN-LIMITATIONS.md | 13 (9 + 4) | 13, reached and not passed |
| README.md | 9 | 11 |
| **In all** | **220** | stop at 230 |

220 passes the row "In all" (217) by three lines. That is class 8, for the closing amendment.

## 6. Posture for this commit
(a) docs/09: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call: changes nothing.

## Departures
- One print was longer than the tool shows. I did not open the saved copy; I had the needed lines in the part shown and printed the rest again in smaller pieces.
- Some reading commands began with a `cd` into a folder that a brief names. They wrote only in D:/wt-data/twin7-c1-1226/r.
- I did not run verify-cites, as you said. Nothing was built, started or installed. The worktree is at 4fe10fb94 with an empty status. The floor script said "above floor" for both drives at the start and at the end.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-the-opening-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
