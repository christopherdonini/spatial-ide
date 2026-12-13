# G3: the architect's narrow re-read at 58c60087: BLOCK held on one clause of the ADR-024 note, when the grant is minted; the note otherwise as ruled

*Filed by the custodian. The report of the architect (Opus) on its narrow re-read of G3's build gate at 58c60087 under ADV-2026-12-10-35 item 1; by the facts script its first call was at 2026-12-10T21:08:15.894Z and its last at 2026-12-10T21:11:44.901Z, on claude-opus-5-5 alone, its calls Glob 6, Read 36, Grep 16, SubagentHandback 1. Received before 2026-12-10T21:13:24Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (11628 bytes, sha256 b88d8a6e0baddbca66ab4e92165f64931b3c78e2919472339aad58d5725602f1). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*Gate-log row 1059, BLOCK, an addendum to row 1058. The custodian built its brief and its reference folder by script. The check of the note's bytes is the custodian's script, which the architect read and did not run; its first output compared the ADR above the note with the file at the base over the wrong span and read false, and the custodian corrected the comparison and ran it again before the dispatch, so the architect read the corrected script and its output. The words for the clause are ruled in ADV-2026-12-10-37 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-37-g3-the-words-for-when-the-grant-is-minted-the-forms-point-8-and-a-comment.md`, in the same commit).*

---

G3 BUILD GATE, ARCHITECT, NARROW RE-READ AT 58c60087b0267670ef679c479b11c0d0eb78ed15: BLOCK; the note as ruled: yes; the BLOCK lifted: no; the sentence on minting: not signed; findings: 4, of which blocking: 1; for the human: 4, 5, 6
cut/g3-export-of-a-new-local-folder @ 58c60087b0267670ef679c479b11c0d0eb78ed15. This is an addendum to my build gate at 917d158e00620d6bff6895718ae87e574569e18c. Every cite is read at H, from the tree under D:/wt-data/g3-arch-add-1210/ref.

**Verdict: BLOCK, on Correctness only.**
- Findings 1, 2 and 3 of 917d158e are closed.
- The gate still blocks, on one new finding (7). It is the note's clause on when the grant is minted. It is red-line text, so it is not Documentation, and it is the advisor's to reword (ADV-2026-12-10-35 item 1, fourth bullet).
- The code is not at issue. Once the advisor's words for that clause are applied by script, a byte check of the note closes this gate. No code needs to be read again.

## 1. The note as ruled: yes

**Checked by me:**
- I read the fence of ADV-2026-12-06-41 item 1 and `note-at-H.md` paragraph by paragraph. The only differences are:
  - the replacement of ADV-2026-12-06-43 item 3, in paragraph 2;
  - the sentence of ADV-2026-12-07-11 item 10, in paragraph 3, after the anchor sentence and one space.
- Nothing else differs. This was a read, not a byte comparison.
- I read `note-check-script.mjs`:
  - It takes each fence by a unique anchor. The anchors match the three rulings' items.
  - It asserts that the old words and the anchor each stand once in fence 41.
  - It makes the one replacement and inserts the sentence after the anchor and one space.
  - It finds the heading `## Appended note, 2026-12-10` exactly once.
  - It compares the note body, final newline dropped, with the expected text.
  - It compares the ADR above the heading's preceding newline with the whole file at B.
  - The logic does what `note-check.txt` reports.
- Nothing above the heading changed:
  - `words-since-917d158e.patch` has one ADR hunk. Its two changed lines are the note's paragraphs 2 and 3, below the heading.
  - At 917d158e I found that the piece's ADR hunk only added lines at the file's end (that report, section 2 item 14).

**Resting on the script's output:**
- The byte equality: 2686 bytes each side, sha256 9dd1c08b… on both. The file ends with exactly one newline.
- The byte equality above the heading with B 5cf18082: 26884 bytes, sha256 d3afa086… on both.
- No old words remain in the note.

**Not checked:** whether `2026-12-10` in the heading is the date of the commit that appends it (ADV-2026-12-06-41 item 1). There is no commit log in ref.

## 2. The added sentence, clause by clause (ADV-2026-12-07-11 item 10)

1. **"The host holds an export to the summary": true.**
   - `export_with_progress` step 3 recomposes the summary with `compose_summary` from this call's own `ExportInputs`. These are the inputs `inputs.request(picked)` exports. It sets `unchanged` by comparing digests.
   - On a mismatch, `ShellPickerApproval::respond` answers empty, `approval::check` refuses at the boundary, and the host maps the refusal to `SummaryChanged`.
   - The mutation recorded at the stale-digest test (the comment beside it in publish.rs's tests) killed `Ok(_) => true`.
   - The hold covers the fields of `digest_summary`: name, row scope, filter flag, columns and style hash. The source hash is left out by ruling (ADV-2026-12-06-41 item 7). The outcome words, class words and class line are constants.
2. **"that it composed itself": true.** `binding_publish_summary` gives `publish::summary`, which gives `compose_summary`. All of it is host-side, from the catalog's dataset, the style text, the scope and the filter flag.
3. **"and whose digest the page passes back": true.**
   - `binding_publish_export` takes `summary_digest`.
   - `PublishPanel` `handleExportClick` sends `summary.summary_digest` of the shown answer through `client.ts` `publishExport`.
   - Nothing is remembered between the two calls.
4. **"it cannot show what the page drew": true.**
   - The export command's parameters are `dataset_handle`, `style_doc`, `scope`, `filter_active` and `summary_digest`. None of them carries anything about the render (`PublishControls`, `DetailsFields`).
   - Note: `digest_summary` is an unkeyed sha256 over fields the page holds. Page script could therefore compute a digest the host never issued. That falls inside this clause's own limit, so it is not a finding.
5. **"as it could not for the dialog": true.**
   - At B, `PublishDialog` (page React) drew the host-sent `PublishPromptData` from props.
   - Its submit crossed only `attemptId` and `typedPhrase`, per the signatures of `submitPublishAttempt` and `PublishDialogSubmitDeps.execute`. No proof of the render reached the host.

## 3. Row G13's pair against Details at H: true, in order

- On the click path, `nextStateFromExportOutcome` keeps the clicked `summary`.
- `PublishControls` `succeeded` with `status === "success"` renders `DetailsFields` in this order:
  1. `classLine` (`state.summary?.class_line`), as a `<p>` first;
  2. `Style hash`, then `Grantor`, then `Source content hash`, each from the outcome and non-null on success;
  3. the children `FOLDER_LABEL` (`bundle_path`) and `AUDIT_RECORD_LABEL` (`audit_path`).
- The New of G13 names exactly that order.

## 4. "The grant is minted at the act" (verbatim, from `note-at-H.md` paragraph 1): not signed

- **The clause I would not sign:** "The grant is minted at the act" (verbatim).
- **Why:**
  - The paragraph names one act: the click on the picker's accept.
  - In `export_with_progress`, the grant (`PublishGrant::new`, step 5) comes after the pick and several steps after it: the taken-name check, the recomposed summary, `ensure_pinned_with_progress` and `publish::preflight`.
  - The pin has no time bound. It is cancellable, and walkthrough row G15 shows it running for a long time on the 5 GB file.
  - So on the paragraph's own reading the clause is untrue. It holds only if "the act" means the export's run, as against the old prepare step.
  - At 917d158e I read it on that second reading and passed it to the advisor as a note. Asked now whether I would sign it, I do not sign it: red-line text whose plain reading puts the mint at the click, when effect 4 (the approval standing for an unbounded time before its grant) is still open for the human.
- **The lifetime clause is true.** "for a lifetime that the code declares under `MAX_GRANT_LIFETIME`" (verbatim): `EXPORT_GRANT_LIFETIME` is 60 s, and `PublishGrant::new` refuses any lifetime above `MAX_GRANT_LIFETIME` (20 min) (grant.rs).
- I give no New here.

## 5. The words-only change: yes

`words-since-917d158e.patch` changes two files: ADR-024 (2 lines out, 2 in) and MANUAL-WALKTHROUGH.md (1 out, 1 in, row G13). It touches no code. Each New matches my 917d158e New byte for byte. That the patch is the whole diff rests on the script, which writes it as `git diff 917d158e H`.

## 6. Posture at H

The code is unchanged since 917d158e (item 5), so the readings below are those of 917d158e, re-confirmed by symbol where named.

**The eight points of §9:**
- Each holds by the code.
- Point 8 ("a 60 s grant minted at the act", verbatim from the form) has the same two readings as item 4 above. The 60 s figure and the removal of the 600 s pending attempt hold. The words "at the act" hold only on the export-run reading.
- **Does the posture change in these points alone? I cannot say it does.** Effects 3, 4 and 5 fall outside them.

**Findings 4, 5 and 6 of 917d158e:**
- **4: still so.** `PublishScope::filter_scope_sentence` gives `None` under `WholeFile`. `row_scope_sentence` says "every row the dataset contains" (verbatim). The code is unchanged.
- **5: still so.** `prepare_cancel_key` (effect 3), the pin before the grant in `export_with_progress` (effect 4, the same fact as finding 7) and `run_exclusive` / `ExportRunning` (effect 5) all stand at H.
- **6: still so.** The only operation is `OperationKind::Publish`, and docs/09 is not in the patch.

**The three sentences:**
- (a) docs/09: changes nothing.
- (b) ADR-019 and ADR-020: change nothing.
- (c) What the page may call: changes, as §9 (c) declares.

## 7. Findings

- **1, 2 and 3 (from 917d158e): closed** by the patch. The custodian applied all three pairs. The ADR words were byte-checked by the script, and the G13 words against `DetailsFields` (item 3).
- **4. For the human (item 11). Correctness of scope, not blocking.** Under Whole dataset with a filter on, the summary never says in so many words that the filter is left out. Input: `tree/frontends/shell/src-tauri/src/publish.rs`, `PublishScope`.
- **5. For the human (item 11). Not blocking.** Effects 3, 4 and 5. Input: the same file, `export_with_progress`, `prepare_cancel_key`, `run_exclusive`.
- **6. For the human (§9 (a)). Not blocking.** On docs/09 and the word "export", my answer is "no, by the code".
- **7. NEW, BLOCKING, Correctness (red-line text; a timing claim the code does not have on the plain reading).**
  - Where: ADR-024's appended note, paragraph 1, the clause "The grant is minted at the act" (verbatim).
  - Input: `note-at-H.md` against `export_with_progress` (pin, then preflight, then `PublishGrant::new`).
  - The words are the advisor's (ADV-2026-12-06-41 item 1), not the human's, so I give no New. The advisor rules replacement words for that clause (ADV-2026-12-10-35 item 1).
  - It closes when those words are applied by script and the note is byte-checked against the fences so amended. No code re-read is needed.
  - The same words stand in the form's §9 posture point 8. The advisor's words for the note should reach that point too.

**A correction to my 917d158e report (record, not a gate finding).** Its first line lists "for the human: 4, 5, 7" (verbatim), but that report had six findings, and the human items were 4, 5 and 6 (its section 13). The "7" there is an error for "6". Finding 7 above is new at this addendum.

## Files read

All under D:/wt-data/g3-arch-add-1210/ref:
- adv-2026-12-10-35.md, whole (item 1 first).
- adv-2026-12-06-41.md, whole.
- adv-2026-12-06-43.md, whole.
- adv-2026-12-07-11.md, whole.
- your-build-gate-report.md, whole.
- words-since-917d158e.patch, whole.
- note-check.txt, whole.
- note-check-script.mjs, whole.
- note-at-H.md, whole.
- note-expected.md, whole.
- PublishDialog-at-B.tsx, whole.
- human-items.md, whole.
- form.md: §8's list as filed and §9 (the posture points), plus grep hits for "at the act" / "minted" and for "ADV-2026-12-07-11 item 10".
- tree/frontends/shell/src-tauri/src/publish.rs: the top through `compose_published_columns`; greps for `prepare_cancel_key`, `run_exclusive`, `OperationKind::` and `digest`.
- tree/frontends/shell/src-tauri/src/commands.rs: `binding_publish_summary` through `binding_publish_export_e2e_destination`.
- tree/frontends/shell/src/publish/PublishPanel.tsx: the panel state type and `nextStateFromExportOutcome`; `runExport`, `handleExportClick` and `runExportWithDestination`; `DetailsFields` and `PublishControls`.
- tree/kernel/src/permission/grant.rs, by grep for `MAX_GRANT_LIFETIME`.
- tree/docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md, by grep for "act".

## Not read

- The rest of the tree.
- The test files, beyond grep hits.
- `client.ts` and `types.ts` at H, beyond grep hits.
- B's publish.rs and types.ts.
- The commit log.
- The rest of form.md.

REPORT PATH: state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-build-gate-architect-narrow-re-read-at-58c60087.md

No call was refused.

---

2026-12-11, the custodian, under ADV-2026-12-10-36 item 2: docs/09 and the word export (finding 6, for the human) are answered by the human's approval of ADV-2026-12-07-12, typed on 2026-12-10 and filed at state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md; the architect confirms this line in its close of finding 7 at 481703f8.
