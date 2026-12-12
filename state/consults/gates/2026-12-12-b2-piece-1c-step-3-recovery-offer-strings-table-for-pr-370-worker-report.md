# PR 370 at b6681e74: the strings table of ADV-2026-12-06-40 item 4, the worker's report

*Filed by the custodian. The report of the worker (Sonnet), the strings table of ADV-2026-12-06-40 item 4 for PR 370 at b6681e74 (Amendment 88 item 13); by the facts script its first call was at 2026-12-12T16:37:21.346Z and its last at 2026-12-12T16:44:30.647Z, on claude-sonnet-5-5 alone, its calls Bash 68, Write 6, Edit 2, SubagentHandback 1; the 34 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T16:45:17Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (12494 bytes, sha256 490ab08fa81e2906c76f509141eff8d33446ce8b7790d2e75f91d6d00a43bf84). One change by script, and no other: each of its 2 cites of a path under a top-level folder followed by a colon and a line is written as the path, a comma and the line.*

*By the worker's scripts over `git diff f2156722...b6681e74`, the branch changes none of the places that hold the strings of approved ADV-2026-12-06-14. The custodian read two of its outputs in the worker's evidence folder before filing: the first line of w-03-touch.out is `{"not-touched":225}`, and w-04-crosscheck.out counts 6458 changed lines with no fragment among them, the same 6458 lines as Amendment 88 item 3's whole. G-V is the one group on main. The worker's departures go to the daily batch. The report is filed as it came.*

---

PR 370 STRINGS TABLE AT b6681e74: strings 68 (plus 1 extra row, the project's session sentence); placed at MAIN 66 of 68; places W changes 0; pieces merged 1 of 7

Everything below is paraphrase unless a file is named. The verbatim text of every string, New and Old, copied by script, is in w-17-table1-verbatim.md.

COMMITS (by script). MAIN 4ce138e6, W b6681e74, BASE (merge base) f2156722. `cat-file -e` exited 0 for both. No git command that writes was run, and nothing outside D:/wt-data/370-strings-1212 was written.

EVIDENCE FILES, all in D:/wt-data/370-strings-1212/w:
- w-01b-extract.mjs wrote w-01b-strings.json, the 69 rows. w-02-place.mjs wrote w-02-places.json and w-02-places.txt, the git grep -n -F places at MAIN with the fragments used.
- w-03-touch.mjs wrote w-03-touch.json, w-03-touch.out and w-03-wadds.json. w-04-crosscheck.mjs wrote w-04-crosscheck.out. w-05-control.out, w-06-hunks.out and w-15-stat-on-place-paths.out hold the other checks of table 2.
- w-07-crosscheck-main.out and w-08-crosscheck-main-product.out compare BASE with MAIN.
- w-09-merges.txt, w-10-plan-main.yaml, w-11-branches.out, w-12-log-strings.out, w-13-merge-grep.out and w-18-plan-nodes.txt hold table 3.
- w-16-table.mjs wrote w-16-table1-compact.md. w-17-verbatim.mjs wrote w-17-table1-verbatim.md.

TABLE 1, the strings (full place lists with the matching fragments: w-02-places.txt and w-02-places.json)
Notation: file:line is at MAIN, "s/" means frontends/shell/src/ and "fs/" means frontends/shell/. o means the old words, n the new words, b a fragment common to both.
- N1 (G-N1): fs/MANUAL-WALKTHROUGH.md:340 o (row G8), fs/e2e/export-view.mjs:25 and 27 o, fs/src-tauri/src/publish.rs:62-63 o, s/publish/types.ts:102 o, KNOWN-LIMITATIONS.md:115 o (item 8). The approval dialog is gone at MAIN (PR 402); the sentence's symbol FILTER_SCOPE_SENTENCE is listed in w-14-n1-symbol-main.out.
- N2 (G-N2): s/feature/OpenDuringExportAsk.tsx:40-41 o. N3: s/feature/ToolSwitch.tsx:22-23 o and ToolSwitch.test.tsx:70-71 o. N4: s/command/CommandBar.tsx:37 o. N5: s/workspace/stepRecorder.ts:85 o and stepRecorder.test.ts:62 o. N6: engine/src/wkb.rs, line 303 o. A3-Extent: s/admission/DescribeSummary.tsx:53 b, fs/MANUAL-WALKTHROUGH.md:162 b, s/skp/__tests__/fixtures.test.ts:189 b. The old Extent words span two lines, so only "not established at open" matched.
- Y4 (G-Y4): s/publish/PublishPanel.tsx:93, PublishPanel.test.ts:423, s/App.selection.test.tsx:784, fs/MANUAL-WALKTHROUGH.md:333, all old words. The Row scope sentence of Y4 has no answer line in block (iii), so I made no row for it.
- W1 (G-ST): s/residency/residencyStatus.ts:452, candidateArmSession.refusal.test.ts:52, residencyStatus.test.ts:586, s/App.streamFailure.test.tsx:160, all o. W2: residencyStatus.ts:459, candidateArmSession.refusal.test.ts:53, residencyStatus.test.ts:587, all o.
- C-1 (G-ST): s/residency/residencyStatus.ts:487 and :353 (comment), plus 30 more places: the walkthrough rows K3, L1, L6, M7, M15, M16, QUICKSTART.md 63 and 65, KNOWN-LIMITATIONS.md:107, e2e/layout.mjs:424, open-fills-fit-view.mjs:70, regression.mjs:2011, tests and comments. The matching fragment "features in view" is common to old and new, so the count of 32 is generous. C-2: residencyStatus.ts:492 o, residencyStatus.test.ts at lines 34, 79, 86, 135 and 171, candidateArmSession.refusal.test.ts:58, walkthrough rows K2, L6 and M7, KNOWN-LIMITATIONS.md:108, QUICKSTART.md:64, and spikes/residency-debt-fix-live-probe (2 files, a spike).
- ST-project (the extra row, ADV-2026-12-06-19 item 2): NOT PLACED. Fragments searched: "The map couldn", "t load data from this file", "To try again, open another file or project, then open this project again." Each has 0 hits.
- AC10-1: s/feature/FeatureTab.tsx:57 o. AC10-2: FeatureTab.tsx:58 o and s/App.tsx:845 o. AC10-3: FeatureTab.tsx:64 o, FeatureTab.test.tsx:247 o, fs/MANUAL-WALKTHROUGH.md:2042 o. AC10-4: NOT PLACED; the source gives no old words, and "No value recorded" has 0 hits. AC10-5: App.tsx:845 and FeatureTab.tsx:58, the two share one old span (this assignment follows evidence-reader part 2). AC10-6: NOT PLACED; the source gives no old words, and the three New fragments searched ("Inspected the clicked feature using attribute values already loaded with the map", "This affects only the current view", "No request was sent to the kernel, and there is no equivalent API command.") have 0 hits. AC10-7 stands and has no row.
- AC10-8: s/canvas/decodeBatch.ts:86 o. AC10-9: decodeBatch.ts:129 o. AC10-10: s/attributes/values.ts:48 o. AC10-11: s/canvas/HoverReadoutView.tsx:43, FeatureTab.tsx:111, FeatureTab.test.tsx:224, fs/MANUAL-WALKTHROUGH.md:2042, all o. AC10-12: the same four.
- AC10-13 to 20: the old messages sit in engine/src/attributes.rs (lines 261, 243, 247-248, 274, 232, 208, 488) and in the eight fixtures under protocol/skp/tests/data, all at line 3 (type_not_admitted also at line 7). Also kernel/src/skp.rs, line 1796 (AC10-18), fs/e2e/filter.mjs:33, fs/e2e/filter-panel.mjs:48 and s/App.test.ts:790 (AC10-17, test strings with a different column name). AC10-14, 16, 17 and 19 also match engine/predicate.rs, addressability.rs, dataset.rs, descriptor.rs and similar by generic fragments ("is not addressable", "over the declared ceiling"). Those are noise and are not the string.
- Block (v) twenty, rows 165-167, 170-180: all n at MAIN, no old mark left: s/feature/FeatureTab.tsx lines 52, 53, 54, 101, 118, 122, 156, 158, 171, 174, 177, 192 and s/feature/ToolSwitch.tsx lines 46 and 65. Rows 182-187: s/layout/StudioLayout.tsx lines 317, 374, 386, 388, 403, 448, with StudioLayout.words.test.tsx at lines 60 and 62-65 (n) and RECORDED MUTATION comments at 43-46 (o).
- Part AD seventeen, all in s/project/reopenNotices.ts and all old words: AD-1 line 30; AD-2 34; AD-3 41; AD-4 42 (also fs/e2e/reopen.mjs:401 and walkthrough row G13, line 344); AD-5 43 (also reopen.mjs:402); AD-6 68; AD-7 69; AD-9 79; AD-10 81; AD-12 94; AD-18 114; AD-19 116; AD-20 123; AD-21 131. AD-23 is s/project/saveProject.ts:34 and AD-25 is saveProject.ts:38. AD-15 is reopenNotices.ts:106 plus fs/e2e/admission-remediation.mjs:103 and walkthrough row AH8, line 2197. The words at those lines are text-id's ("The open was tried with the claims the project..."), neither the old nor the new words. The other 9 AD-15 hits are other notices that start with the same generic sentence.
- The table's 68 rows: N1, N2 to N6, A3 (7); Y4, W1, W2 (3); AC10 (19); block (v) (20); Part AD (17); C-1, C-2 (2). Placed 66; not placed: AC10-4, AC10-6.

TABLE 2, the places W changes (evidence: w-03-touch.out, w-03-touch.json, w-04-crosscheck.out, w-15-stat-on-place-paths.out)
W changes none of the places. Script output (w-03-touch.out): {"not-touched":225}. All 225 places of the 69 rows are classed not touched: the MAIN line's text is in BASE and in W and is not in the removed lines of git diff BASE W.
- Cross-check, independent (w-04-crosscheck.out): "changed lines in diff: 6458 fragment-hits in changed lines: 0". Every fragment of every string, 8 characters or longer, was searched in all changed lines of git diff BASE W, and none matched.
- Positive control (w-05-control.out): the same diff holds 19 changed lines with "RecoveryOffer", so the diff text was read.
- W changes 6 files that hold places: KNOWN-LIMITATIONS.md, fs/MANUAL-WALKTHROUGH.md, fs/e2e/README.md, s/App.tsx, s/admission/formatRefusal.ts, s/residency/candidateArmSession.ts. None of its hunks removes a place line (hunk headers in w-06-hunks.out). W deletes no file. A stat of git diff BASE W over the product folders of the places (publish.rs, publish/, wkb.rs, feature/, command/, workspace/, residencyStatus.ts, reopenNotices.ts, layout/, canvas/, attributes/, engine attributes.rs, kernel skp.rs) is empty (w-15, 0 bytes).
- BASE against MAIN (w-08-crosscheck-main-product.out): in product paths main changed only 13 lines after BASE, with 0 fragment hits. No place was changed by main after BASE: every MAIN place line is also in BASE. The marks pieces and PR 402 are already in BASE, so W's tree carries the same words as MAIN at every place. The question of a place changed only because main changed it does not arise.
- W adds no lines carrying any fragment (w-03-wadds.json is empty).

TABLE 3, the strings pieces of ADV-2026-12-06-40 (evidence: w-09-merges.txt, w-10-plan-main.yaml, w-18-plan-nodes.txt, w-11-branches.out)
Matching: the sources give no branch names for the groups. I matched by PLAN.yaml nodes at MAIN (their ids, titles, status, evidence), by `git log --merges --first-parent MAIN` (25 merges since 2026-12-04), by `git branch -a --list` patterns, and by whether the group's New words are in product files in table 1.
- G-ST: NOT merged. The node strings-g-st-status-line-words is status proposed with its form committed. A branch origin/cut/strings-g-st-status-line-words exists at 6046716c, 3 commits not on MAIN, not an ancestor of MAIN. The node strings-g-st-project-sentence-after-a-reopen is proposed with no form.
- G-N1: NOT merged (node strings-g-n1-filter-scope-sentence, proposed, gate none; no branch).
- G-AD: NOT merged (node strings-g-ad-part-ad-seventeen-strings, proposed; no branch). The text-id PR 400, d2ddf04c, is not a strings piece.
- G-Y4: NOT merged (node strings-g-y4-current-view-reason, proposed).
- G-N2: NOT merged (node strings-g-n2-n2-to-n6-and-the-extent-row, proposed).
- G-AC10: NOT merged (node strings-g-ac10-wordings-and-kernel-refusals, proposed).
- G-V: MERGED, in two merges: PR 395, db1d2b65 (cut/p6-marks-feature-tab-and-tool-switch, PLAN node p6-marks-feature-tab-and-tool-switch, done, evidence pr 395), the fourteen rows 165-167 and 170-180; PR 399, 6b07042b (cut/p6-marks-studio-layout, node p6-marks-studio-layout, done, evidence pr 399), the six StudioLayout rows 182-187. I matched PR 395 by ADV-2026-12-06-40 item 2, which names its fourteen rows as merged, and PR 399 by the branch name and the node title ("The six P6 marks of StudioLayout.tsx go"), not by a ruling. Both are ancestors of MAIN and of BASE, and the 20 New lines are at MAIN.
- Pieces merged: 1 of 7.

FILES READ, all by git show or git grep at MAIN, whole unless noted: the three named sources and the PR 402 table; state/drafts/2026-12-05-part-ad-seventeen-strings-full-form-architect-draft.md (section 2); state/drafts/sitting-script-2026-11-24.md (N1 to N6, A3, W1 and W2 bullets, by script); the human's answers for block (ii) and block (iii); the listing consult of the twenty strings; ADV-2026-12-06-08 and ADV-2026-12-06-19; the evidence-reader part 2 (read; its table also supplied the old spans); the G-ST/G-N1 old-texts evidence reader (read, used for context only, none of its text copied); governance/PLAN.yaml (copied to w-10); the 25 first-parent merges.

DEPARTURES FROM THE BRIEF:
- Old spans for Y4 and AC10 (wordings 1 to 3, 5, 8 to 12 and the fixture bullets for 13 to 20) come from the evidence-reader part 2 table, a document the four sources do not name. This is the same as the PR 402 table did. AC10's new words come from block (iii), the old spans from part 2, and AC10-4 and 6 have none.
- w-01-extract.mjs was edited after its first run, for a parse fault in the block (v) old and new text. I did not overwrite the outputs: w-01-strings.json is the first (faulty) run and is unused. w-01b-extract.mjs is the corrected copy and wrote w-01b-strings.json, which every later script read.
- The first `mkdir` without -p failed, as the parent did not exist, then `mkdir -p` made the folder. The G-ST branch and PLAN nodes (table 3) were read beyond the three sources, to match pieces.
- Y4's answer line ends with the note "Not seen during my run; wording reviewed here."; I dropped that sentence from the fragments.
- N3's two hints are one row; AC10-13 to 20's old words are the fixtures' own messages.
- Place lists are by fragment, so generic fragments add noise: C-1 (32), AC10-16, AC10-14, 17 and 19, AD-15, AD-4 (a licence README hit) and AD-23 (saveProject.ts:32, a sibling notice). I marked these above.

Pre-gate self-check: no code and no cross-module interface; no completion claim without a named file; no user-facing message emitted; every script reached its output. I ran as Sonnet 5.5, by my agent definition and not by opening a file. No model override. No context handoff received or produced.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-strings-table-for-pr-370-worker-report.md

No call was refused.
