VERDICT: PASS WITH NOTES — two geo keys that differ, narrow read of the repair at 09eaa10c, architect; the function gone with no caller yes; no test lost its ground yes; wordings (a) and (b) in place and true yes; lines outside the ruling 0; findings of the build gate answered 6 of 7 (the seventh, N2, belongs to the closing amendment and is owed there); posture untouched
Reviewed: `cut/two-geo-keys-that-differ-the-app-says-so @ 09eaa10cfad1996c0d7c220b9148f222f0a20a5e`, the change since 35c3108a8a1e6707089436383eacdd2978410c40.

REPORT PATH: state/consults/gates/2026-12-24-two-geo-keys-that-differ-the-app-says-so-the-repair-narrow-read-architect.md

**In short.** Both findings that blocked my build gate (F1, F4) are closed. Nothing new blocks. What remains is the closing amendment's text, which ADV-2026-12-24-23 item 7 already orders.

I ran nothing. Every finding is by reading. I compared texts by eye and computed no hash.

# 1. Every changed line of repair.diff

| File | Change | Belongs to |
|---|---|---|
| `engine/README.md`, `kernel/README.md` | "at this piece's head" becomes "at d40b943f3", one row each | the two README rows (item 4) |
| `engine/src/dataset.rs` | the closing comment says M7b in place of M7 | item 1 |
| `engine/src/geoparquet.rs` | `GeoFact::as_str` out, with the blank line before it | item 1 |
| `engine/tests/two_geo_keys_that_differ.rs` | E2 uses `{fact:?}` | item 1, following from the removal |
| the same file | one line added for M7, "go on to the next key"; the other change is now M7b | item 1 |
| `describeSummaryText.test.ts` | the constant, the test and the clause of the comment out | item 1 |
| `kernel/tests/two_geo_keys_skp.rs` | K1's doc comment | item 3 |
| `protocol/skp/SKP-V0.md` | the last sentence on `source.other_geo_keys` | item 2 |
| the same file | six sentences on the literal | item 4 |

**Lines outside the ruling: 0.** The only product code changed is the function taken out.

# 2. `GeoFact::as_str`

**Gone, with no caller left.**
- **In the source:** `impl GeoFact` in `engine/src/geoparquet.rs` now holds only the private constant `ALL`.
- **In Rust:** I searched the checkout for `GeoFact`, leaving out `state`, `governance` and `site`. It stands in `geoparquet.rs`, the re-export in `engine/src/lib.rs`, `kernel/src/skp.rs` and the engine test. None calls `as_str` on it.
- **Through a value, without the name:** I also searched for `differs_in`. The one product reader is `describe_dataset`, which maps by its own match with no catch-all arm.
- **In TypeScript and the documents:** `GeoFact` is named nowhere. The one `as_str` in SKP-V0.md stands far from this member's text, outside this piece's sections.

**The caller rule holds for what is left.** `GeoFact`, `OtherGeoKeys` and `Dataset::other_geo_keys` each have `describe_dataset` as product caller.

**What the engine test prints:** the `Debug` name of the variant, in the file name `e2-<name>` and in the messages of its panic and its two asserts. No string of the app is among them. The wire names come from `GeoKeyName`, and the shown names from `GEO_KEY_SHOWN`.

**E2 keeps its power.** It still has seven cases, each held to `told(2, &[*fact], false)`.

# 3. The shell test and its constant

Both are gone from `describeSummaryText.test.ts`. So is the clause of the closing comment that said the test had been seen red. The comment now reads as W6.

**What holds the label now:** `DescribeSummary.test.tsx`, "the row stands with the new fixture, its label and its sentences, in the order of the form".
- It finds the rendered `<dt>` by its own constant "geo keys in the file", which is not imported from the module. A changed label in the product gives no row, and the test fails.
- The next test, "no row where the member is null or absent, and the row stands after the geometry rows", also holds the label's place.

**What holds that no text of a file stands in the row:** the same first test.
- It reads the shared fixture and compares the whole row by equality with the fence's words. Any added text fails it. The two tests of the words and of line 6 do the same for the other states.
- On the wire, K1 holds the host's member equal to the fixture's, and P1 holds the names to the closed seven.

**No other test lost its ground.** No other test used the constant taken out. The two tests that stay in `describeSummaryText.test.ts` use `S6_L2` to `S6_L6` and `S7`, all still there. The test taken out touched no product code, so it held nothing.

# 4. The two wordings

**(a) In place as the ruling gives it, once, as the paragraph's last sentence. True:**

| Clause (paraphrase) | Checked against |
|---|---|
| the names are a closed set | `GeoKeyName` in `commands.rs`, seven unit variants; the union in `types.ts` |
| a reader that uses the crate's types refuses another at deserialize | a derived `Deserialize` with no catch-all variant; P1 puts in "edges" and requires an error |
| the shell's type is checked when the shell is built | the `build` script of the shell runs `tsc --noEmit` first |
| not when a reply arrives | `call` in `skp/client.ts` returns what `invoke` gives, with no check; `otherGeoKeysText` checks no name |

**(b) In place as the ruling gives it, the line breaks as in W7. True:**

| Clause (paraphrase) | Checked against |
|---|---|
| the member equals the fixture's member | K1's first equality |
| neither the second key's CRS code nor its version is in the reply | K1's loop over "3857" and "1.0.0" on the whole reply |
| its column `geom_far` is there, in the schema, as a column of the file | `write_with_geo_keys` writes that column; `describe_dataset` puts every top-level field in `schema` |

K1 does not assert the last clause, and the comment does not say that it does.

# 5. The six literal sentences

**All six name `"skp/0.21"`,** in sections 10 to 15. Each list of entries now ends with `skp/0.20` and `skp/0.21`, as in W1 to W4.

**No other sentence names the old literal as the one compared.** What is left of `skp/0.20` in the file:
- the paragraph on `schema[].name_in_file`;
- the dated `skp/0.20` entry of section 8;
- the "moves from … to" sentence of the `skp/0.21` entry;
- the six lists of entries.

Section 4 item 3 gives `skp/0.21` as the literal compared today.

# 6. The findings of my build gate

| Finding | State |
|---|---|
| F1, `GeoFact::as_str` (blocked) | **answered**: check 2 |
| F2, six stale sentences | **answered**: check 5 |
| F3, the closed set, W5 | **answered**: check 4 (a) |
| F4, the test that proves nothing and its untrue record (blocked) | **answered**: check 3 |
| F5, K1's comment, W7 | **answered**: check 4 (b) |
| N1, "at this piece's head" | **answered**: both rows name d40b943f3, and no "at this piece's head" is left in either file. By the checkout's log that is the commit just before the head; the head's own commit is the one for the README rows |
| N2, for the closing amendment | **owed there, not in this diff**: the class 8 row, and the record of M6 and M14 |

On N2's last point, P1's comment stays by ruling item 5. That is right: the reviewer made M14 as the form writes it, so P1's description is of a mutation that was run and failed as named.

# 7. Posture

The repair does not touch it: no wire shape, command, capability, data-plane or admission line changes.

# Findings

None blocks.

1. **Owed in the closing amendment (documentation, before the merge).** N2 above, and ruling item 7: the two class 2 matters, the sentence on why the check of mutations did not show M7, and the counted size at the final head.
2. **M7's run is not proven by me.** The engine test's comment now says that M7, as the form words it, fails E6 at head 35c3108a8. The words match the form's row for E6, and E6 would fail that way by reading: the file would open on its second key, and the test panics on an open. That it was seen is for the reviewer, who reads M7's log by ruling item 6.
3. **Pull request body (documentation, before the merge).** `governance/AUTONOMY.md` §31 asks it to list the replaced sentences that are not the human's. These are wordings (a) and (b), and the six sentences.
4. **Nit, no change asked.** The comment above the constants in `describeSummaryText.test.ts` still says S-6 and S-7 were put there by a script. That file now holds S-6 without its first line, the label. The whole of S-6 stands in `DescribeSummary.test.tsx`.
5. **Outside the piece, no change asked here.** Section 9.1 of SKP-V0.md still says "now compared against" for `"skp/0.6"`. This piece did not make or touch it. A later piece on that document can date it.

No ADR is missing. No constitution rule is touched. Nothing goes to the human.

# Files read

**Whole:** `repair.diff`; `ruling.md`, `words.txt`, `architect.md` and `reviewer.md` in the repair's folder `a`; in the checkout, `engine/tests/two_geo_keys_that_differ.rs`, `kernel/tests/two_geo_keys_skp.rs`, `describeSummaryText.test.ts`, `DescribeSummary.tsx`.

**In part:** `engine/src/geoparquet.rs`, `engine/src/dataset.rs`, `engine/src/fixture.rs`, `engine/src/lib.rs`, `kernel/src/skp.rs`, `protocol/skp/src/v0/commands.rs`, `protocol/skp/tests/fixtures.rs`, `protocol/skp/SKP-V0.md`, `DescribeSummary.test.tsx`, `describeSummaryText.ts`, `types.ts`, `client.ts`, `admitDataset.ts`.

**By search only:** the two READMEs, the shell's `package.json`, the piece's form (its row for E6), the new describe fixture, and the checkout's git log file for the order of the commits.

# Not read

- M7's log and the worker's report of the repair.
- The reviewer's narrow read, which I did not look for.
- The rest of the piece's diff against its base, which the build gate read.
- I did not check by git that `repair.diff` is the whole change. The current text of each of the eight files agrees with it where I looked.

# Departures from the brief

- I read the checkout's git log file, which lies under the main copy's `.git` folder and was not named in the brief. It holds a committer address, which I do not repeat.
- Two searches also listed file names, with counts, under the checkout's `state` and `governance` folders. I opened none of them except the form, by search.
- One search printed more than the tool shows. I did not open the saved copy, and got what I needed from narrower searches.

No call was refused.

---

*Filed whole by the custodian as it arrived, (10311 bytes, sha256 48d366c33068840ca716fb9ab982e49ca97f2e91fa61e2a5359bb7651f49cc5b). The architect was told that the reviewer reads apart, and was not told what the reviewer found.*
