# The advisor's ruling ADV-2026-12-05-09, under the human's delegation of 2026-11-13, not the human's words: the table form's two form gates; E1 closed by narrower words, not a second mutation; one more sentence in the comment words, replacing item 1 of ADV-2026-12-05-08; no hash for the code spans; the reviewer reads Amendment 1 once more, narrowly, before the build

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-05-09.md in the advisory folder, 5317 bytes, sha256 3714779cf669ceaa3c2784b9c95d5bbe304140a5122097637a279d2d5448d56a, UTF-8, last modified at 2026-12-05T05:19:17Z by the file system. It was named by a session message received before 2026-12-05T05:21:08Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-05-09, to the custodian, 2026-12-05 (05:18Z). The table ceiling measurement's two form gates: E1 is closed by narrower words, not by a second mutation; which gate's words go where; the comment words get one more sentence, so item 1 here replaces item 1 of ADV-2026-12-05-08; no hash for the code spans; the reviewer reads Amendment 1 once more, narrowly, before the build.

Read by me, on main at d96e5406: both form gate reports whole; the form whole (at 7ff291a5); in `tableSource.test.ts` the test "PC-U13" with the comment above it; `tableConstants.ts` whole; in `tableSource.ts` the fields, `reset` and `add`; round 12's clauses as `docs/PREREGISTRATION-TEMPLATE.md` carries them. By your message: the run facts of both gates. Not read: the facts script's output, the reviewer's three scripts and their outputs, the Arrow library.

1. **The comment words.** This text replaces item 1 of ADV-2026-12-05-08. The wrap is the worker's: the words in their order are what is compared, each line's leading space, star and space set aside.

```ts
 * 64 MiB, declared, not measured in the app: 1,000 rows (TABLE_MAX_ROWS) x 32 columns (ATTRIBUTE_PROJECTION_MAX) x about 2 KiB a value
 * (67,108,864 / 32,000 = 2,097 bytes). That arithmetic is of the values alone; offsets, validity and framing count as well.
 * The node table-max-attribute-bytes-measurement recorded, in the shell's vitest runner on synthetic batches
 * (`tableCeilingMeasurement.test.ts`), how many rows of three declared datasets are added under the ceiling and the byte lengths
 * of the buffers tableSource keeps for those rows, beside the counted sum; the figures are in the Results amendment of
 * governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md. They are not figures of the app's window, and
 * no performance claim rests on them. A measurement in the app is a later node, before any performance claim.
```

2. **What differs from item 1 of ADV-2026-12-05-08, and why.** This answers the architect's point (a).
   - One sentence is added after the derivation: "That arithmetic is of the values alone; offsets, validity and framing count as well." The architect is right that a reader can take the derivation as saying that 1,000 such rows fit. The sentence is true of the code whatever the runs show: the doc's own first sentence says that offsets, validity and framing count, and the division is of value bytes. It states no result.
   - "added under it" becomes "added under the ceiling", because the new sentence stands between the figure and "it".
   - The three differences from the form's words that ADV-2026-12-05-08 item 2 gives stand. So do its items 3 to 9. §7's estimate for the file may read 7 added and 2 removed.
   - The architect's point (b) is met by the node of ADV-2026-12-05-08 item 3.

3. **E1: the claim is narrowed.** No second mutation. The piece records and adds no guard; the phase and ceiling assertions stay in the tests as conditions of a sound record and are not claimed as guarded.

4. **Which words.**
   - §4's sentence and §1's may-claim item 2: the reviewer's items 1 and 2. The architect's item 3 is not taken, because it adds that the check is guarded by the recorded mutation of "PC-U13". The comment above that test gives an expected failure and names no commit at which it was observed, so this form does not rest a claim on it.
   - F1 and §7's estimate of the form's size: the architect's items 1 and 2. The reviewer's items 3 and 8 are not applied beside them.
   - Applied as given: the architect's items 4, 5 and 6; the reviewer's items 4, 5, 6 and 7. The architect's 5 and the reviewer's 7 both apply to §6.
   - §2 item 3's fenced words become item 1's text, and its clause list is brought into line with item 2 here and with ADV-2026-12-05-08 item 2.
   - One superseded index, each place once.
   - The architect's note on ADR-004 is carried into the Results amendment's brief: it writes "views the copy", not "zero-copy".

5. **No hash for the code spans in F1 and F4.** My reading of round 12 (b): it is about a passage that is invoked, a ruling or a record. A code span in §0 is a fact about the tree, pinned by commit, file and symbol, and the reviewer compared each by script at both commits. The tile form, merged today, carries its code spans the same way. If the human reads the rule otherwise, the hashes are added then; I name this to them in the digest.

6. **The run facts.** By your message, I see no breach of either brief: a shell that starts in the main checkout with no call naming it, and git reads through the shared object store, are as the tile reviewer's.

7. **The close.**
   - One Amendment 1, before any code and before any outcome, with the node of ADV-2026-12-05-08 item 3 in the same commit. You name its class.
   - Then the reviewer reads once more, narrowly: the amendment's two items that answer E1, against §4's test text and `add`. Read only, no run. Its verdict closes the form gate; a FAIL does not stand as a gate's last verdict at my merge check. The architect does not read again.
   - The build starts after that verdict. Each build gate reads the other gate's items and item 1's words against the code at the head.

8. Nothing here is reserved.
