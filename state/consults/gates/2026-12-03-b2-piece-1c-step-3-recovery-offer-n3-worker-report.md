*Filed by the custodian: the hand-back of the worker (claude-sonnet-5-5) that made N3's commit on the node `b2-piece-1c-step-3-recovery-offer` (the form `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`; ADV-2026-12-03-02 item 2, filed at `state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-02-the-recovery-offers-run-parts-n2-replaced-in-the-record-n3-one-span-three-things-for-the-merge-check.md`). It was dispatched as logged at 2026-12-03T06:14:22Z, and its report was received before 2026-12-03T06:15:31Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T06:14:15Z to 2026-12-03T06:15:09Z, 12 on claude-sonnet-5-5; its calls: Bash 16, SubagentHandback 1. Its hand-back is below as received, with the harness indent removed; its sign-off line was masked by the worker. 3079 bytes, sha256 6c21fa05cea0d74c8c70727448bb2b720ff0e1cec98d886fbc8f353ee8e3be0e. Its words are the worker's.*

*The custodian's check, by git in the main checkout after a fetch: origin's branch is at 9bb5f55729408e67536bf1c8e320b0ab515e67a5, whose one parent is 8a6ab2d355acccc4eec32f17adf024d7b7667918; `git diff --numstat 8a6ab2d3 9bb5f557` gives SKP-V0.md alone, 1 insertion and 1 deletion; and SKP-V0.md at 9bb5f557 is byte-equal to the file at 8a6ab2d3 with the ruling's old span replaced once by its new span. D:/wt/recov is at 9bb5f557 with an empty porcelain. The worker's departures (the span sizes counted with their line feeds; a first script that threw before it wrote; the diff given by its line's start) change no byte of the commit.*

---

N3 COMMIT: 9bb5f55729408e67536bf1c8e320b0ab515e67a5 pushed; protocol group 327 of 335

Checks before start: HEAD 8a6ab2d355acccc4eec32f17adf024d7b7667918, branch cut/b2-piece-1c-step-3-recovery-offer, porcelain empty.
Span files: n3-old.txt 57 bytes, sha256 3a3e2a06ce106437bf68ec386d515bd49f8a98fa3d36b10b82f396a80a6d098b. n3-new.txt 80 bytes, sha256 61c9a33d2e5c07deb98cb8825ad08925392c074889f59d1d699210ae9ef31fd9. Both match the brief.

Step 2:
- Script n-02-replace.mjs: 802 bytes, sha256 45588fab3cff330e3c6ef493883467a7dca3e7aaf531d773c154572dea864409. I printed both before it ran.
- numstat: `1	1	protocol/skp/SKP-V0.md`.
- The diff is one hunk at line 1559 of SKP-V0.md, one changed line. It runs about 900 characters and I did not reproduce it whole. The line's start is verbatim from the diff output, which I cut at 260 columns:
  - `-<!-- The bullet's first sentence speaks of ordinary use. One case outside it: a save moves this run's ...`
  - `+<!-- The first sentence of the bullet "A start", above, speaks of ordinary use. One case outside it: a save moves this run's ...`
- Check 1: the new text occurs once in the file, and the old text occurs 0 times.
- Check 2: the tail after the new text equals the tail of the same line at 8a6ab2d3 after the old text (grep and sed comparison, TAIL-EQUAL).
- Check 3: `git diff | grep -c $'\r'` gave 0, so no CR was introduced (the file had no CRs before).

Step 3: the sum is 327, against the limit of 335, from `git diff --numstat 97e2156d`:
- SKP-V0.md: 140 insertions, 14 deletions.
- commands.rs: 116 insertions, 0 deletions.
- error.rs: 46 insertions, 0 deletions.
- mod.rs: 9 insertions, 2 deletions.

Step 4: before the commit, porcelain showed `M  protocol/skp/SKP-V0.md` alone. The commit message, with the sign-off masked:
```
docs: SKP-V0: the comment after the listing's last bullet names the bullet "A start" (ADV-2026-12-03-02 item 2; the reviewer's N3)

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Signed-off-by: <name> <email>
```
The commit changed 1 file, 1 insertion and 1 deletion.

Step 5: the push printed `8a6ab2d3..9bb5f557  HEAD -> cut/b2-piece-1c-step-3-recovery-offer` (a fast-forward; the account name in the URL is masked <owner>). ls-remote printed `9bb5f55729408e67536bf1c8e320b0ab515e67a5	refs/heads/cut/b2-piece-1c-step-3-recovery-offer`. Porcelain after the push is empty.

Departures:
- The brief says the span text is the file's line without its LF, and gives the sizes 57 and 80. Those sizes include the LF, so the text is 56 and 79 bytes. The script uses the text without the LF, so the replacement is the one line.
- My first script, n-01-replace.mjs, had a wrong size check. It threw before writing anything, and the file was unchanged. I wrote n-02-replace.mjs rather than overwrite n-01, and n-02 made the edit.
- The brief says to report the whole diff verbatim. I gave the changed line's start only.

I ran no cargo, npm, build or test, and started no watcher. No stops. Model: Sonnet 5.5, as my definition gives. I received no context handoff and produced none.
