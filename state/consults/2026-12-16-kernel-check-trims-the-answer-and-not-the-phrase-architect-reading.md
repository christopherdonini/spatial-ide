KERNEL CHECK READING AT 2fb111e6: done; PHRASE WITH EDGE SPACE never holds; OVER-APPROVAL no; DOCS/09 touches; MODULE DOC untrue; NOTES 5

Reviewed: detached checkout D:/wt/read-c3-1216 @ 2fb111e691ebf12a66e0b884e895ec35cba215c2 (main). This is a reading only. It is not a gate and it designs no fix.

**1. What the check does today**

The check is `kernel/src/permission/approval.rs` `check`. It compares `given.answer().trim()` with `prompt.confirmation_phrase`. Only the answer is trimmed. `str::trim` strips Unicode White_Space at both edges. The phrase is `kernel/src/permission/boundary.rs` `confirmation_phrase`: the resolved destination's `file_name()` through `to_string_lossy`, with no trim. A trimmed string has no white space at its edges, so for a phrase that begins or ends with white space (Unicode White_Space, a space among it) no answer can match. Every answer is refused with `PermissionError::ApprovalRefused { reason: NotMatched, expected }`. The answer never holds, and the export fails closed.

- **Typed path, interactive** (`publish-bundle` without `--approve`, `StdinApproval`):
  - The prompt is `ApprovalPrompt::render` on stderr. The phrase is printed after the closing colon, so a trailing space cannot be seen and a leading space shows only as a double space.
  - Whatever the operator types is refused. `main` prints `[publish] ` followed by the Display of `BoundaryError::Permission`, which is the NotMatched text: "Expected exactly" the phrase in backticks, edge space included. Typing that exactly is refused again.
  - Intent and outcome records are written with outcome `refused` and error_kind `ApprovalRefused`. `--audit-show` renders this through `plain_reason`'s `ApprovalRefused` words.
- **Typed path, flag** (`--approve`, `PreNamedApproval`): `nonempty` passes the raw value untrimmed (it refuses only an all-white-space value), and `check` refuses it as above. Same text, same records, route Flag.
- **Picker path** (`frontends/shell/src-tauri/src/publish.rs`, `export_with_progress`):
  - `ShellPickerApproval` answers with `boundary::confirmation_phrase(&resolved)`, or `""` when the digest changed. `check` refuses either.
  - The host maps `ApprovalRefused` with equal digests to `ExportOutcome::NameRefused`. The page (`PublishPanel.tsx`) shows `NAME_REFUSED_NOTICE` (S-23).
  - The records are the pair (`refused`, `ApprovalRefused`, `"shell-picker"`). The reader's `render_pair` shows S-17.
  - Nothing reaches the destination. The host test `a_picked_name_with_a_leading_space_is_refused_with_the_picker_pair` (R12) and the panel test P8 pin this.

**2. Can anything be approved that should not be? No.**

- The phrase has exactly one producer, `boundary::confirmation_phrase`, called in `boundary::execute` step 5 and in the shell host for the picker's answer. I found nothing under `protocol/` that builds or answers one. Only the kernel's tests build an `ApprovalPrompt` directly.
- The answer sources are `StdinApproval`, `PreNamedApproval`, `ShellPickerApproval` and the test-only `Scripted` in `kernel/tests/permission_boundary.rs`.
- `check` holds only when the answer equals the phrase plus edge white space. A phrase with edge white space holds for no answer. The phrase is never empty: `resolve_destination` refuses a path with no final component, and the fallback is `(unnamed)`. So the withheld `""` never holds, even against an all-white-space name.
- The asymmetry fails closed. Its cost is a refusal, never an approval.
- An approval binds only this execution's destination. The grant is checked against the resolved destination before and after the approval (steps 4 and 6), so the tolerance on the answer cannot carry an approval to another folder.

**3. docs/09: touches.**

- docs/09 §"Capability grants", last sentence: class-3 side effects always require approval (paraphrase).
- docs/09 §"Threats we design for", "Irreversible actions": reversibility is declared before approval (paraphrase).
- `check` is the one comparison that decides whether the approval docs/09 requires was given; approval.rs's module doc cites docs/09 for exactly this. Any change to it changes which answers count as that approval.
- docs/09 does not specify how the comparison works, but the matter is inside what it covers.
- The matter goes to the advisor for the human. Nothing further on a fix.

ADRs on approvals, with status as found:
- ADR-006: Accepted 2026-07-31. Class-3 side effects need explicit approval.
- ADR-017: Accepted 2026-08-06. Its progress note of 2026-08-07 records the approval as "a confirmation naming the destination, refusal the default on non-matching input and on EOF" (verbatim).
- ADR-024: Proposed, binds nothing. Its note of 2026-12-06 has the picker's accept as the app's approval, with `publish-bundle` keeping its typed phrase.

ADR-017's note also states that no ADR decides the permission model. ADR-015, named in the module doc only as an analogy, I did not open.

**4. The module doc: untrue.**

approval.rs's module doc says: "Comparison is byte-exact after trimming ASCII whitespace." (verbatim). The code trims Unicode White_Space, not ASCII only, and trims the answer only. The consequence, that a phrase with edge white space can never be approved, is not stated.

**5. Notes**

1. The tolerance is wider than documented. An answer edged with NBSP, U+3000 or U+2028 approves. It still names the destination, and no test pins it: the kernel tests use ASCII white space only.
2. Test coverage of the edge case is thin. No kernel test uses a phrase with edge white space. R12 covers a leading space at the host only. A trailing space is untested at every level, as is the typed path for either.
3. The phrase is lossy for a non-UTF-8 name (`to_string_lossy`). This does not widen an approval beyond this execution's destination, since the grant binds the path. Noted, not judged.
4. Engine text (Documentation, the same ruling as "Engine messages state engine facts"). In this case the CLI's NotMatched refusal says "Expected exactly" a phrase that no input can satisfy, so the remedy it gives is untrue for this case.
5. S-23 and S-17 say "a space". The code refuses any Unicode White_Space at the edges (a tab, an NBSP). Both are P6 placeholders, so this is noted only.

**Files read** (all under D:/wt/read-c3-1216):
- governance/PLAN.yaml: the node, by Grep plus its summary line
- the three rulings: ADV-2026-12-16-10 item 4 (points 1 to 9 read), ADV-2026-12-07-11 items 5 and 13 (by Grep), ADV-2026-12-07-14 item 6 (by Grep)
- governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md: Grep for D-6 and `confirmation_phrase`
- kernel/src/permission/approval.rs (whole)
- kernel/src/permission/boundary.rs: `BoundaryError` Display, `error_kind`, `outcome_of`, `execute`, `finish`, `confirmation_phrase`, its test
- kernel/src/permission/grant.rs: `resolve_destination`
- kernel/src/permission/error.rs: `RefusalReason`, `ApprovalRefused` Display, by Grep
- kernel/src/permission/audit/reader.rs: `plain_reason`, `render_pair`, K5, by Grep
- kernel/src/bin/publish-bundle.rs: module doc, `nonempty`, `main`, `--approve` parsing, the class-3 gate block
- frontends/shell/src-tauri/src/publish.rs: module doc, `ShellPickerApproval`, `ExportOutcome`, `export_with_progress`, test R12
- frontends/shell/src/publish/PublishPanel.tsx: S-23 and the outcome mapping, by Grep and Read
- docs/09_Security_and_Privacy.md (whole)
- docs/adr/ADR-006 (Grep), docs/adr/ADR-017 (Grep and its 2026-08-07 progress note), docs/adr/ADR-024 (Grep)
- kernel/PERMISSION-BOUNDARY.md: Grep for trim and white space, no match
- Grep hits only, no file opened: protocol/ for approval, and the kernel tests' `PreNamedApproval` uses

Departures from the brief: none.

Refused calls: none.

REPORT PATH: state/consults/2026-12-16-kernel-check-trims-the-answer-and-not-the-phrase-architect-reading.md
