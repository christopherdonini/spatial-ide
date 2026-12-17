SITTING RESULT LOGS AT 983869bc, REVIEWER NARROW READ: FAIL; row lines 72; byte equal 49 of 69; no-answer lines 3; marks as ruled 84 of 88; only result-log lines yes; findings 7; cut/sitting-result-logs-on-release-v0-2 @ 983869bc1af5fc04cb2375eacde94f73ea006d3e

Range: B = fb6e881fc569f60b1c003ea44154e457545531e6, K = 983869bc1af5fc04cb2375eacde94f73ea006d3e. The checks first: HEAD prints K, porcelain is empty, ls-remote prints K, and numstat names only frontends/shell/MANUAL-WALKTHROUGH.md (98 lines added, 25 removed). All rc=0.

## 1. Only result-log lines: yes
Script r-02-q1.mjs, output in r-03-q1-out.txt.
- 25 lines removed (the empty Date run, Run by and Build/commit fields) and 98 lines added.
- None of them falls outside a `## Result log` section, counted from that heading to the next heading.
- With the changed lines taken out, the rest of B and K is byte-equal (2024 lines each).
- 9 Parts are touched: P (degrees), R, P (points), T, V, W, Z, AA and AB.
- The 98 added lines are 25 filled fields, 72 row lines (69 with an answer and 3 with none) and 1 blank line, inside Part P (points)'s log.

## 2. The one question (ADV-2026-11-26-10 item 2)
Script r-04-q2.mjs, output in r-05-q2-out.txt.
- 49 of the 69 answer lines are byte-equal to one whole line of the filed answers.
- 20 are not byte-equal:
  - 19 are runs of consecutive source lines. Each line break became " / ", and 9 blank lines were dropped across them.
  - 1 (T6(e)) joins source lines that are not next to each other, with no elision mark.
- Each of the 3 rows with no answer (V4, V5, V6) says so.

Source key: A = state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md. Bf = state/directives/2026-12-16-the-humans-answers-at-the-sitting-of-2026-12-16-r1-and-the-rows-left-of-block-vi.md. Both are read at b27b3eab, and line numbers are of the whole file.

| Row | Part | Date | Source, lines | Byte equal | Nothing added |
|---|---|---|---|---|---|
| P1 | P (degrees) | 12-06 | A 29 | yes | yes |
| R1 | R | 12-06 | A 102 to 108 | no | no |
| R1 | R | 12-16 | Bf 7 to 11 | no | no |
| P3 | P (points) | 12-06 | A 8 | yes | yes |
| P4 | P (points) | 12-06 | A 9 to 10 | no | no |
| P5 | P (points) | 12-06 | A 11 to 15 | no | no |
| P6 | P (points) | 12-06 | A 16 to 27 | no | no |
| P7(a) | P (points) | 12-06 | A 35 | yes | yes |
| P7(b) | P (points) | 12-06 | A 37 to 40 | no | no |
| P7(c) | P (points) | 12-06 | A 47 to 51 | no | no |
| P7(d), items 31 to 36 | P (points) | 12-06 | A 56 to 61 | no | no |
| P6 | P (points) | 12-16 | Bf 15 to 30 | no | no |
| T3 | T | 12-06 | A 31 | yes | yes |
| T5 | T | 12-06 | A 32 to 33 | no | no |
| T6(a) | T | 12-06 | A 35 | yes | yes |
| T6(b) | T | 12-06 | A 37 to 40 | no | no |
| T6(c) | T | 12-06 | A 42 to 45 | no | no |
| T6(d) | T | 12-06 | A 47 to 51 | no | no |
| T6(e), items 31 to 33, 37, 38 | T | 12-06 | A 56 to 58 and 62 to 63 | no | no |
| T6(c) | T | 12-16 | Bf 31 to 32 | no | no |
| V2 | V | 12-06 | A 66 | yes | yes |
| V3 | V | 12-06 | A 67 | yes | yes |
| V1 | V | 12-16 | Bf 14 | yes | yes |
| V1's form | V | 12-16 | Bf 52 to 54 | no | no |
| V4, V5, V6 | V | both | none ("no answer was given") | n/a | yes |
| W2, W3, W4, W5, W6, W7, W8 | W | 12-06 | A 69, 70, 71, 72, 73, 74, 75 | yes | yes |
| W8a | W | 12-06 | A 76 to 78 | no | no |
| W9, W10, W10a, W11 | W | 12-06 | A 79, 80, 81, 82 | yes | yes |
| Item 40 | W | 12-06 | A 64 | yes | yes |
| W1 | W | 12-16 | Bf 37 | yes | yes |
| W0 | W | 12-16 | Bf 41 to 42 | no | no |
| Z1, Z3, Z4 | Z | 12-06 | A 83, 84, 85 | yes | yes |
| Z1, Z2, Z3, Z4 | Z | 12-16 | Bf 33, 34, 35, 38 | yes | yes |
| Z0 | Z | 12-16 | Bf 44 to 45 | no | no |
| AA2, AA3, AA4 | AA | 12-06 | A 87, 88, 88 | yes | yes |
| AA1, AA2, AA3, AA4 | AA | 12-16 | Bf 39 (each) | yes | yes |
| AA0 | AA | 12-16 | Bf 47 | yes | yes |
| AB1 to AB10, AB4a | AB | 12-06 | A 90 to 100 | yes | yes |
| AB11 | AB | 12-06 | A 100 | yes | yes |
| AB11 | AB | 12-16 | Bf 37 | yes | yes |
| AB0 | AB | 12-16 | Bf 49 to 50 | no | no |

Answers quoted for more than one row, or quoted in part (my reading):
- P7(a) and T6(a), P7(b) and T6(b), P7(c) and T6(d): one answer for two rows, and its heading names both rows. Each line quotes the whole answer, which is right. In P7(b)'s line, the closing "For T6(b)" sentence is about T6(b) only. The NaN message in the P7(c)/T6(d) answer is a Point message, so it is about P7(c).
- AA3 and AA4, AB10 and AB11, and AA1 to AA4: the whole shared line is quoted for each row. That is right.
- W1 and AB11 share Bf 37. ADV-2026-12-16-55 item 3 reads the line's remark as W1's.
- P7(d) and T6(e) take exactly their own KNOWN-LIMITATIONS items. Their line headers (A 54 to 55) are left out, which is right.
- W0, Z0, AA0, AB0 and V1's form each take only their own row of the pasted table.

## 3. The marks
Script r-06-marks.mjs, output in r-07-marks-out.txt.
- There are 88 mark segments. Every segment's words occur byte for byte (with bold removed) in the ruling and item it cites.
- "By the advisor's reading" stands beside three marks: P6 (12-16, ADV-2026-12-17-21 item 2), Z3 (12-16, item 3) and AB11 (12-16, item 5). Those are the only three by ADV-2026-12-17-21 items 2, 3, 5 and 7. None of the four marks that sentence replaces in ADV-2026-12-16-55 is used.
- The counts in ADV-2026-12-17-21 item 7 match: 18 rows plus V1's form.
- A substring check cannot see a dropped qualifier, so I read each line. Four segments drop the qualifier the ruling gives (finding F2): P6 (12-06), T3 (12-06), Z1 (12-06) and Z1 (12-16). That leaves 84 of 88 as ruled.

Fields:
- Build/commit "not recorded in the filed answers": true. Neither answers file names a build.
- Run by "the human, at the sitting": true for the answers. For W0, Z0, AA0, AB0 and V1's form the lines themselves say the advisor read them (ADV-2026-12-16-55 item 7).
- Date run is true for every Part except R (F3).

## 4. Coverage
- **Reset line** (A 7): no line. It is not a row of any Part. The script's block (vi) counts it as a row of its own, and it is recorded as a request in ADV-2026-12-07-05 item 5. ADV-2026-11-26-10 item 2 ("only lines of a Part's result log") makes leaving it out right. Item 40, the script's other row outside any Part, was put into Part W's log all the same: see F4.
- **V4, V5, V6**: block (vi) lists V1 to V3 only, and the answers name none of the three. The no-answer lines are right by item 2's second clause if V was in the sitting. But other rows in the same logs that no answer names have no such line: P1 and P2 (points), and T1, T2 and T4. See F5.
- **V1's form**: right to put in (ADV-2026-12-17-21 item 7), with its two marks.
- **W0, Z0, AA0, AB0**: present, each with ADV-2026-12-16-55 item 7. Right.
- **Marks citing other rulings**: R1 (12-06) cites ADV-2026-12-07-01 item 2. That is grounded: ADV-2026-12-07-05 item 7 sends R1 to that item. This is the only one.
- **Rows the answers name that have no line**: none apart from the Reset line. A 56 ("Sitting should be done") and the table headers are left out, which is right.
- **Lines for rows the answers do not name**: V4, V5 and V6 (F5).

## 5. Personal matter
None. The user name in the T6(c) (12-06) path is masked, as filed. The folder and session names are not personal.

## 6. Posture (ADV-2026-11-29-06)
- (a) docs/09 (security and privacy posture): changes nothing. Only result-log lines of a markdown file change. They carry local paths and session-log names as filed, with the user masked.
- (b) Data-plane admission of a consumer (ADR-019, ADR-020): changes nothing. No code changes.
- (c) What the page may call: changes nothing. No page code changes.
- (d) Integration binaries: changes nothing. No built code reads the walkthrough: a git grep at K finds only comment mentions, and no include_str!, read_to_string or file-read call names it.

## Findings

**F1. Correctness, blocking.** Parts R, P (points), T, V, W, Z and AB: the 20 "no" rows in the table above.
- What goes wrong: these lines are marked "the human's answer, verbatim:" but do not match their source byte for byte. Line breaks became " / " and blank lines were dropped. T6(e) also joins lines that are not next to each other, with no "…".
- The join cannot be undone, because the human's own text contains " / ". Examples: "P7(b) / T6(b)" at A 37, and "CH1903+ / LV95 (EPSG:2056)" in both P6 answers.
- This fails ADV-2026-11-26-10 item 2 ("compares each line with the filed message byte for byte") and ADV-2026-12-17-21 item 8 ("byte for byte"). A quote of the human's words marked verbatim that does not match its source is never documentation-only.
- No New: the advisor rules.

**F2. Documentation, must-fix.** Four marks drop the ruling's qualifier.
- Part P (points), P6 (12-06), line 1684 at K.
  - Old (verbatim): `Mark: As expected (ADV-2026-12-07-06 item 11).`
  - New: `Mark: As expected: P6 for corpus file 2 (ADV-2026-12-07-06 item 11); Not sighted, for the next sitting with R1: P6 for corpus file 4 (ADV-2026-12-07-06 item 13).`
  - Checked: item 11 lists "P6 for corpus file 2" and item 13 lists "P6 for corpus file 4". The answer holds only engine.crs_undeclared, which is the code the row gives for #2.
- Part T, T3, line 1740.
  - Old (verbatim): `Mark: As expected (ADV-2026-12-07-06 item 11).`
  - New: `Mark: As expected: T3 (its readouts not recorded) (ADV-2026-12-07-06 item 11).`
  - Checked: item 11 has those words. The row asks for three readouts, and the answer "T3: allright" records none.
- Part Z, Z1 (12-06), line 1952.
  - Old (verbatim): `Mark: Not sighted, for the next sitting with R1 (ADV-2026-12-07-06 item 13).`
  - New: `Mark: Not sighted, for the next sitting with R1: Z1's second question (ADV-2026-12-07-06 item 13).`
  - Checked: item 13 names only the second question. The answer says nothing of the notice clearing.
- Part Z, Z1 (12-16), line 1955.
  - Old (verbatim): `Mark: Sighted in part, and recorded as that: The notice came and cleared.`
  - New: `Mark: Sighted in part, and recorded as that: Z1's second question. The notice came and cleared.`
  - The rest of the line is unchanged. Checked: the item 6 bullet opens with "Z1's second question."
- No ruling marks Z1's first question. That is for the advisor to note.

**F3. Documentation, must-fix.** Part R, Date run, line 1569.
- Old (verbatim): `- **Date run:** 2026-12-06 and 2026-12-16`
- New: `- **Date run:** 2026-12-16 (R1 was not sat on 2026-12-06: ADV-2026-12-07-01 item 2)`
- Checked: ADV-2026-12-07-01 item 2 says "R1 is not sat". The 12-16 answer is R1's (i) to (v). This is a worker's line, so it applies with no re-gate.

**F4. Documentation, must-fix, to the advisor.** Part W, the "Item 40 (KNOWN-LIMITATIONS)" line. No row of Part W names item 40, and the script counts it as a row outside any Part. The Reset line, treated the same way in the script, gets no line. One of the two treatments is wrong under ADV-2026-11-26-10 item 2. No New: placing the line is a ruling.

**F5. Documentation, must-fix, to the advisor.** Part V, rows V4, V5 and V6. They have no-answer lines, while P1 and P2 (points) and T1, T2 and T4 have none, and the script asks only V1 to V3.
- If the evidence-reader's table lists V4 to V6, ADV-2026-12-07-06 item 13 marks them "Not sighted, for the next sitting with R1", and their lines carry no mark.
- I cannot say which applies: I was not given the table's path.

**F6. Documentation, must-fix.** All 69 answer lines carry the advisor's first-person words without saying whose they are. Examples: "by my reading", "read by me", "the table they pasted is mine", "that stays my ruling". They sit on lines that open with "the human's answer, verbatim:", and only a trailing cite tells a reader of the public walkthrough that "my" is the advisor's.
- Old (verbatim): `". Mark: `
- New: `". The advisor's mark: `
- Checked: every mark cites an ADV ruling. Not the human's wording.

**F7. Documentation, must-fix.**
- The "Last amendment read (its number):" field is left empty in Parts P (points), T, V, W, AA and AB, beside lines that carry the figure (W0, AA0, AB0, V1's form).
- The template fields for each row (for example `- **P3:**`) stay empty beside the new row lines.
- New for the empty "Last amendment read (its number):" field, as Part Z has it:
  - W: `the last amendment read is on the W0 line below.`
  - AA: `the last amendment read is on the AA0 line below.`
  - AB: `the last amendment read is on the AB0 line below.`
  - V: `the last amendment read is on the V1's form line below.`
  - P (points) and T: `not recorded in the filed answers`
- Checked: neither answers file gives a figure for P or T.
- Whether to keep the empty template fields for each row is the advisor's call.

Notes, not findings:
- R1 (12-16) now records, in the public walkthrough, ADV-2026-12-16-55 item 2's "operator gate is discharged". The script (block (vi), section (e)) names accepting R1's result as the human's red line. The log copies the advisor's ruling with its cite, and the call is the advisor's.
- W1 and AB11 (12-16): the human's closing backslash comes right before the closing quote. A Markdown renderer reads that pair as an escape, so the rendered page drops the backslash. `<name>` and `<user>` may also render as tags. The bytes are right. I cannot say how the page renders without rendering it.
- The citation check (scripts/plan/verify-cites.mjs at K, log in r-08) printed "verify:cites PASS". Its only walkthrough advisory is at line 898, which lies outside the diff.

## Files
In D:/wt-data/sitlogs-v02-1217/r (size in bytes, then sha256):
- r-00-walk-B.md: 355145, 610b138f2f6778aefc6ae3525c042d5bf41194ffcee52f1c7b856770cc8bb499
- r-00-walk-K.md: 381545, d6c824db217370affafcd71b6258736673283b45d9c988e9506d5b85530d1688
- r-01-script-at-main.md: 228034, 98fc2927b2403bf88b27396114cb7a92ecbda92ecac5c8d5c99e2b84cbe502bf
- r-02-q1.mjs: 2995, 9edca47307b5fd076c91f8ec594603e97db23ce4c293bf3c3d4e9e2b1a12f3e8
- r-03-q1-out.txt: 1011, 9c666e0a1c7f604594c1516f77953cf4b46f43e01aeb799b4a94ee49a82d2959
- r-04-q2.mjs: 3901, a6b9e25c1f939fe5758c30ec7c4cc05c944208b1e83a66687a8e1fd114572246
- r-05-q2-out.txt: 4550, 16a2be5e2cdb09413373f6456bbfe7f23c8b6cb8c383bd812e3ba5639509672d
- r-06-marks.mjs: 3149, e7762c1ef96c685ca45a4d63e510f74e02db6567ffd54e8797cc68a7da98a6e5
- r-07-marks-out.txt: 5630, 61cba1f4a2f9f868ff3096fd31177029563b4be8b96263793b6db3a7e892034c
- r-08-verify-cites-out.txt: 55308, e598df7ac563aeb24823e66e14ac91218c5c26de5a185f119120585e91e7a4b7

Files read:
- The walkthrough at B and at K.
- At b27b3eab: ADV-2026-11-26-10, ADV-2026-12-17-21, both answers files, ADV-2026-12-07-01, -05 and -06, ADV-2026-12-16-55, and the sitting script (Block (vi) and section 5).
- docs/09's head at K.

Paths needed and not given: the evidence-reader's tables of 2026-12-07 and 2026-12-16 under state/consults/ (for F5).

## Departures from the brief
- The two walkthrough copies are named r-00, not r-01 onward.
- The data copies (r-00, r-01) and the outputs were written by shell redirect, not by a here-document.
- I used cd: into my folder, and into the worktree to run verify-cites.
- The first line has the branch and commit appended, as my definition requires.

state/consults/gates/2026-12-17-sitting-result-logs-on-release-v0-2-gate-reviewer.md

No call was refused.
