VERDICT: PASS WITH NOTES — the form of the kernel's column line in the approval prompt, second form read, architect: 9 of my 10 findings closed, 1 not closed (N3, a note; the fault is in my own words)

Reviewed: D:/wt-data/pk-1227/form/form-draft-2.md (sha256 b81b65e8, as the custodian checked it) against main @ c7eee07f, by reading only. No finding blocks. The one correction below goes in before the commit. If its words are applied exactly, I need no further read.

## 1. My findings

- **B1:** closed. Section 2.4 now holds all six ways that were missing, with the corrected wrap and falsification words.
- **B2:** closed. K2 runs over every character; C2 and MC2 cover `--approve`.
- **B3:** closed. The human's first sentence equals the directive's.
- **B4:** closed. Section 2.6 names item 66's title and item 109, in the advisor's words.
- **N1:** closed. B2 has the hostile name alone and a literal style.
- **N2:** closed. S1 compares the whole line; B1 uses the third case's columns.
- **N3:** **not closed.** The question 1 stop is right. The mutation stop, which the draft took from me, cannot be kept as written (below).
- **N4:** closed by the joined words of section 1's first two bullets.
- **N5:** closed. The ceilings are 18 and 8, and the total of 452 adds up.
- **N6:** closed. F5 says "a column's shown name".

**N3.** The stop fires when a mutation "fails a test other than its own". Several mutations of section 4 must do that, by reading:
- MB2 (the replacement removed) also turns K2, K3 and S1 red.
- MC1 (the line left out of `render`) also turns K3 and B2 red.
- MK1 (the names sorted) also turns red the shell's `the_published_columns_line_keeps_the_declared_order_and_the_separator`.

An honest run would therefore stop the piece. The fault errs on the safe side and makes no claim untrue, so it is a note, not a block.

OLD (stands once)
```
- a mutation passes, or fails a test other than its own; or C1 or S1 is green before the change;
```
NEW
```
- a mutation leaves its own test green (it may turn other tests red too, and the record names them); or C1 or S1 is green before the change;
```
These are not the human's words.

## 2. The changed places

I found nothing untrue, no other contradiction, and no test that cannot be built as written.

- **B1 can be built.** `write_hostile_names` writes a column as text when `int` is false. With `b` and `zone` both text, `zone` first in the file, the test file's `STYLE` on `zone` passes the style check. `request()` fixes `attributes` to `zone`, so the test sets that field itself.
- **B2 can be built.** A literal style names no column, so the hostile name can stand alone. The prompt has a fixed number of rows, so it can be compared with a prompt for `zone` alone. Whether preflight admits the name stays a prediction, and section 5 says what follows if it does not.
- **S1 can be built** if the style's JSON writes ESC as an escape. That the style parser takes it is also a prediction, covered in section 5.
- **C2 can be built.** `PreNamedApproval` receives the prompt, so MC2 can print it. "approval required" stands in product code only in `render`.
- **Section 1, "the app shows a run of spaces as one":** true. The line's element has no white-space rule, and item 66's comment says the same.
- **Section 1, a person who approves by the flag is not shown the columns:** true. `publish-bundle` prints no list of columns elsewhere.
- **The joined long-name row:** true. `render` always ends with the warning and the phrase, and `check` refuses any answer that is not the true phrase.
- **Section 2.2's meaning of "hidden characters"** is used the same way in 2.4's cost line and in section 9.
- **The row on imitated words:** its middle cell is true of the text, and the next row tells the wrap. I leave that cell to the reviewer, whose finding it is.
- **Section 2.6 on item 66's comment:** right for tabs, newlines and directional marks. The comment's words on a run of plain spaces stay true and should be kept.

## 3. Posture, unchanged

- **(a) docs/09: changes.** The text a person reads before approving a publish at the command line now holds the names of the file's columns, which are untrusted text, with hidden characters replaced; who may publish, what must be typed and what is logged stay the same.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** No program gains or loses any way to receive map data.
- **(c) What the page may call: changes nothing.** The page gets no new command and no new permission; one text it already receives can now show a replacement mark in a column's name.

REPORT PATH: state/consults/gates/2026-12-27-publish-approval-kernel-parity-form-second-read-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged. It read the second draft of the form.*
