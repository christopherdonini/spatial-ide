# KNOWN-LIMITATIONS.md on main: a first load that fails, screen readers, and item 107 as it grows (known-limitations-a-failed-first-load-screen-readers-and-item-107-as-it-grows), five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Everything below is paraphrase. The texts and the rulings are the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: ADV-2026-12-24-33 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-33-three-limitation-texts-fenced-together.md`), which fences the three texts and two pairs in item 56 and orders the piece (items 4 to 10); ADV-2026-12-24-18 item 5 and ADV-2026-12-24-14 item 6, which ordered the texts.

Scope: one file, `KNOWN-LIMITATIONS.md`, on main alone, cut after pull request 478 has merged, since the new items follow the two it brings. At most 24 lines added and 5 removed, by git's count at the build head.

Change: a script takes every text out of the ruling's file at its size and hash; nothing is typed. Item 107 is replaced whole, main's text first compared with the size and hash the ruling gives. Items 113 and 114 go in at the end of the section for main, 113 first, one empty line before each. In item 56 one clause of the text points to item 113, and one sentence at the end of the comment names the ruling. If another piece has taken 113 or 114 first, the script puts in the next two free numbers, in the two items, in item 107's pointer and in both pairs of item 56, as the ruling's item 9 has it. Item 31 is not touched.

Tests+mutation: no test reads the items, and none is added; no mutation is named. The script prints each of its comparisons, the change undone among them. The gate is the reviewer's alone, narrow, at the head: the texts equal the fences and every other line of the file is main's; each clause of the three comments of the ruling's item 8 is signed or named as one that cannot be; the numbers and every cross-reference; whether pull request 466 makes a clause of item 113 untrue; the three posture sentences. It is the later verdict on the finding F1 of the reviewer's read of item 107's draft. A clause found untrue goes to the advisor before the merge request.

Out-of-scope: every other item, item 31 and its wording among them; `release/v0.2`; the repair of the three untrue sentences after a failed first load, which replaces three points of item 113 and one sentence of item 107 in its own pull request (ADV-2026-12-24-32 item 2, ADV-2026-12-24-33 item 12). No code, ADR, CRS, persistence, wire or seam; no security surface (docs/09, ADR-019 and ADR-020, the page's calls and `capabilities/`, all unchanged); no figure of docs/08 is claimed.

## Amendment 1, 2026-12-24 (the closing amendment, references only)

1. Pull request 483 was merged at `83bf0bba037a2d13e83f45d71a6acd380819b2a7`, head `a6e0e9ef8876408e1c92ebe01872020f69e29f95`; the merge check is `state/consults/merge-checks/PR-483-a6e0e9ef8876.md`.
2. The Scope line holds: one file, 19 lines added and 5 removed against main at the merge base.
3. The reviewer's gate, PASS WITH NOTES at 800654a0d, gave five corrections, all in item 113 and its comment. ADV-2026-12-24-43 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-43-the-three-limitation-texts-the-five-corrections-of-item-113.md`) rules them, six pairs in item 113 alone, and commit a6e0e9ef8 holds them. Items 107 and 114 stand as ADV-2026-12-24-33 fences them.
4. The numbers 113 and 114 were free at the merge. No other promise of this form is open.
