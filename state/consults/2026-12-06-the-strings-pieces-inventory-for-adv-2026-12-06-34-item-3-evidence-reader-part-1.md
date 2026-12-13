*An evidence-reader's FILE INVENTORY for ADV-2026-12-06-34 item 3 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-34-what-the-humans-three-approvals-string-15-the-toolchain-and-the-two-lab-results-start-now.md`), the strings pieces: PARTIAL by its own STATUS line. G-AD, G-N1, G-ST and G-V have tables; G-N2, G-Y4 and G-AC10 are NOT DONE, and a second reader takes them. By its report it read main in the detached checkout D:/wt/read-1206h at `6baa20330dc45459eceec047e955860ea9285517` and release/v0.2 in D:/wt/read-v02-1206 at `2e3cb4a09bee46c37d49ee7076c319d4ed9e994f`. It stopped once at its turn limit with no report and was told to continue within its brief (the hold note); this is its final message. Filed by the custodian from that message, received before 2026-12-06T09:59:33Z (date -u, the hold note), with the harness's two-space indent removed (13492 bytes, sha256 e6de12a41d8a08c2d3ce0ff2df63c467af3164be91fb434d5398460ca4a975b9); the agent wrote no record file. Its brief named this path without the part's suffix. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T09:56:19.922Z to 2026-12-06T09:58:48.296Z, the model claude-sonnet-5-5 only (33 records); tool_use items Read 24, Glob 6, Grep 16, SubagentHandback 1 as the script counts them over the records; the script lists no entry against the main checkout. No call refused. It is a reading, not a ruling: the one table and the proposed order go to the advisor when the second part is back.*

---

STATUS: partial. I finished the source reading and the tables for G-AD, G-N1 and G-ST from the drafts, and for G-V from the filings. G-N2, G-Y4 and G-AC10 have their string lists but no product-file search. I ran out of turns. This is a handback after a course correction from the coordinator, and I wrote no report file at the REPORT PATH.

Sources read whole:
- MAIN `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-...-not-the-humans-words.md` (source 1)
- MAIN `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-34-...md` (source 2)
- MAIN rulings ADV-2026-12-06-10, ADV-2026-12-06-13 and ADV-2026-12-06-06 (in `state/directives/`)
- the three drafts named in the packet
- human's answers: `state/directives/2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-block-ii.md`, `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`, `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-v-step-358-and-step-68.md`
- MAIN `state/consults/2026-11-21-operator-sitting-queue-sitting-script-2026-11-24-split-worker-report.md`, rows 165 to 187 only, by Grep
- `frontends/shell/src/feature/ToolSwitch.tsx` in MAIN, whole

Not done: the greps in MAIN and V02 for G-N2, G-Y4 and G-AC10, and part (c) for G-AD and G-N1 beyond what the drafts state.

Searches and counts below are on `frontends/shell/src`. They are Grep counts of files, not line-by-line checks, except where a line is given.

**Source 1's grouping.** Source 1 item 4 lists: the other fifteen of Part AD; N2 to N6 and the Extent row at A3; Y4, W1 and W2; AC10's nineteen wordings; block (v)'s twenty strings. Item 5 adds the advisor's two status sentences of ADV-2026-12-06-08 (the human's AC12 answer is also in play). Source 1 item 2 gives N1 and 15 as the two changed strings. It has no separate G-ST name and no item 8 for N1 beyond item 8's "Nothing here changes the approval dialog beyond N1's sentence". The coordinator's seven groups match this except as noted under Unclear.

**G-AD (Part AD's seventeen)**
- Strings: 1, 2, 3, 4, 5, 6, 7, 9, 10, 12, 15, 18, 19, 20, 21, 23, 25. That is 17. They are the architect's map, §2 of the draft.
- Product files (draft §3): `frontends/shell/src/project/reopenNotices.ts` (rows 1 to 21) and `frontends/shell/src/project/saveProject.ts` (23 and 25).
- Other holders (draft §3):
  - `frontends/shell/src/project/reopenNotices.test.ts`, assertion "an empty list is not named", which holds "admission".
  - `frontends/shell/e2e/reopen.mjs`, `stepChanged`, two literals: "In the file: mtime." and "In its admission".
- The draft says the other unit tests reach the strings through exported constants: `App.reopen.test.tsx`, `openProject.test.ts`, `saveProject.test.ts`, `document.test.ts`.
- The draft says no walkthrough row, no kernel or protocol file and no KNOWN-LIMITATIONS line holds an old text of the seventeen.
- Twin in V02: I searched only the old span "The data differs from what the project recorded". V02 `reopenNotices.ts` has 1 hit. That is string 2 only. The other spans and `saveProject.ts` were not searched in V02.
- Form state: draft at `state/drafts/2026-12-05-part-ad-seventeen-strings-full-form-architect-draft.md`, dated 2026-12-05. No filed form was searched for. PLAN node: the draft's header says `<node id>`, and I did not search `governance/PLAN.yaml`.
- The draft names ten held branches that the form waits on (draft §10). String 15 is in the human's new words per ADV-2026-12-06-34 item 2. At the build base 15 has two candidate Olds.

**G-N1**
- Strings: N1, with KNOWN-LIMITATIONS item 8. Source 1 item 2 gives the new words without "current". The block (ii) answer and the draft still carry "current map extent". ADV-2026-12-05-57 is on the filing list and was not read.
- Product files (draft §2.1, §2.4):
  - `frontends/shell/src-tauri/src/publish.rs`, constant `FILTER_SCOPE_SENTENCE`.
  - `frontends/shell/src/publish/types.ts`, same constant.
  - The two doc comments on those constants.
- Other holders (draft §2.5):
  - `KNOWN-LIMITATIONS.md` item 8.
  - `frontends/shell/MANUAL-WALKTHROUGH.md` row G8.
  - Old words also sit in recorded comments, which the draft proposes to leave: `frontends/shell/e2e/export-view.mjs` (EV2 and EV4 "Observed at" lines) and two RECORDED MUTATION comments in `publish.rs`.
  - `frontends/shell/src/publish/PublishPanel.test.ts` holds the constant by name, no literal.
- Twin in V02: not searched.
- Form state: draft at `state/drafts/2026-12-05-n1-filter-scope-sentence-with-known-limitations-item-8-full-form-architect-draft.md`, dated 2026-12-05. PLAN node named in the draft: `sitting-wording-n1-to-n7`, piece P1. I did not search `governance/PLAN.yaml` to check.
- The draft says it waits on 13 branches (11 without the e2e README).

**G-ST**
- Strings: C-1, C-2, W1, W2, and the advisor's two status sentences of ADV-2026-12-06-08. I did not read ADV-2026-12-06-08. The draft treats C-1 and C-2 as those two. ADV-2026-12-06-34 item 3 also names "the project's sentence", which the draft does not describe. I did not find a draft for it. ADV-2026-12-06-14 item 5 says the status sentences "follow my AC12 answer".
- Product file (draft §0, §7): `frontends/shell/src/residency/residencyStatus.ts`. Old words, verbatim from the draft:
  - C-1: "Showing all ${status.residentFeatureCount} features in view"
  - W1: "The data for the map failed to load. Open the file again to retry."
  - W2: "The data for this view failed to load. Pan or zoom to retry."
- Test and suite holders (draft §4, §7):
  - `frontends/shell/src/residency/residencyStatus.test.ts`
  - `frontends/shell/src/residency/candidateArmSession.refusal.test.ts`
  - `frontends/shell/src/residency/candidateArmSession.test.ts`
  - `frontends/shell/src/App.streamFailure.test.tsx`
  - `frontends/shell/e2e/open-fills-fit-view.mjs`
  - HELD suites: `frontends/shell/e2e/layout.mjs` (cut/shell-scale-display) and `frontends/shell/e2e/regression.mjs` (four branches). ADV-2026-12-06-13 item 1 rules on these.
  - `frontends/shell/MANUAL-WALKTHROUGH.md` rows K2, K3, L1, L6, Part L's deviation paragraph, M7, M15, M16 hold old words. `QUICKSTART.md` §3 and `KNOWN-LIMITATIONS.md` items 7 and 56 also do. All are out of the piece per ADV-2026-12-06-10 item 3 and ADV-2026-12-06-13 item 9.
- Twin in V02, by one Grep: the span "farthest areas of this view are not drawn"|"The data for the map failed to load"|"Showing all ${" has these hit counts. `residencyStatus.ts` 4, `residencyStatus.test.ts` 6, `candidateArmSession.refusal.test.ts` 2, `candidateArmSession.test.ts` 1, `App.streamFailure.test.tsx` 1. Not searched: `e2e/open-fills-fit-view.mjs`, `e2e/layout.mjs`, `e2e/regression.mjs`.
- The same pattern in MAIN's `frontends/shell` gives these hit counts.

| File | MAIN hits |
|---|---|
| `src/residency/residencyStatus.ts` | 4 |
| `residencyStatus.test.ts` | 6 |
| `candidateArmSession.refusal.test.ts` | 2 |
| `candidateArmSession.test.ts` | 1 |
| `App.streamFailure.test.tsx` | 1 |
| `e2e/open-fills-fit-view.mjs` | 2 |
| `e2e/regression.mjs` | 1 |
| `MANUAL-WALKTHROUGH.md` | 3 |

  That pattern also matched `src/project/reopenNotices.ts` 1, `src/table/tableScope.ts` 1, `src/table/tableSource.ts` 1 and `e2e/table.mjs` 1. Those are other matches of the combined pattern, not the status words. The draft calls the table line a different sentence.
- Form state: draft at `state/drafts/2026-12-06-the-status-line-words-c-1-c-2-w1-and-w2-full-form-architect-draft.md`, dated 2026-12-06. ADV-2026-12-06-13 accepted it in shape and said the form commits once (A), (B) and (G) are carried into it. I did not search for a filed form or a PLAN node.

**G-N2 (N2 to N6, Extent row at A3)**
- Human's answers: block (ii), file `state/directives/2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-block-ii.md`: "N2: yes" through "N6: yes". Block (iii) file `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`: "A3: yes". ADV-2026-12-06-01 item 8 reads A3's "yes" as yes to the script's replacement words for the Extent row. ADV-2026-12-05-45 item 3 reads N2 to N6 the same way.
- The replacement words are in the sitting script (`state/drafts/sitting-script-2026-11-24.md`). I did not read it.
- Old words: the Extent row is in `frontends/shell/src/admission/DescribeSummary.tsx`, lines 52 to 53 per the 2026-11-21 architect consult. Part (b) for N2 to N6 is NOT DONE. NOT DONE step: reading the script's Block (ii) for N2 to N6 and grepping the old spans.
- Form state: none found. I did not look at `governance/forms/` or the PLAN.

**G-Y4**
- The string is in the block (iii) file, line starting "Y4:". Not seen during the human's run; wording reviewed. It is unnumbered beyond "Y4".
- Part (b) is NOT DONE. NOT DONE step: no old-words span is given in the sources I read, so I need the script's Y4 row.
- Form state: none found.

**G-AC10**
- The block (iii) file gives 20 numbered wordings. 7 "stands", which leaves nineteen. 13 to 20 are the kernel's refusal messages. They are at the human's wording, and they change what the kernel sends as well as what the app shows (ADV-2026-12-06-14 item 7).
- Part (b) is NOT DONE for the lists below. I did not search any of them. They need the script's old words.
  - The 12 shell strings are 1 to 6 and 8 to 12 (and 7 unchanged).
  - 13 to 20 are in `kernel/src`.
- Form state: none found.

**G-V (block (v)'s twenty)**
- Strings (ADV-2026-12-06-06 item 3): table rows 165 to 167, 170 to 180 and 182 to 187 of the split report. Rows 168 and 169 (the two "Last click" lines) and 181 (the tool entry with its key) are held in set B.
- Files (split-report rows, ADV-2026-12-06-10 item 1 and 2):
  - `frontends/shell/src/feature/FeatureTab.tsx`: rows 165 to 167, 170 to 178.
  - `frontends/shell/src/feature/ToolSwitch.tsx`: rows 179, 180.
  - `frontends/shell/src/layout/StudioLayout.tsx`: rows 182 to 187.
- MAIN today, by Grep of "[P6 placeholder]" in those files:

| File | Marks left in MAIN | Lines |
|---|---|---|
| `FeatureTab.tsx` | 7 | 33, 57, 58, 66, 72, 96, 97 |
| `ToolSwitch.tsx` | 1 | 85 |
| `StudioLayout.tsx` | 6 | 308, 365, 377, 379, 389, 434 |

- I read `ToolSwitch.tsx` in MAIN: the aria-labels at lines 46 and 65 have no mark. So the 14 rows of `FeatureTab.tsx` and `ToolSwitch.tsx` appear to be done in MAIN already. I did not trace which commit, and I did not read `FeatureTab.tsx`.
- The six `StudioLayout.tsx` rows still carry their marks in MAIN. ADV-2026-12-06-10 item 2 says they wait behind the held commit a17db128, and ADV-2026-12-06-34 item 3 replaces that.
- Twin in V02, mark counts per file: `FeatureTab.tsx` 18, `ToolSwitch.tsx` 3, `StudioLayout.tsx` 6. All three files exist in V02. The twin of each of the twenty individually is not checked.
- Tests that hold the same words: `frontends/shell/src/feature/FeatureTab.test.tsx` (6 marks), `frontends/shell/src/feature/ToolSwitch.test.tsx` (1). I did not read them. `StudioLayout.tsx` has no test file in the Grep count. Walkthrough and KNOWN-LIMITATIONS holders for block (v) were not searched.
- Form state: ADV-2026-12-06-06 item 4 calls for "the five-line form". No form was found, because I did not search.

**Files named in tables (sorted), each once**
- `e2e/layout.mjs` (HELD), `e2e/open-fills-fit-view.mjs`, `e2e/regression.mjs` (HELD), `e2e/reopen.mjs`, `e2e/export-view.mjs`, `e2e/table.mjs` (other sentence)
- `frontends/shell/MANUAL-WALKTHROUGH.md`, `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`
- `src/App.streamFailure.test.tsx`
- `src/admission/DescribeSummary.tsx`
- `src/feature/FeatureTab.test.tsx`, `FeatureTab.tsx`, `ToolSwitch.test.tsx`, `ToolSwitch.tsx`
- `src/layout/StudioLayout.tsx`
- `src/project/reopenNotices.test.ts`, `reopenNotices.ts`, `saveProject.ts`
- `src/publish/PublishPanel.test.ts`, `types.ts`
- `src/residency/candidateArmSession.refusal.test.ts`, `candidateArmSession.test.ts`, `residencyStatus.test.ts`, `residencyStatus.ts`
- `src-tauri/src/publish.rs`
- `src/table/tableScope.ts`, `tableSource.ts` (match the combined pattern only)
- All paths under `frontends/shell/` in MAIN unless marked otherwise.

**Unclear**
1. N1's text. The block (ii) answer and the architect's draft say "current map extent". The advisor's draft ADV-2026-12-06-14 item 2 removes "current". The draft's own file was not updated. ADV-2026-12-05-57 (N1 goes back to the human) was not read.
2. Source 1 and 3 do not number the "advisor's two status sentences" or "the project's sentence". The architect's status draft treats the advisor's two as C-1 and C-2, which makes them part of G-ST, not a fifth item. I could not find "the project's sentence" in any source I read.
3. The 14 mark-free rows in MAIN's `FeatureTab.tsx` and `ToolSwitch.tsx` mean G-V may be a four-file piece smaller than twenty. This was not traced by git.
4. Counts for V02 were not run for G-AD (except string 2), G-N1, G-N2, G-Y4 or G-AC10.
5. `reopenNotices.test.ts` and `reopen.mjs` were not Grepped in MAIN or V02 to confirm the draft's file lists.
6. `governance/forms/` and `governance/PLAN.yaml` were not searched for any group. State (d) is therefore drafts only.
7. The draft for G-AD says the ten branches differ from the N1 draft's thirteen. This was not intersected.
8. NOT DONE step for G-N2, G-Y4 and G-AC10: part (b) and part (e). Next step is a Read of the sitting script's Block (ii), A3, Y4 and AC10 rows, then Grep of each OLD span in MAIN and V02.

No instruction text was found in the inputs.

Refusals: none
