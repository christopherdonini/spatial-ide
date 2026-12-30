VERDICT: PASS WITH NOTES — the fourth batch of the light lane at c55f56cd2, reviewer: items IN 6 of 6, OUT none; words equal 6 of 6; untrue clauses 0; files whose number of lines changes 0; lines 34 in 6 files; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: cut/light-batch-4 @ c55f56cd2d7f4751ff3cd7cf5cc7f7783c21ce5b, base 5d88cfa23. The tree was clean and the head the same at start and end.

**Correctness:** none. **Evidence:** none. **Documentation, to fix before the merge:** none in the changed lines. One older sentence of row I6 is untrue today (N1); it is the advisor's to rule.

## What holds for every item
- **Kind (1).** Items 1, 3, 4 and 5 are comments, item 2 a document, item 6 a walkthrough row. None is of the ten.
- **Behaviour (2).** By script, every changed line of items 1, 3, 4 and 5 is a comment line.
- **Words (3).** My script put each ruled NEW in place of its OLD in the base file and compared whole files. All six are equal, at the head and at each item's own commit. Each OLD stood once. The page I read them from has sha256 a6eb97e5c146…, as ADV-2026-12-30-15 names it.
- **Read otherwise than as text:** nothing found. No new line holds a code fence, an intra-doc link or a JSDoc tag. I found no clippy, `cargo doc` or eslint step in the workflows, manifests and scripts. No test or script found by name reads one of the six as source; `verify-cites` and `verify-quotes` read text only. No tracked file holds the sha256 (first 16 digits) or blob id of any of the six, before or after.

## Item 1, `engine/src/pool.rs`, 97f56433f: IN
2. A module doc and the doc of a constant. No compiler, linter or test reads them otherwise than as text.
4. Clause by clause:
   - **"when the map's own requests can exhaust this class, and when they cannot":** `kernel/README.md` says both. It is not the only text on the matter: ADR-033's consequences say that the residual path "is unreachable in composition for the shipped shell". The header does not deny that. "The only file" goes with "entitled to know both sides", which is older and unchanged.
   - **"one more viewport query, the first look or the request for the unplaced rows":** true as the sizing. Both can hold a lease beside three tiles for a moment. `askUnplacedRowsIfDue` does not ask while a tile is tracked or a look runs or is minted, but `cancelUnplacedRows` cannot reach a request still being minted. A plan and then an Apply inside that round trip give five. The text still holds: it gives the sizing and sends the reader to the README, which names this moment.
   - **"chosen ceiling", "sized to the shipped shell's own composition":** true; it is a literal.
   - **"admission no longer leases the one maintenance connection, so that contention is gone":** true. `AdmittedPredicate::admit` leases `LeaseClass::Admission`. `LeaseClass::Maintenance` is leased at four places of `dataset.rs` and, outside tests, nowhere else in engine or kernel. `MAX_MAINTENANCE_CONNECTIONS` is 1.
   - **The sentence after each place** reads on. "a residual failure beyond this ceiling is refused as `ConnectionsExhausted`" is true in `admit`.
5. **IN.** Item 3 rests on the same README paragraph, not on this item.

## Item 2, `kernel/README.md`, caf3c2ff0: IN
2. Not a comment. No code reads it.
4. **"is stated here":** true. I searched the tree, without `state/` and the forms, for `MAX_ADMISSION_CONNECTIONS`, "admission class", `connections_exhausted`, "3 + 1", "this class" and "baseline query". Elsewhere the claim stands in ADR-033 alone, in its older words and without the moment. KNOWN-LIMITATIONS items 56 and 77 speak of refusals with the Table, an export or repeated Applies. Neither says when the map alone cannot reach the class.
5. **IN.** Nothing leans on it.

## Item 3, `RETRYABLE_ENGINE_CODE`, eb974d35e: IN
2. A doc comment. No compiler, linter or test reads it otherwise than as text.
4. "plus one more viewport query" is true, as in item 1. "when these can reach this class is said in `kernel/README.md`" is true. The bracket opens before `engine/src/pool.rs` and closes after `kernel/README.md`. The next sentence, on the Table and an export, no longer meets a flat "cannot" before it.
5. **IN.** Nothing leans on it.

## Item 4, `debounce.ts`, 28e2bd5e7: IN
2. The doc comment above `Debounced`. No compiler, linter or test reads it otherwise than as text.
4. Read against all four callers: the baseline arm in `App.tsx`, `candidateArmSession.ts`, `createHoverRepickScheduler` and the summary in `PublishPanel.tsx`.
   - **"the function does not run":** true; `call` clears the timer each time.
   - **"it runs exactly once":** true for a pause that nobody cancels. All four callers can call `cancel`, whose own doc stands just below. I do not count this as untrue.
   - **"it can then run inside the motion":** true for all four; the timer knows nothing of the motion. "Where the map draws slowly" is older and not measured.
   - **The sentence after it** reads on.
5. **IN.** Nothing leans on it.

## Item 5, `residencyStatus.ts`, 2dd230c69: IN
2. A doc comment on a member of the type. No compiler, linter or test reads it otherwise than as text.
4. In `emitResidencyStatus`:
   - **Over budget:** both readings give "partial", "not-settled" gives none. "settled-complete" cannot occur, since `isFillComplete` is false while over budget.
   - **The cut of the unplaced rows, latch down:** any settled reading gives "partial". It too can only be one of the two, because `isFillComplete` needs "answered".
   - **So** there is no third reading, and neither of the two fails to give it under the named pairing. Outside it, "settled-partial-failure" gives "partial-failure" on the other event kind, as the words allow.
5. **IN.** Nothing leans on it.

## Item 6, row I6, c55f56cd2: IN
1. No step and no recorded verdict changes. The operator does the same acts; only the place to look is told anew.
2. No code reads the row.
4. **"under Open project…":** true. In `AdmissionPanel`, Cancel is the next element after Open project, and `look.css` makes each button after a button a block with a gap above. **"with a liveness line below it":** true; the line is the next element, a flex block. **"with no delay":** true; `openCancelKey` alone gates it. **"while "Declare this column" is disabled":** true; the form takes `state.inFlight`. **"shortly after":** true; the line waits for `OPEN_LIVENESS_DELAY_MS`.
   The other sentences fit the change. One was untrue before it: N1.
5. **IN.** Nothing leans on it.

## Once for the batch
- **Bounds.** Seven commits: an empty first one with the list, then one per item, one file each. 17 lines added and 17 removed; each belongs to an item. All six files keep their number of lines.
- **Line cites.** I found every cite by file name and line in docs/adr and KNOWN-LIMITATIONS.md into the six files.
  - Every one in an ADR meets the same text as at the base.
  - In the limitations list, three cites (two spans) cover changed lines. All are pinned to e0a4810d1 and stay true as historical pins. The span on the class's sizing still equalled the tree at the base and no longer does; its gloss still holds. The other already differed.
- **Other pieces.** No open pull request (525, 524, 523, 493, 477, 469) changes one of the other five files. 477 and 469 change the walkthrough. At 73200b6b8 and fc211ac56, their present heads, row I6 equals that of each one's merge base with main, and that of this batch's base. The body's sentence is true.
- **The body's other sentences** hold. Its "has not read it yet" must now change.
- **Posture.** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.
- **Checks.** I rest on the custodian's runs at this head: both exit 0, and both logs end in PASS.
- **Commit messages.** Each of the seven has one sign-off line and one trailer that names a model. No email outside those lines.
- **CI at the head.** All 12 runs ended in success. "Product CI — Rust workspace" ran by push and by pull request; **its macOS job passed in both,** the later at 18:03Z.

## Notes
- **N1, row I6, older and untrue today.** The row says that Cancel leaves "a note reading **"Open cancelled"** where the button was". That note shows only in the state `idle`. A cancelled declaration goes back to `refused` in `runAdmitPath`, with no note, and a test in `AdmissionPanel.test.ts` pins that state. An operator who catches Cancel would report a deviation. ADV-2026-12-30-11 item 5 left this note unchanged, so the words need a ruling; they can go in a later batch.

OLD
```
no new refusal panel, no crash, a note reading **"Open cancelled"** where the button was.
```
NEW
```
no new refusal panel, no crash, and the **Cancel** button is gone.
```
- **N2, a case that needs timing inside one round trip; it does not block.** `onCameraChange` frees the slot of a tile that leaves the view while its ticket is still being minted. Under a filter, up to three such checks can stand beside three new tiles, with no first look. The README's "A request given up while its ticket was still being minted" covers it, but its example names only "three tiles and a new first look".
- **N3, `SETTLED_PARTIAL_SUFFIX`'s doc** in `residencyStatus.ts` still says "only when `settledState` reads `"settled-partial"`". It has the fault that item 5 cures. It is older.
- **N4, ADR-033** says "unreachable in composition" without the README's moment. The ADR is accepted, so only an amendment could say so.

## Not checked
- No build, test or app run. Where Cancel stands is read from the code and style sheets, not from a capture.
- Unpinned line cites in forms and other records.
- Whether the timer fires between slow steps in a real browser.

REPORT PATH: state/consults/gates/2026-12-30-light-lane-batch-4-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
