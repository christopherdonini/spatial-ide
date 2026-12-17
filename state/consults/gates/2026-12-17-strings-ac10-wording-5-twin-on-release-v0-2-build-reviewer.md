VERDICT: PASS WITH NOTES — cut/strings-ac10-wording-5-twin-on-release-v0-2 @ 1672a45cad5adf3f11901c230cd9663e854e4577; comment clauses signed 12 of 12; sentence clauses signed 36 of 36; item 51 line 2125 B sha256 63b5a8ffe808a870e6ad70bca1e3fa6f05dc301bc2b29cbfedd05b8b582e697a; mutation record matches; AC12 true; rules kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

The gate read BASE 8a3f6cf1487fb15b2f986e407f90f062eea76091 ... 1672a45cad5adf3f11901c230cd9663e854e4577 in D:/wt/w5twin, and read the records at main's ZS 8a4d3fe2c6ba03eeaed89b6ffe692e30a4c2c95c. My scripts and logs are in D:/wt-data/w5twin-gate-1217/r (r-01 to r-73). There are no Correctness or Evidence findings. There is one Documentation finding, which must be fixed before the merge (D-1, below).

## Check 1: the diff is the form's change

Commands r-01 and r-02 (rc 0). HEAD is 1672a45cad5adf3f11901c230cd9663e854e4577, and porcelain is empty.

Command r-07, `git -C D:/wt/w5twin diff --numstat BASE...1672a45c…` (rc 0):
```
2	2	KNOWN-LIMITATIONS.md
3	1	frontends/shell/src/App.attributes.test.tsx
2	2	frontends/shell/src/App.tsx
```
Three files. 7 + 5 = 12 changed lines, within the ceiling of 30.

Command r-08, `log --format='%H %P' BASE..HEAD` (rc 0):
```
1672a45cad5adf3f11901c230cd9663e854e4577 7832de4c2da94590d08b8e9741d9a0165b88cdf1
7832de4c2da94590d08b8e9741d9a0165b88cdf1 8a3f6cf1487fb15b2f986e407f90f062eea76091
```
Command r-09, merge-base (rc 0): `8a3f6cf1487fb15b2f986e407f90f062eea76091`. There is no merge commit, and the chain leads to BASE.

Commands r-10 and r-11, `show --stat` (rc 0):
```
 3 files changed, 7 insertions(+), 5 deletions(-)
```
```
 frontends/shell/src/App.attributes.test.tsx | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```
Command r-12: `diff --name-only` piped to `grep -cE '^(state|governance)/'` printed `0` (grep rc 1, no match). No file under state/ or governance/ is in the diff.

Command r-25, `node r-25-bytes.mjs` (rc 0). It reads the blobs that `git show` extracted at BASE, 7832de4c, the head and 5dac7de9 (r-src; each rc 0), the approved draft's item-1 fence (r-23) and ADV-2026-12-16-20's two fences (r-20). Output, whole lines:
```
PASS draft fence closes on the next line
wording5 bytes 133 sha256 181898034bcc20a20913d5f09ae7437799b3897d8578e33f9d84d434b9d12c9f nonascii []
const lines head 834 main 859 base 834
PASS head const line equals main merged const line
PASS const value equals wording 5 byte for byte
PASS const value has no [P6 placeholder] mark
const line bytes 169 sha256 a7ab82814a8d35f1ce068a144ea1f8e3e0cfe4b4eebc4d9855e699d651dafc9f
PASS comment first sentence line equals main merged line
PASS comment block (opening to const) equals main merged block
comment first line bytes 529 sha256 dceb54ff313c9b9d2eb0ecb5d4d922057af71f74c86bc61f7abfc5dd35d4f92e
PASS wording 5 occurs once in App.tsx head
PASS App.tsx head with the two lines put back equals base
assertion lines head 218 main 218 c1 218 base 216
PASS head assertion line equals main merged assertion line
PASS assertion holds wording 5 in toBe exactly
PASS wording 5 occurs once in test head
RECORDED MUTATION lines head 193,212 main 193,212
it line head 214; c1 it 214
PASS RECORDED MUTATION first line equals main's
PASS RECORDED MUTATION second line equals main's with only the commit id changed
rm2 bytes 332 sha256 1067b1a7007e0a0e26ff929ceb1cdd2c7a84238681b6b5f7a69277eecd3befaf nonascii [U+2026,U+2026]
PASS test head without its two comment lines and with the old assertion equals base
test lines differing c1->head: 213 (lengths 223 223)
KL line counts base 580 head 580; c1 equals head true
KL lines differing base->head: 477,478
PASS ADV-16-20 fences close
three bytes 740 sha256 8b8af83d01eaabfa4754e4de5bbb3f02a0a34e1372c53d8b36b2565d4be6a9dc
newEnd bytes 3709 sha256 64d1d5e31229c6903f538a8e9fb3207eb7d54307c64480b9d6748e1921800053
PASS old end fence shape
oldEnd bytes 459 sha256 79f41542250863cd43d8fdc25237dc0ef740a1942576f4d80698831944683caf
PASS anchor once in base 477
PASS head 477 equals base 477 with one space and the three sentences after the anchor
ITEM51 NEW LINE 477: 2125 B without newline, sha256 63b5a8ffe808a870e6ad70bca1e3fa6f05dc301bc2b29cbfedd05b8b582e697a; with LF 2126 B sha256 eeef221f61d1864ab3ce26698450f2d50e560a536a40c63932c4d78819304e9c
PASS base 478 ends with Old end, once
PASS head 478 equals base 478 with Old end replaced by New end
PASS head 478 ends with New end once
base 478 bytes 8465 sha256 80ebad6746d65bc837dbd68879324d4448c22e894cd4f51c2801eaf169ec98ac; head 478 bytes 11715 sha256 4a41fb546bbd46210618f862c85f381cb7d56a8a5eeb2d72f5a36a3ebd3840a5
PASS item numbers list unchanged
FAILS 0
```
I recomputed the figures I rely on. They agree with the worker's report: 133, 459, 740, 3709, 529, 1384 and 8465 bytes, with their hashes.

- **Item 51's second line at the head:** 2125 B without its newline, sha256 63b5a8ffe808a870e6ad70bca1e3fa6f05dc301bc2b29cbfedd05b8b582e697a.
- **The worker's report omits these figures.** It gives only the base line (1384 B) and the reverse check. The form's open point 1 says the report records them. This is finding D-1, class Documentation, must-fix before the merge.

Command r-14, `diff 7832de4c 1672a45c` (rc 0): one line changes. The comment's second line goes from "Predicted, not yet observed: …" to "Observed at 7832de4c…: …". The second commit changes the comment's words only.

## Check 2: the files the New end names

Command r-28 (rc 0) took the 3710-byte tail of head line 478 and grepped it for paths. It found 12 full paths and the bare `App.tsx`.

Command r-27 (rc 0) ran `cat-file -e` at the head and at ZS (0 means present, 128 absent):
```
head=0 zs=0 state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md
head=128 zs=0 state/drafts/2026-12-16-known-limitations-ac10-wording-5-accepted-case-on-main-lead-data-draft.md
head=128 zs=0 state/consults/2026-12-15-advisor-draft-adv-2026-12-15-11-for-the-humans-approval-ac10-wording-5-goes-in-as-typed-the-one-case-into-known-limitations.md
head=128 zs=0 state/directives/2026-12-16-the-humans-message-adv-2026-12-15-11-approved.md
head=0 zs=0 frontends/shell/src/residency/residencyArm.ts
head=0 zs=0 frontends/shell/src/canvas/WorkingCanvas.tsx
head=0 zs=0 frontends/shell/src/residency/candidateArmSession.ts
head=0 zs=0 frontends/shell/src/canvas/limits.ts
head=0 zs=0 frontends/shell/src/App.tsx
head=0 zs=0 frontends/shell/src/canvas/tileIngest.ts
head=0 zs=0 frontends/shell/src/canvas/tileResidentSet.ts
head=0 zs=0 frontends/shell/src/attributes/values.ts
```
Three files are missing from the branch, and they are exactly the three that open point 2 names: lead-data's draft, the approved draft ADV-2026-12-15-11 and the approval. All three are on main. ADV-2026-12-17-32 item 9 already rules this gap and names it on the form, so I raise no new finding.

## Check 3: the doc comment's clauses against the head's code, by symbol

I read release/v0.2's code at the head. Main's 5dac7de9 differs from the head in values.ts, WorkingCanvas.tsx, decodeBatch.ts, limits.ts and candidateArmSession.ts (r-46). Per r-48, none of the four non-residency files' differences touches the symbols below; they are AC10 strings, `ceilingKindOf` and `keepCamera`. candidateArmSession.ts, the fifth, differs by 115 lines that I did not read as a diff. I read its `pushTileBatch` call and its `INITIAL_TILE_KEY` path at the head directly (r-42, r-43). tileIngest.ts, tileResidentSet.ts and residencyArm.ts are the same on both.

**The first sentence:**

1. "The status item for batches kept without attributes": **signed.** In App.tsx, `.attributes-not-held` is rendered in `status.residency` with `ATTRIBUTES_NOT_HELD_TEXT`.
2. "(milestone 4 PR A, section 2.2 (d))": **signed** as provenance. The same section is named in the slot's own comment and in `withinAttributes`' doc.
3. "the line's words hold on the human's own wording … (AC10; approved with ADV-2026-12-06-14 item 4 and, for the case KNOWN-LIMITATIONS item 51 tells, with ADV-2026-12-15-11)": **signed.**
   - The value equals the approved draft's item 1 byte for byte (r-25).
   - Item 4 of ADV-2026-12-06-14's draft covers "my nineteen wordings of AC10" (r-50, paraphrase).
   - Item 51 tells the case at the head.
4. "it shows when the canvas has reported a batch kept without its attribute values (`onAttributesNotHeld`, which `withinAttributes` calls when it changes a batch) for the dataset admitted": **signed.**
   - In WorkingCanvas.tsx, `withinAttributes` calls `onAttributesNotHeldRef.current` when `kept !== decoded`.
   - In App.tsx, the prop calls `setAttributesNotHeld(admitted.dataset)` only when `admitted.dataset === admittedDatasetRef.current`.
   - The status bar renders while `attributesNotHeld === admitted.dataset`, where `admitted` is the drawn view's dataset.
   - `setAttributesNotHeld` has no other call (r-31).
   - The dataset is a handle that `DatasetHandle::mint` makes for each open, so it is new on every open.
5. "and it can show when no feature on the map has lost its values": **signed.** The report comes before `ingestTileBatch`. `TileResidentSet.addBatch` drops every id already in `knownIds` and answers `accepted: null`.

**The other sentences (unchanged):**

6. The baseline arm "only the dev-gated `setResidencyArm` switch selects", and it reports before its vertex-ceiling check: **signed.**
   - `DEFAULT_RESIDENCY_ARM` is `"candidate"`.
   - The only call of `setResidencyArm` is its `registerE2eHook` registration, inside the `useEffect` that returns early on `!isInstrumentedBuild()`.
7. `pushBatch` runs `withinAttributes`, then `residentRef.current.addBatch`, which can refuse the batch (`ResidentVertexCeilingExceeded`): **signed.** `ResidentSet.addBatch` throws it.
8. "So a batch that check then refuses can still set this item": **signed**, from that order.
9. The candidate arm's `pushTileBatch` has no vertex-ceiling refusal: **signed.** `ingestTileBatch` trims and never throws.
10. `withinAttributes` runs on the decoded batch before `ingestTileBatch` evicts, trims or deduplicates it: **signed.**
11. "a batch that the vertex budget then trims to nothing, or whose every feature is already resident from another tile, can still set this item": **signed.** It is true, though narrower than the code (Amendment 2's clause 16 point; no change is asked).
12. "judged against the bytes held before that call's evictions": **signed.** The argument is `tileResidentRef.current.getBatches()`, read before `ingestTileBatch`.

12 of 12 signed.

## Check 4: the status line's sentence, the three sentences and the New end

**Wording 5:**

- W1, "Since this dataset was opened": **signed.** The handle is minted for each open, and nothing resets `attributesNotHeld` (r-64 found no other use).
- W2, "the app reached its memory limit for attributes": **signed.** In limits.ts, `withinAttributeCeiling` changes a batch only when `heldBytes + block.bytes` exceeds `RESIDENT_ATTRIBUTE_MAX_BYTES` (268,435,456).
- W3, "and could not keep attribute values for some features": **signed.**
  - **A batch trimmed to nothing:** the line stands. The app did not keep that batch's features, values included, so the clause is literally true. The New end and the comment both name this case.
  - **A batch whose every feature is already held:** the line stands while every feature keeps its values. This is the case the human accepted (approved draft item 2), and item 51 now tells it.
  - **The baseline arm's refused batch:** this needs the dev-only switch, so under the wording-blocks rule it does not block. It is recorded in the source comment's "Not covered".

**The three sentences** (T1, T2a to T2d, T3a to T3d): **9 of 9 signed.**

- "measured … with every feature it carries": `block.bytes` is `data.byteLength` of the whole batch's projected columns (`copyAttributes` in decodeBatch.ts).
- "including features the map already has": `getBatches()` is read before the dedupe.
- "does not take again a feature it still has": `knownIds` in `addBatch`.
- "says this all the same": the report comes first.
- "Every feature on the map then still has its values": the only caller of `keepMatchColumn` is `withinAttributeCeiling`.
  - Before the first batch that passes, every batch is returned unchanged.
  - The dedupe path in `addBatch` keeps the block through a row map.
  - `trimBatchToVertexBudget` carries the block unchanged.
- "unless the map let go … to make room": in `ingestTileBatch`, `planTileEviction` runs, then `evictTile`, and only then `trimBatchToVertexBudget` and `addBatch`.
- "those it then takes again … are kept as a batch past the limit is": the batch passed in is the already-changed one, either not-held or a match block.
- "those it does not take again are no longer on the map": `evictTile` deletes the owned ids from `knownIds`, and a row past the prefix is not added.

**The New end:** 24 clauses, all signed.

- The four "Not covered" clauses are signed by clauses 6 to 12 above.
- Five provenance clauses are signed against ADV-2026-12-16-20 and wording 5's form, Amendments 2 and 3. Two of them name paths absent from the branch, which is the gap in check 2.
- The code clauses (`DEFAULT_RESIDENCY_ARM`; `pushTileBatch` for every tile batch, including the `INITIAL_TILE_KEY` first look; `withinAttributeCeiling` with `residentAttributeBytes`; `onAttributesNotHeld`, `attributesNotHeld` and `ATTRIBUTES_NOT_HELD_TEXT`; `addBatch` with `knownIds` and `accepted: null`, the same tile's earlier delivery included; `keepMatchColumn`'s only caller; the evict, trim and add order; `evictTile` and `knownIds`; the prefix) are all signed:
  - `ingestAndMaybeEstablishFrame` in candidateArmSession.ts makes the only product call of `pushTileBatch`.
  - It is called for tile streams and with `INITIAL_TILE_KEY`.
  - `addBatch` drops an id on `knownIds.has(id)` whoever owns it.
- "when planTileEviction reports over budget": when `grid` is null, `overBudget` is set without `planTileEviction`, but then nothing is evicted either. Within the let-go clause this sentence governs, the clause holds.
- "neither has been observed": nothing on the branch contradicts it.

Every symbol that the comment and the New end name exists on this branch and does what they say. 3 + 9 + 24 = 36 of 36 signed.

## Check 5: the RECORDED MUTATION

Command r-56 (rc 0):
```
log has CR: false
error text from comment: AssertionError: expected 'Sinse this dataset was opened, the ap…' to be 'Since this dataset was opened, the ap…' // Object.is equality
error occurs as a whole log line: 1
comment line number 218; c1 line 218:     expect(q(".attributes-not-held")?.textContent).toBe("Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.");
c1 line 218 is the toBe assertion: true
log points at test file line: 218
comment names commit 7832de4c2da94590d08b8e9741d9a0165b88cdf1: true
c1 line 213:   // Predicted, not yet observed: the run fails at the exact-match assertion on the `.attributes-not-held` text.
```
The log's location line names the test file, line 218, column 52. That is paraphrase, because the line holds a path followed by a colon and a digit.

From w-08-m1.log (whole lines):
```
sha256 before: c00e570900589e1c4ce874913df33662926edde13501731032cfd85c83753517
sha256 after: c00e570900589e1c4ce874913df33662926edde13501731032cfd85c83753517
vitest exit 1
```
Command r-55 (rc 0) checks the timing:
- App.tsx at 7832de4c has sha256 c00e5709…3517, the "before" value.
- 7832de4c was committed at 16:35:18+01:00. The run started at 16:35:34, and its log ends at 16:35:40.
- 1672a45c was committed at 16:35:57.

So M-1 was observed at 7832de4c.

The mutation, in s-07-m1.mjs, changes `"Since` to `"Sinse` in the constant. That is one character of `ATTRIBUTES_NOT_HELD_TEXT`, which is M-1 of wording 5's form.

The comment's shape matches the file's other RECORDED MUTATION comment ("PA-R2": two `//` lines above the `it`). It equals main's merged comment byte for byte, apart from the commit id (r-25).

The two U+2026 characters are not a finding. They are vitest's own truncation, byte-copied from the log, and main's merged line holds the same characters.

## Check 6: row AC12

The row reads as follows at the head (r-61). Each sentence is judged with wording 5 in place.

- **Sentence 1** ("A Colour by … while the status bar says that some features' attributes were not held."): **true.** "says that" is indirect speech, and wording 5 states that fact.
- **Sentence 2** ("Open the file … wait until the status bar says that some features' attributes were not held."): **true**, on the same reading.
- **Sentences 3 to 5** (Style tab, Apply; watch and read; pan or zoom): wording 5 does not bear on them. They are true.
- **Expected 1** ("The map is cleared and the view moves to fit …"): wording 5 does not bear on it. It matches the branch: `resetFitForNewGeneration` clears `hasAutoFitRef` unconditionally.
- **Expected 2** ("… at most the first 10,000 rows … and the status bar still says that some features' attributes were not held (KNOWN-LIMITATIONS item 51)."): **true.**
  - `UNTILED_FIRST_LOOK_ROW_LIMIT` is 10_000.
  - Colour by never resets `attributesNotHeld`.
- **Expected 3 and 4** (record; Felt): these are instructions and a question, not statements.

"Before AC1" on AC12 ("For AC12 the file is one whose attribute data passes the map's limit of 268,435,456 bytes (KNOWN-LIMITATIONS item 51); no fixture of this document reaches it, so bring one, and record which.") names no status-bar words. Its figure equals `RESIDENT_ATTRIBUTE_MAX_BYTES`, so it is **true**.

I agree with the worker: the row describes the fact and does not quote the line. Nothing goes to the advisor. I judged none of Part AC's result-log lines.

## Check 7: the form's other lines

- **Scope:** three files, with the line numbers as stated (834, 828, 216 at the base, 477 and 478). The ceiling is 12 of 30 by merge-base numstat.
- **Two commits:** the route of Amendment 1 is kept.
- **Out-of-scope:** none of the listed items is in the diff. Only those three files changed.
- **Claims:** the commit subjects claim only that the line takes the human's words, that item 51 tells the case, and that M-1 was observed. None claims a run of the case in the app, anything on main, or any figure.
- **Form line 57:** `diff --name-only fb6e881f 8a3f6cf1` (r-73, rc 0) gives `frontends/shell/MANUAL-WALKTHROUGH.md` alone. The line is true.
- **The worker's check logs** (r-70) agree with its report:
  - w-10: 13 PASS lines;
  - w-12: rc=0;
  - w-13: 123 test files and 1573 tests passed;
  - w-11: built;
  - w-14: verify:cites PASS, rc=0.

  I did not run these checks or verify-cites myself.

## Check 8: the three rules

r-66: `sed -n 20,22p` of the human's message at ZS gives sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9. `cmp` against the form's fence gives rc 0.

- **Rules 1, 2 and 3:** none is touched. The diff changes one string, a comment, a test and two KNOWN-LIMITATIONS lines. No button, control, scroll handler, tool, camera or fit code changes. All three are kept.

## Check 9: posture

Posture (a) changes nothing: docs/09's grants, threats, sockets and predicate admission are untouched. No command, capability, network, credential or audit path is in the diff.
Posture (b) changes nothing: no protocol/, data-plane, kernel or admission code changes, so ADR-019's tickets and ADR-020's origin admission are as they were.
Posture (c) changes nothing: no commands.rs, no capabilities/ file and no src-tauri path is in the diff, and the page calls nothing new.
Posture (d) reaches none: no Rust file changes. The string reaches only the shell's frontend bundle, which the app embeds.

## Findings

**Correctness:** none.

**Evidence:** none.

**Architecture:** none.

**Documentation, must-fix before the merge:**
- **D-1:** the form's open point 1 says the worker's report records item 51's New line size and sha256 (paraphrase). The report does not. It states only base line 477 (1384 B) and the reverse check.
  - **The figures, recomputed:** 2125 B without the newline, sha256 63b5a8ffe808a870e6ad70bca1e3fa6f05dc301bc2b29cbfedd05b8b582e697a.
  - **The fix:** the pull request body states these two figures and names this gate report as their check. No code changes.

**Unsigned clauses:** none, so nothing goes to the advisor.

**Proposed changes to the doc comment or the test comment:** none.

## Files read

**At ZS (main 8a4d3fe2):**
- the twin's form, whole;
- wording 5's form, whole with its Amendments 1 to 3;
- the architect's draft, whole (sections 3 to 6 used);
- the worker's report, whole;
- ADV-2026-12-16-20, ADV-2026-12-17-32 and ADV-2026-12-06-40, each whole;
- the approved draft ADV-2026-12-15-11, whole;
- the human's approval, whole;
- ADV-2026-12-06-14's advisor draft, items 4 and 7 by grep;
- the three-rules message, lines 20 to 22 only;
- the directives listing.

**PR 427:** the merged diff 9c12278b..5dac7de9 for App.tsx and the test, and the numstat for the three files.

**At the head, App.tsx:** the doc comment and the constant; `attributesNotHeld` and `setAttributesNotHeld`; `admittedDatasetRef` and `handleAdmitted` in part; the `onAttributesNotHeld` prop; the `status.residency` render; the `setResidencyArm` hook and its gate; the `admitted` and `view` bindings.

**At the head, WorkingCanvas.tsx:** `withinAttributes`, `pushBatch` and `pushTileBatch`.

**At the head, the canvas files:**
- limits.ts by grep;
- tileIngest.ts: `ingestTileBatch` and `trimBatchToVertexBudget`;
- tileResidentSet.ts: `addBatch` and `evictTile`;
- residentSet.ts, values.ts, decodeBatch.ts, candidateArmSession.ts (`ingestAndMaybeEstablishFrame`), residencyArm.ts and tileGridConstants.ts by grep.

**At the head, the shell's other files:**
- admitDataset.ts, lines 1 to 40;
- App.attributes.test.tsx, whole by blob and lines 191 to 196;
- the AC12 row and the "Before AC1" line in MANUAL-WALKTHROUGH.md, plus a grep for AC12.

**At the head, the docs and the kernel:**
- KNOWN-LIMITATIONS.md, lines 470 to 478 and blobs at BASE, 7832de4c, the head and 5dac7de9;
- docs/09, whole;
- the Status and Context of ADR-019 and ADR-020;
- `DatasetHandle::mint` by `git grep`.

**Worker logs:** w-08-m1.log, s-07-m1.mjs and s-08-second.mjs, whole; w-09, w-10 and w-12 whole; the tails of w-11, w-13 and w-14; the folder listing.

REPORT PATH: state/consults/gates/2026-12-17-strings-ac10-wording-5-twin-on-release-v0-2-build-reviewer.md

No call was refused.
