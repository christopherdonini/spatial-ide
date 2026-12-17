DOCS MAP AT 8a3f6cf1: README 7 edits (+58/-47); QUICKSTART 1 edits (+133/-108); KNOWN-LIMITATIONS 13 edits (+61/-25); anchors found once 27 of 31 (the other 4: one span the ruling itself says occurs six times, found 6; three "absent at TIP" checks for items 91, 95, 98, found absent); open points 7

Basis: TIP = 8a3f6cf1487fb15b2f986e407f90f062eea76091 (the three files saved in m as tip-README.md, tip-QUICKSTART.md, tip-KNOWN-LIMITATIONS.md). Folder: D:/wt-data/docsmap-1217/m. Scripts: m-01-inventory.mjs, m-02-map.mjs (the run that counts is tag c; log m-03-log-c.txt, 113 lines; results m-03-result-c-README.md, -QUICKSTART.md, -KNOWN-LIMITATIONS.md; per-edit before/after copies in m-03-run-c). Runs a and b stopped on my own script errors (a bad path join, a span pattern) before any result; their logs and folders are left. m-02-map-v1-unused.mjs is a copy made before one edit. Inventory log: D:/wt-data/docsmap-1217/m/m-01-inventory.log, 62 lines (every fence with line range, marker, line count, sha12 of body plus final newline; every inline Old/New span).

Mechanics found by script, not stated in the sources:
- The "ten sentences": consult state/consults/2026-11-22-untiled-reissue-mint-window-v0-2-line-architect-draft-2.md, second fence under Words, body is its line 23, 867 bytes. sha256 41d53a78078ea37f1f90807b23e113dc8e8e00904377697fcdbb1baa462c52a8 matches ADV-36 only when hashed WITHOUT a final newline (with it: b534dadc1842...). The script takes the line without a newline.
- The Part B draft file's sha256 is edb6dfd2ab4184f471ae6df0ecf607e5c827e23e9cab8f2b9497f9537378681f, as ADV-48 names.
- Fence sha12 below = body lines plus one final newline.

## README (TIP 123 lines). Order of application as listed.
| E | source (fence lines of the source file, sha12) | operation | anchors at TIP (count) | superseded / composed | lines |
|---|---|---|---|---|---|
| R1 | ADV-34 item 1 fence lines 12-49, d6d03163198a; corrected by ADV-40 item 1 (inline Old two spaces + "map to the features that match;" -> New "...matching features the map has loaded;"), ADV-40 item 2 fence 14-22 2e47b555ae45, ADV-49 item 10 Old fence 89-90 cf9f138446db / New fence 96-97 2de96cab3d15 | replace from heading to the line before "## What this repository is" by composed text plus one empty line | "## What works today" line 12 (1); "## What this repository is" line 43 (1). Fence-internal anchors, each 1: the N40 item 1 Old; "Every sentence of that list" start and "claimed for it." end; the N49 Old two lines | ADV-34's evidence paragraph (9 lines) is replaced whole by ADV-40 item 2 (9 lines); two of its lines then by ADV-49 item 10. Composed: after N40 item 1 38 lines sha256 20c82b3a6723b152d1a229bd4869d8990e2bee11d5e392e9409635b64df24444; after N40 item 2 38 lines 22044945b8dd70806c6064c22d12bb8f5e12efd50b1ae6db95586f7d9b614e39; FINAL 38 lines (plus the one empty line when entered) 6a5ef6dfc63cc884eff65afc2ae20aaf53b46c8b015877c81768537aeee415f8 | +36/-28 |
| R2 | ADV-34 item 2 fence 55-70 4cd98e22c58e; ADV-40 item 4 fence 40-44 1d067a229b7c | replace Install from its heading to the line before "## First five minutes" by composed text plus one empty line | "## Install" line 72 (1); "## First five minutes" line 88 (1); fence anchor "check this release offers" (1, last 4 lines of the fence) | ADV-40 item 4 replaces the fence's last 4 lines by 5. Composed 17 lines 78458c4c4d225ad201af30ade556f72b4c4977f40f3ab8378672f46242617afc | +15/-13 |
| R3 | ADV-34 item 3 fence 76-80 03c5ac44ffa5; ADV-40 item 3 fence 32-34 36a98844a723 | replace First five minutes from heading to the line before "## Local-first" by composed text plus one empty line | "## First five minutes" line 88 (1); "## Local-first" line 94 (1) | ADV-40 item 3 replaces the fence's three lines under the heading. Composed 5 lines 5236dda7da1e4647a420b5b463c7b01269aee187b2ab44a8ea7e5f5038f5b7ad | +3/-3 |
| R4 | ADV-34 item 4, inline span 1 | Old "Part M opened all three on the packaged build (M3)" -> New "... of v0.1.0 (M3)" | line 104 (1) | none | +1/-1 |
| R5 | ADV-34 item 4, inline span 2 | Old "in all three build modes (M12)" -> New "in all three build modes of v0.1.0 (M12)" | line 106 (1) | its result is overwritten by R7 (same bytes either way) | +1/-1 |
| R6 | ADV-34 item 4, inline span 3 | Old "rather than a silent load (M13)." -> New "rather than a silent load (M13, on v0.1.0)." | line 107 (1) | overwritten by R7, same bytes | +1/-1 |
| R7 | ADV-40 item 5 fence 52-54 dfc02699eb4d | replace from "in all three build modes of v0.1.0 (M12)" to "(M13, on v0.1.0)." (the paragraph's last two lines, now lines 116-117 after R1-R6) by the 3-line fence | start and end exist only after R5 and R6 (TIP count 0; at application 1 each) | text of R5 and R6 inside this range is superseded in whole | +3/-2 |

README step 4: TIP 7800 bytes, sha256 0fab409de34bd3fa0b900b8e9634a5cc565f886177cb2d7ce50690da1661ce73; result 8891 bytes, 134 lines, sha256 3e5897f2f56305185d9c2ec9d93bdb84d9a256eb6e4b7535248db6b31cdb8259; numstat TIP->result:
```
58	47
```
Not in this piece (main's README only): ADV-34 item 10 and ADV-40 item 9 (fences 107-123 bd7f23ab76fa and 68-69 8345aa5d6bd3).

## QUICKSTART (TIP 134 lines)
| E | source | operation | anchors | superseded / composed | lines |
|---|---|---|---|---|---|
| Q1 | draft state/drafts/2026-12-17-v0-2-docs-only-piece-quickstart-for-v0-2-0-architect-draft.md section 1 fence lines 10-168, 922e85907d28 (ADV-41 item 1); ADV-41 item 2 inline Old/New (double-backtick spans) and ADV-41 item 3 Old fence 16-17 c4a92d412070 / New fence 23-24 d358c98204ec | replace the file whole by the composed text | whole file (no anchor); fence-internal anchors, each 1: the item 2 Old span, the item 3 Old two lines | composed 159 lines, sha256 c6962f20ebb214c91f3abf3724e74d52a6ef46eb811fe9f2fc9d61fc6b153ad6 | +133/-108 |

QUICKSTART step 4: TIP 9928 bytes, sha256 2116f7895eb240c020f4002ba4caf0718011e7dabd2cc3cd4954ae3f7e11caeb; result 11573 bytes, 159 lines, sha256 c6962f20ebb214c91f3abf3724e74d52a6ef46eb811fe9f2fc9d61fc6b153ad6; numstat:
```
133	108
```
ADV-40 item 4 changes no QUICKSTART line (its words are the README's R2).

## KNOWN-LIMITATIONS (TIP 579 lines). File order; line numbers are TIP's.
| E | source | operation | anchors at TIP (count) | superseded / composed | lines |
|---|---|---|---|---|---|
| K1 | ADV-49 item 1 fence 10-29 8a29d5a8eb9d (20 lines) | replace the title through the end of the italic paragraph | title line 1 (1); end line 12 "no performance claim at all (...).*" (1) | replaces ADV-36 item 1 fence 12-31 00fba86a8658 whole | +20/-12 |
| K2a | ADV-36 item 2, inline | Old **On `main` (not the v0.1.0 artifact above).** -> New **In v0.2.0 (not in the v0.1.0 artifact above).** | lines 60, 70, 80, 139, 182, 239: 6 (ruling says six) | none | +6/-6 |
| K2b | ADV-36 item 2, inline | Old **Per-platform support levels on `main` ...** -> New "... in v0.2.0 (not in the v0.1.0 artifact above).**" | line 20 (1) | none | +1/-1 |
| K2c | ADV-36 item 2, inline | Old "On `main` (not the v0.1.0 artifact above), the map's own load" -> "In v0.2.0 (...), the map's own load" | line 195 (1) | none | +1/-1 |
| K2d | ADV-36 item 2, inline | Old "On main, fixed by export-current-view-after-unreported-fit:" -> "In v0.2.0, fixed by ..." | line 224 (1) | none | +1/-1 |
| K3 | architect draft Part B section 2 fence line 110 5acc1bc43cd4 (ADV-48 item 3) | insert after the sentence "a line says so when the style, Colour by or the view is not restored." | line 80 (1) | none; one space put before it by my script (open point 3) | +1/-1 |
| K4 | ADV-49 item 3 fence line 46 23e4fc6504ed | add as the last paragraph of item 9, after its last line (line 129, an HTML comment), indented 3 spaces | item 9 line 120 (1); "10. **One file per session" line 131 (1) | replaces ADV-36 item 4 fence line 53 13e6858cfd3f whole | +1/-0 |
| K5 | ADV-36 item 6 fence line 67 7f9359c4b47f | add as the last paragraph of item 14 after its last line (line 174, comment), indented 4 spaces | item 14 line 168 (1); "15. **The installer bundles no Visual C++" line 176 (1) | ADV-49 item 5: the paragraph stands; no edit beyond this | +1/-0 |
| K6 | ADV-49 item 4: Old fence line 54 2b1eedb1457e / New fence line 60 8ec9bd6d9615 | replace Old span with New | Old span, line 224 (1) | none; New's two quoted spans are to be taken from the code (open point 5) | +1/-1 |
| K7 | ADV-36 item 5 fence line 59 9fb5ab100312 | insert an empty line and the paragraph after the comment under "*Found 2026-11-16, true of v0.1.0" | paragraph line 230 (1); next line 231 begins with the comment opener | none | +2/-0 |
| K8 | ADV-36 item 3 fence 45-47 bc5973bea590 (lines 1-2: heading, empty line) + ADV-49 item 2 fence 37-38 d8dbe92704f9 | replace the heading and its two italic lines (TIP lines 242-245) | heading line 242 (1); end line 245 (1) | ADV-36's italic line is replaced by ADV-49's two lines; the heading as ruled. Composed 4 lines sha256 d602bd1e0e4e9abe0c19afbf3784c56764bab434d1fa33b38f67e6bf7b9a6700 | +3/-3 |
| K9 | ten sentences (consult line 23, 867 B, hash above) + ADV-36 item 7 fences line 75 5cd881f8ef41 and line 81 9921454ef7bd | after "it has not been seen in the running app." add, one space before each, the three | line 541 (1) | ADV-37 item 3's closing sentence is not carried (the third fence is "in place of" it) | +1/-1 |
| K10 | ADV-36 item 8 fences 89-90 1eecfdc13e4a (91), 94-95 e1ff6df3ddff (92), 99-100 6f88a582fb0a (93), then items 94-98; ADV-49 items 6, 7; ADV-48 items 1, 2, 4 | append at end of file, after item 77, each item with an empty line before it, in number order 91 to 98; no comment lines (open point 1) | item 77 line 576 (1); lines starting "91. ", "95. ", "98. " absent (0 each, as expected) | item 93: the Old last sentence (inline, ADV-49 item 6) replaced by fence line 70 22a4c13bf9ea; composed 2 lines sha256 214a95e438e872132d7313e3d177b00d52731b2064e1ff0a329d03c7dca5c007. Item 94: ADV-49 item 7 fence 76-77 fb9d04c29868 replaces ADV-36's 104-105 316da8b83bed whole (2 lines, sha256 fb9d04c2986857519404d09591cb5569ec58466cc5377896b2450715a14816ff). Items 95, 96, 97 = draft fences 11-12 5fa529228b4a, 35-36 312daee1927d, 58-59 cff4f2ce458d as filed. Item 98 = draft fence 80-81 6741fb08e80e with ADV-48 item 2's Old/New (Old found once): composed 2 lines sha256 e6673984f81778aa95e7ce35b0ad1c86f9a45ddd475fc4fa82ae57a7f68b5133. Draft section 3(a) (fence 125, 5d701f8f4041) is not used (ADV-48 item 2 carries its words); 3(b) (fence 140) is main's, at the merge after the tag (ADV-48 item 6) | +24/-0 |

KNOWN-LIMITATIONS step 4: TIP 274874 bytes, sha256 bf346fef0890ebf25f132da064284b98bedb1c92cb04996d4f8a15f162300762; result 285373 bytes, 615 lines, sha256 de07265dc8f5ff2fdde8ff1f78bb460073ec2e9b08459bcbc99f7705850ca1a4; numstat:
```
61	25
```
No edit, by ruling: ADV-49 item 5 (item 14 paragraph stands), item 8 (items 91, 92, Part A items 2, 5, 7 stand), item 9 (walkthrough row N9 stays); ADV-48 item 5 (item 73 stays). ADV-40 items 6, 7, 8 and ADV-49 item 11 are reviewer reads, not edits.

## Open points
1. Comments, pattern only. ADV-36 item 9, ADV-49 item 11 last paragraph, ADV-48 item 4 give a pattern and no text. Byte-copied:
```
9. **Each new paragraph and item carries a comment,** on the line after it, in the worker's hand from this pattern: that the wording is the advisor's under the delegation of 2026-11-13 and not the human's words, ruled in this ruling by its id and item, and that each clause was checked against `release/v0.2` at the commit and in the file that the clause check names. For item 68 the comment that is there gets one sentence more, saying the same of the added sentences and naming ADV-2026-11-22-37 for the ten. For item 93 it names the human's filed answers of 2026-12-16 and row Z3.
   The comment under each paragraph or item this ruling changes names this ruling beside ADV-2026-12-17-36, in the pattern of that ruling's item 9.
4. **The four items stand after item 94,** in the order of their numbers, each followed by its comment line in the pattern ADV-2026-12-17-36 gives, naming this ruling and the draft. The worker's script takes every fence from the filed draft and types none.
```
Places that carry one on this map: K4, K5, K7, K9 (the existing comment under item 68, line 542, gets one sentence more), the eight items of K10. Whether K1, K3, K6, K8 (changed by ADV-49 or ADV-48) carry one is not stated. No comment is entered in my result copies.
2. Another ruling's change to the file: ADV-2026-11-22-37 item 4 accepts the consult draft's comment words for item 68 (consult fences at its lines 127-129 and 133-135) "at the place it gives"; the anchor "For a Clear the filter recorded is none, so the earlier view's tiles are asked for unfiltered." occurs once at TIP (line 542). ADV-36 item 7 says "Nothing else of item 68 changes". Unmapped. Choice left: whether those comment words land in this piece.
3. Placement words not given: K4 and K5 say "after the item's last line" (that line is an HTML comment) and "indented as the item is" but not whether an empty line precedes; K3 says "placed where the draft says" and no separator (the anchor is followed by " Nothing restores them from the session record."); K10 says an empty line before items 91-94 and "stand after item 94" for 95-98. My copies: no empty line for K4, K5; one space for K3; an empty line before each of 91-98. These change the numstat by at most a line each.
4. (merged into 3.) not used.
5. K6: ADV-49 item 4 says "The worker's script takes the two quoted spans from the string of the row-scope sentence at the piece's head and types neither." The ruling names no file or symbol beyond "the row-scope sentence of the shell's publish module". Choice left: the source string's location. My copy carries the New fence as typed in the ruling; the code at the head was not read.
6. QUICKSTART length: ADV-41 says "158 lines" and the draft says 158, "counted by me from the title line to the last text line"; the fence body, lines 10-168 of the draft, is 159 lines, and the composed file is 159 (no blank line at the end). Choice left: which count is the gate's.
7. Composition reading: ADV-49 item 2 replaces "the two lines in italics under the middle heading" while ADV-36 item 3's fence holds one italic line (TIP has two). I composed heading + empty line + ADV-49's two lines and replaced TIP lines 242-245; the sources do not say this in terms.
(Not open, noted: R5, R6 and the ADV-34 spans 2 and 3 are wholly overwritten by R7. K2a's count of 6 is the ruling's own.)

## Run facts
df -m /d /c at start: D 185269 MB free, C 98436 MB free. At end: D 184710, C 98432. No stop condition.
Read: the 7 rulings (ADV-34, -35, -36, -40, -41, -48, -49), -33, -46, -26, -28, -06 item 4, -30 (greps), -07 (grep), ADV-2026-11-22-37, the two drafts, the 2026-11-22 consult draft, and the three TIP files by git show. Departures from the brief: I read the consult draft and ADV-2026-11-22-37 and -26 (the ten sentences need them); I ran no git grep. Model: Sonnet 5.5, no override; no context handoff. Pre-gate four classes: no cross-module code written; every claim above points to a log line in m-03-log-c.txt; no user-facing message written; every anchor asserted at the moment of application (a miss stops the script).

REPORT PATH: state/drafts/2026-12-17-v0-2-docs-only-piece-the-edit-map-worker-draft.md

No call was refused.
