Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-21-22, written 2026-12-21 at 09:26Z. Strings group G-VI: the form's path in my two fences was wrong. Fences A2 and B2 below replace fences A and B of ADV-2026-12-21-08; the rest of that ruling stands.

Read by me: by git on main at 00d97914b06d020bae9a45bee633b9503cf87955, the names of the forms under the engine's folder, where the form of this piece is the one named in the fences below and no file has the name my fences gave; my own file of ADV-2026-12-21-08, which holds the wrong path twice, once in each fence; the pull request's head, 3e4356bd54b4713a9acda086ab0b7babf2a8c9a5, still a draft. Not read: the two build gate reports, which are not on main yet.

1. The fault is mine. I took the path from the architect's draft, written before the form had a file, and did not check it when the form was committed. Both build gates found it.

2. Fence A2 is fence A and fence B2 is fence B, each with the one path replaced by the form's real path and no other byte changed. A script made them from the filed fences and checked that putting the old path back gives the old fence.

3. The same build worker makes one commit: the path replaced in the walkthrough's dated note and in the comment under KNOWN-LIMITATIONS item 31, by script from this ruling. It then runs the form's byte check again for these two texts, against fences A2 and B2. A DIFFER stops it and comes to me; the check is not edited.

4. The reviewer gives that commit a narrow read: the two places equal fences A2 and B2 byte for byte, by its own comparison, and nothing else changed beyond item 5.

5. The architect's finding on the kept recorded-mutation paragraph in the engine's test goes the way the rules already give a comment that is not the human's wording: the worker applies the gate's own words in the same commit, with no further gate, and the pull request's body lists them. I do not rule its words; I read them in the filed report at the merge check.

6. An amendment to the form records that the two texts follow fences A2 and B2 of this ruling in place of A and B. It is yours to write, and no line above it is edited.

7. Both gate reports are filed before the worker starts.

Fence A2: 1 line, 1645 bytes with the last line feed, sha256 a975ca217eed88e68fa9d647e0e64c90b09b385d1bbb2ee1eaf1aadb8a2f863f.

````text
**Dated note, <the build commit's date, date -u +%F> (strings group G-VI, `governance/forms/engine/STRINGS-G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-FULL-PREREGISTRATION.md`; appended under this result log, not edited into S4, P7 or T6).** From that piece's merge, three of the strings that rows S4, P7 and T6 read as `[P6 placeholder]` text carry wordings and no mark: the mixed-kinds detail (`engine/src/geoarrow.rs`, `mixed_kinds_detail`, in place of `MIXED_KINDS_DRAFT`) is the human's wording from their sitting answers, block (vi), for a file that declares `["Polygon","Point"]` or `["Polygon","LineString"]` in that order, and the advisor's pattern (ADV-2026-12-18-52 item 2) for any other set that mixes kinds; `UnexpectedEncodingError` (`frontends/shell/src/canvas/decodeBatch.ts`) is the human's two sentences followed by one sentence of the advisor's that lists the five encodings the shell reads (ADV-2026-12-18-52 item 3); and `PickCeilingExceeded` (`frontends/shell/src/canvas/limits.ts`) is the human's two sentences. The Point row refusal for a NaN coordinate already reads in N6's words, from piece `strings-g-n2-n2-to-n6-and-the-extent-row`. The other row refusals of `engine/src/wkb.rs` that P7(c) and T6(d) name keep their `[P6 placeholder]` mark: the human kept their words at the sitting, and lifting the mark is a piece of its own (ADV-2026-12-18-52 item 5). The other strings S4 names are not changed by that piece. So, on a build after that merge, the detail of P7(b) and T6(b) does not start with `[P6 placeholder]`: it is the wording above, after the `geo metadata: ` prefix. None of these wordings is on `release/v0.2`.
````

Fence B2: 1 line, 824 bytes with the last line feed, sha256 3270564b6f84e6b29bc22b1237937e82cfaf6c1f887ddeb42bbfe0896933f4c6.

````text
Of the operator strings it describes, from strings group G-VI (governance/forms/engine/STRINGS-G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-FULL-PREREGISTRATION.md) the mixed-kind detail is the human's wording at their sitting (block (vi), P7(b) and T6(b)) for a file that declares `["Polygon","Point"]` or `["Polygon","LineString"]` in that order, and the advisor's pattern (ADV-2026-12-18-52 item 2) for any other set that mixes kinds; the empty Point's refusal is N6's wording (ADV-2026-12-18-52 item 1); the refusal for a type outside the readable set is ADR-034 Decision 4's sighted wording; and the `engine/src/wkb.rs` refusals for a row of a type the encoding does not read and for a line with fewer than two positions are still `[P6 placeholder]` text, which the human kept at their sitting (block (vi), P7(c) and T6(d)).
````

Work this ruling orders: the worker's one commit and the check again; the reviewer's narrow read; the form's amendment.
