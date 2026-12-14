# The pending-attempt TTL lead (ADV-2026-12-14-15 item 10): ADR-024, docs/09 and publish.rs on main and on release/v0.2, the reader's report

*Filed by the custodian. The report of one reader (a worker, Sonnet), by reading only, through git's object store, as ADV-2026-12-14-15 item 10 asks (`state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-15-the-daily-batch-wait-line-stands-leftover-stop-words-eperm-cause-line-goes-ahead-g-y4-steps-4-5-stay-ttl-reader.md`). By the facts script its first call was at 2026-12-14T23:35:13.400Z and its last at 2026-12-14T23:35:58.832Z, on claude-sonnet-5-5 alone, its calls Bash 16, SubagentHandback 1. Every one of its 16 Bash commands names the main checkout, as its brief asked: each a read-only git command with -C. Main's working tree was unchanged after it (git status). Received before 2026-12-14T23:37:22Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7188 bytes, sha256 9b9457dce0d9f384d84f82d2d6c6d88122b0e25ca2e33a65e866ca0b71c282c9). It judges nothing, and nothing is changed by it. It goes to the advisor before anything changes (item 10).*

---

TTL READ: main 71e5f9b1 holds none (no PENDING_ATTEMPT_TTL; EXPORT_GRANT_LIFETIME = 60 s in its place); release/v0.2 072ca75f holds 600 s; ADR-024 says 120 s in the Decision, 600 s in its 2026-10-20 amendment; docs/09 names it: no

Heads: origin/main 71e5f9b194d7c2a0d1ae62d5db0997bef384e2b8; origin/release/v0.2 072ca75f1bab3803836bd70606e070e129f25762.

1. ADR-024 (docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md)
Main, section "Decision", binding_publish_prepare bullet, lines 87-89. Verbatim:
"`Principal::from_environment()`), and stashes a **single-use, TTL-bounded** (120 s,
  `PENDING_ATTEMPT_TTL`, an ADR-010 rule 6 declared ceiling) pending attempt keyed by a"
The other grep hits for "pending" or "expire" at lines 95-96, 193 and 242 give no lifetime. Line 95 is the execute bullet (single-use take), and line 193 is the audit-schema expiry clause.
A later section changes and explains the value. "Appended note, 2026-10-20", line 302, verbatim:
"Amendment (publish-approval-ttl-ten-minutes): PENDING_ATTEMPT_TTL is 600 s (10 minutes), not the 120 s that the Decision's binding_publish_prepare bullet states, because 120 s is short for a person reading the approval dialog, whose only sign of the limit was a remaining-seconds figure read once when it opened. The grant minted beside the pending attempt takes the same lifetime, which stays under MAX_GRANT_LIFETIME (20 minutes). The approval dialog states the expiry in one sentence and adds no countdown. Nothing else in this ADR changes, and it stays Proposed."
Main has a further note, "Appended note, 2026-12-10", line 318, verbatim (first part): "The approval dialog, its expiry sentence and the pending attempt are gone from the app, and the note of 2026-10-20 on its ten minutes no longer describes the app." The same note says the grant is minted in the export's run "for a lifetime that the code declares under `MAX_GRANT_LIFETIME`".
Notes 2026-11-06, 2026-11-13, 2026-12-12 and 2026-12-14 do not name the value.
release/v0.2: the Decision bullet (lines 88-89) and the 2026-10-20 amendment (line 302) are identical to main. Release lacks the notes of 2026-12-10, 2026-12-12 and 2026-12-14. The file is 312 lines on release and 336 on main, and the diff is 24 added lines on main only.

2. docs/09_Security_and_Privacy.md
It names no lifetime for a pending publish attempt or approval, at either ref. The file is identical at both refs (diff empty). The one lifetime it names is for grants, at line 18 (inside a code block): verbatim "expires in 20 minutes". Line 39 verbatim: "authentication on loopback, token scoping and expiry are open (ADR-012 open risk 8; ADR-020)." Line 21 says class-3 effects "always require approval" and gives no number.

3. publish.rs (frontends/shell/src-tauri/src/publish.rs)
Main: no constant PENDING_ATTEMPT_TTL. Commit 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31 (2026-12-10, "feat: G3 phase 1, the shell host: summary and picker-approved export of a new local folder") is the last commit that touched the declaration by pickaxe -S. Main holds this in its place, at line 153, with the doc comment at lines 149-151. Verbatim:
"/// The declared lifetime of the grant an export mints in its run (ADR-010 rule 6): the span from the
/// mint to `boundary::execute`'s second grant check, with no user wait in between. At or below the
/// kernel's `MAX_GRANT_LIFETIME` (20 minutes); it replaces the 600 s pending attempt.
pub const EXPORT_GRANT_LIFETIME: Duration = Duration::from_secs(60);"
Release, line 69, doc comment at lines 62-68. Verbatim:
"/// The declared bound on a **prepared** attempt's own lifecycle (ADR-010 rule 6: a ceiling with no
/// number is not declared). **Not** the grant's own 20-minute ceiling
/// (`spatial_kernel::permission::MAX_GRANT_LIFETIME`) — this bounds how long a pending attempt may
/// sit waiting for the operator's DOM confirmation before the host discards it. The grant minted
/// alongside it (see [`prepare_with_query`]) uses this same value as its own lifetime, so the two
/// expire together rather than one silently outliving the other. 600 s is 10 minutes, under that
/// 20-minute ceiling; the approval dialog states the expiry (`PublishDialog.tsx`).
pub const PENDING_ATTEMPT_TTL: Duration = Duration::from_secs(600);"
Commits on release:
- ca5069bf1fdbbea76b474f78f470d2d450e51c44, 2026-10-20, "feat: publish-approval-ttl-ten-minutes step 1: PENDING_ATTEMPT_TTL is 600 s; a Rust test and T1 pin it". It is the only commit that added from_secs(600) in the file, and blame -s for line 69 on release shows it too.
- 3bd479bc47162ce976f3bc0ea75d263d756ec739, 2026-08-16, "feat: publish host seam -- ShellApproval, single-use pending attempts, binding_publish_prepare/execute". It introduced the constant, and the earlier value was from_secs(120). The pickaxe for from_secs(120) lists both commits.
Tests pinning the value:
- Release: `a_pending_attempt_121s_old_is_still_taken_within_the_ttl` (line 2041). Its recorded mutation at line 2039 reads: "M2, PENDING_ATTEMPT_TTL's 600 set back to 120, applied alone at 42e6fc141044: this test failed by name". It asserts "a pending attempt 121 s old is within the 600 s TTL and must be returned" (line 2066). `a_pending_attempt_past_its_ttl_is_treated_as_unknown` (line 2010) uses PENDING_ATTEMPT_TTL plus 1 s, so it follows the constant and does not pin the number.
- Main: none for the constant. Main line 1952 is a comment recording an observation with `Duration::from_secs(600)`.

4. Other hits (git grep for the constant name, "120 s", "600 s", from_secs(120), from_secs(600), "ten minutes", "10 minutes" in the shell's src-tauri and docs/; the T1 test named in ca5069bf was not looked up, as the grep scope was src-tauri and docs/)
Main:
- docs/adr/ADR-024 lines 88, 89, 302, 318.
- docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md line 199. Its text includes "From the merge of G3 there is no prepare command, no pending attempt and no 600 s limit."
- page.rs line 550, `HARNESS_BOUND` of from_secs(120), a different value.
- publish.rs lines 151 and 1952 (above).
Release:
- docs/adr/ADR-024 lines 88, 89, 302.
- publish.rs lines 64, 67, 69, 229, 238, 658, 2029, 2039, 2066. Line 2769 has `grant_remaining_s: 120`, a different field.
- The two numbers appear nowhere else in src-tauri or docs/ outside these.

Commands run (all exit 0)
- git -C C:/dev/spatial-ide fetch -q origin
- rev-parse origin/main origin/release/v0.2
- ls-tree --name-only origin/main docs/ docs/adr/ (piped to grep)
- show, grep -n, diff, diff --stat, log -S with --format='%H %cs %s', and blame -s -L69,69, each at one or both refs.
All were read-only and named the main checkout with -C.

Departures: I used a few `git diff` and `diff --stat` calls between the two refs to say where they differ, which the brief did not list as a command. No notes folder was made and no notes were written. A pipe through grep, sed or cut was used on git output. docs/ and src-tauri were grepped, but the search was not widened to the rest of frontends/.

REPORT PATH: state/consults/2026-12-14-the-pending-attempt-ttl-lead-adr-024-docs-09-and-publish-rs-reader-report.md

No call was refused.
