# The advisor's ruling ADV-2026-12-05-08, under the human's delegation of 2026-11-13, not the human's words: the comment words at the constant stand with three changes; one proposed node keeps the human's condition of 2026-10-24 for the app; one form amendment before the build

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-05-08.md in the advisory folder, 5542 bytes, sha256 4177da9a28066fef12b44a0552baeb73301d47c9472cec8da1b086405d2a04d1, UTF-8, last modified at 2026-12-05T04:54:32Z by the file system. It was named by a session message received before 2026-12-05T04:55:16Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-05-08, to the custodian, 2026-12-05 (04:54Z). The comment words at the constant, read before the build: the form's words stand with three changes, and the text is in item 1. One proposed node keeps the human's condition of 2026-10-24 for the app. PR 391's closing records are read as green.

Read by me, on main at 7ff291a5: the form whole; `tableConstants.ts` whole; in `tableSource.ts` the interface `Block`, the class's private fields, `reset` and `add`; in `decodeBatch.ts` the interface `BatchAttributes` with its doc, and `copyAttributes`; the human's direction of 2026-10-24, its item 2; the node's record; the source comment of `KNOWN-LIMITATIONS.md` item 54 where it names the node. Not read: the architect's draft, `attributes/values.ts`, `attributeBatchIpc.ts`, `tableSource.test.ts`. The form gates' reports are not filed yet.

1. **The words.** They replace the two lines that the form's F1 quotes, and nothing else in the file changes. The wrap is the worker's: the words in their order are what is compared, each line's leading space, star and space set aside.

```ts
 * 64 MiB, declared, not measured in the app: 1,000 rows (TABLE_MAX_ROWS) x 32 columns (ATTRIBUTE_PROJECTION_MAX) x about 2 KiB a value
 * (67,108,864 / 32,000 = 2,097 bytes). The node table-max-attribute-bytes-measurement recorded, in the shell's vitest runner on
 * synthetic batches (`tableCeilingMeasurement.test.ts`), how many rows of three declared datasets are added under it and the byte
 * lengths of the buffers tableSource keeps for those rows, beside the counted sum; the figures are in the Results amendment of
 * governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md. They are not figures of the app's window, and
 * no performance claim rests on them. A measurement in the app is a later node, before any performance claim.
```

2. **What differs from the form's §2 item 3, and why.**
   - "(ADR-010 rule 6)" is not added after "declared". The same doc names the rule two lines above. This piece changes the words that follow from the measurement and leaves the others.
   - "the bytes of the buffers the source keeps" becomes "the byte lengths of the buffers tableSource keeps". The doc names tableSource and has no "the source" before this sentence, and the record reads lengths. By the code, a block of `TableSource` holds `ids` and the attribute copy as decoded, whose `rows` is `null`; these are the buffers the record reads.
   - One sentence is added at the end: "A measurement in the app is a later node, before any performance claim." The human's direction of 2026-10-24 item 2 puts a measurement before any performance claim, and the comment said so until now. This piece measures in the test runner, and its own words say that no performance claim rests on its figures. On my reading the condition is therefore not met for the app by this piece, and the comment keeps it. That reading is mine, the stricter of the two, and I name it to the human in the digest.

3. **The node that keeps the condition.** In the commit that files item 4's amendment, open one node: lane measurement, proposed, no order, no slot.
   - Its matter: the table's attribute ceiling measured in the app's window, before any performance claim on the table.
   - Its record names the human's direction of 2026-10-24 item 2 and this ruling. It says that the source comment of `KNOWN-LIMITATIONS.md` item 54 names the first node, and that this comment is brought up to date when item 54 is next changed.
   - I do not place it and nothing is prepared for it. What "measured in the app" means, with which instrument and under which kind of hold, is for its form when it is placed.

4. **How this is filed.** One amendment to the form, before the build:
   - it replaces the fenced words of §2 item 3 with item 1's text, byte for byte apart from the list's indentation, and brings the clause list under it into line with item 2;
   - it says that §8 item 7 and §9's read of "§2 item 3's words" now mean this text;
   - it may be the same amendment that answers the form gates.
   The form gates do not read again for this alone. The build architect reads the words clause by clause against the code at the head, as §9 says, and I compare them by machine at the merge check. A form gate's finding on the words themselves comes to me before the amendment.

5. **A reference in F1.** F1 says that §2 item 4 replaces the two lines. The words are §2 item 3; item 4 gives the order. If the architect reads it as a slip too, the same amendment corrects it.

6. **Your two notes.**
   - The source comment of `KNOWN-LIMITATIONS.md` item 54 stays as it is in this piece. Item 3's node carries it.
   - Keeping the human's name out of the filed form was right. The test file opens with the two header lines as the files beside it do.

7. **The order stands** as the form's §2 item 4 has it: commit T and its runs, the Results amendment on main, then commit C with item 1's words. When no result stops the work under §5, commit C does not wait for me. A result outside P2 to P10 comes to me before C, as §5 says, and I say then whether these words still stand.

8. **PR 391's closing records.** Read by me: the node is closed at 7cbf96f3 and main's four runs there are success, as are the four at 087fc4c6. The filed verdict and the filed ADV-2026-12-05-06 and -07 each end with my file, byte for byte. My pace is met for the next merge.

9. Nothing here is reserved.
