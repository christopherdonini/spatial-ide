VERDICT: PASS WITH NOTES — a condition in the file's own spelling, form gate, architect: blocking 0; corrections 8; an admitted condition can change no; other ways to the new text 2, untrue there 0; string clauses untrue 0; item 109's untrue places 3; a decision or note owed one dated note in SKP-V0 (no ADR, no ADR note); form full right; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: form-v1.md, the code at 4061fdb83, documents at main c0d22535.

REPORT PATH: state/consults/gates/2026-12-24-a-condition-in-the-files-own-spelling-form-gate-architect.md

Every outcome below is a PREDICTION. I read; I ran nothing. By AUTONOMY section 22's classes: Correctness, no finding. Evidence, no finding. Documentation, eight findings, A1 to A8, all to be fixed before the form is committed.

## What blocks

Nothing. The design is sound and needs no redesign.

## Topics

**1. The ruling (ADV-2026-12-23-07 item 6).**
- It orders one proposed node, graded S3. It says of the refusal's words that they "are untrue of the file", and of the effect that "no row and no place is wrong by it."
- The form answers that and no more. It takes no wrong-value case; that stays on the S2 node.
- The ruling prescribes no words, no bound and no shape of the enum. All three are the form's proposals and need the advisor's word.
- PLAN.yaml still has this node at `gate: none` and `depends_on: []`. Both change in the commit that files the form.

**2. The constitution.**
- docs/01: principles 4, 5, 7 and 8 and the derived rules are kept. Principle 8 (no black boxes) is served better than today. No perf claim is made, so docs/08 owes nothing.
- docs/02, module map: engine facts stay in `engine/`, and the mapping to the wire stays in `kernel/`. Kept.
- docs/09, "Predicate admission": untouched. "Prompt injection from data": a column's name is untrusted text, and the caller already has it from `describe`. The form says so.
- docs/10: no promise about message text found. Control plane only; no bulk data.
- ADR-006: no operation is added, and a refused condition records no step.
- ADR-021, Decisions 4, 5 and 8: kept (paraphrase: the predicate text is never rewritten; the namespace is `describe`'s schema; codes carry named fields). The 2026-09-29 note stands.
- ADR-023 with its note of 2026-12-23: that no request takes `name_in_file` stays true. The name is compared for a refusal and never accepted.
- ADR-015 and ADR-034 Decision 3: not touched. No CRS and no declared geometry type is involved.
- No ADR is missing and none needs a note. **What is owed is a dated note in `protocol/skp/SKP-V0.md`; see topic 6.**

**3. The design.**
- `FilterError::UnknownColumn` is the right owner. `filter_error_of` in kernel/src/skp.rs passes the engine's `Display` through unedited, so a second function in the kernel would split the text from its fact.
- `by_row_position` on `IdentityAliasAmbiguous` is a true precedent. It shapes the text, and the kernel's arm ignores it by name.
- One source is kept. `Dataset::name_in_file` is the only thing that survives the open; the `NameNode` tree that the private `read_under` in engine/src/dataset.rs reads does not. The form should not reuse that function, and does not.
- The new member has a product caller, `Display`. K1 proves the seam from a real file to the reply, so the cross-module rule is met.
- I found no simpler shape that keeps every claim. A ready-made string in the variant would be shorter, but it would put prose in the enum and hide the bound.

**4. The order of the checks.**
- The look-up stands in the `None` arm of `namespace_admit`. That arm only returns an error, so filling a member there cannot change which condition is admitted.
- Row 1 of section 3 (`ID`, then `id`) does reach F-1. `identity_alias_ambiguity` is `None` there, because no shown name is `id` and nothing was set aside. That also holds when `id_1` is declared as the identity.
- F-1 can never point at the geometry column. `check_geometry_column` refuses the open when the primary column is read under another name, or shares its name in any letter case.

| Way a name reaches the engine | New text? | True there? |
|---|---|---|
| A saved project's condition, reopened or edited, through `viewport_query` | yes | yes, judged against the file as opened |
| `record_step` (its `prepare` admits the condition again) | yes | yes |
| A recorded step replayed | only through the condition sent again to `viewport_query`, counted above | yes |
| A projection | no, `resolve_projection` has its own refusal | not reached |
| Colour by | no, the renderer compiles it | not reached |
| An order | no request that takes a name found | not reached |

- Two neighbours keep words that are untrue of the file in the same way, and the form names neither:
  - the live projection's refusal in engine/src/attributes.rs, `refused: this dataset has no field named`, the human's wording;
  - publish's conversion in the same file, `the file has no such column`.
- A1 puts both under "May not claim".
- Mutations: M1 to M6 each turn their named test red, by reasoning. None covers a look-up placed before the alias check. Both orders refuse, so no admitted condition is at risk; block-on-sight item 2 covers it.

**5. A name that reaches another column.** Giving no word is right for this piece: the condition is well formed and is answered, so a word there would be a notice on a success, which is another design. But section 2.1 says only that item 109 "says it". A reader can take the fault for closed. A2 names the open S2 node and the example.

**6. The wire.**
- SKP-V0 section 5 says that `message` is the engine's `Display` (paraphrase), and that `fields` exist so that a client need not parse it. Section 7.5's table row for `skp.filter_unknown_column` stays true. No literal is owed: no member, code, key or value changes.
- **A dated note is owed.** When the eight projection messages changed with no literal change, SKP-V0 section 9.5 got the note of 2026-12-17, "no literal change". The form leaves this document out of its list and its ceilings (A3, A4, A6).
- No structured field is owed, now or as a named later step. `describe` already gives an agent the pair by machine, `name_in_file` beside the shown name. A new field would cost a literal for a fact already served.
- The committed error fixture for this code uses a name the file does not hold, so it stays.

Words for the note, after section 7.5's table, for the advisor to fence:

```text
> **Dated note (<the build commit's date>; no literal change).** The `message` of `skp.filter_unknown_column` says more in one case: where the file itself holds a column of the name typed and that column is read under another name, the message gives the name it is read under, or, for several such columns, at most three of those names and how many more there are. The code, the field `column` and the message in every other case are unchanged. A client reads the same pairs from `name_in_file` in `describe`'s `schema`, not from the message.
```

Clause check:
- "one case" and "every other case": section 2.1's table.
- "at most three": section 2.2.
- "code, field": `filter_error_of`'s arm.
- last sentence: SKP-V0 section 1, `name_in_file`.

**7. The bound.** The form's arithmetic holds: five names of about 4 KiB. The reply also carries the typed name once more in `column`, as today.
- Console recorder: rings of 128 entries. Its byte bound is for a rendered request, not for this message.
- Session log: applies no length bound. The tile path logs the code and fields, not the message. In tableSource.ts the branch that logs `table-failed` is not reached by an SKP refusal, which returns before it.
- Audit log: I found no path that writes this refusal.
- Session history and project file: a refused step is not written, and a project holds the condition, not the message.
- So no place has a bound this text could pass.

**8. The strings.**

| Clause | Verdict |
|---|---|
| F-1 "the file holds `<typed>`" | true: a byte compare with the footer's name |
| F-1 "but that column is read under the name `<shown>`" | true: paired by position in `names_in_file` |
| F-1 "so a condition that names `<typed>` does not read it" | true: the compare in `namespace_admit` is exact |
| F-2, the same three clauses, plural | true for two or more positions |
| F-3 ", and <m> more" | true: m is the exact rest; the words of ruled S-5 |

- Does a user know what to type? Mostly yes: the name to use stands in the sentence. One gap: a shown name such as `A.B_1` needs double quotes in a condition, and the message does not say so.
- **I recommend the strings as drafted, with no advice.** The column may be of a type that no condition can use (in the seam file, `S` is a struct), so advice to use its shown name would lead straight to a second refusal. The sentence already gives that name, and the standing rule has engine messages state engine facts.
- I would write none of the three otherwise.
- Cannot say: whether a typed U+0000 can reach this arm. `render_visible_escape` covers it if it does.

**9. Item 109.** Three places, not two. The form misses (a).
- (a) The first list, of the places that give both names ("in these places"), is closed: the Feature tab and the Schema row. The new refusal also gives both. Add after that list: `The message that refuses a condition because it uses the file's own name also gives both names, for at most three columns, and says how many more there are.`
- (b) In the list of places that give one name alone, replace "a message that refuses a condition or a field" with: `a message that refuses a condition for any other reason, a message that refuses a field`
- (c) Replace the sentence that begins "A condition that uses the file's own name can therefore be refused" with: `A condition that uses the file's own name for such a column can therefore be refused with the name the column is read under, or can read another column that is shown under that name, and then nothing says so.`

Clause check:
- (a) three names and the rest: section 2.2; "both names": F-1 and F-2.
- (b) every other `FilterError` prints one name; the projection's refusal is untouched.
- (c) first half: F-1 and F-2; second half: the exact find in `namespace_admit`, which gives no word.

**10. Other pieces.**
- Two `geo` keys: shares engine/src/dataset.rs, kernel/src/skp.rs, KNOWN-LIMITATIONS and engine/README.md, and also SKP-V0.md once A3 is taken. It does not meet this enum.
- Covering fix, P-A and P-B: kernel/src/skp.rs, READMEs and KNOWN-LIMITATIONS, and SKP-V0.md with A3. predicate.rs stays forbidden there. By ADV-2026-12-23-40 item 5 the custodian tells the advisor of files shared with P-A's range.
- Several features: shell files and a walkthrough generator, no filter code. It meets this piece only in KNOWN-LIMITATIONS.
- The empty name beside `C2`: that file is refused at the open, so no condition is ever judged. It does not meet these words.

**11. The human's three rules of 2026-12-17.** All three quotes in the form match the filed message word for word. None is touched: no operation or button, no control and no tool changes, and no shell file is edited.

**12. Posture.**
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. The refusal comes before any ticket is minted.
- (c) What the page may call: changes nothing.

**13. Full or five-line.** Full is right: the text of an SKP message changes (21a), a user sees new behaviour, and 10 files with 345 lines are over 21c's 8 files and 150 lines.

## The pairs

**A1** — section 1, "May not claim" (NOT BLOCKING)

OLD
```text
- anything on names inside a struct, on speed, or on a wrong spelling the file does not hold.
```
NEW
```text
- anything on the refusal of a field's name in a projection or in a publish: both still say that no such field or column is there, also where the file holds the name typed;
- anything on names inside a struct, on speed, or on a wrong spelling the file does not hold.
```

**A2** — section 2.1, last paragraph (NOT BLOCKING)

OLD
```text
A name that reaches a column gets no word, also when the file calls another column so. KNOWN-LIMITATIONS item 109 says it.
```
NEW
```text
A name that reaches a column gets no word, also when the file calls another column so. This is the S2 fault, and this piece does not close it: in a file of `name`, `name`, `name_1` a condition on `name_1` is still answered from the second column, and nothing says so. It stays open on the node `wrong-values-file-two-columns-both-named-name`. KNOWN-LIMITATIONS item 109 declares it.
```

**A3** — section 7, the documents row (NOT BLOCKING)

OLD
```text
| Documents: KNOWN-LIMITATIONS.md, engine/README.md | 2 | 15 |
```
NEW
```text
| Documents: KNOWN-LIMITATIONS.md, engine/README.md, protocol/skp/SKP-V0.md | 3 | 25 |
```

**A4** — section 7, the total (NOT BLOCKING)

OLD
```text
| **Total** | **10** | **345** |
```
NEW
```text
| **Total** | **11** | **355** |
```

**A5** — section 10, item 109 (NOT BLOCKING)

OLD
```text
**Untrue after this piece:** KNOWN-LIMITATIONS item 109, in two places. The words are the advisor's; what replaces them, as a purpose:
```
NEW
```text
**Untrue after this piece:** KNOWN-LIMITATIONS item 109, in three places. The words are the advisor's; what replaces them, as a purpose:
- its closed list of the places that give both names, the Feature tab and the Schema row. The message that refuses a condition by the file's own name joins it, with its bound of three columns;
```

**A6** — section 10, what stays true (NOT BLOCKING)

OLD
```text
Items 53 and 85 stay true: a condition still goes by the shown name, and item 85's quoted refusal is of a column the file does not hold. SKP-V0 section 7.5 stays true. engine/README.md's owner's index gains the pin T1.
```
NEW
```text
Items 53 and 85 stay true: a condition still goes by the shown name, and item 85's quoted refusal is of a column the file does not hold. The table of SKP-V0 section 7.5 stays true. The section gains one dated note, with no literal change, that the message of `skp.filter_unknown_column` says more in this one case; the precedent is section 9.5's note of 2026-12-17. The note's words are the advisor's. engine/README.md's owner's index gains the pin T1, in the row on filter admission.
```

**A7** — section 10, Order (NOT BLOCKING)

OLD
```text
**Order.** Behind names piece 3, which gives `name_in_file` and both test files. It takes no literal, so the rule of one literal at a time does not hold it.
```
NEW
```text
**Order.** Behind names piece 3, which gives `name_in_file` and both test files. It takes no literal. It does edit one document under `protocol/`, so the advisor says whether it takes a turn in the order of ADV-2026-12-23-40. Until that is said, it is not at work beside another piece that edits `protocol/`.
```

**A8** — section 10, the table of other pieces (NOT BLOCKING)

OLD
```text
| Two `geo` keys | dataset.rs, kernel/src/skp.rs, KNOWN-LIMITATIONS, engine/README.md | none by content; this one first or beside it, as the smaller |
| Covering fix, P-A and P-B | kernel/src/skp.rs, both READMEs or one, KNOWN-LIMITATIONS; not predicate.rs, which its section 8 item 10 forbids | none by content; this one first |
```
NEW
```text
| Two `geo` keys | dataset.rs, kernel/src/skp.rs, SKP-V0.md, KNOWN-LIMITATIONS, engine/README.md | none by content; the advisor says which goes first |
| Covering fix, P-A and P-B | kernel/src/skp.rs, SKP-V0.md, both READMEs or one, KNOWN-LIMITATIONS; not predicate.rs, which its section 8 item 10 forbids | none by content; this one first |
```

## For the advisor

The drafter's seven open points, with my answers:
1. **The strings, with or without advice:** as drafted, without (topic 8).
2. **Full or five-line form:** full (topic 13).
3. **Bound of three names or twenty:** three. This is one line of a refusal, not a list to read, and the Schema row lists up to 20.
4. **No word where a name reaches another column:** right for this piece, said more plainly by A2.
5. **A misspelling in letter case only (`Id`):** today's words. The file does not hold that name, so they are true, and a hint would be a guess.
6. **The projection's refusal:** leave it out and name it (A1). I propose one new node for it together with publish's `the file has no such column`. The first is the human's wording, so its new words are theirs.
7. **Order:** behind piece 3. My preference is this piece before the two-keys piece, since it is smaller and takes no literal.

Also yours:
- the fence for F-1 to F-3;
- the three replacements in item 109 (topic 9);
- the SKP-V0 note (topic 6);
- whether that note counts as a turn in the protocol (A7).

## Files read

**In the form's folder:** form-v1.md and draft.md, whole.

**In the names piece 3 tree:**
- engine/src/predicate.rs, dataset.rs, attributes.rs, addressability.rs and fixture.rs, in parts;
- engine/tests/name_in_file.rs whole; the other matches of the variant in the engine's tests, in part;
- kernel/src/skp.rs and session_history.rs, in parts; kernel/tests/name_in_file_skp.rs whole;
- protocol/skp/SKP-V0.md, in parts;
- KNOWN-LIMITATIONS item 109; engine/README.md and kernel/README.md, in parts;
- docs/01, docs/09 and ADR-021 whole;
- of the shell, recorder.ts, stepRecorder.ts, tableSource.ts, state.rs and commands.rs, in parts;
- the G-AC10 wire form, its section 3.

**In the main tree:**
- the two nodes in PLAN.yaml; AUTONOMY sections 21a to 21d;
- ADV-2026-12-23-07, ADV-2026-12-22-15, ADV-2026-12-23-40 and the human's message of 2026-12-17, whole;
- ADV-2026-12-24-03, its lines on `C2`;
- the forms of two `geo` keys, P-A, P-B and several features, by search only.

## Not read

- docs/02, 04 and 10 whole: searched, not read through.
- ADR-015: headings and the lines on names only. ADR-034: Decision 3 only. ADR-023's body: I read its note's text in ADV-2026-12-23-07. ADR-019 and ADR-020 were not opened; posture (b) rests on the refusal coming before the mint.
- The form of names piece 3 as a whole: I read its code and tests instead.
- The other pieces' forms as whole texts, and the reviewer's report.

## Departures from this brief

- Several single reads went over about 200 lines: predicate.rs, dataset.rs, ADR-021, name_in_file.rs and draft.md.
- For topic 7 I searched shell files beyond those that draw the refusal.
- One search named a docs/02 file name that does not exist. I found the right one by listing docs/ in the names piece 3 tree.

No call was refused.

---

**Filed by the custodian, whole, as it arrived (18591 bytes, sha256 3abb95e178604c7506c6f992ca6bb04fb3dcc7c4296661df5555d5ca80253be1). Its words for the strings, the limitation item and the dated note are proposals: they are the advisor's to rule.**
