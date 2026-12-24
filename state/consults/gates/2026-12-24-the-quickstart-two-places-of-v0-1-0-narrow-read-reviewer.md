VERDICT: PASS WITH NOTES — the quickstart's ruled words at 0b2d6b235, reviewer, narrow read: fences equal; clauses untrue: section 6 0, the opening 0; lines against main 8/7; the gate closed; posture (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/gates/2026-12-24-the-quickstart-two-places-of-v0-1-0-narrow-read-reviewer.md

Read at cut/quickstart-two-places-of-v0-1-0 @ 0b2d6b235cd1a37b294d031e1255db427b7e57a5. The code is read at the tag v0.1.0; nothing was run. My finding 1 of the first gate is closed by these words. The notes change no word of the page.

## 1. The commit
- **Parent:** one, 2931600f23e1161be99bee8b0f13954b85ffc762, the head I gated. The remote-tracking ref stands at the new head and porcelain is empty.
- **Size:** `git diff --numstat HEAD^1 HEAD` gives 6 added, 4 removed, `QUICKSTART.md` only.
- **The ruling file:** 4031 bytes, sha256 69d32e2bf0c54fdaeae041b82aee521fb664bdf0f244effba28418790dfd33dd, both as you gave them.
- **Fences,** compared in memory by my own shell commands:

| Fence | Bytes | sha256 is the ruling's | In parent | In head |
|---|---|---|---|---|
| Item 2 Old | 334 | yes, 407dce7a… | 1 | 0 |
| Item 2 New | 495 | yes, aef77a4a… | 0 | 1 |
| Item 3 Old | 63 | yes, 453bd2a3… | 1 | 0 |
| Item 3 New | 194 | yes, 43709f79… | 0 | 1 |

- **Nothing else changed:** the parent page with the two replacements equals the head page. A control with one byte altered differs. The page is 10153 bytes, sha256 f5bb41a53e7c0d6e1860880e6bf14d41f8a5cf595f7471bc2aeb7fb9e3b945e7, with no CR.

## 2. Item 2's New, at v0.1.0
1. **A filter is never part of what is published: TRUE.** `PublishScope::to_query` (`frontends/shell/src-tauri/src/publish.rs`) sets `filter: None` for the view. For the whole file it uses `ViewportQuery::all` (`engine/src/stream.rs`), which does the same.
2. **The bundle format cannot record a row filter: TRUE.** `enum Filter` (`kernel/src/bundle/mod.rs`) has only `WholeFile` and `CoveringBboxIntersects`. `preflight_pinless_parts` (`kernel/src/publish/mod.rs`) refuses a query that carries a predicate.
3. **The app does not send one: TRUE.** `publishPrepare` (`publish/client.ts`) and `binding_publish_prepare` (`src-tauri/src/commands.rs`) carry the scope and a yes/no `filter_active`, never the predicate.
4. **Publishing still writes the scope you choose, Current view or Whole dataset: TRUE.** Those are the two radio labels in `PublishControls` (`publish/PublishPanel.tsx`), and `resolvePublishScope` sends the chosen one. Current view is preselected.
5. **Unfiltered: TRUE.** From clauses 1 and 3.
6. **The rows the filter hides are in the bundle when they fall in the scope: TRUE.** `stream_for_publish` and `build_sql` (`engine/src/stream.rs`) select by the bounding box alone, or every row.
7. **Current view is the map's area at your last pan or zoom: TRUE.**
   - `lastViewportBboxRef` (`App.tsx`) is written by `onViewportChanged` and by the reset on open.
   - In the shipped build `onViewportChanged` is called from `onViewStateChange` (a pan or zoom) and from `fitToBounds` (Zoom to layer, a zoom), both in `canvas/WorkingCanvas.tsx`. The third caller, `applyDeterministicE2eViewState`, exists in dev builds only.
   - Before any of these, the option is disabled (`currentViewOptionDisabled`).
8. **Applying a filter does not update it: TRUE.** `applyFilter` (`App.tsx`) only reads the box, and only to recover after a refusal.
9. **Even when the map then moves by itself: TRUE.** `applyFilter` calls `resetFitForNewGeneration`. The next batch with geometry then calls `fitToExtent` with `false`, in both `pushBatch` and `pushTileBatch`, so the camera moves and the box is not written.

**The entries,** read at the head; the limitations file there is the same as on origin/main:
- **Entry 8 says what the page takes from it: yes.** It covers never published, the format, not sent, unfiltered, and hidden rows included when in the chosen scope.
- **Entry 42 says what the page takes from it: yes.** It covers the area at the last pan or zoom, the map moving by itself after a filter, and Current view then publishing the earlier area. It names both scopes.

## 3. Item 3's New
- **The two places are those two: yes.** Against main the page changes in three spots: this opening line, the sentence on opening a file in section 5, and the paragraph on publishing with a filter in section 6.
- **They come from the entries named: yes.** The section 5 sentence matches the last sentence of entry 4. The section 6 paragraph's content is in entries 8 and 42.

## 4. The page against main
`git diff --numstat origin/main...HEAD` gives 8 added, 7 removed, `QUICKSTART.md` only, as the ruling's item 5 has it. origin/main was 66804f24795d866490933fb90c6bb8ddeb8e831b in this worktree; I did not fetch.

## 5. Several features under the pointer (pull request 469)
Not read, as you asked. Whichever merges second has that read.

## 6. Posture
Posture (a) docs/09: changes nothing.
Posture (b) the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.
Posture (c) the page's calls, its commands and `capabilities/`: changes nothing.

## Findings
- **Correctness:** none.
- **Evidence:** none.
- **Documentation, on the page:** none.

**Notes**
1. **Owed in the piece's closing.** The form allows 6 added lines and the page has 8. The ruling's item 5 records the two more as class 8 in the closing, with the form not edited. That record is not in this commit and must be there before the merge.
2. **Not checked.** The opening still says the rest of the page is written from Part M alone. I read only the two corrected places against that line, as the ruling's item 6 asks.

## Files read
- D:/wt-data/words-1224/ruling-06.md, whole.
- At the head: `QUICKSTART.md` (its changes, and the whole page for the byte check); `KNOWN-LIMITATIONS.md`, entries 4, 8 and 42 without their source comments.
- At v0.1.0, by search and short reads: `frontends/shell/src/App.tsx`, `frontends/shell/src/canvas/WorkingCanvas.tsx`, `frontends/shell/src/publish/PublishPanel.tsx`, `frontends/shell/src-tauri/src/publish.rs`, `engine/src/stream.rs`, `kernel/src/bundle/mod.rs`, `kernel/src/publish/mod.rs`.
- Not opened again, relied on from my first gate at the same tag: `publish/client.ts`, `src-tauri/src/commands.rs`, and the bodies of `applyFilter`, `build_sql`, `fitToExtent` and `currentViewOptionDisabled`.

**Commands:** `git rev-parse`, `branch --show-current`, `status --porcelain`, `rev-list --parents`, `log -1`, `diff`, `diff --numstat`, `merge-base`, `show` and `grep`, with `sha256sum`, `wc`, `cat`, `sed`, `awk` and `grep`. All ran in the foreground. Every exit code I printed was 0, except the CR count's 1, which means none found. In the byte-check call I printed only that one code, and codes after a pipe are those of the pipe's last command. No node script ran, and I wrote no file.

No call was refused.

---

*Filed by the custodian, whole, as it arrived (6944 bytes, sha256 0be25582f0011f1d7695718515141ba69057dbde8748aa74e1d58e24d501cae2).*
