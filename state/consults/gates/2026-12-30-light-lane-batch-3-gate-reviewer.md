VERDICT: PASS WITH NOTES — the third batch of the light lane at 498b3956a, reviewer: items IN 5 of 5, OUT none; words equal 5 of 5; untrue clauses 1; lines 32 in 5 files; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: cut/light-lane-batch-3-comments-after-the-covering-merge @ 498b3956a, base f14569999. The tree was clean and the head the same at start and end.

**Correctness:** none. **Evidence:** none.

**Documentation, to fix before the merge: D1, item 2, one word and one line end.**
- **"alone" is untrue as written.** The shell also says when the map's requests cannot reach this class. The doc of `RETRYABLE_ENGINE_CODE` in `tileViewportStreamManager.ts` reads: "so the tiles and that query alone cannot reach this class". The clause is about where a thing is said, not what the code does, so I do not take the item out. `kernel/README.md` has the same claim ("is stated only here"), as the covering gate worded it.
- **The doc grew by one line.** Three line cites in accepted ADRs were exact at the base and are now one line off: `MAX_ADMISSION_CONNECTIONS` and `MAX_PHYSICAL_CONNECTIONS` in ADR-033, and `CONFIGURE_SQL` in ADR-021. `verify-cites` cannot see this, because the lines still exist.
- These words cure both, in the old number of lines. The first line of the bullet, which holds the path of `tileGridConstants.ts`, goes on to "the first look or the". The widest line is then 116 characters; the file's widest today is 102. The words are the advisor's to confirm.

OLD
```
/// look or the request for the unplaced rows, `1` — `3 + 1 = 4`. This is a **chosen ceiling**, not a
/// measured or derived one: it is sized to the shipped shell's own composition. When the map's own
/// requests can exhaust this class, and when they cannot, is said in `kernel/README.md` alone
/// (DECISIONS-PENDING entry 91 (a); ADR-033 (accepted 2026-09-14)).
```
NEW
```
/// request for the unplaced rows, `1` — `3 + 1 = 4`. This is a **chosen ceiling**, not a measured or derived one:
/// it is sized to the shipped shell's own composition. When the map's own requests can exhaust this class, and when
/// they cannot, is said in `kernel/README.md` (DECISIONS-PENDING entry 91 (a); ADR-033 (accepted 2026-09-14)).
```

## What holds for every item
- **Kind (1).** A comment, none of the ten. No path of ADR, docs or governance changes.
- **Behaviour (2).** By script, every changed line is a comment line; none is code.
- **Words (3).** My script put the ruled NEW in place of the OLD in the base file, joined the wrapped lines and compared whole files. All five are equal, and each OLD stood as often as it should.
- **Read otherwise than as text:** nothing found. No new line holds a code fence or an intra-doc link. I found no clippy, `cargo doc` or eslint step in the workflows and manifests searched, and no test that reads one of these files as source. No tracked file holds the sha256 (first 16 digits) or blob id of any of the five, before or after.

## Item 1, `KNOWN-LIMITATIONS.md`, 3304a2e69: IN
1. Two HTML comments under limitation items 31 and 56. No sentence of an item changes.
2. As above. Not a doc comment.
3. Equal, twice.
4. True. The human's message "approved ADV-2026-12-28-13" is filed in state/directives. Item 4 of that draft says that items 31 and 56 each get one sentence of the advisor's after them, and these are the two. "The human's sentences before it are unchanged" holds.
5. **IN.** Nothing leans on it.

## Item 2, `engine/src/pool.rs`, 26ac57278: IN, with D1
1. A comment.
2. A module doc and the doc of a constant. No compiler, linter or test reads them otherwise than as text.
3. Equal, both places.
4. Clause by clause:
   - **"one more viewport query, the first look or the request for the unplaced rows":** true as the sizing. `build_viewport_query` calls `AdmittedPredicate::admit` only when a filter is set, and that call takes the `Admission` lease. `issueUntiledQuery` and `issueUnplacedRows` both send the current filter.
   - **Can both hold one beside three tiles? Yes, for a moment.** `askUnplacedRowsIfDue` does not ask while a look runs or is being minted. But `cancelUnplacedRows` cannot reach a request whose ticket is still being minted. If a tile plan and then an Apply come inside that round trip, there are three tiles, the given-up request and a new first look: five. The text does not deny it. It gives the sizing and sends the reader to the README, which names this moment.
   - **"chosen ceiling", "sized to":** true; it is a literal.
   - **"is said in `kernel/README.md`":** true. The README says both when the map's own requests can exhaust the class and when they do not. **"alone":** untrue, D1.
   - **The header's bracket** agrees with the README for the map's own requests. "The shipped shell" is wider: the README does not speak of the Table's admission. Limitation item 56 does.
5. **IN.** Nothing leans on it.

## Item 3, `debounce.ts`, 8214fb2b7: IN
1. A comment.
2. The doc comment above `Debounced`. No compiler, linter or test reads it otherwise than as text.
3. Equal.
4. Clause by clause:
   - **"while calls come closer together than the delay … no query fires":** true. `call` clears the timer each time.
   - **"exactly one goes out":** true in the paragraph's own frame, `ViewportStreamManager.requestViewport`, where one run sends one query. That arm is now chosen only by a dev switch. In the shipped arm the one run is `handleViewportChange`, a plan that can send several tile queries or none (note N1).
   - **"A motion whose steps come further apart … queries then fire inside it":** true of the timer. "Where the map draws slowly" is the architect's inference of 2026-12-28, not a measurement. On a busy page a late timer can still be cleared by the next step, so "can fire" would be exact.
   - **The sentence after it** reads on, and is true.
5. **IN.** Nothing leans on it.

## Item 4, `residencyStatus.ts`, 742c46eae: IN
1. A comment.
2. A doc comment on a member of the type. No compiler, linter or test reads it otherwise than as text.
3. Equal.
4. Clause by clause:
   - **"only once the map is at rest":** true. `emitResidencyStatus` says the cut only where `unplaced.kind` is "cut-by-budget" and `settled` is not "not-settled".
   - **"whichever settled reading `settledState(...)` then gives":** true. It can be "settled-partial" or "settled-partial-failure". It cannot be "settled-complete", because `isFillComplete` needs "answered".
   - **"always as `"partial"`":** true; that branch writes the literal.
   - **"since rows of that request were left out":** true. In `ingestTileBatch`, `overBudget` means that the new rows do not fit, so the batch is trimmed; the stream is then cancelled.
   - **The bracket** opens at `isFillComplete()` and closes after "left out".
5. **IN.** Nothing leans on it.

## Item 5, `console.mjs`, 498b3956a: IN
1. A comment.
2. A plain comment in `stepHexlim`. Not a doc comment.
3. Equal.
4. True. `viewportQuery` has five call sites: the first look, the unplaced rows, `TileViewportStreamManager`, `ViewportStreamManager` and `TableSource`. Each passes what `projectionFor` gave for the open. That function returns `null` when no column is projectable, never an empty list.
5. **IN.** Nothing leans on it.

## Once for the batch
- **Bounds.** Six commits: an empty first one with the list, then one per item. 19 lines added and 13 removed. Every changed line belongs to an item.
- **Other pieces.** Of pull requests 493, 477 and 469, only `KNOWN-LIMITATIONS.md` is shared. 521 shares nothing and has merged since. Neither form of the two pieces being built names a file of this batch as its path.
- **The body's sentence on item 1 is true.** At 73200b6b8, fc211ac56 and 518ec4e3a, items 31 and 56 with the comments under them equal those of each one's own merge base. The body's other sentences hold.
- **Posture.** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing.
- **Checks.** `verify-cites` exit 0. `verify-quotes` exit 0: 513 checked, 481 verified, 0 errors.
- **Commit messages.** Each of the six has one sign-off line and one trailer that names a model. No email outside those lines.
- **CI at the head, 16:42Z.** "Product CI — Rust workspace" by push: success, its macOS job passed in 11m29s. **The same workflow by pull request is red.** Its macOS job was cancelled a second time, with no step run: "The job was not acquired by Runner of type hosted even after multiple attempts". Its Windows and Ubuntu jobs passed. All other runs at the head succeeded. I rest item 2 on the push run; the red row still needs a run before the merge check.

## Notes, for a later batch
- **N1, item 3.** Words that hold in both arms: "nothing is "settled", so the function does not run; once they pause for that long it runs exactly once", and at the end "and it can then run inside the motion".
- **N2, `App.tsx`,** above its call of `debounce`: "Debouncing means continuous motion issues nothing; only a settled view issues a query." It points to this doc, which now says otherwise.
- **N3, `pool.rs`,** two paragraphs below item 2: the split "removes that contention / entirely for the shipped shell's composition". It is older, and at odds with the README's moment.
- **N4, `residencyStatus.ts`,** the start of item 4's note: "exactly when `settledState(...)` reads `"settled-partial"`". It is older. Both branches also write "partial" for "settled-partial-failure".
- **N5, `RETRYABLE_ENGINE_CODE`'s doc** still says "the baseline query", and "cannot reach this class" without the README's moment.

## Not checked
- No build, test or app run.
- Whether the timer fires between slow steps in a real browser.
- Unpinned line cites that moved and stand in forms and other records. They are many in `pool.rs` and `residencyStatus.ts`, and part of them was stale before.

REPORT PATH: state/consults/gates/2026-12-30-light-lane-batch-3-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
