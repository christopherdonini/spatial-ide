THE LAST WORDS OF PULL REQUEST 502: PUBLISHED cf2a042b12f83ab0e0451447d1a0c2bc918fc54d; both texts as ruled yes; nothing else changed yes; code lines changed 0; cites 0, test-claims 0, verify-mutation 0; size 224 lines in 6 files; floors held yes

**Commit** cf2a042b12f83ab0e0451447d1a0c2bc918fc54d, subject (verbatim): `docs: a move after a Cancel during the first load: row L4a and the note's last condition (a-move-made-after-a-cancel-before-the-first-load-has-ended-is-not-filled)`. The remote branch head equals it, the worktree status is empty, and I changed nothing on pull request 502. Nothing was built and no test suite was run. No new test and no new caller.

**w-01 (write), exit 0.** Both files MATCH expected.json before and after:
- frontends/shell/MANUAL-WALKTHROUGH.md, 445557 to 445690 bytes, after sha256 2f59c7a7b9734fc6dc6719aef21606fedd90c0f1fdd0886bc3b46081b41eec66.
- docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md, 72470 to 72510 bytes, after sha256 33ac28411795073227d39b174d6fd6e90f851cc4fc67ed09a9cce69562cce18d.
- The three input checks of `in` (the two sizes and hashes you gave, and the walkthrough and ADR copies against `after`) also matched.

**w-02 (check), exit 0, `failures: 0`.** Every line printed HOLDS:
- The changed files are the two, with 0 untracked. Each has 1 line out and 1 line in.
- Row L4a is 885 bytes, sha256 ba8c2631c024c03a460c69226b0383117099baa93d7fc26bb83d3a9dff419299.
- The note's body is 3736 bytes, sha256 e8002d9088d13ab8b542bd6e47121aacb457e887ecc8830373d6559d8cb75bf2.
- Each of these two equals its fenced text in ruling.md, which I checked in addition to your list, and stands 1 time in its file.
- The ADR before the appended text is 68586 bytes and equals the file at 9a0d6a34f byte for byte.
- `git diff --check HEAD` exits 0.

Passage in row L4a, byte-copied from the script's output, verbatim:
- OLD: `If you never see *"Tile filling stopped"*, the load had ended before your click: record a miss.`
- NEW: `If you never see *"Tile filling stopped"*, the load had ended before your click; if that sentence turns to *"Filling stopped …"* before you let go of the map, the load ended too early for this row. Record a miss in both cases.`

Passage in the note, verbatim:
- OLD: `After the last Cancel, pressed while a first look was running, the map, which has a size, reports a view; that look, or one that replaced it, then ends clean and leaves a tile frame; and, although the session goes on, no plan asks for the view shown at that end or for the last view that the map reported or was fitted to: this reopens this as a defect.`
- NEW: `After the last Cancel, pressed while a first look was running, the map, which has a size, reports a view; that look, or the last of those that replaced it, then ends clean while the map has a size, and leaves a tile frame; and, although the session goes on, no plan asks for the view shown at that end or for the last view that the map reported or was fitted to: this reopens this as a defect.`

**Checks at the commit:**
- verify-cites, exit 0: PASS across 7031 files, with 329 loose references advised.
- verify-test-claims, exit 0: PASS, 1506 claimed tests across 438 files (73 planned, 67 superseded, 17 withdrawn, advisory).
- verify-mutation against 9a0d6a34f, exit 0: PASS, all 9 new tests have a recorded mutation. The tool runs no mutation, so this is not an observation of one.

**Figures, 9a0d6a34f...HEAD:** 6 files, 209 added and 15 removed, 224 lines. Numstat as added, removed:
- 3, 3 KNOWN-LIMITATIONS.md
- 4, 0 docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md
- 1, 0 frontends/shell/MANUAL-WALKTHROUGH.md
- 177, 3 frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx
- 21, 6 frontends/shell/src/residency/candidateArmSession.ts
- 3, 3 frontends/shell/src/residency/residencyStatus.ts

This commit alone: 2 files, 2 added and 2 removed (1, 1 for each of the two files).

**Departures:** none from the brief's steps. The commit message carries the one Co-Authored-By line the brief asks for (Claude Sonnet 5.6) and the sign-off from `-s`, and no Claude-Session line, although the previous tip eb4491574 had one. Scripts and logs are w-01 to w-06 in D:/wt-data/mc-words52-1226/w. I did not do the custodian's comparison of the two pairs with the filed reviewer report that the ruling mentions.

**Model:** Sonnet 5.6, as my system text names it; no override and no handoff.

REPORT PATH: state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-the-last-words-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as the worker gave it. The comparison of the two pairs with the reviewer's report, which the ruling asks of the custodian, was made before the worker started: equal.


