THE LIST OF MARKED STRINGS, ROWS 46 TO 91 at d56b60457: rows read 46 of 46; second column holds 46, differs 0; state (a) 43, (b) 1, (c) 1, no mark any more 0, not known 1; states that differ from the draft 1; rows not read 0.

Status: complete. "Second column holds" is about place and condition, not the draft's line numbers. Rows 57, 58 and 85 are counted (a) as the draft has them, but each has a doubt, set out below.

| No. | Shown by | Brought up by | State and record |
|---|---|---|---|
| 46 | as the draft | | (a) |
| 47 | as the draft | | (a) |
| 48 | as the draft | | (a) |
| 49 | as the draft | | (a) |
| 50 | as the draft | | (a) |
| 51 | as the draft | | (a) |
| 52 | as the draft | | (a) |
| 53 | as the draft | | (a) |
| 54 | as the draft | | (a) |
| 55 | as the draft | | (a) |
| 56 | as the draft | | (a) |
| 57 | as the draft | | (a), with a doubt the draft does not record (W11) |
| 58 | as the draft | | (a), same doubt |
| 59 | as the draft | | (a) |
| 60 | as the draft | | (a) |
| 61 | as the draft | | (a); string stands on main |
| 62 | as the draft | | (a) |
| 63 | as the draft | | (a) |
| 64 | as the draft | | (a) |
| 65 | as the draft | | (a) |
| 66 | as the draft | | (a) |
| 67 | as the draft | | (a) |
| 68 | as the draft | | (a) |
| 69 | as the draft | | (a) |
| 70 | as the draft | | (a) |
| 71 | as the draft | | (a); string stands on main |
| 72 | as the draft | | (a) |
| 73 | as the draft | | (a) |
| 74 | as the draft | | (a) |
| 75 | as the draft | | (c) `EMPTY_TABLE.rowAt` |
| 76 | as the draft | | (a) |
| 77 | as the draft | | (b) state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md, W11; row W11 of MANUAL-WALKTHROUGH.md names "the Export section's sentence" |
| 78 | as the draft | | (a) |
| 79 | as the draft | | not known (see below) |
| 80 | as the draft | | (a) |
| 81 | as the draft | | (a) |
| 82 | as the draft | | (a) |
| 83 | as the draft | | (a) |
| 84 | as the draft | | (a) |
| 85 | as the draft | | (a), with the draft's doubt (W11) |
| 86 | as the draft | | (a) |
| 87 | as the draft | | (a) |
| 88 | as the draft | | (a) |
| 89 | as the draft | | (a) |
| 90 | as the draft | | (a) |
| 91 | as the draft | | (a) |

**Symbols checked**
- Rows 46, 47: `ACTIONS` entries `layer.revealStyle` and `layer.revealTable` (layout/actionRegistry.ts); the label is drawn in `CommandBar`'s candidate list. `StudioLayout` makes them available when a dataset is open.
- Rows 48 to 56: `ClauseCards` (slot `section.filter`, App.tsx) and `clauseResultLine`. `CommandBar` also draws these lines after `/filter`.
- Rows 57, 58: `lastClickLine` in `FeatureTab`, when `lastClick.kind` is "feature"; `keptPinned` null gives row 57, otherwise row 58.
- Row 59: `ACTIVITY_TABS` (layout/contributions.ts), drawn by `StudioLayout`.
- Rows 60, 62 to 64: `TableTab` (slot `activity.table`); row 62 on Filtered with `exportHeld`, rows 63 and 64 while `snapshot.phase` is "loading".
- Row 61: `TableTab` passes it as `label` to `TableGrid`, which sets it as `aria-label`. The line now also passes `notes`; the string is there.
- Rows 65 to 70: `tableLine` (table/tableSource.ts), by phase and `TABLE_MAX_ROWS`.
- Rows 71, 72: `selectionLine` (table/tableScope.ts). The file exists on main and row 71's string stands in it.
- Rows 73, 74: `capturedText` (table/TableTab.tsx).
- Row 75: `EMPTY_TABLE.rowAt`; its callers found are `TableTab`'s `cellAt` and `buildCategoryCases`, whose loop is bounded by `snapshot.count`. `EMPTY_TABLE.count` is 0. I did not read `TableGrid`'s own row loop.
- Rows 76, 77, 82 to 91: `PublishPanel` and `PublishControls` (slot `section.export`), with `scopeChangedMessage` and `scopeRefusal` for row 85.
- Rows 78 to 81: `row_scope_sentence`, `filter_scope_sentence`, `OUTCOME_SUMMARY`, `PLAIN_CLASS_WORDS` and `compose_summary` (src-tauri/src/publish.rs).

**Differences and doubts**
- No place or condition differs. One note on rows 76 and 77: the draft says "always shown", and that holds inside the Export section; the section's body is drawn only once its disclosure is open (`expanded`).
- Row 79 (draft (a)): the human's message of 2026-12-11 reads "approved ADV-2026-12-11-01 and approved ADV-2026-12-10-42" (state/directives/2026-12-11-the-humans-message-adv-2026-12-11-01-and-adv-2026-12-10-42-approved.md). The advisor's ruling ADV-2026-12-11-10, which is not the human's word, says this approval has the sentence built, and calls it the advisor's words, a marked placeholder until the human's sitting. What is missing is the approved draft itself (the consult of 2026-12-10 that the message names), which is outside what I was given to read. So I cannot say whether the approval accepted the words.
- Rows 57, 58: the draft cites the block (v) answer that holds them until the wording changes. It does not mention that row W11 also names "the Feature tab", and that the block (vi) answer of the same day reads "W11: Keep the other strings and Console rows." Whether that covers these two lines I cannot tell.
- Row 85: row W11 names "its refusal when the scope changed", so that part of the draft is confirmed. The draft says the words now in the code were ruled after the human's answer; I did not check that.

**The human's messages of 2026-12-18, for rows 1 to 91**
I searched the files named state/directives/2026-12-18-the-humans-* for words taken from the strings, and for "keep", "strings" and "wording". It was a word search, not each whole string. I saw no acceptance of, or new words for, any marked string. The closest hits are two messages saying that the human's own block (vi) wordings had no plan node (this bears on rows 7 and 8, whose marks are now gone), and one naming "strings I have already worded" as a kind of light-lane piece. This changes nothing in the report on rows 1 to 45.

**Other searches**
- In the human's message and sitting files, a search for the openings of many of rows 46 to 91 found only row 79's sentence, inside the ruling above (its file name contains "the-humans"). The other hits were not these strings.
- In MANUAL-WALKTHROUGH.md, the marked quotes of these rows that I saw are in row texts that tell the sitter what to look for. I saw no human answer to them. That search was capped at 30 hits, so it may not show all.

**Files read**
All under D:/wt/read-main-d56b6045. Some were read in part, or only searched.
- state/consults/2026-12-18-platform-drafts-list-of-marked-strings.md
- D:/wt-data/marks-1227/compare.txt
- frontends/shell/src: App.tsx, layout/actionRegistry.ts, layout/contributions.ts, layout/StudioLayout.tsx, command/CommandBar.tsx, filter/ClauseCards.tsx, feature/FeatureTab.tsx, table/TableTab.tsx, table/tableSource.ts, table/tableScope.ts, table/TableGrid.tsx (search), style/categoryCases.ts, publish/PublishPanel.tsx
- frontends/shell/src-tauri/src/publish.rs
- frontends/shell/MANUAL-WALKTHROUGH.md (searches)
- state/directives: searches, the 2026-12-11 message and ruling named above, and the sitting answers

REPORT PATH: state/consults/2026-12-27-the-list-of-marked-strings-on-main-rows-46-to-91-evidence-reader.md

No call was refused.

---

*Filed by the custodian as the evidence-reader gave it, unchanged.*
