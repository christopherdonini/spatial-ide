VERDICT: PASS WITH NOTES — names piece 2, narrow read of the one joined list: pairs accepted 47 of 54, changed 7, refused 0; own corrections 12, blocking 6; facts lost 2; the order as the list says it true no; dataset.rs untouched yes; sums right yes; string clauses true 23 of 27; a saved project accepts the file written again yes; contradictions left 3; points for the advisor 6; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: main @ 392023837de035d1ee624c60aa6d3040c4488d32, and form-n2-joined.md (sha256 1f146c4bd9512c1133bac168e898d09ad8922004ad953a650a6d584eeb007237, recomputed by me and equal). `git diff` between the form's base bdda7907 and this commit shows no change under engine, kernel, protocol or frontends.

**Every outcome of a test or a mutation in this report is a PREDICTION.** Nothing of the project was built or run. My scripts model the form's words; they are not the engine.

PASS WITH NOTES means: commit the form once, with N1 to N6 in it. The design stands. N7 to N12 are my advice.

**What blocks, three points in six pairs, all Correctness**
1. **C3 is false in one case (N1, N2, N4).** Take `columns` given twice, the first one holding `edges` twice, the second holding `edges` once as `"b"`. With `"a"` then `"b"` in the first, the file opens. With `"b"` then `"a"`, it is refused with path `columns`. By its own falsifier the form falsifies C3, and §8 item 3 would block the build for doing what §2.3 says.
2. **J15 claims more than is shown (N3).** `geo_from_kv` takes the first pair it is handed. That this is the file's first key was seen in the runs. ADV-2026-12-22-51 items 3 and 5 keep that question open for the later piece.
3. **A `crs` that is a list is counted in §2.3 and row 18, and skipped in §2.4 (N5, N6).** With a CRS assertion such a file opens, so C2 as written would be falsified.

**A correction of my own form gate.** I reported 20000 generated texts. The generator was faulty and made only 127 distinct ones. I replaced it: 19077 distinct texts of 20000 now, still 0 disagreements.

# 1. Each pair

| Pair | Judged | Reason |
|---|---|---|
| J1, J2, J3 | accepted | title, authority and sources fit the cut; the gone labels are complete by script |
| J4 | accepted | both runs' reports say it |
| J5 | accepted | H1 alone is left to test |
| J6 | accepted | "the one the open takes" is right; C3 sends the reader to §2.1, which N2 completes |
| J7 | accepted | its three places are where two keys are spoken of |
| J8 | **changed, N1** | the falsifier needs the exception |
| J9, J10 | accepted | every row speaks of one value |
| J11, J12, J13, J14 | accepted | rows 23, 28, 29, 31 to 35 come out so in my model |
| J15 | **changed, N2, N3** | see above |
| J16 | accepted | right as a rule; the fault is in §2.3 and row 18, which no pair touched |
| J17 | accepted | read again in the source of `serde_json` 1.0.151: the counter starts at 128, and the 128th bracket is refused |
| J18 | accepted | my worst text gives 189.0 times its length at depth 123, under twice the depth |
| J19 | accepted | topic 7; the comment on `InternalInconsistency` is untrue today |
| J20 | accepted | `refusalGuidance` takes the code alone |
| J21, J22 | accepted | the order in `GeoMeta::parse` and `open_inner` |
| J23 | accepted | the Recover path opens through `open_under`; item 76 says what is cited |
| J24, J25 | accepted | the writer and the cases fit |
| J26 | **changed, N8** | which axis member decides the colour on the base; the `columns` file |
| J27, J28, J29 | accepted | topic 6 |
| J30 | **changed, N9** | a malformed number or word is not found by the walk |
| J31, J32, J33 | accepted | topic 6 |
| J34 to J37 | accepted | counts and invalidators fit |
| J38 | accepted | true, and says only what the gates know |
| J39 | accepted | `shownText` cuts at 1024 units |
| J40 | accepted | `covering_of` calls `GeoMeta::parse`; the node stands in PLAN.yaml |
| J41 | accepted | both routes left untested are named |
| J42, J43, J44 | accepted | the three corpus tests are `#[ignore]`d |
| J45 | accepted | as ruled |
| J46 | **changed, N10, N11** | topic 8 |
| J47 | **changed, N12** | follows N11 |
| J48 | **changed, N4** | the exception |
| J49 to J53 | accepted | follow from the cut and the rulings |
| J54 | accepted | what ran on `main` and on `release/v0.2` is so in both reports |

# 2. The thirty-four

- **The six sent to the later piece** (A8, A9, A16, R7, R8, R12) are all rightly sent. Each concerns two keys only. A8's thought for two `crs` values is kept in J22.
- **Two facts are lost.** Both belong on the later piece's node, not in this form:
  1. What DuckDB's own key says: version 1.0.0, never a covering, and a `crs` only where the column's type carries one. The run could not show the last part, because its cast made no CRS.
  2. The architect's row on a tool that passes old footer keys on and appends its own: possible, not confirmed, frequency unknown. The paper's section 5 names exactly that writer as the fact that would change its recommendation.

# 3. The order

- **The architect is right about the keys.** `open_inner` calls `read_kv_metadata`, then `geo_from_kv`, which returns at the first pair named `geo`. Only that text reaches `GeoMeta::parse`. A repeat in the other key is never seen.
- **J6:** true.
- **J8:** not true as it stands (N1).
- **J15, members:** true but for the exception (N2). I shuffled the members of 60000 texts. In 1813 pairs only one order was refused, and all 1813 hold that exception. None was unexplained.
- **J15, other names:** true.
- **J15, two keys:** right in substance, but "takes the first ... by reading" rests on an order the code does not fix. The statement in `read_kv_metadata` has no order clause (N3).

# 4. `crs` given as a list

- **Skipping is right.** `GeoMeta::parse` reads members only from an object. Any other value gives `ExplicitNull`, whatever stands inside it.
- **Row 34 fits.** The `crs` member itself is repeated there and its two values differ.
- **Row 18 and §2.3 did not fit:** N5, N6.

# 5. The walk once more

The model of the form gate was there. I copied it and changed it to the joined text (a `crs` that is no object is skipped).

| Asked | Result |
|---|---|
| A repeat with unequal values that is not refused | none, after N5 |
| An equal repeat that is refused | none, but row 35, as meant |
| A file refused on a member the engine does not read | only inside a repeated container, compared whole as §2.3 says; and members of `crs` such as its name, by design |
| A named path that is not the repeat's | none |
| Text `serde_json` accepts and the walk cannot read | none in 19077 distinct texts |

- 3990 cut texts: S-4 2587 times, a repeat named first 1402 times, none read as whole. One was answered in another way: the cut fell where the second parse of a repeated value fails. §2.4 does not say what then happens (N7). It cannot come about on accepted text.
- The table and the tests' files: 42 of 42 as expected.

# 6. Tests and mutations

| Test | Can be made and decided | On the base | Turned red by |
|---|---|---|---|
| R1 | yes | red | M8, M14, M15, M16 |
| R2 | yes: `declared_geometry_types`, `covering`, `crs`, `geometry_column` and `geoparquet_version` are public | green | M9, M10 |
| R3 | yes | green | M11 |
| R4 | yes | red | M8, M12 |
| R5 | yes | red | M8, M13 |
| R6 | yes | red: opens, or other words | M8, M17 |
| R7 | yes: nothing before `GeoMeta::parse` reads the token | red: `Cancelled` | M8 |
| U1, U2 | yes | do not compile | M18; M21 |
| U3 | yes, with N9 | does not compile | M19 |
| K1 | yes: `DeclaredTypes::Json` writes its text verbatim | red: opens | M8, M20 |

- **R1's axis file:** if `direction` were repeated, the base would refuse with `AxisOrderUnestablished`, not open. With `unit` it opens (N8).
- **The fourteen mutations** change fourteen different lines. None is counted twice. Each turns its named test red by its own change.
- R2 cannot see an equal repeat of `bbox` in its facts, since no public accessor shows it. That the file opens is what it proves there.

# 7. `engine/src/dataset.rs`

True: no line is needed. `open_inner` already hands the whole text to `GeoMeta::parse`, whose signature stays. `render_visible_escape` is `pub(crate)`, so `engine/src/geoparquet.rs` can call it.

# 8. The sums

By script: claims 4; rows 25; tests 11 (6 red, 2 green, 3 that do not compile); mutations 14; 310 + 10 + 8 + 12 + 420 + 90 = 850 over 6 files. All right.

- **200 for the scanner with its call:** likely to hold.
- **420 for seven engine tests:** doubtful.
  - Test files of this kind hold 40 to 73 lines a test: `covering_names_missing_column` 366 for 5, `geometry_admission` 621 for 9, `covering_case_collision` 804 for 20.
  - That gives 280 to 510 for seven, and R1 and R2 make about eighteen files each.
  - I propose 520, so 950 in all (N10 to N12). It costs nothing if unused, and an overrun stops the build.

# 9. The strings

**S-3: 4 of 5 clauses true**

| Clause | True |
|---|---|
| "the file's `geo` metadata, which describes its geometry" | yes |
| "gives `{path}` more than once, with values that differ" | yes |
| "The engine does not choose between them" | yes |
| "it cannot tell which one is right" | yes |
| "To end this refusal, write the file again with that entry given once" | **not in every state.** With a second repeat (L7) the user follows it and meets the same code and the same sentence |

Proposed last clause:
```text
To end the refusal for this entry, write the file again with it given once. The file can still be refused for another entry
```
One occurrence is no repeat (C4); the second sentence is L7. The refusal does not promise that the file opens.

**S-4: 2 of 2 true.** It fits the shell's guidance for its code.

**The item: 17 of 20 clauses true**

| Clause | True | Ground |
|---|---|---|
| Heading, both sentences (2) | yes | §2.3; `geo_from_kv` |
| Stored under the key `geo` | yes | `geo_from_kv` |
| The entries that count | yes for a `crs` that is a definition; a list goes in the comment | §2.3 with N5 |
| Refused with that code, the message names the entry | yes | R1, K1 |
| The app cannot tell which value is right | yes | §5 |
| "The refusal ends when the file is written again with that entry given once." | **not in every state** | as S-3 |
| Equal values are no ground | yes | R2 |
| `edges`, `orientation`, `epoch`: nothing is said | yes | probe report, group M |
| A project saved over it is refused | yes, by reading | topic 10 |
| The engine on `main` said nothing of the repeat | yes | group M; the refused encoding did not mention it either |
| It took the last value wherever the run showed which | yes | group M; `bbox` was not shown |
| "The engine on the v0.2 branch opened such files too." | **too wide** | two files only, cases N2-a and N2-b |
| Two runs, the first key taken at every read | yes | K1, K2; the DuckDB run |
| Nothing is shown of the second, even where they differ | yes | K2 |
| This change leaves that as it was | yes | §2.5 |
| DuckDB 1.5.5 wrote such a file from a `COPY` | yes | D1 to D4 |
| The user's key first, DuckDB's after it | yes | D1 to D4 |
| With `NONE` the user's key only, and the engine opened it | yes | D5 |
| "Found 2026-12-22 by runs of the engine on `main`. ..." | **not complete** | one run was on the release branch |

Proposed, in the same order:
```text
The refusal for that entry ends when the file is written again with the entry given once; the message names one entry at a time.
```
```text
The engine on the v0.2 branch opened both such files it was given.
```
```text
*Found 2026-12-22 by runs of the engine on `main` and on the v0.2 branch. The app was not run on such a file.*
```

None of these sentences is the human's wording. They are proposals for the advisor.

# 10. A saved project

**Yes, by reading, when the file is written to the same place under the same name.**

1. **Stored.** `DatasetRef::linked` in kernel/src/dataset_ref.rs keeps:
   - the observation: size, time, footer length and footer hash;
   - a CRS only where the user asserted one, and a mapped identity column.

   The project's view keeps its space: identifier, provenance and definition hash (`space_of` in kernel/src/project/mod.rs).
2. **Found again.** `data_at` returns the recorded place. A new file under another name beside the old one is not found: the project goes on pointing at the old file and is refused again. The shell offers the choice of another file only after a `not_found` reply (`AdmissionPanel`).
3. **Opened.** `Projects::open_project` opens it through `open_under` with the recorded claims. One entry is left, so S-3 does not come.
4. **Compared, not refused.** `DatasetRef::check` returns a difference. No arm of `open_project` refuses for it.
5. **The view.** `view_state` compares the space. The definition hash is of the parsed text, so spacing does not matter.

**What the user sees:** the project opens with the notice "The project opened with the current data. The data differs from what the project recorded when it was saved." and the parts that differ (`changedFileNotice` in frontends/shell/src/project/reopenNotices.ts).

**What can go otherwise**
- The user keeps the other `crs` value, not the last one that the old build took: the project opens, and the saved view is not applied, with a notice.
- The project holds a CRS assertion, possible where the last `crs` was null, and the new file declares one: refused as `engine.crs_assertion_conflict`.
- The file written again has another fault, or lacks the declared identity column: refused for that.

No test covers this (L10).

# 11. `columns` twice, the difference only in an unread part

Worth pinning, and without one more file. The `columns` file of R1 can be that one, because the file with the column's name twice already holds a difference that is read. In my model it is refused with path `columns`; today it opens. The pair is N8.

# 12. Contradictions left, each closed by my pairs

1. C3, the falsifier and §8 item 3 against §2.3's compare of parsed values: N1, N2, N4.
2. §2.3 and row 18 against §2.4 on a `crs` that is a list: N5, N6.
3. U3 asks S-4 of malformed texts, while §2.4 interprets no number. In my model `{"version":tru}` is read as whole: N9.

No sentence still treats two keys as refused. The gone labels stand only in the bullet that lists them. No count is wrong. I did not check again, writer by writer, that no existing test text holds a repeated member.

# 13. Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, its commands or `capabilities/`: changes nothing.

# My pairs, against form-n2-joined.md

**N1** — §1, the falsifier — BLOCKING
OLD
````text
**Falsifier:** a file whose `geo` value, the one the open takes, holds an unequal repeat of a member §2.3 lists, and that this build opens: it falsifies C2. Or two such values that differ only in the order of their members, one of them refused for a repeat and the other not: they falsify C3.
````
NEW
````text
**Falsifier:** a file whose `geo` value, the one the open takes, holds an unequal repeat of a member §2.3 lists, and that this build opens: it falsifies C2. Or two such values that differ only in the order of their members, outside the exception §2.1 names, one of them refused for a repeat and the other not: they falsify C3.
````

**N2** — §2.1, what the answer rests on, the order of the members — BLOCKING
OLD
````text
- **The order of the members does not count.** A repeat is refused whichever of its values stands last, and wherever the member stands. Where several members are repeated, the path named follows their order (§2.3); the refusal does not.
````
NEW
````text
- **The order of the members does not count, with one exception.** A repeat of a member §2.3 lists is refused whichever of its values stands last, and wherever the member stands. Where several members are repeated, the path named follows their order (§2.3); the refusal does not. The exception: a container that is itself repeated is compared as parsed, so where it holds an unequal repeat of a member §2.3 does not list, such as `edges`, the last of those values counts, and their order can decide whether the two containers are equal. In a container given once, such a repeat is no ground for a refusal in any order.
````

**N3** — §2.1, what the answer rests on, two `geo` keys — BLOCKING
OLD
````text
- **Of two `geo` keys the open takes the first, and only that one is walked,** by reading (`geo_from_kv`). A repeat in the first is refused with S-3. A repeat only in the second is passed over, and the first decides the open. So for such a file the answer does depend on which key comes first, as everything the open takes from it does. This piece leaves that to the later piece (L12).
````
NEW
````text
- **Of two `geo` keys only the one the open takes is walked.** By reading, `geo_from_kv` takes the first that `read_kv_metadata` hands it. That this is the file's first was so at every read of the runs; no reading here shows it, and it is a question for the later piece (ADV-2026-12-22-51 item 5). A repeat in the key taken is refused with S-3. A repeat only in the other is passed over, and the key taken decides the open. So for such a file the answer does depend on which key is taken, as everything the open takes from it does. This piece leaves that as it is (L12).
````

**N4** — §8, item 3 — BLOCKING
OLD
````text
3. A refusal for a repeat that depends on the order of the members, or a change in which of several `geo` keys the open takes.
````
NEW
````text
3. A refusal for a repeat that depends on the order of the members outside the exception §2.1 names, or a change in which of several `geo` keys the open takes.
````

**N5** — §2.3, the members inside `crs` — BLOCKING
OLD
````text
- Inside `crs`: every member at every depth, also inside lists.
````
NEW
````text
- Inside `crs`, where it is an object: every member at every depth, also inside lists. From a `crs` of another kind the engine reads no member (`GeoMeta::parse`), so none counts there.
````

**N6** — §2.1, row 18 — BLOCKING
OLD
````text
| 18 | Any member at any depth inside `crs` | `crs.id`: opens on the last; deeper (r) the same | **S-3** | the whole definition is recorded |
````
NEW
````text
| 18 | Any member at any depth inside a `crs` that is an object | `crs.id`: opens on the last; deeper (r) the same | **S-3** | the whole definition is recorded |
````

**N7** — §2.4, when the walk fails — NOT BLOCKING
OLD
````text
- **It cannot fail on accepted text,** because it relies only on what the JSON grammar fixes. If it meets a byte it does not expect, it returns `EngineError::InternalInconsistency` with S-4. It never panics and never lets the file open.
````
NEW
````text
- **It cannot fail on accepted text,** because it relies only on what the JSON grammar fixes. If it meets a byte it does not expect, or if `serde_json` refuses a name or a value the walk hands back to it, it returns `EngineError::InternalInconsistency` with S-4. It never panics and never lets the file open.
````

**N8** — §4, R1 — NOT BLOCKING
OLD
````text
| R1 | `each_member_the_engine_reads_repeated_with_other_values_is_refused_by_its_path` | 18 files: cases 11 to 22, with `encoding` in both orders, `crs`, `crs.id`, `crs.id.code` and an axis inside `crs`, and all four edges. The whole message, S-3 with its path | red: opens; with `encoding` ending as not WKB, refused in other words |
````
NEW
````text
| R1 | `each_member_the_engine_reads_repeated_with_other_values_is_refused_by_its_path` | 18 files: cases 11 to 22, with `encoding` in both orders, `crs`, `crs.id`, `crs.id.code` and the `unit` of an axis inside `crs`, and all four edges. In the file for `columns` the two values differ only in `edges`, which the engine does not read. The whole message, S-3 with its path | red: opens; with `encoding` ending as not WKB, refused in other words |
````

**N9** — §4, U3 — NOT BLOCKING
OLD
````text
| U3 | `the_walk_answers_text_that_is_not_json_with_an_error` | Cut and malformed texts that hold no repeat before the fault: `InternalInconsistency` with S-4, no panic | does not compile |
````
NEW
````text
| U3 | `the_walk_answers_text_that_is_not_json_with_an_error` | Cut texts, and texts with a fault in a place the walk interprets (a name, a colon, a comma, a bracket), that hold no repeat before the fault: `InternalInconsistency` with S-4, no panic. A fault inside a number or a word is not the walk's to find (§2.4) | does not compile |
````

**N10** — §7, the engine's new test file — NOT BLOCKING
OLD
````text
| `engine/tests/geo_metadata_declared_twice.rs` (new) | 420 |
````
NEW
````text
| `engine/tests/geo_metadata_declared_twice.rs` (new) | 520 |
````

**N11** — §7, the total — NOT BLOCKING
OLD
````text
| **Total** | **850 over 6 files** |
````
NEW
````text
| **Total** | **950 over 6 files** |
````

**N12** — §7, the stop — NOT BLOCKING
OLD
````text
**One gate can read this.** If the build passes 850 lines, or needs a file that is not in this table, it stops and goes to the advisor.
````
NEW
````text
**One gate can read this.** If the build passes 950 lines, or needs a file that is not in this table, it stops and goes to the advisor.
````

N10, N11 and N12 stand or fall together.

# Points for the advisor

1. **The words** of S-3's last clause and of three clauses of the item, in topic 9.
2. **Item 3 of ADV-2026-12-22-51.** The architect's point stands: its clause on the keys is not true of a file with two `geo` keys. The clause on the members also has the small exception of N2. The alternative is another rule for comparing repeated containers. I advise against it: such a file repeats twice over, and nobody is known to make one.
3. **The ceiling,** 950 instead of 850.
4. **A saved project.** The item can stay silent, and I would leave it so. If you want a sentence, topic 10 carries it only for a file written again under the same name and place, and only by reading.
5. **The two lost facts** of topic 2, for the later piece's node.
6. **Before the form's commit:** in this checkout `governance/PLAN.yaml` does not yet hold the node `two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so`, and I did not see §0's two newest sources there. All three must be on main.

# My scripts' output

In D:/wt-data/names2-narrow-1223/r/m. Last lines:
- check-n.js: `pairs 12 of 12 headed, good 12, blocking 6; form after them 32600 bytes, 330 lines, sha256 b3f4a702421cc4747b04fc2d581412badbd1eadcdf6cb946b4166eb355527f75`
- sums.js: `ceilings 310 + 10 + 8 + 12 + 420 + 90 = 850 over 6 | the form says | **Total** | **850 over 6 files** |`
- table-joined.js: `as expected 42 of 42`
- fuzz-joined-rng.js: `distinct 19077`, then `texts 20000 (skipped 0), bytes 34490394, longest 18861; no repeat 13091, a repeat 6909; disagreements 0; most bytes parsed again for each byte of text 2.23`, and `cut texts 3990: S-4 2587, a repeat named first 1402, read as whole 0, other throw 1`
- fuzz-old-distinct.js, the generator of my form gate: `distinct 127`
- diff-rng.js: `texts 20000, with a crs that is a list 687, answers that differ between the two models 51`
- c3-rng.js: `texts 60000, refused for a repeat 22776, pairs where only one order is refused 1813, of these without an uncounted unequal repeat inside a repeated container 0`
- worst-joined.js: `long value between two short twins text 285970 depth 123 answer null bytes parsed again / text 189.0`

# Files read

- **Inputs, whole:** form-n2-joined.md, joined-list.md, both gates, adv-51.md, paper.md, two-keys-report.md. **In part:** adv-05, -15, -32, -47, -50, side-by-side.md.
- **Engine:** `geoparquet.rs` from the provenance types to the covering parser; `dataset.rs` in `open_inner` as far as the provenance match, `geo_from_kv`, `read_kv_metadata`, the start of `probe_schema`; `error.rs`, `layout.rs`, `addressability.rs` and `fixture.rs` in the parts named.
- **Kernel:** `error_of` in `skp.rs`; `open_project`, `data_at`, `view_state` and `space_of` in `project/mod.rs`; `dataset_ref.rs`; `recovery.rs` in part.
- **Shell:** `formatRefusal.ts`, `reopenNotices.ts`, `shownText.ts`, `App.tsx` and `AdmissionPanel.tsx`, each in part.
- **Records:** the main probe's report and its test file in part; the release-branch report by search; KNOWN-LIMITATIONS.md at item 76; `governance/PLAN.yaml` by search.
- **`serde_json` 1.0.151** in the cargo registry: the depth counter and the equality of numbers.

# What I did not read

adv-29.md; form-n2.md and draft-n2.md (a search in the draft for its notes printed nothing); the ADR texts; the constitution's documents; DuckDB's source again; the run lines of the two-key run; whether existing test texts hold a repeated member.

# Departures

- Several prints passed 200 lines: the inputs read whole, one part of `dataset.rs`, one part of the probe's test file. None was cut by the tool.
- table-joined.js stopped once on an error in a line of mine, before it had printed anything. I corrected that line and ran it. No check that had given a result was edited.
- I read `serde_json` in the cargo registry, which the brief does not name.

REPORT PATH: state/consults/gates/2026-12-23-what-the-geo-metadata-declares-names-piece-2-the-one-joined-list-narrow-read-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-23): the reviewer's narrow read of the one joined list, as it arrived (25511 bytes, sha256 697007b062a547729938d1f69091b6ca4927b617eb6a2edd50aae1b8fd1d049a). By the custodian's script each of its twelve old blocks stands once in the joined text and no two name one line; the text with them is 32600 bytes, sha256 b3f4a702421cc4747b04fc2d581412badbd1eadcdf6cb946b4166eb355527f75, as the reviewer found. The form is committed once, after the advisor's fences.*
