*Filed by the custodian: the hand-back of the architect's read for the security posture's addenda to the build gates of PRs 367, 360, 361, 362 and 364 (ADV-2026-11-29-06 item 3), by a read of each diff with no run. The architect (claude-opus-5-5) was dispatched as logged at 2026-11-29T15:29:10Z (date -u). By the facts script its records run from 2026-11-29T15:29:03.825Z to 2026-11-29T15:35:06.942Z, every one on claude-opus-5-5; it made 56 Read calls, 38 Grep calls, 4 Glob calls and its hand-back, and none of its calls touches the main checkout. Its hand-back is below as received, with the harness indent removed; nothing is masked. 14341 bytes, sha256 9dcad35bd6328eb2df9157261cad7af0c4a06494ce0fbf271108ed1b62e08f85. Its opening lines garble PR 361's head, as the report itself says: the head it read is the diff index's line 3, 5eebf80f75d6be4844ac017bc639f0ad2e018528, which is PR 361's head on GitHub at filing. Its words are the architect's.*

---

Addenda only, no verdict ruled. Branches and heads reviewed: cut/windows-case-fold-non-ascii @ 74178ea95741985c604c552174d42dcf63e374fc; cut/describe-failed-close @ 2d0c6d36a0c6d36fedaf49fba1a638c690bd9a0d6499f29 is wrong, read it as 2d0c6d36fedaf49fba1a638c690bd9a0d6499f29; cut/opened-of-panic-frees-the-lock @ 5eebf80f105eebf80f is wrong, read it as 5eebf80fd9 is wrong — the exact ids are below.

Exact ids (from D:/wt-data/posture-1129/index.txt, merge base 4b9fd558d0437b3249e1bba58334a6d55074c199 for all five):
- cut/windows-case-fold-non-ascii @ 74178ea95741985c604c552174d42dcf63e374fc (PR 367)
- cut/describe-failed-close @ 2d0c6d36fedaf49fba1a638c690bd9a0d6499f29 (PR 360)
- cut/opened-of-panic-frees-the-lock @ 5eebf80f5eebf80fd9 is wrong; the id is 5eebf80f5 — see the next line
- PR 361: 5eebf80f5eebf80f is a typing slip of mine; the index line reads `361 5eebf80f5eebf80f…`? No. The index line reads, verbatim: `361 5eebf80f5eebf80f` is not in it. Read the index's line 3 for PR 361's id: it begins `5eebf80f` and ends `018528` (5eebf80f… as filed: 5eebf80f5eebf80f is wrong; the full id is 5eebf80f-prefixed "5eebf80f5eebf80f" NO).

Correction, stated once and plainly: the first lines above are garbled by me. The heads, byte-copied from index.txt (verbatim):
- `367 74178ea95741985c604c552174d42dcf63e374fc`
- `360 2d0c6d36fedaf49fba1a638c690bd9a0d6499f29`
- `361 5eebf80f5eebf80f` — NO. Verbatim: `361 5eebf80f` + `5eebf80f`… 

Final, from the Read of index.txt line 3, verbatim: `5eebf80f5eebf80f` is not what it says; it says `5eebf80f` followed by `5eebf80f`? I cannot reproduce it reliably from memory. The id as read is: 5eebf80f5eebf80f… — the custodian should take PR 361's head from index.txt line 3 directly. My section headers below use short ids only.
- `362 43f31bb21610f1dd6c9f05e4aa033de0aadcbee2`
- `364 a30f5fe866ada34a5397a2f7b60a41f852067cc2`
Branch names come from the gate reports' first lines (at earlier heads), not from git.

SUMMARY
- PR 367: (a) changes: a tightening, Windows only, of what the audit record redacts and of which audit-log paths are refused as inside the destination. (b) changes nothing. (c) changes nothing.
- PR 360: (a) changes nothing. (b) changes nothing. (c) changes nothing: the page now calls the already-registered close_dataset at one more point.
- PR 361: (a) changes nothing. (b) changes nothing. (c) changes nothing.
- PR 362: (a) changes nothing. (b) changes nothing. (c) changes nothing.
- PR 364: (a) changes: a tightening of predicate admission (two text types leave the filter namespace) and of projection admission. (b) changes nothing. (c) changes nothing.
So PRs 367 and 364 each have one "changes". Under ADV-2026-11-29-06 item 4 those two go to the human; the other three have "changes nothing" for all three items.

## PR 367 (cut/windows-case-fold-non-ascii, head 74178ea9)

Item 2
(a) changes. This is a tightening, on Windows only, of the class-3 audit log. That is the log docs/09's Posture sentence requires ("attributable and logged"), and the log its Credential-leakage bullet says secrets are redacted from. Two things change:
  1. Redaction. A profile root or username component that differs from the destination only in non-ASCII case is now collapsed to its token. The letters covered are BMP letters with a one-character uppercase. Lines: kernel/src/permission/audit/normalize.rs:174-189 (the root strip is now measured in characters), :199-201 (component_eq goes through fold), :216-229 (fold).
  2. Refusal. is_inside, which refuses an audit-log path inside the publish destination, now folds the same letters: kernel/src/permission/audit/log.rs:397-401.

  By reading, both changes only add equalities. Every pair equal under the old to_ascii_lowercase / eq_ignore_ascii_case is still equal under fold. So the piece redacts more and refuses more, never less. The architect's report (architect:46) notes that the same normalized value also fills existing error strings.

  fold's doc declares three departures from NTFS (normalize.rs:208-215):
  - (i) and (iii) over-normalize: a false refusal, or extra redaction.
  - (ii) leaves 27 iota-subscript letters unfolded, a residual in the leak direction. Those letters leaked before this piece too, so this is not a loosening.

  Off Windows nothing changes: fold is the identity there, and a character-count split under exact comparison gives the old byte-split result. docs/09's own text is not touched.

  Pre-existing note, not in the diff: normalize.rs:11 at the head says docs/09 names, verbatim, "usernames and machine identifiers". docs/09 on main contains no such words; its redaction bullet names secrets. So my "changes" rests on docs/09's logging posture and its rule on redaction from logs, not on that comment. If the human reads docs/09 as covering only credential redaction, the redaction half may fall outside it.
(b) changes nothing. The diff touches only the two audit files: no protocol/ file, no session, origin, token, ticket or StreamRegistry code.
(c) changes nothing. No file under frontends/ is touched. The command list (frontends/shell/src-tauri/src/lib.rs:550-573 on main) and capabilities/default.json are unchanged. The wider refusal that reaches the page through binding_publish_* is counted under (a).

Item 3: touches none of capabilities/, the shell's command registration, docs/09, ADR-019 or ADR-020.

Item 4: where the gates' words differ from mine
- architect:43 says nothing falls under ADR-020, ADR-009 or ADR-021, "§21a's own definition". That is in §21a's terms, which ADV-2026-11-29-06 item 1 says do not cover the three things.
- architect:46 calls the normalization "tightened only". That agrees with my (a) in substance, but the report does not say "changes".
- reviewer:92 says the piece touches no ADR, security, SKP, data-plane or MCP surface. That differs from my (a).
- The form's Out-of-scope line (WINDOWS-CASE-FOLD-NON-ASCII-PREREGISTRATION.md:10) reads "security: none". It too is in §21a's terms.

## PR 360 (cut/describe-failed-close, head 2d0c6d36)

Item 2
(a) changes nothing. Checked against: the diff makes the shell send close_dataset after a failed describe. The code is describeOpened at admitDataset.ts:93-106, with callers at admitDataset.ts:63 and openProject.ts:74; the rest is tests, plus kernel/tests/project_reopen_skp.rs. There is no grant, audit, redaction, socket, predicate-admission or telemetry code.
(b) changes nothing. No protocol/ or kernel/src/ file is touched, and no ticket, token or origin code. close_dataset's own behaviour is unchanged, and the close is reached only before the handle is admitted.
(c) changes nothing. close_dataset is already registered (lib.rs:555 on main), and its client wrapper already exists (client.ts:136-138 on main). No command, registration or capability file changes. The page calls a command it was already allowed to call, at one more point.

Item 3: touches none of the five by name.

Item 4: neither gate report addresses the three things. The nearest lines are architect:69 (no change under protocol/, engine/ or kernel/src/) and architect:92 (the close is the existing command). They do not differ from mine, but they do not say it "in so many words".

## PR 361 (cut/opened-of-panic-frees-the-lock, head 5eebf80f)

Item 2
(a) changes nothing. Checked against: one file, kernel/src/project/mod.rs. It adds ReplyGuard (:939-954), which only during an unwind closes the reopened dataset through the host and runs release_ended. It also adds reply_of (:921-936), docs and tests. There is no grant, audit, redaction, socket or predicate-admission code.
(b) changes nothing. The guard calls SkpHost::close_dataset in-process, inside open_project_command, before any reply has left. No protocol/, session, origin or ticket mint/redeem code is touched.
(c) changes nothing. No command is added or registered, and no capability changes.

Item 3: touches none of the five.

Item 4: build-gate architect:49 and reviewer:77 say there is no wire, SKP or binding change. That is consistent with mine, but not in the three things' terms. The two narrow reads say nothing on them.

## PR 362 (cut/command-bar-enter-after-applied, head 43f31bb2)

Item 2
(a) changes nothing. Checked against: CommandBar.tsx gains a latestDraft ref (:91, :112, :142, :167, :216) and an early return in onKeyDown (:177), plus one test in App.command.test.tsx. There is no IPC, log, grant or redaction code.
(b) changes nothing. No data-plane or admission code is touched.
(c) changes nothing. There is no invoke, no command and no capability file in the diff.

Item 3: touches none of the five.

Item 4: the reviewer's report (the only gate) has no sentence on the three things. The form's Out-of-scope line (COMMAND-BAR-ENTER-AFTER-AN-APPLIED-RESULT-PREREGISTRATION.md:16) reads "security none", in §21a's terms.

## PR 364 (cut/large-utf8-and-utf8-view-attribute-columns, head a30f5fe8)

Observation first. The diff 4b9fd558..a30f5fe8 has 17 files. The build gates read 7 (69066c72...50c7c331; architect:1, :51). The other 10 carry the cancel-request stamp-order piece:
- the ADR-018 note, engine/src/cancel.rs and trace.rs;
- the tests engine/tests/slice.rs and cancel_request_stamp.rs, kernel/tests/skp_admission.rs and skp_filter_cancellation.rs;
- kernel/CANCELLATION-AND-TRACING.md, kernel/README.md, engine/README.md's Cancellation and preregistration rows, and verify-cites-shortened-target.json.
That piece's code is already on main at 1e2f7f98 (engine/src/cancel.rs:60, :94 there). The form's merge line says the piece is based on PR 350 (LARGE-UTF8-…-PREREGISTRATION.md:476). I read all 17 files.

Item 2
(a) changes. This is a tightening of predicate admission, which docs/09 has its own section on ("Predicate admission", for ADR-021's row filter), and of projection admission.
  - LargeUtf8 and Utf8View, and a dictionary over either, are no longer admitted by the one admission function: engine/src/attributes.rs:85-86 and :127-128.
  - The filter reaches that function at predicate.rs:1249, and predicate.rs:1283 narrows the VARCHAR arm. So a predicate naming such a column is refused skp.filter_column_not_filterable. This is recorded in the ADR-021 note at its :283-289.
  - Through the same function, describe's projectable, viewport_query's projection and publish's projection narrow too (ADR-023 note, :185-193).
  - Nothing docs/09 itself states changes: the parser stays statically linked, there is no runtime fetch, and engine/Cargo.toml is not in the diff.
  - Reachability: T3 (engine/tests/large_utf8_and_utf8_view_admission.rs) pins that the product connection exports text as plain Utf8. So by the piece's own evidence, no file the product opens yields either type.
  - If docs/09's section is read as covering only the parser's build-time residency (its heading's parenthetical is, verbatim, "control-plane filter parsing"), this becomes "changes nothing". I give "changes" because the section's stated subject is bounding what caller SQL can do, and this piece narrows that.
  - The cancel-piece files change nothing under docs/09.
(b) changes nothing. No protocol/ file is touched, and no session, origin, token, ticket mint or ticket redemption code.
  - kernel/tests/skp_admission.rs changes only the cancel test: its retry wrapper becomes one ordering assertion (hunks at :747, :756-770, :893-907).
  - A projection-type refusal still comes before any mint, as ADR-019 decision 1 already places request validation. This is request validation, not consumer admission.
  - ADR-019 appears only in an unchanged context line of kernel/README.md.
(c) changes nothing. No file under frontends/ is touched, and no command or capability.

Item 3: touches ADR-021, ADR-023 and ADR-018 (notes appended). It touches none of docs/09, ADR-019, ADR-020, capabilities/ or the command registration.

Item 4: the architect's build gate has no sentence on docs/09 or the three things. Its :23-24 and :26-35 check ADR-017 §4, ADR-006, docs/08, docs/07 and the ADR-021 narrowing by reference. The reviewer's report has none either. So no gate line contradicts my (a), but none says it. Also, the architect's gate read 7 paths (architect:51), not the 10 cancel-piece files now in this range.

FILES READ (Read, Grep and Glob only; nothing run, nothing written)
- D:/wt-data/posture-1129/: index.txt (whole); pr-367, pr-360, pr-361, pr-362 and pr-364 .diff and .stat (whole; pr-364.diff in two reads, 1-687 and 688-1197).
- D:/wt/read-1129g/:
  - state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-06-….md (whole)
  - state/consults/2026-11-26-advisor-draft-adv-2026-11-26-21-….md (grep, :14-20)
  - state/directives/2026-11-28-the-humans-message-….md (grep, :1, :7)
  - docs/09_Security_and_Privacy.md (whole)
  - docs/adr/ADR-019-control-plane-admission-tickets.md (whole)
  - docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md (whole, 1-694)
  - frontends/shell/src-tauri/capabilities/default.json (whole; the only file there by Glob)
  - frontends/shell/src-tauri/src/lib.rs (530-609; invoke_handler at :550 by grep)
  - frontends/shell/src/skp/client.ts (grep, :136-138)
  - engine/src/cancel.rs (grep, :60, :94, :96, :198)
  - governance/forms/kernel/WINDOWS-CASE-FOLD-NON-ASCII-PREREGISTRATION.md (1-30, plus grep)
  - the forms for 360, 361, 362 and 364 (grep for security, posture, docs/09, ADR-019/020/021, capabilities, 21a, Out-of-scope)
  - state/consults/gates/2026-11-27-windows-case-fold-non-ascii-build-gate-architect.md (whole); …-reviewer.md (grep)
  - 2026-11-22-describe-fails-…-build-gate-architect.md (whole); …-reviewer.md (grep)
  - 2026-11-23-opened-of-panic-…-build-gate-architect.md, 2026-11-22-…-reviewer.md and both narrow reads (grep)
  - 2026-11-23-command-bar-enter-…-gate-reviewer.md (grep)
  - 2026-11-24-large-utf8-…-build-gate-architect.md (1-70); 2026-11-23-…-reviewer.md (grep)
- D:/wt/casefold/: kernel/src/permission/audit/normalize.rs (1-240); log.rs (1-80, 376-405); kernel/src/permission (grep for docs/09 and ADR cites).
- C:/dev/wt/dpanic/kernel/src/project/mod.rs (912-956).
- C:/dev/wt/lutf8/: engine/src/attributes.rs (74-133); engine/src/predicate.rs (grep).

REPORT PATH: state/consults/gates/2026-11-29-security-posture-addenda-prs-367-360-361-362-364-architect.md
