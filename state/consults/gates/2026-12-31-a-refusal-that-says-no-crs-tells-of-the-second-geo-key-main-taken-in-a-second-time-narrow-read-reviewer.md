VERDICT: PASS WITH NOTES — a refusal tells of the second geo key, main taken in a second time, narrow read at 62c485876, reviewer: messages as approved 3 of 3; code lines changed by hand 0; clauses signed 26 of 26; the piece's change the same yes; places that build the two errors 3, without the addition 0; meeting places agree 7 of 7; size 539 lines in 8 files; still open 3; posture (a) changes nothing (b) changes nothing (c) changes nothing. Branch: cut/a-refusal-tells-of-the-second-geo-key @ 62c4858762b40a3b036eadf84f1c234999196abe

REPORT PATH: state/consults/gates/2026-12-31-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-main-taken-in-a-second-time-narrow-read-reviewer.md

# What blocks

- **Correctness:** none.
- **Evidence:** none found. The Windows job of the Rust workspace had not ended when I last looked (check 7). The merge request waits for it.
- **Documentation, must fix before the merge:** D1.

**D1. The text of pull request 493 does not hold the two corrections of the first narrow read's D2.** The custodian's line under that report says they are done. In the text I read now, neither is there. It is not the human's wording, so no re-gate is needed.

1. The second bullet under "What is left" still leaves out the condition that the app can read the other key. Without it the bullet is untrue for a key that names a column missing from its own columns: there the message says that another key cannot be used. Words that are true:
   > It says nothing of another key the app can read that gives its CRS as a text, or only for a column other than the geometry column that key names (item 108 of `KNOWN-LIMITATIONS.md`).
   - "the app can read": `read_other_key` gives a value.
   - "as a text": `GeoMeta::parse` sets `declared_crs` for an object alone; test E5.
   - "only for a column other than": `parse` reads `crs` from the entry of `primary_column` alone.
2. The list of replaced sentences still leaves out the comment on mutation M11 in engine/tests/a_refusal_tells_of_the_second_geo_key.rs. It also lacks the sentence that ADV-2026-12-26-03 corrected (518ec4e3a).

The same text is out of date in four more places:
- The approval is still awaited there; it was given on 2026-12-31.
- The runs are those at b97b721b5.
- The first narrow read is said to be running.
- The four merges of main are not named.

# 1. The approved messages: 3 of 3, byte for byte

r-01-messages.py takes the three fenced texts from the approval file. It builds each message from the string literals of the code at H and compares the bytes.

| Message | Approved | Composed | First difference | Test that holds it whole |
|---|---|---|---|---|
| 1, another key gives a CRS | 466 bytes | 466 | none | E1 `a_null_crs_beside_a_key_that_gives_one_says_so_in_the_refusal`; K1 `the_refusal_that_tells_of_another_key_reaches_the_wire_with_no_new_field` |
| 2, another key cannot be used | 441 | 441 | none | E6 `another_key_that_cannot_be_used_is_told_of` |
| 3, the format's default contradicted | 635 | 635 | none | K1, its third text; E3 holds the `detail` |

- **Symbols that write 1 and 2:** the `Display` arm of `EngineError::CrsUndeclared`, the `detail` of `crs::admit`, and `tell_of_other_geo_keys`.
- **Symbols that write 3:** the `Display` arm of `EngineError::FormatDefaultContradicted`, `sanity_check` and `convict_or_record`, and `tell_of_other_geo_keys`.
- **Filled places:** in all three, the count of keys. In 3 also the level, the four numbers (twice), the rule with the file's version, and the two limits.
- The copies in E1, E6, K1 and the shell's test equal the approved texts too.
- The approval stands in both of the human's messages of 2026-12-31.

r-01 ended with one FAIL, on its own count and not on a message. It counted the `detail` literals to the end of the file instead of to the end of `convict_or_record`, and found 6. I did not edit it. r-03-detail.py cuts the function at its own brace: one literal there, and it is the one r-01 used.

# 2. The one sentence, 518ec4e3a

- W is R with the ruled pair put in, and nothing else. One file changes.
- At H the comment line has 1155 bytes and the hash that ADV-2026-12-26-03 gives.
- The sentence is true at H. A key that names a column missing from its own columns is refused by `parse`, so it is no longer covered by the sentence.

# 3. No code line by hand

No line of code that is not a comment or a document was changed by hand after b97b721b5, neither in W nor in one of the four merges.

| Merge | Parents as named | Lines in neither parent | Tree equals git's own merge of the parents |
|---|---|---|---|
| e8f2f4427 | yes | 0 | yes |
| a76168186 | yes | 0 | yes |
| 7d5b0b0f3 | yes | 0 | yes |
| 62c485876 | yes | 0 | yes |

r-02-merge.py ended with one FAIL: it expected the combined diff of the last merge to be empty. That diff shows KNOWN-LIMITATIONS.md alone. The piece's comment line under item 108 stands two lines above a line of item 109 that main changed, so git shows both sides in one hunk. The other two columns settle it: no line is new and git makes the same tree. I did not edit the script.

# 4. The piece's own change

The same. B to W against M to H: the same 8 files, and every added or removed line equal in each. With context lines, seven files are equal; KNOWN-LIMITATIONS.md differs only in main's lines around the piece's.

# 5. What was signed is still true at H

Main has not touched engine/src/dataset.rs, geoparquet.rs, crs.rs or error.rs since B. The rest was read again.

| Text | True | Shown by |
|---|---|---|
| Item 108, four sentences on this refusal | 6 of 6 | E1 to E6, E8, K1; `any_other_gives_crs`, `GeoMeta::parse` |
| Its comment line | 7 of 7 | the rulings and both cited reports exist at H; `shownRefusal` in `admitProject` and `admitRecovered` still cuts the message and each field at 1,024 units; `push_str` puts the addition last in `detail` |
| Comment of `tell_of_other_geo_keys` | 7 of 7 | its body; three call places in `open_inner`; `any_other_gives_crs` has this one caller, after both early returns |
| engine/README.md, the clause under "Typed refusals" | 4 of 4 | the two kinds of case; the named function; both pinned tests exist |
| engine/README.md, "Last verified at" | 2 of 2 | both tests exist at 72d72afc0 and at H; the clause is the last on main's line |

Main reworked the list of recovered changes in RecoveryOffer.tsx. The cut of a refusal there is as before.

# 6. The meeting places

1. **KNOWN-LIMITATIONS.md:** agrees. Of 110 items only 108 differs from main's, and main left 108 as at B. No number stands twice. The 29 comment lines at column 0 are main's. Of main's new and changed items, 101 (its comment) and 123 come near this refusal; both still fit.
2. **engine/README.md:** agrees. Two lines differ, each main's line with the piece's clause at its end.
3. **Places that build the two errors:** agree. There are three, as the first narrow read counted, and each passes the addition:
   - `open_inner`, for a version that is not pinned;
   - `admit` in engine/src/crs.rs, whose one product call is wrapped;
   - `convict_or_record`, reached through `sanity_check` alone, whose one call is wrapped.
4. **kernel/src/skp.rs:** agrees. The tree kernel/src is main's. `error_of` passes the text whole. The kernel's own cut (`bounded`) is not on this path. The tests and suites that compare these texts use files with one key.
5. **The wire:** agrees. The tree protocol/ is main's, no code or field is new, and the counts of protocol literals are main's in all eight files.
6. **RefusalBlock.test.tsx:** agrees. Main's file stands whole at the head of the file at H, with its literals at skp/0.23. The piece's test follows and has none.
7. **The session log:** agrees.
   - The page writes these refusals in one line each: `admission-refused`, uncut, and `reopen-refused` and `recover-refused`, cut.
   - Main writes the same lines without the addition.
   - What is new in the log is the engine's fixed words and one count: no column name, no path, no text of another key.
   - The version text and the numbers of the first key reach the log on main already.

# 7. The runs

I rest on CI at H and ran no test. The runs exist at H, by the head's full hash. No check had failed.
- **Passed:** the Rust workspace on macOS and on Ubuntu (runs 53054259401 and 53054290338), the format check, the shell's workflow, the governance workflow with its checks of cites, quotes, test claims and plan, the sign-off, the exposure scan, and the installer's build.
- **Not ended:** the Rust workspace on Windows, in both runs.

# 8. The figures

`8 files changed, 528 insertions(+), 11 deletions(-)`

| Part | At H | Expected | Ceiling |
|---|---|---|---|
| Product | 92 | 75 | 100 |
| Tests | 440 | 390 | 480 |
| Documents | 7 | 8 | 15 |
| Files | 8 | – | 8 |

No ceiling is passed.

# 9. What still stands open

1. **The closing amendment.** The form on main ends at Amendment 1. It owes, as references:
   - by item 4 of ADV-2026-12-25-17, as class 2: the worker's M11 was made in another way than described and turned one more test red; the worker went on where section 7 stops; and the reviewer's run;
   - by item 5: the final figures of check 8 beside the expected ones, with no class 8.
2. **D1,** the text of the pull request, with this read's result.
3. **The Windows job at H.**

At the merge: without squashing, as the pull request says, since the tests and engine/README.md name commits of the branch.

Found done: the human's answer; the sentence of ADV-2026-12-26-03; the count of the building places after main was taken in (section 10 of the form), done again here. The first narrow read found the note for the node on a `crs` given as a text done; I did not look again.

# 10. Posture

- **(a) docs/09:** changes nothing. The same reader reads the same footer; fixed words and a count come out.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing. The refusal comes before any dataset or stream, and protocol/ is main's.
- **(c) What the page may call, or capabilities/:** changes nothing. The tree frontends/shell/src-tauri is main's.

# What I did not establish

- The outcome of the Windows job.
- The form's limits L3 and L4 by a run. They rest on reading, as before.
- `verify-mutation` at H: no workflow I read runs it. No test text of the piece changed after its last pass.

# Departures

- Two scripts ended with a FAIL of their own expectation (checks 1 and 3). Both are handed back unedited.
- One call began with a `cd` that failed and moved nothing.
- r-02 used `git merge-tree --write-tree`, which can write objects to the repository's store. No ref, index or file of the checkout changed; the checkout is at H and clean.
- One diff printed more than the tool shows. I ran it again in parts and did not open the saved copy.
- I read the state and the text of the pull request over the network, by reading calls only.

Scripts in D:/wt-data/crsrefusal-narrow-0101/r, each run once; two copies of the shell's test, for the comparison in check 6, lie beside them:

| Script | Bytes | sha256 |
|---|---|---|
| r-01-messages.py | 4414 | 143fed29fea75f01044220ce63494108e90fff9bbbc32b346d2cf2e9427b6423 |
| r-02-merge.py | 5905 | 47ba2f0911d969e440cdca2fa979727fb5131b260dd4137dff47c4556c283aa6 |
| r-03-detail.py | 791 | 520e8b63abc592f82138db8aff6d1a1d07b1e555651d0c00b0213546ba8b4b68 |

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
