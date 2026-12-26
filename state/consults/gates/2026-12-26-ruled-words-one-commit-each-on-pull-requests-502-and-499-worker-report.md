RULED WORDS: 502 at eb4491574, 499 at dc967c024; every text by hash yes; code lines changed 0; checks green no (verify-quotes on the walkthrough exits 1, old entries, no longer asked of that file by the custodian; every other check yes); both published yes; floors held yes

THE STOP AND THE RESUME (part A)
- What stopped it: at eb4491574, `verify-quotes` on frontends/shell/MANUAL-WALKTHROUGH.md exited 1 with 20 quotes not found. I stopped before the publish and handed back.
- Whose fault: the custodian's message says it was the brief's, not the tree's. It reports (its comparison by script, not mine) that the same check exits 1 on main at 3f1dd0d95 too, with the same 20 entries apart from line numbers, that the records gate does not hold them against this file, and that this commit adds none. The check is therefore no longer asked of this file. Its FAIL stays below.
- Run after, on the custodian's word: the two open checks and the publish. No build, test, amend or new commit.

PART A, PULL REQUEST 502 (done and published)
- Head eb44915749b2d7c9f14926caf817317290e18b7b in D:/wt/mc-build-1226. ls-remote of cut/a-move-after-a-cancel-during-the-first-load-is-filled shows the same. Status empty.
- Inputs, each equal to expected.json by bytes and sha256:
  - 01-adr-append.txt, 3884, 7716cefe377d42c615c29620fc95875883f6cdce82b32e7bf4a62fa6a00a2639
  - 02 old, 523, 2a0fb3db0a03074fc953a7fa093da11e4ca9d269dfb0a8599e541b422d4e80a7
  - 02 new, 547, ff0b7ac3cbea237a55326215b5e79b9690408f92d1eb0ab4118e630e7e085732
  - 03 old, 750, 693ecd701fec06b8e052755d95f645e7fd1af43418d18c3bd4f13ae39517865e
  - 03 new, 752, 62030c24f32dbb760e2a41bc0617c1533206148d007bbdfdfc909075c97703e4
  - ADR after the checkout, 68586, b9df6cc6514393f003407890eef17316508441f9d624e429835fd4629ae5581f
- Each Old stood once.
- Outputs, each equal to `after`:
  - ADR-028, 72470, bdb336c3d1e5ce63f383d2ef506367973233ae87e72d3b986801534416ca59fa
  - candidateArmSession.ts, 161850, 637a9d1039660bb311d08824e3f59845324f8b541491f0112485321efdeaa3d5
  - MANUAL-WALKTHROUGH.md, 445557, 8535a3a5e24aa0ac02f6fe9450231bdc5d0876d980d5e3a503f17f7513db2d3b
- The script's printed answers, all yes:
  - The changed files are the three.
  - In the session file only comment lines changed (12 +/- lines, 0 not comment).
  - ADR-028 begins with the whole file of 1c47e79ad, byte for byte; origin/main was at 1c47e79ad at that time.
  - Its last heading is the one at 59ad4c8ef.
  - The walkthrough lost one line and gained one.
- Count against the parent (added, removed): ADR-028 1 and 1; walkthrough 1 and 1; session file 6 and 6.
- Checks at eb4491574:

| Check | Exit | Result |
|---|---|---|
| verify-cites | 0 | PASS over 7031 files |
| verify-quotes, ADR-028 | 0 | 1 checked, 1 verified |
| verify-quotes, MANUAL-WALKTHROUGH.md | 1 | FAIL, below |
| verify-quotes, candidateArmSession.ts | 0 | PASS, 0 checked |
| verify-test-claims | 0 | PASS, 1506 claimed tests across 438 files |

- The FAIL, its summary line byte-copied: "verify:quotes FAIL — 20 not found, 0 baseline entry error(s), 0 hash-reference error(s), 0 hash-baseline entry error(s), 0 ruling-cite error(s):"
  - The entries are at lines 124, 342 (three), 499, 612, 613, 615, 683, 900 (two), 969, 972, 973, 974, 1117, 1267, 1355, 1380 and 1488.
  - Row L4a, the one line this commit changes there, is line 841 and is not among them.
  - The whole output is in D:/wt-data/mc-words2-1226/w/w-10-quotes.log.
- Runs at eb4491574, in one shared hold, script exit 0, hold released, floors above before and after. Status was empty after the runs. The known notices time-out did not occur.

| Run | Begin (2026-12-26) | End | Exit | Result |
|---|---|---|---|---|
| `npx vitest run` | 18:14:24Z | 18:16:10Z | 0 | 156 test files passed, 1942 tests passed |
| `npx tsc --noEmit` | 18:16:10Z | 18:16:24Z | 0 | empty log |
| `npm run build` | 18:16:24Z | 18:17:05Z | 0 | built, with the chunk-size warning |

PART B, PULL REQUEST 499 (done and published)
- Head dc967c0245412152812fbaeac0fa642d693dd9d0 in D:/wt/dates2-build-1224. ls-remote of cut/dates-filtered-step-2 shows the same. Status empty.
- Inputs equal to expected.json: old, 425, 5c472620d3f1996065dd028775c386ffe3f48668c5a095e63c1dff7c9680e0a0; new, 431, 62479cc0222d8d93ef9f4256c57514b5f546d0ec1724eb8aa4fc3a7de6819d00. The Old stood once.
- Output equal to `after`: kernel/tests/skp_projection.rs, 97840, 943e44397c941d30cabba210a4c5d973e0985b17272e7cb59d0cec682aa07ff0
- Printed answers: it is the one changed file (yes); only comment lines changed (yes, 10 +/- lines, 0 not comment).
- `cargo fmt --all -- --check`: root exit 0, shell manifest exit 0.
- Checks: verify-cites exit 0; verify-quotes on the file exit 0 (0 quotations checked in it); verify-test-claims exit 0.
- Count against the parent: 5 added, 5 removed. No build or test, as briefed.

CHOICES AND DEPARTURES
- Both apply scripts also compare the head with expected.json before writing. Part A's script also compares ADR-028 with origin/main's copy.
- The checks ran from script files (w-07-checks.sh and w-13-checks-rest.sh for A, w-05-checks.sh for B), each stopping at its first failure; verify-quotes and verify-test-claims ran inside those background scripts.
- The custodian's resume message named the branch as cut/a-move-made-after-a-cancel-before-the-first-load-has-ended-is-not-filled, on condition that this is its name. It is not: `git branch --show-current` gives cut/a-move-after-a-cancel-during-the-first-load-is-filled, the name in the first brief, and that is what I published.
- The publish command for A had its output piped through a mask for the account name.
- Departure: I once read part B's check logs before the completion notice. Two logs did not exist yet, so `tail` exited 1. No check was affected.

REPORT PATH: state/consults/gates/2026-12-26-ruled-words-one-commit-each-on-pull-requests-502-and-499-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as the worker gave it, unchanged. The worker first stopped before the publish of the commit on pull request 502, because the custodian's brief asked the quote check of the whole walkthrough to exit 0. That was a fault of the brief: by a comparison of the custodian's, the same 20 quotes are not found in the walkthrough on main at 3f1dd0d95, and the records gate does not hold them against that file.


