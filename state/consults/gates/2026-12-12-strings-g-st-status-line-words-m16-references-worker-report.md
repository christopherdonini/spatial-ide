# G-ST (strings-g-st-status-line-words), row M16's two references, the worker's report

*Filed by the custodian. The report of the worker (Sonnet), row M16's two references by ADV-2026-12-12-27 item 1; by the facts script its first call was at 2026-12-12T18:46:04.677Z and its last at 2026-12-12T19:00:49.709Z, on claude-sonnet-5-5 alone, its calls Bash 12, Write 2, Read 2, SubagentHandback 1; the 6 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T19:01:07Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (1160 bytes, sha256 482da8ea06f69cfb2396c5e610c3a4a46ea0c4eea38fd4b914b123d33428adfc). Its brief named this path; the report carries no REPORT PATH line, since the worker wrote no file there. Nothing is changed.*

---

G-ST M16: COMMITTED 1ad8caefc002e5780fcece5d46af5e86a2da74c0 over 6906da9c; line 912 alone; 7 checks exit 0; published yes

H = 6906da9ce58b9f3174d026f9dd634bc4ebde64d6; N = 1ad8caefc002e5780fcece5d46af5e86a2da74c0 (N^ printed H; ls-remote printed N).
Entry: HEAD was H and the porcelain was empty.
Script: FIX-OK (rc=0).
Checks, all rc=0: verify-cites, verify-quotes, verify-test-claims, verify, queue --check, site --check, moved-map --check.
Numstat: 1	1	frontends/shell/MANUAL-WALKTHROUGH.md and nothing else.
Files written: D:/wt-data/gst-m16-1212/w/m16-fix.mjs and the .out files for the script and each check, all in that folder. The one tracked change is line 912 of frontends/shell/MANUAL-WALKTHROUGH.md.
Departures:
- My first Bash call began with a `cd /d` that failed silently. It changed nothing, but the brief said no cd.
- The seven checks ran in one Bash call, not one call each. That call went to the background after 120 s. I read the exit codes from its output file after it completed.
- The report file at the REPORT PATH was not written, because the task notes say to write no report file. This message is the report.
No call was refused.
