Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-26. Item 111, one clause of its source comment, after the reviewer's narrow check at 287eca82f. The reviewer's words are taken; no further read. This ruling changes the fence of item 111 in ADV-2026-12-24-24 in this one place and leaves item 112 as fenced.

Read by me, on main at 096831fba1e7ea32e46438341dee129bf655de01: every place in the Rust files that names the tier builder's entry point or the function that writes a tier; the reader that function opens the source with; that the kernel's one call of the entry point stands inside a test; that no file of the engine, the kernel, the protocol or the shell names the footer key. Not read: the reviewer's narrow check, which is not yet on main. I rule from the custodian's account of it and compare the pair with the report on main before the merge check.

1. The finding is right. The comment says that no product code reads the footer's Arrow schema. One function of the engine opens the source with the Arrow library's own reader, and only tests call the function that leads to it.

2. The pair, in the comment of item 111, the Old found once and not in item 112.

Old, 39 bytes:

```
and no product code reads ARROW:schema;
```

New, 197 bytes:

```
and nothing the app reaches reads ARROW:schema (write_tier in engine/src/lod.rs opens the source with arrow-rs's own reader, which takes that key, but only tests call build_tiers, its entry point);
```

3. Item 111 with the pair: 5763 bytes, sha256 668a0ccde1505892d4d99e19cb9855463df0ac26b256b3cead5059442ebc8333. Both items with one empty line between them: 13333 bytes, sha256 bae04bec4bcb2962a6202bde988474ba18582c1817651e9c2722ef328ced14d6. My script gives the custodian's figures.

4. No further read. It is a correction of words in a comment, in the gate's own words, and no visible sentence changes. One commit with this one change, then the merge request.

5. Noted for the piece that first calls the tier builder from a product path: this clause is then no longer true and is corrected in that piece.

Work this ruling orders: the one commit; the reviewer's report on main with the next ledger; the merge request for pull request 478.
