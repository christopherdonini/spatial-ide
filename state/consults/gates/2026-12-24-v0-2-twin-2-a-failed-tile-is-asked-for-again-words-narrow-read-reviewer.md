VERDICT: PASS WITH NOTES — v0.2 twin 2, the words at d3461de2f, narrow read; texts equal the fences 4 of 4; other bytes unchanged yes; item 107 equals main's but for two sentences yes; the comment's clauses true 11 of 11, untrue 0, cannot be said 0; ways the new ask is put off named 3, left out 1; rows L5 and L6 true yes; README sentence true yes, by reading; size within every row yes; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 1, blocking 0

cut/v0-2-a-failed-tile-is-asked-for-again @ d3461de2f90578251a1d913ef7e5add9566fa89b

All else here is paraphrase, by reading, unless marked as a script's. "Session" is candidateArmSession.ts, "manager" is tileViewportStreamManager.ts.

## 1. The four texts (script)
- HEAD's only parent is 5615a541d. The commit touches exactly the three files, with no mode change and a clean checkout.
- The limitations file is the parent's bytes, one empty line, the fence, one line end. The fence is 1987 bytes, sha256 c80d37e014585aa9e8979d5ca00ab9a135b61a25bd4db162ed21aa0901a93ed3.
- For items 2, 3 and 4, each Old stood once in the parent and stands nowhere at the head; each New stands once. The walkthrough and the README equal the parent with only those swaps.

## 2. Item 107 against main's at 8b6226adb (script)
The bold line is the same bytes. The paragraph begins with main's whole paragraph; only the two ruled sentences follow it.

## 3. The comment, clause by clause

| Clause | Finding | Shown by |
|---|---|---|
| The advisor's wording, not the human's | true | the ruling, item 1 |
| Bold line and paragraph but its last two sentences are main's at 8b6226adb | true | script |
| Ruled in ADV-2026-12-22-37 (item 3), ADV-2026-12-23-06 (items 2 and 3) | true | both files read; item 3 of the second rules main's comment, not the paragraph |
| Last two sentences came with the second twin on this branch | true | the diff |
| The PLAN node | true | it stands in PLAN.yaml on main |
| Ruled in ADV-2026-12-24-63 from both build gates | true | the ruling |
| The architect's file and the reviewer's beside it, both on main | true | `git ls-tree` at 98164aae, both names |
| (a) Put off when the queue is full | true | manager `onCameraChange`: `capacity`, nearest kept, rest dropped |
| (b) Over budget with no room left | true | `overBudgetFlag` with `hasHeadroom` false. "No room" means nine tenths of the budget or more |
| (c) By item 97's pan | true | `handleViewportChange` plans before `setOverBudget(!fits)` |
| Asked for at a later plan | true | `isTileWhole` stays false, so the next plan over it takes it as a candidate |

**A fourth way: yes.** While the over-budget flag is up, `drainQueueIfRoom` returns at once, whatever room is left. With room, `onCameraChange` starts tiles only up to `MAX_IN_FLIGHT_TILE_STREAMS` (3) and queues the rest. A tile queued then, or queued before the flag went up, waits until a later plan clears the flag. The queue need not be full, there can be room, and it is not item 97's pan. The comment does not say "only", so it is not untrue. See N1.

Not counted:
- A request refused twice, or a failed attach, drops the tile until the next plan. There the ask was made and refused.
- The bound `MAX_COVERING_TILES`: in practice the queue is full then too.

## 4. The two added sentences

| Clause | Finding | Shown by |
|---|---|---|
| Near the budget the new load can be cut short before the row | true | `ingestTileBatch` counts the whole batch, held rows too, and trims it; `ingestAndMaybeEstablishFrame` then calls `manager.cancelTile` |
| The line then says parts of the view are not drawn | true | `setOverBudget(true)`, then `emitResidencyStatus`; the over-budget text of `residencyStatusText` |
| It can go on saying so while the area is in view | true | the partial mark; `anyPartialInView` over `isTileCutShort` keeps `fits` false |
| (item 98) | true | item 98 says such a tile can be taken only in part, and what the line then says |

No old sentence contradicts a new one. "It comes back when the same row stops it again" could fail only where the over-budget words stand, and the last sentence says that they can.

## 5. Rows L5 and L6
**L5, true.** `standingWithinBudgetComplete` is set in three branches of `emitResidencyStatus`: `settled-partial-failure`, `settled-partial` and complete. While it stands, an unsettled call sends one `candidate-fill-progress`. The open's own fill settles before the click, so any of the three can be the one that stands:
- complete, when every tile came;
- string 6, when the cover was truncated;
- string 5, when a stream of that fill failed. The row's healthy file does not cause that by itself, but the clause speaks of the function and holds.

A first look's failure sent before any plan does not come from this function; "it sent last" keeps it apart.

**L6, true.** A cut row ends the tile's stream; the session's `onTerminal` fills `failedCoveringTerminals`; `settledState` gives `settled-partial-failure`. The command is in package.json. The suite's line begins (byte-copied) `record("(b) before the drag the status line is the failure sentence"`, and the default fixture is `broken-last-row.parquet`. The later paragraph calling string 5's absence an expected outcome of that sitting stays true.

## 6. The README sentence, by reading
- **First half, true.** `attachOrLaunch` connects, `findAppPage` finds the page at `http://localhost:5180`, and `launched` is false. `main()` then exits 2 before `run`.
- **Second half, true.** A packaged exe's page is at `http://tauri.localhost`, so `findAppPage` throws after 60 s. The call is outside `main()`'s `try`, so the top-level `await main()` rejects and Node ends with the error and exit 1.
- **For the record, not a finding (dev harness only):** a debug exe left by `tauri dev`, started by hand while the dev server runs, carries the port and loads the dev page. It would meet the first half, exit 2.

## 7. The size (script)

| File | Lines | At most |
|---|---|---|
| candidateArmSession.ts | 47 | 49 |
| tileViewportStreamManager.ts | 4 | 4 |
| candidateArmSession.failedTile.test.tsx | 533 | 560 |
| broken-row.mjs | 188 | 188 |
| manual_walkthrough_fixtures.rs | 54 | 56 |
| package.json | 1 | 1 |
| e2e README | 10 | 14 |
| ADR-028 | 16 | 16 |
| KNOWN-LIMITATIONS.md | 5 | 14 |
| MANUAL-WALKTHROUGH.md | 4 | 4 |
| Product / tests / words | 51 / 776 / 35 | 53 / 805 / 48 |
| In all, 10 files | 862 | 906 |

No file is over its row.

## 8. Posture
- (a) docs/09. Commit: changes nothing. Range: changes nothing; no permission or trust rule is touched.
- (b) How the data plane admits a consumer. Commit: changes nothing. Range: changes nothing; a new ask is an ordinary ticket.
- (c) What the page may call, or capabilities/. Commit: changes nothing. Range: changes nothing; the same commands, and no file under src-tauri.

## Findings
Correctness: none. Evidence: none. Documentation, untrue words: none.

**N1, a note for the advisor; no change is owed.** The comment leaves out the fourth way. Ruling item 5 already puts it in the pull request's body, so I would leave the comment. If the advisor wants it there (Old stands once):
- Old: `while the view is over its render budget with no room left, or by the pan of item 97;`
- New: `while the view is over its render budget, with no room left or with more tiles to fetch than can load at once, or by the pan of item 97;`

Clauses: "no room left" as (b) above; "more than can load at once" by `MAX_IN_FLIGHT_TILE_STREAMS` and `drainQueueIfRoom`; the later plan by `setOverBudget(false)`, which drains the queue. These are the advisor's words, not the human's.

## My script, whole (short.mjs, 1569 bytes, sha256 5c44dddd68a56e1665071eda57436f57f497eefc961280d2cdbec9940036226a, exit 0, every comparison true)
```
import { execFileSync as x } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
const [R, H, P, B] = ["D:/wt/twin2-1224", "d3461de2f", "5615a541d", "d1769d5cc"];
const g = (...a) => x("git", ["-C", R, ...a], { maxBuffer: 1 << 28 }).toString("latin1");
const F = ["KNOWN-LIMITATIONS.md", "frontends/shell/MANUAL-WALKTHROUGH.md", "frontends/shell/e2e/README.md"];
const [k0, w0, r0] = F.map((f) => g("show", `${P}:${f}`)), [k, w, r] = F.map((f) => g("show", `${H}:${f}`));
const t = readFileSync("D:/wt-data/twin2-words-1224/in/ruling-63.md", "latin1");
const s = t.indexOf("\n```\n") + 5, fence = t.slice(s, t.indexOf("\n```\n", s));
const [a, b, c] = [...t.matchAll(/^   Old: (.*)\n   New: (.*)$/gm)].map((m) => [m[1], m[2]]);
const put = (d, [o, n]) => (d.split(o).length === 2 ? d.split(o).join(n) : "Old not once");
const main = g("show", `8b6226adb:${F[0]}`).split("\n"), i = main.findIndex((l) => l.startsWith("107. "));
const [, bold, para] = fence.split("\n");
const say = (n, v) => console.log(n, v);
say("files", g("diff", "--name-only", P, H).trim() === F.join("\n"));
say("fence", `${fence.length} ${createHash("sha256").update(fence, "latin1").digest("hex")}`);
say("limitations", k === `${k0}\n${fence}\n`);
say("walkthrough", w === put(put(w0, a), b));
say("readme", r === put(r0, c));
say("bold line as main's", bold === main[i]);
say("paragraph begins as main's", para.startsWith(main[i + 1]));
say("added:", para.slice(main[i + 1].length));
say("numstat", `\n${g("diff", "--numstat", B, H)}`);
```

**A check of mine that failed, not edited:** check.mjs ended with exit 1 on three lines: fence bytes 1988 (wanted 1987), the fence's sha256, and bold line with paragraph 1042 (wanted 1041). It counted the last line end, which the ruling's figures leave out. check2.mjs, without that line end, gives 1987, the ruled sha256 and 1041. Every other line of check.mjs passed. All three scripts are in D:/wt-data/twin2-words-1224/r.

## Files read
- The ruling; both build gates; the form's sections 2.4, 4, 5 (in part) and 7, and its Amendment 1; the two older rulings named in the comment; the PLAN node.
- **Checkout, in part:** the session, the manager, tileIngest.ts, tileResidentSet.ts, WorkingCanvas.tsx, residencyStatus.ts, lib.mjs, package.json, items 31, 68, 97, 98, 101, 102 and 107, and the walkthrough's rows L1 to L9. Whole: broken-row.mjs.
- The worker's apply.mjs, as a lead only.

## Departures
- One print of the form was too long for the tool. I cut it and ran it again, and did not open the saved copy.
- Some calls began with a `cd` inside the named checkouts.
- I did not run the repository's own cite or quote checks.

Nothing of mine still runs; the checkout is clean at the same head.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-words-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (10723 bytes, sha256 a044039e8a9559a063f7c3a969c9d3808df706483ddd5707bd7125fe03ccdbaa). Its one note goes to the advisor, whose words the comment is; the reviewer says that no change is owed.*
