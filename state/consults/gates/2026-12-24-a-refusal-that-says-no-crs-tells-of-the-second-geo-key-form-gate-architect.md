VERDICT: PASS WITH NOTES — a refusal that says no CRS tells of the second geo key, form gate, architect: blocking 3; corrections 10; the ruling's items kept 8 of 8; ADR-015 Decision 6 kept yes; the sentence leads the user no; the human's text unchanged yes; places where the words do not fit 0; kinds of file left out 3; clauses true 8 of 11; for the human 1; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-2.md against 960f3f02c

REPORT PATH: state/consults/gates/2026-12-24-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-form-gate-architect.md

I ran nothing. Everything below comes from reading, and every outcome of a test or mutation is a PREDICTION. "The form" is form-draft-2.md; "the ruling" is ADV-2026-12-23-19.

## What blocks

Three sentences of the form are untrue of the code. The pairs A1, A2 and A3 close them. No redesign and no second form gate follow from this report.

- **A1.** §2.7 says the addition stands at "each new try from the CRS form". It never does. A try carries an assertion, and with one neither refusal is built:
  - the return on `undeclared_detail` needs `assertion.is_none()`;
  - `crs::admit` builds `CrsUndeclared` only with neither a declaration nor an assertion;
  - under an asserted CRS, `sanity_check` has no rule to convict by.
- **A2 and A3.** C1 and the falsifier speak of any usable key that "declares" a CRS. `GeoMeta::parse` reads only the entry of that key's own `primary_column`. A key that gives a CRS for another of its columns, and none for the one it names, is usable, and the refusal is silent about it. C1 would be untrue there, and the falsifier would fire on a file that behaves as designed.

## The topics

### 1. Mandate

All eight items are kept.

| Item | Kept | Where |
|---|---|---|
| 4 the human before the merge, both forms of the string; gates and build do not wait | yes | §8 item 8, §9 |
| 5 the second refusal in scope | yes | R1, E3, K1 |
| 6 the other CRS not named | yes; only half of its reason is given | §2.4, A4 |
| 7 S-1 to S-4 are proposals; S-4 fenced anew | yes | §2.5, §9 |
| 8 L1 has its own node | yes | §2.1, L1 |
| 9 no field by name now | yes | §2.3 way B, §8 item 4 |
| 10 the shell test stays as a guard, green on the base | yes | S1 |
| 11 no walkthrough row | yes | §2.9 |

The form does more than the ruling only where it needs to: K2, three keys, and the limits.

**The human's fence of 2026-10-10** has the slot `{detail}` inside it. The bytes around the slot stay. The byte test passes through `crs::admit` with nothing given, and that function is not edited, so it stays green (PREDICTION). What does change is what the sentence shows. The form says so plainly: the human sees the whole string, in both forms, before the merge.

### 2. Does the piece take a stand it may not?

No.

- **Decision 6** reads "No guessing, no default, no fallback, at any point." No other key is taken, offered or filled in. The addition is made only on the way out of a refusal that already stands. C4, E9 and M11 hold this.
- **Inform or lead:** it informs. S-1 to S-3 are statements without a verb of advice.
- **One risk, in K2.** A user could look up the other key's CRS and assert it, although it belongs to another geometry column. Every row would then stand in the wrong place. "for the geometry column it names" is the only guard, so it must not be dropped. Plainer words are under topic 8.
- **Leaving out which CRS is right.** The reason in §2.4 needs repair (A4). The CRS form does not have one field: it has a list of catalogue entries, a paste area for a definition and an identifier field. The two reasons that hold are item 6's: no text of another key goes on the wire, and a CRS is proposed only with a preview (ADR-015's Consequences, docs/05).

### 3. The constitution

| Text | Finding |
|---|---|
| docs/01 | Kept. Principle 8 is served, since a fact the engine knew and withheld is now told. Principle 5 is met weakly, see below |
| docs/04 | Kept. No bulk data, no JSON on a hot path |
| docs/05 | Kept. Detect is served; propose, preview and apply are not touched |
| docs/09 | Kept. The footer is untrusted input, and none of another key's text goes out |
| docs/10 | Kept. Same codes, same control plane |
| ADR-015 and its note of 2026-12-23 | Kept word for word. Item 5's last sentence, that a refusal can say the file declares none although another key does, stays true because the opening words stay |
| ADR-016 | Not touched. Identity comes after the three exits |
| ADR-034 Decision 3 | Not touched. It is about an encoding against the file's own type |
| ADR-006 | A refused open changes nothing |

**A fact learned only by reading words.** A program must read `detail` to learn it. SKP-V0 §5 wants named fields so that a client need not read `message`. This is acceptable now: the code is the same, the remedy is the same (assert a CRS), and item 9 ruled it. It belongs among the limits as well as in §2.3 (A6).

### 4. Where it is found

- **Order: right.** In `open_inner` the footer list and the first key are read, then `other_geo_keys_of` makes the record, and only then come the encoding check, the assertion's shape, `format_semantics` and the three exits. The list and the record are in scope at all three.
- **The exits: complete.** Product code builds the two errors only at the return on `undeclared_detail`, in `crs::admit` and in `convict_or_record`, which is reached through `sanity_check`.
- **H1: true.**
- **Once or twice.** The record is computed once. The CRS fact is read by a second parse, on a refused open only, over the same bytes with the same pure function. The two cannot contradict each other.
- **Row against sentence.** They can differ in what they say, not in truth. With `crs: null` against no `crs`, the refusal is silent while the row later says that another key "may give one". §2.7 states this, and it is true.

### 5. Every place the refusal reaches

| Place | Finding |
|---|---|
| Direct open | whole, in the message and again in `detail`. Read twice by a screen reader, as today |
| A try from the CRS form | never there (A1) |
| Reopen, Recover | same block, no form, cut at 1,024 units. The addition alone does not reach the cut |
| Console rows | longer text. Uncut on a direct open, bounded on a reopen or Recover |
| `publish-bundle` | the whole message after its own prefix. It has no way to assert a CRS, as today |
| `slice-host` | the error leaves `main` through `?`, so the Debug form is printed: the variant's name and `detail`, without the text around it |
| Any other SKP client | `message` and `fields.detail` |

The added words fit in all of them. L4 can be settled by reading (A5).

### 6. The table of cases

The arithmetic is right: 24, 4 and 3 make 31; 14 are untrue and 5 silent. Three kinds of file are left out:

1. another key that gives a CRS only for a column other than the one it names (A2, A3, A6);
2. a first key without a usable CRS that is refused before the three exits, for example by its encoding (A7);
3. a first key whose `crs` object is not x-first, in a version the engine has not pinned: `engine.axis_order_unsupported` (A7).

Kinds 2 and 3 meet words that do not say the file declares no CRS, so nothing is owed. A note is enough, and the sum stays 31.

One inaccuracy inside K4: a key with an empty or missing value, or `{}`, gives no CRS, so "may give a CRS" cannot be said of it (A8).

### 7. Tests, limits, size, order

- **Claims held:** C1 by E1 to E4, E7, E8. C2 by E6, E7. C3 by the byte test, E1, E6, K1. C4 by E9. S-3 is tested only at the exit of `crs::admit`. That is enough, because one function makes the words and M1 to M3 hold the exits.
- **Mutations:** I traced the lists of M1 to M11 by reading and found no disagreement (PREDICTIONS).
- **Seams:** engine to wire is proved by K1 from the real shape. S1 alone would be a copied text, and the form says so. No new `pub` item lands; the new function is `pub(crate)` with a product caller in `open_inner`.
- **Operation class, performance:** no new operation. The second parse is over footer bytes on a refused open, and no figure is claimed.
- **Limits:** three are missing (A6).
- **Block on sight, invalidators, falsification:** right and checkable.
- **Size:** one sentence and one file of tests. The ceilings are reasonable.
- **Order:** right. The own-spelling form changes two doc comments in dataset.rs, away from the exits. My search of the form of dates shown, step 1, found no mention of dataset.rs. A later exit would merge without conflict and carry no addition, so the exits are counted again after main is taken in (A9).
- **Reach, stated honestly in §0:** in the run of 2026-12-22 DuckDB's own second key held no `crs`. This piece adds nothing for those files.

### 8. The clauses

**S-1 to S-3.** "—" means not said.

| Clause | K1 | K2 | K3 | K4 | Gives + none | Unusable + none | Gives + unusable | By |
|---|---|---|---|---|---|---|---|---|
| the file has {n} keys | true | true | true | true | true | true | true | `OtherGeoKeys::of`, `keys` |
| only the first counts | true of this engine | same | same | same | same | same | same | `geo_from_kv`; ADR-015's note item 2 |
| another gives a CRS | true | true | — | — | true | — | true | `declared_crs` |
| for the column it names | true | true | — | — | true | — | true | `GeoMeta::parse`, `primary_column` |
| another cannot be used | — | — | true | true | — | true | true | `some_unusable` |
| and may give a CRS | — | — | true | cannot be said of an empty value or `{}`; else true as "not known" | — | as K3 or K4 | as K3 or K4 | parse failed, not looked into |

The answers are the same for R1 to R4. In K5, K6 and N1 to N4 nothing is added.

**The whole string, R3 with S-1 and S-2 (K1)**

| Clause | Finding |
|---|---|
| the file declares no CRS | untrue of the file, true of the first key. Known, and disclosed in §1 |
| none was asserted by the caller | true |
| no CRS metadata on the primary geometry column | true of the first key |
| 2 keys, only the first counts | true; this is what reconciles the first clause with the next |
| at least one other gives a CRS for the column it names | true |
| the default is applied only when the key is absent in 1.0.0 or 1.1.0 | true |
| otherwise assert a CRS | true, the only remedy |

**The whole string, R3 with S-1 and S-3 (K3, K4):** the same, except that the opening is untrue in K3 and not known in K4, "cannot be used" is true, and "may give a CRS" is as in the table above.

The second refusal (R1 with K1) is true in its added part. Its opening has the same tension.

**S-4 for item 108**

| Clause | Finding |
|---|---|
| can be refused as declaring none | true in every case |
| another gives one: the message says so | true in K1, K2, three keys. Untrue where the other key gives it only for a column it does not name |
| another cannot be used: the message says so | true |
| does not say which | true |
| says nothing where given as a text | true in K6. Untrue where that key also cannot be used, or where a third key brings the addition |

That makes 8 of 11 clauses true wherever they are said: five of the six in S-1 to S-3, three of the five in S-4.

**Better words, proposals for the advisor**

- S-1: ``; the file has {n} `geo` keys and this engine uses the first one``. "only the first counts" has no owner and reads like a rule of the format, which ADR-015's note denies. This also agrees with the row's "the app uses the first one."
- S-2: `; at least one other gives a CRS, for the geometry column named in that key, which can be another column`. This helps a reader who is no programmer, and guards K2.
- S-3: `; at least one other cannot be used by this engine, so it is not known whether that one gives a CRS`. True in K3 and K4 of the engine's knowledge.
- S-4: "When the first key gives no reference system the app can use, the file can be refused with the message that it declares none. The message then says in brackets if another key gives one for the geometry column that key names, or if another key cannot be used. It does not say which reference system that is. It is silent on a key the app can read that gives its reference system as a text, or only for another column."

**The clause to leave out, if one must go:** "and may give a CRS" in S-3. "cannot be used" is the fact, and the row already stands without the addition ("At least one other key cannot be used by the app."). Do not drop "for the geometry column it names".

If other words are ruled, the fences of §2.5, its clause table and C2 follow them before the form is committed.

### 9. The six new open points

1. **The CRS fact stays out of `OtherGeoKeys`:** agree. The merged tests build that record by struct literal, and one shared parser already keeps the two from differing.
2. **The second refusal:** show it in the same draft, for sight, with no question of its own. The admission form's §12d puts such strings on the human's sight list, and one look covers both.
3. **Three keys:** agree. S-2 and S-3 can both stand, so one line in the draft says so and no third string is needed.
4. **Another key of a pinned version without `crs`:** agree, a limit. A format's default is not a declaration.
5. **The PLAN node says `needs_human` none:** agree with the custodian correcting it, because item 4 needs the human before the merge.
6. **The L1 node:** agree, one sentence added there. This piece leaves those words untrue where they are untrue today.

**To the human, beyond the string:** nothing.

### 10. The human's three rules

1. Which records, and how many, beside the button: not touched. No operation or button is added or changed.
2. Scrolling: not touched. The block grows by text only.
3. The map: not touched. A refused open does not move it.

### 11. Posture

- (a) docs/09: **changes nothing.** The same parser reads the same untrusted footer; only the engine's words and a count go out.
- (b) ADR-019 (Proposed, binds nothing) and ADR-020: **changes nothing.** The refusal comes before any dataset, ticket or stream.
- (c) Commands and capabilities: **changes nothing.** No command is added, and no file under capabilities/ is on §7's list.

## The pairs

**A1** — §2.7, first row. BLOCKING

OLD
```
| Direct open, and each new try from the CRS form | in the message and in the `detail` field, above the form |
```
NEW
```
| Direct open | in the message and in the `detail` field, above the form |
| A try from the CRS form | not there: a try carries an assertion, and with one neither refusal is built. While it runs, the first refusal stays. If it is refused on another ground, that refusal takes the block's place and the addition is gone |
```

**A2** — §1, C1. BLOCKING

OLD
```
- C1. Where the open is refused because the first `geo` key gives no usable CRS, and another usable key declares one, the refusal says that another gives one.
```
NEW
```
- C1. Where the open ends in one of the two refusals of §2.1, and another usable key declares a CRS for the geometry column it names, the refusal says that another gives one.
```

**A3** — §1, the falsifier. BLOCKING

OLD
```
**Falsifier:** a file refused as in §2.1, with a usable other key that declares a CRS, whose message does not say so; or a changed message for a file with one `geo` key; or any text of another key in a refusal.
```
NEW
```
**Falsifier:** a file refused as in §2.1, with a usable other key that declares a CRS for the geometry column it names, whose message does not say so; or a changed message for a file with one `geo` key; or any text of another key in a refusal.
```

**A4** — §2.4. NOT BLOCKING

OLD
```
That another key gives a CRS, not which (ADV-2026-12-23-19 item 6). Beside a form with one field for this value, a name would be an offer without a preview. No button takes the other key.
```
NEW
```
That another key gives a CRS, not which (ADV-2026-12-23-19 item 6). No text of another key goes on the wire, and a CRS is proposed only with a preview (ADR-015, Consequences; docs/05). A name above the CRS form would be a proposal without one. No button takes the other key.
```

**A5** — §5, L4. NOT BLOCKING

OLD
```
- L4. What the two command-line programs print around the error is not settled here.
```
NEW
```
- L4. By reading, not run: `publish-bundle` prints the whole message and has no way to assert a CRS, as today. `slice-host` ends with the error's Debug form, which holds the variant's name and `detail` but not the text around it.
```

**A6** — §5, L5, three limits added behind it. NOT BLOCKING

OLD
```
- L5. Another key of version 1.0.0 or 1.1.0 without a `crs` declares none, so nothing is said, although the format's own rule would read it as OGC:CRS84.
```
NEW
```
- L5. Another key of version 1.0.0 or 1.1.0 without a `crs` declares none, so nothing is said, although the format's own rule would read it as OGC:CRS84.
- L6. Of another key only the geometry column it names is read. Where it gives a CRS for a different column alone, nothing is said.
- L7. "Cannot be used" means that the engine's reader refuses the key's text. A key that passes is not checked against the file: it can name a column the file does not hold, or an encoding the open would refuse.
- L8. The fact has no field of its own. A program learns it only by reading `detail`; the code and the remedy are the same with and without it.
```

**A7** — §2.1, behind row N4. NOT BLOCKING

OLD
```
| N4 | its geometry column missing in `columns` | `engine.geo_metadata` |
```
NEW
```
| N4 | its geometry column missing in `columns` | `engine.geo_metadata` |

Not counted, and nothing changes: a first key without a usable CRS that is refused before the three exits of §2.2, for example by its encoding; and a `crs` object that is not x-first in a version that is not pinned (`engine.axis_order_unsupported`). Neither refusal says that the file declares no CRS.
```

**A8** — §2.5, the clause table, last row. NOT BLOCKING; it falls away if S-3 is ruled in other words.

OLD
```
| and may give a CRS | not said | not said | true; it does | true; not known | not said | true | true |
```
NEW
```
| and may give a CRS | not said | not said | true; it does | not known; an empty value or `{}` gives none | not said | as K3 or K4 | as K3 or K4 |
```

**A9** — §10, the order. NOT BLOCKING

OLD
```
Order: behind the merge of the two-keys piece, and not started on a branch without it. Main is taken in before the build gates. The closing amendment holds references and hashes only.
```
NEW
```
Order: behind the merge of the two-keys piece, and not started on a branch without it. Main is taken in before the build gates. After that the places in `open_inner` that build one of the two errors are counted again, with any new error that says the file declares no CRS: one added on main would merge without a conflict and carry no addition. The closing amendment holds references and hashes only.
```

**A10** — §9, what the human's draft says beside the string. NOT BLOCKING

OLD
```
- **The human, before the merge:** the whole string as it is then shown, once with S-1 and S-2 and once with S-1 and S-3, in one short draft brought by the advisor. The gates and the build do not wait for it.
```
NEW
```
- **The human, before the merge:** the whole string as it is then shown, once with S-1 and S-2 and once with S-1 and S-3, in one short draft brought by the advisor. The draft also says that the opening words stay although another key gives a CRS, that with three keys S-2 and S-3 can both stand, and that the first part in the brackets is longer in R2; and it shows the second refusal. The gates and the build do not wait for it.
```

## To the advisor, in one place

1. The words of S-1 to S-4, with the proposals under topic 8. S-4 needs other words than the draft's in any case, since two of its clauses are not true in every case.
2. What the human's draft says beside the string (A10). The main point is that "the file declares no CRS" and "at least one other gives a CRS" stand in one sentence.
3. Whether the second refusal is shown for sight only (point 2). My answer is yes.
4. For the custodian: `needs_human` on this piece's PLAN node, and one sentence on the L1 node.

No ADR is missing, so I draft none.

## Files read

- The form; points.md.
- ADV-2026-12-23-03, -08, -11, -19; the filed messages of 2026-10-10 and 2026-12-17; one search in ADV-2026-12-24-37.
- docs 01, 04, 05, 09, 10; ADR-015 whole; ADR-034 Decisions 1 to 4 and part of 5; ADR-016, 019, 020 in part; the preregistration template in part; SKP-V0 §5.
- Engine: geoparquet.rs up to its tests; dataset.rs, error.rs, crs.rs, fixture.rs in the parts that matter; two_geo_keys_that_differ.rs.
- Kernel: skp.rs, lib.rs, main.rs, publish-bundle.rs in part; two_geo_keys_skp.rs.
- Shell: CrsAssertionForm, RefusalBlock and its test, shownText; AdmissionPanel, describeSummaryText, RecoveryOffer in part; capabilities/default.json.
- KNOWN-LIMITATIONS items 2 and 108; the PLAN nodes; the admission form's §12d.
- By search only: the forms of the two keys, own spelling and dates shown; the tester report of 2026-12-22.

## What I did not read

ADR-032; the rest of ADR-016, 019, 020 and 034; openProject.ts beyond search hits; the walkthrough; the neighbour forms and the tester report as whole texts. I did not look for the other gate's report.

## Departures

- One search over the shell's source printed too much and the tool saved a copy. I did not open it and asked again in a narrower form.
- Two searches named a path that does not exist (a kernel file and an old place of the admission form). I asked again with the right path for each.
- The pairs A2 and A3 correct one fault in two lines and are counted as two.

No call was refused.

---

*Filed by the custodian as it arrived, (21828 bytes, sha256 c1b4578ca07b93e52518810f4e000948bc35cfc950da37746c0fc40c4e80d761). The custodian's script finds each of the ten pairs once in the draft; four places are changed by both gates. The draft is not committed as a form.*
