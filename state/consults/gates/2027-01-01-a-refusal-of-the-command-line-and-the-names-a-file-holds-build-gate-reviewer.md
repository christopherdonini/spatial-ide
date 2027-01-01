VERDICT: PASS WITH NOTES - the command line's prints, at f76b5aad, reviewer: lines 349 of 480, files 10 of 10; a hidden character through a cleaned row no; a print that no row names: the text Rust prints when a library panics; mutations red 9 of 10 (all 7 ordered, 2 of my 3); a limitation owed no; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/the-command-line-prints-without-hidden-characters` @ f76b5aad14514a4d47107ae1fb25ef935d09b1a5, base b6c682128. Order checked by size and hash. One hold, 09:22:51Z to 09:27:24Z. The floor held at every reading. "Seen" means I ran it; "by reading" means I did not.

**The last commit.** f76b5aad1 changes only module doc lines of `shown.rs`, so the builder's whole run at 95df63862 carries: 84 result lines, all ok. At f76b5aad I ran the three test files (16, 4 and 1 passed), the set's test and `cargo doc`, which has no warning on `shown.rs`.

## Answers

**1. Bounds.** 323 added, 26 removed, 10 files, each within its estimate in section 7. No manifest, lock file, protocol, engine or shell file, and none of the three excluded kernel files.

**2. The rows.**
- R1 `main`, R2 and R3 `audit_show`, R4 `run`, all in `publish-bundle`: cleaned.
- R5 `main` of `verify-bundle`: cleaned. `state` is a fixed word.
- R6 and R6b `main` of `slice-host`: cleaned.
- R7 `ApprovalPrompt::render`: left; its columns line is cleaned.
- R8 the `bundle` row; R9 `boundary`'s outcome row, `Staging`'s drop, the session end in `lib.rs`, `store.rs`; R10; R12: left.
- R11: nothing owed, and now seen (below).
- I listed every print macro and standard stream in the kernel, engine, renderer, data plane and SKP sources. One print has no row: panic text (F1).

**3. Can one still get through R1 to R6b?** No. I ran the built programs with hidden characters in an argument, a dataset name, folders, a destination, a style, damaged files, a log and bundles. No raw one came out of a cleaned row. `shown_text` takes whole text, so no character can be cut. The argument messages go through `main`. The Ctrl-C thread prints fixed words, or a system message (R10). No source chain is printed. The way round is a panic: Rust prints it before any row is reached (F1).

*Addition on R11, seen in the same hold.*
- `slice-host`, a file whose encoding text holds U+202E: stderr has the escape `\u{202e}` inside `GeoMetadata("...")`. A path with U+202E and U+001B: both escaped. An unknown argument with four of them: all escaped.
- `time-open`, the same unknown argument: all escaped. Its debug build refuses before it opens a file, so its refusal of a file was not run; by reading it returns the same `EngineError`.
- All 79, by a small program outside the checkout: `Debug` of a text, of a boxed text and of a system error holding a text leaves none raw.
- `EngineError` derives `Debug` and its fields are texts and numbers. The only hand-written `Debug` in the kernel and engine is `PublishGrant`'s, which is no error.

**4. The order of cleaning.** True at all seven print calls: the message or value alone, then prefix and line end. By the code, a message that ends in a break shows U+FFFD there. I met none. Breaks inside do exist: the storage engine's source has an out-of-memory text with a list of solutions on lines of its own. A person could meet it on a publish larger than memory, as one line with U+FFFD at the breaks. No refusal of ours in the trials lost a break, so F6 stands.

**5. Who shares the text.** The diff touches no error type, `Display`, field, log reader or wire text. T4 pins the exact name in the error. Writing the log is untouched code, and T5 compares the log's bytes.

**6. The moved set.** `is_hidden` has the same body. The unchanged test of F5 pins all 79 over the whole of Unicode through `compose_published_columns`, green at the head. There is no second list; `HIDDEN` in the new test is five sample names.

**7. The tests.** None passes for a wrong reason. The base's reds are for the form's reasons.
- T6 and T7: a raw mark in the middle of the path, or in the system's words, would stay green. One call cleans the whole text, so this is no fault today.
- T8: in CI the plain workspace test run builds the examples first, so the trap does not hold there. It holds for a person who runs this one file after a change.
- T9: one limit of 60 s covers both rows. `Host`'s drop kills and waits on each way out, a failed assertion included. The reader thread ends with the pipe. It cannot hang, and leaves a process only if the test process itself is killed.

**8. Mutations.** Each alone, each red at its own assertion and not at compiling, and the tree empty after each.
- T1, T2, T5, T6, T8, T9 (crs), T9 (version): red. The version's red is its own assertion, which the base never reached.
- Mine: prefix, message and line end cleaned as one text: red in T1, T2 and T3. `is_control` narrowed to seven-bit controls: red in T1. `verify-bundle` cleaning only a detail that begins with `unsafe`: **green** (F2).
- The last test run, on the unchanged tree: green.

**9. Other systems.** Cannot say. `ci.txt` was still the early list at my last look: all workspace test jobs in progress, and no test names. The workflow runs the whole workspace on Windows, Ubuntu and macOS, and no new test is switched off for a system, so they do run there. By reading, T6's tail, T7's start and T1's line ends hold on each.

**10. The words.**
- `shown.rs`: true. Its list of what is left raw lacks panic text (F1).
- The sentence at `--audit-show`: true, seen, an unknown outcome included.
- `kernel/README.md`: true. The four pins and the form exist.
- The three examples of 2.4: 2 is printed exactly so, and the row of 3 too. 1 is right, with three more names in the test's file.

**11. The four joins.** None is untrue: both form gates passed with nothing blocking; no script reads a name out of a refusal; the limitation's words are those of my form gate; both gates said "changes nothing", R2 by name. The sentence in 9 (b) that is wrong is not one of them (F3).

**12. A limitation owed? No.** The list says what the app does not do, and none of these tools is in the packaged app. No text for users claims that every row is cleaned. The module doc names what is left, and the prompt's rows have a node of their own. The words, tried at the built program:
- "two rows of `slice-host`", "not every row", and the second sentence on destination, grantor, name to type and bundle row: true, seen.
- "a replacement character in place of each": **not right**. A column's U+0000 is shown as written text, and a FAILED row on a wrong style version showed escapes such as `\u{1b}` (F4).

If the advisor still wants it: a new item 135 at the end of the part "On main since v0.1.0", beside item 66 in subject.

**13. Section 8.** Second list: none. `shown_text` in an error, a `Display` or the log reader: none. Something the shell reads: only through `compose_published_columns`, which 2.1 orders; its output is unchanged and pinned, so this is no block. Changed word, exit code or old test: none; one import line of the test file grew. Comparison with `shown_text`'s own output: none. All cleaned as one: none. `pub` without a product caller: none.
Stops of section 5: no old test edited; no engine, protocol, shell, manifest or lock file; the files of T1 and T9 open; the folder names were taken on Windows, elsewhere not shown; no word changed; the reds and greens on the base as predicted; T3 green there; no mutation of the form stayed green; 480 and 10 not passed. None met.

**14. CI.** I rest on no CI result. The checks for this head were not finished in what I was given.

**15. The three rules.** None is met: no button, no scrolling control or tool that opens, no map.

**16. Posture.**
- (a) docs/09: changes nothing. Row R2 by name: a cleaned line of `--audit-show` changes nothing that docs/09 says of the audit record. Actions stay attributable and logged, the file keeps its bytes, and only the shown line differs.
- (b) How the data plane admits a consumer: changes nothing. Origin check, tickets and address are untouched code.
- (c) What the page may call: changes nothing. No command or permission is touched.

## Findings

**F1. Documentation. Does not block.** A print that table 0.1 does not name. When a library panics, Rust prints the panic's text raw to stderr, past every row. No panic hook is set in the kernel or engine.
- Seen: 6 of 120 damaged partitions made `verify-bundle` panic; the three outputs I read held no text of the bundle.
- By reading: the `duckdb` crate panics with the engine's message when a fetch fails (`FETCH_PANIC_PREFIX`, `engine/src/stream.rs`), and such a message can hold the file's path. `slice-host` can meet it while it serves a damaged file. In `publish-bundle` my damaged files failed before the fetch and came out cleaned.

It does not block: it was so before, R1 to R6b hold, and section 1 does not claim every print. Comment lines in `kernel/src/shown.rs`:
OLD:
```
//! shell's console in a development build.
```
NEW:
```
//! shell's console in a development build; and what Rust itself prints when a library panics, such
//! as the storage engine's message for a failed fetch.
```
The table's missing row is named in the form's next amendment.

**F2. Evidence. Does not block.** T8 pins one kind of failure. A `verify-bundle` that cleans only details beginning with `unsafe` stays green. One print serves every failure today, and my trials of the CRS, the frame and a missing bundle came out cleaned. Described change, optional: T8 gains a second bundle whose `crs.source` holds U+001B, compared with its literal row.

**F3. Documentation. Does not block.** Section 9 (b) of the form miscounts. By amendment, as the form is append-only:
OLD:
```
`slice-host` changes one printed row; its origin check
```
NEW:
```
`slice-host` changes two printed rows (R6, R6b); its origin check
```

**F4. Documentation. Does not block.** The proposed limitation, only if it is ruled owed.
OLD:
```
show a replacement character in place of each of 79 hidden characters, but not every row these tools print does.**
```
NEW:
```
show none of 79 hidden characters as itself, but a replacement character or a written code in its place; not every row these tools print does so.**
```

**F5. Correctness, older than this piece. Does not block; a lead.** On a damaged partition whose hash fits its manifest, `verify-bundle` can end by a panic (6 of 120) or by a failed memory request (1 of 120) and prints no FAILED row. The exit code is still not zero. The tool is meant for bundles made elsewhere.

## For the advisor, in one place

1. F1: the unnamed print. Is naming it enough, or does a panic hook become a node of its own?
2. The limitation: I say not owed. If it is, take F4's words.
3. F3, for the form's amendment.
4. F5, as a lead for the plan.

On the builder's notes: 9 (b) is wrong as they say. `compose_published_columns` calling `shown_text` is as the form orders.

## Not established

- CI at this head on any system, and with it T6 and T7 on macOS and Linux. To be read before the merge.
- A failed fetch printed raw by a running program: by reading only. I took no second hold for it.
- `time-open` refusing a file, which needs a release build.
- The shell crate was not built. No real terminal was watched.
- One search of mine left the places you named: a read-only look in the installed packages' folder for the crate's panic line. Nothing was changed there.

Final status of the checkout: empty, at f76b5aad. Nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-a-refusal-of-the-command-line-and-the-names-a-file-holds-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
