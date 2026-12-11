# G3: the architect's close of finding 7 at 481703f8: PASS with notes; the note as ruled; finding 7 closed; the docs/09 line confirmed

*Filed by the custodian. The report of the architect (Opus) closing its finding 7 at 481703f8, under ADV-2026-12-10-37 item 6 and ADV-2026-12-10-36 item 2, from the custodian's reference folder alone; no run; by the facts script its first call was at 2026-12-10T23:16:36.103Z and its last at 2026-12-10T23:20:24.556Z, on claude-opus-5-5 alone, its calls Glob 6, Read 60, Grep 40, SubagentHandback 1. Received before 2026-12-10T23:21:05Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13344 bytes, sha256 09a6135c9d6a25456d7234c986dfaef369d4ce9bc11c19855e4168a810dced58). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*Gate-log row 1063, PASS WITH NOTES, the architect's last verdict on G3 (ADV-2026-12-10-37 item 6). The dated line it confirms is appended to `state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-build-gate-architect-narrow-re-read-at-58c60087.md` once this row is on main (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-43-g3-f1-a-words-commit-of-its-own-before-the-crates-commit.md`, item 5).*

---

G3 BUILD GATE, ARCHITECT, CLOSE OF FINDING 7 AT 481703f8d441b9dc5909e77be68eb427cb8fff75: PASS WITH NOTES; the note as ruled: yes; finding 7: closed; the docs/09 line: CONFIRMED; findings: 0, of which blocking: 0
cut/g3-export-of-a-new-local-folder @ 481703f8d441b9dc5909e77be68eb427cb8fff75 (N). This closes my narrow re-read at 58c60087 (row 1059). I read every cite at N, from the tree under D:/wt-data/g3-close-1211/ref.

**Verdict under AUTONOMY §22.** Correctness: closed. Evidence: closed. Documentation: no must-fix findings. The notes in item 7 do not block, and none of them needs a correction before the merge. This verdict stands as my last on G3 (ADV-2026-12-10-37 item 6).

## 1. The note

**The script does what its output says.** I read `note-check-script.mjs` and did not run it.
- **Guards.** It stops unless the checkout's HEAD is N and the working tree is clean. It writes its outputs with `wx`, so it never overwrites.
- **Taking the fences.** Each fence is taken by an anchor that must stand exactly once: ADV-2026-12-06-41 item 1, ADV-2026-12-06-43 open point 3 and ADV-2026-12-07-11 ask 1 (item 10). I checked each anchor against its file, and each takes the right fence. The regex over adv-10-37 must find exactly two Old/New pairs. It takes the first one, which is item 2's (item 4's comes after it).
- **Composing the note.** It checks that the -43 Old and the -07-11 anchor each stand once in fence 41. It makes the one replacement, then inserts the -07-11 sentence after its anchor with one space. It checks that the -37 Old stands once in the result, then replaces it with the -37 New.
- **Comparing.** It compares the composed text with the note body at N: everything after the heading and its blank line, with the final newline dropped. It also checks that the file ends with exactly one newline.
- **What output line 9 checks.** The slice it compares is `adrN.slice(0, indexOf(HD))`, where HD begins with the newline of the blank line. So the slice runs to the end of the last line above the note, that line's own newline included, and it is compared with the whole file at B (5cf18082, the base named in my 917d158e report). The output's phrase "up to the newline before the heading line" (verbatim) describes that span loosely, but the check itself is sound.
- **Line 11.** It lists the files changed between 58c60087 and N with `git diff --name-only`.

**Is the note at N equal to the composed note: yes,** on the script's output: 2868 bytes on each side, sha256 f1cef810… on both, EQUAL true. The -37 Old is found 0 times in the note and the -37 New once. I also read `note-expected.md` against `note-at-481703f8.md` paragraph by paragraph and found no difference. That was a read, not a byte check.

**Is anything else of ADR-024 changed by N: no.**
- `words-commit.patch` (that is, `git diff 58c60087 N`) has one ADR hunk. It replaces one line, paragraph 1 of the note, and the only difference in that line is the Old-to-New sentence.
- By the script's line 9, the ADR above the note equals the base file byte for byte.

## 2. The New of ADV-2026-12-10-37 item 2, clause by clause

1. **"not minted at the click": TRUE.**
   - In `commands.rs`, the `save_file` callback of `binding_publish_export` only sends the picked path over a oneshot channel. The command then calls `publish::run_export`, and nothing in the command builds a grant.
   - In shell product code, `PublishGrant::new` is called only in `export_with_progress`. The other call is the test helper in `mod tests`.
   - A dismissed picker returns `PickerCancelled` before anything is built.
2. **Minted by "the export's run": TRUE.** `run_export` runs `export_with_progress` on `spawn_blocking`, inside `run_exclusive`. `export_with_progress` builds the grant with `PublishGrant::new`.
3. **"after the taken-name check, the pin of the source and the preflight": TRUE.** In `export_with_progress` the steps run in this order:
   - `resolve_destination`, then the two `symlink_metadata` checks, which give `NameTaken`;
   - `compose_summary` and the digest comparison;
   - `ensure_pinned_with_progress`;
   - `publish::preflight`;
   - only then `DestinationScope::exact` and `PublishGrant::new`.

   The summary step is left out of the clause's list. The clause does not claim its list is complete, so this is not a finding.
4. **The lifetime clause, verbatim:**
   ```text
   for a lifetime that the code declares under `MAX_GRANT_LIFETIME`
   ```
   **TRUE.** `EXPORT_GRANT_LIFETIME` is `Duration::from_secs(60)` and is the lifetime passed to `PublishGrant::new`. In `kernel/src/permission/grant.rs`, `MAX_GRANT_LIFETIME` is `Duration::from_secs(20 * 60)`, and `PublishGrant::new` refuses any lifetime above it with `GrantLifetimeExceeded`.
5. **"The pin has no time bound, so the time between the click and the grant has none." TRUE.**
   - The pin's call chain is `ensure_pinned_with_progress` → `Dataset::pin_content_observed` (engine `dataset.rs`) → `ContentPin::take_with_progress` (engine `pin.rs`) → `index::content_hash_observed`. That last function is a read loop that ends only at end of file, on cancel, or on an error. It has no timer.
   - Nothing above it adds a bound. `run_export`, `run_exclusive` and `spawn_blocking` have no timeout. The only `tokio::time::timeout` in `publish.rs` is in `RunningPublishes::wait_idle`, which is the exit drain.
   - The span from the click to the grant contains the pin, so it has no bound either.
   - Two qualifiers that do not make the clause untrue: a dataset that is already pinned skips the hash, and cancelling ends the wait. "No bound" does not mean "never ends".

## 3. §9 point 8 as Amendment 10 reads it

The fence of Amendment 10 equals the fence of ADV-2026-12-10-37 item 3. I checked this with an anchored regex for the whole line, which matches once in each file.
1. **"the 600 s pending attempt goes": TRUE.**
   - `lib.rs` `generate_handler!` registers `binding_publish_summary`, `binding_publish_export` and `binding_publish_cancel`, plus the debug seam under `cfg(debug_assertions)`. There is no prepare or execute command.
   - `lib.rs` carries the comment that no pending attempt is kept between the summary and the export.
   - A grep of `frontends/shell/src-tauri/src` for `from_secs(600)`, `PendingAttempt` and `binding_publish_prepare` finds only one test comment, which records a mutation.
2. **"A 60 s grant takes its place": TRUE.** `EXPORT_GRANT_LIFETIME` is 60 s. The `publish.rs` tests assert `assert_eq!(EXPORT_GRANT_LIFETIME, Duration::from_secs(60))`. The recorded mutation (600 s in place of the constant) failed on the outcome record's `grant_lifetime_s`.
3. **"the export's run mints it after the taken-name check, the pin and the preflight": TRUE,** by the order in item 2, clause 3.
4. **"not at the click": TRUE,** as in item 2, clause 1.

## 4. The comment's pair above `EXPORT_GRANT_LIFETIME`

- The patch carries the pair byte for byte as ruled: Old line out, New line in. The New line stands once at N, found by an anchored grep, and no "mints at the act" or "minted at the act" is left in any `.rs`, `.md`, `.ts` or `.tsx` under the tree except the records named in the notes.
- **The first line is now true:** "mints in its run" is `export_with_progress` on `spawn_blocking`.
- **The rest of the comment holds:**
  - "the span from the mint to `boundary::execute`'s second grant check": the boundary's step 6 calls `attempt.grants.find` again after the approval.
  - "with no user wait in between": `ShellPickerApproval::respond` ignores the prompt and answers at once. The boundary's own `publish::preflight` holds no whole-file read; its doc says `verify_by_rehash` is not there, and the rehash runs in `publish_prepared`, after the second check.
  - "At or below ... (20 minutes)": `MAX_GRANT_LIFETIME` is 20 × 60 s.
  - "it replaces the 600 s pending attempt": see item 3.
- **The cite "ADR-010 rule 6"** is the reviewer's to answer (ADV-2026-12-10-37 item 4). For the record only: rule 6 is "Capacity ceilings are declared, not discovered", and the kernel's `MAX_GRANT_LIFETIME` doc carries the same cite. N did not change it.

## 5. Finding 7: closed

- The clause I would not sign is gone from the note, by the byte check and by the patch.
- Its replacement is true by the code, clause by clause (item 2).
- §9 point 8 is read in the new words, by Amendment 10 on main, and each of its clauses is true (item 3).
- The same phrase in the host's comment is corrected (item 4).
- The new words state the unbounded wait and do not accept it. Whether an approval may stand without a bound before its grant is still the human's question, as effect 4 under my finding 5. That is unchanged, and it is not reopened here.
- My record correction, "for the human: 4, 5, 6" (verbatim), stands. N does not change it.

## 6. The dated line on docs/09: CONFIRMED

Checked against the two files:
- **The human's message** (`human-approvals-2026-12-10.md`) carries the typed line "approved ADV-2026-12-07-12" (verbatim). Its header says it was received before 2026-12-10T21:08:34Z.
- **The draft** (`adv-07-12-draft-approved.md`) says in item 1 that docs/09's sentence stands. In item 2 it says no change is wanted and the gates record the answer as the answer to their question. Item 3 does not apply: the header says the draft was approved without the word amend.
- **Finding 6** of my re-read is exactly "docs/09 and the word export", for the human.
- **The line's place** is as ADV-2026-12-10-36 item 2 directs: a dated line appended by the custodian, with the directive's path, which the architect confirms.

Nothing in the line is untrue by these files. One note: neither file gives the directive's path, because the tree at N is the branch and does not hold that directive. ADV-2026-12-10-37 item 6 makes the line conditional on the message being on main. The custodian checks that the named path is tracked on main before appending the line.

## 7. Findings

None. Notes, none blocking and none must-fix:
- **a.** The form's copy in the branch tree at N (`governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md`, §9 point 8) still reads "minted at the act". That is correct for an appended amendment: Amendment 10 is on main, and the merge head carries it once main is taken in. The text in the ruling directive of ADV-2026-12-06-41 is a historical record and stays as it is.
- **b.** The note's "mints it" is conditional in the code: no grant is built when the path now leads to another folder, or when the pin or the preflight refuses. The sentence is about when the grant is minted, not whether, so it is true as written.
- **c.** Output line 9 of the note check describes its span loosely (item 1). The comparison itself is sound.
- **d.** The path in the docs/09 line is resolved on main, not from my inputs (item 6).

## Files read

All under D:/wt-data/g3-close-1211/ref:
- Read whole: SIZES.txt; adv-10-37.md; adv-10-41.md (the brief asked for items 1 and 3); adv-10-36.md; adv-06-41.md; adv-06-43.md; adv-07-11.md; note-check-script.mjs; note-check.txt; note-expected.md; note-at-481703f8.md; words-commit.patch; architect-narrow-re-read-58c60087.md; human-approvals-2026-12-10.md; adv-07-12-draft-approved.md.
- architect-build-gate-917d158e.md: lines 1 to 75 (§1 to §4, finding 7's precursor and effect 4), plus a grep of its headings.
- form.md: §9 whole and Amendment 10 whole, plus a heading grep and an anchored grep for the new point 8.
- tree/frontends/shell/src-tauri/src/publish.rs: the `EXPORT_GRANT_LIFETIME` block; `ShellPickerApproval::respond` and `route`; `export_with_progress` from its doc comment to its outcome mapping; `run_export`; `RunningPublishes::wait_idle` through `run_exclusive`; `ensure_pinned` through `ensure_pinned_with_progress`; greps for mint, pin, preflight, timeout and 600.
- tree/frontends/shell/src-tauri/src/commands.rs: from `binding_publish_export`'s doc comment through the start of `binding_publish_export_e2e_destination`.
- tree/frontends/shell/src-tauri/src/lib.rs: greps for `binding_publish` and "attempt".
- tree/frontends/shell/src: a grep for 600, "ten minutes" and "expires in".
- tree/kernel/src/permission/grant.rs: `MAX_GRANT_LIFETIME` through `PublishGrant::new`; `prune_expired` through the doc of `find`.
- tree/kernel/src/permission/boundary.rs: `execute`, steps 1 to 7.
- tree/kernel/src/publish/mod.rs: a grep for `verify_by_rehash` and `preflight`.
- tree/engine/src/dataset.rs: `pin_content` and `pin_content_observed`.
- tree/engine/src/pin.rs: `take_with_progress`.
- tree/engine/src/index.rs: `content_hash_observed`.
- tree/docs/adr/ADR-010-render-frames-origins-boundaries.md: rule 6 and a grep.
- A tree-wide grep over `.rs`, `.md`, `.ts` and `.tsx` for the Old phrases and the New comment line, and a glob for the directive's path under tree/state/directives (not found).

## Not read

- pairs.json, product-first-direction-2026-10-05.md, reviewer-answer.md, reviewer-build-gate-58c60087.md and words-worker-report.md.
- The rest of the tree, the test bodies beyond grep hits, and the commit log.
- I did not run the note-check script.
- Nothing outside the ref folder.

REPORT PATH: state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-build-gate-architect-close-of-finding-7-at-481703f8.md

No call was refused.
