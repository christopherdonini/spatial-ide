AFTER A FILTER CHANGE REFUSED TWICE: the map was not reached in run A, stays empty in run B; 4 sets tried.

**Run A (no connection held by me): met in none of 4 sets.** File BA. It holds only `id`, `bbox` and `geometry`, and `%` and `CAST` are refused by the filter check. A discovery run showed that `id = 1` ends within a moment, so only set 1 is the ordered few-pass kind. Sets 2 to 4 pass nearly every feature (my departure), because delivering features is what holds a connection for seconds.

| Set | Filters in order | First to fifth press |
|---|---|---|
| 1 | `id = 1` to `id = 5` | 17:57:47.911 to 48.542Z |
| 2 | `id >= 0` to `id >= 4` | 17:57:53.261 to 17:58:04.849Z |
| 3 | `id <> 1` to `id <> 5` | 17:58:27.778 to 47.418Z |
| 4 | `id > 10, 20, 30, 40, 50` | 17:59:13.158 to 33.013Z |

- Every change was taken. There is no `candidate-look-refused` line.
- At each set's fifth press only 1 data connection was still open, so the fifth never met four held.
- Set 3 came closest: 3 open at the fourth press, and the log polled `active=4` once, at 17:58:28. The fourth was taken at 17:58:28.891Z, but the fifth press was only logged at 17:58:47.418Z, after the earlier looks had ended. My reading, not shown: the page did not answer the harness in between. Sets 2 and 4 had similar gaps of some seconds.
- Picture `A0.png`: map drawn (a grid of polygons), status "Showing 19097 features — ... the render budget is full ...". No A1 to A4.
- **Run C: not run**, since A met no refusal.

**Does a replaced look go on scanning: yes.** Run A's log has 10 `candidate-untiled-terminal ... Completed ... (superseded -- a later generation is already current, no accounting)` lines, the first at 17:57:58Z, the last at 17:59:36Z. Replaced looks ran to completion after the next change.

**Run B (held, as E3).** Presses: `id >= 0` at 18:01:28.649, 28.926 and 29.058Z, then `id >= 1` at 29.233Z. Refused, seen at 29.391Z, 1367 ms after the open. The re-issue was refused too. Log lines whole (stamps turned into times):
- 18:01:29.319Z `candidate-look-refused initial-untiled-look: engine.connections_exhausted {"class":"stream","capacity":"4"} filter=set area=none`
- 18:01:29.371Z `candidate-look-refused initial-untiled-look: engine.connections_exhausted {"class":"stream","capacity":"4"} filter=set area=none`
- 18:01:29.372Z `filter-recovery-failed re-issuing the last successfully-issued query after a refused Apply also failed: refused: this dataset's stream connection capacity (4) is fully leased. The engine refuses rather than queueing; queueing would decide an admission policy that is reserved elsewhere (engine.connections_exhausted)`

In every B picture: empty dark ground; field `id >= 1`; "Applied: id >= 0"; no status sentence (`.residency-status` absent); bottom strip "source watch: watching".

| Picture | When | What differs |
|---|---|---|
| `B1-at-refusal.png` | 18:01:29.581Z | Apply, Clear, Cancel shown |
| `B2-10s.png` | 10 s after | same |
| `B3-60s.png` | 60 s after | same |
| `B4-60s-after-close.png` | 60 s after my close | Cancel gone; still empty |
| `B5-after-pan.png` | after one drag | still empty; a 100 m scale bar appears |

- **Is the user told:** no refusal is visible in any of the five pictures. `.filter-refusal` is in the page, with the code `engine.connections_exhausted` and the sentence above plus capacity 4, class stream. By the layout it sits below "Applied:", past the bottom of the window (1280 by 800), at the Inspector scroll the harness's click left. A user scrolled further would see it. Nothing seen says the map is empty because of the refusal.
- **Fills by itself:** no. I closed from the server at 18:02:29.584Z. All four page sockets then got `error` and `close 1006`, the log has four superseded `TransportFailed` looks, and the Console has four `cancel ok`. Nothing new was requested, also not after the pan.
- The server had accepted only 1 socket, though the page made four. None had any event until the close, and `active=4` was polled until then. I infer the browser queued the other three handshakes.
- **Limit of B:** the first look itself was held, so this map never had features or a grid frame. That the pan brings nothing therefore does not carry over to a map that had stood before. That case is run A's, and it was not reached.

Pictures and copied session logs are in `D:/wt-data/nf2-1231/out`; run logs in `D:/wt-data/nf2-1231/logs`; scripts in `D:/wt-data/nf2-1231/tmp`.

**Conditions**
- Head 1f9ce67a5, tree clean before and after each hold.
- Exe file time 2026-12-31T06:34:57Z in all three holds, so not rebuilt.
- Holds (begin to end; other heavy runs, queued, average load before, then after):
  - Discovery: 17:49:59 to 17:53:07Z; 0, 0, 98.7%; 0, 1, 75.1%.
  - A: 17:56:44 to 18:00:27Z (asked 17:54:12Z); 0, 0, 73.9%; 0, 0, 75.1%.
  - B: 18:00:48 to 18:04:13Z; 0, 0, 89.3%; 0, 0, 95.8%.
- Floor above on C and D; each release exit 0.
- Three launches, all came up. The discovery one took from 17:50:23 to 17:52:17Z with the exe unchanged; I did not count it as a failure.
- Each window stayed, page errors 0. `e2e/out/app.log` 0 bytes each time, so nothing is said of panic lines. No closed-page answer.
- After each run, and again at about 18:05Z and ten seconds later: no app process, port free, no answer on the debugging port, 0 dev launch processes.

**Not done or not seen:** runs A1 to A4 and C; no app exit code is printed. Each script copied its own launch's one log, found by start second. Run A also wrapped `WebSocket` in the page to record open and close times only. No speed claim and no docs/08 metric.

**Harness, four classes:** the app's own field and buttons, the `openPath` hook, a mouse drag, and page-side socket recording (B also redirects, as E3); claims rest on the logs and pictures named above, with no results table; no results file written; B reached its refusal, A did not reach one and says so.

**Model:** claude-sonnet-5-6; no override known to me; no context handoff. No file of the worktree was changed.

REPORT PATH: state/consults/gates/2026-12-31-the-map-after-a-filter-change-refused-twice-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
