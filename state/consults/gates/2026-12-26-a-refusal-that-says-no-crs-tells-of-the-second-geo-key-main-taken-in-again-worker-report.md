THE REFUSAL THAT TELLS OF THE SECOND GEO KEY, MAIN TAKEN IN AGAIN: head b97b721b564551d41aa32b3a8115ff0a52f2ccd4, merge parents 5f4a7478b and c3dbb8574; conflicts 0; the piece's change unchanged yes; places that build one of the two errors 3, without the addition 0; other refusals that say no reference system is declared 0; fmt 0; engine 643 passed 0 failed; kernel 645 passed 0 failed; tsc 0; vitest 1925 of 1925; cites 0, quotes 0, test-claims 0, mutation 0; published yes; size 539 lines in 8 files; floors held yes
REPORT PATH: state/consults/gates/2026-12-26-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-main-taken-in-again-worker-report.md

STEPS
0. Start as briefed: head 5f4a7478b, the named branch, status empty; merge base with M is 9042ab13e.
1. `git merge --no-ff --no-commit c3dbb8574...` ended 0 with no conflict. It auto-merged KNOWN-LIMITATIONS.md, engine/README.md and frontends/shell/src/admission/RefusalBlock.test.tsx.
2. Script D:/wt-data/crsrefusal-mainin2-1225/w/check.sh:
- `diff -U0: equal`; `numstat: equal` (the same 8 files and counts as in step 8).
- Lockfiles and Cargo.toml equal main's. protocol/ equals main's. The counts of every `skp/0.N` literal in the merged index equal main's; SKP_VERSION is "skp/0.22".
- `diff --cached --check` against M ended 0.
- KNOWN-LIMITATIONS.md: the piece's changed line 663 is still the third paragraph of item 108 (a file with more than one `geo` key). Its new comment, line 667, is still last among item 108's comments, before item 109. Main's changes are at lines 473 and 683-688, elsewhere. Both hunks stand.
- engine/README.md: line 540 is still the "Last verified at" line of the Owner's index, and line 551 its "Typed refusals" line. Main's changes are at 396 and 399-400, elsewhere. Both hunks stand.
3. Places in engine/src and kernel/src, tests left out, by search and by reading. All three pass the addition, `tell_of_other_geo_keys` in engine/src/dataset.rs:
- engine/src/dataset.rs, `open_inner`: `CrsUndeclared` for an unpinned version, wrapped where it is built.
- engine/src/crs.rs, `admit`: `CrsUndeclared` for no declaration and no assertion. Its one product caller, `open_inner`, wraps it.
- engine/src/dataset.rs, `convict_or_record`: `FormatDefaultContradicted`. It is reached only through `sanity_check`, whose one caller, `open_inner`, wraps it.
- `tell_of_other_geo_keys` rebuilds the two variants itself; that is the addition, not counted. kernel/src only maps them (`error_of`) or builds one in a test.
- Other refusals of an open that say no reference system is declared: none, including in main's changes to engine/src and kernel/src (attributes, fixture, predicate, stream, publish, skp). The one near wording, in engine/src/layout.rs ("no CRS to declare"), refuses the writing of a layout variant, not an open.
4. Merge commit b97b721b5, signed off, with the briefed first line and trailer.
5. One hold, released (rc 0). `floor.sh` passed before the runs and after them (rc 0).
- fmt 0.
- engine 0: 643 passed, 0 failed, 22 ignored.
- kernel 0: 645 passed, 0 failed, 57 ignored.
- npm run build 0; tsc 0.
- vitest 0: 156 of 156 files, 1925 of 1925 tests.
- node_modules was present, so no `npm ci` was run.
6. Records' checks, all rc 0:
- cites: PASS, 6884 files (329 loose references advised).
- quotes: PASS, 508 checked, 0 hash-reference errors, 0 ruling-cite errors.
- test-claims: PASS, 1504 claimed tests.
- mutation: PASS, all 11 new tests have a recorded mutation. This checks the record only; no mutation was run or observed.
7. Pushed 5f4a7478b..b97b721b5. `ls-remote` shows b97b721b564551d41aa32b3a8115ff0a52f2ccd4, equal to HEAD. `git status --porcelain` is empty.
8. `c3dbb85745d0...HEAD`: 8 files changed, 528 insertions(+), 11 deletions(-). numstat:
2/1 KNOWN-LIMITATIONS.md
2/2 engine/README.md
57/3 engine/src/dataset.rs
7/0 engine/src/error.rs
20/5 engine/src/geoparquet.rs
342/0 engine/tests/a_refusal_tells_of_the_second_geo_key.rs
27/0 frontends/shell/src/admission/RefusalBlock.test.tsx
71/0 kernel/tests/two_geo_keys_skp.rs
Added plus removed: engine/src 92; engine/tests with kernel/tests and shell/src 440; engine/README.md 4; KNOWN-LIMITATIONS.md 3.

PRE-GATE SELF-CHECK
I wrote no code, message or record. The cross-module code and messages are the piece's, unchanged by the merge (step 2). The completion claims above rest on the logs in D:/wt-data/crsrefusal-mainin2-1225/w. The suites that hold the piece's tests passed; I did not check test by test that each reaches its assertion. No handoff was received or produced.

DEPARTURES
- The first run of cites, quotes and test-claims was one loop in one call, not three foreground calls, with my own 590 s limit on each. The tool moved it to the background. The limit cut quotes off (empty log), and no exit codes were readable without opening the task's output file, which is off limits. I ran all three again from w/checks.sh in the background (2400 s each), writing the exit codes to w/checks-rc.txt. quotes took about 12 minutes and cites about 7. The logs of both runs are kept (*.log and *.run2.log).
- mutation ran in its own foreground call while that first loop was still running.
- Model observed: Sonnet 5.6 (claude-sonnet-5-6), no override known to me. The commit trailer says "Claude Sonnet 5.5", as the brief gave it. I added no session line, since the brief named the one trailer.

Refusals: No call was refused.

---

The custodian's note, not the worker's words: filed as the worker gave it, unchanged. The custodian compared the counts of the engine's and the kernel's tests with the logs: 643 and 645 passed, none failed.
