# The reload piece: the worker's report on the commit of Amendment 18, c166343b: E-1 reloads and reopens a second time

*Filed by the custodian. The report of the worker (Sonnet) on the commit of Amendment 18; by the facts script its first call was at 2026-12-10T19:11:23.684Z and its last at 2026-12-10T19:21:41.239Z, on claude-sonnet-5-5 alone, its calls Bash 26, SubagentHandback 1; the 13 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T19:22:44Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (2198 bytes, sha256 55308c841485ebe37bb49e7c4541be4a10c8167d69e7756d076a6b78675ebf95). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check, by script: the three files of the commit are, byte for byte, those of 5ce0525a with the nine filed pairs applied, and no other file changed. No suite has run at this commit yet.*

---

B E-1 SECOND RELOAD: PUSHED c166343bb69dabb5d0f4f9686a6ebeadb2882539

Preconditions: HEAD, origin's branch (rev-parse and ls-remote) were H; porcelain empty; pairs.json sha256 cb9efcad...467fd matched.

Pairs (all 9 applied, each Old found exactly once, LF files). Step 2 held for each:
- E1-a, E1-b: match stepReloadReopen in project.mjs, which reloads once and reopens via e2eOpenProjectFolder. open_project is the command that notes its name through Pages::settle.
- H-1, H-2, H-3, R-1, R-2: text only. R-1 and R-2 agree with the step.
- C-1, C-2: against commands.rs (open_dataset and open_project call settle, then start the poll only on Settled::Current), Pages::settle in page.rs (inserts the name only when the page is current), run_end (close_one on each name, then stop_poll), and poll_loop in pool_poll.rs (the tick finds no dataset and returns "catalog-miss"). No clause was untrue of the code.
- Undoing each New gave back H's bytes for all three files (the script printed true for each).

Checks:
- node --check project.mjs: exit 0.
- cargo fmt --manifest-path frontends/shell/src-tauri/Cargo.toml -- --check --color never (the command in rust-fmt.yml): exit 0.
- verify-cites: PASS, exit 0 (269 loose references advised, none mine).
- verify-quotes: PASS, exit 0 (173 checked, 0 errors).
- numstat: README.md 1/1, project.mjs 24/14, commands.rs 7/4. That is three files and 51 changed lines (32 added, 19 deleted).

Commit: signed off with -s, trailer as ordered. Push: plain, 5ce0525a..c166343b, in its own call. Porcelain empty after the commit. My files are in D:/wt-data/reload-b18-1210/w (apply.mjs, cites.out, quotes.out, msg.txt).

Files read: pairs.json, project.mjs (the header and stepReloadReopen), README.md (the Project entry), commands.rs (open_dataset and open_project), page.rs (settle, run_end), pool_poll.rs (poll_loop), and .github/workflows/rust-fmt.yml (grep only).

Departures: none. My first background "wait" was an echo that finished at once. I then read the verify output files, and they were not ready on the first look.

REPORT PATH: state/consults/gates/2026-12-10-reload-ends-the-old-pages-opens-e-1-second-reload-worker-report.md

No call was refused.
