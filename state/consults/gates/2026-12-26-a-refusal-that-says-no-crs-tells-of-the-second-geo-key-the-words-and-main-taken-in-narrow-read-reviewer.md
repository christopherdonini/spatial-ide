VERDICT: PASS WITH NOTES — a refusal tells of the second geo key, the words and main taken in, narrow read at b97b721b5, reviewer: words as ruled 7 of 7; code lines changed by hand 0; clauses signed 21 of 22; the piece's change the same yes; places that build the two errors 3, without the addition 0; meeting places agree 7 of 7; size 539 lines in 8 files; still open 6; posture (a) changes nothing (b) changes nothing (c) changes nothing. Branch: cut/a-refusal-tells-of-the-second-geo-key @ b97b721b564551d41aa32b3a8115ff0a52f2ccd4

REPORT PATH: state/consults/gates/2026-12-26-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-the-words-and-main-taken-in-narrow-read-reviewer.md

# What blocks

- **Correctness:** none. **Evidence:** none.
- **Documentation, must fix before the merge:** D1 and D2.

**D1. One clause of item 108's new comment line is not true in every case. It goes to the advisor.** The sentences the user reads are true. The clause stands only in the source comment and is the advisor's wording, not the human's.

As it stands: "A key that gives a reference system only for a column it does not name is read as giving none (limit L6 of the form)."

- The case: another key whose `primary_column` is `geometry`, while its `columns` holds only `geom_far`, with a `crs` object there. It gives a reference system only for a column it does not name.
- What the code does: `GeoMeta::parse` in engine/src/geoparquet.rs refuses that key, because the named column is missing in `columns`. So `read_other_key` gives `None`, `some_unusable` is set, and the message says that at least one other key cannot be used and that it is not known whether it gives a CRS (S-3). The key is set aside, not read as giving none.
- This is by reading; I ran nothing. The build gate's probe has a row on such a CRS, and its result is today's message. So that row did not cover a key whose named column is missing.
- Sentence 4 of the item has the missing condition: "a key the app can read".

Words that would be true:

> A key the app can read that gives a reference system only for a column other than the geometry column it names is read as giving none (limit L6 of the form).

Checked clause by clause:
- "the app can read": `read_other_key` gives a value.
- "only for a column other than the geometry column it names": `parse` takes `crs` from the entry of `primary_column` alone.
- "is read as giving none": `declared_crs` is then `None`, and `any_other_gives_crs` passes over the key.

The fix changes one comment line and no line count. The sha256 that ADV-2026-12-25-17 gives for the comment line then no longer holds, so the new ruling should carry a new one.

**D2. The text of pull request 493 (a draft)** needs two small changes before it is made ready:
- Its list "Replaced sentences that are not the human's" leaves out the comment on mutation M11 in engine/tests/a_refusal_tells_of_the_second_geo_key.rs.
- Under "What is left", "It says nothing of another key that gives its CRS as a text, or only for a column which that key does not name" has the gap of D1. Put "another key the app can read that gives" for "another key that gives".

# 1. The words

Script r-01-words.py ended 0 with no FAIL. It takes the new texts from the ruling and the joined paper, builds the expected file from G, and compares it with W.

| Text | As ruled in W | Old text left | Still so at H |
|---|---|---|---|
| 1, four sentences (456 bytes and sha256 as ruled) | yes | no | yes |
| 1, comment line (1115 bytes and sha256 as ruled) | yes | new line | yes |
| 2a, end of the comment of `any_other_gives_crs` | yes | no | yes |
| 2b, comment of `tell_of_other_geo_keys` (538 bytes and sha256 as ruled) | yes | no | yes |
| 2c, three lines on M11 for the two old ones | yes | no | yes |
| 2d, clause off "Open and admission", at the end of "Typed refusals" | yes | no | yes |
| 2e, clause at the end of "Last verified at" | yes | addition | yes |

- The paragraph is 1622 bytes with the ruled sha256, at W and at H.
- The comment stands after the item's two comment lines and before the empty line.
- W changes nothing else. KNOWN-LIMITATIONS.md and the test file equal G with the ruled texts put in, byte for byte. The other three files equal G outside the ruled places.

# 2. The clauses, signed at H

E1 to E9, K1 and the M numbers are the form's section 4. The probe is the reviewer's build gate's, at 72d72afc0. The piece's three engine source files at H are the same as in W, and between G and W only comments changed, so its results stand.

**Item 108, four sentences: 6 of 6 true**

| Clause | True | Shown by |
|---|---|---|
| the file can be refused as declaring none | yes | E1, E2, E4 |
| says in brackets if another key gives one for the column that key names | yes | E1 to E4, E8; `any_other_gives_crs` |
| or if another key cannot be used | yes | E6, M6 |
| does not say which reference system | yes | E8, K1, M8 |
| silent on a readable key that gives it as a text | yes | E5 |
| silent on a readable key that gives it only for a column other than the one it names | yes | the probe; `GeoMeta::parse` |

**The comment line: 6 of 7 true**

| Clause | True | Shown by |
|---|---|---|
| whose words, which ruling, which form and gates | yes | the ruling; the three files exist at H |
| the last clause of the fourth is the reviewer's | yes | the joined paper, section 1 |
| adds fixed words and a count, no text of another key | yes | `tell_of_other_geo_keys`; E8, K1 |
| the sentence on limit L6 (the advisor's) | **no, one case** | D1 |
| at a reopen and at a Recover the shell cuts the message and each field at 1,024 units (the advisor's) | yes | `shownRefusal` and `shownText`, called in `admitProject` and `admitRecovered`; by reading |
| the addition stands last in its field (the advisor's) | yes | `push_str` at the end of `detail`; `error_of` clones it; E2, E3 |
| a very long version text or very large `bbox` numbers in the first key can leave it cut (the advisor's) | yes | `format_semantics` puts the version in whole; `sanity_check` and `convict_or_record` print the four numbers twice, in full digits; by reading |

**2b: 7 of 7 true**

| Clause | Shown by |
|---|---|
| adds to a refusal of the two kinds that the file has other `geo` keys | the `match`; E1, E3 |
| another key gives a CRS as an object for the column it names, or cannot be used: count and fact | E4, E6, E7, E8 |
| every other error as it came | the last arm; E9, M12 |
| every case without a record as it came | the first line of the body; E5 with an equal key |
| every record with neither fact as it came | E5, M7 |
| called at the three exits of `open_inner` that can return those errors | the caller search in check 5; M1, M2, M3 |
| the other keys are read again only when one of the two is returned | `any_other_gives_crs` has this one caller, after both early returns; by reading |

**2e: 2 of 2 true**
- The refusal and its two pinned tests exist at 72d72afc0 and at H.
- The form fits the clauses before it on that line. It is the last clause, and all before it equals main's.
- For the record: at 72d72afc0 the pointer still stood on the "Open and admission" row. The clause names the row as it is now and the commit at which its targets were checked. The advisor ruled it so.

# 3. Code lines after the build gates

No line of code that is not a comment or a document was changed by hand after 72d72afc0, neither in W nor in the merge. In W every changed line of a Rust file is a comment line. The merge has no line of its own.

# 4. The merge

Script r-02-merge.py ended 0 with no FAIL.
- H has the parents W and M, and their merge base is B. The tree is clean.
- The diff B to W equals the diff M to H, with and without context lines. So does main's: B to M equals W to H.
- Lines of H that stand in neither parent: 0. The combined diff of H is empty.

# 5. The meeting places

1. **KNOWN-LIMITATIONS.md:** agrees. Only item 108 differs from main's and it equals W's. No number stands twice among the 96 items.
2. **engine/README.md:** agrees. "Open and admission" equals main's. The clause stands once, at the end of "Typed refusals".
3. **engine/src/dataset.rs and engine/src/geoparquet.rs:** agree. Three places build one of the two errors, and each passes the addition:
   - `open_inner`, for a version that is not pinned.
   - `admit` in engine/src/crs.rs, whose one product caller is wrapped.
   - `convict_or_record`, reached only through `sanity_check`, whose one caller is wrapped.
   - Not counted: `tell_of_other_geo_keys` itself, which rebuilds the two. Main's changes in engine/src and kernel/src add no such place.
4. **The wire:** agrees. The trees protocol/ and kernel/src equal main's. The counts of every protocol literal equal main's, and the piece adds none. K1 holds `fields` to `detail` alone.
5. **frontends/shell/src/admission/RefusalBlock.test.tsx,** changed by both: agrees. Main changes the literal in older tests; the piece adds one test, which has none.
6. **engine/src/fixture.rs,** which the piece's tests use: agrees. Main adds a writer and changes one comment; `write_with_geo_keys` is untouched.
7. **kernel/src/skp.rs,** changed by main: agrees. At H `error_of` still gives both errors with `detail` alone.

Main has since moved to d98e77ed3, with records only. No file outside state/, governance/ and site/ changed after M.

# 6. The runs

- The worker's report leaves no doubt that needed its logs, so I did not compare the counts: engine 643, kernel 645, shell 1925, none failed.
- When I looked, CI at H was not finished. The Rust workspace job, which holds macOS, was queued in both events. The shell and governance jobs of the pull request were still running. The runs that had ended were green.

# 7. The figures

`8 files changed, 528 insertions(+), 11 deletions(-)`

| Part | At H | Expected | Ceiling |
|---|---|---|---|
| Product | 92 | 75 | 100 |
| Tests | 440 | 390 | 480 |
| Documents | 7 | 8 | 15 |
| Files | 8 | – | 8 |

No ceiling is passed. The build gates read 91, 439 and 2.

# 8. Still open

1. **The human's typed answer** on ADV-2026-12-25-18. I found no answer filed; by the form's sight 8 nothing merges before it.
2. **The closing amendment.** The form on main ends at Amendment 1. By items 4 and 5 of the ruling it owes:
   - as class 2, that the worker's M11 was made in another way than described and turned one more test red; that the worker went on where section 7 stops; and the reviewer's run;
   - the final figures of check 7 beside the expected ones, with no class 8.
3. **CI at H,** macOS among it.
4. **D1** to the advisor. If the words are taken, a words commit follows, and CI runs again at the new head.
5. **D2,** the text of the pull request, with this read's result, which that text promises.
6. **The ruling's order on the pull request's own state:** it stays a draft until 1 to 5 are done. It is to be merged without squashing, since the tests and engine/README.md name commits of the branch.

Done already: the counting of the building places again after main was taken in (the form's section 10), `verify-mutation` after the comment of 2c (the worker's report), and the architect's two lines on the node of a `crs` given as a text (item 8 of the ruling).

# 9. Posture

- **(a) docs/09:** changes nothing. The same reader reads the same footer; fixed words and a count come out.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing. The refusal comes before any dataset or stream, and protocol/ equals main's.
- **(c) What the page may call, or capabilities/:** changes nothing. frontends/shell/src-tauri equals main's.

# Departures

- The first call that showed the words commit whole printed more than the tool shows. I cut it and ran it again in parts; the saved copy was not opened.
- I read the state of CI, the text of the pull request and the branch's place on the remote over the network, by reading calls only. Nothing was fetched or written there.
- Nothing was built or tested, and no hold was taken. The checkout is at H and clean.

Scripts in D:/wt-data/crsrefusal-narrow-1225/r, each run once, neither edited after its run:

| Script | Bytes | sha256 |
|---|---|---|
| r-01-words.py | 6139 | 906d7c909fea5bbe30f07d6a6544fb3aba17c869b69bee37eaedc7c12bb9db96 |
| r-02-merge.py | 4966 | ab1b761ccbce9e038122dec5d3cc279d810d1acd228ca99ef73c39f0e84248a8 |

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. ADV-2026-12-26-03 took the words of D1 after it; D2 is done in the text of the pull request.**
