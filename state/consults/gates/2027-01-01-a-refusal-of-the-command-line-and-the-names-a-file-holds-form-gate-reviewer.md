VERDICT: PASS WITH NOTES - the design is sound and its facts hold at the code; no finding blocks, and the words below should go in before the first code commit.

Reviewed: main @ 8ec5557f, and the form `form-joined.md` with the hash my order gives. Nothing was built.

**1. Table 0.1.** Every row is right at the code except R7's sentence on the dataset name (F1). R6b is right: the open takes any string as the version and the row prints it raw. Some prints have no row: two on stderr in `verify-bundle`, one in `publish-bundle`, and `make-fixture`'s stdout (F5). They hold typed text or a system message, none a file's text.

**2. The facts F1 to F7.** All true. F3 has a limit: for an unknown column, SKP's viewport query has a text of its own, and the list of names reaches the shell's export. F6 I checked by a script over the string literals of the engine, kernel and renderer, and by reading the nested texts. No refusal of ours holds a line break; messages of the storage engine and of the system can. F7 is by reading only.

**3. The prompt (R7).**
- Dataset name: no mark can reach the prompt. `dataset_logical_uri` takes only ASCII letters, digits and three signs, and it runs first.
- Destination, the phrase and the grantor: direction marks, U+2028 and U+2029 pass.
- Control characters are refused in the normalized destination and in the principal, who is the grantor in this program. A part of the path that normalizing replaces by a token is not checked.
- Advice: a lead, S3, not part of this piece. The person types or sets these texts, and a mark in the last part makes a typed name fail to match, which is safe. But a parent folder's name, which a link can resolve to, can draw the destination row wrong on an act that cannot be undone. When built, it takes the full form, because it is the permission surface.

**4. The set.** It is exactly what `is_hidden` takes; I computed 79 from the Unicode properties. Moving it changes nothing for the prompt's columns line. No character that acts on a terminal is missing, as all of those are control characters. Outside the set:
- Hiding: U+00AD, U+034F, U+115F, U+1160, U+180E, U+200B to U+200D, U+2060 to U+2064, U+206A to U+206F, U+3164, U+FE00 to U+FE0F, U+FEFF, U+FFA0, U+FFF9 to U+FFFB, U+E0100 to U+E01EF, and U+E0000 to U+E007F, which can carry a hidden sentence.
- Reordering: right-to-left letters only.

These do not act on a terminal. Widening the set would change the prompt, so it is not for this piece.

**5. The tests.** T1, T2 and T5 to T9 can be red for the reason named, and each mutation named turns its test red. T3 and T4 are proven by their mutations. T4's mutation does reach T4. Notes:
- T6 and T7 need a comparison that leaves out text which differs by machine (F8).
- T8 meets the stale-example trap if the build before it uses the same target folder and profile.
- T9 can hang as written (F2).
- R6b fits T9's run. On unchanged code the `crs` check fails first, so the version row's red is shown only by its own mutation. The report should say so.
- On this Windows system, folder names with U+202E, U+2028 and U+009B can be made and passed as an argument; U+001B is refused.

**6. R5 with T8, R6 with T9.** Strike neither. I probed the pattern by which the kernel's scripts find the `open` row. A line feed in the CRS text or in the version text forges a row that is taken before the real one; after the replacement the real one is taken. A person reading the window is misled the same way. R5's verifier is meant for bundles made elsewhere. If one must go, take R5 with T8, as it is an example program. A foreign bundle's paths, CRS and names would then still act on the terminal.

**7. The limitation.** The first clause is too wide: `slice-host`, `time-open` and `make-fixture` show escapes in a refusal, not the replacement. "Not in every row" is true. The second clause needs the grantor, which is not a path. Item 66 stays true. Words in F9.

**8. What 2.6 leaves out.** A name with a comma and a space, a name copied back from the list, and combining marks (F6).

**9. Who reads these outputs.** No script, workflow or test takes a name out of them. I searched for the programs' names, their row labels and their prefixes in the Rust, script and workflow files outside `spikes`. Three kernel scripts read `open`, one reads `connection`, and two store the host's stdout. None is harmed (F7).

**10. Size.** My estimate is 440 to 475 lines with R6b. 480 is enough, but thin. Ten files is exact, with no slack (F10).

**11. Stops.** None is missing beyond T9's time limit. The stop on a folder name could stop for nothing: if a system refuses one of the 79, another serves. The block-on-sight line on a second list collides with two functions that exist today (F4).

**12. Posture.** docs/09 was read whole.
- (a) Changes nothing. Actions stay attributable and logged, and the log file keeps every record byte for byte. R2 changes nothing either: docs/09 has no rule on how a record is shown. The shown line may differ from the record in those 79 characters, and the exact text stays in the file.
- (b) Changes nothing. Two printed rows of one tool differ; the address, ticket and origin check stay.
- (c) Changes nothing. No command, message or permission of the page is touched.

## Findings

**F1. Does not block.** Wording, on the approval surface: the dataset name is refused by another function, and more widely than the form says.
OLD:
```
The intent record refuses a control character in dataset name, destination and grantor before the prompt (`no_control`, `kernel/src/permission/audit/record.rs`). Direction marks and U+2028 pass.
```
NEW:
```
A dataset name with anything but ASCII letters, digits, `-`, `_` and `.` is refused before the prompt (`dataset_logical_uri`, `kernel/src/publish/mod.rs`). The intent record refuses a control character in the normalized destination and in the principal, who is the grantor here (`no_control`, `kernel/src/permission/audit/record.rs`). Direction marks, U+2028 and U+2029 pass in the destination, the phrase and the grantor.
```

**F2. Does not block.** Correctness of T9: a blocking read has no time limit and the child serves for ever, so a missing row hangs the run. `kernel/tests/open_retry_trace.rs` has the pattern. A raw U+001B inside JSON is also refused by the parser.
OLD:
```
reads stdout to that row, then ends the child by its own handle, on a failure too.
```
NEW:
```
reads stdout on a thread of its own and waits for that row with a time limit of 60 s, then ends the child by its own handle and waits for its end, on a failure and at the time limit too; the child's stderr is not piped.
```
OLD:
```
with an `<ESC>` put into the authority of `LV95_PROJJSON`.
```
NEW:
```
with an `<ESC>`, written as the JSON escape `\u001b`, put into the authority of the definition's own `id` in `LV95_PROJJSON`.
```

**F3. Does not block.** Wording: R6b is left out of three ranges.
OLD:
```
- In R1 to R6 no hidden character
```
NEW:
```
- In R1 to R6b no hidden character
```
OLD:
```
In R1 to R6 the program passes
```
NEW:
```
In R1 to R6b the program passes
```
OLD:
```
R5 with T8, and R6 with T9, can each be struck alone
```
NEW:
```
R5 with T8, and R6 and R6b with T9, can each be struck alone
```

**F4. Does not block.** Wording: two private functions in the kernel already replace control characters, for other texts.
OLD:
```
The kernel keeps one list.
```
NEW:
```
The kernel keeps one list of the 79. The two functions `bounded` (`kernel/src/recovery.rs`, `kernel/src/project/mod.rs`) replace control characters alone in texts for the wire, and stay.
```
OLD:
```
- A second list of hidden characters in the kernel, in product code or a new test.
```
NEW:
```
- A second list of the 79 in the kernel, in product code or a new test; `bounded` (2.1) is none.
```

**F5. Does not block.** Wording: prints that no row names.
OLD:
```
| R10 | `slice-host` rows `dataset` and `connection`; `verify-bundle` stdout | name and path as typed | raw | yes | left |
```
NEW:
```
| R10 | `slice-host` rows `dataset` and `connection`; `verify-bundle` stdout, its row on an unknown argument and its row on a summary that could not be written; `make-fixture` stdout; `publish-bundle`, its row when there is no Ctrl-C handler | name, path and argument as typed; system messages | raw | yes | left |
```

**F6. Does not block.** Wording: three cases missing in 2.6.
OLD:
```
A name that imitates our words inside the line.
```
NEW:
```
A name that imitates our words inside the line. A name that holds a comma and a space reads as more than one name in the list. A name copied from the list with a U+FFFD in it is not the file's name, so `--attributes` refuses it. Marks that are drawn over their neighbours.
```

**F7. Does not block.** Evidence: the search in 2.7 leaves out `slice-host`, whose rows scripts do read.
OLD:
```
None was found among the repository's Rust, script and workflow files (search for `[publish]` and `[verify]`).
```
NEW:
```
None was found among the repository's Rust, script and workflow files (search for `[publish]` and `[verify]`). Three scripts in `kernel/scripts` read the row `open` of `slice-host`, and one of them the row `connection`; none reads `crs` or `geoparquet`. Today a line feed in the CRS or version text can forge a row `open`; R6 and R6b end that.
```

**F8. Does not block.** Wording: how T6 and T7 compare.
OLD:
```
a log folder with `<RLO>` in its name
```
NEW:
```
a log folder with `<RLO>` in its name; the row is compared at its start and at its end, because the temporary folder becomes a token
```
OLD:
```
given a folder, which cannot be read as a file
```
NEW:
```
given a folder, which cannot be read as a file; the row is compared up to the system's own message, which differs by system and language
```

**F9. Does not block.** Wording of the proposed limitation, which is not yet ruled.
OLD:
```
"**The command-line tools show a replacement character in place of 79 hidden characters in their refusals, but not in every row they print.** The approval prompt's own rows and the row that names the finished bundle print a path as it is, so a direction mark in a folder's name can change how that row is drawn."
```
NEW:
```
"**A refusal of `publish-bundle`, the FAILED row of `verify-bundle` and two rows of `slice-host` show a replacement character in place of each of 79 hidden characters, but not every row these tools print does.** The rows of the approval prompt for the destination, the grantor and the name to type, and the row that names the finished bundle, print their text as it is, so a mark that sets the direction of text, in a folder's name for example, can change how such a row is drawn."
```
Clauses against the code as the form would leave it: the refusals are R1, the FAILED row R5, the two rows R6 and R6b. The prompt's three rows are R7, the bundle row R8. The dataset name is left out because it cannot hold a mark.

**F10. Does not block.** Wording: the file count has no room for a limitation ruled later.
OLD:
```
added plus removed, without this form.
```
NEW:
```
added plus removed, without this form. A limitation ruled after the build gates would be an eleventh file: it comes in by an amendment of this section, or outside this pull request.
```

**F11. Does not block.** Wording of the form's own fact F3.
OLD:
```
- F3. The same `Display` texts go to the shell and over SKP.
```
NEW:
```
- F3. The same `Display` texts go to the shell and over SKP; for an unknown column SKP's viewport query has a text of its own (`ProjectionError`), and the list of F2 reaches the shell's export.
```

By a script, each OLD stands in the form exactly once.

## Not established

- No cargo ran: no test, mutation or red was seen. The answers in 5 are by reading.
- Whether macOS and Linux take the folder names of T6.
- Whether the engine opens a file with U+202E, U+009B or U+2028 in a column name. Nothing I read refuses it, and no test opens one today; CR, LF and U+001B are opened by a test.
- How any terminal draws these characters.
- The size is an estimate.

REPORT PATH: state/consults/gates/2027-01-01-a-refusal-of-the-command-line-and-the-names-a-file-holds-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
