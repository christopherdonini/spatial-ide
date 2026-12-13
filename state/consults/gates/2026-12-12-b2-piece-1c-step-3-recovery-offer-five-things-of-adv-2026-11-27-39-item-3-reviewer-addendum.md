# PR 370 at b6681e74: the five things of the human's approved ADV-2026-11-27-39 item 3, the reviewer's addendum to its report at row 1096 (all five hold)

*Filed by the custodian beside `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-87-round-reviewer.md`. The addendum of the reviewer (Opus), reading only, to its report at the gate log's 1096th row, on the five things of the human's approved ADV-2026-11-27-39 item 3 over `f2156722...b6681e74`, by the advisor's ruling ADV-2026-12-12-23 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-23-pr-370s-merge-check-the-reviewers-words-on-the-five-things-of-adv-2026-11-27-39-item-3-one-addendum.md`); by the facts script its first call was at 2026-12-12T17:29:53.469Z and its last at 2026-12-12T17:32:41.564Z, on claude-opus-5-5 alone, its calls Bash 54, SubagentHandback 1; the 27 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T17:33:15Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (9796 bytes, sha256 d5fe7e61fb3510bfef9db341c0084a296885b59514e879902df8da2682520aaf). Nothing is changed.*

*By ADV-2026-12-12-23 items 3 and 4: an addendum, with no verdict and no row. Each of the five holds, in the reviewer's words. The custodian checked by git before filing that none of the 52 paths of `f2156722...b6681e74` is a manifest, a lockfile, a workflow, a capability file, a build script or a Tauri config. The report is filed as it came.*

---

PR 370 FIVE THINGS AT b6681e74: network access holds; listening socket holds; data-plane admission holds; capabilities/ holds; dependency holds

Reviewed: cut/b2-piece-1c-step-3-recovery-offer @ b6681e744ce399ac940a127c3373c61be1d95024, over `f2156722...b6681e74` (BASE f21567224223d8616399c9b3a2d0548c1e33b6f6). This is a read-only addendum to the reviewer's report at gate-log row 1096. It gives no verdict and takes no row. I only read, through git from the object store of D:/wt/read-1212ca. I ran no build, test or app, and wrote nothing outside D:/wt-data/370-five-1212/r. Everything below is my paraphrase except the one passage marked verbatim.

**Entry check.** `git -C D:/wt/read-1212ca cat-file -e` exited 0 for BASE, W and MAIN 4d0863c64fbed830a6d80518b64d9443da998157 (r-01-objects.txt).

**The condition, verbatim.** Taken by script from the first reference file at MAIN, line 18; its sha256 over that line with LF is 3f8e9cb6153050aa4f9093e187eeb4c84794f4e6cad7efe04e65488d52851407 (r-24-quote.txt). The file is filed as the advisor's draft that the human approved.
"3. **Condition.** Nothing else of the security posture changes with the piece: no network access, no listening socket, no change to how the data plane admits a consumer, no file under `capabilities/`, no dependency. Both gates of each part say so in so many words. If one cannot, the piece comes back to me."

**The path list (the basis for three of the five)**
- `--name-status BASE W` gives 52 paths (r-02-name-status.txt). I classed them by script (r-03-classed.txt, counts in r-04-class-counts.txt):
  - document: 7;
  - source: 19;
  - test: 26;
  - manifest, lockfile, workflow, capability file, build script: 0 each.
- The grep of the path list for `Cargo.toml|Cargo.lock|package.json|package-lock.json|capabilities/|.github/workflows/|build.rs|tauri.conf` counts 0, rc 1 (r-05-manifest-paths.txt).
- `git diff --name-only BASE W` with pathspecs for the same files lists 0 paths (r-21-dependency.txt, first part).
- The grep of the path list for `protocol/data-plane`, `engine/`, `renderer/` and any path naming origin, ticket, listener or data_plane counts 0, rc 1 (r-23-dp-paths.txt).

**The added lines.** `git diff BASE W` is 8089 lines (r-06-range.diff). Script-extracted, it holds 6223 added lines, each with its line number at W (r-07-added-lines.tsv). I checked the numbering in place at `frontends/shell/src-tauri/src/commands.rs` line 366. The 235 removed lines are in r-19-removed-lines.tsv.

## 1. No network access: it holds

**The search.** Pattern counts over the added lines are in r-08-net-counts.txt. A control count of `recover` gave 4991, rc 0 (r-09).
- These count 0: `TcpListener`, `TcpStream`, `UdpSocket`, `bind\(`, `listen\(`, `connect\(`, `reqwest`, `hyper`, `WebSocket`, `XMLHttpRequest`, `https://`, `std::net`, `tokio::net`, `SocketAddr`, `axum`, `tungstenite`, `createServer`, `node:net`, `node:http`, `ureq`, `curl`, `navigator.sendBeacon`, `EventSource`, `localhost`, `tauri-plugin`, `plugin-http`, `shell::open`, `open_url`, `openUrl`.
- These have hits: `fetch\(` 1, `http://` 1, `127\.0\.0\.1` 2. That is two hits in all, listed in r-09-net-hits.txt.

**Both hits, read in place at W (r-10-net-hits-in-place.txt):**
- `frontends/shell/e2e/recover.mjs` line 73, **test (the e2e harness)**. In `waitForPortFree`, a client `fetch` goes to `127.0.0.1` on the CDP port. It checks that the earlier app has stopped answering before the suite launches its own. The product does not ship this.
- `frontends/shell/src/App.recover.test.tsx` line 87, **test**. A `vi.mock` of `./streaming/dataPlaneClient` returns a fake URL string, `ws://127.0.0.1:1/stream`. Nothing connects to it, because `./streaming/adapterWs` is mocked on lines 88 to 92 of the same file.

**The removed lines.** No network term (r-20-removed-hits.txt). The only hits are two SKP-V0 prose lines that the added lines restate.

**Conclusion.** No product line in the range adds a network call.

## 2. No listening socket: it holds

- `TcpListener`, `UdpSocket`, `bind\(`, `listen\(`, `createServer`, `node:net`, `node:http`, `SocketAddr`, `std::net` and `tokio::net` each count 0 in the added lines (r-08).
- `[Ll]istener` counts 0 (r-11-admission-counts.txt).
- No path in the range is a data-plane or listener file (r-23).
- The two `127.0.0.1` hits are a client fetch and a mock string, both in tests (section 1).

## 3. No change to how the data plane admits a consumer: it holds

**The search.** Counts in r-11; per-file counts in r-12; every non-test hit in r-13. I read each hit in place.
- No added or removed line names `binding_data_plane_attach` or `data_plane` (r-18-dp-attach-diff.txt, grep rc 1).
- The `lib.rs` diff (r-16-lib-page.txt) adds three things to `invoke_handler`: `commands::list_recoverable`, `commands::recover_session` and `commands::discard_recoverable`. These are the three commands the approval accepts. It also adds `write_host_line`, a session-log writer. `commands::binding_data_plane_attach` is a context line, unchanged.

**The `Ticket` hits in `frontends/shell/src-tauri/src/commands.rs` (lines 51, 366, 367, 371, 379, 392; r-14) are product code.**
- What they do: `recover_on_page` passes a null-dataset Recover through `pages.admit(&request.cancel_key)`. `recover_admitted` then calls `pages.settle(ticket, ..)`.
- What that `Ticket` is: the page gate's drop guard for an open in flight (`frontends/shell/src-tauri/src/page.rs` lines 125 to 133 at W). It is not a data-plane ticket.
- It is not new: `pub struct Ticket`, `pub async fn admit` and `pub fn settle` already stand at BASE at lines 128, 235 and 309 (r-15-page-in-place.txt).
- The command reuses the existing gate. It does not change how the data plane admits a consumer.

**The other hits:**
- `page.rs`: the added product lines are 16, 22, 119 and 222, all doc comments (r-17-page-nontest-added.txt). The test module starts at line 522, so the `ticket` hits at lines 1442 to 1506 are in **tests**.
- `App.tsx` and `FilterPanel.tsx`: every `origin` hit is the new `MarkOrigin` type (`"project" | "recovery"`) for the filter panel's not-applied line. It is product code in the UI's own state and has nothing to do with data-plane origins.
- `kernel/src/recovery.rs` line 1104: a **comment** in product code about a dataset handle minted by `open_under`. The file's test module starts at line 1223 (r-25-kernel-hits-in-place.txt).
- `kernel/src/session_history.rs` line 2530: **test** (its test module starts at line 1918).
- `protocol/skp/SKP-V0.md` lines 1570, 1617 and 1644: **document**. Each says its command "opens no stream and mints no ticket".
- SKP-V0.md line 1235 and `protocol/skp/src/v0/mod.rs` line 162 (a doc comment): both say `protocol/data-plane/` has an empty diff. The path list agrees: no such path (r-23).

## 4. No file under `capabilities/`: it holds

- No path in the 52 is under `capabilities/` (r-03, r-05: count 0).
- The pathspec diff `'*capabilities/*'` lists nothing (r-21).
- No `tauri.conf*` path is in the range either.

## 5. No dependency: it holds

**Manifests and lockfiles.** No `Cargo.toml`, `Cargo.lock`, `package.json` or `package-lock.json` is in the range: the path count is 0 and the pathspec diff is 0 (r-05, r-21).

**Imports in the added lines (r-21, origins checked in r-22-dep-origin.txt).** Each was already declared at BASE:
- TS/JS imports of non-relative modules:
  - `react`, `react-dom/client` and `vitest` are declared at BASE in `frontends/shell/package.json` lines 65, 66 and 79;
  - `node:fs`, `node:os`, `node:path` and `node:url` are Node built-ins, used only in `e2e/recover.mjs`, which is a test;
  - one more match, `from "and ends Colour by"`, is a phrase in prose that the pattern caught, not an import.
- Rust `use` of other crates:
  - `serde_json` is used in `kernel/src/recovery.rs` lines 36 to 38 and 1228, and in tests;
  - `spatial_engine` and `spatial_renderer` are used in the kernel tests;
  - all three stand under `[dependencies]` in `kernel/Cargo.toml` at BASE (lines 31, 19 and 24);
  - `spatial_kernel` and `spatial_skp` are this workspace's own crates, unchanged in their manifests.

## Every file read
- The five reference files, each whole, by `git -C D:/wt/read-1212ca show 4d0863c6...:<path>`:
  - the ADV-2026-11-27-39 draft;
  - the row 1096 report;
  - Part 1's addendum;
  - Part 2's reviewer gate;
  - Part 2's architect gate.
  - For the last two, I first read their posture sections by grep and sed, then each whole.
- Through git at W: `frontends/shell/e2e/recover.mjs` lines 60 to 85; `frontends/shell/src/App.recover.test.tsx` lines 80 to 92; `frontends/shell/src-tauri/src/commands.rs` lines 300 to 430; `frontends/shell/src-tauri/src/page.rs` lines 118 to 135, plus a grep for Ticket, admit, settle and the test module; `kernel/src/recovery.rs` lines 1098 to 1108, plus a test-module grep; a test-module grep of `kernel/src/session_history.rs`.
- Through git at BASE: `page.rs` by grep; `kernel/Cargo.toml` and `frontends/shell/package.json` by grep.
- The whole diff BASE..W, by script.

## Departures
- In the r-15 call, one sub-step used `grep -P` and failed with: grep: -P supports only unibyte and UTF-8 locales. This was a tool error, not a refusal. That part of r-15 is empty, and the same data was taken by awk into r-16 and r-17.
- My added- and removed-line extraction scripts skip a content line that begins with `++ ` or `-- ` (it looks like a file header). I found no sign that any such line exists, but did not prove it.
- I listed my own data folder once with `ls`.

My evidence files, all in D:/wt-data/370-five-1212/r: r-01 to r-25.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-five-things-of-adv-2026-11-27-39-item-3-reviewer-addendum.md

No call was refused.
