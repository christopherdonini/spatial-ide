VERDICT: PASS WITH NOTES — repeated geo member at 43d732556; constitution kept; ADR-015 kept; ADR-034 kept; ruled texts 25 of 26 clauses hold, 0 untrue, 1 cannot say; sights clear; §2 holds; a member read and not counted none; a silent choice left 2; posture (a) changes nothing (b) changes nothing (c) changes nothing; ADRs hold; new ADR none
Reviewed: cut/a-repeated-geo-member-is-refused @ 43d732556377e47a00b054cc32c4fad7d6b7d67f
REPORT PATH: state/consults/gates/2026-12-23-what-the-geo-metadata-declares-names-piece-2-build-gate-architect.md

I ran nothing. A test or mutation outcome I did not read in a log is called a prediction.

**Four things to close before the merge, with no re-gate.** The words are in part 10.
- **E-1:** the record of mutation M13 names a change that was not the one applied.
- **D-1:** the `InternalInconsistency` comment gives an untrue count of its construction sites.
- **D-2:** the overrun of the `engine/src/geoparquet.rs` row in §7 needs its class 8 record in the form.
- **D-3:** the README's "Last verified at" line does not cover the new pointers.

**The two silent choices left** are outside what the form claims, and no ordinary file is known to reach either. They are A-1 and A-2.

---

## 1. The constitution

| Document | Finding |
|---|---|
| docs/01, principle 8 and "CRS is a type" | Kept, and kept better. `GeoMeta::parse` refuses before any member is judged. Two different `crs` values can no longer become one without a word. |
| docs/01, principle 7 | No change in kind. The walk stands beside the JSON parse, which no cancel reaches today either. The cost of a text made for it is declared as L11. |
| docs/02, module map | Kept. The engine decides (`check_repeated_members`). The kernel passes on (`error_of`, unchanged). The shell shows (`RefusalBlock`, unchanged). |
| docs/05, "CRS identity by definitional equivalence" | Kept. "Equal" means equal as parsed JSON values. No string says that two systems are or are not equivalent. |
| docs/08 | No claim about speed, and none owed (ADV-2026-12-22-47 item 2, point 8). |
| docs/10, ADR-004 | No wire change and no bulk data on the control plane. |
| ADR-006 | No operation class changes. |

**Seam, engine to kernel.**
- The real interface is the `GeoMetadata` arm of `error_of` in `kernel/src/skp.rs`, which gives the code and no fields.
- K1 proves it end to end through `SkpHost::open_dataset`, on a real file, with the whole message.
- `check_repeated_members` has one caller, `GeoMeta::parse`, whose product caller is `open_inner`. There is no new `pub` item. No imagined interface.

## 2. ADR-015 and ADR-034, clause by clause

**ADR-015**

| Clause | Finding |
|---|---|
| §1, a CRS read from the file is a file fact | Kept better. The recorded definition is no longer the survivor of two. |
| §2, no CRS declared is refused; Amendment 1 item 3, an absent key takes the format's default, null does not | Kept. `crs: null` beside a definition is S-3. One null, or no key, goes on as before. |
| §3, §4, an assertion only where the file declares none, and never compared | Kept. S-3 stands before `crs::admit`. R6 opens such a file with an assertion and gets S-3. |
| §5, axis order from the definition | Kept better. A repeated axis member is S-3 (R1, the `unit` of an axis). |
| §6, no guessing at any point | Kept for the `geo` value the open takes. See below for what is left. |
| §7, a viewport's CRS | Not touched. |
| Amendment 1 items 1, 2, 4 to 7 | Not touched. `format_semantics` and `sanity_check` do not change. They now judge a single `version` and a single `bbox`. |

**ADR-034**

| Clause | Finding |
|---|---|
| Decision 1, the readable set | Not touched. |
| Decision 2, encoding fixed at open from the declared types | Kept better. The probe's file with two `geometry_types` opened and then failed in the stream. It is now refused at the open. |
| Decision 3, declared types carried in declared order | Kept. Two lists in another order are unequal, so S-3. |
| Decision 4 and Acceptance item 5, a row of an unread type | Not touched. |
| Decision 7, same variant, sighted wording for an unread type | Kept. That message is unchanged. S-3 is another detail under the same variant. |
| Decisions 5, 6, 8, 9, 10 | Not touched. |

**ADR-032:** kept. Null and absent stay apart, and `format_semantics` still judges one declaration.

**Does any path still choose between two values of one member without a word?** For the `geo` value the open takes, I found none in the engine as its own tests build it. What is left:
- **Named by the form:** the second of two `geo` keys (L12), and repeated licence keys (L2).
- **Not named by the form:** A-1 and A-2 in part 10.

## 3. The strings and the item

S-3 and S-4 in `repeated_member` and `unreadable` read as the fences of ADV-2026-12-23-04 do. I compared by eye; the worker compared by script.

**S-3**

| Clause | Finding | Where |
|---|---|---|
| gives `{path}` more than once | holds | `Walk::object`, `seen`; R1 for 18 files |
| with values that differ | holds | `Walk::same`; R2 for equal ones |
| the engine does not choose | holds | the call stands before any member is read into `GeoMeta` |
| it cannot tell which is right | holds | no rule ranks occurrences |
| to end the refusal, give it once | holds | one occurrence is never compared |
| can still be refused for another entry | holds | the walk stops at the first repeat; later checks still stand |

**S-4:** both clauses hold. The reader accepted the text, since the call follows the parse. The byte is counted from 0 (U3). No accepted text reaches it, by argument.

**The new item, 108**

| Clause | Finding | Where |
|---|---|---|
| Heading, first sentence | holds | R1 |
| Heading, second sentence | holds | `geo_from_kv` returns one |
| the text under the key `geo` | holds | `geo_from_kv` |
| the list of entries that count | holds | `member_of`; "inside `crs`" where `crs` is an object |
| refused, the code, the message names the entry | holds | R1, K1 |
| the app cannot tell which is right | holds | as S-3 |
| the refusal ends with the entry given once; one entry at a time | holds | `Walk::same` returns at the first |
| equal values are no ground | holds | R2 |
| nothing is said of an unread entry | holds | R3 |
| a project over such a file is refused | holds, by reading | `open_project` through `open_under` |
| before: the engine on `main` said nothing, and took the last where seen | holds | the probe report on main |
| the v0.2 branch opened both files it was given | **cannot say** | its run report is outside my reading; the reviewer's narrow read confirms it |
| two keys: the first at every read, in two runs | holds | the two probe reports |
| nothing is shown of the second | holds | `geo_from_kv` drops it unsaid |
| this change leaves that | holds | `engine/src/dataset.rs` is not in the diff |
| DuckDB 1.5.5 wrote such a file, the user's key first | holds | the DuckDB probe report |
| with NONE one key only, and it opened | holds | the same report |
| runs of the engine; the app was not run | holds | both reports |

**What the app does when the user does what S-3 says**
- **At an open:** `RefusalBlock` shows the code and the whole message. `refusalGuidance` has nothing for this code, and no form opens. The rewritten file opens, or is refused for another entry, as S-3 warns.
- **At a reopened project:** the same message goes through `shownText`, with the notice of `ENGINE_REFUSAL_NOTICE` beside it. A very long path can cut the advice off (L8). With the file rewritten at the same place, `DatasetRef::check` compares it and, by reading, the project opens with the notice that the data changed.
- **At a Recover:** `StepRecorder::adopt_new` opens through the same `open_under`, so it is refused with the same message. The entry stays in the list, and Recover can be tried again after the rewrite. Item 76 already says that Recover is refused if the file cannot be opened.

**Existing sentences of KNOWN-LIMITATIONS.** None becomes untrue for a file that ordinary use produces. I read items 3, 31, 44, 53, 76 and 106 for this.
- **One edge:** item 44 says that `epoch` and `edges` play no part in how a file opens. A file that gives `columns` twice, differing only in `edges`, is now refused. R1 holds that file, and the form's §2.3 says so.
- No writer of such a file is known, and item 44 is the human's wording. I leave the item alone and offer words for item 108's comment (N-1).

## 4. §8, sight by sight

| Sight | At HEAD |
|---|---|
| 1. release branch, Cargo, lockfile, workflow | clear: six files, none of these |
| 2. a new statement, read or connection | clear: the walk works on text in hand |
| 3. order dependence, or which key is taken | clear: only §2.1's exception |
| 4. equal, or unread, repeats refused | clear: R2, R3 |
| 5. a new variant, code, field or public item | clear: everything new is private |
| 6. protocol | clear |
| 7. a changed word in an existing message | clear: only comments change in `engine/src/error.rs` |
| 8. strings other than the ruled ones | clear |
| 9. a panic, or an open on an unexpected byte | clear by reading: byte access is by `get`; the one index, in `Walk::last`, follows an increment; slices use `get` |
| 10. licence keys | clear |
| 11. an equivalence finding | clear |
| 12. kernel or shell product code | clear: one kernel test file only |
| 13. a changed assertion in an existing test | clear: no existing test changes |
| 14. a claim about speed | clear |

**The merge commit.** The range BASE...HEAD adds six lines to `KNOWN-LIMITATIONS.md` and deletes none. So the file with the item cut out is main's file. The range holds six files and nothing foreign. That `engine/README.md` was the only other file changed by hand in the merge is the worker's word.

## 5. §2 against the code

**§2.1's table: every row holds,** by `GeoMeta::parse`, `member_of`, `Walk::object`, `Walk::array` and `Walk::same`.
- Rows 11 to 22: `member_of`; R1.
- Row 23: `same` finds them equal; R2. Row 35: each occurrence is walked before it is compared; R5.
- Rows 24 to 26: `member_of` gives none; R3.
- Row 27: `Walk::name` decodes; R4.
- Rows 28 and 33: refused by the parse, before the walk.
- Row 29: the walk comes first. Without a usable primary column it stops at the root's members.
- Rows 31 and 32: the walk returns, and today's words follow.
- Row 34: `crs` counts, its kind does not matter, and the values are compared.

**§2.3 against what is read**

| Read by `GeoMeta::parse` and its helpers | Counted |
|---|---|
| `version`, `primary_column`, `columns` | yes |
| the primary column's entry | yes |
| `encoding`, `geometry_types`, `crs`, `covering`, `bbox` | yes |
| `covering.bbox` and its four edges | yes |
| in `crs`: `id`, its authority and code, the axes' direction, name and unit, and the whole object as recorded text | yes, by "every member at every depth" |

No member is read and not counted. The other members of `crs` are counted though not read one by one, by design, because the whole definition is recorded.

**Two `geo` keys.** `geo_from_kv` and `read_kv_metadata` are untouched. The one change is S-3 where the key taken holds a repeat.

**Is §2.1's order exception the only one? Yes, by reading.** Every case I tried reduces to a container that is itself repeated and holds an unequal repeat of a member that does not count. Equality is transitive, so three occurrences in any order give the same answer.

## 6. The walk as a design

| Where the two readers could differ | What then happens |
|---|---|
| A name in two spellings | The walk decodes with `serde_json`, so they agree. |
| `1` against `1.0`, `0` against `-0` | Unequal in both; refused. §2.3 says so for the first pair. |
| Numbers beyond the precision held | Two texts can parse to one value: the file opens, and the engine holds that one value either way, so nothing is chosen. Two spellings of one number could parse a hair apart: the file is refused. |
| A byte-order mark, trailing text, a lone surrogate | `serde_json` refuses before the walk. |
| Deep nesting | Bounded by `serde_json`'s own limit; U2 walks the deepest. |
| A `crs` that is text or a list | The engine reads nothing in it and the walk enters nothing. |
| The reserved name of `serde_json`'s raw-value feature | **They could differ in the shipped app: A-1.** |

**A smaller and safer way the form did not weigh (advice).**
- A `serde` visitor over `serde_json::Deserializer` meets every member in order, with its name already decoded, in the same grammar.
- There would then be no second byte reader and no S-4.
- It needs `serde` as a direct dependency of the engine. That is a `Cargo.toml` edit, which this piece forbids (§8 sight 1, I-4).

**Worth a piece of its own?** Not now. The walk is sound by reading and small. Take it if the walk must be opened again, or if A-1 turns out true: a visitor would see what the parser sees.

## 7. The tests

**Do R1 to R7, U1 to U3 and K1 test what §1 may claim?**

| Claim | Tests | Judged |
|---|---|---|
| C2 | R1, R4, R5, R6 | yes, for each member of §2.3 outside `crs`, and three depths inside it |
| C3 | R1 (`encoding` both ways), R6 (values reversed, `columns` first) | yes, by example |
| C4 | R2, R3, and the existing suites (exit 0 in the worker's log) | yes for "opens"; "refused as before" rests on the existing suites |
| C5 | K1 | yes |

**M8 to M21, as §4 describes them, against the logs**

| Mutation | Reaches what §4 says |
|---|---|
| M8 to M12, M14 to M20 | yes; each named test is red in its log |
| M13 | **not observed as worded: E-1** |
| M21 | yes, for lists. It was applied as a path length of 192, which is 64 list places. This proxy leaves other shapes alone; U2's deep list is what §4 names. |

M18 also turned U3 red, and U3's comment says so.

**Q1** is as P-1 predicts, read in `w-13-q1.log`: five engine tests and K1 red, R2 and R3 green.

**What no test covers and L1 to L12 do not say**
- §2.1's rows 31 to 34, and row 29's exception.
- S-4 on the wire. No accepted text reaches it.
- The engine as the shell builds it: its own workspace, its own feature set (A-1).

None of these blocks. The closing amendment can name them in one line.

**The red run of the multipolygon corpus.** This piece can have no part in it.
- The failure is `IdentityUnusable` on `id`, a text column, raised in `admit_identity`, long after `GeoMeta::parse` has returned.
- This piece can end an open in only two ways, `GeoMetadata` and `InternalInconsistency`, both from inside the parse. A text it accepts goes on with the same parsed values.
- `w-51-base.log` shows the same failure, word for word, with the check's call deleted. That was the piece's commit with the call removed, not a run at the base commit, and the worker's report says so.
- I-3 is not met: no outcome changed.

## 8. The pieces behind this one

- **Two `geo` keys that differ:** `check_repeated_members` stands inside `GeoMeta::parse`, so parsing each key gives the check at no cost.
- The same piece: a repeat and every other fault come back as `GeoMetadata` with text alone. To treat a repeat in the second key apart from another fault, it needs a private shape of its own, never a match on the message.
- The same piece: S-3 says "the file's `geo` metadata" and not which key. For the second key that would mislead.
- The same piece: `CoveringBbox` has no equality of its own yet, so that piece must add it.
- **Names piece 3:** S-3's path is escaped by `render_visible_escape`, while today's messages with `geo.columns.` and the raw name are not. It should choose one form.
- **The covering fix:** its code is in `engine/src/stream.rs`. Only the README and KNOWN-LIMITATIONS are shared.
- Nothing here makes any of the three wrong. I did not read their forms.

## 9. Posture and statements

Posture (a): changes nothing. docs/09 already treats a file's metadata as untrusted; the walk is one more reader of text in memory, and nothing of it newly reaches SQL, the network or a file.
Posture (b): changes nothing. No ticket, token, origin or frame of ADR-019 or ADR-020 is touched.
Posture (c): changes nothing. No command, member or file of `capabilities/` is touched; fewer files open through the same command.
Posture (d): the change reaches integration binaries. It is product code of the engine library, so every binary that links the engine carries it: the engine's and kernel's integration tests, the two new ones among them, `slice-host`, `publish-bundle` and the shell.
ADRs: none needs a note, an amendment or a successor. ADR-015, ADR-032 and ADR-034 each speak of the declaration, and this piece makes sure there is one.
Three rules: §9's word holds at HEAD. No shell file is in the diff, so rules one, two and three of the human's message of 2026-12-17 are not touched.

## 10. Findings

None of the four texts below is the human's wording. The worker applies the words, with no re-gate, and the PR body lists them.

**Size.** The total stands at 948 of 950. E-1 and D-1 keep their line counts. D-3 adds one insertion and one deletion, which gives 950, not past it. D-2 is in the form, which is not counted. Any further line stops the piece by §7.

### E-1. Evidence. To close before the merge.

**Place:** the comment of `a_repeat_inside_an_earlier_equal_value_is_refused` (R5) in `engine/tests/geo_metadata_declared_twice.rs`; the lines on M13 in R1, R4, R6 and R7 lean on it.

**What is wrong**
- R5's comment defines M13 as walking only the last occurrence of a container, and records it as applied.
- What `w-33-mut.mjs` applied enters a member's object only where that name was already seen. So no object given once is entered, and `columns` itself is skipped.
- That acts nearly as M8 does: it turned the same five engine tests red. R5 went red because `covering` was never reached, not because an earlier occurrence was passed over.
- The worker's report says this openly. The comment does not.

**Does the code stand?** Yes. That R5 also fails under M13 as the form words it is my prediction: the last `covering` holds `bbox` once, the two values are equal, and the file would open.

**Words.** Replace the first two lines of R5's M13 paragraph with these two:
```text
/// Mutation M13: the object of a member given once is not entered (wider than the form's words).
/// Expected failure: this test fails, the file having opened.
```
The lines "Recorded at 7e042390b" in all five tests are then true as they stand.

**Clause check**
- "the object of a member given once is not entered": the guard is `seen.contains_key`, and the arm falls to `skip`.
- "wider than the form's words": the form's M13 still walks a single container.

**And one line in the closing amendment:** M13 as §4 words it was not applied by the worker. If the reviewer runs it, that run is named instead.

A one-line form of it for `covering`, if the reviewer wants it, is this guard on the arm that calls `self.object(inner)`:
```text
if inner != Part::Covering || !self.text[self.pos..].contains("\"covering\":")
```
Prediction: R5 alone turns red.

### D-1. Documentation. Must be fixed before the merge.

**Place:** the comment of `InternalInconsistency` in `engine/src/error.rs`.

It now says "It has two construction sites". By search there are more: two in `open_inner`, then the schema probe against DESCRIBE, the schema tree (`read_file_names`), `check_names_align` and `judge_covering` in `engine/src/dataset.rs`, and `identity_file_index` in `engine/src/lod.rs`. The form's §2.5 ordered this very sentence corrected.

**Words.** Replace the five lines from "It has two construction sites" to "which no accepted text reaches." with these five:
```text
    /// Among its construction sites are `dataset::open_inner`'s provenance match, which a
    /// `debug_assert` already calls unreachable: a provenance class is a recorded fact and is never
    /// substituted for a missing one, so the alternative to this variant is filling one in; and
    /// `geoparquet::check_repeated_members`, for a byte it cannot read in text that `serde_json`
    /// accepted, which no accepted text reaches. The others are checks of a file's column records.
```

**Clause check**
- "provenance match": both arms there hold a `debug_assert`.
- "checks of a file's column records": each of the other five compares counts of columns or fields, or the rows of the schema tree.
- No count is given, so none can go stale.

### D-2. Documentation, a record owed. Before the merge.

**Place:** the form's §11. `engine/src/geoparquet.rs` is at 352 lines against its row of 310 in §7. The total holds. The worker's report calls it class 8, but the form's record does not carry it yet. The closing amendment records it as class 8, and the §7 line stays as it is.

### D-3. Documentation. Must be fixed before the merge.

**Place:** the "Last verified at" line of `engine/README.md`. It says that every pointer was checked at an older commit, except those it names. The three new pointers did not exist there.

**Words,** added at the end of that line:
```text
; the Open and admission row's repeated-member check and its two tests, at 43d732556
```

The list of preregistrations in the same file does not name this piece's form either. That was not ordered, and a further changed line would pass 950. The custodian can add it on main.

### A-1. Architecture. Does not block.

**Place:** `GeoMeta::parse` as the shell builds it.

**What it is**
- The shell is a workspace of its own and links `tauri` and `serialize-to-javascript`, both of which use `serde_json` (read in its lock file).
- By my knowledge, not read, these turn on `serde_json`'s raw-value feature.
- With it, an object whose first member has the reserved name `$serde_json::private::RawValue` is read as the JSON inside that member's text. The walk would see only a text.
- A repeat inside would then be taken last-wins, without a word, in the shipped app and not in the engine's tests.

**Why it does not block:** no ordinary writer makes such a file, and the reading is older than this piece.

**What to do:** one run of `cargo tree -e features` in the shell's crate settles whether the feature is on. If it is, the custodian files a node, and the closing amendment names the limit.

### A-2. Architecture. Does not block.

**Place:** the caller's asserted definition in `open_inner`, read by `serde_json::from_str` as an untyped value.

A pasted PROJJSON that gives a member twice, such as two `id` entries, is read by its last value without a word. This is the caller's text and not the file's, so no claim of the form is touched. ADR-015 §6 speaks to it in spirit. I suggest a node, which could call the same check with every member counting.

### N-1. Documentation, words offered for item 108's comment. The advisor may leave it out.

It adds no line, since the comment is one line:
```text
A repeated entry is compared whole (the form's section 2.3): where `columns`, or the geometry column's entry in it, is given twice and the two differ only in `edges` or `epoch`, the file is refused. Item 44's words on those two stay as they are.
```

**Clause check:** R1's files for `columns` and `columns.geometry` differ only in `edges` and are refused. For `epoch` it is by reading `Walk::same`.

### To the human

Nothing. No posture matter, ADR or wording of the human's changes.

---

## Files read

**The gate's packet,** under D:/wt-data/names2-gate-1223: `a/diff.txt`, `a/numstat.txt`, `a/log.txt`, `given/worker-report.md`, `given/main-in-report.md`, all whole.

**The worker's logs,** under D:/wt-data/names2-build-1223/w:
- Whole: `w-41-q3.log`, `w-50-base.sh`.
- In part or by search: `w-33-mut.mjs`, `w-13-q1.log`, `w-29-q2-engine.log`, `w-30-q2-kernel.log`, the three `w-31-q2` logs, `w-32-q2.log`, `w-40-M8.log` to `w-40-M21.log`, `w-51-base.log`, `w-75-eng.log`, `w-76-ker.log`, `s3.txt`.

**The piece's checkout,** D:/wt/names2-build-1223:
- Engine: `engine/src/dataset.rs`, `layout.rs`, `lod.rs` and `geoparquet.rs`, in part.
- Kernel: `kernel/src/project/strict_json.rs` whole; `kernel/src/skp.rs`, `kernel/src/project/mod.rs` and `kernel/src/recovery.rs`, in part.
- Shell: `formatRefusal.ts`, `RefusalBlock.tsx` and `shownText.ts` whole; `AdmissionPanel.tsx` in part; `openProject.ts` and `reopenNotices.ts` by search.
- Manifests: the root `Cargo.toml`, the shell's `Cargo.toml` and `Cargo.lock`, and `engine/Cargo.toml`, in part.

**Main,** D:/wt/read-main-7fd44e88:
- The form; ADV-2026-12-23-04, ADV-2026-12-22-47 and ADV-2026-12-22-51; the two probe reports of 2026-12-22; the four reports named `names-piece-2-`. All whole.
- ADR-015, ADR-032, ADR-034; docs/01, docs/02, docs/09. All whole. docs/05 and ADR-006 by search.
- `KNOWN-LIMITATIONS.md`: items 1 to 10, 31, 42, 44, 53, 76, 85, 106 and 107, whole or nearly; the rest by search of headings and words.
- The human's message of 2026-12-17 on the design direction, whole.
- `engine/src/geoparquet.rs` and `engine/src/error.rs` in part; `engine/README.md` by search; one line of ADV-2026-12-15-16 by search, for the meaning of "integration binary".

**Not read:** the run report on the v0.2 branch; the forms of the pieces behind this one; ADR-019 and ADR-020, on which posture (b) rests by docs/09, docs/02 and the diff; the source of `serde_json`, `tauri` or DuckDB.

**Departures from the brief**
- I read `engine/src/geoparquet.rs` in the piece's checkout, though the diff touches it. The added code agrees with the diff, which I read whole. Afterwards I used main's copy.
- Two searches over `engine/src` in the checkout also covered files the diff touches.
- Main's `geoparquet.rs`, `error.rs` and `README.md`, the manifests, `kernel/src/recovery.rs`, `kernel/src/project/mod.rs`, `openProject.ts`, `reopenNotices.ts` and ADV-2026-12-15-16 are not named in the brief. I read parts of them to answer parts 1, 3, 6, 9 and 10.

No call was refused.

---

*Custodian's filing note (2026-12-23): the architect's build gate of piece 2 of the names group at 43d732556, as it arrived (25929 bytes, sha256 745a35cd89de921a81f2fc0ec74275cbe3555d52c1fe1155d7b0387dbb4455ca). Its finding A-1 was checked by the custodian with cargo tree on main: the raw-value feature of serde_json is on in the shell and in the kernel's own graph, and not where the engine is built alone.*
