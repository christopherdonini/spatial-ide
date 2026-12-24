V0.2 TWIN 1 BUILD, STEPS 8 TO 12: head 3f61158eeb835db821d16206af1f80a1315cf0b2; commits 3; lines added plus removed 757; R4 vitest 0, tsc 0, verify 0; R5 cites 0, quotes 0, test-claims 0, verify-mutation 0; sights 13 of 13 clear (none of §8's thirteen is present); published yes

This report stands beside the first one (the STOPPED at step 7 report). Size is given before "done": 757 added plus removed, 734 added and 23 removed, in 6 files. That is under the stop at 860, under §7's "at most" of 820, and the table's expected 768. I have no pull request opened.

**Step 8, commit 3**
- Commit 3f61158eeb835db821d16206af1f80a1315cf0b2, `docs: ADR-028's note on a tile that loses rows, on release/v0.2`. It holds only docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md. The part is the patch's own, applied by `git apply` after `--check`.
- Script w-19-adr.sh, before the apply: blob eb6d02a93 (wanted eb6d02a93), status empty.
- After the apply and again after the commit: blob 1604d8fa5 (wanted 1604d8fa5). It equals main's blob at 3eb59a7d19ba4d9c9f90fbe789a030ea5c6176c2. The script printed `BLOB EQUALS MAIN'S AT 3eb59a7d1: yes`.
- The first 48481 bytes are unchanged (`cmp`). The appended bytes are 3423: a blank separator line, the note, and a final newline.
- The note itself, between the blank line and the final newline, is 3421 bytes with sha256 47d26c835058a19267d262abaadf9fc9f8a96f0399e0a35f1094cad2d86ed342. That is the wanted size and hash, checked by script on the file before the commit and on `git show HEAD:` after it.
- Numstat for the ADR: 18 added, 0 removed.

**Commits on the branch, base 514f9e11f640ec9a53b3dcfa6528020263ee4bed**
- bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c: `fix: shell: a tile that loses rows reads incomplete, on release/v0.2 (twin-v0-2-a-tile-that-loses-rows-reads-incomplete)`.
- 3ff6f1cca712c5a98266fdf2b7106508ed5987ea: `docs: shell: the recorded mutations of the tests on a tile that loses rows, on release/v0.2`.
- 3f61158eeb835db821d16206af1f80a1315cf0b2: `docs: ADR-028's note on a tile that loses rows, on release/v0.2`.
- Each commit has one parent. `git merge-base HEAD <base>` returns the base. There is no merge.

**Step 9, R4** (one hold, m-06-hold.txt; script w-20-r4.sh; each run has its own log; all exit 0)
- `npx vitest run`, exit 0, log w-21-r4-vitest.log. Test Files 125 passed (125); Tests 1589 passed (1589). No existing test changed, none red.
- `npx tsc --noEmit`, exit 0, log w-22-r4-tsc.log.
- `npm run verify`, exit 0, log w-23-r4-verify.log. Its last lines read `ℹ skipped 0`, `ℹ todo 0`.
- The status after the hold was empty, and the hold's last command was the floor script (`floor_rc=0`).

**Step 10, R5.** Each ran from the worktree's root, in the foreground, with the 600000 ms limit.
- `node scripts/plan/verify-cites.mjs`: exit 0 (w-24-cites.log), `verify:cites PASS — every rooted (in-tree) path:line reference across 3903 file(s) resolves. (267 loose reference(s) advised above.)`. No advisory line names the new test file, the other changed files or the twin's form path, so the header paths did not fail it.
- `node scripts/plan/verify-quotes.mjs --show-cites` with the six changed files as absolute paths: exit 0 (w-25-quotes.log). It scanned 6 files and ended `verify:quotes PASS — 1 checked, 1 verified, 0 baselined, 0 advisory, 0 baseline entry errors, 0 hash-reference errors …`.
- `node scripts/plan/verify-test-claims.mjs`: exit 0 (w-26-testclaims.log), `verify:test-claims PASS — all 998 claimed test(s) across 302 file(s) exist or are planned, superseded or withdrawn …`.
- `node scripts/plan/verify-mutation.mjs --base 514f9e11f640ec9a53b3dcfa6528020263ee4bed --head HEAD`: exit 0 (w-27-mutation.log), `verify:mutation PASS — all 13 new test(s) have a recorded mutation naming them.` This is a check that a mutation is recorded by name, not an observation of one.
- No check failed on a file that is on main and not on this branch. I edited no script.

**Step 11, the head**
- Numstat, added plus removed (`git diff --numstat 514f9e11…...HEAD`), against §7:

| File | Added plus removed | §7 expected / at most |
|---|---|---|
| tileResidentSet.ts | 34 (+25 −9) | 34 / 36 |
| WorkingCanvas.tsx | 18 (+11 −7) | 18 / 20 |
| candidateArmSession.ts | 15 (+8 −7) | 15 / 17 |
| tileResidentSet.test.ts | 51 | 51 / 53 |
| candidateArmSession.lostRows.test.tsx | 621 | 622 / 660 |
| ADR-028 | 18 | 18 / 18 |
| In all, 6 files | 757 | 768 / 820 |

  The two word files of §7 (KNOWN-LIMITATIONS.md and MANUAL-WALKTHROUGH.md) are not in my diff, as the brief says. Every file is in the table.
- `git diff --check`: exit 0, no output.
- No lockfile, workflow, Cargo.toml, Rust or `capabilities/` file is in the diff (name-grep count 0). No protocol file, no `residencyStatus.ts` and no skp file is in the diff either (count 0). So the protocol's literal is as at the base.
- The changed non-comment lines of the three product files are listed in full by script. They are field, method, map-entry and call lines (`lostIds`, `isTilePartial`, `isTileCutShort`, the `clearTile` predicate, the latch's function, and `standingWithinBudgetComplete = true;`). None contains a string literal, so no changed string the app shows and no code that builds a shown line.
- The product comparison of step 4 still holds: SAME in all three files, and one changed code line in candidateArmSession.ts.

**§8's thirteen sights.** Each is a block-on-sight condition, so "no" means it is not present.
1. Another change of main than the piece's: no. The six files are the piece's, with the product lines equal. Nothing of `tileIngest.ts`, the manager, the second plan, the mint window, the issue epochs, or the five later commits.
2. A merge of main, or another base: no. The base is 514f9e11 and every commit has one parent.
3. A change of the protocol's literal: no. No protocol file is in the diff.
4. A changed word of the human's, or a changed string the app shows, or code that builds one: no. See the changed code lines above.
5. A dependency, lockfile, workflow or installed version changed: no. The status after R0, R4 and the push is empty, and the diff holds no such file.
6. A product line unlike the piece's, or a second code line in candidateArmSession.ts: no. SAME, and added=1 removed=1 for that one line.
7. Items 3 to 8 and 10 of the piece's §8:
   - 3, a lost row feeds the latch: no. The latch reads `isTileCutShort` only; M3 shows S3, S5, S6, S7 and S9 red when it does not.
   - 4, `clearTile` can keep the named tile: no. The predicate is `k !== tileKey && inView.has(k)`; M5 shows S4 red when it does not.
   - 5, an id leaves `lostIds` by anything but the tile's own delivery, a let-go, or a whole clear; a tile reads complete while a lost id is off the map: no. M7 and M4 show it.
   - 6, an existing test changed or removed, or a skip, todo or fails added: no. The existing test file has 51 added and 0 removed, and the count of skip, todo, fails or only in added lines is 0.
   - 7, a new method or parameter without a product caller, or a changed `clearTile` signature: no. `isTileCutShort` is called by the latch, `lostIds` is read by `isTilePartial`, and the signature is unchanged.
   - 8, the new test file calls `ingestTileBatch` or `TileResidentSet` itself: no. Count of such code lines is 0.
   - 10, a claim beyond §1, a performance claim, or `verify-mutation` called an observation: no word of mine does so.
8. A test's name or assertion unlike main's, or a line of the new test file that differs and is not in §4.2's list: no. Script `w-28-sights.sh` diffed the new file with the piece's. The differing lines are the header, the holder, the getter, `cap.value = 19;` in `mount()`, the four `cap.value = 24;` (runC1, S7, S9, S8), and the OBSERVED lines. tileResidentSet.test.ts differs from the piece's only by its three OBSERVED lines.
9. An OBSERVED line copied from main, or naming a commit where it was not observed: no. All 13 name bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c, where the mutations ran, and none names f9c9b747.
10. A probe file in the diff: no. The diff names six files, none a probe. The probe files were removed after R6, and the status was empty.
11. Limitation or walkthrough words, or the ADR note, that the advisor has not ruled: no. The ADR note is the one ADV-2026-12-24-27 item 2 rules, byte for byte. No KNOWN-LIMITATIONS or MANUAL-WALKTHROUGH file is touched.
12. A changed tag message or release notes: no.
13. "The false sentence is gone" or the like: no. The count in the added lines is 0.

**Step 12, publish.** `git push -q -u origin cut/v0-2-a-tile-that-loses-rows-reads-incomplete` ran alone in its own call. Its output was GitHub's "Create a pull request" lines and nothing else. In the next call, `git ls-remote origin refs/heads/cut/v0-2-a-tile-that-loses-rows-reads-incomplete` returned `3f61158eeb835db821d16206af1f80a1315cf0b2`, equal to the local HEAD. `git status -sb` shows the branch tracking origin with nothing ahead, and `git status --porcelain` is empty. I opened no pull request.

**The two clause tables.** They are unchanged since the first report, and the code at the head is the code they were read from. The ruling takes them to both build gates as they stand. Item 98's second sentence is not true as written for a tile still loading (the `tileState.has` skip in `onCameraChange`) and for a view needing more tiles than the map can ask for at once (the `capacity` cut with `coveringTruncated`).

**Holds and floor checks**
- The hold of this part is m-06-hold.txt (R4): `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF …`, the floor script's two lines, then `MACHINE_RELEASED project=SpatialIDE …`. No exit code 95 to 99 occurred.
- The R5 checks and step 11 are scripts and git reads that start nothing heavy, so I ran them outside a hold, as the brief's foreground rule asks.
- Floor checks, all `/c above floor` and `/d above floor`: before step 8; inside the R4 hold first (the hold line) and last (`floor_rc=0`); and after the push.
- The log bound held: the largest log of mine is about 1 MB.

**Departures and points open**
- My part-1 apply used `git apply`, not `git am`, so the commit message is mine. The file's blob is main's.
- R5's verify-quotes was given the six changed files, including the two test files. It scanned 6 files and checked 1 quotation.
- The earlier points (the leadC hash reading, C4's second over-budget line, the OBSERVED lines made new in tileResidentSet.test.ts) are ruled by ADV-2026-12-24-30 as you told me, and I took no new decision on them.

**Refusals:** none.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-build-worker-second-report.md

---

The custodian's note, not the worker's words: filed whole as it arrived, (10758 bytes, sha256 5e2dd3eb3ef30055a4e64c0d0cb6f8ffe502d128692d226efd6aeff6f2edfa7f). The custodian read the published head, the size and the hash of the note of ADR-028 with git; all are as the worker says.
