*The worker's report on the code of the v0.2 fix (PLAN node `v0-2-open-path-hive-key-and-footer-column-fix`): two commits on its branch from release/v0.2 at 7402b64564ca9476664f7871716588335261aaa5, nothing built or run. Its dispatch is noted at 2026-12-06T05:43:21Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T05:46:23Z (date -u, the hold note), with the harness's two-space indent removed (5379 bytes, sha256 043b476e51a09a2d784534e1a53bc487d4e7eedf4d8307a7aa6d0f6bb96f478c); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T05:43:13.243Z to 2026-12-06T05:45:54.944Z, the model claude-sonnet-5-5 only (64 records); tool_use items Bash 64, Read 4 as the script counts them over the records; the script marks 32 calls against the main checkout, all of them Bash calls whose working folder was the main checkout (via cwd) and none of them by a path into it; the agent addressed its own checkout with git -C, by its report. No call refused. The custodian's brief asked for item 85's nine lines to be compared with main at 62276a63; the form names 3debf439 (its §2.4 and §8 item 8), and the worker followed the form, as its report says. The pull request is PR 396, opened as a draft against release/v0.2 by the custodian. It is a report, not a gate verdict.*

---

CODE: PUSHED — branch cut/v0-2-open-path-hive-key-and-footer-column-fix, head 774bdb32a106841f6704a1da12cb4b8ad3e64a5f (no PR opened; tree clean).

**1. Disk.** Start: C: 50410 MB, D: 76421 MB, both above the floors. HEAD was 7402b645 and the tree was clean at the start. The form was exported once from 62276a63 and read whole, both amendments included.

**2. Toolchain.** rust-fmt.yml pins "1.100.0". `rustup toolchain list` showed only stable 1.97.1, so I installed 1.100.0 in one shared hold (m-01-hold.txt, log w-02-rustup.log, exit 0).
- C: after the install: 49798 MB. I did not get a clean df-before from the install call, so the 50410 MB reading from step 1 is the "before".
- Default toolchain before and after: stable-x86_64-pc-windows-msvc.

**3. Commit A, 95660e9f91ea019f6e2b81360cc4e87fcf728d7a.** Eight files, 551 insertions and 25 deletions.
- Files: the four test files, read_parquet_file_only_scan.rs, lod_tier_builder.rs, dataset.rs and stream.rs.
- No product line changed. Hunks in dataset.rs and stream.rs, all inside `mod tests`:
  - dataset.rs: one hunk at lines 2438-2474 (new lines), in mod tests (which opens at line 2241 on the branch). It is T-ALIGN.
  - stream.rs: four hunks at 3852-3853, 3855, 3938 and 3965, in mod tests (opens at line 2765). They are the SQL-TEXT expectations.
- lod_tier_builder.rs holds the two imports and T-D, built from the form's text with Amendment 1 items 1 and 2 applied.
- `cargo +1.100.0 fmt --all` exited 0, and porcelain listed only the files I had touched.

**4. Commit B, 774bdb32a106841f6704a1da12cb4b8ad3e64a5f.** Six files, 56 insertions and 17 deletions: KNOWN-LIMITATIONS.md (+9), dataset.rs, index.rs, layout.rs, stream.rs and trace.rs. lod.rs is untouched. fmt ran again with the same porcelain check.

KNOWN-LIMITATIONS.md:
- I inserted the nine lines before the "On main since v0.1.0" heading, after the blank that follows the 2026-11-16 comment.
- The eighth line is byte-equal to the form's Amendment 1 item 10 fence. By script, it also equals main's eighth line at 3debf439 with the ruling's sentence swapped in at the end of the comment. That sentence is byte-equal to the fence in the ruling (ruling 21, item 2).
- sha256 of the nine lines as inserted: 19400eff0aa26b463f6e854acdb882bc51ffa5d613491da8ce8c9d9dd93cc0d1, recomputed from the file.
- sha256 of the same nine lines in main's file at 3debf439, with the eighth line replaced by a placeholder, is b2a638fc1c990ff3040ba8efba00e3660da0fcfcc444883a519470a214118a3c. The inserted lines give the same hash, so they match.
- **Mismatch for the brief's comparison against 62276a63:** main at 62276a63 hashes differently apart from the eighth line (5eb39d7df0a8f60101e3c5b791c21c5140885840c6260f76a5db025c61a87485). Its seventh and eighth lines differ from 3debf439's, because PR 382 edited them. I followed the form, which names 3debf439 (§2.4 and §8 item 8), and the nine lines match that.

**5. Checks at the head.**
- The ten as-is files, hunk headers (and `index` lines) removed from both diffs: all ten EQUAL to PR 381's diff.
- T-D: after Amendment 1 items 1 and 2, T-D matches the form's text token for token. This was checked by script, ignoring whitespace and trailing commas. Rustfmt's only layout changes are the item-1 layouts and its own split of the `scratch_dir(...).join(...)` chain.
- T-SCAN by reading: the `read_parquet(` lines under engine/src are:
  - the one statement in `read_parquet_file_only` (dataset.rs, the `format!` line);
  - comment lines in dataset.rs, layout.rs, stream.rs and trace.rs;
  - lines inside the `#[cfg(test)]` modules of dataset.rs (the `filename=true` line), pool.rs and stream.rs.
- Lines holding `hive_partitioning = 0` outside comments and test modules: exactly one, in dataset.rs. This matches the prediction.
- Numstat: 12 files, 607 insertions plus 42 deletions = 649. That is under the §7 ceiling of 800.
- §8 items 2, 3, 6, 7, 10 and 11: none touched.
  - Item 2: no parquet_* statement or CONFIGURE_SQL line is in the diff. The grep hit was the KNOWN-LIMITATIONS comment text only.
  - Item 3: the only new engine item is `pub(crate) fn read_parquet_file_only`.
  - Item 6: no path under kernel, protocol, frontends, renderer, capabilities or docs, no lod.rs, no Cargo manifest or lockfile.
  - Item 7: no new string.
  - Items 10 and 11: no T-REWRITE, `identity_file_index` or main merge.
- No path under state/, governance/, site/ or docs/, and no PLAN, queue or pending path, is in the diff.
- Pre-gate classes:
  - Interface: the carried code and tests are PR 381's own text.
  - Evidence: every claim above has a listed check.
  - Messages: no new user-facing message.
  - Tests: nothing was run, so reaching their assertions is R1 to R4's question.
- Model: Sonnet 5.5, no override, no context handoff.

**Files read.**
- The form on main at 62276a63, whole, in two reads.
- PR 381's diff (dataset.rs, stream.rs and the as-is files).
- engine/tests/lod_tier_builder.rs (header, tail, attributes).
- KNOWN-LIMITATIONS.md on the branch, at 3debf439 and at 62276a63 (lines 229-241, plus the nine-line spans compared by script).
- Ruling ADV-2026-12-06-21 (its item 2 fence).
- Greps over engine/src.

My scripts and exports are in D:/wt-data/v02fix.

REPORT PATH: state/consults/2026-12-06-v0-2-open-path-hive-key-and-footer-column-fix-code-worker-report.md

No call was refused.
