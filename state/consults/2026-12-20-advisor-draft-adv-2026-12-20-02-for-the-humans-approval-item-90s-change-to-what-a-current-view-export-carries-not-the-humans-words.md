# The advisor's draft ADV-2026-12-20-02, for the human's approval, not the human's words and not in force: item 90's fix and what it changes in an export of the Current view

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`) and ADV-2026-12-20-01 item 4 orders (`state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-01-item-90s-form-committed-now-amendment-1-rules-its-three-open-points-the-export-draft-filed.md`), for node `item-90-area-comparisons-a-row-whose-stored-box-holds-nan`. It is not in force: it holds only when the human types its approval in the custodian's session; until then the piece does not merge, and the advisor brings it to the human. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (ADV-2026-11-26-07). The text below the rule is the advisor's file as received with that word masked: as received 1703 bytes, sha256 b92cec4033d2a0660d96aa2390e760f8c76682d7ecf8477a74fe4cf0ce2bea57, 2026-12-20T01:23:48Z (the file's modification time); as filed below the rule 1704 bytes, sha256 3e6ae6534d98cf2f9ff54e713dd1895fc985d969ee0d563f105771059fb2fd0c.*

---

Draft for <user>'s approval.

To the custodian, 2026-12-20. On the fix for KNOWN-LIMITATIONS item 90, a feature whose stored box holds a value that is not a number, and what that fix changes in an export.

1. I take the change to the export as the piece's form declares it (`governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`, section 3, change 2):
   - It concerns a file in which the box stored for a feature has a value that is not a number as its smallest x or its smallest y.
   - Today an export of the Current view can carry such a feature though the view does not hold it, or leave it out though the view holds it. Which of the two happens depends on the view, on the feature's other stored values and on the other features in the file.
   - After the fix an export of the Current view never carries such a feature, whatever the view.
   - A feature whose stored box has such a value as its largest x or its largest y is carried and left out as today. That part belongs to a later piece.
   - An export of the Whole dataset carries every such feature, before and after.
   - `publish-bundle` with `--bbox` does as the Current view, and without it as the Whole dataset.

2. Nothing in the app says that a feature was added or left out, before or after. KNOWN-LIMITATIONS says it, in the advisor's words at the merge.

3. Two bundles made from one file and one view, by the app before this piece and by the app after it, can hold different features under the same record.

4. What an export does today is read from the code; no export of such a file has been run. The piece's tests run one. If they show otherwise, it comes back to me before the piece merges.

---

*Custodian's note (2026-12-20): WITHDRAWN. This draft was never put to the human. The advisor withdrew it by ADV-2026-12-20-04 item 5 (`state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-04-item-90s-form-gates-every-finding-taken-in-one-amendment-2-draft-02-withdrawn-draft-05-replaces-it.md`), the two form gates, attempt 1, having marked four of its sentences, and draft ADV-2026-12-20-05 (`state/consults/2026-12-20-advisor-draft-adv-2026-12-20-05-for-the-humans-approval-item-90s-change-to-what-a-current-view-export-carries-not-the-humans-words.md`) replaces it. An approval of ADV-2026-12-20-02, if one is ever typed, goes to the advisor before anything is done on it (ADV-2026-12-20-04 item 5). The text above this note is unchanged.*
