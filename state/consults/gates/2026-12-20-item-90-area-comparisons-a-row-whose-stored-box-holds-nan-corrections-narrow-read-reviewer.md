NARROW READ AT 27c6416c: signed; range two commits as ordered; files equal; header the sibling's; compiled lines none changed; Amendment 8 byte for byte; B2 4 of 4; S0 6 of 6; S1 5 of 5; M 16 of 16; Q wrap signed; R wrap signed

Reviewed: cut/item-90-area-comparisons-a-row-whose-stored-box-holds-nan @ 27c6416c5f56a9dba498ed363a2b81ff59363cab (records at MAIN 73b9693c341664e3b61b3c7cb185a1cc87728884). Reviewer model as in my definition; I opened no file to confirm it.

**My script reported 3 FAIL lines (RESULT 3 FAIL, node exit 1). All three are faults in my own pass criteria, not in the corrections.** As the brief requires, I did not edit or re-run the script; its output is below, whole. My reading of each FAIL, with its evidence:
- **FAIL 1 and FAIL 2 (check 1).** One is "ceiling holds for docs/adr/ADR-021-row-filter-on-viewport-query.md :: 8 of undefined"; the other is "file count within section 7 :: 8 of 7". My script read the ceilings from §7's table only. The form's Amendment 1 item 2 adds ADR-021 to §7 with a ceiling of 10, appended lines only, and gives §7's total as 2,504 over 8 files (paraphrase; found by grep in the form at MAIN, Amendment 1 item 2). Read with that amendment, every ceiling holds: ADR-021 8 of 10, 8 files of 8, 1893 lines of 2,504. ADR-021's 8 lines came from 7861444b382df6f6abe86dae14cffab1cbd6713a (ADV-2026-12-20-14's fence E), which is before PRE. The corrections range does not touch that file.
- **FAIL 3 (check 6).** The line is "fence B and fence B2 differ in exactly two runs of words". The word diff's LCS splits the manifest clause into three runs, at words 140, 146 and 149, because "read for" and "operation and" appear in both versions. Those three runs lie inside one 10-word span, the clause on the manifests (the output prints them). The words that differ therefore belong to exactly two clauses: the opening clause and the manifest clause.

Under `n-01-check.mjs` I wrote a first script (21522 bytes, sha256 9a37315d17a2286fdca70fc7194fc31af69734eb6e695082a018253da1ddea6e). It was never run. Before any run I saw that its neighbour-prefix test would misread a bare `//!` line and the code line after fence Q. So I wrote n-02 as a new file, with that test and nothing else of substance changed, and ran n-02 only.

## Checks 1 to 6

Each command below gives its exit code. The script's output follows them, whole.

1. `timeout 60 git -C D:/wt/i90-build-1220 log --format='%H %s' PRE..HEAD` exited 0. It listed two commits, newest first:
   - 27c6416c5f56a9dba498ed363a2b81ff59363cab (the advisor's items 4 to 8)
   - b2346392e20093ede7c888aaccaced34f945746c (fence B2, item 2)
2. The script was written by a quoted here-document with noclobber (exit 0). It is `D:/wt-data/i90-narrow-1220/n-02-check.mjs`, 21947 bytes, sha256 6b825ca23294eb506b4ad422b5c19230e99b4d1e921c3b6bba320fe2c0ceeb66.
3. `timeout 300 node D:/wt-data/i90-narrow-1220/n-02-check.mjs 2>&1 | head -c 2000000 > D:/wt-data/i90-narrow-1220/n-03-output.txt` gave node exit 1. The output file is 15090 bytes, sha256 d542ecc180fc82a21713593e1d7065e62190181acea03b23a7b3354f156f5a80.
4. `timeout 30 cat D:/wt-data/i90-narrow-1220/n-03-output.txt` exited 0. Its output, whole:

```text
=== CHECK 1: the range
PASS the range PRE..HEAD has exactly two commits :: b2346392e20093ede7c888aaccaced34f945746c 27c6416c5f56a9dba498ed363a2b81ff59363cab
PASS the second commit is HEAD :: 27c6416c5f56a9dba498ed363a2b81ff59363cab
PASS the first commit has PRE as its only parent
PASS HEAD has the first commit as its only parent
numstat b2346392e20093ede7c888aaccaced34f945746c:
  1	1	KNOWN-LIMITATIONS.md
PASS the first commit changes KNOWN-LIMITATIONS.md alone
numstat 27c6416c5f56a9dba498ed363a2b81ff59363cab:
  6	3	engine/src/stream.rs
  2	1	engine/tests/nan_box_area_rows.rs
  3	7	kernel/RESULTS.md
  3	0	kernel/tests/nan_box_area_cost.rs
PASS the second commit changes the four named files alone
section 7 ceilings read from the form at MAIN: {"engine/src/stream.rs":450,"engine/src/trace.rs":12,"engine/tests/nan_box_area_rows.rs":800,"kernel/tests/nan_box_area_rows_skp.rs":600,"kernel/tests/nan_box_area_cost.rs":500,"kernel/RESULTS.md":120,"KNOWN-LIMITATIONS.md":12} total 2494 files 7
numstat cb861719c4c6825e0b8808fe700f181a13b47e73...27c6416c5f56a9dba498ed363a2b81ff59363cab:
  4	2	KNOWN-LIMITATIONS.md	sum 6	ceiling 12
PASS ceiling holds for KNOWN-LIMITATIONS.md :: 6 of 12
  8	0	docs/adr/ADR-021-row-filter-on-viewport-query.md	sum 8	ceiling undefined
FAIL ceiling holds for docs/adr/ADR-021-row-filter-on-viewport-query.md :: 8 of undefined
  375	17	engine/src/stream.rs	sum 392	ceiling 450
PASS ceiling holds for engine/src/stream.rs :: 392 of 450
  5	0	engine/src/trace.rs	sum 5	ceiling 12
PASS ceiling holds for engine/src/trace.rs :: 5 of 12
  761	0	engine/tests/nan_box_area_rows.rs	sum 761	ceiling 800
PASS ceiling holds for engine/tests/nan_box_area_rows.rs :: 761 of 800
  39	0	kernel/RESULTS.md	sum 39	ceiling 120
PASS ceiling holds for kernel/RESULTS.md :: 39 of 120
  251	0	kernel/tests/nan_box_area_cost.rs	sum 251	ceiling 500
PASS ceiling holds for kernel/tests/nan_box_area_cost.rs :: 251 of 500
  431	0	kernel/tests/nan_box_area_rows_skp.rs	sum 431	ceiling 600
PASS ceiling holds for kernel/tests/nan_box_area_rows_skp.rs :: 431 of 600
FAIL file count within section 7 :: 8 of 7
PASS total within section 7 :: 1893 of 2494
=== CHECK 2: the fences and the built files
PASS the ruling at MAIN holds no carriage return
PASS the ruling has fences B2 P Q R M S0 S1 S2 and no other :: B2 P Q R M S0 S1 S2
PASS ADV-2026-12-20-15 fence B2 matches its own line's figures :: lines 1/1 bytes 2509/2509 sha256 6098ee2e70cfd2e96bcd9e008f7c0c4499a2e5ba4e1036b5d289550d86b08cd7 (line gives 6098ee2e70cfd2e96bcd9e008f7c0c4499a2e5ba4e1036b5d289550d86b08cd7); header-to-open gap 2
PASS ADV-2026-12-20-15 fence P matches its own line's figures :: lines 4/4 bytes 382/382 sha256 c655d6ca846bd87cbe0a7bdcd06e5595311809be2944dedbab8ccce33876b20b (line gives c655d6ca846bd87cbe0a7bdcd06e5595311809be2944dedbab8ccce33876b20b); header-to-open gap 2
PASS ADV-2026-12-20-15 fence Q matches its own line's figures :: lines 3/3 bytes 253/253 sha256 2709f24f85a902476857f171bd5bef579efabd520255ee42215d08d3ad02bfd0 (line gives 2709f24f85a902476857f171bd5bef579efabd520255ee42215d08d3ad02bfd0); header-to-open gap 2
PASS ADV-2026-12-20-15 fence R matches its own line's figures :: lines 2/2 bytes 130/130 sha256 7445f0bb08f8ef4a1e3a866993d90306603301e53aa19acca58a2b97303f4938 (line gives 7445f0bb08f8ef4a1e3a866993d90306603301e53aa19acca58a2b97303f4938); header-to-open gap 2
PASS ADV-2026-12-20-15 fence M matches its own line's figures :: lines 6/6 bytes 1146/1146 sha256 62cdba3c8ed30d047988b4317ea9e989b527b51188556273783a43c26c00dc14 (line gives 62cdba3c8ed30d047988b4317ea9e989b527b51188556273783a43c26c00dc14); header-to-open gap 2
PASS ADV-2026-12-20-15 fence S0 matches its own line's figures :: lines 1/1 bytes 308/308 sha256 d0c7192edf295cd96d6d6efb39c2f37a4de739c03dd80afadb1f6ac9e3c7fb9b (line gives d0c7192edf295cd96d6d6efb39c2f37a4de739c03dd80afadb1f6ac9e3c7fb9b); header-to-open gap 2
PASS ADV-2026-12-20-15 fence S1 matches its own line's figures :: lines 1/1 bytes 243/243 sha256 a2908e8b59181bc049647dc6f14084caf2e30c008a934cf03d44ebc70c2600a9 (line gives a2908e8b59181bc049647dc6f14084caf2e30c008a934cf03d44ebc70c2600a9); header-to-open gap 2
PASS ADV-2026-12-20-15 fence S2 matches its own line's figures :: lines 1/1 bytes 363/363 sha256 3c3ef972910b8b5b8b2ae765b9a56cb02db9177819326d326d45c6237e9093db (line gives 3c3ef972910b8b5b8b2ae765b9a56cb02db9177819326d326d45c6237e9093db); header-to-open gap 2
PASS ADV-2026-12-20-14 at MAIN holds no carriage return
PASS ADV-2026-12-20-14 fence B matches its own line's figures :: lines 1/1 bytes 2417/2417 sha256 f1621260e026e16b532fdab3328a46f18783c70ae99e5493f87eb2ba08abe868 (line gives f1621260e026e16b532fdab3328a46f18783c70ae99e5493f87eb2ba08abe868); header-to-open gap 2
PASS fence B is one whole line of KNOWN-LIMITATIONS.md at PRE, once :: count 1
PASS KNOWN-LIMITATIONS.md built from PRE by item 2 equals the first commit :: built sha256 99e0dbda37051e8e8402f7fe574bf7d418ab7fa5c865ee07446fc5d21a4f8d24 commit sha256 99e0dbda37051e8e8402f7fe574bf7d418ab7fa5c865ee07446fc5d21a4f8d24 (built 362176 B, commit 362176 B)
PASS KNOWN-LIMITATIONS.md at HEAD equals the first commit (second commit leaves it) :: built sha256 99e0dbda37051e8e8402f7fe574bf7d418ab7fa5c865ee07446fc5d21a4f8d24 commit sha256 99e0dbda37051e8e8402f7fe574bf7d418ab7fa5c865ee07446fc5d21a4f8d24 (built 362176 B, commit 362176 B)
PASS engine/src/stream.rs at the first commit equals PRE :: built sha256 a5e9459915cfa6f19b3ce25220b42596b2e8e7799a0caf2684ab19cdce320b13 commit sha256 a5e9459915cfa6f19b3ce25220b42596b2e8e7799a0caf2684ab19cdce320b13 (built 249870 B, commit 249870 B)
PASS engine/tests/nan_box_area_rows.rs at the first commit equals PRE :: built sha256 5ac92bc1e8ab5c2594847100a9cefae9a7463f8f44283f522c37d065542ddc9f commit sha256 5ac92bc1e8ab5c2594847100a9cefae9a7463f8f44283f522c37d065542ddc9f (built 28314 B, commit 28314 B)
PASS kernel/tests/nan_box_area_cost.rs at the first commit equals PRE :: built sha256 0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446 commit sha256 0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446 (built 8902 B, commit 8902 B)
PASS kernel/RESULTS.md at the first commit equals PRE :: built sha256 6df816354b3cc72d6dc015af04628542733a316dba0719c7344c54798610c4c9 commit sha256 6df816354b3cc72d6dc015af04628542733a316dba0719c7344c54798610c4c9 (built 373700 B, commit 373700 B)
PASS P: one comment line begins with the phrase :: begins 1, contains 1
PASS P: the old text is exactly three comment lines :: line after: "    prepare_float_filter(conn, path, cancel, float)?;"
PASS Q: one doc line begins with the phrase :: begins 1, contains 2
PASS engine/src/stream.rs built from PRE by items 4 and 5 equals HEAD :: built sha256 80b05d69f52178e5ca5cf41ee6a83052f194297dd28fc3327ebf1b28b20b1687 commit sha256 80b05d69f52178e5ca5cf41ee6a83052f194297dd28fc3327ebf1b28b20b1687 (built 250118 B, commit 250118 B)
PASS R: one module-doc line begins with the phrase :: begins 1, contains 1
PASS engine/tests/nan_box_area_rows.rs built from PRE by item 6 equals HEAD :: built sha256 cbb8ac95d32207ef0aa45cedbaec663f5ee5c89bb579261b84622313ba15e8b1 commit sha256 cbb8ac95d32207ef0aa45cedbaec663f5ee5c89bb579261b84622313ba15e8b1 (built 28353 B, commit 28353 B)
PASS kernel/tests/nan_box_area_cost.rs built from PRE by item 7 equals HEAD :: built sha256 b31bf090e652272b05ebd7e1659ed1d95f474a7f184bcbf63dc9ebb7318c9bbf commit sha256 b31bf090e652272b05ebd7e1659ed1d95f474a7f184bcbf63dc9ebb7318c9bbf (built 9023 B, commit 9023 B)
PASS RESULTS: one heading begins "## Item 90, R6" :: count 1
PASS S0: "Harness:" once in the first paragraph :: 1
PASS S0: "in both builds." once in the first paragraph, after "Harness:" :: 1
PASS S0: the old sentence occurs once in the whole file :: 1; old sentence 168 B
PASS S1: one line of the file begins with the old text :: begins 1, contains 1
PASS S1: the old text is that line, an empty line, a quoted line, then an empty line that stays
PASS S2: one line of the file begins with the old text :: begins 1, contains 1
PASS S2: the old text is that line, an empty line, a quoted line, then an empty line that stays
PASS kernel/RESULTS.md built from PRE by item 8 equals HEAD :: built sha256 f6caea64ae60274405d2479771561bcb588ff726f9fb9b417c77aa8cb97633ba commit sha256 f6caea64ae60274405d2479771561bcb588ff726f9fb9b417c77aa8cb97633ba (built 374110 B, commit 374110 B)
=== CHECK 3: the header
PASS header line 1 of the harness equals line 1 of its sibling :: harness 46 B sha256 3f2a187fdf27c9b36f7e45dc207dd01aa40cec322e697f37ce0f413003e19363; sibling 46 B sha256 3f2a187fdf27c9b36f7e45dc207dd01aa40cec322e697f37ce0f413003e19363; comment line
PASS header line 2 of the harness equals line 2 of its sibling :: harness 74 B sha256 4b8119b3c6724befaa1587311f6ba3deebd618714bbc6e58e84ba771986a4083; sibling 74 B sha256 4b8119b3c6724befaa1587311f6ba3deebd618714bbc6e58e84ba771986a4083; comment line
PASS header line 3 of the harness equals line 3 of its sibling :: harness 1 B sha256 01ba4719c80b6fe911b091a7c05124b64eeece964e09c058ef8f9805daca546b; sibling 1 B sha256 01ba4719c80b6fe911b091a7c05124b64eeece964e09c058ef8f9805daca546b; empty line
PASS the three lines together :: 121 B sha256 ae98c81bc34ef128fa23ed5a77fce6099da8006860696ec7b98538e6dd34878c
PASS the rest of the harness at HEAD equals the harness at PRE :: built sha256 0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446 commit sha256 0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446 (built 8902 B, commit 8902 B)
PASS the harness at the run commit equals the harness at PRE :: built sha256 0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446 commit sha256 0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446 (built 8902 B, commit 8902 B)
PASS the harness at the run commit has the sha256 S0 and Amendment 8 name :: 0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446
PASS the harness at the run commit does not begin with the header :: its first line begins "//! Item 90'"
PASS the run commit holds the harness alone :: kernel/tests/nan_box_area_cost.rs
=== CHECK 4: compiled lines
PASS every added or removed .rs line is empty or a comment :: 15 changed lines, 0 not empty or comment
=== CHECK 5: Amendment 8
PASS the form at MAIN ends with fence M
PASS the form at MAIN~1 ends with a line feed
PASS the form at MAIN equals the form at MAIN~1, one empty line and fence M :: built sha256 5d0b1d3ac7c6bff699ff25eb9091f8df1470612bae166a2838ec833810ab1b56 commit sha256 5d0b1d3ac7c6bff699ff25eb9091f8df1470612bae166a2838ec833810ab1b56 (built 67070 B, commit 67070 B)
  files the commit MAIN changes (numstat):
    4	4	governance/CUSTODIAN-QUEUE.json
    1	1	governance/CUSTODIAN-QUEUE.md
    1	1	governance/PLAN.yaml
    7	0	governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md
    3	3	site/data/plan.json
    1	1	site/index.html
    4	3	state/CUT-STATE.md
    99	0	state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-15-item-90s-build-gates-taken-fence-b2-draft-11-item-3-unchanged-the-corrections-and-amendment-8.md
=== CHECK 6: the scripted parts of the clause checks
  fence B 346 words, fence B2 360 words, 4 differing runs:
    at word 16: B has "ADV-2026-12-20-14" ; B2 has "ADV-2026-12-20-14, with one clause of this comment corrected in ADV-2026-12-20-15,"
    at word 140: B has "dataset's, each bundle's manifest" ; B2 has "dataset's; K2's and K5's manifests"
    at word 146: B has "its" ; B2 has "their"
    at word 149: B has "extent)," ; B2 has "extent, K3's for its operation),"
FAIL fence B and fence B2 differ in exactly two runs of words
  kernel/tests/nan_box_area_rows_skp.rs at HEAD: "the manifest must record the extent: {key}" x2; Some("covering-bbox-intersects") x2; Some("whole-file") x1
PASS Q: the gate's old words occur once in the old line
PASS Q: the fence joined equals the old line with the gate's words in place
PASS Q: the same, whitespace aside
PASS Q: each fence line keeps its comment neighbours' marker and indentation, one space after it :: line before "    ///"; fence ["    ///","    ///","    ///"]; line after null (not a comment: "    fn float_filter(&self, q: ")
PASS Q: line 1 width within the longest comment line of its file at PRE :: 77 of 126 (1 lines at 126)
PASS Q: line 2 width within the longest comment line of its file at PRE :: 99 of 126 (1 lines at 126)
PASS Q: line 3 width within the longest comment line of its file at PRE :: 74 of 126 (1 lines at 126)
PASS R: the gate's old words occur once in the old line
PASS R: the fence joined equals the old line with the gate's words in place
PASS R: the same, whitespace aside
PASS R: each fence line keeps its comment neighbours' marker and indentation, one space after it :: line before "//!"; fence ["//!","//!"]; line after "//!"
PASS R: line 1 width within the longest comment line of its file at PRE :: 96 of 103 (3 lines at 103)
PASS R: line 2 width within the longest comment line of its file at PRE :: 32 of 103 (3 lines at 103)
  P line 1 width 95 (longest comment line of stream.rs at PRE 126)
  P line 2 width 98 (longest comment line of stream.rs at PRE 126)
  P line 3 width 98 (longest comment line of stream.rs at PRE 126)
  P line 4 width 87 (longest comment line of stream.rs at PRE 126)
PASS S1: docs/08 at MAIN has one heading beginning "## Performance budgets" :: "## Performance budgets (CI-enforced; regressions fail the build)"
PASS S1: that section has one first-pixels bullet :: ["- First pixels < 100 ms after query start (06)"]
PASS S1: docs/08 at HEAD equals docs/08 at MAIN :: built sha256 1439c4c3972384f888ee77a76f6f9e551bd41e249f31eac079701d4b12aedee6 commit sha256 1439c4c3972384f888ee77a76f6f9e551bd41e249f31eac079701d4b12aedee6 (built 6248 B, commit 6248 B)
PASS S1: the entry at HEAD holds fence S1 as a line
PASS S1: the entry at HEAD holds no quoted line (none beginning "> ") :: 0 quoted lines
PASS S1: the entry at HEAD does not hold the bullet text
PASS S0: the entry at HEAD holds fence S0 in its first paragraph
PASS M: section 6 holds "the same file byte for byte"
PASS M: Amendment 7 item 2 holds "of the harness the branch holds, byte for byte"
  commit fafe33bc5cdc234b05f156f4b24d93457fc515e7 2026-12-20T13:27:51+01:00 test: kernel: item 90's cost harness, R6 (item-90-area-comparisons-a-row-whose-stored-box-holds-nan)
  commit 3987712cf8d3240a9fa472a9f8165ea7a40bbc07 2026-12-20T13:27:51+01:00 docs: kernel: R6's figures for item 90 (item-90-area-comparisons-a-row-whose-stored-box-holds-nan)
  commit b2346392e20093ede7c888aaccaced34f945746c 2026-12-20T15:56:13+01:00 docs: item 90's KNOWN-LIMITATIONS comment, fence B2 with one clause corrected, the advisor's (ADV-2026-12-20-15 item 2) (item-90-area-comparisons-a-row-whose-stored-box-holds-nan)
  commit 27c6416c5f56a9dba498ed363a2b81ff59363cab 2026-12-20T15:56:56+01:00 docs: item 90's comment, doc and record words and the harness's licence header, the advisor's (ADV-2026-12-20-15 items 4 to 8) (item-90-area-comparisons-a-row-whose-stored-box-holds-nan)
RESULT 3 FAIL
```

Other commands I ran for the checks, each exiting 0:
- `git log` of `BASE..HEAD -- docs/adr/ADR-021-row-filter-on-viewport-query.md`. One commit, 7861444b382df6f6abe86dae14cffab1cbd6713a, dated 2026-12-20T14:25:28+01:00 (ADV-2026-12-20-14's words). It is before PRE.
- A grep for ADR-021 in the form at MAIN. Its hit in Amendment 1 item 2 is the one paraphrased above.
- `git log -4` at MAIN:
  - 73b9693c (Amendment 8) at 15:54:41+01:00
  - 5a02da808 (reviewer gate filed) at 15:31:11+01:00
  - ff0d987cd (architect gate filed) at 15:15:29+01:00
- `git rev-parse --abbrev-ref HEAD` printed cut/item-90-area-comparisons-a-row-whose-stored-box-holds-nan.

### Check 1: the range
- **Commits:** two, ordered as asked. b2346392 changes KNOWN-LIMITATIONS.md alone, 1 line added and 1 removed. 27c6416c changes the four named files alone: stream.rs 6/3, nan_box_area_rows.rs 2/1, RESULTS.md 3/7, nan_box_area_cost.rs 3/0.
- **Ceilings:** BASE...HEAD covers 8 files, and every one is within its ceiling once §7 is read with Amendment 1 item 2 (see FAILs 1 and 2 above).

### Check 2: byte for byte, and nothing else
- **The fences:** all 8 fences of ADV-2026-12-20-15, and fence B of ADV-2026-12-20-14, match their own lines' line count, byte count and sha256.
- **The built files:** all 5 are equal to the committed files, whole file against whole file (sha256 values are in the output). That shows each replacement is the ruling's and that nothing else changed.
- **The order of the commits:** KNOWN-LIMITATIONS.md is the same at b2346392 and at HEAD. The other four files at b2346392 equal PRE.

### Check 3: the header
- **The three lines:** they equal the sibling's three lines byte for byte: line 1 is 46 B, sha256 3f2a187f…; line 2 is 74 B, sha256 4b8119b3…; line 3 is 1 B (empty), sha256 01ba4719…. Together they are 121 B, sha256 ae98c81b…. Line 2 names <owner>.
- **The rest of the harness:** the harness at HEAD after those 3 lines equals the harness at PRE.
- **The run commit:** the harness at fafe33bc equals the harness at PRE, sha256 0ece8062…e4446.

### Check 4: no compiled line changed
None changed: of the 15 added or removed .rs lines, every one is a comment line or empty.

### Check 5: Amendment 8
- **Byte for byte:** the form at MAIN equals the form at MAIN~1 followed by one empty line and fence M, whole file (67070 B).
- **The rest of the commit:** commit MAIN also changes seven other files (the ruling's filing, PLAN.yaml, the queue, the site and CUT-STATE). That is out of check 5's scope; see note N1.

### Check 6: the advisor's words, clause by clause

**B2, 4 of 4 signed.**
1. **Opening clause** ("with one clause of this comment corrected in ADV-2026-12-20-15"): signed. Besides the opening clause itself, the word diff finds one region that differs, and it lies inside the manifest clause (FAIL 3 above).
2. **The only words that differ** are the opening clause and the manifest clause: signed.
3. **"K2's and K5's manifests read for their operation and extent":** signed. In kernel/tests/nan_box_area_rows_skp.rs, `a_current_view_export_does_not_carry_a_row_whose_stored_smallest_x_is_nan` and `a_current_view_export_of_an_extent_that_every_other_stored_box_meets_does_not_carry_a_nan_smallest_x_row` each assert the following. Byte-copied from git show at HEAD; the same lines occur in both, x2 by the script's counts:

```text
    let filter = &manifest["operation"]["filter"];
    assert_eq!(
        filter["kind"].as_str(),
        Some("covering-bbox-intersects"),
        "the manifest's operation must be the same one"
    );
    for (key, want) in ["xmin", "ymin", "xmax", "ymax"].iter().zip(a) {
        assert_eq!(
            filter[*key].as_f64(),
            Some(want),
            "the manifest must record the extent: {key}"
        );
    }
```

4. **"K3's for its operation":** signed. `a_whole_dataset_export_still_carries_a_row_whose_stored_smallest_x_is_nan` asserts the operation's kind only. Byte-copied:

```text
    assert_eq!(
        manifest["operation"]["filter"]["kind"].as_str(),
        Some("whole-file")
    );
```

**S0, 6 of 6 signed.**
1. **"as commit fafe33bc… holds it":** signed. The commit holds the harness alone (script).
2. **"sha256 0ece8062…":** signed. It is recomputed from that commit's blob.
3. **"after formatting":** signed. It means after the rustfmt run of R6's second turn. The R6 second report, under STEP 3, gives the sha256 before as 40ff0495…fa671 and after as 0ece8062…, from `cargo fmt` alone.
4. **"the same bytes in both builds":** signed against the records, not recomputed (the before-build worktree is off-limits). §6's R6 configurations say "the same file byte for byte". Amendment 7 item 2 has the harness copied byte for byte to the merge-base build. The R6 second report says the merge-base copy has the same sha256 by `sha256sum` on both paths, and its custodian filing note states the same check.
5. **"the file's licence header was added after the run":** signed. The series ran from 12:15:12Z to 12:26:21Z (R6 second report, BUILDS AND RUNS). The header's commit 27c6416c is at 15:56:56+01:00.
6. **"and is not in those bytes":** signed. The blob at fafe33bc begins with its module doc, and the harness at HEAD equals the header plus those bytes.

**S1, 5 of 5 signed.**
1. **The section:** docs/08 at MAIN has it. Its heading reads in full "Performance budgets (CI-enforced; regressions fail the build)"; S1 names it by its leading words, as the form's §3 does.
2. **The bullet:** the section has one first-pixels bullet.
3. **The paraphrase:** it is faithful to that bullet, is labelled as a paraphrase, and drops only the "(06)" reference.
4. **The placement:** the figures stand beside the bullet, as §6's "Where the figures go" orders.
5. **"cited here and not reproduced":** at HEAD the entry holds no quoted line and not the bullet's text (script).

**M, 16 of 16 signed.**
- **Opening paragraph:**
  1. **After both gates:** the amendment was made after the results and both build gates. The gates were filed at 15:15 and 15:31 and Amendment 8 at 15:54:41.
  2. **"(class 1)":** the template's class 1 is the post-result amendment, whose first line says so, and this one's does.
  3. **Before the corrections:** b2346392 is at 15:56:13.
  4. **"edits no prediction, no ceiling and no word of §6":** check 5, an append only.
  5. **"invalidates no result":** check 4, no compiled line changed, and the run's bytes are named.
  6. **"the advisor's; it is not the human's":** the ruling's first line says it is the advisor's ruling under the delegation of 2026-11-13.
- **Item 1:**
  7. **§6's phrase** "the same file byte for byte" is found in §6.
  8. **Amendment 7's phrase** "of the harness the branch holds, byte for byte" is found in Amendment 7 item 2.
  9. **"Both hold for the bytes R6 ran":** per the R6 second report and its filing note.
  10. **The commit and sha256:** fafe33bc holds the harness at 0ece8062… (script).
  11. **"differs from those bytes by its licence header":** check 3.
  12. **"three lines… two comment lines and an empty one":** check 3, by the kind of each line.
  13. **"found missing (its Doc-5)":** Doc-5 says the harness carries no SPDX header.
- **Item 2:**
  14. **"no line that is compiled":** check 4.
  15. **"kernel/RESULTS.md names the harness that ran by that commit and that sha256":** true at HEAD by S0. At MAIN's own commit the branch had not yet made that change; it did 2 minutes later, under "From the corrections on" in item 1.
  16. **"so the entry says of which bytes its figures are":** follows from 15.

**Q wrap: signed.**
- **The words:** fence Q, joined with single spaces, equals exactly the old line with Doc-2's replacement words in place. Nothing differs, whitespace included.
- **The prefix:** each line has the "    ///" marker, the same as the doc line before it. The line after is code (`fn float_filter`).
- **The widths:** 77, 99 and 74 characters, against the file's longest comment line of 126.
- **The clause against the code:** under `prepare_float_filter`, case (c) runs `AREA_SETTING_SET`. Case (d) runs `FLOAT_FILTER_SET` (whose names include `statistics_propagation`). That setting stays where a named column holds NaN, or where the step-4 `let _ = conn.execute_batch(AREA_SETTING_SET)` fails.

**R wrap: signed.**
- **The words:** fence R, joined, equals exactly the old line with Doc-6's words in place.
- **The prefix:** each line has the "//!" marker of the lines before and after it.
- **The widths:** 96 and 32 characters, against the file's longest comment line of 103.
- **The clause against the code:** `open_file` writes one file and calls `Dataset::open` once. Every test calls it once per file it writes, and E9 calls it once for each axis.

**Fences P and S2:** check 2 only. Both are equal as built.

## Findings
None of class Correctness, Evidence, Architecture or Documentation against the corrections. I signed every clause, so nothing goes to the advisor for its words.
- **Note N1 (Documentation; for the advisor's reading only; I propose no words).** Ruling item 7 has fence M appended "in a commit of its own". Commit 73b9693c holds Amendment 8 together with the ruling's filing and six other records (check 5's numstat). The form's change in that commit is the fence and its empty line, nothing else. Whether "of its own" means apart from the corrections or alone is for the advisor to read.
- **Note N2 (instrument).** The script's three FAIL lines come from my own criteria; they are read above and were not re-run.

## Files read
- **At MAIN, by git show:**
  - ADV-2026-12-20-15: whole.
  - ADV-2026-12-20-14: from its start through fence B, and the opening of item 4.
  - The form: §2.4, §6, §7, Amendment 7 and Amendment 8 whole, plus its section headings. By grep, the passages naming ADR-021, Amendment 1 item 2 among them.
  - The reviewer build gate: the "Documentation" block (Doc-1 to Doc-7) and grep hits for Doc-n.
  - The architect build gate: D1 to D3 and grep hits.
  - The R6 tester report -2: its opening through BUILDS AND RUNS, THE ENTRY through DEPARTURES, and the filing note.
  - docs/08_Testing.md: its first 20 lines, and the "Performance budgets" section by script.
  - docs/PREREGISTRATION-TEMPLATE.md: class 1, and a grep for class 1.
  - MAIN~1's form: by script.
- **In the checkout:**
  - The diff PRE..HEAD: the engine and kernel parts by git diff, and KNOWN-LIMITATIONS.md by script.
  - kernel/tests/nan_box_area_rows_skp.rs at HEAD: by grep, and the K2, K3 and K5 assertion blocks.
  - engine/src/stream.rs at HEAD: `Dataset::float_filter` and its doc; the constants `FLOAT_FILTER_SET`, `FLOAT_FILTER_RESET` and `AREA_SETTING_SET`; `FloatFilter`, `nan_fact`, `prepare_float_filter` and the head of `check_nan`; `produce` from its signature to just after its call of `prepare_float_filter`.
  - engine/tests/nan_box_area_rows.rs at HEAD: its first 40 lines, `open_file`, E9, and every `open_file` call by git grep.
  - kernel/tests/nan_box_area_cost.rs: at HEAD, PRE and fafe33bc, by script, and its first lines by diff.
  - kernel/RESULTS.md: the "## Item 90, R6" entry, by diff and script.
  - KNOWN-LIMITATIONS.md: by script, at PRE, b2346392 and HEAD.
- **Lead folder D:/wt-data/i90-corr-1220:** not read.
- **Written:** D:/wt-data/i90-narrow-1220/n-01-check.mjs (never run), D:/wt-data/i90-narrow-1220/n-02-check.mjs and D:/wt-data/i90-narrow-1220/n-03-output.txt.

## The script, whole (n-02-check.mjs, 21947 bytes, sha256 6b825ca23294eb506b4ad422b5c19230e99b4d1e921c3b6bba320fe2c0ceeb66)

````text
// n-02: the reviewer's narrow read of item 90's corrections (supersedes n-01 before any run: neighbour prefix test).
// Read only: git show, git diff, git log, git rev-parse.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const WT = 'D:/wt/i90-build-1220';
const HEAD = '27c6416c5f56a9dba498ed363a2b81ff59363cab';
const PRE = 'e70f4ef32307f608c7cefd01faa2b5e866ac35e0';
const BASE = 'cb861719c4c6825e0b8808fe700f181a13b47e73';
const MAIN = '73b9693c341664e3b61b3c7cb185a1cc87728884';
const RUN = 'fafe33bc5cdc234b05f156f4b24d93457fc515e7';
const ENTRY_COMMIT = '3987712cf8d3240a9fa472a9f8165ea7a40bbc07';
const RUN_SHA = '0ece806215cf82aa93420f61e686e2b328d1d696b5b30f5b528145929e2e4446';
const RULING = 'state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-15-item-90s-build-gates-taken-fence-b2-draft-11-item-3-unchanged-the-corrections-and-amendment-8.md';
const RULING14 = 'state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-14-item-90s-r6-taken-as-run-the-words-for-known-limitations-90-and-105-and-the-adr-021-note-in-five-fences.md';
const FORM = 'governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md';
const GATE_R = 'state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-build-gate-reviewer.md';
const KL = 'KNOWN-LIMITATIONS.md';
const STREAM = 'engine/src/stream.rs';
const ETEST = 'engine/tests/nan_box_area_rows.rs';
const COST = 'kernel/tests/nan_box_area_cost.rs';
const SKP = 'kernel/tests/nan_box_area_rows_skp.rs';
const RES = 'kernel/RESULTS.md';

let fails = 0;
function verdict(name, ok, detail = '') {
  if (!ok) fails++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' :: ' + detail : ''}`);
}
function git(args) {
  return execFileSync('git', ['-C', WT, ...args], { timeout: 120000, maxBuffer: 256 * 1024 * 1024 });
}
function show(rev, path) { return git(['show', `${rev}:${path}`]); }
function sha(b) { return createHash('sha256').update(b).digest('hex'); }
function u(b) {
  const s = b.toString('utf8');
  if (!Buffer.from(s, 'utf8').equals(b)) throw new Error('input is not round-trip UTF-8');
  return s;
}
function idxWhere(lines, pred) { const r = []; lines.forEach((l, i) => { if (pred(l)) r.push(i); }); return r; }
function cp(s) { return [...s].length; }

// ---------------- CHECK 1: the range ----------------
console.log('=== CHECK 1: the range');
const commits = u(git(['log', '--format=%H', '--reverse', `${PRE}..${HEAD}`])).trim().split('\n');
verdict('the range PRE..HEAD has exactly two commits', commits.length === 2, commits.join(' '));
const [C1, C2] = commits;
verdict('the second commit is HEAD', C2 === HEAD, C2);
verdict('the first commit has PRE as its only parent', u(git(['rev-parse', `${C1}^@`])).trim() === PRE);
verdict('HEAD has the first commit as its only parent', u(git(['rev-parse', `${C2}^@`])).trim() === C1);
function numstat(args) {
  return u(git(['diff', '--numstat', ...args])).trim().split('\n').filter(Boolean).map((l) => {
    const [a, d, p] = l.split('\t'); return { a: +a, d: +d, p };
  });
}
const ns1 = numstat([PRE, C1]);
console.log(`numstat ${C1}:`); ns1.forEach((r) => console.log(`  ${r.a}\t${r.d}\t${r.p}`));
verdict('the first commit changes KNOWN-LIMITATIONS.md alone', JSON.stringify(ns1.map((r) => r.p)) === JSON.stringify([KL]));
const ns2 = numstat([C1, C2]);
console.log(`numstat ${C2}:`); ns2.forEach((r) => console.log(`  ${r.a}\t${r.d}\t${r.p}`));
const want2 = [STREAM, ETEST, COST, RES].sort();
verdict('the second commit changes the four named files alone', JSON.stringify(ns2.map((r) => r.p).sort()) === JSON.stringify(want2));

const formMain = u(show(MAIN, FORM));
const fl = formMain.split('\n');
const s7 = fl.findIndex((l) => l.startsWith('## §7. Ceilings'));
const s8 = fl.findIndex((l, i) => i > s7 && l.startsWith('## '));
const ceilings = {};
let totalCeiling = null, totalFiles = null;
for (const l of fl.slice(s7, s8)) {
  const m = l.match(/^\| `([^`]+)`[^|]*\| ([\d,]+) \|$/);
  if (m) ceilings[m[1]] = +m[2].replace(/,/g, '');
  const t = l.match(/^\| \*\*Total\*\* \| \*\*([\d,]+) over (\d+) files\*\* \|$/);
  if (t) { totalCeiling = +t[1].replace(/,/g, ''); totalFiles = +t[2]; }
}
console.log('section 7 ceilings read from the form at MAIN:', JSON.stringify(ceilings), 'total', totalCeiling, 'files', totalFiles);
const nsAll = numstat([`${BASE}...${HEAD}`]);
let sum = 0;
console.log(`numstat ${BASE}...${HEAD}:`);
for (const r of nsAll) {
  const c = ceilings[r.p];
  sum += r.a + r.d;
  console.log(`  ${r.a}\t${r.d}\t${r.p}\tsum ${r.a + r.d}\tceiling ${c}`);
  verdict(`ceiling holds for ${r.p}`, c !== undefined && r.a + r.d <= c, `${r.a + r.d} of ${c}`);
}
verdict('file count within section 7', nsAll.length <= totalFiles, `${nsAll.length} of ${totalFiles}`);
verdict('total within section 7', sum <= totalCeiling, `${sum} of ${totalCeiling}`);

// ---------------- CHECK 2: byte for byte and nothing else ----------------
console.log('=== CHECK 2: the fences and the built files');
function fences(text) {
  const lines = text.split('\n');
  const out = {};
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^Fence (\S+) \((\d+) lines?, (\d+) bytes, sha256 ([0-9a-f]{64})\):$/);
    if (!m) continue;
    let j = i + 1; while (j < lines.length && lines[j] !== '```text') j++;
    let k = j + 1; while (k < lines.length && lines[k] !== '```') k++;
    if (j >= lines.length || k >= lines.length) throw new Error(`fence ${m[1]} unterminated`);
    const body = lines.slice(j + 1, k);
    out[m[1]] = { n: +m[2], bytes: +m[3], sha: m[4], lines: body, text: body.join('\n') + '\n', gap: j - i };
  }
  return out;
}
function checkFences(label, F) {
  for (const [id, f] of Object.entries(F)) {
    const b = Buffer.from(f.text, 'utf8');
    const ok = f.lines.length === f.n && b.length === f.bytes && sha(b) === f.sha;
    verdict(`${label} fence ${id} matches its own line's figures`, ok,
      `lines ${f.lines.length}/${f.n} bytes ${b.length}/${f.bytes} sha256 ${sha(b)} (line gives ${f.sha}); header-to-open gap ${f.gap}`);
  }
}
const rulingText = u(show(MAIN, RULING));
verdict('the ruling at MAIN holds no carriage return', !rulingText.includes('\r'));
const F = fences(rulingText);
verdict('the ruling has fences B2 P Q R M S0 S1 S2 and no other', JSON.stringify(Object.keys(F).sort()) === JSON.stringify(['B2', 'M', 'P', 'Q', 'R', 'S0', 'S1', 'S2']), Object.keys(F).join(' '));
checkFences('ADV-2026-12-20-15', F);
const r14 = u(show(MAIN, RULING14));
verdict('ADV-2026-12-20-14 at MAIN holds no carriage return', !r14.includes('\r'));
const F14 = fences(r14);
checkFences('ADV-2026-12-20-14', { B: F14.B });

function report(name, built, actual) {
  verdict(name, built.equals(actual), `built sha256 ${sha(built)} commit sha256 ${sha(actual)} (built ${built.length} B, commit ${actual.length} B)`);
}

// KNOWN-LIMITATIONS.md
{
  const pre = u(show(PRE, KL));
  const L = pre.split('\n');
  const bLine = F14.B.lines[0];
  const hits = idxWhere(L, (l) => l === bLine);
  verdict('fence B is one whole line of KNOWN-LIMITATIONS.md at PRE, once', hits.length === 1, `count ${hits.length}`);
  L.splice(hits[0], 1, ...F.B2.lines);
  const built = Buffer.from(L.join('\n'), 'utf8');
  report('KNOWN-LIMITATIONS.md built from PRE by item 2 equals the first commit', built, show(C1, KL));
  report('KNOWN-LIMITATIONS.md at HEAD equals the first commit (second commit leaves it)', show(HEAD, KL), show(C1, KL));
  for (const p of [STREAM, ETEST, COST, RES]) report(`${p} at the first commit equals PRE`, show(C1, p), show(PRE, p));
}

// engine/src/stream.rs
let preQLine = null;
{
  const pre = u(show(PRE, STREAM));
  const S = pre.split('\n');
  const pPhrase = '// The float-filter setting and, where they are made';
  const pBeg = idxWhere(S, (l) => l.trimStart().startsWith(pPhrase));
  const pAny = idxWhere(S, (l) => l.includes('The float-filter setting and, where they are made'));
  verdict('P: one comment line begins with the phrase', pBeg.length === 1, `begins ${pBeg.length}, contains ${pAny.length}`);
  const ip = pBeg[0];
  const threeAreComments = [0, 1, 2].every((d) => S[ip + d].trimStart().startsWith('//')) && !S[ip + 3].trimStart().startsWith('//');
  verdict('P: the old text is exactly three comment lines', threeAreComments, `line after: ${JSON.stringify(S[ip + 3])}`);
  S.splice(ip, 3, ...F.P.lines);
  const qPhrase = '(`q.bbox` is `Some`)';
  const qBeg = idxWhere(S, (l) => /^\s*\/\/\/ /.test(l) && l.replace(/^\s*\/\/\/ /, '').startsWith(qPhrase));
  const qAny = idxWhere(S, (l) => l.includes(qPhrase));
  verdict('Q: one doc line begins with the phrase', qBeg.length === 1, `begins ${qBeg.length}, contains ${qAny.length}`);
  preQLine = S[qBeg[0]];
  S.splice(qBeg[0], 1, ...F.Q.lines);
  const built = Buffer.from(S.join('\n'), 'utf8');
  report('engine/src/stream.rs built from PRE by items 4 and 5 equals HEAD', built, show(HEAD, STREAM));
}

// engine/tests/nan_box_area_rows.rs
let preRLine = null;
{
  const pre = u(show(PRE, ETEST));
  const S = pre.split('\n');
  const rPhrase = 'producer, on one open dataset per test';
  const rBeg = idxWhere(S, (l) => /^\/\/! /.test(l) && l.slice(4).startsWith(rPhrase));
  const rAny = idxWhere(S, (l) => l.includes(rPhrase));
  verdict('R: one module-doc line begins with the phrase', rBeg.length === 1, `begins ${rBeg.length}, contains ${rAny.length}`);
  preRLine = S[rBeg[0]];
  S.splice(rBeg[0], 1, ...F.R.lines);
  const built = Buffer.from(S.join('\n'), 'utf8');
  report('engine/tests/nan_box_area_rows.rs built from PRE by item 6 equals HEAD', built, show(HEAD, ETEST));
}

// kernel/tests/nan_box_area_cost.rs
{
  const skp = show(HEAD, SKP);
  let off = 0;
  for (let n = 0; n < 3; n++) off = skp.indexOf(0x0a, off) + 1;
  const hdr = skp.subarray(0, off);
  const built = Buffer.concat([hdr, show(PRE, COST)]);
  report('kernel/tests/nan_box_area_cost.rs built from PRE by item 7 equals HEAD', built, show(HEAD, COST));
}

// kernel/RESULTS.md
{
  const pre = u(show(PRE, RES));
  let L = pre.split('\n');
  const hs = idxWhere(L, (l) => l.startsWith('## Item 90, R6'));
  verdict('RESULTS: one heading begins "## Item 90, R6"', hs.length === 1, `count ${hs.length}`);
  const h = hs[0];
  let p = h + 1; while (L[p] === '') p++;
  const para = L[p];
  const count = (s, t) => s.split(t).length - 1;
  verdict('S0: "Harness:" once in the first paragraph', count(para, 'Harness:') === 1, `${count(para, 'Harness:')}`);
  const a = para.indexOf('Harness:');
  const e = para.indexOf('in both builds.', a);
  verdict('S0: "in both builds." once in the first paragraph, after "Harness:"', count(para, 'in both builds.') === 1 && e > a, `${count(para, 'in both builds.')}`);
  const oldSentence = para.slice(a, e + 'in both builds.'.length);
  verdict('S0: the old sentence occurs once in the whole file', count(pre, oldSentence) === 1, `${count(pre, oldSentence)}; old sentence ${Buffer.byteLength(oldSentence)} B`);
  L[p] = para.slice(0, a) + F.S0.lines[0] + para.slice(e + 'in both builds.'.length);
  for (const [fid, start] of [['S1', "docs/08's first-pixels line"], ['S2', "The form's section 2.4"]]) {
    const hits = idxWhere(L, (l) => l.startsWith(start));
    const any = idxWhere(L, (l) => l.includes(start));
    verdict(`${fid}: one line of the file begins with the old text`, hits.length === 1, `begins ${hits.length}, contains ${any.length}`);
    const i = hits[0];
    const shape = L[i + 1] === '' && L[i + 2].startsWith('> ') && L[i + 3] === '';
    verdict(`${fid}: the old text is that line, an empty line, a quoted line, then an empty line that stays`, shape);
    L.splice(i, 3, ...F[fid].lines);
  }
  const built = Buffer.from(L.join('\n'), 'utf8');
  report('kernel/RESULTS.md built from PRE by item 8 equals HEAD', built, show(HEAD, RES));
}

// ---------------- CHECK 3: the header ----------------
console.log('=== CHECK 3: the header');
{
  const head = show(HEAD, COST);
  const skp = show(HEAD, SKP);
  const lines3 = (b) => { const out = []; let off = 0; for (let n = 0; n < 3; n++) { const e = b.indexOf(0x0a, off) + 1; out.push(b.subarray(off, e)); off = e; } return { out, off }; };
  const H = lines3(head), K = lines3(skp);
  for (let n = 0; n < 3; n++) {
    const kind = H.out[n].toString('utf8') === '\n' ? 'empty line' : (H.out[n].toString('utf8').startsWith('//') ? 'comment line' : 'other');
    verdict(`header line ${n + 1} of the harness equals line ${n + 1} of its sibling`, H.out[n].equals(K.out[n]),
      `harness ${H.out[n].length} B sha256 ${sha(H.out[n])}; sibling ${K.out[n].length} B sha256 ${sha(K.out[n])}; ${kind}`);
  }
  verdict('the three lines together', head.subarray(0, H.off).equals(skp.subarray(0, K.off)), `${H.off} B sha256 ${sha(head.subarray(0, H.off))}`);
  report('the rest of the harness at HEAD equals the harness at PRE', head.subarray(H.off), show(PRE, COST));
  report('the harness at the run commit equals the harness at PRE', show(RUN, COST), show(PRE, COST));
  verdict('the harness at the run commit has the sha256 S0 and Amendment 8 name', sha(show(RUN, COST)) === RUN_SHA, sha(show(RUN, COST)));
  const runFirst = show(RUN, COST).toString('utf8').split('\n')[0];
  verdict('the harness at the run commit does not begin with the header', !runFirst.startsWith('// SPDX'), `its first line begins ${JSON.stringify(runFirst.slice(0, 12))}`);
  const runFiles = u(git(['diff', '--name-only', `${RUN}^`, RUN])).trim();
  verdict('the run commit holds the harness alone', runFiles === COST, runFiles);
}

// ---------------- CHECK 4: no compiled line changed ----------------
console.log('=== CHECK 4: compiled lines');
{
  const d = u(git(['diff', '-U0', PRE, HEAD, '--', '*.rs']));
  let changed = 0, bad = 0;
  for (const l of d.split('\n')) {
    if (l.startsWith('+++') || l.startsWith('---')) continue;
    if (!(l.startsWith('+') || l.startsWith('-'))) continue;
    changed++;
    const c = l.slice(1);
    if (!(c.trim() === '' || c.trimStart().startsWith('//'))) { bad++; console.log(`  not a comment: ${JSON.stringify(l.slice(0, 80))}`); }
  }
  verdict('every added or removed .rs line is empty or a comment', bad === 0, `${changed} changed lines, ${bad} not empty or comment`);
}

// ---------------- CHECK 5: Amendment 8 ----------------
console.log('=== CHECK 5: Amendment 8');
{
  const before = show(`${MAIN}~1`, FORM);
  const after = show(MAIN, FORM);
  const M = Buffer.from(F.M.text, 'utf8');
  verdict('the form at MAIN ends with fence M', after.subarray(after.length - M.length).equals(M));
  verdict('the form at MAIN~1 ends with a line feed', before[before.length - 1] === 0x0a);
  report('the form at MAIN equals the form at MAIN~1, one empty line and fence M', Buffer.concat([before, Buffer.from('\n'), M]), after);
  const files = u(git(['diff', '--numstat', `${MAIN}~1`, MAIN])).trim();
  console.log(`  files the commit MAIN changes (numstat):\n${files.split('\n').map((x) => '    ' + x).join('\n')}`);
}

// ---------------- CHECK 6: clause checks by script ----------------
console.log('=== CHECK 6: the scripted parts of the clause checks');
function wordDiff(a, b) {
  const A = a.split(/\s+/).filter(Boolean), B = b.split(/\s+/).filter(Boolean);
  const n = A.length, m = B.length;
  const T = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = A[i] === B[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const hunks = []; let i = 0, j = 0, cur = null;
  while (i < n || j < m) {
    if (i < n && j < m && A[i] === B[j]) { if (cur) { hunks.push(cur); cur = null; } i++; j++; }
    else if (j < m && (i === n || T[i][j + 1] >= T[i + 1][j])) { cur = cur || { del: [], ins: [], at: i }; cur.ins.push(B[j++]); }
    else { cur = cur || { del: [], ins: [], at: i }; cur.del.push(A[i++]); }
  }
  if (cur) hunks.push(cur);
  return { hunks, nA: n, nB: m };
}
{
  const wd = wordDiff(F14.B.lines[0], F.B2.lines[0]);
  console.log(`  fence B ${wd.nA} words, fence B2 ${wd.nB} words, ${wd.hunks.length} differing runs:`);
  for (const h of wd.hunks) console.log(`    at word ${h.at}: B has ${JSON.stringify(h.del.join(' '))} ; B2 has ${JSON.stringify(h.ins.join(' '))}`);
  verdict('fence B and fence B2 differ in exactly two runs of words', wd.hunks.length === 2);
}
{
  const skp = u(show(HEAD, SKP));
  const c = (t) => skp.split(t).length - 1;
  console.log(`  ${SKP} at HEAD: "the manifest must record the extent: {key}" x${c('"the manifest must record the extent: {key}"')}; Some("covering-bbox-intersects") x${c('Some("covering-bbox-intersects")')}; Some("whole-file") x${c('Some("whole-file")')}`);
}
const gate = u(show(MAIN, GATE_R)).split('\n');
function gateWords(startsWithOld) {
  const hits = gate.filter((l) => l.includes(`- Replace "${startsWithOld}`));
  if (hits.length !== 1) throw new Error(`gate line for ${startsWithOld}: ${hits.length}`);
  const m = hits[0].match(/Replace "(.+)" with "(.+)"$/);
  return { old: m[1], neu: m[2] };
}
const markerOf = (l) => (l.match(/^\s*\/\/[\/!]?/) || [null])[0];
function wrapCheck(label, file, preLine, prefixRe, fenceLines, doc) {
  const oldContent = preLine.replace(prefixRe, '');
  verdict(`${label}: the gate's old words occur once in the old line`, oldContent.split(doc.old).length - 1 === 1);
  const expected = oldContent.replace(doc.old, doc.neu);
  const joined = fenceLines.map((l) => l.replace(prefixRe, '')).join(' ');
  verdict(`${label}: the fence joined equals the old line with the gate's words in place`, joined === expected,
    joined === expected ? '' : JSON.stringify(wordDiff(expected, joined).hunks));
  verdict(`${label}: the same, whitespace aside`, joined.replace(/\s+/g, ' ') === expected.replace(/\s+/g, ' '));
  const headLines = u(show(HEAD, file)).split('\n');
  const first = headLines.indexOf(fenceLines[0]);
  const before = headLines[first - 1], after = headLines[first + fenceLines.length];
  const neigh = [before].concat(after.trimStart().startsWith('//') ? [after] : []);
  const wantMarker = markerOf(before);
  const okMarkers = fenceLines.every((l) => markerOf(l) === wantMarker && l.slice(wantMarker.length).startsWith(' ') && !l.slice(wantMarker.length).startsWith('  '))
    && neigh.every((l) => markerOf(l) === wantMarker);
  verdict(`${label}: each fence line keeps its comment neighbours' marker and indentation, one space after it`, okMarkers,
    `line before ${JSON.stringify(markerOf(before))}; fence ${JSON.stringify(fenceLines.map(markerOf))}; line after ${JSON.stringify(markerOf(after))}${after.trimStart().startsWith('//') ? '' : ' (not a comment: ' + JSON.stringify(after.slice(0, 30)) + ')'}`);
  const preLines = u(show(PRE, file)).split('\n');
  const comments = preLines.filter((l) => l.trimStart().startsWith('//'));
  const max = Math.max(...comments.map(cp));
  const atMax = comments.filter((l) => cp(l) === max).length;
  fenceLines.forEach((l, i) => verdict(`${label}: line ${i + 1} width within the longest comment line of its file at PRE`, cp(l) <= max, `${cp(l)} of ${max} (${atMax} lines at ${max})`));
}
wrapCheck('Q', STREAM, preQLine, /^\s*\/\/\/ /, F.Q.lines, gateWords('so that a statement with an area also runs under'));
wrapCheck('R', ETEST, preRLine, /^\/\/! /, F.R.lines, gateWords('on one open dataset per test'));
{
  const S = u(show(PRE, STREAM)).split('\n').filter((l) => l.trimStart().startsWith('//'));
  const max = Math.max(...S.map(cp));
  F.P.lines.forEach((l, i) => console.log(`  P line ${i + 1} width ${cp(l)} (longest comment line of stream.rs at PRE ${max})`));
}
{
  const d08 = u(show(MAIN, 'docs/08_Testing.md'));
  const L = d08.split('\n');
  const h = idxWhere(L, (l) => /^## Performance budgets/.test(l));
  verdict('S1: docs/08 at MAIN has one heading beginning "## Performance budgets"', h.length === 1, h.length ? JSON.stringify(L[h[0]]) : '');
  const end = L.findIndex((l, i) => i > h[0] && l.startsWith('## '));
  const bullets = L.slice(h[0], end).filter((l) => l.startsWith('- ') && /first pixels/i.test(l));
  verdict('S1: that section has one first-pixels bullet', bullets.length === 1, JSON.stringify(bullets));
  report('S1: docs/08 at HEAD equals docs/08 at MAIN', show(HEAD, 'docs/08_Testing.md'), show(MAIN, 'docs/08_Testing.md'));
  const R = u(show(HEAD, RES)).split('\n');
  const eh = R.findIndex((l) => l.startsWith('## Item 90, R6'));
  const ee = R.findIndex((l, i) => i > eh && l.startsWith('## '));
  const entry = R.slice(eh, ee === -1 ? R.length : ee);
  verdict('S1: the entry at HEAD holds fence S1 as a line', entry.includes(F.S1.lines[0]));
  verdict('S1: the entry at HEAD holds no quoted line (none beginning "> ")', !entry.some((l) => l.startsWith('> ')), `${entry.filter((l) => l.startsWith('> ')).length} quoted lines`);
  verdict('S1: the entry at HEAD does not hold the bullet text', !entry.some((l) => l.includes(bullets[0].slice(2))));
  verdict('S0: the entry at HEAD holds fence S0 in its first paragraph', entry.some((l) => l.includes(F.S0.lines[0])));
}
{
  const s6a = fl.findIndex((l) => l.startsWith('## §6. Runs'));
  const s6b = fl.findIndex((l, i) => i > s6a && l.startsWith('## '));
  const sec6 = fl.slice(s6a, s6b).join('\n');
  verdict('M: section 6 holds "the same file byte for byte"', sec6.includes('the same file byte for byte'));
  const a7 = fl.findIndex((l) => l === '### Amendment 7');
  const a8 = fl.findIndex((l) => l === '### Amendment 8');
  const item2 = fl.slice(a7, a8).filter((l) => l.startsWith('2. '));
  verdict('M: Amendment 7 item 2 holds "of the harness the branch holds, byte for byte"', item2.length === 1 && item2[0].includes('of the harness the branch holds, byte for byte'));
}
for (const c of [RUN, ENTRY_COMMIT, C1, C2]) console.log('  commit', u(git(['log', '-1', '--format=%H %cI %s', c])).trim());

console.log(fails === 0 ? 'RESULT ALL-PASS' : `RESULT ${fails} FAIL`);
process.exit(fails === 0 ? 0 : 1);
````

REPORT PATH: state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-corrections-narrow-read-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the reviewer's hand-back, whole, from the harness's saved copy of the message, which carries no indent (52009 bytes, sha256 2e08a55e10cd51417d260720e90102f5706edd84c9344a16fd069bf9e8648a67). Reviewer a010309e1887715ea, claude-opus-5-5 alone by the facts script, Bash and the hand-back its only tools, its calls from 2026-12-20T15:02:33Z to 2026-12-20T15:12:47Z; the main checkout appears only as the recorded starting folder of 30 Bash calls, the shell's own. Checked by the custodian by script, each printed passed: the branch still at 27c6416c5f56a9dba498ed363a2b81ff59363cab here and on the remote; the script the report names, n-02-check.mjs, is in its folder at the bytes and sha256 the report gives; the report holds that script whole; the report holds its output file, n-03-output.txt, whole; the first script, n-01-check.mjs, is at the bytes and sha256 the report gives; the output holds three FAIL lines, the three the report reads. The script printed three FAIL lines, each of the reviewer's own pass criteria; the report reads each, and the script was not edited or run again. Two of them, the ceiling of docs/adr/ADR-021-row-filter-on-viewport-query.md and the count of files, follow from the custodian's brief, which named the ceilings of the form's section 7 without its Amendment 1 item 2, which adds that file at 10 lines; the custodian's own check in filing the worker's report (`state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-corrections-worker-report.md`, ledger 1220zj) found the eight files each within its ceiling, that file at 10. The third is the reviewer's count of runs of differing words, which its report shows lie in the two clauses. Note N1 goes to the advisor.*
