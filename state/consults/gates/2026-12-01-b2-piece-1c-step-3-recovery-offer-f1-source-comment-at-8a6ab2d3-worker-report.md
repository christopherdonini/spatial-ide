# b2-piece-1c-step-3-recovery-offer: the worker's report of F1's source comment in SKP-V0, pushed at 8a6ab2d3 (ADV-2026-12-01-19 item 1; Amendment 65)

*Filed by the custodian from the worker's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The worker (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T15:34:58Z, and its message was received before 2026-12-01T15:36:05Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T15:34:31Z to 2026-12-01T15:35:16Z, 11 on claude-sonnet-5-5; its calls: Bash 12, Read 2, SubagentHandback 1; 6 of its calls name the main checkout only as the shell's starting folder. 3043 bytes, sha256 402d8fc408a65685cd628b705ca757bfbb9f602c056a91ea62d14ed3a7bd121c. Its words are the worker's.*

*The custodian's check, by git after a fetch: origin's branch is at 8a6ab2d355acccc4eec32f17adf024d7b7667918, whose parent is ffef215faf2a6291701f5d2d16055fc099cb9d9c; it changes `protocol/skp/SKP-V0.md` alone, 2 lines in and none out. The comment line occurs once, at line 1562, byte-equal to the ruling's fence line (763 bytes with its LF, sha256 46d479d3f52f6def3562795f45491f50a6cfb160b3e2287b8bb5636fa29bb81e), after the bullet that begins `- **Not cancellable, no progress:**`, with an empty line before it and after it, before the heading of §13.4. The start bullet's line is byte-equal to its line at ffef215f. §2.11's protocol group, by `git diff --numstat 97e2156d...8a6ab2d3`, is 327, against its figure of 335.*

---

F1 COMMIT: 8a6ab2d355acccc4eec32f17adf024d7b7667918 pushed; placement after the list's last bullet; protocol group 327 of 335

Checks before start: HEAD was ffef215faf2a6291701f5d2d16055fc099cb9d9c; porcelain was empty.
f1-line.txt: 763 bytes, sha256 46d479d3f52f6def3562795f45491f50a6cfb160b3e2287b8bb5636fa29bb81e (both matched).

Step 2 (paraphrase, as in D:/wt-data/recov-f1/f-01-placement.txt): an unindented line after a blank line is not a continuation of the preceding list item. An HTML comment line is a block of its own. So a comment between the start bullet and the "At an open" bullet would close the list, and the later bullets would begin a second list. The comment therefore goes after the last bullet ("Not cancellable, no progress:"), with one empty line before it and one after it, before the heading of 13.4.

Step 3:
- Script: D:/wt-data/recov-f1/f-02-insert.mjs, 660 bytes, sha256 3a7a2aab909d3f50cd6cdbc2b3ec7d492ec10470b0223ccb5bfaa1ec27f41c9e. It checked the line's size and sha256 and that the anchor occurs exactly once at a line start. It wrote with latin1 round-tripping, so no other byte changed.
- Numstat: `2	0	protocol/skp/SKP-V0.md`.
- Diff of SKP-V0.md, verbatim: hunk @@ -1559,6 +1559,8 @@. Context is the "A store that cannot be read" bullet and the "Not cancellable, no progress" bullet, then a blank line. The two added lines are an empty line and the comment line, followed by the existing blank line and "### 13.4 Refusal taxonomy". The comment line is byte-equal to f1-line.txt, so I did not copy its 763 bytes into this report.
- Check 1: the line occurs exactly once (`grep -cxF -f` printed 1).
- Check 2: the comment line equals f1-line.txt (the same `grep -xF` match).
- Check 3: the start bullet's line 1555 is byte-equal to its line at ffef215f (`cmp` passed).

Step 4: against 97e2156d, SKP-V0.md has 140 insertions and 14 deletions. commands.rs has 116 and 0. error.rs has 46 and 0. mod.rs has 9 and 2. The sum is 327, within 335.

Step 5: commit 8a6ab2d3, one file, 2 insertions. The message:
```
docs: SKP-V0: the start bullet's case outside ordinary use, as a source comment (ADV-2026-12-01-19 item 1; the narrow read's F1)

The comment sits after the list's last bullet in 13.3, not after the start bullet: an unindented comment line between bullets would end the list and begin a second one.

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Signed-off-by: <name> <email>
```
The commit message file is D:/wt-data/recov-f1/f-03-msg.txt.

Step 6: the push output was `ffef215f..8a6ab2d3  HEAD -> cut/b2-piece-1c-step-3-recovery-offer`, a fast-forward. The URL is masked as <owner>. ls-remote printed `8a6ab2d355acccc4eec32f17adf024d7b7667918	refs/heads/cut/b2-piece-1c-step-3-recovery-offer`.

Departures and stops: none. The placement departs from the ruling's first-named place (after the start bullet), as the ruling and the brief allow. I ran no builds or tests, and I did not touch D:/wt/recov or the main checkout. The model was Sonnet 5.5, with no override and no handoff.
