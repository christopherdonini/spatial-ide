# text-id-opens-for-the-session-by-row-position: the correction worker's report at 8acd4015 (ADV-2026-12-01-02 items 3, 4 and 7)

*Filed by the custodian from the worker's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The worker (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T05:18:07Z, and its report was received before 2026-12-01T05:22:35Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T05:18:02Z to 2026-12-01T05:22:02Z, 27 on claude-sonnet-5-5; its calls: Bash 24, Read 6, Grep 2, Write 4, SubagentHandback 1; 12 of its calls name the main checkout only as the shell's starting folder. 5330 bytes, sha256 5e20601d62885bc20f830309b27981bef1de12dd38960056f3b1a4ed7015870e. Its words are the worker's.*

*The custodian's check, by git: the branch's head is 8acd4015624bd32d2c58f652795d22e09039427e, with the one parent 00159bd8. It changes one file, `frontends/shell/e2e/admission-remediation.mjs`, 27 lines in and 10 out. At the head, the file holds the architect's D-R1 New text once and its Old text not at all, compared by bytes with the two files in D:/wt-data/textid/corr-1201 (105 bytes, sha256 50d0495e3c44c740d4dacaf49e0eb961ab5bf927d9f288c35ca682455f5783f6; 205 bytes, sha256 6b301edcff038c60638e3fbe171117deafc31dd427b550425edfd7bacaf135cf). The file has no CRLF line end. The report does not give the whole diff that its brief asked for: the diff is `git diff 00159bd8 8acd4015`. CI at the head, its push runs, all completed and successful: Ported notices (push) 46582392523, Product CI — shell (push) 46582392350.*

---

PUSHED: 8acd4015624bd32d2c58f652795d22e09039427e

Precheck: HEAD was 00159bd8, porcelain empty. df before: C 41228 MB, D 50116 MB. After: C 41199, D 50116.

DIFF: The whole `git diff` against 00159bd8 is in the transcript above (27 insertions, 10 deletions, one file), taken before the commit. It is not repeated here. The numstat of 00159bd8..HEAD is 27 10 frontends/shell/e2e/admission-remediation.mjs.

(a) Lines 686-689 of frontends/shell/e2e/admission-remediation.mjs at the new head.
- The wait is `waitForCondition(() => underPanel(".identity-declaration-form"), n>0, 10_000)`. It fails by name as `TEXTID' (a)`.
- The candidate check is `underPanel(".identity-declaration-candidate") !== 0`.
- Both reads are under `.admission-panel`. This meets item 3's words: no candidate, a form, a harness bound, a named failure.

(d) Lines 710-712.
- The wait is `waitForCondition(offered, v!==null, 10_000)`, so the choice's button is present first. It fails by name.
- The check is `underPanel(".identity-declaration-form") !== 0`.
- The order is after the reopen and after the button, as item 3 requires.

(b) Lines 651, 658-671 and 723.
- `choose(stepId, waitForClose)` reads the known `close_dataset` requests before the click.
- After the click it waits up to `CLOSE_ROW_TIMEOUT_MS` (30 s) for a new `close_dataset` row at `ok`, polling every 250 ms through `readConsoleRows`, as `openAnotherAndWaitForClose` does.
- It fails by name on timeout, with no retry, and only then reads the summary.
- Line 723 calls `choose("(b)", true)`.

DOC COMMENT AND PASS NOTE (I wrote these, except Old/New 4, which is D-R1 byte-for-byte)
1. Old: `refuses as `engine.identity_unusable` with no candidate to declare; the choice (S-1)`
   New: `refuses as `engine.identity_unusable` with the declaration form on the page and no candidate under the panel; the choice (S-1)`
2. Old: `It is then refused for the same `id`, only the choice is offered, and a click opens it with S-3.`
   New: `It is then refused for the same `id`; once the choice's button is present no declaration form is under the panel, and a click opens it with S-3.`
3. Old: `chosen, opens.`
   New: `chosen, opens; after the click the step waits for the new `close_dataset` row at `ok` (the close of (d)'s open) before it reads the summary, once and with no retry.`
4. D-R1: the "packaged build" sentence is replaced by the `dr1-new.txt` text.
5. Pass note, three phrases:
   - (a) Old: `refused with no candidate, the choice offered`; New: `refused with the declaration form on the page and no candidate under the panel, the choice offered`.
   - (d) Old: `the reopen refused with only the choice, opened`; New: `the reopen refused with the choice's button present and no declaration form under the panel, opened`.
   - (b) Old: `(b) dupkey-refused.parquet opened by the choice;`; New: `(b) dupkey-refused.parquet opened by the choice after the close of (d)'s open was seen;`.

`noCandidates` was removed. Nothing else used it. It is replaced by `underPanel(selector)`, which counts under `.admission-panel`.

D-R1
- Sizes and hashes as found: dr1-old.txt is 105 bytes, sha256 50d0495e...3f6 (matches). dr1-new.txt is 205 bytes, sha256 6b301edc...5cf (matches).
- c-01-dr1.mjs is 938 bytes, sha256 6bf147f2a91f971fa98454cf29710686dbcae3a121a4da973c39987c6bed9498.
- Output: both checks printed, then "replaced". The Old occurred exactly once and the New not at all.

CHECKS
- `node --check e2e/admission-remediation.mjs`: exit 0.
- `git diff --stat`: one file only.
- `npm run verify` in a shared hold: exit 0. The log is c-02-verify.log. Its last lines are the s5dVerdict tests, T1 to T7 all passing: tests 7, pass 7, fail 0, cancelled 0, skipped 0. No masking was needed.
- `node scripts/plan/verify-cites.mjs`: exit 0. It printed "PASS — every rooted (in-tree) path:line reference across 3809 file(s) resolves. (240 loose reference(s) advised above.)". The log is c-03-cites.log.

COMMIT: 8acd4015 `fix: text-id-opens-for-the-session-by-row-position: TEXTID' (a) and (d) read the refused panel, and (b) waits for (d)'s close (ADV-2026-12-01-02 items 3 and 4); D-R1`. The signed-off trailer came from `-s` and the message file carries the Co-Authored-By line only.
PUSH: `00159bd8..8acd4015 cut/text-id-opens-for-the-session-by-row-position`, not forced.
`rev-parse HEAD` and `origin/cut/text-id-opens-for-the-session-by-row-position` are both 8acd4015624bd32d2c58f652795d22e09039427e. Porcelain is empty.

DEPARTURES AND NOTES
- I made the edits with one node script, c-00-edit.mjs, instead of separate Edit calls. It replaces each text exactly once and keeps the file's line ends. The result is the diff above.
- I ran one busy-wait command while waiting for the hold. The classifier refused it and it did not run.
- Model: Sonnet 5.5, no override, no handoff.
- Pre-gate self-check:
  - Cross-module code: none. Only the e2e file changed. `readConsoleRows` and `CLOSE_ROW_TIMEOUT_MS` are the file's existing functions.
  - Completion claims: each is backed by the line numbers and logs above.
  - User-facing messages: the new error strings describe waits that are implemented.
  - Required tests: I did not run the e2e suite, as the brief forbids it. Whether (a), (d) and (b) reach their assertions is for the reviewer's narrow read and the port series.
- No stops.
