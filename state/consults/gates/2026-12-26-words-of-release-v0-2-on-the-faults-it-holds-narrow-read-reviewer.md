VERDICT: PASS WITH NOTES — v0.2, the words on the faults it holds, narrow read at a671a9772, reviewer: only documents yes; fenced texts 13 of 13 once, as ruled; other lines changed 0; the human's texts the same yes; unsigned clauses true 7 of 7; sentences beside them that read untrue 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/v0-2-the-words-on-the-faults-it-holds @ a671a97729ccb57ff5a16e9e76a07949ae62a2a1, against 87a21f463e61c46b0f6d321403766a881bedea76. One commit, clean tree.

**Correctness:** none. **Evidence:** none.
**Documentation:** one, D-1, under point 5. It is older than this piece, does not block, and needs the advisor's word on where it goes.

"Other lines changed 0" means no word outside the fences. Beside the texts there are three empty lines, and one line of QUICKSTART.md broken in two.

## 1. Only documents: yes

| File | Added | Removed | Sum | Bytes at the head | sha256, first 12 |
|---|---|---|---|---|---|
| KNOWN-LIMITATIONS.md | 62 | 3 | 65 | 359770 | f8dd1315f74a |
| QUICKSTART.md | 7 | 2 | 9 | 12034 | 48e17ca41583 |
| frontends/shell/MANUAL-WALKTHROUGH.md | 1 | 1 | 2 | 426066 | 6208cb761805 |
| all | 70 | 6 | **76 of 80** | | |

- There is no fourth file and no mode change.
- `git diff --stat` over `engine`, `kernel` and `frontends/shell/src` prints nothing. No code, test, ADR, form or app string changes.

## 2. Every fenced text stands once

The paper is 32176 bytes, sha256 8e46f35b7eef…, as ordered. It holds 13 fences with 14 blanks, and each fence has the size and hash that the paper gives. The table shows them with ADV-2026-12-26-53 filled in.

| Text | Bytes, filled | sha256, first 12 | Ids | File | Found at head | At base |
|---|---|---|---|---|---|---|
| items 117, 118 | 7577 | e7948ad0f52a | 2 | KNOWN-LIMITATIONS.md | 1 | 0 |
| items 119 to 126 | 14318 | 05e0beacfe44 | 8 | same | 1 | 0 |
| item 7, paragraph | 147 | b47c2bf92a86 | 0 | same | 1 | 0 |
| item 7, comment | 156 | 4efb2e9c6695 | 1 | same | 1 | 0 |
| item 64, line | 375 | 31fe75677c41 | 0 | same | 1 | 0 |
| item 64, comment | 215 | db896d3fc8fb | 1 | same | 1 | 0 |
| item 68, line | 2576 | 844ce90634f4 | 0 | same | 1 | 0 |
| item 68, comment | 240 | 998c7016575f | 1 | same | 1 | 0 |
| item 97, line | 1006 | c4eba8ae8ad8 | 0 | same | 1 | 0 |
| item 97, comment | 221 | 395e3ad9c5f3 | 1 | same | 1 | 0 |
| quickstart, section 3 | 258 | a1d49437b252 | 0 | QUICKSTART.md | 1 | 0 |
| quickstart, section 2 | 143 | a6a0a18556a9 | 0 | same | 1 | 0 |
| row K3, sentence | 305 | f4c2b22e4ed8 | 0 | MANUAL-WALKTHROUGH.md | 1 | 0 |

- **Ids:** 14 at the head, 0 at the base. No blank is left.
- **Rebuilt from the base:** the script puts these texts into the base and gets each of the three files. For KNOWN-LIMITATIONS.md and QUICKSTART.md the result equals the head byte for byte. In the walkthrough exactly one line differs, K3, and it is rebuilt the same way with its cells kept.
- **The broken line of QUICKSTART.md:** joined with one space, it is the base's own line with the ruled sentence in it.
- **Line ends:** LF only, one final newline in each file.

## 3. The signings are what stands

- **The pairs, by script:** I took all 19 OLD and NEW strings from the two signings. Every OLD stands 0 times. Every NEW stands once, or twice where the pair says "once in each".
- **Drafts plus pairs against the paper:** items 119 to 126 are the same to the byte. In 117 and 118 three things are left over. One is "by", which both signers agreed to. The other two are the change from "6e7ac25e" to "87a21f463", once in each comment.
- **No code file changed since the second signing,** which was made at the base of this range. So its clauses still hold.

**The texts nobody signed, 7 clauses, all true at this head**

| Clause | Shown by |
|---|---|
| comment under 64: the words it quotes are those of the line | equal to the run put in, by script |
| they are the advisor's, ruled in ADV-2026-12-26-53 | its item 3 |
| not the human's | the same item |
| item 118's comment says where the code does this | its passage on a Cancel during the first load, `relinquishClearPending` |
| read at 87a21f463 (comment under 64) | code read again; see below |
| "read at 87a21f463", comment of 117 | the second signing read its symbols there |
| the same, comment of 118 | the same |

**The code of item 64, read by me,** in residency/candidateArmSession.ts:
- `relinquishFill` sets `relinquishClearPending`.
- The `onTerminal` in `issueUntiledQuery` plans the shown view only while that is false.
- A move before the load has ended returns at "no-frame", before the line that clears it. So the end of the load still plans nothing. This is also the second case of item 118.

**The rulings that the new comments name:** I read ADV-2026-12-26-45 item 5, which the second signing had not opened, and -48 items 1 and 2, -50 item 4 and -33 items 10 and 11. Each says what the comments say.

**Files and symbols:** every file the new comments name exists, the records in main's tree. All 48 pairs of file and symbol I searched for are defined in the file named.

**Read again by sample, each true:** `geo_from_kv`, `acquire`, `applyFilter`, `reissueUnrestricted`, `read_line`, both `push_part`, `hasHeadroom`, and the type rule in attributes.rs.

## 4. The human's texts: the same

| Item | Base lines | Same to the byte | Changed |
|---|---|---|---|
| 7 | 10 | 10 | 0 |
| 64 | 3 | 2 | 1, with one run of words put in |
| 68 | 4 | 3 | 1, the same |
| 97 | 4 | 3 | 1, the same |

In 64, 68 and 97 nothing is taken out, and the run put in is the ruled words alone. The older comments under them are untouched.

## 5. The numbers

- Items 116 to 126 each show under their own number.
- 103 items at the head, no number twice.
- Each item that a new line names exists: 7, 31, 53, 56, 68, 97, 98, 101, 102, 104, 105, 107 and 117 to 126. Item 42, named by the column-0 lines, does too.
- No markdown renderer is in the allowed trees. This is by a script that applies the CommonMark list rules.

**D-1. Many older items show under another number on a rendered page, and new words point to some of them. Does not block.**
- **What:** a list continues its count and ignores a later item's own number. So 29 shows as 17, 30 to 41 one lower, 64 to 77 one lower, 88 as 77, and 91 to 103 thirteen lower. Item 97 shows as 84, 101 as 88, 102 as 89.
- **Why here:** the advice in items 119 to 122 sends the reader to "item 101", and items 117, 122 and 125 point to 97, 102 and 31. On GitHub no item shows the number 101. In the raw file every pointer is right.
- **Not made by this piece:** the base has the same fault. The case of item 29 is in the gate report of 2026-10-12 on Current view.
- **Repair:** one comment line at column 0 directly before each of items 29, 30, 64, 88 and 91, as item 42 has it. With `<n>` the item's number:
  `<!-- A line at column 0, so that item <n> starts its own list and renders as <n> (as for item 42, PR #215 gate 1, D-2). -->`
  Laid in by script, no item shows a wrong number.
- **Where:** five lines make 81 of this form's 80, so they do not fit here. The advisor can place them in the next commit of words on the branch before the tag, or leave them. No sentence of the human's is touched.

## 6. Beside the new words: none reads untrue

I read QUICKSTART.md whole. In KNOWN-LIMITATIONS.md I read the header and items 1 to 3, 7, 9, 39, 53 to 56, 58, 60, 61, 64, 67, 68, 85, 95, 97, 98, 101, 102, 104 to 107, 110 and 116, in whole or in part. In the walkthrough I read K1 to K3, L1 to L4, L6 and M7. The rest was by search.

- **The header of KNOWN-LIMITATIONS.md** says that a paragraph whose first words name v0.2.0 is what holds. The new paragraph under item 7 has that form.
- **Item 56** says the code is shown by name for a first look. That holds beside 126: the first refusal shows it, and only the second goes to the session log alone.
- **Item 53** agrees with 120, items 98 and 107 with 117, and item 102 with 122.
- **QUICKSTART.md section 4** says "**Clear** returns to the whole file" (verbatim). Item 126 tells the case where a Clear is refused. That is a how-to beside a named exception, not an untruth. No pair is owed.
- **QUICKSTART.md section 2** on `covering.bbox` tells less than item 101. The second signing names it already.
- **Rows K3 and L6:** true with the new note.

## 7. The advice does no harm

| Item | Advice | Harm |
|---|---|---|
| 117 | move well away, stop, move back | none |
| 118 | press Cancel again; move again | none |
| 119 to 122 | have the file written again | none; each names a usable `covering.bbox`, and 121 also one time zone and one way of writing |
| 123 | check for an entry that stands twice, or pick a definition of the app's own | none; "if your data uses it" guards it |
| 124, 125 | none given | — |
| 126 | wait a little, then move or apply again | none |

## 8. Not tagged, not released

A search of the new words for released, tagged, will be, soon, next release, next version, fixed, faster, slower, seconds, minutes and percent finds nothing. "Repairs" stands twice, for repairs already made. The visible dates are of runs, or an example of how to write a date. There is no promise and no speed.

## 9. Posture

Posture (a), docs/09: changes nothing.
Posture (b), how the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
Posture (c), what the page may call, its commands and `capabilities/`: changes nothing.

## 10. The cite check

`node scripts/plan/verify-cites.mjs` in the worktree, in the background with `timeout 900`: **exit 0**. Its last line, verbatim: `verify:cites PASS — every rooted (in-tree) path:line reference across 3910 file(s) resolves. (265 loose reference(s) advised above.)`

## Outputs of the scripts

All in D:/wt-data/words2-narrow-1226/r, each script with its log.

| Script | Exit | Says |
|---|---|---|
| fences.mjs | **1** | every line OK but one; see departure 1 |
| item7.mjs | 0 | the tables of points 4 and 5 |
| pairs.mjs | 0 | the pairs of point 3 |
| symbols.mjs | 0 | files, symbols, words, and the numbers with five lines put in |
| cites.log | 0 | point 10 |

## Departures

1. **fences.mjs ended with FAILED 1, by a fault of my own check.** Its line on item 7 compared the added part without the empty line before it. Its output, verbatim: `BAD  item 7 own text and comment the same to the byte  2556 78208e191372`. I did not edit it. The same script's rebuild of the whole file equals the head byte for byte, and item7.mjs finds all 10 lines of item 7 the same.
2. One print was longer than the tool shows. I ran it again in smaller parts and did not open the saved copy.
3. Nothing was built, no app was started, no test suite ran, and no file of the worktree changed.

REPORT PATH: state/consults/gates/2026-12-26-words-of-release-v0-2-on-the-faults-it-holds-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. The custodian counted the numbers of its note D-1 by a script of its own, which finds the same items under another number, and none once the five lines stand.**
