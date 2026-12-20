# The advisor's draft ADV-2026-12-20-09, for the human's approval, not the human's words and not in force: item 90's fix and what it changes in an export of the Current view

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`) and ADV-2026-12-20-08 item 4 orders (`state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-08-item-90s-trial-run-taken-amendment-5-records-the-reason-and-six-tests-the-design-kept-draft-09-replaces-05.md`), for node `item-90-area-comparisons-a-row-whose-stored-box-holds-nan`. It replaces the withdrawn draft ADV-2026-12-20-05 (`state/consults/2026-12-20-advisor-draft-adv-2026-12-20-05-for-the-humans-approval-item-90s-change-to-what-a-current-view-export-carries-not-the-humans-words.md`). It is not in force: it holds only when the human types its approval in the custodian's session; until then the piece does not merge. It is not put to the human before both gates' narrow reads have marked each of its sentences as holding; a sentence marked otherwise brings a new draft id (ADV-2026-12-20-08 items 4 to 6). One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (ADV-2026-11-26-07). The text below the rule is the advisor's file as received with that word masked: as received 2566 bytes, sha256 35fe7757702ff7a45c8fa2dae0f9eeb157e94873fe002e8a38e55b347b9c6e8a, 2026-12-20T06:59:02Z (the file's modification time); as filed below the rule 2567 bytes, sha256 81d0fc7f5bd6509b6f027efb8f8dbeed43c0d61d18619b513ecfa7500ed96371.*

---

Draft for <user>'s approval.

To the custodian, 2026-12-20. On the fix for KNOWN-LIMITATIONS item 90, a feature whose stored box holds a value that is not a number, and what that fix changes in an export.

1. I take the change to the export as the piece's form declares it (`governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`, section 3, change 2, as its Amendments 2 and 5 correct it):
   - It concerns a file in which the box stored for a feature has a value that is not a number as its smallest x or its smallest y.
   - Today an export of the Current view carries such a feature only when the view meets the stored box of every other feature in the file. It then carries every feature of the file, that one too, whether or not the view holds it. For every other view it leaves the feature out, even when the view holds it.
   - After the fix an export of the Current view does not carry such a feature, whatever the view. So an export that carries such a feature today, of a view that holds it, does not carry it after the fix.
   - Both hold for files written the way the piece's tests and trial runs write them. Files written by other programs are not tested.
   - A feature whose stored box has such a value as its largest x or its largest y is carried and left out as today. That part belongs to a later piece.
   - An export of the Whole dataset carries every such feature, before and after.
   - `publish-bundle` with `--bbox` does as the Current view, and without it as the Whole dataset. Given `--limit` as well, it carries at most that many features, the lowest ids first, in either case, so with `--bbox` a feature the fix leaves out can make room for the next id.

2. Nothing in the app says that a feature was added or left out, before or after. KNOWN-LIMITATIONS says it, in the advisor's words at the merge.

3. Two bundles made from one file and one view, by the app before this piece and by the app after it, can hold different features under the same record.

4. What an export does today was run on 2026-12-20, on today's code. One such file was exported through the kernel for three views. The other cases went through the engine's area query, which the export uses. The app itself was not run. The piece's first test had expected an export of a view beside such a feature to carry it, and the export did not; the words above are corrected from that. The piece's tests run the export again, before and after the fix. If they show otherwise, the build stops and it comes back to me before the piece merges.

---

*Custodian's note (2026-12-20): WITHDRAWN. This draft was never put to the human. The advisor withdrew it by ADV-2026-12-20-10 item 4 (`state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-10-item-90s-two-narrow-reads-every-finding-taken-amendment-6-draft-11-replaces-09-one-short-read-by-each-gate.md`): both gates' narrow reads of Amendments 4 and 5 (`state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect-3.md` and `state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-reviewer-3.md`) marked sentences of it otherwise than holds, and draft ADV-2026-12-20-11 (`state/consults/2026-12-20-advisor-draft-adv-2026-12-20-11-for-the-humans-approval-item-90s-change-to-what-a-current-view-export-carries-not-the-humans-words.md`) replaces it. An approval naming ADV-2026-12-20-09, -05 or -02, if one is ever typed, goes to the advisor before anything is done on it (ADV-2026-12-20-10 item 4). The text above this note is unchanged.*
