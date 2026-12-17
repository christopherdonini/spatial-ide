README ON MAIN AT b1bbd2fd: sentences 15 groups (still so 7, not so 1, cannot say 7); things beyond v0.1.0 19 (sat 6 by ADV-2026-12-16-55 only, not sat 12 as far as I read; 1 undated); not read 9; status partial

PARTIAL: I ran out of turns. This is the same report as the one in my last message; see it for the full tables. Short form follows.

Task 1 (README groups):
- Group 2 (line 14, "What works today is what the last release does: v0.1.0 ..."): still so, per governance/RELEASE-0.1.md section 1 and the fourth-part reports.
- Group 3 (the five bullets of what v0.1.0 does): still so of v0.1.0, matching the hero slice in RELEASE-0.1 section 1. Amendments 15-18 were not opened.
- Group 5 ("`main` is ahead of v0.1.0, and no behaviour on this page is claimed for it."): still so. Main's KNOWN-LIMITATIONS has a section at line 243 headed "On main since v0.1.0 — not in any release yet".
- Group 6 ("it reads polygons only, styles by literal only, and runs on Windows only."): still so of v0.1.0, not so of main. KNOWN-LIMITATIONS item 31 reads five geometry types, items 35 and 37 style points and lines, and item 59 and Part AC cover Colour by.
- Group 7 (the EPSG:4326 refusal sentence): cannot say for main. engine/src/geoparquet.rs carries FORMAT_DEFAULT_CRS ("OGC:CRS84") and AxisProvenance::FormatOverride. The second fourth-part report flags this and did not read how they interact.
- Groups 9 and 12 (the Install file name and the NotSigned sentence): still so, per the second fourth-part report, Row 2.
- Group 13 (QUICKSTART pointer, "an identity column"): not so of main in part, per the audit as relayed in the second report, Row 1.
- Groups 1, 4, 8, 10, 11, 14 and 15 (vision, the verdicts and Amendments 15-18, repository layout, the SHA-256 on the release page, per-user install, Local-first, License and Contributing): cannot say; I did not read what they rest on.

Task 2 (what main does beyond v0.1.0):
- Main's MANUAL-WALKTHROUGH.md result logs are blank templates ("Date run" and "Run by" empty) for Parts P (CRS unit), Q, R, S, P (points), T, and by Grep of the field lines for U through AJ. So the walkthrough file records no sitting date for them.
- The only sitting evidence I read is ADV-2026-12-16-55, "tonight's sitting" of 2026-12-16. It marks as expected: R1 (all five), V1, P6 (corpus file 4), W1, Z2, AB11 and AA1-AA4. It marks Z3 a finding (Narrator did not read the notice). It marks T6(c), Z1 and Z4 as sighted in part. W0, Z0, AA0 and AB0 were read by the advisor, not the human.
- That ruling does not say on which build the sitting ran. Item 7 says the four reading rows were read on the release/v0.2 branch.
- KNOWN-LIMITATIONS items per Part (from item headings only):
  - R: 30
  - S: 31, 33, 34
  - P (points): 31, 33, 35, 36
  - T: 31, 33, 37, 38
  - V: 39 (retired)
  - W: 40, 41
  - Y: 42
  - AA: 76
  - AB: 45, 46
  - AC: 51, 52, 54, 55, 58, 59, 65
  - AD: 10, 62, 69-72
  - AE: 73
  - AF: 77-79, 83
  - AG and AH: 3
  - AI: 76
  - AJ: 80
  - Z: not mapped
- Listed apart (no sitting record found by me): Parts S, U, X, Y, AC, AD, AE, AF, AG, AH and AJ.
- Part AI: 2026-12-10 and 2026-12-11 appear on its heading line only, not as a sitting date.

Task 3 (not read):
1. The result logs of Parts U-AJ beyond their field-label lines.
2. All advisor rulings other than ADV-2026-12-17-29 and ADV-2026-12-16-55 (the Grep for the other Parts' marks returned 15 files, capped, and I opened one).
3. KNOWN-LIMITATIONS item texts beyond each item's first line, and the section from line 243 on.
4. RELEASE-0.1 Amendments 15-18 and Part M's rows.
5. docs/00_Vision.md, LICENSES/README.md, ADR-009 and the directory listing.
6. The code (every code claim is relayed from the second fourth-part report).
7. Parts A-N result logs.
8. Which build the 2026-12-16 sitting ran on.
9. Part Z's mapping to KNOWN-LIMITATIONS items.

Files read (full paths under D:/wt/read-readme-1217/):
- README.md
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-29-the-humans-message-on-the-github-page-the-readme-on-main-ruled-now-one-reading-first.md
- state/consults/2026-12-17-v0-2-where-it-stands-part-4-what-a-visitor-meets-first-evidence-reader.md
- state/consults/2026-12-17-v0-2-where-it-stands-part-4-second-delivery-the-rows-not-read-evidence-reader.md
- governance/RELEASE-0.1.md (lines 24-37, plus a Grep of the headings)
- KNOWN-LIMITATIONS.md (Grep only)
- frontends/shell/MANUAL-WALKTHROUGH.md (lines 1509-1750, plus Greps)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-55-the-marks-of-the-sitting-r1-as-expected-z3-a-finding-and-a-lead-three-sighted-in-part-the-pieces-for-v0-2-next.md

REPORT PATH: state/consults/2026-12-17-readme-on-main-where-the-project-stands-today-reading-evidence-reader.md

No call was refused.
