SIGNED: item 112's sentence on run R3: clauses true 10 of 11; pairs 3; other sentences untrue beside it 0
Reviewed: cut/dates-filtered-step-2 @ dc967c0245412152812fbaeac0fa642d693dd9d0 (item 112 at that head, against line-new.txt, 2107 bytes, sha256 8d88baf79a1e139e16bc58c51c5f3a254f785f7f08deb3df9af7ab55e0753cff, as named in the brief)

**My signature covers the paragraph with P1 applied.** P1 repairs the one clause that is not true. P2 and P3 only make it clearer and may be left out. The words are the custodian's draft, not the human's, so they go in with no new gate.

line-old.txt stands once in KNOWN-LIMITATIONS.md at this head. The diff shows F4's change and the new sentences at the end, and nothing else.

## 1. Clause by clause

Checked against report-r3.md and the values in t-06-run1-result.json.

| # | Clause | True? | Shown by |
|---|---|---|---|
| 1 | "In that run," a date literal or a function was not tried, no bundle, no time of day, no timestamp (F4) | yes | The report of 2026-12-25 names one filter, `d > 0`, and no export. The generator writes only `id`, `geometry`, `d`, `zone` and `bbox`. |
| 2 | On 2026-12-26 the app was run again on Windows | yes | result file dated 2026-12-26 19:46; one start |
| 3 | "on the same file of 16 rows" | yes, may be said | see below |
| 4 | filters typed in the Filter section, read back in the Table | yes, loosely worded (P2) | typed by keyboard, applied with the button; rows read from the grid. It was the rows that were read, not the filters. |
| 5 | `… AND zone = 'a'` gave the four rows that fit | yes | step a: ids 9, 11, 13, 15. By the stored days, exactly the rows of zone a on or after 2024-03-15. |
| 6 | the three texts were each refused with a message | yes | steps b, c, d, each with its text and code |
| 7 | the filter applied before stayed | yes | steps b, c, d: the "Applied:" line and the four rows are those of step a |
| 8 | the `FILTER` text was taken with no message | yes | step e: no refusal, no alert, no line under the card; the status texts say nothing of the dropped part |
| 9 | gave seven rows, those of the other zone among them | yes, but can be misread (P3) | step e: ids 9 to 15; 10, 12 and 14 are zone b. The file has eight rows of zone b, so "those of the other zone" can be read as all of them. |
| 10 | "Of the comparisons only `>=` was tried in the app" | **no** (P1) | `d > 0` was tried in the app on 2026-12-25, and the same paragraph says so ("compared it with a plain number"). `zone = 'a'` was tried in step a. |
| 11 | `BETWEEN`, `IN` and the other spellings were not | yes | the report's list of what was not run; true once clause 10 is tied to that run |

**The same file.** The two copies have the same content: the filed report of 2026-12-25 gives date-column.parquet as 6911 bytes, sha256 8cfdbf456e1b8dcf5bf1bdf9a3d157a9c3240c6106cfad1b5a648da95c543b0e. This run's file has the same size and hash; I computed the hash again. Between a05e8d5b2 and this head, engine/src/fixture.rs changed only in one doc comment. I did not open the copy in D:/wt/dates1-build-1224, which is outside my limits.

## 2. Other sentences beside the new ones

**None reads untrue.**
- **Item 112, the body.** The run agrees with it:
  - a refused filter leaves the earlier one in place;
  - plain text and a function are refused;
  - the `FILTER` text filters as `d >= date('2024-03-15')` does.
- **Item 112, the paragraph.** "the app was not run on these files" speaks of the files of 2026-12-24, and "both were refused; that was before a filter could take a date" carries its own date. Both stand.
- **Items 3, 9, 45, 58, 59, 104 and 111:** no conflict. Item 45 fits the run: each applied filter became one card, marked as used on its own.

**One place in the source comment is now behind** (Documentation, not visible to a user). It lists "that nothing of a refused filter is applied" under *Rests on reading alone*, and names only the run of 2026-12-25. Suggested addition, before the closing ` -->` of item 112's comment:

`The sentences on the run of the app of 2026-12-26 rest on the tester's report of that run, made at dc967c0245412152812fbaeac0fa642d693dd9d0 (state/consults/gates/2026-12-26-dates-filtered-step-2-run-r3-at-the-final-head-tester-report.md). It also shows, for three refused filters on a date column, that the filter applied before stays; that nothing is applied of a refused filter whose other conditions could be rests on reading still.`

The number of the ruling that takes these words is yours to add.

## 3. A wrong act, and what could go

- **No wrong act that I can see.** The one text a user should not copy, the `FILTER` form, is shown with its bad result, and the body gives the right form.
- **Nothing should go.** The last sentence is needed: without it a reader could take `BETWEEN` and `IN` as tried in the app.

## 4. The pairs

Each OLD stands once in line-new.txt, each NEW not at all.

**P1, needed.**
- OLD: ``Of the comparisons only `>=` was tried in the app;``
- NEW: ``Of the comparisons with a date only `>=` was tried in that run;``
- Checked: steps a, b, c and e each compare `d` with a date by `>=`. Step d compares a function's result with a number, and `zone = 'a'` compares text.

**P2, for clarity.**
- OLD: `typed in the Filter section and read back in the Table.`
- NEW: `typed in the Filter section and the rows read in the Table.`
- Checked: the driver types into the Filter field and reads the grid's rows.

**P3, for clarity.**
- OLD: `those of the other zone among them.`
- NEW: `three of them from the other zone.`
- Checked: ids 10, 12 and 14 in step e.

The paragraph after the pairs, made in memory; like yours, it has no newline at the end:

| Pairs applied | Bytes | sha256 |
|---|---|---|
| P1 alone | 2120 | 3838d769f262ed986041495262a357ddc46288ae6278f95d97b48a2026966014 |
| P1, P2, P3 | 2123 | d26bd6cca87e22c9c8b0d5ebafadfb1882131954d1adec2fcc2f176071aaab55 |

## Not checked
- I did not compare F4's change with the pair in my own first report, which is outside this job's folders. I checked the changed words against the run of 2026-12-25 instead.
- I did not view the pictures or read the driver's log; the values come from the report and the result file.
- Nothing was built, tested or started, and I wrote no file. The worktree is unchanged: porcelain empty, HEAD as above.

REPORT PATH: state/consults/gates/2026-12-26-dates-filtered-step-2-the-sentence-of-item-112-on-run-r3-signed-reviewer.md

No call was refused.

---

The custodian's note, not the reviewer's words: filed as the reviewer gave it. All three pairs are taken into the custodian's draft.


