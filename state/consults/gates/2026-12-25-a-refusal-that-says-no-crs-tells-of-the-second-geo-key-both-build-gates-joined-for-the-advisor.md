A REFUSAL TELLS OF THE SECOND GEO KEY: both build gates joined

REPORT PATH: state/consults/gates/2026-12-25-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-both-build-gates-joined-for-the-advisor.md

Both gates end PASS WITH NOTES at 72d72afc015f0139d7ea61ea4f54a8a2320e345f, with nothing that blocks and no finding on the code. S-1, S-2 and S-3 are true in every case of the form's section 2.1, by both. Both say in so many words that the other keys are read a second time only where the open is refused. What is open is words. Every old text below stands once at that head; every new one stands once in the gate named. The advice is the custodian's and rules nothing.

## 1. S-4, for item 108 of KNOWN-LIMITATIONS.md

Old, one sentence of the item:

```
When the first key gives no reference system the app can use, the file can be refused with the message that it declares none, although another key declares one.
```

New, the form's proposal:

```
When the first key gives no reference system the app can use, the file can be refused with the message that it declares none. The message then says in brackets if another key gives one for the geometry column that key names, or if another key cannot be used. It does not say which reference system that is. It is silent on a key the app can read that gives its reference system as a text, or only for another column.
```

Sentences 1 to 3 are true in every case, by both gates. Sentence 4 can be read in two ways: "another column" can mean another than the first key's, and then it is untrue, because such a key is told of (test E8). Two wordings close it:
- The architect's:

```
It is silent on a key the app can read that gives its reference system as a text, or that gives one only for a column other than the geometry column it names.
```

- The reviewer's:

```
It is silent on a key the app can read that gives its reference system as a text, or only for a column other than the geometry column that key names.
```

**Advice:** the reviewer's. It uses the words of sentence 2, "the geometry column that key names". The architect asks that the item's comment line, and not the sentence, also says: at a reopen or a Recover the texts are cut at 1,024 units, so a very long version text, or very large `bbox` numbers in the first key, can push the addition past the cut.

## 2. Comments and the module's index: both gates, different words

**2a. `engine/src/geoparquet.rs`, the comment of `any_other_gives_crs`.** Old end:

```
the facts of a key that is not read are not asked for.
```

- The architect puts in its place:

```
It stops at the first such key, and says nothing of a key that cannot be used.
```

- The reviewer ends the comment after "to say so in the refusal."
**Advice:** the architect's; both halves can be checked against the code.

**2b. `engine/src/dataset.rs`, the comment of `tell_of_other_geo_keys`.**
- The architect gives the whole comment:

```
Adds to a refusal "the file declares no CRS" (`CrsUndeclared`, `FormatDefaultContradicted`) that the file has other `geo` keys. Where `other` holds the record and another key gives a CRS, or cannot be used, `detail` gains the count and the fact. Every other error, every case without a record, and every record with neither fact is returned as it came. Called at the three exits of `open_inner` that can return those errors; the other keys are read again only when one of the two is returned.
```

- The reviewer changes two phrases of the present one. For "and another key gives a CRS, or cannot be used": "and another key gives a CRS as an object for the geometry column it names, or cannot be used". For "and read only where the open is refused": "so the other keys are read a second time only where the open is refused".
**Advice:** the architect's comment, with the reviewer's longer phrase in it for "and another key gives a CRS, or cannot be used". No clause of either is untrue.

**2c. `engine/tests/a_refusal_tells_of_the_second_geo_key.rs`, the line on mutation M11.** The two gates speak of different runs. The worker made M11 by looking for the text of a `crs` object; that also picked a key that cannot be used and turned test E6 red. The reviewer made it as the comment describes it, and E6 stayed green, as the form predicts. I read its log: seven tests of this file, two of `two_geo_keys_that_differ.rs` and the kernel's one are red, and the names below are those seven.
- The architect keeps the worker's run and corrects the count. For "and the six others that tell of another key (E1 to E4, E7, E8)": "and the five others that tell of another key (E2 to E4, E7, E8)".
- The reviewer replaces both lines:

```
// mutation M11 (the first key that can be used and gives a CRS is read in place of the first; the build gate's run at 72d72afc0) fails no_file_changes_sides, a_null_crs_beside_a_key_that_gives_one_says_so_in_the_refusal,
// an_unpinned_version_beside_a_key_that_gives_a_crs_says_so, a_contradicted_default_beside_a_key_that_gives_a_crs_says_so, a_crs_given_as_a_text_beside_a_key_that_gives_one_says_so,
// with_three_keys_any_other_key_counts and a_key_for_another_geometry_column_is_told_of_without_its_name, and two tests of two_geo_keys_that_differ.rs.
```

**Advice:** the reviewer's.

**2d. `engine/README.md`, the clause on the refusal.** It stands on the line "Open and admission"; the form's section 2.9 names the line "Typed refusals". It also says too much: it leaves out that the other key must give the CRS for the column that key names.
- The architect leaves it where it stands and replaces part of it:

```
of another `geo` key that gives a CRS for the geometry column it names, or that cannot be used, at every open of a `spatial_engine::Dataset`, through the private `tell_of_other_geo_keys` in `engine/src/dataset.rs`
```

- The reviewer takes the clause off that line and puts at the end of "Typed refusals":

```
; the refusal that the file declares no CRS (`engine.crs_undeclared`, `engine.format_default_contradicted`) says in its `detail` where another `geo` key gives a CRS as an object for the geometry column it names, or cannot be used, by the private `tell_of_other_geo_keys` of `engine/src/dataset.rs` · pinned by `engine/tests/a_refusal_tells_of_the_second_geo_key.rs::a_null_crs_beside_a_key_that_gives_one_says_so_in_the_refusal`, `kernel/tests/two_geo_keys_skp.rs::the_refusal_that_tells_of_another_key_reaches_the_wire_with_no_new_field`
```

**Advice:** the reviewer's; it is where the form puts it.

**2e. `engine/README.md`, "Last verified at",** gets one clause at its end. It follows 2d.
- The architect's:

```
; the Open and admission row's refusal that tells of another `geo` key and its two pinned tests, at 72d72afc0
```

- The reviewer's, with the commit at which the pointers are checked:

```
; the Typed refusals row's words on another `geo` key and their two pinned tests, at <commit>
```


## 3. For the record and the closing amendment

- **M11 and the form's stop.** Section 7 says that a state section 4 does not predict stops the piece. The worker saw E6 red under its own M11, went on and said so. The architect proposes to take the disclosed kill as it is; the reviewer's run explains it. **Is that so ruled?**
- **The size.** Product 91 against 75 expected and a ceiling of 100; tests 439 against 390 and 480; documents 2 against 8 and 15. No ceiling is passed. The architect wants it recorded as class 8; the reviewer found no text on class 8 in the checkout. The class stands in `docs/PREREGISTRATION-TEMPLATE.md`.
- **For the form of the node on a `crs` given as a text** (the architect, section 11): a variant of its own would fall to the arm that returns every other error, and the addition would go missing without a sound; and sentence 4 of S-4 with tests E4 and E5 would then change.

## 4. For the one draft to the human

The merge waits for the human's answer. The whole strings, byte-copied from the reviewer's run, stand in its report under check 7, for R1, R2 and R3, each with S-2 and with S-3. Two of them are the form's own two. What section 9 orders to be told is true of the built code, by both gates: the opening words stay and the addition contradicts them where another key gives a CRS; S-2 and S-3 can stand together with three keys or more; the first part in the brackets is longer in R2, and in R1 too; the second refusal is shown. What the gates add, in the architect's order of weight:
1. **Silence does not mean that no other key names a CRS.** Where another key gives it as a text, or only for a column it does not name, today's words stand alone.
2. **The message does not say which CRS the other key gives, and no place in the app shows it.** The user must look with another tool. Both gates name this.
3. In R1 the other key can give OGC:CRS84 itself, the system the message has just contradicted; the addition then reads like a way out and is none.
4. The words stand twice on the screen, in the message and in the detail, as today.
5. If the user's own CRS is refused in turn, that refusal takes this one's place and the addition is gone.
6. R2's brackets stand inside brackets and are hard to read (the reviewer). Those words are older than this piece.

## 5. The way on

After the words: one commit of words by the custodian, no code line and no test changed but the comment of 2c, `verify-mutation` run again after it, and the reviewer's narrow read only if the advisor asks for one. Main is taken in again before the merge request: dates shown, step 1, changes KNOWN-LIMITATIONS.md, `engine/README.md` and files of the engine, and lands first.

---

*The custodian's paper, made by a script from the two gate reports, the form and the branch, (9607 bytes, sha256 5b4f9f953b3406fac6b06b756ad57b10bc335211b4fc93aa994f58853182d3b3). It holds no ruling.*
