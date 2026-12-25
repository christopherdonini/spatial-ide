THE REFUSAL THAT SAYS NO CRS, MAIN TAKEN IN: head 72d72afc015f0139d7ea61ea4f54a8a2320e345f, merge parents e492e8d58 and 9042ab13e; conflicts 0; the piece's change unchanged yes; places that build one of the two errors 3, without the addition 0; other refusals that say no reference system is declared 0; fmt 0; engine 639 passed 0 failed; kernel 642 passed 0 failed; tsc 0; vitest 1920 of 1920 (155 of 155 files); cites 0, quotes 0, test-claims 0, mutation 0; published yes; size 532 lines in 7 files; floors held yes

**Steps**
1. Start: HEAD e492e8d58, status empty, M present as a commit. `git merge --no-ff --no-commit 9042ab13e`: automatic, no conflict (auto-merged engine/README.md and engine/src/dataset.rs).
2. Script (w-01-check.sh in the folder), answers printed from the comparisons: piece diff equal at -U0 from 750fc688f to e492e8d58 and from M to the merged tree, `index ` lines and hunk headers left out: yes (554 lines each); `--numstat` equal: yes (7 files, same counts); Cargo.toml, lockfiles and package.json differing from main: 0; protocol files differing from main: 0; `git diff --cached --check` against M: rc 0.
3. Places that build the two errors, non-test, by search and reading: (a) engine/src/crs.rs fn `admit`, arm (None, None) builds CrsUndeclared; its only product caller is `Dataset::open_inner`, which maps its error through `tell_of_other_geo_keys`: passes. (b) engine/src/dataset.rs `open_inner`, the return on `semantics.undeclared_detail`: builds CrsUndeclared inside `tell_of_other_geo_keys`: passes. (c) engine/src/dataset.rs fn `convict_or_record` builds FormatDefaultContradicted; reached only through `sanity_check`, whose one caller in `open_inner` is mapped through the function: passes. The builds inside `tell_of_other_geo_keys` itself are the addition. kernel/src builds neither (kernel/src/skp.rs `error_of` only matches them). Main's diff in engine/src and kernel/src (dataset.rs two comment-sized lines and a `read_under` field, predicate.rs, skp.rs a `..` pattern) adds no builder. Other texts that say a declaration is missing, none from an open: engine/src/lod.rs `LOD_CRS_UNIT_UNDECLARED` (coordinate unit, an LOD build), engine/src/layout.rs "no `geo` footer key... no CRS to declare" (a layout rewrite), so 0 open refusals.
4. Merge commit 72d72afc0 with the first line as ordered and the trailer of the first brief.
5. One hold (floor.sh passed first and last: four floor lines): fmt --check rc 0; engine `cargo test --locked -p spatial-engine --features fixture` rc 0, 639 passed 0 failed 22 ignored (summed over targets); kernel rc 0, 642 passed 0 failed 56 ignored; shell `npm run build` rc 0; `npx tsc --noEmit` rc 0; vitest rc 0, 155 files, 1920 tests. noticeDeterminism did not run past its limit. Logs in D:/wt-data/crsrefusal-mainin-1225/w (w-03-*.log, each under 77 KB).
6. verify-cites rc 0 (PASS, 6857 files); verify-quotes rc 0 (PASS, 0 checked, 0 errors); verify-test-claims rc 0 (PASS, 1504 claimed); verify-mutation base M head HEAD rc 0 (PASS, all 11 new tests have a recorded mutation naming them).
7. Pushed in its own call; ls-remote shows 72d72afc015f0139d7ea61ea4f54a8a2320e345f, equal to my HEAD; status empty.
8. Size, M...HEAD: `7 files changed, 523 insertions(+), 9 deletions(-)`; numstat: engine/README.md 1/1, engine/src/dataset.rs 56/3, engine/src/error.rs 7/0, engine/src/geoparquet.rs 20/5, engine/tests/a_refusal_tells_of_the_second_geo_key.rs 341/0, frontends/shell/src/admission/RefusalBlock.test.tsx 27/0, kernel/tests/two_geo_keys_skp.rs 71/0.

**Departures:** none. No form, record, limitation item touched; no pull request opened. The earlier amend (reported in my first report) was not repeated.

REPORT PATH: state/consults/gates/2026-12-25-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-main-taken-in-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it came. The custodian compared the head, its two parents, the size and the published branch with git, and the counts of the engine, the kernel and the shell's suite with the worker's logs: they are equal.
