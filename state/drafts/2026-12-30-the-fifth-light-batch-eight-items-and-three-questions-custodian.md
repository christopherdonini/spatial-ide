# The fifth light batch: eight items and three questions, custodian

For the advisor. It follows ADV-2026-12-30-09 item 3, ADV-2026-12-30-18 item 7, ADV-2026-12-30-21 items 2, 4 and 6, and the notes of the fourth batch's gate. The batch is cut from a main that holds pull requests 525 and 526. Every OLD below was looked up by script, at the head of 525 for items 1 to 5 and at the head of 526 for items 6 to 8, and stands there once. No product line changes.

## 1. Walkthrough row AI8 and its line in the result log

The row lists the strings that no step shows. Two are new with pull request 525. Three places in one file.

OLD
```
They need changed data, many kept sessions, a second copy of the app, or changes that cannot be read,
```
NEW
```
They need changed data, more kept sessions than this Part makes, a second copy of the app, or changes that cannot be read,
```

OLD
```
shows as an entry with Discard only, when a later version of the app kept the changes. In `refusalGuidance`,
```
NEW
```
shows as an entry with Discard only, when a later version of the app kept the changes. `DISCARDED_TEXT`, `[P6 placeholder] These changes were discarded.`, shows under an entry's words, in place of its buttons, after its Discard, and `RECOVERED_TEXT`, `[P6 placeholder] These changes were recovered.`, after its Recover, each for as long as another entry of the same list still has a button. In `refusalGuidance`,
```

OLD
```
- **AI8 (R-S4, R-S7, R-S8, R-S9, R-S11, R-S12, for each: the wording you want in its place, or "keep"):**
```
NEW
```
- **AI8 (R-S4, R-S7, R-S8, R-S9, R-S11, R-S12, `DISCARDED_TEXT`, `RECOVERED_TEXT`, for each: the wording you want in its place, or "keep"):**
```

## 2. The recover suite's section in the README of the end-to-end suites

The count is the architect's; the two steps are in the words of D3, made shorter. Two places.

OLD
```
launches its own app three times on that store (each after
```
NEW
```
launches its own app eight times on that store when every step passes (each after
```

OLD
```
`DISCARD` (a third start offers the record; Discard; the folder is gone from the store).
```
NEW
```
`DISCARD` (a third start offers the record; Discard; the folder is gone from the store); `A1` (two records, Layers at 260 px: the first entry's Discard is pressed, and once the page shows the answer the same point is pressed again; the Console has one `discard_recoverable` row and no `recover_session` row, and one record's folder is left); `A2` (the same on the first entry's Recover, with Layers at 200 px and a file open before; one `recover_session` row and no `discard_recoverable` row).
```

## 3. Two comments of the limitations list, under items 43 and 76

Both describe the list as it was before pull request 525. The second is in the architect's words.

OLD
```
RecoveryOffer.tsx takes an entry out of its list only when a Recover or a Discard has answered it (drop). -->
```
NEW
```
RecoveryOffer.tsx takes the buttons of an entry away only when a Recover or a Discard has answered it (answer), and the answered entries leave the list once no entry with a button is left. -->
```

OLD
```
recover in RecoveryOffer (drops an entry only for an admitted outcome)
```
NEW
```
recover in RecoveryOffer (marks an entry as recovered, and takes its buttons away, only for an admitted outcome)
```

## 4. Two new bullets at the end of limitation item 76, with their source

The bullets are those of ADV-2026-12-30-21 items 2 and 4, byte for byte, after the item's tenth bullet:

```
    - Where a start lists more than one session, Recover on a second entry puts that session's data and changes on the map in place of the first one's and asks nothing. The changes that the first Recover brought back are then no longer on the map, and once the app has been closed they are not offered again. To keep them, save a project before recovering another entry.
    - A press on a button above the recovery list, or in another recovery list above it, lets the list move up, and one of its buttons can come to stand where the press was made. Measured in a window of 1366 x 768: after "Do not open" in the question of a reopened project, the Recover of the list's second entry stood under the pointer; in no measured case did a Discard, the nearest standing 3.5 px away. Other window sizes were not measured. A second press at the same place can then answer an entry that was not meant.
```

The item's comment gives a source for each bullet, so it gets one for these two, at its end:

OLD
```
called on the exit event in frontends/shell/src-tauri/src/lib.rs (removes this run's records, with no question). -->
```
NEW
```
called on the exit event in frontends/shell/src-tauri/src/lib.rs (removes this run's records, with no question). Bullets 11 and 12 are the advisor's wording under the same delegation, ruled in ADV-2026-12-30-21 items 2 and 4. Bullet 11: recover in RecoveryOffer and handleRecovered in App.tsx (admits the second session's data as any open, with no question before it), and StepRecorder::end_session as for bullet 10. Bullet 12: the render of RecoveryOffer (an answered entry keeps its height, and nothing holds what stands above the list); what was measured is in state/consults/gates/2026-12-30-a-second-recover-and-the-boxes-beside-the-recovery-list-tester-report.md. -->
```

**The reading of item 6 of that ruling** is the reviewer's, before the commit goes on. From the code I expect it to hold: `handleRecovered` puts the filter and the style values into the same workspace that Save project writes out. I have not followed it into the saved file.

## 5. Two comments of `RecoveryOffer.tsx`

Notes N1 and N2 of the reviewer's closing read of pull request 525. No line is added or taken away.

OLD
```
the steps the kernel kept for this entry: of a history damaged in its middle,
 * the steps before the damage alone; of a folder that a save failed to remove, a second copy, and Discard removes that copy alone. */
```
NEW
```
the steps the kernel kept for this entry. Of a history damaged in its middle,
 * Recover gives back the steps before the damage alone; a folder that a save failed to remove holds a copy of steps the save moved, and Discard removes that copy alone. */
```

OLD
```
 *   under the human's delegation of 2026-11-13, copied by script and under the P6 marking; none is the human's.
```
NEW
```
 *   under the human's delegation of 2026-11-13, under the P6 marking; none is the human's.
```

## 6. Walkthrough row I6: what a cancelled declaration leaves

Note N1 of the fourth batch's gate. "Open cancelled" shows after a plain open alone; a cancelled declaration goes back to the refused panel with no note, and a unit test holds that. An operator who catches Cancel would report a deviation that is none.

OLD
```
no new refusal panel, no crash, a note reading **"Open cancelled"** where the button was.
```
NEW
```
no new refusal panel, no crash, and the **Cancel** button is gone.
```

## 7. The doc of `SETTLED_PARTIAL_SUFFIX` in `residencyStatus.ts`

Note N3 of the same gate: the fault that item 5 of that batch cured one screen above. `residencyStatusText` adds the suffix when `status.settled` is "partial". No line is added or taken away.

OLD
```
 * appended to the ordinary over-budget sentence only when `settledState` reads `"settled-partial"` --
```
NEW
```
 * appended to the ordinary over-budget sentence only when the event's `settled` is `"partial"` --
```

## 8. The example in `kernel/README.md`

Note N2 of the same gate. Under a filter, tiles that leave the view while their tickets are being minted can also stand beside three new tiles, with no first look. The present example reads as the only case. No line is added or taken away.

OLD
```
beside three tiles and a new first look: in that moment this class can refuse.
```
NEW
```
for example beside three tiles and a new first look: in that moment this class can refuse.
```

## The lane's rules, as I read them

- **Size:** eight items, one commit each after an empty first one with the list; six files; well under 300 lines.
- **Paths of waiting pieces.** Pull requests 469 and 477 touch the limitations list, the walkthrough and the suites' README, and 493 touches the limitations list. Read by script at their present heads, each against its own merge base: none of them changes item 43 or 76, row AI8 or its line in the log, row I6, or the recover suite's section.
- **Line numbers.** Item 4 adds two lines to the limitations list, so what stands below item 76 moves down by two. Every other item keeps its file's number of lines.
- **Left out:** the words on this in ADR-033, which only an amendment could change (note N4 of the same gate).

## Questions

1. The words of items 1 to 3 and 5 to 8, and the source sentence of item 4: do they stand?
2. ADV-2026-12-30-10 item 2 and ADV-2026-12-30-15 item 2 let the limitations list and the walkthrough in by reading them item by item. May the suites' README be read the same way, by its sections?
3. Item 4 makes the limitations list two lines longer. I would have the reviewer check every line cite into that file below item 76, as it did for the last batch. Is that enough?
