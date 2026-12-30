# The next light batch, after pull request 522: its items, and three questions to the advisor

By the custodian, 2026-12-30. A draft: nothing here is ruled but item 6. It answers ADV-2026-12-30-12 item 3 and takes in the notes of the third batch's gate, `state/consults/gates/2026-12-30-light-lane-batch-3-gate-reviewer.md`. The batch opens after pull request 522 has merged. Every OLD below was found once by a script, at 522's head ef7257377 for items 1 to 5 and on main at 822beb6e7 for item 6. Every NEW of items 1 to 5 keeps the number of lines.

All six are comments or tester text. None changes a product line or a sentence that a user reads in the app.

## Item 1. `engine/src/pool.rs`: when the admission class can be exhausted (item 2 of the third batch, with new words)

Three places in one file. The first keeps to the map's own requests, since the README does not speak of the Table's admission (the gate's answer on the header's bracket). The second is the reviewer's proposal. The third is the gate's note N3: that the class of its own takes the contention away "entirely for the shipped shell's composition" is at odds with the moment that the README names.

OLD 1
```
//!    is rebuilt by any binding — and the *composition* claim it implies (that the shipped shell
//!    therefore never collides at this class) belongs to `kernel/README.md`, the only file
```
NEW 1
```
//!    is rebuilt by any binding — and the *composition* claim it implies (when the map's own requests
//!    can exhaust this class, and when they cannot) belongs to `kernel/README.md`, the only file
```

OLD 2
```
/// (`frontends/shell/src/canvas/tileGridConstants.ts:40`), plus the baseline (non-tiled) viewport
/// query a session also issues, `1` — `3 + 1 = 4`. This is a **chosen ceiling**, not a measured or
/// derived one: it is sized to the shipped shell's own composition so that, in that composition,
/// this class is never the thing that refuses (DECISIONS-PENDING entry 91 (a); ADR-033 (accepted 2026-09-14)).
```
NEW 2
```
/// (`frontends/shell/src/canvas/tileGridConstants.ts:40`), plus one more viewport query, the first look or the
/// request for the unplaced rows, `1` — `3 + 1 = 4`. This is a **chosen ceiling**, not a measured or derived one:
/// it is sized to the shipped shell's own composition. When the map's own requests can exhaust this class, and when
/// they cannot, is said in `kernel/README.md` (DECISIONS-PENDING entry 91 (a); ADR-033 (accepted 2026-09-14)).
```

OLD 3
```
/// cause*. Splitting admission into its own, adequately-sized class removes that contention
/// entirely for the shipped shell's composition; a residual failure beyond this ceiling is refused
```
NEW 3
```
/// cause*. With a class of its own, admission no longer leases the one maintenance connection, so that
/// contention is gone; a residual failure beyond this ceiling is refused
```

By the code: `AdmittedPredicate::admit` leases `LeaseClass::Admission`; `LeaseClass::Maintenance` is leased at four places of `engine/src/dataset.rs` and, outside tests, nowhere else in the engine or the kernel.

## Item 2. `kernel/README.md`: one word

The paragraph on the admission class ends its claim with "is stated only here". The shell's `RETRYABLE_ENGINE_CODE` makes a claim of the same kind, so "only" was as untrue as "alone". No sentence says where else the claim is or is not made.

OLD
```
this class — is stated only here. Two consequences, and
```
NEW
```
this class — is stated here. Two consequences, and
```

## Item 3. `frontends/shell/src/streaming/tileViewportStreamManager.ts`: the doc of `RETRYABLE_ENGINE_CODE` (note N5)

It says that three tiles and "the baseline query" cannot reach the class, with no word of the moment in which they can.

OLD
```
 * `MAX_ADMISSION_CONNECTIONS`, sized to this module's own `MAX_IN_FLIGHT_TILE_STREAMS` plus the
 * baseline query, so the tiles and that query alone cannot reach this class). The table (milestone 4 PR C, `table/tableSource.ts`)
```
NEW
```
 * `MAX_ADMISSION_CONNECTIONS`, sized to this module's own `MAX_IN_FLIGHT_TILE_STREAMS` plus one more
 * viewport query; when these can reach this class is said in `kernel/README.md`). The table (milestone 4 PR C, `table/tableSource.ts`)
```

## Item 4. `frontends/shell/src/streaming/debounce.ts`: the function runs, not a query (note N1)

The debounce serves two arms. In the one the app uses, a run of the function is a plan that can ask for several tiles or for none.

OLD
```
 * than the delay nothing is "settled", so no query fires; once they pause for that long exactly one
 * goes out. A motion whose steps come further apart than the delay, as where the map draws slowly,
 * pauses at each step, and queries then fire inside it.
```
NEW
```
 * than the delay nothing is "settled", so the function does not run; once they pause for that long
 * it runs exactly once. A motion whose steps come further apart than the delay, as where the map
 * draws slowly, pauses at each step, and it can then run inside the motion.
```

## Item 5. `frontends/shell/src/residency/residencyStatus.ts`: both settled readings (note N4)

`emitResidencyStatus` writes "partial" over budget for "settled-partial" and for "settled-partial-failure".

OLD
```
   * Item B: `settled` is `"partial"` exactly when `settledState(...)` reads `"settled-partial"` --
   * paired with `overBudget === true`, or with a cut
```
NEW
```
   * Item B: `settled` is `"partial"` when `settledState(...)` reads `"settled-partial"` or
   * `"settled-partial-failure"`, paired with `overBudget === true`, or with a cut
```

## Item 6. `frontends/shell/MANUAL-WALKTHROUGH.md`, row I6: where Cancel stands

Ruled as written by ADV-2026-12-30-11 item 5: two replacements in one row.

OLD 1
```
watch immediately for a **Cancel** button and a liveness line beside it
```
NEW 1
```
watch immediately, under **Open project…**, for a **Cancel** button with a liveness line below it
```

OLD 2
```
a **Cancel** button appears with no delay next to the (now disabled) "Declare this column" button, and shortly after, a liveness line reads
```
NEW 2
```
a **Cancel** button appears with no delay under **Open project…**, while "Declare this column" is disabled, and shortly after, a liveness line below it reads
```

## What stays out, and why

- **Note N2,** the comment above the call of `debounce` in `frontends/shell/src/App.tsx`: that file is a path of pull requests 469 and 477. It waits for them.
- **Walkthrough row AI8, the README sentence of the recover suite and the comment under limitation item 76** (ADV-2026-12-30-09): they come after the recovery list has merged.

## Three questions

1. **The words of items 1 to 5:** as they stand, or others?
2. **The walkthrough is a path of pull requests 469 and 477.** Neither changes row I6. May the lane's rule be read by item for this row, as ADV-2026-12-30-10 item 2 has it for the limitations list? The kernel's README of item 2 is also a path of the approval prompt's piece, which has not begun; that piece changes the owner's index there, not this paragraph.
3. **Item 1 changes a Rust file,** so its pull request needs a macOS result. If no machine comes for a day, I propose to take item 1 out by its revert and let the rest go. Is that right?
