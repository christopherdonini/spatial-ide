VERDICT: FAIL — the approval prompt names the columns at e05a38c66, architect: rows of 2.4 true 14 of 14, rows missing 2; module direction kept yes; digest, grant, phrase and audit unchanged yes; sights clear; clauses of items 66 and 109 true no, item 66 "Two names that differ only in those 79 characters look the same in the line."; blocking findings 1; more than the approved posture no; posture (a) changes (b) changes nothing (c) changes nothing

Reviewed: cut/publish-approval-names-the-columns @ e05a38c6645ddd4b4066a7ad1188a846265b4617.

**The FAIL is on words only.** One sentence of KNOWN-LIMITATIONS is untrue for some names. The code, its evidence and the architecture have no blocking finding. The sentence is the advisor's wording, not the human's. The exact replacement is in check 6. Once the advisor confirms it and the worker applies it, there is no re-gate by me (AUTONOMY section 31).

I ran nothing. Test results below are the worker's runs. CI is under Evidence.

## 1. Section 2.4, row by row

All 14 rows are true of the code. `compose_published_columns` maps each name through `is_hidden`, joins with a comma and a space, and does nothing else. `is_hidden` is `char::is_control` (65 characters) plus U+061C, U+200E, U+200F, U+2028 to U+202E and U+2066 to U+2069 (14), which makes 79. The set equals `REPLACED` in `shownText.ts`.

- **Rows 1 to 4** (ESC and U+009B; carriage return and backspace; line breaks; direction marks): replaced, one for one.
- **Row 5** (comma and space): unchanged. It cannot be reached from `publish-bundle`, whose `--attributes` arm splits at each comma and trims.
- **Row 6** (a sign like a comma): unchanged, and reachable there.
- **Rows 7 and 8** (imitating words; long names): unchanged. `render` still prints the warning, the phrase and the answer mark last, and `check` compares with `confirmation_phrase` alone.
- **Rows 9 to 14** (look-alikes, characters that draw nothing, combining marks, right-to-left letters, other spaces, U+FFFD itself): unchanged, as the table says.

**What a hostile name can still do in the prompt:** mislead the eye in the ways of rows 6 to 14. It cannot add a line break, send a control sequence to a terminal that reads UTF-8, or change the phrase, the grant or the columns written. The columns line is the only text in the prompt that comes from inside the file. The source name comes from `--name`, the destination from `--out`, and the rest are hashes and constants or the environment's user name.

**In the app's line:** the same, for one name at most, as a React text node.

**Two rows the table lacks.** Neither blocks. Both come from general knowledge of terminals; neither was run.
- **A name that is a web address.** Some terminals make such text a link that can be opened. It holds no comma, so `publish-bundle` can carry it.
- **A terminal that does not read UTF-8.** Some ordinary letters hold a byte from 0x80 to 0x9F in UTF-8, and such a terminal can take that byte for a control. Row 1's "the rest is plain letters" therefore assumes UTF-8. The prompt's own rule line already has such bytes.

Both are limited by F6: the operator gave the name in the command.

## 2. ADR-006 class 3 and ADR-017

- **The columns are stated truly.** `execute` builds the prompt after `preflight` has admitted every name exactly, in the declared order. `publish_prepared` then runs on the same borrowed request. B1 compares the line with the written manifest's schema.
- **Nothing in the prompt is untrue.** "id" is the bundle's own name for the identity, also where the file calls it otherwise.
- **ADR-017's plain-outcome condition** (Exposure review, condition 1) is for the approval in the app. `publish-bundle` stays developer and test tooling, so the piece goes past what that condition asks there.
- **`--approve`:** no prompt and no columns. The form's section 1 says so, C2 pins it, and `PreNamedApproval::respond` ignores the prompt. Item 66 speaks of the approval prompt and does not say that every run shows it. I found no text that promises the columns to a person who uses the flag, so nothing more is owed.

## 3. Module direction

Kept.
- The composer is in `kernel/src/permission/approval.rs`. The shell imports it, and its own copy is gone.
- Nothing of the shell is imported by the kernel; the shell is named only in a comment.
- `compose_published_columns` is the only new public function, beside the declared field `published_columns`. It has two product callers: `boundary::execute` and the shell's `compose_summary`. `is_hidden` is private.
- `ApprovalPrompt` derives `Clone` and `Debug` only. Outside the kernel only `ShellPickerApproval` receives it, and it ignores it. It reaches no page and no wire.
- **The seam** is written against the real interface, and is proven from real files by B1, B2, C1 (the real binary) and S1.

## 4. Digest, grant, phrase, audit records

- **Unchanged by symbol:** `digest_summary` (five fields, same order), `approval::check`, `confirmation_phrase`, `PublishGrant` and `GrantSet::find`, `IntentRecord`, `OutcomeRecord`. In `boundary.rs` the diff is one added line.
- **When the digest's value moves:** only when the style's match column holds one of the 79 characters.
- **Comparison across versions:** none found. The one comparison is in `export_with_progress`, against a summary recomposed in the same running app from the digest the page returns. I found no place that stores it.
- **Two names that now read alike cannot pass for each other.** The style hash is also in the digest, and the style names the column. ADR-024's appended condition, that an export differing from what was shown is refused, still holds.

## 5. Section 8's sights

1. **Clear.** Both sentences equal the removed shell text in the diff; no new word.
2. **Clear.** One composer; the shell's copy is deleted.
3. **Clear.** See check 3.
4. **Clear.** The field is filled from `req.attributes`.
5. **Clear.** The line stands above the warning (K3).
6. **Clear.** No cut, sort or quote; commas stay.
7. **Clear.** Exactly 79; K2 goes over every character.
8. **Clear.** See check 4; no command or capability file is in the diff.
9. **Clear.** B1, B2 and S1 write real files. K3 sets the name by hand, as section 4 allows.
10. **Clear.** No such path in the diff.
11. **Clear.** The words are those of ADV-2026-12-27-40 items 1, 2, 3 and 5. The comment says the four things of item 4.
12. **Clear, with a limit.** Eight mutations are recorded in the tests, each with its commit, and the worker reports a run for each. I did not open the run logs, which are outside the places I was given. By numstat the diff is 337 of 452 lines, and no file is over its ceiling.

## 6. The limitations' words

**Item 66, clause by clause**
- Title, "except for 79 characters that it replaces": true.
- "writes each name with no quotes": true.
- "It writes a name as it is, except that 79 characters are each written as the replacement character U+FFFD", with its three groups: true.
- **"Two names that differ only in those 79 characters look the same in the line.": untrue as it stands** (below).
- "The approval prompt of the command-line tool `publish-bundle` shows the same line": true.
- "there it can name up to 32 columns": true. `MAX_PROJECTED_ATTRIBUTES` and the reader's `MAX_ATTRIBUTE_COLUMNS` are both 32.
- "A name can still mislead in other ways", with its list: each way is true. The list is shorter than section 2.4 and does not claim to be whole.
- "The tool's bundle carries the columns that were asked for, however the line reads.": true.
- The unchanged clauses on the app's one column: true.
- The dated comment: true.

**Item 109:** "That line writes a column's name as item 66 says, and the name it writes is the shown one.": true.

**My reading of the clause.** The worker is right. `ab` and `a`, U+0001, `b` differ only by one of the 79 characters, yet the line shows `ab` for one and `a`, U+FFFD, `b` for the other. The sentence holds only where both names have one of the 79 at the same places. The case needs no timing, dev switch or special build, so it does not fall under the exceptions.

OLD
```
Two names that differ only in those 79 characters look the same in the line.
```
NEW
```
Two names that are the same except that they hold different ones of those 79 characters in the same places look the same in the line.
```
**NEW against the code:**
- "different ones of those 79 characters in the same places": `name.replace(is_hidden, …)` writes one U+FFFD for each, whichever it was.
- "the same except": every other character is copied unchanged.
- "look the same": the two composed strings are then equal.

The change stays in a line the piece already changes, so the file's count stays 8 of 8. The form's section 2.4 ("Cost") and ADV-2026-12-27-35 item 3 have the same loose sentence. Both are records and stay. The human accepted a wider cost than the true one, so this does not reopen the approval.

## 7. Another ADR or document that says otherwise

None. In HEAD I searched `docs/`, `kernel/`, `protocol/`, `engine/`, `renderer/`, `frontends/`, the root README, KNOWN-LIMITATIONS and the top level of `governance/`. The terms were the composer's name, "Columns published", "columns line", "published columns", "approval prompt", `ApprovalPrompt`, "as it is, with no quotes" and "item 66".
- ADR-024 (Proposed) describes the app's line in its note of 2026-11-13, and that stays true.
- `kernel/PERMISSION-BOUNDARY.md` lists no prompt fields.
- The walkthrough names the composer without placing it in a file.
- ADR-019, ADR-020 and ADR-028 were searched for approval, prompt and attribute, and say nothing of the bundle's columns.

## 8. What a later piece must respect

The node on refusals cannot call `compose_published_columns`, which returns the whole sentence; it should make the per-name replacement (`is_hidden` and its `replace`) callable from the kernel and apply it where the kernel or the tool prints, because the refusal text is made in the engine and the engine cannot depend on the kernel.

## 9. The human's three rules

- **An operation says which records it will use:** untouched. No button or operation is added, the line speaks of columns, and the row-scope sentence stays.
- **Scrolling never changes a closed control:** untouched. Nothing here reads a scroll.
- **Opening a tool never moves the map:** untouched. No tool is opened and no map code is in the diff.

## 10. Posture

Posture (a): changes. The text a person reads before approving a publish at the command line now includes the file's own column names, which are untrusted, with 79 characters replaced; who may publish, what must be typed and what is recorded stay as they were, and no rule of docs/09 is altered.

Posture (b): changes nothing. No ticket, token, origin or port code is in the diff, so the data plane admits a consumer as before.

Posture (c): changes nothing. No command and no file in `capabilities/` is added or altered; the page gets the same string field as before.

**I do not find more than ADV-2026-12-27-35 item 4 says.** The two rows missing from section 2.4 are further ways an untrusted name can act on a reader or a terminal. They change neither who may publish, nor what is typed, nor what is logged. By my finding the piece does not go back to the human.

## Findings

1. **Correctness, words only. Blocks until applied.** KNOWN-LIMITATIONS item 66, the sentence in check 6. An untrue statement of a limit is Correctness under the gate's rule.
2. **Architecture, does not block.** Section 2.4 lacks the two rows of check 1. No code is asked for.

**Evidence: no finding.** C1 and S1 are reported red before the change, and all eight mutations red as named, in the worker's runs. In CI's file at this commit, read again at my end and still stamped 2026-12-31T00:12:23Z:
- **Success:** the cfg boundary, the sign-off check, the profile-path check, the format check, ported-notices.
- **Still running:** the Windows and Ubuntu workspace tests, the shell's typecheck, build, vitest and cargo test, the plan checks, the Tauri build.
- **Queued:** the macOS workspace tests.

I rest on no CI test row. The merge needs them to end green. The tester's `publish.mjs` and `colour.mjs` are also still owed.

**Documentation: no finding.**

## For the advisor, in one place

1. Item 66: confirm the OLD and NEW of check 6, or give other words.
2. Whether the two missing rows (a web address as a name; a terminal that does not read UTF-8) go into the form's closing amendment as a reference to this report, or are left. I would leave item 66 without them, since its list does not claim to be whole.

## Files read

- **Whole:** the form; the four directives and the filed text of ADV-2026-12-27-35; the diff; numstat, the worker's report and CI's file; `approval.rs`, `boundary.rs`, `publish-bundle.rs`, `shownText.ts`, `kernel/PERMISSION-BOUNDARY.md`; docs/01, docs/02, docs/09; ADR-006, ADR-024.
- **In part:** the shell's `publish.rs` (its first 600 lines and `style_attributes`), `kernel/src/publish/mod.rs`, `engine/src/attributes.rs`, `PublishPanel.tsx`, `ceilings.json`, ADR-017 (its notes from 2026-08-07 on).
- **By search or in the diff only:** `permission/mod.rs`, the two kernel test files, the two e2e files, `kernel/README.md`, KNOWN-LIMITATIONS, the walkthrough, ADR-019, ADR-020, ADR-028, the shell's `commands.rs`, PLAN.yaml.

REPORT PATH: state/consults/gates/2026-12-30-publish-approval-kernel-parity-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
