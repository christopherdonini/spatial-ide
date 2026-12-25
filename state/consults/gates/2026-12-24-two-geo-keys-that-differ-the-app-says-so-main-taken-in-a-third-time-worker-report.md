TWO GEO KEYS, MAIN TAKEN IN A THIRD TIME: head 2833e5c42b21167405a49075de74418a1149dce7, merge parents 960f3f02c and b847a1832; conflicts 1 (two hunks, one file); the Part now AO, 2040 bytes, sha256 ca3328e979124b390e173ac48052024e72f2607e8fcbd1f5a58c373e596b931f; the piece's change otherwise unchanged yes (one KNOWN-LIMITATIONS context line differs, see departures); literal skp/0.21 free yes; typecheck 0; shell suite 152 of 152 files, 1902 of 1902 tests; cargo 709 of 709 (0 failed, 56 ignored; fmt check rc 0); cites 0, quotes 0, test-claims 0; published yes; size 1480 insertions, 148 deletions in 49 files; floors held yes

STEPS
1. Start state matched (960f3f02c, status empty). Merge --no-ff --no-commit: only conflict was frontends/shell/MANUAL-WALKTHROUGH.md (two hunks). Resolved as: main's file whole (byte-identical, cmp), one blank line, then the branch's Part (lines 2373-end of the branch file) with the letters AN changed to AO by word-bounded replacement. Changed places found by diff: heading, "Before AO1", row AO1, "Fill in after running AO1 (the Part AO)", and the last two result-log lines. Part now starts at line 2400.
2. Search of the piece's whole change (git diff 83bf0bba0..960f3f02c) for word-bounded AN/AN<digit>: only the walkthrough Part and the comment at kernel/tests/manual_walkthrough_fixtures.rs line 1141 ("Part AN" changed to "Part AO"). KNOWN-LIMITATIONS.md has no AN in the piece's added lines. Nothing else named the letters.
3. Checks (script files in my folder, answers printed from comparisons): walkthrough minus Part == main's file: YES. Part with AO put back to AN == branch Part: YES. Diff base-to-branch vs main-to-merged (index lines, hunk headers, walkthrough context lines left out): differs only by the six lettered lines and the comment line, plus one blank line (see departures), plus one KNOWN-LIMITATIONS context line (item 31 text), which main itself changed. KL: merged minus item 108 == main's: YES; item 108 == branch's (4198 bytes): YES; duplicate item numbers: 0. Protocol: live SKP_VERSION on main skp/0.20, on merged skp/0.21. A plain grep for the highest literal in protocol/skp/src and SKP-V0.md gives 21 on main and 22 on merged, because a prose fixture note ("renumbered to name skp/0.21" on main, skp/0.22 on merged) names the next literal as an unsupported future version; the live literal is as you expected. `git diff --cached --check` vs main: rc 0. No lockfile differs from main's.
4. Committed with first line as ordered, body one sentence on AO, -s, trailers as ordered.
5. One hold (granted at once), floor before and after rc 0, released (MACHINE_RELEASED). npm run build rc 0, tsc rc 0, vitest rc 0: Test Files 152 passed, Tests 1902 passed, Duration 89.46s, no failure; so the noticeDeterminism.test.ts test is green (vitest printed no per-file time in its summary, and I did not rerun for one). cargo fmt --all --check rc 0; cargo test -p spatial-kernel -p spatial-skp rc 0, 709 passed.
6. verify-cites rc 0: "verify:cites PASS — every rooted (in-tree) path:line reference across 6785 file(s) resolves. (329 loose reference(s) advised above.)". verify-test-claims rc 0: "verify:test-claims PASS — all 1498 claimed test(s) across 428 file(s) exist or are planned, superseded or withdrawn (76 planned, 67 superseded, 17 withdrawn, advisory)." verify-quotes rc 0: "verify:quotes PASS — 502 checked, 470 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 990 ruling cites resolved, 0 ruling-cite errors."
7. Pushed in its own call; git ls-remote head 2833e5c42b21167405a49075de74418a1149dce7 equals local HEAD.
8. git diff --shortstat b847a1832...HEAD: 49 files changed, 1480 insertions(+), 148 deletions(-). Numstat: the whole list (49 rows) was printed; it is reproducible with that command. Walkthrough 21/0, kernel/tests/manual_walkthrough_fixtures.rs 28/0, KNOWN-LIMITATIONS.md 3/2, protocol/skp/tests/fixtures.rs 67/16, engine/tests/two_geo_keys_that_differ.rs 472/0, kernel/tests/two_geo_keys_skp.rs 168/0, engine/src/geoparquet.rs 115/1, others smaller.

DEPARTURES
- Separator before the Part: one blank line (main's convention before each Part), not the two blank lines the branch had; this is the single added/removed blank in the diff comparison.
- My first verify-quotes run was killed by my own 580 s inner timeout (rc 124, empty log); I reran it once without the inner limit and it passed rc 0. The brief's 600000 tool timeout was the limit; the run took longer than 180 s and went to the background.
- Highest-literal grep reads 21/22 (prose mention) while the live literal reads 20/21; reported above both ways.

Nothing off-scope touched; no pull request, form, state/ or governance/ file touched. git status after the commit: empty.

Logs are in D:/wt-data/twokeys-mainin3-1224/w (hold.log, floor1/2.log, build.log, tsc.log, vitest.log, fmt.log, cargo.log, v-cites.log, v-quotes2.log, v-test-claims.log).

REFUSALS: No call was refused.

REPORT PATH: state/consults/gates/2026-12-24-two-geo-keys-that-differ-the-app-says-so-main-taken-in-a-third-time-worker-report.md

---

The custodian's note, not the worker's words: filed as it arrived, (5159 bytes, sha256 8849288fe7006b5cd7f1535cbe0d15e24ca5147941356cc8015db3aaeb11c61f). The one context line that differs in KNOWN-LIMITATIONS.md stands in item 107, which main rewrote, and not in item 31; the reviewer's narrow read found it.
