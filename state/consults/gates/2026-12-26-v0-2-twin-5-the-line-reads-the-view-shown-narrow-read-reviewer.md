VERDICT: PASS WITH NOTES — v0.2 twin 5, narrow read of the ruled words at 56154908e, reviewer: only words yes; ruled bytes 7 of 7; clauses true 41 of 45; tests 236 passed, 0 failed
README: the branch's pair signed; main's pair signed; the sentence on a file with no crs key too wide

Reviewed: `cut/v0-2-the-line-reads-the-view-shown @ 56154908e3143d6ac209180151a2364cdbb627ba`, range from bad0096c2fe36a06fbbfd59cecf48e741f650b39 (its parent), one commit.

- **Correctness:** no blocking finding.
- **Evidence:** no blocking finding.
- **Documentation:** four clauses, all in comments. Three are timing cases that AUTONOMY section 31 does not let block. The fourth is a list in a source comment that is not whole. None is the human's wording. By item 3 of the ruling, the two in item 110's source comment go to the advisor before the merge. My words are under "Findings".

## 1. Only words: yes
From `r/check.mjs`, exit 0:
- Two files changed: `KNOWN-LIMITATIONS.md` and `frontends/shell/src/residency/candidateArmSession.ts`.
- The session file's TypeScript token stream, without comments, is the same before and after: 3929 tokens each. Its output compiled without comments is the same too.
- All 13 changed lines in it are comment lines.
- Controls: a changed code line is seen by both comparisons; a changed comment is ignored by both.

**No string the app shows changes.** All 273 string and template tokens of the session file are the same, and no other source file is in the range.

## 2. The ruled words: 7 of 7, each once and in its place

| Text | Bytes | Hash as ruled | Stands |
|---|---|---|---|
| comment (b) | 640 | yes, db655d20… | once, directly above the line that writes `lookDeliveredAll` |
| the clause of item 2 | 78 | no hash ruled; equals the fence | once; the old clause is gone; the rest of that line is unchanged |
| line at column 0 | 123 | yes, b3fe65d4… | once |
| title | 164 | yes, 4abba2f8… | once |
| paragraph | 1359 | yes, 61efbda9… | once |
| line on how it was found | 316 | yes, baca73ad… | once |
| source comment | 2354 | yes, fcdf1be8… | once |

`KNOWN-LIMITATIONS.md` equals the parent's file plus an empty line and the item, byte for byte.

## 3. The comments, clause by clause
"Session" is `candidateArmSession.ts`.

**Comment (b): 9 of 10 true**

| Clause | Verdict | Code |
|---|---|---|
| An earlier look that ends before the new look's stream is set up is read as current | true | `issueUntiledQuery` writes `untiledStreamHandle` only after `viewportQuery` and `dataPlaneAttach`; the terminal's `wasCurrent` |
| It can set this | true | the reissue has cleared `untiledRowsSeen` and `lookRowsLetGo` |
| The new look's own end writes it again | true | the same line. A session-ended terminal returns before it, without effect: `viewShown` then returns too |
| Not when a Cancel stops that look | true | `cancelUntiledStream` clears the handle first |
| Not when it never starts | true | no sink, so no terminal |
| Not when an older look's stream is set up after it | true | the late write of `untiledStreamHandle` |
| A view then planned, in the three ways named | true | the first-look block in `onTerminal`; the `cameraFitted` block's wait; `onViewportChanged` |
| It can keep the complete sentence on a larger map | true | `shownViewIsPlanned` |
| **It needs an end or an answer inside the new look's own requests** | **untrue for the older look** | that look takes the place only if its last answer comes after the new look's stream is set up, so after the new look's requests |
| Declared, not repaired | true | no code for it |

**The clause of item 2: not whole.**
- Inside item 68's moment it says the right thing.
- There is one more order. The new look ends clean and sets `lookDeliveredAll`. The older look's stream is then set up, and one of its batches is cut and sets `lookRowsLetGo`. Item 68 describes the moment only until the new load's stream is set up, so this lies outside it.
- It is by reading only, and rarer than comment (b)'s cases. My own finding D-4 gave these words and missed it.

**Item 110's source comment: 17 of 19 true**

| # | Clause | Verdict | Shown by |
|---|---|---|---|
| 1 | The advisor's wording; the two rulings named | true | both rulings |
| 2 | The quoted sentence is the human's and unchanged | true | `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`; its comment names entry 45 as ruled. I did not open the ledger |
| 3 | Written as section 2.9 and section 2.4 say, both on main | true | both sections stand there; the ruling changed words of the paragraph since |
| 4 | The case behind loaded ground | true | `coverContains` compares cells with the last plan and does not ask what is held |
| 5 | Apply, Clear, card change or refused Apply, then a move, the fit, a larger map | true | `applyFilter` with its recovery, `changeClauses`, `reissueUnrestricted`, the `cameraFitted` block |
| 6 | The same with a Cancel or a failed look between | true | the first tile batch then makes the fit |
| 7 | The same with a Colour-by refill, which fits again here | true | the `colourColumn` effect in `App.tsx`; `resetFitForNewGeneration`; test A3 |
| 8 | Any number after a Cancel, a failed look or an area; else at least 10,000 | true | the line that writes `lookDeliveredAll`; `UNTILED_FIRST_LOOK_ROW_LIMIT` |
| 9 | A first load for one area gives no exemption | true | `bbox === null` in that line |
| 10 | Smaller then larger inside an area reported but never planned asks for nothing | true | `viewportAfterResize` answers `within`; test A4 |
| 11 | The third case: let go, or gone with a stopped tile, then brought back | true | `shownViewIsPlanned` reads the look's own entry; `evictTile`'s cascade through `clearTile` |
| 12 | Near the budget, held features are counted again | true | `ingestTileBatch` counts the whole batch; `outcome.overBudget` |
| 13 | Declared and not repaired, read and not run | true | both build gates |
| 14 | **Inside the new load's own requests … an older load that starts late can be taken for the new load's** | **untrue for the older load** | as in comment (b) |
| 15 | A larger map can then keep the complete sentence | true | as in comment (b) |
| 16 | The comment beside `lookDeliveredAll` gives the orders | true | it names all three |
| 17 | Items 39 and 64 are not touched | true | both hash the same at 03ac70f5c and at this head |
| 18 | The two cases named behind "a few others" | true | test A4; a failed refill has cleared `lastQueriedRef` and no fit follows |
| 19 | **"The cases": the list as whole** | **untrue** | see below |

On row 19: a Colour-by refill stopped by a Cancel before any row came, or one refused before it starts, does the same. Each has cleared `lastQueriedRef`, and no fit follows, so a larger map asks for nothing. An ordinary Cancel reaches this. Main's comment says "Cases", without "The".

## 4. Item 110 and its neighbours

| Clause | Verdict |
|---|---|
| Title | true |
| In item 39's cases and a few others, a larger map asks for nothing new | true |
| Over ground outside the area last asked for, the line can say it | true |
| It does not check for features, so it shows past the data's edge | true |
| It can show over loaded ground, after a filter or a refill and an early move | true |
| It does not show for a whole first load under 10,000 that is still held | true, with the next sentence |
| Near the budget, held features are counted again and the load can read as cut | true |
| The sentence can then show although every passing feature is held | true |
| A small pan or zoom loads what is missing, as far as the budget lets it | true. The default grid has 16 by 16 cells and the queue holds 512, so the queue is no limit here, item 68's small grid aside |
| The line then speaks of the whole view | true |
| Back to the earlier size, the earlier sentence returns | true |
| Found: the date, main and the v0.2 branch before its tag | true, by the twin's form, section 0.1 |
| Found: what the line said after an open | true |
| v0.2.0 does not say so there | true once this is in what is tagged |
| In the cases above a larger map still asks for nothing | true |

**15 of 15.**

**Items 39, 68, 97 and 98:** no sentence of theirs reads untrue beside it.
- 39 names the same cases and the same "until the next pan or zoom".
- 68 speaks of a part left unfilled by the grid. The enlarging in comment (b) is another cause.
- 97 and 98 are the limits that the paragraph points to.

**Walkthrough:** none reads untrue. V6 and U6 ask only what the uncovered strip does. V2 to V4 follow a zoom.

## 5. The form of the item
- It has the shape of item 106: an empty line, the line at column 0 (equal but for the number), the number with a bold title, then three lines indented by four spaces. The comment closes once.
- By Markdown's rules the comment at column 0 ends the list before it, so the new list starts at 110. No Markdown renderer is installed in the worktree, so this is by rule and by its likeness to 106, not by a rendering.
- 92 items start a list line. No number is used twice, and 110 is there once.

## 6. Posture, for this range
- (a) docs/09: changes nothing.
- (b) the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.
- (c) the page's calls, its commands and `capabilities/`: changes nothing.

## 7. Runs
One hold, each run once. The hold came after about 21 minutes of waiting. Floor check: exit 0, above both floors.

| Run | Exit | Time (UTC) |
|---|---|---|
| `npx tsc --noEmit` | 0 | 09:10:30 to 09:10:43 |
| `npx vitest run src/residency src/App.viewShown.test.tsx` | 0 | 09:10:43 to 09:11:25 |
| release | 0 | 09:11:27 |

10 files and 236 tests passed. Nothing timed out. The files under `src/notices` were not in this run.

## Findings (Documentation), with my words
None is the human's wording. Each OLD text stands once.

**N-1, comment (b), its last two lines.** The comment stays at 6 lines. New bytes 206, sha256 2b64673451f37bf5b9eb475f9110a5710505d911bf4bcfa1e1724093a7297e81 (both lines, each with its line feed):
```
        // later move, can keep the complete sentence on a larger map. It needs an end inside the new look's own
        // requests, or an older look's answer after the new look's: declared, not repaired.
```
Check: the earlier look's end lies between the reissue and the write of the handle. The older look's last answer comes after the new look's write.

**N-2, the clause of item 2.** New bytes 94, sha256 80470f4285125b04a18cd046ef91d896913934b8db776d1f80849fa84d5e451b:
```
outside the orders named where it is set, never true in a generation where `lookRowsLetGo` is.
```
Check: comment (b) stands where it is set and names both orders. Everywhere else the line writes it only with `!lookRowsLetGo`, and no batch of the look follows its own end.

**N-3, source comment, row 14.** OLD:
```
inside the new load's own requests an earlier load's end (item 68), or an older load that starts late, can be taken for the new load's,
```
NEW, 148 bytes, sha256 d17d0e340f1952f09ab025fc04733f0881e0fc82edcb4bcfc403b1ab0ab4e5b5:
```
an earlier load's end inside the new load's own requests (item 68), or an older load that starts after the new one, can be taken for the new load's,
```
Check: as N-1.

**N-4, source comment, row 19.** OLD:
```
The cases behind the words on a few others, read and not run on this branch:
```
NEW, 72 bytes, sha256 138f24aacfc91015a24f17eeaa6469b6211eddfbae77a06ea7dd292ce7984bd0:
```
Cases behind the words on a few others, read and not run on this branch:
```
Check: without "The" the list no longer claims to be whole.

**Advice:** take N-4, and N-1 with N-3, in one small commit. N-2 can go with them, or its gap can be recorded instead. N-1 to N-3 are timing cases, so leaving them and recording the gap is also sound.

# PART B: the README

**The branch's pair (its part 1): signed.** The OLD line stands once.

| Clause | Verdict | Code |
|---|---|---|
| A file with no `id` column opens | true | `admit_identity` ends in `new_session_ordinal` |
| unless it has a column of its own named `file_row_number` | true | `own_row_number_column`, then `row_position_not_readable`; it reads names alone |
| in capitals or not | true | `case_matches` with `eq_ignore_ascii_case` |

Such a file opens once a column that can serve is declared. Leaving that to item 106 is sound.

**Main's pair (its part 4): signed.** The OLD line stands once. The sentence speaks of `release/v0.2` as it stands, and the same three checks carry it. `own_row_number_column` is already in that branch at 03ac70f5c, before this twin.

**Its part 3: I agree on a file with no `id` column.** I read these on the branch, and none is too wide:
- the README's "First five minutes";
- QUICKSTART, section 2;
- `KNOWN-LIMITATIONS.md`, its opening and items 2, 3 and 106;
- `engine/README.md`, on admission.

**Its point 3: the README sentence is untrue there, so it is too wide.**
- `sanity_check` with `convict_or_record` refuses a file whose CRS came from the absent key when the bounds it reads leave ±180/±90. The error is `FormatDefaultContradicted`.
- Ordinary use reaches this with a projected file that has no `crs` key. The walkthrough's Part X has such a file.
- Item 2 and the QUICKSTART both state the exception. Only the README lacks it, on the branch and on main.

These pairs carry both exceptions and take the place of the draft's. They are not the human's wording, by the draft's part 2. Each OLD text stands once.

**Branch, `README.md`, "What works today", first point.** OLD:
```
  version 1.0.0 or 1.1.0 that declares EPSG:4326, or that has no `crs` key, opens, and so does a
  file with no `id` column;
```
NEW, 304 bytes, sha256 d60071666f1ee05dfad89321aa71b928bcc2203f9f4941f7d919281fb5b8d0f5:
```
  version 1.0.0 or 1.1.0 that declares EPSG:4326 opens, and so does one with no `crs` key, unless
  the open-time check finds coordinates in it that cannot be longitude and latitude. A file with no
  `id` column opens too, unless it has a column of its own named `file_row_number`, in capitals or
  not;
```

**Main, `README.md`, "What comes next", first point.** OLD:
```
  files of GeoParquet version 1.0.0 or 1.1.0 that declare EPSG:4326 or have no `crs` key; files with
  no `id` column;
```
NEW, 321 bytes, sha256 51d9988c37c7aa7a9290aa5263bf6fcce44c58279b7ca01b0d0291d96337de6f:
```
  files of GeoParquet version 1.0.0 or 1.1.0 that declare EPSG:4326; files of those versions with no
  `crs` key, unless the open-time check finds coordinates in them that cannot be longitude and
  latitude; files with no `id` column, unless they have a column of their own named
  `file_row_number`, in capitals or not;
```

| Clause of both | Verdict | Code |
|---|---|---|
| A file that declares EPSG:4326 opens, with no range verdict | true | `convicts` holds only for `CrsProvenance::FormatDefault` |
| A file with no `crs` key opens, unless the check finds such coordinates | true | `inside_crs84_domain`. The check reads the footer's bounds or the first rows, not every coordinate, so "the open-time check finds" is the right limit |
| No `id` column, with its exception | true | as above |

No line is wider than the lines already in these sections. The two exceptions are item 2's and item 106's; "cannot be longitude and latitude" is item 2's phrase.

## Departures
- The two test runs, the floor check, the hold and the release went in one script, `r/run.sh`, so the hold stayed with one shell.
- I looked at that script's own log once while it waited, in a call made for other checks.
- Several read-only commands began with `cd` into the worktree or main's checkout.
- I read both build gates' reports from main's checkout, inside the limits.
- I did not run `verify:cites` or `verify:quotes`, and I did not look at CI.

Scripts, in D:/wt-data/twin5-narrow-1226/r (bytes, sha256):
- `check.mjs`, 4761, f3ebf6c0616f5a1d5861c411a38a36f63af58d02a5b226c8492c9e7dd0ec5911
- `pairs.mjs`, 4404, 6ca5ee673ce9e25b521a03a5c1650a147fb700a1adbca82aa0db9456b218888e
- `run.sh`, 929, 2dc3ab3447f87ea5acdc24d0276678958379f032b1c6c4185a00c95bfe5ea4f6
- `render.mjs`, 360, 016c48d87eb7ff73bfa5e6932c31d13b0ca2b19685b7bd1c7ce215c3492db615

Final tree: HEAD 56154908e3143d6ac209180151a2364cdbb627ba, nothing changed, `diff --exit-code HEAD` 0. The machine turn is released and nothing of mine still runs.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. The custodian looked by script at its pairs N-1, N-3, N-4 and the two of the README: each OLD text stands once in the file named, on the branch or on main, and each NEW text has the bytes and the hash given here. For N-2 the report gives the new words alone; the words they replace stand once on the branch.**
