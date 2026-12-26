# A refusal that says no CRS tells of the second `geo` key: both form gates side by side, for one ruling

By the custodian. Nothing here is decided. The draft is form-draft-2.md (21661 bytes, sha256 722e25bb65f86786e29506a28509c1513d6dacd013323784e810253b8deca47a), not committed. Both gates say PASS WITH NOTES, no redesign and no second gate: the reviewer with 13 pairs, six of them blocking, the architect with 10 pairs, three of them blocking. A script put each gate's pairs into the draft alone: every OLD stands there once, no fault.

## 1. Four places where both gates give words

**1a. Section 1, claim C1 (R1, A2).** Both find it wider than the change. R1 adds "as an object for the geometry column it names", which also leaves out a CRS given as a text (K6). A2 opens with "Where the open ends in one of the two refusals of §2.1", which is the exact case. Proposed, both joined:

```
- C1. Where the open ends in one of the two refusals of §2.1, and another usable key gives a CRS as an object for the geometry column it names, the refusal says that another gives one.
```

**1b. Section 1, the falsifier (R3, A3).** The same difference. Proposed: R3 as it stands, since A3 would still fire on K6.

**1c. Section 2.7, the first row (R6, A1).** Both split the row in two and say that a new try from the form never shows the addition. Proposed: R6 as it stands, which points to its limit; and A1's sentence "While it runs, the first refusal stays." put into that limit (1d).

**1d. Section 5, behind L5 (R12, A6).** R12 adds two limits, A6 three; one is the same. Proposed, four in all:

```
- L5. Another key of version 1.0.0 or 1.1.0 without a `crs` declares none, so nothing is said, although the format's own rule would read it as OGC:CRS84.
- L6. Another key can give a CRS for a geometry column that is not the one it names, for example for the first key's column. The engine reads only the column a key names, so such a key counts as K5: nothing is said, and the refusal's words are then untrue of the file.
- L7. Where the user's own CRS is refused in turn, for example for its axis order, that refusal takes the place of this one, and the addition is no longer on the screen. While the try runs, the first refusal stays. The Console and a new open of the file still show it.
- L8. "Cannot be used" means that the engine's reader refuses the key's text. A key that passes is not checked against the file: it can name a column the file does not hold, or an encoding the open would refuse.
- L9. The fact has no field of its own. A program learns it only by reading `detail`; the code and the remedy are the same with and without it.
```

**One more near place, not the same line.** R4 completes row N2 with the refusal `engine.axis_order_unsupported`, and A7's note behind row N4 names the same case again. Proposed: R4 stands, and A7's note keeps only its first half:

```
Not counted, and nothing changes: a first key without a usable CRS that is refused before the three exits of §2.2, for example by its encoding. That refusal does not say that the file declares no CRS.
```

All other pairs stand alone and are taken as they are: R2, R5, R7, R8, R9, R10, R11, R13; A4, A5, A9, A10. A8 falls away if S-3 is ruled in other words.

## 2. The words, for the fence

| | Draft | Reviewer | Architect |
|---|---|---|---|
| S-1 | ``; the file has {n} `geo` keys and only the first counts`` | true; optional ``; the file has {n} `geo` keys and only the first is used`` | "counts" has no owner and reads like a rule of the format, which the note of ADR-015 denies; ``; the file has {n} `geo` keys and this engine uses the first one`` |
| S-2 | `; at least one other gives a CRS for the geometry column it names` | true, can be fenced as it stands | true; `; at least one other gives a CRS, for the geometry column named in that key, which can be another column`, so that nobody types a CRS that belongs to another column |
| S-3 | `; at least one other cannot be used and may give a CRS` | true if "may" is read as "not known"; optional `; at least one other cannot be used, and it is not known whether it gives a CRS` | cannot be said of an empty value or `{}`; `; at least one other cannot be used by this engine, so it is not known whether that one gives a CRS` |
| S-4 | section 2.5 | one clause untrue (a CRS for a column the key does not name); new words in its topic 8 | two clauses not true in every case; new words in its topic 8 |

The custodian's reading, for what it is worth: the architect's words for S-1 to S-4 are true in every case of both tables. The reviewer's S-4 is not true of a key that gives its CRS as a text and also cannot be used, or beside a third key that brings the addition: there the message does say something. The architect's S-4 says "a key the app can read", which leaves the first of these out, and "is silent on a key", which is about that key alone.

If S-1 to S-3 are ruled in new words, these follow in the same commit: the three fences and the clause table of section 2.5, claim C2, test E6's words, and the rows of section 2.1 that name them.

## 3. Questions, each with the gates' answers

1. **L6 and L7 as limits?** The reviewer asks both and would not order code for L6. The architect names both cases as limits. Proposed: yes, both.
2. **The second refusal (`FormatDefaultContradicted`) in the human's draft?** Both: yes. The architect: for sight only, with no question of its own.
3. **What the human's draft says beside the string.** Both: that the opening words, the file declares no CRS, stay and are contradicted by the addition in the same message. The architect also: that S-2 and S-3 can stand together with three keys, and that the first part in the brackets is longer in R2. Pair A10 puts that into section 9.
4. **Sizes.** The reviewer raises them (R13: product 75 and 100, tests 390 and 480), since its own count of the product is 79 against a ceiling of 80. The architect finds the draft's ceilings reasonable and gives no figure. Proposed: R13.
5. **A line for both build gates,** from the reviewer: that the other keys are read a second time only where the open is refused is shown by no test, so each build gate says it in so many words. Proposed: added to section 9.
6. **Section 6 names clippy "as CI runs them".** No workflow runs clippy. Proposed: "`cargo fmt` as CI runs it, and `clippy` on the crates touched, compared with the base".

## 4. The custodian's own part, at the commit

The node's `needs_human` line says none; it will name the human's look at the string before the merge. The node of L1 (`a-crs-given-as-a-text-is-refused-as-if-the-file-declared-none`) gains one sentence: the same reading in another key is K6 here. The base stays a blank to be filled by an amendment after pull request 481 has merged.

REPORT PATH: state/consults/2026-12-24-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-both-form-gates-side-by-side-custodian.md

---

*Filed by the custodian, who wrote it, (6939 bytes, sha256 c643ffcc83fd25818c43399255088e45eb21cbabd85bf41552750f05155d2f90). It puts both form gates side by side for one ruling of the advisor and decides nothing.*
