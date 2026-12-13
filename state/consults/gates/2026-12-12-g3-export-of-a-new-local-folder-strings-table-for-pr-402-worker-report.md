# G3 (cut/g3-export-of-a-new-local-folder): the strings of the human's sitting against PR 402, worker report

*Filed by the custodian before the merge request (ADV-2026-12-12-06 item 3). The report of the worker (Sonnet), read only: the table of ADV-2026-12-06-40 item 4 for PR 402, which the advisor asked for by a session message of 2026-12-12; ADV-2026-12-12-06 rules on it; by the facts script its first call was at 2026-12-12T03:50:16.087Z and its last at 2026-12-12T03:57:23.345Z, on claude-sonnet-5-5 alone, its calls Bash 78, Write 6, SubagentHandback 1; the 39 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T03:58:04Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (9501 bytes, sha256 8796914f4eed7c015dcf7be38c2e5dd3936abea9600766ac1baf1f1a6584198c). Nothing is changed. The custodian checked the merge commits it names. The words-diff of rows G1 and G8 in its session message to the advisor was the custodian's own.*

---

G3 STRINGS TABLE AT 4f1eb71a: strings 68 (plus 1 extra row, the project's session sentence of ADV-2026-12-06-19 item 2); placed at MAIN 66 of 68; places W changes 4 places in 2 strings (N1, Y4); removed with the dialog 1 (N1, by symbol); pieces merged 1 of 7

Commits: MAIN 3e34e9a3a8bd, W 4f1eb71ae3e0, BASE 6ae28e782e09 (merge-base by script). `cat-file -e MAIN` exited 0. Nothing was written to any repo. Everything below is paraphrase unless a file is named. Every verbatim text is in the evidence files, copied by script.

EVIDENCE FILES, all in D:/wt-data/g3-strings-1212/w:
- w-01d-extract.mjs wrote w-01-strings.json.
- w-02-places.mjs wrote w-02-places.json. w-02c-segments.mjs wrote w-02c-segments.json.
- w-03b-touch.mjs wrote w-03b-touch.json.
- w-04-dialog.mjs wrote w-04-dialog.out.
- w-05-pieces.mjs wrote w-05-pieces.out. w-06-strict.mjs wrote w-06-strict.out.
- w-07-tables.mjs wrote w-07-table1.md, w-07-table1-compact.tsv and w-07-table2.md.

TABLE 1, the strings (evidence: w-07-table1.md for the verbatim New and Old text and every place; w-07-table1-compact.tsv; w-02-places.json; w-02c-segments.json)
Method: each string's fragments were copied by script from its source, then searched with `git grep -n -F` at MAIN. Paths under state/, governance/ and docs/ are excluded. Segment fragments (sentence pieces) were added because many source strings span lines.
- N1 (G-N1). New words from the ADV-14 item 2 text block, without "current". Old words from the sitting script's N1 bullet. Places: publish.rs lines 79-80, types.ts line 133 (source files); export-view.mjs lines 25 and 27 (recorded comments); MANUAL-WALKTHROUGH.md row G8, line 340. By symbol, the dialog shows it at PublishDialog.tsx lines 267-269 (see Table 2).
- N2, N3, N4, N5, N6, A3-Extent (G-N2). New and Old text copied from the sitting script. All 6 are placed. N2 is in OpenDuringExportAsk.tsx lines 40-41. N3 is in ToolSwitch.tsx and its test. N4 is in CommandBar.tsx. N5 is in stepRecorder.ts and its test. N6 is in wkb.rs. A3 is in DescribeSummary.tsx lines 52-53, the walkthrough and fixtures.test.ts.
- Y4 (G-Y4). New words from the block (iii) answers. The Old span came from the evidence-reader part 2 table, a document none of the four sources names. Places: PublishPanel.tsx line 71, PublishPanel.test.ts line 429, App.selection.test.tsx line 772, walkthrough row G1 line 333.
- W1, W2 (G-ST). New words from block (iii). Old words copied from the status-line architect draft. W1 has 5 places and W2 has 4.
- C-1, C-2 (G-ST), the two status sentences. New and Old words copied from ADV-2026-12-06-08 items 2 and 3. Both are placed. C-2 has 11 places in 5 files.
- ST-project (extra, not among the 68). The words of ADV-2026-12-06-19 item 2. NOT PLACED: it does not exist at MAIN. Fragments searched: the whole sentence and its segments; the full list is in w-02c-segments.json.
- AC10 nineteen, numbers 1-6 and 8-20 (G-AC10). New words from the block (iii) answers; Old spans from the evidence-reader part 2 table, not a named source. 17 are placed. Wordings 13-20 are in the 8 fixtures under protocol/skp/tests/data and in the kernel and tests. AC10-4 and AC10-6 are NOT PLACED. Fragments searched for AC10-4 were "No value recorded" as New, with no Old span given. Fragments searched for AC10-6 were the New sentence pieces, with no Old span given. Both have 0 hits at MAIN. ADV-2026-12-06-40 item 3 already says their old words are found nowhere.
- Part AD seventeen (G-AD). Old and New copied from the architect draft section 2. String 15's New is the human's own words, copied from the directive file. All 17 are placed. Note on 15: MAIN's line (reopenNotices.ts line 106) holds text-id's words, which are neither the old nor the new words. Text-id merged as PR 400.
- Block (v) twenty (G-V). Old and New copied from the ADV-2026-12-06-06 listing. All 20 are placed by their New lines: FeatureTab.tsx 12, ToolSwitch.tsx 2, StudioLayout.tsx 6. Row 185's line at MAIN is `aria-label="Attention" hidden={!attentionHasItems && attentionOthers === 0}`: the mark is gone and another piece changed the hidden clause.

TABLE 2, the places W changes (evidence: w-07-table2.md, w-03b-touch.json; the MAIN text and W text of each are copied there)
W changes 4 places in 2 strings, and no others. By file: export-view.mjs lines 25 and 27 are removed-and-rewritten comment lines. MANUAL-WALKTHROUGH.md line 340 is row G8. Line 333 is row G1.
- N1: export-view.mjs lines 25 and 27. MAIN holds the observation at 5b191110 and W holds the observation at 1b9f03c9 (the "prompt" wording became "summary"). Both still carry the old N1 words.
- N1: row G8 at line 340. MAIN says to read the approval dialog and cancel it. W says "read the summary ... dismiss the picker with its own Cancel". The row still mentions the N1 sentence.
- Y4: row G1 at line 333. The row holds Y4's words in both versions; the changed lines are copied in w-07-table2.md.
- Moved, not changed (words identical, lines move with the file; the list is in w-07-table2.md). N1 moves from publish.rs lines 79-80 to 62-63 and from types.ts 133 to 102. Y4 moves from PublishPanel.tsx 71 to 93, PublishPanel.test.ts 429 to 423, and App.selection.test.tsx 772 to 784. N2, A3 and AC10-2 stay in place.
- No other string has a place in a changed file that W edits on a line holding its words. W adds no New words of any string anywhere (wAdds empty for all 68).
- REMOVED WITH THE DIALOG: PublishDialog.tsx and PublishDialog.test.ts are absent at W. No string's words are in them as text. The only string-bearing place is N1, by symbol: PublishDialog.tsx lines 267-269 (`prompt.filter_scope`) and PublishDialog.test.ts line 50 (`filter_scope: null`). The item of ADV-2026-12-06-11 that takes it is item 7, which begins "7. **What goes.** The approval dialog, its expiry sentence, ..." (copied by w-04-dialog.mjs, output in w-04-dialog.out), with item 1 ("No phrase is typed and no second confirmation follows"). At W the sentence is shown in PublishPanel.tsx lines 643 and 650.
- A "W changes none" line is false here: the script output above shows 4 touched places (w-07-table2.md: "Touched places: 4").

TABLE 3, the strings pieces (evidence: w-05-pieces.out, w-06-strict.out)
Matching: I looked at first-parent merges of MAIN for the branch or PR names in the sources, at refs and worktrees for strings-piece branches, and at whether each group's whole New text is at MAIN in product files. PLAN.yaml at MAIN was read for the nodes of PR 395 and PR 399; no PLAN node or branch name for G-ST, G-N1, G-AD, G-Y4, G-N2 or G-AC10 was found.
- G-ST: NOT merged. No branch or merge was found. The whole New text of all 5 is at MAIN in 0 product files.
- G-N1: NOT merged, same finding. 0 of 1.
- G-AD: NOT merged, same finding. 0 of 17. Text-id's PR 400 merged as d2ddf04c and carries its own line for string 15, not the human's words.
- G-Y4: NOT merged. 0 of 1.
- G-N2: NOT merged. 0 of 6.
- G-AC10: NOT merged. 0 of 19.
- G-V: MERGED, in two merges. PR 395, merge db1d2b65, branch cut/p6-marks-feature-tab-and-tool-switch, is the fourteen rows. ADV-2026-12-06-40 item 2 names PR 395 as "merged today". PR 399, merge 6b07042b, branch cut/p6-marks-studio-layout, is the six StudioLayout rows. I matched PR 399 by branch name and its PLAN title, "The six P6 marks of StudioLayout.tsx go", not by a source ruling. Check: 20 of 20 New lines are at MAIN, 19 as whole lines and row 185 with its hidden clause changed.
- Worktrees on D:/wt exist for the G-V-unrelated held branches only; none is a strings-piece branch.

FILES READ, all through `git show` or `git grep` at MAIN (W and BASE for diffs):
- The four named sources.
- The ADV-12-06-14 draft's named documents: state/drafts/2026-12-05-part-ad-seventeen-strings-full-form-architect-draft.md; the human's answers for blocks (ii) and (iii); state/drafts/sitting-script-2026-11-24.md (lines 140-250); the ADV-2026-12-06-06 listing consult; ADV-2026-12-06-08 and ADV-2026-12-06-19; the status-line architect draft (grepped for W1 and W2's old words); ADV-2026-12-05-46.
- The evidence-reader parts 1 and 2 and the custodian's strings table (the last three are not in the four named sources; part 2 supplied the old spans for Y4 and AC10).
- ADV-2026-12-11-01's draft on string 15 (a quick read).
- governance/PLAN.yaml (copied to w-00-plan-main.yaml).

DEPARTURES FROM THE BRIEF:
- Y4 and AC10's old-words spans came from the evidence-reader part 2 table, a document the four sources do not name. Marked in Table 1.
- w-03-touch.mjs was edited in place by a sed before I copied it to w-03b-touch.mjs. I did not re-run it, so its earlier output w-03-touch.json is from a run that read the older fallback file and is not used. w-03b is the file of record. w-01-strings.json was written by w-01b, w-01c and w-01d in turn; the last (w-01d) is the one every later script read.
- "git worktree list" printed other folders' paths under D:/wt; I read nothing in them.
- ST-project is an extra row that is not among the 68.
- The segment fragments for AD-15 are broad (27 hits); AD-15's real place is reopenNotices.ts line 106 (text-id's words).

REPORT PATH: state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-strings-table-for-pr-402-worker-report.md

Pre-gate self-check: interfaces read: git object store only. Completion claims: each points to a named file in w. User-facing messages: none emitted. Required tests: none, no code. I ran as Sonnet 5.5. No context handoff.

No call was refused.
