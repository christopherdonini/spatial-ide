# PR 359, the console's stream lane: the reviewer's narrow read of the code commit f2788aa5 against §6 as Amendment 9 amends it

*Filed by the custodian: the reviewer's narrow read that Amendment 9 item 9's order puts after the push runs and before MEASURE' runs whole. It is no gate verdict and has no gate-log row. Dispatched at 2026-11-29T18:13:21Z, it read the commit f2788aa54b82d7ebea37cabb44084492e85ea8fb by git in C:/dev/wt/console67 and main's records at c2d16c07c2251948cb5b0cad66dcd4c7edb6f187 in the detached read checkout D:/wt/read-1129i; it ran `node --check` alone. By the facts script, the reviewer (claude-opus-5-5)'s records run from 2026-11-29T18:13:06.413Z to 2026-11-29T18:17:20.096Z (42 on claude-opus-5-5); its tool calls were 40 Bash, 8 Read, 1 SubagentHandback; its calls that name the main checkout, by how the script finds them: 20 by cwd (cwd: the main checkout only as the working folder its shell started in). Its hand-back is below as received, with the harness indent removed: 11172 bytes, sha256 76f235db623a16a629d3897df3c382385bcb5b77d267d4211de984c3d7e3a176.*

---

NARROW READ: f2788aa5 against §6 as amended: held; ruled texts all same; findings 1 — cut/console-stream-lane @ f2788aa54b82d7ebea37cabb44084492e85ea8fb

This is not a gate verdict and has no gate-log row. Everything below is my paraphrase unless it is marked verbatim.

**Preconditions (checked first)**
- HEAD in C:/dev/wt/console67 is f2788aa54b82d7ebea37cabb44084492e85ea8fb. Its one parent is d8f127a8143b32e89a539bce147015d891d24b7b.
- The branch is cut/console-stream-lane.
- `git status --porcelain` is empty, both at the start and after the `node --check`.
- The read checkout D:/wt/read-1129i is at c2d16c07c2251948cb5b0cad66dcd4c7edb6f187.

## 1. The commit's shape: held
- `git show --stat` and `git diff --name-only d8f127a8 f2788aa5` both name only `frontends/shell/e2e/console.mjs`. The numstat is 39 added and 9 deleted.
- The blob's sha256 at f2788aa5 (blob id b55c4835) is 9931e003006b8449d44c66e3acb0fcbde13b23580519e1db6be7cadb2a918d8d. That equals the working-tree hash that Amendment 11 records (it is the same figure in the worker's stop report).
- Refuted by: a second path in the diff, or a different hash.

## 2. Amendment 9, item by item (lines at f2788aa5)

### Item 2, §6 steps 3 and 4 (B, then `openPath`, then P0 by P0's wait): does what the item says
- **Order (`measureRun`, l.976–985):** settle (l.976), then B (l.977), then the `openPath` and `admitted` check (l.981–982), then P0's wait (l.983).
- Refuted by: `openPath` before B, or P0 read by `labelAfterFrames`.

### Item 3, P0's wait, its bound and B: does what the item says
- **Helper `labelAtFrames`, l.885–902.** One `page.evaluate` returns one Promise. Each `requestAnimationFrame` callback adds one to `frames`. Once `frames >= minFrames`, it reads `.console-disclosure`'s text, adds one to `readings`, and ends with no `miss` when both of these hold:
  - the label matches the label regex and D = S + O. That regex is byte-identical to `parseConsoleLabel`'s (l.246) and `readConsoleAfterP1`'s; three identical copies by a node count. So "parses" here means the same as `parseConsoleLabel` giving a non-null count.
  - `atLeast === null`, or N + O >= `atLeast`.
- **Starting frame.**
  - B uses `minFrames: 2`, `atLeast: null` (l.977): its first reading is at the second animation frame, and then at every frame until it parses.
  - P0 uses `minFrames: 1`, `atLeast: b.count + b.droppedO + 2` (l.983), so the condition is B's N + O plus 2. Its first reading is at the first frame after `openPath` returns.
- **Bound.** It is `boundMs: MEASURE_READ_BOUND_MS` (l.902), the existing constant `MEASURE_READ_BOUND_MS = 30_000` (l.872). No new constant was added: the diff's only new top-level binding is `labelAtFrames`, and `t0` and `re` are local.
- **A miss.**
  - The timer is `setTimeout(() => end(true), boundMs)`, started inside the evaluate at `t0`. It reads nothing.
  - `end(true)` resolves `{ miss: true, text, readings, ms }`, where `text` is the last frame's reading.
  - The reading path resolves without a `miss` key.
  - The `done` guard means only one resolve happens, and it stops the rAF loop after the end.
  - So a miss can be told apart from a reading by the `miss` key. On a non-miss, `text` always parses.
- **Miss handling.**
  - B: a miss throws the ruled B text (l.978).
  - B with S = 0: throws the warm-up's text (l.980).
  - P0: a miss throws the ruled P0 text (l.984).
- **A stop still ends MEASURE' with no retry.** The throw leaves `measureRun` and the loops into `stepMeasure`'s catch (l.1029–1033). After `finally` it is rethrown (`if (failure) throw failure`). Nothing loops back.
- Refuted by any of: a reading taken in the timer path; a constant other than `MEASURE_READ_BOUND_MS`; a non-miss result whose text does not parse; a code path that catches the throw and goes on to the next run.

### Ruled texts (ADV-2026-11-29-12 item 2 (b)): node byte comparison
Method: the code's template literals at l.978 and l.984 were rendered with sample values. The ruled texts, taken from the ruling file's l.31 and l.32, had their placeholders filled with the same values: `<k>` as the readings count, and each `<text>` / `<last text>` as `JSON.stringify(text)`, the file's convention for every label in a stop. `30000ms` was compared with the rendered `${MEASURE_READ_BOUND_MS}ms`. Each literal segment between placeholders was also checked with `includes` on the code line.
- P0 miss text (l.984): **same**. Buffer equal; every segment present.
- B miss text (l.978): **same**. Buffer equal; every segment present.
- "A B that shows S = 0 stops MEASURE' with the warm-up's text": with placeholders normalised, l.980's template equals the warm-up's template at l.1018. **Same.**
- The placeholders are filled with JSON-quoted text. The ruling does not say how `<text>` is written, and every other stop in the file writes it this way. I read this as filling the placeholder, not as a difference.
- The other ruled New texts (item 2 (a), the rest of (b), (c) and (d)) are form text, not code text. Nothing in console.mjs restates them. There is nothing to compare.

### Item 4, the JSON (item 2 (c)): does what the item says
- **A settled run (l.996)** records `p0Readings`, `p0Ms`, `a1`, `a`, `L`, `names` and the four labels `b`, `p0`, `p1`, `final`.
- **An unsettled run (l.990)** records `b`, `p0Readings`, `p0Ms`, `p0` and `p1`. It has no reading after P1, as before.
- **A stopped run.**
  - `out.stoppedRun` holds `{ ...run, read, stopped }`, apart from `runs` (l.1007 and l.1033).
  - `read` is filled as each wait returns: `read.bWait` (l.977), `read.p0Wait` (l.983) and `read.p1` (l.989), each set before the check that can throw.
  - A stop in the warm-up leaves `current` null, so `stoppedRun` stays null. The warm-up is not a run.
  - `stoppedRun` never enters `runs`, so it enters no figure.
- Refuted by: `stoppedRun` pushed into `runs`; a settled run without `b`, `p0Readings` or `p0Ms`; `read` filled only after the checks.

### Item 5, the place list in §11's S7: no code change needed
console.mjs has no copy of that list (grep at both commits). The list is form text only.

## 3. Nothing else changed: held
- I compared each top-level function and const between d8f127a8 and f2788aa5 by a node script, excluding the doc comment of the next item. Only `measureRun` and `stepMeasure` changed, and `labelAtFrames` was added. `measureRun`'s own JSDoc also changed, which is inside scope.
- These are byte-identical: `labelAfterFrames`, `readConsoleAfterP1`, `measureReadAfterP1`, `parseConsoleLabel`, `otherKindName`, `setConsoleExpanded`, `fixtureHashes`, and every other step.
- These still use `labelAfterFrames`: P1 (l.988), the warm-up (l.1011 and l.1016), and the readings after P1, through `readConsoleAfterP1`'s own unchanged two-frames-or-500 ms race (l.906).
- `measureRun` has one caller (l.1024), and it passes the new `read` argument.

## 4. The worker's departures
- **The P0 parse check it removed** (`p0.count === null`, "could not be read at P0"): inside Amendment 9.
  - P0's wait returns without a miss only when the label parses with D = S + O, by the same regex and test as `parseConsoleLabel`. So the old check could no longer be reached.
  - A label that does not parse now ends as the ruled P0 miss, which item 2 (b) makes the S7 for that case.
  - The old text was not a ruled text in the form (grep of the form).
- **The S > 0 check it kept** (l.986): inside. It is unchanged code within `measureRun`, and the amendment orders no change to it. §6's split and rule W still speak of S > 0 at P0. After B passes S > 0 it is a guard that should never trip, and it uses the warm-up's text, as before.
- **The field `a1`, a copy of `otherAdded`:** inside. Item 2 (c), like Amendment 1's text before it, has the JSON record a₁, and Amendment 1 defines a₁ as other-added. Before this commit the JSON had no field by that name. Keeping `otherAdded` too is harmless, since rule W's script reads it.
- **No edit for item 5's place list:** correct, as shown under item 5 above.

## 5. §7's count: 861, matching Amendment 11
- Command: `git diff --numstat 3aa8932786ed320f829c1bdd624b3957fcc87914...f2788aa5 --` over the fourteen files. The merge base is 3aa89327 itself.
- Result: 13 files listed (KNOWN-LIMITATIONS.md has no diff), 728 added, 133 deleted, **861 in all**, against the ceiling of 850. console.mjs is 238 added, 16 deleted.
- `git diff --name-only 3aa89327...f2788aa5` names only those 13 paths.
- This equals the 861 Amendment 11 recorded as class 8.

## 6. Light checks
- `node --check frontends/shell/e2e/console.mjs`, run in the worktree: exit 0.
- Nothing else was run.
- I read the worker's logs in D:/wt-data/console67/a9-1129. `a9-rcs.log` lists rc=0 for each of: node-test, verify-cites, verify-quotes, verify-test-claims, verify, queue, site and moved-map. The node-test log shows 623 pass, 0 fail.
- I did not read the push runs at f2788aa5. Amendment 9 item 9 puts "its push runs green" before this read, so the custodian should confirm them.

## Findings (1)

**F1. Documentation; comment-only; it changes no behaviour. Not the human's wording.**
- **Where:** l.885, `labelAtFrames`'s doc.
- **What is wrong:** the doc says a miss returns `text` as the last frame's reading. If the bound passes before any frame is read, the result has `readings: 0` and `text` is `""`. That can happen with no rAF in 30 s, or for B with fewer than two frames. In that case the result is not a frame's reading.
- **Exact pair** (old occurs once in the file; new occurs zero times):
  - old: ``` `text` being the last frame's reading; ```
  - new: ``` `text` being the last reading, or empty when no frame was read; ```
- **Clause check of the new words against the code:**
  - "the last reading": `text` is assigned only at each reading (l.893).
  - "or empty when no frame was read": `text` starts as `""` (l.888), and `end(true)` returns it unchanged.
- **Effect on §7:** l.885 is a line this piece added over 3aa89327, so rewording it in place leaves console.mjs at 238 added and 16 deleted. The count stays 861.

## Observation (not a finding)
A run that stops inside the reading after P1 records B, P0's wait and P1 in `read`. The readings after P1 are carried only through the stop's text, which includes the last reading's label, and P0, P1, the names or L where the branch has them. I read that as meeting item 2 (c)'s clause about what the run read before the stop, since each after-P1 stop text holds its last label. If the advisor reads the clause as asking for each after-P1 reading's structured fields, that would be a code change, and it is the advisor's call.

Files read:
- C:/dev/wt/console67/frontends/shell/e2e/console.mjs (at f2788aa5 and d8f127a8, by git show)
- D:/wt/read-1129i/governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md
- D:/wt/read-1129i/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-12-pr-359s-measure-prime-texts-ruled-p0-waits-for-the-opens-two-entries-groups-toggle-check-an-s3-item.md
- D:/wt/read-1129i/state/consults/2026-11-29-console-stream-lane-amendment-9-code-worker-stop-at-the-count.md
- D:/wt-data/console67/a9-1129/
