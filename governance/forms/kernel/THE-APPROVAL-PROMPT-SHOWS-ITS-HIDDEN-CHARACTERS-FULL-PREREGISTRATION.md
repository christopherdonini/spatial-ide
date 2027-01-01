# The approval prompt shows its hidden characters: full preregistration

- **Node:** `the-prompt-of-an-approval-shows-direction-marks-in-three-of-its-rows` (kernel-protocol, S2 by ADV-2027-01-01-42).
- **Authority:** ADV-2027-01-01-35 item 8, with its ground replaced by ADV-2027-01-01-40 item 1. The way is the human's to say (ADV-2027-01-01-40 item 3); way (b) is the proposal that both form gates read. Section 1 is a proposal for the advisor's draft to the human and is not what they are sent.
- **Drafted by:** lead-data. Records read on main at b6c68212. Code read at f76b5aad, the unmerged head of pull request 556. The drafter ran nothing; the tester's pictures and the reviewer's form gate ran the prompt and the publish.
- **Form gates, 2027-01-01:** the architect and the reviewer, each PASS WITH NOTES with nothing blocking. Their pairs are entered as ADV-2027-01-01-44 rules. The custodian's joins change no order: this line, the place of "This stays." in 0.2, the number in way (c), which follows the new case P, the last two sentences of 4.8, 4.10, the sentence on the helper for a link in section 5, and the estimates of section 7. Entered after them by ADV-2027-01-01-45: test P5, and that the words are built without a placeholder mark once the human has approved them (ADV-2027-01-01-46).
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

On every way, a last part that begins or ends with white space is refused always. `str::trim` takes it off the answer and not off the name. Of the hidden characters these are U+2028, U+2029 and, where a token lets one through, a control character that is white space. This stays. `publish_unguarded` is public and asks nothing; only tests call it.

### 0.3 What goes wrong today

**Case P, a mark in a parent folder.** `D:\maps` holds two folders: `public`, and `public\u{200e}`. The person names `D:\maps\latest\parcels-2026`, and `latest` is a link to the second. The row holds:

```
destination    \\?\D:\maps\public\u{200e}\parcels-2026
```

One version of Windows Terminal drew it as:

```
destination    \\?\D:\maps\public\parcels-2026
```

The person reads `public` and types `parcels-2026`. That is the exact name, so `check` approves. The grant was minted from the same `--out`, so it agrees. The bundle goes to the folder that was not read.

A folder `\u{202e}cilbup\u{202c}` is approved the same way (run); it read as `public` in neither terminal tried. The classic console shows a trace of U+200E.

So **yes: by the code, a person can be brought to approve a place that is not the one they read.** Three things are needed: a folder or link made so, a person who names a path through it, and a terminal that draws it so. The third was seen for U+200E in one version of Windows Terminal on one machine, and nowhere else. The publish was run: the bundle landed in the folder that was not read.

At the command line, neither the typed name nor the grant tells `A/parcels` from `B/parcels` (`kernel/PERMISSION-BOUNDARY.md`, "Grant and approval are different questions"). On the interactive way the destination row is the only thing that does, when the grant is made from the same `--out`, as it is without `--grant-destination`.

**One limit, entered by ADV-2027-01-01-40 item 7, run by the reviewer's form gate:** with `--grant-destination <folder>` given by itself the grant is checked against the resolved place. It refuses case P before the prompt when the folder given is the one the person means. When the link itself is given, it does not.

**Case N, a mark in the last part.** `D:\maps\parcels\u{200e}2026`. The person reads and types `parcels2026`, and it is refused. That is the safe side. A name copied out of the terminal may keep the mark and be accepted; this is not shown.

## 1. The page for the human

**What a hidden character is.** A folder's name can hold characters that draw nothing, or that turn the order of the letters round. You may not see them. The computer does.

**What can happen today.** You publish from the command line. The prompt shows where the bundle goes and asks you to type the last name in that path. If a folder further up holds hidden characters, the path can look like another folder. The name you type is right, so it is accepted, and the bundle goes where you did not mean. This cannot be undone. We saw such a path drawn like the plain folder in one version of Windows Terminal, and the bundle went to the other folder.

**Before, as one version of Windows Terminal drew it, and after:**

```
destination    \\?\D:\maps\public\parcels-2026

destination    \\?\D:\maps\public�\parcels-2026
               [P6 placeholder] hidden characters in this path replaced by �: 1
```

**If the name you must type holds one too, one more line:**

```
               [P6 placeholder] the name to type holds at least one: typed as shown, it is refused; the exact name is the last name in the path you gave
```

**What it costs.** An honest folder name in Arabic or Hebrew can hold such a mark and then shows �. A name that holds one can no longer be copied from the prompt. Letters that look alike, and some other invisible characters, can still mislead. The app does not change.

**The question.** Shall the prompt show � and these two lines? Yes, yes with your own words, or no: then nothing changes and a limitation says so.

## 2. The ways

Only the rows that differ are shown. Case P is as in 0.3; case N is `D:\maps\parcels\u{200e}2026`.

**(a) Clean the three rows, say nothing.**
```
P  destination    \\?\D:\maps\public�\parcels-2026
N  destination    \\?\D:\maps\parcels�2026
N  Type the destination's name to approve, or anything else to refuse: parcels�2026
```
In P the false reading ends. In N the prompt asks for a name that it then refuses, and does not say why.

**(b) Clean the three rows and say so.** As (a), with these rows under `destination`:
```
P                 [P6 placeholder] hidden characters in this path replaced by �: 1
N                 [P6 placeholder] hidden characters in this path replaced by �: 1
N                 [P6 placeholder] the name to type holds at least one: typed as shown, it is refused; the exact name is the last name in the path you gave
```

**(c) Refuse before the prompt.** No prompt; one line instead:
```
[publish] [P6 placeholder] refused: the destination's path holds hidden characters: 1. Nothing was created
```
If only the last part is checked, case P stays open, and that is the case that matters. If every part is checked, each bundle under an honest folder name with a mark is refused.

**(d) Change nothing.** The prompt is as today. A limitation names the three rows.

**(e) As (b), but the name to type stays exact.** The name can still be copied. A mark can still draw a false name on the row that says what to type; that false name, typed, is refused.

**(f) As (b), but each hidden character is written as its code point,** named by the architect's form gate. It alone tells apart two folders that differ only in which marks they hold. It needs a second display rule beside `shown_text`, so it is not preferred.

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

- On the interactive prompt, no hidden character of a text it shows reaches the terminal, and the number replaced in the path is printed.
- Not that a path can no longer mislead. U+200B and other characters that draw nothing outside the 79, letters that look alike, right-to-left letters, and a long path that wraps all stay. A folder `public\u{200b}` can still read as `public`.
- Not for `--approve`: it prints no prompt before or after. Nor for the finished bundle's row, which stays raw because scripts read it.
- Not that any terminal but one version of Windows Terminal was seen to hide a mark, nor that a turned name was seen to read as another.
- Not that a path without the count line holds nothing hidden: the line counts the 79 alone.
- Not that two paths always look different: two that differ only in which of the 79 they hold give the same row and the same count, and a name can hold � itself.
- Not that the bundle lands at the path shown: the publish uses the path as given, again, after the answer. A link changed while the prompt waits, or a last part that ends in a full stop on Windows, lands elsewhere, and the audit record names the path shown.
- Nor that the number equals the marks seen: a U+FFFD of the path's own is not counted.
- No figure of speed. No wire change. No ADR is amended.

## 4. The change

**4.1** `render` passes `destination_display`, `grantor` and `confirmation_phrase` through `shown_text`, each by itself. The fields keep the exact text, so `check` compares as today. The other rows are not passed through; by 0.1 they cannot hold a hidden character.

**4.2** Directly under `destination`, indented to its text, `render` adds:
- the count line, when the path holds at least one hidden character. The number is over the whole path, its last part included;
- the second line, when the name to type holds one.

With none, the prompt is byte for byte today's.

**4.3** The count compares the path with its cleaned form, character by character. `shown_text` writes one character for one, so this needs no second list, no new `pub` item and no new type.

**4.4** The grantor gets no line of its own: nothing of it is typed.

**4.5** The text for the human (ADV-2027-01-01-46) asks them to approve the words of the two lines and of the refusal as they stand there. Nothing is built before they have answered. The lines are built without the mark `[P6 placeholder]`, which they carry in the pictures of this form alone.

**4.6 Why the second line is true.** The shown form holds U+FFFD where the exact name holds a hidden character, so the two are never equal. `resolve_destination` takes the last part from the path that was given, unchanged. The line does not promise that the exact name is accepted: one that begins or ends with white space is refused (0.2).

**4.7 Comments and records.**
- The docs of `destination_display`, `confirmation_phrase` and `grantor` say that the field keeps the exact text, that `render` replaces and counts, and that a surface which shows a field itself must do the same. The module doc's sentence on a stale `--approve` gains its limit: at the command line, with the grant made from the same `--out`, nothing catches a moved parent folder.
- `shown.rs`: the list "Left raw" loses "the approval prompt's rows other than the columns line". The paragraph on who calls gains `ApprovalPrompt::render`, for these three rows, and says why the other rows need no call. The rest of the list stays.
- `kernel/README.md`, owner's index: the row on the permission boundary gains P1 and C1, the list of forms gains this form, and "Last verified at" names them.
- `KNOWN-LIMITATIONS.md`: item 66 speaks of the columns line and stays true. The limitation that the earlier form proposes says that these three rows print their text as it is. If it, or the item ruled for this prompt, is on main by then, this piece changes it in the advisor's words.

**4.8 The cost of ADV-2027-01-01-35 item 5 changes.** The refusal of a wrong name shows a cleaned name and no longer calls it exact. Until now the prompt showed the exact one, and ADV-2027-01-01-35 item 5 rests on that, so the advisor rules this cost again. Afterwards it does not; it says so, and says where the exact name is. With `--approve` the refusal has the same words, and no prompt stands above them. The new ruling is ADV-2027-01-01-44 item 4.

**4.9 The audit record is unchanged.** The intent record holds the normalized path with its marks, exactly. A refused attempt ends as `refused`, `ApprovalRefused`, `interactive`. What was typed is not recorded, before or after, and neither is the new line.

**4.10 The refusal's words,** the `Display` of `ApprovalRefused` in `kernel/src/permission/error.rs` (ADV-2027-01-01-44 item 4). ``Expected exactly `{expected}` `` becomes ``Expected the last name in the destination's path, `{expected}` ``; ``the exact phrase `{expected}` `` becomes ``the last name in the destination's path, `{expected}` ``. Both are true of the raw and of the cleaned form, and of a name with white space at an edge. They stand in the text that the human is asked to approve, as the two lines do, and carry no mark. Test P5 holds both.

## 5. Tests

Every test compares with literals. Each mutation is applied alone, seen red by name, and reverted.

| # | Test | Asserts | Before | Mutation that turns it red |
|---|---|---|---|---|
| P1 | `a_parent_folders_hidden_characters_are_replaced_and_counted` | the whole prompt for `D:/maps/\u{202e}cilbup\u{202c}/parcels-2026`; count 2; no second line | red | `render` prints the destination raw. Second: the second line printed whenever the count is above zero |
| P2 | `a_hidden_character_in_the_name_to_type_is_replaced_and_said` | the whole prompt for `D:/maps/parcels\u{200e}2026`; both lines | red | `render` prints the name raw |
| P3 | `the_grantors_row_is_printed_without_its_hidden_characters` | the row for `os-user some\u{202e}one`; no added line | red | `render` prints the grantor raw |
| P4 | `a_prompt_without_hidden_characters_is_as_it_was` | the whole prompt for a path with Hebrew letters, an accent, a space and a U+FFFD of its own | green | the count line printed at zero. Second: the number taken from the U+FFFD in the cleaned row |
| P5 | `a_refused_approval_names_the_last_name_and_never_calls_it_exact` | both sentences of `ApprovalRefused`, whole, each as a literal: for a wrong name and for input that ended | red | the old words "Expected exactly" put back. Second: the old words "the exact phrase" put back |
| C1 | `the_prompt_shows_a_parent_folders_hidden_character_and_the_plain_name_approves` | the real program; `--out` through a link to the parent `maps\u{202e}x`, last part `bundle`; `bundle` typed; the end of the destination row, which names the folder behind the link; the count line under it; the bundle in that folder; the intent record's destination, which ends with the exact marked folder and name (4.9) | red | `boundary::execute` fills `destination_display` with the cleaned text, so the count line is lost |
| C2 | `a_name_with_a_hidden_character_is_refused_as_shown_and_approved_as_given` | the real program; last part `bundle\u{202e}x`; the name row; `bundle\u{fffd}x` and `bundlex` refused with no bundle; the exact name approved, typed and by `--approve`, each in its own folder | red, at the name row | `check` compares with the cleaned name |

P1 to P4 stand in `approval.rs`, P5 in `error.rs` beside the two sentences, C1 and C2 in `kernel/tests/publish_cli.rs`. C1 and C2 compare the destination row at its end alone, because the temporary folder differs by machine, and they need a temporary folder without hidden characters. `project_reopen.rs` has a helper for a link that needs no privilege on Windows.

**No existing test changes.** Those nearest all use clean paths:
- `the_prompt_shows_class_reversibility_source_hash_destination_and_style`
- `the_prompt_prints_the_columns_line_once_above_the_warning`
- `a_hostile_column_name_reaches_the_prompt_with_its_hidden_characters_replaced`
- `the_interactive_approval_requires_the_destination_name_and_refuses_everything_else`

No ruling read here allows an edit to one, so a needed edit is a stop.

## 6. Predictions and stops

**Predicted.** P1 to P3, P5, C1 and C2 red before; all seven green after; every existing test green with no edit.

**Does not change.** `check`, the trim, the grant, both records, every other refusal's words, exit codes, stdout, the columns line, `--approve`, the app, SKP, the bundle.

**Read again at the real base:** `shown_text` is `pub` and writes one character for one; the words of "Left raw"; the earlier piece's test `the_audit_log_row_prints_its_path_without_hidden_characters` is green on every system in CI, since C1 and C2 need the same kind of name.

**The build stops, and the custodian is told, if**
- anything is approved that was refused before, or `check` would have to change;
- the human's answer is not (b): the form is then drafted again, not amended;
- what is read again at the real base is not as this form states;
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
| `kernel/tests/publish_cli.rs` | 145 |
| `kernel/src/shown.rs` | 12 |
| `kernel/README.md` | 8 |
| `kernel/src/permission/error.rs` | 24 |
| `KNOWN-LIMITATIONS.md`, under 4.7 | 6 |
| **Sum** | **345 lines, 6 files** |

**Ceiling:** 350 lines and 6 files, by `git diff --numstat origin/main...HEAD`, added plus removed, without this form.

**Systems.** No code here depends on the system. What differs:
- the `\\?\` prefix stands on Windows alone;
- macOS and Linux allow control characters in names, and the record refuses most of them;
- macOS resolves the temporary folder to another spelling, which the comparison at the row's end allows for;
- each terminal draws in its own way.

**Operator's part:** none is needed for the tests. The tester has drawn the prompt in two terminals (ADV-2027-01-01-42).

## 8. Block on sight

1. A change to `check`, to `confirmation_phrase` or to what `boundary::execute` puts in a field.
2. A second list of the 79, or a new `pub` item.
3. The whole prompt passed through `shown_text`: its line ends would go.
4. A changed byte in the columns line, the warning or the instruction.
5. A new word on the prompt that the human has not approved, or the mark [P6 placeholder] left in the build.
6. A new line on a prompt whose path holds no hidden character.
7. A test whose expected text is made by `shown_text` or `render`.
8. An edit to an existing test, or `shown_text` called in an error, a `Display` or `boundary::execute`.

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

### Amendment 1, 2027-01-01: two tests hold more, after the build gate of the reviewer

*Class 4, a mutation added after a gate finding, and with it class 1, post-result: written after both build gates at dae453bdb838e3278003302c48499d492abf5a65 were read, and before any line that it orders. Ordered by ADV-2027-01-01-59 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-59-the-approval-prompt-after-both-build-gates.md`), items 4 and 5, on the findings F1 and F2 of `state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-build-gate-reviewer.md`.* No sentence above is edited; where this amendment differs, it holds. No line of product code changes with it, and no word that a person reads.

**1. P1,** `a_parent_folders_hidden_characters_are_replaced_and_counted`. Its path is `D:/maps/\u{202e}cilbup\u{202c}\u{85}/parcels-2026`: a control character stands directly beside a direction mark. The count is 3; there is no second line. Before the change it is red for the same reason as in section 5: the path stands there as it is. Two mutations are added, each alone: hidden characters that stand side by side are counted once; control characters are left out of the count. Each gives 2 where the test wants 3. Both mutations that section 5 names for P1 stay.

**2. P4,** `a_prompt_without_hidden_characters_is_as_it_was`. The U+FFFD of its own moves from the parent folder into the last name, and the name to type is that name: `D:/maps/\u{5de}\u{5e4}\u{5d4} Z\u{fc}rich/parcels\u{fffd}2026`. It is green before and after the change, as in section 5. One mutation is added: the second line is printed when the name as shown holds a U+FFFD. Both mutations that section 5 names for P4 stay.

**3. When a pair does not hold.** A pair that is not green on the unchanged code of the head, or not red under a mutation named here, is taken out again, and the advisor is told.

**4. Size.** Three lines added and one removed or about it, in `approval.rs`, a file that section 7 has. The ceiling stays.

### Amendment 2, 2027-01-01 (post-result, closing): pull request 558 at b602e26571c694b817bb9a318d5af328731c8076

*Class 1, post-result. It opens no gate route. Ordered by ADV-2027-01-01-59 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-59-the-approval-prompt-after-both-build-gates.md`).* No sentence above is edited.

**1. Size.** 238 lines added plus removed (220 and 18) in six files, against main as taken in, 17d7f2abe, without this form. The ceiling of section 7 is 350 lines and six files. No file passes its own line of the table there by more than a third: `approval.rs` 98 of 150, `publish_cli.rs` 96 of 145, `error.rs` 28 of 24, `shown.rs` 6 of 12, `kernel/README.md` 6 of 8, `KNOWN-LIMITATIONS.md` 4 of 6.

**2. The gates.** None without a pass in all. Both form gates and both build gates ended PASS WITH NOTES, nothing blocking; the build gates at dae453bdb (`state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-build-gate-architect.md`, `state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-build-gate-reviewer.md`). The narrow read of the later commits by the reviewer, at b602e2657, ended PASS with no finding (`state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-tests-main-and-words-narrow-read-reviewer.md`).

**3. After the build gates.** 84bd2a7e0, the two tests of Amendment 1; 6ba472136, the words: the reviewer's four pairs for limitation 135 and the architect's pair for the module comment of `approval.rs` (ADV-2027-01-01-59 items 2 and 3). Main was taken in twice, at 0dd4e9207 without a conflict and at b602e2657 with one, in `KNOWN-LIMITATIONS.md`, where the file is main's with this branch's item 135. No line of product code changed but that comment.

**4. Amendment 1 is carried out.** P1 was red on the code from before the piece and P4 green there; both are green at the head. Each of the seven mutations that the two tests now name was seen red by name (`state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-tests-main-and-words-worker-report.md`). No pair had to be taken out (its item 3).

**5. The kernel's tests, whole:** 691 passed, none failed, 60 ignored, at 6ba472136; `kernel/`, `engine/`, `protocol/`, `renderer/` and both Cargo files are the same at b602e2657. The lint of the kernel's targets ended 0, with no warning in a file of this piece.

**6. The condition of section 6 on the three systems, and ADV-2027-01-01-59 item 8: met.** Read by name as passed, in the jobs at b602e2657 on Windows (164567384696), macOS (164567384763) and Linux (164567384453): P1 to P5, C1, C2 and `the_audit_log_row_prints_its_path_without_hidden_characters`. So no system refused the names of C1 and C2.

**7. Checks at b602e2657:** all twenty rows completed with success, eleven of them for the pull request.

**8. Not shown:** how a terminal draws the new prompt; a parent folder whose name is not valid Unicode, which by reading shows U+FFFD and is not counted; the app's own export, which does not use this prompt.

**9. Carried on.** To the piece on the changed link: the older comment at the `--approve` arm of `publish-bundle`, the `bundle` row, and `--out` as one bare name, with a test. To a node of its own, S4: a last name with white space at an edge, refused also when typed exactly. To the first light batch after the merge: two comments of `approval.rs`, the one that names `isatty` and the one on a stale `--approve` (ADV-2027-01-01-66 item 3). To the plan: one shared helper for the links that the kernel's tests make.

**10. Holds.** Each hold of this piece was asked for through the machine's script and given back. The floor held at every reading.

docs/09: changes, as wide as items 2, 3 and 6 of the approved ADV-2027-01-01-46 and no wider. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.

### Amendment 3, 2027-01-01: two statements of Amendment 2 do not hold

*Class 3, a correction of references. Ordered by ADV-2027-01-01-72 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-72-two-untrue-statements-on-the-approval-prompts-checks.md`). It opens no gate route.* No sentence above is edited; where this amendment differs, it holds.

**1. What does not hold.**
- **Item 6 of Amendment 2** says that the eight tests were read by name in three jobs at b602e2657. Those jobs, 164567384696, 164567384763 and 164567384453, ran at dae453bdb, the head of the build gates. The two tests of Amendment 1 and both merges of main came after it.
- **Item 7 of Amendment 2** says that all twenty rows at b602e2657 had completed with success. Eighteen had. Both macOS jobs, 164601678217 and 164601670242, had been cancelled, with no machine and no step run.

**2. Why.** The custodian took the ids from an older list of the same pull request and did not compare them with the head.

**3. What is so,** at b602e26571c694b817bb9a318d5af328731c8076, the head read from each job. P1 to P5, C1, C2 and `the_audit_log_row_prints_its_path_without_hidden_characters` were read by name as passed in each of the three logs.

| System | Job | Passed | Failed | Ignored |
|---|---|---|---|---|
| Windows | 164601678210 | 1525 | 0 | 84 |
| Linux | 164601677928 | 1471 | 0 | 111 |
| macOS | 164615154214 (second attempt) | 1471 | 0 | 111 |

The two macOS jobs were run again once, at 15:30Z, by the standing rule for a job that found no machine. Both ended with success. The list of all twenty rows at that head, read again at 15:51Z, shows each completed with success.

**4. The other forms.** The custodian compared the 59 places in the forms changed since 2026-12-30 that name a job with the head of that job. Only these three differ from what their form says.
