VERDICT: PASS WITH NOTES - the approval prompt's rows, at dae453bd, reviewer: lines 232 of 350, files 5 of 6; a hidden character through the prompt no; anything newly approved no; the human's words as approved yes; mutations red 6 of 9 (the form's 5 of 5, my own 1 of 4); blocking findings 0, of them wording alone 0; posture (a) changes (b) changes nothing (c) changes nothing

Reviewed: cut/the-approval-prompt-shows-its-hidden-characters @ dae453bdb838e3278003302c48499d492abf5a65

"Ran" means run by me on Windows, in my own folder. "Read" means code only.

## The fifteen answers

**1. The bounds: kept.** By my script from 3c097753b: 216 added and 16 removed, 5 files.
- approval.rs 96, publish_cli.rs 96, error.rs 28, shown.rs 6, kernel/README.md 6. All are in section 7. Two are over their own estimate (error.rs 28 for 24) or under it; the ceiling is what binds.
- No manifest, lock file, protocol, engine or shell file.
- No removed line lies in a test. Every test change is an addition.

**2. The human's words: the same, character by character.** My script took the quoted parts of items 2 and 3 of the draft and compared them with the product code, with Rust escapes resolved.
- The count line is followed by one space and the number.
- "Expected exactly" and "the exact phrase" stand nowhere in the product code of error.rs.
- No placeholder mark is in approval.rs or error.rs. Those in publish/error.rs are older and not in this diff.

**3. Table 0.1 at HEAD: none of the 79 reaches the terminal by the prompt.**

| Row | State |
|---|---|
| title, operation, class, reversibility, warning, instruction | constants |
| source name | `dataset_logical_uri` in `preflight` allows ASCII letters, digits and three marks |
| hashes, expiry | computed |
| destination, grantor, name to type | `shown_text` in `render` |
| columns line | `shown_text` in `compose_published_columns` |

- Ran: all 14 direction marks and separators in one parent, count 14. The 33 characters U+007F to U+009F in one parent, behind the TEMP token, count 33. No raw one on stderr in any of my 48 cases. The 32 below U+0020 cannot stand in a Windows name; they rest on `is_control`.
- `render` has one product caller, `StdinApproval`. `boundary::execute` is the only place that builds an `ApprovalPrompt`. `PreNamedApproval` and `ShellPickerApproval` ignore the prompt.
- The one other print of a prompt field is the name in `ApprovalRefused`. The program's `main` cleans it, and the app shows its own words for that refusal.

**4. Nothing newly approved, nothing newly refused.** By the diff, `check`, the trim, `confirmation_phrase` and `execute` are untouched. Ran:

| Case | Result |
|---|---|
| mark in a parent, plain name typed | approved |
| mark in the last name: as shown / without it / exact | refused / refused / approved |
| marks in both, exact | approved |
| last name beginning with U+00A0, U+2028 or U+0085, or ending with a space, exact | refused, as the unchanged trim has it |
| own U+FFFD beside a mark: as shown / exact | refused / approved |
| own U+FFFD and no mark: exact / a mark typed in its place | approved / refused |

**5. Each clause: none is untrue in any case tried.**
- Parent alone: count line, no second line. Name alone and both: both lines. Neither: none.
- "typed as shown, it is refused": true always, since the shown form never equals the name.
- The exact name's place: true also for a path ending in slash-dot, a relative path, and a last part that is itself a link. Such a link's own name is asked for, and the publish then refuses because it exists.
- Edge, true but of no help: a name that begins with U+2028 gets the second line, and its exact name is refused too. The form says so in 4.6.
- `--approve` with a wrong name: the refusal is true. With `--approve` given as shown, the refusal repeats what the person gave, and no second line stands above it.

**6. The count: right.** Ran: two marks side by side in the parent and two in the name give 4. An own U+FFFD beside a mark gives 1. A mark in the part the system adds to a relative path gives 1, and 2 with one in the name.

**7. The seven tests: none passes for a wrong reason.**
- Base red is for the form's reasons. P1, P2 and P3 show the raw character on the left side; P5 shows the old words; C1 fails at the row's end; C2 fails at the name row.
- P4 is green on the old `render`, which proves its literal is the old prompt byte for byte. P1 to P3 share that template.
- C1 and C2 would not notice a changed middle of the row; P1 to P4 compare it whole. C1 does not say that the second line is absent; P1 does.
- Leftovers: `workspace` removes the folder with the link in it. I ran the file twice in a row over its own leftovers, green both times. Like their neighbours, neither test has a time limit for the child.

**8. The mutations,** each alone, tree clean after each.

| Mutation | Result |
|---|---|
| P1's second | P1 red |
| P4's second | P4 red |
| P5's second | P5 red, at the second assert |
| C1's | C1 red, at the row under the destination |
| C2's | C2 red, the shown name approved |
| own: `execute` fills `confirmation_phrase` cleaned | C2 red |
| own 1: second line printed when the shown name contains U+FFFD | **green** (F1) |
| own 2: marks side by side counted once | **green** (F2) |
| own 4: control characters left out of the count | **green** (F2) |

The last run of each hold was the unchanged tree, green.

**9. Other systems: nothing established by a run.** ci.txt was not there when I needed it, looked for last at the end.
- By reading: C1 uses the system's separator, a symlink off Windows, and the row's end alone, which covers macOS's other spelling of the temporary folder. The names hold U+202E, which both systems' usual file systems take.
- product-ci-rust.yml has Windows, Ubuntu and macOS entries that run the workspace's tests, so these seven run there.
- `the_audit_log_row_prints_its_path_without_hidden_characters` is green here on Windows, ran by me. I cannot rest on any other system. This reading of section 6 stays open.

**10. Comments and documents of 4.7**
- `destination_display`, `confirmation_phrase`, `grantor`: true. The builder is right to leave 4.7's wording: `render` counts only in the path, so "counts" would be untrue for the other two.
- Module doc, the new sentence: true. The sentence before it is true with a limit, and older: where the last name changed, the approval catches it, not the grant (F3).
- shown.rs, the callers' paragraph and the shortened "Left raw" list: true.
- README: both pins and the form exist, and d7df11de9 holds them. True.
- C1's helper comment: true, `link_to` stands in project_reopen.rs.

**11. The limitation's item.** Tried at the built program:
- No longer true: the title, the sentence on `public` drawn alike, and the comment's clause on `render`.
- Still true, ran: folders differing only in U+200E against U+200F give the same row and count, and both are approved; U+200B passes unmarked; `--approve` shows no prompt; a grant for the plain folder refuses before the prompt; a grant by the link does not; a link changed while the prompt waits sends the bundle to the other folder, with a grant too, and the record names the first.
- Read only: the app's export, and a change at another moment.

Each OLD stands once in item-135.md, by script. Two long lines change, so 4 lines added plus removed. That makes 236 lines and 6 files, 237 with F1.

Pair 1, the item:
```
OLD: **The approval prompt of the command-line tool `publish-bundle` prints the destination's path as it is, so a folder whose name holds characters that you may not see can look like another folder.** In one version of Windows Terminal, a folder named `public` with the mark U+200E after it was drawn exactly as the folder `public`.
NEW: **In the approval prompt of the command-line tool `publish-bundle`, the path of one folder can still look like the path of another.** In the rows for the destination, the grantor and the name to type, the prompt writes each of 79 characters that you may not see as the replacement character U+FFFD: the control characters, the marks that set the direction of text, and the line and paragraph separators. Under a path that holds any of them it says how many it replaced, and a second line says so when the name to type holds one. Two folders whose names differ only in which of these characters they hold can still look the same, and so can names with letters that look alike or with other characters that you may not see.
```
Pair 2, the comment:
```
OLD: render in kernel/src/permission/approval.rs prints the path as it is;
NEW: render in kernel/src/permission/approval.rs writes each of the 79 characters as U+FFFD, by shown_text in kernel/src/shown.rs, and counts those of the path;
```
Pair 3, the comment; the advisor's ruling fills the angle brackets:
```
OLD: ruled in ADV-2027-01-01-45 (item 1);
NEW: ruled in ADV-2027-01-01-45 (item 1), with its first sentences changed when the prompt began to replace the 79 characters, in the words of the reviewer's build gate (state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-build-gate-reviewer.md), which ran the cases again at dae453bdb, ruled in <the advisor's ruling>;
```
Pair 4, the comment:
```
OLD: Seen apart from those runs, in one version of Windows Terminal: the two names drawn alike
NEW: Seen apart from those runs, before the prompt replaced such a mark, in one version of Windows Terminal: the folders `public` and `public` with the mark U+200E after it, drawn alike
```

**12. Section 8:** 1 none. 2 none. 3 none, each text is cleaned by itself. 4 none. 5 none. 6 none, by P4 and my trials. 7 none, expected texts are literals. 8 none.

Stops of section 6:
- newly approved, or `check` changed: not met.
- answer not (b): not met, the human approved it.
- what is read again at the base: met on `shown_text` and the list; the CI reading is open (answer 9).
- an existing test edited: not met.
- protocol, engine, shell, manifest or lock file: not met.
- a test of the wrong colour, or a listed mutation green: not met. I made five of the ten listed myself; the other five rest on the builder's logs.
- a system refuses the names: not met on Windows, open elsewhere.
- a second printer, or the ceiling: not met.

**13. CI:** I rest on no run, so I do not say that one exists at this commit.

**14. The three rules of 2026-12-17:** as the form says. No operation or button, no control and no map is touched; the prompt says as much of the records as before.

**15. Posture**
(a) docs/09: changes. A person reads something else before an act that cannot be undone when one of the three rows holds such a character, and the refusal's words differ for everybody. That is items 2, 3 and 6 of the approved text, no wider and no narrower. Who may publish, what is accepted and what is logged stay.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call: changes nothing.

## Findings

**F1. Evidence, does not block.** No test holds that the second line depends on a hidden character rather than on a U+FFFD in the name. Own mutation 1 stayed green in the `permission::` lib tests and in all of publish_cli. The code is right (ran: a name with its own U+FFFD gets no line). Cure: in P4, `a_prompt_without_hidden_characters_is_as_it_was` in approval.rs, the U+FFFD moves into the last name; the form's row for P4 still fits. One line more. I did not run this pair, since the order allows me mutations only. By reading, own mutation 1 and P4's second both turn it red.
```
OLD:        let path = "D:/maps/\u{5de}\u{5e4}\u{5d4} Z\u{fc}rich\u{fffd}/parcels-2026";
        p.destination_display = path.into();
        assert_eq!(p.render(), whole(path, "parcels-2026"));
NEW:        let path = "D:/maps/\u{5de}\u{5e4}\u{5d4} Z\u{fc}rich/parcels\u{fffd}2026";
        p.destination_display = path.into();
        p.confirmation_phrase = "parcels\u{fffd}2026".into();
        assert_eq!(p.render(), whole(path, "parcels\u{fffd}2026"));
```

**F2. Evidence, does not block.** The count is held for marks that stand apart and for direction marks alone. Counting neighbours once, or leaving control characters out, stays green. Both are right in the program (ran: 4, 14 and 33). A third mark, U+0085 beside U+202E in P1 with the count 3, would hold both. That departs from the form's literal for P1 and needs an amendment, so I only name it.

**F3. Documentation, older than this piece, does not block.** The approval.rs module doc says the grant catches a stale `--approve`. Where the last name changed, it is the approval, as the table in kernel/PERMISSION-BOUNDARY.md has it. For another day.

**F4. Correctness, older and outside this piece, does not block.** `--out` given as one bare name, such as `l1`, passes the prompt and is then refused with an empty path named as not writable; `.\l1` works (both ran). It is refused, so nothing is lost. It may deserve a node.

## To the advisor
1. The four pairs of answer 11, with the ruling's number for pair 3.
2. F1: enter the pair before the merge, or not.
3. F4: a node, or not.
4. For information: the two edge cases of answer 5. No sentence of the human's is untrue, so nothing is asked of them.

## Not established
- macOS and Linux, and CI as a whole: ci.txt was missing. The place would be the runs of pull requests 558 and 556 on GitHub, which I did not look at.
- How any terminal draws the new prompt.
- The app's own export; a link changed after the answer or during the writing.
- A parent folder whose name is not valid Unicode: by reading it shows U+FFFD and is not counted.

## Where I left the order
Two holds, not one.
- My first driver stopped after its 31st case: it could not read the empty audit log that a refusal before the intent record leaves.
- My script skipped P5's second mutation, because its search text also stands in P5's own literal.
- The second hold ran that mutation and the remaining 17 cases from a new driver file. Two of them repeat, with a leading dot, the relative paths that F4 stopped.
- Hold one ran from 13:25:29Z to 13:32:08Z, hold two from 13:33:23Z to 13:35:02Z. The floor held at every reading, and both holds are released.
- A dry try of my edit commands used copies in my own folder.

Logs: D:/wt-data/prompt-0101/gate/b/logs (hold.log, hold2.log, trial.log, trial2.log), about 1 MB. trial.log and trial2.log hold the account's name in the grantor row: not for filing.

**Final status of the checkout:** HEAD dae453bdb838e3278003302c48499d492abf5a65, status empty. Nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
