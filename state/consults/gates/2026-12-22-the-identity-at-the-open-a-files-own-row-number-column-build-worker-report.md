ROW-NUMBER COLUMN BUILD: PUBLISHED 020dacee31f32f575405ec995cdb924a2741f574; base c10de4476; commits 5; files 37 of 37; lines 1,290 of 1,322; the literal skp/0.19 (was skp/0.18 at base); R1 as predicted yes; engine tests exit 0; kernel tests exit 0; protocol exit 0; shell exit 0; mutations red as named 21 of 21; ruled texts found 8 of 8 (S-2/S-3 many-forms are format templates, one-forms byte-found, many-forms asserted exactly by O10/O11); cites exit 0; quotes exit 0; test-claims exit 0; verify-mutation exit 0

Worktree D:/wt/p1-build-1222, branch cut/a-files-own-row-number-column, pushed (ls-remote = head). No PR opened. Status clean.

R1 (base, product unchanged, w-08-r1.log): red O1,O2,O3,O4,O8,O10,O11,K1,K2 (9); green O5,O6,O7,O9. Matches P-1; I-1, I-2, I-5 did not trigger (base used Key_1, id_1, FILE_ROW_NUMBER_1).

Commits:
1 00117bba3 fix: engine: a file's own file_row_number column is refused as the row position (product + tests first)
2 6e6634335 feat: protocol: a new literal for the third identity source (skp/0.19, all fixtures in one commit)
3 968a198b8 docs: ADR-016 note, KNOWN-LIMITATIONS item 106, engine/README (all mutations observed at this commit)
4 cec910379 docs: engine: the recorded mutations of the row-number tests
5 020dacee3 chore: engine: test uses set_max_row_group_row_count (clippy deprecation)

Numstat: 37 files, 1,290 lines. Class 8 overrun: engine/tests/own_row_number_column.rs 551 vs §7 row 420 (+131); §7 line not edited. dataset.rs 176/220, error.rs 25/40, identity.rs 3/10, lod_tier_builder.rs 12/30, kernel skp.rs 4/8, K test 162/180, fixtures.rs 66 and SKP-V0.md 32 (include the literal share), commands.rs 3/6, mod.rs 5. No file outside the tables.

Product by symbol: dataset.rs: own_row_number_column, row_position_not_readable, read_under, HeldFor/held_but_read_under, admit_identity (new `file: &NameNode` arg; new check after the Mapped refusal; Mapped and set-aside refusals use S-2/S-3 when read_under non-empty), set_aside_outcome; error.rs Display guarded arm for source session-ordinal:file_row_number; identity.rs doc only; kernel/src/skp.rs comment only (error_of unchanged; P-3 held). Shell: one literal line (types.ts SKP_VERSION). Cross-module reads at base: engine dataset.rs admit_identity/set_aside_outcome/case_matches/NameNode; kernel skp.rs error_of; shell AdmissionPanel.tsx rowPositionOffer, formFamilyForCode, splitCandidateColumns. Caller grep: no pub item added; no new variant, code or field.

Runs: engine `cargo test --locked -p spatial-engine --no-fail-fast` rc 0 (68 ok blocks, w-16-r2-engine.log); kernel same rc 0 (78 ok, w-16-r2-kernel.log); protocol `-p spatial-skp` rc 0 (w-14-proto.log); shell build/typecheck/test rc 0 (1790 passed + 1 expected fail of 1791); fmt rc 0; clippy rc 0 (remaining warnings pre-existing); last own-test run 11 passed (w-24-fix.log). P-2 held (no existing test red). Verify: cites PASS, quotes PASS (491 checked), test-claims PASS (1424), mutation PASS (17 new tests named). Logs in D:/wt-data/p1-build-1222/w (w-25-*.log).

Mutations (each applied alone to 968a198b85414e9aaf5acd50b6bdd0935f3ece9a, failures recorded, reverted, tree clean after each; edits in w-18-mut.mjs, diffs w-19-Mn.diff, messages via w-21-msgs.mjs): M1 O1-O4,K1,U1; M2 O2; M3 O8,K2; M4 O5,O6,O2,O4,O8,O9,K1,K2; M5 O6,O2; M6 O7a; M7 O7b; M8 O9,O8; M9 O1-O4,O8,K1,K2 (O1 fails at "the message"); M10 O8; M11 O1 (message),K1; M12 O10; M13 O10,O11,O2; M14 O11; M15 U1; M16 O4; M17 O3; M18 lod test; M19 P1,K1; M20 W1 + 3 existing shell tests; M21 O2. Recorded in the tests' RECORDED MUTATIONS comments (commit 4).

Existing tests edited: lod_tier_builder test (file C column file_row_number -> parcel_key; Source arm asserts text), two engine in-file dataset tests (new arg only), shell version tests (literal only), fixtures.rs literal rows.

Literal: list 1 changed (shell types.ts + 4 tests; protocol mod.rs, fixtures.rs, SKP-V0.md §1 and §9-15 lines, commands.rs doc, conformance README/fixtures, 12 request fixtures); list 2 stays (mentions naming the version that brought a command): shell commands.rs 1, surfaceRegistry.ts 1, client.ts 3, types.ts 3; SKP-V0.md 11, commands.rs 3, mod.rs 2, README 3, fixtures.rs 2. Lists in w/lit-before.txt (139 lines) and w/lit-after.txt.

§8 sights: all 15 yes (no CI/Cargo/lockfile change; no new statement/read/connection; DuckDB row-number option not asked for; values/type not read; check not reached by usable id or declared column; compare on pre-rename names; refusal never carries file:id; no new variant/code/field/pub; no unchanged-refusal word changed; only advisor strings; shell product change one literal line; no unlisted assertion changed; ADR-016 only appended, session_identity.rs untouched; no speed claim; literal with every fixture in one commit).

Departures / other readings: KNOWN-LIMITATIONS item number 106 and skp/0.19 must be rechecked by the custodian against main before merge. engine/README "Last verified at" not updated. SKP-V0.md §9-15 entry cites unchanged (only the literal moved). Form's "Mutation M..: Expected failure" wording supplemented by RECORDED MUTATIONS paragraphs. K2 green under M1 and K green under M5, as expected. The setter fix (commit 5) is a clippy-driven extra. Holds: 10 hold files m-01..m-10-hold.txt, none refused (no 96-99). Floor checks all above floor (start, after steps 2/4/7/8, before lint, final).

Self-check: cross-module code uses interfaces actually read (above); every completion claim points to a log/test; user-facing refusal text is the advisor's strings and describes implemented behaviour; required tests reach their assertions (mutations show them red at the named assertion). Model: Sonnet 5.5 (claude-sonnet-5-5), no override; no context handoff produced or received beyond one compaction summary of this same session.

REPORT PATH: state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-build-worker-report.md
No call was refused.

---

The custodian's note, not the worker's words: the report as it arrived, its lines without the two-space indent the message frame adds (5986 bytes, sha256 224817273b2d1b27e2f7c5b8d68fafe3b54458a57e275ed6ca2a19ceaa464af9). The commits stand on the draft pull request 468. The custodian compared the branch with main at 46ec6f02c: no file of the piece changed there since its base, and git's trial merge is clean.
