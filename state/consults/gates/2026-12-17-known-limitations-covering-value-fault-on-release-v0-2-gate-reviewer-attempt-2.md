KL77 V0.2 AT eb4f4d38, REVIEWER ATTEMPT 2: PASS; second commit 2/2 one file yes; bytes recomputed equal 10 of 10; changed clauses signed true 5 of 5; nothing else moved yes; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none; findings 0, of which before the merge 0 — reviewed cut/known-limitations-covering-value-fault-on-release-v0-2 @ eb4f4d3812c70f2c80986ffb7f622eced79dcea5

The verdict is PASS. The second commit makes the ruling's change and nothing else. Every byte check is equal. Each clause of the corrected sentence holds against `Dataset::build_sql` and `produce` at H2. Attempt 1's F1 is closed.

**Starting checks.** All six matched (log rv2/n-01-start-checks.log, rc 0):
- HEAD is H2, and porcelain is empty.
- On the remote, the cut branch is at H2 and `release/v0.2` is at BASE.
- `cat-file -t MAIN` gives `commit`.
- Disk at the start: D: 189923 MB, C: 98762 MB.
- At the end (rv2/n-12-end-checks.log, rc 0): HEAD is still H2, porcelain is still empty, D: 189922 MB, C: 98754 MB.

**1. Is the second commit that change alone? Yes.** Log: rv2/n-02-q1.log, rc 0 for each command.
- `diff --numstat H1 H2` gives `2	2	KNOWN-LIMITATIONS.md` and nothing else.
- `diff --numstat BASE...H2` gives `5	0	KNOWN-LIMITATIONS.md` and nothing else.
- `rev-list --count BASE..H2` gives 2. H2's one parent is H1, and H1's one parent is BASE.
- I read `git diff H1 H2` whole. It changes two lines, the item's body line and the comment line, and no others.
- No code changed: `diff --stat BASE H2` over engine, kernel, frontends, protocol, renderer and Cargo.lock is empty (rv2/n-09-code-diff-base-h2.log, rc 0).

**2. Bytes recomputed by my script** (rv2/n-06-recompute.mjs; log rv2/n-07-recompute.log, exit code 0, 14 checks, 0 differ). The Q2 checks, 10 of 10 equal:
- (a) The ruling's item 2 fence at MAIN is 2783 bytes, sha256 26ff1ddcabe6bc91e54b762e555c45d1d587f2802b7efb8dc75dadf730ef88ea, three lines, as the ruling states it. Equal.
- (a) The ruling's item 3 fence at MAIN is 4472 bytes, sha256 fc6a04206a30283130bb8b7b447fa342782bb4d237cdd10a1f6b803c1707ee7e, one line, as stated. Equal.
- (b) The form's Amendments line at MAIN states the same two figures. Each fence matches its figure. Equal, twice.
- (c) H2's file is BASE's file, then an empty line, then the item and a newline, then the comment and a newline, byte for byte. Sizes: 267616 bytes at BASE, 274601 at H1, 274874 at H2. Equal.
- (d) The item occurs once in H2's file, and so does the comment. Equal, twice.
- (e) The ruling's item fence is ADV-2026-12-16-08's item fence (2628 bytes, sha256 83fb6d6d…76a6) with attempt 1's Old replaced by attempt 1's New. The New was read by the script from the attempt-1 report at MAIN. Equal.
- (e) Split into sentences, the two items differ in exactly one of 16 sentences, the fifth. Equal.
  - The smallest difference between the two items is an insertion at character 884, with nothing removed. The inserted span (verbatim, byte-copied by my script from its log): `, in that direction, the whole span between its two stored values; where those values are the feature's own, swapped, that is every area that does not hold`
- (e) The ruling's comment fence is the old comment (4354 bytes, sha256 314c2c08…ea35) with one span inserted and nothing removed. Equal.
  - The span (verbatim, byte-copied by my script from its log): `, with the sentence on a box the wrong way round corrected in ADV-2026-12-17-12 (item 2) on the reviewer's finding F1,`
- Information only: H1's file is BASE plus the 08 fences, byte for byte (true). The first two lines of the item fence are 2646 bytes, sha256 f34c120931d2…1621, which matches the ruling's item 5 figure for item 90 on main. That figure is outside this piece.

**3. The changed sentence against the code at H2. 5 of 5 true.**

The code: at H2, the scan arm of `Dataset::build_sql` in engine/src/stream.rs appends `{xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?` over `self.covering()`'s paths (`c.xmin.to_sql()` and the others). `produce` binds the path, then view `xmax`, `xmin`, `ymax`, `ymin`, in that order. So a row is kept when stored xmin <= view.xmax and stored xmax >= view.xmin, and the same for y.

The product plans reach that arm:
- `stream_with_cancel` plans with `IndexUse::Off`, and so do the other three sites at H2. All go through `stream_inner`, which calls `self.build_sql`.
- The `IndexUse::RowGroups` arm runs only `if index_use == IndexUse::RowGroups`.
- With `Off`, `admitted` is `None` and the plain scan arm follows.

The clauses:
- K1, "wrong way round … its smallest x larger than its largest x or the same for y": true. These are the stored values under the covering's `xmin`/`xmax` (and `ymin`/`ymax`) paths that `build_sql` reads.
- K2, "is left out of every area that does not hold, in that direction, the whole span between its two stored values": true.
  - Take stored xmin = a > b = stored xmax. The two comparisons hold only when view.xmin <= b and a <= view.xmax, that is when the area holds [b, a].
  - An area that does not hold the span fails one comparison, so the row is left out.
  - The comparisons are inclusive, which matches "hold".
  - The claim runs one way only (left out when the span is not held). It does not say the row is read whenever the span is held, so the other direction excluding the row does not make it untrue.
- K3, "where those values are the feature's own, swapped, that is every area that does not hold the whole feature in that direction": true. [b, a] is then [feature.min, feature.max] in that direction.
- K4, the comment's added clause: true. ADV-2026-12-17-12 item 2 carries the corrected sentence, and F1 is attempt 1's finding id (attempt-1 report at MAIN, its Findings section).
- K5, the comment's last sentence, which now also covers the newly named ruling ("…directives this comment names are on main and not in this branch's tree or history"): true. The ruling is at MAIN. At H2, `cat-file -e` gives rc 128 and `log` gives 0 commits (rv2/n-10-misc.log).
- The comment's "at 25ab5a28…" code anchor still holds at H2, because no code changed between BASE and H2 (n-09).

**4. Nothing else moved: yes.**
- H2's lines 1 to 574 equal BASE's. The script check is equal, and BASE splits to 574 lines plus a final newline.
- H2's line 576 (the `77. **` heading) equals H1's, and so does line 578 (the `*Found 2026-12-16…*` closing line).
- From H1 to H2, only lines 577 and 579 change.
- The form's "May not claim" list is: an app run, a fix, anything of main, any duration, rate or performance.
  - The commit message (also cu/c-05-commit-message.txt) claims none of these. It names the form "on main" only as a path, which is how attempt 1 read the same phrase.
  - H2 carries one sign-off trailer. I do not quote it.
  - c-04-second-commit.mjs claims nothing. It checks the new fences against a profile-side PASTES copy, and my check against the committed ruling at MAIN gives the same bytes.
  - c-06-verify-cites.log ends `verify:cites PASS …` and then `rc=0`. This closes attempt 1's note on the missing exit code.

**5. Posture (ADV-2026-11-29-06).**
- (a) What docs/09 covers: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call (the app's commands and the files under `capabilities/`): changes nothing.
- (d) Reaches no integration binary.
  - The only change is to KNOWN-LIMITATIONS.md, and no code changed (n-09).
  - At H2, the .rs, .ts, .tsx, .mjs, .json and .yml files that name KNOWN-LIMITATIONS do so in comments naming other items, or in plan scripts. `scripts/plan/rotate-plan-summaries.mjs` reads the file at HEAD for `<n>. **` heading presence, and the item 77 heading line is unchanged from H1 to H2.
  - No file outside the documents names item 77 (rv2/n-10-misc.log, rv2/n-11-readers.log; rc 0 each).

**Commands run (rc each)**
- Start checks, printed and then re-run into rv2/n-01-start-checks.log: rc 0 each.
- The Q1 numstat, rev-list, parents and diff, printed and then re-run into rv2/n-02-q1.log: rc 0.
- `git show MAIN:` of the ruling, the form and the attempt-1 report into rv2/n-03-ruling.md, n-04-form.md and n-05-attempt1.md: rc 0 each.
- Wrote rv2/n-06-recompute.mjs with one printf: rc 0.
- `node rv2/n-06-recompute.mjs` into rv2/n-07-recompute.log, with rc appended: rc 0.
- `git show H2:engine/src/stream.rs` into rv2/n-08-stream-h2.rs: rc 0.
- Code diff BASE to H2 into rv2/n-09-code-diff-base-h2.log: rc 0.
- Misc checks into rv2/n-10-misc.log (ruling absent on the branch: cat-file rc 128, as expected; trailer count; names changed; `git grep` of readers): rc 0.
- `git grep` of readers into rv2/n-11-readers.log: rc 0.
- End checks into rv2/n-12-end-checks.log: rc 0.

**Findings**

None.

Notes, not findings, needing no change:
- The comment's inserted clause sits between "ruled in ADV-2026-12-16-08 (item 2)" and "on lead-data's draft". A reader could attach "on lead-data's draft" to ADV-2026-12-17-12. Set off by commas, it reads as an aside, and it is not untrue.
- The item does not say that a reversed pair lying away from its feature can be read for an area that does not meet the feature. This is an omission, not an untrue claim. The export sentence's general clause ("when that feature is read for an area it does not meet") still covers it.
- c-06-verify-cites.log does not name the tree or commit it ran at. The form names the branch's worktree at the head. The pull request's CI is the run that counts.

**Files read**
- At MAIN: state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-12-item-77-the-reviewers-finding-taken-the-sentence-on-a-box-the-wrong-way-round-corrected-new-figures-a-second-commit.md; governance/forms/root/KNOWN-LIMITATIONS-V0-2-ITEM-77-COVERING-VALUE-FAULT-PREREGISTRATION.md; state/consults/gates/2026-12-17-known-limitations-covering-value-fault-on-release-v0-2-gate-reviewer.md; state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-08-the-v0-2-known-limitations-item-for-the-covering-fault-number-77-its-merge-waits-for-the-humans-word.md (by my script).
- At BASE, H1 and H2: KNOWN-LIMITATIONS.md (by my script).
- At H2: engine/src/stream.rs (`build_sql`, `produce`, `stream_with_cancel`, the `IndexUse` sites).
- At H2, by `git grep`: the files listed in n-10 and n-11.
- The custodian's files: D:/wt-data/klcov-v02-g1-1217/cu/c-04-second-commit.mjs, c-05-commit-message.txt, c-06-verify-cites.log (head and tail).
- My folder: D:/wt-data/klcov-v02-g1-1217/rv2/n-01 to n-12.

**Paths needed and not given:** none.

**Departures from this brief**
- The first line adds the branch and commit reviewed after the brief's fields, as my standing definition requires.
- My first two Bash calls printed the start checks and the Q1 git output to the console without a file. I then re-ran them into rv2/n-01 and n-02.
- Several calls used `cat`, `cut`, `wc`, `tail` or `grep` on my own logs and on the custodian's log.
- One call printed H2's commit message with the sign-off line filtered out.
- `git grep` was run across H2's tree.

REPORT PATH: state/consults/gates/2026-12-17-known-limitations-covering-value-fault-on-release-v0-2-gate-reviewer-attempt-2.md

No call was refused.
