# The first light batch after the covering merge: its items, for the advisor's words

By the custodian, 2026-12-30. Main stands at f338ddbca, the covering merge. Items 1 and 2 have your words already. Items 3 to 6 are comments whose words you rule; OLD is copied from main at that commit, NEW is my proposal. No product line changes. Six files, about 40 lines. Item 3 stands in a Rust file, so the batch waits for its macOS result.

## Asked first

**A. Item 2 is a note on an ADR, and the light lane's standing form lets no ADR in** (its second exclusion). ADV-2026-12-30-02 orders it "in the first light batch after the merge". Which holds? I propose that your ruling is written as an exception for this one item, named in the pull request's body, since the words are ruled whole and nothing above the note is edited. The other way is a pull request of its own.

**B. Item 1 changes `KNOWN-LIMITATIONS.md`, a path of the open drafts 469, 477 and 493,** and the standing form says that a batch touches no path of a piece in work. ADV-2026-12-30-01 orders it all the same. I read that as your exception; the three take main in again before their merge requests in any case. Please say if not.

## Item 1. The two comments under limitation items 31 and 56 (ADV-2026-12-30-01 item 1)

In both, `It waits for the human's word on ADV-2026-12-28-13; if they say no, a later commit takes it out.` becomes `The human accepted it by their approval of ADV-2026-12-28-13 (item 4), filed in state/directives.` Nothing else.

## Item 2. The note at the end of ADR-034 (ADV-2026-12-30-02 item 1)

Byte for byte, with the day of its commit.

## Item 3. `engine/src/pool.rs`, the doc of `MAX_ADMISSION_CONNECTIONS`

The covering piece changed the same statement in `kernel/README.md`; this comment still says "never". OLD:

```
/// (`frontends/shell/src/canvas/tileGridConstants.ts:40`), plus the baseline (non-tiled) viewport
/// query a session also issues, `1` — `3 + 1 = 4`. This is a **chosen ceiling**, not a measured or
/// derived one: it is sized to the shipped shell's own composition so that, in that composition,
/// this class is never the thing that refuses (DECISIONS-PENDING entry 91 (a); ADR-033 (accepted 2026-09-14)).
```

NEW:

```
/// (`frontends/shell/src/canvas/tileGridConstants.ts:40`), plus one more viewport query, the first
/// look or the request for the unplaced rows, `1` — `3 + 1 = 4`. This is a **chosen ceiling**, not a
/// measured or derived one: it is sized to the shipped shell's own composition so that, in that
/// composition, this class refuses only in one moment, which `kernel/README.md` names: a request given
/// up while its ticket was still being minted can hold its lease a little longer, beside three tiles
/// and a new first look (DECISIONS-PENDING entry 91 (a); ADR-033 (accepted 2026-09-14)).
```

The header of the same file says that "the shipped shell therefore never collides at this class" is a claim that belongs to `kernel/README.md`. That page no longer makes it so broadly. OLD:

```
//!    is rebuilt by any binding — and the *composition* claim it implies (that the shipped shell
//!    therefore never collides at this class) belongs to `kernel/README.md`, the only file
//!    entitled to know both sides, where it is recorded.
```

NEW:

```
//!    is rebuilt by any binding — and the *composition* claim it implies (when the shipped shell can
//!    collide at this class, and when it cannot) belongs to `kernel/README.md`, the only file
//!    entitled to know both sides, where it is recorded.
```

## Item 4. `frontends/shell/src/streaming/debounce.ts`, the third paragraph of its head

The architect's reading of 2026-12-28 found it untrue where a drag's steps come further apart than the delay. OLD:

```
 * Debouncing to settle removes the query volume that causes it: during continuous motion nothing
 * is "settled", so zero queries fire; only once the gesture actually pauses does exactly one query
 * go out. `ViewportStreamManager`'s own throttle and generation-counter re-entrancy handling stay
```

NEW:

```
 * Debouncing to settle removes the query volume that causes it: while calls come closer together
 * than the delay nothing is "settled", so no query fires; once they pause for that long exactly one
 * goes out. A motion whose steps come further apart than the delay, as where the map draws slowly,
 * pauses at each step, and queries then fire inside it.
 * `ViewportStreamManager`'s own throttle and generation-counter re-entrancy handling stay
```

## Item 5. `frontends/shell/src/residency/residencyStatus.ts`, the note on `settled`

The bracket explains the older case alone. OLD:

```
   * reads `false` unconditionally while `manager.overBudget` is `true`, so a settled-but-not-complete
   * reading over an over-budget covering set is exactly this classification, never the within-budget
   * one). Structurally mutually exclusive with `stalled` -- `stalled` requires `queuedCount > 0`, which
```

NEW:

```
   * reads `false` unconditionally while `manager.overBudget` is `true`, so a settled-but-not-complete
   * reading over an over-budget covering set is exactly this classification, never the within-budget
   * one; the cut of the unplaced rows is said only once the map is settled, whatever that reading is,
   * and always as `"partial"`, since rows of that request were left out).
   * Structurally mutually exclusive with `stalled` -- `stalled` requires `queuedCount > 0`, which
```

## Item 6. `frontends/shell/e2e/console.mjs`, the line on `columns`

`skp/types.ts` says that the callers pass the open's projection set. OLD:

```
  // skp/0.6 added `columns`, always present (`protocol/skp/SKP-V0.md`); the shell's client sends `null`.
```

NEW:

```
  // skp/0.6 added `columns`, always present (`protocol/skp/SKP-V0.md`); the shell's callers pass the open's projection set, `null` where no column is projectable.
```

## What stays for a later batch, and why

- **The two comments in `candidateArmSession.ts`** (the standing sentence, the outstanding work): the piece for a stream whose connection failed changes that file and is built now.
- **The comments on the average feature extent,** in `pickResolution.ts` and `WorkingCanvas.tsx`: both files are paths of 469 and 477.
- **The comment in `engine/src/error.rs`:** a path of 493.
- **The first two sentences of Q4 in the older sections of `RESULTS.md`** (ADV-2026-12-28-12 item 3): a path of 469 and 477. In today's code both scripts take the same stamps: the drawings' times that `residencyEndStep` returns, each written at a drawing of the map, and a time is the difference of two neighbours. The older sections were measured from 2026-08-31 to 2026-09-05. Whether a step ended at rest in the script of those days, and whether each batch gave one drawing in both arms, nobody has read yet. The sentence names Q4; there it would have to say G4.
