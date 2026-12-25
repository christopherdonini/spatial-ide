Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-25-17. A refusal that says no CRS tells of the second `geo` key, at 72d72afc015f0139d7ea61ea4f54a8a2320e345f: the words after both build gates, mutation M11, and the way to the merge.

Read by me, on main at 799258a3681801856c73fa6f5974781b3c0be325: the custodian's joined paper, whole; of the reviewer's build gate its verdict, its checks 1, 7 and 8, its findings and its list for the advisor; of the architect's build gate its verdict, its section 6 from S-4 on, its sections 7 and 8, its findings and its list for the advisor; the form's sections 2.1, 2.4, 2.5, 2.9, 5, 7, 8 and 9; item 108 of KNOWN-LIMITATIONS with its comment lines, on main and at the head, where it is the same; the line "Last verified at" of the engine's README at the head. Not read: the code, the tests, the other sections of both gates. That each old text of the paper's section 2 stands once at the head I take on the custodian's script.

Both gates ended PASS WITH NOTES with no finding on the code. Each counts no untrue clause in S-1 to S-3, says in so many words that the other keys are read a second time only where the open is refused, and says of posture (a), (b) and (c): changes nothing. The reviewer finds the human's text in the same bytes.

1. S-4, for item 108. Sentences 1 to 3 as the form carries them; sentence 4 in the reviewer's words, which use the words of sentence 2.

Old, once in the item's second paragraph:
```
When the first key gives no reference system the app can use, the file can be refused with the message that it declares none, although another key declares one.
```
New, 456 bytes, sha256 415f9fb3d043f9709da320d3ec58d8113f22268e337224b51604d53ce066c37a:
```
When the first key gives no reference system the app can use, the file can be refused with the message that it declares none. The message then says in brackets if another key gives one for the geometry column that key names, or if another key cannot be used. It does not say which reference system that is. It is silent on a key the app can read that gives its reference system as a text, or only for a column other than the geometry column that key names.
```
The paragraph's line is then 1622 bytes with its four spaces and without its line end, sha256 7b438e0ef070a5570d67008f9bb7fc3ed709603bc3d9d8dabb2bea9b03020104.

One comment line, new, after the item's two comment lines and before the empty line, 1115 bytes with its four spaces and without its line end, sha256 8276195bf1f7a40a39c0c5fa66729066de01705dff92dd73a34885ab12777e65:
```
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words: the four sentences on the refusal that says the file declares no reference system, ruled in ADV-2026-12-25-17 (item 1) after both build gates of the form governance/forms/engine/A-REFUSAL-THAT-SAYS-NO-CRS-TELLS-OF-THE-SECOND-GEO-KEY-PREREGISTRATION.md (state/consults/gates/2026-12-25-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-build-gate-architect.md, state/consults/gates/2026-12-25-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-build-gate-reviewer.md); the last clause of the fourth is the reviewer's. What the message adds is fixed words and a count, and no text of another key. A key that gives a reference system only for a column it does not name is read as giving none (limit L6 of the form). By reading and not by a run (limit L3 of the form): at a reopen and at a Recover the shell cuts the message and each of its fields at 1,024 units, and the addition stands last in its field, so a very long version text or very large `bbox` numbers in the first key can leave the addition cut. -->
```
The comment's sentences on the cut and on limit L6 are mine, from the form's limits and the architect's note; the reviewer signs each at the read of item 6.

2. The five places of the paper's section 2.
- 2a: the architect's sentence, "It stops at the first such key, and says nothing of a key that cannot be used."
- 2b: the architect's whole comment with the reviewer's longer phrase in it, as the custodian advises. It then reads, 538 bytes, sha256 44522bd919f0d701f8296e4357ca671d73c17ea23619403893614e2247fd1b98, wrapped as the file wraps its comments:
```
Adds to a refusal "the file declares no CRS" (`CrsUndeclared`, `FormatDefaultContradicted`) that the file has other `geo` keys. Where `other` holds the record and another key gives a CRS as an object for the geometry column it names, or cannot be used, `detail` gains the count and the fact. Every other error, every case without a record, and every record with neither fact is returned as it came. Called at the three exits of `open_inner` that can return those errors; the other keys are read again only when one of the two is returned.
```
- 2c: the reviewer's three lines, as the paper gives them. They record the reviewer's own run.
- 2d: the reviewer's: the clause leaves the line "Open and admission", which then equals main's, and the reviewer's clause stands at the end of "Typed refusals", where the form's section 2.9 puts it.
- 2e: the architect's clause with the row that 2d makes true, and the commit both gates read:
```
; the Typed refusals row's refusal that tells of another `geo` key and its two pinned tests, at 72d72afc0
```
If main's line "Last verified at" has gained a clause by then, this one stands after it.

3. The sizes of the words. The form's stop is over any ceiling, and the product part stands at 91 of 100. 2a and 2b change comments in product files. The custodian counts before the commit. If the product part would pass 100, 2b falls back to the reviewer's two changes of phrase in the present comment; if it would still pass 100, the commit is not made and the count comes to me.

4. Mutation M11: so ruled. The kill stands as the worker disclosed it. The reviewer made the mutation as the test file's comment describes it and saw what section 4 predicts, and the worker's other red test is explained by how the worker made it. The closing amendment records, as class 2: that the worker's M11 was made in another way than described and turned one more test red; that the worker went on where section 7 says the piece stops; and the reviewer's run. Nothing is run again for it but `verify-mutation` after the comment of 2c.

5. The figures. No ceiling is passed, so there is no class 8: that class is for a declared budget that was exceeded, and the declared budget is the ceiling. The closing amendment gives the final figures beside the expected ones.

6. The way on, and a narrow read: yes. One commit of words, with no code line and no test line changed but the comments named here. Then `verify-mutation`. Main is taken in after dates shown, step 1, has merged. Then the suites and the reviewer's narrow read, which signs each clause of item 1's two texts, of 2b as composed and of 2e, and says that no code line changed after 72d72afc0. A clause it finds untrue comes to me.

7. The human. The draft is ADV-2026-12-25-18, with the three whole strings from the reviewer's check 7. By the form's sight 8 the piece does not merge before the human's answer is filed. It also waits for its macOS job, since it changes Rust files.

8. The architect's two lines for the form of the node on a `crs` given as a text go onto that node.

Work this ruling orders: the commit of words; `verify-mutation`; the narrow read of item 6; the closing amendment's lines of items 4 and 5; the note of item 8 on its node.
