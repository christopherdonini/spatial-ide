WORDING 5 TWIN DRAFTED ON release/v0.2 fb6e881f: case exists yes; places 3; untrue clauses 0; files 3; lines about 12; open points 7

Reviewed: release/v0.2 @ fb6e881fc569f60b1c003ea44154e457545531e6 (read-only worktree D:/wt/read-docs-v02-1217). Rulings were read on main @ 22df9c59011d2ab7101ae5b07237f556e763c5ed. Wording 5's form was read as main has it at 74f4b2ac, and PR 427 as the merge 5dac7de9 against its first parent 9c12278b.

Everything below is paraphrase unless it is marked verbatim. Verbatim fences were copied by me from the tool's read of the named source. They were not copied by a script, so the form's script must byte-copy each one again and compute its size and sha256.

---

## 1. Does the case exist on release/v0.2? Yes.

**The case, as wording 5's form states it** (Amendment 3, D2, paraphrase). The status line can show when no feature has lost its values. This happens when the first batch to pass the limit is measured with features the map already holds and then drops them as duplicates.

**On the branch, by symbol:**
- **Measured with every feature it carries.** `pushTileBatch` in `frontends/shell/src/canvas/WorkingCanvas.tsx` calls `withinAttributes(decodeBatch(...), tileResidentRef.current.getBatches())` before `ingestTileBatch`.
- **The measure is the whole batch.** `withinAttributeCeiling` in `frontends/shell/src/canvas/limits.ts` compares `heldBytes + block.bytes` with `RESIDENT_ATTRIBUTE_MAX_BYTES`. `block.bytes` is `data.byteLength` of the whole batch's projected columns (`copyAttributes` in `frontends/shell/src/canvas/decodeBatch.ts`).
- **The report comes before the dedupe.** `withinAttributes` calls `onAttributesNotHeldRef.current` when `kept !== decoded`. That is before `ingestTileBatch` hands the batch to `TileResidentSet.addBatch`.
- **Duplicates are dropped.** In `frontends/shell/src/canvas/tileResidentSet.ts`, `addBatch` drops every id in `knownIds` and returns `{ accepted: null, ... }` when nothing is kept.
- **The arm that ships.** `DEFAULT_RESIDENCY_ARM` is `"candidate"` in `frontends/shell/src/residency/residencyArm.ts`.
- **What the status bar shows.** In `App.tsx`, the `onAttributesNotHeld` prop sets `attributesNotHeld`, and the status bar renders `ATTRIBUTES_NOT_HELD_TEXT` while `attributesNotHeld === admitted.dataset`.

The code path is the same as on main for every symbol the form's texts name.

## 2. The five lines, for the twin

- **Authority:** as wording 5's form, plus:
  - wording 5's form at 74f4b2ac with its Amendments 1 to 3;
  - ADV-2026-12-16-02 part A, item 1, last bullet;
  - ADV-2026-12-16-13 item 6 and ADV-2026-12-16-20 item 4 (the twin takes ADV-2026-12-16-20's texts);
  - ADV-2026-12-06-40 item 5 (the twins: the same strings as they apply on that branch, their own form of the same class, the range from release/v0.2, no merge of main, no record path, the advisor checks and merges);
  - ADV-2026-12-15-07 item 25 (the twin's draft searches release/v0.2 for its Olds first);
  - ADV-2026-12-06-14 item 7 and ADV-2026-12-17-30 item 3, both from the brief, not read by me (open point 6);
  - this draft.
- **Scope:** the same three files as wording 5's form, on the branch. The line numbers differ.
  - `frontends/shell/src/App.tsx` at fb6e881f: the constant is on line 834, and the doc comment's first sentence is on line 828. On main they were on lines 859 and 853.
  - `frontends/shell/src/App.attributes.test.tsx`: the test's assertion is on line 216, as on main.
  - `KNOWN-LIMITATIONS.md`: item 51's second line is line 477 and its comment line is line 478. On main they were 478 and 479.
  - Ceiling: 30 changed lines, counted by `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD`. A fourth file, or a count over 30, stops the piece.
- **Change:** as wording 5's form, with its amendments' texts in place. One branch cut from origin/release/v0.2, and the two-commit route of Amendment 1. The differences:
  - (2) The doc comment's first sentence becomes main's merged sentence, byte for byte from `pr427-net.diff` (open point 4). D1 is already inside it.
  - (3) The New line is built by script from the branch's own Old line: one space and the three sentences of ADV-2026-12-16-20 item 1, after the anchor sentence. The size and hash are computed by the script. They do not equal the form's 2379 bytes and `56c5d0de…` (open point 1).
  - (4) The New end is ADV-2026-12-16-20 item 2's text.
- **Tests+mutation:**
  - The test keeps its name. Its assertion on line 216 becomes the exact match, as on main.
  - M-1 is observed at the twin's own first commit. The RECORDED MUTATION comment names that commit in full, in the second commit (open point 3).
  - Checks, each with its exit code, at the twin's head:
    - the shell's vitest run, whole;
    - `npx tsc --noEmit`;
    - the shell's build;
    - `node scripts/plan/verify-cites.mjs`, in the foreground (ADV-2026-12-12-27 item 6). The script exists on the branch.
- **Out-of-scope:**
  - main;
  - every other line of KNOWN-LIMITATIONS, including item 51's own Colour-by refill sentence as the branch has it;
  - the Feature tab's `NOT_HELD_TEXT` and the Table's not-held text;
  - the canvas, residency and limits files;
  - the e2e suites and their README;
  - `MANUAL-WALKTHROUGH.md`, unless the AC12 check finds a sentence untrue;
  - the G-AC10 shell twin's strings;
  - any merge of main;
  - the sitting folder (ADV-2026-12-06-40 item 5).
  - The line names no §21a category, as Round 25 requires.

## 3. The strings

### Place A: the status line, `ATTRIBUTES_NOT_HELD_TEXT` in `frontends/shell/src/App.tsx`

Old on the branch (line 834 at fb6e881f), verbatim:
````text
const ATTRIBUTES_NOT_HELD_TEXT = "[P6 placeholder] Some features' attributes were not held since this dataset was opened: the resident attribute limit was reached.";
````
By my reading it equals main's Old before PR 427 (the diff's minus line). The script proves it by bytes.

New value, verbatim, from wording 5's form (133 bytes, sha256 `181898034bcc20a20913d5f09ae7437799b3897d8578e33f9d84d434b9d12c9f`). It is the human's wording.
````text
Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.
````

Its doc comment's first sentence.
- Old on the branch (line 828), verbatim:
````text
 * The status item for batches kept without attributes (a P6 placeholder; milestone 4 PR A, section 2.2 (d)): it states the canvas's fact only.
````
  It equals main's Old (form, "Today's first sentence").
- New, verbatim from `pr427-net.diff` (the plus line of the App.tsx hunk):
````text
 * The status item for batches kept without attributes (milestone 4 PR A, section 2.2 (d)); the line's words hold on the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4 and, for the case KNOWN-LIMITATIONS item 51 tells, with ADV-2026-12-15-11): it shows when the canvas has reported a batch kept without its attribute values (`onAttributesNotHeld`, which `withinAttributes` calls when it changes a batch) for the dataset admitted, and it can show when no feature on the map has lost its values.
````
- The comment's other three lines (lines 830 to 832) equal the diff's context lines. They stay.

The test's assertion.
- Old (line 216), verbatim: `    expect(q(".attributes-not-held")?.textContent).toContain("not held");`
- New, verbatim from the diff: `    expect(q(".attributes-not-held")?.textContent).toBe("Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.");`

### Place B: item 51's second line, `KNOWN-LIMITATIONS.md` line 477 at fb6e881f

**The branch's Old differs from main's Old in one place.** In the sentence on Colour by, the branch reads, verbatim:
````text
If you apply Colour by on a column the map is not already coloured by while the status bar says that attributes were not held, the map is cleared and the view moves to fit the first features that arrive; the status bar still says that attributes were not held.
````
Main's Old (the form's Old fence) reads there "…the map is cleared and, once its first data load completes, filled again for the view it shows; the view does not move, unless … as it would have. The status bar still says that attributes were not held." Main's colour-by-refill-keeps-the-view piece is not on the branch. By my reading every other byte of the line is equal. The anchor sentence stands once on the branch's line: "From the first such batch until the next dataset is opened, the status bar says that some features' attributes were not held."

The three sentences to insert after the anchor, with one space joining them on each side. Verbatim from ADV-2026-12-16-20 item 1 (and wording 5's form, Amendment 3, D2): 740 bytes, sha256 `8b8af83d01eaabfa4754e4de5bbb3f02a0a34e1372c53d8b36b2565d4be6a9dc`. They are the advisor's wording, not the human's.
````text
The status bar can say this when no feature has lost its attribute values. A batch is measured against the limit with every feature it carries, including features the map already has from an earlier batch, and the map does not take again a feature it still has; so when the first batch to go past the limit holds only features the map already has, the status bar says this all the same. Every feature on the map then still has its values, unless the map let go of some of those features to make room as that batch arrived: those it then takes again from that batch are kept as a batch past the limit is, without their attribute values or with the one column the map is coloured by, and those it does not take again are no longer on the map.
````
The New line is the branch's Old line with these sentences inserted. Its size and hash are the script's to compute.

### Place C: item 51's comment line, `KNOWN-LIMITATIONS.md` line 478 at fb6e881f

**Old end.** By my reading, the branch's line ends with the form's Old end: 459 bytes, sha256 `79f41542250863cd43d8fdc25237dc0ef740a1942576f4d80698831944683caf`, beginning "Not covered (Amendment 4 rows 4 and 13):" and ending "(App.tsx, the comment on ATTRIBUTES_NOT_HELD_TEXT). -->". Earlier in the line, the branch's comment differs from main's:
- it has no COLOUR-BY-REFILL clause;
- it has no keepCamera clause after `resetFitForNewGeneration`;
- the pins for `reissueUnrestricted` and `resetFitForNewGeneration` are at 203ceef1.

The twin replaces only the end, so none of those differences is touched.

**New end.** Verbatim from ADV-2026-12-16-20 item 2 (and wording 5's form, Amendment 3, D3): 3709 bytes, sha256 `64d1d5e31229c6903f538a8e9fb3207eb7d54307c64480b9d6748e1921800053`. It is the advisor's wording.
````text
Not covered (Amendment 4 rows 4 and 13): the dev-only baseline arm reports a batch before the resident set's ceiling checks, and the candidate arm reports it before it evicts, trims or deduplicates, judged against the bytes held before that push's evictions; so a batch that is then refused or trimmed to nothing can still set the status item (App.tsx, the comment on ATTRIBUTES_NOT_HELD_TEXT). The three sentences that begin "The status bar can say this when no feature has lost" are the advisor's wording under the human's delegation of 2026-11-13 (state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md, items 2 and 3), not the human's words, ruled in ADV-2026-12-16-04 item 1 on lead-data's draft (state/drafts/2026-12-16-known-limitations-ac10-wording-5-accepted-case-on-main-lead-data-draft.md) and changed in ADV-2026-12-16-13 item 2 on the build reviewer's finding D2 and in ADV-2026-12-16-20 item 1 on finding N1 of the reviewer's narrow read, for the case the human accepted in approving ADV-2026-12-15-11 (state/consults/2026-12-15-advisor-draft-adv-2026-12-15-11-for-the-humans-approval-ac10-wording-5-goes-in-as-typed-the-one-case-into-known-limitations.md, item 2; the approval, state/directives/2026-12-16-the-humans-message-adv-2026-12-15-11-approved.md), placed by ADV-2026-12-16-02 item 1 beside the status line's words as the human typed them. Where the code does each clause, in the candidate arm (DEFAULT_RESIDENCY_ARM in frontends/shell/src/residency/residencyArm.ts), by symbol: pushTileBatch in frontends/shell/src/canvas/WorkingCanvas.tsx calls withinAttributes on the decoded batch before ingestTileBatch, for every tile batch, the untiled first look's under INITIAL_TILE_KEY included (the pushTileBatch call in frontends/shell/src/residency/candidateArmSession.ts); withinAttributes judges it by withinAttributeCeiling in frontends/shell/src/canvas/limits.ts, which adds the decoded block's bytes, every row's, to residentAttributeBytes of the batches the tile set holds and compares the sum with RESIDENT_ATTRIBUTE_MAX_BYTES; a changed batch calls onAttributesNotHeld, which sets attributesNotHeld in frontends/shell/src/App.tsx, and the status bar shows ATTRIBUTES_NOT_HELD_TEXT; ingestTileBatch in frontends/shell/src/canvas/tileIngest.ts hands the batch to TileResidentSet.addBatch in frontends/shell/src/canvas/tileResidentSet.ts, which drops every row whose id is in knownIds, the same tile's earlier delivery included, and answers accepted null when every row is dropped; before the first batch that passes, withinAttributeCeiling has returned every batch unchanged and keepMatchColumn in frontends/shell/src/attributes/values.ts, which only withinAttributeCeiling calls, has made no match block, so every feature the map holds has its block. The clause that begins "unless the map let go": in the same pushTileBatch call, ingestTileBatch can evict a tile outside the view to make room (planTileEviction, then TileResidentSet.evictTile, before trimBatchToVertexBudget and addBatch); evictTile takes out of knownIds the ids of the rows that tile owned, so addBatch takes those of its rows that are in what ingestTileBatch passes it of this batch, and withinAttributeCeiling has already changed this batch (its block is not-held, or the match block keepMatchColumn made). What ingestTileBatch passes is the whole batch, or, when planTileEviction reports over budget, the prefix trimBatchToVertexBudget keeps; a row that tile owned which lies past the prefix is not taken again, and its feature is then no longer on the map. The case and this clause are read from the code; neither has been observed. -->
````

## 4. The clause check on release/v0.2 (fb6e881f)

### Wording 5
- **"Since this dataset was opened"**: true.
  - The `onAttributesNotHeld` prop in `App.tsx` sets `attributesNotHeld` only when `admitted.dataset === admittedDatasetRef.current`.
  - The status slot shows the item only while `attributesNotHeld === admitted.dataset`.
- **"the app reached its memory limit for attributes"**: true in the sense the human accepted. `withinAttributeCeiling` changes a batch only when `heldBytes + block.bytes > RESIDENT_ATTRIBUTE_MAX_BYTES`.
- **"could not keep attribute values for some features"**: true, except in the case the human accepted (ADV-2026-12-15-11 item 2), which item 51 tells.
  - The batch trimmed to nothing is true, as ADV-2026-12-16-04 item 2 rules.
  - The refused batch of the dev-only baseline arm stays "Not covered".
  - No untrue clause outside the accepted case.

### The doc comment's new first sentence
- **The "AC10; approved with …" clause**: says whose words the line holds. It is a provenance clause, cited by ruling id only.
- **"it shows when the canvas has reported a batch kept without its attribute values (`onAttributesNotHeld`, which `withinAttributes` calls when it changes a batch) for the dataset admitted"**: true. See `withinAttributes` in `WorkingCanvas.tsx` (`kept !== decoded`), the App prop, and the status slot.
- **"it can show when no feature on the map has lost its values"**: true, by section 1.
- **The comment's unchanged lines 830 to 832**: true on the branch.
  - `pushBatch` calls `withinAttributes` and then `residentRef.current.addBatch`, which throws `ResidentVertexCeilingExceeded`.
  - `pushTileBatch` calls `withinAttributes` before `ingestTileBatch`.

### The three sentences
- **S1**: true, by section 1.
- **S2**, true clause by clause:
  - "measured … with every feature it carries": `block.bytes` is the whole decoded block (`copyAttributes`).
  - "including features the map already has": the held set is `getBatches()`, read before the dedupe.
  - "does not take again a feature it still has": `addBatch` and `knownIds`.
  - "says this all the same": the report comes before `ingestTileBatch`.
- **S3**, true clause by clause:
  - "Every feature … still has its values": before the first batch that passes, `withinAttributeCeiling` returns every batch unchanged. Only `limits.ts` sets `"not-held"` outside tests (Grep), and `keepMatchColumn`'s only caller is `withinAttributeCeiling`.
  - "unless the map let go … as that batch arrived": in `ingestTileBatch`, `planTileEviction`, then `evictTile`, then `knownIds.delete`, all before `addBatch`.
  - "those it then takes again … are kept as a batch past the limit is": the batch passed is the already-changed `batch`.
  - "those it does not take again are no longer on the map": `trimBatchToVertexBudget` keeps a prefix when `plan.overBudget`.

### The New end
Every clause is true on the branch, by the symbols named in section 1. Also:
- `ingestAndMaybeEstablishFrame` is the only `pushTileBatch` caller. It is called both for tile streams and with `INITIAL_TILE_KEY`.
- The same tile's earlier delivery is dropped: the `knownIds.has(id)` check runs regardless of the owner.
- "Neither has been observed" is true on the branch as well.

**Untrue clauses: 0.**

## 5. The files

| PR 427's file | Changed by the twin? | How the twin's change differs from the diff |
|---|---|---|
| `KNOWN-LIMITATIONS.md` | yes, 2 lines in and 2 out | The Old line is the branch's own (see section 3), so the New line differs from main's merged line in the Colour-by sentence. The comment line's head differs from main's (see section 3); only its end is replaced. |
| `frontends/shell/src/App.attributes.test.tsx` | yes, 3 lines in and 1 out | The RECORDED MUTATION comment names the twin's own commit, not 2106c03d. |
| `frontends/shell/src/App.tsx` | yes, 2 lines in and 2 out | Byte-equal to the diff's plus lines, at lines 828 and 834. |

**Grep of the branch for the Old's fragments.** I searched for "resident attribute limit was reached", "Some features' attributes were not held since" and "it states the canvas's fact only". Besides `App.tsx`, they appear in:
- `frontends/shell/src/feature/FeatureTab.tsx`: `NOT_HELD_TEXT`, the Feature tab's own words. Out of scope, as on main.
- Three record files the twin does not touch: `governance/forms/frontends/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md` and two files under `state/consults/`.

No other product file holds the Old.

**Walkthrough** (`frontends/shell/MANUAL-WALKTHROUGH.md` on the branch). Row AC10 names "The status bar: its line for attributes that are not held". Row AC12 twice says that the status bar says "that some features' attributes were not held". These are paraphrases, not quotes, and both are true with wording 5 in place, so there is no Old/New. The "Before AC1" text for AC12 names no words of the status bar. The worker repeats the true-or-untrue check as main's form orders. (AC12's "the view moves to fit" is the branch's own behaviour and is out of scope.)

**e2e.** No suite reads the line:
- `frontends/shell/e2e/attributes.mjs` reads only `.feature-attributes-not-held`, which is the Feature tab;
- the e2e README's PA-E1 paragraph names `RESIDENT_ATTRIBUTE_MAX_BYTES` and not the line.

## 6. Tests and the gate

- **The test:** `shows a status item when the canvas keeps a batch without attributes, and not for the next open` in `frontends/shell/src/App.attributes.test.tsx` on the branch (`it` at line 212, assertion at line 216).
- **M-1:** one character of `ATTRIBUTES_NOT_HELD_TEXT` changed. The prediction: the test fails at the exact-match assertion. It is observed at the twin's first commit, the file is restored with its sha256 unchanged, and the record follows Amendment 1's two-commit shape.
  - Round 25: the comment names the twin's commit in full, and no record pins its span by hash at a branch commit.
  - Any record of a `verify-mutation` run calls that a check, not an observation.
- **The byte checks, by script, at the head, against the base `$(git merge-base origin/release/v0.2 HEAD)`:**
  - numstat shows the three files alone, at 30 lines or fewer;
  - wording 5 occurs once in `App.tsx` and once in the test;
  - the clause occurs once in `App.tsx`;
  - the three sentences occur once in `KNOWN-LIMITATIONS.md`, on line 477, and that line with the space and the three sentences removed equals the base's line 477 byte for byte;
  - the New end occurs once, at the end of line 478;
  - `KNOWN-LIMITATIONS.md` at the head, with line 477 and the end of line 478 put back, equals the base's file byte for byte;
  - `App.tsx` at the head, with its two lines put back, equals the base's file.
- **The gate:** the reviewer alone, as on main (ADV-2026-12-16-04 item 7; ADV-2026-12-06-40 item 5, "the same class"). It reads `origin/release/v0.2...HEAD` (three dots), from the twin branch's merge base with origin/release/v0.2.
  - It checks the bytes against wording 5 and each clause of section 4 at the head, by symbol.
  - It checks the RECORDED MUTATION against the worker's logs.
  - It gives the three posture sentences.
  - No merge of main and no record path. The advisor merges.
- **Posture,** my reading of the paths; the reviewer says it in so many words:
  - (a) docs/09: changes nothing. One display literal, one comment sentence, one test assertion and comment, and two KNOWN-LIMITATIONS lines. No command, capability, approval or audit path.
  - (b) ADR-019 and ADR-020: changes nothing. No data-plane or admission code.
  - (c) What the page may call: changes nothing. No `commands.rs` and no `capabilities/` file.
- **Integration binary:** none. No Rust file changes, so no crate or integration-test binary is rebuilt. The string reaches only the shell's frontend bundle, which the app embeds.
- **CI:** product-ci-shell should start, because the change is under `frontends/`. Whether governance-ci starts for `KNOWN-LIMITATIONS.md` on this branch I cannot say, since I did not read the workflows. ADV-2026-12-12-27 item 6 says it does not, so the worker's foreground verify-cites run is the check.

## 7. Estimates

About 7 lines in and 5 out, so about 12 changed lines, in 3 files. That is PR 427's figure.

## 8. Open points

1. **Item 51's New line cannot equal the form's figure.** Place: `KNOWN-LIMITATIONS.md` line 477; the branch's Old differs from main's in the Colour-by refill sentence.
   - Choices:
     - (a) build the line from the branch's Old by script, with the reverse check of section 6, and record its size and hash on the form;
     - (b) take main's merged line whole. That would bring main's view-keeping refill sentence, which is untrue on the branch: there the refill refits.
   - Recommendation: **(a).**
2. **The New end names three files that release/v0.2 does not hold at fb6e881f:** lead-data's draft, the approved draft ADV-2026-12-15-11 and the approval message. Only the delegation file is on the branch.
   - The tool: `scripts/plan/verify-cites.mjs` at fb6e881f reads only path:line tokens (its `TOKEN_RE`), so it will not refuse these bare paths.
   - The rule: the round-14 rule that nothing tracked cites an untracked file as Authority bears on it.
   - Choices:
     - (a) byte for byte as ADV-2026-12-16-20 item 4 orders, with the gap disclosed on the form; the paths resolve once the branch reaches main;
     - (b) the advisor's own words for the branch.
   - Recommendation: **(a).** It is a Documentation finding, not Correctness. The words are the advisor's, so I propose none.
3. **The RECORDED MUTATION's commit.** Choices:
   - (a) observe M-1 on the twin's own first commit and name that commit, by Amendment 1's two commits;
   - (b) copy main's comment naming 2106c03d. That would claim an observation that was made on main's code, not the branch's.
   - Recommendation: **(a).**
4. **The doc comment's first sentence.** Choices:
   - (a) main's merged sentence byte for byte. Every clause is true on the branch (section 4).
   - (b) a fresh worker proposal with a reviewer read.
   - Recommendation: **(a).**
5. **Paths shared on release/v0.2.** I cannot say whether an open branch into release/v0.2 touches `App.tsx`, `App.attributes.test.tsx` or KNOWN-LIMITATIONS item 51; the G-AC10 shell twin and PR 413 are the ones to look at. The branch still holds G-AC10's placeholders, for example `"[P6 placeholder] Not projected: d32."` in the test at line 202.
   - Choices: (a) the custodian's Rule (00) check against origin/release/v0.2 before the cut; if a path is shared, whichever merges second takes release/v0.2 in first, as in ADV-2026-12-15-02 item 3; (b) cut after any such branch merges.
   - Recommendation: **(a).**
6. **Rulings I did not read.**
   - ADV-2026-12-06-14 item 7: I found no file under main's `state/directives` with that id in its name except the human's message for string 15.
   - ADV-2026-12-17-30 item 3: not on main at 22df9c59.
   - ADV-2026-11-26-21 item 1: only the human's approvals of it are filed under that id.
   - The Authority line names them as the brief paraphrases them. Choice: the advisor confirms them as cited, or gives their paths. Recommendation: the advisor confirms before the form is committed.
7. **The class.** The five-line short form covers the twin: 3 files, about 12 lines, words only. I found no ground outside it. The per-line build of open point 1 is a resolution step the Change and the byte check carry, as Round 15 (b) asks. Recommendation: the five-line form, the reviewer alone, a budget of 60 minutes as on main.

---

## Files read
- D:/wt-data/twin-w5-1217/ref/: w5-form-at-74f4b2ac.md, pr427-net.diff, pr427-net-numstat.txt, merge-first-parent.txt, SIZES.txt.
- D:/wt/read-c3facts-1217/state/directives/, rulings read whole:
  - ADV-2026-12-16-02, -04, -13 and -20;
  - ADV-2026-12-15-07;
  - ADV-2026-11-29-06;
  - ADV-2026-12-06-40;
  - ADV-2026-12-12-27;
  - the human's approval of ADV-2026-12-15-11;
  - the human's message of 2026-11-29 approving ADV-2026-11-26-21 again.
- D:/wt/read-c3facts-1217/governance/forms/frontends/G-N2-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md (Grep, then §5 to the open points).
- D:/wt/read-docs-v02-1217, in part or by Grep:
  - `frontends/shell/src/` files: App.tsx, App.attributes.test.tsx, canvas/WorkingCanvas.tsx, canvas/limits.ts, canvas/tileIngest.ts, canvas/tileResidentSet.ts, canvas/decodeBatch.ts, residency/residencyArm.ts, residency/candidateArmSession.ts, attributes/values.ts and feature/FeatureTab.tsx;
  - KNOWN-LIMITATIONS.md (lines 475 to 478);
  - frontends/shell/MANUAL-WALKTHROUGH.md (Part AC);
  - frontends/shell/e2e/attributes.mjs and e2e/README.md (Grep, and line 818);
  - frontends/shell/package.json (Grep);
  - scripts/plan/verify-cites.mjs (Grep);
  - the branch's state/ folder (a Grep for four file names).

## Paths needed and not given
- The file of ADV-2026-12-06-14 (its item 7).
- The file of ADV-2026-12-17-30.
- The ruling text of ADV-2026-11-26-21.
- The CI workflow files on release/v0.2, for which checks start.

## Departures from the brief
- I read G-N2-TWIN's form in the main worktree. The brief names it as a model, but not in its reading list.
- In the branch I read outside the listed files:
  - `package.json` and `scripts/plan/verify-cites.mjs`, both by Grep only;
  - a Grep of the branch's state/ folder for whether the New end's paths exist.
- One Grep named a path I had guessed (`frontends/shell/src/attributes/decodeAttributes.ts`). It does not exist.
- One content Grep over main's directives printed 60 file names, so in effect a partial listing.
- Every "equal by my reading" in this draft is visual. I have no shell, so the form's script must prove each one by bytes.

REPORT PATH: state/drafts/2026-12-17-the-attributes-line-ac10-wording-5-twin-on-release-v0-2-architect-draft.md

No call was refused.
