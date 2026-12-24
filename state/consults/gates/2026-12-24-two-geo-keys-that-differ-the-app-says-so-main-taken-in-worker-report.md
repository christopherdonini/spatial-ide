TWO GEO KEYS, MAIN TAKEN IN: head aa28f23c0479ff6d073cacab9aff9dd3bab355a5, merge 6731cf8a2 with parents 09eaa10cf and ed77f4345; conflicts 0; the piece's change unchanged yes; literal skp/0.21 free yes; typecheck 0; shell suite 152 of 152 files, 1884 tests passed plus 1 expected fail (1885); cargo not needed; published yes; size 1629 lines in 49 files; floors held yes

Steps
1. Start state was 09eaa10cf with an empty status. `git merge --no-ff --no-commit ed77f4345` auto-merged KNOWN-LIMITATIONS.md with no conflict.
2. Checks, by my script D:/wt-data/twokeys-mainin-1224/w/check.py, each answer printed from its comparison:
   - The piece's diff 00c2be8e3 to 09eaa10cf equals the diff ed77f4345 to the merged tree, with `index ` lines and hunk line numbers left out (150362 characters each).
   - KNOWN-LIMITATIONS.md: with item 108 taken out on both sides the merged file equals main's. Item 108 equals the branch's. Item numbers are unique (91 items).
   - Item 108 already exists on main, and this piece only amends it (3 added, 2 removed lines against 00c2be8e3). So "taken out on both sides" compares the two files without item 108.
   - Literal: the `SKP_VERSION` constant in protocol/skp/src/v0/mod.rs is "skp/0.20" on main and "skp/0.21" on the merged tree. SKP-V0.md section 8 has no `### skp/0.21` heading on main and exactly one on the merged tree.
   - Main mentions 0.21 only in prose that was already there: the unsupported-future-version fixture renumbered to name 0.21, in SKP-V0.md and the conformance README and fixtures. No other piece took it.
   - My first literal check grepped every `skp/0.` string and read the prose as literals, giving 0.21 on main and 0.22 on the merge. I replaced it with the constant comparison above, which gives 0.20 and 0.21.
   - `git diff --cached --check` against main: rc 0. No lock file differs from main's (grep found none).
3. Merge commit 6731cf8a2, signed off and trailered as before, committed with `-F`.
4. Commit aa28f23c0: `the four tests` became `the three tests` in frontends/shell/src/admission/DescribeSummary.test.tsx (1 line changed). The phrase stood once.
5. One hold, floors inside it. In frontends/shell: `npm run build` rc 0, `npx tsc --noEmit` rc 0, `npx vitest run` rc 0 with 152 of 152 test files and 1884 tests passed plus 1 expected fail (1885). Logs whole in D:/wt-data/twokeys-mainin-1224/w: build.log, tsc.log, vitest.log. Both floor checks were above floor and the hold was released.
6. Cargo was not run: `git diff --name-only 00c2be8e3 ed77f4345 -- '*.rs' '*.toml' '*.lock'` printed nothing.
7. A plain push, no force, and `ls-remote` shows the remote head aa28f23c0479ff6d073cacab9aff9dd3bab355a5, equal to mine. Status is empty.
8. Size: `git diff --shortstat ed77f4345...HEAD` gives 49 files changed, 1481 insertions, 148 deletions, so 1629 lines.

Departures: none beyond my script's literal check being replaced as noted. A first hold-wait of mine was backgrounded by the harness and started three redundant waiters, which read the log and wrote nothing.

REPORT PATH: state/consults/gates/2026-12-24-two-geo-keys-that-differ-the-app-says-so-main-taken-in-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (3190 bytes, sha256 dcade4659d86732f5899b61e03ea96c71e68ecc94b2f4d710e49b40ad347b8ad). The custodian read the head on the remote, the two parents, the count against main and that no Rust, TOML or lock file differs between 09eaa10cf and the new head: as reported.
