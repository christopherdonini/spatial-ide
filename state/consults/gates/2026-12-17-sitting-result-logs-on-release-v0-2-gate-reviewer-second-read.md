SITTING RESULT LOGS AT dbc0b42e, REVIEWER SECOND NARROW READ: PASS WITH NOTES; rows 58; answer fences 69; byte equal 69 of 69; no-answer lines 11; marks as ruled 68 of 68; F1-F7 taken 7 of 7; only result-log lines yes; findings 2; cut/sitting-result-logs-on-release-v0-2 @ dbc0b42e7d10b4e9c3c2695247bb739a7248e836

**Verdict:** PASS WITH NOTES. There are no Correctness or Evidence findings. The two findings are Documentation, and each is to be dealt with before the merge, as each says.

**Checks first.** All returned rc=0:
- HEAD prints K2.
- porcelain is empty, at the start and again at the end.
- ls-remote prints K2.
- `diff --numstat B K2` names only frontends/shell/MANUAL-WALKTHROUGH.md (462 lines added, 90 removed). K1 to K2 also names only that file (438 added, 139 removed).

**Source key** (both files read at 3681ad7e):
- A = state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md, 108 lines, no CR.
- Bf = state/directives/2026-12-16-the-humans-answers-at-the-sitting-of-2026-12-16-r1-and-the-rows-left-of-block-vi.md, 56 lines, no CR.
- The walkthrough at K2 has 2420 lines and no CR.
- Line numbers below are K2's, written as "K2 line n".

## 1. Only result-log lines: yes
Script r2-01-check.mjs, output r2-02-check-out.txt.
- 90 lines were removed and 462 added. Every one lies inside a `## Result log` section, counted from that heading to the next heading, with fences tracked. Zero lines fall outside.
- With the changed lines taken out, B and K2 are byte-equal: 1958 lines each.
- No line inside a fence starts with `#`.
- 9 Parts are touched: P (degrees), R, P (points), T, V, W, Z, AA and AB.
- The 462 added lines are:
  - 32 filled fields;
  - 69 lead lines;
  - 69 fence openers and 69 fence closers;
  - 144 fence body lines;
  - 68 mark lines;
  - 11 "not asked" lines.
  - No other kind of line, and no blank line.
- The 90 removed lines are the empty template fields.

## 2. The one question: yes, every answer
Script r2-01, with tampered controls in r2-04 and their output in r2-05. The controls showed that a range shifted by one line, or one changed byte, reads false.
- Every lead line has item 1's form: the row, the date, "line a" or "lines a to b", and "byte for byte between the fence marks:".
- Every fence starts in column 1 and is three backticks plus `text`. The longest backtick run inside any fence is 1, so a 3-backtick fence is right.
- The bodies are whole source lines with blank lines and leading spaces kept: R1 (12-16) keeps its leading space, and so does W0.
- Every fence is followed by its mark line. The one exception is T6(e), which has two runs: two lead lines and fences, then one mark.
- No added line outside a fence says "verbatim".
- No row has item 2's second form ("asked at the sitting; the filed answers hold no line for it."). Every row that block (vi)'s table asks has a line in A or Bf; the 2026-12-07 table's list of rows with no answer is all answered on 12-16, apart from V4 to V6.
- The third form ("not asked") stands on 11 lines: 8 rows (P1, P2, T1, T2, T4, V4, V5, V6) and 3 sub-fields (the P2, T2 and T4 verdict fields).

Every row of the table below is "byte equal yes, lines whole yes, nothing added yes".

| Row | Part | Date | Source lines |
|---|---|---|---|
| P1 | P (degrees) | 12-06 | A 29 |
| R1 | R | 12-06 | A 102-108 |
| R1 | R | 12-16 | Bf 7-11 |
| P3 | P (points) | 12-06 | A 8 |
| P4 | P (points) | 12-06 | A 9-10 |
| P5 | P (points) | 12-06 | A 11-15 |
| P6 | P (points) | 12-06 | A 16-27 |
| P6 | P (points) | 12-16 | Bf 15-30 |
| P7(a) | P (points) | 12-06 | A 35 |
| P7(b) | P (points) | 12-06 | A 37-40 |
| P7(c) | P (points) | 12-06 | A 47-51 |
| P7(d), KL 31-36 | P (points) | 12-06 | A 56-61 |
| T3 | T | 12-06 | A 31 |
| T5 | T | 12-06 | A 32-33 |
| T6(a) | T | 12-06 | A 35 |
| T6(b) | T | 12-06 | A 37-40 |
| T6(c) | T | 12-06 | A 42-45 |
| T6(d) | T | 12-06 | A 47-51 |
| T6(e), run 1 | T | 12-06 | A 56-58 |
| T6(e), run 2 | T | 12-06 | A 62-63 |
| T6(c) | T | 12-16 | Bf 31-32 |
| V1 | V | 12-16 | Bf 14 |
| V1's form | V | 12-16 | Bf 52-54 |
| V2 | V | 12-06 | A 66 |
| V3 | V | 12-06 | A 67 |
| W1 | W | 12-16 | Bf 37 |
| W2 | W | 12-06 | A 69 |
| W3 | W | 12-06 | A 70 |
| W4 | W | 12-06 | A 71 |
| W5 | W | 12-06 | A 72 |
| W6 | W | 12-06 | A 73 |
| W7 | W | 12-06 | A 74 |
| W8 | W | 12-06 | A 75 |
| W8a | W | 12-06 | A 76-78 |
| W9 | W | 12-06 | A 79 |
| W10 | W | 12-06 | A 80 |
| W10a | W | 12-06 | A 81 |
| W11 | W | 12-06 | A 82 |
| W0 | W | 12-16 | Bf 41-42 |
| Z0 | Z | 12-16 | Bf 44-45 |
| Z1 | Z | 12-06 | A 83 |
| Z1 | Z | 12-16 | Bf 33 |
| Z2 | Z | 12-16 | Bf 34 |
| Z3 | Z | 12-06 | A 84 |
| Z3 | Z | 12-16 | Bf 35 |
| Z4 | Z | 12-06 | A 85 |
| Z4 | Z | 12-16 | Bf 38 |
| AA1 | AA | 12-16 | Bf 39 |
| AA2 | AA | 12-06 | A 87 |
| AA2 | AA | 12-16 | Bf 39 |
| AA3 | AA | 12-06 | A 88 |
| AA3 | AA | 12-16 | Bf 39 |
| AA4 | AA | 12-06 | A 88 |
| AA4 | AA | 12-16 | Bf 39 |
| AA0 | AA | 12-16 | Bf 47 |
| AB1 | AB | 12-06 | A 90 |
| AB2 | AB | 12-06 | A 91 |
| AB3 | AB | 12-06 | A 92 |
| AB4 | AB | 12-06 | A 93 |
| AB4a | AB | 12-06 | A 94 |
| AB5 | AB | 12-06 | A 95 |
| AB6 | AB | 12-06 | A 96 |
| AB7 | AB | 12-06 | A 97 |
| AB8 | AB | 12-06 | A 98 |
| AB9 | AB | 12-06 | A 99 |
| AB10 | AB | 12-06 | A 100 |
| AB11 | AB | 12-06 | A 100 |
| AB11 | AB | 12-16 | Bf 37 |
| AB0 | AB | 12-16 | Bf 49-50 |

Answers shared by rows, or split into runs (my reading):
- **One answer for two rows.** P7(a) and T6(a) share A 35; P7(b) and T6(b) share A 37-40; P7(c) and T6(d) share A 47-51. In each case the heading line names both rows, and each row's log holds the whole lines, as item 1 says.
- **One line for several rows.** Bf 39 serves AA1 to AA4, A 88 serves AA3 and AA4, A 100 serves AB10 and AB11, and Bf 37 serves W1 and AB11. Each row's log holds the whole line, as item 1 says.
- **Runs about their own items.** P7(d) takes A 56-61, KNOWN-LIMITATIONS items 31-36. T6(e) takes A 56-58 and 62-63, items 31-33, 37 and 38, which is exactly what row T6(e) names. A 54-55 (the link line and the column header) are left out; they belong to the pasted table, not to a row.
- **Rows of a pasted table.** W0, Z0, AA0, AB0 and V1's form each take only their own rows of that table. The separator lines (Bf 43, 46, 48 and 51) are left out.

## 3. The marks: 68 of 68 mark lines, 88 of 88 segments as ruled
Script r2-01 checked that each segment's words, split at ": ", occur in the ruling and item it cites, with bold removed. Then I read every line.
- **Qualifiers kept.** The four marks of F2 now keep the ruling's qualifier, in the reviewer's New words: P6 (12-06) at K2 line 1728, T3 at line 1832, Z1 (12-06) at line 2155 and Z1 (12-16) at line 2160.
- **Z1 (12-06).** It opens with ADV-2026-12-17-23 item 5's words byte for byte, before the F2 words.
- **R1 (12-16).** Line 1595 is ADV-2026-12-17-23 item 7's mark byte for byte. The sentence on the operator gate is absent: a count of 0.
- **The four sentences ADV-2026-12-17-21 replaced** are absent from K2: P6 "with the code the row names…", AA3/AA4 "no longer a deviation…", AB11 "The human saw them…", and Z3 "the notice was not read; the reader…". Each counts 0. "is closed as the row's own wording" also counts 0.
- **The replacements are in place:**
  - P6 (12-16) at line 1748, ADV-2026-12-17-21 item 2;
  - Z3 (12-16) at line 2175, item 3;
  - AA1 to AA4 (12-16) at lines 2211 to 2241, item 4;
  - AB11 (12-16) at line 2342, item 5;
  - Z4 (12-16) at line 2185, item 6.
- **"By the advisor's reading"** appears on exactly 4 lines:
  - P6 (12-16), item 2;
  - Z3 (12-16), item 3;
  - AB11 (12-16), item 5;
  - Z1 (12-06), inside ADV-2026-12-17-23 item 5's own words.
  - These are the places where a ruling rests the mark on the advisor's reading, and there are no others.
- **Nothing is given as seen by the human that their answer does not hold.** One wording risk remains, in D2.

How a mark line keeping a ruling's first-person words reads now (my reading):
- **"me", "my" and "I" now read as the advisor's.** This covers P6 (12-16), V1's form, W0, Z0, AA0, AB0, Z3 (12-16) and AB11 (12-16), because each line opens "the advisor's mark:". F6 is closed.
- **P6 (12-16)** reads "by my reading" and then ", by the advisor's reading". That is doubled, but correct.
- **"our"** in R1 (12-06), "lost to our own preparation", reads as the project's, and ADV-2026-12-07-01 item 2 makes it true.
- **"your" and "you"** in V3 (line 1980) do not resolve: see D2. The phrase "those four" in V1's form (line 1970) has no antecedent in Part V: see D2.

The filled fields:
- **Date run.** Each Part's dates match the dates of its fences:
  - P (degrees): 12-06 only.
  - P (points), T, V, W, Z, AA and AB: both dates.
  - Part R (line 1572) has F3's New byte for byte. That matches ADV-2026-12-07-01 item 2 ("R1 is not sat"). The R1 (12-06) fence is the human's account of the lost attempt.
- **Run by "the human, at the sitting".** This is true for the rows the human sat. W0, Z0, AA0, AB0 and V1's form were read by the advisor (ADV-2026-12-16-55 item 7), and their mark lines say so. This is a note, not a finding.
- **Build/commit "not recorded in the filed answers".** True: neither file names a build.
- **Last amendment read.**
  - Parts V, W, AA and AB (lines 1958, 2030, 2206 and 2277) carry F7's New byte for byte.
  - Parts P (points) and T (lines 1689 and 1824) carry "not recorded in the filed answers", as F7 gives.
  - Part R (line 1575) carries the same words. F7 did not name Part R (it was empty at K1 too). The words are true: neither file gives a figure for R. This is consistent with F7's words for P and T.
  - Part Z (line 2144) is unchanged from K1.

## 4. Coverage: nothing left out wrongly, nothing put in wrongly
- **Every row of every touched Part's table has its line.** The script found none missing and none extra in all 9 Parts.
- **V4, V5 and V6** (lines 1981 to 1983) take item 2's third form. That is right by ADV-2026-12-17-23 item 3. So do P1 and P2 (points) at lines 1690 to 1692, and T1, T2 and T4 at lines 1825 to 1827 and 1833 to 1834.
- **Item 40 (A 64) and the Reset line (A 7)** have no line. That is right by ADV-2026-12-17-23 item 4, and no added line names either.
- **V1's form** (line 1964, Bf 52-54) is in the log, with ADV-2026-12-17-21 item 7 and ADV-2026-12-16-55 item 7. That is right. It stands directly after V1; it is not a row, so item 2's ordering does not reach it.
- **The rows the advisor read for the human:**
  - Z0 stands first in Part Z, in the rows' order.
  - W0, AA0 and AB0 stand last in their Parts, which is not in the rows' order: see D1.
- **Bf 56 ("Sitting should be done")** has no line. That is right: it is not a row.
- **Marks citing other rulings:** none. Every segment cites ADV-2026-12-07-01, -05, -06, ADV-2026-12-16-55, ADV-2026-12-17-21 or ADV-2026-12-17-23.

## 5. The first read's findings: 7 of 7 taken
- **F1:** yes. All 69 fences are whole lines and byte-equal (r2-02, FENCE lines).
- **F2:** yes. K2 lines 1728, 1832, 2155 and 2160.
- **F3:** yes. K2 line 1572.
- **F4:** yes. No added line names item 40; Part W's log runs from line 2027 to line 2103.
- **F5:** yes. Lines 1981 to 1983, plus P1, P2, T1, T2 and T4 as listed in section 4.
- **F6:** yes. All 68 mark lines read "the advisor's mark:".
- **F7:** yes. Lines 1689, 1824, 1958, 2030, 2206 and 2277. No row field stays empty: all removed template fields are replaced, and r2-02 shows no unclassified added line.

## 6. Personal matter: none in the changed lines
- The T6(c) (12-06) path is masked as `<user>`, as filed.
- The other paths, the session-log names and the folder names are not personal.
- I did not read lines outside the diff for this question.

## 7. Posture (ADV-2026-11-29-06)
- **(a) docs/09: changes nothing.** Only result-log lines of a markdown file change, and the fences carry paths exactly as filed, with the user masked.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** No code changes.
- **(c) What the page may call: changes nothing.** No page code changes.
- **(d) Integration binaries: changes nothing.** I ran git grep at K2. Every code-file mention of the walkthrough is a comment or a data string: e2e comments, a doc comment in publish.rs, a doc comment in the kernel fixture generator, and MANIFEST.json evidence that cites walkthrough lines 933 to 935. Those three lines lie above the first hunk at 1497 and do not move. Nothing reads the file.
- **The citation check** (the worktree's scripts/plan/verify-cites.mjs at K2, log r2-03) printed "verify:cites PASS". Its one walkthrough advisory is at line 898, outside the diff.

## Findings

**D1. Documentation, not blocking, must-fix before the merge.** Parts W, AA and AB, rows W0, AA0 and AB0.
- What goes wrong: ADV-2026-12-17-23 item 2 says a row with no field of its own is "added in the rows' order". W0, AA0 and AB0 are the first rows of their tables (Part W's table starts at line 2008), but their lines stand last.
- Old: they stand last in each log:
  - W0: lines 2098 to 2103, after W11;
  - AA0: lines 2242 to 2246, after AA4;
  - AB0: lines 2343 to 2348, after AB0's neighbour AB11.
- New: move each block (its lead line, fence and mark line), bytes unchanged, to directly after its Part's "Last amendment read" field (after lines 2030, 2206 and 2277) and before W1, AA1 and AB1. The fields' words "on the … line below" stay true.
- If the advisor reads the "Last amendment read" field as these rows' own field, the advisor may rule the present place acceptable instead.

**D2. Documentation, not blocking, to the advisor.** Ruling words read out of context in the public walkthrough.
- **(a) Part V, V3 (12-06), line 1980.**
  - Old (verbatim): `By your message the code asks for data only when the map grows past the area last asked for.`
  - What goes wrong: in ADV-2026-12-07-06 item 12, "your" is the custodian. In the walkthrough, "you" is the operator throughout, so a reader can take the code claim as the human's message. The human's V3 answer (A 67) does not hold it.
  - New, for the advisor's ruling only (ADV-2026-12-17-21 item 8 binds a mark to its ruling's words): `By the custodian's message the code asks for data only when the map grows past the area last asked for.`
- **(b) Part V, V1's form, line 1970.**
  - Old (verbatim): `The answers' fragment on V1's form is of the same kind as those four: read by me, the figure 6.`
  - What goes wrong: "those four" (and "them" in the next segment) has no antecedent in Part V.
  - New, for the advisor's ruling only: `The answers' fragment on V1's form is of the same kind as the four reading rows W0, Z0, AA0 and AB0: read by me, the figure 6.`
- Neither line is the human's wording.

Notes (not findings):
- **Lead lines on rows the advisor read.** The lead lines of W0, Z0, AA0, AB0 and V1's form say "the human's answer". That is true of the lines (the human pasted them), and each mark line says the table is the advisor's (ADV-2026-12-16-55 item 7). Item 1 gives the lead line's form with no exception.
- **Run by.** "Run by" in Parts V, W, Z, AA and AB does not name the advisor's reading of the X0 rows. The X0 lines carry that.
- **Rendering inside the fences.** W1 and AB11 (12-16) keep the human's closing backslash, and `<name>` and `<user>` stand inside fences. A renderer shows fence content as literal text, so the first read's rendering concern no longer applies.

## Files
In D:/wt-data/sitlogs-v02-1217/r2, by size in bytes and sha256:
- r2-01-check.mjs: 12248 bytes, ae4be859e23dde597f47de2fc3670468ca5c73fd10d4bde44abaa755ee455422 (written by a quoted here-document).
- r2-02-check-out.txt: 22952 bytes, 994f7c22dbac00bb269f423a2ce1ae07d21eae5f277269f3a30c2f40398f31fe.
- r2-03-verify-cites-out.txt: 55308 bytes, e598df7ac563aeb24823e66e14ac91218c5c26de5a185f119120585e91e7a4b7.
- r2-04-controls.mjs: 1596 bytes, a945a37a1c07647ec83b84f8bde9892e6a231aad1545cd97f33f5a0e1fa775cd (written by a quoted here-document).
- r2-05-controls-out.txt: 164 bytes, d79abf3ecac1be71e46c7682a23eadd75f779cd4934a151bdb90638b50b3a6ae.

Files read, all by `git -C D:/wt/sitlogs-v02 show`:
- At B, K1 and K2: the walkthrough.
- At K2: scripts/plan/verify-cites.mjs (a grep for how it finds the root), and a git grep for the walkthrough's name.
- At 3681ad7e:
  - ADV-2026-12-17-23, ADV-2026-12-17-21 and ADV-2026-11-26-10, whole;
  - ADV-2026-12-07-01, -05 and -06, and ADV-2026-12-16-55, whole;
  - the first narrow read, whole;
  - both answers files, whole;
  - the sitting script: its heading list, Blocks (iv) to (vi), and section 5's headings;
  - the two evidence-reader tables: their row lines, by grep.

Paths needed and not given: none.

## Departures from the brief
- I used cd into my own folder in two calls: to run r2-01, and to list sizes and hashes.
- The outputs r2-02, r2-03 and r2-05 were written by shell redirect, not by a here-document.
- One read-only listing of the worktree's walkthrough lines 2010 to 2360 was too large for the tool's display. The harness saved it under <profile>'s Claude project tool-results folder, and I opened that file once with Read. It holds only my own command's output; it is not a transcript or a background task's output.
- The first line has the branch and commit appended, as my definition requires.
- I read the two evidence-reader tables by grep for their row lines, not whole.

state/consults/gates/2026-12-17-sitting-result-logs-on-release-v0-2-gate-reviewer-second-read.md

No call was refused.
