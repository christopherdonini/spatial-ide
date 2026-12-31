THE PAGE ON PULL REQUEST 530: four FAIL, 4 on words, 0 on code; one cause yes; recommendation neither; in doubt in the build beside item 66's sentence 3; at e05a38c66

I wrote the build gate, so part 3 is my second look at my own work. It was done by reading; I ran nothing.

## 1. Why the four failed

1. **Form gate, architect:** the form (lead-data's words) missed six ways a name misleads, left two claims untested, misquoted the human's sentence and missed item 109. Closed.
2. **Form gate, reviewer:** same draft: table 2.4 incomplete, the same misquote, a test that did not prove the name arrives, and "the same line" where app and terminal draw it differently. Closed.
3. **Second read, reviewer:** one table cell was untrue when a line wraps. A stop would have fired on a correct build; that stop was my wording. Closed by ADV-2026-12-27-37.
4. **Build gate, architect:** one sentence of item 66 (the advisor's words) is untrue for `ab` beside `a`, U+0001, `b`. Open.

**One cause, the misquote apart:** general sentences about every name or every mutation, which nobody tried against a counter-example. Both form gates, mine included, wrote the untrue sentence of item 66 themselves in their part on question 1, and I passed it again in the form's "Cost" line. A clause check with a fixed list of awkward names, before the words were entered, would have caught it.

## 2. Neither split nor redesign

The code is small, has one composer, and no gate found a fault in it. Splitting would not make a sentence truer.

**Left on the branch:** the ruled words, main merged in, the closing amendment.

**Left to run:**
- the reviewer's build gate, started only after the words are in;
- the tester's `publish.mjs` and `colour.mjs`, once each;
- CI: at 00:29Z the Windows workspace tests were still running and the macOS ones were **cancelled**, so macOS needs a new run.

**The reviewer's gate reads** the whole diff, the mutation records with their run logs, and items 66 and 109 clause by clause (ADV-2026-12-27-40 item 6). It should try these names: one with and one without a hidden character; two hidden ones exchanged; two plain spaces; a space at an edge; U+00A0; U+FFFD itself; a comma. I need no re-gate.

## 3. The build as it stands

**Code and tests:** nothing in doubt. **Item 109:** nothing in doubt.

**Three places of words are in doubt.** My gate called the first two true. None is the human's wording.

**A. Item 66, title.** It says the line "shows" a name as it is, except for 79 characters. In the app, two plain spaces in a name are drawn as one, because the line's element has no white-space rule. The body never says so; only the source comment does. Ordinary use can reach this, so a gate could block on it. Part 4 puts the fact in the body. The title needs one word:
```
line shows a column's name as it is, except
```
```
line writes a column's name as it is, except
```

**B. Item 66, source comment.** An older clause says "The item says nothing of these", meaning such characters. The body now names several. The last sentence will also be incomplete once new words are ruled. ADV-2026-12-27-40 item 4 allows four statements only, so this needs the advisor. OLD, then NEW:
```
The words on a run of plain spaces stay.
```
```
The words on a run of plain spaces stay. The clause that the item says nothing of these characters no longer holds.
```
The last sentence should also name the new ruling for the title's verb and the sentence of part 4.

**C. `approval.rs`, comment on `is_hidden`.** Untrue for U+FFFD, which is shown as U+FFFD while the function returns false. Harmless. OLD, then NEW:
```
/// Whether [`compose_published_columns`] shows `c` as U+FFFD.
```
```
/// Whether [`compose_published_columns`] replaces `c` with U+FFFD.
```

A and B are in lines the piece already changes, so that file stays at 8 of 8. C is in a line the piece added.

**Not read:** the mutation run logs; `permission_boundary.rs` and the two e2e files outside the diff; the shell's `publish.rs` in full. No terminal or app was run on such a name.

**Fresh eyes are most needed on** items 66 and 109, table 2.4 and the run logs. I have read the first two too often.

## 4. The sentence of item 66

My earlier NEW is true but clumsy, and it leaves A open. This one replaces it:

OLD
```
Two names that differ only in those 79 characters look the same in the line.
```
NEW
```
The line does not tell which of those 79 characters it replaced, and the app shows a run of plain spaces as one space, so two different names can look the same in it.
```
Clause check:
- "does not tell which": `name.replace(is_hidden, …)` writes the same U+FFFD for each of the 79.
- "a run of plain spaces as one space": `publish-columns` is a plain paragraph with no white-space rule. Read from the code, not run.
- "can look the same": `a`, U+0001, `b` and `a`, U+0002, `b` give equal lines. It says "can", so `ab` beside `a`, U+0001, `b` does not break it.

If the advisor wants it shorter, the middle clause can go. The sentence stays true, but A is then answered by the title's one word only, and a gate could still ask where the app's spaces are told.

## 5. The two rows

Name both in the closing amendment by a reference to check 1 of my gate report; do not edit table 2.4, and add nothing to item 66.

REPORT PATH: state/consults/2026-12-31-the-approval-prompts-columns-line-why-it-stopped-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
