REDS READ: T-1 to T-8 at the base 7 red, 1 green, M-1 to M-11 11 red; a red for another reason than the one meant: none.

Values are read from vitest's difference, which prints all three keys of both objects. Only the header line still says `{ …(3) }`, so I made no copy of a test file.

L-A = `Last click: no feature there.`
L-N = `[P6 placeholder] Last click: nothing found here, but this place is not fully loaded.`
Each cell reads expected -> received. "rows" counts the rows the click added. "At" is the line of the failing expect in src/App.viewShown.test.tsx.

| run | test | at | line | inspected | rows | differ |
|---|---|---|---|---|---|---|
| base | T-1 | green | none | none | none | 0 |
| base | T-2 | 424 | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |
| base | T-3 | 431 | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |
| base | T-4 | 440 | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |
| base | T-5 | 447 (2nd) | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |
| base | T-6 | 458 | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |
| base | T-7 | 466 (1st) | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |
| base | T-8 | 480 | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |
| M-1 | T-1 | 417 | L-A -> L-N | null -> "id 7" | 1 -> 0 | 3 |
| M-2 | T-2 | 424 | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |
| M-3 | T-3 | 431 | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |
| M-4 | T-3 | 431 | same (L-N) | "id 7" -> null | 0 -> 1 | 2 |
| M-5 | T-3 | 431 | L-N -> L-A | same ("id 7") | same (0) | 1 |
| M-6 | T-4 | 440 | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |
| M-7 | T-5 | 446 (1st) | L-A -> L-N | null -> "id 7" | 1 -> 0 | 3 |
| M-8 | T-6 | 458 | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |
| M-9 | T-7 | 466 (1st) | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |
| M-10 | T-7 | 470 (2nd) | L-A -> L-N | null -> "id 7" | 1 -> 0 | 3 |
| M-11 | T-8 | 480 | L-N -> L-A | "id 7" -> null | 0 -> 1 | 3 |

**In plain words.** All 11 changes give a red that shows what the change is meant to show. There is none for which it does not.
- M-1: a click on wholly loaded ground is treated as not loaded.
- M-2: a tile whose stream is still open counts as whole.
- M-3: ground panned to and not asked for counts as whole.
- M-4: the line stays, but the inspected feature is cleared and a row is recorded.
- M-5: only the line is wrong; the feature and the rows hold.
- M-6: a tile whose stream ended short counts as whole. The test's setup expect passed.
- M-7: the tile that is in reads not loaded while its neighbour is open.
- M-8: the place counts as whole before the rows no view can place were asked.
- M-9: the place counts as whole while the first look runs.
- M-10: a first look that ended with every row no longer makes the place whole.
- M-11: a first look from before the filter still counts.

**Limits of the reading.**
- At the base, T-2 to T-8 read alike: the base treats each empty click as "no feature there". Those reds show that the new reading is missing, not which of the seven cases was at work.
- Under a change, the three values do not say why the place counted as whole or not. That rests on the change being the only difference from the sketch, on which my first run's plain suites (this test file among them) had no red.

**State.**
- The disk floor held at start and end.
- HEAD is 206c50a35884fc87ddec38c0680c06672ca415f5 and status is empty before and after. No commit, and no file of mine is left in the checkout.
- The base run took the seven product files from 4799a5dfd; they are restored.
- The logs are in D:/wt-data/sketch-click-0101/r/three (`base-T-n.log`, `M-n-T-m.log`), each under 1 MB.
- My run script stays outside the checkout: D:/wt-data/sketch-click-0101/tmp/three.mjs.
- One vitest ran at a time; no cargo, no app, no process ended, no search beyond the named places.

**Not established.**
- What an expect after the failing one would read, since a test stops at its first red. That is T-7's second expect at the base and under M-9, and T-5's second under M-7.
- Whether any result differs on a second run: each ran once here.
- Anything about the real window: these are jsdom tests with deck.gl faked.
- T-9 to T-11 and M-12 to M-15, which are not in this order.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
