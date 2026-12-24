Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-59. A refusal that says no CRS tells of the second `geo` key: the one ruling after both form gates. The form may be committed with it. No code before pull request 481 has merged and an amendment names the base.

Read by me, on main at b49a7190c156639d8c9bb87f88d59e656c9a50a0: the custodian's joined paper, whole; the form's draft in its header, its sections 2.1, 2.4, 2.5, 8 and 9; the architect's form gate in its topics 8 and 9 and its list for the advisor; the reviewer's form gate in its topics 3, 8 and 9 and its list for the advisor. Not read: the form's other sections; the 23 pairs one by one, which I take on the custodian's account that each is found once.

Both gates ended PASS WITH NOTES with no redesign. Both find the human's text of 2026-10-10 unchanged by a byte, with the addition inside its brackets, and both say posture (a), (b) and (c): changes nothing.

1. The pairs. All thirteen of the reviewer and all ten of the architect are taken, but A8, which falls with item 2. At the four shared places, as the joined paper proposes: C1 in the joined words; R3 for the falsifier; R6 for the first row of section 2.7, with the architect's sentence "While it runs, the first refusal stays." in limit L7; the five limits L5 to L9 as the paper has them. R4 stands, and A7's note keeps its first half.

2. The three additions. They are mine under the delegation, inside a text of the human's, and they come before the human in one draft before the merge (item 6).

   S-1, the reviewer's words, 56 bytes, sha256 11ed8af91a499dac2df4028552cbe33b50a9cae93231de772c5f243670241f8f:

```
; the file has {n} `geo` keys and only the first is used
```

   S-2, the architect's words, 104 bytes, sha256 d373381fa254d713799c489a1a56ce181cdb9db20a22693d1f8c18e594f8297c:

```
; at least one other gives a CRS, for the geometry column named in that key, which can be another column
```

   S-3, the reviewer's words, 79 bytes, sha256 029653d1f621df892cc8f0d574e1e2a28edfa165091dc1ec72cc38403b72edb7:

```
; at least one other cannot be used, and it is not known whether it gives a CRS
```

   My reasons. "Only the first counts" reads like a rule of the format, as the architect finds, and "this engine" is a word the user does not have; "is used" says what happens. S-2 in the longer words guards the case where the other key's CRS belongs to another column, so that nobody types it for this one; it states a fact and gives no advice. S-3 without "may" is true of an empty key too. The two whole strings for a file of two keys are then:

```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first is used; at least one other gives a CRS, for the geometry column named in that key, which can be another column). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```

```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first is used; at least one other cannot be used, and it is not known whether it gives a CRS). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```

   The fences of section 2.5, its clause table, claim C2, the words of test E6 and the rows of section 2.1 follow these words before the form is committed. Both build gates say of every clause, for each case of section 2.1, whether it is true.

3. S-4, for the limitations: the architect's words, as the proposal the form carries. The reviewer's last clause is not true of a key that gives its CRS as a text and cannot be used, as the custodian reads it. I fence the item after the build gates, when its number and its text on main are known.

```
When the first key gives no reference system the app can use, the file can be refused with the message that it declares none. The message then says in brackets if another key gives one for the geometry column that key names, or if another key cannot be used. It does not say which reference system that is. It is silent on a key the app can read that gives its reference system as a text, or only for another column.
```

4. The six questions. Limits L6 and L7: yes, both, and no code for L6 here. The second refusal goes into the human's draft, for sight, with no question of its own. The draft says beside the strings that the opening words, the file declares no CRS, stay and are contradicted by the addition in the same message, and that the second and third addition can stand together where the file has three keys. Sizes: R13. The line for both build gates, that the other keys are read a second time only where the open is refused: yes, each says it in so many words. Section 6: "`cargo fmt` as CI runs it, and `clippy` on the crates touched, compared with the base".

5. The custodian's two records: the node's line on the human, and the one sentence on the node of L1. Yes to both.

6. The human's look. The draft goes to them once, after the build gates have signed every clause against the built code, so that they are not asked twice. The merge waits for their answer, as section 8 of the form has it. The gates and the build do not wait.

Work this ruling orders: the form brought up to date with items 1 to 4 and committed; after pull request 481 has merged, the amendment that names the base, and the build.
