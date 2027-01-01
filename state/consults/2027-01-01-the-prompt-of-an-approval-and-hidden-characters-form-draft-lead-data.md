DRAFT READY. I recommend way (b): the three rows are cleaned, and a line says how many hidden characters the path holds. Can a person be brought to approve another place today? Yes by the code, when the mark stands in a parent folder's name. How a real terminal draws such a mark is not shown.

REPORT PATH: state/consults/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-form-draft-lead-data.md

For the custodian. I ran nothing and wrote no file; everything is from reading the two checkouts.

1. **Question 1, for the human through the advisor:** way (b), and the words of its two new lines (section 1).
2. **Question 2, grade:** does S3 stand? The node calls a mark in the last part the safe side, and that is right. A mark in a parent folder has no such safety: the typed name is clean and is accepted.
3. **Question 3:** is the row with the name to type cleaned (drafted), or left exact (way (e))?
4. **Question 4:** the refusal of a wrong name still says "exactly" before a cleaned name. I leave its words alone. Is that right?
5. **Question 5:** if the limitation proposed by the earlier form is on main by then, its sentence on the prompt becomes untrue. Who words the change?
6. **Differs from the node:** the person has not always set these texts. The parent folder is resolved through links, so the row can show a name they never typed.
7. **Differs from the node:** control characters can arrive too, in a part of the path that the audit record replaces by a token. The reviewer's earlier form gate saw this.
8. **Differs from the node:** its statement that the prompt shows the exact name ends with this piece.
9. The plan node has `needs_human` as none, while its summary sends the piece to the human.
10. **Not checked:** how any terminal draws, breaks or copies these characters; folder names with U+200E on any system; U+202E in names on macOS and Linux; the CI of pull request 556.
11. Way (b) does not end misreading. U+200B and letters that look alike are outside the 79.

# The approval prompt shows its hidden characters: full preregistration

- **Node:** `the-prompt-of-an-approval-shows-direction-marks-in-three-of-its-rows` (kernel-protocol, S3).
- **Authority:** ADV-2027-01-01-35 item 8. The human's answer to section 1 is still owed.
- **Drafted by:** lead-data. Records read on main at b6c68212. Code read at f76b5aad, the unmerged head of pull request 556. Nothing was run.
- **Built after** that piece has merged. What is taken from its head is read again at the real base (section 6).
- **Committed before any code,** and not before the human's answer. Append-only once committed. An amendment made after a result says so in its first line.

## 0. Disclosure

**Reuse lookup** (run by the custodian): "No prior art recorded", three times.

"Hidden characters" are the 79 of `is_hidden` in `kernel/src/shown.rs`: 65 control characters, 12 direction marks, U+2028 and U+2029. An escape such as `\u{202e}` stands for one character, also inside a Windows path, where it is no folder.

### 0.1 Every row of the prompt

`ApprovalPrompt::render`, `kernel/src/permission/approval.rs`. "The 14" are the direction marks with U+2028 and U+2029.

| Row | Text comes from | Who can set it | Refused before the prompt | Can still arrive |
|---|---|---|---|---|
| title, `operation`, `class`, `reversibility` | constants | nobody | – | none |
| `source`, name | `--name` | the person | all but ASCII letters, digits, `-`, `_`, `.` (`dataset_logical_uri`) | none |
| `source` and `style`, hashes | computed | nobody | – | none |
| `destination` | the last part from `--out`; the parent as the system resolves it, links followed (`resolve_destination`) | the person; for the parent, also whoever made the folder or the link | control characters in the normalized path (`no_control`, intent record) | the 14; a control character in a part that normalizing replaces by a token |
| `grantor`, name | `USERNAME`, `USER` or `LOGNAME` | whoever sets the environment | control characters (`no_control` on the principal, the same person here) | the 14 |
| `grantor`, expiry | a number | `--grant-ttl` | – | none |
| columns line | the file's column names | whoever made the file | cleaned by `shown_text` | none |
| warning, instruction, `> ` | constants | nobody | – | none |
| name to type | the last part of `--out` | the person | as `destination` | as `destination` |

So three rows are open, as the earlier form says. Its list of what passes leaves out the token case.

### 0.2 Every way to the prompt or round it

One function compares on all three ways: `approval::check`. It trims white space from the answer and compares it with the exact last part of the resolved path.

| Way | Prompt shown | Answer | Effect of a hidden character today |
|---|---|---|---|
| `StdinApproval` | yes, on stderr | the line typed | In the last part: typing what is seen is refused; the exact name is accepted. In a parent: no effect on the check |
| `PreNamedApproval` (`--approve`) | no | the argument | The same comparison, and nothing shows the path before the publish |
| `ShellPickerApproval` (the app's Save dialog) | no; it ignores the prompt | the last part of the picked path | None: both sides hold the same name |

On every way, a last part that begins or ends with U+2028 or U+2029 is refused always. `str::trim` takes these two off the answer and not off the name. This stays.

### 0.3 What goes wrong today

**Case P, a mark in a parent folder.** `D:\maps` holds two folders: `public`, and `\u{202e}cilbup\u{202c}`. The person names `D:\maps\latest\parcels-2026`, and `latest` is a link to the second. The row holds:

```
destination    \\?\D:\maps\\u{202e}cilbup\u{202c}\parcels-2026
```

A terminal that obeys the marks draws it as:

```
destination    \\?\D:\maps\public\parcels-2026
```

The person reads `public` and types `parcels-2026`. That is the exact name, so `check` approves. The grant was minted from the same `--out`, so it agrees. The bundle goes to the folder that was not read.

With a folder `public\u{200e}` no reordering is needed. A terminal that draws U+200E as nothing is enough.

So **yes: by the code, a person can be brought to approve a place that is not the one they read.** Three things are needed: a folder or link made so, a person who names a path through it, and a terminal that draws it so. The third is not shown. Typing one such prompt in each system's terminal would show it.

At the command line, neither the typed name nor the grant tells `A/parcels` from `B/parcels` (`kernel/PERMISSION-BOUNDARY.md`, "Grant and approval are different questions"). On the interactive way the destination row is the only thing that does.

**Case N, a mark in the last part.** `D:\maps\parcels\u{200e}2026`. The person reads and types `parcels2026`, and it is refused. That is the safe side. A name copied out of the terminal may keep the mark and be accepted; this is not shown.

## 1. The page for the human

**What a hidden character is.** A folder's name can hold characters that draw nothing, or that turn the order of the letters round. You do not see them. The computer does.

**What can happen today.** You publish from the command line. The prompt shows where the bundle goes and asks you to type the last name in that path. If a folder further up holds hidden characters, the path can look like another folder. The name you type is right, so it is accepted, and the bundle goes where you did not mean. This cannot be undone. We read this in the code; we did not try it in a terminal.

**Before, as a terminal can draw it, and after:**

```
destination    \\?\D:\maps\public\parcels-2026

destination    \\?\D:\maps\�cilbup�\parcels-2026
               [P6 placeholder] hidden characters in this path, each shown as �: 2
```

**If the name you must type holds one too, one more line:**

```
               [P6 placeholder] the name to type holds one: typed as shown, it is refused; the exact name is the last part of the path you gave
```

**What it costs.** An honest folder name in Arabic or Hebrew can hold such a mark and then shows �. A name that holds one can no longer be copied from the prompt. Letters that look alike, and some other invisible characters, can still mislead. The app does not change.

**The question.** Shall the prompt show � and these two lines? Yes, yes with your own words, or no: then nothing changes and a limitation says so.

## 2. The ways

Only the rows that differ are shown. Case P is as in 0.3; case N is `D:\maps\parcels\u{200e}2026`.

**(a) Clean the three rows, say nothing.**
```
P  destination    \\?\D:\maps\�cilbup�\parcels-2026
N  destination    \\?\D:\maps\parcels�2026
N  Type the destination's name to approve, or anything else to refuse: parcels�2026
```
In P the false reading ends. In N the prompt asks for a name that it then refuses, and does not say why.

**(b) Clean the three rows and say so.** As (a), with these rows under `destination`:
```
P                 [P6 placeholder] hidden characters in this path, each shown as �: 2
N                 [P6 placeholder] hidden characters in this path, each shown as �: 1
N                 [P6 placeholder] the name to type holds one: typed as shown, it is refused; the exact name is the last part of the path you gave
```

**(c) Refuse before the prompt.** No prompt; one line instead:
```
[publish] [P6 placeholder] refused: the destination's path holds hidden characters: 2. Nothing was created
```
If only the last part is checked, case P stays open, and that is the case that matters. If every part is checked, each bundle under an honest folder name with a mark is refused.

**(d) Change nothing.** The prompt is as today. A limitation names the three rows.

**(e) As (b), but the name to type stays exact.** The name can still be copied. A mark can still draw a false name on the row that says what to type; that false name, typed, is refused.

| | (a) | (b) | (c) | (d) | (e) |
|---|---|---|---|---|---|
| Approved that was refused before | no | no | no | no | no |
| Refused that was approved before | no, for the same answer; a name copied from the row no longer works | as (a) | yes | no | no |
| Who meets it in ordinary use | a person whose own bundle name holds a mark | the same, and is told where the exact name is | anyone with an Arabic or Hebrew folder name that holds a mark | nobody | nobody |
| `--approve` | unchanged | unchanged | refused too, if the check stands in `boundary::execute` | unchanged | unchanged |
| The app's export | unchanged | unchanged | as above | unchanged | unchanged |
| Lines, files (estimate) | 230, 4 | 290, 4 | 280, 7 | 6, 1 | 280, 4 |

**Recommended: (b).** It closes case P at the one row that tells two places apart, and it refuses no honest folder. Unlike (a), it never asks for a name without saying that the shown form fails. Unlike (e), it leaves no raw mark on the surface.

## 3. What this form may and may not claim

- On the interactive prompt, no hidden character reaches the terminal, and the path's count of them is printed.
- Not that a path can no longer mislead. U+200B and other characters that draw nothing outside the 79, letters that look alike, right-to-left letters, and a long path that wraps all stay. A folder `public\u{200b}` can still read as `public`.
- Not for `--approve`: it prints no prompt before or after. Nor for the finished bundle's row, which stays raw because scripts read it.
- Not that a terminal was seen to draw any of this.
- No figure of speed. No wire change. No ADR is amended.

## 4. The change

**4.1** `render` passes `destination_display`, `grantor` and `confirmation_phrase` through `shown_text`, each by itself. The fields keep the exact text, so `check` compares as today. The other rows are not passed through; by 0.1 they cannot hold a hidden character.

**4.2** Directly under `destination`, indented to its text, `render` adds:
- the count line, when the path holds at least one hidden character. The number is over the whole path, its last part included;
- the second line, when the name to type holds one.

With none, the prompt is byte for byte today's.

**4.3** The count compares the path with its cleaned form, character by character. `shown_text` writes one character for one, so this needs no second list, no new `pub` item and no new type.

**4.4** The grantor gets no line of its own: nothing of it is typed.

**4.5** The two lines carry `[P6 placeholder]` in this draft. Nothing is built before the human has answered. The mark goes when they have approved or replaced the words.

**4.6 Why the second line is true.** The shown form holds U+FFFD where the exact name holds a hidden character, so the two are never equal. `resolve_destination` takes the last part from the path that was given, unchanged. The line does not promise that the exact name is accepted: one that begins or ends with U+2028 or U+2029 is refused (0.2).

**4.7 Comments and records.**
- The doc of `destination_display` gains the replacement.
- `shown.rs`: the list "Left raw" loses "the approval prompt's rows other than the columns line". The paragraph on who calls gains `ApprovalPrompt::render`, for these three rows, and says why the other rows need no call. The rest of the list stays.
- `kernel/README.md`, owner's index: the row on the permission boundary gains P1 and C1, the list of forms gains this form, and "Last verified at" names them.
- `KNOWN-LIMITATIONS.md`: item 66 speaks of the columns line and stays true. The limitation that the earlier form proposes says that these three rows print their text as it is. If it is on main by then, that sentence changes in the advisor's words.

**4.8 The cost of ADV-2027-01-01-35 item 5 changes.** The refusal of a wrong name still shows a cleaned name and calls it exact. Until now the prompt showed the exact one. Afterwards it does not; it says so, and says where the exact name is. With `--approve` the cost stays as it was ruled.

**4.9 The audit record is unchanged.** The intent record holds the normalized path with its marks, exactly. A refused attempt ends as `refused`, `ApprovalRefused`, `interactive`. What was typed is not recorded, before or after, and neither is the new line.

## 5. Tests

Every test compares with literals. Each mutation is applied alone, seen red by name, and reverted.

| # | Test | Asserts | Before | Mutation that turns it red |
|---|---|---|---|---|
| P1 | `a_parent_folders_hidden_characters_are_replaced_and_counted` | the whole prompt for `D:/maps/\u{202e}cilbup\u{202c}/parcels-2026`; count 2; no second line | red | `render` prints the destination raw. Second: the second line printed whenever the count is above zero |
| P2 | `a_hidden_character_in_the_name_to_type_is_replaced_and_said` | the whole prompt for `D:/maps/parcels\u{200e}2026`; both lines | red | `render` prints the name raw |
| P3 | `the_grantors_row_is_printed_without_its_hidden_characters` | the row for `os-user some\u{202e}one`; no added line | red | `render` prints the grantor raw |
| P4 | `a_prompt_without_hidden_characters_is_as_it_was` | the whole prompt for a path with Hebrew letters, an accent and a space | green | the count line printed at zero |
| C1 | `the_prompt_shows_a_parent_folders_hidden_character_and_the_plain_name_approves` | the real program; parent `maps\u{202e}x`, last part `bundle`; `bundle` typed; the end of the destination row, the count line under it, the bundle in that folder | red | `boundary::execute` fills `destination_display` with the cleaned text, so the count line is lost |
| C2 | `a_name_with_a_hidden_character_is_refused_as_shown_and_approved_as_given` | the real program; last part `bundle\u{202e}x`; the name row; `bundle\u{fffd}x` and `bundlex` refused with no bundle; the exact name approved, typed and by `--approve` | red, at the name row | `check` compares with the cleaned name |

P1 to P4 stand in `approval.rs`, C1 and C2 in `kernel/tests/publish_cli.rs`. C1 and C2 compare the destination row at its end alone, because the temporary folder differs by machine, and they need a temporary folder without hidden characters.

**No existing test changes.** Those nearest all use clean paths:
- `the_prompt_shows_class_reversibility_source_hash_destination_and_style`
- `the_prompt_prints_the_columns_line_once_above_the_warning`
- `a_hostile_column_name_reaches_the_prompt_with_its_hidden_characters_replaced`
- `the_interactive_approval_requires_the_destination_name_and_refuses_everything_else`

No ruling read here allows an edit to one, so a needed edit is a stop.

## 6. Predictions and stops

**Predicted.** P1 to P3, C1 and C2 red before; all six green after; every existing test green with no edit.

**Does not change.** `check`, the trim, the grant, both records, every refusal's words, exit codes, stdout, the columns line, `--approve`, the app, SKP, the bundle.

**Read again at the real base:** `shown_text` is `pub` and writes one character for one; the words of "Left raw"; the earlier piece's test `the_audit_log_row_prints_its_path_without_hidden_characters` is green on every system in CI, since C1 and C2 need the same kind of name.

**The build stops, and the custodian is told, if**
- anything is approved that was refused before, or `check` would have to change;
- the human's answer is not (b): the form is then drafted again, not amended;
- an existing test needs an edit;
- the change needs `protocol/`, `engine/`, the shell, a manifest or a lock file;
- a test called red is green on the code before, P4 is red there, or a mutation leaves its test green;
- a system refuses the names of C1 or C2;
- a second program is found that prints `render`, or the ceiling of section 7 is reached.

**The way is wrong if** a hidden character reaches the terminal by the prompt after the change, or a path with none gains a line.

## 7. Instruments and scope

`cargo test --locked -p spatial-kernel`, whole, once at the head; the two test files by name while building; the repository's format and lint checks. Assertions only, no measurement.

| File | Added + removed, estimate |
|---|---|
| `kernel/src/permission/approval.rs` | 150 |
| `kernel/tests/publish_cli.rs` | 120 |
| `kernel/src/shown.rs` | 12 |
| `kernel/README.md` | 8 |
| **Sum** | **290 lines, 4 files** |
| `KNOWN-LIMITATIONS.md`, only under 4.7 | 6 |

**Ceiling:** 350 lines and 5 files, by `git diff --numstat origin/main...HEAD`, added plus removed, without this form.

**Systems.** No code here depends on the system. What differs:
- the `\\?\` prefix stands on Windows alone;
- macOS and Linux allow control characters in names, and the record refuses most of them;
- macOS resolves the temporary folder to another spelling, which the comparison at the row's end allows for;
- each terminal draws in its own way.

**Operator's part:** none is needed for the tests. Typing one prompt in a real terminal would show what 0.3 leaves open; the advisor says whether that is wanted.

## 8. Block on sight

1. A change to `check`, to `confirmation_phrase` or to what `boundary::execute` puts in a field.
2. A second list of the 79, or a new `pub` item.
3. The whole prompt passed through `shown_text`: its line ends would go.
4. A changed byte in the columns line, the warning or the instruction.
5. A new word on the prompt that the human has not approved.
6. A new line on a prompt whose path holds no hidden character.
7. A test that compares with the output of `shown_text` or `render`.

## 9. Gates, posture, the three rules

Both form gates, the human's answer, then both build gates.

**Asked of the architect:** does the count line belong in `render`, or with the program? Is (b) right over (e)? Does 4.8 leave a refusal that misleads?

**Asked of the reviewer:** is table 0.1 whole? Is case P right, step by step, at the code? Is each clause of the two new lines true for every path that can arrive? Can each mutation turn its test red?

**Posture, the drafter's reading; each gate gives its own.**
- (a) docs/09: changes. What a person reads before approving an act that cannot be undone is different for a path with hidden characters. Who may publish, what must be typed and what is logged stay.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing, because no listener, ticket or origin check is touched.
- (c) What the page may call: changes nothing, because no command, message or permission of the page is touched.

**The human's three rules of 2026-12-17.**
- An operation says which records it will use: no button or operation is added, and the prompt says as much of the records as today.
- Scrolling changes no control: there is none here.
- Opening a tool never moves the map: no tool and no map is here.

## 10. Amendments

None.

Refusals: no call was refused by a hook or a check. One read failed on a file name I had guessed (`docs/09_Security.md`); the file is `docs/09_Security_and_Privacy.md`, and I read it whole.

---

*Filed by the custodian as the lead-data gave it, unchanged.*
