VERDICT: PASS WITH NOTES — the numbers of KNOWN-LIMITATIONS on a rendered page at fa49f943c, reviewer: files 1 of 1, lines 5 added plus 0 removed of 5; items 103, shown under another number at the base 49, at the head 0; visible text otherwise changed no; pull requests that merge otherwise than before 0 of 3; blocking findings 0; posture (a) nothing (b) nothing (c) nothing — cut/the-numbers-of-known-limitations-on-a-rendered-page @ fa49f943c713a161c936e567009eafacb98e6878

Correctness: no finding. Evidence: no finding. Documentation: nothing that must be fixed before the merge. Two notes, N-1 and N-2.

All text below is paraphrase, except tool output in backticks.

## The five answers

**1. Are the five lines the only change? Yes.**
- The branch is one commit on BASE. Numstat is 5 and 0, on the one path.
- I took out the five lines by exact match with the form's fenced line, each with its item's number in both places. What is left equals BASE byte for byte (433,271 bytes; HEAD has 433,883).
- Control: with one letter of item 1 changed, the same comparison reports a difference.
- Each line stands at column 0, directly before the first line of items 29, 30, 64, 86 and 105. Above each is a blank line, and above that the closed comment of the item before. None lies inside an open comment or inside another item's text or note.
- There are no carriage returns in either file. BASE had 12 lines of this kind, as the form says, and HEAD has 17.

**2. Does every item show the number that the file gives it? Yes, all 103.**
- My script walked GitHub's rendered HTML and gave each item its list's start number plus its place in that list. It matched items to the file by the first 60 characters of their text, not by place. All 103 matched at both commits, with no item unmatched and no two sharing a key.
- At HEAD, 0 items show another number.
- At BASE, 49 do: 29 to 41 (13 items), 64 to 84 (21), 86 to 90 (5) and 105 to 114 (10). For example, 29 showed as 17, 64 as 63 and 105 as 89. This is the form's figure.
- The page has 16 numbered lists at BASE and 21 at HEAD. The five new ones start at 29, 30, 64, 86 and 105.
- Item 43 is not among the 103. The file writes it as a bold paragraph with the number in its text, so it shows 43 at both commits.

**3. Does the page show anything else otherwise than before? No text; a small change of spacing at two items (N-1).**
- With the item numbers left out and runs of white space counted as one, the visible text of the two pages is equal, whole (122,113 characters without spaces). No difference to list.
- No note became visible, and none of the five lines shows on the page.
- The lists inside items are the same at both commits: four bulleted lists, all nested.
- The only differences in the markup are the five list breaks and the two paragraph wrappers in N-1.

**4. Do the three open pull requests merge as they did? Yes, all three.** Each head was merged by `git merge-tree` with BASE and with HEAD.

| Pull request | Conflicts with BASE | Conflicts with HEAD | New items |
|---|---|---|---|
| 469 | 7 files | the same 7 | one, numbered 106 |
| 477 | 7 files | the same 7 | two, numbered 106 and 107 |
| 493 | none | none | none |

- The seven files are KNOWN-LIMITATIONS.md, QUICKSTART.md, ADR-028, MANUAL-WALKTHROUGH.md, the e2e README, WorkingCanvas.wiring.test.tsx and manual_walkthrough_fixtures.rs.
- In KNOWN-LIMITATIONS.md each merge has one conflict region, the same before and after. The merged file differs only by the five lines and by the commit id in the conflict marker. No new line falls inside the region.
- 493 merged with HEAD shows all 103 items under their own number. This and the cases in N-2 are counted with the custodian's script, not on GitHub. Its counts at BASE and HEAD agree with the page (49 and 0).
- Whether a new item needs such a line depends on where it goes: see N-2.

**5. The three posture sentences.**
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer: changes nothing.
- (c) What the page may call: changes nothing.

The diff is five HTML comments in one Markdown file, with no code, configuration, test or ADR.

## The checks

- `node scripts/plan/verify-cites.mjs --files KNOWN-LIMITATIONS.md` at HEAD: exit 0, PASS, 1 file.
- `node scripts/plan/verify-quotes.mjs KNOWN-LIMITATIONS.md` at HEAD: exit 0. At BASE: exit 0. The two logs are identical: 0 quotations checked, 14 ruling cites resolved. So this check says little about this file, and the byte comparison in answer 1 is what carries the point. BASE was run in a clone in my own folder.
- `node scripts/plan/verify-test-claims.mjs` at HEAD: exit 0, PASS.
- I rest on no CI run. I did not look at the pull request's CI, which the form names as the run.

## Findings

**N-1. Items 16 and 29 lose a paragraph wrapper. Does not block; no correction asked.**
- At BASE, 16 and 29 were one list with a blank line between its items, so GitHub wrapped each item's text in a paragraph. At HEAD each is a list of one, and the wrapper is gone.
- The words are the same. The space above the text of these two items can be slightly smaller. I read this in the markup and did not look at it in a browser.
- The items already preceded by such a line are not affected.

**N-2. The new items of 469 and 477, for their next taking in of main. Does not block; nothing to change here.**
- Both add an item 106, and 477 also a 107. Main already has other items 106 to 114, so theirs need new numbers in any case. That was so before this piece.
- **Numbers kept, placed before main's 106:** nine of main's items, 106 to 114, would show another number.
- **Renumbered to follow the item directly above:** for example from 115 after item 114, or from 127 after item 126. No line is needed, and every item shows its own number.
- **Renumbered with a gap to the item above:** the first new item needs the line, with its own number in both places.
- Items 36, 38 and 52, which both rewrite, keep their numbers and places.

**On the limits of this gate.** The pages were read through GitHub's contents call, which returns the rendered HTML, and not in a browser. I read no pointer to an item's number elsewhere, and the form claims none. I did not judge whether any item's sentences are true.

## Files read

- In D:/wt/kn-1227 at HEAD: the form, whole; the ruling ADV-2026-12-26-56, whole.
- KNOWN-LIMITATIONS.md at HEAD: every byte by script. By eye, the start of every line at column 0, of every inner list line and of the lines around the five places, not the full text of the items or their notes.
- KNOWN-LIMITATIONS.md at BASE, at the three pull requests' heads and at the tag v0.2.0: by script and by diff.
- The rendered page at HEAD and at BASE: by script and by diff.
- D:/wt-data/kn-1227/render-numbers.mjs, and the head of scripts/plan/verify-quotes.mjs.
- My scripts and logs are in D:/wt-data/kn-1227/r: q13.mjs, q4.sh, sim.mjs, and the clone of BASE in its subfolder b, which can be removed.

The checkout is unchanged: status empty, HEAD as given. The floor check exited 0 first and last. Nothing of mine is running.

REPORT PATH: state/consults/gates/2026-12-27-the-numbers-of-mains-known-limitations-on-a-rendered-page-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged, (7250 bytes, sha256 4ad6c23802b0ce04e2fdb1b1ba7a68c83ef4a000eaa66bd340e321b1767048e0).*
