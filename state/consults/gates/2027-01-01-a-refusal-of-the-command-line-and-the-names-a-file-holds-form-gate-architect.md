VERDICT: PASS WITH NOTES - the form as joined (no branch yet; read against main @ 8ec5557f) puts the cleaning in the right place and changes no posture; nothing blocks, and eight places need words before it is committed.

REPORT PATH: state/consults/gates/2027-01-01-a-refusal-of-the-command-line-and-the-names-a-file-holds-form-gate-architect.md

I read only. I ran nothing and wrote no file. All statements on behaviour come from reading.

## Answers

**1. The place of the cleaning.** Yes, the print is where the rule belongs. Under docs/02 the meaning of an error is the library's and its display is the client's. The same `Display` texts go to the shell and over SKP, so cleaning them at their source would change texts that other clients rely on. docs/01 and docs/09 hold no rule against it. There is one owner, `shown_text` in the kernel. Nothing keeps the next print from forgetting it. The form says this only in a table cell of 2.2, and the next author will not read the form. See F2.

**2. `shown.rs` as a public item.** The crate and the visibility are right. Two binaries and one example are crates of their own and call it, so the rule on a `pub` item with a product caller is met. The engine cannot take it, because the kernel depends on the engine.
- The shell's `one_line` could call it later, but it writes a line feed in another way. `shownText.ts` is TypeScript and also cuts. Leaving both is right.
- `kernel/src/project/mod.rs` and `kernel/src/recovery.rs` each hold a private `bounded`. It replaces control characters alone, cuts at 256 bytes and serves the wire. Leaving them is right, since a change there changes SKP texts.
- The form does not mention these two, and it says the kernel keeps one list. See F2.

**3. What is left raw.**
- R7: good reason. The phrase must be the one that is typed, and the intent record already refuses control characters. Direction marks remain on the surface where a person approves; the form says so. That surface is unchanged, not worse.
- R8: good reason. A script needs the real path.
- R9: the decision is acceptable, the stated reason is not. `shown_text` will stand in the same crate, so the library could call it. See F4. A library that prints breaks no rule of docs/01 or docs/02 that I found.
- R10: good reason, but the list is incomplete. See F5.
- R12: good reason. These are instruments and development output.

**4. Row R2.** A cleaned line changes nothing that docs/09 or docs/10 says of the audit record. The sentences that bear on it:
- docs/09, Posture: every action is attributable and logged. The log file is not touched.
- docs/09, credential leakage: secrets are redacted from logs. Not touched.
- docs/09, To be specified: audit-log retention. Not touched.
- docs/10 says nothing of the audit record.
- ADR-017, Exposure review, condition 2: the record must be legible to a human without a decoder. The change helps this.
- docs/01, principle 8, asks for things that can be inspected. The exact text stays in the log file.

No document promises that the tool shows the record character for character. A reader is not told of the replacement except by U+FFFD itself. One printed sentence also becomes slightly untrue: an unknown outcome is said to be "reported as itself", and its hidden characters are now replaced. T5 meets this very case. See F3.

**5. A pipe or a file gets the same text.** It fits. The plain-text rule of docs/01 is about project files, styles and configurations, not about tool messages. Output for scripts is on stdout, and R8 keeps its exact path there. One loss is not named. See F1.

**6. The claim of section 1.** It is no wider than the tests together with the single print site of each row. R1 has one print site; T1 and T2 pin it for two kinds of error. R2 is pinned by T5, R3 by T7, R4 by T6, R5 by T8, R6 and R6b by T9. The set is pinned over all of Unicode by the kept test of F5. The claim names R1 to R6, so it does not cover R9, which can print in the same run.

**7. The documents.** No ADR is owed. Item 66 stays true as built, because the line and the prompt do not change. The README is rightly named, with one clause missing (F6). The proposed limitation is not ruled here, but its bold sentence is too wide (F7). The form should say that docs/09 lacks a rule on terminal prints, and that this goes to the human. It is not owed by this piece (F8).

**8. The kernel's README.** Right place. The row on the binaries and the verifier exists and already pins tests of the same files, and the list of forms is there.

**9. Neighbours.**
- Save over a changed file: no file in common, by the form's own list. I could not see that branch.
- The session log's section: it changes docs/09, which this piece does not. The answer of section 9 (a) is to be read again if that section merges first.
- The question at an open: merged, and of the shell only. No meeting.
- What the form says of `one_line` and `shownText.ts`, that they are copies of the set, is so. Their rules for a line feed and for length differ, and the form does not claim otherwise.

**10. R5 with T8, R6 with T9.** Strike neither. R5 shows text of a bundle made elsewhere, which is the most foreign text in the table. R6 and R6b show a file's text in an everyday row. The sum is 405 of 480 lines and exactly 10 of 10 files, so an eleventh file reaches the stop. If something must go, strike R6 with R6b and T9: it costs more (one new file, a child process to end) and guards a development tool.

**11. Gates, class and order.** The full form is right under AUTONOMY section 40, because the piece is of security. Both form gates and both build gates are right. The order is right: the parity piece is merged. One stop is missing (F9).

**12. The three rules of 2026-12-17.** "None is met" is right. The piece has no control, no scrolling and no map.

**13. Posture.**
- (a) docs/09: changes nothing. Row R2 by name: changes nothing, because the log, its reader and its completeness stay and only the characters on the terminal differ.
- (b) How the data plane admits a consumer, ADR-019 and ADR-020: changes nothing.
- (c) What the page may call: changes nothing.

## Findings

**F1. Does not block.** Wording. `ApprovalRefused` prints the confirmation phrase and says it is expected "exactly". It goes through R1. If the destination's folder name holds a direction mark, the cleaned refusal names a phrase that would not be accepted. With `--approve` no prompt is printed, so the refusal is the only place that shows the phrase. It does not block: the refusal still refuses, the operator gave the name in `--out`, and cleaning R1 is ruled. But the cost was not in front of the advisor when that was ruled, so the custodian should name it there.

OLD:
```
Lost: a script that reads a name out of a refusal gets U+FFFD.
```
NEW:
```
Lost: a script that reads a name out of a refusal gets U+FFFD. Also lost: the refusal of a wrong confirmation names the phrase that was expected and calls it exact; if the destination's folder name holds a direction mark, U+2028 or U+2029, the phrase shown there is not the exact one. The prompt still shows the exact phrase. With `--approve` no prompt is shown, and the exact name is the last part of the path given in `--out`. Nothing is approved that was refused before.
```

**F2. Does not block.** Wording. Two smaller cleaners in the kernel are not disclosed, and the rule for the next print stands nowhere that its author will read.

OLD:
```
The kernel keeps one list.
```
NEW:
```
This set of 79 is kept once in the kernel. Two private functions named `bounded`, in `kernel/src/project/mod.rs` and `kernel/src/recovery.rs`, replace control characters alone and cut at 256 bytes, for texts that go over SKP. They are left, because a change there changes texts on the wire. The module doc of `shown.rs` says who must call `shown_text`: each command-line program of the kernel, for every print that holds text from a file, a path or a message. It names the rows left raw (R7 to R10, R12), the two `bounded`, and the shell's `one_line` and `shownText.ts`. No check finds a new print that forgets it.
```

**F3. Does not block.** Wording. The reader of `--audit-show` is not told. The file is in scope already, and no printed word changes.

OLD:
```
No error type, `Display`, error field or log reader changes.
```
NEW:
```
No error type, `Display`, error field or log reader changes. The module doc of `publish-bundle`, at `--audit-show`, gains a sentence: each of the 79 hidden characters is printed as U+FFFD, an unknown outcome's text included, and the log file keeps the exact text.
```

**F4. Does not block.** Wording. The reason for R9 is not so, and its list needs two corrections. `store.rs` prints only the kind of an error. `kernel/src/skp.rs` prints too, with words of our own.

OLD:
```
- R9: the library prints, and the program never holds the text.
```
NEW:
```
- R9: left because these prints are rare and to keep this piece small. The library could call `shown_text` there, since it stands in the same crate. `boundary::finish` can print the audit log's path raw in the same run in which R4 cleans it. `store.rs` prints only the kind of an error. `kernel/src/skp.rs` prints lines of our own words, with no text of a file.
```

**F5. Does not block.** Evidence. Three prints with outside text are missing from table 0.1: two on the stderr of `verify-bundle`, one in `publish-bundle`. Each is rare, and none shows text of a file.

OLD:
```
| R10 | `slice-host` rows `dataset` and `connection`; `verify-bundle` stdout | name and path as typed | raw | yes | left |
```
NEW:
```
| R10 | `slice-host` rows `dataset` and `connection`; `verify-bundle` stdout, and its stderr for an unknown argument and for a summary that cannot be written; `publish-bundle`, no Ctrl-C handler | name, path and argument as typed; a system message in the last two | raw | yes; the stderr prints rare | left |
```

OLD:
```
- R10, R12: typed by the same person, read by a program, or names of our own build.
```
NEW:
```
- R10, R12: typed by the same person, read by a program, names of our own build, or a rare system message that holds no text of a file.
```

**F6. Does not block.** Wording. The index of `kernel/README.md` carries a clause on the commit at which its pointers were checked. The form does not say that it is brought up to date.

OLD:
```
the list of forms gains this form.
```
NEW:
```
the list of forms gains this form; the clause "Last verified at" names the pointers that this piece adds.
```

**F7. Does not block.** Wording, in proposed words that are not ruled yet. `slice-host` prints its refusals as `Debug`, which escapes and does not replace (F7 of the form), so "the command-line tools" is too wide. Whether the limitation is owed stays for after the build gates.

OLD:
```
The command-line tools show a replacement character in place of 79 hidden characters in their refusals, but not in every row they print.
```
NEW:
```
The command-line tools `publish-bundle` and `verify-bundle` show a replacement character in place of 79 hidden characters when they refuse a file or a bundle, but not in every row they print.
```

**F8. Does not block.** Wording. The form says that docs/09 has no such rule, and not whose matter that is.

OLD:
```
the piece is stricter where no rule stands.
```
NEW:
```
the piece is stricter where no rule stands. Whether docs/09 should have one is the human's to say; the custodian brings it apart from this piece, and nothing here waits for it.
```

**F9. Does not block.** Evidence. No stop is given for a test that does not behave as section 4 predicts, other than T4. A test that is green on the unchanged code, or that stays green under its mutation, proves nothing.

OLD:
```
a word of a message would have to change; or the stop
```
NEW:
```
a word of a message would have to change; a test that section 4 calls red is green on the unchanged code; T3 is red there; a mutation leaves its test green; or the stop
```

## What I did not establish

- That the engine opens the files of T1 and T9, and that an identifier with U+001B in its authority reaches the row `crs`. I did not find the line that builds the identifier. The form has a stop for this.
- That Windows and macOS allow U+202E in a folder name. The form says so itself and has a stop.
- That `Debug` escapes all 79 characters. It is known of Rust and was not run.
- Whether other open branches touch the ten files, `kernel/src/lib.rs` and `kernel/README.md` among them.
- The line estimates of section 7. I did not count them again beyond the sum.
- Node scripts and spikes, which the form leaves out too.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
