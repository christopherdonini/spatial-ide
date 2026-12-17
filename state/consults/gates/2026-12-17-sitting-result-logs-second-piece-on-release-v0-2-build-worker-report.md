SECOND RESULT LOGS ON release/v0.2: pushed; from 35552a3c; head 132deeef509768b52bc62758844467a5e46955c2; rows 38; fences 73; Parts 15 regions (8 Parts of the table, plus the nine no-block logs; P points and T are in both); ranges not fitting 0; only result-log lines changed yes; verify-cites rc 0

M = 196e0d3b93def13bb259e8732e5a191f1957f765. V = 35552a3c2d40fd7e15f0823c13dda68d51536ab6. Model: Sonnet 5.5, by definition. No override. No handoff.

STEPS (each rc 0 unless stated)
1. Fetch, then the worktree D:/wt/sitlogs2-v02 from V. w-01-start.log: HEAD = V, porcelain empty, `cat-file -t M` gives commit, C: 98640 MB free, D: 187297 MB free.
2. w-02-lines.json written from -43 item 4: 38 rows in the table's order, the Part AD mark of R43 lines 22 to 23, the verdict fields, the no-block line, and the "Sitting for v0.2, block (iii):" line. The filed sources were extracted with `git show M:<path>` into w-02a to w-02h. They hold no CR bytes and their hashes equal the blobs.
3. w-03-check.mjs (reads files only), rc 0, log w-03-check.log: 38 FIT, 0 NOFIT.
4. w-04-write.mjs, rc 0: 53 edits. Nothing was typed. W1 and W2 have no line.
5. w-05-checks.log:
   - `git diff --numstat` gives 409 added and 41 removed, in frontends/shell/MANUAL-WALKTHROUGH.md alone.
   - w-06-verify.mjs (reads files only), rc 0: rows 38/38; fences 73; Parts 15; added lines 409; removed lines 41; failures 0. Every fence equals its source lines at M byte for byte, and every fence length is right. Every added or removed line lies inside a result-log region. W1 and W2 have no line.
   - verify-cites in the foreground, rc 0. Its last line reads "verify:cites PASS — every rooted (in-tree) path:line reference across 3901 file(s) resolves. (268 loose reference(s) advised above.)".
6. Commit 132deeef5 with `-s` (one Signed-off-by, added by git).
7. Push in its own call, then w-08-end.log. HEAD equals the ls-remote line. The numstat from V to HEAD is the same file with 409 and 41. Porcelain is empty. C: 98635 MB and D: 187296 MB free. No pull request opened.

w-03-check.log, whole:
```text
FIT AD1 [AD] 2026-11-26 block (i) lines 10-10: multi-row line holds id; R06 15-15 names row
FIT AD2 [AD] 2026-11-26 block (i) lines 10-10: multi-row line holds id; R06 16-16 names row
FIT AD3 [AD] 2026-11-26 block (i) lines 10-10: multi-row line holds id; R06 17-17 names row
FIT AD4 [AD] 2026-11-26 block (i) lines 10-10: multi-row line holds id; R06 18-18 names row
FIT AD0 [AD] 2026-12-05 Part AD lines 9-9: starts with id; next id line 10 = "AD2: app close"; R43 16-16 names row
FIT AD2 [AD] 2026-12-05 Part AD lines 10-11: starts with id; next id line 12 = "AD3: Open canc"; R43 18-18 names row
FIT AD3 [AD] 2026-12-05 Part AD lines 11-12: second line starts with id; next id line 13 = "AD:4 Everythin"; R43 19-19 names row
FIT AD4 [AD] 2026-12-05 Part AD lines 13-13: starts with id; next id line 14 = "D5: was refuse"; R43 20-20 names row
FIT AD5 [AD] 2026-12-05 Part AD lines 14-14: starts with id; next id line 16 = "Strings: stand"; R43 21-21 names row
FIT A3 [A] 2026-12-06 block (iii) lines 7-7: starts with id; next id line 8 = "a7: the layer "; R01 46-46 names row
FIT A7 [A] 2026-12-06 block (iii) lines 8-8: starts with id; next id line 9 = "L1: Showing al"; R02 33-33 names row
FIT L1 [L] 2026-12-06 block (iii) lines 9-9: starts with id; next id line 10 = "L2: Filling st"; R02 31-31 names row
FIT L2 [L] 2026-12-06 block (iii) lines 10-10: starts with id; next id line 11 = "L5: [P6 placeh"; R01 17-17 names row
FIT L5 [L] 2026-12-06 block (iii) lines 11-11: starts with id; next id line 12 = "G3: my felt ve"; R01 16-16 names row; R02 31-31 names row
FIT G3 [G] 2026-12-06 block (iii) lines 12-18: starts with id; next id line 19 = "G8: Current vi"; R01 31-34 names row
FIT G8 [G] 2026-12-06 block (iii) lines 19-19: starts with id; next id line 21 = "Y0: 8"
FIT Y0 [Y] 2026-12-06 block (iii) lines 21-21: starts with id; next id line 23 = "Y2: apply: xmi"
FIT Y2 [Y] 2026-12-06 block (iii) lines 23-23: starts with id; next id line 25 = "Y3: clear: xmi"
FIT Y3 [Y] 2026-12-06 block (iii) lines 25-25: starts with id; next id line 27 = "Y4: The map ha"
FIT Y4 [Y] 2026-12-06 block (iii) lines 27-27: starts with id; next id line 29 = "AC0: 30"; R01 48-48 names row
FIT AC0 [AC] 2026-12-06 block (iii) lines 29-29: starts with id; next id line 30 = "AC1: AC1: I fo"
FIT AC1 [AC] 2026-12-06 block (iii) lines 30-32: starts with id; next id line 34 = "AC2: The missi"; R01 59-59 names row
FIT AC2 [AC] 2026-12-06 block (iii) lines 34-34: starts with id; next id line 36 = "AC9: “I didn’t"; R01 59-59 names row
FIT AC3 [AC] 2026-12-06 block (iii) lines 42-42: starts with id; next id line 44 = "AC4: Not reall"
FIT AC4 [AC] 2026-12-06 block (iii) lines 44-48: starts with id; next id line 50 = "AC5: I've trie"; R01 59-59 names row
FIT AC5 [AC] 2026-12-06 block (iii) lines 50-50: starts with id; next id line 52 = "AC6: The scope"; R01 19-19 names row
FIT AC6 [AC] 2026-12-06 block (iii) lines 52-52: starts with id; next id line 53 = "AC7: Yes it's "
FIT AC7 [AC] 2026-12-06 block (iii) lines 53-53: starts with id; next id line 54 = "AC8: Yes to bo"
FIT AC8 [AC] 2026-12-06 block (iii) lines 54-54: starts with id; next id line 56 = "AC10: 7 stands"; R01 59-59 names row
FIT AC9 [AC] 2026-12-06 block (iii) lines 36-36: starts with id; next id line 38 = "Entry 79 (1): "; R01 59-59 names row
FIT AC10 [AC] 2026-12-06 block (iii) lines 56-96: starts with id; next id line 98 = " AC11: file A-"; R01 48-53 names row
FIT AC11 [AC] 2026-12-06 block (iii) lines 98-98: starts with id; next id line 101 = "AC12: file att"
FIT AC12 [AC] 2026-12-06 block (iii) lines 101-103: starts with id; next id line 105 = " W1: The map c"; R01 18-18 names row; R01 27-27 of item 4; R02 31-31 names row
FIT P1 [P-points] 2026-12-06 block (iv) lines 7-7: starts with id; next id line 8 = "P2: Hover and "; R02 36-36 names row
FIT P2 [P-points] 2026-12-06 block (iv) lines 8-8: starts with id; next id line 9 = "T1: yes to sum"; R02 37-37 names row; R02 39-39 of item 8
FIT T1 [T] 2026-12-06 block (iv) lines 9-9: starts with id; next id line 10 = "T2: Hover work"; R02 40-40 names row
FIT T2 [T] 2026-12-06 block (iv) lines 10-10: starts with id; next id line 11 = "T4: No to a fi"; R02 38-38 names row; R02 39-39 of item 8
FIT T4 [T] 2026-12-06 block (iv) lines 11-11: starts with id; next id line 13 = "Entry 95: (3)."; R02 41-41 names row
FIT Part AD mark R43 lines 22-23 of item 2
rows 38; not fitting 0
```

w-02-lines.json rows (the files are at M: b1 = block (i) of 2026-11-26, ad = Part AD of 2026-12-05, b3 = block (iii), b4 = block (iv), the last two of 2026-12-06):

| Row | Part | Date, block | Answer lines | Marks |
|---|---|---|---|---|
| AD1 | AD | 2026-11-26, (i) | 10 | R06 15 |
| AD2 | AD | 2026-11-26, (i) | 10 | R06 16 |
| AD3 | AD | 2026-11-26, (i) | 10 | R06 17 |
| AD4 | AD | 2026-11-26, (i) | 10 | R06 18 |
| AD0 | AD | 2026-12-05, Part AD | 9 | R43 16 |
| AD2 | AD | 2026-12-05, Part AD | 10-11 | R43 18 |
| AD3 | AD | 2026-12-05, Part AD | 11-12 | R43 19 |
| AD4 (typed AD:4) | AD | 2026-12-05, Part AD | 13 | R43 20 |
| AD5 (typed D5) | AD | 2026-12-05, Part AD | 14 | R43 21 |
| A3 | A | 2026-12-06, (iii) | 7 | R01 46 |
| A7 (typed a7) | A | 2026-12-06, (iii) | 8 | R02 33 |
| L1 | L | 2026-12-06, (iii) | 9 | R02 31 |
| L2 | L | 2026-12-06, (iii) | 10 | R01 17 |
| L5 | L | 2026-12-06, (iii) | 11 | R01 16; R02 31 |
| G3 | G | 2026-12-06, (iii) | 12-18 | R01 31-34 |
| G8 | G | 2026-12-06, (iii) | 19 | none |
| Y0 | Y | 2026-12-06, (iii) | 21 | none |
| Y2 | Y | 2026-12-06, (iii) | 23 | none |
| Y3 | Y | 2026-12-06, (iii) | 25 | none |
| Y4 | Y | 2026-12-06, (iii) | 27 | R01 48 |
| AC0 | AC | 2026-12-06, (iii) | 29 | none |
| AC1 | AC | 2026-12-06, (iii) | 30-32 | R01 59 |
| AC2 | AC | 2026-12-06, (iii) | 34 | R01 59 |
| AC3 | AC | 2026-12-06, (iii) | 42 | none |
| AC4 | AC | 2026-12-06, (iii) | 44-48 | R01 59 |
| AC5 | AC | 2026-12-06, (iii) | 50 | R01 19 |
| AC6 | AC | 2026-12-06, (iii) | 52 | none |
| AC7 | AC | 2026-12-06, (iii) | 53 | none |
| AC8 | AC | 2026-12-06, (iii) | 54 | R01 59 |
| AC9 | AC | 2026-12-06, (iii) | 36 | R01 59 |
| AC10 | AC | 2026-12-06, (iii) | 56-96 | R01 48-53 |
| AC11 | AC | 2026-12-06, (iii) | 98 | none |
| AC12 | AC | 2026-12-06, (iii) | 101-103 | R01 18; R01 27; R02 31 |
| P1 | P (points) | 2026-12-06, (iv) | 7 | R02 36 |
| P2 | P (points) | 2026-12-06, (iv) | 8 | R02 37; R02 39 |
| T1 | T | 2026-12-06, (iv) | 9 | R02 40 |
| T2 | T | 2026-12-06, (iv) | 10 | R02 38; R02 39 |
| T4 | T | 2026-12-06, (iv) | 11 | R02 41 |

Added to the table: the Part AD mark, R43 lines 22-23, written once after AD5. The three verdict fields: P2's, T2's id-and-verdict field and T4's now read "see the human's answer to <row> above, which holds it." The line of -37 item 4 sits under the heading of the nine logs: P (crs-unit-fact), R, P (points), T, V, W, Z, AA and AB.

NUMSTAT: 409	41	frontends/shell/MANUAL-WALKTHROUGH.md

FILES
- Read:
  - Git objects at M, through `git show`: the rulings -43, -45, -37 and -23; the four answer files; R06, R43, R01 and R02; the evidence-reader's table.
  - The worktree's frontends/shell/MANUAL-WALKTHROUGH.md, and the verify-cites tool.
- Written, in D:/wt-data/sitlogs2-v02-1217/w/:
  - w-00-headings.txt, w-01-start.log
  - w-02-lines.json, w-02a to w-02h source copies
  - w-03-check.mjs and w-03-check.log
  - w-04-write.mjs and w-04-write.log
  - w-05-checks.log, w-05a-base.md, w-05b-verify-cites.log
  - w-06-verify.mjs and w-06-verify.log
  - w-07-message.txt, w-08-end.log
- Written in the worktree: frontends/shell/MANUAL-WALKTHROUGH.md, committed as 132deeef5.
- Paths needed and not given: none.

DECISIONS AND DEPARTURES FOR THE ADVISOR TO CHECK
1. Parts A, G and L have no `## Result log` heading of their own. Their logs are subsections of the top-level `## Result log`. I added the "Sitting for v0.2, block (iii):" line and the answered rows after each log's last line:
   - Part A: after the A to D log's last line, before "### Part E run".
   - Part G: after the G11 sub-bullets, before "### Part H run".
   - Part L: after the last Part L subsection (the 2026-09-07 re-run), before "### Part M run".
   - w-06-verify.mjs treats those three spans as the logs' regions.
2. Lead lines name P1, P2, T1, T2 and T4 as the log fields do (not "P1 (points)").
3. In Parts AD, AC and Y, each row's empty template field `- **ADn (...):**` was replaced by the row's lead lines, as pull request 434 did in Part AB. Y1 reads "the filed answers of the sittings hold no line for it."
4. AD0, AC0 and Y0 lines come directly after the "Last amendment read" field.
5. I used a few small shell steps outside the brief's strictest form:
   - one `cd` inside a single sed call, to patch my own w-06-verify.mjs after a false failure on a blank fence line;
   - w-07-message.txt was written with a heredoc and not the file-writing tool.
6. Block (i) line 10 is copied whole, as -45 item 1 orders. It carries the filing's `[withheld at filing: a personal matter]` marker and the words "I've got no time at all now". I judged that this is not further personal matter and wrote it.
7. The advisor's merge script should expect that a fence content line can equal a base line (a blank line inside AC1's fence); my verify treats that as acceptable.

REPORT PATH: state/consults/gates/2026-12-17-sitting-result-logs-second-piece-on-release-v0-2-build-worker-report.md

No call was refused.
