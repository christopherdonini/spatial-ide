VERDICT: FAIL — two geo keys that differ at 35c3108a8, architect: constitution kept; the seam 1 finding; the first key on every path yes; rows decided otherwise 0; clauses untrue: the row 0, the names 0, the note 0, the limitation 0, others 9; item 44 unchanged; rules one, two, three kept; sights clear; blocking findings 2; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: `cut/two-geo-keys-that-differ-the-app-says-so @ 35c3108a8a1e6707089436383eacdd2978410c40`, against base 00c2be8e3f4d5a534025f78ab8f48888a97ba3fb.

REPORT PATH: state/consults/gates/2026-12-24-two-geo-keys-that-differ-the-app-says-so-build-gate-architect.md

**What blocks, in short.** The design and the behaviour are right. Two small things block: a public engine function that only a test calls (F1), and a test comment that records a failure the red run does not show, on a test that proves nothing (F4). One small commit repairs both. A narrow read of that commit is enough; no second full gate is needed.

I had no shell and ran nothing. Every finding is by reading. I computed no hash, and any statement about a run rests on the worker's report or log.

# 1. Constitution

| Rule | Finding | Where |
|---|---|---|
| docs/01 principle 8, no black boxes | kept, better than before: a choice that was silent is now inspectable | `Dataset::open_inner`, `describe_dataset`, `otherGeoKeysText` |
| docs/01, "CRS is a type" | kept: the dataset has one CRS, from the first key, the format's rule or the caller. No CRS of another key is used | `open_inner` reads only the first `GeoMeta` after the compare |
| docs/02 module map | kept: the engine compares, the kernel passes on, the shell words it | `OtherGeoKeys::of`; `describe_dataset`; `describeSummaryText.ts` |
| docs/02 and docs/10, control and data plane | kept: a count, at most seven closed names and a boolean. Nothing bulky, and nothing on the data plane | `OtherGeoKeysInfo` |
| ADR-006 | no class changes: an open and a `describe` are no classed operation | none |
| "Engine messages state engine facts" | kept: the piece adds no engine message | none |

Principle 8 also asks that a transform be logged. Taking a key is no transform, and the form's L11 says that nothing is logged. No finding.

# 2. The seam, read on both sides

- **Engine record.** `OtherGeoKeys` (`keys`, `differs_in`, `some_unusable`) is made in `OtherGeoKeys::of`, which is `pub(crate)`. `Dataset::other_geo_keys` gives it out.
- **Kernel caller.** `describe_dataset` in `kernel/src/skp.rs` is the one product caller. It maps `GeoFact` to `GeoKeyName` in a match with no catch-all arm, so an eighth name does not compile until it is judged.
- **Closed name type.** `GeoKeyName` in Rust refuses an unknown name at deserialize. The TypeScript `GeoKeyName` is a union checked at build only, as form 2.4 says. See F3.
- **Null and absent.** The host always writes the key (`Option` without a skip). `otherGeoKeysText` gives no row for `null` and none for an absent member.
- **K1 is from the real shape.** It writes a file with two footer keys, opens and describes it through the host, and compares the member with `v0-describe-response-geo-keys-differ.json`. The shell's tests read that same fixture. No imagined interface.

| New `pub` item | Product caller |
|---|---|
| `Dataset::other_geo_keys` | `describe_dataset` |
| `OtherGeoKeys` and its fields | `describe_dataset` |
| `GeoFact` | `describe_dataset` |
| **`GeoFact::as_str`** | **none; only the engine test E2 calls it: F1** |
| `OtherGeoKeysInfo`, `GeoKeyName`, `SourceInfo.other_geo_keys` | `describe_dataset`; the shell's types and row |
| TypeScript `otherGeoKeysText` | `DescribeSummary.tsx` |

# 3. The first key on every path that opens

**Yes.** All of `Dataset`'s constructors go to `open_inner`, where `geo_from_kv` returns at the first key named `geo`.

| Path | How it reaches `open_inner` |
|---|---|
| Open | `SkpHost::open_attempt`, through the catalog |
| CRS assertion | the same call, with the assertion |
| Set aside the file's `id` | the catalog's setting-aside open |
| Reopen a project, Recover | `kernel/src/project` has no opener of its own; both use the host's open |
| Publish | from the open dataset; the publish binary uses `Dataset::open` |

**A place that reads keys another way.** `covering_of` in `engine/src/layout.rs` has its own read, behind the `fixture` feature. It takes the first too. Form 2.7 names it, and it has its own node.
- DuckDB's own reading of `geo` is off (`CONFIGURE_SQL` in `engine/src/pool.rs`).
- `SourceLicense::from_kv` reads other keys.
- By search, nothing under `kernel/src/publish` reads a footer key.

# 4. The ADR-015 note, clause by clause

| Clause (paraphrase) | True | By symbol |
|---|---|---|
| The ADR did not say what "declares" means for several keys | yes | ADR-015 read whole |
| 1. It means the first `geo` key in the file's order | yes | `geo_from_kv` |
| 2. The first counting is this engine's rule, not the format's | yes | no format rule is cited in `open_inner` |
| 3. A difference, or an unusable key, is recorded, carried and shown | yes | `OtherGeoKeys::of`; `describe_dataset`; `otherGeoKeysText` |
| 3. What the engine does not read is not recorded | yes | both patterns in `of` name `GeoMeta`'s eight fields only |
| 4. An unusable first key is refused and no other is taken | yes | `GeoMeta::parse` on the first comes before the compare; test E6 |
| 5. An assertion or the default can apply although another key declares a CRS; the record then names the CRS or an unusable key | yes | the CRS compare and `some_unusable` in `of` |
| 5. A refusal can say that none is declared although another key declares one | yes | CRS admission sees only the first key |
| One `geo` key: nothing changes | yes | `of` with no others gives `None` |
| ADR-032 and ADR-034 Decision 3 read "declares" the same way | yes | axis order and geometry types both come from the first `GeoMeta` |

- **Contradiction:** none with the Decision, with Amendment 1 or with an older note. Amendment 1 item 4 forbids a default of the engine's own making. The note declares a rule on which key counts and takes no value from another key.
- **A note is enough.** The row of the table that applies to the key taken is unchanged, and no sentence is rewritten. By the diff the text is appended at the end.
- **ADR-016:** unchanged in effect. Admission of an identity does not read the record.
- **ADR-032 and ADR-034 Decision 3:** unchanged. `declared_types` still carries the first key's list.

# 5. The rule table 2.3 against the compare

**Rows 4 to 20: none decided otherwise.** The eight fields go to seven names as the form says: `crs_key` and the definition text of `declared_crs` together give `crs`; the other six fields give one name each. Values with equal bytes are only skipped; a difference is always decided on parsed values.

Row 3 also holds in the shipped app. Neither lock file gives `serde_json` a map that keeps order, so the order of members inside `crs` makes no difference.

States the table does not name, all decided as §2.4's rule asks:

| State | Record |
|---|---|
| `covering` or `geometry_types` of a wrong shape in another key | `some_unusable` |
| `covering` that is null or has no `bbox`, against none | nothing |
| `crs` a number or a text, against an absent `crs` | `crs` |
| `crs: null` against an absent `crs` | `crs` |

# 6. Every clause, true or not

**S-6, the six lines** (`otherGeoKeysText`, `DescribeSummary.tsx`)

| Line | Condition in code | True |
|---|---|---|
| 1, label | whenever a record tells something | yes |
| 2, the count; the first is used | always | yes; `keys` counts every `geo` key, equal ones too |
| 3, what differs in at least one other key | a name is listed | yes, with three keys too |
| 4, not all name one geometry column | `primary_column` with a later name | yes |
| 5, another cannot be used | `some_unusable` | yes |
| 6, the first gives no usable CRS | `crs` listed and the source not `file` | yes |

**S-7, the seven names:** version, geometry column, encoding, types, CRS, covering, box. All true, by the seven compares in `OtherGeoKeys::of`.

**The limitation item (108), new second paragraph and heading sentence**

| Clause (paraphrase) | True | By |
|---|---|---|
| Read by the first; the Source section says where another differs | yes | sections 3 and 5 |
| The app does not know which key is right | yes | no ranking in `of` |
| A repeat inside another key counts as unusable | yes | `check_repeated_members` inside `GeoMeta::parse` |
| Letter case alone, and the order of types, count | yes | values are compared as stored |
| What the other key says is not shown | yes | the record holds no text of the file |
| `edges`, `epoch`, a `crs` text: nothing is said | yes | not among the fields; a `crs` text is stored as an explicit null |
| Can be refused as declaring none | yes | CRS admission |
| A bundle goes by the first key and is silent | yes | by search in `kernel/src/publish`; no test |
| The DuckDB sentences | yes, for 1.5.5 | the earlier run, not repeated by me |

**The walkthrough row AN1:** true of what `generate_the_two_geo_keys_fixture` writes: ten features, the first key EPSG:2056, the second EPSG:3857 and otherwise equal. It is not run yet.

**`protocol/skp/SKP-V0.md`**

| Text | True |
|---|---|
| §1, `source.other_geo_keys`, all but the last clause | yes |
| Its last clause, that a client built for the literal refuses another name | **no, not of the shell: F3** |
| The dated `skp/0.21` entry in §8, its counts included | yes |
| One sentence in each of §10 to §15 on the literal compared | **no, six sentences: F2** |

**Owners' indexes:** the pointers are true. "At this piece's head" stands where neighbours name a commit: N1.

**The literal:** main's `SKP_VERSION` is `skp/0.20`, so `skp/0.21` is the next free one.

**"Others 9" in the first line** is F2's six sentences, F3, F4's comment and F5's comment.

# 7. The human's words

- **Item 44:** unchanged. The diff's one hunk in KNOWN-LIMITATIONS is item 108. Item 44 also stays true: a difference in `edges` or `epoch` is not named.
- **Rule one of 2026-12-17:** kept. The piece adds no operation on records, so it does not touch the rule.
- **Rule two:** kept. No control over a value, and no handler that takes a scroll.
- **Rule three:** kept. No tool is added, so it does not touch the rule.
- No sentence of the human's is made untrue.

# 8. Section 2.7 and the limits

- **2.7:** still true. The publish code, the data plane, the project file and the layout reader are untouched.
- **L1 to L13:** all still true.
- **A fourteenth:** none needed. The nearest case is this: where another key names another geometry column, what it says of the drawn column is not compared. Row 13 and L1 cover it ("another column's entry"), and line 4 of the row warns of it.

# 9. Section 8, the sights, at HEAD

| Sight | Finding |
|---|---|
| 1 to 4 | clear |
| 5 | clear: no publish, data-plane or `capabilities/` file in the count of changed files |
| 6 | clear |
| 7 | clear by eye; I recomputed no hash of a fence |
| 8 | clear |
| 9 | clear: equal bytes only skip |
| 10 | clear by reading; E1's green is the worker's run |
| 11 | clear |
| 12 | clear: the form names no literal number |

# 10. What the next pieces meet

**The reworded refusal** (`a-refusal-says-the-file-declares-no-crs-while-its-second-geo-key-does`)
- Easier in one way: the record is made before CRS admission, so it is at hand there.
- It is not enough on its own. `crs` in `differs_in` also stands for null against absent, where no key gives a CRS. `some_unusable` can hide a key that does give one.
- That piece therefore needs its own fact, whether another key that can be read declares a CRS, or a sentence with "may".

**The covering fix, P-A and P-B**
- A new field in `GeoMeta` does not compile until `OtherGeoKeys::of` judges it. That is intended.
- The next literal must move every place this piece moved, and also F2's six sentences.
- The new describe fixture must gain any new member of the reply.
- `skp.rs` and `types.ts` will meet in text only.

Nothing is made harder.

# 11. Posture

Posture (a): changes nothing. The same parser reads the same untrusted footer; a count and closed names come out, and no text of the file reaches the wire, SQL, a path or the network (docs/09).
Posture (b): changes nothing. No ticket, origin or data-plane file is touched (ADR-019, which is only Proposed; ADR-020).
Posture (c): changes nothing. The `describe` request is as before; no command and no file under `capabilities/` changes.

# 12. Asked by name

**(i) Lines over the table in the three files.** Nothing a user or a client can see goes beyond 2.3 and 2.6.
- `geoparquet.rs`: the extra lines are the two full patterns, doc comments and `GeoFact::as_str`. The last is a public function the form does not name. By ruling 20 item 4 it is taken out, not accepted by enlarging the form: F1.
- `describeSummaryText.ts`: one branch gives no row for a record that tells nothing. The engine never makes such a record. Harmless.
- `dataset.rs`: the call, the field, the accessor and their comments. No other change of behaviour.
- The four states in section 5 are the only ones a caller can see that the table does not name, and they follow §2.4.

**(ii) The walkthrough.** The form counted 6 lines; the piece has 22 added and none removed. They are Part AN: its heading, an introduction, "Before AN1", the table with one row, and a blank result log. It has the same shape as Part AM before it. It is appended after Part AM's log. **No row the human has sat is changed.** The words beyond the one row go to the advisor, below.

# Findings

**F1. Architecture. BLOCKS.** `GeoFact::as_str` in `engine/src/geoparquet.rs`.
- It is `pub` and has no product caller. Its only calls are in `each_fact_that_differs_is_named_alone` in `engine/tests/two_geo_keys_that_differ.rs`. The kernel maps by its own match.
- It has no doc comment, so the exemption for instrument accessors does not apply.
- It fails the caller rule, and ruling 20 item 4 applies because section 2 of the form does not name it.
- It also holds a second copy of the wire names that nothing compares with `GeoKeyName`.
- *Repair:* remove the function. In that test, use the `Debug` form (`{fact:?}`) for the file name and the messages.

**F2. Documentation. Must be fixed before the merge; does not block.** `protocol/skp/SKP-V0.md`, §10 to §15.
- One sentence in each says that `skp` is compared against `"skp/0.20"`. The host compares `skp/0.21`, and §4 item 3 of the same document says so.
- *Repair:* words W1 to W4.

**F3. Correctness, a guarantee in words. Does not block, by `governance/AUTONOMY.md` §31.** `protocol/skp/SKP-V0.md` §1, the last sentence on `source.other_geo_keys`.
- It says a client built for the literal refuses another name. The shell's client does not: its type is checked when it is built.
- Ordinary use cannot reach it, because the kernel in the same package sends only the seven names.
- It is not the human's wording. The worker applies W5 with no re-gate, and the pull request body lists it.

**F4. Evidence. BLOCKS.** `frontends/shell/src/admission/describeSummaryText.test.ts`.
- The test "carries the label of the row and nothing of a file" compares the test's own constant with the same text. It touches no product code and can never fail.
- The closing "Recorded mutation" comment says it failed in the red run. The worker's `w-05-red-shell.log` names six failures, and of this file only the other two.
- The label itself is truly proved, in `DescribeSummary.test.tsx`, so no coverage is lost.
- *Repair:* remove the test and the constant `S6_LABEL`, and put W6 in place of the comment.

**F5. Evidence, the words of a test comment. Does not block.** K1's doc comment in `kernel/tests/two_geo_keys_skp.rs`.
- It says that nothing the second key says is in the reply, its column included. The test checks only the CRS code and the version. `geom_far` is in the reply, as a column of the file's schema.
- The test and the product are right; only the comment is wrong.
- *Repair:* W7, with no re-gate.

**N1. Documentation, must be fixed before the merge; does not block.** The owners' index rows say "at this piece's head" where neighbours name a commit. Name the commit when it is known.

**N2. Documentation, for the closing amendment** (ruling 20 item 3).
- The overrun against §7: 1,637 lines against 1,527, with `geoparquet.rs` and `dataset.rs` over their own rows. Class 8; the §7 line is not edited.
- M6 was run with `expect`, because `of` returns an `Option` and the form's `?` cannot stand there. M14 was run with a catch-all variant (`#[serde(other)]`), because a plain text type does not compile with the kernel's match. By reading both diffs, each breaks the property the form names. I accept both.
- P1's comment still describes M14 as a plain text type. It should name what was run.

# Corrected words

**W1**, `SKP-V0.md` §10, the sentence's whole line
```text
`skp` is now compared against `"skp/0.21"`, still `==` (§4 item 3); `deny_unknown_fields` stays on every derived struct in both directions (§8's `skp/0.12`, `skp/0.13`, `skp/0.14`, `skp/0.15`, `skp/0.16`, `skp/0.17`, `skp/0.18`, `skp/0.19`, `skp/0.20` and `skp/0.21` entries).
```

**W2**, §11
```text
`skp` is compared against `"skp/0.21"`, still `==` (§4 item 3); `deny_unknown_fields` stays on every derived struct in both directions (§8's `skp/0.13`, `skp/0.14`, `skp/0.15`, `skp/0.16`, `skp/0.17`, `skp/0.18`, `skp/0.19`, `skp/0.20` and `skp/0.21` entries).
```

**W3**, §12
```text
`skp` is compared against `"skp/0.21"`, still `==` (§4 item 3); `deny_unknown_fields` stays on every derived struct in both directions (§8's `skp/0.14`, `skp/0.15`, `skp/0.16`, `skp/0.17`, `skp/0.18`, `skp/0.19`, `skp/0.20` and `skp/0.21` entries).
```

**W4**, §13, §14 and §15, the same line in each
```text
`skp` is compared against `"skp/0.21"`, still `==` (§4 item 3); `deny_unknown_fields` stays on every derived struct in both directions (§8's `skp/0.18`, `skp/0.19`, `skp/0.20` and `skp/0.21` entries).
```

Clause check for W1 to W4: the literal is `SKP_VERSION` at HEAD; the compare is a plain `==`; the new structs carry `deny_unknown_fields`; the `skp/0.21` entry stands in §8.

**W5**, §1, in place of the last sentence of the paragraph on `source.other_geo_keys`
```text
The names are a closed set: a reader that uses this crate's types refuses another at deserialize; the shell's TypeScript type is checked when the shell is built, not when a reply arrives.
```

| Clause of W5 | Checked against |
|---|---|
| closed set | `GeoKeyName` in `commands.rs` and in `types.ts` |
| refused at deserialize | `GeoKeyName` is a closed serde enum with no catch-all; test P1 |
| checked at build only | `otherGeoKeysText` checks no name at run time |

**W6**, the closing comment of `describeSummaryText.test.ts`
```text
// Recorded mutation: before otherGeoKeysText existed (red run, head d026bdbe9's parent), "is null for a null member, an absent member and a record that tells nothing" and "gives each shown name of the seven, in the order of the record, parted by a comma and a space" failed with otherGeoKeysText is not a function.
```

**W7**, K1's doc comment, its first paragraph
```text
/// **K1.** A file whose second key differs from the first in all seven facts, opened and described
/// through the host: the member `source.other_geo_keys` serialized equals the member of
/// `v0-describe-response-geo-keys-differ.json`, and neither the second key's CRS code nor its version
/// is in the reply. Its column `geom_far` is, in the schema, as a column of the file.
```

# To the advisor

1. The walkthrough's words beyond the one row (ruling 20 item 4): Part AN's introduction, "Before AN1" and the lines of the blank result log. By my reading they are true and shaped as Part AM's are.
2. W5, for information. It is a worker's sentence, so no ruling is needed.
3. The fenced texts S-6, S-7, S-8 and S-9 are true in every clause. No new words are asked for.
4. For the node of the untrue refusal: this record cannot say that another key declares a CRS (section 10).

No ADR is missing. Nothing goes to the human.

# Files read

**Whole**
- In the gate's folder: the count of changed files, the commit log, ruling 20 and the worker's report.
- The form with Amendment 1. Rulings ADV-2026-12-22-29 and -51; ADV-2026-12-23-02, -03, -08, -11 and -40. The human's message of 2026-12-17 on design.
- docs/01; ADR-015; `DescribeSummary.tsx`.
- The architect's form gate and the reviewer's narrow read of the form.
- The worker's diffs of M6 and M14.

**In part**
- The diff, all but a stretch of mechanical literal changes in the conformance fixtures.
- `geoparquet.rs`, `dataset.rs`, `layout.rs`, `kernel/src/skp.rs`, `two_geo_keys_skp.rs`, `SKP-V0.md`, KNOWN-LIMITATIONS, MANUAL-WALKTHROUGH, `governance/AUTONOMY.md` §22 and §31.

**By search only**
- docs/02, 09 and 10; ADR-006, 016, 019, 020, 032 and 034.
- `pool.rs`, `engine/src/lib.rs`, the kernel's openers, `two_geo_keys_that_differ.rs`, `App.tsx`, `contributions.ts`, `describeSummaryText.test.ts`, both lock files, PLAN.yaml, `w-05-red-shell.log`.

# Not read

- docs/04. The ADRs listed by search were not read whole for this gate.
- The reviewer's form gate and the one joined list of the form gate.
- `kernel/src/publish` line by line: the bundle's silence is by search.
- The bundled DuckDB source, and the run behind the DuckDB sentences.
- The other mutation diffs and the other logs of the worker.
- The reviewer's build-gate report and folder, which I did not look for.

# Departures from the brief

- Several reads and searches printed more than about 200 lines.
- I read `governance/AUTONOMY.md` §22 and §31 in the piece's checkout, to class the findings. The brief did not name them.
- I listed by pattern `state/directives` and `state/consults/gates` in the main copy, and D:/wt-data/twokeys-build-1224. The last listing also gave file names under that folder's own `tmp`, one of them a .jsonl. I opened none of them.
- My context was summarised once during the work. I then re-read the code and text behind F1 to F5 before writing.

No call was refused.

---

*Filed whole by the custodian as it arrived, (22318 bytes, sha256 a844e1ef64f8ff6d7b255c5f6c34e9ac5636fc8ec69a44887ff7d2a8356f1a17). The architect was told that the reviewer had read, not what it found.*
