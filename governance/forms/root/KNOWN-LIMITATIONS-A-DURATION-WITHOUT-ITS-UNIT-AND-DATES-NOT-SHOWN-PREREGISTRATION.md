# KNOWN-LIMITATIONS.md on main: a duration without its unit, and dates, times of day and timestamps not shown (known-limitations-a-duration-without-its-unit-and-dates-not-shown), five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 714fcac7bea1bac86d4b4c5044a6262ca11953dd. Everything below is paraphrase. The ruling is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: ADV-2026-12-24-15 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-15-two-limitation-items-a-duration-without-its-unit-and-dates-not-shown-the-final-words.md`), whose item 2 gives both items whole and whose item 4 gives the piece its form, its lane and its gate; ADV-2026-12-24-11 items 3 and 6, which ordered the drafts.

Scope: one file, `KNOWN-LIMITATIONS.md`, on main alone. At most 14 lines added and none removed, by git's count at the build head.

Change: the two items of the ruling's item 2 go at the end of the section for main, the duration's first, by a script that takes them from the filed ruling at their sizes and hashes. The two open numbers are filled with the next free numbers on main when the piece is made, set together; the script prints them. Nothing is typed and no other byte changes.

Tests+mutation: no test reads the items, and none is added; no mutation is named. The script prints each of its comparisons, the change undone among them. The gate is the reviewer's alone, narrow, at the head (the ruling's item 4): each of the two phrases of the ruling's item 3 is true or not; the rest equals the two fences but for the two numbers; the numbers are the next free ones and each cross-reference between the two items and to items 3, 9, 58, 59 and 104 names the item it means; the three posture sentences. A phrase found untrue goes to the advisor before the merge request.

Out-of-scope: every other item, item 46 among them (the ruling's item 5); the quickstart, the walkthrough and the wording of any refusal (its item 7); `release/v0.2` (its item 6). No code, ADR, CRS, persistence, wire or seam; no security surface (docs/09, ADR-019 and ADR-020, the page's calls and `capabilities/`, all unchanged); no figure of docs/08 is claimed.

## Amendment 1, 2026-12-24 (class 1, a post-result amendment: written after the results of the tester's runs 1 to 5 were seen, and before the gate)

ADV-2026-12-24-24 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-24-the-two-limitation-items-on-durations-and-on-dates-fenced-again-whole.md`) fences both items again, whole, and replaces the two fences of ADV-2026-12-24-15, because the tester's runs 1 to 5 showed that dates and times stored as plain whole numbers behave as the duration does. Three lines of this form read with it:

- **Change:** the two items are the two fences of the new ruling, byte for byte at their sizes and hashes. Nothing is filled in: the numbers 111 and 112 stand in the fences, since the larger window took 110 at its merge. If another item takes 111 first, the ruling's item 7 holds.
- **Tests+mutation:** the reviewer's narrow check says that the two items equal the two fences and that every other line is main's; it signs the clause of the ruling's item 2 (a timestamp with a time zone counts in UTC whatever the zone) against the Arrow format's own text, or says that it could not; and it gives the three posture sentences. The two phrases of ADV-2026-12-24-15 item 3 are signed already, by the reviewer's read of the changed words.
- **Scope:** unchanged. 13 lines added, none removed, at 287eca82f90361302eb778d407c3eab4db670476, which also takes main in at 096831fba.

## Amendment 2, 2026-12-24 (after the gate; class 3: one clause of a source comment)

The reviewer's narrow check at 287eca82f is PASS WITH NOTES, with one finding in the source comment of item 111. ADV-2026-12-24-26 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-26-one-clause-in-the-source-comment-of-item-111.md`) takes the reviewer's words and orders no further read. The fence of item 111 is changed in that one place: 5763 bytes, sha256 668a0ccde1505892d4d99e19cb9855463df0ac26b256b3cead5059442ebc8333. Item 112 stays as fenced. The one commit is bf23dea1220ff33f962450ad656c8615739ce4c8; a script put the pair in and checked both hashes. No visible sentence changes.

## Amendment 3, 2026-12-24 (main taken in, by the standing rule of ADV-2026-12-12-25 item 8)

Pull request 466 changed KNOWN-LIMITATIONS.md after the branch was cut. Main at 764d3ff1354ad0eca5e5a031d9ffe492ab3227ae was merged into the branch by git alone, with no conflict and no hand edit, as f291e6442e216a30d9c1db276979a95899ce35f2. The reviewer read the merge narrowly, a PASS with no finding: `state/consults/gates/2026-12-24-known-limitations-a-duration-without-its-unit-and-dates-not-shown-main-taken-in-after-466-narrow-reviewer.md`. The two items are unchanged, and the numbers 111 and 112 stand.

## Amendment 4, 2026-12-24 (the closing amendment, references only)

1. Pull request 478 was merged at `2b025fd5f8099ee463084bbc71ff5d0cdb8eaa27`, head `f291e6442e216a30d9c1db276979a95899ce35f2`; the merge check is `state/consults/merge-checks/PR-478-f291e6442e21.md`.
2. The Scope line holds: one file, 13 lines added and none removed against main at the merge base. The numbers 111 and 112 stand.
3. No other promise of this form is open.
