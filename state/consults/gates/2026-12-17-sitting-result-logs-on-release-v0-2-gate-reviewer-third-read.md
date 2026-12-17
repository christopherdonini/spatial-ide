SITTING RESULT LOGS AT f1c48497, REVIEWER THIRD READ: PASS WITH NOTES; lines removed 26, added 26, outside the ruled changes 0; moved blocks 3 of 3; mark lines 2 of 2; lead lines 5 of 5; Run by fields 4 of 4; Part Z field yes; fences 69, byte equal 69; only result-log lines since B yes; findings 1

Reviewed: cut/sitting-result-logs-on-release-v0-2 @ f1c484978b196e45adb3cea7ce3b8aa47aa7453e (K3). Range K2...K3 (dbc0b42e7d10b4e9c3c2695247bb739a7248e836...f1c48497). B...K3 (fb6e881fc569f60b1c003ea44154e457545531e6...f1c48497) was read only to confirm the scope.

**Checks first** (all rc=0):
- HEAD is K3.
- `status --porcelain` is empty, before and after my runs.
- `ls-remote` gives K3 for the branch.
- `diff --numstat` K2 K3 gives 26/26 and B K3 gives 462/90. Each names only frontends/shell/MANUAL-WALKTHROUGH.md.

**My method** (r3-01): the script takes every ruled string mechanically from the filed rulings at 626e4cbf:
- -25 item 3: its three backtick spans.
- -25 item 4: its one span.
- -27 item 2: its Old and New.
- D2 (a) and (b): the second read's "Old (verbatim)" and "New, for the advisor's ruling only" spans.

It applies only those changes to K2, then compares the result with K3. The result is byte equal to K3 (390555 bytes, LF only, no CR).

## 1. Only the ruled lines: yes
- **K2...K3:** 26 lines removed and 26 added. The script matches every diff line to a ruled change. 0 lines fall outside the ruled changes, and every ruled line appears in the diff (r3-02).
- **The 26 removed lines** (all in K2):
  - 4 "Run by" lines, in Parts V, W, AA and AB.
  - V1's form: its lead line and its mark line (2).
  - The V3 mark line (1).
  - Part Z's combined field (1).
  - Z0's lead line (1).
  - The W0 block (6): lead line, text fence open, 2 fence lines, fence close, mark line.
  - The AA0 block (5): the same, with 1 fence line.
  - The AB0 block (6).
- **The 26 added lines** are the same set in their new form and place.
- **B...K3:** 90 lines removed and 462 added. 0 of them lie outside a Part's `## Result log` section. A section runs from its heading to the next `## ` heading (r3-02).

## 2. -25 item 1, the moves: 3 of 3
- **Where the blocks now stand** (K3):
  - W0: lines 2031 to 2036.
  - AA0: lines 2207 to 2211.
  - AB0: lines 2278 to 2283.
- Each block stands directly after its Part's "Last amendment read (its number)" line and directly before the W1, AA1 or AB1 lead line.
- Each fence and mark line is byte equal to K2's. Each lead line differs only by item 3's two edits: the script rebuilt K3 from exactly those edits, and the result matched.
- **Row order:** each Part's log now follows its table's order:
  - W: W0, W1 to W8, W8a, W9, W10, W10a, W11.
  - AA: AA0 to AA4.
  - AB: AB0 to AB4, AB4a, AB5 to AB11.
- **Separation** (r3-04): blocks are consecutive bullets with no blank line between them, as in the rest of the log. The only blank lines inside these logs are these:
  - the one after each log's "Fill in after running" line, in V, W, AA and AB;
  - K3 line 2080, which lies inside W8a's fence (the human's answer).
- Each log ends with one blank line before the next Part.

## 3. -25 item 2, D2 (a) and (b): 2 of 2
- V3 (2026-12-06), K3 line 1980: the Old (a) span is gone and the New (a) span is in, byte for byte.
- V1's form mark line, K3 line 1970: the Old (b) span is gone and the New (b) span is in, byte for byte.
- No other byte of either line changed. Each Old occurred exactly once in K2 (r3-02).

## 4. -25 item 3, the five lead lines: 5 of 5
- In each of W0, Z0, AA0, AB0 and V1's form, each ruled phrase occurred exactly once at K2:
  - the first phrase is removed;
  - the second is replaced by the ruling's words, byte for byte.
- No other lead line changed: the byte-equal rebuild covers this.
- **Read whole: each is true.** The fences hold answers-file lines 41 to 42 (W0), 44 to 45 (Z0), 47 (AA0), 49 to 50 (AB0) and 52 to 54 (V1's form).
  - All five come from one box-drawn table in the 2026-12-16 answers file. Its separator rows are lines 43, 46, 48 and 51.
  - Each mark line states that the table is the advisor's and that the human pasted it (ADV-2026-12-16-55 item 7, and ADV-2026-12-17-21 item 7 for V1's form, as their mark lines cite them).
  - "they" reads as the human, as "their answers" does elsewhere in the log.

## 5. -25 item 4 as limited by -27 item 2: 4 of 4
- Parts V, W, AA and AB (K3 lines 1956, 2028, 2204 and 2275) each carry exactly -25 item 4's backticked field.
- Part Z has no Run by line, at K2 or at K3.
- Parts P (degrees), R, P (points) and T keep the old field (K2 lines 1498, 1573, 1687 and 1822). That is correct: no ruling names them.

## 6. -27 item 2, Part Z's combined field: yes
- At K3 line 2144, the Old (one occurrence in K2) is replaced by the New, byte for byte. No other byte of the field changed.
- Read whole, the field is true by the filed records:
  - Its dates match its fences: both dates.
  - Z0 is the advisor's reading, done for the human (Z0's mark line, ADV-2026-12-16-55 item 7).
  - "not recorded in the filed answers" holds.
  - The Z0 line follows directly.

## 7. The fences: 69, byte equal 69
- **K2 against K3** (r3-04):
  - Both files have 69 fences inside result logs, and every one sits under a keyed lead line.
  - Keyed by row, date and occurrence, all 69 are byte equal from K2 to K3, fence marks included.
  - One key holds two fences at both commits: T6(e), KNOWN-LIMITATIONS items 31 to 33, 37 and 38 (2026-12-06).
- **r3-01's one FAIL line is my script's fault**, not the file's. It keyed fences by row and date only, so that pair collapsed (68 of 69). r3-03 replaces that check.
- **Against the answers file:** every fence dated 2026-12-16 (19 of 19) is byte equal to the answers-file lines its lead line names (626e4cbf). That includes:
  - W0: lines 41 to 42 (K3 fence at line 2032);
  - AA0: line 47 (line 2208);
  - AB0: lines 49 to 50 (line 2279);
  - Z0 and V1's form (r3-02).

## 8. Posture (ADV-2026-11-29-06)
- **(a) docs/09: changes nothing.** Only result-log lines of a markdown walkthrough change between B and K3. K2...K3 moves and rewords record lines, and every fence is byte unchanged.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** No code file differs from B.
- **(c) What the page may call: changes nothing.** No page code differs from B.
- **(d) Integration binaries: changes nothing.**
  - At K3, git grep finds no code that reads the walkthrough (`include_str`, `readFile` or `readFileSync` naming it: 0 matches).
  - The code files that name it (e2e scripts, publish.rs, two shell sources, the kernel fixture test, MANIFEST.json) do so only in comments or data strings. That matches the second read.
  - K2...K3 is net zero lines, and it moves lines only inside Parts V to AB.
  - The worktree's scripts/plan/verify-cites.mjs at K3 prints "verify:cites PASS" (log r3-06, rc=0). Its one walkthrough advisory is the line-898 cite, outside the diff, as at K2.

## Findings

**N1. Documentation, not blocking, for the advisor's ruling.** Part V, V3 (2026-12-06), K3 line 1980.
- What goes wrong: D2 (a) changed "your" to "the custodian's", but the next sentence keeps the ruling's "you", and the second read named that word as unresolved too. In the walkthrough, "you" is the operator, so a reader can take the read as the human's.
- My reading that this "you" is the custodian in ADV-2026-12-07-06 item 12 is paraphrase. It rests on the second read's statement about that item's "your", and I did not read that ruling.
- Old (verbatim): `The read you have is set against KNOWN-LIMITATIONS item 39 in the daily batch:`
- New, for the advisor's ruling only, because the mark line is bound to its ruling's words: `The custodian's read is set against KNOWN-LIMITATIONS item 39 in the daily batch:`
- This is not the human's wording. It is a ruling's words.

No Correctness or Evidence findings.

## Script files (folder D:/wt-data/sitlogs-v02-1217/r3)
| File | What it is | Size (bytes) | sha256 |
|---|---|---|---|
| r3-01.mjs | rebuild of K3 from K2 and the ruled strings; diff classification; B...K3 scope; fences; answers; order | 13388 | ead687d5d923e4b148597d2c1ad777a8ee636228eb83a29a1816a09a0388107a |
| r3-02.txt | r3-01's output | 5021 | 9be7263afd1c690ea73ef11aca64f8e46815d9c9275f83859a83087a2037754b |
| r3-03.mjs | fences keyed by occurrence; blank lines in the V, W, Z, AA and AB logs | 2655 | 2a1d2d61abd683cf1f809132515e90c4ad6a5baf510312e332c10314594cbb03 |
| r3-04.txt | r3-03's output | 881 | 2e4fad298d3ea1aff25e0c43b623aff43160068cd767a2bb278bc287b9442cc6 |
| r3-05.txt | git grep of walkthrough line cites at K3 | 154319 | b939e0f7bd6c565f642c5c83db7a5ee32279614c46ebc33a77afe18b5ce8a79e |
| r3-06.log | the citation check at K3 | 55308 | e598df7ac563aeb24823e66e14ac91218c5c26de5a185f119120585e91e7a4b7 |

## Files read
All read by `git -C D:/wt/sitlogs-v02 show`:
- At B, K2 and K3: frontends/shell/MANUAL-WALKTHROUGH.md.
- At K3: scripts/plan/verify-cites.mjs (a grep of its root handling only), plus git grep at K3.
- At 626e4cbf:
  - the -25 and -27 rulings, whole;
  - the second read: its lines 135 to 220 (D1, D2 and the notes) and its section headings;
  - the 2026-12-16 answers file: lines 1 to 12 and 36 to 56 by eye, and all lines by script.

## Paths needed and not given
The filing of ADV-2026-12-07-06, to confirm N1's reading of "you".

## Departures
1. One command began with a stray `cd /d 2>/dev/null;` (it printed nothing) before listing my folder. Another ran node after `cd` into my own folder. Neither read or wrote anything outside my folder and the worktree.
2. One grep printed more than the tool shows, and the tool saved a copy. I cut the output and ran it again from my own r3-05.txt. I did not open the saved copy.
3. r3-01's fence-count check failed by my script's own keying (see 7). r3-03 re-ran it correctly. The FAIL line stays in r3-02 as written.
4. I ran the citation check (optional in the brief) in the foreground, with the 600000 ms limit.

state/consults/gates/2026-12-17-sitting-result-logs-on-release-v0-2-gate-reviewer-third-read.md

No call was refused.
