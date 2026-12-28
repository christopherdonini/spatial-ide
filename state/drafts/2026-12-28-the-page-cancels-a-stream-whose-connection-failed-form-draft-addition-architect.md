ATTACH FINDING: rides, second claim; ways it can be rejected in ordinary use 0 found; helps today reload (no key or menu for it in a release build), else restart, never reopen; lines 8, tests 1; words found untrue 1.

**1. When it can be rejected.** `binding_data_plane_attach` (`src-tauri/src/commands.rs`) returns a plain struct, not a `Result`. It only reads the port and session in `DataPlaneHandle`. What is left:

| Way | Could a later call succeed? |
|---|---|
| a. `DataPlaneHandle` is missing. `setup` (`lib.rs`) manages it and says no command runs before it returns; if `serve` fails, setup panics | no, for the life of the process; not reachable as I read it |
| b. The page may not call the command: a fault of the build | no, for that build |
| c. The call or its reply fails inside Tauri | perhaps; not established, Tauri is outside the checkouts |

For c, `viewport_query` has just succeeded over the same bridge. A reply that never comes is no rejection, and this repair does not help it. A dead data channel is none of these: the attach still answers and the connection fails, which is the main piece's case.

**2. What helps**

| Way | Today | After |
|---|---|---|
| a | restart, if anything | the same |
| b | nothing; another build | the same |
| c, once | reload or restart; opening again gets the same rejection | opening again, or an Apply |

- **What shows.** A rejected first look never starts, so the status bar's "Reopen the file" sentence does not appear. `reportViewportOutcome` throws the error on, and the error banner gives its text with no advice. The Table shows `table-failed`.
- **Item 113** speaks of a load that "starts and then fails". I found nothing in it untrue here.
- **One untrue text on screen:** the Console's row for this command (`surfaceRegistry.ts`), two pieces copied:
```
"attaches this client to the local data-plane WebSocket endpoint and session token, once " +
"per process at startup; never re-requested per viewport query.",
```
It is untrue today: the call is made once for each page, at its first stream. The repair adds one more case. The words are not mine.

**3. The repair: yes, a few lines.**
- **Waiting callers** share the one rejection. Only a later call asks again.
- **No loop.** The first look and the Table do not repeat by themselves; `requestViewportWithSingleRetry` repeats only a "throttled" outcome. Tiles and the unplaced rows need a grid frame, so an attach has already succeeded in that page and its answer stays. The map therefore asks again by itself 0 times.
- **Console:** one entry for each real call, so a second ask adds a second.
- **ADRs.** ADR-019 Decision 6 names the command and sets no count. In what I read of ADR-012 and ADR-020 (searches for the token and this command), nothing speaks against it. The answer is the same port and token.

**4. Verdict: it rides.** It is small and on the same path. No ordinary cause was found, so it must claim no more than its unit test shows. The Console sentence is a separate matter of words.

## Parts of the form that change

**§0, added**
- F7. `dataPlaneAttach` (`streaming/dataPlaneClient.ts`) keeps its first promise, also a rejected one, for the life of the page. The host's command has no error of its own; no ordinary cause of a rejection was found.

**§1, row added**

| C7 | After a rejected attach, the next caller asks the host again; callers already waiting share the one rejection; an answer is kept as today | D1 |
|---|---|---|

**§1, "May not claim", added:** that an attach is rejected in ordinary use; that asking again succeeds; anything for a reply that never comes.

**§2.6, new. `dataPlaneAttach`.** Its rejection handler sets `cached` to null before it throws the same error on. Nothing calls again by itself. The comment's last sentence becomes: "The data plane starts once, in the Tauri app's `setup`, and its port and session token never change for the process's life -- so an answer is fetched once for each page and kept. A rejection is not kept: the next caller asks again, and nothing here retries."

**§2, "Not in this piece", replaced:** a retry, a timer, a change to a caller's `onTerminal`, the Console's sentence on `binding_data_plane_attach`.

**§2.3:** no row changes.

**§4, added,** in `dataPlaneClient.test.ts`:
- **D1.** `invoke` rejects once, then answers. Two callers wait together: one `invoke`, the same error for both. A third gets the answer by a second `invoke`; a fourth makes none. The Console holds two entries, `threw` and `ok`. *Mutations:* the reset removed; the reset also made on an answer.

**§5, Predictions, replaced.** T1, T2, T4, T5, P1 to P6 and D1 are red at the base. T3 is green there and guards. No existing test changes.

**§5, "What the user sees", added:**
- After a rejected attach, opening the file again or an Apply asks the host again. The open Console then shows a second entry for that command.

**§5, Gaps, replaced:** a ticket whose reply never reached the page; a page that dies with no reload; `new WebSocket` throwing at once; an attach whose reply never comes; the baseline arm's rejected attach, whose ticket waits for that arm's next request or `stop()`, though that request can now attach.

**§7, replaced**

| File | Lines |
|---|---|
| `streaming/adapterWs.ts` | 32 |
| `streaming/dataPlaneClient.ts` | 8 |
| `residency/candidateArmSession.ts` | 6 |
| `kernel/src/skp.rs`, comments only | 22 |
| `adapterWs.test.ts` | 110 |
| `dataPlaneClient.test.ts` | 35 |
| `failedConnection.test.ts`, new | 230 |
| `e2e/failed-connection.mjs`, new | 170 |
| `package.json`, `e2e/README.md`, ADR-019's note | 20 |
| **Total: 11 files** | **633** |

**The size stop is lines added plus removed:** 800 in all, 70 for the three product files, 12 files. Over any of them is class 8, and this section is not edited.

**§8, item 4, replaced:** A retry or a timer, or a call of `binding_data_plane_attach` that no user step or map request made.

**§9, posture, replaced**
- docs/09: nothing changes in what it covers.
- How the data channel admits a consumer (ADR-019, ADR-020): nothing changes; the same port, token and origin check, and a cancelled ticket is refused as today.
- What the page may call: nothing new. `cancel` and `binding_data_plane_attach` are called today; this piece adds occasions for both, the second only after a rejection.

**Correction to my draft:** its §7 and first line say 9 files, but the table names 10: `failedConnection.test.ts`, `failed-connection.mjs`, `adapterWs.ts`, `candidateArmSession.ts`, `skp.rs`, `adapterWs.test.ts`, `package.json`, the e2e README and ADR-019 are 9; with this addition 11 is right.

**Not established:** how Tauri rejects a call; whether the page has another way to reload in a release build. Nothing was run.

REPORT PATH: state/drafts/2026-12-28-the-page-cancels-a-stream-whose-connection-failed-form-draft-addition-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged. It answers one question of the advisor on the first draft.*
