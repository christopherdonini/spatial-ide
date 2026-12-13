# G3: the reviewer's narrow read of the words commit 481703f8: it holds; ADR-010 rule 6 right; one Documentation finding, F1, outside the diff

*Filed by the custodian. The report of the reviewer (Opus) on the words commit 481703f8, its narrow read under ADV-2026-12-10-37 item 6 and ADV-2026-12-10-41 item 3, with its answer on the cite ADR-010 rule 6 (ADV-2026-12-10-37 item 4); its script and control under its own data folder; no mutation of the tree; by the facts script its first call was at 2026-12-10T23:16:36.108Z and its last at 2026-12-10T23:21:09.900Z, on claude-opus-5-5 alone, its calls Bash 56, SubagentHandback 1; the 28 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T23:22:59Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (15904 bytes, sha256 69c8c62391cfb0b608011eb0d085734aaabf205ef0e139fac55e6a089b8e64ae). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*Gate-log row 1064, PASS WITH NOTES (it holds). Its F1 went to the advisor as a ruling question on its place; `state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-43-g3-f1-a-words-commit-of-its-own-before-the-crates-commit.md` makes it a words commit of its own before the crates commit.*

---

G3 WORDS COMMIT NARROW READ AT 481703f8d441b9dc5909e77be68eb427cb8fff75: HOLDS; comment lines alone: yes; the note one pair: yes; D1 to D3 equal their fences: yes; ADR-010 rule 6: RIGHT; findings: 1, of which before the merge: 1; reviewed cut/g3-export-of-a-new-local-folder @ 481703f8d441b9dc5909e77be68eb427cb8fff75

Base H = 58c60087b0267670ef679c479b11c0d0eb78ed15, and it is N's only parent (`git log -1 --format='%H %P'`). Checks at the start: HEAD was N; `ls-remote` printed N for refs/heads/cut/g3-export-of-a-new-local-folder; the porcelain was empty (0 lines); the branch was cut/g3-export-of-a-new-local-folder.

## 1. The diff, by my own script

The script is D:/wt-data/g3-close-1211/rv/n-01-check.mjs and its log is n-02-check.log (rc 0).
- It takes each Old and New from the fences of `adv-10-37.md` (the two fences after the line starting "2. **The note's sentence.**", and the two after "4. **The comment above `EXPORT_GRANT_LIFETIME`**").
- It takes D1, D2 and D3 from the fences of `reviewer-build-gate-58c60087.md` (the two fences after each line starting "D1. ", "D2. " and "D3. ").
- It reads `pairs.json` only at the end, to compare.

Output, whole:
```
PASS no CR in adv-10-37.md and reviewer-build-gate-58c60087.md
pair note: Old fence body at source line 28, New at 34; Old 97 B, New 279 B, Old lines 1, New lines 1
pair comment: Old fence body at source line 54, New at 60; Old 101 B, New 101 B, Old lines 1, New lines 1
pair D1: Old fence body at source line 176, New at 180; Old 92 B, New 108 B, Old lines 1, New lines 1
pair D2: Old fence body at source line 188, New at 192; Old 102 B, New 105 B, Old lines 1, New lines 1
pair D3: Old fence body at source line 200, New at 205; Old 125 B, New 205 B, Old lines 2, New lines 2
diff --name-only H N: ["docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md","frontends/shell/src-tauri/src/publish.rs","kernel/src/permission/grant.rs"]
PASS diff names exactly the ADR, publish.rs, grant.rs
frontends/shell/src-tauri/src/publish.rs: added 3, removed 3, non-comment 0
PASS frontends/shell/src-tauri/src/publish.rs: every added and removed line is a comment line
kernel/src/permission/grant.rs: added 2, removed 2, non-comment 0
PASS kernel/src/permission/grant.rs: every added and removed line is a comment line
ADR: added 1, removed 1
PASS ADR: one removed and one added line
ADR: item 2 Old occurs 1 time(s) in the removed line
PASS ADR: added line = removed line with item 2 Old -> New
frontends/shell/src-tauri/src/publish.rs at H: item 4 Old occurs 1, New occurs 0
PASS frontends/shell/src-tauri/src/publish.rs: item 4 Old once, New absent at H
frontends/shell/src-tauri/src/publish.rs at H: D3 Old occurs 1, New occurs 0
PASS frontends/shell/src-tauri/src/publish.rs: D3 Old once, New absent at H
PASS frontends/shell/src-tauri/src/publish.rs: H with item 4 + D3 applied equals N byte for byte (188181 B)
kernel/src/permission/grant.rs at H: D1 Old occurs 1, New occurs 0
PASS kernel/src/permission/grant.rs: D1 Old once, New absent at H
kernel/src/permission/grant.rs at H: D2 Old occurs 1, New occurs 0
PASS kernel/src/permission/grant.rs: D2 Old once, New absent at H
PASS kernel/src/permission/grant.rs: H with D1 + D2 applied equals N byte for byte (34554 B)
docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md at H: item 2 Old occurs 1, New occurs 0
PASS docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md: item 2 Old once, New absent at H
PASS docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md: H with item 2 applied equals N byte for byte (29784 B)
PASS pairs.json holds 5 entries
PASS pairs.json entry 0 (ADV-2026-12-10-37 item 2 (the note)) equals the fence pair
PASS pairs.json entry 1 (ADV-2026-12-10-37 item 4 (the comment)) equals the fence pair
PASS pairs.json entry 2 (D1 (ADV-2026-12-10-41)) equals the fence pair
PASS pairs.json entry 3 (D2 (ADV-2026-12-10-41)) equals the fence pair
PASS pairs.json entry 4 (D3 (ADV-2026-12-10-41)) equals the fence pair
ALL-PASS
```
In the output, "source line" is the line of each fence's opening marker in its source document.

Results:
- **Files.** `git diff --name-only H N` lists exactly the ADR, publish.rs and grant.rs.
- **Comment lines alone.** Every added and removed line in the two .rs files is a comment line: publish.rs 3 added and 3 removed, grant.rs 2 added and 2 removed.
- **The ADR.** One line is removed and one added. The added line is the removed line with item 2's Old replaced by its New. With that pair applied, the ADR at H equals N byte for byte.
- **publish.rs** at H, with item 4's pair and D3 applied, equals N byte for byte.
- **grant.rs** at H, with D1 and D2 applied, equals N byte for byte.
- **pairs.json** holds the same five pairs, in the same files.

Control: D:/wt-data/g3-close-1211/rv/n-11-control.mjs, log n-12-control.log, rc 0.
- publish.rs with item 4 alone (D3 left out) does not equal N: `false (expected false)`.
- The comment detector gives false on `    let x = 1; // c` and true on `    /// doc`, as expected.

## 2. D1 to D3 at N

Each reads as my finding meant, in its place, and none is untrue of the code at N.
- **D1**, grant.rs, the doc of the test `a_grant_removed_the_instant_its_attempt_is_consumed_never_grows_the_set_across_many_more_than_the_ceiling`. It now names the `remove_matching` call "directly before `boundary::execute` runs". That matches `export_with_progress` at N: inside the one critical section, `shared.remove_matching(&facts)` comes just before the `PublishAttempt` is built and `boundary::execute` is called.
- **D2**, grant.rs, the `prune_expired` doc. "without pruning or removal, every export only ever grows the set" is a counterfactual, and it holds. `MAX_GRANTS` is 64, `add` refuses with `GrantCeilingExceeded` at 64 held, and `prepare` no longer exists. The next sentence of the same doc already bounds "export" to those that reach their grant step. An export that mints no grant adds nothing, so a strict reading of "every" is slightly broad. I count no finding for it.
- **D3**, publish.rs, the `export_with_progress` doc, step 6. It is true by the match at N:
  - `ApprovalRefused` gives `NameRefused` if `unchanged`, else `SummaryChanged`;
  - `Publish(e)` and every other error, `Audit` and `Permission` (`NoGrant` among them) included, give `refused(...)`, which is `ExportOutcome::Refused`;
  - `OutcomeNotAudited` is not a refusal.
  - `BoundaryError` at N has exactly four variants (Permission, Audit, Publish, OutcomeNotAudited), read from kernel/src/permission/boundary.rs.

## 3. The comment's first line above `EXPORT_GRANT_LIFETIME`

True at N. The grant is minted inside `export_with_progress`, which is the export's run: it is called from `run_export` on `spawn_blocking`. The mint is `PublishGrant::new(..., EXPORT_GRANT_LIFETIME)` after the taken-name check, the summary digest, `ensure_pinned_with_progress` and `publish::preflight`. The lifetime is declared as the constant `Duration::from_secs(60)`. The comment's next two lines, outside the pair, were not changed and still hold: from the mint to `boundary::execute` there is only the prune and add, `AuditLog::open_for` and the critical section, with no user wait.

## 4. The cite "ADR-010 rule 6"

**RIGHT.**
- **What it points at.** In docs/adr/ADR-010-render-frames-origins-boundaries.md at N, under `## Rules`, the heading reads, verbatim: "### 6. Capacity ceilings are declared, not discovered".
- **What the rule's own text covers.** It is the deck.gl pick-index ceiling and picking resolution. ADR-010 holds no word "grant" and no word "lifetime" (grep -c gives 0 and 0), so the advisor was right that it has no rule on grants.
- **How it bears on a grant's lifetime.** It bears as the discipline of a declared, numbered bound, not as a rule about grants. ADR-010 itself extends that discipline past picking: rule 7 says "same discipline as rule 6's \"declared, not discovered\"" (verbatim). The project applies the cite in the same sense to the same quantity:
  - the kernel's `MAX_GRANT_LIFETIME` doc reads, verbatim: "The declared ceiling on a grant's lifetime (ADR-010 rule 6).";
  - ADR-024's Decision calls the 120 s `PENDING_ATTEMPT_TTL` "an ADR-010 rule 6 declared ceiling" (verbatim). That is the quantity this constant's comment says it replaces.
- **Conclusion.** `EXPORT_GRANT_LIFETIME` is a declared, numbered time bound on one grant, at or below that ceiling, so the cite is right. A tighter cite could add the kernel constant, for example "(ADR-010 rule 6, under `MAX_GRANT_LIFETIME`)". That is not needed, and I propose no change.

## 5. The human's rule of 2026-10-05

Under section 2 of that direction:
- **D1 to D3 and the comment's pair** are Documentation fixes. They are comment words that claim no guarantee, limit or measurement the code does not support, quote no one, and are no red-line text. So they are fixed in the piece's own pull request before the merge, with no correction round and no re-gate. The custodian checks each against its finding, and the closing record lists them.
- **The note's pair is not on that path.** ADR amendment text is red-line text. Its old clause was an unsupported claim about when the grant exists (the architect's finding 7). So it is closed by the architect's check at this commit (ADV-2026-12-10-37 item 6), and the merge waits on the human's word (its item 8).

## 6. docs/09

The human's message filed at state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md (on main at 84258fd8a972121cd309dfa1707d6e21725789db, sha256 778a1236cb61753ed37b8ce228ca6f9dc2a87f7ecf51c0f97b53a19ad05a38f8, equal to the ref copy) reads, verbatim, "approved ADV-2026-12-07-12", without the word amend. So, by that draft (paraphrase): docs/09's sentence that export and publish are distinct capabilities stands as written; the app's word "export" is a label for the publish operation, creating and removing no capability; no change to docs/09 is wanted for this piece. This answers the "cannot say" I gave on 2026-12-10.

## 7. Findings

**F1.**
- **Place:** kernel/src/permission/grant.rs, the doc of the test `prune_expired_keeps_a_long_lived_set_under_the_ceiling_across_many_more_grants_than_it_holds`.
- **Class:** Documentation. Must fix before the merge: yes, under section 2. Words only: yes. Not the human's wording, so the worker applies it with no re-gate and the PR body lists it.
- **What is wrong:** the doc still speaks of "64 `prepare` calls" and of `prune_expired` "called before `add` on every prepare (`publish.rs`)". No `prepare` exists at N. `prune_expired` is called in `export_with_progress`, in the block before `held.add`.
- **How it was missed:** these lines are not in the words commit or in the piece's grant.rs diff (B..N touches only the docs of `prune_expired` and `remove_matching` and the S1 test doc). The piece's removal of prepare made them untrue. I missed them at my build gate: I read the `prune_expired` and `remove_matching` docs and the S1 test doc, not this test's doc.

Old:
```
    /// managed state) that never prunes hits `MAX_GRANTS` forever after 64 `prepare` calls in one
    /// session, since nothing ever removed an old, already-expired grant. `prune_expired` is the
    /// fix, called before `add` on every prepare (`publish.rs`) -- this proves the UNDERLYING
```
New:
```
    /// managed state) that never prunes hits `MAX_GRANTS` forever after 64 grants added in one
    /// session, since nothing ever removed an old, already-expired grant. `prune_expired` is the
    /// fix, called before `add` in each export that reaches its grant step (`publish.rs`) -- this proves the UNDERLYING
```
Check, clause by clause:
- "after 64 grants added": `MAX_GRANTS` is 64 and `add` refuses at `len() >= MAX_GRANTS`.
- "called before `add` in each export that reaches its grant step": in `export_with_progress`, `held.prune_expired(Instant::now())` sits in the block before `held.add(grant)` and runs once `minted` is Ok. These are the words of the `prune_expired` doc at N, which my build gate found true.
- The third New line is over 100 columns. ADV-2026-12-10-41 item 2's rule for wrapping applies.

Not counted as findings:
- The panic text "prepare #{i} refused despite immediate consumption" inside the D1 test is a test message under an old name. It is in the same position as the old test names of my build gate's item 14.
- D2's "every export" (item 2).

## Commands that matter, and their outputs

- Start checks: `git -C D:/wt/g3 rev-parse HEAD`, `ls-remote origin refs/heads/cut/g3-export-of-a-new-local-folder`, `status --porcelain | wc -l`, `branch --show-current`. Outputs: N, N, 0, cut/g3-export-of-a-new-local-folder.
- `node n-01-check.mjs` gave n-02-check.log (whole, above). `node n-11-control.mjs` gave n-12-control.log (above).
- n-13-sizes.log: all 17 files in SIZES.txt are OK by size and sha256.
- `git diff H N | sha256sum` gives edb41095…629d, equal to `words-commit.patch`.
- `git show N:<path>` exports in my data folder:
  - n-03 publish.rs;
  - n-04 grant.rs;
  - n-06 ADR-010;
  - n-08 ADR-024;
  - n-09 engine/src/dataset.rs, n-10 engine/src/pin.rs (grep for timeout, deadline, Duration, elapsed: none, so the pin has no time bound, which supports the note's New);
  - n-14 boundary.rs.
  - n-05 was a failed export under a wrong ADR-010 file name (132 B of git's error); not used.
- n-07-rule6-grep.txt: `git grep` at N for rule 6 cites in kernel/src, frontends/shell/src-tauri/src, ADR-024 and docs/09 (23 lines).
- `git ls-tree origin/main state/directives/` and `git show origin/main:<directive>` and `<draft> | sha256sum`: both equal the ref copies. The local origin/main ref is 84258fd8; no fetch was made.
- The added .rs lines are 101, 105, 99, 105 and 108 columns wide by awk. The worker reports fmt clean.
- End: HEAD 481703f8d441b9dc5909e77be68eb427cb8fff75; porcelain empty (0 lines).
- df -m: start C 47007 MB, D 35881 MB available; end C 47005 MB, D 35880 MB available.

## Files read

- ref/:
  - read whole: adv-10-37.md, adv-10-41.md, reviewer-build-gate-58c60087.md, reviewer-answer.md, pairs.json, words-commit.patch, words-worker-report.md, human-approvals-2026-12-10.md, adv-07-12-draft-approved.md, adv-10-36.md, note-check.txt, SIZES.txt;
  - product-first-direction-2026-10-05.md: section 2, and sections 3 to 8 as printed by the same command.
- At N:
  - publish.rs: the `EXPORT_GRANT_LIFETIME` comment and its neighbours; `export_with_progress` with its doc; `ensure_pinned`, `EnsurePinnedOutcome`, `ensure_pinned_with_progress`; grep hits;
  - grant.rs: `prune_expired` and `remove_matching` docs, `MAX_GRANT_LIFETIME` and `MAX_GRANTS`, the two test docs named;
  - ADR-010: rules 6 and 7 (grep), the Consequences, the Reconciliation lines on rule 6;
  - ADR-024: the Status lines, the Decision's `PENDING_ATTEMPT_TTL` bullet, the headings;
  - boundary.rs: the `BoundaryError` enum, and grep for `NoGrant`;
  - engine dataset.rs and pin.rs: grep only.
- Not read: adv-06-41.md, adv-06-43.md, adv-07-11.md, both architect reports, form.md, note-at-481703f8.md, note-expected.md, note-check-script.mjs, ref/tree/. The note's whole-text check against the four rulings is the architect's (ADV-2026-12-10-37 item 6); I checked only the one pair.

## Departures from the brief

- The first line adds, at its end, "reviewed <branch> @ <commit>", which my definition requires.
- I read files the brief did not list, all inside D:/wt/g3's git objects and read-only: engine dataset.rs and pin.rs, boundary.rs, and origin/main's directive and draft. They were for items 2, 4 and 6.
- n-05 is a wasted export (wrong file name).
- I report one finding outside the words commit's diff (F1).

REPORT PATH: state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-words-commit-narrow-read-at-481703f8-reviewer.md

No call was refused.
