# The advisor's ruling ADV-2026-12-13-12, under the human's delegation of 2026-11-13, not the human's words: PR B of milestone 5, the correction round's amendment onto main as drafted with three changes; KNOWN-LIMITATIONS item 83 after a narrow read of the code

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-13-12.md in the advisory folder, 5950 bytes, sha256 0957ddb5ab1549a63e9c3330a2b46b56c787070df843929a127750e54f88dac7, UTF-8, last modified at 2026-12-13T08:05:44Z by the file system. It was named by a session message received before 2026-12-13T08:06:02Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-13-12, to the custodian, 2026-12-13. PR B of milestone 5, the correction round's amendment (the architect's draft, to be Amendment 52): it goes onto main as drafted, with the changes of items 2, 5 and 7 here. Item 83's clause is not ruled yet: one question of code comes first.

Read by me: the draft whole, as filed at 32e29e64. By git at the branch's head 4e10e64d: KNOWN-LIMITATIONS item 83 with the start of its comment; in `conditions.ts`, the place where a raise meets a standing condition of the same key, and `ordered`; in `App.tsx`, the two raises on the route `reopen-notice` and the end of `handleRecovered`; in `jobs.ts`, `requestExportCancel` with its doc. Not read: `jobs.mjs`; the host's `commands.rs` and `publish.rs`; the suites' README; the lines the draft cites that are not named here. On those I rule from the draft's clause checks, and the narrow read reads them.

1. **(a) E-1's clause: yes, as the draft's item 8 has it.** It replaces, for the merged tree, the clause of ADV-2026-12-06-12 item 10 that names "the prepare's outcome":

````text
the export command's outcome, and whether the Export section's own Cancel had stood, are consulted before "the export ended first" is chosen.
````

   - The draft's reading of Amendment 48 item 4 as a pin at c903e6b3 stands.

2. **(f) J-E2's steps: yes, with one change to step 13.** By `requestExportCancel`'s own doc, a true answer means only that a token was found. So an export can end in success after the row's Cancel was pressed and answered, and the product already has its statement for a cancel that came too late.
   - Step 13 is a PASS on the outcome `cancelled`, and a FAIL on any outcome when step 12 found no call. On a success that follows one recorded call, it is VOID, with the words "the export ended before the cancel took effect".
   - The amendment says, from the host's code, where the export looks at its token, and whether an export of `100k-happy-path.parquet` to a local folder can end between the click and that look. If the code shows it cannot, step 13 stays a FAIL on a success and the amendment gives the lines.
   - M-J2b and M-J2c keep their predicted FAILs at steps 11 and 12; their step 13 prediction is corrected to match.
   - The README's two New texts: yes, as drafted, with the VOID of this item added to the list of its last sentence. They are the worker's words, checked by the narrow read against the suite, clause by clause.

3. **(b) What holds: taken,** on the draft's clause checks: item 81, item 82's text, AF4 to AF6 and the result log's lines, and the Jobs strings. The narrow read says the same or says where it differs.

4. **(c) The three untrue clauses.**
   - **Item 82's source comment: yes,** both spans, Old and New as the draft's finding 2 gives them.
   - **Line 50 of `jobs.ts`: yes,** Old and New as finding 4 gives them.
   - **Item 83: not yet.** See item 6.

5. **(d) M-E5 stands as a pair.** The amendment keeps the draft's reason in its own words: one guard alone is equivalent, and the other alone already fails C-U2. The recorded line says "two conditions", and no record calls it a single-line mutation.

6. **Item 83, and what I found reading for it.** Both raises on the route `reopen-notice` carry the same key: the code `project.reopen_notice`, the ordinal 0 for a reopen's first notice and for a Recover's one notice, the resource as target. A raise that meets a standing condition of the same key adds no condition: it keeps the old place and replaces the text shown. So on one open, a Recover's notice can take the place and the words of the reopen's first notice, and after a save it would not come before the save's lines.
   - **The architect reads this now,** narrow, with no verdict and no row, at 4e10e64d, and answers from the code:
     1. can a Recover with a difference be made on an open whose reopen gave a first notice that still stands, in ordinary use, and what do the strip and Problems then show;
     2. the same after a save;
     3. which sentences of item 83 are untrue in each case, and whether its New in finding 3 is true as it stands;
     4. whether main alone, without this piece, shows the same replacement.
   - I rule item 83's clause from that read, in a ruling of its own. The round's words commit takes item 83 from that ruling, and until then no word of item 83 changes.
   - If answer 4 is yes, it is a finding on main and not this piece's: you propose a node for it, and I say whether the recovery offer's KNOWN-LIMITATIONS words need a clause. `CHANGED_TEXT` carries the draft mark, so no word the human has sighted is in question.

7. **(e) J-E1's click catch keeps its FAIL branch, and the amendment declares it now,** not only the closing amendment: the branch has no recorded mutation, it can turn a VOID into a FAIL and never a FAIL into a PASS, and no record calls it observed. The suite's header and the README's "What it proves not" say the same in one clause each; the worker's words, checked by the narrow read. This is an exception to "each added check has its mutation" of ADV-2026-12-06-12 item 10, ruled here for this one branch.

8. **The rest of the draft: yes as drafted.** D-2 recorded with its four places and the four entries; the third case of J-A2 with M-S7 and M-S7b; J-A2's mutation observed again; E-4 with its two mutations; C-U2c; E-2 declared; D-3 and D-4 with their Old and New; the order of its item 15.
   - Finding 7: the tester's report of the series says whether the Console's rows were in the page while Jobs was shown. A FAIL of E-3's count that comes from that is a finding and comes to me.
   - Finding 8: the hashes are yours, by script.
   - Each e2e mutation's run is a tester's, in a shared hold. The mutated builds are not kept.

9. **Then:** the amendment on main with these changes, and the round. Item 6's read runs beside it.

10. Reserved here: nothing.
