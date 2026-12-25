VERDICT: PASS WITH NOTES — a refusal that says no CRS at 72d72afc0, reviewer: own bounds check FAIL (one line, a fault of my own pattern, see check 1); strings equal the fences yes; the human's text the same bytes yes; §2.2 built as ordered yes; the other keys read a second time only where the open is refused yes; files that change sides 0; tests on the base as named 10 of 10; mutations 12 of 12 as named; suites exit 0; untrue clauses: S-1 to S-3 0, S-4 0 (one clause can be misread, new words below); sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing. Reviewed: cut/a-refusal-tells-of-the-second-geo-key @ 72d72afc015f0139d7ea61ea4f54a8a2320e345f

**In short:** Correctness, Evidence and Architecture have no findings. There are four Documentation findings (D1 to D4), to be fixed in the pull request before the merge. None changes code, so no re-gate is needed. S-4 needs one clause made unambiguous before it is fenced.

My scripts and logs are in D:/wt-data/crsrefusal-bgate-1224/r (called W below).

# Check 1. Bounds

`python W/r-01-bounds.py`, run once, exit 1: `TOTAL FAIL 1`.

- **The one failed line** is "no ignore or skip added to a test". It is my own fault, not the piece's. My pattern takes the iterator call `.skip(1)` in `tell_of_other_geo_keys` for a skipped test.
- The next line of the same script passed: that call is the only added line holding "ignore" or "skip".
- A plain search over the added lines for `#[ignore`, `.skip`, `.only`, `xit(` and `.todo` gave that one line and no other.
- I did not change the script or run it again.

| File | Added plus removed |
|---|---|
| engine/src/dataset.rs | 59 |
| engine/src/geoparquet.rs | 25 |
| engine/src/error.rs | 7 |
| **Product** | **91** (ceiling 100) |
| engine/tests/a_refusal_tells_of_the_second_geo_key.rs | 341 |
| kernel/tests/two_geo_keys_skp.rs | 71 |
| RefusalBlock.test.tsx | 27 |
| **Tests** | **439** (ceiling 480) |
| engine/README.md, **Documents** | **2** (ceiling 15) |

Every other line passed:
- There are seven files, all among the eight of §7. KNOWN-LIMITATIONS.md is not in the range.
- There is no lockfile, manifest, workflow, `capabilities/` or shell product file.
- The trees of protocol/ and kernel/src, and engine/src/crs.rs, equal BASE.
- The 31 error variants equal BASE, and `OtherGeoKeys` has the same fields.
- There is no new `pub` item, and one new `pub(crate)` function, `any_other_gives_crs`.
- No line was removed from an existing test file.

The sums are above the "Expected" column (75 and 390) but under every ceiling, so the form's stop was not met.

# Check 2. Strings

From the same script, all OK:

| | Bytes | sha256 begins | Equals the fence |
|---|---|---|---|
| S-1 | 56 | 11ed8af91a499dac | yes |
| S-2 | 104 | d373381fa254d713 | yes |
| S-3 | 79 | 029653d1f621df89 | yes |

- Both `Display` arms, the byte test, and the `detail` that `crs::admit` makes equal BASE.
- In error.rs, 7 lines differ and all are doc comments. Without its comments the file is the same bytes.

# Check 3. Product lines against §2.2

| Ordered | Built |
|---|---|
| One private reading, used by `of` and by a new `pub(crate)` function | `read_other_key`, `any_other_gives_crs` |
| No new field; `of` decides as before | yes; `of` changes only in calling the shared reading |
| One private function taking the error, `&kv` and the record | `tell_of_other_geo_keys` |
| S-1, then S-2, S-3 or both; `{n}` is `keys` | yes |
| Every other error, and every case without a record, passes unchanged | yes: two early returns |
| Three exits and nowhere else | yes: the return on `undeclared_detail`, `crs::admit`, `sanity_check` |
| Doc comments of the two variants and of `OtherGeoKeys` | yes, and true of the code |

- Nothing is there that the form does not order.
- **Seams:** `error_of` in kernel/src/skp.rs copies `Display` into `message` and `detail` into the one field. K1 proves this from `SkpHost::open_dataset`. Every new function has a product caller.
- Two new doc comments could be clearer (D4).

# Check 4. Where the other keys are read

**The other keys are read a second time only where the open is refused.** By symbol:
- `any_other_gives_crs` has one caller, `tell_of_other_geo_keys`. That function has three callers, all in `open_inner`.
- The first call stands inside `return Err(...)`. The other two stand inside `map_err` closures, which run only on an error.
- Inside the function, the return for "no record" and the return for any other error both stand before the keys are gathered. So a cancelled open, or an assertion refused for its axis order, reads nothing again.

**A file that opens does no step more than at BASE.** `OtherGeoKeys::of` reads each later key that differs once, as before.

**What main brought does not meet the piece.** It added the refusal of a condition in the file's own spelling (`predicate.rs`), two doc comments in dataset.rs, and one pattern in skp.rs. None of them builds either error or reads the footer list. My own count of places that build one of the two errors is three: `crs::admit`, the return in `open_inner`, and `convict_or_record`. All three pass through the function.

# Check 5. Breaking the claims

One probe of 167 opens ran at HEAD and again on BASE's three engine files. `W/r-05-probe.sh` exited 0 both times. `python W/r-06-compare.py` exited 0 and gave:
- cases that change side or error variant: **0**
- cases outside the two refusals whose text or record differs: **0**
- refusals whose addition is none of the ruled ones: **0**
- marks of another key found in a refusal: **none**

Every row is refused as at BASE unless it says otherwise.

| Tried | Message |
|---|---|
| R1 to R4 with K1, K2 | S-1 S-2 |
| R1 to R4 with K3, K4 | S-1 S-3 |
| R1 to R4 with K5, an equal key, K6, or alone | today's |
| three keys: gives and none, both orders; an equal key, then one that gives | S-1 S-2, n = 3 |
| three keys: unusable and none | S-1 S-3, n = 3 |
| three keys: gives and unusable, both orders | S-1 S-2 S-3, n = 3 |
| five keys: none, text, junk, gives | S-1 S-2 S-3, n = 5 |
| 3,000 keys of other names between | n = 2 |
| no value, empty value, `{}`, a repeated member, bytes that are no UTF-8 | S-1 S-3 |
| a CRS under a column the key does not name, two ways | today's (L6) |
| the named column is not in the file; another encoding | S-1 S-2 (L8) |
| a value of 3 million characters more, usable or not | same length as a short one |
| R1 judged from the covering's statistics | S-1 S-2, or S-1 S-3 |
| good assertion, R1 to R4 | opens, as at BASE |
| assertion without a definition, without axes, blank, no JSON, or north first | that assertion's own refusal, as at BASE |
| N1 to N4; a first key refused by its encoding or types; a junk first key | as at BASE, same text |
| the order turned round (the key that gives a CRS stands first) | opens, as at BASE |

C1 to C4 hold and the falsifier is not met.

# Check 6. Runs

Each had its own hold, ran once, and had no failure to repeat.

**Suites** (`W/r-02-suites.sh`, exit 0)
- engine 639 passed, 0 failed, 22 ignored
- kernel 642 passed, 0 failed, 56 ignored
- RefusalBlock.test.tsx 7 of 7
- CI runs `cargo test --workspace --locked` with no features. The kernel's own dev-dependency turns on the engine's `fixture`, so I gave none.

**Red on the base** (`W/r-03-base.sh`; engine and kernel exit 101, as wanted)
- Red: E1, E2, E3, E4, E6, E7, E8 and K1, each at its content assertion.
- Green: E5 and E9.
- H2 holds: E3's `detail` on the base begins with "at level `metadata`".

**Mutations** (`W/r-04-mut.sh`). All compiled. After each one porcelain was empty and `diff --exit-code HEAD` gave 0.

| | Changed line | Red | As the form |
|---|---|---|---|
| M1 | `map_err` left out at `crs::admit` | E1, E4, E6, E7, E8, K1 | yes |
| M2 | plain `CrsUndeclared` at the return | E2 | yes |
| M3 | `map_err` left out at `sanity_check` | E3, K1 | yes |
| M4 | `any_other_gives_crs(&later[later.len() - 1..])` | E7 | yes |
| M5 | `gives` is `differs_in` contains `GeoFact::Crs` | E5, E7 | yes |
| M6 | `other` shadowed by a copy with `some_unusable: false` | E6, E7 | yes |
| M7 | `if true {` | E5 | yes |
| M8 | ` EPSG:2056` put after S-2 | E1, E2, E3, E4, E7, E8, K1 | yes |
| M9 | the message line of `RefusalBlock` left out | S1 and the existing test on a changed source | yes |
| M10 | `2u32` for `other.keys` | E7 | yes |
| M11 | `geo_from_kv` starts at the first key that parses and gives a CRS | E9, E1 to E4, E7, E8, K1, two tests of the two-keys file | yes |
| M12 | an arm that adds words to `AxisOrderUnestablished` | E9 | yes |

- **M11:** E6 stays green, as the form predicts. The worker saw E6 red because that edit picked a key by its text (`"crs":{`), so it also picked K3's key, which cannot be used. See D3.
- **M12:** `AxisOrderUnestablished` is the only other error with a `detail` that I found reachable at the three exits.

# Check 7. The clause tables

**S-1 to S-3,** alike for R1 to R4. My probe printed every cell for each of the four first keys. "—" means not said.

| Clause | K1 | K2 | K3 | K4 | Gives + none | Unusable + none | Gives + unusable | Shown by |
|---|---|---|---|---|---|---|---|---|
| the file has {n} `geo` keys | true | true | true | true | true | true | true | `OtherGeoKeys` `keys`; M10 |
| only the first is used | true | true | true | true | true | true | true | `geo_from_kv`; M11 |
| at least one other gives a CRS | true | true | — | — | true | — | true | `declared_crs`; E1 to E4, E7 |
| for the geometry column named in that key | true | true | — | — | true | — | true | `GeoMeta::parse`; E8 |
| which can be another column | true, here the same | true, it is | — | — | true | — | true | E8 |
| at least one other cannot be used | — | — | true | true | — | true | true | `some_unusable`; E6, E7 |
| it is not known whether it gives a CRS | — | — | true, nothing is taken from a refused key | true, also of an empty value and `{}` | — | true | true | `read_other_key` returns nothing |

K5, K6 and N1 to N4: nothing is said (E5, E9 and the probe). Untrue clauses: 0.

**S-4, sentence by sentence**

| Sentence | K1, K2 | K3, K4 | K5 | K6 | Three keys | N1 to N4 |
|---|---|---|---|---|---|---|
| 1. can be refused as declaring none | true | true | true | true | true | true: "can" |
| 2a. says in brackets if another gives one for the column that key names | true | not its case | not its case | not its case | true | speaks of the refusal only |
| 2b. or if another cannot be used | not its case | true | not its case | not its case | true | the same |
| 3. does not say which | true | true | true | true | true | true |
| 4. silent on a key that gives it as a text, or only for another column | true as meant, open to misreading for K2 | not its case | true (L6) | true | true of that key | not its case |

**Sentence 4 needs clearer words.** "Another column" is meant as another than the one that key names. The worker read it as another than the first key's, and then it is untrue of K2, because K2 is told of. A user can read it that way too. The sentence is the advisor's, not the human's. Words that hold on either reading:

> It is silent on a key the app can read that gives its reference system as a text, or only for a column other than the geometry column that key names.

Checked by clause: given as a text, silent (E5; the probe's K6 with R1 to R4). Only for a column the key does not name, silent (two probe cases). K2 is not covered by the words, and it is told of (E8).

**Other sentences:**
- Item 108: I found none that became untrue. The sentence S-4 replaces is still literally true, but it leaves out what the message now says.
- Item 2 stays true.

**The whole messages, byte-copied from W/r-05-probe-head.log.** K2 prints the same as K1, and K4 the same as K3, for every R.

R3 with K1, and R4 with K1 (466 bytes, sha256 5a505d5111958fe2918154b52549de74dd39cb7a3e07500de75a73484b78793b, equals the form's first string):
```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first is used; at least one other gives a CRS, for the geometry column named in that key, which can be another column). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```
R3 with K3, and R4 with K3 (441 bytes, sha256 47e1a14f5b6c59ab54a902d72e0b03799da1e936960e8b6de97ab9bdedd90248, equals the form's second string):
```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first is used; at least one other cannot be used, and it is not known whether it gives a CRS). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```
R1 with K1 (635 bytes, sha256 3e7abaddb01950bcc0cf81a877db47588ab893186db19f9b7d5696a2281fb15c, equals the form's third string):
```
refused: the file declares no CRS, so GeoParquet's absent-key rule supplied OGC:CRS84 — and the file's own coordinates contradict it (at level `metadata`, read from the `geo` metadata's own `bbox` member [2600000, 1200000, 2600010, 1200010] under the format rule geoparquet:1.1.0#crs-absent-default: [2600000, 1200000, 2600010, 1200010] leaves ±180/±90; the file has 2 `geo` keys and only the first is used; at least one other gives a CRS, for the geometry column named in that key, which can be another column). A coordinate outside ±180/±90 is not longitude/latitude on WGS84. Assert the CRS this file is actually in to open it
```
R1 with K3 (610 bytes, sha256 9fb750688c861dcbf71d69f739eabc8828a75dab21c078295db2cef7a30c309b):
```
refused: the file declares no CRS, so GeoParquet's absent-key rule supplied OGC:CRS84 — and the file's own coordinates contradict it (at level `metadata`, read from the `geo` metadata's own `bbox` member [2600000, 1200000, 2600010, 1200010] under the format rule geoparquet:1.1.0#crs-absent-default: [2600000, 1200000, 2600010, 1200010] leaves ±180/±90; the file has 2 `geo` keys and only the first is used; at least one other cannot be used, and it is not known whether it gives a CRS). A coordinate outside ±180/±90 is not longitude/latitude on WGS84. Assert the CRS this file is actually in to open it
```
R2 with K1 (629 bytes, sha256 3685d97f26d55b6e5e2608d5f7726fd6ef7263372b2eab93b7056d595c415ce6):
```
refused: the file declares no CRS and none was asserted by the caller (the `crs` key is absent and `geo.version` is 2.0.0, whose text is not pinned in this tree (engine/ADMISSION-PREREGISTRATION.md#appendix-a); no format rule is taken from a specification version this tree has not read; the file has 2 `geo` keys and only the first is used; at least one other gives a CRS, for the geometry column named in that key, which can be another column). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```
R2 with K3 (604 bytes, sha256 579a94874130fa36c9d7bdf18de2439e59d856be7e04d1580b2d8d9ad16b0ae5):
```
refused: the file declares no CRS and none was asserted by the caller (the `crs` key is absent and `geo.version` is 2.0.0, whose text is not pinned in this tree (engine/ADMISSION-PREREGISTRATION.md#appendix-a); no format rule is taken from a specification version this tree has not read; the file has 2 `geo` keys and only the first is used; at least one other cannot be used, and it is not known whether it gives a CRS). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```

# Check 8. What a user reads (R3 with K1; notes, no block)

- **The contradiction is visible but not explained.** The message opens with "the file declares no CRS" and later says that another key gives one. "Only the first is used" is the bridge, and a reader finds it only if they take "keys" to mean two descriptions of the same file.
- **What to do is half clear.** "Assert a CRS to open the file" stands at the end, and the form is below it. Nothing says how to learn which CRS the other key gives. That follows from the ruling: the user must look with another tool, or ask whoever made the file.
- **The warning about another column works.** It should stop a careful reader from typing that CRS unseen.
- **R2 is the hardest to read.** It has brackets inside brackets, a repository path and "this tree", all before the addition. Those words are older than this piece.

# Check 9. §8

1. Clear: both `Display` texts, the byte test and the `detail` of `crs::admit` equal BASE.
2. Clear: no text of another key in any refusal of the probe; E8, K1, M8.
3. Clear: `geo_from_kv` is not changed; M11.
4. Clear: `fields` holds `detail` alone (K1); protocol/ equals BASE.
5. Clear: the fact comes from `declared_crs`; M5.
6. Clear: 0 of 167 cases change sides.
7. Clear: S-1 to S-3 state facts and give no advice.

Sight 8 is the merge's.

# Check 10. What else became untrue

**Searched** engine/src, kernel/src, protocol, docs, the shell's src and e2e, the engine and kernel README, QUICKSTART, the walkthrough and KNOWN-LIMITATIONS, for:
- the names of both errors and both codes
- "other `geo` key", "another `geo` key", "second `geo` key", "geo keys", `OtherGeoKeys`, `other_geo_keys`
- "parsed once", "read once", and the text of the `detail`

**Found:**
- ADR-015 and its note of 2026-12-23 stay true, item 5 included.
- SKP-V0's paragraph under skp/0.21 says each other key is compared "after parsing it once". It speaks of the `describe` record, for which that stays true. The doc comment of `OtherGeoKeys::of` says the same of itself, also true.
- The walkthrough rows and the two e2e constants speak of files with one key.
- No shell code reads the text of the `detail`.
- engine/README.md's changed line: D1 and D2.

# Check 11. The human's three rules

The form's three quotes equal the filed message (search by fixed text).
1. **Which records an operation uses:** not touched. No operation or button is added.
2. **Scrolling and closed controls:** not touched. No control changes; the text above the form is longer.
3. **A tool never moves the map:** not touched. A refused open admits nothing.

# Check 12. Posture

**Posture (a):** changes nothing. The same reader reads the same untrusted footer. No text of another key can reach the message: only fixed words and a count are added. The addition was 237 bytes at most in the probe and cannot pass 246, since the count is a 32-bit number. The message as a whole stays bounded only by the first key's own text, as at BASE.

**Posture (b):** changes nothing. The refusal comes before any dataset, ticket or stream exists.

**Posture (c):** changes nothing. No command, argument, wire member or `capabilities/` file is touched.

# Findings

**Correctness:** none. **Evidence:** none. **Architecture:** none.

**Documentation: four, none blocks, each to be fixed before the merge.** None is the human's wording. The worker can apply the words with no re-gate.

**D1. engine/README.md: the words stand on another line than the form orders, and are a little too wide.** §2.9 puts them on the "Typed refusals" line; they stand on "Open and admission". They also say that the `detail` tells of another key "that gives a CRS", but it is silent for a CRS given as a text (E5) or for a column the key does not name (probe). Take the added clause off "Open and admission", and put at the end of "Typed refusals":

> ; the refusal that the file declares no CRS (`engine.crs_undeclared`, `engine.format_default_contradicted`) says in its `detail` where another `geo` key gives a CRS as an object for the geometry column it names, or cannot be used, by the private `tell_of_other_geo_keys` of `engine/src/dataset.rs` · pinned by `engine/tests/a_refusal_tells_of_the_second_geo_key.rs::a_null_crs_beside_a_key_that_gives_one_says_so_in_the_refusal`, `kernel/tests/two_geo_keys_skp.rs::the_refusal_that_tells_of_another_key_reaches_the_wire_with_no_new_field`

Clauses checked: the two codes (K1); an object for the named column (`any_other_gives_crs`); cannot be used (E6); the function is private and in that file; both tests exist and pass.

**D2. engine/README.md, "Last verified at", does not name the new pointers.** The two-keys piece and the own-spelling piece each added their clause. Add at the end of that line, with the commit at which the pointers are checked:

> ; the Typed refusals row's words on another `geo` key and their two pinned tests, at <commit>

**D3. The recorded line on M11 in a_refusal_tells_of_the_second_geo_key.rs does not fit its own description.** It says "the first key that gives a CRS read" and names `another_key_that_cannot_be_used_is_told_of` as red. With the mutation made as described, that test is green (my run). "The six others" also counts E1 twice. This is only a comment on a test: the product claim rests on M1 and M6, which turn that test red. In place of the two lines:

> // mutation M11 (the first key that can be used and gives a CRS is read in place of the first; the build gate's run at 72d72afc0) fails no_file_changes_sides, a_null_crs_beside_a_key_that_gives_one_says_so_in_the_refusal,
> // an_unpinned_version_beside_a_key_that_gives_a_crs_says_so, a_contradicted_default_beside_a_key_that_gives_a_crs_says_so, a_crs_given_as_a_text_beside_a_key_that_gives_one_says_so,
> // with_three_keys_any_other_key_counts and a_key_for_another_geometry_column_is_told_of_without_its_name, and two tests of two_geo_keys_that_differ.rs.

Each name is in my M11 output. `verify-mutation` should be run again after the change.

**D4. Two doc comments are hard to follow.**
- In `any_other_gives_crs`, the last clause ("the facts of a key that is not read are not asked for") says nothing a reader can check. End the comment after "to say so in the refusal."
- In `tell_of_other_geo_keys`, for "and another key gives a CRS, or cannot be used" write "and another key gives a CRS as an object for the geometry column it names, or cannot be used". For "and read only where the open is refused" write "so the other keys are read a second time only where the open is refused". Checked under check 4.

# For the advisor

1. **S-4, sentence 4:** the clearer words are under check 7. Everything else in S-4 is true in every case.
2. **The human's draft:** the shown strings are under check 7. Beside what §9 already orders, two notes from check 8 may help: the message does not say how to find out which CRS the other key gives, and R2's brackets are long and nested.
3. **S-1, S-2 and S-3 together** occur with three keys or more (n = 3 and n = 5 seen), always in that order.
4. **For the custodian:** product and tests are above §7's "Expected" and under its ceilings. The worker calls that class 8. I found no text on class 8 in docs/PREREGISTRATION-TEMPLATE.md or governance/AUTONOMY.md in the checkout, so I leave the question open.

# Files read

- **In MAIN:** the form, whole; ADV-2026-12-24-59, whole; both form gates; the PLAN node in part; the human's message of 2026-12-17 by search.
- **In the checkout, engine:** the whole range; dataset.rs (`open_inner` whole, its helpers, `sanity_check`, `convict_or_record`); geoparquet.rs in the parts that matter; crs.rs `admit`; error.rs in part; fixture.rs `write_with_geo_keys`; two_geo_keys_that_differ.rs in large part.
- **In the checkout, elsewhere:** kernel/src/skp.rs `error_of`; RefusalBlock.tsx; KNOWN-LIMITATIONS items 2 and 108; the CI workflows, SKP-V0, ADR-015's note, engine/README.md and the walkthrough by search.
- **Leads:** both worker reports; the worker's mutation scripts and one hold note.

# Machine and tree

- Four shared holds, m-01 to m-04. In each, both floors held first and last, and each was released.
- Final state: HEAD 72d72afc015f0139d7ea61ea4f54a8a2320e345f, porcelain empty, `diff --exit-code HEAD` 0, the probe file removed.

| Script in W | Bytes | sha256 |
|---|---|---|
| r-01-bounds.py | 7766 | cdbb5c29959916fb7253833a517f05e055807dd12bba60a9099554dc3e8cbd59 |
| r-04-mut.py | 2992 | 70b1187aa816db4e53057bfac7ad906333da04a6aeca61797604c52457f38cbb |
| r-05-probe.rs | 9360 | 1969eedf4ee1c1cf856d3a46c80cc1edb345cd13c80ad194b573ed65559cbcc8 |
| r-06-compare.py | 2601 | 3eb5a30d805c378817d586f0c3b59e40c7bd2b937c7b32f4c1998e6ff149298d |

**Departures**
- One early reading command began with a `cd` into the checkout, outside a hold line. It only read.
- r-06-compare.log shows a few characters wrongly, from the console's encoding. The messages above come from the UTF-8 log.
- I made one empty folder in my own folder and removed it.

REPORT PATH: state/consults/gates/2026-12-25-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (25191 bytes, sha256 ad44ab5b4ae3208f833eb9f545a5981fc75139072f43825cf1a77907ba0bd382). The custodian compared the counts of the engine's and the kernel's suite and the red tests of mutation M11 with its logs: equal.*
