# Items 66 and 109 of the limitations: the sentences that the approval piece makes untrue, with both gates' notes

*Written by the custodian for the advisor, as ADV-2026-12-27-36 item 5 orders after the human's answer. The sentences are cut by a script from KNOWN-LIMITATIONS.md on main at bcfec3cee. The notes are told in the custodian's words; each names its report. Nothing here is a proposed wording.*

**What changes when the piece is built.** The line is written by one function in the kernel, for the app and for the terminal's approval prompt. In it, 79 characters of a column's name are each written as U+FFFD: the 65 control characters, the 12 marks that set the direction of text, and the line and paragraph separators. Every other character is written as it is. The terminal's prompt shows the line too, and there a name can stand beside others: up to 32 columns can be asked for on the command line.

## Item 66

**The title:**

> **The export summary's Columns published line shows a column's name as it is, so a name that contains a comma and a space reads as more than one column.**

- Architect: "as it is" becomes untrue (form gate, section 6).
- Reviewer: the title is one of the four lines that change (second read, the line on the ceiling).

**The body, one sentence:**

> The line writes the names after the word and, separated by a comma and a space, and writes each name as it is, with no quotes.

- Architect: "writes each name as it is" becomes untrue; "with no quotes" stays true.
- Reviewer: the order, the comma and the space, and "with no quotes" stay true. With an exception for the replaced characters, the sentence is true of the text that is written; the app still draws a run of spaces as one.

**The comment, on where the code stands:**

> compose_published_columns inserts a name as it is and joins names by a comma and a space

- Architect: the composer's place changes, from the shell's publish.rs to the kernel.

**The comment, on other characters:**

> a run of spaces, tabs or newlines in a name is shown as one space, because the line's element carries no white-space rule

- Architect: untrue for tabs and newlines, which are then replaced (form gate, section 6); the words on a run of plain spaces stay true (second read). Reviewer: the app still draws a run of spaces as one. So ADV-2026-12-27-37 item 5 keeps the words on plain spaces.

> Not examined: directional marks and other invisible characters, which could change how the line is drawn.

- Architect: untrue for the directional marks, which are then replaced. Other characters that draw nothing stay as they are.

**A clause no gate named, read by the custodian:**

> because the line shows one name at most, so two names cannot be confused in it.

- It stays true of the app's line. It is not true of the terminal's prompt, which the item does not mention today.

## Item 109

**The body, one sentence:**

> That line writes a column's name as it is (item 66), and the name it writes is the shown one.

- Architect: its first half becomes untrue (form gate, finding B4). Its second half stays true.
- Reviewer: the sentence is there as the form names it. A change to the item's comment would be over the form's ceiling (second read).

## The question that ADV-2026-12-27-36 item 6 leaves for the same ruling

Whether the limitations gain words for what section 2.4 of the form lists and the list does not say: a sign that looks like a comma, characters that draw nothing, right-to-left letters, words that imitate a row of the prompt, and a long name that wraps. The human accepted each of them by ADV-2026-12-27-35 item 3. The form's ceiling for this file is eight lines added plus removed, and the four changed lines use all eight.
