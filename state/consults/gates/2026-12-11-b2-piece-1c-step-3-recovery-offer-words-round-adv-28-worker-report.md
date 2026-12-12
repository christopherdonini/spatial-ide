# PR 370 (b2-piece-1c-step-3-recovery-offer): the words round under ADV-2026-12-11-28, the worker's report, pushed at b4d17497

*Filed by the custodian. The report of the worker (Sonnet), PR 370's words round under ADV-2026-12-11-28 item 2, nine pairs from both gates on Amendment 85's round; by the facts script its first call was at 2026-12-11T19:57:35.995Z and its last at 2026-12-11T19:58:09.697Z, on claude-sonnet-5-5 alone, its calls Bash 12, SubagentHandback 1; the 6 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T19:58:37Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (1857 bytes, sha256 ff1204f21ee606e16ad680bfcafc43ddbddfcc12093371009382cdf9257277b8). Nothing is changed.*

*What the custodian checked, by script, under ADV-2026-12-11-28 item 3: the nine pairs were taken by script from the two filed gate reports and the ruling's fence into a pairs file (2609 bytes, sha256 aa98d13d4ad7387ce60cc02ef7abb4883f8df50406c7189421e3cdd923067a64), each Old counted once and each New not at all at 0f55de41, and applied in order in memory to give each file's expected sha256. At b4d17497, whose parent is 0f55de41, the diff names exactly 4 files, each equal to its expected sha256, so nothing but the nine replacements changed; the three source files' 14 changed lines are all comment lines. The push run of Product CI for the shell at b4d17497 passed, both its jobs green. No suite ran on the machine; there is no re-gate (item 3).*

---

WORDS ROUND PUSHED b4d174974c1c4641a182c85e053d4ae7c4538046; parent 0f55de41; pairs 9 of 9; files 4

Pairs (id: old count before->after, new count before->after):
- reviewer D1: old 1->0, new 0->1
- reviewer D2: old 1->0, new 0->1
- architect D1: old 1->0, new 0->1
- architect D2: old 1->0, new 0->1
- architect D3 (b): old 1->0, new 0->1
- architect D4: old 1->0, new 0->1
- architect D5: old 1->0, new 0->1
- architect D6: old 1->0, new 0->1
- ADV-2026-12-11-28 item 1: old 1->0, new 0->1

Diff stat: MANUAL-WALKTHROUGH.md 4 lines, App.recover.test.tsx 4, App.tsx 8, FilterPanel.tsx 2; 4 files, 9 insertions, 9 deletions. The diff is saved as w-02-diff.txt in D:/wt-data/recov-w28-1211/w.

Checks before the work: pairs.json was 2609 bytes with the given sha256. HEAD and ls-remote both printed H, and the porcelain was empty.

End state: HEAD is b4d174974c1c4641a182c85e053d4ae7c4538046 and its parent is 0f55de4110c79216ce77dabcf8a1bd800d8e61b4. ls-remote of the branch prints b4d17497. The porcelain is empty. The push was a normal fast-forward, 0f55de41 to b4d17497.

Files read: D:/wt-data/recov-w28-1211/ref/pairs.json, plus the four target files, which the apply script read. I did not read the worker definition.
Paths needed and not given: none.

Departures from the brief:
- I printed the key structure of pairs.json before writing the script. That was a read of a given file.
- `git commit -s` appended a Signed-off-by trailer to the commit, as the brief's -s asks. I did not type it, and the message file has none.
- The apply script was run once and stopped on no failed count.
- No suites, build, npm or cargo ran.
- I wrote no report file, because my instructions say the final message is the report.

REPORT PATH: state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-words-round-adv-28-worker-report.md

No call was refused.
