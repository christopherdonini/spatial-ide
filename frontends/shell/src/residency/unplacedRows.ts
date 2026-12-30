// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The state of the unplaced-rows statement over one generation, and the two facts the session and the status line read from it. Pure: no canvas, manager or timer.
 * The statement reads the rows whose stored covering box is missing or broken (ADR-038); `candidateArmSession.ts` is what asks for it.
 */

export type UnplacedRows =
  | { kind: "due" }
  | { kind: "running"; stream: string | null; atShare: boolean } // stream null while the ticket is minted; atShare: the rest is read and not held
  | { kind: "answered"; unread: bigint; more: boolean } // more: the share or the row limit was reached
  | { kind: "cut-by-budget" }
  | { kind: "failed" } // failed, refused or lost
  | { kind: "unavailable" }; // no usable box column

/** The count of rows that could not be read and whether more rows exist than the map loads: what the status line says beside a reading. */
export interface UnplacedFacts {
  unread: bigint;
  more: boolean;
}

/**
 * Whether the statement is to be asked for. `lost`: an answered statement's rows are resident and a row of them is not on the map. `overBudget`: the tile manager's flag.
 * `hasHeadroom` is not read: tiles out of view stay held until room is needed, so the total can stay near the ceiling for good after a cut.
 */
export function isUnplacedRowsDue(state: UnplacedRows, inputs: { lost: boolean; overBudget: boolean; attemptAllowed: boolean }): boolean {
  if (!inputs.attemptAllowed) return false;
  switch (state.kind) {
    case "due":
    case "failed":
      return true;
    case "cut-by-budget":
      return !inputs.overBudget;
    case "answered":
      return inputs.lost && !state.more;
    case "running":
    case "unavailable":
      return false;
  }
}

/** The facts beside a reading, or nothing: a count of zero with no limit reached has nothing to say. */
export function unplacedFacts(state: UnplacedRows): UnplacedFacts | undefined {
  if (state.kind !== "answered") return undefined;
  if (state.unread === 0n && !state.more) return undefined;
  return { unread: state.unread, more: state.more };
}
