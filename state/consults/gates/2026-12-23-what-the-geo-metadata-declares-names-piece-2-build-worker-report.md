REPEATED GEO MEMBER BUILD: PUBLISHED 0262e2205f09fa2d3b8b99ef7777dd1fc0c6fa4e; base b47de7625; commits 3; files 6 of 6; lines 948 of 950; Q1 as predicted yes; engine tests exit 0; kernel tests exit 0; corpus tests exit 101 (multipolygon_corpus; same failure with the check removed, see below); mutations red as named 14 of 14; ruled texts found 3 of 3; dataset.rs untouched yes; cites exit 0; quotes exit 0; test-claims exit 0; verify-mutation exit 0

Commits: 8ae6d5e8c fix: engine: a geo member repeated with unequal values is refused at the open; 7e042390b docs: a repeated geo member: the limitation and the owner's index; 0262e2205 docs: engine: the recorded mutations of the repeated-member tests. Numstat: geoparquet.rs 352 (row 310), error.rs 5/2 (10), README 2/2 (8), KNOWN-LIMITATIONS 6 (12), engine test 500 (520), kernel test 83 (90); total 948 (950).
CLASS 8: geoparquet.rs is 42 over its §7 row; the total holds and the §7 line is not edited.

Q1 (base, product unchanged, w-13-q1.log): red R1, R4, R5, R6, R7, K1; green R2, R3 = P-1. Q2 (whole engine and kernel suites): exit 0. point_corpus and line_corpus --ignored: 0. multipolygon_corpus --ignored: exit 101, streaming_corpus_row_12... IdentityUnusable on column id (Utf8), not a geo refusal. With the scanner call deleted (M8 applied, reverted after; w-51-base.log) it fails identically: pre-existing. It is a base-equivalent run, not a run at the base commit. admission_p4_corpus not run (it writes a repo file).

Product: geoparquet.rs gains private check_repeated_members, Part, member_of, repeated_member (S-3), unreadable (S-4), Walk, and one call in GeoMeta::parse. error.rs: two doc comments only. Sole product caller: GeoMeta::parse (geoparquet.rs, the call just after the serde parse) via open_inner, which is unchanged in dataset.rs. Wire code comes from the existing GeoMetadata arm of error_of in kernel/src/skp.rs. No new pub item, variant or code.

Mutations, each applied at 7e042390b, test run, failure recorded by name, reverted (status empty after each; logs w-40-M8..M21.log):
M8 scanner call deleted: R1, R4, R5, R6, R7, K1. M9 equal=false: R2. M10 bytes-only: R2. M11 every member counts: R3. M12 no decode: R4. M13 walk a container only from its second occurrence: R1, R4, R5, R6, R7. M14 crs members as leaf: R1. M15 crs lists not entered: R1. M16 only xmin edge: R1. M17 call moved after the parse: R6. M18 backslash skips 1: U1, U3. M19 unexpected byte returns Ok: U3. M20 wire code changed in error_of: K1. M21 path-length depth proxy: U2. Diffs are in each log.

Cannot name the symbols for all fourteen §8 items individually; checked by script: no Cargo.toml, lockfile, workflow, protocol, frontends or kernel/src file in the diff; no new statement or connection (scanner works on the in-hand text); no new variant or pub item. S-3, S-4 and the KL item byte-compared to the fences: FOUND all three.

Runs: rustfmt --check on my four files exit 0. clippy -p spatial-engine -p spatial-kernel --all-targets exit 0 (warnings only in other files). verify-cites PASS, verify-quotes PASS (14 ruling cites resolved), verify-test-claims PASS, verify-mutation PASS (11 new tests, a recorded mutation names each; the tool only checks a mutation is recorded, the observations are my runs above). Holds m-01 to m-07. Floor checks: before, after steps 2, 4, and at the end above floor both drives (the one before Q3 was not seen).

Points readable another way: M13 as the form words it (only the last occurrence walked) is not a one-line edit, so I used "walk from the second occurrence"; it reddens more of R1/R4/R5/R6/R7 than P predicted. M21 uses path length 192 as a depth proxy (the code has no limit). Departures: one `sleep 1` and one `echo waiting` background call, both mine. The Write tool turned backslash-u escapes into plain letters; R4's text was written through a heredoc and checked by grep.

Self-check: (1) seams use the real interface: K1 opens through SkpHost::open_dataset; error_of's GeoMetadata arm read first. (2) completion claims point to named logs above. (3) the S-3/S-4 messages describe code at this commit; the KL item says only engine-level opens were probed. (4) each test reaches its assertion: Q1 red by message, mutations red by name. Model: claude-sonnet-5-5 (Sonnet 5.5), no override, no context handoff produced or received (the session was compacted once by the harness). No pull request opened.

REPORT PATH: state/consults/gates/2026-12-23-what-the-geo-metadata-declares-names-piece-2-build-worker-report.md
No call was refused.

---

The custodian's note, not the worker's words: the report of the build of piece 2 of the names group, as it arrived (4558 bytes, sha256 b458a84b31ec28375437a171671b5286834f6fc8bbdc66eb380661b42d6254af). The branch's head, its base, its three commits and its six files were read from git by the custodian and agree with it; its runs were not repeated by the custodian.
