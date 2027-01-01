LIMITATION 56, tried at 7593fcc07: 12 clauses, 8 true, 4 true with a limit, 0 untrue; pairs: 5, narrowing only: no (the two on NEW yes; two fit the comment to the code; one corrects an older comment).

REPORT PATH: state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-limitation-56-tried-reviewer.md

Read only; no test was run.

**1. NEW, clause by clause**

| Clause | Result | Where |
|---|---|---|
| Code shown by name when the look is first refused | True | `reportViewportOutcome`; `applyFilter` with `RefusalBlock` |
| "not shown again" when a following request is refused too | **Limit: "again"** | the catch in `applyFilter` |
| The app's request for the filter before, after a refused Apply or Clear | **Limit: cards and the command bar left out** | `changeClauses` calls `applyFilterWith` |
| The one a pan or a zoom sends | True | `askRefusedLookAgain` raises nothing |
| "after the status bar's advice" | True | `endRefusedLook` |
| "(item 126)" | True | item 126 |

Where the first refusal's code stands:
- **Open, reopen, Colour by, Recover:** the strip, or Problems when another report stands first.
- **Apply, Clear:** the Filter section.
- **Filter card:** at the cards' foot.
- **Command-bar condition:** the bar's note, until you type or leave the bar.

Any other code is shown in the same places. The one exception is a changed file or a lost watch, which has the session's own block.

Why "again" is too wide: the second refusal can have another code, and that code was never shown.
- A mistyped column is refused as `skp.filter_unknown_column`. If the request for the filter before is then refused for want of a connection, `engine.connections_exhausted` is shown nowhere. Test T-R5 in App.reopenNotApplied.test.tsx follows this course with another second code.
- With no usable box column, the first refusal can be for want of a connection and the second for the missing column (item 126). That second code is not shown either.

**2. "when it is first refused"**
- I found one first refusal whose code is not shown: an open that already holds 63 other reports. Problems then only counts it. That is not ordinary use; no pair.
- A refusal that arrives after another open is dropped. It concerns a file that is no longer on the map.
- Later requests whose code is shown do exist: a new Apply, Clear, card, Colour by or Recover. NEW names its two cases after the colon, so it is not too wide for these.
- If the file has changed, the pan's request ends the session, and the session's block stands. That is not a refusal for want of a connection.

**3. "after the status bar's advice"**
- I found no case where the request goes out without the advice. `endRefusedLook` sets the mark and the sentence together, and whatever clears one clears the other. Cancel is not offered then, and a larger window does not replace the sentence.
- A move begun just before the refusal can send the request a moment after the sentence appears. That is still after it.
- On a map that had been filled, with a usable box column, the pan asks for tiles and not for a first look. Their code is not shown either, as the item's next sentence says. No pair.

**4. The sentences around it**
- NEW fits items 126 and 113 as they stand and changes the meaning of neither.
- In NEW the first "it" is the look and the next "It" is the code. The item's next sentence then says "For a tile of the map it is not shown". Pair 1 makes the code the subject, and all three read well.
- Item 56's list of when the first look is issued names neither a Recover nor this pan. NEW does not make that list untrue, since it does not claim to be complete.

**5. The comment's sentence**

| Clause | Result |
|---|---|
| The advisor's wording, ruled in ADV-2027-01-01-33 | True once entered |
| `applyFilter` writes its second refusal to the session log alone, as `filter-recovery-failed` | True of `applyFilter`; `endRefusedLook` also logs it |
| It returns the first refusal | True |
| `handleViewportChange` calls `askRefusedLookAgain` | **Limit**: only with no tile frame or no usable box column |
| `endRefusedLook` logs the refusal with its code | True |
| "answers with the status bar's sentence alone" | **Limit**: it sets the sentence only for want of a connection; for another code it adds nothing and the earlier sentence stays |

One older sentence of item 56's second comment is untrue. It was so on main before this piece: it says an earlier look is "read as current". `wasCurrent` also compares the look's generation, and the comment of `FIRST_LOOK_FAILED_TEXT` says the opposite of what it is cited for. Pair 5.

**6. Pairs,** each OLD found once in its text

On NEW, each only narrows what the item promises:
1. OLD `It is not shown again when a request that follows that refusal is refused too: the one`
   NEW `The code is not shown for a request that follows that refusal and is refused too: the one`
2. OLD `after a refused Apply or Clear, and the one`
   NEW `after a refused change of the filter, and the one`

On the drafted comment:

3. OLD `after a refused Apply or Clear, applyFilter in`
   NEW `after a refused change of the filter, applyFilter in`
4. OLD `calls askRefusedLookAgain, whose refusal endRefusedLook in the same file writes to the session log with its code and answers with the status bar's sentence alone.`
   NEW `calls askRefusedLookAgain where there is no tile frame or no usable box column; if that request is refused, endRefusedLook in the same file writes the refusal to the session log with its code and, for want of a connection, sets the status bar's sentence, which names no code.`

On the older comment. This is no narrowing, so it goes to the advisor first:

5. OLD `Not covered (§31c), for the words of the stream-refusal piece S1: an earlier first look whose stream fails after a reissue has started a new one, but before the new one's ticket is minted, is read as current, so its sentence can stand over the new look until the session next emits a status (the comments of FIRST_LOOK_FAILED_NO_FRAME_TEXT and FIRST_LOOK_FAILED_TEXT).`
   NEW `An earlier first look whose stream fails after a reissue has started a new one is not read as current, before or after the new one's ticket is minted: wasCurrent in the untiled sink's onTerminal compares the look's generation too (the comment of FIRST_LOOK_FAILED_TEXT).`

**Not established:** any of this in the app's window; how often a second refusal has another code.

The checkout is clean at 7593fcc07; nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
