# PR 370, the recovery offer: the architect's narrow gate at d30a1681 (ADV-2026-12-10-05 item 12): PASS WITH NOTES

*Filed by the custodian. The final message of the architect (Opus) on the removal of K-C51 and the words commit of PR 370; by the facts script its first call was at 2026-12-10T03:56:04.188Z and its last at 2026-12-10T04:02:44.220Z, on claude-opus-5-5 alone, its calls Glob 4, Grep 56, Read 82, SubagentHandback 1. Received before 2026-12-10T04:03:31Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14605 bytes, sha256 d9ee619f550fb29c4f868be011dd1656b55f7b2f067f0ca7816211daceb6e4ce). Nothing is changed. The custodian read both findings in the code at that head and they hold. The words of N-1 differ from those of the reviewer for the same sentence, so both went to the advisor (ADV-2026-11-27-10 item 2).*

---

**PASS WITH NOTES**: cut/b2-piece-1c-step-3-recovery-offer @ d30a168175eda789547da835f7547c7a45507477

PR 370, the last narrow gate, architect. Read only, no runs. It covers fa063c1cde8f73f5befb3f7fa26fe49d0fe2dfe8 (the removal) and d30a168175eda789547da835f7547c7a45507477 (the words). Grounds: hard reviews, concurrency and persistence (ADV-2026-11-18-02 item 2).

**In short**
- E-1 is closed: K-C51 and `HELD_FOR` are gone, and nothing else went with them.
- Every text of Amendment 83 items 3 to 12 stands as ruled. The words patch changes nothing else.
- Two Documentation findings remain, both to be fixed before the merge with no re-gate. N-1 is one sentence of item 76's bullet 3 (TO THE ADVISOR). N-2 is one clause of item 76's comment.

Every Old and every item marked verbatim is byte-copied. The rest is paraphrase.

## 1. The removal

- **Only deletes?** Yes. The patch touches `kernel/src/recovery.rs` alone, with removed lines and no added line.
- **Only those two?** Yes: `HELD_FOR` with its doc, and K-C51 (`recover_runs_a_projects_twin_search_only_under_the_gate`) with its doc.
- **Still named anywhere?** No. A case-insensitive search of the checkout for `HELD_FOR`, `K-C51`, `KC51`, `M-K51` and the test's name gave no match.
- **Anything left unused?** No, by reading. `SEEN_WITHIN`, `gate_is_taken`, `ONE_AT_A_TIME`, `Duration` and `Instant` serve K-C44a, K-C45 and K-C46. I compiled nothing.
- **Amendment 83 item 13: true.**
  - `adopt_bound` takes `gate: MutexGuard<'static, ()>` by value. After `bindable` it calls `remove_twins`, then `drop(gate)`, then `cut`.
  - The order rests on review, on that guard, and on the comment of step 4a.
  - No row tests it. K-C45 is refused before `adopt_bound`. In `kernel/tests/recovery.rs` only one test starts threads, and it races two listings. `kernel/tests/recovery_crash.rs` starts no thread.

## 2. The texts landed as ruled

**How I compared.**
- I searched `KNOWN-LIMITATIONS.md` and `MANUAL-WALKTHROUGH.md` at H for each New of Amendment 83, and for each Old or a distinctive part of it.
- I read the two source comments at H against the fences.
- I read the words patch whole, its removed lines against its added lines.
- I can run no hash or byte comparison. I took H from the brief and checked that the checkout's text is the patch's result.

| Amendment 83 item | New stands at H | Old gone |
|---|---|---|
| 3, bullet 2 | yes, whole bullet to the line's end | yes |
| 4, bullet 3 | yes, whole bullet to the line's end | yes |
| 5, bullet 7's first condition | yes | yes |
| 6, the comment's four changes | yes, all four | yes |
| 7, item 4, sentence and comment | yes | yes |
| 8, item 10, sentence and comment | yes | yes |
| 9, item 70's comment, part (7) | yes | yes |
| 10, one blank line fewer before item 77 | yes | yes |
| 11, row AI7 | yes | yes |
| 12, the two source comments | yes | yes |

- **Nothing else changes.** The patch touches four files: `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `frontends/shell/src/style/document.ts` and `kernel/src/session_history.rs`.
- **Not checked:** Part AI's size (14960 bytes) and its sha256. The advisor compares them at the merge check.

## 3. True of the code?

**Item 76, bullet 2**
- File not found, Discard only, no re-link: HOLDS. `entry` in `kernel/src/recovery.rs`; `entryOf` in `RecoveryOffer.tsx`.
- File found, listed with Recover: HOLDS. The same two.
- Recover refused if the file cannot then be opened: HOLDS. `adopt_new`; K-C22 shows a refused open leaves the record listed.
- Always so after an open by row position: HOLDS by reading. `adopt_new` sends `set_aside_file_id` false, and `admit_identity` in `engine/src/dataset.rs` then refuses the column. The missing test is already ruled.
- Recover does not offer the choice: HOLDS. `RecoveryOffer` shows only `RefusalBlock`.
- A saved session's changes offered at its project's open, also after a chosen file: HOLDS. `at_open`, `bindable`, `reopened`; K-C49.

**Item 76, bullet 3**
- Counts as never saved while the project is not saved in that run: HOLDS. `reopened`, `record_step`.
- Also after a save there, while the offer is unanswered or another window holds the history: HOLDS for the state it names. `adopt_project`, `copy_under`. What follows a Discard is **N-1**.
- Offered at a start, under the data file's name: HOLDS. `walk`, `judge`, `entryOf`.
- Recover opens the data file and not the project, with only the later changes: HOLDS. `adopt_new`, `handleRecovered`.
- An unchanged filter or style value does not come: HOLDS. `handleReopened` records no step; `handleStyleCommit` records only what differs.
- A changed filter comes back whole: HOLDS. `changeClauses`, `commitFilterChange`.
- The project file is not changed: HOLDS. `recover_session` and `discard_recoverable` name no project file.
- After a Recover at the open, later changes join the recovered ones, are not listed at a start, and are offered at the next open: HOLDS. `push`, `record_step`, `walk`, `at_open`; K-C19 shows the binding and the continued record.

**Item 76, bullet 7, first condition**
- The project the session had open, data at the same place: HOLDS. `candidate` needs equal `locations.json` bytes, then gives `Verdict::Locked` for `Probe::Busy`.
- Or a copy of that project: HOLDS. A copy keeps the dataset's identity, and `locations_to_bytes` writes that identity and the path.
- Not listed, and the start says more are kept: HOLDS. `list_recoverable`; K-C26.

**Item 4, the changed sentence**
- The filter, as one card: HOLDS. `read_kept_intents`, `applyViewTransition`.
- The style values that were set, not the view: HOLDS. `handleRecovered` sets no view.

**Item 10, the changed sentence**
- At that path, with that assertion and that declaration, without asking: HOLDS. `adopt_new`.

**The comments**
- Item 4: HOLDS. `read_kept_intents`, `handleRecovered`.
- Item 10: HOLDS. `adopt_new`.
- Item 70, part (7): HOLDS. `judge` gives `Say::Only` in each case named.
- Item 76, the rulings clause: HOLDS.
- Item 76, bullet 2's addition: HOLDS. `adopt_new`, `RecoveryOffer`.
- Item 76, bullet 3's addition: HOLDS. `adopt_project`, `adopt_bound`, `push`, `record_step`, `walk`, `at_open`, `changeClauses`, `commitFilterChange`.
- Item 76, bullet 7's addition: HOLDS for `Verdict::Locked`. One case of `Verdict::Withheld` does not fit it: **N-2**.

**The two source comments**
- `kernel/src/session_history.rs`: HOLDS. `recovery.rs` reads through the locked handle with `recover_bytes`. Only files under `kernel/tests` call `recover(`. The test it names is in `kernel/tests/session_history_crash.rs` and calls `recover` on what an aborted process left.
- `frontends/shell/src/style/document.ts`: HOLDS. `handleStyleCommit` records the steps and `handleRecovered` applies them. No shell source file uses `localStorage`; the word stands only in comments.

**Row AI7:** HOLDS. `StylePanel` starts closed, and its closed label is `▸ Style`.

## 4. Together

The ten bullets agree with each other and with items 3, 4, 10, 43, 69, 70 and 73. I found no contradiction. The pairs that could have clashed:
- **Bullets 3 and 7:** bullet 3 offers the changes at a start; bullet 7 withholds them while another window holds the project's history. Both are true, one after the other.
- **Bullets 3 and 4:** after a change, Recover at the open is refused, so only Discard answers that offer. That is the road to N-1.
- **Bullet 2 and item 3:** a new open asks for the row position choice again; Recover does not ask.
- **Bullet 3 and item 43:** item 43 leaves the exceptions to items 70 and 76.
- **Bullet 3 and item 70:** the same two conditions, a record of its own in both.
- **Bullet 2 and items 69 and 73:** the chosen file is the one the project's open found.
- **Items 4 and 10:** both point to item 76 and say what it says.

## 5. The earlier findings

| Finding | State |
|---|---|
| E-1 | Closed by the removal, as ADV-2026-12-07-18 item 4 ruled |
| W-1 (item 4) | Closed as ruled |
| W-2 (item 10) | Closed as ruled |
| W-3 (bullet 3) | Closed: the case of a save while the offer is unanswered is now said. N-1 is what follows that case |
| W-4 (bullet 7) | Closed as ruled; N-2 is a detail of its comment |
| W-5 (bullet 2) | Closed as ruled |
| W-6 (row AI7) | Closed as ruled |
| S-1, S-2 | Closed, in the words given |

## 6. Posture

- (a) docs/09: changes nothing, because the two commits hold only deleted test code, documents and comments, and no trust boundary, path, permission or network use.
- (b) ADR-019 and ADR-020: changes nothing, because no publish, audit or approval code or text is in either patch.
- (c) The app's commands and capabilities: changes nothing, because no command, handler, capability file or dependency is in either patch.

## 7. Verdict and findings

**PASS WITH NOTES**
- **Correctness:** pass.
- **Evidence:** pass. No claim now rests on K-C51, and the record says what the order rests on.
- **Documentation:** two findings. Neither sentence is the human's wording.

**N-1. Documentation. Must be fixed before the merge. TO THE ADVISOR.** `KNOWN-LIMITATIONS.md`, item 76, bullet 3, second sentence.
- **What the code does:** `adopt_project` runs only at a save. If the project was saved while its earlier offer was unanswered, the run's record stays an `unsaved-` one. A later Discard of that offer does not move it; only the next save does.
- **What the text says:** "while" can belong to the save, and then the sentence is true. It can also belong to "counts", and then the state would end at the Discard, which is not so.
- **Would a user be misled?** Perhaps, mildly. Ordinary use reaches it: open the project, change it, save, click Discard on the old offer, crash. On the second reading the user expects the changes at the project's open, and they are offered at the start under the data file's name. Nothing is lost.
- **Why Documentation:** what the sentence states is true, and it does not say "only while". W-3's old text was untrue on any reading; this one is unclear about what comes after.
- Old: `It also counts as one after a save there, while the project's earlier offer is unanswered or another window of the app holds its history (item 70).`
- New (my words): `It also counts as one after a save made there while the project's earlier offer was unanswered or another window of the app held its history (item 70), until a later save there without either.`
- **The New's clauses:**
  - A save made in either state leaves the record `unsaved-`: `adopt_project` and `copy_under` refuse while the project's folder is there.
  - A later save without either moves it: `Projects::history` calls `adopt_project` at each save, and the folder is gone after a Discard or after the other window's normal close.
  - Named only: if the other window itself crashed, its folder stays and the later save is refused too.
- **Old stands once:** a search of every `.md` file in the checkout for the whole sentence gave one match.

**N-2. Documentation. Must be fixed before the merge.** `KNOWN-LIMITATIONS.md`, item 76's comment, bullet 7.
- **What the code does:** `candidate` also gives `Verdict::Withheld` when the project's `locations.json` is there and cannot be read. `verdict_of` has then compared only the lengths, so the bytes were never shown equal.
- **What the text says:** my W-4 words, put in front, make byte equality the condition for both verdicts. The miss is mine. The bullet itself is true, and no user reads this comment in the app.
- The clause below is the words worker's, so it needs no ruling (AUTONOMY §31).
- Old: `Verdict::Withheld when its locations file or history cannot be read or probed);`
- New: `Verdict::Withheld when its history cannot be read or probed; Verdict::Withheld also for one whose locations file has the same length and cannot be read);`
- **Old stands once:** the same search, one match.

Both can land in one words-only commit. I ask for no further read.

**Named only, no finding and nothing owed here**
- **Bullet 7:** a session left behind by a crash inside its first save is also withheld while another window holds that project's history. It needs a crash inside one request (AUTONOMY §31).
- **Pins in item 4's comment:** it cites the old docs of `document.ts` and `session_history.rs` at earlier commits. Those pins are authoritative for those commits only; the tree now differs, by S-1 and S-2.
- **Older docs outside the two commits:**
  - `read_lineage` and `LineageRead` in `session_history.rs` still say they are ahead of their consumer, which has landed in `kernel/src/project/mod.rs`.
  - `bound` of an open, in the same file, is described as set by a save or a reopen; a Recover at the open sets it too.
  - `locations_to_bytes` in `kernel/src/project/store.rs` names only one of its product callers.

## Files read

In `D:/wt-data/recov-nr2-1210/read`, all ten files, each whole:
- `removal-093668a5-fa063c1c.patch` and `words2-fa063c1c-d30a1681.patch`
- `amendments-82-83.md`
- the architect's gate at 093668a5 and the reviewer's at fa063c1c
- ADV-2026-12-07-18, ADV-2026-12-10-01, ADV-2026-12-10-03, ADV-2026-12-10-04 and ADV-2026-12-10-05

In `D:/wt/recov`:
- `kernel/src/recovery.rs` and `kernel/src/session_history.rs`: whole
- `kernel/src/project/mod.rs`: save, `history`, open and their helpers
- `kernel/src/project/store.rs`: `locations_to_bytes`, `read_locations`
- `kernel/src/skp.rs`: `open_under`, its first part
- `kernel/src/dataset_ref.rs`: by search
- `engine/src/dataset.rs`: `admit_identity`, `set_aside_outcome`
- `kernel/tests/recovery.rs`: K-C20 to K-C26, K-C47 and K-C48; the rest by search
- `kernel/tests/recovery_crash.rs`: the part with K-C3, K-C19 and K-C49; the rest by search
- `kernel/tests/session_history_crash.rs`: the body of its test
- `kernel/tests/text_id_set_aside_not_saved_or_published.rs`: K-5 to K-7
- `KNOWN-LIMITATIONS.md`: items 3, 4, 10, 43 and 69 to 77, with their comments
- `frontends/shell/MANUAL-WALKTHROUGH.md`: rows AI4 to AI8 in the patch; row AI7 by search at H
- `frontends/shell/src/project/RecoveryOffer.tsx` and `frontends/shell/src/workspace/viewTransitions.ts`: whole
- `frontends/shell/src/App.tsx`: recording, reopen, recover, style, filter cards and save
- `frontends/shell/src/style/document.ts`: the module doc to the default style
- `frontends/shell/src/style/StylePanel.tsx`: by search
- the whole checkout, by search, for the removed names; its Rust files for calls of `recover(`

REPORT PATH: state/consults/gates/2026-12-10-b2-piece-1c-step-3-recovery-offer-narrow-gate-at-d30a1681-architect.md

No call was refused.
