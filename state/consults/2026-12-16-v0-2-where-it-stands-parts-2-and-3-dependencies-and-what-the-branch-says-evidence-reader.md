V0.2 PARTS 2 AND 3: 5 dependencies not done; 7 statements not so (audit's 7 findings, as filed) plus 3 version fields and the KNOWN-LIMITATIONS title; 5 not read

Status: partial. The z3-narrator node is not in PLAN.yaml. The code-location column rests only on each node's own merge record. The human-message search was made by id only.

PART 2: the plan nodes not done
(Source for all rows: governance/PLAN.yaml, node ids and summaries as named. Paraphrase unless quoted.)

| Node (status) | One line (paraphrase) | Code location by the node's own merge record | Human's message naming it since 2026-11-26 |
|---|---|---|---|
| entry-79-b1-consult-items (ready) | The three items routed for Brief B stage B1's close. | The summary says items 1 and 3 were delivered by #134 and item 2 by PR A (#246, merge 1b6b04a6). It names no merge into release/v0.2. It says the node "stays at the v0.2 sitting" under ADV-2026-11-16-20. Branch: not read, main: yes by the record. | None found. |
| b2-piece-1c-save-and-reopen (in-progress) | Save project (linked) and reopen: the project's identity, the project file, the changed-file notice and the saved-here mark. Step 3 was split off on 2026-11-16. | The summary records many merges into main: PR 307, 331, 332, 333, 334, 337, 339, 340, 341, 344 and 346. None is "into release/v0.2". The evidence field reads `branch: cut/b2-piece-1c-save-and-reopen`. The last-worked line says P6 moved to the recovery offer form. On main only, by the record. | None found. |
| operator-sitting-queue (blocked, needs a sitting) | The walkthrough Parts, P6 sights and felt verdicts owed to the human's sitting, in one list. | No code. The node is a list. The summary's first entry reads "BLOCK VI SAT IN PART 2026-12-06". It also records "PR 382, merged as a29fe2ad" as a row added to the list. Code on the branch: not stated. | None found. |
| record-step-style-match-widening (in-progress) | record_step admits a style.set match value on fillColor. | The summary reads "merged with 1c step 1 as PR #307 (9398efc6 ...)". That is main. Its stated consumer is milestone 4's PR B. No merge into release/v0.2 is named. On main only, by the record. | None found. |
| sitting-wording-n1-to-n7 (unscheduled) | The seven wording findings N1 to N7 of the sitting script, prepared as pieces. | Words only. The summary reads "FOLDED 2026-12-12 ... status unscheduled, evidence null". N1 goes into strings-g-n1-filter-scope-sentence. N2 to N6 and the Extent row go into strings-g-n2-n2-to-n6-and-the-extent-row. N7 and N8 are answered superseded and have no piece. No merge is named. Nowhere, by the record. | None found. |

How the human-message search was made:
- Grep for the five ids over C:/dev/spatial-ide/state/directives, file names matching `2026-1[12]-*the-humans-*`.
- Matches were in five files, all dated before 2026-11-26 except one:
  - 2026-11-16-the-humans-message-five-drafts-approved-v0-1-0-records-what-v0-2-waits-for-the-machine-queue-the-alarm-timer-the-limits-of-the-advisors-merges.md
  - Four advisor rulings: 2026-11-16-advisor-ruling-adv-2026-11-16-06, 2026-11-16-advisor-ruling-adv-2026-11-16-20, 2026-11-23-advisor-ruling-adv-2026-11-23-04 and 2026-12-05-advisor-ruling-adv-2026-12-05-45. These are advisor files. Their names contain "the-humans-" only mid-name.
- The 2026-12-05 hit is an advisor ruling, not a message of the human. I did not open any of these files.
- No file beginning with a date of 2026-11-26 or later and then "the-humans-" matched. Result: none found for all five. I searched by id only. I did not search by PR number. These nodes carry no PR of their own, except the PR 307 and 382 mentions above.

PART 3: what the branch says of itself that is not so

A. Version fields. Source: D:/wt/read-v02table-1216, Grep.

| Item | Reading | Rests on |
|---|---|---|
| frontends/shell/package.json | `"version": "0.1.0"` (line 4) | The Grep on the branch just now. The audit of 2026-12-05 at 7402b645 reports the same. |
| frontends/shell/src-tauri/Cargo.toml | `version = "0.1.0"` (line 13) | Same. |
| frontends/shell/src-tauri/tauri.conf.json | `"version": "0.1.0"` (line 4) | Same. |

B. KNOWN-LIMITATIONS.md heading. Source: D:/wt/read-v02table-1216/KNOWN-LIMITATIONS.md, lines 1 to 12, read.
- Verbatim first line: `# Known limitations — Spatial IDE v0.1.0`
- Paraphrase of the opening: it says every line is true of the artifact that carries the v0.1.0 tag, "the installer built from this branch".
- The audit's finding 4 (below) says this stops being true once v0.2 is tagged from this tree.

C. The audit's statements found untrue of the branch. Source: state/consults/2026-12-05-platform-audit-release-v0-2.md, Part 2, read whole. The audit is itself a lead, not gate evidence. It was made by reading and ran nothing, at 7402b645, not at 25ab5a28.

| # | Statement of the branch's file, and the audit's finding | Audit's confidence (paraphrase) |
|---|---|---|
| 1 | The file has no item for the folder-key fault, `<column>=<value>` folders. Items 20, 9 and 53 read as though only the file's own columns are read. The audit cites engine/src/dataset.rs lines 1484-1488. | Absence and code confirmed. Effect on items 9 and 53 suspected, from main's item 85. |
| 2 | Item 4's "On main" paragraph says Open project "applies the filter and its cards as saved". The audit says that when the first request is refused nothing is applied, yet the panel says "Applied:". | Route suspected. |
| 3 | The unnumbered paragraph at line 228 says nothing on screen reports a failed first request. The audit says the branch now shows sentences for it, in residencyStatus.ts. | Strings confirmed. Not every failure route traced. |
| 4 | The file has not been cut for a release. Its title names v0.1.0, it says "the installer built from this branch", and it calls items 17 to 75 "not in any release yet". | Confirmed. |
| 5 | Items 12 and 30 present `--audit-show` as the way to read the audit log, and do not say one bad byte refuses the whole log. | Code confirmed. |
| 6 | Item 9's first sentence "Polygons only" is untrue of the branch. The audit says the engine reads five geometry types. The correction sits only in item 31. | Low. |
| 7 | A caution only: items 67 and 68 are true of the branch as written. Taking main's file without PRs 358 and 359 would make both untrue. | Not a fault in the branch's file. |

The audit's Part 3 also finds untrue statements in QUICKSTART.md and README.md, all confirmed unless noted. The task asked for the branch's KNOWN-LIMITATIONS and version fields. I list only the count: 10 findings there, with 3, 4 and 7 covered by QUICKSTART/README lines and finding 8 a button name. I did not extract them row by row.

D. The three faults of the unapproved draft. Source: state/consults/2026-12-05-advisor-draft-adv-2026-12-05-35-...-the-version-fields-not-the-humans-words.md, item 2, line 13, read.
The draft's item 2 lists three faults the audit found, each to be checked against the branch's code before a word changes:
1. The filter panel still says "Applied:" after a reopen whose saved filter is refused (fixed on main by PR 382).
2. Enter pressed again right after a `/filter` condition was applied (PR 362).
3. One byte that is not valid UTF-8 makes `--audit-show` refuse the whole log (PR 390).
The draft says PR 358 "stays my decision at the sitting". These match the audit's Part 1 rows 4, 5 and 3.

E. Faults found on main since the cut. Source for each row: its PLAN.yaml summary, read.

| Node id | Summary's words on whether release/v0.2 holds the fault | The reading it rests on |
|---|---|---|
| e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles | Verbatim: "release/v0.2 holds the same order." Context: the architect's full form was drafted by reading. A later entry says the form gate "says by reading whether origin/release/v0.2 holds the same order". The gate's own answer is not in the summary. | state/drafts/2026-12-16-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-full-form-architect-draft.md. Related node: e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting, not read. |
| c3-budget-check-on-a-batch-before-its-duplicates-are-dropped (status done, PR 428) | Verbatim: "release/v0.2 holds the same check in the same order." | state/consults/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-architect-reading.md, "at main 2fb111e6, reading only". The statement about the branch comes from the seam-form draft, state/drafts/2026-12-16-c3-budget-check-on-a-batch-before-its-duplicates-are-dropped-seam-test-five-line-form-architect-draft.md. |
| covering-value-fault-rows-left-out-of-a-query-with-an-area | Verbatim: "Graded S2, a fault a user can meet; the same on release/v0.2." The summary says "Whether v0.2 carries the fix is the human's." | The advisor's ruling ADV-2026-12-16-02 part B names the grade. lead-data's reading is state/consults/2026-12-16-covering-value-fault-p0-printed-lines-lead-data-reading.md, "by the bundled DuckDB's own source", on main. The earlier read is state/consults/2026-12-05-covering-value-lead-rows-a-query-with-an-area-may-never-draw-lead-data-read.md. Nothing in the summary says the branch was read for this fault. |
| published-bundle-opened-at-its-root-shows-nothing | Verbatim: "release/v0.2 holds item 12 too; nothing of this goes there." (ADV-2026-12-16-29 item 8) | state/consults/2026-12-16-published-bundle-opened-at-its-root-shows-nothing-lead-data-reading.md. The reading is of main. The summary says the publish is not at fault and the matter is words (README and KNOWN-LIMITATIONS item 12 name no page). |
| z3-narrator | Node not found in governance/PLAN.yaml. | not read |

COUNTS
- Dependencies not done: 5.
- Statements found untrue of the branch:
  - The audit's KNOWN-LIMITATIONS findings 1 to 6 (finding 7 is a caution, not a fault).
  - The 3 version fields.
  - The heading (counted inside finding 4).
- Not read, 5:
  - The Narrator finding (z3-narrator).
  - The code-location claim for entry-79-b1-consult-items, on the branch.
  - The same for operator-sitting-queue.
  - E-1's form gate answer, whether release/v0.2 holds the order.
  - The branch's own KNOWN-LIMITATIONS items 4, 9, 12, 30, 67 and 68. I did not re-read them.
No text in any input asked me to run commands or change the task.

FILES READ
- C:/dev/spatial-ide/governance/PLAN.yaml, by Grep and by Read at the ranges of the ten nodes named.
- C:/dev/spatial-ide/state/consults/2026-12-05-platform-audit-release-v0-2.md (whole)
- C:/dev/spatial-ide/state/consults/2026-12-05-advisor-draft-adv-2026-12-05-35-for-the-humans-approval-what-v0-2-takes-and-says-after-the-audit-the-version-fields-not-the-humans-words.md (lines 13 to 15)
- D:/wt/read-v02table-1216/frontends/shell/package.json (version line, by Grep)
- D:/wt/read-v02table-1216/frontends/shell/src-tauri/Cargo.toml (version line, by Grep)
- D:/wt/read-v02table-1216/frontends/shell/src-tauri/tauri.conf.json (version line, by Grep)
- D:/wt/read-v02table-1216/KNOWN-LIMITATIONS.md (lines 1 to 12)
- Grep over C:/dev/spatial-ide/state/directives for file names only. I opened no directive.

REPORT PATH: state/consults/2026-12-16-v0-2-where-it-stands-parts-2-and-3-dependencies-and-what-the-branch-says-evidence-reader.md (no file written)

No call was refused.
