*The reviewer's form gate for the PLAN node `tile-issue-epoch-growth`, attempt 1, on the full form `governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md` as committed at main `e92ea9f52bb1524d8d3f8a33b71b224bdb3f6137` (node:tile-issue-epoch-growth@form-gate-reviewer), read in a detached read checkout; the other form gate ran beside it, and neither saw the other. Its dispatch noted at 2026-12-05T00:40:33Z (the hold note). Filed by the custodian from the agent's final message, received before 2026-12-05T00:51:24Z (date -u, the hold note), with the harness's two-space indent removed (18563 bytes, sha256 649853e6f27cf8f78cbf351e29118b171f6cb86b217a7284841c3f8a0ec8a58e); the agent wrote no record file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T00:40:27.484Z to 2026-12-05T00:50:23.379Z, 66 on claude-opus-5-5.*

---

VERDICT: PASS WITH NOTES — main @ e92ea9f52bb1524d8d3f8a33b71b224bdb3f6137 (the form's commit, read detached in D:/wt/read-1205c): no Correctness or Evidence finding. Every quote is equal. The counts hold. The test block fits the file's real interface. P0 and M1 to M11 go as predicted. There are three Documentation findings, all words only. One point (a bound for the tree step) goes to the advisor.

## Check 1: Quotes (by script)

Script `D:/wt-data/tile-fg/quotes.mjs`, run by node with TMP and TEMP set to `D:/wt-data/tile-fg/tmp`; exit 0. Output is in `D:/wt-data/tile-fg/quotes.out.txt`. Spans copied without their indentation were compared against the source line with its leading spaces trimmed.

All 25 spans are equal:

**F2 and F3 (product file):**
- F2, the eleven-site statement: equal. It matches 10 product lines, plus the `stop` form below, which makes 11.
- F2, the `stop` form: equal, 1 line.
- F3 C1 `if (this.issueEpoch.get(tileKey) === epoch) {`: equal, 2 lines (C1 and C3).
- F3 C2 `if (this.stopped || this.issueEpoch.get(tileKey) !== epoch) {`: equal, 2 lines (C2 and C4).
- F3, the elided `logMintAbandoned("mintAndStart(abandoned-pre-attach)", …)`: the kept span is equal, 1 line. The elision removes only arguments.
- F3 C3 fragment `=== epoch`: equal.

**§2 (product file):**
- §2 item 2, the five-line base block of the field doc (after removing the 3-space list indent): equal, 371 bytes.
- §2 item 3 `    const epoch = …` (with its indentation): equal, 1 line.
- §2 item 6 `   * supersede counter and an unrelated fact.` (with its indentation): equal, 1 line.

**F10 and §2 item 6 sub-line fragments:**
- In the product file, each equal and each found once: `supersede counter`, `epoch-bumped`, `(epoch bumped,`, `bump the epoch`, `bump the epoch so the eventual`, `DROPPED here -- epoch bumped and routed`, `bumps the epoch a second time`, `bumped this tile's epoch`, `nothing had bumped its epoch`, `moved this tile's own epoch on`, `claims a fresh epoch`.
- In the test file, each equal: `(its epoch was bumped and its tracking` and `its epoch was bumped`.
- Across a comment line break, both equal: `clearAll`'s doc ("epoch" / "bumped", in the sentence beginning "Swept here exactly like"), and the test's "its own epoch / bumped by".

**F7 test names:** all seven are equal in the form and appear as `it("…"` in the test file. The two names with `(\"issuing\")` were compared in their escaped form.

## Check 2: Counts (by `git grep -n` at e92ea9f52bb1524d8d3f8a33b71b224bdb3f6137)

Commands:
- `git grep -n "issueEpoch" <C> -- frontends/shell/src`: rc 0. Every hit is in `tileViewportStreamManager.ts`.
- `git grep -n "issueEpoch\.set(" …`: 12 hits.
- `git grep -nE "issueEpoch\.get\(tileKey\) (===|!==) epoch" …`: rc 0, 4 hits.
- `git grep -nE "issueEpoch\.(delete|clear)" …`: rc 1, none.
- The same search on the test file: rc 1, none.

The 12 writes, by enclosing method:
1. `onCameraChange`, prune loop, `"queued"` branch
2. `onCameraChange`, prune loop, `"issuing"` branch
3. `clearAll`, queue loop
4. `clearAll`, `"issuing"` loop
5. `cancelTile`, queued branch
6. `relinquishOutstanding`, in-flight loop
7. `relinquishOutstanding`, queue loop
8. `relinquishOutstanding`, `"issuing"` loop
9. `stop`, queue loop (the `tileKeyToString(key)` form)
10. `beginIssue` (it reads the entry, adds one, and writes it as `epoch`)
11. `drainQueueIfRoom`, drop-at-drain branch
12. `cancelTileStream`

The 4 comparisons, all in `mintAndStart`:
- C1: `viewportQuery` catch, `===`
- C2: pre-attach, `!==`
- C3: `dataPlaneAttach` catch, `===`
- C4: post-attach, `!==`

The other hits are comments: the `TileRequestState` doc, the `liveTickets` doc and `clearAll`'s doc. Nothing deletes or clears an entry, and the test file does not name the map. F2, F3 and F4 hold.

## Check 3: The tests' interface (by reading)

Every name the §4 block uses exists with the shape the block assumes:
- **`makeManager`** takes `Partial<TileViewportStreamManagerOptions>` and returns `{manager, onBatch, onTileSuperseded, onTerminal}`. `onTileDropped?: (tileKey) => void` is an option.
- **`ANCHOR`** is `{0,0,100,100}`.
- **`flushMicrotasks`** is a real-timer `setTimeout(r, 0)`.
- **The five mocks** (`viewportQueryMock`, `cancelMock`, `dataPlaneAttachMock`, `startStreamMock`, `logSessionEventMock`) are all hoisted `vi.fn()`. `SkpCallError` stays the real class, spread from `importOriginal`.
- **`SkpCallError`**'s constructor is `(skpError: SkpError)`, where `SkpError` is `{code: string, message: string, fields: Record<string,string>}`, so `fields: {}` type-checks.
- **`establishGridFrame(anchor, unit: CrsUnit)`**, and `"metre"` is a `CrsUnit`.
- **`gridFrame`** returns `TileGridFrame | null`, with `originX`, `originY` and `baseSpan`.
- **`onCameraChange`** returns `TilePlanOutcome`; its `"planned"` variant has `issued: string[]`.
- **`queuedCount`, `trackedTileCount` and `inFlightCount`** are public getters.
- **`clearAll(residentTileKeysHint = [])`** and **`async stop(): Promise<void>`**.
- **`startStream`** is called with `{url, subprotocols, ticketHandle, sink}`.
- **The viewport query's result** is read only as `ticket.stream`; the mocks resolve `{stream, expires_in_ms}`, as the existing tests do.
- **The attach result** is `{url, subprotocols: [string, string]}`, matching `IE-4`'s typed resolver.
- **`manager["issueEpoch"]`**: TypeScript accepts bracket access to a `private` (non-`#`) member.
- **tsconfig** (`strict`, `noUnusedLocals`, `noUnusedParameters`, no `noUncheckedIndexedAccess`) accepts `outcome.issued[0]` as `string` and the `_` executor parameter, as the existing tests already use them.

## Check 4: The tests' cases (by reading)

No assumption fails.

- **Cells.** The frame from `ANCHOR` is origin (-50, -50), `baseSpan` 200. `makeManager` sets no level, so the level is `DEFAULT_TILE_GRID_LEVEL` "medium", which is 16 per axis, so a cell is 12.5. All of the arithmetic is exact in binary. `coveringIndexRange` gives `cell(manager, col)` exactly one cell, `"0:col"`: the start is `col`, and the raw end `col+1` is an integer, so the end is `col`. `coverMembershipFor` uses the same ranges, so cell `col-1` is not kept, and each step of `IE-6` drops the tile issued before it through the prune's `"issuing"` branch. `away` is exactly one cell, `"804:804"` ((10000+50)/12.5 = 804; the raw end is 805, an integer). Each `cell` call and each `away` call issues one new tile.
- **Log texts.**
  - `logMintRefused` writes `` `${tileKey}: ${code} ${JSON.stringify(fields)}` ``, which gives "0:0: engine.connections_exhausted {}" and, for the attach failure (not an `SkpCallError`), "0:0: unknown {}".
  - `logMintAbandoned` writes `` `${context} ${tileKey} ${streamHandle}: …` `` with the contexts `mintAndStart(abandoned-pre-attach)` and `mintAndStart(abandoned-post-attach)`.
  - All four `stringContaining` expectations hold.
- **Retry.** `isRetryableRefusal` admits `engine.connections_exhausted` alone, so `skp.filter_too_long` is not retried. Neither code is a session-ended refusal under `isSessionEndedRefusal`.
- **`beforeEach`.** The first describe's `beforeEach` resets all five mocks, and `mockReset` also clears the `*Once` queues. Inside `IE-7`, cases (a) to (d) consume exactly their own `Once` values: 2, 1, 1 and 1 viewport queries, and 1 attach rejection.
- **Placement.** The block goes last inside the first `describe("TileViewportStreamManager", …)`, which closes after the entry-66(b) describe, so it inherits that `beforeEach`.

## Check 5: The predictions (by reading)

**P0, at the base:**
- `IE-1` to `IE-4`: every earlier assertion passes. The last one, `entryAtComparison` `toBe(false)`, receives `true`, because the base bumps the entry to 2.
- `IE-5` passes. The numbers are 1, then 3, so they differ; the first mint fails C2; the second mint goes in flight.
- `IE-6` fails at the keys assertion, receiving ten keys, "0:0" to "0:9". `trackedTileCount` is 1 and passes.
- `IE-7` fails at (a)'s size assertion, receiving 1. `inFlightCount` is 1 and passes.

All as predicted.

**At the head:** `IE-1` to `IE-7` pass, with every outcome assertion as at P0.

**Mutations:** each fails the named test at the named assertion. Where another declared test would also fail, it is noted (with `-t "<IE-n>"`, only the named test runs).

| Mutation | Where the named test fails | Other declared tests that also fail |
|---|---|---|
| M1 | `IE-1` at `expect(onTileDropped).not.toHaveBeenCalled()`: the block runs, membership (`away`) refuses the requeue, and the drop calls `onTileDropped` | none (the existing `TM-D4` stale half would also kill it) |
| M2 | `IE-2` at its first assertion: the attach is called | none (`IE-5`'s first mint meets entry 3, not a missing one; `IE-7` (d) abandons on `this.stopped`) |
| M3 | `IE-3` at `onTileDropped` | none |
| M4 | `IE-4` at `startStreamMock` `not.toHaveBeenCalled()` | none |
| M5 | `IE-5` at the first `startStreamMock` `not.toHaveBeenCalled()`: both issues get 1, so `sh_first` passes C2 and C4 | none |
| M6 | `IE-6` at the keys assertion | `IE-1` to `IE-4` at their last assertion (the entry is present) |
| M7 | `IE-7` at (a)'s size assertion | none |
| M8 | `IE-5` at `toHaveBeenCalledTimes(1)`: the first issue's C2 release deletes entry 3, so the second issue abandons | none |
| M9 | `IE-7` at (b)'s size assertion. (a) still passes: `beginIssue` overwrites the stale entry and 5(f) releases it | none |
| M10 | `IE-7` at (c)'s size assertion | none |
| M11 | `IE-7` at (d)'s size assertion; (a) to (c) pass | none |

**§2's equivalence and the bound (by reading):**
- Every exit of `mintAndStart` after its first await carries a release: (a) the session-ended return, (b) C1's block, (c) C2's, (d) C3's, (e) C4's, (f) the in-flight transition. The exits where the comparison fails hold no entry of their own.
- Each release follows its issue's last comparison. In 5(b) it comes before the requeue's `beginIssue`.
- The guarded release cannot remove another issue's entry, because the numbers are unique.
- `frame === null` is unreachable: `this.frame` is assigned only in `establishGridFrame`.
- No path takes a tile out of `"issuing"` without a delete or a release, except `stop`, as §2 says.

## Check 6: Mechanics

- **The RECORDED MUTATION comments against verify-mutation.** Its header and `hasMutationMention` (`scripts/plan/verify-mutation.mjs`, last changed by 7d24ed155a120556d6e726eea68237409270d975, read at e92ea9f5) work as follows (paraphrase). The tool takes each new `it(` test's whole name from the `it(` line, by the `JS_TEST` pattern. It passes when the word "mutation", in any case, lies within `MUTATION_WINDOW` = 500 characters of an occurrence of that name in the changed test file.
  - A comment under 400 characters, directly above `it(`, puts "MUTATION" within that window. Where tests carry several comments, the nearest one suffices: `IE-5` carries two and `IE-7` four.
  - No IE name contains a double quote, so the pattern captures each whole name. No existing test name contains "IE-", so `-t "IE-n"` selects only the named test.
  - The mechanics hold. The form's wording of the reason is finding D2.
- **The §7 command.** It is well formed. I ran it as a trial: `git diff --numstat 718c19d2acde25cfad4777fc73e4bc776610fbb5...e92ea9f5… -- . ':!governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'` exited 0. It excluded the form, `PLAN.yaml`, both `CUSTODIAN-QUEUE` files, `site/` and `state/`, and left one other form. With `<merge-base>` as the left side, the three-dot range equals `<merge-base>..<head>`. Summing the numstat is left to the reader. As a fact, not a finding: §7's estimate of "this form about 430 lines" compares with 508 lines as committed.
- **The scope's paths.** `git cat-file -e` at e92ea9f5 exited 0 for both scope files. It also exited 0 for `frontends/shell/RESIDENCY-DEBT-1B.md`, `KNOWN-LIMITATIONS.md`, `canvas/tileGridConstants.ts`, `vitest.config.ts`, `.github/workflows/product-ci-shell.yml` and the APP-KEY-REMOUNT form.
- **Other §0 facts checked:**
  - F7's constructors are exactly those in `candidateArmSession.ts`, `candidateArmSession.test.ts`, `tableSource.test.ts` and the test file.
  - F8 holds: jsdom; the includes `src/**/*.test.ts` and `.tsx`; `pretest` runs `npm run build`; `App.tsx` imports `./notices/NoticesPanel`.
  - F9 holds: `name: Product CI — shell`; job `shell` named `typecheck · build · vitest · cargo test`; `windows-2022`; Node "24"; `npm run verify`.

## Findings

None is Correctness or Evidence. None is Architecture.

**D1 — Documentation, words only. Fix by a §10 amendment before the build.** §2 item 7's product regions (ADV-2026-11-16-06 item 4, overlap between pieces by symbol) leave out `cancelTileStream`. §2 item 1 changes that method's F2 write into a delete. The new field `issueEpochCounter` is also not named. Another piece could claim `cancelTileStream` without an overlap showing.

**D2 — Documentation, words only, record form under round 15 (c).** §4 says the comment "stays under 400 characters so that `verify-mutation` finds the name". That is a claim about the tool's behaviour with no commit named for the tool. It also states the mechanism loosely: the tool finds the test's whole name on the `it(` line and needs the word "mutation" within 500 characters; the comment does not have to carry the name. Fix before the merge; before the build is better, because the worker writes these comments.

**D3 — Documentation, words only, record form under round 14.** F11 cites "line 194 of `KNOWN-LIMITATIONS.md`" as a bare, unpinned line reference, although it is marked "cited by search only". Fix before the merge. Below it is replaced by a search with no line number. That search returns one line at e92ea9f5.

**For the advisor (a ruling, not chosen here):** §6's tree step (`npm ci` in two folders and `npm run build`) has no bound. I7 and "a run at its bound is stopped" presume one; item 9 of ADV-2026-12-04-41 gives only the 10-minute vitest bound. §6 also says "Every run is from `frontends/shell`" while that step runs `npm ci` in `renderer/bundle-viewer`. The bound's value is the advisor's. It is needed before the build.

**Observations, not findings, so nothing to fix:**
- 5(a) and 5(e) have no test, as §4 declares. §1's may-claims hold without them. The new doc's clause "after `stop()` only those whose mints have not yet resolved" rests on them by reading.
- `RESIDENCY-DEBT-1B.md`'s phrase "bump `issueEpoch` per dropped tile" is inside a dated preregistration's design, so it stays a true record.

**Amendment text for D1 to D3, whole (append to §10; a pre-result record correction, class 3 as I read it; the custodian assigns the class):**

> **Amendment 1** (before any code and before any outcome; record corrections from the reviewer's form gate; words only).
> (a) §2 item 7, Regions: the product regions also include `cancelTileStream`, whose F2 write becomes the delete of §2 item 1, and the new field `issueEpochCounter` with its doc (§2 item 2).
> (b) §4, the RECORDED MUTATION comments: the reason for the 400-character limit, stated against `scripts/plan/verify-mutation.mjs` as at e92ea9f52bb1524d8d3f8a33b71b224bdb3f6137 (paraphrase of its header and of `hasMutationMention`): for each new `it(` test the tool takes the test's whole name from that line, and passes when the word "mutation", in any case, lies within 500 characters of an occurrence of that name in the changed test file. A comment under 400 characters directly above the `it(` line puts the word within that window; the comment need not repeat the whole name.
> (c) F11: the `KNOWN-LIMITATIONS.md` reference is the one line that `git grep -n "the tile's epoch" e92ea9f52bb1524d8d3f8a33b71b224bdb3f6137 -- KNOWN-LIMITATIONS.md` returns, and carries no line number.
> Superseded: §2 item 7's product-region list, by (a); §4's clause "so that `verify-mutation` finds the name", by (b); F11's line reference, by (c).

**If the advisor gives a bound, the item to append:**

> (d) §6, The tree: run inside the shared hold, in `renderer/bundle-viewer` and then in `frontends/shell`, under the bound of <the advisor's value> minutes; at its bound it is stopped, void, and goes to the advisor. "Every run is from `frontends/shell`" reads "every run but the tree's `npm ci` in `renderer/bundle-viewer`".

## Files read (in D:/wt/read-1205c, at e92ea9f5)

- `governance/forms/frontends/TILE-ISSUE-EPOCH-GROWTH-PREREGISTRATION.md` (whole)
- `frontends/shell/src/streaming/tileViewportStreamManager.ts` (whole)
- `frontends/shell/src/streaming/tileViewportStreamManager.test.ts`: imports and helpers, the first `beforeEach`, PA-U7/PC-U12, "both epoch-abandon branches…", TM-D1 to TM-D4, test 8b's tail and the first describe's close, plus greps
- `frontends/shell/src/canvas/tileGrid.ts`: frame derivation to `coverMembershipFor`
- `frontends/shell/src/canvas/tileGridConstants.ts` (greps)
- `frontends/shell/src/skp/client.ts`: `SkpCallError`, `cancel`
- `frontends/shell/src/skp/types.ts`: `SkpError`
- `frontends/shell/src/streaming/liveTicketSet.ts`: `isSessionEndedRefusal`
- `frontends/shell/src/diagnostics/renderTrace.ts`: the two trace functions
- `frontends/shell/tsconfig.json`, `frontends/shell/vitest.config.ts`, `frontends/shell/package.json` (scripts)
- `.github/workflows/product-ci-shell.yml` (greps)
- `scripts/plan/verify-mutation.mjs`: header and matching logic
- `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-41-the-audit-show-piece-goes-next-s3-full-form-both-gates-the-tile-piece-behind-it-the-log-framing-node-closes.md` (item list; item 9 whole)
- `state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-…` (item 4)
- `docs/PREREGISTRATION-TEMPLATE.md` (amendment classes)
- `KNOWN-LIMITATIONS.md` (the one search hit) and `frontends/shell/RESIDENCY-DEBT-1B.md` (its design paragraph)
- `frontends/shell/src/App.tsx` (one import grep)

## Scripts written (in D:/wt-data/tile-fg)

- `D:/wt-data/tile-fg/quotes.mjs`: the quote comparison for check 1
- `D:/wt-data/tile-fg/quotes.out.txt`: its output
- `D:/wt-data/tile-fg/tmp`: TMP and TEMP

The first write of `quotes.mjs` failed to parse because a heredoc dropped its backslashes. I repaired it by node one-liners in the same folder before the run recorded above.

REPORT PATH: state/consults/gates/2026-12-05-tile-issue-epoch-growth-form-gate-reviewer.md

No call was refused.
