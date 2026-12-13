*Filed by the custodian: the hand-back of the architect's read for the security posture's addenda to PRs 350, 353, 356 and 358, merged without the posture sentence (ADV-2026-11-29-06 item 3; ADV-2026-11-29-25 item 1), by a read of each merged diff with no run. The architect (claude-opus-5-5) was dispatched as logged at 2026-11-29T22:12:33Z and received at 2026-11-29T22:17:01Z (date -u). By the facts script, its records run from 2026-11-29T22:12:23Z to 2026-11-29T22:16:14Z, 85 on claude-opus-5-5; its calls: Read 58, Grep 54, Glob 4, SubagentHandback 1; none of its calls touches the main checkout. Its hand-back is below as received, with the harness indent removed; nothing is masked. 14774 bytes, sha256 7482f1650b6e2c34bd619d75c0783d7476ccf409219b550f60f349eeab2c0b17. It takes no gate-log row. Its words are the architect's.*

---

POSTURE ADDENDA: PR 350 (a) changes nothing (b) changes nothing (c) changes nothing; PR 353 (a) changes nothing (b) changes nothing (c) changes nothing; PR 356 (a) changes nothing (b) changes nothing (c) changes nothing; PR 358 (a) changes nothing (b) changes nothing (c) changes nothing — reviewed: main @ 32bbbe9508b0b9a9746abdf7f3334d06d4fadffd (PR 358's merge, the last of the four), each piece by its merged diff in D:/wt-data/posture-1129b/ (merges 4a5cfd8b, 7aba5559, 35603b98, 32bbbe95, per index.txt lines 1-4)

These are addenda only. I give no verdict and rule nothing. Nothing was run and nothing was written. Every line number below is at the piece's own merge commit and comes from the diff's hunk headers, unless it is marked @ 32bbbe95. Everything here is paraphrase, apart from the three sentences of ADV-2026-11-29-06 item 2, which I use as the item gives them.

**Main against 32bbbe95.** The capabilities and the command list are the same at both commits:
- `frontends/shell/src-tauri/capabilities/default.json` is the only file in that folder at both, and it reads the same at both (11 lines: core:default, opener:default, dialog:default).
- The `invoke_handler` list in `frontends/shell/src-tauri/src/lib.rs:550-573` is identical at both: 16 commands, plus the debug-only `binding_publish_prepare_e2e_destination`.

SUMMARY
- PR 350:
  - (a) changes nothing. The diff reorders the engine's cancel-request trace stamp. It has no grant, log, redaction, socket, predicate or telemetry code.
  - (b) changes nothing. No protocol/ or kernel/src file is touched. The kernel side is tests and notes only.
  - (c) changes nothing. No file under frontends/ is touched.
- PR 353:
  - (a) changes nothing. The diff adds two dependencies that are dev-only, plus property tests. No shipped source changes.
  - (b) changes nothing. The data-plane wire code is exercised by a test but not changed.
  - (c) changes nothing. The new shell files are test files only. No command and no capability changes.
- PR 356:
  - (a) changes nothing. The diff changes two test helpers' temp folders, both under `#[cfg(test)]`.
  - (b) changes nothing. There is no admission code in the diff.
  - (c) changes nothing. commands.rs is touched only inside its test module, and no registration changes.
- PR 358:
  - (a) changes nothing. The diff changes the shell's untiled-look generation logic and the words of KNOWN-LIMITATIONS item 68.
  - (b) changes nothing. The data-plane and ticket code is unchanged. A superseded ticket is cancelled through the existing path.
  - (c) changes nothing. The page calls the already-registered `cancel` at one more point. No command and no capability changes.

## PR 350 (cut/cancel-stamp-order, merge 4a5cfd8b)

Item 2
(a) changes nothing. What I checked:
- The code change is in `engine/src/cancel.rs` and nowhere else:
  - a `transition` mutex and a `PublishOnDrop` guard (:55-102);
  - `cancel_inner`, which now stamps before it publishes the flag (:171-217, :227-233);
  - seams that exist only in the test build (:258-303, :678-901).
- `engine/src/trace.rs:367-375` changes one doc comment.
- The rest is tests, notes and pointers:
  - `engine/tests/cancel_request_stamp.rs`, `engine/tests/slice.rs:897-907`, and the kernel tests;
  - ADR-018's appended note (:147-155) and `kernel/CANCELLATION-AND-TRACING.md` §10;
  - README pointers and `verify-cites-shortened-target.json`.
- None of it is a grant, a network call, docs/09's attributable log, a redaction, the listening socket, predicate admission or telemetry. The trace stays the local, in-process instrument it was.

(b) changes nothing. What I checked:
- No file under protocol/ is touched, and nothing in kernel/src.
- `kernel/tests/skp_admission.rs` changes only the cancel test. Its retry wrapper is replaced by one ordering assertion (:747-752, :756-770, :893-904, :907-910).
- `kernel/tests/skp_filter_cancellation.rs` gets the same change (:88-93, :109-121, :244-253).
- The minting, redeeming and expiry of tickets, the origin check and the session token are not in the diff.
- `CancelToken::cancel`'s signature is unchanged. What a cancel can stop is unchanged.

(c) changes nothing. No file under frontends/ is in the diff (pr350.stat). So no command, registration or capability changes.

Item 3: the diff touches none of these by name: capabilities/, the shell's command registration, docs/09, ADR-019, ADR-020. It does touch ADR-018, by an appended note.

Item 4: where the gate reports' words differ from mine. No gate report says the three things in so many words, and none contradicts mine.
- The nearest lines, by paraphrase:
  - g1-architect:23 says the data-plane callers hold no lock across the cancel.
  - g1-architect:28 says the hooks are test-only and that there is no new `pub` item.
  - g1-reviewer:141 says no wire byte, user-visible string or walkthrough row changes.
- The form gives its full-gating grounds under §21a (CANCEL-REQUESTED-STAMP-ORDER-PREREGISTRATION.md:16-20). None of those grounds is security, and they are in §21a's terms.

Item 5: where I differ from the advisor's reading in ADV-2026-11-29-06 item 5. There is no difference of sentence. One precision: that reading places the stamp order "in the engine and the kernel". In the diff, the kernel side is tests and a design note only. The only product code that changes is `engine/src/cancel.rs`.

## PR 353 (cut/property-testing-trial, merge 7aba5559)

Item 2
(a) changes nothing. What I checked:
- `protocol/data-plane/Cargo.toml:26` adds proptest =1.12.0. It sits under `[dev-dependencies]` (:21 @ 32bbbe95).
- `frontends/shell/package.json:71` adds fast-check 4.10.2. In package-lock.json it and pure-rand are both `"dev": true`.
- The Cargo.lock additions are proptest's own dependency tree, and the workspace's `resolver = "2"` (Cargo.toml:11 @ 32bbbe95) keeps dev-dependency features out of a normal build.
- The data plane's CSPRNG for the session token is unchanged: it is still `getrandom = "0.3"` under `[dependencies]` (Cargo.toml:17 @ 32bbbe95), and the lock still shows getrandom 0.3.4 for spatial-data-plane.
- The new source files are three test files and one regressions file. There is no network, grant, log, redaction or socket code in them, and no shipped source changes.

(b) changes nothing. What I checked:
- `protocol/data-plane/tests/wire_properties.rs` (:1-138, new) calls `wire`'s public `parse_start`, `payload_len`, `frame`, `start_payload` and `looks_like_json`. These are the reads by which a START frame carries a ticket (ADR-019 decision 2).
- `wire.rs` and `server.rs` are not in the diff. The test adds evidence about the admission path and changes nothing in it.
- `frontends/shell/src/streaming/wire.property.test.ts` (new) tests the page's `FrameDecoder` only.

(c) changes nothing. Under frontends/, the diff touches only package.json, package-lock.json and two `*.property.test.ts` files. No invoke is added, no registration changes and no capability file changes.

Item 3: the diff touches none of capabilities/, the shell's command registration, docs/09, ADR-019 or ADR-020.

Item 4: no gate report says the three things in so many words. The nearest lines are consistent with mine:
- code-gate-architect:73 says the change is test-only, with no product code.
- code-gate-reviewer:18-19 says no shipped source is touched, and that both dependencies are dev-only.
- The form names no security ground.

Item 5: there is no difference of sentence. That reading says the human approved the two dependencies. The form's line 8 required that approval (ADV-2026-11-22-03) before any dependency entered a branch. I did not read the approval: it is outside this brief, and it is not one of the three things.

## PR 356 (cut/shell-tests-temp-folder, merge 35603b98)

Item 2
(a) changes nothing. What I checked:
- `frontends/shell/src-tauri/src/commands.rs:722-728` and `:730-745`, and `frontends/shell/src-tauri/src/publish.rs:1756-1779`.
- Each changes a test helper's temp folder, by adding the process id to the path, and adds one test.
- Both are inside `mod tests` under `#[cfg(test)]`: commands.rs:710-711 and publish.rs:1700-1701 @ 32bbbe95. The real SessionLog and the publish path are not changed.

(b) changes nothing. There is no protocol/, kernel, session, origin or ticket code in the diff.

(c) changes nothing. commands.rs is touched only inside its test module. No `#[tauri::command]` is added or changed, lib.rs is not in the diff, and no capability changes.

Item 3: the diff touches commands.rs, the file that defines the commands, but only inside `#[cfg(test)]`. It touches none of capabilities/, the registration in lib.rs, docs/09, ADR-019 or ADR-020.

Item 4: the reviewer's report (gate-reviewer:34-38) checks that the changed lines are all inside the test modules, which is consistent with mine. It has no sentence on the three things. The form's Out-of-scope line (SHELL-TESTS-TEMP-FOLDER-OF-THE-RUNS-OWN-PREREGISTRATION.md:16) says, by paraphrase, security none, test code under `#[cfg(test)]` only. That is in the terms of ADV-2026-11-16-06 and §21a, not the three things.

Item 5: no difference. The advisor's reading of this piece as two test helpers agrees with the diff.

## PR 358 (cut/untiled-reissue-mint-window, merge 32bbbe95)

Item 2
(a) changes nothing. What I checked:
- `frontends/shell/src/residency/candidateArmSession.ts` adds `untiledLookGeneration`:
  - declared at :481-497;
  - raised at :1750;
  - captured at :1299;
  - compared at :1331-1334, :1345, :1373 and :1452.
- Its comments change at :80-87, :246-255, :999-1019, :1487-1498 and :1512-1519.
- There is a new test file, `candidateArmSession.mintWindow.test.ts`, in which every kernel call is mocked.
- `KNOWN-LIMITATIONS.md` item 68 is reworded (:526-533). It is about the display and the filter, not security.
- There is no grant, network, log, redaction, socket or predicate-admission code in the diff.
- Its `logSessionEvent` lines are the shell's existing session-log calls. The diff adds no new call site; it only gates the existing ones.

(b) changes nothing. What I checked:
- No protocol/ or kernel file is touched.
- The new superseded branch (:1331-1334, read @ 32bbbe95) follows the existing `stopped` and `session-ended` branches (:1312-1328 @ 32bbbe95).
- In all three, after `viewportQuery` and `dataPlaneAttach`, the ticket is cancelled through the existing `cancel` and never redeemed.
- ADR-019 decision 3 already covers a ticket cancelled before redemption. What the session token, the origin check or a ticket admits is unchanged.

(c) changes nothing. What I checked:
- `skpCancel` is the client's `cancel` (candidateArmSession.ts:23 @ 32bbbe95), which calls the command `"cancel"` (skp/client.ts:132-133 @ 32bbbe95).
- That command is already registered (lib.rs:554).
- The page calls a command it was already allowed to call, at one more point. No command, registration or capability file changes.

Item 3: the diff touches none of capabilities/, the shell's command registration, docs/09, ADR-019 or ADR-020.

Item 4: no gate report says the three things in so many words.
- build-gate-architect:115 says, by paraphrase, that docs/10 sees no wire change and that the cancel is the existing control-plane `cancel`. This agrees with my (b) and (c).
- The attempt-2 report (:43, :47), the build-gate reviewer (:128-146) and the narrow read (:40, :46) check the `skpCancel` calls against item 68's words. None of them says anything about the posture.

Item 5: no difference of sentence. That reading does not mention that a superseded ticket is now cancelled through `cancel` at one more point (:1331-1334). I count that under (c) as changes nothing, because the command is already registered.

FILES READ (Read, Grep and Glob only)
- D:/wt-data/posture-1129b/:
  - index.txt, whole (1-4).
  - pr350.stat, pr353.stat, pr356.stat and pr358.stat, each whole.
  - pr350.diff, whole (1-670 and 671-921).
  - pr353.diff, whole (1-672).
  - pr356.diff, whole (1-59).
  - pr358.diff, whole (1-260 and 260-702), plus a grep of its hunk headers.
- D:/wt/read-1129y/:
  - state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-06-….md, whole (1-44).
  - state/consults/2026-11-26-advisor-draft-adv-2026-11-26-21-….md, grep, :17.
  - state/directives/2026-11-28-the-humans-message-adv-2026-11-26-21-….md, grep, :1 and :7.
  - docs/09_Security_and_Privacy.md, whole (1-64).
  - docs/adr/ADR-019-control-plane-admission-tickets.md, whole (1-127).
  - docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md: 1-189 and 676-694, plus a grep of its headings (:1, 29, 55, 96, 125, 142, 150, 680). Lines 190-675, the body of Amendment 1 on the origin selector, were not read; no diff touches origin.rs, lib.rs's setup, session.rs or tauri.conf.json.
  - frontends/shell/src-tauri/capabilities/: Glob (default.json only), and default.json whole (1-11).
  - frontends/shell/src-tauri/src/lib.rs: grep for `invoke_handler` (:550), then 545-579.
  - state/consults/gates/2026-11-29-security-posture-addenda-prs-367-360-361-362-364-architect.md, whole (1-142).
  - governance/forms/engine/CANCEL-REQUESTED-STAMP-ORDER-PREREGISTRATION.md: grep, then 10-25.
  - governance/forms/root/PROPERTY-TESTING-TRIAL-PREREGISTRATION.md: two greps (:1, 8, 50, 93).
  - governance/forms/frontends/SHELL-TESTS-TEMP-FOLDER-OF-THE-RUNS-OWN-PREREGISTRATION.md: grep (:6, :16).
  - governance/forms/frontends/UNTILED-REISSUE-MINT-WINDOW-PREREGISTRATION.md: grep (:293, :453).
  - state/consults/gates/:
    - 2026-11-22-cancel-requested-stamp-order-g1-architect.md, 1-40 plus grep;
    - …-g1-reviewer.md and …-narrow-read-reviewer.md, grep;
    - 2026-11-22-property-testing-trial-code-gate-architect.md and …-reviewer.md, grep;
    - 2026-11-22-shell-tests-temp-folder-gate-reviewer.md, grep;
    - 2026-11-22-untiled-reissue-mint-window-build-gate-architect.md, 1-12, 106-119 plus grep;
    - …-attempt-2.md, 1-12 plus grep;
    - …-build-gate-reviewer.md and …-narrow-read-reviewer.md, grep.
- D:/wt/read-posture-32bb/:
  - frontends/shell/src-tauri/capabilities/: Glob, and default.json whole (1-11).
  - frontends/shell/src-tauri/src/lib.rs: grep (:550), then 545-579.
  - frontends/shell/src-tauri/src/commands.rs and publish.rs: grep for `#[cfg(test)]` and `mod tests`.
  - protocol/data-plane/Cargo.toml, whole (1-27).
  - Cargo.toml: grep for resolver (:10-11).
  - Cargo.lock: grep for rand 0.10.2 and getrandom 0.4.3 dependents.
  - frontends/shell/src/residency/candidateArmSession.ts: 1296-1335, plus a grep for its imports and `skpCancel`.
  - frontends/shell/src/skp/client.ts: grep for `cancel` (:132-133).

REPORT PATH: state/consults/gates/2026-11-29-security-posture-addenda-prs-350-353-356-358-architect.md
