VERDICT: PASS — main taken in at ce93cd537, narrow read, reviewer: the merged list as git gives it yes; item 70 holds beside 126 and 130 to 133 yes; numbers twice 0; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-main-taken-in-narrow-read-reviewer.md

Reviewed: cut/a-reopened-project-starts-from-its-saved-filter @ ce93cd5379ac936d5c33fd20882ee7030eb66417. Reading only; nothing built or run. The order's size and hash matched.

**1. The merge is as git gives it: yes.**
- The four list copies (base, ours, main, head) equal the files at their commits. `kl-mf.md` equals `kl-head.md`. My own `git merge-file` over the three sides ended 0, with no conflict, and gave the same bytes.
- The two kernel sources, `kernel/tests/recovery.rs` and `protocol/skp/SKP-V0.md` are the same blobs as at a183c431e.
- `own-before.txt` and `own-after.txt` differ in one line, the git index line of the limitations list.
- Against main the head differs in the piece's five files only, still 376 lines. Against a183c431e it differs in main's own files only.

**2. Item 70 holds beside the others: yes.** Main did not touch item 70 or its comment.
- **126:** neither makes a sentence of the other untrue. They speak of two different refusals.
  - In 126 the engine refuses the load. `applyFilter` then returns `refused` without calling `commitActiveFilter`. The view keeps the filter before and no step is queued. A save sends that filter, as 126 says ("the filter before stays in force"). Straight after a reopen that is the file's own filter, so the save compares equal.
  - In 70's comment the change was applied, and its step did not reach the history (on its way, never sent, or refused because the history is full).
  - 70's paragraph speaks of changes the user made and did not save. A change refused as in 126 was never made.
- **130** (comment only): a click on the map. It records no step and is not saved.
- **131** (comment only): which data file an open uses. A re-linked open passes through the same `open_project`, so its base is the same project file's filter.
- **132** (comment only): a saved filter is used as it was saved. That is what the piece rests on. A save then records the new data file, which `differs` does not compare.
- **133** (new): it speaks of the session log, 70 of the session history. They are two different stores. The piece writes no log line, so 133's list stays complete for it.

**3. No number stands twice: yes.** 110 numbered items, none repeated. They are not in numeric order, and were not before.

**4. Nothing main brought in changes what a save after a reopen sends.**
- Pull request 535 is not part of this merge. It was already in the old base, so both my earlier reads were made with it in the tree.
- This merge changes no file in `kernel`, `engine`, `protocol`, `docs` or `frontends/shell/src-tauri`, and not `App.tsx`. So `applyFilter`, `handleReopened`, `commitFilterChange` and `handleSaveProject` are as I read them before.
- In the shell's product code, main changed one string, `RELINKED_FILE` in `reopenNotices.ts` (537), with its comment, and one comment in `tileViewportStreamManager.ts`. The rest is tests. The notice is shown and never sent, and the piece does not quote it.
- No sentence of the piece became untrue, and the nine tests still say what the product does.

**5. Posture at this head,** for the piece and for the merge:
- (a) What the app exposes (docs/09): changes nothing. The saved filter is kept in memory only. What main brought makes the documents and the bug-report form more open about the log, and does not change the log.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No such file is touched.
- (c) What the page may call: changes nothing. No command and no `capabilities/` file is touched. Main's new test only compares the host's list with the client's.

**Findings:** none, so no OLD and NEW words.

**CI, read once at this head:** the Ubuntu job of the Rust workspace, both shell jobs, the format, sign-off, governance and installer checks passed. The Windows and macOS workspace jobs were still running, so I rest nothing on them. The macOS result is still owed before the merge.

**Final status of the checkout:** HEAD ce93cd5379ac936d5c33fd20882ee7030eb66417, status empty. Begun 21:20:06 UTC, last reading 21:20:43 UTC.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
