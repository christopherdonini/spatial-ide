This is the custodian's filing note, 2026-11-29: the identity route, the branch cut/identity-declaration-route-for-session-tier: the worker's report on its one commit under the form's Amendment 16, 50a6b0f50830ad44d533fed6d8acec914b11f45e, in D:/wt/idr with its logs in D:/wt/idr-logs/wk-1129. Dispatched at 2026-11-29T20:41:04Z (the same dispatch line names it) and received at 2026-11-29T20:48:00Z; its run from the facts script only (ADV-2026-11-26-02): 2026-11-29T20:40:54Z to 2026-11-29T20:47:09Z, 23 records on claude-sonnet-5-5; Bash 22, Write 4, SubagentHandback 1; main-checkout calls: 11 as the shell's starting folder. The commit's sign-off line is a known record note. It takes no gate-log row.

Below the rule, the report as handed back (saved by Write with the harness's indent removed; 3531 bytes, sha256 20d6d2ec2e3703e7c310a41e11dd726a923b43dc22db28392523ba3f27b321e1), byte for byte.

---

COMMIT 50a6b0f50830ad44d533fed6d8acec914b11f45e pushed
numstat: MANUAL-WALKTHROUGH.md 1/1; AdmissionPanel.tsx 6/1; types.ts 1/1 (all under frontends/shell; 8 insertions, 3 deletions)

Before checks: HEAD 7fa66a68, branch correct, origin same after fetch, porcelain empty. Disk C: 41768 MB, D: 57982 MB (above floors).

Changes (script D:/wt/idr-logs/wk-1129/wk-01.mjs, log wk-01.log; every Old/New/comment byte-copied from the run part §5 and ruling item 1/3; all once-counts = 1, anchors 1+2 adjacent once):
- D-1: AdmissionPanel.tsx:369 area ("each is shown as..." -> "D1 is shown as..."), once-count 1.
- D-2: types.ts:147 area, once-count 1. The run part's markdown escaped the backticks with a backslash. I removed the backslashes, so the file has plain backticks around `SKP-V0.md`.
- AG4: MANUAL-WALKTHROUGH.md (ruling item 1 pair), once-count 1.
- Comment: five lines inserted in AdmissionPanel.tsx at lines 220-224, between the "named plainly..." line (219) and the " * - anything else in flight" line, unbroken as the fence gives them. Anchor once-counts 1/1/1.

sha256 before -> after:
- AdmissionPanel.tsx 13d57278eaa1c215a9e0f413ac1340d9a8ba8d5fd739040f9fcbc8cd33b9d1ba -> 752377d38ca0730bf70b2255f194600a1081591c96c8c9097a4e2ea735a60869
- types.ts feeab85c991ea736854dbe4fa5238e7a52d343a3c3620ab4c0b505b463c00746 -> 621ea8f8085cf37ced61b4dd45976fcc32920c63148178099950bae040d83197
- MANUAL-WALKTHROUGH.md 6f666a39633703b62081b9bf6e00da3d71ac2c879ea3148eac095dd79d64ea7e -> 7f015b52d942185b31194052efbc5b2ec63a9b5f4931d579b468951a5b9da03b

Checks:
- `npm run verify` (frontends/shell, inside a shared hold, log wk-02.log): the whole chain ran through typecheck, build and tests to the last step `test:s5d-verdict` (7/7 pass), with no `npm ERR` and no failing suite. I did not capture the rc directly, because the call went to the background and the rc echo was not read. The background task's own exit code was 0. The inference that verify's rc was 0 rests on that and on the log.
- `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"`: rc 0, tests 623, pass 623, fail 0 (wk-03.log).
- `node scripts/plan/verify-test-claims.mjs`: rc 0, "verify:test-claims PASS — all 901 claimed test(s) across 293 file(s) exist or are planned, superseded or withdrawn" (wk-04.log).

Commit message (whole, `-s` added the Signed-off-by line; message in wk-05-msg.txt):
"docs: the identity route's Amendment 16 -- the architect's D-1 and D-2, row AG4's pair, and the liveness comment

D-1: frontends/shell/src/admission/AdmissionPanel.tsx, the architect's pair (each is shown as the words commit set it -> D1 is shown as the words commit set it).
D-2: frontends/shell/src/skp/types.ts, the architect's pair (names SKP-V0.md before section 8).
AG4: frontends/shell/MANUAL-WALKTHROUGH.md, ADV-2026-11-29-20 item 1's pair.
The comment: ADV-2026-11-29-20 item 3's five lines, in the doc of openLivenessText in frontends/shell/src/admission/AdmissionPanel.tsx.
Every Old, New and comment line byte-copied by script from the filed files. No code line changes.

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Signed-off-by: <added by -s>"
(The body wraps differently in the file; the words are as above.)

Remote head after push and fetch: origin/cut/identity-declaration-route-for-session-tier = 50a6b0f50830ad44d533fed6d8acec914b11f45e. Porcelain is empty.

Departures and stops: none. One note: verify's rc is inferred, as above. Model: Sonnet 5.5, no override, no context handoff.
