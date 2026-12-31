VERDICT: FAIL — the form of the kernel's column line in the approval prompt, second form read, reviewer: 8 closed, 1 not closed (B1); 1 new blocking finding (N1), in a changed place

main @ c7eee07f33034eddf8af5ab70126d07bb0edffc3. The second draft has the ordered size and hash. By reading only. Both blockers are words of the form: with the two NEW texts below applied exactly, I need no further read.

## 1. My findings
- **B1:** not closed, see part 2.
- **B2:** closed. All five missing ways are in the table, and "hidden characters" now means the 79 only.
- **B3:** closed. By script, the sentence equals the directive's bytes.
- **B4:** closed. B2 now fails if the line does not arrive.
- **B5:** closed, in both places.
- **D1:** closed.
- **D2:** closed, by a stronger test than I asked for.
- **D3:** closed.
- **D4:** closed.

## 2. The advisor's question on B1
The next row closes most of it, but not all. It tells the wrap only for "a long name, or many spaces". The line also becomes long through many names: up to 32 are allowed. A short name late in such a line can then start a screen row, and the cell still says it is read inside the sentence.

OLD
```
| words that imitate another row or another sentence, or that finish or deny this one | read inside the sentence | unchanged |
```
NEW
```
| words that imitate another row or another sentence, or that finish or deny this one | read inside the sentence, unless the line wraps just before them: then they stand at the start of a screen row and can look like another row, also in a short name after many others | unchanged |
```

## 3. The changed places

**N1, Correctness, blocks.** The new stop in section 5 fires on a correct build. It stops the piece when a mutation "fails a test other than its own", but by the form's own table four of the mutations must do that:
- **MK1** (names sorted) also fails the shell's `the_published_columns_line_keeps_the_declared_order_and_the_separator`.
- **MB1** (empty list) also fails B2 and C1.
- **MB2** (no replacement) also fails K2, K3 and S1.
- **MC1** (line left out of `render`) also fails K3 and B2.

OLD
```
- a mutation passes, or fails a test other than its own; or C1 or S1 is green before the change;
```
NEW
```
- a mutation leaves its own test green, or its own test fails for another reason than the one section 4 gives; or C1 or S1 is green before the change. That a mutation also fails other tests of section 4, or the shell's test of the declared order, is expected and is recorded;
```

**The custodian's three words**
- **B2, the hostile name alone with a literal colour:** right and buildable. The count for `zone` alone needs a second prompt, which the existing `fixture` and `request` helpers give.
- **B1, the columns of the third case:** right and buildable. Its literal also proves the order of the request against that of the file.
- **S1, the whole line:** right and buildable.

**The other changed places** are true and can be built.
- **K2:** can be built over every Unicode character. U+FFFD itself comes out unchanged, so "exactly the 79" holds.
- **C2:** can be built. The refusal's text holds neither phrase, and MC2 turns it red.
- **Item 109:** has the sentence that section 2.6 names.
- **Ceilings:** they add up to 452.

**Notes, not blocking**
- **C2 names no test.** The one that fits is the only one that passes the flag in its own arguments.
  OLD
  ```
  one existing `--approve` test in `kernel/tests/publish_cli.rs`, one assertion added
  ```
  NEW
  ```
  `an_approve_flag_naming_a_different_destination_is_refused`, `kernel/tests/publish_cli.rs`, one assertion added
  ```
- **The opening of section 4 no longer fits C2,** which needs no new symbol.
  OLD
  ```
  The others need the new symbol, so each is shown red by its mutation.
  ```
  NEW
  ```
  The others need the new symbol, or in C2's case are green before the change, so each is shown red by its mutation.
  ```
- **`KNOWN-LIMITATIONS.md`, ceiling 8:** exactly four changed lines, namely item 66's title, body and comment, and item 109's body. A change to item 109's comment would be an overrun (class 8).

## 4. Posture
All three sentences hold for the second draft, unchanged:
- **(a) Changes nothing:** docs/09 and what it requires stay as they are, with the same grant, approval and audit record; what is new is that a column name, which is untrusted text, is printed in the terminal's prompt, and that 79 control, direction and line-break characters are replaced there and in the app's line.
- **(b) Changes nothing:** the data plane admits a consumer exactly as before, by the same token, origin check and ticket (ADR-019, ADR-020).
- **(c) Changes nothing:** the page may call the same commands with the same capabilities; one text it already receives differs only when a column's name holds one of the 79 characters.

REPORT PATH: state/consults/gates/2026-12-27-publish-approval-kernel-parity-form-second-read-reviewer.md
No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged. It read the second draft of the form.*
