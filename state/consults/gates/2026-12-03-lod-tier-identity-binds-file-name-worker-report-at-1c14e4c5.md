# lod-tier-identity-binds-file-name: the worker's report at 1c14e4c5

*Filed by the custodian from the worker's final message, below the rule, with the two-space indent the harness adds removed. The worker (claude-sonnet-5-5) was dispatched as logged at 2026-12-03T07:45:20Z, and its message was received before 2026-12-03T08:32:00Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T07:45:15.297Z to 2026-12-03T08:30:10.795Z, 81 on claude-sonnet-5-5; its calls: Bash 48, Grep 30, Read 20, SubagentHandback 1; 15 of its calls name the main checkout only as the shell's starting folder. It stopped before its push, at 218 changed lines against the form's 150; the custodian pushed the branch at 1c14e4c5 after it stopped. Nothing is changed or masked. As filed, 6015 bytes, sha256 0b68f825a48d32da6d1ace38c45fa6e5d0a6e92040dc507b039680d146f04aa9. Its words are the worker's; the gates check them.*

---

STOP: step 4 (checks) - the numstat is over the budget (218 changed lines > 150), so it is a class-6 amendment for the custodian. NOT PUSHED; two local commits, worktree clean.

Commits on cut/lod-tier-identity-binds-file-name (base 52cc6a9d):
- 0e284351 test: engine/tests: a renamed or absent identity column is tiered from the column DuckDB bound or refused (red; lod-tier-identity-binds-file-name)
- 1c14e4c5 fix: engine/src/lod.rs: the tier builder reads the identity column DuckDB bound, at its position among the file's own columns (lod-tier-identity-binds-file-name)

Numstat vs 52cc6a9d: lod.rs 36+/2- (38); lod_tier_builder.rs 159+/21- (180); total 218. Two files only. Most of the test count is the write_source_with_ids generalisation (rustfmt-expanded, ~55 lines), the two tests, and the helper identity_source. The other checks pass: `cargo fmt -p spatial-engine -- --check` exit 0, `node scripts/plan/verify-cites.mjs` exit 0.

DIFF: engine/src/lod.rs at 1c14e4c5, as I wrote it, is below.
- write_tier: `id_index = identity_file_index(source, &file_schema)?`; `footer_id_name = file_schema.field(id_index).name().clone()`, and read_ids now takes `&footer_id_name`.
- New private identity_file_index(source, footer) with its doc comment. It refuses a session-ordinal identity with Source. It refuses with InternalInconsistency when the footer has more top-level columns than the resident schema. It finds the first byte-equal match of source_column() in source.file_schema(); a match at position i < n is Ok(i), anything else is Source.
- The tests diff is `git diff 52cc6a9d HEAD -- engine/tests/lod_tier_builder.rs`, about 180 lines, not pasted here. It adds the import of spatial_engine::identity::IdentityDeclaration, makes write_source a wrapper over write_source_with_ids, changes `for (id, polygon)` to `for (_, polygon)` (that line now ignores the id), and adds identity_source (23 circles, spacing 47.0, r 22, 144 vertices) plus the two named tests, each with its recorded-mutation comment. The comments state the form's mutation and where it turns red; they carry no "observed at" claim. Both tests carry the file's off-Windows ignore attribute word for word.

RED (log D:/wt-data/lodid/w-03-red.log, against unchanged lod.rs; `test result: FAILED. 0 passed; 2 failed`):
- Test (1) failed at engine/tests/lod_tier_builder.rs:1901: `assertion left == right failed: file A: tier 1 holds another column's ids`, left [2000..2022], right [1000..1022].
- Test (2) failed at :1945: `file C: a tier was built from an identity with no column of its own`.
- Files A-D all opened with the identities the form names, so there is no OPEN item. A resident names are id, ID_1, ID_1_1 and B's are id, ID_1; C is session ordinal; D's identity source column is year. D was not reached on the unchanged code because the test stops at C.

GREEN:
- `cargo test -p spatial-engine --test lod_tier_builder`: exit 0, `21 passed; 0 failed; 3 ignored` (log w-06-green-builder.log).
- `cargo test -p spatial-engine`: exit 0, no FAILED and no warnings (log w-07-green-engine.log). Its lod_tier_builder line is `21 passed; 0 failed; 3 ignored`, and the lib line is `221 passed`.

MUTATIONS. Script /D:/wt-data/lodid/w-09-mutate.mjs: 1319 bytes, sha256 860ca543b0fa38448f48387dfff66d3793a24cafb6ae189256df106eff8b5b16. It checks lod.rs's sha256 against the committed file, saves a copy, writes the mutant, and has a `restore` mode. Committed lod.rs sha256 is 94e170c667aae1e04285474f12a7fcb649eae610f2598b39901418a775a88609. Each restore printed that same sha256, and `git status --porcelain` printed nothing after each and after M3.
- M1 (position looked up among the footer's names instead of the resident schema's; mutant sha256 a5eacb47cd0907025a23c8f908bbdb8a1e3c910dc37d86a76aff1455030ea385): test (1) red at :1901, `file A: tier 1 holds another column's ids`. Test (2) ok. Log w-10-m1.log.
- M2 (session-ordinal refusal disabled with `if false &&`; mutant sha256 41420fa127e528a046fc8fee1b7e0240f3c90e0c4f934800c3af557b6d0ad612): test (2) red at :1945, file C. Test (1) ok. Log w-11-m2.log.
- M3 (the Err for a name not among the file's columns replaced with `Ok(0)`; mutant sha256 c45ec0fcc42e2255496077c2149305e4fa56e2a76373cd57652b28b49b52e0f5): test (2) red at :1945, `file D: a tier was built from an identity with no column of its own`. Test (1) ok. Log w-12-m3.log.
- The InternalInconsistency arm is untested, as the form declares.

df (MB free, C then D): about 41543 / 61987 before the first build. Before the M1 run 41498 / 53195. After M3 41486 / 53201. C never fell under 40960 and D never under 30720. No build used C:.

DEPARTURES AND STOPS:
- The only stop is the 218-line count, so no push was made.
- Machine time: the red run was a first-ever build, and the green builder run took about 620 s.
- The waits were done with the completion notices only.
- I changed `for (id, polygon)` to `for (_, polygon)` in write_source's loop, because `id` was unused after the generalisation. It is inside the write_source scope.
- The new tests' mutation comments name the mutation and the expected red point, not observed commits. The mutation observations above are for the custodian to record.
- Model observed: Sonnet 5.5, no override, no context handoff.

REPORT-ADDITION CHECKS: the cross-module seam is Dataset::file_schema, check_names_align and IdSource::source_column/is_session_ordinal in engine/src/dataset.rs and engine/src/identity.rs. I read them before writing, and all are read-only here. Both tests start from the real Dataset::open paths. No new callback or pub item was added, so there is no caller grep to paste: identity_file_index is private and its one caller is write_tier. The messages state engine facts only.

STATE: branch cut/lod-tier-identity-binds-file-name at 1c14e4c5, `git status --porcelain` empty. Next: the custodian decides the class-6 amendment, then the push (`git -C D:/wt/lodid push -u origin cut/lod-tier-identity-binds-file-name`), or has me trim the tests first.
