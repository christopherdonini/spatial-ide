*Lead-data's final text of Amendment 74 of the recovery offer's form (PR 370, Part 1 at 9bb5f557), with ADV-2026-12-06-24 and -25 applied, filed AS A DRAFT (ADV-2026-11-26-22) by the custodian. It is not the amendment: the advisor reads it first (ADV-2026-12-06-27 item 14), its twelve open points are answered by ADV-2026-12-06-27, and the custodian's script then fills its slots and applies that ruling. Its dispatch is noted at 2026-12-06T06:17:53Z (date -u, the hold note). Filed from the agent final message, received before 2026-12-06T06:30:22Z (date -u, the hold note), with the harness's two-space indent removed (38196 bytes, sha256 3e657ccb753fd4eff8638ff8fe6743fc7d76c7b73d7c4ffca0dfe025dd52b2e4); the agent wrote no file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T06:18:31.608Z to 2026-12-06T06:28:11.942Z, the model claude-opus-5-5 only (105 records); tool_use items Glob 4, Grep 68, Read 64 as the script counts them over the records; the script marks 0 calls that read files of the main checkout. No call refused. The slot table names absolute folders of read checkouts as the agent wrote them. Nothing of it is applied.*

---

DRAFT: READY WITH OPEN POINTS — Amendment 74 of governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md, PR 370 Part 1 at 9bb5f557. All 19 slot Olds stand exactly once. R-S10's old line is held only by product code, and that file is in the piece's list. Twelve open points follow. None blocks appending the text, but points 1 to 3 are best ruled before the worker reads it.

I ran no shell, no git and no hash. Every search was the Grep tool (ripgrep). "Verbatim" means copied from the read tool's output. Everything else is paraphrase. Line counts before the round come from filed records. Line counts for the round are my estimates.

=== AMENDMENT 74 BEGIN ===
## Amendment 74 — 2026-12-06 — class 8, class 9 and class 2 under ADV-2026-12-06-15, ADV-2026-12-06-24 and ADV-2026-12-06-25: the correction round on Part 1's line from 9bb5f557 (C2, C3, E1, E2, E3, D1, D2, F1, the three doc pairs and R-S10), its rows, its classes and its counts

*Lead-data's text, appended before any commit of the round. Every pair and every test text that a report or ruling gives was placed here by the custodian's script, byte for byte from its source, after that script checked that its Old stands once. Each pair below says its class. Nothing above is edited. Where an Old text of the form is part of a line, only that part is replaced in reading.*

1. **Authority and scope.**
   - **The rulings:**
     - ADV-2026-12-06-15 items 1 to 11 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-15-pr-370-the-recovery-offer-part-1-at-9bb5f557-every-correction-from-the-confirming-read-and-the-architects-recommendation-in-one-ruling.md`), with its item 11's clause "neither adds nor removes that case" withdrawn;
     - ADV-2026-12-06-24 items 1 to 10 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-24-pr-370-amendment-74-two-figures-as-class-8-five-ceilings-the-architect-drafts-three-doc-pairs-item-11-corrected.md`);
     - ADV-2026-12-06-25 items 1 to 8 (its filed path is added by the custodian at filing).
   - **The sources of the pairs and texts:**
     - the architect's recommendation, `state/consults/2026-12-05-b2-piece-1c-step-3-recovery-offer-recommendation-on-the-confirming-read-architect.md`;
     - the reviewer's confirming read, `state/consults/gates/2026-12-05-b2-piece-1c-step-3-recovery-offer-confirming-read-of-the-independent-review-at-9bb5f557-reviewer.md`;
     - the architect's three pairs, `state/consults/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-74-three-doc-pairs-and-the-refused-recover-architect.md`;
     - ADV-2026-12-06-25's four fences.
   - **The files the round touches.** Each is already on §2.11's list for Part 1, and no file is added:
     - `kernel/src/recovery.rs`: C2, L7, L11, P3, and `list_recoverable`'s comment;
     - `kernel/src/session_history.rs`: K-C50;
     - `kernel/tests/recovery_crash.rs`: K-C49;
     - `protocol/skp/SKP-V0.md`: L1, L6, L9;
     - `protocol/skp/src/v0/commands.rs`: P1;
     - `frontends/shell/src/skp/types.ts`: P2;
     - `frontends/shell/src/project/RecoveryOffer.tsx`: L3;
     - `frontends/shell/src/admission/formatRefusal.ts`: R-S10;
     - `frontends/shell/src/App.tsx`: E1;
     - `frontends/shell/src/project/RecoveryOffer.test.tsx`: S-13;
     - `frontends/shell/src/App.recover.test.tsx`: S-14, S-15 and the shared mock's edit.
     - The form's own pairs (L2, L10, L12, L13) and the four form texts of item 9 are held by this amendment. The form above is not edited.
   - **Not touched:**
     - `kernel/src/project/mod.rs` (§8 item 6, §5 I8), `kernel/src/lib.rs`, `kernel/src/project/store.rs`;
     - `kernel/tests/recovery.rs`: no existing test changes;
     - `protocol/skp/src/v0/{error,mod}.rs`, the conformance fixtures, src-tauri, `skp/client.ts`, `console/surfaceRegistry.ts`, `RefusalBlock.tsx`, `shownText.ts`, e2e;
     - `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `docs/adr/`, any manifest or lock.
     - No `pub` item, wire field, code or literal is added.
     - R-S5's words do not change; after C2, R-S5 shows at a start only (ADV-2026-12-06-15 item 2).
   - **What the commits hold** (ADV-2026-12-06-15 item 10): the commits of the round are on Part 1's line from 9bb5f557 and hold these corrections and nothing else. The round's head is Part 1's head.

2. **The pairs.** Each Old stood once at 9bb5f557 (code, test and protocol files) or in the form at 3d918e9c (form pairs), by the custodian's script.
   - **L1, C2.** `protocol/skp/SKP-V0.md` §13.3, the bullet on what listing does. Class 9 with C2 (ADV-2026-12-06-15 items 2 and 10).
     - This pair is aligned under ADV-2026-12-06-25 item 2. Its New is the architect's up to its last sentence, then that ruling's first fence.
     Old:
     {{OLD L1}}
     New:
     {{NEW L1}}
   - **L2, C2.** The form: Amendment 2 item 2's C-5 New text, its first sentence (§2.3's data-state bullet). Class 9 with C2 (ADV-2026-12-06-15 items 2 and 10).
     - This pair is aligned under ADV-2026-12-06-25 item 2. Its New is the architect's up to the clause from "at an open", then that ruling's second fence.
     Old:
     {{OLD L2}}
     New:
     {{NEW L2}}
   - **L3, C3.** `frontends/shell/src/project/RecoveryOffer.tsx`, the component's render, the line that returns nothing. Class 9 with S-13 (ADV-2026-12-06-15 items 3 and 10).
     Old:
     {{OLD L3}}
     New:
     {{NEW L3}}
   - **L6, E2.** `protocol/skp/SKP-V0.md` §14.3, the bullet on paths. Class 9 (ADV-2026-12-06-24 item 9).
     Old:
     {{OLD L6}}
     New:
     {{NEW L6}}
   - **L7, E2.** `kernel/src/recovery.rs`, the module doc's bullet on paths. Two lines go and four come, each 100 columns or fewer. Class 9 (ADV-2026-12-06-24 item 9).
     Old:
     {{OLD L7}}
     New:
     {{NEW L7}}
   - **L9, D1.** `protocol/skp/SKP-V0.md` §14.3, step (3), part of a line. Class 9 (ADV-2026-12-06-24 item 9). The reviewer's other words for this line are not taken (ADV-2026-12-06-15 item 7).
     Old:
     {{OLD L9}}
     New:
     {{NEW L9}}
   - **L10, D1.** The form §2.3, the `recover_session` bullet, part of a line. Class 2 (ADV-2026-12-06-24 item 9): what was built is not what this sentence said, and it is read with these words.
     Old:
     {{OLD L10}}
     New:
     {{NEW L10}}
   - **L11, D2.** `kernel/src/recovery.rs`, `folder_names`'s doc. Three lines go and three come. Class 9 (ADV-2026-12-06-24 item 9).
     Old:
     {{OLD L11}}
     New:
     {{NEW L11}}
   - **L12, F1.** The form: Amendment 4 item 5's `discard_recoverable` New text, part of a line. Class 2 (ADV-2026-12-06-24 item 9).
     Old:
     {{OLD L12}}
     New:
     {{NEW L12}}
   - **L13, F1.** The form §2.3, the `discard_recoverable` bullet, part of a line. Class 2 (ADV-2026-12-06-24 item 9).
     Old:
     {{OLD L13}}
     New:
     {{NEW L13}}
   - **P1.** `protocol/skp/src/v0/commands.rs`, `RecoverableData`'s doc. Three lines go and seven come. Class 9 with C2 (ADV-2026-12-06-25 item 1). By the architect, no published document of the protocol repeats this text.
     Old:
     {{OLD P1}}
     New:
     {{NEW P1}}
   - **P2.** `frontends/shell/src/skp/types.ts`, `RecoverableData`'s doc. One line goes and one comes. Class 9 with C2 (ADV-2026-12-06-25 item 1).
     Old:
     {{OLD P2}}
     New:
     {{NEW P2}}
   - **P3.** `kernel/src/recovery.rs`, `entry`'s doc. Two lines go and five come. Class 9 with C2 (ADV-2026-12-06-25 item 1).
     Old:
     {{OLD P3}}
     New:
     {{NEW P3}}
   - **R-S10.** `frontends/shell/src/admission/formatRefusal.ts`, `refusalGuidance`, the case for `skp.recoverable_record_not_for_this_open`.
     - It replaces the string's content only, kept on one line.
     - Class 9 (ADV-2026-12-06-25 item 3). The words are the advisor's under the delegation, not the human's.
     - R-S10's words are now ADV-2026-12-06-25 item 3's, in place of ADV-2026-11-23-39 item 1's that Amendment 13 item 5 records. §2.8's row for R-S10 is not edited and stays the draft as first filed.
     - R-S10 comes before the human's sight with the piece's other strings.
     Old:
     {{OLD R-S10}}
     New:
     {{NEW R-S10}}
   - **C2's code** (the architect's recommendation, section 1; this text paraphrases it). Class 9 (ADV-2026-12-06-15 items 2 and 10). The code is the worker's.
     - In `kernel/src/recovery.rs`, the at-open arm of `StepRecorder::list_recoverable` marks its judged record as an open's.
     - `entry` then gives `RecoverableData::Found {}` for an offered record at an open, with no `metadata` call. The start arm is unchanged.
     - The record's `locations.json` is not rewritten.
     - The comment in `list_recoverable` that says the data's place is looked at only after every lock is released is corrected by the worker with this code (ADV-2026-12-06-25 item 5).
   - **E1's code** (ADV-2026-12-06-15 item 4; the architect's recommendation, section 3; this text paraphrases them). Class 9. The code is the worker's.
     - In `frontends/shell/src/App.tsx`, `handleRecovered`'s arm for a project's record (`next === null`) makes the recovered filter the view's active filter, as the unsaved arm does, and records no step.
     - It reports that filter's query by the route the reopen's first look uses, so that a refusal raises the `viewport-refusal` condition the other two arms raise.
     - `applyFilterWith` is no longer called there. No new string is added.
     - At 9bb5f557, `issueViewportQuery` is local to the `[admitted]` effect, and `issueQueryRef` holds it. The worker names the route it takes, for each arm in force, in its report, and both gates read it.

3. **The rows.** Shell rows follow S-12b, and kernel rows follow K-C48. Each mutation is applied, run, recorded by name with its commit and reverted at the round's head (§4's last bullet).

| Id | File | Test | Mutation | Fails | Class |
|---|---|---|---|---|---|
| K-C49 | `kernel/tests/recovery_crash.rs` | `a_projects_record_whose_data_moved_is_offered_as_found_at_the_reopen_that_relinked_it` (see below) | **M-K49:** the at-open entry's state taken from the record's own place again | K-C49, at the entry's state | 9 |
| S-13 | `frontends/shell/src/project/RecoveryOffer.test.tsx` | `an_empty_list_with_more_shows_the_footer` (the reviewer's text, below) | **M-S13:** the offer returns nothing on an empty list whatever `more` says (L3's Old restored) | S-13: no footer shows | 9 |
| S-14 | `frontends/shell/src/App.recover.test.tsx` | `recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none` (the reviewer's text, below) | **M-S14:** in the arm for a project's record, the recovered filter is not made the view's active filter (ADV-2026-12-06-24 item 4) | S-14: the last request carries no recovered filter | 9 |
| S-15 | `frontends/shell/src/App.recover.test.tsx` | `a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter` (see below) | **M-S15:** the arm for a project's record does not report its query's outcome, so the refusal is not raised | S-15, at the condition's assertion | 9 |
| K-C50 | `kernel/src/session_history.rs`, `mod tests` | `the_records_locations_writer_refuses_a_path_over_the_stores_bound` (the reviewer's text, below) | **M-K50:** `locations_file` writing the path lossily on the store writer's refusal | K-C50, at `expect_err` | 9 |

   - **K-C49** (ADV-2026-12-06-24 item 3; the architect's recommendation, section 1). No report gives its text, so the worker writes it to this description and both gates read it. It reuses K-C19's harness:
     - crash in `project` mode;
     - move `data/parcels.parquet` to another folder;
     - reopen through `open_project_command` with `relink` set to the new path;
     - assert that `list(Some(&handle))` gives one entry with `RecoverableData::Found {}`;
     - assert that `recover(&hex, Some(&handle))` is accepted with `opened` null.
     - It drives the real seam `open_project` → `reopened()` → `list_recoverable(handle)` → `recover_session`.
     - The test's name is lead-data's draft.
   - **S-13**, the reviewer's text. In its comment, the span `(the row's id is the form's)` is replaced by `S-13`. Every other byte is the reviewer's (ADV-2026-12-06-24 item 5).
     Old:
     {{OLD L4}}
     New:
     {{NEW L4}}
   - **S-14**, the reviewer's text.
     - In its comment, the span `(the row's id is the form's)` is replaced by `S-14` (ADV-2026-12-06-24 item 5).
     - The mutation's words in that comment are the worker's, for M-S14 as E1's code leaves the arm. The worker records the observed failure by name (ADV-2026-12-06-24 item 4).
     - Every other byte is the reviewer's.
     Old:
     {{OLD L5}}
     New:
     {{NEW L5}}
   - **S-15** (lead-data's description). No report gives its text, so the worker writes it to this description and both gates read it.
     - It reopens as S-14 does, with a recover reply whose `opened` is null and which holds a `filter.apply` step.
     - The stream manager's mock refuses that filter's request with the mocked client's `SkpCallError`.
     - It asserts three things: a `viewport-refusal` condition is raised for the open; the view's active filter is the recovered one; and `mocks.recorded` is `[]`.
     - No new string.
   - **The shared mock's edit, for S-15** (ADV-2026-12-06-24 item 3; class 9). In `App.recover.test.tsx`, `mocks` gains one member: the reply that `MockViewportStreamManager.requestViewport` gives for a request.
     - By default it is the reply that mock gives at 9bb5f557, issued with `st_1`.
     - It is reset in `beforeEach` with the other members.
     - `requestViewport` still records the request's filter first.
     - No assertion of S-4, S-5 or S-6 changes. If one must, the worker stops, and it goes to the advisor.
   - **K-C50**, the reviewer's text, at the end of `mod tests`.
     Old:
     {{OLD L8}}
     New:
     {{NEW L8}}
   - **Unrun:**
     - K-C49 and S-15 have no text in any report;
     - the texts of S-13, S-14 and K-C50 are the reviewer's and have not been run;
     - C2's code and E1's code are the worker's.
   - **Red at 9bb5f557, by behaviour.** Each is committed and run red at a named commit before its code:
     - K-C49: the record's own place is gone, so `entry` gives `NotFound`;
     - S-13: the offer returns nothing, so no footer shows;
     - S-15: `handleRecovered` drops `applyFilterWith`'s refused outcome, so no condition is raised, and the active filter is not the recovered one.
   - **The exception** (ADV-2026-12-06-24 item 3). S-14 and K-C50 pin behaviour that exists at 9bb5f557, so they pass there.
     - Each rests on its mutation alone, observed at the round's head: applied, run, recorded by name with its commit, and reverted.
     - This is an exception to §4's heading rule, declared here before the code, as Amendment 10 item 4 declared one.
   - **No other existing test changes** (§5 I3).

4. **R-S10's holders** (ADV-2026-12-06-25 item 3).
   - At 9bb5f557, the old line is held only by `frontends/shell/src/admission/formatRefusal.ts`, `refusalGuidance`, in the case for the code ending `_not_for_this_open`. That file is on §2.11's list. No test, e2e suite or walkthrough row holds it.
   - Its other echoes are not at this head:
     - the third bullet of KNOWN-LIMITATIONS' new item, ADV-2026-11-23-39 item 5, which Part 2 lands (item 10 below);
     - the ruling's own file.
   - In the same `refusalGuidance`, the comment above the recovery cases names ADV-2026-11-23-39 item 1 for R-S8 to R-S10. It is not R-S10's line, and no pair is given for it.

5. **The classes.**
   - **Class 8, recorded before the code** (ADV-2026-12-06-24 item 1). No figure of the form is moved, and §7 is not edited. The counts by the form's command are given again at the closing amendment.
     - **Kernel product**, figure 1,620 (Amendment 62 item 3).
       - Estimate after the round: about 1,632, in a range of 1,629 to 1,636. On the three-file list it is about 1,630.
       - Cause: C2's code and comment, L7, P3, and K-C50's unit test in `session_history.rs`, all from the round that ADV-2026-12-06-15 orders.
     - **Shell tests**, figure 550 (Amendment 62 item 3).
       - Estimate after the round: about 572 by §2.11's list, in a range of 567 to 582; about 590 on the larger count.
       - Cause: S-13, S-14, S-15 and the shared mock's edit, from the same round.
   - **Class 9**, one line per row or pair:
     - C2's code, K-C49, L1, L2, P1, P2, P3 (ADV-2026-12-06-15 items 2 and 10; ADV-2026-12-06-25 item 1);
     - L3 with S-13 (ADV-2026-12-06-15 items 3 and 10);
     - E1's code, S-14, S-15 and the shared mock's edit (ADV-2026-12-06-15 item 4; ADV-2026-12-06-24 item 3);
     - K-C50 (ADV-2026-12-06-15 item 6);
     - L6 and L7 (E2), L9 (D1 in the protocol document) and L11 (D2) (ADV-2026-12-06-24 item 9);
     - R-S10 (ADV-2026-12-06-25 item 3).
   - **Class 2**, each with its reason, read with the new words. The sentences above are not edited.
     - L10 (D1), and L12 and L13 (F1): what was built is not what those sentences say (ADV-2026-12-06-24 item 9).
     - The four form texts of item 9: C2 makes them untrue at an open (ADV-2026-12-06-25 item 5).
   - If a gate finds that a class does not fit, it says so, and that goes to the advisor (ADV-2026-12-06-24 item 9).

6. **The five ceilings** (ADV-2026-12-06-24 item 2).
   - **How they are counted:**
     - the command is §2.11's with Amendment 2 N-8's exclusions, `git diff --numstat 97e2156d...<head>`, insertions plus deletions;
     - an edit of a line Part 1 added changes no count, and a line added counts one;
     - "Before" is the count recorded at 8a6ab2d3 (the reviewer's run part, section 5), which 9bb5f557 left unchanged but for one SKP-V0 comment line, an edit (Amendment 70 item 3).

| Group | Figure | Before | The round (estimate) | After | Class 8 |
|---|---|---|---|---|---|
| kernel product | 1,620 | 1,607 (Amendment 71 item 4; 1,605 on the three-file list) | C2 and its comment +6 (+3 to +10); L7 +2 (4 for 2); L11 0 (3 for 3); P3 +3 (5 for 2); K-C50 +14 (18 for 4, the first three and the last line kept); total +25 (+22 to +29) | 1,607 + 25 = 1,632 (1,629 to 1,636); or 1,605 + 25 = 1,630 | passed, item 5 |
| kernel tests | 1,510 | 1,454 (Amendment 63 item 2) | K-C49 +40 (+35 to +50; K-C19 alone is 39 lines) | 1,454 + 40 = 1,494 (1,489 to 1,504) | within |
| protocol | 335 | 327 (Amendment 70 item 3) | L1 0, L6 0, L9 0 (each replaces part or all of one line Part 1 added); P1 +4 (7 for 3) | 327 + 4 = 331 | within |
| shell product | 528 | 399 (Amendment 63 item 2) | L3 0; P2 0; R-S10 0 (one line for one); E1's code with its doc comment +4 (+2 to +12) | 399 + 4 = 403 (401 to 411) | within |
| shell tests | 550 | 503 by §2.11's list, 521 on the larger count (Amendment 63 item 2) | S-13 +8 (10 for 2); S-14 +31 (34 for 3); S-15 with the mock's edit +30 (+25 to +40); total +69 (+64 to +79) | 503 + 69 = 572 (567 to 582); 521 + 69 = 590 (585 to 600) | passed, item 5 |

   - **Part 1 as a whole** is not one of the five, and it is given for the closing amendment only. It was 5,497 lines over 46 files at 8a6ab2d3, against Amendment 21 item 2's 5,200 and 47, which ADV-2026-12-01-18 item 2 moves with the groups. The round adds about +142 (+127 to +174) and no file.

7. **The declared gap** (ADV-2026-12-06-24 item 7; ADV-2026-12-06-25 item 7).
   - Whether a record's header dataset can differ from the reopen's in ordinary use is not known. It stays a declared gap.
   - In ADV-2026-12-06-24 item 7's words (verbatim): "for a record whose dataset differs from the reopen's and whose own place is gone, the correction turns an entry that offered Discard only into one that is offered and then refused at Recover."
   - Such a record whose own place still exists is already offered and refused at 9bb5f557 (the architect's three pairs, section 4, point 2). R-S10's new words are what the user is shown at that refusal.
   - No test is added for "`not-found` is not given at an open" beyond K-C49. That clause rests on C2's code, which both gates read.

8. **The gates** (ADV-2026-12-06-15 item 10; ADV-2026-12-06-24 item 8; ADV-2026-12-06-25 items 3, 4, 5 and 7). Both gates read the whole round, from 9bb5f557 to its head, each with its three posture sentences for the round as a whole. A "changes" or a "cannot say" goes to the human. Both gates also:
   - check each clause of R-S10's new line against the code, and say so;
   - read what the page shows at a start with no entry and more kept, and say whether the heading above the empty list (R-S1) is true of it. They read both ways the state is reached: a start's reply with no records and `more` true; and a start's list whose last entry is recovered or discarded while `more` is true (`drop` keeps `more`);
   - read the corrected comment in `list_recoverable`;
   - read K-C49's and S-15's texts, C2's code for "`not-found` is not given at an open", and E1's route as the worker names it.
   - An untrue clause, or an untrue heading, goes to the advisor before the commit that carries it.

9. **The four form texts** that C2 makes untrue at an open (ADV-2026-12-06-25 item 5; the architect's three pairs, section 4, point 3). Each is read as about a start, class 2, and none is edited:
   - §2.4's bullet added by Amendment 2 item 2 (C-7), with the clause Amendment 4 item 7 (N-16) extends (verbatim fragment: "and it calls `metadata` once on each listed record's data path");
   - §2.12's D3 row as Amendment 2 item 2 (C-5) words it (verbatim: "existence by metadata at the list, full `check` at accept, shown (§2.7)");
   - OPEN-1 (C)'s text, as Amendment 2 item 2 (C-7) adds it (verbatim fragment: "(C) At the list, only whether the data path exists, by metadata");
   - Amendment 2 item 8 (c)'s bound (verbatim fragment: "plus 256 dedupe reads and one metadata call per listed record").

10. **Part 2** (ADV-2026-12-06-25 item 6).
    - Two bullets of KNOWN-LIMITATIONS' new item (ADV-2026-11-23-39 item 5) become untrue with C2 and with R-S10's new words: its second bullet, on data that cannot be found, and its third, on a Recover refused after a change. The advisor rules that item's words again before Part 2's words land.
    - Part 2's draft of the item goes to the advisor with those two bullets marked.
    - Part 2's message also carries F1's words and the note on D1 (ADV-2026-12-05-51 item 6; ADV-2026-12-05-41 item 4). Part 2 keeps §14.3's D1 words true when it rewrites the open's judgement (the architect's recommendation, section 4).

11. **The order of landing** (ADV-2026-12-06-24 item 10; ADV-2026-12-06-25 item 8):
    1. this amendment, committed with every pair and row, before any worker on PR 370;
    2. K-C49, S-13 and S-15 committed and run red at a named commit on Part 1's line from 9bb5f557. S-14 and K-C50 may be in that commit, recorded as passing;
    3. the code and the words;
    4. both gates;
    5. then Part 2, on the round's head.
    - At the merge check, the advisor compares ADV-2026-12-06-25's fences and the taken pairs with the diff, by script.

12. **E3's condition** (ADV-2026-12-06-15 item 6). On Windows, `std::path::absolute` in `locations_file` may refuse the long path before the store's writer is reached. If so, K-C50's `starts_with` assertion prints the detail. The worker reports what the assertion showed, changes nothing in the row, and the row goes to the advisor.
=== AMENDMENT 74 END ===

## Slot table

**How the sources are laid out:**
- **The architect's recommendation (L1, L2, L6, L9, L10, L12, L13):** each Old and New is an inline span on one line after "Old (verbatim): " or "New: ". The text runs from the first backtick after that label to the last backtick on the line, both excluded, because the text itself holds backticks.
- **L7:** each line is indented four spaces and wrapped in backticks. Drop the indent and the two outer backticks, and join the lines with LF.
- **The reviewer's read (L3, L4, L5, L8, L11):** plain ``` fences, holding the code's own indentation.
- **The three pairs (P1 to P3):** ````text fences. The Old is between the "Old:" and "New:" lines; the New is from "New:" to the fence's end.
- **ADV-25:** the four ````text fences, numbered 1 to 4 in order.

The first 60 characters below are verbatim from the source. Where a 60th character is a space, it is said.

**L1**
- Source: the architect's recommendation. Section "## 1. C2: a project's open after the data moved", pair 1.
- Old, first 60 (verbatim):
```
- **Listing removes nothing and never opens the data.** `fou
```
- New, first 60 (verbatim; the architect's New):
```
- **Listing removes nothing and never opens the data.** At a
```
- Target: `protocol/skp/SKP-V0.md` at D:/wt/recov. **Once.** Grep of the whole Old, regex-escaped: one match.
- Aligned (ADV-25 item 2):
  - The tail replaced begins with these first 40 characters (verbatim; the 40th is a space):
  ```
  At an open, a record that is offered is 
  ```
  - That tail runs to the end of the architect's New, and ADV-25 fence 1 replaces it.
  - Keep the New up to "the check. ", including the space after the full stop.

**L2**
- Source: the architect's recommendation. Same section, pair 2.
- Old, first 60 (verbatim):
```
the data's state, from metadata alone (OPEN-1 (C)): `std::fs
```
- New, first 60 (verbatim; the architect's New):
```
the data's state (OPEN-1 (C)): at a start, from metadata alo
```
- Target: the form at D:/wt/read-1206e. **Once.** Grep of the whole Old: one match, in Amendment 2 item 2's C-5 New fence.
- Aligned:
  - The tail replaced begins with these first 40 characters (verbatim):
  ```
  at an open, an offered record is `found`
  ```
  - ADV-25 fence 2 replaces it. Keep the New up to "`not-found`; ".

**L3**
- Source: the reviewer's read. Section "### C3: a list with no entries and `more: true` shows nothing.", pair 1 (code).
- Old, first 60 (verbatim, two leading spaces):
```
  if (listed === null || listed.entries.length === 0) return
```
- New, first 60 (verbatim):
```
  if (listed === null || (listed.entries.length === 0 && !li
```
- Target: `frontends/shell/src/project/RecoveryOffer.tsx`. **Once.** Grep, anchored at the line's start.

**L4 (S-13)**
- Source: the reviewer's read. Same section, pair 2 (test).
- Old and New, first 60: the same. The first 57 characters are the whole first line below (verbatim). The 58th is an LF, and the 59th and 60th are two spaces.
```
    expect(texts(".recovery-more")).toEqual([MORE_TEXT]);
```
- Target: `frontends/shell/src/project/RecoveryOffer.test.tsx`. **Once.** Grep, multiline, `\r?\n` at each line end; the first line also stands once.
- After placing, the script replaces the span `(the row's id is the form's)` with `S-13`. The span stands once in this New.

**L5 (S-14)**
- Source: the reviewer's read. Section "### E1: no test above the kernel exercises Recover of a project's record (`opened: null`).", pair 1.
- Old and New, first 60 (verbatim, the same):
```
    expect(texts(".reopen-notice")).toEqual([CHANGED_TEXT.re
```
- Target: `frontends/shell/src/App.recover.test.tsx`, the file's end. **Once.** Grep, multiline.
- The span `(the row's id is the form's)` is replaced with `S-14`. See open point 1 for the mutation's words.

**L6**
- Source: the architect's recommendation. Section "## 2. E2: a path in a `recover_session` refusal", pair 1.
- Old and New, first 60 (verbatim, the same; the 60th is a space):
```
- **No reply carries a path.** A refusal names the record's 
```
- Target: `protocol/skp/SKP-V0.md`. **Once.** Grep of the whole Old.

**L7**
- Source: the architect's recommendation. Same section, pair 2.
- Old, first 60 (verbatim; the 60th is a space):
```
//! - **No reply carries a path.** The data's place is read 
```
- New, first 60 (verbatim):
```
//! - **No reply carries a path, but for an engine refusal's
```
- Target: `kernel/src/recovery.rs`, the module doc. **Once.** Grep, multiline.

**L8 (K-C50)**
- Source: the reviewer's read. Section "### E3: K-C8 never provokes the refusal that its name and the writer's doc comment describe.", pair 1.
- Old and New, first 60 (verbatim, the same; eight leading spaces):
```
        let absolute = std::path::absolute(&at).expect("an a
```
- Target: `kernel/src/session_history.rs`, the file's end. **Once.** Grep, multiline.

**L9**
- Source: the architect's recommendation. Section `## 4. D1: SKP-V0 §14.3 "the same judgement as the list's"`, pair 1.
- Old, first 60 (verbatim):
```
the read of the history and the same judgement as the list's
```
- New, first 60 (verbatim):
```
the read of the history and the judgement a start's list mak
```
- Target: `protocol/skp/SKP-V0.md`. **Once.** Grep of the whole Old, ", refused as" included.

**L10**
- Source: the architect's recommendation. Same section, pair 2.
- Old, first 60 (verbatim):
```
validates the record name and re-checks the listing conditio
```
- New, first 60 (verbatim):
```
validates the record name and judges the record as a start's
```
- Target: the form at MAIN, §2.3. **Once.** Grep.

**L11**
- Source: the reviewer's read. Section "### D2: the doc comment of `folder_names` states a Windows fact that no test shows.", pair 1.
- Old and New, first 60 (verbatim, the same):
```
/// root that is there and cannot be read gives the error `re
```
- Target: `kernel/src/recovery.rs`. **Once.** Grep, multiline.

**L12**
- Source: the architect's recommendation. Section `## 5. F1: Discard's "re-check the listing conditions"`, pair 1.
- Old: the whole Old is 54 characters (verbatim):
```
3. lock and read, and re-check the listing conditions;
```
- New, first 60 (verbatim):
```
3. take the lock without waiting; the listing's conditions a
```
- Target: the form at MAIN, Amendment 4 item 5. **Once.** Grep.

**L13**
- Source: the architect's recommendation. Same section, pair 2.
- Old: the whole Old is 51 characters (verbatim):
```
validates and re-checks the record, takes the lock,
```
- New, first 60 (verbatim):
```
validates the name, refuses a record this run holds or is wo
```
- Target: the form at MAIN, §2.3. **Once.** Grep.

**P1**
- Source: the architect's three pairs. Section "## 1. The three pairs", pair 1 (P1).
- Old, first 60 (verbatim; the 60th is a space):
```
/// What the kernel found when it looked at the data file's 
```
- New, first 60 (verbatim):
```
/// Why the record cannot be recovered, or what the kernel k
```
- Target: `protocol/skp/src/v0/commands.rs`. **Once.** Grep, multiline.

**P2**
- Source: the architect's three pairs. Same section, pair 2.
- Old, first 60 (verbatim):
```
/** What the kernel found at the data file's place by its me
```
- New, first 60 (verbatim):
```
/** Why the record cannot be recovered, or what the kernel k
```
- Target: `frontends/shell/src/skp/types.ts`. **Once.** Grep.

**P3**
- Source: the architect's three pairs. Same section, pair 3.
- Old, first 60 (verbatim):
```
/// An entry of the list, from a judged record. `metadata` o
```
- New, first 60 (verbatim; the 60th is a space):
```
/// An entry of the list, from a judged record. At a start, 
```
- Target: `kernel/src/recovery.rs`. **Once.** Grep, multiline.

**R-S10**
- Source: ADV-25 fence 3 (Old) and fence 4 (New), under its item 3.
- Old and New, first 60 (verbatim, the same):
```
[P6 placeholder] These changes can be recovered only right a
```
- Target: `frontends/shell/src/admission/formatRefusal.ts`. **Once** (inside the string literal in `refusalGuidance`).
- The searches:
  - Grep for `recovered only right after` over all of D:/wt/recov gave three hits: this one, and two in the ADV-2026-11-23-39 directive under state/directives.
  - Grep for `before any change is made`, and for `not_for_this_open` under frontends, gave this file only, outside state/ and governance/.
  - No test, e2e or walkthrough file holds the line.

## Olds not found once

None.

## Open points (each with its evidence; I choose none)

1. **S-14's comment: two items of ADV-24 pull different ways.**
   - Item 4 says (verbatim): "The worker words the mutation's line for the code as E1 leaves it."
   - Item 5 says (verbatim): "Every other byte of the reviewer's two tests is copied as given."
   - The reviewer's comment names the `void applyFilterWith(...)` line, which E1's code removes.
   - The draft gives the comment's mutation clause to the worker (amendment item 3). It is not settled whether "the mutation's line" means that comment line.
2. **The bytes that replace the phrase.**
   - Taken literally, "replaced by the row's id" (ADV-24 item 5) gives `// RECORDED MUTATION S-13: …`, and that is what the draft uses.
   - The file's own rows read `// RECORDED MUTATION for S-4: …`.
   - I could not confirm that the apostrophes in the span are ASCII; the script checks it.
3. **"Before the commit" and the order.**
   - ADV-25 items 3 and 4 send an untrue clause or heading to the advisor "before the commit that carries it".
   - ADV-24 item 10 and ADV-25 item 8 put both gates after the code and the words.
   - Who checks before the commit, the worker or the custodian, is not said.
4. **What class 8 binds now.**
   - Amendment 62 item 3 sends a count that would pass a figure to the advisor before the commit.
   - Amendment 32 item 5 recorded class 8 with a new cap ("to at most 1,460").
   - ADV-24 item 1 records class 8 with the estimate and moves no figure. It does not say whether a count above the estimate's upper end, about 1,636 and about 582, stops the worker.
5. **Part 1 as a whole.** Its 5,200 lines were already passed at 8a6ab2d3 (5,497 lines). ADV-24 item 2 names five groups and not the whole. The draft gives the whole's estimate for the closing amendment only.
6. **A possible fifth form text.** §2.9's seam line, as Amendment 2 item 2's C-5 revises it (verbatim fragment: "`std::fs::metadata` → listing;"), also reads as untrue at an open. The architect named four texts, and ADV-25 item 5 says "the four".
7. **Two comments become untrue with no pair given:**
   - `handleRecovered`'s doc comment in `App.tsx` says the project's-record filter goes through `applyFilterWith` and commits nothing, which is untrue after E1;
   - the comment above the recovery cases in `refusalGuidance` names ADV-2026-11-23-39 item 1 for R-S8 to R-S10, which is partly untrue after R-S10's change.
   - ADV-25 item 5 lets the worker correct `list_recoverable`'s comment with C2's code. Whether these two go the same way, or come first as Old and New, is not ruled.
8. **The second way to the empty page.** At 9bb5f557, when the last entry of a start's list is recovered or discarded while `more` is true, the offer disappears. After C3 it stays, with R-S1 over an empty list and R-S7, because `drop` keeps `more`. The draft puts this in the gates' read under ADV-25 item 4; that is lead-data's reading of the item.
9. **E1's route.** `issueViewportQuery` is local to the `[admitted]` effect, and `issueQueryRef` holds it at the head. No report says how the candidate (tiled) arm's first look reports a refusal, or which route E1 takes there.
10. **The merge check for R-S10.** ADV-2026-11-23-39 item 7 compares each string with that ruling byte for byte, and Amendment 13 item 5 records R-S1 to R-S12 as its words. After this round, R-S10 matches ADV-25 item 3 instead. The draft says so in item 2. §2.8's row ("These changes belong to another open of this project.") was the first draft and was never R-S10's text at the head.
11. **L2's class.** ADV-24 item 9 does not name L2, the C-5 form pair. The draft classes it 9 with C2, under ADV-15 items 2 and 10.
12. **Part 2's other texts that C2 touches, not ruled:**
    - §2.7's bullet "a `not-found` entry offers Discard only;" (verbatim);
    - §9's OP-R4 ("data moved, then not found, Discard only", verbatim). After C2, a project's record whose data was moved and relinked shows Recover at the project's open;
    - Part 2's walkthrough rows, which may echo R-S10.

## Files read, with the part read

At D:/wt/read-1206e (MAIN, 3d918e9c):
- `kernel/README.md` and `engine/README.md`: the Owner's index sections, whole.
- My first draft, `state/drafts/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-74-lead-data-draft.md`: whole.
- ADV-2026-12-06-24, ADV-2026-12-06-15 and ADV-2026-11-23-39: each whole.
- The architect's three pairs (2026-12-06), the architect's recommendation (2026-12-05) and the reviewer's confirming read (2026-12-05): each whole.
- `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-reviewer-run-part.md`: section 5, and one search.
- The form:
  - the heading list;
  - the title to Amendment 1's heading (§0 to §10);
  - Amendment 2 from its head to item 4's start;
  - Amendment 4: item 1 to item 2's step 2, and item 4's tail to item 7's N-16 and N-17;
  - Amendment 10 to the note's head;
  - Amendments 13 to 16, 21 to 24 and 32;
  - Amendments 58 to 73;
  - searches for `metadata`, R-S10, the row and mutation ids, and each form Old.

At D:/wt/recov (9bb5f557):
- `kernel/src/recovery.rs`: `judge` and `entry`; `list_recoverable`; `adopt_bound` and `bindable`; searches.
- `frontends/shell/src/App.tsx`: `handleReopened` and `handleRecovered`; `applyFilter`'s tail; `reportViewportOutcome`'s head; `issueViewportQuery` to the first look; searches.
- `frontends/shell/src/App.recover.test.tsx`: whole.
- `frontends/shell/src/project/RecoveryOffer.tsx`: `discard` to the end; searches.
- `frontends/shell/src/admission/formatRefusal.ts`: the recovery cases.
- `frontends/shell/src/admission/formatRefusal.test.ts`: the guidance tests.
- `frontends/shell/src/admission/noCut2Language.test.ts`: whole.
- Searches only:
  - `kernel/tests/recovery_crash.rs`, `kernel/src/session_history.rs`, `protocol/skp/SKP-V0.md`, `protocol/skp/src/v0/commands.rs`, `frontends/shell/src/skp/types.ts`, `frontends/shell/src/project/RecoveryOffer.test.tsx`;
  - the R-S10 phrases over the worktree, and `not_for_this_open`, `refusalGuidance` and `P6 placeholder` under the shell's tests.

REPORT PATH: state/drafts/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-74-final-text-lead-data-draft.md (I wrote no file; the sha256 is the custodian's, at filing.)

No call was refused.
