VERDICT: PASS WITH NOTES — two geo keys that differ, form gate, architect: blocking 2; corrections 20; ADR-015 needs a note, a sentence of the human's made untrue none; the first cut ends the silent choice yes, recommended to the cut; strings true 5 of 9; other ADRs hold; readable as one gate yes; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-n2b.md (34402 bytes, sha256 cd7430a3ac77df6935dada5c8ea56c9395ced5ce3b9d64fc5838638f57482115, both as the brief states them; I have no shell to compute them again) at main 1d1ebfe8 (main @ 1d1ebfe8abbda246a3ded48834efd8a6de872271)
REPORT PATH: state/consults/gates/2026-12-23-two-geo-keys-that-differ-the-app-says-so-form-gate-architect.md

**Every outcome of a test or a mutation in this report is a PREDICTION.** I ran nothing. The match of each OLD block to the form was made by reading; the custodian's script should check it.

# What blocks

Both are Correctness, both are words of the form, and no redesign follows.

1. **C3 is false as written (A2).** It says that what the app shows of such a file "is what it was before". The piece makes the app show a row and a notice.
2. **The falsifier is met by the form's own design (A3).** It fires where "the keys differ in a fact of 2.3 and `describe` carries `null`". Rows 3 and 13 of 2.3 are such cases (`edges`, `epoch`).

# 1. The rulings

| Ruling | The form | Finding |
|---|---|---|
| ADV-2026-12-22-51 items 1, 6 | opens on the first and says so; bundle silent, L7 | kept |
| -51 item 5, four questions | order 2.1; ADR-015 2.2; posture §9; literal 2.4 | all answered |
| ADV-2026-12-22-29 item 2, no number | 2.4, §8 item 12 | kept |
| ADV-2026-12-23-03 as a whole | not named in Authority | A1 |
| -03 item 2, size and cut | §7 | kept; what falls with the cut is not listed: A16 |
| -03 item 3, note "with a clause table" | purposes only | less than asked; my draft gives the table |
| -03 item 3, the box | quiet in every case | one case is missed (topic 4): A11 |
| -03 item 3, Dismiss | 2.5, L6 | kept |
| -03 item 3, the untrue refusal | L3, no node named | A18 |
| -03 item 5, the order test stays in either cut | §7 does not say it | A16 |
| -03 item 6, behind piece 3 and the covering fix | §10 | kept. PLAN.yaml's `depends_on` names piece 2 and the covering node, not piece 3: the custodian's matter |

**2.1, the order.** I opened three steps in the bundled reader. The footer list is read by index from 0; row n of the function is entry n; one thread is allowed unless several files were found. All three hold. Steps 4 and 6 to 8 I did not open.

# 2. ADR-015

**Where the letter is strained**

| Place | Today, with two keys | The form says it |
|---|---|---|
| Decision 2, Amendment 1 item 3 | the default or the refusal applies although another key declares a CRS | yes |
| Decision 3 | an assertion is admitted over such a file | yes |
| Decision 6 | the engine's own rule picks the key | yes |
| **Decision 4 and the yes/yes row of the table** | the same assertion is admitted, though a declaring file "is refused, without comparing the two" | **no**: A4 |

**A note is enough.** The ADR never says what "the file declares" means when a file declares twice. The note fixes that meaning, changes no row for the key taken and rewrites no sentence. It would be an amendment if it let the first be taken unsaid, or let another key be taken.

**The human's own words.** By the record, no sentence of Decisions 2, 3 or 6 is marked as the human's wording. The ADR was accepted on their word, and Amendment 1 "as it stands". The one span marked verbatim is in Amendment 1 item 6, on the range check, and is untouched. None is made untrue.

**One caution.** `governance/AUTONOMY.md` keeps "an ADR amendment" as a red line. Earlier ADR notes were ruled by the advisor under the delegation. That holds here only while the text stays a note in the sense above.

**Draft of the note (S-9), the advisor's words**
```text
## Note <date> — a file whose footer holds more than one `geo` key

A GeoParquet file describes its geometry in a footer key named `geo`. A file can hold more than one, and this ADR did not say what "the file declares" means then.

1. For such a file it means what the first `geo` key in the file's order declares: in the table and Decisions 1 to 4, and in Amendment 1.
2. That the first counts is this engine's own declared rule. It is no rule of the format, and no finding that the first key is right or that the keys agree.
3. The rule holds only with its record. Where another key differs in a fact the engine reads, or cannot be used, the open records it, `describe` carries it and the app shows it. A difference in something the engine does not read is not recorded.
4. Decision 6 stands. A first key that cannot be used is refused, and no other key is taken in its place.
5. So an assertion can be admitted, or the format's default applied, although another key declares a CRS; the record then names the CRS among the differences. A refusal under Decision 2 can say that the file declares none although another key does.

For a file with one `geo` key nothing changes. ADR-032 and ADR-034 Decision 3 read "declares" in the same way.
```

| Clause | Ground |
|---|---|
| Opening | the ADR read whole: no sentence on two keys; the run's D1 |
| 1 | `geo_from_kv`, `open_inner`; form 2.1; E1 |
| 2 | Amendment 1 item 4: only a pinned format rule is a format rule |
| 3 | form 2.3, 2.4; E2 to E5, K1, S-T3. True only once built |
| 4 | `open_inner` parses only the first; E6 |
| 5 | `crs::admit`; E4; the PLAN node `a-refusal-says-the-file-declares-no-crs-while-its-second-geo-key-does` |
| Last line | F3's `null`, K2; both ADRs read "declares" of the open's own key |

# 3. The reference system

The ruling that it opens is not reopened. "CRS is a type" (docs/01) is kept: the dataset has one CRS, with its source.

**What the ruling did not weigh**
- When the first key gives no CRS, the user meets a refusal that says the file declares none, and types a CRS there. **At the moment of choosing**, nothing says that another key may hold one. The row comes only afterwards. The S3 grade rests on no row being wrong; a wrongly typed CRS would put every row wrong. That belongs in the node of the untrue refusal.
- After the open the user is told that "CRS" differs, not that another key may give one. That is what matters to them. S-6 and S-1 below say it.

# 4. The size

**The first cut ends the silent choice: yes.** `describe` tells every client, and the row stands in the Source section, which is open by default (`layoutState.ts`), for as long as the file is open. docs/01 principles 4, 5 and 8 ask that a choice be explicit and inspectable, not that it interrupt.

**What the rest adds:** an alert when the section is closed or not looked at, a screen reader announcement, and advice (S-4, S-5).

**Recommended: to the cut.**
- The only known writer of such a file, DuckDB, puts the user's own key first (D1 to D4). In that population the notice would alarm at every open of a rightly opened file, and never remember a Dismiss.
- The case it would help, a stale key in front, has no known writer.
- By §7's figures the cut is about 1,500 lines in place of 1,940 (my estimate).
- What would reopen it: an ordinary writer found that leaves a stale key first.

**The box alone (ruling -03 item 3).** `sanity_check` reads the first key's `bbox`, and it convicts only where the CRS is the format's default. If the first key's box is missing or in degrees and the other's is in metres, the other box is the only sign that the default is wrong. The quiet rule then says it by the row alone. In every other case a differing box changes nothing seen or done. `version` alone changes nothing for a file that opened.

# 5. The module map (docs/02)

- The engine compares, the kernel passes on, the shell words: right.
- `source` is the right home. The member is a fact of the container, as `geoparquet_version` is, not of the CRS or the geometry.
- The quiet rule is a matter of presentation and belongs in the shell.
- No engine message states a consequence of another module.
- The new `pub` accessor `other_geo_keys` has a product caller, `describe_dataset`. In the cut the member has a product reader, the row.

# 6. The wire

- Always present, `null` where there is nothing to tell: fits the reply's other nullable members.
- No text from the file crosses, and the bound of 135 bytes is right by my count (docs/10: nothing bulky on the control plane).
- **The closed list is no trap.** A later name takes a new literal, as every field does under `deny_unknown_fields`. `CrsUnit` is the precedent.
- "Refused at deserialize" holds on the Rust side only; TypeScript checks at build: A9.
- The literal is in no saved project, by reading `kernel/src/project`.
- ADR-016, ADR-032 and ADR-034 need no note. The last line of S-9 points to the latter two.

# 7. The shell

- **The route names no owner and no code** (A10). Both are part of a condition's identity in `conditions.ts`, and `ConditionOwner` is a closed type. `project` fits, as for `reopen-notice`.
- **Nothing more urgent is hidden.** Urgency 1 and 2 always stand above. Within urgency 3 the route raised last stands on top, so save, record and reopen notices come above ours.
- The five places hold by reading `handleAdmitted`, `handleReopened` and `handleRecovered`.
- S-1, S-2, S-4 and S-5 together are long. The strip's height is capped and it scrolls, so Dismiss can fall below the fold. One more reason to take S-5 out.
- **The human's three rules:** kept, as 2.8 says. The daily opener of an ordinary file sees nothing.

# 8. The strings

| | True in every state | Finding |
|---|---|---|
| S-1 | **no** | "which you gave" fails for a project another person made and for a recovered assertion; "gives none" fails for a `crs` that is a text |
| S-2 | **no** | "those two columns" with three keys |
| S-3 | yes | "It" is unclear; "another" can be several |
| S-4 | yes | |
| S-5 | yes, for DuckDB 1.5.5 as run | wrong place: it belongs in the KNOWN-LIMITATIONS item. It also omits that the user's key is the one used |
| S-6 | **no** | with `some_unusable` alone it reads "They differ in: ." |
| S-7 | yes | "box column for areas" is not plain |
| S-8 | **no text yet** | purposes only; draft below |
| S-9 | **no text yet** | purposes only, and purpose 3 says more than is so; draft above |

**Whose words stand beside them.** Item 44 is the human's and stays true and unchanged. Piece 2's item is the advisor's. The human said yes to the words of the Extent row, near the new row; they do not change. No string the human has sat changes.

The window shows text as it is, so a backtick would be seen. The drafts write `geo` without one. **In the fences, all are the advisor's words.**

**S-6, the row**
```text
Label: geo keys in the file
Text: {n}; the app uses the first one.
Where names are listed: At least one other key differs from it in: {names}.
Where some_unusable: At least one other key cannot be used by the app.
Where crs is listed and the CRS source is not `file`: The first key gives no CRS the app can use; another may give one.
```

| Clause | Ground |
|---|---|
| "{n}; the app uses the first one" | `keys`; 2.1, E1 |
| "At least one other key differs from it in" | one list over all other keys (E7); true with two or more |
| "cannot be used by the app" | rows 14 and 16. It does not call the key broken. Row 15 keys are read and are not told this way |
| "gives no CRS the app can use" | `crs::admit`: an assertion or the default comes only then; covers a `crs` that is a text |
| "another may give one" | `differs_in` does not say which state the other has, hence "may" |

**S-7, the names**
```text
version: format version; primary_column: geometry column; encoding: geometry encoding; geometry_types: geometry types; crs: CRS; covering: columns that hold each row's box; bbox: box around the whole file
```
Grounds: the last two by `CoveringBbox` (four column paths) and `GeoMeta`'s `bbox`; the others as in the form.

**S-1 to S-5, only if the whole is built**
```text
S-1: This file has {n} geo keys, which describe its geometry. The app uses the first one in the file: geometry column {column}, CRS {crs}{clause}. At least one other key differs from it in: {names}.
S-1 clause, source file: (empty)
S-1 clause, format-rule: , the format's default, because the first key gives none
S-1 clause, caller_asserted: , which does not come from the file, because the first key gives none the app can use
S-1, added where crs is listed and the source is not file: Another key may give a CRS.
S-2: The keys name different geometry columns; the other differences are between those columns.
S-3: This file has {n} geo keys, which describe its geometry. The app uses the first one in the file. At least one other key cannot be used by the app.
S-4: If the first one is not right, write the file again with one geo key.
S-5: (not in the notice; its facts stand in KNOWN-LIMITATIONS)
```
Grounds: the format's default comes only from an absent `crs` under a pinned version; "does not come from the file" is true whoever asserted it; S-2 holds for any number of keys; S-4: with one key the member is `null`.

**S-8, the item.** The heading's second sentence and the second paragraph replace piece 2's.
```text
Heading, second sentence: A file with more than one `geo` key is read by the first, and the summary names what differs.

A file can also hold more than one `geo` key. The app uses the first one in the file; it does not know which key is right. Where another key differs from the first in something the app reads, or cannot be used, the summary of the open file says so. It does not show what the other key says. Where another key differs only in something the app does not read, such as `edges` or `epoch`, nothing is said. When the first key gives no reference system, the file can be refused with the message that it declares none, although another key declares one. A published bundle carries what the first key says and does not mention the others. DuckDB 1.5.5 wrote such a file when a `COPY` to Parquet with a geometry column was given a `geo` key of the user's own in `KV_METADATA`: the user's key stood first, and DuckDB added its own after it. The app then uses the user's key. With the `COPY` option `GEOPARQUET_VERSION 'NONE'` DuckDB wrote the user's key only, and the engine opened that file.
```

| Clause | Ground |
|---|---|
| "uses the first", "does not know" | E1; §1 |
| "the summary … says so" | 2.3, S-T3 |
| "nothing is said" | row 13, E3 |
| "can be refused" | `crs::admit`; "can", since an assertion may be given |
| "does not mention the others" | §8 item 5; by reading, no test |
| DuckDB | D1 to D5, small files, engine only |

If the notice is built, "the summary" becomes "the summary and a notice", with one more sentence for the quiet rule.

# 9. The constitution

| Document | Finding |
|---|---|
| docs/01 principles 4, 5, 8 | served. Principle 8 also asks for a log; nothing logs this choice: A20 |
| docs/02, docs/10 | hold as cited |
| ADR-006 | holds: an open is no classed operation |
| ADR-016 | holds: identity is established from what the open takes |
| ADR-019 | **Proposed**: it binds nothing. Untouched |
| ADR-020 | Accepted; untouched |
| ADR-032, ADR-034 Decision 3 | hold, read of the first key |
| docs/08 | no claim about speed, none owed |

The five cites the drafter did not open hold as far as the form uses them.

# 10. What stays silent

| Case | Misled without a word | In the item |
|---|---|---|
| A difference in `edges`, `epoch`, `orientation` | no more than with one key (item 44) | yes |
| The recipient of a bundle made from a file with a stale first key | **yes** | yes |
| A user who types a CRS after the refusal while another key gives one | **yes**, until the row stands | yes |
| A client that reads only the stream: envelope and batches carry no mark | **yes**, if it never calls `describe`; the shell always does | no; L11, A20 |
| `crs` as a text or a list against `crs: null`, or a malformed `bbox` against none | no. The engine reads both alike, but the form does not say so: A7, A8 | no |
| Which of three keys differs in what | no; L5 says it | no |
| A file name with `*` or `?` outside Windows | cannot say; L10 | no |

# 11. The tests

- **K1 is too narrow.** It differs only in `crs`, so a kernel mapping that swaps two names would stay green. One file that differs in all seven facts pins the whole mapping: A15.
- **F5 does not name the key without a value,** though E5 is H2's only discriminator: A14. If H2 were false, today's open would already fail there.
- **The seam rule is met:** the reply from a real file, one shared fixture, the real component. No imagined shape and no member without a product reader. In the cut, K1 with S-T3 and S-T10 carry it.
- **No app run is owed** beyond the one walkthrough row. The bundle's silence is by reading.
- **Order:** piece 3 first, by ruling -03 item 6. The covering fix first, by -51 item 5. A15's fixture gains piece 3's member when main is taken in.

# 12. Posture

**Changed:** `describe`'s `source` gains one member; the SKP literal; the window gains a row, and a notice with a Dismiss entry in the console if the whole is built.

**Not changed:** every request, command and code; the stream, envelope and batches; tickets and origin; the project file; the bundle and publish request; the audit log; `capabilities/`.

- (a) docs/09: **changes nothing.** A count and closed names; no text from the file.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.**
- (c) What the page may call, commands or `capabilities/`: **changes nothing.**

**A reply member against the request member of ADV-2026-12-22-13.** That member was new input: with it the page asked for a new kind of read, over rows it chose, and the engine did new work. That touched what the page may call, which is the human's. A reply member adds no input, no read and no capability. It states a fact about a file already open, on a command the page already has. That proposal also covered facts returned at the end of the read, but as part of the new read. `candidate_columns` and `set_aside_column` are earlier reply members of `describe`.

# The pairs

**A1** — header, Authority. NOT BLOCKING
OLD
```text
- **Authority:** PLAN node `two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so`; ADV-2026-12-22-51 items 1, 5 and 6; S2.
```
NEW
```text
- **Authority:** PLAN node `two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so`; ADV-2026-12-22-51 items 1, 5 and 6; ADV-2026-12-23-03; S2.
```

**A2** — §1, C3. BLOCKING
OLD
```text
- C3. What the app shows, draws and publishes of such a file is what it was before.
```
NEW
```text
- C3. But for what 2.5 adds to the window and 2.4 to the reply, what the app shows, draws and publishes of such a file is what it was before.
```

**A3** — §1, the falsifier. BLOCKING
OLD
```text
**Falsifier:** a file in which a later `geo` key is taken; or one where the keys differ in a fact of 2.3 and `describe` carries `null`; or one with a single `geo` key for which the app says anything.
```
NEW
```text
**Falsifier:** a file in which a later `geo` key is taken; or one that opens, whose keys differ in a way for which 2.3 names an entry or `some_unusable`, and `describe` carries `null`; or one with a single `geo` key for which the app says anything.
```

**A4** — §2.2, Decision 3. NOT BLOCKING
OLD
```text
- **Decision 3** allows an assertion "only for a file that declares none". With no CRS in the first key and one in the second, an assertion is admitted over a file that declares one.
```
NEW
```text
- **Decision 3** allows an assertion "only for a file that declares none". With no CRS in the first key and one in the second, an assertion is admitted over a file that declares one.
- **Decision 4, and the yes/yes row of the table,** refuse an assertion over a file that declares a CRS. In that same file it is admitted.
```

**A5** — §2.2, after the list. NOT BLOCKING
OLD
```text
All three are so today. This piece does not create them.
```
NEW
```text
All of this is so today. This piece does not create it.
```

**A6** — §2.2, purpose 3. NOT BLOCKING
OLD
```text
3. It is allowed only because the difference is recorded at the open and shown to the user.
```
NEW
```text
3. It is allowed only because a difference in a fact the engine reads, or a key it cannot use, is recorded at the open and shown to the user. A difference in what the engine does not read is not recorded (L1).
```

**A7** — §2.3, row 11; takes the box into the notice in one case. Only if the whole is built. NOT BLOCKING
OLD
```text
| 11 | `bbox` | opens | R | `bbox` |
```
NEW
```text
| 11 | `bbox` | opens | R; also N where the CRS is the format's default | `bbox` |
```

**A8** — §2.3, row 13. NOT BLOCKING
OLD
```text
| 13 | only a member the engine does not read: `edges`, `epoch`, `orientation`, z values, another column's entry, another covering kind | opens | nothing | `null` |
```
NEW
```text
| 13 | only a member the engine does not read: `edges`, `epoch`, `orientation`, z values, another column's entry, another covering kind. Or a form the engine reads alike: a `crs` that is neither object nor null against `crs: null`; a malformed `bbox` against none | opens | nothing | `null` |
```

**A9** — §2.4, the closed type. NOT BLOCKING
OLD
```text
- The name is a closed type on both sides. An unknown one is refused at deserialize.
```
NEW
```text
- The name is a closed type on both sides. In Rust an unknown one is refused at deserialize; in TypeScript the type is checked at build only. A later name takes a new literal, as any field does.
```

**A10** — §2.5, the route. Only if the whole is built. NOT BLOCKING
OLD
```text
**The notice** is a condition of a new route, `open-notice`: target the resource, urgency 3, ends by Dismiss and at the next open. `handleAdmitted` raises it right after the store's `opened` event, for the new handle. It has the classes `canvas-refusal open-notice`.
```
NEW
```text
**The notice** is a condition of a new route, `open-notice`: owner `project`, as `reopen-notice` has; code `open.geo_keys`; no ordinal; target the resource, urgency 3, ends by Dismiss and at the next open. `handleAdmitted` raises it right after the store's `opened` event, for the new handle. It has the classes `canvas-refusal open-notice`.
```

**A11** — §2.5, the quiet rule; with A7, A12, A13. Only if the whole is built. NOT BLOCKING
OLD
```text
**The quiet rule.** Where only `version`, only `bbox`, or only these two differ, and no other key is unusable, there is the row and no notice. The engine reads `version` for the format's rules and `bbox` for a check at the open. Neither draws anything.
```
NEW
```text
**The quiet rule.** Where only `version`, only `bbox`, or only these two differ, and no other key is unusable, there is the row and no notice. The engine reads `version` for the format's rules and `bbox` for a check at the open. Neither draws anything. One exception: where `bbox` differs and `crs.source` is `format-rule`, the notice stands too, because the check at the open that can contradict the default used the first key's box.
```

**A12** — §4, S-T9. Only if the whole is built. NOT BLOCKING
OLD
```text
| S-T9 | only `version` and `bbox` differ, same file | the row, no notice | M23: the quiet rule removed |
```
NEW
```text
| S-T9 | only `version` and `bbox` differ, same file | with a CRS from the file: the row, no notice; with the format's default: both | M23: the quiet rule removed |
```

**A13** — §10, the item, quiet rule. Only if the whole is built. NOT BLOCKING
OLD
```text
   - for `version` and `bbox` alone there is only the row;
```
NEW
```text
   - for `version` and `bbox` alone there is only the row, unless `bbox` differs and the CRS is the format's default;
```

**A14** — §3, F5. NOT BLOCKING
OLD
```text
| F5 | row 14's kinds that a text can hold, and row 16 | `some_unusable` |
```
NEW
```text
| F5 | row 14's kinds that a text can hold, a second key with no value (H2), and row 16 | `some_unusable` |
```

**A15** — §4, K1. NOT BLOCKING
OLD
```text
| K1 | `describe_of_two_keys_carries_the_fixtures_member_and_no_text_of_the_second` | on a file that differs in `crs`, the member as JSON equals the one in the shared fixture; the second key's CRS code is nowhere in the reply | red | M12: `None` in `describe_dataset` |
```
NEW
```text
| K1 | `describe_of_two_keys_carries_the_fixtures_member_and_no_text_of_the_second` | on a file that differs in all seven facts, the member as JSON equals the one in the shared fixture, all seven names in their order; the second key's CRS code is nowhere in the reply | red | M12: `None` in `describe_dataset` |
```

**A16** — §7, the cut. NOT BLOCKING
OLD
```text
**One gate can read it in three commits:** engine with its tests; wire, literal, kernel and the summary row; notice and documents. If a gate says it cannot, the cut is after the second commit. The row then already gives the member a reader, and the notice is a second form.
```
NEW
```text
**One gate can read it in three commits:** engine with its tests; wire, literal, kernel and the summary row; notice and documents. If a gate says it cannot, or the advisor rules it, the cut is after the second commit. The row then already gives the member a reader, and the notice is a second form.

**With the cut these fall:** the notice, the quiet rule and the five places in 2.5; **N** in 2.3; S-1 to S-5; S-T1, S-T2, S-T4 to S-T9 with M15, M16 and M18 to M23; H3; L6; `conditions.ts`, `ConditionView.tsx`, `App.tsx` and their tests. S-T3 then also asserts the row's words: names, an unusable key alone and with names, and the sentence on the CRS. **These stay:** E1, the note to ADR-015, `SKP-V0.md`, the item in KNOWN-LIMITATIONS and the walkthrough row.
```

**A17** — §10, L1. NOT BLOCKING
OLD
```text
- L1. Nothing is said of a difference the engine does not read, such as `edges` or `epoch`.
```
NEW
```text
- L1. Nothing is said of a difference the engine does not read, such as `edges` or `epoch`, or of two forms it reads alike (row 13).
```

**A18** — §10, L3. NOT BLOCKING
OLD
```text
- L3. A file whose first key cannot be used is refused in today's words, which do not mention a sound second. Where the first gives no usable CRS and none is asserted, today's refusal says that the file declares none, although the second key may.
```
NEW
```text
- L3. A file whose first key cannot be used is refused in today's words, which do not mention a sound second. Where the first gives no usable CRS and none is asserted, today's refusal says that the file declares none, although the second key may. The user is asked for a CRS at that point without knowing it. Its node is `a-refusal-says-the-file-declares-no-crs-while-its-second-geo-key-does`.
```

**A19** — §2.6, how the strings are joined. Only if the whole is built. NOT BLOCKING
OLD
```text
The notice is S-1, then S-2 where `primary_column` and another name are listed, then S-4 and S-5. With `some_unusable` and names, S-3's last sentence follows S-1. With `some_unusable` alone, S-3 takes S-1's place.
```
NEW
```text
The notice is S-1, then S-2 where `primary_column` and another name are listed, then S-4. With `some_unusable` and names, S-3's last sentence follows S-1. With `some_unusable` alone, S-3 takes S-1's place. S-5 is not in the notice; its facts stand in KNOWN-LIMITATIONS.
```

**A20** — §10, L10 and a new limit. NOT BLOCKING
OLD
```text
- L10. A file name with `*` or `?`, possible outside Windows, was not looked at.
```
NEW
```text
- L10. A file name with `*` or `?`, possible outside Windows, was not looked at.
- L11. The batches and their envelope carry no mark of the difference, and nothing is written to a log. A client that reads the stream without `describe` is not told.
```

I found no two pairs that name one line. If the cut is ruled, A7, A10 to A13 and A19 are not applied, and the custodian removes what A16 lists. That is a deletion and needs no second full gate.

# For the advisor

1. Whole or to the cut. I recommend the cut.
2. The note S-9, and that it stays a note.
3. S-6 to S-8, and S-1 to S-4 only if the whole is built.
4. The box exception (A7, A11 to A13), only if the whole is built.
5. The node of the untrue refusal should say that the refusal is the moment at which the user types a CRS.
6. PLAN.yaml does not carry the order behind piece 3.

# For the human

Nothing. All three posture lines read "changes nothing", and no sentence of theirs is made untrue.

# Files read

- The form, whole.
- **state/directives:** ADV-2026-12-23-02 and -03; ADV-2026-12-22-29 and -51; ADV-2026-12-17-39; the human's messages on ADV-2026-12-22-13, of 2026-12-17 on design, and of 2026-09-23 on entry 119. By search: the sitting-day message of 2026-09-20.
- **state/consults and state/drafts:** the draft of ADV-2026-12-22-13; lead-data's paper on two keys; the DuckDB run report; the narrow read of names piece 2; its joined list, in part (sections 1 to 3 in part, 5 in part, 6 to 10); lead-data's draft, in part; by search, the brief on admission and session lifecycle.
- **governance:** piece 2's form, whole; by search PLAN.yaml, AUTONOMY.md, DECISIONS-PENDING.md. KNOWN-LIMITATIONS.md by search.
- **docs:** 01, 02, 04, 09, 10; ADR-006, 015 and 032 whole; ADR-016, 019, 020 and 034 by headings and decisions.
- **Code, whole:** `geoparquet.rs`, `crs.rs`, `conditions.ts`, `ConditionView.tsx`, `describeSummaryText.ts`, `DescribeSummary.tsx`. **In part:** `dataset.rs`, `pool.rs`, `skp.rs`, `commands.rs`, `SKP-V0.md`, `App.tsx`, `shownText.ts`, `types.ts`, `styles.css`, `surfaceRegistry.ts`, `layoutState.ts`, `kernel/src/project`, both Cargo.lock files.
- **Bundled DuckDB 1.5.5, by search:** `parquet_metadata.cpp`, `parquet_types.cpp`.

# Not read

- Steps 4 and 6 to 8 of 2.1 in the bundled source, and duckdb-rs.
- The custodian's `reuse.txt`, so §0's account of it is unchecked.
- The publish code line by line. The bundle's silence rests on the form, on §8 item 5 and on `describe` not feeding it.
- The reviewer's report on this form, which I did not look for.

# Departures from the brief

- I did not recompute the form's size or sha256.
- S-T3's wider assertion for the cut stands inside A16, not in a pair of its own.

No call was refused.

---

*Custodian's filing note (2026-12-23): the architect's form gate of the piece on two geo keys that differ, as it arrived (30526 bytes, sha256 b71afb91884743c8ad64fdab790cdce2a2f215b9835b768729de157964eb968a). It read only and ran nothing. A script found each of its twenty pairs once in the fixed text of the form.*
