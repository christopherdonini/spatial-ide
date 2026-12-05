# The scratch-store node's words D1 to D3 from the gate of correction round 2: the worker's report, at 15e321ac

*Filed by the custodian from the worker's two final messages, byte for byte below the rule, with the two-space indent the harness adds removed. Run facts by the facts script (no transcript was opened): first 2026-11-30T20:54:54.090Z, last 2026-11-30T20:56:00.373Z, models {"claude-sonnet-5-5":14}, tools {"Bash":14,"SubagentHandback":3}, main-checkout matches {"cwd/Bash":7}. Part 1 was received before 2026-11-30T20:55:13Z, and Part 2 before 2026-11-30T20:56:23Z (date -u, the hold note). The custodian rules nothing here.*

*Part 1's stop was right, and the error was the custodian's: the brief gave the findings file's character count, 4918, where its byte count is 4934, with the hash equal. The custodian told the worker so, and it went on. Sha256 of Part 1: 31122113c19e1073a1dd5cca594571d310ccd8f9d66f3c12832fc7b7f73c1410; of Part 2: 5aac48157b3f64817b9706bf07ab2917cd24264455111ef18433c7687fccee1c.*

---

## Part 1

STOP: step 1 (the READ FIRST check on the findings file). The size differs from the brief, so I made no edit, commit or push.

- Findings file D:/wt-data/scratchstore/words2/findings-D1-D3.md: 4934 bytes as I read it (`stat -c %s`). The brief says 4918.
- Its sha256 is 01d02e602bf7ce561d10046d3cf803fe6f8dfe721aa247f3df3d74411c073f5b, which matches the brief. A size gap with a matching hash is odd. I did not check whether the file has multibyte characters, or whether the brief's byte count was a character count.
- Worktree D:/wt/scratchstore: HEAD is dbe28c41ccd5a16f07190eaadcad7402385d621a and the porcelain is empty, as the brief requires.
- Nothing else was run: no replacements, no check.log, no tests, no numstat.

Please confirm whether 4934 bytes with that hash is acceptable. If it is, I will re-run from step 1.

Model: Sonnet 5.5, no override. I received no context handoff and produced none.

## Part 2

PUSHED: 15e321ac (full hash not read; short hash from the commit and push output)

- Findings file: 4934 bytes, sha256 01d02e60...3f5b (full hash matches the brief). I used the coordinator's corrected check of 4934 bytes.
- The five places, from D:/wt-data/scratchstore/words2/check.log. In every row the new text occurs once and is found verbatim in the findings file:
  - D1, README.md:912: old text gone.
  - D2, README.md:216: old text gone.
  - D3a, lib.mjs:67: old text gone.
  - D3b, lib.mjs:58: the old phrase is a prefix of the new text, so "old gone" reads false by construction. The old phrase occurs once, inside the new text.
  - D3c, lib.mjs:275: same as D3b.
- Checks: `node --check e2e/lib.mjs` printed CHECK-OK. `node --test e2e/scratchStore.test.mjs` gave pass 7, fail 0.
- numstat over d05b5fa3: README.md 11/7, lib.mjs 41/6, scratchStore.test.mjs 68/0, package.json 2/1. That is 4 files and 122+14 = 136 lines against the limits of 8 files and 150 lines. My commit alone: README.md 2/2 and lib.mjs 3/3.
- CR bytes: README.md 0, lib.mjs 0.
- Commit 15e321ac: "docs: e2e-suites-run-on-a-scratch-store-by-their-own-code, the gate's words D1 to D3 at dbe28c41 (e2e README and lib.mjs comments)".
- Push: dbe28c41..15e321ac to cut/e2e-suites-scratch-store, with no force.
- Departures:
  - The first apply attempt failed before any write, because the Bash tool collapsed the backslashes in my script. I fixed the script and re-ran it.
  - The brief's "byte-equal" check is shown as "verbatim in the findings file", a stronger form than comparing the extracted text with itself.
  - There was no `git status` check after the push. The porcelain showed only my two files before the commit.
- Model: Sonnet 5.5, no override, no handoff.
