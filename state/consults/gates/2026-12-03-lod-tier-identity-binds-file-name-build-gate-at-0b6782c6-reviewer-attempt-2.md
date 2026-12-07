# lod-tier-identity-binds-file-name: the build gate at 0b6782c6, the reviewer, attempt 2 (PASS)

*Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. The reviewer was dispatched as logged at 2026-12-03T10:21:47Z, and its message was received before 2026-12-03T10:50:45Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T10:21:41.963Z to 2026-12-03T10:50:17.869Z, 54 on claude-opus-5-5; its calls: Bash 62, SubagentHandback 1; 31 of its calls name the main checkout (the facts give counts only). Nothing is changed or masked. Below the rule, 7454 bytes, sha256 c73b249d18caf1ef19ce90264cbf91a411720437e3f03e0f028256e33d968e58. Its words are the reviewer's.*

---

PASS AT 0b6782c6 (reviewer, attempt 2); POSTURE (a) changes nothing (b) changes nothing (c) changes nothing (cut/lod-tier-identity-binds-file-name @ 0b6782c6d6ebabdd6904e4573cbecf01c6583573)

Main commit read: 9770826330b7ed72539641bb4b0f69a70e7996c5. At that commit I read my attempt-1 report, the architect's attempt-1 report and ADV-2026-12-03-08, all by `git -C D:/wt/lodid cat-file -p <hash>:<path>`.

Pre-check: after `fetch -q origin`, `rev-parse HEAD` printed `0b6782c6d6ebabdd6904e4573cbecf01c6583573`. `status --porcelain` printed nothing. The branch is cut/lod-tier-identity-binds-file-name, and `origin/cut/lod-tier-identity-binds-file-name` is the same commit. `df -m /c /d` printed C: 43521 / D: 53153. C: stayed between 43519 and 43523 MB and D: at or above 52557 MB before every hold and at the end, so both were above their floors throughout.

## 1. The words commit
- `git log --format='%H %P %s' 1c14e4c5..0b6782c6` printed one commit: `0b6782c6… 1c14e4c5… docs: engine/src/lod.rs: identity_file_index's doc names DuckDB's read order, not check_names_align (the reviewer's D1, ADV-2026-12-03-08 item 1)`.
- `git diff --numstat 1c14e4c5 0b6782c6` printed `2	1	engine/src/lod.rs`.
- The diff is one hunk at lod.rs:1814. It removes one `///` line (verbatim: `/// (`check_names_align`), so that position is the file's own column in the footer read here; the`) and adds two `///` lines. It sits inside the doc comment of `identity_file_index`, and no other line changed.
- Byte check: I extracted the two "New" lines of my attempt-1 D1 from the filed report on main, without their outer code-span backticks, and the diff's two `+///` lines. `cmp` printed nothing, rc=0 (files r-11 and r-12). The commit is D1, both lines, byte for byte, in place of the old line.
- The head file's sha256 is `84ce2766…a596`, matching the brief.

## 2. The runs, observed at 0b6782c6
Each cargo command ran in its own shared hold, using the brief's one-line shape, in the background. Logs are in D:/wt-data/lodid/gate-rev2.
- **r-01:** `cargo test --locked -p spatial-engine --test lod_tier_builder` exited 0. It printed `test result: ok. 21 passed; 0 failed; 3 ignored; … finished in 539.38s`. Both new tests printed `... ok`.
- **r-04:** `cargo test --locked -p spatial-engine` exited 0. It ran 55 test binaries and doc-test targets, and summing the `test result` lines gives 508 passed, 0 failed, 20 ignored. No `FAILED` or `panicked` line appears. The lod_tier_builder line there reads `21 passed; 0 failed; 3 ignored`.
- **r-02:** `cargo fmt -p spatial-engine -- --check` exited 0 with a 0-byte log.

**Mutations.** I did not use the worker's w-09-mutate.mjs. I re-read it whole (1319 bytes, sha256 `860ca543b0fa…6b5b16`, unchanged). It saves the file to D:/wt-data/lodid/lod.rs.saved, which is outside gate-rev2, so the brief forbids that write.
- **My script:** I wrote r-03-mutate.mjs in gate-rev2 (1301 bytes, sha256 `9cac7dd6…3065`). It uses the same three anchors as the worker's modes. It refuses unless lod.rs has the head sha256 `84ce2766…a596`. It writes only if its anchor occurs exactly once, and exits nonzero otherwise.
- **Procedure, for each mutation:**
  - before it: `sha256sum` printed `84ce2766…a596`, then `cp` saved the file to gate-rev2;
  - the `git diff` printed below confirms the mutation;
  - each mutant ran only its own test of the lod_tier_builder binary (`-- --exact <name>`);
  - after it: `cp` restored the file. `sha256sum` printed `84ce27669fb7ba48a0217f13bf1b4cc35b9263ac98c227e32fcdcfa1b492a596`, and the porcelain was empty.
- **M1 (r-06).** The identity name is looked up by byte equality among the footer's names. The diff changes `match resident.fields()…position(|f| f.name() == name)` to `match footer.fields()…`. Exit 101: the test compiled and **went red at its own assertion**, test (1) at lod_tier_builder.rs:1901. Verbatim: `assertion `left == right` failed: file A: tier 1 holds another column's ids`, with left [2000..2022] and right [1000..1022].
- **M2 (r-08).** The session-ordinal refusal is deleted. The diff changes `if identity.is_session_ordinal() {` to `if false && identity.is_session_ordinal() {`. Exit 101: **red at its own assertion**, test (2) at :1945. Verbatim: `file C: a tier was built from an identity with no column of its own`.
- **M3 (r-10).** Position 0 is taken where the identity name is not among the file's columns. The diff replaces the three-line `_ => Err(EngineError::Source(format!( … )))` arm with `_ => Ok(0),`. Exit 101: **red at its own assertion**, test (2) at :1945. Verbatim: `file D: a tier was built from an identity with no column of its own`. File C passed first, so the session-ordinal refusal was still in place.
- None of the three failed by a compile error, and none stayed green.
- **Final state:** HEAD is 0b6782c6, the porcelain is empty, and lod.rs's sha256 is `84ce2766…a596`.

## 3. CI
`gh run list --branch cut/lod-tier-identity-binds-file-name` (2026-12-03T10:22:22Z) printed five push runs at 0b6782c6, all `completed success`:
- 47079284045 Rust fmt
- 47079284181 Governance CI — plan, queue, site
- 47079284005 Product CI — Rust workspace
- 47079283900 Ported notices
- 47079283942 Product CI — shell

`gh run view 47079284005` printed headSha `0b6782c6d6eb…` and three jobs, all success: ubuntu-24.04, windows-latest and macos-latest. The five runs at 1c14e4c5 are also all success. Nothing is in progress.

## 4. The posture
Check 1 shows the words commit changes only doc-comment lines in engine/src/lod.rs, so attempt 1's three lines stand.
- (a) changes nothing. The diff since 1c14e4c5 is two `///` lines. Across the piece, no network call, grant, socket, origin, token, credential, log, predicate admission or telemetry is added or changed. *Refuted by* a hunk adding a path, network call, statement, log or redaction change, or a detail that carries data to a new consumer.
- (b) changes nothing. No protocol/ or kernel path is in the diff, and build_tiers has no product caller at the head. *Refuted by* any changed path under protocol/ or in the kernel's data-plane admission.
- (c) changes nothing. No file under frontends/, capabilities/ or a Tauri command file is in the diff. *Refuted by* a changed path under frontends/shell/src-tauri or its capabilities/, or a new command.

## Findings
- **Correctness:** none.
- **Evidence:** none. E1 from attempt 1 is closed: I observed both test commands green and M1 to M3 each red at its own assertion at 0b6782c6 (r-01, r-04, r-06, r-08, r-10).
- **Documentation:** none new. D1 is closed by 0b6782c6, applied byte for byte.
- **Scope:** none. The words commit stays inside engine/src/lod.rs's doc comment.

Carried over from attempt 1 (not findings of this attempt; they stay where the ruling put them):
- the form's Change line that also credits check_names_align, which goes to the closing amendment under ADV-2026-12-03-08 item 2;
- the open readings, including the hive key that repeats a file column's name, and test (2)'s `unwrap_or_default` on the tier folder, which is a note only.

Gate files are in D:/wt-data/lodid/gate-rev2: r-01-lod-tier-builder.log, r-02-fmt.log, r-03-mutate.mjs, r-04-engine-crate.log, r-05/r-07/r-09-lod.rs.saved, r-06-m1.log, r-08-m2.log, r-10-m3.log, r-11-d1-words.txt and r-12-diff-added.txt.

REPORT PATH: state/consults/gates/2026-12-03-lod-tier-identity-binds-file-name-build-gate-at-0b6782c6-reviewer-attempt-2.md
