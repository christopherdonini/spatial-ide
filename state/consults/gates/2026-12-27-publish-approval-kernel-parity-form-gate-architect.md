VERDICT: FAIL — the form of the kernel's column line in the approval prompt, form gate, architect: a name can still change what is seen yes, 10 ways, 6 of them not in 2.4; claims without a test 2; blocking findings 4; posture (a) changes (b) changes nothing (c) changes nothing

Reviewed: D:/wt-data/pk-1227/form/form-draft-1.md (sha256 begins 9c64976d) against main @ c7eee07f. By reading only; nothing was run. The design is sound. All four blocks close with words or assertions in the draft before its commit. B1 to B3 are not the human's wording (B3 restores his bytes), so they need no re-gate; B4's words are the advisor's. Question 1 is read as asked with answer (a), not as ruled.

## 1. Section 2.4

**In the table (4):** comma and space; imitated words; a long name or many spaces; look-alike letters.

**Not in the table (6):**
1. **Look-alike commas** (U+FF0C, U+201A, U+3001, U+060C) read as two columns. `publish-bundle` splits only at U+002C, so these are reachable from it.
2. **A false row by wrapping.** Inner spaces are kept, so enough of them put the rest of the name at the start of a screen row, like a second `destination`. "Still one line" is true of the text, not of the screen.
3. **Characters that draw nothing:** zero-width (U+200B to U+200D, U+2060, U+FEFF), soft hyphen U+00AD, U+034F, U+180E, U+2061 to U+2064, U+206A to U+206F, Hangul fillers (U+115F, U+1160, U+3164, U+FFA0), U+FFF9 to U+FFFB, tag characters (U+E0001, U+E0020 to U+E007F), variation selectors (U+FE00 to U+FE0F, U+E0100 to U+E01EF). `zone` plus U+200B reads as `zone`; a name of these alone reads as no name. Tag characters can carry text that only a machine reader sees.
4. **Combining marks** (such as U+0338, U+20DD) draw over the letter before them; many stacked can reach the next row.
5. **Right-to-left letters** with no mark can still change the order in which names and punctuation are seen.
6. **Other spaces** (U+00A0, U+2000 to U+200A, U+202F, U+205F, U+3000, and blank U+2800) look like plain spaces, and the page does not collapse them.

The 79 are counted right and equal the shell's `shownText` set. I would not add these characters: U+200C and U+200D carry meaning in real names. The form must name them.

**Cannot happen:** U+0000 is in the 79, but preflight refuses it first (harmless). Doubtful, not run: U+2028 or U+2029 making a row in a terminal. "What no name can change" is right.

## 2. The place

The kernel is right. docs/02 gives it permissions, the shell already imports `spatial_kernel::permission`, and the kernel cannot call the shell. There are two product callers, so the caller rule holds. ADR-006 class 3 is untouched: grant, typed phrase and audit pair stay. ADR-017's exposure condition 1 (the plain outcome) is served better. No ADR needs a note; ADR-024's note of 2026-11-13 stays true.

## 3. The human's sentences

The code's two format strings match the directive of 2026-11-12, item 4 (b). The form's first quotation does not (B3). In the app only the replaced characters change. The terminal gains the line and a blank line, with no label.

## 4. The tests

**Without a test (2):** that `--approve` prints no prompt; that every character outside the 79 stays (K2 tries three names, so a range widened to U+200B passes).

**The hostile file reaches the prompt, by reading.** The engine's own test opens and projects a line-feed name. `not_addressable` refuses only U+0000 or a differing exported name, so carriage return and ESC should pass. The intent record's control-character check never sees a column name. B2 must also satisfy the style check (N1). C1 and S1 are red on today's code, by reading. Each named mutation should fail its test.

## 5. Sections 5 to 8

- Missing stop: N3.
- Too wide: "adds a line to the prompt" (B1) and section 1's first bullet (N4).
- The ten files are right. The ceilings are tight in two (N5).
- Section 2.5 holds: the digest also covers the style hash, so two match columns that look alike still give two digests.

## 6. KNOWN-LIMITATIONS item 66

Untrue after the change:
- the title's "shows a column's name as it is";
- the clause "writes each name as it is, with no quotes" (the "no quotes" half stays true);
- in the comment: the composer's place, tabs and newlines shown as a space, and direction marks not examined.

The other clauses stay true. **Item 109 also becomes untrue** (B4).

## 7. `--approve`

Plain in section 1's second bullet, but the first bullet read alone covers it (N4). It has no test (B2).

## 8. Posture

- **(a) docs/09: changes.** The text a person reads before approving a publish at the command line now holds the names of the file's columns, which are untrusted text, with hidden characters replaced; who may publish, what must be typed and what is logged stay the same.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** No program gains or loses any way to receive map data.
- **(c) What the page may call: changes nothing.** The page gets no new command and no new permission; one text it already receives can now show a replacement mark in a column's name.

## 9. Question 1

My view is (a): one line and one set of characters in both places, while (c) would let a file's column name redraw the screen on which a person approves. The human should know that the bundle keeps the real name, and that two names differing only in hidden characters will look the same. They should also know that a name can still look like two columns, like another name, or like none.

## Findings that block

**B1 (Correctness: an untrue limit). Section 2.4 is incomplete, though section 1 says it "lists what stays".** Each clause was checked against `publish-bundle`'s split and trim, and against section 2.2.

OLD
```
| line feed, U+2028, U+2029 | can make a false row, such as a second `destination` | U+FFFD; still one line |
```
NEW
```
| line feed, U+2028, U+2029 | can make a false row, such as a second `destination` | U+FFFD; the line holds no line break, but a long one still wraps (below) |
```
OLD
```
| words that imitate another row | read inside the sentence | unchanged |
| a long name, or many spaces | wraps; can push the upper rows out of view | unchanged; the warning and the phrase still come last |
| letters that look alike | look alike | unchanged |
```
NEW
```
| a character that looks like a comma (U+FF0C, U+201A, U+3001, U+060C) | can read as two columns | unchanged; reachable from `publish-bundle`, which splits only at U+002C |
| words that imitate another row or another sentence | read inside the sentence | unchanged |
| a long name, or many spaces | wraps; can push the upper rows out of view, and can put the rest of the name at the start of a screen row, where it looks like another row | unchanged; the warning and the phrase still come last |
| letters that look alike | look alike | unchanged |
| characters that draw nothing (zero-width characters, the soft hyphen, fillers, tag characters, variation selectors) | the name looks like another name, or like no name | unchanged: some carry meaning in real names |
| combining marks | draw over the letter before them; many can reach the next row | unchanged |
| letters of a right-to-left script | can show names and punctuation in another order, with no mark | unchanged |
| spaces other than U+0020, and U+2800 | look like plain spaces | unchanged |
```
OLD
```
- a column's name adds a line to the prompt, or puts a control character in it.
```
NEW
```
- a column's name adds a line break to the prompt, or puts one of the 79 characters in it.
```

**B2 (Evidence). Two claims have no test.**

K2, OLD
```
each of the 79 characters, one at a time, between two letters; an accented name, a Japanese name and a name with a comma unchanged
```
NEW
```
over every Unicode character, one at a time, between two letters: exactly the 79 are replaced and every other one is unchanged; an accented name, a Japanese name and a name with a comma unchanged
```
A new row after C1:
```
| C2 | one existing `--approve` test in `kernel/tests/publish_cli.rs`, one assertion added | stderr holds neither "approval required" nor "Columns published" | MC2: `PreNamedApproval` prints `render` |
```
OLD
```
C1's test gains one assertion. No other.
```
NEW
```
C1's and C2's tests gain one assertion each. No other.
```
C2 is green before the change, so its proof is MC2.

**B3 (Correctness: the human's words, marked byte for byte, do not match).** This restores the bytes of the directive of 2026-11-12, item 4 (b).

OLD
```
"Columns published: id, the geometry, and <names>." with the names in that place, and
```
NEW
```
"Columns published: id, the geometry, and <the attribute columns' names, separated by commas>." with the names in that place, and
```

**B4 (Correctness: a limit made untrue). Section 2.6 does not name KNOWN-LIMITATIONS item 109**, which says: "That line writes a column's name as it is (item 66), and the name it writes is the shown one." After the change its first half is false. The advisor words items 66 (title included) and 109. Form text to add, not the human's:
```
- KNOWN-LIMITATIONS item 66's title, and item 109's sentence that the line writes a column's name as it is, get the same exception, in the advisor's words.
```

## Notes, to fix before the commit; none blocks

- **N1, B2's style.** `compile` refuses a style whose match column is not published, and the helper `request()` in `permission_boundary.rs` fixes `zone`. Say that B2 publishes `zone` beside the hostile name, or uses a literal style. If both, compare line counts with a harmless pair of names.
- **N2, S1 and B1.** S1 should compare the whole line, not only find U+FFFD. Say that B1 runs section 3's third case, the only proof of order through `execute`.
- **N3, a missing stop.** Add to the invalidators:
```
- a mutation passes, or fails a test other than its own; or C1 or S1 is green before the change;
- the human answers question 1 with anything but (a): the form is cut again before any code.
```
- **N4, section 1, first bullet.** OLD
```
a person who approves at the terminal is shown
```
NEW
```
a person who is asked at the terminal's prompt is shown
```
- **N5, ceilings.** KNOWN-LIMITATIONS.md 6 to 8 (B4); `publish_cli.rs` 12 to 18 (C2); total 444 to 452.
- **N6, F5.** Preflight matches the names the engine shows, which can differ from the file's own (item 109). Say "a column's shown name".

## Files read

Form and ruling: D:/wt-data/pk-1227/form/form-draft-1.md and adv-27-32.md, whole.

Under D:/wt/read-main-c7eee07f:
- **Whole:** lead-data's draft; ADV-2026-11-15-19; ADV-2026-12-27-08; docs/02; docs/09; kernel/PERMISSION-BOUNDARY.md; the form PUBLISH-APPROVAL-COLUMNS-LINE-PREREGISTRATION.md; approval.rs, boundary.rs and mod.rs in kernel/src/permission; kernel/src/bin/publish-bundle.rs; kernel/tests/publish_cli.rs; engine/src/attributes.rs; engine/src/addressability.rs; engine/tests/b1_projection_hostile_names.rs; shownText.ts.
- **In part:** kernel/src/publish/mod.rs; the shell's publish.rs and state.rs; kernel/src/recovery.rs; kernel/tests/permission_boundary.rs; engine/src/fixture.rs; ADR-017; KNOWN-LIMITATIONS.md items 66 and 109; the directive of 2026-11-12.
- **By search only:** renderer/src/style.rs; kernel/src/permission/audit/record.rs; ADR-006; ADR-024; PublishPanel.tsx; kernel/README.md; the walkthrough; the e2e README; the human's message of 2026-12-17, whose three rules match the form.

REPORT PATH: state/consults/gates/2026-12-27-publish-approval-kernel-parity-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged. It read the first draft of the form.*
