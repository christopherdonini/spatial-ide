# The advisor's draft ADV-2026-12-20-11, for the human's approval, not the human's words and not in force: item 90's fix and what it changes in an export of the Current view

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`) and ADV-2026-12-20-10 item 4 orders (`state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-10-item-90s-two-narrow-reads-every-finding-taken-amendment-6-draft-11-replaces-09-one-short-read-by-each-gate.md`), for node `item-90-area-comparisons-a-row-whose-stored-box-holds-nan`. It replaces the withdrawn draft ADV-2026-12-20-09 (`state/consults/2026-12-20-advisor-draft-adv-2026-12-20-09-for-the-humans-approval-item-90s-change-to-what-a-current-view-export-carries-not-the-humans-words.md`). It is not in force: it holds only when the human types its approval in the custodian's session; until then the piece does not merge. It is put to the human once, by the advisor, when both gates' short reads mark every sentence of it as holding, and not at night (ADV-2026-12-20-10 items 5 and 6). One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (ADV-2026-11-26-07). The text below the rule is the advisor's file as received with that word masked: as received 2961 bytes, sha256 caae5ed2c7ebaaf9e56154a2b2b26fa3e43a2c624336c3dfa6740786b08e4377, 2026-12-20T08:14:51Z (the file's modification time); as filed below the rule 2962 bytes, sha256 d0137b19c3b6c9de2bc089c8618e1a89c0358a9ffb822f1b74a56026276b57cb.*

---

Draft for <user>'s approval.

To the custodian, 2026-12-20. On the fix for KNOWN-LIMITATIONS item 90, a feature whose stored box holds a value that is not a number, and what that fix changes in an export.

1. I take the change to the export as the piece's form declares it (`governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`, section 3, change 2, as its Amendments 2, 5 and 6 correct it):
   - It concerns a file in which the box stored for a feature has a value that is not a number as its smallest x or its smallest y.
   - Today an export of the Current view carries such a feature only when the view meets the stored box of every feature in the file, that feature's own included, a value that is not a number counting as no limit on its side. It then carries every feature of the file, such features too, whether or not the view holds them. For every other view it leaves the feature out, even when the view holds it.
   - After the fix an export of the Current view does not carry such a feature, whatever the view. So an export that carries such a feature today, of a view that holds it, does not carry it after the fix.
   - Both rest on small files of at most four row groups, written the way the piece's tests write them, and on the DuckDB the app bundles now. Files written by other programs are not tested.
   - A feature whose stored box has such a value as its largest x or its largest y is carried and left out as today. That part belongs to a later piece.
   - An export of the Whole dataset carries every such feature, before and after.
   - `publish-bundle` with `--bbox` does as the Current view, and without it as the Whole dataset. Given `--limit` as well, it carries at most that many features, the lowest ids first, in either case, so with `--bbox` a feature the fix leaves out can make room for the next id.

2. Nothing in the app says that a feature was added or left out, before or after. KNOWN-LIMITATIONS item 90 takes new words at the merge, the advisor's, and they say what item 3 below says.

3. Two bundles made from one file and one view, by the app before this piece and by the app after it, can hold different features under the same record.

4. What an export does today was run on 2026-12-20, on today's code. One such file was exported through the kernel for three views. The other cases went through the engine's area query, which the export uses, or through a statement of the same shape run outside the engine; that statement is the only way the fix's setting was tried, since the fix is not yet built. The app itself was not run. The piece's form had predicted that today an export of a view beside such a feature carries it; the piece's test of that export found that it does not, and the words above are corrected from that. The piece's tests run the export again, before and after the fix. If they show otherwise, the build stops and it comes back to me before the piece merges.
