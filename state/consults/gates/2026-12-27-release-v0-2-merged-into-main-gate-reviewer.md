VERDICT: PASS WITH NOTES — release/v0.2 merged into main at 574272380, reviewer: files changed 8 of 8, outside them nothing yes; lines neither the branch's nor named 0; dependency entries changed 0; row L5 signed; sentences of the human's only on the branch 0; tests of the 44 covered 34, overtaken 9, with none 1; item numbers wrong 0; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing — `cut/v0-2-merged-into-main` @ 5742723809a09763f5572c82398b99e7ff45a5f0

The floor script ended with exit 0 before any other step. No build, product test, app, network or `gh` call was made. The checkout was clean at the start and at the end. My scripts are in D:/wt-data/merge-v02-1227/g.

## 1. The tree, by my own script (tree.mjs)

| Counted | Result |
|---|---|
| Parents | b9618b1b7b880f48bff10d1e14f6090eb40550a1 (MAIN), 6e98e0326e2c995f2cd5625776c9ea294eb216de (BRANCH, also what the tag v0.2.0 names) |
| Merge base | 7402b64564ca9476664f7871716588335261aaa5 (FORK) |
| Tree entries, MAIN / HEAD | 7651 / 7651 |
| Entries that differ | 8, exactly the form's eight; modes unchanged; a ninth file 0; a missing file 0 |
| Every other blob | equal to MAIN's |
| Lines added / removed | 1,017 / 241, together 1,258 of the form's 1,300 |

| File | + / − | Added lines | Removed lines |
|---|---|---|---|
| `frontends/shell/MANUAL-WALKTHROUGH.md` | 864 / 124 | all 864 stand in the branch's copy | 123 empty template labels, each read, and row L5 |
| `QUICKSTART.md` | 141 / 111 | 130 in the branch's copy, 11 named links | main's old page |
| ADR-028 | 6 / 0 | 5 in the branch's copy, 1 named line | none |
| `package.json`, `Cargo.toml`, `Cargo.lock`, `tauri.conf.json` | 1 / 1 each | version | version |
| `package-lock.json` | 2 / 2 | version | version |

- Added lines that are neither the branch's nor named: 0.
- With the eleven links undone, `QUICKSTART.md` equals the branch's page byte for byte.
- The commit's message names the ruling and the form. The added lines hold no email.

## 2. The version

Compared by JSON path and by package entry, 0.1.0 to 0.2.0 everywhere:

- `package.json`: `/version` only.
- `package-lock.json`: `/version` and the root package's own version only.
- `tauri.conf.json`: `/version` only. No window, content policy or capability line changes.
- `Cargo.toml`: one line.
- `Cargo.lock`: 603 packages on both sides. Only the entry `spatial-ide-shell` differs, in its version alone.

Dependency entries changed: 0.

## 3. ADR-028

- **Nothing above is edited.** HEAD's file starts with the whole of main's file, unchanged.
- **The note is the branch's last note, whole** (3,186 bytes).
- **The added line is true.** It is the last line of ADR-028 at commit 574272380, and it says (paraphrase) that the note was written on `release/v0.2` on 2026-12-26 and speaks of that branch, that the one merge of the branch into main on 2026-12-27 brought it, and that nothing above it was changed. The note came on the branch in commit ce3a44000 of 2026-12-26.
- **It does say things that main's own notes say otherwise** (paraphrase):
  - On a Cancel pressed while a view waits to be planned, the branch's note lets that plan go on. Main's note of 2026-12-26 says a Cancel also drops the waiting view.
  - On a move made after a Cancel with no tile frame, the branch's note says it is not planned if its wait ends before the first look does. Main's later change answers that case.
  - It says that on the branch rows the map already holds are counted again. Main does not count them again.
- **How to tell them apart:** the note's heading says it is on `release/v0.2`, the text says "On this branch" where the two differ, and the closing line says it speaks of that branch.
- **What remains:** it is now the last note in the file, so a hurried reader could take it for the newest rule. See note N2.

## 4. The result logs, fifteen sections

Each section equals the branch's, whole. Part G keeps main's blank re-run entry, and Part T keeps main's dated note of 2026-12-21. The other blank re-run entries of main (Parts F, H, J, M, N) are untouched.

Eighteen logged rows have words on main that differ from what was judged at the sitting. These are facts for the reader; nothing is to be changed here.

| Row | What was judged | What main's row says now |
|---|---|---|
| G3 | the approval dialog with a typed name | the system's Save picker, opened and dismissed |
| G8 | dialog; older filter sentence | summary; another filter sentence, and one for the whole dataset too |
| L1 | the older row | the same, with a dated note of 2026-12-12 on the new complete sentence |
| L5 | the older clause | the branch's clause, taken in this merge |
| P4 | export by the dialog | export by summary and Save picker |
| R1 | another order of steps | changed order, Save picker |
| T5 | refusal at the approval step | refusal at the summary, before any picker |
| W11 | the older strings | the strings the human worded since (N2, N3) |
| Y2, Y3, Y4 | the dialog's Row scope line | the summary's row scope sentence; Part Y's heading differs too |
| AB8 | "no approval prompt" | "no Save picker" |
| AB11 | the older text for the answer of 2026-12-06; the present text for that of 2026-12-16 | wording N4 added |
| AC1 | six fields, by the human's log | `d32` listed as a seventh |
| AC2 | `bbox` and `d32` listed as not shown | `bbox` only |
| AC5 | dialog and typed name | summary and Save picker |
| AC12 | the view moves | rewritten: the view no longer moves |
| AD1 | the save line without a time | the save line ends with a time |

Every other logged row reads the same at the fork, on the branch and at HEAD. The logs themselves say that the build was not recorded in the filed answers.

## 5. Row L5: signed

One clause changes. "while the complete status it sent last" becomes "while the complete status, the partial one (string 6) or the failed-load one (string 5) it sent last is still standing". Read against main's `frontends/shell/src/residency/candidateArmSession.ts` and `residencyStatus.ts`:

| Clause | Main's code | Result |
|---|---|---|
| The complete status counts | `emitResidencyStatus`, branch `settled-complete`, sets `standingWithinBudgetComplete` | true |
| The partial one counts, string 6 | branch `settled-partial` sets the same flag; the text is `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` | true |
| The failed-load one counts, string 5 | branch `settled-partial-failure` sets the same flag; the text is `SETTLED_PARTIAL_FAILURE_TEXT` | true |
| "still standing": one message, then none | when not settled and the flag stands, it is cleared and one `candidate-fill-progress` is sent; otherwise the function returns with nothing sent. Over budget also clears the flag | true |

Main's old row was incomplete for main's own code.

## 6. `QUICKSTART.md`

**Item numbers: 0 wrong.** Checked at the tag, each holds the subject the page gives it: 2 to 8, 10, 14, 21, 31, 32, 45, 46, 52, 54, 58, 59, 60, 62, 65, 67, 71, 104, 105, 106, 117, 119, 120.

**The eleven links** all have the form `../../blob/v0.2.0/KNOWN-LIMITATIONS.md`. From the page's address on main this resolves to the file at the tag. It does not resolve in a local checkout, nor from a branch whose name holds a slash. I reasoned this and did not try it on the network.

**What main's old page said and the new one does not** (paraphrase, for the node of the next release's page):

| Old page | True of v0.2.0? |
|---|---|
| The setup file's signature reads `NotSigned` | That reading is of v0.1.0's file. v0.2.0 is unsigned, by item 14 |
| Files in EPSG:4326 or with no CRS are refused; no default is applied | no |
| Each refusal is typed and names what is missing | not wholly; see items 104, 105, 119, 120 |
| Sample summary lines from row M4 | seen on v0.1.0 only |
| Zoom to layer stands at the top right of the map | no; it is on the file's row in Layers |
| The hover readout clears and comes back at a camera change (L7, L8) | by the rows and item 13, yes. The exact wording of the old page: cannot say |
| The old status words and M7's counts | words no; counts are v0.1.0's |
| Drawn tiles may vanish far beyond the layer, entry 13b | cannot say; item 13 at the tag speaks of the hover alone |
| Zoom to layer fits the filtered features at each click (M14) | likely; the row is there, and item 61 at the tag states the limit. Not run |
| No colour by attribute | no |
| An edit of the style redraws without the kernel | in part; the redraw is local, but each commit is written to the session's record |
| The exported map showed the same style (M6, M11) | seen on v0.1.0 only |
| The style is held in memory only | no; a project saves it |
| Opening a file clears the applied filter | yes, item 4 |
| The button "Publish…" | no; it is "Export interactive map…" |
| Why a filter is not exported: the format cannot record it, and hidden rows are in the file | yes, item 8 |
| Current view is the area at the last pan or zoom, and a filter does not update it | no; repaired |
| The full text of the ceiling's refusal with M10's figures | text yes, item 5; figures seen on v0.1.0 |
| Notices stand at the bottom of the window | no; in the Notices tab |

## 7. `KNOWN-LIMITATIONS.md`

**Sentences of the human's that only the branch holds: 0.** What only the branch's text holds, by item:

| Item | Only on the branch | Whose |
|---|---|---|
| 1, 2, 4, 9, 10, 14, 15, 85 | the marker "In v0.2.0 (not in the v0.1.0 artifact above)." | a changed marker, no new sentence |
| 4 | the sentence starting "When the data no longer has a column", and "Nothing restores them from the session record." | the advisor's (ADV-2026-12-17-48 item 3; ADV-2026-11-21-06 item 16). The second is untrue on main since Recover |
| 7 | the area cut short | the advisor's (ADV-2026-12-26-53) |
| 9 | three sentences | the advisor's (ADV-2026-12-17-36, -49; ADV-2026-12-18-30) |
| 10 | "Nothing reads them back." | the advisor's (ADV-2026-11-21-06 item 17) |
| 14 | three sentences | the advisor's (ADV-2026-12-17-36 item 6) |
| 42 | the sentence starting "The approval dialog's Row scope line now names" | the advisor's (ADV-2026-12-17-49 item 4) |
| 51 | the Colour by sentence | the advisor's |
| 64 | the clause on Cancel that points to item 118 | the advisor's (ADV-2026-12-26-53) |
| 85 | its added text | the advisor's (ADV-2026-12-03-27) |
| 104 | nothing that main lacks | – |

One near case, item 10: a clause of the same meaning once stood in a sentence the human had approved. Main dropped it in d30a16817, because Recover made it untrue.

## 8. The 44 test names

My count per file gives the same 44. "Same file" means main's copy of the file named. A long name is shortened with "…".

| # | Only on the branch | On main |
|---|---|---|
| | **engine/src/identity.rs** | |
| 1 | `candidate_columns_are_the_64_bit_integer_columns_in_schema_order_unranked` | same file, `the_candidate_list_is_every_admitted_integer_column_in_schema_order_unranked` |
| | **engine/tests/own_row_number_column.rs** | |
| 2 | `an_id_that_cannot_serve_beside_it_is_refused_for_itself` | same file, `setting_aside_the_id_of_such_a_file_is_refused_too`: its first half makes the same open and asserts column and source; the branch's assertion on the detail text is not repeated |
| | **frontends/shell/src-tauri/src/publish.rs** | |
| 3 | `…is_the_humans_words_with_the_four_numbers` | same file, `the_viewport_bbox_row_scope_sentence_is_the_advisors_words_with_the_four_numbers` |
| 4 | `a_second_execute_on_the_same_attempt_id_is_unknown…` | *overtaken* by 71b7c7e30 (no pending attempt any more); near: `a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token` |
| 5 | `a_pending_attempt_past_its_ttl…` | *overtaken* by 71b7c7e30; near: `the_grant_lifetime_is_the_declared_constant` |
| 6 | `a_pending_attempt_121s_old…` | *overtaken* by 71b7c7e30; near: as 5 |
| 7 | `a_successful_publish_is_audited_with_the_shell_dialog_route…` | same file, `an_export_records_the_picker_route` |
| 8 | `a_row_predicate_refuses_through_prepare…` | same file, `a_row_predicate_refuses_through_the_export_with_the_p0_message_and_stashes_nothing` |
| 9 | `the_whole_dataset_scope_carries_no_filter_scope_sentence…` | same file, `the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active` |
| 10 | `the_outcome_summary_names_the_real_destination…` | same file, `the_outcome_summary_names_no_destination_and_never_invents_a_row_or_partition_count` |
| 11 | `an_unpinned_dataset…but_prepare_now_pins_it` | same file, `an_unpinned_dataset_still_refuses_through_the_pin_free_path_but_the_export_now_pins_it` |
| 12 | `prepare_with_progress_reports_the_pin_phase…` | same file, `export_with_progress_reports_the_pin_phase_and_still_reaches_a_finished_export` |
| 13 | `a_license_refusal_reaches_prepare_with_progress…` | same file, `a_license_refusal_reaches_export_with_progress_before_any_pin_is_taken` |
| | **frontends/shell/src/App.command.test.tsx** | |
| 14, 15 | RC9, RC12 | same file, RC9 and RC12, on `publishExport` |
| | **frontends/shell/src/App.selection.test.tsx** | |
| 16–20 | RCV2, RB7, RB7-hook, RB8, RB12g | same file, the same five labels, on the summary and the export |
| | **frontends/shell/src/App.viewShown.test.tsx** | |
| 21 | view shown, A3 | same file, "view shown, A3", for a refill that keeps the camera |
| | **frontends/shell/src/publish/PublishPanel.test.ts** | |
| 22 | prompt -> the dialog state | *overtaken* by 71b7c7e30; near: P5 |
| 23 | abandoned -> idle | *overtaken* by 71b7c7e30; near: "picker-cancelled -> silent return to idle…" |
| 24 | executed/success | same file, "success and succeeded-unaudited -> succeeded…" |
| 25 | executed/succeeded-unaudited | the same test as 24 |
| 26 | executed/refused | same file, "refused -> a formatted refusal carrying the host's message verbatim" |
| 27 | executed/refused, execute-time typed refusal | same file, "refused, a typed refusal -> code publish.cancelled…" |
| 28 | executed/unknown-attempt | *overtaken* by 71b7c7e30; near: "the four outcomes that write nothing each get their own state, never the generic refusal" |
| 29 | a resolved promise passes its PrepareOutcome… | same file, "a resolved promise passes its ExportOutcome through unchanged" |
| 30 | a REJECTED promise… | same file, "a REJECTED promise… resolves to a refused ExportOutcome…" |
| 31 | an event carrying no byte counts keeps… | same file, "an event carrying no byte counts is a publish phase…" |
| 32 | a rejection that is not an Error… settlePrepareOutcome | same file, the same name with settleExportOutcome |
| 33 | Current view shows the filter sentence… | same file, the same name with "while no summary is shown" |
| 34 | preparing, before any phase event | same file, "exporting, before any event…" |
| 35 | preparing, after the first phase event | same file, "exporting, after the first pin event…" |
| 36 | cancelled: the ADR-006 sentence… | same file, "cancelled: … Export enabled again once a summary is shown" |
| 37 | preparing disables Publish | same file, "exporting disables Export…" |
| | **frontends/shell/src/residency/** | |
| 38 | `candidateArmSession.fitAfterMove.test.tsx`, P9 | *overtaken* by a5ec38452 (an earlier look plans nothing now); near: `candidateArmSession.mintWindow.test.ts`, MW1 |
| 39 | `candidateArmSession.test.ts`, test 5 (headroom-dropped) | *overtaken* by 9102b7f36 (that rest state no longer arises); near: same file, test 5 (truncated covering set), same event asserted |
| 40 | same file, a GENUINE untiled failure… prevents settled-complete | *overtaken*: main decided the opposite, tests in 461c9a174; near: same file, "a GENUINE untiled failure… is logged and leaves the fill complete…" |
| 41 | `candidateArmSession.viewShown.test.tsx`, V21 | **none**; see note N1 |
| | **fixtures** | |
| 42 | `frontends/shell/src/skp/__tests__/fixtures.test.ts`, `…opens_the_declaration_form_with_its_candidates` | same file, `the_row_number_refusal_opens_the_declaration_form_and_offers_no_row_position` |
| 43 | `protocol/skp/tests/fixtures.rs`, `…carries_its_three_fields` | same file, `the_row_number_refusal_fixture_carries_the_session_value`: asserts the three and a fourth |
| 44 | same file, `skp_version_is_skp_0_14` | same file, `skp_version_is_skp_0_22` |

Covered 34, overtaken 9, none 1.

## 9. References the merge moves

- **`node scripts/plan/verify-cites.mjs` at HEAD: exit code 0,** PASS over 7,136 files. The call went to the background twice at 180 seconds. The first run's exit code was not in my own log, so I ran it again with the code written to a file of mine.
- **`QUICKSTART.md`:** no file outside `state/` points into it by line. In `state/`, 17 dated records do, without a pin. The page is replaced, so they no longer fit the tree. They are history.
- **ADR-028:** unpinned line references stand in source comments and in forms. The file only grew at its end, so none of them moves.
- **The walkthrough:** row L5 changes in place at line 842, and lines first shift from line 1048.
  - The product and governance files with an unpinned line reference are `tools/corpus/MANIFEST.json`, `governance/PUBLIC-AUDIENCE-AUDIT.md` and `governance/RELEASE-0.1.md`. All their lines lie before 1048 and read the same as before.
  - Of the 18 unpinned references I counted in forms, six point past 1048: COLOUR-BY-REFILL-KEEPS-THE-VIEW (two), OWNER-INVALIDATION, PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET, SHELL-MIGRATION-MILESTONE-5 and SHELL-SCALE-DISPLAY. The PUBLISH-FILTER-SENTENCE one still fitted main and now moves, with two more lines in the same sentence. The others already pointed at something else on main.
  - Of about 268 in `state/`, all are dated records.
- No link by heading into either page exists outside `state/`.

## 10. The three posture sentences

Posture (a): docs/09 changes nothing: no network path, stored data or grant is touched by this merge.
Posture (b): how the data plane admits a consumer, ADR-019 and ADR-020, changes nothing: no engine, kernel or protocol file differs from main.
Posture (c): what the page may call changes nothing: no capability file and no command differs, and `tauri.conf.json` changes in its version alone.

## Findings

**Correctness, blocking:** none. **Evidence, blocking:** none. **Documentation that must be fixed before the merge:** none.

**Notes, none blocking:**

- **N1, correctness, a lead on main's own code, not caused by this merge.** V21 has no test on main.
  - *Already ruled:* ADV-2026-12-24-48 item 8 keeps the three tests written for the branch out, so its absence is right.
  - *Still open:* the architect's form gate of that twin, step 9, also asked that the product line behind V21 be read against main's code at this merge and ruled by the advisor. That line is the `outcome.overBudget` term beside `lookRowsLetGo`. The custodian's paper names the test, not the line.
  - *My reading:* `ingestAndMaybeEstablishFrame` on main sets `lookRowsLetGo` only when rows were counted or the look's own batch let its entry go. A row cut whole for want of room is not counted, and main raises no flag when the cut row lies outside the view. So a look near the render budget whose emptied entry is let go by another tile's batch could keep the "held every row" exemption. The complete sentence could then stand over a view with an undrawn row.
  - *Not proven:* I ran nothing, and I did not establish that ordinary use reaches it.
  - *Smallest correction:* none here. A node for the advisor: main's line read or tested with V21's order.
- **N2, documentation.** The branch's note is now the last one in ADR-028, and three of its statements are not main's rule (answer 3). It can be told apart, so nothing is required. If the advisor wants it plainer, one more sentence in the closing line would do: "For main, the notes above hold." Clause check: main's own notes, all above it, state main's rule on Cancel, on such a move and on the count. The line is not the human's wording.
- **N3, documentation.** Until the README piece merges, main's `README.md` still calls v0.1.0 the current release and says v0.2.0 is being prepared, while `QUICKSTART.md` beside it is v0.2.0's page. This is the ruled order (ADV-2026-12-27-03), so it is only a reason to let the README piece follow at once.
- **N4, documentation.** Eighteen rows carry an answer given on older words (answer 4). No record may read those logs as a row run again on main; the form says the same.

## Files read

- **At HEAD, whole:** the form; ADV-2026-12-27-04; the custodian's paper on this merge; lay-in.mjs; the worker's report; the list of 44 names; `QUICKSTART.md` (also at the tag and at MAIN).
- **By script on MAIN, BRANCH, FORK and HEAD:** the eight files; `KNOWN-LIMITATIONS.md` by item; the walkthrough's rows and logs; the test files of answer 8.
- **In part:** ADR-028's notes; `candidateArmSession.ts`, `residencyStatus.ts`, `tileResidentSet.ts`, `tileIngest.ts`, `WorkingCanvas.tsx`; `publish.rs`; `README.md`; `scripts/plan/verify-cites.mjs`; the plan's node for this merge; the form of the fifth twin with its form and build gates; ADV-2026-12-24-48; the comments and directives that name whose words an item holds.
- **Not read:** any transcript, any background task's output file, any other folder of D:/wt but the two named.

REPORT PATH: state/consults/gates/2026-12-27-release-v0-2-merged-into-main-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, with two lines in the reviewer's own later wording: the added line of ADR-028 as a paraphrase, and the title in row 28 written out whole.**
