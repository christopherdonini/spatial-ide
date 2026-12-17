Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-17. On the form gate of the wire piece (`strings-g-ac10-wire-refusals-13-to-20`), which ended FAIL at its first attempt: its finding A-1 on item 9 of my ADV-2026-12-15-07, its corner D-5, its Amendment 1, and its two suggested mutations. None of this is the human's words.

Read by me: the reviewer's report as filed on main at 831cac7a, whole; of the form as committed, its section 1, wordings 15, 16, 17 and 20 in section 0.2, sections 0.4, 4.3, 5.5, 7, 9, 10 and 12; my ADV-2026-12-15-07 items 4 and 8 to 12 as it stands in my folder; `engine/src/addressability.rs` on main, its module comment, the struct `NotAddressableFact`, its `render` and the function `not_addressable`. Not read: the first draft's open point 5, which I take from the report; the rest of the form; the rest of the engine; any test.

1. **A-1, item 9: neither of the two as asked. The variant carries the fact's members, all of them, and the message reads the fact, not the name.**
   - The variant does not carry the struct `NotAddressableFact`, and the struct does not become `pub`. So far the form's reading stands.
   - The variant carries `exported` and `nul_offset`, each taken from the fact in `check_geometry_and_identity`, beside `column`, which is the fact's bound name, and `detail`, which is the fact's `render()`, unchanged.
   - Sentence 1 shows when `nul_offset` is `Some`. Sentence 2 shows when `exported` is `Some`. Sentence 3 always shows. The `Display` arm does not look into `column` for U+0000.
   - The reason is the module's own rule, which I read in its comment: there is one classifying function, and no site tests a name for U+0000 or for an exported name itself. The form's reading had the message make that test a second time. That is what "the variant carries the fact" was to prevent.
   - `nul_offset` has a product caller, the `Display` arm, as `exported` has.
   - Each build gate says in so many words whether any line of the piece outside `not_addressable` tests a name for U+0000.

2. **D-5 stands as a declared corner.** The reviewer cannot say what the session tier reads as the feature ID from a file that holds its own column named `file_row_number`, and nobody else has said. The form keeps it as gap D-5 and invalidator I-5. It does not hold wording 15 out: ordinary use cannot reach the case, by the gate's reading, and the text the message replaces makes the same claim today, so the piece says nothing new there. It is not a clause found untrue, and it does not go to the human.
   - One lead for the ledger, graded S3, after v0.2: a test that settles what the session tier reads as the feature ID from such a file. If it shows the sentence untrue there, it comes to me and I bring it to the human.

3. **Amendment 1 is appended to section 11 as the reviewer wrote it, items 1 to 7, byte for byte from the report's fence.** I take its words, the source comment of item 5 among them. Under it, as Amendment 2, in your words: items 1, 2, 4 and 5 of this ruling, with its id. Where Amendment 1 item 3 sends the choice between the struct and its members to me, Amendment 2 gives item 1 above as the answer.

4. **The two mutations are taken into the form and the worker's brief: M-16b and M-17b,** as the report describes them. For M-16b, sentence 1 is written without reading `nul_offset`. Each is observed at the build commit and recorded like the eight.

5. **The ceiling of ADV-2026-12-15-07 item 23 for the wire piece is 300 changed lines, in place of 240; the 16 files stay.** The gate found the estimate tight, and items 1 and 4 add lines. The form's line in section 7 is not edited; Amendment 2 says it. An overrun of 300 is recorded as the form has it.

6. **No second form gate.** The FAIL is closed by the two amendments. The build worker goes out on the amended form. Both build gates read the build against the form with its amendments, and item 1's sentence is in each report.

7. **The twin on `release/v0.2` takes the same design.**

Work this ruling orders: two amendments to the wire form; the build in the node `strings-g-ac10-wire-refusals-13-to-20`; one lead on the ledger (item 2). No new node.
