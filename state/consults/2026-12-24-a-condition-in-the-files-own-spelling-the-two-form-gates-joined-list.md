# A condition in the file's own spelling: the two form gates, joined, for the advisor

REPORT PATH: state/consults/2026-12-24-a-condition-in-the-files-own-spelling-the-two-form-gates-joined-list.md

**By the custodian.** The form's first draft is the form inside `state/drafts/2026-12-24-a-filter-by-the-files-own-spelling-form-lead-data-draft.md`, cut out as 13250 bytes, sha256 f006ec8d433b0af50b0cd450c45110845c082c5efa1bd7cf2d33f79324e8bf57. Both gates read those bytes.

| Gate | Verdict | Report |
|---|---|---|
| architect | PASS WITH NOTES, no finding blocks | `state/consults/gates/2026-12-24-a-condition-in-the-files-own-spelling-form-gate-architect.md` |
| reviewer | PASS WITH NOTES, three findings block until its pairs are in | `state/consults/gates/2026-12-24-a-condition-in-the-files-own-spelling-form-gate-reviewer.md` |

Neither asks for a new design or a second full gate.

## 1. The pairs

- The architect's eight and the reviewer's eleven stand each once in the draft, by the custodian's script. One line is named by both: the total of section 7. The architect has 11 files and 355 lines, for the document SKP-V0.md; the reviewer has 10 files and 385 lines, for a fourth engine test. **Joined (J1):** 11 files, 395 lines, the sum of the rows as both leave them.
- With the seventeen others and J1 the form is 15956 bytes, sha256 0ea13490a7824f962e4b05802c400dde7f0bf620ad5fb09c7df42ea15667239f. It is committed so once the words below are ruled, with those words in it.
- No pair of one gate contradicts a pair of the other.

## 2. The three strings, F-1 to F-3

Both gates find every clause true and recommend them as drafted, with no advice added. The reviewer names one choice: to say who reads the column ("the app reads that column under the name"), and speaks against it, since the engine's messages state engine facts.

**The custodian's view:** as drafted.

F-1:
```
refused: the file holds `<typed>`, but that column is read under the name `<shown>`, so a condition that names `<typed>` does not read it
```
F-2:
```
refused: the file holds `<typed>`, but those columns are read under the names `<shown>`, `<shown>`, so a condition that names `<typed>` does not read them
```
F-3, after the third name of F-2:
```
, and <m> more
```

## 3. Limitation item 109, where the two gates differ

The architect finds three places untrue after the piece, the reviewer two. The architect's first place is the closed list of the places that give both names; the custodian read the item and takes the architect's side: after the piece the refusal gives both names and is not in that list.

| Place | The architect's words | The reviewer's words |
|---|---|---|
| (a) after the list of places that give both names | a new sentence: "The message that refuses a condition because it uses the file's own name also gives both names, for at most three columns, and says how many more there are." | none; the bound of three stands in its (c) |
| (b) in the list of places with one name alone, for "a message that refuses a condition or a field" | "a message that refuses a condition for any other reason, a message that refuses a field" | "a message that refuses a field, a message that refuses a condition (but for the one named below)" |
| (c) for the sentence that begins "A condition that uses the file's own name can therefore be refused" | one sentence, that such a condition is refused with the name the column is read under, or reads another column and nothing says so | five sentences, which also say that another fault is named first, and that an empty name cannot be named |

**A proposal that joins them,** for the advisor to word: the architect's (a) and (b), and for (c):
```
A condition that uses the file's own name can therefore be refused, or can read another column that is shown under that name. If no column is shown under that name and the condition has no other fault, the refusal says under which name or names the app reads the column. If another column is shown under that name, the condition is taken and no message says so.
```
- The reviewer's sentence on the count goes, since (a) holds it.
- The reviewer's sentence on an empty name rests on a reading that run R1 confirms on the base before any code. It could enter with the words commit after R1, or not at all.

## 4. SKP-V0.md, where the two gates differ

- The architect: a dated note is owed after section 7.5's table, with no change of literal, after the precedent of section 9.5's note of 2026-12-17. Its words are in its topic 6.
- The reviewer: no sentence of the document becomes untrue; it asks for no note.

**The custodian's view:** the note. It costs a few lines, it follows a precedent, and it tells a client to read the pair of names from `describe` and not from a message. It makes the piece edit one document under `protocol/`.

## 5. Other questions

1. **A row for the operator.** The reviewer proposes one short row in the walkthrough's Part AM (`CELL = 1` on the seam file). The form says that none is owed; the architect does not speak of it. The custodian's view: yes, it is new text a user sees and the file is there.
2. **The order.** The architect: this piece before the two-keys piece, since it is smaller and takes no literal. ADV-2026-12-23-40 has the two-keys piece straight behind names piece 3, and at most one piece at work under `protocol/`. The custodian's view: the two-keys piece first, since it fixes what a file says of its reference system and since its worker's brief is ready; this piece at work beside it, once its note for SKP-V0.md is held back to the last commit. If that is not allowed, behind it.
3. **A new node.** The architect proposes one for two neighbours that keep words untrue of the file in the same way: the live projection's refusal, `refused: this dataset has no field named`, the human's wording, and publish's `the file has no such column`. The custodian's view: one node, S3, proposed, no work; the first text is the human's.
4. **The suffix without a bound** (the reviewer's R11): declared in the form, not repaired; it takes a crafted file. Both gates' reading allows it.
5. **A letter-case slip that the file does not hold** (`Id` for `ID`): today's words stay, by both gates.

---

**The custodian's own paper, filed as written (6237 bytes, sha256 be40f57e592ee9058dbda81ff089335bfdc5898e49ddd9ba73f1d476f725cb99). It rules nothing.**
