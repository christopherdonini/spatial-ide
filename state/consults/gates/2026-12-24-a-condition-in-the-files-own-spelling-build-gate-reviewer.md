VERDICT: PASS WITH NOTES — a condition in the file's own spelling at 48bd432e2, reviewer: own bounds check FAIL (one line of 30: the tests row, 309 against 300); strings equal the fences yes; section 2 built as ordered yes; conditions admitted or refused otherwise than at BASE 0 (of 207 probe cases, and none by reading); tests red on the base as named yes; mutations 0 of 7 run by me, my hold stopped at the disk floor (7 of 7 as named in the worker's raw logs, which I read); suites exit 0; an empty quoted name does not parse yes; untrue clauses: the strings 0, item 109 1, the note 0, the row 0; sights clear; blocking findings 2, both words only, replacement words given; posture (a) changes nothing (b) changes nothing (c) changes nothing

cut/a-condition-in-the-files-own-spelling @ 48bd432e2352d6e8f971f54ca081f52ad7e10bfd, whole range from 588832631382dbd18440021b4c3a351e96af877d

**What is not done.** The hold for M1 to M7 got its turn, and floor.sh answered `/d UNDER floor` (exit 95). No mutation was applied, the hold was released, the tree was never changed by that run, and I stopped as the brief says. Everything else in the brief is done.
- The mutation script is ready: r-07-mut.sh, 2,750 bytes, sha256 77a1e45b68cad3891c7e7ee08586bb91525a29269d9a2e1192f45929536406e8.
- I tried its seven edits on copies in my folder, and each changes only the lines meant. It still needs one hold above the floor.
- I do not count the worker's logs as my own runs.

## 1. Bounds
`node r-02-bounds.mjs`, run once, exit 1 (script 7,329 bytes, sha256 c48ca638aa1af7cca58d45c9452d8fdd7d1634dfc51dc9675ca9ac199e94e0ab; output r-02-bounds.txt).

| File | + | - | Sum |
|---|---|---|---|
| engine/src/predicate.rs | 44 | 5 | 49 |
| engine/src/dataset.rs | 4 | 2 | 6 |
| kernel/src/skp.rs | 2 | 1 | 3 |
| engine/tests/name_in_file.rs | 244 | 1 | 245 |
| kernel/tests/name_in_file_skp.rs | 57 | 1 | 58 |
| b1_projection_hostile_names.rs, predicate_admission.rs, text_id_set_aside_session_tier.rs | 1 each | 1 each | 6 |
| KNOWN-LIMITATIONS.md | 2 | 2 | 4 |
| engine/README.md | 1 | 1 | 2 |
| MANUAL-WALKTHROUGH.md | 2 | 0 | 2 |

- PASS product 58 of 70; **FAIL tests 309 of 300**; PASS documents 8 of 35; PASS 11 files of 12; PASS 375 lines of 405.
- PASS no file outside section 7; SKP-V0.md absent; protocol/ has no diff.
- PASS no lockfile, workflow, Cargo.toml, shell source or capabilities file; no `ignore` or `skip` added.
- PASS no added `pub` in engine/src; eleven variants, the same list at BASE and HEAD.

**The overrun** is class 8 of the preregistration template (`budget overrun, §7 not edited`). It is owed as an amendment to the form and is not in the range: finding D1.

**verify-quotes on the walkthrough,** run at both commits: exit 1 at HEAD with 20 not found. The BASE run also reports 20 not found; its exit code went to a backgrounded print that I did not open. The two lists of failures are identical (diff exit 0), and none is on a line of this piece. The worker's inference was right.

## 2. Strings
All PASS, same script.
- The ruling's fence is 307 bytes with the sha256 named. F-1, F-2 and F-3 each stand once in predicate.rs, equal to it.
- Today's text stands once at BASE and once at HEAD, equal.
- Item 109's paragraph is 2,994 bytes, sha256 378b970324d8f5bbf003f74b8552fb02ed9532533fa64d56684136a38a6aa2cb.
- The item's comment gains its one sentence. Only those two lines of KNOWN-LIMITATIONS.md differ.

## 3. Product lines against section 2

| Ordered | Built |
|---|---|
| `UnknownColumn` gains `read_under: Vec<String>`, shown names in file order | yes |
| filled in the `None` arm of `namespace_admit` from `name_in_file` at each position | yes; nothing before that arm changed |
| `type_of_value` gives an empty list | yes |
| `Display`: empty gives today's text, one F-1, more F-2, at most three and then F-3, names through `render_visible_escape` | yes |
| the bound is a private constant beside `MAX_PREDICATE_BYTES` | yes, `MAX_READ_UNDER_SHOWN` |
| `filter_error_of` ignores the member by `..` | yes; code and field unchanged |
| two doc comments in dataset.rs | yes, both true: a search finds exactly two product callers, kernel/src/skp.rs and predicate.rs |

- Nothing is there that the form does not order.
- **Seam:** the producer is `name_in_file` and the consumer is `Display`, through `filter_error_of` to the reply. K1 runs from a real file through `SkpHost`. No new `pub` item lacks a product caller.

## 4. Order, and attempts to break it
At HEAD the loop runs: ambiguous `id`, geometry column, shown names, and only then the file's own names. The lookup sits in an arm that already returned an error at BASE.

**Probe** (r-05-gate_probe.rs, 14,699 bytes, sha256 a201546149d01fbb101c144efb0a3d4c20ec8fe6cd2f3993366b681c209f8ce6). Its expected texts come from the written and the shown names alone. I ran it with BASE's product files and at HEAD.

| | BASE | HEAD |
|---|---|---|
| exit | 0 | 0 |
| checked against the expected outcome | 175, bad 0 | 175, bad 0 |
| outcome kind, 207 cases compared | — | identical, diff exit 0 |

- **(a) holds:** no outcome kind changed, only messages.
- **(b) holds:** every F-1 and F-2 named exactly the columns written under the typed name.
- **(c) holds:** today's words stayed for every name the file does not hold, `GEOMETRY` in other capitals among them.

Cases tried:
- **A name shown and also another column's own:** `name`, `name`, `name_1`, typed `name_1`: admitted, as at BASE.
- **Several bytes a letter:** `StraßeÄB`, `地A`, `🗺Z`: F-1. `Ä` and `ä` are both shown unchanged.
- **Backtick, line break, double quote, direction mark, trailing space:** F-1, each drawn raw.
- **U+0000:** the file opens; a typed `"cell\0x"` does not parse, so no typed name can hold it.
- **`GEOMETRY` as a second column:** the open is refused.
- **Order of the list:** `CELL`, `cell_2`, `cell`, `other`, `cell`, `Cell`, `cell`, typed `cell`: `cell_1`, `cell_2_1`, `cell_4`, in file order.
- **Three and four columns:** no count at three; `, and 1 more` at four.
- **Identity:**
  - `fid` declared, `id` shown: ambiguous.
  - `fid` declared, `ID` before `id`: F-1 with `id_1`.
  - the renamed `id_1` declared: F-1.
  - by row position, `id` set aside: ambiguous.
  - row position asked where `id` is only shown as `id_1`: the open is refused.
- **Places that give F-1:** both sides of a comparison, left of `IN`, all three parts of `BETWEEN`, `IS NULL`, `IS NOT NULL`, left of `LIKE`, `NOT (…)`, `OR` and `AND`, arithmetic, a bare name.
- **Refused as a construct before it:** a name inside the list of `IN`, on the right of `LIKE`, in a cast, in a function, with a qualifier, and `NOT LIKE`. All as at BASE.
- **An unknown name that stands earlier** keeps today's words.
- **View or pinned schema:** I found no such open. `Dataset` opens one file, and a glob pattern is refused.

## 5. Runs

| Run | Exit | Result |
|---|---|---|
| R2' (r-01-suites.log) | 0 | 1,326 passed, 0 failed, 76 ignored |
| red on the base (r-06-red-on-base.log) | 101, as predicted | T1, T2 and K1 failed; T3, T4 and the other seven passed |
| restore | — | porcelain empty, `diff --exit-code HEAD` 0 |
| M1 to M7 | 95 | not started, disk floor |

On the base, T1 and T2 failed with today's words on the left and the ruled F-1 or F-2 on the right. K1 failed the same way with `CELL`.

**The worker's raw mutation logs,** read by me, not re-run:

| M | Changed | Red there | As the form |
|---|---|---|---|
| M1 | the filter becomes `\|_\| false` | T1, T2, K1 | yes; my red on the base is the same set |
| M2 | the compare ignores case | T3 at `Id` | yes |
| M3 | `.take(1)` | T2 | yes |
| M4 | the bound set to `usize::MAX` | T2 | yes |
| M5 | own names looked up before the shown ones, refusing | `the_shown_name_1_…`, and T2 | yes, with T2 besides |
| M6 | `read_under` sent as a second field | K1 | yes |
| M7 | the same lookup before the ambiguity rule | T4, `the_shown_name_1_…`, and T2 | yes, with T2 besides |

**M5 and M7 are the form's mutations.** The form predicts that T4 and the `name_1` test go red, and that can only happen if the early lookup refuses. A lookup that refuses nothing changes nothing, because the namespace is keyed by shown names. T2 is red only because the worker's lookup returns one name. My script returns the whole list, so I PREDICT that T2 stays green there. The recorded comment of T2 discloses the cause.

## 6. R1 and the invalidators
From the worker's w-01-probe-keep.log; my own probe agrees on each point it covers.
- **Unquoted names keep their capitals.** I-1 did not fire.
- **R1 shows that an empty quoted name does not parse.** `"" = 1` is refused as Unparsable, "zero-length delimited identifier", on the seam file and on a file with an empty name; my probe gives the same. I-2 did not fire. **The sentence on an empty name in item 109 is due.**
- **HYPOTHESES right:** `A.B_1`; `CELL_1`, `CELL_2`; and `CELL_1` to `CELL_5`.
- **Expected texts corrected by the worker:** none, so class 2 was not used.
- I-3: no test outside section 4 needed an edit. I-4: no clause of F-1 to F-3 was untrue in any run.

## 7. Clause tables

**F-1 to F-3**

| Clause | 1 column | 2 | 3 | 5 | Shown by |
|---|---|---|---|---|---|
| "the file holds `<typed>`" | true | true | true | true | `names_in_file`, byte compare; probe |
| "that column is" / "those columns are read under the name(s)" | true | true | true | true: three names, in file order | T1; T2; probe file `three` |
| ", and <m> more" | absent | absent | absent | true, 2 | T2; probe with four gives 1 |
| "so a condition that names it does not read it / them" | true | true | true | true | exact compare in `namespace_admit` |

**Item 109**

| Sentence | Verdict |
|---|---|
| (a) the message also gives both names, for at most three, and says how many more | true: T1, T2 |
| (b) a condition refused for any other reason; a field refused | true: the other arms and `resolve_projection` are unchanged |
| (c) 1: "can therefore be refused, or can read another column" | true: probe `shown-and-own` |
| (c) 2: "If no column is shown under that name and the condition has no other fault…" | true: probe; above three columns read with (a) |
| (c) 3: "If another column is shown under that name, the name is taken as that column's and no message says so." | **untrue for `id` in one case:** finding C1 |
| an empty name cannot be named by that name in a condition | true: R1 and my probe |
| every other sentence of item 109 | no new untruth found |
| item 53, "matched as before, against the names the app reads the columns under" | true: that is still what decides which column is read |
| item 85, the quoted refusal | true: its column is one the file does not hold |

**The dated note** (item 4 of the ruling)

| Clause | Verdict |
|---|---|
| the file holds a column of the name in `column`, read under another name | true: `None` arm, K1 |
| the name, or at most three and how many more | true: T1, T2 |
| the code, the field and every other message unchanged | true: K1, T3, unchanged arms |
| the pairs are read from `name_in_file` in `describe`'s `schema` | true: the kernel's `describe` fills it from the same accessor |
| "no literal change" | true: protocol/ has no diff |

**The operator's row, AM2.** Every expected line holds, and the message is F-1 with `CELL` and `CELL_1`, byte for byte. One step is missing: AM1 ends with `names-long.parquet` open, so the operator must open the seam file again. The place of the filter panel would help too. The row as I would write it:

```
| AM2 | Open `names-seam.parquet` again (AM1 ends with `names-long.parquet` open). In the Inspector's Layer tab, in the Filter section, type the condition `CELL = 1` into the filter panel and click **Apply**. Read the refusal: its code and its message. | A refusal region appears below the filter's controls. It shows the code `skp.filter_unknown_column`, the message (verbatim) `` refused: the file holds `CELL`, but that column is read under the name `CELL_1`, so a condition that names `CELL` does not read it ``, and the field `column` with `CELL`. **Watch:** the message names the column the file holds, `CELL`, and the name the app reads it under, `CELL_1`, and no other name. **The finding:** the message of a column that does not exist, `` refused: `CELL` is not a column this dataset carries ``, in its place, or any other name in the message; record what you saw, and stop. |
```
Checked against `FilterPanel`, `RefusalBlock` (code, message, then fields), walkthrough row E1 and K1. I did not run the app.

**engine/README.md's changed row.** The pin exists and passes. The words in brackets are too wide: finding C2.

## 8. Sights
1 clear, 2 clear, 3 clear, 4 clear (`==` only), 5 clear (T3 and the probe), 6 clear, 7 clear, 8 clear.

## 9. What else became untrue
Searches over docs, KNOWN-LIMITATIONS, both READMEs, engine, kernel, protocol, the shell's source and e2e, and the walkthrough:
- "is not a column this dataset carries", `filter_unknown_column`, `UnknownColumn`
- "no such column", "unknown column", "does not carry"
- "own name", "own spelling", `name_in_file`

Found:
- The opening of Part AM (D2) and the README's stamp line (D4).
- Not affected: the e2e suites and rows E3 and J5 use a name the file does not hold. SKP-V0's `skp/0.20` entry says "no message" of that version only. ADR-023's note stays true: no request takes `name_in_file`.

## 10. The human's three rules of 2026-12-17
- **An operation says beside its button which records it uses:** not touched. No operation or button is added or changed.
- **Scrolling never changes a control that is not open:** not touched. No shell source is in the range.
- **Opening a tool never moves the map:** not touched, for the same reason.

## 11. Posture
Posture (a): changes nothing. What a condition may contain is as before. The message carries nothing out of the file that the page did not have: `describe` already gives each shown name and the file's own name. Its length is bounded by the typed name twice (a condition is at most 4,096 bytes) and three shown names. The suffix of a shown name has no bound, as the form's section 7 declares. Measured: 12,118 bytes for a name of 4,000 bytes, against 4,048 at BASE.
Posture (b): changes nothing. The refusal is made while the condition is admitted, before any ticket. I did not open ADR-019 or ADR-020.
Posture (c): changes nothing. No command, no call and no capabilities file is in the range.

## Findings

**Correctness: two, both words only. Neither sentence is the human's wording, and neither needs a re-gate.** C1 goes to the advisor first, as the ruling's item 3 orders.

**C1. Item 109, third sentence of (c). Blocks until the words are settled.** In a file with `id`, `id` and `fid`, opened with `fid` declared, `id = 1` is refused as ambiguous. The same happens by row position with `id` set aside. So the name is not taken as the shown column's, and a message does speak. Shown by T4 and by the probe files `declared-fid` and `aside`. It takes an unusual file but only ordinary steps. Proposed, in place of that sentence:
```
If another column is shown under that name, the name is taken as that column's and no message says so. The one exception is `id`: where another column or the row position identifies the features, a condition on `id` is refused as ambiguous.
```
- "another column identifies": the `Mapped` arm of `identity_alias_ambiguity`, any column but `id`.
- "or the row position": its `SessionOrdinal` arm. A file that shows an `id` reaches that only by setting it aside.
- "refused as ambiguous": `IdentityAliasAmbiguous`.
- The paragraph's bytes and hash change with it, so it needs a new fence.

**C2. engine/README.md, the brackets after the new pin. Blocks until the words are applied; the worker applies them.** They say that a condition by the file's own name for such a column "is refused". Where another column is shown under that name it is admitted (`name_1` in `name`, `name`, `name_1`). Proposed:
```
(a condition by the file's own name for a column read under another is refused with the name it is read under, where no column is shown under that name)
```

**Evidence**
- **E1. Not a fault of the piece.** My own runs of M1 to M7 are owed because of the disk floor. The suites, the red on the base and the probe are mine. The mutations rest on the worker's raw logs, which show each named test red. I do not hold the verdict on it; whether to order the repeat is yours.

**Documentation: must-fix in this pull request, before the merge**
- **D1.** The form needs its class 8 amendment: declared 300, final 309 at 48bd432e2, the reason, and section 7 not edited.
- **D2.** Part AM's opening and its log line are untrue beside two rows. Proposed: "AM1 is the one row of `governance/forms/engine/THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md` §3 and §4 (End to end); AM2 is the operator's row of `governance/forms/engine/A-CONDITION-IN-THE-FILES-OWN-SPELLING-FULL-PREREGISTRATION.md` §9. Both have a blank result log." Then "**No duration appears in the rows or their expected outcomes**". The sentence on whose wording it is must name each row's author once AM2 is fenced. The log line becomes "Fill in after running AM1 and AM2 (the Part AM)."
- **D3.** engine/tests/name_in_file.rs, the recorded comment for M5 and M7 on `the_shown_name_1_…` says "these three tests were the red ones" for both. M5 had two. Proposed: "(the whole of the engine's tests were run for both; under M5 this test and `a_name_several_columns_have_in_the_file_is_refused_with_their_shown_names` were the red ones, and under M7 those two and `an_ambiguous_id_keeps_its_refusal_where_the_file_also_holds_a_renamed_id`)".
- **D4.** engine/README.md's "Last verified at" line stamps each pin that a piece adds. The new pin of the Filter admission row has no stamp.

**Architecture:** none.

## To the advisor
1. C1's words and a new fence for item 109's paragraph.
2. The sentence on an empty name is due: R1 shows it.
3. AM2 as written above, and D2's opening.
4. The dated note stands as ruled; every clause is true.

## Files read
- **Whole:** the form, the ruling, the worker's report. **Both form gates:** with lines cut at 1,800 characters.
- **The range:** its whole diff.
- **engine/src, in part:** predicate.rs, dataset.rs, addressability.rs, identity.rs and fixture.rs.
- **engine/tests, in part:** name_in_file.rs, text_id_set_aside_session_tier.rs.
- **kernel/src/skp.rs, by search. The shell, in part:** FilterPanel.tsx, predicateInput.ts, RefusalBlock.tsx, formatRefusal.ts, recorder.ts.
- **Documents, in part:** SKP-V0.md, both READMEs, KNOWN-LIMITATIONS items 53, 85 and 109, the walkthrough's Parts E and AM, the preregistration template, ADR-021 and ADR-023 by search.
- **The worker's logs,** in part.

## Floor lines and the tree
- m-01: above both floors before and after. m-02: the same.
- m-03: `/c above floor`, `/d UNDER floor`, before and after. All three holds were released.
- Final porcelain: empty. `diff --exit-code HEAD`: 0. HEAD 48bd432e2352d6e8f971f54ca081f52ad7e10bfd. The probe file is removed from the tree.

## Departures
- Several prints were longer than the tool shows; I cut and reran them and opened no saved copy.
- The quote check passed its two-minute limit and went to the background. I waited for its notice and read only my own logs.
- My trial of the mutations on copies printed an anchor count of 185 for M1 to M3, because the trial left out one variable. The direct count on the file is 1.

REPORT PATH: state/consults/gates/2026-12-24-a-condition-in-the-files-own-spelling-build-gate-reviewer.md

No call was refused. (The floor check's exit 95 stopped the third hold, as reported above.)

---

*Filed by the custodian as it arrived, (19775 bytes, sha256 d68804c50417c689f153a95add45e8f6a991ed6206d9a5d4346627002bdbc3af). Its own runs of the seven mutations are owed: the floor check of drive D: stopped its last hold before the first of them. The custodian has made room and asked it for those runs; they come as an addendum. Its two blocking findings are words, and they go to the advisor together with the one sentence of the architect's gate.*
