// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// AN-OPEN-OVER-CHANGES-IN-NO-PROJECT-ASKS-FIRST-FULL-PREREGISTRATION.md, sections 2.5 and 4, Q12: the one place an open holds, and who frees it.

import { describe, expect, it, vi } from "vitest";

import { createOpenPlace } from "./openPlace";

// RECORDED MUTATIONS for "Q12": (a) in openPlace.ts `settle`, free the holder without comparing its token. Expected failure: a settle of another run frees the place.
// (b) in openPlace.ts `cancel`, do not keep the cancelled run. Expected failure: its own side is free at the Cancel.
describe("Q12: the place is held by a run", () => {
  it("only the run frees it, a cancelled run that settles late frees nothing of a later one, and its own side waits for it", () => {
    const place = createOpenPlace();
    const told = vi.fn();
    place.subscribe(told);
    expect([place.holder(), place.blocks("panel"), place.blocks("list")]).toEqual([null, false, false]);

    place.take({ token: "first", side: "panel" });
    expect([place.holder(), place.blocks("panel"), place.blocks("list")], "held against either side").toEqual(["panel", true, true]);
    place.settle("another");
    place.cancel("another");
    expect(place.holder(), "another run frees nothing").toBe("panel");

    place.cancel("first");
    expect(place.holder(), "its own Cancel frees it at the press").toBeNull();
    expect(place.blocks("list"), "free for the other side at once").toBe(false);
    expect([place.blocks("panel"), place.pending("panel"), place.pending("list")], "its own side waits until it has settled").toEqual([true, true, false]);

    place.take({ token: "later", side: "list" });
    place.settle("first");
    expect(place.holder(), "a cancelled run that settles late frees nothing of a later run").toBe("list");
    place.settle("later");
    expect([place.holder(), place.blocks("panel"), place.blocks("list")], "freed by its run").toEqual([null, false, false]);
    expect(told, "a reader of the holder is told of a change").toHaveBeenCalled();
  });
});
