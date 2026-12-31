# The kernel's approval prompt names the columns a publish carries: full preregistration

- **Node:** `publish-approval-kernel-parity` (S3, main only; release/v0.2 is closed).
- **Authority:** the human's directive of 2026-11-12, third message, item 4 (a), option (E), and item 4 (b) for the words; ADV-2026-12-27-08 item 6 for the place in the order.
- **Drafted by:** lead-data, from the code on main at a1866bb9. Nothing was run.
- **Committed before any code.** Append-only once committed. An amendment made after a result says so in its first line.
- **Rule (00):** the custodian's line.

## 0. Disclosure

**Reuse lookup, byte for byte:**

```
### approval prompt
No prior art recorded for "approval prompt". Research it before planning an implementation.

### publish approval columns
No prior art recorded for "publish approval columns". Research it before planning an implementation.

### redaction column list terminal prompt
No prior art recorded for "redaction column list terminal prompt". Research it before planning an implementation.
```

**Facts, each by symbol:**

- F1. `ApprovalPrompt` (`kernel/src/permission/approval.rs`) has ten fields. None names a column. Its `render` is the one text an operator sees.
- F2. It is built once in product code, in `boundary::execute` (`kernel/src/permission/boundary.rs`), and once in the test helper `prompt` of `approval.rs`.
- F3. Only `StdinApproval` prints `render`, to stderr. `PreNamedApproval` (`--approve`) and the shell's `ShellPickerApproval` ignore the prompt.
- F4. The shell writes the line itself: `compose_published_columns` in `frontends/shell/src-tauri/src/publish.rs`, private, called by `compose_summary` with the request's `attributes`. Its comment says that the two forms are the human's words, byte for byte.
- F5. When the prompt is built, `execute` holds the same list, `req.attributes`. `preflight` has passed: every name matched a column's shown name exactly, in the declared order, with no duplicate, no `id`, at most 32 names, and none with U+0000.
- F6. `publish-bundle` splits `--attributes` at each comma, trims each part and drops empty ones. So each name in its prompt was given on the command line, holds no comma, and has no white space at its edges.
- F7. A name with a line feed is a case of the engine's own tests (`engine/tests/b1_projection_hostile_names.rs`). Nothing on this path refuses a control character other than U+0000.
- F8. The set of hidden characters in section 2.2 is the one the shell's `shownText` replaces by U+FFFD (`frontends/shell/src/project/shownText.ts`). `one_line` in the shell's `state.rs` replaces the same set for the log, except that it writes a line feed as a backslash and `n`. The kernel's `bounded` (`kernel/src/recovery.rs`) replaces control characters by U+FFFD.
- F9. The kernel cannot call the shell. The shell already depends on the kernel.

**The form gates and their closing.** Both gates read the first draft and ended FAIL on words: the architect (`state/consults/gates/2026-12-27-publish-approval-kernel-parity-form-gate-architect.md`) and the reviewer (`state/consults/gates/2026-12-27-publish-approval-kernel-parity-form-gate-reviewer.md`). Both read the second draft again: the architect passed it with notes (`state/consults/gates/2026-12-27-publish-approval-kernel-parity-form-second-read-architect.md`), and the reviewer ended FAIL on two places of words (`state/consults/gates/2026-12-27-publish-approval-kernel-parity-form-second-read-reviewer.md`). The third draft has the reviewer's four replacements and nothing else. By ADV-2026-12-27-37 both gates are closed without a third read, and the reviewer's words stand at the stop on mutations. This form is the third draft with this paragraph and the one on posture (a) in section 9, ordered by ADV-2026-12-27-36 item 4, and no other change.

## 1. What this form may and may not claim

- It claims that the prompt at the terminal carries the same text of the line, for the same columns, as the summary in the app. The two can draw it differently: the app shows a run of spaces as one.
- It does not claim this for `--approve`. That path prints no prompt today and prints none after, so a person who approves by that flag is not shown the columns.
- It does not claim that a name cannot mislead. Section 2.4 lists what stays.
- No figure of speed. No wire change. No ADR is amended. ADR-024 is Proposed and binds nothing here.
- **The human's two sentences stay byte for byte:** "Columns published: id, the geometry, and <the attribute columns' names, separated by commas>." with the names in that place, and "Columns published: id and the geometry only."

## 2. The change

**2.1 One composer, in the kernel.** `compose_published_columns(attributes: &[String]) -> String` moves from the shell's `publish.rs` to `kernel/src/permission/approval.rs`. It is `pub`, keeps its name, and is re-exported by `kernel/src/permission/mod.rs`. The shell deletes its copy and imports this one. It lives in the kernel because of F9, and beside `render` because that is where the approval's text is made. It has two product callers: `boundary::execute` and the shell's `compose_summary`.

**2.2 Hidden characters in a name.** Before the names are joined, each of these characters is replaced by one U+FFFD:
- every control character (Unicode Cc: U+0000 to U+001F, U+007F to U+009F);
- every Bidi_Control character (U+061C, U+200E, U+200F, U+202A to U+202E, U+2066 to U+2069);
- U+2028 and U+2029.

That is 79 characters. In this form "hidden characters" means these 79 and no others. Every other character stays as it is, a comma too, and so do other characters that draw nothing, such as U+200B. Nothing is cut, quoted, sorted or left out.

**2.3 The prompt.** `ApprovalPrompt` gains `published_columns: String`, the composed line, an owned `String` like its neighbours. `boundary::execute` fills it from `req.attributes`. `render` prints it with no label, as a paragraph of its own, below the `grantor` row and above "This cannot be undone.":

    grantor        …   grant expires in …s

    Columns published: id, the geometry, and zone.

    This cannot be undone. Nothing here can remove a published bundle.

The warning, the phrase to type and the answer mark stay the last three lines.

**2.4 What a hostile name can do.** A file's column name is untrusted text (docs/09).

| in the name | printed raw in a terminal | after 2.2 |
|---|---|---|
| ESC, or U+009B | can clear the screen, move the cursor, recolour or overwrite the destination or the warning | shown as U+FFFD; the rest is plain letters |
| carriage return, backspace | can overwrite the start of the line | U+FFFD |
| line feed, U+2028, U+2029 | can make a false row, such as a second `destination` | U+FFFD; the line holds no line break, but a long one still wraps (below) |
| direction marks | can show letters in another order | U+FFFD |
| comma and space | reads as two columns | unchanged: ruled, KNOWN-LIMITATIONS item 66. Not reachable from `publish-bundle` (F6) |
| a sign that looks like a comma (such as U+FF0C, U+201A, U+3001, U+060C) | can read as two columns | unchanged; reachable from `publish-bundle`, which splits only at U+002C |
| words that imitate another row or another sentence, or that finish or deny this one | read inside the sentence, unless the line wraps just before them: then they stand at the start of a screen row and can look like another row, also in a short name after many others | unchanged |
| a long name, or many spaces | wraps; can push the upper rows out of view, and can put the rest of the name at the start of a screen row, where it looks like another row | unchanged; the true rows, the warning and the phrase are still printed, the last two at the end, and a false phrase, typed, is refused |
| letters that look alike | look alike | unchanged |
| characters that draw nothing and are not among the 79 (zero-width characters, the soft hyphen, fillers, tag characters, variation selectors) | the name looks like another name, or like no name | unchanged: some carry meaning in real names |
| combining marks | draw over the letter before them, or strike it through; many can reach the next row | unchanged |
| letters of a right-to-left script | can show names and punctuation in another order with no mark, where the display does so | unchanged |
| spaces other than U+0020, and U+2800 | look like plain spaces | unchanged |
| U+FFFD itself | shown as U+FFFD | unchanged; looks like a replaced character |

- **What no name can change:** the phrase to type, the grant, the comparison in `approval::check`, the columns written.
- **What limits it at the command line:** F6. The name was given in the command.
- **The app today** puts the raw name in a React text node. It cannot become markup, and line breaks show as a space. Direction marks can still reorder what is seen. After 2.2 the app shows U+FFFD in these places too.
- **Cost:** two names that differ only in hidden characters look the same in the line. A right-to-left name that holds a direction mark shows a U+FFFD.

**2.5 The digest keeps its meaning.** `digest_summary` still covers what the page was shown. Its value changes only for a name that holds one of the 79 characters.

**2.6 Records.**
- KNOWN-LIMITATIONS item 66: the clause "writes each name as it is, with no quotes" gets the exception, in the advisor's words. Its comment gets one dated sentence on where the composer stands, and one that its clauses on tabs, newlines and directional marks no longer hold.
- KNOWN-LIMITATIONS item 66's title, and item 109's sentence that the line writes a column's name as it is, get the same exception, in the advisor's words.
- `kernel/README.md`, Owner's index: one pin on the permission-boundary row, this form in the list, the "Last verified at" clause.
- Two comments that place the composer in `publish.rs`: in `frontends/shell/e2e/publish.mjs` and `frontends/shell/e2e/colour.mjs`. The recorded mutations stay as they are.

## 3. Cases and predicted outcomes

| case | predicted |
|---|---|
| no attribute | "Columns published: id and the geometry only." |
| `zone` | "Columns published: id, the geometry, and zone." |
| `b`, `zone`, where the file holds `zone` first | "… and b, zone." |
| a name with a carriage return, a line feed, ESC and an imitated `destination` row | preflight admits it; the prompt has as many lines as for `zone` alone |
| `--approve` | no prompt, as today |

The file for the third and fourth cases is written in the test by `spatial_engine::fixture::write_hostile_names`. No fixture is committed and no writer changes.

## 4. Tests

C1 and S1 are run red before the product change. The others need the new symbol, or in C2's case are green before the change, so each is shown red by its mutation. Each mutation is applied alone, run, recorded by name with its commit, and reverted.

| id | test, and file | asserts | mutation |
|---|---|---|---|
| K1 | `the_columns_line_has_the_two_forms_and_keeps_the_order_given`, `approval.rs` | the whole line for none, for `zone`, for `b, a, c` | MK1: the names sorted before the join |
| K2 | `each_hidden_character_in_a_name_is_shown_as_the_replacement_character`, `approval.rs` | over every Unicode character, one at a time, between two letters: exactly the 79 are replaced and every other one is unchanged; an accented name, a Japanese name and a name with a comma unchanged | MK2: only `char::is_control` is replaced |
| K3 | `the_prompt_prints_the_columns_line_once_above_the_warning`, `approval.rs` | for `zone` and for a hostile name: the line stands once as a whole line, below `destination`, above "This cannot be undone."; the last three lines unchanged; the same number of lines for both | MK3: the line printed below the phrase |
| B1 | `the_prompt_names_the_columns_the_bundle_publishes`, `kernel/tests/permission_boundary.rs` | a real file, with the columns of the third case of section 3, through `boundary::execute` with an `ApprovalSource` that keeps the prompt and approves; the line equals the literal, and equals the composer over the written manifest's `schema` past its first two entries | MB1: `execute` fills the field from an empty list |
| B2 | `a_hostile_column_name_reaches_the_prompt_with_its_hidden_characters_replaced`, same file | a real file with the fourth case's name alone, and a style with a literal colour; the source keeps the prompt and answers another word; the columns line equals the literal with U+FFFD in each replaced place and stands in `render` as a whole line; no control character but the line feed in `render`; the number of lines of `zone` alone; refused as not matched; no bundle and no staging folder | MB2: the replacement removed |
| C1 | `the_interactive_approval_requires_the_destination_name_and_refuses_everything_else`, `kernel/tests/publish_cli.rs`, one assertion added in its refusal loop | the real binary's stderr has the line for `zone` as a whole line | MC1: the line left out of `render` |
| C2 | `an_approve_flag_naming_a_different_destination_is_refused`, `kernel/tests/publish_cli.rs`, one assertion added; green before the change, so its proof is its mutation | stderr holds neither "approval required" nor "Columns published" | MC2: `PreNamedApproval` prints `render` |
| S1 | `the_summary_shows_a_hidden_character_in_the_match_columns_name_as_the_replacement_character`, the shell's `publish.rs` | a real file whose match column holds ESC; the summary's whole line equals the literal with U+FFFD in that place | MS1: `compose_summary` joins the names itself |

**Existing tests that change:** the helper `prompt` in `approval.rs` gains the field; C1's and C2's tests gain one assertion each. No other.

**Unchanged and green:** the shell's three `the_published_columns_line_…` tests, which reach the function through the import; the other tests of `approval.rs`, among them `the_exact_phrase_approves_and_surrounding_whitespace_is_tolerated`; the page's fixtures; the end-to-end suites `publish.mjs` and `colour.mjs`, whose three byte comparisons do not move.

## 5. Predictions, unchanged, invalidators, falsification

**Predictions:** section 3; each test green at the final commit; each mutation fails its test by name.

**Declared unchanged:** the two sentences; every other row of the prompt; `approval::check`; the phrase; the grant; both audit records; the manifest and every byte of the bundle; `digest_summary`'s fields and their order; every refusal text; stdout; the Tauri commands; `capabilities/`; `protocol/`; `engine/`; every manifest and lock file.

**Invalidators, each stops the piece and goes to the custodian:**
- the piece needs a command, a wire message, a serialization of `ApprovalPrompt`, a dependency, or a change to the phrase, the grant, the audit record or the digest's meaning;
- an existing test other than those of section 4 has to change;
- the shell's line changes for a name with none of the 79 characters;
- a mutation leaves its own test green, or its own test fails for another reason than the one section 4 gives; or C1 or S1 is green before the change. That a mutation also fails other tests of section 4, or the shell's test of the declared order, is expected and is recorded;
- the human's answer to question 1 is not (a): the form is then drafted again before any code, not amended.

**A wrong prediction, recorded as class 2:** preflight refuses the fourth case's name, or the style parser refuses S1's. K2 and K3 then carry the claim alone, and the form says so.

**Falsification.** The form is wrong if, after the change:
- the prompt and the app's summary carry different texts of the line for the same columns;
- the prompt names a column the bundle does not carry, or leaves one out;
- a column's name adds a line break to the prompt, or puts one of the 79 characters in it.

## 6. Instruments

Assertions only. No measurement and no docs/08 row.

## 7. Values and ceilings

No new constant. The line is bounded in names by the engine's `MAX_PROJECTED_ATTRIBUTES` (32). It is not bounded in length: a name is as long as the file makes it.

| file | ceiling, added plus removed |
|---|---|
| `kernel/src/permission/approval.rs` | 175 |
| `kernel/src/permission/boundary.rs` | 6 |
| `kernel/src/permission/mod.rs` | 6 |
| `kernel/tests/permission_boundary.rs` | 135 |
| `kernel/tests/publish_cli.rs` | 18 |
| `frontends/shell/src-tauri/src/publish.rs` | 90 |
| `frontends/shell/e2e/publish.mjs`, `frontends/shell/e2e/colour.mjs` | 6 together |
| `KNOWN-LIMITATIONS.md` | 8 |
| `kernel/README.md` | 8 |
| **total, 10 files** | **452** |

Counted by AUTONOMY section 21c: insertions plus deletions, tests and comments in, this form out. Command: `git diff --numstat origin/main...HEAD`, without this form's path. An overrun is class 8, and this section is not edited.

## 8. Block on sight

1. A changed byte in either of the human's sentences, or any new word in the prompt or the summary.
2. A second place that composes the line, or the shell's copy still there.
3. `ApprovalPrompt` serialized, or sent to the page or over the wire.
4. The field filled from anything but the attempt's own request.
5. The columns line below the warning or below the phrase.
6. A name cut, sorted, quoted or left out, or a comma changed.
7. A character outside the 79 replaced, or one of them printed.
8. A change to `approval::check`, the phrase, the grant, the audit record, `digest_summary`, a command or a capability file.
9. A test's hostile name set by hand in the prompt where section 4 says a real file.
10. An edit in `engine/`, `protocol/`, a manifest or a lock file.
11. KNOWN-LIMITATIONS words other than the ruled ones.
12. A mutation recorded without its run, or an overrun without its amendment.

## 9. Gates, posture, the three rules

**Full form and both gates** (AUTONOMY section 40 (ii): security, permissions, a piece that crosses modules).

- **Architect:** section 8 item by item; ADR-006 class 3; ADR-017's condition that the approval states the plain outcome; the module direction of docs/02; section 2.4 first.
- **Reviewer:** the whole diff; the two sentences compared by bytes with the directive; the 79 characters compared with `shownText`; each mutation's record; the ceilings by the command.
- **Suites:** the workspace tests with the engine's `fixture` feature, the shell crate's tests, format and clippy as CI runs them, the page's unit tests, the plan and cite checks. The tester runs `publish.mjs` and `colour.mjs` once at the final candidate.
- **Operator:** no row. The app's line changes only for a name with a hidden character, and the command line is developer tooling (ADR-017).

**Posture, the drafter's reading; each gate says its own.**
- (a) docs/09: the permission model does not change. A file's column name, which is untrusted text, newly reaches the approval prompt, with its hidden characters replaced.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call: changes nothing; no command and no capability is added.

**Posture (a) at the form gates, and the human's answer.** The architect says "changes": "The text a person reads before approving a publish at the command line now holds the names of the file's columns, which are untrusted text, with hidden characters replaced; who may publish, what must be typed and what is logged stay the same." The reviewer says "changes nothing": "docs/09 and what it requires stay as they are, with the same grant, approval and audit record; what is new is that a column name, which is untrusted text, is printed in the terminal's prompt, and that 79 control, direction and line-break characters are replaced there and in the app's line." Both say that (b) and (c) change nothing. The human accepted the change, the replacement of the 79 characters and what can still mislead by approving ADV-2026-12-27-35 (`state/directives/2026-12-27-the-humans-message-adv-2026-12-27-35-approved.md`). If a gate of the build finds more than that, the piece goes back to the human.

**The human's three rules of 2026-12-17.** None is touched.
- "An operation says which records it will use, and how many when that is known, beside its button." No button or operation is added. The line names columns, not records, and the summary's scope line stays.
- "Scrolling never changes a control that is not open." Nothing reads a scroll.
- "Opening a tool never moves the map." No tool is opened.

**Order:** after the covering piece, and after the light-lane batch that adds a comment to `approval.rs`. The branch starts from a main that holds both.

**Out-of-scope:** an ADR; the wire and `protocol/`; the data plane; persistence formats and the bundle; `engine/`; the prompt's other rows; `--approve`; refusal texts; release/v0.2. **Security posture and the approval surface are in scope,** which is why the form is full.

## 10. Amendments

None at the commit.

### Amendment 1, 2026-12-31 (post-result, closing): pull request 530 at e8ce69bc7dd019e1fe0aaa14cada72e767ec7df0

- **Size:** 337 lines added plus removed in ten files, by section 7's command; the ceiling is 452. Main was taken in once, by a merge at 8546cd5dd; the piece's own change is the same before and after it.
- **FAIL in all: four.** Three at the form: the architect's first gate, the reviewer's first and second. One at the build: the architect's gate at e05a38c66 (`state/consults/gates/2026-12-30-publish-approval-kernel-parity-build-gate-architect.md`), whose one blocking finding was a clause of limitation 66, so words alone.
- **After that FAIL the human let the piece go on as it is built** (ADV-2026-12-31-06). Five places of words changed, as ADV-2026-12-31-05 and ADV-2026-12-31-28 rule them after the reviewer's trial (`state/consults/gates/2026-12-31-the-approval-prompts-columns-line-the-new-words-tried-reviewer.md`): commit 02d1e3aa0, in `KNOWN-LIMITATIONS.md` and in one comment of `kernel/src/permission/approval.rs`. No line of code changed.
- **The reviewer's build gate read e8ce69bc7, whole, once: PASS WITH NOTES** (`state/consults/gates/2026-12-30-publish-approval-kernel-parity-build-gate-reviewer.md`). Its three notes are ruled by ADV-2026-12-31-35. A test for the replacement in a second or later column name is still missing: the reviewer's mutation there stayed green, and the code is right. The test and one clearer clause of limitation 66 come in the next light batch after the merge, and the node says so until then.
- **Section 2.4's table lacks three rows.** Two are named in check 1 of the architect's report, the third in check 6 of the reviewer's. They ask for no code, and limitation 66 does not claim that its list is whole.
- **Posture:** neither build gate finds more than the human approved with ADV-2026-12-27-35.
- **The two suites, once each at e8ce69bc7, both passed:** `state/consults/gates/2026-12-31-publish-approval-kernel-parity-the-two-suites-tester-report.md`. They reach the export through the development build's own seam, so the system's Save picker was not exercised. The first build before them stopped at the type check, because the checkout's packages were older than its lockfile; no suite had run then.
- **CI at e8ce69bc7:** 20 rows, all green. The workspace tests: macOS jobs 164006483379 and 164006474974, Windows jobs 164006485781 and 164006476678; the shell's type check, build and tests: jobs 163995286044 and 163995279044. Both macOS jobs were started a second time, once, since the first had found no machine and had run no step.
