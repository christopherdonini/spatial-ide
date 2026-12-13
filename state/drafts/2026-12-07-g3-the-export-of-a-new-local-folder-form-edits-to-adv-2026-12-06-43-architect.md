# G3, the export of a new local folder: the architect's Old/New edits writing ADV-2026-12-06-43 items 1 to 4 into the revised form (a drafting report, not a gate)

*Filed by the custodian through a script from the architect's hand-back as it reached this session, saved by the Write tool with the harness indent removed (16611 bytes, sha256 9d339fc2913f42c86937762cbff7ffee38b03ffaa79da0e4560b6d95f7cf15aa), received before 2026-12-07T01:49:14Z (date -u, the hold note). Nothing else is changed. The edits are not applied: the form stays as filed until the advisor answers the report's questions 1, 3, 4 and 5. Its question 2 is answered by script at this filing: `git diff a9660b48 33f40461ab2f2fbb7b0614a75052d8f448f739e1 -- frontends/shell/src-tauri/src/publish.rs` is empty.*

---

main @ 8a73a1a5 (the short id from the session's git status; I ran no git command, so the custodian confirms the full id with rev-parse). This is a drafting report, not a gate, so it has no verdict.
REPORT PATH: state/drafts/2026-12-07-g3-the-export-of-a-new-local-folder-form-edits-to-adv-2026-12-06-43-architect.md

Form: `C:\dev\spatial-ide\state\drafts\2026-12-06-g3-the-export-of-a-new-local-folder-full-form-architect-draft-revised-to-adv-2026-12-06-41.md` (called "the form" below).
Ruling: `C:\dev\spatial-ide\state\directives\2026-12-06-advisor-ruling-adv-2026-12-06-43-g3s-three-open-points-and-three-strings-ruled-the-shell-halfs-invalidator-4-confirmed-and-pr-370s-comment-line-taken.md` (called "ADV-43" below).
Fence: `C:\dev\spatial-ide\state\directives\2026-12-06-advisor-ruling-adv-2026-12-06-41-g3-the-fourteen-open-points-of-the-export-flows-form-draft-and-adr-024s-appended-note.md`, item 1.
Today's S-11 sentence: ADV-43 item 4 names it, so I read `C:\dev\spatial-ide\frontends\shell\src-tauri\src\publish.rs`, `fn compose_outcome_summary`, in main's working tree. The session's git status lists that file as unmodified.

How I checked each count: I ran the Grep tool on the form with each Old as an escaped regex, anchored `^…$` where the Old is a whole line. Every count below is 1. Count mode counts lines that match, and none of these strings can occur twice on one line. I also checked by Grep that the ruling's apostrophes are ASCII, and that the form contains no curly quotes. The form's primes (′) are copied from the form.

## 1. Edits (apply in this order; none overlap; no New makes a later Old occur again)

**Edit 1** (line 3, the custodian's filing note; count 1)
Old:
```text
The advisor rules the strings and open points 1 to 3 before the form is committed.*
```
New:
```text
The advisor ruled the strings and open points 1 to 3 in ADV-2026-12-06-43, items 1 to 4, and the text below carries those rulings by the architect's edits of 2026-12-07.*
```

**Edit 2** (line 9; count 1; the short id written in full, since the range in the same line establishes it)
Old:
```text
the commit that files ADV-2026-12-06-39 to -42.
```
New:
```text
the commit that files ADV-2026-12-06-39 to ADV-2026-12-06-42.
```

**Edit 3** (Header, Authority; count 1)
Old:
```text
  - Grade S2. Not in v0.2.
```
New:
```text
  - The advisor's ruling on this form's later open points 1 to 3 and its strings is ADV-2026-12-06-43, items 1 to 4, filed at `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-43-g3s-three-open-points-and-three-strings-ruled-the-shell-halfs-invalidator-4-confirmed-and-pr-370s-comment-line-taken.md`.
  - Grade S2. Not in v0.2.
```

**Edit 4** (Header, Grounds; count 1; a wrong id. Line 3 of the form establishes ADV-2026-11-18-02.)
Old:
```text
Security (ADV-2018-11-18-02 item 2 as briefed; the custodian checks the id against the RULED block).
```
New:
```text
Security (ADV-2026-11-18-02 item 2; the year corrected at the commit of the form from the brief's ADV-2018-11-18-02, ADV-2026-12-06-41 item 13).
```

**Edit 5** (Header, Committed before any code; count 1)
Old:
```text
The order is: the advisor rules the strings; then the form is committed; then both form gates run.
```
New:
```text
The order is: the advisor has ruled the strings and open points 1 to 3 (ADV-2026-12-06-43 items 1 to 4); then the form is committed with those words; then both form gates run.
```

**Edit 6** (§0 disclosure 2, last bullet; count 1)
Old:
```text
   - One consequence outside those two questions is the reader's words for that record. That is open point 1.
```
New:
```text
   - One consequence outside those two questions is the reader's words for that record. The reader gets its own words for it, S-17, pinned by test K5 (K-c; ADV-2026-12-06-43 item 1); that changes the reader alone.
```

**Edit 7** (§1 Strings; count 1)
Old:
```text
placeholder (S-1 to S-16) until the human's sitting. The advisor rules the words proposed in the list after this form before the form is committed (ADV-2026-12-06-41 item 12).
```
New:
```text
placeholder (S-1 to S-17) until the human's sitting. The advisor ruled the words of the list after this form in ADV-2026-12-06-43 item 4, as ADV-2026-12-06-41 item 12 required.
```

**Edit 8** (§1 ADRs, the ADR-024 bullet; count 1. The two quoted spans are byte-copied from ADV-43 item 3, lines 25 and 28.)
Old:
```text
This form does not copy them; the custodian copies them by script.
```
New:
```text
This form does not copy them; the custodian copies them by script, with the one replacement ADV-2026-12-06-43 item 3 rules, byte-copied from that item: "the host's check shows that" becomes `the boundary's check shows that`. Nothing else of the fence changes.
```

**Edit 9** (§2 K-c; count 1)
Old:
```text
Its words are placeholder S-13. A second reader arm is open point 1.
```
New:
```text
Its words are placeholder S-13. A second reader arm gives a refused approval on a `"shell-picker"` record (`error_kind` `"ApprovalRefused"`) its own reason words, placeholder S-17, in place of `fn plain_reason`'s `"ApprovalRefused"` words, which every other route keeps. Test K5 pins it. It changes the reader alone: no record field and no check (ADV-2026-12-06-43 item 1).
```

**Edit 10** (§2, the item table, row 4; count 1)
Old:
```text
| K1, K2, R5, R10; e2e APPROVED′, CHANGED′ |
```
New:
```text
| K1, K2, K5, R5, R10; e2e APPROVED′, CHANGED′ |
```

**Edit 11** (§2, the item table, row 10; count 1)
Old:
```text
words from ADV-2026-12-06-41 item 1, copied by the custodian's script |
```
New:
```text
words from ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3, copied by the custodian's script |
```

**Edit 12** (§4, after row K4; count 1, anchored at the end of the line). This adds a test, which item 1 requires ("with test K5"). The `"shell-dialog"` half of the assertion pins "which every other route keeps", so a mutation that rewords `plain_reason` for every route also fails K5.
Old:
```text
| hash the style document with a different serialization in the pinless path |
```
New:
```text
| hash the style document with a different serialization in the pinless path |
| K5 | `kernel/src/permission/audit/reader.rs` · `a_refused_picker_approval_reads_in_its_own_words` (a refused pair with `ApprovalRefused` and `"shell-picker"` renders S-17; the same pair with `"shell-dialog"` renders `fn plain_reason`'s words as today) | the pair renders `fn plain_reason`'s `"ApprovalRefused"` words | delete the new arm |
```

**Edit 13** (§5 D-5; count 1)
Old:
```text
The page shows that refusal, not S-8. See open point 2.
```
New:
```text
The page shows that refusal, not S-8. ADV-2026-12-06-43 item 2 confirms this gap as D-5, and reads the heading of ADV-2026-12-06-41 item 6 as the refusal on the digest (paraphrase).
```

**Edit 14** (§8 item 14; count 1). This changes a block-on-sight item, which item 3 requires: the fence that the note is compared with is now the fence with the replacement.
Old:
```text
14. The ADR-024 note differing from the fence of ADV-2026-12-06-41 item 1, or any change above its heading.
```
New:
```text
14. The ADR-024 note differing from the fence of ADV-2026-12-06-41 item 1 with the one replacement of ADV-2026-12-06-43 item 3, or any change above its heading.
```

**Edit 15** (the strings heading and the start of their intro; count 1 for each line)
Old:
```text
## Strings for the advisor

These are the architect's proposals for the advisor, not the human's words and not in force.
```
New:
```text
## Strings, as the advisor ruled them

These are the architect's proposals as the advisor ruled them in ADV-2026-12-06-43 item 4: each stands as proposed but S-8, S-11 and S-17, which carry the ruling's words; S-1 holds the clauses of the human's item 2 and no other, by the advisor's comparison; and S-5, S-14 and S-16 go. They are not the human's words and not in force.
```

**Edit 16** (S-8; count 1. "No folder was written." is from ADV-43 line 34; the rest of the line is the form's own text.)
Old:
```text
- **S-8** (changed summary): Not exported: what would be exported changed after it was shown. Nothing was written. Check the summary above, then choose Export interactive map… again.
```
New:
```text
- **S-8** (changed summary; ADV-2026-12-06-43 item 4): Not exported: what would be exported changed after it was shown. No folder was written. Check the summary above, then choose Export interactive map… again.
```

**Edit 17** (S-11; count 1). Sources: "named in the Save picker" is from ADV-43 line 35. The destination clause in backticks is from `publish.rs:352`. The rest is the sentence as `compose_outcome_summary` renders it: the string literal's `\` line continuation joins "the" and "selected".
Old:
```text
- **S-11** (outcome sentence without a destination): This will create a new folder, named in the Save picker, containing the selected rows as one or more data partitions, the interactive viewer page, and a manifest.
```
New:
```text
- **S-11** (outcome sentence without a destination; ADV-2026-12-06-43 item 4): today's sentence, byte for byte as `compose_outcome_summary` in `frontends/shell/src-tauri/src/publish.rs` renders it, but for its clause on the destination, `named \"{basename}\" at {parent_display}`, which becomes "named in the Save picker": This will create a folder named in the Save picker, containing the selected rows as one or more data partitions, the interactive viewer page, and a manifest.
```

**Edit 18** (S-17; count 1. The words are byte-copied from ADV-43 line 18, the fence of item 1.)
Old:
```text
- **S-17** (only if open point 1 is ruled yes; the CLI reader's refused reason for a `"shell-picker"` record with `ApprovalRefused`): the export no longer matched what was shown when the Save picker was accepted
```
New:
```text
- **S-17** (the CLI reader's refused reason for a `"shell-picker"` record with `ApprovalRefused`; the fence of ADV-2026-12-06-43 item 1, by item 4; its second half covers test R6's case, a destination other than the picked one): the approval from the app's Save picker did not hold for this export (it no longer matched what was shown, or its destination was not the one picked)
```

**Edit 19** (the Open points section, lines 498 to 502 of the form; the heading's count is 1, and each of the three item lines' counts is 1. Old has no trailing newline.)
Old:
```text
## Open points

1. **Item 6's record, as read by the CLI reader.** The two questions item 6 asks are both answered no (§0, disclosure 2): no new field value, and no change to the kernel's check. A third consequence arises in the reader. In `kernel/src/permission/audit/reader.rs`, `fn render_pair`'s `"refused"` arm shows no route, and `fn plain_reason`'s `"ApprovalRefused"` arm reads (verbatim, `kernel/src/permission/audit/reader.rs`, `fn plain_reason`): "the confirmation did not match the destination (wrong phrase, or none given)". So `--audit-show` would describe a picker refusal for a changed summary as a phrase mismatch, when no phrase is asked. Proposed: K-c also gives the `"refused"` arm, for a `"shell-picker"` record with `ApprovalRefused`, its own words (S-17), pinned by a new test K5 (mutation: delete the arm). This changes the reader only; no record field and no check. The other choice is to leave the reader unchanged and declare the gap. The choice is the advisor's, and may go to the human, as item 6 provides.
2. **A changed export that a preflight refuses** (D-5). If the export's inputs changed so that `preflight_pinless` or `preflight` refuses, the attempt never reaches the boundary's intent record, so it leaves no record, as every preflight refusal does today. Proposed: declare it as D-5, reading item 6's "as any other" to cover it. Confirm, since item 6's heading says the refusal leaves an audit record.
3. **The note's words "the host's check"** (item 1's fence, its third paragraph). In the code, the comparison is the kernel's `approval::check`, made on the answer that the host's `ShellPickerApproval` gives from the picked destination. The gates must check this clause against the code. Proposed: the advisor confirms the words as they stand, or replaces "the host's check" with "the boundary's check" before the custodian copies the fence. The words are the advisor's.
```
New:
```text
## Open points

None. Open points 1 to 3 of this revision are ruled by ADV-2026-12-06-43:
1. **The CLI reader's words for item 6's record:** yes, and not a matter for the human (item 1). K-c gives the record its own words, S-17, pinned by K5.
2. **A changed export that a preflight refuses:** confirmed as D-5 (item 2).
3. **The note's words "the host's check":** changed in the one place item 3 names (§1, the ADR-024 bullet).
```

Budget: unchanged. Item 1 adds one reader arm (an estimated 5 to 15 product lines in `reader.rs`, a file the piece already touches) and test K5 (an estimated 20 to 40 test lines). Both fit the §7 ceilings, and no file is added. No other test, mutation, prediction or invalidator changes: §5's "every row in §3 and §4 goes red first" already covers K5.

## 2. Clause check (ADV-43)

**Item 1**
- "Open point 1: yes." Edits 19 and 9.
- The reader gets its own words for a refused approval on a `"shell-picker"` record. Edits 9, 6 and 18.
- "with test K5". Edits 12, 9, 10 and 6.
- It changes the reader alone. Edits 9 and 6.
- Without it, the reader would say that a phrase was wrong where none is asked. This is the ruling's reason; the form does not restate it. K5's red-first column carries the effect (Edit 12).
- Not a matter for the human. Edit 19.
- The words, S-17, are the fence. Edit 18.
- The second half of the parenthesis is there for R6's case. Edit 18.

**Item 2**
- "confirmed". Edits 19 and 13.
- A preflight refusal leaves no record, as today. Already in the form at §5 D-5.
- It is declared as D-5. Already in the form at §5 D-5; cited by Edit 13.
- The heading of ADV-2026-12-06-41 item 6 meant the refusal on the digest. Edit 13 (marked paraphrase).

**Item 3**
- In the fence, "the host's check shows that" becomes `the boundary's check shows that`. Edit 8.
- The script copies the fence with this one replacement, and nothing else of it changes. Edits 8 and 11.
- At the merge check, the advisor compares the note with the fence so replaced. This is the advisor's own act; the gate side is in Edit 14.

**Item 4**
- Each string is a marked placeholder until the sitting. Already in the form at §1 Strings and in the strings intro. The range is widened to S-17 by Edit 7.
- The words stand as proposed but for three. Edit 15.
- S-8: "Nothing was written." becomes "No folder was written.", and the rest stands. Edit 16.
- S-11 keeps today's sentence byte for byte, with only the destination clause changed, and the architect's other words are not taken. Edit 17. "new" and the comma after "folder" are dropped, because today's sentence does not have them.
- S-17 is item 1's fence. Edit 18.
- S-1 holds the clauses of item 2 and no other. Already in the form at the S-1 line; cited by Edit 15.
- S-5, S-14 and S-16 go. Already in the form at "Strings that go"; cited by Edit 15.

## 3. Open questions for the advisor (one line each)

1. S-11: I took the clause on the destination to be the whole of `named \"{basename}\" at {parent_display}`. Is that the clause the ruling means?
2. S-11 was read from main's working tree at 8a73a1a5, not at the form's read basis a9660b48. The custodian should confirm that `git diff a9660b48 8a73a1a5 -- frontends/shell/src-tauri/src/publish.rs` is empty.
3. Edit 1 changes the custodian's filing note, which also says the text below it is the architect's message byte for byte. That stops being true once these edits are applied. Does the custodian reword line 3 at the commit, or drop the note?
4. Edit 8 reproduces two spans because the brief asks for them byte for byte. Round 12 clause (b) prefers a reference with no reproduced text. Keep the reproduction, or reduce it to "the one replacement of ADV-2026-12-06-43 item 3"?
5. The "Changes from the filed draft" list (for example "K-c: points to open point 1") stays as the record of the earlier revision, and no list of changes is added for ADV-43. This report is that list. Agreed, under the record cap?

## 4. Size

- **Before:** 524 lines (449 of them non-empty, by Grep count). I could not measure the bytes: I have no tool that counts them (no Bash). My estimate is about 46 KB.
- **After (estimate):** 527 lines (Edits 3, 12 and 19 add one line each), about 48 KB.

No call was refused.
