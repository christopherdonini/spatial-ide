SITTING RESULT LOGS ON release/v0.2: pushed; from fb6e881f; head 983869bc; rows 72 (row-sittings: 69 answered, 3 no-answer, 72 lines, 9 Parts); Parts 9; no answer 3; by the advisor's reading 3; only result-log lines changed yes; verify-cites rc 0

Model: Sonnet 5.5 (by my definition; no override, no handoff). Opened no PR.

STEPS (all foreground, rc 0 unless noted)
1. w-01-start.log: HEAD = fb6e881f...; status empty; cat-file b27b3eab = commit; df C: 98589 MB, D: 189171 MB free.
2. w-02-gen.mjs built w-02-lines.json (72 entries). Answer text is copied by script from line spans of the filed answers; mark words are substrings given in the spec.
3. w-03-check.mjs gave w-03-check.log, "rows 72; parts 9; no answer 3; advisor reading 3; read for the human 5; failures 0", rc 0. It checks each answer line against the file copy and each mark's label, detail and tokens against its ruling item. The copies are blobs from b27b3eab; their git hashes match (the w-00-blobs.log check).
4. w-04-write.mjs gave "parts 9; field lines filled 25; row lines added 72".
5. w-05-checks.log: numstat is MANUAL-WALKTHROUGH.md alone (98/25). w-06-verify.mjs printed "rows 72; row lines found 72; Parts 9; changed lines 98 (field lines 25, added 73: row lines 72, blank 1); failures 0", rc 0. verify-cites printed "verify:cites PASS — every rooted (in-tree) path:line reference across 3901 file(s) resolves. (268 loose reference(s) advised above.)", rc 0.
6. Commit 983869bc1af5fc04cb2375eacde94f73ea006d3e, `-s -F w-07-message.txt`, one Signed-off-by (from -s).
7. Push in its own call, rc 0. w-08-end.log: ls-remote shows 983869bc..., numstat vs fb6e881f is 98/25 on that file, status empty. df C: 98590 MB, D: 189098 MB.

Four self-check classes: (1) Nothing crosses a module boundary; the piece is text only. (2) Every claim above points to a log in the run folder. (3) No user-facing message was added; only the walkthrough's result logs changed. (4) Every required check reached its assertion; w-03 and w-06 print per-row results and counts.

THINGS FOR THE ADVISOR'S MERGE CHECK (judgement calls, all mine)
- Mark text is byte-copied from the ruling item, with markdown `**` removed only where the source bolds the words (the w-03 and w-06 comparison strips `**`). Rows named in a list use the ruling's list label ("As expected") with the row id checked as a token in that item.
- ADV-2026-12-07-14: its "marks" item (item 4) is about the strings S-18 to S-25, not block (vi) rows, so no row cites it.
- Reset line (block (vi) string sight): it has no Part and no row in any Part's log, so it is not written. Answer A:7 of the 12-06 file; marks are a request (ADV-2026-12-07-05 item 5).
- KNOWN-LIMITATIONS answers (12-06 A:56-64) are written under P7(d) (items 31-36, Part P points), T6(e) (items 31-33, 37, 38, Part T) and "Item 40" (Part W).
- Rows answered once in a shared line get one entry per row: P7(a)/T6(a), P7(b)/T6(b), P7(c)/T6(d) share a span; AA3/AA4 (12-06 line 88), AB10/AB11 (12-06 line 100), W1/AB11 (12-16 line 37), AA1-AA4 (12-16 line 39).
- A row sat twice has a line per sitting: R1, P6, T6(c), Z1, Z3, Z4, AA2, AA3, AA4, AB11 (AA2 to AA4, Z1/Z3/Z4 and AB11 appear on both dates).
- "V1's form (the last amendment read)" is a line I added in Part V (answers 12-16 lines 52-54), marked per ADV-2026-12-17-21 item 7 as read by the advisor for the human. The five read-for-the-human lines are W0, Z0, AA0, AB0 and this one.
- V4, V5, V6 are written as no answer (the evidence-reader's block (vi) table lists them; the script's Part V row list names only V1 to V3). Their lines use the brief's no-answer form with dates "2026-12-06 and 2026-12-16" and carry no mark; ADV-2026-12-07-06 item 13 marks them (rows with no answer).
- "by the advisor's reading" is on 3 lines: P6 (12-16), Z3 (12-16), AB11 (12-16). Z3 rests on ADV-2026-12-17-21 item 3 ("that is my reading").
- Date run, Run by and Build/commit are filled in 8 Parts. Part Z has one combined field line; I filled it as one line and pointed its last-amendment part to the Z0 line. Build/commit is "not recorded in the filed answers" everywhere: I grepped the two answers files and the rulings and found no build named.
- Field lines left unfilled: each Part's "Last amendment read" and the per-row field lines (for example "- **P1:**"). I only added lines, as the brief says.
- In Part P (points) the new lines come after the existing "Dated note" paragraph, with one blank line added before them.
- Answers keep their own spelling and stray characters; the 12-16 R1 answer begins with a space (" (i) ..."), W1 and AB11 answer ends with a backslash, and the 12-06 T6(c) answer holds the already masked `<user>` path.
- The diff is not reproduced here. It is 145 lines, 29143 bytes, and git wrote it byte for byte to w-07-diff.txt (`git diff -U0`, same bytes as commit 983869bc). Copying it by hand would risk a typo in "verbatim" text. If you need it inline, the file is in the run folder.

ROWS TABLE (w-02-lines.json; answer = 12-06 file "a" lines or 12-16 file where dated 12-16; ruling ids are ADV-2026-12-xx; "ar" = by the advisor's reading)
P3 12-06 a8; 07-06 i11; no | P4 a9-10; 07-06 i11 | P5 a11-15; 07-06 i12 | P6 a16-27; 07-06 i11 | P7(a) a35; 07-06 i11 | P7(b) a37-40; 07-06 i14 | P7(c) a47-51; 07-06 i14 | P7(d) KL 31-36 a56-61; 07-06 i11 | P1 degrees a29; 07-06 i11 | T3 a31; i11 | T5 a32-33; i11 | T6(a) a35; i11 | T6(b) a37-40; i14 | T6(c) a42-45; 07-06 i13 | T6(d) a47-51; i14 | T6(e) KL 31-33,37,38 a56-58,62-63; i11 | W2 a69 and W3 a70; 07-05 i5 and 07-06 i14 | W4-W7 a71-74, W8 a75, W8a a76-78, W9 a79, W10 a80, W10a a81; 07-06 i11 | W11 a82; 07-06 i14 | Item 40 a64; 07-06 i11 | V2 a66; i11 | V3 a67; i12 | Z1 a83, Z3 a84, Z4 a85; 07-06 i13 | AA2 a87; 07-05 i5 and 07-06 i14 | AA3, AA4 a88; 07-06 i13 | AB1-AB4 a90-93, AB5 a95, AB8 a98, AB9 a99, AB10 a100; 07-06 i11 | AB4a a94, AB6 a96, AB7 a97; 07-05 i5 and 07-06 i14 | AB11 a100; 07-06 i13 | R1 a102-108; 07-05 i7 and 07-01 i2. All "ar" no.
12-16 file: R1 lines 7-11; 16-55 i2 and 21 i6 | V1 l14; 16-55 i3 | P6 l15-30; 17-21 i2; ar yes | T6(c) l31-32; 16-55 i6 | Z1 l33; 16-55 i6 | Z2 l34; 16-55 i3 | Z3 l35; 16-55 i5 and 17-21 i3; ar yes | Z4 l38; 16-55 i6 and 17-21 i6 | W1 l37; 16-55 i3 | AB11 l37; 16-55 i3 and 17-21 i5; ar yes | AA1-AA4 l39; 16-55 i3 and 17-21 i4 | W0 l41-42, Z0 l44-45, AA0 l47, AB0 l49-50, V1's form l52-54; 16-55 i7 (and 17-21 i7 for V1's form); read for the human, ar no | V4, V5, V6 no answer (07-06 i13).

FILES READ
Via git show at b27b3eab (copies in the run folder): the order for this piece, the 2026-12-06 and 2026-12-16 answers files, rulings 2026-12-07-01, -05, -06, -14 and 2026-12-16-55, both tables (state/consults/2026-12-07-block-vi-answers-table-evidence-reader.md and state/consults/2026-12-17-v0-2-sitting-rows-of-2026-12-16-table-evidence-reader.md), state/drafts/sitting-script-2026-11-24.md, and D:/wt/sitlogs-v02/frontends/shell/MANUAL-WALKTHROUGH.md.
FILES WRITTEN
D:/wt/sitlogs-v02/frontends/shell/MANUAL-WALKTHROUGH.md (committed).
In D:/wt-data/sitlogs-v02-1217/w/: w-00-ans-1206.md, w-00-ans-1216.md, w-00-r01.md, w-00-r05.md, w-00-r06.md, w-00-r21.md, w-00-r55.md, w-00-blobs.log, w-00-rulings.txt, w-00-script.md, w-01-start.log, w-02-gen.mjs, w-02-lines.json, w-03-check.mjs, w-03-check.log, w-04-write.mjs, w-04-write.log, w-05-base.md, w-05-checks.log, w-06-verify.mjs, w-07-diff.txt, w-07-message.txt, w-08-end.log.

State: branch cut/sitting-result-logs-on-release-v0-2 at 983869bc1af5fc04cb2375eacde94f73ea006d3e, pushed; `git status --porcelain` empty.

REPORT PATH: state/consults/gates/2026-12-17-sitting-result-logs-on-release-v0-2-build-worker-report.md

No call was refused.
