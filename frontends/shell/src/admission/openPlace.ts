// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, section 2.5: one open at a time. The place is held by a **run**, named by
 * its cancel key, and not by a side: only that run frees it, when it has settled or at its own Cancel. The run's side only decides what is disabled.
 * A project's Recover is no part of it.
 */

import { useSyncExternalStore } from "react";

/** Where a run was started: the Layers panel's controls (and `/open`), or the list shown at a start. */
export type OpenSide = "panel" | "list";

export interface OpenRun {
  readonly token: string;
  readonly side: OpenSide;
}

export interface OpenPlace {
  /** The side of the run that holds the place, or `null`. */
  holder(): OpenSide | null;
  /** Whether an open of `side` is dropped: a run holds the place, or a cancelled run of that side has not settled. */
  blocks(side: OpenSide): boolean;
  /** Whether a run of `side` holds the place, or was cancelled and has not settled. */
  pending(side: OpenSide): boolean;
  take(run: OpenRun): void;
  /** The run's own Cancel, at the press: the place is free for the other side at once, and for its own side when the run has settled. */
  cancel(token: string): void;
  /** The run has settled. */
  settle(token: string): void;
  subscribe(listener: () => void): () => void;
}

const NOTHING_TO_WATCH = () => () => {};

/** The holder's side as React reads it; `null` where a component is given no place. */
export const useOpenHolder = (place?: OpenPlace): OpenSide | null => useSyncExternalStore(place?.subscribe ?? NOTHING_TO_WATCH, () => place?.holder() ?? null);

export function createOpenPlace(): OpenPlace {
  let held: OpenRun | null = null;
  const cancelled = new Map<string, OpenSide>();
  const listeners = new Set<() => void>();
  const told = () => listeners.forEach((listener) => listener());
  const waiting = (side: OpenSide) => [...cancelled.values()].includes(side);
  return {
    holder: () => held?.side ?? null,
    blocks: (side) => held !== null || waiting(side),
    pending: (side) => held?.side === side || waiting(side),
    take: (run) => {
      held = run;
      told();
    },
    cancel: (token) => {
      if (held?.token !== token) return;
      cancelled.set(token, held.side);
      held = null;
      told();
    },
    settle: (token) => {
      if (held?.token === token) held = null;
      cancelled.delete(token);
      told();
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
