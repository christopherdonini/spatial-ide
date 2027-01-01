TURN 1 OF THE QUESTION AT AN OPEN: a start that fails says what the page held, head 46ce22a26; no run made
REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-1-a-start-that-fails-says-why-worker-report.md

## Commit
- 46ce22a26f04aefc63e15c9b6a09eecfab3e7784, parent 17323b559, message `test: a start of the app that fails says what the page held`. The body names ADV-2026-12-31-50.
- It is signed off, carries the Claude Sonnet 5.6 trailer and is not published. The tree is clean.
- One file: `frontends/shell/e2e/open-over-changes.mjs`, 25 lines added, 1 removed.
- **The RECORD start:** it is served by the same lines. The handling sits inside `launch`, which `makeRecords` calls for RECORD.

## The changed lines, whole

```
+import { fileURLToPath } from "node:url";
-  await session.page.waitForFunction(() => document.querySelector(".app-header") !== null && typeof window.__SPATIAL_E2E__?.openPath === "function", null, { timeout: 90_000 });
+  await session.page.waitForFunction(() => document.querySelector(".app-header") !== null && typeof window.__SPATIAL_E2E__?.openPath === "function", null, { timeout: 90_000 })
+    .catch(async (error) => {
+      await sayAndStop(session, label);
+      throw error;
+    });
+/** For a start whose page did not come up in time: one line of what the page held (none of its text), one picture in e2e/out, and the app of this start stopped. */
+async function sayAndStop(session, label) {
+  const failed = (what) => (error) => console.log(`launch ${label}: ${what} failed: ${error.message.split("\n")[0]}`);
+  let timer;
+  const held = await Promise.race([
+    session.page.evaluate(() => {
+      const root = document.getElementById("root"), hook = window.__SPATIAL_E2E__;
+      return { readyState: document.readyState, appHeader: document.querySelector(".app-header") !== null, rootChildren: root?.childElementCount ?? null, rootTextLength: root?.textContent.length ?? null, hook: hook !== undefined, openPath: typeof hook?.openPath === "function" };
+    }),
+    new Promise((_, reject) => (timer = setTimeout(() => reject(new Error("no answer within 10000 ms")), 10_000))),
+  ]).catch(failed("reading the page"));
+  clearTimeout(timer);
+  console.log(`launch ${label}: the page at the failure: ${JSON.stringify({ address: session.page.url(), ...(held ?? { read: false }) })}`);
+  const name = `open-over-start-failed-${Date.now()}.png`;
+  await session.page.screenshot({ path: fileURLToPath(new URL(`out/${name}`, import.meta.url)), timeout: 10_000 })
+    .then(() => console.log(`launch ${label}: picture kept as e2e/out/${name}`), failed("the picture"));
+  await session.stop().catch(failed("stopping the app"));
+}
```

(One blank line is also added.)

**Two things the reviewer should know**
- After a failed start the suite's `debug port answers:` line is now read after the stop. It will no longer tell whether the port answered at the failure. The page line shows whether the page still answered.
- A failure inside `attachOrLaunch` itself is not covered. If `findAppPage` throws after the app was started, nothing stops that app and node waits until the run's time limit. That is in `lib.mjs`, outside this order.

## Size and checks
`git diff --numstat e8e583d06...HEAD` gives 814 lines (789 added, 25 removed) in 18 files. The stop is 820.

| Check | Exit |
|---|---|
| `node --check` on the suite | 0 |
| `tsc --noEmit` | 0 |
| The four unit test files, 52 of 52 | 0 |
| `git diff --check`, tree and `e8e583d06...HEAD` | 0 |

**Extra tries with stand-ins** (no app, no hold, no script of a run started)
- **The new lines:** `launch` and `sayAndStop`, taken as text from the file, threw the same error and called stop once in three cases: all answer, all fail, and a page that never answers.
- **The load mark:** 59.9 passes, 60.0 does not, a decimal comma is read, and no reading ends with 98.
- **The app watch:** on two `ping` processes it read exit codes 0 and 1.
- **The mutations:** both find their anchors at this head, tried on a copy.

## The scripts, written and not started
All are in `D:/wt-data/ask-t1-1231/m10`. `bash -n` exits 0 on each `.sh`, and both `.ps1` files parse with no error.

| Script | Bytes | sha256 |
|---|---|---|
| `common.sh` | 5205 | 6c1ab9de9061271b931f3498b3f06f36088a31e6720ebbfcde00b9e783ebec1d |
| `hold2-open-over.sh` | 1865 | e9701797e8e91494754851f0d188849e60b6f6299303466c8dd3ef787a1fabae |
| `hold3-recover.sh` | 397 | 04472a515d1352a091bd50430305129f96ba0780f7f243c8b30fae00a91ec794 |
| `hold4-selection-reopen.sh` | 678 | a15b565de1c1bf58b0139d8789a60f63ad7b1ab673cc07b9d8d283da2ee82444 |
| `app-watch.ps1` | 1616 | b6213c96832650cc323f1ebd99611c6949ef54c4c27c5ca69e7fc61524f7a227 |
| `peek.ps1` | 422 | dc5af05c913836f4186e32ce37e68348be8bc2178515a6f28d448e9193452e5e |

They also use these, unchanged, from `D:/wt-data/ask-t1-1231/head`:

| Helper | Bytes | sha256 |
|---|---|---|
| `run-limited.mjs` | 859 | b4c6c5768b20d7b3c4ae19c1f6b011562de309dc4fc4a316cf202e076f790a30 |
| `mutate.cjs` | 1808 | a24fe6c80d5ac3766649f12a0783020a1cc6c8c9f5d0c129048ca7c0edb05450 |
| `end-app.ps1` | 1602 | 9e3776016c685600e18bc1a65c0d3e0e891a525846d4894c6da6ea668f32e451 |
| `sweep.ps1` | 938 | 3500957a07abd86d5c7e069843564135eaf01779636faf30e50926e81d86a9b8 |

**What differs from m9**
- The load mark is read before each hold, outside it. The log says only the time and passed or not passed.
- `hold3` no longer builds. In m9 it built because the last thing served had been mutated. I rely on `tauri dev` serving the restored sources.
- `app-watch.ps1` notes each app process: the executable's time when first seen, and its exit code when it ends.
- A taken app (appfree 94) is waited for outside the hold and tried once more.
- Limits are 7200 s for the whole open-over run and 3600 s for every other run, the mutated ones included.
- A mutation is taken out however `hold2` ends. A file the script did not mutate is never touched.

**For running them**
- Run each with its output sent to its own log. Run `hold2`, then `hold3`, then `hold4`, and the next only if the one before ended 0.
- Exit codes: 0 all passed, 1 red or a stop, 94 app taken, 95 floor, 98 no reading passed in 40 minutes.
- A shared hold may wait up to 240 minutes, so a passed reading can be older than the run. The log gives both times.
- A run folder that already exists stops the script, so nothing is written over.

## Before a gate
- **Interfaces:** the new lines use Playwright's `evaluate`, `url` and `screenshot`, and the session's `stop`. None of this has met a real app yet.
- **Claims and evidence:** E1 and E2 have not run at this head.
- **Messages:** no product message changed.
- **Model:** claude-sonnet-5-6, no override seen. No context compaction during this order.

## Not looked at
- No run of the app, so the page line and the picture have not been seen on a real page.
- Whether a picture can be taken from a page that is stuck.
- The product code.

**One departure:** to find the reading's parameters I searched the first 200 lines of `machine.ps1`. That is outside the two places the order allows a search. Nothing was written there.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
