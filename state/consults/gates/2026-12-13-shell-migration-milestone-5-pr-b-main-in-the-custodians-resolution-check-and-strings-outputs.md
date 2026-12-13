# PR B of milestone 5 (shell-migration-milestone-5), its main-in at e2777980: the custodian's resolution output, check and strings search

*Filed by the custodian. Three outputs of the custodian's own scripts, each byte for byte in its block (ADV-2026-12-13-10 item 6, step 2): the resolution of the two conflicted files under ADV-2026-12-13-10 item 1, rebuilt from git's merge tree by a script that writes nothing and compares each rebuilt file, and the dated line's spec of item 4, with the file the worker was given, by sha256 (1226 bytes, sha256 97f480eec2a83ecb3baf613ff89cd0420fc9511b88b66ca0e7449a389ed54be4, written at 2026-12-13T07:46:43Z by the file system); the check at 4e10e64d under ADV-2026-12-13-10 items 1, 3, 4 and 7 and ADV-2026-12-13-11 item 3 (2579 bytes, sha256 f83bfd95b2974e8226d455c4f3bbcbaabdefa82e5e560649fe0f303507a899d2, written at 2026-12-13T07:47:35Z by the file system); and the search of the strings table of ADV-2026-12-06-40 item 4 over the diff from main e2777980 to 4e10e64d (ADV-2026-12-13-06 item 3; 233 bytes, sha256 10eaab7f700b7db496d3bb42b7251e2736e64a15d95b3f6fd5221a040971928a, written at 2026-12-13T07:46:44Z by the file system). The check's script ran three times: the first two runs stopped at clauses of the script itself (item 85 stands on main before item 79; the dated line's file and the words test are paths outside the branch's own, by the two rulings), corrected before the third run, whose output this is. The strings search adds to the scale's the whole strings under 12 characters, searched as quoted literals. The narrow read states the strings statement. Nothing is changed.*

## The resolution output

```text
S c903e6b359c9877d22825530daf95a15ab8babc3
M e2777980f891396db66049c4247e490e934810c0
T 7001dbb4ad491d06e257fed2039c8442a4167636 (git merge-tree; conflicts in KNOWN-LIMITATIONS.md and frontends/shell/e2e/README.md alone)
KL: the branch side 81, 82, 83; main side 80, 86, 87; after 79: 80, 81, 82, 83, 86, 87, each block byte for byte
README: main side whole (4 entries), then the branch side, the Jobs entry alone
README heads after the conflict start: ## Declare-session spec (identity-declaration-route-for-sess | ## Row-position spec (text-id-opens-for-the-session-by-row-p | ## Recorded-declaration spec (text-id-reopen-with-a-recorded | ## Recovery offer spec (b2-piece-1c-step-3-recovery-offer) | ## Jobs spec (shell-migration-milestone-5, PR B)
DATED: frontends/shell/src/App.lateResult.test.tsx, two lines before "  // Each reverted after observing." after the line of 2026-09-23
KNOWN-LIMITATIONS.resolved.md 316151 6928b597e5c395816fea809b4c364fa93e70e77948602854653acb8dc679aebd = the ref file
e2e-README.resolved.md 132574 a11a4760f0bc8bcd610fa89a02541fea4efc4735b9fcff91af0b9237725bd802 = the ref file
dated-line.json 875 5ba23c675e513ebe5e98f58896e82d2162cb2862e32d58a9feb3a46990aed4eb = the ref file
RESOLVE-OK
```

## The check at 4e10e64d

```text
ok X given
ok origin branch at X
ok X on W on D on H
ok H parents S, M
ok merge base of S and M 260d81f1
ok H KNOWN-LIMITATIONS.md = the proposal 6928b597
ok H frontends/shell/e2e/README.md = the proposal a11a4760
ok H differs from T in the two resolved files alone (every other path is git's merge)
ok D numstat 2 0 on frontends/shell/src/App.lateResult.test.tsx alone
ok D frontends/shell/src/App.lateResult.test.tsx = H with the spec's two lines inserted, sha256 74905ec4
ok W numstat 1 0 on frontends/shell/src/layout/StudioLayout.words.test.tsx alone
ok W inserts the one line "  \"activity.jobs\": null," after "  \"activity.table\": null,", nothing else
ok X numstat 3 3 on frontends/shell/src/App.jobs.test.tsx alone
ok X frontends/shell/src/App.jobs.test.tsx: lines 308, 322, 325, each Old to New as ruled, nothing else
ok X frontends/shell/src/layout/StudioLayout.test.tsx lists the slots and names "activity.jobs" once
ok X frontends/shell/src/layout/StudioLayout.words.test.tsx lists the slots and names "activity.jobs" once
ok files listing the slots at X: frontends/shell/src/layout/StudioLayout.test.tsx, frontends/shell/src/layout/StudioLayout.words.test.tsx
ok X KNOWN-LIMITATIONS.md: items from 79 are 79, 80, 81, 82, 83, 86, 87; 84 absent; 85 stands once, where main has it (before 79), its head line as on main
ok X frontends/shell/e2e/README.md: the Jobs entry once, the last entry
X differs from M in 21 paths: KNOWN-LIMITATIONS.md, frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/e2e/README.md, frontends/shell/e2e/jobs.mjs, frontends/shell/package.json, frontends/shell/src/App.conditions.test.tsx, frontends/shell/src/App.jobs.test.tsx, frontends/shell/src/App.lateResult.test.tsx, frontends/shell/src/App.table.test.tsx, frontends/shell/src/App.tsx, frontends/shell/src/conditions/conditions.test.ts, frontends/shell/src/conditions/conditions.ts, frontends/shell/src/console/surfaceRegistry.ts, frontends/shell/src/jobs/JobsTab.test.tsx, frontends/shell/src/jobs/JobsTab.tsx, frontends/shell/src/jobs/jobs.test.ts, frontends/shell/src/jobs/jobs.ts, frontends/shell/src/layout/StudioLayout.test.tsx, frontends/shell/src/layout/StudioLayout.words.test.tsx, frontends/shell/src/layout/contributions.ts, frontends/shell/src/styles.css
ok every path X changes against M is a path the branch changed at S, or frontends/shell/src/layout/StudioLayout.words.test.tsx (item 3) or frontends/shell/src/App.lateResult.test.tsx (item 4)
ok package.json: one line added against M, the script "e2e:jobs"; no dependency line; no lockfile among the paths
CHECK-OK
```

## The strings search at 4e10e64d

```text
rows 69, fragments 261, short strings 6; the diff from main e2777980 to 4e10e64d: 80 lines removed, 1066 added
LINES HOLDING A TABLE STRING:
frontends/shell/src/App.conditions.test.tsx + row AD-12 fragment "The saved view was not a"
```
