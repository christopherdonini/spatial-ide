VERDICT: PASS WITH NOTES — v0.2, the words on two faults, narrow read at 27f244633, reviewer: only documents yes; fenced texts 18 of 18 once, as ruled; other lines changed 0; the human's texts the same yes; clauses true 92 of 92; sentences beside them that read untrue 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

cut/v0-2-the-words-on-two-faults @ 27f244633c8349dea0f64b4e2a5e2dcbac36fc1e. One commit, whose parent is 5269d9a982acefc4f533d79a2d8d5b84c9928d62. The worktree was clean when I started and when I finished. I read the records at D:/wt/read-main-5e327a02.

**Findings.** Correctness: none. Evidence: none. Documentation, must-fix: none. There are two notes, and neither blocks (at the end).

I ran nothing of the app. "Run" below is a tester's run, read in the filed reports. The runs' logs are outside my limits and I opened none.

## 1. Only documents: yes

| File | Added | Removed |
|---|---|---|
| KNOWN-LIMITATIONS.md | 22 | 3 |
| QUICKSTART.md | 3 | 1 |
| README.md | 4 | 2 |
| frontends/shell/MANUAL-WALKTHROUGH.md | 1 | 1 |

- That is 37 lines against the form's budget of 40, and four files of four.
- `git diff --name-only` over kernel, engine, protocol, renderer, frontends/shell/src, frontends/shell/src-tauri, docs, governance, scripts and state gives 0 names. So no code, test, ADR, form or string the app shows changes.

## 2. Each text once, with its bytes and hash

Script: `D:/wt-data/words-v02-narrow-1226/r/texts.mjs`. Each text was cut from the filed records and counted at the head. Each stands 0 times at the base and 0 times in the other three files.

| # | Ruling and item | Bytes | sha256 (12) | File | Found |
|---|---|---|---|---|---|
| 1 | -09 item 4, title of 115 | 146 | a0922f41e6f6 | KNOWN-LIMITATIONS | 1 |
| 2 | -09 item 4, paragraph of 115 | 1657 | 9140f5e86f8b | KNOWN-LIMITATIONS | 1 |
| 3 | -30 item 2, comment of 115, whole | 5047 | db012357173c | KNOWN-LIMITATIONS | 1 |
| 3a | -30 item 2, first change, inside 3 | 49 | 641598f3da6d | KNOWN-LIMITATIONS | 1 |
| 3b | -30 item 2, second change, inside 3 | 82 | 72bef23560f5 | KNOWN-LIMITATIONS | 1 |
| 4 | -25 item 7, line before 115 | 123 | 47f54c9cd611 | KNOWN-LIMITATIONS | 1 |
| 5 | -25 item 6, item 116, its four lines | 2730 | 4188c6bd1abf | KNOWN-LIMITATIONS | 1 |
| 6 | -09 item 5, pointer in item 7 | 146 | 663f4c52d1ff | KNOWN-LIMITATIONS | 1 |
| 7 | -09 item 5, pointer in item 97 | 87 | 5786c3bd1a4a | KNOWN-LIMITATIONS | 1 in item 97 |
| 8 | -09 item 6, pointer in item 68 (the same words as 7) | 87 | 5786c3bd1a4a | KNOWN-LIMITATIONS | 1 in item 68 |
| 9 | -09 item 5, row L3 | 290 | 9dbc647755e8 | MANUAL-WALKTHROUGH | 1 |
| 10 | -09 item 5, QUICKSTART | 261 | 8b8645e73eb5 | QUICKSTART | 1 |
| 11 | -30 item 1, paragraph under 39 | 97 | 219fd725e08c | KNOWN-LIMITATIONS | 1 |
| 12 | -30 item 1, whose words, 39 | 144 | f41b036b2e1c | KNOWN-LIMITATIONS | 1 |
| 13 | -30 item 4, whose words, item 7 | 153 | a8702293fe6e | KNOWN-LIMITATIONS | 1 under 7 |
| 14 | the same, item 97 | 153 | a8702293fe6e | KNOWN-LIMITATIONS | 1 under 97 |
| 15 | the same, item 68 | 153 | e2d1830e065a | KNOWN-LIMITATIONS | 1 under 68 |
| 16 | -18 item 1, sentence of item 100 | 247 | eae5a542703a | KNOWN-LIMITATIONS | 1 |
| 17 | -18 item 3, comment of item 100 | 699 | cbcd7862f0f1 | KNOWN-LIMITATIONS | 1 |
| 18 | -26 item 6, README | 304 | d60071666f1e | README | 1 |

- Every size and hash that a ruling states is met. For rows 4, 6 to 10 and 13 to 15 the rulings give no hash. Their words are those of the architect's filed draft (parts 2 and 3, and its point 4 to the advisor), which the reviewer signed.
- The script's line "rows not as wanted 2" comes from rows 7 and 8. They hold the same words, so a count over the whole file gives 2. Point 3 shows one in each item.
- **The two old README lines are gone:** 0 and 0 at the head.

## 3. Every other line is the base's: yes

Script: `rebuild2.mjs`. It takes the four base files, puts in only the texts of point 2 at the ruled places, adds the empty lines, and compares the result with the head byte for byte. Output:

```
KNOWN-LIMITATIONS.md rebuilt equals head: true 834d35c7b650 834d35c7b650 CR in head 0
QUICKSTART.md rebuilt equals head: true bad84462278d bad84462278d CR in head 0
README.md rebuilt equals head: true 1dd776cd6ac4 1dd776cd6ac4 CR in head 0
frontends/shell/MANUAL-WALKTHROUGH.md rebuilt equals head: true 9be3e702f52d 9be3e702f52d CR in head 0
old README lines at head 0 0
```

- **The places are those ruled.** In item 100 the sentence stands between the two sentences that ADV-2026-12-26-18 item 2 names. In item 68 the pointer stands after "unfilled again."
- In items 97 and 68 the line on whose words stands directly below the paragraph, as the draft says.

## 4. The human's texts: the same to the byte

- **Item 39:** at the base the whole item with its comment is 2510 bytes, sha256 0e4df9703aa6. At the head the item begins with exactly these bytes. The new paragraph and its line follow after an empty line.
- **Item 7:** 2554 bytes, sha256 fcfe6e408aac, with the same result. So all of it is unchanged, the human's sentences and the two that the item's comment names as not theirs.

## 5. The numbers: 110, 115 and 116 show under their own

- I had no renderer at hand, so this is by the rules of CommonMark and not by a rendering.
- **The line at column 0 is an HTML block that starts with a comment opening (type 2) and ends on the line that holds the closing mark.** It follows an empty line and is not indented to the content of the item before it. So it is no part of that item, and it ends that list.
- The next line, `115. ` or `116. `, therefore begins a new ordered list. An ordered list takes its start number from its first item.
- Without the line, 115 would continue the list of 110 and show as 111, as the ruling says.
- **No number is used twice.** By script there are 92 numbered lines at the base and 94 at the head, none twice, and the last five are 106, 107, 110, 115 and 116.
- The new comments hold no double hyphen inside, so a strict reader also takes them as comments.

## 6. Item 115's comment

**Whole: 5047 bytes, sha256 db012357173c29ed11e615923603198a9ae06d98d3492ee288aeaf99aafe86a2,** without the line feed after it. It equals the ruling.

**Every clause is signed at this head,** 25 rows and four sentences on authorship, signing and v0.1.0. I lean on the read again after the fifth twin, made at 5269d9a98. This piece changes no code, so that read holds here. Its two unsigned places now have the reviewer's own words.

I checked these again myself in the code of the branch:

- **What a Cancel does:** `relinquishOutstanding` cancels, empties the queue and clears no drawn tile. `relinquishFill` marks the stopped tiles, except those in `tilesEndedShort`. It makes no `cancelViewportDebounce` call.
- **What a plan does:** `onCameraChange` has free slots of 3 and a queue of 512. The answer of `applyTileViewportContext` goes to `setOverBudget(!fits, …)`, which is the only call that can clear the flag beside a new load.
- **What stops the queue:** `drainQueueIfRoom` returns under the flag.
- **The line:** `fillActivity`, `settledState` and `residencyStatusText`. The quoted sentence equals the code's template, once.
- **The remedy:** `submit`, `predicateTextToFilter`, `filter.apply` and `reissueUnrestricted`.
- **Names:** every symbol the comment names stands in the file it names (missing 0), and every record it names is on main.

**"no log of these runs prints the mark or the flag": signed.** For the two branch runs it rests on the first signing, which read both logs. For the run on main named just before it, it rests on the driver. The branch report lists its driver as a copy in which only the two lines for the checkout and the output folder changed, and its size is that of main's driver but for 8 bytes. That last link is an inference; I read no log of main.

**The title and the paragraph** are signed in the two filed signings. I found nothing against them in the code above.

## 7. Items 100 and 116

**Item 100, the sentence: true, 7 clauses of 7,** by the table of R2 in the development report. The app's own process reads 220.4, 362.9, 543.1, 761.7, 974.8, 976.7, 1051.4 and 1073.3 MB at the eight points, so every step goes up. The page's time origin changed before every open.

**Its comment: true, 11 clauses of 11.**

| Clause | Shown by |
|---|---|
| the advisor's wording under the delegation; not the human's words; ruled in -18 | the ruling |
| the architect's draft with the reviewer's change of words | -18 item 1, the signing report |
| one run of eight opens; on a build of release/v0.2 at 18036c1e | the report's R2 and its opening check |
| a script reloaded the window; the open through the hook, not the dialog | the report, "Interface" |
| the run showed no cause | the report, "What holds the memory, or why" stands under what is not shown |
| each clause signed against the logs and the code at 03ac70f5; the report on main | the signing report |

**No other sentence of item 100 reads untrue beside it.** "the rest of this item is about the second" is loose beside the new sentence. The signing says so and asks for no change, and I agree.

**Item 116: 32 clauses, all true, none that cannot be told.**

| Clause | Standing | Shown by |
|---|---|---|
| Title | true | run to eight opens; reading beyond |
| open again in the same window | true | run |
| the earlier map goes from the screen | true | code: `WorkingCanvas` has `key={admitted.dataset}` |
| the part that draws the window keeps much of that memory | true | run: renderer 1950.6 to 585.1 and graphics 1187.2 to 391.5 when the listeners went |
| up to eight opens in one window, every further one added more | true | R1, N1, N1b: every step up in both web view processes |
| release settings: about as much as the one before | true | N1, N1b |
| development build: less even steps | true | R1: renderer steps from about 342 to 595 |
| nothing on the screen tells of it | true | the same status line at every point |
| closing and starting again frees it | true | point 0 of each life is low |
| 2026-12-26, Windows, the same file | true | both reports |
| eight times on the development build | true | R1 |
| test hooks left in | true | `measure-build` feature |
| eight in one run of the app and four in another | true | N1, N1b |
| a hook opened the file, not the dialog | true | both reports |
| by reading: a different file; the dialog; Open project (3) | true | `DatasetHandle::mint` in each `open_dataset`; `runAdmitPath` serves both; `handleReopened` calls `handleAdmitted` |
| not tried: the list | true | both reports |
| comment: whose words; ordered in -19 item 5 and ruled in -25 item 6; the draft on main; the reviewer's change (4) | true | the rulings; the file is there |
| comment, by run at 18036c1e: the growth; the steps; the unchanged line; the low start (4) | true | both reports |
| comment: both reports on main | true | the files are there |
| comment: the same path, by reading | true | as above |
| comment: the holder, one for each canvas | true | contexts and canvases 4 to 1 after the three earlier listeners went |
| comment: no growth of the web view's processes in the reload runs | true | R2, R4: flat |
| comment: the app's own process is item 100's subject | true now | the sentence of item 100 is in this same commit |
| comment: no number of bytes, on purpose | true | the text |
| the line at column 0 | true | point 5 |

**It gives no number of bytes.** The canvas file has not changed since the runs, and App.tsx changed only in telling the session which view is shown.

## 8. Beside the new words

**No sentence of the four files reads untrue or says the opposite.** I searched all four for Cancel, the budget, memory, reopening, the `crs` key and a move after a Cancel, and read the items found. I did not read each file whole.

**The README pair, 5 clauses of 5 true:**

| Clause | Code of the branch |
|---|---|
| version 1.0.0 or 1.1.0 that declares EPSG:4326 opens | `PINNED_SPEC_VERSIONS`; `format_semantics`, the declared branch under a pinned version |
| so does one with no `crs` key | `format_semantics`, the absent-key branch |
| unless the open-time check finds coordinates that cannot be longitude and latitude | `sanity_check` and `convict_or_record`. It convicts only where the CRS came from the format's default, so the exception rightly hangs on this clause alone |
| no `id` column opens too | `admit_identity`, the session tier |
| unless it has its own `file_row_number`, in capitals or not | `own_row_number_column`, which ignores ASCII case, at the top level |

The other places I looked at with care:

- **QUICKSTART, section 2, and KNOWN-LIMITATIONS, item 2:** both say the same as the README pair.
- **Item 110, "A small pan or zoom loads what is missing":** it holds. By the code, the line of item 110 cannot stand while a stopped area is in view. After a Cancel `hasPlanned` is false and the "stopped" line stays, and an Apply clears every mark.
- **Items 98, 102 and 107:** each speaks inside its own case, as the first signing says.
- **Item 10, one dataset at a time, and the README, one file at a time:** both agree with item 116, which speaks of the earlier map's memory and not of an open file.
- **Row L3:** its first sentence is the old expectation. The note after it says "can instead", so the two agree. The steps, the "Judge" text and the verdicts are untouched.

**The pointers and item 39:** 5 of 5 pointers true, and item 39's sentence true in its 3 clauses (`viewportAfterResize`, then the plan of point 6). The four lines on whose words are true.

## 9. Neither tagged nor released: no new word says it is

- The new words give no date of a release, promise no repair and claim no speed.
- The dates in them are those of runs, sittings and approvals.
- "repair" stands only in item 115's comment, for the fifth repair, which is already on the branch.
- The README's sentence on "the last release" is the base's and is unchanged.

## 10. Posture, for this range

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, its commands and `capabilities/`: changes nothing.

## 11. The check

`node scripts/plan/verify-cites.mjs` in the worktree, in the background with `timeout 900`: **exit 0.** Its last line, verbatim: "verify:cites PASS — every rooted (in-tree) path:line reference across 3910 file(s) resolves. (265 loose reference(s) advised above.)" The output is in `r/cites.out`.

## Notes, neither blocks

- **N-1, QUICKSTART, "One case is a fault and not such a limit:".** It is true as "here is a case". A reader who takes it as "the only case" is misled, because items 97, 101 and 110 also tell of these lines showing where they mislead. It is not the human's wording. If the advisor wants it closed, this goes in its place, with no re-gate: "This case is a fault and not such a limit:". *Checked:* the case is item 115's, a fault by `drainQueueIfRoom` under a flag that the budget did not set, and the new words count nothing. It may also stay as it is.
- **N-2, item 116, "In the test runs, of up to eight opens in one window".** The two runs with a reload before each open are not among them, since their web view did not grow. The paragraph's own list of runs and the comment both make this plain. No change is needed.

## Departures

- My rebuild script failed twice on faults of its own: it cut an item at the wrong place, and it put the lines of items 68 and 97 under the comment instead of the paragraph. I mended my script, not a check. The result of point 3 is from `rebuild2.mjs`. The outputs of the earlier run are in `rebuild.out`.
- Two small read-only checks (the records named, and the symbols and the quoted line) ran as inline node and not from a file in `r`.
- One call held a pause of 6 seconds, which it did not need.
- One print, the first of the whole diff, was longer than the tool shows. I cut and reran it and did not open the saved copy.
- I removed one empty file of my own in `r`. Nothing in the worktree or in the checkout of main was changed.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-the-words-on-two-faults-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
