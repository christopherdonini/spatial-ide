# G-N1's twin on release/v0.2 (PR 413): the custodian's check at the merged head 803a5f6e

*Filed by the custodian. The four lines of ADV-2026-12-12-25 item 3, applied to release/v0.2 as ADV-2026-12-15-02 item 3 has it, by the custodian's own read-only script (git object reads in the piece's worktree, and git merge-file on copies in a scratch folder), run once at 803a5f6e641c535d71e6deb4d5c4af00179acb22. Its output follows unchanged (4108 bytes, sha256 da970d38136b257598c5b4c829fbdc48112a5cc68c8df9bd5ea733267c64ee81).*

````text
# G-N1's twin (PR 413) release-in check at the merged head 803a5f6e641c535d71e6deb4d5c4af00179acb22; release/v0.2 taken in 53067778973c9ea0cf23896239be59f558d0e6ec; build head 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c; merge base 4c7f9dd553866f8291b9780634bd23f614168ed1; generated 2026-12-15T11:45:09.189Z
HOLDS: the merged head has exactly two parents, the build head first and the release commit second (44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c, 53067778973c9ea0cf23896239be59f558d0e6ec)
HOLDS: the merge base of the build head and the release commit is 4c7f9dd553866f8291b9780634bd23f614168ed1
HOLDS: the merged head's tree equals git's own merge of the two sides (be1d684cd2133e2bceb2302929c6a03b6eeef59f)
The piece paths (5): KNOWN-LIMITATIONS.md, frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/src-tauri/src/publish.rs, frontends/shell/src/publish/PublishPanel.test.ts, frontends/shell/src/publish/types.ts
release/v0.2 changed since the merge base: 8 paths; shared with the piece: frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/src/publish/PublishPanel.test.ts
HOLDS: the shared paths are frontends/shell/MANUAL-WALKTHROUGH.md and frontends/shell/src/publish/PublishPanel.test.ts, and no other

## Line 1: each piece path release/v0.2 did not change equals the build head byte for byte
HOLDS: KNOWN-LIMITATIONS.md (blob 0e67f04a9fbb0c678c01495e10c7784846454ad9)
HOLDS: frontends/shell/src-tauri/src/publish.rs (blob 8531c83841b12303a82ffaffd379b986a3d53d91)
HOLDS: frontends/shell/src/publish/types.ts (blob 7d8eb65db3d73f8663ac48e1c5e170630c9fd9f8)

## Line 2: each shared path equals what git merge-file gives for the two sides
HOLDS: frontends/shell/MANUAL-WALKTHROUGH.md: merge-file rc 0, 354926 bytes, sha256 a80e434f28d66aaeb99df867adedf2de7276a1dafadc6559652fc9f26ac20528; at the merged head 354926 bytes, sha256 a80e434f28d66aaeb99df867adedf2de7276a1dafadc6559652fc9f26ac20528
HOLDS: frontends/shell/src/publish/PublishPanel.test.ts: merge-file rc 0, 27278 bytes, sha256 f506b7b8a44c44dd962670cc9155089b83b0ccc05e420fcd740595319559354f; at the merged head 27278 bytes, sha256 f506b7b8a44c44dd962670cc9155089b83b0ccc05e420fcd740595319559354f

## Line 3: each path release/v0.2 changed outside the piece equals release/v0.2's byte for byte
HOLDS: 6 of 6 paths equal
HOLDS: frontends/shell/package-lock.json unchanged from the build head
HOLDS: renderer/bundle-viewer/package-lock.json unchanged from the build head

## Line 4: the span check on the merged tree: every product place that holds one of N1's fragments at the merged head is a place that holds it at the build head (file and text), and the reverse
HOLDS: N1 Old, "[P6 placeholder] this bundle format cannot record a row predicate": 2 product lines at the merged head, 2 at the build head (frontends/shell/e2e/export-view.mjs)
HOLDS: N1 Old, "publishes the viewport extent, not your filter": 2 product lines at the merged head, 2 at the build head (frontends/shell/e2e/export-view.mjs)
HOLDS: N1 New, "This export uses the map extent, not your filter.": 5 product lines at the merged head, 5 at the build head (KNOWN-LIMITATIONS.md, frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/src-tauri/src/publish.rs, frontends/shell/src/publish/PublishPanel.test.ts, frontends/shell/src/publish/types.ts)
HOLDS: N1 New, "It can include features your filter hides.": 5 product lines at the merged head, 5 at the build head (KNOWN-LIMITATIONS.md, frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/src-tauri/src/publish.rs, frontends/shell/src/publish/PublishPanel.test.ts, frontends/shell/src/publish/types.ts)
HOLDS: N1 name, "FILTER_SCOPE_SENTENCE": 31 product lines at the merged head, 31 at the build head (KNOWN-LIMITATIONS.md, docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md, frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/e2e/export-view.mjs, frontends/shell/src-tauri/src/publish.rs, frontends/shell/src/publish/PublishPanel.test.ts, frontends/shell/src/publish/PublishPanel.tsx, frontends/shell/src/publish/client.ts, frontends/shell/src/publish/types.ts)

RESULT: every line holds
````
