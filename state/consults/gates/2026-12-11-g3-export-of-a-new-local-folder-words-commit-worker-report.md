# G3: the words commit 481703f8, five ruled pairs, comment lines alone in the two Rust files, the format check clean

*Filed by the custodian. The report of the worker (Sonnet) on G3's words commit 481703f8, the five pairs of ADV-2026-12-10-37 items 2 and 4 and ADV-2026-12-10-41 item 1; by the facts script its first call was at 2026-12-10T23:10:50.001Z and its last at 2026-12-10T23:11:41.875Z, on claude-sonnet-5-5 alone, its calls Bash 26, Write 4, SubagentHandback 1; the 13 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T23:12:21Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (2181 bytes, sha256 a7e50269b75d7deebad7808bffa87687c5e21703645e6b7019cdd0175a1ecc94). Nothing is changed.*

---

G3 WORDS COMMIT: 481703f8d441b9dc5909e77be68eb427cb8fff75, five pairs applied, comment lines alone in the .rs files, fmt: clean

Steps
1. Checks: HEAD was H, ls-remote printed H, porcelain empty, no CR in the files. pairs.json sha256 was cf254e34...20af5 (matches). df at start: C: 47010 MB free, D: 35985 MB free.
   Pair check (my addition): the New text of items 2 and 4 stands once in adv-37.md; D1 to D3 New and Old stand once in reviewer-build-gate.md. I took no text from these files into a file.
2. w-01-apply.mjs, rc=0, log w-02-apply.log. Each of the five pairs had old 1 / new 0 before and old 0 / new 1 after.
3. w-03-check.mjs, rc=0, log w-04-check.log. Output whole:
   PASS diff names exactly the three files
   PASS byte-equal (ADR)
   PASS one removed one added (ADR)
   PASS byte-equal publish.rs
   PASS comment lines only publish.rs (6)
   PASS byte-equal grant.rs
   PASS comment lines only grant.rs (4)
4. fmt, each in its own shared hold: `cargo fmt --all -- --check --color never` rc=0, log w-05-fmt.log, 0 bytes; the shell manifest check rc=0, log w-06-fmt.log, 0 bytes. Hold output is in m-01-hold.txt and m-02-hold.txt. The release line was appended in each. No exit code from 96 to 99.
5. Staged only the three files; `diff --cached --name-only` listed those three and nothing else. `commit -s -q -F msg.txt` ran with rc=0.
6. Push in its own call: 58c60087..481703f8. Then ls-remote printed 481703f8d441b9dc5909e77be68eb427cb8fff75 and porcelain was empty.
7. df at the end: C: 47010 MB, D: 35985 MB (unchanged).

`git show --stat HEAD`: 3 files changed, 6 insertions, 6 deletions.
- ADR-024-class-3-permission-boundary-and-first-exposure.md: 2 lines (1+/1-)
- frontends/shell/src-tauri/src/publish.rs: 6 lines
- kernel/src/permission/grant.rs: 4 lines

Files read: pairs.json and msg.txt (whole); the three .md inputs only by script counts. The three target files were read by the scripts. The apply script used `replace` with a function, so `$` in a New text is never read as a pattern.
Departures from the brief: none.

REPORT PATH: state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-words-commit-worker-report.md

No call was refused.
