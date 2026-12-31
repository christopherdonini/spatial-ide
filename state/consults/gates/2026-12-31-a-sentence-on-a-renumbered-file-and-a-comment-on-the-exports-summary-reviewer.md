TWO TEXTS AFTER THE READING OF 2026-12-30: the sentence on a renumbered file yes; the comment on the summary yes; existing items touched 0; at fbece3da2
REPORT PATH: state/consults/gates/2026-12-31-a-sentence-on-a-renumbered-file-and-a-comment-on-the-exports-summary-reviewer.md

By reading alone; nothing was run. The checkout is unchanged. Places are named by symbol.

# 1. The sentence

One sentence, its first clause bold as the list's titles are. `N` stands for the number you give it.

```
N. **When a saved project's data file is replaced by a version whose features carry new numbers or codes in the same column, a filter, a filter card or a Colour by saved on that column can then stand for other features, or for fewer**: Open project uses them as they were saved, without saying so, and about the replacement it says at most that the data differs from what the project recorded when it was saved; saving the project then records the new file, so that the next open of that file, unchanged, says nothing; before you save, check the filter, the cards and the colours against the new file, and change those that no longer mean what you meant.
```

**Clause check**

| Clause | Where the code does it | Holds |
|---|---|---|
| new numbers or codes in the same column | Cases M1 to M3. If the column is gone, other words appear (item 95; the Colour by line) | yes |
| a filter, a filter card, a Colour by saved | `Workspace` holds the filter, the cards and the style in kernel/src/project/file.rs; the style document holds a column and its values | yes |
| other features, or fewer | Filter and card text goes to the engine as saved. A value no longer in the file matches nothing. A colour goes to whatever now holds the value, and a value with no saved colour draws as Other | yes |
| Open project uses them as they were saved | `handleReopened` in App.tsx, `reopenApply` in openProject.ts | yes |
| without saying so | No notice in reopenNotices.ts speaks of a filter's or a colour's meaning. The Filter section does show the filter's text, but not that it may mean other features | yes |
| at most that the data differs | `changedFileNotice`, or `relinkedFileNotice` after choosing a file. Each adds which file facts differ. With no difference there is no line | yes |
| saving then records the new file | `Projects::save` calls `DatasetRef::linked` on the open data at every save | yes |
| the next open of that file, unchanged, says nothing | `DatasetRef::check` then finds no difference, and `reopenApply` adds no line about the data | yes |
| check and change before you save | Apply, Clear, the cards and Colour by all work on a reopened project. The sentence does not say that the app helps to find what changed | yes |

**Counter-examples tried**

| Tried | Result |
|---|---|
| A filter on a column whose values did not change | Not claimed. The sentence speaks only of "that column", the one with new numbers or codes |
| Only the row order changed | Not claimed. No feature carries a new number, and nothing saved names a row. The general line can still appear, and the sentence does not deny it |
| The footer facts did not differ | Covered by "at most". If size and time differ, the line still appears; if nothing differs, there is no line |
| A save before the replacement | The project then holds the old file's facts, so the next open shows the line. "Then" places the save that removes it after the replacement |
| A save after it | The next open says nothing. My first draft lacked "unchanged" and failed here: if the file changes again, the line returns |
| One of two features named is gone | "or for fewer" was added for this case |

**Existing items.** None needs a change, and none contradicts the sentence.

| Item | What it says that is near |
|---|---|
| 19 | A part: the limit of the four file facts, for the open file while it is open. It does not speak of a saved project |
| 62 | Every save writes the data's place in this machine's store. That is the place, not the file's facts |
| 73 | "Saving records the file's new place". Again the place alone; it stands beside this sentence without conflict |
| 95 | The neighbouring case: the column is gone, so the map stays empty. Here the column is still there, so the map fills |
| 65 | Categories are fixed when applied. It does not speak of a saved Colour by |
| 40 | A selection is never saved, which is why the sentence does not name one |
| 76 | A recovered filter comes back whole after a crash. My case M5 (recovery) is in neither item, and I left it out because you asked for M1 to M3 and F5 |

**Where it should stand:** directly after item 95. If its number does not follow 95, it needs a comment line at column 0 before it, as item 98 has, so that its number renders.

# 2. The comment on `OUTCOME_SUMMARY`

In `frontends/shell/src-tauri/src/publish.rs`. One line becomes three. The lines before and after stay as they are.

OLD (found once in the file, as a whole line):

```
/// or partition count**: `publish::preflight_pinless` reads no data, so none is known yet. The visible
```

NEW:

```
/// or partition count**: it is one fixed text for both scopes. `publish::preflight_pinless` reads no
/// data, so it counts neither a Current view's rows nor any partition. A whole file's row count can be
/// known already, from the identity check at the open; this text does not state it. The visible
```

**Clause check**

| Clause | Where | Holds |
|---|---|---|
| never a row or partition count; one fixed text for both scopes | `OUTCOME_SUMMARY` is a constant, and the summary uses it for either scope | yes |
| reads no data, so counts neither | `preflight_pinless_parts` reads only facts already held. For a scope with a box, `predicted_features` answers none. Nothing there counts partitions | yes |
| a whole file's row count can be known already | `verified_rows`, from the identity check at the open. The same preflight uses it for the ceiling | yes |
| this text does not state it | the constant holds no figure | yes |

**Counter-examples tried**
- A whole file with a checked identity: the count is known. This is what made the old line untrue; the new one says so.
- A file whose identity was declared and not checked: `verified_rows` is then empty. "Can be known" holds; "is known" would not.
- A Current view: no count is known, as the new line says.

**The test beside it**, `the_outcome_summary_names_no_destination_and_never_invents_a_row_or_partition_count`:
- **Its name stays true.** The sentence names no destination and invents no count.
- **Its doc comment stays true, but its reason is thin.** The summary has read no data, and inventing a number would be an unmeasured claim. It does not say that a whole file's count need not be invented. I would leave it.
- **Its inner comment is untrue already**, by the same fault. Its last clause says that no figure is known when the summary is taken. The test's own input is a whole file of 20 features with a checked identity, so the row count is known there.

It should change with the other comment. One line becomes one line.

OLD (found once, as a whole line):

```
        // "<N> rows"/"<N> partition(s)" figure, because none is known when the summary is taken.
```

NEW:

```
        // "<N> rows"/"<N> partition(s)" figure: the sentence is one fixed text for both scopes.
```

No code line, no assertion and no shown string changes. No new line is longer than the lines it joins.

**Left as it is:** the shown string itself still says "containing the selected rows", which is my F8 and outside this order.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
