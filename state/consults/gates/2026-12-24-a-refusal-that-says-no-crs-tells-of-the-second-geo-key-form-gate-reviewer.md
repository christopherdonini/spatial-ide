VERDICT: PASS WITH NOTES — a refusal that says no CRS tells of the second geo key, form gate, reviewer: blocking 3; corrections 13; facts right 8 of 9; table lines right 16 of 17; the sentence can be untrue in front of a user no; missing where the harm is yes; the human's text unchanged yes; wrong versions the tests would let through 2; mutations right 10 of 11; existing tests turned red and not named 0; clauses true 10 of 11; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-2.md (sha256 722e25bb65f86786e29506a28509c1513d6dacd013323784e810253b8deca47a) against 960f3f02c

The file under review is a scratch draft on no branch. The code is the detached worktree at 960f3f02c9e654650c16637d4494c17e155b11d1; the rulings are from main at 5acacf63acb0660ced5e14ba56579d8d57054cd2.
Every test, mutation, run or app outcome below is a PREDICTION. I read, and ran two small scripts of my own over text.

# What blocks

No redesign is needed. The way (a sentence in `detail`, at three exits) is sound. The pairs close all three.

**B1. Correctness: claim C1 and the falsifier promise more than the change does (R1, R3, R12).**
- `GeoMeta::parse` reads the `crs` only of the column that a key's own `primary_column` names.
- Take a second key that names `geom_far` without a `crs`, and gives a CRS for `geometry`, the first key's column, in its `columns`. It is usable and does declare a CRS, yet `declared_crs` is empty and nothing is added.
- By the form's own falsifier the piece would then have failed. The same holds for K6. No limit names the case.

**B2. Correctness: section 2.7 says the addition is seen at "each new try from the CRS form" (R6, R12).**
- It never is. `CrsAssertionForm` submits only with an assertion.
- With an assertion, `open_inner` skips the return on `undeclared_detail`, `crs::admit` cannot reach its arm without an assertion, and `sanity_check` returns early for `Asserted`. So neither refusal can be met.
- Ordinary use reaches this. If a pasted definition is refused for its axis order, `runAdmitPath` keeps the form but replaces the block, and the sentence is gone at the user's second attempt.

**B3. Evidence: "Every other error [...] passes through unchanged" has no test (R8, R10).**
- `crs::admit` also returns `AxisOrderUnestablished`, which has a `detail` too.
- A version that appends to any error with a `detail` passes E1 to E9, K1 and S1.
- One more case in E9 and one mutation close it.

# Topic 1. Facts and table lines

**Section 0**

| Fact | Result | By |
|---|---|---|
| DuckDB wrote two keys, the user's first | true | the tester's report, cases D1 to D4 |
| its own key held no `crs`; four files refused with `FormatDefaultContradicted` | true (one of the four, D0, has one key) | the same, D0, D2, D3, D4 |
| no run has shown a second key with a `crs` behind a first without | true | the same, its list of what the run does not show |
| `CrsUndeclared` is the human's wording | true, byte for byte by script | `EngineError`'s `Display`, directive of 2026-10-10 item 5 |
| `FormatDefaultContradicted` is the engine's text, no wording by the human found | true. The human recorded this message whole at walkthrough row P6 on 2026-12-16, a sighting and not a wording | directive of 2026-12-16; ADV-2026-12-16-55 item 3 |
| how often, and in the app: not known | true by the record | item 108 |
| H1 | true | `other_geo_keys_of` runs before all three exits |
| H2 | true by reading | `sanity_check` reads the first key's `bbox` first, level `metadata` |
| the reuse lookup found nothing | cannot say | not opened |

**The rule table (17 lines)**

| Line | Today | Exit, and what is said after |
|---|---|---|
| R1 | refused | `sanity_check`, through `convict_or_record`. What is judged is the `bbox` member, else covering statistics, else a sample; not every coordinate |
| R2 | refused | the return on `undeclared_detail` |
| R3, R4 | refused | `crs::admit`, the arm with neither side |
| K1, K2 | true | `declared_crs` present; S-1 S-2 |
| K3, K4 | true | `some_unusable`; S-1 S-3 |
| K5, K6 | true | nothing added |
| N1 | opens | true; the row tells where the record stands |
| N2 | **incomplete** | with north or latitude first and another version it is refused, `AxisOrderUnsupported` (R4) |
| N3, N4 | refused | `GeoMeta::parse` of the first key; no CRS form opens for either code |
| three keys (3) | true | `OtherGeoKeys::of` folds over all |

The sum 31, the 14 and the 5 are right.

# Topic 2. Untrue, or missing where the harm is

| File | Message as then shown | Every clause true? |
|---|---|---|
| R3; one key unusable, one gives a CRS | the human's text; in the brackets today's `detail`, S-1 with 3, S-2, S-3 | yes |
| R3; second names another column and gives its CRS (K2) | first fence of 2.5 | yes. That the CRS is for another column shows only in "for the geometry column it names" |
| R3; second key's CRS a text | today's message | the opening words untrue (L1); nothing says so |
| R3; second key equal to the first | today's message | yes; equal bytes are skipped |
| first key gives a CRS the engine cannot identify | none: it opens on the definition | N2 |
| first key without its geometry column | `engine.geo_metadata`, today's words | yes |
| R1 | third fence of 2.5 | yes |
| R1; the other key gives OGC:CRS84 itself | third fence of 2.5 | true, but a poor lead: the message has just contradicted that CRS |
| second key names another column without a CRS, and gives one for the first key's column | today's message | the opening words untrue, nothing said, **named nowhere in the form** |
| second key has no value, or is `{}` | second fence of 2.5 | yes, if "may" is read as "the app does not know". Read as a possibility, such a key can give none |

- **Untrue in front of a user: no.** S-1 and S-2 hold in every file I could build.
- **Missing where the harm is: yes**, in three places: K6 (L1, ruled), the unnamed case of B1, and the second attempt of B2.

# Topic 3. The human's text

- `Display` of `CrsUndeclared` equals the fence of 2026-10-10 byte for byte (script). The piece edits neither it nor the byte test. That test calls `crs::admit` direct, so it never sees the addition.
- The addition stands inside the brackets everywhere, because it is in `detail` before `Display` runs. `error_of` copies `Display` into `message` and `detail` into the field.
- **Places the form does not name:** the shell's session log (`logSessionEvent`, for an open, a reopen and a Recover) (R7). The permission audit holds a variant name, never a message.
- `publish-bundle` prints the whole `Display`. `slice-host` returns the error from `main`, so I expect its debug form: the `detail` without the human's text. Both agree with L4's caution.
- It is read twice, in the message and in the `detail` field. `detail` is read twice today as well.

# Topic 4. The change as code

- `kv` and `other_geo_keys` are in scope at all three exits; the record is moved only into the returned `Dataset`.
- The record is never `None` where something is owed: a first key without a CRS and another with one differ in `crs`; an unusable key sets the flag.
- Only `Err` values are touched, so no file changes sides.
- The second parse runs on text that `GeoMeta::parse` has already judged once at the same open, so I see no new failure or panic.
- The addition is at most 172 units plus the digits of the count. The message as a whole has no bound at a direct open, today as after.
- The doc comment of `OtherGeoKeys` says "Its one product caller is `kernel::skp::describe_dataset`"; that becomes untrue (R5).
- "a second time only where the open is refused" is true of the design but shown by no test; the build gates read it.

# Topic 5. Tests and mutations

- E1 to E9, K1 and S1 can all be written as described and reach their assertions. Their states on the base are right: E5, E9 and S1 green, the rest red by assertion.
- The second assertion of E8 is reached only on the piece.
- S1's input is a copy; K1 is the proof from the real shape, as ruled in ADV-2026-12-23-19 item 10.

| Mutation | Right |
|---|---|
| M1 to M8, M10, M11 | yes, and only the named ones |
| M9 | **no** as a suite run: `App.command.test.tsx`, `App.selection.test.tsx`, `PublishPanel.test.ts` and `TableTab.test.tsx` also read the message of `RefusalBlock`. By section 7 that unpredicted red would stop the piece (R9) |

**Wrong versions that pass every test (2)**
1. The addition on every error with a `detail` (B3; closed by R8 and R10).
2. The other keys read a second time at every open and not only at a refusal. Behaviour is the same, so no test is owed; it is a line for the build gates.

# Topic 6. Existing tests, comments, documents

- **Tests that turn red:** none. No test, fixture or e2e constant found holds one of the two messages for a file with two `geo` keys. The constants in `regression.mjs` and `admission-remediation.mjs`, and walkthrough rows B2 and P6, are for files with one key.
- **Becomes untrue:** the doc comment of topic 4; the sentence of item 108 that S-4 replaces.
- **Stays true:** the note of 2026-12-23 in ADR-015; item 2; SKP-V0's paragraph on `source.other_geo_keys`; the CRS lines of `engine/README.md`.

# Topic 7. Sizes, stops, block on sight, invalidators

| | Form, expected and ceiling | My count, added plus removed |
|---|---|---|
| Product | 60, 80 | about 79: reader 8, `of` 5, new function 10, helper with doc 38, three exits 10, doc comments 8 |
| Tests | 330, 430 | about 385: engine 280, kernel 75, shell 30, then the case of R8 |
| Documents | 8, 15 | about 5 |

The product ceiling would stop a sound build by one line of formatting (R13). The eight files are right. Block on sight is complete. Each invalidator can be reached; a fourth place that builds one of the errors is the likely one, from a neighbour piece.

# Topic 8. The clause tables

**S-1 to S-3, alike for R1 to R4.** In K5, K6 and N1 to N4 nothing is said.

| Clause | K1 | K2 | K3 | K4 | Gives + none | Unusable + none | Gives + unusable | Symbol |
|---|---|---|---|---|---|---|---|---|
| the file has {n} `geo` keys | true | true | true | true | true | true | true | `OtherGeoKeys` `keys` |
| only the first counts | true | true | true | true | true | true | true | `geo_from_kv` |
| another gives a CRS | true | true | – | – | true | – | true | `declared_crs` |
| for the geometry column it names | true | true | – | – | true | – | true | `GeoMeta::parse` |
| another cannot be used | – | – | true | true | – | true | true | `some_unusable` |
| and may give a CRS | – | – | true, it does | true as "not known"; cannot be said for a key without a value or `{}` | – | as K4 | as K4 | `some_unusable` keeps no reason |

**The whole string, with S-1 and S-2** (R3 with K1; equals the form's fence, by script):
```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first counts; at least one other gives a CRS for the geometry column it names). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```
**With S-1 and S-3** (R3 with K3 or K4; equals the form's fence, by script):
```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first counts; at least one other cannot be used and may give a CRS). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```
The opening words, that the file declares no CRS, stay untrue of the file in K1, K2 and K3. The addition stands beside them and contradicts them inside one message. The human should be told so.

**S-4 against item 108.** Its anchor sentence stands there exactly once.

| Clause | K1, K2 | K3, K4 | K5 | K6 | Three keys | CRS for a column the key does not name |
|---|---|---|---|---|---|---|
| can be refused as declaring none | true | true | true | true | true | true |
| another gives one: the message says so in brackets | true | – | – | the last clause | true | **untrue** |
| or cannot be used: the message says so | – | true | – | – | true | – |
| does not say which | true | true | true | true | true | true |
| silent where given as a text | – | – | – | true | true of that key | true, but not the whole of it |

For N1 to N4: true, since the first sentence says "can".

**Words that would be true** (proposals; none is the human's wording)
- **S-4, needed:** "When the first key gives no reference system the app can use, the file can be refused with the message that it declares none. Where another key gives one for the geometry column it names, or cannot be used, the message says so in brackets. It does not say which reference system the other key gives, and it says nothing where that key gives it as a text or for another geometry column."
  - Clauses: the first as before; the second is `declared_crs` or `some_unusable`; the third holds since no text of a key is carried; the fourth is K6 and L6.
- **S-3, optional:** "; at least one other cannot be used, and it is not known whether it gives a CRS". True in every case, also for an empty key: `some_unusable` keeps no reason.
- **S-1, optional and plainer:** "; the file has {n} `geo` keys and only the first is used". It is near the row's "the app uses the first one."

**Does the user know what to do next?** Partly. The message ends by asking for a CRS and the form stands below. That another key gives one is a warning, but no place in the app shows which. The user has to look with another tool or ask whoever made the file. That follows from ADV-2026-12-23-19 item 6.

**Words a user who is no programmer would not know:** "`geo` keys" in the addition. "asserted by the caller", "metadata" and "crs key" are in the human's own text already.

# Topic 9. The new open points

1. **Where the fact is read:** apart, at the refusal. The merged record and its tests stay as they are, and only a refused open pays.
2. **The second refusal's string:** yes, add it to the same short draft. It is the refusal the DuckDB files met, it opens the same form, and the human read it whole on 2026-12-16 without the new sentence.
3. **S-1, S-2 and S-3 together:** one line in the draft is enough. It joins two strings the human sees.
4. **L5:** a limit, nothing said. Such a key declares none, and in R1 the format's default is what the coordinates have just contradicted.
5. **The node's `needs_human`:** correct it when the form is filed. It says none, and ADV-2026-12-23-19 item 4 says yes.
6. **The node of L1:** add the sentence. K6 is the same reading of a text, in another key.

# Topic 10. The human's three rules of 2026-12-17

1. **An operation says which records it will use:** not touched. No button and no operation changes.
2. **Scrolling changes no control that is not open:** not touched. No control changes; the text above the form is longer.
3. **Opening a tool does not move the map:** not touched. A refused open admits nothing.

# Topic 11. Posture

- (a) docs/09: changes nothing. The same reader reads the same untrusted footer; only fixed words and a count come out.
- (b) ADR-019 (Proposed) and ADR-020 (Accepted): changes nothing. The refusal comes before any dataset, ticket or stream.
- (c) Commands and `capabilities/`: changes nothing. No command, permission or wire member is added.

# The pairs

BLOCKING: R1, R3, R6, R8, R10, R12. The others are documentation or sizes, to be taken in the same commit.

**R1** — section 1, claim C1. BLOCKING
OLD
```
- C1. Where the open is refused because the first `geo` key gives no usable CRS, and another usable key declares one, the refusal says that another gives one.
```
NEW
```
- C1. Where the open is refused because the first `geo` key gives no usable CRS, and another usable key gives one as an object for the geometry column it names, the refusal says that another gives one.
```

**R2** — section 1, what may not be claimed. NOT BLOCKING
OLD
```
- That silence means that no key names a CRS (L1, L5).
```
NEW
```
- That silence means that no key names a CRS (L1, L5, L6).
```

**R3** — section 1, falsifier. BLOCKING
OLD
```
**Falsifier:** a file refused as in §2.1, with a usable other key that declares a CRS, whose message does not say so; or a changed message for a file with one `geo` key; or any text of another key in a refusal.
```
NEW
```
**Falsifier:** a file refused as in §2.1, with a usable other key that gives a CRS as an object for the geometry column it names, whose message does not say so; or a changed message for a file with one `geo` key; or any text of another key in a refusal.
```

**R4** — section 2.1, line N2. NOT BLOCKING
OLD
```
| N2 | a `crs` object without an id | opens on that definition; the row tells |
```
NEW
```
| N2 | a `crs` object without an id | opens on that definition, and the row tells; where its order is north or latitude first and the version is another, `engine.axis_order_unsupported` |
```

**R5** — section 2.2, after the three items. NOT BLOCKING
OLD
```
So the other keys are parsed a second time only where the open is refused. `crs::admit`, `format_semantics`, `sanity_check`, `convict_or_record` and both `Display` texts are not edited. In `engine/src/error.rs` only the doc comments of the two variants change: they say what `detail` can also hold. No check moves and none is added.
```
NEW
```
So the other keys are parsed a second time only where the open is refused. `crs::admit`, `format_semantics`, `sanity_check`, `convict_or_record` and both `Display` texts are not edited. In `engine/src/error.rs` only the doc comments of the two variants change: they say what `detail` can also hold. The doc comment of `OtherGeoKeys` names one product caller; it now also names the refusal, which reads `keys` and `some_unusable`. No check moves and none is added.
```

**R6** — section 2.7, first row of the table. BLOCKING
OLD
```
| Direct open, and each new try from the CRS form | in the message and in the `detail` field, above the form |
```
NEW
```
| Direct open | in the message and in the `detail` field, above the form |
| A new try from the CRS form | not there: the try carries the user's CRS, so neither refusal is met, and a refusal of that CRS takes the place of this one; L7 |
```

**R7** — section 2.7, the Console's row. NOT BLOCKING
OLD
```
| Console rows | longer text |
```
NEW
```
| Console rows | longer text |
| The shell's session log, for an open, a reopen and a Recover | the code and the message, in one line |
```

**R8** — section 4, test E9. BLOCKING
OLD
```
| E9 | `no_file_changes_sides` | R3 K1 with an assertion opens as caller-asserted; N1 beside a key that gives a CRS opens as OGC:CRS84; N4 is refused with today's message; a first key with a CRS beside one without opens | green |
```
NEW
```
| E9 | `no_file_changes_sides` | R3 K1 with an assertion opens as caller-asserted; R3 K1 with an assertion that has no definition is refused as `AxisOrderUnestablished` with the `detail` the first key alone gets; N1 beside a key that gives a CRS opens as OGC:CRS84; N4 is refused with today's message; a first key with a CRS beside one without opens | green |
```

**R9** — section 4, mutation M9. NOT BLOCKING
OLD
```
| M9 | `RefusalBlock` leaves out the message | S1, and the existing test of that file on a changed source |
```
NEW
```
| M9 | `RefusalBlock` leaves out the message; run on `RefusalBlock.test.tsx` alone, since other shell tests read the message too | S1, and the existing test of that file on a changed source |
```

**R10** — section 4, after mutation M11. BLOCKING
OLD
```
| M11 | `open_inner` reads the first key that gives a CRS, in place of the first | E9, E1 to E4, E7, E8, K1, and tests of the two-keys file |
```
NEW
```
| M11 | `open_inner` reads the first key that gives a CRS, in place of the first | E9, E1 to E4, E7, E8, K1, and tests of the two-keys file |
| M12 | the addition made for every error that has a `detail` | E9 |
```

**R11** — section 5, limit L3. NOT BLOCKING
OLD
```
- L3. A reopen and a Recover cut the message and each field at 1,024 units, in the shell. The addition alone does not reach that; a very long version text in R2 could.
```
NEW
```
- L3. A reopen and a Recover cut the message and each field at 1,024 units, in the shell. The addition alone does not reach that; a very long version text in R2 or very large `bbox` numbers in R1 could. In the field the addition stands last, so it is the part that is cut.
```

**R12** — section 5, after limit L5. BLOCKING
OLD
```
- L5. Another key of version 1.0.0 or 1.1.0 without a `crs` declares none, so nothing is said, although the format's own rule would read it as OGC:CRS84.
```
NEW
```
- L5. Another key of version 1.0.0 or 1.1.0 without a `crs` declares none, so nothing is said, although the format's own rule would read it as OGC:CRS84.
- L6. Another key can give a CRS for a geometry column that is not the one it names, for example for the first key's column. The engine reads only the column a key names, so such a key counts as K5: nothing is said, and the refusal's words are then untrue of the file.
- L7. Where the user's own CRS is refused in turn, for example for its axis order, that refusal takes the place of this one, and the addition is no longer on the screen. The Console and a new open of the file still show it.
```

**R13** — section 7, two lines of the size table. NOT BLOCKING
OLD
```
| Product | 60 | 80 |
| Tests | 330 | 430 |
```
NEW
```
| Product | 75 | 100 |
| Tests | 390 | 480 |
```

**Output of the pair check, once:**
```
form sha256 722e25bb65f86786e29506a28509c1513d6dacd013323784e810253b8deca47a
R1 to R13, each: places 1 each line once True clash False differs True
pairs 13 of 13 faults 0
```
The middle line stands for thirteen equal lines, one per pair. The script of the strings gave: Display 1 equals the human's fence True; fences 1, 2 and 3 equal the built strings True; item 108 sentence count 1.

# To the advisor

1. **S-4 needs new words.** One clause is untrue where a key gives a CRS for a column it does not name; the proposal is in topic 8. S-1 and S-2 can be fenced as they stand. S-3 can too; the optional words avoid "may" for an empty key.
2. **Is L6 taken as a limit?** To close it, the engine would have to read a second column of another key. I would not order that here.
3. **Is L7 taken as a limit?** At the second attempt the warning is gone. To keep it needs shell code, or a `detail` on another refusal.
4. **The second refusal's whole string:** add it to the human's short draft (open point 2).
5. **For the human's draft:** say that the opening words, the file declares no CRS, stay and are contradicted by the addition in the same message.
6. **For the custodian:** open points 5 and 6.

# Files read

Code and documents at 960f3f02c, in the parts that matter:
- **Engine:** `engine/src/` dataset.rs, geoparquet.rs, crs.rs, error.rs, fixture.rs; `engine/tests/two_geo_keys_that_differ.rs`; `engine/README.md`.
- **Kernel:** `kernel/src/skp.rs`, `kernel/src/bin/publish-bundle.rs`; `kernel/src/main.rs`, `kernel/src/lib.rs`, `kernel/src/publish/error.rs` and the audit's `record.rs` by search; `kernel/tests/two_geo_keys_skp.rs`.
- **Shell, under `frontends/shell/src/`:** RefusalBlock.tsx and its test, AdmissionPanel.tsx, CrsAssertionForm.tsx, admitDataset.ts, formatRefusal.ts, describeSummaryText.ts, shownText.ts, log.ts; openProject.ts, RecoveryOffer.tsx and five other test files in part; `capabilities/default.json`.
- **Documents:** `KNOWN-LIMITATIONS.md` items 2 and 108; `protocol/skp/SKP-V0.md` in part; `docs/09_Security_and_Privacy.md`; ADR-019 by its headings and status; ADR-020 in part; walkthrough rows B2, B3 and P6.

On main:
- ADV-2026-12-23-03, -08, -11 and -19; ADV-2026-12-16-55 in part.
- The human's directives of 2026-10-10, 2026-12-16 and 2026-12-17, the last two in part.
- The DuckDB run report; two PLAN nodes; section 12d of `ADMISSION-PREREGISTRATION.md`; two neighbour forms by search.

# Not read

- The architect's report, as told.
- The build gates of the two-keys piece, and whether pull request 481 has changed since 960f3f02c.
- The code of the neighbour pieces; docs/04 and docs/10; ADR-015 above its note of 2026-12-23.
- The reuse lookup. How `slice-host` prints is by the type of its `main`, not by a run.
- The line figures are my estimates; nothing was formatted or compiled.

# Departures

- My first shell call made the script folder and also listed the inputs.
- I named the review target by hash, since the draft is on no branch.
- Otherwise none. Nothing was changed in any checkout; my three small files are in D:/wt-data/crsrefusal-1224/r.

REPORT PATH: state/consults/gates/2026-12-24-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (25155 bytes, sha256 98c79fb24ab50688fa5ec8a366fde9c2740cc5027e04105f33bf4b58511d1b66). The custodian's script finds each of the thirteen pairs once in the draft; four places are changed by both gates. The draft is not committed as a form.*
