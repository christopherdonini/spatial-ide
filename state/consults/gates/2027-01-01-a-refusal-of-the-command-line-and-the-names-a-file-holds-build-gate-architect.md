VERDICT: PASS WITH NOTES - the command line's prints, at f76b5aad, architect: the cleaning stands at the edge alone yes; the audit record as before yes; an ADR or document touched beyond the plan none; a limitation owed no; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/gates/2027-01-01-a-refusal-of-the-command-line-and-the-names-a-file-holds-build-gate-architect.md

I read only and ran nothing. The check list was still unfinished at my last look, with the three test runs among the open jobs. The pass rests on the code. The macOS and Linux runs must be green before the merge (answer 7).

## The thirteen answers

**1. The owner.**
- Its place is right at HEAD. `shown_text` is `pub` in `kernel/src/shown.rs`, and `is_hidden` moved there and is private. It is called by `publish-bundle` (four prints), `slice-host` (two rows), `verify-bundle` (one row) and, inside the crate, `compose_published_columns`.
- The module doc says who must call it and which prints stay raw. I compared its list with every print in `kernel/src` and `kernel/examples`. Each statement is true.
- One kind of print is missing from the doc: refusals printed as `Debug` (D1).
- No code outside the kernel's own programs calls it directly. The shell reaches it only through `compose_published_columns`, as form 2.1 orders. The doc speaks of the kernel's command-line programs and invites nobody else.

**2. The edge.**
- The cleaning stands at the print. The diff touches no error type, `Display`, error field, log reader, SKP text or shell file.
- `compose_published_columns` does sit deeper, but it already replaced the same set there. Same predicate, same replacement, same output. The builder's remark is right and is no departure.
- Do programs read text that now passes through it? I found none that takes a name out of it. The kernel's scripts read the rows `open` and `connection`, which are untouched. `app_data_dir_resolution.rs` compares the start of an `--audit-show` line, and its path holds no such character.

**3. The audit record, row R2.**
- The file is unchanged. `audit_show` reads bytes, `render_audit_log` is untouched, and T5 compares the log's bytes afterwards.
- The print is no longer the exact text. The module doc of `publish-bundle` says so at `--audit-show`, names an unknown outcome's text, and says where the exact text stays. That is the right place for a person who reads about the tool.
- The printed line itself gives no sign but U+FFFD. The reader's words "reported as itself" are now loose for such a text. The form accepted that, and the doc covers it.
- docs/09 asks that actions be attributable and logged, and says nothing of the print. ADR-017's Exposure review asks for a record a person can read without a decoder, one sentence for each pair. The change helps that: a line feed in a field can no longer start a false row. I found no promise of an exact print in any ADR.
- The reader's rule that bytes which are not valid UTF-8 are never repaired and then read still holds. The replacement comes after a valid record has been rendered.

**4. The two `bounded`, `one_line` and `shownText.ts`.**
- Leaving them is right. The two `bounded` shape texts on the wire, take control characters alone and cut. `one_line` writes a line feed in its own way. `shownText.ts` is TypeScript and cuts.
- It is written down in `shown.rs`. `one_line` names `shownText.ts` as its source of the set.
- No later piece is owed. A lead only: the shell's Rust side depends on the kernel, so `one_line` could take the kernel's set when it is next changed. Then the set would stand twice and not three times.

**5. The rows left raw.**
- R7 to R10 and R12 are as the form has them, and the reasons hold. No sentence of the build claims more.
- The node on the prompt's three rows gets what it needs. `shown_text` can be called from `approval.rs`, and comparing a text with its cleaned form tells whether it holds one of the 79, without opening `is_hidden`. That piece must then change the "Left raw" list. It must also decide on the name to type, because a cleaned phrase would match no answer.

**6. The cost that was taken.**
- It is as form 2.7 says. `check` compares with the exact phrase, `ApprovalRefused` carries it, and only the print in `main` cleans it. The prompt prints it raw.
- `PreNamedApproval` shows no prompt, and the exact name is the last part of `--out`. Nothing is approved that was refused before.
- It is no wider for the phrase. Any path in a refusal is cleaned in the same way, for example a staging folder left behind. That follows from row R1 and needs no new words.

**7. Portability.**
- The product code is the same on every system.
- T6 and T7 make a folder whose name holds U+202E. The form says this was not verified for Windows and macOS, and section 5 makes a refusal a stop. The builder's run settles Windows. macOS and Linux are settled only by their checks.
- T7 takes the system's separator and leaves out the system's own message. T8's path is refused on every system. T9 uses a fixed folder name under the temporary folder, as the neighbouring tests do.

**8. Documents.**
- `kernel/README.md`: the four new pins name tests that exist. The form is in the list. The clause on when it was verified counts four pins and one form, which is right. Its commit is the one with the change, and the last commit altered comment lines alone, by the builder's account. No line was added to the index.
- Module doc of `shown.rs`: true, with D1. Its doc link resolves, since `permission` exports the function.
- Module doc of `publish-bundle`: each clause is true.
- The doc of `compose_published_columns` stays true.
- Item 66 stays true. I found no stale mention of `is_hidden` in the limitations, in `docs` or in the README files.

**9. The four joins.** None is untrue at HEAD.
- The head line on the gates: true.
- The subject in 2.7: true.
- The words before the proposed limitation: true. The words after them are the reviewer's.
- The first lines of the posture: true.

Section 9 (b) is not one of the four, and its count is wrong (D2).

**10. Is a limitation owed?** No.
- What stays raw is older than this piece, and the node on the prompt already carries the part that matters.
- These tools are not in the packaged app.
- The one new effect on a reader, in `--audit-show`, is said at the tool.

The proposed words are true at HEAD, and I would change no clause. Their second sentence would become untrue when the prompt's rows are changed. If the advisor enters a limitation all the same, it belongs apart from this pull request. It would be an eleventh file, and it is best written after the node on the prompt.

**11. Section 8 and the stops.**

Section 8:
- A second list of the 79: none. `HIDDEN` in the test is five sample names.
- `shown_text` inside an error, a `Display` or the log's reader: none. What the shell reads: only through the columns line, as 2.1 orders.
- A changed word, a changed exit code, an edited old test: none. One import line of `publish_cli.rs` grew.
- A new test that compares with the function's output: none, all are literals.
- Prefix, message and line end cleaned as one: none.
- A `pub` item without a product caller: none.

Section 5, the way is wrong if:
- a refusal breaks its line on purpose: none known, and I did not search again.
- a program of ours reads a name out of stderr: none found.
- T4 is red before the change: no, by the builder's report.
- a print outside table 0.1 shows a hidden character in T1: no.

Section 5, the build stops if:
- an old test needs an edit: no.
- the engine, `protocol/`, the shell, a manifest or a lock file is needed: no.
- the engine does not open the file of T1 or T9: it does, by the builder's run.
- a system refuses the folder name: not on Windows, the others are open.
- a word must change: no.
- a predicted red is green, T3 is red, or a mutation stays green: no, by the builder's report. The reviewer tries the mutations.
- the stop of section 7: 349 lines and 10 files, under 480 and at 10.

**12. The three rules of 2026-12-17.** None is met, as the form says. The piece has no control, no scrolling, no tool that opens and no map.

**13. Posture.**
- (a) docs/09: changes nothing. Grants, approval, logging and redaction are the same code as before.
- (a), row R2 by name: changes nothing. The record on disk and its reader are untouched, and only the characters that reach the terminal differ.
- (b) How the data plane admits a consumer, ADR-019 and ADR-020: changes nothing. Two printed rows differ; address, token and origin check do not.
- (c) What the page may call: changes nothing. No command, message or permission is touched.

## Findings

**D1. Documentation. Does not block.** `kernel/src/shown.rs`, module doc. It says each program must call the function for every print that holds such a text. `slice-host` and `time-open` return their error from `main`. That print holds such text, is not cleaned here and is not in the list of raw ones. The form has it as R11. The next author would read it as a forgotten place.

OLD:
```
//! shell's console in a development build.
```
NEW:
```
//! shell's console in a development build.
//!
//! **Neither cleaned here nor raw:** the refusals of `slice-host` and `time-open`. They return the
//! error from `main`, and Rust prints its `Debug`, which escapes these characters.
```

**D2. Documentation. Does not block.** The form, section 9 (b), says that `slice-host` changes one printed row. It changes two, as the builder says. The conclusion stands. The form is append-only, so this goes into section 10.

OLD:
```
None.
```
NEW:
```
**Amendment 1, made after the build; a correction of the record.** Section 9 (b) says that `slice-host` changes one printed row. It changes two, `crs` and `geoparquet` (rows R6 and R6b). The conclusion of (b) stands.
```

**D3. Documentation. Does not block, and is optional.** `kernel/README.md`, the row on the binaries. The index lists the interfaces the module owns, and the new public function is not named. The form did not order it.

OLD:
```
example (`kernel/examples/verify-bundle.rs`) · pinned by
```
NEW:
```
example (`kernel/examples/verify-bundle.rs`), the three programs that call `spatial_kernel::shown::shown_text` · pinned by
```

There is no finding of Architecture, Security, Correctness or Evidence.

## For the advisor, in one place

1. The limitation: my answer is no. If yes, then apart from this pull request and after the node on the prompt.
2. D1 and D2 are pairs of words, and D3 is a choice. None changes what the code does.
3. None of the four joins is untrue.
4. Two leads, neither owed: `one_line` could take the kernel's set when it is next changed, and the two `bounded` in the kernel do the same work twice.

## What I did not establish

- The result of the checks. Format, the cfg boundary and the ported notices had passed; the test runs on Windows, macOS and Linux were still going.
- That the last commit changes comment lines alone. I saw the whole diff, not each commit. The checks run at HEAD and would cover it.
- The reds, greens and mutations. They are the builder's report and the reviewer's work.
- That `Debug` escapes all 79 characters. It is known of Rust and was not run.
- How a real terminal draws any of this.
- Whether the repository's Node scripts and spikes print such text. The form leaves them out too.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
