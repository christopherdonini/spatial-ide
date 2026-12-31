VERDICT: WORDS GIVEN 3 of 3; changed 2; advisor first 1

Read at main fbece3da2, tree clean. Place 1 is changed, place 2 holds and stays as it is, and place 3 is changed in one clause. Since the captures at aa61c12c0, main has changed only comments in the shell's source (`look.css`, `RecoveryOffer.tsx`, `residencyStatus.ts`), so the boxes hold for main. "Report" below means the tester's report of the final captures, its last part, "THE PLACE OF THE EXPORT'S QUESTION".

## 1. The bullet of ADV-2026-12-30-35 item 3

```
    - While the recovery list shows entries, the question that is asked when a file, a project or an entry is opened during an export can stand wholly below the window's edge, so that the press seems to do nothing. Measured in a window of 1366 x 768 with three entries: with the Layers panel 200 px wide, no line of the question was inside the window after the press, unless the panel had been scrolled to its end before it; then, and with the panel 260 px wide (read for the first entry), a part of its text was, and neither of its buttons. Nothing scrolls by itself. While the question stands, that press opens nothing, and the export goes on. With the panel 200 px wide, its scrolled length as measured reaches past the end of the question, where the two buttons are; that a user reaches them with the wheel or the Tab key has not been tried.
```

ADVISOR FIRST: "While the question stands, that press opens nothing" replaces "Until the question is answered nothing is opened", because it changes what the bullet claims. The ruled clause is untrue in ordinary use. If the export ends while the question stands unseen, the next press on Recover or Open drops the question and opens, with no answer given. By the code: `confirmOpen` in `App.tsx` answers the waiting ask with false, and with no run standing it resolves true at once.

What each clause rests on:
- **"a file, a project or an entry"**: Recover and Open are in the report's table; Open was driven through a test hook, not the button. A project was not measured. By the code all three wait on the same `confirmOpen` (`runAdmitPath`), and the question is drawn after the lists in the Layers region.
- **"wholly below the window's edge"**: rows first and second at 200 px, question top 852 at the base and 868 at the head; row third, 780 at both. The window is 768 high.
- **"seems to do nothing"**: the report has no scroll and focus still on the pressed Recover. By the code, no state is set before the answer.
- **200 px, no line inside**: rows first, second, third and Open, visible 0/0.
- **"unless … scrolled to its end"**: row "first, scrolled to end", 44/44 px. The ruled words "no line" at 200 px are untrue for this row, so the condition is needed.
- **260 px, a part of its text**: row "Layers 260, first", 63 px at the base and 47 at the head. Only the first entry was read there.
- **"neither of its buttons"**: the report says so for every case.
- **"Nothing scrolls by itself"**: scrollTop unchanged by the press in every row.
- **"the export goes on"**: the report has it still running when read.
- **Last sentence**: at the head the question ends at 868 + 395 = 1263, and the panel's scrollHeight there is up to 1283. `OpenDuringExportAsk` draws the text first and the buttons last. The report gives no scrollHeight at 260 px, so the sentence speaks of 200 px alone. The report has "Keep exporting" pressed, but by your order the tool brings an element into view by itself, so that press shows nothing of a user's way.

If somebody tries the wheel or the Tab key before the batch is entered, the last clause must be written again from that reading. The grade of the node hangs on the same fact.

**Where it goes: item 76, after the new bullet of place 3, as its fourteenth.** Item 88 is the only item on this question. Its title and text cover one rare case (an export already asked to stop), it has no bullets, and it ends "This is read from the code." A reader with a recovery list open would not look there. If the advisor takes item 88 as the item meant, the same fence fits there unchanged.

## 2. Item 76's bullet "A press on a button above the recovery list"

**It holds. Change nothing.** This is by calculation; the presses were not repeated at 528's head. The measured cells are in the tester's report on the boxes beside the recovery list, part 2. 528 moves the list only where Save project stands above it, by 16 px.

| press | nearest Discard, measured | nearest Discard, at 528's head |
|---|---|---|
| Do not open, 260 px | on the second entry's Recover; no Discard met | same: no Save project, nothing moves |
| Do not open, 200 px | 3.5 px below | 3.5 px: no Save project, nothing moves |
| A copy, 260 px | 33.5 px above | 17.5 px |
| The same project, 260 px | 33.5 px above | 17.5 px |
| A copy, 200 px | 45.5 px above | 29.5 px |
| The same project, 200 px | 74.5 px above | 58.5 px |
| the two lists, four presses | 18.5, 176.5, 53, 247 px | same: Save project stands there before and after the press |

For "The same project" at 200 px the nearest button of any kind is a Recover, 25.5 px away as measured and 41.5 px at the head. The nearest Discard stays 3.5 px, and none stands under a press.

The filed boxes agree. In table S3 of `TESTER-PAGE.md`, without Save project the first Recover is at 296 (260 px) and 338 (200 px) at base and head alike. With it, 333 becomes 349, and 375 becomes 391.

## 3. The bullet of ADV-2026-12-30-37 item 4

One clause is untrue as written: "which removes that entry's changes". The only entry named before it is the one the press was aimed at. In the case that 528 brings, the Discard belongs to **another** entry. The smallest change:

```
    - A press on a button of the recovery list that falls on the instant another open ends can meet a different button, because the lines above the list change at that instant. By calculation from measured boxes, not by a measured press, a press aimed at an entry's Recover can then meet a Discard, which removes the changes of the entry it belongs to for good and does not ask. To be sure, wait until an open has ended before pressing a button of the list.
```

The sense does not change, so by item 4 of that ruling it need not go back to the advisor.

What each clause rests on:
- **"can meet a different button … the lines above the list change"**: the panel's Cancel and "Opening…" leave, and Save project and the identity line come (tables S1 and S2). My second read, answer 5, class 2.
- **"By calculation … not by a measured press"**: my second read says so.
- **"aimed at an entry's Recover can then meet a Discard"**: two cases at the head, worked again from the filed boxes.
  - *Save project before, no identity line, 260 px:* the first Recover is at 378 while the open runs; when it ends, the same entry's Discard is at 378. All 21 px meet it. The base is the same.
  - *Nothing open before, identity line comes, 260 px:* the second Recover is at 454 to 475 while the open runs; when it ends, the **first** entry's Discard is at 439 to 460. The overlap is 6 px. New with 528.
- **"removes … for good and does not ask"**: `discard` in `RecoveryOffer.tsx` calls `discard_recoverable` at once. Bullet 11's measured runs show that Recover does not ask either.
- **"To be sure, wait until an open has ended"**: once it has ended, these lines no longer change, so the press meets what is seen.

Not in the bullet, and not made untrue by it: the list's own Cancel, pressed as its own Recover ends, can meet the second entry's Recover (my class 1). That is not "another open", and it meets no Discard at 260 px. It stays in the node of the click above the list.

## The line for the comment under item 76

```
Bullets 13 and 14 are the advisor's wording under the same delegation. Bullet 13 is ruled in ADV-2026-12-30-37 item 4, with its clause on whose changes a Discard removes in the reviewer's words. Bullet 14 is ruled in ADV-2026-12-30-35 item 3, with its figures at 200 px and 260 px, its clause on what the press opens while the question stands, and its last sentence in the reviewer's words (state/consults/gates/2026-12-31-light-lane-batch-6-three-places-of-words-reviewer.md). Bullet 12 was read again there against the boxes after pull request 528, by calculation, and stands unchanged.
```

If the advisor changes the marked clause or the place, this line changes with it.

REPORT PATH: state/consults/gates/2026-12-31-light-lane-batch-6-three-places-of-words-reviewer.md

No call was refused.
