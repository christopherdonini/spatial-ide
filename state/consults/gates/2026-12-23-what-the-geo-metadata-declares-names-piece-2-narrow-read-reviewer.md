VERDICT: PASS WITH NOTES — repeated geo member, the words commit 74b97b361; code lines changed 0; bytes equal; new sentences true 4 of 5; recorded lines true 6 of 6; size 951 of 960
Reviewed: cut/a-repeated-geo-member-is-refused @ 74b97b3619395346842d4c5e09ea453cd39a93d4 (this one commit; its parent is 43d732556377e47a00b054cc32c4fad7d6b7d67f)

**In short.** Nothing blocks on Correctness or Evidence. One Documentation finding needs one word changed before the merge. Sentence 5 says "whose first member has the reserved name", but it holds only for an object whose only member has that name (W-1). The architect's own words carry the same slip.

# 1. Code lines changed: 0

By script n-01:
- `engine/src/error.rs`: 9 changed lines, all doc comment.
- `engine/src/geoparquet.rs`: 2, all doc comment.
- `engine/tests/geo_metadata_declared_twice.rs`: 10, all doc comment.
- Total: 21 doc comment lines, 0 other lines.

With the doc comment lines taken out, each of the three files is byte for byte the one at 43d732556. So no test was removed, renamed or changed in what it runs. The commit's other two files are `KNOWN-LIMITATIONS.md` and `engine/README.md`.

# 2. The bytes: equal, 0 differ

| Text | Against | Result |
|---|---|---|
| Comment of `GeoMetadata` | reviewer's D2 | equal |
| Changed passage of `InternalInconsistency` | reviewer's D1 | equal |
| Six recorded lines, each above the test it names | reviewer's D3 | equal, 6 of 6 |
| README, "Last verified at" | the old line plus the architect's D-3 | equal |
| Sentences 1 and 2 under item 108 | reviewer's D4 | equal |
| Sentences 3 and 4 | architect's N-1 | equal |
| Sentence 5 | the brief's text | equal |
| Old comment, before the new sentences | 43d732556 | unchanged |
| Item 108's shown words | 43d732556 | equal |

One line of `KNOWN-LIMITATIONS.md` differs in all. Item 44 is unchanged. The changed comment has one opening and one closing marker.

# 3. The five new sentences

**Sentence 1: true.**
- "Inside a `crs` that is not an object no entry counts": in `Walk::object`, a `crs` that is a list is entered only when `part == Part::Crs`. At the column, `part` is `Part::Column`, so the list goes to `skip`, as text and numbers do.
- "since the engine reads none there": in `GeoMeta::parse`, a `crs` that is neither an object nor null gives `CrsKeyState::ExplicitNull`, and no member of it is read. The form's §2.3 says the same.

**Sentence 2: true.** `Walk::same` compares the bytes, then the two parsed `Value`s. §2.3 says that `1` and `1.0` differ. That the reader keeps a whole number and a float as unequal kinds is my knowledge of it. The reviewer's D4 rests on its port of the walk for this case. No test in the tree holds it.

**Sentence 3: true.**
- "compared whole": `Walk::same` gets the span of the whole value. §2.3 says it in the same sense.
- "`columns`, or the geometry column's entry in it": `member_of` gives `Part::Columns` and `Part::Column`, and both reach `same`.
- "differ only in `edges` or `epoch`, the file is refused": `same` does not ask which member differs.

**Sentence 4: true.** Item 44 is byte for byte as it was. It says the app does not read the two members, and `member_of` returns `None` for both.

**Sentence 5: not true as worded. Its first clause is too wide; the other clauses hold.**

| Clause | Answer | Under it |
|---|---|---|
| "In the shipped app" | true | The arms stand behind the feature `raw_value`. The custodian's `cargo tree` found it on in the shell's workspace. The shell's lock file holds `serde_json` 1.0.151, the version I read. |
| "the reserved name `$serde_json::private::RawValue`" | true | `TOKEN` in src/raw.rs, matched by `KeyClassifier` in src/value/de.rs. |
| "an object whose first member has [it] is read as the JSON inside that member's text" | **true if it is the only member; not if another follows** | See below. |
| "the check sees only a text there" | true | Inside `crs` the member is `Part::Crs` and its value starts with a quote, so `Walk::object` calls `skip`. In the other objects `member_of` gives `None`, and the walk skips it too. |
| "a repeat inside is taken last-wins" | true | The arm calls `crate::from_str(value.get())`. The inner text goes through the same `visit_map`, whose `values.insert` keeps the last. |
| "without a word" | true | `GeoMeta::parse` gets only the resulting `Value`, and nothing else looks at the text. |

**Does a member after the reserved one change what the reader does? Yes.**
- By reading: in `visit_map` of src/value/de.rs, the `RawValue` arm takes one value and returns. It never asks for a next member. The `Map` arm does.
- By my knowledge, not read: the text reader's end-of-object check (`end_map` in src/de.rs) then finds a comma and fails. `GeoMeta::parse` refuses the file as "`geo` is not JSON". That file is outside what the brief lets me read.
- So such a file is refused openly, not read silently. The sentence overstates the gap and hides nothing.

**"In the architect's words": met in substance.** The first clause is the architect's byte for byte, slip included. "only a text" and "taken last-wins, without a word" are the architect's bytes too. Two short joins are the custodian's: "the check sees ... there" and "a repeat inside is taken". Leaving out the architect's "and not in the engine's tests" was right. `axum`, one of the three that ask for the feature, is in the root lock file as well, so I cannot say that part holds.

# 4. The comment of `InternalInconsistency`: every clause true

- "One construction site is `dataset::open_inner`'s provenance arm": two such arms stand in that match, each with a `debug_assert!(false, ...)`. "One" claims no total.
- "a provenance class is a recorded fact and is never substituted": both arms say so in their detail.
- "Another is `geoparquet::check_repeated_members`, at a byte it does not expect": `Walk::unexpected` calls `unreadable`, which builds the variant. `Walk::name` and `Walk::same` also return it when the JSON reader refuses a name or value handed back. The clause does not deny that.

**The unchanged lines around it still read rightly.**
- "for a defect that is in this code" fits the new site.
- "No input reaches it that did not already reach `EngineError::Source`" holds there because no accepted text reaches that site. This comment no longer says so, but the doc comment of `check_repeated_members` does.
- The opening line, "This engine's own record of an admission contradicts itself", fits neither the new site nor the older column-count sites closely. That is older than this commit, and I ask for nothing.

The comment of `GeoMetadata` is true: `repeated_member` builds that variant.

# 5. The six recorded lines: 6 of 6 true

| Test | Says | Under it |
|---|---|---|
| R1 | 7e042390b: M8, M14, M15, M16 | part 7 for M14 to M16; part 6 for M8 |
| R4 | 7e042390b: M8, M12 | part 6 |
| R5 | 43d732556: M8, M13 | part 6: under M13, R5 alone is red |
| R6 | 7e042390b: M8, M17 | part 6 |
| R7 | 7e042390b: M8 | part 6 |
| U2 | 43d732556: M21 | part 6 |

- **One limit.** Part 6 is the reviewer's run at 43d732556. For M8, M12 and M17 at 7e042390b I rest on D3's sentence that each line was checked against the worker's logs. Those logs were not given to me.
- **Why the two commits agree.** Between them, no line other than a doc comment changed in the scanner's file or in either test file (n-02).
- **Nothing left over.** No other recorded line in the three files names M13 or M21.

# 6. The size: 951 of 960, within the stop

By n-01: `KNOWN-LIMITATIONS.md` 6, `engine/README.md` 6, `engine/src/error.rs` 4, `engine/src/geoparquet.rs` 352, `engine/tests/geo_metadata_declared_twice.rs` 500, `kernel/tests/geo_metadata_declared_twice_skp.rs` 83. The sum is 951. The closing amendment's class 8 line takes this figure.

# 7. Anything else made untrue: nothing found

- "two construction sites" stands nowhere else for this variant.
- The README's new words hold: both tests exist at 43d732556, and the row names both tests and the check.
- The reserved name stands in one tracked file, `KNOWN-LIMITATIONS.md`.
- `engine/src/error.rs` is one line shorter after the changed passage. Other tracked files cite that file by line; my search listed them, and I did not resolve them. I ran no verify script, so CI must show the cites check green at the new head.

# Findings

**Correctness: none that blocks.**
**Evidence: none.**

**Documentation, must be fixed before the merge**

**W-1. Sentence 5 in the comment under item 108.** "First" should be "only". This is an over-wide statement of a limit. It does not block, because no ordinary writer makes such a file and the sentence is in a source comment. It is not the human's wording, so it goes in with no re-gate and the PR body lists it. The whole sentence to put in:
```text
In the shipped app, an object whose only member has the reserved name `$serde_json::private::RawValue` is read as the JSON inside that member's text; the check sees only a text there, and a repeat inside is taken last-wins, without a word.
```
Clause check:
- "whose only member has the reserved name ... is read as the JSON inside that member's text": the `RawValue` arm of `visit_map` takes that one value and returns `from_str` of it. Nothing is left over.
- The rest is unchanged and holds, by the table in part 3.
- It changes one word on one line, so the size stays 951.

Ruling 17, item 5, asks for the architect's words, and this departs from them by one word. The advisor should see it, since the advisor compares the bytes at the merge check.

**W-2. The PR body.** The commit message says the words are the two build gates'. That is exact for all but sentence 5, whose joins are the custodian's. The commit message stays; the PR body says so in one line.

# Scripts

All in D:/wt-data/names2-narrow-1223/r; each ended with exit code 0.

| File | Bytes | sha256 |
|---|---|---|
| n-01-check.mjs | 6117 | 7e92376d6b262822eb26f351972c9bbbcb05c32feb52078e6cce79384e42e384 |
| n-01-check.txt | 2759 | dc413e02c2f71565ee8cf1f402e3482e4f2d8b76433fc6546737478bd7a63f35 |
| n-02-more.sh | 1449 | 552e42f9daec8221daac947e225804eb2201786db560c74b34f40dfa0585a36f |
| n-02-more.txt | 5284 | 7486699e942273594a9ad0e1ae4d1319f1e83c6715d86496602ca842440c52c3 |

Output of n-01, shortened: the long test names are cut to their labels, and the A-1 span rows, answered in part 3, are left out.
```
CR bytes in the two reports: 0, 0
parent of the commit is the gated head: true
engine/src/error.rs: doc comment lines 9, other lines 0
EQUAL  engine/src/error.rs without its doc comment lines, new against old (13353 B against 13353 B)
engine/src/geoparquet.rs: doc comment lines 2, other lines 0
EQUAL  engine/src/geoparquet.rs without its doc comment lines, new against old (40523 B against 40523 B)
engine/tests/geo_metadata_declared_twice.rs: doc comment lines 10, other lines 0
EQUAL  engine/tests/geo_metadata_declared_twice.rs without its doc comment lines, new against old (16724 B against 16724 B)
TOTAL doc comment lines 21, code lines 0
EQUAL  GeoMetadata comment against D2 (145 B against 145 B)
EQUAL  InternalInconsistency passage against D1 (361 B against 361 B)
lines in D3: 6
EQUAL  R1 (79 B against 79 B)
EQUAL  R4 (69 B against 69 B)
EQUAL  R5 (69 B against 69 B)
EQUAL  R6 (69 B against 69 B)
EQUAL  R7 (56 B against 56 B)
EQUAL  U2 (61 B against 61 B)
EQUAL  README line against the old line and D-3 (1530 B against 1530 B)
KNOWN-LIMITATIONS lines 662 against 662; lines that differ: 1
the differing line is the comment of item 108: true
EQUAL  item 108, shown words, new against old (2147 B against 2147 B)
EQUAL  old comment stands before the new sentences (286 B against 286 B)
EQUAL  the added text against D4, N-1 and the brief's sentence 5 (635 B against 635 B)
item 44 unchanged: true
sum 951; stop 960; within the stop: true
byte comparisons that differ: 0
```

Output of n-02, summarised:
- Lines other than doc comments changed between 7e042390b and 43d732556 in the three files: 0.
- README rows naming both tests: 1.
- `debug_assert!` in `open_inner`: two.
- The worktree's porcelain was empty at the end.

**Departure.** My first print of the reviewer's report was longer than the tool shows. I did not open the saved copy; I read the report again in cut parts: its findings and its parts 6, 7 and 8.

REPORT PATH: state/consults/gates/2026-12-23-what-the-geo-metadata-declares-names-piece-2-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian: the reviewer's narrow read of the words commit of piece 2 of the names group (pull request 471), as it arrived (12476 bytes, sha256 d5492fbd3e58c8d57f55b54f1ef04cadef92055cc88e55b2a3b5f45dbf1a8b34). The step the reviewer names as its own knowledge, not read, is so: the custodian read it in the reader's source, where the end of an object answers a comma with the error TrailingComma.*
