THE NEW WORDS OF PULL REQUEST 530, TRIED at e05a38c66: words true 4 of 5, which fail 2 (its middle clause, three words short); the clause on the app's spaces confirmed from the style yes, for this line only; names tried 17, names that break a word one (`a`, two plain spaces, `b`: word 2); a sentence beside them now untrue: none in the body, one older clause in the source comment (answer 5); other places that become untrue none

`cut/publish-approval-kernel-parity`'s checkout, detached name not checked, @ e05a38c6645ddd4b4066a7ad1188a846265b4617. This is a trial, not a gate. Rulings read: ADV-2026-12-31-05 (its sha256 matches), ADV-2026-12-31-06 and ADV-2026-12-27-40.

## 1. Each OLD, by bytes

| Word | Count | Line |
|---|---|---|
| 1, title | 1 | 563 of KNOWN-LIMITATIONS.md |
| 2, body | 1 | 564 |
| 3, comment | 1 | 565 |
| 4, comment | 1 | 565 |
| 5, `is_hidden` comment | 1 | 177 of approval.rs |

Neither file has a CR byte.

## 2. The names

My script took the set from `is_hidden`: 65 control characters plus the listed ones, 79 in all. U+FFFD, U+0020 and U+00A0 are not in it.

Each line begins `Columns published: id, the geometry, and`; below is what follows. `·` is a plain space. The app column is computed from the style rule, not seen on a screen.

| Name | Prompt prints | App draws |
|---|---|---|
| `ab` | `·ab.` | the same |
| `a` U+0001 `b` | `·a<U+FFFD>b.` | the same |
| `a` U+0002 `b` | `·a<U+FFFD>b.` | the same |
| `a··b` | `·a··b.` | `·a·b.` |
| `a·b` | `·a·b.` | the same |
| `·ab` | `··ab.` | `·ab.`, equal to `ab` |
| `ab·` | `·ab·.` | the same, not equal to `ab` |
| `ab··` | `·ab··.` | `·ab·.`, equal to `ab·` |
| `a` U+00A0 `b` | `·a<U+00A0>b.` | the same |
| `a` U+00A0 U+00A0 `b` | both kept | both kept |
| `a` U+FFFD `b` | `·a<U+FFFD>b.` | the same, equal to `a` U+0001 `b` |
| `a,b` | `·a,b.` | the same |
| `a,·b` | `·a,·b.` | the same, equal to the two names `a` and `b` |

My own choices:
- **Tab, and line feed, between `a` and `b`.** Both give `·a<U+FFFD>b.`, so neither is ever drawn as a space.
- **A name of one space, and of two.** The prompt prints `··.` and `···.`; the app draws `·.` for both.

With `a` U+0001 `b` and `a` U+0002 `b` in one prompt, the line ends `·a<U+FFFD>b,·a<U+FFFD>b.`

## 3. The clause on the app's spaces: confirmed for this line

- **The element** is `<p className="publish-columns">` in `PublishControls`, with no `pre` around it. Its ancestors there are `publish-export-summary`, `publish-controls` and `publish-panel`.
- **The rules that reach it:** `.publish-export-summary p` sets only a zero margin. `.publish-export-summary`, `.publish-controls`, `html, body, #root` and `:root` set no white space. No rule names `publish-columns`.
- **Every `white-space` rule in the two files** is on `.layers-row-label`, `.tool-switch-hints`, `.error-banner pre`, `.style-document`, `.notices-text`, `.console-request-text`, `.clause-text` or `.table-grid-cell`. None is this element or an ancestor. There is no `white-space-collapse`, no `all`, and no style injected by script.
- So the browser's default holds, and a run of U+0020 is drawn as one space. Tabs and line breaks never reach it.
- **U+00A0 is not a plain space** in the sentence's sense. It is not collapsed, and the clause stays true for it.

## 4. Clause by clause

**Word 1: true for every name.** The line holds the character itself or U+FFFD. "Writes" agrees with the body's "It writes a name as it is, except".

**Word 2:**
- *"does not tell which of those 79 characters it replaced":* true for every name. For `ab` and for U+FFFD itself nothing was replaced, and the clause claims nothing of them.
- *"the app shows a run of plain spaces as one space":* **untrue as it stands.** It speaks of the whole app. For a Colour by column named `a··b`, the Style document shows both spaces: `fillColorValue` writes `column: match.column`, and `.style-document` has `white-space: pre-wrap`. An operator reaches this by ordinary use, in the same case that brings the name into the line. The clause is true of this line only.
- *"so two different names can look the same in it":* true. It says "can", so `ab` beside `a` U+0001 `b` does not break it.

OLD (the ruled word)
```
The line does not tell which of those 79 characters it replaced, and the app shows a run of plain spaces as one space, so two different names can look the same in it.
```
NEW
```
The line does not tell which of those 79 characters it replaced, and the app shows a run of plain spaces in the line as one space, so two different names can look the same in it.
```
Checked again on all 17 names: true. "In the line" is better than "in a name", because a space at a name's start joins the line's own space after `and`.

**The two surfaces:** with this NEW the reader knows that the spaces are the app's. "Shows the same line" stays true, since one composer makes the text for both. The next sentence speaks of the prompt, which prints every space. No sentence of the body is against it: "writes" is the text, "shows" is what is drawn.

**Word 3: true.** The old clause says "nothing of these", and the body now tells of some. It leaves a tail; see answer 5.

**Word 4: true for the words as ruled.** If word 2 is replaced, its source is the new ruling, and word 4 must name that one.

**Word 5: true for every character.** For U+FFFD the function returns false, and nothing is replaced.

## 5. The source comment as a whole

- **One older clause still says the opposite:** "because the line shows one name at most, so two names cannot be confused in it". The dated sentence limits only "one name at most" to the app. The conclusion is untrue for the prompt, as the two-name line in answer 2 shows. Beside the new body, a reader could take the wrong one.
- **One reason is stale, its result true.** The comment rests the words on plain spaces on "the rule for the dialog's fields, publish-dialog-fields dd". That rule is in neither style file now, and word 3 says that these words stay.

One replacement for word 3 closes both. I propose it; word 3 is not untrue without it.

OLD (the ruled word)
```
The words on a run of plain spaces stay. The clause that the item says nothing of these characters no longer holds.
```
NEW
```
The words on a run of plain spaces stay; the line's element is now the paragraph of class publish-columns, and no style rule that reaches it sets white-space. The clause that the item says nothing of these characters no longer holds, and neither does its end, that two names cannot be confused in the line.
```

## 6. Item 109 and other places: none becomes untrue

- **Item 109:** "That line writes a column's name as item 66 says, and the name it writes is the shown one." It stays true, and word 1 now uses the same verb.
- **frontends/shell/MANUAL-WALKTHROUGH.md, row AC5:** it tells only of a comma and a space. True.
- **The comment on `compose_published_columns`:** true.
- **On main,** items 66 and 109 have the older text, which the branch replaces.
- **Records of the past, named and not changed:**
  - the form PUBLISH-APPROVAL-KERNEL-PARITY-FULL-PREREGISTRATION.md, whose "Cost" line says that two names that differ only in hidden characters look the same;
  - PLAN.yaml, CUSTODIAN-QUEUE.json and site/data/plan.json, which tell of ADV-2026-12-27-40;
  - the rulings, consults and gate reports under state.

## 7. Lines

No line moves in either file, so no cite by number moves. The bytes of lines 563 to 565 and of line 177 change. I found no cite by number into those lines at this commit; those I saw outside state are to older commits or other lines.

## What goes to the advisor

1. **Word 2 fails:** "in the line" is missing after "plain spaces". My NEW is in answer 4.
2. **Word 3, offered:** the longer sentence of answer 5.
3. **Word 4** then names the new ruling for the body's sentence, with the number that ruling gets:
```
The words of the title and the body changed on 2026-12-30 are those of ADV-2026-12-27-40, items 1 to 3; the title's verb is that of ADV-2026-12-31-05, item 2, and the body's sentence on two different names is that of <the new ruling>.
```

Words 1 and 5 can be entered as ruled. None of these is the human's wording.

## Not established

- No app and no terminal was run on such a name. How a terminal draws U+FFFD or U+00A0 was not seen.
- Where the line wraps inside a run of spaces, the app draws a line break, as it does for a single space. Read from the CSS rule, not run.
- The branch's name was not read; the checkout was confirmed by its commit.
- I did not read the mutation logs, the full diff or the form's table 2.4. They belong to the build gate.

My script and its output are trial.mjs and trial.out in D:/wt-data/pk-build-1227/gate/words. The checkout is unchanged.

REPORT PATH: state/consults/gates/2026-12-31-the-approval-prompts-columns-line-the-new-words-tried-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
