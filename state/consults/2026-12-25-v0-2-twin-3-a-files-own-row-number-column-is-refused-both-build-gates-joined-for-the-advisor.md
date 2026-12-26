THE THIRD v0.2 TWIN, a file's own `file_row_number` column is refused at the open: both build gates joined, for the advisor's words

Head of the branch: 79730ba29d4ade202b73ac7c708282e42d459a9b. Both gates end PASS WITH NOTES and nothing blocks. Posture (a), (b) and (c): changes nothing, from both. The runs in the app are in and came out as the form predicts. The two reports are the source: `state/consults/gates/2026-12-25-v0-2-twin-3-a-files-own-row-number-column-is-refused-build-gate-reviewer.md` and `…-build-gate-architect.md`.

What is asked: the words for the five places of §2.4 of the form, the place of the note in the protocol document, and a yes or a no to the small lines under 6 and 7.

## 1. Item 106
Both gates found one clause untrue as proposed: a project over a file that has the column and also an `id` that serves reopens by that `id`. Both give the same sentence, letter for letter. Every other clause is signed true by both. The bold line is main's.

The bold line (95 bytes, sha256 64057d6abd1353ccb634af593afef6d1422a3ef17ecb1a3d3f2c4c192db4dd71):

```
106. **A file with a column of its own named `file_row_number` does not open by row position.**
```

The paragraph with the gates' sentence in it (962 bytes, sha256 d543ed1610babc561c695d113e3eecefb5d26b8b2354a8783a2e1e4430437800, without the four spaces before it):

```
Item 3 says that a single file with no `id` column opens with its features identified by their position in the file. A file that also has a column named `file_row_number`, in capitals or not, is an exception: it is refused, whatever that column holds, because the app reads the row position under that name. The app then asks you to declare an identity column. The list it offers names 64-bit integer columns only; type the name of a narrower one. You can declare that column too, if it is of an integer type that item 3 admits and holds no negative, missing or repeated value. If no column of the file can serve, the app does not open it. A project that was saved with no declared column, and whose file has such a column and no `id` column, is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save a project in another folder. The filter, the style and the view of the old project are not taken over.
```

Place: after item 103, before item 107, below one line at column 0 in the file's own form, as the form's §2.4 says.

## 2. Item 3, one sentence at the end of its paragraph on v0.2.0
True, from both. 170 bytes, sha256 cb4e6bdf2264ec56228eaeb9a971debd0a357b02521b162b72791b4a9867985f:

```
A file with no `id` column that has a column of its own named `file_row_number`, in capitals or not, is refused too, until you declare a column that can serve (item 106).
```

## 3. QUICKSTART, in "A file with no `id` column opens", after "column"
The gates differ. The reviewer: true as proposed, capitals are left to item 106. The architect: untrue for a file whose column is written in capitals, since the sentence then says that the file opens, and it does not.

As proposed (69 bytes, sha256 e1dae8b37bd80217b72be8d21408480a7334b59948c0e38e4c7229ec5a1d7c71):

```
(unless it has a column of its own named `file_row_number`, item 106)
```

The architect's (89 bytes, sha256 7fb9cfe6c402b118ed79fc3a1026096ebafa1257b35dd434955c8702b88b60c3):

```
(unless it has a column of its own named `file_row_number`, in capitals or not, item 106)
```

My proposal: the architect's. It is true of every file and four words longer.

## 4. The dated note in SKP-V0
The gates differ in what it holds, not in what is true. The reviewer signs it as proposed. The architect adds the literal's number, the added fixture and the empty diff of the data plane, as the other notes of section 8 do, and names the place, which the form leaves open: at the end of section 8, after the entry `skp/0.14` and before section 9. The note is one line that begins with `> `.

As proposed (446 bytes, sha256 af1ee21a6dc79c5e45027f986d816407ac0c552f13e7f644944fc75048d9392e, without the two characters before it):

```
**Dated note (2026-12-24; no literal change).** `engine.identity_unusable` has one more cause: an open with no `id` column and no declared column, of a file with a column of its own named `file_row_number`, in any A-to-Z letter case. `detail` names the column and the reason, and `message` is `refused: ` and that `detail`. No code, no key of `fields` and no member of `SkpError` is added, removed or renamed, so the literal stands (§4 item 13).
```

The architect's (616 bytes, sha256 554c22c4d21f0c2f44210f446d56a0027000e604dde4e71c66c8217f30809331, without the two characters before it):

```
**Dated note (2026-12-24; no literal change).** `engine.identity_unusable` has one more cause: an open with no `id` column and no declared column, of a file with a column of its own named `file_row_number`, in any A-to-Z letter case. `detail` names the column and the reason, and `message` is `refused: ` and that `detail`. No code, no key of `fields` and no member of `SkpError` is added, removed or renamed, so the literal stands at `skp/0.14` (§4 item 13). One error fixture is added, `v0-error-identity_unusable-own-row-number-column.json`; no existing fixture changes. `protocol/data-plane/` has an empty diff.
```

My proposal: the architect's, at that place. The date is the advisor's to set.

## 5. ADR-016's note
Signed by both, clause by clause, as fenced in item 8 of ADV-2026-12-24-44: 0 untrue. It lands as its own commit after the words.

## 6. Two words in two test comments
The tool that looks for a recorded mutation missed the tests O2 and W1, though both have theirs, because the word stands more than 500 characters from the test's name. The reviewer tried the smallest change in memory and the tool then finds both. Comments only:
- `engine/tests/own_row_number_column.rs`, above O2: "N2: fails at the first" becomes "Mutation N2: fails at the first", and the line is wrapped again.
- `frontends/shell/src/skp/__tests__/fixtures.test.ts`, above W1: "// N1: fails at" becomes "// Mutation N1: fails at".

## 7. Two counts in doc comments of `engine/src/error.rs`
- At `LodRefused` (the architect): the comment counts ADR-016's causes as four. "ADR-016's four." becomes "ADR-016's causes.", which needs no count.
- At `IdentityUnusable` (the reviewer, optional): a name with U+0000 is one more cause, uncounted already on the base. "All five are" becomes "They are".

## 8. What the pull request's body and the closing amendment take
- Body, one line more (the reviewer): such a file is refused even when the column's values equal the row positions, until a column is declared; and `publish-bundle`, which offers no way to declare one, refuses it at the open, where it refused it later before.
- Body: no clippy run is claimed, and the declared name read under another name is still refused as before.
- Closing amendment: the form's R7 predicted no miss of `verify-mutation`, and there were two; the form's R2 names a clippy run "as CI runs it", and no workflow of the branch or of main runs one.

## 9. For the later merge of `release/v0.2` into main
ADV-2026-12-24-44 item 10 names main's note and main's item 106. The architect proposes that main's texts also stand for the dated note in SKP-V0, for item 3's sentence and for QUICKSTART's: main's own entry on `skp/0.19` describes this cause with one more field, and a sentence that the literal stands at `skp/0.14` would be untrue there. My proposal: yes.

## 10. The order after the ruling
One commit of the words of 1 to 4 and the comments of 6 and 7; ADR-016's note as a commit of its own; the reviewer's narrow read of that head; the pull request against `release/v0.2`; the macOS job's result; the closing amendment; the merge request.

REPORT PATH: state/consults/2026-12-25-v0-2-twin-3-a-files-own-row-number-column-is-refused-both-build-gates-joined-for-the-advisor.md

---

*The custodian's own paper, (7951 bytes, sha256 802faa1dbaa211eae02526d0f706f1c8ca0fb0aeef1cc1e10707273534f74a86); the two gates' reports are the source, and where this paper and a report differ the report stands.*
