# KNOWN-LIMITATIONS.md on main: item 39 gains the sentence on Colour by, and the first sentence of the larger window's item follows it (known-limitations-item-39-gains-the-colour-by-sentence), five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 3b097c24ebf7c35dc3a9c16f359fe414ce7f2a66. Everything below is paraphrase. The sentence of item 39 is the human's by the approval of ADV-2026-12-24-02; the rulings are the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: the human's message approving ADV-2026-12-24-02 (`state/directives/2026-12-24-the-humans-message-adv-2026-12-24-02-approved.md`), whose approved draft (`state/consults/2026-12-24-advisor-draft-adv-2026-12-24-02-for-the-humans-approval-item-39-gains-one-sentence-not-the-humans-words.md`) gives item 39 whole; ADV-2026-12-24-21 items 13 to 15, which make the piece and its two commits; ADV-2026-12-24-22 item 3 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-22-the-larger-window-two-source-comments-and-the-first-sentence-of-item-110.md`), which fences the second.

Scope: one file, `KNOWN-LIMITATIONS.md`, on main alone, after the pull request of the larger window has merged, since the second commit changes an item that it brings. At most 4 lines added and 4 removed, by git's count at the build head.

Change: the first commit makes item 39 the approved text, byte for byte, taken by script from the approved draft at its size and hash, and adds one sentence to the item's comment that names the approval. The second takes out of the first sentence of the larger window's item the example that item 39 now names, by the ruling's Old and New, each found once and the paragraph's hash checked before and after; and adds to that item's comment the two cases the reviewer named, as read and not run, with the ruling's id. Nothing is typed into an item's text and no other byte changes.

Tests+mutation: no test reads the items, and none is added; no mutation is named. The script prints each of its comparisons, the change undone among them. The gate is the reviewer's alone, narrow, at the head: item 39 equals the approved draft's fence; the paragraph equals the ruling's; each of the two comment sentences is true against the code and the records; every other line of the file is main's; the three posture sentences.

Out-of-scope: every other item; `release/v0.2`, whose item 39 does not gain the sentence and whose later twin keeps the paragraph as it was fenced (ADV-2026-12-24-21 item 15, ADV-2026-12-24-22 item 4); the piece that would make a larger map ask by itself. No code, ADR, CRS, persistence, wire or seam; no security surface (docs/09, ADR-019 and ADR-020, the page's calls and `capabilities/`, all unchanged); no figure of docs/08 is claimed.

## Amendment 1, 2026-12-24 (the closing amendment, references only)

1. Pull request 480 was merged at `214af36f96c80408f59e087b3fa559ce34ffe05f`, head `27f0f090dd09b1ec79c62a62de56259ce7bf33e2`; the merge check is `state/consults/merge-checks/PR-480-27f0f090dd09.md`.
2. The Scope line holds: one file, four lines added and four removed against main at the merge base.
3. No other promise of this form is open.
