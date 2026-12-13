*The architect's build gate for the PLAN node `audit-show-invalid-utf8-whole-refusal`, attempt 1, at the branch head `9c89ae51950f13277a2422e4d1b96cd06ec3bdbc` (PR 390, a draft; node:audit-show-invalid-utf8-whole-refusal@build-gate-architect), its dispatch noted at 2026-12-04T23:59:56Z (the hold note), with the records read at main `718c19d2acde25cfad4777fc73e4bc776610fbb5`. Filed by the custodian from the agent's final message, received before 2026-12-05T00:05:39Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-04T23:59:47.936Z to 2026-12-05T00:04:45.417Z, 54 on claude-opus-5-5.*

---

VERDICT: PASS WITH NOTES — cut/audit-show-invalid-utf8-whole-refusal @ 9c89ae51950f13277a2422e4d1b96cd06ec3bdbc: the code matches the form's §2 line for line. The new words match the ruling byte for byte. The reader stays read-only, and a valid log reads as it does today. Posture (a), (b) and (c) all change nothing. Three Documentation findings must be fixed before the merge; none is Correctness or Evidence.

Head read: D:/wt/read-1205a at 9c89ae51950f13277a2422e4d1b96cd06ec3bdbc. Base and records read: D:/wt/read-1205b at 718c19d2acde25cfad4777fc73e4bc776610fbb5. I ran nothing and had no git.

**Check 1, the class.** The Header says the piece takes the full form and both gates. It grounds that in ADV-2026-11-16-06 item 2 (a) (security, permissions among it) and in AUTONOMY §21a (the change touches a property under test). This agrees with the ruling's preamble and its item 6. Item 6 holds the class; item 5, which the brief names, is the scope, and the scope agrees with §2 item 8. The title's S3 agrees with item 1. No five-line form exists.

**Check 2, §0 against the base.**
- F1: holds. The base `audit_show_lines` has a single `read_to_string` call and the three match arms as described. Each fenced literal is byte-equal to its base source line (the list indent of two spaces is the fence's own).
  - Defect D1: F1's lead-in counts "three" literals, but four follow (header, empty log, missing file, refusal).
- F2: holds (`resolve_log_path` in log.rs; `main` and `audit_show` in the binary).
- F3 to F5: hold. The loop, the blank skip, the six CORRUPT literals and the two orphan literals are as quoted.
- F6: holds. There are five tests.
- F7: holds at the base. There are 11 test call sites and the re-export in mod.rs. No other `*.rs` caller exists at the head either.
- F8: holds. `AuditLog::append` writes the line's bytes, then `b"\n"`, flushes and syncs.
- F9: holds.
- F11: holds (toolchain "1.100.0" and the three matrix job names in product-ci-rust.yml).
- F10 (KNOWN-LIMITATIONS): not read by me.

**Check 3, the ruling's items 2 to 8.**
- Item 2: holds at the base. P0 reproduced it: T1 and T2 failed at their `expect` with "stream did not contain valid UTF-8" (worker's run a-01).
- Item 3:
  - The new arm in `render_audit_log` runs `from_utf8` before `trim`, before parsing and before `pending` or `order` is touched. On failure it pushes a line that holds only `line_no`, then `continue`s. No replacement path exists.
  - A valid line goes on as the same `&str`, through code unchanged from the base.
  - The partner rule is the existing one; T5 shows it.
  - The `NotFound` arm, the other-error arm and the empty-log line are unchanged.
- Item 4: byte-equal. A regex with the dash as `\x{2014}` matched the reader's new arm literal ("line {line_no}: CORRUPT — not valid UTF-8; reported, not skipped") and the ruling's fenced line (with its three leading spaces). Both are 64 characters, 66 bytes.
- Item 5: holds. Only the two files changed. Numstat 131+3 and 121+19 agrees with my net line counts (+128 and +102), and the 19 reader deletions are exactly the items §2 lists. The writer, record, normalize, clock, mod.rs, boundary.rs and the path resolution are untouched.
- Item 6: holds (both gates).
- Item 7: holds. The three declared tests exist. M1 restores the string read and was observed to fail T1 and T2 with the refusal. Runs were in a shared hold, inside their bounds. The reviewer's repeat and the GitHub jobs are outside my read.
- Item 8: see check 9.

**Check 4, §1 and the seam.**
- May-claims 1 to 3 rest on T1, T2 and T5 at the head plus M1 and M2 as observed.
- May-claim 4 rests on H1: `split_lines` is std's `str::lines` algorithm applied to bytes. `\n` and `\r` are ASCII bytes and never occur inside a multi-byte character, so a damaged line cannot swallow a line break. T3 (run at P0 and at the head) and T4 support it.
- May-claim 5 holds by code read.
- The seam: `pub fn render_audit_log(&[u8])` has one product caller, `audit_show_lines`, which passes `&bytes`. `split_lines` is private. No new `pub` item, option, callback or hook was added.
- T1 to T3 write real files and go through `audit_show_lines`. They use the writer's `\n`-terminated JSON record shape (subsets of record.rs's keys, as the existing tests do). T3 adds CRLF, a hand-edit shape. The seam is written to the reader's actual interface.

**Check 5, ADR-017's Exposure review, condition 2.** A valid log's output is unchanged, line for line and number for number:
- Every valid line reaches the same code, under the same `enumerate` number, as before.
- T3 covers CRLF endings, a blank CRLF line, é, an unparseable line and a final bare `\r`. It passed at the base, where it was written as the base's output, and at the head.
- M4 shows T3 catches a `\r` split.
- A log with one bad byte, which before showed no record at all, is now legible except for that line. This strengthens condition 2.

**Check 6, ADR-006.** The reader gets bytes from `std::fs::read`, which opens for read only. Nothing in the diff writes, repairs, rotates or reorders the log. `--audit-show` remains a read, not a class-2 or class-3 operation.

**Check 7, operator-visible text.**
- The one new line states only the reader's own fact about a line it read and its own action ("reported, not skipped"). It states no other module's consequence.
- For a valid log the output is unchanged (check 5).
- Missing file: arm unchanged; `a_missing_log_is_reported_not_errored` passes.
- Empty log: an empty slice yields no line, so the empty line is still added; `an_empty_log_says_so` passes.
- Another read failure: arm text unchanged.
- The only operator-visible change in behaviour is the intended one. A log containing invalid UTF-8 now exits successfully with records, where before it was refused on stderr.

**Check 8, §8 item by item.**
1. Met. Words byte-equal (check 3). The arm prints no byte of the line.
2. Met. A search of both head files for lossy/unchecked/replacement/`unsafe` finds only T5's mutation comment. No code path renders an invalid line.
3. Met. The six CORRUPT lines, the orphan lines, `render_pair`, the `plain_*` functions, `Intent` and `Outcome` are unchanged. The deletions are fully accounted for by §2.
4. Met. `split_lines` matches §2 item 5 byte for byte. The number is taken before any check or skip.
5. Met. Two files only. `main`, `audit_show`, the path lines and the three untouched arms are unedited (base and head compared).
6. Met. No new `pub` item, no `cfg(test)` in product code, and no second caller.
7. Met. The 10 old reader tests and 5 old binary tests are byte-equal apart from `.as_bytes()` at the 11 sites. `fixture()` is unchanged.
8. Met. No sleeps or threads. The new workspace names are unique, the destinations carry no drive letter, and there is no `cfg` for a platform and no platform ignore.
9. Met.
   - Each mutation comment names commit 1e68d342…, and each comment's stated failure matches the worker's observed failure: the line numbers at C2 reconcile with the head (T1 852 and T2 883 against 857 and 893 less 5 and 10; T5 633 = 646 − 9 − 4 for M2's shorter statement; T4 613; T3 925).
   - No record calls a `verify-mutation` run an observation.
10. Met. 274 changed lines against the 330 ceiling, over 2 files. §7 is unedited.
11. Met, by the worker's record: hold lines for runs a-01 to a-07, the target on D:, build 8m41s, test runs in seconds.
12. Met. The diff adds no record. The mutation-comment commit ids are code comments, as the form prescribes.
13. Open until the merge. A merge commit keeps 1e68d342 reachable; a squash would orphan the four mutation comments' commit.

**Check 9, the posture.**
Posture (a): changes nothing. Nothing in docs/09's scope moves:
  - what is logged, when and where;
  - the writer's credential and path scan (`AuditLog::classify` and `append`);
  - retention and the rotation ceilings.

  The reader opens the file for read only and prints no byte of an invalid line. Valid lines are shown by the same rules as before.
Posture (b): changes nothing. No file under protocol/, engine/ or frontends/ changes, and no listener, token or Origin code is touched (ADR-019, ADR-020).
Posture (c): changes nothing. No Tauri command and no file under capabilities/ changes. The reader's only product caller is the CLI binary, which the page cannot call.
So the ruling's item 8 does not send the piece to the human.

**Findings**

D1. Documentation; must fix before the merge; words only. The form's §0 F1 says, verbatim: "The three literals, verbatim, byte-copied from the function, each source line whole:". Four fenced literals follow. The form is append-only, so the fix is a §10 row.
- Old (stands once, the §10 heading line): `## §10. Amendments (opens empty, append-only; classes 1 to 9; each correction round ends with a superseded index)`
- New: that same heading line, a blank line, then: `- **Amendment 1** (class 3, record correction; made after the build's results were seen). §0 F1's lead-in counts three literals; four follow (the header, the empty-log line, the missing-file line, the refusal), each byte-equal to the base by the architect's build gate at 9c89ae51.`

D2. Documentation; must fix before the merge, in the PR body only; words only. The worker's departure 1 gives the module-comment line break the reason that a splice would overflow 100 columns. It would not:
- The base line holds 98 characters (regex-confirmed).
- The spliced line "…governs the read side too. A line that is not valid UTF-8, that does not" holds 94.

The form's words stand, and the break is acceptable: §2's sentence makes wrapping comment text at 100 columns the worker's choice. If the PR body lists this departure, it should say "a line break of the worker's, under §2's wrapping sentence" and not give the overflow reason. The filed report is evidence and stays as filed.

D3. Documentation; must fix before the merge, in the PR body; words only. The worker's departure 3 rewraps the mutation paragraphs around the full 40-character hash.
- The form's words stand, with `<commit>` filled.
- The layout is acceptable by my reading of §2's sentence, which covers the tests through §2 item 7. A short id of 8 characters, the width of `<commit>`, would have kept the form's lines byte for byte.
- §4 asks that every change to the test text be listed in the PR body. The listing should call this a layout choice, not something rustfmt requires; the repository has no rustfmt config and rustfmt does not wrap comments.
- If the advisor reads §4 strictly ("only what the compiler or rustfmt requires") over §2's sentence, that is a ruling for the advisor. The remedy would be a comment-only rewrap with no effect on the code.

N1. Evidence, open; owned by the reviewer's §9 gate; blocks the merge request, not this verdict. Not read by me:
- the three Rust jobs' logs with T1 to T5 ok;
- CI's `node --test` suite;
- the governance checks.

Main's commit 718c19d2's subject records the branch's plan check red on a GitHub 503. §9 wants these green and read before the gates. A re-run must be read green before the merge request.

N2. Note: the worker's local toolchain was rustc 1.97.1; CI pins 1.100.0. T4's proof of H1 on the CI toolchain is in the CI logs (N1).

No ADR is needed. No decision is missing.

**Files read**
- D:/wt/read-1205b/governance/forms/kernel/AUDIT-SHOW-INVALID-UTF8-WHOLE-REFUSAL-PREREGISTRATION.md (whole)
- D:/wt/read-1205b/state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-41-the-audit-show-piece-goes-next-s3-full-form-both-gates-the-tile-piece-behind-it-the-log-framing-node-closes.md (whole)
- D:/wt/read-1205b/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-06-every-build-gate-says-the-security-posture-sentence-addenda-for-pieces-gated-before-pr-367-waits.md (whole)
- D:/wt/read-1205b/state/consults/2026-12-04-audit-show-invalid-utf8-whole-refusal-build-worker-report.md (whole)
- D:/wt/read-1205b/state/drafts/2026-12-04-audit-show-invalid-utf8-whole-refusal-form-architect-draft.md (search only: the wrapping sentence and §2 item 2(b))
- D:/wt/read-1205a/kernel/src/permission/audit/reader.rs (whole)
- D:/wt/read-1205b/kernel/src/permission/audit/reader.rs (the module comment through the end of `render_audit_log` and `Intent`, the call-site search, the file's end; long-line search)
- D:/wt/read-1205a/kernel/src/bin/publish-bundle.rs (module comment through `audit_show`; `audit_show_tests` whole)
- D:/wt/read-1205b/kernel/src/bin/publish-bundle.rs (`audit_show_lines`, `audit_show`; the end of `audit_show_tests`)
- D:/wt/read-1205a/kernel/src/permission/audit/mod.rs (whole)
- D:/wt/read-1205a/kernel/src/permission/audit/log.rs (module comment through `append`)
- D:/wt/read-1205b/kernel/src/permission/audit/log.rs (search: `resolve_log_path`)
- D:/wt/read-1205a (search of every `*.rs` for `render_audit_log`, `audit::reader` and `split_lines`; search for rustfmt and clippy configs, none found)
- D:/wt/read-1205b/docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md (Exposure review and its completion)
- D:/wt/read-1205b/docs/adr/ADR-006-lineage-undo-side-effects.md (search: audit)
- D:/wt/read-1205b/docs/09_Security_and_Privacy.md (whole)
- D:/wt/read-1205b/docs/adr (file names of ADR-019 and ADR-020 only; their contents not read, since the diff touches no file in their scope)
- D:/wt/read-1205b/.github/workflows/product-ci-rust.yml (search: toolchain, jobs, commands)

REPORT PATH: state/consults/gates/2026-12-04-audit-show-invalid-utf8-whole-refusal-build-gate-at-9c89ae51-architect.md

Refusals: No call was refused.
