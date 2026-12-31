VERDICT: FAIL — the form of the kernel's column line in the approval prompt, form gate, reviewer: a name can still change what is seen yes, 9 ways, 5 of them not in 2.4; facts untrue 0 of 9; tests buildable 7 of 7; mutations red as named 7 of 7; blocking findings 5; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read at main @ c7eee07f33034eddf8af5ab70126d07bb0edffc3, by reading and script; no test was run. The design holds. All five blockers are words of the form. B1, B2, B4 and B5 have exact words below and need no second gate. B3 goes to the advisor.

## 1. Section 2.4
After 2.2 a name can still act in nine ways.

**In the table**
1. Comma and space: right, and not reachable from `publish-bundle`.
2. Words that imitate a row: **wrong** (B1).
3. A long name or many spaces: right but incomplete. U+00A0 and U+3000 also pad, and the app does not fold them.
4. Look-alike letters: right. A look-alike comma (U+201A, U+FF0C) is missing; it reads as two columns and does pass `publish-bundle`.

**Not in the table (B2)**

5. Characters that draw nothing: U+200B to U+200D, U+2060, U+FEFF, U+00AD, tags U+E0000 to U+E007F, variation selectors, U+3164.
   - `zone` and `zone` plus U+200B look the same.
   - A name made only of U+200B or U+3164 shows as no name. The command line's trim removes white space, not these.
   - Tags can carry text nobody sees.
6. Combining marks: U+0336 strikes a letter through; stacked marks can reach other lines.
7. Letters of a right-to-left script reorder nearby names and punctuation with no direction mark, where the display applies the bidi rules. The app does.
8. Words that finish or deny the sentence, such as a column called `nothing else`.
9. A name that really holds U+FFFD looks like a replaced one.

**Cannot say:** whether U+2028 and U+2029 make a false row in any terminal. Replacing them is harmless.

**What no name can change** is right. A false phrase drawn above the true one leads only to a refusal.

By script, the form's 79 characters equal `REPLACED` in `shownText.ts`.

## 2. The facts
F1 to F9 are true.
- F1: `render` is the one text of the prompt. In the app the person reads `PublishSummary` instead, as F3 implies.
- F7: the line feed case is `new\nline`. Neither preflight nor the style parser has a rule against ESC or CR.

## 3. The human's two sentences
- The no-attributes sentence, and the fixed part of the other, match the directive by script.
- The placeholder does not (B3).
- Nothing else on screen changes: the prompt gains the line, and the app's line changes only for the 79.

## 4. The tests
All seven can be built with existing helpers, and each mutation is red at the named place for the reason given. The only existing tests that change are the two named.
- **The fourth case:** by reading, preflight admits the name. `admit_projection` matches exactly and `not_addressable` looks only for U+0000. ESC and CR have never been run; the class 2 line covers that.
- **B2's style:** the file's `STYLE` matches `zone`, so B2 needs a literal style, or one that matches the hostile column.
- **B2 has a gap (B4):** as listed, it stays green when no column line is printed at all.
- **K2:** nothing fails if a 80th character is replaced, though block 8 item 7 forbids it (D2).

## 5. Sections 5 to 8
- **Claims wider than their test:** B1, B2, B5.
- **Missing stop:** an answer to question 1 other than (a) (D3).
- **Files:** the ten are right. Row G2 of `MANUAL-WALKTHROUGH.md` names the composer without its file, so it stays true.
- **Ceilings:** enough, by estimate.

## 6. Item 66, lead-data's sentence
| clause | once built |
|---|---|
| names after the word "and", separated by a comma and a space | true |
| each name with no quotes | true |
| a name as it is, except | true of the text written; the app still draws a run of spaces as one |
| a control character | true, all 65 |
| a mark that sets the direction of text | true, all 12; letters of a right-to-left script are not marks |
| a line or paragraph separator | true, both |
| shown as U+FFFD | true |

**For the advisor, not reworded, since both are ruled text:**
- The title still says the line shows a name "as it is", which is then untrue for the 79.
- The source comment says a run of tabs or newlines shows as one space, and that directional marks were not examined. Both become stale (D1).

## 7. `--approve`
Section 1 and the case table say it prints no prompt. They do not say what follows for the person; D4 adds it.

## 8. Posture
- **(a) Changes nothing:** docs/09 and what it requires stay as they are, with the same grant, approval and audit record; what is new is that a column name, which is untrusted text, is printed in the terminal's prompt, and that 79 control, direction and line-break characters are replaced there and in the app's line.
- **(b) Changes nothing:** the data plane admits a consumer exactly as before, by the same token, origin check and ticket (ADR-019, ADR-020).
- **(c) Changes nothing:** the page may call the same commands with the same capabilities; one text it already receives differs only when a column's name holds one of the 79 characters.

## 9. Question 1
(a): one line for both places, and no name can then drive the terminal or change the reading order by a mark. The human should know that this reverses, for these 79 characters only, the earlier ruling that a name is shown as it is, and that names differing only in them will look alike. It does not make every invisible character visible, so "hidden characters are replaced" would promise too much.

## Findings that block

**B1, Correctness.** Spaces that fill the terminal's width put the imitated words at the start of a screen row, so they do not stay inside the sentence.
OLD
```
| words that imitate another row | read inside the sentence | unchanged |
```
NEW
```
| words that imitate another row, or that finish or deny the sentence | read inside the sentence; after enough spaces the line wraps and they can stand at the start of a screen row, like a row of their own | unchanged; the true rows and the phrase are still printed, and typing a false phrase is refused |
```

**B2, Correctness.** Section 1 says 2.4 lists what stays, and 2.2 calls the 79 "hidden characters". Neither is complete.
OLD
```
| letters that look alike | look alike | unchanged |
```
NEW
```
| letters or signs that look alike, a look-alike comma among them | look alike; such a comma can read as two columns | unchanged |
| characters that draw nothing and are not among the 79: zero-width characters, tags, variation selectors, fillers | two names can look the same, or a name can show as nothing | unchanged |
| combining marks | can strike through or cover letters | unchanged |
| letters of a right-to-left script | can reorder the names and the punctuation near them, where the display does so | unchanged |
| U+FFFD itself | shown as U+FFFD | unchanged; looks like a replaced character |
```
OLD
```
Every other character stays as it is, a comma too.
```
NEW
```
In this form "hidden characters" means these 79 and no others. Every other character stays as it is, a comma too, and so do other characters that draw nothing, such as U+200B.
```

**B3, Correctness (a quote marked as the human's).** Section 1 says "byte for byte" but writes `<names>` where the directive has another placeholder. For the advisor. The directive's bytes (the third message of 2026-11-12, item 4 (b)):
```
"Columns published: id, the geometry, and <the attribute columns' names, separated by commas>."
```

**B4, Evidence.** B2 never asserts that the hostile name arrives.
OLD
```
no control character but the line feed in `render`; the number of lines of `zone` alone; refused as not matched; nothing written
```
NEW
```
the columns line equals the literal with U+FFFD in each replaced place and stands in `render` as a whole line; no control character but the line feed in `render`; the number of lines of `zone` alone; refused as not matched; no bundle and no staging folder
```

**B5, Correctness.** The two places get the same text but do not draw it alike: the app's paragraph folds spaces and applies the bidi rules. A name with two spaces would falsify the form as written.
OLD
```
- It claims that a person who approves at the terminal is shown the same line, for the same columns, as a person who exports from the app.
```
NEW
```
- It claims that the prompt at the terminal carries the same text of the line, for the same columns, as the summary in the app. The two can draw it differently: the app shows a run of spaces as one.
```
OLD
```
- the terminal and the app show different lines for the same columns;
```
NEW
```
- the prompt and the app's summary carry different texts of the line for the same columns;
```

## Documentation, to fix in the form before it is committed

**D1.** Section 2.6.
OLD
```
Its comment gets one dated sentence on where the composer stands.
```
NEW
```
Its comment gets one dated sentence on where the composer stands, and one that its clauses on tabs, newlines and directional marks no longer hold.
```

**D2.** K2.
OLD
```
an accented name, a Japanese name and a name with a comma unchanged
```
NEW
```
an accented name, a Japanese name, a name with a comma, and U+00A0, U+200B, U+202F and U+206A between two letters unchanged
```

**D3.** Section 5, one more stop, after the last.
```
- the human's answer to question 1 is not (a): the form is then drafted again, not amended.
```

**D4.** Section 1.
OLD
```
That path prints no prompt today and prints none after.
```
NEW
```
That path prints no prompt today and prints none after, so a person who approves by that flag is not shown the columns.
```

## Files read
In D:/wt/read-main-c7eee07f:
- **Kernel, whole:** `permission/approval.rs`, `permission/mod.rs`.
- **Kernel, in part:** `permission/boundary.rs`, `publish/mod.rs`, `recovery.rs`, `bin/publish-bundle.rs`, `README.md`, `PERMISSION-BOUNDARY.md`; tests `permission_boundary.rs`, `publish_cli.rs`, `publish.rs`.
- **Engine, in part:** `attributes.rs`, `addressability.rs`, `fixture.rs`, `tests/b1_projection_hostile_names.rs`. Also `renderer/src/style.rs`, by search.
- **Shell:** `shownText.ts` whole. In part: `publish.rs`, `state.rs`, `PublishPanel.tsx`, `types.ts`, `styles.css`, `publish.mjs`, `colour.mjs`, `e2e/README.md`, `MANUAL-WALKTHROUGH.md`.
- **Records:** docs/09 whole; docs/02, ADR-006, ADR-017, ADR-024, item 66, the older form, the plan's node and the named directives, in part or by search.

Outside it: the draft form and the ruling, whole. From lead-data's report, only the part from the form's end on was read directly (its questions, size and file list).

REPORT PATH: state/consults/gates/2026-12-27-publish-approval-kernel-parity-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged. It read the first draft of the form.*
